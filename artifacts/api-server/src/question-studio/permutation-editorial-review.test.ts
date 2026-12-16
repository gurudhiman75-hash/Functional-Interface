import { strict as assert } from "node:assert";
import { generatePermutationEngineBatch } from "./permutation-learner-polish";
import type { QuestionStudioGenerationRequest } from "./engine-types";

const owners = new Map<string, string>();
const digits = (s: string) => s.match(/\d+/g)?.sort() ?? [];
for (let id = 1; id <= 302; id++) {
  const questionLanguageId = "PNC-QL-" + String(id).padStart(3, "0");
  const packageId = id <= 106 ? "PNC-001" : id <= 269 ? "PNC-002" : "PNC-003";
  for (let k = 0; k < (id >= 270 ? 24 : 1); k++) {
    const questions = (["en", "hi", "pa"] as const).map(language =>
      generatePermutationEngineBatch({packageId, questionLanguageId, language, count: 1, seed: "pnc-audit-" + k} as QuestionStudioGenerationRequest)!.questions[0]);
    const reference = questions[0];
    assert.ok(reference.options);
    for (const q of questions) {
      const stem = String(q.stem);
      assert.ok(q.options);
      const key = q.language + "|" + stem;
      assert.equal(owners.get(key) ?? questionLanguageId, questionLanguageId, key);
      owners.set(key, questionLanguageId);
      assert.deepEqual(digits(stem), digits(String(reference.stem)), questionLanguageId);
      assert.deepEqual(digits(String(q.explanation)), digits(String(reference.explanation)), questionLanguageId);
      assert.doesNotMatch(String(q.explanation), /📌|⚠|NaN|undefined/);
      assert.equal(q.correctIndex, reference.correctIndex);
      assert.deepEqual(q.options.map(o => digits(String(o))), reference.options.map(o => digits(String(o))));
      assert.equal(new Set(q.options).size, 4);
      assert.equal(q.options[Number(q.correctIndex)], q.answer);
      assert.doesNotMatch(stem + q.explanation, /undefined|NaN|@[abc]\b/);
      if (id <= 48 || (id >= 253 && id <= 257)) {
        assert.doesNotMatch(String(q.explanation), /Stage counts|📌|⚠/);
        assert.ok(String(q.explanation).endsWith(" = " + String(q.answer).replace(/,/g, "").match(/\d+/)?.[0] + "\\)"), questionLanguageId);
      }
    }
  }
}

// Independent counts by insertion, plus exhaustive dictionary order for rank questions.
import {wordReview} from "./word-review";
function arrangements(word:string):number {
  let total=1;
  const seen=new Map<string,number>();
  for(let i=0;i<word.length;i++){
    const count=(seen.get(word[i])??0)+1;
    seen.set(word[i],count);
    total=total*(i+1)/count;
  }
  return total;
}
function dictionary(word:string):string[] {
  if(!word)return [""];
  return [...new Set(word)].sort().flatMap(c=>dictionary(word.replace(c,"")).map(rest=>c+rest));
}
for(const id of [75,76,77,79,80,105,106]){
  const answers=new Set<string>();
  for(let index=0;index<10;index++){
    const en=wordReview(id,"en",index,2)!;
    const [word,target]=en.stem.match(/\b[A-Z]{2,}\b/g)!;
    const first=en.stem.match(/begin with ([A-Z])/u)?.[1];
    if(id===79||id===80)assert.ok(first && (word.split(first).length>2)===(id===80));
    const expected=id>=105 ? dictionary(word).indexOf(target)+1 : arrangements(first?word.replace(first,""):word);
    assert.ok(expected>0);
    assert.equal(Number(en.answer),expected);
    assert.equal(new Set(en.options).size,4);
    answers.add(en.answer);
    for(const lang of ["hi","pa"] as const){
      const local=wordReview(id,lang,index,2)!;
      assert.deepEqual(local.options,en.options);
      assert.deepEqual(digits(local.explanation),digits(en.explanation));
    }
  }
  assert.ok(answers.size>=3);
}

import {variedReview} from "./pnc-varied-review";
const expanded = [112,113,120,122,133,134,135,143,144,154,155,160,161,169,170,173,174,175,176,179,180,189,194,195,196,234,235,262];
for (const id of expanded) {
  const values = new Set<string>();
  const stems = new Set<string>();
  for (let offset = 0; offset < 10; offset++) {
    const slot = offset % 4;
    const variants = (["en","hi","pa"] as const).map(lang => variedReview(id,lang,offset,slot,offset)!);
    for (const variant of variants) {
      assert.deepEqual(digits(variant.stem),digits(variants[0].stem));
      assert.deepEqual(digits(variant.explanation),digits(variants[0].explanation));
      assert.deepEqual(variant.options,variants[0].options);
      assert.equal(variant.options[slot],variant.answer);
      assert.equal(new Set(variant.options).size,4);
      assert.doesNotMatch(variant.stem+variant.explanation, /NaN|undefined|@[a-z]/);
      stems.add(variant.stem);
    }
    if(offset<5)values.add(variants[0].answer);
  }
  assert.equal(stems.size,30,String(id));
  assert.ok(values.size>=3,String(id));
}
for (const id of [112,133,154,179,262]) {
  const result=generatePermutationEngineBatch({packageId:"PNC-002",questionLanguageId:"PNC-QL-"+id,count:10,seed:"test"})!;
  assert.equal(new Set(result.questions.map(q=>q.stem)).size,10);
}
