import { normalizeStem } from "./stem-norm";
import assert from "node:assert/strict";
import test from "node:test";
import { generateMensurationDeliveredQuestionV3 as generate } from "../mensuration-question-studio-delivery-v3";
import { generateMenCp014Batch, MENSURATION_CP014_ENTRIES } from "../men-cp014-exam-gap-runtime";
import { symbolicRecast } from "./symbolic-recast";

const languages = ["en","hi","pa"] as const;
test("the complete ratio must agree with the answer, including its denominator", () => {
  for (const m of [1,2,3,4,5]) {
    const stem = `A solid sphere of radius r is melted and recast into a cylinder whose radius is ${m===1?"":m}r. If the cylinder height is h, find h : r.`;
    const answer = "4:" + (3*m*m);
    assert.ok(symbolicRecast(stem,answer,answer,"en"));
    assert.equal(symbolicRecast(stem,"4:5","4:5","en"),null);
  }
});

test("symbolic recasting uses worked steps in all three languages", () => {
  for (const [id,i,answer] of [[150,9,"36"],[151,4,"1:3"],[151,11,"4:27"]] as const) {
    const patternId = "MEN-002-QL-"+id;
    for (const language of languages) {
      const q=generate({patternId, language,seed:patternId+":"+i});
      assert.equal(q.answer,answer);
      assert.equal(q.options[q.correctIndex],answer);
      const steps=q.explanation.steps.join(" ");
      assert.match(steps,/\\pi/);
      assert.match(steps,/\\frac/);
      assert.ok(steps.includes(answer));
      if(language!=="en") assert.doesNotMatch(q.stem,/[a-zA-Z]{3,}/);
    }
  }
});

test("CP-014 stems are distinct within a seed and geometry uses the right kind of circle", () => {
  for (const language of languages) for (let i=1;i<=12;i++) {
    const seen=new Set<string>();
    for(const {qlId} of MENSURATION_CP014_ENTRIES) {
      const q=generateMenCp014Batch({qlId,language,seed:qlId+":"+i,count:1}).questions[0]!;
      assert.ok(!seen.has(q.stem), qlId+" "+q.stem);
      seen.add(q.stem);
      assert.doesNotMatch(q.stem,/बाहर से स्पर्श|ਬਾਹਰੋਂ ਛੂੰਹਦੇ/);
      if(q.stem.includes("13 cm") && q.stem.includes("14 cm") && q.stem.includes("15 cm")) {
        assert.doesNotMatch(q.explanation.steps.join(" "),/a \+ b − c/);
      }
    }
  }
});

test("wire frames use centimetres throughout each translated solution", () => {
  for (const n of [423,424,425,426,427,428,429,430,431,434,435,436]) {
    const patternId = "MEN-001-QL-" + n;
    for (const language of languages) {
      const q = generate({ patternId, language, seed: patternId + ":1" });
      const unit = [430,431,435,436].includes(n) ? "cm²" : "cm";
      assert.match(q.stem, /\bcm\b/);
      assert.ok(q.options.every(o => o.endsWith(unit)), patternId);
      assert.doesNotMatch(q.explanation.steps.join(" "), /\bm\b/);
      assert.equal(q.options[q.correctIndex], q.answer);
    }
  }
});

test("expanded measurement pools yield distinct questions and four choices", () => {
  for (const n of [328,337,346,357,366,419,425]) {
    const patternId = "MEN-001-QL-" + n;
    const stems = new Set<string>();
    for (let i = 1; i <= 24; i++) {
      const q = generate({ patternId, language: "en", seed: patternId + ":" + i });
      assert.equal(new Set(q.options).size, 4);
      assert.equal(q.options[q.correctIndex], q.answer);
      stems.add(q.stem);
    }
    assert.ok(stems.size >= 8, patternId + " has only " + stems.size + " distinct stems");
  }
});

test("grouped measurements keep their value in translated cuboid problems", () => {
  assert.equal(normalizeStem("1,55,520 and 155,520 and 1,23,45,678"), "155520 and 155520 and 12345678");
  assert.equal(normalizeStem("2, 3 and 4"), "2, 3 and 4");
  const patternId = "MEN-002-QL-019";
  for (const language of languages) {
    const q = generate({patternId, language, seed: patternId + ":6"});
    assert.match(normalizeStem(q.stem), /155520 cm³/);
    assert.match(normalizeStem(q.stem), /24 cm/);
    assert.match(normalizeStem(q.answer), /90 cm/);
  }
});

