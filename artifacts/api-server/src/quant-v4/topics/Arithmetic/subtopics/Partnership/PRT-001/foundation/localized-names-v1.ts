/**
 * Hindi / Punjabi surface fixes for PRT-001 learner text.
 *
 * 1. Partner names in native script. The shared Question Studio map
 *    (question-studio/localized-person-names.ts) does not know five of the
 *    twenty PRT partner names (Bharat, Mohit, Priya, Ritu, Vikas), so those
 *    stayed in Latin letters inside Devanagari / Gurmukhi sentences. The map
 *    below covers the full roster with the same spellings as the shared map.
 * 2. Verb agreement for women partners. The authored hi/pa stems use masculine
 *    intransitive verbs ("सोनिया ... आया", "ਨਿਸ਼ਾ ... ਜੁੜਿਆ"). When a woman partner
 *    is the subject of a clause, those verbs are switched to the feminine form.
 */
import type { Prt001Language } from "./types";

const NAMES: Record<string, { hi: string; pa: string; female: boolean }> = {
  Aman: { hi: "अमन", pa: "ਅਮਨ", female: false },
  Anjali: { hi: "अंजलि", pa: "ਅੰਜਲੀ", female: true },
  Arjun: { hi: "अर्जुन", pa: "ਅਰਜੁਨ", female: false },
  Bharat: { hi: "भरत", pa: "ਭਰਤ", female: false },
  Deepak: { hi: "दीपक", pa: "ਦੀਪਕ", female: false },
  Kabir: { hi: "कबीर", pa: "ਕਬੀਰ", female: false },
  Kiran: { hi: "किरण", pa: "ਕਿਰਨ", female: true },
  Meera: { hi: "मीरा", pa: "ਮੀਰਾ", female: true },
  Mohit: { hi: "मोहित", pa: "ਮੋਹਿਤ", female: false },
  Neha: { hi: "नेहा", pa: "ਨੇਹਾ", female: true },
  Nisha: { hi: "निशा", pa: "ਨਿਸ਼ਾ", female: true },
  Pooja: { hi: "पूजा", pa: "ਪੂਜਾ", female: true },
  Priya: { hi: "प्रिया", pa: "ਪ੍ਰਿਆ", female: true },
  Rahul: { hi: "राहुल", pa: "ਰਾਹੁਲ", female: false },
  Ravi: { hi: "रवि", pa: "ਰਵੀ", female: false },
  Ritu: { hi: "रितु", pa: "ਰਿਤੂ", female: true },
  Rohit: { hi: "रोहित", pa: "ਰੋਹਿਤ", female: false },
  Simran: { hi: "सिमरन", pa: "ਸਿਮਰਨ", female: true },
  Sonia: { hi: "सोनिया", pa: "ਸੋਨੀਆ", female: true },
  Vikas: { hi: "विकास", pa: "ਵਿਕਾਸ", female: false },
  Aarav: { hi: "आरव", pa: "ਆਰਵ", female: false },
  Abhay: { hi: "अभय", pa: "ਅਭੈ", female: false },
  Aditya: { hi: "आदित्य", pa: "ਆਦਿਤਿਆ", female: false },
  Ajay: { hi: "अजय", pa: "ਅਜੈ", female: false },
  Akash: { hi: "आकाश", pa: "ਆਕਾਸ਼", female: false },
  Anil: { hi: "अनिल", pa: "ਅਨਿਲ", female: false },
  Ankit: { hi: "अंकित", pa: "ਅੰਕਿਤ", female: false },
  Ashok: { hi: "अशोक", pa: "ਅਸ਼ੋਕ", female: false },
  Baldev: { hi: "बलदेव", pa: "ਬਲਦੇਵ", female: false },
  Chetan: { hi: "चेतन", pa: "ਚੇਤਨ", female: false },
  Dev: { hi: "देव", pa: "ਦੇਵ", female: false },
  Dhruv: { hi: "ध्रुव", pa: "ਧਰੁਵ", female: false },
  Gagan: { hi: "गगन", pa: "ਗਗਨ", female: false },
  Gaurav: { hi: "गौरव", pa: "ਗੌਰਵ", female: false },
  Gurpreet: { hi: "गुरप्रीत", pa: "ਗੁਰਪ੍ਰੀਤ", female: false },
  Harish: { hi: "हरीश", pa: "ਹਰੀਸ਼", female: false },
  Harjit: { hi: "हरजीत", pa: "ਹਰਜੀਤ", female: false },
  Imran: { hi: "इमरान", pa: "ਇਮਰਾਨ", female: false },
  Jasbir: { hi: "जसबीर", pa: "ਜਸਬੀਰ", female: false },
  Karan: { hi: "करण", pa: "ਕਰਨ", female: false },
  Kunal: { hi: "कुणाल", pa: "ਕੁਣਾਲ", female: false },
  Manoj: { hi: "मनोज", pa: "ਮਨੋਜ", female: false },
  Naveen: { hi: "नवीन", pa: "ਨਵੀਨ", female: false },
  Nikhil: { hi: "निखिल", pa: "ਨਿਖਿਲ", female: false },
  Nitin: { hi: "नितिन", pa: "ਨਿਤਿਨ", female: false },
  Pankaj: { hi: "पंकज", pa: "ਪੰਕਜ", female: false },
  Pranav: { hi: "प्रणव", pa: "ਪ੍ਰਣਵ", female: false },
  Raj: { hi: "राज", pa: "ਰਾਜ", female: false },
  Rakesh: { hi: "राकेश", pa: "ਰਾਕੇਸ਼", female: false },
  Rohan: { hi: "रोहन", pa: "ਰੋਹਨ", female: false },
  Sameer: { hi: "समीर", pa: "ਸਮੀਰ", female: false },
  Sandeep: { hi: "संदीप", pa: "ਸੰਦੀਪ", female: false },
  Sanjay: { hi: "संजय", pa: "ਸੰਜੈ", female: false },
  Sahil: { hi: "साहिल", pa: "ਸਾਹਿਲ", female: false },
  Tarun: { hi: "तरुण", pa: "ਤਰੁਣ", female: false },
  Vijay: { hi: "विजय", pa: "ਵਿਜੈ", female: false },
  Vinay: { hi: "विनय", pa: "ਵਿਨੈ", female: false },
  Yash: { hi: "यश", pa: "ਯਸ਼", female: false },
  Zaid: { hi: "ज़ैद", pa: "ਜ਼ੈਦ", female: false },
  Aarti: { hi: "आरती", pa: "ਆਰਤੀ", female: true },
  Aditi: { hi: "अदिति", pa: "ਅਦਿਤੀ", female: true },
  Alka: { hi: "अलका", pa: "ਅਲਕਾ", female: true },
  Anita: { hi: "अनीता", pa: "ਅਨੀਤਾ", female: true },
  Asha: { hi: "आशा", pa: "ਆਸ਼ਾ", female: true },
  Avni: { hi: "अवनि", pa: "ਅਵਨੀ", female: true },
  Bhavna: { hi: "भावना", pa: "ਭਾਵਨਾ", female: true },
  Diya: { hi: "दिया", pa: "ਦੀਆ", female: true },
  Divya: { hi: "दिव्या", pa: "ਦਿਵਿਆ", female: true },
  Farah: { hi: "फ़राह", pa: "ਫ਼ਰਾਹ", female: true },
  Geeta: { hi: "गीता", pa: "ਗੀਤਾ", female: true },
  Gurleen: { hi: "गुरलीन", pa: "ਗੁਰਲੀਨ", female: true },
  Harleen: { hi: "हरलीन", pa: "ਹਰਲੀਨ", female: true },
  Isha: { hi: "ईशा", pa: "ਈਸ਼ਾ", female: true },
  Jasleen: { hi: "जसलीन", pa: "ਜਸਲੀਨ", female: true },
  Jyoti: { hi: "ज्योति", pa: "ਜੋਤੀ", female: true },
  Kajal: { hi: "काजल", pa: "ਕਾਜਲ", female: true },
  Kavita: { hi: "कविता", pa: "ਕਵਿਤਾ", female: true },
  Komal: { hi: "कोमल", pa: "ਕੋਮਲ", female: true },
  Lakshmi: { hi: "लक्ष्मी", pa: "ਲਕਸ਼ਮੀ", female: true },
  Mahi: { hi: "माही", pa: "ਮਾਹੀ", female: true },
  Manpreet: { hi: "मनप्रीत", pa: "ਮਨਪ੍ਰੀਤ", female: true },
  Muskan: { hi: "मुस्कान", pa: "ਮੁਸਕਾਨ", female: true },
  Naina: { hi: "नैना", pa: "ਨੈਨਾ", female: true },
  Navneet: { hi: "नवनीत", pa: "ਨਵਨੀਤ", female: true },
  Pallavi: { hi: "पल्लवी", pa: "ਪੱਲਵੀ", female: true },
  Parul: { hi: "पारुल", pa: "ਪਾਰੁਲ", female: true },
  Preeti: { hi: "प्रीति", pa: "ਪ੍ਰੀਤੀ", female: true },
  Radha: { hi: "राधा", pa: "ਰਾਧਾ", female: true },
  Rani: { hi: "रानी", pa: "ਰਾਣੀ", female: true },
  Rekha: { hi: "रेखा", pa: "ਰੇਖਾ", female: true },
  Riya: { hi: "रिया", pa: "ਰੀਆ", female: true },
  Sakshi: { hi: "साक्षी", pa: "ਸਾਕਸ਼ੀ", female: true },
  Sara: { hi: "सारा", pa: "ਸਾਰਾ", female: true },
  Seema: { hi: "सीमा", pa: "ਸੀਮਾ", female: true },
  Shreya: { hi: "श्रेया", pa: "ਸ਼੍ਰੇਆ", female: true },
  Sneha: { hi: "स्नेहा", pa: "ਸਨੇਹਾ", female: true },
  Sunita: { hi: "सुनीता", pa: "ਸੁਨੀਤਾ", female: true },
  Tanya: { hi: "तान्या", pa: "ਤਾਨਿਆ", female: true },
  Vidya: { hi: "विद्या", pa: "ਵਿੱਦਿਆ", female: true },
  Zoya: { hi: "ज़ोया", pa: "ਜ਼ੋਇਆ", female: true },
};

