// RNK-001 exam layer v1: wording for comparison puzzles (CP-004..006) in each setting.
// A setting fixes the opening line, how a comparison is said, and how places are named.
import { enOrd, g, nm, ord, ordObl, t, type Lang } from "./lang";
import type { Cmp } from "./order";

export type StrictKind = "GENERIC" | "SELECTION" | "MERIT" | "SHORTLIST" | "COMPETITION" | "RACE" | "PERFORMANCE" | "SCORE";
export type TieKind = "HEIGHT" | "MARKS" | "SPEED" | "JOINING" | "RATING";
export type CtxKind = StrictKind | TieKind;

const TIE: readonly CtxKind[] = ["HEIGHT", "MARKS", "SPEED", "JOINING", "RATING"];

/** Setting of a CP-004 instance, read from the first line of its English stem. */
export function strictKindFromStem(stem: string): StrictKind {
  const first = stem.split("\n")[0].toLowerCase();
  if (first.includes("selection test")) return "SELECTION";
  if (first.includes("merit list")) return "MERIT";
  if (first.includes("shortlist")) return "SHORTLIST";
  if (first.includes("competition")) return "COMPETITION";
  if (first.includes("performance")) return "PERFORMANCE";
  return "GENERIC";
}

/** Setting of a CP-005 instance from its context field. */
export function strictKindFromContext(context: string): StrictKind {
  switch (context) {
    case "MERIT_LIST":
      return "MERIT";
    case "INTERVIEW_SHORTLIST":
      return "SHORTLIST";
    case "PERFORMANCE_REVIEW":
      return "PERFORMANCE";
    case "RACE_RESULT":
      return "RACE";
    case "EXAM_SCORE_ORDER":
      return "SCORE";
    default:
      throw new Error(`RNK exam layer: unknown CP-005 context ${context}`);
  }
}

/** Setting of a CP-006 instance from its context field. */
export function tieKindFromContext(context: string): TieKind {
  switch (context) {
    case "HEIGHT":
      return "HEIGHT";
    case "SCORES":
      return "MARKS";
    case "SPEED":
      return "SPEED";
    case "SENIORITY":
      return "JOINING";
    case "PERFORMANCE":
      return "RATING";
    default:
      throw new Error(`RNK exam layer: unknown CP-006 context ${context}`);
  }
}

export class Ctx {
  constructor(readonly kind: CtxKind, readonly lang: Lang) {}

  l(en: string, hi: string, pa: string): string {
    return t(this.lang, en, hi, pa);
  }
  get dot(): string {
    return this.lang === "en" ? "." : "।";
  }
  n(name: string): string {
    return nm(this.lang, name);
  }
  get ties(): boolean {
    return TIE.includes(this.kind);
  }
  get raceLike(): boolean {
    return this.kind === "RACE" || this.kind === "COMPETITION";
  }

