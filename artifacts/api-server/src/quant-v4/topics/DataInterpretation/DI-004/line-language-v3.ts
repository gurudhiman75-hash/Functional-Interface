import type { Di004V2LinePoint, Di004V2TaskKind } from "./line-v2-types";

/**
 * DI-004 two-line graph: scenarios, stems and explanations written separately in
 * English, Hindi and Punjabi. Nothing here is translated from another language at
 * run time; each language has its own sentences built around its own grammar.
 *
 * Every scenario names real-looking things (showrooms, factory towns, bakeries,
 * colleges, rice exporters, bus routes) instead of "Company A" or "Series B".
 */
export type LineLanguage = "en" | "hi" | "pa";
export type Names = Readonly<{ en: string; hi: string; pa: string }>;
type Evidence = Readonly<Record<string, string | number>>;

const n = (en: string, hi: string, pa: string): Names => ({ en, hi, pa });

type EnPack = Readonly<{
  title: string; yAxis: string; unit: string;
  /** "number" or "quantity" */
  qty: string;
  /** what is counted, e.g. "two-wheelers" */
  noun: string;
  /** "how many more ___" e.g. "two-wheelers" or "tonnes of rice" */
  more: string;
  verb: string;
  /** "by Kapoor Motors", "at the Rajkot factory" */
  at: (name: string) => string;
  /** sentence subject, e.g. "Kapoor Motors" or "the Rajkot factory" */
  subj: (name: string) => string;
  /** legend label */
  label: (name: string) => string;
  /** "sell more two-wheelers than" */
  moreVerb: string;
  /** "by both showrooms" */
  both: string;
  those: string;
}>;

type IndicPack = Readonly<{
  title: string; yAxis: string; unit: string;
  qty: string;
  /** oblique noun phrase for one entity, ready for "की संख्या" */
  one: (name: string) => string;
  /** oblique noun phrase for both entities */
  two: (a: string, b: string) => string;
  label: (name: string) => string;
}>;

export type LineContext = Readonly<{
  id: string;
  periodKind: "YEAR" | "MONTH";
  names: readonly Names[];
  en: EnPack;
  hi: IndicPack;
  pa: IndicPack;
}>;

export const LINE_YEARS = ["2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"].map((y) => n(y, y, y));
export const LINE_MONTHS: readonly Names[] = [
  n("January", "जनवरी", "ਜਨਵਰੀ"), n("February", "फ़रवरी", "ਫ਼ਰਵਰੀ"), n("March", "मार्च", "ਮਾਰਚ"), n("April", "अप्रैल", "ਅਪ੍ਰੈਲ"),
  n("May", "मई", "ਮਈ"), n("June", "जून", "ਜੂਨ"), n("July", "जुलाई", "ਜੁਲਾਈ"), n("August", "अगस्त", "ਅਗਸਤ"),
  n("September", "सितंबर", "ਸਤੰਬਰ"), n("October", "अक्टूबर", "ਅਕਤੂਬਰ"), n("November", "नवंबर", "ਨਵੰਬਰ"), n("December", "दिसंबर", "ਦਸੰਬਰ"),
];

