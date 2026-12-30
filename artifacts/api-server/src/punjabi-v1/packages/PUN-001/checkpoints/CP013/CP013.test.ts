import assert from "node:assert/strict";
import {
  CP013_CLASSIFICATION_ITEMS,
  CP013_TRANSFORMATION_ITEMS,
  CP013_CORRECTION_ITEMS,
} from "./CP013-authorities";
import { CP013_BLANK_SURFACES,CP013_FAMILIES,getCP013BreadthReport } from "./engine";

assert.equal(CP013_CLASSIFICATION_ITEMS.length,89);
assert.equal(CP013_TRANSFORMATION_ITEMS.length,63);
assert.equal(CP013_CORRECTION_ITEMS.length,71);
assert.equal(CP013_FAMILIES.length,11);
assert.equal(CP013_BLANK_SURFACES.length,63);

const banned=/(ਟਕਸਾਲੀ|ਸਿੱਧੇ ਅਰਥ|ਪ੍ਰਮਾਣਿਤ|ਬਾਕੀ ਤਿੰਨ|ਬਾਕੀ ਵਿਕਲਪ|ਟ੍ਰਿਕ|ਸ਼ਾਰਟਕੱਟ)/u;
const city=/(ਦਿੱਲੀ|ਚੰਡੀਗੜ੍ਹ|ਲੁਧਿਆਣਾ|ਅੰਮ੍ਰਿਤਸਰ|ਪਟਿਆਲਾ|ਜਲੰਧਰ|ਮੋਹਾਲੀ|ਬਠਿੰਡਾ|ਮਾਨਸਾ)/u;

const clsIds=new Set<string>(),clsSentences=new Set<string>();
const structures=new Set<string>(),functions=new Set<string>();
for(const a of CP013_CLASSIFICATION_ITEMS){
 assert(!clsIds.has(a.id),a.id+": duplicate classification id");clsIds.add(a.id);
 assert(!clsSentences.has(a.sentencePa),a.id+": duplicate classification sentence");clsSentences.add(a.sentencePa);
 structures.add(a.structureType);functions.add(a.functionType);
 for(const value of [a.sentencePa,a.structureType,a.functionType,a.explanationPa]){
  assert.equal(value,value.normalize("NFC"),a.id+": NFC required");
  assert(!/[A-Za-z]/.test(value),a.id+": English leakage");
  assert(!banned.test(value),a.id+": editorial clutter");
  assert(!city.test(value),a.id+": city-specific learner wording");
 }
}
assert.equal(structures.size,3);
assert.equal(functions.size,5);

const trfIds=new Set<string>(),trfOriginals=new Set<string>(),trfCorrects=new Set<string>();
for(const a of CP013_TRANSFORMATION_ITEMS){
 assert(!trfIds.has(a.id),a.id+": duplicate transformation id");trfIds.add(a.id);
 assert(!trfOriginals.has(a.originalSentence),a.id+": duplicate original transformation sentence");trfOriginals.add(a.originalSentence);
 assert(!trfCorrects.has(a.correctSentence),a.id+": ambiguous reverse transformation output");trfCorrects.add(a.correctSentence);
 assert.notEqual(a.originalSentence,a.correctSentence,a.id+": transformation must change form");
 assert.equal(a.distractors.length,3,a.id+": exactly three reviewed distractors required");
 assert.equal(new Set(a.distractors).size,3,a.id+": duplicate transformation distractors");
 assert(!a.distractors.includes(a.correctSentence as never),a.id+": correct transformation leaked into distractors");
 for(const value of [a.originalSentence,a.originalCategory,a.targetCategory,a.correctSentence,...a.distractors,a.explanationPa]){
  assert.equal(value,value.normalize("NFC"),a.id+": NFC required");
  assert(!/[A-Za-z]/.test(value),a.id+": English leakage");
  assert(!banned.test(value),a.id+": editorial clutter");
  assert(!city.test(value),a.id+": city-specific learner wording");
 }
}

const corIds=new Set<string>(),incorrects=new Set<string>(),corrects=new Set<string>();
for(const a of CP013_CORRECTION_ITEMS){
 assert(!corIds.has(a.id),a.id+": duplicate correction id");corIds.add(a.id);
 assert(!incorrects.has(a.incorrectSentence),a.id+": duplicate incorrect sentence");incorrects.add(a.incorrectSentence);
 assert(!corrects.has(a.correctSentence),a.id+": duplicate corrected sentence");corrects.add(a.correctSentence);
 assert.notEqual(a.incorrectSentence,a.correctSentence,a.id+": correction must change sentence");
 assert.equal(a.distractors.length,3,a.id+": exactly three reviewed correction distractors required");
 assert.equal(new Set(a.distractors).size,3,a.id+": duplicate correction distractors");
 assert(!a.distractors.includes(a.correctSentence as never),a.id+": correct sentence leaked into distractors");
 for(const value of [a.incorrectSentence,a.correctSentence,a.errorType,...a.distractors,a.explanationPa]){
  assert.equal(value,value.normalize("NFC"),a.id+": NFC required");
  assert(!/[A-Za-z]/.test(value),a.id+": English leakage");
  assert(!banned.test(value),a.id+": editorial clutter");
  assert(!city.test(value),a.id+": city-specific learner wording");
 }
}

