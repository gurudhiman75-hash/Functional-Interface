import { punKey } from "../../../../../question-studio/pun-selection";
import assert from "node:assert/strict";
import test from "node:test";
import { CP001_FAMILIES, getCP001BreadthReport } from "./generator";
import { CP001_LETTERS, CP001_DUTT, CP001_LAGAAN, CP001_LAGAKHARS } from "./CP001-authorities";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter } from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";

const capacities: Record<string,number> = getCP001BreadthReport().capacities;
const alphabet = CP001_LETTERS.slice(0,35).map(x => x.letter);
const signs = [...CP001_LAGAAN.slice(1),...CP001_LAGAKHARS,...CP001_DUTT];
for (const family of CP001_FAMILIES) {
  const id = family.familyId;
  test(`${id} review batch replays and exhausts its prompts before repeating`,async () => {
    const count = Math.min(50, capacities[id]!);
    const req = {packageId:"PUN-001",canonicalProblemId:"PUN-001-CP001-"+id,
      language:"pa" as const, difficulty:family.targetDifficulties[0]!, runtimeMode:"review-only",count,seed:"gap-review"};
    const batch = await adapter.generate(req);
    assert.deepEqual(batch,await adapter.generate(req));
    assert.equal(batch.questions.length,count);
    assert.equal(new Set(batch.questions.map(q => q.stem)).size,count);
    for (const q of batch.questions) {
      assert.equal(q.familyId,id);
      assert.equal(q.humanReviewApproved,false);
      assert.equal(q.questionBankAcceptanceMode,"FULL_RELEASE");
      assert.equal(q.manualApprovalRequired,true);
      assert.equal(q.publiclyPublishable,false);
      assert.equal(q.testEligible,false);
      const replay = family.generate(Number(q.generationSeed),req.difficulty);
      assert.deepEqual(q.options,replay.options);
      assert.equal(q.correctIndex,replay.correctIndex);
    }
  });
  if (Number(id.slice(1)) < 13) continue;
  test(`${id} check each new answer against the spelling or reference key`, () => {
    for (let seed=1; seed<=capacities[id]!; seed++) {
      const q = family.generate(seed,family.targetDifficulties[0]!);
      const key = q.options[q.correctIndex]!;
      const quoted = Array.from(q.stem.matchAll(/‘([^’]+)’/gu), m => m[1]!);
      if(Number(id.slice(1))>=20) {
        const abc = (l:string)=>alphabet.indexOf(l);
        const marks=(s:string)=>Array.from(s).filter(c=>"ਾਿੀੁੂੇੈੋੌ".includes(c));
        const names=(s:string)=>marks(s).map(c=>CP001_LAGAAN.find(l=>l.symbol===c)!.namePa);
        const nasal=(s:string)=>alphabet[5*Math.floor(abc(s)/5)+4]!;
        const marked=(s:string)=>[...new Set(s.match(/[ਂੱੰ]/gu)??[])].join("");
        const byGroup=(s:string)=>Math.floor(abc(s)/5);
        const w=quoted[0]!;
        const number=Number(q.stem.match(/[0-9]+/u)?.[0]);
        const only=(accept:(s:string)=>boolean)=>assert.deepEqual(q.options.filter(accept),[key]);
        assert.equal(new Set(q.options).size,4);
        assert.ok(q.explanation && !/undefined|‘਼/u.test(q.explanation+q.stem));
        switch(id) {
          case "F20": assert.equal(Number(key),abc(w)+1); break;
          case "F21": assert.equal(key,alphabet[number-1]); break;
          case "F22": assert.equal(Number(key),abc(quoted[1]!)-abc(w)-1); break;
          case "F23": {
            const parts=q.stem.split("\n")[0]!.slice(1,-1).replace("___",key).split(", ");
            assert.deepEqual(parts,alphabet.slice(abc(parts[0]!),abc(parts[0]!)+4)); break;
          }
          case "F24": {
            const k=["ਕੰਠੀ","ਤਾਲਵੀ","ਮੂਰਧਨੀ","ਦੰਤੀ","ਹੋਠੀ"].findIndex(s=>q.stem.includes(s));
            assert.equal(key,alphabet[(k+1)*5+number-1]); break;
          }
          case "F25": only(o=>q.options.filter(v=>byGroup(o)===byGroup(v)).length===1); break;
          case "F26": assert.equal(key,nasal(w)); break;
          case "F27": assert.equal(key,w.split(", ").sort((a,b)=>abc(a[1]!)-abc(b[1]!)).join(", ")); break;
          case "F28": assert.equal(key,names(w).join(", ")); break;
          case "F29": assert.equal(Number(key),marks(w).length); break;
          case "F30": only(o=>marks(o).length===marks(w).length); break;
          case "F31": only(o=>{const [word,label]=o.split(" — ");return names(word!)[0]!==label}); break;
          case "F32": {
            const truth=quoted.map((s,k)=>q.stem.split("\n")[k]!.includes(" "+names(s)[0]+" "));
            assert.equal(key,["ਕੋਈ ਵੀ ਨਹੀਂ","ਕੇਵਲ ਪਹਿਲਾ","ਕੇਵਲ ਦੂਜਾ","ਦੋਵੇਂ"][Number(truth[0])+2*Number(truth[1])]); break;
          }
          case "F33": assert.equal(key,w[w.indexOf("ੱ")+1]); break;
          case "F34": assert.equal(key,w.slice(w.indexOf("਼")-1,w.indexOf("਼")+1)); break;
          case "F35": {
            const columns=q.stem.split("\n\n").map(block=>block.split("\n").filter(x=>/^[ੳਅੲਸ1-4]\. /u.test(x)).map(x=>x.slice(3)));
            assert.equal(key,columns[0]!.map(s=>columns[1]!.indexOf(names(s)[0]!)+1).join(", ")); break;
          }
          case "F36": assert.equal(key,w[0]!+signs.find(s=>q.stem.includes("ਦੀ ਥਾਂ "+s.namePa+" "))!.symbol); break;
          case "F37": assert.equal(key,"ਦਿਨ ਦੀਨ ਪੁਲ ਪੂਲ ਮੇਲ ਮੈਲ ਕੋਲ ਕੌਲ ਚੋਰ ਚੌਰ ਮੋਰ ਸੇਰ ਸ਼ੇਰ ਪਤਾ ਪੱਤਾ ਸੁੱਟ ਸੱਟ ਘਰ ਘੜ ਪੜ੍ਹ".normalize().split(" ")[seed-1]); break;
          case "F38": assert.equal(marked(w).length,1); only(o=>marked(o)===marked(w)); break;
          case "F39": assert.equal(key,Array.from(q.stem.matchAll(/([ਕਚਟਤਪ])-ਵਰਗ/gu),m=>nasal(m[1]!)).join(", ")); break;
          case "F40": only(o=>marks(o).join("")===marks(w).join("")); break;
          default: assert.fail("Missing reference check for "+id);
        }
      }
      if (id==="F13") {
        assert.equal(Number(key),[10,3,6,3,32,41,3,9,3,7,25,5][seed-1]);
      } else if (id==="F14") {
        const expected = ["ਅੱਧਕ","ਨਾਸਕੀ ਧੁਨੀ ਦਰਸਾਉਣਾ","ਬਿੰਦੀ ਤੇ ਟਿੱਪੀ","ਪਹਿਲਾ ਨਾਸਕੀ ਧੁਨੀ ਦੱਸਦਾ ਹੈ ਤੇ ਦੂਜਾ ਅੱਖਰ ਦੀ ਧੁਨੀ ਬਦਲਦਾ ਹੈ","ੳ, ਅ, ੲ","ਖ਼, ਗ਼","ਅ, ਇ, ਉ","ਇ, ਈ","ਇ, ਈ, ਏ","ਉ, ਊ, ਓ","ਟਿੱਪੀ","ਥ, ਸ","ਬਿੰਦੀ, ਟਿੱਪੀ","ਟਿੱਪੀ, ਬਿੰਦੀ"];
        assert.equal(key,expected[seed-1]!.normalize("NFC"));
      } else if (id==="F15") {
        const mark = signs.find(s=>q.stem.includes(" "+s.namePa+" "))!;
        const passing = q.options.filter(w=>w.includes(mark.symbol)!==q.stem.includes("ਨਹੀਂ"));
        assert.deepEqual(passing,[key]);
      } else if (id==="F16" || id==="F19") {
        const given = q.stem.split("‘")[1]!.split("’")[0]!.split(", ");
        const pos = (w:string) => alphabet.indexOf(w[0]!);
        assert.ok(given.every(w=>pos(w)>=0));
        for(const option of q.options) assert.deepEqual(option.split(", ").sort(),[...given].sort());
        assert.equal(key,given.sort((a,b)=>pos(a)-pos(b)).join(", "));
      } else if (id==="F17") {
        assert.equal(Number(key),alphabet.indexOf(quoted[1]!)-alphabet.indexOf(quoted[0]!)+1);
      } else if (id==="F18") {
        const visible = CP001_LAGAAN.slice(1).map(x=>x.symbol);
        assert.equal(Number(key),Array.from(quoted.join("")).filter(c=>visible.includes(c)).length);
      }
    }
  });
}