export const LINE_CONTEXTS: readonly LineContext[] = [
  {
    id: "ANNUAL_SALES",
    periodKind: "YEAR",
    names: [
      n("Kapoor Motors", "कपूर मोटर्स", "ਕਪੂਰ ਮੋਟਰਜ਼"), n("Bajwa Autos", "बाजवा ऑटोज़", "ਬਾਜਵਾ ਆਟੋਜ਼"),
      n("Sethi Motors", "सेठी मोटर्स", "ਸੇਠੀ ਮੋਟਰਜ਼"), n("Grewal Autos", "ग्रेवाल ऑटोज़", "ਗਰੇਵਾਲ ਆਟੋਜ਼"),
      n("Malhotra Motors", "मल्होत्रा मोटर्स", "ਮਲਹੋਤਰਾ ਮੋਟਰਜ਼"), n("Sandhu Autos", "संधू ऑटोज़", "ਸੰਧੂ ਆਟੋਜ਼"),
      n("Arora Motors", "अरोड़ा मोटर्स", "ਅਰੋੜਾ ਮੋਟਰਜ਼"), n("Gill Autos", "गिल ऑटोज़", "ਗਿੱਲ ਆਟੋਜ਼"),
      n("Chawla Motors", "चावला मोटर्स", "ਚਾਵਲਾ ਮੋਟਰਜ਼"), n("Dhillon Autos", "ढिल्लों ऑटोज़", "ਢਿੱਲੋਂ ਆਟੋਜ਼"),
      n("Bedi Motors", "बेदी मोटर्स", "ਬੇਦੀ ਮੋਟਰਜ਼"), n("Randhawa Autos", "रंधावा ऑटोज़", "ਰੰਧਾਵਾ ਆਟੋਜ਼"),
    ],
    en: {
      title: "Two-wheelers sold by two showrooms", yAxis: "Two-wheelers sold", unit: "two-wheelers",
      qty: "number", noun: "two-wheelers", more: "two-wheelers", verb: "sold",
      at: (x) => `by ${x}`, subj: (x) => x, label: (x) => x, moreVerb: "sell more two-wheelers than", both: "by both showrooms", those: "those",
    },
    hi: {
      title: "दो शोरूमों द्वारा बेचे गए दोपहिया वाहन", yAxis: "बेचे गए दोपहिया वाहन", unit: "दोपहिया वाहन", qty: "संख्या",
      one: (x) => `${x} द्वारा बेचे गए दोपहिया वाहनों`, two: (a, b) => `${a} और ${b} द्वारा बेचे गए दोपहिया वाहनों`, label: (x) => x,
    },
    pa: {
      title: "ਦੋ ਸ਼ੋਅਰੂਮਾਂ ਵੱਲੋਂ ਵੇਚੇ ਗਏ ਦੋਪਹੀਆ ਵਾਹਨ", yAxis: "ਵੇਚੇ ਗਏ ਦੋਪਹੀਆ ਵਾਹਨ", unit: "ਦੋਪਹੀਆ ਵਾਹਨ", qty: "ਗਿਣਤੀ",
      one: (x) => `${x} ਵੱਲੋਂ ਵੇਚੇ ਗਏ ਦੋਪਹੀਆ ਵਾਹਨਾਂ`, two: (a, b) => `${a} ਅਤੇ ${b} ਵੱਲੋਂ ਵੇਚੇ ਗਏ ਦੋਪਹੀਆ ਵਾਹਨਾਂ`, label: (x) => x,
    },
  },
  {
    id: "ANNUAL_PRODUCTION",
    periodKind: "YEAR",
    names: [
      n("Rajkot", "राजकोट", "ਰਾਜਕੋਟ"), n("Coimbatore", "कोयंबटूर", "ਕੋਇੰਬਟੂਰ"), n("Ludhiana", "लुधियाना", "ਲੁਧਿਆਣਾ"), n("Pune", "पुणे", "ਪੁਣੇ"),
      n("Jalandhar", "जालंधर", "ਜਲੰਧਰ"), n("Kolhapur", "कोल्हापुर", "ਕੋਲ੍ਹਾਪੁਰ"), n("Batala", "बटाला", "ਬਟਾਲਾ"), n("Nashik", "नासिक", "ਨਾਸਿਕ"),
      n("Phagwara", "फगवाड़ा", "ਫਗਵਾੜਾ"), n("Indore", "इंदौर", "ਇੰਦੌਰ"), n("Faridabad", "फ़रीदाबाद", "ਫ਼ਰੀਦਾਬਾਦ"), n("Hosur", "होसुर", "ਹੋਸੁਰ"),
    ],
    en: {
      title: "Water pumps made at two factories of a company", yAxis: "Water pumps made", unit: "water pumps",
      qty: "number", noun: "water pumps", more: "water pumps", verb: "made",
      at: (x) => `at the ${x} factory`, subj: (x) => `the ${x} factory`, label: (x) => `${x} factory`, moreVerb: "make more water pumps than", both: "at both factories", those: "those",
    },
    hi: {
      title: "एक कंपनी के दो कारखानों में बने पानी के पंप", yAxis: "बने पंप", unit: "पंप", qty: "संख्या",
      one: (x) => `${x} कारखाने में बने पंपों`, two: (a, b) => `${a} और ${b} कारखानों में बने पंपों`, label: (x) => `${x} कारखाना`,
    },
    pa: {
      title: "ਇੱਕ ਕੰਪਨੀ ਦੀਆਂ ਦੋ ਫੈਕਟਰੀਆਂ ਵਿੱਚ ਬਣੇ ਪਾਣੀ ਦੇ ਪੰਪ", yAxis: "ਬਣੇ ਪੰਪ", unit: "ਪੰਪ", qty: "ਗਿਣਤੀ",
      one: (x) => `${x} ਫੈਕਟਰੀ ਵਿੱਚ ਬਣੇ ਪੰਪਾਂ`, two: (a, b) => `${a} ਅਤੇ ${b} ਫੈਕਟਰੀਆਂ ਵਿੱਚ ਬਣੇ ਪੰਪਾਂ`, label: (x) => `${x} ਫੈਕਟਰੀ`,
    },
  },
  {
    id: "MONTHLY_ORDERS",
    periodKind: "MONTH",
    names: [
      n("Bansal Bakery", "बंसल बेकरी", "ਬਾਂਸਲ ਬੇਕਰੀ"), n("Mehta Bakers", "मेहता बेकर्स", "ਮਹਿਤਾ ਬੇਕਰਜ਼"),
      n("Goyal Bakery", "गोयल बेकरी", "ਗੋਇਲ ਬੇਕਰੀ"), n("Jain Bakers", "जैन बेकर्स", "ਜੈਨ ਬੇਕਰਜ਼"),
      n("Singla Bakery", "सिंगला बेकरी", "ਸਿੰਗਲਾ ਬੇਕਰੀ"), n("Mittal Bakers", "मित्तल बेकर्स", "ਮਿੱਤਲ ਬੇਕਰਜ਼"),
      n("Garg Bakery", "गर्ग बेकरी", "ਗਰਗ ਬੇਕਰੀ"), n("Kohli Bakers", "कोहली बेकर्स", "ਕੋਹਲੀ ਬੇਕਰਜ਼"),
      n("Suri Bakery", "सूरी बेकरी", "ਸੂਰੀ ਬੇਕਰੀ"), n("Verma Bakers", "वर्मा बेकर्स", "ਵਰਮਾ ਬੇਕਰਜ਼"),
      n("Khanna Bakery", "खन्ना बेकरी", "ਖੰਨਾ ਬੇਕਰੀ"), n("Puri Bakers", "पुरी बेकर्स", "ਪੁਰੀ ਬੇਕਰਜ਼"),
    ],
    en: {
      title: "Cakes sold by two bakeries", yAxis: "Cakes sold", unit: "cakes",
      qty: "number", noun: "cakes", more: "cakes", verb: "sold",
      at: (x) => `by ${x}`, subj: (x) => x, label: (x) => x, moreVerb: "sell more cakes than", both: "by both bakeries", those: "those",
    },
    hi: {
      title: "दो बेकरियों द्वारा बेचे गए केक", yAxis: "बेचे गए केक", unit: "केक", qty: "संख्या",
      one: (x) => `${x} द्वारा बेचे गए केकों`, two: (a, b) => `${a} और ${b} द्वारा बेचे गए केकों`, label: (x) => x,
    },
    pa: {
      title: "ਦੋ ਬੇਕਰੀਆਂ ਵੱਲੋਂ ਵੇਚੇ ਗਏ ਕੇਕ", yAxis: "ਵੇਚੇ ਗਏ ਕੇਕ", unit: "ਕੇਕ", qty: "ਗਿਣਤੀ",
      one: (x) => `${x} ਵੱਲੋਂ ਵੇਚੇ ਗਏ ਕੇਕਾਂ`, two: (a, b) => `${a} ਅਤੇ ${b} ਵੱਲੋਂ ਵੇਚੇ ਗਏ ਕੇਕਾਂ`, label: (x) => x,
    },
  },
  {
    id: "ANNUAL_ENROLMENT",
    periodKind: "YEAR",
    names: [
      n("Khalsa College", "खालसा कॉलेज", "ਖ਼ਾਲਸਾ ਕਾਲਜ"), n("Arya College", "आर्य कॉलेज", "ਆਰੀਆ ਕਾਲਜ"),
      n("Guru Nanak College", "गुरु नानक कॉलेज", "ਗੁਰੂ ਨਾਨਕ ਕਾਲਜ"), n("Mata Gujri College", "माता गुजरी कॉलेज", "ਮਾਤਾ ਗੁਜਰੀ ਕਾਲਜ"),
      n("Ramgarhia College", "रामगढ़िया कॉलेज", "ਰਾਮਗੜ੍ਹੀਆ ਕਾਲਜ"), n("Hindu College", "हिंदू कॉलेज", "ਹਿੰਦੂ ਕਾਲਜ"),
      n("Doaba College", "दोआबा कॉलेज", "ਦੋਆਬਾ ਕਾਲਜ"), n("Malwa College", "मालवा कॉलेज", "ਮਾਲਵਾ ਕਾਲਜ"),
      n("Baring College", "बेरिंग कॉलेज", "ਬੇਰਿੰਗ ਕਾਲਜ"), n("Govind College", "गोविंद कॉलेज", "ਗੋਬਿੰਦ ਕਾਲਜ"),
      n("Dayanand College", "दयानंद कॉलेज", "ਦਯਾਨੰਦ ਕਾਲਜ"), n("Nehru College", "नेहरू कॉलेज", "ਨਹਿਰੂ ਕਾਲਜ"),
    ],
    en: {
      title: "Students admitted to two colleges", yAxis: "Students admitted", unit: "students",
      qty: "number", noun: "students", more: "students", verb: "admitted",
      at: (x) => `to ${x}`, subj: (x) => x, label: (x) => x, moreVerb: "admit more students than", both: "to both colleges", those: "those",
    },
    hi: {
      title: "दो कॉलेजों में प्रवेश पाने वाले छात्र", yAxis: "प्रवेश पाने वाले छात्र", unit: "छात्र", qty: "संख्या",
      one: (x) => `${x} में प्रवेश पाने वाले छात्रों`, two: (a, b) => `${a} और ${b} में प्रवेश पाने वाले छात्रों`, label: (x) => x,
    },
    pa: {
      title: "ਦੋ ਕਾਲਜਾਂ ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀ", yAxis: "ਦਾਖ਼ਲ ਵਿਦਿਆਰਥੀ", unit: "ਵਿਦਿਆਰਥੀ", qty: "ਗਿਣਤੀ",
      one: (x) => `${x} ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ`, two: (a, b) => `${a} ਅਤੇ ${b} ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ`, label: (x) => x,
    },
  },
  {
    id: "ANNUAL_EXPORTS",
    periodKind: "YEAR",
    names: [
      n("Sidhu Rice Mills", "सिद्धू राइस मिल्स", "ਸਿੱਧੂ ਰਾਈਸ ਮਿੱਲਜ਼"), n("Bhullar Agro", "भुल्लर एग्रो", "ਭੁੱਲਰ ਐਗਰੋ"),
      n("Kalra Exports", "कालरा एक्सपोर्ट्स", "ਕਾਲੜਾ ਐਕਸਪੋਰਟਸ"), n("Mann Overseas", "मान ओवरसीज़", "ਮਾਨ ਓਵਰਸੀਜ਼"),
      n("Saini Agro", "सैनी एग्रो", "ਸੈਣੀ ਐਗਰੋ"), n("Brar Exports", "बराड़ एक्सपोर्ट्स", "ਬਰਾੜ ਐਕਸਪੋਰਟਸ"),
      n("Sodhi Rice Mills", "सोढ़ी राइस मिल्स", "ਸੋਢੀ ਰਾਈਸ ਮਿੱਲਜ਼"), n("Virk Agro", "विर्क एग्रो", "ਵਿਰਕ ਐਗਰੋ"),
      n("Toor Exports", "तूर एक्सपोर्ट्स", "ਤੂਰ ਐਕਸਪੋਰਟਸ"), n("Chahal Overseas", "चहल ओवरसीज़", "ਚਹਿਲ ਓਵਰਸੀਜ਼"),
      n("Bains Agro", "बैंस एग्रो", "ਬੈਂਸ ਐਗਰੋ"), n("Pannu Exports", "पन्नू एक्सपोर्ट्स", "ਪੰਨੂ ਐਕਸਪੋਰਟਸ"),
    ],
    en: {
      title: "Rice exported by two firms (in tonnes)", yAxis: "Rice exported (tonnes)", unit: "tonnes",
      qty: "quantity", noun: "rice", more: "tonnes of rice", verb: "exported",
      at: (x) => `by ${x}`, subj: (x) => x, label: (x) => x, moreVerb: "export more rice than", both: "by both firms", those: "that",
    },
    hi: {
      title: "दो फर्मों द्वारा निर्यात किया गया चावल (टन में)", yAxis: "निर्यात किया गया चावल (टन)", unit: "टन", qty: "मात्रा",
      one: (x) => `${x} द्वारा निर्यात किए गए चावल`, two: (a, b) => `${a} और ${b} द्वारा निर्यात किए गए चावल`, label: (x) => x,
    },
    pa: {
      title: "ਦੋ ਫਰਮਾਂ ਵੱਲੋਂ ਨਿਰਯਾਤ ਕੀਤੇ ਚੌਲ (ਟਨਾਂ ਵਿੱਚ)", yAxis: "ਨਿਰਯਾਤ ਕੀਤੇ ਚੌਲ (ਟਨ)", unit: "ਟਨ", qty: "ਮਾਤਰਾ",
      one: (x) => `${x} ਵੱਲੋਂ ਨਿਰਯਾਤ ਕੀਤੇ ਚੌਲਾਂ`, two: (a, b) => `${a} ਅਤੇ ${b} ਵੱਲੋਂ ਨਿਰਯਾਤ ਕੀਤੇ ਚੌਲਾਂ`, label: (x) => x,
    },
  },
  {
    id: "MONTHLY_PASSENGERS",
    periodKind: "MONTH",
    names: [
      n("Shimla", "शिमला", "ਸ਼ਿਮਲਾ"), n("Manali", "मनाली", "ਮਨਾਲੀ"), n("Dharamshala", "धर्मशाला", "ਧਰਮਸ਼ਾਲਾ"), n("Jammu", "जम्मू", "ਜੰਮੂ"),
      n("Dehradun", "देहरादून", "ਦੇਹਰਾਦੂਨ"), n("Haridwar", "हरिद्वार", "ਹਰਿਦੁਆਰ"), n("Jaipur", "जयपुर", "ਜੈਪੁਰ"), n("Agra", "आगरा", "ਆਗਰਾ"),
      n("Amritsar", "अमृतसर", "ਅੰਮ੍ਰਿਤਸਰ"), n("Delhi", "दिल्ली", "ਦਿੱਲੀ"), n("Bathinda", "बठिंडा", "ਬਠਿੰਡਾ"), n("Pathankot", "पठानकोट", "ਪਠਾਨਕੋਟ"),
    ],
    en: {
      title: "Passengers carried by buses on two routes from Chandigarh", yAxis: "Passengers", unit: "passengers",
      qty: "number", noun: "passengers", more: "passengers", verb: "carried",
      at: (x) => `on the ${x} route`, subj: (x) => `the ${x} route`, label: (x) => `${x} route`, moreVerb: "carry more passengers than", both: "on both routes", those: "those",
    },
    hi: {
      title: "चंडीगढ़ से दो मार्गों पर बसों में यात्रा करने वाले यात्री", yAxis: "यात्री", unit: "यात्री", qty: "संख्या",
      one: (x) => `${x} मार्ग पर यात्रा करने वाले यात्रियों`, two: (a, b) => `${a} और ${b} मार्गों पर यात्रा करने वाले यात्रियों`, label: (x) => `${x} मार्ग`,
    },
    pa: {
      title: "ਚੰਡੀਗੜ੍ਹ ਤੋਂ ਦੋ ਰੂਟਾਂ ਉੱਤੇ ਬੱਸਾਂ ਵਿੱਚ ਸਫ਼ਰ ਕਰਨ ਵਾਲੇ ਯਾਤਰੀ", yAxis: "ਯਾਤਰੀ", unit: "ਯਾਤਰੀ", qty: "ਗਿਣਤੀ",
      one: (x) => `${x} ਰੂਟ ਉੱਤੇ ਸਫ਼ਰ ਕਰਨ ਵਾਲੇ ਯਾਤਰੀਆਂ`, two: (a, b) => `${a} ਅਤੇ ${b} ਰੂਟਾਂ ਉੱਤੇ ਸਫ਼ਰ ਕਰਨ ਵਾਲੇ ਯਾਤਰੀਆਂ`, label: (x) => `${x} ਰੂਟ`,
    },
  },
];