const NAME_PATTERN = new RegExp(`(?<![A-Za-z])(${Object.keys(NAMES).join("|")})(?![A-Za-z])`, "g");

/** words after a name that show it is not the person doing the clause's action */
const NOT_PERSON = {
  hi: /^(?:को|का|की|के|से|में|पर)(?=$|[\s,;:।?])/u,
  pa: /^(?:ਨੂੰ|ਦਾ|ਦੀ|ਦੇ|ਤੋਂ|ਵਿੱਚ|ਉੱਤੇ)(?=$|[\s,;:।?])/u,
};
const CONJUNCTION = {
  hi: /(?<=\s)(?=(?:और|लेकिन|परंतु|किंतु|जबकि|तथा)\s)/u,
  pa: /(?<=\s)(?=(?:ਅਤੇ|ਪਰ|ਜਦਕਿ|ਜਦੋਂਕਿ)\s)/u,
};

/** masculine → feminine intransitive verb forms (longest first) */
const FEMININE: Record<"hi" | "pa", ReadonlyArray<readonly [RegExp, string]>> = {
  hi: [
    [/चला गया(?=$|[\s,;:।?])/u, "चली गई"],
    [/निकल गया(?=$|[\s,;:।?])/u, "निकल गई"],
    [/बाहर हो गया(?=$|[\s,;:।?])/u, "बाहर हो गई"],
    [/अलग हो गया(?=$|[\s,;:।?])/u, "अलग हो गई"],
    [/शामिल हुआ(?=$|[\s,;:।?])/u, "शामिल हुई"],
    [/बाहर हुआ(?=$|[\s,;:।?])/u, "बाहर हुई"],
    [/अलग हुआ(?=$|[\s,;:।?])/u, "अलग हुई"],
    [/जुड़ा(?=$|[\s,;:।?])/u, "जुड़ी"],
    [/निकला(?=$|[\s,;:।?])/u, "निकली"],
    [/आया(?=$|[\s,;:।?])/u, "आई"],
    [/रहा(?=$|[\s,;:।?])/u, "रही"],
    [/बाद गया(?=$|[\s,;:।?])/u, "बाद गई"],
    [/आता है/u, "आती है"],
    [/करता है/u, "करती है"],
    [/लेता है/u, "लेती है"],
    [/पाता है/u, "पाती है"],
    [/लगाता है/u, "लगाती है"],
    [/बनाता है/u, "बनाती है"],
  ],
  pa: [
    [/ਚਲਾ ਗਿਆ(?=$|[\s,;:।?])/u, "ਚਲੀ ਗਈ"],
    [/ਨਿਕਲ ਗਿਆ(?=$|[\s,;:।?])/u, "ਨਿਕਲ ਗਈ"],
    [/ਬਾਹਰ ਹੋ ਗਿਆ(?=$|[\s,;:।?])/u, "ਬਾਹਰ ਹੋ ਗਈ"],
    [/ਵੱਖ ਹੋ ਗਿਆ(?=$|[\s,;:।?])/u, "ਵੱਖ ਹੋ ਗਈ"],
    [/ਸ਼ਾਮਲ ਹੋਇਆ(?=$|[\s,;:।?])/u, "ਸ਼ਾਮਲ ਹੋਈ"],
    [/ਬਾਹਰ ਹੋਇਆ(?=$|[\s,;:।?])/u, "ਬਾਹਰ ਹੋਈ"],
    [/ਵੱਖ ਹੋਇਆ(?=$|[\s,;:।?])/u, "ਵੱਖ ਹੋਈ"],
    [/ਜੁੜਿਆ(?=$|[\s,;:।?])/u, "ਜੁੜੀ"],
    [/ਨਿਕਲਿਆ(?=$|[\s,;:।?])/u, "ਨਿਕਲੀ"],
    [/ਆਇਆ(?=$|[\s,;:।?])/u, "ਆਈ"],
    [/ਰਿਹਾ(?=$|[\s,;:।?])/u, "ਰਹੀ"],
    [/ਬਾਅਦ ਗਿਆ(?=$|[\s,;:।?])/u, "ਬਾਅਦ ਗਈ"],
    [/ਆਉਂਦਾ ਹੈ/u, "ਆਉਂਦੀ ਹੈ"],
    [/ਲੈਂਦਾ ਹੈ/u, "ਲੈਂਦੀ ਹੈ"],
    [/ਜੋੜਦਾ ਹੈ/u, "ਜੋੜਦੀ ਹੈ"],
    [/ਲਗਾਉਂਦਾ ਹੈ/u, "ਲਗਾਉਂਦੀ ਹੈ"],
    [/ਬਣਾਉਂਦਾ ਹੈ/u, "ਬਣਾਉਂਦੀ ਹੈ"],
    [/ਕਰਦਾ ਹੈ/u, "ਕਰਦੀ ਹੈ"],
  ],
};

