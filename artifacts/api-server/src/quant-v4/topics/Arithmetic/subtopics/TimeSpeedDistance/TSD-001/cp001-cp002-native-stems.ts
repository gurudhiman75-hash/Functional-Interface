/**
 * Hindi / Punjabi stems and options for the CP-001/CP-002 Studio rows.
 *
 * The English stem is read as (vehicle, ordered quantities, question kind) and rebuilt from
 * language templates, so the quantities and their order always match the English row. Sentences
 * state facts as noun phrases ("X की गति ... है") instead of verbs that would agree with the
 * vehicle's gender, so one wording is correct for every object in the pool. Units stay as
 * symbols; unit words (hours, minutes, seconds, metres, days) are written in the target script.
 */
export type NativeLang = "hi" | "pa";
type Pair = { hi: string; pa: string };
const P = (hi: string, pa: string): Pair => ({ hi, pa });

const ACTORS: ReadonlyArray<readonly [string, Pair]> = ([
  ["utility vehicle", P("सेवा वाहन", "ਸੇਵਾ ਵਾਹਨ")], ["route-survey vehicle", P("मार्ग-सर्वेक्षण वाहन", "ਰਸਤਾ-ਸਰਵੇਖਣ ਵਾਹਨ")],
  ["parcel network", P("पार्सल सेवा", "ਪਾਰਸਲ ਸੇਵਾ")], ["field-mapping unit", P("क्षेत्र-मानचित्रण दल", "ਖੇਤਰ-ਨਕਸ਼ਾ ਟੋਲੀ")],
  ["logistics route", P("माल-परिवहन मार्ग", "ਮਾਲ-ਢੁਆਈ ਰਸਤਾ")], ["commuter cyclist", P("दैनिक साइकिल सवार", "ਰੋਜ਼ਾਨਾ ਸਾਈਕਲ ਸਵਾਰ")],
  ["delivery cyclist", P("डाक बाँटने वाला साइकिल सवार", "ਡਾਕ ਵੰਡਣ ਵਾਲਾ ਸਾਈਕਲ ਸਵਾਰ")], ["road cyclist", P("सड़क का साइकिल सवार", "ਸੜਕ ਦਾ ਸਾਈਕਲ ਸਵਾਰ")],
  ["student runner", P("छात्र धावक", "ਵਿਦਿਆਰਥੀ ਦੌੜਾਕ")], ["trainee runner", P("प्रशिक्षु धावक", "ਸਿਖਿਆਰਥੀ ਦੌੜਾਕ")],
  ["distance runner", P("लंबी दूरी का धावक", "ਲੰਮੀ ਦੂਰੀ ਦਾ ਦੌੜਾਕ")], ["club runner", P("क्लब का धावक", "ਕਲੱਬ ਦਾ ਦੌੜਾਕ")],
  ["training session", P("प्रशिक्षण सत्र", "ਸਿਖਲਾਈ ਸੈਸ਼ਨ")], ["training log", P("प्रशिक्षण-पुस्तिका", "ਸਿਖਲਾਈ-ਕਾਪੀ")],
  ["courier van", P("कूरियर वैन", "ਕੋਰੀਅਰ ਵੈਨ")], ["delivery van", P("माल पहुँचाने वाली वैन", "ਮਾਲ ਪਹੁੰਚਾਉਣ ਵਾਲੀ ਵੈਨ")],
  ["delivery vehicle", P("माल पहुँचाने वाला वाहन", "ਮਾਲ ਪਹੁੰਚਾਉਣ ਵਾਲਾ ਵਾਹਨ")], ["parcel van", P("पार्सल वैन", "ਪਾਰਸਲ ਵੈਨ")],
  ["school van", P("स्कूल वैन", "ਸਕੂਲ ਵੈਨ")], ["company van", P("कंपनी की वैन", "ਕੰਪਨੀ ਦੀ ਵੈਨ")],
  ["staff bus", P("कर्मचारी बस", "ਮੁਲਾਜ਼ਮ ਬੱਸ")], ["shuttle bus", P("शटल बस", "ਸ਼ਟਲ ਬੱਸ")], ["airport shuttle", P("हवाई अड्डे की शटल बस", "ਹਵਾਈ ਅੱਡੇ ਦੀ ਸ਼ਟਲ ਬੱਸ")],
  ["rural bus", P("ग्रामीण बस", "ਪੇਂਡੂ ਬੱਸ")], ["express coach", P("एक्सप्रेस बस", "ਐਕਸਪ੍ਰੈਸ ਬੱਸ")], ["tourist coach", P("पर्यटक बस", "ਸੈਲਾਨੀ ਬੱਸ")],
  ["service vehicle", P("सेवा वाहन", "ਸੇਵਾ ਵਾਹਨ")], ["survey vehicle", P("सर्वेक्षण वाहन", "ਸਰਵੇਖਣ ਵਾਹਨ")], ["test vehicle", P("परीक्षण वाहन", "ਪਰਖ ਵਾਹਨ")],
  ["inspection vehicle", P("निरीक्षण वाहन", "ਨਿਰੀਖਣ ਵਾਹਨ")], ["inspection unit", P("निरीक्षण दल", "ਨਿਰੀਖਣ ਟੋਲੀ")],
  ["maintenance vehicle", P("रखरखाव वाहन", "ਸਾਂਭ-ਸੰਭਾਲ ਵਾਹਨ")], ["maintenance unit", P("रखरखाव दल", "ਸਾਂਭ-ਸੰਭਾਲ ਟੋਲੀ")],
  ["transport vehicle", P("परिवहन वाहन", "ਢੋਆ-ਢੁਆਈ ਵਾਹਨ")], ["highway patrol unit", P("राजमार्ग गश्ती दल", "ਹਾਈਵੇ ਗਸ਼ਤੀ ਟੋਲੀ")],
  ["multi-stage journey", P("कई चरणों वाली यात्रा", "ਕਈ ਪੜਾਵਾਂ ਵਾਲਾ ਸਫ਼ਰ")], ["scheduled trip", P("निर्धारित यात्रा", "ਨਿਰਧਾਰਤ ਸਫ਼ਰ")],
  ["mobile platform", P("चलित मंच", "ਚੱਲਦਾ ਮੰਚ")], ["motorcycle", P("मोटरसाइकिल", "ਮੋਟਰਸਾਈਕਲ")], ["minibus", P("मिनी बस", "ਮਿੰਨੀ ਬੱਸ")],
  ["technician", P("तकनीशियन", "ਤਕਨੀਸ਼ੀਅਨ")], ["athlete", P("खिलाड़ी", "ਖਿਡਾਰੀ")], ["trainee", P("प्रशिक्षु", "ਸਿਖਿਆਰਥੀ")],
  ["jeep", P("जीप", "ਜੀਪ")], ["taxi", P("टैक्सी", "ਟੈਕਸੀ")], ["train", P("रेलगाड़ी", "ਰੇਲਗੱਡੀ")], ["car", P("कार", "ਕਾਰ")], ["bus", P("बस", "ਬੱਸ")],
] as Array<readonly [string, Pair]>).sort((a, b) => b[0].length - a[0].length);
const ACTOR_RE = new RegExp(`\\b(${ACTORS.map(([e]) => e.replace(/ /gu, "\\s+")).join("|")})\\b`, "u");