/** Twelve name pairs per scenario: each name is paired with the name five places on. */
export function linePairs(context: LineContext): readonly (readonly [number, number])[] {
  return context.names.map((_name, index) => [index, (index + 5) % context.names.length] as const);
}

/** Six consecutive periods, three possible windows per scenario. */
export function linePeriodSets(context: LineContext): readonly (readonly Names[])[] {
  if (context.periodKind === "YEAR") return [LINE_YEARS.slice(2, 8), LINE_YEARS.slice(3, 9), LINE_YEARS.slice(4, 10)];
  return [LINE_MONTHS.slice(0, 6), LINE_MONTHS.slice(3, 9), LINE_MONTHS.slice(6, 12)];
}

export function lineContext(id: string): LineContext {
  const context = LINE_CONTEXTS.find((item) => item.id === id);
  if (!context) throw new Error(`DI-004 line language: unknown context ${id}.`);
  return context;
}

/** Find the Names entry behind an English series label or period. */
function nameOf(context: LineContext, english: string): Names {
  const hit = context.names.find((item) => context.en.label(item.en) === english || item.en === english);
  if (!hit) throw new Error(`DI-004 line language: unknown series '${english}' in ${context.id}.`);
  return hit;
}

export function linePeriod(english: string, language: LineLanguage): string {
  const hit = [...LINE_YEARS, ...LINE_MONTHS].find((item) => item.en === english);
  if (!hit) return english;
  return hit[language];
}

export function lineSeriesLabel(contextId: string, englishLabel: string, language: LineLanguage): string {
  const context = lineContext(contextId);
  const names = nameOf(context, englishLabel);
  return language === "en" ? context.en.label(names.en) : context[language].label(names[language]);
}

export function lineStimulusText(contextId: string, language: LineLanguage) {
  const context = lineContext(contextId);
  const p = context[language];
  const instruction = language === "en"
    ? "Study the line graph and answer the questions that follow."
    : language === "hi"
      ? "दिए गए रेखा-ग्राफ़ का अध्ययन कीजिए और नीचे दिए प्रश्नों के उत्तर दीजिए।"
      : "ਦਿੱਤੇ ਗਏ ਰੇਖਾ-ਗ੍ਰਾਫ਼ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ ਅਤੇ ਹੇਠਲੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।";
  return { title: p.title, yAxisLabel: p.yAxis, unitLabel: p.unit, instruction };
}

// ---------------------------------------------------------------------------
// Arithmetic helpers shared by stems and explanations
// ---------------------------------------------------------------------------

function gcd(a: number, b: number): number { return b === 0 ? Math.abs(a) : gcd(b, a % b); }
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const exactPercent = (num: number, den: number) => (num * 100) % den === 0;
const decimal = (value: number) => (Math.round(value * 100) / 100).toString();

type Facts = Readonly<{
  A: readonly number[]; B: readonly number[]; totalA: number; totalB: number;
  periods: readonly string[];
}>;

function facts(points: readonly Di004V2LinePoint[]): Facts {
  const A = points.map((point) => point.seriesA);
  const B = points.map((point) => point.seriesB);
  return { A, B, totalA: A.reduce((s, v) => s + v, 0), totalB: B.reduce((s, v) => s + v, 0), periods: points.map((point) => point.period) };
}

/** Whether the answer to a question is a whole number, so no "approximately" is needed. */
export function lineAnswerIsExact(kind: Di004V2TaskKind, points: readonly Di004V2LinePoint[], e: Evidence): boolean {
  const f = facts(points);
  const series = (code: unknown) => (code === "A" ? f.A : f.B);
  switch (kind) {
    case "THREE_PERIOD_AVERAGE": {
      const start = Number(e.startIndex);
      const values = series(e.seriesCode).slice(start, start + 3);
      return values.reduce((s, v) => s + v, 0) % 3 === 0;
    }
    case "CONSECUTIVE_PERCENT_INCREASE": {
      const values = series(e.seriesCode);
      const from = values[Number(e.fromIndex)]!;
      const to = values[Number(e.toIndex)]!;
      return exactPercent(to - from, from);
    }
    case "COMBINED_PERIOD_PERCENT_EXCESS": {
      const big = f.A[Number(e.largerIndex)]! + f.B[Number(e.largerIndex)]!;
      const small = f.A[Number(e.smallerIndex)]! + f.B[Number(e.smallerIndex)]!;
      return exactPercent(big - small, small);
    }
    case "TOTAL_SERIES_PERCENT_EXCESS": {
      const big = Math.max(f.totalA, f.totalB);
      const small = Math.min(f.totalA, f.totalB);
      return exactPercent(big - small, small);
    }
    default:
      return true;
  }
}

