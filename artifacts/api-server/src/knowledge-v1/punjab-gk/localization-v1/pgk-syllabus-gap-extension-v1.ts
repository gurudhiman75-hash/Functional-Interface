export type PgkGapLocaleV1 = "en" | "hi" | "pa";
export type PgkGapDifficultyV1 = "Easy" | "Medium" | "Hard";
export type PgkGapTopicV1 = "granth" | "sufi" | "water" | "dialect" | "movements";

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
} as const satisfies Record<PgkGapTopicV1, string>);

// Additive syllabus-gap extension for PGK-001, part of the single PGK-001 Question Studio package. It does not touch the frozen 1,092-question core or the match-the-following
// extension.
export const PGK_001_SYLLABUS_GAP_CONCEPTS_V1: readonly PgkGapConceptV1[] = Object.freeze([
  G("PGK-001-GAP-001","granth","Medium",0,
    {stem:"Who acted as the scribe of the Adi Granth compiled under Guru Arjan Dev?",options:["Bhai Gurdas", "Baba Buddha", "Bhai Mani Singh", "Bhai Mardana"],explanation:"Guru Arjan Dev compiled the Adi Granth and Bhai Gurdas wrote it down as scribe. Baba Buddha became its first Granthi at Harmandir Sahib."},
    {stem:"गुरु अर्जन देव के अधीन संकलित आदि ग्रंथ के लेखक (लिपिक) कौन थे?",options:["भाई गुरदास", "बाबा बुड्ढा", "भाई मनी सिंह", "भाई मरदाना"],explanation:"गुरु अर्जन देव ने आदि ग्रंथ का संकलन किया और भाई गुरदास ने उसे लिपिबद्ध किया। बाबा बुड्ढा हरमंदिर साहिब के प्रथम ग्रंथी बने।"},
    {stem:"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਅਗਵਾਈ ਹੇਠ ਸੰਕਲਿਤ ਆਦਿ ਗ੍ਰੰਥ ਦੇ ਲਿਖਾਰੀ ਕੌਣ ਸਨ?",options:["ਭਾਈ ਗੁਰਦਾਸ", "ਬਾਬਾ ਬੁੱਢਾ", "ਭਾਈ ਮਨੀ ਸਿੰਘ", "ਭਾਈ ਮਰਦਾਨਾ"],explanation:"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਆਦਿ ਗ੍ਰੰਥ ਦਾ ਸੰਕਲਨ ਕੀਤਾ ਅਤੇ ਭਾਈ ਗੁਰਦਾਸ ਨੇ ਇਸ ਨੂੰ ਲਿਪੀਬੱਧ ਕੀਤਾ। ਬਾਬਾ ਬੁੱਢਾ ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਦੇ ਪਹਿਲੇ ਗ੍ਰੰਥੀ ਬਣੇ।"}),
  G("PGK-001-GAP-002","granth","Medium",1,
    {stem:"In which year was the Adi Granth first installed at Harmandir Sahib, Amritsar?",options:["1581", "1604", "1606", "1699"],explanation:"The Adi Granth was completed and installed at Harmandir Sahib in 1604, with Baba Buddha as the first Granthi."},
    {stem:"आदि ग्रंथ को पहली बार अमृतसर के हरमंदिर साहिब में किस वर्ष स्थापित किया गया?",options:["1581", "1604", "1606", "1699"],explanation:"आदि ग्रंथ का संकलन पूरा होने पर उसे 1604 में हरमंदिर साहिब में स्थापित किया गया और बाबा बुड्ढा प्रथम ग्रंथी बने।"},
    {stem:"ਆਦਿ ਗ੍ਰੰਥ ਨੂੰ ਪਹਿਲੀ ਵਾਰ ਅੰਮ੍ਰਿਤਸਰ ਦੇ ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਵਿੱਚ ਕਿਸ ਸਾਲ ਸਥਾਪਿਤ ਕੀਤਾ ਗਿਆ?",options:["1581", "1604", "1606", "1699"],explanation:"ਆਦਿ ਗ੍ਰੰਥ ਦਾ ਸੰਕਲਨ ਪੂਰਾ ਹੋਣ ’ਤੇ ਇਸ ਨੂੰ 1604 ਵਿੱਚ ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਵਿੱਚ ਸਥਾਪਿਤ ਕੀਤਾ ਗਿਆ ਅਤੇ ਬਾਬਾ ਬੁੱਢਾ ਪਹਿਲੇ ਗ੍ਰੰਥੀ ਬਣੇ।"}),
  G("PGK-001-GAP-003","granth","Easy",1,
    {stem:"How many Angs (pages) does the Guru Granth Sahib contain?",options:["1,200", "1,430", "1,604", "1,708"],explanation:"The Guru Granth Sahib is divided into 1,430 Angs."},
    {stem:"गुरु ग्रंथ साहिब में कुल कितने अंग (पृष्ठ) हैं?",options:["1,200", "1,430", "1,604", "1,708"],explanation:"गुरु ग्रंथ साहिब 1,430 अंगों में विभाजित है।"},
    {stem:"ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਅੰਗ (ਪੰਨੇ) ਹਨ?",options:["1,200", "1,430", "1,604", "1,708"],explanation:"ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ 1,430 ਅੰਗਾਂ ਵਿੱਚ ਵੰਡਿਆ ਹੋਇਆ ਹੈ।"}),
  G("PGK-001-GAP-004","granth","Medium",2,
    {stem:"Hymns of which Guru were added to the Adi Granth in its later version prepared under Guru Gobind Singh?",options:["Guru Hargobind", "Guru Har Rai", "Guru Tegh Bahadur", "Guru Angad"],explanation:"The hymns of the ninth Guru, Guru Tegh Bahadur, were added in the later version. The first compilation under Guru Arjan Dev did not include them."},
    {stem:"गुरु गोबिंद सिंह के अधीन तैयार आदि ग्रंथ के बाद के रूप में किस गुरु की बाणी जोड़ी गई?",options:["गुरु हरगोबिंद", "गुरु हर राय", "गुरु तेग बहादुर", "गुरु अंगद"],explanation:"नौवें गुरु, गुरु तेग बहादुर की बाणी बाद वाले रूप में जोड़ी गई। गुरु अर्जन देव के प्रथम संकलन में वह शामिल नहीं थी।"},
    {stem:"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੀ ਅਗਵਾਈ ਹੇਠ ਤਿਆਰ ਆਦਿ ਗ੍ਰੰਥ ਦੇ ਬਾਅਦ ਵਾਲੇ ਰੂਪ ਵਿੱਚ ਕਿਸ ਗੁਰੂ ਦੀ ਬਾਣੀ ਸ਼ਾਮਲ ਕੀਤੀ ਗਈ?",options:["ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਜੀ", "ਗੁਰੂ ਹਰਿ ਰਾਏ ਜੀ", "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ", "ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ"],explanation:"ਨੌਵੇਂ ਗੁਰੂ, ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੀ ਬਾਣੀ ਬਾਅਦ ਵਾਲੇ ਰੂਪ ਵਿੱਚ ਸ਼ਾਮਲ ਕੀਤੀ ਗਈ। ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੇ ਪਹਿਲੇ ਸੰਕਲਨ ਵਿੱਚ ਇਹ ਸ਼ਾਮਲ ਨਹੀਂ ਸੀ।"}),
  G("PGK-001-GAP-005","granth","Medium",1,
    {stem:"The Guru Granth Sahib contains the compositions of how many Bhagats?",options:["6", "15", "11", "36"],explanation:"The Guru Granth Sahib includes the bani of 15 Bhagats, drawn from different castes, regions and faiths, alongside the Gurus' hymns."},
    {stem:"गुरु ग्रंथ साहिब में कितने भगतों की बाणी शामिल है?",options:["6", "15", "11", "36"],explanation:"गुरु ग्रंथ साहिब में गुरुओं की बाणी के साथ 15 भगतों की बाणी शामिल है, जो अलग-अलग जातियों, क्षेत्रों और धर्मों से थे।"},
    {stem:"ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਕਿੰਨੇ ਭਗਤਾਂ ਦੀ ਬਾਣੀ ਸ਼ਾਮਲ ਹੈ?",options:["6", "15", "11", "36"],explanation:"ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਗੁਰੂਆਂ ਦੀ ਬਾਣੀ ਦੇ ਨਾਲ 15 ਭਗਤਾਂ ਦੀ ਬਾਣੀ ਸ਼ਾਮਲ ਹੈ, ਜੋ ਵੱਖ-ਵੱਖ ਜਾਤਾਂ, ਖੇਤਰਾਂ ਅਤੇ ਧਰਮਾਂ ਨਾਲ ਸੰਬੰਧਿਤ ਸਨ।"}),
  G("PGK-001-GAP-006","granth","Easy",0,
    {stem:"Which of the following Bhagats has bani included in the Guru Granth Sahib?",options:["Kabir", "Tulsidas", "Mirabai", "Chaitanya"],explanation:"Kabir is one of the 15 Bhagats whose bani is included in the Guru Granth Sahib, along with Ravidas, Namdev and Baba Farid among others."},
    {stem:"निम्नलिखित में से किस भगत की बाणी गुरु ग्रंथ साहिब में शामिल है?",options:["कबीर", "तुलसीदास", "मीराबाई", "चैतन्य"],explanation:"कबीर उन 15 भगतों में से हैं जिनकी बाणी गुरु ग्रंथ साहिब में शामिल है। इनके साथ रविदास, नामदेव और बाबा फरीद भी हैं।"},
    {stem:"ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਭਗਤ ਦੀ ਬਾਣੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਸ਼ਾਮਲ ਹੈ?",options:["ਕਬੀਰ", "ਤੁਲਸੀਦਾਸ", "ਮੀਰਾਬਾਈ", "ਚੈਤੰਨਯ"],explanation:"ਕਬੀਰ ਉਹਨਾਂ 15 ਭਗਤਾਂ ਵਿੱਚੋਂ ਹਨ ਜਿਨ੍ਹਾਂ ਦੀ ਬਾਣੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਸ਼ਾਮਲ ਹੈ। ਇਹਨਾਂ ਦੇ ਨਾਲ ਰਵਿਦਾਸ, ਨਾਮਦੇਵ ਅਤੇ ਬਾਬਾ ਫ਼ਰੀਦ ਵੀ ਹਨ।"}),
  G("PGK-001-GAP-007","sufi","Easy",1,
    {stem:"Baba Farid, whose verses are included in the Guru Granth Sahib, belonged to which Sufi order?",options:["Suhrawardi", "Chishti", "Qadiri", "Naqshbandi"],explanation:"Baba Farid (Fariduddin Ganjshakar) was one of the founding figures of the Chishti order and settled at Ajodhan, now Pakpattan."},
    {stem:"बाबा फरीद, जिनकी वाणी गुरु ग्रंथ साहिब में शामिल है, किस सूफी सिलसिले से संबंधित थे?",options:["सुहरावर्दी", "चिश्ती", "कादिरी", "नक्शबंदी"],explanation:"बाबा फरीद (फरीदुद्दीन गंजशकर) चिश्ती सिलसिले के संस्थापक व्यक्तित्वों में से थे और उन्होंने अजोधन, आज के पाकपट्टन, में निवास किया।"},
    {stem:"ਬਾਬਾ ਫ਼ਰੀਦ, ਜਿਨ੍ਹਾਂ ਦੀ ਬਾਣੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਸ਼ਾਮਲ ਹੈ, ਕਿਸ ਸੂਫ਼ੀ ਸਿਲਸਿਲੇ ਨਾਲ ਸੰਬੰਧਿਤ ਸਨ?",options:["ਸੁਹਰਵਰਦੀ", "ਚਿਸ਼ਤੀ", "ਕਾਦਰੀ", "ਨਕਸ਼ਬੰਦੀ"],explanation:"ਬਾਬਾ ਫ਼ਰੀਦ (ਫ਼ਰੀਦੁੱਦੀਨ ਗੰਜਸ਼ਕਰ) ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਦੀਆਂ ਮੋਢੀ ਸ਼ਖ਼ਸੀਅਤਾਂ ਵਿੱਚੋਂ ਸਨ ਅਤੇ ਉਹਨਾਂ ਨੇ ਅਜੋਧਨ, ਅੱਜ ਦੇ ਪਾਕਪਟਨ, ਵਿੱਚ ਨਿਵਾਸ ਕੀਤਾ।"}),
  G("PGK-001-GAP-008","sufi","Medium",2,
    {stem:"Which Sufi saint established the Suhrawardi order at Multan?",options:["Baba Farid", "Shah Hussain", "Bahauddin Zakariya", "Bulleh Shah"],explanation:"Bahauddin Zakariya (about 1170 to 1262) is the saint who established the Suhrawardi order, with its centre at Multan."},
    {stem:"किस सूफी संत ने मुल्तान में सुहरावर्दी सिलसिले की स्थापना की?",options:["बाबा फरीद", "शाह हुसैन", "बहाउद्दीन ज़करिया", "बुल्ले शाह"],explanation:"बहाउद्दीन ज़करिया (लगभग 1170 से 1262) ने सुहरावर्दी सिलसिले की स्थापना की, जिसका केंद्र मुल्तान था।"},
    {stem:"ਕਿਸ ਸੂਫ਼ੀ ਸੰਤ ਨੇ ਮੁਲਤਾਨ ਵਿੱਚ ਸੁਹਰਵਰਦੀ ਸਿਲਸਿਲੇ ਦੀ ਸਥਾਪਨਾ ਕੀਤੀ?",options:["ਬਾਬਾ ਫ਼ਰੀਦ", "ਸ਼ਾਹ ਹੁਸੈਨ", "ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ", "ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ"],explanation:"ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ (ਲਗਭਗ 1170 ਤੋਂ 1262) ਨੇ ਸੁਹਰਵਰਦੀ ਸਿਲਸਿਲੇ ਦੀ ਸਥਾਪਨਾ ਕੀਤੀ, ਜਿਸ ਦਾ ਕੇਂਦਰ ਮੁਲਤਾਨ ਸੀ।"}),
  G("PGK-001-GAP-009","sufi","Medium",1,
    {stem:"Bulleh Shah studied under which Sufi master of Lahore?",options:["Sultan Bahu", "Shah Inayat Qadiri", "Shah Hussain", "Baba Farid"],explanation:"Bulleh Shah went to Lahore and studied with the Qadiri Sufi master Shah Inayat. He is buried at Kasur."},
    {stem:"बुल्ले शाह ने लाहौर के किस सूफी गुरु से शिक्षा ली?",options:["सुल्तान बाहू", "शाह इनायत कादिरी", "शाह हुसैन", "बाबा फरीद"],explanation:"बुल्ले शाह लाहौर गए और कादिरी सूफी गुरु शाह इनायत से शिक्षा ली। उनकी समाधि कसूर में है।"},
    {stem:"ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਨੇ ਲਾਹੌਰ ਦੇ ਕਿਸ ਸੂਫ਼ੀ ਮੁਰਸ਼ਿਦ ਤੋਂ ਸਿੱਖਿਆ ਲਈ?",options:["ਸੁਲਤਾਨ ਬਾਹੂ", "ਸ਼ਾਹ ਇਨਾਇਤ ਕਾਦਰੀ", "ਸ਼ਾਹ ਹੁਸੈਨ", "ਬਾਬਾ ਫ਼ਰੀਦ"],explanation:"ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਲਾਹੌਰ ਗਏ ਅਤੇ ਕਾਦਰੀ ਸੂਫ਼ੀ ਮੁਰਸ਼ਿਦ ਸ਼ਾਹ ਇਨਾਇਤ ਤੋਂ ਸਿੱਖਿਆ ਲਈ। ਉਹਨਾਂ ਦੀ ਸਮਾਧ ਕਸੂਰ ਵਿੱਚ ਹੈ।"}),
  G("PGK-001-GAP-010","sufi","Medium",0,
    {stem:"Which Punjabi Sufi poet is regarded as a pioneer of the kafi form?",options:["Shah Hussain", "Bulleh Shah", "Sultan Bahu", "Waris Shah"],explanation:"Shah Hussain of Lahore (1538 to 1599) is regarded as a pioneer of the kafi form of Punjabi poetry."},
    {stem:"किस पंजाबी सूफी कवि को काफ़ी काव्य-रूप का अग्रणी माना जाता है?",options:["शाह हुसैन", "बुल्ले शाह", "सुल्तान बाहू", "वारिस शाह"],explanation:"लाहौर के शाह हुसैन (1538 से 1599) को पंजाबी काव्य के काफ़ी रूप का अग्रणी माना जाता है।"},
    {stem:"ਕਿਸ ਪੰਜਾਬੀ ਸੂਫ਼ੀ ਕਵੀ ਨੂੰ ਕਾਫ਼ੀ ਕਾਵਿ-ਰੂਪ ਦਾ ਮੋਢੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ?",options:["ਸ਼ਾਹ ਹੁਸੈਨ", "ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ", "ਸੁਲਤਾਨ ਬਾਹੂ", "ਵਾਰਿਸ ਸ਼ਾਹ"],explanation:"ਲਾਹੌਰ ਦੇ ਸ਼ਾਹ ਹੁਸੈਨ (1538 ਤੋਂ 1599) ਨੂੰ ਪੰਜਾਬੀ ਕਾਵਿ ਦੇ ਕਾਫ਼ੀ ਰੂਪ ਦਾ ਮੋਢੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।"}),
  G("PGK-001-GAP-011","sufi","Medium",3,
    {stem:"Which work of Sultan Bahu is written in Punjabi verse, while most of his other works are in Persian?",options:["Heer", "Abyat-e-Bahu", "Jangnama", "Sukhmani"],explanation:"Most of Sultan Bahu's writings are in Persian, but Abyat-e-Bahu is composed in Punjabi verse."},
    {stem:"सुल्तान बाहू की कौन-सी रचना पंजाबी पद्य में है, जबकि उनकी अधिकांश अन्य रचनाएँ फ़ारसी में हैं?",options:["हीर", "अबयात-ए-बाहू", "जंगनामा", "सुखमनी"],explanation:"सुल्तान बाहू की अधिकांश रचनाएँ फ़ारसी में हैं, परंतु अबयात-ए-बाहू पंजाबी पद्य में रचित है।"},
    {stem:"ਸੁਲਤਾਨ ਬਾਹੂ ਦੀ ਕਿਹੜੀ ਰਚਨਾ ਪੰਜਾਬੀ ਕਾਵਿ ਵਿੱਚ ਹੈ, ਜਦੋਂ ਕਿ ਉਹਨਾਂ ਦੀਆਂ ਬਹੁਤੀਆਂ ਹੋਰ ਰਚਨਾਵਾਂ ਫ਼ਾਰਸੀ ਵਿੱਚ ਹਨ?",options:["ਹੀਰ", "ਅਬਿਆਤ-ਏ-ਬਾਹੂ", "ਜੰਗਨਾਮਾ", "ਸੁਖਮਨੀ"],explanation:"ਸੁਲਤਾਨ ਬਾਹੂ ਦੀਆਂ ਬਹੁਤੀਆਂ ਰਚਨਾਵਾਂ ਫ਼ਾਰਸੀ ਵਿੱਚ ਹਨ, ਪਰ ਅਬਿਆਤ-ਏ-ਬਾਹੂ ਪੰਜਾਬੀ ਕਾਵਿ ਵਿੱਚ ਰਚੀ ਗਈ ਹੈ।"}),
  G("PGK-001-GAP-012","water","Medium",1,
    {stem:"Under the Indus Waters Treaty of 1960, which three rivers were allocated to India?",options:["Indus, Jhelum and Chenab", "Ravi, Beas and Sutlej", "Ravi, Chenab and Sutlej", "Beas, Jhelum and Sutlej"],explanation:"The treaty allocated the eastern rivers, Ravi, Beas and Sutlej, to India and the western rivers, Indus, Jhelum and Chenab, to Pakistan."},
    {stem:"सिंधु जल संधि 1960 के अंतर्गत भारत को कौन-सी तीन नदियाँ आवंटित की गईं?",options:["सिंधु, झेलम और चिनाब", "रावी, ब्यास और सतलुज", "रावी, चिनाब और सतलुज", "ब्यास, झेलम और सतलुज"],explanation:"संधि में पूर्वी नदियाँ रावी, ब्यास और सतलुज भारत को तथा पश्चिमी नदियाँ सिंधु, झेलम और चिनाब पाकिस्तान को आवंटित की गईं।"},
    {stem:"ਸਿੰਧੂ ਜਲ ਸੰਧੀ 1960 ਅਧੀਨ ਭਾਰਤ ਨੂੰ ਕਿਹੜੇ ਤਿੰਨ ਦਰਿਆ ਅਲਾਟ ਕੀਤੇ ਗਏ?",options:["ਸਿੰਧ, ਜੇਹਲਮ ਅਤੇ ਚਨਾਬ", "ਰਾਵੀ, ਬਿਆਸ ਅਤੇ ਸਤਲੁਜ", "ਰਾਵੀ, ਚਨਾਬ ਅਤੇ ਸਤਲੁਜ", "ਬਿਆਸ, ਜੇਹਲਮ ਅਤੇ ਸਤਲੁਜ"],explanation:"ਸੰਧੀ ਵਿੱਚ ਪੂਰਬੀ ਦਰਿਆ ਰਾਵੀ, ਬਿਆਸ ਅਤੇ ਸਤਲੁਜ ਭਾਰਤ ਨੂੰ ਅਤੇ ਪੱਛਮੀ ਦਰਿਆ ਸਿੰਧ, ਜੇਹਲਮ ਅਤੇ ਚਨਾਬ ਪਾਕਿਸਤਾਨ ਨੂੰ ਅਲਾਟ ਕੀਤੇ ਗਏ।"}),
  G("PGK-001-GAP-013","water","Medium",2,
    {stem:"The Indus Waters Treaty of 1960 was signed at Karachi with which international institution as a signatory?",options:["International Monetary Fund", "United Nations", "World Bank", "Asian Development Bank"],explanation:"The treaty was signed at Karachi on 19 September 1960 after negotiations that the World Bank helped broker. The World Bank is also a signatory."},
    {stem:"सिंधु जल संधि 1960 कराची में किस अंतरराष्ट्रीय संस्था के हस्ताक्षरकर्ता के रूप में हस्ताक्षरित हुई?",options:["अंतरराष्ट्रीय मुद्रा कोष", "संयुक्त राष्ट्र", "विश्व बैंक", "एशियाई विकास बैंक"],explanation:"संधि पर 19 सितंबर 1960 को कराची में हस्ताक्षर हुए। वार्ता में विश्व बैंक ने मध्यस्थता की और वह भी हस्ताक्षरकर्ता है।"},
    {stem:"ਸਿੰਧੂ ਜਲ ਸੰਧੀ 1960 ਕਰਾਚੀ ਵਿੱਚ ਕਿਸ ਅੰਤਰਰਾਸ਼ਟਰੀ ਸੰਸਥਾ ਦੇ ਹਸਤਾਖ਼ਰਕਰਤਾ ਵਜੋਂ ਹਸਤਾਖ਼ਰ ਹੋਈ?",options:["ਕੌਮਾਂਤਰੀ ਮੁਦਰਾ ਫੰਡ", "ਸੰਯੁਕਤ ਰਾਸ਼ਟਰ", "ਵਿਸ਼ਵ ਬੈਂਕ", "ਏਸ਼ੀਆਈ ਵਿਕਾਸ ਬੈਂਕ"],explanation:"ਸੰਧੀ ’ਤੇ 19 ਸਤੰਬਰ 1960 ਨੂੰ ਕਰਾਚੀ ਵਿੱਚ ਹਸਤਾਖ਼ਰ ਹੋਏ। ਗੱਲਬਾਤ ਵਿੱਚ ਵਿਸ਼ਵ ਬੈਂਕ ਨੇ ਵਿਚੋਲਗੀ ਕੀਤੀ ਅਤੇ ਉਹ ਵੀ ਹਸਤਾਖ਼ਰਕਰਤਾ ਹੈ।"}),
  G("PGK-001-GAP-014","water","Medium",1,
    {stem:"The proposed Sutlej Yamuna Link canal is 214 km long. How much of its length lies in Punjab?",options:["92 km", "122 km", "133 km", "214 km"],explanation:"Of the 214 km planned length, 122 km lies in Punjab and the remaining 92 km lies in Haryana."},
    {stem:"प्रस्तावित सतलुज यमुना लिंक नहर की कुल लंबाई 214 किलोमीटर है। इसकी कितनी लंबाई पंजाब में है?",options:["92 किलोमीटर", "122 किलोमीटर", "133 किलोमीटर", "214 किलोमीटर"],explanation:"214 किलोमीटर की नियोजित लंबाई में से 122 किलोमीटर पंजाब में और शेष 92 किलोमीटर हरियाणा में है।"},
    {stem:"ਪ੍ਰਸਤਾਵਿਤ ਸਤਲੁਜ ਯਮੁਨਾ ਲਿੰਕ ਨਹਿਰ ਦੀ ਕੁੱਲ ਲੰਬਾਈ 214 ਕਿਲੋਮੀਟਰ ਹੈ। ਇਸ ਦੀ ਕਿੰਨੀ ਲੰਬਾਈ ਪੰਜਾਬ ਵਿੱਚ ਹੈ?",options:["92 ਕਿਲੋਮੀਟਰ", "122 ਕਿਲੋਮੀਟਰ", "133 ਕਿਲੋਮੀਟਰ", "214 ਕਿਲੋਮੀਟਰ"],explanation:"214 ਕਿਲੋਮੀਟਰ ਦੀ ਯੋਜਨਾਬੱਧ ਲੰਬਾਈ ਵਿੱਚੋਂ 122 ਕਿਲੋਮੀਟਰ ਪੰਜਾਬ ਵਿੱਚ ਅਤੇ ਬਾਕੀ 92 ਕਿਲੋਮੀਟਰ ਹਰਿਆਣਾ ਵਿੱਚ ਹੈ।"}),
  G("PGK-001-GAP-015","water","Hard",0,
    {stem:"At which village in Patiala district did Prime Minister Indira Gandhi launch construction of the Sutlej Yamuna Link canal on 8 April 1982?",options:["Kapoori", "Talwandi Sabo", "Harike", "Anandpur Sahib"],explanation:"Construction of the canal was formally launched at Kapoori village in Patiala district on 8 April 1982."},
    {stem:"प्रधानमंत्री इंदिरा गांधी ने 8 अप्रैल 1982 को पटियाला जिले के किस गाँव में सतलुज यमुना लिंक नहर का निर्माण शुरू किया?",options:["कपूरी", "तलवंडी साबो", "हरीके", "आनंदपुर साहिब"],explanation:"नहर के निर्माण की औपचारिक शुरुआत 8 अप्रैल 1982 को पटियाला जिले के कपूरी गाँव में की गई।"},
    {stem:"ਪ੍ਰਧਾਨ ਮੰਤਰੀ ਇੰਦਰਾ ਗਾਂਧੀ ਨੇ 8 ਅਪ੍ਰੈਲ 1982 ਨੂੰ ਪਟਿਆਲਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸ ਪਿੰਡ ਵਿੱਚ ਸਤਲੁਜ ਯਮੁਨਾ ਲਿੰਕ ਨਹਿਰ ਦੀ ਉਸਾਰੀ ਸ਼ੁਰੂ ਕਰਵਾਈ?",options:["ਕਪੂਰੀ", "ਤਲਵੰਡੀ ਸਾਬੋ", "ਹਰੀਕੇ", "ਆਨੰਦਪੁਰ ਸਾਹਿਬ"],explanation:"ਨਹਿਰ ਦੀ ਉਸਾਰੀ ਦੀ ਰਸਮੀ ਸ਼ੁਰੂਆਤ 8 ਅਪ੍ਰੈਲ 1982 ਨੂੰ ਪਟਿਆਲਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਪਿੰਡ ਕਪੂਰੀ ਵਿੱਚ ਕੀਤੀ ਗਈ।"}),
  G("PGK-001-GAP-016","dialect","Easy",2,
    {stem:"Standard written Punjabi is based mainly on which dialect?",options:["Malwai", "Doabi", "Majhi", "Puadhi"],explanation:"Standard Punjabi is based on Majhi, the dialect of the Majha region, which lies between the eastern and western varieties of Punjabi."},
    {stem:"मानक लिखित पंजाबी मुख्यतः किस बोली पर आधारित है?",options:["मलवई", "दोआबी", "माझी", "पुआधी"],explanation:"मानक पंजाबी माझी पर आधारित है, जो माझा क्षेत्र की बोली है और पंजाबी के पूर्वी तथा पश्चिमी रूपों के बीच की कड़ी है।"},
    {stem:"ਮਿਆਰੀ ਲਿਖਤੀ ਪੰਜਾਬੀ ਮੁੱਖ ਤੌਰ ’ਤੇ ਕਿਸ ਬੋਲੀ ’ਤੇ ਆਧਾਰਿਤ ਹੈ?",options:["ਮਲਵਈ", "ਦੁਆਬੀ", "ਮਾਝੀ", "ਪੁਆਧੀ"],explanation:"ਮਿਆਰੀ ਪੰਜਾਬੀ ਮਾਝੀ ’ਤੇ ਆਧਾਰਿਤ ਹੈ, ਜੋ ਮਾਝਾ ਖੇਤਰ ਦੀ ਬੋਲੀ ਹੈ ਅਤੇ ਪੰਜਾਬੀ ਦੇ ਪੂਰਬੀ ਤੇ ਪੱਛਮੀ ਰੂਪਾਂ ਦੇ ਵਿਚਕਾਰ ਦੀ ਕੜੀ ਹੈ।"}),
  G("PGK-001-GAP-017","dialect","Medium",0,
    {stem:"Which set contains only dialects of Punjabi spoken in Indian Punjab?",options:["Majhi, Malwai, Doabi, Puadhi", "Pothohari, Multani, Hindko, Lahndi", "Dogri, Kangri, Bagri, Haryanvi", "Majhi, Pothohari, Doabi, Multani"],explanation:"Majhi, Malwai, Doabi and Puadhi are the Punjabi dialects of Indian Punjab. Pothohari, Multani and Hindko are mainly spoken in Pakistan."},
    {stem:"किस समूह में केवल भारतीय पंजाब में बोली जाने वाली पंजाबी की बोलियाँ हैं?",options:["माझी, मलवई, दोआबी, पुआधी", "पोठोहारी, मुल्तानी, हिंदको, लहंदी", "डोगरी, कांगड़ी, बागड़ी, हरियाणवी", "माझी, पोठोहारी, दोआबी, मुल्तानी"],explanation:"माझी, मलवई, दोआबी और पुआधी भारतीय पंजाब की पंजाबी बोलियाँ हैं। पोठोहारी, मुल्तानी और हिंदको मुख्यतः पाकिस्तान में बोली जाती हैं।"},
    {stem:"ਕਿਸ ਸਮੂਹ ਵਿੱਚ ਸਿਰਫ਼ ਭਾਰਤੀ ਪੰਜਾਬ ਵਿੱਚ ਬੋਲੀਆਂ ਜਾਂਦੀਆਂ ਪੰਜਾਬੀ ਦੀਆਂ ਬੋਲੀਆਂ ਹਨ?",options:["ਮਾਝੀ, ਮਲਵਈ, ਦੁਆਬੀ, ਪੁਆਧੀ", "ਪੋਠੋਹਾਰੀ, ਮੁਲਤਾਨੀ, ਹਿੰਡਕੋ, ਲਹਿੰਦੀ", "ਡੋਗਰੀ, ਕਾਂਗੜੀ, ਬਾਗੜੀ, ਹਰਿਆਣਵੀ", "ਮਾਝੀ, ਪੋਠੋਹਾਰੀ, ਦੁਆਬੀ, ਮੁਲਤਾਨੀ"],explanation:"ਮਾਝੀ, ਮਲਵਈ, ਦੁਆਬੀ ਅਤੇ ਪੁਆਧੀ ਭਾਰਤੀ ਪੰਜਾਬ ਦੀਆਂ ਪੰਜਾਬੀ ਬੋਲੀਆਂ ਹਨ। ਪੋਠੋਹਾਰੀ, ਮੁਲਤਾਨੀ ਅਤੇ ਹਿੰਡਕੋ ਮੁੱਖ ਤੌਰ ’ਤੇ ਪਾਕਿਸਤਾਨ ਵਿੱਚ ਬੋਲੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।"}),
  G("PGK-001-GAP-018","movements","Medium",0,
    {stem:"Who founded the Nirankari movement among the Sikhs at Rawalpindi?",options:["Baba Dyal Das", "Baba Ram Singh", "Baba Jaimal Singh", "Bhai Maharaj Singh"],explanation:"The Nirankari movement, a reform movement centred on the formless God, was founded by Baba Dyal Das at Rawalpindi."},
    {stem:"रावलपिंडी में सिखों के बीच निरंकारी आंदोलन की स्थापना किसने की?",options:["बाबा दयाल दास", "बाबा राम सिंह", "बाबा जैमल सिंह", "भाई महाराज सिंह"],explanation:"निरंकारी आंदोलन, जो निराकार ईश्वर पर केंद्रित एक सुधार आंदोलन था, की स्थापना बाबा दयाल दास ने रावलपिंडी में की।"},
    {stem:"ਰਾਵਲਪਿੰਡੀ ਵਿੱਚ ਸਿੱਖਾਂ ਵਿੱਚ ਨਿਰੰਕਾਰੀ ਲਹਿਰ ਦੀ ਸਥਾਪਨਾ ਕਿਸ ਨੇ ਕੀਤੀ?",options:["ਬਾਬਾ ਦਿਆਲ ਦਾਸ", "ਬਾਬਾ ਰਾਮ ਸਿੰਘ", "ਬਾਬਾ ਜੈਮਲ ਸਿੰਘ", "ਭਾਈ ਮਹਾਰਾਜ ਸਿੰਘ"],explanation:"ਨਿਰੰਕਾਰੀ ਲਹਿਰ, ਜੋ ਨਿਰਾਕਾਰ ਰੱਬ ’ਤੇ ਕੇਂਦਰਿਤ ਇੱਕ ਸੁਧਾਰ ਲਹਿਰ ਸੀ, ਦੀ ਸਥਾਪਨਾ ਬਾਬਾ ਦਿਆਲ ਦਾਸ ਨੇ ਰਾਵਲਪਿੰਡੀ ਵਿੱਚ ਕੀਤੀ।"}),
  G("PGK-001-GAP-019","movements","Medium",2,
    {stem:"Who founded the Radha Soami faith at Agra in 1861?",options:["Jaimal Singh", "Sawan Singh", "Shiv Dayal Singh", "Baba Dyal Das"],explanation:"Shiv Dayal Singh began the Radha Soami faith at Agra in 1861. His disciple Jaimal Singh later settled on the Beas river."},
    {stem:"1861 में आगरा में राधा स्वामी मत की स्थापना किसने की?",options:["जैमल सिंह", "सावन सिंह", "शिव दयाल सिंह", "बाबा दयाल दास"],explanation:"शिव दयाल सिंह ने 1861 में आगरा में राधा स्वामी मत की शुरुआत की। उनके शिष्य जैमल सिंह बाद में ब्यास नदी के तट पर बस गए।"},
    {stem:"1861 ਵਿੱਚ ਆਗਰਾ ਵਿੱਚ ਰਾਧਾ ਸੁਆਮੀ ਮੱਤ ਦੀ ਸਥਾਪਨਾ ਕਿਸ ਨੇ ਕੀਤੀ?",options:["ਜੈਮਲ ਸਿੰਘ", "ਸਾਵਣ ਸਿੰਘ", "ਸ਼ਿਵ ਦਿਆਲ ਸਿੰਘ", "ਬਾਬਾ ਦਿਆਲ ਦਾਸ"],explanation:"ਸ਼ਿਵ ਦਿਆਲ ਸਿੰਘ ਨੇ 1861 ਵਿੱਚ ਆਗਰਾ ਵਿੱਚ ਰਾਧਾ ਸੁਆਮੀ ਮੱਤ ਦੀ ਸ਼ੁਰੂਆਤ ਕੀਤੀ। ਉਹਨਾਂ ਦੇ ਸ਼ਿਸ਼ ਜੈਮਲ ਸਿੰਘ ਬਾਅਦ ਵਿੱਚ ਬਿਆਸ ਦਰਿਆ ਦੇ ਕੰਢੇ ਵੱਸ ਗਏ।"}),
  G("PGK-001-GAP-020","movements","Medium",3,
    {stem:"Dera Baba Jaimal Singh, the main centre of Radha Soami Satsang Beas, stands on the bank of which river?",options:["Ravi", "Sutlej", "Ghaggar", "Beas"],explanation:"Jaimal Singh settled on the bank of the Beas river in 1891, and the place grew into Dera Baba Jaimal Singh."},
    {stem:"राधा स्वामी सत्संग ब्यास का मुख्य केंद्र डेरा बाबा जैमल सिंह किस नदी के तट पर है?",options:["रावी", "सतलुज", "घग्गर", "ब्यास"],explanation:"जैमल सिंह 1891 में ब्यास नदी के तट पर बस गए और वह स्थान डेरा बाबा जैमल सिंह के रूप में विकसित हुआ।"},
    {stem:"ਰਾਧਾ ਸੁਆਮੀ ਸਤਿਸੰਗ ਬਿਆਸ ਦਾ ਮੁੱਖ ਕੇਂਦਰ ਡੇਰਾ ਬਾਬਾ ਜੈਮਲ ਸਿੰਘ ਕਿਸ ਦਰਿਆ ਦੇ ਕੰਢੇ ਸਥਿਤ ਹੈ?",options:["ਰਾਵੀ", "ਸਤਲੁਜ", "ਘੱਗਰ", "ਬਿਆਸ"],explanation:"ਜੈਮਲ ਸਿੰਘ 1891 ਵਿੱਚ ਬਿਆਸ ਦਰਿਆ ਦੇ ਕੰਢੇ ਵੱਸ ਗਏ ਅਤੇ ਉਹ ਥਾਂ ਡੇਰਾ ਬਾਬਾ ਜੈਮਲ ਸਿੰਘ ਵਜੋਂ ਵਿਕਸਿਤ ਹੋਈ।"}),
  G("PGK-001-GAP-021","movements","Medium",0,
    {stem:"In which city were the guiding principles of the Arya Samaj finalised in 1877?",options:["Lahore", "Amritsar", "Calcutta", "Delhi"],explanation:"Swami Dayanand founded the Arya Samaj at Bombay in 1875, and its principles were finally settled at Lahore in 1877. Lahore then became its stronghold."},
    {stem:"1877 में आर्य समाज के मार्गदर्शक सिद्धांत किस नगर में अंतिम रूप से निर्धारित किए गए?",options:["लाहौर", "अमृतसर", "कलकत्ता", "दिल्ली"],explanation:"स्वामी दयानंद ने 1875 में बंबई में आर्य समाज की स्थापना की और उसके सिद्धांत 1877 में लाहौर में अंतिम रूप से तय हुए। इसके बाद लाहौर उसका गढ़ बना।"},
    {stem:"1877 ਵਿੱਚ ਆਰੀਆ ਸਮਾਜ ਦੇ ਮਾਰਗ-ਦਰਸ਼ਕ ਸਿਧਾਂਤ ਕਿਸ ਸ਼ਹਿਰ ਵਿੱਚ ਅੰਤਿਮ ਰੂਪ ਵਿੱਚ ਤੈਅ ਕੀਤੇ ਗਏ?",options:["ਲਾਹੌਰ", "ਅੰਮ੍ਰਿਤਸਰ", "ਕਲਕੱਤਾ", "ਦਿੱਲੀ"],explanation:"ਸਵਾਮੀ ਦਯਾਨੰਦ ਨੇ 1875 ਵਿੱਚ ਬੰਬਈ ਵਿੱਚ ਆਰੀਆ ਸਮਾਜ ਦੀ ਸਥਾਪਨਾ ਕੀਤੀ ਅਤੇ ਇਸ ਦੇ ਸਿਧਾਂਤ 1877 ਵਿੱਚ ਲਾਹੌਰ ਵਿੱਚ ਅੰਤਿਮ ਰੂਪ ਵਿੱਚ ਤੈਅ ਹੋਏ। ਇਸ ਤੋਂ ਬਾਅਦ ਲਾਹੌਰ ਇਸ ਦਾ ਗੜ੍ਹ ਬਣਿਆ।"}),
  G("PGK-001-GAP-022","movements","Medium",2,
    {stem:"In which year was the first Dayanand Anglo-Vedic (DAV) school established at Lahore?",options:["1875", "1877", "1886", "1902"],explanation:"The first DAV school was set up at Lahore on 1 June 1886, in memory of Swami Dayanand, with Mahatma Hansraj as a leading founder."},
    {stem:"लाहौर में पहला दयानंद एंग्लो-वैदिक (डीएवी) विद्यालय किस वर्ष स्थापित हुआ?",options:["1875", "1877", "1886", "1902"],explanation:"पहला डीएवी विद्यालय 1 जून 1886 को स्वामी दयानंद की स्मृति में लाहौर में स्थापित हुआ, जिसके प्रमुख संस्थापकों में महात्मा हंसराज थे।"},
    {stem:"ਲਾਹੌਰ ਵਿੱਚ ਪਹਿਲਾ ਦਯਾਨੰਦ ਐਂਗਲੋ-ਵੈਦਿਕ (ਡੀ.ਏ.ਵੀ.) ਸਕੂਲ ਕਿਸ ਸਾਲ ਸਥਾਪਿਤ ਹੋਇਆ?",options:["1875", "1877", "1886", "1902"],explanation:"ਪਹਿਲਾ ਡੀ.ਏ.ਵੀ. ਸਕੂਲ 1 ਜੂਨ 1886 ਨੂੰ ਸਵਾਮੀ ਦਯਾਨੰਦ ਦੀ ਯਾਦ ਵਿੱਚ ਲਾਹੌਰ ਵਿੱਚ ਸਥਾਪਿਤ ਹੋਇਆ, ਜਿਸ ਦੇ ਪ੍ਰਮੁੱਖ ਬਾਨੀਆਂ ਵਿੱਚ ਮਹਾਤਮਾ ਹੰਸਰਾਜ ਸਨ।"}),
  G("PGK-001-GAP-023","movements","Medium",1,
    {stem:"Qadian in Punjab is associated with which movement founded by Mirza Ghulam Ahmad in 1889?",options:["Arya Samaj", "Ahmadiyya", "Nirankari", "Namdhari"],explanation:"Mirza Ghulam Ahmad founded the Ahmadiyya movement in Punjab in 1889. Qadian became its centre, and its first general gathering was held there in December 1891."},
    {stem:"पंजाब का क़ादियाँ 1889 में मिर्ज़ा ग़ुलाम अहमद द्वारा स्थापित किस आंदोलन से जुड़ा है?",options:["आर्य समाज", "अहमदिया", "निरंकारी", "नामधारी"],explanation:"मिर्ज़ा ग़ुलाम अहमद ने 1889 में पंजाब में अहमदिया आंदोलन की स्थापना की। क़ादियाँ इसका केंद्र बना और दिसंबर 1891 में वहीं इसकी पहली आम सभा हुई।"},
    {stem:"ਪੰਜਾਬ ਦਾ ਕਾਦੀਆਂ 1889 ਵਿੱਚ ਮਿਰਜ਼ਾ ਗ਼ੁਲਾਮ ਅਹਿਮਦ ਵੱਲੋਂ ਸਥਾਪਿਤ ਕਿਸ ਲਹਿਰ ਨਾਲ ਜੁੜਿਆ ਹੈ?",options:["ਆਰੀਆ ਸਮਾਜ", "ਅਹਿਮਦੀਆ", "ਨਿਰੰਕਾਰੀ", "ਨਾਮਧਾਰੀ"],explanation:"ਮਿਰਜ਼ਾ ਗ਼ੁਲਾਮ ਅਹਿਮਦ ਨੇ 1889 ਵਿੱਚ ਪੰਜਾਬ ਵਿੱਚ ਅਹਿਮਦੀਆ ਲਹਿਰ ਦੀ ਸਥਾਪਨਾ ਕੀਤੀ। ਕਾਦੀਆਂ ਇਸ ਦਾ ਕੇਂਦਰ ਬਣਿਆ ਅਤੇ ਦਸੰਬਰ 1891 ਵਿੱਚ ਇਸ ਦਾ ਪਹਿਲਾ ਆਮ ਇਕੱਠ ਉੱਥੇ ਹੀ ਹੋਇਆ।"}),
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
