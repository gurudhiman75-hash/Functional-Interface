import { authoredSets } from "../expansion/practice";
import { CP014_WORDS, CP014_LOOKALIKES } from "./CP014-word-authorities";
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { CP014_ADMIN_TERMS } from "./CP014-authorities";
import { CP014_ALL_PASSAGES } from "./CP014-passages";
import { CP014_VOCABULARY_AUTHORITIES,CP014_SUPPORT_AUTHORITIES } from "./CP014-context-authorities";
import { CP014_TRANSLATION_AUTHORITIES } from "./CP014-translation-authorities";
import { CP014_FAMILIES,getCP014BreadthReport } from "./engine";

assert.equal(CP014_ALL_PASSAGES.length,52);
assert.equal(CP014_ADMIN_TERMS.length,215);
assert.equal(CP014_VOCABULARY_AUTHORITIES.length,32);
assert.equal(CP014_SUPPORT_AUTHORITIES.length,32);
assert.equal(CP014_TRANSLATION_AUTHORITIES.length,52);
assert.equal(CP014_FAMILIES.length,16);

const banned=/(ਟਕਸਾਲੀ|ਸਿੱਧੇ ਅਰਥ|ਪ੍ਰਮਾਣਿਤ|ਬਾਕੀ ਤਿੰਨ|ਬਾਕੀ ਵਿਕਲਪ|ਟ੍ਰਿਕ|ਸ਼ਾਰਟਕੱਟ)/u;
const passageIds=new Set<string>(),qIds=new Set<string>();
const typeCounts=new Map<string,number>();
let passageQuestions=0;
for(const p of CP014_ALL_PASSAGES){
 assert(!passageIds.has(p.id),p.id+": duplicate passage id");passageIds.add(p.id);
 assert.equal(p.textPa,p.textPa.normalize("NFC"),p.id+": passage NFC required");
 assert(!/[A-Za-z]/.test(p.textPa),p.id+": English leakage in Punjabi passage");
 assert(!banned.test(p.textPa),p.id+": editorial clutter in passage");
 assert(p.questions.length>=2,p.id+": passage requires at least two questions");
 for(const q of p.questions){
  passageQuestions++;
  assert(!qIds.has(q.qId),q.qId+": duplicate passage question id");qIds.add(q.qId);
  typeCounts.set(q.type,(typeCounts.get(q.type)??0)+1);
  assert.equal(q.distractors.length,3,q.qId+": exactly three distractors required");
  assert.equal(new Set(q.distractors).size,3,q.qId+": duplicate distractors");
  assert(!q.distractors.includes(q.correctAnswer as never),q.qId+": correct answer leaked into distractors");
  for(const value of [q.questionStem,q.correctAnswer,...q.distractors,q.explanationPa]){
   assert.equal(value,value.normalize("NFC"),q.qId+": NFC required");
   assert(!/[A-Za-z]/.test(value),q.qId+": English leakage in Punjabi passage authority");
   assert(!banned.test(value),q.qId+": editorial clutter");
  }
 }
}
assert.equal(passageQuestions,194);
assert.equal(typeCounts.get("factual"),52);
assert.equal(typeCounts.get("inferential"),52);
assert.equal(typeCounts.get("title"),50);
assert.equal(typeCounts.get("summary"),40);