  /** Opening line: who is being ranked. */
  intro(count: number): string {
    const c = count;
    switch (this.kind) {
      case "GENERIC":
        return this.l(
          `${c} people are ranked from top to bottom, and no two of them share a place.`,
          `${c} व्यक्तियों को ऊपर से नीचे तक क्रम में रखा गया है, और किन्हीं दो का स्थान एक नहीं है।`,
          `${c} ਵਿਅਕਤੀਆਂ ਨੂੰ ਉੱਪਰ ਤੋਂ ਹੇਠਾਂ ਤੱਕ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਹੈ, ਅਤੇ ਕਿਸੇ ਵੀ ਦੋ ਦਾ ਸਥਾਨ ਇੱਕੋ ਨਹੀਂ ਹੈ।`,
        );
      case "SELECTION":
        return this.l(
          `${c} candidates took a selection test, and each got a different place.`,
          `${c} उम्मीदवारों ने एक चयन परीक्षा दी, और सबका स्थान अलग-अलग रहा।`,
          `${c} ਉਮੀਦਵਾਰਾਂ ਨੇ ਇੱਕ ਚੋਣ ਪ੍ਰੀਖਿਆ ਦਿੱਤੀ, ਅਤੇ ਸਭ ਦਾ ਸਥਾਨ ਵੱਖਰਾ ਰਿਹਾ।`,
        );
      case "MERIT":
        return this.l(
          `${c} candidates are placed in a merit list, each at a different place.`,
          `${c} उम्मीदवारों को एक योग्यता सूची में अलग-अलग स्थानों पर रखा गया है।`,
          `${c} ਉਮੀਦਵਾਰਾਂ ਨੂੰ ਇੱਕ ਯੋਗਤਾ ਸੂਚੀ ਵਿੱਚ ਵੱਖ-ਵੱਖ ਸਥਾਨਾਂ 'ਤੇ ਰੱਖਿਆ ਗਿਆ ਹੈ।`,
        );
      case "SHORTLIST":
        return this.l(
          `After an interview, ${c} applicants are placed in a final list, each at a different place.`,
          `साक्षात्कार के बाद ${c} आवेदकों को अंतिम सूची में अलग-अलग स्थानों पर रखा गया है।`,
          `ਮੁਲਾਕਾਤ ਤੋਂ ਬਾਅਦ ${c} ਬਿਨੈਕਾਰਾਂ ਨੂੰ ਅੰਤਿਮ ਸੂਚੀ ਵਿੱਚ ਵੱਖ-ਵੱਖ ਸਥਾਨਾਂ 'ਤੇ ਰੱਖਿਆ ਗਿਆ ਹੈ।`,
        );
      case "COMPETITION":
        return this.l(
          `${c} participants took part in a competition, and each finished at a different place.`,
          `${c} प्रतिभागियों ने एक प्रतियोगिता में भाग लिया, और सब अलग-अलग स्थान पर रहे।`,
          `${c} ਭਾਗੀਦਾਰਾਂ ਨੇ ਇੱਕ ਮੁਕਾਬਲੇ ਵਿੱਚ ਹਿੱਸਾ ਲਿਆ, ਅਤੇ ਸਾਰੇ ਵੱਖ-ਵੱਖ ਸਥਾਨਾਂ 'ਤੇ ਰਹੇ।`,
        );
      case "RACE":
        return this.l(
          `${c} runners ran a race, and no two of them finished together.`,
          `${c} धावकों ने एक दौड़ लगाई, और कोई भी दो एक साथ नहीं पहुँचे।`,
          `${c} ਦੌੜਾਕਾਂ ਨੇ ਇੱਕ ਦੌੜ ਲਗਾਈ, ਅਤੇ ਕੋਈ ਵੀ ਦੋ ਇਕੱਠੇ ਨਹੀਂ ਪਹੁੰਚੇ।`,
        );
      case "PERFORMANCE":
        return this.l(
          `After a performance review, ${c} employees were given different places.`,
          `कार्य-मूल्यांकन के बाद ${c} कर्मचारियों को अलग-अलग स्थान दिए गए।`,
          `ਕਾਰਗੁਜ਼ਾਰੀ ਮੁਲਾਂਕਣ ਤੋਂ ਬਾਅਦ ${c} ਕਰਮਚਾਰੀਆਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਸਥਾਨ ਦਿੱਤੇ ਗਏ।`,
        );
      case "SCORE":
        return this.l(
          `${c} students wrote a test, and no two of them scored the same marks.`,
          `${c} विद्यार्थियों ने एक परीक्षा दी, और किन्हीं दो के अंक बराबर नहीं हैं।`,
          `${c} ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਇੱਕ ਪ੍ਰੀਖਿਆ ਦਿੱਤੀ, ਅਤੇ ਕਿਸੇ ਵੀ ਦੋ ਦੇ ਅੰਕ ਬਰਾਬਰ ਨਹੀਂ ਹਨ।`,
        );
      case "HEIGHT":
        return this.l(`The heights of ${c} friends are compared.`, `${c} मित्रों के कद की तुलना की गई है।`, `${c} ਦੋਸਤਾਂ ਦੇ ਕੱਦ ਦੀ ਤੁਲਨਾ ਕੀਤੀ ਗਈ ਹੈ।`);
      case "MARKS":
        return this.l(`${c} students wrote the same test.`, `${c} विद्यार्थियों ने एक ही परीक्षा दी।`, `${c} ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਇੱਕੋ ਪ੍ਰੀਖਿਆ ਦਿੱਤੀ।`);
      case "SPEED":
        return this.l(`${c} friends ran the same race.`, `${c} मित्रों ने एक ही दौड़ लगाई।`, `${c} ਦੋਸਤਾਂ ਨੇ ਇੱਕੋ ਦੌੜ ਲਗਾਈ।`);
      case "JOINING":
        return this.l(
          `${c} colleagues work in the same office.`,
          `${c} सहकर्मी एक ही दफ़्तर में काम करते हैं।`,
          `${c} ਸਹਿਕਰਮੀ ਇੱਕੋ ਦਫ਼ਤਰ ਵਿੱਚ ਕੰਮ ਕਰਦੇ ਹਨ।`,
        );
      case "RATING":
        return this.l(
          `${c} employees were rated in a performance review.`,
          `कार्य-मूल्यांकन में ${c} कर्मचारियों को श्रेणी दी गई।`,
          `ਕਾਰਗੁਜ਼ਾਰੀ ਮੁਲਾਂਕਣ ਵਿੱਚ ${c} ਕਰਮਚਾਰੀਆਂ ਨੂੰ ਦਰਜਾ ਦਿੱਤਾ ਗਿਆ।`,
        );
    }
  }

