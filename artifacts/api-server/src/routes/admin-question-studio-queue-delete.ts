import { randomUUID } from "node:crypto";
import { Router, type Request, type Response } from "express";

import { requireAdminPermission } from "../lib/admin-rbac";
import { sqlClient } from "../lib/db";

// Permanent removal of Question Studio queue entries (generated items and whole
// batch runs). Never touches the published Question Bank: anything already
// handed to the bank, or still being generated, is refused.
const router = Router();
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MAX_DELETE_ITEMS = 500;
const ACTIVE_RUN_STATUSES = new Set(["queued", "running", "paused", "validation"]);

type Tx = typeof sqlClient;

class DeleteRefused extends Error {
  constructor(readonly code: string, message: string, readonly status = 409) {
    super(message);
  }
}

async function tableExists(tx: Tx, name: string): Promise<boolean> {
  const rows = await tx`SELECT to_regclass(${name}) IS NOT NULL AS present`;
  return Boolean(rows[0]?.present);
}

async function deleteItemDependents(tx: Tx, itemIds: string[]) {
  if (await tableExists(tx, "content.question_studio_native_locales")) {
    if (await tableExists(tx, "content.question_studio_native_locale_events")) {
      await tx`
        DELETE FROM content.question_studio_native_locale_events
        WHERE native_locale_id IN (
          SELECT l.id FROM content.question_studio_native_locales l
          JOIN content.generation_item_versions v ON v.id = l.source_generation_version_id
          WHERE v.generation_item_id = ANY(${itemIds}::uuid[])
        )`;
    }
    await tx`
      DELETE FROM content.question_studio_native_locales
      WHERE source_generation_version_id IN (
        SELECT id FROM content.generation_item_versions
        WHERE generation_item_id = ANY(${itemIds}::uuid[])
      )`;
  }
  await tx`DELETE FROM content.generation_item_versions WHERE generation_item_id = ANY(${itemIds}::uuid[])`;
  await tx`DELETE FROM content.generation_run_items WHERE id = ANY(${itemIds}::uuid[])`;
}

async function audit(
  tx: Tx, actorUserId: string, action: string, entityType: string,
  entityId: string, summary: string, metadata: Record<string, unknown>,
) {
  await tx`
    INSERT INTO platform.audit_events (
      id, actor_type, actor_user_id, action_key, entity_type, entity_id, summary, metadata
    ) VALUES (
      ${randomUUID()}::uuid, 'user'::audit_actor_type, ${actorUserId}::uuid,
      ${action}, ${entityType}, ${entityId}::uuid, ${summary}, ${tx.json(metadata as never)}
    )`;
}

function fail(res: Response, error: unknown) {
  if (error instanceof DeleteRefused) {
    res.status(error.status).json({ error: error.message, code: error.code });
    return;
  }
  if ((error as { code?: unknown })?.code === "23503") {
    res.status(409).json({
      error: "This entry is still referenced elsewhere (for example Current Affairs) and cannot be deleted.",
      code: "QUEUE_ENTRY_IN_USE",
    });
    return;
  }
  res.status(500).json({ error: "Unable to delete from the Studio queue", code: "QUEUE_DELETE_FAILED" });
}

function actor(req: Request, res: Response): string | null {
  const id = req.adminSession?.user.id;
  if (!id) res.status(403).json({ error: "Administrator session required" });
  return id ?? null;
}

