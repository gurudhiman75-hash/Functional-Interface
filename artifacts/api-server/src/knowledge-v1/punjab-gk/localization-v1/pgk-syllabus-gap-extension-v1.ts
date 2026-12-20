export type PgkGapLocaleV1 = "en" | "hi" | "pa";
export type PgkGapDifficultyV1 = "Easy" | "Medium" | "Hard";
export type PgkGapTopicV1 = "granth" | "sufi" | "water" | "dialect" | "movements" | "press" | "gurus" | "banda" | "treaties" | "patronage" | "sikhEmpire" | "angloSikhWars" | "britishPunjab" | "partition" | "earlyArchaeology" | "vedicPunjab" | "taxilaAndAlexander" | "mauryanAndIndoGreek" | "ancientDynasties" | "shahisAndGhurids" | "sultanateFrontier" | "sufiCentres" | "mughalTransition" | "imperialRoutes" | "mughalPunjab" | "lateMughalPunjab" | "chiefMinisters" | "governors" | "politicalHistory" | "districtHistory" | "greenRevolution" | "pepsu" | "chandigarh" | "punjabiSuba" | "reorganisation" | "postIndependence" | "crops" | "frontier" | "memorials" | "crafts" | "wetlands" | "energy" | "sikhHistory" | "literature" | "birthCustoms" | "weddingCustoms" | "mourning" | "festivals" | "regionalFairs" | "socialCustoms" | "customsReview" | "bhakti" | "sikhTeachings" | "udasis" | "gurbani" | "sikhInstitutions";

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
  sikhEmpire: "PGK-001-CP-015",
  angloSikhWars: "PGK-001-CP-016",
  britishPunjab: "PGK-001-CP-017",
  partition: "PGK-001-CP-018",
  earlyArchaeology: "PGK-001-CP-010",
  vedicPunjab: "PGK-001-CP-010",
  taxilaAndAlexander: "PGK-001-CP-010",
  mauryanAndIndoGreek: "PGK-001-CP-010",
  ancientDynasties: "PGK-001-CP-010",
  shahisAndGhurids: "PGK-001-CP-011",
  sultanateFrontier: "PGK-001-CP-011",
  sufiCentres: "PGK-001-CP-011",
  mughalTransition: "PGK-001-CP-011",
  imperialRoutes: "PGK-001-CP-011",
  mughalPunjab: "PGK-001-CP-011",
  lateMughalPunjab: "PGK-001-CP-011",
  chiefMinisters: "PGK-001-CP-019",
  governors: "PGK-001-CP-019",
  politicalHistory: "PGK-001-CP-018",
  districtHistory: "PGK-001-CP-002",
  greenRevolution: "PGK-001-CP-008",
  pepsu: "PGK-001-CP-018",
  chandigarh: "PGK-001-CP-018",
  punjabiSuba: "PGK-001-CP-018",
  reorganisation: "PGK-001-CP-018",
  postIndependence: "PGK-001-CP-018",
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
  mourning: "PGK-001-CP-023",
  festivals: "PGK-001-CP-024",
  regionalFairs: "PGK-001-CP-024",
  socialCustoms: "PGK-001-CP-023",
  customsReview: "PGK-001-CP-023",
  bhakti: "PGK-001-CP-011",
  sikhTeachings: "PGK-001-CP-012",
  udasis: "PGK-001-CP-012",
  gurbani: "PGK-001-CP-012",
  sikhInstitutions: "PGK-001-CP-012",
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
    {stem:"ਬਾਬਾ ਫ਼ਰੀਦ ਕਿਸ ਸੂਫ਼ੀ ਸਿਲਸਿਲੇ ਨਾਲ ਸਬੰਧ ਰੱਖਦੇ ਸਨ?",options:["ਸੁਹਰਾਵਰਦੀ", "ਚਿਸ਼ਤੀ", "ਕਾਦਰੀ", "ਨਕਸ਼ਬੰਦੀ"],explanation:"ਬਾਬਾ ਫ਼ਰੀਦ ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਦੇ ਪ੍ਰਮੁੱਖ ਸੂਫ਼ੀ ਸੰਤ ਸਨ। ਉਹ ਅਜੋਧਨ ਵਿਖੇ ਰਹਿੰਦੇ ਸਨ, ਜਿਸ ਨੂੰ ਹੁਣ ਪਾਕਪਟਨ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"}),
  G("PGK-001-GAP-008","sufi","Medium",2,
    {stem:"Which Sufi saint established the Suhrawardi order at Multan?",options:["Baba Farid", "Shah Hussain", "Bahauddin Zakariya", "Bulleh Shah"],explanation:"Bahauddin Zakariya (about 1170 to 1262) is the saint who established the Suhrawardi order, with its centre at Multan."},
    {stem:"किस सूफी संत ने मुल्तान में सुहरावर्दी सिलसिले की स्थापना की?",options:["बाबा फरीद", "शाह हुसैन", "बहाउद्दीन ज़करिया", "बुल्ले शाह"],explanation:"बहाउद्दीन ज़करिया (लगभग 1170 से 1262) ने सुहरावर्दी सिलसिले की स्थापना की, जिसका केंद्र मुल्तान था।"},
    {stem:"ਮੁਲਤਾਨ ਵਿੱਚ ਸੁਹਰਾਵਰਦੀ ਸਿਲਸਿਲੇ ਦਾ ਪ੍ਰਮੁੱਖ ਕੇਂਦਰ ਕਿਸ ਸੂਫ਼ੀ ਸੰਤ ਨੇ ਕਾਇਮ ਕੀਤਾ?",options:["ਬਾਬਾ ਫ਼ਰੀਦ", "ਸ਼ਾਹ ਹੁਸੈਨ", "ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ", "ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ"],explanation:"ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਨੇ ਮੁਲਤਾਨ ਵਿੱਚ ਸੁਹਰਾਵਰਦੀ ਸਿਲਸਿਲੇ ਦਾ ਕੇਂਦਰ ਕਾਇਮ ਕੀਤਾ।"}),
  G("PGK-001-GAP-009","sufi","Medium",1,
    {stem:"Bulleh Shah studied under which Sufi master of Lahore?",options:["Sultan Bahu", "Shah Inayat Qadiri", "Shah Hussain", "Baba Farid"],explanation:"Bulleh Shah went to Lahore and studied with the Qadiri Sufi master Shah Inayat. He is buried at Kasur."},
    {stem:"बुल्ले शाह ने लाहौर के किस सूफी गुरु से शिक्षा ली?",options:["सुल्तान बाहू", "शाह इनायत कादिरी", "शाह हुसैन", "बाबा फरीद"],explanation:"बुल्ले शाह लाहौर गए और कादिरी सूफी गुरु शाह इनायत से शिक्षा ली। उनकी समाधि कसूर में है।"},
    {stem:"ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਦੇ ਮੁਰਸ਼ਦ ਕੌਣ ਸਨ?",options:["ਸੁਲਤਾਨ ਬਾਹੂ", "ਸ਼ਾਹ ਇਨਾਇਤ ਕਾਦਰੀ", "ਸ਼ਾਹ ਹੁਸੈਨ", "ਬਾਬਾ ਫ਼ਰੀਦ"],explanation:"ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਨੇ ਲਾਹੌਰ ਦੇ ਸੂਫ਼ੀ ਸੰਤ ਸ਼ਾਹ ਇਨਾਇਤ ਕਾਦਰੀ ਨੂੰ ਆਪਣਾ ਮੁਰਸ਼ਦ ਮੰਨਿਆ।"}),
  G("PGK-001-GAP-010","sufi","Medium",0,
    {stem:"Which Punjabi Sufi poet is regarded as a pioneer of the kafi form?",options:["Shah Hussain", "Bulleh Shah", "Sultan Bahu", "Waris Shah"],explanation:"Shah Hussain of Lahore (1538 to 1599) is regarded as a pioneer of the kafi form of Punjabi poetry."},
    {stem:"किस पंजाबी सूफी कवि को काफ़ी काव्य-रूप का अग्रणी माना जाता है?",options:["शाह हुसैन", "बुल्ले शाह", "सुल्तान बाहू", "वारिस शाह"],explanation:"लाहौर के शाह हुसैन (1538 से 1599) को पंजाबी काव्य के काफ़ी रूप का अग्रणी माना जाता है।"},
    {stem:"ਪੰਜਾਬੀ ਕਾਫ਼ੀ ਦਾ ਮੋਢੀ ਕਿਸ ਸੂਫ਼ੀ ਕਵੀ ਨੂੰ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ?",options:["ਸ਼ਾਹ ਹੁਸੈਨ", "ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ", "ਸੁਲਤਾਨ ਬਾਹੂ", "ਵਾਰਿਸ ਸ਼ਾਹ"],explanation:"ਲਾਹੌਰ ਦੇ ਸੂਫ਼ੀ ਕਵੀ ਸ਼ਾਹ ਹੁਸੈਨ ਨੂੰ ਪੰਜਾਬੀ ਕਾਫ਼ੀ ਦਾ ਮੋਢੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://apnaorg.com/books/english/says-bahu/says-bahu.pdf#page=8
  G("PGK-001-GAP-011","sufi","Medium",1,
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
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%85%E0%A8%B0%E0%A8%A5%E0%A9%80
  G("PGK-001-GAP-097","mourning","Easy",1,
    {"stem":"What is the Punjabi term for the wooden bier used to carry a body to the cremation ground?","options":["Chita","Arthi","Samadh","Marhi"],"explanation":"The arthi carries the body. The chita is the funeral pyre."},
    {"stem":"शव को श्मशान तक ले जाने के लिए बने लकड़ी के ढाँचे को क्या कहते हैं?","options":["चिता","अर्थी","समाधि","मढ़ी"],"explanation":"शव को अर्थी पर ले जाते हैं। दाह संस्कार के लिए चिता तैयार की जाती है।"},
    {"stem":"ਮ੍ਰਿਤਕ ਦੇਹ ਨੂੰ ਸ਼ਮਸ਼ਾਨ ਘਾਟ ਤੱਕ ਲਿਜਾਣ ਲਈ ਬਣਾਏ ਲੱਕੜ ਦੇ ਢਾਂਚੇ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਚਿਤਾ","ਅਰਥੀ","ਸਮਾਧ","ਮੜ੍ਹੀ"],"explanation":"ਮ੍ਰਿਤਕ ਦੇਹ ਅਰਥੀ ਉੱਤੇ ਰੱਖ ਕੇ ਲਿਜਾਈ ਜਾਂਦੀ ਹੈ। ਸਸਕਾਰ ਲਈ ਲੱਕੜਾਂ ਦੀ ਚਿਤਾ ਤਿਆਰ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AB%E0%A9%81%E0%A9%B1%E0%A8%B2
  G("PGK-001-GAP-098","mourning","Medium",3,
    {"stem":"What does phull chugne mean after cremation?","options":["Removing garlands from the bier","Immersing the remains in water","Offering flowers at a memorial","Collecting bone fragments from the ashes"],"explanation":"In this expression, phull refers to bone fragments gathered from the ashes."},
    {"stem":"दाह संस्कार के बाद ‘फुल्ल चुगणे’ का क्या अर्थ है?","options":["अर्थी से मालाएँ उतारना","अस्थियाँ विसर्जित करना","समाधि पर फूल चढ़ाना","राख से अस्थियाँ चुनना"],"explanation":"यहाँ ‘फुल्ल’ का अर्थ चिता की राख से चुनी गई अस्थियाँ है।"},
    {"stem":"ਸਸਕਾਰ ਮਗਰੋਂ ‘ਫੁੱਲ ਚੁਗਣੇ’ ਤੋਂ ਕੀ ਭਾਵ ਹੈ?","options":["ਅਰਥੀ ਤੋਂ ਹਾਰ ਲਾਹੁਣਾ","ਅਸਥੀਆਂ ਜਲ ਪ੍ਰਵਾਹ ਕਰਨਾ","ਸਮਾਧ ਉੱਤੇ ਫੁੱਲ ਚੜ੍ਹਾਉਣਾ","ਰਾਖ ਵਿੱਚੋਂ ਅਸਥੀਆਂ ਇਕੱਠੀਆਂ ਕਰਨਾ"],"explanation":"ਇਸ ਰਸਮ ਵਿੱਚ ‘ਫੁੱਲ’ ਚਿਤਾ ਦੀ ਰਾਖ ਵਿੱਚੋਂ ਚੁਗੀਆਂ ਅਸਥੀਆਂ ਨੂੰ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AB%E0%A9%81%E0%A9%B1%E0%A8%B2+%E0%A8%AA%E0%A8%BE%E0%A8%89%E0%A8%A3%E0%A8%BE
  G("PGK-001-GAP-099","mourning","Medium",1,
    {"stem":"Which act is called phull paune in Punjabi funeral customs?","options":["Lighting the pyre","Immersing the remains in water","Carrying the bier","Collecting bone fragments"],"explanation":"Phull paune refers to the immersion of the remains after cremation."},
    {"stem":"अंतिम संस्कार के संदर्भ में ‘फुल्ल पाउणे’ का क्या अर्थ है?","options":["चिता को अग्नि देना","अस्थियों का जल में विसर्जन","अर्थी को कंधा देना","राख से अस्थियाँ चुनना"],"explanation":"पंजाबी में अस्थियों को जल में प्रवाहित करने की रस्म को फुल्ल पाउणे कहते हैं।"},
    {"stem":"ਅੰਤਿਮ ਰਸਮਾਂ ਦੇ ਸੰਦਰਭ ਵਿੱਚ ‘ਫੁੱਲ ਪਾਉਣੇ’ ਕਿਸ ਕਿਰਿਆ ਨੂੰ ਕਹਿੰਦੇ ਹਨ?","options":["ਚਿਤਾ ਨੂੰ ਅਗਨੀ ਦੇਣ ਨੂੰ","ਅਸਥੀਆਂ ਜਲ ਪ੍ਰਵਾਹ ਕਰਨ ਨੂੰ","ਅਰਥੀ ਨੂੰ ਮੋਢਾ ਦੇਣ ਨੂੰ","ਰਾਖ ਵਿੱਚੋਂ ਅਸਥੀਆਂ ਚੁਗਣ ਨੂੰ"],"explanation":"ਅਸਥੀਆਂ ਨੂੰ ਪਾਣੀ ਵਿੱਚ ਪ੍ਰਵਾਹ ਕਰਨ ਦੀ ਰਸਮ ਨੂੰ ਫੁੱਲ ਪਾਉਣੇ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A6%E0%A8%B8%E0%A8%A4%E0%A8%BE%E0%A8%B0%E0%A8%AC%E0%A9%B0%E0%A8%A6%E0%A9%80
  G("PGK-001-GAP-100","mourning","Medium",0,
    {"stem":"Which ceremony involves tying a turban on a family elder’s successor after the elder’s death?","options":["Dastarbandi","Sehrabandi","Milni","Kurmai"],"explanation":"In this context, dastarbandi marks the recognition of the elder’s successor."},
    {"stem":"परिवार के बुज़ुर्ग की मृत्यु के बाद उनके उत्तराधिकारी को पगड़ी बाँधने की रस्म क्या कहलाती है?","options":["दस्तारबंदी","सेहराबंदी","मिलनी","कुड़माई"],"explanation":"इस संदर्भ में दस्तारबंदी का अर्थ परिवार के उत्तराधिकारी को पगड़ी बाँधना है।"},
    {"stem":"ਪਰਿਵਾਰ ਦੇ ਬਜ਼ੁਰਗ ਦੀ ਮੌਤ ਮਗਰੋਂ ਉਸ ਦੇ ਵਾਰਸ ਨੂੰ ਪੱਗ ਬੰਨ੍ਹਣ ਦੀ ਰਸਮ ਕੀ ਅਖਵਾਉਂਦੀ ਹੈ?","options":["ਦਸਤਾਰਬੰਦੀ","ਸਿਹਰਾਬੰਦੀ","ਮਿਲਣੀ","ਕੁੜਮਾਈ"],"explanation":"ਇਸ ਸੰਦਰਭ ਵਿੱਚ ਦਸਤਾਰਬੰਦੀ ਦਾ ਭਾਵ ਪਰਿਵਾਰ ਦੇ ਵਾਰਸ ਨੂੰ ਪੱਗ ਬੰਨ੍ਹਣਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%85%E0%A8%B2%E0%A8%BE%E0%A8%B9%E0%A9%81%E0%A8%A3%E0%A9%80%E0%A8%86%E0%A8%82
  G("PGK-001-GAP-101","mourning","Easy",2,
    {"stem":"Which pair of Punjabi folk forms consists of laments?","options":["Suhag and ghorhian","Tappe and mahie","Vain and kirne","Boliyan and sitthnian"],"explanation":"Vain and kirne express grief at the loss of a loved one."},
    {"stem":"पंजाबी लोकगीतों का कौन-सा जोड़ा शोक से जुड़ा है?","options":["सुहाग और घोड़ियाँ","टप्पे और माहिए","वैण और कीरने","बोलियाँ और सिठणियाँ"],"explanation":"वैण और कीरने किसी अपने की मृत्यु पर दुख व्यक्त करने के गीत हैं।"},
    {"stem":"ਪੰਜਾਬੀ ਲੋਕ ਗੀਤਾਂ ਦਾ ਕਿਹੜਾ ਜੋੜਾ ਸੋਗ ਨਾਲ ਸਬੰਧਤ ਹੈ?","options":["ਸੁਹਾਗ ਤੇ ਘੋੜੀਆਂ","ਟੱਪੇ ਤੇ ਮਾਹੀਏ","ਵੈਣ ਤੇ ਕੀਰਨੇ","ਬੋਲੀਆਂ ਤੇ ਸਿੱਠਣੀਆਂ"],"explanation":"ਵੈਣਾਂ ਤੇ ਕੀਰਨਿਆਂ ਰਾਹੀਂ ਕਿਸੇ ਆਪਣੇ ਦੇ ਵਿਛੋੜੇ ਦਾ ਦੁੱਖ ਪ੍ਰਗਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%95%E0%A9%80%E0%A8%B0%E0%A8%A8%E0%A8%BE
  G("PGK-001-GAP-102","mourning","Hard",0,
    {"stem":"How does Vanjara Bedi distinguish a kirna from an alahuni?","options":["Kirna is an individual lament and alahuni a collective one","Kirna is a collective lament and alahuni an individual one","Kirna is a wedding song and alahuni a lament","Kirna is a lament and alahuni a wedding song"],"explanation":"Bedi treats the kirna as an individual composition and the alahuni as a communal expression of grief."},
    {"stem":"वणजारा बेदी के अनुसार कीरने और अलाहुणी में क्या अंतर है?","options":["कीरना व्यक्तिगत और अलाहुणी सामूहिक शोकगीत है","कीरना सामूहिक और अलाहुणी व्यक्तिगत शोकगीत है","कीरना विवाह का और अलाहुणी शोक का गीत है","कीरना शोक का और अलाहुणी विवाह का गीत है"],"explanation":"बेदी ने कीरने को व्यक्तिगत रचना और अलाहुणी को सामूहिक शोकगीत माना है।"},
    {"stem":"ਵਣਜਾਰਾ ਬੇਦੀ ਅਨੁਸਾਰ ਕੀਰਨੇ ਤੇ ਅਲਾਹੁਣੀ ਵਿੱਚ ਕੀ ਅੰਤਰ ਹੈ?","options":["ਕੀਰਨਾ ਨਿੱਜੀ ਤੇ ਅਲਾਹੁਣੀ ਸਮੂਹਿਕ ਸੋਗ ਗੀਤ ਹੈ","ਕੀਰਨਾ ਸਮੂਹਿਕ ਤੇ ਅਲਾਹੁਣੀ ਨਿੱਜੀ ਸੋਗ ਗੀਤ ਹੈ","ਕੀਰਨਾ ਵਿਆਹ ਦਾ ਤੇ ਅਲਾਹੁਣੀ ਸੋਗ ਦਾ ਗੀਤ ਹੈ","ਕੀਰਨਾ ਸੋਗ ਦਾ ਤੇ ਅਲਾਹੁਣੀ ਵਿਆਹ ਦਾ ਗੀਤ ਹੈ"],"explanation":"ਵਣਜਾਰਾ ਬੇਦੀ ਨੇ ਕੀਰਨੇ ਨੂੰ ਇੱਕ ਵਿਅਕਤੀ ਦੀ ਰਚਨਾ ਤੇ ਅਲਾਹੁਣੀ ਨੂੰ ਸਮੂਹਿਕ ਸੋਗ ਗੀਤ ਮੰਨਿਆ ਹੈ।"}),
  // https://sgpc.net/wp-content/uploads/2025/06/Sikh-Rehat-Maryada-English-n.pdf#page=47
  G("PGK-001-GAP-103","mourning","Medium",2,
    {"stem":"Under the Sikh Rehat Maryada, which prayer precedes Ardas once the funeral pyre is fully alight?","options":["Japji Sahib","Asa di Var","Kirtan Sohila","Sukhmani Sahib"],"explanation":"At this stage of the funeral, Kirtan Sohila is recited before Ardas."},
    {"stem":"सिख रहित मर्यादा के अनुसार चिता पूरी तरह जल उठने पर अरदास से पहले किस बाणी का पाठ किया जाता है?","options":["जपुजी साहिब","आसा दी वार","कीर्तन सोहिला","सुखमनी साहिब"],"explanation":"इस चरण में कीर्तन सोहिला का पाठ करने के बाद अरदास की जाती है।"},
    {"stem":"ਸਿੱਖ ਰਹਿਤ ਮਰਯਾਦਾ ਅਨੁਸਾਰ ਚਿਤਾ ਨੂੰ ਚੰਗੀ ਤਰ੍ਹਾਂ ਅੱਗ ਲੱਗ ਜਾਣ ਮਗਰੋਂ ਅਰਦਾਸ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸ ਬਾਣੀ ਦਾ ਪਾਠ ਕੀਤਾ ਜਾਂਦਾ ਹੈ?","options":["ਜਪੁਜੀ ਸਾਹਿਬ","ਆਸਾ ਦੀ ਵਾਰ","ਕੀਰਤਨ ਸੋਹਿਲਾ","ਸੁਖਮਨੀ ਸਾਹਿਬ"],"explanation":"ਅੰਤਿਮ ਸੰਸਕਾਰ ਵੇਲੇ ਇਸ ਪੜਾਅ ’ਤੇ ਕੀਰਤਨ ਸੋਹਿਲੇ ਦਾ ਪਾਠ ਕਰ ਕੇ ਅਰਦਾਸ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A4%E0%A8%BF%E0%A8%89%E0%A8%B9%E0%A8%BE%E0%A8%B0
  G("PGK-001-GAP-104","festivals","Easy",0,
    {"stem":"Lohri falls on the last day of which Punjabi month?","options":["Poh","Magh","Phagun","Kattak"],"explanation":"Lohri marks the last evening of Poh, just before Magh begins."},
    {"stem":"लोहड़ी देसी कैलेंडर के किस महीने के अंतिम दिन मनाई जाती है?","options":["पोह","माघ","फागुन","कार्तिक"],"explanation":"लोहड़ी पोह की आख़िरी रात को मनाते हैं। अगले दिन माघ शुरू होता है।"},
    {"stem":"ਲੋਹੜੀ ਦੇਸੀ ਕੈਲੰਡਰ ਦੇ ਕਿਹੜੇ ਮਹੀਨੇ ਦੇ ਅਖ਼ੀਰਲੇ ਦਿਨ ਮਨਾਈ ਜਾਂਦੀ ਹੈ?","options":["ਪੋਹ","ਮਾਘ","ਫੱਗਣ","ਕੱਤਕ"],"explanation":"ਲੋਹੜੀ ਪੋਹ ਦੀ ਆਖ਼ਰੀ ਰਾਤ ਨੂੰ ਮਨਾਈ ਜਾਂਦੀ ਹੈ। ਅਗਲੇ ਦਿਨ ਮਾਘ ਚੜ੍ਹਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B2%E0%A9%8B%E0%A8%B9%E0%A9%9C%E0%A9%80
  G("PGK-001-GAP-105","festivals","Easy",0,
    {"stem":"Which festival follows Lohri the very next day in Punjab?","options":["Maghi","Basant Panchami","Vaisakhi","Teeyan"],"explanation":"Maghi is observed on the morning after Lohri."},
    {"stem":"पंजाब में लोहड़ी के अगले दिन कौन-सा त्योहार मनाते हैं?","options":["माघी","बसंत पंचमी","बैसाखी","तीयाँ"],"explanation":"लोहड़ी के बाद अगली सुबह माघी होती है।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ਲੋਹੜੀ ਤੋਂ ਅਗਲੇ ਦਿਨ ਕਿਹੜਾ ਤਿਉਹਾਰ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ?","options":["ਮਾਘੀ","ਬਸੰਤ ਪੰਚਮੀ","ਵਿਸਾਖੀ","ਤੀਆਂ"],"explanation":"ਲੋਹੜੀ ਤੋਂ ਅਗਲੀ ਸਵੇਰ ਮਾਘੀ ਹੁੰਦੀ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A4%E0%A8%BF%E0%A8%89%E0%A8%B9%E0%A8%BE%E0%A8%B0
  G("PGK-001-GAP-106","festivals","Easy",0,
    {"stem":"Children sing from door to door in groups and neighbours gather around a bonfire at night. Which Punjabi festival is this?","options":["Lohri","Basant Panchami","Teeyan","Diwali"],"explanation":"Children traditionally collect gifts before Lohri, and the community gathers around a fire in the evening."},
    {"stem":"बच्चे टोलियों में घर-घर गीत गाते हैं और रात को लोग अलाव जलाते हैं। यह किस त्योहार का दृश्य है?","options":["लोहड़ी","बसंत पंचमी","तीयाँ","दीवाली"],"explanation":"लोहड़ी से पहले बच्चे घरों से लोहड़ी माँगते हैं। शाम को लोग अलाव के पास जुटते हैं।"},
    {"stem":"ਬੱਚੇ ਟੋਲੀਆਂ ਬਣਾ ਕੇ ਘਰ-ਘਰ ਗੀਤ ਗਾਉਂਦੇ ਹਨ ਤੇ ਰਾਤ ਨੂੰ ਲੋਕ ਧੂਣੀ ਬਾਲਦੇ ਹਨ। ਇਹ ਕਿਹੜੇ ਤਿਉਹਾਰ ਦਾ ਦ੍ਰਿਸ਼ ਹੈ?","options":["ਲੋਹੜੀ","ਬਸੰਤ ਪੰਚਮੀ","ਤੀਆਂ","ਦੀਵਾਲੀ"],"explanation":"ਲੋਹੜੀ ਤੋਂ ਪਹਿਲਾਂ ਬੱਚੇ ਘਰਾਂ ਵਿੱਚੋਂ ਲੋਹੜੀ ਮੰਗਦੇ ਹਨ। ਸ਼ਾਮ ਨੂੰ ਲੋਕ ਅੱਗ ਦੁਆਲੇ ਇਕੱਠੇ ਹੁੰਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A4%E0%A9%80%E0%A8%9C
  G("PGK-001-GAP-107","festivals","Easy",0,
    {"stem":"In which Punjabi month does Teeyan begin?","options":["Sawan","Phagun","Bhadon","Assu"],"explanation":"The festivities begin on Teej in Sawan. Another Punjabi name for the festival is Saaven."},
    {"stem":"पंजाब में तीयाँ किस देसी महीने में मनाई जाती हैं?","options":["सावन","फागुन","भादों","अस्सू"],"explanation":"तीयाँ सावन की तीज से शुरू होती हैं। इन्हें सावें भी कहते हैं।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ਤੀਆਂ ਦਾ ਤਿਉਹਾਰ ਕਿਹੜੇ ਦੇਸੀ ਮਹੀਨੇ ਵਿੱਚ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ?","options":["ਸਾਉਣ","ਫੱਗਣ","ਭਾਦੋਂ","ਅੱਸੂ"],"explanation":"ਤੀਆਂ ਸਾਉਣ ਦੀ ਤੀਜ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ। ਇਸੇ ਕਰਕੇ ਇਨ੍ਹਾਂ ਨੂੰ ਸਾਵੇਂ ਵੀ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A4%E0%A9%80%E0%A8%86%E0%A8%82
  G("PGK-001-GAP-108","festivals","Easy",1,
    {"stem":"At which festival do women visiting their parental homes traditionally hang swings from trees?","options":["Lohri","Teeyan","Vaisakhi","Basant Panchami"],"explanation":"Swings and group performances of giddha are familiar features of Teeyan."},
    {"stem":"मायके आई युवतियों का पेड़ों पर झूले डालना किस त्योहार की खास पहचान है?","options":["लोहड़ी","तीयाँ","बैसाखी","बसंत पंचमी"],"explanation":"तीयाँ पर युवतियाँ झूले झूलती हैं और मिलकर गिद्धा डालती हैं।"},
    {"stem":"ਪੇਕੇ ਆਈਆਂ ਮੁਟਿਆਰਾਂ ਦਾ ਰੁੱਖਾਂ ਉੱਤੇ ਪੀਂਘਾਂ ਪਾਉਣਾ ਕਿਹੜੇ ਤਿਉਹਾਰ ਦੀ ਖ਼ਾਸ ਰੌਣਕ ਹੈ?","options":["ਲੋਹੜੀ","ਤੀਆਂ","ਵਿਸਾਖੀ","ਬਸੰਤ ਪੰਚਮੀ"],"explanation":"ਤੀਆਂ ਵੇਲੇ ਕੁੜੀਆਂ ਪੀਂਘਾਂ ਝੂਟਦੀਆਂ ਤੇ ਰਲ ਕੇ ਗਿੱਧਾ ਪਾਉਂਦੀਆਂ ਹਨ।"}),
  // https://ns2.punjabipedia.org/topic.aspx?txt=%E0%A8%B0%E0%A9%B1%E0%A8%96%E0%A9%9C%E0%A9%80
  G("PGK-001-GAP-109","festivals","Medium",2,
    {"stem":"Which festival falls on the full moon of Sawan?","options":["Bhai Dooj","Karva Chauth","Rakhri","Basant Panchami"],"explanation":"Rakhri is observed on this full moon, when sisters traditionally tie a thread on their brothers’ wrists."},
    {"stem":"सावन की पूर्णिमा को कौन-सा त्योहार मनाते हैं?","options":["भाई दूज","करवा चौथ","राखी","बसंत पंचमी"],"explanation":"इस दिन बहनें भाइयों की कलाई पर राखी बाँधती हैं।"},
    {"stem":"ਸਾਉਣ ਦੀ ਪੂਰਨਮਾਸ਼ੀ ਨੂੰ ਕਿਹੜਾ ਤਿਉਹਾਰ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ?","options":["ਭਾਈ ਦੂਜ","ਕਰਵਾ ਚੌਥ","ਰੱਖੜੀ","ਬਸੰਤ ਪੰਚਮੀ"],"explanation":"ਸਾਉਣ ਦੀ ਪੂਰਨਮਾਸ਼ੀ ਨੂੰ ਭੈਣਾਂ ਭਰਾਵਾਂ ਦੇ ਗੁੱਟਾਂ ਉੱਤੇ ਰੱਖੜੀਆਂ ਬੰਨ੍ਹਦੀਆਂ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A4%E0%A8%BF%E0%A8%89%E0%A8%B9%E0%A8%BE%E0%A8%B0
  G("PGK-001-GAP-110","festivals","Medium",0,
    {"stem":"Which festival is also called Tikke da Tyohaar in Punjab?","options":["Bhai Dooj","Rakhri","Karva Chauth","Teeyan"],"explanation":"Bhai Dooj, celebrated after Diwali, takes this name from the ceremonial forehead mark."},
    {"stem":"पंजाब में ‘टीके का त्योहार’ किसे कहते हैं?","options":["भाई दूज","राखी","करवा चौथ","तीयाँ"],"explanation":"दीवाली के बाद आने वाली भाई दूज को टीके का त्योहार भी कहते हैं।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ‘ਟਿੱਕੇ ਦਾ ਤਿਉਹਾਰ’ ਕਿਸ ਨੂੰ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?","options":["ਭਾਈ ਦੂਜ","ਰੱਖੜੀ","ਕਰਵਾ ਚੌਥ","ਤੀਆਂ"],"explanation":"ਦੀਵਾਲੀ ਤੋਂ ਪਿੱਛੋਂ ਆਉਣ ਵਾਲੀ ਭਾਈ ਦੂਜ ਨੂੰ ਟਿੱਕੇ ਦਾ ਤਿਉਹਾਰ ਵੀ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AC%E0%A8%B8%E0%A9%B0%E0%A8%A4-%E0%A8%AA%E0%A9%B0%E0%A8%9A%E0%A8%AE%E0%A9%80
  G("PGK-001-GAP-111","festivals","Medium",2,
    {"stem":"Basant Panchami falls on the fifth day of the waxing moon in which month?","options":["Phagun","Chet","Magh","Poh"],"explanation":"It falls on the fifth lunar day of the bright fortnight of Magh."},
    {"stem":"बसंत पंचमी किस महीने के शुक्ल पक्ष की पंचमी को आती है?","options":["फागुन","चैत","माघ","पोह"],"explanation":"यह त्योहार माघ के शुक्ल पक्ष की पाँचवीं तिथि को आता है।"},
    {"stem":"ਬਸੰਤ ਪੰਚਮੀ ਕਿਹੜੇ ਦੇਸੀ ਮਹੀਨੇ ਦੀ ਸੁਦੀ ਪੰਚਮੀ ਨੂੰ ਆਉਂਦੀ ਹੈ?","options":["ਫੱਗਣ","ਚੇਤ","ਮਾਘ","ਪੋਹ"],"explanation":"ਇਹ ਤਿਉਹਾਰ ਮਾਘ ਦੇ ਚਾਨਣ ਪੱਖ ਦੀ ਪੰਜਵੀਂ ਤਿੱਥ ਨੂੰ ਆਉਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AC%E0%A8%B8%E0%A9%B0%E0%A8%A4
  G("PGK-001-GAP-112","festivals","Easy",1,
    {"stem":"Which Punjabi festival is known for kite flying at the arrival of spring?","options":["Maghi","Basant Panchami","Vaisakhi","Teeyan"],"explanation":"In several parts of Punjab, people fly kites to celebrate Basant Panchami."},
    {"stem":"पंजाब में वसंत के आगमन पर पतंगबाज़ी के लिए कौन-सा त्योहार प्रसिद्ध है?","options":["माघी","बसंत पंचमी","बैसाखी","तीयाँ"],"explanation":"पंजाब के कई इलाकों में बसंत पंचमी पर पतंगें उड़ाई जाती हैं।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ਬਸੰਤ ਰੁੱਤ ਦੀ ਆਮਦ ’ਤੇ ਪਤੰਗਬਾਜ਼ੀ ਲਈ ਕਿਹੜਾ ਤਿਉਹਾਰ ਪ੍ਰਸਿੱਧ ਹੈ?","options":["ਮਾਘੀ","ਬਸੰਤ ਪੰਚਮੀ","ਵਿਸਾਖੀ","ਤੀਆਂ"],"explanation":"ਬਸੰਤ ਪੰਚਮੀ ਮੌਕੇ ਪੰਜਾਬ ਦੇ ਕਈ ਇਲਾਕਿਆਂ ਵਿੱਚ ਪਤੰਗ ਉਡਾਏ ਜਾਂਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A6%E0%A8%BF%E0%A8%B5%E0%A8%BE%E0%A8%B2%E0%A9%80%2F%E0%A8%A6%E0%A9%80%E0%A8%B5%E0%A8%BE%E0%A8%B2%E0%A9%80
  G("PGK-001-GAP-113","festivals","Medium",3,
    {"stem":"Diwali falls on the new moon of which Punjabi month?","options":["Assu","Bhadon","Magh","Kattak"],"explanation":"Homes are lit with lamps on the new moon night of Kattak."},
    {"stem":"दीवाली किस महीने की अमावस्या को मनाई जाती है?","options":["अस्सू","भादों","माघ","कार्तिक"],"explanation":"दीवाली कार्तिक की अमावस्या को आती है। उस रात घरों में दीप जलाते हैं।"},
    {"stem":"ਦੀਵਾਲੀ ਕਿਹੜੇ ਮਹੀਨੇ ਦੀ ਮੱਸਿਆ ਨੂੰ ਮਨਾਈ ਜਾਂਦੀ ਹੈ?","options":["ਅੱਸੂ","ਭਾਦੋਂ","ਮਾਘ","ਕੱਤਕ"],"explanation":"ਦੀਵਾਲੀ ਕੱਤਕ ਦੀ ਮੱਸਿਆ ਨੂੰ ਆਉਂਦੀ ਹੈ। ਉਸ ਰਾਤ ਘਰਾਂ ਵਿੱਚ ਦੀਵੇ ਜਗਾਏ ਜਾਂਦੇ ਹਨ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-114","festivals","Medium",2,
    {"stem":"Which Sikh Guru earned the title Bandi Chhor?","options":["Guru Arjan","Guru Tegh Bahadur","Guru Hargobind","Guru Ram Das"],"explanation":"Guru Hargobind secured the freedom of fellow prisoners along with his own release."},
    {"stem":"‘बंदी छोड़’ की उपाधि किस सिख गुरु को मिली?","options":["गुरु अर्जन देव जी","गुरु तेग बहादुर जी","गुरु हरगोबिंद साहिब जी","गुरु राम दास जी"],"explanation":"गुरु हरगोबिंद साहिब जी ने अपनी रिहाई के साथ अन्य बंदियों को भी मुक्त करवाया। इसी कारण उन्हें बंदी छोड़ कहा गया।"},
    {"stem":"‘ਬੰਦੀ ਛੋੜ’ ਦਾ ਖ਼ਿਤਾਬ ਕਿਸ ਸਿੱਖ ਗੁਰੂ ਨੂੰ ਮਿਲਿਆ?","options":["ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ","ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ","ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ","ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ"],"explanation":"ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੇ ਆਪਣੀ ਰਿਹਾਈ ਵੇਲੇ ਹੋਰ ਕੈਦੀਆਂ ਦੀ ਰਿਹਾਈ ਵੀ ਕਰਵਾਈ। ਇਸੇ ਕਰਕੇ ਉਨ੍ਹਾਂ ਨੂੰ ਬੰਦੀ ਛੋੜ ਕਿਹਾ ਗਿਆ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A6%E0%A8%B8%E0%A8%B9%E0%A8%BF%E0%A8%B0%E0%A8%BE
  G("PGK-001-GAP-115","festivals","Easy",1,
    {"stem":"Which festival falls on the tenth lunar day following the nine nights of Navratri?","options":["Diwali","Dussehra","Holi","Vaisakhi"],"explanation":"Dussehra follows Navratri. Burning an effigy of Ravana is a familiar observance."},
    {"stem":"नौ नवरात्रों के बाद दशमी को कौन-सा त्योहार आता है?","options":["दीवाली","दशहरा","होली","बैसाखी"],"explanation":"नवरात्रों के बाद दशमी को दशहरा मनाते हैं। इस दिन रावण का पुतला जलाने की परंपरा है।"},
    {"stem":"ਨੌਂ ਨਰਾਤਿਆਂ ਤੋਂ ਬਾਅਦ ਦਸਵੀਂ ਤਿੱਥ ਨੂੰ ਕਿਹੜਾ ਤਿਉਹਾਰ ਆਉਂਦਾ ਹੈ?","options":["ਦੀਵਾਲੀ","ਦੁਸਹਿਰਾ","ਹੋਲੀ","ਵਿਸਾਖੀ"],"explanation":"ਨਰਾਤਿਆਂ ਮਗਰੋਂ ਦਸਵੀਂ ਤਿੱਥ ਨੂੰ ਦੁਸਹਿਰਾ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਦਿਨ ਰਾਵਣ ਦਾ ਪੁਤਲਾ ਸਾੜਨ ਦਾ ਰਿਵਾਜ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B9%E0%A9%8B%E0%A8%B2%E0%A9%80
  G("PGK-001-GAP-116","festivals","Medium",3,
    {"stem":"Which festival is linked to the story of Prahlad and Holika?","options":["Lohri","Diwali","Dussehra","Holi"],"explanation":"The story is recalled during Holika Dahan on the eve of Holi."},
    {"stem":"प्रह्लाद और होलिका की कथा किस त्योहार से जुड़ी है?","options":["लोहड़ी","दीवाली","दशहरा","होली"],"explanation":"होली से पहले की रात होलिका दहन की परंपरा इसी कथा से जुड़ी है।"},
    {"stem":"ਪ੍ਰਹਿਲਾਦ ਤੇ ਹੋਲਿਕਾ ਦੀ ਲੋਕਪ੍ਰਚਲਿਤ ਕਥਾ ਕਿਹੜੇ ਤਿਉਹਾਰ ਨਾਲ ਸਬੰਧਤ ਹੈ?","options":["ਲੋਹੜੀ","ਦੀਵਾਲੀ","ਦੁਸਹਿਰਾ","ਹੋਲੀ"],"explanation":"ਹੋਲੀ ਤੋਂ ਪਹਿਲੀ ਰਾਤ ਹੋਲਿਕਾ ਦਹਿਨ ਦੀ ਰਸਮ ਇਸ ਕਥਾ ਨਾਲ ਜੁੜੀ ਹੈ।"}),
  // https://www.utsav.gov.in/view-event/hola-mohalla-mela-2025
  G("PGK-001-GAP-117","festivals","Medium",0,
    {"stem":"Which Guru instituted Hola Mohalla?","options":["Guru Gobind Singh","Guru Tegh Bahadur","Guru Hargobind","Guru Arjan"],"explanation":"Guru Gobind Singh began the tradition, which includes displays of martial skill."},
    {"stem":"होला मोहल्ला मनाने की परंपरा किस गुरु ने शुरू की?","options":["गुरु गोबिंद सिंह जी","गुरु तेग बहादुर जी","गुरु हरगोबिंद साहिब जी","गुरु अर्जन देव जी"],"explanation":"गुरु गोबिंद सिंह जी ने होला मोहल्ला शुरू किया। इसमें युद्धकला का प्रदर्शन होता है।"},
    {"stem":"ਹੋਲਾ ਮਹੱਲਾ ਮਨਾਉਣ ਦੀ ਰੀਤ ਕਿਸ ਗੁਰੂ ਸਾਹਿਬ ਨੇ ਸ਼ੁਰੂ ਕੀਤੀ?","options":["ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ","ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ","ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ","ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ"],"explanation":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਹੋਲਾ ਮਹੱਲਾ ਸ਼ੁਰੂ ਕੀਤਾ। ਇਸ ਮੌਕੇ ਜੰਗੀ ਕਲਾ ਦੇ ਜੌਹਰ ਵਿਖਾਏ ਜਾਂਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B2%E0%A9%8B%E0%A8%B9%E0%A9%9C%E0%A9%80
  G("PGK-001-GAP-118","festivals","Easy",2,
    {"stem":"Which folk hero appears in the Lohri song Sundar Mundariye?","options":["Jagga Jatt","Suchha Surma","Dulla Bhatti","Jeona Morh"],"explanation":"The song recalls Dulla Bhatti arranging a girl’s marriage."},
    {"stem":"लोहड़ी के लोकगीत ‘सुंदर मुंदरिए’ में किस लोकनायक का उल्लेख है?","options":["जग्गा जट्ट","सुच्चा सूरमा","दुल्ला भट्टी","जिऊणा मौड़"],"explanation":"गीत में दुल्ला भट्टी के एक लड़की का विवाह करवाने का उल्लेख है।"},
    {"stem":"ਲੋਹੜੀ ਦੇ ਲੋਕ ਗੀਤ ‘ਸੁੰਦਰ ਮੁੰਦਰੀਏ’ ਵਿੱਚ ਕਿਸ ਲੋਕ ਨਾਇਕ ਦਾ ਜ਼ਿਕਰ ਆਉਂਦਾ ਹੈ?","options":["ਜੱਗਾ ਜੱਟ","ਸੁੱਚਾ ਸੂਰਮਾ","ਦੁੱਲਾ ਭੱਟੀ","ਜਿਊਣਾ ਮੌੜ"],"explanation":"ਇਸ ਗੀਤ ਵਿੱਚ ਦੁੱਲਾ ਭੱਟੀ ਵੱਲੋਂ ਇੱਕ ਕੁੜੀ ਦਾ ਵਿਆਹ ਕਰਵਾਉਣ ਦਾ ਜ਼ਿਕਰ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%97%E0%A8%BF%E0%A9%B1%E0%A8%A7%E0%A8%BE
  G("PGK-001-GAP-119","festivals","Hard",3,
    {"stem":"In some Punjabi villages, which special form of giddha marked the last day of Teeyan?","options":["Jhummar","Luddi","Sammi","Ballho"],"explanation":"Ballho was performed when the women gathered for the close of Teeyan."},
    {"stem":"पंजाब के कुछ गाँवों में तीयाँ के अंतिम दिन किए जाने वाले खास गिद्धे को क्या कहते हैं?","options":["झूमर","लुड्डी","सम्मी","बल्ल्हो"],"explanation":"बल्ल्हो गिद्धे का एक रूप है जिसे तीयाँ की समाप्ति पर किया जाता था।"},
    {"stem":"ਪੰਜਾਬ ਦੇ ਕੁਝ ਪਿੰਡਾਂ ਵਿੱਚ ਤੀਆਂ ਦੇ ਆਖ਼ਰੀ ਦਿਨ ਪਾਏ ਜਾਂਦੇ ਖ਼ਾਸ ਗਿੱਧੇ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਝੂਮਰ","ਲੁੱਡੀ","ਸੰਮੀ","ਬੱਲ੍ਹੋ"],"explanation":"ਬੱਲ੍ਹੋ ਤੀਆਂ ਦੇ ਗਿੱਧੇ ਦਾ ਇੱਕ ਰੂਪ ਹੈ। ਇਹ ਤੀਆਂ ਵਿਛੜਨ ਵਾਲੇ ਦਿਨ ਪਾਇਆ ਜਾਂਦਾ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A4%E0%A9%80%E0%A8%9C
  G("PGK-001-GAP-120","festivals","Medium",3,
    {"stem":"Saaven and Teeyan are Punjabi names for which festival?","options":["Rakhri","Lohri","Maghi","Teej"],"explanation":"Both names refer to Teej as celebrated in Sawan."},
    {"stem":"पंजाब में ‘सावें’ और ‘तीयाँ’ किस त्योहार के अन्य नाम हैं?","options":["राखी","लोहड़ी","माघी","तीज"],"explanation":"सावन की तीज को पंजाब में तीयाँ या सावें भी कहते हैं।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ‘ਸਾਵੇਂ’ ਤੇ ‘ਤੀਆਂ’ ਕਿਸ ਤਿਉਹਾਰ ਦੇ ਹੋਰ ਨਾਂ ਹਨ?","options":["ਰੱਖੜੀ","ਲੋਹੜੀ","ਮਾਘੀ","ਤੀਜ"],"explanation":"ਸਾਉਣ ਦੀ ਤੀਜ ਨੂੰ ਪੰਜਾਬ ਵਿੱਚ ਤੀਆਂ ਜਾਂ ਸਾਵੇਂ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"}),
  // https://ns2.punjabipedia.org/topic.aspx?txt=%E0%A8%B0%E0%A9%B1%E0%A8%96%E0%A9%9C%E0%A9%80
  G("PGK-001-GAP-121","festivals","Easy",3,
    {"stem":"Which relationship does the traditional tying of a rakhri celebrate?","options":["Maternal uncle and nephew","Paternal aunt and niece","Maternal aunt and niece","Sister and brother"],"explanation":"A sister traditionally ties a rakhri around her brother’s wrist."},
    {"stem":"राखी बाँधने की परंपरा मुख्य रूप से किस रिश्ते से जुड़ी है?","options":["मामा और भानजा","बुआ और भतीजी","मौसी और भानजी","बहन और भाई"],"explanation":"रक्षाबंधन पर बहन अपने भाई की कलाई पर राखी बाँधती है।"},
    {"stem":"ਰੱਖੜੀ ਬੰਨ੍ਹਣ ਦੀ ਰਵਾਇਤ ਮੁੱਖ ਤੌਰ ’ਤੇ ਕਿਹੜੇ ਰਿਸ਼ਤੇ ਨਾਲ ਸਬੰਧਤ ਹੈ?","options":["ਮਾਮਾ ਤੇ ਭਾਣਜਾ","ਭੂਆ ਤੇ ਭਤੀਜੀ","ਮਾਸੀ ਤੇ ਭਾਣਜੀ","ਭੈਣ ਤੇ ਭਰਾ"],"explanation":"ਰੱਖੜੀ ਵਾਲੇ ਦਿਨ ਭੈਣ ਆਪਣੇ ਭਰਾ ਦੇ ਗੁੱਟ ਉੱਤੇ ਰੱਖੜੀ ਬੰਨ੍ਹਦੀ ਹੈ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-122","festivals","Medium",0,
    {"stem":"According to Sikh tradition, how many rulers did Guru Hargobind have released with him from Gwalior Fort?","options":["Fifty-two","Forty","Twenty-two","Eighty-four"],"explanation":"Bandi Chhor Divas recalls the Guru securing the release of fifty-two rulers along with his own."},
    {"stem":"सिख परंपरा के अनुसार गुरु हरगोबिंद साहिब जी ने ग्वालियर के किले से अपने साथ कितने राजाओं को रिहा करवाया?","options":["बावन","चालीस","बाईस","चौरासी"],"explanation":"गुरु साहिब ने अपने साथ बावन राजाओं को भी रिहा करवाया। बंदी छोड़ दिवस इसी घटना की याद में मनाया जाता है।"},
    {"stem":"ਸਿੱਖ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੇ ਗਵਾਲੀਅਰ ਦੇ ਕਿਲ੍ਹੇ ਵਿੱਚੋਂ ਆਪਣੇ ਨਾਲ ਕਿੰਨੇ ਰਾਜਿਆਂ ਨੂੰ ਰਿਹਾਅ ਕਰਵਾਇਆ?","options":["ਬਵੰਜਾ","ਚਾਲੀ","ਬਾਈ","ਚੌਰਾਸੀ"],"explanation":"ਗੁਰੂ ਸਾਹਿਬ ਨੇ ਆਪਣੀ ਰਿਹਾਈ ਦੇ ਨਾਲ ਬਵੰਜਾ ਰਾਜਿਆਂ ਦੀ ਰਿਹਾਈ ਵੀ ਕਰਵਾਈ। ਬੰਦੀ ਛੋੜ ਦਿਵਸ ਇਸੇ ਘਟਨਾ ਦੀ ਯਾਦ ਵਿੱਚ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B0%E0%A8%BE%E0%A8%AE%E0%A8%B2%E0%A9%80%E0%A8%B2%E0%A9%8D%E0%A8%B9%E0%A8%BE
  G("PGK-001-GAP-123","festivals","Easy",2,
    {"stem":"What is the traditional staging of the story of Rama before Dussehra called?","options":["Raslila","Naqalan","Ramlila","Bhagat"],"explanation":"Ramlila presents episodes from the life of Rama as a play."},
    {"stem":"दशहरे से पहले रामकथा के नाट्य मंचन को क्या कहते हैं?","options":["रासलीला","नकलें","रामलीला","भगत"],"explanation":"रामलीला में श्रीराम के जीवन की घटनाओं का मंचन होता है।"},
    {"stem":"ਦੁਸਹਿਰੇ ਤੋਂ ਪਹਿਲਾਂ ਰਾਮ ਕਥਾ ਨੂੰ ਮੰਚ ਉੱਤੇ ਨਾਟਕ ਦੇ ਰੂਪ ਵਿੱਚ ਪੇਸ਼ ਕਰਨ ਦੀ ਰਵਾਇਤ ਕੀ ਅਖਵਾਉਂਦੀ ਹੈ?","options":["ਰਾਸਲੀਲ੍ਹਾ","ਨਕਲਾਂ","ਰਾਮਲੀਲ੍ਹਾ","ਭਗਤ"],"explanation":"ਰਾਮਲੀਲ੍ਹਾ ਵਿੱਚ ਸ੍ਰੀ ਰਾਮ ਦੇ ਜੀਵਨ ਦੀਆਂ ਘਟਨਾਵਾਂ ਮੰਚ ਉੱਤੇ ਵਿਖਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%95%E0%A8%B0%E0%A8%B5%E0%A8%BE+%E0%A8%9A%E0%A9%8C%E0%A8%A5
  G("PGK-001-GAP-124","festivals","Easy",1,
    {"stem":"To whom is water traditionally offered before breaking the Karva Chauth fast?","options":["The rising sun","The moon","The setting sun","The Pole Star"],"explanation":"After moonrise, water from a karva is offered to the moon before the fast ends."},
    {"stem":"करवा चौथ का व्रत परंपरागत रूप से किसे अर्घ्य देकर खोला जाता है?","options":["उगते सूर्य को","चंद्रमा को","डूबते सूर्य को","ध्रुव तारे को"],"explanation":"चाँद निकलने पर करवे के जल से चंद्रमा को अर्घ्य दिया जाता है और फिर व्रत खोला जाता है।"},
    {"stem":"ਕਰਵਾ ਚੌਥ ਦਾ ਵਰਤ ਰਵਾਇਤੀ ਤੌਰ ’ਤੇ ਕਿਸ ਨੂੰ ਅਰਘ ਦੇ ਕੇ ਖੋਲ੍ਹਿਆ ਜਾਂਦਾ ਹੈ?","options":["ਚੜ੍ਹਦੇ ਸੂਰਜ ਨੂੰ","ਚੰਦਰਮਾ ਨੂੰ","ਡੁੱਬਦੇ ਸੂਰਜ ਨੂੰ","ਧਰੂ ਤਾਰੇ ਨੂੰ"],"explanation":"ਚੰਦ ਚੜ੍ਹਨ ਮਗਰੋਂ ਕਰਵੇ ਦੇ ਪਾਣੀ ਨਾਲ ਚੰਦ ਨੂੰ ਅਰਘ ਦੇ ਕੇ ਵਰਤ ਖੋਲ੍ਹਿਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A9%B0%E0%A8%97%E0%A8%B0%E0%A8%BE%E0%A8%82%E0%A8%A6
  G("PGK-001-GAP-125","festivals","Medium",0,
    {"stem":"In the Bikrami calendar, what is the Punjabi name for the first day of a solar month?","options":["Sangrand","Massia","Punnia","Ikadashi"],"explanation":"Sangrand marks the sun’s entry into a new zodiac sign and the beginning of a solar month."},
    {"stem":"बिक्रमीय कैलेंडर में सौर महीने का पहला दिन पंजाबी में क्या कहलाता है?","options":["संगरांद","अमावस्या","पूर्णिमा","एकादशी"],"explanation":"सूर्य के नई राशि में प्रवेश से सौर महीना शुरू होता है। इसे संगरांद कहते हैं।"},
    {"stem":"ਬਿਕਰਮੀ ਕੈਲੰਡਰ ਅਨੁਸਾਰ ਦੇਸੀ ਸੂਰਜੀ ਮਹੀਨੇ ਦੇ ਪਹਿਲੇ ਦਿਨ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਸੰਗਰਾਂਦ","ਮੱਸਿਆ","ਪੁੰਨਿਆ","ਇਕਾਦਸ਼ੀ"],"explanation":"ਸੂਰਜ ਦੇ ਇੱਕ ਰਾਸ਼ੀ ਤੋਂ ਦੂਜੀ ਵਿੱਚ ਪ੍ਰਵੇਸ਼ ਕਰਨ ਨਾਲ ਨਵਾਂ ਸੂਰਜੀ ਮਹੀਨਾ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਇਹ ਦਿਨ ਸੰਗਰਾਂਦ ਅਖਵਾਉਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A4%E0%A8%BF%E0%A8%89%E0%A8%B9%E0%A8%BE%E0%A8%B0
  G("PGK-001-GAP-126","festivals","Hard",2,
    {"stem":"In which Punjabi months do the two main Navratri observances begin?","options":["Vaisakh and Kattak","Jeth and Maghar","Chet and Assu","Sawan and Magh"],"explanation":"The two observances begin on the first lunar day of Chet and Assu respectively."},
    {"stem":"पंजाब में दो मुख्य नवरात्र किन देसी महीनों में शुरू होते हैं?","options":["बैसाख और कार्तिक","जेठ और मघहर","चैत और अस्सू","सावन और माघ"],"explanation":"एक नवरात्र चैत की प्रतिपदा से और दूसरा अस्सू की प्रतिपदा से शुरू होता है।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ਸਾਲ ਦੇ ਦੋ ਮੁੱਖ ਨਰਾਤੇ ਕਿਹੜੇ ਦੇਸੀ ਮਹੀਨਿਆਂ ਵਿੱਚ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ?","options":["ਵਿਸਾਖ ਤੇ ਕੱਤਕ","ਜੇਠ ਤੇ ਮੱਘਰ","ਚੇਤ ਤੇ ਅੱਸੂ","ਸਾਉਣ ਤੇ ਮਾਘ"],"explanation":"ਇੱਕ ਵਾਰ ਨਰਾਤੇ ਚੇਤ ਦੀ ਏਕਮ ਤੋਂ ਅਤੇ ਦੂਜੀ ਵਾਰ ਅੱਸੂ ਦੀ ਏਕਮ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ।"}),
  // https://new.sgpc.net/gurpurbs/
  G("PGK-001-GAP-127","festivals","Medium",1,
    {"stem":"Who traditionally leads a Nagar Kirtan during a Gurpurab?","options":["A group of ragis","The Panj Pyare","A group of dhadis","A gatka team"],"explanation":"The Panj Pyare lead the procession. The congregation follows the palanquin bearing Sri Guru Granth Sahib."},
    {"stem":"गुरपर्व पर नगर कीर्तन की अगुवाई परंपरागत रूप से कौन करता है?","options":["रागी जत्था","पंज प्यारे","ढाडी जत्था","गतका दल"],"explanation":"पंज प्यारे नगर कीर्तन की अगुवाई करते हैं। संगत श्री गुरु ग्रंथ साहिब जी की पालकी के पीछे चलती है।"},
    {"stem":"ਗੁਰਪੁਰਬ ਮੌਕੇ ਸਜਾਏ ਜਾਂਦੇ ਨਗਰ ਕੀਰਤਨ ਦੀ ਅਗਵਾਈ ਰਵਾਇਤੀ ਤੌਰ ’ਤੇ ਕੌਣ ਕਰਦਾ ਹੈ?","options":["ਰਾਗੀ ਜਥਾ","ਪੰਜ ਪਿਆਰੇ","ਢਾਡੀ ਜਥਾ","ਗਤਕਾ ਦਲ"],"explanation":"ਪੰਜ ਪਿਆਰੇ ਨਗਰ ਕੀਰਤਨ ਦੀ ਅਗਵਾਈ ਕਰਦੇ ਹਨ। ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੀ ਪਾਲਕੀ ਪਿੱਛੇ ਸੰਗਤ ਚੱਲਦੀ ਹੈ।"}),
  // https://new.sgpc.net/first-parkash-gurpurb-of-sri-guru-granth-sahib-celebrated-at-sachkhand-sri-harmandir-sahib/
  G("PGK-001-GAP-128","festivals","Medium",0,
    {"stem":"What is the uninterrupted reading of Sri Guru Granth Sahib from beginning to end, often held for a Gurpurab, called?","options":["Akhand Path","Sahaj Path","Kirtan","Katha"],"explanation":"Readers take turns so that the recitation continues without a break."},
    {"stem":"गुरपर्व पर श्री गुरु ग्रंथ साहिब जी के आरंभ से अंत तक निरंतर किए गए पाठ को क्या कहते हैं?","options":["अखंड पाठ","सहज पाठ","कीर्तन","कथा"],"explanation":"अखंड पाठ में पाठ करने वाले बारी-बारी से पढ़ते हैं ताकि पाठ बिना रुके चलता रहे।"},
    {"stem":"ਗੁਰਪੁਰਬ ਮੌਕੇ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੇ ਆਰੰਭ ਤੋਂ ਅੰਤ ਤੱਕ ਬਿਨਾਂ ਰੁਕੇ ਕੀਤੇ ਪਾਠ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਅਖੰਡ ਪਾਠ","ਸਹਿਜ ਪਾਠ","ਕੀਰਤਨ","ਕਥਾ"],"explanation":"ਅਖੰਡ ਪਾਠ ਵਿੱਚ ਪਾਠੀ ਵਾਰੀ ਸਿਰ ਪਾਠ ਕਰਦੇ ਹਨ ਤੇ ਪਾਠ ਦੀ ਲੜੀ ਟੁੱਟਣ ਨਹੀਂ ਦਿੰਦੇ।"}),
  // https://www.utsav.gov.in/public/view-event/chappar-mela-ludhiana-1
  G("PGK-001-GAP-129","regionalFairs","Easy",2,
    {"stem":"Which well-known fair in Ludhiana district honours Gugga Pir?","options":["Jarag Fair","Roshni Fair","Chhapar Fair","Baba Sodal Fair"],"explanation":"The village of Chhapar hosts the annual fair in honour of Gugga Pir."},
    {"stem":"लुधियाना ज़िले में गुग्गा पीर की याद में कौन-सा प्रसिद्ध मेला लगता है?","options":["जरग का मेला","रोशनी का मेला","छपार का मेला","बाबा सोढल का मेला"],"explanation":"छपार गाँव में हर वर्ष गुग्गा पीर की याद में मेला लगता है।"},
    {"stem":"ਲੁਧਿਆਣਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਗੁੱਗਾ ਪੀਰ ਦੀ ਯਾਦ ਵਿੱਚ ਕਿਹੜਾ ਪ੍ਰਸਿੱਧ ਮੇਲਾ ਲੱਗਦਾ ਹੈ?","options":["ਜਰਗ ਦਾ ਮੇਲਾ","ਰੌਸ਼ਨੀ ਦਾ ਮੇਲਾ","ਛਪਾਰ ਦਾ ਮੇਲਾ","ਬਾਬਾ ਸੋਢਲ ਦਾ ਮੇਲਾ"],"explanation":"ਛਪਾਰ ਪਿੰਡ ਵਿੱਚ ਗੁੱਗਾ ਪੀਰ ਦੀ ਯਾਦ ਵਿੱਚ ਹਰ ਸਾਲ ਮੇਲਾ ਲੱਗਦਾ ਹੈ।"}),
  // https://www.utsav.gov.in/public/view-event/jarag-mela
  G("PGK-001-GAP-130","regionalFairs","Medium",0,
    {"stem":"Which fair in Ludhiana district is associated with the worship of Sheetala Mata?","options":["Jarag Fair","Chhapar Fair","Baba Sodal Fair","Roshni Fair"],"explanation":"Devotees honour Sheetala Mata at the Jarag fair."},
    {"stem":"लुधियाना ज़िले का कौन-सा मेला माता शीतला की पूजा से जुड़ा है?","options":["जरग का मेला","छपार का मेला","बाबा सोढल का मेला","रोशनी का मेला"],"explanation":"जरग के मेले में श्रद्धालु माता शीतला की पूजा करते हैं।"},
    {"stem":"ਮਾਤਾ ਸ਼ੀਤਲਾ ਦੀ ਪੂਜਾ ਨਾਲ ਲੁਧਿਆਣਾ ਜ਼ਿਲ੍ਹੇ ਦਾ ਕਿਹੜਾ ਮੇਲਾ ਸਬੰਧਤ ਹੈ?","options":["ਜਰਗ ਦਾ ਮੇਲਾ","ਛਪਾਰ ਦਾ ਮੇਲਾ","ਬਾਬਾ ਸੋਢਲ ਦਾ ਮੇਲਾ","ਰੌਸ਼ਨੀ ਦਾ ਮੇਲਾ"],"explanation":"ਜਰਗ ਦੇ ਮੇਲੇ ਵਿੱਚ ਸ਼ਰਧਾਲੂ ਮਾਤਾ ਸ਼ੀਤਲਾ ਦੀ ਪੂਜਾ ਕਰਦੇ ਹਨ।"}),
  // https://www.utsav.gov.in/view-event/roshni-mela-1
  G("PGK-001-GAP-131","regionalFairs","Medium",1,
    {"stem":"Where is the Roshni fair held in honour of Pir Abdul Qadir?","options":["Faridkot","Jagraon","Kalanaur","Longowal"],"explanation":"Lamps are lit at the Pir’s shrine in Jagraon during the fair."},
    {"stem":"पीर अब्दुल कादिर की याद में रोशनी का मेला कहाँ लगता है?","options":["फ़रीदकोट","जगराओं","कलानौर","लौंगोवाल"],"explanation":"जगराओं में इस मेले के अवसर पर पीर की दरगाह पर दीये जलाए जाते हैं।"},
    {"stem":"ਪੀਰ ਅਬਦੁਲ ਕਾਦਰ ਦੀ ਯਾਦ ਵਿੱਚ ਰੌਸ਼ਨੀ ਦਾ ਮੇਲਾ ਕਿੱਥੇ ਲੱਗਦਾ ਹੈ?","options":["ਫ਼ਰੀਦਕੋਟ","ਜਗਰਾਉਂ","ਕਲਾਨੌਰ","ਲੌਂਗੋਵਾਲ"],"explanation":"ਜਗਰਾਉਂ ਵਿੱਚ ਇਸ ਮੇਲੇ ਵੇਲੇ ਪੀਰ ਦੀ ਦਰਗਾਹ ਉੱਤੇ ਦੀਵੇ ਜਗਾਏ ਜਾਂਦੇ ਹਨ।"}),
  // https://www.utsav.gov.in/view-event/roshni-mela-1
  G("PGK-001-GAP-132","regionalFairs","Hard",0,
    {"stem":"In which Punjabi month is Jagraon’s Roshni fair held?","options":["Phagun","Bhadon","Kattak","Sawan"],"explanation":"The traditional dates run from the fourteenth to the sixteenth of Phagun."},
    {"stem":"जगराओं का रोशनी मेला किस देसी महीने में लगता है?","options":["फागुन","भादों","कार्तिक","सावन"],"explanation":"यह मेला परंपरागत रूप से फागुन की चौदह से सोलह तारीख तक लगता है।"},
    {"stem":"ਜਗਰਾਉਂ ਦਾ ਰੌਸ਼ਨੀ ਮੇਲਾ ਕਿਹੜੇ ਦੇਸੀ ਮਹੀਨੇ ਵਿੱਚ ਲੱਗਦਾ ਹੈ?","options":["ਫੱਗਣ","ਭਾਦੋਂ","ਕੱਤਕ","ਸਾਉਣ"],"explanation":"ਇਹ ਮੇਲਾ ਰਵਾਇਤੀ ਤੌਰ ’ਤੇ ਫੱਗਣ ਦੀ ਚੌਦਾਂ ਤੋਂ ਸੋਲਾਂ ਤਾਰੀਖ਼ ਤੱਕ ਲੱਗਦਾ ਹੈ।"}),
  // https://www.incredibleindia.gov.in/en/festivals-and-events/punjab/baba-sheikh-farid-agman-diwas-faridkot
  G("PGK-001-GAP-133","regionalFairs","Easy",1,
    {"stem":"Which city celebrates the arrival of Baba Sheikh Farid with an annual festival?","options":["Jagraon","Faridkot","Bathinda","Patiala"],"explanation":"The Faridkot celebrations include prayers at Gurdwara Tilla Baba Farid."},
    {"stem":"बाबा शेख़ फ़रीद का आगमन पर्व पंजाब के किस शहर में मनाया जाता है?","options":["जगराओं","फ़रीदकोट","बठिंडा","पटियाला"],"explanation":"फ़रीदकोट में इस अवसर पर गुरुद्वारा टिल्ला बाबा फ़रीद में पाठ और अरदास होती है।"},
    {"stem":"ਬਾਬਾ ਸ਼ੇਖ਼ ਫ਼ਰੀਦ ਦਾ ਆਗਮਨ ਪੁਰਬ ਪੰਜਾਬ ਦੇ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ?","options":["ਜਗਰਾਉਂ","ਫ਼ਰੀਦਕੋਟ","ਬਠਿੰਡਾ","ਪਟਿਆਲਾ"],"explanation":"ਫ਼ਰੀਦਕੋਟ ਵਿੱਚ ਆਗਮਨ ਪੁਰਬ ਦੇ ਸਮਾਗਮਾਂ ਵਿੱਚ ਗੁਰਦੁਆਰਾ ਟਿੱਲਾ ਬਾਬਾ ਫ਼ਰੀਦ ਵਿਖੇ ਪਾਠ ਤੇ ਅਰਦਾਸ ਹੁੰਦੇ ਹਨ।"}),
  // https://sangrur.nic.in/fairs-and-festivals/
  G("PGK-001-GAP-134","regionalFairs","Hard",1,
    {"stem":"Where in Sangrur district is the fair commemorating the martyrdom of Bhai Mani Singh held?","options":["Sunam","Longowal","Dhuri","Bhawanigarh"],"explanation":"The three-day gathering takes place at Gurdwara Bhai Mani Singh in Longowal."},
    {"stem":"संगरूर ज़िले में भाई मनी सिंह जी की शहादत की याद में मेला कहाँ लगता है?","options":["सुनाम","लौंगोवाल","धूरी","भवानीगढ़"],"explanation":"लौंगोवाल के गुरुद्वारा भाई मनी सिंह में तीन दिन का शहीदी मेला लगता है।"},
    {"stem":"ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ ਦੀ ਸ਼ਹੀਦੀ ਦੀ ਯਾਦ ਵਿੱਚ ਮੇਲਾ ਕਿੱਥੇ ਲੱਗਦਾ ਹੈ?","options":["ਸੁਨਾਮ","ਲੌਂਗੋਵਾਲ","ਧੂਰੀ","ਭਵਾਨੀਗੜ੍ਹ"],"explanation":"ਲੌਂਗੋਵਾਲ ਵਿਖੇ ਗੁਰਦੁਆਰਾ ਭਾਈ ਮਨੀ ਸਿੰਘ ਵਿੱਚ ਤਿੰਨ ਦਿਨਾਂ ਦਾ ਸ਼ਹੀਦੀ ਮੇਲਾ ਲੱਗਦਾ ਹੈ।"}),
  // https://gurdaspur.nic.in/fair-and-festivals/
  G("PGK-001-GAP-135","regionalFairs","Hard",1,
    {"stem":"Where in Gurdaspur district is the Shivratri fair at Mahakaleshwar Temple held?","options":["Batala","Kalanaur","Dinanagar","Qadian"],"explanation":"The temple in Kalanaur hosts this annual Shivratri gathering."},
    {"stem":"गुरदासपुर ज़िले में महाकालेश्वर मंदिर का शिवरात्रि मेला कहाँ लगता है?","options":["बटाला","कलानौर","दीनानगर","कादियाँ"],"explanation":"कलानौर के महाकालेश्वर मंदिर में शिवरात्रि का वार्षिक मेला लगता है।"},
    {"stem":"ਗੁਰਦਾਸਪੁਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਮਹਾਕਾਲੇਸ਼ਵਰ ਮੰਦਰ ਦਾ ਸ਼ਿਵਰਾਤਰੀ ਮੇਲਾ ਕਿੱਥੇ ਲੱਗਦਾ ਹੈ?","options":["ਬਟਾਲਾ","ਕਲਾਨੌਰ","ਦੀਨਾਨਗਰ","ਕਾਦੀਆਂ"],"explanation":"ਕਲਾਨੌਰ ਦੇ ਮਹਾਕਾਲੇਸ਼ਵਰ ਮੰਦਰ ਵਿੱਚ ਸ਼ਿਵਰਾਤਰੀ ਮੌਕੇ ਸਾਲਾਨਾ ਮੇਲਾ ਲੱਗਦਾ ਹੈ।"}),
  // https://www.utsav.gov.in/view-event/shaheedi-jormela-sri-chamkaur-sahib
  G("PGK-001-GAP-136","regionalFairs","Medium",3,
    {"stem":"Which town hosts the Shaheedi Jor Mela at Gurdwara Sri Katalgarh Sahib?","options":["Fatehgarh Sahib","Anandpur Sahib","Muktsar Sahib","Chamkaur Sahib"],"explanation":"The gathering at Chamkaur Sahib commemorates those who died in the Battle of Chamkaur."},
    {"stem":"गुरुद्वारा श्री कतलगढ़ साहिब का शहीदी जोड़ मेला किस नगर में लगता है?","options":["श्री फ़तेहगढ़ साहिब","श्री आनंदपुर साहिब","श्री मुक्तसर साहिब","श्री चमकौर साहिब"],"explanation":"यह गुरुद्वारा श्री चमकौर साहिब में है। यहाँ चमकौर की लड़ाई के शहीदों को याद किया जाता है।"},
    {"stem":"ਗੁਰਦੁਆਰਾ ਸ੍ਰੀ ਕਤਲਗੜ੍ਹ ਸਾਹਿਬ ਵਿਖੇ ਲੱਗਣ ਵਾਲਾ ਸ਼ਹੀਦੀ ਜੋੜ ਮੇਲਾ ਕਿਹੜੇ ਸ਼ਹਿਰ ਨਾਲ ਸਬੰਧਤ ਹੈ?","options":["ਸ੍ਰੀ ਫ਼ਤਹਿਗੜ੍ਹ ਸਾਹਿਬ","ਸ੍ਰੀ ਅਨੰਦਪੁਰ ਸਾਹਿਬ","ਸ੍ਰੀ ਮੁਕਤਸਰ ਸਾਹਿਬ","ਸ੍ਰੀ ਚਮਕੌਰ ਸਾਹਿਬ"],"explanation":"ਇਹ ਗੁਰਦੁਆਰਾ ਸ੍ਰੀ ਚਮਕੌਰ ਸਾਹਿਬ ਵਿੱਚ ਹੈ। ਇੱਥੇ ਚਮਕੌਰ ਦੀ ਜੰਗ ਦੇ ਸ਼ਹੀਦਾਂ ਨੂੰ ਯਾਦ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।"}),
  // https://www.utsav.gov.in/view-event/jor-mela-baba-bakala
  G("PGK-001-GAP-137","regionalFairs","Medium",1,
    {"stem":"Which town’s Jor Mela recalls Makhan Shah Lubana identifying the ninth Sikh Guru?","options":["Talwandi Sabo","Baba Bakala","Chamkaur Sahib","Jaito"],"explanation":"Makhan Shah Lubana recognised Guru Tegh Bahadur at Baba Bakala."},
    {"stem":"मक्खन शाह लुबाणा द्वारा नौवें गुरु की पहचान करने की घटना किस स्थान के जोड़ मेले से जुड़ी है?","options":["तलवंडी साबो","बाबा बकाला","श्री चमकौर साहिब","जैतो"],"explanation":"बाबा बकाला में मक्खन शाह लुबाणा ने गुरु तेग बहादुर जी को पहचाना था।"},
    {"stem":"ਮੱਖਣ ਸ਼ਾਹ ਲੁਬਾਣਾ ਵੱਲੋਂ ਨੌਵੇਂ ਗੁਰੂ ਦੀ ਪਛਾਣ ਕਰਨ ਦੀ ਘਟਨਾ ਕਿਸ ਥਾਂ ਦੇ ਜੋੜ ਮੇਲੇ ਨਾਲ ਜੁੜੀ ਹੈ?","options":["ਤਲਵੰਡੀ ਸਾਬੋ","ਬਾਬਾ ਬਕਾਲਾ","ਸ੍ਰੀ ਚਮਕੌਰ ਸਾਹਿਬ","ਜੈਤੋ"],"explanation":"ਇਹ ਘਟਨਾ ਬਾਬਾ ਬਕਾਲਾ ਨਾਲ ਸਬੰਧਤ ਹੈ। ਇੱਥੇ ਮੱਖਣ ਸ਼ਾਹ ਲੁਬਾਣਾ ਨੇ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੂੰ ਪਛਾਣਿਆ ਸੀ।"}),
  // https://www.incredibleindia.gov.in/en/festivals-and-events/punjab/vaisakhi-mela-bathinda-april
  G("PGK-001-GAP-138","regionalFairs","Easy",3,
    {"stem":"Where in Bathinda district is the Vaisakhi fair at Takht Sri Damdama Sahib held?","options":["Rampura Phul","Maur Mandi","Goniana Mandi","Talwandi Sabo"],"explanation":"The Takht in Talwandi Sabo draws a large gathering for Vaisakhi."},
    {"stem":"बठिंडा ज़िले में तख़्त श्री दमदमा साहिब का बैसाखी मेला कहाँ लगता है?","options":["रामपुरा फूल","मौड़ मंडी","गोनियाना मंडी","तलवंडी साबो"],"explanation":"तख़्त श्री दमदमा साहिब तलवंडी साबो में है। बैसाखी पर यहाँ बड़ी संख्या में श्रद्धालु आते हैं।"},
    {"stem":"ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਤਖ਼ਤ ਸ੍ਰੀ ਦਮਦਮਾ ਸਾਹਿਬ ਦਾ ਵਿਸਾਖੀ ਮੇਲਾ ਕਿੱਥੇ ਲੱਗਦਾ ਹੈ?","options":["ਰਾਮਪੁਰਾ ਫੂਲ","ਮੌੜ ਮੰਡੀ","ਗੋਨਿਆਣਾ ਮੰਡੀ","ਤਲਵੰਡੀ ਸਾਬੋ"],"explanation":"ਤਖ਼ਤ ਸ੍ਰੀ ਦਮਦਮਾ ਸਾਹਿਬ ਤਲਵੰਡੀ ਸਾਬੋ ਵਿੱਚ ਹੈ। ਵਿਸਾਖੀ ਮੌਕੇ ਇੱਥੇ ਵੱਡਾ ਇਕੱਠ ਹੁੰਦਾ ਹੈ।"}),
  // https://utsav.gov.in/view-event/bathinda-virasat-mela-1
  G("PGK-001-GAP-139","regionalFairs","Hard",1,
    {"stem":"Which city’s heritage fair uses a specially created village called Jaipalgarh?","options":["Patiala","Bathinda","Faridkot","Ludhiana"],"explanation":"Bathinda’s heritage fair recreates traditional village life and folk arts at Jaipalgarh."},
    {"stem":"जयपालगढ़ गाँव में लगने वाला विरासती मेला किस शहर से जुड़ा है?","options":["पटियाला","बठिंडा","फ़रीदकोट","लुधियाना"],"explanation":"बठिंडा के विरासती मेले के लिए बनाए गए जयपालगढ़ गाँव में पुरानी लोककलाओं और रीति-रिवाजों की झलक मिलती है।"},
    {"stem":"ਜੈਪਾਲਗੜ੍ਹ ਪਿੰਡ ਵਿੱਚ ਲੱਗਣ ਵਾਲਾ ਵਿਰਾਸਤੀ ਮੇਲਾ ਕਿਸ ਸ਼ਹਿਰ ਨਾਲ ਸਬੰਧਤ ਹੈ?","options":["ਪਟਿਆਲਾ","ਬਠਿੰਡਾ","ਫ਼ਰੀਦਕੋਟ","ਲੁਧਿਆਣਾ"],"explanation":"ਬਠਿੰਡੇ ਦੇ ਵਿਰਾਸਤੀ ਮੇਲੇ ਲਈ ਬਣਾਏ ਜੈਪਾਲਗੜ੍ਹ ਪਿੰਡ ਵਿੱਚ ਪੁਰਾਣੀਆਂ ਲੋਕ ਕਲਾਵਾਂ ਤੇ ਰਸਮਾਂ ਦੀ ਝਲਕ ਵਿਖਾਈ ਜਾਂਦੀ ਹੈ।"}),
  // https://www.utsav.gov.in/public/view-event/chappar-mela-ludhiana-1
  G("PGK-001-GAP-140","regionalFairs","Medium",2,
    {"stem":"In which Punjabi month is the Chhapar fair traditionally held?","options":["Phagun","Kattak","Bhadon","Chet"],"explanation":"The fair in honour of Gugga Pir falls in Bhadon."},
    {"stem":"छपार का मेला परंपरागत रूप से किस महीने में लगता है?","options":["फागुन","कार्तिक","भादों","चैत"],"explanation":"गुग्गा पीर की याद में छपार का मेला भादों में लगता है।"},
    {"stem":"ਛਪਾਰ ਦਾ ਮੇਲਾ ਰਵਾਇਤੀ ਤੌਰ ’ਤੇ ਕਿਹੜੇ ਮਹੀਨੇ ਵਿੱਚ ਲੱਗਦਾ ਹੈ?","options":["ਫੱਗਣ","ਕੱਤਕ","ਭਾਦੋਂ","ਚੇਤ"],"explanation":"ਗੁੱਗਾ ਪੀਰ ਦੀ ਯਾਦ ਵਿੱਚ ਲੱਗਣ ਵਾਲਾ ਛਪਾਰ ਦਾ ਮੇਲਾ ਭਾਦੋਂ ਵਿੱਚ ਆਉਂਦਾ ਹੈ।"}),
  // https://faridkot.dcourts.gov.in/about-department/history/
  G("PGK-001-GAP-141","regionalFairs","Medium",2,
    {"stem":"Where is the annual fair held on the tenth of Phagun at Gurdwara Tibbi Sahib in memory of the martyrs of a morcha?","options":["Chamkaur Sahib","Fatehgarh Sahib","Jaito","Muktsar Sahib"],"explanation":"The gathering at Jaito remembers those who died during the Jaito Morcha."},
    {"stem":"दस फागुन को गुरुद्वारा टिब्बी साहिब में मोर्चे के शहीदों की याद में मेला कहाँ लगता है?","options":["श्री चमकौर साहिब","श्री फ़तेहगढ़ साहिब","जैतो","श्री मुक्तसर साहिब"],"explanation":"जैतो मोर्चे के शहीदों की याद में यहाँ हर साल दस फागुन को शहीदी जोड़ मेला लगता है।"},
    {"stem":"ਮੋਰਚੇ ਦੇ ਸ਼ਹੀਦਾਂ ਦੀ ਯਾਦ ਵਿੱਚ ਦਸ ਫੱਗਣ ਨੂੰ ਕਿਸ ਕਸਬੇ ਦੇ ਗੁਰਦੁਆਰਾ ਟਿੱਬੀ ਸਾਹਿਬ ਵਿਖੇ ਮੇਲਾ ਲੱਗਦਾ ਹੈ?","options":["ਸ੍ਰੀ ਚਮਕੌਰ ਸਾਹਿਬ","ਸ੍ਰੀ ਫ਼ਤਹਿਗੜ੍ਹ ਸਾਹਿਬ","ਜੈਤੋ","ਸ੍ਰੀ ਮੁਕਤਸਰ ਸਾਹਿਬ"],"explanation":"ਜੈਤੋ ਦੇ ਮੋਰਚੇ ਦੇ ਸ਼ਹੀਦਾਂ ਦੀ ਯਾਦ ਵਿੱਚ ਹਰ ਸਾਲ ਦਸ ਫੱਗਣ ਨੂੰ ਇੱਥੇ ਸ਼ਹੀਦੀ ਜੋੜ ਮੇਲਾ ਲੱਗਦਾ ਹੈ।"}),
  // https://adaamritsar.gov.in/sites/default/files/documents/FGS_report.pdf#page=111
  G("PGK-001-GAP-142","regionalFairs","Hard",3,
    {"stem":"Which Sufi saint is commemorated at the Urs of Rauza Sharif in Sirhind?","options":["Sheikh Farid","Shah Hussain","Bulleh Shah","Sheikh Ahmad Sirhindi"],"explanation":"Rauza Sharif is the shrine of Sheikh Ahmad Sirhindi, also known as Mujaddid Alf Sani."},
    {"stem":"सरहिंद के रोज़ा शरीफ़ में किस सूफ़ी संत की याद में उर्स मनाया जाता है?","options":["शेख़ फ़रीद","शाह हुसैन","बुल्ले शाह","शेख़ अहमद सरहिंदी"],"explanation":"रोज़ा शरीफ़ शेख़ अहमद सरहिंदी की दरगाह है। उन्हें मुजद्दिद अल्फ़ सानी भी कहते हैं।"},
    {"stem":"ਸਰਹਿੰਦ ਦੇ ਰੌਜ਼ਾ ਸ਼ਰੀਫ਼ ਵਿਖੇ ਕਿਸ ਸੂਫ਼ੀ ਸੰਤ ਦੀ ਯਾਦ ਵਿੱਚ ਉਰਸ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ?","options":["ਸ਼ੇਖ਼ ਫ਼ਰੀਦ","ਸ਼ਾਹ ਹੁਸੈਨ","ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ","ਸ਼ੇਖ਼ ਅਹਿਮਦ ਸਰਹਿੰਦੀ"],"explanation":"ਰੌਜ਼ਾ ਸ਼ਰੀਫ਼ ਸ਼ੇਖ਼ ਅਹਿਮਦ ਸਰਹਿੰਦੀ ਦੀ ਦਰਗਾਹ ਹੈ। ਉਨ੍ਹਾਂ ਨੂੰ ਮੁਜੱਦਦ ਅਲਫ਼ ਸਾਨੀ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"}),
  // https://www.incredibleindia.gov.in/en/festivals-and-events/punjab/harivallabh-sangeet-sammelan-jalandhar
  G("PGK-001-GAP-143","regionalFairs","Medium",0,
    {"stem":"What is the main aim of the Harivallabh Sangeet Sammelan in Jalandhar?","options":["Promoting classical music","Holding folk theatre contests","Selecting kavishari groups","Training folk dancers"],"explanation":"The gathering at Devi Talab promotes Indian classical music."},
    {"stem":"जालंधर के हरिवल्लभ संगीत सम्मेलन का मुख्य उद्देश्य क्या है?","options":["शास्त्रीय संगीत को बढ़ावा देना","लोकनाट्य प्रतियोगिताएँ कराना","कवीशरी के जत्थे चुनना","लोकनृत्य का प्रशिक्षण देना"],"explanation":"देवी तालाब में होने वाला यह सम्मेलन भारतीय शास्त्रीय संगीत के प्रचार के लिए प्रसिद्ध है।"},
    {"stem":"ਜਲੰਧਰ ਦੇ ਹਰਬੱਲਭ ਸੰਗੀਤ ਸੰਮੇਲਨ ਦਾ ਮੁੱਖ ਉਦੇਸ਼ ਕੀ ਹੈ?","options":["ਸ਼ਾਸਤਰੀ ਸੰਗੀਤ ਨੂੰ ਉਤਸ਼ਾਹ ਦੇਣਾ","ਲੋਕ ਨਾਟਕਾਂ ਦੇ ਮੁਕਾਬਲੇ ਕਰਵਾਉਣਾ","ਕਵੀਸ਼ਰੀ ਦੇ ਜਥਿਆਂ ਦੀ ਚੋਣ ਕਰਨੀ","ਲੋਕ ਨਾਚਾਂ ਦੀ ਸਿਖਲਾਈ ਦੇਣੀ"],"explanation":"ਦੇਵੀ ਤਲਾਬ ਵਿਖੇ ਹੋਣ ਵਾਲਾ ਇਹ ਸੰਮੇਲਨ ਭਾਰਤੀ ਸ਼ਾਸਤਰੀ ਸੰਗੀਤ ਦੇ ਪ੍ਰਚਾਰ ਲਈ ਪ੍ਰਸਿੱਧ ਹੈ।"}),
  // https://newsonair.gov.in/punjabs-kila-raipur-rural-olympics-begins-in-ludhiana/
  G("PGK-001-GAP-144","regionalFairs","Medium",2,
    {"stem":"Which race featured at the 2026 Kila Raipur Rural Olympics?","options":["Camel cart race","Boat race","Bullock cart race","Horse carriage race"],"explanation":"The 2026 programme included bullock cart races alongside hockey, kabaddi and athletics."},
    {"stem":"किला रायपुर के ग्रामीण ओलंपिक में वर्ष 2026 में कौन-सी दौड़ हुई?","options":["ऊँटगाड़ियों की","नावों की","बैलगाड़ियों की","ताँगों की"],"explanation":"वर्ष 2026 के खेल मेले में बैलगाड़ी दौड़ के साथ हॉकी, कबड्डी और एथलेटिक्स भी शामिल थे।"},
    {"stem":"ਕਿਲ੍ਹਾ ਰਾਏਪੁਰ ਦੀਆਂ ਪੇਂਡੂ ਓਲੰਪਿਕ ਖੇਡਾਂ ਵਿੱਚ ਸਾਲ 2026 ਦੌਰਾਨ ਕਿਹੜੀਆਂ ਦੌੜਾਂ ਕਰਵਾਈਆਂ ਗਈਆਂ?","options":["ਊਠ ਗੱਡੀਆਂ ਦੀਆਂ","ਕਿਸ਼ਤੀਆਂ ਦੀਆਂ","ਬਲਦ ਗੱਡੀਆਂ ਦੀਆਂ","ਟਾਂਗਿਆਂ ਦੀਆਂ"],"explanation":"ਸਾਲ 2026 ਦੇ ਖੇਡ ਮੇਲੇ ਵਿੱਚ ਬਲਦ ਗੱਡੀਆਂ ਦੀਆਂ ਦੌੜਾਂ ਦੇ ਨਾਲ ਹਾਕੀ, ਕਬੱਡੀ ਤੇ ਅਥਲੈਟਿਕਸ ਦੇ ਮੁਕਾਬਲੇ ਵੀ ਹੋਏ।"}),
  // https://www.utsav.gov.in/public/view-event/patiala-heritage-craft-festival
  G("PGK-001-GAP-145","regionalFairs","Hard",0,
    {"stem":"Which fair served as the model for the craft fair at the Patiala Heritage Festival?","options":["Surajkund Crafts Mela","Pushkar Fair","Sonepur Fair","Nauchandi Fair"],"explanation":"The Patiala craft fair was planned along the lines of the Surajkund Crafts Mela."},
    {"stem":"पटियाला विरासत उत्सव के शिल्प मेले की रूपरेखा किस प्रसिद्ध मेले पर आधारित है?","options":["सूरजकुंड शिल्प मेला","पुष्कर मेला","सोनपुर मेला","नौचंदी मेला"],"explanation":"पटियाला का शिल्प मेला सूरजकुंड के शिल्प मेले की तर्ज़ पर बनाया गया।"},
    {"stem":"ਪਟਿਆਲਾ ਵਿਰਾਸਤੀ ਮੇਲੇ ਦੇ ਸ਼ਿਲਪ ਮੇਲੇ ਦੀ ਰੂਪ-ਰੇਖਾ ਕਿਸ ਪ੍ਰਸਿੱਧ ਮੇਲੇ ਤੋਂ ਲਈ ਗਈ ਹੈ?","options":["ਸੂਰਜਕੁੰਡ ਸ਼ਿਲਪ ਮੇਲਾ","ਪੁਸ਼ਕਰ ਮੇਲਾ","ਸੋਨਪੁਰ ਮੇਲਾ","ਨੌਚੰਦੀ ਮੇਲਾ"],"explanation":"ਪਟਿਆਲੇ ਦੇ ਸ਼ਿਲਪ ਮੇਲੇ ਨੂੰ ਸੂਰਜਕੁੰਡ ਦੇ ਸ਼ਿਲਪ ਮੇਲੇ ਦੀ ਤਰਜ਼ ’ਤੇ ਉਲੀਕਿਆ ਗਿਆ।"}),
  // https://www.utsav.gov.in/public/view-event/kisan-mela
  G("PGK-001-GAP-146","regionalFairs","Hard",3,
    {"stem":"When did Punjab Agricultural University begin organising Kisan Melas?","options":["1962","1972","1977","1967"],"explanation":"The university started these fairs in Ludhiana in 1967 to demonstrate agricultural practices in the field."},
    {"stem":"पंजाब कृषि विश्वविद्यालय ने किसान मेलों की शुरुआत किस वर्ष की?","options":["1962","1972","1977","1967"],"explanation":"लुधियाना में विश्वविद्यालय ने 1967 में किसान मेले शुरू किए। इनमें खेतों में नई तकनीकों का प्रदर्शन होता है।"},
    {"stem":"ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਨੇ ਕਿਸਾਨ ਮੇਲੇ ਲਾਉਣ ਦੀ ਸ਼ੁਰੂਆਤ ਕਿਹੜੇ ਸਾਲ ਕੀਤੀ?","options":["1962","1972","1977","1967"],"explanation":"ਲੁਧਿਆਣਾ ਵਿਖੇ ਯੂਨੀਵਰਸਿਟੀ ਨੇ 1967 ਵਿੱਚ ਕਿਸਾਨ ਮੇਲਿਆਂ ਦੀ ਸ਼ੁਰੂਆਤ ਕੀਤੀ। ਇਨ੍ਹਾਂ ਵਿੱਚ ਖੇਤੀ ਦੇ ਨਵੇਂ ਤਰੀਕੇ ਖੇਤਾਂ ਵਿੱਚ ਵਿਖਾਏ ਜਾਂਦੇ ਹਨ।"}),
  // https://www.utsav.gov.in/public/view-event/kisan-mela
  G("PGK-001-GAP-147","regionalFairs","Medium",2,
    {"stem":"In which months does Punjab Agricultural University usually hold its two main Kisan Melas in Ludhiana?","options":["January and July","April and October","March and September","June and December"],"explanation":"The March and September fairs combine field demonstrations with agricultural exhibitions."},
    {"stem":"लुधियाना में पंजाब कृषि विश्वविद्यालय के दो प्रमुख किसान मेले सामान्यतः किन महीनों में लगते हैं?","options":["जनवरी और जुलाई","अप्रैल और अक्टूबर","मार्च और सितंबर","जून और दिसंबर"],"explanation":"लुधियाना में ये मेले आम तौर पर मार्च और सितंबर में लगते हैं। इनमें कृषि उपकरणों की प्रदर्शनी भी होती है।"},
    {"stem":"ਲੁਧਿਆਣਾ ਵਿੱਚ ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਦੇ ਦੋ ਮੁੱਖ ਕਿਸਾਨ ਮੇਲੇ ਆਮ ਤੌਰ ’ਤੇ ਕਿਹੜੇ ਮਹੀਨਿਆਂ ਵਿੱਚ ਲੱਗਦੇ ਹਨ?","options":["ਜਨਵਰੀ ਤੇ ਜੁਲਾਈ","ਅਪਰੈਲ ਤੇ ਅਕਤੂਬਰ","ਮਾਰਚ ਤੇ ਸਤੰਬਰ","ਜੂਨ ਤੇ ਦਸੰਬਰ"],"explanation":"ਲੁਧਿਆਣਾ ਦੇ ਕਿਸਾਨ ਮੇਲੇ ਆਮ ਤੌਰ ’ਤੇ ਮਾਰਚ ਤੇ ਸਤੰਬਰ ਵਿੱਚ ਲੱਗਦੇ ਹਨ। ਇੱਥੇ ਖੇਤੀ ਮਸ਼ੀਨਰੀ ਦੀ ਪ੍ਰਦਰਸ਼ਨੀ ਵੀ ਲਾਈ ਜਾਂਦੀ ਹੈ।"}),
  // https://censusindia.gov.in/nada/index.php/catalog/990/download/2974/DH_2011_0306_PART_A_DCHB_FATEHGARH_SAHIB.pdf#page=103
  G("PGK-001-GAP-148","regionalFairs","Medium",1,
    {"stem":"What is the annual gathering on the death anniversary of the Sufi saint at Rauza Sharif in Sirhind called?","options":["Agman Purab","Urs","Jor Mela","Nagar Kirtan"],"explanation":"An Urs marks the death anniversary of a Sufi saint at the shrine."},
    {"stem":"सरहिंद के रोज़ा शरीफ़ में सूफ़ी संत की बरसी पर लगने वाला वार्षिक मेला क्या कहलाता है?","options":["आगमन पर्व","उर्स","जोड़ मेला","नगर कीर्तन"],"explanation":"सूफ़ी संत की बरसी पर दरगाह में होने वाले सालाना आयोजन को उर्स कहते हैं।"},
    {"stem":"ਸਰਹਿੰਦ ਦੇ ਰੌਜ਼ਾ ਸ਼ਰੀਫ਼ ਵਿਖੇ ਸੂਫ਼ੀ ਸੰਤ ਦੀ ਬਰਸੀ ਮੌਕੇ ਲੱਗਣ ਵਾਲੇ ਸਾਲਾਨਾ ਮੇਲੇ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਆਗਮਨ ਪੁਰਬ","ਉਰਸ","ਜੋੜ ਮੇਲਾ","ਨਗਰ ਕੀਰਤਨ"],"explanation":"ਸੂਫ਼ੀ ਸੰਤ ਦੀ ਬਰਸੀ ਮੌਕੇ ਦਰਗਾਹ ਉੱਤੇ ਹੋਣ ਵਾਲਾ ਸਾਲਾਨਾ ਇਕੱਠ ਉਰਸ ਅਖਵਾਉਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A9%B1%E0%A8%A5
  G("PGK-001-GAP-149","socialCustoms","Easy",3,
    {"stem":"What is the traditional Punjabi term for a village meeting place where people gather to talk in their leisure time?","options":["Trinjan","Milni","Pangat","Satth"],"explanation":"The satth is a common space where villagers share news and discuss local matters."},
    {"stem":"पंजाब के गाँव में उस साझा जगह को क्या कहते हैं जहाँ लोग खाली समय में बैठकर बातचीत करते हैं?","options":["त्रिंजण","मिलनी","पंगत","सत्थ"],"explanation":"गाँव की सत्थ पर लोग मिलकर सुख-दुख और गाँव की बातें साझा करते हैं।"},
    {"stem":"ਪਿੰਡ ਦੀ ਉਸ ਸਾਂਝੀ ਥਾਂ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ ਜਿੱਥੇ ਲੋਕ ਵਿਹਲੇ ਵੇਲੇ ਬੈਠ ਕੇ ਗੱਲਾਂ ਕਰਦੇ ਹਨ?","options":["ਤ੍ਰਿੰਞਣ","ਮਿਲਣੀ","ਪੰਗਤ","ਸੱਥ"],"explanation":"ਪਿੰਡ ਦੀ ਸੱਥ ਵਿੱਚ ਲੋਕ ਮਿਲ ਬੈਠ ਕੇ ਸੁੱਖ-ਦੁੱਖ ਤੇ ਪਿੰਡ ਦੀਆਂ ਗੱਲਾਂ ਸਾਂਝੀਆਂ ਕਰਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A4%E0%A9%8D%E0%A8%B0%E0%A8%BF%E0%A9%B0%E0%A8%9E%E0%A8%A3
  G("PGK-001-GAP-150","socialCustoms","Easy",2,
    {"stem":"What is a gathering of women and girls who spin yarn together called in Punjabi?","options":["Satth","Pangat","Trinjan","Janj"],"explanation":"At a trinjan, women sat together and spun yarn on their spinning wheels."},
    {"stem":"चरखे पर सूत कातने के लिए जुटी महिलाओं और लड़कियों की टोली को पंजाबी में क्या कहते हैं?","options":["सत्थ","पंगत","त्रिंजण","जंज"],"explanation":"त्रिंजण में महिलाएँ साथ बैठकर चरखे पर सूत कातती थीं।"},
    {"stem":"ਰਲ ਕੇ ਚਰਖਾ ਕੱਤਣ ਬੈਠੀਆਂ ਕੁੜੀਆਂ ਤੇ ਔਰਤਾਂ ਦੇ ਇਕੱਠ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਸੱਥ","ਪੰਗਤ","ਤ੍ਰਿੰਞਣ","ਜੰਞ"],"explanation":"ਤ੍ਰਿੰਞਣ ਵਿੱਚ ਔਰਤਾਂ ਰਲ ਕੇ ਚਰਖੇ ਕੱਤਦੀਆਂ ਸਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A9%B0%E0%A8%A7%E0%A8%BE%E0%A8%B0%E0%A8%BE
  G("PGK-001-GAP-151","socialCustoms","Medium",0,
    {"stem":"What is the Punjabi term for a customary gift of clothes and sweets sent to a married daughter by her parents?","options":["Sandhara","Chhuchhak","Vari","Nanki chhakk"],"explanation":"A sandhara may contain clothing, jewellery or sweets. It can also come from the in-laws."},
    {"stem":"मायके से विवाहित बेटी को कपड़े और मिठाई आदि की सौगात भेजने के लिए कौन-सा पंजाबी शब्द प्रचलित है?","options":["संधारा","छूछक","वरी","नानकी छक्क"],"explanation":"कपड़े, गहने या मिठाई की ऐसी सौगात को संधारा कहते हैं। यह ससुराल से भी आ सकती है।"},
    {"stem":"ਪੇਕਿਆਂ ਵੱਲੋਂ ਵਿਆਹੀ ਧੀ ਨੂੰ ਭੇਜੀ ਕੱਪੜਿਆਂ ਤੇ ਮਠਿਆਈ ਦੀ ਸੁਗਾਤ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਸੰਧਾਰਾ","ਛੂਛਕ","ਵਰੀ","ਨਾਨਕੀ ਛੱਕ"],"explanation":"ਕੱਪੜੇ, ਗਹਿਣੇ ਜਾਂ ਮਠਿਆਈ ਦੀ ਅਜਿਹੀ ਸੁਗਾਤ ਨੂੰ ਸੰਧਾਰਾ ਕਹਿੰਦੇ ਹਨ। ਇਹ ਸਹੁਰਿਆਂ ਵੱਲੋਂ ਵੀ ਆ ਸਕਦਾ ਹੈ।"}),
  // https://ns2.punjabipedia.org/topic.aspx?txt=%E0%A8%B2%E0%A8%BE%E0%A8%97
  G("PGK-001-GAP-152","socialCustoms","Hard",0,
    {"stem":"In traditional Punjabi society, what was the customary payment for services at family ceremonies called?","options":["Laag","Bhaji","Niunda","Sandhara"],"explanation":"Laag was compensation for services rendered on occasions of celebration or mourning."},
    {"stem":"पुराने पंजाबी समाज में पारिवारिक समारोहों में काम करने वालों का पारंपरिक मेहनताना क्या कहलाता था?","options":["लाग","भाजी","निउंदा","संधारा"],"explanation":"सुख-दुख के अवसरों पर किए काम के बदले लागी को मिलने वाले पारिश्रमिक को लाग कहते थे।"},
    {"stem":"ਪੁਰਾਣੇ ਪੰਜਾਬੀ ਸਮਾਜ ਵਿੱਚ ਖ਼ੁਸ਼ੀ ਜਾਂ ਗ਼ਮੀ ਦੇ ਮੌਕੇ ਕੰਮ ਕਰਨ ਵਾਲਿਆਂ ਨੂੰ ਮਿਲਦਾ ਰਵਾਇਤੀ ਮਿਹਨਤਾਨਾ ਕੀ ਅਖਵਾਉਂਦਾ ਸੀ?","options":["ਲਾਗ","ਭਾਜੀ","ਨਿਉਂਦਾ","ਸੰਧਾਰਾ"],"explanation":"ਪਰਿਵਾਰਕ ਸਮਾਗਮ ਵਿੱਚ ਕੀਤੇ ਕੰਮ ਦੇ ਇਵਜ਼ ਵਿੱਚ ਲਾਗੀ ਨੂੰ ਦਿੱਤਾ ਮਿਹਨਤਾਨਾ ਲਾਗ ਅਖਵਾਉਂਦਾ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BF%E0%A8%89%E0%A8%82%E0%A8%A6%E0%A8%BE
  G("PGK-001-GAP-153","socialCustoms","Medium",3,
    {"stem":"What is the Punjabi term for a reciprocal monetary contribution from relatives at a wedding?","options":["Laag","Bhaji","Vari","Niunda"],"explanation":"Niunda is money contributed with the custom of returning the gesture at a future family celebration."},
    {"stem":"विवाह में रिश्तेदारों की ओर से आपसी लेन-देन के रूप में दी गई आर्थिक सहायता क्या कहलाती है?","options":["लाग","भाजी","वरी","निउंदा"],"explanation":"निउंदा वह राशि है जो रिश्तेदार देते हैं और उनके घर खुशी के अवसर पर लौटाई जाती है।"},
    {"stem":"ਵਿਆਹ ਵੇਲੇ ਅੰਗਾਂ-ਸਾਕਾਂ ਵੱਲੋਂ ਲੈਣ-ਦੇਣ ਦੇ ਰੂਪ ਵਿੱਚ ਦਿੱਤੀ ਮਾਲੀ ਸਹਾਇਤਾ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਲਾਗ","ਭਾਜੀ","ਵਰੀ","ਨਿਉਂਦਾ"],"explanation":"ਨਿਉਂਦਾ ਰਿਸ਼ਤੇਦਾਰਾਂ ਵੱਲੋਂ ਦਿੱਤੀ ਉਹ ਰਕਮ ਹੈ ਜੋ ਉਨ੍ਹਾਂ ਦੇ ਘਰ ਖ਼ੁਸ਼ੀ ਦੇ ਮੌਕੇ ਮੋੜੀ ਜਾਂਦੀ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AD%E0%A8%BE%E0%A8%9C%E0%A9%80
  G("PGK-001-GAP-154","socialCustoms","Medium",2,
    {"stem":"What is the Punjabi term for sweets distributed among community households on a wedding occasion?","options":["Laag","Niunda","Bhaji","Nanki chhakk"],"explanation":"In the context of a wedding, bhaji refers to the sweets shared with the community."},
    {"stem":"विवाह के अवसर पर बिरादरी में बाँटी जाने वाली मिठाई को पंजाबी में क्या कहते हैं?","options":["लाग","निउंदा","भाजी","नानकी छक्क"],"explanation":"विवाह के संदर्भ में भाजी का अर्थ घरों में बाँटी जाने वाली मिठाई है।"},
    {"stem":"ਵਿਆਹ ਮੌਕੇ ਭਾਈਚਾਰੇ ਵਿੱਚ ਵੰਡੀ ਜਾਣ ਵਾਲੀ ਮਠਿਆਈ ਨੂੰ ਪੰਜਾਬੀ ਵਿੱਚ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਲਾਗ","ਨਿਉਂਦਾ","ਭਾਜੀ","ਨਾਨਕੀ ਛੱਕ"],"explanation":"ਵਿਆਹ ਦੀਆਂ ਰਸਮਾਂ ਦੇ ਸੰਦਰਭ ਵਿੱਚ ਭਾਜੀ ਦਾ ਅਰਥ ਘਰਾਂ ਵਿੱਚ ਵੰਡੀ ਜਾਣ ਵਾਲੀ ਮਠਿਆਈ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B2%E0%A9%B0%E0%A8%97%E0%A8%B0
  G("PGK-001-GAP-155","socialCustoms","Easy",1,
    {"stem":"What is the term for a row of people seated together to share langar?","options":["Sangat","Pangat","Satth","Trinjan"],"explanation":"In a pangat, people sit together for a common meal regardless of social standing."},
    {"stem":"लंगर छकने के लिए पंक्ति में बैठे लोगों को क्या कहते हैं?","options":["संगत","पंगत","सत्थ","त्रिंजण"],"explanation":"पंगत में सभी लोग बिना भेदभाव के साथ बैठकर लंगर छकते हैं।"},
    {"stem":"ਲੰਗਰ ਛਕਣ ਲਈ ਕਤਾਰ ਵਿੱਚ ਬੈਠੇ ਲੋਕਾਂ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਸੰਗਤ","ਪੰਗਤ","ਸੱਥ","ਤ੍ਰਿੰਞਣ"],"explanation":"ਪੰਗਤ ਵਿੱਚ ਸਾਰੇ ਬਿਨਾਂ ਕਿਸੇ ਭੇਦਭਾਵ ਦੇ ਇਕੱਠੇ ਬੈਠ ਕੇ ਲੰਗਰ ਛਕਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B2%E0%A9%B0%E0%A8%97%E0%A8%B0
  G("PGK-001-GAP-156","socialCustoms","Medium",2,
    {"stem":"Which Guru particularly promoted the practice known as Pehle pangat, pachhe sangat?","options":["Guru Ram Das","Guru Arjan","Guru Amar Das","Guru Hargobind"],"explanation":"Under Guru Amar Das, visitors first shared a meal in the pangat before meeting the Guru."},
    {"stem":"‘पहले पंगत, पीछे संगत’ की परंपरा को किस गुरु ने विशेष रूप से बढ़ावा दिया?","options":["गुरु राम दास जी","गुरु अर्जन देव जी","गुरु अमर दास जी","गुरु हरगोबिंद साहिब जी"],"explanation":"गुरु अमर दास जी के समय दर्शन के लिए आने वाले लोग पहले पंगत में बैठकर लंगर छकते थे।"},
    {"stem":"‘ਪਹਿਲੇ ਪੰਗਤਿ ਪਾਛੇ ਸੰਗਤਿ’ ਦੀ ਰੀਤ ਨੂੰ ਕਿਸ ਗੁਰੂ ਸਾਹਿਬ ਨੇ ਵਿਸ਼ੇਸ਼ ਤੌਰ ’ਤੇ ਪ੍ਰਚਲਿਤ ਕੀਤਾ?","options":["ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ","ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ","ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ","ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ"],"explanation":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦੇ ਸਮੇਂ ਦਰਸ਼ਨਾਂ ਲਈ ਆਉਣ ਵਾਲਾ ਹਰ ਵਿਅਕਤੀ ਪਹਿਲਾਂ ਪੰਗਤ ਵਿੱਚ ਬੈਠ ਕੇ ਲੰਗਰ ਛਕਦਾ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B2%E0%A9%B0%E0%A8%97%E0%A8%B0
  G("PGK-001-GAP-157","socialCustoms","Medium",3,
    {"stem":"According to Sikh tradition, which Mughal emperor sat in the pangat before meeting Guru Amar Das?","options":["Humayun","Jahangir","Shah Jahan","Akbar"],"explanation":"The account of Akbar eating with other visitors illustrates equality in the pangat."},
    {"stem":"सिख परंपरा के अनुसार गुरु अमर दास जी के दर्शन से पहले किस मुग़ल बादशाह ने पंगत में बैठकर लंगर छका था?","options":["हुमायूँ","जहाँगीर","शाहजहाँ","अकबर"],"explanation":"कथा के अनुसार अकबर ने भी सबके साथ बैठकर लंगर छका। यह पंगत में समानता का उदाहरण है।"},
    {"stem":"ਸਿੱਖ ਸਾਖੀ ਅਨੁਸਾਰ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦੇ ਦਰਸ਼ਨਾਂ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸ ਮੁਗ਼ਲ ਬਾਦਸ਼ਾਹ ਨੇ ਪੰਗਤ ਵਿੱਚ ਬੈਠ ਕੇ ਲੰਗਰ ਛਕਿਆ ਸੀ?","options":["ਹੁਮਾਯੂੰ","ਜਹਾਂਗੀਰ","ਸ਼ਾਹ ਜਹਾਨ","ਅਕਬਰ"],"explanation":"ਸਾਖੀ ਅਨੁਸਾਰ ਅਕਬਰ ਨੇ ਵੀ ਹੋਰ ਲੋਕਾਂ ਨਾਲ ਬੈਠ ਕੇ ਲੰਗਰ ਛਕਿਆ। ਇਹ ਪੰਗਤ ਵਿੱਚ ਬਰਾਬਰੀ ਦੀ ਮਿਸਾਲ ਹੈ।"}),
  // https://ns2.punjabipedia.org/topic.aspx?txt=%E0%A8%A4%E0%A9%B0%E0%A8%A6%E0%A9%82%E0%A8%B0
  G("PGK-001-GAP-158","socialCustoms","Easy",3,
    {"stem":"How were rotis baked in a shared village tandoor in Punjab?","options":["Placed directly on embers","Cooked on an iron griddle","Steamed in a clay pot","Pressed against the hot inner wall"],"explanation":"The oven was heated from within and the flattened dough pressed against its inner wall."},
    {"stem":"पंजाब के गाँवों में साझा तंदूर पर रोटियाँ कैसे पकाई जाती थीं?","options":["सीधे अंगारों पर रखकर","लोहे के तवे पर डालकर","मिट्टी के बर्तन में भाप से","तंदूर की भीतरी दीवार पर चिपकाकर"],"explanation":"तंदूर गरम करने के बाद रोटियाँ उसकी भीतरी दीवार पर लगाई जाती थीं।"},
    {"stem":"ਪੰਜਾਬ ਦੇ ਪਿੰਡਾਂ ਵਿੱਚ ਸਾਂਝੇ ਤੰਦੂਰ ’ਤੇ ਰੋਟੀਆਂ ਕਿਵੇਂ ਪਕਾਈਆਂ ਜਾਂਦੀਆਂ ਸਨ?","options":["ਅੰਗਾਰਿਆਂ ਉੱਤੇ ਸਿੱਧੀਆਂ ਰੱਖ ਕੇ","ਲੋਹੇ ਦੇ ਤਵੇ ਉੱਤੇ ਪਾ ਕੇ","ਮਿੱਟੀ ਦੇ ਭਾਂਡੇ ਵਿੱਚ ਭਾਫ਼ ਨਾਲ","ਤੰਦੂਰ ਦੀ ਅੰਦਰਲੀ ਕੰਧ ਨਾਲ ਲਾ ਕੇ"],"explanation":"ਤੰਦੂਰ ਨੂੰ ਅੰਦਰੋਂ ਗਰਮ ਕਰ ਕੇ ਰੋਟੀਆਂ ਉਸ ਦੀ ਅੰਦਰਲੀ ਕੰਧ ਨਾਲ ਲਾਈਆਂ ਜਾਂਦੀਆਂ ਸਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%97%E0%A8%BF%E0%A9%B1%E0%A8%A7%E0%A8%BE
  G("PGK-001-GAP-159","customsReview","Medium",2,
    {"stem":"Which terms describe giddha at Teeyan and at weddings, respectively?","options":["Melnan da giddha and sahelian da giddha","Malwai giddha and sahelian da giddha","Sahelian da giddha and melnan da giddha","Melnan da giddha and Malwai giddha"],"explanation":"Sahelian refers to friends celebrating Teeyan. Melnan refers to women gathered for a wedding."},
    {"stem":"तीयाँ और विवाह के गिद्धे के लिए क्रमशः कौन-से नाम प्रचलित हैं?","options":["मेलणों का गिद्धा और सहेलियों का गिद्धा","मलवई गिद्धा और सहेलियों का गिद्धा","सहेलियों का गिद्धा और मेलणों का गिद्धा","मेलणों का गिद्धा और मलवई गिद्धा"],"explanation":"तीयाँ पर सहेलियाँ मिलकर गिद्धा डालती हैं। विवाह में आई महिलाओं को मेलणें कहते हैं और उनके नृत्य को मेलणों का गिद्धा।"},
    {"stem":"ਤੀਆਂ ਅਤੇ ਵਿਆਹ ਦੇ ਗਿੱਧੇ ਲਈ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਨਾਂ ਵਰਤੇ ਜਾਂਦੇ ਹਨ?","options":["ਮੇਲਣਾਂ ਦਾ ਗਿੱਧਾ ਤੇ ਸਹੇਲੀਆਂ ਦਾ ਗਿੱਧਾ","ਮਲਵਈ ਗਿੱਧਾ ਤੇ ਸਹੇਲੀਆਂ ਦਾ ਗਿੱਧਾ","ਸਹੇਲੀਆਂ ਦਾ ਗਿੱਧਾ ਤੇ ਮੇਲਣਾਂ ਦਾ ਗਿੱਧਾ","ਮੇਲਣਾਂ ਦਾ ਗਿੱਧਾ ਤੇ ਮਲਵਈ ਗਿੱਧਾ"],"explanation":"ਤੀਆਂ ਵੇਲੇ ਸਹੇਲੀਆਂ ਰਲ ਕੇ ਗਿੱਧਾ ਪਾਉਂਦੀਆਂ ਹਨ। ਵਿਆਹ ’ਤੇ ਆਈਆਂ ਮੇਲਣਾਂ ਦੇ ਗਿੱਧੇ ਨੂੰ ਮੇਲਣਾਂ ਦਾ ਗਿੱਧਾ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AB%E0%A9%81%E0%A8%B2%E0%A8%95%E0%A8%BE%E0%A8%B0%E0%A9%80
  G("PGK-001-GAP-160","customsReview","Hard",3,
    {"stem":"How was a subbhar phulkari traditionally used at a wedding?","options":["over the groom’s head as he mounts the mare","over the pitcher at jaggo","on the father-in-law’s shoulder at milni","over the bride’s head during the wedding rounds"],"explanation":"The bride’s maternal family brought the subbhar, worn over her head during the wedding rounds."},
    {"stem":"विवाह की रस्मों में ‘सुब्भर’ फुलकारी का उपयोग कैसे होता था?","options":["घुड़चढ़ी में दूल्हे के सिर पर","जागो की गागर पर","मिलनी में समधी के कंधे पर","फेरों के समय दुल्हन के सिर पर"],"explanation":"ननिहाल से आई सुब्भर फुलकारी फेरों के समय दुल्हन के सिर पर ओढ़ाई जाती थी।"},
    {"stem":"ਵਿਆਹ ਦੀਆਂ ਰਸਮਾਂ ਵੇਲੇ ‘ਸੁੱਭਰ’ ਨਾਂ ਦੀ ਫੁਲਕਾਰੀ ਦੀ ਵਰਤੋਂ ਕਿਵੇਂ ਕੀਤੀ ਜਾਂਦੀ ਸੀ?","options":["ਘੋੜੀ ਚੜ੍ਹਨ ਵੇਲੇ ਲਾੜੇ ਦੇ ਸਿਰ ਉੱਤੇ","ਜਾਗੋ ਦੀ ਗਾਗਰ ਉੱਤੇ","ਮਿਲਣੀ ਵੇਲੇ ਕੁੜਮ ਦੇ ਮੋਢੇ ਉੱਤੇ","ਫੇਰਿਆਂ ਵੇਲੇ ਲਾੜੀ ਦੇ ਸਿਰ ਉੱਤੇ"],"explanation":"ਨਾਨਕੇ ਦੋਹਤੀ ਲਈ ਸੁੱਭਰ ਲਿਆਉਂਦੇ ਸਨ। ਫੇਰਿਆਂ ਵੇਲੇ ਇਹ ਫੁਲਕਾਰੀ ਲਾੜੀ ਦੇ ਸਿਰ ਉੱਤੇ ਦਿੱਤੀ ਜਾਂਦੀ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A4%E0%A8%BF%E0%A8%89%E0%A8%B9%E0%A8%BE%E0%A8%B0
  G("PGK-001-GAP-161","customsReview","Medium",1,
    {"stem":"Which practice traditionally marks the start of Navratri?","options":["Tying a gana on the wrist","Sowing barley in a pot of soil","Carrying a pitcher topped with lamps","Beating a winnowing basket at a wedding"],"explanation":"Barley is traditionally sown in a vessel of soil as the Navratri observance begins."},
    {"stem":"नवरात्र के आरंभ से कौन-सी परंपरा जुड़ी है?","options":["कलाई पर गाना बाँधना","पात्र में मिट्टी डालकर जौ बोना","दीयों वाली गागर उठाना","ददिहाल और ननिहाल वालों का सूप पीटना"],"explanation":"नवरात्र के व्रत शुरू करने से पहले एक पात्र में मिट्टी भरकर जौ बोने की परंपरा है।"},
    {"stem":"ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਰਸਮ ਨਰਾਤਿਆਂ ਦੀ ਸ਼ੁਰੂਆਤ ਨਾਲ ਸਬੰਧਤ ਹੈ?","options":["ਗੁੱਟ ਉੱਤੇ ਗਾਨਾ ਬੰਨ੍ਹਣਾ","ਭਾਂਡੇ ਵਿੱਚ ਮਿੱਟੀ ਪਾ ਕੇ ਜੌਂ ਬੀਜਣਾ","ਦੀਵਿਆਂ ਵਾਲੀ ਗਾਗਰ ਚੁੱਕਣਾ","ਦਾਦਕੇ ਤੇ ਨਾਨਕੇ ਮੇਲ ਦਾ ਛੱਜ ਕੁੱਟਣਾ"],"explanation":"ਨਰਾਤਿਆਂ ਦੇ ਵਰਤ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਭਾਂਡੇ ਵਿੱਚ ਮਿੱਟੀ ਪਾ ਕੇ ਜੌਂ ਬੀਜਣ ਦੀ ਰੀਤ ਹੈ।"}),
  // https://new.sgpc.net/gurpurbs/
  G("PGK-001-GAP-162","customsReview","Medium",1,
    {"stem":"Which pair of Sikh commemorations is correctly matched?","options":["Vaisakhi — Bandi Chhor Divas, Diwali — founding of the Khalsa","Vaisakhi — founding of the Khalsa, Diwali — Bandi Chhor Divas","Maghi — founding of the Khalsa, Vaisakhi — Bandi Chhor Divas","Diwali — founding of the Khalsa, Maghi — Bandi Chhor Divas"],"explanation":"Vaisakhi marks the founding of the Khalsa. Bandi Chhor Divas is observed on Diwali."},
    {"stem":"सिख इतिहास से जुड़े पर्वों का कौन-सा मेल सही है?","options":["बैसाखी — बंदी छोड़ दिवस, दीवाली — खालसा साजना दिवस","बैसाखी — खालसा साजना दिवस, दीवाली — बंदी छोड़ दिवस","माघी — खालसा साजना दिवस, बैसाखी — बंदी छोड़ दिवस","दीवाली — खालसा साजना दिवस, माघी — बंदी छोड़ दिवस"],"explanation":"बैसाखी पर खालसा की स्थापना की याद मनाई जाती है। दीवाली के दिन बंदी छोड़ दिवस मनाते हैं।"},
    {"stem":"ਸਿੱਖ ਇਤਿਹਾਸ ਨਾਲ ਸਬੰਧਤ ਦਿਹਾੜਿਆਂ ਦਾ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?","options":["ਵਿਸਾਖੀ — ਬੰਦੀ ਛੋੜ ਦਿਵਸ, ਦੀਵਾਲੀ — ਖ਼ਾਲਸਾ ਸਾਜਨਾ ਦਿਵਸ","ਵਿਸਾਖੀ — ਖ਼ਾਲਸਾ ਸਾਜਨਾ ਦਿਵਸ, ਦੀਵਾਲੀ — ਬੰਦੀ ਛੋੜ ਦਿਵਸ","ਮਾਘੀ — ਖ਼ਾਲਸਾ ਸਾਜਨਾ ਦਿਵਸ, ਵਿਸਾਖੀ — ਬੰਦੀ ਛੋੜ ਦਿਵਸ","ਦੀਵਾਲੀ — ਖ਼ਾਲਸਾ ਸਾਜਨਾ ਦਿਵਸ, ਮਾਘੀ — ਬੰਦੀ ਛੋੜ ਦਿਵਸ"],"explanation":"ਵਿਸਾਖੀ ਨੂੰ ਖ਼ਾਲਸੇ ਦੀ ਸਾਜਨਾ ਦੀ ਯਾਦ ਮਨਾਈ ਜਾਂਦੀ ਹੈ। ਦੀਵਾਲੀ ਵਾਲੇ ਦਿਨ ਬੰਦੀ ਛੋੜ ਦਿਵਸ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://www.utsav.gov.in/public/view-event/kisan-mela
  G("PGK-001-GAP-163","customsReview","Medium",3,
    {"stem":"Which fair combines field demonstrations with an agro-industrial exhibition?","options":["Patiala Craft Fair","Bathinda Heritage Fair","Kila Raipur Sports Festival","Ludhiana Kisan Mela"],"explanation":"Punjab Agricultural University’s Kisan Mela lets farmers see techniques in the field and inspect equipment at the exhibition."},
    {"stem":"किस मेले में खेतों में फसल प्रदर्शन और कृषि उद्योग की प्रदर्शनी दोनों देखने को मिलते हैं?","options":["पटियाला का शिल्प मेला","बठिंडा का विरासत मेला","किला रायपुर का खेल मेला","लुधियाना का किसान मेला"],"explanation":"पंजाब कृषि विश्वविद्यालय के किसान मेले में खेतों में प्रदर्शन के साथ कृषि उपकरणों की प्रदर्शनी भी लगती है।"},
    {"stem":"ਕਿਹੜੇ ਮੇਲੇ ਵਿੱਚ ਕਿਸਾਨ ਖੇਤਾਂ ਵਿੱਚ ਖੇਤੀ ਦੇ ਨਵੇਂ ਤਰੀਕੇ ਵੇਖਣ ਦੇ ਨਾਲ ਖੇਤੀ ਸੰਦਾਂ ਦੀ ਪ੍ਰਦਰਸ਼ਨੀ ਵੀ ਵੇਖ ਸਕਦੇ ਹਨ?","options":["ਪਟਿਆਲੇ ਦਾ ਸ਼ਿਲਪ ਮੇਲਾ","ਬਠਿੰਡੇ ਦਾ ਵਿਰਾਸਤੀ ਮੇਲਾ","ਕਿਲ੍ਹਾ ਰਾਏਪੁਰ ਦਾ ਖੇਡ ਮੇਲਾ","ਲੁਧਿਆਣੇ ਦਾ ਕਿਸਾਨ ਮੇਲਾ"],"explanation":"ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਦਾ ਕਿਸਾਨ ਮੇਲਾ ਕਿਸਾਨਾਂ ਨੂੰ ਖੇਤੀ ਤਕਨੀਕਾਂ ਤੇ ਸੰਦਾਂ ਦੀ ਵਰਤੋਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਦਿੰਦਾ ਹੈ।"}),
  // https://www.ndl.iitkgp.ac.in/ch_document/sahapedia/sahapedia/900501
  G("PGK-001-GAP-164","bhakti","Medium",3,
    {"stem":"Which strand of the Bhakti movement regards the divine as formless?","options":["Saguna bhakti","Rama bhakti","Krishna bhakti","Nirguna bhakti"],"explanation":"Nirguna devotion does not confine the divine to a particular form. Saguna devotion focuses on the divine in a manifest form."},
    {"stem":"भक्ति आंदोलन की किस धारा में ईश्वर को निराकार माना गया है?","options":["सगुण भक्ति","राम भक्ति","कृष्ण भक्ति","निर्गुण भक्ति"],"explanation":"निर्गुण भक्ति में ईश्वर को किसी रूप या आकार तक सीमित नहीं माना जाता। सगुण भक्ति में ईश्वर के साकार रूप की उपासना होती है।"},
    {"stem":"ਭਗਤੀ ਲਹਿਰ ਦੀ ਕਿਹੜੀ ਧਾਰਾ ਵਿੱਚ ਪਰਮਾਤਮਾ ਨੂੰ ਨਿਰਾਕਾਰ ਮੰਨਿਆ ਗਿਆ ਹੈ?","options":["ਸਗੁਣ ਭਗਤੀ","ਰਾਮ ਭਗਤੀ","ਕ੍ਰਿਸ਼ਨ ਭਗਤੀ","ਨਿਰਗੁਣ ਭਗਤੀ"],"explanation":"ਨਿਰਗੁਣ ਭਗਤੀ ਵਿੱਚ ਪਰਮਾਤਮਾ ਨੂੰ ਕਿਸੇ ਖ਼ਾਸ ਰੂਪ ਜਾਂ ਆਕਾਰ ਤੱਕ ਸੀਮਤ ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ। ਸਗੁਣ ਭਗਤੀ ਵਿੱਚ ਕਿਸੇ ਸਾਕਾਰ ਰੂਪ ਦੀ ਉਪਾਸਨਾ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।"}),
  // https://ncert.nic.in/textbook/pdf/gess106.pdf#page=13
  G("PGK-001-GAP-165","bhakti","Medium",1,
    {"stem":"The Bijak preserves verses attributed to which saint?","options":["Namdev","Kabir","Ravidas","Dhanna"],"explanation":"The Bijak preserves a number of Kabir’s sakhis and padas. His verses also appear in Sri Guru Granth Sahib."},
    {"stem":"‘बीजक’ में किस संत की रचनाएँ मिलती हैं?","options":["नामदेव","कबीर","रविदास","धन्ना"],"explanation":"कबीर की अनेक साखियाँ और पद ‘बीजक’ में संकलित हैं। उनकी वाणी श्री गुरु ग्रंथ साहिब जी में भी दर्ज है।"},
    {"stem":"‘ਬੀਜਕ’ ਵਿੱਚ ਕਿਸ ਭਗਤ ਦੀਆਂ ਰਚਨਾਵਾਂ ਮਿਲਦੀਆਂ ਹਨ?","options":["ਭਗਤ ਨਾਮਦੇਵ ਜੀ","ਭਗਤ ਕਬੀਰ ਜੀ","ਭਗਤ ਰਵਿਦਾਸ ਜੀ","ਭਗਤ ਧੰਨਾ ਜੀ"],"explanation":"ਭਗਤ ਕਬੀਰ ਜੀ ਦੀਆਂ ਸਾਖੀਆਂ ਅਤੇ ਪਦਾਂ ਵਿੱਚੋਂ ਕਈ ‘ਬੀਜਕ’ ਵਿੱਚ ਸੰਭਾਲੇ ਗਏ ਹਨ। ਉਨ੍ਹਾਂ ਦੀ ਬਾਣੀ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਵਿੱਚ ਵੀ ਦਰਜ ਹੈ।"}),
  // https://www.ncert.nic.in/textbook/pdf/gess106.pdf#page=14
  G("PGK-001-GAP-166","bhakti","Easy",0,
    {"stem":"Alongside outward religious display, which social practice did Kabir criticise?","options":["Discrimination by caste","Collective farming","Village self-government","Training in family occupations"],"explanation":"Kabir rejected hierarchies based on caste and stressed devotion to God."},
    {"stem":"संत कबीर ने धार्मिक आडंबर के साथ किस सामाजिक प्रथा का विरोध किया?","options":["जातिगत भेदभाव","साझी खेती","पंचायती व्यवस्था","पारिवारिक व्यवसाय का प्रशिक्षण"],"explanation":"कबीर ने जाति के आधार पर ऊँच-नीच को नकारा और ईश्वर की भक्ति पर बल दिया।"},
    {"stem":"ਭਗਤ ਕਬੀਰ ਜੀ ਨੇ ਧਾਰਮਿਕ ਦਿਖਾਵੇ ਦੇ ਨਾਲ-ਨਾਲ ਕਿਸ ਸਮਾਜਿਕ ਪ੍ਰਥਾ ਦਾ ਵਿਰੋਧ ਕੀਤਾ?","options":["ਜਾਤ-ਪਾਤ","ਸਾਂਝੀ ਖੇਤੀ","ਪੰਚਾਇਤੀ ਪ੍ਰਬੰਧ","ਜੱਦੀ ਕਿੱਤਿਆਂ ਦੀ ਸਿਖਲਾਈ"],"explanation":"ਭਗਤ ਕਬੀਰ ਜੀ ਨੇ ਜਾਤ ਦੇ ਆਧਾਰ ’ਤੇ ਊਚ-ਨੀਚ ਨੂੰ ਨਕਾਰਿਆ ਤੇ ਪਰਮਾਤਮਾ ਦੀ ਭਗਤੀ ਨੂੰ ਮੁੱਖ ਰੱਖਿਆ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B0%E0%A8%B5%E0%A8%BF%E0%A8%A6%E0%A8%BE%E0%A8%B8%2C+%E0%A8%AD%E0%A8%97%E0%A8%A4
  G("PGK-001-GAP-167","bhakti","Medium",2,
    {"stem":"Which saint envisioned a city called Begampura in his verse?","options":["Kabir","Pipa","Ravidas","Namdev"],"explanation":"Ravidas imagined Begampura as a city free from sorrow and fear."},
    {"stem":"‘बेगमपुरा’ नगर की कल्पना किस संत की वाणी में मिलती है?","options":["कबीर","पीपा","रविदास","नामदेव"],"explanation":"संत रविदास ने बेगमपुरा की कल्पना ऐसे नगर के रूप में की जहाँ दुख और भय न हों।"},
    {"stem":"‘ਬੇਗਮਪੁਰਾ’ ਸ਼ਹਿਰ ਦਾ ਸੰਕਲਪ ਕਿਸ ਭਗਤ ਦੀ ਬਾਣੀ ਵਿੱਚ ਮਿਲਦਾ ਹੈ?","options":["ਭਗਤ ਕਬੀਰ ਜੀ","ਭਗਤ ਪੀਪਾ ਜੀ","ਭਗਤ ਰਵਿਦਾਸ ਜੀ","ਭਗਤ ਨਾਮਦੇਵ ਜੀ"],"explanation":"ਭਗਤ ਰਵਿਦਾਸ ਜੀ ਨੇ ਬੇਗਮਪੁਰੇ ਨੂੰ ਅਜਿਹੇ ਸ਼ਹਿਰ ਵਜੋਂ ਚਿਤਵਿਆ ਜਿੱਥੇ ਕਿਸੇ ਨੂੰ ਦੁੱਖ ਜਾਂ ਡਰ ਨਾ ਹੋਵੇ।"}),
  // https://ns2.punjabipedia.org/topic.aspx?txt=%E0%A8%98%E0%A9%81%E0%A8%AE%E0%A8%BE%E0%A8%A3
  G("PGK-001-GAP-168","bhakti","Medium",1,
    {"stem":"Which saint from Maharashtra lived for an extended period in Ghuman village in Gurdaspur district?","options":["Tukaram","Namdev","Eknath","Dnyaneshwar"],"explanation":"Namdev lived in Ghuman for many years. His hymns are also included in Sri Guru Granth Sahib."},
    {"stem":"महाराष्ट्र के किस संत ने गुरदासपुर ज़िले के घुमाण गाँव में लंबा समय बिताया?","options":["तुकाराम","नामदेव","एकनाथ","ज्ञानेश्वर"],"explanation":"संत नामदेव लंबे समय तक घुमाण में रहे। उनकी वाणी श्री गुरु ग्रंथ साहिब जी में दर्ज है।"},
    {"stem":"ਮਹਾਰਾਸ਼ਟਰ ਦੇ ਕਿਹੜੇ ਭਗਤ ਨੇ ਗੁਰਦਾਸਪੁਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਪਿੰਡ ਘੁਮਾਣ ਵਿੱਚ ਲੰਮਾ ਸਮਾਂ ਬਿਤਾਇਆ?","options":["ਸੰਤ ਤੁਕਾਰਾਮ ਜੀ","ਭਗਤ ਨਾਮਦੇਵ ਜੀ","ਸੰਤ ਏਕਨਾਥ ਜੀ","ਸੰਤ ਗਿਆਨੇਸ਼ਵਰ ਜੀ"],"explanation":"ਭਗਤ ਨਾਮਦੇਵ ਜੀ ਪਿੰਡ ਘੁਮਾਣ ਵਿੱਚ ਕਾਫ਼ੀ ਸਮਾਂ ਰਹੇ। ਉਨ੍ਹਾਂ ਦੀ ਬਾਣੀ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਵਿੱਚ ਦਰਜ ਹੈ।"}),
  // https://www.ncert.nic.in/textbook/pdf/gess106.pdf#page=14
  G("PGK-001-GAP-169","bhakti","Medium",3,
    {"stem":"What helped make Kabir’s poetry accessible to ordinary people?","options":["Use of court Persian","Use of classical Sanskrit","Exclusive use of coded language","Use of everyday speech"],"explanation":"Kabir used a spoken idiom familiar to a wide audience, although some of his verses also contain riddling expressions."},
    {"stem":"कबीर की वाणी आम लोगों तक आसानी से पहुँचने का एक प्रमुख कारण क्या था?","options":["दरबारी फ़ारसी का प्रयोग","शास्त्रीय संस्कृत का प्रयोग","केवल सांकेतिक भाषा का प्रयोग","बोलचाल की भाषा का प्रयोग"],"explanation":"कबीर ने जनसाधारण की बोलचाल के निकट की भाषा अपनाई। कुछ रचनाओं में उन्होंने गूढ़ संकेत भी दिए।"},
    {"stem":"ਭਗਤ ਕਬੀਰ ਜੀ ਦੀ ਬਾਣੀ ਆਮ ਲੋਕਾਂ ਲਈ ਸਮਝਣੀ ਸੌਖੀ ਹੋਣ ਦਾ ਇੱਕ ਮੁੱਖ ਕਾਰਨ ਕੀ ਸੀ?","options":["ਦਰਬਾਰੀ ਫ਼ਾਰਸੀ ਦੀ ਵਰਤੋਂ","ਸ਼ਾਸਤਰੀ ਸੰਸਕ੍ਰਿਤ ਦੀ ਵਰਤੋਂ","ਸਿਰਫ਼ ਸੰਕੇਤਕ ਭਾਸ਼ਾ ਦੀ ਵਰਤੋਂ","ਲੋਕਾਂ ਦੀ ਬੋਲਚਾਲ ਦੀ ਭਾਸ਼ਾ ਦੀ ਵਰਤੋਂ"],"explanation":"ਭਗਤ ਕਬੀਰ ਜੀ ਨੇ ਲੋਕਾਂ ਦੀ ਬੋਲਚਾਲ ਦੇ ਨੇੜੇ ਦੀ ਭਾਸ਼ਾ ਵਰਤੀ। ਕੁਝ ਰਚਨਾਵਾਂ ਵਿੱਚ ਉਨ੍ਹਾਂ ਨੇ ਗੁੱਝੇ ਸੰਕੇਤ ਵੀ ਵਰਤੇ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-nanak-sahib/
  G("PGK-001-GAP-170","sikhTeachings","Easy",0,
    {"stem":"What are Guru Nanak’s journeys to spread his teachings called in Sikh history?","options":["Udasis","Vars","Sakhis","Goshtis"],"explanation":"During the Udasis, Guru Nanak travelled widely and discussed religious ideas with people in different places."},
    {"stem":"सिख इतिहास में गुरु नानक देव जी की धर्म प्रचार यात्राओं को क्या कहा जाता है?","options":["उदासियाँ","वारें","साखियाँ","गोष्ठियाँ"],"explanation":"उदासियों के दौरान गुरु नानक देव जी ने अनेक स्थानों पर लोगों से धर्म के विषय में संवाद किया।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀਆਂ ਧਰਮ ਪ੍ਰਚਾਰ ਯਾਤਰਾਵਾਂ ਨੂੰ ਸਿੱਖ ਇਤਿਹਾਸ ਵਿੱਚ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?","options":["ਉਦਾਸੀਆਂ","ਵਾਰਾਂ","ਸਾਖੀਆਂ","ਗੋਸ਼ਟੀਆਂ"],"explanation":"ਉਦਾਸੀਆਂ ਦੌਰਾਨ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਵੱਖ-ਵੱਖ ਥਾਵਾਂ ’ਤੇ ਜਾ ਕੇ ਲੋਕਾਂ ਨਾਲ ਧਰਮ ਬਾਰੇ ਵਿਚਾਰ-ਵਟਾਂਦਰਾ ਕੀਤਾ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-171","sikhTeachings","Easy",2,
    {"stem":"Which companion played the rabab during Guru Nanak’s travels?","options":["Bhai Gurdas","Bhai Buddha","Bhai Mardana","Bhai Lehna"],"explanation":"Bhai Mardana accompanied Guru Nanak and played the rabab as the Guru sang hymns."},
    {"stem":"उदासियों के दौरान गुरु नानक देव जी के साथ रबाब कौन बजाते थे?","options":["भाई गुरदास जी","भाई बुड्ढा जी","भाई मरदाना जी","भाई लहणा जी"],"explanation":"भाई मरदाना जी गुरु नानक देव जी के साथी और रबाबी थे। गुरु जी के शबद गाते समय वे रबाब बजाते थे।"},
    {"stem":"ਉਦਾਸੀਆਂ ਦੌਰਾਨ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਨਾਲ ਰਬਾਬ ਵਜਾਉਣ ਵਾਲੇ ਸਾਥੀ ਕੌਣ ਸਨ?","options":["ਭਾਈ ਗੁਰਦਾਸ ਜੀ","ਭਾਈ ਬੁੱਢਾ ਜੀ","ਭਾਈ ਮਰਦਾਨਾ ਜੀ","ਭਾਈ ਲਹਿਣਾ ਜੀ"],"explanation":"ਭਾਈ ਮਰਦਾਨਾ ਜੀ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਸਾਥੀ ਤੇ ਰਬਾਬੀ ਸਨ। ਗੁਰੂ ਜੀ ਦੇ ਸ਼ਬਦ ਗਾਉਣ ਵੇਲੇ ਉਹ ਰਬਾਬ ਵਜਾਉਂਦੇ ਸਨ।"}),
  // https://www.ncert.nic.in/textbook/pdf/gess106.pdf#page=14
  G("PGK-001-GAP-172","sikhTeachings","Hard",3,
    {"stem":"In Guru Nanak’s time, what was the place where his followers gathered to sing hymns at Kartarpur called?","options":["Manji","Taksal","Sarai","Dharamsal"],"explanation":"The gathering place at Kartarpur was called a dharamsal. Gurdwara later became the usual term for such a place."},
    {"stem":"गुरु नानक देव जी के समय करतारपुर में संगत के एकत्र होने और शबद गाने के स्थान को क्या कहते थे?","options":["मंजी","टकसाल","सराय","धरमसाल"],"explanation":"करतारपुर में संगत धरमसाल में जुटती थी। बाद में ऐसे स्थान के लिए ‘गुरुद्वारा’ शब्द प्रचलित हुआ।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਸਮੇਂ ਕਰਤਾਰਪੁਰ ਵਿੱਚ ਸੰਗਤ ਦੇ ਜੁੜਨ ਤੇ ਸ਼ਬਦ ਗਾਉਣ ਦੀ ਥਾਂ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਸੀ?","options":["ਮੰਜੀ","ਟਕਸਾਲ","ਸਰਾਂ","ਧਰਮਸਾਲ"],"explanation":"ਕਰਤਾਰਪੁਰ ਵਿੱਚ ਸੰਗਤ ਧਰਮਸਾਲ ਵਿੱਚ ਜੁੜਦੀ ਸੀ। ਅਜਿਹੀ ਥਾਂ ਲਈ ਬਾਅਦ ਵਿੱਚ ‘ਗੁਰਦੁਆਰਾ’ ਸ਼ਬਦ ਪ੍ਰਚਲਿਤ ਹੋਇਆ।"}),
  // https://punjab.global.ucsb.edu/sites/secure.lsit.ucsb.edu.gisp.d7_sp/files/sitefiles/research/dissertations/gill_dissertation.pdf#page=94
  G("PGK-001-GAP-173","sikhTeachings","Easy",1,
    {"stem":"What is the Sikh term for the congregation gathered to hear Gurbani and sing hymns?","options":["Pangat","Sangat","Langar","Dharamsal"],"explanation":"Sangat refers to the congregation. Pangat is the row in which people sit to share langar."},
    {"stem":"सिख परंपरा में गुरबाणी सुनने और कीर्तन करने के लिए जुटे श्रद्धालुओं के समूह को क्या कहते हैं?","options":["पंगत","संगत","लंगर","धरमसाल"],"explanation":"गुरबाणी सुनने और कीर्तन करने के लिए एकत्र श्रद्धालु संगत कहलाते हैं। लंगर छकने के लिए बैठी पंक्ति पंगत कहलाती है।"},
    {"stem":"ਸਿੱਖ ਪਰੰਪਰਾ ਵਿੱਚ ਗੁਰਬਾਣੀ ਸੁਣਨ ਤੇ ਕੀਰਤਨ ਕਰਨ ਲਈ ਜੁੜੇ ਸ਼ਰਧਾਲੂਆਂ ਦੇ ਇਕੱਠ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਪੰਗਤ","ਸੰਗਤ","ਲੰਗਰ","ਧਰਮਸਾਲ"],"explanation":"ਗੁਰਬਾਣੀ ਸੁਣਨ ਤੇ ਕੀਰਤਨ ਕਰਨ ਲਈ ਜੁੜੇ ਲੋਕਾਂ ਦਾ ਇਕੱਠ ਸੰਗਤ ਅਖਵਾਉਂਦਾ ਹੈ। ਪੰਗਤ ਲੰਗਰ ਛਕਣ ਲਈ ਬੈਠੇ ਲੋਕਾਂ ਦੀ ਕਤਾਰ ਹੁੰਦੀ ਹੈ।"}),
  // https://www.ncert.nic.in/textbook/pdf/gess106.pdf#page=16
  G("PGK-001-GAP-174","sikhTeachings","Medium",2,
    {"stem":"What does Guru Nanak’s teaching of kirat karni mean?","options":["Sharing one’s earnings","Remembering the divine name","Earning an honest living","Singing hymns in the congregation"],"explanation":"Kirat karni means supporting oneself through honest work. Sharing the fruits of that work is vand chhakna."},
    {"stem":"गुरु नानक देव जी की शिक्षा ‘किरत करनी’ का क्या अर्थ है?","options":["अपनी कमाई दूसरों के साथ बाँटना","ईश्वर के नाम का स्मरण करना","ईमानदारी से आजीविका कमाना","संगत में शबद गाना"],"explanation":"किरत करनी का अर्थ अपने परिश्रम से ईमानदारी की रोज़ी कमाना है। कमाई दूसरों से बाँटने की शिक्षा को वंड छकना कहते हैं।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਸਿੱਖਿਆ ‘ਕਿਰਤ ਕਰਨੀ’ ਤੋਂ ਕੀ ਭਾਵ ਹੈ?","options":["ਆਪਣੀ ਕਮਾਈ ਵਿੱਚੋਂ ਦੂਜਿਆਂ ਨੂੰ ਹਿੱਸਾ ਦੇਣਾ","ਪਰਮਾਤਮਾ ਦਾ ਨਾਮ ਸਿਮਰਨਾ","ਇਮਾਨਦਾਰੀ ਨਾਲ ਰੋਜ਼ੀ ਕਮਾਉਣੀ","ਸੰਗਤ ਵਿੱਚ ਸ਼ਬਦ ਗਾਉਣੇ"],"explanation":"ਕਿਰਤ ਕਰਨੀ ਦਾ ਭਾਵ ਆਪਣੀ ਮਿਹਨਤ ਨਾਲ ਇਮਾਨਦਾਰੀ ਦੀ ਰੋਜ਼ੀ ਕਮਾਉਣਾ ਹੈ। ਆਪਣੀ ਕਮਾਈ ਦੂਜਿਆਂ ਨਾਲ ਸਾਂਝੀ ਕਰਨੀ ਵੰਡ ਛਕਣ ਦੀ ਸਿੱਖਿਆ ਹੈ।"}),
  // https://punjabrajbhavan.gov.in/home/speechesDetails/MTA3
  G("PGK-001-GAP-175","sikhTeachings","Medium",0,
    {"stem":"A farmer shares part of the harvest with families in need. Which teaching of Guru Nanak does this illustrate?","options":["Vand chhakna","Naam japna","Kirtan","Sahaj Path"],"explanation":"Vand chhakna means sharing what one earns. The farmer puts this into practice by sharing the harvest."},
    {"stem":"एक किसान अपनी उपज का कुछ भाग ज़रूरतमंद परिवारों को देता है। यह गुरु नानक देव जी की किस शिक्षा का उदाहरण है?","options":["वंड छकना","नाम जपना","कीर्तन करना","सहज पाठ करना"],"explanation":"वंड छकना का अर्थ अपनी कमाई दूसरों के साथ बाँटना है। किसान अपनी उपज बाँटकर इस शिक्षा का पालन करता है।"},
    {"stem":"ਇੱਕ ਕਿਸਾਨ ਆਪਣੀ ਉਪਜ ਦਾ ਕੁਝ ਹਿੱਸਾ ਲੋੜਵੰਦ ਪਰਿਵਾਰਾਂ ਨਾਲ ਸਾਂਝਾ ਕਰਦਾ ਹੈ। ਇਹ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਕਿਹੜੀ ਸਿੱਖਿਆ ਦੀ ਮਿਸਾਲ ਹੈ?","options":["ਵੰਡ ਛਕਣਾ","ਨਾਮ ਜਪਣਾ","ਕੀਰਤਨ ਕਰਨਾ","ਸਹਿਜ ਪਾਠ ਕਰਨਾ"],"explanation":"ਵੰਡ ਛਕਣ ਦਾ ਭਾਵ ਆਪਣੀ ਕਮਾਈ ਵਿੱਚੋਂ ਦੂਜਿਆਂ ਨਾਲ ਸਾਂਝ ਪਾਉਣਾ ਹੈ। ਕਿਸਾਨ ਆਪਣੀ ਉਪਜ ਸਾਂਝੀ ਕਰ ਕੇ ਇਸ ਸਿੱਖਿਆ ’ਤੇ ਅਮਲ ਕਰਦਾ ਹੈ।"}),
  // https://punjabrajbhavan.gov.in/home/speechesDetails/MTA3
  G("PGK-001-GAP-176","sikhTeachings","Easy",3,
    {"stem":"What is the Sikh practice of setting aside a tenth of one’s earnings for service called?","options":["Kar seva","Gurmata","Sangat","Dasvandh"],"explanation":"Dasvandh is the share of earnings set aside for service and community welfare."},
    {"stem":"अपनी कमाई का दसवाँ भाग सेवा के लिए अलग रखने की परंपरा क्या कहलाती है?","options":["कार सेवा","गुरमता","संगत","दसवंध"],"explanation":"दसवंध कमाई का वह हिस्सा है जिसे सेवा और जनकल्याण के कार्यों के लिए रखा जाता है।"},
    {"stem":"ਆਪਣੀ ਕਮਾਈ ਦਾ ਦਸਵਾਂ ਹਿੱਸਾ ਸੇਵਾ ਲਈ ਵੱਖਰਾ ਰੱਖਣ ਦੀ ਪਰੰਪਰਾ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਕਾਰ ਸੇਵਾ","ਗੁਰਮਤਾ","ਸੰਗਤ","ਦਸਵੰਧ"],"explanation":"ਦਸਵੰਧ ਕਮਾਈ ਦਾ ਉਹ ਹਿੱਸਾ ਹੈ ਜੋ ਸੇਵਾ ਤੇ ਭਲਾਈ ਦੇ ਕੰਮਾਂ ਲਈ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-177","sikhTeachings","Medium",0,
    {"stem":"Which Sikh Guru is known for campaigning against sati and advocating widow remarriage?","options":["Guru Amar Das","Guru Angad","Guru Ram Das","Guru Arjan"],"explanation":"Guru Amar Das favoured widow remarriage and opposed both sati and purdah."},
    {"stem":"किस सिख गुरु ने सती प्रथा का विरोध किया और विधवा पुनर्विवाह का समर्थन किया?","options":["गुरु अमर दास जी","गुरु अंगद देव जी","गुरु राम दास जी","गुरु अर्जन देव जी"],"explanation":"गुरु अमर दास जी ने विधवा पुनर्विवाह का समर्थन किया और सती तथा पर्दा प्रथा का विरोध किया।"},
    {"stem":"ਕਿਸ ਸਿੱਖ ਗੁਰੂ ਨੇ ਸਤੀ ਪ੍ਰਥਾ ਦਾ ਵਿਰੋਧ ਕੀਤਾ ਤੇ ਵਿਧਵਾ ਵਿਆਹ ਦੀ ਹਮਾਇਤ ਕੀਤੀ?","options":["ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ","ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ","ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ","ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ"],"explanation":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੇ ਵਿਧਵਾ ਵਿਆਹ ਦੀ ਹਮਾਇਤ ਕੀਤੀ। ਉਨ੍ਹਾਂ ਨੇ ਸਤੀ ਪ੍ਰਥਾ ਤੇ ਪਰਦਾ ਪ੍ਰਥਾ ਦਾ ਵਿਰੋਧ ਕੀਤਾ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-nanak-sahib/
  G("PGK-001-GAP-178","udasis","Easy",2,
    {"stem": "How many major Udasis does the SGPC biography of Guru Nanak describe?", "options": ["3", "5", "4", "6"], "explanation": "It distinguishes four long journeys from earlier visits within Punjab."},
    {"stem": "शिरोमणि गुरुद्वारा प्रबंधक कमेटी की जीवनी के अनुसार गुरु नानक देव जी ने कितनी प्रमुख उदासियाँ कीं?", "options": ["3", "5", "4", "6"], "explanation": "पंजाब की स्थानीय यात्राओं के बाद की लंबी यात्राओं को चार उदासियों में बाँटा गया है।"},
    {"stem": "ਸ਼੍ਰੋਮਣੀ ਗੁਰਦੁਆਰਾ ਪ੍ਰਬੰਧਕ ਕਮੇਟੀ ਦੀ ਜੀਵਨੀ ਅਨੁਸਾਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਕਿੰਨੀਆਂ ਵੱਡੀਆਂ ਉਦਾਸੀਆਂ ਕੀਤੀਆਂ?", "options": ["3", "5", "4", "6"], "explanation": "ਇਸ ਜੀਵਨੀ ਵਿੱਚ ਪੰਜਾਬ ਦੀਆਂ ਸਥਾਨਕ ਫੇਰੀਆਂ ਤੋਂ ਬਾਅਦ ਦੀਆਂ ਲੰਮੀਆਂ ਯਾਤਰਾਵਾਂ ਨੂੰ ਚਾਰ ਉਦਾਸੀਆਂ ਵਿੱਚ ਵੰਡਿਆ ਗਿਆ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A9%81%E0%A8%B2%E0%A8%A4%E0%A8%BE%E0%A8%A8%E0%A8%AA%E0%A9%81%E0%A8%B0
  G("PGK-001-GAP-179","udasis","Easy",1,
    {"stem": "Whose storehouse did Guru Nanak work in at Sultanpur Lodhi before his journeys?", "options": ["Ibrahim Lodi", "Daulat Khan Lodi", "Sikandar Lodi", "Bahlul Lodi"], "explanation": "He weighed grain at Daulat Khan Lodi’s storehouse."},
    {"stem": "उदासियों से पहले सुल्तानपुर लोधी में गुरु नानक देव जी ने किसके मोदीखाने में काम किया?", "options": ["इब्राहिम लोदी", "दौलत ख़ान लोदी", "सिकंदर लोदी", "बहलोल लोदी"], "explanation": "गुरु जी दौलत ख़ान लोदी के मोदीखाने में अनाज तौलते थे।"},
    {"stem": "ਉਦਾਸੀਆਂ ਤੋਂ ਪਹਿਲਾਂ ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ ਵਿਖੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਕਿਸ ਦੇ ਮੋਦੀਖ਼ਾਨੇ ਵਿੱਚ ਕੰਮ ਕੀਤਾ?", "options": ["ਇਬਰਾਹੀਮ ਲੋਦੀ", "ਦੌਲਤ ਖ਼ਾਨ ਲੋਦੀ", "ਸਿਕੰਦਰ ਲੋਦੀ", "ਬਹਿਲੋਲ ਲੋਦੀ"], "explanation": "ਗੁਰੂ ਜੀ ਦੌਲਤ ਖ਼ਾਨ ਲੋਦੀ ਦੇ ਮੋਦੀਖ਼ਾਨੇ ਵਿੱਚ ਅਨਾਜ ਤੋਲਦੇ ਸਨ।"}),
  // https://kapurthala.gov.in/sultanpur-lodhi-places/
  G("PGK-001-GAP-180","udasis","Easy",3,
    {"stem": "On which stream does Gurdwara Ber Sahib at Sultanpur Lodhi stand?", "options": ["Chitti Bein", "Ghaggar", "Swan", "Kali Bein"], "explanation": "Tradition places Guru Nanak’s meditation beneath a ber tree beside the Kali Bein."},
    {"stem": "सुल्तानपुर लोधी का गुरुद्वारा बेर साहिब किस नदी के किनारे है?", "options": ["चिट्टी बेईं", "घग्गर", "स्वां", "काली बेईं"], "explanation": "परंपरा के अनुसार गुरु जी काली बेईं के किनारे बेरी के नीचे सिमरन करते थे।"},
    {"stem": "ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ ਦਾ ਗੁਰਦੁਆਰਾ ਬੇਰ ਸਾਹਿਬ ਕਿਸ ਨਦੀ ਦੇ ਕੰਢੇ ਹੈ?", "options": ["ਚਿੱਟੀ ਵੇਈਂ", "ਘੱਗਰ", "ਸਵਾਂ", "ਕਾਲੀ ਵੇਈਂ"], "explanation": "ਰਵਾਇਤ ਅਨੁਸਾਰ ਗੁਰੂ ਜੀ ਕਾਲੀ ਵੇਈਂ ਦੇ ਕੰਢੇ ਬੇਰੀ ਹੇਠ ਸਿਮਰਨ ਕਰਦੇ ਸਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-181","udasis","Medium",0,
    {"stem": "According to Punjab Kosh, where did Guru Nanak begin his first Udasi?", "options": ["Sultanpur Lodhi", "Kartarpur", "Saidpur", "Pakpattan"], "explanation": "The account traces the journey from Sultanpur Lodhi to its conclusion at Talwandi."},
    {"stem": "‘पंजाब कोश’ के अनुसार गुरु नानक देव जी ने पहली उदासी कहाँ से शुरू की?", "options": ["सुल्तानपुर लोधी", "करतारपुर", "सैदपुर", "पाकपटन"], "explanation": "इस विवरण में यात्रा सुल्तानपुर लोधी से शुरू होकर तलवंडी में समाप्त होती है।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਅਨੁਸਾਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਪਹਿਲੀ ਉਦਾਸੀ ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਕੀਤੀ?", "options": ["ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ", "ਕਰਤਾਰਪੁਰ", "ਸੈਦਪੁਰ", "ਪਾਕਪਟਨ"], "explanation": "ਕੋਸ਼ ਵਿੱਚ ਪਹਿਲੀ ਉਦਾਸੀ ਦਾ ਆਰੰਭ ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ ਤੋਂ ਤੇ ਸਮਾਪਤੀ ਤਲਵੰਡੀ ਵਿਖੇ ਦੱਸੀ ਗਈ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-182","udasis","Medium",1,
    {"stem": "Which city does Punjab Kosh place on the first Udasi?", "options": ["Ajmer", "Dhaka", "Kabul", "Srinagar"], "explanation": "The first journey extended towards Assam and Dhaka. Ajmer appears in the second."},
    {"stem": "‘पंजाब कोश’ के अनुसार गुरु नानक देव जी पहली उदासी में किस शहर गए?", "options": ["अजमेर", "ढाका", "काबुल", "श्रीनगर"], "explanation": "पहली यात्रा असम और ढाका की ओर थी। अजमेर का उल्लेख दूसरी यात्रा में है।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਅਨੁਸਾਰ ਪਹਿਲੀ ਉਦਾਸੀ ਦੌਰਾਨ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੇ ਸ਼ਹਿਰ ਗਏ ਸਨ?", "options": ["ਅਜਮੇਰ", "ਢਾਕਾ", "ਕਾਬਲ", "ਸ੍ਰੀਨਗਰ"], "explanation": "ਪਹਿਲੀ ਉਦਾਸੀ ਦੌਰਾਨ ਗੁਰੂ ਜੀ ਆਸਾਮ ਤੇ ਢਾਕੇ ਵੱਲ ਗਏ। ਅਜਮੇਰ ਦਾ ਜ਼ਿਕਰ ਦੂਜੀ ਉਦਾਸੀ ਵਿੱਚ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-183","udasis","Hard",1,
    {"stem": "Which pair does Punjab Kosh place on the first Udasi?", "options": ["Ajmer — Pushkar", "Kurukshetra — Haridwar", "Mecca — Medina", "Herat — Kabul"], "explanation": "Kurukshetra and Haridwar appear in the first journey, Ajmer and Pushkar in the second."},
    {"stem": "‘पंजाब कोश’ के अनुसार कौन-से दोनों स्थान पहली उदासी के पड़ाव थे?", "options": ["अजमेर — पुष्कर", "कुरुक्षेत्र — हरिद्वार", "मक्का — मदीना", "हेरात — काबुल"], "explanation": "कुरुक्षेत्र और हरिद्वार पहली यात्रा में आते हैं। अजमेर और पुष्कर दूसरी में हैं।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਵਿੱਚ ਕਿਹੜੀਆਂ ਦੋ ਥਾਵਾਂ ਦਾ ਜ਼ਿਕਰ ਪਹਿਲੀ ਉਦਾਸੀ ਦੇ ਸਬੰਧ ਵਿੱਚ ਆਉਂਦਾ ਹੈ?", "options": ["ਅਜਮੇਰ — ਪੁਸ਼ਕਰ", "ਕੁਰੂਕਸ਼ੇਤਰ — ਹਰਿਦੁਆਰ", "ਮੱਕਾ — ਮਦੀਨਾ", "ਹੇਰਾਤ — ਕਾਬਲ"], "explanation": "ਕੁਰੂਕਸ਼ੇਤਰ ਤੇ ਹਰਿਦੁਆਰ ਪਹਿਲੀ ਉਦਾਸੀ ਦੇ ਪੜਾਅ ਸਨ। ਅਜਮੇਰ ਤੇ ਪੁਸ਼ਕਰ ਦੂਜੀ ਉਦਾਸੀ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-184","udasis","Medium",3,
    {"stem": "Which city is associated with the Kamakhya temple in the account of the first Udasi?", "options": ["Varanasi", "Patna", "Jagannath Puri", "Guwahati"], "explanation": "Punjab Kosh places the temple in Guwahati in Assam."},
    {"stem": "पहली उदासी के विवरण में कामाख्या मंदिर का उल्लेख किस शहर के संदर्भ में है?", "options": ["वाराणसी", "पटना", "जगन्नाथ पुरी", "गुवाहाटी"], "explanation": "‘पंजाब कोश’ में असम के गुवाहाटी के कामाख्या मंदिर का उल्लेख है।"},
    {"stem": "ਪਹਿਲੀ ਉਦਾਸੀ ਦੇ ਵਰਣਨ ਵਿੱਚ ਜ਼ਿਕਰ ਕੀਤਾ ਗਿਆ ਕਾਮਾਖਿਆ ਮੰਦਰ ਕਿਸ ਸ਼ਹਿਰ ਵਿੱਚ ਹੈ?", "options": ["ਵਾਰਾਣਸੀ", "ਪਟਨਾ", "ਜਗਨਨਾਥ ਪੁਰੀ", "ਗੁਹਾਟੀ"], "explanation": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਵਿੱਚ ਆਸਾਮ ਦੇ ਗੁਹਾਟੀ ਸ਼ਹਿਰ ਦੇ ਕਾਮਾਖਿਆ ਮੰਦਰ ਦਾ ਜ਼ਿਕਰ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%9C%E0%A8%97%E0%A9%B0%E0%A8%A8%E0%A8%BE%E0%A8%A5+%E0%A8%AA%E0%A9%81%E0%A8%B0%E0%A9%80
  G("PGK-001-GAP-185","udasis","Easy",3,
    {"stem": "According to Janamsakhi tradition, where did Guru Nanak recite Gagan Mai Thaal?", "options": ["Haridwar", "Varanasi", "Gaya", "Jagannath Puri"], "explanation": "The account places the hymn at the aarti ceremony in Jagannath Puri."},
    {"stem": "जन्मसाखी परंपरा के अनुसार गुरु नानक देव जी ने ‘गगन मै थालु’ शबद कहाँ उच्चारा?", "options": ["हरिद्वार", "वाराणसी", "गया", "जगन्नाथ पुरी"], "explanation": "जगन्नाथ पुरी में आरती की साखी में इस शबद का उल्लेख है।"},
    {"stem": "ਜਨਮਸਾਖੀ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ‘ਗਗਨ ਮੈ ਥਾਲੁ’ ਸ਼ਬਦ ਕਿੱਥੇ ਉਚਾਰਿਆ?", "options": ["ਹਰਿਦੁਆਰ", "ਵਾਰਾਣਸੀ", "ਗਯਾ", "ਜਗਨਨਾਥ ਪੁਰੀ"], "explanation": "ਜਗਨਨਾਥ ਪੁਰੀ ਵਿਖੇ ਆਰਤੀ ਦੀ ਸਾਖੀ ਵਿੱਚ ਇਸ ਸ਼ਬਦ ਦਾ ਜ਼ਿਕਰ ਆਉਂਦਾ ਹੈ।"}),
  // https://www.sikhiwiki.org/index.php/Gurudwara_Nanakwara_%28Hardwar%29
  G("PGK-001-GAP-186","udasis","Easy",2,
    {"stem": "Where does the traditional account place Guru Nanak’s example of watering distant fields?", "options": ["Kurukshetra", "Prayag", "Haridwar", "Varanasi"], "explanation": "At Haridwar, he is said to have cast water westwards towards his fields in Punjab."},
    {"stem": "साखी के अनुसार गुरु नानक देव जी ने अपने खेतों को पानी देने का उदाहरण कहाँ दिया?", "options": ["कुरुक्षेत्र", "प्रयाग", "हरिद्वार", "वाराणसी"], "explanation": "हरिद्वार में गुरु जी ने पश्चिम की ओर पानी उछालकर पंजाब के अपने खेतों का उदाहरण दिया।"},
    {"stem": "ਸਾਖੀ ਅਨੁਸਾਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਆਪਣੇ ਖੇਤਾਂ ਨੂੰ ਪਾਣੀ ਦੇਣ ਦੀ ਮਿਸਾਲ ਕਿੱਥੇ ਦਿੱਤੀ?", "options": ["ਕੁਰੂਕਸ਼ੇਤਰ", "ਪ੍ਰਯਾਗ", "ਹਰਿਦੁਆਰ", "ਵਾਰਾਣਸੀ"], "explanation": "ਹਰਿਦੁਆਰ ਵਿਖੇ ਗੁਰੂ ਜੀ ਨੇ ਪੱਛਮ ਵੱਲ ਪਾਣੀ ਸੁੱਟ ਕੇ ਪੰਜਾਬ ਵਿਚਲੇ ਆਪਣੇ ਖੇਤਾਂ ਦੀ ਮਿਸਾਲ ਦਿੱਤੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-nanak-sahib/
  G("PGK-001-GAP-187","udasis","Medium",1,
    {"stem": "Which two towns in the account of Guru Nanak’s journeys are both in Assam?", "options": ["Patna — Gaya", "Dhubri — Guwahati", "Jagannath Puri — Dhaka", "Varanasi — Prayag"], "explanation": "The SGPC biography lists Dhubri and Guwahati in Assam."},
    {"stem": "गुरु नानक देव जी की यात्राओं में उल्लिखित कौन-से दोनों शहर असम में हैं?", "options": ["पटना — गया", "धुबरी — गुवाहाटी", "जगन्नाथ पुरी — ढाका", "वाराणसी — प्रयाग"], "explanation": "शिरोमणि कमेटी की जीवनी में धुबरी और गुवाहाटी को असम में बताया गया है।"},
    {"stem": "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੇ ਜੋੜੇ ਦੇ ਦੋਵੇਂ ਸ਼ਹਿਰ ਆਸਾਮ ਵਿੱਚ ਹਨ?", "options": ["ਪਟਨਾ — ਗਯਾ", "ਧੁਬਰੀ — ਗੁਹਾਟੀ", "ਜਗਨਨਾਥ ਪੁਰੀ — ਢਾਕਾ", "ਵਾਰਾਣਸੀ — ਪ੍ਰਯਾਗ"], "explanation": "ਸ਼੍ਰੋਮਣੀ ਕਮੇਟੀ ਦੀ ਜੀਵਨੀ ਵਿੱਚ ਧੁਬਰੀ ਤੇ ਗੁਹਾਟੀ ਦਾ ਜ਼ਿਕਰ ਆਸਾਮ ਦੇ ਸ਼ਹਿਰਾਂ ਵਜੋਂ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-188","udasis","Medium",0,
    {"stem": "Which city lay on the second Udasi according to Punjab Kosh?", "options": ["Ajmer", "Dhaka", "Haridwar", "Kabul"], "explanation": "The route south passed through Bikaner, Pushkar and Ajmer."},
    {"stem": "‘पंजाब कोश’ के अनुसार दूसरी उदासी में गुरु नानक देव जी किस शहर से गुज़रे?", "options": ["अजमेर", "ढाका", "हरिद्वार", "काबुल"], "explanation": "दक्षिण जाते समय वे बीकानेर, पुष्कर और अजमेर से गुज़रे।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਅਨੁਸਾਰ ਦੂਜੀ ਉਦਾਸੀ ਵੇਲੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕਿਸ ਸ਼ਹਿਰ ਵਿੱਚੋਂ ਲੰਘੇ?", "options": ["ਅਜਮੇਰ", "ਢਾਕਾ", "ਹਰਿਦੁਆਰ", "ਕਾਬਲ"], "explanation": "ਦੱਖਣ ਵੱਲ ਜਾਂਦਿਆਂ ਗੁਰੂ ਜੀ ਬੀਕਾਨੇਰ, ਪੁਸ਼ਕਰ ਤੇ ਅਜਮੇਰ ਵਿੱਚੋਂ ਲੰਘੇ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-189","udasis","Easy",2,
    {"stem": "Which Udasi extended to Sri Lanka according to Punjab Kosh?", "options": ["First Udasi", "Third Udasi", "Second Udasi", "Fourth Udasi"], "explanation": "The entry lists the southward journey to Lanka as the second Udasi."},
    {"stem": "‘पंजाब कोश’ के अनुसार गुरु नानक देव जी की कौन-सी उदासी श्रीलंका तक गई?", "options": ["पहली उदासी", "तीसरी उदासी", "दूसरी उदासी", "चौथी उदासी"], "explanation": "दक्षिण की यात्रा दूसरी उदासी थी। यह लंका तक पहुँची।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਅਨੁਸਾਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕਿਹੜੀ ਉਦਾਸੀ ਦੌਰਾਨ ਸ੍ਰੀਲੰਕਾ ਗਏ?", "options": ["ਪਹਿਲੀ ਉਦਾਸੀ", "ਤੀਜੀ ਉਦਾਸੀ", "ਦੂਜੀ ਉਦਾਸੀ", "ਚੌਥੀ ਉਦਾਸੀ"], "explanation": "ਦੱਖਣ ਵੱਲ ਦੀ ਯਾਤਰਾ ਨੂੰ ਦੂਜੀ ਉਦਾਸੀ ਕਿਹਾ ਗਿਆ ਹੈ। ਇਹ ਲੰਕਾ ਤੱਕ ਗਈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-190","udasis","Hard",2,
    {"stem": "Which pair does Punjab Kosh name on the return leg of the second Udasi?", "options": ["Kurukshetra — Haridwar", "Dhaka — Guwahati", "Multan — Pakpattan", "Mecca — Medina"], "explanation": "After Gujarat the route led through Multan and Pakpattan to Talwandi."},
    {"stem": "‘पंजाब कोश’ के अनुसार दूसरी उदासी से लौटते समय गुरु जी किन दो स्थानों से गुज़रे?", "options": ["कुरुक्षेत्र — हरिद्वार", "ढाका — गुवाहाटी", "मुल्तान — पाकपटन", "मक्का — मदीना"], "explanation": "गुजरात के बाद वे मुल्तान और पाकपटन होते हुए तलवंडी पहुँचे।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਮੁਤਾਬਕ ਦੂਜੀ ਉਦਾਸੀ ਤੋਂ ਵਾਪਸੀ ਵੇਲੇ ਗੁਰੂ ਜੀ ਕਿਹੜੀਆਂ ਦੋ ਥਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘੇ?", "options": ["ਕੁਰੂਕਸ਼ੇਤਰ — ਹਰਿਦੁਆਰ", "ਢਾਕਾ — ਗੁਹਾਟੀ", "ਮੁਲਤਾਨ — ਪਾਕਪਟਨ", "ਮੱਕਾ — ਮਦੀਨਾ"], "explanation": "ਗੁਜਰਾਤ ਤੋਂ ਬਾਅਦ ਗੁਰੂ ਜੀ ਮੁਲਤਾਨ ਤੇ ਪਾਕਪਟਨ ਰਾਹੀਂ ਤਲਵੰਡੀ ਪਹੁੰਚੇ।"}),
  // https://www.incredibleindia.gov.in/en/karnataka/bidar/guru-nanak-jhira
  G("PGK-001-GAP-191","udasis","Medium",3,
    {"stem": "Which city is home to Gurdwara Nanak Jhira Sahib, associated with Guru Nanak’s southern travels?", "options": ["Rameswaram", "Ujjain", "Dwarka", "Bidar"], "explanation": "The shrine stands in Bidar in Karnataka."},
    {"stem": "दक्षिण यात्रा से जुड़ा गुरुद्वारा नानक झीरा साहिब किस शहर में है?", "options": ["रामेश्वरम", "उज्जैन", "द्वारका", "बीदर"], "explanation": "यह गुरुद्वारा कर्नाटक के बीदर में है।"},
    {"stem": "ਦੱਖਣ ਦੀ ਯਾਤਰਾ ਨਾਲ ਸਬੰਧਤ ਗੁਰਦੁਆਰਾ ਨਾਨਕ ਝੀਰਾ ਸਾਹਿਬ ਕਿਸ ਸ਼ਹਿਰ ਵਿੱਚ ਹੈ?", "options": ["ਰਾਮੇਸ਼ਵਰਮ", "ਉਜੈਨ", "ਦੁਆਰਕਾ", "ਬਿਦਰ"], "explanation": "ਗੁਰਦੁਆਰਾ ਨਾਨਕ ਝੀਰਾ ਸਾਹਿਬ ਕਰਨਾਟਕ ਦੇ ਬਿਦਰ ਸ਼ਹਿਰ ਵਿੱਚ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-192","udasis","Easy",2,
    {"stem": "Which Udasi included Kashmir and Tibet according to Punjab Kosh?", "options": ["First Udasi", "Second Udasi", "Third Udasi", "Fourth Udasi"], "explanation": "The account places both regions on the third journey."},
    {"stem": "‘पंजाब कोश’ के अनुसार गुरु नानक देव जी कश्मीर और तिब्बत किस उदासी में गए?", "options": ["पहली उदासी", "दूसरी उदासी", "तीसरी उदासी", "चौथी उदासी"], "explanation": "कश्मीर और तिब्बत तीसरी उदासी के विवरण में हैं।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਅਨੁਸਾਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕਸ਼ਮੀਰ ਤੇ ਤਿੱਬਤ ਕਿਹੜੀ ਉਦਾਸੀ ਦੌਰਾਨ ਗਏ?", "options": ["ਪਹਿਲੀ ਉਦਾਸੀ", "ਦੂਜੀ ਉਦਾਸੀ", "ਤੀਜੀ ਉਦਾਸੀ", "ਚੌਥੀ ਉਦਾਸੀ"], "explanation": "ਕਸ਼ਮੀਰ ਤੇ ਤਿੱਬਤ ਦਾ ਜ਼ਿਕਰ ਤੀਜੀ ਉਦਾਸੀ ਦੇ ਵਰਣਨ ਵਿੱਚ ਆਉਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-193","udasis","Hard",3,
    {"stem": "Besides Kashmir and Tibet, which two regions does Punjab Kosh include in the third Udasi?", "options": ["Assam — Odisha", "Rajasthan — Gujarat", "Punjab — Assam", "Sikkim — Bhutan"], "explanation": "The entry also names Sikkim and Bhutan on this journey."},
    {"stem": "‘पंजाब कोश’ के अनुसार तीसरी उदासी में कश्मीर और तिब्बत के अलावा गुरु जी किन दो क्षेत्रों में गए?", "options": ["असम — ओडिशा", "राजस्थान — गुजरात", "पंजाब — असम", "सिक्किम — भूटान"], "explanation": "इस यात्रा के विवरण में सिक्किम और भूटान भी हैं।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਅਨੁਸਾਰ ਤੀਜੀ ਉਦਾਸੀ ਦੌਰਾਨ ਗੁਰੂ ਜੀ ਕਸ਼ਮੀਰ ਤੇ ਤਿੱਬਤ ਤੋਂ ਇਲਾਵਾ ਹੋਰ ਕਿਹੜੇ ਦੋ ਇਲਾਕਿਆਂ ਵਿੱਚ ਗਏ?", "options": ["ਆਸਾਮ — ਓਡੀਸ਼ਾ", "ਰਾਜਸਥਾਨ — ਗੁਜਰਾਤ", "ਪੰਜਾਬ — ਆਸਾਮ", "ਸਿੱਕਮ — ਭੂਟਾਨ"], "explanation": "ਤੀਜੀ ਉਦਾਸੀ ਦੇ ਵੇਰਵੇ ਵਿੱਚ ਸਿੱਕਮ ਤੇ ਭੂਟਾਨ ਵੀ ਸ਼ਾਮਲ ਹਨ।"}),
  // https://www.incredibleindia.gov.in/en/ladakh/leh/gurudwara-pathar-sahib
  G("PGK-001-GAP-194","udasis","Easy",0,
    {"stem": "In which region is Gurdwara Pathar Sahib, a shrine commemorating Guru Nanak?", "options": ["Ladakh", "Himachal Pradesh", "Sikkim", "Punjab"], "explanation": "It stands on the Leh–Kargil road in Ladakh."},
    {"stem": "गुरु नानक देव जी की स्मृति में बना गुरुद्वारा पत्थर साहिब किस क्षेत्र में है?", "options": ["लद्दाख", "हिमाचल प्रदेश", "सिक्किम", "पंजाब"], "explanation": "यह लद्दाख में लेह से कारगिल जाने वाली सड़क पर है।"},
    {"stem": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਯਾਦ ਵਿੱਚ ਬਣਿਆ ਗੁਰਦੁਆਰਾ ਪੱਥਰ ਸਾਹਿਬ ਕਿਸ ਖੇਤਰ ਵਿੱਚ ਹੈ?", "options": ["ਲੱਦਾਖ", "ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼", "ਸਿੱਕਮ", "ਪੰਜਾਬ"], "explanation": "ਇਹ ਗੁਰਦੁਆਰਾ ਲੱਦਾਖ ਵਿੱਚ ਲੇਹ ਤੋਂ ਕਾਰਗਿਲ ਜਾਣ ਵਾਲੀ ਸੜਕ ਉੱਤੇ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-195","udasis","Easy",1,
    {"stem": "Which Udasi does Punjab Kosh associate with Mecca and Medina?", "options": ["First Udasi", "Fourth Udasi", "Second Udasi", "Third Udasi"], "explanation": "The fourth journey includes Mecca, Medina and Baghdad."},
    {"stem": "‘पंजाब कोश’ में मक्का और मदीना की यात्रा किस उदासी में आती है?", "options": ["पहली उदासी", "चौथी उदासी", "दूसरी उदासी", "तीसरी उदासी"], "explanation": "चौथी उदासी के पड़ावों में मक्का, मदीना और बग़दाद हैं।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਵਿੱਚ ਮੱਕੇ ਤੇ ਮਦੀਨੇ ਦੀ ਯਾਤਰਾ ਨੂੰ ਕਿਹੜੀ ਉਦਾਸੀ ਵਿੱਚ ਗਿਣਿਆ ਗਿਆ ਹੈ?", "options": ["ਪਹਿਲੀ ਉਦਾਸੀ", "ਚੌਥੀ ਉਦਾਸੀ", "ਦੂਜੀ ਉਦਾਸੀ", "ਤੀਜੀ ਉਦਾਸੀ"], "explanation": "ਚੌਥੀ ਉਦਾਸੀ ਦੇ ਪੜਾਵਾਂ ਵਿੱਚ ਮੱਕਾ, ਮਦੀਨਾ ਤੇ ਬਗ਼ਦਾਦ ਸ਼ਾਮਲ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-196","udasis","Hard",3,
    {"stem": "Which pair of cities appears in the fourth Udasi in Punjab Kosh?", "options": ["Ajmer — Bikaner", "Gaya — Patna", "Somnath — Dwarka", "Herat — Kabul"], "explanation": "The entry names Herat and Kabul in Afghanistan among the stops."},
    {"stem": "‘पंजाब कोश’ के अनुसार कौन-से दोनों शहर चौथी उदासी के पड़ाव थे?", "options": ["अजमेर — बीकानेर", "गया — पटना", "सोमनाथ — द्वारका", "हेरात — काबुल"], "explanation": "चौथी यात्रा के विवरण में अफ़ग़ानिस्तान के हेरात और काबुल आते हैं।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਅਨੁਸਾਰ ਕਿਹੜੇ ਦੋ ਸ਼ਹਿਰ ਚੌਥੀ ਉਦਾਸੀ ਦੇ ਪੜਾਅ ਸਨ?", "options": ["ਅਜਮੇਰ — ਬੀਕਾਨੇਰ", "ਗਯਾ — ਪਟਨਾ", "ਸੋਮਨਾਥ — ਦੁਆਰਕਾ", "ਹੇਰਾਤ — ਕਾਬਲ"], "explanation": "ਕੋਸ਼ ਵਿੱਚ ਅਫ਼ਗਾਨਿਸਤਾਨ ਦੇ ਹੇਰਾਤ ਤੇ ਕਾਬਲ ਸ਼ਹਿਰਾਂ ਦਾ ਜ਼ਿਕਰ ਚੌਥੀ ਉਦਾਸੀ ਵਿੱਚ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%9C%E0%A9%80%E0%A8%B5%E0%A8%A8%2C+%E0%A8%95%E0%A8%BE%E0%A9%9B%E0%A9%80
  G("PGK-001-GAP-197","udasis","Medium",0,
    {"stem": "According to the sakhi, where did Qazi Jiwan meet Guru Nanak?", "options": ["Mecca", "Baghdad", "Kabul", "Herat"], "explanation": "The Mecca narrative describes Qazi Jiwan objecting to the direction of the Guru’s feet."},
    {"stem": "साखी के अनुसार काज़ी जीवन की गुरु नानक देव जी से भेंट कहाँ हुई?", "options": ["मक्का", "बग़दाद", "काबुल", "हेरात"], "explanation": "मक्का की साखी में काज़ी जीवन ने गुरु जी के काबा की ओर पैर करने पर आपत्ति की थी।"},
    {"stem": "ਸਾਖੀ ਅਨੁਸਾਰ ਕਾਜ਼ੀ ਜੀਵਨ ਦੀ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨਾਲ ਮੁਲਾਕਾਤ ਕਿੱਥੇ ਹੋਈ?", "options": ["ਮੱਕਾ", "ਬਗ਼ਦਾਦ", "ਕਾਬਲ", "ਹੇਰਾਤ"], "explanation": "ਮੱਕੇ ਦੀ ਸਾਖੀ ਵਿੱਚ ਕਾਜ਼ੀ ਜੀਵਨ ਨੇ ਗੁਰੂ ਜੀ ਦੇ ਕਾਅਬੇ ਵੱਲ ਪੈਰ ਕਰਨ ’ਤੇ ਇਤਰਾਜ਼ ਕੀਤਾ ਸੀ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AC%E0%A9%9A%E0%A8%A6%E0%A8%BE%E0%A8%A6
  G("PGK-001-GAP-198","udasis","Medium",2,
    {"stem": "In Bhai Gurdas’s account of the journey to Mecca, outside which city did Guru Nanak and Bhai Mardana camp?", "options": ["Medina", "Pakpattan", "Baghdad", "Ajmer"], "explanation": "Bhai Gurdas describes their stay outside Baghdad."},
    {"stem": "भाई गुरदास जी की वार के अनुसार मक्का की यात्रा में गुरु नानक देव जी और भाई मरदाना जी किस शहर के बाहर ठहरे?", "options": ["मदीना", "पाकपटन", "बग़दाद", "अजमेर"], "explanation": "वार में बग़दाद के बाहर ठहरने का वर्णन है।"},
    {"stem": "ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਦੀ ਵਾਰ ਅਨੁਸਾਰ ਮੱਕੇ ਦੀ ਯਾਤਰਾ ਵੇਲੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਤੇ ਭਾਈ ਮਰਦਾਨਾ ਜੀ ਕਿਸ ਸ਼ਹਿਰ ਦੇ ਬਾਹਰ ਠਹਿਰੇ?", "options": ["ਮਦੀਨਾ", "ਪਾਕਪਟਨ", "ਬਗ਼ਦਾਦ", "ਅਜਮੇਰ"], "explanation": "ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਨੇ ਬਗ਼ਦਾਦ ਪਹੁੰਚ ਕੇ ਸ਼ਹਿਰ ਤੋਂ ਬਾਹਰ ਡੇਰਾ ਲਾਉਣ ਦਾ ਜ਼ਿਕਰ ਕੀਤਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-199","udasis","Medium",0,
    {"stem": "What is the present name of Saidpur in accounts of Guru Nanak’s travels?", "options": ["Eminabad", "Tulamba", "Hasan Abdal", "Pakpattan"], "explanation": "Saidpur, mentioned in accounts of Babur’s invasion, is now called Eminabad."},
    {"stem": "गुरु नानक देव जी की यात्राओं में वर्णित सैदपुर का आज क्या नाम है?", "options": ["एमनाबाद", "तुलंभा", "हसन अब्दाल", "पाकपटन"], "explanation": "सैदपुर अब एमनाबाद कहलाता है। बाबर के आक्रमण के संदर्भ में यह नगर आता है।"},
    {"stem": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀਆਂ ਯਾਤਰਾਵਾਂ ਦੇ ਵਰਣਨ ਵਿੱਚ ਆਉਂਦਾ ਸੈਦਪੁਰ ਅੱਜ ਕਿਸ ਨਾਂ ਨਾਲ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ?", "options": ["ਏਮਨਾਬਾਦ", "ਤੁਲੰਭਾ", "ਹਸਨ ਅਬਦਾਲ", "ਪਾਕਪਟਨ"], "explanation": "ਸੈਦਪੁਰ ਦਾ ਅਜੋਕਾ ਨਾਂ ਏਮਨਾਬਾਦ ਹੈ। ਬਾਬਰ ਦੇ ਹਮਲੇ ਦੇ ਸਬੰਧ ਵਿੱਚ ਇਸ ਨਗਰ ਦਾ ਜ਼ਿਕਰ ਆਉਂਦਾ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B2%E0%A8%BE%E0%A8%B2%E0%A9%8B
  G("PGK-001-GAP-200","udasis","Easy",3,
    {"stem": "Which town was home to Bhai Lalo?", "options": ["Lahore", "Tulamba", "Multan", "Saidpur"], "explanation": "Bhai Lalo was a carpenter from Saidpur."},
    {"stem": "भाई लालो जी किस नगर के निवासी थे?", "options": ["लाहौर", "तुलंभा", "मुल्तान", "सैदपुर"], "explanation": "भाई लालो जी सैदपुर के निवासी थे और बढ़ई का काम करते थे।"},
    {"stem": "ਭਾਈ ਲਾਲੋ ਜੀ ਕਿਸ ਨਗਰ ਦੇ ਵਸਨੀਕ ਸਨ?", "options": ["ਲਾਹੌਰ", "ਤੁਲੰਭਾ", "ਮੁਲਤਾਨ", "ਸੈਦਪੁਰ"], "explanation": "ਭਾਈ ਲਾਲੋ ਜੀ ਸੈਦਪੁਰ ਦੇ ਰਹਿਣ ਵਾਲੇ ਸਨ ਤੇ ਤਰਖਾਣ ਦਾ ਕੰਮ ਕਰਦੇ ਸਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A9%B1%E0%A8%9C%E0%A8%A3+%E0%A8%A0%E0%A9%B1%E0%A8%97
  G("PGK-001-GAP-201","udasis","Medium",1,
    {"stem": "Whom do the Janamsakhis associate with Guru Nanak’s visit to Tulamba?", "options": ["Wali Qandhari", "Sajjan Thagg", "Malik Bhago", "Qazi Jiwan"], "explanation": "The story describes how Sajjan’s life changed after hearing Guru Nanak."},
    {"stem": "जन्मसाखियों के अनुसार तुलंभा में गुरु नानक देव जी किससे मिले?", "options": ["वली कंधारी", "सज्जन ठग", "मलिक भागो", "काज़ी जीवन"], "explanation": "तुलंभा की साखी में सज्जन ठग के जीवन में गुरु जी की शिक्षा से आए बदलाव का वर्णन है।"},
    {"stem": "ਜਨਮਸਾਖੀਆਂ ਅਨੁਸਾਰ ਤੁਲੰਭੇ ਦੀ ਫੇਰੀ ਵੇਲੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕਿਸ ਨੂੰ ਮਿਲੇ?", "options": ["ਵਲੀ ਕੰਧਾਰੀ", "ਸੱਜਣ ਠੱਗ", "ਮਲਿਕ ਭਾਗੋ", "ਕਾਜ਼ੀ ਜੀਵਨ"], "explanation": "ਤੁਲੰਭੇ ਨਾਲ ਸੱਜਣ ਠੱਗ ਦੀ ਸਾਖੀ ਜੁੜੀ ਹੈ। ਗੁਰੂ ਜੀ ਦੇ ਉਪਦੇਸ਼ ਨਾਲ ਉਸ ਦਾ ਜੀਵਨ ਬਦਲ ਗਿਆ।"}),
  // https://ns1.punjabipedia.org/topic.aspx?txt=%E0%A8%B5%E0%A8%B2%E0%A9%80+%E0%A8%95%E0%A9%B0%E0%A8%A7%E0%A8%BE%E0%A8%B0%E0%A9%80
  G("PGK-001-GAP-202","udasis","Medium",2,
    {"stem": "In the Hasan Abdal narrative, which faqir did Bhai Mardana approach for water?", "options": ["Qazi Jiwan", "Sajjan Thagg", "Wali Qandhari", "Malik Bhago"], "explanation": "The account names Wali Qandhari, who lived on a nearby hill."},
    {"stem": "हसन अब्दाल की साखी में भाई मरदाना जी किस फ़कीर के पास पानी लेने गए थे?", "options": ["काज़ी जीवन", "सज्जन ठग", "वली कंधारी", "मलिक भागो"], "explanation": "साखी में पास की पहाड़ी पर रहने वाले फ़कीर का नाम वली कंधारी है।"},
    {"stem": "ਹਸਨ ਅਬਦਾਲ ਦੀ ਸਾਖੀ ਵਿੱਚ ਭਾਈ ਮਰਦਾਨਾ ਜੀ ਕਿਸ ਫ਼ਕੀਰ ਕੋਲ ਪਾਣੀ ਲੈਣ ਗਏ ਸਨ?", "options": ["ਕਾਜ਼ੀ ਜੀਵਨ", "ਸੱਜਣ ਠੱਗ", "ਵਲੀ ਕੰਧਾਰੀ", "ਮਲਿਕ ਭਾਗੋ"], "explanation": "ਸਾਖੀ ਵਿੱਚ ਹਸਨ ਅਬਦਾਲ ਨੇੜੇ ਪਹਾੜੀ ਉੱਤੇ ਰਹਿਣ ਵਾਲੇ ਫ਼ਕੀਰ ਦਾ ਨਾਂ ਵਲੀ ਕੰਧਾਰੀ ਹੈ।"}),
  // https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%AA%E0%A9%B0%E0%A8%9C%E0%A8%BE+%E0%A8%B8%E0%A8%BE%E0%A8%B9%E0%A8%BF%E0%A8%AC
  G("PGK-001-GAP-203","udasis","Easy",1,
    {"stem": "Which town in Pakistan is home to Gurdwara Panja Sahib?", "options": ["Multan", "Hasan Abdal", "Pakpattan", "Lahore"], "explanation": "The shrine commemorating Guru Nanak stands in Hasan Abdal in Punjab, Pakistan."},
    {"stem": "गुरु नानक देव जी से जुड़ा गुरुद्वारा पंजा साहिब पाकिस्तान के किस कस्बे में है?", "options": ["मुल्तान", "हसन अब्दाल", "पाकपटन", "लाहौर"], "explanation": "यह गुरुद्वारा पाकिस्तान के पंजाब प्रांत के हसन अब्दाल में है।"},
    {"stem": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨਾਲ ਸਬੰਧਤ ਗੁਰਦੁਆਰਾ ਪੰਜਾ ਸਾਹਿਬ ਪਾਕਿਸਤਾਨ ਦੇ ਕਿਸ ਕਸਬੇ ਵਿੱਚ ਹੈ?", "options": ["ਮੁਲਤਾਨ", "ਹਸਨ ਅਬਦਾਲ", "ਪਾਕਪਟਨ", "ਲਾਹੌਰ"], "explanation": "ਇਹ ਗੁਰਦੁਆਰਾ ਪਾਕਿਸਤਾਨੀ ਪੰਜਾਬ ਦੇ ਹਸਨ ਅਬਦਾਲ ਵਿੱਚ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95-%E0%A8%AE%E0%A8%A4%E0%A8%BE
  G("PGK-001-GAP-204","udasis","Medium",0,
    {"stem": "What is the former centre of the yogis at Gorakhmatta now called?", "options": ["Nanakmatta", "Achal Batala", "Kartarpur", "Sultanpur Lodhi"], "explanation": "Janamsakhi tradition associates the change of name to Nanakmatta with Guru Nanak’s visit."},
    {"stem": "गोरखमता नामक पुराना योगी केंद्र आज किस नाम से जाना जाता है?", "options": ["नानकमत्ता", "अचल बटाला", "करतारपुर", "सुल्तानपुर लोधी"], "explanation": "जन्मसाखी परंपरा में गुरु जी की यात्रा के बाद गोरखमता का नाम नानकमत्ता पड़ने का उल्लेख है।"},
    {"stem": "ਜੋਗੀਆਂ ਦਾ ਪੁਰਾਣਾ ਕੇਂਦਰ ਗੋਰਖਮਤਾ ਅੱਜ ਕਿਸ ਨਾਂ ਨਾਲ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ?", "options": ["ਨਾਨਕਮਤਾ", "ਅਚਲ ਬਟਾਲਾ", "ਕਰਤਾਰਪੁਰ", "ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ"], "explanation": "ਜਨਮਸਾਖੀ ਪਰੰਪਰਾ ਵਿੱਚ ਗੁਰੂ ਜੀ ਦੀ ਫੇਰੀ ਮਗਰੋਂ ਗੋਰਖਮਤਾ ਦਾ ਨਾਂ ਨਾਨਕਮਤਾ ਪੈਣ ਦਾ ਜ਼ਿਕਰ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%85%E0%A8%9A%E0%A8%B2-%E0%A8%B5%E0%A8%9F%E0%A8%BE%E0%A8%B2%E0%A8%BE
  G("PGK-001-GAP-205","udasis","Medium",3,
    {"stem": "According to Bhai Gurdas’s first Var, where did Guru Nanak converse with the Siddhas at a Shivratri fair?", "options": ["Pakpattan", "Talwandi", "Saidpur", "Achal Batala"], "explanation": "The first Var describes this gathering at Achal Batala."},
    {"stem": "भाई गुरदास जी की पहली वार के अनुसार शिवरात्रि मेले में गुरु नानक देव जी ने सिद्धों से कहाँ संवाद किया?", "options": ["पाकपटन", "तलवंडी", "सैदपुर", "अचल बटाला"], "explanation": "पहली वार में अचल बटाला के मेले में सिद्धों से संवाद का उल्लेख है।"},
    {"stem": "ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਦੀ ਪਹਿਲੀ ਵਾਰ ਅਨੁਸਾਰ ਸ਼ਿਵਰਾਤਰੀ ਦੇ ਮੇਲੇ ਵੇਲੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਸਿੱਧਾਂ ਨਾਲ ਗੋਸ਼ਟੀ ਕਿੱਥੇ ਕੀਤੀ?", "options": ["ਪਾਕਪਟਨ", "ਤਲਵੰਡੀ", "ਸੈਦਪੁਰ", "ਅਚਲ ਬਟਾਲਾ"], "explanation": "ਪਹਿਲੀ ਵਾਰ ਵਿੱਚ ਅਚਲ ਬਟਾਲੇ ਦੇ ਮੇਲੇ ਵੇਲੇ ਸਿੱਧਾਂ ਨਾਲ ਹੋਈ ਗੋਸ਼ਟੀ ਦਾ ਵਰਣਨ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-206","udasis","Hard",1,
    {"stem": "Which ragas does Punjab Kosh mention in connection with Guru Nanak’s hymns about the attack on Saidpur?", "options": ["Gauri — Suhi", "Asa — Tilang", "Majh — Malar", "Ramkali — Dhanasari"], "explanation": "The entry names Asa and Tilang when describing the suffering at Saidpur."},
    {"stem": "‘पंजाब कोश’ में सैदपुर पर बाबर के आक्रमण के संदर्भ में गुरु नानक देव जी की बाणी के किन दो रागों का उल्लेख है?", "options": ["गौड़ी — सूही", "आसा — तिलंग", "माझ — मलार", "रामकली — धनासरी"], "explanation": "इस प्रसंग में राग आसा और राग तिलंग का उल्लेख है।"},
    {"stem": "‘ਪੰਜਾਬ ਕੋਸ਼’ ਵਿੱਚ ਸੈਦਪੁਰ ਉੱਤੇ ਬਾਬਰ ਦੇ ਹਮਲੇ ਦੇ ਪ੍ਰਸੰਗ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਬਾਣੀ ਦੇ ਕਿਹੜੇ ਦੋ ਰਾਗਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ?", "options": ["ਗਉੜੀ — ਸੂਹੀ", "ਆਸਾ — ਤਿਲੰਗ", "ਮਾਝ — ਮਲਾਰ", "ਰਾਮਕਲੀ — ਧਨਾਸਰੀ"], "explanation": "ਇਸ ਪ੍ਰਸੰਗ ਵਿੱਚ ਰਾਗ ਆਸਾ ਤੇ ਰਾਗ ਤਿਲੰਗ ਦਾ ਜ਼ਿਕਰ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%A8%E0%A8%BE%E0%A8%A8%E0%A8%95+%E0%A8%A6%E0%A9%87%E0%A8%B5+%E0%A8%97%E0%A9%81%E0%A8%B0%E0%A9%82
  G("PGK-001-GAP-207","udasis","Easy",3,
    {"stem": "On which river stood the Kartarpur where Guru Nanak settled after his travels?", "options": ["Beas", "Sutlej", "Chenab", "Ravi"], "explanation": "Guru Nanak settled at Kartarpur on the banks of the Ravi."},
    {"stem": "उदासियों के बाद गुरु नानक देव जी जिस करतारपुर में बसे, वह किस नदी के किनारे था?", "options": ["ब्यास", "सतलुज", "चनाब", "रावी"], "explanation": "गुरु जी यात्राओं के बाद रावी के तट पर बसे करतारपुर में रहे।"},
    {"stem": "ਉਦਾਸੀਆਂ ਮਗਰੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਜਿਸ ਕਰਤਾਰਪੁਰ ਵਿੱਚ ਵਸੇ, ਉਹ ਕਿਸ ਦਰਿਆ ਦੇ ਕੰਢੇ ਸੀ?", "options": ["ਬਿਆਸ", "ਸਤਲੁਜ", "ਚਨਾਬ", "ਰਾਵੀ"], "explanation": "ਗੁਰੂ ਜੀ ਨੇ ਯਾਤਰਾਵਾਂ ਮਗਰੋਂ ਰਾਵੀ ਦੇ ਕੰਢੇ ਵਸਾਏ ਕਰਤਾਰਪੁਰ ਵਿੱਚ ਨਿਵਾਸ ਕੀਤਾ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%9C%E0%A8%AA%E0%A9%81+%E0%A8%9C%E0%A9%80
  G("PGK-001-GAP-208","gurbani","Easy",1,
    {"stem": "How many pauris lie between the opening and closing saloks of Japji Sahib?", "options": ["24", "38", "40", "32"], "explanation": "Japji Sahib has 38 pauris framed by a salok at each end."},
    {"stem": "जपुजी साहिब में आरंभ और अंत के सलोकों के बीच कितनी पौड़ियाँ हैं?", "options": ["24", "38", "40", "32"], "explanation": "जपुजी साहिब की 38 पौड़ियों के पहले और बाद में एक-एक सलोक है।"},
    {"stem": "ਜਪੁਜੀ ਸਾਹਿਬ ਵਿੱਚ ਆਰੰਭ ਤੇ ਅੰਤ ਦੇ ਸਲੋਕਾਂ ਵਿਚਕਾਰ ਕਿੰਨੀਆਂ ਪਉੜੀਆਂ ਹਨ?", "options": ["24", "38", "40", "32"], "explanation": "ਜਪੁਜੀ ਸਾਹਿਬ ਵਿੱਚ 38 ਪਉੜੀਆਂ ਹਨ। ਇਨ੍ਹਾਂ ਤੋਂ ਪਹਿਲਾਂ ਤੇ ਪਿੱਛੋਂ ਇੱਕ-ਇੱਕ ਸਲੋਕ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AA%E0%A9%B0%E0%A8%9A+%E0%A8%96%E0%A9%B0%E0%A8%A1
  G("PGK-001-GAP-209","gurbani","Medium",1,
    {"stem": "Which of the five khands in Japji Sahib immediately follows Gian Khand?", "options": ["Dharam Khand", "Saram Khand", "Karam Khand", "Sach Khand"], "explanation": "The order is Dharam Khand, Gian Khand, Saram Khand, Karam Khand and Sach Khand."},
    {"stem": "जपुजी साहिब के पाँच खंडों में ज्ञान खंड के ठीक बाद कौन-सा खंड आता है?", "options": ["धरम खंड", "सरम खंड", "करम खंड", "सच खंड"], "explanation": "क्रम है धरम खंड, ज्ञान खंड, सरम खंड, करम खंड और सच खंड।"},
    {"stem": "ਜਪੁਜੀ ਸਾਹਿਬ ਦੇ ਪੰਜ ਖੰਡਾਂ ਵਿੱਚ ਗਿਆਨ ਖੰਡ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਕਿਹੜਾ ਖੰਡ ਆਉਂਦਾ ਹੈ?", "options": ["ਧਰਮ ਖੰਡ", "ਸਰਮ ਖੰਡ", "ਕਰਮ ਖੰਡ", "ਸਚ ਖੰਡ"], "explanation": "ਪੰਜ ਖੰਡਾਂ ਦਾ ਕ੍ਰਮ ਧਰਮ ਖੰਡ, ਗਿਆਨ ਖੰਡ, ਸਰਮ ਖੰਡ, ਕਰਮ ਖੰਡ ਤੇ ਸਚ ਖੰਡ ਹੈ।"}),
  // https://ns2.punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A9%81%E0%A8%96%E0%A8%AE%E0%A8%A8%E0%A9%80
  G("PGK-001-GAP-210","gurbani","Medium",2,
    {"stem": "Which pair identifies the composer and raga of Sukhmani Sahib?", "options": ["Guru Nanak — Gauri", "Guru Arjan — Suhi", "Guru Arjan — Gauri", "Guru Ram Das — Majh"], "explanation": "Guru Arjan composed Sukhmani Sahib in Raga Gauri."},
    {"stem": "सुखमनी साहिब के रचयिता और राग का सही मेल कौन-सा है?", "options": ["गुरु नानक देव जी — गौड़ी", "गुरु अर्जन देव जी — सूही", "गुरु अर्जन देव जी — गौड़ी", "गुरु राम दास जी — माझ"], "explanation": "गुरु अर्जन देव जी की रचना सुखमनी साहिब राग गौड़ी में दर्ज है।"},
    {"stem": "ਸੁਖਮਨੀ ਸਾਹਿਬ ਦੇ ਰਚਨਹਾਰ ਤੇ ਰਾਗ ਦਾ ਸਹੀ ਜੋੜਾ ਕਿਹੜਾ ਹੈ?", "options": ["ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ — ਗਉੜੀ", "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ — ਸੂਹੀ", "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ — ਗਉੜੀ", "ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ — ਮਾਝ"], "explanation": "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਰਚਨਾ ਸੁਖਮਨੀ ਸਾਹਿਬ ਰਾਗ ਗਉੜੀ ਵਿੱਚ ਦਰਜ ਹੈ।"}),
  // https://ns2.punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A9%81%E0%A8%96%E0%A8%AE%E0%A8%A8%E0%A9%80
  G("PGK-001-GAP-211","gurbani","Medium",1,
    {"stem": "How many ashtapadis are there in Sukhmani Sahib?", "options": ["16", "24", "32", "40"], "explanation": "It contains 24 ashtapadis, each with eight padas."},
    {"stem": "सुखमनी साहिब में कितनी अष्टपदियाँ हैं?", "options": ["16", "24", "32", "40"], "explanation": "इस बाणी में 24 अष्टपदियाँ हैं। हर अष्टपदी में आठ पद हैं।"},
    {"stem": "ਸੁਖਮਨੀ ਸਾਹਿਬ ਵਿੱਚ ਕਿੰਨੀਆਂ ਅਸਟਪਦੀਆਂ ਹਨ?", "options": ["16", "24", "32", "40"], "explanation": "ਸੁਖਮਨੀ ਸਾਹਿਬ ਦੀਆਂ 24 ਅਸਟਪਦੀਆਂ ਹਨ। ਹਰ ਅਸਟਪਦੀ ਵਿੱਚ ਅੱਠ ਪਦੇ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%85%E0%A8%A8%E0%A9%B0%E0%A8%A6+%E0%A8%B8%E0%A8%BE%E0%A8%B9%E0%A8%BF%E0%A8%AC
  G("PGK-001-GAP-212","gurbani","Medium",3,
    {"stem": "Which pair gives the composer and raga of Anand Sahib?", "options": ["Guru Ram Das — Ramkali", "Guru Amar Das — Asa", "Guru Arjan — Gauri", "Guru Amar Das — Ramkali"], "explanation": "Guru Amar Das composed Anand Sahib in Raga Ramkali."},
    {"stem": "आनंद साहिब के रचयिता और राग का सही मेल कौन-सा है?", "options": ["गुरु राम दास जी — रामकली", "गुरु अमर दास जी — आसा", "गुरु अर्जन देव जी — गौड़ी", "गुरु अमर दास जी — रामकली"], "explanation": "गुरु अमर दास जी की बाणी ‘अनंदु’ राग रामकली में दर्ज है।"},
    {"stem": "ਅਨੰਦ ਸਾਹਿਬ ਦੇ ਰਚਨਹਾਰ ਤੇ ਰਾਗ ਦਾ ਸਹੀ ਮੇਲ ਕਿਹੜਾ ਹੈ?", "options": ["ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ — ਰਾਮਕਲੀ", "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ — ਆਸਾ", "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ — ਗਉੜੀ", "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ — ਰਾਮਕਲੀ"], "explanation": "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦੀ ਬਾਣੀ ‘ਅਨੰਦੁ’ ਰਾਗ ਰਾਮਕਲੀ ਵਿੱਚ ਦਰਜ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%85%E0%A8%A8%E0%A9%B0%E0%A8%A6+%E0%A8%B8%E0%A8%BE%E0%A8%B9%E0%A8%BF%E0%A8%AC
  G("PGK-001-GAP-213","gurbani","Easy",0,
    {"stem": "How many pauris are in the complete Anand Sahib?", "options": ["40", "38", "24", "52"], "explanation": "The full composition has 40 pauris. The shorter reading includes the first five and the last."},
    {"stem": "आनंद साहिब के संपूर्ण पाठ में कितनी पौड़ियाँ हैं?", "options": ["40", "38", "24", "52"], "explanation": "पूर्ण पाठ में 40 पौड़ियाँ हैं। संक्षिप्त पाठ में पहली पाँच और अंतिम पौड़ी पढ़ी जाती हैं।"},
    {"stem": "ਅਨੰਦ ਸਾਹਿਬ ਦੇ ਸੰਪੂਰਨ ਪਾਠ ਵਿੱਚ ਕਿੰਨੀਆਂ ਪਉੜੀਆਂ ਹਨ?", "options": ["40", "38", "24", "52"], "explanation": "ਅਨੰਦ ਸਾਹਿਬ ਦੀਆਂ ਕੁੱਲ 40 ਪਉੜੀਆਂ ਹਨ। ਸੰਖੇਪ ਪਾਠ ਵਿੱਚ ਪਹਿਲੀਆਂ ਪੰਜ ਤੇ ਅੰਤਲੀ ਪਉੜੀ ਪੜ੍ਹੀ ਜਾਂਦੀ ਹੈ।"}),
  // https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%86%E0%A8%B8%E0%A8%BE+%E0%A8%A6%E0%A9%80+%E0%A8%B5%E0%A8%BE%E0%A8%B0
  G("PGK-001-GAP-214","gurbani","Medium",2,
    {"stem": "Who composed the pauris of Asa di Var?", "options": ["Guru Arjan", "Guru Ram Das", "Guru Nanak", "Guru Amar Das"], "explanation": "Guru Nanak composed the 24 pauris of Asa di Var."},
    {"stem": "आसा दी वार की पौड़ियाँ किस गुरु ने रचीं?", "options": ["गुरु अर्जन देव जी", "गुरु राम दास जी", "गुरु नानक देव जी", "गुरु अमर दास जी"], "explanation": "आसा दी वार की 24 पौड़ियाँ गुरु नानक देव जी की रचना हैं।"},
    {"stem": "ਆਸਾ ਦੀ ਵਾਰ ਦੀਆਂ ਪਉੜੀਆਂ ਕਿਸ ਗੁਰੂ ਸਾਹਿਬ ਨੇ ਰਚੀਆਂ?", "options": ["ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ", "ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ", "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ", "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ"], "explanation": "ਆਸਾ ਦੀ ਵਾਰ ਦੀਆਂ 24 ਪਉੜੀਆਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਰਚਨਾ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AC%E0%A8%BE%E0%A8%B0%E0%A8%B9%E0%A8%AE%E0%A8%BE%E0%A8%B9%E0%A8%BE+%E0%A8%A4%E0%A9%81%E0%A8%96%E0%A8%BE%E0%A8%B0%E0%A9%80+%3A+%E0%A8%AE%E0%A8%A8%E0%A9%8B%E0%A8%B5%E0%A8%BF%E0%A8%97%E0%A8%BF%E0%A8%86%E0%A8%A8%E0%A8%95+%E0%A8%85%E0%A8%A7%E0%A8%BF%E0%A8%90%E0%A8%A8
  G("PGK-001-GAP-215","gurbani","Hard",2,
    {"stem": "In which ragas are the Barah Maha compositions of Guru Nanak and Guru Arjan respectively?", "options": ["Majh — Tukhari", "Asa — Gauri", "Tukhari — Majh", "Gauri — Asa"], "explanation": "Guru Nanak’s Barah Maha is in Tukhari and Guru Arjan’s in Majh."},
    {"stem": "गुरु नानक देव जी और गुरु अर्जन देव जी के बारहमाहे क्रमशः किन रागों में हैं?", "options": ["माझ — तुखारी", "आसा — गौड़ी", "तुखारी — माझ", "गौड़ी — आसा"], "explanation": "गुरु नानक देव जी का बारहमाहा राग तुखारी में और गुरु अर्जन देव जी का राग माझ में है।"},
    {"stem": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਤੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੇ ਬਾਰਹਮਾਹੇ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਰਾਗਾਂ ਵਿੱਚ ਹਨ?", "options": ["ਮਾਝ — ਤੁਖਾਰੀ", "ਆਸਾ — ਗਉੜੀ", "ਤੁਖਾਰੀ — ਮਾਝ", "ਗਉੜੀ — ਆਸਾ"], "explanation": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦਾ ਬਾਰਹਮਾਹਾ ਰਾਗ ਤੁਖਾਰੀ ਵਿੱਚ ਤੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦਾ ਰਾਗ ਮਾਝ ਵਿੱਚ ਹੈ।"}),
  // https://ns1.punjabipedia.org/topic.aspx?txt=%E0%A8%AC%E0%A8%BE%E0%A8%B5%E0%A8%A8+%E0%A8%85%E0%A9%B1%E0%A8%96%E0%A8%B0%E0%A9%80
  G("PGK-001-GAP-216","gurbani","Hard",2,
    {"stem": "Besides Guru Arjan, which Bhagat has a Bavan Akhri composition in Raga Gauri?", "options": ["Bhagat Ravidas", "Bhagat Namdev", "Bhagat Kabir", "Baba Farid"], "explanation": "The Bavan Akhri compositions of Bhagat Kabir and Guru Arjan both appear in Gauri."},
    {"stem": "राग गौड़ी में गुरु अर्जन देव जी के अलावा किस भगत की ‘बावन अखरी’ दर्ज है?", "options": ["भगत रविदास जी", "भगत नामदेव जी", "भगत कबीर जी", "बाबा फ़रीद जी"], "explanation": "भगत कबीर जी और गुरु अर्जन देव जी की बावन अखरी रचनाएँ राग गौड़ी में हैं।"},
    {"stem": "ਰਾਗ ਗਉੜੀ ਵਿੱਚ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਤੋਂ ਇਲਾਵਾ ਕਿਸ ਭਗਤ ਦੀ ‘ਬਾਵਨ ਅਖਰੀ’ ਵੀ ਦਰਜ ਹੈ?", "options": ["ਭਗਤ ਰਵਿਦਾਸ ਜੀ", "ਭਗਤ ਨਾਮਦੇਵ ਜੀ", "ਭਗਤ ਕਬੀਰ ਜੀ", "ਬਾਬਾ ਫ਼ਰੀਦ ਜੀ"], "explanation": "ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਵਿੱਚ ਭਗਤ ਕਬੀਰ ਜੀ ਤੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀਆਂ ਬਾਵਨ ਅਖਰੀ ਰਚਨਾਵਾਂ ਰਾਗ ਗਉੜੀ ਵਿੱਚ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A8%B2%E0%A9%8B%E0%A8%95+%E0%A8%AE%E0%A8%B9%E0%A8%B2%E0%A8%BE+%E0%A9%AF
  G("PGK-001-GAP-217","gurbani","Hard",3,
    {"stem": "How many saloks appear under the heading Salok Mahalla Nauvan in Sri Guru Granth Sahib?", "options": ["52", "55", "59", "57"], "explanation": "This heading contains 57 saloks by Guru Tegh Bahadur."},
    {"stem": "श्री गुरु ग्रंथ साहिब जी में ‘सलोक महला ९’ शीर्षक के अंतर्गत कितने सलोक हैं?", "options": ["52", "55", "59", "57"], "explanation": "इस शीर्षक के अंतर्गत गुरु तेग बहादुर जी के 57 सलोक हैं।"},
    {"stem": "ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਵਿੱਚ ‘ਸਲੋਕ ਮਹਲਾ ੯’ ਸਿਰਲੇਖ ਹੇਠ ਕਿੰਨੇ ਸਲੋਕ ਹਨ?", "options": ["52", "55", "59", "57"], "explanation": "ਇਸ ਸਿਰਲੇਖ ਹੇਠ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੇ 57 ਸਲੋਕ ਹਨ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AC%E0%A8%BE%E0%A8%A3%E0%A9%80+%E0%A8%A6%E0%A8%BE+%E0%A8%B8%E0%A9%B0%E0%A8%AA%E0%A8%BE%E0%A8%A6%E0%A8%95%E0%A9%80+%E0%A8%B5%E0%A8%BF%E0%A8%A7%E0%A8%BE%E0%A8%A8
  G("PGK-001-GAP-218","gurbani","Medium",0,
    {"stem": "How many principal ragas are used to organise the raga sections of Sri Guru Granth Sahib?", "options": ["31", "30", "32", "36"], "explanation": "The hymns in these sections are arranged under 31 principal ragas."},
    {"stem": "श्री गुरु ग्रंथ साहिब जी की बाणी के संगीतात्मक वर्गीकरण में कितने मुख्य राग हैं?", "options": ["31", "30", "32", "36"], "explanation": "रागों के अनुसार व्यवस्थित बाणी को 31 मुख्य रागों में बाँटा गया है।"},
    {"stem": "ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੀ ਬਾਣੀ ਦੇ ਸੰਗੀਤਕ ਵਰਗੀਕਰਨ ਵਿੱਚ ਕਿੰਨੇ ਮੁੱਖ ਰਾਗ ਹਨ?", "options": ["31", "30", "32", "36"], "explanation": "ਰਾਗਾਂ ਅਨੁਸਾਰ ਦਰਜ ਬਾਣੀ ਨੂੰ 31 ਮੁੱਖ ਰਾਗਾਂ ਵਿੱਚ ਵੰਡਿਆ ਗਿਆ ਹੈ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%9F%E0%A8%BF%E0%A8%95%E0%A9%87+%E0%A8%A6%E0%A9%80+%E0%A8%B5%E0%A8%BE%E0%A8%B0
  G("PGK-001-GAP-219","gurbani","Hard",3,
    {"stem": "Which pair composed the Var known as Tikke di Var in Raga Ramkali?", "options": ["Bhai Gurdas — Baba Buddha", "Bhai Mardana — Bhai Lalo", "Satta — Bhai Gurdas", "Satta — Rai Balwand"], "explanation": "Satta and Rai Balwand composed this Var describing succession to the Guruship."},
    {"stem": "राग रामकली में दर्ज ‘टिक्के दी वार’ के रचयिताओं का सही जोड़ा कौन-सा है?", "options": ["भाई गुरदास जी — बाबा बुड्ढा जी", "भाई मरदाना जी — भाई लालो जी", "सत्ता — भाई गुरदास जी", "सत्ता — राय बलवंड"], "explanation": "सत्ता और राय बलवंड की इस वार में गुरगद्दी सौंपने का वर्णन है।"},
    {"stem": "ਰਾਗ ਰਾਮਕਲੀ ਵਿੱਚ ਦਰਜ ‘ਟਿੱਕੇ ਦੀ ਵਾਰ’ ਦੇ ਰਚਨਹਾਰਾਂ ਦਾ ਸਹੀ ਜੋੜਾ ਕਿਹੜਾ ਹੈ?", "options": ["ਭਾਈ ਗੁਰਦਾਸ ਜੀ — ਬਾਬਾ ਬੁੱਢਾ ਜੀ", "ਭਾਈ ਮਰਦਾਨਾ ਜੀ — ਭਾਈ ਲਾਲੋ ਜੀ", "ਸੱਤਾ — ਭਾਈ ਗੁਰਦਾਸ ਜੀ", "ਸੱਤਾ — ਰਾਇ ਬਲਵੰਡ"], "explanation": "ਇਹ ਵਾਰ ਰਬਾਬੀ ਸੱਤਾ ਤੇ ਰਾਇ ਬਲਵੰਡ ਦੀ ਰਚਨਾ ਹੈ। ਇਸ ਵਿੱਚ ਗੁਰਗੱਦੀ ਦੇਣ ਦਾ ਵਰਣਨ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-220","sikhInstitutions","Easy",3,
    {"stem": "Which Sikh Guru introduced mall akharas for the physical training of young people?", "options": ["Guru Nanak", "Guru Amar Das", "Guru Ram Das", "Guru Angad"], "explanation": "Guru Angad encouraged exercise and wrestling through these training grounds."},
    {"stem": "युवाओं के शारीरिक प्रशिक्षण के लिए मल्ल अखाड़ों की परंपरा किस सिख गुरु ने शुरू की?", "options": ["गुरु नानक देव जी", "गुरु अमर दास जी", "गुरु राम दास जी", "गुरु अंगद देव जी"], "explanation": "गुरु अंगद देव जी ने अखाड़ों में व्यायाम और कुश्ती को बढ़ावा दिया।"},
    {"stem": "ਨੌਜਵਾਨਾਂ ਦੀ ਸਰੀਰਕ ਸਿਖਲਾਈ ਲਈ ਮੱਲ ਅਖਾੜਿਆਂ ਦੀ ਰੀਤ ਕਿਸ ਸਿੱਖ ਗੁਰੂ ਨੇ ਚਲਾਈ?", "options": ["ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ", "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ", "ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ", "ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ"], "explanation": "ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੇ ਮੱਲ ਅਖਾੜਿਆਂ ਰਾਹੀਂ ਨੌਜਵਾਨਾਂ ਨੂੰ ਕਸਰਤ ਤੇ ਕੁਸ਼ਤੀ ਲਈ ਉਤਸ਼ਾਹਿਤ ਕੀਤਾ।"}),
  // https://punjabipedia.org/topic.aspx?txt=%E0%A8%AD%E0%A8%97%E0%A8%A4-%E0%A8%AC%E0%A8%BE%E0%A8%A3%E0%A9%80+%E0%A8%B5%E0%A8%BF%E0%A8%9A+%E0%A8%A8%E0%A8%BE%E0%A8%AE-%E0%A8%9A%E0%A8%BF%E0%A9%B0%E0%A8%A4%E0%A8%A8
  G("PGK-001-GAP-221","sikhInstitutions","Medium",0,
    {"stem": "Whose service in the langar is praised in the Var of Satta and Balwand?", "options": ["Mata Khivi", "Mata Sulakhni", "Bibi Bhani", "Mata Gujri"], "explanation": "The Var honours Mata Khivi, the wife of Guru Angad, for her service in the community kitchen."},
    {"stem": "सत्ता और बलवंड की वार में लंगर की सेवा के लिए किसका विशेष उल्लेख है?", "options": ["माता खीवी जी", "माता सुलखनी जी", "बीबी भानी जी", "माता गुजरी जी"], "explanation": "इस वार में गुरु अंगद देव जी की पत्नी माता खीवी जी की लंगर सेवा की प्रशंसा की गई है।"},
    {"stem": "ਸੱਤਾ ਤੇ ਬਲਵੰਡ ਦੀ ਵਾਰ ਵਿੱਚ ਲੰਗਰ ਦੀ ਸੇਵਾ ਲਈ ਕਿਸ ਦਾ ਵਿਸ਼ੇਸ਼ ਜ਼ਿਕਰ ਹੈ?", "options": ["ਮਾਤਾ ਖੀਵੀ ਜੀ", "ਮਾਤਾ ਸੁਲੱਖਣੀ ਜੀ", "ਬੀਬੀ ਭਾਨੀ ਜੀ", "ਮਾਤਾ ਗੁਜਰੀ ਜੀ"], "explanation": "ਇਸ ਵਾਰ ਵਿੱਚ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦੀ ਸੁਪਤਨੀ ਮਾਤਾ ਖੀਵੀ ਜੀ ਵੱਲੋਂ ਕੀਤੀ ਲੰਗਰ ਦੀ ਸੇਵਾ ਦੀ ਵਡਿਆਈ ਕੀਤੀ ਗਈ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-222","sikhInstitutions","Medium",1,
    {"stem": "How many manjis did Guru Amar Das establish to spread the Sikh teachings?", "options": ["12", "22", "18", "24"], "explanation": "He organised 22 centres and placed each under the care of a Sikh preacher."},
    {"stem": "गुरु अमर दास जी ने सिख धर्म के प्रचार के लिए कितनी मंजियाँ स्थापित कीं?", "options": ["12", "22", "18", "24"], "explanation": "उन्होंने 22 केंद्र बनाए। हर मंजी का दायित्व एक प्रचारक को दिया गया।"},
    {"stem": "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੇ ਸਿੱਖੀ ਦੇ ਪ੍ਰਚਾਰ ਲਈ ਕਿੰਨੀਆਂ ਮੰਜੀਆਂ ਕਾਇਮ ਕੀਤੀਆਂ?", "options": ["12", "22", "18", "24"], "explanation": "ਗੁਰੂ ਜੀ ਨੇ ਪ੍ਰਚਾਰ ਲਈ 22 ਕੇਂਦਰ ਬਣਾਏ। ਹਰ ਮੰਜੀ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਇੱਕ ਪ੍ਰਚਾਰਕ ਨੂੰ ਸੌਂਪੀ ਗਈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-223","sikhInstitutions","Easy",2,
    {"stem": "How many steps lead down to the famous baoli at Goindwal Sahib?", "options": ["64", "72", "84", "96"], "explanation": "Guru Amar Das had this stepwell built with 84 steps."},
    {"stem": "गोइंदवाल साहिब की प्रसिद्ध बावली में कितनी सीढ़ियाँ हैं?", "options": ["64", "72", "84", "96"], "explanation": "गुरु अमर दास जी ने यहाँ 84 सीढ़ियों वाली बावली बनवाई।"},
    {"stem": "ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ ਦੀ ਪ੍ਰਸਿੱਧ ਬਾਉਲੀ ਦੀਆਂ ਕਿੰਨੀਆਂ ਪੌੜੀਆਂ ਹਨ?", "options": ["64", "72", "84", "96"], "explanation": "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੇ ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ ਵਿਖੇ 84 ਪੌੜੀਆਂ ਵਾਲੀ ਬਾਉਲੀ ਬਣਵਾਈ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-224","sikhInstitutions","Medium",0,
    {"stem": "Which principle did the two swords worn by Guru Hargobind represent?", "options": ["Miri and Piri", "Sangat and Pangat", "Deg and Teg", "Naam and Seva"], "explanation": "Miri signifies temporal authority and Piri spiritual leadership. The two swords represented these complementary roles."},
    {"stem": "गुरु हरगोबिंद साहिब जी की दो कृपाणें किस सिद्धांत का प्रतीक थीं?", "options": ["मीरी और पीरी", "संगत और पंगत", "देग और तेग", "नाम और सेवा"], "explanation": "मीरी लौकिक सत्ता और पीरी आध्यात्मिक नेतृत्व की प्रतीक है। दोनों कृपाणें इन्हीं पक्षों को दर्शाती थीं।"},
    {"stem": "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਵੱਲੋਂ ਧਾਰਨ ਕੀਤੀਆਂ ਦੋ ਕਿਰਪਾਨਾਂ ਕਿਸ ਸਿਧਾਂਤ ਦਾ ਪ੍ਰਤੀਕ ਸਨ?", "options": ["ਮੀਰੀ ਤੇ ਪੀਰੀ", "ਸੰਗਤ ਤੇ ਪੰਗਤ", "ਦੇਗ ਤੇ ਤੇਗ", "ਨਾਮ ਤੇ ਸੇਵਾ"], "explanation": "ਮੀਰੀ ਦੁਨਿਆਵੀ ਅਧਿਕਾਰ ਅਤੇ ਪੀਰੀ ਅਧਿਆਤਮਿਕ ਅਗਵਾਈ ਦੀ ਪ੍ਰਤੀਕ ਹੈ। ਦੋ ਕਿਰਪਾਨਾਂ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਪੱਖਾਂ ਨੂੰ ਦਰਸਾਉਂਦੀਆਂ ਸਨ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-225","sikhInstitutions","Medium",2,
    {"stem": "Where did Guru Har Rai establish a hospital for herbal medicine?", "options": ["Anandpur Sahib", "Goindwal Sahib", "Kiratpur Sahib", "Khadur Sahib"], "explanation": "He established a hospital and a centre for studying medicinal plants at Kiratpur Sahib."},
    {"stem": "गुरु हरि राय जी ने जड़ी-बूटियों से उपचार के लिए औषधालय कहाँ खोला?", "options": ["आनंदपुर साहिब", "गोइंदवाल साहिब", "कीरतपुर साहिब", "खडूर साहिब"], "explanation": "गुरु हरि राय जी ने कीरतपुर साहिब में औषधालय और औषधियों के अध्ययन के लिए केंद्र बनाया।"},
    {"stem": "ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੇ ਜੜ੍ਹੀ-ਬੂਟੀਆਂ ਨਾਲ ਇਲਾਜ ਲਈ ਦਵਾਖ਼ਾਨਾ ਕਿੱਥੇ ਖੋਲ੍ਹਿਆ?", "options": ["ਅਨੰਦਪੁਰ ਸਾਹਿਬ", "ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ", "ਕੀਰਤਪੁਰ ਸਾਹਿਬ", "ਖਡੂਰ ਸਾਹਿਬ"], "explanation": "ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੇ ਕੀਰਤਪੁਰ ਸਾਹਿਬ ਵਿਖੇ ਦਵਾਖ਼ਾਨਾ ਅਤੇ ਔਸ਼ਧੀਆਂ ਦੀ ਖੋਜ ਲਈ ਕੇਂਦਰ ਬਣਾਇਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-226","sikhInstitutions","Medium",3,
    {"stem": "Which Sikh Guru cared for people during outbreaks of cholera and smallpox in Delhi?", "options": ["Guru Har Rai", "Guru Hargobind", "Guru Tegh Bahadur", "Guru Har Krishan"], "explanation": "Guru Har Krishan tended the sick in Delhi regardless of their background."},
    {"stem": "दिल्ली में हैजे और चेचक की महामारी के दौरान किस सिख गुरु ने रोगियों की सेवा की?", "options": ["गुरु हरि राय जी", "गुरु हरगोबिंद साहिब जी", "गुरु तेग बहादुर जी", "गुरु हरिकृष्ण जी"], "explanation": "गुरु हरिकृष्ण जी ने दिल्ली में बिना भेदभाव के बीमारों की सेवा की।"},
    {"stem": "ਦਿੱਲੀ ਵਿੱਚ ਹੈਜ਼ੇ ਤੇ ਚੇਚਕ ਦੀ ਮਹਾਂਮਾਰੀ ਦੌਰਾਨ ਕਿਸ ਸਿੱਖ ਗੁਰੂ ਨੇ ਰੋਗੀਆਂ ਦੀ ਸੇਵਾ ਕੀਤੀ?", "options": ["ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ", "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ", "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ", "ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ"], "explanation": "ਦਿੱਲੀ ਵਿੱਚ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਨੇ ਬਿਨਾਂ ਕਿਸੇ ਭੇਦਭਾਵ ਦੇ ਬਿਮਾਰਾਂ ਦੀ ਸੇਵਾ ਕੀਤੀ।"}),
  // https://punjabrajbhavan.gov.in/home/speechesDetails/NDA3
  G("PGK-001-GAP-227","sikhInstitutions","Medium",2,
    {"stem": "Which town founded by Guru Tegh Bahadur was originally called Chakk Nanaki?", "options": ["Kiratpur Sahib", "Goindwal Sahib", "Anandpur Sahib", "Khadur Sahib"], "explanation": "The Guru named it after his mother, Mata Nanaki. It later became known as Anandpur Sahib."},
    {"stem": "गुरु तेग बहादुर जी द्वारा बसाया चक नानकी बाद में किस नाम से प्रसिद्ध हुआ?", "options": ["कीरतपुर साहिब", "गोइंदवाल साहिब", "आनंदपुर साहिब", "खडूर साहिब"], "explanation": "गुरु जी ने अपनी माता नानकी जी के नाम पर नगर का नाम रखा। आगे चलकर यह आनंदपुर साहिब कहलाया।"},
    {"stem": "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਵੱਲੋਂ ਵਸਾਇਆ ਚੱਕ ਨਾਨਕੀ ਬਾਅਦ ਵਿੱਚ ਕਿਸ ਨਾਂ ਨਾਲ ਪ੍ਰਸਿੱਧ ਹੋਇਆ?", "options": ["ਕੀਰਤਪੁਰ ਸਾਹਿਬ", "ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ", "ਅਨੰਦਪੁਰ ਸਾਹਿਬ", "ਖਡੂਰ ਸਾਹਿਬ"], "explanation": "ਗੁਰੂ ਜੀ ਨੇ ਆਪਣੀ ਮਾਤਾ ਨਾਨਕੀ ਜੀ ਦੇ ਨਾਂ ’ਤੇ ਨਗਰ ਦਾ ਨਾਂ ਚੱਕ ਨਾਨਕੀ ਰੱਖਿਆ। ਬਾਅਦ ਵਿੱਚ ਇਹ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਅਖਵਾਇਆ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-228","sikhInstitutions","Medium",0,
    {"stem": "On which river did Guru Gobind Singh establish Paonta Sahib?", "options": ["Yamuna", "Sutlej", "Beas", "Ravi"], "explanation": "Paonta Sahib stands on the Yamuna. The Guru also composed literary works there."},
    {"stem": "गुरु गोबिंद सिंह जी ने पांवटा साहिब किस नदी के किनारे बसाया?", "options": ["यमुना", "सतलुज", "ब्यास", "रावी"], "explanation": "पांवटा साहिब यमुना तट पर है। यहाँ गुरु जी ने साहित्य रचना भी की।"},
    {"stem": "ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਪਾਉਂਟਾ ਸਾਹਿਬ ਕਿਸ ਨਦੀ ਦੇ ਕੰਢੇ ਵਸਾਇਆ?", "options": ["ਯਮੁਨਾ", "ਸਤਲੁਜ", "ਬਿਆਸ", "ਰਾਵੀ"], "explanation": "ਪਾਉਂਟਾ ਸਾਹਿਬ ਯਮੁਨਾ ਦੇ ਕੰਢੇ ਵਸਿਆ ਹੈ। ਇੱਥੇ ਗੁਰੂ ਜੀ ਨੇ ਸਾਹਿਤ ਰਚਨਾ ਵੀ ਕੀਤੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-229","sikhInstitutions","Medium",3,
    {"stem": "Whom did Guru Har Krishan indicate as his successor with the words ‘Baba Bakala’?", "options": ["Guru Har Rai", "Guru Hargobind", "Guru Gobind Singh", "Guru Tegh Bahadur"], "explanation": "Guru Tegh Bahadur was then living at Bakala. He became the ninth Sikh Guru."},
    {"stem": "गुरु हरिकृष्ण जी ने ‘बाबा बकाले’ कहकर किसकी ओर संकेत किया था?", "options": ["गुरु हरि राय जी", "गुरु हरगोबिंद साहिब जी", "गुरु गोबिंद सिंह जी", "गुरु तेग बहादुर जी"], "explanation": "गुरु तेग बहादुर जी उस समय बकाला में रह रहे थे। वे नौवें सिख गुरु बने।"},
    {"stem": "ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਨੇ ‘ਬਾਬਾ ਬਕਾਲੇ’ ਕਹਿ ਕੇ ਕਿਸ ਵੱਲ ਇਸ਼ਾਰਾ ਕੀਤਾ ਸੀ?", "options": ["ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ", "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ", "ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ", "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ"], "explanation": "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਉਸ ਵੇਲੇ ਬਕਾਲੇ ਵਿਖੇ ਰਹਿ ਰਹੇ ਸਨ। ਉਹ ਨੌਵੇਂ ਸਿੱਖ ਗੁਰੂ ਬਣੇ।"}),
  // https://ncert.nic.in/textbook/pdf/gess106.pdf#page=2
  G("PGK-001-GAP-230","bhakti","Medium",0,
    {"stem": "Whom did the Alvars and the Nayanars of South India worship, respectively?", "options": ["Vishnu — Shiva", "Shiva — Vishnu", "Vishnu — Brahma", "Ganesha — Shiva"], "explanation": "The Alvars were devotees of Vishnu and the Nayanars of Shiva."},
    {"stem": "दक्षिण भारत के आलवार और नायनार संत क्रमशः किनकी भक्ति करते थे?", "options": ["विष्णु — शिव", "शिव — विष्णु", "विष्णु — ब्रह्मा", "गणेश — शिव"], "explanation": "आलवार संत विष्णु के भक्त थे और नायनार संत शिव के।"},
    {"stem": "ਦੱਖਣੀ ਭਾਰਤ ਦੇ ਆਲਵਾਰ ਅਤੇ ਨਾਇਨਾਰ ਸੰਤ ਕ੍ਰਮਵਾਰ ਕਿਨ੍ਹਾਂ ਦੀ ਭਗਤੀ ਕਰਦੇ ਸਨ?", "options": ["ਵਿਸ਼ਨੂੰ — ਸ਼ਿਵ", "ਸ਼ਿਵ — ਵਿਸ਼ਨੂੰ", "ਵਿਸ਼ਨੂੰ — ਬ੍ਰਹਮਾ", "ਗਣੇਸ਼ — ਸ਼ਿਵ"], "explanation": "ਆਲਵਾਰ ਸੰਤ ਵਿਸ਼ਨੂੰ ਦੇ ਭਗਤ ਸਨ ਤੇ ਨਾਇਨਾਰ ਸੰਤ ਸ਼ਿਵ ਦੇ।"}),
  // https://ncert.nic.in/textbook/pdf/gess106.pdf#page=5
  G("PGK-001-GAP-231","bhakti","Easy",0,
    {"stem": "Which town in Maharashtra is the destination of the Warkari pilgrimage to the temple of Vithoba?", "options": ["Pandharpur", "Nashik", "Pune", "Kolhapur"], "explanation": "Warkari pilgrims travel to Pandharpur to worship Vithoba, also called Vitthala."},
    {"stem": "महाराष्ट्र में वारकरी संप्रदाय का प्रमुख तीर्थ विठोबा मंदिर कहाँ है?", "options": ["पंढरपुर", "नासिक", "पुणे", "कोल्हापुर"], "explanation": "वारकरी श्रद्धालु विठोबा के दर्शन के लिए पंढरपुर की यात्रा करते हैं।"},
    {"stem": "ਮਹਾਰਾਸ਼ਟਰ ਵਿੱਚ ਵਾਰਕਰੀ ਸੰਪਰਦਾ ਦਾ ਪ੍ਰਮੁੱਖ ਤੀਰਥ ਅਸਥਾਨ ਵਿਠੋਬਾ ਮੰਦਰ ਕਿੱਥੇ ਹੈ?", "options": ["ਪੰਢਰਪੁਰ", "ਨਾਸਿਕ", "ਪੁਣੇ", "ਕੋਲ੍ਹਾਪੁਰ"], "explanation": "ਵਾਰਕਰੀ ਸ਼ਰਧਾਲੂ ਵਿਠੋਬਾ ਦੇ ਦਰਸ਼ਨਾਂ ਲਈ ਪੰਢਰਪੁਰ ਦੀ ਯਾਤਰਾ ਕਰਦੇ ਹਨ।"}),
  // https://www.ncert.nic.in/textbook/pdf/gess106.pdf#page=5
  G("PGK-001-GAP-232","bhakti","Easy",1,
    {"stem": "In which region did Namdev, Eknath and Tukaram all contribute to the Bhakti movement?", "options": ["Karnataka", "Maharashtra", "Bengal", "Gujarat"], "explanation": "All three composed devotional verse in Marathi and helped spread the Bhakti movement in Maharashtra."},
    {"stem": "संत नामदेव, एकनाथ और तुकाराम ने किस क्षेत्र के भक्ति आंदोलन में योगदान दिया?", "options": ["कर्नाटक", "महाराष्ट्र", "बंगाल", "गुजरात"], "explanation": "इन तीनों संतों ने मराठी में रचनाएँ लिखकर महाराष्ट्र में भक्ति का प्रसार किया।"},
    {"stem": "ਸੰਤ ਨਾਮਦੇਵ, ਏਕਨਾਥ ਅਤੇ ਤੁਕਾਰਾਮ ਨੇ ਕਿਸ ਖੇਤਰ ਦੀ ਭਗਤੀ ਲਹਿਰ ਵਿੱਚ ਯੋਗਦਾਨ ਪਾਇਆ?", "options": ["ਕਰਨਾਟਕ", "ਮਹਾਰਾਸ਼ਟਰ", "ਬੰਗਾਲ", "ਗੁਜਰਾਤ"], "explanation": "ਇਨ੍ਹਾਂ ਤਿੰਨਾਂ ਸੰਤਾਂ ਨੇ ਮਰਾਠੀ ਵਿੱਚ ਰਚਨਾਵਾਂ ਲਿਖ ਕੇ ਮਹਾਰਾਸ਼ਟਰ ਵਿੱਚ ਭਗਤੀ ਦਾ ਪ੍ਰਚਾਰ ਕੀਤਾ।"}),
  // https://ncert.nic.in/textbook/pdf/gess106.pdf#page=4
  G("PGK-001-GAP-233","bhakti","Hard",1,
    {"stem": "Which doctrines did Shankara and Ramanuja teach, respectively?", "options": ["Vishishtadvaita — Advaita", "Advaita — Vishishtadvaita", "Dvaita — Vishishtadvaita", "Advaita — Dvaita"], "explanation": "Shankara taught Advaita or non-dualism. Ramanuja taught Vishishtadvaita or qualified non-dualism."},
    {"stem": "शंकराचार्य और रामानुज ने क्रमशः किन सिद्धांतों का प्रचार किया?", "options": ["विशिष्टाद्वैत — अद्वैत", "अद्वैत — विशिष्टाद्वैत", "द्वैत — विशिष्टाद्वैत", "अद्वैत — द्वैत"], "explanation": "शंकराचार्य ने अद्वैत का और रामानुज ने विशिष्टाद्वैत का प्रचार किया।"},
    {"stem": "ਸ਼ੰਕਰਾਚਾਰੀਆ ਅਤੇ ਰਾਮਾਨੁਜ ਨੇ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਸਿਧਾਂਤਾਂ ਦਾ ਪ੍ਰਚਾਰ ਕੀਤਾ?", "options": ["ਵਿਸ਼ਿਸ਼ਟਾਦਵੈਤ — ਅਦਵੈਤ", "ਅਦਵੈਤ — ਵਿਸ਼ਿਸ਼ਟਾਦਵੈਤ", "ਦਵੈਤ — ਵਿਸ਼ਿਸ਼ਟਾਦਵੈਤ", "ਅਦਵੈਤ — ਦਵੈਤ"], "explanation": "ਸ਼ੰਕਰਾਚਾਰੀਆ ਨੇ ਅਦਵੈਤ ਦਾ ਤੇ ਰਾਮਾਨੁਜ ਨੇ ਵਿਸ਼ਿਸ਼ਟਾਦਵੈਤ ਦਾ ਪ੍ਰਚਾਰ ਕੀਤਾ।"}),
  // https://ncert.nic.in/textbook/pdf/gess106.pdf#page=4
  G("PGK-001-GAP-234","bhakti","Medium",3,
    {"stem": "Who started the Virashaiva movement in Karnataka with Allama Prabhu and Akkamahadevi?", "options": ["Ramanuja", "Madhvacharya", "Vallabhacharya", "Basavanna"], "explanation": "Basavanna and his companions opposed caste discrimination and advocated equality."},
    {"stem": "कर्नाटक में अल्लम प्रभु और अक्का महादेवी के साथ मिलकर वीरशैव आंदोलन किसने शुरू किया?", "options": ["रामानुज", "मध्वाचार्य", "वल्लभाचार्य", "बसवन्ना"], "explanation": "बसवन्ना और उनके साथियों ने जातिगत भेदभाव का विरोध किया और समानता पर बल दिया।"},
    {"stem": "ਕਰਨਾਟਕ ਵਿੱਚ ਅੱਲਮ ਪ੍ਰਭੂ ਅਤੇ ਅੱਕਾ ਮਹਾਦੇਵੀ ਨਾਲ ਮਿਲ ਕੇ ਵੀਰਸ਼ੈਵ ਲਹਿਰ ਕਿਸ ਨੇ ਸ਼ੁਰੂ ਕੀਤੀ?", "options": ["ਰਾਮਾਨੁਜ", "ਮਧਵਾਚਾਰੀਆ", "ਵੱਲਭਾਚਾਰੀਆ", "ਬਸਵੰਨਾ"], "explanation": "ਬਸਵੰਨਾ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਸਾਥੀਆਂ ਨੇ ਜਾਤ-ਪਾਤ ਦਾ ਵਿਰੋਧ ਕੀਤਾ ਤੇ ਮਨੁੱਖੀ ਬਰਾਬਰੀ ਦਾ ਸੱਦਾ ਦਿੱਤਾ।"}),
  // https://ncert.nic.in/textbook/pdf/gess106.pdf#page=4
  G("PGK-001-GAP-235","bhakti","Medium",0,
    {"stem": "In which century did the Virashaiva movement begin in Karnataka?", "options": ["Twelfth", "Eleventh", "Thirteenth", "Fourteenth"], "explanation": "The movement began in the middle of the twelfth century under Basavanna and his companions."},
    {"stem": "कर्नाटक में वीरशैव आंदोलन किस शताब्दी में शुरू हुआ?", "options": ["बारहवीं", "ग्यारहवीं", "तेरहवीं", "चौदहवीं"], "explanation": "यह आंदोलन बारहवीं शताब्दी के मध्य में शुरू हुआ। बसवन्ना इसके प्रमुख संस्थापकों में से थे।"},
    {"stem": "ਕਰਨਾਟਕ ਵਿੱਚ ਵੀਰਸ਼ੈਵ ਲਹਿਰ ਕਿਸ ਸਦੀ ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਈ?", "options": ["ਬਾਰ੍ਹਵੀਂ", "ਗਿਆਰ੍ਹਵੀਂ", "ਤੇਰ੍ਹਵੀਂ", "ਚੌਦ੍ਹਵੀਂ"], "explanation": "ਇਹ ਲਹਿਰ ਬਾਰ੍ਹਵੀਂ ਸਦੀ ਦੇ ਅੱਧ ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਈ। ਬਸਵੰਨਾ ਇਸ ਦੇ ਮੋਢੀਆਂ ਵਿੱਚੋਂ ਸਨ।"}),
  // https://ncert.nic.in/textbook/pdf/gess106.pdf#page=10
  G("PGK-001-GAP-236","bhakti","Easy",0,
    {"stem": "Whose worship did Chaitanya Mahaprabhu popularise through kirtan in Bengal?", "options": ["Radha and Krishna", "Sita and Rama", "Shiva and Parvati", "Lakshmi and Vishnu"], "explanation": "Chaitanya encouraged devotees to sing together in praise of Radha and Krishna."},
    {"stem": "बंगाल में चैतन्य महाप्रभु ने कीर्तन के माध्यम से किनकी भक्ति का प्रचार किया?", "options": ["राधा और कृष्ण", "सीता और राम", "शिव और पार्वती", "लक्ष्मी और विष्णु"], "explanation": "चैतन्य महाप्रभु ने राधा और कृष्ण की भक्ति का संदेश जन-जन तक पहुँचाया।"},
    {"stem": "ਬੰਗਾਲ ਵਿੱਚ ਚੈਤੰਨਯ ਮਹਾਪ੍ਰਭੂ ਨੇ ਕੀਰਤਨ ਰਾਹੀਂ ਕਿਨ੍ਹਾਂ ਦੀ ਭਗਤੀ ਦਾ ਪ੍ਰਚਾਰ ਕੀਤਾ?", "options": ["ਰਾਧਾ ਤੇ ਕ੍ਰਿਸ਼ਨ", "ਸੀਤਾ ਤੇ ਰਾਮ", "ਸ਼ਿਵ ਤੇ ਪਾਰਵਤੀ", "ਲਕਸ਼ਮੀ ਤੇ ਵਿਸ਼ਨੂੰ"], "explanation": "ਚੈਤੰਨਯ ਮਹਾਪ੍ਰਭੂ ਨੇ ਰਾਧਾ ਤੇ ਕ੍ਰਿਸ਼ਨ ਦੀ ਭਗਤੀ ਦਾ ਸੰਦੇਸ਼ ਲੋਕਾਂ ਤੱਕ ਪਹੁੰਚਾਇਆ।"}),
  // https://ncert.nic.in/textbook/pdf/ihga109.pdf#page=1
  G("PGK-001-GAP-237","bhakti","Hard",2,
    {"stem": "In which languages did Tulsidas write the Ramcharitmanas and the Vinay Patrika, respectively?", "options": ["Braj — Awadhi", "Maithili — Braj", "Awadhi — Braj", "Awadhi — Maithili"], "explanation": "Tulsidas wrote the Ramcharitmanas in Awadhi and the Vinay Patrika in Braj."},
    {"stem": "तुलसीदास ने ‘रामचरितमानस’ और ‘विनय पत्रिका’ क्रमशः किन भाषाओं में लिखीं?", "options": ["ब्रज — अवधी", "मैथिली — ब्रज", "अवधी — ब्रज", "अवधी — मैथिली"], "explanation": "‘रामचरितमानस’ अवधी में और ‘विनय पत्रिका’ ब्रजभाषा में लिखी गई।"},
    {"stem": "ਤੁਲਸੀਦਾਸ ਨੇ ‘ਰਾਮਚਰਿਤਮਾਨਸ’ ਅਤੇ ‘ਵਿਨੈ ਪੱਤ੍ਰਿਕਾ’ ਕ੍ਰਮਵਾਰ ਕਿਹੜੀਆਂ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਲਿਖੀਆਂ?", "options": ["ਬ੍ਰਜ — ਅਵਧੀ", "ਮੈਥਿਲੀ — ਬ੍ਰਜ", "ਅਵਧੀ — ਬ੍ਰਜ", "ਅਵਧੀ — ਮੈਥਿਲੀ"], "explanation": "‘ਰਾਮਚਰਿਤਮਾਨਸ’ ਅਵਧੀ ਵਿੱਚ ਅਤੇ ‘ਵਿਨੈ ਪੱਤ੍ਰਿਕਾ’ ਬ੍ਰਜ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖੀ ਗਈ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-nanak-sahib/
  G("PGK-001-GAP-238","gurus","Easy",2,
    {"stem": "In which year was Guru Nanak born?", "options": ["1479", "1504", "1469", "1539"], "explanation": "Guru Nanak was born at Rai Bhoi Di Talwandi in 1469."},
    {"stem": "गुरु नानक देव जी का जन्म किस वर्ष हुआ था?", "options": ["1479", "1504", "1469", "1539"], "explanation": "गुरु नानक देव जी का जन्म 1469 ई. में राय भोइ की तलवंडी में हुआ था।"},
    {"stem": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦਾ ਜਨਮ ਕਿਸ ਸਾਲ ਹੋਇਆ ਸੀ?", "options": ["1479", "1504", "1469", "1539"], "explanation": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦਾ ਜਨਮ 1469 ਈ. ਵਿੱਚ ਰਾਇ ਭੋਇ ਦੀ ਤਲਵੰਡੀ ਵਿਖੇ ਹੋਇਆ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-nanak-sahib/
  G("PGK-001-GAP-239","gurus","Easy",1,
    {"stem": "Who were the father and mother of Guru Nanak, respectively?", "options": ["Bhai Pheru Mal — Mata Khivi", "Mehta Kalu — Mata Tripta", "Baba Tej Bhan — Mata Sulakhni", "Mehta Kalu — Mata Ganga"], "explanation": "His father Kalyan Das was known as Mehta Kalu. His mother was Mata Tripta."},
    {"stem": "गुरु नानक देव जी के पिता और माता के नाम क्रमशः क्या थे?", "options": ["भाई फेरू मल जी — माता खीवी जी", "मेहता कालू जी — माता तृप्ता जी", "बाबा तेज भान जी — माता सुलखनी जी", "मेहता कालू जी — माता गंगा जी"], "explanation": "मेहता कालू जी का नाम कल्याण दास था। गुरु नानक देव जी की माता का नाम तृप्ता था।"},
    {"stem": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਪਿਤਾ ਅਤੇ ਮਾਤਾ ਦੇ ਨਾਂ ਕ੍ਰਮਵਾਰ ਕੀ ਸਨ?", "options": ["ਭਾਈ ਫੇਰੂ ਮੱਲ ਜੀ — ਮਾਤਾ ਖੀਵੀ ਜੀ", "ਮਹਿਤਾ ਕਾਲੂ ਜੀ — ਮਾਤਾ ਤ੍ਰਿਪਤਾ ਜੀ", "ਬਾਬਾ ਤੇਜ ਭਾਨ ਜੀ — ਮਾਤਾ ਸੁਲੱਖਣੀ ਜੀ", "ਮਹਿਤਾ ਕਾਲੂ ਜੀ — ਮਾਤਾ ਗੰਗਾ ਜੀ"], "explanation": "ਮਹਿਤਾ ਕਾਲੂ ਜੀ ਦਾ ਨਾਂ ਕਲਿਆਣ ਦਾਸ ਸੀ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਮਾਤਾ ਦਾ ਨਾਂ ਤ੍ਰਿਪਤਾ ਸੀ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-nanak-sahib/
  G("PGK-001-GAP-240","gurus","Easy",1,
    {"stem": "Who was the elder sister of Guru Nanak?", "options": ["Bibi Amro", "Bebe Nanaki", "Bibi Bhani", "Bibi Dani"], "explanation": "Bebe Nanaki lived at Sultanpur Lodhi with her husband, Bhai Jai Ram."},
    {"stem": "गुरु नानक देव जी की बड़ी बहन कौन थीं?", "options": ["बीबी अमरो जी", "बेबे नानकी जी", "बीबी भानी जी", "बीबी दानी जी"], "explanation": "बेबे नानकी जी अपने पति भाई जय राम जी के साथ सुल्तानपुर लोधी में रहती थीं।"},
    {"stem": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਵੱਡੀ ਭੈਣ ਕੌਣ ਸਨ?", "options": ["ਬੀਬੀ ਅਮਰੋ ਜੀ", "ਬੇਬੇ ਨਾਨਕੀ ਜੀ", "ਬੀਬੀ ਭਾਨੀ ਜੀ", "ਬੀਬੀ ਦਾਨੀ ਜੀ"], "explanation": "ਬੇਬੇ ਨਾਨਕੀ ਜੀ ਆਪਣੇ ਪਤੀ ਭਾਈ ਜੈ ਰਾਮ ਜੀ ਨਾਲ ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ ਵਿਖੇ ਰਹਿੰਦੇ ਸਨ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-nanak-sahib/
  G("PGK-001-GAP-241","gurus","Medium",0,
    {"stem": "Which pair names the sons of Guru Nanak?", "options": ["Baba Sri Chand — Baba Lakhmi Das", "Baba Dasu — Baba Datu", "Baba Mohan — Baba Mohri", "Baba Prithi Chand — Baba Mahadev"], "explanation": "Sri Chand and Lakhmi Das were the sons of Guru Nanak and Mata Sulakhni."},
    {"stem": "इनमें से कौन-सी जोड़ी गुरु नानक देव जी के पुत्रों की है?", "options": ["बाबा श्री चंद जी — बाबा लखमी दास जी", "बाबा दासू जी — बाबा दातू जी", "बाबा मोहन जी — बाबा मोहरी जी", "बाबा पृथी चंद जी — बाबा महादेव जी"], "explanation": "बाबा श्री चंद जी और बाबा लखमी दास जी गुरु नानक देव जी और माता सुलखनी जी के पुत्र थे।"},
    {"stem": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਦੋਵੇਂ ਪੁੱਤਰਾਂ ਦੇ ਨਾਂ ਕੀ ਸਨ?", "options": ["ਬਾਬਾ ਸ੍ਰੀ ਚੰਦ ਜੀ — ਬਾਬਾ ਲਖਮੀ ਦਾਸ ਜੀ", "ਬਾਬਾ ਦਾਸੂ ਜੀ — ਬਾਬਾ ਦਾਤੂ ਜੀ", "ਬਾਬਾ ਮੋਹਨ ਜੀ — ਬਾਬਾ ਮੋਹਰੀ ਜੀ", "ਬਾਬਾ ਪ੍ਰਿਥੀ ਚੰਦ ਜੀ — ਬਾਬਾ ਮਹਾਦੇਵ ਜੀ"], "explanation": "ਬਾਬਾ ਸ੍ਰੀ ਚੰਦ ਜੀ ਅਤੇ ਬਾਬਾ ਲਖਮੀ ਦਾਸ ਜੀ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਅਤੇ ਮਾਤਾ ਸੁਲੱਖਣੀ ਜੀ ਦੇ ਪੁੱਤਰ ਸਨ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-nanak-sahib/
  G("PGK-001-GAP-242","gurus","Medium",0,
    {"stem": "Who helped Guru Nanak obtain a post in the storehouse at Sultanpur Lodhi?", "options": ["Bhai Jai Ram", "Bhai Jodha", "Bhai Mardana", "Baba Buddha"], "explanation": "His brother-in-law Bhai Jai Ram arranged the post in Daulat Khan Lodi’s storehouse."},
    {"stem": "सुल्तानपुर लोधी के मोदीखाने में गुरु नानक देव जी को नौकरी किसने दिलाई थी?", "options": ["भाई जय राम जी", "भाई जोधा जी", "भाई मरदाना जी", "बाबा बुड्ढा जी"], "explanation": "उनके बहनोई भाई जय राम जी ने उन्हें दौलत ख़ान लोदी के मोदीखाने में नौकरी दिलाई थी।"},
    {"stem": "ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ ਦੇ ਮੋਦੀਖ਼ਾਨੇ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੂੰ ਨੌਕਰੀ ਕਿਸ ਨੇ ਦਿਵਾਈ ਸੀ?", "options": ["ਭਾਈ ਜੈ ਰਾਮ ਜੀ", "ਭਾਈ ਜੋਧਾ ਜੀ", "ਭਾਈ ਮਰਦਾਨਾ ਜੀ", "ਬਾਬਾ ਬੁੱਢਾ ਜੀ"], "explanation": "ਗੁਰੂ ਜੀ ਦੇ ਜੀਜਾ ਭਾਈ ਜੈ ਰਾਮ ਜੀ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ ਦੌਲਤ ਖ਼ਾਨ ਲੋਧੀ ਦੇ ਮੋਦੀਖ਼ਾਨੇ ਵਿੱਚ ਨੌਕਰੀ ਦਿਵਾਈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-243","gurus","Easy",3,
    {"stem": "By what name was Guru Angad known before he became the second Sikh Guru?", "options": ["Bhai Jetha", "Bhai Jodha", "Bhai Jai Ram", "Bhai Lehna"], "explanation": "Guru Nanak gave Bhai Lehna the name Angad."},
    {"stem": "गुरुगद्दी मिलने से पहले गुरु अंगद देव जी का क्या नाम था?", "options": ["भाई जेठा जी", "भाई जोधा जी", "भाई जय राम जी", "भाई लहणा जी"], "explanation": "गुरु नानक देव जी ने भाई लहणा जी को अंगद नाम दिया।"},
    {"stem": "ਗੁਰਗੱਦੀ ਮਿਲਣ ਤੋਂ ਪਹਿਲਾਂ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦਾ ਕੀ ਨਾਂ ਸੀ?", "options": ["ਭਾਈ ਜੇਠਾ ਜੀ", "ਭਾਈ ਜੋਧਾ ਜੀ", "ਭਾਈ ਜੈ ਰਾਮ ਜੀ", "ਭਾਈ ਲਹਿਣਾ ਜੀ"], "explanation": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਭਾਈ ਲਹਿਣਾ ਜੀ ਨੂੰ ਅੰਗਦ ਨਾਂ ਦਿੱਤਾ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-244","gurus","Medium",2,
    {"stem": "In which village was Guru Angad born?", "options": ["Basarke Gillan", "Guru Ki Wadali", "Matte Di Sarai", "Rai Bhoi Di Talwandi"], "explanation": "Matte Di Sarai is now called Sarai Naga in Sri Muktsar Sahib district."},
    {"stem": "गुरु अंगद देव जी का जन्म किस गाँव में हुआ था?", "options": ["बासरके गिल्लाँ", "गुरु की वडाली", "मत्ते दी सराय", "राय भोइ की तलवंडी"], "explanation": "मत्ते दी सराय को आज सराय नागा कहते हैं। यह गाँव श्री मुक्तसर साहिब ज़िले में है।"},
    {"stem": "ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦਾ ਜਨਮ ਕਿਸ ਪਿੰਡ ਵਿੱਚ ਹੋਇਆ ਸੀ?", "options": ["ਬਾਸਰਕੇ ਗਿੱਲਾਂ", "ਗੁਰੂ ਕੀ ਵਡਾਲੀ", "ਮੱਤੇ ਦੀ ਸਰਾਂ", "ਰਾਇ ਭੋਇ ਦੀ ਤਲਵੰਡੀ"], "explanation": "ਮੱਤੇ ਦੀ ਸਰਾਂ ਨੂੰ ਅੱਜ ਸਰਾਏ ਨਾਗਾ ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਇਹ ਪਿੰਡ ਸ੍ਰੀ ਮੁਕਤਸਰ ਸਾਹਿਬ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-245","gurus","Medium",0,
    {"stem": "In which year did Guru Angad become the second Sikh Guru?", "options": ["1539", "1504", "1552", "1574"], "explanation": "Guru Nanak appointed him as his successor in 1539."},
    {"stem": "गुरु अंगद देव जी को गुरुगद्दी किस वर्ष मिली?", "options": ["1539", "1504", "1552", "1574"], "explanation": "गुरु नानक देव जी ने 1539 ई. में गुरु अंगद देव जी को गुरुगद्दी सौंपी।"},
    {"stem": "ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਕਿਸ ਸਾਲ ਮਿਲੀ?", "options": ["1539", "1504", "1552", "1574"], "explanation": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ 1539 ਈ. ਵਿੱਚ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਸੌਂਪੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-246","gurus","Hard",2,
    {"stem": "Whose recitation of a hymn by Guru Nanak prompted Bhai Lehna to visit Kartarpur?", "options": ["Bhai Jai Ram", "Bhai Bala", "Bhai Jodha", "Bhai Mardana"], "explanation": "Hearing Bhai Jodha recite the hymn inspired Bhai Lehna to meet Guru Nanak."},
    {"stem": "किससे गुरु नानक देव जी का शबद सुनकर भाई लहणा जी ने करतारपुर जाने का निर्णय लिया?", "options": ["भाई जय राम जी", "भाई बाला जी", "भाई जोधा जी", "भाई मरदाना जी"], "explanation": "भाई जोधा जी से शबद सुनकर भाई लहणा जी के मन में गुरु नानक देव जी से मिलने की इच्छा जागी।"},
    {"stem": "ਭਾਈ ਲਹਿਣਾ ਜੀ ਨੇ ਕਿਸ ਦੇ ਮੂੰਹੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦਾ ਸ਼ਬਦ ਸੁਣ ਕੇ ਕਰਤਾਰਪੁਰ ਜਾਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ?", "options": ["ਭਾਈ ਜੈ ਰਾਮ ਜੀ", "ਭਾਈ ਬਾਲਾ ਜੀ", "ਭਾਈ ਜੋਧਾ ਜੀ", "ਭਾਈ ਮਰਦਾਨਾ ਜੀ"], "explanation": "ਭਾਈ ਜੋਧਾ ਜੀ ਦੇ ਮੂੰਹੋਂ ਸ਼ਬਦ ਸੁਣ ਕੇ ਭਾਈ ਲਹਿਣਾ ਜੀ ਦੇ ਮਨ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੂੰ ਮਿਲਣ ਦੀ ਤਾਂਘ ਜਾਗੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-247","gurus","Medium",1,
    {"stem": "In which poetic form did Guru Angad compose the verses included in Sri Guru Granth Sahib?", "options": ["Var", "Salok", "Barah Maha", "Ashtapadi"], "explanation": "His compositions are saloks that appear in several Vars."},
    {"stem": "श्री गुरु ग्रंथ साहिब में गुरु अंगद देव जी की बाणी किस काव्य रूप में दर्ज है?", "options": ["वार", "सलोक", "बारहमाहा", "अष्टपदी"], "explanation": "गुरु अंगद देव जी की बाणी सलोकों के रूप में दर्ज है। ये सलोक अलग-अलग वारों में शामिल हैं।"},
    {"stem": "ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦੀ ਬਾਣੀ ਕਿਸ ਕਾਵਿ-ਰੂਪ ਵਿੱਚ ਦਰਜ ਹੈ?", "options": ["ਵਾਰ", "ਸਲੋਕ", "ਬਾਰਹਮਾਹਾ", "ਅਸ਼ਟਪਦੀ"], "explanation": "ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦੀ ਬਾਣੀ ਸਲੋਕਾਂ ਦੇ ਰੂਪ ਵਿੱਚ ਦਰਜ ਹੈ। ਇਹ ਸਲੋਕ ਵੱਖ-ਵੱਖ ਵਾਰਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-248","gurus","Medium",2,
    {"stem": "In which village of Amritsar district was Guru Amar Das born?", "options": ["Matte Di Sarai", "Guru Ki Wadali", "Basarke Gillan", "Khadur Sahib"], "explanation": "He was born at Basarke Gillan in 1479."},
    {"stem": "गुरु अमर दास जी का जन्म अमृतसर ज़िले के किस गाँव में हुआ था?", "options": ["मत्ते दी सराय", "गुरु की वडाली", "बासरके गिल्लाँ", "खडूर साहिब"], "explanation": "गुरु जी का जन्म 1479 ई. में बासरके गिल्लाँ में हुआ था।"},
    {"stem": "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦਾ ਜਨਮ ਅੰਮ੍ਰਿਤਸਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸ ਪਿੰਡ ਵਿੱਚ ਹੋਇਆ ਸੀ?", "options": ["ਮੱਤੇ ਦੀ ਸਰਾਂ", "ਗੁਰੂ ਕੀ ਵਡਾਲੀ", "ਬਾਸਰਕੇ ਗਿੱਲਾਂ", "ਖਡੂਰ ਸਾਹਿਬ"], "explanation": "ਗੁਰੂ ਜੀ ਦਾ ਜਨਮ 1479 ਈ. ਵਿੱਚ ਬਾਸਰਕੇ ਗਿੱਲਾਂ ਵਿਖੇ ਹੋਇਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-249","gurus","Medium",1,
    {"stem": "Which daughter of Guru Angad did Guru Amar Das hear reciting Guru Nanak’s hymns?", "options": ["Bibi Anokhi", "Bibi Amro", "Bibi Dani", "Bibi Bhani"], "explanation": "After hearing Bibi Amro recite the hymns, Guru Amar Das went to meet Guru Angad."},
    {"stem": "गुरु अमर दास जी ने गुरु अंगद देव जी की किस पुत्री से गुरु नानक देव जी की बाणी सुनी थी?", "options": ["बीबी अनोखी जी", "बीबी अमरो जी", "बीबी दानी जी", "बीबी भानी जी"], "explanation": "बीबी अमरो जी से बाणी सुनकर गुरु अमर दास जी गुरु अंगद देव जी से मिलने गए।"},
    {"stem": "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੇ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦੀ ਕਿਸ ਧੀ ਤੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਬਾਣੀ ਸੁਣੀ ਸੀ?", "options": ["ਬੀਬੀ ਅਨੋਖੀ ਜੀ", "ਬੀਬੀ ਅਮਰੋ ਜੀ", "ਬੀਬੀ ਦਾਨੀ ਜੀ", "ਬੀਬੀ ਭਾਨੀ ਜੀ"], "explanation": "ਬੀਬੀ ਅਮਰੋ ਜੀ ਤੋਂ ਬਾਣੀ ਸੁਣ ਕੇ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੂੰ ਮਿਲਣ ਗਏ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-250","gurus","Medium",1,
    {"stem": "In which year did Guru Amar Das become the third Sikh Guru?", "options": ["1539", "1552", "1574", "1581"], "explanation": "Guru Angad chose Guru Amar Das as his successor in 1552."},
    {"stem": "गुरु अमर दास जी को गुरुगद्दी किस वर्ष मिली?", "options": ["1539", "1552", "1574", "1581"], "explanation": "गुरु अंगद देव जी ने 1552 ई. में गुरु अमर दास जी को अपना उत्तराधिकारी चुना।"},
    {"stem": "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਕਿਸ ਸਾਲ ਮਿਲੀ?", "options": ["1539", "1552", "1574", "1581"], "explanation": "ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੇ 1552 ਈ. ਵਿੱਚ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੂੰ ਆਪਣਾ ਉੱਤਰਾਧਿਕਾਰੀ ਚੁਣਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-251","gurus","Easy",0,
    {"stem": "According to Sikh tradition, which Mughal emperor ate in the pangat before meeting Guru Amar Das?", "options": ["Akbar", "Humayun", "Jahangir", "Shah Jahan"], "explanation": "Akbar followed the custom of sharing a meal with others before meeting the Guru."},
    {"stem": "सिख परंपरा के अनुसार किस मुग़ल बादशाह ने गुरु अमर दास जी से मिलने से पहले पंगत में बैठकर लंगर छका था?", "options": ["अकबर", "हुमायूँ", "जहाँगीर", "शाहजहाँ"], "explanation": "अकबर ने भी ‘पहले पंगत, फिर संगत’ की रीति का पालन किया।"},
    {"stem": "ਸਿੱਖ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਕਿਸ ਮੁਗ਼ਲ ਬਾਦਸ਼ਾਹ ਨੇ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੂੰ ਮਿਲਣ ਤੋਂ ਪਹਿਲਾਂ ਪੰਗਤ ਵਿੱਚ ਬੈਠ ਕੇ ਲੰਗਰ ਛਕਿਆ ਸੀ?", "options": ["ਅਕਬਰ", "ਹੁਮਾਯੂੰ", "ਜਹਾਂਗੀਰ", "ਸ਼ਾਹ ਜਹਾਂ"], "explanation": "ਅਕਬਰ ਨੇ ਵੀ ‘ਪਹਿਲਾਂ ਪੰਗਤ, ਫਿਰ ਸੰਗਤ’ ਦੀ ਰੀਤ ਅਨੁਸਾਰ ਲੰਗਰ ਛਕਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-252","gurus","Medium",3,
    {"stem": "Which pair names the daughters of Guru Amar Das?", "options": ["Bibi Amro — Bibi Anokhi", "Bebe Nanaki — Bibi Viro", "Bibi Amro — Bibi Bhani", "Bibi Dani — Bibi Bhani"], "explanation": "His daughters were Bibi Dani and Bibi Bhani. Bibi Bhani married Bhai Jetha."},
    {"stem": "गुरु अमर दास जी की दोनों पुत्रियों के नाम क्या थे?", "options": ["बीबी अमरो जी — बीबी अनोखी जी", "बेबे नानकी जी — बीबी वीरो जी", "बीबी अमरो जी — बीबी भानी जी", "बीबी दानी जी — बीबी भानी जी"], "explanation": "बीबी दानी जी और बीबी भानी जी गुरु अमर दास जी की पुत्रियाँ थीं। बीबी भानी जी का विवाह भाई जेठा जी से हुआ था।"},
    {"stem": "ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦੀਆਂ ਦੋਵੇਂ ਧੀਆਂ ਦੇ ਨਾਂ ਕੀ ਸਨ?", "options": ["ਬੀਬੀ ਅਮਰੋ ਜੀ — ਬੀਬੀ ਅਨੋਖੀ ਜੀ", "ਬੇਬੇ ਨਾਨਕੀ ਜੀ — ਬੀਬੀ ਵੀਰੋ ਜੀ", "ਬੀਬੀ ਅਮਰੋ ਜੀ — ਬੀਬੀ ਭਾਨੀ ਜੀ", "ਬੀਬੀ ਦਾਨੀ ਜੀ — ਬੀਬੀ ਭਾਨੀ ਜੀ"], "explanation": "ਬੀਬੀ ਦਾਨੀ ਜੀ ਅਤੇ ਬੀਬੀ ਭਾਨੀ ਜੀ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦੀਆਂ ਧੀਆਂ ਸਨ। ਬੀਬੀ ਭਾਨੀ ਜੀ ਦਾ ਵਿਆਹ ਭਾਈ ਜੇਠਾ ਜੀ ਨਾਲ ਹੋਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-253","gurus","Easy",3,
    {"stem": "In which city is Chuna Mandi, the birthplace of Guru Ram Das?", "options": ["Amritsar", "Goindwal Sahib", "Kartarpur", "Lahore"], "explanation": "Guru Ram Das was born in Chuna Mandi, Lahore, in 1534."},
    {"stem": "गुरु राम दास जी का जन्म किस शहर की चूना मंडी में हुआ था?", "options": ["अमृतसर", "गोइंदवाल साहिब", "करतारपुर", "लाहौर"], "explanation": "गुरु जी का जन्म 1534 ई. में लाहौर की चूना मंडी में हुआ था।"},
    {"stem": "ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦਾ ਜਨਮ ਕਿਸ ਸ਼ਹਿਰ ਦੀ ਚੂਨਾ ਮੰਡੀ ਵਿੱਚ ਹੋਇਆ ਸੀ?", "options": ["ਅੰਮ੍ਰਿਤਸਰ", "ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ", "ਕਰਤਾਰਪੁਰ", "ਲਾਹੌਰ"], "explanation": "ਗੁਰੂ ਜੀ ਦਾ ਜਨਮ 1534 ਈ. ਵਿੱਚ ਲਾਹੌਰ ਦੀ ਚੂਨਾ ਮੰਡੀ ਵਿੱਚ ਹੋਇਆ।"}),
  // https://publication.sgpc.net/assets/publication_pdf/other_publication_pdf/Sikh_Rehat_Maryada_English.pdf#page=44
  G("PGK-001-GAP-254","gurus","Medium",0,
    {"stem": "In which raga are the four Lavan composed by Guru Ram Das?", "options": ["Suhi", "Asa", "Gauri", "Majh"], "explanation": "The four Lavan recited during Anand Karaj are in Raga Suhi."},
    {"stem": "गुरु राम दास जी की रचना ‘लावाँ’ किस राग में दर्ज है?", "options": ["सूही", "आसा", "गौड़ी", "माझ"], "explanation": "आनंद कारज के समय पढ़ी जाने वाली चार लावाँ राग सूही में दर्ज हैं।"},
    {"stem": "ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦੀ ਰਚਨਾ ‘ਲਾਵਾਂ’ ਕਿਸ ਰਾਗ ਵਿੱਚ ਦਰਜ ਹੈ?", "options": ["ਸੂਹੀ", "ਆਸਾ", "ਗਉੜੀ", "ਮਾਝ"], "explanation": "ਅਨੰਦ ਕਾਰਜ ਵੇਲੇ ਪੜ੍ਹੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਚਾਰ ਲਾਵਾਂ ਰਾਗ ਸੂਹੀ ਵਿੱਚ ਦਰਜ ਹਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-255","gurus","Medium",1,
    {"stem": "On which sarovar did Guru Ram Das start work before the excavation of the Amrit Sarovar?", "options": ["Ramsar", "Santokhsar", "Bibeksar", "Kaulsar"], "explanation": "Work started at Santokhsar first. The Guru then shifted his attention to the Amrit Sarovar."},
    {"stem": "अमृत सरोवर की खुदाई से पहले गुरु राम दास जी ने किस सरोवर की खुदाई शुरू करवाई थी?", "options": ["रामसर", "संतोखसर", "बिबेकसर", "कौलसर"], "explanation": "गुरु जी ने पहले संतोखसर की खुदाई शुरू करवाई। इसके बाद उन्होंने अमृत सरोवर का काम शुरू करवाया।"},
    {"stem": "ਅੰਮ੍ਰਿਤ ਸਰੋਵਰ ਦੀ ਖੁਦਾਈ ਤੋਂ ਪਹਿਲਾਂ ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਨੇ ਕਿਸ ਸਰੋਵਰ ਦੀ ਖੁਦਾਈ ਸ਼ੁਰੂ ਕਰਵਾਈ ਸੀ?", "options": ["ਰਾਮਸਰ", "ਸੰਤੋਖਸਰ", "ਬਿਬੇਕਸਰ", "ਕੌਲਸਰ"], "explanation": "ਗੁਰੂ ਜੀ ਨੇ ਪਹਿਲਾਂ ਸੰਤੋਖਸਰ ਦੀ ਖੁਦਾਈ ਸ਼ੁਰੂ ਕਰਵਾਈ। ਬਾਅਦ ਵਿੱਚ ਉਨ੍ਹਾਂ ਨੇ ਅੰਮ੍ਰਿਤ ਸਰੋਵਰ ਦਾ ਕੰਮ ਸ਼ੁਰੂ ਕਰਵਾਇਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-256","gurus","Hard",2,
    {"stem": "Whom did Guru Ram Das entrust with supervising the excavation of the Amrit Sarovar?", "options": ["Baba Buddha — Bhai Gurdas", "Bhai Gurdas — Bhai Mani Singh", "Baba Buddha — Bhai Salho", "Bhai Salho — Bhai Bidhi Chand"], "explanation": "Baba Buddha and Bhai Salho were appointed to oversee the work."},
    {"stem": "गुरु राम दास जी ने अमृत सरोवर की खुदाई की देखरेख किन्हें सौंपी थी?", "options": ["बाबा बुड्ढा जी — भाई गुरदास जी", "भाई गुरदास जी — भाई मनी सिंह जी", "बाबा बुड्ढा जी — भाई साल्हो जी", "भाई साल्हो जी — भाई बिधी चंद जी"], "explanation": "बाबा बुड्ढा जी और भाई साल्हो जी को इस काम की देखरेख सौंपी गई थी।"},
    {"stem": "ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਨੇ ਅੰਮ੍ਰਿਤ ਸਰੋਵਰ ਦੀ ਖੁਦਾਈ ਦੀ ਨਿਗਰਾਨੀ ਕਿਨ੍ਹਾਂ ਨੂੰ ਸੌਂਪੀ ਸੀ?", "options": ["ਬਾਬਾ ਬੁੱਢਾ ਜੀ — ਭਾਈ ਗੁਰਦਾਸ ਜੀ", "ਭਾਈ ਗੁਰਦਾਸ ਜੀ — ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ", "ਬਾਬਾ ਬੁੱਢਾ ਜੀ — ਭਾਈ ਸਾਲ੍ਹੋ ਜੀ", "ਭਾਈ ਸਾਲ੍ਹੋ ਜੀ — ਭਾਈ ਬਿਧੀ ਚੰਦ ਜੀ"], "explanation": "ਬਾਬਾ ਬੁੱਢਾ ਜੀ ਅਤੇ ਭਾਈ ਸਾਲ੍ਹੋ ਜੀ ਨੂੰ ਇਸ ਕੰਮ ਦੀ ਦੇਖਭਾਲ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਦਿੱਤੀ ਗਈ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-257","gurus","Medium",0,
    {"stem": "Which two sons of Guru Ram Das were the elder brothers of Guru Arjan?", "options": ["Baba Prithi Chand — Baba Mahadev", "Baba Dasu — Baba Datu", "Baba Mohan — Baba Mohri", "Baba Gurditta — Baba Atal Rai"], "explanation": "Prithi Chand and Mahadev were the two older sons of Guru Ram Das and Bibi Bhani."},
    {"stem": "गुरु राम दास जी के पुत्र गुरु अर्जन देव जी के दोनों भाई कौन थे?", "options": ["बाबा पृथी चंद जी — बाबा महादेव जी", "बाबा दासू जी — बाबा दातू जी", "बाबा मोहन जी — बाबा मोहरी जी", "बाबा गुरदित्ता जी — बाबा अटल राय जी"], "explanation": "गुरु राम दास जी और बीबी भानी जी के तीन पुत्र थे। पृथी चंद जी और महादेव जी गुरु अर्जन देव जी से बड़े थे।"},
    {"stem": "ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦੇ ਪੁੱਤਰ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੇ ਦੋਵੇਂ ਭਰਾ ਕੌਣ ਸਨ?", "options": ["ਬਾਬਾ ਪ੍ਰਿਥੀ ਚੰਦ ਜੀ — ਬਾਬਾ ਮਹਾਦੇਵ ਜੀ", "ਬਾਬਾ ਦਾਸੂ ਜੀ — ਬਾਬਾ ਦਾਤੂ ਜੀ", "ਬਾਬਾ ਮੋਹਨ ਜੀ — ਬਾਬਾ ਮੋਹਰੀ ਜੀ", "ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਜੀ — ਬਾਬਾ ਅਟੱਲ ਰਾਇ ਜੀ"], "explanation": "ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਅਤੇ ਬੀਬੀ ਭਾਨੀ ਜੀ ਦੇ ਤਿੰਨ ਪੁੱਤਰ ਸਨ। ਪ੍ਰਿਥੀ ਚੰਦ ਜੀ ਤੇ ਮਹਾਦੇਵ ਜੀ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਤੋਂ ਵੱਡੇ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-arjan-sahib/
  G("PGK-001-GAP-258","gurus","Easy",3,
    {"stem": "Where was Guru Arjan born?", "options": ["Amritsar", "Khadur Sahib", "Tarn Taran", "Goindwal Sahib"], "explanation": "Guru Arjan was born at Goindwal Sahib in 1563."},
    {"stem": "गुरु अर्जन देव जी का जन्म कहाँ हुआ था?", "options": ["अमृतसर", "खडूर साहिब", "तरनतारन", "गोइंदवाल साहिब"], "explanation": "गुरु अर्जन देव जी का जन्म 1563 ई. में गोइंदवाल साहिब में हुआ था।"},
    {"stem": "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦਾ ਜਨਮ ਕਿੱਥੇ ਹੋਇਆ ਸੀ?", "options": ["ਅੰਮ੍ਰਿਤਸਰ", "ਖਡੂਰ ਸਾਹਿਬ", "ਤਰਨ ਤਾਰਨ", "ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ"], "explanation": "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦਾ ਜਨਮ 1563 ਈ. ਵਿੱਚ ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ ਵਿਖੇ ਹੋਇਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-arjan-sahib/
  G("PGK-001-GAP-259","gurus","Medium",1,
    {"stem": "Who taught Guru Arjan Gurmukhi and Gurbani in his childhood?", "options": ["Bhai Gurdas", "Baba Buddha", "Bhai Salho", "Bhai Bidhi Chand"], "explanation": "Baba Buddha taught the young Guru to read Gurmukhi and study Gurbani."},
    {"stem": "गुरु अर्जन देव जी ने बचपन में गुरुमुखी और गुरबाणी की शिक्षा किससे ली?", "options": ["भाई गुरदास जी", "बाबा बुड्ढा जी", "भाई साल्हो जी", "भाई बिधी चंद जी"], "explanation": "बाबा बुड्ढा जी ने गुरु अर्जन देव जी को गुरुमुखी और गुरबाणी सिखाई।"},
    {"stem": "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਬਚਪਨ ਵਿੱਚ ਗੁਰਮੁਖੀ ਅਤੇ ਗੁਰਬਾਣੀ ਦੀ ਸਿੱਖਿਆ ਕਿਸ ਤੋਂ ਲਈ?", "options": ["ਭਾਈ ਗੁਰਦਾਸ ਜੀ", "ਬਾਬਾ ਬੁੱਢਾ ਜੀ", "ਭਾਈ ਸਾਲ੍ਹੋ ਜੀ", "ਭਾਈ ਬਿਧੀ ਚੰਦ ਜੀ"], "explanation": "ਬਾਬਾ ਬੁੱਢਾ ਜੀ ਨੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੂੰ ਗੁਰਮੁਖੀ ਪੜ੍ਹਾਈ ਅਤੇ ਗੁਰਬਾਣੀ ਦੀ ਸਿੱਖਿਆ ਦਿੱਤੀ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-arjan-sahib/embed/
  G("PGK-001-GAP-260","gurus","Medium",2,
    {"stem": "Which town near Jalandhar was founded by Guru Arjan?", "options": ["Phagwara", "Sultanpur Lodhi", "Kartarpur", "Nurmahal"], "explanation": "Guru Arjan founded Kartarpur in the Doaba region. Guru Nanak founded the town of the same name on the Ravi."},
    {"stem": "गुरु अर्जन देव जी ने जालंधर के पास कौन-सा नगर बसाया था?", "options": ["फगवाड़ा", "सुल्तानपुर लोधी", "करतारपुर", "नूरमहल"], "explanation": "दोआबा का करतारपुर गुरु अर्जन देव जी ने बसाया था। गुरु नानक देव जी ने करतारपुर रावी के किनारे बसाया था।"},
    {"stem": "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਜਲੰਧਰ ਨੇੜੇ ਕਿਹੜਾ ਨਗਰ ਵਸਾਇਆ ਸੀ?", "options": ["ਫਗਵਾੜਾ", "ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ", "ਕਰਤਾਰਪੁਰ", "ਨੂਰਮਹਿਲ"], "explanation": "ਦੋਆਬੇ ਦਾ ਕਰਤਾਰਪੁਰ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਵਸਾਇਆ ਸੀ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਕਰਤਾਰਪੁਰ ਰਾਵੀ ਦੇ ਕੰਢੇ ਵਸਾਇਆ ਸੀ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-arjan-sahib/embed/
  G("PGK-001-GAP-261","gurus","Hard",3,
    {"stem": "In which city did Guru Arjan have a baoli built in Dabbi Bazaar?", "options": ["Amritsar", "Tarn Taran", "Goindwal Sahib", "Lahore"], "explanation": "Maharaja Ranjit Singh later had the stepwell in Lahore’s Dabbi Bazaar excavated again."},
    {"stem": "गुरु अर्जन देव जी ने किस शहर के डब्बी बाज़ार में बावली बनवाई थी?", "options": ["अमृतसर", "तरनतारन", "गोइंदवाल साहिब", "लाहौर"], "explanation": "लाहौर के डब्बी बाज़ार की इस बावली को बाद में महाराजा रणजीत सिंह ने फिर से खुदवाया।"},
    {"stem": "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਕਿਸ ਸ਼ਹਿਰ ਦੇ ਡੱਬੀ ਬਾਜ਼ਾਰ ਵਿੱਚ ਬਾਉਲੀ ਬਣਵਾਈ ਸੀ?", "options": ["ਅੰਮ੍ਰਿਤਸਰ", "ਤਰਨ ਤਾਰਨ", "ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ", "ਲਾਹੌਰ"], "explanation": "ਲਾਹੌਰ ਦੇ ਡੱਬੀ ਬਾਜ਼ਾਰ ਵਿੱਚ ਬਣੀ ਇਸ ਬਾਉਲੀ ਦੀ ਮੁੜ ਖੁਦਾਈ ਮਹਾਰਾਜਾ ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਕਰਵਾਈ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-arjan-sahib/embed/
  G("PGK-001-GAP-262","gurus","Easy",3,
    {"stem": "Who was the Mughal emperor at the time of the martyrdom of Guru Arjan?", "options": ["Akbar", "Shah Jahan", "Aurangzeb", "Jahangir"], "explanation": "Guru Arjan was martyred in 1606 during Jahangir’s reign."},
    {"stem": "गुरु अर्जन देव जी की शहादत के समय मुग़ल बादशाह कौन था?", "options": ["अकबर", "शाहजहाँ", "औरंगज़ेब", "जहाँगीर"], "explanation": "1606 ई. में गुरु अर्जन देव जी की शहादत जहाँगीर के शासनकाल में हुई।"},
    {"stem": "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਸ਼ਹੀਦੀ ਵੇਲੇ ਮੁਗ਼ਲ ਬਾਦਸ਼ਾਹ ਕੌਣ ਸੀ?", "options": ["ਅਕਬਰ", "ਸ਼ਾਹ ਜਹਾਂ", "ਔਰੰਗਜ਼ੇਬ", "ਜਹਾਂਗੀਰ"], "explanation": "1606 ਈ. ਵਿੱਚ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਸ਼ਹੀਦੀ ਜਹਾਂਗੀਰ ਦੇ ਰਾਜ ਦੌਰਾਨ ਹੋਈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-263","gurus","Medium",2,
    {"stem": "Where was Guru Hargobind born?", "options": ["Basarke Gillan", "Goindwal Sahib", "Guru Ki Wadali", "Khadur Sahib"], "explanation": "He was born at Guru Ki Wadali near Amritsar in 1595."},
    {"stem": "गुरु हरगोबिंद साहिब जी का जन्म कहाँ हुआ था?", "options": ["बासरके गिल्लाँ", "गोइंदवाल साहिब", "गुरु की वडाली", "खडूर साहिब"], "explanation": "गुरु जी का जन्म 1595 ई. में अमृतसर के पास गुरु की वडाली में हुआ था।"},
    {"stem": "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦਾ ਜਨਮ ਕਿੱਥੇ ਹੋਇਆ ਸੀ?", "options": ["ਬਾਸਰਕੇ ਗਿੱਲਾਂ", "ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ", "ਗੁਰੂ ਕੀ ਵਡਾਲੀ", "ਖਡੂਰ ਸਾਹਿਬ"], "explanation": "ਗੁਰੂ ਜੀ ਦਾ ਜਨਮ 1595 ਈ. ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਨੇੜੇ ਗੁਰੂ ਕੀ ਵਡਾਲੀ ਵਿਖੇ ਹੋਇਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-264","gurus","Medium",2,
    {"stem": "Who was the mother of Guru Hargobind?", "options": ["Bibi Bhani", "Mata Gujri", "Mata Ganga", "Mata Khivi"], "explanation": "He was the only son of Guru Arjan and Mata Ganga."},
    {"stem": "गुरु हरगोबिंद साहिब जी की माता का क्या नाम था?", "options": ["बीबी भानी जी", "माता गुजरी जी", "माता गंगा जी", "माता खीवी जी"], "explanation": "गुरु हरगोबिंद साहिब जी गुरु अर्जन देव जी और माता गंगा जी के इकलौते पुत्र थे।"},
    {"stem": "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੀ ਮਾਤਾ ਦਾ ਕੀ ਨਾਂ ਸੀ?", "options": ["ਬੀਬੀ ਭਾਨੀ ਜੀ", "ਮਾਤਾ ਗੁਜਰੀ ਜੀ", "ਮਾਤਾ ਗੰਗਾ ਜੀ", "ਮਾਤਾ ਖੀਵੀ ਜੀ"], "explanation": "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਅਤੇ ਮਾਤਾ ਗੰਗਾ ਜੀ ਦੇ ਇਕਲੌਤੇ ਪੁੱਤਰ ਸਨ।"}),
  // https://censusindia.gov.in/nada/index.php/catalog/706/download/2472/DH_2011_2304_PART_A_DCHB_GWALIOR.pdf#page=7
  G("PGK-001-GAP-265","gurus","Easy",1,
    {"stem": "According to Sikh tradition, how many rulers did Guru Hargobind help free from Gwalior Fort?", "options": ["40", "52", "48", "56"], "explanation": "Bandi Chhor Divas commemorates the release of the Guru and 52 rulers."},
    {"stem": "सिख परंपरा के अनुसार गुरु हरगोबिंद साहिब जी ने ग्वालियर के किले से कितने राजाओं को रिहा करवाया था?", "options": ["40", "52", "48", "56"], "explanation": "गुरु जी के साथ 52 राजाओं की रिहाई की याद में बंदी छोड़ दिवस मनाया जाता है।"},
    {"stem": "ਸਿੱਖ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੇ ਗਵਾਲੀਅਰ ਦੇ ਕਿਲ੍ਹੇ ਵਿੱਚੋਂ ਕਿੰਨੇ ਰਾਜਿਆਂ ਨੂੰ ਰਿਹਾਅ ਕਰਵਾਇਆ ਸੀ?", "options": ["40", "52", "48", "56"], "explanation": "ਗੁਰੂ ਜੀ ਦੇ ਨਾਲ 52 ਰਾਜਿਆਂ ਦੀ ਰਿਹਾਈ ਦੀ ਯਾਦ ਵਿੱਚ ਬੰਦੀ ਛੋੜ ਦਿਵਸ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-266","gurus","Medium",1,
    {"stem": "Under which emperor did Mughal forces fight a series of battles against Guru Hargobind?", "options": ["Akbar", "Shah Jahan", "Jahangir", "Aurangzeb"], "explanation": "The battles took place during the reign of Shah Jahan, who succeeded Jahangir."},
    {"stem": "गुरु हरगोबिंद साहिब जी और मुग़ल सेनाओं के बीच लड़ाइयाँ किस बादशाह के शासनकाल में हुईं?", "options": ["अकबर", "शाहजहाँ", "जहाँगीर", "औरंगज़ेब"], "explanation": "जहाँगीर के बाद शाहजहाँ गद्दी पर बैठा। उसके शासनकाल में गुरु जी की मुग़ल सेनाओं से कई लड़ाइयाँ हुईं।"},
    {"stem": "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਅਤੇ ਮੁਗ਼ਲ ਫ਼ੌਜਾਂ ਵਿਚਕਾਰ ਲੜਾਈਆਂ ਕਿਸ ਬਾਦਸ਼ਾਹ ਦੇ ਰਾਜ ਦੌਰਾਨ ਹੋਈਆਂ?", "options": ["ਅਕਬਰ", "ਸ਼ਾਹ ਜਹਾਂ", "ਜਹਾਂਗੀਰ", "ਔਰੰਗਜ਼ੇਬ"], "explanation": "ਜਹਾਂਗੀਰ ਤੋਂ ਬਾਅਦ ਸ਼ਾਹ ਜਹਾਂ ਗੱਦੀ ਉੱਤੇ ਬੈਠਾ। ਉਸ ਦੇ ਰਾਜ ਦੌਰਾਨ ਗੁਰੂ ਜੀ ਦੀਆਂ ਮੁਗ਼ਲ ਫ਼ੌਜਾਂ ਨਾਲ ਕਈ ਲੜਾਈਆਂ ਹੋਈਆਂ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-267","gurus","Medium",3,
    {"stem": "Which son of Guru Hargobind later became a Sikh Guru?", "options": ["Guru Har Rai", "Guru Har Krishan", "Guru Gobind Singh", "Guru Tegh Bahadur"], "explanation": "Guru Tegh Bahadur became the ninth Sikh Guru in 1664."},
    {"stem": "गुरु हरगोबिंद साहिब जी के किस पुत्र को बाद में गुरुगद्दी मिली?", "options": ["गुरु हरि राय जी", "गुरु हरिकृष्ण जी", "गुरु गोबिंद सिंह जी", "गुरु तेग बहादुर जी"], "explanation": "गुरु तेग बहादुर जी 1664 ई. में नौवें सिख गुरु बने।"},
    {"stem": "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੇ ਕਿਹੜੇ ਪੁੱਤਰ ਨੂੰ ਬਾਅਦ ਵਿੱਚ ਗੁਰਗੱਦੀ ਮਿਲੀ?", "options": ["ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ", "ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ", "ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ", "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ"], "explanation": "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ 1664 ਈ. ਵਿੱਚ ਨੌਵੇਂ ਸਿੱਖ ਗੁਰੂ ਬਣੇ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-268","gurus","Medium",3,
    {"stem": "Who was the father of Guru Har Rai?", "options": ["Baba Atal Rai", "Baba Suraj Mal", "Baba Ani Rai", "Baba Gurditta"], "explanation": "Guru Har Rai was the son of Baba Gurditta and the grandson of Guru Hargobind."},
    {"stem": "गुरु हरि राय जी के पिता कौन थे?", "options": ["बाबा अटल राय जी", "बाबा सूरज मल जी", "बाबा अणी राय जी", "बाबा गुरदित्ता जी"], "explanation": "गुरु हरि राय जी बाबा गुरदित्ता जी के पुत्र और गुरु हरगोबिंद साहिब जी के पौत्र थे।"},
    {"stem": "ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਦੇ ਪਿਤਾ ਕੌਣ ਸਨ?", "options": ["ਬਾਬਾ ਅਟੱਲ ਰਾਇ ਜੀ", "ਬਾਬਾ ਸੂਰਜ ਮੱਲ ਜੀ", "ਬਾਬਾ ਅਣੀ ਰਾਇ ਜੀ", "ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਜੀ"], "explanation": "ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਜੀ ਦੇ ਪੁੱਤਰ ਅਤੇ ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੇ ਪੋਤਰੇ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-269","gurus","Medium",2,
    {"stem": "In which year did Guru Har Rai become the seventh Sikh Guru?", "options": ["1606", "1661", "1644", "1664"], "explanation": "Guru Hargobind chose his grandson Guru Har Rai as his successor in 1644."},
    {"stem": "गुरु हरि राय जी को गुरुगद्दी किस वर्ष मिली?", "options": ["1606", "1661", "1644", "1664"], "explanation": "गुरु हरगोबिंद साहिब जी ने 1644 ई. में अपने पौत्र गुरु हरि राय जी को गुरुगद्दी सौंपी।"},
    {"stem": "ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਕਿਸ ਸਾਲ ਮਿਲੀ?", "options": ["1606", "1661", "1644", "1664"], "explanation": "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੇ 1644 ਈ. ਵਿੱਚ ਆਪਣੇ ਪੋਤਰੇ ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਸੌਂਪੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-270","gurus","Easy",2,
    {"stem": "For which son of Shah Jahan did Guru Har Rai send medicines?", "options": ["Murad Bakhsh", "Shah Shuja", "Dara Shikoh", "Aurangzeb"], "explanation": "When Dara Shikoh fell ill, the Guru supplied medicines through Shah Jahan’s messenger."},
    {"stem": "गुरु हरि राय जी ने शाहजहाँ के किस पुत्र के इलाज के लिए दवाइयाँ भेजी थीं?", "options": ["मुराद बख़्श", "शाह शुजा", "दारा शिकोह", "औरंगज़ेब"], "explanation": "दारा शिकोह के बीमार होने पर गुरु जी ने शाहजहाँ के दूत को दवाइयाँ दी थीं।"},
    {"stem": "ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੇ ਸ਼ਾਹ ਜਹਾਂ ਦੇ ਕਿਸ ਪੁੱਤਰ ਦੇ ਇਲਾਜ ਲਈ ਦਵਾਈਆਂ ਭੇਜੀਆਂ ਸਨ?", "options": ["ਮੁਰਾਦ ਬਖ਼ਸ਼", "ਸ਼ਾਹ ਸ਼ੁਜਾ", "ਦਾਰਾ ਸ਼ਿਕੋਹ", "ਔਰੰਗਜ਼ੇਬ"], "explanation": "ਦਾਰਾ ਸ਼ਿਕੋਹ ਦੇ ਬਿਮਾਰ ਹੋਣ ’ਤੇ ਗੁਰੂ ਜੀ ਨੇ ਸ਼ਾਹ ਜਹਾਂ ਦੇ ਦੂਤ ਨੂੰ ਦਵਾਈਆਂ ਦਿੱਤੀਆਂ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-271","gurus","Medium",3,
    {"stem": "Who represented Guru Har Rai at Aurangzeb’s court?", "options": ["Baba Atal Rai", "Baba Gurditta", "Baba Ani Rai", "Ram Rai"], "explanation": "When the Guru was summoned to Delhi, his elder son Ram Rai appeared on his behalf."},
    {"stem": "औरंगज़ेब के दरबार में गुरु हरि राय जी की ओर से कौन उपस्थित हुआ था?", "options": ["बाबा अटल राय जी", "बाबा गुरदित्ता जी", "बाबा अणी राय जी", "राम राय"], "explanation": "गुरु जी को दिल्ली बुलाया गया था। उनकी जगह उनके बड़े पुत्र राम राय दरबार में उपस्थित हुए।"},
    {"stem": "ਔਰੰਗਜ਼ੇਬ ਦੇ ਦਰਬਾਰ ਵਿੱਚ ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਵੱਲੋਂ ਕੌਣ ਪੇਸ਼ ਹੋਇਆ ਸੀ?", "options": ["ਬਾਬਾ ਅਟੱਲ ਰਾਇ ਜੀ", "ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਜੀ", "ਬਾਬਾ ਅਣੀ ਰਾਇ ਜੀ", "ਰਾਮ ਰਾਇ"], "explanation": "ਗੁਰੂ ਜੀ ਨੂੰ ਦਿੱਲੀ ਸੱਦਿਆ ਗਿਆ ਸੀ। ਉਨ੍ਹਾਂ ਦੀ ਥਾਂ ਉਨ੍ਹਾਂ ਦਾ ਵੱਡਾ ਪੁੱਤਰ ਰਾਮ ਰਾਇ ਦਰਬਾਰ ਵਿੱਚ ਪੇਸ਼ ਹੋਇਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-272","gurus","Hard",1,
    {"stem": "How old was Guru Har Rai when he became the seventh Sikh Guru?", "options": ["5", "14", "9", "11"], "explanation": "He was about 14 when he succeeded Guru Hargobind."},
    {"stem": "गुरुगद्दी मिलने के समय गुरु हरि राय जी की आयु कितने वर्ष थी?", "options": ["5", "14", "9", "11"], "explanation": "गुरु हरि राय जी लगभग 14 वर्ष की आयु में सातवें सिख गुरु बने।"},
    {"stem": "ਗੁਰਗੱਦੀ ਮਿਲਣ ਵੇਲੇ ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਦੀ ਉਮਰ ਕਿੰਨੇ ਸਾਲ ਸੀ?", "options": ["5", "14", "9", "11"], "explanation": "ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਲਗਭਗ 14 ਸਾਲ ਦੀ ਉਮਰ ਵਿੱਚ ਸੱਤਵੇਂ ਸਿੱਖ ਗੁਰੂ ਬਣੇ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-273","gurus","Medium",3,
    {"stem": "Where was Guru Har Krishan born?", "options": ["Anandpur Sahib", "Goindwal Sahib", "Amritsar", "Kiratpur Sahib"], "explanation": "He was born at Kiratpur Sahib in 1656."},
    {"stem": "गुरु हरिकृष्ण जी का जन्म कहाँ हुआ था?", "options": ["आनंदपुर साहिब", "गोइंदवाल साहिब", "अमृतसर", "कीरतपुर साहिब"], "explanation": "गुरु हरिकृष्ण जी का जन्म 1656 ई. में कीरतपुर साहिब में हुआ था।"},
    {"stem": "ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦਾ ਜਨਮ ਕਿੱਥੇ ਹੋਇਆ ਸੀ?", "options": ["ਅਨੰਦਪੁਰ ਸਾਹਿਬ", "ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ", "ਅੰਮ੍ਰਿਤਸਰ", "ਕੀਰਤਪੁਰ ਸਾਹਿਬ"], "explanation": "ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦਾ ਜਨਮ 1656 ਈ. ਵਿੱਚ ਕੀਰਤਪੁਰ ਸਾਹਿਬ ਵਿਖੇ ਹੋਇਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-274","gurus","Easy",3,
    {"stem": "How old was Guru Har Krishan when he became the eighth Sikh Guru?", "options": ["9", "11", "14", "5"], "explanation": "He was about five when he succeeded Guru Har Rai in 1661."},
    {"stem": "गुरुगद्दी मिलने के समय गुरु हरिकृष्ण जी की आयु कितने वर्ष थी?", "options": ["9", "11", "14", "5"], "explanation": "1661 ई. में गुरुगद्दी मिलने के समय गुरु जी की आयु लगभग पाँच वर्ष थी।"},
    {"stem": "ਗੁਰਗੱਦੀ ਮਿਲਣ ਵੇਲੇ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦੀ ਉਮਰ ਕਿੰਨੇ ਸਾਲ ਸੀ?", "options": ["9", "11", "14", "5"], "explanation": "1661 ਈ. ਵਿੱਚ ਗੁਰਗੱਦੀ ਮਿਲਣ ਵੇਲੇ ਗੁਰੂ ਜੀ ਦੀ ਉਮਰ ਲਗਭਗ ਪੰਜ ਸਾਲ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-275","gurus","Medium",0,
    {"stem": "In whose palace did Guru Har Krishan stay in Delhi?", "options": ["Raja Jai Singh", "Raja Man Singh", "Raja Bhim Chand", "Raja Fateh Shah"], "explanation": "Raja Jai Singh welcomed the Guru to Delhi and arranged for him to stay in his palace."},
    {"stem": "दिल्ली में गुरु हरिकृष्ण जी किस राजा के महल में ठहरे थे?", "options": ["राजा जय सिंह", "राजा मान सिंह", "राजा भीम चंद", "राजा फ़तेह शाह"], "explanation": "राजा जय सिंह ने दिल्ली में गुरु जी का स्वागत किया और उनके ठहरने की व्यवस्था अपने महल में की।"},
    {"stem": "ਦਿੱਲੀ ਵਿੱਚ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਕਿਸ ਰਾਜੇ ਦੇ ਮਹਿਲ ਵਿੱਚ ਠਹਿਰੇ ਸਨ?", "options": ["ਰਾਜਾ ਜੈ ਸਿੰਘ", "ਰਾਜਾ ਮਾਨ ਸਿੰਘ", "ਰਾਜਾ ਭੀਮ ਚੰਦ", "ਰਾਜਾ ਫ਼ਤਿਹ ਸ਼ਾਹ"], "explanation": "ਰਾਜਾ ਜੈ ਸਿੰਘ ਨੇ ਦਿੱਲੀ ਪਹੁੰਚਣ ’ਤੇ ਗੁਰੂ ਜੀ ਦਾ ਸਵਾਗਤ ਕੀਤਾ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਠਹਿਰਨ ਦਾ ਪ੍ਰਬੰਧ ਆਪਣੇ ਮਹਿਲ ਵਿੱਚ ਕੀਤਾ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-276","gurus","Hard",2,
    {"stem": "According to Sikh tradition, where did Chhaju explain the Gita during the journey of Guru Har Krishan to Delhi?", "options": ["Pehowa", "Kaithal", "Panjokhra", "Kurukshetra"], "explanation": "The account places Chhaju’s reply to Pandit Lal Chand at Panjokhra near Ambala."},
    {"stem": "सिख परंपरा के अनुसार गुरु हरिकृष्ण जी की दिल्ली यात्रा के दौरान छज्जू ने गीता का अर्थ कहाँ समझाया था?", "options": ["पिहोवा", "कैथल", "पंजोखरा", "कुरुक्षेत्र"], "explanation": "अंबाला के पास पंजोखरा की साखी में छज्जू ने पंडित लाल चंद के प्रश्नों के उत्तर दिए थे।"},
    {"stem": "ਸਿੱਖ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦੀ ਦਿੱਲੀ ਯਾਤਰਾ ਦੌਰਾਨ ਛੱਜੂ ਝੀਵਰ ਨੇ ਗੀਤਾ ਦੇ ਅਰਥ ਕਿੱਥੇ ਦੱਸੇ ਸਨ?", "options": ["ਪਿਹੋਵਾ", "ਕੈਥਲ", "ਪੰਜੋਖਰਾ", "ਕੁਰੂਕਸ਼ੇਤਰ"], "explanation": "ਅੰਬਾਲੇ ਨੇੜੇ ਪੰਜੋਖਰੇ ਦੀ ਸਾਖੀ ਵਿੱਚ ਪੰਡਿਤ ਲਾਲ ਚੰਦ ਦੇ ਸਵਾਲਾਂ ਦਾ ਜਵਾਬ ਛੱਜੂ ਝੀਵਰ ਨੇ ਦਿੱਤਾ ਸੀ।"}),
  // https://delhiplanning.delhi.gov.in/sites/default/files/2026-03/economic_survey_english_0.pdf#page=212
  G("PGK-001-GAP-277","gurus","Easy",2,
    {"stem": "Which of these Delhi gurdwaras commemorates the visit of Guru Har Krishan?", "options": ["Sis Ganj Sahib", "Rakab Ganj Sahib", "Bangla Sahib", "Moti Bagh Sahib"], "explanation": "Gurdwara Bangla Sahib commemorates the eighth Guru’s stay in Delhi."},
    {"stem": "दिल्ली के निम्नलिखित गुरुद्वारों में से कौन-सा गुरु हरिकृष्ण जी की स्मृति में बना है?", "options": ["सीस गंज साहिब", "रकाब गंज साहिब", "बंगला साहिब", "मोती बाग़ साहिब"], "explanation": "गुरुद्वारा बंगला साहिब आठवें गुरु की दिल्ली यात्रा की याद दिलाता है।"},
    {"stem": "ਦਿੱਲੀ ਦੇ ਹੇਠ ਲਿਖੇ ਗੁਰਦੁਆਰਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦੀ ਯਾਦ ਵਿੱਚ ਬਣਿਆ ਹੈ?", "options": ["ਸੀਸ ਗੰਜ ਸਾਹਿਬ", "ਰਕਾਬ ਗੰਜ ਸਾਹਿਬ", "ਬੰਗਲਾ ਸਾਹਿਬ", "ਮੋਤੀ ਬਾਗ਼ ਸਾਹਿਬ"], "explanation": "ਗੁਰਦੁਆਰਾ ਬੰਗਲਾ ਸਾਹਿਬ ਅੱਠਵੇਂ ਗੁਰੂ ਦੀ ਦਿੱਲੀ ਫੇਰੀ ਦੀ ਯਾਦ ਦਿਵਾਉਂਦਾ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-278","gurus","Medium",0,
    {"stem": "Near which village did Guru Tegh Bahadur establish Chakk Nanaki?", "options": ["Makhowal", "Sultanwind", "Tung", "Gumtala"], "explanation": "The Guru purchased land near Makhowal on the Sutlej to establish the settlement."},
    {"stem": "गुरु तेग बहादुर जी ने चक्क नानकी किस गाँव के पास बसाया था?", "options": ["माखोवाल", "सुल्तानविंड", "तुंग", "गुमटाला"], "explanation": "गुरु जी ने सतलुज के किनारे माखोवाल के पास ज़मीन खरीदकर चक्क नानकी बसाया।"},
    {"stem": "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੇ ਚੱਕ ਨਾਨਕੀ ਕਿਸ ਪਿੰਡ ਨੇੜੇ ਵਸਾਇਆ ਸੀ?", "options": ["ਮਾਖੋਵਾਲ", "ਸੁਲਤਾਨਵਿੰਡ", "ਤੁੰਗ", "ਗੁਮਟਾਲਾ"], "explanation": "ਗੁਰੂ ਜੀ ਨੇ ਸਤਲੁਜ ਦੇ ਕੰਢੇ ਮਾਖੋਵਾਲ ਨੇੜੇ ਜ਼ਮੀਨ ਖ਼ਰੀਦ ਕੇ ਚੱਕ ਨਾਨਕੀ ਵਸਾਇਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-279","gurus","Medium",2,
    {"stem": "Who led the delegation of Kashmiri Pandits that met Guru Tegh Bahadur in 1675?", "options": ["Pandit Lal Chand", "Pandit Shiv Datt", "Pandit Kirpa Ram", "Pandit Brahm Das"], "explanation": "Pandit Kirpa Ram led the delegation to Anandpur Sahib."},
    {"stem": "1675 ई. में गुरु तेग बहादुर जी से मिलने आए कश्मीरी पंडितों का नेतृत्व किसने किया था?", "options": ["पंडित लाल चंद", "पंडित शिव दत्त", "पंडित कृपा राम", "पंडित ब्रह्म दास"], "explanation": "पंडित कृपा राम के नेतृत्व में कश्मीरी पंडित आनंदपुर साहिब में गुरु जी से मिले थे।"},
    {"stem": "1675 ਈ. ਵਿੱਚ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੂੰ ਮਿਲਣ ਆਏ ਕਸ਼ਮੀਰੀ ਪੰਡਿਤਾਂ ਦੀ ਅਗਵਾਈ ਕਿਸ ਨੇ ਕੀਤੀ ਸੀ?", "options": ["ਪੰਡਿਤ ਲਾਲ ਚੰਦ", "ਪੰਡਿਤ ਸ਼ਿਵ ਦੱਤ", "ਪੰਡਿਤ ਕਿਰਪਾ ਰਾਮ", "ਪੰਡਿਤ ਬ੍ਰਹਮ ਦਾਸ"], "explanation": "ਪੰਡਿਤ ਕਿਰਪਾ ਰਾਮ ਦੀ ਅਗਵਾਈ ਹੇਠ ਕਸ਼ਮੀਰੀ ਪੰਡਿਤ ਗੁਰੂ ਜੀ ਨੂੰ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਵਿਖੇ ਮਿਲੇ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-280","gurus","Easy",0,
    {"stem": "Which gurdwara marks the site of the martyrdom of Guru Tegh Bahadur in Chandni Chowk, Delhi?", "options": ["Sis Ganj Sahib", "Rakab Ganj Sahib", "Bangla Sahib", "Moti Bagh Sahib"], "explanation": "Gurdwara Sis Ganj Sahib stands where the Guru was executed in 1675."},
    {"stem": "दिल्ली के चाँदनी चौक में गुरु तेग बहादुर जी के शहीदी स्थल पर कौन-सा गुरुद्वारा है?", "options": ["सीस गंज साहिब", "रकाब गंज साहिब", "बंगला साहिब", "मोती बाग़ साहिब"], "explanation": "गुरुद्वारा सीस गंज साहिब उस स्थान पर है जहाँ 1675 ई. में गुरु जी को शहीद किया गया था।"},
    {"stem": "ਦਿੱਲੀ ਦੇ ਚਾਂਦਨੀ ਚੌਕ ਵਿੱਚ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੇ ਸ਼ਹੀਦੀ ਅਸਥਾਨ ’ਤੇ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਹੈ?", "options": ["ਸੀਸ ਗੰਜ ਸਾਹਿਬ", "ਰਕਾਬ ਗੰਜ ਸਾਹਿਬ", "ਬੰਗਲਾ ਸਾਹਿਬ", "ਮੋਤੀ ਬਾਗ਼ ਸਾਹਿਬ"], "explanation": "ਗੁਰਦੁਆਰਾ ਸੀਸ ਗੰਜ ਸਾਹਿਬ ਉਸ ਥਾਂ ’ਤੇ ਹੈ ਜਿੱਥੇ 1675 ਈ. ਵਿੱਚ ਗੁਰੂ ਜੀ ਨੂੰ ਸ਼ਹੀਦ ਕੀਤਾ ਗਿਆ ਸੀ।"}),
  // https://dhubri.assam.gov.in/tourist-place-detail/218
  G("PGK-001-GAP-281","gurus","Hard",0,
    {"stem": "On which river does Gurdwara Sri Guru Tegh Bahadur Sahib in Dhubri, Assam, stand?", "options": ["Brahmaputra", "Barak", "Teesta", "Subansiri"], "explanation": "The historic gurdwara is on the bank of the Brahmaputra in Dhubri."},
    {"stem": "असम के धुबरी शहर में गुरुद्वारा श्री गुरु तेग बहादुर साहिब किस नदी के किनारे है?", "options": ["ब्रह्मपुत्र", "बराक", "तीस्ता", "सुबनसिरी"], "explanation": "धुबरी का यह ऐतिहासिक गुरुद्वारा ब्रह्मपुत्र के किनारे स्थित है।"},
    {"stem": "ਆਸਾਮ ਦੇ ਧੁਬੜੀ ਸ਼ਹਿਰ ਵਿੱਚ ਗੁਰਦੁਆਰਾ ਸ੍ਰੀ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਸਾਹਿਬ ਕਿਸ ਦਰਿਆ ਦੇ ਕੰਢੇ ਹੈ?", "options": ["ਬ੍ਰਹਮਪੁੱਤਰ", "ਬਰਾਕ", "ਤੀਸਤਾ", "ਸੁਬਨਸਿਰੀ"], "explanation": "ਧੁਬੜੀ ਦਾ ਇਹ ਇਤਿਹਾਸਕ ਗੁਰਦੁਆਰਾ ਬ੍ਰਹਮਪੁੱਤਰ ਦਰਿਆ ਦੇ ਕੰਢੇ ਸਥਿਤ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-282","gurus","Medium",1,
    {"stem": "In which year did Guru Tegh Bahadur establish Chakk Nanaki?", "options": ["1644", "1665", "1661", "1675"], "explanation": "The Guru founded the settlement in June 1665 and named it after his mother, Mata Nanaki."},
    {"stem": "गुरु तेग बहादुर जी ने चक्क नानकी किस वर्ष बसाया था?", "options": ["1644", "1665", "1661", "1675"], "explanation": "गुरु जी ने जून 1665 ई. में यह नगर बसाया और इसका नाम अपनी माता नानकी जी के नाम पर रखा।"},
    {"stem": "ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੇ ਚੱਕ ਨਾਨਕੀ ਕਿਸ ਸਾਲ ਵਸਾਇਆ ਸੀ?", "options": ["1644", "1665", "1661", "1675"], "explanation": "ਗੁਰੂ ਜੀ ਨੇ ਜੂਨ 1665 ਈ. ਵਿੱਚ ਇਹ ਨਗਰ ਵਸਾਇਆ ਅਤੇ ਇਸ ਦਾ ਨਾਂ ਆਪਣੀ ਮਾਤਾ ਨਾਨਕੀ ਜੀ ਦੇ ਨਾਂ ’ਤੇ ਰੱਖਿਆ।"}),
  // https://publication.sgpc.net/assets/publication_pdf/gurdwara_gazette_punjabi_pdf/2025/09/Gurdwara_Gazette_September_2025__1_.pdf#page=128
  G("PGK-001-GAP-283","gurus","Medium",1,
    {"stem": "Which battle did Guru Gobind Singh fight against Raja Fateh Shah near Paonta Sahib?", "options": ["Nadaun", "Bhangani", "Chamkaur", "Khidrana"], "explanation": "The Guru faced the forces of Raja Fateh Shah at Bhangani."},
    {"stem": "पांवटा साहिब के पास गुरु गोबिंद सिंह जी और राजा फ़तेह शाह के बीच कौन-सी लड़ाई हुई थी?", "options": ["नादौन", "भंगाणी", "चमकौर", "खिदराणा"], "explanation": "राजा फ़तेह शाह की सेना से गुरु जी का मुकाबला भंगाणी में हुआ था।"},
    {"stem": "ਪਾਉਂਟਾ ਸਾਹਿਬ ਨੇੜੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਅਤੇ ਰਾਜਾ ਫ਼ਤਿਹ ਸ਼ਾਹ ਵਿਚਕਾਰ ਕਿਹੜੀ ਲੜਾਈ ਹੋਈ ਸੀ?", "options": ["ਨਦੌਣ", "ਭੰਗਾਣੀ", "ਚਮਕੌਰ", "ਖਿਦਰਾਣਾ"], "explanation": "ਰਾਜਾ ਫ਼ਤਿਹ ਸ਼ਾਹ ਦੀਆਂ ਫ਼ੌਜਾਂ ਨਾਲ ਗੁਰੂ ਜੀ ਦਾ ਮੁਕਾਬਲਾ ਭੰਗਾਣੀ ਵਿਖੇ ਹੋਇਆ ਸੀ।"}),
  // https://sgpc.net/gazette/2018/March/March-English.pdf#page=7
  G("PGK-001-GAP-284","gurus","Easy",1,
    {"stem": "In which battle were Ajit Singh and Jujhar Singh, the two elder sons of Guru Gobind Singh, martyred?", "options": ["Bhangani", "Chamkaur", "Nadaun", "Khidrana"], "explanation": "Both elder Sahibzadas died fighting at Chamkaur."},
    {"stem": "गुरु गोबिंद सिंह जी के बड़े साहिबज़ादे बाबा अजीत सिंह जी और बाबा जुझार सिंह जी किस लड़ाई में शहीद हुए थे?", "options": ["भंगाणी", "चमकौर", "नादौन", "खिदराणा"], "explanation": "दोनों बड़े साहिबज़ादे चमकौर की गढ़ी से निकलकर लड़ते हुए शहीद हुए।"},
    {"stem": "ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਵੱਡੇ ਸਾਹਿਬਜ਼ਾਦੇ ਬਾਬਾ ਅਜੀਤ ਸਿੰਘ ਜੀ ਅਤੇ ਬਾਬਾ ਜੁਝਾਰ ਸਿੰਘ ਜੀ ਕਿਸ ਲੜਾਈ ਵਿੱਚ ਸ਼ਹੀਦ ਹੋਏ ਸਨ?", "options": ["ਭੰਗਾਣੀ", "ਚਮਕੌਰ", "ਨਦੌਣ", "ਖਿਦਰਾਣਾ"], "explanation": "ਦੋਵੇਂ ਵੱਡੇ ਸਾਹਿਬਜ਼ਾਦੇ ਚਮਕੌਰ ਦੀ ਗੜ੍ਹੀ ਵਿੱਚੋਂ ਨਿਕਲ ਕੇ ਲੜਦਿਆਂ ਸ਼ਹੀਦ ਹੋਏ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-285","gurus","Easy",0,
    {"stem": "What is the present name of the town at the site of the Battle of Khidrana fought by Guru Gobind Singh?", "options": ["Sri Muktsar Sahib", "Fatehgarh Sahib", "Anandpur Sahib", "Kiratpur Sahib"], "explanation": "The town that grew around the pool at Khidrana is now Sri Muktsar Sahib."},
    {"stem": "गुरु गोबिंद सिंह जी ने खिदराणा की लड़ाई जिस स्थान पर लड़ी थी, वह आज किस नाम से जाना जाता है?", "options": ["श्री मुक्तसर साहिब", "श्री फतेहगढ़ साहिब", "आनंदपुर साहिब", "कीरतपुर साहिब"], "explanation": "खिदराणा के तालाब के पास बसा शहर आज श्री मुक्तसर साहिब कहलाता है।"},
    {"stem": "ਖਿਦਰਾਣੇ ਦੀ ਢਾਬ, ਜਿੱਥੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਮੁਗ਼ਲ ਫ਼ੌਜ ਨਾਲ ਲੜਾਈ ਲੜੀ ਸੀ, ਅੱਜ ਕਿਸ ਸ਼ਹਿਰ ਵਿੱਚ ਹੈ?", "options": ["ਸ੍ਰੀ ਮੁਕਤਸਰ ਸਾਹਿਬ", "ਸ੍ਰੀ ਫ਼ਤਹਿਗੜ੍ਹ ਸਾਹਿਬ", "ਅਨੰਦਪੁਰ ਸਾਹਿਬ", "ਕੀਰਤਪੁਰ ਸਾਹਿਬ"], "explanation": "ਖਿਦਰਾਣੇ ਦੀ ਢਾਬ ਨੇੜੇ ਵਸਿਆ ਸ਼ਹਿਰ ਅੱਜ ਸ੍ਰੀ ਮੁਕਤਸਰ ਸਾਹਿਬ ਅਖਵਾਉਂਦਾ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-286","gurus","Hard",0,
    {"stem": "From where did Guru Gobind Singh send the Zafarnama to Aurangzeb?", "options": ["Dina", "Machhiwara", "Talwandi Sabo", "Nanded"], "explanation": "The Guru sent the letter to the Mughal emperor from the village of Dina."},
    {"stem": "गुरु गोबिंद सिंह जी ने औरंगज़ेब को ‘ज़फ़रनामा’ कहाँ से भेजा था?", "options": ["दीना", "माछीवाड़ा", "तलवंडी साबो", "नांदेड़"], "explanation": "गुरु जी ने दीना गाँव से मुग़ल बादशाह औरंगज़ेब को यह पत्र भेजा था।"},
    {"stem": "ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਔਰੰਗਜ਼ੇਬ ਨੂੰ ‘ਜ਼ਫ਼ਰਨਾਮਾ’ ਕਿੱਥੋਂ ਭੇਜਿਆ ਸੀ?", "options": ["ਦੀਨਾ", "ਮਾਛੀਵਾੜਾ", "ਤਲਵੰਡੀ ਸਾਬੋ", "ਨਾਂਦੇੜ"], "explanation": "ਗੁਰੂ ਜੀ ਨੇ ਦੀਨਾ ਪਿੰਡ ਤੋਂ ਮੁਗ਼ਲ ਬਾਦਸ਼ਾਹ ਔਰੰਗਜ਼ੇਬ ਨੂੰ ਇਹ ਚਿੱਠੀ ਭੇਜੀ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-287","gurus","Medium",3,
    {"stem": "Who wrote down the text of Sri Guru Granth Sahib under the direction of Guru Gobind Singh at Talwandi Sabo?", "options": ["Bhai Daya Singh", "Bhai Dharam Singh", "Bhai Nand Lal", "Bhai Mani Singh"], "explanation": "Bhai Mani Singh wrote the manuscript under the Guru’s direction at Damdama Sahib."},
    {"stem": "तलवंडी साबो में गुरु गोबिंद सिंह जी ने श्री गुरु ग्रंथ साहिब की बीड़ किससे लिखवाई थी?", "options": ["भाई दया सिंह जी", "भाई धर्म सिंह जी", "भाई नंद लाल जी", "भाई मनी सिंह जी"], "explanation": "भाई मनी सिंह जी ने दमदमा साहिब में गुरु जी की देखरेख में बीड़ लिखी थी।"},
    {"stem": "ਤਲਵੰਡੀ ਸਾਬੋ ਵਿਖੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਦੀ ਬੀੜ ਕਿਸ ਤੋਂ ਲਿਖਵਾਈ ਸੀ?", "options": ["ਭਾਈ ਦਇਆ ਸਿੰਘ ਜੀ", "ਭਾਈ ਧਰਮ ਸਿੰਘ ਜੀ", "ਭਾਈ ਨੰਦ ਲਾਲ ਜੀ", "ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ"], "explanation": "ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ ਨੇ ਦਮਦਮਾ ਸਾਹਿਬ ਵਿਖੇ ਗੁਰੂ ਜੀ ਦੀ ਦੇਖਰੇਖ ਹੇਠ ਬੀੜ ਲਿਖੀ ਸੀ।"}),
  // https://utsav.gov.in/view-event/babe-da-viah-batala
  G("PGK-001-GAP-288","gurus","Medium",1,
    {"stem":"Where did Guru Nanak marry Mata Sulakhni?","options":["Sultanpur Lodhi","Batala","Kartarpur","Pakpattan"],"explanation":"Batala commemorates their marriage each year at the festival known as Babe Da Viah."},
    {"stem":"गुरु नानक देव जी का विवाह माता सुलखनी जी से कहाँ हुआ था?","options":["सुल्तानपुर लोधी","बटाला","करतारपुर","पाकपत्तन"],"explanation":"बटाला में हर साल इस विवाह की याद में ‘बाबे दा वियाह’ मनाया जाता है।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦਾ ਵਿਆਹ ਮਾਤਾ ਸੁਲੱਖਣੀ ਜੀ ਨਾਲ ਕਿੱਥੇ ਹੋਇਆ ਸੀ?","options":["ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ","ਬਟਾਲਾ","ਕਰਤਾਰਪੁਰ","ਪਾਕਪਟਨ"],"explanation":"ਬਟਾਲੇ ਵਿੱਚ ਹਰ ਸਾਲ ਇਸ ਵਿਆਹ ਦੀ ਯਾਦ ਵਿੱਚ ‘ਬਾਬੇ ਦਾ ਵਿਆਹ’ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/babar-vani/
  G("PGK-001-GAP-289","gurus","Medium",3,
    {"stem":"How many hymns of Guru Nanak are traditionally grouped under the name Babar Vani?","options":["Two","Three","Five","Four"],"explanation":"Four hymns describing the suffering caused by Babur’s invasions are collectively known as Babar Vani."},
    {"stem":"गुरु नानक देव जी के कितने शबदों को सामूहिक रूप से ‘बाबरवाणी’ कहा जाता है?","options":["दो","तीन","पाँच","चार"],"explanation":"इन चार शबदों में बाबर के हमलों के दौरान लोगों की पीड़ा का वर्णन है।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਕਿੰਨੇ ਸ਼ਬਦਾਂ ਨੂੰ ਇਕੱਠਿਆਂ ‘ਬਾਬਰਵਾਣੀ’ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?","options":["ਦੋ","ਤਿੰਨ","ਪੰਜ","ਚਾਰ"],"explanation":"ਇਨ੍ਹਾਂ ਚਾਰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਬਾਬਰ ਦੇ ਹਮਲਿਆਂ ਵੇਲੇ ਲੋਕਾਂ ਉੱਤੇ ਬੀਤੀ ਦਾ ਵਰਣਨ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-290","gurus","Medium",0,
    {"stem":"After leaving Kartarpur, where did Guru Angad establish his principal centre?","options":["Khadur Sahib","Goindwal Sahib","Kiratpur Sahib","Tarn Taran Sahib"],"explanation":"After Guru Nanak’s passing, Guru Angad moved to Khadur Sahib, where he guided the Sikh community."},
    {"stem":"करतारपुर छोड़ने के बाद गुरु अंगद देव जी ने किस स्थान को अपना मुख्य केंद्र बनाया?","options":["खडूर साहिब","गोइंदवाल साहिब","कीरतपुर साहिब","तरन तारन साहिब"],"explanation":"गुरु नानक देव जी के ज्योति जोत समाने के बाद गुरु अंगद देव जी खडूर साहिब आ गए। यहीं से उन्होंने संगत का मार्गदर्शन किया।"},
    {"stem":"ਕਰਤਾਰਪੁਰ ਛੱਡਣ ਮਗਰੋਂ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੇ ਕਿਹੜੇ ਸਥਾਨ ਨੂੰ ਆਪਣਾ ਮੁੱਖ ਕੇਂਦਰ ਬਣਾਇਆ?","options":["ਖਡੂਰ ਸਾਹਿਬ","ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ","ਕੀਰਤਪੁਰ ਸਾਹਿਬ","ਤਰਨ ਤਾਰਨ ਸਾਹਿਬ"],"explanation":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਜੋਤੀ ਜੋਤ ਸਮਾਉਣ ਪਿੱਛੋਂ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਖਡੂਰ ਸਾਹਿਬ ਆ ਗਏ। ਇੱਥੇ ਹੀ ਉਹ ਸੰਗਤਾਂ ਨੂੰ ਉਪਦੇਸ਼ ਦਿੰਦੇ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-291","gurus","Medium",2,
    {"stem":"Which pair names the sons of Guru Angad?","options":["Mohan and Mohri","Sri Chand and Lakhmi Das","Dasu and Datu","Prithi Chand and Mahadev"],"explanation":"Dasu and Datu were the sons of Guru Angad and Mata Khivi. Mohan and Mohri were the sons of Guru Amar Das."},
    {"stem":"गुरु अंगद देव जी के दोनों पुत्र कौन थे?","options":["मोहन और मोहरी","श्री चंद और लखमी दास","दासू और दातू","पृथी चंद और महादेव"],"explanation":"दासू और दातू गुरु अंगद देव जी और माता खीवी जी के पुत्र थे। मोहन और मोहरी गुरु अमर दास जी के पुत्र थे।"},
    {"stem":"ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦੇ ਦੋਵੇਂ ਪੁੱਤਰ ਕੌਣ ਸਨ?","options":["ਮੋਹਨ ਤੇ ਮੋਹਰੀ","ਸ੍ਰੀ ਚੰਦ ਤੇ ਲਖਮੀ ਦਾਸ","ਦਾਸੂ ਤੇ ਦਾਤੂ","ਪ੍ਰਿਥੀ ਚੰਦ ਤੇ ਮਹਾਦੇਵ"],"explanation":"ਦਾਸੂ ਤੇ ਦਾਤੂ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਅਤੇ ਮਾਤਾ ਖੀਵੀ ਜੀ ਦੇ ਪੁੱਤਰ ਸਨ। ਮੋਹਨ ਤੇ ਮੋਹਰੀ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦੇ ਪੁੱਤਰ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-292","gurus","Medium",2,
    {"stem":"According to Sikh tradition, from which river did Guru Amar Das fetch water for Guru Angad’s bath?","options":["Ravi","Sutlej","Beas","Chenab"],"explanation":"During his years of service at Khadur Sahib, Guru Amar Das would bring water from the Beas before dawn."},
    {"stem":"सिख परंपरा के अनुसार गुरु अमर दास जी किस नदी से गुरु अंगद देव जी के स्नान के लिए जल लाते थे?","options":["रावी","सतलुज","ब्यास","चिनाब"],"explanation":"खडूर साहिब में सेवा के दौरान गुरु अमर दास जी तड़के ब्यास नदी से जल लाते थे।"},
    {"stem":"ਸਿੱਖ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦੇ ਇਸ਼ਨਾਨ ਲਈ ਕਿਹੜੇ ਦਰਿਆ ਤੋਂ ਜਲ ਲਿਆਉਂਦੇ ਸਨ?","options":["ਰਾਵੀ","ਸਤਲੁਜ","ਬਿਆਸ","ਚਨਾਬ"],"explanation":"ਖਡੂਰ ਸਾਹਿਬ ਵਿਖੇ ਸੇਵਾ ਕਰਦਿਆਂ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਤੜਕੇ ਬਿਆਸ ਦਰਿਆ ਤੋਂ ਜਲ ਲਿਆਉਂਦੇ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-293","gurus","Medium",0,
    {"stem":"Besides opposing sati, which reform did Guru Amar Das advocate for widows?","options":["Remarriage","Compulsory seclusion","Withdrawal from family life","Renunciation of property"],"explanation":"Guru Amar Das opposed the practice of sati and supported a widow’s right to marry again."},
    {"stem":"सती प्रथा का विरोध करने के साथ ही गुरु अमर दास जी ने विधवाओं के लिए किस बात का समर्थन किया?","options":["पुनर्विवाह","अनिवार्य पर्दा","परिवार से अलग रहना","संपत्ति का त्याग"],"explanation":"गुरु अमर दास जी ने सती प्रथा का विरोध किया और विधवाओं के दोबारा विवाह करने का समर्थन किया।"},
    {"stem":"ਸਤੀ ਪ੍ਰਥਾ ਦਾ ਵਿਰੋਧ ਕਰਨ ਦੇ ਨਾਲ ਹੀ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੇ ਵਿਧਵਾ ਔਰਤਾਂ ਲਈ ਕਿਸ ਗੱਲ ਦੀ ਹਮਾਇਤ ਕੀਤੀ?","options":["ਦੁਬਾਰਾ ਵਿਆਹ ਕਰਾਉਣ ਦੀ","ਲਾਜ਼ਮੀ ਪਰਦਾ ਕਰਨ ਦੀ","ਪਰਿਵਾਰ ਤੋਂ ਵੱਖ ਰਹਿਣ ਦੀ","ਜਾਇਦਾਦ ਛੱਡਣ ਦੀ"],"explanation":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੇ ਸਤੀ ਪ੍ਰਥਾ ਦਾ ਵਿਰੋਧ ਕੀਤਾ ਅਤੇ ਵਿਧਵਾ ਔਰਤਾਂ ਦੇ ਮੁੜ ਵਿਆਹ ਦੀ ਹਮਾਇਤ ਕੀਤੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-294","gurus","Medium",3,
    {"stem":"In which village did Guru Ram Das live with his maternal grandmother as a child?","options":["Matte Di Sarai","Wadala","Chabba","Basarke"],"explanation":"His grandmother took him from Lahore to her village, Basarke, where he earned a living selling boiled gram."},
    {"stem":"बचपन में गुरु राम दास जी अपनी नानी के साथ किस गाँव में रहे थे?","options":["मत्ते दी सराय","वडाला","चब्बा","बासरके"],"explanation":"उनकी नानी उन्हें लाहौर से अपने गाँव बासरके ले गईं। वहाँ वे उबले चने बेचकर गुज़ारा करते थे।"},
    {"stem":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਬਚਪਨ ਵਿੱਚ ਆਪਣੀ ਨਾਨੀ ਨਾਲ ਕਿਹੜੇ ਪਿੰਡ ਵਿੱਚ ਰਹੇ ਸਨ?","options":["ਮੱਤੇ ਦੀ ਸਰਾਂ","ਵਡਾਲਾ","ਚੱਬਾ","ਬਾਸਰਕੇ"],"explanation":"ਨਾਨੀ ਜੀ ਉਨ੍ਹਾਂ ਨੂੰ ਲਾਹੌਰ ਤੋਂ ਆਪਣੇ ਪਿੰਡ ਬਾਸਰਕੇ ਲੈ ਆਏ ਸਨ। ਉੱਥੇ ਉਹ ਉੱਬਲੇ ਛੋਲੇ ਵੇਚ ਕੇ ਗੁਜ਼ਾਰਾ ਕਰਦੇ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-295","gurus","Medium",1,
    {"stem":"Which settlement did Guru Ram Das develop by inviting merchants and artisans to settle there?","options":["Chakk Nanaki","Ramdaspur","Kiratpur","Sri Hargobindpur"],"explanation":"The arrival of traders and craftspeople helped Ramdaspur, now Amritsar, grow into a centre of trade."},
    {"stem":"गुरु राम दास जी ने व्यापारियों और कारीगरों को बसने का न्योता देकर किस नगर का विकास किया?","options":["चक्क नानकी","रामदासपुर","कीरतपुर","श्री हरगोबिंदपुर"],"explanation":"व्यापारियों और कारीगरों के आने से रामदासपुर व्यापार का केंद्र बन गया। आज इस नगर का नाम अमृतसर है।"},
    {"stem":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਨੇ ਵਪਾਰੀਆਂ ਤੇ ਕਾਰੀਗਰਾਂ ਨੂੰ ਵੱਸਣ ਦਾ ਸੱਦਾ ਦੇ ਕੇ ਕਿਹੜੇ ਨਗਰ ਦਾ ਵਿਕਾਸ ਕੀਤਾ?","options":["ਚੱਕ ਨਾਨਕੀ","ਰਾਮਦਾਸਪੁਰ","ਕੀਰਤਪੁਰ","ਸ੍ਰੀ ਹਰਗੋਬਿੰਦਪੁਰ"],"explanation":"ਵਪਾਰੀਆਂ ਤੇ ਕਾਰੀਗਰਾਂ ਦੇ ਆਉਣ ਨਾਲ ਰਾਮਦਾਸਪੁਰ ਵਪਾਰ ਦਾ ਕੇਂਦਰ ਬਣ ਗਿਆ। ਅੱਜ ਇਸ ਸ਼ਹਿਰ ਦਾ ਨਾਂ ਅੰਮ੍ਰਿਤਸਰ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-arjan-sahib/
  G("PGK-001-GAP-296","gurus","Medium",0,
    {"stem":"Where near Amritsar did Guru Arjan have a large well dug for irrigation?","options":["Chheharta","Verka","Attari","Raja Sansi"],"explanation":"Guru Arjan had the well dug at Chheharta to supply water to nearby fields."},
    {"stem":"गुरु अर्जन देव जी ने अमृतसर के पास किस स्थान पर सिंचाई के लिए एक बड़ा कुआँ खुदवाया था?","options":["छेहरटा","वेरका","अटारी","राजा सांसी"],"explanation":"गुरु अर्जन देव जी ने आसपास के खेतों की सिंचाई के लिए छेहरटा में यह कुआँ खुदवाया था।"},
    {"stem":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਅੰਮ੍ਰਿਤਸਰ ਨੇੜੇ ਕਿਹੜੀ ਥਾਂ ਸਿੰਚਾਈ ਲਈ ਵੱਡਾ ਖੂਹ ਲਗਵਾਇਆ ਸੀ?","options":["ਛੇਹਰਟਾ","ਵੇਰਕਾ","ਅਟਾਰੀ","ਰਾਜਾ ਸਾਂਸੀ"],"explanation":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਖੇਤਾਂ ਨੂੰ ਪਾਣੀ ਦੇਣ ਲਈ ਛੇਹਰਟਾ ਵਿਖੇ ਇਹ ਖੂਹ ਲਗਵਾਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-arjan-sahib/
  G("PGK-001-GAP-297","gurus","Medium",3,
    {"stem":"On the bank of which river did Guru Arjan establish the settlement now known as Sri Hargobindpur?","options":["Sutlej","Ravi","Chenab","Beas"],"explanation":"Sri Hargobindpur stands on the Beas. Guru Arjan established the settlement there."},
    {"stem":"गुरु अर्जन देव जी ने आज के श्री हरगोबिंदपुर नगर को किस नदी के किनारे बसाया था?","options":["सतलुज","रावी","चिनाब","ब्यास"],"explanation":"श्री हरगोबिंदपुर ब्यास नदी के किनारे है। यहाँ गुरु अर्जन देव जी ने बस्ती बसाई थी।"},
    {"stem":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਅੱਜ ਦਾ ਸ੍ਰੀ ਹਰਗੋਬਿੰਦਪੁਰ ਕਿਹੜੇ ਦਰਿਆ ਦੇ ਕੰਢੇ ਵਸਾਇਆ ਸੀ?","options":["ਸਤਲੁਜ","ਰਾਵੀ","ਚਨਾਬ","ਬਿਆਸ"],"explanation":"ਸ੍ਰੀ ਹਰਗੋਬਿੰਦਪੁਰ ਬਿਆਸ ਦਰਿਆ ਦੇ ਕੰਢੇ ਹੈ। ਇੱਥੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਵਸੋਂ ਸ਼ੁਰੂ ਕੀਤੀ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-298","gurus","Medium",1,
    {"stem":"Which fort did Guru Hargobind build on the outskirts of Amritsar?","options":["Anandgarh","Lohgarh","Kesgarh","Fatehgarh"],"explanation":"Guru Hargobind strengthened Amritsar’s defences by building a city wall and the fort of Lohgarh."},
    {"stem":"गुरु हरगोबिंद साहिब जी ने अमृतसर के बाहरी हिस्से में कौन-सा किला बनवाया था?","options":["आनंदगढ़","लोहगढ़","केसगढ़","फतेहगढ़"],"explanation":"अमृतसर की सुरक्षा के लिए गुरु हरगोबिंद साहिब जी ने शहर के चारों ओर दीवार और लोहगढ़ का किला बनवाया।"},
    {"stem":"ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੇ ਅੰਮ੍ਰਿਤਸਰ ਸ਼ਹਿਰ ਦੇ ਬਾਹਰਵਾਰ ਕਿਹੜਾ ਕਿਲ੍ਹਾ ਬਣਵਾਇਆ ਸੀ?","options":["ਅਨੰਦਗੜ੍ਹ","ਲੋਹਗੜ੍ਹ","ਕੇਸਗੜ੍ਹ","ਫ਼ਤਹਿਗੜ੍ਹ"],"explanation":"ਅੰਮ੍ਰਿਤਸਰ ਦੀ ਰਾਖੀ ਲਈ ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੇ ਸ਼ਹਿਰ ਦੁਆਲੇ ਕੰਧ ਅਤੇ ਲੋਹਗੜ੍ਹ ਦਾ ਕਿਲ੍ਹਾ ਬਣਵਾਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-299","gurus","Medium",2,
    {"stem":"Where did Guru Hargobind spend the last decade of his life?","options":["Amritsar","Kartarpur in Jalandhar","Kiratpur Sahib","Goindwal Sahib"],"explanation":"Guru Hargobind settled at Kiratpur Sahib in 1635 and remained there until his passing in 1644."},
    {"stem":"गुरु हरगोबिंद साहिब जी ने अपने जीवन का अंतिम दशक कहाँ बिताया?","options":["अमृतसर","करतारपुर (जालंधर)","कीरतपुर साहिब","गोइंदवाल साहिब"],"explanation":"गुरु जी 1635 में कीरतपुर साहिब आकर बस गए। 1644 में वे यहीं ज्योति जोत समाए।"},
    {"stem":"ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੇ ਆਪਣੇ ਜੀਵਨ ਦਾ ਆਖ਼ਰੀ ਦਹਾਕਾ ਕਿੱਥੇ ਬਿਤਾਇਆ?","options":["ਅੰਮ੍ਰਿਤਸਰ","ਕਰਤਾਰਪੁਰ (ਜਲੰਧਰ)","ਕੀਰਤਪੁਰ ਸਾਹਿਬ","ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ"],"explanation":"ਗੁਰੂ ਜੀ 1635 ਵਿੱਚ ਕੀਰਤਪੁਰ ਸਾਹਿਬ ਆ ਕੇ ਵੱਸ ਗਏ। 1644 ਵਿੱਚ ਉਹ ਇੱਥੇ ਹੀ ਜੋਤੀ ਜੋਤ ਸਮਾਏ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-300","gurus","Medium",0,
    {"stem":"Which Sikh Guru was the paternal grandfather of Guru Har Rai?","options":["Guru Hargobind","Guru Arjan","Guru Ram Das","Guru Tegh Bahadur"],"explanation":"Guru Har Rai’s father, Baba Gurditta, was a son of Guru Hargobind."},
    {"stem":"गुरु हरि राय जी के दादा कौन थे?","options":["गुरु हरगोबिंद साहिब जी","गुरु अर्जन देव जी","गुरु राम दास जी","गुरु तेग बहादुर जी"],"explanation":"गुरु हरि राय जी के पिता बाबा गुरदित्ता जी गुरु हरगोबिंद साहिब जी के पुत्र थे।"},
    {"stem":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਦੇ ਦਾਦਾ ਜੀ ਕੌਣ ਸਨ?","options":["ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ","ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ","ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ","ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ"],"explanation":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਦੇ ਪਿਤਾ ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਜੀ ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੇ ਪੁੱਤਰ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-301","gurus","Medium",3,
    {"stem":"According to the SGPC account, what did Shah Jahan offer Guru Har Rai after Dara Shikoh recovered?","options":["A royal title","A command in the army","A seat at court","A jagir"],"explanation":"Shah Jahan offered a jagir in gratitude for the medicines sent for Dara Shikoh. Guru Har Rai declined it."},
    {"stem":"शिरोमणि गुरुद्वारा प्रबंधक कमेटी के अनुसार दारा शिकोह के स्वस्थ होने पर शाहजहाँ ने गुरु हरि राय जी को क्या देने की पेशकश की?","options":["शाही उपाधि","सेना की कमान","दरबार में पद","जागीर"],"explanation":"दारा शिकोह के लिए दवाएँ भेजने पर शाहजहाँ ने आभार जताते हुए जागीर देने की पेशकश की। गुरु जी ने इसे स्वीकार नहीं किया।"},
    {"stem":"ਸ਼੍ਰੋਮਣੀ ਗੁਰਦੁਆਰਾ ਪ੍ਰਬੰਧਕ ਕਮੇਟੀ ਅਨੁਸਾਰ ਦਾਰਾ ਸ਼ਿਕੋਹ ਦੇ ਠੀਕ ਹੋਣ ’ਤੇ ਸ਼ਾਹ ਜਹਾਨ ਨੇ ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੂੰ ਕੀ ਦੇਣ ਦੀ ਪੇਸ਼ਕਸ਼ ਕੀਤੀ?","options":["ਸ਼ਾਹੀ ਖ਼ਿਤਾਬ","ਫ਼ੌਜ ਦੀ ਕਮਾਨ","ਦਰਬਾਰ ਵਿੱਚ ਅਹੁਦਾ","ਜਾਗੀਰ"],"explanation":"ਦਾਰਾ ਸ਼ਿਕੋਹ ਲਈ ਦਵਾਈਆਂ ਭੇਜਣ ਬਦਲੇ ਸ਼ਾਹ ਜਹਾਨ ਨੇ ਧੰਨਵਾਦ ਵਜੋਂ ਜਾਗੀਰ ਦੇਣ ਦੀ ਪੇਸ਼ਕਸ਼ ਕੀਤੀ। ਗੁਰੂ ਜੀ ਨੇ ਇਹ ਪੇਸ਼ਕਸ਼ ਪ੍ਰਵਾਨ ਨਾ ਕੀਤੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-302","gurus","Medium",2,
    {"stem":"By what name did many Muslims in Delhi affectionately call Guru Har Krishan?","options":["Pir-e-Hind","Hind di Chadar","Bala Pir","Sachcha Padshah"],"explanation":"Moved by his care for the sick, many in Delhi called the young Guru Bala Pir."},
    {"stem":"दिल्ली में अनेक मुसलमान गुरु हरिकृष्ण जी को स्नेह से क्या कहते थे?","options":["पीर-ए-हिंद","हिंद दी चादर","बाला पीर","सच्चा पातशाह"],"explanation":"बीमारों की सेवा से प्रभावित होकर दिल्ली के अनेक मुसलमान बाल गुरु को ‘बाला पीर’ कहने लगे।"},
    {"stem":"ਦਿੱਲੀ ਦੇ ਕਈ ਮੁਸਲਮਾਨ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਨੂੰ ਪਿਆਰ ਨਾਲ ਕੀ ਕਹਿੰਦੇ ਸਨ?","options":["ਪੀਰ-ਏ-ਹਿੰਦ","ਹਿੰਦ ਦੀ ਚਾਦਰ","ਬਾਲਾ ਪੀਰ","ਸੱਚਾ ਪਾਤਸ਼ਾਹ"],"explanation":"ਬਿਮਾਰਾਂ ਦੀ ਸੇਵਾ ਤੋਂ ਪ੍ਰਭਾਵਿਤ ਹੋ ਕੇ ਦਿੱਲੀ ਦੇ ਕਈ ਮੁਸਲਮਾਨ ਛੋਟੀ ਉਮਰ ਦੇ ਗੁਰੂ ਜੀ ਨੂੰ ‘ਬਾਲਾ ਪੀਰ’ ਕਹਿਣ ਲੱਗੇ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-303","gurus","Medium",1,
    {"stem":"Which period corresponds to the Guruship of Guru Har Krishan?","options":["1644–1661","1661–1664","1664–1675","1675–1708"],"explanation":"Guru Har Krishan succeeded Guru Har Rai in 1661. Guru Tegh Bahadur succeeded him in 1664."},
    {"stem":"गुरु हरिकृष्ण जी किस अवधि में गुरु गद्दी पर रहे?","options":["1644–1661","1661–1664","1664–1675","1675–1708"],"explanation":"गुरु हरि राय जी के बाद 1661 में गुरु हरिकृष्ण जी को गुरु गद्दी मिली। उनके बाद 1664 में गुरु तेग बहादुर जी गुरु बने।"},
    {"stem":"ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਕਿਹੜੇ ਸਮੇਂ ਦੌਰਾਨ ਗੁਰਗੱਦੀ ’ਤੇ ਰਹੇ?","options":["1644–1661","1661–1664","1664–1675","1675–1708"],"explanation":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਤੋਂ ਬਾਅਦ 1661 ਵਿੱਚ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਮਿਲੀ। ਉਨ੍ਹਾਂ ਤੋਂ ਬਾਅਦ 1664 ਵਿੱਚ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਮਿਲੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-304","gurus","Medium",3,
    {"stem":"Which Rajput commander asked Guru Tegh Bahadur to accompany him on the Assam expedition?","options":["Raja Man Singh","Mirza Raja Jai Singh","Raja Jaswant Singh","Raja Ram Singh"],"explanation":"Raja Ram Singh of Amber, son of Mirza Raja Jai Singh, sought the Guru’s company on the expedition."},
    {"stem":"असम अभियान में किस राजपूत सेनापति ने गुरु तेग बहादुर जी से अपने साथ चलने का अनुरोध किया था?","options":["राजा मान सिंह","मिर्ज़ा राजा जय सिंह","राजा जसवंत सिंह","राजा राम सिंह"],"explanation":"आमेर के राजा राम सिंह ने गुरु जी से साथ चलने का अनुरोध किया था। वे मिर्ज़ा राजा जय सिंह के पुत्र थे।"},
    {"stem":"ਅਸਾਮ ਦੀ ਮੁਹਿੰਮ ਵੇਲੇ ਕਿਹੜੇ ਰਾਜਪੂਤ ਸੈਨਾਪਤੀ ਨੇ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੂੰ ਆਪਣੇ ਨਾਲ ਚੱਲਣ ਦੀ ਬੇਨਤੀ ਕੀਤੀ ਸੀ?","options":["ਰਾਜਾ ਮਾਨ ਸਿੰਘ","ਮਿਰਜ਼ਾ ਰਾਜਾ ਜੈ ਸਿੰਘ","ਰਾਜਾ ਜਸਵੰਤ ਸਿੰਘ","ਰਾਜਾ ਰਾਮ ਸਿੰਘ"],"explanation":"ਆਮੇਰ ਦੇ ਰਾਜਾ ਰਾਮ ਸਿੰਘ ਨੇ ਗੁਰੂ ਜੀ ਨੂੰ ਨਾਲ ਚੱਲਣ ਦੀ ਬੇਨਤੀ ਕੀਤੀ ਸੀ। ਉਹ ਮਿਰਜ਼ਾ ਰਾਜਾ ਜੈ ਸਿੰਘ ਦੇ ਪੁੱਤਰ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-305","gurus","Medium",0,
    {"stem":"According to Sikh tradition, how many gold coins had Makhan Shah Lubana vowed to offer the Guru?","options":["500","100","250","1000"],"explanation":"At Bakala, Makhan Shah offered two coins. Guru Tegh Bahadur reminded him of his vow to offer 500."},
    {"stem":"सिख परंपरा के अनुसार मक्खन शाह लुबाणा ने गुरु जी को कितनी सोने की मोहरें भेंट करने की मन्नत मानी थी?","options":["500","100","250","1000"],"explanation":"बकाला में मक्खन शाह ने दो मोहरें भेंट कीं। गुरु तेग बहादुर जी ने उन्हें 500 मोहरों की मन्नत याद दिलाई।"},
    {"stem":"ਸਿੱਖ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਮੱਖਣ ਸ਼ਾਹ ਲੁਬਾਣਾ ਨੇ ਗੁਰੂ ਜੀ ਨੂੰ ਸੋਨੇ ਦੀਆਂ ਕਿੰਨੀਆਂ ਮੋਹਰਾਂ ਭੇਟ ਕਰਨ ਦੀ ਸੁੱਖਣਾ ਸੁੱਖੀ ਸੀ?","options":["500","100","250","1000"],"explanation":"ਬਕਾਲੇ ਵਿੱਚ ਮੱਖਣ ਸ਼ਾਹ ਨੇ ਦੋ ਮੋਹਰਾਂ ਭੇਟ ਕੀਤੀਆਂ। ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੇ ਉਸ ਨੂੰ 500 ਮੋਹਰਾਂ ਦੀ ਸੁੱਖਣਾ ਚੇਤੇ ਕਰਵਾਈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-306","gurus","Medium",2,
    {"stem":"In which battle did Guru Gobind Singh face the Mughal commander Alif Khan in 1691?","options":["Bhangani","Chamkaur","Nadaun","Khidrana"],"explanation":"The battle against Alif Khan took place at Nadaun on the bank of the Beas."},
    {"stem":"1691 में किस युद्ध में गुरु गोबिंद सिंह जी का सामना मुग़ल सेनापति अलिफ़ ख़ान से हुआ था?","options":["भंगाणी","चमकौर","नादौन","खिदराणा"],"explanation":"अलिफ़ ख़ान के विरुद्ध यह युद्ध ब्यास नदी के किनारे नादौन में हुआ था।"},
    {"stem":"1691 ਵਿੱਚ ਕਿਹੜੀ ਲੜਾਈ ਦੌਰਾਨ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦਾ ਸਾਹਮਣਾ ਮੁਗ਼ਲ ਸੈਨਾਪਤੀ ਅਲਿਫ਼ ਖ਼ਾਨ ਨਾਲ ਹੋਇਆ ਸੀ?","options":["ਭੰਗਾਣੀ","ਚਮਕੌਰ","ਨਦੌਣ","ਖਿਦਰਾਣਾ"],"explanation":"ਅਲਿਫ਼ ਖ਼ਾਨ ਵਿਰੁੱਧ ਇਹ ਲੜਾਈ ਬਿਆਸ ਦਰਿਆ ਦੇ ਕੰਢੇ ਨਦੌਣ ਵਿਖੇ ਹੋਈ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-307","gurus","Medium",1,
    {"stem":"Where did Guru Gobind Singh meet Bahadur Shah after the Battle of Jajau in 1707?","options":["Delhi","Agra","Ajmer","Lahore"],"explanation":"After his victory at Jajau, Bahadur Shah invited Guru Gobind Singh to Agra. They met there in July 1707."},
    {"stem":"1707 में जाजऊ के युद्ध के बाद गुरु गोबिंद सिंह जी की मुलाकात बहादुर शाह से कहाँ हुई थी?","options":["दिल्ली","आगरा","अजमेर","लाहौर"],"explanation":"जाजऊ में जीत के बाद बहादुर शाह ने गुरु जी को आगरा बुलाया। दोनों की मुलाकात जुलाई 1707 में वहीं हुई।"},
    {"stem":"1707 ਵਿੱਚ ਜਾਜਊ ਦੀ ਲੜਾਈ ਤੋਂ ਬਾਅਦ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੀ ਮੁਲਾਕਾਤ ਬਹਾਦਰ ਸ਼ਾਹ ਨਾਲ ਕਿੱਥੇ ਹੋਈ ਸੀ?","options":["ਦਿੱਲੀ","ਆਗਰਾ","ਅਜਮੇਰ","ਲਾਹੌਰ"],"explanation":"ਜਾਜਊ ਦੀ ਜਿੱਤ ਤੋਂ ਬਾਅਦ ਬਹਾਦਰ ਸ਼ਾਹ ਨੇ ਗੁਰੂ ਜੀ ਨੂੰ ਆਗਰੇ ਸੱਦਿਆ। ਦੋਵਾਂ ਦੀ ਮੁਲਾਕਾਤ ਜੁਲਾਈ 1707 ਵਿੱਚ ਉੱਥੇ ਹੀ ਹੋਈ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/gurudwara-sri-sangraana-sahib-amritsar/
  G("PGK-001-GAP-308","gurus","Medium",0,
    {"stem":"Who led the Mughal force against Guru Hargobind at Amritsar?","options":["Mukhlis Khan","Painda Khan","Alif Khan","Wazir Khan"],"explanation":"Mukhlis Khan fell in combat against the Guru at Amritsar."},
    {"stem":"अमृतसर की लड़ाई में गुरु हरगोबिंद साहिब जी के विरुद्ध मुग़ल सेना की कमान किसने संभाली?","options":["मुखलिस ख़ान","पैंदा ख़ान","अलिफ़ ख़ान","वज़ीर ख़ान"],"explanation":"मुखलिस ख़ान अमृतसर में गुरु जी से लड़ते हुए मारा गया।"},
    {"stem":"ਅੰਮ੍ਰਿਤਸਰ ਦੀ ਲੜਾਈ ਵਿੱਚ ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਵਿਰੁੱਧ ਮੁਗ਼ਲ ਫ਼ੌਜ ਦੀ ਕਮਾਨ ਕਿਸ ਨੇ ਸੰਭਾਲੀ?","options":["ਮੁਖਲਿਸ ਖ਼ਾਨ","ਪੈਂਦੇ ਖ਼ਾਨ","ਅਲਿਫ਼ ਖ਼ਾਨ","ਵਜ਼ੀਰ ਖ਼ਾਨ"],"explanation":"ਮੁਖਲਿਸ ਖ਼ਾਨ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਗੁਰੂ ਜੀ ਨਾਲ ਲੜਦਿਆਂ ਮਾਰਿਆ ਗਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-309","gurus","Medium",2,
    {"stem":"In which battle against Painda Khan did the young Tegh Bahadur distinguish himself?","options":["Amritsar","Nadaun","Kartarpur","Bhangani"],"explanation":"Sikh tradition recalls his swordsmanship at Kartarpur."},
    {"stem":"पैंदा ख़ान के विरुद्ध किस लड़ाई में युवा तेग बहादुर जी ने अपनी वीरता दिखाई?","options":["अमृतसर","नादौन","करतारपुर","भंगाणी"],"explanation":"सिख परंपरा में करतारपुर की लड़ाई में उनकी तलवारबाज़ी का ज़िक्र मिलता है।"},
    {"stem":"ਪੈਂਦੇ ਖ਼ਾਨ ਵਿਰੁੱਧ ਕਿਹੜੀ ਲੜਾਈ ਵਿੱਚ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੇ ਛੋਟੀ ਉਮਰੇ ਬਹਾਦਰੀ ਦਿਖਾਈ?","options":["ਅੰਮ੍ਰਿਤਸਰ","ਨਦੌਣ","ਕਰਤਾਰਪੁਰ","ਭੰਗਾਣੀ"],"explanation":"ਸਿੱਖ ਪਰੰਪਰਾ ਵਿੱਚ ਕਰਤਾਰਪੁਰ ਦੀ ਲੜਾਈ ਵੇਲੇ ਉਨ੍ਹਾਂ ਦੀ ਤਲਵਾਰਬਾਜ਼ੀ ਦਾ ਜ਼ਿਕਰ ਮਿਲਦਾ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-310","gurus","Medium",3,
    {"stem":"In which year was the Battle of Bhangani fought?","options":["1691","1699","1707","1688"],"explanation":"Guru Gobind Singh fought the hill chiefs near Paonta in 1688."},
    {"stem":"भंगाणी की लड़ाई किस वर्ष हुई थी?","options":["1691","1699","1707","1688"],"explanation":"गुरु गोबिंद सिंह जी ने 1688 में पांवटा के पास पहाड़ी राजाओं से लड़ाई लड़ी।"},
    {"stem":"ਭੰਗਾਣੀ ਦੀ ਲੜਾਈ ਕਿਹੜੇ ਸਾਲ ਹੋਈ ਸੀ?","options":["1691","1699","1707","1688"],"explanation":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ 1688 ਵਿੱਚ ਪਾਉਂਟਾ ਨੇੜੇ ਪਹਾੜੀ ਰਾਜਿਆਂ ਨਾਲ ਲੜਾਈ ਲੜੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-311","gurus","Medium",3,
    {"stem":"On which river was the Battle of Nadaun fought?","options":["Yamuna","Sutlej","Ravi","Beas"],"explanation":"In 1691 the two armies met on the left bank of the Beas."},
    {"stem":"नादौन की लड़ाई किस नदी के किनारे हुई थी?","options":["यमुना","सतलुज","रावी","ब्यास"],"explanation":"1691 में दोनों सेनाएँ ब्यास के बाएँ किनारे पर आमने-सामने आईं।"},
    {"stem":"ਨਦੌਣ ਦੀ ਲੜਾਈ ਕਿਹੜੇ ਦਰਿਆ ਦੇ ਕੰਢੇ ਹੋਈ ਸੀ?","options":["ਯਮੁਨਾ","ਸਤਲੁਜ","ਰਾਵੀ","ਬਿਆਸ"],"explanation":"1691 ਵਿੱਚ ਦੋਵੇਂ ਫ਼ੌਜਾਂ ਬਿਆਸ ਦੇ ਖੱਬੇ ਕੰਢੇ ਆਹਮੋ-ਸਾਹਮਣੇ ਹੋਈਆਂ।"}),
  // https://www.thesikhencyclopedia.com/sikh-martyrs/bachittar-singh-bhai/
  G("PGK-001-GAP-312","gurus","Medium",2,
    {"stem":"At Anandpur, which fort’s gate did the besiegers try to break with an elephant?","options":["Fatehgarh","Anandgarh","Lohgarh","Kesgarh"],"explanation":"Bhai Bachittar Singh stopped the elephant at Lohgarh."},
    {"stem":"आनंदपुर की घेराबंदी के दौरान हमलावरों ने हाथी से किस किले का फाटक तोड़ने की कोशिश की?","options":["फतेहगढ़","आनंदगढ़","लोहगढ़","केसगढ़"],"explanation":"भाई बचित्तर सिंह जी ने लोहगढ़ के फाटक पर हाथी को रोका।"},
    {"stem":"ਅਨੰਦਪੁਰ ਦੀ ਘੇਰਾਬੰਦੀ ਵੇਲੇ ਹਮਲਾਵਰਾਂ ਨੇ ਹਾਥੀ ਨਾਲ ਕਿਹੜੇ ਕਿਲ੍ਹੇ ਦਾ ਬੂਹਾ ਤੋੜਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕੀਤੀ?","options":["ਫ਼ਤਹਿਗੜ੍ਹ","ਅਨੰਦਗੜ੍ਹ","ਲੋਹਗੜ੍ਹ","ਕੇਸਗੜ੍ਹ"],"explanation":"ਭਾਈ ਬਚਿੱਤਰ ਸਿੰਘ ਜੀ ਨੇ ਲੋਹਗੜ੍ਹ ਦੇ ਬੂਹੇ ’ਤੇ ਹਾਥੀ ਨੂੰ ਰੋਕਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-313","gurus","Hard",0,
    {"stem":"Which sequence places the battles of Guru Gobind Singh in chronological order?","options":["Bhangani → Nadaun → Chamkaur","Nadaun → Bhangani → Chamkaur","Bhangani → Chamkaur → Nadaun","Chamkaur → Nadaun → Bhangani"],"explanation":"Bhangani was fought in 1688 and Nadaun in 1691. Chamkaur followed the evacuation of Anandpur."},
    {"stem":"गुरु गोबिंद सिंह जी की लड़ाइयों का सही कालक्रम कौन-सा है?","options":["भंगाणी → नादौन → चमकौर","नादौन → भंगाणी → चमकौर","भंगाणी → चमकौर → नादौन","चमकौर → नादौन → भंगाणी"],"explanation":"भंगाणी की लड़ाई 1688 में और नादौन की 1691 में हुई। चमकौर की लड़ाई आनंदपुर छोड़ने के बाद हुई।"},
    {"stem":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੀਆਂ ਲੜਾਈਆਂ ਦਾ ਸਹੀ ਸਮਾਂ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?","options":["ਭੰਗਾਣੀ → ਨਦੌਣ → ਚਮਕੌਰ","ਨਦੌਣ → ਭੰਗਾਣੀ → ਚਮਕੌਰ","ਭੰਗਾਣੀ → ਚਮਕੌਰ → ਨਦੌਣ","ਚਮਕੌਰ → ਨਦੌਣ → ਭੰਗਾਣੀ"],"explanation":"ਭੰਗਾਣੀ ਦੀ ਲੜਾਈ 1688 ਵਿੱਚ ਤੇ ਨਦੌਣ ਦੀ 1691 ਵਿੱਚ ਹੋਈ। ਚਮਕੌਰ ਦੀ ਲੜਾਈ ਅਨੰਦਪੁਰ ਛੱਡਣ ਮਗਰੋਂ ਹੋਈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-314","gurus","Medium",2,
    {"stem":"At which battlefield did Guru Gobind Singh take up a position beside a water tank known as a dhab?","options":["Chamkaur","Bhangani","Khidrana","Nadaun"],"explanation":"The fighting took place beside the dhab at Khidrana, now Muktsar."},
    {"stem":"किस युद्ध में गुरु गोबिंद सिंह जी ने ढाब नामक जलाशय के पास मोर्चा संभाला?","options":["चमकौर","भंगाणी","खिदराणा","नादौन"],"explanation":"लड़ाई खिदराणा की ढाब के पास हुई। आज यह स्थान मुक्तसर कहलाता है।"},
    {"stem":"ਕਿਹੜੀ ਲੜਾਈ ਵੇਲੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਢਾਬ ਕੋਲ ਮੋਰਚਾ ਲਾਇਆ?","options":["ਚਮਕੌਰ","ਭੰਗਾਣੀ","ਖਿਦਰਾਣਾ","ਨਦੌਣ"],"explanation":"ਲੜਾਈ ਖਿਦਰਾਣੇ ਦੀ ਢਾਬ ਕੋਲ ਹੋਈ। ਅੱਜ ਇਸ ਥਾਂ ਨੂੰ ਮੁਕਤਸਰ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/fateh-singh/
  G("PGK-001-GAP-315","banda","Medium",1,
    {"stem":"Whom did Banda Singh Bahadur appoint to administer Samana after its capture?","options":["Baj Singh","Fateh Singh","Binod Singh","Kahan Singh"],"explanation":"Fateh Singh, a commander in Banda Singh’s army, took charge of Samana in 1709."},
    {"stem":"समाना जीतने के बाद बंदा सिंह बहादुर ने वहाँ का प्रशासन किसे सौंपा?","options":["बाज सिंह","फतेह सिंह","बिनोद सिंह","काहन सिंह"],"explanation":"1709 में बंदा सिंह बहादुर के सेनापति फतेह सिंह ने समाना का प्रशासन सँभाला।"},
    {"stem":"ਸਮਾਣਾ ਜਿੱਤਣ ਮਗਰੋਂ ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਨੇ ਉੱਥੋਂ ਦਾ ਪ੍ਰਬੰਧ ਕਿਸ ਨੂੰ ਸੌਂਪਿਆ?","options":["ਬਾਜ ਸਿੰਘ","ਫ਼ਤਹਿ ਸਿੰਘ","ਬਿਨੋਦ ਸਿੰਘ","ਕਾਹਨ ਸਿੰਘ"],"explanation":"1709 ਵਿੱਚ ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਦੇ ਸੈਨਾਪਤੀ ਫ਼ਤਹਿ ਸਿੰਘ ਨੇ ਸਮਾਣੇ ਦਾ ਪ੍ਰਬੰਧ ਸੰਭਾਲਿਆ।"}),
  // https://www.thesikhencyclopedia.com/india/sadhaura/
  G("PGK-001-GAP-316","banda","Medium",3,
    {"stem":"Where did Banda Singh Bahadur campaign to avenge the execution of Pir Buddhu Shah?","options":["Samana","Gurdas Nangal","Sirhind","Sadhaura"],"explanation":"Usman Khan, the faujdar of Sadhaura, had ordered the Pir’s execution."},
    {"stem":"पीर बुद्धू शाह की हत्या का बदला लेने के लिए बंदा सिंह बहादुर ने कहाँ हमला किया?","options":["समाना","गुरदास नंगल","सरहिंद","सढौरा"],"explanation":"सढौरा के फ़ौजदार उस्मान ख़ान ने पीर साहिब की हत्या करवाई थी।"},
    {"stem":"ਪੀਰ ਬੁੱਧੂ ਸ਼ਾਹ ਦੇ ਕਤਲ ਦਾ ਬਦਲਾ ਲੈਣ ਲਈ ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਨੇ ਕਿੱਥੇ ਹਮਲਾ ਕੀਤਾ?","options":["ਸਮਾਣਾ","ਗੁਰਦਾਸ ਨੰਗਲ","ਸਰਹਿੰਦ","ਸਢੌਰਾ"],"explanation":"ਸਢੌਰੇ ਦੇ ਫ਼ੌਜਦਾਰ ਉਸਮਾਨ ਖ਼ਾਨ ਨੇ ਪੀਰ ਸਾਹਿਬ ਦਾ ਕਤਲ ਕਰਵਾਇਆ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/punjab/chappar-chiri/
  G("PGK-001-GAP-317","banda","Medium",2,
    {"stem":"On which date in 1710 was the Battle of Chappar Chiri fought?","options":["12 March","12 April","12 May","12 June"],"explanation":"The victory on 12 May 1710 opened the way to Sirhind."},
    {"stem":"1710 में चप्पड़चिड़ी की लड़ाई किस तारीख़ को हुई थी?","options":["12 मार्च","12 अप्रैल","12 मई","12 जून"],"explanation":"12 मई 1710 की जीत से सरहिंद का रास्ता खुल गया।"},
    {"stem":"1710 ਵਿੱਚ ਚੱਪੜਚਿੜੀ ਦੀ ਲੜਾਈ ਕਿਹੜੀ ਤਾਰੀਖ਼ ਨੂੰ ਹੋਈ ਸੀ?","options":["12 ਮਾਰਚ","12 ਅਪਰੈਲ","12 ਮਈ","12 ਜੂਨ"],"explanation":"12 ਮਈ 1710 ਦੀ ਜਿੱਤ ਨਾਲ ਸਰਹਿੰਦ ਦਾ ਰਾਹ ਖੁੱਲ੍ਹ ਗਿਆ।"}),
  // https://www.thesikhencyclopedia.com/architecture/mukhlisgarh-fort/
  G("PGK-001-GAP-318","banda","Medium",1,
    {"stem":"What name did Banda Singh Bahadur give Mukhlisgarh Fort?","options":["Anandgarh","Lohgarh","Fatehgarh","Kesgarh"],"explanation":"He made the fort his headquarters and named it Lohgarh."},
    {"stem":"बंदा सिंह बहादुर ने मुखलिसगढ़ किले का क्या नाम रखा?","options":["आनंदगढ़","लोहगढ़","फतेहगढ़","केसगढ़"],"explanation":"उन्होंने किले को अपना मुख्यालय बनाया और इसका नाम लोहगढ़ रखा।"},
    {"stem":"ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਨੇ ਮੁਖਲਿਸਗੜ੍ਹ ਕਿਲ੍ਹੇ ਦਾ ਕੀ ਨਾਂ ਰੱਖਿਆ?","options":["ਅਨੰਦਗੜ੍ਹ","ਲੋਹਗੜ੍ਹ","ਫ਼ਤਹਿਗੜ੍ਹ","ਕੇਸਗੜ੍ਹ"],"explanation":"ਉਨ੍ਹਾਂ ਨੇ ਕਿਲ੍ਹੇ ਨੂੰ ਆਪਣਾ ਮੁੱਖ ਅੱਡਾ ਬਣਾਇਆ ਤੇ ਇਸ ਦਾ ਨਾਂ ਲੋਹਗੜ੍ਹ ਰੱਖਿਆ।"}),
  // https://www.thesikhencyclopedia.com/muslims-rulers-and-sufi-saints/abd-us-samad-khan/
  G("PGK-001-GAP-319","banda","Medium",3,
    {"stem":"Whose fortified haveli did Banda Singh Bahadur defend at Gurdas Nangal?","options":["Todar Mal","Lakhi Shah Vanjara","Makhan Shah Lubana","Duni Chand"],"explanation":"Duni Chand’s haveli served as the Sikh stronghold during the siege of 1715."},
    {"stem":"गुरदास नंगल में बंदा सिंह बहादुर ने किसकी किलेनुमा हवेली से मोर्चा संभाला?","options":["टोडर मल","लक्खी शाह वणजारा","मक्खन शाह लुबाणा","दुनी चंद"],"explanation":"1715 की घेराबंदी में दुनी चंद की हवेली सिखों का गढ़ बनी।"},
    {"stem":"ਗੁਰਦਾਸ ਨੰਗਲ ਵਿੱਚ ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਨੇ ਕਿਸ ਦੀ ਕਿਲ੍ਹੇ ਵਰਗੀ ਹਵੇਲੀ ਤੋਂ ਮੋਰਚਾ ਸੰਭਾਲਿਆ?","options":["ਟੋਡਰ ਮੱਲ","ਲੱਖੀ ਸ਼ਾਹ ਵਣਜਾਰਾ","ਮੱਖਣ ਸ਼ਾਹ ਲੁਬਾਣਾ","ਦੁਨੀ ਚੰਦ"],"explanation":"1715 ਦੀ ਘੇਰਾਬੰਦੀ ਵੇਲੇ ਦੁਨੀ ਚੰਦ ਦੀ ਹਵੇਲੀ ਸਿੱਖਾਂ ਦਾ ਗੜ੍ਹ ਬਣੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/historical-gurdwaras-in-pakistan/chakki-sahib-gurudwara-eminabad/
  G("PGK-001-GAP-320","gurus","Medium",3,
    {"stem":"Where does Gurdwara Chakki Sahib commemorate Guru Nanak’s imprisonment by Babur’s forces?","options":["Sultanpur Lodhi","Kartarpur","Goindwal Sahib","Eminabad"],"explanation":"The Janamsakhis place this episode at Saidpur, now Eminabad."},
    {"stem":"बाबर की सेना द्वारा गुरु नानक देव जी को बंदी बनाए जाने की याद में गुरुद्वारा चक्की साहिब कहाँ है?","options":["सुल्तानपुर लोधी","करतारपुर","गोइंदवाल साहिब","एमनाबाद"],"explanation":"जनमसाखियों में यह घटना सैदपुर की है। आज इसे एमनाबाद कहते हैं।"},
    {"stem":"ਬਾਬਰ ਦੀ ਫ਼ੌਜ ਵੱਲੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੂੰ ਬੰਦੀ ਬਣਾਏ ਜਾਣ ਦੀ ਯਾਦ ਵਿੱਚ ਗੁਰਦੁਆਰਾ ਚੱਕੀ ਸਾਹਿਬ ਕਿੱਥੇ ਹੈ?","options":["ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ","ਕਰਤਾਰਪੁਰ","ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ","ਐਮਨਾਬਾਦ"],"explanation":"ਜਨਮਸਾਖੀਆਂ ਵਿੱਚ ਇਹ ਘਟਨਾ ਸੈਦਪੁਰ ਦੀ ਹੈ। ਹੁਣ ਇਸ ਨੂੰ ਐਮਨਾਬਾਦ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/gurudwara-sri-ramsar-sahib-amritsar/
  G("PGK-001-GAP-321","gurus","Medium",1,
    {"stem":"Beside which sarovar in Amritsar did Guru Arjan compile the Adi Granth?","options":["Santokhsar","Ramsar","Kaulsar","Bibeksar"],"explanation":"Bhai Gurdas served as scribe at Ramsar."},
    {"stem":"अमृतसर में किस सरोवर के किनारे गुरु अर्जन देव जी ने आदि ग्रंथ का संकलन किया?","options":["संतोखसर","रामसर","कौलसर","बिबेकसर"],"explanation":"रामसर में भाई गुरदास जी ने बाणी लिखने की सेवा की।"},
    {"stem":"ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਕਿਹੜੇ ਸਰੋਵਰ ਦੇ ਕੰਢੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਆਦਿ ਗ੍ਰੰਥ ਦੀ ਸੰਪਾਦਨਾ ਕੀਤੀ?","options":["ਸੰਤੋਖਸਰ","ਰਾਮਸਰ","ਕੌਲਸਰ","ਬਿਬੇਕਸਰ"],"explanation":"ਰਾਮਸਰ ਵਿਖੇ ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਨੇ ਬਾਣੀ ਲਿਖਣ ਦੀ ਸੇਵਾ ਕੀਤੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-322","gurus","Medium",2,
    {"stem":"In which city is Guru Ke Mahal, the birthplace of Guru Tegh Bahadur?","options":["Kartarpur","Goindwal Sahib","Amritsar","Kiratpur Sahib"],"explanation":"Guru Tegh Bahadur was born at Guru Ke Mahal in Amritsar in 1621."},
    {"stem":"गुरु तेग बहादुर जी का जन्मस्थान गुरु के महल किस शहर में है?","options":["करतारपुर","गोइंदवाल साहिब","अमृतसर","कीरतपुर साहिब"],"explanation":"गुरु जी का जन्म 1621 में अमृतसर के गुरु के महल में हुआ था।"},
    {"stem":"ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦਾ ਜਨਮ ਅਸਥਾਨ ਗੁਰੂ ਕੇ ਮਹਿਲ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਹੈ?","options":["ਕਰਤਾਰਪੁਰ","ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ","ਅੰਮ੍ਰਿਤਸਰ","ਕੀਰਤਪੁਰ ਸਾਹਿਬ"],"explanation":"ਗੁਰੂ ਜੀ ਦਾ ਜਨਮ 1621 ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਦੇ ਗੁਰੂ ਕੇ ਮਹਿਲ ਵਿਖੇ ਹੋਇਆ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/gurudwara-bala-sahib-new-delhi/
  G("PGK-001-GAP-323","gurus","Medium",3,
    {"stem":"Which Delhi gurdwara marks the cremation site of Guru Har Krishan?","options":["Bangla Sahib","Sis Ganj Sahib","Rakab Ganj Sahib","Bala Sahib"],"explanation":"Bala Sahib also commemorates the cremations of Mata Sundari and Mata Sahib Kaur."},
    {"stem":"दिल्ली का कौन-सा गुरुद्वारा गुरु हरिकृष्ण जी के अंतिम संस्कार के स्थान पर बना है?","options":["बंगला साहिब","सीस गंज साहिब","रकाब गंज साहिब","बाला साहिब"],"explanation":"बाला साहिब में माता सुंदरी जी और माता साहिब कौर जी के भी अंतिम संस्कार हुए।"},
    {"stem":"ਦਿੱਲੀ ਦਾ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦੇ ਸਸਕਾਰ ਵਾਲੀ ਥਾਂ ’ਤੇ ਬਣਿਆ ਹੈ?","options":["ਬੰਗਲਾ ਸਾਹਿਬ","ਸੀਸ ਗੰਜ ਸਾਹਿਬ","ਰਕਾਬ ਗੰਜ ਸਾਹਿਬ","ਬਾਲਾ ਸਾਹਿਬ"],"explanation":"ਬਾਲਾ ਸਾਹਿਬ ਵਿਖੇ ਮਾਤਾ ਸੁੰਦਰੀ ਜੀ ਅਤੇ ਮਾਤਾ ਸਾਹਿਬ ਕੌਰ ਜੀ ਦਾ ਵੀ ਸਸਕਾਰ ਹੋਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-324","gurus","Medium",0,
    {"stem":"In which city does Gurdwara Sangat Tola mark the preaching site of Guru Tegh Bahadur?","options":["Dhaka","Dhubri","Patna","Delhi"],"explanation":"The Guru established the Hazuri Sangat in Dhaka."},
    {"stem":"गुरुद्वारा संगत टोला किस शहर में उस स्थान पर है जहाँ गुरु तेग बहादुर जी ने उपदेश दिए थे?","options":["ढाका","धुबरी","पटना","दिल्ली"],"explanation":"गुरु जी ने ढाका में हज़ूरी संगत की स्थापना की थी।"},
    {"stem":"ਗੁਰਦੁਆਰਾ ਸੰਗਤ ਟੋਲਾ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਉਸ ਥਾਂ ’ਤੇ ਹੈ ਜਿੱਥੇ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੇ ਉਪਦੇਸ਼ ਦਿੱਤੇ ਸਨ?","options":["ਢਾਕਾ","ਧੁਬੜੀ","ਪਟਨਾ","ਦਿੱਲੀ"],"explanation":"ਗੁਰੂ ਜੀ ਨੇ ਢਾਕੇ ਵਿੱਚ ਹਜ਼ੂਰੀ ਸੰਗਤ ਕਾਇਮ ਕੀਤੀ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-325","gurus","Easy",0,
    {"stem":"In which city is the Takht built at Guru Gobind Singh’s birthplace?","options":["Patna","Nanded","Talwandi Sabo","Anandpur Sahib"],"explanation":"Takht Sri Harimandir Ji Patna Sahib marks the house where he was born."},
    {"stem":"गुरु गोबिंद सिंह जी के जन्मस्थान पर बना तख़्त किस नगर में है?","options":["पटना","नांदेड़","तलवंडी साबो","आनंदपुर साहिब"],"explanation":"तख़्त श्री हरिमंदिर जी पटना साहिब गुरु जी के जन्मस्थान पर है।"},
    {"stem":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਜਨਮ ਅਸਥਾਨ ’ਤੇ ਬਣਿਆ ਤਖ਼ਤ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਹੈ?","options":["ਪਟਨਾ","ਨਾਂਦੇੜ","ਤਲਵੰਡੀ ਸਾਬੋ","ਅਨੰਦਪੁਰ ਸਾਹਿਬ"],"explanation":"ਤਖ਼ਤ ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਜੀ ਪਟਨਾ ਸਾਹਿਬ ਗੁਰੂ ਜੀ ਦੇ ਜਨਮ ਅਸਥਾਨ ’ਤੇ ਹੈ।"}),
  // https://rupnagar.nic.in/tourism/places-of-interest/
  G("PGK-001-GAP-326","gurus","Easy",1,
    {"stem":"Which site at Anandpur commemorates the creation of the Khalsa?","options":["Anandgarh","Kesgarh","Lohgarh","Fatehgarh"],"explanation":"Takht Sri Kesgarh Sahib marks the site of the Vaisakhi gathering of 1699."},
    {"stem":"आनंदपुर का कौन-सा स्थान खालसा पंथ की स्थापना की याद दिलाता है?","options":["आनंदगढ़","केसगढ़","लोहगढ़","फतेहगढ़"],"explanation":"1699 की बैसाखी पर जहाँ संगत जुटी थी, वहाँ तख़्त श्री केसगढ़ साहिब है।"},
    {"stem":"ਅਨੰਦਪੁਰ ਦਾ ਕਿਹੜਾ ਅਸਥਾਨ ਖ਼ਾਲਸਾ ਪੰਥ ਦੀ ਸਾਜਨਾ ਦੀ ਯਾਦ ਵਿੱਚ ਹੈ?","options":["ਅਨੰਦਗੜ੍ਹ","ਕੇਸਗੜ੍ਹ","ਲੋਹਗੜ੍ਹ","ਫ਼ਤਹਿਗੜ੍ਹ"],"explanation":"1699 ਦੀ ਵਿਸਾਖੀ ਨੂੰ ਜਿੱਥੇ ਸੰਗਤ ਜੁੜੀ ਸੀ, ਉੱਥੇ ਤਖ਼ਤ ਸ੍ਰੀ ਕੇਸਗੜ੍ਹ ਸਾਹਿਬ ਹੈ।"}),
  // https://rupnagar.nic.in/tourism/places-of-interest/
  G("PGK-001-GAP-327","gurus","Medium",1,
    {"stem":"Which gurdwara near Nangal Sirsa commemorates the separation of Guru Gobind Singh’s family?","options":["Katalgarh Sahib","Parivar Vichhora Sahib","Jyoti Sarup Sahib","Tibbi Sahib"],"explanation":"Parivar Vichhora Sahib recalls the separation after the evacuation of Anandpur."},
    {"stem":"नंगल सरसा के पास कौन-सा गुरुद्वारा गुरु गोबिंद सिंह जी के परिवार के बिछड़ने की याद में बना है?","options":["कतलगढ़ साहिब","परिवार विछोड़ा साहिब","ज्योति सरूप साहिब","टिब्बी साहिब"],"explanation":"आनंदपुर छोड़ने के बाद परिवार बिछड़ गया। इसी घटना की याद में परिवार विछोड़ा साहिब बना।"},
    {"stem":"ਨੰਗਲ ਸਰਸਾ ਨੇੜੇ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਪਰਿਵਾਰ ਦੇ ਵਿਛੋੜੇ ਦੀ ਯਾਦ ਵਿੱਚ ਬਣਿਆ ਹੈ?","options":["ਕਤਲਗੜ੍ਹ ਸਾਹਿਬ","ਪਰਿਵਾਰ ਵਿਛੋੜਾ ਸਾਹਿਬ","ਜੋਤੀ ਸਰੂਪ ਸਾਹਿਬ","ਟਿੱਬੀ ਸਾਹਿਬ"],"explanation":"ਅਨੰਦਪੁਰ ਛੱਡਣ ਮਗਰੋਂ ਪਰਿਵਾਰ ਵਿਛੜ ਗਿਆ ਸੀ। ਇਸੇ ਘਟਨਾ ਦੀ ਯਾਦ ਵਿੱਚ ਪਰਿਵਾਰ ਵਿਛੋੜਾ ਸਾਹਿਬ ਬਣਿਆ।"}),
  // https://fatehgarhsahib.nic.in/tourist-place/gurudwara-jyoti-sarup/
  G("PGK-001-GAP-328","gurus","Medium",2,
    {"stem":"Which gurdwara marks the cremation site of Mata Gujri and the younger Sahibzadas?","options":["Katalgarh Sahib","Parivar Vichhora Sahib","Jyoti Sarup Sahib","Tibbi Sahib"],"explanation":"Todar Mal purchased the land where Jyoti Sarup Sahib now stands."},
    {"stem":"माता गुजरी जी और छोटे साहिबज़ादों के अंतिम संस्कार के स्थान पर कौन-सा गुरुद्वारा है?","options":["कतलगढ़ साहिब","परिवार विछोड़ा साहिब","ज्योति सरूप साहिब","टिब्बी साहिब"],"explanation":"टोडर मल ने अंतिम संस्कार के लिए ज़मीन खरीदी थी। वहाँ आज ज्योति सरूप साहिब है।"},
    {"stem":"ਮਾਤਾ ਗੁਜਰੀ ਜੀ ਅਤੇ ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਦੇ ਸਸਕਾਰ ਵਾਲੀ ਥਾਂ ’ਤੇ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਹੈ?","options":["ਕਤਲਗੜ੍ਹ ਸਾਹਿਬ","ਪਰਿਵਾਰ ਵਿਛੋੜਾ ਸਾਹਿਬ","ਜੋਤੀ ਸਰੂਪ ਸਾਹਿਬ","ਟਿੱਬੀ ਸਾਹਿਬ"],"explanation":"ਟੋਡਰ ਮੱਲ ਨੇ ਸਸਕਾਰ ਲਈ ਜ਼ਮੀਨ ਖ਼ਰੀਦੀ ਸੀ। ਉੱਥੇ ਅੱਜ ਜੋਤੀ ਸਰੂਪ ਸਾਹਿਬ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/https/wwwthesikhencyclopediacom/gurudwara-sri-shaheed-ganj-sahib-muktsar/
  G("PGK-001-GAP-329","gurus","Medium",3,
    {"stem":"Which gurdwara in Muktsar marks the cremation site of the Forty Liberated Ones?","options":["Tibbi Sahib","Tutti Gandhi Sahib","Tambu Sahib","Shaheed Ganj Sahib"],"explanation":"At the site of Shaheed Ganj Sahib, Guru Gobind Singh performed their last rites."},
    {"stem":"मुक्तसर में चालीस मुक्तों के अंतिम संस्कार के स्थान पर कौन-सा गुरुद्वारा है?","options":["टिब्बी साहिब","टूटी गंढी साहिब","तंबू साहिब","शहीद गंज साहिब"],"explanation":"जहाँ आज शहीद गंज साहिब है, वहाँ गुरु गोबिंद सिंह जी ने उनका अंतिम संस्कार किया था।"},
    {"stem":"ਮੁਕਤਸਰ ਵਿੱਚ ਚਾਲੀ ਮੁਕਤਿਆਂ ਦੇ ਸਸਕਾਰ ਵਾਲੀ ਥਾਂ ’ਤੇ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਹੈ?","options":["ਟਿੱਬੀ ਸਾਹਿਬ","ਟੁੱਟੀ ਗੰਢੀ ਸਾਹਿਬ","ਤੰਬੂ ਸਾਹਿਬ","ਸ਼ਹੀਦ ਗੰਜ ਸਾਹਿਬ"],"explanation":"ਜਿੱਥੇ ਅੱਜ ਸ਼ਹੀਦ ਗੰਜ ਸਾਹਿਬ ਹੈ, ਉੱਥੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਉਨ੍ਹਾਂ ਦਾ ਸਸਕਾਰ ਕੀਤਾ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/gurudwara-sri-tibbi-sahib-muktsar/
  G("PGK-001-GAP-330","gurus","Medium",3,
    {"stem":"From which site in Muktsar did Guru Gobind Singh watch the fighting at Khidrana?","options":["Shaheed Ganj Sahib","Tutti Gandhi Sahib","Tambu Sahib","Tibbi Sahib"],"explanation":"The raised ground overlooking the battlefield is marked by Tibbi Sahib."},
    {"stem":"मुक्तसर में किस स्थान से गुरु गोबिंद सिंह जी ने खिदराणा की लड़ाई पर नज़र रखी थी?","options":["शहीद गंज साहिब","टूटी गंढी साहिब","तंबू साहिब","टिब्बी साहिब"],"explanation":"मैदान के पास उस ऊँची जगह पर आज टिब्बी साहिब है।"},
    {"stem":"ਮੁਕਤਸਰ ਵਿੱਚ ਕਿਹੜੀ ਥਾਂ ਤੋਂ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਖਿਦਰਾਣੇ ਦੀ ਲੜਾਈ ’ਤੇ ਨਜ਼ਰ ਰੱਖੀ ਸੀ?","options":["ਸ਼ਹੀਦ ਗੰਜ ਸਾਹਿਬ","ਟੁੱਟੀ ਗੰਢੀ ਸਾਹਿਬ","ਤੰਬੂ ਸਾਹਿਬ","ਟਿੱਬੀ ਸਾਹਿਬ"],"explanation":"ਮੈਦਾਨ ਕੋਲ ਉਸ ਉੱਚੀ ਥਾਂ ’ਤੇ ਅੱਜ ਟਿੱਬੀ ਸਾਹਿਬ ਹੈ।"}),
  // https://dsgmc.in/DharmParchar/GurdwaraDamdamaSahib
  G("PGK-001-GAP-331","gurus","Medium",3,
    {"stem":"Which gurdwara near Nizamuddin in Delhi commemorates a meeting between Guru Gobind Singh and Bahadur Shah?","options":["Rakab Ganj Sahib","Bala Sahib","Bangla Sahib","Damdama Sahib"],"explanation":"This meeting took place at the site of Delhi’s Damdama Sahib."},
    {"stem":"दिल्ली में निज़ामुद्दीन के पास कौन-सा गुरुद्वारा गुरु गोबिंद सिंह जी और बहादुर शाह की भेंट की याद में है?","options":["रकाब गंज साहिब","बाला साहिब","बंगला साहिब","दमदमा साहिब"],"explanation":"यह भेंट दिल्ली के दमदमा साहिब वाले स्थान पर हुई थी।"},
    {"stem":"ਦਿੱਲੀ ਵਿੱਚ ਨਿਜ਼ਾਮੂਦੀਨ ਨੇੜੇ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਤੇ ਬਹਾਦਰ ਸ਼ਾਹ ਦੀ ਮੁਲਾਕਾਤ ਦੀ ਯਾਦ ਵਿੱਚ ਹੈ?","options":["ਰਕਾਬ ਗੰਜ ਸਾਹਿਬ","ਬਾਲਾ ਸਾਹਿਬ","ਬੰਗਲਾ ਸਾਹਿਬ","ਦਮਦਮਾ ਸਾਹਿਬ"],"explanation":"ਇਹ ਮੁਲਾਕਾਤ ਦਿੱਲੀ ਦੇ ਦਮਦਮਾ ਸਾਹਿਬ ਵਾਲੀ ਥਾਂ ’ਤੇ ਹੋਈ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/muslims-rulers-and-sufi-saints/daulat-khan-lodhi-nawab/
  G("PGK-001-GAP-332","gurus","Medium",1,
    {"stem":"Whose storehouse did Guru Nanak manage at Sultanpur Lodhi?","options":["Mukhlis Khan","Daulat Khan Lodi","Wazir Khan","Munim Khan"],"explanation":"Jai Ram helped him obtain the post in Nawab Daulat Khan Lodi’s service."},
    {"stem":"सुल्तानपुर लोधी में गुरु नानक देव जी किसके मोदीखाने का काम सँभालते थे?","options":["मुखलिस ख़ान","दौलत ख़ान लोदी","वज़ीर ख़ान","मुनीम ख़ान"],"explanation":"जय राम जी की मदद से उन्हें नवाब दौलत ख़ान लोदी के मोदीखाने में काम मिला।"},
    {"stem":"ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕਿਸ ਦੇ ਮੋਦੀਖ਼ਾਨੇ ਦਾ ਕੰਮ ਸੰਭਾਲਦੇ ਸਨ?","options":["ਮੁਖਲਿਸ ਖ਼ਾਨ","ਦੌਲਤ ਖ਼ਾਨ ਲੋਧੀ","ਵਜ਼ੀਰ ਖ਼ਾਨ","ਮੁਨੀਮ ਖ਼ਾਨ"],"explanation":"ਜੈ ਰਾਮ ਜੀ ਦੀ ਮਦਦ ਨਾਲ ਉਨ੍ਹਾਂ ਨੂੰ ਨਵਾਬ ਦੌਲਤ ਖ਼ਾਨ ਲੋਧੀ ਦੇ ਮੋਦੀਖ਼ਾਨੇ ਵਿੱਚ ਕੰਮ ਮਿਲਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-arjan-sahib/
  G("PGK-001-GAP-333","gurus","Medium",0,
    {"stem":"Which emperor examined complaints about the contents of the Adi Granth during Guru Arjan’s lifetime?","options":["Akbar","Jahangir","Shah Jahan","Aurangzeb"],"explanation":"According to the SGPC account, Akbar found no basis for the objections."},
    {"stem":"गुरु अर्जन देव जी के समय किस बादशाह ने आदि ग्रंथ की विषयवस्तु के बारे में की गई शिकायतों की जाँच की?","options":["अकबर","जहाँगीर","शाहजहाँ","औरंगज़ेब"],"explanation":"शिरोमणि गुरुद्वारा प्रबंधक कमेटी के अनुसार अकबर को शिकायतें निराधार लगीं।"},
    {"stem":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੇ ਸਮੇਂ ਕਿਹੜੇ ਬਾਦਸ਼ਾਹ ਨੇ ਆਦਿ ਗ੍ਰੰਥ ਦੀ ਬਾਣੀ ਬਾਰੇ ਕੀਤੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਦੀ ਪੜਤਾਲ ਕੀਤੀ?","options":["ਅਕਬਰ","ਜਹਾਂਗੀਰ","ਸ਼ਾਹ ਜਹਾਨ","ਔਰੰਗਜ਼ੇਬ"],"explanation":"ਸ਼੍ਰੋਮਣੀ ਗੁਰਦੁਆਰਾ ਪ੍ਰਬੰਧਕ ਕਮੇਟੀ ਅਨੁਸਾਰ ਅਕਬਰ ਨੂੰ ਸ਼ਿਕਾਇਤਾਂ ਬੇਬੁਨਿਆਦ ਲੱਗੀਆਂ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-arjan-sahib/
  G("PGK-001-GAP-334","gurus","Medium",0,
    {"stem":"Which rebel prince was Guru Arjan accused of helping in 1606?","options":["Khusrau","Dara Shikoh","Muazzam","Murad Bakhsh"],"explanation":"Khusrau had rebelled against his father Jahangir."},
    {"stem":"1606 में गुरु अर्जन देव जी पर किस विद्रोही शहज़ादे की सहायता करने का आरोप लगाया गया था?","options":["ख़ुसरो","दारा शिकोह","मुअज़्ज़म","मुराद बख़्श"],"explanation":"ख़ुसरो ने अपने पिता जहाँगीर के विरुद्ध विद्रोह किया था।"},
    {"stem":"1606 ਵਿੱਚ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਉੱਤੇ ਕਿਹੜੇ ਬਾਗ਼ੀ ਸ਼ਹਿਜ਼ਾਦੇ ਦੀ ਮਦਦ ਕਰਨ ਦਾ ਦੋਸ਼ ਲਾਇਆ ਗਿਆ ਸੀ?","options":["ਖ਼ੁਸਰੋ","ਦਾਰਾ ਸ਼ਿਕੋਹ","ਮੁਅੱਜ਼ਮ","ਮੁਰਾਦ ਬਖ਼ਸ਼"],"explanation":"ਖ਼ੁਸਰੋ ਨੇ ਆਪਣੇ ਪਿਤਾ ਜਹਾਂਗੀਰ ਵਿਰੁੱਧ ਬਗ਼ਾਵਤ ਕੀਤੀ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sikh-struggle-against-mughal-empire-1708-1799/sikhs-relations-with-mughal-emperors/
  G("PGK-001-GAP-335","gurus","Medium",0,
    {"stem":"During whose reign was Guru Hargobind detained at Gwalior Fort?","options":["Jahangir","Akbar","Shah Jahan","Aurangzeb"],"explanation":"The detention took place under Jahangir, before Shah Jahan became emperor."},
    {"stem":"गुरु हरगोबिंद साहिब जी को किसके शासनकाल में ग्वालियर के किले में बंदी बनाया गया था?","options":["जहाँगीर","अकबर","शाहजहाँ","औरंगज़ेब"],"explanation":"यह घटना शाहजहाँ के गद्दी पर बैठने से पहले जहाँगीर के शासनकाल में हुई।"},
    {"stem":"ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੂੰ ਕਿਸ ਦੇ ਰਾਜ ਵੇਲੇ ਗਵਾਲੀਅਰ ਦੇ ਕਿਲ੍ਹੇ ਵਿੱਚ ਬੰਦੀ ਬਣਾਇਆ ਗਿਆ ਸੀ?","options":["ਜਹਾਂਗੀਰ","ਅਕਬਰ","ਸ਼ਾਹ ਜਹਾਨ","ਔਰੰਗਜ਼ੇਬ"],"explanation":"ਇਹ ਘਟਨਾ ਸ਼ਾਹ ਜਹਾਨ ਦੇ ਬਾਦਸ਼ਾਹ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਜਹਾਂਗੀਰ ਦੇ ਰਾਜ ਵੇਲੇ ਵਾਪਰੀ।"}),
  // https://www.thesikhencyclopedia.com/ram-rai/
  G("PGK-001-GAP-336","gurus","Medium",2,
    {"stem":"Where did Dara Shikoh meet Guru Har Rai during the Mughal succession struggle in 1658?","options":["Amritsar","Kartarpur","Goindwal Sahib","Sultanpur Lodhi"],"explanation":"After his defeat, Dara sought the Guru’s blessing at Goindwal."},
    {"stem":"1658 में मुग़ल उत्तराधिकार के संघर्ष के दौरान दारा शिकोह गुरु हरि राय जी से कहाँ मिला था?","options":["अमृतसर","करतारपुर","गोइंदवाल साहिब","सुल्तानपुर लोधी"],"explanation":"हार के बाद दारा ने गोइंदवाल में गुरु जी से आशीर्वाद लिया।"},
    {"stem":"1658 ਵਿੱਚ ਮੁਗ਼ਲ ਤਖ਼ਤ ਦੀ ਲੜਾਈ ਵੇਲੇ ਦਾਰਾ ਸ਼ਿਕੋਹ ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੂੰ ਕਿੱਥੇ ਮਿਲਿਆ ਸੀ?","options":["ਅੰਮ੍ਰਿਤਸਰ","ਕਰਤਾਰਪੁਰ","ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ","ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ"],"explanation":"ਹਾਰ ਮਗਰੋਂ ਦਾਰਾ ਗੋਇੰਦਵਾਲ ਵਿਖੇ ਗੁਰੂ ਜੀ ਦਾ ਅਸ਼ੀਰਵਾਦ ਲੈਣ ਆਇਆ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sikh-struggle-against-mughal-empire-1708-1799/sikhs-relations-with-mughal-emperors/
  G("PGK-001-GAP-337","gurus","Medium",3,
    {"stem":"Which emperor summoned Guru Har Rai to Delhi over his alleged support for Dara Shikoh?","options":["Shah Jahan","Jahangir","Bahadur Shah I","Aurangzeb"],"explanation":"Aurangzeb issued the summons. Ram Rai went to court on the Guru’s behalf."},
    {"stem":"दारा शिकोह की सहायता करने के आरोप में किस बादशाह ने गुरु हरि राय जी को दिल्ली बुलाया था?","options":["शाहजहाँ","जहाँगीर","बहादुर शाह प्रथम","औरंगज़ेब"],"explanation":"औरंगज़ेब के बुलावे पर गुरु जी की ओर से राम राय दरबार में गए।"},
    {"stem":"ਦਾਰਾ ਸ਼ਿਕੋਹ ਦੀ ਮਦਦ ਕਰਨ ਦੇ ਦੋਸ਼ ਹੇਠ ਕਿਹੜੇ ਬਾਦਸ਼ਾਹ ਨੇ ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੂੰ ਦਿੱਲੀ ਸੱਦਿਆ ਸੀ?","options":["ਸ਼ਾਹ ਜਹਾਨ","ਜਹਾਂਗੀਰ","ਬਹਾਦਰ ਸ਼ਾਹ ਪਹਿਲਾ","ਔਰੰਗਜ਼ੇਬ"],"explanation":"ਔਰੰਗਜ਼ੇਬ ਦੇ ਸੱਦੇ ’ਤੇ ਗੁਰੂ ਜੀ ਵੱਲੋਂ ਰਾਮ ਰਾਇ ਦਰਬਾਰ ਵਿੱਚ ਗਏ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-338","gurus","Medium",0,
    {"stem":"From which hill state’s ruling family did Guru Tegh Bahadur acquire the land for Chakk Nanaki?","options":["Bilaspur","Garhwal","Sirmaur","Kangra"],"explanation":"The land near Makhowal belonged to the ruling house of Bilaspur."},
    {"stem":"गुरु तेग बहादुर जी ने चक्क नानकी के लिए किस पहाड़ी रियासत के राजपरिवार से भूमि खरीदी थी?","options":["बिलासपुर","गढ़वाल","सिरमौर","कांगड़ा"],"explanation":"माखोवाल के पास यह भूमि बिलासपुर के राजपरिवार की थी।"},
    {"stem":"ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੇ ਚੱਕ ਨਾਨਕੀ ਲਈ ਕਿਹੜੀ ਪਹਾੜੀ ਰਿਆਸਤ ਦੇ ਸ਼ਾਹੀ ਪਰਿਵਾਰ ਤੋਂ ਜ਼ਮੀਨ ਖ਼ਰੀਦੀ ਸੀ?","options":["ਬਿਲਾਸਪੁਰ","ਗੜ੍ਹਵਾਲ","ਸਿਰਮੌਰ","ਕਾਂਗੜਾ"],"explanation":"ਮਾਖੋਵਾਲ ਨੇੜਲੀ ਇਹ ਜ਼ਮੀਨ ਬਿਲਾਸਪੁਰ ਦੇ ਸ਼ਾਹੀ ਪਰਿਵਾਰ ਦੀ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-339","gurus","Medium",1,
    {"stem":"Who was the faujdar of Sirhind when the younger Sahibzadas were executed?","options":["Alif Khan","Wazir Khan","Mukhlis Khan","Abdus Samad Khan"],"explanation":"Wazir Khan held office at Sirhind when Zorawar Singh and Fateh Singh were martyred."},
    {"stem":"छोटे साहिबज़ादों की शहादत के समय सरहिंद का फ़ौजदार कौन था?","options":["अलिफ़ ख़ान","वज़ीर ख़ान","मुखलिस ख़ान","अब्दुस समद ख़ान"],"explanation":"साहिबज़ादा ज़ोरावर सिंह जी और साहिबज़ादा फतेह सिंह जी की शहादत के समय सरहिंद का फ़ौजदार वज़ीर ख़ान था।"},
    {"stem":"ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਦੀ ਸ਼ਹੀਦੀ ਵੇਲੇ ਸਰਹਿੰਦ ਦਾ ਫ਼ੌਜਦਾਰ ਕੌਣ ਸੀ?","options":["ਅਲਿਫ਼ ਖ਼ਾਨ","ਵਜ਼ੀਰ ਖ਼ਾਨ","ਮੁਖਲਿਸ ਖ਼ਾਨ","ਅਬਦੁਸ ਸਮਦ ਖ਼ਾਨ"],"explanation":"ਸਾਹਿਬਜ਼ਾਦਾ ਜ਼ੋਰਾਵਰ ਸਿੰਘ ਜੀ ਤੇ ਸਾਹਿਬਜ਼ਾਦਾ ਫ਼ਤਹਿ ਸਿੰਘ ਜੀ ਦੀ ਸ਼ਹੀਦੀ ਵੇਲੇ ਵਜ਼ੀਰ ਖ਼ਾਨ ਸਰਹਿੰਦ ਦਾ ਫ਼ੌਜਦਾਰ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-340","gurus","Hard",3,
    {"stem":"After receiving the Zafarnama, whom did Aurangzeb ask to arrange Guru Gobind Singh’s journey to the Deccan?","options":["Wazir Khan","Painda Khan","Usman Khan","Munim Khan"],"explanation":"The order went to Munim Khan, then deputy governor of Lahore."},
    {"stem":"ज़फ़रनामा मिलने पर औरंगज़ेब ने गुरु गोबिंद सिंह जी की दक्कन यात्रा का प्रबंध किसे सौंपा?","options":["वज़ीर ख़ान","पैंदा ख़ान","उस्मान ख़ान","मुनीम ख़ान"],"explanation":"यह आदेश लाहौर के नायब सूबेदार मुनीम ख़ान को मिला।"},
    {"stem":"ਜ਼ਫ਼ਰਨਾਮਾ ਮਿਲਣ ’ਤੇ ਔਰੰਗਜ਼ੇਬ ਨੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੀ ਦੱਖਣ ਦੀ ਯਾਤਰਾ ਦਾ ਪ੍ਰਬੰਧ ਕਿਸ ਨੂੰ ਸੌਂਪਿਆ?","options":["ਵਜ਼ੀਰ ਖ਼ਾਨ","ਪੈਂਦੇ ਖ਼ਾਨ","ਉਸਮਾਨ ਖ਼ਾਨ","ਮੁਨੀਮ ਖ਼ਾਨ"],"explanation":"ਇਹ ਹੁਕਮ ਲਾਹੌਰ ਦੇ ਨਾਇਬ ਸੂਬੇਦਾਰ ਮੁਨੀਮ ਖ਼ਾਨ ਨੂੰ ਮਿਲਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-341","gurus","Medium",2,
    {"stem":"Which prince received military support from Guru Gobind Singh at Jajau in 1707?","options":["Azam Shah","Kam Bakhsh","Muazzam","Dara Shikoh"],"explanation":"Muazzam won at Jajau and took the title Bahadur Shah."},
    {"stem":"1707 में जाजऊ की लड़ाई में गुरु गोबिंद सिंह जी ने किस शहज़ादे की सैनिक सहायता की?","options":["आज़म शाह","काम बख़्श","मुअज़्ज़म","दारा शिकोह"],"explanation":"मुअज़्ज़म जाजऊ में जीतकर बहादुर शाह की उपाधि के साथ गद्दी पर बैठा।"},
    {"stem":"1707 ਵਿੱਚ ਜਾਜਊ ਦੀ ਲੜਾਈ ਵੇਲੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਕਿਹੜੇ ਸ਼ਹਿਜ਼ਾਦੇ ਦੀ ਫ਼ੌਜੀ ਮਦਦ ਕੀਤੀ?","options":["ਆਜ਼ਮ ਸ਼ਾਹ","ਕਾਮ ਬਖ਼ਸ਼","ਮੁਅੱਜ਼ਮ","ਦਾਰਾ ਸ਼ਿਕੋਹ"],"explanation":"ਜਾਜਊ ਵਿੱਚ ਜਿੱਤ ਮਗਰੋਂ ਮੁਅੱਜ਼ਮ ਬਹਾਦਰ ਸ਼ਾਹ ਦਾ ਖ਼ਿਤਾਬ ਧਾਰ ਕੇ ਤਖ਼ਤ ਉੱਤੇ ਬੈਠਾ।"}),
  // https://www.thesikhencyclopedia.com/muslims-rulers-and-sufi-saints/abd-us-samad-khan/
  G("PGK-001-GAP-342","banda","Hard",1,
    {"stem":"Where was Zakariya Khan posted as faujdar to assist his father Abdus Samad Khan against Banda Singh Bahadur?","options":["Sirhind","Jammu","Lahore","Samana"],"explanation":"The father became governor of Lahore and the son was posted to Jammu."},
    {"stem":"बंदा सिंह बहादुर के विरुद्ध अपने पिता अब्दुस समद ख़ान की सहायता के लिए ज़करिया ख़ान को कहाँ का फ़ौजदार बनाया गया?","options":["सरहिंद","जम्मू","लाहौर","समाना"],"explanation":"पिता को लाहौर का सूबेदार और पुत्र को जम्मू का फ़ौजदार बनाया गया।"},
    {"stem":"ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਵਿਰੁੱਧ ਆਪਣੇ ਪਿਤਾ ਅਬਦੁਸ ਸਮਦ ਖ਼ਾਨ ਦੀ ਮਦਦ ਲਈ ਜ਼ਕਰੀਆ ਖ਼ਾਨ ਨੂੰ ਕਿੱਥੋਂ ਦਾ ਫ਼ੌਜਦਾਰ ਬਣਾਇਆ ਗਿਆ?","options":["ਸਰਹਿੰਦ","ਜੰਮੂ","ਲਾਹੌਰ","ਸਮਾਣਾ"],"explanation":"ਪਿਤਾ ਨੂੰ ਲਾਹੌਰ ਦਾ ਸੂਬੇਦਾਰ ਤੇ ਪੁੱਤਰ ਨੂੰ ਜੰਮੂ ਦਾ ਫ਼ੌਜਦਾਰ ਬਣਾਇਆ ਗਿਆ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/writings-by-non-sikhs-on-sikhs-and-punjab/ibratnamah/
  G("PGK-001-GAP-343","banda","Hard",1,
    {"stem":"Which emperor sent Amin Khan and Rustam Dil Khan against Banda Singh Bahadur on returning from the Deccan?","options":["Aurangzeb","Bahadur Shah I","Jahandar Shah","Farrukhsiyar"],"explanation":"Bahadur Shah sent the two commanders to recover lost territory."},
    {"stem":"दक्कन से लौटकर किस बादशाह ने अमीन ख़ान और रुस्तम दिल ख़ान को बंदा सिंह बहादुर के विरुद्ध भेजा?","options":["औरंगज़ेब","बहादुर शाह प्रथम","जहाँदार शाह","फ़र्रुख़सियर"],"explanation":"बहादुर शाह ने खोए हुए इलाकों पर फिर से कब्ज़ा करने के लिए दोनों को भेजा।"},
    {"stem":"ਦੱਖਣ ਤੋਂ ਪਰਤ ਕੇ ਕਿਹੜੇ ਬਾਦਸ਼ਾਹ ਨੇ ਅਮੀਨ ਖ਼ਾਨ ਤੇ ਰੁਸਤਮ ਦਿਲ ਖ਼ਾਨ ਨੂੰ ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਵਿਰੁੱਧ ਭੇਜਿਆ?","options":["ਔਰੰਗਜ਼ੇਬ","ਬਹਾਦਰ ਸ਼ਾਹ ਪਹਿਲਾ","ਜਹਾਂਦਾਰ ਸ਼ਾਹ","ਫ਼ਰੁਖ਼ਸੀਅਰ"],"explanation":"ਬਹਾਦਰ ਸ਼ਾਹ ਨੇ ਹੱਥੋਂ ਨਿਕਲੇ ਇਲਾਕੇ ਮੁੜ ਜਿੱਤਣ ਲਈ ਦੋਵਾਂ ਨੂੰ ਭੇਜਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-344","gurus","Medium",2,
    {"stem":"Who cremated Guru Tegh Bahadur’s body by setting fire to his own house?","options":["Bhai Jaita","Makhan Shah Lubana","Lakhi Shah Vanjara","Todar Mal"],"explanation":"Lakhi Shah Vanjara brought the body home in Delhi and performed the last rites there."},
    {"stem":"अपने घर को आग लगाकर गुरु तेग बहादुर जी के शरीर का अंतिम संस्कार किसने किया?","options":["भाई जैता जी","मक्खन शाह लुबाणा","लक्खी शाह वणजारा","टोडर मल"],"explanation":"लक्खी शाह वणजारा दिल्ली में गुरु जी का शरीर अपने घर ले गए और वहीं अंतिम संस्कार किया।"},
    {"stem":"ਆਪਣੇ ਘਰ ਨੂੰ ਅੱਗ ਲਾ ਕੇ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੇ ਧੜ ਦਾ ਸਸਕਾਰ ਕਿਸ ਨੇ ਕੀਤਾ?","options":["ਭਾਈ ਜੈਤਾ ਜੀ","ਮੱਖਣ ਸ਼ਾਹ ਲੁਬਾਣਾ","ਲੱਖੀ ਸ਼ਾਹ ਵਣਜਾਰਾ","ਟੋਡਰ ਮੱਲ"],"explanation":"ਲੱਖੀ ਸ਼ਾਹ ਵਣਜਾਰਾ ਦਿੱਲੀ ਵਿੱਚ ਗੁਰੂ ਜੀ ਦਾ ਧੜ ਆਪਣੇ ਘਰ ਲੈ ਗਏ ਤੇ ਉੱਥੇ ਹੀ ਸਸਕਾਰ ਕੀਤਾ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-345","gurus","Medium",0,
    {"stem":"Who taught Gurbani to Guru Tegh Bahadur in his childhood?","options":["Bhai Gurdas","Baba Buddha","Bhai Mani Singh","Bhai Nand Lal"],"explanation":"Bhai Gurdas taught him Gurbani alongside his early schooling in Amritsar."},
    {"stem":"गुरु तेग बहादुर जी को बचपन में गुरबाणी की शिक्षा किसने दी?","options":["भाई गुरदास जी","बाबा बुड्ढा जी","भाई मनी सिंह जी","भाई नंद लाल जी"],"explanation":"अमृतसर में आरंभिक पढ़ाई के दौरान भाई गुरदास जी ने उन्हें गुरबाणी सिखाई।"},
    {"stem":"ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੂੰ ਬਚਪਨ ਵਿੱਚ ਗੁਰਬਾਣੀ ਦੀ ਸਿੱਖਿਆ ਕਿਸ ਨੇ ਦਿੱਤੀ?","options":["ਭਾਈ ਗੁਰਦਾਸ ਜੀ","ਬਾਬਾ ਬੁੱਢਾ ਜੀ","ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ","ਭਾਈ ਨੰਦ ਲਾਲ ਜੀ"],"explanation":"ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਮੁੱਢਲੀ ਪੜ੍ਹਾਈ ਵੇਲੇ ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ ਗੁਰਬਾਣੀ ਦੀ ਸਿੱਖਿਆ ਦਿੱਤੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-346","gurus","Easy",1,
    {"stem":"Who was the first to answer Guru Gobind Singh’s call at Anandpur on Vaisakhi in 1699?","options":["Bhai Dharam Singh","Bhai Daya Singh","Bhai Mohkam Singh","Bhai Sahib Singh"],"explanation":"Daya Ram of Lahore became Bhai Daya Singh after initiation."},
    {"stem":"1699 की बैसाखी पर आनंदपुर में गुरु गोबिंद सिंह जी के आह्वान पर सबसे पहले कौन आगे आया?","options":["भाई धरम सिंह जी","भाई दया सिंह जी","भाई मोहकम सिंह जी","भाई साहिब सिंह जी"],"explanation":"लाहौर के दया राम अमृत छकने के बाद भाई दया सिंह जी कहलाए।"},
    {"stem":"1699 ਦੀ ਵਿਸਾਖੀ ਨੂੰ ਅਨੰਦਪੁਰ ਵਿਖੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਸੱਦੇ ’ਤੇ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਕੌਣ ਅੱਗੇ ਆਇਆ?","options":["ਭਾਈ ਧਰਮ ਸਿੰਘ ਜੀ","ਭਾਈ ਦਇਆ ਸਿੰਘ ਜੀ","ਭਾਈ ਮੋਹਕਮ ਸਿੰਘ ਜੀ","ਭਾਈ ਸਾਹਿਬ ਸਿੰਘ ਜੀ"],"explanation":"ਲਾਹੌਰ ਦੇ ਦਇਆ ਰਾਮ ਅੰਮ੍ਰਿਤ ਛਕਣ ਪਿੱਛੋਂ ਭਾਈ ਦਇਆ ਸਿੰਘ ਜੀ ਅਖਵਾਏ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-347","gurus","Medium",1,
    {"stem":"Which of the Panj Pyare came from Hastinapur?","options":["Bhai Himmat Singh","Bhai Dharam Singh","Bhai Sahib Singh","Bhai Mohkam Singh"],"explanation":"Dharam Das of Hastinapur was the second to step forward. After initiation he was named Dharam Singh."},
    {"stem":"पंज प्यारों में से कौन हस्तिनापुर से थे?","options":["भाई हिम्मत सिंह जी","भाई धरम सिंह जी","भाई साहिब सिंह जी","भाई मोहकम सिंह जी"],"explanation":"हस्तिनापुर के धरम दास दूसरे स्थान पर आगे आए। अमृत छकने के बाद उनका नाम धरम सिंह रखा गया।"},
    {"stem":"ਪੰਜ ਪਿਆਰਿਆਂ ਵਿੱਚੋਂ ਕੌਣ ਹਸਤਿਨਾਪੁਰ ਤੋਂ ਸਨ?","options":["ਭਾਈ ਹਿੰਮਤ ਸਿੰਘ ਜੀ","ਭਾਈ ਧਰਮ ਸਿੰਘ ਜੀ","ਭਾਈ ਸਾਹਿਬ ਸਿੰਘ ਜੀ","ਭਾਈ ਮੋਹਕਮ ਸਿੰਘ ਜੀ"],"explanation":"ਹਸਤਿਨਾਪੁਰ ਦੇ ਧਰਮ ਦਾਸ ਦੂਜੇ ਨੰਬਰ ’ਤੇ ਅੱਗੇ ਆਏ। ਅੰਮ੍ਰਿਤ ਛਕਣ ਮਗਰੋਂ ਉਨ੍ਹਾਂ ਦਾ ਨਾਂ ਧਰਮ ਸਿੰਘ ਰੱਖਿਆ ਗਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-348","gurus","Hard",3,
    {"stem":"Which of the Panj Pyare is correctly matched with his hometown?","options":["Bhai Himmat Singh — Bidar","Bhai Sahib Singh — Lahore","Bhai Daya Singh — Puri","Bhai Mohkam Singh — Dwarka"],"explanation":"Bhai Mohkam Singh came from Dwarka. His earlier name was Mohkam Chand."},
    {"stem":"पंज प्यारों में से किसका अपने मूल नगर से सही मिलान हुआ है?","options":["भाई हिम्मत सिंह जी — बीदर","भाई साहिब सिंह जी — लाहौर","भाई दया सिंह जी — पुरी","भाई मोहकम सिंह जी — द्वारका"],"explanation":"भाई मोहकम सिंह जी द्वारका से थे। उनका पहले का नाम मोहकम चंद था।"},
    {"stem":"ਪੰਜ ਪਿਆਰਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਦਾ ਆਪਣੇ ਜੱਦੀ ਸ਼ਹਿਰ ਨਾਲ ਸਹੀ ਮੇਲ ਹੈ?","options":["ਭਾਈ ਹਿੰਮਤ ਸਿੰਘ ਜੀ — ਬਿਦਰ","ਭਾਈ ਸਾਹਿਬ ਸਿੰਘ ਜੀ — ਲਾਹੌਰ","ਭਾਈ ਦਇਆ ਸਿੰਘ ਜੀ — ਪੁਰੀ","ਭਾਈ ਮੋਹਕਮ ਸਿੰਘ ਜੀ — ਦੁਆਰਕਾ"],"explanation":"ਭਾਈ ਮੋਹਕਮ ਸਿੰਘ ਜੀ ਦੁਆਰਕਾ ਤੋਂ ਸਨ। ਉਨ੍ਹਾਂ ਦਾ ਪਹਿਲਾ ਨਾਂ ਮੋਹਕਮ ਚੰਦ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-349","gurus","Hard",2,
    {"stem":"Which two of the Panj Pyare came from Jagannath Puri and Bidar, respectively?","options":["Bhai Sahib Singh — Bhai Himmat Singh","Bhai Mohkam Singh — Bhai Dharam Singh","Bhai Himmat Singh — Bhai Sahib Singh","Bhai Dharam Singh — Bhai Mohkam Singh"],"explanation":"Bhai Himmat Singh came from Puri in Odisha and Bhai Sahib Singh from Bidar in Karnataka."},
    {"stem":"जगन्नाथ पुरी और बीदर से क्रमशः कौन-से दो पंज प्यारे आए थे?","options":["भाई साहिब सिंह जी — भाई हिम्मत सिंह जी","भाई मोहकम सिंह जी — भाई धरम सिंह जी","भाई हिम्मत सिंह जी — भाई साहिब सिंह जी","भाई धरम सिंह जी — भाई मोहकम सिंह जी"],"explanation":"भाई हिम्मत सिंह जी ओडिशा के पुरी से और भाई साहिब सिंह जी कर्नाटक के बीदर से थे।"},
    {"stem":"ਜਗਨਨਾਥ ਪੁਰੀ ਤੇ ਬਿਦਰ ਤੋਂ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਦੋ ਪਿਆਰੇ ਆਏ ਸਨ?","options":["ਭਾਈ ਸਾਹਿਬ ਸਿੰਘ ਜੀ — ਭਾਈ ਹਿੰਮਤ ਸਿੰਘ ਜੀ","ਭਾਈ ਮੋਹਕਮ ਸਿੰਘ ਜੀ — ਭਾਈ ਧਰਮ ਸਿੰਘ ਜੀ","ਭਾਈ ਹਿੰਮਤ ਸਿੰਘ ਜੀ — ਭਾਈ ਸਾਹਿਬ ਸਿੰਘ ਜੀ","ਭਾਈ ਧਰਮ ਸਿੰਘ ਜੀ — ਭਾਈ ਮੋਹਕਮ ਸਿੰਘ ਜੀ"],"explanation":"ਭਾਈ ਹਿੰਮਤ ਸਿੰਘ ਜੀ ਓਡੀਸ਼ਾ ਦੇ ਪੁਰੀ ਤੋਂ ਤੇ ਭਾਈ ਸਾਹਿਬ ਸਿੰਘ ਜੀ ਕਰਨਾਟਕ ਦੇ ਬਿਦਰ ਤੋਂ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/famous-sikh-personalities/kanhaiya-bhai/
  G("PGK-001-GAP-350","gurus","Medium",2,
    {"stem":"Who gave water to wounded soldiers on both sides during the fighting at Anandpur?","options":["Bhai Bachittar Singh","Bhai Mahan Singh","Bhai Kanhaiya","Bhai Mani Singh"],"explanation":"Bhai Kanhaiya served the wounded without asking which army they belonged to."},
    {"stem":"आनंदपुर में लड़ाई के दौरान दोनों पक्षों के घायल सैनिकों को पानी किसने पिलाया?","options":["भाई बचित्तर सिंह जी","भाई महान सिंह जी","भाई कन्हैया जी","भाई मनी सिंह जी"],"explanation":"भाई कन्हैया जी ने घायलों की सेवा करते समय अपना और पराया नहीं देखा।"},
    {"stem":"ਅਨੰਦਪੁਰ ਦੀ ਲੜਾਈ ਵੇਲੇ ਦੋਵਾਂ ਧਿਰਾਂ ਦੇ ਜ਼ਖ਼ਮੀ ਸਿਪਾਹੀਆਂ ਨੂੰ ਪਾਣੀ ਕਿਸ ਨੇ ਪਿਲਾਇਆ?","options":["ਭਾਈ ਬਚਿੱਤਰ ਸਿੰਘ ਜੀ","ਭਾਈ ਮਹਾਂ ਸਿੰਘ ਜੀ","ਭਾਈ ਘਨੱਈਆ ਜੀ","ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ"],"explanation":"ਭਾਈ ਘਨੱਈਆ ਜੀ ਨੇ ਜ਼ਖ਼ਮੀਆਂ ਦੀ ਸੇਵਾ ਕਰਦਿਆਂ ਆਪਣੇ ਤੇ ਪਰਾਏ ਦਾ ਫ਼ਰਕ ਨਹੀਂ ਕੀਤਾ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-351","gurus","Medium",3,
    {"stem":"Who helped Guru Gobind Singh escape pursuit after the Battle of Chamkaur?","options":["Rai Kalha — Todar Mal","Lakhi Shah Vanjara — Makhan Shah Lubana","Munim Khan — Usman Khan","Gani Khan — Nabi Khan"],"explanation":"Gani Khan and Nabi Khan helped the Guru travel safely towards Malwa."},
    {"stem":"चमकौर की लड़ाई के बाद पीछा कर रही सेना से बचने में गुरु गोबिंद सिंह जी की मदद किस जोड़ी ने की?","options":["राय कल्हा — टोडर मल","लक्खी शाह वणजारा — मक्खन शाह लुबाणा","मुनीम ख़ान — उस्मान ख़ान","गनी ख़ान — नबी ख़ान"],"explanation":"गनी ख़ान और नबी ख़ान ने गुरु जी को सुरक्षित मालवा की ओर जाने में मदद दी।"},
    {"stem":"ਚਮਕੌਰ ਦੀ ਲੜਾਈ ਮਗਰੋਂ ਪਿੱਛਾ ਕਰ ਰਹੀ ਫ਼ੌਜ ਤੋਂ ਬਚਣ ਵਿੱਚ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੀ ਮਦਦ ਕਿਹੜੀ ਜੋੜੀ ਨੇ ਕੀਤੀ?","options":["ਰਾਇ ਕੱਲ੍ਹਾ — ਟੋਡਰ ਮੱਲ","ਲੱਖੀ ਸ਼ਾਹ ਵਣਜਾਰਾ — ਮੱਖਣ ਸ਼ਾਹ ਲੁਬਾਣਾ","ਮੁਨੀਮ ਖ਼ਾਨ — ਉਸਮਾਨ ਖ਼ਾਨ","ਗਨੀ ਖ਼ਾਨ — ਨਬੀ ਖ਼ਾਨ"],"explanation":"ਗਨੀ ਖ਼ਾਨ ਤੇ ਨਬੀ ਖ਼ਾਨ ਨੇ ਗੁਰੂ ਜੀ ਨੂੰ ਸੁਰੱਖਿਅਤ ਮਾਲਵੇ ਵੱਲ ਜਾਣ ਵਿੱਚ ਮਦਦ ਦਿੱਤੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-352","gurus","Medium",0,
    {"stem":"Who assisted Guru Gobind Singh at Raikot on his way to Dina?","options":["Rai Kalha","Todar Mal","Makhan Shah Lubana","Lakhi Shah Vanjara"],"explanation":"Rai Kalha of Raikot helped the Guru on his journey through Malwa."},
    {"stem":"दीना जाते समय रायकोट में गुरु गोबिंद सिंह जी की सहायता किसने की?","options":["राय कल्हा","टोडर मल","मक्खन शाह लुबाणा","लक्खी शाह वणजारा"],"explanation":"मालवा की यात्रा में रायकोट के राय कल्हा ने गुरु जी की सहायता की।"},
    {"stem":"ਦੀਨੇ ਜਾਂਦਿਆਂ ਰਾਏਕੋਟ ਵਿੱਚ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੀ ਮਦਦ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਰਾਇ ਕੱਲ੍ਹਾ","ਟੋਡਰ ਮੱਲ","ਮੱਖਣ ਸ਼ਾਹ ਲੁਬਾਣਾ","ਲੱਖੀ ਸ਼ਾਹ ਵਣਜਾਰਾ"],"explanation":"ਮਾਲਵੇ ਦੇ ਸਫ਼ਰ ਦੌਰਾਨ ਰਾਏਕੋਟ ਦੇ ਰਾਇ ਕੱਲ੍ਹਾ ਨੇ ਗੁਰੂ ਜੀ ਦੀ ਮਦਦ ਕੀਤੀ।"}),
  // https://www.thesikhencyclopedia.com/mahan-singh-bhai/
  G("PGK-001-GAP-353","gurus","Medium",0,
    {"stem":"According to Sikh tradition, who asked Guru Gobind Singh to tear up the bedava at Khidrana?","options":["Bhai Mahan Singh","Bhai Bachittar Singh","Bhai Daya Singh","Bhai Mani Singh"],"explanation":"The wounded Bhai Mahan Singh asked the Guru to cancel the written renunciation."},
    {"stem":"सिख परंपरा के अनुसार खिदराणा में गुरु गोबिंद सिंह जी से बेदावा फाड़ने की विनती किसने की?","options":["भाई महान सिंह जी","भाई बचित्तर सिंह जी","भाई दया सिंह जी","भाई मनी सिंह जी"],"explanation":"घायल भाई महान सिंह जी ने गुरु जी से संबंध तोड़ने वाला पत्र फाड़ने की विनती की।"},
    {"stem":"ਸਿੱਖ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਖਿਦਰਾਣੇ ਵਿੱਚ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੂੰ ਬੇਦਾਵਾ ਪਾੜਨ ਦੀ ਬੇਨਤੀ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਭਾਈ ਮਹਾਂ ਸਿੰਘ ਜੀ","ਭਾਈ ਬਚਿੱਤਰ ਸਿੰਘ ਜੀ","ਭਾਈ ਦਇਆ ਸਿੰਘ ਜੀ","ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ"],"explanation":"ਜ਼ਖ਼ਮੀ ਭਾਈ ਮਹਾਂ ਸਿੰਘ ਜੀ ਨੇ ਗੁਰੂ ਜੀ ਨੂੰ ਉਹ ਕਾਗਜ਼ ਪਾੜਨ ਦੀ ਬੇਨਤੀ ਕੀਤੀ ਜਿਸ ਉੱਤੇ ਸਿੱਖਾਂ ਨੇ ਬੇਦਾਵਾ ਲਿਖਿਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-354","gurus","Easy",1,
    {"stem":"Who led the Sikhs remembered as the Chali Mukte back into battle at Khidrana?","options":["Mata Sundari","Mai Bhago","Mata Sahib Kaur","Bibi Bhani"],"explanation":"Mai Bhago led the Sikhs who had earlier left Anandpur during the siege."},
    {"stem":"खिदराणा में चालीस मुक्तों के नाम से याद किए जाने वाले सिखों की अगुआई किसने की?","options":["माता सुंदरी जी","माई भागो","माता साहिब कौर जी","बीबी भानी जी"],"explanation":"माई भागो ने उन सिखों की अगुआई की जो घेराबंदी के दौरान आनंदपुर छोड़ गए थे।"},
    {"stem":"ਖਿਦਰਾਣੇ ਵਿੱਚ ਚਾਲੀ ਮੁਕਤਿਆਂ ਵਜੋਂ ਯਾਦ ਕੀਤੇ ਜਾਂਦੇ ਸਿੱਖਾਂ ਦੀ ਅਗਵਾਈ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਮਾਤਾ ਸੁੰਦਰੀ ਜੀ","ਮਾਈ ਭਾਗੋ","ਮਾਤਾ ਸਾਹਿਬ ਕੌਰ ਜੀ","ਬੀਬੀ ਭਾਨੀ ਜੀ"],"explanation":"ਮਾਈ ਭਾਗੋ ਨੇ ਉਨ੍ਹਾਂ ਸਿੱਖਾਂ ਦੀ ਅਗਵਾਈ ਕੀਤੀ ਜੋ ਘੇਰਾਬੰਦੀ ਵੇਲੇ ਅਨੰਦਪੁਰ ਛੱਡ ਗਏ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/baj-singh/
  G("PGK-001-GAP-355","banda","Hard",3,
    {"stem":"Who commanded the right wing of Banda Singh Bahadur’s army at Chappar Chiri?","options":["Fateh Singh","Kahan Singh","Binod Singh","Baj Singh"],"explanation":"Baj Singh led the right wing and confronted Wazir Khan in battle."},
    {"stem":"चप्पड़चिड़ी की लड़ाई में बंदा सिंह बहादुर की सेना के दाएँ हिस्से की कमान किसके पास थी?","options":["फतेह सिंह","काहन सिंह","बिनोद सिंह","बाज सिंह"],"explanation":"बाज सिंह ने दाएँ हिस्से की अगुआई की और युद्ध में वज़ीर ख़ान का सामना किया।"},
    {"stem":"ਚੱਪੜਚਿੜੀ ਦੀ ਲੜਾਈ ਵਿੱਚ ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਦੀ ਫ਼ੌਜ ਦੇ ਸੱਜੇ ਪਾਸੇ ਦੀ ਕਮਾਨ ਕਿਸ ਕੋਲ ਸੀ?","options":["ਫ਼ਤਹਿ ਸਿੰਘ","ਕਾਹਨ ਸਿੰਘ","ਬਿਨੋਦ ਸਿੰਘ","ਬਾਜ ਸਿੰਘ"],"explanation":"ਬਾਜ ਸਿੰਘ ਨੇ ਸੱਜੇ ਪਾਸੇ ਦੀ ਅਗਵਾਈ ਕੀਤੀ ਤੇ ਲੜਾਈ ਵਿੱਚ ਵਜ਼ੀਰ ਖ਼ਾਨ ਦਾ ਸਾਹਮਣਾ ਕੀਤਾ।"}),
  // https://www.thesikhencyclopedia.com/writings-by-non-sikhs-on-sikhs-and-punjab/tuzuk-i-jahanglri/
  G("PGK-001-GAP-356","gurus","Medium",2,
    {"stem":"Which Mughal memoir records the meeting of Prince Khusrau with Guru Arjan?","options":["Muntakhab-ul-Lubab","Dabistan-i-Mazahib","Tuzuk-i-Jahangiri","Ibratnama"],"explanation":"Jahangir described the episode in his Persian memoir, the Tuzuk-i-Jahangiri."},
    {"stem":"शहज़ादे ख़ुसरो और गुरु अर्जन देव जी की भेंट का उल्लेख किस मुग़ल संस्मरण ग्रंथ में मिलता है?","options":["मुंतख़ब-उल-लुबाब","दबिस्तान-ए-मज़ाहिब","तुज़ुक-ए-जहाँगीरी","इबरतनामा"],"explanation":"जहाँगीर ने फ़ारसी में लिखे अपने संस्मरण तुज़ुक-ए-जहाँगीरी में इस घटना का ज़िक्र किया है।"},
    {"stem":"ਸ਼ਹਿਜ਼ਾਦਾ ਖ਼ੁਸਰੋ ਤੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਮੁਲਾਕਾਤ ਦਾ ਜ਼ਿਕਰ ਕਿਹੜੀ ਮੁਗ਼ਲ ਸਵੈਜੀਵਨੀ ਵਿੱਚ ਮਿਲਦਾ ਹੈ?","options":["ਮੁੰਤਖ਼ਬ-ਉਲ-ਲੁਬਾਬ","ਦਬਿਸਤਾਨ-ਏ-ਮਜ਼ਾਹਿਬ","ਤੁਜ਼ਕ-ਏ-ਜਹਾਂਗੀਰੀ","ਇਬਰਤਨਾਮਾ"],"explanation":"ਜਹਾਂਗੀਰ ਨੇ ਫ਼ਾਰਸੀ ਵਿੱਚ ਲਿਖੀ ਆਪਣੀ ਸਵੈਜੀਵਨੀ ਤੁਜ਼ਕ-ਏ-ਜਹਾਂਗੀਰੀ ਵਿੱਚ ਇਸ ਘਟਨਾ ਦਾ ਜ਼ਿਕਰ ਕੀਤਾ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/dabistan-i-mazahib/
  G("PGK-001-GAP-357","gurus","Medium",2,
    {"stem":"Which seventeenth-century Persian work surveys several religions, including early Sikhism?","options":["Ibratnama","Muntakhab-ul-Lubab","Dabistan-i-Mazahib","Tuzuk-i-Jahangiri"],"explanation":"The Dabistan-i-Mazahib describes the beliefs and practices of different religious communities."},
    {"stem":"सत्रहवीं सदी के किस फ़ारसी ग्रंथ में सिख धर्म के शुरुआती दौर समेत कई धर्मों का वर्णन है?","options":["इबरतनामा","मुंतख़ब-उल-लुबाब","दबिस्तान-ए-मज़ाहिब","तुज़ुक-ए-जहाँगीरी"],"explanation":"दबिस्तान-ए-मज़ाहिब में अलग-अलग समुदायों की धार्मिक मान्यताओं और रीति-रिवाजों का वर्णन है।"},
    {"stem":"ਸਤਾਰ੍ਹਵੀਂ ਸਦੀ ਦੇ ਕਿਹੜੇ ਫ਼ਾਰਸੀ ਗ੍ਰੰਥ ਵਿੱਚ ਸਿੱਖ ਧਰਮ ਦੇ ਮੁੱਢਲੇ ਦੌਰ ਸਮੇਤ ਕਈ ਧਰਮਾਂ ਦਾ ਵੇਰਵਾ ਹੈ?","options":["ਇਬਰਤਨਾਮਾ","ਮੁੰਤਖ਼ਬ-ਉਲ-ਲੁਬਾਬ","ਦਬਿਸਤਾਨ-ਏ-ਮਜ਼ਾਹਿਬ","ਤੁਜ਼ਕ-ਏ-ਜਹਾਂਗੀਰੀ"],"explanation":"ਦਬਿਸਤਾਨ-ਏ-ਮਜ਼ਾਹਿਬ ਵਿੱਚ ਵੱਖ-ਵੱਖ ਭਾਈਚਾਰਿਆਂ ਦੇ ਧਾਰਮਿਕ ਵਿਸ਼ਵਾਸਾਂ ਤੇ ਰੀਤਾਂ ਦਾ ਵੇਰਵਾ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-358","gurus","Easy",2,
    {"stem":"In which language did Guru Gobind Singh compose the Zafarnama?","options":["Braj","Punjabi","Persian","Arabic"],"explanation":"The Zafarnama is a letter in Persian verse addressed to Aurangzeb."},
    {"stem":"गुरु गोबिंद सिंह जी ने ज़फ़रनामा किस भाषा में लिखा था?","options":["ब्रजभाषा","पंजाबी","फ़ारसी","अरबी"],"explanation":"ज़फ़रनामा औरंगज़ेब को संबोधित फ़ारसी में लिखा काव्यात्मक पत्र है।"},
    {"stem":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਜ਼ਫ਼ਰਨਾਮਾ ਕਿਹੜੀ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖਿਆ ਸੀ?","options":["ਬ੍ਰਜ ਭਾਸ਼ਾ","ਪੰਜਾਬੀ","ਫ਼ਾਰਸੀ","ਅਰਬੀ"],"explanation":"ਜ਼ਫ਼ਰਨਾਮਾ ਔਰੰਗਜ਼ੇਬ ਨੂੰ ਫ਼ਾਰਸੀ ਵਿੱਚ ਕਵਿਤਾ ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖੀ ਚਿੱਠੀ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/zafarnamah/
  G("PGK-001-GAP-359","gurus","Medium",0,
    {"stem":"Which two Sikhs carried the Zafarnama to Aurangzeb?","options":["Bhai Daya Singh — Bhai Dharam Singh","Bhai Himmat Singh — Bhai Mohkam Singh","Bhai Sahib Singh — Bhai Daya Singh","Bhai Dharam Singh — Bhai Himmat Singh"],"explanation":"Bhai Daya Singh and Bhai Dharam Singh carried the letter to the emperor’s camp at Ahmadnagar."},
    {"stem":"ज़फ़रनामा औरंगज़ेब तक पहुँचाने के लिए किन दो सिखों को भेजा गया था?","options":["भाई दया सिंह जी — भाई धरम सिंह जी","भाई हिम्मत सिंह जी — भाई मोहकम सिंह जी","भाई साहिब सिंह जी — भाई दया सिंह जी","भाई धरम सिंह जी — भाई हिम्मत सिंह जी"],"explanation":"भाई दया सिंह जी और भाई धरम सिंह जी पत्र लेकर अहमदनगर में बादशाह की छावनी में गए।"},
    {"stem":"ਜ਼ਫ਼ਰਨਾਮਾ ਔਰੰਗਜ਼ੇਬ ਤੱਕ ਪਹੁੰਚਾਉਣ ਲਈ ਕਿਹੜੇ ਦੋ ਸਿੱਖਾਂ ਨੂੰ ਭੇਜਿਆ ਗਿਆ ਸੀ?","options":["ਭਾਈ ਦਇਆ ਸਿੰਘ ਜੀ — ਭਾਈ ਧਰਮ ਸਿੰਘ ਜੀ","ਭਾਈ ਹਿੰਮਤ ਸਿੰਘ ਜੀ — ਭਾਈ ਮੋਹਕਮ ਸਿੰਘ ਜੀ","ਭਾਈ ਸਾਹਿਬ ਸਿੰਘ ਜੀ — ਭਾਈ ਦਇਆ ਸਿੰਘ ਜੀ","ਭਾਈ ਧਰਮ ਸਿੰਘ ਜੀ — ਭਾਈ ਹਿੰਮਤ ਸਿੰਘ ਜੀ"],"explanation":"ਭਾਈ ਦਇਆ ਸਿੰਘ ਜੀ ਤੇ ਭਾਈ ਧਰਮ ਸਿੰਘ ਜੀ ਚਿੱਠੀ ਲੈ ਕੇ ਅਹਿਮਦਨਗਰ ਵਿੱਚ ਬਾਦਸ਼ਾਹ ਦੀ ਛਾਉਣੀ ਵਿੱਚ ਗਏ।"}),
  // https://www.thesikhencyclopedia.com/eighteenth-century-literature/sri-gur-sobha/
  G("PGK-001-GAP-360","gurus","Medium",0,
    {"stem":"Which poet at Guru Gobind Singh’s court wrote Sri Gur Sobha?","options":["Sainapati","Koer Singh","Ratan Singh Bhangu","Bhai Santokh Singh"],"explanation":"Sainapati’s poem recounts events in the Guru’s life and the rise of the Khalsa."},
    {"stem":"गुरु गोबिंद सिंह जी के किस दरबारी कवि ने श्री गुर सोभा लिखी?","options":["सैनापति","कोइर सिंह","रतन सिंह भंगू","भाई संतोख सिंह"],"explanation":"सैनापति की इस रचना में गुरु जी के जीवन की घटनाओं और खालसा पंथ के उदय का वर्णन है।"},
    {"stem":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਕਿਹੜੇ ਦਰਬਾਰੀ ਕਵੀ ਨੇ ਸ੍ਰੀ ਗੁਰ ਸੋਭਾ ਲਿਖੀ?","options":["ਸੈਨਾਪਤੀ","ਕੋਇਰ ਸਿੰਘ","ਰਤਨ ਸਿੰਘ ਭੰਗੂ","ਭਾਈ ਸੰਤੋਖ ਸਿੰਘ"],"explanation":"ਸੈਨਾਪਤੀ ਦੀ ਇਸ ਰਚਨਾ ਵਿੱਚ ਗੁਰੂ ਜੀ ਦੇ ਜੀਵਨ ਦੀਆਂ ਘਟਨਾਵਾਂ ਅਤੇ ਖ਼ਾਲਸਾ ਪੰਥ ਦੇ ਉਭਾਰ ਦਾ ਵਰਣਨ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-361","gurus","Medium",0,
    {"stem":"Who wrote Gurbilas Patshahi Dasvin?","options":["Koer Singh","Sainapati","Bhai Santokh Singh","Giani Gian Singh"],"explanation":"Koer Singh’s account includes the Vaisakhi gathering at Anandpur in 1699."},
    {"stem":"गुरबिलास पातशाही दसवीं के लेखक कौन थे?","options":["कोइर सिंह","सैनापति","भाई संतोख सिंह","ज्ञानी ज्ञान सिंह"],"explanation":"कोइर सिंह ने इसमें 1699 की बैसाखी पर आनंदपुर में जुटी संगत का भी वर्णन किया है।"},
    {"stem":"ਗੁਰਬਿਲਾਸ ਪਾਤਸ਼ਾਹੀ ਦਸਵੀਂ ਦੇ ਲੇਖਕ ਕੌਣ ਸਨ?","options":["ਕੋਇਰ ਸਿੰਘ","ਸੈਨਾਪਤੀ","ਭਾਈ ਸੰਤੋਖ ਸਿੰਘ","ਗਿਆਨੀ ਗਿਆਨ ਸਿੰਘ"],"explanation":"ਕੋਇਰ ਸਿੰਘ ਨੇ ਇਸ ਵਿੱਚ 1699 ਦੀ ਵਿਸਾਖੀ ਨੂੰ ਅਨੰਦਪੁਰ ਵਿੱਚ ਜੁੜੀ ਸੰਗਤ ਦਾ ਵੀ ਵਰਣਨ ਕੀਤਾ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/muntakhab-ul-lubab/
  G("PGK-001-GAP-362","banda","Hard",2,
    {"stem":"Which Persian history by Khafi Khan describes both Guru Gobind Singh and Banda Singh Bahadur?","options":["Tuzuk-i-Jahangiri","Dabistan-i-Mazahib","Muntakhab-ul-Lubab","Ibratnama"],"explanation":"Khafi Khan wrote Muntakhab-ul-Lubab in Persian, though its title is Arabic."},
    {"stem":"ख़ाफ़ी ख़ान के किस फ़ारसी इतिहास ग्रंथ में गुरु गोबिंद सिंह जी और बंदा सिंह बहादुर दोनों का वर्णन है?","options":["तुज़ुक-ए-जहाँगीरी","दबिस्तान-ए-मज़ाहिब","मुंतख़ब-उल-लुबाब","इबरतनामा"],"explanation":"मुंतख़ब-उल-लुबाब का शीर्षक अरबी में है, जबकि ख़ाफ़ी ख़ान ने यह ग्रंथ फ़ारसी में लिखा था।"},
    {"stem":"ਖ਼ਾਫ਼ੀ ਖ਼ਾਨ ਦੇ ਕਿਹੜੇ ਫ਼ਾਰਸੀ ਇਤਿਹਾਸ ਗ੍ਰੰਥ ਵਿੱਚ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਅਤੇ ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਦੋਵਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ?","options":["ਤੁਜ਼ਕ-ਏ-ਜਹਾਂਗੀਰੀ","ਦਬਿਸਤਾਨ-ਏ-ਮਜ਼ਾਹਿਬ","ਮੁੰਤਖ਼ਬ-ਉਲ-ਲੁਬਾਬ","ਇਬਰਤਨਾਮਾ"],"explanation":"ਮੁੰਤਖ਼ਬ-ਉਲ-ਲੁਬਾਬ ਦਾ ਸਿਰਲੇਖ ਅਰਬੀ ਵਿੱਚ ਹੈ ਪਰ ਖ਼ਾਫ਼ੀ ਖ਼ਾਨ ਨੇ ਇਹ ਗ੍ਰੰਥ ਫ਼ਾਰਸੀ ਵਿੱਚ ਲਿਖਿਆ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/writings-by-non-sikhs-on-sikhs-and-punjab/ibratnamah/
  G("PGK-001-GAP-363","banda","Hard",1,
    {"stem":"Which work describes the procession of Banda Singh Bahadur through Delhi in an iron cage?","options":["Dabistan-i-Mazahib","Ibratnama","Tuzuk-i-Jahangiri","Muntakhab-ul-Lubab"],"explanation":"The eyewitness account in Ibratnama describes the cage mounted on an elephant."},
    {"stem":"बंदा सिंह बहादुर को लोहे के पिंजरे में रखकर दिल्ली में घुमाने का वर्णन किस ग्रंथ में मिलता है?","options":["दबिस्तान-ए-मज़ाहिब","इबरतनामा","तुज़ुक-ए-जहाँगीरी","मुंतख़ब-उल-लुबाब"],"explanation":"इबरतनामा में दर्ज आँखों देखे विवरण के अनुसार पिंजरा हाथी पर रखा था।"},
    {"stem":"ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਨੂੰ ਲੋਹੇ ਦੇ ਪਿੰਜਰੇ ਵਿੱਚ ਬਿਠਾ ਕੇ ਦਿੱਲੀ ਵਿੱਚ ਘੁਮਾਉਣ ਦਾ ਵੇਰਵਾ ਕਿਹੜੇ ਗ੍ਰੰਥ ਵਿੱਚ ਮਿਲਦਾ ਹੈ?","options":["ਦਬਿਸਤਾਨ-ਏ-ਮਜ਼ਾਹਿਬ","ਇਬਰਤਨਾਮਾ","ਤੁਜ਼ਕ-ਏ-ਜਹਾਂਗੀਰੀ","ਮੁੰਤਖ਼ਬ-ਉਲ-ਲੁਬਾਬ"],"explanation":"ਇਬਰਤਨਾਮਾ ਵਿੱਚ ਦਰਜ ਅੱਖੀਂ ਡਿੱਠੇ ਹਾਲ ਅਨੁਸਾਰ ਪਿੰਜਰਾ ਹਾਥੀ ਉੱਤੇ ਰੱਖਿਆ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/nineteenth-century-literature/prachin-panth-prakash/
  G("PGK-001-GAP-364","literature","Medium",3,
    {"stem":"Who wrote Prachin Panth Prakash?","options":["Giani Gian Singh","Bhai Santokh Singh","Sainapati","Ratan Singh Bhangu"],"explanation":"Ratan Singh Bhangu narrated Sikh history in Punjabi verse in this work."},
    {"stem":"प्राचीन पंथ प्रकाश किसने लिखा?","options":["ज्ञानी ज्ञान सिंह","भाई संतोख सिंह","सैनापति","रतन सिंह भंगू"],"explanation":"रतन सिंह भंगू ने इस ग्रंथ में पंजाबी कविता के माध्यम से सिख इतिहास लिखा।"},
    {"stem":"ਪ੍ਰਾਚੀਨ ਪੰਥ ਪ੍ਰਕਾਸ਼ ਕਿਸ ਨੇ ਲਿਖਿਆ?","options":["ਗਿਆਨੀ ਗਿਆਨ ਸਿੰਘ","ਭਾਈ ਸੰਤੋਖ ਸਿੰਘ","ਸੈਨਾਪਤੀ","ਰਤਨ ਸਿੰਘ ਭੰਗੂ"],"explanation":"ਰਤਨ ਸਿੰਘ ਭੰਗੂ ਨੇ ਇਸ ਗ੍ਰੰਥ ਵਿੱਚ ਸਿੱਖ ਇਤਿਹਾਸ ਪੰਜਾਬੀ ਕਵਿਤਾ ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖਿਆ।"}),
  // https://www.thesikhencyclopedia.com/literature-in-the-singh-sabha-movement/sri-guru-panth-prakash/
  G("PGK-001-GAP-365","literature","Hard",1,
    {"stem":"Who wrote the later Sri Guru Panth Prakash, distinct from Bhangu’s earlier chronicle?","options":["Ratan Singh Bhangu","Giani Gian Singh","Sainapati","Koer Singh"],"explanation":"Giani Gian Singh’s work covers the Sikh Gurus, Banda Singh Bahadur and the misls."},
    {"stem":"भंगू की रचना के बाद श्री गुरु पंथ प्रकाश नामक ग्रंथ किसने लिखा?","options":["रतन सिंह भंगू","ज्ञानी ज्ञान सिंह","सैनापति","कोइर सिंह"],"explanation":"ज्ञानी ज्ञान सिंह की रचना में सिख गुरुओं, बंदा सिंह बहादुर और मिसलों का इतिहास है।"},
    {"stem":"ਭੰਗੂ ਦੀ ਰਚਨਾ ਤੋਂ ਬਾਅਦ ਸ੍ਰੀ ਗੁਰੂ ਪੰਥ ਪ੍ਰਕਾਸ਼ ਨਾਂ ਦਾ ਗ੍ਰੰਥ ਕਿਸ ਨੇ ਲਿਖਿਆ?","options":["ਰਤਨ ਸਿੰਘ ਭੰਗੂ","ਗਿਆਨੀ ਗਿਆਨ ਸਿੰਘ","ਸੈਨਾਪਤੀ","ਕੋਇਰ ਸਿੰਘ"],"explanation":"ਗਿਆਨੀ ਗਿਆਨ ਸਿੰਘ ਦੀ ਰਚਨਾ ਵਿੱਚ ਸਿੱਖ ਗੁਰੂ ਸਾਹਿਬਾਨ, ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਤੇ ਮਿਸਲਾਂ ਦਾ ਇਤਿਹਾਸ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/sikh-mystics-and-traditional-scholars/santokh-singh-bhai/
  G("PGK-001-GAP-366","literature","Medium",1,
    {"stem":"Which work on Guru Nanak’s life did Bhai Santokh Singh complete in 1823?","options":["Sri Gur Sobha","Nanak Prakash","Gur Pratap Suraj Granth","Prachin Panth Prakash"],"explanation":"Nanak Prakash presents Guru Nanak’s life and teachings in verse."},
    {"stem":"भाई संतोख सिंह ने 1823 में गुरु नानक देव जी के जीवन पर कौन-सी रचना पूरी की?","options":["श्री गुर सोभा","नानक प्रकाश","गुर प्रताप सूरज ग्रंथ","प्राचीन पंथ प्रकाश"],"explanation":"नानक प्रकाश में गुरु नानक देव जी के जीवन और उपदेशों का वर्णन कविता में है।"},
    {"stem":"ਭਾਈ ਸੰਤੋਖ ਸਿੰਘ ਨੇ 1823 ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਜੀਵਨ ਬਾਰੇ ਕਿਹੜੀ ਰਚਨਾ ਪੂਰੀ ਕੀਤੀ?","options":["ਸ੍ਰੀ ਗੁਰ ਸੋਭਾ","ਨਾਨਕ ਪ੍ਰਕਾਸ਼","ਗੁਰ ਪ੍ਰਤਾਪ ਸੂਰਜ ਗ੍ਰੰਥ","ਪ੍ਰਾਚੀਨ ਪੰਥ ਪ੍ਰਕਾਸ਼"],"explanation":"ਨਾਨਕ ਪ੍ਰਕਾਸ਼ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਜੀਵਨ ਤੇ ਉਪਦੇਸ਼ਾਂ ਦਾ ਵਰਣਨ ਕਵਿਤਾ ਦੇ ਰੂਪ ਵਿੱਚ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/philosophy/gur-partap-suraj-granth/
  G("PGK-001-GAP-367","literature","Medium",0,
    {"stem":"In which year did Bhai Santokh Singh complete Gur Pratap Suraj Granth?","options":["1843","1823","1833","1853"],"explanation":"The work, a verse history in Braj, was completed in 1843."},
    {"stem":"भाई संतोख सिंह ने गुर प्रताप सूरज ग्रंथ किस वर्ष पूरा किया?","options":["1843","1823","1833","1853"],"explanation":"ब्रजभाषा में लिखा गया यह ऐतिहासिक काव्य 1843 में पूरा हुआ।"},
    {"stem":"ਭਾਈ ਸੰਤੋਖ ਸਿੰਘ ਨੇ ਗੁਰ ਪ੍ਰਤਾਪ ਸੂਰਜ ਗ੍ਰੰਥ ਕਿਹੜੇ ਸਾਲ ਪੂਰਾ ਕੀਤਾ?","options":["1843","1823","1833","1853"],"explanation":"ਬ੍ਰਜ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖਿਆ ਇਹ ਇਤਿਹਾਸਕ ਕਾਵਿ 1843 ਵਿੱਚ ਪੂਰਾ ਹੋਇਆ।"}),
  // https://www.thesikhencyclopedia.com/muslims-rulers-and-sufi-saints/rai-bular/
  G("PGK-001-GAP-368","gurus","Medium",0,
    {"stem":"Who was the local chief of Rai Bhoi di Talwandi when Guru Nanak was born?","options":["Rai Bular","Daulat Khan Lodi","Malik Bhago","Bhai Jai Ram"],"explanation":"Rai Bular of the Bhatti clan was the chief of Talwandi in 1469."},
    {"stem":"गुरु नानक देव जी के जन्म के समय राय भोए दी तलवंडी का मुखिया कौन था?","options":["राय बुलार","दौलत ख़ान लोदी","मलिक भागो","भाई जय राम जी"],"explanation":"1469 में भट्टी वंश के राय बुलार तलवंडी के मुखिया थे।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਜਨਮ ਵੇਲੇ ਰਾਇ ਭੋਇ ਦੀ ਤਲਵੰਡੀ ਦਾ ਮੁਖੀ ਕੌਣ ਸੀ?","options":["ਰਾਇ ਬੁਲਾਰ","ਦੌਲਤ ਖ਼ਾਨ ਲੋਧੀ","ਮਲਿਕ ਭਾਗੋ","ਭਾਈ ਜੈ ਰਾਮ ਜੀ"],"explanation":"1469 ਵਿੱਚ ਭੱਟੀ ਖ਼ਾਨਦਾਨ ਦੇ ਰਾਇ ਬੁਲਾਰ ਤਲਵੰਡੀ ਦੇ ਮੁਖੀ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/famous-sikh-personalities/lalo-bhai/
  G("PGK-001-GAP-369","gurus","Easy",1,
    {"stem":"According to the Janamsakhis, what was the occupation of Bhai Lalo, who hosted Guru Nanak at Saidpur?","options":["Weaver","Carpenter","Potter","Blacksmith"],"explanation":"Bhai Lalo earned his living by working with wood."},
    {"stem":"जनमसाखियों के अनुसार सैदपुर में गुरु नानक देव जी को अपने घर ठहराने वाले भाई लालो जी का पेशा क्या था?","options":["बुनकर","बढ़ई","कुम्हार","लोहार"],"explanation":"भाई लालो जी लकड़ी का काम करके आजीविका कमाते थे।"},
    {"stem":"ਜਨਮਸਾਖੀਆਂ ਅਨੁਸਾਰ ਸੈਦਪੁਰ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੂੰ ਆਪਣੇ ਘਰ ਠਹਿਰਾਉਣ ਵਾਲੇ ਭਾਈ ਲਾਲੋ ਜੀ ਕੀ ਕੰਮ ਕਰਦੇ ਸਨ?","options":["ਜੁਲਾਹਾ","ਤਰਖਾਣ","ਘੁਮਿਆਰ","ਲੁਹਾਰ"],"explanation":"ਭਾਈ ਲਾਲੋ ਜੀ ਲੱਕੜ ਦਾ ਕੰਮ ਕਰ ਕੇ ਰੋਜ਼ੀ ਕਮਾਉਂਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/hindu-bhagats-and-poets-and-punjabi-officials/bhago-malik/
  G("PGK-001-GAP-370","gurus","Easy",3,
    {"stem":"In the sakhi about honest earnings, whose feast did Guru Nanak decline while staying with Bhai Lalo?","options":["Rai Bular","Daulat Khan Lodi","Bhai Mool Chand","Malik Bhago"],"explanation":"The sakhi contrasts Malik Bhago’s feast with the bread Bhai Lalo earned through his own labour."},
    {"stem":"ईमानदारी की कमाई वाली साखी में गुरु नानक देव जी ने भाई लालो जी के घर ठहरते समय किसका भोज अस्वीकार किया था?","options":["राय बुलार","दौलत ख़ान लोदी","भाई मूल चंद जी","मलिक भागो"],"explanation":"इस साखी में मलिक भागो के भोज की तुलना भाई लालो जी की मेहनत की रोटी से की गई है।"},
    {"stem":"ਹੱਕ ਦੀ ਕਮਾਈ ਵਾਲੀ ਸਾਖੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਭਾਈ ਲਾਲੋ ਜੀ ਦੇ ਘਰ ਠਹਿਰਿਆਂ ਕਿਸ ਦਾ ਭੋਜਨ ਛਕਣ ਤੋਂ ਇਨਕਾਰ ਕੀਤਾ ਸੀ?","options":["ਰਾਇ ਬੁਲਾਰ","ਦੌਲਤ ਖ਼ਾਨ ਲੋਧੀ","ਭਾਈ ਮੂਲ ਚੰਦ ਜੀ","ਮਲਿਕ ਭਾਗੋ"],"explanation":"ਇਸ ਸਾਖੀ ਵਿੱਚ ਮਲਿਕ ਭਾਗੋ ਦੇ ਪਕਵਾਨਾਂ ਤੇ ਭਾਈ ਲਾਲੋ ਜੀ ਦੀ ਕਿਰਤ ਦੀ ਰੋਟੀ ਦਾ ਫ਼ਰਕ ਸਮਝਾਇਆ ਗਿਆ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/oankaru/
  G("PGK-001-GAP-371","gurus","Medium",1,
    {"stem":"In which raga is Guru Nanak’s Dakhani Oankar composed?","options":["Gauri","Ramkali","Asa","Bilaval"],"explanation":"Dakhani Oankar appears in the Ramkali section of Sri Guru Granth Sahib."},
    {"stem":"गुरु नानक देव जी की बाणी दखणी ओअंकार किस राग में है?","options":["गौड़ी","रामकली","आसा","बिलावल"],"explanation":"श्री गुरु ग्रंथ साहिब में दखणी ओअंकार राग रामकली के अंतर्गत है।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਬਾਣੀ ਦਖਣੀ ਓਅੰਕਾਰ ਕਿਹੜੇ ਰਾਗ ਵਿੱਚ ਹੈ?","options":["ਗਉੜੀ","ਰਾਮਕਲੀ","ਆਸਾ","ਬਿਲਾਵਲ"],"explanation":"ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਦਖਣੀ ਓਅੰਕਾਰ ਰਾਗ ਰਾਮਕਲੀ ਅਧੀਨ ਦਰਜ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/thiti/
  G("PGK-001-GAP-372","gurus","Hard",2,
    {"stem":"In which ragas are the Thiti compositions of Guru Nanak and Guru Arjan respectively?","options":["Gauri — Bilaval","Ramkali — Suhi","Bilaval — Gauri","Suhi — Ramkali"],"explanation":"Guru Nanak’s Thiti is in Bilaval and Guru Arjan’s in Gauri."},
    {"stem":"गुरु नानक देव जी और गुरु अर्जन देव जी की थिति बाणियाँ क्रमशः किन रागों में हैं?","options":["गौड़ी — बिलावल","रामकली — सूही","बिलावल — गौड़ी","सूही — रामकली"],"explanation":"गुरु नानक देव जी की थिति बिलावल में और गुरु अर्जन देव जी की गौड़ी में है।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਅਤੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਥਿਤੀ ਬਾਣੀ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਰਾਗਾਂ ਵਿੱਚ ਹੈ?","options":["ਗਉੜੀ — ਬਿਲਾਵਲ","ਰਾਮਕਲੀ — ਸੂਹੀ","ਬਿਲਾਵਲ — ਗਉੜੀ","ਸੂਹੀ — ਰਾਮਕਲੀ"],"explanation":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਥਿਤੀ ਬਿਲਾਵਲ ਵਿੱਚ ਅਤੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਗਉੜੀ ਵਿੱਚ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/famous-sikh-personalities/mardana-bhai/
  G("PGK-001-GAP-373","gurus","Hard",1,
    {"stem":"According to the traditional account, where did Mehta Kalu send Bhai Mardana to enquire about Guru Nanak’s well-being?","options":["Kartarpur","Sultanpur Lodhi","Eminabad","Goindwal Sahib"],"explanation":"Bhai Mardana went from Talwandi to Sultanpur Lodhi, where Guru Nanak was then living."},
    {"stem":"परंपरागत विवरण के अनुसार मेहता कालू जी ने गुरु नानक देव जी की कुशलता जानने के लिए भाई मरदाना जी को कहाँ भेजा?","options":["करतारपुर","सुल्तानपुर लोधी","एमनाबाद","गोइंदवाल साहिब"],"explanation":"भाई मरदाना जी तलवंडी से सुल्तानपुर लोधी गए, जहाँ तब गुरु नानक देव जी रहते थे।"},
    {"stem":"ਸਾਖੀ ਅਨੁਸਾਰ ਮਹਿਤਾ ਕਾਲੂ ਜੀ ਨੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਸੁੱਖ-ਸਾਂਦ ਪੁੱਛਣ ਲਈ ਭਾਈ ਮਰਦਾਨਾ ਜੀ ਨੂੰ ਕਿੱਥੇ ਭੇਜਿਆ?","options":["ਕਰਤਾਰਪੁਰ","ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ","ਐਮਨਾਬਾਦ","ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ"],"explanation":"ਭਾਈ ਮਰਦਾਨਾ ਜੀ ਤਲਵੰਡੀ ਤੋਂ ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ ਗਏ ਜਿੱਥੇ ਉਸ ਵੇਲੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਰਹਿੰਦੇ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-374","gurus","Medium",3,
    {"stem":"In which year was Guru Angad born?","options":["1479","1534","1539","1504"],"explanation":"Guru Angad was born at Matte Di Sarai in 1504."},
    {"stem":"गुरु अंगद देव जी का जन्म किस वर्ष हुआ था?","options":["1479","1534","1539","1504"],"explanation":"गुरु अंगद देव जी का जन्म 1504 में मत्ते दी सराय में हुआ था।"},
    {"stem":"ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦਾ ਜਨਮ ਕਿਹੜੇ ਸਾਲ ਹੋਇਆ ਸੀ?","options":["1479","1534","1539","1504"],"explanation":"ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦਾ ਜਨਮ 1504 ਵਿੱਚ ਮੱਤੇ ਦੀ ਸਰਾਂ ਵਿਖੇ ਹੋਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-375","gurus","Medium",0,
    {"stem":"Who was Guru Angad’s father?","options":["Bhai Pheru Mal","Baba Tej Bhan","Baba Hari Das","Mehta Kalu"],"explanation":"His father, Bhai Pheru Mal, was a trader from Matte Di Sarai."},
    {"stem":"गुरु अंगद देव जी के पिता कौन थे?","options":["भाई फेरू मल जी","बाबा तेज भान जी","बाबा हरि दास जी","मेहता कालू जी"],"explanation":"उनके पिता भाई फेरू मल जी मत्ते दी सराय के व्यापारी थे।"},
    {"stem":"ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦੇ ਪਿਤਾ ਕੌਣ ਸਨ?","options":["ਭਾਈ ਫੇਰੂ ਮੱਲ ਜੀ","ਬਾਬਾ ਤੇਜ ਭਾਨ ਜੀ","ਬਾਬਾ ਹਰੀ ਦਾਸ ਜੀ","ਮਹਿਤਾ ਕਾਲੂ ਜੀ"],"explanation":"ਉਨ੍ਹਾਂ ਦੇ ਪਿਤਾ ਭਾਈ ਫੇਰੂ ਮੱਲ ਜੀ ਮੱਤੇ ਦੀ ਸਰਾਂ ਦੇ ਵਪਾਰੀ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-376","gurus","Medium",1,
    {"stem":"Before meeting Guru Nanak, where did Bhai Lehna lead a group of pilgrims each year?","options":["Haridwar","Jwalamukhi","Kurukshetra","Mathura"],"explanation":"On one such journey to Jwalamukhi, Bhai Lehna stopped at Kartarpur to meet Guru Nanak."},
    {"stem":"गुरु नानक देव जी से मिलने से पहले भाई लहणा जी हर साल तीर्थयात्रियों का जत्था कहाँ ले जाते थे?","options":["हरिद्वार","ज्वालामुखी","कुरुक्षेत्र","मथुरा"],"explanation":"ज्वालामुखी की एक ऐसी ही यात्रा के दौरान भाई लहणा जी गुरु नानक देव जी से मिलने करतारपुर रुके।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੂੰ ਮਿਲਣ ਤੋਂ ਪਹਿਲਾਂ ਭਾਈ ਲਹਿਣਾ ਜੀ ਹਰ ਸਾਲ ਸ਼ਰਧਾਲੂਆਂ ਦਾ ਜਥਾ ਕਿੱਥੇ ਲੈ ਕੇ ਜਾਂਦੇ ਸਨ?","options":["ਹਰਿਦੁਆਰ","ਜਵਾਲਾਮੁਖੀ","ਕੁਰੂਕਸ਼ੇਤਰ","ਮਥੁਰਾ"],"explanation":"ਜਵਾਲਾਮੁਖੀ ਦੀ ਅਜਿਹੀ ਹੀ ਇੱਕ ਯਾਤਰਾ ਵੇਲੇ ਭਾਈ ਲਹਿਣਾ ਜੀ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੂੰ ਮਿਲਣ ਲਈ ਕਰਤਾਰਪੁਰ ਰੁਕੇ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-377","gurus","Medium",2,
    {"stem":"Which pair names the daughters of Guru Angad and Mata Khivi?","options":["Bibi Dani — Bibi Bhani","Bibi Amro — Bibi Dani","Bibi Amro — Bibi Anokhi","Bibi Bhani — Bibi Anokhi"],"explanation":"Their daughters were Bibi Amro and Bibi Anokhi. Their sons were Dasu and Datu."},
    {"stem":"गुरु अंगद देव जी और माता खीवी जी की बेटियाँ कौन थीं?","options":["बीबी दानी जी — बीबी भानी जी","बीबी अमरो जी — बीबी दानी जी","बीबी अमरो जी — बीबी अनोखी जी","बीबी भानी जी — बीबी अनोखी जी"],"explanation":"बीबी अमरो जी और बीबी अनोखी जी उनकी बेटियाँ थीं। दासू और दातू उनके पुत्र थे।"},
    {"stem":"ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਤੇ ਮਾਤਾ ਖੀਵੀ ਜੀ ਦੀਆਂ ਧੀਆਂ ਕੌਣ ਸਨ?","options":["ਬੀਬੀ ਦਾਨੀ ਜੀ — ਬੀਬੀ ਭਾਨੀ ਜੀ","ਬੀਬੀ ਅਮਰੋ ਜੀ — ਬੀਬੀ ਦਾਨੀ ਜੀ","ਬੀਬੀ ਅਮਰੋ ਜੀ — ਬੀਬੀ ਅਨੋਖੀ ਜੀ","ਬੀਬੀ ਭਾਨੀ ਜੀ — ਬੀਬੀ ਅਨੋਖੀ ਜੀ"],"explanation":"ਬੀਬੀ ਅਮਰੋ ਜੀ ਤੇ ਬੀਬੀ ਅਨੋਖੀ ਜੀ ਉਨ੍ਹਾਂ ਦੀਆਂ ਧੀਆਂ ਸਨ। ਦਾਸੂ ਤੇ ਦਾਤੂ ਉਨ੍ਹਾਂ ਦੇ ਪੁੱਤਰ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sikh-gurus/angad-dev-guru/
  G("PGK-001-GAP-378","gurus","Medium",1,
    {"stem":"According to Sikh tradition, which Mughal ruler visited Guru Angad at Khadur Sahib?","options":["Babur","Humayun","Akbar","Jahangir"],"explanation":"The account describes Humayun seeking Guru Angad’s blessing at Khadur Sahib."},
    {"stem":"सिख परंपरा के अनुसार कौन-सा मुग़ल शासक खडूर साहिब में गुरु अंगद देव जी से मिलने आया था?","options":["बाबर","हुमायूँ","अकबर","जहाँगीर"],"explanation":"इस प्रसंग में हुमायूँ के खडूर साहिब आकर गुरु अंगद देव जी से आशीर्वाद लेने का वर्णन है।"},
    {"stem":"ਸਿੱਖ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਕਿਹੜਾ ਮੁਗ਼ਲ ਬਾਦਸ਼ਾਹ ਖਡੂਰ ਸਾਹਿਬ ਵਿਖੇ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੂੰ ਮਿਲਣ ਆਇਆ ਸੀ?","options":["ਬਾਬਰ","ਹਮਾਯੂੰ","ਅਕਬਰ","ਜਹਾਂਗੀਰ"],"explanation":"ਇਸ ਸਾਖੀ ਵਿੱਚ ਹਮਾਯੂੰ ਦੇ ਖਡੂਰ ਸਾਹਿਬ ਆ ਕੇ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਤੋਂ ਅਸ਼ੀਰਵਾਦ ਲੈਣ ਦਾ ਜ਼ਿਕਰ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sikh-gurus/angad-dev-guru/
  G("PGK-001-GAP-379","gurus","Medium",1,
    {"stem":"How many saloks of Guru Angad are included in Sri Guru Granth Sahib?","options":["57","63","40","38"],"explanation":"His 63 saloks appear in several Vars rather than in a single collection."},
    {"stem":"श्री गुरु ग्रंथ साहिब में गुरु अंगद देव जी के कितने सलोक हैं?","options":["57","63","40","38"],"explanation":"उनके 63 सलोक अलग-अलग वारों में दर्ज हैं।"},
    {"stem":"ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦੇ ਕਿੰਨੇ ਸਲੋਕ ਦਰਜ ਹਨ?","options":["57","63","40","38"],"explanation":"ਉਨ੍ਹਾਂ ਦੇ 63 ਸਲੋਕ ਵੱਖ-ਵੱਖ ਵਾਰਾਂ ਵਿੱਚ ਦਰਜ ਹਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-380","gurus","Medium",0,
    {"stem":"In which year was Guru Amar Das born?","options":["1479","1469","1504","1534"],"explanation":"Guru Amar Das was born at Basarke Gillan in 1479."},
    {"stem":"गुरु अमर दास जी का जन्म किस वर्ष हुआ था?","options":["1479","1469","1504","1534"],"explanation":"गुरु अमर दास जी का जन्म 1479 में बासरके गिल्लां में हुआ था।"},
    {"stem":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦਾ ਜਨਮ ਕਿਹੜੇ ਸਾਲ ਹੋਇਆ ਸੀ?","options":["1479","1469","1504","1534"],"explanation":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦਾ ਜਨਮ 1479 ਵਿੱਚ ਬਾਸਰਕੇ ਗਿੱਲਾਂ ਵਿਖੇ ਹੋਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-381","gurus","Medium",2,
    {"stem":"Who was the father of Guru Amar Das?","options":["Bhai Pheru Mal","Baba Hari Das","Baba Tej Bhan","Bhai Mool Chand"],"explanation":"Baba Tej Bhan belonged to the Bhalla family of Basarke Gillan."},
    {"stem":"गुरु अमर दास जी के पिता कौन थे?","options":["भाई फेरू मल जी","बाबा हरि दास जी","बाबा तेज भान जी","भाई मूल चंद जी"],"explanation":"बाबा तेज भान जी बासरके गिल्लां के भल्ला परिवार से थे।"},
    {"stem":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦੇ ਪਿਤਾ ਕੌਣ ਸਨ?","options":["ਭਾਈ ਫੇਰੂ ਮੱਲ ਜੀ","ਬਾਬਾ ਹਰੀ ਦਾਸ ਜੀ","ਬਾਬਾ ਤੇਜ ਭਾਨ ਜੀ","ਭਾਈ ਮੂਲ ਚੰਦ ਜੀ"],"explanation":"ਬਾਬਾ ਤੇਜ ਭਾਨ ਜੀ ਬਾਸਰਕੇ ਗਿੱਲਾਂ ਦੇ ਭੱਲਾ ਪਰਿਵਾਰ ਵਿੱਚੋਂ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-382","gurus","Medium",3,
    {"stem":"Who was the wife of Guru Amar Das?","options":["Mata Khivi","Mata Ganga","Mata Gujri","Mata Mansa Devi"],"explanation":"Guru Amar Das and Mata Mansa Devi were the parents of Bibi Bhani."},
    {"stem":"गुरु अमर दास जी की पत्नी कौन थीं?","options":["माता खीवी जी","माता गंगा जी","माता गुजरी जी","माता मनसा देवी जी"],"explanation":"बीबी भानी जी गुरु अमर दास जी और माता मनसा देवी जी की पुत्री थीं।"},
    {"stem":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦੀ ਪਤਨੀ ਕੌਣ ਸਨ?","options":["ਮਾਤਾ ਖੀਵੀ ਜੀ","ਮਾਤਾ ਗੰਗਾ ਜੀ","ਮਾਤਾ ਗੁਜਰੀ ਜੀ","ਮਾਤਾ ਮਨਸਾ ਦੇਵੀ ਜੀ"],"explanation":"ਬੀਬੀ ਭਾਨੀ ਜੀ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਤੇ ਮਾਤਾ ਮਨਸਾ ਦੇਵੀ ਜੀ ਦੀ ਧੀ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/mohan-baba/
  G("PGK-001-GAP-383","gurus","Hard",3,
    {"stem":"Which son of Guru Amar Das is remembered as the custodian of the Goindwal Pothis?","options":["Baba Mohri","Prithi Chand","Mahadev","Baba Mohan"],"explanation":"Baba Mohan, the elder son, preserved these early collections of Gurbani."},
    {"stem":"गोइंदवाल की पोथियों की देखभाल गुरु अमर दास जी के किस पुत्र ने की थी?","options":["बाबा मोहरी जी","पृथी चंद","महादेव","बाबा मोहन जी"],"explanation":"उनके बड़े पुत्र बाबा मोहन जी ने गुरबाणी के इन शुरुआती संग्रहों को सँभाला।"},
    {"stem":"ਗੋਇੰਦਵਾਲ ਦੀਆਂ ਪੋਥੀਆਂ ਦੀ ਸੰਭਾਲ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦੇ ਕਿਹੜੇ ਪੁੱਤਰ ਨੇ ਕੀਤੀ ਸੀ?","options":["ਬਾਬਾ ਮੋਹਰੀ ਜੀ","ਪ੍ਰਿਥੀ ਚੰਦ","ਮਹਾਦੇਵ","ਬਾਬਾ ਮੋਹਨ ਜੀ"],"explanation":"ਉਨ੍ਹਾਂ ਦੇ ਵੱਡੇ ਪੁੱਤਰ ਬਾਬਾ ਮੋਹਨ ਜੀ ਨੇ ਗੁਰਬਾਣੀ ਦੇ ਇਨ੍ਹਾਂ ਮੁੱਢਲੇ ਸੰਗ੍ਰਹਿਆਂ ਦੀ ਸੰਭਾਲ ਕੀਤੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-384","gurus","Easy",3,
    {"stem":"What did Guru Amar Das require visitors to do before meeting him at Goindwal?","options":["Offering a tithe","Copying hymns","Completing a pilgrimage","Eating together"],"explanation":"The rule of pangat before sangat required everyone to share a meal as equals."},
    {"stem":"गोइंदवाल में गुरु अमर दास जी से मिलने से पहले आगंतुकों को क्या करना होता था?","options":["दसवंध भेंट करना","बाणी की नकल लिखना","तीर्थयात्रा पूरी करना","साथ बैठकर लंगर छकना"],"explanation":"‘पहले पंगत, फिर संगत’ के अनुसार सभी लोग बराबरी से बैठकर लंगर छकते थे।"},
    {"stem":"ਗੋਇੰਦਵਾਲ ਵਿੱਚ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੂੰ ਮਿਲਣ ਤੋਂ ਪਹਿਲਾਂ ਸੰਗਤਾਂ ਲਈ ਕੀ ਕਰਨਾ ਜ਼ਰੂਰੀ ਸੀ?","options":["ਦਸਵੰਧ ਭੇਟ ਕਰਨਾ","ਬਾਣੀ ਦਾ ਉਤਾਰਾ ਕਰਨਾ","ਤੀਰਥ ਯਾਤਰਾ ਪੂਰੀ ਕਰਨੀ","ਇਕੱਠੇ ਬੈਠ ਕੇ ਲੰਗਰ ਛਕਣਾ"],"explanation":"‘ਪਹਿਲਾਂ ਪੰਗਤ, ਫਿਰ ਸੰਗਤ’ ਅਨੁਸਾਰ ਸਾਰੇ ਲੋਕ ਬਰਾਬਰ ਬੈਠ ਕੇ ਲੰਗਰ ਛਕਦੇ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-385","gurus","Medium",3,
    {"stem":"Where did Guru Amar Das pass away in 1574?","options":["Khadur Sahib","Kartarpur","Amritsar","Goindwal Sahib"],"explanation":"He passed away at Goindwal after entrusting the Guruship to Guru Ram Das."},
    {"stem":"गुरु अमर दास जी 1574 में कहाँ ज्योति जोत समाए?","options":["खडूर साहिब","करतारपुर","अमृतसर","गोइंदवाल साहिब"],"explanation":"गुरु राम दास जी को गुरु गद्दी सौंपने के बाद वे गोइंदवाल साहिब में ज्योति जोत समाए।"},
    {"stem":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ 1574 ਵਿੱਚ ਕਿੱਥੇ ਜੋਤੀ ਜੋਤ ਸਮਾਏ?","options":["ਖਡੂਰ ਸਾਹਿਬ","ਕਰਤਾਰਪੁਰ","ਅੰਮ੍ਰਿਤਸਰ","ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ"],"explanation":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਸੌਂਪਣ ਪਿੱਛੋਂ ਉਹ ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ ਵਿਖੇ ਜੋਤੀ ਜੋਤ ਸਮਾਏ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-386","gurus","Medium",2,
    {"stem":"In which year was Guru Ram Das born?","options":["1504","1539","1534","1552"],"explanation":"Guru Ram Das was born at Chuna Mandi in Lahore in 1534."},
    {"stem":"गुरु राम दास जी का जन्म किस वर्ष हुआ था?","options":["1504","1539","1534","1552"],"explanation":"गुरु राम दास जी का जन्म 1534 में लाहौर के चूना मंडी इलाके में हुआ था।"},
    {"stem":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦਾ ਜਨਮ ਕਿਹੜੇ ਸਾਲ ਹੋਇਆ ਸੀ?","options":["1504","1539","1534","1552"],"explanation":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦਾ ਜਨਮ 1534 ਵਿੱਚ ਲਾਹੌਰ ਦੀ ਚੂਨਾ ਮੰਡੀ ਵਿਖੇ ਹੋਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-387","gurus","Medium",3,
    {"stem":"Who was the father of Guru Ram Das?","options":["Baba Tej Bhan","Bhai Pheru Mal","Bhai Jai Ram","Baba Hari Das"],"explanation":"Baba Hari Das belonged to the Sodhi family of Lahore."},
    {"stem":"गुरु राम दास जी के पिता कौन थे?","options":["बाबा तेज भान जी","भाई फेरू मल जी","भाई जय राम जी","बाबा हरि दास जी"],"explanation":"बाबा हरि दास जी लाहौर के सोढी परिवार से थे।"},
    {"stem":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦੇ ਪਿਤਾ ਕੌਣ ਸਨ?","options":["ਬਾਬਾ ਤੇਜ ਭਾਨ ਜੀ","ਭਾਈ ਫੇਰੂ ਮੱਲ ਜੀ","ਭਾਈ ਜੈ ਰਾਮ ਜੀ","ਬਾਬਾ ਹਰੀ ਦਾਸ ਜੀ"],"explanation":"ਬਾਬਾ ਹਰੀ ਦਾਸ ਜੀ ਲਾਹੌਰ ਦੇ ਸੋਢੀ ਪਰਿਵਾਰ ਵਿੱਚੋਂ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-388","gurus","Easy",2,
    {"stem":"Which daughter of Guru Amar Das married Bhai Jetha, later known as Guru Ram Das?","options":["Bibi Dani","Bibi Amro","Bibi Bhani","Bibi Anokhi"],"explanation":"Bibi Bhani married Bhai Jetha. Their youngest son was Guru Arjan."},
    {"stem":"गुरु अमर दास जी की किस बेटी का विवाह भाई जेठा जी से हुआ, जो आगे चलकर गुरु राम दास जी कहलाए?","options":["बीबी दानी जी","बीबी अमरो जी","बीबी भानी जी","बीबी अनोखी जी"],"explanation":"बीबी भानी जी का विवाह भाई जेठा जी से हुआ। गुरु अर्जन देव जी उनके सबसे छोटे पुत्र थे।"},
    {"stem":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਦੀ ਕਿਹੜੀ ਧੀ ਦਾ ਵਿਆਹ ਭਾਈ ਜੇਠਾ ਜੀ ਨਾਲ ਹੋਇਆ ਜੋ ਬਾਅਦ ਵਿੱਚ ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਅਖਵਾਏ?","options":["ਬੀਬੀ ਦਾਨੀ ਜੀ","ਬੀਬੀ ਅਮਰੋ ਜੀ","ਬੀਬੀ ਭਾਨੀ ਜੀ","ਬੀਬੀ ਅਨੋਖੀ ਜੀ"],"explanation":"ਬੀਬੀ ਭਾਨੀ ਜੀ ਦਾ ਵਿਆਹ ਭਾਈ ਜੇਠਾ ਜੀ ਨਾਲ ਹੋਇਆ। ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਉਨ੍ਹਾਂ ਦੇ ਸਭ ਤੋਂ ਛੋਟੇ ਪੁੱਤਰ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-389","gurus","Hard",2,
    {"stem":"Besides Tung and Gilwali, from which village did Guru Ram Das obtain land for Ramdaspur, according to the SGPC?","options":["Basarke","Wadali","Gumtala","Khadur"],"explanation":"The account names the landholders of Tung, Gilwali and Gumtala."},
    {"stem":"शिरोमणि गुरुद्वारा प्रबंधक कमेटी के अनुसार गुरु राम दास जी ने तुंग और गिलवाली के अलावा किस गाँव से रामदासपुर के लिए भूमि खरीदी?","options":["बासरके","वडाली","गुमटाला","खडूर"],"explanation":"इस विवरण में तुंग, गिलवाली और गुमटाला के ज़मींदारों का ज़िक्र है।"},
    {"stem":"ਸ਼੍ਰੋਮਣੀ ਗੁਰਦੁਆਰਾ ਪ੍ਰਬੰਧਕ ਕਮੇਟੀ ਅਨੁਸਾਰ ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਨੇ ਤੁੰਗ ਤੇ ਗਿੱਲਵਾਲੀ ਤੋਂ ਇਲਾਵਾ ਕਿਹੜੇ ਪਿੰਡ ਤੋਂ ਰਾਮਦਾਸਪੁਰ ਲਈ ਜ਼ਮੀਨ ਖ਼ਰੀਦੀ?","options":["ਬਾਸਰਕੇ","ਵਡਾਲੀ","ਗੁੰਮਟਾਲਾ","ਖਡੂਰ"],"explanation":"ਇਸ ਵੇਰਵੇ ਵਿੱਚ ਤੁੰਗ, ਗਿੱਲਵਾਲੀ ਤੇ ਗੁੰਮਟਾਲਾ ਦੇ ਜ਼ਮੀਨ ਮਾਲਕਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/ghorian/
  G("PGK-001-GAP-390","gurus","Medium",2,
    {"stem":"In which raga are the Ghorian of Guru Ram Das composed?","options":["Suhi","Gauri","Vadhans","Ramkali"],"explanation":"These hymns in Vadhans draw on the Punjabi wedding songs known as Ghorian."},
    {"stem":"गुरु राम दास जी की घोड़ियाँ किस राग में रची गई हैं?","options":["सूही","गौड़ी","वडहंस","रामकली"],"explanation":"राग वडहंस की इस बाणी में पंजाबी विवाह गीतों की शैली अपनाई गई है।"},
    {"stem":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦੀਆਂ ਘੋੜੀਆਂ ਕਿਹੜੇ ਰਾਗ ਵਿੱਚ ਹਨ?","options":["ਸੂਹੀ","ਗਉੜੀ","ਵਡਹੰਸ","ਰਾਮਕਲੀ"],"explanation":"ਰਾਗ ਵਡਹੰਸ ਦੀ ਇਸ ਬਾਣੀ ਵਿੱਚ ਵਿਆਹ ਵੇਲੇ ਗਾਈਆਂ ਜਾਂਦੀਆਂ ਘੋੜੀਆਂ ਦੀ ਸ਼ੈਲੀ ਵਰਤੀ ਗਈ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-391","gurus","Medium",1,
    {"stem":"Which period corresponds to the Guruship of Guru Ram Das?","options":["1552–1574","1574–1581","1581–1606","1539–1552"],"explanation":"Guru Ram Das succeeded Guru Amar Das in 1574. Guru Arjan succeeded him in 1581."},
    {"stem":"गुरु राम दास जी किस अवधि में गुरु गद्दी पर रहे?","options":["1552–1574","1574–1581","1581–1606","1539–1552"],"explanation":"1574 में गुरु अमर दास जी के बाद गुरु राम दास जी को गुरु गद्दी मिली। 1581 में गुरु अर्जन देव जी उनके उत्तराधिकारी बने।"},
    {"stem":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਕਿਹੜੇ ਸਮੇਂ ਦੌਰਾਨ ਗੁਰਗੱਦੀ ’ਤੇ ਰਹੇ?","options":["1552–1574","1574–1581","1581–1606","1539–1552"],"explanation":"1574 ਵਿੱਚ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਤੋਂ ਬਾਅਦ ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਮਿਲੀ। 1581 ਵਿੱਚ ਉਨ੍ਹਾਂ ਤੋਂ ਬਾਅਦ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਮਿਲੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-arjan-sahib/
  G("PGK-001-GAP-392","gurus","Medium",1,
    {"stem":"In which year was Guru Arjan born?","options":["1534","1563","1552","1574"],"explanation":"Guru Arjan was born at Goindwal Sahib in 1563."},
    {"stem":"गुरु अर्जन देव जी का जन्म किस वर्ष हुआ था?","options":["1534","1563","1552","1574"],"explanation":"गुरु अर्जन देव जी का जन्म 1563 में गोइंदवाल साहिब में हुआ था।"},
    {"stem":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦਾ ਜਨਮ ਕਿਹੜੇ ਸਾਲ ਹੋਇਆ ਸੀ?","options":["1534","1563","1552","1574"],"explanation":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦਾ ਜਨਮ 1563 ਵਿੱਚ ਗੋਇੰਦਵਾਲ ਸਾਹਿਬ ਵਿਖੇ ਹੋਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-arjan-sahib/
  G("PGK-001-GAP-393","gurus","Medium",2,
    {"stem":"Which town near Goindwal did Guru Arjan found and develop around a large sarovar?","options":["Amritsar","Kiratpur Sahib","Tarn Taran","Anandpur Sahib"],"explanation":"Guru Arjan founded Tarn Taran and had a sarovar excavated there."},
    {"stem":"गुरु अर्जन देव जी ने गोइंदवाल के पास कौन-सा नगर बसाकर वहाँ एक बड़ा सरोवर बनवाया?","options":["अमृतसर","कीरतपुर साहिब","तरन तारन","आनंदपुर साहिब"],"explanation":"गुरु अर्जन देव जी ने तरन तारन बसाया और वहाँ सरोवर खुदवाया।"},
    {"stem":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਗੋਇੰਦਵਾਲ ਨੇੜੇ ਕਿਹੜਾ ਨਗਰ ਵਸਾ ਕੇ ਉੱਥੇ ਵੱਡਾ ਸਰੋਵਰ ਬਣਵਾਇਆ?","options":["ਅੰਮ੍ਰਿਤਸਰ","ਕੀਰਤਪੁਰ ਸਾਹਿਬ","ਤਰਨ ਤਾਰਨ","ਅਨੰਦਪੁਰ ਸਾਹਿਬ"],"explanation":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਤਰਨ ਤਾਰਨ ਵਸਾਇਆ ਤੇ ਉੱਥੇ ਸਰੋਵਰ ਦੀ ਖੁਦਾਈ ਕਰਵਾਈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-arjan-sahib/
  G("PGK-001-GAP-394","gurus","Medium",3,
    {"stem":"Which two sarovars begun by Guru Ram Das were completed under Guru Arjan?","options":["Ramsar — Kaulsar","Santokhsar — Bibeksar","Kaulsar — Bibeksar","Santokhsar — Amrit Sarovar"],"explanation":"The work on Santokhsar and the Amrit Sarovar continued across the two Guruships."},
    {"stem":"गुरु राम दास जी के समय शुरू हुए किन दो सरोवरों का काम गुरु अर्जन देव जी ने पूरा करवाया?","options":["रामसर — कौलसर","संतोखसर — बिबेकसर","कौलसर — बिबेकसर","संतोखसर — अमृत सरोवर"],"explanation":"संतोखसर और अमृत सरोवर का काम दोनों गुरुओं के समय चला।"},
    {"stem":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦੇ ਸਮੇਂ ਸ਼ੁਰੂ ਹੋਏ ਕਿਹੜੇ ਦੋ ਸਰੋਵਰਾਂ ਦਾ ਕੰਮ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਪੂਰਾ ਕਰਵਾਇਆ?","options":["ਰਾਮਸਰ — ਕੌਲਸਰ","ਸੰਤੋਖਸਰ — ਬਿਬੇਕਸਰ","ਕੌਲਸਰ — ਬਿਬੇਕਸਰ","ਸੰਤੋਖਸਰ — ਅੰਮ੍ਰਿਤ ਸਰੋਵਰ"],"explanation":"ਸੰਤੋਖਸਰ ਤੇ ਅੰਮ੍ਰਿਤ ਸਰੋਵਰ ਦਾ ਕੰਮ ਦੋਵਾਂ ਗੁਰੂ ਸਾਹਿਬਾਨ ਦੇ ਸਮੇਂ ਚੱਲਿਆ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/musicology-and-musicians/phunhk/
  G("PGK-001-GAP-395","gurus","Hard",2,
    {"stem":"Which composition immediately precedes Guru Arjan’s Phunhe in Sri Guru Granth Sahib?","options":["Sukhmani","Bavan Akhri","Gatha","Barah Maha"],"explanation":"Gatha is followed by Phunhe, in which the word Harihan recurs."},
    {"stem":"श्री गुरु ग्रंथ साहिब में गुरु अर्जन देव जी की बाणी फुनहे से ठीक पहले कौन-सी बाणी है?","options":["सुखमनी","बावन अखरी","गाथा","बारह माहा"],"explanation":"गाथा के बाद फुनहे हैं, जिनमें ‘हरिहाँ’ शब्द बार-बार आता है।"},
    {"stem":"ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਬਾਣੀ ਫੁਨਹੇ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਕਿਹੜੀ ਬਾਣੀ ਦਰਜ ਹੈ?","options":["ਸੁਖਮਨੀ","ਬਾਵਨ ਅਖਰੀ","ਗਾਥਾ","ਬਾਰਹ ਮਾਹਾ"],"explanation":"ਗਾਥਾ ਤੋਂ ਪਿੱਛੋਂ ਫੁਨਹੇ ਦਰਜ ਹਨ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ‘ਹਰਿਹਾਂ’ ਸ਼ਬਦ ਵਾਰ-ਵਾਰ ਆਉਂਦਾ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-arjan-sahib/
  G("PGK-001-GAP-396","gurus","Medium",3,
    {"stem":"Under Guru Arjan, when did the masands gather in Amritsar each year to deposit offerings?","options":["Maghi","Lohri","Basant","Vaisakhi"],"explanation":"At Vaisakhi the masands brought offerings collected from distant congregations to the Guru’s treasury."},
    {"stem":"गुरु अर्जन देव जी के समय मसंद हर साल किस अवसर पर भेंट जमा कराने अमृतसर आते थे?","options":["माघी","लोहड़ी","बसंत","बैसाखी"],"explanation":"बैसाखी पर मसंद दूर-दूर की संगतों से मिली भेंटें गुरु जी के कोष में जमा कराते थे।"},
    {"stem":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੇ ਸਮੇਂ ਮਸੰਦ ਹਰ ਸਾਲ ਕਿਹੜੇ ਮੌਕੇ ਭੇਟਾਂ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਲਈ ਅੰਮ੍ਰਿਤਸਰ ਆਉਂਦੇ ਸਨ?","options":["ਮਾਘੀ","ਲੋਹੜੀ","ਬਸੰਤ","ਵਿਸਾਖੀ"],"explanation":"ਵਿਸਾਖੀ ਵੇਲੇ ਮਸੰਦ ਦੂਰ-ਦੁਰਾਡੇ ਦੀਆਂ ਸੰਗਤਾਂ ਤੋਂ ਇਕੱਠੀਆਂ ਕੀਤੀਆਂ ਭੇਟਾਂ ਗੁਰੂ ਜੀ ਦੇ ਖ਼ਜ਼ਾਨੇ ਵਿੱਚ ਜਮ੍ਹਾਂ ਕਰਵਾਉਂਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/thiti/
  G("PGK-001-GAP-397","gurus","Hard",1,
    {"stem":"How many pauris are in Guru Arjan’s Thiti in Raga Gauri?","options":["24","17","12","40"],"explanation":"Each of the 17 pauris is accompanied by a salok."},
    {"stem":"राग गौड़ी में गुरु अर्जन देव जी की थिति में कितनी पउड़ियाँ हैं?","options":["24","17","12","40"],"explanation":"इस बाणी की 17 पउड़ियों में से प्रत्येक के साथ एक सलोक है।"},
    {"stem":"ਰਾਗ ਗਉੜੀ ਵਿੱਚ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਥਿਤੀ ਦੀਆਂ ਕਿੰਨੀਆਂ ਪਉੜੀਆਂ ਹਨ?","options":["24","17","12","40"],"explanation":"ਇਸ ਬਾਣੀ ਦੀਆਂ 17 ਪਉੜੀਆਂ ਵਿੱਚੋਂ ਹਰੇਕ ਨਾਲ ਇੱਕ ਸਲੋਕ ਹੈ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-398","gurus","Medium",3,
    {"stem":"In which year was Guru Hargobind born?","options":["1563","1581","1606","1595"],"explanation":"Guru Hargobind was born at Guru Ki Wadali in 1595."},
    {"stem":"गुरु हरगोबिंद साहिब जी का जन्म किस वर्ष हुआ था?","options":["1563","1581","1606","1595"],"explanation":"गुरु हरगोबिंद साहिब जी का जन्म 1595 में गुरु की वडाली में हुआ था।"},
    {"stem":"ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦਾ ਜਨਮ ਕਿਹੜੇ ਸਾਲ ਹੋਇਆ ਸੀ?","options":["1563","1581","1606","1595"],"explanation":"ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦਾ ਜਨਮ 1595 ਵਿੱਚ ਗੁਰੂ ਕੀ ਵਡਾਲੀ ਵਿਖੇ ਹੋਇਆ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/sikh-gurus/hargobind-guru/
  G("PGK-001-GAP-399","gurus","Medium",3,
    {"stem":"Who performed the ceremony marking Guru Hargobind’s succession to the Guruship?","options":["Bhai Gurdas","Baba Gurditta","Bhai Mani Singh","Baba Buddha"],"explanation":"Baba Buddha performed the ceremony at Amritsar in 1606."},
    {"stem":"गुरु हरगोबिंद साहिब जी को गुरु गद्दी सौंपने की रस्म किसने निभाई?","options":["भाई गुरदास जी","बाबा गुरदित्ता जी","भाई मनी सिंह जी","बाबा बुड्ढा जी"],"explanation":"बाबा बुड्ढा जी ने 1606 में अमृतसर में यह रस्म निभाई।"},
    {"stem":"ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੂੰ ਗੁਰਗੱਦੀ ਸੌਂਪਣ ਦੀ ਰਸਮ ਕਿਸ ਨੇ ਨਿਭਾਈ?","options":["ਭਾਈ ਗੁਰਦਾਸ ਜੀ","ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਜੀ","ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ","ਬਾਬਾ ਬੁੱਢਾ ਜੀ"],"explanation":"ਬਾਬਾ ਬੁੱਢਾ ਜੀ ਨੇ 1606 ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਵਿਖੇ ਇਹ ਰਸਮ ਨਿਭਾਈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/famous-sikh-personalities/buddha-baba/
  G("PGK-001-GAP-400","gurus","Hard",2,
    {"stem":"Whom did Guru Hargobind entrust with building the original platform of the Akal Takht?","options":["Bhai Gurdas — Bhai Mani Singh","Baba Gurditta — Baba Atal Rai","Baba Buddha — Bhai Gurdas","Bhai Mani Singh — Bhai Nand Lal"],"explanation":"Baba Buddha and Bhai Gurdas built the platform facing Sri Harmandir Sahib."},
    {"stem":"गुरु हरगोबिंद साहिब जी ने अकाल तख़्त का मूल चबूतरा बनाने की ज़िम्मेदारी किस जोड़ी को सौंपी?","options":["भाई गुरदास जी — भाई मनी सिंह जी","बाबा गुरदित्ता जी — बाबा अटल राय जी","बाबा बुड्ढा जी — भाई गुरदास जी","भाई मनी सिंह जी — भाई नंद लाल जी"],"explanation":"बाबा बुड्ढा जी और भाई गुरदास जी ने श्री हरिमंदिर साहिब के सामने चबूतरा बनाया।"},
    {"stem":"ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੇ ਅਕਾਲ ਤਖ਼ਤ ਦਾ ਪਹਿਲਾ ਥੜ੍ਹਾ ਬਣਾਉਣ ਦੀ ਸੇਵਾ ਕਿਹੜੀ ਜੋੜੀ ਨੂੰ ਸੌਂਪੀ?","options":["ਭਾਈ ਗੁਰਦਾਸ ਜੀ — ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ","ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਜੀ — ਬਾਬਾ ਅਟੱਲ ਰਾਇ ਜੀ","ਬਾਬਾ ਬੁੱਢਾ ਜੀ — ਭਾਈ ਗੁਰਦਾਸ ਜੀ","ਭਾਈ ਮਨੀ ਸਿੰਘ ਜੀ — ਭਾਈ ਨੰਦ ਲਾਲ ਜੀ"],"explanation":"ਬਾਬਾ ਬੁੱਢਾ ਜੀ ਤੇ ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਨੇ ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਦੇ ਸਾਹਮਣੇ ਥੜ੍ਹਾ ਬਣਾਇਆ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/musicology-and-musicians/dhadi/
  G("PGK-001-GAP-401","gurus","Medium",2,
    {"stem":"In what capacity did Abdullah and Nattha of Sursingh serve at Guru Hargobind’s assemblies?","options":["Masands","Granthis","Dhadis","Scribes"],"explanation":"The two dhadis sang heroic ballads before the congregation."},
    {"stem":"सूरसिंह के अब्दुल्ला और नत्था गुरु हरगोबिंद साहिब जी के दरबार में किस रूप में सेवा करते थे?","options":["मसंद","ग्रंथी","ढाडी","लिखारी"],"explanation":"दोनों ढाडी संगत के सामने वीरता की वारें गाते थे।"},
    {"stem":"ਸੁਰਸਿੰਘ ਦੇ ਅਬਦੁੱਲਾ ਤੇ ਨੱਥਾ ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੇ ਦਰਬਾਰ ਵਿੱਚ ਕਿਸ ਰੂਪ ਵਿੱਚ ਸੇਵਾ ਕਰਦੇ ਸਨ?","options":["ਮਸੰਦ","ਗ੍ਰੰਥੀ","ਢਾਡੀ","ਲਿਖਾਰੀ"],"explanation":"ਦੋਵੇਂ ਢਾਡੀ ਸੰਗਤ ਨੂੰ ਸੂਰਮਿਆਂ ਦੀਆਂ ਵਾਰਾਂ ਸੁਣਾਉਂਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/sikh-gurus/hargobind-guru/
  G("PGK-001-GAP-402","gurus","Medium",3,
    {"stem":"Who was the daughter of Guru Hargobind?","options":["Bibi Bhani","Bibi Amro","Bibi Dani","Bibi Viro"],"explanation":"Bibi Viro was the sister of Baba Gurditta and Guru Tegh Bahadur."},
    {"stem":"गुरु हरगोबिंद साहिब जी की पुत्री कौन थीं?","options":["बीबी भानी जी","बीबी अमरो जी","बीबी दानी जी","बीबी वीरो जी"],"explanation":"बीबी वीरो जी बाबा गुरदित्ता जी और गुरु तेग बहादुर जी की बहन थीं।"},
    {"stem":"ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੀ ਧੀ ਕੌਣ ਸਨ?","options":["ਬੀਬੀ ਭਾਨੀ ਜੀ","ਬੀਬੀ ਅਮਰੋ ਜੀ","ਬੀਬੀ ਦਾਨੀ ਜੀ","ਬੀਬੀ ਵੀਰੋ ਜੀ"],"explanation":"ਬੀਬੀ ਵੀਰੋ ਜੀ ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਜੀ ਤੇ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੀ ਭੈਣ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/https/wwwthesikhencyclopediacom/gurudwara-mata-kaulsar-sahib-amritsar/
  G("PGK-001-GAP-403","gurus","Medium",0,
    {"stem":"Which son of Guru Hargobind is commemorated by the shrine immediately east of Kaulsar in Amritsar?","options":["Baba Atal Rai","Baba Gurditta","Ram Rai","Dhir Mal"],"explanation":"Gurdwara Baba Atal Sahib stands beside Kaulsar in memory of Baba Atal Rai."},
    {"stem":"अमृतसर में कौलसर के ठीक पूर्व में बना गुरुद्वारा गुरु हरगोबिंद साहिब जी के किस पुत्र की याद में है?","options":["बाबा अटल राय जी","बाबा गुरदित्ता जी","राम राय","धीर मल"],"explanation":"कौलसर के पास गुरुद्वारा बाबा अटल साहिब बाबा अटल राय जी की याद में बना है।"},
    {"stem":"ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਕੌਲਸਰ ਦੇ ਚੜ੍ਹਦੇ ਪਾਸੇ ਬਣਿਆ ਗੁਰਦੁਆਰਾ ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੇ ਕਿਹੜੇ ਪੁੱਤਰ ਦੀ ਯਾਦ ਵਿੱਚ ਹੈ?","options":["ਬਾਬਾ ਅਟੱਲ ਰਾਇ ਜੀ","ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਜੀ","ਰਾਮ ਰਾਇ","ਧੀਰ ਮੱਲ"],"explanation":"ਕੌਲਸਰ ਕੋਲ ਗੁਰਦੁਆਰਾ ਬਾਬਾ ਅਟੱਲ ਸਾਹਿਬ ਬਾਬਾ ਅਟੱਲ ਰਾਇ ਜੀ ਦੀ ਯਾਦ ਵਿੱਚ ਬਣਿਆ ਹੈ।"}),
  // https://utsav.gov.in/public/view-event/jyoti-jot-shri-guru-har-rai-ji
  G("PGK-001-GAP-404","gurus","Medium",2,
    {"stem":"In which year was Guru Har Rai born?","options":["1621","1644","1630","1656"],"explanation":"Guru Har Rai was born at Kiratpur Sahib in 1630."},
    {"stem":"गुरु हरि राय जी का जन्म किस वर्ष हुआ था?","options":["1621","1644","1630","1656"],"explanation":"गुरु हरि राय जी का जन्म 1630 में कीरतपुर साहिब में हुआ था।"},
    {"stem":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਦਾ ਜਨਮ ਕਿਹੜੇ ਸਾਲ ਹੋਇਆ ਸੀ?","options":["1621","1644","1630","1656"],"explanation":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਦਾ ਜਨਮ 1630 ਵਿੱਚ ਕੀਰਤਪੁਰ ਸਾਹਿਬ ਵਿਖੇ ਹੋਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-405","gurus","Medium",0,
    {"stem":"Who was the mother of Guru Har Rai?","options":["Mata Nihal Kaur","Mata Nanaki","Mata Krishan Kaur","Mata Ganga"],"explanation":"Guru Har Rai was the son of Baba Gurditta and Mata Nihal Kaur, also known as Mata Ananti."},
    {"stem":"गुरु हरि राय जी की माता कौन थीं?","options":["माता निहाल कौर जी","माता नानकी जी","माता कृष्ण कौर जी","माता गंगा जी"],"explanation":"गुरु हरि राय जी के पिता बाबा गुरदित्ता जी और माता निहाल कौर जी थीं। माता जी को अनंती जी भी कहा जाता था।"},
    {"stem":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਦੇ ਮਾਤਾ ਜੀ ਕੌਣ ਸਨ?","options":["ਮਾਤਾ ਨਿਹਾਲ ਕੌਰ ਜੀ","ਮਾਤਾ ਨਾਨਕੀ ਜੀ","ਮਾਤਾ ਕ੍ਰਿਸ਼ਨ ਕੌਰ ਜੀ","ਮਾਤਾ ਗੰਗਾ ਜੀ"],"explanation":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਦੇ ਪਿਤਾ ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਜੀ ਤੇ ਮਾਤਾ ਨਿਹਾਲ ਕੌਰ ਜੀ ਸਨ। ਮਾਤਾ ਜੀ ਨੂੰ ਅਨੰਤੀ ਜੀ ਵੀ ਕਹਿੰਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/hindu-bhagats-and-poets-and-punjabi-officials/dhir-mall/
  G("PGK-001-GAP-406","gurus","Medium",0,
    {"stem":"Which elder brother of Guru Har Rai established a rival centre at Kartarpur?","options":["Dhir Mal","Ram Rai","Mahadev","Prithi Chand"],"explanation":"Dhir Mal set up his own centre at Kartarpur and appointed his own masands."},
    {"stem":"गुरु हरि राय जी के किस बड़े भाई ने करतारपुर में अलग गद्दी स्थापित की थी?","options":["धीर मल","राम राय","महादेव","पृथी चंद"],"explanation":"धीर मल ने करतारपुर में अलग गद्दी स्थापित कर अपने मसंद नियुक्त किए।"},
    {"stem":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਦੇ ਕਿਹੜੇ ਵੱਡੇ ਭਰਾ ਨੇ ਕਰਤਾਰਪੁਰ ਵਿੱਚ ਵੱਖਰੀ ਗੱਦੀ ਕਾਇਮ ਕੀਤੀ ਸੀ?","options":["ਧੀਰ ਮੱਲ","ਰਾਮ ਰਾਇ","ਮਹਾਦੇਵ","ਪ੍ਰਿਥੀ ਚੰਦ"],"explanation":"ਧੀਰ ਮੱਲ ਨੇ ਕਰਤਾਰਪੁਰ ਵਿੱਚ ਵੱਖਰੀ ਗੱਦੀ ਕਾਇਮ ਕਰ ਕੇ ਆਪਣੇ ਮਸੰਦ ਥਾਪੇ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-407","gurus","Easy",0,
    {"stem":"Which pair names the two sons of Guru Har Rai?","options":["Ram Rai — Har Krishan","Dhir Mal — Ram Rai","Prithi Chand — Mahadev","Dhir Mal — Har Krishan"],"explanation":"Ram Rai was the elder son. The younger son became Guru Har Krishan."},
    {"stem":"गुरु हरि राय जी के दोनों पुत्र कौन थे?","options":["राम राय — हरिकृष्ण","धीर मल — राम राय","पृथी चंद — महादेव","धीर मल — हरिकृष्ण"],"explanation":"राम राय बड़े पुत्र थे। छोटे पुत्र आगे चलकर गुरु हरिकृष्ण जी बने।"},
    {"stem":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਦੇ ਦੋਵੇਂ ਪੁੱਤਰ ਕੌਣ ਸਨ?","options":["ਰਾਮ ਰਾਇ — ਹਰਿਕ੍ਰਿਸ਼ਨ","ਧੀਰ ਮੱਲ — ਰਾਮ ਰਾਇ","ਪ੍ਰਿਥੀ ਚੰਦ — ਮਹਾਦੇਵ","ਧੀਰ ਮੱਲ — ਹਰਿਕ੍ਰਿਸ਼ਨ"],"explanation":"ਰਾਮ ਰਾਇ ਵੱਡੇ ਪੁੱਤਰ ਸਨ। ਛੋਟੇ ਪੁੱਤਰ ਅੱਗੇ ਚੱਲ ਕੇ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਬਣੇ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-408","gurus","Hard",0,
    {"stem":"According to the SGPC, which regions had Guru Har Rai visited before Yar Beg Khan attacked his party?","options":["Malwa — Doaba","Majha — Malwa","Doaba — Pothohar","Majha — Pothohar"],"explanation":"The attack occurred as the Guru returned from Malwa and Doaba. His guards repelled it."},
    {"stem":"शिरोमणि गुरुद्वारा प्रबंधक कमेटी के अनुसार यार बेग ख़ान के हमले से पहले गुरु हरि राय जी किन इलाकों की यात्रा करके लौट रहे थे?","options":["मालवा — दोआबा","माझा — मालवा","दोआबा — पोठोहार","माझा — पोठोहार"],"explanation":"गुरु जी मालवा और दोआबा से लौट रहे थे। उनके साथ चल रहे सैनिकों ने हमला विफल कर दिया।"},
    {"stem":"ਸ਼੍ਰੋਮਣੀ ਗੁਰਦੁਆਰਾ ਪ੍ਰਬੰਧਕ ਕਮੇਟੀ ਅਨੁਸਾਰ ਯਾਰ ਬੇਗ ਖ਼ਾਨ ਦੇ ਹਮਲੇ ਵੇਲੇ ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਕਿਹੜੇ ਇਲਾਕਿਆਂ ਦੀ ਯਾਤਰਾ ਤੋਂ ਪਰਤ ਰਹੇ ਸਨ?","options":["ਮਾਲਵਾ — ਦੋਆਬਾ","ਮਾਝਾ — ਮਾਲਵਾ","ਦੋਆਬਾ — ਪੋਠੋਹਾਰ","ਮਾਝਾ — ਪੋਠੋਹਾਰ"],"explanation":"ਗੁਰੂ ਜੀ ਮਾਲਵੇ ਤੇ ਦੁਆਬੇ ਤੋਂ ਪਰਤ ਰਹੇ ਸਨ। ਉਨ੍ਹਾਂ ਦੇ ਨਾਲ ਚੱਲ ਰਹੇ ਸਿਪਾਹੀਆਂ ਨੇ ਹਮਲਾ ਪਛਾੜ ਦਿੱਤਾ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-409","gurus","Medium",0,
    {"stem":"Which act of Ram Rai at the Mughal court led Guru Har Rai to break ties with him?","options":["Changing a word of Gurbani","Accepting a jagir","Refusing to visit Delhi","Supporting Dara Shikoh"],"explanation":"Ram Rai altered a word to please Aurangzeb. The Guru insisted that the original wording of Gurbani be preserved."},
    {"stem":"मुग़ल दरबार में राम राय के किस काम के कारण गुरु हरि राय जी ने उनसे नाता तोड़ लिया?","options":["गुरबाणी का एक शब्द बदलना","जागीर स्वीकार करना","दिल्ली जाने से इनकार करना","दारा शिकोह का साथ देना"],"explanation":"राम राय ने औरंगज़ेब को प्रसन्न करने के लिए गुरबाणी का एक शब्द बदल दिया। गुरु जी ने गुरबाणी के मूल पाठ में बदलाव स्वीकार नहीं किया।"},
    {"stem":"ਮੁਗ਼ਲ ਦਰਬਾਰ ਵਿੱਚ ਰਾਮ ਰਾਇ ਦੇ ਕਿਹੜੇ ਕੰਮ ਕਾਰਨ ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੇ ਉਨ੍ਹਾਂ ਨਾਲੋਂ ਨਾਤਾ ਤੋੜ ਲਿਆ?","options":["ਗੁਰਬਾਣੀ ਦਾ ਇੱਕ ਲਫ਼ਜ਼ ਬਦਲਣਾ","ਜਾਗੀਰ ਲੈਣਾ","ਦਿੱਲੀ ਜਾਣ ਤੋਂ ਇਨਕਾਰ ਕਰਨਾ","ਦਾਰਾ ਸ਼ਿਕੋਹ ਦਾ ਸਾਥ ਦੇਣਾ"],"explanation":"ਰਾਮ ਰਾਇ ਨੇ ਔਰੰਗਜ਼ੇਬ ਨੂੰ ਖ਼ੁਸ਼ ਕਰਨ ਲਈ ਗੁਰਬਾਣੀ ਦਾ ਇੱਕ ਲਫ਼ਜ਼ ਬਦਲ ਦਿੱਤਾ। ਗੁਰੂ ਜੀ ਨੇ ਗੁਰਬਾਣੀ ਦੇ ਮੂਲ ਪਾਠ ਵਿੱਚ ਤਬਦੀਲੀ ਪ੍ਰਵਾਨ ਨਾ ਕੀਤੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-410","gurus","Medium",0,
    {"stem":"In which year was Guru Har Krishan born?","options":["1656","1644","1661","1664"],"explanation":"Guru Har Krishan was born at Kiratpur Sahib in 1656."},
    {"stem":"गुरु हरिकृष्ण जी का जन्म किस वर्ष हुआ था?","options":["1656","1644","1661","1664"],"explanation":"गुरु हरिकृष्ण जी का जन्म 1656 में कीरतपुर साहिब में हुआ था।"},
    {"stem":"ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦਾ ਜਨਮ ਕਿਹੜੇ ਸਾਲ ਹੋਇਆ ਸੀ?","options":["1656","1644","1661","1664"],"explanation":"ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦਾ ਜਨਮ 1656 ਵਿੱਚ ਕੀਰਤਪੁਰ ਸਾਹਿਬ ਵਿਖੇ ਹੋਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-411","gurus","Medium",3,
    {"stem":"Who was the mother of Guru Har Krishan?","options":["Mata Nihal Kaur","Mata Gujri","Mata Ganga","Mata Krishan Kaur"],"explanation":"Mata Krishan Kaur is also known as Mata Sulakhni in accounts of Guru Har Krishan’s life."},
    {"stem":"गुरु हरिकृष्ण जी की माता कौन थीं?","options":["माता निहाल कौर जी","माता गुजरी जी","माता गंगा जी","माता कृष्ण कौर जी"],"explanation":"गुरु हरिकृष्ण जी की जीवनियों में माता कृष्ण कौर जी का नाम माता सुलखनी जी भी मिलता है।"},
    {"stem":"ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦੇ ਮਾਤਾ ਜੀ ਕੌਣ ਸਨ?","options":["ਮਾਤਾ ਨਿਹਾਲ ਕੌਰ ਜੀ","ਮਾਤਾ ਗੁਜਰੀ ਜੀ","ਮਾਤਾ ਗੰਗਾ ਜੀ","ਮਾਤਾ ਕ੍ਰਿਸ਼ਨ ਕੌਰ ਜੀ"],"explanation":"ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦੀਆਂ ਜੀਵਨੀਆਂ ਵਿੱਚ ਮਾਤਾ ਕ੍ਰਿਸ਼ਨ ਕੌਰ ਜੀ ਦਾ ਨਾਂ ਮਾਤਾ ਸੁਲੱਖਣੀ ਜੀ ਵੀ ਮਿਲਦਾ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/har-krishan-guru/
  G("PGK-001-GAP-412","gurus","Hard",1,
    {"stem":"After passing through Ropar on the way to Delhi, in which order did Guru Har Krishan visit these towns?","options":["Rajpura → Banur → Ambala","Banur → Rajpura → Ambala","Ambala → Banur → Rajpura","Banur → Ambala → Rajpura"],"explanation":"From Ropar, the route led through Banur and Rajpura to Ambala."},
    {"stem":"दिल्ली जाते समय रोपड़ से आगे गुरु हरिकृष्ण जी इन नगरों से किस क्रम में गुज़रे?","options":["राजपुरा → बनूड़ → अंबाला","बनूड़ → राजपुरा → अंबाला","अंबाला → बनूड़ → राजपुरा","बनूड़ → अंबाला → राजपुरा"],"explanation":"रोपड़ से गुरु जी बनूड़ और फिर राजपुरा होते हुए अंबाला पहुँचे।"},
    {"stem":"ਦਿੱਲੀ ਜਾਂਦਿਆਂ ਰੋਪੜ ਤੋਂ ਅੱਗੇ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਇਨ੍ਹਾਂ ਸ਼ਹਿਰਾਂ ਵਿੱਚੋਂ ਕਿਸ ਕ੍ਰਮ ਵਿੱਚ ਲੰਘੇ?","options":["ਰਾਜਪੁਰਾ → ਬਨੂੜ → ਅੰਬਾਲਾ","ਬਨੂੜ → ਰਾਜਪੁਰਾ → ਅੰਬਾਲਾ","ਅੰਬਾਲਾ → ਬਨੂੜ → ਰਾਜਪੁਰਾ","ਬਨੂੜ → ਅੰਬਾਲਾ → ਰਾਜਪੁਰਾ"],"explanation":"ਰੋਪੜ ਤੋਂ ਗੁਰੂ ਜੀ ਪਹਿਲਾਂ ਬਨੂੜ ਤੇ ਫਿਰ ਰਾਜਪੁਰਾ ਹੁੰਦੇ ਹੋਏ ਅੰਬਾਲੇ ਪਹੁੰਚੇ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-413","gurus","Medium",1,
    {"stem":"According to Sikh tradition, which pandit questioned Guru Har Krishan about the Gita at Panjokhra?","options":["Kirpa Ram","Lal Chand","Shiv Datt","Gopal Das"],"explanation":"The account names Pandit Lal Chand, who heard Chhaju explain the Gita."},
    {"stem":"सिख परंपरा के अनुसार पंजोखरा में किस पंडित ने गुरु हरिकृष्ण जी से गीता के अर्थ पूछे थे?","options":["कृपा राम","लाल चंद","शिव दत्त","गोपाल दास"],"explanation":"साखी के अनुसार पंडित लाल चंद ने छज्जू से गीता के अर्थ सुने।"},
    {"stem":"ਸਿੱਖ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਪੰਜੋਖਰੇ ਵਿੱਚ ਕਿਹੜੇ ਪੰਡਿਤ ਨੇ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਤੋਂ ਗੀਤਾ ਦੇ ਅਰਥ ਪੁੱਛੇ ਸਨ?","options":["ਕਿਰਪਾ ਰਾਮ","ਲਾਲ ਚੰਦ","ਸ਼ਿਵ ਦੱਤ","ਗੋਪਾਲ ਦਾਸ"],"explanation":"ਸਾਖੀ ਅਨੁਸਾਰ ਪੰਡਿਤ ਲਾਲ ਚੰਦ ਨੇ ਛੱਜੂ ਤੋਂ ਗੀਤਾ ਦੇ ਅਰਥ ਸੁਣੇ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-414","gurus","Easy",0,
    {"stem":"Which disease did Guru Har Krishan contract while caring for the sick in Delhi?","options":["Smallpox","Cholera","Malaria","Plague"],"explanation":"Guru Har Krishan contracted smallpox shortly before his passing in 1664."},
    {"stem":"दिल्ली में बीमारों की सेवा करते हुए गुरु हरिकृष्ण जी को कौन-सा रोग हुआ था?","options":["चेचक","हैजा","मलेरिया","प्लेग"],"explanation":"1664 में ज्योति जोत समाने से कुछ समय पहले गुरु जी को चेचक हुई थी।"},
    {"stem":"ਦਿੱਲੀ ਵਿੱਚ ਬਿਮਾਰਾਂ ਦੀ ਸੇਵਾ ਕਰਦਿਆਂ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਨੂੰ ਕਿਹੜੀ ਬਿਮਾਰੀ ਹੋ ਗਈ ਸੀ?","options":["ਚੇਚਕ","ਹੈਜ਼ਾ","ਮਲੇਰੀਆ","ਪਲੇਗ"],"explanation":"1664 ਵਿੱਚ ਜੋਤੀ ਜੋਤ ਸਮਾਉਣ ਤੋਂ ਕੁਝ ਸਮਾਂ ਪਹਿਲਾਂ ਗੁਰੂ ਜੀ ਨੂੰ ਚੇਚਕ ਹੋ ਗਈ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/har-krishan-guru/
  G("PGK-001-GAP-415","gurus","Hard",1,
    {"stem":"According to The Encyclopaedia of Sikhism, which sangats were on their way when Guru Har Krishan was asked to halt at Panjokhra?","options":["Patna — Dhaka — Assam","Peshawar — Kabul — Kashmir","Multan — Lahore — Delhi","Ajmer — Agra — Mathura"],"explanation":"A Sikh requested the halt so visitors from Peshawar, Kabul and Kashmir could meet the Guru."},
    {"stem":"सिख धर्म के विश्वकोश के अनुसार किन स्थानों की संगतों के आने की सूचना देकर गुरु हरिकृष्ण जी से पंजोखरा में रुकने की विनती की गई?","options":["पटना — ढाका — असम","पेशावर — काबुल — कश्मीर","मुल्तान — लाहौर — दिल्ली","अजमेर — आगरा — मथुरा"],"explanation":"एक सिख ने विनती की कि पेशावर, काबुल और कश्मीर से आ रही संगतों को भी गुरु जी के दर्शन मिल सकें।"},
    {"stem":"ਸਿੱਖ ਧਰਮ ਦੇ ਵਿਸ਼ਵਕੋਸ਼ ਅਨੁਸਾਰ ਕਿਹੜੀਆਂ ਥਾਵਾਂ ਤੋਂ ਸੰਗਤਾਂ ਆਉਣ ਦੀ ਖ਼ਬਰ ਦੇ ਕੇ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਨੂੰ ਪੰਜੋਖਰੇ ਰੁਕਣ ਦੀ ਬੇਨਤੀ ਕੀਤੀ ਗਈ?","options":["ਪਟਨਾ — ਢਾਕਾ — ਅਸਾਮ","ਪੇਸ਼ਾਵਰ — ਕਾਬੁਲ — ਕਸ਼ਮੀਰ","ਮੁਲਤਾਨ — ਲਾਹੌਰ — ਦਿੱਲੀ","ਅਜਮੇਰ — ਆਗਰਾ — ਮਥੁਰਾ"],"explanation":"ਇੱਕ ਸਿੱਖ ਨੇ ਬੇਨਤੀ ਕੀਤੀ ਕਿ ਪੇਸ਼ਾਵਰ, ਕਾਬੁਲ ਤੇ ਕਸ਼ਮੀਰ ਤੋਂ ਆ ਰਹੀਆਂ ਸੰਗਤਾਂ ਵੀ ਗੁਰੂ ਜੀ ਦੇ ਦਰਸ਼ਨ ਕਰ ਸਕਣ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-416","gurus","Medium",2,
    {"stem":"In which year was Guru Tegh Bahadur born?","options":["1595","1606","1621","1630"],"explanation":"Guru Tegh Bahadur was born at Amritsar in 1621."},
    {"stem":"गुरु तेग बहादुर जी का जन्म किस वर्ष हुआ था?","options":["1595","1606","1621","1630"],"explanation":"गुरु तेग बहादुर जी का जन्म 1621 में अमृतसर में हुआ था।"},
    {"stem":"ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦਾ ਜਨਮ ਕਿਹੜੇ ਸਾਲ ਹੋਇਆ ਸੀ?","options":["1595","1606","1621","1630"],"explanation":"ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦਾ ਜਨਮ 1621 ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਵਿਖੇ ਹੋਇਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-417","gurus","Easy",1,
    {"stem":"What was Guru Tegh Bahadur’s childhood name?","options":["Suraj Mal","Tyag Mal","Ani Rai","Atal Rai"],"explanation":"He was called Tyag Mal in childhood. Suraj Mal and Atal Rai were his brothers."},
    {"stem":"गुरु तेग बहादुर जी का बचपन का नाम क्या था?","options":["सूरज मल","त्याग मल","अणी राय","अटल राय"],"explanation":"बचपन में उनका नाम त्याग मल था। सूरज मल और अटल राय उनके भाई थे।"},
    {"stem":"ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦਾ ਬਚਪਨ ਦਾ ਨਾਂ ਕੀ ਸੀ?","options":["ਸੂਰਜ ਮੱਲ","ਤਿਆਗ ਮੱਲ","ਅਣੀ ਰਾਇ","ਅਟੱਲ ਰਾਇ"],"explanation":"ਉਨ੍ਹਾਂ ਦਾ ਬਚਪਨ ਦਾ ਨਾਂ ਤਿਆਗ ਮੱਲ ਸੀ। ਸੂਰਜ ਮੱਲ ਤੇ ਅਟੱਲ ਰਾਇ ਉਨ੍ਹਾਂ ਦੇ ਭਰਾ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-418","gurus","Medium",0,
    {"stem":"In whose memory did Guru Tegh Bahadur name Chakk Nanaki?","options":["Mata Nanaki","Mata Gujri","Mata Ganga","Mata Nihal Kaur"],"explanation":"He named the settlement after his mother, Mata Nanaki."},
    {"stem":"गुरु तेग बहादुर जी ने चक्क नानकी का नाम किसकी याद में रखा था?","options":["माता नानकी जी","माता गुजरी जी","माता गंगा जी","माता निहाल कौर जी"],"explanation":"गुरु जी ने इस बस्ती का नाम अपनी माता नानकी जी के नाम पर रखा था।"},
    {"stem":"ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੇ ਚੱਕ ਨਾਨਕੀ ਦਾ ਨਾਂ ਕਿਸ ਦੀ ਯਾਦ ਵਿੱਚ ਰੱਖਿਆ ਸੀ?","options":["ਮਾਤਾ ਨਾਨਕੀ ਜੀ","ਮਾਤਾ ਗੁਜਰੀ ਜੀ","ਮਾਤਾ ਗੰਗਾ ਜੀ","ਮਾਤਾ ਨਿਹਾਲ ਕੌਰ ਜੀ"],"explanation":"ਗੁਰੂ ਜੀ ਨੇ ਇਸ ਨਗਰ ਦਾ ਨਾਂ ਆਪਣੇ ਮਾਤਾ ਜੀ ਦੀ ਯਾਦ ਵਿੱਚ ਚੱਕ ਨਾਨਕੀ ਰੱਖਿਆ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/sikh-gurus/tegh-bahadur-guru
  G("PGK-001-GAP-419","gurus","Hard",1,
    {"stem":"Which raga in Sri Guru Granth Sahib contains hymns by Guru Tegh Bahadur alone?","options":["Tilang","Jaijavanti","Gauri","Bilaval"],"explanation":"All the hymns under Raga Jaijavanti are by the ninth Guru."},
    {"stem":"श्री गुरु ग्रंथ साहिब के किस राग में केवल गुरु तेग बहादुर जी की बाणी है?","options":["तिलंग","जैजावंती","गौड़ी","बिलावल"],"explanation":"राग जैजावंती के सभी शबद नौवें गुरु की रचना हैं।"},
    {"stem":"ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਦੇ ਕਿਹੜੇ ਰਾਗ ਵਿੱਚ ਸਿਰਫ਼ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੀ ਬਾਣੀ ਦਰਜ ਹੈ?","options":["ਤਿਲੰਗ","ਜੈਜਾਵੰਤੀ","ਗਉੜੀ","ਬਿਲਾਵਲ"],"explanation":"ਰਾਗ ਜੈਜਾਵੰਤੀ ਦੇ ਸਾਰੇ ਸ਼ਬਦ ਨੌਵੇਂ ਪਾਤਸ਼ਾਹ ਦੇ ਹਨ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/bhora-sahib-gurudwara-anandpur/
  G("PGK-001-GAP-420","gurus","Medium",2,
    {"stem":"In which town is the Bhora Sahib at Guru Ka Mahal where Guru Tegh Bahadur meditated and composed hymns?","options":["Bakala","Amritsar","Anandpur Sahib","Kiratpur Sahib"],"explanation":"This Bhora Sahib is part of the Guru Ka Mahal complex at Anandpur Sahib."},
    {"stem":"गुरु का महल परिसर में वह भोरा साहिब किस नगर में है जहाँ गुरु तेग बहादुर जी ने सिमरन किया और बाणी रची?","options":["बकाला","अमृतसर","आनंदपुर साहिब","कीरतपुर साहिब"],"explanation":"यह भोरा साहिब आनंदपुर साहिब के गुरु का महल परिसर में है।"},
    {"stem":"ਗੁਰੂ ਕਾ ਮਹਿਲ ਵਿਖੇ ਉਹ ਭੋਰਾ ਸਾਹਿਬ ਕਿਹੜੇ ਨਗਰ ਵਿੱਚ ਹੈ ਜਿੱਥੇ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੇ ਸਿਮਰਨ ਕੀਤਾ ਤੇ ਬਾਣੀ ਰਚੀ?","options":["ਬਕਾਲਾ","ਅੰਮ੍ਰਿਤਸਰ","ਅਨੰਦਪੁਰ ਸਾਹਿਬ","ਕੀਰਤਪੁਰ ਸਾਹਿਬ"],"explanation":"ਇਹ ਭੋਰਾ ਸਾਹਿਬ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਵਿਖੇ ਗੁਰੂ ਕਾ ਮਹਿਲ ਦਾ ਹਿੱਸਾ ਹੈ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-tegh-bahadur-sahib/
  G("PGK-001-GAP-421","gurus","Hard",0,
    {"stem":"According to the SGPC, where was Guru Tegh Bahadur held after his arrest near Malikpur Ranghran in 1675?","options":["Bassi Pathana","Sirhind","Lahore","Patna"],"explanation":"The SGPC account places the Guru and his companions in the prison at Bassi Pathana."},
    {"stem":"शिरोमणि गुरुद्वारा प्रबंधक कमेटी के अनुसार 1675 में मलिकपुर रंगड़ां के पास गिरफ़्तारी के बाद गुरु तेग बहादुर जी को कहाँ बंदी रखा गया?","options":["बस्सी पठाना","सरहिंद","लाहौर","पटना"],"explanation":"कमेटी के अनुसार गुरु जी और उनके साथियों को बस्सी पठाना की जेल में रखा गया।"},
    {"stem":"ਸ਼੍ਰੋਮਣੀ ਗੁਰਦੁਆਰਾ ਪ੍ਰਬੰਧਕ ਕਮੇਟੀ ਅਨੁਸਾਰ 1675 ਵਿੱਚ ਮਲਿਕਪੁਰ ਰੰਘੜਾਂ ਨੇੜੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਮਗਰੋਂ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੂੰ ਕਿੱਥੇ ਬੰਦੀ ਰੱਖਿਆ ਗਿਆ?","options":["ਬੱਸੀ ਪਠਾਣਾਂ","ਸਰਹਿੰਦ","ਲਾਹੌਰ","ਪਟਨਾ"],"explanation":"ਕਮੇਟੀ ਅਨੁਸਾਰ ਗੁਰੂ ਜੀ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਸਾਥੀਆਂ ਨੂੰ ਬੱਸੀ ਪਠਾਣਾਂ ਦੀ ਜੇਲ੍ਹ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-422","gurus","Easy",1,
    {"stem":"By what name was Guru Gobind Singh known before the creation of the Khalsa?","options":["Tyag Mal","Gobind Rai","Ram Rai","Gobind Das"],"explanation":"Gobind Rai took the name Gobind Singh after receiving Amrit from the Panj Pyare."},
    {"stem":"खालसा पंथ की स्थापना से पहले गुरु गोबिंद सिंह जी किस नाम से जाने जाते थे?","options":["त्याग मल","गोबिंद राय","राम राय","गोबिंद दास"],"explanation":"पंज प्यारों से अमृत छकने के बाद गोबिंद राय जी का नाम गोबिंद सिंह हुआ।"},
    {"stem":"ਖ਼ਾਲਸਾ ਪੰਥ ਦੀ ਸਾਜਨਾ ਤੋਂ ਪਹਿਲਾਂ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੂੰ ਕਿਸ ਨਾਂ ਨਾਲ ਜਾਣਿਆ ਜਾਂਦਾ ਸੀ?","options":["ਤਿਆਗ ਮੱਲ","ਗੋਬਿੰਦ ਰਾਇ","ਰਾਮ ਰਾਇ","ਗੋਬਿੰਦ ਦਾਸ"],"explanation":"ਪੰਜ ਪਿਆਰਿਆਂ ਤੋਂ ਅੰਮ੍ਰਿਤ ਛਕਣ ਮਗਰੋਂ ਗੋਬਿੰਦ ਰਾਇ ਜੀ ਦਾ ਨਾਂ ਗੋਬਿੰਦ ਸਿੰਘ ਹੋਇਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-423","gurus","Medium",3,
    {"stem":"Where did Guru Gobind Singh carry out much of his literary work during his stay on the Yamuna?","options":["Patna","Nanded","Muktsar","Paonta Sahib"],"explanation":"The Guru moved to Paonta Sahib in 1685 and devoted much of his time there to poetry."},
    {"stem":"यमुना के किनारे अपने प्रवास के दौरान गुरु गोबिंद सिंह जी ने अपनी अनेक साहित्यिक रचनाएँ कहाँ लिखीं?","options":["पटना","नांदेड़","मुक्तसर","पांवटा साहिब"],"explanation":"1685 में गुरु जी पांवटा साहिब पहुँचे। वहाँ उन्होंने काव्य रचना में काफ़ी समय लगाया।"},
    {"stem":"ਯਮੁਨਾ ਕੰਢੇ ਠਹਿਰਨ ਵੇਲੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਆਪਣੀਆਂ ਕਈ ਸਾਹਿਤਕ ਰਚਨਾਵਾਂ ਕਿੱਥੇ ਲਿਖੀਆਂ?","options":["ਪਟਨਾ","ਨਾਂਦੇੜ","ਮੁਕਤਸਰ","ਪਾਉਂਟਾ ਸਾਹਿਬ"],"explanation":"1685 ਵਿੱਚ ਗੁਰੂ ਜੀ ਪਾਉਂਟਾ ਸਾਹਿਬ ਪਹੁੰਚੇ। ਉੱਥੇ ਉਨ੍ਹਾਂ ਨੇ ਕਾਵਿ ਰਚਨਾ ਵਿੱਚ ਕਾਫ਼ੀ ਸਮਾਂ ਲਾਇਆ।"}),
  // https://www.thesikhencyclopedia.com/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/bachitra-natak/
  G("PGK-001-GAP-424","gurus","Medium",3,
    {"stem":"Which text in the Dasam Granth contains an autobiographical account traditionally attributed to Guru Gobind Singh?","options":["Sri Gur Sobha","Prachin Panth Prakash","Nanak Prakash","Bachittar Natak"],"explanation":"Bachittar Natak contains a first-person narrative of events in the Guru’s life."},
    {"stem":"दसम ग्रंथ की किस रचना में गुरु गोबिंद सिंह जी के जीवन का आत्मकथात्मक वर्णन मिलता है?","options":["श्री गुर सोभा","प्राचीन पंथ प्रकाश","नानक प्रकाश","बचित्तर नाटक"],"explanation":"बचित्तर नाटक में गुरु जी के जीवन की घटनाओं का वर्णन गुरु जी के अपने शब्दों में मिलता है।"},
    {"stem":"ਦਸਮ ਗ੍ਰੰਥ ਦੀ ਕਿਹੜੀ ਰਚਨਾ ਵਿੱਚ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਜੀਵਨ ਦਾ ਵਰਣਨ ਸਵੈਜੀਵਨੀ ਦੇ ਰੂਪ ਵਿੱਚ ਮਿਲਦਾ ਹੈ?","options":["ਸ੍ਰੀ ਗੁਰ ਸੋਭਾ","ਪ੍ਰਾਚੀਨ ਪੰਥ ਪ੍ਰਕਾਸ਼","ਨਾਨਕ ਪ੍ਰਕਾਸ਼","ਬਚਿੱਤਰ ਨਾਟਕ"],"explanation":"ਬਚਿੱਤਰ ਨਾਟਕ ਵਿੱਚ ਗੁਰੂ ਜੀ ਦੇ ਜੀਵਨ ਦੀਆਂ ਘਟਨਾਵਾਂ ਉਨ੍ਹਾਂ ਦੀ ਆਪਣੀ ਜ਼ੁਬਾਨੀ ਦਰਜ ਹਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-425","gurus","Easy",2,
    {"stem":"Which place became known as Guru Ki Kashi because scholars gathered there during Guru Gobind Singh’s stay?","options":["Anandpur Sahib","Paonta Sahib","Talwandi Sabo","Nanded"],"explanation":"The work of scholars and scribes at Talwandi Sabo earned it this name."},
    {"stem":"गुरु गोबिंद सिंह जी के प्रवास के दौरान विद्वानों के एकत्र होने से कौन-सा स्थान गुरु की काशी कहलाया?","options":["आनंदपुर साहिब","पांवटा साहिब","तलवंडी साबो","नांदेड़"],"explanation":"तलवंडी साबो में विद्वानों और लिखारियों के काम के कारण इसे गुरु की काशी कहा गया।"},
    {"stem":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਠਹਿਰਾਅ ਵੇਲੇ ਵਿਦਵਾਨਾਂ ਦੇ ਇਕੱਠ ਕਾਰਨ ਕਿਹੜੀ ਥਾਂ ਗੁਰੂ ਕੀ ਕਾਸ਼ੀ ਅਖਵਾਈ?","options":["ਅਨੰਦਪੁਰ ਸਾਹਿਬ","ਪਾਉਂਟਾ ਸਾਹਿਬ","ਤਲਵੰਡੀ ਸਾਬੋ","ਨਾਂਦੇੜ"],"explanation":"ਤਲਵੰਡੀ ਸਾਬੋ ਵਿੱਚ ਵਿਦਵਾਨਾਂ ਤੇ ਲਿਖਾਰੀਆਂ ਦੇ ਕੰਮ ਕਾਰਨ ਇਸ ਨੂੰ ਗੁਰੂ ਕੀ ਕਾਸ਼ੀ ਕਿਹਾ ਗਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-426","gurus","Medium",0,
    {"stem":"How many arrows from his own quiver did Guru Gobind Singh give Banda Singh Bahadur before sending him to Punjab?","options":["5","3","7","10"],"explanation":"At Nanded the Guru gave him five arrows and sent a group of Sikhs with him."},
    {"stem":"बंदा सिंह बहादुर को पंजाब भेजने से पहले गुरु गोबिंद सिंह जी ने अपने तरकश से कितने तीर दिए थे?","options":["5","3","7","10"],"explanation":"नांदेड़ में गुरु जी ने उन्हें पाँच तीर दिए और सिखों का एक जत्था उनके साथ भेजा।"},
    {"stem":"ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਨੂੰ ਪੰਜਾਬ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਆਪਣੇ ਭੱਥੇ ਵਿੱਚੋਂ ਕਿੰਨੇ ਤੀਰ ਦਿੱਤੇ ਸਨ?","options":["5","3","7","10"],"explanation":"ਨਾਂਦੇੜ ਵਿਖੇ ਗੁਰੂ ਜੀ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ ਪੰਜ ਤੀਰ ਦਿੱਤੇ ਤੇ ਸਿੱਖਾਂ ਦਾ ਇੱਕ ਜਥਾ ਉਨ੍ਹਾਂ ਨਾਲ ਭੇਜਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-427","gurus","Medium",0,
    {"stem":"On which river is Nanded, where Guru Gobind Singh passed away in 1708?","options":["Godavari","Krishna","Narmada","Tapi"],"explanation":"Nanded stands on the Godavari in Maharashtra."},
    {"stem":"जिस नांदेड़ नगर में गुरु गोबिंद सिंह जी 1708 में ज्योति जोत समाए, वह किस नदी के किनारे है?","options":["गोदावरी","कृष्णा","नर्मदा","ताप्ती"],"explanation":"नांदेड़ महाराष्ट्र में गोदावरी नदी के किनारे है।"},
    {"stem":"ਜਿਸ ਨਾਂਦੇੜ ਸ਼ਹਿਰ ਵਿੱਚ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ 1708 ਵਿੱਚ ਜੋਤੀ ਜੋਤ ਸਮਾਏ, ਉਹ ਕਿਹੜੀ ਨਦੀ ਦੇ ਕੰਢੇ ਹੈ?","options":["ਗੋਦਾਵਰੀ","ਕ੍ਰਿਸ਼ਨਾ","ਨਰਮਦਾ","ਤਾਪਤੀ"],"explanation":"ਨਾਂਦੇੜ ਮਹਾਰਾਸ਼ਟਰ ਵਿੱਚ ਗੋਦਾਵਰੀ ਨਦੀ ਦੇ ਕੰਢੇ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/eighteenth-century-literature/zindagi-namah/
  G("PGK-001-GAP-428","gurus","Medium",2,
    {"stem":"Which poet at Guru Gobind Singh’s court wrote under the pen name Goya?","options":["Kavi Sainapati","Bhai Mani Singh","Bhai Nand Lal","Kavi Shyam"],"explanation":"Bhai Nand Lal used the name Goya in his Persian poetry."},
    {"stem":"गुरु गोबिंद सिंह जी के दरबार में कौन से कवि ‘गोया’ उपनाम से लिखते थे?","options":["कवि सैनापति","भाई मनी सिंह","भाई नंद लाल","कवि श्याम"],"explanation":"भाई नंद लाल अपनी फ़ारसी शायरी में ‘गोया’ उपनाम का प्रयोग करते थे।"},
    {"stem":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਦਰਬਾਰ ਵਿੱਚ ਕਿਹੜੇ ਕਵੀ ‘ਗੋਯਾ’ ਤਖ਼ੱਲਸ ਨਾਲ ਲਿਖਦੇ ਸਨ?","options":["ਕਵੀ ਸੈਨਾਪਤੀ","ਭਾਈ ਮਨੀ ਸਿੰਘ","ਭਾਈ ਨੰਦ ਲਾਲ","ਕਵੀ ਸ਼ਿਆਮ"],"explanation":"ਭਾਈ ਨੰਦ ਲਾਲ ਆਪਣੀ ਫ਼ਾਰਸੀ ਸ਼ਾਇਰੀ ਵਿੱਚ ‘ਗੋਯਾ’ ਤਖ਼ੱਲਸ ਵਰਤਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/eighteenth-century-literature/zindagi-namah/
  G("PGK-001-GAP-429","gurus","Hard",0,
    {"stem":"According to Sikh tradition, what new title did Guru Gobind Singh suggest for Bhai Nand Lal’s Bandagi Nama?","options":["Zindagi Nama","Tankhah Nama","Ganj Nama","Rahit Nama"],"explanation":"The Guru read the manuscript and suggested the title Zindagi Nama, meaning ‘Book of Life’."},
    {"stem":"सिख परंपरा के अनुसार गुरु गोबिंद सिंह जी ने भाई नंद लाल की रचना ‘बंदगीनामा’ का क्या नया नाम सुझाया?","options":["ज़िंदगीनामा","तनख़ाहनामा","गंजनामा","रहितनामा"],"explanation":"गुरु जी ने पांडुलिपि पढ़कर ‘ज़िंदगीनामा’ नाम सुझाया। इसका अर्थ है ‘जीवन की पुस्तक’।"},
    {"stem":"ਸਿੱਖ ਰਵਾਇਤ ਅਨੁਸਾਰ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਭਾਈ ਨੰਦ ਲਾਲ ਦੀ ਰਚਨਾ ‘ਬੰਦਗੀਨਾਮਾ’ ਦਾ ਕੀ ਨਵਾਂ ਨਾਂ ਸੁਝਾਇਆ?","options":["ਜ਼ਿੰਦਗੀਨਾਮਾ","ਤਨਖ਼ਾਹਨਾਮਾ","ਗੰਜਨਾਮਾ","ਰਹਿਤਨਾਮਾ"],"explanation":"ਗੁਰੂ ਜੀ ਨੇ ਹੱਥਲਿਖਤ ਪੜ੍ਹ ਕੇ ‘ਜ਼ਿੰਦਗੀਨਾਮਾ’ ਨਾਂ ਸੁਝਾਇਆ। ਇਸ ਦਾ ਅਰਥ ਹੈ ‘ਜੀਵਨ ਦੀ ਪੁਸਤਕ’।"}),
  // https://www.thesikhencyclopedia.com/india/sadhaura/
  G("PGK-001-GAP-430","gurus","Medium",1,
    {"stem":"Which Sufi saint of Sadhaura came to Guru Gobind Singh’s aid at Bhangani?","options":["Pir Bhikhan Shah","Pir Buddhu Shah","Shah Inayat Qadiri","Sai Mian Mir"],"explanation":"Pir Buddhu Shah joined the battle with members of his family and his followers."},
    {"stem":"भंगाणी के युद्ध में सढ़ौरा के किस सूफ़ी संत ने गुरु गोबिंद सिंह जी की सहायता की?","options":["पीर भीखन शाह","पीर बुद्धू शाह","शाह इनायत क़ादरी","साईं मियाँ मीर"],"explanation":"पीर बुद्धू शाह अपने परिवार के सदस्यों और अनुयायियों के साथ युद्ध में शामिल हुए।"},
    {"stem":"ਭੰਗਾਣੀ ਦੀ ਲੜਾਈ ਵਿੱਚ ਸਢੌਰੇ ਦੇ ਕਿਹੜੇ ਸੂਫ਼ੀ ਸੰਤ ਨੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੀ ਮਦਦ ਕੀਤੀ?","options":["ਪੀਰ ਭੀਖਣ ਸ਼ਾਹ","ਪੀਰ ਬੁੱਧੂ ਸ਼ਾਹ","ਸ਼ਾਹ ਇਨਾਇਤ ਕਾਦਰੀ","ਸਾਈਂ ਮੀਆਂ ਮੀਰ"],"explanation":"ਪੀਰ ਬੁੱਧੂ ਸ਼ਾਹ ਆਪਣੇ ਪਰਿਵਾਰ ਦੇ ਜੀਆਂ ਅਤੇ ਮੁਰੀਦਾਂ ਨਾਲ ਲੜਾਈ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਏ।"}),
  // https://www.thesikhencyclopedia.com/hayat-khan/
  G("PGK-001-GAP-431","gurus","Hard",2,
    {"stem":"According to Bachittar Natak, which Udasi mahant fought Hayat Khan at Bhangani?","options":["Balu Hasna","Almast","Kirpal Das","Gurditta"],"explanation":"Mahant Kirpal Das confronted Hayat Khan after the latter joined the hill chiefs."},
    {"stem":"बचित्तर नाटक के अनुसार भंगाणी में किस उदासी महंत ने हयात ख़ान का सामना किया?","options":["बालू हसना","अलमस्त","किरपाल दास","गुरदित्ता"],"explanation":"हयात ख़ान पहाड़ी राजाओं की ओर से लड़ा। महंत किरपाल दास ने उसका सामना किया।"},
    {"stem":"ਬਚਿੱਤਰ ਨਾਟਕ ਅਨੁਸਾਰ ਭੰਗਾਣੀ ਵਿੱਚ ਕਿਹੜੇ ਉਦਾਸੀ ਮਹੰਤ ਨੇ ਹਯਾਤ ਖ਼ਾਨ ਦਾ ਮੁਕਾਬਲਾ ਕੀਤਾ?","options":["ਬਾਲੂ ਹਸਨਾ","ਅਲਮਸਤ","ਕਿਰਪਾਲ ਦਾਸ","ਗੁਰਦਿੱਤਾ"],"explanation":"ਹਯਾਤ ਖ਼ਾਨ ਪਹਾੜੀ ਰਾਜਿਆਂ ਵੱਲੋਂ ਲੜਿਆ। ਮਹੰਤ ਕਿਰਪਾਲ ਦਾਸ ਨੇ ਉਸ ਦਾ ਮੁਕਾਬਲਾ ਕੀਤਾ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/muslims-rulers-and-sufi-saints/alif-khan/
  G("PGK-001-GAP-432","gurus","Medium",1,
    {"stem":"Which ruler sought Guru Gobind Singh’s help against Alif Khan at Nadaun?","options":["Kirpal Chand of Kangra","Bhim Chand of Kahlur","Fateh Shah of Garhwal","Medini Prakash of Sirmaur"],"explanation":"Bhim Chand resisted Alif Khan’s demand for tribute and sought the Guru’s help."},
    {"stem":"नादौन में अलिफ़ ख़ान के विरुद्ध किस राजा ने गुरु गोबिंद सिंह जी से सहायता माँगी?","options":["कांगड़ा के किरपाल चंद","कहलूर के भीम चंद","गढ़वाल के फ़तेह शाह","सिरमौर के मेदिनी प्रकाश"],"explanation":"भीम चंद ने अलिफ़ ख़ान को कर देने से इनकार किया और गुरु जी से सहायता माँगी।"},
    {"stem":"ਨਦੌਣ ਵਿੱਚ ਅਲਿਫ਼ ਖ਼ਾਨ ਵਿਰੁੱਧ ਕਿਹੜੇ ਰਾਜੇ ਨੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਤੋਂ ਮਦਦ ਮੰਗੀ?","options":["ਕਾਂਗੜੇ ਦੇ ਕਿਰਪਾਲ ਚੰਦ","ਕਹਿਲੂਰ ਦੇ ਭੀਮ ਚੰਦ","ਗੜ੍ਹਵਾਲ ਦੇ ਫ਼ਤਿਹ ਸ਼ਾਹ","ਸਿਰਮੌਰ ਦੇ ਮੇਦਨੀ ਪ੍ਰਕਾਸ਼"],"explanation":"ਭੀਮ ਚੰਦ ਨੇ ਅਲਿਫ਼ ਖ਼ਾਨ ਨੂੰ ਕਰ ਦੇਣ ਤੋਂ ਇਨਕਾਰ ਕੀਤਾ ਤੇ ਗੁਰੂ ਜੀ ਤੋਂ ਮਦਦ ਮੰਗੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/muslims-rulers-and-sufi-saints/alif-khan/
  G("PGK-001-GAP-433","gurus","Medium",0,
    {"stem":"What was the immediate cause of the conflict at Nadaun in 1691?","options":["Collection of overdue tribute","Construction of a fort at Paonta","Succession to the throne of Delhi","Control of the salt trade"],"explanation":"Alif Khan was sent to recover arrears from the hill rulers. Some rulers resisted the demand."},
    {"stem":"1691 में नादौन की लड़ाई का तात्कालिक कारण क्या था?","options":["बकाया कर की वसूली","पांवटा में किले का निर्माण","दिल्ली की गद्दी का उत्तराधिकार","नमक के व्यापार पर नियंत्रण"],"explanation":"अलिफ़ ख़ान को पहाड़ी राजाओं से बकाया कर वसूलने भेजा गया था। कुछ राजाओं ने इसका विरोध किया।"},
    {"stem":"1691 ਵਿੱਚ ਨਦੌਣ ਦੀ ਲੜਾਈ ਦਾ ਫੌਰੀ ਕਾਰਨ ਕੀ ਸੀ?","options":["ਬਕਾਇਆ ਕਰ ਦੀ ਵਸੂਲੀ","ਪਾਉਂਟਾ ਵਿਖੇ ਕਿਲ੍ਹੇ ਦੀ ਉਸਾਰੀ","ਦਿੱਲੀ ਦੀ ਗੱਦੀ ਦੀ ਵਾਰਸਦਾਰੀ","ਲੂਣ ਦੇ ਵਪਾਰ ਉੱਤੇ ਕਬਜ਼ਾ"],"explanation":"ਅਲਿਫ਼ ਖ਼ਾਨ ਨੂੰ ਪਹਾੜੀ ਰਾਜਿਆਂ ਤੋਂ ਬਕਾਇਆ ਕਰ ਵਸੂਲਣ ਲਈ ਭੇਜਿਆ ਗਿਆ ਸੀ। ਕੁਝ ਰਾਜਿਆਂ ਨੇ ਇਸ ਦਾ ਵਿਰੋਧ ਕੀਤਾ।"}),
  // https://www.thesikhencyclopedia.com/punjab/tarapur/
  G("PGK-001-GAP-434","gurus","Medium",3,
    {"stem":"Which pair of forts formed part of the defences of Anandpur Sahib under Guru Gobind Singh?","options":["Lohgarh and Phillaur","Bathinda and Gobindgarh","Gobindgarh and Taragarh","Taragarh and Lohgarh"],"explanation":"Taragarh guarded the approach from Tarapur. Lohgarh was another fort in the Anandpur defences."},
    {"stem":"गुरु गोबिंद सिंह जी के समय कौन से दोनों किले आनंदपुर साहिब की रक्षा के लिए बने किलों में शामिल थे?","options":["लोहगढ़ और फिल्लौर","बठिंडा और गोबिंदगढ़","गोबिंदगढ़ और तारागढ़","तारागढ़ और लोहगढ़"],"explanation":"तारागढ़ का किला तारापुर की ओर से आने वाले रास्ते की रक्षा करता था। लोहगढ़ भी आनंदपुर के किलों में शामिल था।"},
    {"stem":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਸਮੇਂ ਕਿਹੜੇ ਦੋਵੇਂ ਕਿਲ੍ਹੇ ਆਨੰਦਪੁਰ ਸਾਹਿਬ ਦੀ ਰੱਖਿਆ ਲਈ ਬਣਾਏ ਗਏ ਸਨ?","options":["ਲੋਹਗੜ੍ਹ ਤੇ ਫਿਲੌਰ","ਬਠਿੰਡਾ ਤੇ ਗੋਬਿੰਦਗੜ੍ਹ","ਗੋਬਿੰਦਗੜ੍ਹ ਤੇ ਤਾਰਾਗੜ੍ਹ","ਤਾਰਾਗੜ੍ਹ ਤੇ ਲੋਹਗੜ੍ਹ"],"explanation":"ਤਾਰਾਗੜ੍ਹ ਦਾ ਕਿਲ੍ਹਾ ਤਾਰਾਪੁਰ ਵੱਲੋਂ ਆਉਂਦੇ ਰਾਹ ਦੀ ਰਾਖੀ ਕਰਦਾ ਸੀ। ਲੋਹਗੜ੍ਹ ਵੀ ਆਨੰਦਪੁਰ ਦੇ ਕਿਲ੍ਹਿਆਂ ਵਿੱਚੋਂ ਇੱਕ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sikh-martyrs/bachittar-singh-bhai/
  G("PGK-001-GAP-435","gurus","Medium",2,
    {"stem":"Who turned back the elephant sent to break down the gate of Lohgarh at Anandpur?","options":["Bhai Sangat Singh","Bhai Ude Singh","Bhai Bachittar Singh","Bhai Daya Singh"],"explanation":"Guru Gobind Singh chose Bhai Bachittar Singh to face the elephant. He struck it with a spear."},
    {"stem":"आनंदपुर में लोहगढ़ का फाटक तोड़ने के लिए भेजे गए हाथी को किसने पीछे मोड़ा?","options":["भाई संगत सिंह","भाई उदय सिंह","भाई बचित्तर सिंह","भाई दया सिंह"],"explanation":"गुरु गोबिंद सिंह जी ने हाथी का सामना करने के लिए भाई बचित्तर सिंह को चुना। उन्होंने भाले से वार किया।"},
    {"stem":"ਆਨੰਦਪੁਰ ਵਿੱਚ ਲੋਹਗੜ੍ਹ ਦਾ ਬੂਹਾ ਤੋੜਨ ਲਈ ਭੇਜੇ ਹਾਥੀ ਨੂੰ ਕਿਸ ਨੇ ਪਿੱਛੇ ਮੋੜਿਆ?","options":["ਭਾਈ ਸੰਗਤ ਸਿੰਘ","ਭਾਈ ਉਦੈ ਸਿੰਘ","ਭਾਈ ਬਚਿੱਤਰ ਸਿੰਘ","ਭਾਈ ਦਇਆ ਸਿੰਘ"],"explanation":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਹਾਥੀ ਦਾ ਮੁਕਾਬਲਾ ਕਰਨ ਲਈ ਭਾਈ ਬਚਿੱਤਰ ਸਿੰਘ ਨੂੰ ਚੁਣਿਆ। ਉਨ੍ਹਾਂ ਨੇ ਨੇਜ਼ੇ ਨਾਲ ਵਾਰ ਕੀਤਾ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/holgarh-sahib-gurudwara/
  G("PGK-001-GAP-436","gurus","Medium",1,
    {"stem":"At which fort in Anandpur Sahib did Guru Gobind Singh organise mock battles for Hola Mohalla?","options":["Anandgarh","Holgarh","Fatehgarh","Taragarh"],"explanation":"The mock battles at Holgarh gave the Sikhs an opportunity to practise military skills."},
    {"stem":"आनंदपुर साहिब के किस किले में गुरु गोबिंद सिंह जी ने होला मोहल्ला पर युद्ध का अभ्यास करवाया?","options":["आनंदगढ़","होलगढ़","फ़तेहगढ़","तारागढ़"],"explanation":"होलगढ़ में नकली लड़ाइयों के ज़रिए सिख युद्ध कौशल का अभ्यास करते थे।"},
    {"stem":"ਆਨੰਦਪੁਰ ਸਾਹਿਬ ਦੇ ਕਿਹੜੇ ਕਿਲ੍ਹੇ ਵਿੱਚ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਹੋਲਾ ਮਹੱਲਾ ਮੌਕੇ ਜੰਗੀ ਅਭਿਆਸ ਕਰਵਾਇਆ?","options":["ਆਨੰਦਗੜ੍ਹ","ਹੋਲਗੜ੍ਹ","ਫ਼ਤਿਹਗੜ੍ਹ","ਤਾਰਾਗੜ੍ਹ"],"explanation":"ਹੋਲਗੜ੍ਹ ਵਿੱਚ ਸਿੱਖ ਦੋ ਧਿਰਾਂ ਬਣਾ ਕੇ ਜੰਗ ਦੇ ਦਾਅ-ਪੇਚਾਂ ਦਾ ਅਭਿਆਸ ਕਰਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/biographical/khanday-di-pahul/
  G("PGK-001-GAP-437","gurus","Easy",3,
    {"stem":"What name was given to the Khalsa initiation introduced on Vaisakhi in 1699?","options":["Tankhah","Gurmatta","Charan Pahul","Khande di Pahul"],"explanation":"The rite takes its name from the double-edged khanda used to prepare Amrit."},
    {"stem":"1699 की बैसाखी पर खालसा पंथ में दीक्षा देने की जो विधि शुरू हुई, उसे क्या कहा जाता है?","options":["तनख़ाह","गुरमता","चरण पाहुल","खंडे दी पाहुल"],"explanation":"अमृत तैयार करने में दोधारी खंडे का प्रयोग होता है। इसी से इस विधि का नाम पड़ा।"},
    {"stem":"1699 ਦੀ ਵਿਸਾਖੀ ਨੂੰ ਖ਼ਾਲਸਾ ਪੰਥ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਸ਼ੁਰੂ ਕੀਤੀ ਗਈ ਰਸਮ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?","options":["ਤਨਖ਼ਾਹ","ਗੁਰਮਤਾ","ਚਰਨ ਪਾਹੁਲ","ਖੰਡੇ ਦੀ ਪਾਹੁਲ"],"explanation":"ਅੰਮ੍ਰਿਤ ਤਿਆਰ ਕਰਨ ਲਈ ਦੋਧਾਰਾ ਖੰਡਾ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। ਇਸੇ ਤੋਂ ਇਸ ਰਸਮ ਦਾ ਨਾਂ ਪਿਆ।"}),
  // https://www.thesikhencyclopedia.com/biographical/khanday-di-pahul/
  G("PGK-001-GAP-438","gurus","Medium",1,
    {"stem":"Which combination of vessel and weapon is used to prepare Amrit at an Amrit Sanchar?","options":["Iron bowl and kirpan","Iron bowl and khanda","Brass bowl and khanda","Copper bowl and spear"],"explanation":"The water and patasas are stirred with a double-edged khanda in a sarbloh bowl."},
    {"stem":"अमृत संचार के समय अमृत तैयार करने के लिए किस बर्तन और शस्त्र का प्रयोग होता है?","options":["लोहे का बाटा और किरपान","लोहे का बाटा और खंडा","पीतल का बाटा और खंडा","ताँबे का बाटा और भाला"],"explanation":"सरबलोह के बाटे में जल और पतासे डालकर दोधारी खंडा चलाया जाता है।"},
    {"stem":"ਅੰਮ੍ਰਿਤ ਸੰਚਾਰ ਵੇਲੇ ਅੰਮ੍ਰਿਤ ਤਿਆਰ ਕਰਨ ਲਈ ਕਿਹੜਾ ਭਾਂਡਾ ਤੇ ਸ਼ਸਤਰ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?","options":["ਲੋਹੇ ਦਾ ਬਾਟਾ ਤੇ ਕਿਰਪਾਨ","ਲੋਹੇ ਦਾ ਬਾਟਾ ਤੇ ਖੰਡਾ","ਪਿੱਤਲ ਦਾ ਬਾਟਾ ਤੇ ਖੰਡਾ","ਤਾਂਬੇ ਦਾ ਬਾਟਾ ਤੇ ਨੇਜ਼ਾ"],"explanation":"ਸਰਬਲੋਹ ਦੇ ਬਾਟੇ ਵਿੱਚ ਜਲ ਤੇ ਪਤਾਸੇ ਪਾ ਕੇ ਦੋਧਾਰਾ ਖੰਡਾ ਚਲਾਇਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://publication.sgpc.net/assets/publication_pdf/gurdwara_gazette_punjabi_pdf/2025/06/Gurdwara_Gazette_June_2025__1_.pdf#page=135
  G("PGK-001-GAP-439","gurus","Easy",0,
    {"stem":"After initiating the Panj Pyare, from whom did Guru Gobind Singh receive Amrit?","options":["The Panj Pyare","The court poets","The mahants of Kiratpur","The masands of Anandpur"],"explanation":"The five Sikhs who first received Amrit from the Guru then administered it to him."},
    {"stem":"पंज प्यारों को अमृत छकाने के बाद गुरु गोबिंद सिंह जी ने किससे अमृत छका?","options":["पंज प्यारों से","दरबारी कवियों से","कीरतपुर के महंतों से","आनंदपुर के मसंदों से"],"explanation":"जिन पाँच सिखों को गुरु जी ने पहले अमृत छकाया, उन्हीं ने फिर गुरु जी को अमृत छकाया।"},
    {"stem":"ਪੰਜ ਪਿਆਰਿਆਂ ਨੂੰ ਅੰਮ੍ਰਿਤ ਛਕਾਉਣ ਮਗਰੋਂ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਕਿਸ ਤੋਂ ਅੰਮ੍ਰਿਤ ਛਕਿਆ?","options":["ਪੰਜ ਪਿਆਰਿਆਂ ਤੋਂ","ਦਰਬਾਰੀ ਕਵੀਆਂ ਤੋਂ","ਕੀਰਤਪੁਰ ਦੇ ਮਹੰਤਾਂ ਤੋਂ","ਆਨੰਦਪੁਰ ਦੇ ਮਸੰਦਾਂ ਤੋਂ"],"explanation":"ਜਿਨ੍ਹਾਂ ਪੰਜ ਸਿੱਖਾਂ ਨੂੰ ਗੁਰੂ ਜੀ ਨੇ ਪਹਿਲਾਂ ਅੰਮ੍ਰਿਤ ਛਕਾਇਆ, ਉਨ੍ਹਾਂ ਨੇ ਹੀ ਫਿਰ ਗੁਰੂ ਜੀ ਨੂੰ ਅੰਮ੍ਰਿਤ ਛਕਾਇਆ।"}),
  // https://sgpc.net/gazette/2018/January/January-English.pdf#page=4
  G("PGK-001-GAP-440","gurus","Medium",2,
    {"stem":"What did the Panj Pyare taking Amrit from a common bowl signify?","options":["Seniority based on age","Appointment as regional representatives","Equality irrespective of caste","Division of military duties"],"explanation":"Sharing one bowl expressed the rejection of caste distinctions within the Khalsa."},
    {"stem":"पंज प्यारों के एक ही बाटे से अमृत छकने का क्या संदेश था?","options":["उम्र के अनुसार वरिष्ठता तय करना","क्षेत्रीय प्रतिनिधि नियुक्त करना","जाति का भेद मिटाकर समानता अपनाना","सैनिक ज़िम्मेदारियाँ बाँटना"],"explanation":"एक ही बाटे से अमृत छकना खालसा पंथ में जाति के भेद को नकारने का प्रतीक था।"},
    {"stem":"ਪੰਜ ਪਿਆਰਿਆਂ ਵੱਲੋਂ ਇੱਕੋ ਬਾਟੇ ਵਿੱਚੋਂ ਅੰਮ੍ਰਿਤ ਛਕਣ ਦਾ ਕੀ ਸੁਨੇਹਾ ਸੀ?","options":["ਉਮਰ ਅਨੁਸਾਰ ਦਰਜਾ ਤੈਅ ਕਰਨਾ","ਵੱਖ-ਵੱਖ ਇਲਾਕਿਆਂ ਦੇ ਨੁਮਾਇੰਦੇ ਥਾਪਣੇ","ਜਾਤ-ਪਾਤ ਦਾ ਭੇਦ ਮਿਟਾ ਕੇ ਬਰਾਬਰੀ ਅਪਣਾਉਣੀ","ਫ਼ੌਜੀ ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਵੰਡਣੀਆਂ"],"explanation":"ਇੱਕੋ ਬਾਟੇ ਵਿੱਚੋਂ ਅੰਮ੍ਰਿਤ ਛਕਣਾ ਖ਼ਾਲਸਾ ਪੰਥ ਵਿੱਚ ਜਾਤ-ਪਾਤ ਦੇ ਭੇਦ ਨੂੰ ਨਕਾਰਨ ਦਾ ਪ੍ਰਤੀਕ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/biographical/khanday-di-pahul/
  G("PGK-001-GAP-441","gurus","Hard",0,
    {"stem":"Which pair of compositions is recited while preparing Amrit according to the Sikh Rehat Maryada?","options":["Jaap Sahib and Anand Sahib","Sukhmani Sahib and Asa di Var","Anand Sahib and Asa di Var","Japji Sahib and Sukhmani Sahib"],"explanation":"The five prescribed readings include Jaap Sahib and Anand Sahib. Sukhmani Sahib and Asa di Var are outside this set."},
    {"stem":"सिख रहित मर्यादा के अनुसार अमृत तैयार करते समय किस जोड़ी की दोनों बाणियों का पाठ होता है?","options":["जाप साहिब और आनंद साहिब","सुखमनी साहिब और आसा दी वार","आनंद साहिब और आसा दी वार","जपुजी साहिब और सुखमनी साहिब"],"explanation":"तय पाँच बाणियों में जाप साहिब और आनंद साहिब शामिल हैं। सुखमनी साहिब और आसा दी वार इनमें शामिल नहीं हैं।"},
    {"stem":"ਸਿੱਖ ਰਹਿਤ ਮਰਯਾਦਾ ਅਨੁਸਾਰ ਅੰਮ੍ਰਿਤ ਤਿਆਰ ਕਰਨ ਵੇਲੇ ਕਿਹੜੀ ਜੋੜੀ ਦੀਆਂ ਦੋਵੇਂ ਬਾਣੀਆਂ ਪੜ੍ਹੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?","options":["ਜਾਪ ਸਾਹਿਬ ਤੇ ਅਨੰਦ ਸਾਹਿਬ","ਸੁਖਮਨੀ ਸਾਹਿਬ ਤੇ ਆਸਾ ਦੀ ਵਾਰ","ਅਨੰਦ ਸਾਹਿਬ ਤੇ ਆਸਾ ਦੀ ਵਾਰ","ਜਪੁਜੀ ਸਾਹਿਬ ਤੇ ਸੁਖਮਨੀ ਸਾਹਿਬ"],"explanation":"ਪੰਜ ਬਾਣੀਆਂ ਵਿੱਚ ਜਾਪ ਸਾਹਿਬ ਤੇ ਅਨੰਦ ਸਾਹਿਬ ਸ਼ਾਮਲ ਹਨ। ਸੁਖਮਨੀ ਸਾਹਿਬ ਤੇ ਆਸਾ ਦੀ ਵਾਰ ਇਨ੍ਹਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-442","gurus","Easy",3,
    {"stem":"Which list contains all five Kakkars of the Khalsa?","options":["Kesh, Khanda, Kara, Kachhera, Kirpan","Kesh, Kangha, Kara, Kachhera, Khanda","Kesh, Kangha, Kara, Kalgi, Kirpan","Kesh, Kangha, Kara, Kachhera, Kirpan"],"explanation":"The five are unshorn hair, a comb, an iron bracelet, a specific undergarment and a kirpan. The khanda and kalgi are outside this list."},
    {"stem":"किस सूची में खालसा पंथ के पाँचों ककार हैं?","options":["केश, खंडा, कड़ा, कछहरा, किरपान","केश, कंघा, कड़ा, कछहरा, खंडा","केश, कंघा, कड़ा, कलगी, किरपान","केश, कंघा, कड़ा, कछहरा, किरपान"],"explanation":"पाँच ककार हैं केश, कंघा, कड़ा, कछहरा और किरपान। खंडा और कलगी इनमें शामिल नहीं हैं।"},
    {"stem":"ਕਿਹੜੀ ਸੂਚੀ ਵਿੱਚ ਖ਼ਾਲਸਾ ਪੰਥ ਦੇ ਪੰਜੇ ਕਕਾਰ ਹਨ?","options":["ਕੇਸ, ਖੰਡਾ, ਕੜਾ, ਕਛਹਿਰਾ, ਕਿਰਪਾਨ","ਕੇਸ, ਕੰਘਾ, ਕੜਾ, ਕਛਹਿਰਾ, ਖੰਡਾ","ਕੇਸ, ਕੰਘਾ, ਕੜਾ, ਕਲਗੀ, ਕਿਰਪਾਨ","ਕੇਸ, ਕੰਘਾ, ਕੜਾ, ਕਛਹਿਰਾ, ਕਿਰਪਾਨ"],"explanation":"ਪੰਜ ਕਕਾਰ ਹਨ ਕੇਸ, ਕੰਘਾ, ਕੜਾ, ਕਛਹਿਰਾ ਤੇ ਕਿਰਪਾਨ। ਖੰਡਾ ਤੇ ਕਲਗੀ ਇਨ੍ਹਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-gobind-singh-sahib/
  G("PGK-001-GAP-443","gurus","Easy",2,
    {"stem":"Which of the five Kakkars is worn around the wrist?","options":["Kachhera","Kirpan","Kara","Kangha"],"explanation":"The kara is an iron bracelet. The kangha is a comb used to care for the hair."},
    {"stem":"पाँच ककारों में से कौन सा कलाई पर पहना जाता है?","options":["कछहरा","किरपान","कड़ा","कंघा"],"explanation":"कड़ा लोहे का होता है और कलाई पर पहना जाता है। कंघे से केश सँवारे जाते हैं।"},
    {"stem":"ਪੰਜ ਕਕਾਰਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਗੁੱਟ ਉੱਤੇ ਪਾਇਆ ਜਾਂਦਾ ਹੈ?","options":["ਕਛਹਿਰਾ","ਕਿਰਪਾਨ","ਕੜਾ","ਕੰਘਾ"],"explanation":"ਲੋਹੇ ਦਾ ਕੜਾ ਗੁੱਟ ਉੱਤੇ ਪਾਇਆ ਜਾਂਦਾ ਹੈ। ਕੰਘੇ ਨਾਲ ਕੇਸ ਸੰਵਾਰੇ ਜਾਂਦੇ ਹਨ।"}),
  // https://www.thesikhencyclopedia.com/muslims-rulers-and-sufi-saints/aurangzib-muhi-ud-din-muhammad-alamgir/
  G("PGK-001-GAP-444","gurus","Medium",3,
    {"stem":"Which promise made to Guru Gobind Singh at Anandpur was broken, as he later charged in the Zafarnama?","options":["Restoration of the fort at Paonta","Release of the hill chiefs","Exemption from land revenue","Safe passage on leaving Anandpur"],"explanation":"The besiegers promised a safe withdrawal but attacked the departing party. The Guru challenged the value of their oaths."},
    {"stem":"गुरु गोबिंद सिंह जी ने ज़फ़रनामा में आनंदपुर में किए गए किस वादे के टूटने का ज़िक्र किया?","options":["पांवटा का किला लौटाने का","पहाड़ी राजाओं को रिहा करने का","लगान माफ़ करने का","आनंदपुर से सुरक्षित जाने देने का"],"explanation":"घेरा डालने वालों ने सुरक्षित जाने देने का वादा किया था, फिर भी काफ़िले पर हमला हुआ। गुरु जी ने उनकी क़समों पर सवाल उठाया।"},
    {"stem":"ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਜ਼ਫ਼ਰਨਾਮੇ ਵਿੱਚ ਆਨੰਦਪੁਰ ਵਿਖੇ ਕੀਤਾ ਕਿਹੜਾ ਵਾਅਦਾ ਤੋੜਨ ਦਾ ਜ਼ਿਕਰ ਕੀਤਾ?","options":["ਪਾਉਂਟੇ ਦਾ ਕਿਲ੍ਹਾ ਮੋੜਨ ਦਾ","ਪਹਾੜੀ ਰਾਜਿਆਂ ਨੂੰ ਰਿਹਾਅ ਕਰਨ ਦਾ","ਲਗਾਨ ਮੁਆਫ਼ ਕਰਨ ਦਾ","ਆਨੰਦਪੁਰ ਤੋਂ ਸੁਰੱਖਿਅਤ ਜਾਣ ਦੇਣ ਦਾ"],"explanation":"ਘੇਰਾ ਪਾਉਣ ਵਾਲਿਆਂ ਨੇ ਸੁਰੱਖਿਅਤ ਜਾਣ ਦੇਣ ਦਾ ਵਾਅਦਾ ਕੀਤਾ ਸੀ, ਫਿਰ ਵੀ ਕਾਫ਼ਲੇ ਉੱਤੇ ਹਮਲਾ ਹੋਇਆ। ਗੁਰੂ ਜੀ ਨੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਕਸਮਾਂ ਉੱਤੇ ਸਵਾਲ ਉਠਾਇਆ।"}),
  // https://www.thesikhencyclopedia.com/ude-singh/
  G("PGK-001-GAP-445","gurus","Hard",2,
    {"stem":"Who took charge of the rearguard from Sahibzada Ajit Singh during the evacuation of Anandpur?","options":["Bhai Sangat Singh","Bhai Dharam Singh","Bhai Ude Singh","Bhai Mani Singh"],"explanation":"Bhai Ude Singh held off the pursuing force at Shahi Tibbi near Kiratpur and was martyred there."},
    {"stem":"आनंदपुर छोड़ते समय काफ़िले की पिछली टुकड़ी की कमान साहिबज़ादा अजीत सिंह से किसने सँभाली?","options":["भाई संगत सिंह","भाई धरम सिंह","भाई उदय सिंह","भाई मनी सिंह"],"explanation":"भाई उदय सिंह ने कीरतपुर के पास शाही टिब्बी में पीछा कर रही सेना को रोका और वहीं शहीद हुए।"},
    {"stem":"ਆਨੰਦਪੁਰ ਛੱਡਣ ਵੇਲੇ ਕਾਫ਼ਲੇ ਦੇ ਪਿਛਲੇ ਜਥੇ ਦੀ ਅਗਵਾਈ ਸਾਹਿਬਜ਼ਾਦਾ ਅਜੀਤ ਸਿੰਘ ਤੋਂ ਬਾਅਦ ਕਿਸ ਨੇ ਸੰਭਾਲੀ?","options":["ਭਾਈ ਸੰਗਤ ਸਿੰਘ","ਭਾਈ ਧਰਮ ਸਿੰਘ","ਭਾਈ ਉਦੈ ਸਿੰਘ","ਭਾਈ ਮਨੀ ਸਿੰਘ"],"explanation":"ਭਾਈ ਉਦੈ ਸਿੰਘ ਨੇ ਕੀਰਤਪੁਰ ਨੇੜੇ ਸ਼ਾਹੀ ਟਿੱਬੀ ਵਿਖੇ ਪਿੱਛਾ ਕਰ ਰਹੀ ਫ਼ੌਜ ਨੂੰ ਰੋਕਿਆ ਤੇ ਉੱਥੇ ਹੀ ਸ਼ਹੀਦ ਹੋਏ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/parivar-vichhora-gurdwara/
  G("PGK-001-GAP-446","gurus","Easy",3,
    {"stem":"While crossing which stream after leaving Anandpur did Guru Gobind Singh’s family become separated?","options":["Chakki","Swan","Bein","Sarsa"],"explanation":"The family was separated during the crossing of the swollen Sarsa. Gurdwara Parivar Vichhora Sahib commemorates the event."},
    {"stem":"आनंदपुर छोड़ने के बाद किस नदी को पार करते समय गुरु गोबिंद सिंह जी का परिवार बिछड़ गया?","options":["चक्की","स्वां","बेईं","सरसा"],"explanation":"उस समय सरसा नदी में बाढ़ आई हुई थी। गुरुद्वारा परिवार विछोड़ा साहिब इस घटना की याद में बना है।"},
    {"stem":"ਆਨੰਦਪੁਰ ਛੱਡਣ ਮਗਰੋਂ ਕਿਹੜੀ ਨਦੀ ਪਾਰ ਕਰਦਿਆਂ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦਾ ਪਰਿਵਾਰ ਵਿਛੜ ਗਿਆ?","options":["ਚੱਕੀ","ਸਵਾਂ","ਵੇਈਂ","ਸਰਸਾ"],"explanation":"ਉਸ ਵੇਲੇ ਸਰਸਾ ਨਦੀ ਚੜ੍ਹੀ ਹੋਈ ਸੀ। ਗੁਰਦੁਆਰਾ ਪਰਿਵਾਰ ਵਿਛੋੜਾ ਸਾਹਿਬ ਇਸ ਘਟਨਾ ਦੀ ਯਾਦ ਵਿੱਚ ਬਣਿਆ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/historical-gurdwaras-in-punjab/fatehgarh-sahib-gurdwara/
  G("PGK-001-GAP-447","gurus","Easy",3,
    {"stem":"Which two Sahibzadas stayed with Mata Gujri after the family was separated near the Sarsa?","options":["Ajit Singh and Jujhar Singh","Ajit Singh and Fateh Singh","Jujhar Singh and Zorawar Singh","Zorawar Singh and Fateh Singh"],"explanation":"The younger Sahibzadas stayed with their grandmother. Their elder brothers went with the Guru towards Chamkaur."},
    {"stem":"सरसा के पास परिवार बिछड़ने के बाद कौन से दो साहिबज़ादे माता गुजरी जी के साथ रहे?","options":["अजीत सिंह और जुझार सिंह","अजीत सिंह और फ़तेह सिंह","जुझार सिंह और ज़ोरावर सिंह","ज़ोरावर सिंह और फ़तेह सिंह"],"explanation":"छोटे साहिबज़ादे अपनी दादी जी के साथ रहे। बड़े साहिबज़ादे गुरु जी के साथ चमकौर की ओर गए।"},
    {"stem":"ਸਰਸਾ ਕੋਲ ਪਰਿਵਾਰ ਵਿਛੜਨ ਮਗਰੋਂ ਕਿਹੜੇ ਦੋ ਸਾਹਿਬਜ਼ਾਦੇ ਮਾਤਾ ਗੁਜਰੀ ਜੀ ਨਾਲ ਰਹੇ?","options":["ਅਜੀਤ ਸਿੰਘ ਤੇ ਜੁਝਾਰ ਸਿੰਘ","ਅਜੀਤ ਸਿੰਘ ਤੇ ਫ਼ਤਿਹ ਸਿੰਘ","ਜੁਝਾਰ ਸਿੰਘ ਤੇ ਜ਼ੋਰਾਵਰ ਸਿੰਘ","ਜ਼ੋਰਾਵਰ ਸਿੰਘ ਤੇ ਫ਼ਤਿਹ ਸਿੰਘ"],"explanation":"ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦੇ ਆਪਣੀ ਦਾਦੀ ਜੀ ਨਾਲ ਰਹੇ। ਵੱਡੇ ਸਾਹਿਬਜ਼ਾਦੇ ਗੁਰੂ ਜੀ ਨਾਲ ਚਮਕੌਰ ਵੱਲ ਗਏ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/gurudwara-sri-katalgarh-sahib-chamkaur-sahib/
  G("PGK-001-GAP-448","gurus","Medium",0,
    {"stem":"Whose collective decision did Guru Gobind Singh accept when he left the garhi at Chamkaur?","options":["Five Sikhs inside the garhi","The hill chiefs","The masands of Sirhind","The Mughal commanders"],"explanation":"Five Sikhs in the besieged garhi adopted a gurmata calling on the Guru to leave."},
    {"stem":"चमकौर की गढ़ी छोड़ते समय गुरु गोबिंद सिंह जी ने किसका सामूहिक फ़ैसला स्वीकार किया?","options":["गढ़ी में मौजूद पाँच सिखों का","पहाड़ी राजाओं का","सरहिंद के मसंदों का","मुग़ल सेनापतियों का"],"explanation":"घिरी हुई गढ़ी में पाँच सिखों ने गुरमता किया कि गुरु जी गढ़ी छोड़ दें।"},
    {"stem":"ਚਮਕੌਰ ਦੀ ਗੜ੍ਹੀ ਛੱਡਣ ਵੇਲੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਕਿਸ ਦਾ ਸਾਂਝਾ ਫ਼ੈਸਲਾ ਮੰਨਿਆ?","options":["ਗੜ੍ਹੀ ਵਿਚਲੇ ਪੰਜ ਸਿੱਖਾਂ ਦਾ","ਪਹਾੜੀ ਰਾਜਿਆਂ ਦਾ","ਸਰਹਿੰਦ ਦੇ ਮਸੰਦਾਂ ਦਾ","ਮੁਗ਼ਲ ਸੈਨਾਪਤੀਆਂ ਦਾ"],"explanation":"ਘੇਰੇ ਵਿੱਚ ਆਈ ਗੜ੍ਹੀ ਅੰਦਰ ਪੰਜ ਸਿੱਖਾਂ ਨੇ ਗੁਰਮਤਾ ਕੀਤਾ ਕਿ ਗੁਰੂ ਜੀ ਗੜ੍ਹੀ ਛੱਡ ਜਾਣ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/gurudwara-sri-katalgarh-sahib-chamkaur-sahib/
  G("PGK-001-GAP-449","gurus","Hard",1,
    {"stem":"Which three of the original Panj Pyare were martyred at Chamkaur?","options":["Dharam Singh, Mohkam Singh, Sahib Singh","Himmat Singh, Mohkam Singh, Sahib Singh","Daya Singh, Dharam Singh, Sahib Singh","Himmat Singh, Daya Singh, Mohkam Singh"],"explanation":"Himmat Singh, Mohkam Singh and Sahib Singh fell at Chamkaur. Daya Singh and Dharam Singh survived."},
    {"stem":"पहले पंज प्यारों में से कौन से तीन चमकौर में शहीद हुए?","options":["धरम सिंह, मोहकम सिंह, साहिब सिंह","हिम्मत सिंह, मोहकम सिंह, साहिब सिंह","दया सिंह, धरम सिंह, साहिब सिंह","हिम्मत सिंह, दया सिंह, मोहकम सिंह"],"explanation":"हिम्मत सिंह, मोहकम सिंह और साहिब सिंह चमकौर में शहीद हुए। दया सिंह और धरम सिंह इस लड़ाई में जीवित बचे।"},
    {"stem":"ਪਹਿਲੇ ਪੰਜ ਪਿਆਰਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੇ ਤਿੰਨ ਚਮਕੌਰ ਵਿੱਚ ਸ਼ਹੀਦ ਹੋਏ?","options":["ਧਰਮ ਸਿੰਘ, ਮੋਹਕਮ ਸਿੰਘ, ਸਾਹਿਬ ਸਿੰਘ","ਹਿੰਮਤ ਸਿੰਘ, ਮੋਹਕਮ ਸਿੰਘ, ਸਾਹਿਬ ਸਿੰਘ","ਦਇਆ ਸਿੰਘ, ਧਰਮ ਸਿੰਘ, ਸਾਹਿਬ ਸਿੰਘ","ਹਿੰਮਤ ਸਿੰਘ, ਦਇਆ ਸਿੰਘ, ਮੋਹਕਮ ਸਿੰਘ"],"explanation":"ਹਿੰਮਤ ਸਿੰਘ, ਮੋਹਕਮ ਸਿੰਘ ਤੇ ਸਾਹਿਬ ਸਿੰਘ ਚਮਕੌਰ ਵਿੱਚ ਸ਼ਹੀਦ ਹੋਏ। ਦਇਆ ਸਿੰਘ ਤੇ ਧਰਮ ਸਿੰਘ ਇਸ ਲੜਾਈ ਵਿੱਚੋਂ ਬਚ ਗਏ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/gurudwara-sri-katalgarh-sahib-chamkaur-sahib/
  G("PGK-001-GAP-450","gurus","Medium",0,
    {"stem":"Which gurdwara at Chamkaur marks the battlefield where the elder Sahibzadas were martyred?","options":["Katalgarh Sahib","Tarri Sahib","Damdama Sahib","Garhi Sahib"],"explanation":"Garhi Sahib marks the defensive position. Katalgarh Sahib commemorates the martyrs who fought outside it."},
    {"stem":"चमकौर में कौन सा गुरुद्वारा उस रणभूमि पर बना है जहाँ बड़े साहिबज़ादे शहीद हुए?","options":["कतलगढ़ साहिब","ताड़ी साहिब","दमदमा साहिब","गढ़ी साहिब"],"explanation":"गढ़ी साहिब वहाँ है जहाँ सिखों ने मोर्चा लिया था। कतलगढ़ साहिब गढ़ी से बाहर लड़ते हुए शहीद होने वालों की याद में बना है।"},
    {"stem":"ਚਮਕੌਰ ਵਿੱਚ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਉਸ ਮੈਦਾਨ ਵਿੱਚ ਬਣਿਆ ਹੈ ਜਿੱਥੇ ਵੱਡੇ ਸਾਹਿਬਜ਼ਾਦੇ ਸ਼ਹੀਦ ਹੋਏ?","options":["ਕਤਲਗੜ੍ਹ ਸਾਹਿਬ","ਤਾੜੀ ਸਾਹਿਬ","ਦਮਦਮਾ ਸਾਹਿਬ","ਗੜ੍ਹੀ ਸਾਹਿਬ"],"explanation":"ਗੜ੍ਹੀ ਸਾਹਿਬ ਉਸ ਥਾਂ ਹੈ ਜਿੱਥੇ ਸਿੱਖਾਂ ਨੇ ਮੋਰਚਾ ਲਾਇਆ ਸੀ। ਕਤਲਗੜ੍ਹ ਸਾਹਿਬ ਗੜ੍ਹੀ ਤੋਂ ਬਾਹਰ ਲੜਦਿਆਂ ਸ਼ਹੀਦ ਹੋਏ ਸਿੱਖਾਂ ਦੀ ਯਾਦ ਵਿੱਚ ਬਣਿਆ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/sangat-singh/
  G("PGK-001-GAP-451","gurus","Hard",3,
    {"stem":"According to Sikh tradition, who wore Guru Gobind Singh’s plume to mislead the besiegers at Chamkaur?","options":["Bhai Bachittar Singh","Bhai Ude Singh","Bhai Mahan Singh","Bhai Sangat Singh"],"explanation":"Bhai Sangat Singh resembled the Guru. He put on the Guru’s attire and plume as the Guru left the garhi."},
    {"stem":"सिख परंपरा के अनुसार चमकौर में घेरा डालने वाली सेना को भ्रम में रखने के लिए गुरु गोबिंद सिंह जी की कलगी किसने पहनी?","options":["भाई बचित्तर सिंह","भाई उदय सिंह","भाई महान सिंह","भाई संगत सिंह"],"explanation":"भाई संगत सिंह की शक्ल गुरु जी से मिलती थी। गुरु जी के गढ़ी छोड़ते समय उन्होंने गुरु जी की पोशाक और कलगी पहनी।"},
    {"stem":"ਸਿੱਖ ਰਵਾਇਤ ਅਨੁਸਾਰ ਚਮਕੌਰ ਵਿੱਚ ਘੇਰਾ ਪਾਉਣ ਵਾਲੀ ਫ਼ੌਜ ਨੂੰ ਭੁਲੇਖੇ ਵਿੱਚ ਰੱਖਣ ਲਈ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੀ ਕਲਗੀ ਕਿਸ ਨੇ ਸਜਾਈ?","options":["ਭਾਈ ਬਚਿੱਤਰ ਸਿੰਘ","ਭਾਈ ਉਦੈ ਸਿੰਘ","ਭਾਈ ਮਹਾਂ ਸਿੰਘ","ਭਾਈ ਸੰਗਤ ਸਿੰਘ"],"explanation":"ਭਾਈ ਸੰਗਤ ਸਿੰਘ ਦੀ ਸ਼ਕਲ ਗੁਰੂ ਜੀ ਨਾਲ ਮਿਲਦੀ ਸੀ। ਗੁਰੂ ਜੀ ਦੇ ਗੜ੍ਹੀ ਛੱਡਣ ਵੇਲੇ ਉਨ੍ਹਾਂ ਨੇ ਗੁਰੂ ਜੀ ਦਾ ਬਾਣਾ ਪਾਇਆ ਤੇ ਕਲਗੀ ਸਜਾਈ।"}),
  // https://www.thesikhencyclopedia.com/punjab/machhivara/
  G("PGK-001-GAP-452","gurus","Medium",1,
    {"stem":"By what title did Ghani Khan and Nabi Khan introduce Guru Gobind Singh while escorting him from Machhiwara?","options":["Pir of Sirhind","Uch da Pir","Pir of Multan","Pir of Pakpattan"],"explanation":"They presented the Guru as a holy man from Uch so that he could pass through the area undetected."},
    {"stem":"माछीवाड़ा से गुरु गोबिंद सिंह जी को ले जाते समय गनी ख़ान और नबी ख़ान ने उनका क्या परिचय दिया?","options":["सरहिंद के पीर","उच्च के पीर","मुल्तान के पीर","पाकपत्तन के पीर"],"explanation":"गुरु जी को पहचान से बचाने के लिए दोनों भाइयों ने उन्हें उच्च से आए पीर के रूप में पेश किया।"},
    {"stem":"ਮਾਛੀਵਾੜੇ ਤੋਂ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੂੰ ਲੈ ਕੇ ਜਾਣ ਵੇਲੇ ਗਨੀ ਖ਼ਾਨ ਤੇ ਨਬੀ ਖ਼ਾਨ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ ਕਿਸ ਨਾਂ ਨਾਲ ਪੇਸ਼ ਕੀਤਾ?","options":["ਸਰਹਿੰਦ ਦਾ ਪੀਰ","ਉੱਚ ਦਾ ਪੀਰ","ਮੁਲਤਾਨ ਦਾ ਪੀਰ","ਪਾਕਪਟਨ ਦਾ ਪੀਰ"],"explanation":"ਗੁਰੂ ਜੀ ਦੀ ਪਛਾਣ ਲੁਕਾਉਣ ਲਈ ਦੋਵਾਂ ਭਰਾਵਾਂ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ ਉੱਚ ਤੋਂ ਆਏ ਪੀਰ ਵਜੋਂ ਪੇਸ਼ ਕੀਤਾ।"}),
  // https://www.thesikhencyclopedia.com/gulaba/
  G("PGK-001-GAP-453","gurus","Hard",2,
    {"stem":"Whose home at Machhiwara is commemorated by Gurdwara Chaubara Sahib?","options":["Todar Mal’s","Rai Kalha’s","Gulaba’s","Pir Buddhu Shah’s"],"explanation":"Gulaba gave shelter to Guru Gobind Singh and his companions after the Battle of Chamkaur."},
    {"stem":"माछीवाड़ा में गुरुद्वारा चौबारा साहिब किसके घर की जगह बना है?","options":["टोडर मल","राय कल्हा","गुलाबा","पीर बुद्धू शाह"],"explanation":"चमकौर के युद्ध के बाद गुलाबा ने गुरु गोबिंद सिंह जी और उनके साथियों को अपने घर में ठहराया था।"},
    {"stem":"ਮਾਛੀਵਾੜੇ ਵਿੱਚ ਗੁਰਦੁਆਰਾ ਚੁਬਾਰਾ ਸਾਹਿਬ ਕਿਸ ਦੇ ਘਰ ਵਾਲੀ ਥਾਂ ਬਣਿਆ ਹੈ?","options":["ਟੋਡਰ ਮੱਲ","ਰਾਏ ਕੱਲ੍ਹਾ","ਗੁਲਾਬਾ","ਪੀਰ ਬੁੱਧੂ ਸ਼ਾਹ"],"explanation":"ਚਮਕੌਰ ਦੀ ਲੜਾਈ ਮਗਰੋਂ ਗੁਲਾਬੇ ਨੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਸਾਥੀਆਂ ਨੂੰ ਆਪਣੇ ਘਰ ਠਹਿਰਾਇਆ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/punjab/machhivara/
  G("PGK-001-GAP-454","gurus","Medium",1,
    {"stem":"In what order did Guru Gobind Singh reach these places after leaving Anandpur?","options":["Machhiwara → Chamkaur → Raikot","Chamkaur → Machhiwara → Raikot","Raikot → Chamkaur → Machhiwara","Chamkaur → Raikot → Machhiwara"],"explanation":"After leaving the garhi at Chamkaur, the Guru reached Machhiwara. He later received help from Rai Kalha at Raikot."},
    {"stem":"आनंदपुर छोड़ने के बाद गुरु गोबिंद सिंह जी इन स्थानों पर किस क्रम में पहुँचे?","options":["माछीवाड़ा → चमकौर → रायकोट","चमकौर → माछीवाड़ा → रायकोट","रायकोट → चमकौर → माछीवाड़ा","चमकौर → रायकोट → माछीवाड़ा"],"explanation":"चमकौर की गढ़ी से निकलकर गुरु जी माछीवाड़ा पहुँचे। बाद में रायकोट में राय कल्हा ने उनकी सहायता की।"},
    {"stem":"ਆਨੰਦਪੁਰ ਛੱਡਣ ਮਗਰੋਂ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਇਨ੍ਹਾਂ ਥਾਵਾਂ ’ਤੇ ਕਿਸ ਕ੍ਰਮ ਵਿੱਚ ਪਹੁੰਚੇ?","options":["ਮਾਛੀਵਾੜਾ → ਚਮਕੌਰ → ਰਾਏਕੋਟ","ਚਮਕੌਰ → ਮਾਛੀਵਾੜਾ → ਰਾਏਕੋਟ","ਰਾਏਕੋਟ → ਚਮਕੌਰ → ਮਾਛੀਵਾੜਾ","ਚਮਕੌਰ → ਰਾਏਕੋਟ → ਮਾਛੀਵਾੜਾ"],"explanation":"ਚਮਕੌਰ ਦੀ ਗੜ੍ਹੀ ਤੋਂ ਨਿਕਲ ਕੇ ਗੁਰੂ ਜੀ ਮਾਛੀਵਾੜੇ ਪਹੁੰਚੇ। ਬਾਅਦ ਵਿੱਚ ਰਾਏਕੋਟ ਵਿਖੇ ਰਾਏ ਕੱਲ੍ਹਾ ਨੇ ਉਨ੍ਹਾਂ ਦੀ ਮਦਦ ਕੀਤੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/historical-gurdwaras-in-punjab/fatehgarh-sahib-gurdwara/
  G("PGK-001-GAP-455","gurus","Medium",2,
    {"stem":"According to Sikh tradition, who took Mata Gujri and the younger Sahibzadas to his village after the family was separated?","options":["Gulaba","Todar Mal","Gangu","Rai Kalha"],"explanation":"Gangu had worked as a cook in the Guru’s household. He offered to take them to his home."},
    {"stem":"सिख परंपरा के अनुसार परिवार बिछड़ने के बाद माता गुजरी जी और छोटे साहिबज़ादों को कौन अपने गाँव ले गया?","options":["गुलाबा","टोडर मल","गंगू","राय कल्हा"],"explanation":"गंगू गुरु जी के घर में रसोइए का काम कर चुका था। उसने उन्हें अपने घर ले जाने की पेशकश की।"},
    {"stem":"ਸਿੱਖ ਰਵਾਇਤ ਅਨੁਸਾਰ ਪਰਿਵਾਰ ਵਿਛੜਨ ਮਗਰੋਂ ਮਾਤਾ ਗੁਜਰੀ ਜੀ ਤੇ ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਨੂੰ ਕੌਣ ਆਪਣੇ ਪਿੰਡ ਲੈ ਗਿਆ?","options":["ਗੁਲਾਬਾ","ਟੋਡਰ ਮੱਲ","ਗੰਗੂ","ਰਾਏ ਕੱਲ੍ਹਾ"],"explanation":"ਗੰਗੂ ਗੁਰੂ ਘਰ ਵਿੱਚ ਰਸੋਈਏ ਦਾ ਕੰਮ ਕਰਦਾ ਰਿਹਾ ਸੀ। ਉਸ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ ਆਪਣੇ ਘਰ ਲੈ ਜਾਣ ਦੀ ਪੇਸ਼ਕਸ਼ ਕੀਤੀ।"}),
  // https://fatehgarhsahib.nic.in/tourist-place/gurudwara-fatehgarh-sahib/
  G("PGK-001-GAP-456","gurus","Easy",0,
    {"stem":"Where were Mata Gujri and the younger Sahibzadas held in custody at Sirhind?","options":["Thanda Burj","Rang Mahal","Qila Mubarak","Sheesh Mahal"],"explanation":"They were confined in the Thanda Burj during winter. The tower is remembered at Fatehgarh Sahib."},
    {"stem":"सरहिंद में माता गुजरी जी और छोटे साहिबज़ादों को कहाँ बंदी बनाकर रखा गया था?","options":["ठंडा बुर्ज","रंग महल","किला मुबारक","शीश महल"],"explanation":"सर्दी में उन्हें ठंडे बुर्ज में रखा गया था। फ़तेहगढ़ साहिब में इस स्थान की याद आज भी सुरक्षित है।"},
    {"stem":"ਸਰਹਿੰਦ ਵਿੱਚ ਮਾਤਾ ਗੁਜਰੀ ਜੀ ਤੇ ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਨੂੰ ਕਿੱਥੇ ਕੈਦ ਕਰ ਕੇ ਰੱਖਿਆ ਗਿਆ ਸੀ?","options":["ਠੰਢਾ ਬੁਰਜ","ਰੰਗ ਮਹਿਲ","ਕਿਲ੍ਹਾ ਮੁਬਾਰਕ","ਸ਼ੀਸ਼ ਮਹਿਲ"],"explanation":"ਸਰਦੀ ਵਿੱਚ ਉਨ੍ਹਾਂ ਨੂੰ ਠੰਢੇ ਬੁਰਜ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਸੀ। ਫ਼ਤਿਹਗੜ੍ਹ ਸਾਹਿਬ ਵਿਖੇ ਇਸ ਥਾਂ ਦੀ ਯਾਦ ਅੱਜ ਵੀ ਕਾਇਮ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/muslims-rulers-and-sufi-saints/sher-muhammad-khan-nawab/
  G("PGK-001-GAP-457","gurus","Medium",3,
    {"stem":"Who spoke against the execution of the younger Sahibzadas at Sirhind?","options":["Wazir Khan","Alif Khan","Munim Khan","Sher Muhammad Khan"],"explanation":"Sher Muhammad Khan, the Nawab of Malerkotla, argued that the children should not be punished for their father’s actions. His protest is remembered as the Haah da Naara."},
    {"stem":"सरहिंद में छोटे साहिबज़ादों को मौत की सज़ा देने का विरोध किसने किया?","options":["वज़ीर ख़ान","अलिफ़ ख़ान","मुनीम ख़ान","शेर मुहम्मद ख़ान"],"explanation":"मलेरकोटला के नवाब शेर मुहम्मद ख़ान ने कहा कि पिता के कार्यों की सज़ा बच्चों को नहीं दी जानी चाहिए। उनके विरोध को ‘हाअ दा नारा’ के रूप में याद किया जाता है।"},
    {"stem":"ਸਰਹਿੰਦ ਵਿੱਚ ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਨੂੰ ਮੌਤ ਦੀ ਸਜ਼ਾ ਦੇਣ ਦਾ ਵਿਰੋਧ ਕਿਸ ਨੇ ਕੀਤਾ?","options":["ਵਜ਼ੀਰ ਖ਼ਾਨ","ਅਲਿਫ਼ ਖ਼ਾਨ","ਮੁਨੀਮ ਖ਼ਾਨ","ਸ਼ੇਰ ਮੁਹੰਮਦ ਖ਼ਾਨ"],"explanation":"ਮਲੇਰਕੋਟਲਾ ਦੇ ਨਵਾਬ ਸ਼ੇਰ ਮੁਹੰਮਦ ਖ਼ਾਨ ਨੇ ਕਿਹਾ ਕਿ ਪਿਤਾ ਦੇ ਕੰਮਾਂ ਦੀ ਸਜ਼ਾ ਬੱਚਿਆਂ ਨੂੰ ਨਹੀਂ ਦੇਣੀ ਚਾਹੀਦੀ। ਉਨ੍ਹਾਂ ਦੇ ਇਸ ਵਿਰੋਧ ਨੂੰ ‘ਹਾਅ ਦਾ ਨਾਅਰਾ’ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/gurudwara-fatehgarh-sahib/
  G("PGK-001-GAP-458","gurus","Medium",1,
    {"stem":"According to Sikh tradition, who bought the land for the cremation of Mata Gujri and the younger Sahibzadas?","options":["Rai Kalha","Diwan Todar Mal","Bhai Mani Singh","Bhai Mahan Singh"],"explanation":"Diwan Todar Mal secured the land with gold coins. Gurdwara Jyoti Sarup Sahib marks the cremation site."},
    {"stem":"सिख परंपरा के अनुसार माता गुजरी जी और छोटे साहिबज़ादों के अंतिम संस्कार के लिए ज़मीन किसने ख़रीदी?","options":["राय कल्हा","दीवान टोडर मल","भाई मनी सिंह","भाई महान सिंह"],"explanation":"दीवान टोडर मल ने सोने की मोहरें देकर ज़मीन ख़रीदी। वहाँ आज गुरुद्वारा ज्योति सरूप साहिब है।"},
    {"stem":"ਸਿੱਖ ਰਵਾਇਤ ਅਨੁਸਾਰ ਮਾਤਾ ਗੁਜਰੀ ਜੀ ਤੇ ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਦੇ ਅੰਤਿਮ ਸੰਸਕਾਰ ਲਈ ਜ਼ਮੀਨ ਕਿਸ ਨੇ ਖ਼ਰੀਦੀ?","options":["ਰਾਏ ਕੱਲ੍ਹਾ","ਦੀਵਾਨ ਟੋਡਰ ਮੱਲ","ਭਾਈ ਮਨੀ ਸਿੰਘ","ਭਾਈ ਮਹਾਂ ਸਿੰਘ"],"explanation":"ਦੀਵਾਨ ਟੋਡਰ ਮੱਲ ਨੇ ਸੋਨੇ ਦੀਆਂ ਮੋਹਰਾਂ ਦੇ ਕੇ ਜ਼ਮੀਨ ਖ਼ਰੀਦੀ। ਉੱਥੇ ਅੱਜ ਗੁਰਦੁਆਰਾ ਜੋਤੀ ਸਰੂਪ ਸਾਹਿਬ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/gurudwara-mata-sundri-delhi/
  G("PGK-001-GAP-459","gurus","Easy",1,
    {"stem":"What is the literal meaning of the title Zafarnama?","options":["Record of Battles","Letter of Victory","Book of Prayer","Code of Conduct"],"explanation":"In Persian, zafar means victory and nama here means a letter. Guru Gobind Singh addressed it to Aurangzeb."},
    {"stem":"‘ज़फ़रनामा’ शीर्षक का शाब्दिक अर्थ क्या है?","options":["युद्धों का विवरण","विजय का पत्र","प्रार्थना की पुस्तक","आचार संहिता"],"explanation":"फ़ारसी में ‘ज़फ़र’ का अर्थ विजय और यहाँ ‘नामा’ का अर्थ पत्र है। गुरु गोबिंद सिंह जी ने यह पत्र औरंगज़ेब को लिखा था।"},
    {"stem":"‘ਜ਼ਫ਼ਰਨਾਮਾ’ ਸਿਰਲੇਖ ਦਾ ਸ਼ਾਬਦਿਕ ਅਰਥ ਕੀ ਹੈ?","options":["ਲੜਾਈਆਂ ਦਾ ਵੇਰਵਾ","ਜਿੱਤ ਦੀ ਚਿੱਠੀ","ਅਰਦਾਸ ਦੀ ਪੁਸਤਕ","ਰਹਿਤ ਦੇ ਨਿਯਮ"],"explanation":"ਫ਼ਾਰਸੀ ਵਿੱਚ ‘ਜ਼ਫ਼ਰ’ ਦਾ ਅਰਥ ਜਿੱਤ ਤੇ ਇੱਥੇ ‘ਨਾਮਾ’ ਦਾ ਅਰਥ ਚਿੱਠੀ ਹੈ। ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਇਹ ਚਿੱਠੀ ਔਰੰਗਜ਼ੇਬ ਨੂੰ ਲਿਖੀ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/in-the-times-of-gurus-1469-1708/bedava/
  G("PGK-001-GAP-460","gurus","Medium",1,
    {"stem":"In the account of the Chali Mukte, what was the bedava?","options":["A Mughal order granting safe passage","A written renunciation of allegiance to the Guru","A record of land donated to the Khalsa","A pledge to defend Anandpur"],"explanation":"The Sikhs had declared in writing that they were no longer the Guru’s Sikhs. Tearing up the document signified reconciliation."},
    {"stem":"चाली मुक्तों की कथा में ‘बेदावा’ क्या था?","options":["सुरक्षित मार्ग देने का मुग़ल आदेश","गुरु जी का साथ छोड़ने की लिखित घोषणा","खालसा पंथ को दान में मिली ज़मीन का लेखा","आनंदपुर की रक्षा की शपथ"],"explanation":"सिखों ने लिख दिया था कि वे अब गुरु जी के सिख नहीं हैं। बेदावा फाड़ने का अर्थ था कि उनका रिश्ता फिर जुड़ गया।"},
    {"stem":"ਚਾਲੀ ਮੁਕਤਿਆਂ ਦੇ ਇਤਿਹਾਸ ਵਿੱਚ ‘ਬੇਦਾਵਾ’ ਕੀ ਸੀ?","options":["ਸੁਰੱਖਿਅਤ ਲਾਂਘਾ ਦੇਣ ਦਾ ਮੁਗ਼ਲ ਹੁਕਮ","ਗੁਰੂ ਜੀ ਦਾ ਸਾਥ ਛੱਡਣ ਬਾਰੇ ਲਿਖਤ","ਖ਼ਾਲਸਾ ਪੰਥ ਨੂੰ ਦਾਨ ਵਿੱਚ ਮਿਲੀ ਜ਼ਮੀਨ ਦਾ ਹਿਸਾਬ","ਆਨੰਦਪੁਰ ਦੀ ਰਾਖੀ ਦੀ ਸਹੁੰ"],"explanation":"ਸਿੱਖਾਂ ਨੇ ਲਿਖ ਦਿੱਤਾ ਸੀ ਕਿ ਉਹ ਹੁਣ ਗੁਰੂ ਜੀ ਦੇ ਸਿੱਖ ਨਹੀਂ ਹਨ। ਬੇਦਾਵਾ ਪਾੜਨ ਦਾ ਅਰਥ ਸੀ ਕਿ ਟੁੱਟੀ ਹੋਈ ਸਾਂਝ ਮੁੜ ਜੁੜ ਗਈ।"}),
  // https://www.thesikhencyclopedia.com/punjab/muktsar-2/
  G("PGK-001-GAP-461","gurus","Hard",3,
    {"stem":"Why did the Sikhs spread sheets over bushes near the water at Khidrana?","options":["To collect rainwater","To signal their surrender","To mark a route for reinforcements","To give the impression of a tented camp"],"explanation":"The sheets looked like tents from a distance. The pursuing troops halted when they saw the apparent camp."},
    {"stem":"खिदराना में पानी के पास सिखों ने झाड़ियों पर चादरें क्यों फैलाईं?","options":["बारिश का पानी इकट्ठा करने के लिए","आत्मसमर्पण का संकेत देने के लिए","पीछे से आ रही मददगार सेना को रास्ता दिखाने के लिए","तंबुओं का भ्रम पैदा करने के लिए"],"explanation":"दूर से चादरें तंबुओं जैसी दिखती थीं। वहाँ पड़ाव समझकर पीछा कर रही सेना रुक गई।"},
    {"stem":"ਖਿਦਰਾਣੇ ਦੀ ਢਾਬ ਕੋਲ ਸਿੱਖਾਂ ਨੇ ਝਾੜੀਆਂ ਉੱਤੇ ਚਾਦਰਾਂ ਕਿਉਂ ਵਿਛਾਈਆਂ?","options":["ਮੀਂਹ ਦਾ ਪਾਣੀ ਇਕੱਠਾ ਕਰਨ ਲਈ","ਹਥਿਆਰ ਸੁੱਟਣ ਦਾ ਇਸ਼ਾਰਾ ਦੇਣ ਲਈ","ਪਿੱਛੋਂ ਆ ਰਹੀ ਮਦਦਗਾਰ ਫ਼ੌਜ ਨੂੰ ਰਾਹ ਦਿਖਾਉਣ ਲਈ","ਤੰਬੂ ਲੱਗੇ ਹੋਣ ਦਾ ਭੁਲੇਖਾ ਪਾਉਣ ਲਈ"],"explanation":"ਦੂਰੋਂ ਚਾਦਰਾਂ ਤੰਬੂਆਂ ਵਰਗੀਆਂ ਦਿਸਦੀਆਂ ਸਨ। ਉੱਥੇ ਡੇਰਾ ਲੱਗਾ ਸਮਝ ਕੇ ਪਿੱਛਾ ਕਰ ਰਹੀ ਫ਼ੌਜ ਰੁਕ ਗਈ।"}),
  // https://www.thesikhencyclopedia.com/punjab/damdama-sahib/
  G("PGK-001-GAP-462","gurus","Medium",0,
    {"stem":"Where did Bhai Mani Singh prepare a fresh copy of the Granth under Guru Gobind Singh’s supervision, according to Sikh tradition?","options":["Talwandi Sabo","Amritsar","Nanded","Kartarpur"],"explanation":"This work is remembered at Damdama Sahib in Talwandi Sabo. The earlier Adi Granth was compiled under Guru Arjan."},
    {"stem":"सिख परंपरा के अनुसार भाई मनी सिंह ने गुरु गोबिंद सिंह जी की देखरेख में ग्रंथ की नई बीड़ कहाँ लिखी?","options":["तलवंडी साबो","अमृतसर","नांदेड़","करतारपुर"],"explanation":"यह कार्य तलवंडी साबो के दमदमा साहिब में हुआ। इससे पहले आदि ग्रंथ का संकलन गुरु अर्जन देव जी ने करवाया था।"},
    {"stem":"ਸਿੱਖ ਰਵਾਇਤ ਅਨੁਸਾਰ ਭਾਈ ਮਨੀ ਸਿੰਘ ਨੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੀ ਦੇਖ-ਰੇਖ ਹੇਠ ਗ੍ਰੰਥ ਦੀ ਨਵੀਂ ਬੀੜ ਕਿੱਥੇ ਲਿਖੀ?","options":["ਤਲਵੰਡੀ ਸਾਬੋ","ਅੰਮ੍ਰਿਤਸਰ","ਨਾਂਦੇੜ","ਕਰਤਾਰਪੁਰ"],"explanation":"ਇਹ ਕਾਰਜ ਤਲਵੰਡੀ ਸਾਬੋ ਦੇ ਦਮਦਮਾ ਸਾਹਿਬ ਵਿਖੇ ਹੋਇਆ। ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਆਦਿ ਗ੍ਰੰਥ ਦੀ ਸੰਪਾਦਨਾ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਕੀਤੀ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/sikh-gurus/gobind-singh-guru/
  G("PGK-001-GAP-463","gurus","Hard",2,
    {"stem":"Which pair correctly matches the scribes of the Adi Granth and the Damdami Bir, respectively, in Sikh tradition?","options":["Bhai Mani Singh and Bhai Gurdas","Baba Buddha and Bhai Nand Lal","Bhai Gurdas and Bhai Mani Singh","Bhai Gurdas and Baba Buddha"],"explanation":"Bhai Gurdas wrote the Adi Granth under Guru Arjan. Bhai Mani Singh is remembered as the scribe at Damdama Sahib."},
    {"stem":"सिख परंपरा के अनुसार आदि ग्रंथ और दमदमी बीड़ को क्रमशः किन लिपिकारों ने लिखा?","options":["भाई मनी सिंह और भाई गुरदास","बाबा बुड्ढा जी और भाई नंद लाल","भाई गुरदास और भाई मनी सिंह","भाई गुरदास और बाबा बुड्ढा जी"],"explanation":"भाई गुरदास ने गुरु अर्जन देव जी की देखरेख में आदि ग्रंथ लिखा। दमदमा साहिब में बीड़ लिखने की सेवा भाई मनी सिंह ने की।"},
    {"stem":"ਸਿੱਖ ਰਵਾਇਤ ਅਨੁਸਾਰ ਆਦਿ ਗ੍ਰੰਥ ਤੇ ਦਮਦਮੀ ਬੀੜ ਦੀ ਲਿਖਾਈ ਦੀ ਸੇਵਾ ਕ੍ਰਮਵਾਰ ਕਿਨ੍ਹਾਂ ਨੇ ਕੀਤੀ?","options":["ਭਾਈ ਮਨੀ ਸਿੰਘ ਤੇ ਭਾਈ ਗੁਰਦਾਸ","ਬਾਬਾ ਬੁੱਢਾ ਜੀ ਤੇ ਭਾਈ ਨੰਦ ਲਾਲ","ਭਾਈ ਗੁਰਦਾਸ ਤੇ ਭਾਈ ਮਨੀ ਸਿੰਘ","ਭਾਈ ਗੁਰਦਾਸ ਤੇ ਬਾਬਾ ਬੁੱਢਾ ਜੀ"],"explanation":"ਭਾਈ ਗੁਰਦਾਸ ਨੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਦੇਖ-ਰੇਖ ਹੇਠ ਆਦਿ ਗ੍ਰੰਥ ਲਿਖਿਆ। ਦਮਦਮਾ ਸਾਹਿਬ ਵਿਖੇ ਬੀੜ ਲਿਖਣ ਦੀ ਸੇਵਾ ਭਾਈ ਮਨੀ ਸਿੰਘ ਨੇ ਕੀਤੀ।"}),
  // https://www.thesikhencyclopedia.com/india/nanded/
  G("PGK-001-GAP-464","gurus","Medium",2,
    {"stem":"Which Mughal emperor did Guru Gobind Singh accompany on the march south through Rajputana towards Nanded?","options":["Farrukhsiyar","Jahandar Shah","Bahadur Shah I","Aurangzeb"],"explanation":"After the Mughal succession struggle, the Guru travelled south with Bahadur Shah I and later stayed at Nanded."},
    {"stem":"राजपूताना से होकर दक्षिण की ओर नांदेड़ जाते समय गुरु गोबिंद सिंह जी किस मुग़ल बादशाह के साथ थे?","options":["फ़र्रुख़सियर","जहाँदार शाह","बहादुर शाह प्रथम","औरंगज़ेब"],"explanation":"मुग़ल गद्दी के लिए संघर्ष के बाद गुरु जी बहादुर शाह प्रथम के साथ दक्षिण की ओर गए और बाद में नांदेड़ में ठहरे।"},
    {"stem":"ਰਾਜਪੂਤਾਨੇ ਵਿੱਚੋਂ ਲੰਘ ਕੇ ਦੱਖਣ ਵੱਲ ਨਾਂਦੇੜ ਜਾਂਦੇ ਸਮੇਂ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਕਿਹੜੇ ਮੁਗ਼ਲ ਬਾਦਸ਼ਾਹ ਦੇ ਨਾਲ ਸਨ?","options":["ਫ਼ਰੁਖ਼ਸੀਅਰ","ਜਹਾਂਦਾਰ ਸ਼ਾਹ","ਬਹਾਦਰ ਸ਼ਾਹ ਪਹਿਲਾ","ਔਰੰਗਜ਼ੇਬ"],"explanation":"ਮੁਗ਼ਲ ਗੱਦੀ ਲਈ ਲੜਾਈ ਮਗਰੋਂ ਗੁਰੂ ਜੀ ਬਹਾਦਰ ਸ਼ਾਹ ਪਹਿਲੇ ਨਾਲ ਦੱਖਣ ਵੱਲ ਗਏ ਤੇ ਬਾਅਦ ਵਿੱਚ ਨਾਂਦੇੜ ਠਹਿਰੇ।"}),
  // https://www.thesikhencyclopedia.com/india/nanded/
  G("PGK-001-GAP-465","gurus","Medium",0,
    {"stem":"Which Takht is also known as Abchal Nagar Sahib?","options":["Takht Sri Hazur Sahib","Takht Sri Keshgarh Sahib","Takht Sri Patna Sahib","Takht Sri Damdama Sahib"],"explanation":"Abchal Nagar is part of the full name of Takht Sachkhand Sri Hazur Sahib at Nanded."},
    {"stem":"किस तख़्त को अबचल नगर साहिब भी कहा जाता है?","options":["तख़्त श्री हज़ूर साहिब","तख़्त श्री केसगढ़ साहिब","तख़्त श्री पटना साहिब","तख़्त श्री दमदमा साहिब"],"explanation":"अबचल नगर नांदेड़ के तख़्त सचखंड श्री हज़ूर साहिब के पूरे नाम का हिस्सा है।"},
    {"stem":"ਕਿਹੜੇ ਤਖ਼ਤ ਨੂੰ ਅਬਚਲ ਨਗਰ ਸਾਹਿਬ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?","options":["ਤਖ਼ਤ ਸ੍ਰੀ ਹਜ਼ੂਰ ਸਾਹਿਬ","ਤਖ਼ਤ ਸ੍ਰੀ ਕੇਸਗੜ੍ਹ ਸਾਹਿਬ","ਤਖ਼ਤ ਸ੍ਰੀ ਪਟਨਾ ਸਾਹਿਬ","ਤਖ਼ਤ ਸ੍ਰੀ ਦਮਦਮਾ ਸਾਹਿਬ"],"explanation":"ਅਬਚਲ ਨਗਰ ਨਾਂਦੇੜ ਦੇ ਤਖ਼ਤ ਸੱਚਖੰਡ ਸ੍ਰੀ ਹਜ਼ੂਰ ਸਾਹਿਬ ਦੇ ਪੂਰੇ ਨਾਂ ਦਾ ਹਿੱਸਾ ਹੈ।"}),
  // https://sgpc.net/gazette/2020/June/June%202020%20%28Eng%29.pdf#page=13
  G("PGK-001-GAP-466","gurus","Easy",0,
    {"stem":"Which action did Guru Gobind Singh take at Nanded in 1708?","options":["Conferred Guruship on the Granth","Appointed Baba Buddha as the first Granthi","Commissioned Bhai Gurdas to write the Adi Granth","Installed the Adi Granth for the first time"],"explanation":"The first installation took place at Amritsar in 1604. At Nanded in 1708, the Granth was vested with Guruship."},
    {"stem":"1708 में नांदेड़ में गुरु गोबिंद सिंह जी ने ग्रंथ के बारे में क्या निर्णय लिया?","options":["ग्रंथ को गुरुगद्दी दी","बाबा बुड्ढा जी को पहला ग्रंथी नियुक्त किया","भाई गुरदास को आदि ग्रंथ लिखने की सेवा सौंपी","आदि ग्रंथ का पहला प्रकाश किया"],"explanation":"आदि ग्रंथ का पहला प्रकाश 1604 में अमृतसर में हुआ था। 1708 में नांदेड़ में ग्रंथ को गुरुगद्दी दी गई।"},
    {"stem":"1708 ਵਿੱਚ ਨਾਂਦੇੜ ਵਿਖੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਗ੍ਰੰਥ ਬਾਰੇ ਕੀ ਫ਼ੈਸਲਾ ਕੀਤਾ?","options":["ਗ੍ਰੰਥ ਨੂੰ ਗੁਰਗੱਦੀ ਦਿੱਤੀ","ਬਾਬਾ ਬੁੱਢਾ ਜੀ ਨੂੰ ਪਹਿਲਾ ਗ੍ਰੰਥੀ ਥਾਪਿਆ","ਭਾਈ ਗੁਰਦਾਸ ਨੂੰ ਆਦਿ ਗ੍ਰੰਥ ਲਿਖਣ ਦੀ ਸੇਵਾ ਸੌਂਪੀ","ਆਦਿ ਗ੍ਰੰਥ ਦਾ ਪਹਿਲਾ ਪ੍ਰਕਾਸ਼ ਕੀਤਾ"],"explanation":"ਆਦਿ ਗ੍ਰੰਥ ਦਾ ਪਹਿਲਾ ਪ੍ਰਕਾਸ਼ 1604 ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਵਿਖੇ ਹੋਇਆ ਸੀ। 1708 ਵਿੱਚ ਨਾਂਦੇੜ ਵਿਖੇ ਗ੍ਰੰਥ ਨੂੰ ਗੁਰਗੱਦੀ ਦਿੱਤੀ ਗਈ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/gurudwara-sri-sachkhand-hazur-sahib-nanded/
  G("PGK-001-GAP-467","gurus","Medium",3,
    {"stem":"Which ruler commissioned the construction of the present main shrine of Hazur Sahib at Nanded in the 1830s?","options":["Maharaja Sher Singh","Maharaja Kharak Singh","Maharaja Duleep Singh","Maharaja Ranjit Singh"],"explanation":"Maharaja Ranjit Singh ordered the construction at the site commemorating Guru Gobind Singh’s last days."},
    {"stem":"1830 के दशक में नांदेड़ के हज़ूर साहिब की मौजूदा मुख्य इमारत बनवाने का आदेश किस शासक ने दिया?","options":["महाराजा शेर सिंह","महाराजा खड़क सिंह","महाराजा दलीप सिंह","महाराजा रणजीत सिंह"],"explanation":"महाराजा रणजीत सिंह ने उस स्थान पर इमारत बनवाने का आदेश दिया जहाँ गुरु गोबिंद सिंह जी ने अपने अंतिम दिन बिताए थे।"},
    {"stem":"1830 ਦੇ ਦਹਾਕੇ ਵਿੱਚ ਨਾਂਦੇੜ ਦੇ ਹਜ਼ੂਰ ਸਾਹਿਬ ਦੀ ਮੌਜੂਦਾ ਮੁੱਖ ਇਮਾਰਤ ਬਣਵਾਉਣ ਦਾ ਹੁਕਮ ਕਿਸ ਹਾਕਮ ਨੇ ਦਿੱਤਾ?","options":["ਮਹਾਰਾਜਾ ਸ਼ੇਰ ਸਿੰਘ","ਮਹਾਰਾਜਾ ਖੜਕ ਸਿੰਘ","ਮਹਾਰਾਜਾ ਦਲੀਪ ਸਿੰਘ","ਮਹਾਰਾਜਾ ਰਣਜੀਤ ਸਿੰਘ"],"explanation":"ਮਹਾਰਾਜਾ ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਉਸ ਥਾਂ ਇਮਾਰਤ ਬਣਵਾਉਣ ਦਾ ਹੁਕਮ ਦਿੱਤਾ ਜਿੱਥੇ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਆਪਣੇ ਆਖ਼ਰੀ ਦਿਨ ਬਿਤਾਏ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/philosophy/naam-japna-kirat-karna-vand-chhakna/
  G("PGK-001-GAP-468","gurus","Easy",2,
    {"stem":"A person sets aside time each morning to remember the Divine Name. Which teaching of Guru Nanak does this illustrate?","options":["Dasvandh","Kirat Karni","Naam Japna","Vand Chhakna"],"explanation":"Naam Japna means remembering the Divine Name. Kirat Karni means earning an honest living."},
    {"stem":"एक व्यक्ति रोज़ सुबह ईश्वर का नाम सिमरता है। यह गुरु नानक देव जी की किस शिक्षा का उदाहरण है?","options":["दसवंध","किरत करनी","नाम जपना","वंड छकना"],"explanation":"नाम जपने का अर्थ है ईश्वर को याद करना। किरत करनी का अर्थ है ईमानदारी से रोज़ी कमाना।"},
    {"stem":"ਇੱਕ ਵਿਅਕਤੀ ਹਰ ਸਵੇਰ ਪਰਮਾਤਮਾ ਦਾ ਨਾਮ ਸਿਮਰਦਾ ਹੈ। ਇਹ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਕਿਹੜੀ ਸਿੱਖਿਆ ਦੀ ਮਿਸਾਲ ਹੈ?","options":["ਦਸਵੰਧ","ਕਿਰਤ ਕਰਨੀ","ਨਾਮ ਜਪਣਾ","ਵੰਡ ਛਕਣਾ"],"explanation":"ਨਾਮ ਜਪਣ ਦਾ ਅਰਥ ਹੈ ਪਰਮਾਤਮਾ ਨੂੰ ਯਾਦ ਕਰਨਾ। ਕਿਰਤ ਕਰਨ ਦਾ ਅਰਥ ਹੈ ਇਮਾਨਦਾਰੀ ਨਾਲ ਰੋਜ਼ੀ ਕਮਾਉਣੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/moral-codes-and-sikh-practices/guru-ka-langar/
  G("PGK-001-GAP-469","gurus","Easy",0,
    {"stem":"How did Guru Nanak earn a living and contribute to the langar at Kartarpur?","options":["By farming","By weaving cloth","By trading in horses","By running a grain store"],"explanation":"At Kartarpur, the Guru worked on his farm and shared its produce with the community kitchen."},
    {"stem":"करतारपुर में गुरु नानक देव जी किस काम से अपने परिवार का गुज़ारा करते और लंगर में भी योगदान देते थे?","options":["खेती से","कपड़ा बुनकर","घोड़ों के व्यापार से","मोदीखाना चलाकर"],"explanation":"करतारपुर में गुरु जी खेती करते थे और उपज का एक हिस्सा लंगर में देते थे।"},
    {"stem":"ਕਰਤਾਰਪੁਰ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕਿਹੜਾ ਕੰਮ ਕਰ ਕੇ ਆਪਣੇ ਪਰਿਵਾਰ ਦਾ ਗੁਜ਼ਾਰਾ ਕਰਦੇ ਤੇ ਲੰਗਰ ਵਿੱਚ ਵੀ ਹਿੱਸਾ ਪਾਉਂਦੇ ਸਨ?","options":["ਖੇਤੀ ਕਰ ਕੇ","ਕੱਪੜਾ ਬੁਣ ਕੇ","ਘੋੜਿਆਂ ਦਾ ਵਪਾਰ ਕਰ ਕੇ","ਮੋਦੀਖ਼ਾਨਾ ਚਲਾ ਕੇ"],"explanation":"ਕਰਤਾਰਪੁਰ ਵਿੱਚ ਗੁਰੂ ਜੀ ਖੇਤੀ ਕਰਦੇ ਸਨ ਤੇ ਉਪਜ ਦਾ ਇੱਕ ਹਿੱਸਾ ਲੰਗਰ ਲਈ ਦਿੰਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/sidh-gosti/
  G("PGK-001-GAP-470","gurus","Medium",0,
    {"stem":"Which composition presents Guru Nanak’s teachings through a dialogue with Nath yogis?","options":["Sidh Gosti","Dakhani Oankar","Barah Maha","Asa di Var"],"explanation":"In Sidh Gosti, the Siddhas pose questions and Guru Nanak explains his understanding of spiritual life."},
    {"stem":"किस रचना में गुरु नानक देव जी की शिक्षाएँ नाथ योगियों के साथ संवाद के रूप में मिलती हैं?","options":["सिद्ध गोष्ठि","दखणी ओअंकार","बारहमाहा","आसा दी वार"],"explanation":"सिद्ध गोष्ठि में सिद्ध प्रश्न पूछते हैं और गुरु जी उनके उत्तरों में आध्यात्मिक जीवन का अर्थ समझाते हैं।"},
    {"stem":"ਕਿਹੜੀ ਰਚਨਾ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀਆਂ ਸਿੱਖਿਆਵਾਂ ਨਾਥ ਜੋਗੀਆਂ ਨਾਲ ਗੱਲਬਾਤ ਦੇ ਰੂਪ ਵਿੱਚ ਮਿਲਦੀਆਂ ਹਨ?","options":["ਸਿਧ ਗੋਸਟਿ","ਦਖਣੀ ਓਅੰਕਾਰ","ਬਾਰਹ ਮਾਹਾ","ਆਸਾ ਦੀ ਵਾਰ"],"explanation":"ਸਿਧ ਗੋਸਟਿ ਵਿੱਚ ਸਿੱਧ ਸਵਾਲ ਪੁੱਛਦੇ ਹਨ ਤੇ ਗੁਰੂ ਜੀ ਜਵਾਬਾਂ ਰਾਹੀਂ ਆਤਮਕ ਜੀਵਨ ਦਾ ਅਰਥ ਸਮਝਾਉਂਦੇ ਹਨ।"}),
  // https://www.thesikhencyclopedia.com/oankaru/
  G("PGK-001-GAP-471","gurus","Hard",2,
    {"stem":"The traditional account of Guru Nanak’s Dakhani Oankar places the Oankar temple on an island in which river?","options":["Kaveri","Godavari","Narmada","Krishna"],"explanation":"The composition is traditionally addressed to a priest at the temple on the Narmada."},
    {"stem":"परंपरा के अनुसार गुरु नानक देव जी की रचना दखणी ओअंकार में वर्णित ओंकार मंदिर किस नदी के टापू पर था?","options":["कावेरी","गोदावरी","नर्मदा","कृष्णा"],"explanation":"मान्यता है कि गुरु जी ने नर्मदा के टापू पर बने मंदिर के पुजारी को संबोधित करते हुए यह रचना की।"},
    {"stem":"ਰਵਾਇਤ ਅਨੁਸਾਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਰਚਨਾ ਦਖਣੀ ਓਅੰਕਾਰ ਨਾਲ ਸਬੰਧਤ ਓਅੰਕਾਰ ਮੰਦਰ ਕਿਹੜੀ ਨਦੀ ਦੇ ਟਾਪੂ ਉੱਤੇ ਸੀ?","options":["ਕਾਵੇਰੀ","ਗੋਦਾਵਰੀ","ਨਰਮਦਾ","ਕ੍ਰਿਸ਼ਨਾ"],"explanation":"ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ ਕਿ ਗੁਰੂ ਜੀ ਨੇ ਨਰਮਦਾ ਦੇ ਟਾਪੂ ਉੱਤੇ ਬਣੇ ਮੰਦਰ ਦੇ ਪੁਜਾਰੀ ਨੂੰ ਸੰਬੋਧਨ ਕਰਦਿਆਂ ਇਹ ਰਚਨਾ ਕੀਤੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/mythological-references/arti/
  G("PGK-001-GAP-472","gurus","Easy",0,
    {"stem":"In Guru Nanak’s Aarti, what serves as the platter on which the sun and moon are lamps?","options":["The sky","The earth","The ocean","The wind"],"explanation":"The opening image turns the whole sky into a platter and the sun and moon into lamps."},
    {"stem":"गुरु नानक देव जी की आरती में सूर्य और चंद्रमा दीपक हैं। थाल किसे कहा गया है?","options":["आकाश को","धरती को","समुद्र को","पवन को"],"explanation":"आरती की पहली पंक्ति में आकाश को थाल और सूर्य व चंद्रमा को दीपक बताया गया है।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਆਰਤੀ ਵਿੱਚ ਸੂਰਜ ਤੇ ਚੰਦ ਦੀਵੇ ਹਨ। ਥਾਲ ਕਿਸ ਨੂੰ ਕਿਹਾ ਗਿਆ ਹੈ?","options":["ਆਕਾਸ਼ ਨੂੰ","ਧਰਤੀ ਨੂੰ","ਸਮੁੰਦਰ ਨੂੰ","ਪੌਣ ਨੂੰ"],"explanation":"ਆਰਤੀ ਦੀ ਪਹਿਲੀ ਤੁਕ ਵਿੱਚ ਗਗਨ ਨੂੰ ਥਾਲ ਤੇ ਸੂਰਜ ਅਤੇ ਚੰਦ ਨੂੰ ਦੀਵੇ ਕਿਹਾ ਗਿਆ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/bara-mah-tukhari/
  G("PGK-001-GAP-473","gurus","Medium",2,
    {"stem":"Which feature gives Guru Nanak’s Barah Maha in Tukhari its poetic structure?","options":["The stages of a journey","The letters of the alphabet","The succession of months","The hours of the night"],"explanation":"The changing seasons over twelve months provide the setting for the soul’s longing for the Divine."},
    {"stem":"गुरु नानक देव जी के तुखारी राग में रचित बारहमाहा का आधार क्या है?","options":["यात्रा के पड़ाव","वर्णमाला के अक्षर","महीनों का क्रम","रात के पहर"],"explanation":"बारह महीनों में बदलती ऋतुओं के माध्यम से आत्मा की परमात्मा से मिलने की चाह व्यक्त की गई है।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਰਾਗ ਤੁਖਾਰੀ ਵਿੱਚ ਰਚੇ ਬਾਰਹ ਮਾਹਾ ਦਾ ਆਧਾਰ ਕੀ ਹੈ?","options":["ਸਫ਼ਰ ਦੇ ਪੜਾਅ","ਵਰਣਮਾਲਾ ਦੇ ਅੱਖਰ","ਮਹੀਨਿਆਂ ਦਾ ਕ੍ਰਮ","ਰਾਤ ਦੇ ਪਹਿਰ"],"explanation":"ਬਾਰਾਂ ਮਹੀਨਿਆਂ ਵਿੱਚ ਬਦਲਦੀਆਂ ਰੁੱਤਾਂ ਰਾਹੀਂ ਆਤਮਾ ਦੀ ਪਰਮਾਤਮਾ ਨੂੰ ਮਿਲਣ ਦੀ ਤਾਂਘ ਪ੍ਰਗਟ ਕੀਤੀ ਗਈ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/https/wwwthesikhencyclopediacom/musicology-and-musicians/kirtan/
  G("PGK-001-GAP-474","gurus","Medium",2,
    {"stem":"Which practice did Guru Nanak and Bhai Mardana perform together through singing and rabab accompaniment?","options":["Katha","Ardas","Kirtan","Akhand Path"],"explanation":"Kirtan is the singing of sacred hymns. Bhai Mardana accompanied Guru Nanak on the rabab."},
    {"stem":"गुरु नानक देव जी शबद गाते थे और भाई मरदाना रबाब बजाते थे। इस तरह शबद गाने को क्या कहते हैं?","options":["कथा","अरदास","कीर्तन","अखंड पाठ"],"explanation":"गुरबाणी के गायन को कीर्तन कहते हैं। भाई मरदाना रबाब पर गुरु जी का साथ देते थे।"},
    {"stem":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸ਼ਬਦ ਗਾਉਂਦੇ ਸਨ ਤੇ ਭਾਈ ਮਰਦਾਨਾ ਰਬਾਬ ਵਜਾਉਂਦੇ ਸਨ। ਇਸ ਤਰ੍ਹਾਂ ਸ਼ਬਦ ਗਾਉਣ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਕਥਾ","ਅਰਦਾਸ","ਕੀਰਤਨ","ਅਖੰਡ ਪਾਠ"],"explanation":"ਗੁਰਬਾਣੀ ਦੇ ਗਾਇਨ ਨੂੰ ਕੀਰਤਨ ਕਹਿੰਦੇ ਹਨ। ਭਾਈ ਮਰਦਾਨਾ ਰਬਾਬ ਉੱਤੇ ਗੁਰੂ ਜੀ ਦਾ ਸਾਥ ਦਿੰਦੇ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-475","gurus","Easy",0,
    {"stem":"What did Guru Angad do to help more children learn to read and write?","options":["Opened schools","Established manjis","Set up wrestling arenas","Appointed masands"],"explanation":"Schools provided instruction for children. The mall akharas served a different purpose, including physical training."},
    {"stem":"बच्चों को पढ़ना-लिखना सिखाने के लिए गुरु अंगद देव जी ने क्या कदम उठाया?","options":["पाठशालाएँ खोलीं","मंजियाँ स्थापित कीं","मल्ल अखाड़े खोले","मसंद नियुक्त किए"],"explanation":"पाठशालाओं में बच्चों को शिक्षा मिलती थी। मल्ल अखाड़ों में शारीरिक अभ्यास भी कराया जाता था।"},
    {"stem":"ਬੱਚਿਆਂ ਨੂੰ ਪੜ੍ਹਨਾ-ਲਿਖਣਾ ਸਿਖਾਉਣ ਲਈ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੇ ਕੀ ਉਪਰਾਲਾ ਕੀਤਾ?","options":["ਪਾਠਸ਼ਾਲਾਵਾਂ ਖੋਲ੍ਹੀਆਂ","ਮੰਜੀਆਂ ਸਥਾਪਤ ਕੀਤੀਆਂ","ਮੱਲ ਅਖਾੜੇ ਖੋਲ੍ਹੇ","ਮਸੰਦ ਥਾਪੇ"],"explanation":"ਪਾਠਸ਼ਾਲਾਵਾਂ ਵਿੱਚ ਬੱਚਿਆਂ ਨੂੰ ਵਿੱਦਿਆ ਦਿੱਤੀ ਜਾਂਦੀ ਸੀ। ਮੱਲ ਅਖਾੜਿਆਂ ਵਿੱਚ ਸਰੀਰਕ ਅਭਿਆਸ ਵੀ ਕਰਵਾਇਆ ਜਾਂਦਾ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-angad-sahib/
  G("PGK-001-GAP-476","gurus","Medium",0,
    {"stem":"What did the mall akharas promoted by Guru Angad combine with physical exercise?","options":["Spiritual discipline","Manuscript copying","Revenue training","Court administration"],"explanation":"The akharas encouraged young people to develop both physical fitness and spiritual discipline."},
    {"stem":"गुरु अंगद देव जी के मल्ल अखाड़ों में शारीरिक व्यायाम के साथ किस बात पर ज़ोर दिया जाता था?","options":["आध्यात्मिक अनुशासन","ग्रंथों की नकल तैयार करना","लगान वसूलने का प्रशिक्षण","दरबार का प्रबंध"],"explanation":"अखाड़ों में युवाओं की शारीरिक चुस्ती और आध्यात्मिक अनुशासन दोनों पर ध्यान दिया जाता था।"},
    {"stem":"ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦੇ ਮੱਲ ਅਖਾੜਿਆਂ ਵਿੱਚ ਸਰੀਰਕ ਕਸਰਤ ਦੇ ਨਾਲ ਕਿਸ ਗੱਲ ਉੱਤੇ ਜ਼ੋਰ ਦਿੱਤਾ ਜਾਂਦਾ ਸੀ?","options":["ਆਤਮਕ ਅਨੁਸ਼ਾਸਨ","ਗ੍ਰੰਥਾਂ ਦੇ ਉਤਾਰੇ ਕਰਨੇ","ਲਗਾਨ ਵਸੂਲਣ ਦੀ ਸਿਖਲਾਈ","ਦਰਬਾਰ ਦਾ ਪ੍ਰਬੰਧ"],"explanation":"ਅਖਾੜਿਆਂ ਵਿੱਚ ਨੌਜਵਾਨਾਂ ਦੀ ਸਰੀਰਕ ਤੰਦਰੁਸਤੀ ਤੇ ਆਤਮਕ ਅਨੁਸ਼ਾਸਨ ਦੋਵਾਂ ਵੱਲ ਧਿਆਨ ਦਿੱਤਾ ਜਾਂਦਾ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/hindu-bhagats-and-poets-and-punjabi-officials/bala-bhai/
  G("PGK-001-GAP-477","gurus","Hard",0,
    {"stem":"According to the Bala Janamsakhi tradition, who wrote down Bhai Bala’s account in Guru Angad’s presence?","options":["Paira Mokha","Bhai Mani Singh","Bhai Gurdas","Bhai Santokh Singh"],"explanation":"The tradition names Bhai Bala as the narrator and Paira Mokha as the scribe."},
    {"stem":"बाला जन्मसाखी की परंपरा के अनुसार गुरु अंगद देव जी की उपस्थिति में भाई बाला की सुनाई साखियाँ किसने लिखीं?","options":["पैड़ा मोखा","भाई मनी सिंह","भाई गुरदास","भाई संतोख सिंह"],"explanation":"इस परंपरा के अनुसार भाई बाला ने साखियाँ सुनाईं और पैड़ा मोखा ने उन्हें लिखा।"},
    {"stem":"ਬਾਲੇ ਵਾਲੀ ਜਨਮਸਾਖੀ ਅਨੁਸਾਰ ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਦੀ ਹਾਜ਼ਰੀ ਵਿੱਚ ਭਾਈ ਬਾਲੇ ਦੀਆਂ ਸੁਣਾਈਆਂ ਸਾਖੀਆਂ ਕਿਸ ਨੇ ਲਿਖੀਆਂ?","options":["ਪੈੜਾ ਮੋਖਾ","ਭਾਈ ਮਨੀ ਸਿੰਘ","ਭਾਈ ਗੁਰਦਾਸ","ਭਾਈ ਸੰਤੋਖ ਸਿੰਘ"],"explanation":"ਇਸ ਰਵਾਇਤ ਅਨੁਸਾਰ ਭਾਈ ਬਾਲੇ ਨੇ ਸਾਖੀਆਂ ਸੁਣਾਈਆਂ ਤੇ ਪੈੜਾ ਮੋਖਾ ਨੇ ਲਿਖੀਆਂ।"}),
  // https://www.thesikhencyclopedia.com/famous-sikh-personalities/sadharan-sant/
  G("PGK-001-GAP-478","gurus","Medium",1,
    {"stem":"Which system enabled Guru Amar Das to organise preaching in different regions through local representatives?","options":["Langar","Manji","Pangat","Mall Akhara"],"explanation":"Each manji placed a preacher in charge of a region. Pangat refers to people sitting together to eat."},
    {"stem":"गुरु अमर दास जी ने स्थानीय प्रतिनिधियों के माध्यम से अलग-अलग क्षेत्रों में धर्म प्रचार के लिए कौन सी व्यवस्था अपनाई?","options":["लंगर","मंजी","पंगत","मल्ल अखाड़ा"],"explanation":"हर मंजी में एक प्रचारक को एक क्षेत्र की ज़िम्मेदारी दी जाती थी। पंगत में लोग एक साथ बैठकर भोजन करते हैं।"},
    {"stem":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੇ ਸਥਾਨਕ ਨੁਮਾਇੰਦਿਆਂ ਰਾਹੀਂ ਵੱਖ-ਵੱਖ ਇਲਾਕਿਆਂ ਵਿੱਚ ਧਰਮ ਪ੍ਰਚਾਰ ਲਈ ਕਿਹੜਾ ਪ੍ਰਬੰਧ ਕੀਤਾ?","options":["ਲੰਗਰ","ਮੰਜੀ","ਪੰਗਤ","ਮੱਲ ਅਖਾੜਾ"],"explanation":"ਹਰ ਮੰਜੀ ਦੇ ਪ੍ਰਚਾਰਕ ਨੂੰ ਇੱਕ ਇਲਾਕੇ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਦਿੱਤੀ ਜਾਂਦੀ ਸੀ। ਪੰਗਤ ਵਿੱਚ ਲੋਕ ਇਕੱਠੇ ਬੈਠ ਕੇ ਭੋਜਨ ਛਕਦੇ ਹਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-479","gurus","Medium",3,
    {"stem":"Which statement about Guru Amar Das is correct?","options":["He supported purdah and opposed widow remarriage","He supported both purdah and widow remarriage","He opposed both purdah and widow remarriage","He opposed purdah and supported widow remarriage"],"explanation":"The Guru urged women to give up the veil and supported the right of widows to remarry."},
    {"stem":"गुरु अमर दास जी के बारे में कौन सा कथन सही है?","options":["उन्होंने पर्दा प्रथा का समर्थन और विधवा विवाह का विरोध किया","उन्होंने पर्दा प्रथा और विधवा विवाह दोनों का समर्थन किया","उन्होंने पर्दा प्रथा और विधवा विवाह दोनों का विरोध किया","उन्होंने पर्दा प्रथा का विरोध और विधवा विवाह का समर्थन किया"],"explanation":"गुरु जी ने महिलाओं को पर्दा छोड़ने के लिए कहा और विधवाओं के दोबारा विवाह का समर्थन किया।"},
    {"stem":"ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?","options":["ਉਨ੍ਹਾਂ ਨੇ ਪਰਦੇ ਦੀ ਹਮਾਇਤ ਤੇ ਵਿਧਵਾ ਵਿਆਹ ਦਾ ਵਿਰੋਧ ਕੀਤਾ","ਉਨ੍ਹਾਂ ਨੇ ਪਰਦੇ ਤੇ ਵਿਧਵਾ ਵਿਆਹ ਦੋਵਾਂ ਦੀ ਹਮਾਇਤ ਕੀਤੀ","ਉਨ੍ਹਾਂ ਨੇ ਪਰਦੇ ਤੇ ਵਿਧਵਾ ਵਿਆਹ ਦੋਵਾਂ ਦਾ ਵਿਰੋਧ ਕੀਤਾ","ਉਨ੍ਹਾਂ ਨੇ ਪਰਦੇ ਦਾ ਵਿਰੋਧ ਤੇ ਵਿਧਵਾ ਵਿਆਹ ਦੀ ਹਮਾਇਤ ਕੀਤੀ"],"explanation":"ਗੁਰੂ ਜੀ ਨੇ ਔਰਤਾਂ ਨੂੰ ਪਰਦਾ ਛੱਡਣ ਲਈ ਕਿਹਾ ਤੇ ਵਿਧਵਾਵਾਂ ਦੇ ਮੁੜ ਵਿਆਹ ਦੀ ਹਮਾਇਤ ਕੀਤੀ।"}),
  // https://www.thesikhencyclopedia.com/punjab/goindval/
  G("PGK-001-GAP-480","gurus","Hard",2,
    {"stem":"What work did Guru Amar Das supervise from the spot marked by Thara Sahib at Goindwal?","options":["Building the Akal Takht","Excavating Santokhsar","Digging the baoli","Compiling the Adi Granth"],"explanation":"Thara Sahib stands near the entrance to the baoli. It marks the place from which the Guru watched the excavation."},
    {"stem":"गोइंदवाल में थड़ा साहिब वाली जगह से गुरु अमर दास जी ने किस काम की देखरेख की?","options":["अकाल तख़्त का निर्माण","संतोखसर की खुदाई","बावली की खुदाई","आदि ग्रंथ का संकलन"],"explanation":"थड़ा साहिब बावली के प्रवेश द्वार के पास है। गुरु जी यहाँ बैठकर खुदाई की देखरेख करते थे।"},
    {"stem":"ਗੋਇੰਦਵਾਲ ਵਿੱਚ ਥੜ੍ਹਾ ਸਾਹਿਬ ਵਾਲੀ ਥਾਂ ਤੋਂ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੇ ਕਿਹੜੇ ਕੰਮ ਦੀ ਦੇਖ-ਰੇਖ ਕੀਤੀ?","options":["ਅਕਾਲ ਤਖ਼ਤ ਦੀ ਉਸਾਰੀ","ਸੰਤੋਖਸਰ ਦੀ ਖੁਦਾਈ","ਬਾਉਲੀ ਦੀ ਖੁਦਾਈ","ਆਦਿ ਗ੍ਰੰਥ ਦੀ ਸੰਪਾਦਨਾ"],"explanation":"ਥੜ੍ਹਾ ਸਾਹਿਬ ਬਾਉਲੀ ਦੇ ਪ੍ਰਵੇਸ਼ ਦੁਆਰ ਨੇੜੇ ਹੈ। ਗੁਰੂ ਜੀ ਇੱਥੇ ਬੈਠ ਕੇ ਖੁਦਾਈ ਦੀ ਦੇਖ-ਰੇਖ ਕਰਦੇ ਸਨ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-amardas-sahib/
  G("PGK-001-GAP-481","gurus","Hard",1,
    {"stem":"According to the SGPC account, which three festivals did Guru Amar Das select for Sikh gatherings?","options":["Diwali, Holi and Lohri","Diwali, Vaisakhi and Maghi","Vaisakhi, Teej and Maghi","Maghi, Basant and Holi"],"explanation":"The account names Diwali, Vaisakhi and Maghi as occasions for the congregations to gather."},
    {"stem":"शिरोमणि गुरुद्वारा प्रबंधक कमेटी के अनुसार गुरु अमर दास जी ने संगत के एकत्र होने के लिए कौन से तीन त्योहार चुने?","options":["दीवाली, होली और लोहड़ी","दीवाली, बैसाखी और माघी","बैसाखी, तीज और माघी","माघी, बसंत और होली"],"explanation":"कमेटी के विवरण में दीवाली, बैसाखी और माघी पर संगत के एकत्र होने का ज़िक्र है।"},
    {"stem":"ਸ਼੍ਰੋਮਣੀ ਗੁਰਦੁਆਰਾ ਪ੍ਰਬੰਧਕ ਕਮੇਟੀ ਅਨੁਸਾਰ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੇ ਸੰਗਤਾਂ ਦੇ ਇਕੱਠ ਲਈ ਕਿਹੜੇ ਤਿੰਨ ਤਿਉਹਾਰ ਚੁਣੇ?","options":["ਦੀਵਾਲੀ, ਹੋਲੀ ਤੇ ਲੋਹੜੀ","ਦੀਵਾਲੀ, ਵਿਸਾਖੀ ਤੇ ਮਾਘੀ","ਵਿਸਾਖੀ, ਤੀਆਂ ਤੇ ਮਾਘੀ","ਮਾਘੀ, ਬਸੰਤ ਤੇ ਹੋਲੀ"],"explanation":"ਕਮੇਟੀ ਦੇ ਵੇਰਵੇ ਵਿੱਚ ਦੀਵਾਲੀ, ਵਿਸਾਖੀ ਤੇ ਮਾਘੀ ਮੌਕੇ ਸੰਗਤਾਂ ਦੇ ਇਕੱਠ ਦਾ ਜ਼ਿਕਰ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/sikh-gurus/ram-das-guru/
  G("PGK-001-GAP-482","gurus","Medium",1,
    {"stem":"In which order did the settlement developed by Guru Ram Das come to be known by these names?","options":["Ramdaspur → Guru ka Chakk → Amritsar","Guru ka Chakk → Ramdaspur → Amritsar","Amritsar → Guru ka Chakk → Ramdaspur","Guru ka Chakk → Amritsar → Ramdaspur"],"explanation":"The early settlement was called Guru ka Chakk. The name Ramdaspur honoured the fourth Guru, and Amritsar arose from the name of the sacred pool."},
    {"stem":"गुरु राम दास जी की बसाई बस्ती इन नामों से किस क्रम में जानी गई?","options":["रामदासपुर → गुरु का चक्क → अमृतसर","गुरु का चक्क → रामदासपुर → अमृतसर","अमृतसर → गुरु का चक्क → रामदासपुर","गुरु का चक्क → अमृतसर → रामदासपुर"],"explanation":"पहला नाम गुरु का चक्क था। चौथे गुरु के नाम पर रामदासपुर और फिर सरोवर के नाम पर अमृतसर नाम पड़ा।"},
    {"stem":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦੀ ਵਸਾਈ ਬਸਤੀ ਇਨ੍ਹਾਂ ਨਾਵਾਂ ਨਾਲ ਕਿਸ ਕ੍ਰਮ ਵਿੱਚ ਜਾਣੀ ਗਈ?","options":["ਰਾਮਦਾਸਪੁਰ → ਗੁਰੂ ਕਾ ਚੱਕ → ਅੰਮ੍ਰਿਤਸਰ","ਗੁਰੂ ਕਾ ਚੱਕ → ਰਾਮਦਾਸਪੁਰ → ਅੰਮ੍ਰਿਤਸਰ","ਅੰਮ੍ਰਿਤਸਰ → ਗੁਰੂ ਕਾ ਚੱਕ → ਰਾਮਦਾਸਪੁਰ","ਗੁਰੂ ਕਾ ਚੱਕ → ਅੰਮ੍ਰਿਤਸਰ → ਰਾਮਦਾਸਪੁਰ"],"explanation":"ਪਹਿਲਾ ਨਾਂ ਗੁਰੂ ਕਾ ਚੱਕ ਸੀ। ਚੌਥੇ ਗੁਰੂ ਜੀ ਦੇ ਨਾਂ ਉੱਤੇ ਰਾਮਦਾਸਪੁਰ ਤੇ ਫਿਰ ਸਰੋਵਰ ਦੇ ਨਾਂ ਉੱਤੇ ਅੰਮ੍ਰਿਤਸਰ ਨਾਂ ਪਿਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-ramdas-sahib/
  G("PGK-001-GAP-483","gurus","Medium",3,
    {"stem":"Through whom did Guru Ram Das reach out to different groups of Udasis?","options":["Bhai Gurdas","Baba Buddha","Baba Lakhmi Das","Baba Sri Chand"],"explanation":"Baba Sri Chand, the elder son of Guru Nanak, led the Udasi tradition and helped bring the groups closer."},
    {"stem":"गुरु राम दास जी ने उदासियों के अलग-अलग समूहों से किसके माध्यम से संपर्क किया?","options":["भाई गुरदास","बाबा बुड्ढा जी","बाबा लखमी दास","बाबा श्री चंद"],"explanation":"गुरु नानक देव जी के बड़े पुत्र बाबा श्री चंद उदासी संप्रदाय के प्रमुख थे। उन्होंने आपसी मेल बढ़ाने में मदद की।"},
    {"stem":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਨੇ ਉਦਾਸੀਆਂ ਦੇ ਵੱਖ-ਵੱਖ ਧੜਿਆਂ ਨਾਲ ਕਿਸ ਰਾਹੀਂ ਸੰਪਰਕ ਕੀਤਾ?","options":["ਭਾਈ ਗੁਰਦਾਸ","ਬਾਬਾ ਬੁੱਢਾ ਜੀ","ਬਾਬਾ ਲਖਮੀ ਦਾਸ","ਬਾਬਾ ਸ੍ਰੀ ਚੰਦ"],"explanation":"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਵੱਡੇ ਪੁੱਤਰ ਬਾਬਾ ਸ੍ਰੀ ਚੰਦ ਉਦਾਸੀ ਸੰਪਰਦਾ ਦੇ ਮੁਖੀ ਸਨ। ਉਨ੍ਹਾਂ ਨੇ ਆਪਸੀ ਮੇਲ ਵਧਾਉਣ ਵਿੱਚ ਮਦਦ ਕੀਤੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/https/wwwthesikhencyclopediacom/gurudwara-guru-ke-mahal-amrtisar/
  G("PGK-001-GAP-484","gurus","Medium",1,
    {"stem":"Which gurdwara in Amritsar marks the residence of Guru Ram Das near Guru Bazaar?","options":["Ramsar Sahib","Guru Ke Mahal","Baba Atal Rai","Thara Sahib"],"explanation":"Guru Ke Mahal began as the fourth Guru’s home. Members of later Gurus’ families also lived there."},
    {"stem":"अमृतसर में गुरु बाज़ार के पास कौन सा गुरुद्वारा गुरु राम दास जी के निवास स्थान पर बना है?","options":["रामसर साहिब","गुरु के महल","बाबा अटल राय","थड़ा साहिब"],"explanation":"गुरु के महल पहले चौथे गुरु जी का घर था। बाद में अन्य गुरु साहिबान के परिवार भी यहाँ रहे।"},
    {"stem":"ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਗੁਰੂ ਬਾਜ਼ਾਰ ਨੇੜੇ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦੇ ਘਰ ਵਾਲੀ ਥਾਂ ਬਣਿਆ ਹੈ?","options":["ਰਾਮਸਰ ਸਾਹਿਬ","ਗੁਰੂ ਕੇ ਮਹਿਲ","ਬਾਬਾ ਅਟੱਲ ਰਾਇ","ਥੜ੍ਹਾ ਸਾਹਿਬ"],"explanation":"ਗੁਰੂ ਕੇ ਮਹਿਲ ਪਹਿਲਾਂ ਚੌਥੇ ਗੁਰੂ ਜੀ ਦਾ ਘਰ ਸੀ। ਬਾਅਦ ਵਿੱਚ ਹੋਰ ਗੁਰੂ ਸਾਹਿਬਾਨ ਦੇ ਪਰਿਵਾਰ ਵੀ ਇੱਥੇ ਰਹੇ।"}),
  // https://www.thesikhencyclopedia.com/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/ghorian/
  G("PGK-001-GAP-485","gurus","Medium",3,
    {"stem":"In which ragas are the Lavan and the Ghorian of Guru Ram Das set, respectively?","options":["Ramkali and Vadhans","Suhi and Ramkali","Vadhans and Suhi","Suhi and Vadhans"],"explanation":"The Lavan sung at Anand Karaj are in Suhi. The Ghorian draw on wedding songs and are in Vadhans."},
    {"stem":"गुरु राम दास जी की लावाँ और घोड़ियाँ क्रमशः किन रागों में हैं?","options":["रामकली और वडहंस","सूही और रामकली","वडहंस और सूही","सूही और वडहंस"],"explanation":"आनंद कारज में गाई जाने वाली लावाँ सूही में हैं। विवाह गीतों पर आधारित घोड़ियाँ वडहंस में हैं।"},
    {"stem":"ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਦੀਆਂ ਲਾਵਾਂ ਤੇ ਘੋੜੀਆਂ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਰਾਗਾਂ ਵਿੱਚ ਹਨ?","options":["ਰਾਮਕਲੀ ਤੇ ਵਡਹੰਸ","ਸੂਹੀ ਤੇ ਰਾਮਕਲੀ","ਵਡਹੰਸ ਤੇ ਸੂਹੀ","ਸੂਹੀ ਤੇ ਵਡਹੰਸ"],"explanation":"ਅਨੰਦ ਕਾਰਜ ਵੇਲੇ ਗਾਈਆਂ ਜਾਂਦੀਆਂ ਲਾਵਾਂ ਸੂਹੀ ਵਿੱਚ ਹਨ। ਵਿਆਹ ਦੇ ਲੋਕ ਗੀਤਾਂ ਉੱਤੇ ਆਧਾਰਿਤ ਘੋੜੀਆਂ ਵਡਹੰਸ ਵਿੱਚ ਹਨ।"}),
  // https://www.thesikhencyclopedia.com/philosophy/guru-granth-sahib/
  G("PGK-001-GAP-486","gurus","Medium",3,
    {"stem":"Which pair gives the place where Guru Arjan compiled the Adi Granth and the place where it was first installed, in that order?","options":["Ramsar — Damdama Sahib","Santokhsar — Akal Takht","Harmandir Sahib — Ramsar","Ramsar — Harmandir Sahib"],"explanation":"The compilation took place beside Ramsar. The completed volume was first installed at Harmandir Sahib in 1604."},
    {"stem":"गुरु अर्जन देव जी ने आदि ग्रंथ का संकलन कहाँ किया और उसका पहला प्रकाश कहाँ हुआ? सही क्रम चुनें।","options":["रामसर — दमदमा साहिब","संतोखसर — अकाल तख़्त","हरिमंदिर साहिब — रामसर","रामसर — हरिमंदिर साहिब"],"explanation":"संकलन रामसर के किनारे हुआ। तैयार बीड़ का पहला प्रकाश 1604 में हरिमंदिर साहिब में हुआ।"},
    {"stem":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਆਦਿ ਗ੍ਰੰਥ ਦੀ ਸੰਪਾਦਨਾ ਕਿੱਥੇ ਕੀਤੀ ਤੇ ਇਸ ਦਾ ਪਹਿਲਾ ਪ੍ਰਕਾਸ਼ ਕਿੱਥੇ ਹੋਇਆ? ਸਹੀ ਕ੍ਰਮ ਚੁਣੋ।","options":["ਰਾਮਸਰ — ਦਮਦਮਾ ਸਾਹਿਬ","ਸੰਤੋਖਸਰ — ਅਕਾਲ ਤਖ਼ਤ","ਹਰਿਮੰਦਰ ਸਾਹਿਬ — ਰਾਮਸਰ","ਰਾਮਸਰ — ਹਰਿਮੰਦਰ ਸਾਹਿਬ"],"explanation":"ਸੰਪਾਦਨਾ ਰਾਮਸਰ ਦੇ ਕੰਢੇ ਹੋਈ। ਤਿਆਰ ਬੀੜ ਦਾ ਪਹਿਲਾ ਪ੍ਰਕਾਸ਼ 1604 ਵਿੱਚ ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਵਿਖੇ ਹੋਇਆ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/architecture/harimandar/
  G("PGK-001-GAP-487","gurus","Medium",0,
    {"stem":"Who served as scribe of the Adi Granth and as its first Granthi, respectively?","options":["Bhai Gurdas and Baba Buddha","Bhai Gurdas and Bhai Mani Singh","Bhai Mani Singh and Baba Buddha","Baba Buddha and Bhai Gurdas"],"explanation":"Bhai Gurdas wrote the manuscript under Guru Arjan’s direction. Baba Buddha served as Granthi at its first installation."},
    {"stem":"आदि ग्रंथ के लिपिकार और पहले ग्रंथी क्रमशः कौन थे?","options":["भाई गुरदास और बाबा बुड्ढा जी","भाई गुरदास और भाई मनी सिंह","भाई मनी सिंह और बाबा बुड्ढा जी","बाबा बुड्ढा जी और भाई गुरदास"],"explanation":"भाई गुरदास ने गुरु अर्जन देव जी की देखरेख में बीड़ लिखी। पहले प्रकाश के समय बाबा बुड्ढा जी ने ग्रंथी की सेवा की।"},
    {"stem":"ਆਦਿ ਗ੍ਰੰਥ ਦੇ ਲਿਖਾਰੀ ਤੇ ਪਹਿਲੇ ਗ੍ਰੰਥੀ ਕ੍ਰਮਵਾਰ ਕੌਣ ਸਨ?","options":["ਭਾਈ ਗੁਰਦਾਸ ਤੇ ਬਾਬਾ ਬੁੱਢਾ ਜੀ","ਭਾਈ ਗੁਰਦਾਸ ਤੇ ਭਾਈ ਮਨੀ ਸਿੰਘ","ਭਾਈ ਮਨੀ ਸਿੰਘ ਤੇ ਬਾਬਾ ਬੁੱਢਾ ਜੀ","ਬਾਬਾ ਬੁੱਢਾ ਜੀ ਤੇ ਭਾਈ ਗੁਰਦਾਸ"],"explanation":"ਭਾਈ ਗੁਰਦਾਸ ਨੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਦੇਖ-ਰੇਖ ਹੇਠ ਬੀੜ ਲਿਖੀ। ਪਹਿਲੇ ਪ੍ਰਕਾਸ਼ ਵੇਲੇ ਬਾਬਾ ਬੁੱਢਾ ਜੀ ਨੇ ਗ੍ਰੰਥੀ ਦੀ ਸੇਵਾ ਕੀਤੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/https/wwwthesikhencyclopediacom/gurudwara-sri-harimandir-sahib-amritsar/
  G("PGK-001-GAP-488","gurus","Easy",3,
    {"stem":"Which architectural feature of Harmandir Sahib symbolises that people from every direction are welcome?","options":["A dome over the sanctum","A single raised gateway","A causeway across the pool","Entrances on all four sides"],"explanation":"The four entrances express the idea that the shrine is open to everyone, regardless of background."},
    {"stem":"हरिमंदिर साहिब की कौन सी विशेषता हर दिशा से आने वाले लोगों के स्वागत का प्रतीक है?","options":["मुख्य भवन का गुंबद","एक ऊँचा प्रवेश द्वार","सरोवर के ऊपर बना पुल","चारों ओर प्रवेश द्वार"],"explanation":"चारों ओर के द्वार इस बात का प्रतीक हैं कि यहाँ हर व्यक्ति का स्वागत है।"},
    {"stem":"ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਦੀ ਕਿਹੜੀ ਵਿਸ਼ੇਸ਼ਤਾ ਹਰ ਦਿਸ਼ਾ ਤੋਂ ਆਉਣ ਵਾਲੇ ਲੋਕਾਂ ਦੇ ਸਵਾਗਤ ਦਾ ਪ੍ਰਤੀਕ ਹੈ?","options":["ਮੁੱਖ ਇਮਾਰਤ ਦਾ ਗੁੰਬਦ","ਇੱਕ ਉੱਚਾ ਦਰਵਾਜ਼ਾ","ਸਰੋਵਰ ਉੱਤੇ ਬਣਿਆ ਪੁਲ","ਚਾਰੇ ਪਾਸੇ ਦਰਵਾਜ਼ੇ"],"explanation":"ਚਾਰੇ ਪਾਸੇ ਬਣੇ ਦਰਵਾਜ਼ੇ ਦਰਸਾਉਂਦੇ ਹਨ ਕਿ ਇੱਥੇ ਹਰ ਕਿਸੇ ਦਾ ਸਵਾਗਤ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/musicology-and-musicians/astpadi/
  G("PGK-001-GAP-489","gurus","Hard",3,
    {"stem":"How many stanzas make up one ashtpadi in Guru Arjan’s Sukhmani Sahib?","options":["12","10","24","8"],"explanation":"An ashtpadi consists of eight stanzas. The complete Sukhmani Sahib has twenty-four such units."},
    {"stem":"गुरु अर्जन देव जी की सुखमनी साहिब की एक अष्टपदी में कितने पद हैं?","options":["12","10","24","8"],"explanation":"एक अष्टपदी में आठ पद होते हैं। पूरी सुखमनी साहिब में ऐसी चौबीस अष्टपदियाँ हैं।"},
    {"stem":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਸੁਖਮਨੀ ਸਾਹਿਬ ਦੀ ਇੱਕ ਅਸਟਪਦੀ ਵਿੱਚ ਕਿੰਨੇ ਪਦੇ ਹਨ?","options":["12","10","24","8"],"explanation":"ਇੱਕ ਅਸਟਪਦੀ ਵਿੱਚ ਅੱਠ ਪਦੇ ਹੁੰਦੇ ਹਨ। ਪੂਰੀ ਸੁਖਮਨੀ ਸਾਹਿਬ ਵਿੱਚ ਅਜਿਹੀਆਂ ਚੌਵੀ ਅਸਟਪਦੀਆਂ ਹਨ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/pakistan/lahore/
  G("PGK-001-GAP-490","gurus","Medium",0,
    {"stem":"Which city and Mughal emperor are correctly paired for Guru Arjan’s martyrdom in 1606?","options":["Lahore — Jahangir","Lahore — Shah Jahan","Delhi — Aurangzeb","Delhi — Jahangir"],"explanation":"Guru Arjan was martyred at Lahore during Jahangir’s reign. The martyrdom at Delhi under Aurangzeb was that of Guru Tegh Bahadur."},
    {"stem":"1606 में गुरु अर्जन देव जी की शहादत के संदर्भ में नगर और मुग़ल बादशाह की कौन सी जोड़ी सही है?","options":["लाहौर — जहाँगीर","लाहौर — शाहजहाँ","दिल्ली — औरंगज़ेब","दिल्ली — जहाँगीर"],"explanation":"गुरु अर्जन देव जी की शहादत जहाँगीर के शासन में लाहौर में हुई। औरंगज़ेब के शासन में दिल्ली में गुरु तेग बहादुर जी शहीद हुए।"},
    {"stem":"1606 ਵਿੱਚ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਸ਼ਹੀਦੀ ਦੇ ਸੰਦਰਭ ਵਿੱਚ ਸ਼ਹਿਰ ਤੇ ਮੁਗ਼ਲ ਬਾਦਸ਼ਾਹ ਦੀ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?","options":["ਲਾਹੌਰ — ਜਹਾਂਗੀਰ","ਲਾਹੌਰ — ਸ਼ਾਹ ਜਹਾਨ","ਦਿੱਲੀ — ਔਰੰਗਜ਼ੇਬ","ਦਿੱਲੀ — ਜਹਾਂਗੀਰ"],"explanation":"ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਸ਼ਹੀਦੀ ਜਹਾਂਗੀਰ ਦੇ ਰਾਜ ਵੇਲੇ ਲਾਹੌਰ ਵਿੱਚ ਹੋਈ। ਔਰੰਗਜ਼ੇਬ ਦੇ ਰਾਜ ਵੇਲੇ ਦਿੱਲੀ ਵਿੱਚ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਸ਼ਹੀਦ ਹੋਏ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/gurudwara-dehra-sahib-sri-guru-arjan-dev-ji-lahore/
  G("PGK-001-GAP-491","gurus","Medium",2,
    {"stem":"Which gurdwara in Lahore commemorates the martyrdom of Guru Arjan?","options":["Chaubara Sahib","Panja Sahib","Dehra Sahib","Janam Asthan"],"explanation":"Dehra Sahib in Lahore commemorates the fifth Guru’s martyrdom near the Ravi."},
    {"stem":"लाहौर में कौन सा गुरुद्वारा गुरु अर्जन देव जी की शहादत की याद में बना है?","options":["चौबारा साहिब","पंजा साहिब","डेहरा साहिब","जन्म अस्थान"],"explanation":"लाहौर का डेहरा साहिब रावी के पास पाँचवें गुरु जी की शहादत की याद में बना है।"},
    {"stem":"ਲਾਹੌਰ ਵਿੱਚ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਸ਼ਹੀਦੀ ਦੀ ਯਾਦ ਵਿੱਚ ਬਣਿਆ ਹੈ?","options":["ਚੁਬਾਰਾ ਸਾਹਿਬ","ਪੰਜਾ ਸਾਹਿਬ","ਡੇਹਰਾ ਸਾਹਿਬ","ਜਨਮ ਅਸਥਾਨ"],"explanation":"ਲਾਹੌਰ ਦਾ ਡੇਹਰਾ ਸਾਹਿਬ ਰਾਵੀ ਨੇੜੇ ਪੰਜਵੇਂ ਗੁਰੂ ਜੀ ਦੀ ਸ਼ਹੀਦੀ ਦੀ ਯਾਦ ਵਿੱਚ ਬਣਿਆ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/philosophy/miri-piri/
  G("PGK-001-GAP-492","gurus","Easy",1,
    {"stem":"What do Miri and Piri signify respectively in Guru Hargobind’s teaching?","options":["Charity and service","Temporal and spiritual authority","Prayer and meditation","Spiritual and temporal authority"],"explanation":"Miri concerns authority in worldly affairs. Piri refers to spiritual guidance."},
    {"stem":"गुरु हरगोबिंद साहिब जी की शिक्षा में मीरी और पीरी का क्रमशः क्या अर्थ है?","options":["दान और सेवा","सांसारिक और आध्यात्मिक सत्ता","प्रार्थना और ध्यान","आध्यात्मिक और सांसारिक सत्ता"],"explanation":"मीरी का संबंध सांसारिक मामलों में अधिकार से है। पीरी का संबंध आध्यात्मिक मार्गदर्शन से है।"},
    {"stem":"ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੀ ਸਿੱਖਿਆ ਵਿੱਚ ਮੀਰੀ ਤੇ ਪੀਰੀ ਦਾ ਕ੍ਰਮਵਾਰ ਕੀ ਅਰਥ ਹੈ?","options":["ਦਾਨ ਤੇ ਸੇਵਾ","ਦੁਨਿਆਵੀ ਤੇ ਰੂਹਾਨੀ ਅਧਿਕਾਰ","ਅਰਦਾਸ ਤੇ ਸਿਮਰਨ","ਰੂਹਾਨੀ ਤੇ ਦੁਨਿਆਵੀ ਅਧਿਕਾਰ"],"explanation":"ਮੀਰੀ ਦਾ ਸਬੰਧ ਦੁਨਿਆਵੀ ਮਾਮਲਿਆਂ ਵਿੱਚ ਅਧਿਕਾਰ ਨਾਲ ਹੈ। ਪੀਰੀ ਦਾ ਸਬੰਧ ਰੂਹਾਨੀ ਅਗਵਾਈ ਨਾਲ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/political-philosophy/takht/
  G("PGK-001-GAP-493","gurus","Medium",1,
    {"stem":"What were the written directives issued by Guru Hargobind from the Akal Takht to distant sangats called?","options":["Janamsakhis","Hukamnamas","Vars","Rahitnamas"],"explanation":"Hukamnamas conveyed the Guru’s instructions to congregations living far from the centre."},
    {"stem":"गुरु हरगोबिंद साहिब जी ने अकाल तख़्त से दूर-दराज़ की संगतों को जो लिखित निर्देश भेजे, उन्हें क्या कहते हैं?","options":["जन्मसाखियाँ","हुकमनामे","वारें","रहितनामे"],"explanation":"हुकमनामों के ज़रिए गुरु जी के निर्देश दूर रहने वाली संगतों तक पहुँचते थे।"},
    {"stem":"ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੇ ਅਕਾਲ ਤਖ਼ਤ ਤੋਂ ਦੂਰ-ਦੁਰਾਡੇ ਦੀਆਂ ਸੰਗਤਾਂ ਨੂੰ ਜੋ ਲਿਖਤੀ ਹਦਾਇਤਾਂ ਭੇਜੀਆਂ, ਉਨ੍ਹਾਂ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?","options":["ਜਨਮਸਾਖੀਆਂ","ਹੁਕਮਨਾਮੇ","ਵਾਰਾਂ","ਰਹਿਤਨਾਮੇ"],"explanation":"ਹੁਕਮਨਾਮਿਆਂ ਰਾਹੀਂ ਗੁਰੂ ਜੀ ਦੀਆਂ ਹਦਾਇਤਾਂ ਦੂਰ ਵੱਸਦੀਆਂ ਸੰਗਤਾਂ ਤੱਕ ਪਹੁੰਚਦੀਆਂ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/bakht-mall/
  G("PGK-001-GAP-494","gurus","Hard",0,
    {"stem":"According to Sikh tradition, who recovered the horses Gulbagh and Dilbagh from Lahore for Guru Hargobind?","options":["Bhai Bidhi Chand","Bhai Jetha","Bhai Gurdas","Bhai Mani Singh"],"explanation":"The two horses intended for the Guru had been seized. Sikh tradition credits Bhai Bidhi Chand with bringing them back."},
    {"stem":"सिख परंपरा के अनुसार गुरु हरगोबिंद साहिब जी के लिए गुलबाग और दिलबाग नाम के घोड़े लाहौर से कौन वापस लाया?","options":["भाई बिधी चंद","भाई जेठा","भाई गुरदास","भाई मनी सिंह"],"explanation":"गुरु जी के लिए भेजे गए दोनों घोड़े ज़ब्त कर लिए गए थे। परंपरा के अनुसार भाई बिधी चंद उन्हें वापस लाए।"},
    {"stem":"ਸਿੱਖ ਰਵਾਇਤ ਅਨੁਸਾਰ ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਲਈ ਗੁਲਬਾਗ ਤੇ ਦਿਲਬਾਗ ਨਾਂ ਦੇ ਘੋੜੇ ਲਾਹੌਰ ਤੋਂ ਕੌਣ ਵਾਪਸ ਲਿਆਇਆ?","options":["ਭਾਈ ਬਿਧੀ ਚੰਦ","ਭਾਈ ਜੇਠਾ","ਭਾਈ ਗੁਰਦਾਸ","ਭਾਈ ਮਨੀ ਸਿੰਘ"],"explanation":"ਗੁਰੂ ਜੀ ਲਈ ਭੇਜੇ ਦੋਵੇਂ ਘੋੜੇ ਜ਼ਬਤ ਕਰ ਲਏ ਗਏ ਸਨ। ਰਵਾਇਤ ਅਨੁਸਾਰ ਭਾਈ ਬਿਧੀ ਚੰਦ ਉਨ੍ਹਾਂ ਨੂੰ ਵਾਪਸ ਲਿਆਏ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-hargobind-sahib/
  G("PGK-001-GAP-495","gurus","Medium",3,
    {"stem":"Which former commander of Guru Hargobind joined the Mughal forces against him at Kartarpur in 1635?","options":["Kala Khan","Mukhlis Khan","Alif Khan","Painda Khan"],"explanation":"Painda Khan had served in the Guru’s force. He later joined Kala Khan in the attack on Kartarpur."},
    {"stem":"गुरु हरगोबिंद साहिब जी का कौन सा पूर्व सेनापति 1635 में करतारपुर में उनके विरुद्ध मुग़ल सेना की ओर से लड़ा?","options":["काला ख़ान","मुखलिस ख़ान","अलिफ़ ख़ान","पैंदा ख़ान"],"explanation":"पैंदा ख़ान पहले गुरु जी की सेना में था। बाद में वह काला ख़ान के साथ करतारपुर पर हमले में शामिल हुआ।"},
    {"stem":"ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦਾ ਕਿਹੜਾ ਸਾਬਕਾ ਸੈਨਾਪਤੀ 1635 ਵਿੱਚ ਕਰਤਾਰਪੁਰ ਵਿਖੇ ਉਨ੍ਹਾਂ ਵਿਰੁੱਧ ਮੁਗ਼ਲ ਫ਼ੌਜ ਵੱਲੋਂ ਲੜਿਆ?","options":["ਕਾਲਾ ਖ਼ਾਨ","ਮੁਖਲਿਸ ਖ਼ਾਨ","ਅਲਿਫ਼ ਖ਼ਾਨ","ਪੈਂਦੇ ਖ਼ਾਨ"],"explanation":"ਪੈਂਦੇ ਖ਼ਾਨ ਪਹਿਲਾਂ ਗੁਰੂ ਜੀ ਦੀ ਫ਼ੌਜ ਵਿੱਚ ਸੀ। ਬਾਅਦ ਵਿੱਚ ਉਸ ਨੇ ਕਾਲਾ ਖ਼ਾਨ ਨਾਲ ਰਲ ਕੇ ਕਰਤਾਰਪੁਰ ਉੱਤੇ ਹਮਲਾ ਕੀਤਾ।"}),
  // https://www.thesikhencyclopedia.com/famous-sikh-personalities/gurditta-baba/
  G("PGK-001-GAP-496","gurus","Medium",2,
    {"stem":"Who established the settlement of Kiratpur Sahib under Guru Hargobind’s instructions?","options":["Baba Suraj Mal","Baba Sri Chand","Baba Gurditta","Baba Atal Rai"],"explanation":"Baba Gurditta founded the settlement at his father’s request. Guru Hargobind later made it his principal centre."},
    {"stem":"गुरु हरगोबिंद साहिब जी के निर्देश पर कीरतपुर साहिब की बस्ती किसने बसाई?","options":["बाबा सूरज मल","बाबा श्री चंद","बाबा गुरदित्ता","बाबा अटल राय"],"explanation":"बाबा गुरदित्ता ने अपने पिता के कहने पर बस्ती बसाई। बाद में गुरु हरगोबिंद साहिब जी ने इसे अपना मुख्य केंद्र बनाया।"},
    {"stem":"ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੀ ਹਦਾਇਤ ਉੱਤੇ ਕੀਰਤਪੁਰ ਸਾਹਿਬ ਦੀ ਬਸਤੀ ਕਿਸ ਨੇ ਵਸਾਈ?","options":["ਬਾਬਾ ਸੂਰਜ ਮੱਲ","ਬਾਬਾ ਸ੍ਰੀ ਚੰਦ","ਬਾਬਾ ਗੁਰਦਿੱਤਾ","ਬਾਬਾ ਅਟੱਲ ਰਾਇ"],"explanation":"ਬਾਬਾ ਗੁਰਦਿੱਤਾ ਨੇ ਆਪਣੇ ਪਿਤਾ ਦੇ ਕਹਿਣ ਉੱਤੇ ਬਸਤੀ ਵਸਾਈ। ਬਾਅਦ ਵਿੱਚ ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਨੇ ਇਸ ਨੂੰ ਆਪਣਾ ਮੁੱਖ ਕੇਂਦਰ ਬਣਾਇਆ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/https/wwwthesikhencyclopediacom/gurudwara-mata-kaulsar-sahib-amritsar/
  G("PGK-001-GAP-497","gurus","Medium",2,
    {"stem":"Which sarovar in Amritsar was named in honour of Mata Kaulan during Guru Hargobind’s time?","options":["Ramsar","Santokhsar","Kaulsar","Bibeksar"],"explanation":"Mata Kaulan lived under the Guru’s protection. The name Kaulsar preserves her memory."},
    {"stem":"गुरु हरगोबिंद साहिब जी के समय अमृतसर के किस सरोवर का नाम माता कौलाँ के सम्मान में रखा गया?","options":["रामसर","संतोखसर","कौलसर","बिबेकसर"],"explanation":"माता कौलाँ गुरु जी की शरण में रहीं। कौलसर का नाम उनकी याद में रखा गया।"},
    {"stem":"ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੇ ਸਮੇਂ ਅੰਮ੍ਰਿਤਸਰ ਦੇ ਕਿਹੜੇ ਸਰੋਵਰ ਦਾ ਨਾਂ ਮਾਤਾ ਕੌਲਾਂ ਦੇ ਸਤਿਕਾਰ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ?","options":["ਰਾਮਸਰ","ਸੰਤੋਖਸਰ","ਕੌਲਸਰ","ਬਿਬੇਕਸਰ"],"explanation":"ਮਾਤਾ ਕੌਲਾਂ ਗੁਰੂ ਜੀ ਦੀ ਸ਼ਰਨ ਵਿੱਚ ਰਹੇ। ਕੌਲਸਰ ਦਾ ਨਾਂ ਉਨ੍ਹਾਂ ਦੀ ਯਾਦ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ।"}),
  // https://sgpc.net/ten-guru-sahibs/guru-har-rai-sahib/
  G("PGK-001-GAP-498","gurus","Medium",2,
    {"stem":"How did Guru Har Rai continue Guru Hargobind’s policy of military preparedness?","options":["He sent the entire force to the Deccan","He disbanded the force at Kiratpur","He retained the armed Sikhs while avoiding direct conflict","He transferred the force to the Mughal army"],"explanation":"Guru Har Rai kept the force raised by his grandfather, even as he pursued a peaceful policy."},
    {"stem":"गुरु हरि राय जी ने गुरु हरगोबिंद साहिब जी की सैन्य तैयारी की नीति कैसे जारी रखी?","options":["पूरा दल दक्कन भेज दिया","कीरतपुर में दल भंग कर दिया","सीधे टकराव से बचते हुए सशस्त्र सिखों का दल बनाए रखा","दल को मुग़ल सेना में मिला दिया"],"explanation":"गुरु हरि राय जी ने शांति की नीति अपनाई और अपने दादा जी का तैयार किया हुआ दल भी बनाए रखा।"},
    {"stem":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੇ ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਦੀ ਫ਼ੌਜੀ ਤਿਆਰੀ ਦੀ ਨੀਤੀ ਕਿਵੇਂ ਜਾਰੀ ਰੱਖੀ?","options":["ਸਾਰਾ ਜਥਾ ਦੱਖਣ ਭੇਜ ਦਿੱਤਾ","ਕੀਰਤਪੁਰ ਵਿੱਚ ਜਥਾ ਭੰਗ ਕਰ ਦਿੱਤਾ","ਸਿੱਧੇ ਟਕਰਾਅ ਤੋਂ ਬਚਦਿਆਂ ਹਥਿਆਰਬੰਦ ਸਿੱਖਾਂ ਦਾ ਜਥਾ ਕਾਇਮ ਰੱਖਿਆ","ਜਥਾ ਮੁਗ਼ਲ ਫ਼ੌਜ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰ ਦਿੱਤਾ"],"explanation":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੇ ਅਮਨ ਦੀ ਨੀਤੀ ਅਪਣਾਈ ਤੇ ਆਪਣੇ ਦਾਦਾ ਜੀ ਦਾ ਤਿਆਰ ਕੀਤਾ ਜਥਾ ਵੀ ਕਾਇਮ ਰੱਖਿਆ।"}),
  // https://www.thesikhencyclopedia.com/dara-shukoh-prince/
  G("PGK-001-GAP-499","gurus","Medium",1,
    {"stem":"According to Mahima Prakash, which river did Dara Shikoh cross before meeting Guru Har Rai at Goindwal?","options":["Chenab","Beas","Sutlej","Ravi"],"explanation":"Sarup Das Bhalla places the meeting at Goindwal after Dara Shikoh crossed the Beas during the Mughal succession struggle."},
    {"stem":"महिमा प्रकाश के अनुसार गोइंदवाल में गुरु हरि राय जी से मिलने से पहले दारा शिकोह ने कौन सी नदी पार की?","options":["चिनाब","ब्यास","सतलुज","रावी"],"explanation":"सरूप दास भल्ला के अनुसार मुग़ल गद्दी के संघर्ष के दौरान दारा शिकोह ब्यास पार करके गोइंदवाल में गुरु जी से मिला।"},
    {"stem":"ਮਹਿਮਾ ਪ੍ਰਕਾਸ਼ ਅਨੁਸਾਰ ਗੋਇੰਦਵਾਲ ਵਿੱਚ ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੂੰ ਮਿਲਣ ਤੋਂ ਪਹਿਲਾਂ ਦਾਰਾ ਸ਼ਿਕੋਹ ਨੇ ਕਿਹੜਾ ਦਰਿਆ ਪਾਰ ਕੀਤਾ?","options":["ਝਨਾਂ","ਬਿਆਸ","ਸਤਲੁਜ","ਰਾਵੀ"],"explanation":"ਸਰੂਪ ਦਾਸ ਭੱਲਾ ਅਨੁਸਾਰ ਮੁਗ਼ਲ ਗੱਦੀ ਦੀ ਲੜਾਈ ਦੌਰਾਨ ਦਾਰਾ ਸ਼ਿਕੋਹ ਬਿਆਸ ਪਾਰ ਕਰ ਕੇ ਗੋਇੰਦਵਾਲ ਵਿੱਚ ਗੁਰੂ ਜੀ ਨੂੰ ਮਿਲਿਆ।"}),
  // https://www.thesikhencyclopedia.com/sikh-mystics-and-traditional-scholars/pheru-bhai/
  G("PGK-001-GAP-500","gurus","Hard",1,
    {"stem":"Whom did Guru Har Rai send to preach and run the langar in the Nakka region of Punjab?","options":["Bhai Gurdas","Bhai Pheru","Bhai Jaita","Bhai Bidhi Chand"],"explanation":"Bhai Pheru had served in the langar at Kiratpur before taking up this work in his home region."},
    {"stem":"गुरु हरि राय जी ने पंजाब के नक्का क्षेत्र में धर्म प्रचार और लंगर चलाने की ज़िम्मेदारी किसे सौंपी?","options":["भाई गुरदास","भाई फेरू","भाई जैता","भाई बिधी चंद"],"explanation":"अपने इलाके में यह काम सँभालने से पहले भाई फेरू ने कीरतपुर के लंगर में सेवा की थी।"},
    {"stem":"ਗੁਰੂ ਹਰਿ ਰਾਇ ਜੀ ਨੇ ਪੰਜਾਬ ਦੇ ਨੱਕੇ ਦੇ ਇਲਾਕੇ ਵਿੱਚ ਧਰਮ ਪ੍ਰਚਾਰ ਕਰਨ ਤੇ ਲੰਗਰ ਚਲਾਉਣ ਦੀ ਸੇਵਾ ਕਿਸ ਨੂੰ ਸੌਂਪੀ?","options":["ਭਾਈ ਗੁਰਦਾਸ","ਭਾਈ ਫੇਰੂ","ਭਾਈ ਜੈਤਾ","ਭਾਈ ਬਿਧੀ ਚੰਦ"],"explanation":"ਆਪਣੇ ਇਲਾਕੇ ਵਿੱਚ ਇਹ ਸੇਵਾ ਸੰਭਾਲਣ ਤੋਂ ਪਹਿਲਾਂ ਭਾਈ ਫੇਰੂ ਨੇ ਕੀਰਤਪੁਰ ਦੇ ਲੰਗਰ ਵਿੱਚ ਸੇਵਾ ਕੀਤੀ ਸੀ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-501","gurus","Medium",3,
    {"stem":"In the traditional account of Guru Har Krishan’s visit to Panjokhra, who explained the Gita to Pandit Lal Chand?","options":["Raja Jai Singh","Makhan Shah","Ram Rai","Chhajju Ram"],"explanation":"According to the account, the Guru called Chhajju Ram, a water carrier, to answer the scholar’s questions."},
    {"stem":"पंजोखरा की साखी के अनुसार गुरु हरिकृष्ण जी के कहने पर पंडित लाल चंद को गीता का अर्थ किसने समझाया?","options":["राजा जय सिंह","मक्खन शाह","राम राय","छज्जू राम"],"explanation":"साखी के अनुसार गुरु जी ने पंडित के प्रश्नों का उत्तर देने के लिए पानी ढोने वाले छज्जू राम को बुलाया।"},
    {"stem":"ਪੰਜੋਖਰੇ ਦੀ ਸਾਖੀ ਅਨੁਸਾਰ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਦੇ ਕਹਿਣ ਉੱਤੇ ਪੰਡਿਤ ਲਾਲ ਚੰਦ ਨੂੰ ਗੀਤਾ ਦੇ ਅਰਥ ਕਿਸ ਨੇ ਸਮਝਾਏ?","options":["ਰਾਜਾ ਜੈ ਸਿੰਘ","ਮੱਖਣ ਸ਼ਾਹ","ਰਾਮ ਰਾਇ","ਛੱਜੂ ਰਾਮ"],"explanation":"ਸਾਖੀ ਅਨੁਸਾਰ ਗੁਰੂ ਜੀ ਨੇ ਪੰਡਿਤ ਦੇ ਸਵਾਲਾਂ ਦਾ ਜਵਾਬ ਦੇਣ ਲਈ ਪਾਣੀ ਢੋਣ ਵਾਲੇ ਛੱਜੂ ਰਾਮ ਨੂੰ ਬੁਲਾਇਆ।"}),
  // https://new.sgpc.net/ten-guru-sahibs/guru-har-krishan-sahib/
  G("PGK-001-GAP-502","gurus","Medium",3,
    {"stem":"What did Guru Har Krishan ask the large group accompanying him to do at Panjokhra on the way to Delhi?","options":["Wait at Ambala","Travel to Bakala","Continue to Delhi with him","Return home"],"explanation":"At Panjokhra the Guru asked the followers to go home and continued towards Delhi with a few family members."},
    {"stem":"दिल्ली जाते समय पंजोखरा में गुरु हरिकृष्ण जी ने अपने साथ आई संगत से क्या कहा?","options":["अंबाला में प्रतीक्षा करें","बकाला जाएँ","उनके साथ दिल्ली चलें","घर लौट जाएँ"],"explanation":"गुरु जी ने पंजोखरा से संगत को घर लौटने के लिए कहा और परिवार के कुछ सदस्यों के साथ दिल्ली की ओर बढ़े।"},
    {"stem":"ਦਿੱਲੀ ਜਾਂਦਿਆਂ ਪੰਜੋਖਰੇ ਵਿੱਚ ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਨੇ ਆਪਣੇ ਨਾਲ ਆਈ ਸੰਗਤ ਨੂੰ ਕੀ ਕਿਹਾ?","options":["ਅੰਬਾਲੇ ਵਿੱਚ ਉਡੀਕ ਕਰੋ","ਬਕਾਲੇ ਜਾਓ","ਉਨ੍ਹਾਂ ਨਾਲ ਦਿੱਲੀ ਚੱਲੋ","ਘਰਾਂ ਨੂੰ ਪਰਤ ਜਾਓ"],"explanation":"ਗੁਰੂ ਜੀ ਨੇ ਪੰਜੋਖਰੇ ਤੋਂ ਸੰਗਤ ਨੂੰ ਘਰਾਂ ਨੂੰ ਪਰਤਣ ਲਈ ਕਿਹਾ ਤੇ ਪਰਿਵਾਰ ਦੇ ਕੁਝ ਜੀਆਂ ਨਾਲ ਦਿੱਲੀ ਵੱਲ ਚੱਲ ਪਏ।"}),
  // https://www.thesikhencyclopedia.com/historical-gurdwaras-in-punjab/gurudwara-sri-baba-bakala-sahib-baba-bakala/
  G("PGK-001-GAP-503","gurus","Easy",2,
    {"stem":"According to Sikh tradition, who announced ‘Guru Ladho Re’ after recognising Guru Tegh Bahadur at Bakala?","options":["Lakhi Shah Vanjara","Bhai Jaita","Makhan Shah Lubana","Bhai Mati Das"],"explanation":"Guru Har Krishan had indicated Bakala. Makhan Shah went up to the rooftop to announce that he had found the Guru."},
    {"stem":"सिख परंपरा के अनुसार बकाला में गुरु तेग बहादुर जी को पहचानकर ‘गुरु लाधो रे’ की पुकार किसने लगाई?","options":["लक्खी शाह वणजारा","भाई जैता","मक्खन शाह लुबाणा","भाई मती दास"],"explanation":"गुरु हरिकृष्ण जी ने बकाला का संकेत दिया था। मक्खन शाह ने छत पर चढ़कर गुरु मिल जाने की घोषणा की।"},
    {"stem":"ਸਿੱਖ ਰਵਾਇਤ ਅਨੁਸਾਰ ਬਕਾਲੇ ਵਿੱਚ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੂੰ ਪਛਾਣ ਕੇ ‘ਗੁਰੂ ਲਾਧੋ ਰੇ’ ਦਾ ਹੋਕਾ ਕਿਸ ਨੇ ਦਿੱਤਾ?","options":["ਲੱਖੀ ਸ਼ਾਹ ਵਣਜਾਰਾ","ਭਾਈ ਜੈਤਾ","ਮੱਖਣ ਸ਼ਾਹ ਲੁਬਾਣਾ","ਭਾਈ ਮਤੀ ਦਾਸ"],"explanation":"ਗੁਰੂ ਹਰਿਕ੍ਰਿਸ਼ਨ ਜੀ ਨੇ ਬਕਾਲੇ ਵੱਲ ਇਸ਼ਾਰਾ ਕੀਤਾ ਸੀ। ਮੱਖਣ ਸ਼ਾਹ ਨੇ ਕੋਠੇ ਉੱਤੇ ਚੜ੍ਹ ਕੇ ਗੁਰੂ ਮਿਲ ਜਾਣ ਦਾ ਹੋਕਾ ਦਿੱਤਾ।"}),
  // https://www.thesikhencyclopedia.com/monghyr/
  G("PGK-001-GAP-504","gurus","Hard",3,
    {"stem":"Which town in Bihar has a Gurdwara Pakki Sangat commemorating Guru Tegh Bahadur’s stay near the old fort in 1666?","options":["Rajgir","Patna","Gaya","Munger"],"explanation":"The shrine stands in the market near Munger’s old fort. It recalls the Guru’s journey to the east."},
    {"stem":"बिहार के किस नगर में पुराने किले के पास गुरुद्वारा पक्की संगत 1666 में गुरु तेग बहादुर जी के ठहरने की याद दिलाता है?","options":["राजगीर","पटना","गया","मुंगेर"],"explanation":"यह गुरुद्वारा मुंगेर के पुराने किले के पास बाज़ार में है। यह गुरु जी की पूर्वी यात्रा की याद में बना है।"},
    {"stem":"ਬਿਹਾਰ ਦੇ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਪੁਰਾਣੇ ਕਿਲ੍ਹੇ ਨੇੜੇ ਗੁਰਦੁਆਰਾ ਪੱਕੀ ਸੰਗਤ 1666 ਵਿੱਚ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੇ ਠਹਿਰਨ ਦੀ ਯਾਦ ਦਿਵਾਉਂਦਾ ਹੈ?","options":["ਰਾਜਗੀਰ","ਪਟਨਾ","ਗਯਾ","ਮੁੰਗੇਰ"],"explanation":"ਇਹ ਗੁਰਦੁਆਰਾ ਮੁੰਗੇਰ ਦੇ ਪੁਰਾਣੇ ਕਿਲ੍ਹੇ ਨੇੜੇ ਬਾਜ਼ਾਰ ਵਿੱਚ ਹੈ। ਇਹ ਗੁਰੂ ਜੀ ਦੀ ਪੂਰਬੀ ਯਾਤਰਾ ਦੀ ਯਾਦ ਵਿੱਚ ਬਣਿਆ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/dhubri/
  G("PGK-001-GAP-505","gurus","Medium",1,
    {"stem":"During Guru Tegh Bahadur’s visit to Dhubri, Raja Ram Singh was leading a Mughal expedition against which kingdom?","options":["Garhwal","Ahom","Mewar","Maratha"],"explanation":"Aurangzeb sent Raja Ram Singh of Amber to Assam against the Ahom ruler Chakradhwaj Singha."},
    {"stem":"गुरु तेग बहादुर जी की धुबरी यात्रा के समय राजा राम सिंह किस राज्य के विरुद्ध मुग़ल अभियान का नेतृत्व कर रहे थे?","options":["गढ़वाल","अहोम","मेवाड़","मराठा"],"explanation":"औरंगज़ेब ने आमेर के राजा राम सिंह को अहोम शासक चक्रध्वज सिंह के विरुद्ध असम भेजा था।"},
    {"stem":"ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੀ ਧੁਬੜੀ ਯਾਤਰਾ ਵੇਲੇ ਰਾਜਾ ਰਾਮ ਸਿੰਘ ਕਿਹੜੇ ਰਾਜ ਵਿਰੁੱਧ ਮੁਗ਼ਲ ਮੁਹਿੰਮ ਦੀ ਅਗਵਾਈ ਕਰ ਰਹੇ ਸਨ?","options":["ਗੜ੍ਹਵਾਲ","ਅਹੋਮ","ਮੇਵਾੜ","ਮਰਾਠਾ"],"explanation":"ਔਰੰਗਜ਼ੇਬ ਨੇ ਆਮੇਰ ਦੇ ਰਾਜਾ ਰਾਮ ਸਿੰਘ ਨੂੰ ਅਹੋਮ ਹਾਕਮ ਚੱਕਰਧਵਜ ਸਿੰਘ ਵਿਰੁੱਧ ਅਸਾਮ ਭੇਜਿਆ ਸੀ।"}),
  // https://sgpc.net/gurdwara-gaz/2020/October/Oct%20-English.pdf#page=3
  G("PGK-001-GAP-506","gurus","Medium",1,
    {"stem":"Which three companions of Guru Tegh Bahadur were martyred in Delhi in 1675?","options":["Sati Das, Makhan Shah and Jaita","Mati Das, Sati Das and Dayala","Mati Das, Jaita and Dayala","Dayala, Lakhi Shah and Mati Das"],"explanation":"Bhai Mati Das, Bhai Sati Das and Bhai Dayala were martyred. Bhai Jaita carried the Guru’s head to Anandpur."},
    {"stem":"1675 में दिल्ली में गुरु तेग बहादुर जी के कौन से तीन साथी शहीद हुए?","options":["सती दास, मक्खन शाह और जैता","मती दास, सती दास और दयाला","मती दास, जैता और दयाला","दयाला, लक्खी शाह और मती दास"],"explanation":"भाई मती दास, भाई सती दास और भाई दयाला शहीद हुए। भाई जैता गुरु जी का शीश आनंदपुर ले गए।"},
    {"stem":"1675 ਵਿੱਚ ਦਿੱਲੀ ਵਿਖੇ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੇ ਕਿਹੜੇ ਤਿੰਨ ਸਾਥੀ ਸ਼ਹੀਦ ਹੋਏ?","options":["ਸਤੀ ਦਾਸ, ਮੱਖਣ ਸ਼ਾਹ ਤੇ ਜੈਤਾ","ਮਤੀ ਦਾਸ, ਸਤੀ ਦਾਸ ਤੇ ਦਿਆਲਾ","ਮਤੀ ਦਾਸ, ਜੈਤਾ ਤੇ ਦਿਆਲਾ","ਦਿਆਲਾ, ਲੱਖੀ ਸ਼ਾਹ ਤੇ ਮਤੀ ਦਾਸ"],"explanation":"ਭਾਈ ਮਤੀ ਦਾਸ, ਭਾਈ ਸਤੀ ਦਾਸ ਤੇ ਭਾਈ ਦਿਆਲਾ ਸ਼ਹੀਦ ਹੋਏ। ਭਾਈ ਜੈਤਾ ਗੁਰੂ ਜੀ ਦਾ ਸੀਸ ਆਨੰਦਪੁਰ ਲੈ ਕੇ ਗਏ।"}),
  // https://www.thesikhencyclopedia.com/sikh-martyrs/matt-das-bhai/
  G("PGK-001-GAP-507","gurus","Medium",0,
    {"stem":"Which two of Guru Tegh Bahadur’s companions martyred in Delhi were brothers?","options":["Bhai Mati Das and Bhai Sati Das","Bhai Jaita and Bhai Dayala","Bhai Dayala and Bhai Mati Das","Bhai Sati Das and Bhai Dayala"],"explanation":"Bhai Sati Das was the younger brother of Bhai Mati Das. Both served the ninth Guru."},
    {"stem":"दिल्ली में शहीद हुए गुरु तेग बहादुर जी के साथियों में कौन से दो सगे भाई थे?","options":["भाई मती दास और भाई सती दास","भाई जैता और भाई दयाला","भाई दयाला और भाई मती दास","भाई सती दास और भाई दयाला"],"explanation":"भाई सती दास, भाई मती दास के छोटे भाई थे। दोनों ने नौवें गुरु जी की सेवा की।"},
    {"stem":"ਦਿੱਲੀ ਵਿੱਚ ਸ਼ਹੀਦ ਹੋਏ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਦੇ ਸਾਥੀਆਂ ਵਿੱਚੋਂ ਕਿਹੜੇ ਦੋ ਸਕੇ ਭਰਾ ਸਨ?","options":["ਭਾਈ ਮਤੀ ਦਾਸ ਤੇ ਭਾਈ ਸਤੀ ਦਾਸ","ਭਾਈ ਜੈਤਾ ਤੇ ਭਾਈ ਦਿਆਲਾ","ਭਾਈ ਦਿਆਲਾ ਤੇ ਭਾਈ ਮਤੀ ਦਾਸ","ਭਾਈ ਸਤੀ ਦਾਸ ਤੇ ਭਾਈ ਦਿਆਲਾ"],"explanation":"ਭਾਈ ਸਤੀ ਦਾਸ ਭਾਈ ਮਤੀ ਦਾਸ ਦੇ ਛੋਟੇ ਭਰਾ ਸਨ। ਦੋਵਾਂ ਨੇ ਨੌਵੇਂ ਗੁਰੂ ਜੀ ਦੀ ਸੇਵਾ ਕੀਤੀ।"}),
  // https://sgpc.net/gazette/2018/October/October-English.pdf#page=2
  G("PGK-001-GAP-508","banda","Easy",2,
    {"stem":"Where was Banda Singh Bahadur born?","options":["Poonch","Jammu","Rajouri","Reasi"],"explanation":"He was born at Rajouri in 1670, long before his move to the Deccan."},
    {"stem":"बंदा सिंह बहादुर का जन्म कहाँ हुआ था?","options":["पुंछ","जम्मू","राजौरी","रियासी"],"explanation":"उनका जन्म 1670 में राजौरी में हुआ था। वे बाद में दक्कन गए।"},
    {"stem":"ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਦਾ ਜਨਮ ਕਿੱਥੇ ਹੋਇਆ ਸੀ?","options":["ਪੁਣਛ","ਜੰਮੂ","ਰਾਜੌਰੀ","ਰਿਆਸੀ"],"explanation":"ਉਨ੍ਹਾਂ ਦਾ ਜਨਮ 1670 ਵਿੱਚ ਰਾਜੌਰੀ ਵਿਖੇ ਹੋਇਆ ਸੀ। ਉਹ ਬਾਅਦ ਵਿੱਚ ਦੱਖਣ ਵੱਲ ਗਏ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/https/wwwthesikhencyclopediacom/gurudwara-banda-ghat-nanded/
  G("PGK-001-GAP-509","banda","Medium",0,
    {"stem":"Which gurdwara in Nanded marks the site of Madho Das’s ashram?","options":["Banda Ghat","Hira Ghat","Shikar Ghat","Sangat Sahib"],"explanation":"Banda Ghat stands by the Godavari where Madho Das met Guru Gobind Singh."},
    {"stem":"नांदेड़ में माधो दास के आश्रम की जगह कौन सा गुरुद्वारा है?","options":["बंदा घाट","हीरा घाट","शिकार घाट","संगत साहिब"],"explanation":"गोदावरी के किनारे बंदा घाट में माधो दास की भेंट गुरु गोबिंद सिंह जी से हुई थी।"},
    {"stem":"ਨਾਂਦੇੜ ਵਿੱਚ ਮਾਧੋ ਦਾਸ ਦੇ ਡੇਰੇ ਵਾਲੀ ਥਾਂ ਕਿਹੜਾ ਗੁਰਦੁਆਰਾ ਹੈ?","options":["ਬੰਦਾ ਘਾਟ","ਹੀਰਾ ਘਾਟ","ਸ਼ਿਕਾਰ ਘਾਟ","ਸੰਗਤ ਸਾਹਿਬ"],"explanation":"ਗੋਦਾਵਰੀ ਕੰਢੇ ਬੰਦਾ ਘਾਟ ਵਿਖੇ ਮਾਧੋ ਦਾਸ ਦੀ ਮੁਲਾਕਾਤ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨਾਲ ਹੋਈ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/sikh-martyrs/baj-singh/
  G("PGK-001-GAP-510","banda","Medium",2,
    {"stem":"Who was among the five Sikhs sent from the Deccan with Banda Singh Bahadur in 1708?","options":["Baghel Singh","Kapur Singh","Baj Singh","Charat Singh"],"explanation":"Baj Singh accompanied Banda Singh to Punjab and later fought at Chappar Chiri."},
    {"stem":"1708 में बंदा सिंह बहादुर के साथ दक्कन से भेजे गए पाँच सिखों में कौन शामिल थे?","options":["बघेल सिंह","कपूर सिंह","बाज सिंह","चढ़त सिंह"],"explanation":"बाज सिंह बंदा सिंह के साथ पंजाब आए और बाद में चप्पड़चिड़ी में लड़े।"},
    {"stem":"1708 ਵਿੱਚ ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਨਾਲ ਦੱਖਣ ਤੋਂ ਭੇਜੇ ਗਏ ਪੰਜ ਸਿੱਖਾਂ ਵਿੱਚ ਕੌਣ ਸ਼ਾਮਲ ਸਨ?","options":["ਬਘੇਲ ਸਿੰਘ","ਕਪੂਰ ਸਿੰਘ","ਬਾਜ ਸਿੰਘ","ਚੜ੍ਹਤ ਸਿੰਘ"],"explanation":"ਬਾਜ ਸਿੰਘ ਬੰਦਾ ਸਿੰਘ ਨਾਲ ਪੰਜਾਬ ਆਏ ਤੇ ਬਾਅਦ ਵਿੱਚ ਚੱਪੜਚਿੜੀ ਵਿਖੇ ਲੜੇ।"}),
  // https://www.thesikhencyclopedia.com/samana/
  G("PGK-001-GAP-511","banda","Medium",3,
    {"stem":"Which town attacked by Banda Singh in 1709 was the home of the executioners of Guru Tegh Bahadur and the younger Sahibzadas?","options":["Sirhind","Sadhaura","Kapuri","Samana"],"explanation":"The executioners came from Samana. The executions took place in Delhi and Sirhind respectively."},
    {"stem":"1709 में बंदा सिंह ने किस नगर पर हमला किया जहाँ से गुरु तेग बहादुर जी और छोटे साहिबज़ादों के जल्लाद आए थे?","options":["सरहिंद","सढ़ौरा","कपूरी","समाना"],"explanation":"जल्लाद समाना के थे। शहादतें क्रमशः दिल्ली और सरहिंद में हुईं।"},
    {"stem":"1709 ਵਿੱਚ ਬੰਦਾ ਸਿੰਘ ਨੇ ਕਿਹੜੇ ਸ਼ਹਿਰ ਉੱਤੇ ਹਮਲਾ ਕੀਤਾ ਜਿੱਥੋਂ ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਤੇ ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਦੇ ਜੱਲਾਦ ਆਏ ਸਨ?","options":["ਸਰਹਿੰਦ","ਸਢੌਰਾ","ਕਪੂਰੀ","ਸਮਾਣਾ"],"explanation":"ਜੱਲਾਦ ਸਮਾਣੇ ਦੇ ਸਨ। ਸ਼ਹੀਦੀਆਂ ਕ੍ਰਮਵਾਰ ਦਿੱਲੀ ਤੇ ਸਰਹਿੰਦ ਵਿੱਚ ਹੋਈਆਂ।"}),
  // https://www.thesikhencyclopedia.com/muslims-rulers-and-sufi-saints/sher-muhammad-khan-nawab/
  G("PGK-001-GAP-512","banda","Hard",0,
    {"stem":"Who led the Malerkotla contingent in Wazir Khan’s army at Chappar Chiri?","options":["Sher Muhammad Khan","Zakariya Khan","Abdus Samad Khan","Usman Khan"],"explanation":"Nawab Sher Muhammad Khan of Malerkotla was killed in this battle in 1710."},
    {"stem":"चप्पड़चिड़ी में वज़ीर ख़ान की सेना में मलेरकोटला की टुकड़ी का नेतृत्व किसने किया?","options":["शेर मुहम्मद ख़ान","ज़करिया ख़ान","अब्दुस समद ख़ान","उसमान ख़ान"],"explanation":"मलेरकोटला के नवाब शेर मुहम्मद ख़ान 1710 की इस लड़ाई में मारे गए।"},
    {"stem":"ਚੱਪੜਚਿੜੀ ਵਿੱਚ ਵਜ਼ੀਰ ਖ਼ਾਨ ਦੀ ਫ਼ੌਜ ਵਿੱਚ ਮਲੇਰਕੋਟਲੇ ਦੀ ਟੁਕੜੀ ਦੀ ਅਗਵਾਈ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਸ਼ੇਰ ਮੁਹੰਮਦ ਖ਼ਾਨ","ਜ਼ਕਰੀਆ ਖ਼ਾਨ","ਅਬਦੁਸ ਸਮਦ ਖ਼ਾਨ","ਉਸਮਾਨ ਖ਼ਾਨ"],"explanation":"ਮਲੇਰਕੋਟਲੇ ਦੇ ਨਵਾਬ ਸ਼ੇਰ ਮੁਹੰਮਦ ਖ਼ਾਨ 1710 ਦੀ ਇਸ ਲੜਾਈ ਵਿੱਚ ਮਾਰੇ ਗਏ।"}),
  // https://www.thesikhencyclopedia.com/sikh-martyrs/ali-singh/
  G("PGK-001-GAP-513","banda","Medium",2,
    {"stem":"Who became governor and deputy governor of Sirhind respectively after its capture by Banda Singh Bahadur?","options":["Baj Singh and Fateh Singh","Fateh Singh and Binod Singh","Baj Singh and Ali Singh","Ali Singh and Baj Singh"],"explanation":"Baj Singh took charge of Sirhind with Ali Singh as his deputy. Fateh Singh administered Samana."},
    {"stem":"बंदा सिंह बहादुर की सरहिंद विजय के बाद वहाँ के सूबेदार और नायब सूबेदार क्रमशः कौन बने?","options":["बाज सिंह और फ़तेह सिंह","फ़तेह सिंह और बिनोद सिंह","बाज सिंह और अली सिंह","अली सिंह और बाज सिंह"],"explanation":"सरहिंद का प्रबंध बाज सिंह को मिला और अली सिंह उनके नायब बने। फ़तेह सिंह ने समाना सँभाला।"},
    {"stem":"ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਦੀ ਸਰਹਿੰਦ ਜਿੱਤ ਮਗਰੋਂ ਉੱਥੇ ਸੂਬੇਦਾਰ ਤੇ ਨਾਇਬ ਸੂਬੇਦਾਰ ਕ੍ਰਮਵਾਰ ਕੌਣ ਬਣੇ?","options":["ਬਾਜ ਸਿੰਘ ਤੇ ਫ਼ਤਿਹ ਸਿੰਘ","ਫ਼ਤਿਹ ਸਿੰਘ ਤੇ ਬਿਨੋਦ ਸਿੰਘ","ਬਾਜ ਸਿੰਘ ਤੇ ਅਲੀ ਸਿੰਘ","ਅਲੀ ਸਿੰਘ ਤੇ ਬਾਜ ਸਿੰਘ"],"explanation":"ਸਰਹਿੰਦ ਦਾ ਪ੍ਰਬੰਧ ਬਾਜ ਸਿੰਘ ਨੂੰ ਮਿਲਿਆ ਤੇ ਅਲੀ ਸਿੰਘ ਉਨ੍ਹਾਂ ਦੇ ਨਾਇਬ ਬਣੇ। ਫ਼ਤਿਹ ਸਿੰਘ ਨੇ ਸਮਾਣਾ ਸੰਭਾਲਿਆ।"}),
  // https://www.thesikhencyclopedia.com/architecture/mukhlisgarh-fort/
  G("PGK-001-GAP-514","banda","Medium",3,
    {"stem":"After the victories at Sadhaura and Sirhind, Banda Singh controlled much of the tract between which two rivers?","options":["Ravi and Chenab","Beas and Ravi","Sutlej and Beas","Yamuna and Sutlej"],"explanation":"The victories of 1710 extended his power across much of the plain between the Yamuna and the Sutlej."},
    {"stem":"सढ़ौरा और सरहिंद की जीत के बाद किन दो नदियों के बीच के बड़े हिस्से पर बंदा सिंह का अधिकार हुआ?","options":["रावी और चिनाब","ब्यास और रावी","सतलुज और ब्यास","यमुना और सतलुज"],"explanation":"1710 की इन जीतों से यमुना और सतलुज के बीच के बड़े मैदानी क्षेत्र में उनका राज फैल गया।"},
    {"stem":"ਸਢੌਰੇ ਤੇ ਸਰਹਿੰਦ ਦੀ ਜਿੱਤ ਮਗਰੋਂ ਕਿਹੜੇ ਦੋ ਦਰਿਆਵਾਂ ਵਿਚਲੇ ਵੱਡੇ ਇਲਾਕੇ ਉੱਤੇ ਬੰਦਾ ਸਿੰਘ ਦਾ ਕਬਜ਼ਾ ਹੋਇਆ?","options":["ਰਾਵੀ ਤੇ ਝਨਾਂ","ਬਿਆਸ ਤੇ ਰਾਵੀ","ਸਤਲੁਜ ਤੇ ਬਿਆਸ","ਯਮੁਨਾ ਤੇ ਸਤਲੁਜ"],"explanation":"1710 ਦੀਆਂ ਇਨ੍ਹਾਂ ਜਿੱਤਾਂ ਨਾਲ ਯਮੁਨਾ ਤੇ ਸਤਲੁਜ ਵਿਚਲੇ ਵੱਡੇ ਮੈਦਾਨੀ ਇਲਾਕੇ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦਾ ਰਾਜ ਫੈਲ ਗਿਆ।"}),
  // https://www.thesikhencyclopedia.com/architecture/mukhlisgarh-fort/
  G("PGK-001-GAP-515","banda","Hard",1,
    {"stem":"During whose reign was the fort later called Lohgarh by Banda Singh originally built by Mukhlis Khan?","options":["Bahadur Shah I","Shah Jahan","Aurangzeb","Akbar"],"explanation":"Mukhlis Khan built the fort in the Shivalik foothills during Shah Jahan’s reign. Banda Singh later made it his headquarters."},
    {"stem":"मुखलिस ख़ान ने किसके शासन में वह किला बनवाया था जिसे बाद में बंदा सिंह ने लोहगढ़ नाम दिया?","options":["बहादुर शाह प्रथम","शाहजहाँ","औरंगज़ेब","अकबर"],"explanation":"मुखलिस ख़ान ने शाहजहाँ के समय शिवालिक की तलहटी में यह किला बनवाया। बाद में बंदा सिंह ने इसे अपना मुख्य केंद्र बनाया।"},
    {"stem":"ਮੁਖ਼ਲਿਸ ਖ਼ਾਨ ਨੇ ਕਿਸ ਦੇ ਰਾਜ ਵੇਲੇ ਉਹ ਕਿਲ੍ਹਾ ਬਣਵਾਇਆ ਸੀ ਜਿਸ ਦਾ ਨਾਂ ਬਾਅਦ ਵਿੱਚ ਬੰਦਾ ਸਿੰਘ ਨੇ ਲੋਹਗੜ੍ਹ ਰੱਖਿਆ?","options":["ਬਹਾਦਰ ਸ਼ਾਹ ਪਹਿਲਾ","ਸ਼ਾਹ ਜਹਾਨ","ਔਰੰਗਜ਼ੇਬ","ਅਕਬਰ"],"explanation":"ਮੁਖ਼ਲਿਸ ਖ਼ਾਨ ਨੇ ਸ਼ਾਹ ਜਹਾਨ ਵੇਲੇ ਸ਼ਿਵਾਲਿਕ ਦੇ ਪੈਰਾਂ ਵਿੱਚ ਇਹ ਕਿਲ੍ਹਾ ਬਣਵਾਇਆ। ਬਾਅਦ ਵਿੱਚ ਬੰਦਾ ਸਿੰਘ ਨੇ ਇਸ ਨੂੰ ਆਪਣਾ ਮੁੱਖ ਕੇਂਦਰ ਬਣਾਇਆ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/philosophy/degh-tegh-fateh/
  G("PGK-001-GAP-516","banda","Medium",1,
    {"stem":"In the inscription on Banda Singh’s seal, what did Degh and Tegh symbolise respectively?","options":["Trade and agriculture","Providing food and defending justice","Collecting revenue and minting coins","Defending justice and providing food"],"explanation":"Degh is the cauldron used to feed people. Tegh is the sword, a symbol of the defence of justice."},
    {"stem":"बंदा सिंह की मुहर पर देग और तेग क्रमशः किसके प्रतीक थे?","options":["व्यापार और खेती के","भोजन बाँटने और न्याय की रक्षा के","कर वसूलने और सिक्के ढालने के","न्याय की रक्षा और भोजन बाँटने के"],"explanation":"देग भोजन पकाने का बड़ा बर्तन है। तेग यानी तलवार न्याय की रक्षा की प्रतीक है।"},
    {"stem":"ਬੰਦਾ ਸਿੰਘ ਦੀ ਮੋਹਰ ਉੱਤੇ ਦੇਗ ਤੇ ਤੇਗ ਕ੍ਰਮਵਾਰ ਕਾਹਦੇ ਪ੍ਰਤੀਕ ਸਨ?","options":["ਵਪਾਰ ਤੇ ਖੇਤੀ ਦੇ","ਭੋਜਨ ਵੰਡਣ ਤੇ ਨਿਆਂ ਦੀ ਰਾਖੀ ਦੇ","ਕਰ ਵਸੂਲਣ ਤੇ ਸਿੱਕੇ ਢਾਲਣ ਦੇ","ਨਿਆਂ ਦੀ ਰਾਖੀ ਤੇ ਭੋਜਨ ਵੰਡਣ ਦੇ"],"explanation":"ਦੇਗ ਭੋਜਨ ਪਕਾਉਣ ਵਾਲਾ ਵੱਡਾ ਭਾਂਡਾ ਹੈ। ਤੇਗ ਭਾਵ ਤਲਵਾਰ ਨਿਆਂ ਦੀ ਰਾਖੀ ਦਾ ਪ੍ਰਤੀਕ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/gulab-singh-bakhshi/
  G("PGK-001-GAP-517","banda","Medium",0,
    {"stem":"Whom did Mughal troops mistake for Banda Singh when they entered Lohgarh in 1710?","options":["Gulab Singh Bakhshi","Binod Singh","Fateh Singh","Baj Singh"],"explanation":"They captured Gulab Singh Bakhshi while Banda Singh escaped towards the hills."},
    {"stem":"1710 में लोहगढ़ में दाखिल हुई मुग़ल सेना ने किसे बंदा सिंह समझकर पकड़ लिया?","options":["गुलाब सिंह बख़्शी","बिनोद सिंह","फ़तेह सिंह","बाज सिंह"],"explanation":"मुग़ल सेना ने गुलाब सिंह बख़्शी को पकड़ लिया जबकि बंदा सिंह पहाड़ियों की ओर निकल गए।"},
    {"stem":"1710 ਵਿੱਚ ਲੋਹਗੜ੍ਹ ਅੰਦਰ ਦਾਖ਼ਲ ਹੋਈ ਮੁਗ਼ਲ ਫ਼ੌਜ ਨੇ ਕਿਸ ਨੂੰ ਬੰਦਾ ਸਿੰਘ ਸਮਝ ਕੇ ਫੜ ਲਿਆ?","options":["ਗੁਲਾਬ ਸਿੰਘ ਬਖ਼ਸ਼ੀ","ਬਿਨੋਦ ਸਿੰਘ","ਫ਼ਤਿਹ ਸਿੰਘ","ਬਾਜ ਸਿੰਘ"],"explanation":"ਮੁਗ਼ਲ ਫ਼ੌਜ ਨੇ ਗੁਲਾਬ ਸਿੰਘ ਬਖ਼ਸ਼ੀ ਨੂੰ ਫੜ ਲਿਆ ਜਦਕਿ ਬੰਦਾ ਸਿੰਘ ਪਹਾੜਾਂ ਵੱਲ ਨਿਕਲ ਗਏ।"}),
  // https://www.thesikhencyclopedia.com/sikh-struggle-against-mughal-empire-1708-1799/fatuhat-namah-i-samadi/
  G("PGK-001-GAP-518","banda","Hard",3,
    {"stem":"Which pair of towns did Banda Singh capture in the Punjab plains before his last stand at Gurdas Nangal, according to Fatuhat Nama-i-Samadi?","options":["Sirhind and Sadhaura","Lahore and Kasur","Samana and Kapuri","Pathankot and Gurdaspur"],"explanation":"The account describes his return to the plains and capture of Pathankot and Gurdaspur before the siege."},
    {"stem":"फ़ुतूहातनामा-ए-समदी के अनुसार गुरदास नंगल के अंतिम मोर्चे से पहले बंदा सिंह ने मैदानों में लौटकर किन दो नगरों पर अधिकार किया?","options":["सरहिंद और सढ़ौरा","लाहौर और कसूर","समाना और कपूरी","पठानकोट और गुरदासपुर"],"explanation":"इस विवरण के अनुसार घेराबंदी से पहले बंदा सिंह ने मैदानों में लौटकर पठानकोट और गुरदासपुर जीत लिए थे।"},
    {"stem":"ਫ਼ਤੂਹਾਤਨਾਮਾ-ਏ-ਸਮਦੀ ਅਨੁਸਾਰ ਗੁਰਦਾਸ ਨੰਗਲ ਦੇ ਆਖ਼ਰੀ ਮੋਰਚੇ ਤੋਂ ਪਹਿਲਾਂ ਬੰਦਾ ਸਿੰਘ ਨੇ ਮੈਦਾਨਾਂ ਵਿੱਚ ਪਰਤ ਕੇ ਕਿਹੜੇ ਦੋ ਸ਼ਹਿਰ ਜਿੱਤੇ?","options":["ਸਰਹਿੰਦ ਤੇ ਸਢੌਰਾ","ਲਾਹੌਰ ਤੇ ਕਸੂਰ","ਸਮਾਣਾ ਤੇ ਕਪੂਰੀ","ਪਠਾਨਕੋਟ ਤੇ ਗੁਰਦਾਸਪੁਰ"],"explanation":"ਇਸ ਵੇਰਵੇ ਅਨੁਸਾਰ ਘੇਰਾਬੰਦੀ ਤੋਂ ਪਹਿਲਾਂ ਬੰਦਾ ਸਿੰਘ ਨੇ ਮੈਦਾਨਾਂ ਵਿੱਚ ਪਰਤ ਕੇ ਪਠਾਨਕੋਟ ਤੇ ਗੁਰਦਾਸਪੁਰ ਜਿੱਤੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/sikh-struggle-against-mughal-empire-1708-1799/fatuhat-namah-i-samadi/
  G("PGK-001-GAP-519","banda","Medium",1,
    {"stem":"How long did the Mughal siege of Gurdas Nangal last in 1715?","options":["About twelve months","About eight months","About five months","About three months"],"explanation":"The siege began in April and ended in early December, after the supply routes had been cut."},
    {"stem":"1715 में गुरदास नंगल की मुग़ल घेराबंदी कितने समय तक चली?","options":["लगभग बारह महीने","लगभग आठ महीने","लगभग पाँच महीने","लगभग तीन महीने"],"explanation":"घेरा अप्रैल से दिसंबर के शुरू तक रहा। रसद पहुँचने के रास्ते बंद कर दिए गए थे।"},
    {"stem":"1715 ਵਿੱਚ ਗੁਰਦਾਸ ਨੰਗਲ ਦੀ ਮੁਗ਼ਲ ਘੇਰਾਬੰਦੀ ਕਿੰਨਾ ਸਮਾਂ ਚੱਲੀ?","options":["ਲਗਭਗ ਬਾਰਾਂ ਮਹੀਨੇ","ਲਗਭਗ ਅੱਠ ਮਹੀਨੇ","ਲਗਭਗ ਪੰਜ ਮਹੀਨੇ","ਲਗਭਗ ਤਿੰਨ ਮਹੀਨੇ"],"explanation":"ਘੇਰਾ ਅਪਰੈਲ ਤੋਂ ਦਸੰਬਰ ਦੇ ਸ਼ੁਰੂ ਤੱਕ ਰਿਹਾ। ਰਸਦ ਪਹੁੰਚਣ ਦੇ ਰਾਹ ਬੰਦ ਕਰ ਦਿੱਤੇ ਗਏ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/sikh-struggle-against-mughal-empire-1708-1799/fatuhat-namah-i-samadi/
  G("PGK-001-GAP-520","banda","Hard",0,
    {"stem":"Which fortified place was Banda Singh unable to reach before taking shelter at Gurdas Nangal?","options":["Gurdaspur","Samana","Sirhind","Rahon"],"explanation":"He had stocked the fort at Gurdaspur but had to defend a walled compound at nearby Gurdas Nangal."},
    {"stem":"गुरदास नंगल में शरण लेने से पहले बंदा सिंह किस किले तक नहीं पहुँच पाए?","options":["गुरदासपुर","समाना","सरहिंद","राहों"],"explanation":"उन्होंने गुरदासपुर के किले में रसद जमा की थी लेकिन पास के गुरदास नंगल की हवेली में मोर्चा लेना पड़ा।"},
    {"stem":"ਗੁਰਦਾਸ ਨੰਗਲ ਵਿੱਚ ਪਨਾਹ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਬੰਦਾ ਸਿੰਘ ਕਿਹੜੇ ਕਿਲ੍ਹੇ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚ ਸਕੇ?","options":["ਗੁਰਦਾਸਪੁਰ","ਸਮਾਣਾ","ਸਰਹਿੰਦ","ਰਾਹੋਂ"],"explanation":"ਉਨ੍ਹਾਂ ਨੇ ਗੁਰਦਾਸਪੁਰ ਦੇ ਕਿਲ੍ਹੇ ਵਿੱਚ ਰਸਦ ਇਕੱਠੀ ਕੀਤੀ ਸੀ ਪਰ ਨੇੜੇ ਹੀ ਗੁਰਦਾਸ ਨੰਗਲ ਦੀ ਹਵੇਲੀ ਵਿੱਚ ਮੋਰਚਾ ਲਾਉਣਾ ਪਿਆ।"}),
  // https://indianexpress.com/article/cities/delhi/mehrauli-home-to-the-qutub-complex-and-the-capitals-layered-past-7857833/
  G("PGK-001-GAP-521","banda","Easy",3,
    {"stem":"In which part of Delhi is Gurdwara Shahidi Asthan Baba Banda Singh Bahadur located?","options":["Majnu ka Tila","Chandni Chowk","Raisina","Mehrauli"],"explanation":"The gurdwara in Mehrauli commemorates Banda Singh’s martyrdom in 1716."},
    {"stem":"दिल्ली के किस इलाके में गुरुद्वारा शहीदी अस्थान बाबा बंदा सिंह बहादुर है?","options":["मजनूँ का टीला","चाँदनी चौक","रायसीना","महरौली"],"explanation":"महरौली का यह गुरुद्वारा 1716 में बंदा सिंह की शहादत की याद में बना है।"},
    {"stem":"ਦਿੱਲੀ ਦੇ ਕਿਹੜੇ ਇਲਾਕੇ ਵਿੱਚ ਗੁਰਦੁਆਰਾ ਸ਼ਹੀਦੀ ਅਸਥਾਨ ਬਾਬਾ ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ ਹੈ?","options":["ਮਜਨੂੰ ਦਾ ਟਿੱਲਾ","ਚਾਂਦਨੀ ਚੌਕ","ਰਾਇਸੀਨਾ","ਮਹਿਰੌਲੀ"],"explanation":"ਮਹਿਰੌਲੀ ਦਾ ਇਹ ਗੁਰਦੁਆਰਾ 1716 ਵਿੱਚ ਬੰਦਾ ਸਿੰਘ ਦੀ ਸ਼ਹੀਦੀ ਦੀ ਯਾਦ ਵਿੱਚ ਬਣਿਆ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/bandai/
  G("PGK-001-GAP-522","banda","Medium",3,
    {"stem":"Which group opposed the Bandai Sikhs in the dispute that followed Banda Singh’s death?","options":["Taruna Dal","Budha Dal","Nishanwalia Misl","Tat Khalsa"],"explanation":"The dispute concerned religious authority. Budha Dal and Taruna Dal were later military divisions."},
    {"stem":"बंदा सिंह की मृत्यु के बाद हुए विवाद में बंदई सिखों का विरोध किसने किया?","options":["तरुणा दल","बुड्ढा दल","निशानवालिया मिसल","तत खालसा"],"explanation":"विवाद धार्मिक नेतृत्व को लेकर था। बुड्ढा दल और तरुणा दल बाद के सैनिक संगठन थे।"},
    {"stem":"ਬੰਦਾ ਸਿੰਘ ਦੀ ਮੌਤ ਮਗਰੋਂ ਹੋਏ ਵਿਵਾਦ ਵਿੱਚ ਬੰਦਈ ਸਿੱਖਾਂ ਦਾ ਵਿਰੋਧ ਕਿਸ ਨੇ ਕੀਤਾ?","options":["ਤਰੁਣਾ ਦਲ","ਬੁੱਢਾ ਦਲ","ਨਿਸ਼ਾਨਵਾਲੀਆ ਮਿਸਲ","ਤੱਤ ਖ਼ਾਲਸਾ"],"explanation":"ਵਿਵਾਦ ਧਾਰਮਿਕ ਅਗਵਾਈ ਬਾਰੇ ਸੀ। ਬੁੱਢਾ ਦਲ ਤੇ ਤਰੁਣਾ ਦਲ ਬਾਅਦ ਦੇ ਫ਼ੌਜੀ ਜਥੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/gurmat/
  G("PGK-001-GAP-523","sikhHistory","Medium",3,
    {"stem":"What honour did the Sikhs choose Kapur Singh to receive in 1733 from the Mughal governor of Lahore?","options":["The title of Maharaja","Governorship of Sirhind","Command of Lahore Fort","The title of Nawab and a jagir"],"explanation":"The offer included a land grant. The Sikhs chose Kapur Singh to accept it on their behalf."},
    {"stem":"1733 में सिखों ने लाहौर के मुग़ल सूबेदार से कौन सा सम्मान लेने के लिए कपूर सिंह को चुना?","options":["महाराजा की उपाधि","सरहिंद की सूबेदारी","लाहौर किले की कमान","नवाब की उपाधि और जागीर"],"explanation":"नवाब की उपाधि के साथ जागीर भी दी गई। सिखों ने अपनी ओर से इसे स्वीकार करने के लिए कपूर सिंह को चुना।"},
    {"stem":"1733 ਵਿੱਚ ਸਿੱਖਾਂ ਨੇ ਲਾਹੌਰ ਦੇ ਮੁਗ਼ਲ ਸੂਬੇਦਾਰ ਤੋਂ ਕਿਹੜਾ ਸਨਮਾਨ ਲੈਣ ਲਈ ਕਪੂਰ ਸਿੰਘ ਨੂੰ ਚੁਣਿਆ?","options":["ਮਹਾਰਾਜੇ ਦਾ ਖ਼ਿਤਾਬ","ਸਰਹਿੰਦ ਦੀ ਸੂਬੇਦਾਰੀ","ਲਾਹੌਰ ਦੇ ਕਿਲ੍ਹੇ ਦੀ ਕਮਾਨ","ਨਵਾਬ ਦਾ ਖ਼ਿਤਾਬ ਤੇ ਜਾਗੀਰ"],"explanation":"ਨਵਾਬ ਦੇ ਖ਼ਿਤਾਬ ਨਾਲ ਜਾਗੀਰ ਵੀ ਦਿੱਤੀ ਗਈ। ਸਿੱਖਾਂ ਨੇ ਆਪਣੇ ਵੱਲੋਂ ਇਹ ਪੇਸ਼ਕਸ਼ ਕਬੂਲ ਕਰਨ ਲਈ ਕਪੂਰ ਸਿੰਘ ਨੂੰ ਚੁਣਿਆ।"}),
  // https://www.thesikhencyclopedia.com/sikh-struggle-against-mughal-empire-1708-1799/chhota-ghallughara/
  G("PGK-001-GAP-524","sikhHistory","Medium",1,
    {"stem":"Whose death at Eminabad prompted Lakhpat Rai to launch the campaign that led to the Chhota Ghallughara?","options":["Yahya Khan","Jaspat Rai","Adina Beg","Zakariya Khan"],"explanation":"Jaspat Rai was Lakhpat Rai’s brother and the faujdar of Eminabad. His death preceded the campaign of 1746."},
    {"stem":"एमनाबाद में किसकी मृत्यु के बाद लखपत राय ने वह मुहिम शुरू की जिसका परिणाम छोटा घल्लूघारा था?","options":["याहिया ख़ान","जसपत राय","अदीना बेग","ज़करिया ख़ान"],"explanation":"जसपत राय लखपत राय का भाई और एमनाबाद का फ़ौजदार था। उसकी मृत्यु के बाद 1746 की मुहिम शुरू हुई।"},
    {"stem":"ਐਮਨਾਬਾਦ ਵਿੱਚ ਕਿਸ ਦੀ ਮੌਤ ਮਗਰੋਂ ਲਖਪਤ ਰਾਏ ਨੇ ਉਹ ਮੁਹਿੰਮ ਸ਼ੁਰੂ ਕੀਤੀ ਜਿਸ ਦਾ ਨਤੀਜਾ ਛੋਟਾ ਘੱਲੂਘਾਰਾ ਸੀ?","options":["ਯਾਹੀਆ ਖ਼ਾਨ","ਜਸਪਤ ਰਾਏ","ਅਦੀਨਾ ਬੇਗ","ਜ਼ਕਰੀਆ ਖ਼ਾਨ"],"explanation":"ਜਸਪਤ ਰਾਏ ਲਖਪਤ ਰਾਏ ਦਾ ਭਰਾ ਤੇ ਐਮਨਾਬਾਦ ਦਾ ਫ਼ੌਜਦਾਰ ਸੀ। ਉਸ ਦੀ ਮੌਤ ਮਗਰੋਂ 1746 ਦੀ ਮੁਹਿੰਮ ਸ਼ੁਰੂ ਹੋਈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/https/wwwthesikhencyclopediacom/philosophy/diwali/
  G("PGK-001-GAP-525","sikhHistory","Easy",0,
    {"stem":"On which two occasions did the Sarbat Khalsa traditionally meet at Amritsar in the eighteenth century?","options":["Vaisakhi and Diwali","Diwali and Lohri","Basant and Vaisakhi","Maghi and Holi"],"explanation":"These two annual gatherings brought scattered Sikh groups together to decide common issues."},
    {"stem":"अठारहवीं सदी में सरबत खालसा का अमृतसर में किन दो अवसरों पर परंपरागत रूप से आयोजन होता था?","options":["बैसाखी और दीवाली","दीवाली और लोहड़ी","बसंत और बैसाखी","माघी और होली"],"explanation":"इन दोनों अवसरों पर अलग-अलग इलाकों के सिख मिलकर साझा मामलों पर फ़ैसले लेते थे।"},
    {"stem":"ਅਠਾਰ੍ਹਵੀਂ ਸਦੀ ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਵਿਖੇ ਸਰਬੱਤ ਖ਼ਾਲਸਾ ਰਵਾਇਤੀ ਤੌਰ ’ਤੇ ਕਿਹੜੇ ਦੋ ਮੌਕਿਆਂ ਉੱਤੇ ਜੁੜਦਾ ਸੀ?","options":["ਵਿਸਾਖੀ ਤੇ ਦੀਵਾਲੀ","ਦੀਵਾਲੀ ਤੇ ਲੋਹੜੀ","ਬਸੰਤ ਤੇ ਵਿਸਾਖੀ","ਮਾਘੀ ਤੇ ਹੋਲੀ"],"explanation":"ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਮੌਕਿਆਂ ਉੱਤੇ ਵੱਖ-ਵੱਖ ਇਲਾਕਿਆਂ ਦੇ ਸਿੱਖ ਇਕੱਠੇ ਹੋ ਕੇ ਸਾਂਝੇ ਮਸਲਿਆਂ ਬਾਰੇ ਫ਼ੈਸਲੇ ਲੈਂਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/dip-singh-shahid/
  G("PGK-001-GAP-526","sikhHistory","Medium",1,
    {"stem":"Which Takht stands beside the tower known as Burj Baba Deep Singh Shaheed?","options":["Keshgarh Sahib","Damdama Sahib","Akal Takht","Hazur Sahib"],"explanation":"The tower at Talwandi Sabo preserves the memory of Baba Deep Singh’s residence there."},
    {"stem":"बुर्ज बाबा दीप सिंह शहीद किस तख़्त के पास है?","options":["केसगढ़ साहिब","दमदमा साहिब","अकाल तख़्त","हज़ूर साहिब"],"explanation":"तलवंडी साबो का यह बुर्ज बाबा दीप सिंह जी के वहाँ रहने की याद दिलाता है।"},
    {"stem":"ਬੁਰਜ ਬਾਬਾ ਦੀਪ ਸਿੰਘ ਸ਼ਹੀਦ ਕਿਹੜੇ ਤਖ਼ਤ ਦੇ ਕੋਲ ਹੈ?","options":["ਕੇਸਗੜ੍ਹ ਸਾਹਿਬ","ਦਮਦਮਾ ਸਾਹਿਬ","ਅਕਾਲ ਤਖ਼ਤ","ਹਜ਼ੂਰ ਸਾਹਿਬ"],"explanation":"ਤਲਵੰਡੀ ਸਾਬੋ ਦਾ ਇਹ ਬੁਰਜ ਬਾਬਾ ਦੀਪ ਸਿੰਘ ਜੀ ਦੀ ਰਿਹਾਇਸ਼ ਦੀ ਯਾਦ ਦਿਵਾਉਂਦਾ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/rahira/
  G("PGK-001-GAP-527","sikhHistory","Easy",1,
    {"stem":"Who led the Afghan forces that attacked the Sikhs at Kup and Rahira in 1762?","options":["Zaman Shah","Ahmad Shah Abdali","Nadir Shah","Shah Shuja"],"explanation":"The attack near Malerkotla is remembered as the Vadda Ghallughara. Abdali is also known as Ahmad Shah Durrani."},
    {"stem":"1762 में कुप्प और रहीड़ा में सिखों पर हमला करने वाली अफ़ग़ान सेना का नेतृत्व किसने किया?","options":["ज़मान शाह","अहमद शाह अब्दाली","नादिर शाह","शाह शुजा"],"explanation":"मलेरकोटला के पास हुआ यह हमला वड्डा घल्लूघारा कहलाता है। अब्दाली को अहमद शाह दुर्रानी भी कहते हैं।"},
    {"stem":"1762 ਵਿੱਚ ਕੁੱਪ ਤੇ ਰਹੀੜੇ ਵਿਖੇ ਸਿੱਖਾਂ ਉੱਤੇ ਹਮਲਾ ਕਰਨ ਵਾਲੀ ਅਫ਼ਗਾਨ ਫ਼ੌਜ ਦੀ ਅਗਵਾਈ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਜ਼ਮਾਨ ਸ਼ਾਹ","ਅਹਿਮਦ ਸ਼ਾਹ ਅਬਦਾਲੀ","ਨਾਦਰ ਸ਼ਾਹ","ਸ਼ਾਹ ਸ਼ੁਜਾ"],"explanation":"ਮਲੇਰਕੋਟਲੇ ਨੇੜੇ ਇਹ ਹਮਲਾ ਵੱਡੇ ਘੱਲੂਘਾਰੇ ਵਜੋਂ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ। ਅਬਦਾਲੀ ਨੂੰ ਅਹਿਮਦ ਸ਼ਾਹ ਦੁਰਾਨੀ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/muslims-rulers-and-sufi-saints/zain-khan/
  G("PGK-001-GAP-528","sikhHistory","Medium",3,
    {"stem":"Which Afghan governor defended Sirhind against the Sikhs in January 1764?","options":["Adina Beg","Mir Mannu","Wazir Khan","Zain Khan"],"explanation":"Zain Khan fought near Pir Jain in 1764. Wazir Khan had faced Banda Singh in 1710."},
    {"stem":"जनवरी 1764 में किस अफ़ग़ान सूबेदार ने सरहिंद की रक्षा के लिए सिखों का सामना किया?","options":["अदीना बेग","मीर मन्नू","वज़ीर ख़ान","ज़ैन ख़ान"],"explanation":"1764 में ज़ैन ख़ान पीर जैन के पास लड़ा था। वज़ीर ख़ान का सामना 1710 में बंदा सिंह से हुआ था।"},
    {"stem":"ਜਨਵਰੀ 1764 ਵਿੱਚ ਕਿਹੜੇ ਅਫ਼ਗਾਨ ਸੂਬੇਦਾਰ ਨੇ ਸਰਹਿੰਦ ਦੀ ਰਾਖੀ ਲਈ ਸਿੱਖਾਂ ਦਾ ਮੁਕਾਬਲਾ ਕੀਤਾ?","options":["ਅਦੀਨਾ ਬੇਗ","ਮੀਰ ਮੰਨੂ","ਵਜ਼ੀਰ ਖ਼ਾਨ","ਜ਼ੈਨ ਖ਼ਾਨ"],"explanation":"1764 ਵਿੱਚ ਜ਼ੈਨ ਖ਼ਾਨ ਪੀਰ ਜੈਨ ਨੇੜੇ ਲੜਿਆ ਸੀ। ਵਜ਼ੀਰ ਖ਼ਾਨ ਦਾ ਮੁਕਾਬਲਾ 1710 ਵਿੱਚ ਬੰਦਾ ਸਿੰਘ ਨਾਲ ਹੋਇਆ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/arts-and-artists/sikh-coins-or-numismatics/
  G("PGK-001-GAP-529","sikhHistory","Hard",3,
    {"stem":"What name was given to the coin struck by the Sikhs after their conquest of Sirhind in 1764?","options":["Nanakshahi","Alamgiri","Sicca rupee","Gobindshahi"],"explanation":"The coin was called Gobindshahi after Guru Gobind Singh. Its inscription drew on the wording of Banda Singh’s seal."},
    {"stem":"1764 में सरहिंद जीतने के बाद सिखों ने जो सिक्का चलाया, वह किस नाम से जाना गया?","options":["नानकशाही","आलमगीरी","सिक्का रुपया","गोबिंदशाही"],"explanation":"इसका नाम गुरु गोबिंद सिंह जी के नाम पर गोबिंदशाही पड़ा। इस पर बंदा सिंह की मुहर की इबारत अंकित थी।"},
    {"stem":"1764 ਵਿੱਚ ਸਰਹਿੰਦ ਜਿੱਤਣ ਮਗਰੋਂ ਸਿੱਖਾਂ ਨੇ ਜੋ ਸਿੱਕਾ ਚਲਾਇਆ ਉਹ ਕਿਸ ਨਾਂ ਨਾਲ ਜਾਣਿਆ ਗਿਆ?","options":["ਨਾਨਕਸ਼ਾਹੀ","ਆਲਮਗੀਰੀ","ਸਿੱਕਾ ਰੁਪਿਆ","ਗੋਬਿੰਦਸ਼ਾਹੀ"],"explanation":"ਇਸ ਦਾ ਨਾਂ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਨਾਂ ਉੱਤੇ ਗੋਬਿੰਦਸ਼ਾਹੀ ਪਿਆ। ਇਸ ਉੱਤੇ ਬੰਦਾ ਸਿੰਘ ਦੀ ਮੋਹਰ ਵਾਲੀ ਲਿਖਤ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/architecture/qila-gujjar-singh/
  G("PGK-001-GAP-530","sikhHistory","Medium",2,
    {"stem":"In which city did the area allotted to the Bhangi chief Gujjar Singh in 1765 become known as Qila Gujjar Singh?","options":["Gujranwala","Sialkot","Lahore","Amritsar"],"explanation":"Gujjar Singh received a share of Lahore when the Sikh chiefs divided the city in 1765."},
    {"stem":"1765 में भंगी सरदार गुज्जर सिंह को मिले किस शहर के हिस्से का नाम किला गुज्जर सिंह पड़ा?","options":["गुजरांवाला","सियालकोट","लाहौर","अमृतसर"],"explanation":"1765 में सिख सरदारों ने लाहौर का बँटवारा किया तो शहर का एक हिस्सा गुज्जर सिंह को मिला।"},
    {"stem":"1765 ਵਿੱਚ ਭੰਗੀ ਸਰਦਾਰ ਗੁੱਜਰ ਸਿੰਘ ਨੂੰ ਮਿਲੇ ਕਿਹੜੇ ਸ਼ਹਿਰ ਦੇ ਹਿੱਸੇ ਦਾ ਨਾਂ ਕਿਲ੍ਹਾ ਗੁੱਜਰ ਸਿੰਘ ਪਿਆ?","options":["ਗੁਜਰਾਂਵਾਲਾ","ਸਿਆਲਕੋਟ","ਲਾਹੌਰ","ਅੰਮ੍ਰਿਤਸਰ"],"explanation":"1765 ਵਿੱਚ ਸਿੱਖ ਸਰਦਾਰਾਂ ਨੇ ਲਾਹੌਰ ਦੀ ਵੰਡ ਕੀਤੀ ਤਾਂ ਸ਼ਹਿਰ ਦਾ ਇੱਕ ਹਿੱਸਾ ਗੁੱਜਰ ਸਿੰਘ ਨੂੰ ਮਿਲਿਆ।"}),
  // https://www.thesikhencyclopedia.com/architecture/qila-gujjar-singh/
  G("PGK-001-GAP-531","sikhHistory","Hard",0,
    {"stem":"Which event occurred after the Vadda Ghallughara but before the Sikh chiefs divided Lahore in 1765?","options":["Defeat of Zain Khan at Sirhind","Formation of the Dal Khalsa","Entry of the Sikhs into the Red Fort","Grant of the title of Nawab to Kapur Singh"],"explanation":"The Vadda Ghallughara took place in 1762. The Sikhs defeated Zain Khan in 1764 and divided Lahore the next year."},
    {"stem":"वड्डे घल्लूघारे के बाद और 1765 में सिख सरदारों के बीच लाहौर के बँटवारे से पहले कौन सी घटना हुई?","options":["सरहिंद में ज़ैन ख़ान की हार","दल खालसा का गठन","लाल किले में सिखों का प्रवेश","कपूर सिंह को नवाब की उपाधि मिलना"],"explanation":"वड्डा घल्लूघारा 1762 में हुआ। सिखों ने 1764 में ज़ैन ख़ान को हराया और अगले वर्ष लाहौर का बँटवारा हुआ।"},
    {"stem":"ਵੱਡੇ ਘੱਲੂਘਾਰੇ ਮਗਰੋਂ ਤੇ 1765 ਵਿੱਚ ਸਿੱਖ ਸਰਦਾਰਾਂ ਵਿਚਕਾਰ ਲਾਹੌਰ ਦੀ ਵੰਡ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜੀ ਘਟਨਾ ਵਾਪਰੀ?","options":["ਸਰਹਿੰਦ ਵਿੱਚ ਜ਼ੈਨ ਖ਼ਾਨ ਦੀ ਹਾਰ","ਦਲ ਖ਼ਾਲਸੇ ਦੀ ਸਥਾਪਨਾ","ਲਾਲ ਕਿਲ੍ਹੇ ਵਿੱਚ ਸਿੱਖਾਂ ਦਾ ਪ੍ਰਵੇਸ਼","ਕਪੂਰ ਸਿੰਘ ਨੂੰ ਨਵਾਬ ਦਾ ਖ਼ਿਤਾਬ ਮਿਲਣਾ"],"explanation":"ਵੱਡਾ ਘੱਲੂਘਾਰਾ 1762 ਵਿੱਚ ਹੋਇਆ। ਸਿੱਖਾਂ ਨੇ 1764 ਵਿੱਚ ਜ਼ੈਨ ਖ਼ਾਨ ਨੂੰ ਹਰਾਇਆ ਤੇ ਅਗਲੇ ਸਾਲ ਲਾਹੌਰ ਦੀ ਵੰਡ ਹੋਈ।"}),
  // https://www.thesikhencyclopedia.com/martial-heritage/bhangian-dl-top/
  G("PGK-001-GAP-532","sikhHistory","Easy",0,
    {"stem":"Which cannon became famous as Bhangian di Top?","options":["Zamzama","Jaivana","Malik-i-Maidan","Dalmadal"],"explanation":"Zamzama was cast in Lahore. Its later ownership by the Bhangi Misl gave it the Punjabi name."},
    {"stem":"कौन सी तोप ‘भंगियों की तोप’ के नाम से प्रसिद्ध हुई?","options":["ज़मज़मा","जयवाण","मलिक-ए-मैदान","दलमदल"],"explanation":"ज़मज़मा लाहौर में ढाली गई थी। बाद में यह भंगी मिसल के पास आई, इसलिए इसका यह नाम पड़ा।"},
    {"stem":"ਕਿਹੜੀ ਤੋਪ ‘ਭੰਗੀਆਂ ਦੀ ਤੋਪ’ ਵਜੋਂ ਮਸ਼ਹੂਰ ਹੋਈ?","options":["ਜ਼ਮਜ਼ਮਾ","ਜੈਵਾਣ","ਮਲਿਕ-ਏ-ਮੈਦਾਨ","ਦਲਮਦਲ"],"explanation":"ਜ਼ਮਜ਼ਮਾ ਲਾਹੌਰ ਵਿੱਚ ਢਾਲੀ ਗਈ ਸੀ। ਬਾਅਦ ਵਿੱਚ ਇਹ ਭੰਗੀ ਮਿਸਲ ਕੋਲ ਆ ਗਈ ਜਿਸ ਕਰਕੇ ਇਸ ਦਾ ਇਹ ਨਾਂ ਪਿਆ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sikh-confederacies-1708-1769/nakai-misl/
  G("PGK-001-GAP-533","sikhHistory","Medium",1,
    {"stem":"Which Misl took its name from the Nakka region around Baherwal and Kasur?","options":["Kanhaiya","Nakai","Singhpuria","Ahluwalia"],"explanation":"Hira Singh established his power around Baherwal. The territory gave the Nakai Misl its name."},
    {"stem":"बहेड़वाल और कसूर के आसपास के नक्का क्षेत्र के नाम पर किस मिसल का नाम पड़ा?","options":["कन्हैया","नकई","सिंहपुरिया","अहलूवालिया"],"explanation":"हीरा सिंह ने बहेड़वाल के आसपास अपना अधिकार स्थापित किया। इसी क्षेत्र से नकई मिसल को नाम मिला।"},
    {"stem":"ਬਹਿੜਵਾਲ ਤੇ ਕਸੂਰ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਨੱਕੇ ਦੇ ਇਲਾਕੇ ਤੋਂ ਕਿਹੜੀ ਮਿਸਲ ਦਾ ਨਾਂ ਪਿਆ?","options":["ਕਨ੍ਹੱਈਆ","ਨਕਈ","ਸਿੰਘਪੁਰੀਆ","ਆਹਲੂਵਾਲੀਆ"],"explanation":"ਹੀਰਾ ਸਿੰਘ ਨੇ ਬਹਿੜਵਾਲ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਆਪਣਾ ਰਾਜ ਕਾਇਮ ਕੀਤਾ। ਇਸ ਇਲਾਕੇ ਤੋਂ ਨਕਈ ਮਿਸਲ ਦਾ ਨਾਂ ਪਿਆ।"}),
  // https://www.thesikhencyclopedia.com/dasaundha-singh/
  G("PGK-001-GAP-534","sikhHistory","Easy",2,
    {"stem":"Which Misl took its name from the duty of carrying the Sikh battle standard?","options":["Dallewalia","Karorsinghia","Nishanwalia","Ramgarhia"],"explanation":"The word nishan means a flag. The bearers of the standard came to be known as Nishanwale."},
    {"stem":"युद्ध में सिखों का ध्वज उठाने की ज़िम्मेदारी के कारण किस मिसल का नाम पड़ा?","options":["डल्लेवालिया","करोड़सिंघिया","निशानवालिया","रामगढ़िया"],"explanation":"निशान का अर्थ ध्वज है। इसे लेकर चलने वाले निशानवाले कहलाए।"},
    {"stem":"ਜੰਗ ਵਿੱਚ ਸਿੱਖਾਂ ਦਾ ਝੰਡਾ ਚੁੱਕਣ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਕਾਰਨ ਕਿਹੜੀ ਮਿਸਲ ਦਾ ਨਾਂ ਪਿਆ?","options":["ਡੱਲੇਵਾਲੀਆ","ਕਰੋੜਸਿੰਘੀਆ","ਨਿਸ਼ਾਨਵਾਲੀਆ","ਰਾਮਗੜ੍ਹੀਆ"],"explanation":"ਨਿਸ਼ਾਨ ਦਾ ਅਰਥ ਝੰਡਾ ਹੈ। ਇਸ ਨੂੰ ਚੁੱਕ ਕੇ ਚੱਲਣ ਵਾਲੇ ਨਿਸ਼ਾਨਵਾਲੇ ਅਖਵਾਏ।"}),
  // https://www.thesikhencyclopedia.com/dasaundha-singh/
  G("PGK-001-GAP-535","sikhHistory","Hard",3,
    {"stem":"Where did Dasaundha Singh establish the headquarters of the Nishanwalia Misl?","options":["Amloh","Doraha","Zira","Ambala"],"explanation":"Dasaundha Singh controlled several towns south of the Sutlej and chose Ambala as his centre."},
    {"stem":"दसौंधा सिंह ने निशानवालिया मिसल का मुख्यालय कहाँ बनाया?","options":["अमलोह","दोराहा","ज़ीरा","अंबाला"],"explanation":"दसौंधा सिंह के अधिकार में सतलुज के दक्षिण में कई नगर थे। उन्होंने अंबाला को अपना केंद्र बनाया।"},
    {"stem":"ਦਸੌਂਧਾ ਸਿੰਘ ਨੇ ਨਿਸ਼ਾਨਵਾਲੀਆ ਮਿਸਲ ਦਾ ਮੁੱਖ ਕੇਂਦਰ ਕਿੱਥੇ ਬਣਾਇਆ?","options":["ਅਮਲੋਹ","ਦੋਰਾਹਾ","ਜ਼ੀਰਾ","ਅੰਬਾਲਾ"],"explanation":"ਦਸੌਂਧਾ ਸਿੰਘ ਦੇ ਕਬਜ਼ੇ ਵਿੱਚ ਸਤਲੁਜ ਦੇ ਦੱਖਣ ਵੱਲ ਕਈ ਸ਼ਹਿਰ ਸਨ। ਉਨ੍ਹਾਂ ਨੇ ਅੰਬਾਲੇ ਨੂੰ ਆਪਣਾ ਕੇਂਦਰ ਬਣਾਇਆ।"}),
  // https://www.thesikhencyclopedia.com/sikh-confederacies-1708-1769/ahluvalia-misl/
  G("PGK-001-GAP-536","sikhHistory","Easy",2,
    {"stem":"Which princely state grew out of the Ahluwalia Misl?","options":["Jind","Patiala","Kapurthala","Nabha"],"explanation":"The Ahluwalia chiefs ruled Kapurthala. The other three states belonged to the Phulkian family."},
    {"stem":"किस रियासत का विकास अहलूवालिया मिसल से हुआ?","options":["जींद","पटियाला","कपूरथला","नाभा"],"explanation":"कपूरथला पर अहलूवालिया सरदारों ने राज किया। बाकी तीन रियासतें फूलकियाँ घराने की थीं।"},
    {"stem":"ਕਿਹੜੀ ਰਿਆਸਤ ਆਹਲੂਵਾਲੀਆ ਮਿਸਲ ਤੋਂ ਹੋਂਦ ਵਿੱਚ ਆਈ?","options":["ਜੀਂਦ","ਪਟਿਆਲਾ","ਕਪੂਰਥਲਾ","ਨਾਭਾ"],"explanation":"ਕਪੂਰਥਲੇ ਉੱਤੇ ਆਹਲੂਵਾਲੀਆ ਸਰਦਾਰਾਂ ਨੇ ਰਾਜ ਕੀਤਾ। ਬਾਕੀ ਤਿੰਨ ਰਿਆਸਤਾਂ ਫੂਲਕੀਆ ਘਰਾਣੇ ਦੀਆਂ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/patiala-2/
  G("PGK-001-GAP-537","sikhHistory","Medium",2,
    {"stem":"The ruling families of Patiala, Nabha and Jind traced their common ancestry to whom?","options":["Baba Ala Singh","Charat Singh","Chaudhary Phul","Jai Singh Kanhaiya"],"explanation":"The three houses descended from Phul. Ala Singh founded the Patiala branch."},
    {"stem":"पटियाला, नाभा और जींद के शासक घरानों का साझा पूर्वज कौन था?","options":["बाबा आला सिंह","चढ़त सिंह","चौधरी फूल","जय सिंह कन्हैया"],"explanation":"तीनों घराने चौधरी फूल के वंशज थे। बाबा आला सिंह ने पटियाला रियासत की नींव रखी।"},
    {"stem":"ਪਟਿਆਲਾ, ਨਾਭਾ ਤੇ ਜੀਂਦ ਦੇ ਸ਼ਾਹੀ ਘਰਾਣਿਆਂ ਦਾ ਸਾਂਝਾ ਵਡੇਰਾ ਕੌਣ ਸੀ?","options":["ਬਾਬਾ ਆਲਾ ਸਿੰਘ","ਚੜ੍ਹਤ ਸਿੰਘ","ਚੌਧਰੀ ਫੂਲ","ਜੈ ਸਿੰਘ ਕਨ੍ਹੱਈਆ"],"explanation":"ਤਿੰਨੇ ਘਰਾਣੇ ਚੌਧਰੀ ਫੂਲ ਦੇ ਵੰਸ਼ ਵਿੱਚੋਂ ਸਨ। ਬਾਬਾ ਆਲਾ ਸਿੰਘ ਨੇ ਪਟਿਆਲਾ ਰਿਆਸਤ ਦੀ ਨੀਂਹ ਰੱਖੀ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/khushal-singh/
  G("PGK-001-GAP-538","sikhHistory","Hard",3,
    {"stem":"Which town became the capital of Khushal Singh of the Singhpuria Misl?","options":["Rahon","Kapurthala","Batala","Jalandhar"],"explanation":"Khushal Singh made Jalandhar his capital as the Singhpurias expanded their power in the Doaba."},
    {"stem":"सिंहपुरिया मिसल के खुशहाल सिंह ने किस नगर को अपनी राजधानी बनाया?","options":["राहों","कपूरथला","बटाला","जालंधर"],"explanation":"दोआबा में सिंहपुरिया मिसल का प्रभाव बढ़ने पर खुशहाल सिंह ने जालंधर को अपनी राजधानी बनाया।"},
    {"stem":"ਸਿੰਘਪੁਰੀਆ ਮਿਸਲ ਦੇ ਖ਼ੁਸ਼ਹਾਲ ਸਿੰਘ ਨੇ ਕਿਹੜੇ ਸ਼ਹਿਰ ਨੂੰ ਆਪਣੀ ਰਾਜਧਾਨੀ ਬਣਾਇਆ?","options":["ਰਾਹੋਂ","ਕਪੂਰਥਲਾ","ਬਟਾਲਾ","ਜਲੰਧਰ"],"explanation":"ਦੋਆਬੇ ਵਿੱਚ ਸਿੰਘਪੁਰੀਆ ਮਿਸਲ ਦਾ ਪ੍ਰਭਾਵ ਵਧਣ ਨਾਲ ਖ਼ੁਸ਼ਹਾਲ ਸਿੰਘ ਨੇ ਜਲੰਧਰ ਨੂੰ ਆਪਣੀ ਰਾਜਧਾਨੀ ਬਣਾਇਆ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/jassa-singh-ramgarhia/
  G("PGK-001-GAP-539","sikhHistory","Medium",2,
    {"stem":"Which former Kanhaiya stronghold did Jassa Singh Ramgarhia fortify with a thick wall after regaining his territory?","options":["Kapurthala","Amritsar","Batala","Jalandhar"],"explanation":"After defeating the Kanhaiyas with his allies, Jassa Singh established himself at Batala in the Bari Doab."},
    {"stem":"अपना इलाका वापस पाने के बाद जस्सा सिंह रामगढ़िया ने कन्हैया मिसल के किस पुराने गढ़ के चारों ओर मोटी दीवार बनवाई?","options":["कपूरथला","अमृतसर","बटाला","जालंधर"],"explanation":"सहयोगियों के साथ कन्हैया मिसल को हराकर जस्सा सिंह ने बारी दोआब के बटाला को अपना केंद्र बनाया।"},
    {"stem":"ਆਪਣਾ ਇਲਾਕਾ ਵਾਪਸ ਲੈਣ ਮਗਰੋਂ ਜੱਸਾ ਸਿੰਘ ਰਾਮਗੜ੍ਹੀਆ ਨੇ ਕਨ੍ਹੱਈਆ ਮਿਸਲ ਦੇ ਕਿਹੜੇ ਪੁਰਾਣੇ ਗੜ੍ਹ ਦੁਆਲੇ ਮੋਟੀ ਕੰਧ ਬਣਵਾਈ?","options":["ਕਪੂਰਥਲਾ","ਅੰਮ੍ਰਿਤਸਰ","ਬਟਾਲਾ","ਜਲੰਧਰ"],"explanation":"ਸਾਥੀਆਂ ਨਾਲ ਮਿਲ ਕੇ ਕਨ੍ਹੱਈਆ ਮਿਸਲ ਨੂੰ ਹਰਾਉਣ ਮਗਰੋਂ ਜੱਸਾ ਸਿੰਘ ਨੇ ਬਾਰੀ ਦੁਆਬ ਦੇ ਬਟਾਲੇ ਨੂੰ ਆਪਣਾ ਕੇਂਦਰ ਬਣਾਇਆ।"}),
  // https://www.thesikhencyclopedia.com/desan-mai/
  G("PGK-001-GAP-540","sikhHistory","Hard",3,
    {"stem":"Who rebuilt the fort at Gujranwala after its destruction by Ahmad Shah Durrani and named it Mahan Singh ki Garhi?","options":["Sahib Kaur","Sada Kaur","Datar Kaur","Mai Desan"],"explanation":"Mai Desan, widow of Charat Singh, strengthened the Sukerchakia base at Gujranwala."},
    {"stem":"अहमद शाह दुर्रानी के हमले में नष्ट हुए गुजरांवाला के किले को किसने दोबारा बनवाकर महान सिंह की गढ़ी नाम दिया?","options":["साहिब कौर","सदा कौर","दातार कौर","माई देसां"],"explanation":"चढ़त सिंह की पत्नी माई देसां ने गुजरांवाला में सुकरचकिया मिसल का गढ़ मज़बूत किया।"},
    {"stem":"ਅਹਿਮਦ ਸ਼ਾਹ ਦੁਰਾਨੀ ਦੇ ਹਮਲੇ ਵਿੱਚ ਢਹਿ ਗਿਆ ਗੁਜਰਾਂਵਾਲੇ ਦਾ ਕਿਲ੍ਹਾ ਕਿਸ ਨੇ ਮੁੜ ਬਣਵਾ ਕੇ ਉਸ ਦਾ ਨਾਂ ਮਹਾਂ ਸਿੰਘ ਦੀ ਗੜ੍ਹੀ ਰੱਖਿਆ?","options":["ਸਾਹਿਬ ਕੌਰ","ਸਦਾ ਕੌਰ","ਦਾਤਾਰ ਕੌਰ","ਮਾਈ ਦੇਸਾਂ"],"explanation":"ਚੜ੍ਹਤ ਸਿੰਘ ਦੀ ਪਤਨੀ ਮਾਈ ਦੇਸਾਂ ਨੇ ਗੁਜਰਾਂਵਾਲੇ ਵਿੱਚ ਸ਼ੁਕਰਚੱਕੀਆ ਮਿਸਲ ਦਾ ਗੜ੍ਹ ਮਜ਼ਬੂਤ ਕੀਤਾ।"}),
  // https://www.thesikhencyclopedia.com/mahan-singh-2/
  G("PGK-001-GAP-541","sikhHistory","Medium",0,
    {"stem":"What did Mahan Singh rename Rasulnagar after defeating the Chattha chief Pir Muhammad?","options":["Ramnagar","Ramgarh","Ramnagar Kalan","Raipur"],"explanation":"The Sukerchakia chief renamed the captured town Ramnagar. Ramgarh was the fort at Amritsar."},
    {"stem":"चट्ठा सरदार पीर मुहम्मद को हराकर महान सिंह ने रसूलनगर का क्या नाम रखा?","options":["रामनगर","रामगढ़","रामनगर कलाँ","रायपुर"],"explanation":"सुकरचकिया सरदार ने जीते हुए नगर का नाम रामनगर रखा। रामगढ़ अमृतसर का किला था।"},
    {"stem":"ਚੱਠਾ ਸਰਦਾਰ ਪੀਰ ਮੁਹੰਮਦ ਨੂੰ ਹਰਾ ਕੇ ਮਹਾਂ ਸਿੰਘ ਨੇ ਰਸੂਲਨਗਰ ਦਾ ਕੀ ਨਾਂ ਰੱਖਿਆ?","options":["ਰਾਮਨਗਰ","ਰਾਮਗੜ੍ਹ","ਰਾਮਨਗਰ ਕਲਾਂ","ਰਾਇਪੁਰ"],"explanation":"ਸ਼ੁਕਰਚੱਕੀਆ ਸਰਦਾਰ ਨੇ ਜਿੱਤੇ ਹੋਏ ਸ਼ਹਿਰ ਦਾ ਨਾਂ ਰਾਮਨਗਰ ਰੱਖਿਆ। ਰਾਮਗੜ੍ਹ ਅੰਮ੍ਰਿਤਸਰ ਦਾ ਕਿਲ੍ਹਾ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/tara-singh-ghaiba/
  G("PGK-001-GAP-542","sikhHistory","Hard",1,
    {"stem":"Which two towns did Tara Singh Gheba of the Dallewalia Misl capture after crossing the Sutlej in 1760?","options":["Gujranwala and Sialkot","Dharamkot and Fatehgarh","Batala and Kalanaur","Kasur and Chunian"],"explanation":"Tara Singh took Dharamkot and Fatehgarh on this expedition before returning to the Doaba."},
    {"stem":"1760 में सतलुज पार करके डल्लेवालिया मिसल के तारा सिंह ग़ेबा ने कौन से दो नगर जीते?","options":["गुजरांवाला और सियालकोट","धरमकोट और फ़तेहगढ़","बटाला और कलानौर","कसूर और चूनियाँ"],"explanation":"इस मुहिम में तारा सिंह धरमकोट और फ़तेहगढ़ जीतकर दोआबा लौटे।"},
    {"stem":"1760 ਵਿੱਚ ਸਤਲੁਜ ਪਾਰ ਕਰ ਕੇ ਡੱਲੇਵਾਲੀਆ ਮਿਸਲ ਦੇ ਤਾਰਾ ਸਿੰਘ ਘੇਬਾ ਨੇ ਕਿਹੜੇ ਦੋ ਸ਼ਹਿਰ ਜਿੱਤੇ?","options":["ਗੁਜਰਾਂਵਾਲਾ ਤੇ ਸਿਆਲਕੋਟ","ਧਰਮਕੋਟ ਤੇ ਫ਼ਤਿਹਗੜ੍ਹ","ਬਟਾਲਾ ਤੇ ਕਲਾਨੌਰ","ਕਸੂਰ ਤੇ ਚੂਨੀਆਂ"],"explanation":"ਇਸ ਮੁਹਿੰਮ ਵਿੱਚ ਤਾਰਾ ਸਿੰਘ ਧਰਮਕੋਟ ਤੇ ਫ਼ਤਿਹਗੜ੍ਹ ਜਿੱਤ ਕੇ ਦੋਆਬੇ ਵਿੱਚ ਪਰਤੇ।"}),
  // https://www.thesikhencyclopedia.com/india/delhi/
  G("PGK-001-GAP-543","sikhHistory","Easy",1,
    {"stem":"In which year did the combined Sikh forces enter the Red Fort in Delhi on 11 March?","options":["1772","1783","1799","1765"],"explanation":"The entry into the Red Fort in March 1783 led to negotiations with Shah Alam II."},
    {"stem":"सिखों की संयुक्त सेना ने किस वर्ष 11 मार्च को दिल्ली के लाल किले में प्रवेश किया?","options":["1772","1783","1799","1765"],"explanation":"मार्च 1783 में लाल किले में प्रवेश के बाद शाह आलम द्वितीय से बातचीत हुई।"},
    {"stem":"ਸਿੱਖਾਂ ਦੀ ਸਾਂਝੀ ਫ਼ੌਜ ਨੇ ਕਿਹੜੇ ਸਾਲ 11 ਮਾਰਚ ਨੂੰ ਦਿੱਲੀ ਦੇ ਲਾਲ ਕਿਲ੍ਹੇ ਵਿੱਚ ਪ੍ਰਵੇਸ਼ ਕੀਤਾ?","options":["1772","1783","1799","1765"],"explanation":"ਮਾਰਚ 1783 ਵਿੱਚ ਲਾਲ ਕਿਲ੍ਹੇ ਅੰਦਰ ਦਾਖ਼ਲ ਹੋਣ ਮਗਰੋਂ ਸ਼ਾਹ ਆਲਮ ਦੂਜੇ ਨਾਲ ਗੱਲਬਾਤ ਹੋਈ।"}),
  // https://www.thesikhencyclopedia.com/india/delhi/
  G("PGK-001-GAP-544","sikhHistory","Hard",3,
    {"stem":"Whose mediation did Shah Alam II seek in the negotiations with the Sikhs at Delhi in 1783?","options":["Begum Hazrat Mahal","Sada Kaur","Mai Desan","Begum Samru"],"explanation":"Begum Samru helped arrange terms for the main Sikh force to return to Punjab."},
    {"stem":"1783 में दिल्ली में सिखों से बातचीत के लिए शाह आलम द्वितीय ने किसकी मध्यस्थता माँगी?","options":["बेगम हज़रत महल","सदा कौर","माई देसां","बेगम समरू"],"explanation":"बेगम समरू ने उस समझौते में मदद की जिसके तहत मुख्य सिख सेना पंजाब लौट गई।"},
    {"stem":"1783 ਵਿੱਚ ਦਿੱਲੀ ਵਿਖੇ ਸਿੱਖਾਂ ਨਾਲ ਗੱਲਬਾਤ ਲਈ ਸ਼ਾਹ ਆਲਮ ਦੂਜੇ ਨੇ ਕਿਸ ਨੂੰ ਵਿਚੋਲਗੀ ਕਰਨ ਲਈ ਕਿਹਾ?","options":["ਬੇਗਮ ਹਜ਼ਰਤ ਮਹਿਲ","ਸਦਾ ਕੌਰ","ਮਾਈ ਦੇਸਾਂ","ਬੇਗਮ ਸਮਰੂ"],"explanation":"ਬੇਗਮ ਸਮਰੂ ਨੇ ਸਮਝੌਤਾ ਕਰਵਾਉਣ ਵਿੱਚ ਮਦਦ ਕੀਤੀ ਜਿਸ ਤਹਿਤ ਸਿੱਖਾਂ ਦੀ ਮੁੱਖ ਫ਼ੌਜ ਪੰਜਾਬ ਪਰਤ ਗਈ।"}),
  // https://www.thesikhencyclopedia.com/india/delhi/
  G("PGK-001-GAP-545","sikhHistory","Medium",3,
    {"stem":"Which chief of the Karorsinghia Misl stayed in Delhi to supervise the construction of historic gurdwaras in 1783?","options":["Tara Singh Gheba","Jassa Singh Ramgarhia","Jassa Singh Ahluwalia","Baghel Singh"],"explanation":"Baghel Singh remained with a contingent after the main force withdrew. The work included Sis Ganj and Rakab Ganj."},
    {"stem":"1783 में दिल्ली में ऐतिहासिक गुरुद्वारों के निर्माण की देखरेख के लिए करोड़सिंघिया मिसल के कौन से सरदार रुके?","options":["तारा सिंह ग़ेबा","जस्सा सिंह रामगढ़िया","जस्सा सिंह अहलूवालिया","बघेल सिंह"],"explanation":"मुख्य सेना के लौटने पर बघेल सिंह एक टुकड़ी के साथ रुके। इनमें सीस गंज और रकाब गंज के निर्माण का काम भी शामिल था।"},
    {"stem":"1783 ਵਿੱਚ ਦਿੱਲੀ ਵਿਖੇ ਇਤਿਹਾਸਕ ਗੁਰਦੁਆਰਿਆਂ ਦੀ ਉਸਾਰੀ ਦੀ ਦੇਖ-ਰੇਖ ਲਈ ਕਰੋੜਸਿੰਘੀਆ ਮਿਸਲ ਦੇ ਕਿਹੜੇ ਸਰਦਾਰ ਰੁਕੇ?","options":["ਤਾਰਾ ਸਿੰਘ ਘੇਬਾ","ਜੱਸਾ ਸਿੰਘ ਰਾਮਗੜ੍ਹੀਆ","ਜੱਸਾ ਸਿੰਘ ਆਹਲੂਵਾਲੀਆ","ਬਘੇਲ ਸਿੰਘ"],"explanation":"ਮੁੱਖ ਫ਼ੌਜ ਦੇ ਮੁੜਨ ਮਗਰੋਂ ਬਘੇਲ ਸਿੰਘ ਇੱਕ ਟੁਕੜੀ ਨਾਲ ਰੁਕੇ। ਉਨ੍ਹਾਂ ਨੇ ਸੀਸ ਗੰਜ ਤੇ ਰਕਾਬ ਗੰਜ ਦੀ ਉਸਾਰੀ ਵੀ ਕਰਵਾਈ।"}),
  // https://www.thesikhencyclopedia.com/mahitab-kaur/
  G("PGK-001-GAP-546","sikhEmpire","Easy",3,
    {"stem":"Ranjit Singh’s marriage to Mehtab Kaur united the Sukerchakias with which Misl?","options":["Nakai","Ahluwalia","Bhangi","Kanhaiya"],"explanation":"Mehtab Kaur was the daughter of Gurbakhsh Singh Kanhaiya and Sada Kaur."},
    {"stem":"रणजीत सिंह के मेहताब कौर से विवाह के कारण सुकरचकिया मिसल का किस मिसल से रिश्ता बना?","options":["नकई","अहलूवालिया","भंगी","कन्हैया"],"explanation":"मेहताब कौर गुरबख़्श सिंह कन्हैया और सदा कौर की बेटी थीं।"},
    {"stem":"ਰਣਜੀਤ ਸਿੰਘ ਦੇ ਮਹਿਤਾਬ ਕੌਰ ਨਾਲ ਵਿਆਹ ਕਾਰਨ ਸ਼ੁਕਰਚੱਕੀਆ ਮਿਸਲ ਦੀ ਕਿਹੜੀ ਮਿਸਲ ਨਾਲ ਰਿਸ਼ਤੇਦਾਰੀ ਬਣੀ?","options":["ਨਕਈ","ਆਹਲੂਵਾਲੀਆ","ਭੰਗੀ","ਕਨ੍ਹੱਈਆ"],"explanation":"ਮਹਿਤਾਬ ਕੌਰ ਗੁਰਬਖ਼ਸ਼ ਸਿੰਘ ਕਨ੍ਹੱਈਆ ਤੇ ਸਦਾ ਕੌਰ ਦੀ ਧੀ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/raj-kaur/
  G("PGK-001-GAP-547","sikhEmpire","Medium",3,
    {"stem":"Which queen of Ranjit Singh was known as Mai Nakain and was the mother of Kharak Singh?","options":["Chand Kaur","Mehtab Kaur","Jind Kaur","Datar Kaur"],"explanation":"Datar Kaur was the daughter of Ran Singh Nakai. Her father’s Misl explains the name Mai Nakain."},
    {"stem":"रणजीत सिंह की कौन सी रानी माई नकैं के नाम से जानी जाती थीं और खड़क सिंह की माता थीं?","options":["चाँद कौर","मेहताब कौर","जिंद कौर","दातार कौर"],"explanation":"दातार कौर रण सिंह नकई की बेटी थीं। पिता की मिसल के कारण उन्हें माई नकैं कहा गया।"},
    {"stem":"ਰਣਜੀਤ ਸਿੰਘ ਦੀ ਕਿਹੜੀ ਰਾਣੀ ਮਾਈ ਨਕੈਣ ਵਜੋਂ ਮਸ਼ਹੂਰ ਸੀ ਤੇ ਖੜਕ ਸਿੰਘ ਦੀ ਮਾਤਾ ਸੀ?","options":["ਚੰਦ ਕੌਰ","ਮਹਿਤਾਬ ਕੌਰ","ਜਿੰਦ ਕੌਰ","ਦਾਤਾਰ ਕੌਰ"],"explanation":"ਦਾਤਾਰ ਕੌਰ ਰਣ ਸਿੰਘ ਨਕਈ ਦੀ ਧੀ ਸੀ। ਪਿਤਾ ਦੀ ਮਿਸਲ ਕਰਕੇ ਉਨ੍ਹਾਂ ਨੂੰ ਮਾਈ ਨਕੈਣ ਕਿਹਾ ਜਾਂਦਾ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/architecture/anarkali/
  G("PGK-001-GAP-548","sikhEmpire","Hard",0,
    {"stem":"Where did Ranjit Singh establish his headquarters during the siege of Lahore in 1799?","options":["Anarkali","Hazuri Bagh","Shahdara","Shalimar Gardens"],"explanation":"Ranjit Singh used the Anarkali complex as his base while laying siege to Lahore."},
    {"stem":"1799 में लाहौर की घेराबंदी के समय रणजीत सिंह ने अपना मुख्य पड़ाव कहाँ बनाया?","options":["अनारकली","हज़ूरी बाग़","शाहदरा","शालीमार बाग़"],"explanation":"लाहौर की घेराबंदी के दौरान रणजीत सिंह ने अनारकली में अपना पड़ाव डाला।"},
    {"stem":"1799 ਵਿੱਚ ਲਾਹੌਰ ਦੀ ਘੇਰਾਬੰਦੀ ਵੇਲੇ ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਆਪਣਾ ਮੁੱਖ ਪੜਾਅ ਕਿੱਥੇ ਕੀਤਾ?","options":["ਅਨਾਰਕਲੀ","ਹਜ਼ੂਰੀ ਬਾਗ਼","ਸ਼ਾਹਦਰਾ","ਸ਼ਾਲੀਮਾਰ ਬਾਗ਼"],"explanation":"ਲਾਹੌਰ ਨੂੰ ਘੇਰਾ ਪਾਉਣ ਵੇਲੇ ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਅਨਾਰਕਲੀ ਵਿੱਚ ਡੇਰਾ ਲਾਇਆ।"}),
  // https://www.thesikhencyclopedia.com/muslims-rulers-and-sufi-saints/nizam-ud-din/
  G("PGK-001-GAP-549","sikhEmpire","Medium",2,
    {"stem":"Where near Lahore did Ranjit Singh face a coalition that included Nizamuddin of Kasur?","options":["Shopian","Attock","Bhasin","Naushera"],"explanation":"The coalition was repulsed at Bhasin. Ranjit Singh then sent a force against Kasur."},
    {"stem":"लाहौर के पास रणजीत सिंह ने कसूर के निज़ामुद्दीन और उसके सहयोगियों का सामना कहाँ किया?","options":["शोपियाँ","अटक","भसीन","नौशहरा"],"explanation":"भसीन में विरोधी दल पीछे हट गया। इसके बाद रणजीत सिंह ने कसूर के विरुद्ध सेना भेजी।"},
    {"stem":"ਲਾਹੌਰ ਨੇੜੇ ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਕਸੂਰ ਦੇ ਨਿਜ਼ਾਮੁੱਦੀਨ ਤੇ ਉਸ ਦੇ ਸਾਥੀਆਂ ਦਾ ਮੁਕਾਬਲਾ ਕਿੱਥੇ ਕੀਤਾ?","options":["ਸ਼ੋਪੀਆਂ","ਅਟਕ","ਭਸੀਨ","ਨੌਸ਼ਹਿਰਾ"],"explanation":"ਭਸੀਨ ਵਿੱਚ ਵਿਰੋਧੀ ਧਿਰ ਪਿੱਛੇ ਹਟ ਗਈ। ਇਸ ਮਗਰੋਂ ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਕਸੂਰ ਵੱਲ ਫ਼ੌਜ ਭੇਜੀ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/ranjit-singh/
  G("PGK-001-GAP-550","sikhEmpire","Medium",0,
    {"stem":"On which festival did Sahib Singh Bedi proclaim Ranjit Singh Maharaja at Lahore in 1801?","options":["Vaisakhi","Maghi","Diwali","Hola Mohalla"],"explanation":"The coronation took place on Vaisakhi, 12 April 1801, nearly two years after the capture of Lahore."},
    {"stem":"1801 में किस त्योहार पर साहिब सिंह बेदी ने लाहौर में रणजीत सिंह को महाराजा घोषित किया?","options":["बैसाखी","माघी","दीवाली","होला मोहल्ला"],"explanation":"लाहौर विजय के लगभग दो वर्ष बाद 12 अप्रैल 1801 को बैसाखी के दिन राज्याभिषेक हुआ।"},
    {"stem":"1801 ਵਿੱਚ ਕਿਹੜੇ ਤਿਉਹਾਰ ਮੌਕੇ ਸਾਹਿਬ ਸਿੰਘ ਬੇਦੀ ਨੇ ਲਾਹੌਰ ਵਿੱਚ ਰਣਜੀਤ ਸਿੰਘ ਨੂੰ ਮਹਾਰਾਜਾ ਐਲਾਨਿਆ?","options":["ਵਿਸਾਖੀ","ਮਾਘੀ","ਦੀਵਾਲੀ","ਹੋਲਾ ਮਹੱਲਾ"],"explanation":"ਲਾਹੌਰ ਦੀ ਜਿੱਤ ਤੋਂ ਲਗਭਗ ਦੋ ਸਾਲ ਬਾਅਦ 12 ਅਪਰੈਲ 1801 ਨੂੰ ਵਿਸਾਖੀ ਵਾਲੇ ਦਿਨ ਤਾਜਪੋਸ਼ੀ ਹੋਈ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/ranjit-singh/
  G("PGK-001-GAP-551","sikhEmpire","Medium",0,
    {"stem":"Which statement describes the coinage issued by Ranjit Singh on assuming sovereignty?","options":["It invoked the Gurus","It named the British monarch","It bore the title of the Afghan ruler","It bore the Maharaja’s portrait"],"explanation":"Ranjit Singh chose to honour the Gurus on his coins and omitted his own royal title."},
    {"stem":"राजसत्ता सँभालते समय रणजीत सिंह ने जो सिक्के चलाए उनकी क्या विशेषता थी?","options":["उन पर गुरु साहिबान का नाम था","उन पर ब्रिटिश राजा का नाम था","उन पर अफ़ग़ान शासक की उपाधि थी","उन पर महाराजा का चित्र था"],"explanation":"रणजीत सिंह ने सिक्कों पर गुरु साहिबान का नाम अंकित करवाया और अपनी राजकीय उपाधि नहीं लिखवाई।"},
    {"stem":"ਰਾਜ ਸੰਭਾਲਣ ਵੇਲੇ ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਜਿਹੜੇ ਸਿੱਕੇ ਚਲਾਏ ਉਨ੍ਹਾਂ ਦੀ ਕੀ ਖ਼ਾਸੀਅਤ ਸੀ?","options":["ਉਨ੍ਹਾਂ ਉੱਤੇ ਗੁਰੂ ਸਾਹਿਬਾਨ ਦਾ ਨਾਂ ਸੀ","ਉਨ੍ਹਾਂ ਉੱਤੇ ਅੰਗਰੇਜ਼ ਬਾਦਸ਼ਾਹ ਦਾ ਨਾਂ ਸੀ","ਉਨ੍ਹਾਂ ਉੱਤੇ ਅਫ਼ਗਾਨ ਹਾਕਮ ਦਾ ਖ਼ਿਤਾਬ ਸੀ","ਉਨ੍ਹਾਂ ਉੱਤੇ ਮਹਾਰਾਜੇ ਦੀ ਤਸਵੀਰ ਸੀ"],"explanation":"ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਸਿੱਕਿਆਂ ਉੱਤੇ ਗੁਰੂ ਸਾਹਿਬਾਨ ਦਾ ਨਾਂ ਲਿਖਵਾਇਆ ਤੇ ਆਪਣਾ ਸ਼ਾਹੀ ਖ਼ਿਤਾਬ ਨਹੀਂ ਲਿਖਵਾਇਆ।"}),
  // https://www.thesikhencyclopedia.com/fateh-singh-ahluvalia/
  G("PGK-001-GAP-552","sikhEmpire","Medium",1,
    {"stem":"Which Maratha chief’s arrival in Punjab led to negotiations between Ranjit Singh and Lord Lake in 1805–06?","options":["Daulat Rao Scindia","Jaswant Rao Holkar","Baji Rao II","Raghuji Bhonsle II"],"explanation":"Holkar sought refuge in Punjab while the British pursued him. An agreement followed in 1806."},
    {"stem":"1805–06 में किस मराठा सरदार के पंजाब आने से रणजीत सिंह और लॉर्ड लेक के बीच बातचीत हुई?","options":["दौलत राव सिंधिया","जसवंत राव होलकर","बाजीराव द्वितीय","रघुजी भोंसले द्वितीय"],"explanation":"अंग्रेज़ों के पीछा करने पर होलकर ने पंजाब में शरण माँगी। इसके बाद 1806 में समझौता हुआ।"},
    {"stem":"1805–06 ਵਿੱਚ ਕਿਹੜੇ ਮਰਾਠਾ ਸਰਦਾਰ ਦੇ ਪੰਜਾਬ ਆਉਣ ਕਾਰਨ ਰਣਜੀਤ ਸਿੰਘ ਤੇ ਲਾਰਡ ਲੇਕ ਵਿਚਕਾਰ ਗੱਲਬਾਤ ਹੋਈ?","options":["ਦੌਲਤ ਰਾਓ ਸਿੰਧੀਆ","ਜਸਵੰਤ ਰਾਓ ਹੋਲਕਰ","ਬਾਜੀ ਰਾਓ ਦੂਜਾ","ਰਘੂਜੀ ਭੌਂਸਲੇ ਦੂਜਾ"],"explanation":"ਅੰਗਰੇਜ਼ਾਂ ਵੱਲੋਂ ਪਿੱਛਾ ਕੀਤੇ ਜਾਣ ਉੱਤੇ ਹੋਲਕਰ ਨੇ ਪੰਜਾਬ ਵਿੱਚ ਪਨਾਹ ਮੰਗੀ। ਇਸ ਮਗਰੋਂ 1806 ਵਿੱਚ ਸਮਝੌਤਾ ਹੋਇਆ।"}),
  // https://www.thesikhencyclopedia.com/fateh-singh-ahluvalia/
  G("PGK-001-GAP-553","sikhEmpire","Hard",0,
    {"stem":"Who represented Ranjit Singh in the agreement with Lord Lake in 1806?","options":["Fateh Singh Ahluwalia","Diwan Mokham Chand","Dhian Singh","Fakir Azizuddin"],"explanation":"Fateh Singh Ahluwalia acted for Ranjit Singh in the negotiations following Holkar’s arrival."},
    {"stem":"1806 में लॉर्ड लेक के साथ समझौते में रणजीत सिंह का प्रतिनिधित्व किसने किया?","options":["फ़तेह सिंह अहलूवालिया","दीवान मोहकम चंद","ध्यान सिंह","फ़कीर अज़ीज़ुद्दीन"],"explanation":"होलकर के पंजाब आने के बाद हुई बातचीत में फ़तेह सिंह अहलूवालिया ने रणजीत सिंह का पक्ष रखा।"},
    {"stem":"1806 ਵਿੱਚ ਲਾਰਡ ਲੇਕ ਨਾਲ ਸਮਝੌਤੇ ਵੇਲੇ ਰਣਜੀਤ ਸਿੰਘ ਦੀ ਨੁਮਾਇੰਦਗੀ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਫ਼ਤਿਹ ਸਿੰਘ ਆਹਲੂਵਾਲੀਆ","ਦੀਵਾਨ ਮੋਹਕਮ ਚੰਦ","ਧਿਆਨ ਸਿੰਘ","ਫ਼ਕੀਰ ਅਜ਼ੀਜ਼ੁੱਦੀਨ"],"explanation":"ਹੋਲਕਰ ਦੇ ਪੰਜਾਬ ਆਉਣ ਮਗਰੋਂ ਹੋਈ ਗੱਲਬਾਤ ਵਿੱਚ ਫ਼ਤਿਹ ਸਿੰਘ ਆਹਲੂਵਾਲੀਆ ਨੇ ਰਣਜੀਤ ਸਿੰਘ ਦਾ ਪੱਖ ਰੱਖਿਆ।"}),
  // https://www.thesikhencyclopedia.com/sansar-chand/
  G("PGK-001-GAP-554","sikhEmpire","Medium",0,
    {"stem":"Which ruler asked Ranjit Singh for help against the Gurkhas besieging Kangra Fort?","options":["Sansar Chand","Amar Singh Thapa","Gulab Singh","Anirudh Chand"],"explanation":"Sansar Chand of the Katoch dynasty sought help after a prolonged siege. Ranjit Singh defeated the Gurkhas and took the fort."},
    {"stem":"कांगड़ा किले को घेरने वाले गोरखों के विरुद्ध किस शासक ने रणजीत सिंह से सहायता माँगी?","options":["संसार चंद","अमर सिंह थापा","गुलाब सिंह","अनिरुद्ध चंद"],"explanation":"लंबी घेराबंदी के बाद कटोच वंश के संसार चंद ने सहायता माँगी। रणजीत सिंह ने गोरखों को हराकर किला अपने अधिकार में ले लिया।"},
    {"stem":"ਕਾਂਗੜੇ ਦੇ ਕਿਲ੍ਹੇ ਨੂੰ ਘੇਰਾ ਪਾਉਣ ਵਾਲੇ ਗੋਰਖਿਆਂ ਵਿਰੁੱਧ ਕਿਹੜੇ ਹਾਕਮ ਨੇ ਰਣਜੀਤ ਸਿੰਘ ਤੋਂ ਮਦਦ ਮੰਗੀ?","options":["ਸੰਸਾਰ ਚੰਦ","ਅਮਰ ਸਿੰਘ ਥਾਪਾ","ਗੁਲਾਬ ਸਿੰਘ","ਅਨਿਰੁੱਧ ਚੰਦ"],"explanation":"ਲੰਮੀ ਘੇਰਾਬੰਦੀ ਮਗਰੋਂ ਕਟੋਚ ਘਰਾਣੇ ਦੇ ਸੰਸਾਰ ਚੰਦ ਨੇ ਮਦਦ ਮੰਗੀ। ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਗੋਰਖਿਆਂ ਨੂੰ ਹਰਾ ਕੇ ਕਿਲ੍ਹਾ ਆਪਣੇ ਕਬਜ਼ੇ ਵਿੱਚ ਲੈ ਲਿਆ।"}),
  // https://www.thesikhencyclopedia.com/muhkam-chand-diwan/
  G("PGK-001-GAP-555","sikhEmpire","Medium",0,
    {"stem":"Which commander defeated the Afghan wazir Fateh Khan near Attock in 1813?","options":["Diwan Mokham Chand","Zorawar Singh","Misr Diwan Chand","Jean-Baptiste Ventura"],"explanation":"Mokham Chand relieved Attock when Fateh Khan laid siege to it. Misr Diwan Chand later led the Multan campaign."},
    {"stem":"1813 में अटक के पास अफ़ग़ान वज़ीर फ़तेह ख़ान को किस सेनापति ने हराया?","options":["दीवान मोहकम चंद","ज़ोरावर सिंह","मिसर दीवान चंद","जाँ बपतिस्त वेंचुरा"],"explanation":"मोहकम चंद ने अटक से फ़तेह ख़ान का घेरा हटवाया। मिसर दीवान चंद ने बाद में मुल्तान की मुहिम का नेतृत्व किया।"},
    {"stem":"1813 ਵਿੱਚ ਅਟਕ ਨੇੜੇ ਅਫ਼ਗਾਨ ਵਜ਼ੀਰ ਫ਼ਤਿਹ ਖ਼ਾਨ ਨੂੰ ਕਿਹੜੇ ਸੈਨਾਪਤੀ ਨੇ ਹਰਾਇਆ?","options":["ਦੀਵਾਨ ਮੋਹਕਮ ਚੰਦ","ਜ਼ੋਰਾਵਰ ਸਿੰਘ","ਮਿਸਰ ਦੀਵਾਨ ਚੰਦ","ਜਾਂ ਬਪਤਿਸਤ ਵੈਂਚੂਰਾ"],"explanation":"ਮੋਹਕਮ ਚੰਦ ਨੇ ਅਟਕ ਤੋਂ ਫ਼ਤਿਹ ਖ਼ਾਨ ਦਾ ਘੇਰਾ ਚੁਕਵਾਇਆ। ਮਿਸਰ ਦੀਵਾਨ ਚੰਦ ਨੇ ਬਾਅਦ ਵਿੱਚ ਮੁਲਤਾਨ ਦੀ ਮੁਹਿੰਮ ਦੀ ਅਗਵਾਈ ਕੀਤੀ।"}),
  // https://www.thesikhencyclopedia.com/sadhu-singh-akali/
  G("PGK-001-GAP-556","sikhEmpire","Medium",3,
    {"stem":"Which Nawab died defending Multan Fort against the Lahore army in 1818?","options":["Jabbar Khan","Yar Muhammad Khan","Azim Khan","Muzaffar Khan"],"explanation":"Nawab Muzaffar Khan and two of his sons died during the final assault on the fort."},
    {"stem":"1818 में लाहौर की सेना के विरुद्ध मुल्तान किले की रक्षा करते हुए कौन सा नवाब मारा गया?","options":["जब्बार ख़ान","यार मुहम्मद ख़ान","अज़ीम ख़ान","मुज़फ़्फ़र ख़ान"],"explanation":"किले पर अंतिम हमले में नवाब मुज़फ़्फ़र ख़ान और उसके दो बेटे मारे गए।"},
    {"stem":"1818 ਵਿੱਚ ਲਾਹੌਰ ਦੀ ਫ਼ੌਜ ਵਿਰੁੱਧ ਮੁਲਤਾਨ ਦੇ ਕਿਲ੍ਹੇ ਦੀ ਰਾਖੀ ਕਰਦਿਆਂ ਕਿਹੜਾ ਨਵਾਬ ਮਾਰਿਆ ਗਿਆ?","options":["ਜੱਬਾਰ ਖ਼ਾਨ","ਯਾਰ ਮੁਹੰਮਦ ਖ਼ਾਨ","ਅਜ਼ੀਮ ਖ਼ਾਨ","ਮੁਜ਼ੱਫ਼ਰ ਖ਼ਾਨ"],"explanation":"ਕਿਲ੍ਹੇ ਉੱਤੇ ਆਖ਼ਰੀ ਹਮਲੇ ਵਿੱਚ ਨਵਾਬ ਮੁਜ਼ੱਫ਼ਰ ਖ਼ਾਨ ਤੇ ਉਸ ਦੇ ਦੋ ਪੁੱਤਰ ਮਾਰੇ ਗਏ।"}),
  // https://www.thesikhencyclopedia.com/divan-chand-misr/
  G("PGK-001-GAP-557","sikhEmpire","Hard",2,
    {"stem":"Which Afghan governor opposed Misr Diwan Chand during the conquest of Kashmir in 1819?","options":["Dost Muhammad Khan","Fateh Khan","Jabbar Khan","Muzaffar Khan"],"explanation":"Jabbar Khan defended the approaches to Kashmir. Prince Kharak Singh commanded a supporting column of the Lahore army."},
    {"stem":"1819 में कश्मीर विजय के दौरान किस अफ़ग़ान सूबेदार ने मिसर दीवान चंद का सामना किया?","options":["दोस्त मुहम्मद ख़ान","फ़तेह ख़ान","जब्बार ख़ान","मुज़फ़्फ़र ख़ान"],"explanation":"जब्बार ख़ान ने कश्मीर में प्रवेश के रास्तों की रक्षा की। कँवर खड़क सिंह लाहौर की सहायक टुकड़ी के सेनापति थे।"},
    {"stem":"1819 ਵਿੱਚ ਕਸ਼ਮੀਰ ਦੀ ਜਿੱਤ ਵੇਲੇ ਕਿਹੜੇ ਅਫ਼ਗਾਨ ਸੂਬੇਦਾਰ ਨੇ ਮਿਸਰ ਦੀਵਾਨ ਚੰਦ ਦਾ ਮੁਕਾਬਲਾ ਕੀਤਾ?","options":["ਦੋਸਤ ਮੁਹੰਮਦ ਖ਼ਾਨ","ਫ਼ਤਿਹ ਖ਼ਾਨ","ਜੱਬਾਰ ਖ਼ਾਨ","ਮੁਜ਼ੱਫ਼ਰ ਖ਼ਾਨ"],"explanation":"ਜੱਬਾਰ ਖ਼ਾਨ ਨੇ ਕਸ਼ਮੀਰ ਨੂੰ ਜਾਂਦੇ ਰਾਹਾਂ ਦੀ ਰਾਖੀ ਕੀਤੀ। ਕੰਵਰ ਖੜਕ ਸਿੰਘ ਲਾਹੌਰ ਦੀ ਸਹਾਇਕ ਟੁਕੜੀ ਦੇ ਸੈਨਾਪਤੀ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/phula-singh-akali/
  G("PGK-001-GAP-558","sikhEmpire","Medium",1,
    {"stem":"In which battle was Akali Phula Singh martyred in 1823?","options":["Multan","Naushera","Jamrud","Attock"],"explanation":"Akali Phula Singh led the Akali contingent in the fighting at Pir Sabak near Naushera."},
    {"stem":"1823 में अकाली फूला सिंह किस लड़ाई में शहीद हुए?","options":["मुल्तान","नौशहरा","जमरूद","अटक"],"explanation":"अकाली फूला सिंह ने नौशहरा के पास पीर सबक में अकाली जथ्थे का नेतृत्व किया।"},
    {"stem":"1823 ਵਿੱਚ ਅਕਾਲੀ ਫੂਲਾ ਸਿੰਘ ਕਿਹੜੀ ਲੜਾਈ ਵਿੱਚ ਸ਼ਹੀਦ ਹੋਏ?","options":["ਮੁਲਤਾਨ","ਨੌਸ਼ਹਿਰਾ","ਜਮਰੌਦ","ਅਟਕ"],"explanation":"ਅਕਾਲੀ ਫੂਲਾ ਸਿੰਘ ਨੇ ਨੌਸ਼ਹਿਰੇ ਨੇੜੇ ਪੀਰ ਸਬਕ ਵਿੱਚ ਅਕਾਲੀ ਜਥੇ ਦੀ ਅਗਵਾਈ ਕੀਤੀ।"}),
  // https://www.thesikhencyclopedia.com/azim-khan-muhammad/
  G("PGK-001-GAP-559","sikhEmpire","Hard",2,
    {"stem":"On the banks of which river did the Afghan army take up positions at Naushera in 1823?","options":["Chenab","Indus","Kabul","Jhelum"],"explanation":"Azim Khan’s army occupied positions on both banks of the Kabul River near Naushera."},
    {"stem":"1823 में नौशहरा में अफ़ग़ान सेना ने किस नदी के किनारों पर मोर्चे बनाए?","options":["चिनाब","सिंधु","काबुल","झेलम"],"explanation":"अज़ीम ख़ान की सेना ने नौशहरा के पास काबुल नदी के दोनों किनारों पर मोर्चे बनाए।"},
    {"stem":"1823 ਵਿੱਚ ਨੌਸ਼ਹਿਰੇ ਵਿਖੇ ਅਫ਼ਗਾਨ ਫ਼ੌਜ ਨੇ ਕਿਹੜੇ ਦਰਿਆ ਦੇ ਕੰਢਿਆਂ ਉੱਤੇ ਮੋਰਚੇ ਲਾਏ?","options":["ਝਨਾਂ","ਸਿੰਧ","ਕਾਬੁਲ","ਜਿਹਲਮ"],"explanation":"ਅਜ਼ੀਮ ਖ਼ਾਨ ਦੀ ਫ਼ੌਜ ਨੇ ਨੌਸ਼ਹਿਰੇ ਨੇੜੇ ਕਾਬੁਲ ਦਰਿਆ ਦੇ ਦੋਵਾਂ ਕੰਢਿਆਂ ਉੱਤੇ ਮੋਰਚੇ ਲਾਏ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/hari-singh-nalva/
  G("PGK-001-GAP-560","sikhEmpire","Medium",2,
    {"stem":"Which town did Hari Singh Nalwa found while administering Hazara?","options":["Attock","Peshawar","Haripur","Wazirabad"],"explanation":"Haripur developed into a trading centre in Hazara during Sikh rule."},
    {"stem":"हज़ारा का प्रबंध सँभालते समय हरि सिंह नलवा ने कौन सा नगर बसाया?","options":["अटक","पेशावर","हरिपुर","वज़ीराबाद"],"explanation":"सिख शासन में हरिपुर हज़ारा का एक व्यापारिक केंद्र बना।"},
    {"stem":"ਹਜ਼ਾਰੇ ਦਾ ਪ੍ਰਬੰਧ ਸੰਭਾਲਦਿਆਂ ਹਰੀ ਸਿੰਘ ਨਲੂਆ ਨੇ ਕਿਹੜਾ ਸ਼ਹਿਰ ਵਸਾਇਆ?","options":["ਅਟਕ","ਪਿਸ਼ਾਵਰ","ਹਰੀਪੁਰ","ਵਜ਼ੀਰਾਬਾਦ"],"explanation":"ਸਿੱਖ ਰਾਜ ਵੇਲੇ ਹਰੀਪੁਰ ਹਜ਼ਾਰੇ ਵਿੱਚ ਵਪਾਰ ਦਾ ਇੱਕ ਕੇਂਦਰ ਬਣ ਗਿਆ।"}),
  // https://www.thesikhencyclopedia.com/general-zorawar-singh/
  G("PGK-001-GAP-561","sikhEmpire","Medium",2,
    {"stem":"Who led the Dogra expedition into Ladakh in 1834 under Gulab Singh of Jammu?","options":["Diwan Mokham Chand","Akali Phula Singh","Zorawar Singh","Hari Singh Nalwa"],"explanation":"Zorawar Singh launched the expedition from Kishtwar while Jammu was under the authority of the Lahore Darbar."},
    {"stem":"1834 में जम्मू के गुलाब सिंह के अधीन लद्दाख की ओर डोगरा मुहिम का नेतृत्व किसने किया?","options":["दीवान मोहकम चंद","अकाली फूला सिंह","ज़ोरावर सिंह","हरि सिंह नलवा"],"explanation":"ज़ोरावर सिंह ने किश्तवाड़ से मुहिम शुरू की। उस समय जम्मू लाहौर दरबार के अधीन था।"},
    {"stem":"1834 ਵਿੱਚ ਜੰਮੂ ਦੇ ਗੁਲਾਬ ਸਿੰਘ ਅਧੀਨ ਲੱਦਾਖ ਵੱਲ ਡੋਗਰਾ ਮੁਹਿੰਮ ਦੀ ਅਗਵਾਈ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਦੀਵਾਨ ਮੋਹਕਮ ਚੰਦ","ਅਕਾਲੀ ਫੂਲਾ ਸਿੰਘ","ਜ਼ੋਰਾਵਰ ਸਿੰਘ","ਹਰੀ ਸਿੰਘ ਨਲੂਆ"],"explanation":"ਜ਼ੋਰਾਵਰ ਸਿੰਘ ਨੇ ਕਿਸ਼ਤਵਾੜ ਤੋਂ ਮੁਹਿੰਮ ਸ਼ੁਰੂ ਕੀਤੀ। ਉਸ ਵੇਲੇ ਜੰਮੂ ਲਾਹੌਰ ਦਰਬਾਰ ਦੇ ਅਧੀਨ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/hari-singh-nalva/
  G("PGK-001-GAP-562","sikhEmpire","Easy",1,
    {"stem":"The fort built by Hari Singh Nalwa at Jamrud guarded the entrance to which pass?","options":["Bolan","Khyber","Zoji La","Shipki La"],"explanation":"Jamrud stood at the eastern entrance to the Khyber Pass on the route from Peshawar towards Kabul."},
    {"stem":"हरि सिंह नलवा ने जमरूद का किला किस दर्रे के प्रवेश मार्ग की रक्षा के लिए बनवाया?","options":["बोलन","खैबर","ज़ोजी ला","शिपकी ला"],"explanation":"जमरूद पेशावर से काबुल जाने वाले रास्ते पर खैबर दर्रे के पूर्वी छोर पर था।"},
    {"stem":"ਹਰੀ ਸਿੰਘ ਨਲੂਆ ਨੇ ਜਮਰੌਦ ਦਾ ਕਿਲ੍ਹਾ ਕਿਹੜੇ ਦੱਰੇ ਦੇ ਲਾਂਘੇ ਦੀ ਰਾਖੀ ਲਈ ਬਣਵਾਇਆ?","options":["ਬੋਲਾਨ","ਖ਼ੈਬਰ","ਜ਼ੋਜੀ ਲਾ","ਸ਼ਿਪਕੀ ਲਾ"],"explanation":"ਜਮਰੌਦ ਪਿਸ਼ਾਵਰ ਤੋਂ ਕਾਬੁਲ ਜਾਂਦੇ ਰਾਹ ਉੱਤੇ ਖ਼ੈਬਰ ਦੱਰੇ ਦੇ ਪੂਰਬੀ ਸਿਰੇ ’ਤੇ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/hari-singh-nalva/
  G("PGK-001-GAP-563","sikhEmpire","Medium",1,
    {"stem":"Which commander of the Lahore Darbar died fighting the Afghans at Jamrud in April 1837?","options":["Zorawar Singh","Hari Singh Nalwa","Akali Phula Singh","Misr Diwan Chand"],"explanation":"Hari Singh Nalwa died on 30 April 1837. Akali Phula Singh had fallen at Naushera in 1823."},
    {"stem":"अप्रैल 1837 में जमरूद में अफ़ग़ानों से लड़ते हुए लाहौर दरबार के कौन से सेनापति शहीद हुए?","options":["ज़ोरावर सिंह","हरि सिंह नलवा","अकाली फूला सिंह","मिसर दीवान चंद"],"explanation":"हरि सिंह नलवा 30 अप्रैल 1837 को शहीद हुए। अकाली फूला सिंह 1823 में नौशहरा में शहीद हुए थे।"},
    {"stem":"ਅਪਰੈਲ 1837 ਵਿੱਚ ਜਮਰੌਦ ਵਿਖੇ ਅਫ਼ਗਾਨਾਂ ਨਾਲ ਲੜਦਿਆਂ ਲਾਹੌਰ ਦਰਬਾਰ ਦੇ ਕਿਹੜੇ ਸੈਨਾਪਤੀ ਸ਼ਹੀਦ ਹੋਏ?","options":["ਜ਼ੋਰਾਵਰ ਸਿੰਘ","ਹਰੀ ਸਿੰਘ ਨਲੂਆ","ਅਕਾਲੀ ਫੂਲਾ ਸਿੰਘ","ਮਿਸਰ ਦੀਵਾਨ ਚੰਦ"],"explanation":"ਹਰੀ ਸਿੰਘ ਨਲੂਆ 30 ਅਪਰੈਲ 1837 ਨੂੰ ਸ਼ਹੀਦ ਹੋਏ। ਅਕਾਲੀ ਫੂਲਾ ਸਿੰਘ 1823 ਵਿੱਚ ਨੌਸ਼ਹਿਰੇ ਵਿਖੇ ਸ਼ਹੀਦ ਹੋਏ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/european-adventurers-scholars-and-officials/bentinck-lord-william-cavendish/
  G("PGK-001-GAP-564","sikhEmpire","Easy",1,
    {"stem":"Which Governor-General met Ranjit Singh at Ropar in October 1831?","options":["Lord Auckland","Lord William Bentinck","Lord Amherst","Lord Hastings"],"explanation":"Bentinck met the Maharaja at Ropar as the British sought to expand trade along the Indus."},
    {"stem":"अक्टूबर 1831 में रोपड़ में रणजीत सिंह से किस गवर्नर जनरल ने मुलाकात की?","options":["लॉर्ड ऑकलैंड","लॉर्ड विलियम बेंटिंक","लॉर्ड एमहर्स्ट","लॉर्ड हेस्टिंग्स"],"explanation":"बेंटिंक की रोपड़ में महाराजा से भेंट उस समय हुई जब अंग्रेज़ सिंधु नदी के रास्ते व्यापार बढ़ाना चाहते थे।"},
    {"stem":"ਅਕਤੂਬਰ 1831 ਵਿੱਚ ਰੋਪੜ ਵਿਖੇ ਰਣਜੀਤ ਸਿੰਘ ਨਾਲ ਕਿਹੜੇ ਗਵਰਨਰ ਜਨਰਲ ਨੇ ਮੁਲਾਕਾਤ ਕੀਤੀ?","options":["ਲਾਰਡ ਆਕਲੈਂਡ","ਲਾਰਡ ਵਿਲੀਅਮ ਬੈਂਟਿੰਕ","ਲਾਰਡ ਐਮਹਰਸਟ","ਲਾਰਡ ਹੇਸਟਿੰਗਜ਼"],"explanation":"ਬੈਂਟਿੰਕ ਦੀ ਰੋਪੜ ਵਿੱਚ ਮਹਾਰਾਜੇ ਨਾਲ ਮੁਲਾਕਾਤ ਉਸ ਵੇਲੇ ਹੋਈ ਜਦੋਂ ਅੰਗਰੇਜ਼ ਸਿੰਧ ਦਰਿਆ ਰਾਹੀਂ ਵਪਾਰ ਵਧਾਉਣਾ ਚਾਹੁੰਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/broughton-papers/
  G("PGK-001-GAP-565","sikhEmpire","Medium",2,
    {"stem":"Who was the Afghan party to the Tripartite Treaty of 1838 with Ranjit Singh and the British?","options":["Mahmud Shah","Zaman Shah","Shah Shuja","Dost Muhammad Khan"],"explanation":"The treaty supported Shah Shuja’s restoration to the throne of Kabul."},
    {"stem":"1838 में रणजीत सिंह और अंग्रेज़ों के साथ त्रिपक्षीय संधि में अफ़ग़ान पक्ष कौन था?","options":["महमूद शाह","ज़मान शाह","शाह शुजा","दोस्त मुहम्मद ख़ान"],"explanation":"संधि का उद्देश्य शाह शुजा को फिर से काबुल की गद्दी पर बैठाना था।"},
    {"stem":"1838 ਵਿੱਚ ਰਣਜੀਤ ਸਿੰਘ ਤੇ ਅੰਗਰੇਜ਼ਾਂ ਨਾਲ ਤਿੰਨ ਧਿਰੀ ਸੰਧੀ ਵਿੱਚ ਅਫ਼ਗਾਨ ਧਿਰ ਕੌਣ ਸੀ?","options":["ਮਹਿਮੂਦ ਸ਼ਾਹ","ਜ਼ਮਾਨ ਸ਼ਾਹ","ਸ਼ਾਹ ਸ਼ੁਜਾ","ਦੋਸਤ ਮੁਹੰਮਦ ਖ਼ਾਨ"],"explanation":"ਸੰਧੀ ਦਾ ਮਕਸਦ ਸ਼ਾਹ ਸ਼ੁਜਾ ਨੂੰ ਮੁੜ ਕਾਬੁਲ ਦੀ ਗੱਦੀ ਉੱਤੇ ਬਿਠਾਉਣਾ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/broughton-papers/
  G("PGK-001-GAP-566","sikhEmpire","Hard",2,
    {"stem":"Which event fell between the Ropar meeting and the Tripartite Treaty?","options":["Death of Ranjit Singh","Battle of Naushera","Battle of Jamrud","Conquest of Kashmir"],"explanation":"The Ropar meeting was in 1831, the Battle of Jamrud in 1837 and the Tripartite Treaty in 1838."},
    {"stem":"रोपड़ की मुलाकात और त्रिपक्षीय संधि के बीच कौन सी घटना हुई?","options":["रणजीत सिंह की मृत्यु","नौशहरा की लड़ाई","जमरूद की लड़ाई","कश्मीर विजय"],"explanation":"रोपड़ की मुलाकात 1831 में, जमरूद की लड़ाई 1837 में और त्रिपक्षीय संधि 1838 में हुई।"},
    {"stem":"ਰੋਪੜ ਦੀ ਮੁਲਾਕਾਤ ਤੇ ਤਿੰਨ ਧਿਰੀ ਸੰਧੀ ਵਿਚਕਾਰ ਕਿਹੜੀ ਘਟਨਾ ਵਾਪਰੀ?","options":["ਰਣਜੀਤ ਸਿੰਘ ਦੀ ਮੌਤ","ਨੌਸ਼ਹਿਰੇ ਦੀ ਲੜਾਈ","ਜਮਰੌਦ ਦੀ ਲੜਾਈ","ਕਸ਼ਮੀਰ ਦੀ ਜਿੱਤ"],"explanation":"ਰੋਪੜ ਦੀ ਮੁਲਾਕਾਤ 1831 ਵਿੱਚ, ਜਮਰੌਦ ਦੀ ਲੜਾਈ 1837 ਵਿੱਚ ਤੇ ਤਿੰਨ ਧਿਰੀ ਸੰਧੀ 1838 ਵਿੱਚ ਹੋਈ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sikh-political-figures/ranjit-singh/
  G("PGK-001-GAP-567","sikhEmpire","Medium",1,
    {"stem":"Which official kept land revenue records under Ranjit Singh?","options":["Deorhiwala","Qanungo","Kotwal","Nazim"],"explanation":"The qanungo maintained revenue records. The village muqaddam helped collect revenue."},
    {"stem":"रणजीत सिंह के शासन में भू-राजस्व का रिकॉर्ड कौन रखता था?","options":["ड्योढ़ीवाला","कानूनगो","कोतवाल","नाज़िम"],"explanation":"कानूनगो लगान का रिकॉर्ड रखता था। गाँव का मुकद्दम लगान वसूलने में मदद करता था।"},
    {"stem":"ਰਣਜੀਤ ਸਿੰਘ ਦੇ ਰਾਜ ਵੇਲੇ ਜ਼ਮੀਨੀ ਮਾਲੀਏ ਦਾ ਰਿਕਾਰਡ ਕੌਣ ਰੱਖਦਾ ਸੀ?","options":["ਡਿਓਢੀਵਾਲਾ","ਕਾਨੂੰਨਗੋ","ਕੋਤਵਾਲ","ਨਾਜ਼ਿਮ"],"explanation":"ਕਾਨੂੰਨਗੋ ਮਾਲੀਏ ਦਾ ਰਿਕਾਰਡ ਰੱਖਦਾ ਸੀ। ਪਿੰਡ ਦਾ ਮੁਕੱਦਮ ਮਾਲੀਆ ਵਸੂਲਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/sikh-political-figures/ranjit-singh/
  G("PGK-001-GAP-568","sikhEmpire","Hard",0,
    {"stem":"Who was in charge of a group of villages called a tappa or taluqa in Ranjit Singh’s revenue administration?","options":["Chaudhri","Granthi","Muqaddam","Kotwal"],"explanation":"A muqaddam worked at village level. A chaudhri looked after a group of villages."},
    {"stem":"रणजीत सिंह की राजस्व व्यवस्था में टप्पा या तालुका कहलाने वाले गाँवों के समूह का प्रभारी कौन था?","options":["चौधरी","ग्रंथी","मुकद्दम","कोतवाल"],"explanation":"मुकद्दम एक गाँव का काम देखता था। चौधरी कई गाँवों का काम सँभालता था।"},
    {"stem":"ਰਣਜੀਤ ਸਿੰਘ ਦੇ ਮਾਲ ਪ੍ਰਬੰਧ ਵਿੱਚ ਟੱਪਾ ਜਾਂ ਤਾਲੁਕਾ ਕਹੇ ਜਾਂਦੇ ਪਿੰਡਾਂ ਦੇ ਸਮੂਹ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਕਿਸ ਕੋਲ ਸੀ?","options":["ਚੌਧਰੀ","ਗ੍ਰੰਥੀ","ਮੁਕੱਦਮ","ਕੋਤਵਾਲ"],"explanation":"ਮੁਕੱਦਮ ਇੱਕ ਪਿੰਡ ਦਾ ਕੰਮ ਵੇਖਦਾ ਸੀ। ਚੌਧਰੀ ਕਈ ਪਿੰਡਾਂ ਦਾ ਕੰਮ ਸੰਭਾਲਦਾ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/court-claude-auguste/
  G("PGK-001-GAP-569","sikhEmpire","Medium",1,
    {"stem":"In which branch of the Lahore army did the French officer Claude Auguste Court serve?","options":["Infantry","Artillery","Camel corps","Cavalry"],"explanation":"Ranjit Singh employed Court in the artillery because of his technical training."},
    {"stem":"फ्रांसीसी अधिकारी क्लोद ऑगुस्त कोर्ट ने लाहौर की सेना की किस शाखा में सेवा की?","options":["पैदल सेना","तोपख़ाना","ऊँट सवार दस्ता","घुड़सवार सेना"],"explanation":"कोर्ट के तकनीकी प्रशिक्षण को देखते हुए रणजीत सिंह ने उन्हें तोपख़ाने में नियुक्त किया।"},
    {"stem":"ਫ਼ਰਾਂਸੀਸੀ ਅਫ਼ਸਰ ਕਲੋਦ ਔਗੁਸਤ ਕੋਰਟ ਨੇ ਲਾਹੌਰ ਦੀ ਫ਼ੌਜ ਦੀ ਕਿਹੜੀ ਸ਼ਾਖਾ ਵਿੱਚ ਸੇਵਾ ਕੀਤੀ?","options":["ਪੈਦਲ ਫ਼ੌਜ","ਤੋਪਖ਼ਾਨਾ","ਊਠ ਸਵਾਰ ਦਸਤਾ","ਘੋੜਸਵਾਰ ਫ਼ੌਜ"],"explanation":"ਕੋਰਟ ਦੀ ਤਕਨੀਕੀ ਸਿਖਲਾਈ ਨੂੰ ਵੇਖਦਿਆਂ ਰਣਜੀਤ ਸਿੰਘ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ ਤੋਪਖ਼ਾਨੇ ਵਿੱਚ ਨਿਯੁਕਤ ਕੀਤਾ।"}),
  // https://www.thesikhencyclopedia.com/european-adventurers-scholars-and-officials/avitabile-paolo-crescenzo-martino/
  G("PGK-001-GAP-570","sikhEmpire","Medium",0,
    {"stem":"Which European officer administered Wazirabad and later became governor of Peshawar after Hari Singh Nalwa’s death?","options":["Paolo Avitabile","Jean-François Allard","Jean-Baptiste Ventura","Claude Auguste Court"],"explanation":"Avitabile took charge of Wazirabad in 1829 and became governor of Peshawar in 1837."},
    {"stem":"कौन सा यूरोपीय अधिकारी वज़ीराबाद का प्रबंध सँभालने के बाद हरि सिंह नलवा की मृत्यु पर पेशावर का गवर्नर बना?","options":["पाओलो एविटाबिले","जाँ फ़्रांस्वा अलार्ड","जाँ बपतिस्त वेंचुरा","क्लोद ऑगुस्त कोर्ट"],"explanation":"एविटाबिले ने 1829 में वज़ीराबाद का प्रबंध सँभाला और 1837 में पेशावर के गवर्नर बने।"},
    {"stem":"ਕਿਹੜਾ ਯੂਰਪੀ ਅਫ਼ਸਰ ਵਜ਼ੀਰਾਬਾਦ ਦਾ ਪ੍ਰਬੰਧ ਸੰਭਾਲਣ ਤੋਂ ਬਾਅਦ ਹਰੀ ਸਿੰਘ ਨਲੂਆ ਦੀ ਸ਼ਹੀਦੀ ਮਗਰੋਂ ਪਿਸ਼ਾਵਰ ਦਾ ਗਵਰਨਰ ਬਣਿਆ?","options":["ਪਾਓਲੋ ਐਵਿਟਾਬਿਲੇ","ਜਾਂ ਫ਼ਰਾਂਸਵਾ ਅਲਾਰਡ","ਜਾਂ ਬਪਤਿਸਤ ਵੈਂਚੂਰਾ","ਕਲੋਦ ਔਗੁਸਤ ਕੋਰਟ"],"explanation":"ਐਵਿਟਾਬਿਲੇ ਨੇ 1829 ਵਿੱਚ ਵਜ਼ੀਰਾਬਾਦ ਦਾ ਪ੍ਰਬੰਧ ਸੰਭਾਲਿਆ ਤੇ 1837 ਵਿੱਚ ਪਿਸ਼ਾਵਰ ਦੇ ਗਵਰਨਰ ਬਣੇ।"}),
  // https://www.thesikhencyclopedia.com/nur-ud-din-faqir/
  G("PGK-001-GAP-571","sikhEmpire","Hard",2,
    {"stem":"Which member of the Fakir family was put in charge of Lahore’s dispensaries when Ranjit Singh became Maharaja in 1801?","options":["Fakir Imamuddin","Fakir Azizuddin","Fakir Nuruddin","Fakir Wahiduddin"],"explanation":"Nuruddin served as court physician and supervised the city’s dispensaries. Azizuddin was known for diplomacy."},
    {"stem":"1801 में रणजीत सिंह के महाराजा बनने पर फ़कीर परिवार के किस सदस्य को लाहौर के दवाखानों की ज़िम्मेदारी मिली?","options":["फ़कीर इमामुद्दीन","फ़कीर अज़ीज़ुद्दीन","फ़कीर नूरुद्दीन","फ़कीर वहीदुद्दीन"],"explanation":"नूरुद्दीन दरबारी हकीम थे और शहर के दवाखानों का प्रबंध देखते थे। अज़ीज़ुद्दीन कूटनीति के लिए जाने जाते थे।"},
    {"stem":"1801 ਵਿੱਚ ਰਣਜੀਤ ਸਿੰਘ ਦੇ ਮਹਾਰਾਜਾ ਬਣਨ ਵੇਲੇ ਫ਼ਕੀਰ ਪਰਿਵਾਰ ਦੇ ਕਿਸ ਜੀਅ ਨੂੰ ਲਾਹੌਰ ਦੇ ਦਵਾਖ਼ਾਨਿਆਂ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਮਿਲੀ?","options":["ਫ਼ਕੀਰ ਇਮਾਮੁੱਦੀਨ","ਫ਼ਕੀਰ ਅਜ਼ੀਜ਼ੁੱਦੀਨ","ਫ਼ਕੀਰ ਨੂਰੁੱਦੀਨ","ਫ਼ਕੀਰ ਵਹੀਦੁੱਦੀਨ"],"explanation":"ਨੂਰੁੱਦੀਨ ਦਰਬਾਰੀ ਹਕੀਮ ਸਨ ਤੇ ਸ਼ਹਿਰ ਦੇ ਦਵਾਖ਼ਾਨਿਆਂ ਦਾ ਪ੍ਰਬੰਧ ਵੇਖਦੇ ਸਨ। ਅਜ਼ੀਜ਼ੁੱਦੀਨ ਕੂਟਨੀਤੀ ਲਈ ਜਾਣੇ ਜਾਂਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/writings-by-non-sikhs-on-sikhs-and-punjab/umdat-ut-twarikh/
  G("PGK-001-GAP-572","sikhEmpire","Medium",1,
    {"stem":"Who wrote Umdat-ut-Tawarikh, the Persian chronicle of the Lahore Darbar?","options":["Khafi Khan","Sohan Lal Suri","Ganesh Das Wadhera","Ratan Singh Bhangu"],"explanation":"Sohan Lal Suri recorded the reign of Ranjit Singh and the events under his successors."},
    {"stem":"लाहौर दरबार का फ़ारसी इतिहास उमदत-उत-तवारीख किसने लिखा?","options":["ख़ाफ़ी ख़ान","सोहन लाल सूरी","गणेश दास वढेरा","रतन सिंह भंगू"],"explanation":"सोहन लाल सूरी ने रणजीत सिंह और उनके उत्तराधिकारियों के शासन की घटनाएँ दर्ज कीं।"},
    {"stem":"ਲਾਹੌਰ ਦਰਬਾਰ ਦਾ ਫ਼ਾਰਸੀ ਇਤਿਹਾਸ ਉਮਦਤ-ਉਤ-ਤਵਾਰੀਖ਼ ਕਿਸ ਨੇ ਲਿਖਿਆ?","options":["ਖ਼ਾਫ਼ੀ ਖ਼ਾਨ","ਸੋਹਣ ਲਾਲ ਸੂਰੀ","ਗਣੇਸ਼ ਦਾਸ ਵਢੇਰਾ","ਰਤਨ ਸਿੰਘ ਭੰਗੂ"],"explanation":"ਸੋਹਣ ਲਾਲ ਸੂਰੀ ਨੇ ਰਣਜੀਤ ਸਿੰਘ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਵਾਰਸਾਂ ਦੇ ਰਾਜ ਦੀਆਂ ਘਟਨਾਵਾਂ ਦਰਜ ਕੀਤੀਆਂ।"}),
  // https://www.thesikhencyclopedia.com/amritsar-district/
  G("PGK-001-GAP-573","sikhEmpire","Easy",0,
    {"stem":"Which garden built by Ranjit Singh in Amritsar was later called Company Bagh by the British?","options":["Ram Bagh","Hazuri Bagh","Baradari Bagh","Shalimar Bagh"],"explanation":"Ram Bagh in Amritsar also housed the Maharaja’s palace. The name Company Bagh came into use under British rule."},
    {"stem":"अमृतसर में रणजीत सिंह के बनवाए किस बाग़ को अंग्रेज़ों ने बाद में कंपनी बाग़ कहा?","options":["राम बाग़","हज़ूरी बाग़","बारादरी बाग़","शालीमार बाग़"],"explanation":"अमृतसर के राम बाग़ में महाराजा का महल भी था। कंपनी बाग़ नाम अंग्रेज़ी राज में प्रचलित हुआ।"},
    {"stem":"ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਰਣਜੀਤ ਸਿੰਘ ਦੇ ਬਣਵਾਏ ਕਿਹੜੇ ਬਾਗ਼ ਨੂੰ ਬਾਅਦ ਵਿੱਚ ਅੰਗਰੇਜ਼ਾਂ ਨੇ ਕੰਪਨੀ ਬਾਗ਼ ਕਿਹਾ?","options":["ਰਾਮ ਬਾਗ਼","ਹਜ਼ੂਰੀ ਬਾਗ਼","ਬਾਰਾਂਦਰੀ ਬਾਗ਼","ਸ਼ਾਲੀਮਾਰ ਬਾਗ਼"],"explanation":"ਅੰਮ੍ਰਿਤਸਰ ਦੇ ਰਾਮ ਬਾਗ਼ ਵਿੱਚ ਮਹਾਰਾਜੇ ਦਾ ਮਹਿਲ ਵੀ ਸੀ। ਕੰਪਨੀ ਬਾਗ਼ ਨਾਂ ਅੰਗਰੇਜ਼ੀ ਰਾਜ ਵੇਲੇ ਪ੍ਰਚਲਿਤ ਹੋਇਆ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/gurudwara-sri-harimandir-sahib-amritsar/
  G("PGK-001-GAP-574","sikhEmpire","Medium",3,
    {"stem":"During Ranjit Singh’s reign, which metal plates were covered with gold leaf on the upper storeys of Harmandir Sahib?","options":["Silver","Brass","Iron","Copper"],"explanation":"The craftsmen applied a thin layer of gold over copper plates to gild the upper storeys."},
    {"stem":"रणजीत सिंह के शासन में हरिमंदिर साहिब की ऊपरी मंज़िलों पर किस धातु की चादरों पर सोने का वर्क चढ़ाया गया?","options":["चाँदी","पीतल","लोहा","ताँबा"],"explanation":"कारीगरों ने ऊपरी मंज़िलों पर लगी ताँबे की चादरों पर सोने की पतली परत चढ़ाई।"},
    {"stem":"ਰਣਜੀਤ ਸਿੰਘ ਦੇ ਰਾਜ ਵੇਲੇ ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਦੀਆਂ ਉੱਪਰਲੀਆਂ ਮੰਜ਼ਿਲਾਂ ਉੱਤੇ ਕਿਹੜੀ ਧਾਤ ਦੀਆਂ ਚਾਦਰਾਂ ਉੱਤੇ ਸੋਨੇ ਦਾ ਵਰਕ ਚੜ੍ਹਾਇਆ ਗਿਆ?","options":["ਚਾਂਦੀ","ਪਿੱਤਲ","ਲੋਹਾ","ਤਾਂਬਾ"],"explanation":"ਕਾਰੀਗਰਾਂ ਨੇ ਉੱਪਰਲੀਆਂ ਮੰਜ਼ਿਲਾਂ ਉੱਤੇ ਲੱਗੀਆਂ ਤਾਂਬੇ ਦੀਆਂ ਚਾਦਰਾਂ ਉੱਤੇ ਸੋਨੇ ਦੀ ਪਤਲੀ ਪਰਤ ਚੜ੍ਹਾਈ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/kharak-singh-maharaja/
  G("PGK-001-GAP-575","sikhEmpire","Easy",2,
    {"stem":"Who succeeded Maharaja Ranjit Singh on the throne of Lahore in 1839?","options":["Duleep Singh","Sher Singh","Kharak Singh","Nau Nihal Singh"],"explanation":"Ranjit Singh’s eldest son Kharak Singh succeeded him. Nau Nihal Singh was Kharak Singh’s son."},
    {"stem":"1839 में महाराजा रणजीत सिंह के बाद लाहौर की गद्दी पर कौन बैठा?","options":["दलीप सिंह","शेर सिंह","खड़क सिंह","नौ निहाल सिंह"],"explanation":"रणजीत सिंह के बड़े पुत्र खड़क सिंह उनके उत्तराधिकारी बने। नौ निहाल सिंह खड़क सिंह के पुत्र थे।"},
    {"stem":"1839 ਵਿੱਚ ਮਹਾਰਾਜਾ ਰਣਜੀਤ ਸਿੰਘ ਤੋਂ ਬਾਅਦ ਲਾਹੌਰ ਦੀ ਗੱਦੀ ਉੱਤੇ ਕੌਣ ਬੈਠਾ?","options":["ਦਲੀਪ ਸਿੰਘ","ਸ਼ੇਰ ਸਿੰਘ","ਖੜਕ ਸਿੰਘ","ਨੌਨਿਹਾਲ ਸਿੰਘ"],"explanation":"ਰਣਜੀਤ ਸਿੰਘ ਦੇ ਵੱਡੇ ਪੁੱਤਰ ਖੜਕ ਸਿੰਘ ਉਨ੍ਹਾਂ ਦੇ ਵਾਰਸ ਬਣੇ। ਨੌਨਿਹਾਲ ਸਿੰਘ ਖੜਕ ਸਿੰਘ ਦੇ ਪੁੱਤਰ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/nau-nihal-singh-kanvar/
  G("PGK-001-GAP-576","sikhEmpire","Medium",3,
    {"stem":"Which prince was fatally injured at a gateway of Hazuri Bagh on returning from Maharaja Kharak Singh’s funeral?","options":["Partap Singh","Duleep Singh","Sher Singh","Nau Nihal Singh"],"explanation":"Nau Nihal Singh was Kharak Singh’s son. Their deaths in November 1840 left the succession unsettled."},
    {"stem":"महाराजा खड़क सिंह के अंतिम संस्कार से लौटते समय हज़ूरी बाग़ के एक फाटक पर किस राजकुमार को घातक चोट लगी?","options":["प्रताप सिंह","दलीप सिंह","शेर सिंह","नौ निहाल सिंह"],"explanation":"नौ निहाल सिंह खड़क सिंह के पुत्र थे। नवंबर 1840 में दोनों की मृत्यु से उत्तराधिकार का संकट पैदा हुआ।"},
    {"stem":"ਮਹਾਰਾਜਾ ਖੜਕ ਸਿੰਘ ਦੇ ਅੰਤਿਮ ਸੰਸਕਾਰ ਤੋਂ ਪਰਤਦਿਆਂ ਹਜ਼ੂਰੀ ਬਾਗ਼ ਦੇ ਇੱਕ ਦਰਵਾਜ਼ੇ ਕੋਲ ਕਿਹੜੇ ਕੰਵਰ ਨੂੰ ਜਾਨਲੇਵਾ ਸੱਟ ਲੱਗੀ?","options":["ਪ੍ਰਤਾਪ ਸਿੰਘ","ਦਲੀਪ ਸਿੰਘ","ਸ਼ੇਰ ਸਿੰਘ","ਨੌਨਿਹਾਲ ਸਿੰਘ"],"explanation":"ਨੌਨਿਹਾਲ ਸਿੰਘ ਖੜਕ ਸਿੰਘ ਦੇ ਪੁੱਤਰ ਸਨ। ਨਵੰਬਰ 1840 ਵਿੱਚ ਦੋਵਾਂ ਦੀ ਮੌਤ ਨਾਲ ਗੱਦੀ ਦੀ ਵਾਰਸਦਾਰੀ ਦਾ ਮਸਲਾ ਖੜ੍ਹਾ ਹੋ ਗਿਆ।"}),
  // https://www.thesikhencyclopedia.com/chand-kaur-maharani/
  G("PGK-001-GAP-577","sikhEmpire","Medium",2,
    {"stem":"Which Maharani claimed the Lahore throne after the deaths of Kharak Singh and Nau Nihal Singh?","options":["Datar Kaur","Jind Kaur","Chand Kaur","Mehtab Kaur"],"explanation":"Chand Kaur was Nau Nihal Singh’s mother. Sher Singh was her rival for the throne."},
    {"stem":"खड़क सिंह और नौ निहाल सिंह की मृत्यु के बाद किस महारानी ने लाहौर की गद्दी पर दावा किया?","options":["दातार कौर","जिंद कौर","चाँद कौर","मेहताब कौर"],"explanation":"चाँद कौर नौ निहाल सिंह की माता थीं। गद्दी के दूसरे दावेदार शेर सिंह थे।"},
    {"stem":"ਖੜਕ ਸਿੰਘ ਤੇ ਨੌਨਿਹਾਲ ਸਿੰਘ ਦੀ ਮੌਤ ਮਗਰੋਂ ਕਿਹੜੀ ਮਹਾਰਾਣੀ ਨੇ ਲਾਹੌਰ ਦੀ ਗੱਦੀ ਉੱਤੇ ਦਾਅਵਾ ਕੀਤਾ?","options":["ਦਾਤਾਰ ਕੌਰ","ਜਿੰਦ ਕੌਰ","ਚੰਦ ਕੌਰ","ਮਹਿਤਾਬ ਕੌਰ"],"explanation":"ਚੰਦ ਕੌਰ ਨੌਨਿਹਾਲ ਸਿੰਘ ਦੀ ਮਾਤਾ ਸੀ। ਗੱਦੀ ਦੇ ਦੂਜੇ ਦਾਅਵੇਦਾਰ ਸ਼ੇਰ ਸਿੰਘ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/lahina-singh-sandhanvalia/
  G("PGK-001-GAP-578","sikhEmpire","Medium",3,
    {"stem":"Who shot Maharaja Sher Singh at Lahore in September 1843?","options":["Tej Singh","Jawahar Singh","Hira Singh Dogra","Ajit Singh Sandhanwalia"],"explanation":"Ajit Singh Sandhanwalia shot the Maharaja at the Baradari of Shah Bilawal."},
    {"stem":"सितंबर 1843 में लाहौर में महाराजा शेर सिंह को किसने गोली मारी?","options":["तेज सिंह","जवाहर सिंह","हीरा सिंह डोगरा","अजीत सिंह संधावालिया"],"explanation":"अजीत सिंह संधावालिया ने शाह बिलावल की बारादरी में महाराजा को गोली मारी थी।"},
    {"stem":"ਸਤੰਬਰ 1843 ਵਿੱਚ ਲਾਹੌਰ ਵਿਖੇ ਮਹਾਰਾਜਾ ਸ਼ੇਰ ਸਿੰਘ ਨੂੰ ਕਿਸ ਨੇ ਗੋਲੀ ਮਾਰੀ?","options":["ਤੇਜ ਸਿੰਘ","ਜਵਾਹਰ ਸਿੰਘ","ਹੀਰਾ ਸਿੰਘ ਡੋਗਰਾ","ਅਜੀਤ ਸਿੰਘ ਸੰਧਾਵਾਲੀਆ"],"explanation":"ਅਜੀਤ ਸਿੰਘ ਸੰਧਾਵਾਲੀਆ ਨੇ ਸ਼ਾਹ ਬਿਲਾਵਲ ਦੀ ਬਾਰਾਂਦਰੀ ਵਿੱਚ ਮਹਾਰਾਜੇ ਨੂੰ ਗੋਲੀ ਮਾਰੀ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/sher-singh-namah/
  G("PGK-001-GAP-579","sikhEmpire","Medium",3,
    {"stem":"Which wazir of the Lahore Darbar was killed on the same day as Maharaja Sher Singh?","options":["Gulab Singh","Lal Singh","Hira Singh","Dhian Singh"],"explanation":"The Sandhanwalia chiefs killed Sher Singh, his son Partap Singh and Wazir Dhian Singh in September 1843."},
    {"stem":"महाराजा शेर सिंह की हत्या वाले दिन लाहौर दरबार के किस वज़ीर की भी हत्या हुई?","options":["गुलाब सिंह","लाल सिंह","हीरा सिंह","ध्यान सिंह"],"explanation":"सितंबर 1843 में संधावालिया सरदारों ने शेर सिंह, उनके पुत्र प्रताप सिंह और वज़ीर ध्यान सिंह की हत्या की।"},
    {"stem":"ਮਹਾਰਾਜਾ ਸ਼ੇਰ ਸਿੰਘ ਦੇ ਕਤਲ ਵਾਲੇ ਦਿਨ ਲਾਹੌਰ ਦਰਬਾਰ ਦੇ ਕਿਹੜੇ ਵਜ਼ੀਰ ਦਾ ਵੀ ਕਤਲ ਹੋਇਆ?","options":["ਗੁਲਾਬ ਸਿੰਘ","ਲਾਲ ਸਿੰਘ","ਹੀਰਾ ਸਿੰਘ","ਧਿਆਨ ਸਿੰਘ"],"explanation":"ਸਤੰਬਰ 1843 ਵਿੱਚ ਸੰਧਾਵਾਲੀਆ ਸਰਦਾਰਾਂ ਨੇ ਸ਼ੇਰ ਸਿੰਘ, ਉਨ੍ਹਾਂ ਦੇ ਪੁੱਤਰ ਪ੍ਰਤਾਪ ਸਿੰਘ ਤੇ ਵਜ਼ੀਰ ਧਿਆਨ ਸਿੰਘ ਦਾ ਕਤਲ ਕੀਤਾ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/writings-by-non-sikhs-on-sikhs-and-punjab/panjab-on-the-eve-of-first-sikh-war/
  G("PGK-001-GAP-580","sikhEmpire","Medium",2,
    {"stem":"Who became wazir when the young Duleep Singh came to the throne in 1843?","options":["Jawahar Singh","Lal Singh","Hira Singh","Tej Singh"],"explanation":"Hira Singh held office at the beginning of Duleep Singh’s reign. Jawahar Singh and Lal Singh served later."},
    {"stem":"1843 में बालक दलीप सिंह के गद्दी पर बैठने पर कौन वज़ीर बना?","options":["जवाहर सिंह","लाल सिंह","हीरा सिंह","तेज सिंह"],"explanation":"दलीप सिंह के शासन के आरंभ में हीरा सिंह वज़ीर थे। जवाहर सिंह और लाल सिंह बाद में इस पद पर आए।"},
    {"stem":"1843 ਵਿੱਚ ਬਾਲਕ ਦਲੀਪ ਸਿੰਘ ਦੇ ਗੱਦੀ ਉੱਤੇ ਬੈਠਣ ਵੇਲੇ ਕੌਣ ਵਜ਼ੀਰ ਬਣਿਆ?","options":["ਜਵਾਹਰ ਸਿੰਘ","ਲਾਲ ਸਿੰਘ","ਹੀਰਾ ਸਿੰਘ","ਤੇਜ ਸਿੰਘ"],"explanation":"ਦਲੀਪ ਸਿੰਘ ਦੇ ਰਾਜ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਹੀਰਾ ਸਿੰਘ ਵਜ਼ੀਰ ਸਨ। ਜਵਾਹਰ ਸਿੰਘ ਤੇ ਲਾਲ ਸਿੰਘ ਬਾਅਦ ਵਿੱਚ ਇਸ ਅਹੁਦੇ ਉੱਤੇ ਆਏ।"}),
  // https://www.thesikhencyclopedia.com/sher-singh-namah/
  G("PGK-001-GAP-581","sikhEmpire","Easy",3,
    {"stem":"Which sequence places these rulers of Lahore in the order in which they first took the throne after Ranjit Singh?","options":["Duleep Singh → Sher Singh → Kharak Singh","Kharak Singh → Duleep Singh → Sher Singh","Sher Singh → Kharak Singh → Duleep Singh","Kharak Singh → Sher Singh → Duleep Singh"],"explanation":"Kharak Singh succeeded in 1839, Sher Singh took power in 1841 and Duleep Singh became Maharaja in 1843."},
    {"stem":"रणजीत सिंह के बाद लाहौर की गद्दी पर बैठने वाले इन शासकों का सही कालक्रम कौन सा है?","options":["दलीप सिंह → शेर सिंह → खड़क सिंह","खड़क सिंह → दलीप सिंह → शेर सिंह","शेर सिंह → खड़क सिंह → दलीप सिंह","खड़क सिंह → शेर सिंह → दलीप सिंह"],"explanation":"खड़क सिंह 1839 में, शेर सिंह 1841 में और दलीप सिंह 1843 में गद्दी पर बैठे।"},
    {"stem":"ਰਣਜੀਤ ਸਿੰਘ ਮਗਰੋਂ ਲਾਹੌਰ ਦੀ ਗੱਦੀ ਉੱਤੇ ਬੈਠਣ ਵਾਲੇ ਇਨ੍ਹਾਂ ਹਾਕਮਾਂ ਦਾ ਸਹੀ ਸਮਾਂ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?","options":["ਦਲੀਪ ਸਿੰਘ → ਸ਼ੇਰ ਸਿੰਘ → ਖੜਕ ਸਿੰਘ","ਖੜਕ ਸਿੰਘ → ਦਲੀਪ ਸਿੰਘ → ਸ਼ੇਰ ਸਿੰਘ","ਸ਼ੇਰ ਸਿੰਘ → ਖੜਕ ਸਿੰਘ → ਦਲੀਪ ਸਿੰਘ","ਖੜਕ ਸਿੰਘ → ਸ਼ੇਰ ਸਿੰਘ → ਦਲੀਪ ਸਿੰਘ"],"explanation":"ਖੜਕ ਸਿੰਘ 1839 ਵਿੱਚ, ਸ਼ੇਰ ਸਿੰਘ 1841 ਵਿੱਚ ਤੇ ਦਲੀਪ ਸਿੰਘ 1843 ਵਿੱਚ ਗੱਦੀ ਉੱਤੇ ਬੈਠੇ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/the-british-and-sikhs-1849-1947/anglo-sikh-war-1/
  G("PGK-001-GAP-582","angloSikhWars","Medium",0,
    {"stem":"Who led the Sikh attack at Mudki in December 1845?","options":["Lal Singh","Ranjodh Singh Majithia","Sher Singh Attariwala","Sham Singh Attariwala"],"explanation":"Lal Singh led the attack at Mudki. Ranjodh Singh Majithia later commanded the Sikh force at Aliwal."},
    {"stem":"दिसंबर 1845 में मुदकी में सिखों के हमले का नेतृत्व किसने किया?","options":["लाल सिंह","रणजोध सिंह मजीठिया","शेर सिंह अटारीवाला","शाम सिंह अटारीवाला"],"explanation":"मुदकी में लाल सिंह ने हमले का नेतृत्व किया। बाद में अलीवाल में रणजोध सिंह मजीठिया ने सिख सेना की कमान सँभाली।"},
    {"stem":"ਦਸੰਬਰ 1845 ਵਿੱਚ ਮੁੱਦਕੀ ਵਿਖੇ ਸਿੱਖਾਂ ਦੇ ਹਮਲੇ ਦੀ ਅਗਵਾਈ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਲਾਲ ਸਿੰਘ","ਰਣਜੋਧ ਸਿੰਘ ਮਜੀਠੀਆ","ਸ਼ੇਰ ਸਿੰਘ ਅਟਾਰੀਵਾਲਾ","ਸ਼ਾਮ ਸਿੰਘ ਅਟਾਰੀਵਾਲਾ"],"explanation":"ਮੁੱਦਕੀ ਵਿੱਚ ਲਾਲ ਸਿੰਘ ਨੇ ਹਮਲੇ ਦੀ ਅਗਵਾਈ ਕੀਤੀ। ਬਾਅਦ ਵਿੱਚ ਅਲੀਵਾਲ ਵਿਖੇ ਰਣਜੋਧ ਸਿੰਘ ਮਜੀਠੀਆ ਨੇ ਸਿੱਖ ਫ਼ੌਜ ਦੀ ਕਮਾਨ ਸੰਭਾਲੀ।"}),
  // https://www.thesikhencyclopedia.com/smith-sir-harry-george-wakelyn/
  G("PGK-001-GAP-583","angloSikhWars","Hard",3,
    {"stem":"Where did Ranjodh Singh Majithia cross the Sutlej in January 1846 to threaten Ludhiana?","options":["Ropar","Hussainiwala","Harike","Phillaur"],"explanation":"The crossing at Phillaur put British communications near Ludhiana at risk. Harry Smith was sent to the area."},
    {"stem":"जनवरी 1846 में लुधियाना की ओर बढ़ने के लिए रणजोध सिंह मजीठिया ने सतलुज कहाँ पार किया?","options":["रोपड़","हुसैनीवाला","हरिके","फिल्लौर"],"explanation":"फिल्लौर में सतलुज पार करने से लुधियाना के पास अंग्रेज़ों के संपर्क मार्ग खतरे में पड़ गए। हैरी स्मिथ को वहाँ भेजा गया।"},
    {"stem":"ਜਨਵਰੀ 1846 ਵਿੱਚ ਲੁਧਿਆਣੇ ਵੱਲ ਵਧਣ ਲਈ ਰਣਜੋਧ ਸਿੰਘ ਮਜੀਠੀਆ ਨੇ ਸਤਲੁਜ ਕਿੱਥੇ ਪਾਰ ਕੀਤਾ?","options":["ਰੋਪੜ","ਹੁਸੈਨੀਵਾਲਾ","ਹਰੀਕੇ","ਫਿਲੌਰ"],"explanation":"ਫਿਲੌਰ ਵਿਖੇ ਸਤਲੁਜ ਪਾਰ ਕਰਨ ਨਾਲ ਲੁਧਿਆਣੇ ਨੇੜੇ ਅੰਗਰੇਜ਼ਾਂ ਦੇ ਸੰਪਰਕ ਰਾਹ ਖ਼ਤਰੇ ਵਿੱਚ ਪੈ ਗਏ। ਹੈਰੀ ਸਮਿੱਥ ਨੂੰ ਉੱਥੇ ਭੇਜਿਆ ਗਿਆ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/european-adventurers-scholars-and-officials/smith-sir-harry-george-wakelyn/
  G("PGK-001-GAP-584","angloSikhWars","Medium",1,
    {"stem":"Where did Ranjodh Singh intercept Harry Smith before the Battle of Aliwal?","options":["Sobraon","Baddowal","Mudki","Chillianwala"],"explanation":"The encounter at Baddowal on 21 January 1846 preceded Aliwal by one week."},
    {"stem":"अलीवाल की लड़ाई से पहले रणजोध सिंह ने हैरी स्मिथ का रास्ता कहाँ रोका?","options":["सभरांव","बद्दोवाल","मुदकी","चिलियाँवाला"],"explanation":"बद्दोवाल की मुठभेड़ 21 जनवरी 1846 को हुई। इसके एक सप्ताह बाद अलीवाल की लड़ाई हुई।"},
    {"stem":"ਅਲੀਵਾਲ ਦੀ ਲੜਾਈ ਤੋਂ ਪਹਿਲਾਂ ਰਣਜੋਧ ਸਿੰਘ ਨੇ ਹੈਰੀ ਸਮਿੱਥ ਦਾ ਰਾਹ ਕਿੱਥੇ ਰੋਕਿਆ?","options":["ਸਭਰਾਵਾਂ","ਬੱਦੋਵਾਲ","ਮੁੱਦਕੀ","ਚਿੱਲਿਆਂਵਾਲਾ"],"explanation":"ਬੱਦੋਵਾਲ ਦੀ ਝੜਪ 21 ਜਨਵਰੀ 1846 ਨੂੰ ਹੋਈ। ਇਕ ਹਫ਼ਤੇ ਬਾਅਦ ਅਲੀਵਾਲ ਦੀ ਲੜਾਈ ਹੋਈ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/sham-singh-atarlvala/
  G("PGK-001-GAP-585","angloSikhWars","Easy",3,
    {"stem":"In which battle of the First Anglo-Sikh War did Sardar Sham Singh Attariwala fall fighting?","options":["Aliwal","Mudki","Ferozeshah","Sobraon"],"explanation":"Sham Singh Attariwala fought at Sobraon on 10 February 1846. Sikh accounts recall his white dress and white horse."},
    {"stem":"पहले अंग्रेज़-सिख युद्ध की किस लड़ाई में सरदार शाम सिंह अटारीवाला शहीद हुए?","options":["अलीवाल","मुदकी","फिरोज़शाह","सभरांव"],"explanation":"शाम सिंह अटारीवाला 10 फ़रवरी 1846 को सभरांव में लड़े। उनके सफ़ेद कपड़ों और सफ़ेद घोड़े का भी वर्णन मिलता है।"},
    {"stem":"ਪਹਿਲੀ ਅੰਗਰੇਜ਼-ਸਿੱਖ ਜੰਗ ਦੀ ਕਿਹੜੀ ਲੜਾਈ ਵਿੱਚ ਸਰਦਾਰ ਸ਼ਾਮ ਸਿੰਘ ਅਟਾਰੀਵਾਲਾ ਸ਼ਹੀਦ ਹੋਏ?","options":["ਅਲੀਵਾਲ","ਮੁੱਦਕੀ","ਫ਼ਿਰੋਜ਼ਸ਼ਾਹ","ਸਭਰਾਵਾਂ"],"explanation":"ਸ਼ਾਮ ਸਿੰਘ ਅਟਾਰੀਵਾਲਾ 10 ਫ਼ਰਵਰੀ 1846 ਨੂੰ ਸਭਰਾਵਾਂ ਵਿਖੇ ਲੜੇ। ਉਨ੍ਹਾਂ ਦੇ ਚਿੱਟੇ ਬਾਣੇ ਤੇ ਚਿੱਟੇ ਘੋੜੇ ਦਾ ਵੀ ਜ਼ਿਕਰ ਮਿਲਦਾ ਹੈ।"}),
  // https://www.nam.ac.uk/explore/first-sikh-war
  G("PGK-001-GAP-586","angloSikhWars","Medium",1,
    {"stem":"Why was the loss of the bridge at Sobraon so serious for the Sikh army?","options":["It isolated the garrison at Multan","It cut off the main retreat across the Sutlej","It prevented a crossing of the Jhelum","It blocked the road from Delhi to Agra"],"explanation":"The Sikh position depended on a bridge across the Sutlej. Its loss trapped many soldiers on the battlefield side."},
    {"stem":"सभरांव में पुल टूटने से सिख सेना को इतना नुकसान क्यों हुआ?","options":["मुल्तान की छावनी का संपर्क टूट गया","सतलुज पार करके लौटने का मुख्य रास्ता कट गया","झेलम पार करना असंभव हो गया","दिल्ली से आगरा का रास्ता बंद हो गया"],"explanation":"सिख सेना की वापसी सतलुज के पुल पर निर्भर थी। पुल टूटने से बहुत से सैनिक युद्ध के मैदान की ओर ही फँस गए।"},
    {"stem":"ਸਭਰਾਵਾਂ ਵਿੱਚ ਪੁਲ ਟੁੱਟਣ ਨਾਲ ਸਿੱਖ ਫ਼ੌਜ ਨੂੰ ਇੰਨਾ ਨੁਕਸਾਨ ਕਿਉਂ ਹੋਇਆ?","options":["ਮੁਲਤਾਨ ਦੀ ਛਾਉਣੀ ਨਾਲ ਸੰਪਰਕ ਟੁੱਟ ਗਿਆ","ਸਤਲੁਜ ਪਾਰ ਕਰ ਕੇ ਮੁੜਨ ਦਾ ਮੁੱਖ ਰਾਹ ਕੱਟਿਆ ਗਿਆ","ਜਿਹਲਮ ਪਾਰ ਕਰਨਾ ਅਸੰਭਵ ਹੋ ਗਿਆ","ਦਿੱਲੀ ਤੋਂ ਆਗਰੇ ਦਾ ਰਾਹ ਬੰਦ ਹੋ ਗਿਆ"],"explanation":"ਸਿੱਖ ਫ਼ੌਜ ਦੀ ਵਾਪਸੀ ਸਤਲੁਜ ਦੇ ਪੁਲ ਉੱਤੇ ਨਿਰਭਰ ਸੀ। ਪੁਲ ਟੁੱਟਣ ਨਾਲ ਕਈ ਸਿਪਾਹੀ ਜੰਗ ਦੇ ਮੈਦਾਨ ਵਾਲੇ ਪਾਸੇ ਹੀ ਫਸ ਗਏ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/https/wwwthesikhencyclopediacom/the-british-and-sikhs-1849-1947/anglo-sikh-treaties/
  G("PGK-001-GAP-587","angloSikhWars","Medium",0,
    {"stem":"What total war indemnity did the British demand from the Lahore Darbar under the Treaty of Lahore of March 1846?","options":["₹1.5 crore","₹75 lakh","₹2 crore","₹50 lakh"],"explanation":"The demand was ₹1.5 crore. The separate payment of ₹75 lakh by Gulab Singh belonged to the Treaty of Amritsar."},
    {"stem":"मार्च 1846 की लाहौर संधि में अंग्रेज़ों ने लाहौर दरबार से युद्ध के हर्जाने के रूप में कुल कितनी राशि माँगी?","options":["₹1.5 करोड़","₹75 लाख","₹2 करोड़","₹50 लाख"],"explanation":"कुल माँग ₹1.5 करोड़ थी। गुलाब सिंह से ₹75 लाख लेने की शर्त अलग से अमृतसर की संधि में थी।"},
    {"stem":"ਮਾਰਚ 1846 ਦੀ ਲਾਹੌਰ ਸੰਧੀ ਵਿੱਚ ਅੰਗਰੇਜ਼ਾਂ ਨੇ ਲਾਹੌਰ ਦਰਬਾਰ ਤੋਂ ਜੰਗ ਦੇ ਹਰਜਾਨੇ ਵਜੋਂ ਕੁੱਲ ਕਿੰਨੀ ਰਕਮ ਮੰਗੀ?","options":["₹1.5 ਕਰੋੜ","₹75 ਲੱਖ","₹2 ਕਰੋੜ","₹50 ਲੱਖ"],"explanation":"ਕੁੱਲ ਮੰਗ ₹1.5 ਕਰੋੜ ਸੀ। ਗੁਲਾਬ ਸਿੰਘ ਤੋਂ ₹75 ਲੱਖ ਲੈਣ ਦੀ ਸ਼ਰਤ ਵੱਖਰੀ ਅੰਮ੍ਰਿਤਸਰ ਸੰਧੀ ਵਿੱਚ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/hindu-bhagats-and-poets-and-punjabi-officials/lal-singh-raja
  G("PGK-001-GAP-588","angloSikhWars","Hard",2,
    {"stem":"Why was Raja Lal Singh tried after the Treaty of Amritsar of 1846?","options":["He occupied the Jalandhar Doab","He surrendered Multan without orders","He secretly opposed the transfer of Kashmir","He refused to recognise Duleep Singh"],"explanation":"Letters showed that Lal Singh had instructed Imamuddin to resist Gulab Singh’s takeover of Kashmir."},
    {"stem":"1846 की अमृतसर संधि के बाद राजा लाल सिंह पर मुकदमा क्यों चला?","options":["उन्होंने जालंधर दोआब पर कब्ज़ा कर लिया","उन्होंने बिना आदेश मुल्तान सौंप दिया","उन्होंने कश्मीर के हस्तांतरण का गुप्त विरोध किया","उन्होंने दलीप सिंह को मान्यता नहीं दी"],"explanation":"पत्रों से पता चला कि लाल सिंह ने इमामुद्दीन को कश्मीर पर गुलाब सिंह का अधिकार रोकने के लिए कहा था।"},
    {"stem":"1846 ਦੀ ਅੰਮ੍ਰਿਤਸਰ ਸੰਧੀ ਮਗਰੋਂ ਰਾਜਾ ਲਾਲ ਸਿੰਘ ਉੱਤੇ ਮੁਕੱਦਮਾ ਕਿਉਂ ਚੱਲਿਆ?","options":["ਉਨ੍ਹਾਂ ਨੇ ਜਲੰਧਰ ਦੁਆਬ ਉੱਤੇ ਕਬਜ਼ਾ ਕਰ ਲਿਆ","ਉਨ੍ਹਾਂ ਨੇ ਬਿਨਾਂ ਹੁਕਮ ਮੁਲਤਾਨ ਸੌਂਪ ਦਿੱਤਾ","ਉਨ੍ਹਾਂ ਨੇ ਕਸ਼ਮੀਰ ਸੌਂਪਣ ਦਾ ਗੁਪਤ ਵਿਰੋਧ ਕੀਤਾ","ਉਨ੍ਹਾਂ ਨੇ ਦਲੀਪ ਸਿੰਘ ਨੂੰ ਮਾਨਤਾ ਨਾ ਦਿੱਤੀ"],"explanation":"ਚਿੱਠੀਆਂ ਤੋਂ ਪਤਾ ਲੱਗਾ ਕਿ ਲਾਲ ਸਿੰਘ ਨੇ ਇਮਾਮੁੱਦੀਨ ਨੂੰ ਕਸ਼ਮੀਰ ਉੱਤੇ ਗੁਲਾਬ ਸਿੰਘ ਦਾ ਕਬਜ਼ਾ ਰੋਕਣ ਲਈ ਕਿਹਾ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/the-british-and-sikhs-1849-1947/anglo-sikh-treaty-4/
  G("PGK-001-GAP-589","angloSikhWars","Medium",0,
    {"stem":"How many members were on the Council of Regency set up under the Treaty of Bhairowal?","options":["8","10","7","5"],"explanation":"The eight members were to assist the British Resident in administering Lahore during Duleep Singh’s minority."},
    {"stem":"भैरोवाल की संधि के तहत बनी शासन परिषद में कितने सदस्य थे?","options":["8","10","7","5"],"explanation":"दलीप सिंह के नाबालिग होने के कारण आठ सदस्यों की परिषद को लाहौर के शासन में ब्रिटिश रेज़िडेंट की सहायता करनी थी।"},
    {"stem":"ਭੈਰੋਵਾਲ ਦੀ ਸੰਧੀ ਤਹਿਤ ਬਣੀ ਰਾਜ ਪ੍ਰਬੰਧਕ ਕੌਂਸਲ ਵਿੱਚ ਕਿੰਨੇ ਮੈਂਬਰ ਸਨ?","options":["8","10","7","5"],"explanation":"ਦਲੀਪ ਸਿੰਘ ਦੇ ਨਾਬਾਲਗ ਹੋਣ ਕਰਕੇ ਅੱਠ ਮੈਂਬਰਾਂ ਦੀ ਕੌਂਸਲ ਨੇ ਲਾਹੌਰ ਦੇ ਰਾਜ ਪ੍ਰਬੰਧ ਵਿੱਚ ਅੰਗਰੇਜ਼ ਰੈਜ਼ੀਡੈਂਟ ਦੀ ਮਦਦ ਕਰਨੀ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/the-british-and-sikhs-1849-1947/anglo-sikh-treaty-4/
  G("PGK-001-GAP-590","angloSikhWars","Hard",0,
    {"stem":"How much was the Lahore state required to pay each year for British troops under the Treaty of Bhairowal?","options":["₹22 lakh","₹25 lakh","₹50 lakh","₹12 lakh"],"explanation":"The annual military charge of ₹22 lakh was separate from the indemnity imposed in March 1846."},
    {"stem":"भैरोवाल की संधि के अनुसार लाहौर राज्य को ब्रिटिश सेना के खर्च के लिए हर साल कितनी राशि देनी थी?","options":["₹22 लाख","₹25 लाख","₹50 लाख","₹12 लाख"],"explanation":"सेना का ₹22 लाख का सालाना खर्च मार्च 1846 में तय किए गए युद्ध के हर्जाने से अलग था।"},
    {"stem":"ਭੈਰੋਵਾਲ ਦੀ ਸੰਧੀ ਅਨੁਸਾਰ ਲਾਹੌਰ ਰਾਜ ਨੇ ਅੰਗਰੇਜ਼ ਫ਼ੌਜ ਦੇ ਖ਼ਰਚੇ ਲਈ ਹਰ ਸਾਲ ਕਿੰਨੀ ਰਕਮ ਦੇਣੀ ਸੀ?","options":["₹22 ਲੱਖ","₹25 ਲੱਖ","₹50 ਲੱਖ","₹12 ਲੱਖ"],"explanation":"ਫ਼ੌਜ ਦਾ ₹22 ਲੱਖ ਦਾ ਸਾਲਾਨਾ ਖ਼ਰਚਾ ਮਾਰਚ 1846 ਵਿੱਚ ਤੈਅ ਹੋਏ ਜੰਗ ਦੇ ਹਰਜਾਨੇ ਤੋਂ ਵੱਖਰਾ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/european-adventurers-scholars-and-officials/agnew-patrick-alexander-vans/
  G("PGK-001-GAP-591","angloSikhWars","Medium",2,
    {"stem":"Which two British officers were killed at Multan in April 1848?","options":["Herbert Edwardes and John Nicholson","Henry Lawrence and James Abbott","Vans Agnew and William Anderson","Hugh Gough and Walter Gilbert"],"explanation":"Agnew and Anderson had gone to oversee the transfer of authority from Diwan Mulraj at Multan."},
    {"stem":"अप्रैल 1848 में मुल्तान में किन दो ब्रिटिश अधिकारियों की हत्या हुई?","options":["हर्बर्ट एडवर्ड्स और जॉन निकलसन","हेनरी लॉरेंस और जेम्स एबट","वैंस एग्न्यू और विलियम एंडरसन","ह्यू गफ़ और वॉल्टर गिल्बर्ट"],"explanation":"एग्न्यू और एंडरसन मुल्तान में दीवान मूलराज से प्रभार लेने की प्रक्रिया की देखरेख के लिए गए थे।"},
    {"stem":"ਅਪਰੈਲ 1848 ਵਿੱਚ ਮੁਲਤਾਨ ਵਿਖੇ ਕਿਹੜੇ ਦੋ ਅੰਗਰੇਜ਼ ਅਫ਼ਸਰਾਂ ਦਾ ਕਤਲ ਹੋਇਆ?","options":["ਹਰਬਰਟ ਐਡਵਰਡਜ਼ ਤੇ ਜੌਨ ਨਿਕਲਸਨ","ਹੈਨਰੀ ਲਾਰੈਂਸ ਤੇ ਜੇਮਜ਼ ਐਬਟ","ਵੈਨਸ ਐਗਨਿਊ ਤੇ ਵਿਲੀਅਮ ਐਂਡਰਸਨ","ਹਿਊ ਗਫ਼ ਤੇ ਵਾਲਟਰ ਗਿਲਬਰਟ"],"explanation":"ਐਗਨਿਊ ਤੇ ਐਂਡਰਸਨ ਮੁਲਤਾਨ ਵਿੱਚ ਦੀਵਾਨ ਮੂਲ ਰਾਜ ਤੋਂ ਚਾਰਜ ਲੈਣ ਦੀ ਕਾਰਵਾਈ ਦੀ ਨਿਗਰਾਨੀ ਲਈ ਗਏ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/european-adventurers-scholars-and-officials/agnew-patrick-alexander-vans/
  G("PGK-001-GAP-592","angloSikhWars","Hard",0,
    {"stem":"Who was appointed to take charge of Multan after Diwan Mulraj resigned in 1848?","options":["Kahan Singh","Chattar Singh","Tej Singh","Sher Singh"],"explanation":"Kahan Singh went to Multan with Vans Agnew and William Anderson to take over the administration."},
    {"stem":"1848 में दीवान मूलराज के इस्तीफ़े के बाद मुल्तान का प्रभार किसे सौंपने का निर्णय हुआ?","options":["काहन सिंह","चतर सिंह","तेज सिंह","शेर सिंह"],"explanation":"काहन सिंह प्रभार लेने के लिए वैंस एग्न्यू और विलियम एंडरसन के साथ मुल्तान गए थे।"},
    {"stem":"1848 ਵਿੱਚ ਦੀਵਾਨ ਮੂਲ ਰਾਜ ਦੇ ਅਸਤੀਫ਼ੇ ਮਗਰੋਂ ਮੁਲਤਾਨ ਦਾ ਪ੍ਰਬੰਧ ਕਿਸ ਨੂੰ ਸੌਂਪਣ ਦਾ ਫ਼ੈਸਲਾ ਹੋਇਆ?","options":["ਕਾਹਨ ਸਿੰਘ","ਚਤਰ ਸਿੰਘ","ਤੇਜ ਸਿੰਘ","ਸ਼ੇਰ ਸਿੰਘ"],"explanation":"ਕਾਹਨ ਸਿੰਘ ਚਾਰਜ ਲੈਣ ਲਈ ਵੈਨਸ ਐਗਨਿਊ ਤੇ ਵਿਲੀਅਮ ਐਂਡਰਸਨ ਨਾਲ ਮੁਲਤਾਨ ਗਏ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/european-adventurers-scholars-and-officials/abbott-sir-james/
  G("PGK-001-GAP-593","angloSikhWars","Medium",0,
    {"stem":"Which province was Chattar Singh Attariwala governing when he clashed with James Abbott in 1848?","options":["Hazara","Peshawar","Multan","Kashmir"],"explanation":"Abbott was the British Resident’s assistant in Hazara. His dispute with Chattar Singh widened the conflict."},
    {"stem":"1848 में जेम्स एबट से विवाद के समय चतर सिंह अटारीवाला किस प्रांत के गवर्नर थे?","options":["हज़ारा","पेशावर","मुल्तान","कश्मीर"],"explanation":"एबट हज़ारा में ब्रिटिश रेज़िडेंट के सहायक थे। चतर सिंह से उनके विवाद के कारण संघर्ष और फैल गया।"},
    {"stem":"1848 ਵਿੱਚ ਜੇਮਜ਼ ਐਬਟ ਨਾਲ ਵਿਵਾਦ ਵੇਲੇ ਚਤਰ ਸਿੰਘ ਅਟਾਰੀਵਾਲਾ ਕਿਹੜੇ ਸੂਬੇ ਦੇ ਗਵਰਨਰ ਸਨ?","options":["ਹਜ਼ਾਰਾ","ਪਿਸ਼ਾਵਰ","ਮੁਲਤਾਨ","ਕਸ਼ਮੀਰ"],"explanation":"ਐਬਟ ਹਜ਼ਾਰੇ ਵਿੱਚ ਅੰਗਰੇਜ਼ ਰੈਜ਼ੀਡੈਂਟ ਦੇ ਸਹਾਇਕ ਸਨ। ਚਤਰ ਸਿੰਘ ਨਾਲ ਉਨ੍ਹਾਂ ਦੇ ਵਿਵਾਦ ਕਾਰਨ ਟਕਰਾਅ ਹੋਰ ਵਧ ਗਿਆ।"}),
  // https://www.thesikhencyclopedia.com/anglo-sikh-war-ii/
  G("PGK-001-GAP-594","angloSikhWars","Easy",1,
    {"stem":"On which river was the Battle of Ramnagar fought in November 1848?","options":["Ravi","Chenab","Beas","Sutlej"],"explanation":"The rival forces faced each other across the Chenab near Ramnagar during the Second Anglo-Sikh War."},
    {"stem":"नवंबर 1848 में रामनगर की लड़ाई किस नदी के किनारे हुई?","options":["रावी","चिनाब","ब्यास","सतलुज"],"explanation":"दूसरे अंग्रेज़-सिख युद्ध में रामनगर के पास चिनाब के दोनों किनारों पर विरोधी सेनाएँ आमने-सामने थीं।"},
    {"stem":"ਨਵੰਬਰ 1848 ਵਿੱਚ ਰਾਮਨਗਰ ਦੀ ਲੜਾਈ ਕਿਹੜੇ ਦਰਿਆ ਦੇ ਕੰਢੇ ਹੋਈ?","options":["ਰਾਵੀ","ਝਨਾਂ","ਬਿਆਸ","ਸਤਲੁਜ"],"explanation":"ਦੂਜੀ ਅੰਗਰੇਜ਼-ਸਿੱਖ ਜੰਗ ਵਿੱਚ ਰਾਮਨਗਰ ਨੇੜੇ ਝਨਾਂ ਦੇ ਦੋਵਾਂ ਕੰਢਿਆਂ ਉੱਤੇ ਵਿਰੋਧੀ ਫ਼ੌਜਾਂ ਆਹਮੋ-ਸਾਹਮਣੇ ਸਨ।"}),
  // https://www.nam.ac.uk/explore/second-sikh-war
  G("PGK-001-GAP-595","angloSikhWars","Medium",0,
    {"stem":"Which Sikh commander faced Hugh Gough at Chillianwala in January 1849?","options":["Sher Singh Attariwala","Ranjodh Singh Majithia","Lal Singh","Sham Singh Attariwala"],"explanation":"Gough attacked Sher Singh before Chattar Singh’s troops could join him. Sham Singh had died at Sobraon in 1846."},
    {"stem":"जनवरी 1849 में चिलियाँवाला में ह्यू गफ़ का सामना किस सिख सेनापति ने किया?","options":["शेर सिंह अटारीवाला","रणजोध सिंह मजीठिया","लाल सिंह","शाम सिंह अटारीवाला"],"explanation":"चतर सिंह की सेना के पहुँचने से पहले गफ़ ने शेर सिंह पर हमला किया। शाम सिंह 1846 में सभरांव में शहीद हो चुके थे।"},
    {"stem":"ਜਨਵਰੀ 1849 ਵਿੱਚ ਚਿੱਲਿਆਂਵਾਲਾ ਵਿਖੇ ਹਿਊ ਗਫ਼ ਦਾ ਮੁਕਾਬਲਾ ਕਿਹੜੇ ਸਿੱਖ ਸੈਨਾਪਤੀ ਨੇ ਕੀਤਾ?","options":["ਸ਼ੇਰ ਸਿੰਘ ਅਟਾਰੀਵਾਲਾ","ਰਣਜੋਧ ਸਿੰਘ ਮਜੀਠੀਆ","ਲਾਲ ਸਿੰਘ","ਸ਼ਾਮ ਸਿੰਘ ਅਟਾਰੀਵਾਲਾ"],"explanation":"ਚਤਰ ਸਿੰਘ ਦੀ ਫ਼ੌਜ ਪਹੁੰਚਣ ਤੋਂ ਪਹਿਲਾਂ ਗਫ਼ ਨੇ ਸ਼ੇਰ ਸਿੰਘ ਉੱਤੇ ਹਮਲਾ ਕੀਤਾ। ਸ਼ਾਮ ਸਿੰਘ 1846 ਵਿੱਚ ਸਭਰਾਵਾਂ ਵਿਖੇ ਸ਼ਹੀਦ ਹੋ ਚੁੱਕੇ ਸਨ।"}),
  // https://collection.nam.ac.uk/detail.php?acc=1971-02-33-182-1
  G("PGK-001-GAP-596","angloSikhWars","Medium",2,
    {"stem":"At Gujrat in 1849, which arm of the British army fought a prolonged duel before Gough ordered the infantry forward?","options":["Infantry","Cavalry","Artillery","Engineers"],"explanation":"The exchange of cannon fire lasted about two and a half hours before the infantry advanced."},
    {"stem":"1849 में गुजरात की लड़ाई में गफ़ के पैदल सेना को आगे बढ़ने का आदेश देने से पहले किस सैन्य शाखा ने लंबी गोलाबारी की?","options":["पैदल सेना","घुड़सवार सेना","तोपख़ाना","इंजीनियर दस्ता"],"explanation":"पैदल सेना के आगे बढ़ने से पहले लगभग ढाई घंटे तक दोनों ओर से तोपें चलीं।"},
    {"stem":"1849 ਵਿੱਚ ਗੁਜਰਾਤ ਦੀ ਲੜਾਈ ਵੇਲੇ ਗਫ਼ ਦੇ ਪੈਦਲ ਫ਼ੌਜ ਨੂੰ ਅੱਗੇ ਵਧਣ ਦਾ ਹੁਕਮ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜੀ ਫ਼ੌਜੀ ਸ਼ਾਖਾ ਨੇ ਲੰਮੀ ਗੋਲਾਬਾਰੀ ਕੀਤੀ?","options":["ਪੈਦਲ ਫ਼ੌਜ","ਘੋੜਸਵਾਰ ਫ਼ੌਜ","ਤੋਪਖ਼ਾਨਾ","ਇੰਜੀਨੀਅਰ ਦਸਤਾ"],"explanation":"ਪੈਦਲ ਫ਼ੌਜ ਦੇ ਅੱਗੇ ਵਧਣ ਤੋਂ ਪਹਿਲਾਂ ਕਰੀਬ ਢਾਈ ਘੰਟੇ ਦੋਵਾਂ ਪਾਸਿਆਂ ਤੋਂ ਤੋਪਾਂ ਚੱਲੀਆਂ।"}),
  // https://www.thesikhencyclopedia.com/gilbert-sir-walter-raleigh/
  G("PGK-001-GAP-597","angloSikhWars","Hard",1,
    {"stem":"To whom did Sher Singh and Chattar Singh formally surrender their swords near Rawalpindi in March 1849?","options":["Henry Hardinge","Walter Gilbert","Harry Smith","Hugh Gough"],"explanation":"Gilbert pursued the retreating forces after Gujrat and accepted the surrender near Rawalpindi."},
    {"stem":"मार्च 1849 में रावलपिंडी के पास शेर सिंह और चतर सिंह ने अपनी तलवारें किसे सौंपीं?","options":["हेनरी हार्डिंग","वॉल्टर गिल्बर्ट","हैरी स्मिथ","ह्यू गफ़"],"explanation":"गुजरात की लड़ाई के बाद गिल्बर्ट ने पीछे हट रही सेना का पीछा किया और रावलपिंडी के पास आत्मसमर्पण स्वीकार किया।"},
    {"stem":"ਮਾਰਚ 1849 ਵਿੱਚ ਰਾਵਲਪਿੰਡੀ ਨੇੜੇ ਸ਼ੇਰ ਸਿੰਘ ਤੇ ਚਤਰ ਸਿੰਘ ਨੇ ਆਪਣੀਆਂ ਤਲਵਾਰਾਂ ਕਿਸ ਨੂੰ ਸੌਂਪੀਆਂ?","options":["ਹੈਨਰੀ ਹਾਰਡਿੰਗ","ਵਾਲਟਰ ਗਿਲਬਰਟ","ਹੈਰੀ ਸਮਿੱਥ","ਹਿਊ ਗਫ਼"],"explanation":"ਗੁਜਰਾਤ ਦੀ ਲੜਾਈ ਮਗਰੋਂ ਗਿਲਬਰਟ ਨੇ ਪਿੱਛੇ ਹਟ ਰਹੀ ਫ਼ੌਜ ਦਾ ਪਿੱਛਾ ਕੀਤਾ। ਰਾਵਲਪਿੰਡੀ ਨੇੜੇ ਦੋਵਾਂ ਸਰਦਾਰਾਂ ਨੇ ਉਸ ਅੱਗੇ ਹਥਿਆਰ ਸੁੱਟੇ।"}),
  // https://www.thesikhencyclopedia.com/famous-women/jind-kaur-maharani/
  G("PGK-001-GAP-598","angloSikhWars","Medium",1,
    {"stem":"Which fort did Maharani Jind Kaur escape from before reaching Nepal in 1849?","options":["Gwalior","Chunar","Attock","Rohtas"],"explanation":"She escaped from Chunar Fort in disguise and reached Kathmandu in April 1849."},
    {"stem":"1849 में नेपाल पहुँचने से पहले महारानी जिंद कौर किस किले से निकली थीं?","options":["ग्वालियर","चुनार","अटक","रोहतास"],"explanation":"महारानी भेष बदलकर चुनार किले से निकलीं और अप्रैल 1849 में काठमांडू पहुँचीं।"},
    {"stem":"1849 ਵਿੱਚ ਨੇਪਾਲ ਪਹੁੰਚਣ ਤੋਂ ਪਹਿਲਾਂ ਮਹਾਰਾਣੀ ਜਿੰਦ ਕੌਰ ਕਿਹੜੇ ਕਿਲ੍ਹੇ ਵਿੱਚੋਂ ਨਿਕਲੀ ਸੀ?","options":["ਗਵਾਲੀਅਰ","ਚੁਨਾਰ","ਅਟਕ","ਰੋਹਤਾਸ"],"explanation":"ਮਹਾਰਾਣੀ ਭੇਸ ਬਦਲ ਕੇ ਚੁਨਾਰ ਦੇ ਕਿਲ੍ਹੇ ਵਿੱਚੋਂ ਨਿਕਲੀ ਤੇ ਅਪਰੈਲ 1849 ਵਿੱਚ ਕਾਠਮੰਡੂ ਪਹੁੰਚੀ।"}),
  // https://www.thesikhencyclopedia.com/duleep-singh-maharaja/
  G("PGK-001-GAP-599","angloSikhWars","Medium",2,
    {"stem":"Where was Duleep Singh sent to live in the North-Western Provinces after the annexation of Punjab?","options":["Bareilly","Agra","Fatehgarh","Meerut"],"explanation":"He lived at Fatehgarh in Farrukhabad district before going to England."},
    {"stem":"पंजाब के विलय के बाद दलीप सिंह को उत्तर-पश्चिमी प्रांत में कहाँ रहने के लिए भेजा गया?","options":["बरेली","आगरा","फ़तेहगढ़","मेरठ"],"explanation":"इंग्लैंड जाने से पहले वे फ़र्रुख़ाबाद ज़िले के फ़तेहगढ़ में रहे।"},
    {"stem":"ਪੰਜਾਬ ਨੂੰ ਅੰਗਰੇਜ਼ੀ ਰਾਜ ਵਿੱਚ ਮਿਲਾਉਣ ਮਗਰੋਂ ਦਲੀਪ ਸਿੰਘ ਨੂੰ ਉੱਤਰ-ਪੱਛਮੀ ਸੂਬੇ ਵਿੱਚ ਕਿੱਥੇ ਰਹਿਣ ਲਈ ਭੇਜਿਆ ਗਿਆ?","options":["ਬਰੇਲੀ","ਆਗਰਾ","ਫ਼ਤਿਹਗੜ੍ਹ","ਮੇਰਠ"],"explanation":"ਇੰਗਲੈਂਡ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਉਹ ਫ਼ਰੁਖ਼ਾਬਾਦ ਜ਼ਿਲ੍ਹੇ ਦੇ ਫ਼ਤਿਹਗੜ੍ਹ ਵਿੱਚ ਰਹੇ।"}),
  // https://www.thesikhencyclopedia.com/the-british-and-sikhs-1849-1947/board-of-administration/
  G("PGK-001-GAP-600","britishPunjab","Easy",1,
    {"stem":"Who headed the Board of Administration set up in Punjab immediately after annexation in 1849?","options":["Robert Montgomery","Henry Lawrence","Charles Mansel","John Lawrence"],"explanation":"Henry Lawrence presided over the three-member board. He handled defence and relations with the sardars."},
    {"stem":"1849 में पंजाब के विलय के तुरंत बाद बने प्रशासन बोर्ड के अध्यक्ष कौन थे?","options":["रॉबर्ट मोंटगोमरी","हेनरी लॉरेंस","चार्ल्स मैनसेल","जॉन लॉरेंस"],"explanation":"तीन सदस्यों के बोर्ड की अध्यक्षता हेनरी लॉरेंस ने की। रक्षा और सरदारों से संबंध उनके ज़िम्मे थे।"},
    {"stem":"1849 ਵਿੱਚ ਪੰਜਾਬ ਨੂੰ ਅੰਗਰੇਜ਼ੀ ਰਾਜ ਵਿੱਚ ਮਿਲਾਉਣ ਮਗਰੋਂ ਬਣੇ ਪ੍ਰਬੰਧਕੀ ਬੋਰਡ ਦਾ ਪ੍ਰਧਾਨ ਕੌਣ ਸੀ?","options":["ਰਾਬਰਟ ਮਾਂਟਗੁਮਰੀ","ਹੈਨਰੀ ਲਾਰੈਂਸ","ਚਾਰਲਸ ਮੈਨਸੈਲ","ਜੌਨ ਲਾਰੈਂਸ"],"explanation":"ਤਿੰਨ ਮੈਂਬਰੀ ਬੋਰਡ ਦੀ ਪ੍ਰਧਾਨਗੀ ਹੈਨਰੀ ਲਾਰੈਂਸ ਨੇ ਕੀਤੀ। ਰੱਖਿਆ ਤੇ ਸਰਦਾਰਾਂ ਨਾਲ ਸਬੰਧ ਉਨ੍ਹਾਂ ਦੇ ਜ਼ਿੰਮੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/the-british-and-sikhs-1849-1947/board-of-administration/
  G("PGK-001-GAP-601","britishPunjab","Medium",0,
    {"stem":"Which member of Punjab’s original Board of Administration is correctly matched with his responsibility?","options":["Charles Mansel — justice","Charles Mansel — relations with the sardars","John Lawrence — defence","Henry Lawrence — land settlement"],"explanation":"Mansel handled justice, John Lawrence supervised land settlement and Henry Lawrence dealt with defence."},
    {"stem":"पंजाब के पहले प्रशासन बोर्ड के किस सदस्य का काम सही दिया गया है?","options":["चार्ल्स मैनसेल — न्याय","चार्ल्स मैनसेल — सरदारों से संबंध","जॉन लॉरेंस — रक्षा","हेनरी लॉरेंस — भूमि बंदोबस्त"],"explanation":"मैनसेल न्याय, जॉन लॉरेंस भूमि बंदोबस्त और हेनरी लॉरेंस रक्षा का काम देखते थे।"},
    {"stem":"ਪੰਜਾਬ ਦੇ ਪਹਿਲੇ ਪ੍ਰਬੰਧਕੀ ਬੋਰਡ ਦੇ ਕਿਹੜੇ ਮੈਂਬਰ ਦਾ ਕੰਮ ਸਹੀ ਦਿੱਤਾ ਗਿਆ ਹੈ?","options":["ਚਾਰਲਸ ਮੈਨਸੈਲ — ਨਿਆਂ","ਚਾਰਲਸ ਮੈਨਸੈਲ — ਸਰਦਾਰਾਂ ਨਾਲ ਸਬੰਧ","ਜੌਨ ਲਾਰੈਂਸ — ਰੱਖਿਆ","ਹੈਨਰੀ ਲਾਰੈਂਸ — ਜ਼ਮੀਨ ਦਾ ਬੰਦੋਬਸਤ"],"explanation":"ਮੈਨਸੈਲ ਨਿਆਂ, ਜੌਨ ਲਾਰੈਂਸ ਜ਼ਮੀਨ ਦੇ ਬੰਦੋਬਸਤ ਤੇ ਹੈਨਰੀ ਲਾਰੈਂਸ ਰੱਖਿਆ ਦਾ ਕੰਮ ਵੇਖਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/lawrence-john-iaird-mair/
  G("PGK-001-GAP-602","britishPunjab","Medium",1,
    {"stem":"What office did John Lawrence assume when the Punjab Board of Administration was abolished in 1853?","options":["Chief Justice","Chief Commissioner","Lieutenant-Governor","Resident at Lahore"],"explanation":"In 1853 the board’s powers passed to a single Chief Commissioner, John Lawrence."},
    {"stem":"1853 में पंजाब का प्रशासन बोर्ड भंग होने पर जॉन लॉरेंस ने कौन सा पद सँभाला?","options":["मुख्य न्यायाधीश","मुख्य आयुक्त","उपराज्यपाल","लाहौर के रेज़िडेंट"],"explanation":"1853 में बोर्ड की शक्तियाँ एक अधिकारी को मिलीं। जॉन लॉरेंस मुख्य आयुक्त बने।"},
    {"stem":"1853 ਵਿੱਚ ਪੰਜਾਬ ਦਾ ਪ੍ਰਬੰਧਕੀ ਬੋਰਡ ਭੰਗ ਹੋਣ ਉੱਤੇ ਜੌਨ ਲਾਰੈਂਸ ਨੇ ਕਿਹੜਾ ਅਹੁਦਾ ਸੰਭਾਲਿਆ?","options":["ਮੁੱਖ ਜੱਜ","ਮੁੱਖ ਕਮਿਸ਼ਨਰ","ਲੈਫਟੀਨੈਂਟ ਗਵਰਨਰ","ਲਾਹੌਰ ਦਾ ਰੈਜ਼ੀਡੈਂਟ"],"explanation":"1853 ਵਿੱਚ ਬੋਰਡ ਦੇ ਅਧਿਕਾਰ ਇੱਕ ਅਫ਼ਸਰ ਨੂੰ ਮਿਲ ਗਏ। ਜੌਨ ਲਾਰੈਂਸ ਮੁੱਖ ਕਮਿਸ਼ਨਰ ਬਣੇ।"}),
  // https://indianexpress.com/article/india/india-others/the-black-hole/
  G("PGK-001-GAP-603","britishPunjab","Medium",2,
    {"stem":"The soldiers remembered at Ajnala’s Kalianwala Khuh in connection with the uprising of 1857 had rebelled at which cantonment?","options":["Ferozepur","Jalandhar","Mian Mir","Ambala"],"explanation":"The soldiers of the 26th Native Infantry left Mian Mir near Lahore and crossed the Ravi."},
    {"stem":"1857 के विद्रोह में अजनाला के कालियाँवाला खूह में याद किए जाने वाले सैनिकों ने किस छावनी में विद्रोह किया था?","options":["फ़िरोज़पुर","जालंधर","मियाँ मीर","अंबाला"],"explanation":"26वीं नेटिव इन्फैंट्री के सैनिक लाहौर के पास मियाँ मीर छावनी से निकले और रावी पार की।"},
    {"stem":"1857 ਦੇ ਵਿਦਰੋਹ ਵੇਲੇ ਅਜਨਾਲੇ ਦੇ ਕਾਲਿਆਂਵਾਲੇ ਖੂਹ ਨਾਲ ਸਬੰਧਤ ਸਿਪਾਹੀਆਂ ਨੇ ਕਿਹੜੀ ਛਾਉਣੀ ਵਿੱਚ ਬਗ਼ਾਵਤ ਕੀਤੀ ਸੀ?","options":["ਫ਼ਿਰੋਜ਼ਪੁਰ","ਜਲੰਧਰ","ਮੀਆਂ ਮੀਰ","ਅੰਬਾਲਾ"],"explanation":"26ਵੀਂ ਨੇਟਿਵ ਇਨਫੈਂਟਰੀ ਦੇ ਸਿਪਾਹੀ ਲਾਹੌਰ ਨੇੜੇ ਮੀਆਂ ਮੀਰ ਛਾਉਣੀ ਤੋਂ ਨਿਕਲੇ ਤੇ ਰਾਵੀ ਪਾਰ ਕੀਤੀ।"}),
  // https://www.pu.edu.pk/page/show/AboutUs.html
  G("PGK-001-GAP-604","britishPunjab","Easy",1,
    {"stem":"In which city was the University of the Punjab established in 1882?","options":["Amritsar","Lahore","Patiala","Chandigarh"],"explanation":"The university began in Lahore in undivided Punjab. Chandigarh was planned after Partition."},
    {"stem":"1882 में पंजाब विश्वविद्यालय की स्थापना किस शहर में हुई थी?","options":["अमृतसर","लाहौर","पटियाला","चंडीगढ़"],"explanation":"विश्वविद्यालय अविभाजित पंजाब के लाहौर में शुरू हुआ था। चंडीगढ़ की योजना विभाजन के बाद बनी।"},
    {"stem":"1882 ਵਿੱਚ ਪੰਜਾਬ ਯੂਨੀਵਰਸਿਟੀ ਦੀ ਸਥਾਪਨਾ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਹੋਈ ਸੀ?","options":["ਅੰਮ੍ਰਿਤਸਰ","ਲਾਹੌਰ","ਪਟਿਆਲਾ","ਚੰਡੀਗੜ੍ਹ"],"explanation":"ਯੂਨੀਵਰਸਿਟੀ ਅਣਵੰਡੇ ਪੰਜਾਬ ਦੇ ਲਾਹੌਰ ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਈ ਸੀ। ਚੰਡੀਗੜ੍ਹ ਦੀ ਯੋਜਨਾ ਵੰਡ ਤੋਂ ਬਾਅਦ ਬਣੀ।"}),
  // https://faisalabad.punjab.gov.pk/our-history
  G("PGK-001-GAP-605","britishPunjab","Medium",2,
    {"stem":"Which town, now called Faisalabad, developed as an agricultural market in the Lower Chenab canal colony?","options":["Campbellpur","Sargodha","Lyallpur","Montgomery"],"explanation":"Lyallpur was named after James Lyall. Canal irrigation helped the town grow into a market for farm produce."},
    {"stem":"निचली चिनाब नहर की कॉलोनी में कौन सा नगर कृषि मंडी के रूप में विकसित हुआ जिसे आज फ़ैसलाबाद कहते हैं?","options":["कैंपबेलपुर","सरगोधा","लायलपुर","मोंटगोमरी"],"explanation":"लायलपुर का नाम जेम्स लायल के नाम पर पड़ा। नहरी सिंचाई से यहाँ फ़सलों की मंडी विकसित हुई।"},
    {"stem":"ਹੇਠਲੀ ਝਨਾਂ ਨਹਿਰ ਦੀ ਕਾਲੋਨੀ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਹਿਰ ਖੇਤੀ ਉਪਜ ਦੀ ਮੰਡੀ ਵਜੋਂ ਵਿਕਸਿਤ ਹੋਇਆ ਜਿਸ ਨੂੰ ਅੱਜ ਫ਼ੈਸਲਾਬਾਦ ਕਹਿੰਦੇ ਹਨ?","options":["ਕੈਂਪਬੈਲਪੁਰ","ਸਰਗੋਧਾ","ਲਾਇਲਪੁਰ","ਮਾਂਟਗੁਮਰੀ"],"explanation":"ਲਾਇਲਪੁਰ ਦਾ ਨਾਂ ਜੇਮਜ਼ ਲਾਇਲ ਦੇ ਨਾਂ ਉੱਤੇ ਪਿਆ। ਨਹਿਰੀ ਸਿੰਚਾਈ ਨਾਲ ਇੱਥੇ ਫ਼ਸਲਾਂ ਦੀ ਮੰਡੀ ਵਿਕਸਿਤ ਹੋਈ।"}),
  // https://www.thesikhencyclopedia.com/suddh-singh/
  G("PGK-001-GAP-606","movements","Hard",1,
    {"stem":"What title did Baba Ram Singh give the regional deputies appointed to organise the Namdhari movement?","options":["Granthis","Subas","Masands","Mahants"],"explanation":"Baba Ram Singh appointed twenty-two subas to look after the work of the movement in different areas."},
    {"stem":"नामधारी आंदोलन को संगठित करने के लिए बाबा राम सिंह ने अलग-अलग क्षेत्रों में नियुक्त प्रतिनिधियों को क्या नाम दिया?","options":["ग्रंथी","सूबे","मसंद","महंत"],"explanation":"बाबा राम सिंह ने अलग-अलग क्षेत्रों में आंदोलन का काम सँभालने के लिए बाईस सूबे नियुक्त किए।"},
    {"stem":"ਨਾਮਧਾਰੀ ਲਹਿਰ ਨੂੰ ਜਥੇਬੰਦ ਕਰਨ ਲਈ ਬਾਬਾ ਰਾਮ ਸਿੰਘ ਨੇ ਵੱਖ-ਵੱਖ ਇਲਾਕਿਆਂ ਵਿੱਚ ਥਾਪੇ ਨੁਮਾਇੰਦਿਆਂ ਨੂੰ ਕੀ ਨਾਂ ਦਿੱਤਾ?","options":["ਗ੍ਰੰਥੀ","ਸੂਬੇ","ਮਸੰਦ","ਮਹੰਤ"],"explanation":"ਬਾਬਾ ਰਾਮ ਸਿੰਘ ਨੇ ਵੱਖ-ਵੱਖ ਇਲਾਕਿਆਂ ਵਿੱਚ ਲਹਿਰ ਦਾ ਕੰਮ ਸੰਭਾਲਣ ਲਈ ਬਾਈ ਸੂਬੇ ਥਾਪੇ।"}),
  // https://indianexpress.com/article/explained/explained-history/what-is-the-history-of-the-kuka-martyrs-day-9784916/lite/
  G("PGK-001-GAP-607","movements","Medium",3,
    {"stem":"Which Deputy Commissioner of Ludhiana ordered the execution of Kuka prisoners at Malerkotla on 17 January 1872?","options":["John Lawrence","Frederick Cooper","Michael O’Dwyer","Lambert Cowan"],"explanation":"Cowan ordered the execution of the first group of prisoners after the Malerkotla outbreak."},
    {"stem":"17 जनवरी 1872 को मलेरकोटला में कूका बंदियों को मृत्युदंड देने का आदेश लुधियाना के किस डिप्टी कमिश्नर ने दिया?","options":["जॉन लॉरेंस","फ़्रेडरिक कूपर","माइकल ओड्वायर","लैम्बर्ट कोवन"],"explanation":"मलेरकोटला की घटना के बाद कोवन ने बंदियों के पहले जत्थे को मृत्युदंड देने का आदेश दिया।"},
    {"stem":"17 ਜਨਵਰੀ 1872 ਨੂੰ ਮਲੇਰਕੋਟਲੇ ਵਿੱਚ ਕੂਕਾ ਕੈਦੀਆਂ ਨੂੰ ਮੌਤ ਦੀ ਸਜ਼ਾ ਦੇਣ ਦਾ ਹੁਕਮ ਲੁਧਿਆਣੇ ਦੇ ਕਿਹੜੇ ਡਿਪਟੀ ਕਮਿਸ਼ਨਰ ਨੇ ਦਿੱਤਾ?","options":["ਜੌਨ ਲਾਰੈਂਸ","ਫ਼ਰੈਡਰਿਕ ਕੂਪਰ","ਮਾਈਕਲ ਓਡਵਾਇਰ","ਲੈਂਬਰਟ ਕੋਵਨ"],"explanation":"ਮਲੇਰਕੋਟਲੇ ਦੀ ਘਟਨਾ ਮਗਰੋਂ ਕੋਵਨ ਨੇ ਕੈਦੀਆਂ ਦੇ ਪਹਿਲੇ ਜਥੇ ਨੂੰ ਮੌਤ ਦੀ ਸਜ਼ਾ ਦੇਣ ਦਾ ਹੁਕਮ ਦਿੱਤਾ।"}),
  // https://www.thesikhencyclopedia.com/khalsa-diwan-lahore/
  G("PGK-001-GAP-608","movements","Hard",2,
    {"stem":"Which weekly did Giani Ditt Singh develop into a major voice of the Khalsa Diwan Lahore?","options":["Kirti","Ghadar","Khalsa Akhbar","Khalsa Samachar"],"explanation":"Khalsa Akhbar began publication in 1886. Ditt Singh used it to promote the Lahore Diwan’s reform programme."},
    {"stem":"ज्ञानी दित्त सिंह ने किस साप्ताहिक को खालसा दीवान लाहौर के विचारों का प्रमुख माध्यम बनाया?","options":["किरती","ग़दर","खालसा अख़बार","खालसा समाचार"],"explanation":"खालसा अख़बार 1886 में शुरू हुआ। दित्त सिंह ने इसके ज़रिए लाहौर दीवान के सुधार कार्यक्रम का प्रचार किया।"},
    {"stem":"ਗਿਆਨੀ ਦਿੱਤ ਸਿੰਘ ਨੇ ਕਿਹੜੇ ਹਫ਼ਤਾਵਾਰੀ ਅਖ਼ਬਾਰ ਨੂੰ ਖ਼ਾਲਸਾ ਦੀਵਾਨ ਲਾਹੌਰ ਦੇ ਵਿਚਾਰਾਂ ਦਾ ਮੁੱਖ ਬੁਲਾਰਾ ਬਣਾਇਆ?","options":["ਕਿਰਤੀ","ਗ਼ਦਰ","ਖ਼ਾਲਸਾ ਅਖ਼ਬਾਰ","ਖ਼ਾਲਸਾ ਸਮਾਚਾਰ"],"explanation":"ਖ਼ਾਲਸਾ ਅਖ਼ਬਾਰ 1886 ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਇਆ। ਦਿੱਤ ਸਿੰਘ ਨੇ ਇਸ ਰਾਹੀਂ ਲਾਹੌਰ ਦੀਵਾਨ ਦੇ ਸੁਧਾਰ ਪ੍ਰੋਗਰਾਮ ਦਾ ਪ੍ਰਚਾਰ ਕੀਤਾ।"}),
  // https://indianexpress.com/article/explained/explained-recalling-pagri-sambhal-jatta-movement-and-what-connects-two-farmer-movements-in-punjab-separated-by-over-a-100-years-7094916/
  G("PGK-001-GAP-609","movements","Easy",0,
    {"stem":"Who wrote the song Pagri Sambhal Jatta that became a rallying cry for Punjab’s peasants in 1907?","options":["Banke Dayal","Lala Lajpat Rai","Ajit Singh","Kartar Singh Sarabha"],"explanation":"Banke Dayal edited Jhang Sial. His song gave the agitation its popular name."},
    {"stem":"1907 में पंजाब के किसानों की आवाज़ बने गीत ‘पगड़ी संभाल जट्टा’ को किसने लिखा?","options":["बाँके दयाल","लाला लाजपत राय","अजीत सिंह","करतार सिंह सराभा"],"explanation":"बाँके दयाल झंग सियाल के संपादक थे। उनके गीत से आंदोलन को इसका प्रचलित नाम मिला।"},
    {"stem":"1907 ਵਿੱਚ ਪੰਜਾਬ ਦੇ ਕਿਸਾਨਾਂ ਦੀ ਆਵਾਜ਼ ਬਣਿਆ ਗੀਤ ‘ਪੱਗੜੀ ਸੰਭਾਲ ਜੱਟਾ’ ਕਿਸ ਨੇ ਲਿਖਿਆ?","options":["ਬਾਂਕੇ ਦਿਆਲ","ਲਾਲਾ ਲਾਜਪਤ ਰਾਏ","ਅਜੀਤ ਸਿੰਘ","ਕਰਤਾਰ ਸਿੰਘ ਸਰਾਭਾ"],"explanation":"ਬਾਂਕੇ ਦਿਆਲ ਝੰਗ ਸਿਆਲ ਦੇ ਸੰਪਾਦਕ ਸਨ। ਉਨ੍ਹਾਂ ਦੇ ਗੀਤ ਤੋਂ ਹੀ ਲਹਿਰ ਦਾ ਨਾਂ ਪ੍ਰਚਲਿਤ ਹੋਇਆ।"}),
  // https://indianexpress.com/article/explained/explained-recalling-pagri-sambhal-jatta-movement-and-what-connects-two-farmer-movements-in-punjab-separated-by-over-a-100-years-7094916/
  G("PGK-001-GAP-610","movements","Medium",0,
    {"stem":"At which town’s peasant rally did Banke Dayal present Pagri Sambhal Jatta in 1907?","options":["Lyallpur","Lahore","Amritsar","Rawalpindi"],"explanation":"The rally took place at Lyallpur, a major centre of the canal colonies affected by the proposed changes."},
    {"stem":"1907 में बाँके दयाल ने किस शहर की किसान सभा में ‘पगड़ी संभाल जट्टा’ गीत पेश किया?","options":["लायलपुर","लाहौर","अमृतसर","रावलपिंडी"],"explanation":"सभा लायलपुर में हुई। यह प्रस्तावित बदलावों से प्रभावित नहरी कॉलोनियों का प्रमुख केंद्र था।"},
    {"stem":"1907 ਵਿੱਚ ਬਾਂਕੇ ਦਿਆਲ ਨੇ ਕਿਹੜੇ ਸ਼ਹਿਰ ਦੀ ਕਿਸਾਨ ਰੈਲੀ ਵਿੱਚ ‘ਪੱਗੜੀ ਸੰਭਾਲ ਜੱਟਾ’ ਗੀਤ ਪੇਸ਼ ਕੀਤਾ?","options":["ਲਾਇਲਪੁਰ","ਲਾਹੌਰ","ਅੰਮ੍ਰਿਤਸਰ","ਰਾਵਲਪਿੰਡੀ"],"explanation":"ਰੈਲੀ ਲਾਇਲਪੁਰ ਵਿੱਚ ਹੋਈ। ਇਹ ਤਜਵੀਜ਼ ਕੀਤੀਆਂ ਤਬਦੀਲੀਆਂ ਤੋਂ ਪ੍ਰਭਾਵਿਤ ਨਹਿਰੀ ਕਾਲੋਨੀਆਂ ਦਾ ਮੁੱਖ ਕੇਂਦਰ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/ghadr-movement/
  G("PGK-001-GAP-611","movements","Medium",0,
    {"stem":"Who served as general secretary and treasurer respectively in the early Ghadar organisation?","options":["Har Dayal and Kanshi Ram","Kartar Singh Sarabha and Sohan Singh Bhakna","Sohan Singh Bhakna and Har Dayal","Kanshi Ram and Har Dayal"],"explanation":"Sohan Singh Bhakna was president. Har Dayal handled the secretariat and Kanshi Ram managed the funds."},
    {"stem":"ग़दर संगठन के आरंभिक महासचिव और कोषाध्यक्ष क्रमशः कौन थे?","options":["हरदयाल और कांशी राम","करतार सिंह सराभा और सोहन सिंह भकना","सोहन सिंह भकना और हरदयाल","कांशी राम और हरदयाल"],"explanation":"सोहन सिंह भकना अध्यक्ष थे। हरदयाल महासचिव और कांशी राम कोषाध्यक्ष थे।"},
    {"stem":"ਗ਼ਦਰ ਜਥੇਬੰਦੀ ਦੇ ਪਹਿਲੇ ਜਨਰਲ ਸਕੱਤਰ ਤੇ ਖ਼ਜ਼ਾਨਚੀ ਕ੍ਰਮਵਾਰ ਕੌਣ ਸਨ?","options":["ਹਰਦਿਆਲ ਤੇ ਕਾਂਸ਼ੀ ਰਾਮ","ਕਰਤਾਰ ਸਿੰਘ ਸਰਾਭਾ ਤੇ ਸੋਹਣ ਸਿੰਘ ਭਕਨਾ","ਸੋਹਣ ਸਿੰਘ ਭਕਨਾ ਤੇ ਹਰਦਿਆਲ","ਕਾਂਸ਼ੀ ਰਾਮ ਤੇ ਹਰਦਿਆਲ"],"explanation":"ਸੋਹਣ ਸਿੰਘ ਭਕਨਾ ਪ੍ਰਧਾਨ ਸਨ। ਹਰਦਿਆਲ ਜਨਰਲ ਸਕੱਤਰ ਤੇ ਕਾਂਸ਼ੀ ਰਾਮ ਖ਼ਜ਼ਾਨਚੀ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/ghadr-movement/
  G("PGK-001-GAP-612","movements","Medium",0,
    {"stem":"In which order did the first Urdu and Punjabi editions of Ghadar appear?","options":["Urdu first, Punjabi a few weeks later","Punjabi first, then Urdu","Both on the same day","Urdu first, Punjabi after the Great War"],"explanation":"The first Urdu issue appeared in November 1913. The Punjabi edition followed a few weeks later."},
    {"stem":"ग़दर के उर्दू और पंजाबी संस्करण पहली बार किस क्रम में निकले?","options":["पहले उर्दू, कुछ सप्ताह बाद पंजाबी","पहले पंजाबी, फिर उर्दू","दोनों एक ही दिन","पहले उर्दू, पंजाबी प्रथम विश्व युद्ध के बाद"],"explanation":"उर्दू का पहला अंक नवंबर 1913 में निकला। कुछ सप्ताह बाद पंजाबी संस्करण भी आने लगा।"},
    {"stem":"ਗ਼ਦਰ ਦੇ ਉਰਦੂ ਤੇ ਪੰਜਾਬੀ ਅੰਕ ਪਹਿਲੀ ਵਾਰ ਕਿਸ ਕ੍ਰਮ ਵਿੱਚ ਛਪੇ?","options":["ਪਹਿਲਾਂ ਉਰਦੂ, ਕੁਝ ਹਫ਼ਤਿਆਂ ਬਾਅਦ ਪੰਜਾਬੀ","ਪਹਿਲਾਂ ਪੰਜਾਬੀ, ਫਿਰ ਉਰਦੂ","ਦੋਵੇਂ ਇੱਕੋ ਦਿਨ","ਪਹਿਲਾਂ ਉਰਦੂ, ਪੰਜਾਬੀ ਪਹਿਲੀ ਸੰਸਾਰ ਜੰਗ ਮਗਰੋਂ"],"explanation":"ਉਰਦੂ ਦਾ ਪਹਿਲਾ ਅੰਕ ਨਵੰਬਰ 1913 ਵਿੱਚ ਛਪਿਆ। ਕੁਝ ਹਫ਼ਤਿਆਂ ਮਗਰੋਂ ਪੰਜਾਬੀ ਅੰਕ ਵੀ ਛਪਣ ਲੱਗਾ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/kartar-singh-sarabha/
  G("PGK-001-GAP-613","movements","Medium",1,
    {"stem":"Which task did Kartar Singh Sarabha undertake at the Ghadar press in San Francisco?","options":["Chartering the Komagata Maru","Printing the Gurmukhi edition","Managing the party treasury","Representing passengers in a Canadian court"],"explanation":"Sarabha helped print the Gurmukhi edition and also contributed patriotic poems and articles."},
    {"stem":"सैन फ़्रांसिस्को के ग़दर प्रेस में करतार सिंह सराभा ने कौन सा काम सँभाला?","options":["कोमागाटा मारू जहाज़ किराए पर लेना","गुरमुखी संस्करण की छपाई","पार्टी के कोष का प्रबंध","कनाडा की अदालत में यात्रियों की पैरवी"],"explanation":"सराभा गुरमुखी संस्करण छापते थे और उसके लिए देशभक्ति की कविताएँ व लेख भी लिखते थे।"},
    {"stem":"ਸੈਨ ਫ਼ਰਾਂਸਿਸਕੋ ਦੇ ਗ਼ਦਰ ਪ੍ਰੈੱਸ ਵਿੱਚ ਕਰਤਾਰ ਸਿੰਘ ਸਰਾਭਾ ਨੇ ਕਿਹੜਾ ਕੰਮ ਸੰਭਾਲਿਆ?","options":["ਕਾਮਾਗਾਟਾ ਮਾਰੂ ਜਹਾਜ਼ ਕਿਰਾਏ ਉੱਤੇ ਲੈਣਾ","ਗੁਰਮੁਖੀ ਅੰਕ ਦੀ ਛਪਾਈ","ਪਾਰਟੀ ਦੇ ਖ਼ਜ਼ਾਨੇ ਦਾ ਪ੍ਰਬੰਧ","ਕੈਨੇਡਾ ਦੀ ਅਦਾਲਤ ਵਿੱਚ ਮੁਸਾਫ਼ਰਾਂ ਦੀ ਪੈਰਵੀ"],"explanation":"ਸਰਾਭਾ ਗੁਰਮੁਖੀ ਅੰਕ ਛਾਪਦੇ ਸਨ ਤੇ ਉਸ ਲਈ ਦੇਸ਼ ਭਗਤੀ ਦੀਆਂ ਕਵਿਤਾਵਾਂ ਤੇ ਲੇਖ ਵੀ ਲਿਖਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/the-british-and-sikhs-1849-1947/komagata-maru/
  G("PGK-001-GAP-614","movements","Medium",1,
    {"stem":"From which port did the Komagata Maru begin its voyage to Canada under Gurdit Singh in 1914?","options":["Singapore","Hong Kong","Shanghai","Yokohama"],"explanation":"The chartered ship sailed from Hong Kong and called at other Asian ports before reaching Vancouver."},
    {"stem":"1914 में गुरदित सिंह के नेतृत्व में कोमागाटा मारू ने कनाडा की यात्रा किस बंदरगाह से शुरू की?","options":["सिंगापुर","हांगकांग","शंघाई","योकोहामा"],"explanation":"जहाज़ हांगकांग से चला और एशिया की अन्य बंदरगाहों पर रुकते हुए वैंकूवर पहुँचा।"},
    {"stem":"1914 ਵਿੱਚ ਗੁਰਦਿੱਤ ਸਿੰਘ ਦੀ ਅਗਵਾਈ ਹੇਠ ਕਾਮਾਗਾਟਾ ਮਾਰੂ ਨੇ ਕੈਨੇਡਾ ਦਾ ਸਫ਼ਰ ਕਿਹੜੀ ਬੰਦਰਗਾਹ ਤੋਂ ਸ਼ੁਰੂ ਕੀਤਾ?","options":["ਸਿੰਗਾਪੁਰ","ਹਾਂਗਕਾਂਗ","ਸ਼ੰਘਾਈ","ਯੋਕੋਹਾਮਾ"],"explanation":"ਜਹਾਜ਼ ਹਾਂਗਕਾਂਗ ਤੋਂ ਚੱਲਿਆ ਤੇ ਏਸ਼ੀਆ ਦੀਆਂ ਹੋਰ ਬੰਦਰਗਾਹਾਂ ਉੱਤੇ ਰੁਕਦਾ ਹੋਇਆ ਵੈਨਕੂਵਰ ਪਹੁੰਚਿਆ।"}),
  // https://www.canada.ca/en/parks-canada/news/2016/08/the-komagata-maru-incident-of-1914.html
  G("PGK-001-GAP-615","movements","Easy",2,
    {"stem":"How many passengers were aboard the Komagata Maru when it reached Vancouver in May 1914?","options":["426","326","376","396"],"explanation":"The ship arrived on 23 May with 376 passengers. Most were denied entry into Canada."},
    {"stem":"मई 1914 में वैंकूवर पहुँचने पर कोमागाटा मारू में कितने यात्री थे?","options":["426","326","376","396"],"explanation":"जहाज़ 23 मई को 376 यात्रियों के साथ वैंकूवर पहुँचा। अधिकांश को कनाडा में प्रवेश नहीं मिला।"},
    {"stem":"ਮਈ 1914 ਵਿੱਚ ਵੈਨਕੂਵਰ ਪਹੁੰਚਣ ਵੇਲੇ ਕਾਮਾਗਾਟਾ ਮਾਰੂ ਜਹਾਜ਼ ਵਿੱਚ ਕਿੰਨੇ ਮੁਸਾਫ਼ਰ ਸਨ?","options":["426","326","376","396"],"explanation":"ਜਹਾਜ਼ 23 ਮਈ ਨੂੰ 376 ਮੁਸਾਫ਼ਰਾਂ ਨਾਲ ਵੈਨਕੂਵਰ ਪਹੁੰਚਿਆ। ਬਹੁਤਿਆਂ ਨੂੰ ਕੈਨੇਡਾ ਵਿੱਚ ਦਾਖ਼ਲਾ ਨਾ ਮਿਲਿਆ।"}),
  // https://indianexpress.com/article/cities/chandigarh/komagata-maru-ship-guru-nanak-jahaz-10145056/
  G("PGK-001-GAP-616","movements","Easy",1,
    {"stem":"Where did British forces fire on returning Komagata Maru passengers near Calcutta?","options":["Howrah","Budge Budge","Chandernagore","Barrackpore"],"explanation":"The confrontation took place at Budge Budge Ghat after the ship returned from Canada in 1914."},
    {"stem":"कनाडा से लौटे कोमागाटा मारू के यात्रियों पर कलकत्ता के पास ब्रिटिश बलों ने कहाँ गोली चलाई?","options":["हावड़ा","बजबज","चंदननगर","बैरकपुर"],"explanation":"1914 में जहाज़ के भारत लौटने के बाद बजबज घाट पर यात्रियों और ब्रिटिश बलों के बीच टकराव हुआ।"},
    {"stem":"ਕੈਨੇਡਾ ਤੋਂ ਪਰਤੇ ਕਾਮਾਗਾਟਾ ਮਾਰੂ ਦੇ ਮੁਸਾਫ਼ਰਾਂ ਉੱਤੇ ਕਲਕੱਤੇ ਨੇੜੇ ਅੰਗਰੇਜ਼ਾਂ ਨੇ ਕਿੱਥੇ ਗੋਲੀ ਚਲਾਈ?","options":["ਹਾਵੜਾ","ਬਜਬਜ","ਚੰਦਨਨਗਰ","ਬੈਰਕਪੁਰ"],"explanation":"1914 ਵਿੱਚ ਜਹਾਜ਼ ਦੇ ਭਾਰਤ ਪਰਤਣ ਮਗਰੋਂ ਬਜਬਜ ਘਾਟ ਵਿਖੇ ਮੁਸਾਫ਼ਰਾਂ ਤੇ ਅੰਗਰੇਜ਼ਾਂ ਵਿਚਕਾਰ ਟਕਰਾਅ ਹੋਇਆ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-institutions-and-movements/ghadr-movement/
  G("PGK-001-GAP-617","movements","Hard",0,
    {"stem":"Which informer passed the revised date of the planned Ghadar uprising to the police in February 1915?","options":["Kirpal Singh","Kartar Singh Sarabha","Vishnu Ganesh Pingle","Rash Behari Bose"],"explanation":"The organisers advanced the uprising to 19 February. Kirpal Singh informed the police of the change."},
    {"stem":"फ़रवरी 1915 में ग़दर की योजना की बदली हुई तारीख़ पुलिस को किस मुखबिर ने बताई?","options":["किरपाल सिंह","करतार सिंह सराभा","विष्णु गणेश पिंगले","रासबिहारी बोस"],"explanation":"क्रांतिकारियों ने विद्रोह की तारीख़ बदलकर 19 फ़रवरी कर दी। किरपाल सिंह ने इसकी सूचना पुलिस को दे दी।"},
    {"stem":"ਫ਼ਰਵਰੀ 1915 ਵਿੱਚ ਗ਼ਦਰ ਦੀ ਯੋਜਨਾ ਦੀ ਬਦਲੀ ਹੋਈ ਤਾਰੀਖ਼ ਪੁਲਿਸ ਨੂੰ ਕਿਹੜੇ ਮੁਖ਼ਬਰ ਨੇ ਦੱਸੀ?","options":["ਕਿਰਪਾਲ ਸਿੰਘ","ਕਰਤਾਰ ਸਿੰਘ ਸਰਾਭਾ","ਵਿਸ਼ਨੂੰ ਗਣੇਸ਼ ਪਿੰਗਲੇ","ਰਾਸ ਬਿਹਾਰੀ ਬੋਸ"],"explanation":"ਇਨਕਲਾਬੀਆਂ ਨੇ ਬਗ਼ਾਵਤ ਦੀ ਤਾਰੀਖ਼ ਬਦਲ ਕੇ 19 ਫ਼ਰਵਰੀ ਕਰ ਦਿੱਤੀ। ਕਿਰਪਾਲ ਸਿੰਘ ਨੇ ਇਸ ਦੀ ਖ਼ਬਰ ਪੁਲਿਸ ਨੂੰ ਦੇ ਦਿੱਤੀ।"}),
  // https://indianexpress.com/article/cities/ludhiana/name-halwara-airport-after-kartar-singh-sarabha-punjab-minister-7625718/
  G("PGK-001-GAP-618","movements","Medium",3,
    {"stem":"In which case was Kartar Singh Sarabha sentenced to death in 1915?","options":["Meerut Conspiracy Case","Second Lahore Conspiracy Case","Kakori Conspiracy Case","First Lahore Conspiracy Case"],"explanation":"Sarabha was executed in Lahore on 16 November 1915. The later Lahore case involved Bhagat Singh and his comrades."},
    {"stem":"1915 में करतार सिंह सराभा को किस मुकदमे में फाँसी की सज़ा मिली?","options":["मेरठ षड्यंत्र केस","दूसरा लाहौर षड्यंत्र केस","काकोरी षड्यंत्र केस","पहला लाहौर षड्यंत्र केस"],"explanation":"सराभा को 16 नवंबर 1915 को लाहौर में फाँसी दी गई। बाद वाला लाहौर मुकदमा भगत सिंह और उनके साथियों से संबंधित था।"},
    {"stem":"1915 ਵਿੱਚ ਕਰਤਾਰ ਸਿੰਘ ਸਰਾਭਾ ਨੂੰ ਕਿਹੜੇ ਮੁਕੱਦਮੇ ਵਿੱਚ ਫਾਂਸੀ ਦੀ ਸਜ਼ਾ ਮਿਲੀ?","options":["ਮੇਰਠ ਸਾਜ਼ਿਸ਼ ਕੇਸ","ਦੂਜਾ ਲਾਹੌਰ ਸਾਜ਼ਿਸ਼ ਕੇਸ","ਕਾਕੋਰੀ ਸਾਜ਼ਿਸ਼ ਕੇਸ","ਪਹਿਲਾ ਲਾਹੌਰ ਸਾਜ਼ਿਸ਼ ਕੇਸ"],"explanation":"ਸਰਾਭਾ ਨੂੰ 16 ਨਵੰਬਰ 1915 ਨੂੰ ਲਾਹੌਰ ਵਿੱਚ ਫਾਂਸੀ ਦਿੱਤੀ ਗਈ। ਬਾਅਦ ਵਾਲਾ ਲਾਹੌਰ ਮੁਕੱਦਮਾ ਭਗਤ ਸਿੰਘ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਸਾਥੀਆਂ ਨਾਲ ਸਬੰਧਤ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/the-british-and-sikhs-1849-1947/jallianvala-bagh-massacre/
  G("PGK-001-GAP-619","movements","Easy",3,
    {"stem":"Which committee investigated the Jallianwala Bagh massacre as part of its inquiry into the disturbances of 1919?","options":["Butler Committee","Sadler Commission","Simon Commission","Hunter Committee"],"explanation":"The Disorders Inquiry Committee took its popular name from its chairman, Lord Hunter."},
    {"stem":"1919 की अशांति की जाँच के दौरान जलियाँवाला बाग़ हत्याकांड की जाँच किस समिति ने की?","options":["बटलर समिति","सैडलर आयोग","साइमन आयोग","हंटर समिति"],"explanation":"अशांति की जाँच के लिए बनी समिति अपने अध्यक्ष लॉर्ड हंटर के नाम से प्रसिद्ध हुई।"},
    {"stem":"1919 ਦੀ ਗੜਬੜ ਦੀ ਪੜਤਾਲ ਦੌਰਾਨ ਜਲ੍ਹਿਆਂਵਾਲਾ ਬਾਗ਼ ਦੇ ਸਾਕੇ ਦੀ ਜਾਂਚ ਕਿਸ ਕਮੇਟੀ ਨੇ ਕੀਤੀ?","options":["ਬਟਲਰ ਕਮੇਟੀ","ਸੈਡਲਰ ਕਮਿਸ਼ਨ","ਸਾਈਮਨ ਕਮਿਸ਼ਨ","ਹੰਟਰ ਕਮੇਟੀ"],"explanation":"ਗੜਬੜ ਦੀ ਪੜਤਾਲ ਲਈ ਬਣੀ ਕਮੇਟੀ ਆਪਣੇ ਪ੍ਰਧਾਨ ਲਾਰਡ ਹੰਟਰ ਦੇ ਨਾਂ ਨਾਲ ਮਸ਼ਹੂਰ ਹੋਈ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/udham-singh/
  G("PGK-001-GAP-620","movements","Medium",3,
    {"stem":"Who was Lieutenant-Governor of Punjab when the Jallianwala Bagh massacre occurred?","options":["William Hunter","Reginald Dyer","John Simon","Michael O’Dwyer"],"explanation":"Michael O’Dwyer headed the provincial administration. Reginald Dyer commanded the troops who opened fire."},
    {"stem":"जलियाँवाला बाग़ हत्याकांड के समय पंजाब का उपराज्यपाल कौन था?","options":["विलियम हंटर","रेजिनाल्ड डायर","जॉन साइमन","माइकल ओड्वायर"],"explanation":"माइकल ओड्वायर प्रांतीय प्रशासन का प्रमुख था। गोली चलाने वाले सैनिकों की कमान रेजिनाल्ड डायर के पास थी।"},
    {"stem":"ਜਲ੍ਹਿਆਂਵਾਲਾ ਬਾਗ਼ ਦੇ ਸਾਕੇ ਵੇਲੇ ਪੰਜਾਬ ਦਾ ਲੈਫਟੀਨੈਂਟ ਗਵਰਨਰ ਕੌਣ ਸੀ?","options":["ਵਿਲੀਅਮ ਹੰਟਰ","ਰੈਜੀਨਾਲਡ ਡਾਇਰ","ਜੌਨ ਸਾਈਮਨ","ਮਾਈਕਲ ਓਡਵਾਇਰ"],"explanation":"ਮਾਈਕਲ ਓਡਵਾਇਰ ਸੂਬੇ ਦੇ ਪ੍ਰਬੰਧ ਦਾ ਮੁਖੀ ਸੀ। ਗੋਲੀ ਚਲਾਉਣ ਵਾਲੇ ਸਿਪਾਹੀਆਂ ਦੀ ਕਮਾਨ ਰੈਜੀਨਾਲਡ ਡਾਇਰ ਕੋਲ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/https/wwwthesikhencyclopediacom/gurdwara-management-committees/shiromani-gurdwara-parbandhak-committee/
  G("PGK-001-GAP-621","movements","Medium",1,
    {"stem":"Whom did the SGPC elect as its president at the meeting of 12 December 1920?","options":["Master Tara Singh","Sundar Singh Majithia","Baba Kharak Singh","Harbans Singh Attari"],"explanation":"Harbans Singh Attari was elected vice-president. Baba Kharak Singh succeeded Sundar Singh in 1921."},
    {"stem":"12 दिसंबर 1920 की बैठक में शिरोमणि गुरुद्वारा प्रबंधक कमेटी ने किसे अध्यक्ष चुना?","options":["मास्टर तारा सिंह","सुंदर सिंह मजीठिया","बाबा खड़क सिंह","हरबंस सिंह अटारी"],"explanation":"हरबंस सिंह अटारी उपाध्यक्ष चुने गए। 1921 में सुंदर सिंह के बाद बाबा खड़क सिंह अध्यक्ष बने।"},
    {"stem":"12 ਦਸੰਬਰ 1920 ਦੀ ਇਕੱਤਰਤਾ ਵਿੱਚ ਸ਼੍ਰੋਮਣੀ ਗੁਰਦੁਆਰਾ ਪ੍ਰਬੰਧਕ ਕਮੇਟੀ ਨੇ ਕਿਸ ਨੂੰ ਪ੍ਰਧਾਨ ਚੁਣਿਆ?","options":["ਮਾਸਟਰ ਤਾਰਾ ਸਿੰਘ","ਸੁੰਦਰ ਸਿੰਘ ਮਜੀਠੀਆ","ਬਾਬਾ ਖੜਕ ਸਿੰਘ","ਹਰਬੰਸ ਸਿੰਘ ਅਟਾਰੀ"],"explanation":"ਹਰਬੰਸ ਸਿੰਘ ਅਟਾਰੀ ਮੀਤ ਪ੍ਰਧਾਨ ਚੁਣੇ ਗਏ। 1921 ਵਿੱਚ ਸੁੰਦਰ ਸਿੰਘ ਤੋਂ ਬਾਅਦ ਬਾਬਾ ਖੜਕ ਸਿੰਘ ਪ੍ਰਧਾਨ ਬਣੇ।"}),
  // https://sgpc.net/gazette/2021/2.February/February%20-Pun%20%26%20Eng.pdf#page=77
  G("PGK-001-GAP-622","movements","Medium",1,
    {"stem":"Who controlled Gurdwara Janam Asthan at the time of the Nankana Sahib massacre in February 1921?","options":["Mahant Gopal Das","Mahant Narain Das","Mahant Kirpa Ram","Mahant Sundar Das"],"explanation":"The attack on the reformers at Nankana Sahib took place on 20 February while Narain Das controlled the shrine."},
    {"stem":"फ़रवरी 1921 में ननकाना साहिब हत्याकांड के समय गुरुद्वारा जन्म अस्थान का प्रबंध किसके पास था?","options":["महंत गोपाल दास","महंत नारायण दास","महंत कृपा राम","महंत सुंदर दास"],"explanation":"20 फ़रवरी को सुधार समर्थकों पर हमले के समय गुरुद्वारे का प्रबंध नारायण दास के पास था।"},
    {"stem":"ਫ਼ਰਵਰੀ 1921 ਵਿੱਚ ਨਨਕਾਣਾ ਸਾਹਿਬ ਦੇ ਸਾਕੇ ਵੇਲੇ ਗੁਰਦੁਆਰਾ ਜਨਮ ਅਸਥਾਨ ਦਾ ਪ੍ਰਬੰਧ ਕਿਸ ਕੋਲ ਸੀ?","options":["ਮਹੰਤ ਗੋਪਾਲ ਦਾਸ","ਮਹੰਤ ਨਰੈਣ ਦਾਸ","ਮਹੰਤ ਕਿਰਪਾ ਰਾਮ","ਮਹੰਤ ਸੁੰਦਰ ਦਾਸ"],"explanation":"20 ਫ਼ਰਵਰੀ ਨੂੰ ਸੁਧਾਰ ਲਹਿਰ ਦੇ ਜਥੇ ਉੱਤੇ ਹਮਲੇ ਵੇਲੇ ਗੁਰਦੁਆਰੇ ਦਾ ਪ੍ਰਬੰਧ ਨਰੈਣ ਦਾਸ ਕੋਲ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/sikh-reformist-movements/guru-ka-bagh-morcha/
  G("PGK-001-GAP-623","movements","Medium",1,
    {"stem":"What immediate dispute led to the arrests during the Guru Ka Bagh Morcha in 1922?","options":["Opening the treasury","Cutting firewood for the langar","Removing a princely ruler","Collecting canal water charges"],"explanation":"The mahant objected to Sikhs cutting wood on the land for the community kitchen. Volunteers continued to collect it peacefully."},
    {"stem":"1922 में गुरु का बाग़ मोर्चे के दौरान किस बात पर विवाद के कारण गिरफ़्तारियाँ शुरू हुईं?","options":["ख़ज़ाना खोलना","लंगर के लिए लकड़ी काटना","रियासत के शासक को हटाना","नहर का पानी लेने का शुल्क वसूलना"],"explanation":"महंत ने लंगर के लिए ज़मीन से लकड़ी काटने पर आपत्ति की। स्वयंसेवक शांतिपूर्वक लकड़ी लेने जाते रहे।"},
    {"stem":"1922 ਵਿੱਚ ਗੁਰੂ ਕਾ ਬਾਗ਼ ਮੋਰਚੇ ਵੇਲੇ ਕਿਹੜੇ ਝਗੜੇ ਕਾਰਨ ਗ੍ਰਿਫ਼ਤਾਰੀਆਂ ਸ਼ੁਰੂ ਹੋਈਆਂ?","options":["ਖ਼ਜ਼ਾਨਾ ਖੋਲ੍ਹਣਾ","ਲੰਗਰ ਲਈ ਬਾਲਣ ਕੱਟਣਾ","ਰਿਆਸਤ ਦੇ ਹਾਕਮ ਨੂੰ ਹਟਾਉਣਾ","ਨਹਿਰੀ ਪਾਣੀ ਦਾ ਮਾਲੀਆ ਵਸੂਲਣਾ"],"explanation":"ਮਹੰਤ ਨੇ ਲੰਗਰ ਲਈ ਜ਼ਮੀਨ ਵਿੱਚੋਂ ਬਾਲਣ ਕੱਟਣ ਉੱਤੇ ਇਤਰਾਜ਼ ਕੀਤਾ। ਵਲੰਟੀਅਰ ਸ਼ਾਂਤਮਈ ਢੰਗ ਨਾਲ ਬਾਲਣ ਲੈਣ ਜਾਂਦੇ ਰਹੇ।"}),
  // https://www.thesikhencyclopedia.com/punjab/jaito/
  G("PGK-001-GAP-624","movements","Medium",3,
    {"stem":"The Akhand Path interrupted at Jaito in September 1923 was being held for which deposed ruler?","options":["Ranbir Singh of Jind","Jagatjit Singh of Kapurthala","Bhupinder Singh of Patiala","Ripudaman Singh of Nabha"],"explanation":"The interruption at Gurdwara Gangsar Sahib turned the protest over the Nabha ruler’s removal into the Jaito Morcha."},
    {"stem":"सितंबर 1923 में जैतो में जिस अखंड पाठ को रोका गया वह गद्दी से हटाए गए किस शासक के लिए हो रहा था?","options":["जींद के रणबीर सिंह","कपूरथला के जगतजीत सिंह","पटियाला के भूपिंदर सिंह","नाभा के रिपुदमन सिंह"],"explanation":"गुरुद्वारा गंगसर साहिब में पाठ रोके जाने के बाद नाभा के शासक को हटाने के विरोध ने जैतो मोर्चे का रूप लिया।"},
    {"stem":"ਸਤੰਬਰ 1923 ਵਿੱਚ ਜੈਤੋ ਵਿਖੇ ਜਿਹੜਾ ਅਖੰਡ ਪਾਠ ਰੋਕਿਆ ਗਿਆ ਉਹ ਗੱਦੀ ਤੋਂ ਹਟਾਏ ਗਏ ਕਿਹੜੇ ਹਾਕਮ ਲਈ ਹੋ ਰਿਹਾ ਸੀ?","options":["ਜੀਂਦ ਦੇ ਰਣਬੀਰ ਸਿੰਘ","ਕਪੂਰਥਲੇ ਦੇ ਜਗਤਜੀਤ ਸਿੰਘ","ਪਟਿਆਲੇ ਦੇ ਭੁਪਿੰਦਰ ਸਿੰਘ","ਨਾਭੇ ਦੇ ਰਿਪੁਦਮਨ ਸਿੰਘ"],"explanation":"ਗੁਰਦੁਆਰਾ ਗੰਗਸਰ ਸਾਹਿਬ ਵਿੱਚ ਪਾਠ ਰੋਕੇ ਜਾਣ ਮਗਰੋਂ ਨਾਭੇ ਦੇ ਹਾਕਮ ਨੂੰ ਹਟਾਉਣ ਦੇ ਵਿਰੋਧ ਨੇ ਜੈਤੋ ਦੇ ਮੋਰਚੇ ਦਾ ਰੂਪ ਧਾਰ ਲਿਆ।"}),
  // https://indianexpress.com/article/cities/chandigarh/shaheed-diwas-bhagwant-mann-bhagat-singh-8515631/
  G("PGK-001-GAP-625","movements","Easy",0,
    {"stem":"Which youth organisation did Bhagat Singh help establish in 1926?","options":["Naujawan Bharat Sabha","Babbar Akali Jatha","Khalsa Diwan Lahore","Indian Independence League"],"explanation":"The Naujawan Bharat Sabha mobilised young people for the freedom struggle in Punjab."},
    {"stem":"1926 में भगत सिंह ने किस युवा संगठन की स्थापना में भाग लिया?","options":["नौजवान भारत सभा","बब्बर अकाली जत्था","खालसा दीवान लाहौर","इंडियन इंडिपेंडेंस लीग"],"explanation":"नौजवान भारत सभा ने पंजाब के युवाओं को आज़ादी के आंदोलन में भाग लेने के लिए संगठित किया।"},
    {"stem":"1926 ਵਿੱਚ ਭਗਤ ਸਿੰਘ ਨੇ ਕਿਹੜੀ ਨੌਜਵਾਨ ਜਥੇਬੰਦੀ ਬਣਾਉਣ ਵਿੱਚ ਹਿੱਸਾ ਲਿਆ?","options":["ਨੌਜਵਾਨ ਭਾਰਤ ਸਭਾ","ਬੱਬਰ ਅਕਾਲੀ ਜਥਾ","ਖ਼ਾਲਸਾ ਦੀਵਾਨ ਲਾਹੌਰ","ਇੰਡੀਅਨ ਇੰਡੀਪੈਂਡੈਂਸ ਲੀਗ"],"explanation":"ਨੌਜਵਾਨ ਭਾਰਤ ਸਭਾ ਨੇ ਪੰਜਾਬ ਦੇ ਨੌਜਵਾਨਾਂ ਨੂੰ ਆਜ਼ਾਦੀ ਦੇ ਸੰਘਰਸ਼ ਲਈ ਜਥੇਬੰਦ ਕੀਤਾ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-institutions-and-movements/naujavan-bharat-sabha/
  G("PGK-001-GAP-626","movements","Hard",2,
    {"stem":"Where did the Naujawan Bharat Sabha hold its first conference in April 1928?","options":["Bradlaugh Hall, Lahore","Minto Park, Lahore","Jallianwala Bagh, Amritsar","Khalsa College, Amritsar"],"explanation":"The Amritsar conference took place in April 1928. The organisation had already been active in Lahore."},
    {"stem":"अप्रैल 1928 में नौजवान भारत सभा का पहला सम्मेलन कहाँ हुआ?","options":["ब्रैडलॉ हॉल, लाहौर","मिंटो पार्क, लाहौर","जलियाँवाला बाग़, अमृतसर","खालसा कॉलेज, अमृतसर"],"explanation":"पहला सम्मेलन अप्रैल 1928 में अमृतसर में हुआ। सभा पहले से लाहौर में सक्रिय थी।"},
    {"stem":"ਅਪਰੈਲ 1928 ਵਿੱਚ ਨੌਜਵਾਨ ਭਾਰਤ ਸਭਾ ਦੀ ਪਹਿਲੀ ਕਾਨਫ਼ਰੰਸ ਕਿੱਥੇ ਹੋਈ?","options":["ਬ੍ਰੈਡਲਾਅ ਹਾਲ, ਲਾਹੌਰ","ਮਿੰਟੋ ਪਾਰਕ, ਲਾਹੌਰ","ਜਲ੍ਹਿਆਂਵਾਲਾ ਬਾਗ਼, ਅੰਮ੍ਰਿਤਸਰ","ਖ਼ਾਲਸਾ ਕਾਲਜ, ਅੰਮ੍ਰਿਤਸਰ"],"explanation":"ਪਹਿਲੀ ਕਾਨਫ਼ਰੰਸ ਅਪਰੈਲ 1928 ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਵਿਖੇ ਹੋਈ। ਸਭਾ ਪਹਿਲਾਂ ਹੀ ਲਾਹੌਰ ਵਿੱਚ ਸਰਗਰਮ ਸੀ।"}),
  // https://www.thesikhencyclopedia.com/punjab-freedom-fighters/lala-lajpat-rai/
  G("PGK-001-GAP-627","movements","Easy",2,
    {"stem":"Which commission was Lala Lajpat Rai protesting against when he was injured in a police lathi charge in Lahore in 1928?","options":["Hunter Commission","Butler Committee","Simon Commission","Radcliffe Commission"],"explanation":"Lajpat Rai led the protest against the Simon Commission. He died a few weeks after the lathi charge."},
    {"stem":"1928 में लाहौर में पुलिस के लाठीचार्ज में घायल होने के समय लाला लाजपत राय किस आयोग का विरोध कर रहे थे?","options":["हंटर आयोग","बटलर समिति","साइमन आयोग","रेडक्लिफ़ आयोग"],"explanation":"लाजपत राय साइमन आयोग के विरोध में जुलूस का नेतृत्व कर रहे थे। कुछ सप्ताह बाद उनका निधन हुआ।"},
    {"stem":"1928 ਵਿੱਚ ਲਾਹੌਰ ਵਿਖੇ ਪੁਲਿਸ ਦੇ ਲਾਠੀਚਾਰਜ ਵਿੱਚ ਜ਼ਖ਼ਮੀ ਹੋਣ ਵੇਲੇ ਲਾਲਾ ਲਾਜਪਤ ਰਾਏ ਕਿਹੜੇ ਕਮਿਸ਼ਨ ਦਾ ਵਿਰੋਧ ਕਰ ਰਹੇ ਸਨ?","options":["ਹੰਟਰ ਕਮਿਸ਼ਨ","ਬਟਲਰ ਕਮੇਟੀ","ਸਾਈਮਨ ਕਮਿਸ਼ਨ","ਰੈਡਕਲਿਫ਼ ਕਮਿਸ਼ਨ"],"explanation":"ਲਾਜਪਤ ਰਾਏ ਸਾਈਮਨ ਕਮਿਸ਼ਨ ਵਿਰੁੱਧ ਜਲੂਸ ਦੀ ਅਗਵਾਈ ਕਰ ਰਹੇ ਸਨ। ਕੁਝ ਹਫ਼ਤਿਆਂ ਮਗਰੋਂ ਉਨ੍ਹਾਂ ਦੀ ਮੌਤ ਹੋ ਗਈ।"}),
  // https://indianexpress.com/article/india/looking-for-bhagat-singh-9079616/lite/
  G("PGK-001-GAP-628","movements","Medium",3,
    {"stem":"Which police officer was shot dead in Lahore on 17 December 1928 in retaliation for Lala Lajpat Rai’s death?","options":["Michael O’Dwyer","Reginald Dyer","James A. Scott","J. P. Saunders"],"explanation":"Bhagat Singh and Rajguru shot Saunders in Lahore. The case was separate from the Assembly bombing in Delhi in 1929."},
    {"stem":"लाला लाजपत राय की मृत्यु का बदला लेने के लिए 17 दिसंबर 1928 को लाहौर में किस पुलिस अधिकारी को गोली मारी गई?","options":["माइकल ओड्वायर","रेजिनाल्ड डायर","जेम्स ए. स्कॉट","जे. पी. सॉन्डर्स"],"explanation":"भगत सिंह और राजगुरु ने लाहौर में सॉन्डर्स को गोली मारी। 1929 में दिल्ली का असेंबली बम कांड इससे अलग था।"},
    {"stem":"ਲਾਲਾ ਲਾਜਪਤ ਰਾਏ ਦੀ ਮੌਤ ਦਾ ਬਦਲਾ ਲੈਣ ਲਈ 17 ਦਸੰਬਰ 1928 ਨੂੰ ਲਾਹੌਰ ਵਿੱਚ ਕਿਹੜੇ ਪੁਲਿਸ ਅਫ਼ਸਰ ਨੂੰ ਗੋਲੀ ਮਾਰੀ ਗਈ?","options":["ਮਾਈਕਲ ਓਡਵਾਇਰ","ਰੈਜੀਨਾਲਡ ਡਾਇਰ","ਜੇਮਜ਼ ਏ. ਸਕਾਟ","ਜੇ. ਪੀ. ਸਾਂਡਰਸ"],"explanation":"ਭਗਤ ਸਿੰਘ ਤੇ ਰਾਜਗੁਰੂ ਨੇ ਲਾਹੌਰ ਵਿੱਚ ਸਾਂਡਰਸ ਨੂੰ ਗੋਲੀ ਮਾਰੀ। 1929 ਵਿੱਚ ਦਿੱਲੀ ਦਾ ਅਸੈਂਬਲੀ ਬੰਬ ਕਾਂਡ ਇਸ ਤੋਂ ਵੱਖਰਾ ਸੀ।"}),
  // https://indianexpress.com/article/upsc-current-affairs/upsc-essentials/upsc-prelims-daily-subject-quiz-history-mcqs-azad-khusrau-week-101-9878637/
  G("PGK-001-GAP-629","movements","Medium",3,
    {"stem":"Which word was added to the name of the Hindustan Republican Association in 1928 to express its new political goal?","options":["Hindustan","Republican","Association","Socialist"],"explanation":"The earlier organisation was the Hindustan Republican Association. Adding Socialist made the new political aim explicit."},
    {"stem":"1928 में हिंदुस्तान रिपब्लिकन एसोसिएशन के नाम में कौन सा शब्द जोड़कर उसके वैचारिक बदलाव को स्पष्ट किया गया?","options":["हिंदुस्तान","रिपब्लिकन","एसोसिएशन","सोशलिस्ट"],"explanation":"नया नाम हिंदुस्तान सोशलिस्ट रिपब्लिकन एसोसिएशन रखा गया। इससे समाजवाद का लक्ष्य स्पष्ट हुआ।"},
    {"stem":"1928 ਵਿੱਚ ਹਿੰਦੁਸਤਾਨ ਰਿਪਬਲਿਕਨ ਐਸੋਸੀਏਸ਼ਨ ਦੇ ਨਾਂ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਬਦ ਜੋੜ ਕੇ ਵਿਚਾਰਧਾਰਾ ਵਿੱਚ ਆਇਆ ਬਦਲਾਅ ਸਪਸ਼ਟ ਕੀਤਾ ਗਿਆ?","options":["ਹਿੰਦੁਸਤਾਨ","ਰਿਪਬਲਿਕਨ","ਐਸੋਸੀਏਸ਼ਨ","ਸੋਸ਼ਲਿਸਟ"],"explanation":"ਨਵਾਂ ਨਾਂ ਹਿੰਦੁਸਤਾਨ ਸੋਸ਼ਲਿਸਟ ਰਿਪਬਲਿਕਨ ਐਸੋਸੀਏਸ਼ਨ ਰੱਖਿਆ ਗਿਆ। ਇਸ ਨਾਲ ਸਮਾਜਵਾਦ ਦਾ ਟੀਚਾ ਸਪਸ਼ਟ ਹੋਇਆ।"}),
  // https://indianexpress.com/article/explained/explained-politics/from-bhagat-singh-to-dallewal-6-famous-hunger-strikes-in-punjab-9734921/
  G("PGK-001-GAP-630","movements","Medium",2,
    {"stem":"In 1929, which revolutionary died on the 63rd day of the hunger strike by political prisoners in Lahore?","options":["Sukhdev","Batukeshwar Dutt","Jatindra Nath Das","Shiv Verma"],"explanation":"Jatindra Nath Das, also called Jatin Das, died on 13 September 1929 during the protest over prison conditions."},
    {"stem":"1929 में लाहौर में राजनीतिक बंदियों की भूख हड़ताल के 63वें दिन किस क्रांतिकारी की मृत्यु हुई?","options":["सुखदेव","बटुकेश्वर दत्त","जतींद्र नाथ दास","शिव वर्मा"],"explanation":"जतींद्र नाथ दास को जतिन दास भी कहा जाता है। जेल की दशा के विरोध में 13 सितंबर 1929 को उनकी मृत्यु हुई।"},
    {"stem":"1929 ਵਿੱਚ ਲਾਹੌਰ ਵਿਖੇ ਸਿਆਸੀ ਕੈਦੀਆਂ ਦੀ ਭੁੱਖ ਹੜਤਾਲ ਦੇ 63ਵੇਂ ਦਿਨ ਕਿਹੜੇ ਇਨਕਲਾਬੀ ਦੀ ਮੌਤ ਹੋਈ?","options":["ਸੁਖਦੇਵ","ਬਟੁਕੇਸ਼ਵਰ ਦੱਤ","ਜਤਿੰਦਰ ਨਾਥ ਦਾਸ","ਸ਼ਿਵ ਵਰਮਾ"],"explanation":"ਜਤਿੰਦਰ ਨਾਥ ਦਾਸ ਨੂੰ ਜਤਿਨ ਦਾਸ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਜੇਲ੍ਹ ਦੇ ਹਾਲਾਤ ਵਿਰੁੱਧ ਚੱਲ ਰਹੀ ਭੁੱਖ ਹੜਤਾਲ ਦੌਰਾਨ 13 ਸਤੰਬਰ 1929 ਨੂੰ ਉਨ੍ਹਾਂ ਦੀ ਮੌਤ ਹੋਈ।"}),
  // https://www.thesikhencyclopedia.com/sukhdev-3/
  G("PGK-001-GAP-631","movements","Easy",2,
    {"stem":"Who were executed with Bhagat Singh in Lahore Central Jail on 23 March 1931?","options":["Rajguru and Batukeshwar Dutt","Sukhdev and Jatin Das","Rajguru and Sukhdev","Chandrashekhar Azad and Rajguru"],"explanation":"Bhagat Singh, Rajguru and Sukhdev were sentenced to death in the Second Lahore Conspiracy Case."},
    {"stem":"23 मार्च 1931 को लाहौर सेंट्रल जेल में भगत सिंह के साथ किन्हें फाँसी दी गई?","options":["राजगुरु और बटुकेश्वर दत्त","सुखदेव और जतिन दास","राजगुरु और सुखदेव","चंद्रशेखर आज़ाद और राजगुरु"],"explanation":"दूसरे लाहौर षड्यंत्र केस में भगत सिंह, राजगुरु और सुखदेव को फाँसी की सज़ा मिली थी।"},
    {"stem":"23 ਮਾਰਚ 1931 ਨੂੰ ਲਾਹੌਰ ਸੈਂਟਰਲ ਜੇਲ੍ਹ ਵਿੱਚ ਭਗਤ ਸਿੰਘ ਨਾਲ ਕਿਨ੍ਹਾਂ ਨੂੰ ਫਾਂਸੀ ਦਿੱਤੀ ਗਈ?","options":["ਰਾਜਗੁਰੂ ਤੇ ਬਟੁਕੇਸ਼ਵਰ ਦੱਤ","ਸੁਖਦੇਵ ਤੇ ਜਤਿਨ ਦਾਸ","ਰਾਜਗੁਰੂ ਤੇ ਸੁਖਦੇਵ","ਚੰਦਰਸ਼ੇਖਰ ਆਜ਼ਾਦ ਤੇ ਰਾਜਗੁਰੂ"],"explanation":"ਦੂਜੇ ਲਾਹੌਰ ਸਾਜ਼ਿਸ਼ ਕੇਸ ਵਿੱਚ ਭਗਤ ਸਿੰਘ, ਰਾਜਗੁਰੂ ਤੇ ਸੁਖਦੇਵ ਨੂੰ ਫਾਂਸੀ ਦੀ ਸਜ਼ਾ ਹੋਈ ਸੀ।"}),
  // https://inc.in/congress-sandesh/tribute/subhas-chandra-bose-as-congress-president
  G("PGK-001-GAP-632","movements","Medium",1,
    {"stem":"Which president and resolution are correctly paired for the Lahore session of the Indian National Congress in 1929?","options":["Subhas Chandra Bose — Non-Cooperation","Jawaharlal Nehru — Purna Swaraj","Jawaharlal Nehru — Quit India","Motilal Nehru — Purna Swaraj"],"explanation":"Jawaharlal Nehru presided at Lahore. The Congress adopted complete independence as its goal."},
    {"stem":"1929 के लाहौर कांग्रेस अधिवेशन के लिए अध्यक्ष और प्रस्ताव की कौन सी जोड़ी सही है?","options":["सुभाष चंद्र बोस — असहयोग","जवाहरलाल नेहरू — पूर्ण स्वराज","जवाहरलाल नेहरू — भारत छोड़ो","मोतीलाल नेहरू — पूर्ण स्वराज"],"explanation":"लाहौर अधिवेशन की अध्यक्षता जवाहरलाल नेहरू ने की। कांग्रेस ने पूर्ण स्वतंत्रता को अपना लक्ष्य बनाया।"},
    {"stem":"1929 ਦੇ ਲਾਹੌਰ ਕਾਂਗਰਸ ਇਜਲਾਸ ਲਈ ਪ੍ਰਧਾਨ ਤੇ ਮਤੇ ਦੀ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?","options":["ਸੁਭਾਸ਼ ਚੰਦਰ ਬੋਸ — ਅਸਹਿਯੋਗ","ਜਵਾਹਰ ਲਾਲ ਨਹਿਰੂ — ਪੂਰਨ ਸਵਰਾਜ","ਜਵਾਹਰ ਲਾਲ ਨਹਿਰੂ — ਭਾਰਤ ਛੱਡੋ","ਮੋਤੀ ਲਾਲ ਨਹਿਰੂ — ਪੂਰਨ ਸਵਰਾਜ"],"explanation":"ਲਾਹੌਰ ਇਜਲਾਸ ਦੀ ਪ੍ਰਧਾਨਗੀ ਜਵਾਹਰ ਲਾਲ ਨਹਿਰੂ ਨੇ ਕੀਤੀ। ਕਾਂਗਰਸ ਨੇ ਪੂਰੀ ਆਜ਼ਾਦੀ ਨੂੰ ਆਪਣਾ ਟੀਚਾ ਬਣਾਇਆ।"}),
  // https://indianexpress.com/article/explained/why-january-26-is-celebrated-as-republic-day-6230037/
  G("PGK-001-GAP-633","movements","Easy",3,
    {"stem":"On the bank of which river did Jawaharlal Nehru hoist the tricolour at Lahore on 31 December 1929?","options":["Chenab","Beas","Sutlej","Ravi"],"explanation":"The flag was hoisted on the Ravi. Congress called for Independence Day to be observed on 26 January 1930."},
    {"stem":"31 दिसंबर 1929 को जवाहरलाल नेहरू ने लाहौर में किस नदी के किनारे तिरंगा फहराया?","options":["चिनाब","ब्यास","सतलुज","रावी"],"explanation":"रावी के किनारे तिरंगा फहराया गया। कांग्रेस ने 26 जनवरी 1930 को स्वतंत्रता दिवस मनाने का आह्वान किया।"},
    {"stem":"31 ਦਸੰਬਰ 1929 ਨੂੰ ਜਵਾਹਰ ਲਾਲ ਨਹਿਰੂ ਨੇ ਲਾਹੌਰ ਵਿੱਚ ਕਿਹੜੇ ਦਰਿਆ ਦੇ ਕੰਢੇ ਤਿਰੰਗਾ ਲਹਿਰਾਇਆ?","options":["ਝਨਾਂ","ਬਿਆਸ","ਸਤਲੁਜ","ਰਾਵੀ"],"explanation":"ਰਾਵੀ ਦੇ ਕੰਢੇ ਤਿਰੰਗਾ ਲਹਿਰਾਇਆ ਗਿਆ। ਕਾਂਗਰਸ ਨੇ 26 ਜਨਵਰੀ 1930 ਨੂੰ ਆਜ਼ਾਦੀ ਦਿਵਸ ਮਨਾਉਣ ਦਾ ਸੱਦਾ ਦਿੱਤਾ।"}),
  // https://www.thesikhencyclopedia.com/sikh-political-figures/udham-singh/
  G("PGK-001-GAP-634","movements","Medium",3,
    {"stem":"At which venue in London did Udham Singh shoot Michael O’Dwyer on 13 March 1940?","options":["Albert Hall","Westminster Hall","India House","Caxton Hall"],"explanation":"O’Dwyer was attending a meeting at Caxton Hall. Pentonville was the prison where Udham Singh was later executed."},
    {"stem":"13 मार्च 1940 को ऊधम सिंह ने लंदन में किस स्थान पर माइकल ओड्वायर को गोली मारी?","options":["अल्बर्ट हॉल","वेस्टमिंस्टर हॉल","इंडिया हाउस","कैक्सटन हॉल"],"explanation":"ओड्वायर कैक्सटन हॉल में एक बैठक में भाग ले रहा था। बाद में ऊधम सिंह को पेंटनविल जेल में फाँसी दी गई।"},
    {"stem":"13 ਮਾਰਚ 1940 ਨੂੰ ਊਧਮ ਸਿੰਘ ਨੇ ਲੰਡਨ ਵਿੱਚ ਕਿਹੜੀ ਥਾਂ ਮਾਈਕਲ ਓਡਵਾਇਰ ਨੂੰ ਗੋਲੀ ਮਾਰੀ?","options":["ਐਲਬਰਟ ਹਾਲ","ਵੈਸਟਮਿੰਸਟਰ ਹਾਲ","ਇੰਡੀਆ ਹਾਊਸ","ਕੈਕਸਟਨ ਹਾਲ"],"explanation":"ਓਡਵਾਇਰ ਕੈਕਸਟਨ ਹਾਲ ਵਿੱਚ ਇੱਕ ਮੀਟਿੰਗ ਵਿੱਚ ਸ਼ਾਮਲ ਸੀ। ਬਾਅਦ ਵਿੱਚ ਊਧਮ ਸਿੰਘ ਨੂੰ ਪੈਂਟਨਵਿਲ ਜੇਲ੍ਹ ਵਿੱਚ ਫਾਂਸੀ ਦਿੱਤੀ ਗਈ।"}),
  // https://www.thesikhencyclopedia.com/somprakash-shaida/
  G("PGK-001-GAP-635","movements","Hard",0,
    {"stem":"Which student leader of the Punjab Congress Socialist Party organised an underground network during the Quit India Movement?","options":["Somprakash Shaida","Gopi Chand Bhargava","Partap Singh Kairon","Ishar Singh Majhail"],"explanation":"Shaida became the party’s student secretary in 1941. He was arrested in December 1942 for his underground work."},
    {"stem":"भारत छोड़ो आंदोलन के दौरान पंजाब कांग्रेस सोशलिस्ट पार्टी के किस छात्र नेता ने गुप्त संगठन खड़ा किया?","options":["सोमप्रकाश शैदा","गोपी चंद भार्गव","प्रताप सिंह कैरों","ईशर सिंह मझैल"],"explanation":"शैदा 1941 में पार्टी के छात्र सचिव बने। गुप्त गतिविधियों के कारण उन्हें दिसंबर 1942 में गिरफ़्तार किया गया।"},
    {"stem":"ਭਾਰਤ ਛੱਡੋ ਲਹਿਰ ਦੌਰਾਨ ਪੰਜਾਬ ਕਾਂਗਰਸ ਸੋਸ਼ਲਿਸਟ ਪਾਰਟੀ ਦੇ ਕਿਹੜੇ ਵਿਦਿਆਰਥੀ ਆਗੂ ਨੇ ਗੁਪਤ ਜਥੇਬੰਦੀ ਬਣਾਈ?","options":["ਸੋਮ ਪ੍ਰਕਾਸ਼ ਸ਼ੈਦਾ","ਗੋਪੀ ਚੰਦ ਭਾਰਗਵ","ਪ੍ਰਤਾਪ ਸਿੰਘ ਕੈਰੋਂ","ਈਸ਼ਰ ਸਿੰਘ ਮਝੈਲ"],"explanation":"ਸ਼ੈਦਾ 1941 ਵਿੱਚ ਪਾਰਟੀ ਦੇ ਵਿਦਿਆਰਥੀ ਸਕੱਤਰ ਬਣੇ। ਗੁਪਤ ਸਰਗਰਮੀਆਂ ਕਾਰਨ ਉਨ੍ਹਾਂ ਨੂੰ ਦਸੰਬਰ 1942 ਵਿੱਚ ਗ੍ਰਿਫ਼ਤਾਰ ਕੀਤਾ ਗਿਆ।"}),
  // https://indianexpress.com/article/research/ina-trials-from-the-lens-of-photojournalist-kulwant-roy-4819120/
  G("PGK-001-GAP-636","movements","Medium",2,
    {"stem":"Which INA officer stood trial alongside Shah Nawaz Khan and Prem Kumar Sehgal in the first Red Fort trial?","options":["Rash Behari Bose","Mohan Singh","Gurbaksh Singh Dhillon","Subhas Chandra Bose"],"explanation":"Dhillon, Sehgal and Shah Nawaz Khan were tried together at Delhi’s Red Fort in 1945."},
    {"stem":"लाल किले के पहले मुकदमे में शाहनवाज़ ख़ान और प्रेम कुमार सहगल के साथ आज़ाद हिंद फ़ौज के किस अधिकारी पर मुकदमा चला?","options":["रासबिहारी बोस","मोहन सिंह","गुरबख़्श सिंह ढिल्लों","सुभाष चंद्र बोस"],"explanation":"1945 में दिल्ली के लाल किले में ढिल्लों, सहगल और शाहनवाज़ ख़ान पर एक साथ मुकदमा चला।"},
    {"stem":"ਲਾਲ ਕਿਲ੍ਹੇ ਦੇ ਪਹਿਲੇ ਮੁਕੱਦਮੇ ਵਿੱਚ ਸ਼ਾਹਨਵਾਜ਼ ਖ਼ਾਨ ਤੇ ਪ੍ਰੇਮ ਕੁਮਾਰ ਸਹਿਗਲ ਨਾਲ ਆਜ਼ਾਦ ਹਿੰਦ ਫ਼ੌਜ ਦਾ ਕਿਹੜਾ ਅਫ਼ਸਰ ਪੇਸ਼ ਹੋਇਆ?","options":["ਰਾਸ ਬਿਹਾਰੀ ਬੋਸ","ਮੋਹਨ ਸਿੰਘ","ਗੁਰਬਖ਼ਸ਼ ਸਿੰਘ ਢਿੱਲੋਂ","ਸੁਭਾਸ਼ ਚੰਦਰ ਬੋਸ"],"explanation":"1945 ਵਿੱਚ ਦਿੱਲੀ ਦੇ ਲਾਲ ਕਿਲ੍ਹੇ ਵਿੱਚ ਢਿੱਲੋਂ, ਸਹਿਗਲ ਤੇ ਸ਼ਾਹਨਵਾਜ਼ ਖ਼ਾਨ ਉੱਤੇ ਇਕੱਠਿਆਂ ਮੁਕੱਦਮਾ ਚੱਲਿਆ।"}),
  // https://indianexpress.com/article/cities/chandigarh/100th-foundation-day-of-shiromani-akali-dal-history-is-all-about-2-friends-turning-into-enemies-7103770/
  G("PGK-001-GAP-637","movements","Medium",3,
    {"stem":"After the 1946 Punjab elections, which party formed a coalition government with support from Congress and the Akali Dal?","options":["Communist Party of India","Hindu Mahasabha","Muslim League","Unionist Party"],"explanation":"The Unionist Party formed the provincial ministry with Congress and Akali support despite the Muslim League winning more seats than any other party."},
    {"stem":"1946 के पंजाब चुनावों के बाद कांग्रेस और अकाली दल के समर्थन से किस दल ने गठबंधन सरकार बनाई?","options":["भारतीय कम्युनिस्ट पार्टी","हिंदू महासभा","मुस्लिम लीग","यूनियनिस्ट पार्टी"],"explanation":"मुस्लिम लीग को सबसे अधिक सीटें मिलीं, लेकिन कांग्रेस और अकाली दल के समर्थन से यूनियनिस्ट पार्टी ने सरकार बनाई।"},
    {"stem":"1946 ਦੀਆਂ ਪੰਜਾਬ ਚੋਣਾਂ ਮਗਰੋਂ ਕਾਂਗਰਸ ਤੇ ਅਕਾਲੀ ਦਲ ਦੀ ਹਮਾਇਤ ਨਾਲ ਕਿਹੜੀ ਪਾਰਟੀ ਨੇ ਸਾਂਝੀ ਸਰਕਾਰ ਬਣਾਈ?","options":["ਭਾਰਤੀ ਕਮਿਊਨਿਸਟ ਪਾਰਟੀ","ਹਿੰਦੂ ਮਹਾਂਸਭਾ","ਮੁਸਲਿਮ ਲੀਗ","ਯੂਨੀਅਨਿਸਟ ਪਾਰਟੀ"],"explanation":"ਮੁਸਲਿਮ ਲੀਗ ਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਸੀਟਾਂ ਮਿਲੀਆਂ ਪਰ ਕਾਂਗਰਸ ਤੇ ਅਕਾਲੀ ਦਲ ਦੀ ਹਮਾਇਤ ਨਾਲ ਯੂਨੀਅਨਿਸਟ ਪਾਰਟੀ ਨੇ ਸਰਕਾਰ ਬਣਾਈ।"}),
  // https://indianexpress.com/article/explained/1947-boundary-commission-awards-punjab-bengal-india-8086687/lite/
  G("PGK-001-GAP-638","partition","Easy",0,
    {"stem":"Who chaired both the Punjab and Bengal Boundary Commissions in 1947?","options":["Cyril Radcliffe","Clement Attlee","Lord Mountbatten","Stafford Cripps"],"explanation":"Radcliffe chaired two separate commissions. Their awards defined the new boundaries in Punjab and Bengal."},
    {"stem":"1947 में पंजाब और बंगाल के दोनों सीमा आयोगों के अध्यक्ष कौन थे?","options":["सिरिल रेडक्लिफ़","क्लेमेंट एटली","लॉर्ड माउंटबेटन","स्टैफ़र्ड क्रिप्स"],"explanation":"रेडक्लिफ़ ने दो अलग-अलग आयोगों की अध्यक्षता की। उनके फ़ैसलों से पंजाब और बंगाल की नई सीमाएँ तय हुईं।"},
    {"stem":"1947 ਵਿੱਚ ਪੰਜਾਬ ਤੇ ਬੰਗਾਲ ਦੇ ਦੋਵਾਂ ਹੱਦਬੰਦੀ ਕਮਿਸ਼ਨਾਂ ਦਾ ਪ੍ਰਧਾਨ ਕੌਣ ਸੀ?","options":["ਸਿਰਿਲ ਰੈਡਕਲਿਫ਼","ਕਲੈਮੈਂਟ ਐਟਲੀ","ਲਾਰਡ ਮਾਊਂਟਬੈਟਨ","ਸਟੈਫ਼ਰਡ ਕ੍ਰਿਪਸ"],"explanation":"ਰੈਡਕਲਿਫ਼ ਨੇ ਦੋ ਵੱਖਰੇ ਕਮਿਸ਼ਨਾਂ ਦੀ ਪ੍ਰਧਾਨਗੀ ਕੀਤੀ। ਉਨ੍ਹਾਂ ਦੇ ਫ਼ੈਸਲਿਆਂ ਨਾਲ ਪੰਜਾਬ ਤੇ ਬੰਗਾਲ ਦੀਆਂ ਨਵੀਆਂ ਹੱਦਾਂ ਤੈਅ ਹੋਈਆਂ।"}),
  // https://indianexpress.com/article/explained/1947-boundary-commission-awards-punjab-bengal-india-8086687/lite/
  G("PGK-001-GAP-639","partition","Medium",2,
    {"stem":"When was the Radcliffe Award defining the boundary between East and West Punjab made public?","options":["15 August 1947","3 June 1947","17 August 1947","14 August 1947"],"explanation":"The boundary was announced on 17 August, two days after India became independent."},
    {"stem":"पूर्वी और पश्चिमी पंजाब की सीमा तय करने वाला रेडक्लिफ़ फ़ैसला कब सार्वजनिक किया गया?","options":["15 अगस्त 1947","3 जून 1947","17 अगस्त 1947","14 अगस्त 1947"],"explanation":"सीमा की घोषणा भारत की स्वतंत्रता के दो दिन बाद 17 अगस्त को हुई।"},
    {"stem":"ਪੂਰਬੀ ਤੇ ਪੱਛਮੀ ਪੰਜਾਬ ਦੀ ਹੱਦ ਤੈਅ ਕਰਨ ਵਾਲਾ ਰੈਡਕਲਿਫ਼ ਦਾ ਫ਼ੈਸਲਾ ਕਦੋਂ ਜਨਤਕ ਕੀਤਾ ਗਿਆ?","options":["15 ਅਗਸਤ 1947","3 ਜੂਨ 1947","17 ਅਗਸਤ 1947","14 ਅਗਸਤ 1947"],"explanation":"ਹੱਦ ਦਾ ਐਲਾਨ ਭਾਰਤ ਦੀ ਆਜ਼ਾਦੀ ਤੋਂ ਦੋ ਦਿਨ ਬਾਅਦ 17 ਅਗਸਤ ਨੂੰ ਹੋਇਆ।"}),
  // https://apnaorg.com/books/english/2025-June/book-7/7-Social%20and%20Political%20Study-Borders%20and%20Boundaries-Ritu%20Menon%20and%20Kamla%20Bhasin.pdf#page=147
  G("PGK-001-GAP-640","partition","Medium",0,
    {"stem":"Which town in East Punjab housed a vast tented refugee camp after Partition?","options":["Kurukshetra","Narnaul","Rewari","Palwal"],"explanation":"The army initially ran the Kurukshetra camp for families arriving from West Punjab."},
    {"stem":"बँटवारे के बाद पूर्वी पंजाब के किस नगर में शरणार्थियों के लिए तंबुओं का विशाल शिविर लगा था?","options":["कुरुक्षेत्र","नारनौल","रेवाड़ी","पलवल"],"explanation":"पश्चिमी पंजाब से आए परिवारों के लिए बने कुरुक्षेत्र शिविर को शुरू में सेना चलाती थी।"},
    {"stem":"ਵੰਡ ਮਗਰੋਂ ਪੂਰਬੀ ਪੰਜਾਬ ਦੇ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਸ਼ਰਨਾਰਥੀਆਂ ਲਈ ਤੰਬੂਆਂ ਦਾ ਬਹੁਤ ਵੱਡਾ ਕੈਂਪ ਲੱਗਾ ਸੀ?","options":["ਕੁਰੂਕਸ਼ੇਤਰ","ਨਾਰਨੌਲ","ਰੇਵਾੜੀ","ਪਲਵਲ"],"explanation":"ਪੱਛਮੀ ਪੰਜਾਬ ਤੋਂ ਆਏ ਪਰਿਵਾਰਾਂ ਲਈ ਬਣੇ ਕੁਰੂਕਸ਼ੇਤਰ ਕੈਂਪ ਦਾ ਮੁੱਢਲਾ ਪ੍ਰਬੰਧ ਫ਼ੌਜ ਕੋਲ ਸੀ।"}),
  // https://apnaorg.com/books/english/2025-June/book-7/7-Social%20and%20Political%20Study-Borders%20and%20Boundaries-Ritu%20Menon%20and%20Kamla%20Bhasin.pdf#page=147
  G("PGK-001-GAP-641","partition","Hard",2,
    {"stem":"Whom did the Mahila Ashram set up at Karnal in 1948 primarily serve?","options":["Demobilised soldiers","Landless farmers","Women and children without family support","Displaced college teachers"],"explanation":"The ashram provided shelter and helped women and children rebuild their lives after Partition."},
    {"stem":"1948 में करनाल में बना महिला आश्रम मुख्य रूप से किसके लिए था?","options":["सेना से लौटे जवानों के लिए","भूमिहीन किसानों के लिए","बेसहारा महिलाओं और बच्चों के लिए","विस्थापित कॉलेज शिक्षकों के लिए"],"explanation":"आश्रम ने बँटवारे के बाद महिलाओं और बच्चों को आश्रय दिया और उन्हें फिर से बसने में मदद की।"},
    {"stem":"1948 ਵਿੱਚ ਕਰਨਾਲ ਵਿਖੇ ਬਣਿਆ ਮਹਿਲਾ ਆਸ਼ਰਮ ਮੁੱਖ ਤੌਰ ’ਤੇ ਕਿਨ੍ਹਾਂ ਲਈ ਸੀ?","options":["ਫ਼ੌਜ ਤੋਂ ਪਰਤੇ ਜਵਾਨਾਂ ਲਈ","ਬੇਜ਼ਮੀਨੇ ਕਿਸਾਨਾਂ ਲਈ","ਬੇਸਹਾਰਾ ਔਰਤਾਂ ਤੇ ਬੱਚਿਆਂ ਲਈ","ਉੱਜੜ ਕੇ ਆਏ ਕਾਲਜ ਅਧਿਆਪਕਾਂ ਲਈ"],"explanation":"ਆਸ਼ਰਮ ਨੇ ਵੰਡ ਮਗਰੋਂ ਔਰਤਾਂ ਤੇ ਬੱਚਿਆਂ ਨੂੰ ਆਸਰਾ ਦਿੱਤਾ ਤੇ ਮੁੜ ਵੱਸਣ ਵਿੱਚ ਮਦਦ ਕੀਤੀ।"}),
  // https://ecommitteesci.gov.in/division/punjab-and-haryana-high-court/
  G("PGK-001-GAP-642","partition","Easy",2,
    {"stem":"Where did the East Punjab High Court first sit after Partition?","options":["Patiala","Amritsar","Shimla","Jalandhar"],"explanation":"With Lahore in Pakistan, the new court began work in Shimla in August 1947."},
    {"stem":"बँटवारे के बाद पूर्वी पंजाब हाई कोर्ट ने सबसे पहले कहाँ काम शुरू किया?","options":["पटियाला","अमृतसर","शिमला","जालंधर"],"explanation":"लाहौर पाकिस्तान में चला गया। नए हाई कोर्ट ने अगस्त 1947 में शिमला में काम शुरू किया।"},
    {"stem":"ਵੰਡ ਮਗਰੋਂ ਪੂਰਬੀ ਪੰਜਾਬ ਹਾਈ ਕੋਰਟ ਨੇ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਕਿੱਥੇ ਕੰਮ ਸ਼ੁਰੂ ਕੀਤਾ?","options":["ਪਟਿਆਲਾ","ਅੰਮ੍ਰਿਤਸਰ","ਸ਼ਿਮਲਾ","ਜਲੰਧਰ"],"explanation":"ਲਾਹੌਰ ਪਾਕਿਸਤਾਨ ਵਿੱਚ ਚਲਾ ਗਿਆ। ਨਵੀਂ ਹਾਈ ਕੋਰਟ ਨੇ ਅਗਸਤ 1947 ਵਿੱਚ ਸ਼ਿਮਲੇ ਤੋਂ ਕੰਮ ਸ਼ੁਰੂ ਕੀਤਾ।"}),
  // https://ecommitteesci.gov.in/division/punjab-and-haryana-high-court/
  G("PGK-001-GAP-643","partition","Hard",3,
    {"stem":"Besides East Punjab, which territory came under the new High Court at Shimla in 1947?","options":["Jaipur","Ajmer","Gwalior","Delhi"],"explanation":"The court took over the Lahore High Court’s jurisdiction over East Punjab and Delhi."},
    {"stem":"1947 में पूर्वी पंजाब के अलावा कौन सा क्षेत्र शिमला के नए हाई कोर्ट के अधिकार में आया?","options":["जयपुर","अजमेर","ग्वालियर","दिल्ली"],"explanation":"पहले पूर्वी पंजाब और दिल्ली के मामले लाहौर हाई कोर्ट के अधिकार में थे। अब ये शिमला आ गए।"},
    {"stem":"1947 ਵਿੱਚ ਪੂਰਬੀ ਪੰਜਾਬ ਤੋਂ ਇਲਾਵਾ ਕਿਹੜਾ ਇਲਾਕਾ ਸ਼ਿਮਲੇ ਦੀ ਨਵੀਂ ਹਾਈ ਕੋਰਟ ਦੇ ਅਧਿਕਾਰ ਹੇਠ ਆਇਆ?","options":["ਜੈਪੁਰ","ਅਜਮੇਰ","ਗਵਾਲੀਅਰ","ਦਿੱਲੀ"],"explanation":"ਪਹਿਲਾਂ ਪੂਰਬੀ ਪੰਜਾਬ ਤੇ ਦਿੱਲੀ ਦੇ ਕੇਸ ਲਾਹੌਰ ਹਾਈ ਕੋਰਟ ਦੇ ਅਧਿਕਾਰ ਹੇਠ ਸਨ। ਹੁਣ ਇਹ ਸ਼ਿਮਲੇ ਆ ਗਏ।"}),
  // https://www.partitionmuseum.org/visit-the-museum-5
  G("PGK-001-GAP-644","partition","Easy",0,
    {"stem":"Which historic building houses the Partition Museum in Amritsar?","options":["Town Hall","Gobindgarh Fort","Ram Bagh Palace","Khalsa College"],"explanation":"The museum in the old Town Hall preserves memories of families separated by Partition."},
    {"stem":"अमृतसर का विभाजन संग्रहालय किस ऐतिहासिक इमारत में है?","options":["टाउन हॉल","गोबिंदगढ़ किला","राम बाग महल","खालसा कॉलेज"],"explanation":"पुराने टाउन हॉल में बना यह संग्रहालय बँटवारे में बिछड़े परिवारों की यादें सँजोता है।"},
    {"stem":"ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਵੰਡ ਦਾ ਅਜਾਇਬ ਘਰ ਕਿਹੜੀ ਇਤਿਹਾਸਕ ਇਮਾਰਤ ਵਿੱਚ ਹੈ?","options":["ਟਾਊਨ ਹਾਲ","ਗੋਬਿੰਦਗੜ੍ਹ ਕਿਲ੍ਹਾ","ਰਾਮ ਬਾਗ਼ ਮਹਿਲ","ਖ਼ਾਲਸਾ ਕਾਲਜ"],"explanation":"ਪੁਰਾਣੇ ਟਾਊਨ ਹਾਲ ਦੇ ਇਸ ਅਜਾਇਬ ਘਰ ਵਿੱਚ ਵੰਡ ਵੇਲੇ ਵਿਛੜੇ ਪਰਿਵਾਰਾਂ ਦੀਆਂ ਯਾਦਾਂ ਸਾਂਭੀਆਂ ਗਈਆਂ ਹਨ।"}),
  // https://www.tribuneindia.com/news/premium/future-now-with-people-said-patel-at-the-inauguration-of-pepsu/
  G("PGK-001-GAP-645","pepsu","Easy",1,
    {"stem":"Who inaugurated PEPSU in July 1948?","options":["C. Rajagopalachari","Vallabhbhai Patel","Rajendra Prasad","Jawaharlal Nehru"],"explanation":"Patel addressed the inaugural gathering in Patiala on 15 July."},
    {"stem":"जुलाई 1948 में पेप्सू का उद्घाटन किसने किया?","options":["सी. राजगोपालाचारी","वल्लभभाई पटेल","राजेंद्र प्रसाद","जवाहरलाल नेहरू"],"explanation":"पटेल ने 15 जुलाई को पटियाला में उद्घाटन समारोह को संबोधित किया।"},
    {"stem":"ਜੁਲਾਈ 1948 ਵਿੱਚ ਪੈਪਸੂ ਦਾ ਉਦਘਾਟਨ ਕਿਸ ਨੇ ਕੀਤਾ?","options":["ਸੀ. ਰਾਜਗੋਪਾਲਾਚਾਰੀ","ਵੱਲਭਭਾਈ ਪਟੇਲ","ਰਾਜਿੰਦਰ ਪ੍ਰਸਾਦ","ਜਵਾਹਰਲਾਲ ਨਹਿਰੂ"],"explanation":"ਪਟੇਲ ਨੇ 15 ਜੁਲਾਈ ਨੂੰ ਪਟਿਆਲੇ ਵਿੱਚ ਉਦਘਾਟਨ ਸਮਾਗਮ ਦੌਰਾਨ ਭਾਸ਼ਣ ਦਿੱਤਾ।"}),
  // https://en.wikisource.org/wiki/White_Paper_on_Indian_States_%281950%29/Part_8/Constitutional_Relationship_with_the_Centre
  G("PGK-001-GAP-646","pepsu","Medium",0,
    {"stem":"Who signed the Instrument of Accession on behalf of PEPSU as its Rajpramukh?","options":["Yadavindra Singh","Pratap Singh","Jagatjit Singh","Harinder Singh"],"explanation":"Yadavindra Singh signed for the union of states in his capacity as Rajpramukh."},
    {"stem":"पेप्सू के राजप्रमुख के रूप में भारत में शामिल होने के दस्तावेज़ पर किसने हस्ताक्षर किए?","options":["यादविंद्र सिंह","प्रताप सिंह","जगतजीत सिंह","हरिंदर सिंह"],"explanation":"पटियाला के महाराजा यादविंद्र सिंह ने पूरे रियासती संघ की ओर से हस्ताक्षर किए।"},
    {"stem":"ਪੈਪਸੂ ਦੇ ਰਾਜਪ੍ਰਮੁੱਖ ਵਜੋਂ ਭਾਰਤ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦੇ ਦਸਤਾਵੇਜ਼ ’ਤੇ ਕਿਸ ਨੇ ਦਸਤਖ਼ਤ ਕੀਤੇ?","options":["ਯਾਦਵਿੰਦਰ ਸਿੰਘ","ਪ੍ਰਤਾਪ ਸਿੰਘ","ਜਗਤਜੀਤ ਸਿੰਘ","ਹਰਿੰਦਰ ਸਿੰਘ"],"explanation":"ਪਟਿਆਲੇ ਦੇ ਮਹਾਰਾਜਾ ਯਾਦਵਿੰਦਰ ਸਿੰਘ ਨੇ ਸਾਰੀਆਂ ਰਿਆਸਤਾਂ ਦੇ ਸੰਘ ਵੱਲੋਂ ਦਸਤਖ਼ਤ ਕੀਤੇ।"}),
  // https://en.wikisource.org/wiki/White_Paper_on_Indian_States_%281950%29/Part_8/Constitutional_Relationship_with_the_Centre
  G("PGK-001-GAP-647","pepsu","Medium",0,
    {"stem":"In which month of 1948 did the rulers sign the covenant to form PEPSU?","options":["May","September","March","July"],"explanation":"The rulers agreed to unite in May. The formal inauguration followed in July."},
    {"stem":"1948 के किस महीने में रियासतों के शासकों ने पेप्सू बनाने का समझौता किया?","options":["मई","सितंबर","मार्च","जुलाई"],"explanation":"रियासतों के एकीकरण का समझौता मई में हुआ। औपचारिक उद्घाटन जुलाई में हुआ।"},
    {"stem":"1948 ਦੇ ਕਿਹੜੇ ਮਹੀਨੇ ਵਿੱਚ ਰਿਆਸਤਾਂ ਦੇ ਹਾਕਮਾਂ ਨੇ ਪੈਪਸੂ ਬਣਾਉਣ ਦਾ ਸਮਝੌਤਾ ਕੀਤਾ?","options":["ਮਈ","ਸਤੰਬਰ","ਮਾਰਚ","ਜੁਲਾਈ"],"explanation":"ਰਿਆਸਤਾਂ ਨੂੰ ਇਕੱਠਾ ਕਰਨ ਦਾ ਸਮਝੌਤਾ ਮਈ ਵਿੱਚ ਹੋਇਆ। ਰਸਮੀ ਉਦਘਾਟਨ ਜੁਲਾਈ ਵਿੱਚ ਹੋਇਆ।"}),
  // https://en.wikisource.org/wiki/Page:White_Paper_on_Indian_States_(1950).pdf/63
  G("PGK-001-GAP-648","pepsu","Hard",1,
    {"stem":"Under the PEPSU covenant, how long was the first Rajpramukh to hold office?","options":["For three years","For life","For five years","For six years"],"explanation":"The covenant gave the ruler of Patiala a lifetime term as the first Rajpramukh."},
    {"stem":"पेप्सू के समझौते के अनुसार पहले राजप्रमुख का कार्यकाल कितना था?","options":["तीन वर्ष","जीवन भर","पाँच वर्ष","छह वर्ष"],"explanation":"समझौते में पटियाला के शासक को जीवन भर पहला राजप्रमुख बनाए रखने का प्रावधान था।"},
    {"stem":"ਪੈਪਸੂ ਦੇ ਸਮਝੌਤੇ ਅਨੁਸਾਰ ਪਹਿਲੇ ਰਾਜਪ੍ਰਮੁੱਖ ਦਾ ਕਾਰਜਕਾਲ ਕਿੰਨਾ ਸੀ?","options":["ਤਿੰਨ ਸਾਲ","ਉਮਰ ਭਰ","ਪੰਜ ਸਾਲ","ਛੇ ਸਾਲ"],"explanation":"ਸਮਝੌਤੇ ਵਿੱਚ ਪਟਿਆਲੇ ਦੇ ਹਾਕਮ ਨੂੰ ਉਮਰ ਭਰ ਲਈ ਪਹਿਲਾ ਰਾਜਪ੍ਰਮੁੱਖ ਬਣਾਉਣ ਦੀ ਮੱਦ ਸੀ।"}),
  // https://en.wikisource.org/wiki/Page:White_Paper_on_Indian_States_(1950).pdf/63
  G("PGK-001-GAP-649","pepsu","Hard",1,
    {"stem":"Which two states took turns occupying one seat on the PEPSU Council of Rulers?","options":["Nabha and Jind","Nalagarh and Kalsia","Patiala and Kapurthala","Faridkot and Malerkotla"],"explanation":"Nalagarh and Kalsia shared a single seat by rotation."},
    {"stem":"पेप्सू की शासक परिषद में किन दो रियासतों को बारी-बारी से एक ही सीट मिलती थी?","options":["नाभा और जींद","नालागढ़ और कलसिया","पटियाला और कपूरथला","फरीदकोट और मलेरकोटला"],"explanation":"नालागढ़ और कलसिया के लिए एक साझा सीट थी। दोनों की बारी बदलती रहती थी।"},
    {"stem":"ਪੈਪਸੂ ਦੀ ਹਾਕਮਾਂ ਦੀ ਕੌਂਸਲ ਵਿੱਚ ਕਿਹੜੀਆਂ ਦੋ ਰਿਆਸਤਾਂ ਨੂੰ ਵਾਰੀ ਸਿਰ ਇੱਕੋ ਸੀਟ ਮਿਲਦੀ ਸੀ?","options":["ਨਾਭਾ ਤੇ ਜੀਂਦ","ਨਾਲਾਗੜ੍ਹ ਤੇ ਕਲਸੀਆ","ਪਟਿਆਲਾ ਤੇ ਕਪੂਰਥਲਾ","ਫ਼ਰੀਦਕੋਟ ਤੇ ਮਾਲੇਰਕੋਟਲਾ"],"explanation":"ਨਾਲਾਗੜ੍ਹ ਤੇ ਕਲਸੀਆ ਲਈ ਇੱਕ ਸਾਂਝੀ ਸੀਟ ਸੀ। ਦੋਵੇਂ ਰਿਆਸਤਾਂ ਵਾਰੀ ਸਿਰ ਆਪਣਾ ਨੁਮਾਇੰਦਾ ਭੇਜਦੀਆਂ ਸਨ।"}),
  // https://en.wikisource.org/wiki/Page:White_Paper_on_Indian_States_(1950).pdf/63
  G("PGK-001-GAP-650","pepsu","Hard",0,
    {"stem":"Which state’s ruler had no vote in the election of the Up-Rajpramukh of PEPSU?","options":["Patiala","Nabha","Jind","Faridkot"],"explanation":"The ruler of Patiala held the senior office. The covenant excluded him from this vote."},
    {"stem":"पेप्सू के उपराजप्रमुख के चुनाव में किस रियासत के शासक को वोट देने का अधिकार नहीं था?","options":["पटियाला","नाभा","जींद","फरीदकोट"],"explanation":"पटियाला के शासक स्वयं राजप्रमुख थे। समझौते के अनुसार वे उपराजप्रमुख के चुनाव में वोट नहीं देते थे।"},
    {"stem":"ਪੈਪਸੂ ਦੇ ਉਪ ਰਾਜਪ੍ਰਮੁੱਖ ਦੀ ਚੋਣ ਵਿੱਚ ਕਿਹੜੀ ਰਿਆਸਤ ਦੇ ਹਾਕਮ ਨੂੰ ਵੋਟ ਪਾਉਣ ਦਾ ਹੱਕ ਨਹੀਂ ਸੀ?","options":["ਪਟਿਆਲਾ","ਨਾਭਾ","ਜੀਂਦ","ਫ਼ਰੀਦਕੋਟ"],"explanation":"ਪਟਿਆਲੇ ਦੇ ਹਾਕਮ ਆਪ ਰਾਜਪ੍ਰਮੁੱਖ ਸਨ। ਸਮਝੌਤੇ ਅਨੁਸਾਰ ਉਹ ਉਪ ਰਾਜਪ੍ਰਮੁੱਖ ਦੀ ਚੋਣ ਵਿੱਚ ਵੋਟ ਨਹੀਂ ਪਾਉਂਦੇ ਸਨ।"}),
  // https://www.chandigarh.gov.in/sites/default/files/documents/r2i_adm.pdf#page=2
  G("PGK-001-GAP-651","chandigarh","Medium",2,
    {"stem":"Who prepared the original fan-shaped plan for Chandigarh?","options":["Maxwell Fry and Jane Drew","Edwin Lutyens and Herbert Baker","Albert Mayer and Matthew Nowicki","Le Corbusier and Pierre Jeanneret"],"explanation":"Mayer and Nowicki planned neighbourhoods along curved roads before the project changed hands."},
    {"stem":"चंडीगढ़ की पंखे के आकार की पहली योजना किसने बनाई?","options":["मैक्सवेल फ्राई और जेन ड्रू","एडविन लुटियंस और हर्बर्ट बेकर","अल्बर्ट मेयर और मैथ्यू नोविकी","ले कोर्बुज़िए और पियरे जेनेरे"],"explanation":"मेयर और नोविकी की योजना में घुमावदार सड़कों के किनारे आवासीय इकाइयाँ थीं।"},
    {"stem":"ਚੰਡੀਗੜ੍ਹ ਦਾ ਪੱਖੀ ਦੇ ਆਕਾਰ ਵਾਲਾ ਪਹਿਲਾ ਨਕਸ਼ਾ ਕਿਸ ਨੇ ਬਣਾਇਆ?","options":["ਮੈਕਸਵੈੱਲ ਫਰਾਈ ਤੇ ਜੇਨ ਡਰੂ","ਐਡਵਿਨ ਲੁਟੀਅਨਜ਼ ਤੇ ਹਰਬਰਟ ਬੇਕਰ","ਅਲਬਰਟ ਮੇਅਰ ਤੇ ਮੈਥਿਊ ਨੋਵਿਕੀ","ਲੈ ਕੋਰਬੂਜ਼ੀਏ ਤੇ ਪੀਅਰ ਜੈਨਰੇ"],"explanation":"ਮੇਅਰ ਤੇ ਨੋਵਿਕੀ ਦੇ ਨਕਸ਼ੇ ਵਿੱਚ ਘੁੰਮਦੀਆਂ ਸੜਕਾਂ ਕੰਢੇ ਰਿਹਾਇਸ਼ੀ ਇਲਾਕੇ ਸਨ।"}),
  // https://www.chandigarh.gov.in/sites/default/files/documents/r2i_adm.pdf#page=2
  G("PGK-001-GAP-652","chandigarh","Easy",1,
    {"stem":"Who led the team that took over Chandigarh’s planning in 1951?","options":["Pierre Jeanneret","Le Corbusier","Albert Mayer","Maxwell Fry"],"explanation":"Le Corbusier developed the master plan and designed the Capitol Complex."},
    {"stem":"1951 में चंडीगढ़ की योजना सँभालने वाली टीम का नेतृत्व किसने किया?","options":["पियरे जेनेरे","ले कोर्बुज़िए","अल्बर्ट मेयर","मैक्सवेल फ्राई"],"explanation":"ले कोर्बुज़िए ने शहर का मास्टर प्लान तैयार किया और कैपिटल कॉम्प्लेक्स का डिज़ाइन बनाया।"},
    {"stem":"1951 ਵਿੱਚ ਚੰਡੀਗੜ੍ਹ ਦੀ ਯੋਜਨਾ ਦਾ ਕੰਮ ਸੰਭਾਲਣ ਵਾਲੀ ਟੀਮ ਦੀ ਅਗਵਾਈ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਪੀਅਰ ਜੈਨਰੇ","ਲੈ ਕੋਰਬੂਜ਼ੀਏ","ਅਲਬਰਟ ਮੇਅਰ","ਮੈਕਸਵੈੱਲ ਫਰਾਈ"],"explanation":"ਲੈ ਕੋਰਬੂਜ਼ੀਏ ਨੇ ਸ਼ਹਿਰ ਦਾ ਮਾਸਟਰ ਪਲਾਨ ਤਿਆਰ ਕੀਤਾ ਤੇ ਕੈਪੀਟਲ ਕੰਪਲੈਕਸ ਦਾ ਨਕਸ਼ਾ ਬਣਾਇਆ।"}),
  // https://www.chandigarh.gov.in/sites/default/files/documents/r2i_adm.pdf#page=2
  G("PGK-001-GAP-653","chandigarh","Hard",3,
    {"stem":"Which architect succeeded Pierre Jeanneret as the first Indian chief architect of the Chandigarh project?","options":["Laurie Baker","B. V. Doshi","Charles Correa","M. N. Sharma"],"explanation":"Sharma took charge when Jeanneret returned to Switzerland in 1965."},
    {"stem":"पियरे जेनेरे के बाद चंडीगढ़ परियोजना के पहले भारतीय मुख्य वास्तुकार कौन बने?","options":["लॉरी बेकर","बी. वी. दोशी","चार्ल्स कोरिया","एम. एन. शर्मा"],"explanation":"1965 में जेनेरे के स्विट्ज़रलैंड लौटने पर शर्मा ने कार्यभार सँभाला।"},
    {"stem":"ਪੀਅਰ ਜੈਨਰੇ ਤੋਂ ਬਾਅਦ ਚੰਡੀਗੜ੍ਹ ਪ੍ਰਾਜੈਕਟ ਦੇ ਪਹਿਲੇ ਭਾਰਤੀ ਮੁੱਖ ਆਰਕੀਟੈਕਟ ਕੌਣ ਬਣੇ?","options":["ਲੌਰੀ ਬੇਕਰ","ਬੀ. ਵੀ. ਦੋਸ਼ੀ","ਚਾਰਲਸ ਕੋਰੀਆ","ਐੱਮ. ਐੱਨ. ਸ਼ਰਮਾ"],"explanation":"1965 ਵਿੱਚ ਜੈਨਰੇ ਦੇ ਸਵਿਟਜ਼ਰਲੈਂਡ ਪਰਤਣ ਮਗਰੋਂ ਸ਼ਰਮਾ ਨੇ ਕੰਮ ਸੰਭਾਲਿਆ।"}),
  // https://highcourtchd.gov.in/index.php/1_mcchc/lts_judgments/hclscc/?mod=history
  G("PGK-001-GAP-654","chandigarh","Medium",1,
    {"stem":"When did the Punjab High Court start work in its Chandigarh building?","options":["1956","1955","1950","1953"],"explanation":"The court began sitting in Chandigarh on 17 January 1955, before the PEPSU merger."},
    {"stem":"पंजाब हाई कोर्ट ने चंडीगढ़ की अपनी इमारत में किस वर्ष काम शुरू किया?","options":["1956","1955","1950","1953"],"explanation":"पेप्सू के विलय से पहले ही 17 जनवरी 1955 को हाई कोर्ट ने चंडीगढ़ में काम शुरू कर दिया था।"},
    {"stem":"ਪੰਜਾਬ ਹਾਈ ਕੋਰਟ ਨੇ ਚੰਡੀਗੜ੍ਹ ਦੀ ਆਪਣੀ ਇਮਾਰਤ ਵਿੱਚ ਕਿਹੜੇ ਸਾਲ ਕੰਮ ਸ਼ੁਰੂ ਕੀਤਾ?","options":["1956","1955","1950","1953"],"explanation":"ਪੈਪਸੂ ਦੇ ਰਲੇਵੇਂ ਤੋਂ ਪਹਿਲਾਂ ਹੀ 17 ਜਨਵਰੀ 1955 ਨੂੰ ਹਾਈ ਕੋਰਟ ਨੇ ਚੰਡੀਗੜ੍ਹ ਵਿੱਚ ਕੰਮ ਸ਼ੁਰੂ ਕਰ ਦਿੱਤਾ ਸੀ।"}),
  // https://www.chandigarh.gov.in/sites/default/files/documents/r2i_adm.pdf#page=2
  G("PGK-001-GAP-655","chandigarh","Medium",1,
    {"stem":"Which feature of the Chandigarh site helped rainwater drain naturally?","options":["The width of the roads","The slope of the land","The depth of the soil","The shape of the sectors"],"explanation":"The natural gradient was one reason for selecting the site in 1948."},
    {"stem":"चंडीगढ़ के लिए चुनी गई जगह की किस विशेषता से बारिश का पानी आसानी से निकल सकता था?","options":["सड़कों की चौड़ाई","ज़मीन की ढलान","मिट्टी की गहराई","सेक्टरों का आकार"],"explanation":"1948 में जगह चुनते समय पानी की निकासी के लिए ज़मीन की प्राकृतिक ढलान भी देखी गई थी।"},
    {"stem":"ਚੰਡੀਗੜ੍ਹ ਲਈ ਚੁਣੀ ਥਾਂ ਦੀ ਕਿਹੜੀ ਖ਼ਾਸੀਅਤ ਮੀਂਹ ਦੇ ਪਾਣੀ ਦੇ ਕੁਦਰਤੀ ਨਿਕਾਸ ਲਈ ਢੁਕਵੀਂ ਸੀ?","options":["ਸੜਕਾਂ ਦੀ ਚੌੜਾਈ","ਜ਼ਮੀਨ ਦੀ ਢਲਾਣ","ਮਿੱਟੀ ਦੀ ਡੂੰਘਾਈ","ਸੈਕਟਰਾਂ ਦੀ ਸ਼ਕਲ"],"explanation":"1948 ਵਿੱਚ ਥਾਂ ਚੁਣਨ ਵੇਲੇ ਪਾਣੀ ਦੇ ਨਿਕਾਸ ਲਈ ਜ਼ਮੀਨ ਦੀ ਕੁਦਰਤੀ ਢਲਾਣ ਵੀ ਦੇਖੀ ਗਈ ਸੀ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/21589/1/Unit-12.pdf#page=12
  G("PGK-001-GAP-656","punjabiSuba","Easy",3,
    {"stem":"What was the central demand of the Punjabi Suba movement?","options":["A separate hill state","Restoration of PEPSU","A single administration for all Union Territories","A Punjabi-speaking state"],"explanation":"The movement sought to bring Punjabi-speaking areas together in one state."},
    {"stem":"पंजाबी सूबा आंदोलन की मुख्य माँग क्या थी?","options":["अलग पहाड़ी राज्य","पेप्सू की बहाली","सभी केंद्रशासित प्रदेशों का साझा प्रशासन","पंजाबी भाषी राज्य"],"explanation":"आंदोलन का उद्देश्य पंजाबी बोलने वाले क्षेत्रों को एक राज्य में लाना था।"},
    {"stem":"ਪੰਜਾਬੀ ਸੂਬਾ ਲਹਿਰ ਦੀ ਮੁੱਖ ਮੰਗ ਕੀ ਸੀ?","options":["ਵੱਖਰਾ ਪਹਾੜੀ ਸੂਬਾ","ਪੈਪਸੂ ਦੀ ਬਹਾਲੀ","ਸਾਰੇ ਕੇਂਦਰ ਸ਼ਾਸਿਤ ਪ੍ਰਦੇਸ਼ਾਂ ਦਾ ਸਾਂਝਾ ਪ੍ਰਬੰਧ","ਪੰਜਾਬੀ ਬੋਲਦੇ ਇਲਾਕਿਆਂ ਦਾ ਸੂਬਾ"],"explanation":"ਲਹਿਰ ਦਾ ਮਕਸਦ ਪੰਜਾਬੀ ਬੋਲਦੇ ਇਲਾਕਿਆਂ ਨੂੰ ਇੱਕ ਸੂਬੇ ਵਿੱਚ ਇਕੱਠਾ ਕਰਨਾ ਸੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/21589/1/Unit-12.pdf#page=11
  G("PGK-001-GAP-657","punjabiSuba","Medium",0,
    {"stem":"Which party submitted a memorandum to the States Reorganisation Commission demanding a Punjabi Suba?","options":["Shiromani Akali Dal","Praja Socialist Party","Unionist Party","Bharatiya Jana Sangh"],"explanation":"The Akali Dal asked the commission to draw the proposed state’s boundaries."},
    {"stem":"राज्य पुनर्गठन आयोग को पंजाबी सूबे की माँग का ज्ञापन किस दल ने दिया?","options":["शिरोमणि अकाली दल","प्रजा सोशलिस्ट पार्टी","यूनियनिस्ट पार्टी","भारतीय जनसंघ"],"explanation":"अकाली दल ने आयोग से प्रस्तावित पंजाबी सूबे की सीमा तय करने की माँग की।"},
    {"stem":"ਰਾਜ ਪੁਨਰਗਠਨ ਕਮਿਸ਼ਨ ਨੂੰ ਪੰਜਾਬੀ ਸੂਬੇ ਦੀ ਮੰਗ ਲਈ ਮੰਗ ਪੱਤਰ ਕਿਸ ਪਾਰਟੀ ਨੇ ਦਿੱਤਾ?","options":["ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ","ਪ੍ਰਜਾ ਸੋਸ਼ਲਿਸਟ ਪਾਰਟੀ","ਯੂਨੀਅਨਿਸਟ ਪਾਰਟੀ","ਭਾਰਤੀ ਜਨਸੰਘ"],"explanation":"ਅਕਾਲੀ ਦਲ ਨੇ ਕਮਿਸ਼ਨ ਨੂੰ ਤਜਵੀਜ਼ ਕੀਤੇ ਪੰਜਾਬੀ ਸੂਬੇ ਦੀ ਹੱਦਬੰਦੀ ਕਰਨ ਲਈ ਕਿਹਾ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/21589/1/Unit-12.pdf#page=11
  G("PGK-001-GAP-658","punjabiSuba","Medium",0,
    {"stem":"Which two language regions did the Regional Formula of 1956 propose for Punjab?","options":["Punjabi and Hindi","Hindi and Urdu","Punjabi and Urdu","Punjabi and Dogri"],"explanation":"The formula envisaged two linguistic regions within a single state."},
    {"stem":"1956 के क्षेत्रीय फ़ॉर्मूले में पंजाब के लिए किन दो भाषाई क्षेत्रों का प्रस्ताव था?","options":["पंजाबी और हिंदी","हिंदी और उर्दू","पंजाबी और उर्दू","पंजाबी और डोगरी"],"explanation":"एक ही राज्य में पंजाबी और हिंदी बोलने वाले क्षेत्रों को अलग-अलग पहचान देने का प्रस्ताव था।"},
    {"stem":"1956 ਦੇ ਖੇਤਰੀ ਫ਼ਾਰਮੂਲੇ ਵਿੱਚ ਪੰਜਾਬ ਲਈ ਕਿਹੜੇ ਦੋ ਭਾਸ਼ਾਈ ਖੇਤਰਾਂ ਦੀ ਤਜਵੀਜ਼ ਸੀ?","options":["ਪੰਜਾਬੀ ਤੇ ਹਿੰਦੀ","ਹਿੰਦੀ ਤੇ ਉਰਦੂ","ਪੰਜਾਬੀ ਤੇ ਉਰਦੂ","ਪੰਜਾਬੀ ਤੇ ਡੋਗਰੀ"],"explanation":"ਇੱਕੋ ਸੂਬੇ ਵਿੱਚ ਪੰਜਾਬੀ ਤੇ ਹਿੰਦੀ ਬੋਲਦੇ ਇਲਾਕਿਆਂ ਨੂੰ ਵੱਖਰੀ ਪਛਾਣ ਦੇਣ ਦੀ ਤਜਵੀਜ਼ ਸੀ।"}),
  // https://www.tribuneindia.com/news/archive/arts/prominent-people-322294
  G("PGK-001-GAP-659","punjabiSuba","Medium",1,
    {"stem":"Who began a fast for Punjabi Suba on 18 December 1960?","options":["Hukam Singh","Sant Fateh Singh","Giani Kartar Singh","Master Tara Singh"],"explanation":"Sant Fateh Singh ended this fast on 9 January 1961."},
    {"stem":"18 दिसंबर 1960 को पंजाबी सूबे के लिए किसने अनशन शुरू किया?","options":["हुकम सिंह","संत फतेह सिंह","ज्ञानी करतार सिंह","मास्टर तारा सिंह"],"explanation":"संत फतेह सिंह का यह अनशन 9 जनवरी 1961 को समाप्त हुआ।"},
    {"stem":"18 ਦਸੰਬਰ 1960 ਨੂੰ ਪੰਜਾਬੀ ਸੂਬੇ ਲਈ ਕਿਸ ਨੇ ਮਰਨ ਵਰਤ ਸ਼ੁਰੂ ਕੀਤਾ?","options":["ਹੁਕਮ ਸਿੰਘ","ਸੰਤ ਫ਼ਤਹਿ ਸਿੰਘ","ਗਿਆਨੀ ਕਰਤਾਰ ਸਿੰਘ","ਮਾਸਟਰ ਤਾਰਾ ਸਿੰਘ"],"explanation":"ਸੰਤ ਫ਼ਤਹਿ ਸਿੰਘ ਨੇ ਇਹ ਮਰਨ ਵਰਤ 9 ਜਨਵਰੀ 1961 ਨੂੰ ਖੋਲ੍ਹਿਆ।"}),
  // https://www.tribuneindia.com/news/archive/arts/prominent-people-322294
  G("PGK-001-GAP-660","punjabiSuba","Medium",2,
    {"stem":"In July 1962, Sant Fateh Singh formed a separate Akali group after parting ways with whom?","options":["Darshan Singh Pheruman","Baldev Singh","Master Tara Singh","Hukam Singh"],"explanation":"The split produced rival groups led by Master Tara Singh and Sant Fateh Singh."},
    {"stem":"जुलाई 1962 में संत फतेह सिंह ने किससे अलग होकर अपना अकाली गुट बनाया?","options":["दर्शन सिंह फेरूमान","बलदेव सिंह","मास्टर तारा सिंह","हुकम सिंह"],"explanation":"इस फूट से मास्टर तारा सिंह और संत फतेह सिंह के नेतृत्व में दो गुट बन गए।"},
    {"stem":"ਜੁਲਾਈ 1962 ਵਿੱਚ ਸੰਤ ਫ਼ਤਹਿ ਸਿੰਘ ਨੇ ਕਿਸ ਤੋਂ ਵੱਖ ਹੋ ਕੇ ਆਪਣਾ ਅਕਾਲੀ ਧੜਾ ਬਣਾਇਆ?","options":["ਦਰਸ਼ਨ ਸਿੰਘ ਫੇਰੂਮਾਨ","ਬਲਦੇਵ ਸਿੰਘ","ਮਾਸਟਰ ਤਾਰਾ ਸਿੰਘ","ਹੁਕਮ ਸਿੰਘ"],"explanation":"ਇਸ ਫੁੱਟ ਨਾਲ ਮਾਸਟਰ ਤਾਰਾ ਸਿੰਘ ਤੇ ਸੰਤ ਫ਼ਤਹਿ ਸਿੰਘ ਦੀ ਅਗਵਾਈ ਹੇਠ ਦੋ ਧੜੇ ਬਣ ਗਏ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/21589/1/Unit-12.pdf#page=12
  G("PGK-001-GAP-661","punjabiSuba","Medium",2,
    {"stem":"Which Lok Sabha Speaker chaired the parliamentary committee on Punjabi Suba?","options":["Neelam Sanjiva Reddy","G. V. Mavalankar","Hukam Singh","M. A. Ayyangar"],"explanation":"Hukam Singh chaired the parliamentary inquiry into the demand for reorganisation."},
    {"stem":"पंजाबी सूबे पर बनी संसदीय समिति की अध्यक्षता किस लोकसभा अध्यक्ष ने की?","options":["नीलम संजीव रेड्डी","जी. वी. मावलंकर","हुकम सिंह","एम. ए. अयंगार"],"explanation":"पुनर्गठन की माँग पर विचार करने वाली संसदीय समिति के अध्यक्ष हुकम सिंह थे।"},
    {"stem":"ਪੰਜਾਬੀ ਸੂਬੇ ਬਾਰੇ ਬਣੀ ਸੰਸਦੀ ਕਮੇਟੀ ਦੀ ਪ੍ਰਧਾਨਗੀ ਲੋਕ ਸਭਾ ਦੇ ਕਿਹੜੇ ਸਪੀਕਰ ਨੇ ਕੀਤੀ?","options":["ਨੀਲਮ ਸੰਜੀਵ ਰੈੱਡੀ","ਜੀ. ਵੀ. ਮਾਵਲੰਕਰ","ਹੁਕਮ ਸਿੰਘ","ਐੱਮ. ਏ. ਅਯੰਗਾਰ"],"explanation":"ਪੁਨਰਗਠਨ ਦੀ ਮੰਗ ਉੱਤੇ ਵਿਚਾਰ ਕਰਨ ਵਾਲੀ ਸੰਸਦੀ ਕਮੇਟੀ ਦੇ ਮੁਖੀ ਹੁਕਮ ਸਿੰਘ ਸਨ।"}),
  // https://www.gurmatveechar.com/books/English_Books/English_Thesis_Papers/The.Punjabi.Suba.movement.and.the.press.1947.to.1966.%28GurmatVeechar.com%29.pdf#page=178
  G("PGK-001-GAP-662","punjabiSuba","Medium",3,
    {"stem":"Who chaired the Punjab Boundary Commission in 1966?","options":["Cyril Radcliffe","Hukam Singh","Fazl Ali","J. C. Shah"],"explanation":"Shah headed the boundary commission. Hukam Singh had chaired the parliamentary committee."},
    {"stem":"1966 में पंजाब सीमा आयोग के अध्यक्ष कौन थे?","options":["सिरिल रेडक्लिफ़","हुकम सिंह","फ़ज़ल अली","जे. सी. शाह"],"explanation":"सीमा आयोग की अध्यक्षता शाह ने की। हुकम सिंह संसदीय समिति के अध्यक्ष थे।"},
    {"stem":"1966 ਵਿੱਚ ਪੰਜਾਬ ਹੱਦਬੰਦੀ ਕਮਿਸ਼ਨ ਦੇ ਮੁਖੀ ਕੌਣ ਸਨ?","options":["ਸਿਰਿਲ ਰੈਡਕਲਿਫ਼","ਹੁਕਮ ਸਿੰਘ","ਫ਼ਜ਼ਲ ਅਲੀ","ਜੇ. ਸੀ. ਸ਼ਾਹ"],"explanation":"ਹੱਦਬੰਦੀ ਕਮਿਸ਼ਨ ਦੇ ਮੁਖੀ ਸ਼ਾਹ ਸਨ। ਹੁਕਮ ਸਿੰਘ ਨੇ ਸੰਸਦੀ ਕਮੇਟੀ ਦੀ ਪ੍ਰਧਾਨਗੀ ਕੀਤੀ ਸੀ।"}),
  // https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf
  G("PGK-001-GAP-663","reorganisation","Medium",1,
    {"stem":"Which two tehsils of Sangrur formed Haryana’s Jind district in 1966?","options":["Sunam and Malerkotla","Jind and Narwana","Jind and Sunam","Narwana and Dhuri"],"explanation":"Section 3 grouped Jind and Narwana into a new district across the state boundary."},
    {"stem":"1966 में संगरूर की किन दो तहसीलों से हरियाणा का जींद ज़िला बना?","options":["सुनाम और मलेरकोटला","जींद और नरवाना","जींद और सुनाम","नरवाना और धूरी"],"explanation":"धारा 3 के तहत जींद और नरवाना को मिलाकर हरियाणा में नया ज़िला बनाया गया।"},
    {"stem":"1966 ਵਿੱਚ ਸੰਗਰੂਰ ਦੀਆਂ ਕਿਹੜੀਆਂ ਦੋ ਤਹਿਸੀਲਾਂ ਤੋਂ ਹਰਿਆਣੇ ਦਾ ਜੀਂਦ ਜ਼ਿਲ੍ਹਾ ਬਣਿਆ?","options":["ਸੁਨਾਮ ਤੇ ਮਾਲੇਰਕੋਟਲਾ","ਜੀਂਦ ਤੇ ਨਰਵਾਣਾ","ਜੀਂਦ ਤੇ ਸੁਨਾਮ","ਨਰਵਾਣਾ ਤੇ ਧੂਰੀ"],"explanation":"ਧਾਰਾ 3 ਅਧੀਨ ਜੀਂਦ ਤੇ ਨਰਵਾਣਾ ਨੂੰ ਮਿਲਾ ਕੇ ਹਰਿਆਣੇ ਵਿੱਚ ਨਵਾਂ ਜ਼ਿਲ੍ਹਾ ਬਣਾਇਆ ਗਿਆ।"}),
  // https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf
  G("PGK-001-GAP-664","reorganisation","Hard",0,
    {"stem":"Which tehsil supplied the territory for the Union Territory of Chandigarh in 1966?","options":["Kharar","Rajpura","Jagadhri","Naraingarh"],"explanation":"The specified villages lay in the Manimajra and Manauli circles of Kharar tehsil."},
    {"stem":"1966 में किस तहसील के क्षेत्र से केंद्रशासित प्रदेश चंडीगढ़ बना?","options":["खरड़","राजपुरा","जगाधरी","नारायणगढ़"],"explanation":"चुने गए गाँव खरड़ तहसील के मनीमाजरा और मनौली के कानूनगो हलकों में थे।"},
    {"stem":"1966 ਵਿੱਚ ਕਿਸ ਤਹਿਸੀਲ ਦੇ ਇਲਾਕੇ ਤੋਂ ਕੇਂਦਰ ਸ਼ਾਸਿਤ ਪ੍ਰਦੇਸ਼ ਚੰਡੀਗੜ੍ਹ ਬਣਿਆ?","options":["ਖਰੜ","ਰਾਜਪੁਰਾ","ਜਗਾਧਰੀ","ਨਰਾਇਣਗੜ੍ਹ"],"explanation":"ਚੁਣੇ ਗਏ ਪਿੰਡ ਖਰੜ ਤਹਿਸੀਲ ਦੇ ਮਨੀਮਾਜਰਾ ਤੇ ਮਨੌਲੀ ਦੇ ਕਾਨੂੰਗੋ ਹਲਕਿਆਂ ਵਿੱਚ ਸਨ।"}),
  // https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf
  G("PGK-001-GAP-665","reorganisation","Medium",2,
    {"stem":"Which district was formed in Punjab in 1966 from the retained parts of Ambala district and Una tehsil?","options":["Patiala","Fatehgarh Sahib","Rupnagar","Sangrur"],"explanation":"Section 6 named the new district Rupar, now known as Rupnagar."},
    {"stem":"1966 में अंबाला ज़िले और ऊना तहसील के पंजाब में बचे हिस्सों से कौन सा ज़िला बना?","options":["पटियाला","फतेहगढ़ साहिब","रूपनगर","संगरूर"],"explanation":"धारा 6 में नए ज़िले का नाम रोपड़ था। अब इसका नाम रूपनगर है।"},
    {"stem":"1966 ਵਿੱਚ ਅੰਬਾਲਾ ਜ਼ਿਲ੍ਹੇ ਤੇ ਊਨਾ ਤਹਿਸੀਲ ਦੇ ਪੰਜਾਬ ਵਿੱਚ ਰਹਿ ਗਏ ਹਿੱਸਿਆਂ ਤੋਂ ਕਿਹੜਾ ਜ਼ਿਲ੍ਹਾ ਬਣਿਆ?","options":["ਪਟਿਆਲਾ","ਫ਼ਤਹਿਗੜ੍ਹ ਸਾਹਿਬ","ਰੂਪਨਗਰ","ਸੰਗਰੂਰ"],"explanation":"ਧਾਰਾ 6 ਵਿੱਚ ਨਵੇਂ ਜ਼ਿਲ੍ਹੇ ਦਾ ਨਾਂ ਰੋਪੜ ਸੀ। ਹੁਣ ਇਸ ਦਾ ਨਾਂ ਰੂਪਨਗਰ ਹੈ।"}),
  // https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf
  G("PGK-001-GAP-666","reorganisation","Hard",0,
    {"stem":"Which tehsil was created from the part of Una that remained in Punjab in 1966?","options":["Anandpur Sahib","Dasuya","Balachaur","Garhshankar"],"explanation":"The retained villages of Una formed Anandpur Sahib tehsil in the new Rupar district."},
    {"stem":"1966 में ऊना के पंजाब में बचे हिस्से से कौन सी तहसील बनी?","options":["आनंदपुर साहिब","दसूहा","बलाचौर","गढ़शंकर"],"explanation":"ऊना के इन गाँवों को मिलाकर नए रोपड़ ज़िले में आनंदपुर साहिब तहसील बनाई गई।"},
    {"stem":"1966 ਵਿੱਚ ਊਨਾ ਦੇ ਪੰਜਾਬ ਵਿੱਚ ਰਹਿ ਗਏ ਹਿੱਸੇ ਤੋਂ ਕਿਹੜੀ ਤਹਿਸੀਲ ਬਣੀ?","options":["ਅਨੰਦਪੁਰ ਸਾਹਿਬ","ਦਸੂਹਾ","ਬਲਾਚੌਰ","ਗੜ੍ਹਸ਼ੰਕਰ"],"explanation":"ਊਨਾ ਦੇ ਇਨ੍ਹਾਂ ਪਿੰਡਾਂ ਨੂੰ ਮਿਲਾ ਕੇ ਨਵੇਂ ਰੋਪੜ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਤਹਿਸੀਲ ਬਣਾਈ ਗਈ।"}),
  // https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf
  G("PGK-001-GAP-667","reorganisation","Medium",3,
    {"stem":"Which district received Dalhousie and Bakloh when they were transferred to Himachal Pradesh in 1966?","options":["Mandi","Bilaspur","Kangra","Chamba"],"explanation":"Both places were included in Bhattiyat tehsil of Chamba district."},
    {"stem":"1966 में हिमाचल प्रदेश को सौंपे गए डलहौज़ी और बकलोह किस ज़िले में शामिल हुए?","options":["मंडी","बिलासपुर","कांगड़ा","चंबा"],"explanation":"दोनों स्थान चंबा ज़िले की भटियात तहसील में शामिल हुए।"},
    {"stem":"1966 ਵਿੱਚ ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼ ਨੂੰ ਦਿੱਤੇ ਗਏ ਡਲਹੌਜ਼ੀ ਤੇ ਬਕਲੋਹ ਕਿਹੜੇ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਏ?","options":["ਮੰਡੀ","ਬਿਲਾਸਪੁਰ","ਕਾਂਗੜਾ","ਚੰਬਾ"],"explanation":"ਦੋਵੇਂ ਥਾਵਾਂ ਚੰਬਾ ਜ਼ਿਲ੍ਹੇ ਦੀ ਭਟਿਆਤ ਤਹਿਸੀਲ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਈਆਂ।"}),
  // https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf
  G("PGK-001-GAP-668","reorganisation","Medium",3,
    {"stem":"Which Schedule of the Constitution was amended in 1966 to list Haryana and Chandigarh as separate territories?","options":["Fourth","Seventh","Eighth","First"],"explanation":"The First Schedule lists the states and Union Territories and describes their areas."},
    {"stem":"1966 में हरियाणा और चंडीगढ़ को अलग-अलग दर्ज करने के लिए संविधान की किस अनुसूची में बदलाव किया गया?","options":["चौथी","सातवीं","आठवीं","पहली"],"explanation":"पहली अनुसूची में राज्यों और केंद्रशासित प्रदेशों के नाम और उनके क्षेत्र दिए गए हैं।"},
    {"stem":"1966 ਵਿੱਚ ਹਰਿਆਣਾ ਤੇ ਚੰਡੀਗੜ੍ਹ ਵੱਖੋ-ਵੱਖ ਦਰਜ ਕਰਨ ਲਈ ਸੰਵਿਧਾਨ ਦੀ ਕਿਹੜੀ ਅਨੁਸੂਚੀ ਬਦਲੀ ਗਈ?","options":["ਚੌਥੀ","ਸੱਤਵੀਂ","ਅੱਠਵੀਂ","ਪਹਿਲੀ"],"explanation":"ਪਹਿਲੀ ਅਨੁਸੂਚੀ ਵਿੱਚ ਰਾਜਾਂ ਤੇ ਕੇਂਦਰ ਸ਼ਾਸਿਤ ਪ੍ਰਦੇਸ਼ਾਂ ਦੇ ਨਾਂ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਇਲਾਕੇ ਦਰਜ ਹਨ।"}),
  // https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf
  G("PGK-001-GAP-669","reorganisation","Medium",2,
    {"stem":"In 1966 a Punjab MLA’s constituency was allotted to Haryana. What happened to the MLA’s seat?","options":["It fell vacant until a by-election","It became a seat in the Punjab Legislative Council","The MLA became a Haryana Assembly member","It remained in the Punjab Assembly"],"explanation":"Section 15 treated the sitting MLA as elected to the Haryana Assembly from that constituency."},
    {"stem":"1966 में पंजाब के एक विधायक का हलका हरियाणा में चला गया। उसकी सदस्यता पर क्या असर पड़ा?","options":["उपचुनाव तक सीट खाली रही","वह पंजाब विधान परिषद में गया","वह हरियाणा विधानसभा का सदस्य बना","वह पंजाब विधानसभा में रहा"],"explanation":"धारा 15 के अनुसार उसे उसी हलके से हरियाणा विधानसभा का निर्वाचित सदस्य माना गया।"},
    {"stem":"1966 ਵਿੱਚ ਪੰਜਾਬ ਦੇ ਇੱਕ ਵਿਧਾਇਕ ਦਾ ਹਲਕਾ ਹਰਿਆਣੇ ਵਿੱਚ ਚਲਾ ਗਿਆ। ਉਸ ਦੀ ਮੈਂਬਰੀ ਦਾ ਕੀ ਬਣਿਆ?","options":["ਜ਼ਿਮਨੀ ਚੋਣ ਤੱਕ ਸੀਟ ਖਾਲੀ ਰਹੀ","ਉਹ ਪੰਜਾਬ ਵਿਧਾਨ ਪਰਿਸ਼ਦ ਵਿੱਚ ਚਲਾ ਗਿਆ","ਉਹ ਹਰਿਆਣਾ ਵਿਧਾਨ ਸਭਾ ਦਾ ਮੈਂਬਰ ਬਣ ਗਿਆ","ਉਹ ਪੰਜਾਬ ਵਿਧਾਨ ਸਭਾ ਵਿੱਚ ਰਿਹਾ"],"explanation":"ਧਾਰਾ 15 ਅਨੁਸਾਰ ਉਸ ਨੂੰ ਉਸੇ ਹਲਕੇ ਤੋਂ ਹਰਿਆਣਾ ਵਿਧਾਨ ਸਭਾ ਦਾ ਚੁਣਿਆ ਹੋਇਆ ਮੈਂਬਰ ਮੰਨਿਆ ਗਿਆ।"}),
  // https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf
  G("PGK-001-GAP-670","reorganisation","Hard",3,
    {"stem":"Which arrangement did the 1966 Act make for the outgoing Punjab Assembly’s presiding officers?","options":["Speaker went to Haryana, Deputy Speaker stayed in Punjab","Both stayed in Punjab","Both went to Haryana","Speaker stayed in Punjab, Deputy Speaker went to Haryana"],"explanation":"Punjab had to elect a new Deputy Speaker and Haryana a new Speaker."},
    {"stem":"1966 के अधिनियम में पुरानी पंजाब विधानसभा के अध्यक्ष और उपाध्यक्ष के लिए क्या व्यवस्था थी?","options":["अध्यक्ष हरियाणा गए, उपाध्यक्ष पंजाब में रहे","दोनों पंजाब में रहे","दोनों हरियाणा गए","अध्यक्ष पंजाब में रहे, उपाध्यक्ष हरियाणा गए"],"explanation":"पंजाब को नया उपाध्यक्ष और हरियाणा को नया अध्यक्ष चुनना था।"},
    {"stem":"1966 ਦੇ ਕਾਨੂੰਨ ਅਨੁਸਾਰ ਪੁਰਾਣੀ ਪੰਜਾਬ ਵਿਧਾਨ ਸਭਾ ਦੇ ਸਪੀਕਰ ਤੇ ਡਿਪਟੀ ਸਪੀਕਰ ਲਈ ਕੀ ਪ੍ਰਬੰਧ ਸੀ?","options":["ਸਪੀਕਰ ਹਰਿਆਣੇ ਗਏ, ਡਿਪਟੀ ਸਪੀਕਰ ਪੰਜਾਬ ਵਿੱਚ ਰਹੇ","ਦੋਵੇਂ ਪੰਜਾਬ ਵਿੱਚ ਰਹੇ","ਦੋਵੇਂ ਹਰਿਆਣੇ ਗਏ","ਸਪੀਕਰ ਪੰਜਾਬ ਵਿੱਚ ਰਹੇ, ਡਿਪਟੀ ਸਪੀਕਰ ਹਰਿਆਣੇ ਗਏ"],"explanation":"ਪੰਜਾਬ ਨੇ ਨਵਾਂ ਡਿਪਟੀ ਸਪੀਕਰ ਤੇ ਹਰਿਆਣੇ ਨੇ ਨਵਾਂ ਸਪੀਕਰ ਚੁਣਨਾ ਸੀ।"}),
  // https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf
  G("PGK-001-GAP-671","reorganisation","Hard",2,
    {"stem":"How many seats did the Punjab Legislative Council have immediately after reorganisation in 1966?","options":["54","42","40","36"],"explanation":"Section 20 fixed the strength of the upper house at forty."},
    {"stem":"1966 के पुनर्गठन के तुरंत बाद पंजाब विधान परिषद में कितनी सीटें थीं?","options":["54","42","40","36"],"explanation":"धारा 20 ने राज्य के ऊपरी सदन की सदस्य संख्या चालीस तय की थी।"},
    {"stem":"1966 ਦੇ ਪੁਨਰਗਠਨ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਪੰਜਾਬ ਵਿਧਾਨ ਪਰਿਸ਼ਦ ਦੀਆਂ ਕਿੰਨੀਆਂ ਸੀਟਾਂ ਸਨ?","options":["54","42","40","36"],"explanation":"ਧਾਰਾ 20 ਨੇ ਰਾਜ ਦੇ ਉਪਰਲੇ ਸਦਨ ਦੇ ਮੈਂਬਰਾਂ ਦੀ ਗਿਣਤੀ ਚਾਲੀ ਤੈਅ ਕੀਤੀ ਸੀ।"}),
  // https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf
  G("PGK-001-GAP-672","reorganisation","Medium",3,
    {"stem":"Whose procedural rules did the Haryana Assembly initially use after reorganisation?","options":["Lok Sabha’s","Punjab Legislative Council’s","Rajya Sabha’s","Punjab Assembly’s"],"explanation":"Section 19 allowed the Speaker to adapt the existing Punjab Assembly rules until Haryana framed its own."},
    {"stem":"पुनर्गठन के बाद हरियाणा विधानसभा ने शुरू में किस सदन के कार्यवाही नियम अपनाए?","options":["लोकसभा","पंजाब विधान परिषद","राज्यसभा","पंजाब विधानसभा"],"explanation":"धारा 19 के अनुसार अपने नियम बनने तक अध्यक्ष पंजाब विधानसभा के नियमों में ज़रूरी बदलाव कर सकते थे।"},
    {"stem":"ਪੁਨਰਗਠਨ ਮਗਰੋਂ ਹਰਿਆਣਾ ਵਿਧਾਨ ਸਭਾ ਨੇ ਸ਼ੁਰੂ ਵਿੱਚ ਕਿਹੜੇ ਸਦਨ ਦੀ ਕਾਰਵਾਈ ਦੇ ਨਿਯਮ ਅਪਣਾਏ?","options":["ਲੋਕ ਸਭਾ","ਪੰਜਾਬ ਵਿਧਾਨ ਪਰਿਸ਼ਦ","ਰਾਜ ਸਭਾ","ਪੰਜਾਬ ਵਿਧਾਨ ਸਭਾ"],"explanation":"ਧਾਰਾ 19 ਅਨੁਸਾਰ ਆਪਣੇ ਨਿਯਮ ਬਣਨ ਤੱਕ ਸਪੀਕਰ ਪੰਜਾਬ ਵਿਧਾਨ ਸਭਾ ਦੇ ਨਿਯਮਾਂ ਵਿੱਚ ਲੋੜੀਂਦੀ ਤਬਦੀਲੀ ਕਰ ਸਕਦੇ ਸਨ।"}),
  // https://www.indiacode.nic.in/indiacode/handle/123456789/22096?view_type=browse
  G("PGK-001-GAP-673","postIndependence","Easy",3,
    {"stem":"In which year was the Punjab Official Language Act enacted after reorganisation?","options":["1969","1972","1966","1967"],"explanation":"Punjab enacted its official language law on 29 December 1967, the year after reorganisation."},
    {"stem":"पुनर्गठन के बाद पंजाब राजभाषा अधिनियम किस वर्ष बना?","options":["1969","1972","1966","1967"],"explanation":"पुनर्गठन के अगले साल 29 दिसंबर 1967 को पंजाब का राजभाषा कानून बना।"},
    {"stem":"ਪੁਨਰਗਠਨ ਤੋਂ ਬਾਅਦ ਪੰਜਾਬ ਰਾਜ ਭਾਸ਼ਾ ਐਕਟ ਕਿਹੜੇ ਸਾਲ ਬਣਿਆ?","options":["1969","1972","1966","1967"],"explanation":"ਪੁਨਰਗਠਨ ਤੋਂ ਅਗਲੇ ਸਾਲ 29 ਦਸੰਬਰ 1967 ਨੂੰ ਪੰਜਾਬ ਦਾ ਰਾਜ ਭਾਸ਼ਾ ਕਾਨੂੰਨ ਬਣਿਆ।"}),
  // https://bbmb.gov.in/formation-of-bbmb.htm
  G("PGK-001-GAP-674","postIndependence","Medium",2,
    {"stem":"Which state partnered undivided Indian Punjab in developing the Bhakra and Beas projects?","options":["Gujarat","Uttar Pradesh","Rajasthan","Madhya Pradesh"],"explanation":"Punjab and Rajasthan jointly developed the projects for irrigation and power generation."},
    {"stem":"भाखड़ा और ब्यास परियोजनाओं में पुनर्गठन से पहले के भारतीय पंजाब का साझेदार कौन सा राज्य था?","options":["गुजरात","उत्तर प्रदेश","राजस्थान","मध्य प्रदेश"],"explanation":"पंजाब और राजस्थान ने सिंचाई और बिजली उत्पादन के लिए मिलकर इन परियोजनाओं पर काम किया।"},
    {"stem":"ਭਾਖੜਾ ਤੇ ਬਿਆਸ ਪ੍ਰਾਜੈਕਟਾਂ ਵਿੱਚ ਪੁਨਰਗਠਨ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਭਾਰਤੀ ਪੰਜਾਬ ਦਾ ਭਾਈਵਾਲ ਕਿਹੜਾ ਰਾਜ ਸੀ?","options":["ਗੁਜਰਾਤ","ਉੱਤਰ ਪ੍ਰਦੇਸ਼","ਰਾਜਸਥਾਨ","ਮੱਧ ਪ੍ਰਦੇਸ਼"],"explanation":"ਪੰਜਾਬ ਤੇ ਰਾਜਸਥਾਨ ਨੇ ਸਿੰਜਾਈ ਤੇ ਬਿਜਲੀ ਉਤਪਾਦਨ ਲਈ ਇਨ੍ਹਾਂ ਪ੍ਰਾਜੈਕਟਾਂ ਉੱਤੇ ਰਲ ਕੇ ਕੰਮ ਕੀਤਾ।"}),
  // https://bbmb.gov.in/formation-of-bbmb.htm
  G("PGK-001-GAP-675","postIndependence","Hard",0,
    {"stem":"When did the Bhakra Management Board take over operation of the Bhakra–Nangal project?","options":["1967","1976","1966","1963"],"explanation":"The board took charge on 1 October 1967. The Beas works came later."},
    {"stem":"भाखड़ा प्रबंध बोर्ड ने भाखड़ा–नंगल परियोजना का संचालन किस वर्ष सँभाला?","options":["1967","1976","1966","1963"],"explanation":"बोर्ड ने 1 अक्तूबर 1967 को काम सँभाला। ब्यास परियोजना बाद में मिली।"},
    {"stem":"ਭਾਖੜਾ ਪ੍ਰਬੰਧ ਬੋਰਡ ਨੇ ਭਾਖੜਾ–ਨੰਗਲ ਪ੍ਰਾਜੈਕਟ ਚਲਾਉਣ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਕਿਹੜੇ ਸਾਲ ਸੰਭਾਲੀ?","options":["1967","1976","1966","1963"],"explanation":"ਬੋਰਡ ਨੇ 1 ਅਕਤੂਬਰ 1967 ਨੂੰ ਕੰਮ ਸੰਭਾਲਿਆ। ਬਿਆਸ ਪ੍ਰਾਜੈਕਟ ਬਾਅਦ ਵਿੱਚ ਮਿਲਿਆ।"}),
  // https://bbmb.gov.in/formation-of-bbmb.htm
  G("PGK-001-GAP-676","postIndependence","Medium",2,
    {"stem":"What prompted the renaming of the Bhakra Management Board in 1976?","options":["Signing of the Indus Waters Treaty","Creation of Haryana","Transfer of the Beas project works","Completion of Bhakra Dam"],"explanation":"The board took over the Beas works and became the Bhakra Beas Management Board on 15 May."},
    {"stem":"1976 में भाखड़ा प्रबंध बोर्ड का नाम क्यों बदला गया?","options":["सिंधु जल संधि होने पर","हरियाणा बनने पर","ब्यास परियोजना का काम बोर्ड को मिलने पर","भाखड़ा बाँध पूरा होने पर"],"explanation":"ब्यास परियोजना मिलने से 15 मई को बोर्ड का नाम भाखड़ा ब्यास प्रबंध बोर्ड हो गया।"},
    {"stem":"1976 ਵਿੱਚ ਭਾਖੜਾ ਪ੍ਰਬੰਧ ਬੋਰਡ ਦਾ ਨਾਂ ਕਿਉਂ ਬਦਲਿਆ ਗਿਆ?","options":["ਸਿੰਧ ਜਲ ਸੰਧੀ ਹੋਣ ਕਰਕੇ","ਹਰਿਆਣਾ ਬਣਨ ਕਰਕੇ","ਬਿਆਸ ਪ੍ਰਾਜੈਕਟ ਦਾ ਕੰਮ ਬੋਰਡ ਨੂੰ ਮਿਲਣ ਕਰਕੇ","ਭਾਖੜਾ ਡੈਮ ਪੂਰਾ ਹੋਣ ਕਰਕੇ"],"explanation":"ਬਿਆਸ ਪ੍ਰਾਜੈਕਟ ਮਿਲਣ ਨਾਲ 15 ਮਈ ਨੂੰ ਬੋਰਡ ਦਾ ਨਾਂ ਭਾਖੜਾ ਬਿਆਸ ਪ੍ਰਬੰਧ ਬੋਰਡ ਹੋ ਗਿਆ।"}),
  // https://cwc.gov.in/sites/default/files/Ravi-%20Beas%20Waters%20Tribunal%20Report%201987.pdf#page=9
  G("PGK-001-GAP-677","postIndependence","Easy",1,
    {"stem":"Which Akali leader signed the Punjab Accord with Prime Minister Rajiv Gandhi on 24 July 1985?","options":["Parkash Singh Badal","Harchand Singh Longowal","Gurcharan Singh Tohra","Surjit Singh Barnala"],"explanation":"Longowal signed the accord in New Delhi as president of the Shiromani Akali Dal."},
    {"stem":"24 जुलाई 1985 को प्रधानमंत्री राजीव गांधी के साथ पंजाब समझौते पर किस अकाली नेता ने हस्ताक्षर किए?","options":["प्रकाश सिंह बादल","हरचंद सिंह लोंगोवाल","गुरचरण सिंह टोहड़ा","सुरजीत सिंह बरनाला"],"explanation":"लोंगोवाल ने शिरोमणि अकाली दल के अध्यक्ष के रूप में नई दिल्ली में समझौते पर हस्ताक्षर किए।"},
    {"stem":"24 ਜੁਲਾਈ 1985 ਨੂੰ ਪ੍ਰਧਾਨ ਮੰਤਰੀ ਰਾਜੀਵ ਗਾਂਧੀ ਨਾਲ ਪੰਜਾਬ ਸਮਝੌਤੇ ’ਤੇ ਕਿਸ ਅਕਾਲੀ ਆਗੂ ਨੇ ਦਸਤਖ਼ਤ ਕੀਤੇ?","options":["ਪ੍ਰਕਾਸ਼ ਸਿੰਘ ਬਾਦਲ","ਹਰਚੰਦ ਸਿੰਘ ਲੌਂਗੋਵਾਲ","ਗੁਰਚਰਨ ਸਿੰਘ ਟੌਹੜਾ","ਸੁਰਜੀਤ ਸਿੰਘ ਬਰਨਾਲਾ"],"explanation":"ਲੌਂਗੋਵਾਲ ਨੇ ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ ਦੇ ਪ੍ਰਧਾਨ ਵਜੋਂ ਨਵੀਂ ਦਿੱਲੀ ਵਿੱਚ ਸਮਝੌਤੇ ’ਤੇ ਦਸਤਖ਼ਤ ਕੀਤੇ।"}),
  // https://cwc.gov.in/sites/default/files/Ravi-%20Beas%20Waters%20Tribunal%20Report%201987.pdf#page=9
  G("PGK-001-GAP-678","postIndependence","Medium",3,
    {"stem":"The water tribunal set up after the Punjab Accord dealt with which two rivers?","options":["Sutlej and Yamuna","Ravi and Chenab","Beas and Sutlej","Ravi and Beas"],"explanation":"The tribunal was to verify existing use and decide the claims of Punjab and Haryana to the remaining water."},
    {"stem":"पंजाब समझौते के बाद बने जल न्यायाधिकरण का संबंध किन दो नदियों से था?","options":["सतलुज और यमुना","रावी और चिनाब","ब्यास और सतलुज","रावी और ब्यास"],"explanation":"न्यायाधिकरण को पानी का मौजूदा इस्तेमाल जाँचना था और बचे पानी पर पंजाब और हरियाणा के दावे तय करने थे।"},
    {"stem":"ਪੰਜਾਬ ਸਮਝੌਤੇ ਮਗਰੋਂ ਬਣਿਆ ਜਲ ਟ੍ਰਿਬਿਊਨਲ ਕਿਹੜੇ ਦੋ ਦਰਿਆਵਾਂ ਦੇ ਪਾਣੀ ਬਾਰੇ ਸੀ?","options":["ਸਤਲੁਜ ਤੇ ਯਮੁਨਾ","ਰਾਵੀ ਤੇ ਝਨਾਂ","ਬਿਆਸ ਤੇ ਸਤਲੁਜ","ਰਾਵੀ ਤੇ ਬਿਆਸ"],"explanation":"ਟ੍ਰਿਬਿਊਨਲ ਨੇ ਪਾਣੀ ਦੀ ਮੌਜੂਦਾ ਵਰਤੋਂ ਦੀ ਪੜਤਾਲ ਕਰ ਕੇ ਬਾਕੀ ਪਾਣੀ ਬਾਰੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣੇ ਦੇ ਦਾਅਵਿਆਂ ਦਾ ਫ਼ੈਸਲਾ ਕਰਨਾ ਸੀ।"}),
  // https://cwc.gov.in/sites/default/files/Ravi-%20Beas%20Waters%20Tribunal%20Report%201987.pdf#page=9
  G("PGK-001-GAP-679","postIndependence","Medium",1,
    {"stem":"Which canal did the 1985 Punjab Accord say should be completed by August 1986?","options":["Bist Doab Canal","Sutlej–Yamuna Link","Sirhind Canal","Upper Bari Doab Canal"],"explanation":"The accord set 15 August 1986 as the target for the link canal. The date records the proposed deadline only."},
    {"stem":"1985 के पंजाब समझौते में कौन सी नहर अगस्त 1986 तक पूरी करने का लक्ष्य रखा गया था?","options":["बिस्त दोआब नहर","सतलुज–यमुना लिंक","सरहिंद नहर","अपर बारी दोआब नहर"],"explanation":"समझौते में लिंक नहर के लिए 15 अगस्त 1986 की समय सीमा रखी गई थी। यह काम पूरा होने की तारीख नहीं थी।"},
    {"stem":"1985 ਦੇ ਪੰਜਾਬ ਸਮਝੌਤੇ ਵਿੱਚ ਕਿਹੜੀ ਨਹਿਰ ਅਗਸਤ 1986 ਤੱਕ ਪੂਰੀ ਕਰਨ ਦਾ ਟੀਚਾ ਰੱਖਿਆ ਗਿਆ ਸੀ?","options":["ਬਿਸਤ ਦੁਆਬ ਨਹਿਰ","ਸਤਲੁਜ–ਯਮੁਨਾ ਲਿੰਕ","ਸਰਹਿੰਦ ਨਹਿਰ","ਅੱਪਰ ਬਾਰੀ ਦੁਆਬ ਨਹਿਰ"],"explanation":"ਸਮਝੌਤੇ ਵਿੱਚ ਲਿੰਕ ਨਹਿਰ ਲਈ 15 ਅਗਸਤ 1986 ਦੀ ਮਿਆਦ ਰੱਖੀ ਗਈ ਸੀ। ਇਹ ਕੰਮ ਮੁਕੰਮਲ ਹੋਣ ਦੀ ਤਾਰੀਖ਼ ਨਹੀਂ ਸੀ।"}),
  // https://cms.neva.gov.in/NeVA/PB/FileStructures/Notices/abe54cbd-3d10-408a-bf29-121d8913c189.pdf#page=9
  G("PGK-001-GAP-680","chiefMinisters","Easy",1,
    {"stem":"Who became the first Chief Minister of East Punjab after Partition?","options":["Ram Kishan","Gopi Chand Bhargava","Partap Singh Kairon","Bhim Sen Sachar"],"explanation":"Bhargava took office on 15 August 1947 and served until April 1949."},
    {"stem":"बँटवारे के बाद पूर्वी पंजाब के पहले मुख्यमंत्री कौन बने?","options":["राम किशन","गोपी चंद भार्गव","प्रताप सिंह कैरों","भीम सेन सच्चर"],"explanation":"भार्गव ने 15 अगस्त 1947 को पद सँभाला और अप्रैल 1949 तक मुख्यमंत्री रहे।"},
    {"stem":"ਵੰਡ ਮਗਰੋਂ ਪੂਰਬੀ ਪੰਜਾਬ ਦੇ ਪਹਿਲੇ ਮੁੱਖ ਮੰਤਰੀ ਕੌਣ ਬਣੇ?","options":["ਰਾਮ ਕਿਸ਼ਨ","ਗੋਪੀ ਚੰਦ ਭਾਰਗਵ","ਪ੍ਰਤਾਪ ਸਿੰਘ ਕੈਰੋਂ","ਭੀਮ ਸੈਨ ਸੱਚਰ"],"explanation":"ਭਾਰਗਵ ਨੇ 15 ਅਗਸਤ 1947 ਨੂੰ ਅਹੁਦਾ ਸੰਭਾਲਿਆ ਤੇ ਅਪਰੈਲ 1949 ਤੱਕ ਮੁੱਖ ਮੰਤਰੀ ਰਹੇ।"}),
  // https://indianexpress.com/article/political-pulse/punjab-assembly-elections-a-short-political-history-of-punjab-7716790/
  G("PGK-001-GAP-681","chiefMinisters","Medium",3,
    {"stem":"Who headed the Punjab government after the first Assembly elections of 1952?","options":["Partap Singh Kairon","Ram Kishan","Gopi Chand Bhargava","Bhim Sen Sachar"],"explanation":"Congress won the election and Sachar returned for a second term."},
    {"stem":"1952 के पहले विधानसभा चुनाव के बाद पंजाब की सरकार किसने सँभाली?","options":["प्रताप सिंह कैरों","राम किशन","गोपी चंद भार्गव","भीम सेन सच्चर"],"explanation":"कांग्रेस की जीत के बाद सच्चर दूसरी बार मुख्यमंत्री बने।"},
    {"stem":"1952 ਦੀਆਂ ਪਹਿਲੀਆਂ ਵਿਧਾਨ ਸਭਾ ਚੋਣਾਂ ਮਗਰੋਂ ਪੰਜਾਬ ਦੀ ਸਰਕਾਰ ਕਿਸ ਨੇ ਸੰਭਾਲੀ?","options":["ਪ੍ਰਤਾਪ ਸਿੰਘ ਕੈਰੋਂ","ਰਾਮ ਕਿਸ਼ਨ","ਗੋਪੀ ਚੰਦ ਭਾਰਗਵ","ਭੀਮ ਸੈਨ ਸੱਚਰ"],"explanation":"ਕਾਂਗਰਸ ਦੀ ਜਿੱਤ ਮਗਰੋਂ ਸੱਚਰ ਦੂਜੀ ਵਾਰ ਮੁੱਖ ਮੰਤਰੀ ਬਣੇ।"}),
  // https://cms.neva.gov.in/NeVA/PB/FileStructures/Notices/abe54cbd-3d10-408a-bf29-121d8913c189.pdf#page=9
  G("PGK-001-GAP-682","chiefMinisters","Medium",2,
    {"stem":"Who was Punjab’s Chief Minister when PEPSU merged with the state in November 1956?","options":["Ram Kishan","Bhim Sen Sachar","Partap Singh Kairon","Gopi Chand Bhargava"],"explanation":"Kairon succeeded Sachar in January 1956 and remained in office until June 1964."},
    {"stem":"नवंबर 1956 में पेप्सू के पंजाब में विलय के समय मुख्यमंत्री कौन थे?","options":["राम किशन","भीम सेन सच्चर","प्रताप सिंह कैरों","गोपी चंद भार्गव"],"explanation":"जनवरी 1956 में सच्चर की जगह कैरों मुख्यमंत्री बने और जून 1964 तक पद पर रहे।"},
    {"stem":"ਨਵੰਬਰ 1956 ਵਿੱਚ ਪੈਪਸੂ ਦੇ ਪੰਜਾਬ ਨਾਲ ਰਲੇਵੇਂ ਵੇਲੇ ਮੁੱਖ ਮੰਤਰੀ ਕੌਣ ਸਨ?","options":["ਰਾਮ ਕਿਸ਼ਨ","ਭੀਮ ਸੈਨ ਸੱਚਰ","ਪ੍ਰਤਾਪ ਸਿੰਘ ਕੈਰੋਂ","ਗੋਪੀ ਚੰਦ ਭਾਰਗਵ"],"explanation":"ਜਨਵਰੀ 1956 ਵਿੱਚ ਸੱਚਰ ਦੀ ਥਾਂ ਕੈਰੋਂ ਮੁੱਖ ਮੰਤਰੀ ਬਣੇ ਤੇ ਜੂਨ 1964 ਤੱਕ ਅਹੁਦੇ ’ਤੇ ਰਹੇ।"}),
  // https://cms.neva.gov.in/NeVA/PB/FileStructures/Notices/abe54cbd-3d10-408a-bf29-121d8913c189.pdf#page=9
  G("PGK-001-GAP-683","chiefMinisters","Hard",3,
    {"stem":"When was President’s Rule first imposed in Punjab after Independence?","options":["1966","1956","1949","1951"],"explanation":"It began in June 1951 after Bhargava’s second term and ended in April 1952."},
    {"stem":"आज़ादी के बाद पंजाब में पहली बार राष्ट्रपति शासन किस वर्ष लगा?","options":["1966","1956","1949","1951"],"explanation":"भार्गव के दूसरे कार्यकाल के बाद जून 1951 में राष्ट्रपति शासन लगा। यह अप्रैल 1952 में समाप्त हुआ।"},
    {"stem":"ਆਜ਼ਾਦੀ ਤੋਂ ਬਾਅਦ ਪੰਜਾਬ ਵਿੱਚ ਪਹਿਲੀ ਵਾਰ ਰਾਸ਼ਟਰਪਤੀ ਰਾਜ ਕਿਹੜੇ ਸਾਲ ਲੱਗਿਆ?","options":["1966","1956","1949","1951"],"explanation":"ਭਾਰਗਵ ਦੀ ਦੂਜੀ ਪਾਰੀ ਮਗਰੋਂ ਜੂਨ 1951 ਵਿੱਚ ਰਾਸ਼ਟਰਪਤੀ ਰਾਜ ਲੱਗਿਆ। ਇਹ ਅਪਰੈਲ 1952 ਵਿੱਚ ਖ਼ਤਮ ਹੋਇਆ।"}),
  // https://cms.neva.gov.in/NeVA/PB/FileStructures/Notices/abe54cbd-3d10-408a-bf29-121d8913c189.pdf#page=9
  G("PGK-001-GAP-684","chiefMinisters","Hard",1,
    {"stem":"Whose term as Chief Minister ended when President’s Rule began in Punjab in July 1966?","options":["Bhim Sen Sachar","Ram Kishan","Partap Singh Kairon","Gopi Chand Bhargava"],"explanation":"Ram Kishan left office in July. Central rule continued until reorganisation in November."},
    {"stem":"जुलाई 1966 में पंजाब में राष्ट्रपति शासन लगने से किस मुख्यमंत्री का कार्यकाल समाप्त हुआ?","options":["भीम सेन सच्चर","राम किशन","प्रताप सिंह कैरों","गोपी चंद भार्गव"],"explanation":"राम किशन ने जुलाई में पद छोड़ा। नवंबर में पुनर्गठन तक राष्ट्रपति शासन रहा।"},
    {"stem":"ਜੁਲਾਈ 1966 ਵਿੱਚ ਪੰਜਾਬ ’ਚ ਰਾਸ਼ਟਰਪਤੀ ਰਾਜ ਲੱਗਣ ਨਾਲ ਕਿਸ ਮੁੱਖ ਮੰਤਰੀ ਦਾ ਕਾਰਜਕਾਲ ਮੁੱਕਿਆ?","options":["ਭੀਮ ਸੈਨ ਸੱਚਰ","ਰਾਮ ਕਿਸ਼ਨ","ਪ੍ਰਤਾਪ ਸਿੰਘ ਕੈਰੋਂ","ਗੋਪੀ ਚੰਦ ਭਾਰਗਵ"],"explanation":"ਰਾਮ ਕਿਸ਼ਨ ਨੇ ਜੁਲਾਈ ਵਿੱਚ ਅਹੁਦਾ ਛੱਡਿਆ। ਨਵੰਬਰ ਵਿੱਚ ਪੁਨਰਗਠਨ ਤੱਕ ਰਾਸ਼ਟਰਪਤੀ ਰਾਜ ਰਿਹਾ।"}),
  // https://cms.neva.gov.in/NeVA/PB/FileStructures/Notices/abe54cbd-3d10-408a-bf29-121d8913c189.pdf#page=9
  G("PGK-001-GAP-685","chiefMinisters","Easy",2,
    {"stem":"Who took oath as Chief Minister of reorganised Punjab on 1 November 1966?","options":["Parkash Singh Badal","Lachhman Singh Gill","Giani Gurmukh Singh Musafir","Gurnam Singh"],"explanation":"Musafir led the government until the change of ministry in March 1967."},
    {"stem":"1 नवंबर 1966 को पुनर्गठित पंजाब के मुख्यमंत्री के रूप में किसने शपथ ली?","options":["प्रकाश सिंह बादल","लछमन सिंह गिल","ज्ञानी गुरमुख सिंह मुसाफिर","गुरनाम सिंह"],"explanation":"मुसाफिर मार्च 1967 में सरकार बदलने तक मुख्यमंत्री रहे।"},
    {"stem":"1 ਨਵੰਬਰ 1966 ਨੂੰ ਪੁਨਰਗਠਿਤ ਪੰਜਾਬ ਦੇ ਮੁੱਖ ਮੰਤਰੀ ਵਜੋਂ ਕਿਸ ਨੇ ਸਹੁੰ ਚੁੱਕੀ?","options":["ਪ੍ਰਕਾਸ਼ ਸਿੰਘ ਬਾਦਲ","ਲਛਮਣ ਸਿੰਘ ਗਿੱਲ","ਗਿਆਨੀ ਗੁਰਮੁਖ ਸਿੰਘ ਮੁਸਾਫ਼ਿਰ","ਗੁਰਨਾਮ ਸਿੰਘ"],"explanation":"ਮੁਸਾਫ਼ਿਰ ਮਾਰਚ 1967 ਵਿੱਚ ਸਰਕਾਰ ਬਦਲਣ ਤੱਕ ਮੁੱਖ ਮੰਤਰੀ ਰਹੇ।"}),
  // https://indianexpress.com/article/political-pulse/punjab-assembly-elections-a-short-political-history-of-punjab-7716790/
  G("PGK-001-GAP-686","chiefMinisters","Medium",2,
    {"stem":"Who headed Punjab’s first non-Congress coalition government in 1967?","options":["Lachhman Singh Gill","Giani Gurmukh Singh Musafir","Gurnam Singh","Parkash Singh Badal"],"explanation":"Gurnam Singh led the coalition until a split among Akali legislators in November."},
    {"stem":"1967 में पंजाब की पहली गैर-कांग्रेसी गठबंधन सरकार का नेतृत्व किसने किया?","options":["लछमन सिंह गिल","ज्ञानी गुरमुख सिंह मुसाफिर","गुरनाम सिंह","प्रकाश सिंह बादल"],"explanation":"नवंबर में अकाली विधायकों में फूट पड़ने तक गुरनाम सिंह गठबंधन सरकार के मुखिया रहे।"},
    {"stem":"1967 ਵਿੱਚ ਪੰਜਾਬ ਦੀ ਪਹਿਲੀ ਗ਼ੈਰ-ਕਾਂਗਰਸੀ ਗੱਠਜੋੜ ਸਰਕਾਰ ਦੀ ਅਗਵਾਈ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਲਛਮਣ ਸਿੰਘ ਗਿੱਲ","ਗਿਆਨੀ ਗੁਰਮੁਖ ਸਿੰਘ ਮੁਸਾਫ਼ਿਰ","ਗੁਰਨਾਮ ਸਿੰਘ","ਪ੍ਰਕਾਸ਼ ਸਿੰਘ ਬਾਦਲ"],"explanation":"ਨਵੰਬਰ ਵਿੱਚ ਅਕਾਲੀ ਵਿਧਾਇਕਾਂ ਵਿੱਚ ਫੁੱਟ ਪੈਣ ਤੱਕ ਗੁਰਨਾਮ ਸਿੰਘ ਗੱਠਜੋੜ ਸਰਕਾਰ ਦੇ ਮੁਖੀ ਰਹੇ।"}),
  // https://indianexpress.com/article/political-pulse/punjab-assembly-elections-a-short-political-history-of-punjab-7716790/
  G("PGK-001-GAP-687","chiefMinisters","Hard",3,
    {"stem":"Who formed a government with outside support from Congress after the Akali split in 1967?","options":["Parkash Singh Badal","Gurnam Singh","Giani Gurmukh Singh Musafir","Lachhman Singh Gill"],"explanation":"Gill replaced Gurnam Singh. His ministry lasted about nine months."},
    {"stem":"1967 में अकाली दल में फूट के बाद कांग्रेस के बाहरी समर्थन से किसने सरकार बनाई?","options":["प्रकाश सिंह बादल","गुरनाम सिंह","ज्ञानी गुरमुख सिंह मुसाफिर","लछमन सिंह गिल"],"explanation":"गुरनाम सिंह की जगह गिल मुख्यमंत्री बने। उनकी सरकार लगभग नौ महीने चली।"},
    {"stem":"1967 ਵਿੱਚ ਅਕਾਲੀ ਦਲ ’ਚ ਫੁੱਟ ਮਗਰੋਂ ਕਾਂਗਰਸ ਦੀ ਬਾਹਰੋਂ ਹਮਾਇਤ ਨਾਲ ਕਿਸ ਨੇ ਸਰਕਾਰ ਬਣਾਈ?","options":["ਪ੍ਰਕਾਸ਼ ਸਿੰਘ ਬਾਦਲ","ਗੁਰਨਾਮ ਸਿੰਘ","ਗਿਆਨੀ ਗੁਰਮੁਖ ਸਿੰਘ ਮੁਸਾਫ਼ਿਰ","ਲਛਮਣ ਸਿੰਘ ਗਿੱਲ"],"explanation":"ਗੁਰਨਾਮ ਸਿੰਘ ਦੀ ਥਾਂ ਗਿੱਲ ਮੁੱਖ ਮੰਤਰੀ ਬਣੇ। ਉਨ੍ਹਾਂ ਦੀ ਸਰਕਾਰ ਲਗਭਗ ਨੌਂ ਮਹੀਨੇ ਚੱਲੀ।"}),
  // https://indianexpress.com/article/political-pulse/punjab-assembly-elections-a-short-political-history-of-punjab-7716790/
  G("PGK-001-GAP-688","chiefMinisters","Medium",1,
    {"stem":"Which party joined the Akali Dal in government after Punjab’s 1969 midterm elections?","options":["Indian National Congress","Bharatiya Jana Sangh","Swatantra Party","Republican Party of India"],"explanation":"Gurnam Singh returned as the head of the Akali–Jana Sangh coalition."},
    {"stem":"1969 के मध्यावधि चुनाव के बाद पंजाब में किस दल ने अकाली दल के साथ मिलकर सरकार बनाई?","options":["भारतीय राष्ट्रीय कांग्रेस","भारतीय जनसंघ","स्वतंत्र पार्टी","रिपब्लिकन पार्टी ऑफ़ इंडिया"],"explanation":"अकाली दल और जनसंघ की गठबंधन सरकार के मुखिया गुरनाम सिंह बने।"},
    {"stem":"1969 ਦੀਆਂ ਮੱਧਕਾਲੀ ਚੋਣਾਂ ਮਗਰੋਂ ਪੰਜਾਬ ਵਿੱਚ ਕਿਸ ਪਾਰਟੀ ਨੇ ਅਕਾਲੀ ਦਲ ਨਾਲ ਮਿਲ ਕੇ ਸਰਕਾਰ ਬਣਾਈ?","options":["ਭਾਰਤੀ ਰਾਸ਼ਟਰੀ ਕਾਂਗਰਸ","ਭਾਰਤੀ ਜਨਸੰਘ","ਸੁਤੰਤਰ ਪਾਰਟੀ","ਰਿਪਬਲਿਕਨ ਪਾਰਟੀ ਆਫ਼ ਇੰਡੀਆ"],"explanation":"ਅਕਾਲੀ ਦਲ ਤੇ ਜਨਸੰਘ ਦੀ ਗੱਠਜੋੜ ਸਰਕਾਰ ਦੇ ਮੁਖੀ ਗੁਰਨਾਮ ਸਿੰਘ ਬਣੇ।"}),
  // https://cms.neva.gov.in/NeVA/PB/FileStructures/Notices/abe54cbd-3d10-408a-bf29-121d8913c189.pdf#page=9
  G("PGK-001-GAP-689","chiefMinisters","Medium",0,
    {"stem":"In which year did Parkash Singh Badal first become Chief Minister of Punjab?","options":["1970","1977","1967","1969"],"explanation":"Badal took over from Gurnam Singh in March 1970. His second term began in 1977."},
    {"stem":"प्रकाश सिंह बादल पहली बार किस वर्ष पंजाब के मुख्यमंत्री बने?","options":["1970","1977","1967","1969"],"explanation":"मार्च 1970 में बादल ने गुरनाम सिंह की जगह ली। उनका दूसरा कार्यकाल 1977 में शुरू हुआ।"},
    {"stem":"ਪ੍ਰਕਾਸ਼ ਸਿੰਘ ਬਾਦਲ ਪਹਿਲੀ ਵਾਰ ਕਿਹੜੇ ਸਾਲ ਪੰਜਾਬ ਦੇ ਮੁੱਖ ਮੰਤਰੀ ਬਣੇ?","options":["1970","1977","1967","1969"],"explanation":"ਮਾਰਚ 1970 ਵਿੱਚ ਬਾਦਲ ਨੇ ਗੁਰਨਾਮ ਸਿੰਘ ਦੀ ਥਾਂ ਲਈ। ਉਨ੍ਹਾਂ ਦੀ ਦੂਜੀ ਪਾਰੀ 1977 ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਈ।"}),
  // https://www.presidentofindia.gov.in/former-president/giani-zail-singh
  G("PGK-001-GAP-690","chiefMinisters","Easy",2,
    {"stem":"Which former Punjab Chief Minister became India’s seventh President?","options":["Beant Singh","Surjit Singh Barnala","Giani Zail Singh","Darbara Singh"],"explanation":"Giani Zail Singh served as President from 1982 to 1987."},
    {"stem":"पंजाब के कौन से पूर्व मुख्यमंत्री भारत के सातवें राष्ट्रपति बने?","options":["बेअंत सिंह","सुरजीत सिंह बरनाला","ज्ञानी ज़ैल सिंह","दरबारा सिंह"],"explanation":"ज्ञानी ज़ैल सिंह 1982 से 1987 तक भारत के राष्ट्रपति रहे।"},
    {"stem":"ਪੰਜਾਬ ਦੇ ਕਿਹੜੇ ਸਾਬਕਾ ਮੁੱਖ ਮੰਤਰੀ ਭਾਰਤ ਦੇ ਸੱਤਵੇਂ ਰਾਸ਼ਟਰਪਤੀ ਬਣੇ?","options":["ਬੇਅੰਤ ਸਿੰਘ","ਸੁਰਜੀਤ ਸਿੰਘ ਬਰਨਾਲਾ","ਗਿਆਨੀ ਜ਼ੈਲ ਸਿੰਘ","ਦਰਬਾਰਾ ਸਿੰਘ"],"explanation":"ਗਿਆਨੀ ਜ਼ੈਲ ਸਿੰਘ 1982 ਤੋਂ 1987 ਤੱਕ ਭਾਰਤ ਦੇ ਰਾਸ਼ਟਰਪਤੀ ਰਹੇ।"}),
  // https://cms.neva.gov.in/NeVA/PB/FileStructures/Notices/abe54cbd-3d10-408a-bf29-121d8913c189.pdf#page=9
  G("PGK-001-GAP-691","chiefMinisters","Medium",0,
    {"stem":"Which Chief Minister led Punjab from June 1980 until President’s Rule in October 1983?","options":["Darbara Singh","Surjit Singh Barnala","Beant Singh","Giani Zail Singh"],"explanation":"Darbara Singh headed the Congress government between these two dates."},
    {"stem":"जून 1980 से अक्तूबर 1983 में राष्ट्रपति शासन लगने तक पंजाब के मुख्यमंत्री कौन थे?","options":["दरबारा सिंह","सुरजीत सिंह बरनाला","बेअंत सिंह","ज्ञानी ज़ैल सिंह"],"explanation":"इस दौरान पंजाब में दरबारा सिंह के नेतृत्व में कांग्रेस की सरकार थी।"},
    {"stem":"ਜੂਨ 1980 ਤੋਂ ਅਕਤੂਬਰ 1983 ਵਿੱਚ ਰਾਸ਼ਟਰਪਤੀ ਰਾਜ ਲੱਗਣ ਤੱਕ ਪੰਜਾਬ ਦੇ ਮੁੱਖ ਮੰਤਰੀ ਕੌਣ ਸਨ?","options":["ਦਰਬਾਰਾ ਸਿੰਘ","ਸੁਰਜੀਤ ਸਿੰਘ ਬਰਨਾਲਾ","ਬੇਅੰਤ ਸਿੰਘ","ਗਿਆਨੀ ਜ਼ੈਲ ਸਿੰਘ"],"explanation":"ਇਸ ਸਮੇਂ ਪੰਜਾਬ ਵਿੱਚ ਦਰਬਾਰਾ ਸਿੰਘ ਦੀ ਅਗਵਾਈ ਹੇਠ ਕਾਂਗਰਸ ਦੀ ਸਰਕਾਰ ਸੀ।"}),
  // https://punjabrajbhavan.gov.in/home/formerGovernors
  G("PGK-001-GAP-692","governors","Easy",3,
    {"stem":"Who was the first Governor of East Punjab after Independence?","options":["N. V. Gadgil","C. P. N. Singh","Dharam Vira","C. M. Trivedi"],"explanation":"Trivedi assumed office on 15 August 1947 and served until March 1953."},
    {"stem":"आज़ादी के बाद पूर्वी पंजाब के पहले राज्यपाल कौन थे?","options":["एन. वी. गाडगिल","सी. पी. एन. सिंह","धर्मवीर","सी. एम. त्रिवेदी"],"explanation":"त्रिवेदी ने 15 अगस्त 1947 को पद सँभाला और मार्च 1953 तक राज्यपाल रहे।"},
    {"stem":"ਆਜ਼ਾਦੀ ਮਗਰੋਂ ਪੂਰਬੀ ਪੰਜਾਬ ਦੇ ਪਹਿਲੇ ਰਾਜਪਾਲ ਕੌਣ ਸਨ?","options":["ਐੱਨ. ਵੀ. ਗਾਡਗਿਲ","ਸੀ. ਪੀ. ਐੱਨ. ਸਿੰਘ","ਧਰਮਵੀਰ","ਸੀ. ਐੱਮ. ਤ੍ਰਿਵੇਦੀ"],"explanation":"ਤ੍ਰਿਵੇਦੀ ਨੇ 15 ਅਗਸਤ 1947 ਨੂੰ ਅਹੁਦਾ ਸੰਭਾਲਿਆ ਤੇ ਮਾਰਚ 1953 ਤੱਕ ਰਾਜਪਾਲ ਰਹੇ।"}),
  // https://punjabrajbhavan.gov.in/home/formerGovernors
  G("PGK-001-GAP-693","governors","Hard",2,
    {"stem":"Who was Governor when PEPSU merged with Punjab in 1956?","options":["Dharam Vira","N. V. Gadgil","C. P. N. Singh","C. M. Trivedi"],"explanation":"C. P. N. Singh’s tenure ran from March 1953 to September 1958."},
    {"stem":"1956 में पेप्सू के पंजाब में विलय के समय राज्यपाल कौन थे?","options":["धर्मवीर","एन. वी. गाडगिल","सी. पी. एन. सिंह","सी. एम. त्रिवेदी"],"explanation":"सी. पी. एन. सिंह मार्च 1953 से सितंबर 1958 तक राज्यपाल रहे।"},
    {"stem":"1956 ਵਿੱਚ ਪੈਪਸੂ ਦੇ ਪੰਜਾਬ ਨਾਲ ਰਲੇਵੇਂ ਵੇਲੇ ਰਾਜਪਾਲ ਕੌਣ ਸਨ?","options":["ਧਰਮਵੀਰ","ਐੱਨ. ਵੀ. ਗਾਡਗਿਲ","ਸੀ. ਪੀ. ਐੱਨ. ਸਿੰਘ","ਸੀ. ਐੱਮ. ਤ੍ਰਿਵੇਦੀ"],"explanation":"ਸੀ. ਪੀ. ਐੱਨ. ਸਿੰਘ ਮਾਰਚ 1953 ਤੋਂ ਸਤੰਬਰ 1958 ਤੱਕ ਰਾਜਪਾਲ ਰਹੇ।"}),
  // https://punjabrajbhavan.gov.in/home/formerGovernors
  G("PGK-001-GAP-694","governors","Medium",2,
    {"stem":"Who served as Governor of Punjab both before and immediately after the reorganisation of November 1966?","options":["N. V. Gadgil","C. M. Trivedi","Dharam Vira","C. P. N. Singh"],"explanation":"Dharam Vira took office in June 1966 and served until 1967."},
    {"stem":"नवंबर 1966 के पुनर्गठन से ठीक पहले और उसके तुरंत बाद पंजाब के राज्यपाल कौन थे?","options":["एन. वी. गाडगिल","सी. एम. त्रिवेदी","धर्मवीर","सी. पी. एन. सिंह"],"explanation":"धर्मवीर ने जून 1966 में पद सँभाला और 1967 तक राज्यपाल रहे।"},
    {"stem":"ਨਵੰਬਰ 1966 ਦੇ ਪੁਨਰਗਠਨ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਤੇ ਤੁਰੰਤ ਬਾਅਦ ਪੰਜਾਬ ਦੇ ਰਾਜਪਾਲ ਕੌਣ ਸਨ?","options":["ਐੱਨ. ਵੀ. ਗਾਡਗਿਲ","ਸੀ. ਐੱਮ. ਤ੍ਰਿਵੇਦੀ","ਧਰਮਵੀਰ","ਸੀ. ਪੀ. ਐੱਨ. ਸਿੰਘ"],"explanation":"ਧਰਮਵੀਰ ਨੇ ਜੂਨ 1966 ਵਿੱਚ ਅਹੁਦਾ ਸੰਭਾਲਿਆ ਤੇ 1967 ਤੱਕ ਰਾਜਪਾਲ ਰਹੇ।"}),
  // https://chandigarh.gov.in/previous-administrators
  G("PGK-001-GAP-695","governors","Hard",3,
    {"stem":"Which Punjab Governor took charge as Administrator of Chandigarh on 1 June 1984?","options":["K. T. Satarwala","S. S. Ray","Arjun Singh","B. D. Pande"],"explanation":"B. D. Pande held this additional charge until early July, when K. T. Satarwala took over."},
    {"stem":"1 जून 1984 को पंजाब के किस राज्यपाल ने चंडीगढ़ के प्रशासक का पद सँभाला?","options":["के. टी. सतरावाला","एस. एस. रे","अर्जुन सिंह","बी. डी. पांडे"],"explanation":"बी. डी. पांडे के पास जुलाई के शुरू तक यह अतिरिक्त ज़िम्मेदारी रही। फिर के. टी. सतरावाला ने पद सँभाला।"},
    {"stem":"1 ਜੂਨ 1984 ਨੂੰ ਪੰਜਾਬ ਦੇ ਕਿਸ ਰਾਜਪਾਲ ਨੇ ਚੰਡੀਗੜ੍ਹ ਦੇ ਪ੍ਰਸ਼ਾਸਕ ਦਾ ਅਹੁਦਾ ਸੰਭਾਲਿਆ?","options":["ਕੇ. ਟੀ. ਸਤਰਾਵਾਲਾ","ਐੱਸ. ਐੱਸ. ਰੇਅ","ਅਰਜੁਨ ਸਿੰਘ","ਬੀ. ਡੀ. ਪਾਂਡੇ"],"explanation":"ਬੀ. ਡੀ. ਪਾਂਡੇ ਕੋਲ ਜੁਲਾਈ ਦੇ ਸ਼ੁਰੂ ਤੱਕ ਇਹ ਵਾਧੂ ਜ਼ਿੰਮੇਵਾਰੀ ਰਹੀ। ਫਿਰ ਕੇ. ਟੀ. ਸਤਰਾਵਾਲਾ ਨੇ ਅਹੁਦਾ ਸੰਭਾਲਿਆ।"}),
  // https://punjabrajbhavan.gov.in/home/postIndependent
  G("PGK-001-GAP-696","governors","Medium",2,
    {"stem":"Who was Governor of Punjab when the Rajiv–Longowal Accord was signed in July 1985?","options":["S. S. Ray","B. D. Pande","Arjun Singh","K. T. Satarwala"],"explanation":"Arjun Singh’s term as Governor lasted from March to November 1985."},
    {"stem":"जुलाई 1985 में राजीव–लोंगोवाल समझौते के समय पंजाब के राज्यपाल कौन थे?","options":["एस. एस. रे","बी. डी. पांडे","अर्जुन सिंह","के. टी. सतरावाला"],"explanation":"अर्जुन सिंह मार्च से नवंबर 1985 तक पंजाब के राज्यपाल रहे।"},
    {"stem":"ਜੁਲਾਈ 1985 ਵਿੱਚ ਰਾਜੀਵ–ਲੌਂਗੋਵਾਲ ਸਮਝੌਤੇ ਵੇਲੇ ਪੰਜਾਬ ਦੇ ਰਾਜਪਾਲ ਕੌਣ ਸਨ?","options":["ਐੱਸ. ਐੱਸ. ਰੇਅ","ਬੀ. ਡੀ. ਪਾਂਡੇ","ਅਰਜੁਨ ਸਿੰਘ","ਕੇ. ਟੀ. ਸਤਰਾਵਾਲਾ"],"explanation":"ਅਰਜੁਨ ਸਿੰਘ ਮਾਰਚ ਤੋਂ ਨਵੰਬਰ 1985 ਤੱਕ ਪੰਜਾਬ ਦੇ ਰਾਜਪਾਲ ਰਹੇ।"}),
  // https://punjabrajbhavan.gov.in/home/postIndependent
  G("PGK-001-GAP-697","governors","Hard",0,
    {"stem":"Who succeeded Shankar Dayal Sharma as Governor of Punjab in April 1986?","options":["S. S. Ray","K. T. Satarwala","Arjun Singh","B. D. Pande"],"explanation":"Siddhartha Shankar Ray took office in April 1986 and served until December 1989."},
    {"stem":"अप्रैल 1986 में शंकर दयाल शर्मा के बाद पंजाब के राज्यपाल कौन बने?","options":["एस. एस. रे","के. टी. सतरावाला","अर्जुन सिंह","बी. डी. पांडे"],"explanation":"सिद्धार्थ शंकर रे अप्रैल 1986 से दिसंबर 1989 तक राज्यपाल रहे।"},
    {"stem":"ਅਪਰੈਲ 1986 ਵਿੱਚ ਸ਼ੰਕਰ ਦਿਆਲ ਸ਼ਰਮਾ ਤੋਂ ਬਾਅਦ ਪੰਜਾਬ ਦੇ ਰਾਜਪਾਲ ਕੌਣ ਬਣੇ?","options":["ਐੱਸ. ਐੱਸ. ਰੇਅ","ਕੇ. ਟੀ. ਸਤਰਾਵਾਲਾ","ਅਰਜੁਨ ਸਿੰਘ","ਬੀ. ਡੀ. ਪਾਂਡੇ"],"explanation":"ਸਿਧਾਰਥ ਸ਼ੰਕਰ ਰੇਅ ਅਪਰੈਲ 1986 ਤੋਂ ਦਸੰਬਰ 1989 ਤੱਕ ਰਾਜਪਾਲ ਰਹੇ।"}),
  // https://indianexpress.com/article/cities/chandigarh/military-digest-40-years-of-operation-black-thunder-i-in-golden-temple-10668642/?category=22
  G("PGK-001-GAP-698","politicalHistory","Easy",1,
    {"stem":"What was the name of the Indian Army operation at the Golden Temple complex in June 1984?","options":["Operation Meghdoot","Operation Blue Star","Operation Vijay","Operation Black Thunder"],"explanation":"Operation Blue Star took place in Amritsar in June 1984. The Black Thunder operations came later."},
    {"stem":"जून 1984 में अमृतसर के स्वर्ण मंदिर परिसर में भारतीय सेना की कार्रवाई का नाम क्या था?","options":["ऑपरेशन मेघदूत","ऑपरेशन ब्लू स्टार","ऑपरेशन विजय","ऑपरेशन ब्लैक थंडर"],"explanation":"जून 1984 में अमृतसर में ऑपरेशन ब्लू स्टार हुआ। ब्लैक थंडर की कार्रवाइयाँ बाद में हुईं।"},
    {"stem":"ਜੂਨ 1984 ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਦੇ ਸ੍ਰੀ ਦਰਬਾਰ ਸਾਹਿਬ ਕੰਪਲੈਕਸ ਵਿੱਚ ਭਾਰਤੀ ਫ਼ੌਜ ਦੀ ਕਾਰਵਾਈ ਦਾ ਨਾਂ ਕੀ ਸੀ?","options":["ਆਪਰੇਸ਼ਨ ਮੇਘਦੂਤ","ਆਪਰੇਸ਼ਨ ਬਲੂ ਸਟਾਰ","ਆਪਰੇਸ਼ਨ ਵਿਜੈ","ਆਪਰੇਸ਼ਨ ਬਲੈਕ ਥੰਡਰ"],"explanation":"ਜੂਨ 1984 ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਵਿਖੇ ਆਪਰੇਸ਼ਨ ਬਲੂ ਸਟਾਰ ਹੋਇਆ। ਬਲੈਕ ਥੰਡਰ ਦੀਆਂ ਕਾਰਵਾਈਆਂ ਬਾਅਦ ਵਿੱਚ ਹੋਈਆਂ।"}),
  // https://indianexpress.com/article/explained/a-history-of-lok-sabha-elections-indiras-triumph-tragedy-9314864/
  G("PGK-001-GAP-699","politicalHistory","Easy",3,
    {"stem":"Which event immediately preceded the anti-Sikh violence of late October and early November 1984?","options":["The signing of the Punjab Accord","The assassination of Harchand Singh Longowal","The dismissal of the Barnala government","The assassination of Indira Gandhi"],"explanation":"Indira Gandhi was assassinated on 31 October 1984. Attacks on Sikhs followed in Delhi and elsewhere."},
    {"stem":"अक्तूबर के अंत और नवंबर 1984 के शुरू में हुई सिख विरोधी हिंसा से ठीक पहले कौन सी घटना हुई?","options":["पंजाब समझौते पर हस्ताक्षर","हरचंद सिंह लोंगोवाल की हत्या","बरनाला सरकार की बर्खास्तगी","इंदिरा गांधी की हत्या"],"explanation":"31 अक्तूबर 1984 को इंदिरा गांधी की हत्या हुई। इसके बाद दिल्ली और अन्य जगहों पर सिखों पर हमले हुए।"},
    {"stem":"ਅਕਤੂਬਰ ਦੇ ਅਖੀਰ ਤੇ ਨਵੰਬਰ 1984 ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਹੋਈ ਸਿੱਖ ਵਿਰੋਧੀ ਹਿੰਸਾ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਕਿਹੜੀ ਘਟਨਾ ਵਾਪਰੀ?","options":["ਪੰਜਾਬ ਸਮਝੌਤੇ ’ਤੇ ਦਸਤਖ਼ਤ","ਹਰਚੰਦ ਸਿੰਘ ਲੌਂਗੋਵਾਲ ਦਾ ਕਤਲ","ਬਰਨਾਲਾ ਸਰਕਾਰ ਦੀ ਬਰਖ਼ਾਸਤਗੀ","ਇੰਦਰਾ ਗਾਂਧੀ ਦਾ ਕਤਲ"],"explanation":"31 ਅਕਤੂਬਰ 1984 ਨੂੰ ਇੰਦਰਾ ਗਾਂਧੀ ਦਾ ਕਤਲ ਹੋਇਆ। ਇਸ ਮਗਰੋਂ ਦਿੱਲੀ ਤੇ ਹੋਰ ਥਾਵਾਂ ’ਤੇ ਸਿੱਖਾਂ ਉੱਤੇ ਹਮਲੇ ਹੋਏ।"}),
  // https://indianexpress.com/article/political-pulse/punjab-assembly-elections-a-short-political-history-of-punjab-7716790/
  G("PGK-001-GAP-700","politicalHistory","Medium",1,
    {"stem":"Who formed the Punjab government after the Assembly elections held shortly after the 1985 Punjab Accord?","options":["Darbara Singh","Surjit Singh Barnala","Giani Zail Singh","Beant Singh"],"explanation":"The Akali Dal won the election and Barnala became Chief Minister in September."},
    {"stem":"1985 के पंजाब समझौते के बाद हुए विधानसभा चुनाव जीतकर किसने सरकार बनाई?","options":["दरबारा सिंह","सुरजीत सिंह बरनाला","ज्ञानी ज़ैल सिंह","बेअंत सिंह"],"explanation":"अकाली दल चुनाव जीता और सितंबर में बरनाला मुख्यमंत्री बने।"},
    {"stem":"1985 ਦੇ ਪੰਜਾਬ ਸਮਝੌਤੇ ਤੋਂ ਕੁਝ ਸਮੇਂ ਬਾਅਦ ਹੋਈਆਂ ਵਿਧਾਨ ਸਭਾ ਚੋਣਾਂ ਜਿੱਤ ਕੇ ਕਿਸ ਨੇ ਸਰਕਾਰ ਬਣਾਈ?","options":["ਦਰਬਾਰਾ ਸਿੰਘ","ਸੁਰਜੀਤ ਸਿੰਘ ਬਰਨਾਲਾ","ਗਿਆਨੀ ਜ਼ੈਲ ਸਿੰਘ","ਬੇਅੰਤ ਸਿੰਘ"],"explanation":"ਅਕਾਲੀ ਦਲ ਨੇ ਚੋਣਾਂ ਜਿੱਤੀਆਂ ਤੇ ਸਤੰਬਰ ਵਿੱਚ ਬਰਨਾਲਾ ਮੁੱਖ ਮੰਤਰੀ ਬਣੇ।"}),
  // https://indianexpress.com/article/cities/chandigarh/military-digest-40-years-of-operation-black-thunder-i-in-golden-temple-10668642/?category=22
  G("PGK-001-GAP-701","politicalHistory","Medium",1,
    {"stem":"In which year did Operation Black Thunder II take place in Amritsar?","options":["1986","1988","1984","1992"],"explanation":"The second operation took place in May 1988, two years after the first."},
    {"stem":"अमृतसर में ऑपरेशन ब्लैक थंडर का दूसरा चरण किस वर्ष हुआ?","options":["1986","1988","1984","1992"],"explanation":"पहली कार्रवाई के दो साल बाद मई 1988 में दूसरी कार्रवाई हुई।"},
    {"stem":"ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਆਪਰੇਸ਼ਨ ਬਲੈਕ ਥੰਡਰ ਦੀ ਦੂਜੀ ਕਾਰਵਾਈ ਕਿਹੜੇ ਸਾਲ ਹੋਈ?","options":["1986","1988","1984","1992"],"explanation":"ਪਹਿਲੀ ਕਾਰਵਾਈ ਤੋਂ ਦੋ ਸਾਲ ਬਾਅਦ ਮਈ 1988 ਵਿੱਚ ਦੂਜੀ ਕਾਰਵਾਈ ਹੋਈ।"}),
  // https://indianexpress.com/article/political-pulse/punjab-assembly-elections-a-short-political-history-of-punjab-7716790/
  G("PGK-001-GAP-702","politicalHistory","Medium",2,
    {"stem":"Who became Punjab Chief Minister in 1992 after nearly five years of President’s Rule?","options":["Giani Zail Singh","Darbara Singh","Beant Singh","Surjit Singh Barnala"],"explanation":"The Akali Dal boycotted the election and Beant Singh headed the new Congress government."},
    {"stem":"लगभग पाँच साल के राष्ट्रपति शासन के बाद 1992 में पंजाब के मुख्यमंत्री कौन बने?","options":["ज्ञानी ज़ैल सिंह","दरबारा सिंह","बेअंत सिंह","सुरजीत सिंह बरनाला"],"explanation":"अकाली दल ने चुनाव का बहिष्कार किया। कांग्रेस की नई सरकार के मुखिया बेअंत सिंह बने।"},
    {"stem":"ਲਗਭਗ ਪੰਜ ਸਾਲ ਦੇ ਰਾਸ਼ਟਰਪਤੀ ਰਾਜ ਮਗਰੋਂ 1992 ਵਿੱਚ ਪੰਜਾਬ ਦੇ ਮੁੱਖ ਮੰਤਰੀ ਕੌਣ ਬਣੇ?","options":["ਗਿਆਨੀ ਜ਼ੈਲ ਸਿੰਘ","ਦਰਬਾਰਾ ਸਿੰਘ","ਬੇਅੰਤ ਸਿੰਘ","ਸੁਰਜੀਤ ਸਿੰਘ ਬਰਨਾਲਾ"],"explanation":"ਅਕਾਲੀ ਦਲ ਨੇ ਚੋਣਾਂ ਦਾ ਬਾਈਕਾਟ ਕੀਤਾ। ਕਾਂਗਰਸ ਦੀ ਨਵੀਂ ਸਰਕਾਰ ਦੇ ਮੁਖੀ ਬੇਅੰਤ ਸਿੰਘ ਬਣੇ।"}),
  // https://indianexpress.com/article/political-pulse/punjab-assembly-elections-a-short-political-history-of-punjab-7716790/
  G("PGK-001-GAP-703","politicalHistory","Medium",1,
    {"stem":"Who immediately succeeded Beant Singh after his assassination in 1995?","options":["Parkash Singh Badal","Harcharan Singh Brar","Amarinder Singh","Rajinder Kaur Bhattal"],"explanation":"Brar took office first. Bhattal succeeded him in November 1996."},
    {"stem":"1995 में बेअंत सिंह की हत्या के तुरंत बाद पंजाब के मुख्यमंत्री कौन बने?","options":["प्रकाश सिंह बादल","हरचरण सिंह बराड़","अमरिंदर सिंह","राजिंदर कौर भट्ठल"],"explanation":"पहले बराड़ ने पद सँभाला। नवंबर 1996 में भट्ठल उनकी जगह मुख्यमंत्री बनीं।"},
    {"stem":"1995 ਵਿੱਚ ਬੇਅੰਤ ਸਿੰਘ ਦੇ ਕਤਲ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਪੰਜਾਬ ਦੇ ਮੁੱਖ ਮੰਤਰੀ ਕੌਣ ਬਣੇ?","options":["ਪ੍ਰਕਾਸ਼ ਸਿੰਘ ਬਾਦਲ","ਹਰਚਰਨ ਸਿੰਘ ਬਰਾੜ","ਅਮਰਿੰਦਰ ਸਿੰਘ","ਰਾਜਿੰਦਰ ਕੌਰ ਭੱਠਲ"],"explanation":"ਪਹਿਲਾਂ ਬਰਾੜ ਨੇ ਅਹੁਦਾ ਸੰਭਾਲਿਆ। ਨਵੰਬਰ 1996 ਵਿੱਚ ਭੱਠਲ ਉਨ੍ਹਾਂ ਦੀ ਥਾਂ ਮੁੱਖ ਮੰਤਰੀ ਬਣੇ।"}),
  // https://indianexpress.com/article/political-pulse/punjab-assembly-elections-a-short-political-history-of-punjab-7716790/
  G("PGK-001-GAP-704","politicalHistory","Easy",2,
    {"stem":"Who was the first woman to serve as Chief Minister of Punjab?","options":["Harsimrat Kaur Badal","Surjit Kaur Barnala","Rajinder Kaur Bhattal","Preneet Kaur"],"explanation":"Bhattal headed the Punjab government from November 1996 to February 1997."},
    {"stem":"पंजाब की पहली महिला मुख्यमंत्री कौन थीं?","options":["हरसिमरत कौर बादल","सुरजीत कौर बरनाला","राजिंदर कौर भट्ठल","परनीत कौर"],"explanation":"भट्ठल नवंबर 1996 से फ़रवरी 1997 तक पंजाब की मुख्यमंत्री रहीं।"},
    {"stem":"ਪੰਜਾਬ ਦੀ ਪਹਿਲੀ ਮਹਿਲਾ ਮੁੱਖ ਮੰਤਰੀ ਕੌਣ ਸੀ?","options":["ਹਰਸਿਮਰਤ ਕੌਰ ਬਾਦਲ","ਸੁਰਜੀਤ ਕੌਰ ਬਰਨਾਲਾ","ਰਾਜਿੰਦਰ ਕੌਰ ਭੱਠਲ","ਪ੍ਰਨੀਤ ਕੌਰ"],"explanation":"ਭੱਠਲ ਨਵੰਬਰ 1996 ਤੋਂ ਫ਼ਰਵਰੀ 1997 ਤੱਕ ਪੰਜਾਬ ਦੇ ਮੁੱਖ ਮੰਤਰੀ ਰਹੇ।"}),
  // https://indianexpress.com/article/political-pulse/punjab-assembly-elections-a-short-political-history-of-punjab-7716790/
  G("PGK-001-GAP-705","politicalHistory","Medium",0,
    {"stem":"Which party partnered the Shiromani Akali Dal in the Punjab government formed in 1997?","options":["Bharatiya Janata Party","Janata Dal","Bahujan Samaj Party","Communist Party of India"],"explanation":"The Akali Dal and BJP formed the government under Parkash Singh Badal."},
    {"stem":"1997 में पंजाब की सरकार में शिरोमणि अकाली दल की साझेदार कौन सी पार्टी थी?","options":["भारतीय जनता पार्टी","जनता दल","बहुजन समाज पार्टी","भारतीय कम्युनिस्ट पार्टी"],"explanation":"अकाली दल और भाजपा ने प्रकाश सिंह बादल के नेतृत्व में सरकार बनाई।"},
    {"stem":"1997 ਵਿੱਚ ਪੰਜਾਬ ਸਰਕਾਰ ਵਿੱਚ ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ ਦੀ ਭਾਈਵਾਲ ਕਿਹੜੀ ਪਾਰਟੀ ਸੀ?","options":["ਭਾਰਤੀ ਜਨਤਾ ਪਾਰਟੀ","ਜਨਤਾ ਦਲ","ਬਹੁਜਨ ਸਮਾਜ ਪਾਰਟੀ","ਭਾਰਤੀ ਕਮਿਊਨਿਸਟ ਪਾਰਟੀ"],"explanation":"ਅਕਾਲੀ ਦਲ ਤੇ ਭਾਜਪਾ ਨੇ ਪ੍ਰਕਾਸ਼ ਸਿੰਘ ਬਾਦਲ ਦੀ ਅਗਵਾਈ ਹੇਠ ਸਰਕਾਰ ਬਣਾਈ।"}),
  // https://indianexpress.com/article/political-pulse/punjab-assembly-elections-a-short-political-history-of-punjab-7716790/
  G("PGK-001-GAP-706","politicalHistory","Medium",3,
    {"stem":"Which election returned Punjab’s ruling Akali Dal–BJP alliance for a second consecutive term?","options":["2007","2002","2017","2012"],"explanation":"The alliance took office in 2007 and retained power in 2012, governing until 2017."},
    {"stem":"किस चुनाव में पंजाब का सत्तारूढ़ अकाली दल–भाजपा गठबंधन लगातार दूसरी बार जीता?","options":["2007","2002","2017","2012"],"explanation":"गठबंधन 2007 में सत्ता में आया और 2012 में फिर जीता। इसकी सरकार 2017 तक रही।"},
    {"stem":"ਕਿਹੜੀਆਂ ਚੋਣਾਂ ਵਿੱਚ ਪੰਜਾਬ ਦਾ ਸੱਤਾਧਾਰੀ ਅਕਾਲੀ ਦਲ–ਭਾਜਪਾ ਗੱਠਜੋੜ ਲਗਾਤਾਰ ਦੂਜੀ ਵਾਰ ਜਿੱਤਿਆ?","options":["2007","2002","2017","2012"],"explanation":"ਗੱਠਜੋੜ 2007 ਵਿੱਚ ਸੱਤਾ ਵਿੱਚ ਆਇਆ ਤੇ 2012 ਵਿੱਚ ਮੁੜ ਜਿੱਤਿਆ। ਇਸ ਦੀ ਸਰਕਾਰ 2017 ਤੱਕ ਰਹੀ।"}),
  // https://cms.neva.gov.in/NeVA/PB/FileStructures/Notices/abe54cbd-3d10-408a-bf29-121d8913c189.pdf#page=9
  G("PGK-001-GAP-707","politicalHistory","Easy",0,
    {"stem":"Who succeeded Captain Amarinder Singh as Punjab Chief Minister in September 2021?","options":["Charanjit Singh Channi","Sukhjinder Singh Randhawa","Bhagwant Mann","Navjot Singh Sidhu"],"explanation":"Channi served from September 2021 until Mann took office in March 2022."},
    {"stem":"सितंबर 2021 में कैप्टन अमरिंदर सिंह के बाद पंजाब के मुख्यमंत्री कौन बने?","options":["चरणजीत सिंह चन्नी","सुखजिंदर सिंह रंधावा","भगवंत मान","नवजोत सिंह सिद्धू"],"explanation":"चन्नी सितंबर 2021 से मार्च 2022 में मान के पद सँभालने तक मुख्यमंत्री रहे।"},
    {"stem":"ਸਤੰਬਰ 2021 ਵਿੱਚ ਕੈਪਟਨ ਅਮਰਿੰਦਰ ਸਿੰਘ ਤੋਂ ਬਾਅਦ ਪੰਜਾਬ ਦੇ ਮੁੱਖ ਮੰਤਰੀ ਕੌਣ ਬਣੇ?","options":["ਚਰਨਜੀਤ ਸਿੰਘ ਚੰਨੀ","ਸੁਖਜਿੰਦਰ ਸਿੰਘ ਰੰਧਾਵਾ","ਭਗਵੰਤ ਮਾਨ","ਨਵਜੋਤ ਸਿੰਘ ਸਿੱਧੂ"],"explanation":"ਚੰਨੀ ਸਤੰਬਰ 2021 ਤੋਂ ਮਾਰਚ 2022 ਵਿੱਚ ਮਾਨ ਦੇ ਅਹੁਦਾ ਸੰਭਾਲਣ ਤੱਕ ਮੁੱਖ ਮੰਤਰੀ ਰਹੇ।"}),
  // https://indianexpress.com/article/political-pulse/aap-congress-separate-ways-punjab-assembly-poll-9157063/
  G("PGK-001-GAP-708","politicalHistory","Easy",1,
    {"stem":"How many seats did the Aam Aadmi Party win in the 2022 Punjab Assembly election?","options":["85","92","68","77"],"explanation":"The party won 92 of the 117 seats. Congress finished second with 18."},
    {"stem":"2022 के पंजाब विधानसभा चुनाव में आम आदमी पार्टी ने कितनी सीटें जीतीं?","options":["85","92","68","77"],"explanation":"पार्टी ने 117 में से 92 सीटें जीतीं। कांग्रेस 18 सीटों के साथ दूसरे स्थान पर रही।"},
    {"stem":"2022 ਦੀਆਂ ਪੰਜਾਬ ਵਿਧਾਨ ਸਭਾ ਚੋਣਾਂ ਵਿੱਚ ਆਮ ਆਦਮੀ ਪਾਰਟੀ ਨੇ ਕਿੰਨੀਆਂ ਸੀਟਾਂ ਜਿੱਤੀਆਂ?","options":["85","92","68","77"],"explanation":"ਪਾਰਟੀ ਨੇ 117 ਵਿੱਚੋਂ 92 ਸੀਟਾਂ ਜਿੱਤੀਆਂ। ਕਾਂਗਰਸ 18 ਸੀਟਾਂ ਨਾਲ ਦੂਜੇ ਨੰਬਰ ’ਤੇ ਰਹੀ।"}),
  // https://indianexpress.com/article/cities/chandigarh/bhagwant-mann-takes-oath-as-punjab-cm-7822664/
  G("PGK-001-GAP-709","politicalHistory","Easy",3,
    {"stem":"Where did Bhagwant Mann take oath as Punjab Chief Minister in March 2022?","options":["Sangrur","Chandigarh","Dhuri","Khatkar Kalan"],"explanation":"The ceremony took place at Khatkar Kalan, Bhagat Singh’s ancestral village."},
    {"stem":"मार्च 2022 में भगवंत मान ने पंजाब के मुख्यमंत्री की शपथ कहाँ ली?","options":["संगरूर","चंडीगढ़","धूरी","खटकड़ कलाँ"],"explanation":"शपथ समारोह भगत सिंह के पैतृक गाँव खटकड़ कलाँ में हुआ।"},
    {"stem":"ਮਾਰਚ 2022 ਵਿੱਚ ਭਗਵੰਤ ਮਾਨ ਨੇ ਪੰਜਾਬ ਦੇ ਮੁੱਖ ਮੰਤਰੀ ਵਜੋਂ ਕਿੱਥੇ ਸਹੁੰ ਚੁੱਕੀ?","options":["ਸੰਗਰੂਰ","ਚੰਡੀਗੜ੍ਹ","ਧੂਰੀ","ਖਟਕੜ ਕਲਾਂ"],"explanation":"ਸਹੁੰ ਚੁੱਕ ਸਮਾਗਮ ਭਗਤ ਸਿੰਘ ਦੇ ਜੱਦੀ ਪਿੰਡ ਖਟਕੜ ਕਲਾਂ ਵਿੱਚ ਹੋਇਆ।"}),
  // https://mansa.nic.in/about-district/
  G("PGK-001-GAP-710","districtHistory","Easy",1,
    {"stem":"Mansa became a separate district in 1992. Which district had it belonged to?","options":["Faridkot","Bathinda","Patiala","Sangrur"],"explanation":"Mansa was carved out of Bathinda on 13 April 1992."},
    {"stem":"1992 में अलग ज़िला बनने से पहले मानसा किस ज़िले का हिस्सा था?","options":["फरीदकोट","बठिंडा","पटियाला","संगरूर"],"explanation":"13 अप्रैल 1992 को बठिंडा से अलग करके मानसा ज़िला बनाया गया।"},
    {"stem":"1992 ਵਿੱਚ ਵੱਖਰਾ ਜ਼ਿਲ੍ਹਾ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਮਾਨਸਾ ਕਿਸ ਜ਼ਿਲ੍ਹੇ ਦਾ ਹਿੱਸਾ ਸੀ?","options":["ਫ਼ਰੀਦਕੋਟ","ਬਠਿੰਡਾ","ਪਟਿਆਲਾ","ਸੰਗਰੂਰ"],"explanation":"13 ਅਪਰੈਲ 1992 ਨੂੰ ਬਠਿੰਡੇ ਤੋਂ ਵੱਖ ਕਰ ਕੇ ਮਾਨਸਾ ਜ਼ਿਲ੍ਹਾ ਬਣਾਇਆ ਗਿਆ।"}),
  // https://mansa.nic.in/about-district/
  G("PGK-001-GAP-711","districtHistory","Hard",2,
    {"stem":"Which town became a subdivision in Mansa district in 1993 when the tehsil office moved from Jhunir?","options":["Budhlada","Bhikhi","Sardulgarh","Bareta"],"explanation":"Sardulgarh was a sub-tehsil before the transfer of the office from Jhunir."},
    {"stem":"1993 में झुनीर से तहसील कार्यालय बदलने पर मानसा ज़िले का कौन सा कस्बा उपमंडल बना?","options":["बुढलाडा","भीखी","सरदूलगढ़","बरेटा"],"explanation":"झुनीर से तहसील कार्यालय आने से पहले सरदूलगढ़ उपतहसील था।"},
    {"stem":"1993 ਵਿੱਚ ਝੁਨੀਰ ਤੋਂ ਤਹਿਸੀਲ ਦਫ਼ਤਰ ਤਬਦੀਲ ਹੋਣ ’ਤੇ ਮਾਨਸਾ ਜ਼ਿਲ੍ਹੇ ਦਾ ਕਿਹੜਾ ਕਸਬਾ ਸਬ-ਡਿਵੀਜ਼ਨ ਬਣਿਆ?","options":["ਬੁਢਲਾਡਾ","ਭੀਖੀ","ਸਰਦੂਲਗੜ੍ਹ","ਬਰੇਟਾ"],"explanation":"ਝੁਨੀਰ ਤੋਂ ਤਹਿਸੀਲ ਦਫ਼ਤਰ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਸਰਦੂਲਗੜ੍ਹ ਸਬ-ਤਹਿਸੀਲ ਸੀ।"}),
  // https://fatehgarhsahib.nic.in/history/
  G("PGK-001-GAP-712","districtHistory","Medium",3,
    {"stem":"On which date was Fatehgarh Sahib district formed?","options":["7 November 1995","19 November 2006","1 November 1966","13 April 1992"],"explanation":"The district came into existence on Baisakhi in 1992."},
    {"stem":"फतेहगढ़ साहिब ज़िला कब बना?","options":["7 नवंबर 1995","19 नवंबर 2006","1 नवंबर 1966","13 अप्रैल 1992"],"explanation":"यह ज़िला 1992 में बैसाखी के दिन बना था।"},
    {"stem":"ਫ਼ਤਹਿਗੜ੍ਹ ਸਾਹਿਬ ਜ਼ਿਲ੍ਹਾ ਕਦੋਂ ਬਣਿਆ?","options":["7 ਨਵੰਬਰ 1995","19 ਨਵੰਬਰ 2006","1 ਨਵੰਬਰ 1966","13 ਅਪਰੈਲ 1992"],"explanation":"ਇਹ ਜ਼ਿਲ੍ਹਾ 1992 ਵਿੱਚ ਵਿਸਾਖੀ ਵਾਲੇ ਦਿਨ ਬਣਿਆ ਸੀ।"}),
  // https://nawanshahr.nic.in/history/
  G("PGK-001-GAP-713","districtHistory","Medium",0,
    {"stem":"Which two districts contributed territory to Nawanshahr district in 1995?","options":["Hoshiarpur and Jalandhar","Kapurthala and Jalandhar","Ludhiana and Rupnagar","Rupnagar and Hoshiarpur"],"explanation":"The new district combined parts of Hoshiarpur and Jalandhar on 7 November 1995."},
    {"stem":"1995 में किन दो ज़िलों के हिस्से मिलाकर नवांशहर ज़िला बनाया गया?","options":["होशियारपुर और जालंधर","कपूरथला और जालंधर","लुधियाना और रूपनगर","रूपनगर और होशियारपुर"],"explanation":"7 नवंबर 1995 को होशियारपुर और जालंधर के कुछ क्षेत्रों से नया ज़िला बना।"},
    {"stem":"1995 ਵਿੱਚ ਕਿਹੜੇ ਦੋ ਜ਼ਿਲ੍ਹਿਆਂ ਦੇ ਹਿੱਸੇ ਮਿਲਾ ਕੇ ਨਵਾਂਸ਼ਹਿਰ ਜ਼ਿਲ੍ਹਾ ਬਣਾਇਆ ਗਿਆ?","options":["ਹੁਸ਼ਿਆਰਪੁਰ ਤੇ ਜਲੰਧਰ","ਕਪੂਰਥਲਾ ਤੇ ਜਲੰਧਰ","ਲੁਧਿਆਣਾ ਤੇ ਰੂਪਨਗਰ","ਰੂਪਨਗਰ ਤੇ ਹੁਸ਼ਿਆਰਪੁਰ"],"explanation":"7 ਨਵੰਬਰ 1995 ਨੂੰ ਹੁਸ਼ਿਆਰਪੁਰ ਤੇ ਜਲੰਧਰ ਦੇ ਕੁਝ ਇਲਾਕੇ ਮਿਲਾ ਕੇ ਨਵਾਂ ਜ਼ਿਲ੍ਹਾ ਬਣਿਆ।"}),
  // https://nawanshahr.nic.in/history/
  G("PGK-001-GAP-714","districtHistory","Medium",2,
    {"stem":"In which year was Nawanshahr district officially renamed Shaheed Bhagat Singh Nagar?","options":["1995","2011","2008","2006"],"explanation":"The state issued the notification on 29 September, two days after the announcement at Khatkar Kalan."},
    {"stem":"नवांशहर ज़िले का नाम आधिकारिक रूप से शहीद भगत सिंह नगर किस साल रखा गया?","options":["1995","2011","2008","2006"],"explanation":"खटकड़ कलाँ में घोषणा के दो दिन बाद 29 सितंबर को सरकार ने अधिसूचना जारी की।"},
    {"stem":"ਨਵਾਂਸ਼ਹਿਰ ਜ਼ਿਲ੍ਹੇ ਦਾ ਸਰਕਾਰੀ ਨਾਂ ਸ਼ਹੀਦ ਭਗਤ ਸਿੰਘ ਨਗਰ ਕਿਹੜੇ ਸਾਲ ਰੱਖਿਆ ਗਿਆ?","options":["1995","2011","2008","2006"],"explanation":"ਖਟਕੜ ਕਲਾਂ ਵਿੱਚ ਐਲਾਨ ਤੋਂ ਦੋ ਦਿਨ ਬਾਅਦ 29 ਸਤੰਬਰ ਨੂੰ ਸਰਕਾਰ ਨੇ ਨੋਟੀਫ਼ਿਕੇਸ਼ਨ ਜਾਰੀ ਕੀਤਾ।"}),
  // https://nawanshahr.nic.in/history/
  G("PGK-001-GAP-715","districtHistory","Hard",3,
    {"stem":"How many districts did Punjab have immediately after Nawanshahr was formed in November 1995?","options":["17","18","15","16"],"explanation":"The creation of Nawanshahr brought the district count in Punjab to sixteen."},
    {"stem":"नवंबर 1995 में नवांशहर के गठन से पंजाब में ज़िलों की संख्या कितनी हो गई?","options":["17","18","15","16"],"explanation":"नवांशहर के गठन से पंजाब में ज़िलों की संख्या सोलह हो गई।"},
    {"stem":"ਨਵੰਬਰ 1995 ਵਿੱਚ ਨਵਾਂਸ਼ਹਿਰ ਬਣਨ ਨਾਲ ਪੰਜਾਬ ਦੇ ਜ਼ਿਲ੍ਹਿਆਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੋ ਗਈ?","options":["17","18","15","16"],"explanation":"ਨਵਾਂਸ਼ਹਿਰ ਬਣਨ ਨਾਲ ਪੰਜਾਬ ਵਿੱਚ ਜ਼ਿਲ੍ਹਿਆਂ ਦੀ ਗਿਣਤੀ ਸੋਲਾਂ ਹੋ ਗਈ।"}),
  // https://www.pau.edu/content/registrar/ssra_2019.pdf#page=7
  G("PGK-001-GAP-716","greenRevolution","Easy",0,
    {"stem":"In which year was Punjab Agricultural University established at Ludhiana?","options":["1962","1970","1957","1961"],"explanation":"The state legislature passed the university law in 1961. The university was established the following year."},
    {"stem":"लुधियाना में पंजाब कृषि विश्वविद्यालय की स्थापना किस वर्ष हुई?","options":["1962","1970","1957","1961"],"explanation":"राज्य के विधानमंडल ने 1961 में कानून पारित किया। अगले साल विश्वविद्यालय की स्थापना हुई।"},
    {"stem":"ਲੁਧਿਆਣਾ ਵਿੱਚ ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਕਿਹੜੇ ਸਾਲ ਸਥਾਪਤ ਹੋਈ?","options":["1962","1970","1957","1961"],"explanation":"ਰਾਜ ਦੇ ਵਿਧਾਨ ਮੰਡਲ ਨੇ 1961 ਵਿੱਚ ਕਾਨੂੰਨ ਪਾਸ ਕੀਤਾ। ਅਗਲੇ ਸਾਲ ਯੂਨੀਵਰਸਿਟੀ ਬਣੀ।"}),
  // https://www.pau.edu/content/registrar/ssra_2019.pdf#page=7
  G("PGK-001-GAP-717","greenRevolution","Medium",3,
    {"stem":"Punjab Agricultural University traces its origins to an agricultural college founded in 1906 in which city?","options":["Rawalpindi","Lahore","Multan","Lyallpur"],"explanation":"The college began in Lyallpur, now Faisalabad. It reopened in Amritsar after Partition."},
    {"stem":"पंजाब कृषि विश्वविद्यालय की शुरुआत किस शहर में 1906 में बने कृषि कॉलेज से मानी जाती है?","options":["रावलपिंडी","लाहौर","मुल्तान","लायलपुर"],"explanation":"कॉलेज लायलपुर में खुला था, जिसे अब फ़ैसलाबाद कहते हैं। बँटवारे के बाद कॉलेज अमृतसर में फिर खुला।"},
    {"stem":"ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਦਾ ਮੁੱਢ 1906 ਵਿੱਚ ਕਿਹੜੇ ਸ਼ਹਿਰ ’ਚ ਖੁੱਲ੍ਹੇ ਖੇਤੀਬਾੜੀ ਕਾਲਜ ਤੋਂ ਬੱਝਿਆ?","options":["ਰਾਵਲਪਿੰਡੀ","ਲਾਹੌਰ","ਮੁਲਤਾਨ","ਲਾਇਲਪੁਰ"],"explanation":"ਕਾਲਜ ਲਾਇਲਪੁਰ ਵਿੱਚ ਖੁੱਲ੍ਹਿਆ ਸੀ, ਜਿਸ ਨੂੰ ਹੁਣ ਫ਼ੈਸਲਾਬਾਦ ਕਹਿੰਦੇ ਹਨ। ਵੰਡ ਮਗਰੋਂ ਕਾਲਜ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਮੁੜ ਖੁੱਲ੍ਹਿਆ।"}),
  // https://www.pau.edu/content/registrar/ssra_2019.pdf#page=7
  G("PGK-001-GAP-718","greenRevolution","Medium",0,
    {"stem":"Which country’s land-grant university system served as the model for Punjab Agricultural University?","options":["United States","Australia","Canada","United Kingdom"],"explanation":"The American model brings agricultural teaching, research and outreach to farmers together."},
    {"stem":"पंजाब कृषि विश्वविद्यालय किस देश के लैंड ग्रांट विश्वविद्यालयों के ढाँचे पर बना?","options":["अमेरिका","ऑस्ट्रेलिया","कनाडा","ब्रिटेन"],"explanation":"अमेरिकी ढाँचे में कृषि की पढ़ाई, शोध और किसानों तक नई जानकारी पहुँचाने का काम साथ होता है।"},
    {"stem":"ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਕਿਸ ਦੇਸ਼ ਦੀਆਂ ਲੈਂਡ ਗ੍ਰਾਂਟ ਯੂਨੀਵਰਸਿਟੀਆਂ ਦੇ ਨਮੂਨੇ ’ਤੇ ਬਣੀ?","options":["ਅਮਰੀਕਾ","ਆਸਟਰੇਲੀਆ","ਕੈਨੇਡਾ","ਬਰਤਾਨੀਆ"],"explanation":"ਅਮਰੀਕੀ ਢੰਗ ਵਿੱਚ ਖੇਤੀ ਦੀ ਪੜ੍ਹਾਈ, ਖੋਜ ਤੇ ਕਿਸਾਨਾਂ ਤੱਕ ਨਵੀਂ ਜਾਣਕਾਰੀ ਪੁਚਾਉਣ ਦਾ ਕੰਮ ਇਕੱਠਾ ਹੁੰਦਾ ਹੈ।"}),
  // https://www.pau.edu/content/registrar/ssra_2019.pdf#page=7
  G("PGK-001-GAP-719","greenRevolution","Hard",1,
    {"stem":"Besides Ludhiana, which two towns had campuses of Punjab Agricultural University when it was established?","options":["Hisar and Shimla","Hisar and Palampur","Ambala and Palampur","Karnal and Solan"],"explanation":"Hisar and Palampur were then in Punjab. The university originally had three campuses."},
    {"stem":"स्थापना के समय लुधियाना के अलावा पंजाब कृषि विश्वविद्यालय के परिसर किन दो शहरों में थे?","options":["हिसार और शिमला","हिसार और पालमपुर","अंबाला और पालमपुर","करनाल और सोलन"],"explanation":"हिसार और पालमपुर तब पंजाब में थे। शुरू में विश्वविद्यालय के तीन परिसर थे।"},
    {"stem":"ਸ਼ੁਰੂ ਵਿੱਚ ਲੁਧਿਆਣਾ ਤੋਂ ਇਲਾਵਾ ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਦੇ ਕੈਂਪਸ ਕਿਹੜੇ ਦੋ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਸਨ?","options":["ਹਿਸਾਰ ਤੇ ਸ਼ਿਮਲਾ","ਹਿਸਾਰ ਤੇ ਪਾਲਮਪੁਰ","ਅੰਬਾਲਾ ਤੇ ਪਾਲਮਪੁਰ","ਕਰਨਾਲ ਤੇ ਸੋਲਨ"],"explanation":"ਹਿਸਾਰ ਤੇ ਪਾਲਮਪੁਰ ਉਸ ਵੇਲੇ ਪੰਜਾਬ ਵਿੱਚ ਸਨ। ਸ਼ੁਰੂ ਵਿੱਚ ਯੂਨੀਵਰਸਿਟੀ ਦੇ ਤਿੰਨ ਕੈਂਪਸ ਸਨ।"}),
  // https://www.pau.edu/content/registrar/ssra_2019.pdf#page=7
  G("PGK-001-GAP-720","greenRevolution","Medium",3,
    {"stem":"In which year did the Hisar campus become part of a separate Haryana Agricultural University?","options":["1972","1966","1968","1970"],"explanation":"Punjab was reorganised in 1966. Parliament divided the agricultural university in February 1970."},
    {"stem":"हिसार परिसर किस वर्ष अलग हरियाणा कृषि विश्वविद्यालय का हिस्सा बना?","options":["1972","1966","1968","1970"],"explanation":"पंजाब का पुनर्गठन 1966 में हुआ। संसद ने कृषि विश्वविद्यालय का विभाजन फ़रवरी 1970 में किया।"},
    {"stem":"ਹਿਸਾਰ ਕੈਂਪਸ ਕਿਹੜੇ ਸਾਲ ਵੱਖਰੀ ਹਰਿਆਣਾ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਦਾ ਹਿੱਸਾ ਬਣਿਆ?","options":["1972","1966","1968","1970"],"explanation":"ਪੰਜਾਬ ਦਾ ਪੁਨਰਗਠਨ 1966 ਵਿੱਚ ਹੋਇਆ। ਸੰਸਦ ਨੇ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਦੀ ਵੰਡ ਫ਼ਰਵਰੀ 1970 ਵਿੱਚ ਕੀਤੀ।"}),
  // https://ncert.nic.in/textbook/pdf/lesy204.pdf#page=8
  G("PGK-001-GAP-721","greenRevolution","Easy",0,
    {"stem":"Which condition helped Punjab join the first phase of the Green Revolution?","options":["Assured irrigation","Expansion of grazing land","A shift to rainfed millets","Dependence on seasonal rain"],"explanation":"The new seeds needed a reliable water supply to produce high yields."},
    {"stem":"हरित क्रांति के पहले चरण में पंजाब को किस सुविधा का लाभ मिला?","options":["सिंचाई की पक्की व्यवस्था","चरागाहों का विस्तार","वर्षा पर आधारित बाजरे की खेती","मौसमी बारिश पर निर्भरता"],"explanation":"नए बीजों से अधिक उपज लेने के लिए समय पर पानी मिलना ज़रूरी था।"},
    {"stem":"ਹਰੀ ਕ੍ਰਾਂਤੀ ਦੇ ਪਹਿਲੇ ਪੜਾਅ ਵਿੱਚ ਪੰਜਾਬ ਨੂੰ ਕਿਹੜੀ ਸਹੂਲਤ ਦਾ ਲਾਭ ਮਿਲਿਆ?","options":["ਸਿੰਜਾਈ ਦਾ ਪੱਕਾ ਪ੍ਰਬੰਧ","ਚਰਾਂਦਾਂ ਦਾ ਵਾਧਾ","ਮੀਂਹ ਆਸਰੇ ਬਾਜਰੇ ਦੀ ਖੇਤੀ","ਮੌਸਮੀ ਮੀਂਹ ’ਤੇ ਨਿਰਭਰਤਾ"],"explanation":"ਨਵੇਂ ਬੀਜਾਂ ਤੋਂ ਵੱਧ ਝਾੜ ਲੈਣ ਲਈ ਸਮੇਂ ਸਿਰ ਪਾਣੀ ਮਿਲਣਾ ਜ਼ਰੂਰੀ ਸੀ।"}),
  // https://ncert.nic.in/textbook/pdf/lesy204.pdf#page=8
  G("PGK-001-GAP-722","greenRevolution","Medium",0,
    {"stem":"Why did larger Punjab farmers often benefit earlier from high-yielding seeds?","options":["They could afford the full set of inputs","They needed less irrigation per crop","They were exempt from fertiliser costs","They received a higher official price per quintal"],"explanation":"Fertiliser, pesticides and irrigation raised cultivation costs. Farmers with more capital could pay these costs earlier."},
    {"stem":"पंजाब में बड़े किसानों को अधिक उपज देने वाले बीजों का लाभ अक्सर पहले क्यों मिला?","options":["वे खेती के सभी ज़रूरी खर्च उठा सकते थे","उन्हें फ़सल के लिए कम सिंचाई की ज़रूरत थी","उन्हें खाद मुफ़्त मिलती थी","उन्हें प्रति क्विंटल ज़्यादा सरकारी भाव मिलता था"],"explanation":"खाद, कीटनाशक और सिंचाई से लागत बढ़ी। अधिक पूँजी वाले किसान ये खर्च पहले उठा सके।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ਵੱਡੇ ਕਿਸਾਨਾਂ ਨੂੰ ਵੱਧ ਝਾੜ ਦੇਣ ਵਾਲੇ ਬੀਜਾਂ ਦਾ ਲਾਭ ਅਕਸਰ ਪਹਿਲਾਂ ਕਿਉਂ ਮਿਲਿਆ?","options":["ਉਹ ਖੇਤੀ ਦੇ ਸਾਰੇ ਲੋੜੀਂਦੇ ਖ਼ਰਚੇ ਚੁੱਕ ਸਕਦੇ ਸਨ","ਉਨ੍ਹਾਂ ਦੀ ਫ਼ਸਲ ਨੂੰ ਘੱਟ ਪਾਣੀ ਦੀ ਲੋੜ ਸੀ","ਉਨ੍ਹਾਂ ਨੂੰ ਖਾਦ ਮੁਫ਼ਤ ਮਿਲਦੀ ਸੀ","ਉਨ੍ਹਾਂ ਨੂੰ ਪ੍ਰਤੀ ਕੁਇੰਟਲ ਵੱਧ ਸਰਕਾਰੀ ਭਾਅ ਮਿਲਦਾ ਸੀ"],"explanation":"ਖਾਦਾਂ, ਕੀਟਨਾਸ਼ਕਾਂ ਤੇ ਸਿੰਜਾਈ ਨਾਲ ਲਾਗਤ ਵਧੀ। ਵੱਧ ਪੂੰਜੀ ਵਾਲੇ ਕਿਸਾਨ ਇਹ ਖ਼ਰਚੇ ਪਹਿਲਾਂ ਚੁੱਕ ਸਕੇ।"}),
  // https://www.pau.edu/content/downloads/compendium.pdf#page=22
  G("PGK-001-GAP-723","greenRevolution","Medium",1,
    {"stem":"From which country did India obtain the semi-dwarf wheat varieties Sonora 64 and Lerma Rojo 64?","options":["Australia","Mexico","Japan","Philippines"],"explanation":"The Mexican wheats outyielded the Indian varieties used for comparison in early trials."},
    {"stem":"भारत को सोनोरा 64 और लर्मा रोजो 64 नाम की कम कद वाली गेहूँ की किस्में किस देश से मिलीं?","options":["ऑस्ट्रेलिया","मेक्सिको","जापान","फ़िलीपींस"],"explanation":"शुरुआती परीक्षणों में इनकी उपज तुलना के लिए बोई गई भारतीय किस्मों से अधिक थी।"},
    {"stem":"ਭਾਰਤ ਨੂੰ ਸੋਨੋਰਾ 64 ਤੇ ਲਰਮਾ ਰੋਜੋ 64 ਨਾਂ ਦੀਆਂ ਮਧਰੇ ਕੱਦ ਵਾਲੀਆਂ ਕਣਕ ਦੀਆਂ ਕਿਸਮਾਂ ਕਿਸ ਦੇਸ਼ ਤੋਂ ਮਿਲੀਆਂ?","options":["ਆਸਟਰੇਲੀਆ","ਮੈਕਸੀਕੋ","ਜਪਾਨ","ਫਿਲੀਪੀਨਜ਼"],"explanation":"ਮੁੱਢਲੇ ਤਜਰਬਿਆਂ ਵਿੱਚ ਇਨ੍ਹਾਂ ਦਾ ਝਾੜ ਤੁਲਨਾ ਲਈ ਬੀਜੀਆਂ ਭਾਰਤੀ ਕਿਸਮਾਂ ਨਾਲੋਂ ਵੱਧ ਸੀ।"}),
  // https://www.pau.edu/content/downloads/compendium.pdf#page=22
  G("PGK-001-GAP-724","greenRevolution","Hard",2,
    {"stem":"Which disease limited the cultivation of Sonora 64 wheat in Punjab?","options":["Karnal bunt","Powdery mildew","Yellow rust","Loose smut"],"explanation":"Sonora 64 was susceptible to yellow rust. Lerma Rojo 64 gained wider acceptance in Punjab."},
    {"stem":"पंजाब में सोनोरा 64 गेहूँ का प्रसार किस रोग के कारण सीमित रहा?","options":["करनाल बंट","चूर्णिल आसिता","पीला रतुआ","अनावृत कंडुआ"],"explanation":"सोनोरा 64 में पीला रतुआ आसानी से लग जाता था। पंजाब में लर्मा रोजो 64 अधिक अपनाई गई।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ਸੋਨੋਰਾ 64 ਕਣਕ ਦੀ ਕਾਸ਼ਤ ਕਿਸ ਬਿਮਾਰੀ ਕਾਰਨ ਸੀਮਤ ਰਹੀ?","options":["ਕਰਨਾਲ ਬੰਟ","ਚਿੱਟੋਂ","ਪੀਲੀ ਕੁੰਗੀ","ਕਾਂਗਿਆਰੀ"],"explanation":"ਸੋਨੋਰਾ 64 ਨੂੰ ਪੀਲੀ ਕੁੰਗੀ ਛੇਤੀ ਲੱਗ ਜਾਂਦੀ ਸੀ। ਪੰਜਾਬ ਵਿੱਚ ਲਰਮਾ ਰੋਜੋ 64 ਵੱਧ ਅਪਣਾਈ ਗਈ।"}),
  // https://icar.gov.in/sites/default/files/2022-12/Indian-Agriculture-after-Independence.pdf#page=105
  G("PGK-001-GAP-725","greenRevolution","Easy",0,
    {"stem":"Kalyan Sona and Sonalika helped increase the yield of which crop during the Green Revolution?","options":["Wheat","Maize","Rice","Barley"],"explanation":"Both were semi-dwarf wheat varieties introduced during the late 1960s."},
    {"stem":"हरित क्रांति में कल्याण सोना और सोनालिका से किस फ़सल की उपज बढ़ी?","options":["गेहूँ","मक्का","धान","जौ"],"explanation":"दोनों कम कद वाली गेहूँ की किस्में थीं जो 1960 के दशक के अंत में आईं।"},
    {"stem":"ਹਰੀ ਕ੍ਰਾਂਤੀ ਵੇਲੇ ਕਲਿਆਣ ਸੋਨਾ ਤੇ ਸੋਨਾਲਿਕਾ ਨਾਲ ਕਿਹੜੀ ਫ਼ਸਲ ਦਾ ਝਾੜ ਵਧਿਆ?","options":["ਕਣਕ","ਮੱਕੀ","ਝੋਨਾ","ਜੌਂ"],"explanation":"ਦੋਵੇਂ ਮਧਰੇ ਕੱਦ ਵਾਲੀਆਂ ਕਣਕ ਦੀਆਂ ਕਿਸਮਾਂ ਸਨ ਜੋ 1960 ਦੇ ਦਹਾਕੇ ਦੇ ਅਖੀਰ ਵਿੱਚ ਆਈਆਂ।"}),
  // https://www.pau.edu/content/downloads/compendium.pdf#page=29
  G("PGK-001-GAP-726","greenRevolution","Medium",1,
    {"stem":"Which rice variety became popular in Punjab in the late 1960s for its short stature and high yield?","options":["PR 120","IR 8","PR 114","PR 106"],"explanation":"Punjab Agricultural University lists IR 8 for 1968. The other varieties came later."},
    {"stem":"1960 के दशक के अंत में धान की कौन सी किस्म कम ऊँचाई और अधिक उपज के कारण पंजाब में लोकप्रिय हुई?","options":["पीआर 120","आईआर 8","पीआर 114","पीआर 106"],"explanation":"पंजाब कृषि विश्वविद्यालय की सूची में आईआर 8 का वर्ष 1968 है। बाकी किस्में बाद में आईं।"},
    {"stem":"1960 ਦੇ ਦਹਾਕੇ ਦੇ ਅਖੀਰ ਵਿੱਚ ਝੋਨੇ ਦੀ ਕਿਹੜੀ ਕਿਸਮ ਮਧਰੇ ਕੱਦ ਤੇ ਵੱਧ ਝਾੜ ਕਾਰਨ ਪੰਜਾਬ ਵਿੱਚ ਹਰਮਨਪਿਆਰੀ ਹੋਈ?","options":["ਪੀਆਰ 120","ਆਈਆਰ 8","ਪੀਆਰ 114","ਪੀਆਰ 106"],"explanation":"ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਦੀ ਸੂਚੀ ਵਿੱਚ ਆਈਆਰ 8 ਦਾ ਸਾਲ 1968 ਹੈ। ਬਾਕੀ ਕਿਸਮਾਂ ਬਾਅਦ ਵਿੱਚ ਆਈਆਂ।"}),
  // https://www.pau.edu/content/downloads/compendium.pdf#page=29
  G("PGK-001-GAP-727","greenRevolution","Hard",0,
    {"stem":"In 1976, Punjab released PR 106. What type of rice is it?","options":["Fine-grained non-basmati rice","Aromatic basmati rice","Short-grained aromatic rice","Coarse-grained rice"],"explanation":"PR 106 is a high-yielding non-basmati variety with long, slender grains."},
    {"stem":"1976 में पंजाब में जारी पीआर 106 किस तरह के धान की किस्म है?","options":["महीन दाने वाला गैर-बासमती","सुगंधित बासमती","छोटे दाने वाला सुगंधित धान","मोटे दाने वाला धान"],"explanation":"पीआर 106 लंबे और पतले दानों वाली अधिक उपज देने वाली गैर-बासमती किस्म है।"},
    {"stem":"1976 ਵਿੱਚ ਪੰਜਾਬ ਵਿੱਚ ਜਾਰੀ ਹੋਈ ਪੀਆਰ 106 ਝੋਨੇ ਦੀ ਕਿਸ ਤਰ੍ਹਾਂ ਦੀ ਕਿਸਮ ਹੈ?","options":["ਬਰੀਕ ਦਾਣੇ ਵਾਲੀ ਗ਼ੈਰ-ਬਾਸਮਤੀ","ਖ਼ੁਸ਼ਬੂਦਾਰ ਬਾਸਮਤੀ","ਛੋਟੇ ਦਾਣੇ ਵਾਲੀ ਖ਼ੁਸ਼ਬੂਦਾਰ ਕਿਸਮ","ਮੋਟੇ ਦਾਣੇ ਵਾਲੀ"],"explanation":"ਪੀਆਰ 106 ਲੰਮੇ ਤੇ ਪਤਲੇ ਦਾਣਿਆਂ ਵਾਲੀ ਵੱਧ ਝਾੜ ਦੇਣ ਵਾਲੀ ਗ਼ੈਰ-ਬਾਸਮਤੀ ਕਿਸਮ ਹੈ।"}),
  // https://ignca.gov.in/Asi_data/5983.pdf#page=21
  G("PGK-001-GAP-728","earlyArchaeology","Easy",1,
    {"stem":"In which part of historical Punjab were the stone tools that gave the Soan culture its name found?","options":["Majha plain","Potwar Plateau","Malwa plain","Bist Doab"],"explanation":"The Soan flows through the Potwar region and joins the Indus."},
    {"stem":"ऐतिहासिक पंजाब के किस क्षेत्र में मिले पत्थर के औज़ारों के आधार पर सोअन संस्कृति का नाम पड़ा?","options":["माझा का मैदान","पोटवार का पठार","मालवा का मैदान","बिस्त दोआब"],"explanation":"सोअन नदी पोटवार से होकर सिंधु में मिलती है।"},
    {"stem":"ਇਤਿਹਾਸਕ ਪੰਜਾਬ ਦੇ ਕਿਸ ਖੇਤਰ ਵਿੱਚ ਮਿਲੇ ਪੱਥਰ ਦੇ ਸੰਦਾਂ ਦੇ ਆਧਾਰ ’ਤੇ ਸੋਆਂ ਸੱਭਿਆਚਾਰ ਦਾ ਨਾਂ ਪਿਆ?","options":["ਮਾਝੇ ਦਾ ਮੈਦਾਨ","ਪੋਠੋਹਾਰ ਦਾ ਪਠਾਰ","ਮਾਲਵੇ ਦਾ ਮੈਦਾਨ","ਬਿਸਤ ਦੁਆਬ"],"explanation":"ਸੋਆਂ ਨਦੀ ਪੋਠੋਹਾਰ ਵਿੱਚੋਂ ਲੰਘ ਕੇ ਸਿੰਧ ਦਰਿਆ ਵਿੱਚ ਮਿਲਦੀ ਹੈ।"}),
  // https://ignca.gov.in/Asi_data/5983.pdf#page=21
  G("PGK-001-GAP-729","earlyArchaeology","Medium",3,
    {"stem":"How were the characteristic pebble choppers of the early Soan tradition made?","options":["By grinding animal bones","By polishing clay tablets","By casting molten copper","By striking flakes off rounded stones"],"explanation":"Removing a few flakes from a pebble produced a cutting edge."},
    {"stem":"आरंभिक सोअन संस्कृति में गोल पत्थरों से काटने के औज़ार कैसे बनाए जाते थे?","options":["हड्डियाँ घिसकर","मिट्टी की पट्टियाँ चमकाकर","पिघला ताँबा ढालकर","चोट मारकर पत्थर के टुकड़े निकालकर"],"explanation":"पत्थर के एक किनारे से कुछ टुकड़े निकालने पर धार बन जाती थी।"},
    {"stem":"ਮੁੱਢਲੇ ਸੋਆਂ ਸੱਭਿਆਚਾਰ ਵਿੱਚ ਗੋਲ ਪੱਥਰਾਂ ਤੋਂ ਕੱਟਣ ਵਾਲੇ ਸੰਦ ਕਿਵੇਂ ਬਣਦੇ ਸਨ?","options":["ਹੱਡੀਆਂ ਘਸਾ ਕੇ","ਮਿੱਟੀ ਦੀਆਂ ਤਖ਼ਤੀਆਂ ਲਿਸ਼ਕਾ ਕੇ","ਪਿਘਲਿਆ ਤਾਂਬਾ ਢਾਲ ਕੇ","ਸੱਟ ਮਾਰ ਕੇ ਪੱਥਰ ਦੀਆਂ ਚਿੱਪਰਾਂ ਲਾਹ ਕੇ"],"explanation":"ਪੱਥਰ ਦੇ ਇੱਕ ਪਾਸੇ ਤੋਂ ਚਿੱਪਰਾਂ ਲਾਹ ਕੇ ਧਾਰ ਬਣ ਜਾਂਦੀ ਸੀ।"}),
  // https://whc.unesco.org/en/tentativelists/1878/
  G("PGK-001-GAP-730","earlyArchaeology","Easy",3,
    {"stem":"The ruins of Harappa lie beside an old channel of which river?","options":["Jhelum","Sutlej","Chenab","Ravi"],"explanation":"The mounds stand south of a dry channel of the Ravi in Pakistani Punjab."},
    {"stem":"हड़प्पा के खंडहर किस नदी की पुरानी धारा के पास हैं?","options":["झेलम","सतलुज","चिनाब","रावी"],"explanation":"पाकिस्तानी पंजाब में ये टीले रावी की एक सूखी धारा के दक्षिण में हैं।"},
    {"stem":"ਹੜੱਪਾ ਦੇ ਖੰਡਰ ਕਿਸ ਦਰਿਆ ਦੇ ਪੁਰਾਣੇ ਵਹਿਣ ਕੋਲ ਹਨ?","options":["ਜੇਹਲਮ","ਸਤਲੁਜ","ਝਨਾਂ","ਰਾਵੀ"],"explanation":"ਪਾਕਿਸਤਾਨੀ ਪੰਜਾਬ ਵਿੱਚ ਇਹ ਟਿੱਬੇ ਰਾਵੀ ਦੇ ਸੁੱਕੇ ਵਹਿਣ ਦੇ ਦੱਖਣ ਵੱਲ ਹਨ।"}),
  // https://www.harappa.com/content/daya-ram-sahni
  G("PGK-001-GAP-731","earlyArchaeology","Easy",1,
    {"stem":"Who began excavating Harappa in January 1921?","options":["B. B. Lal","Daya Ram Sahni","R. D. Banerji","Y. D. Sharma"],"explanation":"Sahni visited the site in 1917 and later led the excavation."},
    {"stem":"जनवरी 1921 में हड़प्पा की खुदाई किसने शुरू की?","options":["बी. बी. लाल","दयाराम साहनी","आर. डी. बनर्जी","वाई. डी. शर्मा"],"explanation":"साहनी 1917 में यहाँ आए थे। बाद में उन्होंने खुदाई का नेतृत्व किया।"},
    {"stem":"ਜਨਵਰੀ 1921 ਵਿੱਚ ਹੜੱਪਾ ਦੀ ਖੁਦਾਈ ਕਿਸ ਨੇ ਸ਼ੁਰੂ ਕੀਤੀ?","options":["ਬੀ. ਬੀ. ਲਾਲ","ਦਇਆ ਰਾਮ ਸਾਹਨੀ","ਆਰ. ਡੀ. ਬੈਨਰਜੀ","ਵਾਈ. ਡੀ. ਸ਼ਰਮਾ"],"explanation":"ਸਾਹਨੀ 1917 ਵਿੱਚ ਇੱਥੇ ਆਏ ਸਨ। ਬਾਅਦ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੀ ਅਗਵਾਈ ਹੇਠ ਖੁਦਾਈ ਹੋਈ।"}),
  // https://www.harappa.com/slideshows/illustrated-london-news
  G("PGK-001-GAP-732","earlyArchaeology","Medium",3,
    {"stem":"Who announced the discovery of the Indus civilisation in The Illustrated London News in 1924?","options":["James Prinsep","Alexander Cunningham","Mortimer Wheeler","John Marshall"],"explanation":"Marshall’s announcement followed the excavations at Harappa and Mohenjo-daro."},
    {"stem":"1924 में द इलस्ट्रेटेड लंदन न्यूज़ में सिंधु सभ्यता की खोज की घोषणा किसने की?","options":["जेम्स प्रिंसेप","अलेक्ज़ेंडर कनिंघम","मॉर्टिमर व्हीलर","जॉन मार्शल"],"explanation":"हड़प्पा और मोहनजोदड़ो की खुदाई के बाद मार्शल ने यह घोषणा की।"},
    {"stem":"1924 ਵਿੱਚ ਦਿ ਇਲਸਟ੍ਰੇਟਿਡ ਲੰਡਨ ਨਿਊਜ਼ ਵਿੱਚ ਸਿੰਧ ਘਾਟੀ ਦੀ ਸੱਭਿਅਤਾ ਦੀ ਖੋਜ ਦਾ ਐਲਾਨ ਕਿਸ ਨੇ ਕੀਤਾ?","options":["ਜੇਮਜ਼ ਪ੍ਰਿੰਸੈਪ","ਅਲੈਗਜ਼ੈਂਡਰ ਕਨਿੰਘਮ","ਮੌਰਟੀਮਰ ਵੀਲਰ","ਜੌਨ ਮਾਰਸ਼ਲ"],"explanation":"ਹੜੱਪਾ ਤੇ ਮੋਹਿੰਜੋਦੜੋ ਦੀ ਖੁਦਾਈ ਮਗਰੋਂ ਮਾਰਸ਼ਲ ਨੇ ਇਹ ਐਲਾਨ ਕੀਤਾ।"}),
  // https://www.harappa.com/sites/default/files/pdf/Kenoyer1993_The%20Harappa%20Project%201986-1989%20New%20Investigations.pdf#page=13
  G("PGK-001-GAP-733","earlyArchaeology","Medium",2,
    {"stem":"What did archaeologists designate as R-37 at Harappa?","options":["A workshop","A gateway","A cemetery","A reservoir"],"explanation":"The burial ground lies south of Mound AB."},
    {"stem":"हड़प्पा में पुरातत्त्वविदों ने किसे आर-37 नाम दिया?","options":["कार्यशाला","प्रवेश द्वार","कब्रिस्तान","जलाशय"],"explanation":"यहाँ शव दफ़नाने का स्थान एबी टीले के दक्षिण में था।"},
    {"stem":"ਹੜੱਪਾ ਵਿੱਚ ਪੁਰਾਤੱਤਵ ਮਾਹਿਰਾਂ ਨੇ ਕਿਸ ਨੂੰ ਆਰ-37 ਨਾਂ ਦਿੱਤਾ?","options":["ਕਾਰਖ਼ਾਨਾ","ਮੁੱਖ ਦਰਵਾਜ਼ਾ","ਕਬਰਿਸਤਾਨ","ਜਲ ਭੰਡਾਰ"],"explanation":"ਮ੍ਰਿਤਕਾਂ ਨੂੰ ਦਫ਼ਨਾਉਣ ਦੀ ਇਹ ਥਾਂ ਏਬੀ ਟਿੱਬੇ ਦੇ ਦੱਖਣ ਵੱਲ ਸੀ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/41365/1/Unit-1.pdf#page=4
  G("PGK-001-GAP-734","earlyArchaeology","Medium",1,
    {"stem":"What was the usual ratio of length to width to thickness of a mature Harappan brick?","options":["5:2:1","4:2:1","3:2:1","4:3:1"],"explanation":"A typical brick was twice as wide as it was thick and twice as long as it was wide."},
    {"stem":"विकसित हड़प्पा काल की ईंट की लंबाई, चौड़ाई और मोटाई का सामान्य अनुपात क्या था?","options":["5:2:1","4:2:1","3:2:1","4:3:1"],"explanation":"चौड़ाई मोटाई की दोगुनी और लंबाई चौड़ाई की दोगुनी होती थी।"},
    {"stem":"ਵਿਕਸਿਤ ਹੜੱਪਾ ਕਾਲ ਦੀ ਇੱਟ ਦੀ ਲੰਬਾਈ, ਚੌੜਾਈ ਤੇ ਮੋਟਾਈ ਦਾ ਆਮ ਅਨੁਪਾਤ ਕੀ ਸੀ?","options":["5:2:1","4:2:1","3:2:1","4:3:1"],"explanation":"ਚੌੜਾਈ ਮੋਟਾਈ ਤੋਂ ਦੁੱਗਣੀ ਤੇ ਲੰਬਾਈ ਚੌੜਾਈ ਤੋਂ ਦੁੱਗਣੀ ਹੁੰਦੀ ਸੀ।"}),
  // https://www.vec.ac.in/documents/History/Learning_Resources/The_Indus_Civilization.pdf#page=50
  G("PGK-001-GAP-735","earlyArchaeology","Medium",1,
    {"stem":"Which Harappan object and material are correctly matched?","options":["Standard weight — shell","Seal — steatite","Drain cover — ivory","Bangle — raw cotton"],"explanation":"Steatite is a soft stone suitable for engraving. Many standard weights were made of chert."},
    {"stem":"हड़प्पा की वस्तु और उसकी सामग्री का कौन सा जोड़ा सही है?","options":["मानक बाट — शंख","मुहर — सेलखड़ी","नाली का ढक्कन — हाथीदाँत","चूड़ी — कच्ची कपास"],"explanation":"सेलखड़ी नरम पत्थर है जिस पर नक्काशी आसान है। कई बाट चर्ट पत्थर से बने थे।"},
    {"stem":"ਹੜੱਪਾ ਦੀ ਵਸਤੂ ਤੇ ਉਸ ਦੀ ਸਮੱਗਰੀ ਦਾ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?","options":["ਤੋਲ ਦਾ ਵੱਟਾ — ਸ਼ੰਖ","ਮੋਹਰ — ਸਾਬਣ ਪੱਥਰ","ਨਾਲੀ ਦਾ ਢੱਕਣ — ਹਾਥੀ ਦੰਦ","ਵੰਗ — ਕੱਚੀ ਕਪਾਹ"],"explanation":"ਸਾਬਣ ਪੱਥਰ ਨਰਮ ਹੋਣ ਕਰਕੇ ਉਸ ਉੱਤੇ ਉੱਕਰਨਾ ਸੌਖਾ ਸੀ। ਕਈ ਵੱਟੇ ਚਰਟ ਪੱਥਰ ਦੇ ਬਣੇ ਸਨ।"}),
  // https://www.vec.ac.in/documents/History/Learning_Resources/The_Indus_Civilization.pdf#page=50
  G("PGK-001-GAP-736","earlyArchaeology","Medium",2,
    {"stem":"What were the small standardised cubes of chert found at Harappa used for?","options":["Stamping seals","Spinning thread","Weighing goods","Drilling beads"],"explanation":"Their regular series of weights points to a common system of measurement."},
    {"stem":"हड़प्पा में मिले चर्ट पत्थर के मानक घन किस काम आते थे?","options":["मुहर लगाने","धागा कातने","सामान तौलने","मनकों में छेद करने"],"explanation":"इन बाटों के वज़न का नियमित क्रम तौल की एक समान व्यवस्था का संकेत देता है।"},
    {"stem":"ਹੜੱਪਾ ਵਿੱਚੋਂ ਮਿਲੇ ਚਰਟ ਪੱਥਰ ਦੇ ਘਣ ਆਕਾਰ ਵਾਲੇ ਟੁਕੜੇ ਕਿਸ ਕੰਮ ਆਉਂਦੇ ਸਨ?","options":["ਮੋਹਰ ਲਾਉਣ ਲਈ","ਧਾਗਾ ਕੱਤਣ ਲਈ","ਸਾਮਾਨ ਤੋਲਣ ਲਈ","ਮਣਕਿਆਂ ਵਿੱਚ ਛੇਕ ਕਰਨ ਲਈ"],"explanation":"ਇਨ੍ਹਾਂ ਦਾ ਭਾਰ ਇੱਕ ਮਿੱਥੇ ਕ੍ਰਮ ਵਿੱਚ ਵਧਦਾ ਹੈ। ਇਸ ਤੋਂ ਤੋਲ ਦੀ ਸਾਂਝੀ ਪ੍ਰਣਾਲੀ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ।"}),
  // https://www.harappa.com/content/inscribed-objects-harappa-excavations-1986-2007
  G("PGK-001-GAP-737","earlyArchaeology","Medium",2,
    {"stem":"What limits our understanding of the short inscriptions on Harappan seals?","options":["The seals lack repeated signs","No original seals survive","The script remains undeciphered","The signs occur only on coins"],"explanation":"Scholars have identified recurring signs, but there is no generally accepted reading."},
    {"stem":"हड़प्पा की मुहरों पर छोटे लेखों को समझने में मुख्य कठिनाई क्या है?","options":["मुहरों पर चिह्न दोहराए नहीं गए","कोई मूल मुहर नहीं बची","लिपि अब तक पढ़ी नहीं जा सकी","चिह्न केवल सिक्कों पर हैं"],"explanation":"कई चिह्न बार-बार मिले हैं, पर उनके पाठ पर विद्वानों की सहमति नहीं है।"},
    {"stem":"ਹੜੱਪਾ ਦੀਆਂ ਮੋਹਰਾਂ ਉੱਤੇ ਛੋਟੇ ਲੇਖ ਸਮਝਣ ਵਿੱਚ ਮੁੱਖ ਔਖ ਕੀ ਹੈ?","options":["ਮੋਹਰਾਂ ਉੱਤੇ ਚਿੰਨ੍ਹ ਦੁਹਰਾਏ ਨਹੀਂ ਗਏ","ਕੋਈ ਅਸਲੀ ਮੋਹਰ ਨਹੀਂ ਬਚੀ","ਲਿਪੀ ਅਜੇ ਪੜ੍ਹੀ ਨਹੀਂ ਜਾ ਸਕੀ","ਚਿੰਨ੍ਹ ਸਿਰਫ਼ ਸਿੱਕਿਆਂ ਉੱਤੇ ਹਨ"],"explanation":"ਕਈ ਚਿੰਨ੍ਹ ਵਾਰ-ਵਾਰ ਮਿਲੇ ਹਨ ਪਰ ਉਨ੍ਹਾਂ ਨੂੰ ਪੜ੍ਹਨ ਬਾਰੇ ਵਿਦਵਾਨ ਇੱਕਮਤ ਨਹੀਂ ਹਨ।"}),
  // https://ignca.gov.in/Asi_data/40421.pdf#page=254
  G("PGK-001-GAP-738","earlyArchaeology","Medium",0,
    {"stem":"Who directed the excavations at Ropar from 1952 to 1955?","options":["Y. D. Sharma","Daya Ram Sahni","B. B. Lal","R. D. Banerji"],"explanation":"Sharma’s team established the relative ages of the Harappan and Painted Grey Ware layers."},
    {"stem":"1952 से 1955 तक रोपड़ की खुदाई का नेतृत्व किसने किया?","options":["वाई. डी. शर्मा","दयाराम साहनी","बी. बी. लाल","आर. डी. बनर्जी"],"explanation":"शर्मा की टीम ने हड़प्पा और चित्रित धूसर मृद्भांड वाली परतों का क्रम तय किया।"},
    {"stem":"1952 ਤੋਂ 1955 ਤੱਕ ਰੋਪੜ ਦੀ ਖੁਦਾਈ ਦੀ ਅਗਵਾਈ ਕਿਸ ਨੇ ਕੀਤੀ?","options":["ਵਾਈ. ਡੀ. ਸ਼ਰਮਾ","ਦਇਆ ਰਾਮ ਸਾਹਨੀ","ਬੀ. ਬੀ. ਲਾਲ","ਆਰ. ਡੀ. ਬੈਨਰਜੀ"],"explanation":"ਸ਼ਰਮਾ ਦੀ ਟੀਮ ਨੇ ਹੜੱਪਾ ਕਾਲ ਤੇ ਚਿੱਤਰੇ ਸਲੇਟੀ ਭਾਂਡਿਆਂ ਵਾਲੀਆਂ ਪਰਤਾਂ ਦਾ ਕ੍ਰਮ ਪਤਾ ਕੀਤਾ।"}),
  // https://ignca.gov.in/Asi_data/40421.pdf#page=254
  G("PGK-001-GAP-739","earlyArchaeology","Hard",1,
    {"stem":"What did the gap between the Harappan and Painted Grey Ware layers at Ropar indicate?","options":["Continuous occupation","A break in settlement","Simultaneous use of both wares","A single pottery tradition"],"explanation":"The Harappan layer was earlier. The site remained unoccupied for a time before people settled there again."},
    {"stem":"रोपड़ में हड़प्पा और चित्रित धूसर मृद्भांड की परतों के बीच का अंतर क्या बताता है?","options":["लगातार बसावट","बसावट में विराम","दोनों तरह के बर्तनों का एक साथ उपयोग","एक ही बर्तन परंपरा"],"explanation":"हड़प्पा की परत पुरानी थी। फिर कुछ समय तक यह जगह खाली रही और बाद में दोबारा बसी।"},
    {"stem":"ਰੋਪੜ ਵਿੱਚ ਹੜੱਪਾ ਕਾਲ ਤੇ ਚਿੱਤਰੇ ਸਲੇਟੀ ਭਾਂਡਿਆਂ ਵਾਲੀਆਂ ਪਰਤਾਂ ਵਿਚਲਾ ਵਕਫ਼ਾ ਕੀ ਦੱਸਦਾ ਹੈ?","options":["ਲਗਾਤਾਰ ਵਸੋਂ","ਕੁਝ ਸਮੇਂ ਲਈ ਵਸੋਂ ਦਾ ਉੱਠ ਜਾਣਾ","ਦੋਵੇਂ ਤਰ੍ਹਾਂ ਦੇ ਭਾਂਡਿਆਂ ਦੀ ਇਕੱਠੀ ਵਰਤੋਂ","ਭਾਂਡੇ ਬਣਾਉਣ ਦੀ ਇੱਕੋ ਰਵਾਇਤ"],"explanation":"ਹੜੱਪਾ ਕਾਲ ਦੀ ਪਰਤ ਪੁਰਾਣੀ ਸੀ। ਫਿਰ ਕੁਝ ਸਮਾਂ ਥਾਂ ਖ਼ਾਲੀ ਰਹੀ ਤੇ ਬਾਅਦ ਵਿੱਚ ਮੁੜ ਵਸ ਗਈ।"}),
  // https://rupnagar.nic.in/tourist-place/archeological-museum/
  G("PGK-001-GAP-740","earlyArchaeology","Medium",2,
    {"stem":"Which museum exhibit from Ropar depicts a musician?","options":["A steatite seal","A copper tool","Vina Vadini","A ring stone"],"explanation":"The Vina Vadini figure shows a woman playing a stringed instrument."},
    {"stem":"रोपड़ के संग्रहालय में किस कलाकृति में एक संगीतकार दिखाई देती है?","options":["सेलखड़ी की मुहर","ताँबे का औज़ार","वीणावादिनी","पत्थर का छल्ला"],"explanation":"वीणावादिनी प्रतिमा में एक महिला वीणा बजाती दिखाई गई है।"},
    {"stem":"ਰੋਪੜ ਦੇ ਅਜਾਇਬ ਘਰ ਵਿੱਚ ਕਿਹੜੀ ਕਲਾ ਕਿਰਤ ਵਿੱਚ ਇੱਕ ਸੰਗੀਤਕਾਰ ਦਿਖਾਈ ਦਿੰਦੀ ਹੈ?","options":["ਸਾਬਣ ਪੱਥਰ ਦੀ ਮੋਹਰ","ਤਾਂਬੇ ਦਾ ਸੰਦ","ਵੀਣਾ ਵਾਦਿਨੀ","ਪੱਥਰ ਦਾ ਛੱਲਾ"],"explanation":"ਵੀਣਾ ਵਾਦਿਨੀ ਮੂਰਤੀ ਵਿੱਚ ਇੱਕ ਔਰਤ ਵੀਣਾ ਵਜਾਉਂਦੀ ਦਿਖਾਈ ਗਈ ਹੈ।"}),
  // https://ignca.gov.in/Asi_data/84884.pdf#page=158
  G("PGK-001-GAP-741","earlyArchaeology","Easy",3,
    {"stem":"Which archaeological mound in Punjab is locally called Uchha Pind?","options":["Sunet","Rohira","Ropar","Sanghol"],"explanation":"The name refers to Sanghol’s raised mound near Khamano."},
    {"stem":"पंजाब के किस पुरातात्त्विक टीले को स्थानीय लोग उच्चा पिंड कहते हैं?","options":["सुनेत","रोहिड़ा","रोपड़","संघोल"],"explanation":"यह नाम खमाणों के पास संघोल के ऊँचे टीले के लिए प्रचलित है।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ਕਿਹੜੇ ਪੁਰਾਤਨ ਥੇਹ ਨੂੰ ਸਥਾਨਕ ਲੋਕ ਉੱਚਾ ਪਿੰਡ ਕਹਿੰਦੇ ਹਨ?","options":["ਸੁਨੇਤ","ਰੋਹਿੜਾ","ਰੋਪੜ","ਸੰਘੋਲ"],"explanation":"ਇਹ ਨਾਂ ਖਮਾਣੋਂ ਨੇੜੇ ਸੰਘੋਲ ਦੇ ਉੱਚੇ ਥੇਹ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://ignca.gov.in/Asi_data/84884.pdf#page=158
  G("PGK-001-GAP-742","earlyArchaeology","Hard",1,
    {"stem":"Which period marks the earliest occupation in the six cultural phases recorded at Sanghol?","options":["Kushan","Late Harappan","Gupta","Mauryan"],"explanation":"The sequence begins in the Late Harappan period and extends to Gupta times."},
    {"stem":"संघोल में मिले छह सांस्कृतिक चरणों में सबसे पुरानी बसावट किस काल की है?","options":["कुषाण","उत्तर हड़प्पा","गुप्त","मौर्य"],"explanation":"यह क्रम उत्तर हड़प्पा काल से शुरू होकर गुप्त काल तक जाता है।"},
    {"stem":"ਸੰਘੋਲ ਵਿੱਚ ਮਿਲੇ ਛੇ ਸੱਭਿਆਚਾਰਕ ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਪੁਰਾਣੀ ਵਸੋਂ ਕਿਸ ਕਾਲ ਦੀ ਹੈ?","options":["ਕੁਸ਼ਾਣ ਕਾਲ","ਹੜੱਪਾ ਕਾਲ ਦਾ ਪਿਛਲਾ ਪੜਾਅ","ਗੁਪਤ ਕਾਲ","ਮੌਰੀਆ ਕਾਲ"],"explanation":"ਇਹ ਕ੍ਰਮ ਹੜੱਪਾ ਕਾਲ ਦੇ ਪਿਛਲੇ ਪੜਾਅ ਤੋਂ ਗੁਪਤ ਕਾਲ ਤੱਕ ਜਾਂਦਾ ਹੈ।"}),
  // https://ignca.gov.in/Asi_data/84884.pdf#page=158
  G("PGK-001-GAP-743","earlyArchaeology","Medium",2,
    {"stem":"How many carved sculptures were found packed in a pit near Sanghol’s main stupa?","options":["108","84","117","127"],"explanation":"The group of 117 sculptures represents Kushan art of the Mathura school."},
    {"stem":"संघोल के मुख्य स्तूप के पास एक गड्ढे में सँभालकर रखी गई कितनी मूर्तियाँ मिलीं?","options":["108","84","117","127"],"explanation":"ये 117 मूर्तियाँ मथुरा शैली की कुषाण कला के नमूने हैं।"},
    {"stem":"ਸੰਘੋਲ ਦੇ ਮੁੱਖ ਸਤੂਪ ਨੇੜੇ ਇੱਕ ਟੋਏ ਵਿੱਚ ਸੰਭਾਲ ਕੇ ਰੱਖੀਆਂ ਕਿੰਨੀਆਂ ਮੂਰਤੀਆਂ ਮਿਲੀਆਂ?","options":["108","84","117","127"],"explanation":"ਇਹ 117 ਮੂਰਤੀਆਂ ਮਥੁਰਾ ਸ਼ੈਲੀ ਦੀ ਕੁਸ਼ਾਣ ਕਲਾ ਦੇ ਨਮੂਨੇ ਹਨ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/64785/1/Unit8.pdf#page=5
  G("PGK-001-GAP-744","vedicPunjab","Easy",2,
    {"stem":"What was the chief measure of wealth in early Rigvedic society?","options":["Silver coins","Irrigated land","Cattle","Gold coins"],"explanation":"Pastoral families measured prosperity largely by the size of their herds."},
    {"stem":"आरंभिक ऋग्वैदिक समाज में धन का मुख्य माप क्या था?","options":["चाँदी के सिक्के","सिंचित भूमि","गोधन","सोने के सिक्के"],"explanation":"पशुपालक परिवारों की समृद्धि का अनुमान मुख्य रूप से उनके पशुओं की संख्या से लगाया जाता था।"},
    {"stem":"ਮੁੱਢਲੇ ਰਿਗਵੈਦਿਕ ਸਮਾਜ ਵਿੱਚ ਧਨ ਦਾ ਮੁੱਖ ਪੈਮਾਨਾ ਕੀ ਸੀ?","options":["ਚਾਂਦੀ ਦੇ ਸਿੱਕੇ","ਸਿੰਜਾਈ ਵਾਲੀ ਜ਼ਮੀਨ","ਗਊ ਧਨ","ਸੋਨੇ ਦੇ ਸਿੱਕੇ"],"explanation":"ਪਸ਼ੂ ਪਾਲਣ ਵਾਲੇ ਪਰਿਵਾਰਾਂ ਦੀ ਖ਼ੁਸ਼ਹਾਲੀ ਦਾ ਅੰਦਾਜ਼ਾ ਉਨ੍ਹਾਂ ਦੇ ਪਸ਼ੂਆਂ ਦੀ ਗਿਣਤੀ ਤੋਂ ਲੱਗਦਾ ਸੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/115657/3/Unit-5.pdf#page=3
  G("PGK-001-GAP-745","vedicPunjab","Easy",3,
    {"stem":"Which Veda describes the Battle of Ten Kings?","options":["Samaveda","Yajurveda","Atharvaveda","Rigveda"],"explanation":"The Rigveda describes Sudas fighting a coalition on the Parushni."},
    {"stem":"दस राजाओं के युद्ध का वर्णन किस वेद में है?","options":["सामवेद","यजुर्वेद","अथर्ववेद","ऋग्वेद"],"explanation":"ऋग्वेद में परुष्णी के किनारे सुदास और राजाओं के संघ के बीच युद्ध का वर्णन है।"},
    {"stem":"ਦਸ ਰਾਜਿਆਂ ਦੀ ਲੜਾਈ ਦਾ ਜ਼ਿਕਰ ਕਿਸ ਵੇਦ ਵਿੱਚ ਹੈ?","options":["ਸਾਮਵੇਦ","ਯਜੁਰਵੇਦ","ਅਥਰਵਵੇਦ","ਰਿਗਵੇਦ"],"explanation":"ਰਿਗਵੇਦ ਵਿੱਚ ਪਰੁਸ਼ਣੀ ਕੰਢੇ ਸੁਦਾਸ ਤੇ ਰਾਜਿਆਂ ਦੇ ਗੱਠਜੋੜ ਵਿਚਾਲੇ ਲੜਾਈ ਦਾ ਜ਼ਿਕਰ ਹੈ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/115657/3/Unit-5.pdf#page=3
  G("PGK-001-GAP-746","vedicPunjab","Easy",2,
    {"stem":"On the banks of which present-day river was the Battle of Ten Kings fought?","options":["Chenab","Jhelum","Ravi","Sutlej"],"explanation":"The Rigvedic account names the Parushni, now called the Ravi."},
    {"stem":"दस राजाओं का युद्ध आज की किस नदी के किनारे लड़ा गया था?","options":["चिनाब","झेलम","रावी","सतलुज"],"explanation":"ऋग्वेद में नदी का नाम परुष्णी है। इसे अब रावी कहते हैं।"},
    {"stem":"ਦਸ ਰਾਜਿਆਂ ਦੀ ਲੜਾਈ ਅੱਜ ਦੇ ਕਿਹੜੇ ਦਰਿਆ ਕੰਢੇ ਹੋਈ ਸੀ?","options":["ਝਨਾਂ","ਜੇਹਲਮ","ਰਾਵੀ","ਸਤਲੁਜ"],"explanation":"ਰਿਗਵੇਦ ਵਿੱਚ ਦਰਿਆ ਦਾ ਨਾਂ ਪਰੁਸ਼ਣੀ ਹੈ। ਹੁਣ ਇਸ ਨੂੰ ਰਾਵੀ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/115657/3/Unit-5.pdf#page=3
  G("PGK-001-GAP-747","vedicPunjab","Medium",0,
    {"stem":"Which king of the Bharatas fought the confederacy of ten kings?","options":["Sudas","Janaka","Ajatashatru","Bimbisara"],"explanation":"Sudas led the Bharatas against the allied tribes on the Parushni."},
    {"stem":"भरत जन के किस राजा ने दस राजाओं के संघ का सामना किया?","options":["सुदास","जनक","अजातशत्रु","बिंबिसार"],"explanation":"परुष्णी के किनारे भरत जन का नेतृत्व सुदास ने किया था।"},
    {"stem":"ਭਰਤ ਕਬੀਲੇ ਦੇ ਕਿਸ ਰਾਜੇ ਨੇ ਦਸ ਰਾਜਿਆਂ ਦੇ ਗੱਠਜੋੜ ਦਾ ਸਾਹਮਣਾ ਕੀਤਾ?","options":["ਸੁਦਾਸ","ਜਨਕ","ਅਜਾਤਸ਼ਤਰੂ","ਬਿੰਬਿਸਾਰ"],"explanation":"ਪਰੁਸ਼ਣੀ ਕੰਢੇ ਭਰਤ ਕਬੀਲੇ ਦੀ ਅਗਵਾਈ ਸੁਦਾਸ ਨੇ ਕੀਤੀ ਸੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/115657/3/Unit-5.pdf#page=3
  G("PGK-001-GAP-748","vedicPunjab","Hard",3,
    {"stem":"Whom did Sudas appoint as his priest in place of Vishvamitra?","options":["Agastya","Vishvamitra","Bharadvaja","Vasistha"],"explanation":"Vasistha supported Sudas in the conflict with the allied tribes."},
    {"stem":"सुदास ने विश्वामित्र की जगह किसे अपना पुरोहित बनाया?","options":["अगस्त्य","विश्वामित्र","भरद्वाज","वसिष्ठ"],"explanation":"वसिष्ठ ने कबीलों के संघ से युद्ध में सुदास का साथ दिया।"},
    {"stem":"ਸੁਦਾਸ ਨੇ ਵਿਸ਼ਵਾਮਿੱਤਰ ਦੀ ਥਾਂ ਕਿਸ ਨੂੰ ਆਪਣਾ ਪੁਰੋਹਿਤ ਬਣਾਇਆ?","options":["ਅਗਸਤ","ਵਿਸ਼ਵਾਮਿੱਤਰ","ਭਾਰਦਵਾਜ","ਵਸ਼ਿਸ਼ਠ"],"explanation":"ਵਸ਼ਿਸ਼ਠ ਨੇ ਕਬੀਲਿਆਂ ਦੇ ਗੱਠਜੋੜ ਨਾਲ ਲੜਾਈ ਵਿੱਚ ਸੁਦਾਸ ਦਾ ਸਾਥ ਦਿੱਤਾ।"}),
  // https://www.jalshakti-dowr.gov.in/static/uploads/2024/07/56a24bf799182f266c3be7dd4b1d0fd0.pdf#page=11
  G("PGK-001-GAP-749","vedicPunjab","Medium",0,
    {"stem":"Which river is called Vitasta in Vedic literature?","options":["Jhelum","Sutlej","Chenab","Ravi"],"explanation":"Vitasta is the Jhelum. Greek accounts call it the Hydaspes."},
    {"stem":"वैदिक साहित्य में किस नदी को वितस्ता कहा गया है?","options":["झेलम","सतलुज","चिनाब","रावी"],"explanation":"वितस्ता आज की झेलम है। यूनानी लेखों में इसे हाइडेस्पीज़ कहा गया है।"},
    {"stem":"ਵੈਦਿਕ ਸਾਹਿਤ ਵਿੱਚ ਕਿਸ ਦਰਿਆ ਨੂੰ ਵਿਤਸਤਾ ਕਿਹਾ ਗਿਆ ਹੈ?","options":["ਜੇਹਲਮ","ਸਤਲੁਜ","ਝਨਾਂ","ਰਾਵੀ"],"explanation":"ਵਿਤਸਤਾ ਅੱਜ ਦਾ ਜੇਹਲਮ ਹੈ। ਯੂਨਾਨੀ ਲਿਖਤਾਂ ਵਿੱਚ ਇਸ ਦਾ ਨਾਂ ਹਾਈਡੈਸਪੀਜ਼ ਹੈ।"}),
  // https://www.jalshakti-dowr.gov.in/static/uploads/2024/07/56a24bf799182f266c3be7dd4b1d0fd0.pdf#page=11
  G("PGK-001-GAP-750","vedicPunjab","Medium",3,
    {"stem":"Which Punjab river was known as Asikni?","options":["Jhelum","Ravi","Sutlej","Chenab"],"explanation":"Asikni is the Chenab, while Parushni is the Ravi."},
    {"stem":"पंजाब की किस नदी का पुराना नाम असिक्नी था?","options":["झेलम","रावी","सतलुज","चिनाब"],"explanation":"असिक्नी चिनाब का और परुष्णी रावी का नाम था।"},
    {"stem":"ਪੰਜਾਬ ਦੇ ਕਿਸ ਦਰਿਆ ਦਾ ਪੁਰਾਣਾ ਨਾਂ ਅਸਿਕਨੀ ਸੀ?","options":["ਜੇਹਲਮ","ਰਾਵੀ","ਸਤਲੁਜ","ਝਨਾਂ"],"explanation":"ਅਸਿਕਨੀ ਝਨਾਂ ਦਾ ਤੇ ਪਰੁਸ਼ਣੀ ਰਾਵੀ ਦਾ ਨਾਂ ਸੀ।"}),
  // https://www.jalshakti-dowr.gov.in/static/uploads/2024/07/56a24bf799182f266c3be7dd4b1d0fd0.pdf#page=11
  G("PGK-001-GAP-751","vedicPunjab","Medium",0,
    {"stem":"Which river bears the Vedic name Shutudri?","options":["Sutlej","Chenab","Ravi","Jhelum"],"explanation":"Shutudri is the Sutlej, the easternmost of Punjab’s five rivers."},
    {"stem":"शुतुद्री किस नदी का वैदिक नाम है?","options":["सतलुज","चिनाब","रावी","झेलम"],"explanation":"शुतुद्री सतलुज है। पंजाब की पाँच नदियों में यह सबसे पूर्व में है।"},
    {"stem":"ਸ਼ੁਤੁਦਰੀ ਕਿਸ ਦਰਿਆ ਦਾ ਵੈਦਿਕ ਨਾਂ ਹੈ?","options":["ਸਤਲੁਜ","ਝਨਾਂ","ਰਾਵੀ","ਜੇਹਲਮ"],"explanation":"ਸ਼ੁਤੁਦਰੀ ਸਤਲੁਜ ਹੈ। ਪੰਜਾਬ ਦੇ ਪੰਜ ਦਰਿਆਵਾਂ ਵਿੱਚੋਂ ਇਹ ਸਭ ਤੋਂ ਪੂਰਬ ਵੱਲ ਹੈ।"}),
  // https://www.aees.gov.in/htmldocs/downloads/e-content_06_04_20/VI_HIS_L04_M01_WHAT_BOOKS_AND_BURIALS_TELL_US_HANDOUT.pdf#page=2
  G("PGK-001-GAP-752","vedicPunjab","Medium",1,
    {"stem":"In a Rigvedic hymn, which two rivers speak to Vishvamitra?","options":["Ravi and Chenab","Beas and Sutlej","Jhelum and Chenab","Sutlej and Yamuna"],"explanation":"The hymn takes the form of a conversation between the sage and the Beas and Sutlej."},
    {"stem":"ऋग्वेद के एक सूक्त में विश्वामित्र किन दो नदियों से बात करते हैं?","options":["रावी और चिनाब","ब्यास और सतलुज","झेलम और चिनाब","सतलुज और यमुना"],"explanation":"इस सूक्त में ऋषि और ब्यास व सतलुज नदियों का संवाद है।"},
    {"stem":"ਰਿਗਵੇਦ ਦੇ ਇੱਕ ਸੂਕਤ ਵਿੱਚ ਵਿਸ਼ਵਾਮਿੱਤਰ ਕਿਹੜੇ ਦੋ ਦਰਿਆਵਾਂ ਨਾਲ ਗੱਲ ਕਰਦੇ ਹਨ?","options":["ਰਾਵੀ ਤੇ ਝਨਾਂ","ਬਿਆਸ ਤੇ ਸਤਲੁਜ","ਜੇਹਲਮ ਤੇ ਝਨਾਂ","ਸਤਲੁਜ ਤੇ ਯਮੁਨਾ"],"explanation":"ਇਸ ਸੂਕਤ ਵਿੱਚ ਰਿਸ਼ੀ ਦੀ ਬਿਆਸ ਤੇ ਸਤਲੁਜ ਨਾਲ ਗੱਲਬਾਤ ਹੈ।"}),
  // https://whc.unesco.org/pg.cfm?cid=31&id_site=139
  G("PGK-001-GAP-753","taxilaAndAlexander","Hard",1,
    {"stem":"Which Taxila site preserves evidence of settlement as early as the Neolithic period?","options":["Sirkap","Saraikala","Bhir Mound","Sirsukh"],"explanation":"Saraikala preserves prehistoric layers. The early historic city developed at Bhir Mound."},
    {"stem":"तक्षशिला के किस स्थल पर नवपाषाण काल तक की पुरानी बसावट के प्रमाण मिले हैं?","options":["सिरकप","सरायखोला","भीर टीला","सिरसुख"],"explanation":"सरायखोला में प्रागैतिहासिक परतें मिलीं। आरंभिक ऐतिहासिक नगर भीर टीले पर बसा।"},
    {"stem":"ਤਕਸ਼ਿਲਾ ਦੀ ਕਿਹੜੀ ਥਾਂ ਤੋਂ ਨਵੇਂ ਪੱਥਰ ਯੁੱਗ ਦੀ ਵਸੋਂ ਦੇ ਸਬੂਤ ਮਿਲੇ ਹਨ?","options":["ਸਿਰਕਪ","ਸਰਾਏਖੋਲਾ","ਭੀਰ ਟਿੱਬਾ","ਸਿਰਸੁਖ"],"explanation":"ਸਰਾਏਖੋਲਾ ਤੋਂ ਪੂਰਵ ਇਤਿਹਾਸਕ ਪਰਤਾਂ ਮਿਲੀਆਂ। ਮੁੱਢਲਾ ਇਤਿਹਾਸਕ ਸ਼ਹਿਰ ਭੀਰ ਟਿੱਬੇ ਉੱਤੇ ਵਸਿਆ।"}),
  // https://whc.unesco.org/pg.cfm?cid=31&id_site=139
  G("PGK-001-GAP-754","taxilaAndAlexander","Medium",1,
    {"stem":"Which mound marks the city of Taxila that Alexander entered in 326 BCE?","options":["Saraikala","Bhir Mound","Sirsukh","Sirkap"],"explanation":"Bhir was the early urban centre. Sirkap and Sirsukh developed later."},
    {"stem":"326 ईसा पूर्व में सिकंदर तक्षशिला के जिस नगर में पहुँचा, उसके अवशेष किस टीले पर हैं?","options":["सरायखोला","भीर टीला","सिरसुख","सिरकप"],"explanation":"भीर आरंभिक नगर था। सिरकप और सिरसुख बाद में बसे।"},
    {"stem":"326 ਈਸਾ ਪੂਰਵ ਵਿੱਚ ਸਿਕੰਦਰ ਤਕਸ਼ਿਲਾ ਦੇ ਜਿਸ ਸ਼ਹਿਰ ਵਿੱਚ ਪੁੱਜਿਆ, ਉਸ ਦੇ ਖੰਡਰ ਕਿਹੜੇ ਟਿੱਬੇ ਉੱਤੇ ਹਨ?","options":["ਸਰਾਏਖੋਲਾ","ਭੀਰ ਟਿੱਬਾ","ਸਿਰਸੁਖ","ਸਿਰਕਪ"],"explanation":"ਭੀਰ ਮੁੱਢਲਾ ਸ਼ਹਿਰ ਸੀ। ਸਿਰਕਪ ਤੇ ਸਿਰਸੁਖ ਬਾਅਦ ਵਿੱਚ ਵਸੇ।"}),
  // https://whc.unesco.org/pg.cfm?cid=31&id_site=139
  G("PGK-001-GAP-755","taxilaAndAlexander","Hard",3,
    {"stem":"Which dynasty may have founded the early city at Bhir Mound, according to UNESCO’s account of Taxila?","options":["Indo-Greeks","Kushans","Mauryas","Achaemenids"],"explanation":"The account suggests an Achaemenid foundation in the sixth century BCE."},
    {"stem":"यूनेस्को के अनुसार तक्षशिला के भीर टीले पर आरंभिक नगर की नींव किस राजवंश ने रखी होगी?","options":["हिंद-यूनानी","कुषाण","मौर्य","हख़ामनी"],"explanation":"यूनेस्को इसे छठी शताब्दी ईसा पूर्व के हख़ामनी शासन से जोड़ने की संभावना बताता है।"},
    {"stem":"ਯੂਨੈਸਕੋ ਅਨੁਸਾਰ ਤਕਸ਼ਿਲਾ ਦੇ ਭੀਰ ਟਿੱਬੇ ਉੱਤੇ ਮੁੱਢਲਾ ਸ਼ਹਿਰ ਕਿਸ ਰਾਜਵੰਸ਼ ਨੇ ਵਸਾਇਆ ਹੋ ਸਕਦਾ ਹੈ?","options":["ਹਿੰਦ-ਯੂਨਾਨੀ","ਕੁਸ਼ਾਣ","ਮੌਰੀਆ","ਹਖ਼ਾਮਨੀ"],"explanation":"ਯੂਨੈਸਕੋ ਮੁਤਾਬਕ ਛੇਵੀਂ ਸਦੀ ਈਸਾ ਪੂਰਵ ਵਿੱਚ ਹਖ਼ਾਮਨੀ ਰਾਜ ਵੇਲੇ ਇਹ ਸ਼ਹਿਰ ਵਸਿਆ ਹੋ ਸਕਦਾ ਹੈ।"}),
  // https://whc.unesco.org/pg.cfm?cid=31&id_site=139
  G("PGK-001-GAP-756","taxilaAndAlexander","Medium",2,
    {"stem":"Which fortified city at Taxila had streets laid out on a Greek grid plan?","options":["Sirsukh","Saraikala","Sirkap","Bhir Mound"],"explanation":"Sirkap’s houses, temples and stupas stood along a planned network of streets."},
    {"stem":"तक्षशिला के किस किलेबंद नगर में यूनानी ढंग से सड़कें एक-दूसरे को समकोण पर काटती थीं?","options":["सिरसुख","सरायखोला","सिरकप","भीर टीला"],"explanation":"सिरकप में मकान, मंदिर और स्तूप योजनाबद्ध सड़कों के किनारे बने थे।"},
    {"stem":"ਤਕਸ਼ਿਲਾ ਦੇ ਕਿਹੜੇ ਕਿਲ੍ਹਾਬੰਦ ਸ਼ਹਿਰ ਵਿੱਚ ਯੂਨਾਨੀ ਢੰਗ ਨਾਲ ਸੜਕਾਂ ਇੱਕ ਦੂਜੀ ਨੂੰ ਸਿੱਧੇ ਕੋਣ ’ਤੇ ਕੱਟਦੀਆਂ ਸਨ?","options":["ਸਿਰਸੁਖ","ਸਰਾਏਖੋਲਾ","ਸਿਰਕਪ","ਭੀਰ ਟਿੱਬਾ"],"explanation":"ਸਿਰਕਪ ਵਿੱਚ ਘਰ, ਮੰਦਰ ਤੇ ਸਤੂਪ ਵਿਉਂਤਬੱਧ ਸੜਕਾਂ ਕੰਢੇ ਬਣੇ ਸਨ।"}),
  // https://whc.unesco.org/pg.cfm?cid=31&id_site=139
  G("PGK-001-GAP-757","taxilaAndAlexander","Medium",3,
    {"stem":"Which sequence places the settlements of Taxila in order from earliest to latest?","options":["Bhir → Saraikala → Sirkap","Sirkap → Bhir → Saraikala","Saraikala → Sirkap → Bhir","Saraikala → Bhir → Sirkap"],"explanation":"Prehistoric Saraikala came first. Bhir was the earliest historic city and the fortified Sirkap came later."},
    {"stem":"तक्षशिला की बस्तियों का प्राचीन से नवीन क्रम कौन सा है?","options":["भीर → सरायखोला → सिरकप","सिरकप → भीर → सरायखोला","सरायखोला → सिरकप → भीर","सरायखोला → भीर → सिरकप"],"explanation":"पहले प्रागैतिहासिक सरायखोला बसा। फिर भीर नगर और बाद में किलेबंद सिरकप बसा।"},
    {"stem":"ਤਕਸ਼ਿਲਾ ਦੀਆਂ ਬਸਤੀਆਂ ਦਾ ਪੁਰਾਣੀ ਤੋਂ ਨਵੀਂ ਵੱਲ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?","options":["ਭੀਰ → ਸਰਾਏਖੋਲਾ → ਸਿਰਕਪ","ਸਿਰਕਪ → ਭੀਰ → ਸਰਾਏਖੋਲਾ","ਸਰਾਏਖੋਲਾ → ਸਿਰਕਪ → ਭੀਰ","ਸਰਾਏਖੋਲਾ → ਭੀਰ → ਸਿਰਕਪ"],"explanation":"ਪਹਿਲਾਂ ਸਰਾਏਖੋਲਾ ਵਸਿਆ। ਫਿਰ ਭੀਰ ਸ਼ਹਿਰ ਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਕਿਲ੍ਹਾਬੰਦ ਸਿਰਕਪ ਵਸਿਆ।"}),
  // https://www.indiaculture.gov.in/sites/default/files/pdf/G20_Digital_Museum_Culture_Corridor_Catalogue_16012024.pdf#page=12
  G("PGK-001-GAP-758","taxilaAndAlexander","Easy",3,
    {"stem":"Which work of Panini sets out Sanskrit grammar in eight chapters?","options":["Nirukta","Amarakosha","Mahabhashya","Ashtadhyayi"],"explanation":"The title Ashtadhyayi refers to the eight chapters of Panini’s grammar."},
    {"stem":"पाणिनि के किस ग्रंथ में संस्कृत व्याकरण के नियम आठ अध्यायों में दिए गए हैं?","options":["निरुक्त","अमरकोश","महाभाष्य","अष्टाध्यायी"],"explanation":"अष्टाध्यायी नाम पाणिनि के व्याकरण के आठ अध्यायों को दर्शाता है।"},
    {"stem":"ਪਾਣਿਨੀ ਦੀ ਕਿਹੜੀ ਰਚਨਾ ਵਿੱਚ ਸੰਸਕ੍ਰਿਤ ਵਿਆਕਰਨ ਦੇ ਨਿਯਮ ਅੱਠ ਅਧਿਆਵਾਂ ਵਿੱਚ ਦਿੱਤੇ ਹਨ?","options":["ਨਿਰੁਕਤ","ਅਮਰਕੋਸ਼","ਮਹਾਭਾਸ਼","ਅਸ਼ਟਾਧਿਆਈ"],"explanation":"ਅਸ਼ਟਾਧਿਆਈ ਨਾਂ ਪਾਣਿਨੀ ਦੀ ਵਿਆਕਰਨ ਦੇ ਅੱਠ ਅਧਿਆਵਾਂ ਵੱਲ ਸੰਕੇਤ ਕਰਦਾ ਹੈ।"}),
  // https://mospace.umsystem.edu/server/api/core/bitstreams/b6195b8f-60aa-491e-b338-0f55f8e2321c/content#page=52
  G("PGK-001-GAP-759","taxilaAndAlexander","Medium",2,
    {"stem":"Which part of Porus’s army made Alexander especially wary of sending cavalry across the Jhelum?","options":["Spearmen","Archers","War elephants","Chariots"],"explanation":"Alexander feared that the elephants on the bank would frighten his horses as they came ashore."},
    {"stem":"पोरस की सेना के किस अंग के कारण सिकंदर झेलम के पार घुड़सवार भेजने में विशेष सावधानी बरत रहा था?","options":["भालाधारी","धनुर्धर","युद्ध के हाथी","रथ"],"explanation":"सिकंदर को डर था कि किनारे पर खड़े हाथियों को देखकर उसके घोड़े बिदक जाएँगे।"},
    {"stem":"ਪੋਰਸ ਦੀ ਫ਼ੌਜ ਦੇ ਕਿਸ ਹਿੱਸੇ ਕਾਰਨ ਸਿਕੰਦਰ ਜੇਹਲਮ ਪਾਰ ਘੋੜਸਵਾਰ ਭੇਜਣ ਵੇਲੇ ਖ਼ਾਸ ਸਾਵਧਾਨੀ ਵਰਤ ਰਿਹਾ ਸੀ?","options":["ਨੇਜ਼ਾਧਾਰੀ","ਤੀਰਅੰਦਾਜ਼","ਜੰਗੀ ਹਾਥੀ","ਰਥ"],"explanation":"ਸਿਕੰਦਰ ਨੂੰ ਡਰ ਸੀ ਕਿ ਕੰਢੇ ਉੱਤੇ ਖੜ੍ਹੇ ਹਾਥੀਆਂ ਨੂੰ ਵੇਖ ਕੇ ਉਸ ਦੇ ਘੋੜੇ ਤ੍ਰਭਕ ਜਾਣਗੇ।"}),
  // https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_II%20silk%20road_alexander%20and%20his%20successors%20in%20central%20asia.pdf#page=17
  G("PGK-001-GAP-760","taxilaAndAlexander","Easy",0,
    {"stem":"What did Alexander do with Porus’s kingdom after the battle?","options":["Restored and enlarged it","Gave it to Ambhi","Divided it between two generals","Annexed it to Taxila"],"explanation":"Porus retained his kingdom and received additional territory beyond the Chenab."},
    {"stem":"युद्ध के बाद सिकंदर ने पोरस के राज्य का क्या किया?","options":["राज्य लौटाकर उसका क्षेत्र बढ़ाया","आंभी को दे दिया","दो सेनापतियों में बाँट दिया","तक्षशिला में मिला दिया"],"explanation":"पोरस को अपना राज्य वापस मिला और चिनाब के पार का अतिरिक्त क्षेत्र भी दिया गया।"},
    {"stem":"ਲੜਾਈ ਮਗਰੋਂ ਸਿਕੰਦਰ ਨੇ ਪੋਰਸ ਦੇ ਰਾਜ ਦਾ ਕੀ ਕੀਤਾ?","options":["ਰਾਜ ਮੋੜ ਕੇ ਉਸ ਦਾ ਇਲਾਕਾ ਵਧਾ ਦਿੱਤਾ","ਅੰਭੀ ਨੂੰ ਦੇ ਦਿੱਤਾ","ਦੋ ਜਰਨੈਲਾਂ ਵਿੱਚ ਵੰਡ ਦਿੱਤਾ","ਤਕਸ਼ਿਲਾ ਵਿੱਚ ਮਿਲਾ ਦਿੱਤਾ"],"explanation":"ਪੋਰਸ ਨੂੰ ਆਪਣਾ ਰਾਜ ਵਾਪਸ ਮਿਲਿਆ ਤੇ ਝਨਾਂ ਪਾਰ ਦਾ ਹੋਰ ਇਲਾਕਾ ਵੀ ਦਿੱਤਾ ਗਿਆ।"}),
  // https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_II%20silk%20road_alexander%20and%20his%20successors%20in%20central%20asia.pdf#page=17
  G("PGK-001-GAP-761","taxilaAndAlexander","Medium",3,
    {"stem":"Which city did Alexander name in memory of his horse after fighting Porus?","options":["Nicaea","Sagala","Sirkap","Bucephala"],"explanation":"Bucephala commemorated the horse Bucephalus. Alexander also founded Nicaea after the battle."},
    {"stem":"पोरस से युद्ध के बाद सिकंदर ने अपने घोड़े की याद में किस नगर का नाम रखा?","options":["निकैया","सागल","सिरकप","ब्यूसेफ़ला"],"explanation":"ब्यूसेफ़ला का नाम घोड़े ब्यूसेफ़लस की याद में रखा गया। सिकंदर ने निकैया भी बसाया।"},
    {"stem":"ਪੋਰਸ ਨਾਲ ਲੜਾਈ ਮਗਰੋਂ ਸਿਕੰਦਰ ਨੇ ਆਪਣੇ ਘੋੜੇ ਦੀ ਯਾਦ ਵਿੱਚ ਕਿਸ ਸ਼ਹਿਰ ਦਾ ਨਾਂ ਰੱਖਿਆ?","options":["ਨਿਕਾਇਆ","ਸਾਗਲ","ਸਿਰਕਪ","ਬਿਊਸੈਫਲਾ"],"explanation":"ਬਿਊਸੈਫਲਾ ਦਾ ਨਾਂ ਘੋੜੇ ਬਿਊਸੈਫਲਸ ਦੀ ਯਾਦ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ। ਸਿਕੰਦਰ ਨੇ ਨਿਕਾਇਆ ਵੀ ਵਸਾਇਆ।"}),
  // https://www.livius.org/articles/place/multan
  G("PGK-001-GAP-762","taxilaAndAlexander","Medium",1,
    {"stem":"Against which people was Alexander seriously wounded during his return through southern Punjab?","options":["Yaudheyas","Mallians","Madras","Gandharans"],"explanation":"He was wounded while storming a Mallian stronghold. Its exact location is uncertain."},
    {"stem":"दक्षिणी पंजाब से लौटते समय सिकंदर किस समुदाय से लड़ते हुए गंभीर रूप से घायल हुआ?","options":["यौधेयों","मल्लों","मद्रों","गांधारियों"],"explanation":"वह मल्लों के एक गढ़ पर हमले में घायल हुआ। उस गढ़ का सटीक स्थान निश्चित नहीं है।"},
    {"stem":"ਦੱਖਣੀ ਪੰਜਾਬ ਵਿੱਚੋਂ ਮੁੜਦਿਆਂ ਸਿਕੰਦਰ ਕਿਸ ਕਬੀਲੇ ਨਾਲ ਲੜਦਾ ਹੋਇਆ ਗੰਭੀਰ ਜ਼ਖ਼ਮੀ ਹੋਇਆ?","options":["ਯੌਧੇਯ","ਮੱਲ","ਮੱਦਰ","ਗੰਧਾਰ ਦੇ ਲੋਕ"],"explanation":"ਉਹ ਮੱਲਾਂ ਦੀ ਗੜ੍ਹੀ ਉੱਤੇ ਹਮਲੇ ਵੇਲੇ ਜ਼ਖ਼ਮੀ ਹੋਇਆ। ਗੜ੍ਹੀ ਦੀ ਪੱਕੀ ਥਾਂ ਬਾਰੇ ਮਤਭੇਦ ਹਨ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/115663/3/Unit-9.pdf#page=4
  G("PGK-001-GAP-763","mauryanAndIndoGreek","Medium",0,
    {"stem":"With which successor of Alexander did Chandragupta Maurya conclude a settlement over the north-western territories?","options":["Seleucus Nicator","Ptolemy","Antigonus","Lysimachus"],"explanation":"The settlement strengthened Mauryan control in the north-west. Seleucus sent Megasthenes to court."},
    {"stem":"पश्चिमोत्तर क्षेत्रों के लिए चंद्रगुप्त मौर्य ने सिकंदर के किस उत्तराधिकारी से समझौता किया?","options":["सेल्यूकस निकेटर","टॉलेमी","एंटीगोनस","लिसिमेकस"],"explanation":"समझौते से पश्चिमोत्तर में मौर्य शासन मजबूत हुआ। सेल्यूकस ने मेगस्थनीज़ को दरबार में भेजा।"},
    {"stem":"ਉੱਤਰ-ਪੱਛਮੀ ਇਲਾਕਿਆਂ ਬਾਰੇ ਚੰਦਰਗੁਪਤ ਮੌਰੀਆ ਨੇ ਸਿਕੰਦਰ ਦੇ ਕਿਸ ਉੱਤਰਾਧਿਕਾਰੀ ਨਾਲ ਸਮਝੌਤਾ ਕੀਤਾ?","options":["ਸੈਲਿਊਕਸ ਨਿਕੇਟਰ","ਟਾਲਮੀ","ਐਂਟੀਗੋਨਸ","ਲਿਸੀਮੇਕਸ"],"explanation":"ਸਮਝੌਤੇ ਨਾਲ ਉੱਤਰ-ਪੱਛਮ ਵਿੱਚ ਮੌਰੀਆ ਰਾਜ ਮਜ਼ਬੂਤ ਹੋਇਆ। ਸੈਲਿਊਕਸ ਨੇ ਮੈਗਸਥਨੀਜ਼ ਨੂੰ ਦਰਬਾਰ ਵਿੱਚ ਭੇਜਿਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/115663/3/Unit-9.pdf#page=4
  G("PGK-001-GAP-764","mauryanAndIndoGreek","Medium",1,
    {"stem":"How many war elephants did Chandragupta give Seleucus under their agreement?","options":["300","500","700","250"],"explanation":"The transfer of 500 elephants strengthened Seleucus’s army for campaigns in the west."},
    {"stem":"समझौते में चंद्रगुप्त ने सेल्यूकस को कितने युद्ध हाथी दिए?","options":["300","500","700","250"],"explanation":"इन 500 हाथियों से पश्चिम में अभियानों के लिए सेल्यूकस की सेना मजबूत हुई।"},
    {"stem":"ਸਮਝੌਤੇ ਤਹਿਤ ਚੰਦਰਗੁਪਤ ਨੇ ਸੈਲਿਊਕਸ ਨੂੰ ਕਿੰਨੇ ਜੰਗੀ ਹਾਥੀ ਦਿੱਤੇ?","options":["300","500","700","250"],"explanation":"ਇਨ੍ਹਾਂ 500 ਹਾਥੀਆਂ ਨਾਲ ਪੱਛਮ ਦੀਆਂ ਮੁਹਿੰਮਾਂ ਲਈ ਸੈਲਿਊਕਸ ਦੀ ਫ਼ੌਜ ਮਜ਼ਬੂਤ ਹੋਈ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/20149/1/Unit-18.pdf#page=11
  G("PGK-001-GAP-765","mauryanAndIndoGreek","Medium",1,
    {"stem":"According to Buddhist tradition, why was Prince Ashoka sent to Taxila during Bindusara’s reign?","options":["To negotiate with the Kushans","To put down a revolt","To receive a Greek embassy","To convene a Buddhist council"],"explanation":"The tradition describes unrest at Taxila before Ashoka became emperor."},
    {"stem":"बौद्ध परंपरा के अनुसार बिंदुसार के शासन में राजकुमार अशोक को तक्षशिला क्यों भेजा गया?","options":["कुषाणों से संधि करने","विद्रोह दबाने","यूनानी दूतों का स्वागत करने","बौद्ध संगीति बुलाने"],"explanation":"इस परंपरा में अशोक के सम्राट बनने से पहले तक्षशिला में विद्रोह का उल्लेख है।"},
    {"stem":"ਬੋਧੀ ਪਰੰਪਰਾ ਅਨੁਸਾਰ ਬਿੰਦੂਸਾਰ ਦੇ ਰਾਜ ਵੇਲੇ ਰਾਜਕੁਮਾਰ ਅਸ਼ੋਕ ਨੂੰ ਤਕਸ਼ਿਲਾ ਕਿਉਂ ਭੇਜਿਆ ਗਿਆ?","options":["ਕੁਸ਼ਾਣਾਂ ਨਾਲ ਸੰਧੀ ਲਈ","ਬਗ਼ਾਵਤ ਦਬਾਉਣ ਲਈ","ਯੂਨਾਨੀ ਦੂਤਾਂ ਦੇ ਸਵਾਗਤ ਲਈ","ਬੋਧੀ ਸਭਾ ਸੱਦਣ ਲਈ"],"explanation":"ਇਸ ਪਰੰਪਰਾ ਵਿੱਚ ਅਸ਼ੋਕ ਦੇ ਸਮਰਾਟ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਤਕਸ਼ਿਲਾ ਵਿੱਚ ਬਗ਼ਾਵਤ ਦਾ ਜ਼ਿਕਰ ਹੈ।"}),
  // https://www.worldhistory.org/image/3956/dharmarajika-stupa-taxila/null/
  G("PGK-001-GAP-766","mauryanAndIndoGreek","Medium",1,
    {"stem":"Which emperor is traditionally credited with founding the Dharmarajika Stupa at Taxila?","options":["Chandragupta Maurya","Ashoka","Menander","Kanishka"],"explanation":"The earliest foundation is attributed to Ashoka in the third century BCE."},
    {"stem":"तक्षशिला के धर्मराजिका स्तूप की नींव रखने का श्रेय परंपरा में किस सम्राट को दिया जाता है?","options":["चंद्रगुप्त मौर्य","अशोक","मिनांडर","कनिष्क"],"explanation":"मूल स्तूप की स्थापना तीसरी शताब्दी ईसा पूर्व में अशोक के समय की मानी जाती है।"},
    {"stem":"ਤਕਸ਼ਿਲਾ ਦੇ ਧਰਮਰਾਜਿਕਾ ਸਤੂਪ ਦੀ ਨੀਂਹ ਰੱਖਣ ਦਾ ਸਿਹਰਾ ਰਵਾਇਤ ਅਨੁਸਾਰ ਕਿਸ ਸਮਰਾਟ ਨੂੰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ?","options":["ਚੰਦਰਗੁਪਤ ਮੌਰੀਆ","ਅਸ਼ੋਕ","ਮਿਨਾਂਡਰ","ਕਨਿਸ਼ਕ"],"explanation":"ਮੁੱਢਲੇ ਸਤੂਪ ਦੀ ਨੀਂਹ ਤੀਜੀ ਸਦੀ ਈਸਾ ਪੂਰਵ ਵਿੱਚ ਅਸ਼ੋਕ ਵੇਲੇ ਰੱਖੀ ਮੰਨੀ ਜਾਂਦੀ ਹੈ।"}),
  // https://whc.unesco.org/en/tentativelists/1880
  G("PGK-001-GAP-767","mauryanAndIndoGreek","Medium",0,
    {"stem":"Which script was used for Ashoka’s rock edicts at Shahbazgarhi in the north-west?","options":["Kharoshthi","Brahmi","Sharada","Gupta"],"explanation":"The fourteen edicts there are written from right to left in Kharoshthi."},
    {"stem":"पश्चिमोत्तर में शाहबाज़गढ़ी के अशोक के शिलालेख किस लिपि में हैं?","options":["खरोष्ठी","ब्राह्मी","शारदा","गुप्त"],"explanation":"वहाँ चौदह शिलालेख खरोष्ठी में दाएँ से बाएँ लिखे गए हैं।"},
    {"stem":"ਉੱਤਰ-ਪੱਛਮ ਵਿੱਚ ਸ਼ਾਹਬਾਜ਼ਗੜ੍ਹੀ ਦੇ ਅਸ਼ੋਕ ਦੇ ਸ਼ਿਲਾਲੇਖ ਕਿਹੜੀ ਲਿਪੀ ਵਿੱਚ ਹਨ?","options":["ਖਰੋਸ਼ਠੀ","ਬ੍ਰਾਹਮੀ","ਸ਼ਾਰਦਾ","ਗੁਪਤ"],"explanation":"ਉੱਥੇ ਚੌਦਾਂ ਸ਼ਿਲਾਲੇਖ ਖਰੋਸ਼ਠੀ ਵਿੱਚ ਸੱਜੇ ਤੋਂ ਖੱਬੇ ਲਿਖੇ ਗਏ ਹਨ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/62862/1/Block-6.pdf#page=3
  G("PGK-001-GAP-768","mauryanAndIndoGreek","Easy",2,
    {"stem":"Which Indo-Greek ruler appears as Milinda in Buddhist literature?","options":["Apollodotus","Antialcidas","Menander","Demetrius"],"explanation":"Milinda is the name used for Menander in the account of his questions to a Buddhist monk."},
    {"stem":"बौद्ध साहित्य में किस हिंद-यूनानी शासक को मिलिंद कहा गया है?","options":["अपोलोडोटस","एंटियाल्किडस","मिनांडर","डेमेट्रियस"],"explanation":"एक बौद्ध भिक्षु से प्रश्न करने वाले राजा मिनांडर का नाम ग्रंथ में मिलिंद है।"},
    {"stem":"ਬੋਧੀ ਸਾਹਿਤ ਵਿੱਚ ਕਿਸ ਹਿੰਦ-ਯੂਨਾਨੀ ਰਾਜੇ ਨੂੰ ਮਿਲਿੰਦ ਕਿਹਾ ਗਿਆ ਹੈ?","options":["ਅਪੋਲੋਡੋਟਸ","ਐਂਟੀਆਲਕਿਡਸ","ਮਿਨਾਂਡਰ","ਡੈਮੇਟ੍ਰੀਅਸ"],"explanation":"ਬੋਧੀ ਭਿੱਖੂ ਨੂੰ ਸਵਾਲ ਪੁੱਛਣ ਵਾਲੇ ਰਾਜੇ ਮਿਨਾਂਡਰ ਦਾ ਨਾਂ ਗ੍ਰੰਥ ਵਿੱਚ ਮਿਲਿੰਦ ਹੈ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/62862/1/Block-6.pdf#page=3
  G("PGK-001-GAP-769","mauryanAndIndoGreek","Medium",0,
    {"stem":"Which present-day city was Sakala, Menander’s capital?","options":["Sialkot","Lahore","Peshawar","Multan"],"explanation":"Sakala, also written Sagala, is identified with Sialkot in Pakistani Punjab."},
    {"stem":"मिनांडर की राजधानी शाकल आज का कौन सा शहर है?","options":["सियालकोट","लाहौर","पेशावर","मुल्तान"],"explanation":"शाकल को सागल भी लिखा जाता है। इसकी पहचान पाकिस्तानी पंजाब के सियालकोट से होती है।"},
    {"stem":"ਮਿਨਾਂਡਰ ਦੀ ਰਾਜਧਾਨੀ ਸ਼ਾਕਲ ਅੱਜ ਦਾ ਕਿਹੜਾ ਸ਼ਹਿਰ ਹੈ?","options":["ਸਿਆਲਕੋਟ","ਲਾਹੌਰ","ਪਿਸ਼ਾਵਰ","ਮੁਲਤਾਨ"],"explanation":"ਸ਼ਾਕਲ ਨੂੰ ਸਾਗਲ ਵੀ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਦੀ ਪਛਾਣ ਪਾਕਿਸਤਾਨੀ ਪੰਜਾਬ ਦੇ ਸਿਆਲਕੋਟ ਨਾਲ ਹੁੰਦੀ ਹੈ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/62862/1/Block-6.pdf#page=3
  G("PGK-001-GAP-770","mauryanAndIndoGreek","Medium",3,
    {"stem":"Which monk answers the king’s questions in the Milindapanha?","options":["Nagarjuna","Ashvaghosha","Vasumitra","Nagasena"],"explanation":"The work presents a dialogue between Milinda and Nagasena on Buddhist teachings."},
    {"stem":"मिलिंदपञ्ह में राजा के प्रश्नों के उत्तर कौन सा भिक्षु देता है?","options":["नागार्जुन","अश्वघोष","वसुमित्र","नागसेन"],"explanation":"ग्रंथ में बौद्ध शिक्षाओं पर मिलिंद और नागसेन का संवाद है।"},
    {"stem":"ਮਿਲਿੰਦਪੰਹ ਵਿੱਚ ਰਾਜੇ ਦੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਕਿਹੜਾ ਭਿੱਖੂ ਦਿੰਦਾ ਹੈ?","options":["ਨਾਗਾਰਜੁਨ","ਅਸ਼ਵਘੋਸ਼","ਵਸੂਮਿੱਤਰ","ਨਾਗਸੇਨ"],"explanation":"ਗ੍ਰੰਥ ਵਿੱਚ ਬੋਧੀ ਸਿੱਖਿਆਵਾਂ ਬਾਰੇ ਮਿਲਿੰਦ ਤੇ ਨਾਗਸੇਨ ਦੀ ਗੱਲਬਾਤ ਹੈ।"}),
  // https://tehattagovtcollege.ac.in/Pdf/Resources/History/Online-learning/PDF-Book/INDIAN%20HISTORY%20ANCIENT%20TIME/A%20History%20of%20ancient%20an%20early%20mideaval%20India%20by%20Upinder%20sing.pdf#page=118
  G("PGK-001-GAP-771","mauryanAndIndoGreek","Medium",2,
    {"stem":"Which two scripts commonly appeared together on bilingual Indo-Greek coins of the north-west?","options":["Brahmi and Sharada","Greek and Sharada","Greek and Kharoshthi","Kharoshthi and Gurmukhi"],"explanation":"One face carried Greek lettering. The other usually gave the ruler’s name in Prakrit written in Kharoshthi."},
    {"stem":"पश्चिमोत्तर के द्विभाषी हिंद-यूनानी सिक्कों पर प्रायः कौन सी दो लिपियाँ साथ मिलती हैं?","options":["ब्राह्मी और शारदा","यूनानी और शारदा","यूनानी और खरोष्ठी","खरोष्ठी और गुरमुखी"],"explanation":"एक ओर यूनानी अक्षर होते थे। दूसरी ओर प्रायः राजा का नाम प्राकृत भाषा में खरोष्ठी लिपि में होता था।"},
    {"stem":"ਉੱਤਰ-ਪੱਛਮ ਦੇ ਦੋ ਭਾਸ਼ਾਵਾਂ ਵਾਲੇ ਹਿੰਦ-ਯੂਨਾਨੀ ਸਿੱਕਿਆਂ ਉੱਤੇ ਆਮ ਤੌਰ ’ਤੇ ਕਿਹੜੀਆਂ ਦੋ ਲਿਪੀਆਂ ਹੁੰਦੀਆਂ ਸਨ?","options":["ਬ੍ਰਾਹਮੀ ਤੇ ਸ਼ਾਰਦਾ","ਯੂਨਾਨੀ ਤੇ ਸ਼ਾਰਦਾ","ਯੂਨਾਨੀ ਤੇ ਖਰੋਸ਼ਠੀ","ਖਰੋਸ਼ਠੀ ਤੇ ਗੁਰਮੁਖੀ"],"explanation":"ਇੱਕ ਪਾਸੇ ਯੂਨਾਨੀ ਅੱਖਰ ਹੁੰਦੇ ਸਨ। ਦੂਜੇ ਪਾਸੇ ਅਕਸਰ ਰਾਜੇ ਦਾ ਨਾਂ ਪ੍ਰਾਕ੍ਰਿਤ ਭਾਸ਼ਾ ਵਿੱਚ ਖਰੋਸ਼ਠੀ ਲਿਪੀ ਵਿੱਚ ਹੁੰਦਾ ਸੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/62862/1/Block-6.pdf#page=3
  G("PGK-001-GAP-772","ancientDynasties","Medium",3,
    {"stem":"Which Shaka ruler established power in Gandhara and is also known as Moga?","options":["Nahapana","Rudradaman","Azes","Maues"],"explanation":"Maues and Moga are forms of the same name. Azes followed him in the north-west."},
    {"stem":"गांधार में सत्ता स्थापित करने वाले किस शक शासक को मोग भी कहा जाता है?","options":["नहपान","रुद्रदामन","एज़ेस","माउएस"],"explanation":"माउएस और मोग एक ही नाम के रूप हैं। इसके बाद पश्चिमोत्तर में एज़ेस का शासन आया।"},
    {"stem":"ਗੰਧਾਰ ਵਿੱਚ ਰਾਜ ਕਾਇਮ ਕਰਨ ਵਾਲੇ ਕਿਸ ਸ਼ਕ ਹਾਕਮ ਨੂੰ ਮੋਗ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?","options":["ਨਹਿਪਾਨ","ਰੁਦਰਦਾਮਨ","ਏਜ਼ਸ","ਮਾਊਸ"],"explanation":"ਮਾਊਸ ਤੇ ਮੋਗ ਇੱਕੋ ਨਾਂ ਦੇ ਦੋ ਰੂਪ ਹਨ। ਉਸ ਤੋਂ ਬਾਅਦ ਉੱਤਰ-ਪੱਛਮ ਵਿੱਚ ਏਜ਼ਸ ਦਾ ਰਾਜ ਆਇਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/62862/1/Block-6.pdf#page=3
  G("PGK-001-GAP-773","ancientDynasties","Medium",3,
    {"stem":"Which city served as the capital of the Shaka branch that settled in Punjab?","options":["Sakala","Mathura","Purushapura","Taxila"],"explanation":"The Shakas ruled from Taxila in the north-west. Other branches ruled in western India."},
    {"stem":"पंजाब में बसी शकों की शाखा की राजधानी कौन सा नगर था?","options":["शाकल","मथुरा","पुरुषपुर","तक्षशिला"],"explanation":"पश्चिमोत्तर में शकों की इस शाखा का केंद्र तक्षशिला था। दूसरी शाखाओं ने पश्चिमी भारत में शासन किया।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚ ਵਸੀ ਸ਼ਕਾਂ ਦੀ ਸ਼ਾਖਾ ਦੀ ਰਾਜਧਾਨੀ ਕਿਹੜਾ ਸ਼ਹਿਰ ਸੀ?","options":["ਸ਼ਾਕਲ","ਮਥੁਰਾ","ਪੁਰਸ਼ਪੁਰ","ਤਕਸ਼ਿਲਾ"],"explanation":"ਉੱਤਰ-ਪੱਛਮ ਵਿੱਚ ਸ਼ਕਾਂ ਦੀ ਇਸ ਸ਼ਾਖਾ ਦਾ ਕੇਂਦਰ ਤਕਸ਼ਿਲਾ ਸੀ। ਹੋਰ ਸ਼ਾਖਾਵਾਂ ਨੇ ਪੱਛਮੀ ਭਾਰਤ ਵਿੱਚ ਰਾਜ ਕੀਤਾ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/20153/1/Unit-23.pdf#page=4
  G("PGK-001-GAP-774","ancientDynasties","Hard",0,
    {"stem":"Which Indo-Parthian ruler’s authority extended from Kabul into Punjab?","options":["Gondophares","Toramana","Kanishka","Menander"],"explanation":"Gondophares ruled in the north-west during the period of Parthian power."},
    {"stem":"किस हिंद-पार्थियन शासक का राज्य काबुल से पंजाब तक फैला था?","options":["गोंडोफर्नीस","तोरमाण","कनिष्क","मिनांडर"],"explanation":"पार्थियन सत्ता के दौर में गोंडोफर्नीस का शासन पश्चिमोत्तर क्षेत्र में था।"},
    {"stem":"ਕਿਸ ਹਿੰਦ-ਪਾਰਥੀ ਹਾਕਮ ਦਾ ਰਾਜ ਕਾਬੁਲ ਤੋਂ ਪੰਜਾਬ ਤੱਕ ਫੈਲਿਆ ਸੀ?","options":["ਗੋਂਡੋਫਰਨੀਸ","ਤੋਰਮਾਣ","ਕਨਿਸ਼ਕ","ਮਿਨਾਂਡਰ"],"explanation":"ਪਾਰਥੀ ਸੱਤਾ ਵੇਲੇ ਗੋਂਡੋਫਰਨੀਸ ਦਾ ਰਾਜ ਉੱਤਰ-ਪੱਛਮੀ ਇਲਾਕੇ ਵਿੱਚ ਸੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/21977/1/Unit-3.pdf#page=4
  G("PGK-001-GAP-775","ancientDynasties","Easy",3,
    {"stem":"Which city was Kanishka’s imperial capital in the north-west?","options":["Sakala","Mathura","Taxila","Purushapura"],"explanation":"Purushapura is modern Peshawar. Mathura was another major Kushan centre."},
    {"stem":"पश्चिमोत्तर में कनिष्क की मुख्य राजधानी कौन सा नगर था?","options":["शाकल","मथुरा","तक्षशिला","पुरुषपुर"],"explanation":"पुरुषपुर आज का पेशावर है। मथुरा भी कुषाणों का एक प्रमुख केंद्र था।"},
    {"stem":"ਉੱਤਰ-ਪੱਛਮ ਵਿੱਚ ਕਨਿਸ਼ਕ ਦੀ ਮੁੱਖ ਰਾਜਧਾਨੀ ਕਿਹੜਾ ਸ਼ਹਿਰ ਸੀ?","options":["ਸ਼ਾਕਲ","ਮਥੁਰਾ","ਤਕਸ਼ਿਲਾ","ਪੁਰਸ਼ਪੁਰ"],"explanation":"ਪੁਰਸ਼ਪੁਰ ਅੱਜ ਦਾ ਪਿਸ਼ਾਵਰ ਹੈ। ਮਥੁਰਾ ਵੀ ਕੁਸ਼ਾਣਾਂ ਦਾ ਵੱਡਾ ਕੇਂਦਰ ਸੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/21977/1/Unit-3.pdf#page=4
  G("PGK-001-GAP-776","ancientDynasties","Medium",0,
    {"stem":"Which pair correctly identifies the imperial and secondary capitals under Kanishka, in that order?","options":["Purushapura and Mathura","Taxila and Purushapura","Mathura and Sakala","Sakala and Taxila"],"explanation":"Purushapura was the imperial seat. Mathura served as a second capital farther south."},
    {"stem":"कनिष्क की मुख्य और दूसरी राजधानी का सही क्रम कौन सा है?","options":["पुरुषपुर और मथुरा","तक्षशिला और पुरुषपुर","मथुरा और शाकल","शाकल और तक्षशिला"],"explanation":"पुरुषपुर मुख्य राजधानी थी। दक्षिण की ओर मथुरा दूसरी राजधानी थी।"},
    {"stem":"ਕਨਿਸ਼ਕ ਦੀ ਮੁੱਖ ਤੇ ਦੂਜੀ ਰਾਜਧਾਨੀ ਦਾ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?","options":["ਪੁਰਸ਼ਪੁਰ ਤੇ ਮਥੁਰਾ","ਤਕਸ਼ਿਲਾ ਤੇ ਪੁਰਸ਼ਪੁਰ","ਮਥੁਰਾ ਤੇ ਸ਼ਾਕਲ","ਸ਼ਾਕਲ ਤੇ ਤਕਸ਼ਿਲਾ"],"explanation":"ਪੁਰਸ਼ਪੁਰ ਮੁੱਖ ਰਾਜਧਾਨੀ ਸੀ। ਦੱਖਣ ਵੱਲ ਮਥੁਰਾ ਦੂਜੀ ਰਾਜਧਾਨੀ ਸੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/67704/1/Block-1.pdf#page=21
  G("PGK-001-GAP-777","ancientDynasties","Hard",0,
    {"stem":"Which inscription records Kanishka’s ancestry, including Kujula Kadphises?","options":["Rabatak inscription","Aihole inscription","Prayaga pillar inscription","Junagadh inscription"],"explanation":"The Bactrian text at Rabatak helps reconstruct the succession of Kushan rulers."},
    {"stem":"किस अभिलेख में कनिष्क के पूर्वजों में कुजुल कडफिसेस का नाम मिलता है?","options":["रबातक अभिलेख","ऐहोल अभिलेख","प्रयाग स्तंभ लेख","जूनागढ़ अभिलेख"],"explanation":"बाख़्त्री भाषा के रबातक लेख से कुषाण शासकों का क्रम समझने में मदद मिलती है।"},
    {"stem":"ਕਿਹੜੇ ਲੇਖ ਵਿੱਚ ਕਨਿਸ਼ਕ ਦੇ ਪੂਰਵਜਾਂ ਵਿੱਚ ਕੁਜੁਲ ਕਡਫਿਸੇਸ ਦਾ ਨਾਂ ਆਉਂਦਾ ਹੈ?","options":["ਰਬਾਤਕ ਲੇਖ","ਐਹੋਲ ਲੇਖ","ਪ੍ਰਯਾਗ ਥੰਮ੍ਹ ਲੇਖ","ਜੂਨਾਗੜ੍ਹ ਲੇਖ"],"explanation":"ਬਾਖ਼ਤਰੀ ਭਾਸ਼ਾ ਦੇ ਰਬਾਤਕ ਲੇਖ ਤੋਂ ਕੁਸ਼ਾਣ ਹਾਕਮਾਂ ਦਾ ਕ੍ਰਮ ਸਮਝਣ ਵਿੱਚ ਮਦਦ ਮਿਲਦੀ ਹੈ।"}),
  // https://www.metmuseum.org/art/collection/search/39385
  G("PGK-001-GAP-778","ancientDynasties","Hard",0,
    {"stem":"Which weight standard did the Kushan gold coins described by the Metropolitan Museum follow?","options":["Roman","Egyptian","Persian","Chinese"],"explanation":"The museum identifies a Roman weight standard for the series that includes Kanishka’s coin from Gandhara."},
    {"stem":"मेट्रोपॉलिटन संग्रहालय के अनुसार गांधार के कुषाण सोने के सिक्कों का वज़न किस मानक पर आधारित था?","options":["रोमन","मिस्री","फ़ारसी","चीनी"],"explanation":"गांधार से मिले कनिष्क के सिक्के वाली शृंखला का वज़न रोमन मानक पर आधारित था।"},
    {"stem":"ਮੈਟਰੋਪੋਲਿਟਨ ਅਜਾਇਬ ਘਰ ਅਨੁਸਾਰ ਗੰਧਾਰ ਦੇ ਕੁਸ਼ਾਣ ਸੋਨੇ ਦੇ ਸਿੱਕਿਆਂ ਦਾ ਭਾਰ ਕਿਸ ਮਿਆਰ ਮੁਤਾਬਕ ਸੀ?","options":["ਰੋਮਨ","ਮਿਸਰੀ","ਫ਼ਾਰਸੀ","ਚੀਨੀ"],"explanation":"ਗੰਧਾਰ ਤੋਂ ਮਿਲੇ ਕਨਿਸ਼ਕ ਦੇ ਸਿੱਕੇ ਵਾਲੀ ਲੜੀ ਦਾ ਭਾਰ ਰੋਮਨ ਮਿਆਰ ਮੁਤਾਬਕ ਸੀ।"}),
  // https://epgp.inflibnet.ac.in/epgpdata/uploads/epgp_content/S000829IC/P001689/M022047/ET/1504072712P08-M33-AllahabadPillarInscriptionofSamudragupta-ET.pdf#page=6
  G("PGK-001-GAP-779","ancientDynasties","Hard",2,
    {"stem":"Whose Prayaga pillar inscription lists both the Yaudheyas and the Madrakas?","options":["Chandragupta II","Skandagupta","Samudragupta","Kumaragupta I"],"explanation":"The list includes these two groups among the political communities of northern India."},
    {"stem":"किस शासक की प्रयाग प्रशस्ति में यौधेयों और मद्रकों दोनों का उल्लेख है?","options":["चंद्रगुप्त द्वितीय","स्कंदगुप्त","समुद्रगुप्त","कुमारगुप्त प्रथम"],"explanation":"प्रशस्ति में उत्तर भारत के राजनीतिक समुदायों की सूची में दोनों के नाम हैं।"},
    {"stem":"ਕਿਸ ਹਾਕਮ ਦੀ ਪ੍ਰਯਾਗ ਪ੍ਰਸ਼ਸਤੀ ਵਿੱਚ ਯੌਧੇਯਾਂ ਤੇ ਮੱਦਰਾਂ ਦੋਵਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ?","options":["ਚੰਦਰਗੁਪਤ ਦੂਜਾ","ਸਕੰਦਗੁਪਤ","ਸਮੁੰਦਰਗੁਪਤ","ਕੁਮਾਰਗੁਪਤ ਪਹਿਲਾ"],"explanation":"ਇਸ ਲੇਖ ਵਿੱਚ ਉੱਤਰੀ ਭਾਰਤ ਦੇ ਰਾਜਨੀਤਕ ਸਮੂਹਾਂ ਦੀ ਸੂਚੀ ਵਿੱਚ ਦੋਵੇਂ ਨਾਂ ਹਨ।"}),
  // https://epgp.inflibnet.ac.in/epgpdata/uploads/epgp_content/S000829IC/P001689/M022047/ET/1504072712P08-M33-AllahabadPillarInscriptionofSamudragupta-ET.pdf#page=6
  G("PGK-001-GAP-780","ancientDynasties","Hard",0,
    {"stem":"How does the Prayaga inscription describe the relationship of the Yaudheyas and Madrakas with Samudragupta?","options":["They paid tribute","They ruled his capital","They commanded his navy","They appointed his successor"],"explanation":"The inscription lists them among the communities that acknowledged the emperor’s authority through tribute."},
    {"stem":"प्रयाग प्रशस्ति में यौधेयों और मद्रकों का समुद्रगुप्त से कैसा संबंध बताया गया है?","options":["वे उसे कर देते थे","वे उसकी राजधानी चलाते थे","वे उसकी नौसेना चलाते थे","वे उसका उत्तराधिकारी चुनते थे"],"explanation":"प्रशस्ति के अनुसार इन समुदायों ने कर देकर सम्राट की अधीनता स्वीकार की।"},
    {"stem":"ਪ੍ਰਯਾਗ ਪ੍ਰਸ਼ਸਤੀ ਅਨੁਸਾਰ ਯੌਧੇਯਾਂ ਤੇ ਮੱਦਰਾਂ ਦਾ ਸਮੁੰਦਰਗੁਪਤ ਨਾਲ ਕੀ ਰਿਸ਼ਤਾ ਸੀ?","options":["ਉਹ ਉਸ ਨੂੰ ਕਰ ਦਿੰਦੇ ਸਨ","ਉਹ ਉਸ ਦੀ ਰਾਜਧਾਨੀ ਦਾ ਪ੍ਰਬੰਧ ਚਲਾਉਂਦੇ ਸਨ","ਉਹ ਉਸ ਦੀ ਜਲ ਸੈਨਾ ਚਲਾਉਂਦੇ ਸਨ","ਉਹ ਉਸ ਦਾ ਵਾਰਸ ਚੁਣਦੇ ਸਨ"],"explanation":"ਲੇਖ ਅਨੁਸਾਰ ਇਨ੍ਹਾਂ ਸਮੂਹਾਂ ਨੇ ਕਰ ਦੇ ਕੇ ਸਮਰਾਟ ਦੀ ਅਧੀਨਗੀ ਮੰਨੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/44516/1/Unit-14.pdf#page=27
  G("PGK-001-GAP-781","ancientDynasties","Medium",1,
    {"stem":"Which Huna ruler succeeded his father Toramana?","options":["Maues","Mihirakula","Huvishka","Rudradaman"],"explanation":"Mihirakula continued the Huna campaigns in northern India after Toramana."},
    {"stem":"तोरमाण के बाद उसका कौन सा पुत्र हूण शासक बना?","options":["माउएस","मिहिरकुल","हुविष्क","रुद्रदामन"],"explanation":"तोरमाण के बाद मिहिरकुल ने उत्तर भारत में हूणों के अभियान जारी रखे।"},
    {"stem":"ਤੋਰਮਾਣ ਤੋਂ ਬਾਅਦ ਉਸ ਦਾ ਕਿਹੜਾ ਪੁੱਤਰ ਹੂਣ ਹਾਕਮ ਬਣਿਆ?","options":["ਮਾਊਸ","ਮਿਹਿਰਕੁਲ","ਹੁਵਿਸ਼ਕ","ਰੁਦਰਦਾਮਨ"],"explanation":"ਤੋਰਮਾਣ ਤੋਂ ਬਾਅਦ ਮਿਹਿਰਕੁਲ ਨੇ ਉੱਤਰੀ ਭਾਰਤ ਵਿੱਚ ਹੂਣਾਂ ਦੀਆਂ ਮੁਹਿੰਮਾਂ ਜਾਰੀ ਰੱਖੀਆਂ।"}),
  // https://ignca.gov.in/Asi_data/78099.pdf#page=68
  G("PGK-001-GAP-782","ancientDynasties","Medium",2,
    {"stem":"Which city served as Mihirakula’s capital according to Xuanzang’s account?","options":["Purushapura","Mathura","Sakala","Taxila"],"explanation":"The account places his capital at Sakala, identified with Sialkot."},
    {"stem":"ह्वेनसांग के विवरण के अनुसार मिहिरकुल की राजधानी कहाँ थी?","options":["पुरुषपुर","मथुरा","शाकल","तक्षशिला"],"explanation":"विवरण में राजधानी शाकल है, जिसे आज सियालकोट कहते हैं।"},
    {"stem":"ਹਿਊਨ ਸਾਂਗ ਦੇ ਵੇਰਵੇ ਅਨੁਸਾਰ ਮਿਹਿਰਕੁਲ ਦੀ ਰਾਜਧਾਨੀ ਕਿੱਥੇ ਸੀ?","options":["ਪੁਰਸ਼ਪੁਰ","ਮਥੁਰਾ","ਸ਼ਾਕਲ","ਤਕਸ਼ਿਲਾ"],"explanation":"ਵੇਰਵੇ ਵਿੱਚ ਰਾਜਧਾਨੀ ਸ਼ਾਕਲ ਹੈ, ਜਿਸ ਨੂੰ ਅੱਜ ਸਿਆਲਕੋਟ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://censusindia.gov.in/nada/index.php/catalog/473/download/1540/DH_2011_0202_PART_B_DCHB_KANGRA.pdf#page=16
  G("PGK-001-GAP-783","ancientDynasties","Medium",2,
    {"stem":"Which ancient region included the Jalandhar and Kangra area?","options":["Vatsa","Avanti","Trigarta","Kalinga"],"explanation":"The Kangra district handbook describes Kangra as part of ancient Trigarta."},
    {"stem":"जालंधर और कांगड़ा का इलाका किस प्राचीन क्षेत्र में आता था?","options":["वत्स","अवंती","त्रिगर्त","कलिंग"],"explanation":"कांगड़ा की ज़िला जनगणना पुस्तिका में इसे प्राचीन त्रिगर्त का हिस्सा बताया गया है।"},
    {"stem":"ਜਲੰਧਰ ਤੇ ਕਾਂਗੜੇ ਦਾ ਇਲਾਕਾ ਕਿਸ ਪੁਰਾਤਨ ਖੇਤਰ ਵਿੱਚ ਆਉਂਦਾ ਸੀ?","options":["ਵਤਸ","ਅਵੰਤੀ","ਤ੍ਰਿਗਰਤ","ਕਲਿੰਗ"],"explanation":"ਕਾਂਗੜੇ ਦੀ ਜ਼ਿਲ੍ਹਾ ਜਨਗਣਨਾ ਪੁਸਤਕ ਵਿੱਚ ਇਸ ਨੂੰ ਪੁਰਾਤਨ ਤ੍ਰਿਗਰਤ ਦਾ ਹਿੱਸਾ ਦੱਸਿਆ ਗਿਆ ਹੈ।"}),
  // https://censusindia.gov.in/nada/index.php/catalog/473/download/1540/DH_2011_0202_PART_B_DCHB_KANGRA.pdf#page=16
  G("PGK-001-GAP-784","ancientDynasties","Easy",2,
    {"stem":"Which Chinese pilgrim visited Jalandhar during Harsha’s reign?","options":["Song Yun","Yijing","Xuanzang","Faxian"],"explanation":"Xuanzang described the Jalandhar region after visiting it in the seventh century."},
    {"stem":"हर्ष के शासनकाल में किस चीनी यात्री ने जालंधर की यात्रा की?","options":["सुंग युन","इत्सिंग","ह्वेनसांग","फाह्यान"],"explanation":"ह्वेनसांग ने सातवीं शताब्दी में यात्रा के बाद जालंधर क्षेत्र का वर्णन किया।"},
    {"stem":"ਹਰਸ਼ ਦੇ ਰਾਜ ਵੇਲੇ ਕਿਹੜਾ ਚੀਨੀ ਯਾਤਰੀ ਜਲੰਧਰ ਆਇਆ?","options":["ਸੁੰਗ ਯੁਨ","ਇਤਸਿੰਗ","ਹਿਊਨ ਸਾਂਗ","ਫਾਹਿਆਨ"],"explanation":"ਹਿਊਨ ਸਾਂਗ ਨੇ ਸੱਤਵੀਂ ਸਦੀ ਵਿੱਚ ਫੇਰੀ ਮਗਰੋਂ ਜਲੰਧਰ ਖੇਤਰ ਦਾ ਵੇਰਵਾ ਦਿੱਤਾ।"}),
  // https://doam.gov.pk/public/sites/6750
  G("PGK-001-GAP-785","shahisAndGhurids","Medium",2,
    {"stem":"Which temple complex in Chakwal district includes a sacred pond and the remains of a Buddhist stupa?","options":["Nandana","Amb","Katas Raj","Malot"],"explanation":"The Katas Raj complex in Pakistani Punjab preserves Hindu temples alongside older Buddhist remains."},
    {"stem":"चकवाल ज़िले के किस मंदिर परिसर में पवित्र कुंड और बौद्ध स्तूप के अवशेष हैं?","options":["नंदना","अंब","कटास राज","मलोट"],"explanation":"पाकिस्तानी पंजाब के कटास राज में हिंदू मंदिरों के साथ बौद्ध अवशेष भी हैं।"},
    {"stem":"ਚਕਵਾਲ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਹੜੇ ਮੰਦਰ ਸਮੂਹ ਵਿੱਚ ਪਵਿੱਤਰ ਸਰੋਵਰ ਤੇ ਬੋਧੀ ਸਤੂਪ ਦੇ ਖੰਡਰ ਹਨ?","options":["ਨੰਦਨਾ","ਅੰਬ","ਕਟਾਸ ਰਾਜ","ਮਲੋਟ"],"explanation":"ਪਾਕਿਸਤਾਨੀ ਪੰਜਾਬ ਦੇ ਕਟਾਸ ਰਾਜ ਵਿੱਚ ਹਿੰਦੂ ਮੰਦਰਾਂ ਦੇ ਨਾਲ ਬੋਧੀ ਅਵਸ਼ੇਸ਼ ਵੀ ਹਨ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/73885/1/Unit-6.pdf#page=15
  G("PGK-001-GAP-786","shahisAndGhurids","Medium",1,
    {"stem":"Which Hindu Shahi ruler did Mahmud of Ghazni defeat near Peshawar in 1001?","options":["Trilochanapala","Jayapala","Bhimapala","Anandapala"],"explanation":"Jayapala was defeated before his son Anandapala took over the struggle."},
    {"stem":"1001 में पेशावर के पास महमूद ग़ज़नवी ने किस हिंदू शाही शासक को हराया?","options":["त्रिलोचनपाल","जयपाल","भीमपाल","आनंदपाल"],"explanation":"जयपाल की हार के बाद उसके पुत्र आनंदपाल ने संघर्ष जारी रखा।"},
    {"stem":"1001 ਵਿੱਚ ਪਿਸ਼ਾਵਰ ਨੇੜੇ ਮਹਿਮੂਦ ਗ਼ਜ਼ਨਵੀ ਨੇ ਕਿਸ ਹਿੰਦੂ ਸ਼ਾਹੀ ਹਾਕਮ ਨੂੰ ਹਰਾਇਆ?","options":["ਤ੍ਰਿਲੋਚਨਪਾਲ","ਜੈਪਾਲ","ਭੀਮਪਾਲ","ਅਨੰਦਪਾਲ"],"explanation":"ਜੈਪਾਲ ਦੀ ਹਾਰ ਮਗਰੋਂ ਉਸ ਦੇ ਪੁੱਤਰ ਅਨੰਦਪਾਲ ਨੇ ਸੰਘਰਸ਼ ਜਾਰੀ ਰੱਖਿਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/73885/1/Unit-6.pdf#page=15
  G("PGK-001-GAP-787","shahisAndGhurids","Medium",1,
    {"stem":"Who succeeded Jayapala and resisted Mahmud’s advance near the Indus?","options":["Jayapala","Anandapala","Bhimapala","Trilochanapala"],"explanation":"Anandapala continued the defence of the Shahi territories on the approaches to Punjab."},
    {"stem":"जयपाल के बाद किसने सिंधु के पास महमूद की बढ़त का विरोध किया?","options":["जयपाल","आनंदपाल","भीमपाल","त्रिलोचनपाल"],"explanation":"आनंदपाल ने पंजाब की ओर आने वाले मार्ग पर शाही राज्य की रक्षा जारी रखी।"},
    {"stem":"ਜੈਪਾਲ ਮਗਰੋਂ ਸਿੰਧ ਦਰਿਆ ਨੇੜੇ ਮਹਿਮੂਦ ਦੇ ਵਧਦੇ ਕਦਮਾਂ ਦਾ ਵਿਰੋਧ ਕਿਸ ਨੇ ਕੀਤਾ?","options":["ਜੈਪਾਲ","ਅਨੰਦਪਾਲ","ਭੀਮਪਾਲ","ਤ੍ਰਿਲੋਚਨਪਾਲ"],"explanation":"ਅਨੰਦਪਾਲ ਨੇ ਪੰਜਾਬ ਵੱਲ ਆਉਂਦੇ ਰਾਹ ਉੱਤੇ ਸ਼ਾਹੀ ਰਾਜ ਦੀ ਰੱਖਿਆ ਜਾਰੀ ਰੱਖੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/77557/1/Unit-1.pdf#page=4
  G("PGK-001-GAP-788","shahisAndGhurids","Medium",2,
    {"stem":"Which author and work are correctly paired for Ghaznavid Punjab?","options":["Al-Hujwiri — Kitab al-Hind","Amir Khusrau — Kashf al-Mahjub","Al-Biruni — Kitab al-Hind","Al-Biruni — Kashf al-Mahjub"],"explanation":"Al-Biruni wrote Kitab al-Hind in Arabic. Al-Hujwiri wrote Kashf al-Mahjub in Persian."},
    {"stem":"ग़ज़नवी काल के पंजाब के लिए लेखक और ग्रंथ की कौन सी जोड़ी सही है?","options":["अल-हुजवीरी — किताब उल हिंद","अमीर ख़ुसरो — कश्फ़ उल महजूब","अल-बिरूनी — किताब उल हिंद","अल-बिरूनी — कश्फ़ उल महजूब"],"explanation":"अल-बिरूनी ने किताब उल हिंद अरबी में लिखी। अल-हुजवीरी ने कश्फ़ उल महजूब फ़ारसी में लिखी।"},
    {"stem":"ਗ਼ਜ਼ਨਵੀ ਕਾਲ ਦੇ ਪੰਜਾਬ ਦੇ ਲੇਖਕ ਤੇ ਗ੍ਰੰਥ ਦਾ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?","options":["ਅਲ-ਹੁਜਵੀਰੀ — ਕਿਤਾਬ ਉਲ ਹਿੰਦ","ਅਮੀਰ ਖ਼ੁਸਰੋ — ਕਸ਼ਫ਼ ਉਲ ਮਹਿਜੂਬ","ਅਲ-ਬਿਰੂਨੀ — ਕਿਤਾਬ ਉਲ ਹਿੰਦ","ਅਲ-ਬਿਰੂਨੀ — ਕਸ਼ਫ਼ ਉਲ ਮਹਿਜੂਬ"],"explanation":"ਅਲ-ਬਿਰੂਨੀ ਨੇ ਕਿਤਾਬ ਉਲ ਹਿੰਦ ਅਰਬੀ ਵਿੱਚ ਲਿਖੀ। ਅਲ-ਹੁਜਵੀਰੀ ਨੇ ਕਸ਼ਫ਼ ਉਲ ਮਹਿਜੂਬ ਫ਼ਾਰਸੀ ਵਿੱਚ ਲਿਖੀ।"}),
  // https://ebooks.inflibnet.ac.in/icp01/chapter/muslim-invasions-on-india-arabs-ghazni-and-ghor/
  G("PGK-001-GAP-789","shahisAndGhurids","Medium",2,
    {"stem":"Which fort did Muhammad Ghori capture in 1191 before the first battle of Tarain?","options":["Samana","Sirhind","Bathinda","Multan"],"explanation":"Bathinda lay in Prithviraj Chauhan’s territory. Its capture brought the two armies into conflict."},
    {"stem":"1191 में तराइन की पहली लड़ाई से पहले मुहम्मद गोरी ने कौन सा किला जीता था?","options":["समाना","सरहिंद","बठिंडा","मुल्तान"],"explanation":"बठिंडा पृथ्वीराज चौहान के राज्य में था। किले पर कब्ज़े के बाद दोनों सेनाएँ भिड़ीं।"},
    {"stem":"1191 ਵਿੱਚ ਤਰਾਇਣ ਦੀ ਪਹਿਲੀ ਲੜਾਈ ਤੋਂ ਪਹਿਲਾਂ ਮੁਹੰਮਦ ਗ਼ੌਰੀ ਨੇ ਕਿਹੜਾ ਕਿਲ੍ਹਾ ਜਿੱਤਿਆ ਸੀ?","options":["ਸਮਾਣਾ","ਸਰਹਿੰਦ","ਬਠਿੰਡਾ","ਮੁਲਤਾਨ"],"explanation":"ਬਠਿੰਡਾ ਪ੍ਰਿਥਵੀਰਾਜ ਚੌਹਾਨ ਦੇ ਰਾਜ ਵਿੱਚ ਸੀ। ਕਿਲ੍ਹੇ ਉੱਤੇ ਕਬਜ਼ੇ ਮਗਰੋਂ ਦੋਵੇਂ ਫ਼ੌਜਾਂ ਭਿੜੀਆਂ।"}),
  // https://ebooks.inflibnet.ac.in/icp01/chapter/muslim-invasions-on-india-arabs-ghazni-and-ghor/
  G("PGK-001-GAP-790","shahisAndGhurids","Easy",0,
    {"stem":"Who defeated Muhammad Ghori in the first battle of Tarain?","options":["Prithviraj Chauhan","Rana Sanga","Bhimadeva II","Jaichand"],"explanation":"Prithviraj won in 1191. The outcome was reversed the next year."},
    {"stem":"तराइन की पहली लड़ाई में मुहम्मद गोरी को किसने हराया?","options":["पृथ्वीराज चौहान","राणा सांगा","भीमदेव द्वितीय","जयचंद"],"explanation":"1191 में पृथ्वीराज जीता। अगले साल नतीजा उलट गया।"},
    {"stem":"ਤਰਾਇਣ ਦੀ ਪਹਿਲੀ ਲੜਾਈ ਵਿੱਚ ਮੁਹੰਮਦ ਗ਼ੌਰੀ ਨੂੰ ਕਿਸ ਨੇ ਹਰਾਇਆ?","options":["ਪ੍ਰਿਥਵੀਰਾਜ ਚੌਹਾਨ","ਰਾਣਾ ਸਾਂਗਾ","ਭੀਮਦੇਵ ਦੂਜਾ","ਜੈਚੰਦ"],"explanation":"1191 ਵਿੱਚ ਪ੍ਰਿਥਵੀਰਾਜ ਜਿੱਤਿਆ। ਅਗਲੇ ਸਾਲ ਨਤੀਜਾ ਉਲਟ ਗਿਆ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/20180/1/Unit-14.pdf#page=3
  G("PGK-001-GAP-791","shahisAndGhurids","Easy",3,
    {"stem":"In which year did the Ghurids defeat the Chauhans at the second battle of Tarain?","options":["1191","1206","1186","1192"],"explanation":"Victory in 1192 opened the route from Punjab towards Delhi and Ajmer."},
    {"stem":"तराइन की दूसरी लड़ाई में ग़ोरी सेना ने चौहानों को किस वर्ष हराया?","options":["1191","1206","1186","1192"],"explanation":"1192 की जीत से पंजाब से दिल्ली और अजमेर की ओर जाने का रास्ता खुल गया।"},
    {"stem":"ਤਰਾਇਣ ਦੀ ਦੂਜੀ ਲੜਾਈ ਵਿੱਚ ਗ਼ੌਰੀ ਫ਼ੌਜ ਨੇ ਚੌਹਾਨਾਂ ਨੂੰ ਕਿਹੜੇ ਸਾਲ ਹਰਾਇਆ?","options":["1191","1206","1186","1192"],"explanation":"1192 ਦੀ ਜਿੱਤ ਨਾਲ ਪੰਜਾਬ ਤੋਂ ਦਿੱਲੀ ਤੇ ਅਜਮੇਰ ਵੱਲ ਜਾਣ ਦਾ ਰਾਹ ਖੁੱਲ੍ਹ ਗਿਆ।"}),
  // https://mis.alagappauniversity.ac.in/siteAdmin/dde-admin/uploads/1/PG_M.A._History%20%28English%29_321%2011%20_%20Indian%20Civilization%20and%20Culture%20Up%20to%201206%20A.D_MA%5BHistory%5D.pdf#page=242
  G("PGK-001-GAP-792","shahisAndGhurids","Hard",3,
    {"stem":"Where was Muhammad Ghori killed on his return from Punjab in 1206?","options":["Tabarhinda","Tarain","Uch","Damyak"],"explanation":"Ghori was attacked at Damyak on the journey back towards Ghazni."},
    {"stem":"1206 में पंजाब से लौटते समय मुहम्मद गोरी की हत्या कहाँ हुई?","options":["तबरहिंद","तराइन","उच","दमयक"],"explanation":"ग़ज़नी लौटते समय दमयक में गोरी पर हमला हुआ।"},
    {"stem":"1206 ਵਿੱਚ ਪੰਜਾਬ ਤੋਂ ਮੁੜਦਿਆਂ ਮੁਹੰਮਦ ਗ਼ੌਰੀ ਦਾ ਕਤਲ ਕਿੱਥੇ ਹੋਇਆ?","options":["ਤਬਰਹਿੰਦ","ਤਰਾਇਣ","ਉੱਚ","ਦਮਯਕ"],"explanation":"ਗ਼ਜ਼ਨੀ ਮੁੜਦਿਆਂ ਦਮਯਕ ਵਿੱਚ ਗ਼ੌਰੀ ਉੱਤੇ ਹਮਲਾ ਹੋਇਆ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/68906/3/Unit-2.pdf#page=4
  G("PGK-001-GAP-793","sultanateFrontier","Medium",1,
    {"stem":"Which Delhi Sultan took Lahore from Nasiruddin Qubacha in 1217?","options":["Alauddin Khalji","Iltutmish","Balban","Qutbuddin Aibak"],"explanation":"Iltutmish placed Lahore under a governor of his own choosing."},
    {"stem":"1217 में दिल्ली के किस सुल्तान ने नासिरुद्दीन कुबाचा से लाहौर छीना?","options":["अलाउद्दीन खिलजी","इल्तुतमिश","बलबन","कुतुबुद्दीन ऐबक"],"explanation":"इल्तुतमिश ने लाहौर में अपना सूबेदार नियुक्त किया।"},
    {"stem":"1217 ਵਿੱਚ ਦਿੱਲੀ ਦੇ ਕਿਸ ਸੁਲਤਾਨ ਨੇ ਨਾਸਿਰੁੱਦੀਨ ਕੁਬਾਚਾ ਤੋਂ ਲਾਹੌਰ ਖੋਹਿਆ?","options":["ਅਲਾਉੱਦੀਨ ਖ਼ਿਲਜੀ","ਇਲਤੁਤਮਿਸ਼","ਬਲਬਨ","ਕੁਤਬੁੱਦੀਨ ਐਬਕ"],"explanation":"ਇਲਤੁਤਮਿਸ਼ ਨੇ ਲਾਹੌਰ ਵਿੱਚ ਆਪਣਾ ਸੂਬੇਦਾਰ ਲਾਇਆ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/68906/3/Unit-2.pdf#page=4
  G("PGK-001-GAP-794","sultanateFrontier","Medium",2,
    {"stem":"Whom was Genghis Khan pursuing when his forces reached the Indus in the early thirteenth century?","options":["Iltutmish","Nasiruddin Qubacha","Jalaluddin Mangburni","Tajuddin Yildiz"],"explanation":"The Khwarazmian prince Jalaluddin had sought refuge in Punjab."},
    {"stem":"तेरहवीं सदी के शुरू में चंगेज़ खाँ की सेना किसका पीछा करते हुए सिंधु तक पहुँची?","options":["इल्तुतमिश","नासिरुद्दीन कुबाचा","जलालुद्दीन मंगबरनी","ताजुद्दीन यिल्दिज़"],"explanation":"ख़्वारज़्म के राजकुमार जलालुद्दीन ने पंजाब में शरण ली थी।"},
    {"stem":"ਤੇਰ੍ਹਵੀਂ ਸਦੀ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਚੰਗੇਜ਼ ਖ਼ਾਨ ਦੀ ਫ਼ੌਜ ਕਿਸ ਦਾ ਪਿੱਛਾ ਕਰਦੀ ਸਿੰਧ ਦਰਿਆ ਤੱਕ ਪੁੱਜੀ?","options":["ਇਲਤੁਤਮਿਸ਼","ਨਾਸਿਰੁੱਦੀਨ ਕੁਬਾਚਾ","ਜਲਾਲੁੱਦੀਨ ਮੰਗਬਰਨੀ","ਤਾਜੁੱਦੀਨ ਯਿਲਦਿਜ਼"],"explanation":"ਖ਼ਵਾਰਜ਼ਮ ਦੇ ਸ਼ਹਿਜ਼ਾਦੇ ਜਲਾਲੁੱਦੀਨ ਨੇ ਪੰਜਾਬ ਵਿੱਚ ਪਨਾਹ ਲਈ ਸੀ।"}),
  // https://indianexpress.com/article/cities/chandigarh/the-crumbling-fort-of-bathinda/
  G("PGK-001-GAP-795","sultanateFrontier","Easy",3,
    {"stem":"In which Punjab town was Razia Sultan imprisoned in 1240?","options":["Sirhind","Samana","Multan","Bathinda"],"explanation":"Altunia confined Razia in Bathinda’s Qila Mubarak."},
    {"stem":"1240 में रज़िया सुल्तान को पंजाब के किस नगर में कैद किया गया?","options":["सरहिंद","समाना","मुल्तान","बठिंडा"],"explanation":"अल्तूनिया ने रज़िया को बठिंडा के किला मुबारक में कैद किया।"},
    {"stem":"1240 ਵਿੱਚ ਰਜ਼ੀਆ ਸੁਲਤਾਨ ਨੂੰ ਪੰਜਾਬ ਦੇ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਕੈਦ ਕੀਤਾ ਗਿਆ?","options":["ਸਰਹਿੰਦ","ਸਮਾਣਾ","ਮੁਲਤਾਨ","ਬਠਿੰਡਾ"],"explanation":"ਅਲਤੂਨੀਆ ਨੇ ਰਜ਼ੀਆ ਨੂੰ ਬਠਿੰਡੇ ਦੇ ਕਿਲ੍ਹਾ ਮੁਬਾਰਕ ਵਿੱਚ ਕੈਦ ਕੀਤਾ।"}),
  // https://indianexpress.com/article/cities/chandigarh/the-crumbling-fort-of-bathinda/
  G("PGK-001-GAP-796","sultanateFrontier","Medium",1,
    {"stem":"Which governor of Bathinda rebelled against Razia Sultan?","options":["Ulugh Khan","Malik Altunia","Zafar Khan","Malik Kafur"],"explanation":"Altunia controlled the fort where Razia was held in 1240."},
    {"stem":"बठिंडा के किस सूबेदार ने रज़िया सुल्तान के विरुद्ध विद्रोह किया?","options":["उलूग खाँ","मलिक अल्तूनिया","ज़फ़र खाँ","मलिक काफ़ूर"],"explanation":"1240 में रज़िया को जिस किले में रखा गया था, वह अल्तूनिया के अधीन था।"},
    {"stem":"ਬਠਿੰਡੇ ਦੇ ਕਿਸ ਸੂਬੇਦਾਰ ਨੇ ਰਜ਼ੀਆ ਸੁਲਤਾਨ ਵਿਰੁੱਧ ਬਗ਼ਾਵਤ ਕੀਤੀ?","options":["ਉਲੂਗ ਖ਼ਾਨ","ਮਲਿਕ ਅਲਤੂਨੀਆ","ਜ਼ਫ਼ਰ ਖ਼ਾਨ","ਮਲਿਕ ਕਾਫ਼ੂਰ"],"explanation":"1240 ਵਿੱਚ ਰਜ਼ੀਆ ਨੂੰ ਜਿਸ ਕਿਲ੍ਹੇ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਸੀ, ਉਹ ਅਲਤੂਨੀਆ ਦੇ ਅਧੀਨ ਸੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/68906/3/Unit-2.pdf#page=6
  G("PGK-001-GAP-797","sultanateFrontier","Hard",1,
    {"stem":"Which Mongol commander led the attack on Lahore in 1241?","options":["Qutlugh Khwaja","Tair Bahadur","Chagatai","Hulagu"],"explanation":"Tair Bahadur’s attack devastated Lahore during the early Sultanate."},
    {"stem":"1241 में लाहौर पर हमले का नेतृत्व किस मंगोल सेनापति ने किया?","options":["कुतलुग ख़्वाजा","तैर बहादुर","चगताई","हलाकू"],"explanation":"सल्तनत के आरंभिक दौर में तैर बहादुर के हमले से लाहौर को भारी नुकसान हुआ।"},
    {"stem":"1241 ਵਿੱਚ ਲਾਹੌਰ ਉੱਤੇ ਹਮਲੇ ਦੀ ਅਗਵਾਈ ਕਿਸ ਮੰਗੋਲ ਜਰਨੈਲ ਨੇ ਕੀਤੀ?","options":["ਕੁਤਲੁਗ ਖ਼ਵਾਜਾ","ਤੈਰ ਬਹਾਦਰ","ਚਗਤਾਈ","ਹਲਾਕੂ"],"explanation":"ਸਲਤਨਤ ਦੇ ਮੁੱਢਲੇ ਦੌਰ ਵਿੱਚ ਤੈਰ ਬਹਾਦਰ ਦੇ ਹਮਲੇ ਨਾਲ ਲਾਹੌਰ ਦਾ ਭਾਰੀ ਨੁਕਸਾਨ ਹੋਇਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/68906/3/Unit-2.pdf#page=6
  G("PGK-001-GAP-798","sultanateFrontier","Medium",0,
    {"stem":"Which Sultan’s son, Prince Muhammad, died fighting the Mongols on the Multan frontier?","options":["Balban","Alauddin Khalji","Iltutmish","Qutbuddin Aibak"],"explanation":"Balban entrusted his son with the defence of the north-west."},
    {"stem":"किस सुल्तान का पुत्र शहज़ादा मुहम्मद मुल्तान की सीमा पर मंगोलों से लड़ते हुए मारा गया?","options":["बलबन","अलाउद्दीन खिलजी","इल्तुतमिश","कुतुबुद्दीन ऐबक"],"explanation":"बलबन ने पश्चिमोत्तर सीमा की रक्षा का ज़िम्मा अपने पुत्र को सौंपा था।"},
    {"stem":"ਕਿਸ ਸੁਲਤਾਨ ਦਾ ਪੁੱਤਰ ਸ਼ਹਿਜ਼ਾਦਾ ਮੁਹੰਮਦ ਮੁਲਤਾਨ ਦੀ ਸਰਹੱਦ ਉੱਤੇ ਮੰਗੋਲਾਂ ਨਾਲ ਲੜਦਾ ਮਾਰਿਆ ਗਿਆ?","options":["ਬਲਬਨ","ਅਲਾਉੱਦੀਨ ਖ਼ਿਲਜੀ","ਇਲਤੁਤਮਿਸ਼","ਕੁਤਬੁੱਦੀਨ ਐਬਕ"],"explanation":"ਬਲਬਨ ਨੇ ਉੱਤਰ-ਪੱਛਮੀ ਸਰਹੱਦ ਦੀ ਰੱਖਿਆ ਆਪਣੇ ਪੁੱਤਰ ਨੂੰ ਸੌਂਪੀ ਸੀ।"}),
  // https://tehattagovtcollege.ac.in/Pdf/Resources/History/Online-learning/PDF-Book/INDIAN%20HISTORY%20MEDEIVAL%20PERIOD/Peter%20Jackson.pdf#page=93
  G("PGK-001-GAP-799","sultanateFrontier","Hard",1,
    {"stem":"Which poet was briefly taken prisoner by the Mongols in the campaign in which Balban’s son died?","options":["Minhaj-i-Siraj","Amir Khusrau","Hasan Nizami","Ziauddin Barani"],"explanation":"Amir Khusrau survived the encounter and commemorated the loss in his poetry."},
    {"stem":"जिस अभियान में बलबन का पुत्र मारा गया, उसमें मंगोलों ने किस कवि को कुछ समय के लिए बंदी बनाया?","options":["मिनहाज-उस-सिराज","अमीर ख़ुसरो","हसन निज़ामी","ज़ियाउद्दीन बरनी"],"explanation":"अमीर ख़ुसरो इस संघर्ष में बच गए और उन्होंने अपनी कविता में इस दुखद घटना का वर्णन किया।"},
    {"stem":"ਜਿਸ ਮੁਹਿੰਮ ਵਿੱਚ ਬਲਬਨ ਦਾ ਪੁੱਤਰ ਮਾਰਿਆ ਗਿਆ, ਉਸ ਵਿੱਚ ਮੰਗੋਲਾਂ ਨੇ ਕਿਸ ਕਵੀ ਨੂੰ ਕੁਝ ਸਮੇਂ ਲਈ ਕੈਦ ਕੀਤਾ?","options":["ਮਿਨਹਾਜ ਉਸ ਸਿਰਾਜ","ਅਮੀਰ ਖ਼ੁਸਰੋ","ਹਸਨ ਨਿਜ਼ਾਮੀ","ਜ਼ਿਆਉੱਦੀਨ ਬਰਨੀ"],"explanation":"ਅਮੀਰ ਖ਼ੁਸਰੋ ਇਸ ਲੜਾਈ ਵਿੱਚ ਬਚ ਗਏ ਤੇ ਉਨ੍ਹਾਂ ਨੇ ਆਪਣੀ ਕਵਿਤਾ ਵਿੱਚ ਇਸ ਦੁਖਦਾਈ ਘਟਨਾ ਦਾ ਜ਼ਿਕਰ ਕੀਤਾ।"}),
  // https://tnou.ac.in/NAAC/SSR/C1/1.1.5/MHYS-21.pdf#page=53
  G("PGK-001-GAP-800","sultanateFrontier","Medium",2,
    {"stem":"The Punjab frontier commander Ghazi Malik later ruled Delhi under which name?","options":["Firuz Shah Tughlaq","Khizr Khan","Ghiyasuddin Tughlaq","Bahlul Lodi"],"explanation":"He defended the frontier against Mongol attacks before founding the Tughlaq dynasty."},
    {"stem":"पंजाब की सीमा की रक्षा करने वाला ग़ाज़ी मलिक बाद में किस नाम से दिल्ली का सुल्तान बना?","options":["फ़िरोज़ शाह तुगलक","ख़िज़्र खाँ","ग़यासुद्दीन तुगलक","बहलोल लोदी"],"explanation":"तुगलक वंश की नींव रखने से पहले उसने मंगोलों से सीमा की रक्षा की थी।"},
    {"stem":"ਪੰਜਾਬ ਦੀ ਸਰਹੱਦ ਦੀ ਰੱਖਿਆ ਕਰਨ ਵਾਲਾ ਗ਼ਾਜ਼ੀ ਮਲਿਕ ਬਾਅਦ ਵਿੱਚ ਕਿਸ ਨਾਂ ਹੇਠ ਦਿੱਲੀ ਦਾ ਸੁਲਤਾਨ ਬਣਿਆ?","options":["ਫ਼ਿਰੋਜ਼ ਸ਼ਾਹ ਤੁਗ਼ਲਕ","ਖ਼ਿਜ਼ਰ ਖ਼ਾਨ","ਗ਼ਿਆਸੁੱਦੀਨ ਤੁਗ਼ਲਕ","ਬਹਿਲੋਲ ਲੋਧੀ"],"explanation":"ਤੁਗ਼ਲਕ ਵੰਸ਼ ਦੀ ਨੀਂਹ ਰੱਖਣ ਤੋਂ ਪਹਿਲਾਂ ਉਸ ਨੇ ਮੰਗੋਲਾਂ ਤੋਂ ਸਰਹੱਦ ਦੀ ਰੱਖਿਆ ਕੀਤੀ ਸੀ।"}),
  // https://tnou.ac.in/NAAC/SSR/C1/1.1.5/MHYS-21.pdf#page=53
  G("PGK-001-GAP-801","sultanateFrontier","Hard",1,
    {"stem":"Which pair of towns served as frontier outposts against Mongol incursions under Alauddin Khalji?","options":["Sirhind and Panipat","Samana and Dipalpur","Thanesar and Karnal","Bathinda and Hansi"],"explanation":"Samana and Dipalpur helped guard the routes through Punjab towards Delhi."},
    {"stem":"अलाउद्दीन खिलजी के समय किन दो नगरों में मंगोल हमले रोकने के लिए चौकियाँ थीं?","options":["सरहिंद और पानीपत","समाना और दीपालपुर","थानेसर और करनाल","बठिंडा और हांसी"],"explanation":"समाना और दीपालपुर की चौकियाँ पंजाब से दिल्ली जाने वाले रास्तों की रक्षा करती थीं।"},
    {"stem":"ਅਲਾਉੱਦੀਨ ਖ਼ਿਲਜੀ ਵੇਲੇ ਕਿਹੜੇ ਦੋ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਮੰਗੋਲ ਹਮਲੇ ਰੋਕਣ ਲਈ ਚੌਕੀਆਂ ਸਨ?","options":["ਸਰਹਿੰਦ ਤੇ ਪਾਣੀਪਤ","ਸਮਾਣਾ ਤੇ ਦੀਪਾਲਪੁਰ","ਥਾਨੇਸਰ ਤੇ ਕਰਨਾਲ","ਬਠਿੰਡਾ ਤੇ ਹਾਂਸੀ"],"explanation":"ਸਮਾਣਾ ਤੇ ਦੀਪਾਲਪੁਰ ਦੀਆਂ ਚੌਕੀਆਂ ਪੰਜਾਬ ਤੋਂ ਦਿੱਲੀ ਜਾਣ ਵਾਲੇ ਰਾਹਾਂ ਦੀ ਰੱਖਿਆ ਕਰਦੀਆਂ ਸਨ।"}),
  // https://digital.nios.ac.in/content/315en/315_History_Eng_Lesson9.pdf#page=14
  G("PGK-001-GAP-802","sultanateFrontier","Medium",2,
    {"stem":"Whom did Timur appoint to govern Multan after his invasion of 1398?","options":["Ghiyasuddin Tughlaq","Firuz Shah Tughlaq","Khizr Khan","Bahlul Lodi"],"explanation":"Khizr Khan later captured Delhi and founded the Sayyid dynasty."},
    {"stem":"1398 के आक्रमण के बाद तैमूर ने मुल्तान का शासन किसे सौंपा?","options":["ग़यासुद्दीन तुगलक","फ़िरोज़ शाह तुगलक","ख़िज़्र खाँ","बहलोल लोदी"],"explanation":"ख़िज़्र खाँ ने बाद में दिल्ली जीतकर सैयद वंश की स्थापना की।"},
    {"stem":"1398 ਦੇ ਹਮਲੇ ਮਗਰੋਂ ਤੈਮੂਰ ਨੇ ਮੁਲਤਾਨ ਦਾ ਰਾਜ ਕਿਸ ਨੂੰ ਸੌਂਪਿਆ?","options":["ਗ਼ਿਆਸੁੱਦੀਨ ਤੁਗ਼ਲਕ","ਫ਼ਿਰੋਜ਼ ਸ਼ਾਹ ਤੁਗ਼ਲਕ","ਖ਼ਿਜ਼ਰ ਖ਼ਾਨ","ਬਹਿਲੋਲ ਲੋਧੀ"],"explanation":"ਖ਼ਿਜ਼ਰ ਖ਼ਾਨ ਨੇ ਬਾਅਦ ਵਿੱਚ ਦਿੱਲੀ ਜਿੱਤ ਕੇ ਸੱਯਦ ਵੰਸ਼ ਦੀ ਨੀਂਹ ਰੱਖੀ।"}),
  // https://www.hpuniv.ac.in/hpuniv/upload/uploadfiles/files/M_A_%20History%20%20Sem_II%2C%20C-%20222.pdf#page=163
  G("PGK-001-GAP-803","sultanateFrontier","Medium",3,
    {"stem":"Which Punjab town did Bahlul Lodi govern before becoming Sultan of Delhi?","options":["Multan","Samana","Bathinda","Sirhind"],"explanation":"His appointment at Sirhind gave him a base for extending his power in Punjab."},
    {"stem":"दिल्ली का सुल्तान बनने से पहले बहलोल लोदी पंजाब के किस नगर का सूबेदार था?","options":["मुल्तान","समाना","बठिंडा","सरहिंद"],"explanation":"सरहिंद की सूबेदारी मिलने से उसे पंजाब में अपना प्रभाव बढ़ाने का आधार मिला।"},
    {"stem":"ਦਿੱਲੀ ਦਾ ਸੁਲਤਾਨ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਬਹਿਲੋਲ ਲੋਧੀ ਪੰਜਾਬ ਦੇ ਕਿਹੜੇ ਸ਼ਹਿਰ ਦਾ ਸੂਬੇਦਾਰ ਸੀ?","options":["ਮੁਲਤਾਨ","ਸਮਾਣਾ","ਬਠਿੰਡਾ","ਸਰਹਿੰਦ"],"explanation":"ਸਰਹਿੰਦ ਦੀ ਸੂਬੇਦਾਰੀ ਮਿਲਣ ਨਾਲ ਉਸ ਨੂੰ ਪੰਜਾਬ ਵਿੱਚ ਆਪਣਾ ਅਸਰ ਵਧਾਉਣ ਦਾ ਮੌਕਾ ਮਿਲਿਆ।"}),
  // https://malerkotla.dcourts.gov.in/about-department/history/
  G("PGK-001-GAP-804","sultanateFrontier","Medium",0,
    {"stem":"Which Punjab town traces its early settlement to land granted to Sheikh Sadruddin by Bahlul Lodi?","options":["Malerkotla","Faridkot","Nabha","Kapurthala"],"explanation":"The local history of Malerkotla traces the settlement of Maler to this fifteenth-century grant."},
    {"stem":"पंजाब के किस नगर की शुरुआती बसावट बहलोल लोदी से शेख़ सदरुद्दीन को मिली ज़मीन पर हुई?","options":["मलेरकोटला","फरीदकोट","नाभा","कपूरथला"],"explanation":"मलेरकोटला के स्थानीय इतिहास के अनुसार पंद्रहवीं सदी में मिली इस ज़मीन पर मलेर बसा।"},
    {"stem":"ਪੰਜਾਬ ਦੇ ਕਿਸ ਸ਼ਹਿਰ ਦੀ ਮੁੱਢਲੀ ਵਸੋਂ ਬਹਿਲੋਲ ਲੋਧੀ ਵੱਲੋਂ ਸ਼ੇਖ਼ ਸਦਰੁੱਦੀਨ ਨੂੰ ਦਿੱਤੀ ਜ਼ਮੀਨ ਉੱਤੇ ਹੋਈ?","options":["ਮਾਲੇਰਕੋਟਲਾ","ਫ਼ਰੀਦਕੋਟ","ਨਾਭਾ","ਕਪੂਰਥਲਾ"],"explanation":"ਮਾਲੇਰਕੋਟਲੇ ਦੇ ਸਥਾਨਕ ਇਤਿਹਾਸ ਅਨੁਸਾਰ ਪੰਦਰ੍ਹਵੀਂ ਸਦੀ ਵਿੱਚ ਮਿਲੀ ਇਸ ਜ਼ਮੀਨ ਉੱਤੇ ਮਾਲੇਰ ਵਸਿਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/77557/1/Unit-1.pdf#page=4
  G("PGK-001-GAP-805","sufiCentres","Medium",3,
    {"stem":"Where did Ali al-Hujwiri write Kashf al-Mahjub?","options":["Dipalpur","Multan","Bhera","Lahore"],"explanation":"He wrote this early Persian account of Sufi teachings and lives in Lahore."},
    {"stem":"अली अल-हुजवीरी ने कश्फ़ उल महजूब कहाँ लिखी?","options":["दीपालपुर","मुल्तान","भेरा","लाहौर"],"explanation":"लाहौर में लिखे इस फ़ारसी ग्रंथ में सूफ़ी संतों की शिक्षाओं और जीवन का वर्णन है।"},
    {"stem":"ਅਲੀ ਅਲ-ਹੁਜਵੀਰੀ ਨੇ ਕਸ਼ਫ਼ ਉਲ ਮਹਿਜੂਬ ਕਿੱਥੇ ਲਿਖੀ?","options":["ਦੀਪਾਲਪੁਰ","ਮੁਲਤਾਨ","ਭੇਰਾ","ਲਾਹੌਰ"],"explanation":"ਲਾਹੌਰ ਵਿੱਚ ਲਿਖੇ ਇਸ ਫ਼ਾਰਸੀ ਗ੍ਰੰਥ ਵਿੱਚ ਸੂਫ਼ੀ ਸੰਤਾਂ ਦੀਆਂ ਸਿੱਖਿਆਵਾਂ ਤੇ ਜੀਵਨ ਦਾ ਵੇਰਵਾ ਹੈ।"}),
  // https://auqaf.punjab.gov.pk/shrine-baba-farid
  G("PGK-001-GAP-806","sufiCentres","Easy",3,
    {"stem":"Which present-day town was known as Ajodhan when Baba Farid settled there?","options":["Uch","Multan","Kasur","Pakpattan"],"explanation":"Baba Farid’s shrine stands at Pakpattan in Pakistani Punjab."},
    {"stem":"बाबा फ़रीद जिस अजोधन में बसे थे, उसे अब क्या कहते हैं?","options":["उच","मुल्तान","कसूर","पाकपत्तन"],"explanation":"बाबा फ़रीद की दरगाह पाकिस्तानी पंजाब के पाकपत्तन में है।"},
    {"stem":"ਬਾਬਾ ਫ਼ਰੀਦ ਜਿਸ ਅਜੋਧਨ ਵਿੱਚ ਵਸੇ ਸਨ, ਉਸ ਨੂੰ ਹੁਣ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਉੱਚ","ਮੁਲਤਾਨ","ਕਸੂਰ","ਪਾਕਪਟਨ"],"explanation":"ਬਾਬਾ ਫ਼ਰੀਦ ਦੀ ਦਰਗਾਹ ਪਾਕਿਸਤਾਨੀ ਪੰਜਾਬ ਦੇ ਪਾਕਪਟਨ ਵਿੱਚ ਹੈ।"}),
  // https://auqaf.punjab.gov.pk/shrine-baba-farid
  G("PGK-001-GAP-807","sufiCentres","Medium",0,
    {"stem":"Which Delhi Sufi saint was a disciple of Baba Farid of Pakpattan?","options":["Nizamuddin Auliya","Moinuddin Chishti","Mian Mir","Qutbuddin Bakhtiar Kaki"],"explanation":"Nizamuddin received spiritual training from Baba Farid and carried the tradition to Delhi."},
    {"stem":"दिल्ली के कौन से सूफ़ी संत पाकपत्तन के बाबा फ़रीद के शिष्य थे?","options":["निज़ामुद्दीन औलिया","मुईनुद्दीन चिश्ती","मियाँ मीर","कुतुबुद्दीन बख़्तियार काकी"],"explanation":"निज़ामुद्दीन ने बाबा फ़रीद से शिक्षा ली और दिल्ली में इस परंपरा को आगे बढ़ाया।"},
    {"stem":"ਦਿੱਲੀ ਦੇ ਕਿਹੜੇ ਸੂਫ਼ੀ ਸੰਤ ਪਾਕਪਟਨ ਦੇ ਬਾਬਾ ਫ਼ਰੀਦ ਦੇ ਮੁਰੀਦ ਸਨ?","options":["ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ","ਮੁਈਨੁੱਦੀਨ ਚਿਸ਼ਤੀ","ਮੀਆਂ ਮੀਰ","ਕੁਤਬੁੱਦੀਨ ਬਖ਼ਤਿਆਰ ਕਾਕੀ"],"explanation":"ਨਿਜ਼ਾਮੁੱਦੀਨ ਨੇ ਬਾਬਾ ਫ਼ਰੀਦ ਤੋਂ ਸਿੱਖਿਆ ਲਈ ਤੇ ਦਿੱਲੀ ਵਿੱਚ ਇਹ ਰਵਾਇਤ ਅੱਗੇ ਤੋਰੀ।"}),
  // https://whc.unesco.org/en/tentativelists/1884
  G("PGK-001-GAP-808","sufiCentres","Medium",1,
    {"stem":"In which city is the octagonal tomb of Shah Rukn-e-Alam?","options":["Bhera","Multan","Lahore","Dipalpur"],"explanation":"The red-brick tomb stands in the fort area of Multan."},
    {"stem":"शाह रुक्न-ए-आलम का अष्टकोणीय मकबरा किस शहर में है?","options":["भेरा","मुल्तान","लाहौर","दीपालपुर"],"explanation":"लाल ईंटों का यह मकबरा मुल्तान के किले के क्षेत्र में है।"},
    {"stem":"ਸ਼ਾਹ ਰੁਕਨ-ਏ-ਆਲਮ ਦਾ ਅੱਠਕੋਣਾ ਮਕਬਰਾ ਕਿਸ ਸ਼ਹਿਰ ਵਿੱਚ ਹੈ?","options":["ਭੇਰਾ","ਮੁਲਤਾਨ","ਲਾਹੌਰ","ਦੀਪਾਲਪੁਰ"],"explanation":"ਲਾਲ ਇੱਟਾਂ ਦਾ ਇਹ ਮਕਬਰਾ ਮੁਲਤਾਨ ਦੇ ਕਿਲ੍ਹੇ ਵਾਲੇ ਇਲਾਕੇ ਵਿੱਚ ਹੈ।"}),
  // https://whc.unesco.org/en/tentativelists/1884
  G("PGK-001-GAP-809","sufiCentres","Hard",2,
    {"stem":"Which Delhi Sultan commissioned the building that became the tomb of Shah Rukn-e-Alam?","options":["Khizr Khan","Firuz Shah Tughlaq","Ghiyasuddin Tughlaq","Bahlul Lodi"],"explanation":"The monument was built at Multan between 1320 and 1324 under Ghiyasuddin Tughlaq."},
    {"stem":"शाह रुक्न-ए-आलम का मकबरा बनी इमारत दिल्ली के किस सुल्तान ने बनवाई?","options":["ख़िज़्र खाँ","फ़िरोज़ शाह तुगलक","ग़यासुद्दीन तुगलक","बहलोल लोदी"],"explanation":"मुल्तान में यह इमारत ग़यासुद्दीन तुगलक ने 1320 से 1324 के बीच बनवाई।"},
    {"stem":"ਦਿੱਲੀ ਦੇ ਕਿਸ ਸੁਲਤਾਨ ਨੇ ਉਹ ਇਮਾਰਤ ਬਣਵਾਈ ਜੋ ਸ਼ਾਹ ਰੁਕਨ-ਏ-ਆਲਮ ਦਾ ਮਕਬਰਾ ਬਣੀ?","options":["ਖ਼ਿਜ਼ਰ ਖ਼ਾਨ","ਫ਼ਿਰੋਜ਼ ਸ਼ਾਹ ਤੁਗ਼ਲਕ","ਗ਼ਿਆਸੁੱਦੀਨ ਤੁਗ਼ਲਕ","ਬਹਿਲੋਲ ਲੋਧੀ"],"explanation":"ਮੁਲਤਾਨ ਵਿੱਚ ਇਹ ਇਮਾਰਤ ਗ਼ਿਆਸੁੱਦੀਨ ਤੁਗ਼ਲਕ ਨੇ 1320 ਤੋਂ 1324 ਵਿਚਾਲੇ ਬਣਵਾਈ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/20262/1/Unit-29.pdf#page=9
  G("PGK-001-GAP-810","sufiCentres","Medium",0,
    {"stem":"To which Sufi order did Mian Mir of Lahore belong?","options":["Qadiri","Suhrawardi","Naqshbandi","Chishti"],"explanation":"The Qadiri saint impressed Dara Shikoh when the prince visited Lahore with Shah Jahan."},
    {"stem":"लाहौर के मियाँ मीर किस सूफ़ी सिलसिले से थे?","options":["क़ादिरी","सुहरावर्दी","नक्शबंदी","चिश्ती"],"explanation":"शाहजहाँ के साथ लाहौर आए दारा शिकोह पर इस क़ादिरी संत का गहरा प्रभाव पड़ा।"},
    {"stem":"ਲਾਹੌਰ ਦੇ ਮੀਆਂ ਮੀਰ ਕਿਸ ਸੂਫ਼ੀ ਸਿਲਸਿਲੇ ਨਾਲ ਸਬੰਧ ਰੱਖਦੇ ਸਨ?","options":["ਕਾਦਰੀ","ਸੁਹਰਾਵਰਦੀ","ਨਕਸ਼ਬੰਦੀ","ਚਿਸ਼ਤੀ"],"explanation":"ਸ਼ਾਹ ਜਹਾਂ ਨਾਲ ਲਾਹੌਰ ਆਏ ਦਾਰਾ ਸ਼ਿਕੋਹ ਉੱਤੇ ਇਸ ਕਾਦਰੀ ਸੰਤ ਦਾ ਡੂੰਘਾ ਅਸਰ ਪਿਆ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/77562/3/THEME-II.pdf#page=6
  G("PGK-001-GAP-811","mughalTransition","Medium",3,
    {"stem":"Which Punjab town did Babur raid after crossing the Indus in his campaign of 1519?","options":["Lahore","Multan","Dipalpur","Bhera"],"explanation":"Bhera, also written Bhira, was governed by Ali Khan, a son of Daulat Khan Lodi."},
    {"stem":"1519 के अभियान में सिंधु पार करने के बाद बाबर ने पंजाब के किस कस्बे पर धावा बोला?","options":["लाहौर","मुल्तान","दीपालपुर","भेरा"],"explanation":"भेरा का शासन दौलत खाँ लोदी के पुत्र अली खाँ के पास था।"},
    {"stem":"1519 ਦੀ ਮੁਹਿੰਮ ਵਿੱਚ ਸਿੰਧ ਦਰਿਆ ਪਾਰ ਕਰਨ ਮਗਰੋਂ ਬਾਬਰ ਨੇ ਪੰਜਾਬ ਦੇ ਕਿਹੜੇ ਕਸਬੇ ਉੱਤੇ ਧਾਵਾ ਬੋਲਿਆ?","options":["ਲਾਹੌਰ","ਮੁਲਤਾਨ","ਦੀਪਾਲਪੁਰ","ਭੇਰਾ"],"explanation":"ਭੇਰੇ ਦਾ ਰਾਜ ਦੌਲਤ ਖ਼ਾਨ ਲੋਧੀ ਦੇ ਪੁੱਤਰ ਅਲੀ ਖ਼ਾਨ ਕੋਲ ਸੀ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/77562/3/THEME-II.pdf#page=6
  G("PGK-001-GAP-812","mughalTransition","Medium",3,
    {"stem":"Which town did Babur occupy after taking Lahore in 1524?","options":["Lahore","Multan","Bhera","Dipalpur"],"explanation":"At Dipalpur, Daulat Khan Lodi came to meet Babur."},
    {"stem":"1524 में लाहौर लेने के बाद बाबर ने किस नगर पर अधिकार किया?","options":["लाहौर","मुल्तान","भेरा","दीपालपुर"],"explanation":"दीपालपुर में दौलत खाँ लोदी बाबर से मिलने आया था।"},
    {"stem":"1524 ਵਿੱਚ ਲਾਹੌਰ ਜਿੱਤਣ ਮਗਰੋਂ ਬਾਬਰ ਨੇ ਕਿਸ ਸ਼ਹਿਰ ਉੱਤੇ ਕਬਜ਼ਾ ਕੀਤਾ?","options":["ਲਾਹੌਰ","ਮੁਲਤਾਨ","ਭੇਰਾ","ਦੀਪਾਲਪੁਰ"],"explanation":"ਦੀਪਾਲਪੁਰ ਵਿੱਚ ਦੌਲਤ ਖ਼ਾਨ ਲੋਧੀ ਬਾਬਰ ਨੂੰ ਮਿਲਣ ਆਇਆ ਸੀ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/77562/3/THEME-II.pdf#page=6
  G("PGK-001-GAP-813","mughalTransition","Hard",0,
    {"stem":"Which two territories did Babur offer Daulat Khan Lodi after occupying Dipalpur?","options":["Jalandhar and Sultanpur","Lahore and Multan","Bhera and Khushab","Sirhind and Samana"],"explanation":"Daulat Khan received Jalandhar and Sultanpur but lost control of Lahore."},
    {"stem":"दीपालपुर पर कब्ज़े के बाद बाबर ने दौलत खाँ लोदी को कौन से दो क्षेत्र दिए?","options":["जालंधर और सुल्तानपुर","लाहौर और मुल्तान","भेरा और खुशाब","सरहिंद और समाना"],"explanation":"दौलत खाँ को जालंधर और सुल्तानपुर मिले, पर लाहौर उसके हाथ से निकल गया।"},
    {"stem":"ਦੀਪਾਲਪੁਰ ਉੱਤੇ ਕਬਜ਼ੇ ਮਗਰੋਂ ਬਾਬਰ ਨੇ ਦੌਲਤ ਖ਼ਾਨ ਲੋਧੀ ਨੂੰ ਕਿਹੜੇ ਦੋ ਇਲਾਕੇ ਦਿੱਤੇ?","options":["ਜਲੰਧਰ ਤੇ ਸੁਲਤਾਨਪੁਰ","ਲਾਹੌਰ ਤੇ ਮੁਲਤਾਨ","ਭੇਰਾ ਤੇ ਖ਼ੁਸ਼ਾਬ","ਸਰਹਿੰਦ ਤੇ ਸਮਾਣਾ"],"explanation":"ਦੌਲਤ ਖ਼ਾਨ ਨੂੰ ਜਲੰਧਰ ਤੇ ਸੁਲਤਾਨਪੁਰ ਮਿਲੇ ਪਰ ਲਾਹੌਰ ਉਸ ਦੇ ਹੱਥੋਂ ਨਿਕਲ ਗਿਆ।"}),
  // https://whc.unesco.org/en/list/586/
  G("PGK-001-GAP-814","mughalTransition","Easy",1,
    {"stem":"Who built Rohtas Fort near Jhelum after driving Humayun from power?","options":["Babur","Sher Shah Suri","Akbar","Islam Shah Suri"],"explanation":"Sher Shah built this garrison fort to strengthen his position in the north-west."},
    {"stem":"हुमायूँ को सत्ता से हटाने के बाद झेलम के पास रोहतास किला किसने बनवाया?","options":["बाबर","शेरशाह सूरी","अकबर","इस्लाम शाह सूरी"],"explanation":"शेरशाह ने पश्चिमोत्तर में अपनी स्थिति मजबूत करने के लिए यह सैनिक किला बनवाया।"},
    {"stem":"ਹੁਮਾਯੂੰ ਨੂੰ ਸੱਤਾ ਤੋਂ ਹਟਾਉਣ ਮਗਰੋਂ ਜੇਹਲਮ ਨੇੜੇ ਰੋਹਤਾਸ ਕਿਲ੍ਹਾ ਕਿਸ ਨੇ ਬਣਵਾਇਆ?","options":["ਬਾਬਰ","ਸ਼ੇਰ ਸ਼ਾਹ ਸੂਰੀ","ਅਕਬਰ","ਇਸਲਾਮ ਸ਼ਾਹ ਸੂਰੀ"],"explanation":"ਸ਼ੇਰ ਸ਼ਾਹ ਨੇ ਉੱਤਰ-ਪੱਛਮ ਵਿੱਚ ਆਪਣੀ ਸਥਿਤੀ ਮਜ਼ਬੂਤ ਕਰਨ ਲਈ ਇਹ ਫ਼ੌਜੀ ਕਿਲ੍ਹਾ ਬਣਵਾਇਆ।"}),
  // https://cdnbbsr.s3waas.gov.in/s3d79c6256b9bdac53a55801a066b70da3/uploads/2020/10/2020101460-1.pdf#page=1
  G("PGK-001-GAP-815","mughalTransition","Medium",2,
    {"stem":"Which fort marked the north-western end of Sher Shah’s road from Bengal through Punjab?","options":["Attock Fort","Qila Mubarak at Bathinda","Rohtas near Jhelum","Lahore Fort"],"explanation":"The route ran through Punjab towards Rohtas, north of Jhelum. Mughal rulers later improved it."},
    {"stem":"बंगाल से पंजाब होकर जाने वाली शेरशाह की सड़क का पश्चिमोत्तरी सिरा किस किले तक था?","options":["अटक का किला","बठिंडा का किला मुबारक","झेलम के पास रोहतास","लाहौर का किला"],"explanation":"यह सड़क पंजाब से होकर झेलम के उत्तर में रोहतास तक जाती थी। बाद में मुगलों ने इसे सुधारा।"},
    {"stem":"ਬੰਗਾਲ ਤੋਂ ਪੰਜਾਬ ਰਾਹੀਂ ਜਾਂਦੀ ਸ਼ੇਰ ਸ਼ਾਹ ਦੀ ਸੜਕ ਦਾ ਉੱਤਰ-ਪੱਛਮੀ ਸਿਰਾ ਕਿਸ ਕਿਲ੍ਹੇ ਤੱਕ ਸੀ?","options":["ਅਟਕ ਦਾ ਕਿਲ੍ਹਾ","ਬਠਿੰਡੇ ਦਾ ਕਿਲ੍ਹਾ ਮੁਬਾਰਕ","ਜੇਹਲਮ ਨੇੜੇ ਰੋਹਤਾਸ","ਲਾਹੌਰ ਦਾ ਕਿਲ੍ਹਾ"],"explanation":"ਇਹ ਸੜਕ ਪੰਜਾਬ ਰਾਹੀਂ ਜੇਹਲਮ ਦੇ ਉੱਤਰ ਵੱਲ ਰੋਹਤਾਸ ਤੱਕ ਜਾਂਦੀ ਸੀ। ਬਾਅਦ ਵਿੱਚ ਮੁਗ਼ਲਾਂ ਨੇ ਇਸ ਨੂੰ ਸੁਧਾਰਿਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/62933/1/Block-2.pdf#page=12
  G("PGK-001-GAP-816","mughalTransition","Medium",2,
    {"stem":"Which battle in Punjab opened the way for Humayun’s return to Delhi in 1555?","options":["Samana","Bathinda","Sirhind","Multan"],"explanation":"The Mughal victory at Sirhind forced Sikandar Sur to retreat towards the Shivaliks."},
    {"stem":"1555 में पंजाब की किस लड़ाई ने हुमायूँ की दिल्ली वापसी का रास्ता खोला?","options":["समाना","बठिंडा","सरहिंद","मुल्तान"],"explanation":"सरहिंद में मुगलों की जीत के बाद सिकंदर सूर शिवालिक की ओर पीछे हटा।"},
    {"stem":"1555 ਵਿੱਚ ਪੰਜਾਬ ਦੀ ਕਿਹੜੀ ਲੜਾਈ ਨੇ ਹੁਮਾਯੂੰ ਦੀ ਦਿੱਲੀ ਵਾਪਸੀ ਦਾ ਰਾਹ ਖੋਲ੍ਹਿਆ?","options":["ਸਮਾਣਾ","ਬਠਿੰਡਾ","ਸਰਹਿੰਦ","ਮੁਲਤਾਨ"],"explanation":"ਸਰਹਿੰਦ ਵਿੱਚ ਮੁਗ਼ਲਾਂ ਦੀ ਜਿੱਤ ਮਗਰੋਂ ਸਿਕੰਦਰ ਸੂਰ ਸ਼ਿਵਾਲਿਕ ਵੱਲ ਪਿੱਛੇ ਹਟਿਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/62933/1/Block-2.pdf#page=12
  G("PGK-001-GAP-817","mughalTransition","Medium",0,
    {"stem":"Which Afghan ruler retreated to the Shivalik hills after his defeat at Sirhind in 1555?","options":["Sikandar Shah Sur","Islam Shah Sur","Ibrahim Lodi","Bahlul Lodi"],"explanation":"Sikandar Sur’s defeat cleared the way for the restoration of Mughal rule in Delhi."},
    {"stem":"1555 में सरहिंद की हार के बाद कौन सा अफ़गान शासक शिवालिक की पहाड़ियों की ओर हटा?","options":["सिकंदर शाह सूर","इस्लाम शाह सूर","इब्राहिम लोदी","बहलोल लोदी"],"explanation":"सिकंदर सूर की हार के बाद दिल्ली में मुगल शासन फिर स्थापित हुआ।"},
    {"stem":"1555 ਵਿੱਚ ਸਰਹਿੰਦ ਦੀ ਹਾਰ ਮਗਰੋਂ ਕਿਹੜਾ ਅਫ਼ਗਾਨ ਹਾਕਮ ਸ਼ਿਵਾਲਿਕ ਦੀਆਂ ਪਹਾੜੀਆਂ ਵੱਲ ਪਿੱਛੇ ਹਟਿਆ?","options":["ਸਿਕੰਦਰ ਸ਼ਾਹ ਸੂਰ","ਇਸਲਾਮ ਸ਼ਾਹ ਸੂਰ","ਇਬਰਾਹੀਮ ਲੋਧੀ","ਬਹਿਲੋਲ ਲੋਧੀ"],"explanation":"ਸਿਕੰਦਰ ਸੂਰ ਦੀ ਹਾਰ ਮਗਰੋਂ ਦਿੱਲੀ ਵਿੱਚ ਮੁਗ਼ਲ ਰਾਜ ਮੁੜ ਕਾਇਮ ਹੋਇਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/62933/1/Block-2.pdf#page=12
  G("PGK-001-GAP-818","mughalTransition","Hard",1,
    {"stem":"Which town did the Mughals occupy shortly before their decisive clash with Sikandar Sur at Sirhind?","options":["Thanesar","Machhiwara","Panipat","Karnal"],"explanation":"The Mughal advance passed through Machhiwara before the battle at Sirhind."},
    {"stem":"सरहिंद में सिकंदर सूर से निर्णायक लड़ाई से कुछ समय पहले मुगलों ने कौन सा कस्बा जीता?","options":["थानेसर","माछीवाड़ा","पानीपत","करनाल"],"explanation":"मुगल सेना माछीवाड़ा पर कब्ज़ा करके सरहिंद की ओर बढ़ी।"},
    {"stem":"ਸਰਹਿੰਦ ਵਿੱਚ ਸਿਕੰਦਰ ਸੂਰ ਨਾਲ ਫ਼ੈਸਲਾਕੁਨ ਲੜਾਈ ਤੋਂ ਕੁਝ ਸਮਾਂ ਪਹਿਲਾਂ ਮੁਗ਼ਲਾਂ ਨੇ ਕਿਹੜਾ ਕਸਬਾ ਜਿੱਤਿਆ?","options":["ਥਾਨੇਸਰ","ਮਾਛੀਵਾੜਾ","ਪਾਣੀਪਤ","ਕਰਨਾਲ"],"explanation":"ਮੁਗ਼ਲ ਫ਼ੌਜ ਮਾਛੀਵਾੜੇ ਉੱਤੇ ਕਬਜ਼ਾ ਕਰ ਕੇ ਸਰਹਿੰਦ ਵੱਲ ਵਧੀ।"}),
  // https://gurdaspur.nic.in/history/
  G("PGK-001-GAP-819","mughalTransition","Easy",0,
    {"stem":"Who installed Akbar on the throne at Kalanaur in February 1556?","options":["Bairam Khan","Raja Todar Mal","Abul Fazl","Man Singh"],"explanation":"Bairam Khan oversaw the young emperor’s accession at Kalanaur in present-day Gurdaspur."},
    {"stem":"फ़रवरी 1556 में कलानौर में अकबर को गद्दी पर किसने बैठाया?","options":["बैरम खाँ","राजा टोडर मल","अबुल फ़ज़ल","मान सिंह"],"explanation":"आज के गुरदासपुर ज़िले के कलानौर में बैरम खाँ की देखरेख में अकबर की ताजपोशी हुई।"},
    {"stem":"ਫ਼ਰਵਰੀ 1556 ਵਿੱਚ ਕਲਾਨੌਰ ਵਿਖੇ ਅਕਬਰ ਨੂੰ ਗੱਦੀ ਉੱਤੇ ਕਿਸ ਨੇ ਬਿਠਾਇਆ?","options":["ਬੈਰਮ ਖ਼ਾਨ","ਰਾਜਾ ਟੋਡਰ ਮੱਲ","ਅਬੁਲ ਫ਼ਜ਼ਲ","ਮਾਨ ਸਿੰਘ"],"explanation":"ਅੱਜ ਦੇ ਗੁਰਦਾਸਪੁਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਲਾਨੌਰ ਵਿੱਚ ਬੈਰਮ ਖ਼ਾਨ ਦੀ ਦੇਖ-ਰੇਖ ਹੇਠ ਅਕਬਰ ਦੀ ਤਾਜਪੋਸ਼ੀ ਹੋਈ।"}),
  // https://ignca.gov.in/Asi_data/79001.pdf#page=54
  G("PGK-001-GAP-820","imperialRoutes","Medium",2,
    {"stem":"Under Akbar, which unit lay between a suba such as Lahore and a mahal in the administrative hierarchy?","options":["Jagir","Village","Sarkar","Mansab"],"explanation":"A suba was divided into sarkars and each sarkar into mahals."},
    {"stem":"अकबर के शासन में लाहौर जैसे सूबे और महाल के बीच कौन सी प्रशासनिक इकाई थी?","options":["जागीर","गाँव","सरकार","मनसब"],"explanation":"सूबे को सरकारों में और हर सरकार को महालों में बाँटा गया था।"},
    {"stem":"ਅਕਬਰ ਦੇ ਰਾਜ ਵਿੱਚ ਲਾਹੌਰ ਵਰਗੇ ਸੂਬੇ ਤੇ ਮਹਾਲ ਵਿਚਕਾਰ ਕਿਹੜੀ ਪ੍ਰਬੰਧਕੀ ਇਕਾਈ ਸੀ?","options":["ਜਾਗੀਰ","ਪਿੰਡ","ਸਰਕਾਰ","ਮਨਸਬ"],"explanation":"ਸੂਬਾ ਸਰਕਾਰਾਂ ਵਿੱਚ ਤੇ ਹਰ ਸਰਕਾਰ ਮਹਾਲਾਂ ਵਿੱਚ ਵੰਡੀ ਹੋਈ ਸੀ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/82881/3/Theme-3.pdf#page=21
  G("PGK-001-GAP-821","imperialRoutes","Medium",3,
    {"stem":"Which two towns of present-day Indian Punjab were stops on the Mughal trade route from Agra to Lahore?","options":["Bathinda and Abohar","Muktsar and Fazilka","Pathankot and Dinanagar","Sirhind and Samana"],"explanation":"The route passed through Delhi and Panipat before reaching the Punjab trading towns of Sirhind and Samana."},
    {"stem":"आगरा से लाहौर के मुगल व्यापार मार्ग पर आज के भारतीय पंजाब के कौन से दो नगर पड़ते थे?","options":["बठिंडा और अबोहर","मुक्तसर और फ़ाज़िल्का","पठानकोट और दीनानगर","सरहिंद और समाना"],"explanation":"यह रास्ता दिल्ली और पानीपत से होकर पंजाब के सरहिंद और समाना जैसे व्यापार केंद्रों तक पहुँचता था।"},
    {"stem":"ਆਗਰਾ ਤੋਂ ਲਾਹੌਰ ਦੇ ਮੁਗ਼ਲ ਵਪਾਰਕ ਰਾਹ ਉੱਤੇ ਅੱਜ ਦੇ ਭਾਰਤੀ ਪੰਜਾਬ ਦੇ ਕਿਹੜੇ ਦੋ ਸ਼ਹਿਰ ਪੈਂਦੇ ਸਨ?","options":["ਬਠਿੰਡਾ ਤੇ ਅਬੋਹਰ","ਮੁਕਤਸਰ ਤੇ ਫ਼ਾਜ਼ਿਲਕਾ","ਪਠਾਨਕੋਟ ਤੇ ਦੀਨਾਨਗਰ","ਸਰਹਿੰਦ ਤੇ ਸਮਾਣਾ"],"explanation":"ਇਹ ਰਾਹ ਦਿੱਲੀ ਤੇ ਪਾਣੀਪਤ ਤੋਂ ਹੁੰਦਾ ਹੋਇਆ ਪੰਜਾਬ ਦੇ ਸਰਹਿੰਦ ਤੇ ਸਮਾਣਾ ਵਰਗੇ ਵਪਾਰਕ ਕੇਂਦਰਾਂ ਤੱਕ ਪੁੱਜਦਾ ਸੀ।"}),
  // https://www.egyankosh.ac.in/bitstream/123456789/82881/3/Theme-3.pdf#page=21
  G("PGK-001-GAP-822","imperialRoutes","Medium",0,
    {"stem":"Which two passes carried major caravan routes linking Lahore and Multan with markets to the north-west?","options":["Khyber and Bolan","Zoji La and Banihal","Nathu La and Jelep La","Rohtang and Baralacha La"],"explanation":"The routes connected Punjab’s merchants with Kabul and Kandahar and onward markets."},
    {"stem":"लाहौर और मुल्तान से पश्चिमोत्तर के बाज़ारों को जोड़ने वाले प्रमुख कारवाँ मार्ग किन दो दर्रों से गुज़रते थे?","options":["खैबर और बोलन","ज़ोजी ला और बनिहाल","नाथू ला और जेलेप ला","रोहतांग और बारालाचा ला"],"explanation":"इन रास्तों से पंजाब के व्यापारी काबुल, कंधार और आगे के बाज़ारों तक पहुँचते थे।"},
    {"stem":"ਲਾਹੌਰ ਤੇ ਮੁਲਤਾਨ ਨੂੰ ਉੱਤਰ-ਪੱਛਮੀ ਮੰਡੀਆਂ ਨਾਲ ਜੋੜਦੇ ਮੁੱਖ ਕਾਫ਼ਲਾ ਰਾਹ ਕਿਹੜੇ ਦੋ ਦੱਰਿਆਂ ਵਿੱਚੋਂ ਲੰਘਦੇ ਸਨ?","options":["ਖ਼ੈਬਰ ਤੇ ਬੋਲਾਨ","ਜ਼ੋਜੀ ਲਾ ਤੇ ਬਨਿਹਾਲ","ਨਾਥੂ ਲਾ ਤੇ ਜੇਲੇਪ ਲਾ","ਰੋਹਤਾਂਗ ਤੇ ਬਾਰਾਲਾਚਾ ਲਾ"],"explanation":"ਇਨ੍ਹਾਂ ਰਾਹਾਂ ਰਾਹੀਂ ਪੰਜਾਬ ਦੇ ਵਪਾਰੀ ਕਾਬੁਲ, ਕੰਧਾਰ ਤੇ ਅੱਗੇ ਦੀਆਂ ਮੰਡੀਆਂ ਤੱਕ ਪੁੱਜਦੇ ਸਨ।"}),
  // https://cdnbbsr.s3waas.gov.in/s3d79c6256b9bdac53a55801a066b70da3/uploads/2020/10/2020101460-1.pdf#page=1
  G("PGK-001-GAP-823","imperialRoutes","Easy",1,
    {"stem":"What did a kos minar indicate to travellers on the old imperial road through Punjab?","options":["The toll payable at a ferry","Distance along the road","The boundary of a province","The depth of a river"],"explanation":"These towers stood at regular intervals. A kos was a measure of distance."},
    {"stem":"पंजाब से गुज़रने वाली शाही सड़क पर कोस मीनार यात्रियों को क्या बताती थी?","options":["घाट पर लगने वाला कर","रास्ते की दूरी","सूबे की सीमा","नदी की गहराई"],"explanation":"ये मीनारें निश्चित अंतर पर बनी होती थीं। कोस दूरी की इकाई थी।"},
    {"stem":"ਪੰਜਾਬ ਵਿੱਚੋਂ ਲੰਘਦੀ ਸ਼ਾਹੀ ਸੜਕ ਉੱਤੇ ਕੋਹ ਮੀਨਾਰ ਰਾਹੀਆਂ ਨੂੰ ਕੀ ਦੱਸਦੀ ਸੀ?","options":["ਪੱਤਣ ਦਾ ਚੁੰਗੀ ਕਰ","ਰਸਤੇ ਦੀ ਦੂਰੀ","ਸੂਬੇ ਦੀ ਹੱਦ","ਦਰਿਆ ਦੀ ਡੂੰਘਾਈ"],"explanation":"ਇਹ ਮੀਨਾਰਾਂ ਮਿੱਥੀ ਵਿੱਥ ਉੱਤੇ ਬਣੀਆਂ ਸਨ। ਕੋਹ ਦੂਰੀ ਮਾਪਣ ਦੀ ਇਕਾਈ ਸੀ।"}),
  // https://ignca.gov.in/Asi_data/84884.pdf#page=176
  G("PGK-001-GAP-824","imperialRoutes","Easy",2,
    {"stem":"Whose order to build the sarai at Nurmahal is recorded above its western gateway?","options":["Hamida Banu Begum","Mumtaz Mahal","Nur Jahan","Jahanara Begum"],"explanation":"The inscription names Nur Jahan as the patron of the caravanserai."},
    {"stem":"नूरमहल की सराय के पश्चिमी दरवाज़े पर किसके आदेश से सराय बनवाने का उल्लेख है?","options":["हमीदा बानो बेगम","मुमताज़ महल","नूरजहाँ","जहाँआरा बेगम"],"explanation":"दरवाज़े के लेख के अनुसार यह सराय नूरजहाँ के आदेश पर बनी।"},
    {"stem":"ਨੂਰਮਹਿਲ ਦੀ ਸਰਾਂ ਦੇ ਪੱਛਮੀ ਦਰਵਾਜ਼ੇ ਉੱਤੇ ਲਿਖੇ ਲੇਖ ਅਨੁਸਾਰ ਸਰਾਂ ਕਿਸ ਦੇ ਹੁਕਮ ਨਾਲ ਬਣੀ?","options":["ਹਮੀਦਾ ਬਾਨੋ ਬੇਗ਼ਮ","ਮੁਮਤਾਜ਼ ਮਹਿਲ","ਨੂਰ ਜਹਾਂ","ਜਹਾਂਆਰਾ ਬੇਗ਼ਮ"],"explanation":"ਦਰਵਾਜ਼ੇ ਦਾ ਲੇਖ ਦੱਸਦਾ ਹੈ ਕਿ ਸਰਾਂ ਬਣਾਉਣ ਦਾ ਹੁਕਮ ਨੂਰ ਜਹਾਂ ਨੇ ਦਿੱਤਾ ਸੀ।"}),
  // https://ignca.gov.in/Asi_data/84884.pdf#page=176
  G("PGK-001-GAP-825","imperialRoutes","Medium",2,
    {"stem":"In which language is the building inscription above the western gate of Nurmahal Sarai?","options":["Turkish","Arabic","Persian","Sanskrit"],"explanation":"The Persian inscription records the beginning and completion of construction in Jahangir’s reign."},
    {"stem":"नूरमहल सराय के पश्चिमी द्वार पर निर्माण संबंधी लेख किस भाषा में है?","options":["तुर्की","अरबी","फ़ारसी","संस्कृत"],"explanation":"फ़ारसी लेख में जहाँगीर के शासन में निर्माण शुरू होने और पूरा होने का समय दर्ज है।"},
    {"stem":"ਨੂਰਮਹਿਲ ਦੀ ਸਰਾਂ ਦੇ ਪੱਛਮੀ ਦਰਵਾਜ਼ੇ ਉੱਤੇ ਉਸਾਰੀ ਬਾਰੇ ਲੇਖ ਕਿਸ ਭਾਸ਼ਾ ਵਿੱਚ ਹੈ?","options":["ਤੁਰਕੀ","ਅਰਬੀ","ਫ਼ਾਰਸੀ","ਸੰਸਕ੍ਰਿਤ"],"explanation":"ਫ਼ਾਰਸੀ ਲੇਖ ਵਿੱਚ ਜਹਾਂਗੀਰ ਦੇ ਰਾਜ ਵੇਲੇ ਉਸਾਰੀ ਸ਼ੁਰੂ ਹੋਣ ਤੇ ਮੁੱਕਣ ਦਾ ਸਮਾਂ ਦਰਜ ਹੈ।"}),
  // https://ignca.gov.in/Asi_data/84884.pdf#page=154
  G("PGK-001-GAP-826","imperialRoutes","Medium",0,
    {"stem":"Sarai Amanat Khan on the old Lahore road bears the name of the calligrapher of which monument?","options":["Taj Mahal","Humayun’s Tomb","Qutb Minar","Badshahi Mosque"],"explanation":"Amanat Khan executed the inscriptions at the Taj Mahal. The roadside inn in Punjab preserves his name."},
    {"stem":"पुरानी लाहौर सड़क की सराय अमानत खाँ का नाम किस स्मारक के सुलेखक के नाम पर पड़ा?","options":["ताजमहल","हुमायूँ का मकबरा","कुतुब मीनार","बादशाही मस्जिद"],"explanation":"अमानत खाँ ने ताजमहल के लेख लिखे। पंजाब में उनके नाम की सराय है।"},
    {"stem":"ਲਾਹੌਰ ਵਾਲੀ ਪੁਰਾਣੀ ਸੜਕ ਉੱਤੇ ਸਰਾਂ ਅਮਾਨਤ ਖ਼ਾਨ ਦਾ ਨਾਂ ਕਿਸ ਇਮਾਰਤ ਦੇ ਸੁਲੇਖਕਾਰ ਦੇ ਨਾਂ ਉੱਤੇ ਪਿਆ?","options":["ਤਾਜ ਮਹਿਲ","ਹੁਮਾਯੂੰ ਦਾ ਮਕਬਰਾ","ਕੁਤਬ ਮੀਨਾਰ","ਬਾਦਸ਼ਾਹੀ ਮਸਜਿਦ"],"explanation":"ਅਮਾਨਤ ਖ਼ਾਨ ਨੇ ਤਾਜ ਮਹਿਲ ਦੇ ਲੇਖ ਲਿਖੇ। ਪੰਜਾਬ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੇ ਨਾਂ ਦੀ ਸਰਾਂ ਹੈ।"}),
  // https://censusindia.gov.in/nada/index.php/catalog/990/download/2974/DH_2011_0306_PART_A_DCHB_FATEHGARH_SAHIB.pdf#page=105
  G("PGK-001-GAP-827","imperialRoutes","Medium",1,
    {"stem":"Near which town did Jahangir and Shah Jahan stay at Aam Khas Bagh on their journeys to Lahore?","options":["Multan","Sirhind","Samana","Bathinda"],"explanation":"The garden complex lies near the road from Sirhind to Bassi Pathana."},
    {"stem":"लाहौर जाते समय जहाँगीर और शाहजहाँ किस नगर के पास आम खास बाग में ठहरते थे?","options":["मुल्तान","सरहिंद","समाना","बठिंडा"],"explanation":"यह बाग सरहिंद से बस्सी पठानां जाने वाली सड़क के पास है।"},
    {"stem":"ਲਾਹੌਰ ਜਾਂਦਿਆਂ ਜਹਾਂਗੀਰ ਤੇ ਸ਼ਾਹ ਜਹਾਂ ਕਿਸ ਸ਼ਹਿਰ ਨੇੜੇ ਆਮ ਖ਼ਾਸ ਬਾਗ਼ ਵਿੱਚ ਠਹਿਰਦੇ ਸਨ?","options":["ਮੁਲਤਾਨ","ਸਰਹਿੰਦ","ਸਮਾਣਾ","ਬਠਿੰਡਾ"],"explanation":"ਇਹ ਬਾਗ਼ ਸਰਹਿੰਦ ਤੋਂ ਬੱਸੀ ਪਠਾਣਾਂ ਜਾਣ ਵਾਲੀ ਸੜਕ ਨੇੜੇ ਹੈ।"}),
  // https://ignca.gov.in/Asi_data/7493.pdf#page=179
  G("PGK-001-GAP-828","mughalPunjab","Medium",1,
    {"stem":"Which Mughal prince tried to take Lahore after rebelling against Jahangir in 1606?","options":["Khurram","Khusrau","Murad Bakhsh","Dara Shikoh"],"explanation":"Khusrau marched towards Lahore, where forces loyal to Jahangir repelled him."},
    {"stem":"1606 में जहाँगीर के विरुद्ध विद्रोह करके किस मुगल शहज़ादे ने लाहौर लेने की कोशिश की?","options":["खुर्रम","ख़ुसरो","मुराद बख़्श","दारा शिकोह"],"explanation":"ख़ुसरो लाहौर पहुँचा, पर जहाँगीर की वफ़ादार सेना ने उसे पीछे हटा दिया।"},
    {"stem":"1606 ਵਿੱਚ ਜਹਾਂਗੀਰ ਵਿਰੁੱਧ ਬਗ਼ਾਵਤ ਕਰ ਕੇ ਕਿਸ ਮੁਗ਼ਲ ਸ਼ਹਿਜ਼ਾਦੇ ਨੇ ਲਾਹੌਰ ਜਿੱਤਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕੀਤੀ?","options":["ਖ਼ੁਰਰਮ","ਖ਼ੁਸਰੋ","ਮੁਰਾਦ ਬਖ਼ਸ਼","ਦਾਰਾ ਸ਼ਿਕੋਹ"],"explanation":"ਖ਼ੁਸਰੋ ਲਾਹੌਰ ਪੁੱਜਿਆ ਪਰ ਜਹਾਂਗੀਰ ਦੀ ਵਫ਼ਾਦਾਰ ਫ਼ੌਜ ਨੇ ਉਸ ਨੂੰ ਪਿੱਛੇ ਧੱਕ ਦਿੱਤਾ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/20262/1/Unit-29.pdf#page=9
  G("PGK-001-GAP-829","mughalPunjab","Medium",0,
    {"stem":"Which Mughal prince became a disciple of Mulla Shah after meeting Mian Mir in Lahore?","options":["Dara Shikoh","Murad Bakhsh","Khusrau","Khurram"],"explanation":"Dara Shikoh continued his study of the Qadiri tradition under Mian Mir’s successor."},
    {"stem":"लाहौर में मियाँ मीर से मिलने वाला कौन सा मुगल शहज़ादा बाद में मुल्ला शाह का शिष्य बना?","options":["दारा शिकोह","मुराद बख़्श","ख़ुसरो","खुर्रम"],"explanation":"दारा शिकोह ने मियाँ मीर के उत्तराधिकारी से क़ादिरी परंपरा की शिक्षा ली।"},
    {"stem":"ਲਾਹੌਰ ਵਿੱਚ ਮੀਆਂ ਮੀਰ ਨੂੰ ਮਿਲਣ ਵਾਲਾ ਕਿਹੜਾ ਮੁਗ਼ਲ ਸ਼ਹਿਜ਼ਾਦਾ ਬਾਅਦ ਵਿੱਚ ਮੁੱਲਾ ਸ਼ਾਹ ਦਾ ਮੁਰੀਦ ਬਣਿਆ?","options":["ਦਾਰਾ ਸ਼ਿਕੋਹ","ਮੁਰਾਦ ਬਖ਼ਸ਼","ਖ਼ੁਸਰੋ","ਖ਼ੁਰਰਮ"],"explanation":"ਦਾਰਾ ਸ਼ਿਕੋਹ ਨੇ ਮੀਆਂ ਮੀਰ ਦੇ ਉੱਤਰਾਧਿਕਾਰੀ ਤੋਂ ਕਾਦਰੀ ਸਿਲਸਿਲੇ ਦੀ ਸਿੱਖਿਆ ਲਈ।"}),
  // https://whc.unesco.org/en/list/171
  G("PGK-001-GAP-830","mughalPunjab","Medium",0,
    {"stem":"Which emperor added the Sheesh Mahal to Lahore Fort in the early 1630s?","options":["Shah Jahan","Aurangzeb","Akbar","Jahangir"],"explanation":"Shah Jahan’s palace is known for its mirror mosaics and marble screens."},
    {"stem":"1630 के दशक के शुरू में किस सम्राट ने लाहौर किले में शीश महल बनवाया?","options":["शाहजहाँ","औरंगज़ेब","अकबर","जहाँगीर"],"explanation":"शाहजहाँ का यह महल शीशे की सजावट और संगमरमर की जालियों के लिए प्रसिद्ध है।"},
    {"stem":"1630 ਦੇ ਦਹਾਕੇ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਕਿਸ ਬਾਦਸ਼ਾਹ ਨੇ ਲਾਹੌਰ ਕਿਲ੍ਹੇ ਵਿੱਚ ਸ਼ੀਸ਼ ਮਹਿਲ ਬਣਵਾਇਆ?","options":["ਸ਼ਾਹ ਜਹਾਂ","ਔਰੰਗਜ਼ੇਬ","ਅਕਬਰ","ਜਹਾਂਗੀਰ"],"explanation":"ਸ਼ਾਹ ਜਹਾਂ ਦਾ ਇਹ ਮਹਿਲ ਸ਼ੀਸ਼ੇ ਦੀ ਸਜਾਵਟ ਤੇ ਸੰਗਮਰਮਰ ਦੀਆਂ ਜਾਲੀਆਂ ਲਈ ਮਸ਼ਹੂਰ ਹੈ।"}),
  // https://whc.unesco.org/en/list/171
  G("PGK-001-GAP-831","mughalPunjab","Easy",3,
    {"stem":"On how many terraces are the Shalimar Gardens of Lahore laid out?","options":["5","2","4","3"],"explanation":"The three levels descend from south to north, with a narrower middle terrace."},
    {"stem":"लाहौर का शालीमार बाग कितने स्तरों पर बना है?","options":["5","2","4","3"],"explanation":"तीनों स्तर दक्षिण से उत्तर की ओर उतरते हैं। बीच वाला स्तर सँकरा है।"},
    {"stem":"ਲਾਹੌਰ ਦਾ ਸ਼ਾਲੀਮਾਰ ਬਾਗ਼ ਕਿੰਨੇ ਪੱਧਰਾਂ ਉੱਤੇ ਬਣਿਆ ਹੈ?","options":["5","2","4","3"],"explanation":"ਤਿੰਨੇ ਪੱਧਰ ਦੱਖਣ ਤੋਂ ਉੱਤਰ ਵੱਲ ਨੀਵੇਂ ਹੁੰਦੇ ਜਾਂਦੇ ਹਨ। ਵਿਚਕਾਰਲਾ ਹਿੱਸਾ ਤੰਗ ਹੈ।"}),
  // https://auqaf.punjab.gov.pk/wazir-khan
  G("PGK-001-GAP-832","mughalPunjab","Medium",3,
    {"stem":"What is the kashi-kari for which Lahore’s Wazir Khan Mosque is famous?","options":["Stone inlay","Mirror mosaics","Carved marble screens","Glazed tile decoration"],"explanation":"Coloured glazed tiles form intricate designs on the mosque’s walls."},
    {"stem":"लाहौर की वज़ीर खाँ मस्जिद की प्रसिद्ध काशीकारी किस तरह की सजावट है?","options":["पत्थर की जड़ाई","शीशे की पच्चीकारी","संगमरमर की नक्काशीदार जालियाँ","चमकदार टाइलों की सजावट"],"explanation":"मस्जिद की दीवारों पर रंगीन चमकदार टाइलों से बारीक नमूने बने हैं।"},
    {"stem":"ਲਾਹੌਰ ਦੀ ਵਜ਼ੀਰ ਖ਼ਾਨ ਮਸਜਿਦ ਦੀ ਮਸ਼ਹੂਰ ਕਾਸ਼ੀਕਾਰੀ ਕਿਸ ਤਰ੍ਹਾਂ ਦੀ ਸਜਾਵਟ ਹੈ?","options":["ਪੱਥਰ ਦੀ ਜੜਾਈ","ਸ਼ੀਸ਼ੇ ਦੀ ਜੜਾਈ","ਸੰਗਮਰਮਰ ਦੀਆਂ ਉੱਕਰੀਆਂ ਜਾਲੀਆਂ","ਚਮਕਦਾਰ ਟਾਈਲਾਂ ਦੀ ਸਜਾਵਟ"],"explanation":"ਮਸਜਿਦ ਦੀਆਂ ਕੰਧਾਂ ਉੱਤੇ ਰੰਗਦਾਰ ਚਮਕਦਾਰ ਟਾਈਲਾਂ ਨਾਲ ਬਰੀਕ ਨਮੂਨੇ ਬਣੇ ਹਨ।"}),
  // https://walledcitylahore.gop.pk/monuments/
  G("PGK-001-GAP-833","mughalPunjab","Medium",3,
    {"stem":"What public facility was Lahore’s Shahi Hammam built to provide?","options":["Lodging for caravans","Space for court hearings","Grain storage","Baths for visitors"],"explanation":"Sheikh Ilmuddin Ansari built the bathhouse in 1634. It is also called the Wazir Khan Hammam."},
    {"stem":"लाहौर का शाही हम्माम किस सुविधा के लिए बनाया गया था?","options":["कारवाँ के ठहरने की जगह","मुकदमों की सुनवाई","अनाज का भंडारण","स्नान की व्यवस्था"],"explanation":"शेख़ इल्मुद्दीन अंसारी ने 1634 में यह स्नानघर बनवाया। इसे वज़ीर खाँ हम्माम भी कहते हैं।"},
    {"stem":"ਲਾਹੌਰ ਦਾ ਸ਼ਾਹੀ ਹਮਾਮ ਕਿਸ ਸਹੂਲਤ ਲਈ ਬਣਵਾਇਆ ਗਿਆ ਸੀ?","options":["ਕਾਫ਼ਲਿਆਂ ਦੇ ਠਹਿਰਨ ਦੀ ਥਾਂ","ਮੁਕੱਦਮਿਆਂ ਦੀ ਸੁਣਵਾਈ","ਅਨਾਜ ਦੀ ਸੰਭਾਲ","ਨਹਾਉਣ ਦਾ ਪ੍ਰਬੰਧ"],"explanation":"ਸ਼ੇਖ਼ ਇਲਮੁੱਦੀਨ ਅੰਸਾਰੀ ਨੇ 1634 ਵਿੱਚ ਇਹ ਹਮਾਮ ਬਣਵਾਇਆ। ਇਸ ਨੂੰ ਵਜ਼ੀਰ ਖ਼ਾਨ ਹਮਾਮ ਵੀ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://auqaf.punjab.gov.pk/index.php/badshahi-mosque
  G("PGK-001-GAP-834","mughalPunjab","Medium",0,
    {"stem":"Which gate of Lahore Fort faces the Badshahi Mosque across Hazuri Bagh?","options":["Alamgiri Gate","Lohari Gate","Akbari Gate","Delhi Gate"],"explanation":"The mosque stands west of Hazuri Bagh, opposite the fort’s Alamgiri Gate."},
    {"stem":"हज़ूरी बाग के पार बादशाही मस्जिद के सामने लाहौर किले का कौन सा दरवाज़ा है?","options":["आलमगीरी दरवाज़ा","लाहौरी दरवाज़ा","अकबरी दरवाज़ा","दिल्ली दरवाज़ा"],"explanation":"मस्जिद हज़ूरी बाग के पश्चिम में किले के आलमगीरी दरवाज़े के सामने है।"},
    {"stem":"ਹਜ਼ੂਰੀ ਬਾਗ਼ ਦੇ ਪਾਰ ਬਾਦਸ਼ਾਹੀ ਮਸਜਿਦ ਦੇ ਸਾਹਮਣੇ ਲਾਹੌਰ ਕਿਲ੍ਹੇ ਦਾ ਕਿਹੜਾ ਦਰਵਾਜ਼ਾ ਹੈ?","options":["ਆਲਮਗੀਰੀ ਦਰਵਾਜ਼ਾ","ਲਾਹੌਰੀ ਦਰਵਾਜ਼ਾ","ਅਕਬਰੀ ਦਰਵਾਜ਼ਾ","ਦਿੱਲੀ ਦਰਵਾਜ਼ਾ"],"explanation":"ਮਸਜਿਦ ਹਜ਼ੂਰੀ ਬਾਗ਼ ਦੇ ਪੱਛਮ ਵੱਲ ਕਿਲ੍ਹੇ ਦੇ ਆਲਮਗੀਰੀ ਦਰਵਾਜ਼ੇ ਸਾਹਮਣੇ ਹੈ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/20296/1/Unit-5.pdf#page=2
  G("PGK-001-GAP-835","lateMughalPunjab","Easy",2,
    {"stem":"Which Persian ruler invaded Punjab in 1739 on his way to Delhi?","options":["Zaman Shah","Ahmad Shah Abdali","Nadir Shah","Timur Shah"],"explanation":"Nadir Shah’s campaign weakened Mughal control in Punjab before the later Afghan invasions."},
    {"stem":"1739 में दिल्ली की ओर बढ़ते हुए फ़ारस के किस शासक ने पंजाब पर आक्रमण किया?","options":["ज़मान शाह","अहमद शाह अब्दाली","नादिर शाह","तैमूर शाह"],"explanation":"बाद के अफ़गान आक्रमणों से पहले नादिर शाह की चढ़ाई ने पंजाब में मुगल सत्ता कमज़ोर कर दी।"},
    {"stem":"1739 ਵਿੱਚ ਦਿੱਲੀ ਵੱਲ ਵਧਦਿਆਂ ਫ਼ਾਰਸ ਦੇ ਕਿਸ ਹਾਕਮ ਨੇ ਪੰਜਾਬ ਉੱਤੇ ਹਮਲਾ ਕੀਤਾ?","options":["ਜ਼ਮਾਨ ਸ਼ਾਹ","ਅਹਿਮਦ ਸ਼ਾਹ ਅਬਦਾਲੀ","ਨਾਦਰ ਸ਼ਾਹ","ਤੈਮੂਰ ਸ਼ਾਹ"],"explanation":"ਬਾਅਦ ਦੇ ਅਫ਼ਗਾਨ ਹਮਲਿਆਂ ਤੋਂ ਪਹਿਲਾਂ ਨਾਦਰ ਸ਼ਾਹ ਦੀ ਚੜ੍ਹਾਈ ਨੇ ਪੰਜਾਬ ਵਿੱਚ ਮੁਗ਼ਲ ਰਾਜ ਕਮਜ਼ੋਰ ਕਰ ਦਿੱਤਾ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/20296/1/Unit-5.pdf#page=2
  G("PGK-001-GAP-836","lateMughalPunjab","Medium",0,
    {"stem":"After whose death did Yahya Khan and Shah Nawaz Khan compete for the governorship of Punjab?","options":["Zakariya Khan","Abdus Samad Khan","Adina Beg Khan","Mir Mannu"],"explanation":"The rivalry between Zakariya Khan’s sons further weakened the provincial government."},
    {"stem":"किसकी मृत्यु के बाद याहिया खाँ और शाह नवाज़ खाँ में पंजाब की सूबेदारी के लिए संघर्ष हुआ?","options":["ज़करिया खाँ","अब्दुस समद खाँ","अदीना बेग खाँ","मीर मन्नू"],"explanation":"ज़करिया खाँ के बेटों की लड़ाई से सूबे का शासन और कमज़ोर हुआ।"},
    {"stem":"ਕਿਸ ਦੀ ਮੌਤ ਮਗਰੋਂ ਯਾਹੀਆ ਖ਼ਾਨ ਤੇ ਸ਼ਾਹ ਨਵਾਜ਼ ਖ਼ਾਨ ਵਿਚਾਲੇ ਪੰਜਾਬ ਦੀ ਸੂਬੇਦਾਰੀ ਲਈ ਲੜਾਈ ਹੋਈ?","options":["ਜ਼ਕਰੀਆ ਖ਼ਾਨ","ਅਬਦੁਸ ਸਮਦ ਖ਼ਾਨ","ਅਦੀਨਾ ਬੇਗ਼ ਖ਼ਾਨ","ਮੀਰ ਮੰਨੂ"],"explanation":"ਜ਼ਕਰੀਆ ਖ਼ਾਨ ਦੇ ਪੁੱਤਰਾਂ ਦੀ ਲੜਾਈ ਨਾਲ ਸੂਬੇ ਦਾ ਰਾਜ ਪ੍ਰਬੰਧ ਹੋਰ ਕਮਜ਼ੋਰ ਹੋਇਆ।"}),
  // https://ignca.gov.in/Asi_data/38167.pdf#page=136
  G("PGK-001-GAP-837","lateMughalPunjab","Medium",3,
    {"stem":"Which doab did Adina Beg Khan govern when Ahmad Shah Durrani entered Punjab in December 1756?","options":["Bari Doab","Chaj Doab","Rechna Doab","Jalandhar Doab"],"explanation":"Adina Beg withdrew from the Jalandhar Doab into the Shivalik hills as Durrani approached."},
    {"stem":"दिसंबर 1756 में अहमद शाह दुर्रानी के पंजाब आने पर अदीना बेग खाँ किस दोआब का शासक था?","options":["बारी दोआब","चज दोआब","रचना दोआब","जालंधर दोआब"],"explanation":"दुर्रानी के आने पर अदीना बेग जालंधर दोआब से शिवालिक की पहाड़ियों में चला गया।"},
    {"stem":"ਦਸੰਬਰ 1756 ਵਿੱਚ ਅਹਿਮਦ ਸ਼ਾਹ ਦੁਰਾਨੀ ਦੇ ਪੰਜਾਬ ਆਉਣ ਵੇਲੇ ਅਦੀਨਾ ਬੇਗ਼ ਖ਼ਾਨ ਕਿਸ ਦੁਆਬ ਦਾ ਹਾਕਮ ਸੀ?","options":["ਬਾਰੀ ਦੁਆਬ","ਚੱਜ ਦੁਆਬ","ਰਚਨਾ ਦੁਆਬ","ਜਲੰਧਰ ਦੁਆਬ"],"explanation":"ਦੁਰਾਨੀ ਦੇ ਆਉਣ ’ਤੇ ਅਦੀਨਾ ਬੇਗ਼ ਜਲੰਧਰ ਦੁਆਬ ਤੋਂ ਸ਼ਿਵਾਲਿਕ ਦੀਆਂ ਪਹਾੜੀਆਂ ਵੱਲ ਚਲਾ ਗਿਆ।"}),
  // https://ignca.gov.in/Asi_data/38167.pdf#page=136
  G("PGK-001-GAP-838","lateMughalPunjab","Medium",1,
    {"stem":"Which son of Ahmad Shah Durrani governed Punjab from Lahore in the late 1750s?","options":["Zaman Shah","Timur Shah","Mahmud Shah","Shah Shuja"],"explanation":"Timur Shah had his headquarters at Lahore while overseeing Durrani territories in India."},
    {"stem":"1750 के दशक के अंत में अहमद शाह दुर्रानी के किस पुत्र ने लाहौर से पंजाब का शासन सँभाला?","options":["ज़मान शाह","तैमूर शाह","महमूद शाह","शाह शुजा"],"explanation":"भारत में दुर्रानी क्षेत्रों का प्रबंध करते समय तैमूर शाह का मुख्यालय लाहौर था।"},
    {"stem":"1750 ਦੇ ਦਹਾਕੇ ਦੇ ਅਖੀਰ ਵਿੱਚ ਅਹਿਮਦ ਸ਼ਾਹ ਦੁਰਾਨੀ ਦੇ ਕਿਸ ਪੁੱਤਰ ਨੇ ਲਾਹੌਰ ਤੋਂ ਪੰਜਾਬ ਦਾ ਰਾਜ ਸੰਭਾਲਿਆ?","options":["ਜ਼ਮਾਨ ਸ਼ਾਹ","ਤੈਮੂਰ ਸ਼ਾਹ","ਮਹਿਮੂਦ ਸ਼ਾਹ","ਸ਼ਾਹ ਸ਼ੁਜਾ"],"explanation":"ਭਾਰਤ ਵਿੱਚ ਦੁਰਾਨੀ ਇਲਾਕਿਆਂ ਦਾ ਪ੍ਰਬੰਧ ਸੰਭਾਲਣ ਵੇਲੇ ਤੈਮੂਰ ਸ਼ਾਹ ਦਾ ਮੁੱਖ ਦਫ਼ਤਰ ਲਾਹੌਰ ਸੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/20296/1/Unit-5.pdf#page=2
  G("PGK-001-GAP-839","lateMughalPunjab","Medium",0,
    {"stem":"Which sequence correctly orders the challenges to Mughal power in eighteenth-century Punjab?","options":["Nadir Shah → Abdali → Maratha advance","Nadir Shah → Maratha advance → first Abdali invasion","Abdali → Nadir Shah → Maratha advance","Maratha advance → Abdali → Nadir Shah"],"explanation":"The Persian invasion came first. Afghan incursions began before the Marathas advanced into Punjab."},
    {"stem":"अठारहवीं सदी में पंजाब की मुगल सत्ता के सामने आई चुनौतियों का सही क्रम क्या है?","options":["नादिर शाह → अब्दाली → मराठों की चढ़ाई","नादिर शाह → मराठों की चढ़ाई → अब्दाली का पहला हमला","अब्दाली → नादिर शाह → मराठों की चढ़ाई","मराठों की चढ़ाई → अब्दाली → नादिर शाह"],"explanation":"पहले फ़ारसी आक्रमण हुआ। मराठों के पंजाब पहुँचने से पहले अफ़गान हमले शुरू हो चुके थे।"},
    {"stem":"ਅਠਾਰ੍ਹਵੀਂ ਸਦੀ ਵਿੱਚ ਪੰਜਾਬ ਦੀ ਮੁਗ਼ਲ ਸੱਤਾ ਨੂੰ ਆਈਆਂ ਚੁਣੌਤੀਆਂ ਦਾ ਸਹੀ ਕ੍ਰਮ ਕੀ ਹੈ?","options":["ਨਾਦਰ ਸ਼ਾਹ → ਅਬਦਾਲੀ → ਮਰਾਠਿਆਂ ਦੀ ਚੜ੍ਹਾਈ","ਨਾਦਰ ਸ਼ਾਹ → ਮਰਾਠਿਆਂ ਦੀ ਚੜ੍ਹਾਈ → ਅਬਦਾਲੀ ਦਾ ਪਹਿਲਾ ਹਮਲਾ","ਅਬਦਾਲੀ → ਨਾਦਰ ਸ਼ਾਹ → ਮਰਾਠਿਆਂ ਦੀ ਚੜ੍ਹਾਈ","ਮਰਾਠਿਆਂ ਦੀ ਚੜ੍ਹਾਈ → ਅਬਦਾਲੀ → ਨਾਦਰ ਸ਼ਾਹ"],"explanation":"ਪਹਿਲਾਂ ਫ਼ਾਰਸੀ ਹਮਲਾ ਹੋਇਆ। ਮਰਾਠਿਆਂ ਦੇ ਪੰਜਾਬ ਪੁੱਜਣ ਤੋਂ ਪਹਿਲਾਂ ਅਫ਼ਗਾਨ ਹਮਲੇ ਸ਼ੁਰੂ ਹੋ ਚੁੱਕੇ ਸਨ।"}),
  // https://philoid.com/ncert/chapter/lehs202
  G("PGK-001-GAP-840","sufiCentres","Easy",0,
    {"stem":"Which word denotes a chain of Sufi teachers and disciples?","options":["Silsila","Khanqah","Dargah","Ziyarat"],"explanation":"A silsila traced how spiritual teaching passed from one master to the next."},
    {"stem":"सूफ़ी गुरुओं और शिष्यों की परंपरा को क्या कहा जाता था?","options":["सिलसिला","ख़ानक़ाह","दरगाह","ज़ियारत"],"explanation":"सिलसिला बताता था कि एक पीढ़ी से दूसरी तक तालीम कैसे पहुँची।"},
    {"stem":"ਸੂਫ਼ੀ ਪੀਰਾਂ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਮੁਰੀਦਾਂ ਦੀ ਲੜੀ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਸੀ?","options":["ਸਿਲਸਿਲਾ","ਖ਼ਾਨਕਾਹ","ਦਰਗਾਹ","ਜ਼ਿਆਰਤ"],"explanation":"ਸਿਲਸਿਲੇ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਸੀ ਕਿ ਸਿੱਖਿਆ ਇੱਕ ਪੀੜ੍ਹੀ ਤੋਂ ਅਗਲੀ ਤੱਕ ਕਿਵੇਂ ਪਹੁੰਚੀ।"}),
  // https://philoid.com/ncert/chapter/lehs202
  G("PGK-001-GAP-841","sufiCentres","Easy",0,
    {"stem":"Where did disciples live and receive instruction from a Sufi shaikh?","options":["Khanqah","Silsila","Ziyarat","Dargah"],"explanation":"A khanqah was a centre for teaching and hospitality. Travellers could also stay there."},
    {"stem":"सूफ़ी शेख़ के शिष्य कहाँ रहकर उनसे शिक्षा लेते थे?","options":["ख़ानक़ाह","सिलसिला","ज़ियारत","दरगाह"],"explanation":"ख़ानक़ाह में शिक्षा दी जाती थी और मुसाफ़िरों को भी ठहराया जाता था।"},
    {"stem":"ਸੂਫ਼ੀ ਸ਼ੇਖ਼ ਦੇ ਮੁਰੀਦ ਕਿੱਥੇ ਰਹਿ ਕੇ ਉਨ੍ਹਾਂ ਤੋਂ ਸਿੱਖਿਆ ਲੈਂਦੇ ਸਨ?","options":["ਖ਼ਾਨਕਾਹ","ਸਿਲਸਿਲਾ","ਜ਼ਿਆਰਤ","ਦਰਗਾਹ"],"explanation":"ਖ਼ਾਨਕਾਹ ਵਿੱਚ ਮੁਰੀਦ ਸਿੱਖਿਆ ਲੈਂਦੇ ਸਨ ਤੇ ਮੁਸਾਫ਼ਰ ਵੀ ਠਹਿਰ ਸਕਦੇ ਸਨ।"}),
  // https://philoid.com/ncert/chapter/lehs202
  G("PGK-001-GAP-842","sufiCentres","Easy",2,
    {"stem":"Which term did Sufis use for a disciple who accepted a pir’s guidance?","options":["Khalifa","Sajjada Nashin","Murid","Murshid"],"explanation":"The murid accepted guidance from a pir, also called a murshid."},
    {"stem":"पीर से शिक्षा लेने वाले शिष्य को क्या कहा जाता था?","options":["ख़लीफ़ा","सज्जादानशीन","मुरीद","मुर्शिद"],"explanation":"मुरीद अपने पीर से मार्गदर्शन लेता था। पीर को मुर्शिद भी कहते थे।"},
    {"stem":"ਪੀਰ ਤੋਂ ਸਿੱਖਿਆ ਲੈਣ ਵਾਲੇ ਚੇਲੇ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਸੀ?","options":["ਖ਼ਲੀਫ਼ਾ","ਸੱਜਾਦਾਨਸ਼ੀਨ","ਮੁਰੀਦ","ਮੁਰਸ਼ਦ"],"explanation":"ਮੁਰੀਦ ਆਪਣੇ ਪੀਰ ਤੋਂ ਸੇਧ ਲੈਂਦਾ ਸੀ। ਪੀਰ ਨੂੰ ਮੁਰਸ਼ਦ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਸੀ।"}),
  // https://philoid.com/ncert/chapter/lehs202
  G("PGK-001-GAP-843","sufiCentres","Medium",1,
    {"stem":"Which title did a Sufi shaikh give a disciple authorised to represent him?","options":["Sajjada Nashin","Khalifa","Murshid","Murid"],"explanation":"A khalifa could carry the master's teachings to a new centre."},
    {"stem":"सूफ़ी शेख़ अपनी ओर से काम करने का अधिकार पाने वाले शिष्य को क्या उपाधि देते थे?","options":["सज्जादानशीन","ख़लीफ़ा","मुर्शिद","मुरीद"],"explanation":"ख़लीफ़ा अपने गुरु की शिक्षा दूसरे केंद्र तक पहुँचा सकता था।"},
    {"stem":"ਸੂਫ਼ੀ ਸ਼ੇਖ਼ ਆਪਣੇ ਵੱਲੋਂ ਨੁਮਾਇੰਦਗੀ ਕਰਨ ਦਾ ਹੱਕ ਕਿਸ ਖ਼ਿਤਾਬ ਨਾਲ ਦਿੰਦੇ ਸਨ?","options":["ਸੱਜਾਦਾਨਸ਼ੀਨ","ਖ਼ਲੀਫ਼ਾ","ਮੁਰਸ਼ਦ","ਮੁਰੀਦ"],"explanation":"ਖ਼ਲੀਫ਼ਾ ਆਪਣੇ ਪੀਰ ਦੀ ਸਿੱਖਿਆ ਕਿਸੇ ਹੋਰ ਥਾਂ ਵੀ ਫੈਲਾ ਸਕਦਾ ਸੀ।"}),
  // https://philoid.com/ncert/chapter/lehs202
  G("PGK-001-GAP-844","sufiCentres","Medium",3,
    {"stem":"What was the Chishti practice of listening to devotional verse set to music called?","options":["Baiat","Zikr","Ziyarat","Sama"],"explanation":"Sama centred on listening. Qawwals performed verse at these gatherings."},
    {"stem":"चिश्ती परंपरा में सुर में गाए गए भक्ति पद सुनने की प्रथा क्या कहलाती थी?","options":["बैअत","ज़िक्र","ज़ियारत","समा"],"explanation":"समा में क़व्वालों का गाया हुआ कलाम ध्यान से सुना जाता था।"},
    {"stem":"ਚਿਸ਼ਤੀ ਪਰੰਪਰਾ ਵਿੱਚ ਸੁਰਾਂ ਨਾਲ ਗਾਇਆ ਕਲਾਮ ਸੁਣਨ ਦੀ ਰੀਤ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਸਨ?","options":["ਬੈਅਤ","ਜ਼ਿਕਰ","ਜ਼ਿਆਰਤ","ਸਮਾ"],"explanation":"ਸਮਾ ਦੀ ਮਹਿਫ਼ਲ ਵਿੱਚ ਕੱਵਾਲਾਂ ਦਾ ਗਾਇਆ ਕਲਾਮ ਧਿਆਨ ਨਾਲ ਸੁਣਿਆ ਜਾਂਦਾ ਸੀ।"}),
  // https://philoid.com/ncert/chapter/lehs202
  G("PGK-001-GAP-845","sufiCentres","Medium",2,
    {"stem":"Which Sufi practice involves repeating the names of God, silently or aloud?","options":["Baiat","Ziyarat","Zikr","Sama"],"explanation":"Zikr means remembrance. Repetition helps keep the mind on God."},
    {"stem":"ईश्वर के नाम मन में या बोलकर दोहराने की सूफ़ी साधना क्या कहलाती है?","options":["बैअत","ज़ियारत","ज़िक्र","समा"],"explanation":"ज़िक्र का अर्थ है याद करना। नाम दोहराकर मन ईश्वर में लगाया जाता है।"},
    {"stem":"ਰੱਬ ਦੇ ਨਾਂ ਮਨ ਵਿੱਚ ਜਾਂ ਉੱਚੀ ਬੋਲ ਕੇ ਦੁਹਰਾਉਣ ਦੀ ਸੂਫ਼ੀ ਰੀਤ ਕੀ ਅਖਵਾਉਂਦੀ ਹੈ?","options":["ਬੈਅਤ","ਜ਼ਿਆਰਤ","ਜ਼ਿਕਰ","ਸਮਾ"],"explanation":"ਜ਼ਿਕਰ ਦਾ ਅਰਥ ਹੈ ਯਾਦ ਕਰਨਾ। ਨਾਂ ਦੁਹਰਾ ਕੇ ਮਨ ਰੱਬ ਨਾਲ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://philoid.com/ncert/chapter/lehs202
  G("PGK-001-GAP-846","sufiCentres","Easy",0,
    {"stem":"Which term describes a devotee's visit to a Sufi saint's shrine?","options":["Ziyarat","Zikr","Sama","Baiat"],"explanation":"Ziyarat is the visit itself. The shrine is called a dargah."},
    {"stem":"सूफ़ी संत की दरगाह पर दर्शन के लिए जाने को क्या कहते हैं?","options":["ज़ियारत","ज़िक्र","समा","बैअत"],"explanation":"दरगाह उस स्थान को और ज़ियारत वहाँ दर्शन के लिए जाने को कहते हैं।"},
    {"stem":"ਸੂਫ਼ੀ ਸੰਤ ਦੀ ਦਰਗਾਹ ਦੇ ਦਰਸ਼ਨਾਂ ਲਈ ਜਾਣ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?","options":["ਜ਼ਿਆਰਤ","ਜ਼ਿਕਰ","ਸਮਾ","ਬੈਅਤ"],"explanation":"ਦਰਗਾਹ ਥਾਂ ਦਾ ਨਾਂ ਹੈ ਤੇ ਉੱਥੇ ਦਰਸ਼ਨਾਂ ਲਈ ਜਾਣ ਨੂੰ ਜ਼ਿਆਰਤ ਕਹਿੰਦੇ ਹਨ।"}),
  // https://ncert.nic.in/textbook/pdf/lhhs202.pdf#page=26
  G("PGK-001-GAP-847","sufiCentres","Medium",2,
    {"stem":"A disciple records his master's conversations at a khanqah. What type of source does this produce?","options":["Diwan","Tazkira","Malfuzat","Maktubat"],"explanation":"Malfuzat preserve spoken conversations. Maktubat collect letters."},
    {"stem":"कोई शिष्य ख़ानक़ाह में अपने गुरु की बातचीत लिखता है। यह किस प्रकार का स्रोत है?","options":["दीवान","तज़किरा","मलफ़ूज़ात","मकतूबात"],"explanation":"मलफ़ूज़ात में बातचीत और मकतूबात में चिट्ठियाँ संकलित होती हैं।"},
    {"stem":"ਇੱਕ ਮੁਰੀਦ ਖ਼ਾਨਕਾਹ ਵਿੱਚ ਆਪਣੇ ਪੀਰ ਦੀਆਂ ਗੱਲਾਂ ਲਿਖਦਾ ਹੈ। ਅਜਿਹੇ ਸੰਗ੍ਰਹਿ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?","options":["ਦੀਵਾਨ","ਤਜ਼ਕਿਰਾ","ਮਲਫ਼ੂਜ਼ਾਤ","ਮਕਤੂਬਾਤ"],"explanation":"ਮਲਫ਼ੂਜ਼ਾਤ ਵਿੱਚ ਗੱਲਬਾਤ ਤੇ ਮਕਤੂਬਾਤ ਵਿੱਚ ਚਿੱਠੀਆਂ ਇਕੱਠੀਆਂ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।"}),
  // https://ncert.nic.in/textbook/pdf/lhhs202.pdf#page=26
  G("PGK-001-GAP-848","sufiCentres","Hard",0,
    {"stem":"A Persian work gives short lives of several Sufi saints. To which genre does it belong?","options":["Tazkira","Malfuzat","Diwan","Maktubat"],"explanation":"A tazkira brings together biographical accounts, often arranged by spiritual lineage."},
    {"stem":"एक फ़ारसी ग्रंथ में कई सूफ़ी संतों की संक्षिप्त जीवनियाँ हैं। वह किस विधा का है?","options":["तज़किरा","मलफ़ूज़ात","दीवान","मकतूबात"],"explanation":"तज़किरों में अक्सर एक सिलसिले के संतों की जीवनियाँ साथ दी जाती थीं।"},
    {"stem":"ਫ਼ਾਰਸੀ ਦੀ ਇੱਕ ਕਿਤਾਬ ਵਿੱਚ ਕਈ ਸੂਫ਼ੀ ਸੰਤਾਂ ਦੇ ਸੰਖੇਪ ਜੀਵਨ ਬਿਰਤਾਂਤ ਹਨ। ਇਹ ਕਿਹੜੀ ਵੰਨਗੀ ਹੈ?","options":["ਤਜ਼ਕਿਰਾ","ਮਲਫ਼ੂਜ਼ਾਤ","ਦੀਵਾਨ","ਮਕਤੂਬਾਤ"],"explanation":"ਤਜ਼ਕਿਰੇ ਵਿੱਚ ਅਕਸਰ ਇੱਕੋ ਸਿਲਸਿਲੇ ਦੇ ਸੰਤਾਂ ਦੇ ਜੀਵਨ ਬਿਰਤਾਂਤ ਇਕੱਠੇ ਦਿੱਤੇ ਜਾਂਦੇ ਸਨ।"}),
  // https://www.iranicaonline.org/articles/hojviri-abul-hasan-ali/
  G("PGK-001-GAP-849","sufiCentres","Easy",2,
    {"stem":"Which Sufi is popularly known as Data Ganj Bakhsh?","options":["Bahauddin Zakariya","Fariduddin Masud","Ali Hujwiri","Ahmad Sirhindi"],"explanation":"This is the popular title of Ali Hujwiri, whose shrine is in Lahore."},
    {"stem":"किस सूफ़ी को दाता गंज बख़्श के नाम से जाना जाता है?","options":["बहाउद्दीन ज़करिया","फ़रीदुद्दीन मसऊद","अली हुजवेरी","अहमद सरहिंदी"],"explanation":"यह लाहौर में दफ़न अली हुजवेरी का प्रचलित ख़िताब है।"},
    {"stem":"ਕਿਹੜੇ ਸੂਫ਼ੀ ਨੂੰ ਦਾਤਾ ਗੰਜ ਬਖ਼ਸ਼ ਦੇ ਨਾਂ ਨਾਲ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ?","options":["ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ","ਫ਼ਰੀਦੁੱਦੀਨ ਮਸਊਦ","ਅਲੀ ਹੁਜਵੇਰੀ","ਅਹਿਮਦ ਸਰਹਿੰਦੀ"],"explanation":"ਇਹ ਅਲੀ ਹੁਜਵੇਰੀ ਦਾ ਮਸ਼ਹੂਰ ਖ਼ਿਤਾਬ ਹੈ। ਉਨ੍ਹਾਂ ਦੀ ਦਰਗਾਹ ਲਾਹੌਰ ਵਿੱਚ ਹੈ।"}),
  // https://www.iranicaonline.org/articles/kasf_al_mahjub_hojviri/
  G("PGK-001-GAP-850","sufiCentres","Medium",3,
    {"stem":"Which treatise on Sufism did Ali Hujwiri write?","options":["Safinat al-Auliya","Fawaid al-Fuad","Sakinat al-Auliya","Kashf al-Mahjub"],"explanation":"Kashf al-Mahjub explains Sufi teachings and describes earlier masters."},
    {"stem":"अली हुजवेरी ने सूफ़ी मत पर कौन-सा ग्रंथ लिखा?","options":["सफ़ीनत-उल-औलिया","फ़वाइद-उल-फ़ुआद","सकीनत-उल-औलिया","कश्फ़-उल-महजूब"],"explanation":"कश्फ़-उल-महजूब में सूफ़ी विचारों और पहले के संतों का वर्णन है।"},
    {"stem":"ਅਲੀ ਹੁਜਵੇਰੀ ਨੇ ਸੂਫ਼ੀ ਮਤ ਬਾਰੇ ਕਿਹੜੀ ਕਿਤਾਬ ਲਿਖੀ?","options":["ਸਫ਼ੀਨਤ-ਉਲ-ਔਲੀਆ","ਫ਼ਵਾਇਦ-ਉਲ-ਫ਼ੁਆਦ","ਸਕੀਨਤ-ਉਲ-ਔਲੀਆ","ਕਸ਼ਫ਼-ਉਲ-ਮਹਜੂਬ"],"explanation":"ਕਸ਼ਫ਼-ਉਲ-ਮਹਜੂਬ ਵਿੱਚ ਸੂਫ਼ੀ ਵਿਚਾਰਾਂ ਤੇ ਪਹਿਲਾਂ ਹੋਏ ਸੰਤਾਂ ਦਾ ਵੇਰਵਾ ਹੈ।"}),
  // https://www.iranicaonline.org/articles/kasf_al_mahjub_hojviri/
  G("PGK-001-GAP-851","sufiCentres","Medium",3,
    {"stem":"In which language was Kashf al-Mahjub originally written?","options":["Punjabi","Turkish","Arabic","Persian"],"explanation":"Hujwiri’s work is one of the earliest surviving Persian studies of Sufism."},
    {"stem":"कश्फ़-उल-महजूब मूल रूप से किस भाषा में लिखा गया था?","options":["पंजाबी","तुर्की","अरबी","फ़ारसी"],"explanation":"हुजवेरी का ग्रंथ सूफ़ी मत पर फ़ारसी में लिखे आरंभिक उपलब्ध ग्रंथों में गिना जाता है।"},
    {"stem":"ਕਸ਼ਫ਼-ਉਲ-ਮਹਜੂਬ ਮੂਲ ਰੂਪ ਵਿੱਚ ਕਿਸ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖੀ ਗਈ ਸੀ?","options":["ਪੰਜਾਬੀ","ਤੁਰਕੀ","ਅਰਬੀ","ਫ਼ਾਰਸੀ"],"explanation":"ਹੁਜਵੇਰੀ ਦੀ ਇਹ ਰਚਨਾ ਸੂਫ਼ੀ ਮਤ ਬਾਰੇ ਫ਼ਾਰਸੀ ਵਿੱਚ ਲਿਖੀਆਂ ਮੁੱਢਲੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਹੈ।"}),
  // https://www.iranicaonline.org/articles/hojviri-abul-hasan-ali/
  G("PGK-001-GAP-852","sufiCentres","Medium",1,
    {"stem":"In which century was Ali Hujwiri active in Lahore?","options":["Fifteenth","Eleventh","Thirteenth","Seventeenth"],"explanation":"Hujwiri lived in the eleventh century, well before Baba Farid settled at Ajodhan."},
    {"stem":"अली हुजवेरी लाहौर में किस शताब्दी में सक्रिय थे?","options":["पंद्रहवीं","ग्यारहवीं","तेरहवीं","सत्रहवीं"],"explanation":"हुजवेरी ग्यारहवीं शताब्दी में हुए। बाबा फ़रीद बहुत बाद में अजोधन में बसे।"},
    {"stem":"ਅਲੀ ਹੁਜਵੇਰੀ ਲਾਹੌਰ ਵਿੱਚ ਕਿਹੜੀ ਸਦੀ ਦੌਰਾਨ ਸਰਗਰਮ ਸਨ?","options":["ਪੰਦਰ੍ਹਵੀਂ","ਗਿਆਰ੍ਹਵੀਂ","ਤੇਰ੍ਹਵੀਂ","ਸਤਾਰ੍ਹਵੀਂ"],"explanation":"ਹੁਜਵੇਰੀ ਗਿਆਰ੍ਹਵੀਂ ਸਦੀ ਵਿੱਚ ਹੋਏ। ਬਾਬਾ ਫ਼ਰੀਦ ਇਸ ਤੋਂ ਕਾਫ਼ੀ ਬਾਅਦ ਅਜੋਧਨ ਵਿੱਚ ਵਸੇ।"}),
  // https://auqaf.punjab.gov.pk/shrine-baba-farid
  G("PGK-001-GAP-853","sufiCentres","Easy",0,
    {"stem":"Which name appears with the title Ganj Shakar in accounts of Baba Farid?","options":["Fariduddin Masud","Bahauddin Zakariya","Ali Hujwiri","Ahmad Sirhindi"],"explanation":"Fariduddin Masud was known as Ganj Shakar. Khwaja Ghulam Farid was a much later poet."},
    {"stem":"बाबा फ़रीद के जीवन वृत्त में गंज शकर के साथ कौन-सा नाम मिलता है?","options":["फ़रीदुद्दीन मसऊद","बहाउद्दीन ज़करिया","अली हुजवेरी","अहमद सरहिंदी"],"explanation":"फ़रीदुद्दीन मसऊद को गंज शकर कहा गया। ख़्वाजा ग़ुलाम फ़रीद बहुत बाद के कवि थे।"},
    {"stem":"ਬਾਬਾ ਫ਼ਰੀਦ ਦੇ ਜੀਵਨ ਬਿਰਤਾਂਤ ਵਿੱਚ ਗੰਜ ਸ਼ੱਕਰ ਦੇ ਨਾਲ ਕਿਹੜਾ ਨਾਂ ਮਿਲਦਾ ਹੈ?","options":["ਫ਼ਰੀਦੁੱਦੀਨ ਮਸਊਦ","ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ","ਅਲੀ ਹੁਜਵੇਰੀ","ਅਹਿਮਦ ਸਰਹਿੰਦੀ"],"explanation":"ਫ਼ਰੀਦੁੱਦੀਨ ਮਸਊਦ ਨੂੰ ਗੰਜ ਸ਼ੱਕਰ ਕਿਹਾ ਜਾਂਦਾ ਸੀ। ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ ਬਹੁਤ ਬਾਅਦ ਦੇ ਕਵੀ ਸਨ।"}),
  // https://www.iranicaonline.org/articles/ganj-e-sakar-farid-al-din-masud/
  G("PGK-001-GAP-854","sufiCentres","Medium",0,
    {"stem":"Who initiated Baba Farid into the Chishti path?","options":["Qutbuddin Bakhtiyar Kaki","Baqi Billah","Umar Suhrawardi","Mulla Shah"],"explanation":"Bakhtiyar Kaki met Farid when the latter was a student in Multan."},
    {"stem":"बाबा फ़रीद को चिश्ती सिलसिले में किसने दीक्षा दी?","options":["क़ुतुबुद्दीन बख़्तियार काकी","बाक़ी बिल्लाह","उमर सुहरावर्दी","मुल्ला शाह"],"explanation":"बख़्तियार काकी से फ़रीद की मुलाक़ात मुल्तान में पढ़ाई के दौरान हुई।"},
    {"stem":"ਬਾਬਾ ਫ਼ਰੀਦ ਨੂੰ ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਵਿੱਚ ਕਿਸ ਨੇ ਸ਼ਾਮਲ ਕੀਤਾ?","options":["ਕੁਤਬੁੱਦੀਨ ਬਖ਼ਤਿਆਰ ਕਾਕੀ","ਬਾਕੀ ਬਿੱਲਾਹ","ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਸੁਹਰਾਵਰਦੀ","ਮੁੱਲਾ ਸ਼ਾਹ"],"explanation":"ਫ਼ਰੀਦ ਦੀ ਮੁਲਾਕਾਤ ਬਖ਼ਤਿਆਰ ਕਾਕੀ ਨਾਲ ਮੁਲਤਾਨ ਵਿੱਚ ਪੜ੍ਹਾਈ ਵੇਲੇ ਹੋਈ।"}),
  // https://www.iranicaonline.org/articles/ganj-e-sakar-farid-al-din-masud/
  G("PGK-001-GAP-855","sufiCentres","Medium",3,
    {"stem":"Baba Farid’s birthplace, Kothewal, was near which city?","options":["Sirhind","Pakpattan","Lahore","Multan"],"explanation":"Kothewal lay near Multan. Ajodhan became the centre of his later life."},
    {"stem":"बाबा फ़रीद का जन्मस्थान कोठेवाल किस शहर के निकट था?","options":["सरहिंद","पाकपत्तन","लाहौर","मुल्तान"],"explanation":"कोठेवाल मुल्तान के पास था। बाद में अजोधन उनकी गतिविधियों का केंद्र बना।"},
    {"stem":"ਬਾਬਾ ਫ਼ਰੀਦ ਦਾ ਜਨਮ ਅਸਥਾਨ ਕੋਠੇਵਾਲ ਕਿਹੜੇ ਸ਼ਹਿਰ ਨੇੜੇ ਸੀ?","options":["ਸਰਹਿੰਦ","ਪਾਕਪਟਨ","ਲਾਹੌਰ","ਮੁਲਤਾਨ"],"explanation":"ਕੋਠੇਵਾਲ ਮੁਲਤਾਨ ਨੇੜੇ ਸੀ। ਬਾਅਦ ਵਿੱਚ ਅਜੋਧਨ ਉਨ੍ਹਾਂ ਦੀਆਂ ਸਰਗਰਮੀਆਂ ਦਾ ਕੇਂਦਰ ਬਣਿਆ।"}),
  // https://www.iranicaonline.org/articles/hansavi/
  G("PGK-001-GAP-856","sufiCentres","Hard",1,
    {"stem":"Which of the following was a senior khalifa of Baba Farid at Hansi?","options":["Jalaluddin Bukhari","Jamaluddin Hansavi","Shah Rukn-e-Alam","Shah Inayat"],"explanation":"Jamaluddin Hansavi was a poet and a trusted representative of Baba Farid."},
    {"stem":"हांसी में बाबा फ़रीद के प्रमुख ख़लीफ़ा कौन थे?","options":["जलालुद्दीन बुख़ारी","जमालुद्दीन हांसवी","शाह रुक्न-ए-आलम","शाह इनायत"],"explanation":"जमालुद्दीन हांसवी कवि और बाबा फ़रीद के विश्वस्त प्रतिनिधि थे।"},
    {"stem":"ਹਾਂਸੀ ਵਿੱਚ ਬਾਬਾ ਫ਼ਰੀਦ ਦੇ ਪ੍ਰਮੁੱਖ ਖ਼ਲੀਫ਼ਾ ਕੌਣ ਸਨ?","options":["ਜਲਾਲੁੱਦੀਨ ਬੁਖ਼ਾਰੀ","ਜਮਾਲੁੱਦੀਨ ਹਾਂਸਵੀ","ਸ਼ਾਹ ਰੁਕਨ-ਏ-ਆਲਮ","ਸ਼ਾਹ ਇਨਾਇਤ"],"explanation":"ਜਮਾਲੁੱਦੀਨ ਹਾਂਸਵੀ ਕਵੀ ਅਤੇ ਬਾਬਾ ਫ਼ਰੀਦ ਦੇ ਭਰੋਸੇਯੋਗ ਨੁਮਾਇੰਦੇ ਸਨ।"}),
  // https://www.thesikhencyclopedia.com/sri-guru-granth-sahib-and-guru-gobind-singhs-bani/slokas-of-shaikh-farid/
  G("PGK-001-GAP-857","sufiCentres","Easy",0,
    {"stem":"Which form accounts for most of Sheikh Farid’s compositions in the Guru Granth Sahib?","options":["Saloks","Chhants","Savaiyye","Vars"],"explanation":"Most are saloks. A smaller number of hymns appear under musical ragas."},
    {"stem":"गुरु ग्रंथ साहिब में शेख़ फ़रीद की अधिकतर रचनाएँ किस रूप में हैं?","options":["सलोक","छंत","सवैये","वारें"],"explanation":"अधिकतर रचनाएँ सलोक हैं। कुछ शबद रागों के अंतर्गत भी मिलते हैं।"},
    {"stem":"ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਸ਼ੇਖ਼ ਫ਼ਰੀਦ ਦੀਆਂ ਬਹੁਤੀਆਂ ਰਚਨਾਵਾਂ ਕਿਸ ਰੂਪ ਵਿੱਚ ਹਨ?","options":["ਸਲੋਕ","ਛੰਤ","ਸਵੱਈਏ","ਵਾਰਾਂ"],"explanation":"ਬਹੁਤੀਆਂ ਰਚਨਾਵਾਂ ਸਲੋਕ ਹਨ। ਕੁਝ ਸ਼ਬਦ ਰਾਗਾਂ ਹੇਠ ਵੀ ਦਰਜ ਹਨ।"}),
  // https://philoid.com/ncert/chapter/lehs202
  G("PGK-001-GAP-858","sufiCentres","Medium",2,
    {"stem":"Which sequence follows the Chishti line from teacher to disciple?","options":["Kaki → Nizamuddin → Farid","Nizamuddin → Farid → Kaki","Kaki → Farid → Nizamuddin","Farid → Kaki → Nizamuddin"],"explanation":"Baba Farid learnt from Bakhtiyar Kaki and later guided Nizamuddin Auliya."},
    {"stem":"चिश्ती परंपरा में गुरु से शिष्य तक सही क्रम कौन-सा है?","options":["काकी → निज़ामुद्दीन → फ़रीद","निज़ामुद्दीन → फ़रीद → काकी","काकी → फ़रीद → निज़ामुद्दीन","फ़रीद → काकी → निज़ामुद्दीन"],"explanation":"बाबा फ़रीद ने बख़्तियार काकी से शिक्षा ली और आगे निज़ामुद्दीन औलिया का मार्गदर्शन किया।"},
    {"stem":"ਚਿਸ਼ਤੀ ਪਰੰਪਰਾ ਵਿੱਚ ਪੀਰ ਤੋਂ ਮੁਰੀਦ ਤੱਕ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?","options":["ਕਾਕੀ → ਨਿਜ਼ਾਮੁੱਦੀਨ → ਫ਼ਰੀਦ","ਨਿਜ਼ਾਮੁੱਦੀਨ → ਫ਼ਰੀਦ → ਕਾਕੀ","ਕਾਕੀ → ਫ਼ਰੀਦ → ਨਿਜ਼ਾਮੁੱਦੀਨ","ਫ਼ਰੀਦ → ਕਾਕੀ → ਨਿਜ਼ਾਮੁੱਦੀਨ"],"explanation":"ਬਾਬਾ ਫ਼ਰੀਦ ਨੇ ਬਖ਼ਤਿਆਰ ਕਾਕੀ ਤੋਂ ਸਿੱਖਿਆ ਲਈ ਤੇ ਅੱਗੇ ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ ਨੂੰ ਸੇਧ ਦਿੱਤੀ।"}),
  // https://ncert.nic.in/textbook/pdf/lhhs202.pdf#page=26
  G("PGK-001-GAP-859","sufiCentres","Medium",3,
    {"stem":"Which collection records the conversations of Nizamuddin Auliya?","options":["Sakinat al-Auliya","Kashf al-Mahjub","Safinat al-Auliya","Fawaid al-Fuad"],"explanation":"Amir Hasan Sijzi compiled these conversations as Fawaid al-Fuad."},
    {"stem":"निज़ामुद्दीन औलिया की बातचीत किस संग्रह में दर्ज है?","options":["सकीनत-उल-औलिया","कश्फ़-उल-महजूब","सफ़ीनत-उल-औलिया","फ़वाइद-उल-फ़ुआद"],"explanation":"अमीर हसन सिज्जी ने यह बातचीत फ़वाइद-उल-फ़ुआद में संकलित की।"},
    {"stem":"ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ ਦੀ ਗੱਲਬਾਤ ਕਿਹੜੇ ਸੰਗ੍ਰਹਿ ਵਿੱਚ ਦਰਜ ਹੈ?","options":["ਸਕੀਨਤ-ਉਲ-ਔਲੀਆ","ਕਸ਼ਫ਼-ਉਲ-ਮਹਜੂਬ","ਸਫ਼ੀਨਤ-ਉਲ-ਔਲੀਆ","ਫ਼ਵਾਇਦ-ਉਲ-ਫ਼ੁਆਦ"],"explanation":"ਅਮੀਰ ਹਸਨ ਸਿਜਜ਼ੀ ਨੇ ਇਹ ਗੱਲਬਾਤ ਫ਼ਵਾਇਦ-ਉਲ-ਫ਼ੁਆਦ ਵਿੱਚ ਇਕੱਠੀ ਕੀਤੀ।"}),
  // https://philoid.com/ncert/chapter/lehs202
  G("PGK-001-GAP-860","sufiCentres","Easy",1,
    {"stem":"Which pilgrimage centre drew Mughal rulers to the shrine of Muinuddin Chishti?","options":["Delhi","Ajmer","Uch","Kasur"],"explanation":"Akbar made repeated visits to the Chishti shrine at Ajmer."},
    {"stem":"मुईनुद्दीन चिश्ती की दरगाह पर जाने के लिए मुग़ल शासक किस तीर्थस्थल की यात्रा करते थे?","options":["दिल्ली","अजमेर","उच","कसूर"],"explanation":"अकबर ने अजमेर की चिश्ती दरगाह की कई बार यात्रा की।"},
    {"stem":"ਮੁਈਨੁੱਦੀਨ ਚਿਸ਼ਤੀ ਦੀ ਦਰਗਾਹ ਦੇ ਦਰਸ਼ਨਾਂ ਲਈ ਮੁਗ਼ਲ ਬਾਦਸ਼ਾਹ ਕਿਹੜੇ ਸ਼ਹਿਰ ਜਾਂਦੇ ਸਨ?","options":["ਦਿੱਲੀ","ਅਜਮੇਰ","ਉੱਚ","ਕਸੂਰ"],"explanation":"ਅਕਬਰ ਕਈ ਵਾਰ ਅਜਮੇਰ ਦੀ ਚਿਸ਼ਤੀ ਦਰਗਾਹ ਉੱਤੇ ਗਿਆ।"}),
  // https://philoid.com/ncert/chapter/lehs202
  G("PGK-001-GAP-861","sufiCentres","Medium",3,
    {"stem":"In which city did Nizamuddin Auliya run his khanqah at Ghiyaspur?","options":["Ajmer","Uch","Kasur","Delhi"],"explanation":"Ghiyaspur was on the outskirts of Delhi. People from many walks of life visited the khanqah."},
    {"stem":"निज़ामुद्दीन औलिया की ग़ियासपुर वाली ख़ानक़ाह किस शहर में थी?","options":["अजमेर","उच","कसूर","दिल्ली"],"explanation":"ग़ियासपुर दिल्ली के बाहरी हिस्से में था। वहाँ अलग-अलग पेशों के लोग आते थे।"},
    {"stem":"ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ ਦੀ ਗਿਆਸਪੁਰ ਵਾਲੀ ਖ਼ਾਨਕਾਹ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਸੀ?","options":["ਅਜਮੇਰ","ਉੱਚ","ਕਸੂਰ","ਦਿੱਲੀ"],"explanation":"ਗਿਆਸਪੁਰ ਦਿੱਲੀ ਦੇ ਬਾਹਰਵਾਰ ਸੀ। ਉੱਥੇ ਵੱਖ-ਵੱਖ ਕਿੱਤਿਆਂ ਦੇ ਲੋਕ ਆਉਂਦੇ ਸਨ।"}),
  // https://auqaf.punjab.gov.pk/baha-ud-din-azkariya
  G("PGK-001-GAP-862","sufiCentres","Medium",1,
    {"stem":"Who authorised Bahauddin Zakariya to teach the Suhrawardi path in Multan?","options":["Qutbuddin Bakhtiyar Kaki","Umar Suhrawardi","Baqi Billah","Mulla Shah"],"explanation":"Umar Suhrawardi named him a khalifa in Baghdad and sent him back to Multan."},
    {"stem":"बहाउद्दीन ज़करिया को मुल्तान में सुहरावर्दी परंपरा की शिक्षा देने का अधिकार किसने दिया?","options":["क़ुतुबुद्दीन बख़्तियार काकी","उमर सुहरावर्दी","बाक़ी बिल्लाह","मुल्ला शाह"],"explanation":"उमर सुहरावर्दी ने बग़दाद में उन्हें ख़लीफ़ा बनाकर मुल्तान वापस भेजा।"},
    {"stem":"ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਨੂੰ ਮੁਲਤਾਨ ਵਿੱਚ ਸੁਹਰਾਵਰਦੀ ਸਿਲਸਿਲੇ ਦੀ ਸਿੱਖਿਆ ਦੇਣ ਦਾ ਹੱਕ ਕਿਸ ਨੇ ਦਿੱਤਾ?","options":["ਕੁਤਬੁੱਦੀਨ ਬਖ਼ਤਿਆਰ ਕਾਕੀ","ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਸੁਹਰਾਵਰਦੀ","ਬਾਕੀ ਬਿੱਲਾਹ","ਮੁੱਲਾ ਸ਼ਾਹ"],"explanation":"ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਸੁਹਰਾਵਰਦੀ ਨੇ ਬਗ਼ਦਾਦ ਵਿੱਚ ਉਨ੍ਹਾਂ ਨੂੰ ਖ਼ਲੀਫ਼ਾ ਬਣਾ ਕੇ ਮੁਲਤਾਨ ਵਾਪਸ ਭੇਜਿਆ।"}),
  // https://auqaf.punjab.gov.pk/baha-ud-din-azkariya
  G("PGK-001-GAP-863","sufiCentres","Medium",2,
    {"stem":"Which city was the seat of the Suhrawardi teacher who trained Bahauddin Zakariya?","options":["Herat","Bukhara","Baghdad","Ghazni"],"explanation":"Zakariya trained in Baghdad before making Multan a major Suhrawardi centre."},
    {"stem":"बहाउद्दीन ज़करिया के सुहरावर्दी गुरु का केंद्र किस शहर में था?","options":["हेरात","बुख़ारा","बग़दाद","ग़ज़नी"],"explanation":"ज़करिया ने बग़दाद में शिक्षा ली और फिर मुल्तान को सुहरावर्दी परंपरा का प्रमुख केंद्र बनाया।"},
    {"stem":"ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਦੇ ਸੁਹਰਾਵਰਦੀ ਪੀਰ ਦਾ ਕੇਂਦਰ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਸੀ?","options":["ਹਿਰਾਤ","ਬੁਖ਼ਾਰਾ","ਬਗ਼ਦਾਦ","ਗ਼ਜ਼ਨੀ"],"explanation":"ਜ਼ਕਰੀਆ ਨੇ ਬਗ਼ਦਾਦ ਵਿੱਚ ਸਿੱਖਿਆ ਲਈ ਤੇ ਫਿਰ ਮੁਲਤਾਨ ਨੂੰ ਸੁਹਰਾਵਰਦੀ ਸਿਲਸਿਲੇ ਦਾ ਵੱਡਾ ਕੇਂਦਰ ਬਣਾਇਆ।"}),
  // https://auqaf.punjab.gov.pk/index.php/shrine_ruknuddin
  G("PGK-001-GAP-864","sufiCentres","Medium",0,
    {"stem":"Which saint of Multan was a grandson of Bahauddin Zakariya?","options":["Shah Rukn-e-Alam","Shah Inayat","Jalaluddin Bukhari","Jamaluddin Hansavi"],"explanation":"Shah Rukn-e-Alam continued his grandfather’s Suhrawardi tradition in Multan."},
    {"stem":"मुल्तान के किस संत के दादा बहाउद्दीन ज़करिया थे?","options":["शाह रुक्न-ए-आलम","शाह इनायत","जलालुद्दीन बुख़ारी","जमालुद्दीन हांसवी"],"explanation":"शाह रुक्न-ए-आलम ने मुल्तान में अपने दादा की सुहरावर्दी परंपरा आगे बढ़ाई।"},
    {"stem":"ਮੁਲਤਾਨ ਦੇ ਕਿਹੜੇ ਸੰਤ ਦੇ ਦਾਦਾ ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਸਨ?","options":["ਸ਼ਾਹ ਰੁਕਨ-ਏ-ਆਲਮ","ਸ਼ਾਹ ਇਨਾਇਤ","ਜਲਾਲੁੱਦੀਨ ਬੁਖ਼ਾਰੀ","ਜਮਾਲੁੱਦੀਨ ਹਾਂਸਵੀ"],"explanation":"ਸ਼ਾਹ ਰੁਕਨ-ਏ-ਆਲਮ ਨੇ ਮੁਲਤਾਨ ਵਿੱਚ ਆਪਣੇ ਦਾਦੇ ਦੀ ਸੁਹਰਾਵਰਦੀ ਪਰੰਪਰਾ ਅੱਗੇ ਤੋਰੀ।"}),
  // https://www.iranicaonline.org/articles/bokari-shaikh-jalal-al-din/
  G("PGK-001-GAP-865","sufiCentres","Hard",1,
    {"stem":"Which town in southern Punjab was home to Makhdum Jahaniyan Jahangasht?","options":["Kasur","Uch","Ajmer","Delhi"],"explanation":"Jalaluddin Bukhari of Uch became known as Jahangasht for his extensive travels."},
    {"stem":"दक्षिणी पंजाब में मख़दूम जहानियाँ जहाँगश्त का प्रमुख केंद्र कहाँ था?","options":["कसूर","उच","अजमेर","दिल्ली"],"explanation":"उच के जलालुद्दीन बुख़ारी लंबी यात्राओं के कारण जहाँगश्त कहलाए।"},
    {"stem":"ਦੱਖਣੀ ਪੰਜਾਬ ਵਿੱਚ ਮਖ਼ਦੂਮ ਜਹਾਨੀਆਂ ਜਹਾਂਗਸ਼ਤ ਦਾ ਮੁੱਖ ਕੇਂਦਰ ਕਿੱਥੇ ਸੀ?","options":["ਕਸੂਰ","ਉੱਚ","ਅਜਮੇਰ","ਦਿੱਲੀ"],"explanation":"ਉੱਚ ਦੇ ਜਲਾਲੁੱਦੀਨ ਬੁਖ਼ਾਰੀ ਲੰਮੀਆਂ ਯਾਤਰਾਵਾਂ ਕਾਰਨ ਜਹਾਂਗਸ਼ਤ ਅਖਵਾਏ।"}),
  // https://www.iranicaonline.org/articles/bokari-shaikh-jalal-al-din/
  G("PGK-001-GAP-866","sufiCentres","Hard",0,
    {"stem":"Which order linked Jalaluddin Surkh of Bukhara with Bahauddin Zakariya of Multan?","options":["Suhrawardi","Naqshbandi","Qadiri","Chishti"],"explanation":"Zakariya initiated Jalaluddin Surkh into the Suhrawardi order at Multan."},
    {"stem":"बुख़ारा के जलालुद्दीन सुर्ख़ और मुल्तान के बहाउद्दीन ज़करिया किस सिलसिले से जुड़े थे?","options":["सुहरावर्दी","नक़्शबंदी","क़ादरी","चिश्ती"],"explanation":"ज़करिया ने मुल्तान में जलालुद्दीन सुर्ख़ को सुहरावर्दी सिलसिले में दीक्षा दी।"},
    {"stem":"ਬੁਖ਼ਾਰੇ ਦੇ ਜਲਾਲੁੱਦੀਨ ਸੁਰਖ਼ ਅਤੇ ਮੁਲਤਾਨ ਦੇ ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਕਿਹੜੇ ਸਿਲਸਿਲੇ ਨਾਲ ਜੁੜੇ ਸਨ?","options":["ਸੁਹਰਾਵਰਦੀ","ਨਕਸ਼ਬੰਦੀ","ਕਾਦਰੀ","ਚਿਸ਼ਤੀ"],"explanation":"ਜ਼ਕਰੀਆ ਨੇ ਮੁਲਤਾਨ ਵਿੱਚ ਜਲਾਲੁੱਦੀਨ ਸੁਰਖ਼ ਨੂੰ ਸੁਹਰਾਵਰਦੀ ਸਿਲਸਿਲੇ ਵਿੱਚ ਸ਼ਾਮਲ ਕੀਤਾ।"}),
  // https://www.iranicaonline.org/articles/serhendi-shaikh-ahmad/
  G("PGK-001-GAP-867","sufiCentres","Easy",3,
    {"stem":"Which Sufi order did Sheikh Ahmad promote from Sirhind?","options":["Suhrawardi","Qadiri","Chishti","Naqshbandi"],"explanation":"Sirhind became a major Naqshbandi centre under Sheikh Ahmad."},
    {"stem":"शेख़ अहमद ने सरहिंद से किस सूफ़ी सिलसिले का प्रसार किया?","options":["सुहरावर्दी","क़ादरी","चिश्ती","नक़्शबंदी"],"explanation":"शेख़ अहमद के समय सरहिंद नक़्शबंदी सिलसिले का प्रमुख केंद्र बना।"},
    {"stem":"ਸ਼ੇਖ਼ ਅਹਿਮਦ ਨੇ ਸਰਹਿੰਦ ਤੋਂ ਕਿਹੜੇ ਸੂਫ਼ੀ ਸਿਲਸਿਲੇ ਦਾ ਪ੍ਰਚਾਰ ਕੀਤਾ?","options":["ਸੁਹਰਾਵਰਦੀ","ਕਾਦਰੀ","ਚਿਸ਼ਤੀ","ਨਕਸ਼ਬੰਦੀ"],"explanation":"ਸ਼ੇਖ਼ ਅਹਿਮਦ ਦੇ ਸਮੇਂ ਸਰਹਿੰਦ ਨਕਸ਼ਬੰਦੀ ਸਿਲਸਿਲੇ ਦਾ ਵੱਡਾ ਕੇਂਦਰ ਬਣਿਆ।"}),
  // https://www.iranicaonline.org/articles/serhendi-shaikh-ahmad/
  G("PGK-001-GAP-868","sufiCentres","Medium",3,
    {"stem":"Who initiated Ahmad Sirhindi into the Naqshbandi order in Delhi?","options":["Qutbuddin Bakhtiyar Kaki","Mulla Shah","Umar Suhrawardi","Baqi Billah"],"explanation":"Khwaja Baqi Billah later authorised Sirhindi to initiate disciples himself."},
    {"stem":"दिल्ली में अहमद सरहिंदी को नक़्शबंदी सिलसिले में किसने दीक्षा दी?","options":["क़ुतुबुद्दीन बख़्तियार काकी","मुल्ला शाह","उमर सुहरावर्दी","बाक़ी बिल्लाह"],"explanation":"ख़्वाजा बाक़ी बिल्लाह ने बाद में सरहिंदी को स्वयं शिष्य बनाने का अधिकार दिया।"},
    {"stem":"ਦਿੱਲੀ ਵਿੱਚ ਅਹਿਮਦ ਸਰਹਿੰਦੀ ਨੂੰ ਨਕਸ਼ਬੰਦੀ ਸਿਲਸਿਲੇ ਵਿੱਚ ਕਿਸ ਨੇ ਸ਼ਾਮਲ ਕੀਤਾ?","options":["ਕੁਤਬੁੱਦੀਨ ਬਖ਼ਤਿਆਰ ਕਾਕੀ","ਮੁੱਲਾ ਸ਼ਾਹ","ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਸੁਹਰਾਵਰਦੀ","ਬਾਕੀ ਬਿੱਲਾਹ"],"explanation":"ਖ਼ਵਾਜਾ ਬਾਕੀ ਬਿੱਲਾਹ ਨੇ ਅੱਗੇ ਸਰਹਿੰਦੀ ਨੂੰ ਆਪਣੇ ਮੁਰੀਦ ਬਣਾਉਣ ਦਾ ਹੱਕ ਦਿੱਤਾ।"}),
  // https://www.iranicaonline.org/articles/serhendi-shaikh-ahmad/
  G("PGK-001-GAP-869","sufiCentres","Medium",1,
    {"stem":"In which fort did Jahangir imprison Ahmad Sirhindi?","options":["Asirgarh","Gwalior","Rohtas","Ranthambore"],"explanation":"Jahangir ordered his confinement at Gwalior after summoning him to court."},
    {"stem":"जहाँगीर ने अहमद सरहिंदी को किस क़िले में क़ैद किया था?","options":["असीरगढ़","ग्वालियर","रोहतास","रणथंभौर"],"explanation":"जहाँगीर ने सरहिंदी को दरबार में बुलाने के बाद ग्वालियर के क़िले में क़ैद करने का आदेश दिया।"},
    {"stem":"ਜਹਾਂਗੀਰ ਨੇ ਅਹਿਮਦ ਸਰਹਿੰਦੀ ਨੂੰ ਕਿਹੜੇ ਕਿਲ੍ਹੇ ਵਿੱਚ ਕੈਦ ਕੀਤਾ ਸੀ?","options":["ਅਸੀਰਗੜ੍ਹ","ਗਵਾਲੀਅਰ","ਰੋਹਤਾਸ","ਰਣਥੰਭੌਰ"],"explanation":"ਜਹਾਂਗੀਰ ਨੇ ਸਰਹਿੰਦੀ ਨੂੰ ਦਰਬਾਰ ਵਿੱਚ ਸੱਦਣ ਮਗਰੋਂ ਗਵਾਲੀਅਰ ਦੇ ਕਿਲ੍ਹੇ ਵਿੱਚ ਕੈਦ ਕਰਨ ਦਾ ਹੁਕਮ ਦਿੱਤਾ।"}),
  // https://www.iranicaonline.org/articles/serhendi-shaikh-ahmad/
  G("PGK-001-GAP-870","sufiCentres","Medium",2,
    {"stem":"Which collection would a historian consult for Ahmad Sirhindi’s correspondence?","options":["Diwan","Tazkira","Maktubat","Malfuzat"],"explanation":"The Maktubat preserve his letters in three volumes."},
    {"stem":"अहमद सरहिंदी के पत्रों का अध्ययन करने के लिए इतिहासकार कौन-सा संग्रह देखेगा?","options":["दीवान","तज़किरा","मकतूबात","मलफ़ूज़ात"],"explanation":"सरहिंदी के पत्र मकतूबात के तीन खंडों में संकलित हैं।"},
    {"stem":"ਅਹਿਮਦ ਸਰਹਿੰਦੀ ਦੀਆਂ ਚਿੱਠੀਆਂ ਪੜ੍ਹਨ ਲਈ ਇਤਿਹਾਸਕਾਰ ਕਿਹੜਾ ਸੰਗ੍ਰਹਿ ਵੇਖੇਗਾ?","options":["ਦੀਵਾਨ","ਤਜ਼ਕਿਰਾ","ਮਕਤੂਬਾਤ","ਮਲਫ਼ੂਜ਼ਾਤ"],"explanation":"ਸਰਹਿੰਦੀ ਦੀਆਂ ਚਿੱਠੀਆਂ ਮਕਤੂਬਾਤ ਦੀਆਂ ਤਿੰਨ ਜਿਲਦਾਂ ਵਿੱਚ ਇਕੱਠੀਆਂ ਕੀਤੀਆਂ ਗਈਆਂ ਹਨ।"}),
  // https://www.iranicaonline.org/articles/dara-sokoh/
  G("PGK-001-GAP-871","sufiCentres","Hard",0,
    {"stem":"Which work by Dara Shikoh focuses on Mian Mir and his spiritual circle?","options":["Sakinat al-Auliya","Fawaid al-Fuad","Kashf al-Mahjub","Safinat al-Auliya"],"explanation":"Sakinat al-Auliya also describes Bibi Jamal Khatun and Mulla Shah."},
    {"stem":"दारा शिकोह की किस कृति में मुख्य रूप से मियाँ मीर और उनके निकटवर्ती सूफ़ियों का वर्णन है?","options":["सकीनत-उल-औलिया","फ़वाइद-उल-फ़ुआद","कश्फ़-उल-महजूब","सफ़ीनत-उल-औलिया"],"explanation":"सकीनत-उल-औलिया में बीबी जमाल ख़ातून और मुल्ला शाह का भी वर्णन है।"},
    {"stem":"ਦਾਰਾ ਸ਼ਿਕੋਹ ਦੀ ਕਿਹੜੀ ਰਚਨਾ ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਮੀਆਂ ਮੀਰ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਸਾਥੀ ਸੂਫ਼ੀਆਂ ਬਾਰੇ ਹੈ?","options":["ਸਕੀਨਤ-ਉਲ-ਔਲੀਆ","ਫ਼ਵਾਇਦ-ਉਲ-ਫ਼ੁਆਦ","ਕਸ਼ਫ਼-ਉਲ-ਮਹਜੂਬ","ਸਫ਼ੀਨਤ-ਉਲ-ਔਲੀਆ"],"explanation":"ਸਕੀਨਤ-ਉਲ-ਔਲੀਆ ਵਿੱਚ ਬੀਬੀ ਜਮਾਲ ਖ਼ਾਤੂਨ ਅਤੇ ਮੁੱਲਾ ਸ਼ਾਹ ਦਾ ਵੀ ਜ਼ਿਕਰ ਹੈ।"}),
  // https://www.iranicaonline.org/articles/dara-sokoh/
  G("PGK-001-GAP-872","sufiCentres","Medium",3,
    {"stem":"Which Mughal princess became a disciple of Mulla Shah alongside Dara Shikoh?","options":["Roshanara Begum","Zeb-un-Nissa","Gulbadan Begum","Jahanara Begum"],"explanation":"Jahanara and her brother Dara entered the Qadiri order under Mulla Shah."},
    {"stem":"दारा शिकोह के साथ किस मुग़ल राजकुमारी ने मुल्ला शाह से दीक्षा ली?","options":["रोशनआरा बेगम","ज़ेबुन्निसा","गुलबदन बेगम","जहाँआरा बेगम"],"explanation":"जहाँआरा और उनके भाई दारा मुल्ला शाह के मार्गदर्शन में क़ादरी सिलसिले में शामिल हुए।"},
    {"stem":"ਦਾਰਾ ਸ਼ਿਕੋਹ ਦੇ ਨਾਲ ਕਿਹੜੀ ਮੁਗ਼ਲ ਸ਼ਹਿਜ਼ਾਦੀ ਮੁੱਲਾ ਸ਼ਾਹ ਦੀ ਮੁਰੀਦ ਬਣੀ?","options":["ਰੌਸ਼ਨਆਰਾ ਬੇਗਮ","ਜ਼ੇਬੁਨਿਸਾ","ਗੁਲਬਦਨ ਬੇਗਮ","ਜਹਾਂਆਰਾ ਬੇਗਮ"],"explanation":"ਜਹਾਂਆਰਾ ਤੇ ਉਨ੍ਹਾਂ ਦਾ ਭਰਾ ਦਾਰਾ ਮੁੱਲਾ ਸ਼ਾਹ ਦੀ ਅਗਵਾਈ ਹੇਠ ਕਾਦਰੀ ਸਿਲਸਿਲੇ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਏ।"}),
  // https://www.iranicaonline.org/articles/dara-sokoh/
  G("PGK-001-GAP-873","sufiCentres","Hard",1,
    {"stem":"Which woman saint described by Dara Shikoh was Mian Mir’s sister?","options":["Bibi Fatima Sam","Bibi Jamal Khatun","Bibi Zulaikha","Rabia Basri"],"explanation":"Dara included Bibi Jamal Khatun in his account of the spiritual circle of Mian Mir."},
    {"stem":"दारा शिकोह ने किस महिला संत का उल्लेख मियाँ मीर की बहन के रूप में किया है?","options":["बीबी फ़ातिमा साम","बीबी जमाल ख़ातून","बीबी ज़ुलैख़ा","राबिया बसरी"],"explanation":"दारा ने मियाँ मीर के साथ बीबी जमाल ख़ातून के आध्यात्मिक जीवन का भी वर्णन किया।"},
    {"stem":"ਦਾਰਾ ਸ਼ਿਕੋਹ ਨੇ ਕਿਹੜੀ ਸੰਤ ਇਸਤਰੀ ਦਾ ਜ਼ਿਕਰ ਮੀਆਂ ਮੀਰ ਦੀ ਭੈਣ ਵਜੋਂ ਕੀਤਾ ਹੈ?","options":["ਬੀਬੀ ਫ਼ਾਤਿਮਾ ਸਾਮ","ਬੀਬੀ ਜਮਾਲ ਖ਼ਾਤੂਨ","ਬੀਬੀ ਜ਼ੁਲੈਖ਼ਾ","ਰਾਬਿਆ ਬਸਰੀ"],"explanation":"ਦਾਰਾ ਨੇ ਮੀਆਂ ਮੀਰ ਦੇ ਨਾਲ ਬੀਬੀ ਜਮਾਲ ਖ਼ਾਤੂਨ ਦੇ ਰੂਹਾਨੀ ਜੀਵਨ ਬਾਰੇ ਵੀ ਲਿਖਿਆ।"}),
  // https://www.iranicaonline.org/articles/serhendi-shaikh-ahmad/
  G("PGK-001-GAP-874","sufiCentres","Medium",3,
    {"stem":"Which saint is correctly paired with his Sufi order?","options":["Baba Farid – Qadiri","Mian Mir – Suhrawardi","Bahauddin Zakariya – Chishti","Ahmad Sirhindi – Naqshbandi"],"explanation":"Sirhindi was Naqshbandi. Farid was Chishti, Mian Mir was Qadiri and Zakariya was Suhrawardi."},
    {"stem":"किस संत का उसके सूफ़ी सिलसिले से सही मिलान किया गया है?","options":["बाबा फ़रीद – क़ादरी","मियाँ मीर – सुहरावर्दी","बहाउद्दीन ज़करिया – चिश्ती","अहमद सरहिंदी – नक़्शबंदी"],"explanation":"सरहिंदी नक़्शबंदी थे। फ़रीद चिश्ती, मियाँ मीर क़ादरी और ज़करिया सुहरावर्दी थे।"},
    {"stem":"ਕਿਹੜੇ ਸੰਤ ਦਾ ਆਪਣੇ ਸੂਫ਼ੀ ਸਿਲਸਿਲੇ ਨਾਲ ਸਹੀ ਮੇਲ ਹੈ?","options":["ਬਾਬਾ ਫ਼ਰੀਦ – ਕਾਦਰੀ","ਮੀਆਂ ਮੀਰ – ਸੁਹਰਾਵਰਦੀ","ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ – ਚਿਸ਼ਤੀ","ਅਹਿਮਦ ਸਰਹਿੰਦੀ – ਨਕਸ਼ਬੰਦੀ"],"explanation":"ਸਰਹਿੰਦੀ ਨਕਸ਼ਬੰਦੀ ਸਨ। ਫ਼ਰੀਦ ਚਿਸ਼ਤੀ, ਮੀਆਂ ਮੀਰ ਕਾਦਰੀ ਤੇ ਜ਼ਕਰੀਆ ਸੁਹਰਾਵਰਦੀ ਸਨ।"}),
  // https://epd.punjab.gov.pk/system/files/2025%20295.pdf#page=65
  G("PGK-001-GAP-875","sufi","Easy",1,
    {"stem":"Which fair is held at the shrine of Madho Lal Hussain in Lahore?","options":["Mela Maghi","Mela Chiraghan","Chhapar Mela","Mela Roshni"],"explanation":"Mela Chiraghan is held in Lahore. The Roshni fair takes place at Jagraon."},
    {"stem":"लाहौर में माधो लाल हुसैन की दरगाह पर कौन-सा मेला लगता है?","options":["मेला माघी","मेला चिराग़ाँ","छपार मेला","मेला रोशनी"],"explanation":"मेला चिराग़ाँ लाहौर में लगता है। रोशनी मेला जगराओं में लगता है।"},
    {"stem":"ਲਾਹੌਰ ਵਿੱਚ ਮਾਧੋ ਲਾਲ ਹੁਸੈਨ ਦੀ ਦਰਗਾਹ ਉੱਤੇ ਕਿਹੜਾ ਮੇਲਾ ਲੱਗਦਾ ਹੈ?","options":["ਮੇਲਾ ਮਾਘੀ","ਮੇਲਾ ਚਿਰਾਗ਼ਾਂ","ਛਪਾਰ ਦਾ ਮੇਲਾ","ਮੇਲਾ ਰੋਸ਼ਨੀ"],"explanation":"ਮੇਲਾ ਚਿਰਾਗ਼ਾਂ ਲਾਹੌਰ ਵਿੱਚ ਲੱਗਦਾ ਹੈ। ਰੋਸ਼ਨੀ ਦਾ ਮੇਲਾ ਜਗਰਾਓਂ ਵਿੱਚ ਲੱਗਦਾ ਹੈ।"}),
  // https://punjabi-kavita.com/Shah-Hussain.php
  G("PGK-001-GAP-876","sufi","Medium",2,
    {"stem":"Who composed the Punjabi kafi commonly known as ‘Mae Ni Main Kainu Aakhan’?","options":["Bulleh Shah","Sultan Bahu","Shah Hussain","Khwaja Ghulam Farid"],"explanation":"In this kafi Shah Hussain gives voice to the pain of separation through an appeal to a mother."},
    {"stem":"‘माए नी मैं कैनूँ आखाँ’ के नाम से प्रसिद्ध पंजाबी काफ़ी किसकी है?","options":["बुल्ले शाह","सुल्तान बाहू","शाह हुसैन","ख़्वाजा ग़ुलाम फ़रीद"],"explanation":"इस काफ़ी में शाह हुसैन माँ को संबोधित करके विरह की पीड़ा व्यक्त करते हैं।"},
    {"stem":"‘ਮਾਏ ਨੀ ਮੈਂ ਕੈਨੂੰ ਆਖਾਂ’ ਨਾਂ ਨਾਲ ਮਸ਼ਹੂਰ ਪੰਜਾਬੀ ਕਾਫ਼ੀ ਕਿਸ ਦੀ ਹੈ?","options":["ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ","ਸੁਲਤਾਨ ਬਾਹੂ","ਸ਼ਾਹ ਹੁਸੈਨ","ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ"],"explanation":"ਇਸ ਕਾਫ਼ੀ ਵਿੱਚ ਸ਼ਾਹ ਹੁਸੈਨ ਮਾਂ ਨੂੰ ਸੰਬੋਧਨ ਕਰ ਕੇ ਵਿਛੋੜੇ ਦਾ ਦੁੱਖ ਪ੍ਰਗਟਾਉਂਦੇ ਹਨ।"}),
  // https://auqaf.punjab.gov.pk/index.php/shrine-baba-bulleh-shah
  G("PGK-001-GAP-877","sufi","Easy",0,
    {"stem":"In which town is the shrine of Bulleh Shah?","options":["Kasur","Ajmer","Delhi","Uch"],"explanation":"Bulleh Shah’s shrine is in Kasur. His teacher Shah Inayat lived in Lahore."},
    {"stem":"बुल्ले शाह की दरगाह किस शहर में है?","options":["कसूर","अजमेर","दिल्ली","उच"],"explanation":"बुल्ले शाह की दरगाह कसूर में है। उनके गुरु शाह इनायत लाहौर में रहते थे।"},
    {"stem":"ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਦੀ ਦਰਗਾਹ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਹੈ?","options":["ਕਸੂਰ","ਅਜਮੇਰ","ਦਿੱਲੀ","ਉੱਚ"],"explanation":"ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਦੀ ਦਰਗਾਹ ਕਸੂਰ ਵਿੱਚ ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਮੁਰਸ਼ਦ ਸ਼ਾਹ ਇਨਾਇਤ ਲਾਹੌਰ ਵਿੱਚ ਰਹਿੰਦੇ ਸਨ।"}),
  // https://auqaf.punjab.gov.pk/index.php/shrine-baba-bulleh-shah
  G("PGK-001-GAP-878","sufi","Medium",0,
    {"stem":"Which Punjabi poet was also known as Syed Abdullah Shah Qadri?","options":["Bulleh Shah","Shah Hussain","Khwaja Ghulam Farid","Sultan Bahu"],"explanation":"His Punjabi kafis made Syed Abdullah Shah famous under the name Bulleh Shah."},
    {"stem":"सैयद अब्दुल्ला शाह क़ादरी के नाम से भी किस पंजाबी कवि को जाना जाता था?","options":["बुल्ले शाह","शाह हुसैन","ख़्वाजा ग़ुलाम फ़रीद","सुल्तान बाहू"],"explanation":"सैयद अब्दुल्ला शाह अपनी पंजाबी काफ़ियों के कारण बुल्ले शाह नाम से प्रसिद्ध हुए।"},
    {"stem":"ਸੱਯਦ ਅਬਦੁੱਲਾ ਸ਼ਾਹ ਕਾਦਰੀ ਕਿਹੜੇ ਪੰਜਾਬੀ ਕਵੀ ਦਾ ਨਾਂ ਸੀ?","options":["ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ","ਸ਼ਾਹ ਹੁਸੈਨ","ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ","ਸੁਲਤਾਨ ਬਾਹੂ"],"explanation":"ਸੱਯਦ ਅਬਦੁੱਲਾ ਸ਼ਾਹ ਆਪਣੀਆਂ ਪੰਜਾਬੀ ਕਾਫ਼ੀਆਂ ਸਦਕਾ ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਦੇ ਨਾਂ ਨਾਲ ਮਸ਼ਹੂਰ ਹੋਏ।"}),
  // https://punjabi-kavita.com/Biography-Baba-Bulleh-Shah.php
  G("PGK-001-GAP-879","sufi","Medium",2,
    {"stem":"In Bulleh Shah’s kafi about repeating Ranjha’s name, whose name does the speaker ask others to stop calling her by?","options":["Sassi","Sahiban","Heer","Sohni"],"explanation":"Heer asks to be called Ranjha. The image suggests that the lover has lost her separate identity."},
    {"stem":"बुल्ले शाह की काफ़ी में राँझे का नाम जपने वाली नायिका किस नाम से पुकारे जाने से मना करती है?","options":["सस्सी","साहिबाँ","हीर","सोहनी"],"explanation":"हीर खुद को राँझा कहलाना चाहती है। यह प्रेम में अपना अलग अस्तित्व भूल जाने का प्रतीक है।"},
    {"stem":"ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਦੀ ਕਾਫ਼ੀ ਵਿੱਚ ਰਾਂਝੇ ਦਾ ਨਾਂ ਜਪਦੀ ਨਾਇਕਾ ਆਪਣੇ ਆਪ ਨੂੰ ਕਿਹੜੇ ਨਾਂ ਨਾਲ ਸੱਦਣ ਤੋਂ ਰੋਕਦੀ ਹੈ?","options":["ਸੱਸੀ","ਸਾਹਿਬਾਂ","ਹੀਰ","ਸੋਹਣੀ"],"explanation":"ਹੀਰ ਆਪਣੇ ਆਪ ਨੂੰ ਰਾਂਝਾ ਅਖਵਾਉਣਾ ਚਾਹੁੰਦੀ ਹੈ। ਇਹ ਪ੍ਰੇਮ ਵਿੱਚ ਆਪਣੀ ਵੱਖਰੀ ਹਸਤੀ ਭੁੱਲ ਜਾਣ ਦਾ ਪ੍ਰਤੀਕ ਹੈ।"}),
  // https://www.punjabi-kavita.com/PunjabiPoetrySultanBahu.php
  G("PGK-001-GAP-880","sufi","Medium",2,
    {"stem":"In Sultan Bahu’s verse beginning with Alif Allah, what does the murshid plant in the heart?","options":["Basil","Henna","Jasmine","Rose"],"explanation":"The spreading fragrance of jasmine represents the growth of divine love within."},
    {"stem":"सुल्तान बाहू के ‘अलिफ़ अल्लाह’ से शुरू होने वाले पद में मुर्शिद मन में कौन-सा पौधा लगाता है?","options":["तुलसी","मेहँदी","चमेली","गुलाब"],"explanation":"चमेली की फैलती सुगंध मन में बढ़ते ईश्वरीय प्रेम का प्रतीक है।"},
    {"stem":"ਸੁਲਤਾਨ ਬਾਹੂ ਦੇ ‘ਅਲਿਫ਼ ਅੱਲਾ’ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੇ ਕਲਾਮ ਵਿੱਚ ਮੁਰਸ਼ਦ ਮਨ ਵਿੱਚ ਕਿਹੜੀ ਬੂਟੀ ਲਾਉਂਦਾ ਹੈ?","options":["ਤੁਲਸੀ","ਮਹਿੰਦੀ","ਚੰਬਾ","ਗੁਲਾਬ"],"explanation":"ਚੰਬੇ ਦੀ ਫੈਲਦੀ ਸੁਗੰਧ ਮਨ ਵਿੱਚ ਵਧਦੇ ਰੱਬੀ ਪਿਆਰ ਦਾ ਪ੍ਰਤੀਕ ਹੈ।"}),
  // https://www.punjabi-kavita.com/PunjabiPoetrySultanBahu.php
  G("PGK-001-GAP-881","sufi","Easy",2,
    {"stem":"Which word repeatedly closes lines in Sultan Bahu’s Punjabi poetry?","options":["Sai","Ni","Hu","Mahi"],"explanation":"The repeated Hu gives many of Bahu’s verses a distinctive rhythm."},
    {"stem":"सुल्तान बाहू के पंजाबी काव्य में पंक्तियों के अंत में कौन-सा शब्द बार-बार आता है?","options":["साईं","नी","हू","माही"],"explanation":"‘हू’ की टेक से बाहू की अनेक रचनाओं को खास लय मिलती है।"},
    {"stem":"ਸੁਲਤਾਨ ਬਾਹੂ ਦੇ ਪੰਜਾਬੀ ਕਲਾਮ ਵਿੱਚ ਤੁਕਾਂ ਦੇ ਅੰਤ ਉੱਤੇ ਕਿਹੜਾ ਸ਼ਬਦ ਵਾਰ-ਵਾਰ ਆਉਂਦਾ ਹੈ?","options":["ਸਾਈਂ","ਨੀ","ਹੂ","ਮਾਹੀ"],"explanation":"‘ਹੂ’ ਦੀ ਟੇਕ ਬਾਹੂ ਦੀਆਂ ਕਈ ਰਚਨਾਵਾਂ ਨੂੰ ਖ਼ਾਸ ਲੈਅ ਦਿੰਦੀ ਹੈ।"}),
  // https://jhang.punjab.gov.pk/
  G("PGK-001-GAP-882","sufi","Hard",3,
    {"stem":"Where in Jhang district is Sultan Bahu’s shrine located?","options":["Chishtian","Kot Mithan","Uch Sharif","Garh Maharaja"],"explanation":"The shrine is at Garh Maharaja. Kot Mithan is the burial place of Khwaja Ghulam Farid."},
    {"stem":"झंग ज़िले में सुल्तान बाहू की दरगाह कहाँ है?","options":["चिश्तियाँ","कोट मिठन","उच शरीफ़","गढ़ महाराजा"],"explanation":"दरगाह गढ़ महाराजा में है। कोट मिठन में ख़्वाजा ग़ुलाम फ़रीद की मज़ार है।"},
    {"stem":"ਝੰਗ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਸੁਲਤਾਨ ਬਾਹੂ ਦੀ ਦਰਗਾਹ ਕਿੱਥੇ ਹੈ?","options":["ਚਿਸ਼ਤੀਆਂ","ਕੋਟ ਮਿੱਠਣ","ਉੱਚ ਸ਼ਰੀਫ਼","ਗੜ੍ਹ ਮਹਾਰਾਜਾ"],"explanation":"ਦਰਗਾਹ ਗੜ੍ਹ ਮਹਾਰਾਜਾ ਵਿੱਚ ਹੈ। ਕੋਟ ਮਿੱਠਣ ਵਿੱਚ ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ ਦੀ ਮਜ਼ਾਰ ਹੈ।"}),
  // https://auqaf.punjab.gov.pk/shrine-ghulam-farid-korejo
  G("PGK-001-GAP-883","sufi","Medium",1,
    {"stem":"Which nineteenth-century Sufi poet spent many years in Rohi, the Cholistan desert?","options":["Sultan Bahu","Khwaja Ghulam Farid","Bulleh Shah","Shah Hussain"],"explanation":"Khwaja Ghulam Farid spent part of his life in Rohi. Baba Farid of Pakpattan lived centuries earlier."},
    {"stem":"उन्नीसवीं शताब्दी के किस सूफ़ी कवि ने चोलिस्तान के रोही क्षेत्र में कई वर्ष बिताए?","options":["सुल्तान बाहू","ख़्वाजा ग़ुलाम फ़रीद","बुल्ले शाह","शाह हुसैन"],"explanation":"ख़्वाजा ग़ुलाम फ़रीद ने कई वर्ष रोही में बिताए। पाकपत्तन के बाबा फ़रीद उनसे कई सदियाँ पहले हुए थे।"},
    {"stem":"ਉੱਨੀਵੀਂ ਸਦੀ ਦੇ ਕਿਹੜੇ ਸੂਫ਼ੀ ਕਵੀ ਨੇ ਚੋਲਿਸਤਾਨ ਦੀ ਰੋਹੀ ਵਿੱਚ ਕਈ ਸਾਲ ਬਿਤਾਏ?","options":["ਸੁਲਤਾਨ ਬਾਹੂ","ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ","ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ","ਸ਼ਾਹ ਹੁਸੈਨ"],"explanation":"ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ ਨੇ ਕਈ ਸਾਲ ਰੋਹੀ ਵਿੱਚ ਬਿਤਾਏ। ਪਾਕਪਟਨ ਵਾਲੇ ਬਾਬਾ ਫ਼ਰੀਦ ਉਨ੍ਹਾਂ ਤੋਂ ਕਈ ਸਦੀਆਂ ਪਹਿਲਾਂ ਹੋਏ ਸਨ।"}),
  // https://www.punjabi-kavita.com/KhwajaGhulamFarid.php
  G("PGK-001-GAP-884","sufi","Medium",3,
    {"stem":"Which regional speech is especially prominent in the kafis of Khwaja Ghulam Farid’s Diwan-e-Farid?","options":["Pothohari","Majhi","Puadhi","Saraiki"],"explanation":"His Saraiki kafis draw on the speech of southern Punjab."},
    {"stem":"ख़्वाजा ग़ुलाम फ़रीद के दीवान-ए-फ़रीद की काफ़ियों में किस क्षेत्रीय भाषा का प्रमुख स्थान है?","options":["पोठोहारी","माझी","पुआधी","सराइकी"],"explanation":"उनकी सराइकी काफ़ियों में दक्षिणी पंजाब की बोलचाल की झलक मिलती है।"},
    {"stem":"ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ ਦੇ ਦੀਵਾਨ-ਏ-ਫ਼ਰੀਦ ਦੀਆਂ ਕਾਫ਼ੀਆਂ ਵਿੱਚ ਕਿਹੜੀ ਬੋਲੀ ਪ੍ਰਮੁੱਖ ਹੈ?","options":["ਪੋਠੋਹਾਰੀ","ਮਾਝੀ","ਪੁਆਧੀ","ਸਰਾਇਕੀ"],"explanation":"ਉਨ੍ਹਾਂ ਦੀਆਂ ਸਰਾਇਕੀ ਕਾਫ਼ੀਆਂ ਵਿੱਚ ਦੱਖਣੀ ਪੰਜਾਬ ਦੀ ਬੋਲਚਾਲ ਦੀ ਝਲਕ ਮਿਲਦੀ ਹੈ।"}),
  // https://auqaf.punjab.gov.pk/shrine-ghulam-farid-korejo
  G("PGK-001-GAP-885","sufi","Hard",1,
    {"stem":"To which branch of the Sufi tradition did Khwaja Ghulam Farid belong?","options":["Sarwari-Qadiri","Chishti-Nizami","Chishti-Sabiri","Naqshbandi-Mujaddidi"],"explanation":"He belonged to the Nizami branch of the Chishti order."},
    {"stem":"ख़्वाजा ग़ुलाम फ़रीद सूफ़ी परंपरा की किस शाखा से थे?","options":["सरवरी-क़ादरी","चिश्ती-निज़ामी","चिश्ती-साबरी","नक़्शबंदी-मुजद्दिदी"],"explanation":"वे चिश्ती सिलसिले की निज़ामी शाखा से जुड़े थे।"},
    {"stem":"ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ ਸੂਫ਼ੀ ਪਰੰਪਰਾ ਦੀ ਕਿਹੜੀ ਸ਼ਾਖਾ ਨਾਲ ਜੁੜੇ ਸਨ?","options":["ਸਰਵਰੀ-ਕਾਦਰੀ","ਚਿਸ਼ਤੀ-ਨਿਜ਼ਾਮੀ","ਚਿਸ਼ਤੀ-ਸਾਬਰੀ","ਨਕਸ਼ਬੰਦੀ-ਮੁਜੱਦਿਦੀ"],"explanation":"ਉਹ ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਦੀ ਨਿਜ਼ਾਮੀ ਸ਼ਾਖਾ ਨਾਲ ਜੁੜੇ ਸਨ।"}),
  // https://auqaf.punjab.gov.pk/shrine-ghulam-farid-korejo
  G("PGK-001-GAP-886","sufi","Medium",2,
    {"stem":"Which poet is correctly paired with the location of his shrine?","options":["Sultan Bahu – Kasur","Bulleh Shah – Pakpattan","Khwaja Ghulam Farid – Kot Mithan","Shah Hussain – Garh Maharaja"],"explanation":"Khwaja Ghulam Farid was buried at Kot Mithan. Bahu’s shrine is at Garh Maharaja, Bulleh Shah’s at Kasur and Shah Hussain’s at Lahore."},
    {"stem":"किस कवि का उसकी दरगाह के स्थान से सही मिलान किया गया है?","options":["सुल्तान बाहू – कसूर","बुल्ले शाह – पाकपत्तन","ख़्वाजा ग़ुलाम फ़रीद – कोट मिठन","शाह हुसैन – गढ़ महाराजा"],"explanation":"ख़्वाजा ग़ुलाम फ़रीद की मज़ार कोट मिठन में है। बाहू की दरगाह गढ़ महाराजा, बुल्ले शाह की कसूर और शाह हुसैन की लाहौर में है।"},
    {"stem":"ਕਿਹੜੇ ਕਵੀ ਦਾ ਉਸ ਦੀ ਦਰਗਾਹ ਵਾਲੀ ਥਾਂ ਨਾਲ ਸਹੀ ਮੇਲ ਹੈ?","options":["ਸੁਲਤਾਨ ਬਾਹੂ – ਕਸੂਰ","ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ – ਪਾਕਪਟਨ","ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ – ਕੋਟ ਮਿੱਠਣ","ਸ਼ਾਹ ਹੁਸੈਨ – ਗੜ੍ਹ ਮਹਾਰਾਜਾ"],"explanation":"ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ ਦੀ ਮਜ਼ਾਰ ਕੋਟ ਮਿੱਠਣ ਵਿੱਚ ਹੈ। ਬਾਹੂ ਦੀ ਗੜ੍ਹ ਮਹਾਰਾਜਾ, ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਦੀ ਕਸੂਰ ਤੇ ਸ਼ਾਹ ਹੁਸੈਨ ਦੀ ਲਾਹੌਰ ਵਿੱਚ ਹੈ।"}),
  // https://www.iranicaonline.org/articles/hojviri-abul-hasan-ali/
  G("PGK-001-GAP-887","sufi","Medium",1,
    {"stem":"Which sequence places these Sufis in chronological order, earliest first?","options":["Bulleh Shah → Baba Farid → Hujwiri","Hujwiri → Baba Farid → Bulleh Shah","Baba Farid → Hujwiri → Bulleh Shah","Hujwiri → Bulleh Shah → Baba Farid"],"explanation":"Hujwiri lived in the eleventh century, Baba Farid in the twelfth and thirteenth, and Bulleh Shah in the Mughal period."},
    {"stem":"इन सूफ़ियों का सही कालक्रम कौन-सा है?","options":["बुल्ले शाह → बाबा फ़रीद → हुजवेरी","हुजवेरी → बाबा फ़रीद → बुल्ले शाह","बाबा फ़रीद → हुजवेरी → बुल्ले शाह","हुजवेरी → बुल्ले शाह → बाबा फ़रीद"],"explanation":"हुजवेरी ग्यारहवीं सदी में, बाबा फ़रीद बारहवीं और तेरहवीं सदी में और बुल्ले शाह मुग़ल काल में हुए।"},
    {"stem":"ਇਨ੍ਹਾਂ ਸੂਫ਼ੀਆਂ ਦਾ ਸਮੇਂ ਅਨੁਸਾਰ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?","options":["ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ → ਬਾਬਾ ਫ਼ਰੀਦ → ਹੁਜਵੇਰੀ","ਹੁਜਵੇਰੀ → ਬਾਬਾ ਫ਼ਰੀਦ → ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ","ਬਾਬਾ ਫ਼ਰੀਦ → ਹੁਜਵੇਰੀ → ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ","ਹੁਜਵੇਰੀ → ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ → ਬਾਬਾ ਫ਼ਰੀਦ"],"explanation":"ਹੁਜਵੇਰੀ ਗਿਆਰ੍ਹਵੀਂ ਸਦੀ ਵਿੱਚ, ਬਾਬਾ ਫ਼ਰੀਦ ਬਾਰ੍ਹਵੀਂ ਤੇ ਤੇਰ੍ਹਵੀਂ ਸਦੀ ਵਿੱਚ ਅਤੇ ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਮੁਗ਼ਲ ਕਾਲ ਵਿੱਚ ਹੋਏ।"}),
  // https://www.iranicaonline.org/articles/abu-eshaq-sami-kaja-founder-and-eminent-early-saint-of-the-cesti-selsela-3rd-4th-9th-10th-century/ | https://www.iranicaonline.org/articles/ajmer-amer-from-skt/
  G("PGK-001-GAP-888","sufiCentres","Easy",0,
    {"stem":"Which early Sufi master settled at Chisht and adopted the name Chishti?","options":["Abu Ishaq Shami","Abu Najib Suhrawardi","Bahauddin Naqshband","Abdul Qadir Jilani"],"explanation":"Abu Ishaq Shami laid the foundations of the order at Chisht. Muinuddin spread it in India much later."},
    {"stem":"किस आरंभिक सूफ़ी संत ने चिश्त में बसकर चिश्ती नाम अपनाया?","options":["अबू इसहाक़ शामी","अबू नजीब सुहरावर्दी","बहाउद्दीन नक़्शबंद","अब्दुल क़ादिर जीलानी"],"explanation":"अबू इसहाक़ शामी ने चिश्त में सिलसिले की नींव रखी। भारत में इसका प्रसार बहुत बाद में मुईनुद्दीन ने किया।"},
    {"stem":"ਕਿਹੜੇ ਸੂਫ਼ੀ ਸੰਤ ਨੇ ਚਿਸ਼ਤ ਵਿੱਚ ਵਸ ਕੇ ਆਪਣੇ ਨਾਂ ਨਾਲ ਚਿਸ਼ਤੀ ਲਾਉਣਾ ਸ਼ੁਰੂ ਕੀਤਾ?","options":["ਅਬੂ ਇਸਹਾਕ ਸ਼ਾਮੀ","ਅਬੂ ਨਜੀਬ ਸੁਹਰਾਵਰਦੀ","ਬਹਾਉੱਦੀਨ ਨਕਸ਼ਬੰਦ","ਅਬਦੁਲ ਕਾਦਰ ਜੀਲਾਨੀ"],"explanation":"ਅਬੂ ਇਸਹਾਕ ਸ਼ਾਮੀ ਨੇ ਚਿਸ਼ਤ ਵਿੱਚ ਸਿਲਸਿਲੇ ਦੀ ਨੀਂਹ ਰੱਖੀ। ਭਾਰਤ ਵਿੱਚ ਇਸ ਦਾ ਪ੍ਰਚਾਰ ਬਹੁਤ ਬਾਅਦ ਵਿੱਚ ਮੁਈਨੁੱਦੀਨ ਨੇ ਕੀਤਾ।"}),
  // https://www.iranicaonline.org/articles/abu-eshaq-sami-kaja-founder-and-eminent-early-saint-of-the-cesti-selsela-3rd-4th-9th-10th-century/
  G("PGK-001-GAP-889","sufiCentres","Medium",2,
    {"stem":"The town of Chisht, which gave the Chishti order its name, was near which city?","options":["Bukhara","Baghdad","Herat","Ghazni"],"explanation":"Chisht lay near Herat. Ajmer later became a major Indian centre of the order."},
    {"stem":"चिश्ती सिलसिले का नाम जिस चिश्त कस्बे पर पड़ा, वह किस शहर के पास था?","options":["बुख़ारा","बग़दाद","हेरात","ग़ज़नी"],"explanation":"चिश्त हेरात के पास था। बाद में अजमेर भारत में इस सिलसिले का प्रमुख केंद्र बना।"},
    {"stem":"ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਦਾ ਨਾਂ ਜਿਸ ਚਿਸ਼ਤ ਕਸਬੇ ਤੋਂ ਪਿਆ, ਉਹ ਕਿਹੜੇ ਸ਼ਹਿਰ ਨੇੜੇ ਸੀ?","options":["ਬੁਖ਼ਾਰਾ","ਬਗ਼ਦਾਦ","ਹਿਰਾਤ","ਗ਼ਜ਼ਨੀ"],"explanation":"ਚਿਸ਼ਤ ਹਿਰਾਤ ਨੇੜੇ ਸੀ। ਬਾਅਦ ਵਿੱਚ ਅਜਮੇਰ ਭਾਰਤ ਵਿੱਚ ਇਸ ਸਿਲਸਿਲੇ ਦਾ ਵੱਡਾ ਕੇਂਦਰ ਬਣਿਆ।"}),
  // https://www.iranicaonline.org/articles/abu-eshaq-sami-kaja-founder-and-eminent-early-saint-of-the-cesti-selsela-3rd-4th-9th-10th-century/
  G("PGK-001-GAP-890","sufiCentres","Hard",1,
    {"stem":"Who directed Abu Ishaq Shami to leave Baghdad for Chisht?","options":["Abdal Chishti","Mimshad Dinawari","Usman Harwani","Bakhtiyar Kaki"],"explanation":"His teacher Mimshad Dinawari sent him to guide the people of Chisht."},
    {"stem":"अबू इसहाक़ शामी को बग़दाद से चिश्त जाने का निर्देश किसने दिया?","options":["अब्दाल चिश्ती","मिमशाद दीनवरी","उस्मान हारूनी","बख़्तियार काकी"],"explanation":"उनके गुरु मिमशाद दीनवरी ने उन्हें चिश्त के लोगों को शिक्षा देने भेजा।"},
    {"stem":"ਅਬੂ ਇਸਹਾਕ ਸ਼ਾਮੀ ਨੂੰ ਬਗ਼ਦਾਦ ਤੋਂ ਚਿਸ਼ਤ ਜਾਣ ਲਈ ਕਿਸ ਨੇ ਆਖਿਆ?","options":["ਅਬਦਾਲ ਚਿਸ਼ਤੀ","ਮਿਮਸ਼ਾਦ ਦੀਨਵਰੀ","ਉਸਮਾਨ ਹਾਰੂਨੀ","ਬਖ਼ਤਿਆਰ ਕਾਕੀ"],"explanation":"ਉਨ੍ਹਾਂ ਦੇ ਮੁਰਸ਼ਦ ਮਿਮਸ਼ਾਦ ਦੀਨਵਰੀ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ ਚਿਸ਼ਤ ਦੇ ਲੋਕਾਂ ਨੂੰ ਸਿੱਖਿਆ ਦੇਣ ਲਈ ਭੇਜਿਆ।"}),
  // https://www.iranicaonline.org/articles/ajmer-amer-from-skt/
  G("PGK-001-GAP-891","sufiCentres","Easy",0,
    {"stem":"Which saint made Ajmer a centre for the spread of the Chishti order in India?","options":["Muinuddin Chishti","Bandagi Muhammad Ghaus","Baqi Billah","Bahauddin Zakariya"],"explanation":"Muinuddin Chishti taught at Ajmer. His shrine there became a major pilgrimage site."},
    {"stem":"किस संत ने भारत में चिश्ती सिलसिले के प्रसार के लिए अजमेर को अपना केंद्र बनाया?","options":["मुईनुद्दीन चिश्ती","बंदगी मुहम्मद ग़ौस","बाक़ी बिल्लाह","बहाउद्दीन ज़करिया"],"explanation":"मुईनुद्दीन चिश्ती ने अजमेर में शिक्षा दी। वहाँ उनकी दरगाह एक प्रमुख तीर्थ बन गई।"},
    {"stem":"ਕਿਸ ਸੰਤ ਨੇ ਭਾਰਤ ਵਿੱਚ ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਦੇ ਪ੍ਰਚਾਰ ਲਈ ਅਜਮੇਰ ਨੂੰ ਆਪਣਾ ਕੇਂਦਰ ਬਣਾਇਆ?","options":["ਮੁਈਨੁੱਦੀਨ ਚਿਸ਼ਤੀ","ਬੰਦਗੀ ਮੁਹੰਮਦ ਗ਼ੌਸ","ਬਾਕੀ ਬਿੱਲਾਹ","ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ"],"explanation":"ਮੁਈਨੁੱਦੀਨ ਚਿਸ਼ਤੀ ਨੇ ਅਜਮੇਰ ਵਿੱਚ ਸਿੱਖਿਆ ਦਿੱਤੀ। ਉੱਥੇ ਉਨ੍ਹਾਂ ਦੀ ਦਰਗਾਹ ਉੱਤੇ ਵੱਡੀ ਗਿਣਤੀ ਵਿੱਚ ਸ਼ਰਧਾਲੂ ਆਉਣ ਲੱਗੇ।"}),
  // https://www.iranicaonline.org/articles/cestiya/ | https://www.iranicaonline.org/articles/abd-al-rahman-cesti-17th-century-mughal-saint-and-biographer/
  G("PGK-001-GAP-892","sufiCentres","Medium",0,
    {"stem":"Which two branches both belong to the Chishti order?","options":["Nizami and Sabiri","Nizami and Mujaddidi","Mujaddidi and Sarwari","Sabiri and Sarwari"],"explanation":"The Nizami line takes its name from Nizamuddin Auliya and the Sabiri line from Alauddin Sabir."},
    {"stem":"कौन-सी दोनों शाखाएँ चिश्ती सिलसिले की हैं?","options":["निज़ामी और साबरी","निज़ामी और मुजद्दिदी","मुजद्दिदी और सरवरी","साबरी और सरवरी"],"explanation":"निज़ामी शाखा का नाम निज़ामुद्दीन औलिया और साबरी का नाम अलाउद्दीन साबिर से पड़ा।"},
    {"stem":"ਕਿਹੜੀਆਂ ਦੋਵੇਂ ਸ਼ਾਖਾਵਾਂ ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਦੀਆਂ ਹਨ?","options":["ਨਿਜ਼ਾਮੀ ਤੇ ਸਾਬਰੀ","ਨਿਜ਼ਾਮੀ ਤੇ ਮੁਜੱਦਿਦੀ","ਮੁਜੱਦਿਦੀ ਤੇ ਸਰਵਰੀ","ਸਾਬਰੀ ਤੇ ਸਰਵਰੀ"],"explanation":"ਨਿਜ਼ਾਮੀ ਸ਼ਾਖਾ ਦਾ ਨਾਂ ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ ਤੋਂ ਤੇ ਸਾਬਰੀ ਦਾ ਨਾਂ ਅਲਾਉੱਦੀਨ ਸਾਬਿਰ ਤੋਂ ਪਿਆ।"}),
  // https://www.iranicaonline.org/articles/abd-al-rahman-cesti-17th-century-mughal-saint-and-biographer/
  G("PGK-001-GAP-893","sufiCentres","Medium",2,
    {"stem":"Where did the Sabiri branch of the Chishti order take root under Alauddin Sabir?","options":["Ghiyaspur","Taunsa","Kalyar","Hansi"],"explanation":"Kalyar was the seat of Alauddin Sabir, also known as Sabir Pak."},
    {"stem":"अलाउद्दीन साबिर के समय चिश्ती सिलसिले की साबरी शाखा का आरंभ कहाँ हुआ?","options":["ग़ियासपुर","तौंसा","कलियर","हांसी"],"explanation":"कलियर अलाउद्दीन साबिर का केंद्र था। उन्हें साबिर पाक भी कहा जाता है।"},
    {"stem":"ਅਲਾਉੱਦੀਨ ਸਾਬਿਰ ਵੇਲੇ ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਦੀ ਸਾਬਰੀ ਸ਼ਾਖਾ ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਹੋਈ?","options":["ਗਿਆਸਪੁਰ","ਤੌਂਸਾ","ਕਲਿਅਰ","ਹਾਂਸੀ"],"explanation":"ਕਲਿਅਰ ਅਲਾਉੱਦੀਨ ਸਾਬਿਰ ਦਾ ਕੇਂਦਰ ਸੀ। ਉਨ੍ਹਾਂ ਨੂੰ ਸਾਬਿਰ ਪਾਕ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"}),
  // https://www.iranicaonline.org/articles/amir-kosrow-poet/
  G("PGK-001-GAP-894","sufiCentres","Easy",2,
    {"stem":"Which Chishti saint of Delhi was the spiritual guide of the poet Amir Khusrau?","options":["Nasiruddin Mahmud","Alauddin Sabir","Nizamuddin Auliya","Salim Chishti"],"explanation":"Amir Khusrau attended Nizamuddin Auliya’s gatherings and dedicated poems to him."},
    {"stem":"दिल्ली के कौन-से चिश्ती संत कवि अमीर ख़ुसरो के गुरु थे?","options":["नसीरुद्दीन महमूद","अलाउद्दीन साबिर","निज़ामुद्दीन औलिया","सलीम चिश्ती"],"explanation":"अमीर ख़ुसरो निज़ामुद्दीन औलिया की सभाओं में जाते थे और उन्होंने अपने गुरु को कई कविताएँ समर्पित कीं।"},
    {"stem":"ਦਿੱਲੀ ਦੇ ਕਿਹੜੇ ਚਿਸ਼ਤੀ ਸੰਤ ਕਵੀ ਅਮੀਰ ਖ਼ੁਸਰੋ ਦੇ ਮੁਰਸ਼ਦ ਸਨ?","options":["ਨਸੀਰੁੱਦੀਨ ਮਹਿਮੂਦ","ਅਲਾਉੱਦੀਨ ਸਾਬਿਰ","ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ","ਸਲੀਮ ਚਿਸ਼ਤੀ"],"explanation":"ਅਮੀਰ ਖ਼ੁਸਰੋ ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ ਦੀਆਂ ਮਹਿਫ਼ਲਾਂ ਵਿੱਚ ਜਾਂਦੇ ਸਨ। ਉਨ੍ਹਾਂ ਨੇ ਕਈ ਕਵਿਤਾਵਾਂ ਆਪਣੇ ਮੁਰਸ਼ਦ ਨੂੰ ਸਮਰਪਿਤ ਕੀਤੀਆਂ।"}),
  // https://www.iranicaonline.org/articles/cestiya/
  G("PGK-001-GAP-895","sufiCentres","Medium",2,
    {"stem":"Which disciple of Nizamuddin Auliya was known as Chiragh-e-Delhi?","options":["Nizamuddin Auliya","Salim Chishti","Nasiruddin Mahmud","Alauddin Sabir"],"explanation":"Nasiruddin Mahmud continued his teacher’s Chishti tradition in Delhi."},
    {"stem":"निज़ामुद्दीन औलिया के किस शिष्य को चिराग़-ए-दिल्ली कहा जाता था?","options":["निज़ामुद्दीन औलिया","सलीम चिश्ती","नसीरुद्दीन महमूद","अलाउद्दीन साबिर"],"explanation":"नसीरुद्दीन महमूद ने दिल्ली में अपने गुरु की चिश्ती परंपरा आगे बढ़ाई।"},
    {"stem":"ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ ਦੇ ਕਿਹੜੇ ਮੁਰੀਦ ਨੂੰ ਚਿਰਾਗ਼-ਏ-ਦਿੱਲੀ ਕਿਹਾ ਜਾਂਦਾ ਸੀ?","options":["ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ","ਸਲੀਮ ਚਿਸ਼ਤੀ","ਨਸੀਰੁੱਦੀਨ ਮਹਿਮੂਦ","ਅਲਾਉੱਦੀਨ ਸਾਬਿਰ"],"explanation":"ਨਸੀਰੁੱਦੀਨ ਮਹਿਮੂਦ ਨੇ ਦਿੱਲੀ ਵਿੱਚ ਆਪਣੇ ਮੁਰਸ਼ਦ ਦੀ ਚਿਸ਼ਤੀ ਪਰੰਪਰਾ ਅੱਗੇ ਤੋਰੀ।"}),
  // https://www.iranicaonline.org/articles/cestiya/
  G("PGK-001-GAP-896","sufiCentres","Hard",0,
    {"stem":"At which town near Dera Ghazi Khan did Shah Muhammad Sulaiman spread the Chishti-Nizami tradition?","options":["Taunsa","Hansi","Ghiyaspur","Kalyar"],"explanation":"Taunsa became a centre of the Nizami branch as it spread westwards through Punjab."},
    {"stem":"डेरा ग़ाज़ी ख़ान के पास किस कस्बे में शाह मुहम्मद सुलेमान ने चिश्ती-निज़ामी परंपरा का प्रसार किया?","options":["तौंसा","हांसी","ग़ियासपुर","कलियर"],"explanation":"पंजाब में पश्चिम की ओर फैलती निज़ामी शाखा का एक केंद्र तौंसा बना।"},
    {"stem":"ਡੇਰਾ ਗ਼ਾਜ਼ੀ ਖ਼ਾਨ ਨੇੜੇ ਕਿਹੜੇ ਕਸਬੇ ਵਿੱਚ ਸ਼ਾਹ ਮੁਹੰਮਦ ਸੁਲੇਮਾਨ ਨੇ ਚਿਸ਼ਤੀ-ਨਿਜ਼ਾਮੀ ਪਰੰਪਰਾ ਦਾ ਪ੍ਰਚਾਰ ਕੀਤਾ?","options":["ਤੌਂਸਾ","ਹਾਂਸੀ","ਗਿਆਸਪੁਰ","ਕਲਿਅਰ"],"explanation":"ਪੰਜਾਬ ਵਿੱਚ ਪੱਛਮ ਵੱਲ ਫੈਲਦੀ ਨਿਜ਼ਾਮੀ ਸ਼ਾਖਾ ਦਾ ਇੱਕ ਕੇਂਦਰ ਤੌਂਸਾ ਬਣਿਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/116362/1/Unit-10.pdf#page=8
  G("PGK-001-GAP-897","sufiCentres","Hard",1,
    {"stem":"Which Delhi Sultan offered a land grant that Nizamuddin Auliya declined?","options":["Muhammad bin Tughlaq","Jalaluddin Khalji","Alauddin Khalji","Balban"],"explanation":"Nizamuddin declined Jalaluddin Khalji’s offer and kept his distance from the court."},
    {"stem":"दिल्ली के किस सुल्तान ने निज़ामुद्दीन औलिया को भूमि देने की पेशकश की जिसे उन्होंने ठुकरा दिया?","options":["मुहम्मद बिन तुग़लक़","जलालुद्दीन ख़िलजी","अलाउद्दीन ख़िलजी","बलबन"],"explanation":"निज़ामुद्दीन ने जलालुद्दीन ख़िलजी का प्रस्ताव ठुकराया और दरबार से दूरी रखी।"},
    {"stem":"ਦਿੱਲੀ ਦੇ ਕਿਹੜੇ ਸੁਲਤਾਨ ਵੱਲੋਂ ਜ਼ਮੀਨ ਦੇਣ ਦੀ ਪੇਸ਼ਕਸ਼ ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ ਨੇ ਠੁਕਰਾ ਦਿੱਤੀ?","options":["ਮੁਹੰਮਦ ਬਿਨ ਤੁਗ਼ਲਕ","ਜਲਾਲੁੱਦੀਨ ਖ਼ਿਲਜੀ","ਅਲਾਉੱਦੀਨ ਖ਼ਿਲਜੀ","ਬਲਬਨ"],"explanation":"ਨਿਜ਼ਾਮੁੱਦੀਨ ਨੇ ਜਲਾਲੁੱਦੀਨ ਖ਼ਿਲਜੀ ਦੀ ਪੇਸ਼ਕਸ਼ ਠੁਕਰਾਈ ਤੇ ਦਰਬਾਰ ਤੋਂ ਦੂਰੀ ਰੱਖੀ।"}),
  // https://asi.gov.in/pages/WorldHeritageFatehpurSikri
  G("PGK-001-GAP-898","sufiCentres","Easy",3,
    {"stem":"Which Sufi saint did Akbar honour by moving his court to Sikri?","options":["Nizamuddin Auliya","Alauddin Sabir","Nasiruddin Mahmud","Salim Chishti"],"explanation":"Sheikh Salim Chishti lived at Sikri. Akbar also named his son Salim after him."},
    {"stem":"अकबर ने किस सूफ़ी संत के सम्मान में अपना दरबार सीकरी स्थानांतरित किया?","options":["निज़ामुद्दीन औलिया","अलाउद्दीन साबिर","नसीरुद्दीन महमूद","सलीम चिश्ती"],"explanation":"शेख़ सलीम चिश्ती सीकरी में रहते थे। अकबर ने उन्हीं के नाम पर अपने बेटे का नाम सलीम रखा।"},
    {"stem":"ਅਕਬਰ ਨੇ ਕਿਹੜੇ ਸੂਫ਼ੀ ਸੰਤ ਦੇ ਸਤਿਕਾਰ ਵਜੋਂ ਆਪਣਾ ਦਰਬਾਰ ਸੀਕਰੀ ਲਿਆਂਦਾ?","options":["ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ","ਅਲਾਉੱਦੀਨ ਸਾਬਿਰ","ਨਸੀਰੁੱਦੀਨ ਮਹਿਮੂਦ","ਸਲੀਮ ਚਿਸ਼ਤੀ"],"explanation":"ਸ਼ੇਖ਼ ਸਲੀਮ ਚਿਸ਼ਤੀ ਸੀਕਰੀ ਵਿੱਚ ਰਹਿੰਦੇ ਸਨ। ਅਕਬਰ ਨੇ ਉਨ੍ਹਾਂ ਦੇ ਨਾਂ ਉੱਤੇ ਆਪਣੇ ਪੁੱਤਰ ਦਾ ਨਾਂ ਸਲੀਮ ਰੱਖਿਆ।"}),
  // https://www.iranicaonline.org/articles/cestiya/
  G("PGK-001-GAP-899","sufiCentres","Hard",1,
    {"stem":"Who reorganised the Nizami branch of the Chishti order in Delhi around the turn of the eighteenth century?","options":["Mian Mir","Shah Kalimullah","Shah Inayat","Baqi Billah"],"explanation":"Shah Kalimullah Jahanabadi brought the branch’s scattered centres under a common organisation."},
    {"stem":"सत्रहवीं सदी के अंत और अठारहवीं सदी के आरंभ में दिल्ली में चिश्ती सिलसिले की निज़ामी शाखा को किसने फिर से संगठित किया?","options":["मियाँ मीर","शाह कलीमुल्लाह","शाह इनायत","बाक़ी बिल्लाह"],"explanation":"शाह कलीमुल्लाह जहाँनाबादी ने अलग-अलग केंद्रों को एक संगठन में जोड़ा।"},
    {"stem":"ਸਤਾਰ੍ਹਵੀਂ ਸਦੀ ਦੇ ਅਖ਼ੀਰ ਤੇ ਅਠਾਰ੍ਹਵੀਂ ਸਦੀ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਦਿੱਲੀ ਵਿੱਚ ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਦੀ ਨਿਜ਼ਾਮੀ ਸ਼ਾਖਾ ਨੂੰ ਕਿਸ ਨੇ ਮੁੜ ਜਥੇਬੰਦ ਕੀਤਾ?","options":["ਮੀਆਂ ਮੀਰ","ਸ਼ਾਹ ਕਲੀਮੁੱਲਾ","ਸ਼ਾਹ ਇਨਾਇਤ","ਬਾਕੀ ਬਿੱਲਾਹ"],"explanation":"ਸ਼ਾਹ ਕਲੀਮੁੱਲਾ ਜਹਾਨਾਬਾਦੀ ਨੇ ਵੱਖ-ਵੱਖ ਕੇਂਦਰਾਂ ਨੂੰ ਇੱਕ ਜਥੇਬੰਦੀ ਹੇਠ ਲਿਆਂਦਾ।"}),
  // https://www.iranicaonline.org/articles/awaref-al-maaref-kind-gifts-of-mystic-knowledge-a-classic-work-on-sufism-by-sehab-al-din-abu-hafs-omar-b/
  G("PGK-001-GAP-900","sufiCentres","Medium",1,
    {"stem":"How was Abu Najib Suhrawardi related to Shihabuddin Umar Suhrawardi?","options":["Elder brother and disciple","Paternal uncle and teacher","Son and successor","Father and teacher"],"explanation":"Abu Najib was Umar’s paternal uncle and spiritual guide. Umar carried his teachings forward."},
    {"stem":"अबू नजीब सुहरावर्दी का शिहाबुद्दीन उमर सुहरावर्दी से क्या रिश्ता था?","options":["बड़े भाई और शिष्य","चाचा और गुरु","पुत्र और उत्तराधिकारी","पिता और गुरु"],"explanation":"अबू नजीब उमर के चाचा और गुरु थे। उमर ने उनकी शिक्षा आगे बढ़ाई।"},
    {"stem":"ਅਬੂ ਨਜੀਬ ਸੁਹਰਾਵਰਦੀ ਦਾ ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਸੁਹਰਾਵਰਦੀ ਨਾਲ ਕੀ ਰਿਸ਼ਤਾ ਸੀ?","options":["ਵੱਡਾ ਭਰਾ ਤੇ ਮੁਰੀਦ","ਚਾਚਾ ਤੇ ਮੁਰਸ਼ਦ","ਪੁੱਤਰ ਤੇ ਉੱਤਰਾਧਿਕਾਰੀ","ਪਿਤਾ ਤੇ ਮੁਰਸ਼ਦ"],"explanation":"ਅਬੂ ਨਜੀਬ ਉਮਰ ਦੇ ਚਾਚਾ ਤੇ ਮੁਰਸ਼ਦ ਸਨ। ਉਮਰ ਨੇ ਉਨ੍ਹਾਂ ਦੀ ਸਿੱਖਿਆ ਅੱਗੇ ਤੋਰੀ।"}),
  // https://www.iranicaonline.org/articles/awaref-al-maaref-kind-gifts-of-mystic-knowledge-a-classic-work-on-sufism-by-sehab-al-din-abu-hafs-omar-b/ | https://egyankosh.ac.in/bitstream/123456789/116362/1/Unit-10.pdf#page=8
  G("PGK-001-GAP-901","sufiCentres","Medium",3,
    {"stem":"Who laid the foundations of the Suhrawardi order before Shihabuddin Umar expanded it in Baghdad?","options":["Bahauddin Zakariya","Shihabuddin Umar Suhrawardi","Shah Rukn-e-Alam","Abu Najib Suhrawardi"],"explanation":"Abu Najib founded the order. Its later centre in Multan developed under Bahauddin Zakariya."},
    {"stem":"बग़दाद में शिहाबुद्दीन उमर के नेतृत्व में सुहरावर्दी सिलसिले का विस्तार होने से पहले इसकी नींव किसने रखी थी?","options":["बहाउद्दीन ज़करिया","शिहाबुद्दीन उमर सुहरावर्दी","शाह रुक्न-ए-आलम","अबू नजीब सुहरावर्दी"],"explanation":"अबू नजीब ने सिलसिले की नींव रखी। बाद में मुल्तान का केंद्र बहाउद्दीन ज़करिया ने विकसित किया।"},
    {"stem":"ਬਗ਼ਦਾਦ ਵਿੱਚ ਸੁਹਰਾਵਰਦੀ ਸਿਲਸਿਲੇ ਨੂੰ ਅੱਗੇ ਤੋਰਨ ਵਾਲੇ ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਤੋਂ ਪਹਿਲਾਂ ਇਸ ਦੀ ਨੀਂਹ ਕਿਸ ਨੇ ਰੱਖੀ ਸੀ?","options":["ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ","ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਸੁਹਰਾਵਰਦੀ","ਸ਼ਾਹ ਰੁਕਨ-ਏ-ਆਲਮ","ਅਬੂ ਨਜੀਬ ਸੁਹਰਾਵਰਦੀ"],"explanation":"ਅਬੂ ਨਜੀਬ ਨੇ ਸਿਲਸਿਲੇ ਦੀ ਨੀਂਹ ਰੱਖੀ। ਮਗਰੋਂ ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਨੇ ਮੁਲਤਾਨ ਨੂੰ ਇਸ ਦਾ ਕੇਂਦਰ ਬਣਾਇਆ।"}),
  // https://www.iranicaonline.org/articles/awaref-al-maaref-kind-gifts-of-mystic-knowledge-a-classic-work-on-sufism-by-sehab-al-din-abu-hafs-omar-b/
  G("PGK-001-GAP-902","sufiCentres","Medium",3,
    {"stem":"Who wrote the Sufi manual Awarif al-Maarif?","options":["Shah Rukn-e-Alam","Abu Najib Suhrawardi","Bahauddin Zakariya","Shihabuddin Umar Suhrawardi"],"explanation":"Shihabuddin Umar Suhrawardi wrote this guide to Sufi life and practice."},
    {"stem":"सूफ़ी साधना पर अवारिफ़-उल-मआरिफ़ किसने लिखा?","options":["शाह रुक्न-ए-आलम","अबू नजीब सुहरावर्दी","बहाउद्दीन ज़करिया","शिहाबुद्दीन उमर सुहरावर्दी"],"explanation":"शिहाबुद्दीन उमर सुहरावर्दी ने इसमें सूफ़ियों के जीवन और साधना की चर्चा की।"},
    {"stem":"ਸੂਫ਼ੀ ਸਾਧਨਾ ਬਾਰੇ ਅਵਾਰਿਫ਼-ਉਲ-ਮਆਰਿਫ਼ ਕਿਸ ਨੇ ਲਿਖੀ?","options":["ਸ਼ਾਹ ਰੁਕਨ-ਏ-ਆਲਮ","ਅਬੂ ਨਜੀਬ ਸੁਹਰਾਵਰਦੀ","ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ","ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਸੁਹਰਾਵਰਦੀ"],"explanation":"ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਸੁਹਰਾਵਰਦੀ ਨੇ ਇਸ ਕਿਤਾਬ ਵਿੱਚ ਸੂਫ਼ੀਆਂ ਦੇ ਜੀਵਨ ਅਤੇ ਸਾਧਨਾ ਬਾਰੇ ਲਿਖਿਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/116362/1/Unit-10.pdf#page=8
  G("PGK-001-GAP-903","sufiCentres","Medium",2,
    {"stem":"Whom did Bahauddin Zakariya support against Nasiruddin Qubacha in the struggle for Multan?","options":["Balban","Qutbuddin Aibak","Iltutmish","Nasiruddin Mahmud"],"explanation":"Zakariya backed Iltutmish. The Sultan of Delhi defeated Qubacha in 1228."},
    {"stem":"मुल्तान के संघर्ष में बहाउद्दीन ज़करिया ने नासिरुद्दीन क़ुबाचा के विरुद्ध किसका समर्थन किया?","options":["बलबन","क़ुतुबुद्दीन ऐबक","इल्तुतमिश","नासिरुद्दीन महमूद"],"explanation":"ज़करिया ने इल्तुतमिश का साथ दिया। दिल्ली के इस सुल्तान ने 1228 में क़ुबाचा को हराया।"},
    {"stem":"ਮੁਲਤਾਨ ਉੱਤੇ ਕਬਜ਼ੇ ਦੀ ਲੜਾਈ ਵਿੱਚ ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਨੇ ਨਾਸਿਰੁੱਦੀਨ ਕੁਬਾਚਾ ਵਿਰੁੱਧ ਕਿਸ ਦਾ ਸਾਥ ਦਿੱਤਾ?","options":["ਬਲਬਨ","ਕੁਤਬੁੱਦੀਨ ਐਬਕ","ਇਲਤੁਤਮਿਸ਼","ਨਾਸਿਰੁੱਦੀਨ ਮਹਿਮੂਦ"],"explanation":"ਜ਼ਕਰੀਆ ਨੇ ਇਲਤੁਤਮਿਸ਼ ਦਾ ਸਾਥ ਦਿੱਤਾ। ਦਿੱਲੀ ਦੇ ਇਸ ਸੁਲਤਾਨ ਨੇ 1228 ਵਿੱਚ ਕੁਬਾਚਾ ਨੂੰ ਹਰਾਇਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/116362/1/Unit-10.pdf#page=8
  G("PGK-001-GAP-904","sufiCentres","Hard",3,
    {"stem":"Which title did Iltutmish confer on Bahauddin Zakariya after defeating Qubacha?","options":["Qazi-ul-Quzat","Amir-ul-Umara","Sadr-us-Sudur","Shaikh-ul-Islam"],"explanation":"The title Shaikh-ul-Islam acknowledged Zakariya’s support in Multan."},
    {"stem":"क़ुबाचा पर विजय के बाद इल्तुतमिश ने बहाउद्दीन ज़करिया को कौन-सी उपाधि दी?","options":["क़ाज़ी-उल-क़ुज़ात","अमीर-उल-उमरा","सद्र-उस-सुदूर","शेख़-उल-इस्लाम"],"explanation":"मुल्तान में ज़करिया के समर्थन के लिए उन्हें शेख़-उल-इस्लाम की उपाधि मिली।"},
    {"stem":"ਕੁਬਾਚਾ ਨੂੰ ਹਰਾਉਣ ਮਗਰੋਂ ਇਲਤੁਤਮਿਸ਼ ਨੇ ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਨੂੰ ਕਿਹੜਾ ਖ਼ਿਤਾਬ ਦਿੱਤਾ?","options":["ਕਾਜ਼ੀ-ਉਲ-ਕੁਜ਼ਾਤ","ਅਮੀਰ-ਉਲ-ਉਮਰਾ","ਸਦਰ-ਉਸ-ਸੁਦੂਰ","ਸ਼ੇਖ਼-ਉਲ-ਇਸਲਾਮ"],"explanation":"ਮੁਲਤਾਨ ਵਿੱਚ ਸਾਥ ਦੇਣ ਬਦਲੇ ਜ਼ਕਰੀਆ ਨੂੰ ਸ਼ੇਖ਼-ਉਲ-ਇਸਲਾਮ ਦਾ ਖ਼ਿਤਾਬ ਮਿਲਿਆ।"}),
  // https://www.iranicaonline.org/articles/jalal-al-din-abul-qasem-tabrizi/
  G("PGK-001-GAP-905","sufiCentres","Hard",1,
    {"stem":"Which Suhrawardi saint travelled with Zakariya towards Multan and later settled in Bengal?","options":["Hamiduddin Nagauri","Jalaluddin Tabrizi","Fakhruddin Iraqi","Jamaluddin Hansavi"],"explanation":"Jalaluddin Tabrizi travelled east while Zakariya made Multan his centre."},
    {"stem":"कौन-से सुहरावर्दी संत ज़करिया के साथ मुल्तान की ओर रवाना हुए और बाद में बंगाल में बसे?","options":["हमीदुद्दीन नागौरी","जलालुद्दीन तबरेज़ी","फ़ख़रुद्दीन इराक़ी","जमालुद्दीन हांसवी"],"explanation":"जलालुद्दीन तबरेज़ी पूर्व की ओर चले गए जबकि ज़करिया ने मुल्तान को केंद्र बनाया।"},
    {"stem":"ਕਿਹੜੇ ਸੁਹਰਾਵਰਦੀ ਸੰਤ ਜ਼ਕਰੀਆ ਨਾਲ ਮੁਲਤਾਨ ਵੱਲ ਰਵਾਨਾ ਹੋਏ ਤੇ ਬਾਅਦ ਵਿੱਚ ਬੰਗਾਲ ਵਿੱਚ ਵਸੇ?","options":["ਹਮੀਦੁੱਦੀਨ ਨਾਗੌਰੀ","ਜਲਾਲੁੱਦੀਨ ਤਬਰੇਜ਼ੀ","ਫ਼ਖ਼ਰੁੱਦੀਨ ਇਰਾਕੀ","ਜਮਾਲੁੱਦੀਨ ਹਾਂਸਵੀ"],"explanation":"ਜਲਾਲੁੱਦੀਨ ਤਬਰੇਜ਼ੀ ਪੂਰਬ ਵੱਲ ਚਲੇ ਗਏ ਤੇ ਜ਼ਕਰੀਆ ਨੇ ਮੁਲਤਾਨ ਨੂੰ ਆਪਣਾ ਕੇਂਦਰ ਬਣਾਇਆ।"}),
  // https://www.iranicaonline.org/articles/eraqi/
  G("PGK-001-GAP-906","sufiCentres","Hard",1,
    {"stem":"Which Persian poet became both a disciple and a son-in-law of Bahauddin Zakariya in Multan?","options":["Jamaluddin Hansavi","Fakhruddin Iraqi","Jalaluddin Tabrizi","Hamiduddin Nagauri"],"explanation":"Fakhruddin Iraqi spent about twenty-five years studying under Zakariya in Multan."},
    {"stem":"मुल्तान में कौन-से फ़ारसी कवि बहाउद्दीन ज़करिया के शिष्य और दामाद दोनों बने?","options":["जमालुद्दीन हांसवी","फ़ख़रुद्दीन इराक़ी","जलालुद्दीन तबरेज़ी","हमीदुद्दीन नागौरी"],"explanation":"फ़ख़रुद्दीन इराक़ी ने लगभग पच्चीस वर्ष मुल्तान में ज़करिया से शिक्षा ली।"},
    {"stem":"ਮੁਲਤਾਨ ਵਿੱਚ ਫ਼ਾਰਸੀ ਦਾ ਕਿਹੜਾ ਕਵੀ ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਦਾ ਮੁਰੀਦ ਅਤੇ ਜਵਾਈ ਦੋਵੇਂ ਬਣਿਆ?","options":["ਜਮਾਲੁੱਦੀਨ ਹਾਂਸਵੀ","ਫ਼ਖ਼ਰੁੱਦੀਨ ਇਰਾਕੀ","ਜਲਾਲੁੱਦੀਨ ਤਬਰੇਜ਼ੀ","ਹਮੀਦੁੱਦੀਨ ਨਾਗੌਰੀ"],"explanation":"ਫ਼ਖ਼ਰੁੱਦੀਨ ਇਰਾਕੀ ਨੇ ਲਗਭਗ ਪੱਚੀ ਸਾਲ ਮੁਲਤਾਨ ਵਿੱਚ ਜ਼ਕਰੀਆ ਤੋਂ ਸਿੱਖਿਆ ਲਈ।"}),
  // https://www.iranicaonline.org/articles/bokari-shaikh-jalal-al-din/
  G("PGK-001-GAP-907","sufiCentres","Medium",3,
    {"stem":"Which Suhrawardi saint of Uch earned the title Jahangasht for his travels?","options":["Jalaluddin Tabrizi","Nasiruddin Chiragh","Jamaluddin Hansavi","Jalaluddin Bukhari"],"explanation":"Jalaluddin Bukhari, also called Makhdum Jahaniyan, travelled widely beyond Punjab."},
    {"stem":"उच के किस सुहरावर्दी संत को यात्राओं के कारण जहाँगश्त कहा गया?","options":["जलालुद्दीन तबरेज़ी","नसीरुद्दीन चिराग़","जमालुद्दीन हांसवी","जलालुद्दीन बुख़ारी"],"explanation":"मख़दूम जहानियाँ के नाम से प्रसिद्ध जलालुद्दीन बुख़ारी ने पंजाब से बाहर भी अनेक यात्राएँ कीं।"},
    {"stem":"ਉੱਚ ਦੇ ਕਿਹੜੇ ਸੁਹਰਾਵਰਦੀ ਸੰਤ ਨੂੰ ਲੰਮੀਆਂ ਯਾਤਰਾਵਾਂ ਕਾਰਨ ਜਹਾਂਗਸ਼ਤ ਕਿਹਾ ਗਿਆ?","options":["ਜਲਾਲੁੱਦੀਨ ਤਬਰੇਜ਼ੀ","ਨਸੀਰੁੱਦੀਨ ਚਿਰਾਗ਼","ਜਮਾਲੁੱਦੀਨ ਹਾਂਸਵੀ","ਜਲਾਲੁੱਦੀਨ ਬੁਖ਼ਾਰੀ"],"explanation":"ਮਖ਼ਦੂਮ ਜਹਾਨੀਆਂ ਵਜੋਂ ਮਸ਼ਹੂਰ ਜਲਾਲੁੱਦੀਨ ਬੁਖ਼ਾਰੀ ਨੇ ਪੰਜਾਬ ਤੋਂ ਬਾਹਰ ਵੀ ਕਈ ਯਾਤਰਾਵਾਂ ਕੀਤੀਆਂ।"}),
  // https://www.iranicaonline.org/articles/bokari-shaikh-jalal-al-din/
  G("PGK-001-GAP-908","sufiCentres","Hard",1,
    {"stem":"After studying with his father, from which master of Multan did Makhdum Jahaniyan receive Suhrawardi initiation?","options":["Bahauddin Zakariya","Shah Rukn-e-Alam","Shihabuddin Umar Suhrawardi","Abu Najib Suhrawardi"],"explanation":"Shah Rukn-e-Alam guided him after his early training under his father Ahmad Kabir."},
    {"stem":"पिता से शिक्षा लेने के बाद मख़दूम जहानियाँ ने मुल्तान के किस सुहरावर्दी गुरु से दीक्षा ली?","options":["बहाउद्दीन ज़करिया","शाह रुक्न-ए-आलम","शिहाबुद्दीन उमर सुहरावर्दी","अबू नजीब सुहरावर्दी"],"explanation":"पिता अहमद कबीर से आरंभिक शिक्षा के बाद उन्हें शाह रुक्न-ए-आलम का मार्गदर्शन मिला।"},
    {"stem":"ਪਿਤਾ ਤੋਂ ਸਿੱਖਿਆ ਲੈਣ ਮਗਰੋਂ ਮਖ਼ਦੂਮ ਜਹਾਨੀਆਂ ਮੁਲਤਾਨ ਦੇ ਕਿਹੜੇ ਸੁਹਰਾਵਰਦੀ ਪੀਰ ਦੇ ਮੁਰੀਦ ਬਣੇ?","options":["ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ","ਸ਼ਾਹ ਰੁਕਨ-ਏ-ਆਲਮ","ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਸੁਹਰਾਵਰਦੀ","ਅਬੂ ਨਜੀਬ ਸੁਹਰਾਵਰਦੀ"],"explanation":"ਪਿਤਾ ਅਹਿਮਦ ਕਬੀਰ ਤੋਂ ਮੁੱਢਲੀ ਸਿੱਖਿਆ ਮਗਰੋਂ ਉਨ੍ਹਾਂ ਨੂੰ ਸ਼ਾਹ ਰੁਕਨ-ਏ-ਆਲਮ ਤੋਂ ਸੇਧ ਮਿਲੀ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/116362/1/Unit-10.pdf#page=8
  G("PGK-001-GAP-909","sufiCentres","Easy",0,
    {"stem":"During which period did Zakariya’s Suhrawardi centre flourish at Multan?","options":["Early Delhi Sultanate","Lodi rule","Mughal Empire","Sur Empire"],"explanation":"Zakariya was active in the thirteenth century, when Iltutmish ruled Delhi."},
    {"stem":"मुल्तान में ज़करिया का सुहरावर्दी केंद्र किस काल में फला-फूला?","options":["दिल्ली सल्तनत का आरंभिक काल","लोदी काल","मुग़ल काल","सूर काल"],"explanation":"ज़करिया तेरहवीं सदी में सक्रिय थे। उस समय दिल्ली पर इल्तुतमिश का शासन था।"},
    {"stem":"ਮੁਲਤਾਨ ਵਿੱਚ ਜ਼ਕਰੀਆ ਦਾ ਸੁਹਰਾਵਰਦੀ ਕੇਂਦਰ ਕਿਹੜੇ ਦੌਰ ਵਿੱਚ ਵਧਿਆ-ਫੁੱਲਿਆ?","options":["ਦਿੱਲੀ ਸਲਤਨਤ ਦਾ ਮੁੱਢਲਾ ਦੌਰ","ਲੋਧੀ ਕਾਲ","ਮੁਗ਼ਲ ਕਾਲ","ਸੂਰ ਕਾਲ"],"explanation":"ਜ਼ਕਰੀਆ ਤੇਰ੍ਹਵੀਂ ਸਦੀ ਵਿੱਚ ਸਰਗਰਮ ਸਨ। ਉਸ ਵੇਲੇ ਦਿੱਲੀ ਉੱਤੇ ਇਲਤੁਤਮਿਸ਼ ਦਾ ਰਾਜ ਸੀ।"}),
  // https://www.iranicaonline.org/articles/abd-al-qader-jilani/
  G("PGK-001-GAP-910","sufiCentres","Easy",2,
    {"stem":"From which Sufi master does the Qadiri order take its name?","options":["Bahauddin Naqshband","Abu Najib Suhrawardi","Abdul Qadir Jilani","Abu Ishaq Shami"],"explanation":"The order takes its name from Abdul Qadir Jilani, a preacher in Baghdad."},
    {"stem":"किस सूफ़ी संत के नाम पर क़ादरी सिलसिले का नाम पड़ा?","options":["बहाउद्दीन नक़्शबंद","अबू नजीब सुहरावर्दी","अब्दुल क़ादिर जीलानी","अबू इसहाक़ शामी"],"explanation":"इस सिलसिले का नाम बग़दाद में उपदेश देने वाले अब्दुल क़ादिर जीलानी से पड़ा।"},
    {"stem":"ਕਾਦਰੀ ਸਿਲਸਿਲੇ ਦਾ ਨਾਂ ਕਿਹੜੇ ਸੂਫ਼ੀ ਸੰਤ ਦੇ ਨਾਂ ਤੋਂ ਪਿਆ?","options":["ਬਹਾਉੱਦੀਨ ਨਕਸ਼ਬੰਦ","ਅਬੂ ਨਜੀਬ ਸੁਹਰਾਵਰਦੀ","ਅਬਦੁਲ ਕਾਦਰ ਜੀਲਾਨੀ","ਅਬੂ ਇਸਹਾਕ ਸ਼ਾਮੀ"],"explanation":"ਇਸ ਸਿਲਸਿਲੇ ਦਾ ਨਾਂ ਬਗ਼ਦਾਦ ਵਿੱਚ ਉਪਦੇਸ਼ ਦੇਣ ਵਾਲੇ ਅਬਦੁਲ ਕਾਦਰ ਜੀਲਾਨੀ ਤੋਂ ਪਿਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/20199/1/Unit-30.pdf#page=8
  G("PGK-001-GAP-911","sufiCentres","Easy",3,
    {"stem":"In which city did Abdul Qadir Jilani establish his teaching centre?","options":["Ghazni","Herat","Bukhara","Baghdad"],"explanation":"Jilani studied and later taught in Baghdad. The Qadiri tradition spread from there."},
    {"stem":"अब्दुल क़ादिर जीलानी ने किस शहर में अपना शिक्षण केंद्र स्थापित किया?","options":["ग़ज़नी","हेरात","बुख़ारा","बग़दाद"],"explanation":"जीलानी ने बग़दाद में पढ़ाई की और फिर वहीं पढ़ाया। क़ादरी परंपरा वहाँ से फैली।"},
    {"stem":"ਅਬਦੁਲ ਕਾਦਰ ਜੀਲਾਨੀ ਨੇ ਕਿਹੜੇ ਸ਼ਹਿਰ ਵਿੱਚ ਆਪਣਾ ਸਿੱਖਿਆ ਕੇਂਦਰ ਕਾਇਮ ਕੀਤਾ?","options":["ਗ਼ਜ਼ਨੀ","ਹਿਰਾਤ","ਬੁਖ਼ਾਰਾ","ਬਗ਼ਦਾਦ"],"explanation":"ਜੀਲਾਨੀ ਨੇ ਬਗ਼ਦਾਦ ਵਿੱਚ ਪੜ੍ਹਾਈ ਕੀਤੀ ਤੇ ਫਿਰ ਉੱਥੇ ਹੀ ਪੜ੍ਹਾਇਆ। ਕਾਦਰੀ ਪਰੰਪਰਾ ਉੱਥੋਂ ਅੱਗੇ ਫੈਲੀ।"}),
  // https://www.iranicaonline.org/articles/abd-al-qader-jilani/
  G("PGK-001-GAP-912","sufiCentres","Hard",0,
    {"stem":"Which collection preserves sermons of Abdul Qadir Jilani?","options":["Futuh al-Ghaib","Fawaid al-Fuad","Kashf al-Mahjub","Awarif al-Maarif"],"explanation":"Futuh al-Ghaib preserves Jilani’s sermons. Awarif al-Maarif is Umar Suhrawardi’s work."},
    {"stem":"किस संग्रह में अब्दुल क़ादिर जीलानी के उपदेश मिलते हैं?","options":["फ़ुतूह-उल-ग़ैब","फ़वाइद-उल-फ़ुआद","कश्फ़-उल-महजूब","अवारिफ़-उल-मआरिफ़"],"explanation":"फ़ुतूह-उल-ग़ैब में जीलानी के उपदेश हैं। अवारिफ़-उल-मआरिफ़ उमर सुहरावर्दी की रचना है।"},
    {"stem":"ਅਬਦੁਲ ਕਾਦਰ ਜੀਲਾਨੀ ਦੇ ਉਪਦੇਸ਼ ਕਿਹੜੇ ਸੰਗ੍ਰਹਿ ਵਿੱਚ ਮਿਲਦੇ ਹਨ?","options":["ਫ਼ੁਤੂਹ-ਉਲ-ਗ਼ੈਬ","ਫ਼ਵਾਇਦ-ਉਲ-ਫ਼ੁਆਦ","ਕਸ਼ਫ਼-ਉਲ-ਮਹਜੂਬ","ਅਵਾਰਿਫ਼-ਉਲ-ਮਆਰਿਫ਼"],"explanation":"ਫ਼ੁਤੂਹ-ਉਲ-ਗ਼ੈਬ ਵਿੱਚ ਜੀਲਾਨੀ ਦੇ ਉਪਦੇਸ਼ ਹਨ। ਅਵਾਰਿਫ਼-ਉਲ-ਮਆਰਿਫ਼ ਉਮਰ ਸੁਹਰਾਵਰਦੀ ਦੀ ਰਚਨਾ ਹੈ।"}),
  // https://ignca.gov.in/Asi_data/2090.pdf#page=74
  G("PGK-001-GAP-913","sufiCentres","Medium",1,
    {"stem":"Who helped establish the Qadiri order at Uch in the late fifteenth century?","options":["Bahauddin Zakariya","Bandagi Muhammad Ghaus","Baqi Billah","Muinuddin Chishti"],"explanation":"Bandagi Muhammad Ghaus settled at Uch in the Bahawalpur region and taught the Qadiri path there."},
    {"stem":"पंद्रहवीं सदी के अंत में उच में क़ादरी सिलसिला स्थापित करने में किसकी प्रमुख भूमिका थी?","options":["बहाउद्दीन ज़करिया","बंदगी मुहम्मद ग़ौस","बाक़ी बिल्लाह","मुईनुद्दीन चिश्ती"],"explanation":"बंदगी मुहम्मद ग़ौस बहावलपुर क्षेत्र के उच में बसे और वहाँ क़ादरी मत की शिक्षा दी।"},
    {"stem":"ਪੰਦਰ੍ਹਵੀਂ ਸਦੀ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਉੱਚ ਵਿਖੇ ਕਾਦਰੀ ਸਿਲਸਿਲਾ ਕਾਇਮ ਕਰਨ ਵਿੱਚ ਕਿਸ ਦੀ ਮੁੱਖ ਭੂਮਿਕਾ ਸੀ?","options":["ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ","ਬੰਦਗੀ ਮੁਹੰਮਦ ਗ਼ੌਸ","ਬਾਕੀ ਬਿੱਲਾਹ","ਮੁਈਨੁੱਦੀਨ ਚਿਸ਼ਤੀ"],"explanation":"ਬੰਦਗੀ ਮੁਹੰਮਦ ਗ਼ੌਸ ਬਹਾਵਲਪੁਰ ਇਲਾਕੇ ਦੇ ਉੱਚ ਵਿੱਚ ਵਸੇ ਤੇ ਉੱਥੇ ਕਾਦਰੀ ਮਤ ਦੀ ਸਿੱਖਿਆ ਦਿੱਤੀ।"}),
  // https://ignca.gov.in/Asi_data/2090.pdf#page=74
  G("PGK-001-GAP-914","sufiCentres","Medium",2,
    {"stem":"In which century did Bandagi Muhammad Ghaus settle at Uch to spread the Qadiri tradition?","options":["Thirteenth century","Seventeenth century","Fifteenth century","Twelfth century"],"explanation":"His arrival at Uch is dated to 1482, well before Mian Mir’s time in Lahore."},
    {"stem":"बंदगी मुहम्मद ग़ौस क़ादरी परंपरा के प्रसार के लिए किस सदी में उच में बसे?","options":["तेरहवीं सदी","सत्रहवीं सदी","पंद्रहवीं सदी","बारहवीं सदी"],"explanation":"उनके उच आने का वर्ष 1482 माना जाता है। मियाँ मीर इसके बहुत बाद लाहौर में हुए।"},
    {"stem":"ਬੰਦਗੀ ਮੁਹੰਮਦ ਗ਼ੌਸ ਕਾਦਰੀ ਪਰੰਪਰਾ ਦੇ ਪ੍ਰਚਾਰ ਲਈ ਕਿਹੜੀ ਸਦੀ ਵਿੱਚ ਉੱਚ ਵਿਖੇ ਵਸੇ?","options":["ਤੇਰ੍ਹਵੀਂ ਸਦੀ","ਸਤਾਰ੍ਹਵੀਂ ਸਦੀ","ਪੰਦਰ੍ਹਵੀਂ ਸਦੀ","ਬਾਰ੍ਹਵੀਂ ਸਦੀ"],"explanation":"ਉਨ੍ਹਾਂ ਦੇ ਉੱਚ ਆਉਣ ਦਾ ਸਾਲ 1482 ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ। ਮੀਆਂ ਮੀਰ ਇਸ ਤੋਂ ਬਹੁਤ ਬਾਅਦ ਲਾਹੌਰ ਵਿੱਚ ਹੋਏ।"}),
  // https://www.iranicaonline.org/articles/badaksi-molla-shah/ | https://www.iranicaonline.org/articles/dara-sokoh/
  G("PGK-001-GAP-915","sufiCentres","Medium",0,
    {"stem":"Whom did Mulla Shah Badakhshi accept as his Qadiri master in Lahore?","options":["Mian Mir","Shah Inayat","Sultan Bahu","Mulla Shah"],"explanation":"Mulla Shah became a disciple of Mian Mir and later guided Dara Shikoh and Jahanara."},
    {"stem":"लाहौर में मुल्ला शाह बदख़्शी ने किसे अपना क़ादरी गुरु माना?","options":["मियाँ मीर","शाह इनायत","सुल्तान बाहू","मुल्ला शाह"],"explanation":"मुल्ला शाह मियाँ मीर के शिष्य बने। बाद में उन्होंने दारा शिकोह और जहाँआरा को शिक्षा दी।"},
    {"stem":"ਲਾਹੌਰ ਵਿੱਚ ਮੁੱਲਾ ਸ਼ਾਹ ਬਦਖ਼ਸ਼ੀ ਨੇ ਕਿਸ ਨੂੰ ਆਪਣਾ ਕਾਦਰੀ ਮੁਰਸ਼ਦ ਮੰਨਿਆ?","options":["ਮੀਆਂ ਮੀਰ","ਸ਼ਾਹ ਇਨਾਇਤ","ਸੁਲਤਾਨ ਬਾਹੂ","ਮੁੱਲਾ ਸ਼ਾਹ"],"explanation":"ਮੁੱਲਾ ਸ਼ਾਹ ਮੀਆਂ ਮੀਰ ਦੇ ਮੁਰੀਦ ਬਣੇ। ਮਗਰੋਂ ਉਨ੍ਹਾਂ ਨੇ ਦਾਰਾ ਸ਼ਿਕੋਹ ਤੇ ਜਹਾਂਆਰਾ ਨੂੰ ਸਿੱਖਿਆ ਦਿੱਤੀ।"}),
  // https://lahore.comsats.edu.pk/CIF/downloads/TourismDestinations.pdf#page=85
  G("PGK-001-GAP-916","sufiCentres","Medium",0,
    {"stem":"Which branch of Sufism is particularly identified with Sultan Bahu of Jhang?","options":["Sarwari-Qadiri","Chishti-Sabiri","Chishti-Nizami","Naqshbandi-Mujaddidi"],"explanation":"The Sarwari-Qadiri tradition honours Sultan Bahu as a leading teacher."},
    {"stem":"झंग के सुल्तान बाहू का नाम विशेष रूप से किस शाखा से जुड़ा है?","options":["सरवरी-क़ादरी","चिश्ती-साबरी","चिश्ती-निज़ामी","नक़्शबंदी-मुजद्दिदी"],"explanation":"सरवरी-क़ादरी परंपरा में सुल्तान बाहू को प्रमुख गुरु माना जाता है।"},
    {"stem":"ਝੰਗ ਦੇ ਸੁਲਤਾਨ ਬਾਹੂ ਦਾ ਨਾਂ ਖ਼ਾਸ ਕਰਕੇ ਕਿਹੜੀ ਸ਼ਾਖਾ ਨਾਲ ਜੁੜਿਆ ਹੈ?","options":["ਸਰਵਰੀ-ਕਾਦਰੀ","ਚਿਸ਼ਤੀ-ਸਾਬਰੀ","ਚਿਸ਼ਤੀ-ਨਿਜ਼ਾਮੀ","ਨਕਸ਼ਬੰਦੀ-ਮੁਜੱਦਿਦੀ"],"explanation":"ਸਰਵਰੀ-ਕਾਦਰੀ ਪਰੰਪਰਾ ਵਿੱਚ ਸੁਲਤਾਨ ਬਾਹੂ ਨੂੰ ਪ੍ਰਮੁੱਖ ਪੀਰ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।"}),
  // https://www.iranicaonline.org/articles/jahanara-begum/ | https://www.iranicaonline.org/articles/badaksi-molla-shah/
  G("PGK-001-GAP-917","sufiCentres","Hard",2,
    {"stem":"Jahanara Begum wrote about a saint in Munis al-Arwah. Which pair gives her order first and the saint’s order second?","options":["Chishti and Qadiri","Qadiri and Naqshbandi","Qadiri and Chishti","Suhrawardi and Chishti"],"explanation":"Jahanara was a Qadiri disciple. Her book recounts the life of Muinuddin Chishti."},
    {"stem":"जहाँआरा बेगम और मूनिस-उल-अरवाह में वर्णित संत के सिलसिले क्रमशः कौन-से थे?","options":["चिश्ती और क़ादरी","क़ादरी और नक़्शबंदी","क़ादरी और चिश्ती","सुहरावर्दी और चिश्ती"],"explanation":"जहाँआरा क़ादरी सिलसिले की शिष्या थीं। उनकी पुस्तक मुईनुद्दीन चिश्ती के जीवन पर है।"},
    {"stem":"ਜਹਾਂਆਰਾ ਬੇਗਮ ਨੇ ਮੂਨਿਸ-ਉਲ-ਅਰਵਾਹ ਵਿੱਚ ਇੱਕ ਸੰਤ ਦੀ ਜੀਵਨੀ ਲਿਖੀ। ਜਹਾਂਆਰਾ ਅਤੇ ਉਸ ਸੰਤ ਦੇ ਸਿਲਸਿਲੇ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਸਨ?","options":["ਚਿਸ਼ਤੀ ਤੇ ਕਾਦਰੀ","ਕਾਦਰੀ ਤੇ ਨਕਸ਼ਬੰਦੀ","ਕਾਦਰੀ ਤੇ ਚਿਸ਼ਤੀ","ਸੁਹਰਾਵਰਦੀ ਤੇ ਚਿਸ਼ਤੀ"],"explanation":"ਜਹਾਂਆਰਾ ਕਾਦਰੀ ਸਿਲਸਿਲੇ ਦੀ ਮੁਰੀਦ ਸੀ। ਉਨ੍ਹਾਂ ਦੀ ਕਿਤਾਬ ਮੁਈਨੁੱਦੀਨ ਚਿਸ਼ਤੀ ਦੇ ਜੀਵਨ ਬਾਰੇ ਹੈ।"}),
  // https://www.iranicaonline.org/articles/dara-sokoh/
  G("PGK-001-GAP-918","sufiCentres","Medium",3,
    {"stem":"Which collection of saints’ biographies did Dara Shikoh complete before writing Sakinat al-Auliya?","options":["Fawaid al-Fuad","Kashf al-Mahjub","Sakinat al-Auliya","Safinat al-Auliya"],"explanation":"Safinat al-Auliya covers many saints. Dara’s later work focuses on Mian Mir and his circle."},
    {"stem":"सकीनत-उल-औलिया लिखने से पहले दारा शिकोह ने संतों की जीवनियों का कौन-सा संग्रह पूरा किया?","options":["फ़वाइद-उल-फ़ुआद","कश्फ़-उल-महजूब","सकीनत-उल-औलिया","सफ़ीनत-उल-औलिया"],"explanation":"सफ़ीनत-उल-औलिया में अनेक संतों की जीवनियाँ हैं। अगली पुस्तक मुख्य रूप से मियाँ मीर और उनके साथियों पर है।"},
    {"stem":"ਸਕੀਨਤ-ਉਲ-ਔਲੀਆ ਲਿਖਣ ਤੋਂ ਪਹਿਲਾਂ ਦਾਰਾ ਸ਼ਿਕੋਹ ਨੇ ਸੰਤਾਂ ਦੀਆਂ ਜੀਵਨੀਆਂ ਦਾ ਕਿਹੜਾ ਸੰਗ੍ਰਹਿ ਪੂਰਾ ਕੀਤਾ?","options":["ਫ਼ਵਾਇਦ-ਉਲ-ਫ਼ੁਆਦ","ਕਸ਼ਫ਼-ਉਲ-ਮਹਜੂਬ","ਸਕੀਨਤ-ਉਲ-ਔਲੀਆ","ਸਫ਼ੀਨਤ-ਉਲ-ਔਲੀਆ"],"explanation":"ਸਫ਼ੀਨਤ-ਉਲ-ਔਲੀਆ ਵਿੱਚ ਕਈ ਸੰਤਾਂ ਦੀਆਂ ਜੀਵਨੀਆਂ ਹਨ। ਅਗਲੀ ਕਿਤਾਬ ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਮੀਆਂ ਮੀਰ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਸਾਥੀਆਂ ਬਾਰੇ ਹੈ।"}),
  // https://anahita.lcwu.edu.pk/ojs/index.php/7/article/view/193 | https://auqaf.punjab.gov.pk/index.php/shrine-baba-bulleh-shah | https://lahore.comsats.edu.pk/CIF/downloads/TourismDestinations.pdf#page=85
  G("PGK-001-GAP-919","sufiCentres","Medium",0,
    {"stem":"Which pair consists of two Punjabi poets of the Qadiri tradition?","options":["Bulleh Shah and Sultan Bahu","Baba Farid and Bulleh Shah","Baba Farid and Khwaja Ghulam Farid","Sultan Bahu and Baba Farid"],"explanation":"Bulleh Shah followed Shah Inayat Qadiri. Sultan Bahu taught the Sarwari-Qadiri path."},
    {"stem":"किस जोड़ी के दोनों पंजाबी कवि क़ादरी परंपरा से हैं?","options":["बुल्ले शाह और सुल्तान बाहू","बाबा फ़रीद और बुल्ले शाह","बाबा फ़रीद और ख़्वाजा ग़ुलाम फ़रीद","सुल्तान बाहू और बाबा फ़रीद"],"explanation":"बुल्ले शाह शाह इनायत क़ादरी के शिष्य थे। सुल्तान बाहू ने सरवरी-क़ादरी मत की शिक्षा दी।"},
    {"stem":"ਕਿਹੜੀ ਜੋੜੀ ਦੇ ਦੋਵੇਂ ਪੰਜਾਬੀ ਕਵੀ ਕਾਦਰੀ ਪਰੰਪਰਾ ਦੇ ਹਨ?","options":["ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਤੇ ਸੁਲਤਾਨ ਬਾਹੂ","ਬਾਬਾ ਫ਼ਰੀਦ ਤੇ ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ","ਬਾਬਾ ਫ਼ਰੀਦ ਤੇ ਖ਼ਵਾਜਾ ਗ਼ੁਲਾਮ ਫ਼ਰੀਦ","ਸੁਲਤਾਨ ਬਾਹੂ ਤੇ ਬਾਬਾ ਫ਼ਰੀਦ"],"explanation":"ਬੁੱਲ੍ਹੇ ਸ਼ਾਹ ਦੇ ਮੁਰਸ਼ਦ ਸ਼ਾਹ ਇਨਾਇਤ ਕਾਦਰੀ ਸਨ। ਸੁਲਤਾਨ ਬਾਹੂ ਨੇ ਸਰਵਰੀ-ਕਾਦਰੀ ਮਤ ਦੀ ਸਿੱਖਿਆ ਦਿੱਤੀ।"}),
  // https://www.iranicaonline.org/articles/baha-al-din-naqsband-kaja-mohammad-b/
  G("PGK-001-GAP-920","sufiCentres","Easy",3,
    {"stem":"Which master gave his name to the Naqshbandi order?","options":["Abdul Qadir Jilani","Abu Ishaq Shami","Abu Najib Suhrawardi","Bahauddin Naqshband"],"explanation":"Bahauddin Naqshband gave the order its name. Its teaching lineage predates him."},
    {"stem":"नक़्शबंदी सिलसिले का नाम किस गुरु के नाम पर पड़ा?","options":["अब्दुल क़ादिर जीलानी","अबू इसहाक़ शामी","अबू नजीब सुहरावर्दी","बहाउद्दीन नक़्शबंद"],"explanation":"सिलसिले को बहाउद्दीन नक़्शबंद से नाम मिला। इसकी गुरु परंपरा उनसे पहले भी थी।"},
    {"stem":"ਨਕਸ਼ਬੰਦੀ ਸਿਲਸਿਲੇ ਦਾ ਨਾਂ ਕਿਸ ਪੀਰ ਦੇ ਨਾਂ ਤੋਂ ਪਿਆ?","options":["ਅਬਦੁਲ ਕਾਦਰ ਜੀਲਾਨੀ","ਅਬੂ ਇਸਹਾਕ ਸ਼ਾਮੀ","ਅਬੂ ਨਜੀਬ ਸੁਹਰਾਵਰਦੀ","ਬਹਾਉੱਦੀਨ ਨਕਸ਼ਬੰਦ"],"explanation":"ਸਿਲਸਿਲੇ ਨੂੰ ਬਹਾਉੱਦੀਨ ਨਕਸ਼ਬੰਦ ਤੋਂ ਨਾਂ ਮਿਲਿਆ। ਇਸ ਦੀ ਪੀਰਾਂ ਦੀ ਲੜੀ ਉਨ੍ਹਾਂ ਤੋਂ ਪਹਿਲਾਂ ਵੀ ਚੱਲਦੀ ਸੀ।"}),
  // https://www.iranicaonline.org/articles/baha-al-din-naqsband-kaja-mohammad-b/
  G("PGK-001-GAP-921","sufiCentres","Easy",1,
    {"stem":"Which Central Asian city became a major pilgrimage centre for followers of Bahauddin Naqshband?","options":["Baghdad","Bukhara","Herat","Ghazni"],"explanation":"Bahauddin Naqshband’s shrine lies near Bukhara. Sirhind became a centre of the order in Punjab."},
    {"stem":"मध्य एशिया का कौन-सा शहर बहाउद्दीन नक़्शबंद के अनुयायियों का प्रमुख तीर्थ बना?","options":["बग़दाद","बुख़ारा","हेरात","ग़ज़नी"],"explanation":"बहाउद्दीन नक़्शबंद की दरगाह बुख़ारा के पास है। पंजाब में सरहिंद इस सिलसिले का केंद्र बना।"},
    {"stem":"ਮੱਧ ਏਸ਼ੀਆ ਦਾ ਕਿਹੜਾ ਸ਼ਹਿਰ ਬਹਾਉੱਦੀਨ ਨਕਸ਼ਬੰਦ ਦੇ ਸ਼ਰਧਾਲੂਆਂ ਲਈ ਮੁੱਖ ਤੀਰਥ ਬਣਿਆ?","options":["ਬਗ਼ਦਾਦ","ਬੁਖ਼ਾਰਾ","ਹਿਰਾਤ","ਗ਼ਜ਼ਨੀ"],"explanation":"ਬਹਾਉੱਦੀਨ ਨਕਸ਼ਬੰਦ ਦੀ ਦਰਗਾਹ ਬੁਖ਼ਾਰੇ ਨੇੜੇ ਹੈ। ਪੰਜਾਬ ਵਿੱਚ ਸਰਹਿੰਦ ਇਸ ਸਿਲਸਿਲੇ ਦਾ ਕੇਂਦਰ ਬਣਿਆ।"}),
  // https://www.iranicaonline.org/articles/baha-al-din-naqsband-kaja-mohammad-b/
  G("PGK-001-GAP-922","sufiCentres","Hard",2,
    {"stem":"What was the earlier name of the Naqshbandi teaching lineage?","options":["Chishtiyya","Qalandariyya","Khwajagan","Shattariyya"],"explanation":"The older name Khwajagan referred to the masters who bore the title Khwaja."},
    {"stem":"बाद में नक़्शबंदी कहलाने वाली सूफ़ी गुरु परंपरा पहले किस नाम से जानी जाती थी?","options":["चिश्तिया","क़लंदरिया","ख़्वाजगान","शत्तारिया"],"explanation":"ख़्वाजगान नाम उन गुरुओं के लिए था जिनके नाम के साथ ख़्वाजा लगता था।"},
    {"stem":"ਬਾਅਦ ਵਿੱਚ ਨਕਸ਼ਬੰਦੀ ਅਖਵਾਉਣ ਵਾਲੀ ਸੂਫ਼ੀ ਪੀਰਾਂ ਦੀ ਲੜੀ ਦਾ ਪਹਿਲਾ ਨਾਂ ਕੀ ਸੀ?","options":["ਚਿਸ਼ਤੀਆ","ਕਲੰਦਰੀਆ","ਖ਼ਵਾਜਗਾਨ","ਸ਼ੱਤਾਰੀਆ"],"explanation":"ਖ਼ਵਾਜਗਾਨ ਨਾਂ ਉਨ੍ਹਾਂ ਪੀਰਾਂ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਸੀ ਜਿਨ੍ਹਾਂ ਦੇ ਨਾਂ ਨਾਲ ਖ਼ਵਾਜਾ ਲੱਗਦਾ ਸੀ।"}),
  // https://www.iranicaonline.org/articles/baha-al-din-naqsband-kaja-mohammad-b/
  G("PGK-001-GAP-923","sufiCentres","Medium",2,
    {"stem":"What does zikr-e-khafi mean in Naqshbandi practice?","options":["Pilgrimage to a shrine","A public sermon","Silent remembrance","Collective singing"],"explanation":"The devotee repeats the divine name inwardly without saying it aloud."},
    {"stem":"नक़्शबंदी परंपरा में ज़िक्र-ए-ख़फ़ी का क्या अर्थ है?","options":["दरगाह की ज़ियारत करना","सभा में उपदेश देना","मन में ईश्वर का नाम जपना","मिलकर भजन गाना"],"explanation":"साधक बिना आवाज़ किए मन ही मन ईश्वर का नाम जपता है।"},
    {"stem":"ਨਕਸ਼ਬੰਦੀ ਪਰੰਪਰਾ ਵਿੱਚ ਜ਼ਿਕਰ-ਏ-ਖ਼ਫ਼ੀ ਦਾ ਕੀ ਅਰਥ ਹੈ?","options":["ਦਰਗਾਹ ਦੀ ਜ਼ਿਆਰਤ ਕਰਨਾ","ਸਭਾ ਵਿੱਚ ਉਪਦੇਸ਼ ਦੇਣਾ","ਮਨ ਵਿੱਚ ਰੱਬ ਦਾ ਨਾਂ ਜਪਣਾ","ਰਲ ਕੇ ਕਲਾਮ ਗਾਉਣਾ"],"explanation":"ਸਾਧਕ ਬਿਨਾਂ ਉੱਚੀ ਬੋਲੇ ਮਨ ਹੀ ਮਨ ਰੱਬ ਦਾ ਨਾਂ ਜਪਦਾ ਹੈ।"}),
  // https://www.iranicaonline.org/articles/abd-al-kaleq-gojdovani/
  G("PGK-001-GAP-924","sufiCentres","Hard",1,
    {"stem":"Which Naqshbandi principle describes inner solitude while living among people?","options":["Hosh dar dam","Khalwat dar anjuman","Nazar bar qadam","Safar dar watan"],"explanation":"Khalwat dar anjuman means remaining inwardly focused even in a gathering."},
    {"stem":"लोगों के बीच रहते हुए मन का एकांत बनाए रखने का नक़्शबंदी सिद्धांत कौन-सा है?","options":["होश दर दम","ख़लवत दर अंजुमन","नज़र बर क़दम","सफ़र दर वतन"],"explanation":"ख़लवत दर अंजुमन का भाव है कि सभा में भी मन ईश्वर में लगा रहे।"},
    {"stem":"ਲੋਕਾਂ ਵਿੱਚ ਰਹਿੰਦਿਆਂ ਵੀ ਮਨ ਦੀ ਇਕਾਂਤ ਅਵਸਥਾ ਕਾਇਮ ਰੱਖਣ ਵਾਲਾ ਨਕਸ਼ਬੰਦੀ ਸਿਧਾਂਤ ਕਿਹੜਾ ਹੈ?","options":["ਹੋਸ਼ ਦਰ ਦਮ","ਖ਼ਲਵਤ ਦਰ ਅੰਜੁਮਨ","ਨਜ਼ਰ ਬਰ ਕਦਮ","ਸਫ਼ਰ ਦਰ ਵਤਨ"],"explanation":"ਖ਼ਲਵਤ ਦਰ ਅੰਜੁਮਨ ਦਾ ਭਾਵ ਹੈ ਕਿ ਇਕੱਠ ਵਿੱਚ ਵੀ ਮਨ ਰੱਬ ਨਾਲ ਜੁੜਿਆ ਰਹੇ।"}),
  // https://www.iranicaonline.org/articles/baqibellah-naqsbandi/
  G("PGK-001-GAP-925","sufiCentres","Medium",3,
    {"stem":"Which Naqshbandi teacher from Kabul established a khanqah in Delhi’s Firuzabad towards the end of Akbar’s reign?","options":["Bandagi Muhammad Ghaus","Bahauddin Zakariya","Muinuddin Chishti","Baqi Billah"],"explanation":"Baqi Billah settled there in 1598–99. Ahmad Sirhindi became one of his disciples."},
    {"stem":"काबुल से आए किस नक़्शबंदी गुरु ने अकबर के शासन के अंतिम वर्षों में दिल्ली के फ़िरोज़ाबाद में ख़ानक़ाह स्थापित की?","options":["बंदगी मुहम्मद ग़ौस","बहाउद्दीन ज़करिया","मुईनुद्दीन चिश्ती","बाक़ी बिल्लाह"],"explanation":"बाक़ी बिल्लाह 1598–99 में वहाँ बसे। अहमद सरहिंदी उनके शिष्य बने।"},
    {"stem":"ਕਾਬੁਲ ਤੋਂ ਆਏ ਕਿਹੜੇ ਨਕਸ਼ਬੰਦੀ ਪੀਰ ਨੇ ਅਕਬਰ ਦੇ ਰਾਜ ਦੇ ਅਖ਼ੀਰਲੇ ਸਾਲਾਂ ਵਿੱਚ ਦਿੱਲੀ ਦੇ ਫ਼ਿਰੋਜ਼ਾਬਾਦ ਵਿੱਚ ਖ਼ਾਨਕਾਹ ਕਾਇਮ ਕੀਤੀ?","options":["ਬੰਦਗੀ ਮੁਹੰਮਦ ਗ਼ੌਸ","ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ","ਮੁਈਨੁੱਦੀਨ ਚਿਸ਼ਤੀ","ਬਾਕੀ ਬਿੱਲਾਹ"],"explanation":"ਬਾਕੀ ਬਿੱਲਾਹ 1598–99 ਵਿੱਚ ਉੱਥੇ ਵਸੇ। ਅਹਿਮਦ ਸਰਹਿੰਦੀ ਉਨ੍ਹਾਂ ਦੇ ਮੁਰੀਦ ਬਣੇ।"}),
  // https://www.iranicaonline.org/articles/baqibellah-naqsbandi/
  G("PGK-001-GAP-926","sufiCentres","Medium",2,
    {"stem":"After being sent to India as a Naqshbandi khalifa, where did Baqi Billah spend a year before settling in Delhi?","options":["Sirhind","Pakpattan","Lahore","Multan"],"explanation":"Baqi Billah stayed in Lahore before making Delhi his permanent base."},
    {"stem":"नक़्शबंदी ख़लीफ़ा के रूप में भारत भेजे जाने पर बाक़ी बिल्लाह दिल्ली में बसने से पहले एक वर्ष कहाँ रहे?","options":["सरहिंद","पाकपत्तन","लाहौर","मुल्तान"],"explanation":"बाक़ी बिल्लाह पहले लाहौर में रहे और फिर स्थायी रूप से दिल्ली में बसे।"},
    {"stem":"ਨਕਸ਼ਬੰਦੀ ਖ਼ਲੀਫ਼ੇ ਵਜੋਂ ਭਾਰਤ ਭੇਜੇ ਜਾਣ ਮਗਰੋਂ ਬਾਕੀ ਬਿੱਲਾਹ ਦਿੱਲੀ ਵੱਸਣ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਸਾਲ ਕਿੱਥੇ ਰਹੇ?","options":["ਸਰਹਿੰਦ","ਪਾਕਪਟਨ","ਲਾਹੌਰ","ਮੁਲਤਾਨ"],"explanation":"ਬਾਕੀ ਬਿੱਲਾਹ ਪਹਿਲਾਂ ਲਾਹੌਰ ਰਹੇ ਤੇ ਫਿਰ ਪੱਕੇ ਤੌਰ ਉੱਤੇ ਦਿੱਲੀ ਵਸ ਗਏ।"}),
  // https://www.iranicaonline.org/articles/serhendi-shaikh-ahmad/
  G("PGK-001-GAP-927","sufiCentres","Medium",2,
    {"stem":"Which title recognised Ahmad Sirhindi as the renewer of the second Islamic millennium?","options":["Chiragh-e-Delhi","Makhdum Jahaniyan","Mujaddid-i-Alf-i-Sani","Ganj Shakar"],"explanation":"Mujaddid means renewer. The title also gave the Mujaddidi branch its name."},
    {"stem":"इस्लामी कैलेंडर की दूसरी सहस्राब्दी के सुधारक के रूप में अहमद सरहिंदी को कौन-सी उपाधि मिली?","options":["चिराग़-ए-दिल्ली","मख़दूम जहानियाँ","मुजद्दिद-ए-अल्फ़-ए-सानी","गंज शकर"],"explanation":"मुजद्दिद का अर्थ है सुधारक। इसी उपाधि से मुजद्दिदी शाखा का नाम पड़ा।"},
    {"stem":"ਹਿਜਰੀ ਕੈਲੰਡਰ ਦੀ ਦੂਜੀ ਹਜ਼ਾਰੀ ਦੇ ਸੁਧਾਰਕ ਵਜੋਂ ਅਹਿਮਦ ਸਰਹਿੰਦੀ ਨੂੰ ਕਿਹੜਾ ਖ਼ਿਤਾਬ ਮਿਲਿਆ?","options":["ਚਿਰਾਗ਼-ਏ-ਦਿੱਲੀ","ਮਖ਼ਦੂਮ ਜਹਾਨੀਆਂ","ਮੁਜੱਦਿਦ-ਏ-ਅਲਫ਼-ਏ-ਸਾਨੀ","ਗੰਜ ਸ਼ੱਕਰ"],"explanation":"ਮੁਜੱਦਿਦ ਦਾ ਅਰਥ ਹੈ ਸੁਧਾਰਕ। ਇਸੇ ਖ਼ਿਤਾਬ ਤੋਂ ਮੁਜੱਦਿਦੀ ਸ਼ਾਖਾ ਦਾ ਨਾਂ ਪਿਆ।"}),
  // https://www.iranicaonline.org/articles/serhendi-shaikh-ahmad/
  G("PGK-001-GAP-928","sufiCentres","Easy",3,
    {"stem":"Which branch took its name from the title of Sheikh Ahmad of Sirhind?","options":["Chishti-Nizami","Chishti-Sabiri","Sarwari-Qadiri","Naqshbandi-Mujaddidi"],"explanation":"His followers carried forward the Mujaddidi branch of the Naqshbandi order."},
    {"stem":"सरहिंद के शेख़ अहमद की उपाधि से किस शाखा का नाम पड़ा?","options":["चिश्ती-निज़ामी","चिश्ती-साबरी","सरवरी-क़ादरी","नक़्शबंदी-मुजद्दिदी"],"explanation":"उनके अनुयायियों ने नक़्शबंदी सिलसिले की मुजद्दिदी शाखा को आगे बढ़ाया।"},
    {"stem":"ਸਰਹਿੰਦ ਦੇ ਸ਼ੇਖ਼ ਅਹਿਮਦ ਦੇ ਖ਼ਿਤਾਬ ਤੋਂ ਕਿਹੜੀ ਸ਼ਾਖਾ ਦਾ ਨਾਂ ਪਿਆ?","options":["ਚਿਸ਼ਤੀ-ਨਿਜ਼ਾਮੀ","ਚਿਸ਼ਤੀ-ਸਾਬਰੀ","ਸਰਵਰੀ-ਕਾਦਰੀ","ਨਕਸ਼ਬੰਦੀ-ਮੁਜੱਦਿਦੀ"],"explanation":"ਉਨ੍ਹਾਂ ਦੇ ਮੁਰੀਦਾਂ ਨੇ ਨਕਸ਼ਬੰਦੀ ਸਿਲਸਿਲੇ ਦੀ ਮੁਜੱਦਿਦੀ ਸ਼ਾਖਾ ਨੂੰ ਅੱਗੇ ਤੋਰਿਆ।"}),
  // https://www.iranicaonline.org/articles/ahmad-serhendi-shaikh-outstanding-mughal-mystic-and-prolific-writer-on-sufi-themes/
  G("PGK-001-GAP-929","sufiCentres","Hard",0,
    {"stem":"Which term did Ahmad Sirhindi use for a spiritual experience in which the seeker perceives only the One?","options":["Wahdat al-Shuhud","Wahdat al-Wujud","Sama","Sulh-i-Kul"],"explanation":"Wahdat al-Shuhud concerns what the seeker perceives. Wahdat al-Wujud concerns the nature of existence."},
    {"stem":"साधक को केवल एक ही सत्ता दिखाई देने के अनुभव के लिए अहमद सरहिंदी ने कौन-सा शब्द इस्तेमाल किया?","options":["वहदत-उश-शुहूद","वहदत-उल-वुजूद","समा","सुलह-ए-कुल"],"explanation":"वहदत-उश-शुहूद साधक के अनुभव से संबंधित है। वहदत-उल-वुजूद अस्तित्व की एकता का विचार है।"},
    {"stem":"ਜਦੋਂ ਸਾਧਕ ਨੂੰ ਕੇਵਲ ਇੱਕੋ ਹਸਤੀ ਦਿਸਦੀ ਹੈ ਤਾਂ ਇਸ ਅਨੁਭਵ ਲਈ ਅਹਿਮਦ ਸਰਹਿੰਦੀ ਨੇ ਕਿਹੜਾ ਸ਼ਬਦ ਵਰਤਿਆ?","options":["ਵਹਦਤ-ਉਸ਼-ਸ਼ੁਹੂਦ","ਵਹਦਤ-ਉਲ-ਵੁਜੂਦ","ਸਮਾ","ਸੁਲਹ-ਏ-ਕੁਲ"],"explanation":"ਵਹਦਤ-ਉਸ਼-ਸ਼ੁਹੂਦ ਸਾਧਕ ਦੇ ਅਨੁਭਵ ਬਾਰੇ ਹੈ। ਵਹਦਤ-ਉਲ-ਵੁਜੂਦ ਹੋਂਦ ਦੀ ਏਕਤਾ ਦਾ ਵਿਚਾਰ ਹੈ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/116362/1/Unit-10.pdf#page=8
  G("PGK-001-GAP-930","sufiCentres","Medium",0,
    {"stem":"Which statements are correct? 1. Nizamuddin Auliya declined a royal land grant. 2. Bahauddin Zakariya supported Iltutmish against Qubacha.","options":["Both 1 and 2","Only 2","Neither 1 nor 2","Only 1"],"explanation":"Both are correct. The Chishti master kept away from court while the Suhrawardi leader intervened in Multan’s politics."},
    {"stem":"कौन-से कथन सही हैं? 1. निज़ामुद्दीन औलिया ने सुल्तान का भूमि अनुदान ठुकराया। 2. बहाउद्दीन ज़करिया ने क़ुबाचा के विरुद्ध इल्तुतमिश का साथ दिया।","options":["1 और 2 दोनों","केवल 2","न 1 और न ही 2","केवल 1"],"explanation":"दोनों सही हैं। चिश्ती संत ने दरबार से दूरी रखी और सुहरावर्दी संत ने मुल्तान की राजनीति में भाग लिया।"},
    {"stem":"ਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ? 1. ਨਿਜ਼ਾਮੁੱਦੀਨ ਔਲੀਆ ਨੇ ਸੁਲਤਾਨ ਵੱਲੋਂ ਦਿੱਤੀ ਜਾਣ ਵਾਲੀ ਜ਼ਮੀਨ ਲੈਣ ਤੋਂ ਇਨਕਾਰ ਕੀਤਾ। 2. ਬਹਾਉੱਦੀਨ ਜ਼ਕਰੀਆ ਨੇ ਕੁਬਾਚਾ ਵਿਰੁੱਧ ਇਲਤੁਤਮਿਸ਼ ਦਾ ਸਾਥ ਦਿੱਤਾ।","options":["1 ਅਤੇ 2 ਦੋਵੇਂ","ਕੇਵਲ 2","ਨਾ 1 ਤੇ ਨਾ ਹੀ 2","ਕੇਵਲ 1"],"explanation":"ਦੋਵੇਂ ਸਹੀ ਹਨ। ਚਿਸ਼ਤੀ ਸੰਤ ਨੇ ਦਰਬਾਰ ਤੋਂ ਦੂਰੀ ਰੱਖੀ ਤੇ ਸੁਹਰਾਵਰਦੀ ਸੰਤ ਨੇ ਮੁਲਤਾਨ ਦੀ ਸਿਆਸਤ ਵਿੱਚ ਹਿੱਸਾ ਲਿਆ।"}),
  // https://www.iranicaonline.org/articles/jahanara-begum/ | https://www.iranicaonline.org/articles/badaksi-molla-shah/
  G("PGK-001-GAP-931","sufiCentres","Medium",3,
    {"stem":"Which statement about Jahanara Begum is correct? 1. She joined the Chishti order under Mulla Shah. 2. She wrote a life of Muinuddin Chishti.","options":["Neither 1 nor 2","Only 1","Both 1 and 2","Only 2"],"explanation":"Only 2 is correct. Her teacher Mulla Shah was Qadiri. She wrote about a Chishti saint."},
    {"stem":"जहाँआरा बेगम के बारे में कौन-सा कथन सही है? 1. वे मुल्ला शाह से दीक्षा लेकर चिश्ती सिलसिले में शामिल हुईं। 2. उन्होंने मुईनुद्दीन चिश्ती की जीवनी लिखी।","options":["न 1 और न ही 2","केवल 1","1 और 2 दोनों","केवल 2"],"explanation":"केवल 2 सही है। उनके गुरु मुल्ला शाह क़ादरी थे। उन्होंने एक चिश्ती संत की जीवनी लिखी।"},
    {"stem":"ਜਹਾਂਆਰਾ ਬੇਗਮ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ? 1. ਉਹ ਮੁੱਲਾ ਸ਼ਾਹ ਦੀ ਮੁਰੀਦ ਬਣ ਕੇ ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਈ। 2. ਉਸ ਨੇ ਮੁਈਨੁੱਦੀਨ ਚਿਸ਼ਤੀ ਦੀ ਜੀਵਨੀ ਲਿਖੀ।","options":["ਨਾ 1 ਤੇ ਨਾ ਹੀ 2","ਕੇਵਲ 1","1 ਅਤੇ 2 ਦੋਵੇਂ","ਕੇਵਲ 2"],"explanation":"ਕੇਵਲ 2 ਸਹੀ ਹੈ। ਉਸ ਦੇ ਮੁਰਸ਼ਦ ਮੁੱਲਾ ਸ਼ਾਹ ਕਾਦਰੀ ਸਨ। ਉਸ ਨੇ ਚਿਸ਼ਤੀ ਸੰਤ ਦੀ ਜੀਵਨੀ ਲਿਖੀ।"}),
  // https://www.iranicaonline.org/articles/abd-al-rahman-cesti-17th-century-mughal-saint-and-biographer/ | https://www.iranicaonline.org/articles/serhendi-shaikh-ahmad/ | https://lahore.comsats.edu.pk/CIF/downloads/TourismDestinations.pdf#page=85
  G("PGK-001-GAP-932","sufiCentres","Medium",0,
    {"stem":"Which branch is incorrectly paired with its parent order?","options":["Sabiri – Naqshbandi","Mujaddidi – Naqshbandi","Nizami – Chishti","Sarwari – Qadiri"],"explanation":"The Sabiri and Nizami branches both belong to the Chishti order."},
    {"stem":"किस शाखा और उसके मूल सिलसिले का मिलान ग़लत है?","options":["साबरी – नक़्शबंदी","मुजद्दिदी – नक़्शबंदी","निज़ामी – चिश्ती","सरवरी – क़ादरी"],"explanation":"साबरी और निज़ामी दोनों चिश्ती सिलसिले की शाखाएँ हैं।"},
    {"stem":"ਕਿਹੜੀ ਸ਼ਾਖਾ ਦਾ ਆਪਣੇ ਮੂਲ ਸਿਲਸਿਲੇ ਨਾਲ ਮੇਲ ਗ਼ਲਤ ਹੈ?","options":["ਸਾਬਰੀ – ਨਕਸ਼ਬੰਦੀ","ਮੁਜੱਦਿਦੀ – ਨਕਸ਼ਬੰਦੀ","ਨਿਜ਼ਾਮੀ – ਚਿਸ਼ਤੀ","ਸਰਵਰੀ – ਕਾਦਰੀ"],"explanation":"ਸਾਬਰੀ ਤੇ ਨਿਜ਼ਾਮੀ ਦੋਵੇਂ ਚਿਸ਼ਤੀ ਸਿਲਸਿਲੇ ਦੀਆਂ ਸ਼ਾਖਾਵਾਂ ਹਨ।"}),
  // https://www.iranicaonline.org/articles/baqibellah-naqsbandi/ | https://ignca.gov.in/Asi_data/2090.pdf#page=74 | https://egyankosh.ac.in/bitstream/123456789/116362/1/Unit-10.pdf#page=8
  G("PGK-001-GAP-933","sufiCentres","Hard",1,
    {"stem":"Which sequence puts these events in chronological order? 1. Baqi Billah settles in Delhi. 2. Zakariya backs Iltutmish. 3. Bandagi Muhammad Ghaus settles at Uch.","options":["3 → 2 → 1","2 → 3 → 1","1 → 3 → 2","2 → 1 → 3"],"explanation":"The Multan conflict was in 1228. Ghaus settled at Uch in 1482 and Baqi Billah in Delhi in 1598–99."},
    {"stem":"घटनाओं का सही कालक्रम क्या है? 1. बाक़ी बिल्लाह दिल्ली में बसे। 2. ज़करिया ने इल्तुतमिश का साथ दिया। 3. बंदगी मुहम्मद ग़ौस उच में बसे।","options":["3 → 2 → 1","2 → 3 → 1","1 → 3 → 2","2 → 1 → 3"],"explanation":"मुल्तान का संघर्ष 1228 में हुआ। ग़ौस 1482 में उच और बाक़ी बिल्लाह 1598–99 में दिल्ली में बसे।"},
    {"stem":"ਘਟਨਾਵਾਂ ਦਾ ਸਹੀ ਸਮਾਂ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ? 1. ਬਾਕੀ ਬਿੱਲਾਹ ਦਿੱਲੀ ਵਸੇ। 2. ਜ਼ਕਰੀਆ ਨੇ ਇਲਤੁਤਮਿਸ਼ ਦਾ ਸਾਥ ਦਿੱਤਾ। 3. ਬੰਦਗੀ ਮੁਹੰਮਦ ਗ਼ੌਸ ਉੱਚ ਵਸੇ।","options":["3 → 2 → 1","2 → 3 → 1","1 → 3 → 2","2 → 1 → 3"],"explanation":"ਮੁਲਤਾਨ ਦੀ ਲੜਾਈ 1228 ਵਿੱਚ ਹੋਈ। ਗ਼ੌਸ 1482 ਵਿੱਚ ਉੱਚ ਤੇ ਬਾਕੀ ਬਿੱਲਾਹ 1598–99 ਵਿੱਚ ਦਿੱਲੀ ਵਸੇ।"}),
  // https://www.iranicaonline.org/articles/badaksi-molla-shah/ | https://www.iranicaonline.org/articles/dara-sokoh/
  G("PGK-001-GAP-934","sufiCentres","Medium",3,
    {"stem":"Which sequence follows the Qadiri line from master to disciple?","options":["Mian Mir → Dara Shikoh → Mulla Shah","Dara Shikoh → Mulla Shah → Mian Mir","Mulla Shah → Mian Mir → Dara Shikoh","Mian Mir → Mulla Shah → Dara Shikoh"],"explanation":"Mulla Shah studied under Mian Mir in Lahore and later initiated Dara Shikoh."},
    {"stem":"क़ादरी सिलसिले में गुरु से शिष्य तक सही क्रम क्या है?","options":["मियाँ मीर → दारा शिकोह → मुल्ला शाह","दारा शिकोह → मुल्ला शाह → मियाँ मीर","मुल्ला शाह → मियाँ मीर → दारा शिकोह","मियाँ मीर → मुल्ला शाह → दारा शिकोह"],"explanation":"मुल्ला शाह ने लाहौर में मियाँ मीर से शिक्षा ली और फिर दारा शिकोह को दीक्षा दी।"},
    {"stem":"ਕਾਦਰੀ ਸਿਲਸਿਲੇ ਵਿੱਚ ਮੁਰਸ਼ਦ ਤੋਂ ਮੁਰੀਦ ਤੱਕ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?","options":["ਮੀਆਂ ਮੀਰ → ਦਾਰਾ ਸ਼ਿਕੋਹ → ਮੁੱਲਾ ਸ਼ਾਹ","ਦਾਰਾ ਸ਼ਿਕੋਹ → ਮੁੱਲਾ ਸ਼ਾਹ → ਮੀਆਂ ਮੀਰ","ਮੁੱਲਾ ਸ਼ਾਹ → ਮੀਆਂ ਮੀਰ → ਦਾਰਾ ਸ਼ਿਕੋਹ","ਮੀਆਂ ਮੀਰ → ਮੁੱਲਾ ਸ਼ਾਹ → ਦਾਰਾ ਸ਼ਿਕੋਹ"],"explanation":"ਮੁੱਲਾ ਸ਼ਾਹ ਨੇ ਲਾਹੌਰ ਵਿੱਚ ਮੀਆਂ ਮੀਰ ਤੋਂ ਸਿੱਖਿਆ ਲਈ ਤੇ ਅੱਗੇ ਦਾਰਾ ਸ਼ਿਕੋਹ ਨੂੰ ਆਪਣਾ ਮੁਰੀਦ ਬਣਾਇਆ।"}),
  // https://egyankosh.ac.in/bitstream/123456789/116362/1/Unit-10.pdf#page=8 | https://www.iranicaonline.org/articles/ganj-e-sakar-farid-al-din-masud/ | https://www.iranicaonline.org/articles/dara-sokoh/ | https://www.iranicaonline.org/articles/serhendi-shaikh-ahmad/
  G("PGK-001-GAP-935","sufiCentres","Hard",1,
    {"stem":"Match Farid, Zakariya, Mian Mir and Ahmad Sirhindi, in that order, with their silsilas. 1. Qadiri  2. Naqshbandi  3. Chishti  4. Suhrawardi","options":["2, 4, 1, 3","3, 4, 1, 2","3, 1, 4, 2","4, 3, 2, 1"],"explanation":"Farid was Chishti, Zakariya Suhrawardi, Mian Mir Qadiri and Sirhindi Naqshbandi."},
    {"stem":"फ़रीद, ज़करिया, मियाँ मीर और अहमद सरहिंदी के सिलसिले इसी क्रम में चुनें। 1. क़ादरी  2. नक़्शबंदी  3. चिश्ती  4. सुहरावर्दी","options":["2, 4, 1, 3","3, 4, 1, 2","3, 1, 4, 2","4, 3, 2, 1"],"explanation":"फ़रीद चिश्ती, ज़करिया सुहरावर्दी, मियाँ मीर क़ादरी और सरहिंदी नक़्शबंदी थे।"},
    {"stem":"ਫ਼ਰੀਦ, ਜ਼ਕਰੀਆ, ਮੀਆਂ ਮੀਰ ਤੇ ਅਹਿਮਦ ਸਰਹਿੰਦੀ ਦੇ ਸਿਲਸਿਲਿਆਂ ਦਾ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਸਹੀ ਮੇਲ ਕਿਹੜਾ ਹੈ? 1. ਕਾਦਰੀ  2. ਨਕਸ਼ਬੰਦੀ  3. ਚਿਸ਼ਤੀ  4. ਸੁਹਰਾਵਰਦੀ","options":["2, 4, 1, 3","3, 4, 1, 2","3, 1, 4, 2","4, 3, 2, 1"],"explanation":"ਫ਼ਰੀਦ ਚਿਸ਼ਤੀ, ਜ਼ਕਰੀਆ ਸੁਹਰਾਵਰਦੀ, ਮੀਆਂ ਮੀਰ ਕਾਦਰੀ ਤੇ ਸਰਹਿੰਦੀ ਨਕਸ਼ਬੰਦੀ ਸਨ।"}),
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
