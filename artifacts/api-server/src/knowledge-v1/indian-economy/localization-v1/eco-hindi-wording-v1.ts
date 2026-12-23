/**
 * ECO-001 Hindi wording pass (23 Dec 2026).
 *
 * - Exam papers write "दूसरी पंचवर्षीय योजना", not the Sanskrit ordinal "द्वितीय". Only an ordinal
 *   that stands before a plan is changed.
 * - The chapter spelled the same word two ways (बाजार / बाज़ार, सेवाएं / सेवाएँ). One spelling is kept.
 */
const ORDINALS: Readonly<Record<string, string>> = {
  प्रथम: "पहली",
  द्वितीय: "दूसरी",
  तृतीय: "तीसरी",
  चतुर्थ: "चौथी",
  पंचम: "पाँचवीं",
  षष्ठ: "छठी",
  सप्तम: "सातवीं",
  अष्टम: "आठवीं",
  नवम: "नौवीं",
  दशम: "दसवीं",
  एकादश: "ग्यारहवीं",
  द्वादश: "बारहवीं",
};

const PATTERN = new RegExp(
  `(?<![\\u0900-\\u097F])(${Object.keys(ORDINALS).join("|")})(?= (?:पंचवर्षीय )?योजना)`,
  "gu",
);

const SPELLINGS: ReadonlyArray<readonly [RegExp, string]> = [
  [/(एं|यां)(?![\u0900-\u097F])/gu, ""],
  [/(?<![\u0900-\u097F])(ज|क|य|व|)हां(?![\u0900-\u097F])/gu, "$1हाँ"],
  [/गांव/gu, "गाँव"],
  [/(?<![\u0900-\u097F])पांच/gu, "पाँच"],
  [/ढांच/gu, "ढाँच"],
  [/पहुंच/gu, "पहुँच"],
  [/ऊंच/gu, "ऊँच"],
  [/महँग/gu, "महंग"],
  [/बांट/gu, "बाँट"],
  [/बंटव/gu, "बँटव"],
  [/गेहूं/gu, "गेहूँ"],
  [/बाजार/gu, "बाज़ार"],
  [/(?<![\u0900-\u097F])तेज(?=ी?(?![\u0900-\u097F]))/gu, "तेज़"],
  [/रिजर्व/gu, "रिज़र्व"],
  [/डिजाइन/gu, "डिज़ाइन"],
  [/दस्तावेज(?!\u093C)/gu, "दस्तावेज़"],
  [/कुजनेट्स/gu, "कुज़नेट्स"],
  [/बांड/gu, "बॉन्ड"],
];

export function applyEcoHindiWordingV1(text: string): string {
  let out = text.normalize("NFC").replace(PATTERN, (ordinal) => ORDINALS[ordinal]!);
  for (const [pattern, spelling] of SPELLINGS) {
    out = out.replace(pattern, (match, ...groups) =>
      spelling === "" ? `${match.slice(0, -1)}ँ` : spelling.replace("$1", String(groups[0] ?? "")),
    );
  }
  return out;
}

const apply = applyEcoHindiWordingV1;

export function applyEcoHindiWordingToQuestionV1<
  T extends { stem: string; options: readonly string[]; canonicalAnswer: string; explanation: string },
>(question: T): T {
  return {
    ...question,
    stem: apply(question.stem),
    options: question.options.map(apply),
    canonicalAnswer: apply(question.canonicalAnswer),
    explanation: apply(question.explanation),
  };
}
