import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";
import { generateSea004QuestionStudioBatch } from "./question-studio-integration";
import { SEA_004_QL_IDS } from "./runtime";

/* Independent re-implementation of the clue semantics (seat 0 = left end). */
function cluePasses(c: any, pos: number[], n: number): boolean {
  switch (c.t) {
    case "END_LEFT": return pos[c.a] === 0;
    case "END_RIGHT": return pos[c.a] === n - 1;
    case "FROM_LEFT": return pos[c.a] + 1 === c.k;
    case "FROM_RIGHT": return n - pos[c.a] === c.k;
    case "IMM_LEFT": return pos[c.a] + 1 === pos[c.b];
    case "IMM_RIGHT": return pos[c.a] === pos[c.b] + 1;
    case "NEXT": return Math.abs(pos[c.a] - pos[c.b]) === 1;
    case "NOT_NEXT": return Math.abs(pos[c.a] - pos[c.b]) > 1;
    case "BETWEEN": return Math.abs(pos[c.a] - pos[c.b]) - 1 === c.k;
  }
  throw new Error("unknown clue " + c.t);
}
function perms(n: number): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (const p of perms(n - 1)) for (let i = 0; i <= p.length; i++) out.push([...p.slice(0, i), n - 1, ...p.slice(i)]);
  return out;
}
const PERMS: Record<number, number[][]> = {};
const P = (n: number) => (PERMS[n] ??= perms(n));

function solveOrders(sp: any): number[][] {
  const n = sp.n;
  const res: number[][] = [];
  for (const order of P(n)) {
    const pos: number[] = [];
    order.forEach((p, s) => { pos[p] = s; });
    if (!sp.clues.every((c: any) => cluePasses(c, pos, n))) continue;
    if (sp.globals.alternate) {
      let ok = true;
      for (let s = 0; s + 1 < n; s++) if (sp.people[order[s]].gender === sp.people[order[s + 1]].gender) ok = false;
      if (!ok) continue;
    }
    if (sp.globals.couples && !sp.globals.couples.every(([a, b]: number[]) => Math.abs(pos[a] - pos[b]) === 1)) continue;
    res.push(order);
  }
  return res;
}

function attrPasses(c: any, sport: number[], colour: number[], pos: number[], order: number[]): boolean {
  const n = order.length;
  const at = (of: number, right: boolean) => { const s = pos[of] + (right ? 1 : -1); return s >= 0 && s < n ? order[s] : -1; };
  switch (c.k) {
    case "P_COL": return colour[c.p] === c.c;
    case "P_SPORT": return sport[c.p] === c.s;
    case "REL_COL": { const q = at(c.of, c.right); return q >= 0 && colour[q] === c.c; }
    case "REL_SPORT": { const q = at(c.of, c.right); return q >= 0 && sport[q] === c.s; }
    case "LINK": return sport[colour.indexOf(c.c)] === c.s;
  }
  throw new Error("unknown attr clue");
}