  /** One printed statement, kept in the direction it was given. */
  clue(c: Cmp): string {
    const a = this.n(c.a);
    const b = this.n(c.b);
    const up = c.rel !== "LT";
    if (c.rel === "EQ") return this.equalSentence(c.a, c.b);
    const gA = (m: string, f: string) => g(c.a, m, f);
    switch (this.kind) {
      case "GENERIC":
        return up
          ? this.l(`${a} is placed above ${b}.`, `${a} का स्थान ${b} से ऊपर है।`, `${a} ਦਾ ਸਥਾਨ ${b} ਤੋਂ ਉੱਪਰ ਹੈ।`)
          : this.l(`${a} is placed below ${b}.`, `${a} का स्थान ${b} से नीचे है।`, `${a} ਦਾ ਸਥਾਨ ${b} ਤੋਂ ਹੇਠਾਂ ਹੈ।`);
      case "SELECTION":
        return up
          ? this.l(`${a} got a better place than ${b}.`, `${a} को ${b} से बेहतर स्थान मिला।`, `${a} ਨੂੰ ${b} ਨਾਲੋਂ ਵਧੀਆ ਸਥਾਨ ਮਿਲਿਆ।`)
          : this.l(`${a} got a lower place than ${b}.`, `${a} को ${b} से नीचे का स्थान मिला।`, `${a} ਨੂੰ ${b} ਨਾਲੋਂ ਹੇਠਲਾ ਸਥਾਨ ਮਿਲਿਆ।`);
      case "MERIT":
        return up
          ? this.l(`${a} is above ${b} in the merit list.`, `योग्यता सूची में ${a}, ${b} से ऊपर है।`, `ਯੋਗਤਾ ਸੂਚੀ ਵਿੱਚ ${a}, ${b} ਤੋਂ ਉੱਪਰ ਹੈ।`)
          : this.l(`${a} is below ${b} in the merit list.`, `योग्यता सूची में ${a}, ${b} से नीचे है।`, `ਯੋਗਤਾ ਸੂਚੀ ਵਿੱਚ ${a}, ${b} ਤੋਂ ਹੇਠਾਂ ਹੈ।`);
      case "SHORTLIST":
        return up
          ? this.l(`${a} is above ${b} in the final list.`, `अंतिम सूची में ${a}, ${b} से ऊपर है।`, `ਅੰਤਿਮ ਸੂਚੀ ਵਿੱਚ ${a}, ${b} ਤੋਂ ਉੱਪਰ ਹੈ।`)
          : this.l(`${a} is below ${b} in the final list.`, `अंतिम सूची में ${a}, ${b} से नीचे है।`, `ਅੰਤਿਮ ਸੂਚੀ ਵਿੱਚ ${a}, ${b} ਤੋਂ ਹੇਠਾਂ ਹੈ।`);
      case "COMPETITION":
        return up
          ? this.l(`${a} finished ahead of ${b}.`, `${a}, ${b} से आगे ${gA("रहा", "रही")}।`, `${a}, ${b} ਤੋਂ ਅੱਗੇ ${gA("ਰਿਹਾ", "ਰਹੀ")}।`)
          : this.l(`${a} finished behind ${b}.`, `${a}, ${b} से पीछे ${gA("रहा", "रही")}।`, `${a}, ${b} ਤੋਂ ਪਿੱਛੇ ${gA("ਰਿਹਾ", "ਰਹੀ")}।`);
      case "RACE":
        return up
          ? this.l(`${a} finished before ${b}.`, `${a}, ${b} से पहले ${gA("पहुँचा", "पहुँची")}।`, `${a}, ${b} ਤੋਂ ਪਹਿਲਾਂ ${gA("ਪਹੁੰਚਿਆ", "ਪਹੁੰਚੀ")}।`)
          : this.l(`${a} finished after ${b}.`, `${a}, ${b} के बाद ${gA("पहुँचा", "पहुँची")}।`, `${a}, ${b} ਤੋਂ ਬਾਅਦ ${gA("ਪਹੁੰਚਿਆ", "ਪਹੁੰਚੀ")}।`);
      case "PERFORMANCE":
        return up
          ? this.l(`${a} was placed above ${b}.`, `${a} को ${b} से ऊँचा स्थान मिला।`, `${a} ਨੂੰ ${b} ਨਾਲੋਂ ਉੱਚਾ ਸਥਾਨ ਮਿਲਿਆ।`)
          : this.l(`${a} was placed below ${b}.`, `${a} को ${b} से नीचा स्थान मिला।`, `${a} ਨੂੰ ${b} ਨਾਲੋਂ ਨੀਵਾਂ ਸਥਾਨ ਮਿਲਿਆ।`);
      case "SCORE":
      case "MARKS":
        return up
          ? this.l(`${a} scored more marks than ${b}.`, `${a} ने ${b} से अधिक अंक पाए।`, `${a} ਨੇ ${b} ਨਾਲੋਂ ਵੱਧ ਅੰਕ ਲਏ।`)
          : this.l(`${a} scored fewer marks than ${b}.`, `${a} ने ${b} से कम अंक पाए।`, `${a} ਨੇ ${b} ਨਾਲੋਂ ਘੱਟ ਅੰਕ ਲਏ।`);
      case "HEIGHT":
        return up
          ? this.l(`${a} is taller than ${b}.`, `${a} का कद ${b} से अधिक है।`, `${a} ਦਾ ਕੱਦ ${b} ਨਾਲੋਂ ਵੱਧ ਹੈ।`)
          : this.l(`${a} is shorter than ${b}.`, `${a} का कद ${b} से कम है।`, `${a} ਦਾ ਕੱਦ ${b} ਨਾਲੋਂ ਘੱਟ ਹੈ।`);
      case "SPEED":
        return up
          ? this.l(`${a} finished the race in less time than ${b}.`, `${a} ने दौड़ ${b} से कम समय में पूरी की।`, `${a} ਨੇ ਦੌੜ ${b} ਨਾਲੋਂ ਘੱਟ ਸਮੇਂ ਵਿੱਚ ਪੂਰੀ ਕੀਤੀ।`)
          : this.l(`${a} took more time than ${b} to finish the race.`, `${a} ने दौड़ पूरी करने में ${b} से अधिक समय लिया।`, `${a} ਨੇ ਦੌੜ ਪੂਰੀ ਕਰਨ ਵਿੱਚ ${b} ਨਾਲੋਂ ਵੱਧ ਸਮਾਂ ਲਿਆ।`);
      case "JOINING":
        return up
          ? this.l(`${a} joined the office before ${b}.`, `${a} ने ${b} से पहले दफ़्तर में नौकरी शुरू की।`, `${a} ਨੇ ${b} ਤੋਂ ਪਹਿਲਾਂ ਦਫ਼ਤਰ ਵਿੱਚ ਨੌਕਰੀ ਸ਼ੁਰੂ ਕੀਤੀ।`)
          : this.l(`${a} joined the office after ${b}.`, `${a} ने ${b} के बाद दफ़्तर में नौकरी शुरू की।`, `${a} ਨੇ ${b} ਤੋਂ ਬਾਅਦ ਦਫ਼ਤਰ ਵਿੱਚ ਨੌਕਰੀ ਸ਼ੁਰੂ ਕੀਤੀ।`);
      case "RATING":
        return up
          ? this.l(`${a} got a higher rating than ${b}.`, `${a} को ${b} से ऊँची श्रेणी मिली।`, `${a} ਨੂੰ ${b} ਨਾਲੋਂ ਉੱਚਾ ਦਰਜਾ ਮਿਲਿਆ।`)
          : this.l(`${a} got a lower rating than ${b}.`, `${a} को ${b} से नीची श्रेणी मिली।`, `${a} ਨੂੰ ${b} ਨਾਲੋਂ ਨੀਵਾਂ ਦਰਜਾ ਮਿਲਿਆ।`);
    }
  }

