/** Quant scenarios: trains, boats, two people moving towards each other, ages, averages. */

import type { Lang, Rng } from "../core.ts";
import { pickNames, type Person } from "../names.ts";
import type { QuantFact, QuantScenario, QuantTemplate, Vals } from "./engine.ts";
import { F, T, V, UNIT, isWhole, num, ratio } from "./kit.ts";

// ---------------------------------------------------------------- trains

export const trainTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const kmh = rng.pick([36, 45, 54, 72, 90, 108]);
  const v = (kmh * 5) / 18;
  const t1 = rng.int(6, 24);
  const L = v * t1;
  if (!isWhole(L) || L < 60 || L > 600) return undefined;
  const t2 = t1 + rng.int(4, 30);
  const P = v * t2 - L;
  const t3 = t1 + rng.int(4, 30);
  const B = v * t3 - L;
  if (!isWhole(P) || !isWhole(B) || P === B || P < 50 || B < 50) return undefined;
  const facts: QuantFact[] = [
    F("pole", { L: 1, v: -t1 },
      T(`The train crosses a pole in ${t1} seconds.`, `रेलगाड़ी एक खंभे को ${t1} सेकंड में पार करती है।`, `ਰੇਲਗੱਡੀ ਇੱਕ ਖੰਭੇ ਨੂੰ ${t1} ਸਕਿੰਟ ਵਿੱਚ ਪਾਰ ਕਰਦੀ ਹੈ।`),
      `L = ${t1}v`),
    F("platform", { L: 1, v: -t2 },
      T(`The train crosses a ${P} m long platform in ${t2} seconds.`, `रेलगाड़ी ${P} मीटर लंबे प्लेटफ़ॉर्म को ${t2} सेकंड में पार करती है।`, `ਰੇਲਗੱਡੀ ${P} ਮੀਟਰ ਲੰਬੇ ਪਲੇਟਫ਼ਾਰਮ ਨੂੰ ${t2} ਸਕਿੰਟ ਵਿੱਚ ਪਾਰ ਕਰਦੀ ਹੈ।`),
      `L + ${P} = ${t2}v`),
    F("bridge", { L: 1, v: -t3 },
      T(`The train crosses a ${B} m long bridge in ${t3} seconds.`, `रेलगाड़ी ${B} मीटर लंबे पुल को ${t3} सेकंड में पार करती है।`, `ਰੇਲਗੱਡੀ ${B} ਮੀਟਰ ਲੰਬੇ ਪੁਲ ਨੂੰ ${t3} ਸਕਿੰਟ ਵਿੱਚ ਪਾਰ ਕਰਦੀ ਹੈ।`),
      `L + ${B} = ${t3}v`),
    F("speed", { v: 1 },
      T(`The speed of the train is ${kmh} km/h.`, `रेलगाड़ी की चाल ${kmh} किमी/घंटा है।`, `ਰੇਲਗੱਡੀ ਦੀ ਚਾਲ ${kmh} ਕਿ.ਮੀ./ਘੰਟਾ ਹੈ।`),
      `v = ${kmh} × 5/18 = ${num(v)}`),
    F("length", { L: 1 },
      T(`The length of the train is ${L} m.`, `रेलगाड़ी की लंबाई ${L} मीटर है।`, `ਰੇਲਗੱਡੀ ਦੀ ਲੰਬਾਈ ${L} ਮੀਟਰ ਹੈ।`),
      `L = ${L}`),
  ];
  const manKmh = rng.pick([9, 18]);
  const man = (manKmh * 5) / 18;
  const t4 = L / (v - man);
  if (v > man && isWhole(t4)) {
    facts.push(F("man", { L: 1, v: -t4 },
      T(`The train passes a man running at ${manKmh} km/h in the same direction in ${t4} seconds.`,
        `रेलगाड़ी उसी दिशा में ${manKmh} किमी/घंटा से दौड़ रहे एक व्यक्ति को ${t4} सेकंड में पार करती है।`,
        `ਰੇਲਗੱਡੀ ਉਸੇ ਦਿਸ਼ਾ ਵਿੱਚ ${manKmh} ਕਿ.ਮੀ./ਘੰਟਾ ਨਾਲ ਦੌੜ ਰਹੇ ਇੱਕ ਵਿਅਕਤੀ ਨੂੰ ${t4} ਸਕਿੰਟ ਵਿੱਚ ਪਾਰ ਕਰਦੀ ਹੈ।`),
      `L = ${t4}(v − ${num(man)})`));
  }
  // Half the time a tunnel of unknown length joins in, which allows "not sufficient even together".
  const tunnel = rng.chance(0.5);
  const t5 = t1 + rng.int(5, 30);
  const U = v * t5 - L;
  const withTunnel = tunnel && isWhole(U) && U >= 60;
  if (withTunnel) {
    facts.push(F("tunnel", { L: 1, U: 1, v: -t5 },
      T(`The train passes completely through a tunnel in ${t5} seconds.`, `रेलगाड़ी एक सुरंग को पूरी तरह ${t5} सेकंड में पार करती है।`, `ਰੇਲਗੱਡੀ ਇੱਕ ਸੁਰੰਗ ਨੂੰ ਪੂਰੀ ਤਰ੍ਹਾਂ ${t5} ਸਕਿੰਟ ਵਿੱਚ ਪਾਰ ਕਰਦੀ ਹੈ।`),
      `L + T = ${t5}v`));
    const gap = U - L;
    if (gap !== 0) {
      const longer = gap > 0;
      facts.push(F("tunnelGap", longer ? { U: 1, L: -1 } : { L: 1, U: -1 },
        T(`The tunnel is ${Math.abs(gap)} m ${longer ? "longer" : "shorter"} than the train.`,
          `सुरंग की लंबाई रेलगाड़ी की लंबाई से ${Math.abs(gap)} मीटर ${longer ? "अधिक" : "कम"} है।`,
          `ਸੁਰੰਗ ਦੀ ਲੰਬਾਈ ਰੇਲਗੱਡੀ ਦੀ ਲੰਬਾਈ ਤੋਂ ${Math.abs(gap)} ਮੀਟਰ ${longer ? "ਵੱਧ" : "ਘੱਟ"} ਹੈ।`),
        longer ? `T − L = ${gap}` : `L − T = ${-gap}`));
    }
    const k = U / L;
    if (isWhole(k) && k >= 2 && k <= 5) {
      facts.push(F("tunnelTimes", { U: 1, L: -k },
        T(`The tunnel is ${k} times as long as the train.`, `सुरंग की लंबाई रेलगाड़ी की लंबाई की ${k} गुनी है।`, `ਸੁਰੰਗ ਦੀ ਲੰਬਾਈ ਰੇਲਗੱਡੀ ਦੀ ਲੰਬਾਈ ਤੋਂ ${k} ਗੁਣਾ ਹੈ।`),
        `T = ${k}L`));
    }
  }
  const askLength = rng.chance(0.6);
  const world = (vals: Vals, lang: Lang) => {
    const length = num(vals.L!);
    const speed = num(vals.v! * 3.6);
    return lang === "en" ? `a ${length} m train at ${speed} km/h` : lang === "hi" ? `${speed} किमी/घंटा की चाल वाली ${length} मीटर लंबी रेलगाड़ी` : `${speed} ਕਿ.ਮੀ./ਘੰਟਾ ਦੀ ਚਾਲ ਵਾਲੀ ${length} ਮੀਟਰ ਲੰਬੀ ਰੇਲਗੱਡੀ`;
  };
  return {
    familyId: askLength ? "TSD-TRAIN-LENGTH" : "TSD-TRAIN-SPEED",
    vars: withTunnel ? [V("L", "L", true, 40, 1000), V("v", "v", false, 5, 45), V("U", "T", true, 20, 3000)] : [V("L", "L", true, 40, 1000), V("v", "v", false, 5, 45)],
    truth: withTunnel ? { L, v, U } : { L, v },
    question: askLength
      ? T("What is the length of the train?", "रेलगाड़ी की लंबाई कितनी है?", "ਰੇਲਗੱਡੀ ਦੀ ਲੰਬਾਈ ਕਿੰਨੀ ਹੈ?")
      : T("What is the speed of the train in km/h?", "रेलगाड़ी की चाल किमी/घंटा में कितनी है?", "ਰੇਲਗੱਡੀ ਦੀ ਚਾਲ ਕਿ.ਮੀ./ਘੰਟਾ ਵਿੱਚ ਕਿੰਨੀ ਹੈ?"),
    lead: withTunnel
      ? T("Let the length of the train be L m, its speed be v m/s and the length of the tunnel be T m.", "मान लीजिए रेलगाड़ी की लंबाई L मीटर, उसकी चाल v मीटर/सेकंड और सुरंग की लंबाई T मीटर है।", "ਮੰਨ ਲਓ ਰੇਲਗੱਡੀ ਦੀ ਲੰਬਾਈ L ਮੀਟਰ, ਉਸ ਦੀ ਚਾਲ v ਮੀਟਰ/ਸਕਿੰਟ ਅਤੇ ਸੁਰੰਗ ਦੀ ਲੰਬਾਈ T ਮੀਟਰ ਹੈ।")
      : T("Let the length of the train be L m and its speed be v m/s.", "मान लीजिए रेलगाड़ी की लंबाई L मीटर और उसकी चाल v मीटर/सेकंड है।", "ਮੰਨ ਲਓ ਰੇਲਗੱਡੀ ਦੀ ਲੰਬਾਈ L ਮੀਟਰ ਅਤੇ ਉਸ ਦੀ ਚਾਲ v ਮੀਟਰ/ਸਕਿੰਟ ਹੈ।"),
    facts,
    target: askLength
      ? { value: (x) => x.L!, needed: [{ L: 1 }], giveaway: [{ L: 1 }], name: T("the length of the train", "रेलगाड़ी की लंबाई", "ਰੇਲਗੱਡੀ ਦੀ ਲੰਬਾਈ"), show: (n, lang) => UNIT.metres(n, lang) }
      : { value: (x) => Math.round(x.v! * 3.6 * 1e6) / 1e6, needed: [{ v: 1 }], giveaway: [{ v: 1 }], name: T("the speed of the train", "रेलगाड़ी की चाल", "ਰੇਲਗੱਡੀ ਦੀ ਚਾਲ"), show: (n, lang) => UNIT.kmh(n, lang) },
    valid: (x) => isWhole(x.v! * 3.6) && x.v! > man,
    world,
    worldShowsAnswer: true,
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- boats

export const boatTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const s = rng.int(1, 6);
  const b = rng.int(s + 3, 20);
  const down = b + s;
  const up = b - s;
  const T1 = rng.int(2, 6);
  const T2 = rng.int(2, 6);
  const facts: QuantFact[] = [
    F("down", { b: 1, s: 1 },
      T(`The boat covers ${down * T1} km downstream in ${T1} hours.`, `नाव धारा के अनुकूल ${down * T1} किमी की दूरी ${T1} घंटे में तय करती है।`, `ਕਿਸ਼ਤੀ ਵਹਾਅ ਦੇ ਨਾਲ ${down * T1} ਕਿ.ਮੀ. ਦੀ ਦੂਰੀ ${T1} ਘੰਟਿਆਂ ਵਿੱਚ ਤੈਅ ਕਰਦੀ ਹੈ।`),
      `b + s = ${down * T1} ÷ ${T1} = ${down}`, true),
    F("up", { b: 1, s: -1 },
      T(`The boat covers ${up * T2} km upstream in ${T2} hours.`, `नाव धारा के प्रतिकूल ${up * T2} किमी की दूरी ${T2} घंटे में तय करती है।`, `ਕਿਸ਼ਤੀ ਵਹਾਅ ਦੇ ਉਲਟ ${up * T2} ਕਿ.ਮੀ. ਦੀ ਦੂਰੀ ${T2} ਘੰਟਿਆਂ ਵਿੱਚ ਤੈਅ ਕਰਦੀ ਹੈ।`),
      `b − s = ${up * T2} ÷ ${T2} = ${up}`, true),
    F("still", { b: 1 },
      T(`The speed of the boat in still water is ${b} km/h.`, `शांत जल में नाव की चाल ${b} किमी/घंटा है।`, `ਖੜ੍ਹੇ ਪਾਣੀ ਵਿੱਚ ਕਿਸ਼ਤੀ ਦੀ ਚਾਲ ${b} ਕਿ.ਮੀ./ਘੰਟਾ ਹੈ।`),
      `b = ${b}`),
    F("stream", { s: 1 },
      T(`The speed of the stream is ${s} km/h.`, `धारा की चाल ${s} किमी/घंटा है।`, `ਵਹਾਅ ਦੀ ਚਾਲ ${s} ਕਿ.ਮੀ./ਘੰਟਾ ਹੈ।`),
      `s = ${s}`),
    F("gap", { s: 2 },
      T(`The downstream speed of the boat is ${2 * s} km/h more than its upstream speed.`, `नाव की धारा के अनुकूल चाल उसकी धारा के प्रतिकूल चाल से ${2 * s} किमी/घंटा अधिक है।`, `ਕਿਸ਼ਤੀ ਦੀ ਵਹਾਅ ਦੇ ਨਾਲ ਚਾਲ ਉਸ ਦੀ ਵਹਾਅ ਦੇ ਉਲਟ ਚਾਲ ਤੋਂ ${2 * s} ਕਿ.ਮੀ./ਘੰਟਾ ਵੱਧ ਹੈ।`),
      `(b + s) − (b − s) = ${2 * s}`, true),
  ];
  if (b % s === 0 && b / s >= 2 && b / s <= 8) {
    const k = b / s;
    facts.push(F("times", { b: 1, s: -k },
      T(`The speed of the boat in still water is ${k} times the speed of the stream.`, `शांत जल में नाव की चाल धारा की चाल की ${k} गुनी है।`, `ਖੜ੍ਹੇ ਪਾਣੀ ਵਿੱਚ ਕਿਸ਼ਤੀ ਦੀ ਚਾਲ ਵਹਾਅ ਦੀ ਚਾਲ ਤੋਂ ${k} ਗੁਣਾ ਹੈ।`),
      `b = ${k}s`));
  }
  const m = down / up;
  if (isWhole(m) && m >= 2 && m <= 5) {
    facts.push(F("upDown", { b: 1 - m, s: 1 + m },
      T(`The downstream speed of the boat is ${m} times its upstream speed.`, `नाव की धारा के अनुकूल चाल उसकी धारा के प्रतिकूल चाल की ${m} गुनी है।`, `ਕਿਸ਼ਤੀ ਦੀ ਵਹਾਅ ਦੇ ਨਾਲ ਚਾਲ ਉਸ ਦੀ ਵਹਾਅ ਦੇ ਉਲਟ ਚਾਲ ਤੋਂ ${m} ਗੁਣਾ ਹੈ।`),
      `b + s = ${m}(b − s)`));
  }
  const askStream = rng.chance(0.5);
  return {
    familyId: askStream ? "TSD-BOAT-STREAM" : "TSD-BOAT-STILL",
    vars: [V("b", "b", true, 1, 40), V("s", "s", true, 1, 20)],
    truth: { b, s },
    question: askStream
      ? T("What is the speed of the stream?", "धारा की चाल कितनी है?", "ਵਹਾਅ ਦੀ ਚਾਲ ਕਿੰਨੀ ਹੈ?")
      : T("What is the speed of the boat in still water?", "शांत जल में नाव की चाल कितनी है?", "ਖੜ੍ਹੇ ਪਾਣੀ ਵਿੱਚ ਕਿਸ਼ਤੀ ਦੀ ਚਾਲ ਕਿੰਨੀ ਹੈ?"),
    lead: T("Let the speed of the boat in still water be b km/h and the speed of the stream be s km/h.",
      "मान लीजिए शांत जल में नाव की चाल b किमी/घंटा और धारा की चाल s किमी/घंटा है।",
      "ਮੰਨ ਲਓ ਖੜ੍ਹੇ ਪਾਣੀ ਵਿੱਚ ਕਿਸ਼ਤੀ ਦੀ ਚਾਲ b ਕਿ.ਮੀ./ਘੰਟਾ ਅਤੇ ਵਹਾਅ ਦੀ ਚਾਲ s ਕਿ.ਮੀ./ਘੰਟਾ ਹੈ।"),
    facts,
    target: askStream
      ? { value: (x) => x.s!, needed: [{ s: 1 }], giveaway: [{ s: 1 }], name: T("the speed of the stream", "धारा की चाल", "ਵਹਾਅ ਦੀ ਚਾਲ"), show: (n, lang) => UNIT.kmh(n, lang) }
      : { value: (x) => x.b!, needed: [{ b: 1 }], giveaway: [{ b: 1 }], name: T("the speed of the boat in still water", "शांत जल में नाव की चाल", "ਖੜ੍ਹੇ ਪਾਣੀ ਵਿੱਚ ਕਿਸ਼ਤੀ ਦੀ ਚਾਲ"), show: (n, lang) => UNIT.kmh(n, lang) },
    valid: (x) => x.b! > x.s!,
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- two people moving towards each other

export const meetingTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const [P, Q] = pickNames(rng, 2) as [Person, Person];
  const a = rng.int(3, 12) * 5;
  const b = rng.int(3, 12) * 5;
  if (a === b) return undefined;
  const h = rng.int(2, 5);
  const D = (a + b) * h;
  const d = Math.abs(a - b);
  const faster = a > b ? P : Q;
  const slower = a > b ? Q : P;
  const h2 = rng.int(2, 4);
  const facts: QuantFact[] = [
    F("meet", { a: 1, b: 1 },
      T(`They meet after ${h} hours.`, `वे ${h} घंटे बाद मिलते हैं।`, `ਉਹ ${h} ਘੰਟਿਆਂ ਬਾਅਦ ਮਿਲਦੇ ਹਨ।`),
      `${h}(a + b) = ${D}`),
    F("diff", a > b ? { a: 1, b: -1 } : { b: 1, a: -1 },
      T(`${faster.en} drives ${d} km/h faster than ${slower.en}.`, `${faster.hi} की चाल ${slower.hi} की चाल से ${d} किमी/घंटा अधिक है।`, `${faster.pa} ਦੀ ਚਾਲ ${slower.pa} ਦੀ ਚਾਲ ਤੋਂ ${d} ਕਿ.ਮੀ./ਘੰਟਾ ਵੱਧ ਹੈ।`),
      a > b ? `a − b = ${d}` : `b − a = ${d}`),
    F("aDist", { a: 1 },
      T(`${P.en} covers ${a * h2} km in ${h2} hours.`, `${P.hi} ${h2} घंटे में ${a * h2} किमी की दूरी तय ${genderWord(P, "करता", "करती")} है।`, `${P.pa} ${h2} ਘੰਟਿਆਂ ਵਿੱਚ ${a * h2} ਕਿ.ਮੀ. ਦੀ ਦੂਰੀ ਤੈਅ ${genderWord(P, "ਕਰਦਾ", "ਕਰਦੀ")} ਹੈ।`),
      `a = ${a * h2} ÷ ${h2} = ${a}`, true),
  ];
  const [p, q] = ratio(a, b);
  if (p <= 9 && q <= 9) {
    facts.push(F("ratio", { a: q, b: -p },
      T(`The ratio of the speeds of ${P.en} and ${Q.en} is ${p} : ${q}.`, `${P.hi} और ${Q.hi} की चालों का अनुपात ${p} : ${q} है।`, `${P.pa} ਅਤੇ ${Q.pa} ਦੀਆਂ ਚਾਲਾਂ ਦਾ ਅਨੁਪਾਤ ${p} : ${q} ਹੈ।`),
      `a : b = ${p} : ${q}`));
  }
  const c = rng.int(2, 4);
  const [pa, pb] = ratio(a, b);
  facts.push(F("sameTime", { a: pb, b: -pa },
    T(`In the time ${P.en} covers ${a * c} km, ${Q.en} covers ${b * c} km.`,
      `जितने समय में ${P.hi} ${a * c} किमी ${genderWord(P, "चलता", "चलती")} है, उतने समय में ${Q.hi} ${b * c} किमी ${genderWord(Q, "चलता", "चलती")} है।`,
      `ਜਿੰਨੇ ਸਮੇਂ ਵਿੱਚ ${P.pa} ${a * c} ਕਿ.ਮੀ. ${genderWord(P, "ਚੱਲਦਾ", "ਚੱਲਦੀ")} ਹੈ, ਉੰਨੇ ਸਮੇਂ ਵਿੱਚ ${Q.pa} ${b * c} ਕਿ.ਮੀ. ${genderWord(Q, "ਚੱਲਦਾ", "ਚੱਲਦੀ")} ਹੈ।`),
    `a : b = ${a * c} : ${b * c}`, true));
  return {
    familyId: "TSD-MEETING",
    vars: [V("a", "a", true, 5, 120), V("b", "b", true, 5, 120)],
    truth: { a, b },
    intro: T(`${P.en} and ${Q.en} start driving towards each other at the same time from two towns ${D} km apart.`,
      `${P.hi} और ${Q.hi} एक ही समय पर ${D} किमी दूर स्थित दो शहरों से एक-दूसरे की ओर गाड़ी चलाना शुरू करते हैं।`,
      `${P.pa} ਅਤੇ ${Q.pa} ਇੱਕੋ ਸਮੇਂ ${D} ਕਿ.ਮੀ. ਦੂਰ ਦੋ ਸ਼ਹਿਰਾਂ ਤੋਂ ਇੱਕ-ਦੂਜੇ ਵੱਲ ਗੱਡੀ ਚਲਾਉਣਾ ਸ਼ੁਰੂ ਕਰਦੇ ਹਨ।`),
    question: T(`What is the speed of ${Q.en}?`, `${Q.hi} की चाल कितनी है?`, `${Q.pa} ਦੀ ਚਾਲ ਕਿੰਨੀ ਹੈ?`),
    lead: T(`Let the speeds of ${P.en} and ${Q.en} be a km/h and b km/h.`, `मान लीजिए ${P.hi} और ${Q.hi} की चालें क्रमशः a किमी/घंटा और b किमी/घंटा हैं।`, `ਮੰਨ ਲਓ ${P.pa} ਅਤੇ ${Q.pa} ਦੀਆਂ ਚਾਲਾਂ ਕ੍ਰਮਵਾਰ a ਕਿ.ਮੀ./ਘੰਟਾ ਅਤੇ b ਕਿ.ਮੀ./ਘੰਟਾ ਹਨ।`),
    facts,
    target: { value: (x) => x.b!, needed: [{ b: 1 }], giveaway: [{ b: 1 }], name: T(`the speed of ${Q.en}`, `${Q.hi} की चाल`, `${Q.pa} ਦੀ ਚਾਲ`), show: (n, lang) => UNIT.kmh(n, lang) },
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- ages

function genderWord(person: Person, m: string, f: string): string { return person.g === "f" ? f : m; }

export const agesTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const [X, Y] = pickNames(rng, 2) as [Person, Person];
  const A = rng.int(6, 30);
  const d = rng.int(3, 26);
  const B = A + d;
  const facts: QuantFact[] = [];
  let minA = 1;
  const [p, q] = ratio(A, B);
  if (q <= 15) {
    facts.push(F("now", { A: q, B: -p },
      T(`The ratio of the present ages of ${X.en} and ${Y.en} is ${p} : ${q}.`, `${X.hi} और ${Y.hi} की वर्तमान आयु का अनुपात ${p} : ${q} है।`, `${X.pa} ਅਤੇ ${Y.pa} ਦੀ ਮੌਜੂਦਾ ਉਮਰ ਦਾ ਅਨੁਪਾਤ ${p} : ${q} ਹੈ।`),
      `A : B = ${p} : ${q}`));
  }
  facts.push(F("sum", { A: 1, B: 1 },
    T(`The sum of the present ages of ${X.en} and ${Y.en} is ${A + B} years.`, `${X.hi} और ${Y.hi} की वर्तमान आयु का योग ${A + B} वर्ष है।`, `${X.pa} ਅਤੇ ${Y.pa} ਦੀ ਮੌਜੂਦਾ ਉਮਰ ਦਾ ਜੋੜ ${A + B} ਸਾਲ ਹੈ।`),
    `A + B = ${A + B}`));
  facts.push(F("diff", { B: 1, A: -1 },
    T(`${Y.en} is ${d} years older than ${X.en}.`, `${Y.hi}, ${X.hi} से ${d} वर्ष ${genderWord(Y, "बड़ा", "बड़ी")} है।`, `${Y.pa}, ${X.pa} ਤੋਂ ${d} ਸਾਲ ${genderWord(Y, "ਵੱਡਾ", "ਵੱਡੀ")} ਹੈ।`),
    `B − A = ${d}`));
  const k = rng.int(2, 10);
  const [p2, q2] = ratio(A + k, B + k);
  if (q2 <= 15) {
    facts.push(F("after", { A: q2, B: -p2 },
      T(`After ${k} years, the ratio of the ages of ${X.en} and ${Y.en} will be ${p2} : ${q2}.`, `${k} वर्ष बाद ${X.hi} और ${Y.hi} की आयु का अनुपात ${p2} : ${q2} हो जाएगा।`, `${k} ਸਾਲ ਬਾਅਦ ${X.pa} ਅਤੇ ${Y.pa} ਦੀ ਉਮਰ ਦਾ ਅਨੁਪਾਤ ${p2} : ${q2} ਹੋ ਜਾਵੇਗਾ।`),
      `(A + ${k}) : (B + ${k}) = ${p2} : ${q2}`));
  }
  const j = rng.int(1, Math.min(8, A - 2));
  const [p3, q3] = ratio(A - j, B - j);
  if (j >= 1 && q3 <= 15 && p3 !== p2) {
    minA = Math.max(minA, j + 1);
    facts.push(F("ago", { A: q3, B: -p3 },
      T(`${j} years ago, the ratio of the ages of ${X.en} and ${Y.en} was ${p3} : ${q3}.`, `${j} वर्ष पहले ${X.hi} और ${Y.hi} की आयु का अनुपात ${p3} : ${q3} था।`, `${j} ਸਾਲ ਪਹਿਲਾਂ ${X.pa} ਅਤੇ ${Y.pa} ਦੀ ਉਮਰ ਦਾ ਅਨੁਪਾਤ ${p3} : ${q3} ਸੀ।`),
      `(A − ${j}) : (B − ${j}) = ${p3} : ${q3}`));
  }
  for (let back = 1; back < A - 1; back += 1) {
    const m = (B - back) / (A - back);
    if (isWhole(m) && m >= 2 && m <= 5) {
      minA = Math.max(minA, back + 1);
      facts.push(F("times", { B: 1, A: -m },
        T(`${back} years ago, ${Y.en} was ${m} times as old as ${X.en}.`, `${back} वर्ष पहले ${Y.hi} की आयु ${X.hi} की आयु की ${m} गुनी थी।`, `${back} ਸਾਲ ਪਹਿਲਾਂ ${Y.pa} ਦੀ ਉਮਰ ${X.pa} ਦੀ ਉਮਰ ਤੋਂ ${m} ਗੁਣਾ ਸੀ।`),
        `B − ${back} = ${m}(A − ${back})`));
      break;
    }
  }
  const askX = rng.chance(0.5);
  const who = askX ? X : Y;
  return {
    familyId: "AGES-TWO-PEOPLE",
    vars: [V("A", "A", true, 1, 90), V("B", "B", true, 1, 99)],
    truth: { A, B },
    question: T(`What is the present age of ${who.en}?`, `${who.hi} की वर्तमान आयु कितनी है?`, `${who.pa} ਦੀ ਮੌਜੂਦਾ ਉਮਰ ਕਿੰਨੀ ਹੈ?`),
    lead: T(`Let the present ages of ${X.en} and ${Y.en} be A years and B years.`, `मान लीजिए ${X.hi} और ${Y.hi} की वर्तमान आयु क्रमशः A वर्ष और B वर्ष है।`, `ਮੰਨ ਲਓ ${X.pa} ਅਤੇ ${Y.pa} ਦੀ ਮੌਜੂਦਾ ਉਮਰ ਕ੍ਰਮਵਾਰ A ਸਾਲ ਅਤੇ B ਸਾਲ ਹੈ।`),
    facts,
    target: {
      value: (x) => (askX ? x.A! : x.B!),
      needed: [askX ? { A: 1 } : { B: 1 }],
      giveaway: [askX ? { A: 1 } : { B: 1 }],
      name: T(`the present age of ${who.en}`, `${who.hi} की वर्तमान आयु`, `${who.pa} ਦੀ ਮੌਜੂਦਾ ਉਮਰ`),
      show: (n, lang) => UNIT.years(n, lang),
    },
    valid: (x) => x.B! > x.A! && x.A! >= minA,
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- averages

interface AvgKind {
  readonly id: string;
  readonly min: number;
  readonly max: number;
  readonly unit: (n: number, lang: Lang) => string;
  readonly avg: (names: string, value: string, lang: Lang) => string;
  readonly more: (a: Person, b: Person, d: number, lang: Lang) => string;
  readonly direct: (a: Person, value: number, lang: Lang) => string;
  readonly name: (a: Person, lang: Lang) => string;
  readonly lead: (names: string, lang: Lang) => string;
}

const WEIGHT: AvgKind = {
  id: "WEIGHT",
  min: 35,
  max: 95,
  unit: UNIT.kg,
  avg: (names, value, lang) => (lang === "en" ? `The average weight of ${names} is ${value} kg.` : lang === "hi" ? `${names} का औसत भार ${value} किग्रा है।` : `${names} ਦਾ ਔਸਤ ਭਾਰ ${value} ਕਿ.ਗ੍ਰਾ. ਹੈ।`),
  more: (a, b, d, lang) => (lang === "en" ? `${a.en} is ${d} kg heavier than ${b.en}.` : lang === "hi" ? `${a.hi} का भार ${b.hi} से ${d} किग्रा अधिक है।` : `${a.pa} ਦਾ ਭਾਰ ${b.pa} ਤੋਂ ${d} ਕਿ.ਗ੍ਰਾ. ਵੱਧ ਹੈ।`),
  direct: (a, value, lang) => (lang === "en" ? `${a.en} weighs ${value} kg.` : lang === "hi" ? `${a.hi} का भार ${value} किग्रा है।` : `${a.pa} ਦਾ ਭਾਰ ${value} ਕਿ.ਗ੍ਰਾ. ਹੈ।`),
  name: (a, lang) => (lang === "en" ? `the weight of ${a.en}` : lang === "hi" ? `${a.hi} का भार` : `${a.pa} ਦਾ ਭਾਰ`),
  lead: (names, lang) => (lang === "en" ? `Let the weights of ${names} be x, y and z kg.` : lang === "hi" ? `मान लीजिए ${names} के भार क्रमशः x, y और z किग्रा हैं।` : `ਮੰਨ ਲਓ ${names} ਦੇ ਭਾਰ ਕ੍ਰਮਵਾਰ x, y ਅਤੇ z ਕਿ.ਗ੍ਰਾ. ਹਨ।`),
};

const MARKS: AvgKind = {
  id: "MARKS",
  min: 30,
  max: 100,
  unit: (n) => num(n),
  avg: (names, value, lang) => (lang === "en" ? `The average marks of ${names} in the test are ${value}.` : lang === "hi" ? `परीक्षा में ${names} के औसत अंक ${value} हैं।` : `ਪ੍ਰੀਖਿਆ ਵਿੱਚ ${names} ਦੇ ਔਸਤ ਅੰਕ ${value} ਹਨ।`),
  more: (a, b, d, lang) => (lang === "en" ? `${a.en} scored ${d} marks more than ${b.en}.` : lang === "hi" ? `${a.hi} ने ${b.hi} से ${d} अंक अधिक प्राप्त किए।` : `${a.pa} ਨੇ ${b.pa} ਤੋਂ ${d} ਅੰਕ ਵੱਧ ਪ੍ਰਾਪਤ ਕੀਤੇ।`),
  direct: (a, value, lang) => (lang === "en" ? `${a.en} scored ${value} marks.` : lang === "hi" ? `${a.hi} ने ${value} अंक प्राप्त किए।` : `${a.pa} ਨੇ ${value} ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ।`),
  name: (a, lang) => (lang === "en" ? `the score of ${a.en}` : lang === "hi" ? `${a.hi} का प्राप्तांक` : `${a.pa} ਦਾ ਸਕੋਰ`),
  lead: (names, lang) => (lang === "en" ? `Let the marks of ${names} be x, y and z.` : lang === "hi" ? `मान लीजिए ${names} के अंक क्रमशः x, y और z हैं।` : `ਮੰਨ ਲਓ ${names} ਦੇ ਅੰਕ ਕ੍ਰਮਵਾਰ x, y ਅਤੇ z ਹਨ।`),
};

export const averageTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const kind = rng.chance(0.5) ? WEIGHT : MARKS;
  const people = pickNames(rng, 3) as [Person, Person, Person];
  const keys = ["x", "y", "z"] as const;
  const vals = keys.map(() => rng.int(kind.min + 5, kind.max - 5));
  if (new Set(vals).size < 3) return undefined;
  const truth = { x: vals[0]!, y: vals[1]!, z: vals[2]! };
  const join = (list: Person[], lang: Lang) => (list.length === 2 ? `${list[0]![lang]} ${lang === "en" ? "and" : lang === "hi" ? "और" : "ਅਤੇ"} ${list[1]![lang]}` : `${list[0]![lang]}, ${list[1]![lang]} ${lang === "en" ? "and" : lang === "hi" ? "और" : "ਅਤੇ"} ${list[2]![lang]}`);
  const facts: QuantFact[] = [];
  const sum3 = vals[0]! + vals[1]! + vals[2]!;
  const tri3 = (fn: (lang: Lang) => string) => T(fn("en"), fn("hi"), fn("pa"));
  if (sum3 % 3 === 0 || (sum3 * 2) % 3 === 0) {
    const avg = num(sum3 / 3);
    facts.push(F("avg3", { x: 1, y: 1, z: 1 }, tri3((lang) => kind.avg(join(people, lang), avg, lang)), `x + y + z = 3 × ${avg} = ${sum3}`));
  }
  const pairs: [number, number][] = [[0, 1], [1, 2], [0, 2]];
  for (const [i, j] of pairs) {
    const sum = vals[i]! + vals[j]!;
    const avg = num(sum / 2);
    facts.push(F(`avg${i}${j}`, { [keys[i]!]: 1, [keys[j]!]: 1 }, tri3((lang) => kind.avg(join([people[i]!, people[j]!], lang), avg, lang)), `${keys[i]} + ${keys[j]} = 2 × ${avg} = ${sum}`));
  }
  const [hi, lo] = vals[2]! > vals[1]! ? [2, 1] : [1, 2];
  facts.push(F("more", { [keys[hi]!]: 1, [keys[lo]!]: -1 }, tri3((lang) => kind.more(people[hi]!, people[lo]!, Math.abs(vals[2]! - vals[1]!), lang)), `${keys[hi]} − ${keys[lo]} = ${Math.abs(vals[2]! - vals[1]!)}`));
  facts.push(F("direct", { x: 1 }, tri3((lang) => kind.direct(people[0]!, vals[0]!, lang)), `x = ${vals[0]}`));
  const target = people[2]!;
  return {
    familyId: `AVERAGE-${kind.id}`,
    vars: keys.map((key) => V(key, key, false, kind.min - 10, kind.max)),
    truth,
    question: T(
      kind === WEIGHT ? `What is the weight of ${target.en}?` : `How many marks did ${target.en} score?`,
      kind === WEIGHT ? `${target.hi} का भार कितना है?` : `${target.hi} ने कितने अंक प्राप्त किए?`,
      kind === WEIGHT ? `${target.pa} ਦਾ ਭਾਰ ਕਿੰਨਾ ਹੈ?` : `${target.pa} ਨੇ ਕਿੰਨੇ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ?`),
    lead: tri3((lang) => kind.lead(join(people, lang), lang)),
    facts,
    target: { value: (x) => x.z!, needed: [{ z: 1 }], giveaway: [{ z: 1 }], name: tri3((lang) => kind.name(target, lang)), show: (n, lang) => kind.unit(n, lang) },
    valid: (x) => keys.every((key) => isWhole(x[key]! * 2)),
  } satisfies QuantScenario;
};
