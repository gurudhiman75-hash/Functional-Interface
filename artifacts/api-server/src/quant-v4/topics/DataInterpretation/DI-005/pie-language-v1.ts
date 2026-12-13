/**
 * DI-005 native pie-chart language packs.
 *
 * Every context is written separately in English, Hindi and Punjabi. Nothing
 * here is translated at run time: a generator picks a context and a language
 * and builds every stem from that language's own phrases. Category order is the
 * same in all three languages, so a seed gives the same chart in each.
 */
export type PieLang = "en" | "hi" | "pa";

export type EnPiePack = Readonly<{
  title: (year?: number) => string;
  unit: string;
  totalLabel: string;
  description: string;
  categories: readonly string[];
  /** "How many students" */
  howMany: string;
  /** "How many more students" */
  howManyMore: string;
  /** verb phrase for one category: "study in Khalsa College" */
  vp: (c: string) => string;
  /** comparison object: "in DAV College" */
  prep: (c: string) => string;
  share: (c: string, together: boolean) => string;
  /** noun phrase without article: "number of students in Khalsa College" */
  np: (c: string) => string;
  most: string;
  least: string;
  /** verb phrase for the other three: "study in the other three colleges" */
  othersVp: string;
  /** verb phrase for all five: "were sold by the five showrooms" */
  allVp?: string;
  mostChange?: (y1: number, y2: number) => string;
  money?: boolean;
}>;

export type NativePiePack = Readonly<{
  title: (year?: number) => string;
  unit: string;
  totalLabel: string;
  description: string;
  categories: readonly string[];
  /** कितने / कितनी / ਕਿੰਨੇ / ਕਿੰਨੀਆਂ */
  kitne: string;
  noun: string;
  nounObl: string;
  /** "खालसा कॉलेज में" — the place or agent phrase before the question word */
  loc: (c: string) => string;
  verb: string;
  /** how a category is named after की तुलना में / ਨਾਲੋਂ and in working */
  ref?: (c: string) => string;
  share?: (c: string, together: boolean) => string;
  np: (c: string) => string;
  most: string;
  least: string;
  othersLoc: string;
  allLoc?: string;
  mostChange?: (y1: number, y2: number) => string;
  money?: boolean;
}>;

export type PieContext = Readonly<{
  id: string;
  /** past-tense contexts carry a year and can be used for two-year pies */
  yearly: boolean;
  totals: readonly number[];
  en: EnPiePack;
  hi: NativePiePack;
  pa: NativePiePack;
}>;

const HIDDEN_NOTE = {
  en: "Pie chart with five sectors; the total is printed above the chart.",
  hi: "पाँच भागों वाला पाई चार्ट; कुल संख्या चार्ट के ऊपर दी गई है।",
  pa: "ਪੰਜ ਹਿੱਸਿਆਂ ਵਾਲਾ ਪਾਈ ਚਾਰਟ; ਕੁੱਲ ਗਿਣਤੀ ਚਾਰਟ ਦੇ ਉੱਪਰ ਦਿੱਤੀ ਗਈ ਹੈ।",
} as const;

