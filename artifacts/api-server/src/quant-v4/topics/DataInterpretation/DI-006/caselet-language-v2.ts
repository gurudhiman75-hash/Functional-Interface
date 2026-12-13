// DI-006 caselet wording, written separately for English, Hindi and Punjabi.
// Nothing here is translated at run time: each language has its own phrases,
// and only the numbers and the order of facts are shared between languages.

export type CaseletLang = "en" | "hi" | "pa";

export const CASELET_LANGUAGES: readonly CaseletLang[] = ["en", "hi", "pa"];

export function L(lang: CaseletLang, en: string, hi: string, pa: string) {
  return lang === "en" ? en : lang === "hi" ? hi : pa;
}

/** Sentence end mark for each language. */
export function end(lang: CaseletLang) {
  return lang === "en" ? "." : "।";
}

type Words = Readonly<{
  title: string;
  totalLabel: string;
  unit: string;
  categories: readonly string[];
  /** Where a count belongs: "in Arts", "कला संकाय में". */
  place: (name: string) => string;
  /** Two places together: "in Arts and Science". */
  places: (a: string, b: string) => string;
  /** The category as a thing: "the Moga branch", "मोगा शाखा". */
  thing: (name: string) => string;
  /** Measured quantity, e.g. "number of students" or "छात्रों की संख्या". */
  noun: string;
  /** English plural of noun for two places: "numbers of students". */
  nounPlural: string;
  /** The whole: "all the students of the college", "कुल छात्रों की संख्या". */
  whole: string;
  /** What one category is called: "stream", "शाखा". */
  per: string;
  totalSentence: (total: number) => string;
  directSentence: (name: string, value: number) => string;
  remainderSentence: (name: string) => string;
  howMany: (name: string) => readonly [string, string, string];
}>;

export type CaseletContextId =
  | "BANK_LOANS"
  | "COLLEGE_STREAMS"
  | "FACTORY_WORKERS"
  | "DAIRY_MILK"
  | "LIBRARY_BOOKS"
  | "POST_PARCELS";

export type CaseletContext = Readonly<{ id: CaseletContextId; en: Words; hi: Words; pa: Words }>;

