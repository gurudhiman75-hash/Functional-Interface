// Natural row names for the DI-002 tables, written separately in each language.
// `cell` is what the table shows; `refer` is how a question names the row.

export type Di002NameLang = "en" | "hi" | "pa";
type Named = Readonly<Record<Di002NameLang, string>>;
type Context = Readonly<{
  id: string;
  title: Named;
  rowHeader: Named;
  refer: Readonly<Record<Di002NameLang, (cell: string) => string>>;
  names: readonly Named[];
}>;

const n = (en: string, hi: string, pa: string): Named => ({ en, hi, pa });
const same = (cell: string) => cell;

export const DI002_CONTEXTS: readonly Context[] = [
  {
    id: "RECRUITMENT_CENTRES",
    title: n("Applications and selections at recruitment centres", "भर्ती केंद्रों पर आवेदन और चयन", "ਭਰਤੀ ਕੇਂਦਰਾਂ ਵਿੱਚ ਅਰਜ਼ੀਆਂ ਅਤੇ ਚੋਣ"),
    rowHeader: n("Centre", "केंद्र", "ਕੇਂਦਰ"),
    refer: { en: same, hi: same, pa: same },
    names: [
      n("Chandigarh", "चंडीगढ़", "ਚੰਡੀਗੜ੍ਹ"), n("Ludhiana", "लुधियाना", "ਲੁਧਿਆਣਾ"), n("Amritsar", "अमृतसर", "ਅੰਮ੍ਰਿਤਸਰ"),
      n("Jalandhar", "जालंधर", "ਜਲੰਧਰ"), n("Patiala", "पटियाला", "ਪਟਿਆਲਾ"), n("Dehradun", "देहरादून", "ਦੇਹਰਾਦੂਨ"),
      n("Shimla", "शिमला", "ਸ਼ਿਮਲਾ"), n("Jammu", "जम्मू", "ਜੰਮੂ"), n("Ambala", "अंबाला", "ਅੰਬਾਲਾ"),
      n("Karnal", "करनाल", "ਕਰਨਾਲ"), n("Hisar", "हिसार", "ਹਿਸਾਰ"), n("Rohtak", "रोहतक", "ਰੋਹਤਕ"),
      n("Panipat", "पानीपत", "ਪਾਣੀਪਤ"), n("Meerut", "मेरठ", "ਮੇਰਠ"), n("Agra", "आगरा", "ਆਗਰਾ"),
      n("Kanpur", "कानपुर", "ਕਾਨਪੁਰ"), n("Lucknow", "लखनऊ", "ਲਖਨਊ"), n("Varanasi", "वाराणसी", "ਵਾਰਾਣਸੀ"),
      n("Jaipur", "जयपुर", "ਜੈਪੁਰ"), n("Ajmer", "अजमेर", "ਅਜਮੇਰ"), n("Kota", "कोटा", "ਕੋਟਾ"),
      n("Bhopal", "भोपाल", "ਭੋਪਾਲ"), n("Indore", "इंदौर", "ਇੰਦੌਰ"), n("Gwalior", "ग्वालियर", "ਗਵਾਲੀਅਰ"),
    ],
  },
  {
    id: "TRAINING_BATCHES",
    title: n("Candidates registered and selected from training batches", "प्रशिक्षण बैचों में पंजीकृत और चयनित अभ्यर्थी", "ਸਿਖਲਾਈ ਬੈਚਾਂ ਵਿੱਚ ਦਰਜ ਅਤੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ"),
    rowHeader: n("Batch", "बैच", "ਬੈਚ"),
    refer: { en: (c) => `the ${c} batch`, hi: (c) => `${c} बैच`, pa: (c) => `${c} ਬੈਚ` },
    names: [
      n("January", "जनवरी", "ਜਨਵਰੀ"), n("February", "फ़रवरी", "ਫ਼ਰਵਰੀ"), n("March", "मार्च", "ਮਾਰਚ"),
      n("April", "अप्रैल", "ਅਪ੍ਰੈਲ"), n("May", "मई", "ਮਈ"), n("June", "जून", "ਜੂਨ"),
      n("July", "जुलाई", "ਜੁਲਾਈ"), n("August", "अगस्त", "ਅਗਸਤ"), n("September", "सितंबर", "ਸਤੰਬਰ"),
      n("October", "अक्टूबर", "ਅਕਤੂਬਰ"), n("November", "नवंबर", "ਨਵੰਬਰ"), n("December", "दिसंबर", "ਦਸੰਬਰ"),
    ],
  },
  {
    id: "DEPARTMENTS",
    title: n("Applicants and final selections across departments", "विभागों में आवेदक और अंतिम चयन", "ਵਿਭਾਗਾਂ ਵਿੱਚ ਬਿਨੈਕਾਰ ਅਤੇ ਅੰਤਿਮ ਚੋਣ"),
    rowHeader: n("Department", "विभाग", "ਵਿਭਾਗ"),
    refer: { en: (c) => `the ${c} department`, hi: (c) => `${c} विभाग`, pa: (c) => `${c} ਵਿਭਾਗ` },
    names: [
      n("Accounts", "लेखा", "ਲੇਖਾ"), n("Administration", "प्रशासन", "ਪ੍ਰਸ਼ਾਸਨ"), n("Audit", "लेखा-परीक्षा", "ਲੇਖਾ-ਪੜਤਾਲ"),
      n("Customer Care", "ग्राहक सेवा", "ਗਾਹਕ ਸੇਵਾ"), n("Finance", "वित्त", "ਵਿੱਤ"), n("Human Resources", "मानव संसाधन", "ਮਨੁੱਖੀ ਸਰੋਤ"),
      n("Legal", "विधि", "ਕਾਨੂੰਨ"), n("Marketing", "विपणन", "ਮੰਡੀਕਰਨ"), n("Operations", "परिचालन", "ਸੰਚਾਲਨ"),
      n("Planning", "योजना", "ਯੋਜਨਾ"), n("Procurement", "क्रय", "ਖਰੀਦ"), n("Production", "उत्पादन", "ਉਤਪਾਦਨ"),
      n("Quality", "गुणवत्ता", "ਗੁਣਵੱਤਾ"), n("Research", "अनुसंधान", "ਖੋਜ"), n("Sales", "बिक्री", "ਵਿਕਰੀ"),
      n("Stores", "भंडार", "ਭੰਡਾਰ"), n("Training", "प्रशिक्षण", "ਸਿਖਲਾਈ"), n("Transport", "परिवहन", "ਆਵਾਜਾਈ"),
    ],
  },
  {
    id: "SERVICE_UNITS",
    title: n("Applications processed and candidates selected at district offices", "जिला कार्यालयों में संसाधित आवेदन और चयनित अभ्यर्थी", "ਜ਼ਿਲ੍ਹਾ ਦਫ਼ਤਰਾਂ ਵਿੱਚ ਨਿਪਟਾਈਆਂ ਅਰਜ਼ੀਆਂ ਅਤੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ"),
    rowHeader: n("District office", "जिला कार्यालय", "ਜ਼ਿਲ੍ਹਾ ਦਫ਼ਤਰ"),
    refer: { en: (c) => `the ${c} office`, hi: (c) => `${c} कार्यालय`, pa: (c) => `${c} ਦਫ਼ਤਰ` },
    names: [
      n("Sangrur", "संगरूर", "ਸੰਗਰੂਰ"), n("Moga", "मोगा", "ਮੋਗਾ"), n("Ropar", "रोपड़", "ਰੋਪੜ"),
      n("Kapurthala", "कपूरथला", "ਕਪੂਰਥਲਾ"), n("Hoshiarpur", "होशियारपुर", "ਹੁਸ਼ਿਆਰਪੁਰ"), n("Faridkot", "फ़रीदकोट", "ਫ਼ਰੀਦਕੋਟ"),
      n("Mansa", "मानसा", "ਮਾਨਸਾ"), n("Barnala", "बरनाला", "ਬਰਨਾਲਾ"), n("Firozpur", "फ़िरोज़पुर", "ਫ਼ਿਰੋਜ਼ਪੁਰ"),
      n("Gurdaspur", "गुरदासपुर", "ਗੁਰਦਾਸਪੁਰ"), n("Pathankot", "पठानकोट", "ਪਠਾਨਕੋਟ"), n("Fazilka", "फ़ाज़िल्का", "ਫ਼ਾਜ਼ਿਲਕਾ"),
      n("Sirsa", "सिरसा", "ਸਿਰਸਾ"), n("Kurukshetra", "कुरुक्षेत्र", "ਕੁਰੂਕਸ਼ੇਤਰ"), n("Kaithal", "कैथल", "ਕੈਥਲ"),
      n("Jind", "जींद", "ਜੀਂਦ"), n("Bhiwani", "भिवानी", "ਭਿਵਾਨੀ"), n("Rewari", "रेवाड़ी", "ਰੇਵਾੜੀ"),
    ],
  },
  {
    id: "SCHOLARSHIP_ZONES",
    title: n("Scholarship applications and final selections by zone", "क्षेत्र के अनुसार छात्रवृत्ति आवेदन और अंतिम चयन", "ਖੇਤਰ ਅਨੁਸਾਰ ਵਜ਼ੀਫ਼ਾ ਅਰਜ਼ੀਆਂ ਅਤੇ ਅੰਤਿਮ ਚੋਣ"),
    rowHeader: n("Zone", "क्षेत्र", "ਖੇਤਰ"),
    refer: { en: (c) => `the ${c} zone`, hi: (c) => `${c} क्षेत्र`, pa: (c) => `${c} ਖੇਤਰ` },
    names: [
      n("North", "उत्तरी", "ਉੱਤਰੀ"), n("South", "दक्षिणी", "ਦੱਖਣੀ"), n("East", "पूर्वी", "ਪੂਰਬੀ"),
      n("West", "पश्चिमी", "ਪੱਛਮੀ"), n("Central", "मध्य", "ਕੇਂਦਰੀ"), n("North-East", "उत्तर-पूर्वी", "ਉੱਤਰ-ਪੂਰਬੀ"),
      n("North-West", "उत्तर-पश्चिमी", "ਉੱਤਰ-ਪੱਛਮੀ"), n("South-East", "दक्षिण-पूर्वी", "ਦੱਖਣ-ਪੂਰਬੀ"), n("South-West", "दक्षिण-पश्चिमी", "ਦੱਖਣ-ਪੱਛਮੀ"),
    ],
  },
  {
    id: "BRANCH_RECRUITMENT",
    title: n("Recruitment applications and selections at bank branches", "बैंक शाखाओं में भर्ती आवेदन और चयन", "ਬੈਂਕ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਭਰਤੀ ਅਰਜ਼ੀਆਂ ਅਤੇ ਚੋਣ"),
    rowHeader: n("Branch", "शाखा", "ਸ਼ਾਖਾ"),
    refer: { en: (c) => `the ${c} branch`, hi: (c) => `${c} शाखा`, pa: (c) => `${c} ਸ਼ਾਖਾ` },
    names: [
      n("Model Town", "मॉडल टाउन", "ਮਾਡਲ ਟਾਊਨ"), n("Civil Lines", "सिविल लाइंस", "ਸਿਵਲ ਲਾਈਨਜ਼"), n("Sadar Bazaar", "सदर बाज़ार", "ਸਦਰ ਬਾਜ਼ਾਰ"),
      n("Mall Road", "माल रोड", "ਮਾਲ ਰੋਡ"), n("Railway Road", "रेलवे रोड", "ਰੇਲਵੇ ਰੋਡ"), n("Station Road", "स्टेशन रोड", "ਸਟੇਸ਼ਨ ਰੋਡ"),
      n("Gandhi Nagar", "गांधी नगर", "ਗਾਂਧੀ ਨਗਰ"), n("Nehru Place", "नेहरू प्लेस", "ਨਹਿਰੂ ਪਲੇਸ"), n("Rajouri Garden", "राजौरी गार्डन", "ਰਾਜੌਰੀ ਗਾਰਡਨ"),
      n("Lajpat Nagar", "लाजपत नगर", "ਲਾਜਪਤ ਨਗਰ"), n("Karol Bagh", "करोल बाग", "ਕਰੋਲ ਬਾਗ਼"), n("Shastri Nagar", "शास्त्री नगर", "ਸ਼ਾਸਤਰੀ ਨਗਰ"),
      n("Sector 17", "सेक्टर 17", "ਸੈਕਟਰ 17"), n("Sector 22", "सेक्टर 22", "ਸੈਕਟਰ 22"), n("Sector 35", "सेक्टर 35", "ਸੈਕਟਰ 35"),
      n("Ranjit Avenue", "रणजीत एवेन्यू", "ਰਣਜੀਤ ਐਵੇਨਿਊ"), n("Gurdev Nagar", "गुरदेव नगर", "ਗੁਰਦੇਵ ਨਗਰ"), n("Sarabha Nagar", "सराभा नगर", "ਸਰਾਭਾ ਨਗਰ"),
    ],
  },
];

export function di002Context(contextId: string) {
  const context = DI002_CONTEXTS.find((item) => item.id === contextId);
  if (!context) throw new Error(`DI-002 has no context '${contextId}'.`);
  return context;
}

/** Table cell for an English row label, in the requested language. */
export function di002Cell(contextId: string, englishLabel: string, lang: Di002NameLang) {
  const found = di002Context(contextId).names.find((name) => name.en === englishLabel);
  if (!found) throw new Error(`DI-002 has no name '${englishLabel}' in ${contextId}.`);
  return found[lang];
}

/** How a question names the row, in the requested language. */
export function di002Refer(contextId: string, englishLabel: string, lang: Di002NameLang) {
  return di002Context(contextId).refer[lang](di002Cell(contextId, englishLabel, lang));
}
