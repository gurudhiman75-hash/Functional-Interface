import { strict as assert } from "node:assert";
import {sourcePresentations, generateAlignedSourceBatch} from "./pnc-source-presentation";
const groups=sourcePresentations();
assert.equal(groups.size,316);
for(const [id,group] of groups){
  const en=group.get("en")!;
  for(const q of group.values()){
    assert.equal(q.options![q.correctIndex!],q.answer,id);
    assert.equal(q.correctIndex,en.correctIndex,id);
    assert.equal(new Set(q.options).size,4);
    if(/^\d+$/.test(String(q.answer)))assert.deepEqual(q.options,en.options,id);
    assert.equal(q.publicReleaseAuthorized,false);
  }
}
for(const difficulty of ["Easy","Medium","Hard","mixed"] as const) {
  const batches=(["en","hi","pa"] as const).map(language=>generateAlignedSourceBatch({
    packageId:"PNC-SOURCE-REVIEW",language,count:20,seed:"aligned",difficulty
  })!.questions);
  for(const batch of batches){
    assert.equal(new Set(batch.map(q=>q.stem)).size,20);
    assert.deepEqual(batch.map(q=>q.qlId!.replace(/:(en|hi|pa)$/,"")),batches[0].map(q=>q.qlId!.replace(/:(en|hi|pa)$/,"")));
  }
}
