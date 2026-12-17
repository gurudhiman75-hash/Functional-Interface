import { createHash } from "node:crypto";

export const titles = ["Number Matrix", "Letter Matrix", "Symbol Matrix", "Letter–Number Matrix"];
const pad = (n: number) => String(n).padStart(3, "0");
// Append new rules without renumbering existing review IDs.
export const matrixRules = [0,3].flatMap(start => titles.flatMap((title, group) =>
  (["Easy", "Medium", "Hard"] as const).map((difficulty, index) => ({
    group, rule: start + index, title, difficulty, cpId: "MAT-CP-" + pad(group + 1),
    qlId: "MAT-QL-" + pad(start * titles.length + group * 3 + index + 1),
  }))));
type Spec = typeof matrixRules[number];
const signs = Array.from("★◆●▲■♣♥♠♦");
const letter = (n: number) => String.fromCharCode(64 + n);
const transpose = (grid: number[][]) => grid[0]!.map((_, i) => grid.map(row => row[i]!));

// Re-solve the visible grid in both directions, including common competing rules.
const checks = [
  (a:number,b:number,c:number) => a + b === c,
  (a:number,b:number,c:number) => a === b + c,
  (a:number,b:number,c:number) => a + c === b,
  (a:number,b:number,c:number) => a + c === 2*b,
  (a:number,b:number,c:number) => a + b === 2*c,
  (a:number,b:number,c:number) => b + c === 2*a,
  (a:number,b:number,c:number) => a*b === c,
  (a:number,b:number,c:number) => a*c === b,
  (a:number,b:number,c:number) => b*c === a,
  (a:number,b:number,c:number) => 2*a + b === c,
  (a:number,b:number,c:number) => a + 2*b === c,
  (a:number,b:number,c:number) => Math.abs(a-b) === c,
  (a:number,b:number,c:number) => a*b === c+1,
];
export function solve(grid: number[][], limit: number) {
  const answers = new Set<number>();
  for (const lines of [grid, transpose(grid)]) {
    const known = lines.filter(line => !line.includes(0));
    const target = lines.find(line => line.includes(0))!;
    const sum = (line:number[]) => line.reduce((x,y) => x+y, 0);
    const fits = (line:number[], check:typeof checks[number]) => check(line[0]!,line[1]!,line[2]!);
    const possible = checks.filter(check => known.every(line => fits(line,check)));
    for (let n = 1; n <= limit; n++) {
      const trial = target.map(x => x || n);
      if (possible.some(check => fits(trial,check)) || known.every(line => sum(line) === sum(trial))) answers.add(n);
    }
  }
  return [...answers];
}

