import assert from "node:assert/strict";
import test from "node:test";
import { ratioDeck } from "../../../../../question-studio/ratio-coverage";
import { runRap001Pipeline } from "./RAP-001/pipeline";
import { runRap002Pipeline } from "./RAP-002/pipeline";
import { runRap003Pipeline } from "./RAP-003/pipeline";
import { runRap004Pipeline } from "./RAP-004/rap004-runtime";

const languages = ["en", "hi", "pa"] as const;
function generate(slot: typeof ratioDeck[number], language: typeof languages[number], seed: string) {
  const input = { language, seed, questionLanguageId: slot.qlId };
  const cp = slot.cpId;
  switch (slot.packageId) {
    case "RAP-001": return runRap001Pipeline(cp as Parameters<typeof runRap001Pipeline>[0], input);
    case "RAP-002": return runRap002Pipeline(cp as Parameters<typeof runRap002Pipeline>[0], input);
    case "RAP-003": return runRap003Pipeline(cp as Parameters<typeof runRap003Pipeline>[0], input);
    case "RAP-004": return runRap004Pipeline({ ...input, canonicalProblemId: cp });
    default: throw new Error("Unknown Ratio package");
  }
}

const numbers = (value: string) => (value.match(/\d+(?:\.\d+)?/g) ?? []).sort();
for (const seed of ["review:rap-v3:0", "review:rap-v3:7", "review:rap-v4:0", "review:rap-v4:7"]) {
  test("Ratio stems are distinct and translations preserve quantities for " + seed, () => {
    const seen = new Map<string, string>();
    for (const slot of ratioDeck) {
      const versions = languages.map(language => {
        const q = generate(slot, language, seed);
        const label = slot.coverageId + "/" + language;
        const key = language + "/" + q.stem;
        assert.ok(q.validation.valid, label);
        assert.ok(!seen.has(key), label + " duplicates " + seen.get(key));
        seen.set(key, label);
        const text = [q.stem, ...q.explanation.lines].join(" ");
        assert.doesNotMatch(text, /undefined|NaN|Infinity|₹1 coin are/, label);
        if (language === "pa") assert.doesNotMatch(text, /[ऀ-ॣ०-ॿ]/u, label);
        if (language === "hi") assert.doesNotMatch(text, /[਀-੿]/u, label);
        return [numbers(q.stem), numbers(String(q.answer))];
      });
      for (const version of versions.slice(1)) assert.deepEqual(version, versions[0], slot.coverageId);
    }
  });
}

test("all active templates vary across practice seeds, except the fixed equal-mix answer", () => {
  const answers = new Map<string, Set<string>>();
  const stems = new Set<string>();
  for (let i=0; i<12; i++) {
    const current = new Set<string>();
    for (const slot of ratioDeck) {
      const q = generate(slot,"en","review:rap-v4:"+i);
      assert.ok(q.validation.valid,slot.coverageId);
      assert.ok(!current.has(q.stem),slot.coverageId);
      current.add(q.stem);
      stems.add(q.stem);
      const values = answers.get(slot.coverageId) ?? new Set<string>();
      values.add(String(q.answer));
      answers.set(slot.coverageId,values);
    }
  }
  assert.ok(stems.size >= 0.99 * ratioDeck.length*12);
  assert.deepEqual([...answers].filter(([,a])=>a.size===1).map(([id])=>id),["RAP-003/RAP-QL-1026"]);
});

test("replacement arithmetic, stock counts, and literacy questions work from the givens", () => {
  for(let i=0; i<12; i++) {
    const seed = "review:rap-v4:" + i;
    const run = (id:number) => runRap003Pipeline(id<1200?"RAP-CP-017":"RAP-CP-020",
      { questionLanguageId:"RAP-QL-"+id,seed,language:"en" });
    const stock=run(1116), v=stock.parameters.variables;
    let left=Number(v.initialStock);
    for(let round=0;round<Number(v.replacementCount);round++){
      const sold=left*Number(v.soldEachRound)/Number(v.initialStock);
      assert.ok(Number.isInteger(sold));
      left-=sold;
    }
    assert.equal(left,Number(stock.solver.answerValue));
    for(const id of [1103,1110]){
      const q=run(id), x=q.parameters.variables;
      const rounds=Number(q.solver.answerValue);
      assert.ok(rounds>0 && Number.isInteger(rounds));
      const ratio=Number(x.finalRatioA)/(Number(x.finalRatioA)+Number(x.finalRatioB));
      assert.ok(Math.abs((1-Number(x.removedVolume)/Number(x.initialVolume))**rounds-ratio)<1e-9);
      assert.doesNotMatch(q.explanation.lines.join(" "),/\\log/);
      if(x.liquidA!=="milk") assert.doesNotMatch(q.stem,/milk/i);
    }
    for(const id of [1419,1420]){
      const q=run(id);
      const [population,m,w,known]=numbersInOrder(q.stem);
      const group=population!*(id===1419?m!:w!)/(m!+w!);
      const literate=id===1419?known!:group-known!;
      const [a,b]=numbersInOrder(String(q.answer));
      assert.equal(literate*b!,(group-literate)*a!);
      assert.equal((q.stem.match(/:/g)??[]).length,1);
    }
  }
});
function numbersInOrder(s:string) {
  return (s.match(/\d+/g)??[]).map(Number);
}

test("percentage precision, exact working and real amounts survive translation", () => {
  for(const language of languages){
    const run=(packageId:string,qlId:string,i=0)=>{
      const slot=ratioDeck.find(s=>s.packageId===packageId&&s.qlId===qlId)!;
      return generate(slot,language,"review:rap-v4:"+i);
    };
    const acid=run("RAP-001","RAP-QL-032");
    assert.match(acid.stem,/four decimal places|चार स्थानों|ਚਾਰ ਅੰਕਾਂ/);
    for(let i=0;i<12;i++){
      for(const id of [958,959,960,961,965,967,968,969,970,971,972,973,1109,1110,1305,1306,1313,1513,1514,1518,1524]){
        const q=run("RAP-003","RAP-QL-"+id,i);
        assert.ok("answerValue" in q.solver);
        const text=q.explanation.lines.join(" ");
        assert.doesNotMatch(q.stem,/income unit|expenditure unit|common unit/i);
        assert.doesNotMatch(text,/\d+\.\d{6,}|NaN|undefined|Infinity|saving coefficient/);
        assert.ok(text.replace(/\s/g,"").includes(String(q.solver.answerValue).replace(/\s/g,"")),q.stem);
      }
    }
  }
});
