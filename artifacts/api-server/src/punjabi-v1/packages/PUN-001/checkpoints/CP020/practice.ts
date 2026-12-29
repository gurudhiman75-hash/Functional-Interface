import { createRng } from "../../../../core/deterministic-rng";
import type { PunjabiDifficulty } from "../../../../core/types";
import { classes, languages, inherited, retained, loans, local, type Fact } from "./authorities";

type Row = { stem: string; choices: string[]; explanation: string; sources: Fact[] };
type Exercise = { name: string; difficulty: PunjabiDifficulty; rows: Row[] };
export const exercises: Exercise[] = [];
function family(name: string, difficulty: PunjabiDifficulty, count: number, make: (i: number) => Row) {
  exercises.push({ name, difficulty, rows: Array.from({ length: count }, (_, i) => make(i)) });
}
function item(stem: string, choices: string[], sources: Fact[], explanation?: string): Row {
  return { stem, choices, sources, explanation: explanation ?? sources.map((x) => x.note).join("\n") };
}
const at = <T>(a: T[], i: number) => a[i % a.length]!;
const shuffle = <T>(a: T[], i: number) => createRng("origin:" + i).shuffle([...a]);
const first = (s: string, all: string[]) => [s, ...all.filter((x) => x !== s)];
const words = (a: Fact[]) => a.map((x) => x.word);
const list = (a: Fact[]) => "‘" + words(a).join("’, ‘") + "’";
const groups = [retained, inherited, retained.flatMap((_, i) => loans.slice(0, 3).map((group) => group[i]!))];
const basic = (g: number, i: number) => at(at(groups, g), i);
const loan = (g: number, i: number) => at(at(loans, g % 3), i);
const base = (i: number) => at(inherited, i);
const pair = (a: string, b: string) => a + " / " + b;
const mapPair = (a: Fact, b: Fact) => a.origin + " — " + b.word;
const cause = (a: Fact) =>
  a.kind === "ਤਦਭਵ" && a.origin !== "ਸੰਸਕ੍ਰਿਤ" ? "‘" + a.word + "’ ‘" + a.origin + "’ ਦਾ ਤਦਭਵ ਰੂਪ ਹੈ।" : a.note;
const explain = (a: Fact[]) => a.map(cause).join("\n");
const both = (a: string, b: string, c: string, d: string) => [pair(a, b), pair(c, b), pair(a, d), pair(c, d)];
const different = (s: string, all: string[], i: number) =>
  at(
    all.filter((x) => x !== s),
    i,
  );
