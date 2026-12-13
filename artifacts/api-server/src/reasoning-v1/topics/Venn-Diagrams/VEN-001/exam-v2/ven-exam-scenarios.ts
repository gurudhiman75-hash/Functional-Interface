// Natural exam scenarios for the counting questions (VEN-CP005 to VEN-CP010, VEN-CP012).
// Every set in a scenario shares one verb, so a question reads the same way in all three languages.
import { tx, type L, type Text } from "./ven-exam-common.ts";

export type Verb = { en: string; enNeg: string; hi: string; hiNeg: string; pa: string; paNeg: string };
export type Scenario = {
  id: string;
  people: Text;
  peopleObl: Text;
  /** Opening with the group size; {N} is replaced by the number. */
  frame: Text;
  /** Opening when the size is not given. */
  frameNoN: Text;
  /** Question that asks for the size of the group. */
  totalQ: Text;
  items: readonly [Text, Text, Text];
  verb: Verb;
};

const like: Verb = { en: "like", enNeg: "do not like", hi: "पसंद करते हैं", hiNeg: "पसंद नहीं करते", pa: "ਪਸੰਦ ਕਰਦੇ ਹਨ", paNeg: "ਪਸੰਦ ਨਹੀਂ ਕਰਦੇ" };

export const SCENARIOS: readonly Scenario[] = [
  {
    id: "DRINKS",
    people: tx("people", "लोग", "ਲੋਕ"),
    peopleObl: tx("people", "लोगों", "ਲੋਕਾਂ"),
    frame: tx("In a survey of {N} people", "{N} लोगों के एक सर्वेक्षण में", "{N} ਲੋਕਾਂ ਦੇ ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ"),
    frameNoN: tx("In a survey", "एक सर्वेक्षण में", "ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ"),
    totalQ: tx("how many people were surveyed?", "सर्वेक्षण में कितने लोग शामिल थे?", "ਸਰਵੇਖਣ ਵਿੱਚ ਕਿੰਨੇ ਲੋਕ ਸ਼ਾਮਲ ਸਨ?"),
    items: [tx("tea", "चाय", "ਚਾਹ"), tx("coffee", "कॉफ़ी", "ਕੌਫ਼ੀ"), tx("juice", "जूस", "ਜੂਸ")],
    verb: like,
  },
  {
    id: "SPORTS",
    people: tx("students", "छात्र", "ਵਿਦਿਆਰਥੀ"),
    peopleObl: tx("students", "छात्रों", "ਵਿਦਿਆਰਥੀਆਂ"),
    frame: tx("In a class of {N} students", "{N} छात्रों की एक कक्षा में", "{N} ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਇੱਕ ਜਮਾਤ ਵਿੱਚ"),
    frameNoN: tx("In a class", "एक कक्षा में", "ਇੱਕ ਜਮਾਤ ਵਿੱਚ"),
    totalQ: tx("how many students are there in the class?", "कक्षा में कितने छात्र हैं?", "ਜਮਾਤ ਵਿੱਚ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀ ਹਨ?"),
    items: [tx("cricket", "क्रिकेट", "ਕ੍ਰਿਕਟ"), tx("football", "फ़ुटबॉल", "ਫੁੱਟਬਾਲ"), tx("hockey", "हॉकी", "ਹਾਕੀ")],
    verb: { en: "play", enNeg: "do not play", hi: "खेलते हैं", hiNeg: "नहीं खेलते", pa: "ਖੇਡਦੇ ਹਨ", paNeg: "ਨਹੀਂ ਖੇਡਦੇ" },
  },
  {
    id: "LANGUAGES",
    people: tx("employees", "कर्मचारी", "ਕਰਮਚਾਰੀ"),
    peopleObl: tx("employees", "कर्मचारियों", "ਕਰਮਚਾਰੀਆਂ"),
    frame: tx("In an office of {N} employees", "{N} कर्मचारियों वाले एक कार्यालय में", "{N} ਕਰਮਚਾਰੀਆਂ ਵਾਲੇ ਇੱਕ ਦਫ਼ਤਰ ਵਿੱਚ"),
    frameNoN: tx("In an office", "एक कार्यालय में", "ਇੱਕ ਦਫ਼ਤਰ ਵਿੱਚ"),
    totalQ: tx("how many employees work in the office?", "कार्यालय में कितने कर्मचारी हैं?", "ਦਫ਼ਤਰ ਵਿੱਚ ਕਿੰਨੇ ਕਰਮਚਾਰੀ ਹਨ?"),
    items: [tx("Hindi", "हिंदी", "ਹਿੰਦੀ"), tx("English", "अंग्रेज़ी", "ਅੰਗਰੇਜ਼ੀ"), tx("Punjabi", "पंजाबी", "ਪੰਜਾਬੀ")],
    verb: { en: "speak", enNeg: "do not speak", hi: "बोलते हैं", hiNeg: "नहीं बोलते", pa: "ਬੋਲਦੇ ਹਨ", paNeg: "ਨਹੀਂ ਬੋਲਦੇ" },
  },
  {
    id: "FRUITS",
    people: tx("children", "बच्चे", "ਬੱਚੇ"),
    peopleObl: tx("children", "बच्चों", "ਬੱਚਿਆਂ"),
    frame: tx("In a group of {N} children", "{N} बच्चों के एक समूह में", "{N} ਬੱਚਿਆਂ ਦੇ ਇੱਕ ਸਮੂਹ ਵਿੱਚ"),
    frameNoN: tx("In a group of children", "बच्चों के एक समूह में", "ਬੱਚਿਆਂ ਦੇ ਇੱਕ ਸਮੂਹ ਵਿੱਚ"),
    totalQ: tx("how many children are in the group?", "समूह में कितने बच्चे हैं?", "ਸਮੂਹ ਵਿੱਚ ਕਿੰਨੇ ਬੱਚੇ ਹਨ?"),
    items: [tx("apples", "सेब", "ਸੇਬ"), tx("mangoes", "आम", "ਅੰਬ"), tx("bananas", "केले", "ਕੇਲੇ")],
    verb: like,
  },
  {
    id: "READING",
    people: tx("residents", "निवासी", "ਵਸਨੀਕ"),
    peopleObl: tx("residents", "निवासियों", "ਵਸਨੀਕਾਂ"),
    frame: tx("In a locality of {N} residents", "{N} निवासियों वाले एक मोहल्ले में", "{N} ਵਸਨੀਕਾਂ ਵਾਲੇ ਇੱਕ ਮੁਹੱਲੇ ਵਿੱਚ"),
    frameNoN: tx("In a locality", "एक मोहल्ले में", "ਇੱਕ ਮੁਹੱਲੇ ਵਿੱਚ"),
    totalQ: tx("how many residents live in the locality?", "मोहल्ले में कितने निवासी हैं?", "ਮੁਹੱਲੇ ਵਿੱਚ ਕਿੰਨੇ ਵਸਨੀਕ ਹਨ?"),
    items: [tx("newspapers", "अख़बार", "ਅਖ਼ਬਾਰ"), tx("magazines", "पत्रिकाएँ", "ਰਸਾਲੇ"), tx("novels", "उपन्यास", "ਨਾਵਲ")],
    verb: { en: "read", enNeg: "do not read", hi: "पढ़ते हैं", hiNeg: "नहीं पढ़ते", pa: "ਪੜ੍ਹਦੇ ਹਨ", paNeg: "ਨਹੀਂ ਪੜ੍ਹਦੇ" },
  },
  {
    id: "HOBBIES",
    people: tx("members", "सदस्य", "ਮੈਂਬਰ"),
    peopleObl: tx("members", "सदस्यों", "ਮੈਂਬਰਾਂ"),
    frame: tx("In a cultural society of {N} members", "{N} सदस्यों वाली एक सांस्कृतिक संस्था में", "{N} ਮੈਂਬਰਾਂ ਵਾਲੀ ਇੱਕ ਸੱਭਿਆਚਾਰਕ ਸੰਸਥਾ ਵਿੱਚ"),
    frameNoN: tx("In a cultural society", "एक सांस्कृतिक संस्था में", "ਇੱਕ ਸੱਭਿਆਚਾਰਕ ਸੰਸਥਾ ਵਿੱਚ"),
    totalQ: tx("how many members does the society have?", "संस्था में कितने सदस्य हैं?", "ਸੰਸਥਾ ਵਿੱਚ ਕਿੰਨੇ ਮੈਂਬਰ ਹਨ?"),
    items: [tx("music", "संगीत", "ਸੰਗੀਤ"), tx("dance", "नृत्य", "ਨਾਚ"), tx("painting", "चित्रकला", "ਚਿੱਤਰਕਾਰੀ")],
    verb: { en: "learn", enNeg: "do not learn", hi: "सीखते हैं", hiNeg: "नहीं सीखते", pa: "ਸਿੱਖਦੇ ਹਨ", paNeg: "ਨਹੀਂ ਸਿੱਖਦੇ" },
  },
  {
    id: "SUBJECTS",
    people: tx("students", "छात्र", "ਵਿਦਿਆਰਥੀ"),
    peopleObl: tx("students", "छात्रों", "ਵਿਦਿਆਰਥੀਆਂ"),
    frame: tx("In a school survey of {N} students", "{N} छात्रों के एक विद्यालय सर्वेक्षण में", "{N} ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਇੱਕ ਸਕੂਲ ਸਰਵੇਖਣ ਵਿੱਚ"),
    frameNoN: tx("In a school survey", "एक विद्यालय सर्वेक्षण में", "ਇੱਕ ਸਕੂਲ ਸਰਵੇਖਣ ਵਿੱਚ"),
    totalQ: tx("how many students took part in the survey?", "सर्वेक्षण में कितने छात्र शामिल थे?", "ਸਰਵੇਖਣ ਵਿੱਚ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀ ਸ਼ਾਮਲ ਸਨ?"),
    items: [tx("Maths", "गणित", "ਗਣਿਤ"), tx("Science", "विज्ञान", "ਵਿਗਿਆਨ"), tx("History", "इतिहास", "ਇਤਿਹਾਸ")],
    verb: like,
  },
  {
    id: "INSTRUMENTS",
    people: tx("students", "छात्र", "ਵਿਦਿਆਰਥੀ"),
    peopleObl: tx("students", "छात्रों", "ਵਿਦਿਆਰਥੀਆਂ"),
    frame: tx("In a music school of {N} students", "{N} छात्रों वाले एक संगीत विद्यालय में", "{N} ਵਿਦਿਆਰਥੀਆਂ ਵਾਲੇ ਇੱਕ ਸੰਗੀਤ ਸਕੂਲ ਵਿੱਚ"),
    frameNoN: tx("In a music school", "एक संगीत विद्यालय में", "ਇੱਕ ਸੰਗੀਤ ਸਕੂਲ ਵਿੱਚ"),
    totalQ: tx("how many students are there in the school?", "विद्यालय में कितने छात्र हैं?", "ਸਕੂਲ ਵਿੱਚ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀ ਹਨ?"),
    items: [tx("the guitar", "गिटार", "ਗਿਟਾਰ"), tx("the flute", "बाँसुरी", "ਬੰਸਰੀ"), tx("the tabla", "तबला", "ਤਬਲਾ")],
    verb: { en: "play", enNeg: "do not play", hi: "बजाते हैं", hiNeg: "नहीं बजाते", pa: "ਵਜਾਉਂਦੇ ਹਨ", paNeg: "ਨਹੀਂ ਵਜਾਉਂਦੇ" },
  },
];

export const vPos = (s: Scenario, l: L) => (l === "hi" ? s.verb.hi : l === "pa" ? s.verb.pa : s.verb.en);
export const vNeg = (s: Scenario, l: L) => (l === "hi" ? s.verb.hiNeg : l === "pa" ? s.verb.paNeg : s.verb.enNeg);
