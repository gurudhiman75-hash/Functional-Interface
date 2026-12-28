import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CP003_NOUN_AUTHORITIES, CP003_NOUN_CATEGORY_NAMES } from "./CP003-noun-corpus";
import { CP003_PRONOUN_CONTEXTS, CP003_PRONOUN_CATEGORY_NAMES } from "./CP003-pronoun-corpus";
import { CP003_PRONOUN_PARADIGMS } from "./CP003-authorities";
import { CP003_FAMILIES, getCP003BreadthReport } from "./generator";
import { nounRows, pronounRows, agreementRows, objectRows } from "./CP003-contexts";
import { authoredSets } from "../expansion/practice";

const read = (name: string) => readFileSync(new URL(name, import.meta.url), "utf8");
const rows = read("CP003-evidence.tsv").trimEnd().split("\n").slice(1);
const sources = read("CP003-sources.md");
const spelling = new Set(read("../CP002/CP002-evidence.tsv").normalize("NFC").split("\n").map(line => {
  const [word,,refs,papers] = line.split("\t");
  return [word,refs,papers].join("\t");
}));
const evidence = new Map<string,string>();
for (const row of rows) {
  const [id,,word,ref,papers,rule] = row.split("\t");
  assert(id && word && ref && rule && !evidence.has(id));
  if (/^W\d+$/.test(ref)) assert(sources.includes("[" + ref + "](<https://") && !papers);
  else assert(spelling.has([word,ref,papers].join("\t")));
  evidence.set(id,word);
}
function verify(id: string, target: string) {
  assert.equal(evidence.get(id), target.normalize("NFC"), id);
  evidence.delete(id);
}
for (const t of CP003_NOUN_AUTHORITIES) verify(t.id,t.word);
for (const t of CP003_PRONOUN_CONTEXTS) verify(t.id,t.target);
for (const p of CP003_PRONOUN_PARADIGMS) {
  for (const [relation,forms] of Object.entries(p.forms)) {
    forms.split(" / ").forEach((w,i) => verify(p.id+"-"+relation+(i ? "-alt"+i : ""),w));
  }
}
for (const [id,,answer] of authoredSets.find(x => x.cp === "CP003")!.rows) verify(id,answer);
const expected = new Map<string,string>();
const sentences = new Set(CP003_PRONOUN_CONTEXTS.map(p => p.sentence));
for (const [id,,target,sentence] of [...nounRows,...pronounRows,...agreementRows,...objectRows]) {
  verify("CP003-"+id,target);
  assert(!sentences.has(sentence),sentence);
  sentences.add(sentence);
  assert(sentence.includes(id.startsWith("N") || id.startsWith("P") ? target : "___"));
}
assert.equal(evidence.size,0);
for (const [id,c] of nounRows) expected.set("CP003-"+id,CP003_NOUN_CATEGORY_NAMES[c]);
for (const [id,c] of pronounRows) expected.set("CP003-"+id,CP003_PRONOUN_CATEGORY_NAMES[c]);
for (const [id,,form] of [...agreementRows,...objectRows]) expected.set("CP003-"+id,form);
const limits: Record<string,number> = getCP003BreadthReport().capacities;
const touched = new Set<string>();
let tested = 0;
for (const f of CP003_FAMILIES.filter(x => Number(x.familyId.slice(1)) >= 14)) {
  for (let i=1; i<=limits[f.familyId]!; i++) {
    const q = f.generate(i,f.targetDifficulties[0]!);
    const answers = q.metadata.authorityIds.map(id => {
      touched.add(id);
      assert(expected.has(id));
      return expected.get(id);
    });
    assert.equal(q.options[q.correctIndex],answers.join(" — "));
    tested++;
  }
}
assert.equal(touched.size,182);
assert.equal(tested,10072);
console.log(rows.length,"evidence rows and",tested,"new answers checked");