// Delete individual generated questions. Body: { itemIds: string[] }.
router.delete("/items", requireAdminPermission("content.generation.review"), async (req, res) => {
  const actorUserId = actor(req, res);
  if (!actorUserId) return;
  const raw: unknown[] = Array.isArray(req.body?.itemIds) ? req.body.itemIds : [];
  const itemIds = [...new Set(raw.map((v) => (typeof v === "string" ? v.trim() : "")).filter(Boolean))];
  if (itemIds.length === 0 || itemIds.length > MAX_DELETE_ITEMS || itemIds.some((id) => !UUID_RE.test(id))) {
    res.status(400).json({
      error: `Provide 1 to ${MAX_DELETE_ITEMS} valid generated item IDs`,
      code: "INVALID_GENERATION_ITEM_IDS",
    });
    return;
  }
  try {
    const deleted = await sqlClient.begin(async (tx) => {
      const rows = await tx`
        SELECT i.id::text AS id, i.generation_run_id::text AS "runId", i.status::text AS status,
               i.accepted_question_id::text AS "acceptedQuestionId", r.status::text AS "runStatus"
        FROM content.generation_run_items i
        JOIN content.generation_runs r ON r.id = i.generation_run_id
        WHERE i.id = ANY(${itemIds}::uuid[])
        FOR UPDATE OF i`;
      if (rows.length !== itemIds.length) throw new DeleteRefused("ITEM_NOT_FOUND", "Some questions no longer exist. Refresh the queue.", 404);
      if (rows.some((r) => r.acceptedQuestionId)) {
        throw new DeleteRefused("ITEM_IN_QUESTION_BANK", "Questions already added to the Question Bank cannot be deleted from the queue.");
      }
      if (rows.some((r) => ACTIVE_RUN_STATUSES.has(String(r.runStatus)))) {
        throw new DeleteRefused("RUN_STILL_ACTIVE", "This batch is still generating. Wait for it to finish first.");
      }
      await deleteItemDependents(tx as unknown as Tx, itemIds);
      const runIds = [...new Set(rows.map((r) => String(r.runId)))];
      for (const runId of runIds) {
        const left = await tx`SELECT COUNT(*)::int AS n FROM content.generation_run_items WHERE generation_run_id = ${runId}::uuid`;
        if (Number(left[0]?.n ?? 0) > 0) {
          const counts = await tx`
            SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status = 'approved')::int AS approved
            FROM content.generation_run_items WHERE generation_run_id = ${runId}::uuid`;
          const total = Number(counts[0]?.total ?? 0);
          const approved = Number(counts[0]?.approved ?? 0);
          const status = approved === total ? "approved" : approved > 0 ? "partially_approved" : "review";
          await tx`UPDATE content.generation_runs SET status = ${status}::generation_run_status, updated_at = now() WHERE id = ${runId}::uuid`;
        }
      }
      for (const r of rows) {
        await audit(tx as unknown as Tx, actorUserId, "question_studio.generated_item.deleted", "generation_item", String(r.id),
          "Generated item permanently deleted from the Studio queue",
          { generationRunId: r.runId, previousStatus: r.status });
      }
      return rows.map((r) => String(r.id));
    });
    res.json({ deletedCount: deleted.length, deletedItemIds: deleted });
  } catch (error) {
    fail(res, error);
  }
});

// Delete a whole batch run with all of its questions.
router.delete("/runs/:runId", requireAdminPermission("content.generation.review"), async (req, res) => {
  const actorUserId = actor(req, res);
  if (!actorUserId) return;
  const runId = String(req.params.runId ?? "");
  if (!UUID_RE.test(runId)) {
    res.status(400).json({ error: "Invalid batch run ID", code: "INVALID_RUN_ID" });
    return;
  }
  try {
    const result = await sqlClient.begin(async (tx) => {
      const runs = await tx`
        SELECT id::text AS id, public_code AS "publicCode", status::text AS status
        FROM content.generation_runs WHERE id = ${runId}::uuid FOR UPDATE`;
      const run = runs[0];
      if (!run) throw new DeleteRefused("RUN_NOT_FOUND", "Batch run no longer exists. Refresh the queue.", 404);
      if (ACTIVE_RUN_STATUSES.has(String(run.status))) {
        throw new DeleteRefused("RUN_STILL_ACTIVE", "This batch is still generating. Wait for it to finish first.");
      }
      const items = await tx`
        SELECT id::text AS id, accepted_question_id::text AS "acceptedQuestionId"
        FROM content.generation_run_items WHERE generation_run_id = ${runId}::uuid FOR UPDATE`;
      if (items.some((i) => i.acceptedQuestionId)) {
        throw new DeleteRefused("RUN_HAS_BANK_QUESTIONS", "Some questions in this batch were already added to the Question Bank, so the batch cannot be deleted.");
      }
      const itemIds = items.map((i) => String(i.id));
      if (itemIds.length > 0) await deleteItemDependents(tx as unknown as Tx, itemIds);
      if (await tableExists(tx as unknown as Tx, "content.generation_run_task_leases")) {
        await tx`DELETE FROM content.generation_run_task_leases WHERE generation_run_id = ${runId}::uuid`;
      }
      if (await tableExists(tx as unknown as Tx, "content.generation_enqueue_idempotency")) {
        await tx`DELETE FROM content.generation_enqueue_idempotency WHERE generation_run_id = ${runId}::uuid`;
      }
      await tx`DELETE FROM content.generation_runs WHERE id = ${runId}::uuid`;
      await audit(tx as unknown as Tx, actorUserId, "question_studio.generation_run.deleted", "generation_run", runId,
        `Batch run ${String(run.publicCode)} permanently deleted from the Studio queue`,
        { publicCode: run.publicCode, previousStatus: run.status, itemCount: itemIds.length });
      return { publicCode: String(run.publicCode), deletedItemCount: itemIds.length };
    });
    res.json({ deleted: true, runId, ...result });
  } catch (error) {
    fail(res, error);
  }
});

export default router;
