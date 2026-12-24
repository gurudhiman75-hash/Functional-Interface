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