const adminIds=new Set<string>(),englishConcepts=new Set<string>(),punjabiTerms=new Set<string>();
const normEn=(s:string)=>s.normalize("NFKC").toLowerCase().replace(/[‐‑‒–—-]/g," ").replace(/[().,:'"]/g,"").replace(/\s+/g," ").trim();
for(const a of CP014_ADMIN_TERMS){
 assert(!adminIds.has(a.id),a.id+": duplicate admin id");adminIds.add(a.id);
 const en=normEn(a.englishTerm);
 assert(!englishConcepts.has(en),a.id+": duplicate normalized English concept");englishConcepts.add(en);
 assert(!punjabiTerms.has(a.punjabiTerm),a.id+": duplicate Punjabi term");punjabiTerms.add(a.punjabiTerm);
 assert(a.donorIds.length>=1,a.id+": donor provenance required");
 assert.equal(a.sourceStatus,"REVIEW_PENDING");
 assert.equal(a.punjabiTerm,a.punjabiTerm.normalize("NFC"),a.id+": Punjabi term NFC required");
 assert(!/[A-Za-z]/.test(a.punjabiTerm),a.id+": English leakage in Punjabi term");
 assert(!/[()/]/.test(a.punjabiTerm),a.id+": answer term must be concise, not contain alternative glosses");
 assert(!banned.test(a.punjabiTerm),a.id+": editorial clutter in Punjabi term");
 assert(a.explanationPa.includes(a.englishTerm)&&a.explanationPa.includes(a.punjabiTerm),a.id+": explanation must teach the mapping");
}
assert.equal(adminIds.size,215);
assert.equal(englishConcepts.size,215);
assert.equal(punjabiTerms.size,215);

const passageMap=new Map(CP014_ALL_PASSAGES.map(p=>[p.id,p]));
const contextIds=new Set<string>();
for(const a of CP014_VOCABULARY_AUTHORITIES){
 assert(!contextIds.has(a.id),a.id+": duplicate context id");contextIds.add(a.id);
 const p=passageMap.get(a.passageId);assert(p,a.id+": passage missing");
 assert(p!.textPa.includes(a.token),a.id+": vocabulary token must occur in passage");
 assert.equal(a.distractors.length,3);assert.equal(new Set(a.distractors).size,3);assert(!a.distractors.includes(a.meaningPa as never));
 for(const v of [a.token,a.meaningPa,...a.distractors,a.explanationPa]){assert(!/[A-Za-z]/.test(v),a.id+": English leakage");assert(!banned.test(v));}
}
for(const a of CP014_SUPPORT_AUTHORITIES){
 assert(!contextIds.has(a.id),a.id+": duplicate context id");contextIds.add(a.id);
 assert(passageMap.has(a.passageId),a.id+": passage missing");
 assert.equal(a.distractors.length,3);assert.equal(new Set(a.distractors).size,3);assert(!a.distractors.includes(a.supportedStatement as never));
 for(const v of [a.supportedStatement,...a.distractors,a.explanationPa]){assert(!/[A-Za-z]/.test(v),a.id+": English leakage");assert(!banned.test(v));}
}
const translationIds=new Set<string>(),translationGroups=new Map<string,number>();
for(const a of CP014_TRANSLATION_AUTHORITIES){
 assert(!translationIds.has(a.id),a.id+": duplicate translation id");translationIds.add(a.id);
 translationGroups.set(a.group,(translationGroups.get(a.group)??0)+1);
 assert(/[A-Za-z]/.test(a.english),a.id+": English source required");
 assert(!/[A-Za-z]/.test(a.punjabi),a.id+": English leakage in Punjabi target");
 assert.equal(a.wrongPunjabi.length,3);assert.equal(new Set(a.wrongPunjabi).size,3);assert(!a.wrongPunjabi.includes(a.punjabi as never));
 for(const v of [a.punjabi,...a.wrongPunjabi,a.explanationPa]){assert(!banned.test(v));}
}
assert.equal(translationGroups.size,13);
for(const [group,count] of translationGroups)assert.equal(count,4,group+": translation group must contain four authorities");

const wordsEn=new Set<string>(),wordsPa=new Set<string>();
for(const w of CP014_WORDS){
 assert(!wordsEn.has(w.english)&&!wordsPa.has(w.punjabi),w.id+": duplicate word");wordsEn.add(w.english);wordsPa.add(w.punjabi);
 assert(!englishConcepts.has(normEn(w.english)),w.id+": already an administrative term");
 assert(!/[A-Za-z]/.test(w.punjabi)&&w.punjabi===w.punjabi.normalize("NFC"),w.id);
 assert(CP014_WORDS.filter(x=>x.group===w.group).length>=8,w.group+": group too small");
}
for(const item of CP014_LOOKALIKES){
 assert(!wordsPa.has(item.punjabi),item.id+": reverse translation overlaps an existing prompt");
 assert(!item.wrong.includes(item.english));
}
assert.equal(new Set([...CP014_WORDS,...CP014_LOOKALIKES].map(x=>x.punjabi.normalize("NFC"))).size,191);
// The CI bundle runs from api-server/dist. Source runs use adjacent files.
const evidenceRoot=existsSync(new URL("./CP014-SOURCES.md",import.meta.url))
 ? new URL("./",import.meta.url)
 : new URL("../src/punjabi-v1/packages/PUN-001/checkpoints/CP014/",import.meta.url);
const ledger=readFileSync(new URL("CP014-SOURCES.md",evidenceRoot),"utf8");
const additions=CP014_WORDS.slice(88);
assert.equal(additions.length,83);
assert.equal(new Set(additions.map(w=>w.example)).size,83);
for(const [i,w] of additions.entries()){
 assert.equal(w.id,"CP014-WRD-"+String(i+89).padStart(3,"0"));
 assert.equal(w.fromPaper,false);
 assert(!punjabiTerms.has(w.punjabi),w.id+": duplicate administrative cue");
 assert(w.example && /[।?]$/u.test(w.example),w.id+": example required");
 assert(ledger.includes(`| ${w.id} | ${w.english} | ${w.punjabi} |`),w.id+": reference mismatch");
}
const term=(en:string)=>CP014_ADMIN_TERMS.find(x=>x.englishTerm===en)?.punjabiTerm;
assert.equal(term("Plaintiff"),"ਮੁੱਦਈ".normalize("NFC"));
assert.equal(term("Defendant"),"ਮੁੱਦਾਅਲਾ".normalize("NFC"));

for(const [en,pa] of Object.entries({
 "Explanation":"ਵਿਆਖਿਆ", "Increment":"ਤਨਖ਼ਾਹ ਵਿੱਚ ਵਾਧਾ", "Priority":"ਤਰਜੀਹ",
 "Unanimous":"ਇਕਮਤ", "Adjournment":"ਮੁਲਤਵੀਕਰਨ", "Backlog":"ਪਿਛਲਾ ਬਕਾਇਆ"
}))assert.equal(term(en),pa.normalize("NFC"));
assert(!CP014_ADMIN_TERMS.find(x=>x.englishTerm==="Sanction")!.distractors.includes("ਸਜ਼ਾ".normalize("NFC")));
const breadth=getCP014BreadthReport();
assert.equal(breadth.passageCount,52);
assert.equal(breadth.passageQuestionAuthorities,194);
assert.equal(breadth.administrativeAuthorities,215);
assert.equal(breadth.vocabularyAuthorities,32);
assert.equal(breadth.supportedStatementAuthorities,32);
assert.equal(breadth.sentenceTranslationAuthorities,52);
assert.equal(breadth.totalAtomicAuthorities,716);
assert.equal(breadth.totalSemanticCapacity,2881);

const audit=readFileSync(new URL("CP014-AUDIT.tsv",evidenceRoot),"utf8").trimEnd().split("\n").slice(1);
const reviewed=audit.map(line=>line.split("\t")).filter(cols=>
 ["Bilingual","Glossary sense","Meaning"].includes(cols[4]!));
assert.equal(reviewed.length,243);
for(const [id,,prompt,,category,url,note] of reviewed){
 assert.equal(new URL(url!).protocol,"https:",id);
 assert(note?.trim(),id);
 assert.equal([...CP014_ADMIN_TERMS,...CP014_WORDS,...CP014_LOOKALIKES]
  .some(x=>x.id===id && ("englishTerm" in x ? x.englishTerm : x.english)===prompt),true,id+" "+category);
}
const explanationTerm=CP014_ADMIN_TERMS.find(a=>a.id==="ADM-A200")!;
assert.equal(explanationTerm.englishTerm,"Explanation");
assert.equal(explanationTerm.punjabiTerm,"ਵਿਆਖਿਆ");
assert(!explanationTerm.distractors.some(x=>x.normalize("NFC").replace(/ੱ/gu,"")==="ਸਪਸ਼ਟੀਕਰਨ".normalize("NFC")));
assert(explanationTerm.explanationPa.includes("ਵਿਆਖਿਆ"));
const readings=new Map(audit.map(line=>{
 const columns=line.split("\t");
 assert.equal(columns.length,7);
 return [columns[0]!,columns[3]!] as const;
}));
assert.equal(audit.length,768);
assert.equal(readings.size,768);
for(const passage of CP014_ALL_PASSAGES)
 for(const q of passage.questions)assert.equal(readings.get(q.qId),q.correctAnswer);
for(const x of CP014_ADMIN_TERMS)assert.equal(readings.get(x.id),x.punjabiTerm);
for(const x of [...CP014_WORDS,...CP014_LOOKALIKES,...CP014_TRANSLATION_AUTHORITIES])
 assert.equal(readings.get(x.id),x.punjabi);
for(const x of CP014_VOCABULARY_AUTHORITIES)assert.equal(readings.get(x.id),x.meaningPa);
for(const x of CP014_SUPPORT_AUTHORITIES)assert.equal(readings.get(x.id),x.supportedStatement);
const everyday=authoredSets.find(set=>set.cp==="CP014"&&set.familyId==="F14")!;
assert.equal(everyday.rows.length,52);
for(const [id,,answer] of everyday.rows)assert.equal(readings.get(id),answer);

const global=new Set<string>();
const f08Outcomes=new Set<string>();
for(const family of CP014_FAMILIES){
 const local=new Set<string>();
 const primaryCoverage=new Set<string>();
 const secondaryCoverage=new Set<string>();
 for(const difficulty of family.targetDifficulties){
  for(let seed=1;seed<=family.semanticCapacity;seed++){
   const q=family.generate(seed,difficulty);
   if(family.familyId==="F15"||family.familyId==="F16"){
    const word=CP014_WORDS[seed-1]!;
    assert.equal(q.options[q.correctIndex],family.familyId==="F15"?word.punjabi:word.english);
    if(word.example)assert(q.explanation.includes(word.example));
   }
   assert.equal(q.options.length,4,q.id+": four options required");
   assert.equal(new Set(q.options).size,4,q.id+": duplicate options");
   assert(q.correctIndex>=0&&q.correctIndex<4,q.id+": invalid correct index");
   assert.equal(q.metadata.cpId,"PUN-001-CP014");
   assert.equal(q.metadata.lifecycle,"REVIEW_ONLY");
   assert.equal(q.metadata.subtype,family.subtype);
   assert(!banned.test(q.stem+" "+q.explanation),q.id+": editorial filler");
   assert(!local.has(q.metadata.fingerprint),q.id+": duplicate family fingerprint");local.add(q.metadata.fingerprint);
   assert(!global.has(q.metadata.fingerprint),q.id+": cross-family fingerprint collision");global.add(q.metadata.fingerprint);

   if(family.familyId==="F01"||family.familyId==="F02"||family.familyId==="F03"){
    primaryCoverage.add(q.metadata.authorityIds[1]!);
   }else if(family.familyId==="F07"){
    primaryCoverage.add(q.metadata.authorityIds[1]!);
    secondaryCoverage.add(q.metadata.authorityIds[2]!);
   }else{
    primaryCoverage.add(q.metadata.authorityIds[0]!);
    if(family.familyId==="F08"){
     secondaryCoverage.add(q.metadata.authorityIds[1]!);
     f08Outcomes.add(q.options[q.correctIndex]!);
    }
   }
  }
 }
 assert.equal(local.size,family.semanticCapacity,family.familyId+": semantic capacity mismatch");
 const expected=family.familyId==="F01"?52
  :family.familyId==="F02"?52
  :family.familyId==="F03"?90
  :family.familyId==="F07"?194
  :(family.familyId==="F04"||family.familyId==="F05"||family.familyId==="F06"||family.familyId==="F08")?215
  :(family.familyId==="F09"||family.familyId==="F10")?32
  :(family.familyId==="F15"||family.familyId==="F16")?171
  :family.familyId==="F17"?20
  :family.familyId==="F13"?36:52;
 assert.equal(primaryCoverage.size,expected,family.familyId+": exhaustive primary authority coverage required");
 if(family.familyId==="F07")assert.equal(secondaryCoverage.size,194,"F07 must exercise all passage questions in second position");
 if(family.familyId==="F08")assert.equal(secondaryCoverage.size,215,"F08 must exercise all admin authorities in second position");
}
assert.equal(global.size,2881);
assert.equal(f08Outcomes.size,4,"F08 must expose all four truth outcomes");

// Reconstruct the key from the source record independently of option order.
const questionsById=new Map(CP014_ALL_PASSAGES.flatMap(p=>p.questions.map(q=>[q.qId,q] as const)));
const adminById=new Map(CP014_ADMIN_TERMS.map(a=>[a.id,a] as const));
const outcomes=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"];
for(const family of CP014_FAMILIES){
 for(let i=0;i<family.semanticCapacity;i++){
  const q=family.generate(i+1,family.targetDifficulties[0]!);
  const [first,second,third]=q.metadata.authorityIds;
  const answer=q.options[q.correctIndex]!;
  const admin=adminById.get(first!);
  let expected:string;
  switch(family.familyId){
   case "F01":case "F02":case "F03":expected=questionsById.get(second!)!.correctAnswer;break;
   case "F04":expected=admin!.punjabiTerm;break;
   case "F05":expected=admin!.englishTerm;break;
   case "F06":expected=admin!.englishTerm+" — "+admin!.punjabiTerm;break;
   case "F07":expected=questionsById.get(second!)!.correctAnswer+" — "+questionsById.get(third!)!.correctAnswer;break;
   case "F08":{
    const claims=q.stem.split("\n");
    const wrong=[admin!,adminById.get(second!)!].map((source,j)=>{
     assert(claims[j]!.includes("‘"+source.englishTerm+"’"));
     return !claims[j]!.includes("‘"+source.punjabiTerm+"’");
    });
    expected=outcomes[Number(wrong[0])*2+Number(wrong[1])]!;
    break;
   }
   case "F09":expected=CP014_VOCABULARY_AUTHORITIES[i]!.meaningPa;break;
   case "F10":expected=CP014_SUPPORT_AUTHORITIES[i]!.supportedStatement;break;
   case "F11":expected=CP014_TRANSLATION_AUTHORITIES[i]!.punjabi;break;
   case "F12":expected=CP014_TRANSLATION_AUTHORITIES[i]!.english;break;
   case "F13":{
    const source=CP014_TRANSLATION_AUTHORITIES[Math.floor(i/3)]!;
    expected=source.english+" — "+source.wrongPunjabi[i%3];
    break;
   }
   case "F15":case "F16":continue; // Both directions checked above.
   case "F17":expected=CP014_LOOKALIKES[i]!.english;break;
   default:throw new Error("Unmapped CP014 family");
  }
  assert.equal(answer,expected.normalize("NFC"),q.id+": incorrect answer key");
 }
}

const easy=CP014_FAMILIES.find(x=>x.familyId==="F01")!.generate(1,"Easy");
const medium=CP014_FAMILIES.find(x=>x.familyId==="F02")!.generate(1,"Medium");
const hard=CP014_FAMILIES.find(x=>x.familyId==="F13")!.generate(1,"Hard");
assert(easy.metadata.authorityIds.length>=2);
assert(medium.metadata.authorityIds.length>=2);
assert(hard.stem.includes("ਅਨੁਵਾਦ")||hard.stem.includes("ਅੰਗਰੇਜ਼ੀ"));
assert.equal(hard.metadata.authorityIds.length,4);

console.log("CP014 exhaustive semantic gates passed: "+global.size+" governed questions");
console.log(JSON.stringify({...breadth,f08TruthOutcomes:[...f08Outcomes]},null,2));