export const CASELET_CONTEXTS: readonly CaseletContext[] = [
  {
    id: "BANK_LOANS",
    en: {
      title: "Loan applications received by five branches of a cooperative bank",
      totalLabel: "Total loan applications",
      unit: "applications",
      categories: ["Moga", "Bathinda", "Faridkot", "Mansa", "Barnala"],
      place: (n) => `at the ${n} branch`,
      places: (a, b) => `at the ${a} and ${b} branches`,
      thing: (n) => `the ${n} branch`,
      noun: "number of loan applications",
      nounPlural: "numbers of loan applications",
      whole: "all the loan applications received",
      per: "branch",
      totalSentence: (t) => `In March, five branches of a cooperative bank in the Malwa region received ${t} loan applications in all.`,
      directSentence: (n, v) => `The ${n} branch received ${v} applications.`,
      remainderSentence: (n) => `The rest of the applications were received at the ${n} branch.`,
      howMany: (n) => [
        `How many loan applications did the ${n} branch receive?`,
        `What is the number of loan applications received at the ${n} branch?`,
        `How many applications were received at the ${n} branch?`,
      ],
    },
    hi: {
      title: "एक सहकारी बैंक की पाँच शाखाओं को मिले ऋण आवेदन",
      totalLabel: "कुल ऋण आवेदन",
      unit: "आवेदन",
      categories: ["मोगा", "बठिंडा", "फरीदकोट", "मानसा", "बरनाला"],
      place: (n) => `${n} शाखा में`,
      places: (a, b) => `${a} और ${b} शाखाओं में`,
      thing: (n) => `${n} शाखा`,
      noun: "ऋण आवेदनों की संख्या",
      nounPlural: "ऋण आवेदनों की संख्या",
      whole: "कुल ऋण आवेदनों की संख्या",
      per: "शाखा",
      totalSentence: (t) => `मार्च में मालवा क्षेत्र के एक सहकारी बैंक की पाँच शाखाओं को कुल ${t} ऋण आवेदन मिले।`,
      directSentence: (n, v) => `${n} शाखा को ${v} आवेदन मिले।`,
      remainderSentence: (n) => `शेष आवेदन ${n} शाखा को मिले।`,
      howMany: (n) => [
        `${n} शाखा को कितने ऋण आवेदन मिले?`,
        `${n} शाखा में मिले ऋण आवेदनों की संख्या क्या है?`,
        `${n} शाखा को मिले आवेदनों की संख्या कितनी है?`,
      ],
    },
    pa: {
      title: "ਇੱਕ ਸਹਿਕਾਰੀ ਬੈਂਕ ਦੀਆਂ ਪੰਜ ਸ਼ਾਖਾਵਾਂ ਨੂੰ ਮਿਲੀਆਂ ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ",
      totalLabel: "ਕੁੱਲ ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ",
      unit: "ਅਰਜ਼ੀਆਂ",
      categories: ["ਮੋਗਾ", "ਬਠਿੰਡਾ", "ਫ਼ਰੀਦਕੋਟ", "ਮਾਨਸਾ", "ਬਰਨਾਲਾ"],
      place: (n) => `${n} ਸ਼ਾਖਾ ਵਿੱਚ`,
      places: (a, b) => `${a} ਅਤੇ ${b} ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ`,
      thing: (n) => `${n} ਸ਼ਾਖਾ`,
      noun: "ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ ਦੀ ਗਿਣਤੀ",
      nounPlural: "ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ ਦੀ ਗਿਣਤੀ",
      whole: "ਕੁੱਲ ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ ਦੀ ਗਿਣਤੀ",
      per: "ਸ਼ਾਖਾ",
      totalSentence: (t) => `ਮਾਰਚ ਵਿੱਚ ਮਾਲਵੇ ਦੇ ਇੱਕ ਸਹਿਕਾਰੀ ਬੈਂਕ ਦੀਆਂ ਪੰਜ ਸ਼ਾਖਾਵਾਂ ਨੂੰ ਕੁੱਲ ${t} ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ ਮਿਲੀਆਂ।`,
      directSentence: (n, v) => `${n} ਸ਼ਾਖਾ ਨੂੰ ${v} ਅਰਜ਼ੀਆਂ ਮਿਲੀਆਂ।`,
      remainderSentence: (n) => `ਬਾਕੀ ਅਰਜ਼ੀਆਂ ${n} ਸ਼ਾਖਾ ਨੂੰ ਮਿਲੀਆਂ।`,
      howMany: (n) => [
        `${n} ਸ਼ਾਖਾ ਨੂੰ ਕਿੰਨੀਆਂ ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ ਮਿਲੀਆਂ?`,
        `${n} ਸ਼ਾਖਾ ਵਿੱਚ ਮਿਲੀਆਂ ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ ਦੀ ਗਿਣਤੀ ਕੀ ਹੈ?`,
        `${n} ਸ਼ਾਖਾ ਨੂੰ ਮਿਲੀਆਂ ਅਰਜ਼ੀਆਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`,
      ],
    },
  },
  {
    id: "COLLEGE_STREAMS",
    en: {
      title: "Students in five streams of a college in Patiala",
      totalLabel: "Total students",
      unit: "students",
      categories: ["Arts", "Science", "Commerce", "Agriculture", "Computer Science"],
      place: (n) => `in ${n}`,
      places: (a, b) => `in ${a} and ${b}`,
      thing: (n) => `the ${n} stream`,
      noun: "number of students",
      nounPlural: "numbers of students",
      whole: "all the students of the college",
      per: "stream",
      totalSentence: (t) => `A college in Patiala has ${t} students spread over five streams.`,
      directSentence: (n, v) => `The ${n} stream has ${v} students.`,
      remainderSentence: (n) => `The remaining students are in ${n}.`,
      howMany: (n) => [
        `How many students are there in ${n}?`,
        `What is the number of students in the ${n} stream?`,
        `How many students study ${n}?`,
      ],
    },
    hi: {
      title: "पटियाला के एक महाविद्यालय के पाँच संकायों में छात्र",
      totalLabel: "कुल छात्र",
      unit: "छात्र",
      categories: ["कला", "विज्ञान", "वाणिज्य", "कृषि", "कंप्यूटर विज्ञान"],
      place: (n) => `${n} संकाय में`,
      places: (a, b) => `${a} और ${b} संकायों में`,
      thing: (n) => `${n} संकाय`,
      noun: "छात्रों की संख्या",
      nounPlural: "छात्रों की संख्या",
      whole: "महाविद्यालय के कुल छात्रों की संख्या",
      per: "संकाय",
      totalSentence: (t) => `पटियाला के एक महाविद्यालय के पाँच संकायों में कुल ${t} छात्र पढ़ते हैं।`,
      directSentence: (n, v) => `${n} संकाय में ${v} छात्र हैं।`,
      remainderSentence: (n) => `शेष छात्र ${n} संकाय में हैं।`,
      howMany: (n) => [
        `${n} संकाय में कितने छात्र हैं?`,
        `${n} संकाय में छात्रों की संख्या क्या है?`,
        `${n} संकाय में पढ़ने वाले छात्रों की संख्या कितनी है?`,
      ],
    },
    pa: {
      title: "ਪਟਿਆਲੇ ਦੇ ਇੱਕ ਕਾਲਜ ਦੇ ਪੰਜ ਵਿਭਾਗਾਂ ਵਿੱਚ ਵਿਦਿਆਰਥੀ",
      totalLabel: "ਕੁੱਲ ਵਿਦਿਆਰਥੀ",
      unit: "ਵਿਦਿਆਰਥੀ",
      categories: ["ਕਲਾ", "ਵਿਗਿਆਨ", "ਵਣਜ", "ਖੇਤੀਬਾੜੀ", "ਕੰਪਿਊਟਰ ਵਿਗਿਆਨ"],
      place: (n) => `${n} ਵਿਭਾਗ ਵਿੱਚ`,
      places: (a, b) => `${a} ਅਤੇ ${b} ਵਿਭਾਗਾਂ ਵਿੱਚ`,
      thing: (n) => `${n} ਵਿਭਾਗ`,
      noun: "ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ",
      nounPlural: "ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ",
      whole: "ਕਾਲਜ ਦੇ ਕੁੱਲ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ",
      per: "ਵਿਭਾਗ",
      totalSentence: (t) => `ਪਟਿਆਲੇ ਦੇ ਇੱਕ ਕਾਲਜ ਦੇ ਪੰਜ ਵਿਭਾਗਾਂ ਵਿੱਚ ਕੁੱਲ ${t} ਵਿਦਿਆਰਥੀ ਪੜ੍ਹਦੇ ਹਨ।`,
      directSentence: (n, v) => `${n} ਵਿਭਾਗ ਵਿੱਚ ${v} ਵਿਦਿਆਰਥੀ ਹਨ।`,
      remainderSentence: (n) => `ਬਾਕੀ ਵਿਦਿਆਰਥੀ ${n} ਵਿਭਾਗ ਵਿੱਚ ਹਨ।`,
      howMany: (n) => [
        `${n} ਵਿਭਾਗ ਵਿੱਚ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀ ਹਨ?`,
        `${n} ਵਿਭਾਗ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਕੀ ਹੈ?`,
        `${n} ਵਿਭਾਗ ਵਿੱਚ ਪੜ੍ਹਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`,
      ],
    },
  },
  {
    id: "FACTORY_WORKERS",
    en: {
      title: "Workers in five departments of a tractor factory in Mohali",
      totalLabel: "Total workers",
      unit: "workers",
      categories: ["Production", "Maintenance", "Quality", "Stores", "Accounts"],
      place: (n) => `in the ${n} department`,
      places: (a, b) => `in the ${a} and ${b} departments`,
      thing: (n) => `the ${n} department`,
      noun: "number of workers",
      nounPlural: "numbers of workers",
      whole: "all the workers of the factory",
      per: "department",
      totalSentence: (t) => `A tractor factory in Mohali employs ${t} workers in five departments.`,
      directSentence: (n, v) => `The ${n} department has ${v} workers.`,
      remainderSentence: (n) => `All the other workers are in the ${n} department.`,
      howMany: (n) => [
        `How many workers does the ${n} department have?`,
        `What is the number of workers in the ${n} department?`,
        `How many workers are employed in the ${n} department?`,
      ],
    },
    hi: {
      title: "मोहाली के एक ट्रैक्टर कारखाने के पाँच विभागों में कर्मचारी",
      totalLabel: "कुल कर्मचारी",
      unit: "कर्मचारी",
      categories: ["उत्पादन", "रखरखाव", "गुणवत्ता", "भंडार", "लेखा"],
      place: (n) => `${n} विभाग में`,
      places: (a, b) => `${a} और ${b} विभागों में`,
      thing: (n) => `${n} विभाग`,
      noun: "कर्मचारियों की संख्या",
      nounPlural: "कर्मचारियों की संख्या",
      whole: "कारखाने के कुल कर्मचारियों की संख्या",
      per: "विभाग",
      totalSentence: (t) => `मोहाली के एक ट्रैक्टर कारखाने के पाँच विभागों में कुल ${t} कर्मचारी काम करते हैं।`,
      directSentence: (n, v) => `${n} विभाग में ${v} कर्मचारी हैं।`,
      remainderSentence: (n) => `बाकी सभी कर्मचारी ${n} विभाग में हैं।`,
      howMany: (n) => [
        `${n} विभाग में कितने कर्मचारी हैं?`,
        `${n} विभाग में कर्मचारियों की संख्या क्या है?`,
        `${n} विभाग में काम करने वाले कर्मचारियों की संख्या कितनी है?`,
      ],
    },
    pa: {
      title: "ਮੋਹਾਲੀ ਦੇ ਇੱਕ ਟਰੈਕਟਰ ਕਾਰਖਾਨੇ ਦੇ ਪੰਜ ਵਿਭਾਗਾਂ ਵਿੱਚ ਕਾਮੇ",
      totalLabel: "ਕੁੱਲ ਕਾਮੇ",
      unit: "ਕਾਮੇ",
      categories: ["ਉਤਪਾਦਨ", "ਮੁਰੰਮਤ", "ਗੁਣਵੱਤਾ", "ਭੰਡਾਰ", "ਲੇਖਾ"],
      place: (n) => `${n} ਵਿਭਾਗ ਵਿੱਚ`,
      places: (a, b) => `${a} ਅਤੇ ${b} ਵਿਭਾਗਾਂ ਵਿੱਚ`,
      thing: (n) => `${n} ਵਿਭਾਗ`,
      noun: "ਕਾਮਿਆਂ ਦੀ ਗਿਣਤੀ",
      nounPlural: "ਕਾਮਿਆਂ ਦੀ ਗਿਣਤੀ",
      whole: "ਕਾਰਖਾਨੇ ਦੇ ਕੁੱਲ ਕਾਮਿਆਂ ਦੀ ਗਿਣਤੀ",
      per: "ਵਿਭਾਗ",
      totalSentence: (t) => `ਮੋਹਾਲੀ ਦੇ ਇੱਕ ਟਰੈਕਟਰ ਕਾਰਖਾਨੇ ਦੇ ਪੰਜ ਵਿਭਾਗਾਂ ਵਿੱਚ ਕੁੱਲ ${t} ਕਾਮੇ ਕੰਮ ਕਰਦੇ ਹਨ।`,
      directSentence: (n, v) => `${n} ਵਿਭਾਗ ਵਿੱਚ ${v} ਕਾਮੇ ਹਨ।`,
      remainderSentence: (n) => `ਬਾਕੀ ਸਾਰੇ ਕਾਮੇ ${n} ਵਿਭਾਗ ਵਿੱਚ ਹਨ।`,
      howMany: (n) => [
        `${n} ਵਿਭਾਗ ਵਿੱਚ ਕਿੰਨੇ ਕਾਮੇ ਹਨ?`,
        `${n} ਵਿਭਾਗ ਵਿੱਚ ਕਾਮਿਆਂ ਦੀ ਗਿਣਤੀ ਕੀ ਹੈ?`,
        `${n} ਵਿਭਾਗ ਵਿੱਚ ਕੰਮ ਕਰਦੇ ਕਾਮਿਆਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`,
      ],
    },
  },
  {
    id: "DAIRY_MILK",
    en: {
      title: "Milk collected by a dairy cooperative from five villages",
      totalLabel: "Total milk collected (litres)",
      unit: "litres",
      categories: ["Kotli", "Rampura", "Dhanaula", "Sekha", "Hamirgarh"],
      place: (n) => `from ${n}`,
      places: (a, b) => `from ${a} and ${b}`,
      thing: (n) => n,
      noun: "quantity of milk collected",
      nounPlural: "quantities of milk collected",
      whole: "the total milk collected",
      per: "village",
      totalSentence: (t) => `On one day, a dairy cooperative near Barnala collected ${t} litres of milk from five villages.`,
      directSentence: (n, v) => `It collected ${v} litres from ${n}.`,
      remainderSentence: (n) => `The rest of the milk came from ${n}.`,
      howMany: (n) => [
        `How many litres of milk were collected from ${n}?`,
        `What quantity of milk, in litres, was collected from ${n}?`,
        `How much milk did the cooperative collect from ${n}, in litres?`,
      ],
    },
    hi: {
      title: "एक दुग्ध सहकारी समिति द्वारा पाँच गाँवों से एकत्र दूध",
      totalLabel: "कुल एकत्र दूध (लीटर)",
      unit: "लीटर",
      categories: ["कोटली", "रामपुरा", "धनौला", "सेखा", "हमीरगढ़"],
      place: (n) => `${n} से`,
      places: (a, b) => `${a} और ${b} से`,
      thing: (n) => n,
      noun: "एकत्र दूध की मात्रा",
      nounPlural: "एकत्र दूध की मात्रा",
      whole: "कुल एकत्र दूध की मात्रा",
      per: "गाँव",
      totalSentence: (t) => `एक दिन बरनाला के पास की एक दुग्ध सहकारी समिति ने पाँच गाँवों से कुल ${t} लीटर दूध एकत्र किया।`,
      directSentence: (n, v) => `${n} से ${v} लीटर दूध एकत्र हुआ।`,
      remainderSentence: (n) => `बाकी दूध ${n} से आया।`,
      howMany: (n) => [
        `${n} से कितने लीटर दूध एकत्र हुआ?`,
        `${n} से एकत्र दूध की मात्रा कितने लीटर है?`,
        `समिति ने ${n} से कितना दूध (लीटर में) एकत्र किया?`,
      ],
    },
    pa: {
      title: "ਇੱਕ ਦੁੱਧ ਸਹਿਕਾਰੀ ਸਭਾ ਵੱਲੋਂ ਪੰਜ ਪਿੰਡਾਂ ਤੋਂ ਇਕੱਠਾ ਕੀਤਾ ਦੁੱਧ",
      totalLabel: "ਕੁੱਲ ਇਕੱਠਾ ਦੁੱਧ (ਲੀਟਰ)",
      unit: "ਲੀਟਰ",
      categories: ["ਕੋਟਲੀ", "ਰਾਮਪੁਰਾ", "ਧਨੌਲਾ", "ਸੇਖਾ", "ਹਮੀਰਗੜ੍ਹ"],
      place: (n) => `${n} ਤੋਂ`,
      places: (a, b) => `${a} ਅਤੇ ${b} ਤੋਂ`,
      thing: (n) => n,
      noun: "ਇਕੱਠੇ ਕੀਤੇ ਦੁੱਧ ਦੀ ਮਾਤਰਾ",
      nounPlural: "ਇਕੱਠੇ ਕੀਤੇ ਦੁੱਧ ਦੀ ਮਾਤਰਾ",
      whole: "ਕੁੱਲ ਇਕੱਠੇ ਕੀਤੇ ਦੁੱਧ ਦੀ ਮਾਤਰਾ",
      per: "ਪਿੰਡ",
      totalSentence: (t) => `ਇੱਕ ਦਿਨ ਬਰਨਾਲੇ ਨੇੜੇ ਦੀ ਇੱਕ ਦੁੱਧ ਸਹਿਕਾਰੀ ਸਭਾ ਨੇ ਪੰਜ ਪਿੰਡਾਂ ਤੋਂ ਕੁੱਲ ${t} ਲੀਟਰ ਦੁੱਧ ਇਕੱਠਾ ਕੀਤਾ।`,
      directSentence: (n, v) => `${n} ਤੋਂ ${v} ਲੀਟਰ ਦੁੱਧ ਇਕੱਠਾ ਹੋਇਆ।`,
      remainderSentence: (n) => `ਬਾਕੀ ਦੁੱਧ ${n} ਤੋਂ ਆਇਆ।`,
      howMany: (n) => [
        `${n} ਤੋਂ ਕਿੰਨੇ ਲੀਟਰ ਦੁੱਧ ਇਕੱਠਾ ਹੋਇਆ?`,
        `${n} ਤੋਂ ਇਕੱਠੇ ਕੀਤੇ ਦੁੱਧ ਦੀ ਮਾਤਰਾ ਕਿੰਨੇ ਲੀਟਰ ਹੈ?`,
        `ਸਭਾ ਨੇ ${n} ਤੋਂ ਕਿੰਨਾ ਦੁੱਧ (ਲੀਟਰਾਂ ਵਿੱਚ) ਇਕੱਠਾ ਕੀਤਾ?`,
      ],
    },
  },
  {
    id: "LIBRARY_BOOKS",
    en: {
      title: "Books issued from five sections of the district library, Jalandhar",
      totalLabel: "Total books issued",
      unit: "books",
      categories: ["Novels", "Poetry", "History", "General Knowledge", "Children's Books"],
      place: (n) => `from the ${n} section`,
      places: (a, b) => `from the ${a} and ${b} sections`,
      thing: (n) => `the ${n} section`,
      noun: "number of books issued",
      nounPlural: "numbers of books issued",
      whole: "all the books issued",
      per: "section",
      totalSentence: (t) => `In one month, the district library at Jalandhar issued ${t} books from five sections.`,
      directSentence: (n, v) => `The ${n} section issued ${v} books.`,
      remainderSentence: (n) => `The remaining books were issued from the ${n} section.`,
      howMany: (n) => [
        `How many books did the ${n} section issue?`,
        `What is the number of books issued from the ${n} section?`,
        `How many books were issued from the ${n} section?`,
      ],
    },
    hi: {
      title: "जालंधर के ज़िला पुस्तकालय के पाँच खंडों से जारी पुस्तकें",
      totalLabel: "कुल जारी पुस्तकें",
      unit: "पुस्तकें",
      categories: ["उपन्यास", "कविता", "इतिहास", "सामान्य ज्ञान", "बाल साहित्य"],
      place: (n) => `${n} खंड से`,
      places: (a, b) => `${a} और ${b} खंडों से`,
      thing: (n) => `${n} खंड`,
      noun: "जारी पुस्तकों की संख्या",
      nounPlural: "जारी पुस्तकों की संख्या",
      whole: "कुल जारी पुस्तकों की संख्या",
      per: "खंड",
      totalSentence: (t) => `एक महीने में जालंधर के ज़िला पुस्तकालय ने पाँच खंडों से कुल ${t} पुस्तकें जारी कीं।`,
      directSentence: (n, v) => `${n} खंड से ${v} पुस्तकें जारी हुईं।`,
      remainderSentence: (n) => `शेष पुस्तकें ${n} खंड से जारी हुईं।`,
      howMany: (n) => [
        `${n} खंड से कितनी पुस्तकें जारी हुईं?`,
        `${n} खंड से जारी पुस्तकों की संख्या क्या है?`,
        `${n} खंड से जारी की गई पुस्तकों की संख्या कितनी है?`,
      ],
    },
    pa: {
      title: "ਜਲੰਧਰ ਦੀ ਜ਼ਿਲ੍ਹਾ ਲਾਇਬ੍ਰੇਰੀ ਦੇ ਪੰਜ ਭਾਗਾਂ ਤੋਂ ਜਾਰੀ ਕਿਤਾਬਾਂ",
      totalLabel: "ਕੁੱਲ ਜਾਰੀ ਕਿਤਾਬਾਂ",
      unit: "ਕਿਤਾਬਾਂ",
      categories: ["ਨਾਵਲ", "ਕਵਿਤਾ", "ਇਤਿਹਾਸ", "ਆਮ ਗਿਆਨ", "ਬਾਲ ਸਾਹਿਤ"],
      place: (n) => `${n} ਭਾਗ ਤੋਂ`,
      places: (a, b) => `${a} ਅਤੇ ${b} ਭਾਗਾਂ ਤੋਂ`,
      thing: (n) => `${n} ਭਾਗ`,
      noun: "ਜਾਰੀ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ",
      nounPlural: "ਜਾਰੀ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ",
      whole: "ਕੁੱਲ ਜਾਰੀ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ",
      per: "ਭਾਗ",
      totalSentence: (t) => `ਇੱਕ ਮਹੀਨੇ ਵਿੱਚ ਜਲੰਧਰ ਦੀ ਜ਼ਿਲ੍ਹਾ ਲਾਇਬ੍ਰੇਰੀ ਨੇ ਪੰਜ ਭਾਗਾਂ ਤੋਂ ਕੁੱਲ ${t} ਕਿਤਾਬਾਂ ਜਾਰੀ ਕੀਤੀਆਂ।`,
      directSentence: (n, v) => `${n} ਭਾਗ ਤੋਂ ${v} ਕਿਤਾਬਾਂ ਜਾਰੀ ਹੋਈਆਂ।`,
      remainderSentence: (n) => `ਬਾਕੀ ਕਿਤਾਬਾਂ ${n} ਭਾਗ ਤੋਂ ਜਾਰੀ ਹੋਈਆਂ।`,
      howMany: (n) => [
        `${n} ਭਾਗ ਤੋਂ ਕਿੰਨੀਆਂ ਕਿਤਾਬਾਂ ਜਾਰੀ ਹੋਈਆਂ?`,
        `${n} ਭਾਗ ਤੋਂ ਜਾਰੀ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ ਕੀ ਹੈ?`,
        `${n} ਭਾਗ ਤੋਂ ਜਾਰੀ ਕੀਤੀਆਂ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`,
      ],
    },
  },
  {
    id: "POST_PARCELS",
    en: {
      title: "Parcels sent from five post offices in Ludhiana",
      totalLabel: "Total parcels sent",
      unit: "parcels",
      categories: ["Sarabha Nagar", "Civil Lines", "Haibowal", "Dugri", "Model Town"],
      place: (n) => `from the ${n} post office`,
      places: (a, b) => `from the ${a} and ${b} post offices`,
      thing: (n) => `the ${n} post office`,
      noun: "number of parcels sent",
      nounPlural: "numbers of parcels sent",
      whole: "all the parcels sent",
      per: "post office",
      totalSentence: (t) => `During Diwali week, ${t} parcels in all were sent from five post offices in Ludhiana.`,
      directSentence: (n, v) => `${v} parcels were sent from the ${n} post office.`,
      remainderSentence: (n) => `The remaining parcels were sent from the ${n} post office.`,
      howMany: (n) => [
        `How many parcels were sent from the ${n} post office?`,
        `What is the number of parcels sent from the ${n} post office?`,
        `How many parcels did the ${n} post office send?`,
      ],
    },
    hi: {
      title: "लुधियाना के पाँच डाकघरों से भेजे गए पार्सल",
      totalLabel: "भेजे गए कुल पार्सल",
      unit: "पार्सल",
      categories: ["सराभा नगर", "सिविल लाइंस", "हैबोवाल", "दुगरी", "मॉडल टाउन"],
      place: (n) => `${n} डाकघर से`,
      places: (a, b) => `${a} और ${b} डाकघरों से`,
      thing: (n) => `${n} डाकघर`,
      noun: "भेजे गए पार्सलों की संख्या",
      nounPlural: "भेजे गए पार्सलों की संख्या",
      whole: "भेजे गए कुल पार्सलों की संख्या",
      per: "डाकघर",
      totalSentence: (t) => `दीवाली के सप्ताह में लुधियाना के पाँच डाकघरों से कुल ${t} पार्सल भेजे गए।`,
      directSentence: (n, v) => `${n} डाकघर से ${v} पार्सल भेजे गए।`,
      remainderSentence: (n) => `शेष पार्सल ${n} डाकघर से भेजे गए।`,
      howMany: (n) => [
        `${n} डाकघर से कितने पार्सल भेजे गए?`,
        `${n} डाकघर से भेजे गए पार्सलों की संख्या क्या है?`,
        `${n} डाकघर ने कितने पार्सल भेजे?`,
      ],
    },
    pa: {
      title: "ਲੁਧਿਆਣੇ ਦੇ ਪੰਜ ਡਾਕਘਰਾਂ ਤੋਂ ਭੇਜੇ ਗਏ ਪਾਰਸਲ",
      totalLabel: "ਭੇਜੇ ਗਏ ਕੁੱਲ ਪਾਰਸਲ",
      unit: "ਪਾਰਸਲ",
      categories: ["ਸਰਾਭਾ ਨਗਰ", "ਸਿਵਲ ਲਾਈਨਜ਼", "ਹੈਬੋਵਾਲ", "ਦੁੱਗਰੀ", "ਮਾਡਲ ਟਾਊਨ"],
      place: (n) => `${n} ਡਾਕਘਰ ਤੋਂ`,
      places: (a, b) => `${a} ਅਤੇ ${b} ਡਾਕਘਰਾਂ ਤੋਂ`,
      thing: (n) => `${n} ਡਾਕਘਰ`,
      noun: "ਭੇਜੇ ਗਏ ਪਾਰਸਲਾਂ ਦੀ ਗਿਣਤੀ",
      nounPlural: "ਭੇਜੇ ਗਏ ਪਾਰਸਲਾਂ ਦੀ ਗਿਣਤੀ",
      whole: "ਭੇਜੇ ਗਏ ਕੁੱਲ ਪਾਰਸਲਾਂ ਦੀ ਗਿਣਤੀ",
      per: "ਡਾਕਘਰ",
      totalSentence: (t) => `ਦੀਵਾਲੀ ਵਾਲੇ ਹਫ਼ਤੇ ਲੁਧਿਆਣੇ ਦੇ ਪੰਜ ਡਾਕਘਰਾਂ ਤੋਂ ਕੁੱਲ ${t} ਪਾਰਸਲ ਭੇਜੇ ਗਏ।`,
      directSentence: (n, v) => `${n} ਡਾਕਘਰ ਤੋਂ ${v} ਪਾਰਸਲ ਭੇਜੇ ਗਏ।`,
      remainderSentence: (n) => `ਬਾਕੀ ਪਾਰਸਲ ${n} ਡਾਕਘਰ ਤੋਂ ਭੇਜੇ ਗਏ।`,
      howMany: (n) => [
        `${n} ਡਾਕਘਰ ਤੋਂ ਕਿੰਨੇ ਪਾਰਸਲ ਭੇਜੇ ਗਏ?`,
        `${n} ਡਾਕਘਰ ਤੋਂ ਭੇਜੇ ਗਏ ਪਾਰਸਲਾਂ ਦੀ ਗਿਣਤੀ ਕੀ ਹੈ?`,
        `${n} ਡਾਕਘਰ ਨੇ ਕਿੰਨੇ ਪਾਰਸਲ ਭੇਜੇ?`,
      ],
    },
  },
];