const numbers = ["ਕੋਈ ਨਹੀਂ", "ਇੱਕ", "ਦੋ", "ਤਿੰਨ"];
function countTask(xs: Fact[], labels: string[], target: string, question: string) {
  const n = labels.filter((x) => x === target).length;
  return item(
    list(xs) + " ਵਿੱਚੋਂ " + question + "?",
    first(numbers[n]!, numbers),
    xs,
    xs.map((x, i) => "‘" + x.word + "’ — " + labels[i]).join("। ") + "।",
  );
}
family("ਵਰਗ ਦੀ ਪਛਾਣ", "Easy", 32, (i) => {
  const a = i < 2 ? local[i]! : basic(i % 3, i);
  const lead = i < 2 ? "‘ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਵਿਆਕਰਣ’ ਦੇ ਸ਼ਬਦ-ਭੰਡਾਰ ਅਧਿਆਇ ਅਨੁਸਾਰ " : "ਉਤਪਤੀ ਅਨੁਸਾਰ ";
  return item(lead + "‘" + a.word + "’ ਕਿਸ ਵਰਗ ਦਾ ਸ਼ਬਦ ਹੈ?", first(a.kind, classes), [a]);
});
const contexts = [
  "ਅਧਿਆਪਕ ਨੇ ਬੱਚੇ ਦਾ ਹੱਥ ਫੜਿਆ।",
  "ਅੱਗ ਬੁਝਾਉਣ ਲਈ ਮਦਦ ਮੰਗੀ ਗਈ।",
  "ਦੋਸਤ ਨੇ ਕਵਿਤਾ ਪੜ੍ਹੀ।",
  "ਮਾਂ ਨੇ ਕਿਤਾਬ ਖੋਲ੍ਹੀ।",
  "ਸੂਰਜ ਚੜ੍ਹਦਿਆਂ ਹੀ ਅਭਿਆਸ ਸ਼ੁਰੂ ਹੋ ਗਿਆ।",
  "ਸ਼ਹਿਰ ਦਾ ਇਤਿਹਾਸ ਬਹੁਤ ਪੁਰਾਣਾ ਹੈ।",
  "ਅੱਠ ਬੱਚੇ ਸਕੂਲ ਗਏ।",
  "ਪਿਉ ਨੇ ਸਵਾਲ ਪੁੱਛਿਆ।",
  "ਭੈਣ ਨੇ ਦਰਪਣ ਵਿੱਚ ਵੇਖਿਆ।",
  "ਮੀਂਹ ਕਾਰਨ ਮੈਚ ਰੁਕ ਗਿਆ।",
  "ਬਾਗ਼ ਵਿੱਚ ਮੋਰ ਨੱਚਿਆ।",
  "ਮਾਂ ਨੇ ਗਿਆਨ ਦੀ ਮਹੱਤਤਾ ਸਮਝਾਈ।",
  "ਦਰਜ਼ੀ ਨੇ ਕੰਮ ਮੁਕਾਇਆ।",
  "ਅੱਜ ਗਣਿਤ ਦਾ ਪੇਪਰ ਹੈ।",
  "ਰਾਤ ਨੂੰ ਬੱਸ ਆਈ।",
  "ਕਮਲ ਪਾਣੀ ਵਿੱਚ ਖਿੜਿਆ।",
  "ਹਵਾ ਨਾਲ ਦੀਪ ਬੁਝ ਗਿਆ।",
  "ਡਾਕਟਰ ਨੇ ਦੰਦ ਵੇਖਿਆ।",
  "ਦਿਲ ਵਿੱਚ ਕ੍ਰੋਧ ਨਾ ਰੱਖੋ।",
  "ਦੁੱਧ ਦਾ ਹਿਸਾਬ ਲਿਖੋ।",
  "ਜ਼ਮੀਨ ਉੱਤੇ ਸੱਪ ਰੀਂਗ ਰਿਹਾ ਸੀ।",
  "ਆਕਾਸ਼ ਵਿੱਚ ਚੰਨ ਦਿਸ ਰਿਹਾ ਸੀ।",
  "ਸ਼ਹਿਰ ਦੇ ਨਾਂ ਦਾ ਅਰਥ ਦੱਸੋ।",
  "ਮੱਥਾ ਪੂੰਝ ਕੇ ਸ਼ੀਸ਼ਾ ਵੇਖਿਆ।",
  "ਉੱਤਰ ਲਿਖਣ ਲਈ ਕਲਮ ਚੁੱਕੀ।",
  "ਬੱਸ ਵਿੱਚ ਸੱਤ ਸਵਾਰੀਆਂ ਸਨ।",
  "ਪੰਜ ਬੱਚੇ ਸਟੇਜ ਉੱਤੇ ਆਏ।",
  "ਵਕੀਲ ਨੇ ਤਰਕ ਦਿੱਤਾ।",
  "ਅੱਖ ਵਿੱਚ ਬਰਫ਼ ਦਾ ਕਣ ਪਿਆ।",
  "ਅਨੁਵਾਦ ਲਈ ਮਿਹਨਤ ਕਰਨੀ ਪੈਂਦੀ ਹੈ।",
  "ਮਾਂ ਨੇ ਦਰਵਾਜ਼ਾ ਖੋਲ੍ਹਿਆ।",
  "ਹਾਕੀ ਖੇਡਣ ਨਾਲ ਜੀਵਨ ਵਿੱਚ ਅਨੁਸ਼ਾਸਨ ਆਉਂਦਾ ਹੈ।",
];
const targets =
  "ਹੱਥ ਮਦਦ ਕਵਿਤਾ ਮਾਂ ਅਭਿਆਸ ਸ਼ਹਿਰ ਅੱਠ ਸਵਾਲ ਭੈਣ ਮੈਚ ਮੋਰ ਗਿਆਨ ਦਰਜ਼ੀ ਗਣਿਤ ਰਾਤ ਕਮਲ ਹਵਾ ਡਾਕਟਰ ਕ੍ਰੋਧ ਦੁੱਧ ਸੱਪ ਚੰਨ ਅਰਥ ਮੱਥਾ ਉੱਤਰ ਸੱਤ ਸਟੇਜ ਵਕੀਲ ਬਰਫ਼ ਅਨੁਵਾਦ ਦਰਵਾਜ਼ਾ ਜੀਵਨ".split(
    " ",
  );