const actorOf = (english: string, lang: NativeLang): string => {
  const key = english.toLowerCase().replace(/\s+/gu, " ").trim();
  const hit = ACTORS.find(([e]) => e === key);
  if (!hit) throw new Error(`CP-001/002 native stems: no ${lang} noun for "${english}"`);
  // every use is followed by a postposition (की / द्वारा / ਦੀ / ਵੱਲੋਂ), so masculine phrases take the oblique form
  const w = hit[1][lang];
  return lang === "hi" ? w.replace(/ का /gu, " के ").replace(/ वाला /gu, " वाले ") : w.replace(/ ਦਾ /gu, " ਦੇ ").replace(/ ਵਾਲਾ /gu, " ਵਾਲੇ ");
};

const UNIT_WORDS: Record<string, Pair> = {
  hour: P("घंटा", "ਘੰਟਾ"), hours: P("घंटे", "ਘੰਟੇ"), minute: P("मिनट", "ਮਿੰਟ"), minutes: P("मिनट", "ਮਿੰਟ"),
  second: P("सेकंड", "ਸਕਿੰਟ"), seconds: P("सेकंड", "ਸਕਿੰਟ"), days: P("दिन", "ਦਿਨ"), day: P("दिन", "ਦਿਨ"),
  metres: P("मीटर", "ਮੀਟਰ"), kilometre: P("किलोमीटर", "ਕਿਲੋਮੀਟਰ"),
};
export function nativeUnits(text: string, lang: NativeLang): string {
  return text
    .replace(/\b(hours?|minutes?|seconds?|days?|metres)\b/gu, (w) => UNIT_WORDS[w]![lang])
    .replace(/\s+per\s+(?:km|kilometre)\b/gu, lang === "hi" ? " प्रति किलोमीटर" : " ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ");
}


const T = String.raw;
export type Q = { raw: string; kind: "dist" | "time" | "speed" | "ratio" | "clock" };
export const classify = (raw: string): Q["kind"] =>
  /:\d\d (?:AM|PM)/u.test(raw) ? "clock" : /\d:\d/u.test(raw) ? "ratio" : /(?:km\/h|m\/s|m\/min|km\/min)$/u.test(raw) ? "speed"
    : /(?:hours?|minutes?|seconds?|days?)/u.test(raw) ? "time" : "dist";
const TOKEN = /\d{1,2}:\d{2} (?:AM|PM)(?: next day)?|\d+:\d+|\d+(?:\.\d+)?(?: \d+\/\d+)?(?: (?:hours?|minutes?|seconds?|days?|metres|kilometres?|km\/min|km\/h|m\/s|m\/min|km|mm|cm|m)(?: per (?:km|kilometre))?(?: \d+ (?:minutes?|seconds?))?)?/gu;

export function parse(stem: string): { actor: string | null; q: Q[] } {
  const m = ACTOR_RE.exec(stem);
  const rest = stem.replace(/Plan [AB]/gu, "Plan").replace(ACTOR_RE, " ");
  const q = (rest.match(TOKEN) ?? []).map((s) => s.trim()).filter((s) => s.length > 0).map((raw) => ({ raw, kind: classify(raw) }));
  return { actor: m ? m[1]!.replace(/\s+/gu, " ") : null, q };
}