/** "X ... के साथ और Y ... शामिल हुआ": two partners share one verb, so it becomes plural */
const COMPOUND_LEAD = { hi: /\sके साथ\s*$/u, pa: /\sਨਾਲ\s*$/u };
const PLURAL: Record<"hi" | "pa", ReadonlyArray<readonly [RegExp, string, string]>> = {
  hi: [
    [/शामिल हुआ(?=$|[\s,;:।?])/u, "शामिल हुए", "शामिल हुईं"],
    [/जुड़ा(?=$|[\s,;:।?])/u, "जुड़े", "जुड़ीं"],
    [/आया(?=$|[\s,;:।?])/u, "आए", "आईं"],
  ],
  pa: [
    [/ਸ਼ਾਮਲ ਹੋਇਆ(?=$|[\s,;:।?])/u, "ਸ਼ਾਮਲ ਹੋਏ", "ਸ਼ਾਮਲ ਹੋਈਆਂ"],
    [/ਜੁੜਿਆ(?=$|[\s,;:।?])/u, "ਜੁੜੇ", "ਜੁੜੀਆਂ"],
    [/ਆਇਆ(?=$|[\s,;:।?])/u, "ਆਏ", "ਆਈਆਂ"],
  ],
};
/** an unnamed partner ("the other partner") becomes the subject */
const OTHER_PARTNER = { hi: /दूसरा साझेदार/u, pa: /ਦੂਜਾ ਭਾਗੀਦਾਰ/u };
/** a clause about the ratio ("और लाभ अनुपात 8:7 रहा") keeps its masculine verb */
const RATIO_SUBJECT = { hi: /अनुपात/u, pa: /ਅਨੁਪਾਤ/u };

