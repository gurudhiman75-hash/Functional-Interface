import assert from "node:assert/strict";
import test from "node:test";
import { CP006_TENSE_TRIPLETS as triples, CP006_FAMILIES, getCP006BreadthReport, CP006_TRANSITIVITY_CONVERSIONS } from "./index";
import { addedFamilies, extraLimits } from "../expansion";
import { verbSets } from "./application";
import { punKey } from "../../../../../question-studio/pun-selection";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter } from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";

test("CP006 distinct tasks, stable replay, ordered explanations and narrow tense targets",()=>{
  const limits: Record<string,number> = getCP006BreadthReport().capacities;
  const ids=new Set<string>(), prompts=new Set<string>(), shifts=new Set<string>();
  let habitual=0;
  for(const family of [...CP006_FAMILIES,...addedFamilies("CP006")]){
    const f=family.familyId;
    const count=limits[f] ?? extraLimits.get(`PUN-001-CP006-${f}`)!;
    for(let seed=1;seed<=count;seed++){
      const q=family.generate(seed,family.targetDifficulties[0]!);
      const answer=q.options[q.correctIndex]!;
      assert.deepEqual(q,family.generate(seed,q.difficulty));
      assert.equal(new Set(q.options.map(o=>o.normalize())).size,4);
      assert.equal(q.metadata.lifecycle,"REVIEW_ONLY");
      ids.add(q.id);
      prompts.add(q.stem.normalize());
      const sentence=q.stem.match(/“([^”]+)”/u)?.[1];
      if(f==="F01") assert(q.options.every(o=>sentence!.includes(o)));
      if(f==="F06" || f==="F10"){
        shifts.add([sentence,answer].join("|").normalize());
        if(q.stem.includes("ਵਰਤਮਾਨ ਕਾਲ") && f==="F06"){
          assert(q.stem.includes("ਆਦਤ") && !/ਰਹੀ |ਰਿਹਾ |ਰਹੇ /u.test(answer));
          habitual++;
        }
        if(q.stem.includes("ਸਧਾਰਨ ਭਵਿੱਖਤ")) assert(!/ ਹੋਵੇ| ਹੋਣ/u.test(answer));
      }
      if(f==="F11"){
        const t=CP006_TRANSITIVITY_CONVERSIONS[seed-1]!;
        const marked=(s:string)=>s.indexOf("‘"+t.transitive+"’")<s.indexOf("‘"+t.intransitive+"’");
        assert.equal(marked(q.stem),marked(q.explanation));
      }
      assert.equal(punKey(q.stem,q.options,q.id),punKey(q.stem,["a","b","c","d"],q.id));
    }
  }
  assert.deepEqual([ids.size,prompts.size,shifts.size,habitual],[2238,2238,432,120]);
});

test("paired tasks cover all four outcomes in order and use both marked instances",()=>{
  for(const set of verbSets.filter(x=>["F16","F17"].includes(x.familyId))){
    const counts=new Map<string,number>();
    for(const [,stem,key,,,,note] of set.rows){
      const [a,b]=key.split(" — ");
      assert(note.includes(`‘${a}’ ਹੈ। ਦੂਜੇ`) && note.endsWith(`‘${b}’ ਹੈ।`));
      counts.set(key,(counts.get(key)??0)+1);
      if(set.familyId==="F16"){
        const tokens=stem.match(/‘[^’]+’/gu)!;
        assert.equal(tokens.length,2);
        assert.equal(tokens[0],tokens[1]);
      }
    }
    assert.deepEqual([...counts.values()],[4,4,4,4]);
  }
});

test("mixed draw reaches all families and fixed families restart only with fresh history",async()=>{
  const base={packageId:"PUN-001",language:"pa" as const,difficulty:"Mixed",seed:"verb-review",canonicalProblemId:"PUN-001-CP006",count:19};
  const mixed=await adapter.generate(base);
  assert.equal(new Set(mixed.questions.map(q=>q.familyId)).size,19);
  const req={...base,canonicalProblemId:base.canonicalProblemId+"-F16",count:16};
  const batch=await adapter.generate(req);
  const history=batch.questions.map(q=>punKey(q.stem,q.options,q.questionId,q.correctIndex));
  await assert.rejects(adapter.generate({...req,count:1,punExcludedKeys:history}),{statusCode:409});
  assert.deepEqual(batch,await adapter.generate({...req,punExcludedKeys:[]}));
});

test("F08 evaluate both printed statements against the triplets independently",()=>{
  const f=CP006_FAMILIES[7]!;
  const tally=new Map<string,number>();
  for(let seed=1;seed<=912;seed++){
    const q=f.generate(seed,"Hard");
    const lines=q.stem.split("\n");
    const [a,b]=lines.slice(0,2).map((line,i)=>{
      const [source,claim]=Array.from(line.matchAll(/‘([^’]+)’/gu),m=>m[1]);
      const row=triples.find(t=>t[i===0?"present":"past"]===source)!;
      const target=row[i===0?"past":"future"];
      assert(q.explanation.includes(target));
      return claim===target;
    });
    const expected=a?(b?"ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ":"ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ"):(b?"ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ":"ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ");
    assert.equal(q.options[q.correctIndex],expected);
    tally.set(expected,(tally.get(expected)??0)+1);
  }
  assert.deepEqual([...tally.values()],[228,228,228,228]);
});
