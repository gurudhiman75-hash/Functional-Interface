export type PgkGapLocaleV1 = "en" | "hi" | "pa";
export type PgkGapDifficultyV1 = "Easy" | "Medium" | "Hard";
export type PgkGapTopicV1 = "granth" | "sufi" | "water" | "dialect" | "movements" | "press" | "gurus" | "banda" | "treaties" | "patronage" | "crops";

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