for(const excluded of ["CLS-083","TRF-044","TRF-057","COR-006","COR-011","COR-012","COR-018","COR-019","COR-046","COR-055","COR-070","COR-075","TRF-009","TRF-010","TRF-023","TRF-030","TRF-037","TRF-060","TRF-063","TRF-066","TRF-074","TRF-075"]){
 assert(!clsIds.has(excluded)&&!trfIds.has(excluded)&&!corIds.has(excluded),excluded+": excluded donor authority leaked back in");
}

const classes=new Map(CP013_CLASSIFICATION_ITEMS.map(a=>[a.id,a]));
const changes=new Map(CP013_TRANSFORMATION_ITEMS.map(a=>[a.id,a]));
const corrections=new Map(CP013_CORRECTION_ITEMS.map(a=>[a.id,a]));
const label=(a:typeof CP013_CLASSIFICATION_ITEMS[number])=>a.structureType+" — "+a.functionType;
const verdicts=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"];
const distribution=[0,0,0,0];
const pairs=new Set<string>();
const mixed=new Set<string>();
for(const a of corrections.values()){
 const variants=[a.incorrectSentence,...a.distractors];
 assert.equal(new Set(variants).size,4,a.id);
 for(const option of variants)assert(!corrects.has(option),a.id);
}
for(const a of CP013_BLANK_SURFACES){
 assert.equal(a.template.split("____").length,2);
 assert(a.explanation.includes(a.correct),a.authorityId);
 const source=corrections.get(a.authorityId)!;
 assert.equal(a.template.replace("____",a.correct),source.correctSentence);
 for(const fill of a.distractors){
  assert(!/[।?!]/u.test(fill));
  assert([source.incorrectSentence,...source.distractors].includes(a.template.replace("____",fill)));
 }
}


const breadth=getCP013BreadthReport();
assert.equal(breadth.classificationAuthorities,89);
assert.equal(breadth.transformationAuthorities,63);
assert.equal(breadth.correctionAuthorities,71);
assert.equal(breadth.totalAtomicAuthorities,223);
assert.equal(breadth.blankCompletionAuthorities,CP013_BLANK_SURFACES.length);
assert.equal(breadth.totalSemanticCapacity,8341+71+CP013_BLANK_SURFACES.length+(89*71*4));