export const PIE_CONTEXTS: readonly PieContext[] = [
  {
    id: "LUDHIANA_COLLEGES",
    yearly: false,
    totals: [1200, 1600, 2000, 2400, 3000, 3600],
    en: {
      title: () => "Students in five colleges of Ludhiana",
      unit: "students", totalLabel: "Total students", description: HIDDEN_NOTE.en,
      categories: ["Khalsa College", "DAV College", "SD College", "Arya College", "Guru Nanak College"],
      howMany: "How many students", howManyMore: "How many more students",
      vp: (c) => `study in ${c}`, prep: (c) => `in ${c}`,
      share: (c, t) => `What percentage of the students study in ${c}${t ? " together" : ""}?`,
      np: (c) => `number of students in ${c}`,
      most: "Which college has the most students?", least: "Which college has the fewest students?",
      othersVp: "study in the other three colleges",
    },
    hi: {
      title: () => "लुधियाना के पाँच कॉलेजों में विद्यार्थी",
      unit: "विद्यार्थी", totalLabel: "कुल विद्यार्थी", description: HIDDEN_NOTE.hi,
      categories: ["खालसा कॉलेज", "डीएवी कॉलेज", "एसडी कॉलेज", "आर्य कॉलेज", "गुरु नानक कॉलेज"],
      kitne: "कितने", noun: "विद्यार्थी", nounObl: "विद्यार्थियों",
      loc: (c) => `${c} में`, verb: "पढ़ते हैं",
      np: (c) => `${c} के विद्यार्थियों की संख्या`,
      most: "किस कॉलेज में सबसे अधिक विद्यार्थी पढ़ते हैं?", least: "किस कॉलेज में सबसे कम विद्यार्थी पढ़ते हैं?",
      othersLoc: "बाकी तीन कॉलेजों में",
    },
    pa: {
      title: () => "ਲੁਧਿਆਣਾ ਦੇ ਪੰਜ ਕਾਲਜਾਂ ਵਿੱਚ ਵਿਦਿਆਰਥੀ",
      unit: "ਵਿਦਿਆਰਥੀ", totalLabel: "ਕੁੱਲ ਵਿਦਿਆਰਥੀ", description: HIDDEN_NOTE.pa,
      categories: ["ਖ਼ਾਲਸਾ ਕਾਲਜ", "ਡੀਏਵੀ ਕਾਲਜ", "ਐੱਸਡੀ ਕਾਲਜ", "ਆਰੀਆ ਕਾਲਜ", "ਗੁਰੂ ਨਾਨਕ ਕਾਲਜ"],
      kitne: "ਕਿੰਨੇ", noun: "ਵਿਦਿਆਰਥੀ", nounObl: "ਵਿਦਿਆਰਥੀਆਂ",
      loc: (c) => `${c} ਵਿੱਚ`, verb: "ਪੜ੍ਹਦੇ ਹਨ",
      np: (c) => `${c} ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ`,
      most: "ਕਿਸ ਕਾਲਜ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਵਿਦਿਆਰਥੀ ਪੜ੍ਹਦੇ ਹਨ?", least: "ਕਿਸ ਕਾਲਜ ਵਿੱਚ ਸਭ ਤੋਂ ਘੱਟ ਵਿਦਿਆਰਥੀ ਪੜ੍ਹਦੇ ਹਨ?",
      othersLoc: "ਬਾਕੀ ਤਿੰਨ ਕਾਲਜਾਂ ਵਿੱਚ",
    },
  },
  {
    id: "GILL_FAMILY_BUDGET",
    yearly: false,
    totals: [24000, 30000, 36000, 40000, 48000, 60000],
    en: {
      title: () => "Monthly expenditure of the Gill family",
      unit: "rupees", totalLabel: "Total monthly expenditure", description: HIDDEN_NOTE.en,
      categories: ["Food", "Education", "Travel", "Health", "Electricity"],
      howMany: "How much money (in ₹)", howManyMore: "How much more money (in ₹)",
      vp: (c) => `does the family spend on ${c}`, prep: (c) => `on ${c}`,
      share: (c, t) => `What percentage of the monthly expenditure goes on ${c}${t ? " together" : ""}?`,
      np: (c) => `expenditure on ${c}`,
      most: "On which item does the family spend the most?", least: "On which item does the family spend the least?",
      othersVp: "does the family spend on the other three items",
      money: true,
    },
    hi: {
      title: () => "गिल परिवार का मासिक खर्च",
      unit: "रुपये", totalLabel: "कुल मासिक खर्च", description: HIDDEN_NOTE.hi,
      categories: ["भोजन", "शिक्षा", "यात्रा", "स्वास्थ्य", "बिजली"],
      kitne: "कितने", noun: "रुपये", nounObl: "रुपयों",
      loc: (c) => `परिवार ${c} पर`, verb: "खर्च करता है",
      share: (c, t) => `परिवार के मासिक खर्च का कितना प्रतिशत ${c} पर${t ? " मिलाकर" : ""} होता है?`,
      np: (c) => `${c} पर खर्च`,
      most: "परिवार किस मद पर सबसे अधिक खर्च करता है?", least: "परिवार किस मद पर सबसे कम खर्च करता है?",
      othersLoc: "परिवार बाकी तीन मदों पर",
      money: true,
    },
    pa: {
      title: () => "ਗਿੱਲ ਪਰਿਵਾਰ ਦਾ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ",
      unit: "ਰੁਪਏ", totalLabel: "ਕੁੱਲ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ", description: HIDDEN_NOTE.pa,
      categories: ["ਭੋਜਨ", "ਸਿੱਖਿਆ", "ਯਾਤਰਾ", "ਸਿਹਤ", "ਬਿਜਲੀ"],
      kitne: "ਕਿੰਨੇ", noun: "ਰੁਪਏ", nounObl: "ਰੁਪਇਆਂ",
      loc: (c) => `ਪਰਿਵਾਰ ${c} ਉੱਤੇ`, verb: "ਖ਼ਰਚ ਕਰਦਾ ਹੈ",
      share: (c, t) => `ਪਰਿਵਾਰ ਦੇ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ${c} ਉੱਤੇ${t ? " ਮਿਲਾ ਕੇ" : ""} ਹੁੰਦਾ ਹੈ?`,
      np: (c) => `${c} ਉੱਤੇ ਖ਼ਰਚ`,
      most: "ਪਰਿਵਾਰ ਕਿਸ ਮੱਦ ਉੱਤੇ ਸਭ ਤੋਂ ਵੱਧ ਖ਼ਰਚ ਕਰਦਾ ਹੈ?", least: "ਪਰਿਵਾਰ ਕਿਸ ਮੱਦ ਉੱਤੇ ਸਭ ਤੋਂ ਘੱਟ ਖ਼ਰਚ ਕਰਦਾ ਹੈ?",
      othersLoc: "ਪਰਿਵਾਰ ਬਾਕੀ ਤਿੰਨ ਮੱਦਾਂ ਉੱਤੇ",
      money: true,
    },
  },
  {
    id: "BEDI_TEXTILES_STAFF",
    yearly: false,
    totals: [400, 600, 800, 1000, 1200, 1600],
    en: {
      title: () => "Employees of Bedi Textiles in five departments",
      unit: "employees", totalLabel: "Total employees", description: HIDDEN_NOTE.en,
      categories: ["Production", "Sales", "Accounts", "Packing", "Transport"],
      howMany: "How many employees", howManyMore: "How many more employees",
      vp: (c) => `work in ${c}`, prep: (c) => `in ${c}`,
      share: (c, t) => `What percentage of the employees work in ${c}${t ? " together" : ""}?`,
      np: (c) => `number of employees in ${c}`,
      most: "Which department has the most employees?", least: "Which department has the fewest employees?",
      othersVp: "work in the other three departments",
    },
    hi: {
      title: () => "बेदी टेक्सटाइल्स के पाँच विभागों में कर्मचारी",
      unit: "कर्मचारी", totalLabel: "कुल कर्मचारी", description: HIDDEN_NOTE.hi,
      categories: ["उत्पादन", "बिक्री", "लेखा", "पैकिंग", "परिवहन"],
      kitne: "कितने", noun: "कर्मचारी", nounObl: "कर्मचारियों",
      loc: (c) => `${c} विभाग में`, verb: "काम करते हैं", ref: (c) => `${c} विभाग`,
      np: (c) => `${c} विभाग के कर्मचारियों की संख्या`,
      most: "किस विभाग में सबसे अधिक कर्मचारी हैं?", least: "किस विभाग में सबसे कम कर्मचारी हैं?",
      othersLoc: "बाकी तीन विभागों में",
    },
    pa: {
      title: () => "ਬੇਦੀ ਟੈਕਸਟਾਈਲਜ਼ ਦੇ ਪੰਜ ਵਿਭਾਗਾਂ ਵਿੱਚ ਕਰਮਚਾਰੀ",
      unit: "ਕਰਮਚਾਰੀ", totalLabel: "ਕੁੱਲ ਕਰਮਚਾਰੀ", description: HIDDEN_NOTE.pa,
      categories: ["ਉਤਪਾਦਨ", "ਵਿਕਰੀ", "ਲੇਖਾ", "ਪੈਕਿੰਗ", "ਆਵਾਜਾਈ"],
      kitne: "ਕਿੰਨੇ", noun: "ਕਰਮਚਾਰੀ", nounObl: "ਕਰਮਚਾਰੀਆਂ",
      loc: (c) => `${c} ਵਿਭਾਗ ਵਿੱਚ`, verb: "ਕੰਮ ਕਰਦੇ ਹਨ", ref: (c) => `${c} ਵਿਭਾਗ`,
      np: (c) => `${c} ਵਿਭਾਗ ਦੇ ਕਰਮਚਾਰੀਆਂ ਦੀ ਗਿਣਤੀ`,
      most: "ਕਿਸ ਵਿਭਾਗ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਕਰਮਚਾਰੀ ਹਨ?", least: "ਕਿਸ ਵਿਭਾਗ ਵਿੱਚ ਸਭ ਤੋਂ ਘੱਟ ਕਰਮਚਾਰੀ ਹਨ?",
      othersLoc: "ਬਾਕੀ ਤਿੰਨ ਵਿਭਾਗਾਂ ਵਿੱਚ",
    },
  },
  {
    id: "BHIKHI_CROP_AREA",
    yearly: false,
    totals: [400, 500, 600, 800, 1000, 1200],
    en: {
      title: () => "Area under five crops in Bhikhi village (in hectares)",
      unit: "hectares", totalLabel: "Total area", description: HIDDEN_NOTE.en,
      categories: ["Wheat", "Cotton", "Mustard", "Maize", "Potato"],
      howMany: "How many hectares", howManyMore: "How many more hectares",
      vp: (c) => `are under ${c}`, prep: (c) => `under ${c}`,
      share: (c, t) => `What percentage of the total area is under ${c}${t ? " together" : ""}?`,
      np: (c) => `area under ${c}`,
      most: "Which crop is grown on the largest area?", least: "Which crop is grown on the smallest area?",
      othersVp: "are under the other three crops",
    },
    hi: {
      title: () => "भीखी गाँव में पाँच फसलों का क्षेत्रफल (हेक्टेयर में)",
      unit: "हेक्टेयर", totalLabel: "कुल क्षेत्रफल", description: HIDDEN_NOTE.hi,
      categories: ["गेहूँ", "कपास", "सरसों", "मकई", "आलू"],
      kitne: "कितने", noun: "हेक्टेयर में", nounObl: "हेक्टेयर",
      loc: (c) => `${c} की खेती`, verb: "होती है",
      share: (c, t) => `कुल क्षेत्रफल का कितना प्रतिशत ${c} के अंतर्गत${t ? " मिलाकर" : ""} है?`,
      np: (c) => `${c} के अंतर्गत क्षेत्रफल`,
      most: "किस फसल की खेती सबसे अधिक क्षेत्रफल में होती है?", least: "किस फसल की खेती सबसे कम क्षेत्रफल में होती है?",
      othersLoc: "बाकी तीन फसलों की खेती",
    },
    pa: {
      title: () => "ਭੀਖੀ ਪਿੰਡ ਵਿੱਚ ਪੰਜ ਫ਼ਸਲਾਂ ਹੇਠ ਖੇਤਰਫਲ (ਹੈਕਟੇਅਰ ਵਿੱਚ)",
      unit: "ਹੈਕਟੇਅਰ", totalLabel: "ਕੁੱਲ ਖੇਤਰਫਲ", description: HIDDEN_NOTE.pa,
      categories: ["ਕਣਕ", "ਕਪਾਹ", "ਸਰ੍ਹੋਂ", "ਮੱਕੀ", "ਆਲੂ"],
      kitne: "ਕਿੰਨੇ", noun: "ਹੈਕਟੇਅਰ ਵਿੱਚ", nounObl: "ਹੈਕਟੇਅਰ",
      loc: (c) => `${c} ਦੀ ਖੇਤੀ`, verb: "ਹੁੰਦੀ ਹੈ",
      share: (c, t) => `ਕੁੱਲ ਖੇਤਰਫਲ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ${c} ਹੇਠ${t ? " ਮਿਲਾ ਕੇ" : ""} ਹੈ?`,
      np: (c) => `${c} ਹੇਠ ਖੇਤਰਫਲ`,
      most: "ਕਿਸ ਫ਼ਸਲ ਦੀ ਖੇਤੀ ਸਭ ਤੋਂ ਵੱਧ ਖੇਤਰਫਲ ਵਿੱਚ ਹੁੰਦੀ ਹੈ?", least: "ਕਿਸ ਫ਼ਸਲ ਦੀ ਖੇਤੀ ਸਭ ਤੋਂ ਘੱਟ ਖੇਤਰਫਲ ਵਿੱਚ ਹੁੰਦੀ ਹੈ?",
      othersLoc: "ਬਾਕੀ ਤਿੰਨ ਫ਼ਸਲਾਂ ਦੀ ਖੇਤੀ",
    },
  },
  {
    id: "CAR_SHOWROOMS",
    yearly: true,
    totals: [400, 500, 600, 800, 1000, 1200],
    en: {
      title: (y) => `Cars sold by five showrooms in ${y}`,
      unit: "cars", totalLabel: "Total cars sold", description: HIDDEN_NOTE.en,
      categories: ["Sharma Motors", "Gill Motors", "Bajwa Motors", "Sethi Motors", "Kapoor Motors"],
      howMany: "How many cars", howManyMore: "How many more cars",
      vp: (c) => `were sold by ${c}`, prep: (c) => `by ${c}`,
      share: (c, t) => `What percentage of the cars were sold by ${c}${t ? " together" : ""}?`,
      np: (c) => `number of cars sold by ${c}`,
      most: "Which showroom sold the most cars?", least: "Which showroom sold the fewest cars?",
      othersVp: "were sold by the other three showrooms", allVp: "were sold by the five showrooms",
      mostChange: (a, b) => `For which showroom did the number of cars sold change the most from ${a} to ${b}?`,
    },
    hi: {
      title: (y) => `${y} में पाँच शोरूमों द्वारा बेची गई कारें`,
      unit: "कारें", totalLabel: "कुल बेची गई कारें", description: HIDDEN_NOTE.hi,
      categories: ["शर्मा मोटर्स", "गिल मोटर्स", "बाजवा मोटर्स", "सेठी मोटर्स", "कपूर मोटर्स"],
      kitne: "कितनी", noun: "कारें", nounObl: "कारों",
      loc: (c) => `${c} द्वारा`, verb: "बेची गईं",
      np: (c) => `${c} द्वारा बेची गई कारों की संख्या`,
      most: "किस शोरूम ने सबसे अधिक कारें बेचीं?", least: "किस शोरूम ने सबसे कम कारें बेचीं?",
      othersLoc: "बाकी तीन शोरूमों द्वारा", allLoc: "पाँचों शोरूमों द्वारा",
      mostChange: (a, b) => `${a} से ${b} तक किस शोरूम द्वारा बेची गई कारों की संख्या में सबसे अधिक परिवर्तन हुआ?`,
    },
    pa: {
      title: (y) => `${y} ਵਿੱਚ ਪੰਜ ਸ਼ੋਅਰੂਮਾਂ ਵੱਲੋਂ ਵੇਚੀਆਂ ਗਈਆਂ ਕਾਰਾਂ`,
      unit: "ਕਾਰਾਂ", totalLabel: "ਕੁੱਲ ਵੇਚੀਆਂ ਕਾਰਾਂ", description: HIDDEN_NOTE.pa,
      categories: ["ਸ਼ਰਮਾ ਮੋਟਰਜ਼", "ਗਿੱਲ ਮੋਟਰਜ਼", "ਬਾਜਵਾ ਮੋਟਰਜ਼", "ਸੇਠੀ ਮੋਟਰਜ਼", "ਕਪੂਰ ਮੋਟਰਜ਼"],
      kitne: "ਕਿੰਨੀਆਂ", noun: "ਕਾਰਾਂ", nounObl: "ਕਾਰਾਂ",
      loc: (c) => `${c} ਵੱਲੋਂ`, verb: "ਵੇਚੀਆਂ ਗਈਆਂ",
      np: (c) => `${c} ਵੱਲੋਂ ਵੇਚੀਆਂ ਗਈਆਂ ਕਾਰਾਂ ਦੀ ਗਿਣਤੀ`,
      most: "ਕਿਸ ਸ਼ੋਅਰੂਮ ਨੇ ਸਭ ਤੋਂ ਵੱਧ ਕਾਰਾਂ ਵੇਚੀਆਂ?", least: "ਕਿਸ ਸ਼ੋਅਰੂਮ ਨੇ ਸਭ ਤੋਂ ਘੱਟ ਕਾਰਾਂ ਵੇਚੀਆਂ?",
      othersLoc: "ਬਾਕੀ ਤਿੰਨ ਸ਼ੋਅਰੂਮਾਂ ਵੱਲੋਂ", allLoc: "ਪੰਜਾਂ ਸ਼ੋਅਰੂਮਾਂ ਵੱਲੋਂ",
      mostChange: (a, b) => `${a} ਤੋਂ ${b} ਤੱਕ ਕਿਸ ਸ਼ੋਅਰੂਮ ਵੱਲੋਂ ਵੇਚੀਆਂ ਗਈਆਂ ਕਾਰਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਤਬਦੀਲੀ ਆਈ?`,
    },
  },
  {
    id: "BOOK_DEPOT_LANGUAGES",
    yearly: true,
    totals: [800, 1000, 1200, 1600, 2000, 2400],
    en: {
      title: (y) => `Books sold by Lahori Book Depot in five languages in ${y}`,
      unit: "books", totalLabel: "Total books sold", description: HIDDEN_NOTE.en,
      categories: ["Hindi", "Punjabi", "English", "Urdu", "Sanskrit"],
      howMany: "How many books", howManyMore: "How many more books",
      vp: (c) => `were sold in ${c}`, prep: (c) => `in ${c}`,
      share: (c, t) => `What percentage of the books sold were in ${c}${t ? " together" : ""}?`,
      np: (c) => `number of books sold in ${c}`,
      most: "In which language were the most books sold?", least: "In which language were the fewest books sold?",
      othersVp: "were sold in the other three languages", allVp: "were sold in the five languages",
      mostChange: (a, b) => `For which language did the number of books sold change the most from ${a} to ${b}?`,
    },
    hi: {
      title: (y) => `${y} में लाहौरी बुक डिपो पर पाँच भाषाओं में बिकी पुस्तकें`,
      unit: "पुस्तकें", totalLabel: "कुल बिकी पुस्तकें", description: HIDDEN_NOTE.hi,
      categories: ["हिंदी", "पंजाबी", "अंग्रेज़ी", "उर्दू", "संस्कृत"],
      kitne: "कितनी", noun: "पुस्तकें", nounObl: "पुस्तकों",
      loc: (c) => `${c} में`, verb: "बिकीं",
      share: (c, t) => `कुल बिकी पुस्तकों में से कितने प्रतिशत ${c} में${t ? " मिलाकर" : ""} थीं?`,
      np: (c) => `${c} में बिकी पुस्तकों की संख्या`,
      most: "किस भाषा में सबसे अधिक पुस्तकें बिकीं?", least: "किस भाषा में सबसे कम पुस्तकें बिकीं?",
      othersLoc: "बाकी तीन भाषाओं में", allLoc: "पाँचों भाषाओं में",
      mostChange: (a, b) => `${a} से ${b} तक किस भाषा में बिकी पुस्तकों की संख्या में सबसे अधिक परिवर्तन हुआ?`,
    },
    pa: {
      title: (y) => `${y} ਵਿੱਚ ਲਾਹੌਰੀ ਬੁੱਕ ਡਿਪੂ ਉੱਤੇ ਪੰਜ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਵਿਕੀਆਂ ਕਿਤਾਬਾਂ`,
      unit: "ਕਿਤਾਬਾਂ", totalLabel: "ਕੁੱਲ ਵਿਕੀਆਂ ਕਿਤਾਬਾਂ", description: HIDDEN_NOTE.pa,
      categories: ["ਹਿੰਦੀ", "ਪੰਜਾਬੀ", "ਅੰਗਰੇਜ਼ੀ", "ਉਰਦੂ", "ਸੰਸਕ੍ਰਿਤ"],
      kitne: "ਕਿੰਨੀਆਂ", noun: "ਕਿਤਾਬਾਂ", nounObl: "ਕਿਤਾਬਾਂ",
      loc: (c) => `${c} ਵਿੱਚ`, verb: "ਵਿਕੀਆਂ",
      share: (c, t) => `ਕੁੱਲ ਵਿਕੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${c} ਵਿੱਚ${t ? " ਮਿਲਾ ਕੇ" : ""} ਸਨ?`,
      np: (c) => `${c} ਵਿੱਚ ਵਿਕੀਆਂ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ`,
      most: "ਕਿਸ ਭਾਸ਼ਾ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਕਿਤਾਬਾਂ ਵਿਕੀਆਂ?", least: "ਕਿਸ ਭਾਸ਼ਾ ਵਿੱਚ ਸਭ ਤੋਂ ਘੱਟ ਕਿਤਾਬਾਂ ਵਿਕੀਆਂ?",
      othersLoc: "ਬਾਕੀ ਤਿੰਨ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ", allLoc: "ਪੰਜਾਂ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ",
      mostChange: (a, b) => `${a} ਤੋਂ ${b} ਤੱਕ ਕਿਸ ਭਾਸ਼ਾ ਵਿੱਚ ਵਿਕੀਆਂ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਤਬਦੀਲੀ ਆਈ?`,
    },
  },
  {
    id: "HILL_STATION_TOURISTS",
    yearly: true,
    totals: [1000, 1200, 1500, 1600, 2000, 2400],
    en: {
      title: (y) => `Tourists sent by Sandhu Travels to five hill stations in ${y}`,
      unit: "tourists", totalLabel: "Total tourists", description: HIDDEN_NOTE.en,
      categories: ["Shimla", "Manali", "Dalhousie", "Kasauli", "Dharamshala"],
      howMany: "How many tourists", howManyMore: "How many more tourists",
      vp: (c) => `visited ${c}`, prep: (c) => c,
      share: (c, t) => `What percentage of the tourists visited ${c}${t ? " together" : ""}?`,
      np: (c) => `number of tourists who visited ${c}`,
      most: "Which hill station did the most tourists visit?", least: "Which hill station did the fewest tourists visit?",
      othersVp: "visited the other three hill stations", allVp: "visited the five hill stations",
      mostChange: (a, b) => `For which hill station did the number of tourists change the most from ${a} to ${b}?`,
    },
    hi: {
      title: (y) => `${y} में संधू ट्रैवल्स द्वारा पाँच पर्वतीय स्थलों पर भेजे गए पर्यटक`,
      unit: "पर्यटक", totalLabel: "कुल पर्यटक", description: HIDDEN_NOTE.hi,
      categories: ["शिमला", "मनाली", "डलहौज़ी", "कसौली", "धर्मशाला"],
      kitne: "कितने", noun: "पर्यटक", nounObl: "पर्यटकों",
      loc: (c) => `${c} की यात्रा पर`, verb: "गए",
      np: (c) => `${c} की यात्रा पर गए पर्यटकों की संख्या`,
      most: "किस पर्वतीय स्थल की यात्रा पर सबसे अधिक पर्यटक गए?", least: "किस पर्वतीय स्थल की यात्रा पर सबसे कम पर्यटक गए?",
      othersLoc: "बाकी तीन पर्वतीय स्थलों की यात्रा पर", allLoc: "पाँचों पर्वतीय स्थलों की यात्रा पर",
      mostChange: (a, b) => `${a} से ${b} तक किस पर्वतीय स्थल की यात्रा पर गए पर्यटकों की संख्या में सबसे अधिक परिवर्तन हुआ?`,
    },
    pa: {
      title: (y) => `${y} ਵਿੱਚ ਸੰਧੂ ਟ੍ਰੈਵਲਜ਼ ਵੱਲੋਂ ਪੰਜ ਪਹਾੜੀ ਥਾਵਾਂ ਉੱਤੇ ਭੇਜੇ ਗਏ ਸੈਲਾਨੀ`,
      unit: "ਸੈਲਾਨੀ", totalLabel: "ਕੁੱਲ ਸੈਲਾਨੀ", description: HIDDEN_NOTE.pa,
      categories: ["ਸ਼ਿਮਲਾ", "ਮਨਾਲੀ", "ਡਲਹੌਜ਼ੀ", "ਕਸੌਲੀ", "ਧਰਮਸ਼ਾਲਾ"],
      kitne: "ਕਿੰਨੇ", noun: "ਸੈਲਾਨੀ", nounObl: "ਸੈਲਾਨੀਆਂ",
      loc: (c) => `${c} ਦੀ ਯਾਤਰਾ ਉੱਤੇ`, verb: "ਗਏ",
      np: (c) => `${c} ਦੀ ਯਾਤਰਾ ਉੱਤੇ ਗਏ ਸੈਲਾਨੀਆਂ ਦੀ ਗਿਣਤੀ`,
      most: "ਕਿਸ ਪਹਾੜੀ ਥਾਂ ਦੀ ਯਾਤਰਾ ਉੱਤੇ ਸਭ ਤੋਂ ਵੱਧ ਸੈਲਾਨੀ ਗਏ?", least: "ਕਿਸ ਪਹਾੜੀ ਥਾਂ ਦੀ ਯਾਤਰਾ ਉੱਤੇ ਸਭ ਤੋਂ ਘੱਟ ਸੈਲਾਨੀ ਗਏ?",
      othersLoc: "ਬਾਕੀ ਤਿੰਨ ਪਹਾੜੀ ਥਾਵਾਂ ਦੀ ਯਾਤਰਾ ਉੱਤੇ", allLoc: "ਪੰਜਾਂ ਪਹਾੜੀ ਥਾਵਾਂ ਦੀ ਯਾਤਰਾ ਉੱਤੇ",
      mostChange: (a, b) => `${a} ਤੋਂ ${b} ਤੱਕ ਕਿਸ ਪਹਾੜੀ ਥਾਂ ਦੀ ਯਾਤਰਾ ਉੱਤੇ ਗਏ ਸੈਲਾਨੀਆਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਤਬਦੀਲੀ ਆਈ?`,
    },
  },
  {
    id: "JALANDHAR_ADMISSIONS",
    yearly: true,
    totals: [600, 800, 1000, 1200, 1500, 1600],
    en: {
      title: (y) => `Students admitted to five colleges of Jalandhar in ${y}`,
      unit: "students", totalLabel: "Total admissions", description: HIDDEN_NOTE.en,
      categories: ["Lyallpur Khalsa College", "Doaba College", "Apeejay College", "Hans Raj College", "Guru Amardas College"],
      howMany: "How many students", howManyMore: "How many more students",
      vp: (c) => `were admitted to ${c}`, prep: (c) => `to ${c}`,
      share: (c, t) => `What percentage of the students were admitted to ${c}${t ? " together" : ""}?`,
      np: (c) => `number of students admitted to ${c}`,
      most: "Which college admitted the most students?", least: "Which college admitted the fewest students?",
      othersVp: "were admitted to the other three colleges", allVp: "were admitted to the five colleges",
      mostChange: (a, b) => `For which college did the number of admissions change the most from ${a} to ${b}?`,
    },
    hi: {
      title: (y) => `${y} में जालंधर के पाँच कॉलेजों में प्रवेश लेने वाले विद्यार्थी`,
      unit: "विद्यार्थी", totalLabel: "कुल प्रवेश", description: HIDDEN_NOTE.hi,
      categories: ["लायलपुर खालसा कॉलेज", "दोआबा कॉलेज", "एपीजे कॉलेज", "हंसराज कॉलेज", "गुरु अमरदास कॉलेज"],
      kitne: "कितने", noun: "विद्यार्थियों ने", nounObl: "विद्यार्थियों",
      loc: (c) => `${c} में`, verb: "प्रवेश लिया",
      share: (c, t) => `कुल विद्यार्थियों में से कितने प्रतिशत ने ${c} में${t ? " मिलाकर" : ""} प्रवेश लिया?`,
      np: (c) => `${c} में प्रवेश लेने वाले विद्यार्थियों की संख्या`,
      most: "किस कॉलेज में सबसे अधिक विद्यार्थियों ने प्रवेश लिया?", least: "किस कॉलेज में सबसे कम विद्यार्थियों ने प्रवेश लिया?",
      othersLoc: "बाकी तीन कॉलेजों में", allLoc: "पाँचों कॉलेजों में",
      mostChange: (a, b) => `${a} से ${b} तक किस कॉलेज में प्रवेश लेने वाले विद्यार्थियों की संख्या में सबसे अधिक परिवर्तन हुआ?`,
    },
    pa: {
      title: (y) => `${y} ਵਿੱਚ ਜਲੰਧਰ ਦੇ ਪੰਜ ਕਾਲਜਾਂ ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀ`,
      unit: "ਵਿਦਿਆਰਥੀ", totalLabel: "ਕੁੱਲ ਦਾਖ਼ਲੇ", description: HIDDEN_NOTE.pa,
      categories: ["ਲਾਇਲਪੁਰ ਖ਼ਾਲਸਾ ਕਾਲਜ", "ਦੁਆਬਾ ਕਾਲਜ", "ਏਪੀਜੇ ਕਾਲਜ", "ਹੰਸਰਾਜ ਕਾਲਜ", "ਗੁਰੂ ਅਮਰਦਾਸ ਕਾਲਜ"],
      kitne: "ਕਿੰਨੇ", noun: "ਵਿਦਿਆਰਥੀਆਂ ਨੇ", nounObl: "ਵਿਦਿਆਰਥੀਆਂ",
      loc: (c) => `${c} ਵਿੱਚ`, verb: "ਦਾਖ਼ਲਾ ਲਿਆ",
      share: (c, t) => `ਕੁੱਲ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਨੇ ${c} ਵਿੱਚ${t ? " ਮਿਲਾ ਕੇ" : ""} ਦਾਖ਼ਲਾ ਲਿਆ?`,
      np: (c) => `${c} ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ`,
      most: "ਕਿਸ ਕਾਲਜ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਦਾਖ਼ਲਾ ਲਿਆ?", least: "ਕਿਸ ਕਾਲਜ ਵਿੱਚ ਸਭ ਤੋਂ ਘੱਟ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਦਾਖ਼ਲਾ ਲਿਆ?",
      othersLoc: "ਬਾਕੀ ਤਿੰਨ ਕਾਲਜਾਂ ਵਿੱਚ", allLoc: "ਪੰਜਾਂ ਕਾਲਜਾਂ ਵਿੱਚ",
      mostChange: (a, b) => `${a} ਤੋਂ ${b} ਤੱਕ ਕਿਸ ਕਾਲਜ ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਤਬਦੀਲੀ ਆਈ?`,
    },
  },
];