  equalSentence(x: string, y: string): string {
    const a = this.n(x);
    const b = this.n(y);
    switch (this.kind) {
      case "HEIGHT":
        return this.l(`${a} and ${b} are of the same height.`, `${a} और ${b} का कद बराबर है।`, `${a} ਅਤੇ ${b} ਦਾ ਕੱਦ ਬਰਾਬਰ ਹੈ।`);
      case "MARKS":
        return this.l(`${a} and ${b} scored the same marks.`, `${a} और ${b} ने बराबर अंक पाए।`, `${a} ਅਤੇ ${b} ਨੇ ਬਰਾਬਰ ਅੰਕ ਲਏ।`);
      case "SPEED":
        return this.l(
          `${a} and ${b} finished the race in the same time.`,
          `${a} और ${b} ने दौड़ बराबर समय में पूरी की।`,
          `${a} ਅਤੇ ${b} ਨੇ ਦੌੜ ਬਰਾਬਰ ਸਮੇਂ ਵਿੱਚ ਪੂਰੀ ਕੀਤੀ।`,
        );
      case "JOINING":
        return this.l(
          `${a} and ${b} joined the office on the same day.`,
          `${a} और ${b} ने एक ही दिन नौकरी शुरू की।`,
          `${a} ਅਤੇ ${b} ਨੇ ਇੱਕੋ ਦਿਨ ਨੌਕਰੀ ਸ਼ੁਰੂ ਕੀਤੀ।`,
        );
      case "RATING":
        return this.l(`${a} and ${b} got the same rating.`, `${a} और ${b} को एक ही श्रेणी मिली।`, `${a} ਅਤੇ ${b} ਨੂੰ ਇੱਕੋ ਦਰਜਾ ਮਿਲਿਆ।`);
      default:
        return this.l(`${a} and ${b} share the same place.`, `${a} और ${b} का स्थान एक ही है।`, `${a} ਅਤੇ ${b} ਦਾ ਸਥਾਨ ਇੱਕੋ ਹੈ।`);
    }
  }

