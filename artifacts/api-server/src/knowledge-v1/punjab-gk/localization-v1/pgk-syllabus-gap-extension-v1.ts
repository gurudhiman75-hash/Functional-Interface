export type PgkGapLocaleV1 = "en" | "hi" | "pa";
export type PgkGapDifficultyV1 = "Easy" | "Medium" | "Hard";
export type PgkGapTopicV1 = "granth" | "sufi" | "water" | "dialect" | "movements" | "press" | "gurus" | "banda" | "treaties" | "patronage" | "crops" | "frontier" | "memorials" | "crafts" | "wetlands" | "energy" | "sikhHistory" | "literature" | "birthCustoms" | "weddingCustoms";

type GapLocalizedV1 = Readonly<{ stem: string; options: readonly [string, string, string, string]; explanation: string }>;

export type PgkGapConceptV1 = Readonly<{
  id: string;
  topic: PgkGapTopicV1;
  difficulty: PgkGapDifficultyV1;
  correctIndex: number;
  en: GapLocalizedV1;
  hi: GapLocalizedV1;
  pa: GapLocalizedV1;
}>;

export type PgkGapQuestionV1 = Readonly<{
  questionId: string;
  topic: PgkGapTopicV1;
  cpId: string;
  difficulty: PgkGapDifficultyV1;
  questionType: "Multiple Choice";
  locale: PgkGapLocaleV1;
  stem: string;
  options: readonly string[];
  correctIndex: number;
  explanation: string;
  reviewOnly: false;
  runtimeRegistered: true;
}>;

const G = (
  id: string,
  topic: PgkGapTopicV1,
  difficulty: PgkGapDifficultyV1,
  correctIndex: number,
  en: GapLocalizedV1,
  hi: GapLocalizedV1,
  pa: GapLocalizedV1,
): PgkGapConceptV1 => Object.freeze({ id, topic, difficulty, correctIndex, en, hi, pa });

/** Each gap topic belongs to an existing PGK-001 checkpoint, so CP selectors include it. */
export const PGK_001_SYLLABUS_GAP_CP_BY_TOPIC_V1 = Object.freeze({
  granth: "PGK-001-CP-012",
  sufi: "PGK-001-CP-022",
  water: "PGK-001-CP-004",
  dialect: "PGK-001-CP-021",
  movements: "PGK-001-CP-017",
  press: "PGK-001-CP-022",
  gurus: "PGK-001-CP-012",
  banda: "PGK-001-CP-013",
  treaties: "PGK-001-CP-016",
  patronage: "PGK-001-CP-015",
  crops: "PGK-001-CP-008",
  frontier: "PGK-001-CP-017",
  memorials: "PGK-001-CP-026",
  crafts: "PGK-001-CP-023",
  wetlands: "PGK-001-CP-007",
  energy: "PGK-001-CP-009",
  sikhHistory: "PGK-001-CP-014",
  literature: "PGK-001-CP-022",
  birthCustoms: "PGK-001-CP-023",
  weddingCustoms: "PGK-001-CP-023",
} as const satisfies Record<PgkGapTopicV1, string>);