/** people (by gender) who act in a clause: names not followed by an object/possessive postposition */
function actors(clause: string, lang: "hi" | "pa"): boolean[] {
  const out: boolean[] = [];
  for (const match of clause.matchAll(NAME_PATTERN)) {
    const after = clause.slice(match.index! + match[0].length).trimStart();
    if (NOT_PERSON[lang].test(after)) continue;
    out.push(NAMES[match[1]!]!.female);
  }
  return out;
}

function feminize(clause: string, lang: "hi" | "pa"): string {
  let out = clause;
  for (const [pattern, feminine] of FEMININE[lang]) out = out.replace(new RegExp(pattern.source, "gu"), feminine);
  return out;
}

/** switch masculine intransitive verbs to feminine where the acting partner is a woman */
function agree(text: string, lang: "hi" | "pa"): string {
  // the acting partner carries over to later clauses and sentences without a named actor
  // ("... रितु बाद में जुड़ी। ... तो वह कितने महीने बाद शामिल हुई?")
  let last: boolean | null = null;
  const sentences = text.split(/(?<=[।?])/u);
  return sentences
    .map((sentence) => {
      return sentence
        .split(/(?<=;|,(?!\d))/u) // not inside ₹1,20,000
        .flatMap((part) => {
          const clauses = part.split(CONJUNCTION[lang]);
          return clauses.map((clause, i) => {
            const who = actors(clause, lang);
            const before = i > 0 ? clauses[i - 1]! : "";
            const lead = actors(before, lang);
            if (who.length === 1 && lead.length === 1 && COMPOUND_LEAD[lang].test(before)) {
              const allFemale = who[0]! && lead[0]!;
              let out = clause;
              for (const [pattern, plural, femalePlural] of PLURAL[lang]) {
                out = out.replace(new RegExp(pattern.source, "gu"), allFemale ? femalePlural : plural);
              }
              last = null;
              return out;
            }
            if (who.length === 1) last = who[0]!;
            else if (who.length > 1) last = null;
            else if (OTHER_PARTNER[lang].test(clause)) last = false;
            if (who.length === 0 && RATIO_SUBJECT[lang].test(clause)) return clause;
            return last === true ? feminize(clause, lang) : clause;
          });
        })
        .join("");
    })
    .join("");
}

/** Latin partner names → native script, and feminine verbs for women subjects (stems only). */
export function localizePrt001Stem(text: string, language: Prt001Language): string {
  // "(7Deepak - 5Simran)/5" reads as one word: show the multiplication
  const spaced = text.replace(new RegExp(`(\\d)(${Object.keys(NAMES).join("|")})(?![A-Za-z])`, "g"), "$1 × $2");
  if (language !== "hi" && language !== "pa") return spaced;
  return localizePrt001Names(agree(spaced, language), language);
}

export function localizePrt001Names(text: string, language: Prt001Language): string {
  if (language !== "hi" && language !== "pa") return text;
  return text.replace(NAME_PATTERN, (name) => NAMES[name]![language]);
}

/** the partner names this chapter uses, in Latin letters */
export const PRT_001_PERSON_NAMES: readonly string[] = Object.keys(NAMES);

/** one partner name in the learner's script */
export function prt001PersonName(name: string, language: Prt001Language): string {
  const entry = NAMES[name];
  if (!entry) throw new Error(`unknown PRT-001 partner name ${name}`);
  return language === "en" ? name : entry[language];
}