  /** What ">" and "=" mean in the working. */
  signNote(): string {
    switch (this.kind) {
      case "HEIGHT":
        return this.l(
          `Write ">" for "taller than" and "=" for "same height".`,
          `"कद अधिक" के लिए ">" और "कद बराबर" के लिए "=" लिखें।`,
          `"ਕੱਦ ਵੱਧ" ਲਈ ">" ਅਤੇ "ਕੱਦ ਬਰਾਬਰ" ਲਈ "=" ਲਿਖੋ।`,
        );
      case "MARKS":
        return this.l(
          `Write ">" for "more marks than" and "=" for "same marks".`,
          `"अधिक अंक" के लिए ">" और "बराबर अंक" के लिए "=" लिखें।`,
          `"ਵੱਧ ਅੰਕ" ਲਈ ">" ਅਤੇ "ਬਰਾਬਰ ਅੰਕ" ਲਈ "=" ਲਿਖੋ।`,
        );
      case "SPEED":
        return this.l(
          `Write ">" for "faster than" (less time) and "=" for "same time".`,
          `"अधिक तेज़" (कम समय) के लिए ">" और "बराबर समय" के लिए "=" लिखें।`,
          `"ਵੱਧ ਤੇਜ਼" (ਘੱਟ ਸਮਾਂ) ਲਈ ">" ਅਤੇ "ਬਰਾਬਰ ਸਮਾਂ" ਲਈ "=" ਲਿਖੋ।`,
        );
      case "JOINING":
        return this.l(
          `Write ">" for "joined earlier than" and "=" for "joined on the same day".`,
          `"पहले नौकरी शुरू की" के लिए ">" और "एक ही दिन" के लिए "=" लिखें।`,
          `"ਪਹਿਲਾਂ ਨੌਕਰੀ ਸ਼ੁਰੂ ਕੀਤੀ" ਲਈ ">" ਅਤੇ "ਇੱਕੋ ਦਿਨ" ਲਈ "=" ਲਿਖੋ।`,
        );
      case "RATING":
        return this.l(
          `Write ">" for "higher rating than" and "=" for "same rating".`,
          `"ऊँची श्रेणी" के लिए ">" और "एक ही श्रेणी" के लिए "=" लिखें।`,
          `"ਉੱਚਾ ਦਰਜਾ" ਲਈ ">" ਅਤੇ "ਇੱਕੋ ਦਰਜਾ" ਲਈ "=" ਲਿਖੋ।`,
        );
      case "SCORE":
        return this.l(`Write ">" for "scored more than".`, `"अधिक अंक पाए" के लिए ">" लिखें।`, `"ਵੱਧ ਅੰਕ ਲਏ" ਲਈ ">" ਲਿਖੋ।`);
      default:
        return this.raceLike
          ? this.l(`Write ">" for "finished ahead of".`, `"से आगे" के लिए ">" लिखें।`, `"ਤੋਂ ਅੱਗੇ" ਲਈ ">" ਲਿਖੋ।`)
          : this.l(`Write ">" for "is above".`, `"से ऊपर" के लिए ">" लिखें।`, `"ਤੋਂ ਉੱਪਰ" ਲਈ ">" ਲਿਖੋ।`);
    }
  }

  /** Stem line that says what the signs in the options mean (CP-006 complete order). */
  signMeaning(): string {
    switch (this.kind) {
      case "HEIGHT":
        return this.l(`In the options, ">" means "taller than" and "=" means "same height".`, `विकल्पों में ">" का अर्थ है "कद अधिक" और "=" का अर्थ है "कद बराबर"।`, `ਵਿਕਲਪਾਂ ਵਿੱਚ ">" ਦਾ ਅਰਥ ਹੈ "ਕੱਦ ਵੱਧ" ਅਤੇ "=" ਦਾ ਅਰਥ ਹੈ "ਕੱਦ ਬਰਾਬਰ"।`);
      case "MARKS":
        return this.l(`In the options, ">" means "more marks than" and "=" means "same marks".`, `विकल्पों में ">" का अर्थ है "अधिक अंक" और "=" का अर्थ है "बराबर अंक"।`, `ਵਿਕਲਪਾਂ ਵਿੱਚ ">" ਦਾ ਅਰਥ ਹੈ "ਵੱਧ ਅੰਕ" ਅਤੇ "=" ਦਾ ਅਰਥ ਹੈ "ਬਰਾਬਰ ਅੰਕ"।`);
      case "SPEED":
        return this.l(`In the options, ">" means "faster than" and "=" means "same time".`, `विकल्पों में ">" का अर्थ है "अधिक तेज़" और "=" का अर्थ है "बराबर समय"।`, `ਵਿਕਲਪਾਂ ਵਿੱਚ ">" ਦਾ ਅਰਥ ਹੈ "ਵੱਧ ਤੇਜ਼" ਅਤੇ "=" ਦਾ ਅਰਥ ਹੈ "ਬਰਾਬਰ ਸਮਾਂ"।`);
      case "JOINING":
        return this.l(`In the options, ">" means "joined earlier than" and "=" means "joined on the same day".`, `विकल्पों में ">" का अर्थ है "पहले नौकरी शुरू की" और "=" का अर्थ है "एक ही दिन"।`, `ਵਿਕਲਪਾਂ ਵਿੱਚ ">" ਦਾ ਅਰਥ ਹੈ "ਪਹਿਲਾਂ ਨੌਕਰੀ ਸ਼ੁਰੂ ਕੀਤੀ" ਅਤੇ "=" ਦਾ ਅਰਥ ਹੈ "ਇੱਕੋ ਦਿਨ"।`);
      case "RATING":
        return this.l(`In the options, ">" means "higher rating than" and "=" means "same rating".`, `विकल्पों में ">" का अर्थ है "ऊँची श्रेणी" और "=" का अर्थ है "एक ही श्रेणी"।`, `ਵਿਕਲਪਾਂ ਵਿੱਚ ">" ਦਾ ਅਰਥ ਹੈ "ਉੱਚਾ ਦਰਜਾ" ਅਤੇ "=" ਦਾ ਅਰਥ ਹੈ "ਇੱਕੋ ਦਰਜਾ"।`);
      default:
        return this.l(`In the options, ">" means "above".`, `विकल्पों में ">" का अर्थ है "से ऊपर"।`, `ਵਿਕਲਪਾਂ ਵਿੱਚ ">" ਦਾ ਅਰਥ ਹੈ "ਤੋਂ ਉੱਪਰ"।`);
    }
  }

