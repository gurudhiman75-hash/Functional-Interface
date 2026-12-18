import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { runInNewContext } from "node:vm";

const root = "artifacts/api-server/src/";
const route = readFileSync(root + "routes/admin-question-studio-native-editorial.ts", "utf8");
const format = await import("../artifacts/api-server/src/question-studio/persisted-native-review-format.ts");
const source = route.slice(route.indexOf("const UUID ="), route.indexOf('router.post(itemPath+"/:language/decision"'))
  .replace('await import("../question-studio/native-linked-localization")', "replay")
  .replace('await import("../question-studio/engine-registry")', "registry");
const id = "PGK-001-CP005-Q020";
const question = { stem: "The Upper Bari Doab Canal takes off from which headworks?",
  options: ["Nangal", "Ropar Headworks", "Harike Headworks", "Madhopur Headworks"],
  correctIndex: 3, explanation: "The Upper Bari Doab Canal takes off from Madhopur Headworks on the Ravi." };
const payload = { ...question, language: "en", packageId: "PGK-001", questionId: id,
  canonicalProblemId: id, questionLanguageId: id, cpId: "PGK-001-CP-005", qlId: "PGK-001-QL-031" };

// Exercise the save handler with a stub database and a known English replay.
async function save(language, overrides = {}, answer = 3) {
  let handler, result, writes = 0;
  const sqlClient = async () => [{ version: 1, status: "unreviewed", payload: { ...payload, ...overrides } }];
  sqlClient.begin = callback => callback(Object.assign(async ([query]) => {
    if (query.includes("SELECT current_version_number")) return [{ version: 1 }];
    if (query.includes("INSERT INTO content.question_studio_native_locales")) {
      writes++;
      return [{ id: "draft", revision: 1 }];
    }
    return [];
  }, { json: JSON.stringify }));
  runInNewContext(stripTypeScriptTypes(source), {
    ...format, sqlClient, requireAdminPermission: () => {}, console,
    router: { get() {}, put(path, guard, fn) { handler = fn; } },
    registry: { listQuestionStudioPackages: () => [{ enabled: true, packageId: "PGK-001", supportedLanguages: ["hi","pa"] }] },
    replay: { nativeLocalizedQuestion: async () => question, assertNativeEnglishSourceParity: assert.deepEqual },
  });
  await handler({ params: { itemId: "11111111-1111-1111-1111-111111111111", language },
    adminSession: { user: { id: "editor" } }, body: { expectedVersion: 1, expectedRevision: 0,
      changeReason: "Correct translation", question: { ...question, correctIndex: answer,
        stem: language === "hi" ? "ऊपरी बारी दोआब नहर कहाँ से निकलती है?" : "ਅੱਪਰ ਬਾਰੀ ਦੁਆਬ ਨਹਿਰ ਕਿੱਥੋਂ ਨਿਕਲਦੀ ਹੈ?" } } },
    { setHeader() {}, status() { return this; }, json(value) { result = value; } });
  return { result, writes };
}

for (const language of ["hi", "pa"]) {
  test("saves a seedless Punjab GK draft in " + language, async () => {
    const { result, writes } = await save(language);
    assert.equal(result.status, "draft", result.code);
    assert.equal(result.language, language);
    assert.equal(writes, 1);
  });
}
test("rejects incomplete identity, different English content and answer remapping before writing", async () => {
  for (const [overrides, answer, code] of [
    [{ questionLanguageId: "different" }, 3, "SOURCE_NOT_ELIGIBLE"],
    [{ qlId: "" }, 3, "SOURCE_NOT_ELIGIBLE"],
    [{ packageId: "unregistered" }, 3, "SOURCE_NOT_ELIGIBLE"],
    [{ stem: "Changed" }, 3, "SOURCE_PARITY_FAILED"],
    [{}, 0, "ANSWER_MAPPING_CHANGED"],
  ]) {
    const { result, writes } = await save("hi", overrides, answer);
    assert.equal(result.code, "NATIVE_EDITORIAL_" + code);
    assert.equal(writes, 0);
  }
});