type Ctx = Readonly<{
  context: LineContext; language: LineLanguage; f: Facts;
  /** display labels in this language */
  label: readonly [string, string];
  /** raw names (for at/one) in this language */
  raw: readonly [string, string];
  period: (index: number) => string;
  list: (indexes: readonly number[]) => string;
  pw: string; pws: string;
}>;

function ctx(contextId: string, language: LineLanguage, points: readonly Di004V2LinePoint[], seriesLabels: readonly [string, string]): Ctx {
  const context = lineContext(contextId);
  const names = [nameOf(context, seriesLabels[0]), nameOf(context, seriesLabels[1])] as const;
  const raw = [names[0][language], names[1][language]] as const;
  const label = [lineSeriesLabel(contextId, seriesLabels[0], language), lineSeriesLabel(contextId, seriesLabels[1], language)] as const;
  const f = facts(points);
  const period = (index: number) => linePeriod(f.periods[index]!, language);
  const and = language === "en" ? "and" : language === "hi" ? "और" : "ਅਤੇ";
  const list = (indexes: readonly number[]) => {
    const items = indexes.map(period);
    return items.length === 1 ? items[0]! : `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
  };
  const year = context.periodKind === "YEAR";
  const pw = language === "en" ? (year ? "year" : "month") : language === "hi" ? (year ? "वर्ष" : "महीने") : (year ? "ਸਾਲ" : "ਮਹੀਨੇ");
  const pws = language === "en" ? (year ? "years" : "months") : language === "hi" ? (year ? "वर्षों" : "महीनों") : (year ? "ਸਾਲਾਂ" : "ਮਹੀਨਿਆਂ");
  return { context, language, f, label, raw, period, list, pw, pws };
}

// ---------------------------------------------------------------------------
// Stems: three wordings per question type and language
// ---------------------------------------------------------------------------

export function lineStems(
  kind: Di004V2TaskKind,
  language: LineLanguage,
  contextId: string,
  points: readonly Di004V2LinePoint[],
  seriesLabels: readonly [string, string],
  e: Evidence,
): readonly [string, string, string] {
  const c = ctx(contextId, language, points, seriesLabels);
  const { f, period, list, pw, pws } = c;
  const exact = lineAnswerIsExact(kind, points, e);
  const en = c.context.en;
  const hi = c.context.hi;
  const pa = c.context.pa;
  const [x, y] = c.raw;
  const at = (i: number) => en.at(c.raw[i]!);
  const subj = (i: number) => en.subj(c.raw[i]!);
  const one = (i: number) => (language === "hi" ? hi : pa).one(c.raw[i]!);
  const two = () => (language === "hi" ? hi : pa).two(x, y);
  const q = language === "hi" ? hi.qty : pa.qty;
  const L = (eng: readonly [string, string, string], hin: readonly [string, string, string], pun: readonly [string, string, string]) =>
    language === "en" ? eng : language === "hi" ? hin : pun;
  const apEn = exact ? "" : "approximate ";
  const whatEn = exact ? "what" : "approximately what";
  const apHi = exact ? "" : "लगभग ";
  const apPa = exact ? "" : "ਲਗਭਗ ";
  const seriesIndex = (code: unknown) => (code === "A" ? 0 : 1);
  const bigFirst = (i: number) => (f.A[i]! >= f.B[i]! ? [0, 1] as const : [1, 0] as const);

  switch (kind) {
    case "CROSS_SERIES_DIFFERENCE": {
      const i = Number(e.targetIndex);
      const p = period(i);
      const [big, small] = bigFirst(i);
      return L(
        [
          `What is the difference between the ${en.qty} of ${en.noun} ${en.verb} ${at(0)} and ${at(1)} in ${p}?`,
          `In ${p}, how many more ${en.more} were ${en.verb} ${at(big)} than ${at(small)}?`,
          `By how many ${en.unit} did the ${en.noun} ${en.verb} ${at(0)} and ${at(1)} differ in ${p}?`,
        ],
        [
          `${p} में ${two()} की ${q} में कितना अंतर था?`,
          `${p} में ${one(big)} की ${q}, ${one(small)} की ${q} से कितनी अधिक थी?`,
          `${p} में ${one(0)} और ${one(1)} की ${q} का अंतर कितना था?`,
        ],
        [
          `${p} ਵਿੱਚ ${two()} ਦੀ ${q} ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਸੀ?`,
          `${p} ਵਿੱਚ ${one(big)} ਦੀ ${q}, ${one(small)} ਦੀ ${q} ਨਾਲੋਂ ਕਿੰਨੀ ਵੱਧ ਸੀ?`,
          `${p} ਵਿੱਚ ${one(0)} ਅਤੇ ${one(1)} ਦੀ ${q} ਦਾ ਅੰਤਰ ਕਿੰਨਾ ਸੀ?`,
        ],
      );
    }
    case "COMBINED_PERIOD_TOTAL": {
      const p = period(Number(e.targetIndex));
      return L(
        [
          `How many ${en.more} were ${en.verb} ${at(0)} and ${at(1)} together in ${p}?`,
          `What was the total ${en.qty} of ${en.noun} ${en.verb} ${en.both} in ${p}?`,
          `In ${p}, what was the combined ${en.qty} of ${en.noun} ${en.verb} ${at(0)} and ${at(1)}?`,
        ],
        [
          `${p} में ${two()} की कुल ${q} कितनी थी?`,
          `${p} में ${two()} की ${q} का योग कितना था?`,
          `${p} में ${one(0)} और ${one(1)} की ${q} मिलाकर कितनी थी?`,
        ],
        [
          `${p} ਵਿੱਚ ${two()} ਦੀ ਕੁੱਲ ${q} ਕਿੰਨੀ ਸੀ?`,
          `${p} ਵਿੱਚ ${two()} ਦੀ ${q} ਦਾ ਜੋੜ ਕਿੰਨਾ ਸੀ?`,
          `${p} ਵਿੱਚ ${one(0)} ਅਤੇ ${one(1)} ਦੀ ${q} ਮਿਲਾ ਕੇ ਕਿੰਨੀ ਸੀ?`,
        ],
      );
    }
    case "FIRST_OVERTAKE_PERIOD":
      return L(
        [
          `In which ${pw} did ${subj(0)} first ${en.moreVerb} ${subj(1)}?`,
          `${capital(subj(1))} was ahead at the start. In which ${pw} did ${subj(0)} first ${en.moreVerb} ${subj(1)}?`,
          `Going ${pw} by ${pw}, when did the ${en.qty} of ${en.noun} ${en.verb} ${at(0)} first exceed ${en.those} ${en.verb} ${at(1)}?`,
        ],
        [
          `किस ${pw} में ${one(0)} की ${q} पहली बार ${one(1)} की ${q} से अधिक हुई?`,
          `शुरुआत में ${one(1)} की ${q} अधिक थी। किस ${pw} में ${one(0)} की ${q} पहली बार उससे आगे निकली?`,
          `${pws} को क्रम से देखें तो ${one(0)} की ${q} पहली बार किस ${pw} में ${one(1)} की ${q} से अधिक हुई?`,
        ],
        [
          `ਕਿਹੜੇ ${pw} ਵਿੱਚ ${one(0)} ਦੀ ${q} ਪਹਿਲੀ ਵਾਰ ${one(1)} ਦੀ ${q} ਨਾਲੋਂ ਵੱਧ ਹੋਈ?`,
          `ਸ਼ੁਰੂ ਵਿੱਚ ${one(1)} ਦੀ ${q} ਵੱਧ ਸੀ। ਕਿਹੜੇ ${pw} ਵਿੱਚ ${one(0)} ਦੀ ${q} ਪਹਿਲੀ ਵਾਰ ਉਸ ਤੋਂ ਅੱਗੇ ਨਿਕਲੀ?`,
          `${pws} ਨੂੰ ਲੜੀਵਾਰ ਵੇਖੀਏ ਤਾਂ ${one(0)} ਦੀ ${q} ਪਹਿਲੀ ਵਾਰ ਕਿਹੜੇ ${pw} ਵਿੱਚ ${one(1)} ਦੀ ${q} ਨਾਲੋਂ ਵੱਧ ਹੋਈ?`,
        ],
      );
    case "CLOSEST_LINES_PERIOD":
      return L(
        [
          `In which ${pw} was the difference between the ${en.qty} of ${en.noun} ${en.verb} ${at(0)} and ${at(1)} the smallest?`,
          `In which ${pw} was the ${en.qty} of ${en.noun} ${en.verb} ${at(0)} closest to ${en.those} ${en.verb} ${at(1)}?`,
          `In which ${pw} did ${subj(0)} and ${subj(1)} have the smallest gap in ${en.noun} ${en.verb}?`,
        ],
        [
          `किस ${pw} में ${two()} की ${q} का अंतर सबसे कम था?`,
          `किस ${pw} में ${one(0)} और ${one(1)} की ${q} एक-दूसरे के सबसे करीब थी?`,
          `किस ${pw} में ${c.label[0]} और ${c.label[1]} के आँकड़ों में सबसे कम अंतर था?`,
        ],
        [
          `ਕਿਹੜੇ ${pw} ਵਿੱਚ ${two()} ਦੀ ${q} ਦਾ ਅੰਤਰ ਸਭ ਤੋਂ ਘੱਟ ਸੀ?`,
          `ਕਿਹੜੇ ${pw} ਵਿੱਚ ${one(0)} ਅਤੇ ${one(1)} ਦੀ ${q} ਇੱਕ-ਦੂਜੇ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਸੀ?`,
          `ਕਿਹੜੇ ${pw} ਵਿੱਚ ${c.label[0]} ਅਤੇ ${c.label[1]} ਦੇ ਅੰਕੜਿਆਂ ਵਿੱਚ ਸਭ ਤੋਂ ਘੱਟ ਅੰਤਰ ਸੀ?`,
        ],
      );
    case "THREE_PERIOD_AVERAGE": {
      const s = seriesIndex(e.seriesCode);
      const start = Number(e.startIndex);
      const [p1, p2, p3] = [period(start), period(start + 1), period(start + 2)];
      return L(
        [
          `What was the ${apEn}average ${en.qty} of ${en.noun} ${en.verb} ${at(s)} per ${pw} from ${p1} to ${p3}?`,
          `${exact ? "On" : "Approximately, on"} average, how many ${en.more} were ${en.verb} ${at(s)} per ${pw} in ${p1}, ${p2} and ${p3}?`,
          `Taking ${p1}, ${p2} and ${p3} together, what was the ${apEn}average ${en.qty} of ${en.noun} ${en.verb} ${at(s)} per ${pw}?`,
        ],
        [
          `${p1} से ${p3} तक ${one(s)} की ${apHi}औसत ${q} प्रति ${pw} कितनी थी?`,
          `${p1}, ${p2} और ${p3} में ${one(s)} की ${apHi}औसत ${q} कितनी थी?`,
          `इन तीन ${pws} (${p1}, ${p2}, ${p3}) में ${one(s)} की ${apHi}औसत ${q} कितनी रही?`,
        ],
        [
          `${p1} ਤੋਂ ${p3} ਤੱਕ ${one(s)} ਦੀ ${apPa}ਔਸਤ ${q} ਪ੍ਰਤੀ ${pw} ਕਿੰਨੀ ਸੀ?`,
          `${p1}, ${p2} ਅਤੇ ${p3} ਵਿੱਚ ${one(s)} ਦੀ ${apPa}ਔਸਤ ${q} ਕਿੰਨੀ ਸੀ?`,
          `ਇਨ੍ਹਾਂ ਤਿੰਨ ${pws} (${p1}, ${p2}, ${p3}) ਵਿੱਚ ${one(s)} ਦੀ ${apPa}ਔਸਤ ${q} ਕਿੰਨੀ ਰਹੀ?`,
        ],
      );
    }
    case "CONSECUTIVE_PERCENT_INCREASE": {
      const s = seriesIndex(e.seriesCode);
      const [p1, p2] = [period(Number(e.fromIndex)), period(Number(e.toIndex))];
      return L(
        [
          `By ${whatEn} percent did the ${en.qty} of ${en.noun} ${en.verb} ${at(s)} increase from ${p1} to ${p2}?`,
          `The ${en.qty} of ${en.noun} ${en.verb} ${at(s)} rose from ${p1} to ${p2}. What was the ${apEn}percentage increase?`,
          `What was the ${apEn}percentage rise in the ${en.qty} of ${en.noun} ${en.verb} ${at(s)} in ${p2} over ${p1}?`,
        ],
        [
          `${p1} से ${p2} तक ${one(s)} की ${q} में ${apHi}कितने प्रतिशत की वृद्धि हुई?`,
          `${p2} में ${one(s)} की ${q}, ${p1} की तुलना में ${apHi}कितने प्रतिशत अधिक थी?`,
          `${p1} को आधार मानें तो ${p2} में ${one(s)} की ${q} ${apHi}कितने प्रतिशत बढ़ी?`,
        ],
        [
          `${p1} ਤੋਂ ${p2} ਤੱਕ ${one(s)} ਦੀ ${q} ਵਿੱਚ ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ ਹੋਇਆ?`,
          `${p2} ਵਿੱਚ ${one(s)} ਦੀ ${q}, ${p1} ਦੇ ਮੁਕਾਬਲੇ ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`,
          `${p1} ਨੂੰ ਆਧਾਰ ਮੰਨੀਏ ਤਾਂ ${p2} ਵਿੱਚ ${one(s)} ਦੀ ${q} ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ?`,
        ],
      );
    }
    case "TWO_PERIOD_SERIES_RATIO": {
      const [p1, p2] = [period(Number(e.firstIndex)), period(Number(e.secondIndex))];
      return L(
        [
          `What is the ratio of the ${en.qty} of ${en.noun} ${en.verb} ${at(0)} to ${en.those} ${en.verb} ${at(1)} in ${p1} and ${p2} taken together?`,
          `Taking ${p1} and ${p2} together, what is the ratio of the ${en.noun} ${en.verb} ${at(0)} to ${en.those} ${en.verb} ${at(1)}?`,
          `In ${p1} and ${p2} combined, in what ratio were ${en.noun} ${en.verb} ${at(0)} and ${at(1)}?`,
        ],
        [
          `${p1} और ${p2} को मिलाकर, ${one(0)} की कुल ${q} का ${one(1)} की कुल ${q} से अनुपात क्या है?`,
          `${p1} और ${p2} में ${one(0)} और ${one(1)} की कुल ${q} किस अनुपात में थी?`,
          `${p1} तथा ${p2} दोनों ${pws} में ${c.label[0]} और ${c.label[1]} के कुल आँकड़ों का अनुपात क्या है?`,
        ],
        [
          `${p1} ਅਤੇ ${p2} ਨੂੰ ਮਿਲਾ ਕੇ, ${one(0)} ਦੀ ਕੁੱਲ ${q} ਦਾ ${one(1)} ਦੀ ਕੁੱਲ ${q} ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
          `${p1} ਅਤੇ ${p2} ਵਿੱਚ ${one(0)} ਅਤੇ ${one(1)} ਦੀ ਕੁੱਲ ${q} ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਸੀ?`,
          `${p1} ਅਤੇ ${p2} ਦੋਵਾਂ ${pws} ਵਿੱਚ ${c.label[0]} ਅਤੇ ${c.label[1]} ਦੇ ਕੁੱਲ ਅੰਕੜਿਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
        ],
      );
    }
    case "TWO_PERIOD_COMBINED_TOTAL": {
      const [p1, p2] = [period(Number(e.firstIndex)), period(Number(e.secondIndex))];
      return L(
        [
          `How many ${en.more} were ${en.verb} ${at(0)} and ${at(1)} together in ${p1} and ${p2}?`,
          `What was the total ${en.qty} of ${en.noun} ${en.verb} ${en.both} in ${p1} and ${p2}?`,
          `In ${p1} and ${p2} combined, what was the total ${en.qty} of ${en.noun} ${en.verb} ${en.both}?`,
        ],
        [
          `${p1} और ${p2} में ${two()} की कुल ${q} कितनी थी?`,
          `${p1} और ${p2} दोनों ${pws} में ${two()} की ${q} का योग कितना था?`,
          `${two()} की ${q} ${p1} और ${p2} में मिलाकर कितनी थी?`,
        ],
        [
          `${p1} ਅਤੇ ${p2} ਵਿੱਚ ${two()} ਦੀ ਕੁੱਲ ${q} ਕਿੰਨੀ ਸੀ?`,
          `${p1} ਅਤੇ ${p2} ਦੋਵਾਂ ${pws} ਵਿੱਚ ${two()} ਦੀ ${q} ਦਾ ਜੋੜ ਕਿੰਨਾ ਸੀ?`,
          `${two()} ਦੀ ${q} ${p1} ਅਤੇ ${p2} ਵਿੱਚ ਮਿਲਾ ਕੇ ਕਿੰਨੀ ਸੀ?`,
        ],
      );
    }
    case "TOTAL_SERIES_RATIO":
      return L(
        [
          `What is the ratio of the total ${en.qty} of ${en.noun} ${en.verb} ${at(0)} to ${en.those} ${en.verb} ${at(1)} over the six ${pws}?`,
          `Over all six ${pws}, what is the ratio of the ${en.noun} ${en.verb} ${at(0)} to ${en.those} ${en.verb} ${at(1)}?`,
          `Taking all six ${pws} together, in what ratio were ${en.noun} ${en.verb} ${at(0)} and ${at(1)}?`,
        ],
        [
          `छहों ${pws} में ${one(0)} की कुल ${q} का ${one(1)} की कुल ${q} से अनुपात क्या है?`,
          `सभी छह ${pws} को मिलाकर ${one(0)} और ${one(1)} की ${q} किस अनुपात में थी?`,
          `छह ${pws} के कुल आँकड़ों के आधार पर ${c.label[0]} और ${c.label[1]} का अनुपात क्या है?`,
        ],
        [
          `ਛੇ ${pws} ਵਿੱਚ ${one(0)} ਦੀ ਕੁੱਲ ${q} ਦਾ ${one(1)} ਦੀ ਕੁੱਲ ${q} ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
          `ਸਾਰੇ ਛੇ ${pws} ਨੂੰ ਮਿਲਾ ਕੇ ${one(0)} ਅਤੇ ${one(1)} ਦੀ ${q} ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਸੀ?`,
          `ਛੇ ${pws} ਦੇ ਕੁੱਲ ਅੰਕੜਿਆਂ ਅਨੁਸਾਰ ${c.label[0]} ਅਤੇ ${c.label[1]} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
        ],
      );
    case "COMBINED_PERIOD_PERCENT_EXCESS": {
      const [pL, pS] = [period(Number(e.largerIndex)), period(Number(e.smallerIndex))];
      return L(
        [
          `By ${whatEn} percent was the total ${en.qty} of ${en.noun} ${en.verb} ${en.both} in ${pL} more than in ${pS}?`,
          `Taking both together, by ${whatEn} percent did the ${en.qty} of ${en.noun} ${en.verb} ${at(0)} and ${at(1)} in ${pL} exceed ${en.those} in ${pS}?`,
          `The combined ${en.qty} of ${en.noun} ${en.verb} ${en.both} was higher in ${pL} than in ${pS}. By ${whatEn} percent was it higher?`,
        ],
        [
          `${pL} में ${two()} की कुल ${q}, ${pS} की तुलना में ${apHi}कितने प्रतिशत अधिक थी?`,
          `${two()} की कुल ${q} ${pS} की तुलना में ${pL} में ${apHi}कितने प्रतिशत अधिक रही?`,
          `${pS} को आधार मानें तो ${pL} में ${two()} की कुल ${q} ${apHi}कितने प्रतिशत अधिक थी?`,
        ],
        [
          `${pL} ਵਿੱਚ ${two()} ਦੀ ਕੁੱਲ ${q}, ${pS} ਦੇ ਮੁਕਾਬਲੇ ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`,
          `${two()} ਦੀ ਕੁੱਲ ${q} ${pS} ਦੇ ਮੁਕਾਬਲੇ ${pL} ਵਿੱਚ ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਰਹੀ?`,
          `${pS} ਨੂੰ ਆਧਾਰ ਮੰਨੀਏ ਤਾਂ ${pL} ਵਿੱਚ ${two()} ਦੀ ਕੁੱਲ ${q} ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`,
        ],
      );
    }
    case "TOTAL_SERIES_PERCENT_EXCESS": {
      const big = f.totalA >= f.totalB ? 0 : 1;
      const small = 1 - big;
      return L(
        [
          `Over the six ${pws}, by ${whatEn} percent was the total ${en.qty} of ${en.noun} ${en.verb} ${at(big)} more than ${en.those} ${en.verb} ${at(small)}?`,
          `Over the six ${pws} together, by ${whatEn} percent did ${subj(big)} ${en.moreVerb} ${subj(small)}?`,
          `Taking the six-${pw} total for ${subj(small)} as the base, by ${whatEn} percent was the total ${en.qty} of ${en.noun} ${en.verb} ${at(big)} higher?`,
        ],
        [
          `छहों ${pws} में ${one(big)} की कुल ${q}, ${one(small)} की कुल ${q} से ${apHi}कितने प्रतिशत अधिक थी?`,
          `सभी छह ${pws} को मिलाकर ${c.label[big]} का कुल आँकड़ा ${c.label[small]} के कुल आँकड़े से ${apHi}कितने प्रतिशत अधिक रहा?`,
          `${one(small)} की छह ${pws} की कुल ${q} को आधार मानें तो ${one(big)} की कुल ${q} ${apHi}कितने प्रतिशत अधिक थी?`,
        ],
        [
          `ਛੇ ${pws} ਵਿੱਚ ${one(big)} ਦੀ ਕੁੱਲ ${q}, ${one(small)} ਦੀ ਕੁੱਲ ${q} ਨਾਲੋਂ ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`,
          `ਸਾਰੇ ਛੇ ${pws} ਨੂੰ ਮਿਲਾ ਕੇ ${c.label[big]} ਦਾ ਕੁੱਲ ਅੰਕੜਾ ${c.label[small]} ਦੇ ਕੁੱਲ ਅੰਕੜੇ ਨਾਲੋਂ ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਰਿਹਾ?`,
          `${one(small)} ਦੀ ਛੇ ${pws} ਦੀ ਕੁੱਲ ${q} ਨੂੰ ਆਧਾਰ ਮੰਨੀਏ ਤਾਂ ${one(big)} ਦੀ ਕੁੱਲ ${q} ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`,
        ],
      );
    }
    case "THREE_VS_THREE_RATIO": {
      const la = list([Number(e.a1), Number(e.a2), Number(e.a3)]);
      const lb = list([Number(e.b1), Number(e.b2), Number(e.b3)]);
      return L(
        [
          `What is the ratio of the ${en.qty} of ${en.noun} ${en.verb} ${at(0)} in ${la} to ${en.those} ${en.verb} ${at(1)} in ${lb}?`,
          `In what ratio do the ${en.noun} ${en.verb} ${at(0)} in ${la} and ${en.those} ${en.verb} ${at(1)} in ${lb} stand?`,
          `What is the ratio of the total ${en.noun} ${en.verb} ${at(0)} in ${la} to the total ${en.verb} ${at(1)} in ${lb}?`,
        ],
        [
          `${la} में ${one(0)} की कुल ${q} का ${lb} में ${one(1)} की कुल ${q} से अनुपात क्या है?`,
          `${la} में ${c.label[0]} के कुल आँकड़े और ${lb} में ${c.label[1]} के कुल आँकड़े का अनुपात क्या है?`,
          `${la} में ${one(0)} की कुल ${q} और ${lb} में ${one(1)} की कुल ${q} किस अनुपात में है?`,
        ],
        [
          `${la} ਵਿੱਚ ${one(0)} ਦੀ ਕੁੱਲ ${q} ਦਾ ${lb} ਵਿੱਚ ${one(1)} ਦੀ ਕੁੱਲ ${q} ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
          `${la} ਵਿੱਚ ${c.label[0]} ਦੇ ਕੁੱਲ ਅੰਕੜੇ ਅਤੇ ${lb} ਵਿੱਚ ${c.label[1]} ਦੇ ਕੁੱਲ ਅੰਕੜੇ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
          `${la} ਵਿੱਚ ${one(0)} ਦੀ ਕੁੱਲ ${q} ਅਤੇ ${lb} ਵਿੱਚ ${one(1)} ਦੀ ਕੁੱਲ ${q} ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ?`,
        ],
      );
    }
  }
}

// ---------------------------------------------------------------------------
// Explanations
// ---------------------------------------------------------------------------

export type LineExplanation = Readonly<{
  keyIdea: string;
  steps: readonly string[];
  workingTable?: Readonly<{ headers: readonly string[]; rows: readonly (readonly string[])[] }>;
}>;

/**
 * A plain, step-by-step working that ends on the answer. "≈" appears only when
 * the answer is rounded.
 */
export function lineExplanation(
  kind: Di004V2TaskKind,
  language: LineLanguage,
  contextId: string,
  points: readonly Di004V2LinePoint[],
  seriesLabels: readonly [string, string],
  e: Evidence,
  answer: string,
): LineExplanation {
  const c = ctx(contextId, language, points, seriesLabels);
  const { f, period, list, pw, pws } = c;
  const [la, lb] = c.label;
  const end = language === "en" ? "." : "।";
  const L3 = (en: string, hi: string, pa: string) => (language === "en" ? en : language === "hi" ? hi : pa);
  const localAnswer = linePeriod(answer, language);
  const ratioStep = (x: number, y: number) => {
    const g = gcd(x, y);
    return g === 1
      ? L3(`${x} : ${y} is already in lowest terms, so the ratio is ${answer}.`, `${x} : ${y} पहले से सरलतम रूप में है, इसलिए अनुपात ${answer} है।`, `${x} : ${y} ਪਹਿਲਾਂ ਹੀ ਸਰਲ ਰੂਪ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਅਨੁਪਾਤ ${answer} ਹੈ।`)
      : L3(`${x} : ${y}; dividing both by ${g} gives ${answer}.`, `${x} : ${y}; दोनों को ${g} से भाग देने पर ${answer} मिलता है।`, `${x} : ${y}; ਦੋਵਾਂ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ ${answer} ਮਿਲਦਾ ਹੈ।`);
  };
  const percentStep = (num: number, den: number) => {
    const exact = exactPercent(num, den);
    return exact
      ? `${num} ÷ ${den} × 100 = ${answer}${end}`
      : `${num} ÷ ${den} × 100 = ${decimal((num * 100) / den)} ≈ ${answer}${end}`;
  };
  const seriesIndex = (code: unknown) => (code === "A" ? 0 : 1);
  const val = (s: number, i: number) => (s === 0 ? f.A[i]! : f.B[i]!);

  switch (kind) {
    case "CROSS_SERIES_DIFFERENCE": {
      const i = Number(e.targetIndex);
      const p = period(i);
      const big = Math.max(f.A[i]!, f.B[i]!);
      const small = Math.min(f.A[i]!, f.B[i]!);
      return {
        keyIdea: L3(`Take both figures for ${p} and subtract the smaller from the larger.`, `${p} के दोनों आँकड़े लीजिए और बड़े में से छोटा घटाइए।`, `${p} ਦੇ ਦੋਵੇਂ ਅੰਕੜੇ ਲਓ ਅਤੇ ਵੱਡੇ ਵਿੱਚੋਂ ਛੋਟਾ ਘਟਾਓ।`),
        steps: [`${la}: ${f.A[i]}, ${lb}: ${f.B[i]}${end}`, `${big} - ${small} = ${answer}${end}`],
      };
    }
    case "COMBINED_PERIOD_TOTAL": {
      const i = Number(e.targetIndex);
      const p = period(i);
      return {
        keyIdea: L3(`Add the two figures for ${p}.`, `${p} के दोनों आँकड़े जोड़िए।`, `${p} ਦੇ ਦੋਵੇਂ ਅੰਕੜੇ ਜੋੜੋ।`),
        steps: [`${la}: ${f.A[i]}, ${lb}: ${f.B[i]}${end}`, `${f.A[i]} + ${f.B[i]} = ${answer}${end}`],
      };
    }
    case "FIRST_OVERTAKE_PERIOD": {
      const i = Number(e.overtakeIndex);
      const [p0, p1] = [period(i - 1), period(i)];
      return {
        keyIdea: L3(
          `Move along the ${pws} from left to right and look for the first ${pw} in which the ${la} line is above the ${lb} line.`,
          `${pws} को बाएँ से दाएँ देखिए और वह पहला ${pw} खोजिए जिसमें ${la} की रेखा ${lb} की रेखा से ऊपर हो।`,
          `${pws} ਨੂੰ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਵੇਖੋ ਅਤੇ ਉਹ ਪਹਿਲਾ ${pw} ਲੱਭੋ ਜਿਸ ਵਿੱਚ ${la} ਦੀ ਰੇਖਾ ${lb} ਦੀ ਰੇਖਾ ਤੋਂ ਉੱਪਰ ਹੋਵੇ।`,
        ),
        steps: [
          L3(`${p0}: ${la} ${f.A[i - 1]}, ${lb} ${f.B[i - 1]}, so ${la} is still behind.`, `${p0}: ${la} ${f.A[i - 1]}, ${lb} ${f.B[i - 1]}, यानी ${la} अभी पीछे है।`, `${p0}: ${la} ${f.A[i - 1]}, ${lb} ${f.B[i - 1]}, ਭਾਵ ${la} ਅਜੇ ਪਿੱਛੇ ਹੈ।`),
          L3(`${p1}: ${la} ${f.A[i]}, ${lb} ${f.B[i]}, so ${la} is ahead for the first time, in ${localAnswer}.`, `${p1}: ${la} ${f.A[i]}, ${lb} ${f.B[i]}, यानी ${la} पहली बार ${localAnswer} में आगे निकलता है।`, `${p1}: ${la} ${f.A[i]}, ${lb} ${f.B[i]}, ਭਾਵ ${la} ਪਹਿਲੀ ਵਾਰ ${localAnswer} ਵਿੱਚ ਅੱਗੇ ਨਿਕਲਦਾ ਹੈ।`),
        ],
      };
    }
    case "CLOSEST_LINES_PERIOD": {
      const gaps = f.A.map((v, i) => Math.abs(v - f.B[i]!));
      const i = Number(e.closestIndex);
      return {
        keyIdea: L3(
          `Find the gap between the two figures in every ${pw}. The ${pw} with the smallest gap is the answer.`,
          `हर ${pw} में दोनों आँकड़ों का अंतर निकालिए। जिस ${pw} में अंतर सबसे कम है, वही उत्तर है।`,
          `ਹਰ ${pw} ਵਿੱਚ ਦੋਵਾਂ ਅੰਕੜਿਆਂ ਦਾ ਅੰਤਰ ਕੱਢੋ। ਜਿਸ ${pw} ਵਿੱਚ ਅੰਤਰ ਸਭ ਤੋਂ ਘੱਟ ਹੈ, ਉਹੀ ਉੱਤਰ ਹੈ।`,
        ),
        steps: [
          `${gaps.map((gap, index) => `${period(index)}: ${gap}`).join(", ")}${end}`,
          L3(`The smallest gap is ${gaps[i]}, in ${localAnswer}.`, `सबसे कम अंतर ${gaps[i]} है, जो ${localAnswer} में है।`, `ਸਭ ਤੋਂ ਘੱਟ ਅੰਤਰ ${gaps[i]} ਹੈ, ਜੋ ${localAnswer} ਵਿੱਚ ਹੈ।`),
        ],
        workingTable: {
          headers: [capital(L3(pw, pw, pw)), L3("Gap", "अंतर", "ਅੰਤਰ")],
          rows: gaps.map((gap, index) => [period(index), String(gap)]),
        },
      };
    }
    case "THREE_PERIOD_AVERAGE": {
      const s = seriesIndex(e.seriesCode);
      const start = Number(e.startIndex);
      const values = [0, 1, 2].map((k) => val(s, start + k));
      const sum = values.reduce((a, b) => a + b, 0);
      const name = c.label[s]!;
      return {
        keyIdea: L3(`Add the three ${name} figures and divide by 3.`, `${name} के तीनों आँकड़े जोड़िए और योग को 3 से भाग दीजिए।`, `${name} ਦੇ ਤਿੰਨੇ ਅੰਕੜੇ ਜੋੜੋ ਅਤੇ ਜੋੜ ਨੂੰ 3 ਨਾਲ ਭਾਗ ਦਿਓ।`),
        steps: [
          `${values.join(" + ")} = ${sum}${end}`,
          sum % 3 === 0 ? `${sum} ÷ 3 = ${answer}${end}` : `${sum} ÷ 3 = ${decimal(sum / 3)} ≈ ${answer}${end}`,
        ],
      };
    }
    case "CONSECUTIVE_PERCENT_INCREASE": {
      const s = seriesIndex(e.seriesCode);
      const from = Number(e.fromIndex);
      const to = Number(e.toIndex);
      const [oldV, newV] = [val(s, from), val(s, to)];
      return {
        keyIdea: L3(
          `Percent increase = increase ÷ earlier figure × 100.`,
          `प्रतिशत वृद्धि = वृद्धि ÷ पहले का आँकड़ा × 100।`,
          `ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ = ਵਾਧਾ ÷ ਪਹਿਲਾਂ ਵਾਲਾ ਅੰਕੜਾ × 100।`,
        ),
        steps: [
          `${period(from)}: ${oldV}, ${period(to)}: ${newV}${end}`,
          L3(`Increase = ${newV} - ${oldV} = ${newV - oldV}.`, `वृद्धि = ${newV} - ${oldV} = ${newV - oldV}।`, `ਵਾਧਾ = ${newV} - ${oldV} = ${newV - oldV}।`),
          percentStep(newV - oldV, oldV),
        ],
      };
    }
    case "TWO_PERIOD_SERIES_RATIO": {
      const i = Number(e.firstIndex);
      const j = Number(e.secondIndex);
      const x = f.A[i]! + f.A[j]!;
      const y = f.B[i]! + f.B[j]!;
      return {
        keyIdea: L3(
          `Add each line's figures for ${period(i)} and ${period(j)}, then divide both totals by their HCF.`,
          `${period(i)} और ${period(j)} के लिए दोनों रेखाओं के आँकड़े अलग-अलग जोड़िए, फिर दोनों योगों को उनके म.स.प. से भाग दीजिए।`,
          `${period(i)} ਅਤੇ ${period(j)} ਲਈ ਦੋਵਾਂ ਰੇਖਾਵਾਂ ਦੇ ਅੰਕੜੇ ਵੱਖ-ਵੱਖ ਜੋੜੋ, ਫਿਰ ਦੋਵਾਂ ਜੋੜਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਭਾਗ ਦਿਓ।`,
        ),
        steps: [`${la}: ${f.A[i]} + ${f.A[j]} = ${x}${end}`, `${lb}: ${f.B[i]} + ${f.B[j]} = ${y}${end}`, ratioStep(x, y)],
      };
    }
    case "TWO_PERIOD_COMBINED_TOTAL": {
      const i = Number(e.firstIndex);
      const j = Number(e.secondIndex);
      const t1 = f.A[i]! + f.B[i]!;
      const t2 = f.A[j]! + f.B[j]!;
      return {
        keyIdea: L3(`Add both figures for each of the two ${pws}, then add the two results.`, `दोनों ${pws} में से हर एक के दोनों आँकड़े जोड़िए, फिर दोनों परिणाम जोड़िए।`, `ਦੋਵਾਂ ${pws} ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਦੇ ਦੋਵੇਂ ਅੰਕੜੇ ਜੋੜੋ, ਫਿਰ ਦੋਵੇਂ ਨਤੀਜੇ ਜੋੜੋ।`),
        steps: [`${period(i)}: ${f.A[i]} + ${f.B[i]} = ${t1}${end}`, `${period(j)}: ${f.A[j]} + ${f.B[j]} = ${t2}${end}`, `${t1} + ${t2} = ${answer}${end}`],
      };
    }
    case "TOTAL_SERIES_RATIO":
      return {
        keyIdea: L3(`Add the six figures of each line, then divide both totals by their HCF.`, `हर रेखा के छहों आँकड़े जोड़िए, फिर दोनों योगों को उनके म.स.प. से भाग दीजिए।`, `ਹਰ ਰੇਖਾ ਦੇ ਛੇ ਅੰਕੜੇ ਜੋੜੋ, ਫਿਰ ਦੋਵਾਂ ਜੋੜਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਭਾਗ ਦਿਓ।`),
        steps: [`${la}: ${f.A.join(" + ")} = ${f.totalA}${end}`, `${lb}: ${f.B.join(" + ")} = ${f.totalB}${end}`, ratioStep(f.totalA, f.totalB)],
        workingTable: { headers: [L3("Line", "रेखा", "ਰੇਖਾ"), L3("Six-" + pw + " total", `छह ${pws} का योग`, `ਛੇ ${pws} ਦਾ ਜੋੜ`)], rows: [[la, String(f.totalA)], [lb, String(f.totalB)]] },
      };
    case "COMBINED_PERIOD_PERCENT_EXCESS": {
      const L = Number(e.largerIndex);
      const S = Number(e.smallerIndex);
      const cL = f.A[L]! + f.B[L]!;
      const cS = f.A[S]! + f.B[S]!;
      return {
        keyIdea: L3(
          `Add the two figures in each ${pw}, then: difference ÷ smaller total × 100.`,
          `हर ${pw} के दोनों आँकड़े जोड़िए, फिर: अंतर ÷ छोटा योग × 100।`,
          `ਹਰ ${pw} ਦੇ ਦੋਵੇਂ ਅੰਕੜੇ ਜੋੜੋ, ਫਿਰ: ਅੰਤਰ ÷ ਛੋਟਾ ਜੋੜ × 100।`,
        ),
        steps: [
          `${period(L)}: ${f.A[L]} + ${f.B[L]} = ${cL}${end}`,
          `${period(S)}: ${f.A[S]} + ${f.B[S]} = ${cS}${end}`,
          L3(`Difference = ${cL} - ${cS} = ${cL - cS}.`, `अंतर = ${cL} - ${cS} = ${cL - cS}।`, `ਅੰਤਰ = ${cL} - ${cS} = ${cL - cS}।`),
          percentStep(cL - cS, cS),
        ],
      };
    }
    case "TOTAL_SERIES_PERCENT_EXCESS": {
      const big = Math.max(f.totalA, f.totalB);
      const small = Math.min(f.totalA, f.totalB);
      return {
        keyIdea: L3(
          `Add the six figures of each line, then: difference ÷ smaller total × 100.`,
          `हर रेखा के छहों आँकड़े जोड़िए, फिर: अंतर ÷ छोटा योग × 100।`,
          `ਹਰ ਰੇਖਾ ਦੇ ਛੇ ਅੰਕੜੇ ਜੋੜੋ, ਫਿਰ: ਅੰਤਰ ÷ ਛੋਟਾ ਜੋੜ × 100।`,
        ),
        steps: [
          `${la}: ${f.A.join(" + ")} = ${f.totalA}${end}`,
          `${lb}: ${f.B.join(" + ")} = ${f.totalB}${end}`,
          L3(`Difference = ${big} - ${small} = ${big - small}.`, `अंतर = ${big} - ${small} = ${big - small}।`, `ਅੰਤਰ = ${big} - ${small} = ${big - small}।`),
          percentStep(big - small, small),
        ],
      };
    }
    case "THREE_VS_THREE_RATIO": {
      const ai = [Number(e.a1), Number(e.a2), Number(e.a3)];
      const bi = [Number(e.b1), Number(e.b2), Number(e.b3)];
      const x = ai.reduce((s, i) => s + f.A[i]!, 0);
      const y = bi.reduce((s, i) => s + f.B[i]!, 0);
      return {
        keyIdea: L3(
          `Add the three named ${la} figures and the three named ${lb} figures, then divide both totals by their HCF.`,
          `${la} के तीन बताए गए आँकड़े और ${lb} के तीन बताए गए आँकड़े अलग-अलग जोड़िए, फिर दोनों योगों को उनके म.स.प. से भाग दीजिए।`,
          `${la} ਦੇ ਤਿੰਨ ਦੱਸੇ ਅੰਕੜੇ ਅਤੇ ${lb} ਦੇ ਤਿੰਨ ਦੱਸੇ ਅੰਕੜੇ ਵੱਖ-ਵੱਖ ਜੋੜੋ, ਫਿਰ ਦੋਵਾਂ ਜੋੜਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਭਾਗ ਦਿਓ।`,
        ),
        steps: [
          `${la} (${list(ai)}): ${ai.map((i) => f.A[i]).join(" + ")} = ${x}${end}`,
          `${lb} (${list(bi)}): ${bi.map((i) => f.B[i]).join(" + ")} = ${y}${end}`,
          ratioStep(x, y),
        ],
        workingTable: {
          headers: [L3("Line", "रेखा", "ਰੇਖਾ"), capital(L3(pws, pws, pws)), L3("Total", "योग", "ਜੋੜ")],
          rows: [[la, list(ai), String(x)], [lb, list(bi), String(y)]],
        },
      };
    }
  }
}