  /** Question asking for the complete order with ties (CP-006). */
  fullOrderQ(): string {
    switch (this.kind) {
      case "HEIGHT":
        return this.l("Which option lists them from tallest to shortest?", "किस विकल्प में सबको कद के घटते क्रम में रखा गया है?", "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਸਭ ਨੂੰ ਕੱਦ ਦੇ ਘਟਦੇ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਹੈ?");
      case "MARKS":
        return this.l("Which option lists them from highest marks to lowest?", "किस विकल्प में सबको अंकों के घटते क्रम में रखा गया है?", "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਸਭ ਨੂੰ ਅੰਕਾਂ ਦੇ ਘਟਦੇ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਹੈ?");
      case "SPEED":
        return this.l("Which option lists them from fastest to slowest?", "किस विकल्प में सबको सबसे तेज़ से सबसे धीमे के क्रम में रखा गया है?", "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਸਭ ਨੂੰ ਸਭ ਤੋਂ ਤੇਜ਼ ਤੋਂ ਸਭ ਤੋਂ ਹੌਲੀ ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਹੈ?");
      case "JOINING":
        return this.l(
          "Which option lists them in the order they joined, earliest first?",
          "किस विकल्प में सबको नौकरी शुरू करने के क्रम में रखा गया है, सबसे पहले वाले से शुरू करके?",
          "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਸਭ ਨੂੰ ਨੌਕਰੀ ਸ਼ੁਰੂ ਕਰਨ ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਹੈ, ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਵਾਲੇ ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ?",
        );
      case "RATING":
        return this.l("Which option lists them from the highest rating to the lowest?", "किस विकल्प में सबको श्रेणी के घटते क्रम में रखा गया है?", "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਸਭ ਨੂੰ ਦਰਜੇ ਦੇ ਘਟਦੇ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਹੈ?");
      default:
        return this.l("Which option gives the correct order from top to bottom?", "किस विकल्प में ऊपर से नीचे तक का सही क्रम है?", "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਉੱਪਰ ਤੋਂ ਹੇਠਾਂ ਤੱਕ ਦਾ ਸਹੀ ਕ੍ਰਮ ਹੈ?");
    }
  }

  /** "Aman > Pooja = Riya" in the reader's script. */
  chain(parts: readonly string[]): string {
    return parts.map((p, i) => (i % 2 === 0 ? this.n(p) : p)).join(" ");
  }

  /** Short relation, used in options and working: "Aman is above Riya" (no full stop). */
  above(x: string, y: string): string {
    const a = this.n(x);
    const b = this.n(y);
    switch (this.kind) {
      case "HEIGHT":
        return this.l(`${a} is taller than ${b}`, `${a} का कद ${b} से अधिक है`, `${a} ਦਾ ਕੱਦ ${b} ਨਾਲੋਂ ਵੱਧ ਹੈ`);
      case "MARKS":
      case "SCORE":
        return this.l(`${a} scored more marks than ${b}`, `${a} ने ${b} से अधिक अंक पाए`, `${a} ਨੇ ${b} ਨਾਲੋਂ ਵੱਧ ਅੰਕ ਲਏ`);
      case "SPEED":
        return this.l(`${a} is faster than ${b}`, `${a}, ${b} से तेज़ है`, `${a}, ${b} ਨਾਲੋਂ ਤੇਜ਼ ਹੈ`);
      case "JOINING":
        return this.l(`${a} joined before ${b}`, `${a} ने ${b} से पहले नौकरी शुरू की`, `${a} ਨੇ ${b} ਤੋਂ ਪਹਿਲਾਂ ਨੌਕਰੀ ਸ਼ੁਰੂ ਕੀਤੀ`);
      case "RATING":
        return this.l(`${a} got a higher rating than ${b}`, `${a} को ${b} से ऊँची श्रेणी मिली`, `${a} ਨੂੰ ${b} ਨਾਲੋਂ ਉੱਚਾ ਦਰਜਾ ਮਿਲਿਆ`);
      default:
        return this.raceLike
          ? this.l(`${a} finished ahead of ${b}`, `${a}, ${b} से आगे ${g(x, "रहा", "रही")}`, `${a}, ${b} ਤੋਂ ਅੱਗੇ ${g(x, "ਰਿਹਾ", "ਰਹੀ")}`)
          : this.l(`${a} is above ${b}`, `${a}, ${b} से ऊपर है`, `${a}, ${b} ਤੋਂ ਉੱਪਰ ਹੈ`);
    }
  }