const LATIN_WORD = /\b[A-Za-z]*[a-z][A-Za-z]{2,}\b/;
let checked = 0;
for (const language of ["en", "hi", "pa"] as const) {
  for (const qlId of SEA_004_QL_IDS) {
    for (let seed = 1; seed <= (qlId === "SEA-QL-059" || qlId === "SEA-QL-060" ? 6 : 30); seed++) {
      // the earlier SEA-004 pool, called directly: Question Studio now serves SEA-004 from the
      // seating-v2 builder, which seating-v2-exam-standard.test.ts proves
      const r: any = await (generateSea004QuestionStudioBatch as any)({ packageId: "SEA-004", patternId: qlId, count: 1, language, seed: `t${seed}` });
      const q = r.questions[0];
      const sp = q.structuredPrompt;
      const n = sp.n;
      assert.equal(new Set(q.options).size, 4, `${qlId} options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
      // unique arrangement
      const sols = solveOrders(sp);
      assert.equal(sols.length, 1, `${qlId} ${language} seed ${seed}: ${sols.length} arrangements`);
      const order = sols[0]!;
      assert.deepEqual(order, sp.order);
      const pos: number[] = [];
      order.forEach((p, s) => { pos[p] = s; });
      const label = (i: number) => sp.people[i].id;
      // independent answer
      let expected: string;
      const qy = sp.query;
      const disp = (i: number) => q.options.find((o: string) => o === q.answer) && null;
      void disp;
      const personText = (i: number) => (language === "en" ? sp.people[i].id : null);
      if (qy.kind === "ALPHA_FIXED") {
        const alpha = [...order].sort((a, b) => label(a).localeCompare(label(b)));
        expected = String(order.filter((p, s) => alpha[s] === p).length);
      } else if (qy.kind === "RIGHT_COUNT") expected = String(n - 1 - pos[qy.x]);
      else if (qy.kind === "POS_FROM_RIGHT") expected = String(n - pos[qy.x]);
      else if (qy.kind === "MIDDLE") expected = label(order[(n - 1) / 2]!);
      else if (qy.kind === "SWAP_RIGHT_OF") {
        const o2 = [...order];
        o2[pos[qy.x]] = qy.y; o2[pos[qy.y]] = qy.x;
        const p2: number[] = []; o2.forEach((p, s) => { p2[p] = s; });
        expected = label(o2[p2[qy.z] + 1]!);
      } else if (qy.kind === "NEIGHBOUR") expected = label(order[pos[qy.z] + (qy.left ? -1 : 1)]!);
      else if (qy.kind === "WHO_LIKES" || qy.kind === "COLOUR_OF_SPORT") {
        // attribute layer must be uniquely determined
        let solutions = 0; let hit: { s: number[]; c: number[] } | null = null;
        for (const s of P(n)) for (const c of P(n)) {
          if (sp.attrClues.every((ac: any) => attrPasses(ac, s, c, pos, order))) { solutions++; hit = { s, c }; }
        }
        assert.equal(solutions, 1, `${qlId} attribute layer solutions`);
        assert.deepEqual(hit!.s, sp.sportOf); assert.deepEqual(hit!.c, sp.colourOf);
        const COL_EN = ["red", "blue", "green", "yellow", "white", "black"];
        expected = qy.kind === "WHO_LIKES" ? label(hit!.c.indexOf(qy.colourRank)) : `#${COL_EN[sp.colourSub[hit!.c[hit!.s.indexOf(qy.sportRank)]]]}`;
      } else throw new Error("unknown query " + qy.kind);

      if (language === "en" && !expected.startsWith("#") && ["ALPHA_FIXED", "RIGHT_COUNT", "POS_FROM_RIGHT", "MIDDLE", "SWAP_RIGHT_OF", "WHO_LIKES"].includes(qy.kind)) {
        assert.equal(q.answer, expected, `${qlId} answer`);
      }
      if (language === "en" && expected.startsWith("#")) assert.equal(q.answer, expected.slice(1), `${qlId} colour answer`);
      if (language === "en" && qy.kind === "NEIGHBOUR") assert.equal(q.answer, sp.people[order[pos[qy.z] + (qy.left ? -1 : 1)]!].id);
      if (language !== "en") {
        const t = `${q.stem} ${q.explanation} ${q.options.join(" ")}`;
        assert.ok(!LATIN_WORD.test(t.replace(/\b[A-K]\b/g, "")), `${qlId} ${language} English leak: ${t.match(LATIN_WORD)?.[0]}`);
      }
      checked++;
    }
  }
}
// bare topic request must not pull SEA-004
const bare: any = await (reasoningV1QuestionStudioAdapter as any).generate({ topic: "Seating Arrangement", count: 10, language: "en", seed: "bare" }).catch(() => null);
if (bare) for (const q of bare.questions) assert.notEqual(q.packageId, "SEA-004");
assert.equal((reasoningV1QuestionStudioAdapter as any).listPackages().filter((p: any) => p.packageId === "SEA-004").length, 1);
console.log("sea-004 ok", checked);