export function caseletWords(lang: CaseletLang, context: CaseletContext): Words {
  return context[lang];
}

function capital(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Full phrase for one category's count, e.g. "the number of students in Arts". */
export function measure(lang: CaseletLang, w: Words, name: string) {
  return lang === "en" ? `the ${w.noun} ${w.place(name)}` : `${w.place(name)} ${w.noun}`;
}

/** Two categories' counts together: "the numbers of students in Arts and Science". */
export function measurePair(lang: CaseletLang, w: Words, a: string, b: string) {
  return lang === "en" ? `the ${w.nounPlural} ${w.places(a, b)}` : `${w.places(a, b)} ${w.noun}`;
}

/** Relation fact: target is p% more or less than source. */
export function percentRelation(lang: CaseletLang, w: Words, target: string, source: string, percent: number) {
  const size = Math.abs(percent);
  if (lang === "en") return `${capital(measure(lang, w, target))} is ${size}% ${percent > 0 ? "more" : "less"} than that ${w.place(source)}.`;
  if (lang === "hi") return `${measure(lang, w, target)}, ${w.thing(source)} की तुलना में ${size}% ${percent > 0 ? "अधिक" : "कम"} है।`;
  return `${measure(lang, w, target)}, ${w.thing(source)} ਨਾਲੋਂ ${size}% ${percent > 0 ? "ਵੱਧ" : "ਘੱਟ"} ਹੈ।`;
}

/** Relation fact: target is n/d of (or n/d times) the source. */
export function fractionRelation(lang: CaseletLang, w: Words, target: string, source: string, n: number, d: number) {
  const f = `${n}/${d}`;
  const more = n > d;
  if (lang === "en") return `${capital(measure(lang, w, target))} is ${more ? `${f} times` : f + " of"} that ${w.place(source)}.`;
  if (lang === "hi") return `${measure(lang, w, target)}, ${measure(lang, w, source)} ${more ? `की ${f} गुनी` : `का ${f}`} है।`;
  return `${measure(lang, w, target)}, ${measure(lang, w, source)} ${more ? `ਦੀ ${f} ਗੁਣਾ` : `ਦਾ ${f}`} ਹੈ।`;
}

/** Relation fact: target and source are in the ratio n:d. */
export function ratioRelation(lang: CaseletLang, w: Words, target: string, source: string, n: number, d: number) {
  if (lang === "en") return `${capital(measurePair(lang, w, target, source))} are in the ratio ${n}:${d}.`;
  if (lang === "hi") return `${measurePair(lang, w, target, source)} का अनुपात ${n}:${d} है।`;
  return `${measurePair(lang, w, target, source)} ਦਾ ਅਨੁਪਾਤ ${n}:${d} ਹੈ।`;
}

export function caseletInstruction(lang: CaseletLang) {
  return L(
    lang,
    "Read the passage below carefully and answer the questions that follow.",
    "नीचे दिए गए अनुच्छेद को ध्यान से पढ़कर आगे के प्रश्नों के उत्तर दीजिए।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਪੈਰੇ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹ ਕੇ ਅੱਗੇ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
  );
}