  /** "Aman and Riya are equal" in the setting's words (no full stop). */
  equalShort(x: string, y: string): string {
    const s = this.equalSentence(x, y);
    return s.slice(0, -1);
  }

  /** A place counted from the top (or from the bottom). */
  place(rank: number, fromBottom = false): string {
    if (this.raceLike) {
      return fromBottom
        ? this.l(`${enOrd(rank)} from the last`, `अंत से ${ordObl(this.lang, rank)} स्थान पर`, `ਅਖੀਰ ਤੋਂ ${ordObl(this.lang, rank)} ਸਥਾਨ 'ਤੇ`)
        : this.l(enOrd(rank), `${ordObl(this.lang, rank)} स्थान पर`, `${ordObl(this.lang, rank)} ਸਥਾਨ 'ਤੇ`);
    }
    return fromBottom
      ? this.l(`${enOrd(rank)} from the bottom`, `नीचे से ${ordObl(this.lang, rank)} स्थान पर`, `ਹੇਠਾਂ ਤੋਂ ${ordObl(this.lang, rank)} ਸਥਾਨ 'ਤੇ`)
      : this.l(`${enOrd(rank)} from the top`, `ऊपर से ${ordObl(this.lang, rank)} स्थान पर`, `ਉੱਪਰੋਂ ${ordObl(this.lang, rank)} ਸਥਾਨ 'ਤੇ`);
  }

  /** "Aman is 3rd from the top" (no full stop). */
  isAt(name: string, rank: number, fromBottom = false): string {
    const x = this.n(name);
    const p = this.place(rank, fromBottom);
    if (this.raceLike) return this.l(`${x} finished ${p}`, `${x} ${p} ${g(name, "रहा", "रही")}`, `${x} ${p} ${g(name, "ਰਿਹਾ", "ਰਹੀ")}`);
    return this.l(`${x} is ${p}`, `${x} ${p} है`, `${x} ${p} ਹੈ`);
  }

  /** "Who is 3rd from the top?" */
  whoAt(rank: number, fromBottom = false): string {
    const p = this.place(rank, fromBottom);
    if (this.raceLike) return this.l(`Who finished ${p}?`, `${p} कौन रहा?`, `${p} ਕੌਣ ਰਿਹਾ?`);
    return this.l(`Who is ${p}?`, `${p} कौन है?`, `${p} ਕੌਣ ਹੈ?`);
  }

  /** "What is Aman's place from the top?" */
  placeOf(name: string, fromBottom = false): string {
    const x = this.n(name);
    if (this.raceLike && !fromBottom) {
      return this.l(`In which place did ${x} finish?`, `${x} किस स्थान पर ${g(name, "रहा", "रही")}?`, `${x} ਕਿਸ ਸਥਾਨ 'ਤੇ ${g(name, "ਰਿਹਾ", "ਰਹੀ")}?`);
    }
    if (this.raceLike) {
      return this.l(`What is ${x}'s place from the last?`, `अंत से ${x} का स्थान कौन-सा है?`, `ਅਖੀਰ ਤੋਂ ${x} ਦਾ ਸਥਾਨ ਕਿਹੜਾ ਹੈ?`);
    }
    return fromBottom
      ? this.l(`What is ${x}'s place from the bottom?`, `नीचे से ${x} का स्थान कौन-सा है?`, `ਹੇਠਾਂ ਤੋਂ ${x} ਦਾ ਸਥਾਨ ਕਿਹੜਾ ਹੈ?`)
      : this.l(`What is ${x}'s place from the top?`, `ऊपर से ${x} का स्थान कौन-सा है?`, `ਉੱਪਰੋਂ ${x} ਦਾ ਸਥਾਨ ਕਿਹੜਾ ਹੈ?`);
  }

  /** An ordinal used as an option: "2nd" / "दूसरा" / "ਦੂਜਾ". */
  ordinal(n: number): string {
    return ord(this.lang, n);
  }