family("ਵਾਕ ਵਿੱਚ ਵਰਤੋਂ", "Medium", 32, (i) => {
  const a = groups.flat().find((x) => x.word === targets[i])!;
  const others = groups
    .flat()
    .filter((x) => x !== a && contexts[i]!.split(/[ ।]/u).includes(x.word) && x.kind !== a.kind);
  if (!others.length) throw Error(contexts[i]);
  const b = others[0]!;
  const label = (x: Fact, k: string) => x.word + " — " + k;
  return item(
    "“" + contexts[i] + "”\nਵਾਕ ਵਿੱਚ ਵਰਤੇ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਕਿਸ ਦਾ ਵਰਗ ਸਹੀ ਲਿਖਿਆ ਹੈ?",
    [
      label(a, a.kind),
      label(b, a.kind),
      label(a, b.kind),
      label(
        b,
        different(
          b.kind,
          classes.filter((k) => k !== a.kind),
          i,
        ),
      ),
    ],
    [a, b],
  );
});
family("ਦੋ ਸ਼ਬਦਾਂ ਦੇ ਵਰਗ", "Hard", 32, (i) => {
  const a = basic(i % 3, i + 9),
    b = basic(Math.floor(i / 3) % 3, i + 16);
  return item(
    list([a, b]) + " ਦੇ ਵਰਗ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਹਨ?",
    both(a.kind, b.kind, different(a.kind, classes, i), different(b.kind, classes, i + 1)),
    [a, b],
  );
});
const rules: [string, number, string][] = [
  ["ਸੰਸਕ੍ਰਿਤ ਤੋਂ ਮੂਲ ਰੂਪ ਵਿੱਚ ਲਏ ਸ਼ਬਦ ਲਈ ਕਿਹੜਾ ਨਾਂ ਵਰਤਦੇ ਹਾਂ?", 0, "‘ਦੀਪ’ ਵਾਂਗ ਸੰਸਕ੍ਰਿਤ ਦਾ ਰੂਪ ਕਾਇਮ ਰਹੇ ਤਾਂ ਸ਼ਬਦ ਤਤਸਮ ਹੁੰਦਾ ਹੈ।"],
  [
    "ਸੰਸਕ੍ਰਿਤ ਤੋਂ ਪ੍ਰਾਕ੍ਰਿਤ ਰਾਹੀਂ ਬਦਲਦੇ ਹੋਏ ਪੰਜਾਬੀ ਵਿੱਚ ਪਹੁੰਚੇ ਸ਼ਬਦ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?",
    1,
    "‘ਅੱਗ’ ਵਰਗੇ ਸ਼ਬਦ ਸਮੇਂ ਨਾਲ ਧੁਨੀਆਂ ਬਦਲਣ ਕਰਕੇ ਤਦਭਵ ਅਖਵਾਉਂਦੇ ਹਨ।",
  ],
  [
    "ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ਸ਼ਬਦ ਦਾ ਵਰਗ ‘ਵਿਦੇਸ਼ੀ’ ਲਿਖਿਆ। ਅਧਿਆਪਕ ਨੇ ਦੱਸਿਆ ਕਿ ਇਹ ਸਥਾਨਕ ਬੋਲੀ ਵਿੱਚ ਹੀ ਘੜਿਆ ਗਿਆ ਹੈ। ਕਿਹੜਾ ਵਰਗ ਲਿਖਣਾ ਠੀਕ ਹੋਵੇਗਾ?",
    2,
    "ਇਸ ਵੰਡ ਵਿੱਚ ਅਣਜਾਣ ਮੂਲ ਵਾਲੇ ਸਥਾਨਕ ਸ਼ਬਦਾਂ ਨੂੰ ਦੇਸੀ ਕਹਿੰਦੇ ਹਨ।",
  ],
  [
    "ਕੋਈ ਫ਼ਾਰਸੀ ਸ਼ਬਦ ਕਈ ਸਦੀਆਂ ਤੋਂ ਪੰਜਾਬੀ ਵਿੱਚ ਵਰਤਿਆ ਜਾ ਰਿਹਾ ਹੈ। ਮੂਲ ਅਨੁਸਾਰ ਉਹ ਕਿਸ ਵਰਗ ਵਿੱਚ ਰਹੇਗਾ?",
    3,
    "ਵਰਤੋਂ ਦਾ ਸਮਾਂ ਸ਼ਬਦ ਦਾ ਮੂਲ ਨਹੀਂ ਬਦਲਦਾ। ਫ਼ਾਰਸੀ ਤੋਂ ਆਇਆ ਸ਼ਬਦ ਵਿਦੇਸ਼ੀ ਹੈ।",
  ],
  [
    "‘ਕੰਮ’ ਤੇ ‘ਕਰਮ’ ਦਾ ਇਤਿਹਾਸਕ ਸੰਬੰਧ ਹੈ। ‘ਕੰਮ’ ਵਿੱਚ ਧੁਨੀਆਂ ਬਦਲੀਆਂ ਹਨ। ਇਸ ਬਦਲੇ ਰੂਪ ਦਾ ਵਰਗ ਕਿਹੜਾ ਹੈ?",
    1,
    "‘ਕਰਮ’ ਤੋਂ ਵਿਕਸਿਤ ਹੋਇਆ ‘ਕੰਮ’ ਤਦਭਵ ਹੈ।",
  ],
  [
    "ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਲਿਆ ਸ਼ਬਦ ਗੁਰਮੁਖੀ ਵਿੱਚ ਲਿਖਣ ਨਾਲ ਕਿਹੜੇ ਵਰਗ ਵਿੱਚ ਗਿਣਿਆ ਜਾਵੇਗਾ?",
    3,
    "ਲਿਪੀ ਲਿਖਣ ਦਾ ਢੰਗ ਹੈ। ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਆਇਆ ਸ਼ਬਦ ਗੁਰਮੁਖੀ ਵਿੱਚ ਵੀ ਵਿਦੇਸ਼ੀ ਹੀ ਰਹਿੰਦਾ ਹੈ।",
  ],
  [
    "ਕਿਸੇ ਸਥਾਨਕ ਸ਼ਬਦ ਦਾ ਸੰਸਕ੍ਰਿਤ ਮੂਲ ਨਹੀਂ ਲੱਭਦਾ ਤੇ ਕਿਸੇ ਹੋਰ ਭਾਸ਼ਾ ਤੋਂ ਲਏ ਜਾਣ ਦਾ ਵੀ ਸਬੂਤ ਨਹੀਂ ਮਿਲਦਾ। ਰਵਾਇਤੀ ਵੰਡ ਅਨੁਸਾਰ ਇਸ ਦਾ ਵਰਗ ਚੁਣੋ।",
    2,
    "ਰਵਾਇਤੀ ਵੰਡ ਵਿੱਚ ਸਥਾਨਕ ਮੂਲ ਵਾਲੇ ਅਜਿਹੇ ਸ਼ਬਦ ਦੇਸੀ ਮੰਨੇ ਜਾਂਦੇ ਹਨ।",
  ],
  [
    "‘ਦਾਸੀ’ ਲਈ ਸੰਸਕ੍ਰਿਤ ਅਤੇ ਪੰਜਾਬੀ ਵਿੱਚ ਇੱਕੋ ਰੂਪ ਦਰਜ ਹੈ। ਉਤਪਤੀ ਅਨੁਸਾਰ ‘ਦਾਸੀ’ ਦਾ ਵਰਗ ਕਿਹੜਾ ਹੈ?",
    0,
    "ਸੰਸਕ੍ਰਿਤ ਦਾ ਰੂਪ ਬਿਨਾਂ ਤਬਦੀਲੀ ਦੇ ਅਪਣਾਇਆ ਗਿਆ ਹੈ। ਇਸੇ ਲਈ ‘ਦਾਸੀ’ ਤਤਸਮ ਹੈ।",
  ],
];
family("ਸ਼ਬਦਾਂ ਦੀ ਵੰਡ ਦਾ ਆਧਾਰ", "Easy", rules.length, (i) => {
  const [stem, n, why] = rules[i]!;
  const examples = [
    retained[31]!,
    base(0),
    local[0]!,
    loans[0]![0]!,
    base(10),
    loans[2]![0]!,
    local[1]!,
    retained[28]!,
  ];
  return item(stem, first(classes[n]!, classes), [examples[i]!], why);
});
family("ਇੱਕੋ ਵਰਗ ਦਾ ਹੋਰ ਸ਼ਬਦ", "Medium", 32, (i) => {
  const g = i % 3,
    a = basic(g, i + 4),
    b = basic(g, i + 13);
  const xs = [b, basic(g + 1, i + 2), basic(g + 2, i + 5), basic(g + 1, i + 7)];
  return item(
    "ਉਤਪਤੀ ਅਨੁਸਾਰ ‘" + a.word + "’ ਦੇ ਵਰਗ ਵਿੱਚ ਹੋਰ ਕਿਹੜਾ ਸ਼ਬਦ ਆਉਂਦਾ ਹੈ?",
    words(xs),
    [a, ...xs],
    "‘" + a.word + "’ ਅਤੇ ‘" + b.word + "’ ਦੋਵੇਂ " + a.kind + " ਹਨ। " + explain([a, b]),
  );
});
family("ਵੱਖਰਾ ਵਰਗ", "Medium", 32, (i) => {
  const g = i % 3,
    a = basic(g + 1 + (i % 2), i + 3),
    rest = [0, 7, 18].map((n) => basic(g, i + n));
  return item(
    list(shuffle([a, ...rest], i)) + " ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ਉਤਪਤੀ ਪੱਖੋਂ ਬਾਕੀ ਤਿੰਨਾਂ ਤੋਂ ਵੱਖਰਾ ਹੈ?",
    words([a, ...rest]),
    [a, ...rest],
    a.note + " ਬਾਕੀ ਤਿੰਨੇ ਸ਼ਬਦ " + rest[0]!.kind + " ਹਨ।",
  );
});
family("ਵਰਗ ਅਨੁਸਾਰ ਗਿਣਤੀ", "Medium", 32, (i) => {
  const g = i % 3,
    xs = shuffle(
      [0, 1, 2].map((j) => basic(j < i % 4 ? g : g + 1 + (j % 2), i + 5 * j)),
      i,
    );
  const kind = basic(g, 0).kind;
  return countTask(
    xs,
    xs.map((x) => x.kind),
    kind,
    "ਕਿੰਨੇ ਸ਼ਬਦ " + kind + " ਹਨ",
  );
});
family("ਸੰਸਕ੍ਰਿਤ ਤੋਂ ਪੰਜਾਬੀ", "Easy", 32, (i) => {
  const a = base(i),
    xs = [a, base(i + 5), base(i + 11), base(i + 21)];
  return item("ਸੰਸਕ੍ਰਿਤ ਦੇ ‘" + a.origin + "’ ਤੋਂ ਕਿਹੜਾ ਪੰਜਾਬੀ ਸ਼ਬਦ ਬਣਿਆ ਹੈ?", words(xs), xs, a.note);
});
family("ਪੰਜਾਬੀ ਤੋਂ ਸੰਸਕ੍ਰਿਤ", "Medium", 32, (i) => {
  const a = base(i),
    xs = [a, base(i + 3), base(i + 13), base(i + 19)];
  return item(
    "‘" + a.word + "’ ਦਾ ਸੰਸਕ੍ਰਿਤ ਮੂਲ ਕਿਹੜਾ ਹੈ?",
    xs.map((x) => x.origin),
    xs,
    a.note,
  );
});
family("ਗ਼ਲਤ ਮੇਲ ਦੀ ਸੁਧਾਈ", "Hard", 32, (i) => {
  const [a, b, c, d] = [i, i + 3 + (i % 7), i + 13, i + 21].map(base) as [Fact, Fact, Fact, Fact];
  return item(
    "‘" +
      mapPair(a, c) +
      "’ ਅਤੇ ‘" +
      mapPair(b, d) +
      "’ ਵਿੱਚ ਦੋਵੇਂ ਮੇਲ ਗ਼ਲਤ ਹਨ। ਮੂਲ ਸ਼ਬਦਾਂ ਦਾ ਕ੍ਰਮ ਕਾਇਮ ਰੱਖਦਿਆਂ ਸਹੀ ਪੰਜਾਬੀ ਰੂਪ ਚੁਣੋ।",
    [
      pair(a.word, b.word),
      pair(b.word, a.word),
      pair(a.word, base(i + 24).word),
      pair(base(i + 26).word, b.word),
    ],
    [a, b, c, d, base(i + 24), base(i + 26)],
    explain([a, b]),
  );
});
const source = (i: number) => (i < 4 ? loans[3]![i]! : loan(i % 3, i));
family("ਭਾਸ਼ਾਈ ਮੂਲ", "Easy", 32, (i) => {
  const a = source(i);
  return item("ਪੰਜਾਬੀ ਸ਼ਬਦ ‘" + a.word + "’ ਦਾ ਭਾਸ਼ਾਈ ਮੂਲ ਕਿਹੜਾ ਹੈ?", first(a.origin, languages), [a]);
});
family("ਸਾਂਝਾ ਭਾਸ਼ਾਈ ਮੂਲ", "Medium", 32, (i) => {
  const g = i % 3,
    a = loan(g, i + 6),
    b = loan(g, i + 16),
    xs = [b, loan(g + 1, i), loan(g + 2, i), at(loans[3]!, i)];
  return item(
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਸ਼ਬਦ ਦਾ ਭਾਸ਼ਾਈ ਮੂਲ ‘" + a.word + "’ ਵਾਲਾ ਹੀ ਹੈ?",
    words(xs),
    [a, ...xs],
    "ਦੋਵਾਂ ਦਾ ਭਾਸ਼ਾਈ ਮੂਲ " + a.origin + " ਹੈ। " + explain([a, b]),
  );
});
family("ਵੱਖਰਾ ਭਾਸ਼ਾਈ ਮੂਲ", "Medium", 32, (i) => {
  const g = i % 3,
    a = loan(g + 1 + (i % 2), i + 9),
    rest = [2, 13, 18].map((j) => loan(g, i + j));
  return item(
    list(shuffle([a, ...rest], i + 41)) + " ਵਿੱਚੋਂ ਕਿਸ ਸ਼ਬਦ ਦਾ ਭਾਸ਼ਾਈ ਮੂਲ ਵੱਖਰਾ ਹੈ?",
    words([a, ...rest]),
    [a, ...rest],
    a.note + " ਬਾਕੀ ਤਿੰਨਾਂ ਦਾ ਸਰੋਤ " + rest[0]!.origin + " ਹੈ।",
  );
});
family("ਸਰੋਤ ਅਨੁਸਾਰ ਗਿਣਤੀ", "Hard", 32, (i) => {
  const g = i % 3,
    xs = shuffle(
      [0, 1, 2].map((j) => loan(j < i % 4 ? g : g + 1 + (j % 2), i + 7 * j)),
      i + 57,
    );
  const lang = languages[g]!;
  return countTask(
    xs,
    xs.map((x) => x.origin),
    lang,
    "ਕਿੰਨੇ ਸ਼ਬਦਾਂ ਦਾ ਭਾਸ਼ਾਈ ਮੂਲ " + lang + " ਹੈ",
  );
});
family("ਦੋ ਸ਼ਬਦਾਂ ਦੇ ਸਰੋਤ", "Hard", 32, (i) => {
  const a = loan(i, i + 2),
    b = loan(Math.floor(i / 3), i + 12);
  return item(
    list([a, b]) + " ਦੇ ਭਾਸ਼ਾਈ ਮੂਲ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਹਨ?",
    both(a.origin, b.origin, different(a.origin, languages, i + 1), different(b.origin, languages, i + 2)),
    [a, b],
  );
});
function labels(xs: Fact[], wrong: boolean, i: number) {
  const ys = xs.map(
    (x, j) => x.word + " — " + ((j === 0) === wrong ? different(x.origin, languages, i + j) : x.origin),
  );
  return item(
    list(shuffle(xs, i)) + " ਵਿੱਚੋਂ ਕਿਸ ਸ਼ਬਦ ਦਾ ਭਾਸ਼ਾਈ ਮੂਲ " + (wrong ? "ਗ਼ਲਤ" : "ਸਹੀ") + " ਦਿੱਤਾ ਗਿਆ ਹੈ?",
    ys,
    xs,
    "ਸਹੀ ਮੇਲ ਹਨ — " + xs.map((x) => x.word + " — " + x.origin).join(", ") + "।",
  );
}
family("ਸਹੀ ਭਾਸ਼ਾਈ ਮੇਲ", "Medium", 32, (i) =>
  labels([loan(i, i + 1), loan(i + 1, i + 4), loan(i + 2, i + 9), loan(i + 1, i + 19)], false, i),
);
family("ਗ਼ਲਤ ਭਾਸ਼ਾਈ ਮੇਲ", "Hard", 32, (i) =>
  labels([loan(i + 1, i + 7), loan(i, i + 11), loan(i + 2, i + 5), loan(i, i + 24)], true, i),
);
function matching(xs: Fact[], answers: string[], task: string) {
  const [a, b, c] = answers as [string, string, string];
  return item(
    list(xs) + " ਲਈ ਕ੍ਰਮਵਾਰ " + task + " ਚੁਣੋ।",
    [
      [a, b, c],
      [b, a, c],
      [a, c, b],
      [c, b, a],
    ].map((x) => x.join(" / ")),
    xs,
    explain(xs),
  );
}
family("ਤਿੰਨ ਮੂਲ ਰੂਪਾਂ ਦਾ ਮਿਲਾਨ", "Hard", 32, (i) => {
  const xs = [i, i + 7, i + 17].map(base);
  return matching(
    xs,
    xs.map((x) => x.origin),
    "ਸਹੀ ਸੰਸਕ੍ਰਿਤ ਰੂਪ",
  );
});
family("ਤਿੰਨ ਭਾਸ਼ਾਵਾਂ ਦਾ ਮਿਲਾਨ", "Hard", 32, (i) => {
  const xs = shuffle([loan(0, i), loan(1, i + 8), loan(2, i + 19)], i + 48);
  return matching(
    xs,
    xs.map((x) => x.origin),
    "ਮੂਲ ਭਾਸ਼ਾਵਾਂ",
  );
});
const verdicts = ["ਦੋਵੇਂ ਸਹੀ", "ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ", "ਕੇਵਲ ਦੂਜਾ ਸਹੀ", "ਦੋਵੇਂ ਗ਼ਲਤ"];
function statements(one: string, two: string, i: number, xs: Fact[]) {
  return item(
    "ਕਥਨ ੧. " + one + "।\nਕਥਨ ੨. " + two + "।\nਕਿਹੜਾ ਨਿਰਣਾ ਸਹੀ ਹੈ?",
    first(verdicts[i % 4]!, verdicts),
    xs,
    explain(xs),
  );
}
family("ਵਰਗਾਂ ਬਾਰੇ ਕਥਨ", "Hard", 32, (i) => {
  const a = basic(i % 3, i + 18),
    b = basic((i + 1) % 3, i + 7);
  const claim = (x: Fact, yes: boolean) =>
    "‘" + x.word + "’ " + (yes ? x.kind : different(x.kind, classes, i)) + " ਸ਼ਬਦ ਹੈ";
  return statements(claim(a, i % 4 < 2), claim(b, i % 2 === 0), i, [a, b]);
});
family("ਮੂਲ ਤੇ ਬਦਲਿਆ ਰੂਪ", "Hard", 32, (i) => {
  const a = base(i),
    b = base(i + 9),
    x = i % 4 < 2 ? a : base(i + 12),
    y = i % 2 === 0 ? b : base(i + 19);
  const claim = (p: Fact, q: Fact) => "‘" + p.origin + "’ ਤੋਂ ‘" + q.word + "’ ਬਣਿਆ ਹੈ";
  return statements(claim(a, x), claim(b, y), i, [...new Set([a, b, x, y])]);
});
family("ਵਰਗ ਤੇ ਭਾਸ਼ਾ ਦੀ ਪਰਖ", "Hard", 32, (i) => {
  const a = loan(i + 1, i + 17),
    b = basic(Math.floor(i / 4) % 2, i + 8);
  return statements(
    "‘" + a.word + "’ ਦਾ ਭਾਸ਼ਾਈ ਮੂਲ " + (i % 4 < 2 ? a.origin : different(a.origin, languages, i)) + " ਹੈ",
    "‘" + b.word + "’ " + (i % 2 === 0 ? b.kind : different(b.kind, classes, i + 1)) + " ਸ਼ਬਦ ਹੈ",
    i,
    [a, b],
  );
});