const global=new Set<string>();
const f11Outcomes=new Set<string>();
for(const family of CP013_FAMILIES){
 const local=new Set<string>();
 const targetCoverage=new Set<string>();
 const secondCoverage=new Set<string>();
 for(const difficulty of family.targetDifficulties){
  for(let seed=1;seed<=family.semanticCapacity;seed++){
   const q=family.generate(seed,difficulty);
   assert.equal(q.options.length,4,q.id+": four options required");
   assert.equal(new Set(q.options).size,4,q.id+": duplicate options");
   assert(q.correctIndex>=0&&q.correctIndex<4,q.id+": invalid correct index");
   assert.equal(q.metadata.cpId,"PUN-001-CP013");
   assert.equal(q.metadata.lifecycle,"REVIEW_ONLY");
   assert.equal(q.metadata.subtype,family.subtype);
   assert(!/[A-Za-z]/.test(q.stem),q.id+": English leaked into stem");
   assert(!/[A-Za-z]/.test(q.explanation),q.id+": English leaked into explanation");
   assert(!banned.test(q.stem+" "+q.explanation),q.id+": editorial filler");
   assert(!city.test(q.stem+" "+q.explanation),q.id+": city-specific wording");
   assert(!local.has(q.metadata.fingerprint),q.id+": duplicate family fingerprint");local.add(q.metadata.fingerprint);
   assert(!global.has(q.metadata.fingerprint),q.id+": cross-family fingerprint collision");global.add(q.metadata.fingerprint);
   const [id,other]=q.metadata.authorityIds;
   const answer=q.options[q.correctIndex]!;
   const c=classes.get(id!)!,t=changes.get(id!)!,a=corrections.get(id!)!;
   assert.deepEqual(family.generate(seed,difficulty),q);
   for(const text of [q.stem,q.explanation,...q.options]){
    assert.equal(text,text.normalize("NFC"));
    assert(!/[A-Za-z]/.test(text),q.id);
   }
   switch(family.familyId){
    case "F01":case "F02":
     assert(q.stem.includes(c.sentencePa));
     assert.equal(answer,family.familyId==="F01"?label(c):c.functionType);
     assert(q.explanation.includes(c.functionReasonPa));
     break;
    case "F03":case "F07":{
     const prefix=family.familyId==="F07"?t.originalSentence+" → ":"";
     assert.equal(answer,prefix+t.correctSentence);
     assert.deepEqual(new Set(q.options),new Set([t.correctSentence,...t.distractors].map(x=>prefix+x)));
     assert(q.stem.includes(t.targetCategory));
     break;
    }
    case "F04":
     assert(q.stem.includes(t.correctSentence));
     assert.equal(answer,t.originalSentence);
     assert.deepEqual(new Set(q.options),new Set(q.metadata.authorityIds.map(key=>changes.get(key)!.originalSentence)));
     break;
    case "F05":case "F09":
     assert.equal(answer,a.correctSentence);
     assert.deepEqual(q.options.filter(opt=>corrects.has(opt)),[answer]);
     if(family.familyId==="F09"){
      assert.deepEqual(new Set(q.options),new Set([answer,...q.metadata.authorityIds.slice(1).map(key=>corrections.get(key)!.incorrectSentence)]));
     }else assert(q.stem.includes(a.incorrectSentence));
     break;
    case "F06":
     assert(q.stem.includes(a.incorrectSentence));
     assert.equal(answer,a.errorType);
     assert(q.explanation.includes(a.correctSentence));
     break;
    case "F08":{
     const second=classes.get(other!)!;
     assert.notEqual(c,second);
     assert(q.stem.includes("1. "+c.sentencePa+"\n2. "+second.sentencePa));
     pairs.add(c.id+second.id);
     assert.equal(answer,label(c)+" | "+label(second));
     assert.equal(q.options.filter(x=>x.startsWith(label(c)+" | ")).length,2);
     assert.equal(q.options.filter(x=>x.endsWith(" | "+label(second))).length,2);
     break;
    }
    case "F10":{
     const blank=CP013_BLANK_SURFACES[seed-1]!;
     assert(q.stem.includes(blank.template));
     assert.equal(blank.template.replace("____",answer),a.correctSentence);
     break;
    }
    case "F11":{
     const second=corrections.get(other!)!;
     assert(q.stem.includes("“"+c.sentencePa+"”"));
     assert(q.stem.includes("“"+second.incorrectSentence+"”"));
     const lines=q.stem.split("\n");
     const score=(lines[0]!.includes("‘"+label(c)+"’")?0:2)+(lines[1]!.includes("“"+second.correctSentence+"”")?0:1);
     assert.equal(answer,verdicts[score],q.id);
     mixed.add(c.id+second.id+score);
     distribution[score]!++;
     break;
    }
   }
   targetCoverage.add(q.metadata.authorityIds[0]!);
   if(family.familyId==="F08")secondCoverage.add(q.metadata.authorityIds[1]!);
   if(family.familyId==="F11"){secondCoverage.add(q.metadata.authorityIds[1]!);f11Outcomes.add(q.options[q.correctIndex]!);}
  }
 }
 assert.equal(local.size,family.semanticCapacity,family.familyId+": semantic capacity mismatch");
 const expected:number=(family.familyId==="F01"||family.familyId==="F02"||family.familyId==="F08"||family.familyId==="F11")
  ?89
  :(family.familyId==="F03"||family.familyId==="F04"||family.familyId==="F07")
   ?63
   :family.familyId==="F10"?CP013_BLANK_SURFACES.length:71;
 assert.equal(targetCoverage.size,expected,family.familyId+": exhaustive target authority coverage required");
 if(family.familyId==="F08")assert.equal(secondCoverage.size,89,"F08 must exercise every classification authority in second position");
 if(family.familyId==="F11")assert.equal(secondCoverage.size,71,"F11 must exercise every correction authority in second position");
}
assert.equal(pairs.size,7832);
assert.equal(mixed.size,25276);
assert.deepEqual(distribution,[6319,6319,6319,6319]);
assert.equal(global.size,breadth.totalSemanticCapacity);
assert.equal(f11Outcomes.size,4,"F11 must expose all four truth outcomes");

const easy=CP013_FAMILIES.find(x=>x.familyId==="F03")!.generate(1,"Easy");
const medium=CP013_FAMILIES.find(x=>x.familyId==="F04")!.generate(1,"Medium");
const hard=CP013_FAMILIES.find(x=>x.familyId==="F11")!.generate(1,"Hard");
assert.equal(easy.metadata.authorityIds.length,1);
assert(medium.metadata.authorityIds.length>1);
assert(hard.stem.includes("ਕਥਨ 1")&&hard.stem.includes("ਕਥਨ 2"));
assert.equal(hard.metadata.authorityIds.length,2);

console.log("CP013 exhaustive semantic gates passed: "+global.size+" governed questions");
console.log(JSON.stringify(breadth,null,2));