  /** Who is first / last in a setting with ties (CP-006). */
  whoEnd(top: boolean): string {
    switch (this.kind) {
      case "HEIGHT":
        return top
          ? this.l("Who is the tallest?", "किसका कद सबसे अधिक है?", "ਕਿਸ ਦਾ ਕੱਦ ਸਭ ਤੋਂ ਵੱਧ ਹੈ?")
          : this.l("Who is the shortest?", "किसका कद सबसे कम है?", "ਕਿਸ ਦਾ ਕੱਦ ਸਭ ਤੋਂ ਘੱਟ ਹੈ?");
      case "MARKS":
        return top
          ? this.l("Who scored the highest marks?", "सबसे अधिक अंक किसने पाए?", "ਸਭ ਤੋਂ ਵੱਧ ਅੰਕ ਕਿਸ ਨੇ ਲਏ?")
          : this.l("Who scored the lowest marks?", "सबसे कम अंक किसने पाए?", "ਸਭ ਤੋਂ ਘੱਟ ਅੰਕ ਕਿਸ ਨੇ ਲਏ?");
      case "SPEED":
        return top
          ? this.l("Who is the fastest?", "सबसे तेज़ कौन है?", "ਸਭ ਤੋਂ ਤੇਜ਼ ਕੌਣ ਹੈ?")
          : this.l(
              "Who is the slowest?",
              "दौड़ पूरी करने में सबसे अधिक समय किसने लिया?",
              "ਦੌੜ ਪੂਰੀ ਕਰਨ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਸਮਾਂ ਕਿਸ ਨੇ ਲਿਆ?",
            );
      case "JOINING":
        return top
          ? this.l("Who joined the office first?", "सबसे पहले नौकरी किसने शुरू की?", "ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਨੌਕਰੀ ਕਿਸ ਨੇ ਸ਼ੁਰੂ ਕੀਤੀ?")
          : this.l("Who joined the office last?", "सबसे बाद में नौकरी किसने शुरू की?", "ਸਭ ਤੋਂ ਬਾਅਦ ਨੌਕਰੀ ਕਿਸ ਨੇ ਸ਼ੁਰੂ ਕੀਤੀ?");
      case "RATING":
        return top
          ? this.l("Who got the highest rating?", "सबसे ऊँची श्रेणी किसे मिली?", "ਸਭ ਤੋਂ ਉੱਚਾ ਦਰਜਾ ਕਿਸ ਨੂੰ ਮਿਲਿਆ?")
          : this.l("Who got the lowest rating?", "सबसे नीची श्रेणी किसे मिली?", "ਸਭ ਤੋਂ ਨੀਵਾਂ ਦਰਜਾ ਕਿਸ ਨੂੰ ਮਿਲਿਆ?");
      default:
        return top ? this.whoAt(1) : this.l("Who is in the last place?", "अंतिम स्थान पर कौन है?", "ਆਖਰੀ ਸਥਾਨ 'ਤੇ ਕੌਣ ਹੈ?");
    }
  }

  /** "So Aman is the tallest" (no full stop). */
  isEnd(name: string, top: boolean): string {
    const x = this.n(name);
    switch (this.kind) {
      case "HEIGHT":
        return top
          ? this.l(`${x} is the tallest`, `${x} का कद सबसे अधिक है`, `${x} ਦਾ ਕੱਦ ਸਭ ਤੋਂ ਵੱਧ ਹੈ`)
          : this.l(`${x} is the shortest`, `${x} का कद सबसे कम है`, `${x} ਦਾ ਕੱਦ ਸਭ ਤੋਂ ਘੱਟ ਹੈ`);
      case "MARKS":
        return top
          ? this.l(`${x} scored the highest marks`, `${x} ने सबसे अधिक अंक पाए`, `${x} ਨੇ ਸਭ ਤੋਂ ਵੱਧ ਅੰਕ ਲਏ`)
          : this.l(`${x} scored the lowest marks`, `${x} ने सबसे कम अंक पाए`, `${x} ਨੇ ਸਭ ਤੋਂ ਘੱਟ ਅੰਕ ਲਏ`);
      case "SPEED":
        return top
          ? this.l(`${x} is the fastest`, `${x} सबसे तेज़ है`, `${x} ਸਭ ਤੋਂ ਤੇਜ਼ ਹੈ`)
          : this.l(`${x} is the slowest`, `${x} ने सबसे अधिक समय लिया`, `${x} ਨੇ ਸਭ ਤੋਂ ਵੱਧ ਸਮਾਂ ਲਿਆ`);
      case "JOINING":
        return top
          ? this.l(`${x} joined first`, `${x} ने सबसे पहले नौकरी शुरू की`, `${x} ਨੇ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਨੌਕਰੀ ਸ਼ੁਰੂ ਕੀਤੀ`)
          : this.l(`${x} joined last`, `${x} ने सबसे बाद में नौकरी शुरू की`, `${x} ਨੇ ਸਭ ਤੋਂ ਬਾਅਦ ਨੌਕਰੀ ਸ਼ੁਰੂ ਕੀਤੀ`);
      case "RATING":
        return top
          ? this.l(`${x} got the highest rating`, `${x} को सबसे ऊँची श्रेणी मिली`, `${x} ਨੂੰ ਸਭ ਤੋਂ ਉੱਚਾ ਦਰਜਾ ਮਿਲਿਆ`)
          : this.l(`${x} got the lowest rating`, `${x} को सबसे नीची श्रेणी मिली`, `${x} ਨੂੰ ਸਭ ਤੋਂ ਨੀਵਾਂ ਦਰਜਾ ਮਿਲਿਆ`);
      default:
        return top ? this.isAt(name, 1) : this.l(`${x} is in the last place`, `${x} अंतिम स्थान पर है`, `${x} ਆਖਰੀ ਸਥਾਨ 'ਤੇ ਹੈ`);
    }
  }
}