// Additive syllabus-gap extension for PGK-001, part of the single PGK-001 Question Studio package. It does not touch the frozen 1,092-question core or the match-the-following
// extension.
export const PGK_001_SYLLABUS_GAP_CONCEPTS_V1: readonly PgkGapConceptV1[] = Object.freeze([
  G("PGK-001-GAP-001","granth","Medium",0,
    {stem:"Who acted as the scribe of the Adi Granth compiled under Guru Arjan Dev?",options:["Bhai Gurdas", "Baba Buddha", "Bhai Mani Singh", "Bhai Mardana"],explanation:"Guru Arjan Dev compiled the Adi Granth and Bhai Gurdas wrote it down as scribe. Baba Buddha became its first Granthi at Harmandir Sahib."},
    {stem:"गुरु अर्जन देव के अधीन संकलित आदि ग्रंथ के लेखक (लिपिक) कौन थे?",options:["भाई गुरदास", "बाबा बुड्ढा", "भाई मनी सिंह", "भाई मरदाना"],explanation:"गुरु अर्जन देव ने आदि ग्रंथ का संकलन किया और भाई गुरदास ने उसे लिपिबद्ध किया। बाबा बुड्ढा हरमंदिर साहिब के प्रथम ग्रंथी बने।"},
    {stem:"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਦੇਖ-ਰੇਖ ਹੇਠ ਆਦਿ ਗ੍ਰੰਥ ਨੂੰ ਲਿਖਣ ਦੀ ਸੇਵਾ ਕਿਸ ਨੇ ਨਿਭਾਈ?",options:["ਭਾਈ ਗੁਰਦਾਸ", "ਬਾਬਾ ਬੁੱਢਾ", "ਭਾਈ ਮਨੀ ਸਿੰਘ", "ਭਾਈ ਮਰਦਾਨਾ"],explanation:"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਆਦਿ ਗ੍ਰੰਥ ਦੀ ਸੰਪਾਦਨਾ ਕੀਤੀ ਅਤੇ ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਨੇ ਬਾਣੀ ਨੂੰ ਲਿਖਿਆ। ਬਾਬਾ ਬੁੱਢਾ ਜੀ ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਦੇ ਪਹਿਲੇ ਗ੍ਰੰਥੀ ਸਨ।"}),
  G("PGK-001-GAP-002","granth","Medium",1,
    {stem:"In which year was the Adi Granth first installed at Harmandir Sahib, Amritsar?",options:["1581", "1604", "1606", "1699"],explanation:"The Adi Granth was completed and installed at Harmandir Sahib in 1604, with Baba Buddha as the first Granthi."},
    {stem:"आदि ग्रंथ को पहली बार अमृतसर के हरमंदिर साहिब में किस वर्ष स्थापित किया गया?",options:["1581", "1604", "1606", "1699"],explanation:"आदि ग्रंथ का संकलन पूरा होने पर उसे 1604 में हरमंदिर साहिब में स्थापित किया गया और बाबा बुड्ढा प्रथम ग्रंथी बने।"},
    {stem:"ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਵਿੱਚ ਆਦਿ ਗ੍ਰੰਥ ਦਾ ਪਹਿਲਾ ਪ੍ਰਕਾਸ਼ ਕਿਸ ਸਾਲ ਹੋਇਆ?",options:["1581", "1604", "1606", "1699"],explanation:"ਆਦਿ ਗ੍ਰੰਥ ਦੀ ਸੰਪਾਦਨਾ ਪੂਰੀ ਹੋਣ ਮਗਰੋਂ 1604 ਵਿੱਚ ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਵਿਖੇ ਇਸ ਦਾ ਪਹਿਲਾ ਪ੍ਰਕਾਸ਼ ਕੀਤਾ ਗਿਆ। ਬਾਬਾ ਬੁੱਢਾ ਜੀ ਪਹਿਲੇ ਗ੍ਰੰਥੀ ਨਿਯੁਕਤ ਹੋਏ।"}),
  G("PGK-001-GAP-003","granth","Easy",1,
    {stem:"How many Angs (pages) does the Guru Granth Sahib contain?",options:["1,200", "1,430", "1,604", "1,708"],explanation:"The Guru Granth Sahib is divided into 1,430 Angs."},
    {stem:"गुरु ग्रंथ साहिब में कुल कितने अंग (पृष्ठ) हैं?",options:["1,200", "1,430", "1,604", "1,708"],explanation:"गुरु ग्रंथ साहिब 1,430 अंगों में विभाजित है।"},
    {stem:"ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਦੇ ਕੁੱਲ ਕਿੰਨੇ ਅੰਗ ਹਨ?",options:["1,200", "1,430", "1,604", "1,708"],explanation:"ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਦੇ 1,430 ਅੰਗ ਹਨ।"}),
  G("PGK-001-GAP-004","granth","Medium",2,
    {stem:"Hymns of which Guru were added to the Adi Granth in its later version prepared under Guru Gobind Singh?",options:["Guru Hargobind", "Guru Har Rai", "Guru Tegh Bahadur", "Guru Angad"],explanation:"The hymns of the ninth Guru, Guru Tegh Bahadur, were added in the later version. The first compilation under Guru Arjan Dev did not include them."},
    {stem:"गुरु गोबिंद सिंह के अधीन तैयार आदि ग्रंथ के बाद के रूप में किस गुरु की बाणी जोड़ी गई?",options:["गुरु हरगोबिंद", "गुरु हर राय", "गुरु तेग बहादुर", "गुरु अंगद"],explanation:"नौवें गुरु, गुरु तेग बहादुर की बाणी बाद वाले रूप में जोड़ी गई। गुरु अर्जन देव के प्रथम संकलन में वह शामिल नहीं थी।"},
    {stem:"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਆਦਿ ਗ੍ਰੰਥ ਵਿੱਚ ਕਿਸ ਗੁਰੂ ਦੀ ਬਾਣੀ ਸ਼ਾਮਲ ਕੀਤੀ?",options:["ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਜੀ", "ਗੁਰੂ ਹਰਿ ਰਾਏ ਜੀ", "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ", "ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ"],explanation:"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਨੌਵੇਂ ਪਾਤਸ਼ਾਹ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੀ ਬਾਣੀ ਸ਼ਾਮਲ ਕੀਤੀ। ਇਹ ਬਾਣੀ ਆਦਿ ਗ੍ਰੰਥ ਦੇ ਪਹਿਲੇ ਸਰੂਪ ਵਿੱਚ ਨਹੀਂ ਸੀ।"}),
  G("PGK-001-GAP-005","granth","Medium",1,
    {stem:"The Guru Granth Sahib contains the compositions of how many Bhagats?",options:["6", "15", "11", "36"],explanation:"The Guru Granth Sahib includes the bani of 15 Bhagats, drawn from different castes, regions and faiths, alongside the Gurus' hymns."},
    {stem:"गुरु ग्रंथ साहिब में कितने भगतों की बाणी शामिल है?",options:["6", "15", "11", "36"],explanation:"गुरु ग्रंथ साहिब में गुरुओं की बाणी के साथ 15 भगतों की बाणी शामिल है, जो अलग-अलग जातियों, क्षेत्रों और धर्मों से थे।"},
    {stem:"ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਕਿੰਨੇ ਭਗਤਾਂ ਦੀ ਬਾਣੀ ਦਰਜ ਹੈ?",options:["6", "15", "11", "36"],explanation:"ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਗੁਰੂ ਸਾਹਿਬਾਨ ਦੀ ਬਾਣੀ ਦੇ ਨਾਲ 15 ਭਗਤਾਂ ਦੀ ਬਾਣੀ ਵੀ ਦਰਜ ਹੈ।"}),
  G("PGK-001-GAP-006","granth","Easy",0,
    {stem:"Which of the following Bhagats has bani included in the Guru Granth Sahib?",options:["Kabir", "Tulsidas", "Mirabai", "Chaitanya"],explanation:"Kabir is one of the 15 Bhagats whose bani is included in the Guru Granth Sahib, along with Ravidas, Namdev and Baba Farid among others."},
    {stem:"निम्नलिखित में से किस भगत की बाणी गुरु ग्रंथ साहिब में शामिल है?",options:["कबीर", "तुलसीदास", "मीराबाई", "चैतन्य"],explanation:"कबीर उन 15 भगतों में से हैं जिनकी बाणी गुरु ग्रंथ साहिब में शामिल है। इनके साथ रविदास, नामदेव और बाबा फरीद भी हैं।"},
    {stem:"ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਭਗਤ ਦੀ ਬਾਣੀ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਦਰਜ ਹੈ?",options:["ਕਬੀਰ", "ਤੁਲਸੀਦਾਸ", "ਮੀਰਾਬਾਈ", "ਚੈਤੰਨਿਆ"],explanation:"ਭਗਤ ਕਬੀਰ ਜੀ ਦੀ ਬਾਣੀ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਦਰਜ ਹੈ। ਭਗਤ ਰਵਿਦਾਸ ਜੀ, ਭਗਤ ਨਾਮਦੇਵ ਜੀ ਅਤੇ ਬਾਬਾ ਫ਼ਰੀਦ ਜੀ ਦੀ ਬਾਣੀ ਵੀ ਇਸ ਵਿੱਚ ਸ਼ਾਮਲ ਹੈ।"}),
  G("PGK-001-GAP-007","sufi","Easy",1,
    {stem:"Baba Farid, whose verses are included in the Guru Granth Sahib, belonged to which Sufi order?",options:["Suhrawardi", "Chishti", "Qadiri", "Naqshbandi"],explanation:"Baba Farid (Fariduddin Ganjshakar) was one of the founding figures of the Chishti order and settled at Ajodhan, now Pakpattan."},
    {stem:"बाबा फरीद, जिनकी वाणी गुरु ग्रंथ साहिब में शामिल है, किस सूफी सिलसिले से संबंधित थे?",options:["सुहरावर्दी", "चिश्ती", "कादिरी", "नक्शबंदी"],explanation:"बाबा फरीद (फरीदुद्दीन गंजशकर) चिश्ती सिलसिले के संस्थापक व्यक्तित्वों में से थे और उन्होंने अजोधन, आज के पाकपट्टन, में निवास किया।"},
    {stem:"ਬਾਬਾ ਫ਼ਰੀਦ ਕਿਸ ਸੂਫ਼ੀ ਸਿਲਸਿਲੇ ਨਾਲ ਸਬੰਧ ਰੱਖਦੇ ਸਨ?",options:["ਸੁਹਰਵਰਦੀ", "ਚਿਸ਼ਤੀ", "ਕਾਦਰੀ", "ਨਕਸ਼ਬੰਦੀ"],explanation:"ਬਾਬਾ ਫ਼ਰੀਦ ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਦੇ ਪ੍ਰਮੁੱਖ ਸੂਫ਼ੀ ਸੰਤ ਸਨ। ਉਹ ਅਜੋਧਨ ਵਿਖੇ ਰਹਿੰਦੇ ਸਨ, ਜਿਸ ਨੂੰ ਹੁਣ ਪਾਕਪਟਨ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"}),
  G("PGK-001-GAP-008","sufi","Medium",2,
    {stem:"Which Sufi saint established the Suhrawardi order at Multan?",options:["Baba Farid", "Shah Hussain", "Bahauddin Zakariya", "Bulleh Shah"],explanation:"Bahauddin Zakariya (about 1170 to 1262) is the saint who established the Suhrawardi order, with its centre at Multan."},
    {stem:"किस सूफी संत ने मुल्तान में सुहरावर्दी सिलसिले की स्थापना की?",options:["बाबा फरीद", "शाह हुसैन", "बहाउद्दीन ज़करिया", "बुल्ले शाह"],explanation:"बहाउद्दीन ज़करिया (लगभग 1170 से 1262) ने सुहरावर्दी सिलसिले की स्थापना की, जिसका केंद्र मुल्तान था।"},
    {stem:"ਮੁਲਤਾਨ ਵਿੱਚ ਸੁਹਰਵਰਦੀ ਸਿਲਸਿਲੇ ਦਾ ਪ੍ਰਮੁੱਖ ਕੇਂਦਰ ਕਿਸ ਸੂਫ਼ੀ ਸੰਤ ਨੇ ਕਾਇਮ ਕੀਤਾ?",options:["ਬਾਬਾ ਫ਼ਰੀਦ", "ਸ਼ਾਹ ਹੁਸੈਨ", "ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ", "ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ"],explanation:"ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਨੇ ਮੁਲਤਾਨ ਵਿੱਚ ਸੁਹਰਵਰਦੀ ਸਿਲਸਿਲੇ ਦਾ ਕੇਂਦਰ ਕਾਇਮ ਕੀਤਾ।"}),
  G("PGK-001-GAP-009","sufi","Medium",1,
    {stem:"Bulleh Shah studied under which Sufi master of Lahore?",options:["Sultan Bahu", "Shah Inayat Qadiri", "Shah Hussain", "Baba Farid"],explanation:"Bulleh Shah went to Lahore and studied with the Qadiri Sufi master Shah Inayat. He is buried at Kasur."},
    {stem:"बुल्ले शाह ने लाहौर के किस सूफी गुरु से शिक्षा ली?",options:["सुल्तान बाहू", "शाह इनायत कादिरी", "शाह हुसैन", "बाबा फरीद"],explanation:"बुल्ले शाह लाहौर गए और कादिरी सूफी गुरु शाह इनायत से शिक्षा ली। उनकी समाधि कसूर में है।"},
    {stem:"ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਦੇ ਮੁਰਸ਼ਦ ਕੌਣ ਸਨ?",options:["ਸੁਲਤਾਨ ਬਾਹੂ", "ਸ਼ਾਹ ਇਨਾਇਤ ਕਾਦਰੀ", "ਸ਼ਾਹ ਹੁਸੈਨ", "ਬਾਬਾ ਫ਼ਰੀਦ"],explanation:"ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਨੇ ਲਾਹੌਰ ਦੇ ਸੂਫ਼ੀ ਸੰਤ ਸ਼ਾਹ ਇਨਾਇਤ ਕਾਦਰੀ ਨੂੰ ਆਪਣਾ ਮੁਰਸ਼ਦ ਮੰਨਿਆ।"}),
  G("PGK-001-GAP-010","sufi","Medium",0,
    {stem:"Which Punjabi Sufi poet is regarded as a pioneer of the kafi form?",options:["Shah Hussain", "Bulleh Shah", "Sultan Bahu", "Waris Shah"],explanation:"Shah Hussain of Lahore (1538 to 1599) is regarded as a pioneer of the kafi form of Punjabi poetry."},
    {stem:"किस पंजाबी सूफी कवि को काफ़ी काव्य-रूप का अग्रणी माना जाता है?",options:["शाह हुसैन", "बुल्ले शाह", "सुल्तान बाहू", "वारिस शाह"],explanation:"लाहौर के शाह हुसैन (1538 से 1599) को पंजाबी काव्य के काफ़ी रूप का अग्रणी माना जाता है।"},
    {stem:"ਪੰਜਾਬੀ ਕਾਫ਼ੀ ਦਾ ਮੋਢੀ ਕਿਸ ਸੂਫ਼ੀ ਕਵੀ ਨੂੰ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ?",options:["ਸ਼ਾਹ ਹੁਸੈਨ", "ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ", "ਸੁਲਤਾਨ ਬਾਹੂ", "ਵਾਰਿਸ ਸ਼ਾਹ"],explanation:"ਲਾਹੌਰ ਦੇ ਸੂਫ਼ੀ ਕਵੀ ਸ਼ਾਹ ਹੁਸੈਨ ਨੂੰ ਪੰਜਾਬੀ ਕਾਫ਼ੀ ਦਾ ਮੋਢੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।"}),
  G("PGK-001-GAP-011","sufi","Medium",3,
    {stem:"Which work of Sultan Bahu is written in Punjabi verse, while most of his other works are in Persian?",options:["Heer", "Abyat-e-Bahu", "Jangnama", "Sukhmani"],explanation:"Most of Sultan Bahu's writings are in Persian, but Abyat-e-Bahu is composed in Punjabi verse."},
    {stem:"सुल्तान बाहू की कौन-सी रचना पंजाबी पद्य में है, जबकि उनकी अधिकांश अन्य रचनाएँ फ़ारसी में हैं?",options:["हीर", "अबयात-ए-बाहू", "जंगनामा", "सुखमनी"],explanation:"सुल्तान बाहू की अधिकांश रचनाएँ फ़ारसी में हैं, परंतु अबयात-ए-बाहू पंजाबी पद्य में रचित है।"},
    {stem:"ਸੁਲਤਾਨ ਬਾਹੂ ਦੀ ਪੰਜਾਬੀ ਕਾਵਿ-ਰਚਨਾ ਕਿਹੜੀ ਹੈ?",options:["ਹੀਰ", "ਅਬਿਆਤ-ਏ-ਬਾਹੂ", "ਜੰਗਨਾਮਾ", "ਸੁਖਮਨੀ"],explanation:"‘ਅਬਿਆਤ-ਏ-ਬਾਹੂ’ ਸੁਲਤਾਨ ਬਾਹੂ ਦੀ ਪੰਜਾਬੀ ਰਚਨਾ ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਬਹੁਤੀਆਂ ਹੋਰ ਰਚਨਾਵਾਂ ਫ਼ਾਰਸੀ ਵਿੱਚ ਹਨ।"}),
  G("PGK-001-GAP-012","water","Medium",1,
    {stem:"Under the Indus Waters Treaty of 1960, which three rivers were allocated to India?",options:["Indus, Jhelum and Chenab", "Ravi, Beas and Sutlej", "Ravi, Chenab and Sutlej", "Beas, Jhelum and Sutlej"],explanation:"The treaty allocated the eastern rivers, Ravi, Beas and Sutlej, to India and the western rivers, Indus, Jhelum and Chenab, to Pakistan."},
    {stem:"सिंधु जल संधि 1960 के अंतर्गत भारत को कौन-सी तीन नदियाँ आवंटित की गईं?",options:["सिंधु, झेलम और चिनाब", "रावी, ब्यास और सतलुज", "रावी, चिनाब और सतलुज", "ब्यास, झेलम और सतलुज"],explanation:"संधि में पूर्वी नदियाँ रावी, ब्यास और सतलुज भारत को तथा पश्चिमी नदियाँ सिंधु, झेलम और चिनाब पाकिस्तान को आवंटित की गईं।"},
    {stem:"1960 ਦੀ ਸਿੰਧੂ ਜਲ ਸੰਧੀ ਅਨੁਸਾਰ ਕਿਹੜੇ ਤਿੰਨ ਪੂਰਬੀ ਦਰਿਆਵਾਂ ਦੇ ਪਾਣੀ ਦੀ ਵਰਤੋਂ ਦਾ ਹੱਕ ਭਾਰਤ ਨੂੰ ਮਿਲਿਆ?",options:["ਸਿੰਧੂ, ਜਿਹਲਮ ਅਤੇ ਚਨਾਬ", "ਰਾਵੀ, ਬਿਆਸ ਅਤੇ ਸਤਲੁਜ", "ਰਾਵੀ, ਚਨਾਬ ਅਤੇ ਸਤਲੁਜ", "ਬਿਆਸ, ਜਿਹਲਮ ਅਤੇ ਸਤਲੁਜ"],explanation:"ਸੰਧੀ ਵਿੱਚ ਰਾਵੀ, ਬਿਆਸ ਅਤੇ ਸਤਲੁਜ ਨੂੰ ਪੂਰਬੀ ਦਰਿਆ ਕਿਹਾ ਗਿਆ ਹੈ। ਇਨ੍ਹਾਂ ਦੇ ਪਾਣੀ ਦੀ ਵਰਤੋਂ ਦਾ ਹੱਕ ਭਾਰਤ ਨੂੰ ਦਿੱਤਾ ਗਿਆ। ਸਿੰਧੂ, ਜਿਹਲਮ ਅਤੇ ਚਨਾਬ ਪੱਛਮੀ ਦਰਿਆ ਹਨ।"}),
  G("PGK-001-GAP-013","water","Medium",2,
    {stem:"The Indus Waters Treaty of 1960 was signed at Karachi with which international institution as a signatory?",options:["International Monetary Fund", "United Nations", "World Bank", "Asian Development Bank"],explanation:"The treaty was signed at Karachi on 19 September 1960 after negotiations that the World Bank helped broker. The World Bank is also a signatory."},
    {stem:"सिंधु जल संधि 1960 कराची में किस अंतरराष्ट्रीय संस्था के हस्ताक्षरकर्ता के रूप में हस्ताक्षरित हुई?",options:["अंतरराष्ट्रीय मुद्रा कोष", "संयुक्त राष्ट्र", "विश्व बैंक", "एशियाई विकास बैंक"],explanation:"संधि पर 19 सितंबर 1960 को कराची में हस्ताक्षर हुए। वार्ता में विश्व बैंक ने मध्यस्थता की और वह भी हस्ताक्षरकर्ता है।"},
    {stem:"1960 ਦੀ ਸਿੰਧੂ ਜਲ ਸੰਧੀ ’ਤੇ ਭਾਰਤ ਅਤੇ ਪਾਕਿਸਤਾਨ ਤੋਂ ਇਲਾਵਾ ਕਿਸ ਕੌਮਾਂਤਰੀ ਸੰਸਥਾ ਨੇ ਦਸਤਖ਼ਤ ਕੀਤੇ ਸਨ?",options:["ਕੌਮਾਂਤਰੀ ਮੁਦਰਾ ਫੰਡ", "ਸੰਯੁਕਤ ਰਾਸ਼ਟਰ", "ਵਿਸ਼ਵ ਬੈਂਕ", "ਏਸ਼ੀਆਈ ਵਿਕਾਸ ਬੈਂਕ"],explanation:"ਵਿਸ਼ਵ ਬੈਂਕ ਨੇ ਭਾਰਤ ਅਤੇ ਪਾਕਿਸਤਾਨ ਦੀ ਗੱਲਬਾਤ ਵਿੱਚ ਵਿਚੋਲਗੀ ਕੀਤੀ। ਉਸ ਨੇ 19 ਸਤੰਬਰ 1960 ਨੂੰ ਕਰਾਚੀ ਵਿੱਚ ਸੰਧੀ ਦੀਆਂ ਕੁਝ ਮੱਦਾਂ ਲਈ ਦਸਤਖ਼ਤ ਵੀ ਕੀਤੇ।"}),
  G("PGK-001-GAP-014","water","Medium",1,
    {stem:"The proposed Sutlej Yamuna Link canal is 214 km long. How much of its length lies in Punjab?",options:["92 km", "122 km", "133 km", "214 km"],explanation:"Of the 214 km planned length, 122 km lies in Punjab and the remaining 92 km lies in Haryana."},
    {stem:"प्रस्तावित सतलुज यमुना लिंक नहर की कुल लंबाई 214 किलोमीटर है। इसकी कितनी लंबाई पंजाब में है?",options:["92 किलोमीटर", "122 किलोमीटर", "133 किलोमीटर", "214 किलोमीटर"],explanation:"214 किलोमीटर की नियोजित लंबाई में से 122 किलोमीटर पंजाब में और शेष 92 किलोमीटर हरियाणा में है।"},
    {stem:"ਸਤਲੁਜ–ਯਮੁਨਾ ਲਿੰਕ ਨਹਿਰ ਦੀ ਕੁੱਲ ਤਜਵੀਜ਼ਸ਼ੁਦਾ ਲੰਬਾਈ 214 ਕਿਲੋਮੀਟਰ ਹੈ। ਇਸ ਵਿੱਚੋਂ ਕਿੰਨਾ ਹਿੱਸਾ ਪੰਜਾਬ ਵਿੱਚ ਪੈਂਦਾ ਹੈ?",options:["92 ਕਿਲੋਮੀਟਰ", "122 ਕਿਲੋਮੀਟਰ", "133 ਕਿਲੋਮੀਟਰ", "214 ਕਿਲੋਮੀਟਰ"],explanation:"ਤਜਵੀਜ਼ ਮੁਤਾਬਕ ਨਹਿਰ ਦਾ 122 ਕਿਲੋਮੀਟਰ ਹਿੱਸਾ ਪੰਜਾਬ ਵਿੱਚ ਅਤੇ 92 ਕਿਲੋਮੀਟਰ ਹਿੱਸਾ ਹਰਿਆਣਾ ਵਿੱਚ ਪੈਂਦਾ ਹੈ।"}),
  G("PGK-001-GAP-015","water","Hard",0,
    {stem:"At which village in Patiala district did Prime Minister Indira Gandhi launch construction of the Sutlej Yamuna Link canal on 8 April 1982?",options:["Kapoori", "Talwandi Sabo", "Harike", "Anandpur Sahib"],explanation:"Construction of the canal was formally launched at Kapoori village in Patiala district on 8 April 1982."},
    {stem:"प्रधानमंत्री इंदिरा गांधी ने 8 अप्रैल 1982 को पटियाला जिले के किस गाँव में सतलुज यमुना लिंक नहर का निर्माण शुरू किया?",options:["कपूरी", "तलवंडी साबो", "हरीके", "आनंदपुर साहिब"],explanation:"नहर के निर्माण की औपचारिक शुरुआत 8 अप्रैल 1982 को पटियाला जिले के कपूरी गाँव में की गई।"},
    {stem:"8 ਅਪ੍ਰੈਲ 1982 ਨੂੰ ਇੰਦਰਾ ਗਾਂਧੀ ਨੇ ਪਟਿਆਲਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸ ਪਿੰਡ ਤੋਂ ਸਤਲੁਜ–ਯਮੁਨਾ ਲਿੰਕ ਨਹਿਰ ਦੀ ਉਸਾਰੀ ਸ਼ੁਰੂ ਕਰਵਾਈ?",options:["ਕਪੂਰੀ", "ਤਲਵੰਡੀ ਸਾਬੋ", "ਹਰੀਕੇ", "ਅਨੰਦਪੁਰ ਸਾਹਿਬ"],explanation:"ਨਹਿਰ ਦੀ ਉਸਾਰੀ 8 ਅਪ੍ਰੈਲ 1982 ਨੂੰ ਪਟਿਆਲਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਪਿੰਡ ਕਪੂਰੀ ਤੋਂ ਸ਼ੁਰੂ ਕਰਵਾਈ ਗਈ।"}),
  G("PGK-001-GAP-016","dialect","Easy",2,
    {stem:"Standard written Punjabi is based mainly on which dialect?",options:["Malwai", "Doabi", "Majhi", "Puadhi"],explanation:"Standard Punjabi is based on Majhi, the dialect of the Majha region, which lies between the eastern and western varieties of Punjabi."},
    {stem:"मानक लिखित पंजाबी मुख्यतः किस बोली पर आधारित है?",options:["मलवई", "दोआबी", "माझी", "पुआधी"],explanation:"मानक पंजाबी माझी पर आधारित है, जो माझा क्षेत्र की बोली है और पंजाबी के पूर्वी तथा पश्चिमी रूपों के बीच की कड़ी है।"},
    {stem:"ਮਿਆਰੀ ਲਿਖਤੀ ਪੰਜਾਬੀ ਕਿਸ ਬੋਲੀ ’ਤੇ ਆਧਾਰਿਤ ਹੈ?",options:["ਮਲਵਈ", "ਦੁਆਬੀ", "ਮਾਝੀ", "ਪੁਆਧੀ"],explanation:"ਮਾਝੀ, ਮਾਝਾ ਖੇਤਰ ਦੀ ਬੋਲੀ ਹੈ। ਮਿਆਰੀ ਲਿਖਤੀ ਪੰਜਾਬੀ ਦਾ ਆਧਾਰ ਮਾਝੀ ਹੈ।"}),
  G("PGK-001-GAP-017","dialect","Medium",0,
    {stem:"Which set contains only dialects of Punjabi spoken in Indian Punjab?",options:["Majhi, Malwai, Doabi, Puadhi", "Pothohari, Multani, Hindko, Lahndi", "Dogri, Kangri, Bagri, Haryanvi", "Majhi, Pothohari, Doabi, Multani"],explanation:"Majhi, Malwai, Doabi and Puadhi are the Punjabi dialects of Indian Punjab. Pothohari, Multani and Hindko are mainly spoken in Pakistan."},
    {stem:"किस समूह में केवल भारतीय पंजाब में बोली जाने वाली पंजाबी की बोलियाँ हैं?",options:["माझी, मलवई, दोआबी, पुआधी", "पोठोहारी, मुल्तानी, हिंदको, लहंदी", "डोगरी, कांगड़ी, बागड़ी, हरियाणवी", "माझी, पोठोहारी, दोआबी, मुल्तानी"],explanation:"माझी, मलवई, दोआबी और पुआधी भारतीय पंजाब की पंजाबी बोलियाँ हैं। पोठोहारी, मुल्तानी और हिंदको मुख्यतः पाकिस्तान में बोली जाती हैं।"},
    {stem:"ਕਿਹੜੇ ਵਿਕਲਪ ਦੀਆਂ ਚਾਰੇ ਪੰਜਾਬੀ ਬੋਲੀਆਂ ਭਾਰਤੀ ਪੰਜਾਬ ਵਿੱਚ ਬੋਲੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?",options:["ਮਾਝੀ, ਮਲਵਈ, ਦੁਆਬੀ, ਪੁਆਧੀ", "ਪੋਠੋਹਾਰੀ, ਮੁਲਤਾਨੀ, ਹਿੰਦਕੋ, ਲਹਿੰਦੀ", "ਡੋਗਰੀ, ਕਾਂਗੜੀ, ਬਾਗੜੀ, ਹਰਿਆਣਵੀ", "ਮਾਝੀ, ਪੋਠੋਹਾਰੀ, ਦੁਆਬੀ, ਮੁਲਤਾਨੀ"],explanation:"ਮਾਝੀ, ਮਲਵਈ, ਦੁਆਬੀ ਅਤੇ ਪੁਆਧੀ ਭਾਰਤੀ ਪੰਜਾਬ ਦੀਆਂ ਮੁੱਖ ਬੋਲੀਆਂ ਹਨ। ਪੋਠੋਹਾਰੀ, ਮੁਲਤਾਨੀ ਅਤੇ ਹਿੰਦਕੋ ਮੁੱਖ ਤੌਰ ’ਤੇ ਪਾਕਿਸਤਾਨ ਵਿੱਚ ਬੋਲੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।"}),
  G("PGK-001-GAP-018","movements","Medium",0,
    {stem:"Who founded the Nirankari movement among the Sikhs at Rawalpindi?",options:["Baba Dyal Das", "Baba Ram Singh", "Baba Jaimal Singh", "Bhai Maharaj Singh"],explanation:"The Nirankari movement, a reform movement centred on the formless God, was founded by Baba Dyal Das at Rawalpindi."},
    {stem:"रावलपिंडी में सिखों के बीच निरंकारी आंदोलन की स्थापना किसने की?",options:["बाबा दयाल दास", "बाबा राम सिंह", "बाबा जैमल सिंह", "भाई महाराज सिंह"],explanation:"निरंकारी आंदोलन, जो निराकार ईश्वर पर केंद्रित एक सुधार आंदोलन था, की स्थापना बाबा दयाल दास ने रावलपिंडी में की।"},
    {stem:"ਰਾਵਲਪਿੰਡੀ ਵਿੱਚ ਨਿਰੰਕਾਰੀ ਲਹਿਰ ਕਿਸ ਨੇ ਸ਼ੁਰੂ ਕੀਤੀ?",options:["ਬਾਬਾ ਦਿਆਲ ਦਾਸ", "ਬਾਬਾ ਰਾਮ ਸਿੰਘ", "ਬਾਬਾ ਜੈਮਲ ਸਿੰਘ", "ਭਾਈ ਮਹਾਰਾਜ ਸਿੰਘ"],explanation:"ਬਾਬਾ ਦਿਆਲ ਦਾਸ ਨੇ ਰਾਵਲਪਿੰਡੀ ਵਿੱਚ ਨਿਰੰਕਾਰੀ ਸੁਧਾਰ ਲਹਿਰ ਸ਼ੁਰੂ ਕੀਤੀ। ਉਨ੍ਹਾਂ ਨੇ ਨਿਰਾਕਾਰ ਪਰਮਾਤਮਾ ਦੀ ਭਗਤੀ ਉੱਤੇ ਜ਼ੋਰ ਦਿੱਤਾ।"}),
  G("PGK-001-GAP-019","movements","Medium",2,
    {stem:"Who founded the Radha Soami faith at Agra in 1861?",options:["Jaimal Singh", "Sawan Singh", "Shiv Dayal Singh", "Baba Dyal Das"],explanation:"Shiv Dayal Singh began the Radha Soami faith at Agra in 1861. His disciple Jaimal Singh later settled on the Beas river."},
    {stem:"1861 में आगरा में राधा स्वामी मत की स्थापना किसने की?",options:["जैमल सिंह", "सावन सिंह", "शिव दयाल सिंह", "बाबा दयाल दास"],explanation:"शिव दयाल सिंह ने 1861 में आगरा में राधा स्वामी मत की शुरुआत की। उनके शिष्य जैमल सिंह बाद में ब्यास नदी के तट पर बस गए।"},
    {stem:"ਆਗਰਾ ਵਿੱਚ 1861 ਵਿੱਚ ਰਾਧਾ ਸੁਆਮੀ ਮੱਤ ਦੀ ਨੀਂਹ ਕਿਸ ਨੇ ਰੱਖੀ?",options:["ਜੈਮਲ ਸਿੰਘ", "ਸਾਵਣ ਸਿੰਘ", "ਸ਼ਿਵ ਦਿਆਲ ਸਿੰਘ", "ਬਾਬਾ ਦਿਆਲ ਦਾਸ"],explanation:"ਸ਼ਿਵ ਦਿਆਲ ਸਿੰਘ ਨੇ 1861 ਵਿੱਚ ਆਗਰਾ ਵਿਖੇ ਰਾਧਾ ਸੁਆਮੀ ਮੱਤ ਸ਼ੁਰੂ ਕੀਤਾ। ਉਨ੍ਹਾਂ ਦੇ ਚੇਲੇ ਜੈਮਲ ਸਿੰਘ ਬਾਅਦ ਵਿੱਚ ਬਿਆਸ ਦੇ ਕੰਢੇ ਵੱਸੇ।"}),
  G("PGK-001-GAP-020","movements","Medium",3,
    {stem:"Dera Baba Jaimal Singh, the main centre of Radha Soami Satsang Beas, stands on the bank of which river?",options:["Ravi", "Sutlej", "Ghaggar", "Beas"],explanation:"Jaimal Singh settled on the bank of the Beas river in 1891, and the place grew into Dera Baba Jaimal Singh."},
    {stem:"राधा स्वामी सत्संग ब्यास का मुख्य केंद्र डेरा बाबा जैमल सिंह किस नदी के तट पर है?",options:["रावी", "सतलुज", "घग्गर", "ब्यास"],explanation:"जैमल सिंह 1891 में ब्यास नदी के तट पर बस गए और वह स्थान डेरा बाबा जैमल सिंह के रूप में विकसित हुआ।"},
    {stem:"ਡੇਰਾ ਬਾਬਾ ਜੈਮਲ ਸਿੰਘ ਕਿਸ ਦਰਿਆ ਦੇ ਕੰਢੇ ਵਸਿਆ ਹੈ?",options:["ਰਾਵੀ", "ਸਤਲੁਜ", "ਘੱਗਰ", "ਬਿਆਸ"],explanation:"ਜੈਮਲ ਸਿੰਘ 1891 ਵਿੱਚ ਬਿਆਸ ਦੇ ਕੰਢੇ ਆ ਵੱਸੇ। ਇੱਥੇ ਹੀ ਡੇਰਾ ਬਾਬਾ ਜੈਮਲ ਸਿੰਘ ਬਣਿਆ, ਜੋ ਰਾਧਾ ਸੁਆਮੀ ਸਤਿਸੰਗ ਬਿਆਸ ਦਾ ਮੁੱਖ ਕੇਂਦਰ ਹੈ।"}),
  G("PGK-001-GAP-021","movements","Medium",0,
    {stem:"In which city were the guiding principles of the Arya Samaj finalised in 1877?",options:["Lahore", "Amritsar", "Calcutta", "Delhi"],explanation:"Swami Dayanand founded the Arya Samaj at Bombay in 1875, and its principles were finally settled at Lahore in 1877. Lahore then became its stronghold."},
    {stem:"1877 में आर्य समाज के मार्गदर्शक सिद्धांत किस नगर में अंतिम रूप से निर्धारित किए गए?",options:["लाहौर", "अमृतसर", "कलकत्ता", "दिल्ली"],explanation:"स्वामी दयानंद ने 1875 में बंबई में आर्य समाज की स्थापना की और उसके सिद्धांत 1877 में लाहौर में अंतिम रूप से तय हुए। इसके बाद लाहौर उसका गढ़ बना।"},
    {stem:"1877 ਵਿੱਚ ਆਰੀਆ ਸਮਾਜ ਦੇ ਸਿਧਾਂਤਾਂ ਨੂੰ ਕਿਸ ਸ਼ਹਿਰ ਵਿੱਚ ਅੰਤਿਮ ਰੂਪ ਦਿੱਤਾ ਗਿਆ?",options:["ਲਾਹੌਰ", "ਅੰਮ੍ਰਿਤਸਰ", "ਕਲਕੱਤਾ", "ਦਿੱਲੀ"],explanation:"ਸਵਾਮੀ ਦਯਾਨੰਦ ਨੇ 1875 ਵਿੱਚ ਬੰਬਈ ਵਿਖੇ ਆਰੀਆ ਸਮਾਜ ਦੀ ਸਥਾਪਨਾ ਕੀਤੀ। ਇਸ ਦੇ ਸਿਧਾਂਤਾਂ ਨੂੰ 1877 ਵਿੱਚ ਲਾਹੌਰ ਵਿਖੇ ਅੰਤਿਮ ਰੂਪ ਦਿੱਤਾ ਗਿਆ।"}),
  G("PGK-001-GAP-022","movements","Medium",2,
    {stem:"In which year was the first Dayanand Anglo-Vedic (DAV) school established at Lahore?",options:["1875", "1877", "1886", "1902"],explanation:"The first DAV school was set up at Lahore on 1 June 1886, in memory of Swami Dayanand, with Mahatma Hansraj as a leading founder."},
    {stem:"लाहौर में पहला दयानंद एंग्लो-वैदिक (डीएवी) विद्यालय किस वर्ष स्थापित हुआ?",options:["1875", "1877", "1886", "1902"],explanation:"पहला डीएवी विद्यालय 1 जून 1886 को स्वामी दयानंद की स्मृति में लाहौर में स्थापित हुआ, जिसके प्रमुख संस्थापकों में महात्मा हंसराज थे।"},
    {stem:"ਲਾਹੌਰ ਵਿੱਚ ਪਹਿਲਾ ਦਯਾਨੰਦ ਐਂਗਲੋ-ਵੈਦਿਕ (ਡੀ.ਏ.ਵੀ.) ਸਕੂਲ ਕਿਸ ਸਾਲ ਖੁੱਲ੍ਹਿਆ?",options:["1875", "1877", "1886", "1902"],explanation:"ਪਹਿਲਾ ਡੀ.ਏ.ਵੀ. ਸਕੂਲ 1 ਜੂਨ 1886 ਨੂੰ ਲਾਹੌਰ ਵਿਖੇ ਖੁੱਲ੍ਹਿਆ। ਮਹਾਤਮਾ ਹੰਸਰਾਜ ਇਸ ਦੇ ਪ੍ਰਮੁੱਖ ਬਾਨੀਆਂ ਵਿੱਚੋਂ ਇੱਕ ਸਨ।"}),
  G("PGK-001-GAP-023","movements","Medium",1,
    {stem:"Qadian in Punjab is associated with which movement founded by Mirza Ghulam Ahmad in 1889?",options:["Arya Samaj", "Ahmadiyya", "Nirankari", "Namdhari"],explanation:"Mirza Ghulam Ahmad founded the Ahmadiyya movement in Punjab in 1889. Qadian became its centre, and its first general gathering was held there in December 1891."},
    {stem:"पंजाब का क़ादियाँ 1889 में मिर्ज़ा ग़ुलाम अहमद द्वारा स्थापित किस आंदोलन से जुड़ा है?",options:["आर्य समाज", "अहमदिया", "निरंकारी", "नामधारी"],explanation:"मिर्ज़ा ग़ुलाम अहमद ने 1889 में पंजाब में अहमदिया आंदोलन की स्थापना की। क़ादियाँ इसका केंद्र बना और दिसंबर 1891 में वहीं इसकी पहली आम सभा हुई।"},
    {stem:"ਮਿਰਜ਼ਾ ਗ਼ੁਲਾਮ ਅਹਿਮਦ ਨੇ 1889 ਵਿੱਚ ਕਿਹੜੀ ਲਹਿਰ ਸ਼ੁਰੂ ਕੀਤੀ, ਜਿਸ ਦਾ ਕੇਂਦਰ ਕਾਦੀਆਂ ਬਣਿਆ?",options:["ਆਰੀਆ ਸਮਾਜ", "ਅਹਿਮਦੀਆ", "ਨਿਰੰਕਾਰੀ", "ਨਾਮਧਾਰੀ"],explanation:"ਮਿਰਜ਼ਾ ਗ਼ੁਲਾਮ ਅਹਿਮਦ ਨੇ 1889 ਵਿੱਚ ਅਹਿਮਦੀਆ ਲਹਿਰ ਸ਼ੁਰੂ ਕੀਤੀ। ਇਸ ਦਾ ਪਹਿਲਾ ਸਾਲਾਨਾ ਇਕੱਠ ਦਸੰਬਰ 1891 ਵਿੱਚ ਕਾਦੀਆਂ ਵਿਖੇ ਹੋਇਆ।"}),
  // https://new.sgpc.net/about-sgpc/
  G("PGK-001-GAP-024","movements","Medium",3,
    {"stem": "The Keys Morcha concerned the keys to which part of Sri Darbar Sahib, Amritsar?", "options": ["Langar hall", "Central library", "Guest house", "Treasury"], "explanation": "The dispute was over control of the treasury at Sri Darbar Sahib. The SGPC wanted its president to hold the keys."},
    {"stem": "चाबियाँ मोर्चा श्री दरबार साहिब, अमृतसर के किस हिस्से की चाबियों को लेकर शुरू हुआ था?", "options": ["लंगर घर", "केंद्रीय पुस्तकालय", "सराय", "तोशाखाना"], "explanation": "विवाद दरबार साहिब के तोशाखाने की चाबियों को लेकर था। शिरोमणि गुरुद्वारा प्रबंधक कमेटी चाहती थी कि चाबियाँ उसके अध्यक्ष के पास रहें।"},
    {"stem": "ਚਾਬੀਆਂ ਦਾ ਮੋਰਚਾ ਸ੍ਰੀ ਦਰਬਾਰ ਸਾਹਿਬ, ਅੰਮ੍ਰਿਤਸਰ ਦੇ ਕਿਹੜੇ ਹਿੱਸੇ ਦੀਆਂ ਚਾਬੀਆਂ ਲੈਣ ਲਈ ਲਾਇਆ ਗਿਆ ਸੀ?", "options": ["ਲੰਗਰ ਘਰ", "ਕੇਂਦਰੀ ਲਾਇਬ੍ਰੇਰੀ", "ਸਰਾਂ", "ਤੋਸ਼ਾਖਾਨਾ"], "explanation": "ਵਿਵਾਦ ਸ੍ਰੀ ਦਰਬਾਰ ਸਾਹਿਬ ਦੇ ਤੋਸ਼ਾਖਾਨੇ ਦੀਆਂ ਚਾਬੀਆਂ ਨੂੰ ਲੈ ਕੇ ਸੀ। ਸ਼੍ਰੋਮਣੀ ਗੁਰਦੁਆਰਾ ਪ੍ਰਬੰਧਕ ਕਮੇਟੀ ਦੀ ਮੰਗ ਸੀ ਕਿ ਚਾਬੀਆਂ ਕਮੇਟੀ ਦੇ ਪ੍ਰਧਾਨ ਕੋਲ ਹੋਣ।"}),
  // https://new.sgpc.net/about-sgpc/
  G("PGK-001-GAP-025","movements","Medium",0,
    {"stem": "In which year did the British authorities return the keys of Sri Darbar Sahib to Baba Kharak Singh?", "options": ["1922", "1921", "1923", "1925"], "explanation": "The agitation began in November 1921. Baba Kharak Singh received the keys at Sri Akal Takht Sahib on 19 January 1922."},
    {"stem": "अंग्रेज़ सरकार ने श्री दरबार साहिब की चाबियाँ बाबा खड़क सिंह को किस वर्ष लौटाईं?", "options": ["1922", "1921", "1923", "1925"], "explanation": "मोर्चा नवंबर 1921 में शुरू हुआ था। 19 जनवरी 1922 को श्री अकाल तख्त साहिब में बाबा खड़क सिंह को चाबियाँ सौंपी गईं।"},
    {"stem": "ਅੰਗਰੇਜ਼ ਸਰਕਾਰ ਨੇ ਸ੍ਰੀ ਦਰਬਾਰ ਸਾਹਿਬ ਦੀਆਂ ਚਾਬੀਆਂ ਬਾਬਾ ਖੜਕ ਸਿੰਘ ਨੂੰ ਕਿਹੜੇ ਸਾਲ ਵਾਪਸ ਕੀਤੀਆਂ ਸਨ?", "options": ["1922", "1921", "1923", "1925"], "explanation": "ਚਾਬੀਆਂ ਦਾ ਮੋਰਚਾ ਨਵੰਬਰ 1921 ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਇਆ ਸੀ। 19 ਜਨਵਰੀ 1922 ਨੂੰ ਸ੍ਰੀ ਅਕਾਲ ਤਖ਼ਤ ਸਾਹਿਬ ਵਿਖੇ ਬਾਬਾ ਖੜਕ ਸਿੰਘ ਨੂੰ ਚਾਬੀਆਂ ਸੌਂਪੀਆਂ ਗਈਆਂ।"}),
  // https://www.canada.ca/en/parks-canada/news/2016/08/the-komagata-maru-incident-of-1914.html
  G("PGK-001-GAP-026","movements","Medium",2,
    {"stem": "Who chartered the Komagata Maru for its voyage to Canada in 1914?", "options": ["Sohan Singh Bhakna", "Kartar Singh Sarabha", "Gurdit Singh", "Lala Har Dayal"], "explanation": "Gurdit Singh chartered the ship in Hong Kong to challenge Canada’s restrictions on immigration from South Asia."},
    {"stem": "1914 में कनाडा की यात्रा के लिए कामागाटा मारू जहाज़ किसने किराए पर लिया था?", "options": ["सोहन सिंह भकना", "करतार सिंह सराभा", "गुरदित सिंह", "लाला हरदयाल"], "explanation": "गुरदित सिंह ने हांगकांग में यह जहाज़ किराए पर लिया था। उनका उद्देश्य कनाडा में दक्षिण एशिया से आने वालों पर लगी पाबंदियों को चुनौती देना था।"},
    {"stem": "1914 ਵਿੱਚ ਕੈਨੇਡਾ ਜਾਣ ਲਈ ਕਾਮਾਗਾਟਾ ਮਾਰੂ ਜਹਾਜ਼ ਕਿਸ ਨੇ ਕਿਰਾਏ ’ਤੇ ਲਿਆ ਸੀ?", "options": ["ਸੋਹਣ ਸਿੰਘ ਭਕਨਾ", "ਕਰਤਾਰ ਸਿੰਘ ਸਰਾਭਾ", "ਗੁਰਦਿੱਤ ਸਿੰਘ", "ਲਾਲਾ ਹਰਦਿਆਲ"], "explanation": "ਗੁਰਦਿੱਤ ਸਿੰਘ ਨੇ ਇਹ ਜਹਾਜ਼ ਹਾਂਗਕਾਂਗ ਤੋਂ ਕਿਰਾਏ ’ਤੇ ਲਿਆ ਸੀ। ਉਨ੍ਹਾਂ ਦਾ ਮਕਸਦ ਕੈਨੇਡਾ ਵੱਲੋਂ ਦੱਖਣੀ ਏਸ਼ੀਆ ਦੇ ਲੋਕਾਂ ਦੇ ਦਾਖ਼ਲੇ ’ਤੇ ਲਾਈਆਂ ਪਾਬੰਦੀਆਂ ਨੂੰ ਚੁਣੌਤੀ ਦੇਣਾ ਸੀ।"}),
  // https://parks.canada.ca/culture/~/link.aspx?_id=2BD417C19474481DB85572425EA71CB3&_z=z
  G("PGK-001-GAP-027","movements","Easy",3,
    {"stem": "At which Canadian port was the Komagata Maru barred from docking in 1914?", "options": ["Halifax", "Quebec City", "Montreal", "Vancouver"], "explanation": "The ship reached Vancouver in May 1914. Canadian officials refused to let most passengers go ashore."},
    {"stem": "1914 में कामागाटा मारू जहाज़ को कनाडा के किस बंदरगाह पर रोका गया था?", "options": ["हैलिफ़ैक्स", "क्यूबेक सिटी", "मॉन्ट्रियल", "वैंकूवर"], "explanation": "जहाज़ मई 1914 में वैंकूवर पहुँचा था। कनाडा के अधिकारियों ने अधिकांश यात्रियों को तट पर उतरने की अनुमति नहीं दी।"},
    {"stem": "1914 ਵਿੱਚ ਕਾਮਾਗਾਟਾ ਮਾਰੂ ਜਹਾਜ਼ ਨੂੰ ਕੈਨੇਡਾ ਦੀ ਕਿਹੜੀ ਬੰਦਰਗਾਹ ’ਤੇ ਰੋਕਿਆ ਗਿਆ ਸੀ?", "options": ["ਹੈਲੀਫੈਕਸ", "ਕਿਊਬੈਕ ਸਿਟੀ", "ਮਾਂਟਰੀਅਲ", "ਵੈਨਕੂਵਰ"], "explanation": "ਜਹਾਜ਼ ਮਈ 1914 ਵਿੱਚ ਵੈਨਕੂਵਰ ਪੁੱਜਾ ਸੀ। ਕੈਨੇਡਾ ਦੇ ਅਧਿਕਾਰੀਆਂ ਨੇ ਬਹੁਤੇ ਮੁਸਾਫ਼ਰਾਂ ਨੂੰ ਕੰਢੇ ਉੱਤੇ ਉਤਰਨ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਦਿੱਤੀ।"}),
  // https://www.canada.ca/en/parks-canada/news/2016/08/the-komagata-maru-incident-of-1914.html
  G("PGK-001-GAP-028","movements","Hard",1,
    {"stem": "What did Canada’s continuous journey regulation require of immigrants in 1914?", "options": ["Travel on a Canadian ship", "Travel directly from their country of origin", "Enter Canada through Vancouver", "Travel via a British port"], "explanation": "The rule required a direct journey from the country of origin. Direct sailings from India to Canada were rarely available."},
    {"stem": "1914 में कनाडा के ‘निरंतर यात्रा’ नियम के तहत प्रवासियों के लिए कौन-सी शर्त अनिवार्य थी?", "options": ["कनाडा के जहाज़ से यात्रा करना", "अपने मूल देश से सीधे कनाडा आना", "वैंकूवर के रास्ते कनाडा में प्रवेश करना", "ब्रिटेन के किसी बंदरगाह से होकर आना"], "explanation": "नियम के अनुसार प्रवासियों को अपने मूल देश से सीधे कनाडा पहुँचना था। उस समय भारत से कनाडा के लिए सीधी जहाज़ सेवा प्रायः उपलब्ध नहीं थी।"},
    {"stem": "1914 ਵਿੱਚ ਕੈਨੇਡਾ ਦੇ ‘ਲਗਾਤਾਰ ਸਫ਼ਰ’ ਦੇ ਨਿਯਮ ਅਨੁਸਾਰ ਪਰਵਾਸੀਆਂ ਲਈ ਕਿਹੜੀ ਸ਼ਰਤ ਲਾਜ਼ਮੀ ਸੀ?", "options": ["ਕੈਨੇਡਾ ਦੇ ਜਹਾਜ਼ ਵਿੱਚ ਸਫ਼ਰ ਕਰਨਾ", "ਆਪਣੇ ਮੁਲਕ ਤੋਂ ਸਿੱਧੇ ਕੈਨੇਡਾ ਆਉਣਾ", "ਵੈਨਕੂਵਰ ਰਾਹੀਂ ਕੈਨੇਡਾ ਵਿੱਚ ਦਾਖ਼ਲ ਹੋਣਾ", "ਬਰਤਾਨੀਆ ਦੀ ਕਿਸੇ ਬੰਦਰਗਾਹ ਰਾਹੀਂ ਆਉਣਾ"], "explanation": "ਇਸ ਨਿਯਮ ਅਨੁਸਾਰ ਪਰਵਾਸੀਆਂ ਨੂੰ ਆਪਣੇ ਮੁਲਕ ਤੋਂ ਸਿੱਧੇ ਕੈਨੇਡਾ ਪੁੱਜਣਾ ਪੈਂਦਾ ਸੀ। ਉਸ ਵੇਲੇ ਭਾਰਤ ਤੋਂ ਕੈਨੇਡਾ ਲਈ ਸਿੱਧੀ ਜਹਾਜ਼ ਸੇਵਾ ਵਿਰਲੀ ਹੀ ਮਿਲਦੀ ਸੀ।"}),
  // https://www.tribuneindia.com/aboutus
  G("PGK-001-GAP-029","press","Easy",3,
    {"stem": "Who founded the English newspaper The Tribune?", "options": ["Lala Lajpat Rai", "Bhai Vir Singh", "Lala Hardayal", "Sardar Dyal Singh Majithia"], "explanation": "Sardar Dyal Singh Majithia founded The Tribune in Lahore. Its first issue appeared in 1881."},
    {"stem": "अंग्रेज़ी अख़बार ‘द ट्रिब्यून’ के संस्थापक कौन थे?", "options": ["लाला लाजपत राय", "भाई वीर सिंह", "लाला हरदयाल", "सरदार दयाल सिंह मजीठिया"], "explanation": "सरदार दयाल सिंह मजीठिया ने लाहौर में ‘द ट्रिब्यून’ की स्थापना की थी। इसका पहला अंक 1881 में छपा था।"},
    {"stem": "ਅੰਗਰੇਜ਼ੀ ਅਖ਼ਬਾਰ ‘ਦਿ ਟ੍ਰਿਬਿਊਨ’ ਦੇ ਸੰਸਥਾਪਕ ਕੌਣ ਸਨ?", "options": ["ਲਾਲਾ ਲਾਜਪਤ ਰਾਏ", "ਭਾਈ ਵੀਰ ਸਿੰਘ", "ਲਾਲਾ ਹਰਦਿਆਲ", "ਸਰਦਾਰ ਦਿਆਲ ਸਿੰਘ ਮਜੀਠੀਆ"], "explanation": "ਸਰਦਾਰ ਦਿਆਲ ਸਿੰਘ ਮਜੀਠੀਆ ਨੇ ਲਾਹੌਰ ਤੋਂ ‘ਦਿ ਟ੍ਰਿਬਿਊਨ’ ਸ਼ੁਰੂ ਕੀਤਾ ਸੀ। ਇਸ ਦਾ ਪਹਿਲਾ ਅੰਕ 1881 ਵਿੱਚ ਛਪਿਆ ਸੀ।"}),
  // https://www.tribuneindia.com/aboutus
  G("PGK-001-GAP-030","press","Medium",0,
    {"stem": "In which city and year was The Tribune first published?", "options": ["Lahore — 1881", "Amritsar — 1881", "Lahore — 1875", "Amritsar — 1875"], "explanation": "The first issue of The Tribune was published in Lahore on 2 February 1881."},
    {"stem": "‘द ट्रिब्यून’ का पहला अंक किस शहर में और किस वर्ष छपा था?", "options": ["लाहौर — 1881", "अमृतसर — 1881", "लाहौर — 1875", "अमृतसर — 1875"], "explanation": "‘द ट्रिब्यून’ का पहला अंक 2 फ़रवरी 1881 को लाहौर से प्रकाशित हुआ था।"},
    {"stem": "‘ਦਿ ਟ੍ਰਿਬਿਊਨ’ ਦਾ ਪਹਿਲਾ ਅੰਕ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਅਤੇ ਕਿਹੜੇ ਸਾਲ ਛਪਿਆ ਸੀ?", "options": ["ਲਾਹੌਰ — 1881", "ਅੰਮ੍ਰਿਤਸਰ — 1881", "ਲਾਹੌਰ — 1875", "ਅੰਮ੍ਰਿਤਸਰ — 1875"], "explanation": "‘ਦਿ ਟ੍ਰਿਬਿਊਨ’ ਦਾ ਪਹਿਲਾ ਅੰਕ 2 ਫ਼ਰਵਰੀ 1881 ਨੂੰ ਲਾਹੌਰ ਤੋਂ ਛਪਿਆ ਸੀ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-031","gurus","Easy",2,
    {"stem": "Which Sikh Guru was formerly known as Bhai Jetha Ji?", "options": ["Guru Angad Dev Ji", "Guru Amar Das Ji", "Guru Ram Das Ji", "Guru Arjan Dev Ji"], "explanation": "Bhai Jetha Ji became the fourth Sikh Guru, Guru Ram Das Ji. He was born in Chuna Mandi in Lahore."},
    {"stem": "गुरुगद्दी सँभालने से पहले किस सिख गुरु को भाई जेठा जी कहा जाता था?", "options": ["गुरु अंगद देव जी", "गुरु अमर दास जी", "गुरु राम दास जी", "गुरु अर्जन देव जी"], "explanation": "भाई जेठा जी सिखों के चौथे गुरु, गुरु राम दास जी बने। उनका जन्म लाहौर की चूना मंडी में हुआ था।"},
    {"stem": "ਗੁਰਗੱਦੀ ਮਿਲਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜੇ ਸਿੱਖ ਗੁਰੂ ਨੂੰ ਭਾਈ ਜੇਠਾ ਜੀ ਕਿਹਾ ਜਾਂਦਾ ਸੀ?", "options": ["ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ", "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ", "ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ", "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ"], "explanation": "ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਮਿਲਣ ਤੋਂ ਪਹਿਲਾਂ ਭਾਈ ਜੇਠਾ ਜੀ ਕਿਹਾ ਜਾਂਦਾ ਸੀ। ਉਹ ਸਿੱਖਾਂ ਦੇ ਚੌਥੇ ਗੁਰੂ ਸਨ।"}),
  // https://sgpc.net/gazette/2020/April-May/English%20April-May%202020.pdf#page=7
  G("PGK-001-GAP-032","gurus","Medium",2,
    {"stem": "Who brought the head of Guru Tegh Bahadur Ji from Delhi to Kiratpur Sahib after his martyrdom?", "options": ["Bhai Lakhi Shah Vanjara Ji", "Bhai Mani Singh Ji", "Bhai Jaita Ji", "Bhai Ghanaiya Ji"], "explanation": "Bhai Jaita Ji brought the Guru’s head to Kiratpur Sahib. It was then taken to Anandpur Sahib for cremation."},
    {"stem": "गुरु तेग बहादुर जी की शहादत के बाद उनका शीश दिल्ली से कीरतपुर साहिब कौन लाए थे?", "options": ["भाई लखी शाह बंजारा जी", "भाई मनी सिंह जी", "भाई जैता जी", "भाई कन्हैया जी"], "explanation": "भाई जैता जी गुरु साहिब का शीश कीरतपुर साहिब लाए थे। वहाँ से शीश अंतिम संस्कार के लिए आनंदपुर साहिब ले जाया गया।"},
    {"stem": "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੀ ਸ਼ਹੀਦੀ ਮਗਰੋਂ ਉਨ੍ਹਾਂ ਦਾ ਸੀਸ ਦਿੱਲੀ ਤੋਂ ਕੀਰਤਪੁਰ ਸਾਹਿਬ ਕੌਣ ਲੈ ਕੇ ਆਇਆ ਸੀ?", "options": ["ਭਾਈ ਲੱਖੀ ਸ਼ਾਹ ਵਣਜਾਰਾ ਜੀ", "ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ", "ਭਾਈ ਜੈਤਾ ਜੀ", "ਭਾਈ ਘਨੱਈਆ ਜੀ"], "explanation": "ਭਾਈ ਜੈਤਾ ਜੀ ਗੁਰੂ ਸਾਹਿਬ ਦਾ ਸੀਸ ਕੀਰਤਪੁਰ ਸਾਹਿਬ ਲੈ ਕੇ ਆਏ ਸਨ। ਉੱਥੋਂ ਸੀਸ ਸਸਕਾਰ ਲਈ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਲਿਜਾਇਆ ਗਿਆ।"}),
  // https://sgpc.net/gurdwara-gaz/2020/October/Oct%20-English.pdf#page=3
  G("PGK-001-GAP-033","gurus","Medium",3,
    {"stem": "Which gurdwara in Delhi stands where the body of Guru Tegh Bahadur Ji was cremated?", "options": ["Sis Ganj Sahib", "Bangla Sahib", "Majnu Ka Tilla Sahib", "Rakab Ganj Sahib"], "explanation": "Bhai Lakhi Shah Vanjara cremated the Guru’s body by setting his house on fire. Gurdwara Rakab Ganj Sahib now stands at that site."},
    {"stem": "दिल्ली में गुरु तेग बहादुर जी के धड़ का अंतिम संस्कार जहाँ हुआ था, वहाँ आज कौन-सा गुरुद्वारा है?", "options": ["गुरुद्वारा सीस गंज साहिब", "गुरुद्वारा बंगला साहिब", "गुरुद्वारा मजनूँ का टीला साहिब", "गुरुद्वारा रकाब गंज साहिब"], "explanation": "भाई लखी शाह बंजारा जी ने अपने घर को आग लगाकर गुरु साहिब के धड़ का अंतिम संस्कार किया था। वहाँ आज गुरुद्वारा रकाब गंज साहिब है।"},
    {"stem": "ਦਿੱਲੀ ਵਿੱਚ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੇ ਧੜ ਦੇ ਸਸਕਾਰ ਵਾਲੀ ਥਾਂ ’ਤੇ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਸਥਿਤ ਹੈ?", "options": ["ਗੁਰਦੁਆਰਾ ਸੀਸ ਗੰਜ ਸਾਹਿਬ", "ਗੁਰਦੁਆਰਾ ਬੰਗਲਾ ਸਾਹਿਬ", "ਗੁਰਦੁਆਰਾ ਮਜਨੂੰ ਕਾ ਟਿੱਲਾ ਸਾਹਿਬ", "ਗੁਰਦੁਆਰਾ ਰਕਾਬ ਗੰਜ ਸਾਹਿਬ"], "explanation": "ਭਾਈ ਲੱਖੀ ਸ਼ਾਹ ਵਣਜਾਰਾ ਜੀ ਨੇ ਆਪਣੇ ਘਰ ਨੂੰ ਅੱਗ ਲਾ ਕੇ ਗੁਰੂ ਸਾਹਿਬ ਦੇ ਧੜ ਦਾ ਸਸਕਾਰ ਕੀਤਾ ਸੀ। ਉਸ ਥਾਂ ਅੱਜ ਗੁਰਦੁਆਰਾ ਰਕਾਬ ਗੰਜ ਸਾਹਿਬ ਹੈ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/82874/1/Unit-5.pdf#page=8
  G("PGK-001-GAP-034","banda","Medium",1,
    {"stem": "During whose reign was Banda Singh Bahadur captured at Gurdas Nangal?", "options": ["Bahadur Shah I", "Farrukhsiyar", "Muhammad Shah", "Jahandar Shah"], "explanation": "Farrukhsiyar was the Mughal emperor in 1715. Abdus Samad Khan, the governor of Lahore, commanded the forces that besieged Gurdas Nangal."},
    {"stem": "गुरदास नंगल में बंदा सिंह बहादुर को किस मुग़ल बादशाह के शासनकाल में बंदी बनाया गया था?", "options": ["बहादुर शाह प्रथम", "फ़र्रुख़सियर", "मुहम्मद शाह", "जहाँदार शाह"], "explanation": "1715 में फ़र्रुख़सियर मुग़ल बादशाह था। गुरदास नंगल की घेराबंदी करने वाली सेना की कमान लाहौर के सूबेदार अब्दुस समद ख़ान के हाथ में थी।"},
    {"stem": "ਕਿਸ ਮੁਗ਼ਲ ਬਾਦਸ਼ਾਹ ਦੇ ਰਾਜ ਵੇਲੇ ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਨੂੰ ਗੁਰਦਾਸ ਨੰਗਲ ਵਿਖੇ ਕੈਦ ਕੀਤਾ ਗਿਆ ਸੀ?", "options": ["ਬਹਾਦਰ ਸ਼ਾਹ ਪਹਿਲਾ", "ਫ਼ਰੁਖ਼ਸੀਅਰ", "ਮੁਹੰਮਦ ਸ਼ਾਹ", "ਜਹਾਂਦਾਰ ਸ਼ਾਹ"], "explanation": "1715 ਵਿੱਚ ਮੁਗ਼ਲ ਬਾਦਸ਼ਾਹ ਫ਼ਰੁਖ਼ਸੀਅਰ ਸੀ। ਗੁਰਦਾਸ ਨੰਗਲ ਨੂੰ ਘੇਰਾ ਪਾਉਣ ਵਾਲੀ ਫ਼ੌਜ ਦੀ ਅਗਵਾਈ ਲਾਹੌਰ ਦੇ ਸੂਬੇਦਾਰ ਅਬਦੁਸ ਸਮਦ ਖ਼ਾਨ ਨੇ ਕੀਤੀ ਸੀ।"}),
  // https://ignca.gov.in/Asi_data/63964.pdf#page=190
  G("PGK-001-GAP-035","treaties","Medium",3,
    {"stem": "How many Nanakshahi rupees was Gulab Singh to pay the British under the Treaty of Amritsar of 1846?", "options": ["100 lakh", "50 lakh", "25 lakh", "75 lakh"], "explanation": "Article 3 fixed the total at 75 lakh Nanakshahi rupees. Of this, 50 lakh was due on ratification and 25 lakh by 1 October 1846."},
    {"stem": "1846 की अमृतसर संधि के अनुसार अंग्रेज़ों को गुलाब सिंह से कुल कितने नानकशाही रुपये मिलने थे?", "options": ["100 लाख", "50 लाख", "25 लाख", "75 लाख"], "explanation": "संधि के अनुच्छेद 3 के अनुसार कुल 75 लाख नानकशाही रुपये देने थे। इनमें से 50 लाख संधि की पुष्टि के समय और शेष 25 लाख 1 अक्तूबर 1846 तक देने थे।"},
    {"stem": "1846 ਦੀ ਅੰਮ੍ਰਿਤਸਰ ਸੰਧੀ ਅਨੁਸਾਰ ਗੁਲਾਬ ਸਿੰਘ ਨੇ ਅੰਗਰੇਜ਼ਾਂ ਨੂੰ ਕੁੱਲ ਕਿੰਨੇ ਨਾਨਕਸ਼ਾਹੀ ਰੁਪਏ ਦੇਣੇ ਸਨ?", "options": ["100 ਲੱਖ", "50 ਲੱਖ", "25 ਲੱਖ", "75 ਲੱਖ"], "explanation": "ਸੰਧੀ ਦੀ ਧਾਰਾ 3 ਅਨੁਸਾਰ ਕੁੱਲ ਰਕਮ 75 ਲੱਖ ਨਾਨਕਸ਼ਾਹੀ ਰੁਪਏ ਸੀ। ਇਸ ਵਿੱਚੋਂ 50 ਲੱਖ ਸੰਧੀ ਦੀ ਪੁਸ਼ਟੀ ਵੇਲੇ ਤੇ ਬਾਕੀ 25 ਲੱਖ 1 ਅਕਤੂਬਰ 1846 ਤੱਕ ਦੇਣੇ ਸਨ।"}),
  // https://www.pib.gov.in/PressReleasePage.aspx?PRID=1780987&lang=2&reg=48
  G("PGK-001-GAP-036","patronage","Medium",0,
    {"stem": "Maharaja Ranjit Singh donated gold for the dome of which temple in Varanasi?", "options": ["Kashi Vishwanath Temple", "Durga Temple", "Annapurna Temple", "Sankat Mochan Temple"], "explanation": "Ahilyabai Holkar rebuilt the Kashi Vishwanath Temple. Maharaja Ranjit Singh later donated gold for its dome."},
    {"stem": "महाराजा रणजीत सिंह ने वाराणसी के किस मंदिर के गुंबद के लिए सोना दान किया था?", "options": ["काशी विश्वनाथ मंदिर", "दुर्गा मंदिर", "अन्नपूर्णा मंदिर", "संकट मोचन मंदिर"], "explanation": "अहिल्याबाई होलकर ने काशी विश्वनाथ मंदिर का पुनर्निर्माण कराया था। बाद में महाराजा रणजीत सिंह ने इसके गुंबद के लिए सोना दान किया।"},
    {"stem": "ਵਾਰਾਣਸੀ ਦੇ ਕਿਸ ਮੰਦਰ ਦੇ ਗੁੰਬਦ ਲਈ ਮਹਾਰਾਜਾ ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਸੋਨਾ ਦਾਨ ਕੀਤਾ ਸੀ?", "options": ["ਕਾਸ਼ੀ ਵਿਸ਼ਵਨਾਥ ਮੰਦਰ", "ਦੁਰਗਾ ਮੰਦਰ", "ਅੰਨਪੂਰਨਾ ਮੰਦਰ", "ਸੰਕਟ ਮੋਚਨ ਮੰਦਰ"], "explanation": "ਅਹਿਲਿਆਬਾਈ ਹੋਲਕਰ ਨੇ ਕਾਸ਼ੀ ਵਿਸ਼ਵਨਾਥ ਮੰਦਰ ਮੁੜ ਬਣਵਾਇਆ ਸੀ। ਬਾਅਦ ਵਿੱਚ ਮਹਾਰਾਜਾ ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਇਸ ਦੇ ਗੁੰਬਦ ਲਈ ਸੋਨਾ ਦਾਨ ਕੀਤਾ ਸੀ।"}),
  // https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=202490
  G("PGK-001-GAP-037","water","Medium",3,
    {"stem": "Which river does the Kasowal bridge in Punjab cross?", "options": ["Beas", "Sutlej", "Ghaggar", "Ravi"], "explanation": "The permanent bridge across the Ravi opened in 2020. The earlier pontoon bridge had to be removed before each monsoon."},
    {"stem": "पंजाब में कसोवाल का पुल किस नदी पर बना है?", "options": ["ब्यास", "सतलुज", "घग्गर", "रावी"], "explanation": "रावी पर बना यह पक्का पुल 2020 में खुला था। तब तक हर साल बरसात से पहले पीपों का पुल हटाना पड़ता था।"},
    {"stem": "ਪੰਜਾਬ ਵਿੱਚ ਕੱਸੋਵਾਲ ਦਾ ਪੁਲ ਕਿਸ ਦਰਿਆ ਉੱਤੇ ਬਣਿਆ ਹੈ?", "options": ["ਬਿਆਸ", "ਸਤਲੁਜ", "ਘੱਗਰ", "ਰਾਵੀ"], "explanation": "ਰਾਵੀ ਉੱਤੇ ਬਣਿਆ ਇਹ ਪੱਕਾ ਪੁਲ 2020 ਵਿੱਚ ਖੋਲ੍ਹਿਆ ਗਿਆ ਸੀ। ਉਦੋਂ ਤੱਕ ਹਰ ਸਾਲ ਬਰਸਾਤ ਤੋਂ ਪਹਿਲਾਂ ਪੀਪਿਆਂ ਵਾਲਾ ਪੁਲ ਹਟਾਉਣਾ ਪੈਂਦਾ ਸੀ।"}),
  // https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=202490
  G("PGK-001-GAP-038","water","Hard",3,
    {"stem": "Under which Border Roads Organisation project was the Kasowal bridge built?", "options": ["Himank", "Beacon", "Deepak", "Chetak"], "explanation": "The Border Roads Organisation built the 484-metre bridge under Project Chetak. It links Kasowal with the rest of Punjab across the Ravi."},
    {"stem": "सीमा सड़क संगठन ने कसोवाल का पुल किस परियोजना के अंतर्गत बनाया था?", "options": ["हिमांक", "बीकन", "दीपक", "चेतक"], "explanation": "सीमा सड़क संगठन ने रावी पर 484 मीटर लंबा यह पुल परियोजना चेतक के अंतर्गत बनाया था। यह कसोवाल को पंजाब के बाकी हिस्से से जोड़ता है।"},
    {"stem": "ਸੀਮਾ ਸੜਕ ਸੰਗਠਨ ਨੇ ਕੱਸੋਵਾਲ ਦਾ ਪੁਲ ਕਿਸ ਪ੍ਰਾਜੈਕਟ ਅਧੀਨ ਬਣਾਇਆ ਸੀ?", "options": ["ਹਿਮਾਂਕ", "ਬੀਕਨ", "ਦੀਪਕ", "ਚੇਤਕ"], "explanation": "ਰਾਵੀ ਉੱਤੇ 484 ਮੀਟਰ ਲੰਮਾ ਇਹ ਪੁਲ ਪ੍ਰਾਜੈਕਟ ਚੇਤਕ ਅਧੀਨ ਬਣਾਇਆ ਗਿਆ ਸੀ। ਇਸ ਪੁਲ ਰਾਹੀਂ ਕੱਸੋਵਾਲ ਦਾ ਪੰਜਾਬ ਦੇ ਬਾਕੀ ਹਿੱਸੇ ਨਾਲ ਸੜਕੀ ਸੰਪਰਕ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ।"}),
  // https://icar-iirr.org/AICRIP/Final%20POS%202019-2020.pdf#page=107
  G("PGK-001-GAP-039","crops","Medium",2,
    {"stem": "Which pair of rice varieties belongs to the basmati group?", "options": ["Pusa 44 and Pusa 1509", "PR 121 and PR 126", "Pusa 1121 and Pusa 1509", "Pusa 1121 and PR 121"], "explanation": "Pusa 1121 and Pusa 1509 are basmati varieties. Pusa 44, PR 121 and PR 126 are non-basmati varieties."},
    {"stem": "किस जोड़ी में दोनों किस्में बासमती की हैं?", "options": ["पूसा 44 और पूसा 1509", "पीआर 121 और पीआर 126", "पूसा 1121 और पूसा 1509", "पूसा 1121 और पीआर 121"], "explanation": "पूसा 1121 और पूसा 1509 बासमती की किस्में हैं। पूसा 44, पीआर 121 और पीआर 126 गैर-बासमती किस्में हैं।"},
    {"stem": "ਕਿਹੜੀ ਜੋੜੀ ਵਿੱਚ ਦੋਵੇਂ ਕਿਸਮਾਂ ਬਾਸਮਤੀ ਦੀਆਂ ਹਨ?", "options": ["ਪੂਸਾ 44 ਅਤੇ ਪੂਸਾ 1509", "ਪੀਆਰ 121 ਅਤੇ ਪੀਆਰ 126", "ਪੂਸਾ 1121 ਅਤੇ ਪੂਸਾ 1509", "ਪੂਸਾ 1121 ਅਤੇ ਪੀਆਰ 121"], "explanation": "ਪੂਸਾ 1121 ਅਤੇ ਪੂਸਾ 1509 ਬਾਸਮਤੀ ਦੀਆਂ ਕਿਸਮਾਂ ਹਨ। ਪੂਸਾ 44, ਪੀਆਰ 121 ਅਤੇ ਪੀਆਰ 126 ਗ਼ੈਰ-ਬਾਸਮਤੀ ਕਿਸਮਾਂ ਹਨ।"}),
  // https://indianexpress.com/article/explained/explained-history/september-12-saragarhi-day-9563646/
  G("PGK-001-GAP-040","frontier","Easy",1,
    {"stem": "In which year was the Battle of Saragarhi fought?", "options": ["1849", "1897", "1857", "1872"], "explanation": "The battle took place on 12 September 1897. Saragarhi Day is observed on 12 September each year."},
    {"stem": "सारागढ़ी का युद्ध किस वर्ष हुआ था?", "options": ["1849", "1897", "1857", "1872"], "explanation": "सारागढ़ी का युद्ध 12 सितंबर 1897 को हुआ था। इसी कारण हर साल 12 सितंबर को सारागढ़ी दिवस मनाया जाता है।"},
    {"stem": "ਸਾਰਾਗੜ੍ਹੀ ਦੀ ਲੜਾਈ ਕਿਹੜੇ ਸਾਲ ਹੋਈ ਸੀ?", "options": ["1849", "1897", "1857", "1872"], "explanation": "ਸਾਰਾਗੜ੍ਹੀ ਦੀ ਲੜਾਈ 12 ਸਤੰਬਰ 1897 ਨੂੰ ਹੋਈ ਸੀ। ਇਸੇ ਕਰਕੇ ਹਰ ਸਾਲ 12 ਸਤੰਬਰ ਨੂੰ ਸਾਰਾਗੜ੍ਹੀ ਦਿਵਸ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://indianexpress.com/article/explained/explained-history/september-12-saragarhi-day-9563646/
  G("PGK-001-GAP-041","frontier","Medium",3,
    {"stem": "Who led the 21 Sikh soldiers who defended the Saragarhi post?", "options": ["Naik Lal Singh", "Sepoy Gurmukh Singh", "Lance Naik Chanda Singh", "Havildar Ishar Singh"], "explanation": "Havildar Ishar Singh commanded the detachment of 21 men of the 36th Sikhs at Saragarhi."},
    {"stem": "सारागढ़ी चौकी की रक्षा करने वाले 21 सिख सैनिकों का नेतृत्व किसने किया था?", "options": ["नायक लाल सिंह", "सिपाही गुरमुख सिंह", "लांस नायक चंदा सिंह", "हवलदार ईशर सिंह"], "explanation": "हवलदार ईशर सिंह के नेतृत्व में 36वीं सिख रेजिमेंट के 21 जवानों ने सारागढ़ी चौकी की रक्षा की थी।"},
    {"stem": "ਸਾਰਾਗੜ੍ਹੀ ਦੀ ਚੌਕੀ ਦੀ ਰਾਖੀ ਕਰਨ ਵਾਲੇ 21 ਸਿੱਖ ਫ਼ੌਜੀਆਂ ਦੀ ਅਗਵਾਈ ਕਿਸ ਨੇ ਕੀਤੀ ਸੀ?", "options": ["ਨਾਇਕ ਲਾਲ ਸਿੰਘ", "ਸਿਪਾਹੀ ਗੁਰਮੁਖ ਸਿੰਘ", "ਲੈਂਸ ਨਾਇਕ ਚੰਦਾ ਸਿੰਘ", "ਹਵਾਲਦਾਰ ਈਸ਼ਰ ਸਿੰਘ"], "explanation": "ਹਵਾਲਦਾਰ ਈਸ਼ਰ ਸਿੰਘ ਦੀ ਅਗਵਾਈ ਹੇਠ 36ਵੀਂ ਸਿੱਖ ਰੈਜੀਮੈਂਟ ਦੇ 21 ਜਵਾਨਾਂ ਨੇ ਸਾਰਾਗੜ੍ਹੀ ਦੀ ਚੌਕੀ ਦੀ ਰਾਖੀ ਕੀਤੀ ਸੀ।"}),
  // https://www.forcesnews.com/heritage/absolute-legends-major-charles-des-voeux-forgotten-hero-forgotten-frontier
  G("PGK-001-GAP-042","frontier","Hard",0,
    {"stem": "Which two forts exchanged messages through the Saragarhi post?", "options": ["Lockhart and Gulistan", "Jamrud and Attock", "Lockhart and Jamrud", "Gulistan and Attock"], "explanation": "Saragarhi relayed signals between Fort Lockhart and Fort Gulistan. A heliograph used a mirror to send flashes of sunlight."},
    {"stem": "सारागढ़ी चौकी के ज़रिए किन दो किलों के बीच संदेश भेजे जाते थे?", "options": ["लॉकहार्ट और गुलिस्तान", "जमरूद और अटक", "लॉकहार्ट और जमरूद", "गुलिस्तान और अटक"], "explanation": "सारागढ़ी चौकी लॉकहार्ट और गुलिस्तान के बीच थी। यहाँ से दर्पण की मदद से सूर्य के प्रकाश के संकेत भेजे जाते थे।"},
    {"stem": "ਸਾਰਾਗੜ੍ਹੀ ਦੀ ਚੌਕੀ ਰਾਹੀਂ ਕਿਹੜੇ ਦੋ ਕਿਲ੍ਹਿਆਂ ਵਿਚਕਾਰ ਸੁਨੇਹੇ ਭੇਜੇ ਜਾਂਦੇ ਸਨ?", "options": ["ਲਾਕਹਾਰਟ ਤੇ ਗੁਲਿਸਤਾਨ", "ਜਮਰੌਦ ਤੇ ਅਟਕ", "ਲਾਕਹਾਰਟ ਤੇ ਜਮਰੌਦ", "ਗੁਲਿਸਤਾਨ ਤੇ ਅਟਕ"], "explanation": "ਸਾਰਾਗੜ੍ਹੀ ਦੀ ਚੌਕੀ ਲਾਕਹਾਰਟ ਤੇ ਗੁਲਿਸਤਾਨ ਕਿਲ੍ਹਿਆਂ ਵਿਚਕਾਰ ਸੀ। ਇੱਥੋਂ ਸ਼ੀਸ਼ੇ ਰਾਹੀਂ ਸੂਰਜ ਦੀ ਰੌਸ਼ਨੀ ਦੇ ਸੰਕੇਤ ਦੇ ਕੇ ਸੁਨੇਹੇ ਭੇਜੇ ਜਾਂਦੇ ਸਨ।"}),
  // https://bhuvan-app1.nrsc.gov.in/tourism/documents/HeritageWalk_Booklet.pdf#page=8
  G("PGK-001-GAP-043","memorials","Hard",2,
    {"stem": "Who designed the Saragarhi memorial in Amritsar?", "options": ["Sardar Bahadur Sobha Singh", "Le Corbusier", "Bhai Ram Singh", "Edwin Lutyens"], "explanation": "Bhai Ram Singh designed the Amritsar memorial. It was unveiled on 14 February 1902."},
    {"stem": "अमृतसर में सारागढ़ी के शहीदों के स्मारक का नक्शा किसने बनाया था?", "options": ["सरदार बहादुर सोभा सिंह", "ली कोर्बुज़िए", "भाई राम सिंह", "एडविन लुटियंस"], "explanation": "इस स्मारक का नक्शा भाई राम सिंह ने बनाया था। इसका उद्घाटन 14 फ़रवरी 1902 को हुआ था।"},
    {"stem": "ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਸਾਰਾਗੜ੍ਹੀ ਦੇ ਸ਼ਹੀਦਾਂ ਦੀ ਯਾਦਗਾਰ ਦਾ ਨਕਸ਼ਾ ਕਿਸ ਨੇ ਤਿਆਰ ਕੀਤਾ ਸੀ?", "options": ["ਸਰਦਾਰ ਬਹਾਦਰ ਸੋਭਾ ਸਿੰਘ", "ਲੀ ਕਾਰਬੂਜ਼ੀਏ", "ਭਾਈ ਰਾਮ ਸਿੰਘ", "ਐਡਵਿਨ ਲੁਟੀਅਨਜ਼"], "explanation": "ਇਸ ਯਾਦਗਾਰ ਦਾ ਨਕਸ਼ਾ ਭਾਈ ਰਾਮ ਸਿੰਘ ਨੇ ਤਿਆਰ ਕੀਤਾ ਸੀ। ਇਸ ਦਾ ਉਦਘਾਟਨ 14 ਫ਼ਰਵਰੀ 1902 ਨੂੰ ਹੋਇਆ ਸੀ।"}),
  // https://ich.unesco.org/en/RL/traditional-brass-and-copper-craft-of-utensil-making-among-the-thatheras-of-jandiala-guru-punjab-india-00845
  G("PGK-001-GAP-044","crafts","Easy",0,
    {"stem": "UNESCO recognised the traditional craft of the Thatheras of which town in Punjab?", "options": ["Jandiala Guru", "Kartarpur", "Nakodar", "Nurmahal"], "explanation": "The Thatheras of Jandiala Guru make metal utensils by hand. UNESCO inscribed this craft on its list of intangible cultural heritage."},
    {"stem": "पंजाब के किस कस्बे के ठठेरों की बर्तन बनाने की पारंपरिक कला को यूनेस्को ने मान्यता दी है?", "options": ["जंडियाला गुरु", "करतारपुर", "नकोदर", "नूरमहल"], "explanation": "जंडियाला गुरु के ठठेरे हाथ से धातु के बर्तन बनाते हैं। यूनेस्को ने उनकी इस पारंपरिक कला को मान्यता दी है।"},
    {"stem": "ਯੂਨੈਸਕੋ ਨੇ ਪੰਜਾਬ ਦੇ ਕਿਸ ਕਸਬੇ ਦੇ ਠਠੇਰਿਆਂ ਦੀ ਕਲਾ ਨੂੰ ਮਾਨਤਾ ਦਿੱਤੀ ਹੈ?", "options": ["ਜੰਡਿਆਲਾ ਗੁਰੂ", "ਕਰਤਾਰਪੁਰ", "ਨਕੋਦਰ", "ਨੂਰਮਹਿਲ"], "explanation": "ਜੰਡਿਆਲਾ ਗੁਰੂ ਦੇ ਠਠੇਰੇ ਹੱਥੀਂ ਧਾਤ ਦੇ ਭਾਂਡੇ ਬਣਾਉਂਦੇ ਹਨ। ਯੂਨੈਸਕੋ ਨੇ ਉਨ੍ਹਾਂ ਦੀ ਇਸ ਕਲਾ ਨੂੰ ਮਾਨਤਾ ਦਿੱਤੀ ਹੈ।"}),
  // https://ich.unesco.org/en/RL/traditional-brass-and-copper-craft-of-utensil-making-among-the-thatheras-of-jandiala-guru-punjab-india-00845
  G("PGK-001-GAP-045","crafts","Medium",1,
    {"stem": "Which two materials are traditionally used by the Thatheras of Jandiala Guru to make utensils?", "options": ["Copper and silver", "Brass and copper", "Brass and iron", "Iron and zinc"], "explanation": "The artisans hammer thin sheets of brass and copper into the shapes of bowls, plates and pots."},
    {"stem": "जंडियाला गुरु के ठठेरे मुख्य रूप से किन दो धातुओं के बर्तन बनाते हैं?", "options": ["ताँबा और चाँदी", "पीतल और ताँबा", "पीतल और लोहा", "लोहा और जस्ता"], "explanation": "ठठेरे पीतल और ताँबे की पतली चादरों को हथौड़े से पीटकर बर्तनों का आकार देते हैं।"},
    {"stem": "ਜੰਡਿਆਲਾ ਗੁਰੂ ਦੇ ਠਠੇਰੇ ਮੁੱਖ ਤੌਰ ’ਤੇ ਕਿਹੜੀਆਂ ਦੋ ਧਾਤਾਂ ਦੇ ਭਾਂਡੇ ਬਣਾਉਂਦੇ ਹਨ?", "options": ["ਤਾਂਬਾ ਤੇ ਚਾਂਦੀ", "ਪਿੱਤਲ ਤੇ ਤਾਂਬਾ", "ਪਿੱਤਲ ਤੇ ਲੋਹਾ", "ਲੋਹਾ ਤੇ ਜ਼ਿੰਕ"], "explanation": "ਠਠੇਰੇ ਪਿੱਤਲ ਤੇ ਤਾਂਬੇ ਦੀਆਂ ਪਤਲੀਆਂ ਚਾਦਰਾਂ ਨੂੰ ਹਥੌੜੇ ਨਾਲ ਕੁੱਟ ਕੇ ਭਾਂਡੇ ਬਣਾਉਂਦੇ ਹਨ।"}),
  // https://ich.unesco.org/en/RL/traditional-brass-and-copper-craft-of-utensil-making-among-the-thatheras-of-jandiala-guru-punjab-india-00845
  G("PGK-001-GAP-046","crafts","Medium",3,
    {"stem": "In which year did UNESCO inscribe the craft of the Thatheras of Jandiala Guru on its intangible cultural heritage list?", "options": ["2010", "2012", "2016", "2014"], "explanation": "UNESCO inscribed the craft in 2014. The recognition covers the traditional skills involved in making utensils by hand."},
    {"stem": "यूनेस्को ने जंडियाला गुरु के ठठेरों की कला को अमूर्त सांस्कृतिक विरासत की सूची में किस वर्ष शामिल किया था?", "options": ["2010", "2012", "2016", "2014"], "explanation": "यूनेस्को ने 2014 में इस कला को सूची में शामिल किया। यह मान्यता हाथ से बर्तन बनाने के पारंपरिक कौशल को मिली।"},
    {"stem": "ਜੰਡਿਆਲਾ ਗੁਰੂ ਦੇ ਠਠੇਰਿਆਂ ਦੀ ਕਲਾ ਨੂੰ ਯੂਨੈਸਕੋ ਨੇ ਕਿਹੜੇ ਸਾਲ ਅਮੂਰਤ ਸੱਭਿਆਚਾਰਕ ਵਿਰਾਸਤ ਦੀ ਸੂਚੀ ਵਿੱਚ ਸ਼ਾਮਲ ਕੀਤਾ ਸੀ?", "options": ["2010", "2012", "2016", "2014"], "explanation": "ਯੂਨੈਸਕੋ ਨੇ 2014 ਵਿੱਚ ਇਸ ਕਲਾ ਨੂੰ ਸੂਚੀ ਵਿੱਚ ਸ਼ਾਮਲ ਕੀਤਾ ਸੀ। ਇਸ ਵਿੱਚ ਭਾਂਡੇ ਬਣਾਉਣ ਦੇ ਰਵਾਇਤੀ ਹੁਨਰ ਨੂੰ ਮਾਨਤਾ ਮਿਲੀ।"}),
  // https://rsis.ramsar.org/sites/default/files/rsiswp_search/exports/Ramsar-Sites-annotated-summary-India.pdf
  G("PGK-001-GAP-047","wetlands","Medium",2,
    {"stem": "Which of these wetlands in Punjab was designated a Ramsar site first?", "options": ["Kanjli", "Ropar", "Harike", "Beas Conservation Reserve"], "explanation": "Harike was designated in 1990, Kanjli and Ropar in 2002, and Beas Conservation Reserve in 2019."},
    {"stem": "पंजाब की इन आर्द्रभूमियों में से किसे सबसे पहले रामसर स्थल का दर्जा मिला था?", "options": ["कांजली", "रोपड़", "हरिके", "ब्यास कंज़र्वेशन रिज़र्व"], "explanation": "हरिके को 1990 में रामसर स्थल का दर्जा मिला। कांजली और रोपड़ को 2002 में तथा ब्यास कंज़र्वेशन रिज़र्व को 2019 में यह दर्जा मिला।"},
    {"stem": "ਪੰਜਾਬ ਦੀਆਂ ਹੇਠ ਲਿਖੀਆਂ ਜਲਗਾਹਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸ ਨੂੰ ਰਾਮਸਰ ਸਥਾਨ ਦਾ ਦਰਜਾ ਮਿਲਿਆ ਸੀ?", "options": ["ਕਾਂਜਲੀ", "ਰੋਪੜ", "ਹਰੀਕੇ", "ਬਿਆਸ ਕੰਜ਼ਰਵੇਸ਼ਨ ਰਿਜ਼ਰਵ"], "explanation": "ਹਰੀਕੇ ਨੂੰ 1990 ਵਿੱਚ ਰਾਮਸਰ ਸਥਾਨ ਦਾ ਦਰਜਾ ਮਿਲਿਆ ਸੀ। ਕਾਂਜਲੀ ਤੇ ਰੋਪੜ ਨੂੰ 2002 ਵਿੱਚ ਅਤੇ ਬਿਆਸ ਕੰਜ਼ਰਵੇਸ਼ਨ ਰਿਜ਼ਰਵ ਨੂੰ 2019 ਵਿੱਚ ਇਹ ਦਰਜਾ ਮਿਲਿਆ।"}),
  // https://rsis.ramsar.org/sites/default/files/rsiswp_search/exports/Ramsar-Sites-annotated-summary-India.pdf
  G("PGK-001-GAP-048","wetlands","Hard",1,
    {"stem": "Why was a small barrage built on the Kali Bein in 1870?", "options": ["Power generation", "Irrigation", "Navigation", "Flood control"], "explanation": "The barrage stored water for irrigating fields. The resulting water body became the Kanjli wetland."},
    {"stem": "1870 में काली बेईं पर बाँध बनाकर पानी इकट्ठा करने का मुख्य उद्देश्य क्या था?", "options": ["बिजली उत्पादन", "खेतों की सिंचाई", "नौका परिवहन", "बाढ़ नियंत्रण"], "explanation": "काली बेईं पर सिंचाई के लिए पानी इकट्ठा करने के उद्देश्य से एक छोटा बाँध बनाया गया था। इससे कांजली आर्द्रभूमि बनी।"},
    {"stem": "1870 ਵਿੱਚ ਕਾਲੀ ਬੇਈਂ ਉੱਤੇ ਬੰਨ੍ਹ ਲਾ ਕੇ ਪਾਣੀ ਇਕੱਠਾ ਕਰਨ ਦਾ ਮੁੱਖ ਉਦੇਸ਼ ਕੀ ਸੀ?", "options": ["ਬਿਜਲੀ ਪੈਦਾ ਕਰਨਾ", "ਖੇਤਾਂ ਦੀ ਸਿੰਚਾਈ", "ਕਿਸ਼ਤੀਆਂ ਦੀ ਆਵਾਜਾਈ", "ਹੜ੍ਹਾਂ ਦੀ ਰੋਕਥਾਮ"], "explanation": "ਸਿੰਚਾਈ ਲਈ ਪਾਣੀ ਇਕੱਠਾ ਕਰਨ ਵਾਸਤੇ ਕਾਲੀ ਬੇਈਂ ਉੱਤੇ ਇੱਕ ਛੋਟਾ ਬੰਨ੍ਹ ਲਾਇਆ ਗਿਆ ਸੀ। ਇਸ ਤਰ੍ਹਾਂ ਕਾਂਜਲੀ ਜਲਗਾਹ ਬਣੀ।"}),
  // https://rsis.ramsar.org/RISapp/files/RISrep/IN2408RIS_2002_en.pdf#page=2
  G("PGK-001-GAP-049","wetlands","Hard",0,
    {"stem": "Which animal was the focus of the reintroduction programme launched in the Beas in 2017?", "options": ["Gharial", "Indus river dolphin", "Otter", "Turtle"], "explanation": "The 2017 programme aimed to restore the gharial population in the Beas Conservation Reserve after decades of absence."},
    {"stem": "2017 में ब्यास नदी में किस जीव को फिर से बसाने की योजना शुरू की गई थी?", "options": ["घड़ियाल", "सिंधु नदी की डॉल्फ़िन", "ऊदबिलाव", "कछुआ"], "explanation": "ब्यास कंज़र्वेशन रिज़र्व में 2017 में घड़ियालों को फिर से बसाने की योजना शुरू हुई। इस नदी से घड़ियाल कई दशक पहले लुप्त हो गए थे।"},
    {"stem": "2017 ਵਿੱਚ ਬਿਆਸ ਦਰਿਆ ਵਿੱਚ ਕਿਸ ਜੀਵ ਨੂੰ ਮੁੜ ਵਸਾਉਣ ਦੀ ਯੋਜਨਾ ਸ਼ੁਰੂ ਕੀਤੀ ਗਈ ਸੀ?", "options": ["ਘੜਿਆਲ", "ਸਿੰਧੂ ਦਰਿਆ ਦੀ ਡੌਲਫਿਨ", "ਜਲ ਕੁੱਤਾ", "ਕੱਛੂਕੁੰਮਾ"], "explanation": "ਬਿਆਸ ਕੰਜ਼ਰਵੇਸ਼ਨ ਰਿਜ਼ਰਵ ਵਿੱਚ 2017 ਵਿੱਚ ਘੜਿਆਲਾਂ ਨੂੰ ਮੁੜ ਵਸਾਉਣ ਦੀ ਯੋਜਨਾ ਸ਼ੁਰੂ ਹੋਈ ਸੀ। ਇਸ ਦਰਿਆ ਵਿੱਚੋਂ ਘੜਿਆਲ ਕਈ ਦਹਾਕੇ ਪਹਿਲਾਂ ਲੋਪ ਹੋ ਗਏ ਸਨ।"}),
  // https://rsis.ramsar.org/sites/default/files/rsiswp_search/exports/Ramsar-Sites-annotated-summary-India.pdf
  G("PGK-001-GAP-050","wetlands","Medium",2,
    {"stem": "Which wetland was formed by the construction of a barrage on the Sutlej in 1952?", "options": ["Kanjli", "Beas Conservation Reserve", "Ropar", "Keshopur-Miani"], "explanation": "The barrage that formed Ropar wetland diverted water from the Sutlej for drinking and irrigation."},
    {"stem": "1952 में सतलुज पर बैराज बनने से कौन-सी आर्द्रभूमि बनी थी?", "options": ["कांजली", "ब्यास कंज़र्वेशन रिज़र्व", "रोपड़", "केशोपुर-मियानी"], "explanation": "रोपड़ आर्द्रभूमि सतलुज पर बैराज बनने से बनी। इस बैराज का उद्देश्य पेयजल और सिंचाई के लिए पानी उपलब्ध कराना था।"},
    {"stem": "1952 ਵਿੱਚ ਸਤਲੁਜ ਉੱਤੇ ਬੈਰਾਜ ਬਣਨ ਨਾਲ ਕਿਹੜੀ ਜਲਗਾਹ ਹੋਂਦ ਵਿੱਚ ਆਈ?", "options": ["ਕਾਂਜਲੀ", "ਬਿਆਸ ਕੰਜ਼ਰਵੇਸ਼ਨ ਰਿਜ਼ਰਵ", "ਰੋਪੜ", "ਕੇਸ਼ੋਪੁਰ-ਮਿਆਣੀ"], "explanation": "ਰੋਪੜ ਜਲਗਾਹ ਸਤਲੁਜ ਉੱਤੇ ਬੈਰਾਜ ਬਣਨ ਨਾਲ ਹੋਂਦ ਵਿੱਚ ਆਈ। ਇਹ ਬੈਰਾਜ ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦੀ ਸਪਲਾਈ ਤੇ ਖੇਤਾਂ ਦੀ ਸਿੰਚਾਈ ਲਈ ਬਣਾਇਆ ਗਿਆ ਸੀ।"}),
  // https://pspcl.in/Otherlinks/ghtp-lehra-mohabat.aspx
  G("PGK-001-GAP-051","energy","Easy",3,
    {"stem": "Where is the Guru Hargobind Thermal Plant located?", "options": ["Ghanauli", "Rajpura", "Goindwal Sahib", "Lehra Mohabbat"], "explanation": "The plant is at Lehra Mohabbat in Bathinda district. Its installed capacity is 920 MW."},
    {"stem": "गुरु हरगोबिंद ताप विद्युत संयंत्र कहाँ स्थित है?", "options": ["घनौली", "राजपुरा", "गोइंदवाल साहिब", "लहरा मुहब्बत"], "explanation": "यह संयंत्र बठिंडा ज़िले के लहरा मुहब्बत में है। इसकी स्थापित क्षमता 920 मेगावाट है।"},
    {"stem": "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਥਰਮਲ ਪਲਾਂਟ ਕਿੱਥੇ ਸਥਿਤ ਹੈ?", "options": ["ਘਨੌਲੀ", "ਰਾਜਪੁਰਾ", "ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ", "ਲਹਿਰਾ ਮੁਹੱਬਤ"], "explanation": "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਥਰਮਲ ਪਲਾਂਟ ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਲਹਿਰਾ ਮੁਹੱਬਤ ਵਿੱਚ ਹੈ। ਇਸ ਦੀ ਬਿਜਲੀ ਪੈਦਾ ਕਰਨ ਦੀ ਸਮਰੱਥਾ 920 ਮੈਗਾਵਾਟ ਹੈ।"}),
  // https://pspcl.in/Otherlinks/guru-gobind-singh-super-thermal-plant-ropar.aspx
  G("PGK-001-GAP-052","energy","Medium",2,
    {"stem": "Which thermal power plant is near Ghanauli village in Rupnagar district?", "options": ["Guru Nanak Dev Thermal Plant", "Guru Hargobind Thermal Plant", "Guru Gobind Singh Super Thermal Plant", "Guru Amardas Thermal Plant"], "explanation": "Guru Gobind Singh Super Thermal Plant is near Ghanauli, about 12 kilometres from Ropar."},
    {"stem": "रोपड़ के पास घनौली में कौन-सा ताप विद्युत संयंत्र है?", "options": ["गुरु नानक देव थर्मल प्लांट", "गुरु हरगोबिंद थर्मल प्लांट", "गुरु गोबिंद सिंह सुपर थर्मल प्लांट", "गुरु अमरदास थर्मल प्लांट"], "explanation": "गुरु गोबिंद सिंह सुपर थर्मल प्लांट रोपड़ से लगभग 12 किलोमीटर दूर घनौली गाँव के पास है।"},
    {"stem": "ਰੋਪੜ ਨੇੜੇ ਘਨੌਲੀ ਵਿਖੇ ਕਿਹੜਾ ਥਰਮਲ ਪਲਾਂਟ ਹੈ?", "options": ["ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਥਰਮਲ ਪਲਾਂਟ", "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਥਰਮਲ ਪਲਾਂਟ", "ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਸੁਪਰ ਥਰਮਲ ਪਲਾਂਟ", "ਗੁਰੂ ਅਮਰਦਾਸ ਥਰਮਲ ਪਲਾਂਟ"], "explanation": "ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਸੁਪਰ ਥਰਮਲ ਪਲਾਂਟ ਰੋਪੜ ਤੋਂ ਲਗਭਗ 12 ਕਿਲੋਮੀਟਰ ਦੂਰ ਘਨੌਲੀ ਪਿੰਡ ਨੇੜੇ ਹੈ।"}),
  // https://bbmb.gov.in/dehar.htm
  G("PGK-001-GAP-053","energy","Hard",1,
    {"stem": "What is the installed capacity of the Dehar Power House on the Beas–Sutlej Link?", "options": ["660 MW", "990 MW", "825 MW", "920 MW"], "explanation": "The power house has six generating units of 165 MW each. Together they provide 990 MW of installed capacity."},
    {"stem": "ब्यास–सतलुज लिंक परियोजना के देहर बिजलीघर की कुल स्थापित क्षमता कितनी है?", "options": ["660 मेगावाट", "990 मेगावाट", "825 मेगावाट", "920 मेगावाट"], "explanation": "देहर बिजलीघर में 165 मेगावाट की 6 इकाइयाँ हैं। इनकी कुल क्षमता 990 मेगावाट है।"},
    {"stem": "ਦੇਹਰ ਪਣ-ਬਿਜਲੀ ਘਰ ਦੀ ਕੁੱਲ ਸਥਾਪਿਤ ਸਮਰੱਥਾ ਕਿੰਨੀ ਹੈ?", "options": ["660 ਮੈਗਾਵਾਟ", "990 ਮੈਗਾਵਾਟ", "825 ਮੈਗਾਵਾਟ", "920 ਮੈਗਾਵਾਟ"], "explanation": "ਬਿਆਸ–ਸਤਲੁਜ ਲਿੰਕ ਪ੍ਰਾਜੈਕਟ ਅਧੀਨ ਬਣੇ ਇਸ ਬਿਜਲੀ ਘਰ ਵਿੱਚ 165 ਮੈਗਾਵਾਟ ਦੇ 6 ਯੂਨਿਟ ਹਨ। ਇਨ੍ਹਾਂ ਦੀ ਕੁੱਲ ਸਮਰੱਥਾ 990 ਮੈਗਾਵਾਟ ਹੈ।"}),
  // https://cdn.s3waas.gov.in/s330bb3825e8f631cc6075c0f87bb4978c/uploads/2021/02/2021020891.pdf#page=4
  G("PGK-001-GAP-054","sikhHistory","Medium",0,
    {"stem": "Where did the Chhota Ghallughara take place?", "options": ["The marshes of Kahnuwan", "Kup Rohira", "The plain of Chappar Chiri", "Gurdas Nangal"], "explanation": "The Chhota Ghallughara took place in the Kahnuwan area of Gurdaspur in 1746, when Yahya Khan was governor of Lahore."},
    {"stem": "छोटा घल्लूघारा कहाँ हुआ था?", "options": ["काहनूवान के दलदली क्षेत्र में", "कुप्प रोहीड़ा में", "चप्पड़चिड़ी के मैदान में", "गुरदास नंगल में"], "explanation": "छोटा घल्लूघारा 1746 में गुरदासपुर के काहनूवान क्षेत्र में हुआ था। उस समय याहिया ख़ान लाहौर का सूबेदार था।"},
    {"stem": "ਛੋਟਾ ਘੱਲੂਘਾਰਾ ਕਿੱਥੇ ਵਾਪਰਿਆ ਸੀ?", "options": ["ਕਾਹਨੂੰਵਾਨ ਦੇ ਛੰਭ ਵਿੱਚ", "ਕੁੱਪ ਰੋਹੀੜੇ ਵਿਖੇ", "ਚੱਪੜਚਿੜੀ ਦੇ ਮੈਦਾਨ ਵਿੱਚ", "ਗੁਰਦਾਸ ਨੰਗਲ ਵਿਖੇ"], "explanation": "ਛੋਟਾ ਘੱਲੂਘਾਰਾ 1746 ਵਿੱਚ ਗੁਰਦਾਸਪੁਰ ਦੇ ਕਾਹਨੂੰਵਾਨ ਇਲਾਕੇ ਵਿੱਚ ਵਾਪਰਿਆ ਸੀ। ਉਸ ਵੇਲੇ ਯਾਹੀਆ ਖ਼ਾਨ ਲਾਹੌਰ ਦਾ ਸੂਬੇਦਾਰ ਸੀ।"}),
  // https://www.utsav.gov.in/view-event/wadda-ghallughara-kup-rohira-sangrur
  G("PGK-001-GAP-055","sikhHistory","Medium",3,
    {"stem": "In which year did the Vadda Ghallughara take place at Kup Rohira?", "options": ["1746", "1757", "1761", "1762"], "explanation": "The Vadda Ghallughara took place at Kup Rohira in 1762, sixteen years after the Chhota Ghallughara."},
    {"stem": "कुप्प रोहीड़ा में बड़ा घल्लूघारा किस वर्ष हुआ था?", "options": ["1746", "1757", "1761", "1762"], "explanation": "बड़ा घल्लूघारा 1762 में कुप्प रोहीड़ा में हुआ था। यह छोटे घल्लूघारे के 16 वर्ष बाद की घटना थी।"},
    {"stem": "ਕੁੱਪ ਰੋਹੀੜੇ ਵਿਖੇ ਵੱਡਾ ਘੱਲੂਘਾਰਾ ਕਿਹੜੇ ਸਾਲ ਵਾਪਰਿਆ ਸੀ?", "options": ["1746", "1757", "1761", "1762"], "explanation": "ਵੱਡਾ ਘੱਲੂਘਾਰਾ 1762 ਵਿੱਚ ਕੁੱਪ ਰੋਹੀੜੇ ਵਿਖੇ ਵਾਪਰਿਆ ਸੀ। ਇਹ ਛੋਟੇ ਘੱਲੂਘਾਰੇ ਤੋਂ 16 ਸਾਲ ਬਾਅਦ ਦੀ ਘਟਨਾ ਹੈ।"}),
  // https://gurdaspur.nic.in/tourist-place/chhota-ghallughara/
  G("PGK-001-GAP-056","sikhHistory","Hard",1,
    {"stem": "Who was the diwan of Lahore governor Yahya Khan at the time of the Chhota Ghallughara?", "options": ["Jaspat Rai", "Lakhpat Rai", "Kaura Mal", "Dina Nath"], "explanation": "Lakhpat Rai was Yahya Khan’s diwan. His brother Jaspat Rai was the jagirdar of Eminabad."},
    {"stem": "छोटे घल्लूघारे के समय लाहौर के सूबेदार याहिया ख़ान का दीवान कौन था?", "options": ["जसपत राय", "लखपत राय", "कौड़ा मल", "दीना नाथ"], "explanation": "लखपत राय याहिया ख़ान का दीवान था। उसका भाई जसपत राय ऐमनाबाद का जागीरदार था।"},
    {"stem": "ਛੋਟੇ ਘੱਲੂਘਾਰੇ ਸਮੇਂ ਲਾਹੌਰ ਦੇ ਸੂਬੇਦਾਰ ਯਾਹੀਆ ਖ਼ਾਨ ਦਾ ਦੀਵਾਨ ਕੌਣ ਸੀ?", "options": ["ਜਸਪਤ ਰਾਏ", "ਲਖਪਤ ਰਾਏ", "ਕੌੜਾ ਮੱਲ", "ਦੀਨਾ ਨਾਥ"], "explanation": "ਲਖਪਤ ਰਾਏ ਯਾਹੀਆ ਖ਼ਾਨ ਦਾ ਦੀਵਾਨ ਸੀ। ਜਸਪਤ ਰਾਏ ਉਸ ਦਾ ਭਰਾ ਸੀ ਤੇ ਐਮਨਾਬਾਦ ਦਾ ਜਾਗੀਰਦਾਰ ਸੀ।"}),
  // https://ignca.gov.in/Asi_data/7695.pdf#page=133
  G("PGK-001-GAP-057","treaties","Medium",2,
    {"stem": "Under the 1849 Treaty of Lahore, to whom was Maharaja Duleep Singh to surrender the Koh-i-Noor?", "options": ["The East India Company", "The British Resident at Lahore", "The Queen of England", "The Maharaja of Jammu"], "explanation": "Article III specified the Queen of England as the recipient of the diamond. A separate article dealt with other property of the Lahore state."},
    {"stem": "1849 की लाहौर संधि के अनुसार महाराजा दलीप सिंह को कोहिनूर हीरा किसे सौंपना था?", "options": ["ईस्ट इंडिया कंपनी को", "लाहौर के रेज़िडेंट को", "इंग्लैंड की महारानी को", "जम्मू के महाराजा को"], "explanation": "संधि की तीसरी धारा में कोहिनूर हीरा इंग्लैंड की महारानी को सौंपने की शर्त थी। लाहौर राज्य की अन्य संपत्ति का उल्लेख अलग धारा में था।"},
    {"stem": "1849 ਦੀ ਲਾਹੌਰ ਸੰਧੀ ਅਨੁਸਾਰ ਮਹਾਰਾਜਾ ਦਲੀਪ ਸਿੰਘ ਨੇ ਕੋਹਿਨੂਰ ਹੀਰਾ ਕਿਸ ਨੂੰ ਸੌਂਪਣਾ ਸੀ?", "options": ["ਈਸਟ ਇੰਡੀਆ ਕੰਪਨੀ ਨੂੰ", "ਲਾਹੌਰ ਦੇ ਰੈਜ਼ੀਡੈਂਟ ਨੂੰ", "ਇੰਗਲੈਂਡ ਦੀ ਮਹਾਰਾਣੀ ਨੂੰ", "ਜੰਮੂ ਦੇ ਮਹਾਰਾਜੇ ਨੂੰ"], "explanation": "ਸੰਧੀ ਦੀ ਤੀਜੀ ਧਾਰਾ ਵਿੱਚ ਕੋਹਿਨੂਰ ਹੀਰਾ ਇੰਗਲੈਂਡ ਦੀ ਮਹਾਰਾਣੀ ਨੂੰ ਸੌਂਪਣ ਦੀ ਸ਼ਰਤ ਸੀ। ਲਾਹੌਰ ਰਾਜ ਦੀ ਹੋਰ ਜਾਇਦਾਦ ਬਾਰੇ ਵੱਖਰੀ ਧਾਰਾ ਸੀ।"}),
  // https://ferozepur.nic.in/tourist-place/the-national-martyrs-memorial-hussainiwala-border/
  G("PGK-001-GAP-058","movements","Easy",3,
    {"stem": "Who joined Bhagat Singh in throwing bombs in the Central Legislative Assembly on 8 April 1929?", "options": ["Sukhdev", "Rajguru", "Chandra Shekhar Azad", "Batukeshwar Dutt"], "explanation": "Bhagat Singh and Batukeshwar Dutt carried out the Assembly protest in Delhi. Sukhdev and Rajguru were executed with Bhagat Singh in the Lahore conspiracy case."},
    {"stem": "8 अप्रैल 1929 को केंद्रीय विधान सभा में भगत सिंह के साथ बम फेंकने वाले क्रांतिकारी कौन थे?", "options": ["सुखदेव", "राजगुरु", "चंद्रशेखर आज़ाद", "बटुकेश्वर दत्त"], "explanation": "भगत सिंह और बटुकेश्वर दत्त ने दिल्ली की केंद्रीय विधान सभा में बम फेंके थे। सुखदेव और राजगुरु को भगत सिंह के साथ लाहौर षड्यंत्र मामले में फाँसी दी गई थी।"},
    {"stem": "8 ਅਪਰੈਲ 1929 ਨੂੰ ਕੇਂਦਰੀ ਵਿਧਾਨ ਸਭਾ ਵਿੱਚ ਭਗਤ ਸਿੰਘ ਨਾਲ ਬੰਬ ਸੁੱਟਣ ਵਾਲਾ ਕ੍ਰਾਂਤੀਕਾਰੀ ਕੌਣ ਸੀ?", "options": ["ਸੁਖਦੇਵ", "ਰਾਜਗੁਰੂ", "ਚੰਦਰ ਸ਼ੇਖਰ ਆਜ਼ਾਦ", "ਬਟੁਕੇਸ਼ਵਰ ਦੱਤ"], "explanation": "ਭਗਤ ਸਿੰਘ ਤੇ ਬਟੁਕੇਸ਼ਵਰ ਦੱਤ ਨੇ ਦਿੱਲੀ ਦੀ ਕੇਂਦਰੀ ਵਿਧਾਨ ਸਭਾ ਵਿੱਚ ਬੰਬ ਸੁੱਟੇ ਸਨ। ਸੁਖਦੇਵ ਤੇ ਰਾਜਗੁਰੂ ਨੂੰ ਭਗਤ ਸਿੰਘ ਨਾਲ ਲਾਹੌਰ ਸਾਜ਼ਿਸ਼ ਕੇਸ ਵਿੱਚ ਫਾਂਸੀ ਹੋਈ ਸੀ।"}),
  // https://ferozepur.nic.in/tourist-place/the-national-martyrs-memorial-hussainiwala-border/
  G("PGK-001-GAP-059","memorials","Medium",0,
    {"stem": "Where was Batukeshwar Dutt cremated in accordance with his last wish?", "options": ["Hussainiwala", "Khatkar Kalan", "Sunam", "Sarabha"], "explanation": "Dutt died in Delhi in 1965. He had asked to be cremated at Hussainiwala, the cremation site of Bhagat Singh, Rajguru and Sukhdev."},
    {"stem": "बटुकेश्वर दत्त की अंतिम इच्छा के अनुसार उनका अंतिम संस्कार कहाँ किया गया था?", "options": ["हुसैनीवाला", "खटकड़ कलाँ", "सुनाम", "सराभा"], "explanation": "बटुकेश्वर दत्त का निधन 1965 में दिल्ली में हुआ था। उनकी इच्छा के अनुसार उनका अंतिम संस्कार हुसैनीवाला में किया गया।"},
    {"stem": "ਬਟੁਕੇਸ਼ਵਰ ਦੱਤ ਦੀ ਅੰਤਿਮ ਇੱਛਾ ਅਨੁਸਾਰ ਉਨ੍ਹਾਂ ਦਾ ਸਸਕਾਰ ਕਿੱਥੇ ਕੀਤਾ ਗਿਆ ਸੀ?", "options": ["ਹੁਸੈਨੀਵਾਲਾ", "ਖਟਕੜ ਕਲਾਂ", "ਸੁਨਾਮ", "ਸਰਾਭਾ"], "explanation": "ਬਟੁਕੇਸ਼ਵਰ ਦੱਤ ਦਾ ਦਿਹਾਂਤ 1965 ਵਿੱਚ ਦਿੱਲੀ ਵਿਖੇ ਹੋਇਆ ਸੀ। ਉਨ੍ਹਾਂ ਦੀ ਇੱਛਾ ਅਨੁਸਾਰ ਉਨ੍ਹਾਂ ਦਾ ਸਸਕਾਰ ਹੁਸੈਨੀਵਾਲਾ ਵਿਖੇ ਕੀਤਾ ਗਿਆ।"}),
  // https://www.sahitya-akademi.gov.in/awards/akademi%20samman_suchi.jsp
  G("PGK-001-GAP-060","literature","Easy",3,
    {"stem": "Who wrote the Punjabi novel Kothe Kharak Singh?", "options": ["Gurdial Singh", "Jaswant Singh Kanwal", "Nanak Singh", "Ram Sarup Ankhi"], "explanation": "Ram Sarup Ankhi received the 1987 Sahitya Akademi Award for his novel Kothe Kharak Singh."},
    {"stem": "‘कोठे खड़क सिंह’ उपन्यास के लेखक कौन हैं?", "options": ["गुरदयाल सिंह", "जसवंत सिंह कंवल", "नानक सिंह", "राम सरूप अणखी"], "explanation": "‘कोठे खड़क सिंह’ राम सरूप अणखी का उपन्यास है। इसके लिए उन्हें 1987 में साहित्य अकादेमी पुरस्कार मिला था।"},
    {"stem": "‘ਕੋਠੇ ਖੜਕ ਸਿੰਘ’ ਨਾਵਲ ਕਿਸ ਨੇ ਲਿਖਿਆ ਹੈ?", "options": ["ਗੁਰਦਿਆਲ ਸਿੰਘ", "ਜਸਵੰਤ ਸਿੰਘ ਕੰਵਲ", "ਨਾਨਕ ਸਿੰਘ", "ਰਾਮ ਸਰੂਪ ਅਣਖੀ"], "explanation": "‘ਕੋਠੇ ਖੜਕ ਸਿੰਘ’ ਰਾਮ ਸਰੂਪ ਅਣਖੀ ਦਾ ਨਾਵਲ ਹੈ। ਇਸ ਨਾਵਲ ਲਈ ਉਨ੍ਹਾਂ ਨੂੰ 1987 ਵਿੱਚ ਸਾਹਿਤ ਅਕਾਦਮੀ ਪੁਰਸਕਾਰ ਮਿਲਿਆ ਸੀ।"}),
  // https://www.sahitya-akademi.gov.in/awards/akademi%20samman_suchi.jsp
  G("PGK-001-GAP-061","literature","Medium",0,
    {"stem": "Which poetry collection earned Surjit Patar the Sahitya Akademi Award?", "options": ["Hanere Vich Sulagdi Varnmala", "Jhanan Di Raat", "Kone Da Suraj", "Jugnu Deeva Te Darya"], "explanation": "Surjit Patar received the award in 1993 for Hanere Vich Sulagdi Varnmala. Jhanan Di Raat was written by Harinder Singh Mehboob."},
    {"stem": "सुरजीत पातर को किस कविता-संग्रह के लिए साहित्य अकादेमी पुरस्कार मिला था?", "options": ["हनेरे विच सुलगदी वर्णमाला", "झनाँ दी रात", "कोने दा सूरज", "जुगनू दीवा ते दरिया"], "explanation": "सुरजीत पातर को 1993 में ‘हनेरे विच सुलगदी वर्णमाला’ के लिए यह पुरस्कार मिला था। ‘झनाँ दी रात’ हरिंदर सिंह महिबूब की रचना है।"},
    {"stem": "ਸੁਰਜੀਤ ਪਾਤਰ ਨੂੰ ਕਿਸ ਕਾਵਿ-ਸੰਗ੍ਰਹਿ ਲਈ ਸਾਹਿਤ ਅਕਾਦਮੀ ਪੁਰਸਕਾਰ ਮਿਲਿਆ ਸੀ?", "options": ["ਹਨੇਰੇ ਵਿੱਚ ਸੁਲਗਦੀ ਵਰਣਮਾਲਾ", "ਝਨਾਂ ਦੀ ਰਾਤ", "ਕੋਨੇ ਦਾ ਸੂਰਜ", "ਜੁਗਨੂੰ ਦੀਵਾ ਤੇ ਦਰਿਆ"], "explanation": "ਸੁਰਜੀਤ ਪਾਤਰ ਨੂੰ 1993 ਵਿੱਚ ‘ਹਨੇਰੇ ਵਿੱਚ ਸੁਲਗਦੀ ਵਰਣਮਾਲਾ’ ਲਈ ਇਹ ਪੁਰਸਕਾਰ ਮਿਲਿਆ ਸੀ। ‘ਝਨਾਂ ਦੀ ਰਾਤ’ ਹਰਿੰਦਰ ਸਿੰਘ ਮਹਿਬੂਬ ਦੀ ਰਚਨਾ ਹੈ।"}),
  // https://www.sahitya-akademi.gov.in/awards/akademi%20samman_suchi.jsp
  G("PGK-001-GAP-062","literature","Medium",2,
    {"stem": "What kind of work is Waryam Singh Sandhu’s Chauthi Koot?", "options": ["A novel", "A play", "A short-story collection", "A poetry collection"], "explanation": "Chauthi Koot is a collection of short stories. It won Waryam Singh Sandhu the Sahitya Akademi Award in 2000."},
    {"stem": "वरियाम सिंह संधू की पुस्तक ‘चौथी कूट’ किस साहित्यिक विधा की रचना है?", "options": ["उपन्यास", "नाटक", "कहानी", "कविता"], "explanation": "‘चौथी कूट’ वरियाम सिंह संधू का कहानी-संग्रह है। इसके लिए उन्हें 2000 में साहित्य अकादेमी पुरस्कार मिला था।"},
    {"stem": "ਵਰਿਆਮ ਸਿੰਘ ਸੰਧੂ ਦੀ ਪੁਸਤਕ ‘ਚੌਥੀ ਕੂਟ’ ਕਿਹੜੀ ਸਾਹਿਤਕ ਵਿਧਾ ਨਾਲ ਸਬੰਧਤ ਹੈ?", "options": ["ਨਾਵਲ", "ਨਾਟਕ", "ਕਹਾਣੀ", "ਕਵਿਤਾ"], "explanation": "‘ਚੌਥੀ ਕੂਟ’ ਵਰਿਆਮ ਸਿੰਘ ਸੰਧੂ ਦਾ ਕਹਾਣੀ-ਸੰਗ੍ਰਹਿ ਹੈ। ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਨੂੰ 2000 ਵਿੱਚ ਸਾਹਿਤ ਅਕਾਦਮੀ ਪੁਰਸਕਾਰ ਮਿਲਿਆ ਸੀ।"}),
  // https://www.sahitya-akademi.gov.in/awards/akademi%20samman_suchi.jsp
  G("PGK-001-GAP-063","literature","Hard",1,
    {"stem": "Which Punjabi author is correctly matched with the work?", "options": ["Manmohan — Maat Lok", "Mitter Sain Meet — Sudhar Ghar", "Jaswinder Singh — Nirvaan", "Mohanjit — Agarbatti"], "explanation": "Mitter Sain Meet wrote Sudhar Ghar. The authors of Maat Lok, Nirvaan and Agarbatti are Jaswinder Singh, Manmohan and Jaswinder respectively."},
    {"stem": "इनमें से लेखक और कृति की कौन-सी जोड़ी सही है?", "options": ["मनमोहन — मात लोक", "मित्तर सैन मीत — सुधार घर", "जसविंदर सिंह — निर्वाण", "मोहनजीत — अगरबत्ती"], "explanation": "‘सुधार घर’ मित्तर सैन मीत का उपन्यास है। ‘मात लोक’ जसविंदर सिंह की, ‘निर्वाण’ मनमोहन की और ‘अगरबत्ती’ जसविंदर की रचना है।"},
    {"stem": "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਲੇਖਕ–ਰਚਨਾ ਜੋੜੀ ਸਹੀ ਹੈ?", "options": ["ਮਨਮੋਹਨ — ਮਾਤ ਲੋਕ", "ਮਿੱਤਰ ਸੈਨ ਮੀਤ — ਸੁਧਾਰ ਘਰ", "ਜਸਵਿੰਦਰ ਸਿੰਘ — ਨਿਰਵਾਣ", "ਮੋਹਨਜੀਤ — ਅਗਰਬੱਤੀ"], "explanation": "‘ਸੁਧਾਰ ਘਰ’ ਮਿੱਤਰ ਸੈਨ ਮੀਤ ਦਾ ਨਾਵਲ ਹੈ। ‘ਮਾਤ ਲੋਕ’ ਜਸਵਿੰਦਰ ਸਿੰਘ ਦੀ, ‘ਨਿਰਵਾਣ’ ਮਨਮੋਹਨ ਦੀ ਅਤੇ ‘ਅਗਰਬੱਤੀ’ ਜਸਵਿੰਦਰ ਦੀ ਰਚਨਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A6%E0%A8%BE%E0%A8%88
  G("PGK-001-GAP-064","birthCustoms","Easy",2,
    {"stem":"In rural Punjab, which term traditionally denoted a midwife?","options":["Jachcha","Nain","Dai","Vicholan"],"explanation":"A dai assisted at childbirth. Jachcha referred to the mother who had just given birth."},
    {"stem":"पंजाब के गाँवों में प्रसव कराने वाली महिला को क्या कहते थे?","options":["जच्चा","नाइन","दाई","बिचौलिन"],"explanation":"प्रसव कराने वाली महिला को दाई और बच्चे को जन्म देने वाली माँ को जच्चा कहते थे।"},
    {"stem":"ਪੰਜਾਬ ਦੇ ਪਿੰਡਾਂ ਵਿੱਚ ਜਣੇਪਾ ਕਰਵਾਉਣ ਵਾਲੀ ਔਰਤ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਸੀ?","options":["ਜੱਚਾ","ਨੈਣ","ਦਾਈ","ਵਿਚੋਲਣ"],"explanation":"ਜਣੇਪਾ ਕਰਵਾਉਣ ਵਾਲੀ ਔਰਤ ਨੂੰ ਦਾਈ ਤੇ ਬੱਚੇ ਨੂੰ ਜਨਮ ਦੇਣ ਵਾਲੀ ਮਾਂ ਨੂੰ ਜੱਚਾ ਕਿਹਾ ਜਾਂਦਾ ਸੀ।"}),
  // https://col.du.ac.in/v1/dirfolder/UG%20PROGRAMMES/B.A.%20Programme/Semester%201/Paper%20IV%20-%20GE/Punjabi%20%20-%20Punjab%20di%20Lokdhara/Unit%20I-IV.pdf#page=115
  G("PGK-001-GAP-065","birthCustoms","Medium",0,
    {"stem":"According to a Punjabi folk belief, whose qualities was a child expected to acquire?","options":["The person who gave the gurhti","The person who named the child","The person who sang the first lullaby","The person who gave the first ceremonial gift"],"explanation":"Parents often chose someone they hoped their child would resemble to give the gurhti."},
    {"stem":"लोकमान्यता के अनुसार बच्चे में किस व्यक्ति के गुण आने की आशा की जाती थी?","options":["घुट्टी देने वाले के","नाम रखने वाले के","पहली लोरी सुनाने वाले के","पहला शगुन देने वाले के"],"explanation":"माता-पिता प्रायः उसी व्यक्ति से घुट्टी दिलवाते थे जिसके गुण वे अपने बच्चे में देखना चाहते थे।"},
    {"stem":"ਲੋਕ ਵਿਸ਼ਵਾਸ ਅਨੁਸਾਰ ਬੱਚੇ ਵਿੱਚ ਕਿਸ ਵਿਅਕਤੀ ਦੇ ਗੁਣ ਆਉਣ ਦੀ ਆਸ ਰੱਖੀ ਜਾਂਦੀ ਸੀ?","options":["ਗੁੜ੍ਹਤੀ ਦੇਣ ਵਾਲੇ ਦੇ","ਨਾਂ ਰੱਖਣ ਵਾਲੇ ਦੇ","ਪਹਿਲੀ ਲੋਰੀ ਦੇਣ ਵਾਲੇ ਦੇ","ਪਹਿਲਾ ਸ਼ਗਨ ਦੇਣ ਵਾਲੇ ਦੇ"],"explanation":"ਮਾਪੇ ਅਕਸਰ ਉਸੇ ਵਿਅਕਤੀ ਤੋਂ ਗੁੜ੍ਹਤੀ ਦਿਵਾਉਂਦੇ ਸਨ ਜਿਸ ਵਰਗਾ ਉਹ ਆਪਣੇ ਬੱਚੇ ਨੂੰ ਬਣਦਾ ਵੇਖਣਾ ਚਾਹੁੰਦੇ ਸਨ।"}),
  // https://apnaorg.com/books/gurmukhi/punjabi-lokdhara-vishav-kosh-vol-5/punjabi-lokdhara-vishav-kosh-vol-5.pdf#page=135
  G("PGK-001-GAP-066","birthCustoms","Easy",3,
    {"stem":"Which ceremony traditionally takes place on the sixth day after a child’s birth in Punjab?","options":["Chhuchhak","Gurhti","Namkaran","Chhatti"],"explanation":"Chhatti marks the sixth day after birth."},
    {"stem":"बच्चे के जन्म के छठे दिन होने वाली रस्म को क्या कहते हैं?","options":["छूछक","घुट्टी","नामकरण","छठी"],"explanation":"छठी का नाम जन्म के छठे दिन पर पड़ा है।"},
    {"stem":"ਬੱਚੇ ਦੇ ਜਨਮ ਤੋਂ ਛੇਵੇਂ ਦਿਨ ਕੀਤੀ ਜਾਣ ਵਾਲੀ ਰਸਮ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਛੂਛਕ","ਗੁੜ੍ਹਤੀ","ਨਾਮਕਰਨ","ਛੱਟੀ"],"explanation":"ਛੱਟੀ ਦੀ ਰਸਮ ਦਾ ਨਾਂ ਜਨਮ ਤੋਂ ਛੇਵੇਂ ਦਿਨ ਨਾਲ ਜੁੜਿਆ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%9B%E0%A9%82%E0%A8%9B%E0%A8%95
  G("PGK-001-GAP-067","birthCustoms","Medium",1,
    {"stem":"In Punjabi tradition, which family gives the chhuchhak?","options":["The child’s paternal family","The child’s maternal family","The paternal aunt’s in-laws","The maternal aunt’s in-laws"],"explanation":"Chhuchhak consists of gifts such as clothes and jewellery sent by the mother’s family after childbirth."},
    {"stem":"पंजाबी रीति के अनुसार छूछक किसकी ओर से दिया जाता है?","options":["बच्चे के ददिहाल की ओर से","बच्चे के ननिहाल की ओर से","बच्चे की बुआ के ससुराल की ओर से","बच्चे की मौसी के ससुराल की ओर से"],"explanation":"बच्चे के जन्म के बाद माँ के मायके से भेजे गए कपड़ों, गहनों और अन्य उपहारों को छूछक कहते हैं।"},
    {"stem":"ਪੰਜਾਬੀ ਰੀਤ ਅਨੁਸਾਰ ਛੂਛਕ ਕੌਣ ਦਿੰਦਾ ਹੈ?","options":["ਬੱਚੇ ਦੇ ਦਾਦਕੇ","ਬੱਚੇ ਦੇ ਨਾਨਕੇ","ਬੱਚੇ ਦੀ ਭੂਆ ਦੇ ਸਹੁਰੇ","ਬੱਚੇ ਦੀ ਮਾਸੀ ਦੇ ਸਹੁਰੇ"],"explanation":"ਬੱਚੇ ਦੇ ਜਨਮ ਮਗਰੋਂ ਜੱਚਾ ਦੇ ਪੇਕਿਆਂ ਵੱਲੋਂ ਭੇਜੇ ਕੱਪੜਿਆਂ, ਗਹਿਣਿਆਂ ਤੇ ਹੋਰ ਤੋਹਫ਼ਿਆਂ ਨੂੰ ਛੂਛਕ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"}),
  // https://ns1.punjabipedia.org/topic.aspx?txt=%E0%A8%B9%E0%A8%B0%E0%A8%BF%E0%A8%86
  G("PGK-001-GAP-068","birthCustoms","Medium",0,
    {"stem":"Where were siris leaves traditionally tied in Punjab to announce the birth of a son?","options":["At the main entrance of the house","On the baby’s cradle","On a tree in the courtyard","On the roof of the house"],"explanation":"In some villages, families tied siris or mango leaves across the entrance with a ceremonial thread. This signalled the birth to passers-by."},
    {"stem":"पंजाब में बेटे के जन्म की सूचना देने के लिए परंपरागत रूप से सिरस के पत्ते कहाँ बाँधे जाते थे?","options":["घर के मुख्य दरवाज़े पर","बच्चे के पालने पर","आँगन के पेड़ पर","घर की छत पर"],"explanation":"कई गाँवों में सिरस या आम के पत्ते मौली से मुख्य दरवाज़े पर बाँधते थे। इससे राहगीरों को बेटे के जन्म का पता चल जाता था।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ਮੁੰਡੇ ਦੇ ਜਨਮ ਦੀ ਖ਼ਬਰ ਦੇਣ ਲਈ ਸ਼ਰੀਂਹ ਦੇ ਪੱਤੇ ਰਵਾਇਤੀ ਤੌਰ ’ਤੇ ਕਿੱਥੇ ਬੰਨ੍ਹੇ ਜਾਂਦੇ ਸਨ?","options":["ਘਰ ਦੇ ਮੁੱਖ ਦਰਵਾਜ਼ੇ ਉੱਤੇ","ਬੱਚੇ ਦੇ ਪੰਘੂੜੇ ਉੱਤੇ","ਵਿਹੜੇ ਵਿਚਲੇ ਰੁੱਖ ਉੱਤੇ","ਘਰ ਦੀ ਛੱਤ ਉੱਤੇ"],"explanation":"ਕਈ ਪਿੰਡਾਂ ਵਿੱਚ ਸ਼ਰੀਂਹ ਜਾਂ ਅੰਬ ਦੇ ਪੱਤੇ ਮੌਲੀ ਨਾਲ ਮੁੱਖ ਦਰਵਾਜ਼ੇ ਉੱਤੇ ਬੰਨ੍ਹਦੇ ਸਨ। ਇਸ ਤਰ੍ਹਾਂ ਰਾਹਗੀਰਾਂ ਨੂੰ ਮੁੰਡੇ ਦੇ ਜਨਮ ਦਾ ਪਤਾ ਲੱਗ ਜਾਂਦਾ ਸੀ।"}),
  // https://col.du.ac.in/v1/dirfolder/UG%20PROGRAMMES/B.A.%20Programme/Semester%201/Paper%20IV%20-%20GE/Punjabi%20%20-%20Punjab%20di%20Lokdhara/Unit%20I-IV.pdf#page=38
  G("PGK-001-GAP-069","birthCustoms","Easy",2,
    {"stem":"Which Punjabi folk song is sung to lull a child to sleep?","options":["Suhag","Ghorhi","Lori","Sitthani"],"explanation":"A lori soothes a child to sleep. Suhag, ghorhi and sitthani are wedding songs."},
    {"stem":"पंजाब में बच्चे को सुलाने के लिए कौन-सा लोकगीत गाया जाता है?","options":["सुहाग","घोड़ी","लोरी","सिठणी"],"explanation":"बच्चे को बहलाने और सुलाने के लिए लोरी गाई जाती है। सुहाग, घोड़ी और सिठणी विवाह के गीत हैं।"},
    {"stem":"ਪੰਜਾਬੀ ਲੋਕ ਗੀਤਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਗੀਤ ਬੱਚੇ ਨੂੰ ਸੁਲਾਉਣ ਲਈ ਗਾਇਆ ਜਾਂਦਾ ਹੈ?","options":["ਸੁਹਾਗ","ਘੋੜੀ","ਲੋਰੀ","ਸਿੱਠਣੀ"],"explanation":"ਬੱਚੇ ਨੂੰ ਵਰਾਉਣ ਤੇ ਸੁਲਾਉਣ ਲਈ ਲੋਰੀ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਸੁਹਾਗ, ਘੋੜੀਆਂ ਤੇ ਸਿੱਠਣੀਆਂ ਵਿਆਹ ਦੇ ਗੀਤ ਹਨ।"}),
  // https://sgpc.net/wp-content/uploads/2025/06/Sikh-Rehat-Maryada-English-n.pdf#page=40
  G("PGK-001-GAP-070","birthCustoms","Medium",1,
    {"stem":"Under the Sikh Rehat Maryada, what determines the first letter of a child’s name?","options":["The first letter of the mother’s name","The opening letter of the hymn read as the Hukam","The first letter of the father’s name","The first letter of the weekday of birth"],"explanation":"The granthi takes the Hukam from Sri Guru Granth Sahib and suggests a name beginning with the first letter of that hymn."},
    {"stem":"सिख रहित मर्यादा के अनुसार बच्चे के नाम का पहला अक्षर कैसे चुना जाता है?","options":["माँ के नाम का पहला अक्षर लेकर","हुकमनामे के शबद का पहला अक्षर लेकर","पिता के नाम का पहला अक्षर लेकर","जन्म के वार का पहला अक्षर लेकर"],"explanation":"श्री गुरु ग्रंथ साहिब जी से हुकम लिया जाता है। ग्रंथी उस शबद के पहले अक्षर से बच्चे का नाम सुझाते हैं।"},
    {"stem":"ਸਿੱਖ ਰਹਿਤ ਮਰਯਾਦਾ ਅਨੁਸਾਰ ਬੱਚੇ ਦੇ ਨਾਂ ਦਾ ਪਹਿਲਾ ਅੱਖਰ ਕਿਵੇਂ ਚੁਣਿਆ ਜਾਂਦਾ ਹੈ?","options":["ਮਾਂ ਦੇ ਨਾਂ ਦਾ ਪਹਿਲਾ ਅੱਖਰ ਲੈ ਕੇ","ਹੁਕਮਨਾਮੇ ਦੇ ਸ਼ਬਦ ਦਾ ਪਹਿਲਾ ਅੱਖਰ ਲੈ ਕੇ","ਪਿਤਾ ਦੇ ਨਾਂ ਦਾ ਪਹਿਲਾ ਅੱਖਰ ਲੈ ਕੇ","ਜਨਮ ਵਾਲੇ ਵਾਰ ਦਾ ਪਹਿਲਾ ਅੱਖਰ ਲੈ ਕੇ"],"explanation":"ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਤੋਂ ਹੁਕਮ ਲਿਆ ਜਾਂਦਾ ਹੈ। ਗ੍ਰੰਥੀ ਸਿੰਘ ਉਸ ਸ਼ਬਦ ਦੇ ਪਹਿਲੇ ਅੱਖਰ ਤੋਂ ਬੱਚੇ ਦਾ ਨਾਂ ਸੁਝਾਉਂਦਾ ਹੈ।"}),
  // https://sgpc.net/wp-content/uploads/2025/06/Sikh-Rehat-Maryada-English-n.pdf#page=40
  G("PGK-001-GAP-071","birthCustoms","Hard",3,
    {"stem":"Under the Sikh Rehat Maryada, which sequence follows the announcement of a child’s name to the congregation?","options":["Ardas, Anand Sahib, distribution of karah prashad","Anand Sahib, distribution of karah prashad, Ardas","Ardas, distribution of karah prashad, Anand Sahib","Anand Sahib, Ardas, distribution of karah prashad"],"explanation":"Six stanzas of Anand Sahib are recited after the announcement. Ardas follows, and karah prashad is then distributed."},
    {"stem":"सिख रहित मर्यादा के अनुसार संगत में बच्चे का नाम सुनाने के बाद कौन-सा क्रम सही है?","options":["अरदास, आनंद साहिब का पाठ, कड़ाह प्रसाद का वितरण","आनंद साहिब का पाठ, कड़ाह प्रसाद का वितरण, अरदास","अरदास, कड़ाह प्रसाद का वितरण, आनंद साहिब का पाठ","आनंद साहिब का पाठ, अरदास, कड़ाह प्रसाद का वितरण"],"explanation":"नाम सुनाने के बाद आनंद साहिब की छह पौड़ियों का पाठ होता है। फिर अरदास करके कड़ाह प्रसाद बाँटा जाता है।"},
    {"stem":"ਸਿੱਖ ਰਹਿਤ ਮਰਯਾਦਾ ਅਨੁਸਾਰ ਬੱਚੇ ਦਾ ਨਾਂ ਸੰਗਤ ਵਿੱਚ ਸੁਣਾਉਣ ਮਗਰੋਂ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕ੍ਰਮ ਸਹੀ ਹੈ?","options":["ਅਰਦਾਸ, ਅਨੰਦ ਸਾਹਿਬ ਦਾ ਪਾਠ, ਕੜਾਹ ਪ੍ਰਸ਼ਾਦ ਦੀ ਵੰਡ","ਅਨੰਦ ਸਾਹਿਬ ਦਾ ਪਾਠ, ਕੜਾਹ ਪ੍ਰਸ਼ਾਦ ਦੀ ਵੰਡ, ਅਰਦਾਸ","ਅਰਦਾਸ, ਕੜਾਹ ਪ੍ਰਸ਼ਾਦ ਦੀ ਵੰਡ, ਅਨੰਦ ਸਾਹਿਬ ਦਾ ਪਾਠ","ਅਨੰਦ ਸਾਹਿਬ ਦਾ ਪਾਠ, ਅਰਦਾਸ, ਕੜਾਹ ਪ੍ਰਸ਼ਾਦ ਦੀ ਵੰਡ"],"explanation":"ਨਾਂ ਸੁਣਾਉਣ ਮਗਰੋਂ ਅਨੰਦ ਸਾਹਿਬ ਦੀਆਂ ਛੇ ਪਉੜੀਆਂ ਦਾ ਪਾਠ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਫਿਰ ਅਰਦਾਸ ਕਰ ਕੇ ਕੜਾਹ ਪ੍ਰਸ਼ਾਦ ਵਰਤਾਇਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B5%E0%A8%BF%E0%A8%86%E0%A8%B9
  G("PGK-001-GAP-072","weddingCustoms","Medium",3,
    {"stem":"Where thaka and kurmai were separate ceremonies, which sequence was customary?","options":["Kurmai, thaka, vatna","Thaka, vatna, kurmai","Vatna, kurmai, thaka","Thaka, kurmai, vatna"],"explanation":"Thaka marked the initial agreement between families. The formal engagement followed, and vatna was applied shortly before the wedding."},
    {"stem":"जहाँ ठाका और कुड़माई अलग-अलग होते थे, वहाँ विवाह की रस्मों का सामान्य क्रम क्या था?","options":["कुड़माई, ठाका, उबटन","ठाका, उबटन, कुड़माई","उबटन, कुड़माई, ठाका","ठाका, कुड़माई, उबटन"],"explanation":"ठाके से रिश्ते की बात पक्की होती थी। इसके बाद सगाई होती थी और विवाह से कुछ दिन पहले उबटन लगाया जाता था।"},
    {"stem":"ਪੰਜਾਬੀ ਵਿਆਹ ਦੀਆਂ ਹੇਠ ਲਿਖੀਆਂ ਰਸਮਾਂ ਦਾ ਰਵਾਇਤੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?","options":["ਕੁੜਮਾਈ, ਠਾਕਾ, ਵਟਣਾ","ਠਾਕਾ, ਵਟਣਾ, ਕੁੜਮਾਈ","ਵਟਣਾ, ਕੁੜਮਾਈ, ਠਾਕਾ","ਠਾਕਾ, ਕੁੜਮਾਈ, ਵਟਣਾ"],"explanation":"ਠਾਕੇ ਨਾਲ ਰਿਸ਼ਤੇ ਦਾ ਮੁੱਢ ਬੱਝਦਾ ਸੀ। ਇਸ ਮਗਰੋਂ ਕੁੜਮਾਈ ਹੁੰਦੀ ਸੀ ਤੇ ਵਿਆਹ ਤੋਂ ਕੁਝ ਦਿਨ ਪਹਿਲਾਂ ਵਟਣਾ ਮਲਿਆ ਜਾਂਦਾ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A8%BE%E0%A8%B9%E0%A9%87-%E0%A8%9A%E0%A8%BF%E0%A9%B1%E0%A8%A0%E0%A9%80
  G("PGK-001-GAP-073","weddingCustoms","Medium",1,
    {"stem":"What was the purpose of the sahe di chitthi?","options":["To invite guests to the engagement","To confirm the wedding date","To give the size of the wedding party","To fix the date of the muklawa"],"explanation":"The bride’s family sent this letter to the groom’s family to confirm the date and time of the wedding."},
    {"stem":"साहे की चिट्ठी किसलिए भेजी जाती थी?","options":["सगाई का निमंत्रण देने के लिए","विवाह की तिथि पक्की करने के लिए","बारातियों की संख्या बताने के लिए","गौने का दिन तय करने के लिए"],"explanation":"लड़की वाले विवाह का दिन और समय पक्का करने के लिए लड़के वालों को साहे की चिट्ठी भेजते थे।"},
    {"stem":"ਸਾਹੇ ਦੀ ਚਿੱਠੀ ਕਿਸ ਲਈ ਭੇਜੀ ਜਾਂਦੀ ਸੀ?","options":["ਕੁੜਮਾਈ ਦਾ ਸੱਦਾ ਦੇਣ ਲਈ","ਵਿਆਹ ਦੀ ਤਾਰੀਖ਼ ਪੱਕੀ ਕਰਨ ਲਈ","ਬਰਾਤੀਆਂ ਦੀ ਗਿਣਤੀ ਦੱਸਣ ਲਈ","ਮੁਕਲਾਵੇ ਦਾ ਦਿਨ ਰੱਖਣ ਲਈ"],"explanation":"ਕੁੜੀ ਵਾਲੇ ਵਿਆਹ ਦਾ ਦਿਨ ਤੇ ਸਮਾਂ ਪੱਕਾ ਕਰਨ ਲਈ ਮੁੰਡੇ ਵਾਲਿਆਂ ਨੂੰ ਸਾਹੇ ਦੀ ਚਿੱਠੀ ਭੇਜਦੇ ਸਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B5%E0%A8%BF%E0%A8%86%E0%A8%B9
  G("PGK-001-GAP-074","weddingCustoms","Hard",2,
    {"stem":"In an older Punjabi custom, what did a mother take to her parents’ home to announce her child’s wedding date?","options":["Mathris","Pinnis","Gulgule","Batashas"],"explanation":"Once the wedding cooking began, the mother took gulgule to her parents. Her family then prepared the wedding gifts known as nanki chhakk."},
    {"stem":"पुरानी पंजाबी रीति के अनुसार माँ अपने बेटे या बेटी के विवाह की तारीख बताने मायके क्या ले जाती थी?","options":["मठरियाँ","पिन्नियाँ","गुलगुले","बताशे"],"explanation":"विवाह की कड़ाही चढ़ने के बाद माँ गुलगुले लेकर मायके जाती थी। फिर ननिहाल वाले नानकी छक्क की तैयारी करते थे।"},
    {"stem":"ਪੁਰਾਣੇ ਰਿਵਾਜ ਅਨੁਸਾਰ ਮਾਂ ਆਪਣੀ ਧੀ ਜਾਂ ਪੁੱਤ ਦੇ ਵਿਆਹ ਦਾ ਦਿਨ ਦੱਸਣ ਲਈ ਪੇਕੇ ਕੀ ਲੈ ਕੇ ਜਾਂਦੀ ਸੀ?","options":["ਮੱਠੀਆਂ","ਪਿੰਨੀਆਂ","ਗੁਲਗੁਲੇ","ਪਤਾਸੇ"],"explanation":"ਵਿਆਹ ਲਈ ਕੜਾਹੀ ਧਰਨ ਮਗਰੋਂ ਮਾਂ ਗੁਲਗੁਲੇ ਲੈ ਕੇ ਪੇਕੇ ਜਾਂਦੀ ਸੀ। ਫਿਰ ਨਾਨਕੇ ਨਾਨਕੀ ਛੱਕ ਦੀ ਤਿਆਰੀ ਕਰਦੇ ਸਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AE%E0%A8%BE%E0%A8%88%E0%A8%82%E0%A8%8F+%E0%A8%AA%E0%A8%BE%E0%A8%89%E0%A8%A3%E0%A8%BE
  G("PGK-001-GAP-075","weddingCustoms","Easy",0,
    {"stem":"What is rubbed on the bride or groom during the maiyan ceremony?","options":["Vatna","Henna","Vermilion","Kohl"],"explanation":"Vatna is a ceremonial paste applied before the bride or groom bathes."},
    {"stem":"माइयाँ की रस्म में दूल्हे या दुल्हन के शरीर पर क्या मला जाता है?","options":["उबटन","मेहंदी","सिंदूर","काजल"],"explanation":"माइयाँ की रस्म में स्नान से पहले दूल्हे या दुल्हन को उबटन लगाया जाता है।"},
    {"stem":"ਮਾਈਆਂ ਪਾਉਣ ਵੇਲੇ ਲਾੜੇ ਜਾਂ ਲਾੜੀ ਨੂੰ ਕੀ ਮਲਿਆ ਜਾਂਦਾ ਹੈ?","options":["ਵਟਣਾ","ਮਹਿੰਦੀ","ਸੰਦੂਰ","ਕਾਜਲ"],"explanation":"ਮਾਈਆਂ ਦੀ ਰਸਮ ਵੇਲੇ ਲਾੜੇ ਜਾਂ ਲਾੜੀ ਨੂੰ ਨਹਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਵਟਣਾ ਮਲਿਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%97%E0%A8%BE%E0%A8%A8%E0%A8%BE
  G("PGK-001-GAP-076","weddingCustoms","Medium",2,
    {"stem":"What is the Punjabi term for the ceremonial thread tied around the bride’s or groom’s wrist?","options":["Kalira","Sehra","Gana","Taragi"],"explanation":"A gana is a thread of mauli tied around the wrist as a sign of good fortune."},
    {"stem":"विवाह में दूल्हे या दुल्हन की कलाई पर शगुन के तौर पर बाँधी गई मौली को पंजाबी में क्या कहते हैं?","options":["कलीरा","सेहरा","गाना","तड़ागी"],"explanation":"पंजाबी में गाना उस मौली को कहते हैं जो विवाह की रस्मों में कलाई पर बाँधी जाती है।"},
    {"stem":"ਵਿਆਹ ਵੇਲੇ ਲਾੜੇ ਜਾਂ ਲਾੜੀ ਦੇ ਗੁੱਟ ’ਤੇ ਸ਼ਗਨ ਵਜੋਂ ਬੰਨ੍ਹੀ ਮੌਲੀ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਕਲੀਰਾ","ਸਿਹਰਾ","ਗਾਨਾ","ਤੜਾਗੀ"],"explanation":"ਗਾਨਾ ਮੌਲੀ ਦਾ ਧਾਗਾ ਹੁੰਦਾ ਹੈ ਜੋ ਸ਼ਗਨ ਵਜੋਂ ਗੁੱਟ ’ਤੇ ਬੰਨ੍ਹਿਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%9A%E0%A9%B0%E0%A8%A6%E0%A9%8B%E0%A8%86
  G("PGK-001-GAP-077","weddingCustoms","Medium",3,
    {"stem":"What is the canopy of red cloth or phulkari held over the bride or groom during maiyan called?","options":["Ghund","Palla","Sehra","Chandoa"],"explanation":"Chandoa refers to the cloth held overhead as a canopy. A red sheet or a phulkari was traditionally used."},
    {"stem":"माइयाँ में दूल्हे या दुल्हन के सिर के ऊपर तानी गई लाल चादर या फुलकारी को क्या कहते हैं?","options":["घूँघट","पल्ला","सेहरा","चंदोआ"],"explanation":"सिर के ऊपर छतरी की तरह ताने गए कपड़े को चंदोआ कहते हैं। इसके लिए लाल चादर या फुलकारी का प्रयोग होता था।"},
    {"stem":"ਮਾਈਆਂ ਵੇਲੇ ਲਾੜੇ ਜਾਂ ਲਾੜੀ ਦੇ ਸਿਰ ਉੱਤੇ ਤਾਣੀ ਸੂਹੀ ਚਾਦਰ ਜਾਂ ਫੁਲਕਾਰੀ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਘੁੰਡ","ਪੱਲਾ","ਸਿਹਰਾ","ਚੰਦੋਆ"],"explanation":"ਸਿਰ ਉੱਤੇ ਛਾਂ ਵਾਂਗ ਤਾਣੇ ਕੱਪੜੇ ਨੂੰ ਚੰਦੋਆ ਕਹਿੰਦੇ ਹਨ। ਇਸ ਲਈ ਸੂਹੀ ਚਾਦਰ ਜਾਂ ਫੁਲਕਾਰੀ ਵਰਤੀ ਜਾਂਦੀ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B5%E0%A8%BF%E0%A8%86%E0%A8%B9
  G("PGK-001-GAP-078","weddingCustoms","Easy",1,
    {"stem":"What are the wedding gifts brought by the maternal family called?","options":["Vari","Nanki chhakk","Chhuchhak","Vaag pharai"],"explanation":"Nanki chhakk includes clothes and other wedding gifts brought by maternal relatives. Chhuchhak marks a birth."},
    {"stem":"विवाह में ननिहाल की ओर से लाए गए उपहारों को क्या कहते हैं?","options":["वरी","नानकी छक्क","छूछक","वाग फड़ाई"],"explanation":"ननिहाल वाले विवाह में जो कपड़े और दूसरे उपहार लाते हैं, उन्हें नानकी छक्क कहते हैं। छूछक बच्चे के जन्म से जुड़ा है।"},
    {"stem":"ਵਿਆਹ ਵੇਲੇ ਨਾਨਕਿਆਂ ਵੱਲੋਂ ਲਿਆਂਦੇ ਤੋਹਫ਼ਿਆਂ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਵਰੀ","ਨਾਨਕੀ ਛੱਕ","ਛੂਛਕ","ਵਾਗ ਫੜਾਈ"],"explanation":"ਵਿਆਹ ਵਿੱਚ ਨਾਨਕਿਆਂ ਵੱਲੋਂ ਲਿਆਂਦੇ ਕੱਪੜੇ ਤੇ ਹੋਰ ਤੋਹਫ਼ੇ ਨਾਨਕੀ ਛੱਕ ਅਖਵਾਉਂਦੇ ਹਨ। ਛੂਛਕ ਬੱਚੇ ਦੇ ਜਨਮ ਨਾਲ ਸਬੰਧਤ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%9A%E0%A9%8B%E0%A8%AA
  G("PGK-001-GAP-079","weddingCustoms","Hard",0,
    {"stem":"Which type of phulkari did the bride’s maternal family traditionally bring in the nanki chhakk?","options":["Chope","Sainchi","Til Patra","Neelak"],"explanation":"A chope is larger than an ordinary phulkari. It formed part of the maternal family’s gifts to the bride."},
    {"stem":"नानकी छक्क में वधू के लिए परंपरागत रूप से कौन-सी फुलकारी लाई जाती थी?","options":["चोप","सैंची","तिल पत्तरा","नीलक"],"explanation":"चोप सामान्य फुलकारी से बड़ी होती है। विवाह में ननिहाल वाले वधू के लिए चोप लाते थे।"},
    {"stem":"ਨਾਨਕੀ ਛੱਕ ਵਿੱਚ ਕੁੜੀ ਲਈ ਰਵਾਇਤੀ ਤੌਰ ’ਤੇ ਕਿਹੜੀ ਫੁਲਕਾਰੀ ਲਿਆਂਦੀ ਜਾਂਦੀ ਸੀ?","options":["ਚੋਪ","ਸੈਂਚੀ","ਤਿਲ ਪੱਤਰਾ","ਨੀਲਕ"],"explanation":"ਚੋਪ ਆਮ ਫੁਲਕਾਰੀ ਨਾਲੋਂ ਵੱਡੀ ਹੁੰਦੀ ਹੈ। ਵਿਆਹ ਵੇਲੇ ਨਾਨਕੇ ਕੁੜੀ ਲਈ ਚੋਪ ਲਿਆਉਂਦੇ ਸਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%9C%E0%A8%BE%E0%A8%97%E0%A9%8B
  G("PGK-001-GAP-080","weddingCustoms","Easy",1,
    {"stem":"Before a Punjabi wedding, women go through the streets at night carrying a pitcher topped with lit lamps. Which custom is this?","options":["Gharoli","Jaggo","Pani varna","Maiyan"],"explanation":"During jaggo, one woman balances the lighted pitcher on her head while the others sing boliyan."},
    {"stem":"विवाह से पहले रात को महिलाएँ जलते दीयों वाली गागर सिर पर रखकर गलियों में घूमती हैं। इस रस्म को क्या कहते हैं?","options":["घड़ोली भरना","जागो निकालना","पानी वारना","माइयाँ करना"],"explanation":"जागो में एक महिला जलते दीयों वाली गागर सिर पर उठाती है और बाकी महिलाएँ बोलियाँ गाती हैं।"},
    {"stem":"ਵਿਆਹ ਤੋਂ ਪਹਿਲਾਂ ਰਾਤ ਨੂੰ ਔਰਤਾਂ ਸਿਰ ’ਤੇ ਦੀਵਿਆਂ ਵਾਲੀ ਗਾਗਰ ਚੁੱਕ ਕੇ ਗਲੀਆਂ ਵਿੱਚ ਫਿਰਦੀਆਂ ਹਨ। ਇਸ ਰਸਮ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਘੜੋਲੀ ਭਰਨੀ","ਜਾਗੋ ਕੱਢਣੀ","ਪਾਣੀ ਵਾਰਨਾ","ਮਾਈਆਂ ਪਾਉਣਾ"],"explanation":"ਜਾਗੋ ਕੱਢਣ ਵੇਲੇ ਇੱਕ ਔਰਤ ਸਿਰ ਉੱਤੇ ਜਗਦੇ ਦੀਵਿਆਂ ਵਾਲੀ ਗਾਗਰ ਚੁੱਕਦੀ ਹੈ ਤੇ ਬਾਕੀ ਔਰਤਾਂ ਬੋਲੀਆਂ ਪਾਉਂਦੀਆਂ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%97%E0%A8%BF%E0%A9%B1%E0%A8%A7%E0%A8%BE
  G("PGK-001-GAP-081","weddingCustoms","Hard",3,
    {"stem":"In wedding giddha, whom did the dancers traditionally challenge by beating a winnowing basket?","options":["The wedding procession","The groom’s attendant","The two fathers-in-law","The visiting maternal relatives"],"explanation":"Beating the basket invited the women from the maternal family to compete in giddha."},
    {"stem":"विवाह के गिद्धे में सूप पीटकर परंपरागत रूप से किसे नाचने की चुनौती दी जाती थी?","options":["बारात को","दूल्हे के सरबाले को","दोनों समधियों को","ननिहाल से आई टोली को"],"explanation":"सूप पीटकर ननिहाल से आई महिलाओं को गिद्धे में मुकाबले के लिए बुलाया जाता था।"},
    {"stem":"ਵਿਆਹ ਦੇ ਗਿੱਧੇ ਵਿੱਚ ਛੱਜ ਕੁੱਟ ਕੇ ਰਵਾਇਤੀ ਤੌਰ ’ਤੇ ਕਿਸ ਨੂੰ ਗਿੱਧਾ ਪਾਉਣ ਦੀ ਵੰਗਾਰ ਪਾਈ ਜਾਂਦੀ ਸੀ?","options":["ਬਰਾਤ ਨੂੰ","ਲਾੜੇ ਦੇ ਸਰਬਾਲੇ ਨੂੰ","ਦੋਹਾਂ ਕੁੜਮਾਂ ਨੂੰ","ਨਾਨਕਾ ਮੇਲ ਨੂੰ"],"explanation":"ਛੱਜ ਕੁੱਟ ਕੇ ਨਾਨਕਿਆਂ ਵੱਲੋਂ ਆਈਆਂ ਮੇਲਣਾਂ ਨੂੰ ਗਿੱਧੇ ਵਿੱਚ ਮੁਕਾਬਲਾ ਕਰਨ ਦਾ ਸੱਦਾ ਦਿੱਤਾ ਜਾਂਦਾ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A9%81%E0%A8%B9%E0%A8%BE%E0%A8%97
  G("PGK-001-GAP-082","weddingCustoms","Medium",0,
    {"stem":"Which songs of celebration are traditionally sung at the bride’s and groom’s homes, respectively?","options":["Suhag and ghorhian","Ghorhian and suhag","Sitthnian and ghorhian","Suhag and sitthnian"],"explanation":"Suhag songs are sung at the bride’s home. Ghorhian express good wishes for the groom at his home."},
    {"stem":"दुल्हन के मायके और दूल्हे के घर गाए जाने वाले शगुन के गीतों को क्रमशः क्या कहते हैं?","options":["सुहाग और घोड़ियाँ","घोड़ियाँ और सुहाग","सिठणियाँ और घोड़ियाँ","सुहाग और सिठणियाँ"],"explanation":"दुल्हन के मायके में सुहाग गाए जाते हैं। दूल्हे के घर उसके सुखी भविष्य की कामना करते हुए घोड़ियाँ गाई जाती हैं।"},
    {"stem":"ਲਾੜੀ ਦੇ ਪੇਕੇ ਘਰ ਤੇ ਲਾੜੇ ਦੇ ਘਰ ਗਾਏ ਜਾਂਦੇ ਸ਼ਗਨਾਂ ਦੇ ਗੀਤਾਂ ਨੂੰ ਕ੍ਰਮਵਾਰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਸੁਹਾਗ ਤੇ ਘੋੜੀਆਂ","ਘੋੜੀਆਂ ਤੇ ਸੁਹਾਗ","ਸਿੱਠਣੀਆਂ ਤੇ ਘੋੜੀਆਂ","ਸੁਹਾਗ ਤੇ ਸਿੱਠਣੀਆਂ"],"explanation":"ਕੁੜੀ ਦੇ ਪੇਕੇ ਘਰ ਸੁਹਾਗ ਗਾਏ ਜਾਂਦੇ ਹਨ। ਮੁੰਡੇ ਦੇ ਘਰ ਉਸ ਦੀਆਂ ਖ਼ੁਸ਼ੀਆਂ ਤੇ ਚੰਗੇ ਭਵਿੱਖ ਦੀ ਕਾਮਨਾ ਕਰਦਿਆਂ ਘੋੜੀਆਂ ਗਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A8%BF%E0%A9%B1%E0%A8%A0%E0%A8%A3%E0%A9%80
  G("PGK-001-GAP-083","weddingCustoms","Easy",2,
    {"stem":"Which Punjabi folk songs are sung to tease the visiting wedding party?","options":["Suhag","Ghorhian","Sitthnian","Lorian"],"explanation":"Sitthnian use humour and satire to poke fun at wedding guests and relatives."},
    {"stem":"विवाह में बारातियों से हँसी-मज़ाक करने के लिए कौन-से पंजाबी लोकगीत गाए जाते हैं?","options":["सुहाग","घोड़ियाँ","सिठणियाँ","लोरियाँ"],"explanation":"सिठणियों में हास्य और व्यंग्य के ज़रिए बारातियों या दूसरे रिश्तेदारों की चुटकी ली जाती है।"},
    {"stem":"ਵਿਆਹ ਵੇਲੇ ਬਰਾਤੀਆਂ ਨੂੰ ਟਿੱਚਰਾਂ ਕਰਨ ਲਈ ਕਿਹੜੇ ਲੋਕ ਗੀਤ ਗਾਏ ਜਾਂਦੇ ਹਨ?","options":["ਸੁਹਾਗ","ਘੋੜੀਆਂ","ਸਿੱਠਣੀਆਂ","ਲੋਰੀਆਂ"],"explanation":"ਸਿੱਠਣੀਆਂ ਵਿੱਚ ਹਾਸੇ ਤੇ ਵਿਅੰਗ ਰਾਹੀਂ ਬਰਾਤੀਆਂ ਜਾਂ ਹੋਰ ਰਿਸ਼ਤੇਦਾਰਾਂ ਨਾਲ ਠਿੱਠੋਲੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A8%B0%E0%A8%AC%E0%A8%BE%E0%A8%B2%E0%A8%BE
  G("PGK-001-GAP-084","weddingCustoms","Easy",3,
    {"stem":"Which term denotes the groom’s personal companion during the wedding rites?","options":["Vichola","Kurm","Janeti","Sarbala"],"explanation":"The sarbala stays with the groom during the ceremonies. Janeti is a general term for a member of the wedding party."},
    {"stem":"विवाह की रस्मों के दौरान दूल्हे के साथ रहने वाले साथी को क्या कहते हैं?","options":["बिचौलिया","समधी","बाराती","सरबाला"],"explanation":"सरबाला विवाह की रस्मों में दूल्हे के साथ रहता है। बाराती शब्द बारात में शामिल किसी भी व्यक्ति के लिए इस्तेमाल होता है।"},
    {"stem":"ਵਿਆਹ ਦੀਆਂ ਰਸਮਾਂ ਵੇਲੇ ਲਾੜੇ ਦੇ ਨਾਲ ਰਹਿਣ ਵਾਲੇ ਸਾਥੀ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਵਿਚੋਲਾ","ਕੁੜਮ","ਜਨੇਤੀ","ਸਰਬਾਲਾ"],"explanation":"ਸਰਬਾਲਾ ਸ਼ਗਨਾਂ ਤੇ ਵਿਆਹ ਦੀਆਂ ਰਸਮਾਂ ਸਮੇਂ ਲਾੜੇ ਦਾ ਸਾਥ ਦਿੰਦਾ ਹੈ। ਜਨੇਤੀ ਬਰਾਤ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸੇ ਵੀ ਵਿਅਕਤੀ ਨੂੰ ਕਿਹਾ ਜਾ ਸਕਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%85%E0%A8%A8%E0%A9%B0%E0%A8%A6+%E0%A8%95%E0%A8%BE%E0%A8%B0%E0%A8%9C
  G("PGK-001-GAP-085","weddingCustoms","Medium",2,
    {"stem":"Which pairing correctly describes the traditional roles of the groom’s brother’s wife and his sister at the ghurchari?","options":["Brother’s wife — hold the reins, sister — apply kohl","Brother’s wife — apply kohl, sister — fit the bridal bangles","Brother’s wife — apply kohl, sister — hold the reins","Brother’s wife — fit the bridal bangles, sister — hold the reins"],"explanation":"The groom’s brother’s wife applied kohl to his eyes. His sister held the mare’s reins and received a gift from him."},
    {"stem":"घुड़चढ़ी के समय दूल्हे की भाभी और बहन की पारंपरिक रस्मों का सही मेल कौन-सा है?","options":["भाभी — लगाम पकड़ना, बहन — सुरमा लगाना","भाभी — सुरमा लगाना, बहन — चूड़ा पहनाना","भाभी — सुरमा लगाना, बहन — लगाम पकड़ना","भाभी — चूड़ा पहनाना, बहन — लगाम पकड़ना"],"explanation":"भाभी दूल्हे की आँखों में सुरमा लगाती थी। बहन घोड़ी की लगाम पकड़कर भाई से शगुन लेती थी।"},
    {"stem":"ਘੋੜੀ ਚੜ੍ਹਨ ਵੇਲੇ ਲਾੜੇ ਦੀ ਭਰਜਾਈ ਤੇ ਭੈਣ ਦੀਆਂ ਰਵਾਇਤੀ ਰਸਮਾਂ ਦਾ ਸਹੀ ਜੋੜਾ ਕਿਹੜਾ ਹੈ?","options":["ਭਰਜਾਈ — ਵਾਗ ਫੜਨਾ, ਭੈਣ — ਸੁਰਮਾ ਪਾਉਣਾ","ਭਰਜਾਈ — ਸੁਰਮਾ ਪਾਉਣਾ, ਭੈਣ — ਚੂੜਾ ਪਾਉਣਾ","ਭਰਜਾਈ — ਸੁਰਮਾ ਪਾਉਣਾ, ਭੈਣ — ਵਾਗ ਫੜਨਾ","ਭਰਜਾਈ — ਚੂੜਾ ਪਾਉਣਾ, ਭੈਣ — ਵਾਗ ਫੜਨਾ"],"explanation":"ਭਰਜਾਈ ਲਾੜੇ ਦੀਆਂ ਅੱਖਾਂ ਵਿੱਚ ਸੁਰਮਾ ਪਾਉਂਦੀ ਸੀ। ਭੈਣ ਘੋੜੀ ਦੀ ਵਾਗ ਫੜ ਕੇ ਭਰਾ ਤੋਂ ਸ਼ਗਨ ਲੈਂਦੀ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B5%E0%A8%BF%E0%A8%86%E0%A8%B9
  G("PGK-001-GAP-086","weddingCustoms","Medium",1,
    {"stem":"In what order did these preparations for the groom traditionally take place?","options":["Tie the sehra, apply vatna, mount the mare","Apply vatna, tie the sehra, mount the mare","Apply vatna, mount the mare, tie the sehra","Mount the mare, tie the sehra, apply vatna"],"explanation":"After the last application of vatna, the groom bathed and dressed. The sehra was then tied before he mounted the mare."},
    {"stem":"दूल्हे की तैयारी में इन रस्मों का पारंपरिक क्रम क्या था?","options":["सेहरा बाँधना, उबटन लगाना, घोड़ी चढ़ना","उबटन लगाना, सेहरा बाँधना, घोड़ी चढ़ना","उबटन लगाना, घोड़ी चढ़ना, सेहरा बाँधना","घोड़ी चढ़ना, सेहरा बाँधना, उबटन लगाना"],"explanation":"अंतिम बार उबटन लगाने के बाद दूल्हा नहाकर विवाह के कपड़े पहनता था। फिर सेहरा बाँधा जाता था और दूल्हा घोड़ी चढ़ता था।"},
    {"stem":"ਲਾੜੇ ਦੀ ਤਿਆਰੀ ਵੇਲੇ ਇਨ੍ਹਾਂ ਰਸਮਾਂ ਦਾ ਰਵਾਇਤੀ ਕ੍ਰਮ ਕਿਹੜਾ ਸੀ?","options":["ਸਿਹਰਾ ਬੰਨ੍ਹਣਾ, ਵਟਣਾ ਮਲਣਾ, ਘੋੜੀ ਚੜ੍ਹਨਾ","ਵਟਣਾ ਮਲਣਾ, ਸਿਹਰਾ ਬੰਨ੍ਹਣਾ, ਘੋੜੀ ਚੜ੍ਹਨਾ","ਵਟਣਾ ਮਲਣਾ, ਘੋੜੀ ਚੜ੍ਹਨਾ, ਸਿਹਰਾ ਬੰਨ੍ਹਣਾ","ਘੋੜੀ ਚੜ੍ਹਨਾ, ਸਿਹਰਾ ਬੰਨ੍ਹਣਾ, ਵਟਣਾ ਮਲਣਾ"],"explanation":"ਆਖ਼ਰੀ ਵਟਣਾ ਮਲਣ ਮਗਰੋਂ ਲਾੜਾ ਨਹਾ ਕੇ ਵਿਆਹ ਵਾਲੇ ਕੱਪੜੇ ਪਾਉਂਦਾ ਸੀ। ਫਿਰ ਸਿਹਰਾ ਬੰਨ੍ਹਿਆ ਜਾਂਦਾ ਸੀ ਤੇ ਲਾੜਾ ਘੋੜੀ ਚੜ੍ਹਦਾ ਸੀ।"}),
  // https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%9C%E0%A9%B0%E0%A8%9E
  G("PGK-001-GAP-087","weddingCustoms","Easy",0,
    {"stem":"At a Punjabi wedding, who makes up the janj?","options":["The party accompanying the groom","The bride’s friends","The visiting maternal relatives","The fathers greeting each other at the milni"],"explanation":"Janj, also called barat, is the group of relatives and friends who accompany the groom."},
    {"stem":"पंजाबी विवाह में ‘जंज’ शब्द किसके लिए प्रयोग होता है?","options":["दूल्हे के साथ जाने वाले बारातियों के लिए","दुल्हन की सहेलियों के लिए","ननिहाल से आए रिश्तेदारों के लिए","मिलनी में शामिल समधियों के लिए"],"explanation":"दूल्हे के साथ जाने वाले रिश्तेदारों और मित्रों के समूह को जंज या बारात कहते हैं।"},
    {"stem":"ਵਿਆਹ ਦੇ ਸੰਦਰਭ ਵਿੱਚ ‘ਜੰਞ’ ਸ਼ਬਦ ਕਿਸ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?","options":["ਲਾੜੇ ਨਾਲ ਜਾਣ ਵਾਲੇ ਬਰਾਤੀਆਂ ਲਈ","ਲਾੜੀ ਦੀਆਂ ਸਹੇਲੀਆਂ ਲਈ","ਨਾਨਕਿਆਂ ਵੱਲੋਂ ਆਏ ਮੇਲ ਲਈ","ਮਿਲਣੀ ਕਰਨ ਵਾਲੇ ਕੁੜਮਾਂ ਲਈ"],"explanation":"ਲਾੜੇ ਨਾਲ ਜਾਣ ਵਾਲੇ ਰਿਸ਼ਤੇਦਾਰਾਂ ਤੇ ਮਿੱਤਰਾਂ ਦੇ ਇਕੱਠ ਨੂੰ ਜੰਞ ਜਾਂ ਬਰਾਤ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B5%E0%A8%BF%E0%A8%86%E0%A8%B9
  G("PGK-001-GAP-088","weddingCustoms","Easy",2,
    {"stem":"Which ceremony marks the formal exchange of greetings between relatives of the two families when the wedding party arrives?","options":["Kurmai","Thaka","Milni","Muklawa"],"explanation":"Milni forms part of the welcome extended to the groom’s party. Relatives from the two families greet one another."},
    {"stem":"बारात के पहुँचने पर दोनों परिवारों के रिश्तेदारों के औपचारिक रूप से गले मिलने की रस्म क्या कहलाती है?","options":["कुड़माई","ठाका","मिलनी","मुकलावा"],"explanation":"बारात के स्वागत के समय दोनों पक्षों के रिश्तेदार एक-दूसरे का अभिवादन करते हैं। इसे मिलनी कहते हैं।"},
    {"stem":"ਬਰਾਤ ਦੇ ਪਹੁੰਚਣ ’ਤੇ ਦੋਹਾਂ ਪਰਿਵਾਰਾਂ ਦੇ ਰਿਸ਼ਤੇਦਾਰਾਂ ਦੇ ਰਸਮੀ ਤੌਰ ’ਤੇ ਗਲ ਮਿਲਣ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਕੁੜਮਾਈ","ਠਾਕਾ","ਮਿਲਣੀ","ਮੁਕਲਾਵਾ"],"explanation":"ਬਰਾਤ ਦੇ ਸੁਆਗਤ ਵੇਲੇ ਦੋਹਾਂ ਧਿਰਾਂ ਦੇ ਰਿਸ਼ਤੇਦਾਰ ਇੱਕ ਦੂਜੇ ਨੂੰ ਮਿਲਦੇ ਹਨ। ਇਸ ਰਸਮ ਨੂੰ ਮਿਲਣੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AA%E0%A9%B1%E0%A8%A4%E0%A8%B2
  G("PGK-001-GAP-089","weddingCustoms","Hard",0,
    {"stem":"At traditional weddings in Malwa, what did pattal bannhna mean?","options":["Playfully stopping the wedding party from eating through song","Making leaf plates for the wedding guests","Tying up parcels of sweets at the farewell","Asking the groom to recite a verse"],"explanation":"Women sang to place a playful ban on eating. A guest from the groom’s party lifted it by replying in verse."},
    {"stem":"मालवा के पारंपरिक विवाहों में ‘पत्तल बाँधने’ का क्या अर्थ था?","options":["गीत गाकर बारातियों को भोजन करने से रोकना","बारातियों के लिए पत्तों की थालियाँ बनाना","विदाई पर मिठाई की पोटलियाँ बाँधना","दूल्हे से छंद सुनाने को कहना"],"explanation":"महिलाएँ गीत गाकर पत्तल बाँधती थीं। फिर कोई बाराती गीत में ही उत्तर देकर पत्तल छुड़ाता था।"},
    {"stem":"ਮਾਲਵੇ ਦੇ ਰਵਾਇਤੀ ਵਿਆਹਾਂ ਵਿੱਚ ‘ਪੱਤਲ ਬੰਨ੍ਹਣ’ ਤੋਂ ਕੀ ਭਾਵ ਸੀ?","options":["ਗੀਤਾਂ ਰਾਹੀਂ ਬਰਾਤੀਆਂ ਨੂੰ ਰੋਟੀ ਖਾਣ ਤੋਂ ਰੋਕਣਾ","ਬਰਾਤੀਆਂ ਲਈ ਪੱਤਿਆਂ ਦੀਆਂ ਥਾਲੀਆਂ ਬਣਾਉਣਾ","ਵਿਦਾਈ ਵੇਲੇ ਮਠਿਆਈ ਦੀਆਂ ਪੋਟਲੀਆਂ ਬੰਨ੍ਹਣਾ","ਲਾੜੇ ਨੂੰ ਛੰਦ ਸੁਣਾਉਣ ਲਈ ਕਹਿਣਾ"],"explanation":"ਔਰਤਾਂ ਗੀਤਾਂ ਰਾਹੀਂ ਪੱਤਲ ਬੰਨ੍ਹਦੀਆਂ ਸਨ। ਫਿਰ ਕੋਈ ਜਨੇਤੀ ਗੀਤ ਵਿੱਚ ਹੀ ਜਵਾਬ ਦੇ ਕੇ ਪੱਤਲ ਛੁਡਾਉਂਦਾ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B5%E0%A8%B0%E0%A9%80
  G("PGK-001-GAP-090","weddingCustoms","Medium",3,
    {"stem":"What are the clothes and jewellery given to the bride by the groom’s family called?","options":["Nanki chhakk","Chhuchhak","Vaag pharai","Vari"],"explanation":"Vari consists of gifts that the groom’s family brings for the bride, including clothes and jewellery."},
    {"stem":"दूल्हे के परिवार की ओर से दुल्हन को दिए गए कपड़े और गहने क्या कहलाते हैं?","options":["नानकी छक्क","छूछक","वाग फड़ाई","वरी"],"explanation":"वरी दूल्हे के घर से दुल्हन के लिए आती है। इसमें कपड़े और गहने शामिल होते हैं।"},
    {"stem":"ਲਾੜੇ ਦੇ ਪਰਿਵਾਰ ਵੱਲੋਂ ਲਾੜੀ ਨੂੰ ਦਿੱਤੇ ਕੱਪੜਿਆਂ ਅਤੇ ਗਹਿਣਿਆਂ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਨਾਨਕੀ ਛੱਕ","ਛੂਛਕ","ਵਾਗ ਫੜਾਈ","ਵਰੀ"],"explanation":"ਵਰੀ ਮੁੰਡੇ ਵਾਲਿਆਂ ਵੱਲੋਂ ਵਹੁਟੀ ਲਈ ਲਿਆਂਦੀ ਜਾਂਦੀ ਹੈ। ਇਸ ਵਿੱਚ ਕੱਪੜੇ ਤੇ ਗਹਿਣੇ ਸ਼ਾਮਲ ਹੁੰਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%96%E0%A9%B1%E0%A8%9F
  G("PGK-001-GAP-091","weddingCustoms","Hard",1,
    {"stem":"What was displayed during the older Punjabi wedding custom of khatt vikhaun?","options":["The trappings of the groom’s mare","Items the bride received from her parents","Garlands brought for the milni","The groom’s outfit from his maternal uncle"],"explanation":"The bride’s family laid out the items they had given their daughter for relatives and wedding guests to see."},
    {"stem":"पुराने पंजाबी विवाहों में ‘खट्ट विखाउण’ की रस्म में क्या दिखाया जाता था?","options":["दूल्हे की घोड़ी का साज","माता-पिता की ओर से बेटी को दी गई वस्तुएँ","मिलनी के लिए लाई गई मालाएँ","मामा की ओर से दूल्हे को दी गई पोशाक"],"explanation":"इस रस्म में माता-पिता की ओर से बेटी को दिया गया सामान रिश्तेदारों और बारातियों के सामने रखा जाता था।"},
    {"stem":"ਪੁਰਾਣੇ ਪੰਜਾਬੀ ਵਿਆਹਾਂ ਵਿੱਚ ‘ਖੱਟ ਵਿਖਾਉਣ’ ਵੇਲੇ ਕਿਹੜੀਆਂ ਵਸਤਾਂ ਵਿਖਾਈਆਂ ਜਾਂਦੀਆਂ ਸਨ?","options":["ਲਾੜੇ ਦੀ ਘੋੜੀ ਦਾ ਸਾਜ਼","ਮਾਪਿਆਂ ਵੱਲੋਂ ਧੀ ਨੂੰ ਦਿੱਤੀਆਂ ਵਸਤਾਂ","ਮਿਲਣੀ ਲਈ ਲਿਆਂਦੇ ਹਾਰ","ਲਾੜੇ ਨੂੰ ਮਾਮੇ ਵੱਲੋਂ ਦਿੱਤੀ ਪੁਸ਼ਾਕ"],"explanation":"ਖੱਟ ਵਿਖਾਉਣ ਦੀ ਰਸਮ ਵੇਲੇ ਮਾਪਿਆਂ ਵੱਲੋਂ ਧੀ ਨੂੰ ਦਿੱਤਾ ਸਾਮਾਨ ਰਿਸ਼ਤੇਦਾਰਾਂ ਤੇ ਬਰਾਤੀਆਂ ਅੱਗੇ ਰੱਖਿਆ ਜਾਂਦਾ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B5%E0%A8%BF%E0%A8%86%E0%A8%B9
  G("PGK-001-GAP-092","weddingCustoms","Medium",0,
    {"stem":"At a Punjabi wedding, whom did the young women traditionally tease by asking for a verse called a chhand?","options":["The groom","The groom’s attendant","The matchmaker","The groom’s maternal uncle"],"explanation":"The young women asked the groom to recite a chhand and exchanged jokes about his reply."},
    {"stem":"पंजाबी विवाह में लड़कियाँ परंपरागत रूप से किसे ‘छंद सुनाओ’ कहकर छेड़ती थीं?","options":["दूल्हे को","सरबाले को","बिचौलिए को","दूल्हे के मामा को"],"explanation":"लड़कियाँ दूल्हे से छंद सुनाने को कहती थीं और उसके उत्तर पर हँसी-मज़ाक करती थीं।"},
    {"stem":"ਵਿਆਹ ਵੇਲੇ ਕੁੜੀਆਂ ‘ਛੰਦ ਸੁਣਾਓ’ ਕਹਿ ਕੇ ਰਵਾਇਤੀ ਤੌਰ ’ਤੇ ਕਿਸ ਨੂੰ ਛੇੜਦੀਆਂ ਸਨ?","options":["ਲਾੜੇ ਨੂੰ","ਸਰਬਾਲੇ ਨੂੰ","ਵਿਚੋਲੇ ਨੂੰ","ਲਾੜੇ ਦੇ ਮਾਮੇ ਨੂੰ"],"explanation":"ਕੁੜੀਆਂ ਲਾੜੇ ਨੂੰ ਛੰਦ ਸੁਣਾਉਣ ਲਈ ਕਹਿੰਦੀਆਂ ਸਨ ਤੇ ਉਸ ਦੇ ਜਵਾਬ ’ਤੇ ਹਾਸਾ-ਠੱਠਾ ਕਰਦੀਆਂ ਸਨ।"}),
  // https://sgpc.net/storage/2025/06/Sikh-Rehat-Maryada-English-n.pdf#page=44
  G("PGK-001-GAP-093","weddingCustoms","Hard",2,
    {"stem":"Which pair correctly identifies the composer and the raga of the Lavan recited at Anand Karaj?","options":["Guru Amar Das — Raga Suhi","Guru Ram Das — Raga Asa","Guru Ram Das — Raga Suhi","Guru Arjan — Raga Asa"],"explanation":"Guru Ram Das, the fourth Sikh Guru, composed the Lavan. They appear under Raga Suhi in Sri Guru Granth Sahib."},
    {"stem":"आनंद कारज में पढ़ी जाने वाली लावाँ के रचयिता और राग का सही मेल कौन-सा है?","options":["गुरु अमरदास जी — राग सूही","गुरु रामदास जी — राग आसा","गुरु रामदास जी — राग सूही","गुरु अर्जन देव जी — राग आसा"],"explanation":"लावाँ की रचना चौथे गुरु, गुरु रामदास जी ने की। यह बाणी श्री गुरु ग्रंथ साहिब जी में राग सूही के अंतर्गत दर्ज है।"},
    {"stem":"ਅਨੰਦ ਕਾਰਜ ਵੇਲੇ ਪੜ੍ਹੀਆਂ ਜਾਂਦੀਆਂ ਲਾਵਾਂ ਦੇ ਰਚਨਹਾਰ ਅਤੇ ਰਾਗ ਦਾ ਸਹੀ ਜੋੜਾ ਕਿਹੜਾ ਹੈ?","options":["ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ — ਰਾਗ ਸੂਹੀ","ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ — ਰਾਗ ਆਸਾ","ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ — ਰਾਗ ਸੂਹੀ","ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ — ਰਾਗ ਆਸਾ"],"explanation":"ਲਾਵਾਂ ਦੀ ਰਚਨਾ ਚੌਥੇ ਪਾਤਸ਼ਾਹ ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਨੇ ਕੀਤੀ। ਇਹ ਬਾਣੀ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਵਿੱਚ ਰਾਗ ਸੂਹੀ ਅਧੀਨ ਦਰਜ ਹੈ।"}),
  // https://sgpc.net/storage/2025/06/Sikh-Rehat-Maryada-English-n.pdf#page=44
  G("PGK-001-GAP-094","weddingCustoms","Easy",1,
    {"stem":"Under the Sikh Rehat Maryada, how many times does the couple walk around Sri Guru Granth Sahib during Anand Karaj?","options":["Three","Four","Five","Seven"],"explanation":"The couple makes one circuit for each of the four stanzas of the Lavan."},
    {"stem":"सिख रहित मर्यादा के अनुसार आनंद कारज में वर और वधू श्री गुरु ग्रंथ साहिब जी की कितनी परिक्रमाएँ करते हैं?","options":["तीन","चार","पाँच","सात"],"explanation":"हर लाव के साथ एक परिक्रमा की जाती है। चार लावाँ के लिए कुल चार परिक्रमाएँ होती हैं।"},
    {"stem":"ਸਿੱਖ ਰਹਿਤ ਮਰਯਾਦਾ ਅਨੁਸਾਰ ਅਨੰਦ ਕਾਰਜ ਵੇਲੇ ਲਾੜਾ ਤੇ ਲਾੜੀ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੀਆਂ ਕਿੰਨੀਆਂ ਪਰਿਕਰਮਾਵਾਂ ਕਰਦੇ ਹਨ?","options":["ਤਿੰਨ","ਚਾਰ","ਪੰਜ","ਸੱਤ"],"explanation":"ਹਰ ਲਾਵ ਨਾਲ ਇੱਕ ਪਰਿਕਰਮਾ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਚਾਰ ਲਾਵਾਂ ਹੋਣ ਕਰਕੇ ਕੁੱਲ ਚਾਰ ਪਰਿਕਰਮਾਵਾਂ ਹੁੰਦੀਆਂ ਹਨ।"}),
  // https://sgpc.net/storage/2025/06/Sikh-Rehat-Maryada-English-n.pdf#page=44
  G("PGK-001-GAP-095","weddingCustoms","Hard",3,
    {"stem":"Under the Sikh Rehat Maryada, who places one end of the groom’s sash in the bride’s hand during Anand Karaj?","options":["The groom’s father or a principal relative of his","The musician leading the kirtan","The groom’s attendant","The bride’s father or a principal relative of hers"],"explanation":"Before the Lavan are recited, the bride’s father or a principal relative helps her take hold of the end of the groom’s sash."},
    {"stem":"सिख रहित मर्यादा के अनुसार आनंद कारज में दुल्हन को दूल्हे का पल्ला कौन पकड़ाता है?","options":["दूल्हे के पिता या उसके कोई प्रमुख रिश्तेदार","कीर्तन करने वाले रागी","दूल्हे के सरबाले","दुल्हन के पिता या उसके कोई प्रमुख रिश्तेदार"],"explanation":"लावाँ का पाठ शुरू होने से पहले दुल्हन के पिता या उसके कोई प्रमुख रिश्तेदार उसे दूल्हे के पल्ले का एक सिरा पकड़ाते हैं।"},
    {"stem":"ਸਿੱਖ ਰਹਿਤ ਮਰਯਾਦਾ ਅਨੁਸਾਰ ਅਨੰਦ ਕਾਰਜ ਵੇਲੇ ਲਾੜੇ ਦਾ ਪੱਲਾ ਲਾੜੀ ਨੂੰ ਕੌਣ ਫੜਾਉਂਦਾ ਹੈ?","options":["ਲਾੜੇ ਦਾ ਪਿਤਾ ਜਾਂ ਉਸ ਦਾ ਕੋਈ ਮੁੱਖ ਰਿਸ਼ਤੇਦਾਰ","ਕੀਰਤਨ ਕਰਨ ਵਾਲਾ ਰਾਗੀ","ਲਾੜੇ ਦਾ ਸਰਬਾਲਾ","ਲਾੜੀ ਦਾ ਪਿਤਾ ਜਾਂ ਉਸ ਦਾ ਕੋਈ ਮੁੱਖ ਰਿਸ਼ਤੇਦਾਰ"],"explanation":"ਲਾਵਾਂ ਦਾ ਪਾਠ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਲਾੜੀ ਦਾ ਪਿਤਾ ਜਾਂ ਉਸ ਦਾ ਕੋਈ ਮੁੱਖ ਰਿਸ਼ਤੇਦਾਰ ਲਾੜੇ ਦੇ ਪੱਲੇ ਦਾ ਇੱਕ ਸਿਰਾ ਲਾੜੀ ਨੂੰ ਫੜਾਉਂਦਾ ਹੈ।"}),
  // https://punjabi.com/dictionary/wordmeaning?script=roman&search=%E0%A8%AE%E0%A9%81%E0%A8%95%E0%A8%B2%E0%A8%BE%E0%A8%B5%E0%A8%BE
  G("PGK-001-GAP-096","weddingCustoms","Medium",3,
    {"stem":"Which Punjabi term described the historical custom of a bride moving to her in-laws’ home long after the wedding?","options":["Milni","Kurmai","Thaka","Muklawa"],"explanation":"Girls married at a young age sometimes continued living with their parents. The later ceremony marking the move to the marital home was called muklawa."},
    {"stem":"पुराने समय में विवाह के काफ़ी समय बाद बेटी को ससुराल भेजने की रस्म को पंजाबी में क्या कहते थे?","options":["मिलनी","कुड़माई","ठाका","मुकलावा"],"explanation":"कम उम्र में विवाह होने पर लड़की कई बार मायके में ही रहती थी। बाद में उसे ससुराल भेजने की रस्म मुकलावा कहलाती थी।"},
    {"stem":"ਪਹਿਲਾਂ ਜਦੋਂ ਵਿਆਹ ਤੋਂ ਕਾਫ਼ੀ ਸਮਾਂ ਬਾਅਦ ਧੀ ਨੂੰ ਸਹੁਰੇ ਘਰ ਤੋਰਿਆ ਜਾਂਦਾ ਸੀ ਤਾਂ ਇਸ ਰਸਮ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਸਨ?","options":["ਮਿਲਣੀ","ਕੁੜਮਾਈ","ਠਾਕਾ","ਮੁਕਲਾਵਾ"],"explanation":"ਛੋਟੀ ਉਮਰ ਵਿੱਚ ਵਿਆਹ ਹੋਣ ਕਾਰਨ ਕਈ ਵਾਰ ਕੁੜੀ ਪੇਕੇ ਹੀ ਰਹਿੰਦੀ ਸੀ। ਬਾਅਦ ਵਿੱਚ ਉਸ ਨੂੰ ਸਹੁਰੇ ਘਰ ਤੋਰਨ ਦੀ ਰਸਮ ਮੁਕਲਾਵਾ ਅਖਵਾਉਂਦੀ ਸੀ।"}),
]);

export function generatePgkSyllabusGapReviewV1(locale: PgkGapLocaleV1): readonly PgkGapQuestionV1[] {
  return Object.freeze(PGK_001_SYLLABUS_GAP_CONCEPTS_V1.map((c) => {
    const x = c[locale];
    return Object.freeze({
      questionId: `${c.id}-${locale.toUpperCase()}`,
      topic: c.topic,
      cpId: PGK_001_SYLLABUS_GAP_CP_BY_TOPIC_V1[c.topic],
      difficulty: c.difficulty,
      questionType: "Multiple Choice" as const,
      locale,
      stem: x.stem,
      options: Object.freeze([...x.options]),
      correctIndex: c.correctIndex,
      explanation: x.explanation,
      reviewOnly: false as const,
      runtimeRegistered: true as const,
    });
  }));
}
