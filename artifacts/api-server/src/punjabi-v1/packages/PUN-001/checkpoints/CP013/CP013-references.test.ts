import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {CP013_CLASSIFICATION_ITEMS, CP013_TRANSFORMATION_ITEMS, CP013_CORRECTION_ITEMS} from "./CP013-authorities";
import {CP013_BLANK_SURFACES} from "./engine";
import {practiceSets} from "../expansion";

test("CP013 reference ledger covers every live example and its keyed reading", () => {
  const source = readFileSync(new URL("./CP013-SOURCES.md", import.meta.url), "utf8");
  const references = new Set([...source.matchAll(/^\[([A-Z]+)\]: https:\/\/\S+$/gm)].map(m => m[1]));
  const entries = new Map<string,string[]>();
  for (const line of source.split("## Superseded examples")[0]!.split("\n")) {
    if (!/^\| (CLS|TRF|COR|CP013-EX)-/.test(line)) continue;
    const fields = line.split("|").slice(1,-1).map(s => s.trim().normalize("NFC"));
    const id = fields.shift()!;
    const rules = fields.pop()!;
    assert.match(rules, /^\[[A-Z]+\]( \[[A-Z]+\])*$/, id);
    for (const code of rules.split(" ")) assert(references.has(code.slice(1,-1)), id+" "+code);
    assert(!entries.has(id), id);
    entries.set(id, fields);
  }
  assert.equal(entries.size, 700);
  function check(id:string, ...values:string[]) {
    assert.deepEqual(entries.get(id), values, id);
    entries.delete(id);
  }
  for (const a of CP013_CLASSIFICATION_ITEMS) check(a.id, a.sentencePa, a.structureType+" · "+a.functionType);
  for (const a of CP013_TRANSFORMATION_ITEMS) check(a.id, a.originalSentence, a.targetCategory, a.correctSentence);
  const fills = new Map(CP013_BLANK_SURFACES.map(b => [b.authorityId,b.correct]));
  for (const a of CP013_CORRECTION_ITEMS) check(a.id, a.correctSentence, a.errorType, fills.get(a.id) ?? "—");
  const shared = practiceSets.find(s => s.cp==="CP013" && s.familyId==="F12")!;
  assert.equal(shared.rows.length,50);
  for (const [id,stem,answer] of shared.rows) check(id,stem,answer);
  assert.equal(entries.size,0);
});
