import assert from "node:assert/strict";
import { appendFile, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const apiRoot = resolve(root, "artifacts/api-server");
const require = createRequire(resolve(apiRoot, "package.json"));
const [model, outputPath] = process.argv.slice(2);
if (!model || !outputPath) {
  throw new Error("Usage: node scripts/draft-geo-veg-native-review.mjs <ollama-model> <output.jsonl>");
}

const { build } = require("esbuild");
const bundle = await build({
  stdin: {
    contents: `
      export { GEO_VEG_001_QUESTION_STUDIO_CORPUS_V1 as corpus }
        from "./src/question-studio/engines/knowledge-v1-geo-veg-001-adapter-v1";
      export { GEO_VEG_NATIVE_REVIEW_V1 as reviewed }
        from "./src/knowledge-v1/indian-geography/natural-vegetation-wildlife/geo-veg-001-native-review-v1";
    `,
    loader: "ts",
    resolveDir: apiRoot,
  },
  bundle: true,
  platform: "node",
  format: "esm",
  write: false,
});
const moduleUrl = "data:text/javascript;base64," + Buffer.from(bundle.outputFiles[0].text).toString("base64");
const { corpus, reviewed } = await import(moduleUrl);
assert.equal(corpus.length, 648);
const pending = new Map(corpus.filter((row) => !reviewed[row.questionId]).map((row) => {
  const { questionId, stem, options, explanation, correctIndex } = row;
  const source = { questionId, stem, options, explanation };
  const sourceHash = createHash("sha256").update(JSON.stringify({ ...source, correctIndex })).digest("hex");
  return [questionId, { source, sourceHash }];
}));

const languages = {
  hi: { script: /\p{Script=Devanagari}/u, foreign: /\p{Script=Gurmukhi}/u },
  pa: { script: /\p{Script=Gurmukhi}/u, foreign: /\p{Script=Devanagari}/u },
};
function validate(row) {
  const canonical = pending.get(row.questionId);
  assert.ok(canonical && canonical.sourceHash === row.sourceHash, "Source changed or unexpected question ID");
  for (const [language, { script, foreign }] of Object.entries(languages)) {
    const value = row[language];
    assert.equal(value?.options?.length, canonical.source.options.length);
    for (const field of [value.stem, ...value.options, value.explanation]) {
      assert.equal(typeof field, "string");
      assert.ok(field === field.trim() && field.length, "Empty or untrimmed translation");
      assert.doesNotMatch(field, foreign);
      assert.doesNotMatch(field.replace(/\b(?:NCERT|IUCN|UNESCO|WWF|II|III|IV)\b/g, ""), /[A-Za-z]{2,}/);
    }
    assert.match(value.stem, script);
    assert.match(value.explanation, script);
    assert.equal(new Set(value.options.map((field) => field.normalize("NFC"))).size, canonical.source.options.length);
  }
}

const checkpoint = resolve(outputPath);
if (process.env.GEO_VEG_VALIDATE_ONLY !== "1") await appendFile(checkpoint, "", "utf8");
const rows = (await readFile(checkpoint, "utf8")).split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
const completed = new Set();
for (const row of rows) {
  validate(row);
  assert.ok(!completed.has(row.questionId), "Duplicate checkpoint ID");
  completed.add(row.questionId);
}

if (process.env.GEO_VEG_VALIDATE_ONLY === "1") {
  assert.equal(completed.size, pending.size, "Incomplete batch");
  console.log(`Validated ${completed.size} draft records against their canonical sources.`);
} else {
  const endpoint = process.env.GEO_VEG_OLLAMA_URL ?? "http://127.0.0.1:11434/api/chat";
  const schema = {
    type: "object",
    required: ["hi", "pa"],
    properties: Object.fromEntries(Object.keys(languages).map((language) => [language, {
      type: "object",
      required: ["stem", "options", "explanation"],
      properties: {
        stem: { type: "string" },
        options: { type: "array", items: { type: "string" }, minItems: 4, maxItems: 4 },
        explanation: { type: "string" },
      },
    }])),
  };
  for (const [questionId, { source, sourceHash }] of pending) {
    if (completed.has(questionId)) continue;
    let lastError;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(180_000),
          body: JSON.stringify({
            model,
            stream: false,
            think: false,
            format: schema,
            options: { temperature: attempt ? 0.2 : 0, num_predict: 2400 },
            messages: [
              { role: "system", content: "Translate this Indian geography exam item into natural Hindi (Devanagari) and Punjabi (Gurmukhi). Preserve the question's intent, every fact, negation, quantity, and all four answer choices in the same order. Keep incorrect choices incorrect. Translate the explanation faithfully without adding facts or hints to the stem. Use natural regional terminology, retain standard acronyms and statement labels as needed, and avoid untranslated English prose. Return only the required JSON." },
              { role: "user", content: JSON.stringify(source) },
            ],
          }),
        });
        if (!response.ok) throw new Error(`Ollama returned HTTP ${response.status}`);
        const result = await response.json();
        const { hi, pa } = JSON.parse(result.message.content);
        const row = { questionId, sourceHash, hi, pa };
        validate(row);
        await appendFile(checkpoint, JSON.stringify(row) + "\n", "utf8");
        completed.add(questionId);
        lastError = undefined;
        break;
      } catch (error) {
        lastError = error;
      }
    }
    if (lastError) throw new Error(`Drafting stopped at ${questionId}. Rerun with the same output to resume.`, { cause: lastError });
    if (completed.size % 25 === 0) console.log(`${completed.size}/${pending.size} drafts saved`);
  }
  console.log(`Saved ${completed.size} bilingual drafts for editorial review.`);
}