test("CP001 does not repeat a prompt to fill an oversized family request",async()=>{
  const req={packageId:"PUN-001",canonicalProblemId:"PUN-001-CP001-F04",language:"pa" as const,
    difficulty:"Easy" as const,runtimeMode:"review-only",count:11,seed:"short-family"};
  await assert.rejects(async()=>adapter.generate(req),/No unused/);
});

test("CP001 mixed batches with history maintain stem variety",async()=>{
  for (const difficulty of ["Mixed","Easy","Medium","Hard"] as const) {
    const req={packageId:"PUN-001",canonicalProblemId:"PUN-001-CP001",language:"pa" as const,
      difficulty,runtimeMode:"review-only",count:50,seed:"mixed-review",punExcludedKeys:[] as string[]};
    const batch=await adapter.generate(req);
    assert.equal(new Set(batch.questions.map(q=>q.stem)).size,50);
    const keys=batch.questions.map(q=>punKey(q.stem,q.options,q.questionId,q.correctIndex));
    const next=await adapter.generate({...req,punExcludedKeys:keys});
    assert.equal(next.questions.length,50);
    assert.ok(next.questions.every(q=>!keys.includes(punKey(q.stem,q.options,q.questionId,q.correctIndex))));
  }
});

test("CP001 negative choices follow the written marks",()=>{
  for(const id of ["F08","F09"]) {
    const f=CP001_FAMILIES.find(f=>f.familyId===id)!;
    let no=0;
    for(let i=1;i<=capacities[id]!;i++){
      const q=f.generate(i,"Medium");
      const w=q.stem.split("‘")[1]!.split("’")[0]!;
      const symbol=(id==="F08"?CP001_LAGAKHARS:CP001_DUTT).find(m=>w.includes(m.symbol));
      if(!symbol) no++;
      assert.equal(q.options[q.correctIndex],symbol?.namePa??(id==="F08"?"ਕੋਈ ਲਗਾਖਰ ਨਹੀਂ":"ਕੋਈ ਦੁੱਤ ਅੱਖਰ ਨਹੀਂ"));
    }
    assert.equal(no,capacities[id]!/4);
  }
});