import { indexed, attributed, morePairs } from "./authorities";
// Spread the reference lists across seeds instead of walking one language at a time.
const pool = shuffle(indexed, 2301);
const textbooks = shuffle(attributed, 2302);
family("ਸ਼ਬਦਾਂ ਦੀ ਉਤਪਤੀ ਅਤੇ ਪੁਸਤਕੀ ਵੰਡ", "Easy", 640, (i) => {
  if (i >= pool.length) {
    const a = textbooks[i - pool.length]!;
    const other = shuffle(
      ["ਦੇਸੀ", "ਫ਼ਾਰਸੀ", "ਅਰਬੀ", "ਅੰਗਰੇਜ਼ੀ", "ਤੁਰਕੀ", "ਪੁਰਤਗਾਲੀ", "ਫ਼ਰਾਂਸੀਸੀ", "ਰੂਸੀ", "ਤਿੱਬਤੀ"].filter(
        (x) => x !== a.origin,
      ),
      i,
    ).slice(0, 3);
    return item(
      "‘" + a.title + "’ ਦੀ ਵੰਡ ਅਨੁਸਾਰ ‘" + a.word + "’ ਕਿਸ ਸੂਚੀ ਵਿੱਚ ਦਿੱਤਾ ਗਿਆ ਹੈ?",
      [a.origin, ...other],
      [a],
    );
  }
  const a = pool[i]!;
  return item("ਮੂਲ ਦੇ ਆਧਾਰ ਉੱਤੇ ‘" + a.word + "’ ਦਾ ਵਰਗ ਪਛਾਣੋ।", first(a.kind, classes), [a]);
});
const strata = [0, 1, 3].map((n) => pool.filter((a) => a.kind === classes[n]));
family("ਵਰਗ ਅਨੁਸਾਰ ਜੋੜੀ ਬਣਾਓ", "Medium", pool.length, (i) => {
  const a = pool[i]!;
  const own = strata.find((xs) => xs.includes(a))!;
  const b = at(own, own.indexOf(a) + 19);
  const [left, right] = strata.filter((xs) => xs !== own) as [Fact[], Fact[]];
  const xs = [b, at(left, i), at(right, i + 7), at(i % 2 ? left : right, i + 37)];
  return item(
    "‘" + a.word + "’ ਨਾਲ ਕਿਹੜਾ ਸ਼ਬਦ ਰੱਖਿਆਂ ਦੋਵਾਂ ਦਾ ਵਰਗ ਉਤਪਤੀ ਪੱਖੋਂ ਇੱਕੋ ਹੋਵੇਗਾ?",
    words(xs),
    [a, ...xs],
    "‘" + a.word + "’ ਅਤੇ ‘" + b.word + "’ ਦੋਵੇਂ " + a.kind + " ਹਨ। " + a.note + " " + b.note,
  );
});
const partners = shuffle(pool, 2501);
family("ਦੋ ਵਰਗਾਂ ਦਾ ਮਿਲਾਨ", "Hard", pool.length, (i) => {
  const a = partners[i]!,
    b = at(partners, i + 109);
  return item(
    list([a, b]) + " ਦੀ ਉਤਪਤੀ ਅਨੁਸਾਰ ਸਹੀ ਕ੍ਰਮ ਚੁਣੋ।",
    both(a.kind, b.kind, different(a.kind, classes, i), different(b.kind, classes, i + 2)),
    [a, b],
  );
});
const claims = shuffle(pool, 2601);
family("ਦੋ ਵਰਗੀਕਰਨਾਂ ਦੀ ਜਾਂਚ", "Hard", pool.length, (i) => {
  const a = claims[i]!,
    b = at(claims, i + 43);
  const describe = (x: Fact, ok: boolean, j: number) => {
    if (x.kind !== classes[3])
      return "‘" + x.word + "’ " + (ok ? x.kind : different(x.kind, classes, j)) + " ਹੈ";
    // Test Arabic origin separately from Persian transmission.
    const options = x.origin === "ਅਰਬੀ" ? ["ਅਰਬੀ", "ਪੁਰਤਗਾਲੀ", "ਅੰਗਰੇਜ਼ੀ"] : ["ਫ਼ਾਰਸੀ", "ਪੁਰਤਗਾਲੀ", "ਅੰਗਰੇਜ਼ੀ"];
    const lang = ok ? x.origin : different(x.origin, options, j);
    return (
      "‘" + x.word + "’ " + (x.origin === "ਅਰਬੀ" ? "ਦਾ ਮੂਲ " + lang + " ਹੈ" : lang + " ਰਾਹੀਂ ਪੰਜਾਬੀ ਵਿੱਚ ਆਇਆ ਹੈ")
    );
  };
  return statements(describe(a, i % 4 < 2, i), describe(b, i % 2 === 0, Math.floor(i / 4)), i, [a, b]);
});
for (const reverse of [false, true]) {
  family(
    reverse ? "ਤਦਭਵ ਸ਼ਬਦ ਦੀ ਜੜ੍ਹ" : "ਬਦਲਿਆ ਪੰਜਾਬੀ ਰੂਪ",
    reverse ? "Medium" : "Easy",
    morePairs.length,
    (i) => {
      const a = morePairs[i]!;
      const xs = [a, ...[9, 31, 57].map((n) => at(morePairs, i + n))];
      return item(
        reverse ? "‘" + a.word + "’ ਦਾ ਸੰਸਕ੍ਰਿਤ ਮੂਲ ਚੁਣੋ।" : "ਸੰਸਕ੍ਰਿਤ ਦੇ ‘" + a.origin + "’ ਦਾ ਤਦਭਵ ਰੂਪ ਕਿਹੜਾ ਹੈ?",
        xs.map((x) => (reverse ? x.origin : x.word)),
        xs,
        a.note,
      );
    },
  );
}
