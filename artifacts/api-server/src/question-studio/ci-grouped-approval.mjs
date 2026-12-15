// Disposable PostgreSQL only. Exercises the real admin route, translation
// quality, audit writes and rollback. Authentication, the unrelated routers,
// engine registry and canonical bank writer are isolated fixture adapters.
import assert from "node:assert/strict";
import { randomInt, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { build } from "esbuild";
import express from "express";
import postgres from "postgres";

const url = new URL(process.env.DATABASE_URL ?? "http://invalid");
if (process.env.QS_CI_ISOLATED_POSTGRES !== "yes" ||
  url.protocol !== "postgres:" || !["localhost", "127.0.0.1"].includes(url.hostname) ||
  url.username !== "examtree_ci" || url.pathname !== "/examtree_ci") {
  throw new Error("Refusing to run outside the isolated CI database");
}
const sql = postgres(url.toString(), {onnotice: () => {}});
const modules = {
  db: 'import postgres from "postgres"; export const sqlClient = postgres(process.env.DATABASE_URL,{idle_timeout:1});',
  rbac: 'export const requireAdminPermission = () => (_req,_res,next) => next();',
  auth: 'export const authenticate = (req,_res,next) => { req.adminSession={user:{id:process.env.QS_TEST_ACTOR}}; next(); };',
  router: 'import {Router} from "express"; export default Router();',
  registry: 'export const listQuestionStudioPackages = () => [{ packageId:"FIXTURE-001",enabled:true,supportedLanguages:["en","hi","pa"] }];',
  replay: 'export const nativeLocalizedQuestion = () => { throw Error("Unexpected generator replay"); }; export const assertNativeEnglishSourceParity = nativeLocalizedQuestion; export const assertNativeLocalizedAnswerParity = nativeLocalizedQuestion;',
  conversion: `export async function convertApprovedGenerationItem(tx, itemId, actorUserId, options) {
    if (options?.manualBankOnly !== true) throw Error("Grouped approval must not grant release authority");
    const rows = await tx\`INSERT INTO content.fixture_bank_writes (item_id, actor_user_id)
      VALUES (\${itemId}::uuid, \${actorUserId}::uuid) RETURNING id::text AS id\`;
    return {questionId: rows[0].id, questionVersionId: rows[0].id};
  }`,
};
const deps = {
  name: 'isolated-grouped-approval-fixture',
  setup(ctx) {
    const mock = path => ({path, namespace:'qs-fixture'});
    ctx.onResolve({filter:/^\.\.\/lib\/db$/}, () => mock('db'));
    ctx.onResolve({filter:/^\.\.\/lib\/admin-rbac$/}, () => mock('rbac'));
    ctx.onResolve({filter:/^\.\.\/middlewares\/auth$/}, () => mock('auth'));
    ctx.onResolve({filter:/^\.\/admin-question-studio-(?:run-status|async-.+|queue-delete)$/}, () => mock('router'));
    ctx.onResolve({filter:/^\.\.\/question-studio\/engine-registry$/}, () => mock('registry'));
    ctx.onResolve({filter:/^\.\.\/question-studio\/native-linked-localization$/}, () => mock('replay'));
    ctx.onResolve({filter:/^\.\.\/lib\/admin-question-conversion$/}, () => mock('conversion'));
    ctx.onLoad({filter:/.*/, namespace:'qs-fixture'}, ({path}) => ({
      contents:modules[path], loader:'js', resolveDir:process.cwd(),
    }));
  },
};
await build({ entryPoints: {
  route: 'src/routes/admin-question-studio-bulk-hardening.ts',
  snapshot: 'src/question-studio/persisted-native-review-format.ts',
}, bundle:true, packages:'external', platform:'node', format:'esm',
  outdir:'dist/qs-grouped-approval-ci', outExtension:{'.js':'.mjs'}, plugins:[deps] });
const { default: router } = await import('../../dist/qs-grouped-approval-ci/route.mjs');
const snapshot = await import('../../dist/qs-grouped-approval-ci/snapshot.mjs');
process.env.QS_TEST_ACTOR = randomUUID();
const app = express();
app.use(express.json());
app.use(router);
const server = app.listen(0,'127.0.0.1');
if (!server.listening) await new Promise((resolve,reject) => server.once('listening',resolve).once('error',reject));
const endpoint = `http://127.0.0.1:${server.address().port}/native-editorial/approve-selected`;

async function post(items) {
  const response = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items})});
  return {status:response.status, body:await response.json()};
}
async function insert(runId, itemNumber, blocked = false) {
  const id = randomUUID(), version = randomUUID(), val = randomInt(1000, 9000) * 10 + itemNumber;
  const options = [val + 2, val + 3, val + 4, val + 5].map(String);
  const payload = { language:'en', seed:`fixture-${itemNumber}`, packageId:'FIXTURE-001',
    canonicalProblemId:'FIXTURE-CP-001',questionLanguageId:'FIXTURE-QL-001',
    stem:`What is ${val} plus 2?`, options, correctIndex:0,
    explanation:`Adding 2 to ${val} gives ${val+2}.`,
  };
  payload.nativeReviewSnapshot = { schemaVersion:1,sourceVerified:true,generatedAt:new Date().toISOString(),
    sourceHash:snapshot.nativeSourceHash(snapshot.nativeSourceQuestion(payload)),
    identityHash:snapshot.nativeIdentityHash(payload), variants:[
      {language:'hi',status:'verified',stem:`${val} में 2 जोड़ने पर क्या मिलेगा?`,
        explanation:`${val} में 2 जोड़ने पर ${val+2} मिलता है।`,options,correctIndex:0},
      blocked ? {language:'pa',status:'blocked',reason:'Fixture unavailable'} :
        {language:'pa',status:'verified',stem:`${val} ਵਿੱਚ 2 ਜੋੜਨ ਤੇ ਕੀ ਮਿਲੇਗਾ?`,
          explanation:`${val} ਵਿੱਚ 2 ਜੋੜਨ ਤੇ ${val+2} ਮਿਲਦਾ ਹੈ।`,options,correctIndex:0},
    ] };
  await sql`INSERT INTO content.generation_run_items (id,generation_run_id,item_number) VALUES (${id},${runId},${itemNumber})`;
  await sql`INSERT INTO content.generation_item_versions (id,generation_item_id,version_number,payload)
    VALUES (${version},${id},1,${sql.json(payload)})`;
  return {itemId:id,expectedVersion:1,expectedStatus:'unreviewed',languages:['hi','pa']};
}
async function state({itemId}) {
  const [row] = await sql`SELECT i.status::text,
    (SELECT count(*)::int FROM content.question_studio_native_locales l
      JOIN content.generation_item_versions v ON v.id=l.source_generation_version_id
      WHERE v.generation_item_id=i.id AND l.status='approved') AS native,
    (SELECT count(*)::int FROM content.fixture_bank_writes b WHERE b.item_id=i.id) AS bank,
    (SELECT count(*)::int FROM platform.audit_events a WHERE a.entity_id=i.id) AS audit
    FROM content.generation_run_items i WHERE i.id=${itemId}`;
  return {...row};
}
try {
  await sql.unsafe(`CREATE SCHEMA IF NOT EXISTS identity; CREATE TABLE IF NOT EXISTS identity.users (id uuid PRIMARY KEY);
    ALTER TABLE content.generation_run_items ADD COLUMN IF NOT EXISTS reviewer_user_id uuid,
      ADD COLUMN IF NOT EXISTS accepted_question_id uuid, ADD COLUMN IF NOT EXISTS accepted_question_version_id uuid,
      ADD COLUMN IF NOT EXISTS retry_reason text;
    ALTER TABLE platform.audit_events ADD COLUMN IF NOT EXISTS entity_version_id uuid;
    CREATE TABLE IF NOT EXISTS content.fixture_bank_writes
      (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), item_id uuid NOT NULL, actor_user_id uuid NOT NULL);`);
  await sql.unsafe(await readFile('migrations/20261115_question_studio_native_locale_editorial.sql','utf8'));
  await sql`INSERT INTO identity.users (id) VALUES (${process.env.QS_TEST_ACTOR})`;
  const runId=randomUUID();
  await sql`INSERT INTO content.generation_runs (id,public_code,status,prompt_snapshot,request_snapshot)
    VALUES (${runId},${'test-'+runId},'review','fixture',${sql.json({languages:['en','hi','pa']})})`;
  const [single, blocked, good, unselected] = await Promise.all([
    insert(runId,1), insert(runId,2,true), insert(runId,3), insert(runId,4),
  ]);
  process.env.EXAMTREE_NATIVE_EDITORIAL_ENABLED='false';
  assert.equal((await post([single])).status,404);
  process.env.EXAMTREE_NATIVE_EDITORIAL_ENABLED='true';
  const one = await post([single]);
  assert.equal(one.status,200);
  assert.equal(one.body.results[0].ok,true,JSON.stringify(one.body));
  assert.deepEqual(await state(single),{status:'approved',native:2,bank:1,audit:1});
  const mixed = await post([blocked,good]);
  assert.deepEqual(mixed.body.results.map(row=>[row.ok,row.code]),[[false,'NATIVE_APPROVE_ANSWER_MAPPING_CHANGED'],[true,undefined]],JSON.stringify(mixed.body));
  assert.equal(mixed.body.results[0].details.language,'pa');
  assert.deepEqual(await state(blocked),{status:'unreviewed',native:0,bank:0,audit:0});
  assert.deepEqual(await state(good),{status:'approved',native:2,bank:1,audit:1});
  assert.deepEqual(await state(unselected),{status:'unreviewed',native:0,bank:0,audit:0});
  const retry = await post([{...single,expectedStatus:'approved'}]);
  assert.equal(retry.body.results[0].ok,true);
  assert.deepEqual(await state(single),{status:'approved',native:2,bank:1,audit:1});
  const wrongScope = await post([{...unselected,languages:['hi']}]);
  assert.equal(wrongScope.body.results[0].code,'NATIVE_APPROVE_GROUP_LANGUAGES_CHANGED');
  assert.deepEqual(await state(unselected),{status:'unreviewed',native:0,bank:0,audit:0});
  console.log('Verified single, batch with rollback, unchecked item, language scope and retry in isolated PostgreSQL');
} finally {
  server.close();
  await sql.end();
}
