type Random = {
  int(lo: number, hi: number): number;
  pick<T>(xs: readonly T[]): T;
};
const sum = (n: number) =>
  String(n)
    .split("")
    .reduce((a, x) => a + Number(x), 0);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
const mod10 = (n: number) => ((n % 10) + 10) % 10;
const span = (a: number, b: number) =>
  Array.from({ length: b - a + 1 }, (_, i) => a + i);
const numbers = span(12, 249);
const good = numbers.filter((x) => x % sum(x) === 0);
const bad = numbers.filter((x) => x % sum(x) !== 0);
const power = (x: number, n: number) => `\\(${x}^{${n}}\\)`;
export function examApplication(
  id: number,
  r: Random,
  lang: "en" | "hi" | "pa",
) {
  const t = (en: string, hi: string, pa: string) =>
    lang === "en" ? en : lang === "hi" ? hi : pa;
  const row = (label: string, x: string) => label + " — " + x;
  const choose = (xs: number[], count: number) => {
    const pool = [...new Set(xs)];
    if (pool.length < count) throw Error("Insufficient distinct choices");
    return span(1, count).map(
      () => pool.splice(r.int(0, pool.length - 1), 1)[0]!,
    );
  };
  const form = r.int(0, 2);
  const build = (
    stem: string,
    answer: number,
    distractors: number[],
    state: Record<string, unknown>,
    concept: string,
    steps: string[],
    shortcut: string,
    trap: string,
  ) => ({ stem, answer, distractors, state, concept, steps, shortcut, trap });
  if (id === 260) {
    const answer = r.pick(bad),
      others = choose(good, 3);
    const stem = [
      t(
        "Which number is not divisible by the sum of its digits?",
        "कौन-सी संख्या अपने अंकों के योग से विभाज्य नहीं है?",
        "ਕਿਹੜੀ ਸੰਖਿਆ ਆਪਣੇ ਅੰਕਾਂ ਦੇ ਜੋੜ ਨਾਲ ਪੂਰੀ ਨਹੀਂ ਵੰਡੀ ਜਾਂਦੀ?",
      ),
      t(
        "On dividing each number by its digit sum, which one leaves a remainder?",
        "हर संख्या को उसके अंकों के योग से भाग दें। किसमें शेष बचेगा?",
        "ਹਰ ਸੰਖਿਆ ਨੂੰ ਉਸ ਦੇ ਅੰਕਾਂ ਦੇ ਜੋੜ ਨਾਲ ਵੰਡੋ। ਕਿਸ ਵਿੱਚ ਬਾਕੀ ਬਚੇਗਾ?",
      ),
      t(
        "For three of these numbers, the sum of the digits is a factor of the number. Find the exception.",
        "तीन संख्याओं के अंकों का योग उसी संख्या का गुणनखंड है। किसके लिए ऐसा नहीं है?",
        "ਤਿੰਨ ਸੰਖਿਆਵਾਂ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ਉਸੇ ਸੰਖਿਆ ਦਾ ਗੁਣਨਖੰਡ ਹੈ। ਕਿਸ ਲਈ ਅਜਿਹਾ ਨਹੀਂ ਹੈ?",
      ),
    ][form]!;
    return build(
      stem,
      answer,
      others,
      { values: [...others, answer].sort((a, b) => a - b) },
      t(
        "Add the digits of each number and divide that number by the sum.",
        "हर संख्या के अंक जोड़ें। फिर उसी संख्या को इस योग से भाग दें।",
        "ਹਰ ਸੰਖਿਆ ਦੇ ਅੰਕ ਜੋੜੋ। ਫਿਰ ਉਸੇ ਸੰਖਿਆ ਨੂੰ ਇਸ ਜੋੜ ਨਾਲ ਵੰਡੋ।",
      ),
      [...others, answer].map(
        (x) =>
          `${String(x).split("").join(" + ")} = ${sum(x)},   ${x} = ${sum(x)} × ${Math.floor(x / sum(x))}${x % sum(x) ? " + " + (x % sum(x)) : ""}`,
      ),
      t(
        "Look for the nonzero remainder.",
        "देखें कहाँ शेष 0 नहीं है।",
        "ਵੇਖੋ ਕਿੱਥੇ ਬਾਕੀ 0 ਨਹੀਂ ਹੈ।",
      ),
      t(
        "Each number has its own divisor.",
        "हर संख्या का भाजक अलग से निकालें।",
        "ਹਰ ਸੰਖਿਆ ਦਾ ਭਾਜਕ ਵੱਖਰਾ ਕੱਢੋ।",
      ),
    );
  }
  if (id === 261 || id === 262) {
    const d = id === 261 ? 8 : 4,
      divisor = 9 * d;
    const prefix = r.int(11, 99),
      middle = r.int(100, 999),
      end = r.pick([0, 2, 4, 6, 8]);
    const template = `${prefix}X${middle}Y${end}`,
      known = sum(prefix) + sum(middle) + end;
    const ys = span(0, 9).filter(
      (y) => (100 * (middle % 10) + 10 * y + end) % d === 0,
    );
    const pairs = ys.flatMap((y) =>
      span(0, 9)
        .filter((x) => (known + x + y) % 9 === 0)
        .map((x) => ({ x, y })),
    );
    const sums = [...new Set(pairs.map((p) => p.x + p.y))].sort(
      (a, b) => a - b,
    );
    const suffix = d === 4 ? `Y${end}` : `${middle % 10}Y${end}`;
    const stem = t(
      `The number ${template} is divisible by ${divisor}.`,
      `संख्या ${template}, ${divisor} से विभाज्य है।`,
      `ਸੰਖਿਆ ${template}, ${divisor} ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਂਦੀ ਹੈ।`,
    );
    const concept = t(
      `Check divisibility by both ${d} and 9, since ${divisor} = ${d} × 9 and they have no common factor greater than 1.`,
      `${divisor} = ${d} × 9 है। इनका एकमात्र साझा गुणनखंड 1 है, इसलिए दोनों से विभाज्यता जाँचें।`,
      `${divisor} = ${d} × 9 ਹੈ। ਇਨ੍ਹਾਂ ਦਾ ਇੱਕੋ ਸਾਂਝਾ ਗੁਣਨਖੰਡ 1 ਹੈ, ਇਸ ਲਈ ਦੋਵਾਂ ਨਾਲ ਵੰਡ ਕੇ ਵੇਖੋ।`,
    );
    const steps = [
      row(
        t(
          `Endings divisible by ${d}`,
          `${d} से विभाज्य अंतिम अंक समूह`,
          `${d} ਨਾਲ ਪੂਰੀ ਵੰਡ ਵਾਲੇ ਅਖ਼ੀਰਲੇ ਅੰਕ`,
        ),
        `${suffix} → ${ys.map((y) => suffix.replace("Y", String(y))).join(", ")}`,
      ),
      t(
        `The digit sum ${known} + X + Y must be a multiple of 9.`,
        `अंकों का योग ${known} + X + Y, 9 का गुणज होना चाहिए।`,
        `ਅੰਕਾਂ ਦਾ ਜੋੜ ${known} + X + Y, 9 ਦਾ ਗੁਣਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`,
      ),
    ];
    const shortcut = t("Find Y first.", "पहले Y निकालें।", "ਪਹਿਲਾਂ Y ਕੱਢੋ।");
    const trap = t(
      "Check zero as a possibility for each digit.",
      "दोनों अंकों के लिए 0 भी जाँचें।",
      "ਦੋਵਾਂ ਅੰਕਾਂ ਲਈ 0 ਵੀ ਪਰਖੋ।",
    );
    if (id === 261) {
      const answer = r.pick(sums);
      const ask = [
        t(
          "Which could be the value of X + Y?",
          "X + Y का कौन-सा मान संभव है?",
          "X + Y ਦਾ ਕਿਹੜਾ ਮੁੱਲ ਸੰਭਵ ਹੈ?",
        ),
        t(
          "Which sum of the missing digits is possible?",
          "लुप्त अंकों का योग कितना हो सकता है?",
          "ਗੁੰਮ ਅੰਕਾਂ ਦਾ ਜੋੜ ਕਿੰਨਾ ਹੋ ਸਕਦਾ ਹੈ?",
        ),
        t(
          "Which option can equal the sum of X and Y?",
          "कौन-सा विकल्प X और Y के योग के बराबर हो सकता है?",
          "ਕਿਹੜਾ ਵਿਕਲਪ X ਅਤੇ Y ਦੇ ਜੋੜ ਦੇ ਬਰਾਬਰ ਹੋ ਸਕਦਾ ਹੈ?",
        ),
      ][form]!;
      steps.push(
        ...sums.map((z) => {
          const p = pairs.find((v) => v.x + v.y === z)!;
          return `X + Y = ${known + z} − ${known} = ${z}   (X = ${p.x}, Y = ${p.y})`;
        }),
      );
      return build(
        stem + " " + ask,
        answer,
        choose(
          span(1, 17).filter((n) => !sums.includes(n)),
          3,
        ),
        { template, divisor },
        concept,
        steps,
        shortcut,
        trap,
      );
    }
    const y = Math.max(...ys),
      x = Math.max(...pairs.filter((p) => p.y === y).map((p) => p.x));
    const a = r.int(2, 6),
      b = r.int(2, 5),
      sign = form === 0 ? "−" : "+";
    const expr = `${a}X² ${sign} ${b}Y²`;
    const calc = (u: number, v: number) =>
      a * u * u + (sign === "+" ? 1 : -1) * b * v * v;
    const answer = calc(x, y);
    const ask = t(
      `Choose the largest possible Y and then the largest possible X for that Y. Find ${expr}.`,
      `पहले Y का सबसे बड़ा संभव मान लें। इस Y के लिए X का सबसे बड़ा संभव मान लेकर ${expr} निकालें।`,
      `ਪਹਿਲਾਂ Y ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸੰਭਵ ਮੁੱਲ ਲਓ। ਇਸ Y ਲਈ X ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸੰਭਵ ਮੁੱਲ ਲੈ ਕੇ ${expr} ਕੱਢੋ।`,
    );
    steps.push(
      `Y = ${y}`,
      `X = ${known + x + y} − (${known} + ${y}) = ${x}`,
      `${a} × ${x * x} ${sign} ${b} × ${y * y} = ${answer}`,
    );
    return build(
      stem + " " + ask,
      answer,
      [
        calc(y, x),
        a * x + b * y,
        answer + 2 * a,
        answer + 3 * b,
        answer + 1,
        answer + 11,
      ],
      { template, divisor, a, b, sign },
      concept,
      steps,
      shortcut,
      trap,
    );
  }
  if (id === 263) {
    const bases = choose(
      span(12, 89).filter((x) => [2, 3, 7, 8, 9].includes(x % 10)),
      3,
    );
    const exps = bases.map(() => r.int(11, 75));
    const digits = bases.map((x, i) =>
      Number(BigInt(x) ** BigInt(exps[i]!) % 10n),
    );
    const ops = ["", form === 0 ? " + " : " − ", form === 1 ? " + " : " − "];
    // Put the largest power first so the expression is positive.
    const order = [0, 1, 2].sort(
      (i, j) => exps[j]! * Math.log(bases[j]!) - exps[i]! * Math.log(bases[i]!),
    );
    const top = order[0]!;
    if (
      BigInt(bases[top]!) ** BigInt(exps[top]!) <=
      order
        .slice(1)
        .reduce((s, i) => s + BigInt(bases[i]!) ** BigInt(exps[i]!), 0n)
    )
      exps[top] = exps[top]! + 4;
    const combine = (items: string[]) =>
      order.map((k, i) => ops[i] + items[k]!).join("");
    const expression = combine(bases.map((x, i) => power(x, exps[i]!)));
    const raw = order.reduce(
      (s, k, i) => s + (ops[i] === " − " ? -1 : 1) * digits[k]!,
      0,
    );
    const answer = mod10(raw);
    const steps = order.map((i) => {
      const x = bases[i]!;
      const cycle = span(1, x % 10 === 9 ? 2 : 4).map(
        (e) => (x % 10) ** e % 10,
      );
      const pos = ((exps[i]! - 1) % cycle.length) + 1;
      return `${power(x, exps[i]!)} → ${cycle.join(", ")}.   ${exps[i]} = ${Math.floor((exps[i]! - 1) / cycle.length)} × ${cycle.length} + ${pos} → ${cycle[pos - 1]}`;
    });
    steps.push(combine(digits.map(String)) + ` = ${raw}`);
    if (answer !== raw)
      steps.push(
        `${raw} ${raw < 0 ? "+" : "−"} ${Math.abs(answer - raw)} = ${answer}`,
      );
    return build(
      t(
        `What is the units digit of ${expression}?`,
        `${expression} का इकाई अंक क्या है?`,
        `${expression} ਦਾ ਇਕਾਈ ਅੰਕ ਕੀ ਹੈ?`,
      ),
      answer,
      choose(
        span(0, 9).filter((n) => n !== answer),
        3,
      ),
      { bases, exps, ops, order },
      t(
        "List the repeating units digits of each base. Count positions from 1. A full cycle ends at the last position.",
        "हर आधार की घातों के इकाई अंकों का क्रम लिखें। गिनती 1 से शुरू करें। पूरा चक्र होने पर आखिरी अंक लें।",
        "ਹਰ ਆਧਾਰ ਦੀਆਂ ਘਾਤਾਂ ਦੇ ਇਕਾਈ ਅੰਕਾਂ ਦਾ ਕ੍ਰਮ ਲਿਖੋ। ਗਿਣਤੀ 1 ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ। ਪੂਰਾ ਚੱਕਰ ਹੋਣ ’ਤੇ ਆਖ਼ਰੀ ਅੰਕ ਲਓ।",
      ),
      steps,
      t("Only the units digits matter.", "केवल इकाई अंक लें।", "ਸਿਰਫ਼ ਇਕਾਈ ਅੰਕ ਲਓ।"),
      t(
        "For a negative difference add tens until you get a digit.",
        "अंतर ऋणात्मक हो तो एक अंक मिलने तक 10 जोड़ें।",
        "ਫ਼ਰਕ ਰਿਣਾਤਮਕ ਹੋਵੇ ਤਾਂ ਇੱਕ ਅੰਕ ਮਿਲਣ ਤੱਕ 10 ਜੋੜੋ।",
      ),
    );
  }
  if (id === 264) {
    const k = r.pick([3, 4, 5, 6, 7, 8]),
      n = r.int(2, 9) * 10 + form + r.int(1, 6);
    const digits = span(1, 10).map((i) => i ** k % 10),
      blocks = Math.floor(n / 10),
      rest = n % 10;
    const add = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
    const tail = digits.slice(0, rest),
      total = blocks * add(digits) + add(tail),
      answer = total % 10;
    const sumText = `\\(1^{${k}}+2^{${k}}+\\cdots+${n}^{${k}}\\)`;
    return build(
      form === 1
        ? t(
            `What remainder does ${sumText} leave on division by 10?`,
            `${sumText} को 10 से भाग देने पर कितना शेष बचेगा?`,
            `${sumText} ਨੂੰ 10 ਨਾਲ ਵੰਡਣ ’ਤੇ ਕਿੰਨਾ ਬਾਕੀ ਬਚੇਗਾ?`,
          )
        : form === 2
          ? t(
              `Each integer from 1 to ${n} is raised to the power ${k}. What is the last digit of their sum?`,
              `1 से ${n} तक हर पूर्णांक की घात ${k} ली गई। इन घातों के योग का इकाई अंक क्या है?`,
              `1 ਤੋਂ ${n} ਤੱਕ ਹਰੇਕ ਪੂਰਨ ਅੰਕ ਦੀ ਘਾਤ ${k} ਲਈ ਗਈ। ਇਨ੍ਹਾਂ ਘਾਤਾਂ ਦੇ ਜੋੜ ਦਾ ਇਕਾਈ ਅੰਕ ਕੀ ਹੈ?`,
            )
          : t(
              `Find the units digit of ${sumText}.`,
              `${sumText} का इकाई अंक ज्ञात कीजिए।`,
              `${sumText} ਦਾ ਇਕਾਈ ਅੰਕ ਪਤਾ ਕਰੋ।`,
            ),
      answer,
      choose(
        span(0, 9).filter((n) => n !== answer),
        3,
      ),
      { n, k },
      t(
        "The bases end in the same ten digits every ten terms. Their powers repeat the same units digits.",
        "हर दस पदों के बाद आधारों के इकाई अंक दोहराते हैं। इसलिए घातों के इकाई अंक भी उसी क्रम में आते हैं।",
        "ਹਰ ਦਸ ਪਦਾਂ ਮਗਰੋਂ ਆਧਾਰਾਂ ਦੇ ਇਕਾਈ ਅੰਕ ਦੁਹਰਾਉਂਦੇ ਹਨ। ਇਸ ਲਈ ਘਾਤਾਂ ਦੇ ਇਕਾਈ ਅੰਕ ਵੀ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।",
      ),
      [
        `${digits.join(" + ")} = ${add(digits)}`,
        `${n} = ${blocks} × 10 + ${rest}`,
        `${blocks} × ${add(digits)} + (${tail.join(" + ")}) = ${total}`,
        `${total} → ${answer}`,
      ],
      t(
        "Group ten terms at a time.",
        "दस-दस पदों के समूह बनाएँ।",
        "ਦਸ-ਦਸ ਪਦਾਂ ਦੇ ਸਮੂਹ ਬਣਾਓ।",
      ),
      t(
        "Include the last incomplete group.",
        "अंत के बचे पद भी जोड़ें।",
        "ਅਖ਼ੀਰ ਦੇ ਬਚੇ ਪਦ ਵੀ ਜੋੜੋ।",
      ),
    );
  }
  if (id === 265) {
    const ds = r.pick([
      [12, 15, 18],
      [8, 12, 20],
      [15, 18, 24],
      [14, 21, 35],
      [12, 16, 24],
      [9, 12, 15],
      [16, 20, 30],
    ]);
    const rem = r.int(1, Math.min(...ds) - 1),
      width = form + 3,
      limit = 10 ** width - 1,
      L = ds.reduce(lcm);
    const q = Math.floor((limit - rem) / L),
      answer = q * L + rem,
      list = ds.join(", ");
    if (form === 1) {
      const rs = ds.map((d) => d - rem).join(", "),
        times = Math.floor((limit + rem) / L),
        value = times * L - rem;
      return build(
        t(
          `A four-digit number leaves remainders ${rs} when divided by ${list}, respectively. Find the greatest such number.`,
          `चार अंकों की एक संख्या को ${list} से भाग देने पर क्रमशः ${rs} शेष बचते हैं। ऐसी सबसे बड़ी संख्या ज्ञात कीजिए।`,
          `ਚਾਰ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ਨੂੰ ${list} ਨਾਲ ਵੰਡਣ ’ਤੇ ਕ੍ਰਮਵਾਰ ${rs} ਬਾਕੀ ਬਚਦੇ ਹਨ। ਅਜਿਹੀ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਪਤਾ ਕਰੋ।`,
        ),
        value,
        [value - L, value + 1, value - 1],
        { ds, rem, width, shortfall: true },
        t(
          `Each remainder is ${rem} less than its divisor. Adding ${rem} gives a multiple of all three divisors.`,
          `हर शेष अपने भाजक से ${rem} कम है। संख्या में ${rem} जोड़ने पर तीनों का साझा गुणज मिलेगा।`,
          `ਹਰੇਕ ਬਾਕੀ ਆਪਣੇ ਭਾਜਕ ਤੋਂ ${rem} ਘੱਟ ਹੈ। ਸੰਖਿਆ ਵਿੱਚ ${rem} ਜੋੜਨ ਨਾਲ ਤਿੰਨਾਂ ਦਾ ਸਾਂਝਾ ਗੁਣਜ ਮਿਲੇਗਾ।`,
        ),
        [
          ds.map((d) => `${d} − ${d - rem} = ${rem}`).join(", "),
          `${t("LCM", "लघुत्तम समापवर्त्य", "ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ")}(${list}) = ${L}`,
          `9999 + ${rem} = ${times} × ${L} + ${limit + rem - times * L}`,
          `${times} × ${L} − ${rem} = ${value}`,
        ],
        t(
          "Compare each divisor with its remainder.",
          "हर भाजक से उसका शेष घटाएँ।",
          "ਹਰੇਕ ਭਾਜਕ ਵਿੱਚੋਂ ਉਸ ਦਾ ਬਾਕੀ ਘਟਾਓ।",
        ),
        t(
          "Subtract the shortfall at the end.",
          "अंत में अंतर घटाएँ।",
          "ਅਖ਼ੀਰ ਵਿੱਚ ਫ਼ਰਕ ਘਟਾਓ।",
        ),
      );
    }
    return build(
      form === 2
        ? t(
            `N is a five-digit number. Each of ${list} divides N − ${rem} exactly. What is the greatest possible N?`,
            `N पाँच अंकों की संख्या है। N − ${rem}, ${list} में से प्रत्येक से विभाज्य है। N का अधिकतम मान क्या है?`,
            `N ਪੰਜ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ਹੈ। N − ${rem} ਨੂੰ ${list} ਵਿੱਚੋਂ ਹਰੇਕ ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾ ਸਕਦਾ ਹੈ। N ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਮੁੱਲ ਕੀ ਹੈ?`,
          )
        : t(
            `Find the greatest ${width}-digit number that leaves a remainder of ${rem} when divided by each of ${list}.`,
            `${width} अंकों की सबसे बड़ी संख्या ज्ञात कीजिए जिसे ${list} में से प्रत्येक से भाग देने पर शेष ${rem} बचे।`,
            `${width} ਅੰਕਾਂ ਦੀ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਪਤਾ ਕਰੋ ਜਿਸ ਨੂੰ ${list} ਵਿੱਚੋਂ ਹਰੇਕ ਨਾਲ ਵੰਡਣ ’ਤੇ ਬਾਕੀ ${rem} ਬਚੇ।`,
          ),
      answer,
      [answer - L, q * L, q * L - rem],
      { ds, rem, width },
      t(
        `Subtract ${rem} to get a common multiple. It cannot exceed ${limit} − ${rem}.`,
        `${rem} घटाने पर एक साझा गुणज मिलता है। यह ${limit} − ${rem} से बड़ा नहीं हो सकता।`,
        `${rem} ਘਟਾਉਣ ’ਤੇ ਸਾਂਝਾ ਗੁਣਜ ਮਿਲਦਾ ਹੈ। ਇਹ ${limit} − ${rem} ਤੋਂ ਵੱਡਾ ਨਹੀਂ ਹੋ ਸਕਦਾ।`,
      ),
      [
        `${t("LCM", "लघुत्तम समापवर्त्य", "ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ")}(${list}) = ${L}`,
        `${limit - rem} = ${q} × ${L} + ${limit - rem - q * L}`,
        `${q} × ${L} + ${rem} = ${answer}`,
        `${answer} + ${L} > ${limit}`,
      ],
      t(
        "Work down from the largest number.",
        "सबसे बड़ी संख्या से शुरू करें।",
        "ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ।",
      ),
      t(
        "Restore the remainder at the end.",
        "अंत में शेष वापस जोड़ें।",
        "ਅਖ਼ੀਰ ਵਿੱਚ ਬਾਕੀ ਵਾਪਸ ਜੋੜੋ।",
      ),
    );
  }
  if (id === 266) {
    // 10a+b = k(a+b), so the reduced ratio fixes both digits once their difference is given.
    const pool = span(1, 9)
      .flatMap((a) =>
        span(1, 9).map((b) => ({ a, b, k: (10 * a + b) / (a + b) })),
      )
      .filter((p) => Number.isInteger(p.k) && p.a !== p.b);
    const { a, b, k } = r.pick(pool),
      delta = 9 * Math.abs(a - b),
      answer = 10 * a + b;
    const change = a > b ? t("smaller", "कम", "ਘੱਟ") : t("larger", "अधिक", "ਵੱਧ");
    const g = gcd(k - 1, 10 - k),
      u = (k - 1) / g,
      v = (10 - k) / g;
    return build(
      form === 1
        ? t(
            `On interchanging the digits of a two-digit number, the result is ${delta} ${change} than the original. If the original is ${k} times its digit sum, what is it?`,
            `दो अंकों की संख्या के अंक बदलने पर मूल संख्या से ${delta} ${change} संख्या मिलती है। मूल संख्या अपने अंकों के योग की ${k} गुनी है। वह क्या है?`,
            `ਦੋ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ਦੇ ਅੰਕ ਉਲਟਾਉਣ ’ਤੇ ਪਹਿਲੀ ਸੰਖਿਆ ਨਾਲੋਂ ${delta} ${change} ਸੰਖਿਆ ਮਿਲਦੀ ਹੈ। ਪਹਿਲੀ ਸੰਖਿਆ ਆਪਣੇ ਅੰਕਾਂ ਦੇ ਜੋੜ ਦਾ ${k} ਗੁਣਾ ਹੈ। ਇਹ ਕਿਹੜੀ ਸੰਖਿਆ ਹੈ?`,
          )
        : form === 2
          ? t(
              `For a two-digit number N, N divided by the sum of its digits equals ${k}. Reversing its digits gives N ${a > b ? "−" : "+"} ${delta}. Find N.`,
              `दो अंकों की संख्या N को उसके अंकों के योग से भाग देने पर ${k} मिलता है। अंक उलटने पर N ${a > b ? "−" : "+"} ${delta} मिलता है। N ज्ञात कीजिए।`,
              `ਦੋ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ N ਨੂੰ ਉਸ ਦੇ ਅੰਕਾਂ ਦੇ ਜੋੜ ਨਾਲ ਵੰਡਣ ’ਤੇ ${k} ਮਿਲਦਾ ਹੈ। ਅੰਕ ਉਲਟਾਉਣ ’ਤੇ N ${a > b ? "−" : "+"} ${delta} ਮਿਲਦਾ ਹੈ। N ਪਤਾ ਕਰੋ।`,
            )
          : t(
              `A two-digit number is ${k} times the sum of its digits. Reversing its digits gives a number ${delta} ${change} than the original. Find the original number.`,
              `दो अंकों की एक संख्या अपने अंकों के योग की ${k} गुनी है। अंक उलटने पर नई संख्या मूल संख्या से ${delta} ${change} है। मूल संख्या ज्ञात कीजिए।`,
              `ਦੋ ਅੰਕਾਂ ਦੀ ਇੱਕ ਸੰਖਿਆ ਆਪਣੇ ਅੰਕਾਂ ਦੇ ਜੋੜ ਦਾ ${k} ਗੁਣਾ ਹੈ। ਅੰਕ ਉਲਟਾਉਣ ’ਤੇ ਨਵੀਂ ਸੰਖਿਆ ਪਹਿਲੀ ਨਾਲੋਂ ${delta} ${change} ਹੈ। ਪਹਿਲੀ ਸੰਖਿਆ ਪਤਾ ਕਰੋ।`,
            ),
      answer,
      [10 * b + a, 11 * a, 11 * b],
      { k, delta, smaller: a > b },
      t(
        "Let the tens digit be a and the units digit be b. Reversing the digits changes the number by nine times their difference.",
        "दहाई का अंक a और इकाई का अंक b मानें। अंक उलटने पर संख्याओं का अंतर अंकों के अंतर का नौ गुना होता है।",
        "ਦਹਾਈ ਦਾ ਅੰਕ a ਤੇ ਇਕਾਈ ਦਾ ਅੰਕ b ਮੰਨੋ। ਅੰਕ ਉਲਟਾਉਣ ’ਤੇ ਸੰਖਿਆਵਾਂ ਦਾ ਫ਼ਰਕ ਅੰਕਾਂ ਦੇ ਫ਼ਰਕ ਦਾ ਨੌਂ ਗੁਣਾ ਹੁੰਦਾ ਹੈ।",
      ),
      [
        `10a + b = ${k}(a + b)`,
        `${10 - k}a = ${k - 1}b → a : b = ${u} : ${v}`,
        `${a > b ? "a − b" : "b − a"} = ${delta} ÷ 9 = ${Math.abs(a - b)}`,
        `${Math.abs(a - b)} ÷ ${Math.abs(u - v)} = ${a / u}`,
        `a = ${a}, b = ${b} → ${answer}`,
      ],
      t(
        "Use the difference to scale the ratio.",
        "अंतर से एक भाग का मान निकालें।",
        "ਫ਼ਰਕ ਤੋਂ ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢੋ।",
      ),
      t(
        "Check the direction of the change.",
        "देखें संख्या बढ़ी या घटी।",
        "ਵੇਖੋ ਸੰਖਿਆ ਵਧੀ ਜਾਂ ਘਟੀ।",
      ),
    );
  }
  if (id === 267) {
    const p = r.pick([3, 7, 11, 13]),
      d = r.pick([4, 8, 10, 16, 20, 25]),
      a = r.pick([1, 2, 3, 4, 5].filter((x) => x < p && gcd(x, d) === 1));
    const numerator = p * a,
      answer = p * d,
      others = choose(
        span(7, 95).filter(
          (x) =>
            x > numerator &&
            [3, 7, 11, 13, 17, 19, 23].some(
              (y) => x % y === 0 && numerator % y !== 0,
            ),
        ),
        3,
      );
    const fraction = `\\(\\frac{${numerator}}{n}\\)`;
    return build(
      form === 1
        ? t(
            `Dividing ${numerator} by which number gives a decimal that terminates?`,
            `${numerator} को किस संख्या से भाग देने पर सांत दशमलव मिलेगा?`,
            `${numerator} ਨੂੰ ਕਿਹੜੀ ਸੰਖਿਆ ਨਾਲ ਵੰਡਣ ’ਤੇ ਦਸ਼ਮਲਵ ਸਮਾਪਤ ਹੋਵੇਗਾ?`,
          )
        : form === 2
          ? t(
              `The fraction ${fraction} can be written exactly with a power of 10 as its denominator. Which value of n is possible?`,
              `भिन्न ${fraction} को ठीक उसी मान के साथ 10 की घात वाले हर में लिखा जा सकता है। n का कौन-सा मान संभव है?`,
              `ਭਿੰਨ ${fraction} ਦਾ ਮੁੱਲ ਬਦਲੇ ਬਿਨਾਂ ਇਸ ਦਾ ਹਰ 10 ਦੀ ਘਾਤ ਬਣਾਇਆ ਜਾ ਸਕਦਾ ਹੈ। n ਦਾ ਕਿਹੜਾ ਮੁੱਲ ਸੰਭਵ ਹੈ?`,
            )
          : t(
              `For which of the following values of n does ${fraction} have a terminating decimal expansion?`,
              `n के किस मान के लिए ${fraction} का दशमलव प्रसार सांत होगा?`,
              `n ਦੇ ਕਿਹੜੇ ਮੁੱਲ ਲਈ ${fraction} ਦਾ ਦਸ਼ਮਲਵ ਵਿਸਤਾਰ ਸਮਾਪਤ ਹੋਵੇਗਾ?`,
            ),
      answer,
      others,
      { numerator, denominators: [answer, ...others].sort((x, y) => x - y) },
      t(
        "Reduce each fraction. Its decimal ends only if the denominator has no prime factor other than 2 or 5.",
        "हर भिन्न को सरल करें। दशमलव तभी समाप्त होगा जब हर में 2 और 5 के अलावा कोई अभाज्य गुणनखंड न हो।",
        "ਹਰ ਭਿੰਨ ਨੂੰ ਸਰਲ ਕਰੋ। ਦਸ਼ਮਲਵ ਤਾਂ ਹੀ ਮੁੱਕੇਗਾ ਜੇ ਹਰ ਵਿੱਚ 2 ਤੇ 5 ਤੋਂ ਬਿਨਾਂ ਕੋਈ ਹੋਰ ਅਭਾਜ ਗੁਣਨਖੰਡ ਨਾ ਹੋਵੇ।",
      ),
      [...others, answer]
        .map(
          (n) =>
            `n = ${n} → ${n} ÷ ${gcd(n, numerator)} = ${n / gcd(n, numerator)}`,
        )
        .concat(`\\(\\frac{${a}}{${d}}=${a / d}\\)`),
      t(
        "Divide the denominator by the HCF.",
        "हर को महत्तम समापवर्तक से भाग दें।",
        "ਹਰ ਨੂੰ ਮਹਾਨਤਮ ਸਾਂਝੇ ਭਾਜਕ ਨਾਲ ਵੰਡੋ।",
      ),
      t(
        "Cancel common factors first.",
        "पहले साझा गुणनखंड काटें।",
        "ਪਹਿਲਾਂ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਕੱਟੋ।",
      ),
    );
  }
  if (id !== 268) throw Error("Unknown application");
  const ds = r.pick([
    [6, 9, 10],
    [8, 12, 15],
    [12, 16, 18],
    [6, 10, 14],
    [9, 15, 21],
    [4, 10, 25],
    [8, 18, 30],
    [6, 14, 21],
    [12, 15, 20],
    [12, 18, 27],
    [16, 20, 30],
    [9, 21, 28],
  ]);
  const L = ds.reduce(lcm),
    list = ds.join(", ");
  let rest = L,
    extra = 1;
  const factors: number[] = [];
  for (let p = 2; p <= rest; p++) {
    let odd = false;
    while (rest % p === 0) {
      rest /= p;
      odd = !odd;
      factors.push(p);
    }
    if (odd) extra *= p;
  }
  const answer = L * extra;
  return build(
    form === 1
      ? t(
          `Among the positive multiples common to ${list}, which is the smallest perfect square?`,
          `${list} का सबसे छोटा धनात्मक साझा गुणज कौन-सा है जो पूर्ण वर्ग भी है?`,
          `${list} ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ ਸਾਂਝਾ ਗੁਣਜ ਕਿਹੜਾ ਹੈ ਜੋ ਪੂਰਨ ਵਰਗ ਵੀ ਹੈ?`,
        )
      : form === 2
        ? t(
            `A positive number N is a perfect square. Dividing it by any of ${list} leaves no remainder. Find the least possible N.`,
            `एक धनात्मक पूर्ण वर्ग N को ${list} में से किसी से भी भाग देने पर शेष 0 है। N का न्यूनतम मान ज्ञात कीजिए।`,
            `ਇੱਕ ਧਨਾਤਮਕ ਪੂਰਨ ਵਰਗ N ਨੂੰ ${list} ਵਿੱਚੋਂ ਕਿਸੇ ਨਾਲ ਵੀ ਵੰਡਣ ’ਤੇ ਬਾਕੀ 0 ਹੈ। N ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
          )
        : t(
            `Find the smallest positive perfect square divisible by each of ${list}.`,
            `वह सबसे छोटा धनात्मक पूर्ण वर्ग ज्ञात कीजिए जो ${list} में से प्रत्येक से विभाज्य हो।`,
            `ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ ਪੂਰਨ ਵਰਗ ਪਤਾ ਕਰੋ ਜੋ ${list} ਵਿੱਚੋਂ ਹਰੇਕ ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾਵੇ।`,
          ),
    answer,
    [L, 4 * answer, L * L, 9 * answer, Math.round(Math.sqrt(L)) ** 2],
    { ds },
    t(
      "Start with the LCM. In a square every prime factor occurs in pairs, so give each unpaired factor one more copy.",
      "पहले लघुत्तम समापवर्त्य निकालें। पूर्ण वर्ग में हर अभाज्य गुणनखंड की जोड़ी होती है। जो अकेले बचे हैं, उनसे एक बार और गुणा करें।",
      "ਪਹਿਲਾਂ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਕੱਢੋ। ਪੂਰਨ ਵਰਗ ਵਿੱਚ ਹਰ ਅਭਾਜ ਗੁਣਨਖੰਡ ਦਾ ਜੋੜਾ ਹੁੰਦਾ ਹੈ। ਜਿਹੜੇ ਇਕੱਲੇ ਬਚੇ ਹਨ, ਉਨ੍ਹਾਂ ਨਾਲ ਇੱਕ ਵਾਰ ਹੋਰ ਗੁਣਾ ਕਰੋ।",
    ),
    [
      `${t("LCM", "लघुत्तम समापवर्त्य", "ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ")}(${list}) = ${L}`,
      `${L} = ${factors.join(" × ")}`,
      `${L} × ${extra} = ${answer} = ${Math.sqrt(answer)}²`,
    ],
    t(
      "Pair equal factors.",
      "समान गुणनखंडों के जोड़े बनाएँ।",
      "ਇੱਕੋ ਜਿਹੇ ਗੁਣਨਖੰਡਾਂ ਦੇ ਜੋੜੇ ਬਣਾਓ।",
    ),
    t(
      "The square must be positive.",
      "वर्ग धनात्मक होना चाहिए।",
      "ਵਰਗ ਧਨਾਤਮਕ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।",
    ),
  );
}