export const PIE_YEARLY_CONTEXTS = PIE_CONTEXTS.filter((c) => c.yearly);

/**
 * The language-specific sentence builders used by every DI-005 generator.
 * Each function returns one finished sentence in the chosen language.
 */
export type PieWords = ReturnType<typeof pieWords>;

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function pieWords(lang: PieLang, ctx: PieContext) {
  const en = ctx.en;
  const nat = lang === "en" ? undefined : lang === "hi" ? ctx.hi : ctx.pa;
  const hi = lang === "hi";
  const end = lang === "en" ? "." : "।";
  const and = lang === "en" ? "and" : hi ? "और" : "ਅਤੇ";
  const ref = (c: string) => (nat?.ref ? nat.ref(c) : c);
  const money = Boolean(en.money);
  const fmt = (v: number) => (money ? `₹${v}` : String(v));
  const both = (a: string, b: string) => `${a} ${and} ${b}`;
  const yearNp = (c: string, y: number) =>
    lang === "en" ? `${en.np(c)} in ${y}` : hi ? `${y} में ${nat!.np(c)}` : `${y} ਵਿੱਚ ${nat!.np(c)}`;
  const capNp = (c: string) => (lang === "en" ? cap(en.np(c)) : nat!.np(c));
  const pctOf = (p: number, total: number) =>
    lang === "en"
      ? `${p}% of ${fmt(total)} = ${total} × ${p} ÷ 100`
      : hi
        ? `${fmt(total)} का ${p}% = ${total} × ${p} ÷ 100`
        : `${fmt(total)} ਦਾ ${p}% = ${total} × ${p} ÷ 100`;

  return {
    lang, end, and, ref, fmt, both, money, cap: capNp,
    title: (y?: number) => (lang === "en" ? en.title(y) : nat!.title(y)),
    unit: lang === "en" ? en.unit : nat!.unit,
    totalLabel: lang === "en" ? en.totalLabel : nat!.totalLabel,
    description: lang === "en" ? en.description : nat!.description,
    categories: lang === "en" ? en.categories : nat!.categories,
    pctOf,
    /** "Number of students in Khalsa College = 20% of 1200 = 1200 × 20 ÷ 100 = 240." */
    countStep: (c: string, p: number, total: number, v: number, year?: number) =>
      `${year === undefined ? capNp(c) : lang === "en" ? cap(yearNp(c, year)) : yearNp(c, year)} = ${pctOf(p, total)} = ${fmt(v)}${end}`,
    count: (c: string) =>
      lang === "en" ? `${en.howMany} ${en.vp(c)}?` : `${nat!.loc(c)} ${nat!.kitne} ${nat!.noun} ${nat!.verb}?`,
    countYears: (c: string, years: string) =>
      lang === "en"
        ? `${en.howMany} ${en.vp(c)} in ${years}?`
        : hi
          ? `${years} में ${nat!.loc(c)} ${nat!.kitne} ${nat!.noun} ${nat!.verb}?`
          : `${years} ਵਿੱਚ ${nat!.loc(c)} ${nat!.kitne} ${nat!.noun} ${nat!.verb}?`,
    countAllYears: (y1: number, y2: number) =>
      lang === "en"
        ? `${en.howMany} ${en.allVp} in ${y1} and ${y2} together?`
        : hi
          ? `${y1} और ${y2} में मिलाकर ${nat!.allLoc} ${nat!.kitne} ${nat!.noun} ${nat!.verb}?`
          : `${y1} ਅਤੇ ${y2} ਵਿੱਚ ਮਿਲਾ ਕੇ ${nat!.allLoc} ${nat!.kitne} ${nat!.noun} ${nat!.verb}?`,
    more: (a: string, b: string) =>
      lang === "en"
        ? `${en.howManyMore} ${en.vp(a)} than ${en.prep(b)}?`
        : hi
          ? `${nat!.loc(a)} ${ref(b)} की तुलना में ${nat!.kitne} अधिक ${nat!.noun} ${nat!.verb}?`
          : `${nat!.loc(a)} ${ref(b)} ਨਾਲੋਂ ${nat!.kitne} ਵੱਧ ${nat!.noun} ${nat!.verb}?`,
    rest: (a: string, b: string) =>
      lang === "en"
        ? `${en.howMany} ${en.othersVp}, apart from ${a} and ${b}?`
        : hi
          ? `${ref(a)} और ${ref(b)} को छोड़कर, ${nat!.othersLoc} ${nat!.kitne} ${nat!.noun} ${nat!.verb}?`
          : `${ref(a)} ਅਤੇ ${ref(b)} ਨੂੰ ਛੱਡ ਕੇ, ${nat!.othersLoc} ${nat!.kitne} ${nat!.noun} ${nat!.verb}?`,
    share: (c: string, together = false) => {
      if (lang === "en") return en.share(c, together);
      if (nat!.share) return nat!.share(c, together);
      return hi
        ? `कुल ${nat!.nounObl} में से कितने प्रतिशत ${nat!.loc(c)}${together ? " मिलाकर" : ""} ${nat!.verb}?`
        : `ਕੁੱਲ ${nat!.nounObl} ਵਿੱਚੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${nat!.loc(c)}${together ? " ਮਿਲਾ ਕੇ" : ""} ${nat!.verb}?`;
    },
    np: (c: string) => (lang === "en" ? en.np(c) : nat!.np(c)),
    yearNp,
    most: lang === "en" ? en.most : nat!.most,
    least: lang === "en" ? en.least : nat!.least,
    mostChange: (y1: number, y2: number) => (lang === "en" ? en.mostChange!(y1, y2) : nat!.mostChange!(y1, y2)),
    ratio: (a: string, b: string) =>
      lang === "en"
        ? `What is the ratio of the ${en.np(a)} to the ${en.np(b)}?`
        : hi
          ? `${nat!.np(a)} और ${nat!.np(b)} का अनुपात क्या है?`
          : `${nat!.np(a)} ਅਤੇ ${nat!.np(b)} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    ratioYears: (c: string, y1: number, y2: number, group = false) =>
      lang === "en"
        ? `What is the ratio of the ${group ? "total " : ""}${en.np(c)} in ${y1} to that in ${y2}?`
        : hi
          ? `${y1} और ${y2} में ${nat!.np(c)} का अनुपात क्या है?`
          : `${y1} ਅਤੇ ${y2} ਵਿੱਚ ${nat!.np(c)} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    excess: (a: string, b: string) =>
      lang === "en"
        ? `By what percent is the ${en.np(a)} more than the ${en.np(b)}?`
        : hi
          ? `${nat!.np(a)}, ${nat!.np(b)} से कितने प्रतिशत अधिक है?`
          : `${nat!.np(a)}, ${nat!.np(b)} ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`,
    change: (c: string, y1: number, y2: number, up: boolean, group = false) =>
      lang === "en"
        ? `By how much did the ${group ? "total " : ""}${en.np(c)} ${up ? "increase" : "decrease"} from ${y1} to ${y2}?`
        : hi
          ? `${y1} से ${y2} तक ${nat!.np(c)} में कितनी ${up ? "वृद्धि" : "कमी"} हुई?`
          : `${y1} ਤੋਂ ${y2} ਤੱਕ ${nat!.np(c)} ਵਿੱਚ ${up ? "ਕਿੰਨਾ ਵਾਧਾ ਹੋਇਆ" : "ਕਿੰਨੀ ਕਮੀ ਹੋਈ"}?`,
    percentChange: (c: string, y1: number, y2: number, up: boolean) =>
      lang === "en"
        ? `By what percent did the ${en.np(c)} ${up ? "increase" : "decrease"} from ${y1} to ${y2}?`
        : hi
          ? `${y1} से ${y2} तक ${nat!.np(c)} में कितने प्रतिशत की ${up ? "वृद्धि" : "कमी"} हुई?`
          : `${y1} ਤੋਂ ${y2} ਤੱਕ ${nat!.np(c)} ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${up ? "ਵਾਧਾ ਹੋਇਆ" : "ਕਮੀ ਹੋਈ"}?`,
    sumOf: (a: string, ya: number, b: string, yb: number) =>
      lang === "en"
        ? `What is the sum of the ${yearNp(a, ya)} and the ${yearNp(b, yb)}?`
        : hi
          ? `${yearNp(a, ya)} और ${yearNp(b, yb)} का योग कितना है?`
          : `${yearNp(a, ya)} ਅਤੇ ${yearNp(b, yb)} ਦਾ ਜੋੜ ਕਿੰਨਾ ਹੈ?`,
    percentOf: (a: string, ya: number, b: string, yb: number) =>
      lang === "en"
        ? `The ${yearNp(a, ya)} is what percent of the ${yearNp(b, yb)}?`
        : hi
          ? `${yearNp(a, ya)}, ${yearNp(b, yb)} का कितना प्रतिशत है?`
          : `${yearNp(a, ya)}, ${yearNp(b, yb)} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
    average: (cs: readonly string[], y: number) => {
      const group = lang === "en" ? `${cs[0]}, ${cs[1]} and ${cs[2]}` : hi ? `${cs[0]}, ${cs[1]} और ${cs[2]}` : `${cs[0]}, ${cs[1]} ਅਤੇ ${cs[2]}`;
      if (lang === "en") return `What is the average ${en.np(group)} in ${y}?`;
      const np = nat!.np(group);
      return hi
        ? `${y} में ${np.replace(/की संख्या$/u, "की औसत संख्या")} कितनी है?`
        : `${y} ਵਿੱਚ ${np.replace(/ਦੀ ਗਿਣਤੀ$/u, "ਦੀ ਔਸਤ ਗਿਣਤੀ")} ਕਿੰਨੀ ਹੈ?`;
    },
  };
}
