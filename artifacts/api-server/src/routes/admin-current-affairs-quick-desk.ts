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

const language = (value: unknown) => {
  if (value === "en" || value === "hi" || value === "pa") return value;
  throw new Error("Choose a valid language");
};
const assist = () => import("../current-affairs/quick-desk-assist");
const sources = () => import("../current-affairs/quick-desk-sources");

// This router shares its mount path with others, so authentication is applied
// per route and unrelated requests pass straight through.
const read = requireAdminPermission("content.questions.read");
const edit = requireAdminPermission("content.questions.update");
const publish = requireAdminPermission("content.questions.publish");

router.get("/quick", authenticate, read, (req, res) =>
  respond(res, async () => (await runtime()).loadQuickDesk(requiredDate(req.query.date))));
router.get("/quick/history", authenticate, read, (req, res) =>
  respond(res, async () => (await runtime()).loadQuickDeskHistory(requiredDate(req.query.date))));
router.get("/quick/revision", authenticate, read, (req, res) =>
  respond(res, async () => (await runtime()).loadQuickDeskRevision(requiredDate(req.query.date), Number(req.query.revision) || 0)));
router.get("/quick/range", authenticate, read, (req, res) =>
  respond(res, async () => (await runtime()).loadQuickDeskRange(requiredDate(req.query.from), requiredDate(req.query.to))));

router.post("/quick/fetch", authenticate, edit, (req, res) =>
  respond(res, async () => (await runtime()).fetchQuickDeskFeeds(req.body?.date ? requiredDate(req.body.date) : undefined)));

router.post("/quick/assist", authenticate, edit, (req, res) =>
  respond(res, async () => {
    if (req.body?.kind === "study") return (await assist()).draftStudyMaterial(req.body?.story);
    const target = language(req.body?.language);
    if (target === "en") throw new Error("Choose Hindi or Punjabi");
    return (await assist()).draftTranslation(req.body?.story, target);
  }));

// Saving and sending to review need edit rights; every other step needs publish rights.
for (const [action, permission] of [
  ["save", edit], ["submit", edit], ["return", publish], ["approve", publish], ["publish", publish], ["unpublish", publish],
] as const) {
  router.post(`/quick/${action}`, authenticate, permission, (req, res) =>
    respond(res, async () => (await runtime()).changeQuickDesk({
      action,
      date: requiredDate(req.body?.date),
      revision: Number(req.body?.revision) || 0,
      stories: req.body?.stories,
      language: req.body?.language === undefined ? undefined : language(req.body.language),
      comment: typeof req.body?.comment === "string" ? req.body.comment : "",
      actorUserId: actor(req),
    })));
}

router.post("/quick/source-text", authenticate, edit, (req, res) =>
  respond(res, async () => (await import("../current-affairs/quick-desk-summaries")).getSourceText(req.body?.url)));

router.get("/quick/sources", authenticate, read, (_req, res) =>
  respond(res, async () => (await sources()).listFeedSources()));
router.post("/quick/sources/test", authenticate, publish, (req, res) =>
  respond(res, async () => (await sources()).testFeed(req.body?.feedUrl)));
router.post("/quick/sources/import-directory", authenticate, publish, (req, res) =>
  respond(res, async () => (await sources()).importSourceDirectory(actor(req))));
router.post("/quick/sources/save", authenticate, publish, (req, res) =>
  respond(res, async () => (await sources()).saveFeedSource(req.body ?? {}, actor(req))));

export default router;