export function build(spec: Spec, seed: string, lang: "en"|"hi"|"pa", size: number) {
  const pick = (en:string, hi:string, pa:string) => ({en,hi,pa})[lang];
  let state = createHash("sha256").update(spec.qlId + ":" + seed).digest().readUInt32LE(0) || 1;
  function random(n:number) {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
    return (state >>> 0) % n;
  }
  const { group, rule } = spec;
  const limit = [60,26,rule===5 ? 12 : 9,26][group]!;
  const key = limit===12 ? [...signs,"○","□","△"] : [...signs];
  for (let i = key.length - 1; i > 0; i--) {
    const j = random(i+1);
    [key[i],key[j]] = [key[j]!,key[i]!];
  }
  const token = (n:number) => group === 0 ? String(n) : group === 2 ? key[n-1]! : letter(n);
  const column = random(2) === 1;

  for (let attempt = 0; attempt < 500; attempt++) {
    const lines:number[][] = [];
    const total = limit + random(Math.floor(limit/2)) + 1;
    for (let i=0;i<3;i++) {
      let a = 1 + random(limit-1);
      let b = 1 + random(limit-a);
      let row = [a,b,a+b];
      if (rule === 1) {
        b = 1 + random(Math.floor((limit-a)/2) || 1);
        row = [a,a+b,a+2*b];
      } else if (rule === 2) {
        a = 1 + random(Math.floor((limit-1)/2));
        b = 1 + random(limit-2*a);
        row = [a,b,2*a+b];
      } else if (rule === 3) {
        b = 1 + random(limit);
        row = [a,b,Math.abs(a-b)];
      } else if (rule === 4) {
        b = 1 + random(limit);
        row = [a,b,total-a-b];
      } else if (rule === 5) {
        a = 2 + random(Math.floor(Math.sqrt(limit+1))-1);
        b = 2 + random(Math.floor((limit+1)/a)-1);
        row = random(2) ? [a,b,a*b-1] : [b,a,a*b-1];
      }
      if (row.every(v=>v>0 && v<=limit) && new Set(row).size===3) lines.push(row);
    }
    if (lines.length !== 3 || new Set(lines.map(r=>r.join())).size !== 3) continue;
    // A reversed example must not reveal the answer by simple copying.
    const signatures = lines.map(row => {
      if (rule===2) return row.join();
      const operands = rule===4 ? row : rule===1 ? [row[0]!,row[2]!] : row.slice(0,2);
      return [...operands].sort((a,b)=>a-b).join();
    });
    if (new Set(signatures).size !== 3) continue;
    if (rule===5 && lines.every(r=>r.includes(2))) continue;
    // Show both subtraction orders so the examples distinguish absolute difference.
    if (rule===3 && (lines[0]![0]! < lines[0]![1]!) === (lines[1]![0]! < lines[1]![1]!)) continue;
    const blank = rule === 4 ? random(3) : rule === 1 ? 1 : 2;
    const answer = lines[2]![blank]!;
    const visible = lines.map(row=>row.slice());
    visible[2]![blank] = 0;
    const grid = column ? transpose(visible) : visible;
    const solutions = solve(grid,limit);
    if (solutions.length !== 1 || solutions[0] !== answer) continue;
    const numbers = lines.map(() => [0,0,0]);
    // The numeric component uses an independent sum with independent inputs.
    if (group === 3) {
      for (const row of numbers) {
        row[0] = 2+random(24); row[1] = 2+random(24); row[2] = row[0]!+row[1]!;
      }
      if (new Set(numbers.map(row=>row[2])).size!==3) continue;
      const masked = numbers.map(row=>row.slice());
      masked[2]![blank] = 0;
      if (solve(masked,60).length !== 1) continue;
    }
    const suffix = numbers[2]![blank]!;
    const cell = (n:number, value:number) => token(n) + (group === 3 ? String(value) : "");
    const correct = cell(answer,suffix);
    const choices = new Map<string,string>([[correct,"correct"]]);
    const add = (n:number,value:number,error:string) => {
      if (n<1 || n>limit || (group === 3 && value<1) || choices.size>=size) return;
      const word = cell(n,value);
      if (!choices.has(word)) choices.set(word,error);
    };
    const [x,y] = lines[2]!.filter((_,j)=>j!==blank);
    const delta = answer === limit ? -1 : answer === 1 ? 1 : random(2) ? 1 : -1;
    const offset = suffix > 1 && random(2) ? -1 : 1;
    if (group === 3) {
      add(answer,suffix+offset,"number-only");
      add(answer+delta,suffix,"letter-only");
      add(answer+delta,suffix+offset,"both-components");
    }
    if (rule===5) {
      add(x!*y!,suffix,"omit-subtraction");
      add(x!*y!+1,suffix,"add-instead");
    }
    if (rule===2) add(x!+2*y!,suffix,"double-second");
    if (rule===4) {
      add(total-x!,suffix,"omit-second");
      add(total-y!,suffix,"omit-first");
    }
    add(Math.abs(x!-y!),suffix,"difference");
    add(x!+y!,suffix,"sum");
    if ((x!+y!)%2===0) add((x!+y!)/2,suffix,"average");
    for (let step=1;choices.size<size && step<=limit;step++) {
      add(answer+step,suffix,"overshoot"); add(answer-step,suffix,"undershoot");
    }
    const options = [...choices.keys()];
    for (let i = options.length-1; i>1; i--) {
      const j = 1+random(i);
      [options[i],options[j]] = [options[j]!,options[i]!];
    }
    const correctIndex = random(size);
    options.splice(correctIndex,0,options.shift()!);
    const legend = group === 2 ? key.map((s,i)=>s+"="+(i+1)).join(", ") : "";
    const intro = column ? pick("The same rule applies in each column. What replaces the question mark?","हर स्तंभ में एक ही नियम लागू है। प्रश्नचिह्न की जगह क्या आएगा?","ਹਰੇਕ ਕਾਲਮ ਵਿੱਚ ਇੱਕੋ ਨਿਯਮ ਲਾਗੂ ਹੈ। ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ ਦੀ ਥਾਂ ਕੀ ਆਵੇਗਾ?")
      : pick("The same rule applies in each row. What replaces the question mark?","हर पंक्ति में एक ही नियम लागू है। प्रश्नचिह्न की जगह क्या आएगा?","ਹਰੇਕ ਕਤਾਰ ਵਿੱਚ ਇੱਕੋ ਨਿਯਮ ਲਾਗੂ ਹੈ। ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ ਦੀ ਥਾਂ ਕੀ ਆਵੇਗਾ?");
    const raw = grid.map((row,i)=>row.map((n,j)=>n ? cell(n,column ? numbers[j]![i]! : numbers[i]![j]!) : "?"));
    // Move the incomplete line as a unit. Explanations still use complete examples first.
    const ordered = [0,1];
    ordered.splice(random(3),0,2);
    const cells = raw.map((row,i)=>row.map((_,j)=>column ? raw[i]![ordered[j]!]! : raw[ordered[i]!]![j]!));
    const stem = [intro,legend,...cells.map(row=>row.join("  |  "))].filter(Boolean).join("\n");
    const explain = (row:number[], op:number, missing:boolean) => {
      const [a,b,c] = row;
      if (op === 1) return "("+a+" + "+c+") ÷ 2 = "+b;
      if (op === 2) return "2 × "+a+" + "+b+" = "+c;
      if (op === 3) return Math.max(a!,b!)+" − "+Math.min(a!,b!)+" = "+c;
      if (op === 4) return missing ? total+" − "+x+" − "+y+" = "+answer : row.join(" + ")+" = "+total;
      if (op === 5) return a+" × "+b+" − 1 = "+c;
      if (missing && blank===0) return c+" − "+b+" = "+a;
      return missing && blank===1 ? c+" − "+a+" = "+b : a+" + "+b+" = "+c;
    };
    const steps = [
      column ? pick("Read each column from top to bottom.","हर स्तंभ को ऊपर से नीचे पढ़ें।","ਹਰੇਕ ਕਾਲਮ ਨੂੰ ਉੱਪਰ ਤੋਂ ਹੇਠਾਂ ਪੜ੍ਹੋ।")
        : pick("Read each row from left to right.","हर पंक्ति को बाएँ से दाएँ पढ़ें।","ਹਰੇਕ ਕਤਾਰ ਨੂੰ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਪੜ੍ਹੋ।"),
      group===2 ? pick("Replace each symbol with its value in the key.","हर चिह्न की जगह उसका दिया हुआ मान लिखें।","ਹਰੇਕ ਚਿੰਨ੍ਹ ਦੀ ਥਾਂ ਉਸ ਦਾ ਦਿੱਤਾ ਹੋਇਆ ਮੁੱਲ ਲਿਖੋ।") : "",
      group===1 || group===3 ? pick("Use English alphabet positions (A = 1, …, Z = 26).","अंग्रेज़ी अक्षरों के क्रमांक लें (A = 1, …, Z = 26)।","ਅੰਗਰੇਜ਼ੀ ਅੱਖਰਾਂ ਦੇ ਕ੍ਰਮ ਅੰਕ ਲਓ (A = 1, …, Z = 26)।") : "",
      group===3 ? pick("Solve the letters first.","पहले अक्षरों का नियम देखें।","ਪਹਿਲਾਂ ਅੱਖਰਾਂ ਦਾ ਨਿਯਮ ਵੇਖੋ।") : "",
      [pick("Add the first two values to get the third.","पहले दो मानों का जोड़ तीसरा मान है।","ਪਹਿਲੇ ਦੋ ਮੁੱਲਾਂ ਦਾ ਜੋੜ ਤੀਜਾ ਮੁੱਲ ਹੈ।"),
       pick("The middle value is the average of the two ends.","बीच का मान दोनों सिरों के मानों का औसत है।","ਵਿਚਕਾਰਲਾ ਮੁੱਲ ਦੋਵਾਂ ਸਿਰਿਆਂ ਦੇ ਮੁੱਲਾਂ ਦੀ ਔਸਤ ਹੈ।"),
       pick("Double the first value and add the second.","पहले मान को दोगुना करके दूसरा मान जोड़ें।","ਪਹਿਲੇ ਮੁੱਲ ਨੂੰ ਦੁੱਗਣਾ ਕਰਕੇ ਦੂਜਾ ਮੁੱਲ ਜੋੜੋ।"),
       pick("Subtract the smaller of the first two values from the larger.","पहले दो मानों को देखें। बड़े मान में से छोटा मान घटाएँ।","ਪਹਿਲੇ ਦੋ ਮੁੱਲ ਵੇਖੋ। ਵੱਡੇ ਮੁੱਲ ਵਿੱਚੋਂ ਛੋਟਾ ਮੁੱਲ ਘਟਾਓ।"),
       pick("The three values always have the same total. Subtract the two known values from that total.","तीनों मानों का जोड़ हर बार समान है। इस जोड़ में से दोनों दिए गए मान घटाएँ।","ਤਿੰਨਾਂ ਮੁੱਲਾਂ ਦਾ ਜੋੜ ਹਰ ਵਾਰ ਇੱਕੋ ਹੈ। ਇਸ ਜੋੜ ਵਿੱਚੋਂ ਦੋਵੇਂ ਦਿੱਤੇ ਮੁੱਲ ਘਟਾਓ।"),
       pick("Multiply the first two values, then subtract 1.","पहले दो मानों का गुणा करें और गुणनफल में से 1 घटाएँ।","ਪਹਿਲੇ ਦੋ ਮੁੱਲਾਂ ਨੂੰ ਗੁਣਾ ਕਰੋ ਤੇ ਗੁਣਨਫਲ ਵਿੱਚੋਂ 1 ਘਟਾਓ।")][rule]!,
      ...lines.map((row,i)=>(group ? row.map((n,j)=>i===2 && j===blank ? "?" : token(n)).join(", ")+" → " : "")+explain(row,rule,i===2)),
      group===3 ? pick("For the numbers, the first two add up to the third.","संख्याओं में पहले दो का जोड़ तीसरी संख्या है।","ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਪਹਿਲੀਆਂ ਦੋ ਦਾ ਜੋੜ ਤੀਜੀ ਸੰਖਿਆ ਹੈ।")+" "+numbers.map((r,i)=>explain(r,0,i===2)).join(", ") : "",
      (group ? answer+" → "+token(answer)+". " : "")+pick("Answer","उत्तर","ਉੱਤਰ")+" = "+correct,
    ].filter(Boolean);
    return {stem, options, correctIndex, answer:correct, explanation:steps.join("\n"), explanationSteps:steps,
      structuredPrompt:{cells,legend,column}, errorLabels:options.map(o=>choices.get(o)!)};
  }
  throw new Error("No unambiguous matrix found");
}