test("CP001 specifies the intended consonant when it occurs twice",()=>{
  const f=CP001_FAMILIES.find(f=>f.familyId==="F06")!;
  const rows=Array.from({length:capacities.F06!},(_,i)=>f.generate(i+1,"Medium"));
  for(const [word,letter,label] of [["ਵੇਰਵਾ","ਵ","ਲਾਂ"],["ਮੌਸਮ","ਮ","ਕਨੌੜਾ"],["ਗ਼ੈਰ","ਗ਼","ਦੁਲਾਵਾਂ"]] as const){
    const q=rows.find(q=>q.stem.includes("‘"+word+"’"))!;
    const needle=(word==="ਗ਼ੈਰ"?"":"ਪਹਿਲੇ ")+"‘"+letter+"’";
    assert.ok(q.stem.includes(needle) && q.explanation.includes(needle));
    assert.equal(q.options[q.correctIndex],label);
  }
});


test("Fresh CP001 draws balance families within each requested difficulty", async () => {
  for (const difficulty of ["Mixed","Easy","Medium","Hard"] as const) {
    const eligible = CP001_FAMILIES.filter(f => difficulty === "Mixed" || f.targetDifficulties.includes(difficulty));
    const batch = await adapter.generate({packageId:"PUN-001", canonicalProblemId:"PUN-001-CP001",
      language:"pa", difficulty, count:50, seed:"coverage", punExcludedKeys:[]});
    const counts = eligible.map(f=>batch.questions.filter(q=>q.familyId===f.familyId).length);
    assert.equal(counts.reduce((a,b)=>a+b,0),50);
    assert.ok(Math.max(...counts)-Math.min(...counts)<=1);
    for (const q of batch.questions) {
      const family=eligible.find(f=>f.familyId===q.familyId)!;
      const replay=family.generate(Number(q.generationSeed),family.targetDifficulties[0]!);
      assert.deepEqual(q.options,replay.options);
      assert.equal(q.stem,replay.stem);
      assert.equal(q.difficulty,replay.difficulty);
    }
  }
});

test("A second batch cannot recycle the 68 F01 prompts by changing distractors", async () => {
  const request = { packageId:"PUN-001", canonicalProblemId:"PUN-001-CP001-F01", language:"pa" as const, difficulty:"Easy" as const };
  const keys:string[] = [], prompts=new Set<string>();
  for (const count of [25,25,18]) {
    const {questions} = await adapter.generate({...request, count, seed:"batch-"+keys.length, punExcludedKeys:keys});
    for(const q of questions){
      prompts.add(String(q.stem));
      keys.push(punKey(q.stem,q.options,q.questionId,q.correctIndex));
    }
  }
  assert.equal(prompts.size,68);
  await assert.rejects(adapter.generate({...request,count:1,seed:"again",punExcludedKeys:keys}),/No unused/);
});