const sh = (lang: NativeLang, hi: string, pa: string) => (lang === "hi" ? hi : pa);
type Ctx = { lang: NativeLang; en: string; a: string; q: Q[] };
const val = (c: Ctx, i: number) => nativeUnits(c.q[i]!.raw, c.lang);
const ofKind = (c: Ctx, kind: Q["kind"]) => c.q.filter((x) => x.kind === kind).map((x) => nativeUnits(x.raw, c.lang));
const need = <T,>(v: T | undefined, what: string): T => { if (v === undefined || v === "") throw new Error(`CP-001/002 native stem: missing ${what}`); return v; };
const target = (en: string, lang: NativeLang) => {
  const m = /\b(?:in|into) (km\/h|m\/s|m\/min|km|cm|m|metres|hours|minutes|seconds|days)\b/u.exec(en.replace(/\?$/u, ""));
  return m ? nativeUnits(m[1]!, lang) : "";
};
const paceWords = (raw: string) => raw.replace(/ per (?:km|kilometre)$/u, "");

function build(ql: string, c: Ctx): string {
  const { lang: L, en } = c;
  const A = c.a;
  const journeyNoun = /multi-stage journey|scheduled trip|logistics route/u.test(en);
  const TRIP = journeyNoun ? A : L === "hi" ? `${A} की यात्रा` : `${A} ਦੇ ਸਫ਼ਰ`;
  const clocks = c.q.filter((x) => x.kind === "clock").map((x) => x.raw);
  const nd = (raw: string, l: NativeLang) => raw.replace(/ next day$/u, "").replace(/ (AM|PM)$/u, " $1") + (/next day$/u.test(raw) ? (l === "hi" ? " (अगले दिन)" : " (ਅਗਲੇ ਦਿਨ)") : "");
  switch (ql) {
    case "TSD-QL-001": return sh(L, `${A} की गति ${ofKind(c, "speed")[0]} है। ${ofKind(c, "time")[0]} में तय की गई दूरी मीटर में ज्ञात कीजिए।`, `${A} ਦੀ ਰਫ਼ਤਾਰ ${ofKind(c, "speed")[0]} ਹੈ। ${ofKind(c, "time")[0]} ਵਿੱਚ ਤੈਅ ਕੀਤੀ ਦੂਰੀ ਮੀਟਰ ਵਿੱਚ ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-002": return sh(L, `${A} द्वारा ${ofKind(c, "time")[0]} में ${ofKind(c, "dist")[0]} की दूरी तय की जाती है। उसकी औसत गति m/s में ज्ञात कीजिए।`, `${A} ਵੱਲੋਂ ${ofKind(c, "time")[0]} ਵਿੱਚ ${ofKind(c, "dist")[0]} ਦੂਰੀ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਇਸਦੀ ਔਸਤ ਰਫ਼ਤਾਰ m/s ਵਿੱਚ ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-003": return sh(L, `${A} द्वारा ${ofKind(c, "speed")[0]} की गति से ${ofKind(c, "dist")[0]} की दूरी तय की जाती है। यात्रा का समय सेकंड में ज्ञात कीजिए।`, `${A} ਵੱਲੋਂ ${ofKind(c, "speed")[0]} ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ ${ofKind(c, "dist")[0]} ਦੂਰੀ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਸਫ਼ਰ ਦਾ ਸਮਾਂ ਸਕਿੰਟਾਂ ਵਿੱਚ ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-004": case "TSD-QL-005": case "TSD-QL-006":
      if (/Which option/u.test(en)) return sh(L, `${val(c, 0)} को m/s, km/h और m/min में सही रूप से दर्शाने वाला विकल्प चुनिए।`, `${val(c, 0)} ਨੂੰ m/s, km/h ਅਤੇ m/min ਵਿੱਚ ਸਹੀ ਢੰਗ ਨਾਲ ਦਰਸਾਉਣ ਵਾਲਾ ਵਿਕਲਪ ਚੁਣੋ।`);
      return sh(L, `${val(c, 0)} को ${target(en, "hi")} में बदलिए।`, `${val(c, 0)} ਨੂੰ ${target(en, "pa")} ਵਿੱਚ ਬਦਲੋ।`);
    case "TSD-QL-007": return sh(L, `${A} द्वारा ${val(c, 1)} में ${val(c, 0)} की दूरी तय की जाती है। उसकी गति ${target(en, "hi")} में ज्ञात कीजिए।`, `${A} ਵੱਲੋਂ ${val(c, 1)} ਵਿੱਚ ${val(c, 0)} ਦੂਰੀ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਇਸਦੀ ਰਫ਼ਤਾਰ ${target(en, "pa")} ਵਿੱਚ ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-009": {
      const dur = ofKind(c, "time")[0]; const arr = need(clocks[0], "arrival");
      return sh(L, `${TRIP} की अवधि ${dur} है और यात्रा ${nd(arr, "hi")} पर समाप्त होती है। यात्रा किस समय आरंभ हुई थी?`, `${TRIP} ਦੀ ਮਿਆਦ ${dur} ਹੈ ਅਤੇ ਸਫ਼ਰ ${nd(arr, "pa")} ਉੱਤੇ ਮੁੱਕਦਾ ਹੈ। ਸਫ਼ਰ ਕਿੰਨੇ ਵਜੇ ਸ਼ੁਰੂ ਹੋਇਆ ਸੀ?`);
    }
    case "TSD-QL-010": {
      const s = need(clocks[0], "start"); const e = need(clocks[1], "end");
      return sh(L, `${TRIP} ${nd(s, "hi")} पर आरंभ होती है और ${nd(e, "hi")} पर समाप्त होती है। यात्रा की अवधि ज्ञात कीजिए।`, `${journeyNoun ? A : `${A} ਦਾ ਸਫ਼ਰ`} ${nd(s, "pa")} ਉੱਤੇ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਅਤੇ ${nd(e, "pa")} ਉੱਤੇ ਮੁੱਕਦਾ ਹੈ। ਸਫ਼ਰ ਦੀ ਮਿਆਦ ਪਤਾ ਕਰੋ।`);
    }
    case "TSD-QL-011": return sh(L, `दो वाहन A और B समान समय तक क्रमशः ${val(c, 0)} और ${val(c, 1)} की गति से चलते हैं। A और B द्वारा तय की गई दूरियों का अनुपात A : B ज्ञात कीजिए।`, `ਦੋ ਵਾਹਨ A ਅਤੇ B ਇੱਕੋ ਸਮੇਂ ਤੱਕ ਕ੍ਰਮਵਾਰ ${val(c, 0)} ਅਤੇ ${val(c, 1)} ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ ਚੱਲਦੇ ਹਨ। A ਅਤੇ B ਵੱਲੋਂ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ A : B ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-012": return sh(L, `दो वाहन A और B समान दूरी तय करते हैं। उनकी गतियाँ क्रमशः ${val(c, 0)} और ${val(c, 1)} हैं। उनके लगे समयों का अनुपात A : B ज्ञात कीजिए।`, `ਦੋ ਵਾਹਨ A ਅਤੇ B ਇੱਕੋ ਦੂਰੀ ਤੈਅ ਕਰਦੇ ਹਨ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਰਫ਼ਤਾਰਾਂ ਕ੍ਰਮਵਾਰ ${val(c, 0)} ਅਤੇ ${val(c, 1)} ਹਨ। ਉਨ੍ਹਾਂ ਦੇ ਲੱਗੇ ਸਮਿਆਂ ਦਾ ਅਨੁਪਾਤ A : B ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-013": return sh(L, `दो वाहन A और B समान समय तक चलकर क्रमशः ${val(c, 0)} और ${val(c, 1)} की दूरी तय करते हैं। उनकी गतियों का अनुपात A : B ज्ञात कीजिए।`, `ਦੋ ਵਾਹਨ A ਅਤੇ B ਇੱਕੋ ਸਮੇਂ ਤੱਕ ਚੱਲ ਕੇ ਕ੍ਰਮਵਾਰ ${val(c, 0)} ਅਤੇ ${val(c, 1)} ਦੂਰੀ ਤੈਅ ਕਰਦੇ ਹਨ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਰਫ਼ਤਾਰਾਂ ਦਾ ਅਨੁਪਾਤ A : B ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-014": return sh(L, `दो वाहनों A और B की गतियों का अनुपात ${val(c, 0)} तथा यात्रा-समयों का अनुपात ${val(c, 1)} है। उनके द्वारा तय की गई दूरियों का अनुपात A : B ज्ञात कीजिए।`, `ਦੋ ਵਾਹਨਾਂ A ਅਤੇ B ਦੀਆਂ ਰਫ਼ਤਾਰਾਂ ਦਾ ਅਨੁਪਾਤ ${val(c, 0)} ਅਤੇ ਸਫ਼ਰ-ਸਮਿਆਂ ਦਾ ਅਨੁਪਾਤ ${val(c, 1)} ਹੈ। ਉਨ੍ਹਾਂ ਵੱਲੋਂ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ A : B ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-015": return sh(L, `दो यात्राओं A और B में तय की गई दूरियों का अनुपात ${val(c, 0)} तथा लगे समयों का अनुपात ${val(c, 1)} है। उनकी गतियों का अनुपात A : B ज्ञात कीजिए।`, `ਦੋ ਸਫ਼ਰਾਂ A ਅਤੇ B ਵਿੱਚ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ ${val(c, 0)} ਅਤੇ ਲੱਗੇ ਸਮਿਆਂ ਦਾ ਅਨੁਪਾਤ ${val(c, 1)} ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਰਫ਼ਤਾਰਾਂ ਦਾ ਅਨੁਪਾਤ A : B ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-016": return sh(L, `दो यात्राओं A और B में तय की गई दूरियों का अनुपात ${val(c, 0)} तथा गतियों का अनुपात ${val(c, 1)} है। उनके लगे समयों का अनुपात A : B ज्ञात कीजिए।`, `ਦੋ ਸਫ਼ਰਾਂ A ਅਤੇ B ਵਿੱਚ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ ${val(c, 0)} ਅਤੇ ਰਫ਼ਤਾਰਾਂ ਦਾ ਅਨੁਪਾਤ ${val(c, 1)} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਲੱਗੇ ਸਮਿਆਂ ਦਾ ਅਨੁਪਾਤ A : B ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-017": {
      const D = need(ofKind(c, "dist")[0], "distance"); const [T, T2] = [need(ofKind(c, "time")[0], "time"), need(ofKind(c, "time")[1], "time 2")]; const S = ofKind(c, "speed")[0];
      return S
        ? sh(L, `${A} द्वारा ${T} में ${D} की दूरी तय की जाती है। दूसरी यात्रा में गति ${S} है और समय ${T2} है। दूसरी यात्रा में तय की गई दूरी ज्ञात कीजिए।`, `${A} ਵੱਲੋਂ ${T} ਵਿੱਚ ${D} ਦੂਰੀ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਦੂਜੇ ਸਫ਼ਰ ਵਿੱਚ ਰਫ਼ਤਾਰ ${S} ਹੈ ਅਤੇ ਸਮਾਂ ${T2} ਹੈ। ਦੂਜੇ ਸਫ਼ਰ ਵਿੱਚ ਤੈਅ ਕੀਤੀ ਦੂਰੀ ਪਤਾ ਕਰੋ।`)
        : sh(L, `${A} द्वारा ${T} में ${D} की दूरी तय की जाती है। उसी गति से ${T2} में कितनी दूरी तय की जाएगी?`, `${A} ਵੱਲੋਂ ${T} ਵਿੱਚ ${D} ਦੂਰੀ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਉਸੇ ਰਫ਼ਤਾਰ ਨਾਲ ${T2} ਵਿੱਚ ਕਿੰਨੀ ਦੂਰੀ ਤੈਅ ਕੀਤੀ ਜਾਵੇਗੀ?`);
    }
    case "TSD-QL-018": {
      const [D, D2] = [need(ofKind(c, "dist")[0], "distance"), ofKind(c, "dist")[1]]; const T = need(ofKind(c, "time")[0], "time"); const S = ofKind(c, "speed")[0];
      const hiTail = S ? (D2 ? `${D2} की दूरी ${S} की गति से तय करने में कितना समय लगेगा?` : `उतनी ही दूरी ${S} की गति से तय करने में कितना समय लगेगा?`) : `उसी गति से ${need(D2, "distance 2")} की दूरी तय करने में कितना समय लगेगा?`;
      const paTail = S ? (D2 ? `${D2} ਦੂਰੀ ${S} ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ ਤੈਅ ਕਰਨ ਵਿੱਚ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗੇਗਾ?` : `ਓਨੀ ਹੀ ਦੂਰੀ ${S} ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ ਤੈਅ ਕਰਨ ਵਿੱਚ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗੇਗਾ?`) : `ਉਸੇ ਰਫ਼ਤਾਰ ਨਾਲ ${need(D2, "distance 2")} ਦੂਰੀ ਤੈਅ ਕਰਨ ਵਿੱਚ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗੇਗਾ?`;
      return sh(L, `${A} द्वारा ${T} में ${D} की दूरी तय की जाती है। ${hiTail}`, `${A} ਵੱਲੋਂ ${T} ਵਿੱਚ ${D} ਦੂਰੀ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ${paTail}`);
    }
    case "TSD-QL-019": {
      const S = ofKind(c, "speed")[0]; const D = ofKind(c, "dist")[0]; const [T1, T2] = [need(ofKind(c, "time")[0], "time"), need(ofKind(c, "time")[1], "time 2")];
      return S
        ? sh(L, `${A} ${S} की गति से चले तो यात्रा ${T1} में पूरी होती है। वही यात्रा ${T2} में पूरी करने के लिए आवश्यक गति ज्ञात कीजिए।`.replace(`${A} ${S} की गति से चले तो`, `${A} की गति ${S} होने पर`), `${A} ਦੀ ਰਫ਼ਤਾਰ ${S} ਹੋਣ ਉੱਤੇ ਸਫ਼ਰ ${T1} ਵਿੱਚ ਪੂਰਾ ਹੁੰਦਾ ਹੈ। ਉਹੀ ਸਫ਼ਰ ${T2} ਵਿੱਚ ਪੂਰਾ ਕਰਨ ਲਈ ਲੋੜੀਂਦੀ ਰਫ਼ਤਾਰ ਪਤਾ ਕਰੋ।`)
        : sh(L, `${A} द्वारा ${T1} में ${need(D, "distance")} की दूरी तय की जाती है। उतनी ही दूरी ${T2} में तय करने के लिए आवश्यक गति ज्ञात कीजिए।`, `${A} ਵੱਲੋਂ ${T1} ਵਿੱਚ ${need(D, "distance")} ਦੂਰੀ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਓਨੀ ਹੀ ਦੂਰੀ ${T2} ਵਿੱਚ ਤੈਅ ਕਰਨ ਲਈ ਲੋੜੀਂਦੀ ਰਫ਼ਤਾਰ ਪਤਾ ਕਰੋ।`);
    }
    case "TSD-QL-020": {
      const unit = /\bin (km\/h|m\/s)\b/u.exec(en)?.[1] ?? "km/h";
      const pace = c.q.find((x) => / per (?:km|kilometre)$/u.test(x.raw));
      if (pace) return sh(L, `${A} की गति-दर प्रति किलोमीटर ${nativeUnits(paceWords(pace.raw), "hi")} है। इस दर को ${unit} में गति के रूप में बदलिए।`, `${A} ਦੀ ਗਤੀ-ਦਰ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ${nativeUnits(paceWords(pace.raw), "pa")} ਹੈ। ਇਸ ਦਰ ਨੂੰ ${unit} ਵਿੱਚ ਰਫ਼ਤਾਰ ਵਜੋਂ ਬਦਲੋ।`);
      const D = need(ofKind(c, "dist")[0], "distance"); const T = need(ofKind(c, "time")[0], "time");
      return sh(L, `${A} द्वारा ${T} में ${D} की दूरी तय की जाती है। इसके अनुरूप गति ${unit} में ज्ञात कीजिए।`, `${A} ਵੱਲੋਂ ${T} ਵਿੱਚ ${D} ਦੂਰੀ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਇਸਦੇ ਅਨੁਸਾਰ ਰਫ਼ਤਾਰ ${unit} ਵਿੱਚ ਪਤਾ ਕਰੋ।`);
    }
    case "TSD-QL-021": {
      const S = need(ofKind(c, "speed")[0], "speed"); const sec = /seconds per kilometre/u.test(en);
      return sh(L, `${A} की गति ${S} है। इसके बराबर प्रति किलोमीटर लगने वाला समय ${sec ? "सेकंड" : "मिनट"} में ज्ञात कीजिए।`, `${A} ਦੀ ਰਫ਼ਤਾਰ ${S} ਹੈ। ਇਸਦੇ ਬਰਾਬਰ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਲੱਗਣ ਵਾਲਾ ਸਮਾਂ ${sec ? "ਸਕਿੰਟਾਂ" : "ਮਿੰਟਾਂ"} ਵਿੱਚ ਪਤਾ ਕਰੋ।`);
    }
    case "TSD-QL-022": {
      const unit = /\bin (m|km)\b|distance is covered in (km)|in km\b/u.test(en) ? (/in m\.?$|Give the answer in m\./u.test(en) ? "m" : "km") : "km";
      const pace = c.q.find((x) => / per (?:km|kilometre)$/u.test(x.raw));
      const T = c.q.filter((x) => x.kind === "time" && x !== pace);
      const D = c.q.find((x) => x.kind === "dist");
      if (pace && T[0]) return sh(L, `${A} की गति-दर प्रति किलोमीटर ${nativeUnits(paceWords(pace.raw), "hi")} है। ${nativeUnits(T[0].raw, "hi")} में तय की गई दूरी ${unit} में ज्ञात कीजिए।`, `${A} ਦੀ ਗਤੀ-ਦਰ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ${nativeUnits(paceWords(pace.raw), "pa")} ਹੈ। ${nativeUnits(T[0].raw, "pa")} ਵਿੱਚ ਤੈਅ ਕੀਤੀ ਦੂਰੀ ${unit} ਵਿੱਚ ਪਤਾ ਕਰੋ।`);
      if (D && T.length >= 2) return sh(L, `${A} द्वारा ${nativeUnits(T[0]!.raw, "hi")} में ${nativeUnits(D.raw, "hi")} की दूरी तय की जाती है। उसी गति से ${nativeUnits(T[1]!.raw, "hi")} में तय की गई दूरी ${unit} में ज्ञात कीजिए।`, `${A} ਵੱਲੋਂ ${nativeUnits(T[0]!.raw, "pa")} ਵਿੱਚ ${nativeUnits(D.raw, "pa")} ਦੂਰੀ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਉਸੇ ਰਫ਼ਤਾਰ ਨਾਲ ${nativeUnits(T[1]!.raw, "pa")} ਵਿੱਚ ਤੈਅ ਕੀਤੀ ਦੂਰੀ ${unit} ਵਿੱਚ ਪਤਾ ਕਰੋ।`);
      throw new Error("CP-001/002 native stem QL-022: unknown shape");
    }
    case "TSD-QL-025": {
      const items = c.q.filter((x) => x.kind === "dist" || / per (?:km|kilometre)$/u.test(x.raw));
      const paces = items.filter((x) => / per (?:km|kilometre)$/u.test(x.raw)); const kms = items.filter((x) => !paces.includes(x));
      const [d1, d2] = [need(kms[0], "d1"), need(kms[1], "d2")]; const [p1, p2] = [need(paces[0], "p1"), need(paces[1], "p2")];
      const f = (x: Q, l: NativeLang) => nativeUnits(x.kind === "dist" ? x.raw : paceWords(x.raw), l);
      const all = /for all (\d+(?:\.\d+)? km)/u.exec(en)?.[1];
      return sh(L, `${TRIP} के दो भाग हैं: ${f(d1, "hi")} की दूरी पर प्रति किलोमीटर ${f(p1, "hi")} तथा ${f(d2, "hi")} की दूरी पर प्रति किलोमीटर ${f(p2, "hi")} लगते हैं। ${all ? `कुल ${all} की दूरी के लिए` : "पूरी यात्रा में"} प्रति किलोमीटर औसत समय ज्ञात कीजिए।`, `${TRIP} ਦੇ ਦੋ ਹਿੱਸੇ ਹਨ: ${f(d1, "pa")} ਦੂਰੀ ਉੱਤੇ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ${f(p1, "pa")} ਅਤੇ ${f(d2, "pa")} ਦੂਰੀ ਉੱਤੇ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ${f(p2, "pa")} ਲੱਗਦੇ ਹਨ। ${all ? `ਕੁੱਲ ${all} ਦੂਰੀ ਲਈ` : "ਪੂਰੇ ਸਫ਼ਰ ਵਿੱਚ"} ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਔਸਤ ਸਮਾਂ ਪਤਾ ਕਰੋ।`);
    }
    case "TSD-QL-028": return sh(L, `${TRIP} के पहले भाग में ${val(c, 0)} की दूरी ${val(c, 1)} की गति से तय की जाती है, फिर गति ${val(c, 2)} हो जाती है। पूरी यात्रा की औसत गति ${val(c, 3)} है। दूसरे भाग की दूरी ज्ञात कीजिए।`, `${TRIP} ਦੇ ਪਹਿਲੇ ਹਿੱਸੇ ਵਿੱਚ ${val(c, 0)} ਦੂਰੀ ${val(c, 1)} ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ, ਫਿਰ ਰਫ਼ਤਾਰ ${val(c, 2)} ਹੋ ਜਾਂਦੀ ਹੈ। ਪੂਰੇ ਸਫ਼ਰ ਦੀ ਔਸਤ ਰਫ਼ਤਾਰ ${val(c, 3)} ਹੈ। ਦੂਜੇ ਹਿੱਸੇ ਦੀ ਦੂਰੀ ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-030": {
      const [K, AV] = [val(c, 0), val(c, 1)]; const askOut = /outward speed\?/u.test(en);
      return askOut
        ? sh(L, `${A} की वापसी की गति ${K} है और जाते समय की गति अज्ञात है। दोनों ओर समान दूरी होने पर पूरी यात्रा की औसत गति ${AV} है। जाते समय की गति ज्ञात कीजिए।`, `${A} ਦੀ ਵਾਪਸੀ ਦੀ ਰਫ਼ਤਾਰ ${K} ਹੈ ਅਤੇ ਜਾਣ ਵੇਲੇ ਦੀ ਰਫ਼ਤਾਰ ਅਣਜਾਣ ਹੈ। ਦੋਵੇਂ ਪਾਸੇ ਇੱਕੋ ਦੂਰੀ ਹੋਣ ਉੱਤੇ ਪੂਰੇ ਸਫ਼ਰ ਦੀ ਔਸਤ ਰਫ਼ਤਾਰ ${AV} ਹੈ। ਜਾਣ ਵੇਲੇ ਦੀ ਰਫ਼ਤਾਰ ਪਤਾ ਕਰੋ।`)
        : sh(L, `${A} की जाते समय की गति ${K} है और उतनी ही दूरी पर वापसी की गति अज्ञात है। पूरी यात्रा की औसत गति ${AV} है। वापसी की गति ज्ञात कीजिए।`, `${A} ਦੀ ਜਾਣ ਵੇਲੇ ਦੀ ਰਫ਼ਤਾਰ ${K} ਹੈ ਅਤੇ ਓਨੀ ਹੀ ਦੂਰੀ ਉੱਤੇ ਵਾਪਸੀ ਦੀ ਰਫ਼ਤਾਰ ਅਣਜਾਣ ਹੈ। ਪੂਰੇ ਸਫ਼ਰ ਦੀ ਔਸਤ ਰਫ਼ਤਾਰ ${AV} ਹੈ। ਵਾਪਸੀ ਦੀ ਰਫ਼ਤਾਰ ਪਤਾ ਕਰੋ।`);
    }
    case "TSD-QL-031": return sh(L, `${A} की जाते समय की गति ${val(c, 0)} और वापसी की गति ${val(c, 1)} है। पूरी यात्रा में कुल ${val(c, 2)} लगते हैं। एक ओर की दूरी ज्ञात कीजिए।`, `${A} ਦੀ ਜਾਣ ਵੇਲੇ ਦੀ ਰਫ਼ਤਾਰ ${val(c, 0)} ਅਤੇ ਵਾਪਸੀ ਦੀ ਰਫ਼ਤਾਰ ${val(c, 1)} ਹੈ। ਪੂਰੇ ਸਫ਼ਰ ਵਿੱਚ ਕੁੱਲ ${val(c, 2)} ਲੱਗਦੇ ਹਨ। ਇੱਕ ਪਾਸੇ ਦੀ ਦੂਰੀ ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-032": {
      const D = need(ofKind(c, "dist")[0], "distance"); const [S1, S2] = [need(ofKind(c, "speed")[0], "s1"), need(ofKind(c, "speed")[1], "s2")];
      return sh(L, `${A} द्वारा एक ओर की ${D} की दूरी जाते समय ${S1} की गति से और वापसी में उसी दूरी को ${S2} की गति से तय किया जाता है। पूरी यात्रा का कुल समय ज्ञात कीजिए।`, `${A} ਵੱਲੋਂ ਇੱਕ ਪਾਸੇ ਦੀ ${D} ਦੂਰੀ ਜਾਣ ਵੇਲੇ ${S1} ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ ਅਤੇ ਵਾਪਸੀ ਵਿੱਚ ਉਹੀ ਦੂਰੀ ${S2} ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਪੂਰੇ ਸਫ਼ਰ ਦਾ ਕੁੱਲ ਸਮਾਂ ਪਤਾ ਕਰੋ।`);
    }
    case "TSD-QL-033": return sh(L, `${TRIP} का कुल समय ${need(ofKind(c, "time")[0], "time")} और औसत गति ${need(ofKind(c, "speed")[0], "speed")} है। तय की गई कुल दूरी ज्ञात कीजिए।`, `${TRIP} ਦਾ ਕੁੱਲ ਸਮਾਂ ${need(ofKind(c, "time")[0], "time")} ਅਤੇ ਔਸਤ ਰਫ਼ਤਾਰ ${need(ofKind(c, "speed")[0], "speed")} ਹੈ। ਤੈਅ ਕੀਤੀ ਕੁੱਲ ਦੂਰੀ ਪਤਾ ਕਰੋ।`);
    case "TSD-QL-035": {
      const [S1, S2, AV] = [val(c, 0), val(c, 1), val(c, 2)];
      return /time ratio|ratio of the time|time spent/u.test(en)
        ? sh(L, `${A} दो गतियों ${S1} और ${S2} से अलग-अलग अवधियों तक चलती है, इसलिए समय-भारित औसत गति ${AV} है। ${S1} और ${S2} पर लगे समयों का अनुपात ज्ञात कीजिए।`.replace(`${A} दो गतियों ${S1} और ${S2} से अलग-अलग अवधियों तक चलती है`, `${A} की दो गतियाँ ${S1} और ${S2} अलग-अलग अवधियों के लिए हैं`), `${A} ਦੀਆਂ ਦੋ ਰਫ਼ਤਾਰਾਂ ${S1} ਅਤੇ ${S2} ਵੱਖ-ਵੱਖ ਮਿਆਦਾਂ ਲਈ ਹਨ, ਸਮਾਂ-ਭਾਰਿਤ ਔਸਤ ਰਫ਼ਤਾਰ ${AV} ਹੈ। ${S1} ਅਤੇ ${S2} ਉੱਤੇ ਲੱਗੇ ਸਮਿਆਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`)
        : sh(L, `${TRIP} के दो भागों में गतियाँ ${S1} और ${S2} हैं। पूरी यात्रा की औसत गति ${AV} है। ${S1} और ${S2} पर तय की गई दूरियों का अनुपात ज्ञात कीजिए।`, `${TRIP} ਦੇ ਦੋ ਹਿੱਸਿਆਂ ਵਿੱਚ ਰਫ਼ਤਾਰਾਂ ${S1} ਅਤੇ ${S2} ਹਨ। ਪੂਰੇ ਸਫ਼ਰ ਦੀ ਔਸਤ ਰਫ਼ਤਾਰ ${AV} ਹੈ। ${S1} ਅਤੇ ${S2} ਉੱਤੇ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`);
    }
    case "TSD-QL-037": {
      const [aPart, bPart] = en.split("Plan B");
      const segs = (s: string) => { const qs = (s.match(TOKEN) ?? []).map((x) => x.trim()); const out: string[] = []; for (let i = 0; i + 1 < qs.length; i += 2) out.push(`${nativeUnits(qs[i]!, L)}@${nativeUnits(qs[i + 1]!, L)}`); return out; };
      const sa = segs(need(aPart, "plan A")); const sb = segs(need(bPart, "plan B").split("?")[0]!.split(".")[0]!);
      const describe = (xs: string[], l: NativeLang) => xs.map((x) => { const [d, v] = x.split("@"); return l === "hi" ? `${d} की दूरी ${v} की गति से` : `${d} ਦੂਰੀ ${v} ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ`; }).join(l === "hi" ? " तथा " : " ਅਤੇ ");
      const higher = /higher average speed/u.test(en);
      return sh(L, `योजना A में ${describe(sa, "hi")} तय की जाती है। योजना B में ${describe(sb, "hi")} तय की जाती है। ${higher ? "किस योजना की औसत गति अधिक है?" : "दोनों योजनाओं की औसत गतियों की तुलना कीजिए।"}`, `ਯੋਜਨਾ A ਵਿੱਚ ${describe(sa, "pa")} ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਯੋਜਨਾ B ਵਿੱਚ ${describe(sb, "pa")} ਤੈਅ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ${higher ? "ਕਿਸ ਯੋਜਨਾ ਦੀ ਔਸਤ ਰਫ਼ਤਾਰ ਵੱਧ ਹੈ?" : "ਦੋਵਾਂ ਯੋਜਨਾਵਾਂ ਦੀਆਂ ਔਸਤ ਰਫ਼ਤਾਰਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।"}`);
    }
    default: throw new Error(`CP-001/002 native stem: no builder for ${ql}`);
  }
}

const digitBag = (s: string) => [...new Set(s.match(/\d+(?:\.\d+)?/gu) ?? [])].sort().join("|");

/** Native stem for a CP-001/002 English stem; throws when the quantities do not carry over exactly. */
export function localiseCp12Stem(englishStem: string, qlId: string, lang: NativeLang): string {
  const { actor, q } = parse(englishStem);
  const a = actor ? actorOf(actor, lang) : "";
  const out = build(qlId, { lang, en: englishStem, a, q });
  if (digitBag(out) !== digitBag(englishStem)) throw new Error(`CP-001/002 native stem number mismatch (${lang}) ${qlId}: ${englishStem} => ${out}`);
  return out.replace(/\s+/gu, " ").trim();
}

/** Native option text: unit words in the target script, fixed phrases translated, everything numeric untouched. */
export function localiseCp12Option(option: string, lang: NativeLang): string {
  const fixed: Record<string, Pair> = {
    "Plan A": P("योजना A", "ਯੋਜਨਾ A"), "Plan B": P("योजना B", "ਯੋਜਨਾ B"),
    "Both plans have the same average speed": P("दोनों योजनाओं की औसत गति समान है", "ਦੋਵਾਂ ਯੋਜਨਾਵਾਂ ਦੀ ਔਸਤ ਰਫ਼ਤਾਰ ਇੱਕੋ ਜਿਹੀ ਹੈ"),
    "The information is not sufficient": P("दी गई जानकारी पर्याप्त नहीं है", "ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਕਾਫ਼ੀ ਨਹੀਂ ਹੈ"),
  };
  if (fixed[option]) return fixed[option]![lang];
  const nextDay = / next day$/u.test(option);
  return nativeUnits(option.replace(/ next day$/u, ""), lang) + (nextDay ? (lang === "hi" ? " (अगले दिन)" : " (ਅਗਲੇ ਦਿਨ)") : "");
}
