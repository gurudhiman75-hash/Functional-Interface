import { Router, type RequestHandler } from "express";
import type postgres from "postgres";
import { sqlClient } from "../lib/db";
import { authenticate } from "../middlewares/auth";
import { requireAdminPermission } from "../lib/admin-rbac";
import {
  clean,
  makeItem,
  normalize,
  promotion,
  validate,
  type Item,
  type Path,
} from "../lib/question-upload";

const router = Router();
router.use(authenticate, requireAdminPermission("content.questions.read"));
type Tx = postgres.TransactionSql;
class Invalid extends Error {}
function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw new Invalid(message);
}
function endpoint(run: RequestHandler): RequestHandler {
  return async (req, res, next) => {
    try {
      await run(req, res, next);
    } catch (e) {
      if (e instanceof Invalid) {
        res.status(400).json({ error: e.message });
        return;
      }
      console.error("Question upload failed", e);
      res.status(500).json({
        error: "Question upload failed. Refresh the queue before retrying.",
      });
    }
  };
}
async function taxonomy(tx: Tx | typeof sqlClient) {
  return tx<
    Path[]
  >`SELECT s.id::text subject,s.name "subjectName",coalesce(c.id::text,'') chapter,coalesce(c.name,'') "chapterName",t.id::text topic,t.name "topicName"
 FROM catalog.taxonomy_nodes s JOIN catalog.taxonomy_edges e ON e.parent_id=s.id
 JOIN catalog.taxonomy_nodes child ON child.id=e.child_id AND child.is_active
 LEFT JOIN catalog.taxonomy_nodes c ON c.id=child.id AND c.node_type='section'
 LEFT JOIN catalog.taxonomy_edges ce ON ce.parent_id=c.id
 JOIN catalog.taxonomy_nodes t ON t.id=coalesce(ce.child_id,child.id) AND t.node_type='topic' AND t.is_active
 WHERE s.node_type='subject' AND s.is_active ORDER BY s.name,"chapterName",t.name`;
}
router.get(
  "/",
  endpoint(async (_req, res) => {
    const batches =
      await sqlClient`SELECT b.id,b.filename,b.created_at "createdAt",count(i.id)::int total,count(i.question_id)::int approved
 FROM content.question_upload_batches b LEFT JOIN content.question_upload_items i ON i.batch_id=b.id AND i.status!='deleted'
 GROUP BY b.id ORDER BY b.created_at DESC`;
    res.json({ batches, paths: await taxonomy(sqlClient) });
  }),
);
async function read(tx: Tx | typeof sqlClient, id: string) {
  return tx<
    Item[]
  >`SELECT id,row_no "rowNo",group_id "groupId",payload data,status,issues,duplicate_of duplicate,duplicate_review review,fingerprint,question_id "questionId"
 FROM content.question_upload_items WHERE batch_id=${id}::uuid AND status!='deleted' ORDER BY row_no`;
}
router.get(
  "/:id",
  endpoint(async (req, res) => {
    const id = String(req.params.id);
    const [batch] =
      await sqlClient`SELECT revision FROM content.question_upload_batches WHERE id::text=${id}`;
    check(batch, "Batch not found");
    res.json({
      id,
      revision: batch.revision,
      items: await read(sqlClient, id),
    });
  }),
);
async function matches(tx: Tx, items: Item[]) {
  const stems = items
    .filter((i) => !["deleted", "approved"].includes(i.status))
    .map((i) => i.data.question);
  const rows =
    await tx`WITH keys AS (SELECT DISTINCT lower(regexp_replace(trim(value),'[[:space:]]+',' ','g')) k FROM jsonb_array_elements_text(${JSON.stringify(stems)}::jsonb)),
 bank AS (SELECT q.public_code,v.stem FROM content.questions q JOIN content.question_versions v ON v.id=coalesce(q.approved_version_id,q.published_version_id,q.current_draft_version_id) WHERE q.deleted_at IS NULL
 UNION ALL SELECT q.public_code,t.stem FROM content.questions q JOIN content.question_translations t ON t.question_version_id=coalesce(q.approved_version_id,q.published_version_id,q.current_draft_version_id) WHERE q.deleted_at IS NULL AND t.status='approved')
 SELECT keys.k,min(public_code) code FROM bank JOIN keys ON keys.k=lower(regexp_replace(trim(bank.stem),'[[:space:]]+',' ','g')) GROUP BY keys.k`;
  return new Map(rows.map((r) => [String(r.k), String(r.code)] as const));
}
async function persist(tx: Tx, id: string, items: Item[], actor: string) {
  check(
    Buffer.byteLength(JSON.stringify(items)) <= 32 * 1024 * 1024,
    "Batch is too large. Split the file.",
  );
  await tx`INSERT INTO content.question_upload_items(id,batch_id,row_no,group_id,payload,fingerprint,issues,duplicate_of,duplicate_review,status,modified_by)
 SELECT x.id,${id}::uuid,x."rowNo",x."groupId",x.data,x.fingerprint,x.issues,x.duplicate,x.review,x.status,${actor}::uuid
 FROM jsonb_to_recordset(${JSON.stringify(items)}::jsonb) AS x(id uuid,"rowNo" int,"groupId" uuid,data jsonb,fingerprint text,issues jsonb,duplicate text,review text,status text)
 ON CONFLICT(id) DO UPDATE SET group_id=excluded.group_id,payload=excluded.payload,fingerprint=excluded.fingerprint,issues=excluded.issues,duplicate_of=excluded.duplicate_of,duplicate_review=excluded.duplicate_review,status=excluded.status,modified_by=excluded.modified_by,modified_at=now()
 WHERE question_upload_items.status NOT IN ('approved','deleted')`;
}
async function approve(tx: Tx, id: string, ready: Item[][], actor: string) {
  if (!ready.length) return;
  const rows = ready.map((g) => {
    const p = promotion(g);
    return {
      ...p,
      model: { ...p.model, uploadBatchId: id, referenceId: p.base.ref },
    };
  });
  const data = JSON.stringify(rows);
  await tx`INSERT INTO content.questions(id,public_code,status,author_user_id,primary_taxonomy_node_id)
 SELECT qid,'IMP-'||replace(qid::text,'-',''),'approved',${actor}::uuid,(base->>'topic')::uuid
 FROM jsonb_to_recordset(${data}::jsonb) x(qid uuid,base jsonb)`;
  await tx`INSERT INTO content.question_versions(id,question_id,version_number,question_type,difficulty,stem,explanation,answer_model,change_reason,created_by)
 SELECT vid,qid,1,'mcq_single',base->>'difficulty',base->>'question',base->>'explanation',model,'Approved upload',${actor}::uuid
 FROM jsonb_to_recordset(${data}::jsonb) x(vid uuid,qid uuid,base jsonb,model jsonb)`;
  await tx`INSERT INTO content.question_options(question_version_id,option_key,text,is_correct,sort_order)
 SELECT vid,chr(64+n::int),val,n=(model->>'correctIndex')::int+1,n
 FROM jsonb_to_recordset(${data}::jsonb) x(vid uuid,options jsonb,model jsonb),jsonb_array_elements_text(x.options) WITH ORDINALITY o(val,n)`;
  await tx`INSERT INTO content.question_taxonomy_links(question_version_id,taxonomy_node_id,is_primary)
 SELECT vid,(base->>k)::uuid,k='topic' FROM jsonb_to_recordset(${data}::jsonb) x(vid uuid,base jsonb),unnest(ARRAY['subject','chapter','topic']) k WHERE base->>k<>''`;
  const translated =
    await tx`INSERT INTO content.question_translations(id,question_version_id,language_id,stem,explanation,status,reviewer_user_id,reviewed_at)
 SELECT t.id,x.vid,l.id,t.stem,t.explanation,'approved',${actor}::uuid,now()
 FROM jsonb_to_recordset(${data}::jsonb) x(vid uuid,translations jsonb)
 CROSS JOIN LATERAL jsonb_to_recordset(x.translations) t(id uuid,lang text,stem text,explanation text)
 JOIN catalog.languages l ON lower(l.code)=t.lang AND l.is_active RETURNING id`;
  check(
    translated.length === ready.flat().length,
    "One or more languages are inactive",
  );
  await tx`INSERT INTO content.question_translation_options(question_translation_id,option_key,text,sort_order)
 SELECT t.id,chr(64+n::int),val,n FROM jsonb_to_recordset(${data}::jsonb) x(translations jsonb),
 jsonb_to_recordset(x.translations) t(id uuid,options jsonb),jsonb_array_elements_text(t.options) WITH ORDINALITY o(val,n)`;
  const links = JSON.stringify(
    rows.map(({ vid, qid, gid }) => ({ vid, qid, gid })),
  );
  await tx`UPDATE content.questions q SET approved_version_id=x.vid,current_draft_version_id=x.vid FROM jsonb_to_recordset(${links}::jsonb) x(qid uuid,vid uuid) WHERE q.id=x.qid`;
  await tx`UPDATE content.question_upload_items i SET status='approved',question_id=x.qid,approved_by=${actor}::uuid,approved_at=now()
 FROM jsonb_to_recordset(${links}::jsonb) x(qid uuid,gid uuid) WHERE i.batch_id=${id}::uuid AND i.group_id=x.gid AND i.status='ready'`;
}
const update = requireAdminPermission("content.questions.update");
router.post(
  "/",
  update,
  endpoint(async (req, res) => {
    const actor = req.adminSession?.user.id,
      { rows, defaults, filename } = req.body ?? {};
    check(
      actor && Array.isArray(rows) && rows.length && rows.length <= 2000,
      "Provide 1–2,000 rows",
    );
    const result = await sqlClient.begin(async (tx) => {
      const paths = await taxonomy(tx);
      const [b] =
        await tx`INSERT INTO content.question_upload_batches(filename,defaults,author) VALUES (${clean(filename).slice(0, 255)},${JSON.stringify(defaults ?? {})}::jsonb,${actor}::uuid) RETURNING id`;
      check(
        JSON.stringify(defaults ?? {}).length <= 4000,
        "Batch defaults are too long",
      );
      let last = 1;
      const items = rows.map((r, i) => {
        const rowNo = r?.rowNo ?? i + 2;
        check(
          Number.isInteger(rowNo) && rowNo > last && rowNo <= 2001,
          "Invalid file row order",
        );
        last = rowNo;
        return makeItem(normalize(r ?? {}, paths, defaults ?? {}), rowNo);
      });
      validate(items, paths, await matches(tx, items));
      await persist(tx, b.id, items, actor);
      return { items, id: b.id, revision: 1 };
    });
    res.status(201).json(result);
  }),
);
function mutate(action: "edit" | "delete" | "keep" | "approve") {
  return endpoint(async (req, res) => {
    const actor = req.adminSession?.user.id,
      id = String(req.params.id);
    const { revision, ids, patch } = req.body ?? {};
    check(
      actor &&
        Array.isArray(ids) &&
        ids.length &&
        ids.length <= 2000 &&
        Number.isInteger(revision),
      "Select pending rows",
    );
    const result = await sqlClient.begin(async (tx) => {
      const [b] =
        await tx`UPDATE content.question_upload_batches SET revision=revision+1 WHERE id::text=${id} AND revision=${Number(revision)} RETURNING revision`;
      check(b, "Batch changed. Reload it and try again.");
      if (action === "approve")
        await tx`SELECT pg_advisory_xact_lock(41725,19)`;
      const items = await read(tx, id),
        selected = items.filter(
          (i) => ids.includes(i.id) && i.status !== "approved",
        );
      check(
        selected.length === ids.length,
        "Selection changed. Refresh the batch.",
      );
      const paths = await taxonomy(tx);
      for (const i of selected) {
        if (action === "edit") {
          check(patch && typeof patch === "object", "Missing fields");
          check(
            selected.length === 1 || JSON.stringify(patch).length <= 4000,
            "Bulk edit is too large",
          );
          i.data = normalize({ ...i.data, ...patch }, paths);
          i.review = null;
        }
        if (action === "delete") i.status = "deleted";
        if (action === "keep" && i.duplicate) i.review = i.duplicate;
      }
      const ready = validate(items, paths, await matches(tx, items));
      await persist(tx, id, items, actor);
      const chosen = ready.filter((g) => g.every((i) => ids.includes(i.id)));
      if (action === "approve") await approve(tx, id, chosen, actor);
      return {
        id,
        revision: b.revision,
        items: await read(tx, id),
        approved: action === "approve" ? chosen.length : 0,
      };
    });
    res.json(result);
  });
}
router.post("/:id/edit", update, mutate("edit"));
router.post("/:id/keep", update, mutate("keep"));
router.post(
  "/:id/delete",
  requireAdminPermission("content.questions.delete"),
  mutate("delete"),
);
router.post(
  "/:id/approve",
  requireAdminPermission("content.questions.approve"),
  mutate("approve"),
);
export default router;