test("roller turns agree with the covered area in square centimetres", () => {
  const patternId = "MEN-002-QL-060";
  for (const language of languages) for (let i = 1; i <= 16; i++) {
    const q = generate({patternId, language, seed: patternId + ":" + i});
    const stem = normalizeStem(q.stem);
    const lengths = [...stem.matchAll(/(\d+) cm(?!²)/g)].map(m => Number(m[1]));
    assert.equal(lengths.length, 2);
    const area = Number(/(\d+) cm²/.exec(stem)?.[1]);
    const turns = Number(/\d+/.exec(q.answer)?.[0]);
    assert.equal(area * 7, 44 * lengths[0]! * lengths[1]! * turns);
    assert.ok(Math.min(...lengths) <= 70 && Math.max(...lengths) <= 220);
  }
});

test("joined-cube translations preserve the cube count, arrangement and edge length", () => {
  const patternId = "MEN-CP011-PROT-JOINED-CUBES-EXPOSED-AREA";
  for (const i of [1, 3, 13, 15, 19, 20]) {
    const quantities = languages.map(language => {
      const q = generate({patternId, language, seed: patternId + ":" + i});
      return [...new Set(normalizeStem(q.stem).match(/\d+/g))].sort();
    });
    assert.deepEqual(quantities[0], quantities[1]);
    assert.deepEqual(quantities[0], quantities[2]);
  }
});

test("tent cloth length uses only the curved surface and the correct label", () => {
  const patternId = "MEN-002-QL-090";
  const label = {en: "cloth length", hi: "कपड़े की लंबाई", pa: "ਕੱਪੜੇ ਦੀ ਲੰਬਾਈ"};
  for (const language of languages) for (let i = 1; i <= 12; i++) {
    const q = generate({patternId, language, seed: patternId + ":" + i});
    const steps = q.explanation.steps.join(" ");
    assert.ok(steps.includes(label[language]));
    assert.doesNotMatch(steps, /fencing|बाड़|ਵਾੜ/);
    const [r, h, w] = [...q.explanation.steps[0]!.matchAll(/= (\d+)/g)].map(m => Number(m[1]));
    const length = Number(normalizeStem(q.answer).match(/\d+/)?.[0]);
    assert.equal(length * w! * 7, 22 * r! * Math.hypot(r!, h!));
  }
});

test("similar cones and rolled sheets give the volume ratio in the stated order", () => {
  for (const n of ["092", "094"]) {
    const patternId = "MEN-002-QL-" + n;
    for (let i = 1; i <= 12; i++) for (const language of languages) {
      const q = generate({patternId, language, seed: patternId + ":" + i});
      const [a,b] = normalizeStem(q.stem).match(/\d+/g)!.map(Number);
      const [x,y] = q.answer.match(/\d+/g)!.map(Number);
      const power = n === "092" ? 3 : 1;
      assert.equal(a! ** power * y!, b! ** power * x!, q.stem);
    }
  }
});

test("numbered seeds shuffle positions without changing the answer across languages", () => {
  const sequences = new Set<string>();
  for (const patternId of ["MEN-002-QL-050", "MEN-002-QL-090", "MEN-002-QL-094"]) {
    const positions: number[] = [];
    for (let i = 0; i < 16; i++) {
      const seed = "practice:" + i;
      const questions = languages.map(language => generate({patternId, seed, language}));
      const first = questions[0]!;
      positions.push(first.correctIndex);
      for (const q of questions) {
        assert.equal(q.correctIndex, first.correctIndex);
        assert.equal(q.options[q.correctIndex], q.answer);
        assert.deepEqual(q.optionDetails.map(o => o.isCorrect), q.options.map(o => o === q.answer));
      }
      assert.deepEqual(generate({patternId, seed, language: "en"}).options, first.options);
    }
    for (let i = 0; i < 4; i++) assert.equal(positions.filter(x => x === i).length, 4);
    assert.notDeepEqual(positions.slice(0, 12), positions.slice(4));
    sequences.add(positions.join(""));
  }
  assert.equal(sequences.size, 3);
});
