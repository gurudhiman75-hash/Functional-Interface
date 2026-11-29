import { Router, type IRouter, type Request, type Response } from "express";

import { requireAdminPermission } from "../lib/admin-rbac";
import { authenticate } from "../middlewares/auth";

const router: IRouter = Router();
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
const runtime = () => import("../current-affairs/quick-desk-runtime");

function requiredDate(value: unknown) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!DATE_ONLY.test(text) || Number.isNaN(Date.parse(`${text}T00:00:00Z`))) throw new Error("Choose a valid date");
  return text;
}

function actor(req: Request) {
  const id = req.adminSession?.user.id;
  if (!id) throw new Error("Administrator session required");
  return id;
}

async function respond(res: Response, action: () => Promise<unknown>) {
  try {
    res.json(await action());
  } catch (error) {
    console.error("Current Affairs Quick Desk failed", error);
    res.status(400).json({
      error: error instanceof Error ? error.message : "Quick Desk request failed",
      code: "CURRENT_AFFAIRS_QUICK_DESK_FAILED",
    });
  }
}

// This router shares its mount path with others, so authentication is applied
// per route and unrelated requests pass straight through.
router.get("/quick", authenticate, requireAdminPermission("content.questions.read"), (req, res) =>
  respond(res, async () => (await runtime()).loadQuickDesk(requiredDate(req.query.date))));

router.post("/quick/fetch", authenticate, requireAdminPermission("content.questions.update"), (_req, res) =>
  respond(res, async () => (await runtime()).fetchQuickDeskFeeds()));

router.post("/quick/draft", authenticate, requireAdminPermission("content.questions.update"), (req, res) =>
  respond(res, async () => (await runtime()).saveQuickDeskDraft({
    date: requiredDate(req.body?.date), items: req.body?.items, version: String(req.body?.version ?? ""), actorUserId: actor(req),
  })));

router.post("/quick/publish", authenticate, requireAdminPermission("content.questions.publish"), (req, res) =>
  respond(res, async () => (await runtime()).publishQuickDesk({
    date: requiredDate(req.body?.date), items: req.body?.items, version: String(req.body?.version ?? ""), actorUserId: actor(req),
  })));

router.post("/quick/unpublish", authenticate, requireAdminPermission("content.questions.publish"), (req, res) =>
  respond(res, async () => (await runtime()).unpublishQuickDesk({
    date: requiredDate(req.body?.date), version: String(req.body?.version ?? ""), actorUserId: actor(req),
  })));

export default router;
