import { applyPgkEditorialV1 } from "../pgk-001-editorial-corrections-v1";
export type PgkMatchingLocaleV1 = "en" | "hi" | "pa";
export type PgkMatchingDifficultyV1 = "Medium" | "Hard";

type Mapping4 = readonly [number, number, number, number];
type LocalizedMatchingContent = Readonly<{
  listI: readonly [string, string, string, string];
  listII: readonly [string, string, string, string];
  explanation: string;
}>;

export type PgkMatchingConceptV1 = Readonly<{
  id: string;
  cpId: string;
  sourceQlIds: readonly string[];
  difficulty: PgkMatchingDifficultyV1;
  correctMapping: Mapping4;
  en: LocalizedMatchingContent;
  hi: LocalizedMatchingContent;
  pa: LocalizedMatchingContent;
}>;

export type PgkMatchingQuestionV1 = Readonly<{
  questionId: string;
  cpId: string;
  sourceQlIds: readonly string[];
  difficulty: PgkMatchingDifficultyV1;
  questionType: "Match the Following";
  locale: PgkMatchingLocaleV1;
  stem: string;
  listI: readonly string[];
  listII: readonly string[];
  options: readonly string[];
  correctIndex: number;
  canonicalAnswer: string;
  explanation: string;
  reviewOnly: true;
  runtimeRegistered: false;
}>;

const C = (
  id: string,
  cpId: string,
  sourceQlIds: readonly string[],
  difficulty: PgkMatchingDifficultyV1,
  correctMapping: Mapping4,
  en: LocalizedMatchingContent,
  hi: LocalizedMatchingContent,
  pa: LocalizedMatchingContent,
): PgkMatchingConceptV1 =>
  Object.freeze({ id, cpId, sourceQlIds, difficulty, correctMapping, en, hi, pa });

export const PGK_001_MATCH_FOLLOWING_CONCEPTS_V1: readonly PgkMatchingConceptV1[] = Object.freeze([
  C("PGK-001-MTF-001","PGK-001-CP-004",["PGK-001-QL-021","PGK-001-QL-027"],"Medium",[4,3,1,2],
    {listI:["Sutlej","Beas","Ravi","Chenab"],listII:["Purushni","Askini","Vipasa","Shutudri"],explanation:"The ancient names of the Sutlej, Beas, Ravi and Chenab are Shutudri, Vipasa, Purushni and Askini respectively. Parushni and Asikni are alternate spellings for the last two names."},
    {listI:["सतलुज","ब्यास","रावी","चिनाब"],listII:["पुरुष्णी","अस्किनी","विपाशा","शुतुद्री"],explanation:"सतलुज का प्राचीन नाम शुतुद्री, ब्यास का विपाशा, रावी का पुरुष्णी और चिनाब का अस्किनी दिया जाता है।"},
    {listI:["ਸਤਲੁਜ","ਬਿਆਸ","ਰਾਵੀ","ਚਨਾਬ"],listII:["ਪੁਰੁਸ਼ਣੀ","ਅਸਕਿਨੀ","ਵਿਪਾਸਾ","ਸ਼ੁਤੁਦ੍ਰੀ"],explanation:"ਵੈਦਿਕ ਲਿਖਤਾਂ ਵਿੱਚ ਸਤਲੁਜ ਲਈ ਸ਼ੁਤੁਦ੍ਰੀ, ਬਿਆਸ ਲਈ ਵਿਪਾਸਾ, ਰਾਵੀ ਲਈ ਪੁਰੁਸ਼ਣੀ ਅਤੇ ਚਨਾਬ ਲਈ ਅਸਕਿਨੀ ਨਾਂ ਮਿਲਦੇ ਹਨ।"}),
  C("PGK-001-MTF-002","PGK-001-CP-004",["PGK-001-QL-026","PGK-001-QL-027"],"Medium",[3,4,1,2],
    {listI:["Bist Doab","Bari Doab","Rachna Doab","Chaj Doab"],listII:["Ravi–Chenab","Chenab–Jhelum","Sutlej–Beas","Beas–Ravi"],explanation:"Bist lies between Sutlej and Beas, Bari between Beas and Ravi, Rachna between Ravi and Chenab, and Chaj between Chenab and Jhelum."},
    {listI:["बिस्त दोआब","बारी दोआब","रचना दोआब","चाज दोआब"],listII:["रावी–चिनाब","चिनाब–झेलम","सतलुज–ब्यास","ब्यास–रावी"],explanation:"बिस्त दोआब सतलुज–ब्यास, बारी ब्यास–रावी, रचना रावी–चिनाब और चाज चिनाब–झेलम के बीच स्थित है।"},
    {listI:["ਬਿਸਤ ਦੁਆਬ","ਬਾਰੀ ਦੁਆਬ","ਰਚਨਾ ਦੁਆਬ","ਚਾਜ ਦੁਆਬ"],listII:["ਰਾਵੀ–ਚਨਾਬ","ਚਨਾਬ–ਜਿਹਲਮ","ਸਤਲੁਜ–ਬਿਆਸ","ਬਿਆਸ–ਰਾਵੀ"],explanation:"ਬਿਸਤ ਦੁਆਬ ਸਤਲੁਜ ਤੇ ਬਿਆਸ ਦੇ ਵਿਚਕਾਰ ਹੈ। ਬਾਰੀ ਦੁਆਬ ਬਿਆਸ ਤੇ ਰਾਵੀ ਵਿਚਕਾਰ, ਰਚਨਾ ਦੁਆਬ ਰਾਵੀ ਤੇ ਚਨਾਬ ਵਿਚਕਾਰ ਅਤੇ ਚਾਜ ਦੁਆਬ ਚਨਾਬ ਤੇ ਜਿਹਲਮ ਵਿਚਕਾਰ ਹੈ।"}),

  C("PGK-001-MTF-003","PGK-001-CP-005",["PGK-001-QL-028","PGK-001-QL-029","PGK-001-QL-030"],"Hard",[3,4,2,1],
    {listI:["Bhakra Dam","Pong Dam","Ranjit Sagar Dam","Nangal structure"],listII:["Mass-concrete barrage on the Sutlej","Ravi project in Pathankot, also called Thein Dam","Concrete gravity dam with Gobind Sagar reservoir","Beas project with Maharana Pratap Sagar reservoir"],explanation:"Bhakra is the concrete gravity dam associated with Gobind Sagar, Pong is on the Beas with Maharana Pratap Sagar, Ranjit Sagar is the Ravi project in Pathankot, and Nangal is the mass-concrete barrage on the Sutlej."},
    {listI:["भाखड़ा बाँध","पोंग बाँध","रणजीत सागर बाँध","नंगल संरचना"],listII:["सतलुज पर मास-कंक्रीट बैराज","पठानकोट में रावी परियोजना, जिसे थीन बाँध भी कहते हैं","गोबिंद सागर जलाशय वाला कंक्रीट ग्रैविटी बाँध","महाराणा प्रताप सागर जलाशय वाली ब्यास परियोजना"],explanation:"भाखड़ा गोबिंद सागर से, पोंग ब्यास और महाराणा प्रताप सागर से, रणजीत सागर रावी व पठानकोट से और नंगल सतलुज पर बैराज से जुड़ा है।"},
    {listI:["ਭਾਖੜਾ ਡੈਮ","ਪੌਂਗ ਡੈਮ","ਰਣਜੀਤ ਸਾਗਰ ਡੈਮ","ਨੰਗਲ ਬੈਰਾਜ"],listII:["ਸਤਲੁਜ ਉੱਤੇ ਮਾਸ-ਕੰਕਰੀਟ ਬੈਰਾਜ","ਪਠਾਨਕੋਟ ਵਿੱਚ ਰਾਵੀ ਪ੍ਰਾਜੈਕਟ, ਜਿਸ ਨੂੰ ਥੀਨ ਡੈਮ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ","ਗੋਬਿੰਦ ਸਾਗਰ ਜਲਾਸ਼ਯ ਵਾਲਾ ਕੰਕਰੀਟ ਗ੍ਰੈਵਿਟੀ ਡੈਮ","ਮਹਾਰਾਣਾ ਪ੍ਰਤਾਪ ਸਾਗਰ ਜਲਾਸ਼ਯ ਵਾਲਾ ਬਿਆਸ ਪ੍ਰਾਜੈਕਟ"],explanation:"ਭਾਖੜਾ ਡੈਮ ਨਾਲ ਗੋਬਿੰਦ ਸਾਗਰ ਅਤੇ ਪੌਂਗ ਡੈਮ ਨਾਲ ਮਹਾਰਾਣਾ ਪ੍ਰਤਾਪ ਸਾਗਰ ਬਣਿਆ। ਰਣਜੀਤ ਸਾਗਰ ਡੈਮ ਰਾਵੀ ਉੱਤੇ ਅਤੇ ਨੰਗਲ ਬੈਰਾਜ ਸਤਲੁਜ ਉੱਤੇ ਹੈ।"}),
  C("PGK-001-MTF-004","PGK-001-CP-005",["PGK-001-QL-031","PGK-001-QL-032","PGK-001-QL-034"],"Hard",[3,1,2,4],
    {listI:["Sirhind Canal","Upper Bari Doab Canal","Nangal Hydel Channel","Beas–Sutlej Link"],listII:["Madhopur Headworks on the Ravi","Part of the Bhakra–Nangal water-conductor system","Ropar Headworks on the Sutlej","Transfers Beas water toward the Sutlej system"],explanation:"Sirhind Canal is tied to Ropar Headworks, UBDC to Madhopur Headworks, Nangal Hydel Channel to the Bhakra–Nangal system, and the Beas–Sutlej Link transfers Beas water toward the Sutlej system."},
    {listI:["सरहिंद नहर","अपर बारी दोआब नहर","नंगल हाइडल चैनल","ब्यास–सतलुज लिंक"],listII:["रावी पर माधोपुर हेडवर्क्स","भाखड़ा–नंगल जल-वाहक प्रणाली का हिस्सा","सतलुज पर रोपड़ हेडवर्क्स","ब्यास का पानी सतलुज प्रणाली की ओर ले जाता है"],explanation:"सरहिंद नहर रोपड़ हेडवर्क्स, अपर बारी दोआब नहर माधोपुर हेडवर्क्स, नंगल हाइडल चैनल भाखड़ा–नंगल प्रणाली और ब्यास–सतलुज लिंक जल स्थानांतरण से जुड़ा है।"},
    {listI:["ਸਰਹਿੰਦ ਨਹਿਰ","ਅੱਪਰ ਬਾਰੀ ਦੁਆਬ ਨਹਿਰ","ਨੰਗਲ ਹਾਈਡਲ ਚੈਨਲ","ਬਿਆਸ–ਸਤਲੁਜ ਲਿੰਕ"],listII:["ਰਾਵੀ ਉੱਤੇ ਮਾਧੋਪੁਰ ਹੈੱਡਵਰਕਸ","ਭਾਖੜਾ–ਨੰਗਲ ਪ੍ਰਾਜੈਕਟ ਦਾ ਹਿੱਸਾ","ਸਤਲੁਜ ਉੱਤੇ ਰੋਪੜ ਹੈੱਡਵਰਕਸ","ਬਿਆਸ ਦਾ ਪਾਣੀ ਸਤਲੁਜ ਵੱਲ ਮੋੜਨ ਵਾਲਾ ਪ੍ਰਾਜੈਕਟ"],explanation:"ਸਰਹਿੰਦ ਨਹਿਰ ਰੋਪੜ ਦੇ ਹੈੱਡਵਰਕਸ ਤੋਂ ਅਤੇ ਅੱਪਰ ਬਾਰੀ ਦੁਆਬ ਨਹਿਰ ਮਾਧੋਪੁਰ ਦੇ ਹੈੱਡਵਰਕਸ ਤੋਂ ਨਿਕਲਦੀ ਹੈ। ਨੰਗਲ ਹਾਈਡਲ ਚੈਨਲ ਭਾਖੜਾ–ਨੰਗਲ ਪ੍ਰਾਜੈਕਟ ਦਾ ਹਿੱਸਾ ਹੈ। ਬਿਆਸ–ਸਤਲੁਜ ਲਿੰਕ ਬਿਆਸ ਦਾ ਪਾਣੀ ਸਤਲੁਜ ਵੱਲ ਲੈ ਜਾਂਦਾ ਹੈ।"}),

  C("PGK-001-MTF-005","PGK-001-CP-012",["PGK-001-QL-078","PGK-001-QL-079"],"Medium",[2,4,1,3],
    {listI:["Guru Angad Dev","Guru Amar Das","Guru Ram Das","Guru Arjan Dev"],listII:["Ramdaspur, later Amritsar","Promotion and systematisation of Gurmukhi","Compilation of the Adi Granth","Manji system and Goindwal"],explanation:"Guru Angad Dev promoted Gurmukhi and Guru Amar Das organised the Manji system at Goindwal. Guru Ram Das founded Ramdaspur, later Amritsar, where Guru Arjan Dev compiled the Adi Granth."},
    {listI:["गुरु अंगद देव","गुरु अमर दास","गुरु राम दास","गुरु अर्जन देव"],listII:["रामदासपुर, जो आगे अमृतसर बना","गुरमुखी को व्यवस्थित और प्रचलित करना","आदि ग्रंथ का संकलन","मंजी प्रणाली और गोइंदवाल"],explanation:"गुरु अंगद देव जी ने गुरमुखी को बढ़ावा दिया और गुरु अमर दास जी ने गोइंदवाल में मंजी प्रणाली चलाई। गुरु राम दास जी ने रामदासपुर बसाया, जिसे आज अमृतसर कहते हैं। वहीं गुरु अर्जन देव जी ने आदि ग्रंथ का संकलन किया।"},
    {listI:["ਗੁਰੂ ਅੰਗਦ ਦੇਵ","ਗੁਰੂ ਅਮਰ ਦਾਸ","ਗੁਰੂ ਰਾਮ ਦਾਸ","ਗੁਰੂ ਅਰਜਨ ਦੇਵ"],listII:["ਰਾਮਦਾਸਪੁਰ, ਜੋ ਬਾਅਦ ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਬਣਿਆ","ਗੁਰਮੁਖੀ ਨੂੰ ਵਿਵਸਥਿਤ ਅਤੇ ਪ੍ਰਚਲਿਤ ਕਰਨਾ","ਆਦਿ ਗ੍ਰੰਥ ਦਾ ਸੰਕਲਨ","ਮੰਜੀ ਪ੍ਰਣਾਲੀ ਅਤੇ ਗੋਇੰਦਵਾਲ"],explanation:"ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੇ ਗੁਰਮੁਖੀ ਦਾ ਪ੍ਰਚਾਰ ਕੀਤਾ ਤੇ ਗੁਰੂ ਅਮਰ ਦਾਸ ਜੀ ਨੇ ਗੋਇੰਦਵਾਲ ਵਿਖੇ ਮੰਜੀ ਪ੍ਰਣਾਲੀ ਚਲਾਈ। ਗੁਰੂ ਰਾਮ ਦਾਸ ਜੀ ਨੇ ਰਾਮਦਾਸਪੁਰ ਵਸਾਇਆ ਜਿਸ ਨੂੰ ਅੱਜ ਅੰਮ੍ਰਿਤਸਰ ਕਹਿੰਦੇ ਹਨ। ਉੱਥੇ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ ਆਦਿ ਗ੍ਰੰਥ ਦੀ ਸੰਪਾਦਨਾ ਕੀਤੀ।"}),
  C("PGK-001-MTF-006","PGK-001-CP-012",["PGK-001-QL-077","PGK-001-QL-080","PGK-001-QL-082","PGK-001-QL-083"],"Hard",[4,2,1,3],
    {listI:["Guru Hargobind","Guru Tegh Bahadur","Guru Gobind Singh","Guru Nanak Dev"],listII:["Khalsa founded at Anandpur Sahib in 1699","Martyrdom at Delhi in 1675","Kartarpur as an important centre of his later life","Akal Takht and Miri-Piri"],explanation:"Guru Nanak Dev settled at Kartarpur and Guru Hargobind established the Akal Takht as an expression of Miri-Piri. Guru Tegh Bahadur was martyred in Delhi in 1675. His son Guru Gobind Singh founded the Khalsa at Anandpur Sahib in 1699."},
    {listI:["गुरु हरगोबिंद","गुरु तेग बहादुर","गुरु गोबिंद सिंह","गुरु नानक देव"],listII:["1699 में आनंदपुर साहिब में खालसा की स्थापना","1675 में दिल्ली में शहादत","जीवन के उत्तरकाल का महत्वपूर्ण केंद्र करतारपुर","अकाल तख्त और मीरी-पीरी"],explanation:"गुरु नानक देव जी करतारपुर में बसे और गुरु हरगोबिंद जी ने मीरी-पीरी के आदर्श के अनुरूप अकाल तख्त की स्थापना की। गुरु तेग बहादुर जी ने 1675 में दिल्ली में शहादत दी। उनके पुत्र गुरु गोबिंद सिंह जी ने 1699 में आनंदपुर साहिब में खालसा पंथ की स्थापना की।"},
    {listI:["ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ","ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ","ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ","ਗੁਰੂ ਨਾਨਕ ਦੇਵ"],listII:["1699 ਵਿੱਚ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਵਿਖੇ ਖ਼ਾਲਸੇ ਦੀ ਸਾਜਨਾ","1675 ਵਿੱਚ ਦਿੱਲੀ ਵਿੱਚ ਸ਼ਹਾਦਤ","ਜੀਵਨ ਦੇ ਆਖ਼ਰੀ ਦੌਰ ਦਾ ਮਹੱਤਵਪੂਰਨ ਕੇਂਦਰ ਕਰਤਾਰਪੁਰ","ਅਕਾਲ ਤਖ਼ਤ ਅਤੇ ਮੀਰੀ-ਪੀਰੀ"],explanation:"ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਆਪਣੇ ਜੀਵਨ ਦੇ ਅਖ਼ੀਰਲੇ ਸਾਲ ਕਰਤਾਰਪੁਰ ਵਿਖੇ ਬਿਤਾਏ। ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਜੀ ਨੇ ਅਕਾਲ ਤਖ਼ਤ ਦੀ ਸਥਾਪਨਾ ਕੀਤੀ ਅਤੇ ਮੀਰੀ-ਪੀਰੀ ਦਾ ਸਿਧਾਂਤ ਅਮਲ ਵਿੱਚ ਲਿਆਂਦਾ। ਗੁਰੂ ਤੇਗ ਬਹਾਦਰ ਜੀ ਨੇ 1675 ਵਿੱਚ ਦਿੱਲੀ ਵਿਖੇ ਸ਼ਹੀਦੀ ਦਿੱਤੀ। ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ 1699 ਵਿੱਚ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਵਿਖੇ ਖ਼ਾਲਸਾ ਪੰਥ ਸਾਜਿਆ।"}),

  C("PGK-001-MTF-007","PGK-001-CP-014",["PGK-001-QL-094","PGK-001-QL-095"],"Medium",[2,4,1,3],
    {listI:["Ahluwalia Misl","Ramgarhia Misl","Sukerchakia Misl","Kanhaiya Misl"],listII:["Charat Singh","Jassa Singh Ahluwalia","Jai Singh Kanhaiya","Jassa Singh Ramgarhia"],explanation:"The two leaders named Jassa Singh led different misls. Ahluwalia led the Ahluwalia Misl and Ramgarhia led the Ramgarhia Misl. Charat Singh led the Sukerchakia Misl and Jai Singh led the Kanhaiya Misl."},
    {listI:["आहलूवालिया मिसल","रामगढ़िया मिसल","शुकरचकिया मिसल","कन्हैया मिसल"],listII:["चढ़त सिंह","जस्सा सिंह आहलूवालिया","जय सिंह कन्हैया","जस्सा सिंह रामगढ़िया"],explanation:"जस्सा सिंह नाम के दो अलग-अलग नेता थे। जस्सा सिंह आहलूवालिया ने आहलूवालिया मिसल और जस्सा सिंह रामगढ़िया ने रामगढ़िया मिसल का नेतृत्व किया। चढ़त सिंह शुकरचकिया और जय सिंह कन्हैया मिसल के नेता थे।"},
    {listI:["ਆਹਲੂਵਾਲੀਆ ਮਿਸਲ","ਰਾਮਗੜ੍ਹੀਆ ਮਿਸਲ","ਸ਼ੁਕਰਚੱਕੀਆ ਮਿਸਲ","ਕਨ੍ਹਈਆ ਮਿਸਲ"],listII:["ਚੜ੍ਹਤ ਸਿੰਘ","ਜੱਸਾ ਸਿੰਘ ਆਹਲੂਵਾਲੀਆ","ਜੈ ਸਿੰਘ ਕਨ੍ਹਈਆ","ਜੱਸਾ ਸਿੰਘ ਰਾਮਗੜ੍ਹੀਆ"],explanation:"ਜੱਸਾ ਸਿੰਘ ਨਾਂ ਦੇ ਦੋ ਵੱਖਰੇ ਆਗੂ ਸਨ। ਜੱਸਾ ਸਿੰਘ ਆਹਲੂਵਾਲੀਆ ਨੇ ਆਹਲੂਵਾਲੀਆ ਮਿਸਲ ਤੇ ਜੱਸਾ ਸਿੰਘ ਰਾਮਗੜ੍ਹੀਆ ਨੇ ਰਾਮਗੜ੍ਹੀਆ ਮਿਸਲ ਦੀ ਅਗਵਾਈ ਕੀਤੀ। ਚੜ੍ਹਤ ਸਿੰਘ ਸ਼ੁਕਰਚੱਕੀਆ ਤੇ ਜੈ ਸਿੰਘ ਕਨ੍ਹਈਆ ਮਿਸਲ ਦੇ ਆਗੂ ਸਨ।"}),
  C("PGK-001-MTF-008","PGK-001-CP-014",["PGK-001-QL-091","PGK-001-QL-092","PGK-001-QL-093"],"Hard",[3,1,4,2],
    {listI:["Sarbat Khalsa","Gurmata","Rakhi","Dal Khalsa"],listII:["Collective decision of the Sikh assembly","Confederate Sikh force organised at Amritsar in 1748","Collective assembly of the Khalsa","Protection arrangement linked with a share of revenue"],explanation:"Sarbat Khalsa was the assembly and a Gurmata was its collective decision. Villages paid a share of revenue for protection under Rakhi. The Dal Khalsa was the military force organised at Amritsar in 1748."},
    {listI:["सरबत खालसा","गुरमता","राखी","दल खालसा"],listII:["सिख सभा का सामूहिक निर्णय","1748 में अमृतसर में संगठित संघीय सिख बल","खालसा की सामूहिक सभा","राजस्व के हिस्से से जुड़ी सुरक्षा व्यवस्था"],explanation:"सरबत खालसा सभा थी और उसका सामूहिक निर्णय गुरमता कहलाता था। राखी के तहत गाँव सुरक्षा के बदले राजस्व का हिस्सा देते थे। दल खालसा का गठन 1748 में अमृतसर में सैन्य संगठन के रूप में हुआ।"},
    {listI:["ਸਰਬੱਤ ਖ਼ਾਲਸਾ","ਗੁਰਮਤਾ","ਰਾਖੀ","ਦਲ ਖ਼ਾਲਸਾ"],listII:["ਸਰਬੱਤ ਖ਼ਾਲਸਾ ਦਾ ਸਾਂਝਾ ਫ਼ੈਸਲਾ","1748 ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਵਿਖੇ ਸੰਗਠਿਤ ਸੰਘੀ ਸਿੱਖ ਫ਼ੌਜ","ਖ਼ਾਲਸੇ ਦੀ ਸਾਂਝੀ ਸਭਾ","ਮਾਲੀਏ ਦੇ ਹਿੱਸੇ ਬਦਲੇ ਸੁਰੱਖਿਆ"],explanation:"ਸਰਬੱਤ ਖ਼ਾਲਸਾ ਇਕੱਠ ਸੀ ਤੇ ਉਸ ਦਾ ਸਾਂਝਾ ਫ਼ੈਸਲਾ ਗੁਰਮਤਾ ਸੀ। ਰਾਖੀ ਪ੍ਰਥਾ ਅਧੀਨ ਪਿੰਡ ਸੁਰੱਖਿਆ ਬਦਲੇ ਮਾਲੀਏ ਦਾ ਹਿੱਸਾ ਦਿੰਦੇ ਸਨ। ਦਲ ਖ਼ਾਲਸਾ 1748 ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਵਿਖੇ ਬਣਿਆ ਫ਼ੌਜੀ ਸੰਗਠਨ ਸੀ।"}),

  C("PGK-001-MTF-009","PGK-001-CP-015",["PGK-001-QL-101"],"Medium",[3,1,4,2],
    {listI:["Raja Dhian Singh","Fakir Aziz-ud-Din","Diwan Bhiwani Das","Hari Singh Nalwa"],listII:["Foreign Minister","Military commander","Prime Minister","Finance Minister"],explanation:"Fakir Aziz-ud-Din managed foreign relations and Diwan Bhiwani Das managed revenue and expenditure. Raja Dhian Singh was prime minister and Hari Singh Nalwa commanded troops."},
    {listI:["राजा ध्यान सिंह","फ़कीर अज़ीजुद्दीन","दीवान भवानी दास","हरि सिंह नलवा"],listII:["विदेश मंत्री","सैन्य कमांडर","प्रधान मंत्री","वित्त मंत्री"],explanation:"विदेश और वित्त विभाग अलग थे। फ़कीर अज़ीजुद्दीन विदेशी संबंध और दीवान भवानी दास आय-व्यय संभालते थे। राजा ध्यान सिंह प्रधानमंत्री और हरि सिंह नलवा सेनापति थे।"},
    {listI:["ਰਾਜਾ ਧਿਆਨ ਸਿੰਘ","ਫ਼ਕੀਰ ਅਜ਼ੀਜ਼ਉੱਦੀਨ","ਦੀਵਾਨ ਭਵਾਨੀ ਦਾਸ","ਹਰੀ ਸਿੰਘ ਨਲਵਾ"],listII:["ਵਿਦੇਸ਼ ਮੰਤਰੀ","ਫ਼ੌਜੀ ਕਮਾਂਡਰ","ਪ੍ਰਧਾਨ ਮੰਤਰੀ","ਵਿੱਤ ਮੰਤਰੀ"],explanation:"ਵਿਦੇਸ਼ ਤੇ ਵਿੱਤ ਦੇ ਮਹਿਕਮੇ ਵੱਖਰੇ ਸਨ। ਫ਼ਕੀਰ ਅਜ਼ੀਜ਼ਉੱਦੀਨ ਵਿਦੇਸ਼ੀ ਸੰਬੰਧ ਤੇ ਦੀਵਾਨ ਭਵਾਨੀ ਦਾਸ ਆਮਦਨ ਤੇ ਖ਼ਰਚ ਸੰਭਾਲਦੇ ਸਨ। ਰਾਜਾ ਧਿਆਨ ਸਿੰਘ ਪ੍ਰਧਾਨ ਮੰਤਰੀ ਸਨ ਤੇ ਹਰੀ ਸਿੰਘ ਨਲਵਾ ਫ਼ੌਜ ਦੀ ਅਗਵਾਈ ਕਰਦੇ ਸਨ।"}),
  C("PGK-001-MTF-010","PGK-001-CP-015",["PGK-001-QL-102","PGK-001-QL-103"],"Hard",[2,4,1,3],
    {listI:["Suba","Mauza","Fauj-i-Khas","Lahore city police"],listII:["General Ventura","Nazim","Kotwal Imam Bakhsh","Muqaddam"],explanation:"A Suba was a province under a Nazim, while a Mauza was a village under a Muqaddam. Ventura helped train the Fauj-i-Khas. Kotwal Imam Bakhsh oversaw policing in Lahore."},
    {listI:["सूबा","मौजा","फौज-ए-ख़ास","लाहौर नगर पुलिस"],listII:["जनरल वेंतूरा","नाज़िम","कोतवाल इमाम बख्श","मुकद्दम"],explanation:"सूबा एक प्रांत था जिसका प्रमुख नाज़िम था। मौज़ा गाँव था जिसका मुखिया मुकद्दम था। वेंतूरा ने फौज-ए-ख़ास को प्रशिक्षण दिया और कोतवाल इमाम बख्श ने लाहौर की पुलिस व्यवस्था संभाली।"},
    {listI:["ਸੂਬਾ","ਮੌਜਾ","ਫ਼ੌਜ-ਏ-ਖ਼ਾਸ","ਲਾਹੌਰ ਦੀ ਪੁਲਿਸ"],listII:["ਜਨਰਲ ਵੈਂਤੂਰਾ","ਨਾਜ਼ਿਮ","ਕੋਤਵਾਲ ਇਮਾਮ ਬਖ਼ਸ਼","ਮੁਕੱਦਮ"],explanation:"ਸੂਬੇ ਦਾ ਮੁਖੀ ਨਾਜ਼ਿਮ ਸੀ ਤੇ ਮੌਜਾ ਭਾਵ ਪਿੰਡ ਦਾ ਮੁਖੀ ਮੁਕੱਦਮ ਸੀ। ਵੈਂਤੂਰਾ ਨੇ ਫ਼ੌਜ-ਏ-ਖ਼ਾਸ ਨੂੰ ਸਿਖਲਾਈ ਦਿੱਤੀ। ਕੋਤਵਾਲ ਇਮਾਮ ਬਖ਼ਸ਼ ਲਾਹੌਰ ਦੀ ਪੁਲਿਸ ਦਾ ਕੰਮ ਸੰਭਾਲਦੇ ਸਨ।"}),

  C("PGK-001-MTF-011","PGK-001-CP-016",["PGK-001-QL-106"],"Hard",[2,4,1,3],
    {listI:["Mudki","Ferozeshah","Aliwal","Sobraon"],listII:["28 January 1846","18 December 1845","10 February 1846","21–22 December 1845"],explanation:"The first two battles were only days apart in December 1845. Mudki came on 18 December and Ferozeshah on 21–22 December. Aliwal followed on 28 January 1846 and Sobraon on 10 February 1846."},
    {listI:["मुदकी","फिरोज़शाह","आलीवाल","सभराओं"],listII:["28 जनवरी 1846","18 दिसंबर 1845","10 फरवरी 1846","21–22 दिसंबर 1845"],explanation:"पहली दो लड़ाइयाँ दिसंबर 1845 में कुछ दिनों के अंतर से हुईं। मुदकी की लड़ाई 18 दिसंबर और फिरोजशाह की 21–22 दिसंबर को हुई। इसके बाद अलीवाल की लड़ाई 28 जनवरी 1846 और सभराओं की 10 फरवरी 1846 को हुई।"},
    {listI:["ਮੁਦਕੀ","ਫ਼ਿਰੋਜ਼ਸ਼ਾਹ","ਆਲੀਵਾਲ","ਸਭਰਾਉਂ"],listII:["28 ਜਨਵਰੀ 1846","18 ਦਸੰਬਰ 1845","10 ਫ਼ਰਵਰੀ 1846","21–22 ਦਸੰਬਰ 1845"],explanation:"ਪਹਿਲੀਆਂ ਦੋ ਲੜਾਈਆਂ ਦਸੰਬਰ 1845 ਵਿੱਚ ਕੁਝ ਦਿਨਾਂ ਦੇ ਫ਼ਰਕ ਨਾਲ ਹੋਈਆਂ। ਮੁਦਕੀ ਦੀ ਲੜਾਈ 18 ਦਸੰਬਰ ਤੇ ਫ਼ਿਰੋਜ਼ਸ਼ਾਹ ਦੀ 21–22 ਦਸੰਬਰ ਨੂੰ ਹੋਈ। ਫਿਰ ਆਲੀਵਾਲ ਦੀ ਲੜਾਈ 28 ਜਨਵਰੀ 1846 ਤੇ ਸਭਰਾਉਂ ਦੀ 10 ਫ਼ਰਵਰੀ 1846 ਨੂੰ ਹੋਈ।"}),
  C("PGK-001-MTF-012","PGK-001-CP-016",["PGK-001-QL-107","PGK-001-QL-108","PGK-001-QL-110"],"Hard",[3,1,4,2],
    {listI:["Treaty of Lahore","Treaty of Amritsar","Treaty of Bhairowal","Annexation of Punjab"],listII:["16 March 1846","29 March 1849","9 March 1846","December 1846"],explanation:"The treaties of Lahore and Amritsar were a week apart, on 9 March 1846 and 16 March 1846 respectively. Bhairowal followed in December 1846. Annexation came after the second war, on 29 March 1849."},
    {listI:["लाहौर की संधि","अमृतसर की संधि","भैरोंवाल की संधि","पंजाब का विलय"],listII:["16 मार्च 1846","29 मार्च 1849","9 मार्च 1846","दिसंबर 1846"],explanation:"लाहौर की संधि 9 मार्च 1846 को हुई और एक सप्ताह बाद 16 मार्च 1846 को अमृतसर की संधि हुई। भैरोवाल की संधि दिसंबर 1846 में हुई। दूसरे युद्ध के बाद 29 मार्च 1849 को अंग्रेज़ों ने पंजाब का विलय किया।"},
    {listI:["ਲਾਹੌਰ ਦੀ ਸੰਧੀ","ਅੰਮ੍ਰਿਤਸਰ ਦੀ ਸੰਧੀ","ਭੈਰੋਵਾਲ ਦੀ ਸੰਧੀ","ਪੰਜਾਬ ਨੂੰ ਅੰਗਰੇਜ਼ੀ ਰਾਜ ਵਿੱਚ ਮਿਲਾਉਣਾ"],listII:["16 ਮਾਰਚ 1846","29 ਮਾਰਚ 1849","9 ਮਾਰਚ 1846","ਦਸੰਬਰ 1846"],explanation:"ਲਾਹੌਰ ਦੀ ਸੰਧੀ 9 ਮਾਰਚ 1846 ਨੂੰ ਅਤੇ ਅੰਮ੍ਰਿਤਸਰ ਦੀ ਸੰਧੀ 16 ਮਾਰਚ 1846 ਨੂੰ ਹੋਈ। ਭੈਰੋਵਾਲ ਦੀ ਸੰਧੀ ਦਸੰਬਰ 1846 ਵਿੱਚ ਹੋਈ। ਦੂਜੀ ਐਂਗਲੋ-ਸਿੱਖ ਜੰਗ ਮਗਰੋਂ ਅੰਗਰੇਜ਼ਾਂ ਨੇ 29 ਮਾਰਚ 1849 ਨੂੰ ਪੰਜਾਬ ਆਪਣੇ ਰਾਜ ਵਿੱਚ ਮਿਲਾ ਲਿਆ।"}),

  C("PGK-001-MTF-013","PGK-001-CP-018",["PGK-001-QL-119","PGK-001-QL-121","PGK-001-QL-122","PGK-001-QL-123"],"Medium",[4,2,1,3],
    {listI:["Partition of Punjab","PEPSU inaugurated","PEPSU merged with Punjab","Punjab reorganisation appointed day"],listII:["1 November 1956","15 July 1948","1 November 1966","1947"],explanation:"Partition in 1947 preceded the inauguration of PEPSU on 15 July 1948. Two changes took effect on the same calendar date ten years apart. PEPSU merged with Punjab on 1 November 1956 and Punjab was reorganised on 1 November 1966."},
    {listI:["पंजाब का विभाजन","पेप्सू का उद्घाटन","पेप्सू का पंजाब में विलय","पंजाब पुनर्गठन का नियत दिन"],listII:["1 नवंबर 1956","15 जुलाई 1948","1 नवंबर 1966","1947"],explanation:"विभाजन 1947 में हुआ और पेप्सू का उद्घाटन 15 जुलाई 1948 को हुआ। अगली दोनों घटनाओं में दिन और महीना समान हैं लेकिन वर्षों में दस साल का अंतर है। पेप्सू 1 नवंबर 1956 को पंजाब में मिला और 1 नवंबर 1966 को पंजाब का पुनर्गठन हुआ।"},
    {listI:["ਪੰਜਾਬ ਦੀ ਵੰਡ","ਪੈਪਸੂ ਦਾ ਉਦਘਾਟਨ","ਪੈਪਸੂ ਦਾ ਪੰਜਾਬ ਵਿੱਚ ਰਲੇਵਾਂ","ਪੰਜਾਬ ਪੁਨਰਗਠਨ ਲਾਗੂ ਹੋਣ ਦੀ ਤਾਰੀਖ਼"],listII:["1 ਨਵੰਬਰ 1956","15 ਜੁਲਾਈ 1948","1 ਨਵੰਬਰ 1966","1947"],explanation:"ਪੰਜਾਬ ਦੀ ਵੰਡ 1947 ਵਿੱਚ ਹੋਈ। ਪੈਪਸੂ ਦਾ ਉਦਘਾਟਨ 15 ਜੁਲਾਈ 1948 ਨੂੰ ਹੋਇਆ ਅਤੇ ਇਹ 1 ਨਵੰਬਰ 1956 ਨੂੰ ਪੰਜਾਬ ਵਿੱਚ ਰਲਿਆ। ਪੰਜਾਬ ਦਾ ਪੁਨਰਗਠਨ 1 ਨਵੰਬਰ 1966 ਨੂੰ ਲਾਗੂ ਹੋਇਆ।"}),
  C("PGK-001-MTF-014","PGK-001-CP-018",["PGK-001-QL-123"],"Hard",[2,4,1,3],
    {listI:["Haryana","Chandigarh","Specified hill territories","Punjab Reorganisation Act"],listII:["Transferred to Himachal Pradesh","New state formed from Punjab","Enacted on 18 September 1966","Became a Union Territory and shared capital"],explanation:"The Act was enacted on 18 September 1966. Haryana became a state and Chandigarh became a Union Territory serving as the capital of both Punjab and Haryana. The specified hill areas went to Himachal Pradesh."},
    {listI:["हरियाणा","चंडीगढ़","निर्दिष्ट पहाड़ी क्षेत्र","पंजाब पुनर्गठन अधिनियम"],listII:["हिमाचल प्रदेश को स्थानांतरित","पंजाब से बना नया राज्य","18 सितंबर 1966 को अधिनियमित","केंद्र शासित प्रदेश और साझा राजधानी बना"],explanation:"अधिनियम 18 सितंबर 1966 को बना। हरियाणा राज्य बना और चंडीगढ़ केंद्रशासित प्रदेश बनकर पंजाब और हरियाणा दोनों की राजधानी बना। निर्धारित पहाड़ी क्षेत्र हिमाचल प्रदेश में मिले।"},
    {listI:["ਹਰਿਆਣਾ","ਚੰਡੀਗੜ੍ਹ","ਨਿਰਧਾਰਤ ਪਹਾੜੀ ਇਲਾਕੇ","ਪੰਜਾਬ ਪੁਨਰਗਠਨ ਐਕਟ"],listII:["ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼ ਨੂੰ ਤਬਦੀਲ","ਪੰਜਾਬ ਤੋਂ ਬਣਿਆ ਨਵਾਂ ਰਾਜ","18 ਸਤੰਬਰ 1966 ਨੂੰ ਕਾਨੂੰਨ ਬਣਿਆ","ਕੇਂਦਰ ਸ਼ਾਸਿਤ ਪ੍ਰਦੇਸ਼ ਅਤੇ ਸਾਂਝੀ ਰਾਜਧਾਨੀ ਬਣਿਆ"],explanation:"ਕਾਨੂੰਨ 18 ਸਤੰਬਰ 1966 ਨੂੰ ਬਣਿਆ। ਹਰਿਆਣਾ ਸੂਬਾ ਬਣਿਆ ਤੇ ਚੰਡੀਗੜ੍ਹ ਕੇਂਦਰ ਸ਼ਾਸਿਤ ਪ੍ਰਦੇਸ਼ ਬਣ ਕੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਦੋਵਾਂ ਦੀ ਰਾਜਧਾਨੀ ਬਣਿਆ। ਨਿਰਧਾਰਤ ਪਹਾੜੀ ਇਲਾਕੇ ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼ ਵਿੱਚ ਮਿਲੇ।"}),

  C("PGK-001-MTF-015","PGK-001-CP-020",["PGK-001-QL-133","PGK-001-QL-134","PGK-001-QL-135"],"Medium",[3,1,4,2],
    {listI:["Punjab population","Literacy rate","Overall sex ratio","Child sex ratio"],listII:["75.84%","846","About 2.77 crore","895"],explanation:"Census 2011 recorded Punjab's population at about 2.77 crore, literacy at 75.84%, overall sex ratio at 895 and child sex ratio at 846."},
    {listI:["पंजाब की जनसंख्या","साक्षरता दर","कुल लिंगानुपात","बाल लिंगानुपात"],listII:["75.84%","846","लगभग 2.77 करोड़","895"],explanation:"जनगणना 2011 में पंजाब की जनसंख्या लगभग 2.77 करोड़, साक्षरता 75.84%, कुल लिंगानुपात 895 और बाल लिंगानुपात 846 था।"},
    {listI:["ਪੰਜਾਬ ਦੀ ਆਬਾਦੀ","ਸਾਖਰਤਾ ਦਰ","ਕੁੱਲ ਲਿੰਗ ਅਨੁਪਾਤ","ਬਾਲ ਲਿੰਗ ਅਨੁਪਾਤ"],listII:["75.84%","846","ਲਗਭਗ 2.77 ਕਰੋੜ","895"],explanation:"2011 ਦੀ ਮਰਦਮਸ਼ੁਮਾਰੀ ਮੁਤਾਬਕ ਪੰਜਾਬ ਦੀ ਆਬਾਦੀ ਲਗਭਗ 2.77 ਕਰੋੜ ਅਤੇ ਸਾਖਰਤਾ ਦਰ 75.84% ਸੀ। ਹਰ 1,000 ਮਰਦਾਂ ਪਿੱਛੇ 895 ਔਰਤਾਂ ਸਨ। ਬੱਚਿਆਂ ਵਿੱਚ ਇਹ ਅਨੁਪਾਤ ਹਰ 1,000 ਮੁੰਡਿਆਂ ਪਿੱਛੇ 846 ਕੁੜੀਆਂ ਸੀ।"}),
  C("PGK-001-MTF-016","PGK-001-CP-020",["PGK-001-QL-139"],"Hard",[4,2,1,3],
    {listI:["Ludhiana","Hoshiarpur","Mansa","Bathinda"],listII:["Lowest district literacy","Highest district literacy","Lowest district sex ratio","Highest district population density"],explanation:"In Census 2011 Punjab, Ludhiana had the highest density, Hoshiarpur the highest literacy, Mansa the lowest literacy and Bathinda the lowest sex ratio."},
    {listI:["लुधियाना","होशियारपुर","मानसा","बठिंडा"],listII:["सबसे कम जिला साक्षरता","सबसे अधिक जिला साक्षरता","सबसे कम जिला लिंगानुपात","सबसे अधिक जिला जनसंख्या घनत्व"],explanation:"जनगणना 2011 में लुधियाना का घनत्व सबसे अधिक, होशियारपुर की साक्षरता सबसे अधिक, मानसा की साक्षरता सबसे कम और बठिंडा का लिंगानुपात सबसे कम था।"},
    {listI:["ਲੁਧਿਆਣਾ","ਹੁਸ਼ਿਆਰਪੁਰ","ਮਾਨਸਾ","ਬਠਿੰਡਾ"],listII:["ਸਭ ਤੋਂ ਘੱਟ ਜ਼ਿਲ੍ਹਾ ਸਾਖਰਤਾ","ਸਭ ਤੋਂ ਵੱਧ ਜ਼ਿਲ੍ਹਾ ਸਾਖਰਤਾ","ਸਭ ਤੋਂ ਘੱਟ ਜ਼ਿਲ੍ਹਾ ਲਿੰਗ ਅਨੁਪਾਤ","ਸਭ ਤੋਂ ਵੱਧ ਜ਼ਿਲ੍ਹਾ ਆਬਾਦੀ ਦੀ ਘਣਤਾ"],explanation:"2011 ਦੀ ਮਰਦਮਸ਼ੁਮਾਰੀ ਮੁਤਾਬਕ ਪੰਜਾਬ ਵਿੱਚ ਆਬਾਦੀ ਦੀ ਘਣਤਾ ਸਭ ਤੋਂ ਵੱਧ ਲੁਧਿਆਣਾ ਜ਼ਿਲ੍ਹੇ ਦੀ ਸੀ। ਸਾਖਰਤਾ ਦਰ ਸਭ ਤੋਂ ਵੱਧ ਹੁਸ਼ਿਆਰਪੁਰ ਅਤੇ ਸਭ ਤੋਂ ਘੱਟ ਮਾਨਸਾ ਦੀ ਸੀ। ਬਠਿੰਡਾ ਦਾ ਲਿੰਗ ਅਨੁਪਾਤ ਸਭ ਤੋਂ ਘੱਟ ਸੀ।"}),

  C("PGK-001-MTF-017","PGK-001-CP-022",["PGK-001-QL-148","PGK-001-QL-149","PGK-001-QL-150","PGK-001-QL-151"],"Medium",[2,4,1,3],
    {listI:["Waris Shah","Bhai Vir Singh","Amrita Pritam","Shiv Kumar Batalvi"],listII:["Pinjar","Heer","Loona","Sundari"],explanation:"Bhai Vir Singh wrote Sundari and Amrita Pritam wrote Pinjar. Waris Shah wrote the qissa Heer and Shiv Kumar Batalvi wrote the verse play Loona."},
    {listI:["वारिस शाह","भाई वीर सिंह","अमृता प्रीतम","शिव कुमार बटालवी"],listII:["पिंजर","हीर","लूणा","सुंदरी"],explanation:"सुंदरी भाई वीर सिंह का और पिंजर अमृता प्रीतम का उपन्यास है। हीर वारिस शाह का किस्सा है और लूणा शिव कुमार बटालवी का काव्य नाटक है।"},
    {listI:["ਵਾਰਿਸ ਸ਼ਾਹ","ਭਾਈ ਵੀਰ ਸਿੰਘ","ਅੰਮ੍ਰਿਤਾ ਪ੍ਰੀਤਮ","ਸ਼ਿਵ ਕੁਮਾਰ ਬਟਾਲਵੀ"],listII:["ਪਿੰਜਰ","ਹੀਰ","ਲੂਣਾ","ਸੁੰਦਰੀ"],explanation:"‘ਹੀਰ’ ਵਾਰਿਸ ਸ਼ਾਹ ਦਾ ਕਿੱਸਾ ਹੈ। ‘ਸੁੰਦਰੀ’ ਭਾਈ ਵੀਰ ਸਿੰਘ ਦਾ ਨਾਵਲ ਹੈ ਅਤੇ ‘ਪਿੰਜਰ’ ਅੰਮ੍ਰਿਤਾ ਪ੍ਰੀਤਮ ਦਾ ਨਾਵਲ ਹੈ। ‘ਲੂਣਾ’ ਸ਼ਿਵ ਕੁਮਾਰ ਬਟਾਲਵੀ ਦਾ ਕਾਵਿ-ਨਾਟਕ ਹੈ।"}),
  C("PGK-001-MTF-018","PGK-001-CP-022",["PGK-001-QL-149","PGK-001-QL-150","PGK-001-QL-151","PGK-001-QL-153"],"Hard",[3,1,4,2],
    {listI:["Mere Sainya Jio","Sunehure","Ik Miyan Do Talwaran","Loona"],listII:["1956","1967","1955","1961"],explanation:"The first two Punjabi awards went to poetry collections in consecutive years, Mere Sainya Jio in 1955 and Sunehure in 1956. The novel Ik Miyan Do Talwaran followed in 1961 and the verse play Loona in 1967."},
    {listI:["मेरे साईं जीओ","सुनेहड़े","इक म्यान दो तलवारां","लूणा"],listII:["1956","1967","1955","1961"],explanation:"पहले दो पुरस्कार लगातार दो वर्षों में कविता संग्रहों को मिले। मेरे साइयाँ जीओ को 1955 में और सुनेहड़े को 1956 में पुरस्कार मिला। इसके बाद उपन्यास इक मियान दो तलवारां को 1961 में और काव्य नाटक लूणा को 1967 में पुरस्कार मिला।"},
    {listI:["ਮੇਰੇ ਸਾਈਆਂ ਜੀਓ","ਸੁਨੇਹੜੇ","ਇੱਕ ਮਿਆਨ ਦੋ ਤਲਵਾਰਾਂ","ਲੂਣਾ"],listII:["1956","1967","1955","1961"],explanation:"‘ਮੇਰੇ ਸਾਈਆਂ ਜੀਓ’ ਨੂੰ 1955 ਵਿੱਚ, ‘ਸੁਨੇਹੜੇ’ ਨੂੰ 1956 ਵਿੱਚ, ‘ਇੱਕ ਮਿਆਨ ਦੋ ਤਲਵਾਰਾਂ’ ਨੂੰ 1961 ਵਿੱਚ ਅਤੇ ‘ਲੂਣਾ’ ਨੂੰ 1967 ਵਿੱਚ ਸਾਹਿਤ ਅਕਾਦਮੀ ਪੁਰਸਕਾਰ ਮਿਲਿਆ।"}),

  C("PGK-001-MTF-019","PGK-001-CP-024",["PGK-001-QL-161","PGK-001-QL-162","PGK-001-QL-163","PGK-001-QL-164"],"Medium",[4,2,1,3],
    {listI:["Hola Mohalla","Maghi Mela","Shaheedi Jor Mela","Baba Sodal Mela"],listII:["Fatehgarh Sahib","Sri Muktsar Sahib","Jalandhar","Sri Anandpur Sahib"],explanation:"Hola Mohalla draws devotees to Anandpur Sahib. Maghi at Muktsar honours the Forty Mukte, while the Shaheedi Jor Mela at Fatehgarh Sahib commemorates the younger Sahibzadas. Baba Sodal Mela takes place in Jalandhar."},
    {listI:["होला मोहल्ला","माघी मेला","शहीदी जोड़ मेला","बाबा सोडल मेला"],listII:["फतेहगढ़ साहिब","श्री मुक्तसर साहिब","जालंधर","श्री आनंदपुर साहिब"],explanation:"होला मोहल्ला आनंदपुर साहिब में होता है। मुक्तसर का माघी मेला चालीस मुक्तों और फतेहगढ़ साहिब का शहीदी जोड़ मेला छोटे साहिबज़ादों की याद में होता है। बाबा सोढल मेला जालंधर में लगता है।"},
    {listI:["ਹੋਲਾ ਮਹੱਲਾ","ਮਾਘੀ ਮੇਲਾ","ਸ਼ਹੀਦੀ ਜੋੜ ਮੇਲਾ","ਬਾਬਾ ਸੋਡਲ ਮੇਲਾ"],listII:["ਫ਼ਤਹਿਗੜ੍ਹ ਸਾਹਿਬ","ਸ੍ਰੀ ਮੁਕਤਸਰ ਸਾਹਿਬ","ਜਲੰਧਰ","ਸ੍ਰੀ ਅਨੰਦਪੁਰ ਸਾਹਿਬ"],explanation:"ਹੋਲਾ ਮਹੱਲਾ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਵਿਖੇ ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ। ਚਾਲੀ ਮੁਕਤਿਆਂ ਦੀ ਯਾਦ ਵਿੱਚ ਮਾਘੀ ਦਾ ਮੇਲਾ ਸ੍ਰੀ ਮੁਕਤਸਰ ਸਾਹਿਬ ਵਿਖੇ ਲੱਗਦਾ ਹੈ। ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਦੀ ਯਾਦ ਵਿੱਚ ਸ਼ਹੀਦੀ ਜੋੜ ਮੇਲਾ ਫ਼ਤਹਿਗੜ੍ਹ ਸਾਹਿਬ ਵਿਖੇ ਲੱਗਦਾ ਹੈ। ਬਾਬਾ ਸੋਡਲ ਦਾ ਮੇਲਾ ਜਲੰਧਰ ਵਿੱਚ ਲੱਗਦਾ ਹੈ।"}),
  C("PGK-001-MTF-020","PGK-001-CP-024",["PGK-001-QL-161","PGK-001-QL-165","PGK-001-QL-166"],"Hard",[2,4,1,3],
    {listI:["Takht Sri Kesgarh Sahib","Jallianwala Bagh","Qila Mubarak, Patiala","Virasat-e-Khalsa"],listII:["Foundation laid in 1763 by Baba Ala Singh","Khalsa founded in 1699","Opened to the public in 2011","Memorial site of 13 April 1919"],explanation:"Keshgarh Sahib marks the founding of the Khalsa in 1699, while Baba Ala Singh laid the foundation of Qila Mubarak in 1763. Jallianwala Bagh commemorates the massacre of 13 April 1919. Virasat-e-Khalsa opened in 2011."},
    {listI:["तख्त श्री केसगढ़ साहिब","जलियांवाला बाग","किला मुबारक, पटियाला","विरासत-ए-खालसा"],listII:["1763 में बाबा आला सिंह ने नींव रखी","1699 में खालसा की स्थापना","2011 में आम जनता के लिए खुला","13 अप्रैल 1919 की स्मृति का स्थल"],explanation:"केशगढ़ साहिब में 1699 में खालसा पंथ की स्थापना हुई और बाबा आला सिंह ने 1763 में किला मुबारक की नींव रखी। जलियांवाला बाग 13 अप्रैल 1919 के हत्याकांड की याद दिलाता है। विरासत-ए-खालसा 2011 में खुला।"},
    {listI:["ਤਖ਼ਤ ਸ੍ਰੀ ਕੇਸਗੜ੍ਹ ਸਾਹਿਬ","ਜਲ੍ਹਿਆਂਵਾਲਾ ਬਾਗ਼","ਕਿਲ੍ਹਾ ਮੁਬਾਰਕ, ਪਟਿਆਲਾ","ਵਿਰਾਸਤ-ਏ-ਖ਼ਾਲਸਾ"],listII:["1763 ਵਿੱਚ ਬਾਬਾ ਆਲਾ ਸਿੰਘ ਨੇ ਨੀਂਹ ਰੱਖੀ","1699 ਵਿੱਚ ਖ਼ਾਲਸੇ ਦੀ ਸਾਜਨਾ","2011 ਵਿੱਚ ਆਮ ਲੋਕਾਂ ਲਈ ਖੁੱਲ੍ਹਿਆ","13 ਅਪ੍ਰੈਲ 1919 ਦੀ ਯਾਦ ਦਾ ਸਥਾਨ"],explanation:"ਕੇਸਗੜ੍ਹ ਸਾਹਿਬ ਵਿਖੇ 1699 ਵਿੱਚ ਖ਼ਾਲਸਾ ਪੰਥ ਦੀ ਸਾਜਨਾ ਹੋਈ ਤੇ ਬਾਬਾ ਆਲਾ ਸਿੰਘ ਨੇ 1763 ਵਿੱਚ ਕਿਲ੍ਹਾ ਮੁਬਾਰਕ ਦੀ ਨੀਂਹ ਰੱਖੀ। ਜਲ੍ਹਿਆਂਵਾਲਾ ਬਾਗ਼ 13 ਅਪ੍ਰੈਲ 1919 ਦੇ ਸਾਕੇ ਦੀ ਯਾਦ ਦਿਵਾਉਂਦਾ ਹੈ। ਵਿਰਾਸਤ-ਏ-ਖ਼ਾਲਸਾ 2011 ਵਿੱਚ ਖੁੱਲ੍ਹਿਆ।"}),

  C("PGK-001-MTF-021","PGK-001-CP-025",["PGK-001-QL-168","PGK-001-QL-169","PGK-001-QL-170","PGK-001-QL-172"],"Medium",[3,4,1,2],
    {listI:["Milkha Singh","Balbir Singh Sr.","Ajit Pal Singh","Gurbachan Singh Randhawa"],listII:["1975 Hockey World Cup-winning captain","1962 Asian Games decathlon gold","Fourth in 400 m at Rome 1960","Three Olympic hockey gold medals as a player"],explanation:"Milkha Singh was fourth in the 400 m at Rome 1960; Balbir Singh Sr. won three Olympic hockey golds; Ajit Pal Singh captained the 1975 World Cup winners; Randhawa won the 1962 Asian Games decathlon."},
    {listI:["मिल्खा सिंह","बलबीर सिंह सीनियर","अजीत पाल सिंह","गुरबचन सिंह रंधावा"],listII:["1975 हॉकी विश्व कप विजेता कप्तान","1962 एशियाई खेल डेकाथलॉन स्वर्ण","रोम 1960 में 400 मीटर में चौथा स्थान","खिलाड़ी के रूप में तीन ओलंपिक हॉकी स्वर्ण"],explanation:"मिल्खा सिंह रोम 1960 में 400 मीटर में चौथे, बलबीर सिंह सीनियर तीन ओलंपिक स्वर्ण विजेता, अजीत पाल सिंह 1975 विश्व कप कप्तान और रंधावा 1962 एशियाई खेल डेकाथलॉन विजेता थे।"},
    {listI:["ਮਿਲਖਾ ਸਿੰਘ","ਬਲਬੀਰ ਸਿੰਘ ਸੀਨੀਅਰ","ਅਜੀਤ ਪਾਲ ਸਿੰਘ","ਗੁਰਬਚਨ ਸਿੰਘ ਰੰਧਾਵਾ"],listII:["1975 ਹਾਕੀ ਵਿਸ਼ਵ ਕੱਪ ਜੇਤੂ ਕਪਤਾਨ","1962 ਦੀਆਂ ਏਸ਼ੀਆਈ ਖੇਡਾਂ ਵਿੱਚ ਡਿਕੈਥਲਨ ਦਾ ਸੋਨ ਤਗ਼ਮਾ","ਰੋਮ 1960 ਵਿੱਚ 400 ਮੀਟਰ ਵਿੱਚ ਚੌਥਾ ਸਥਾਨ","ਹਾਕੀ ਵਿੱਚ ਤਿੰਨ ਓਲੰਪਿਕ ਸੋਨ ਤਗ਼ਮੇ"],explanation:"ਮਿਲਖਾ ਸਿੰਘ 1960 ਦੇ ਰੋਮ ਓਲੰਪਿਕ ਵਿੱਚ 400 ਮੀਟਰ ਦੌੜ ਵਿੱਚ ਚੌਥੇ ਸਥਾਨ ’ਤੇ ਰਹੇ। ਬਲਬੀਰ ਸਿੰਘ ਸੀਨੀਅਰ ਨੇ ਹਾਕੀ ਵਿੱਚ ਤਿੰਨ ਓਲੰਪਿਕ ਸੋਨ ਤਗ਼ਮੇ ਜਿੱਤੇ। ਅਜੀਤ ਪਾਲ ਸਿੰਘ 1975 ਦਾ ਹਾਕੀ ਵਿਸ਼ਵ ਕੱਪ ਜਿੱਤਣ ਵਾਲੀ ਟੀਮ ਦੇ ਕਪਤਾਨ ਸਨ। ਗੁਰਬਚਨ ਸਿੰਘ ਰੰਧਾਵਾ ਨੇ 1962 ਦੀਆਂ ਏਸ਼ੀਆਈ ਖੇਡਾਂ ਵਿੱਚ ਡਿਕੈਥਲਨ ਦਾ ਸੋਨ ਤਗ਼ਮਾ ਜਿੱਤਿਆ।"}),
  C("PGK-001-MTF-022","PGK-001-CP-025",["PGK-001-QL-169","PGK-001-QL-171"],"Hard",[4,2,1,3],
    {listI:["Pargat Singh","Manpreet Singh","Harmanpreet Singh","Balbir Singh Sr."],listII:["Paris 2024 bronze-medal captain","Tokyo 2020 bronze-medal captain","Melbourne 1956 gold-medal captain","India captain at both 1992 and 1996 Olympics"],explanation:"Pargat Singh captained India at the 1992 and 1996 Olympics, Manpreet at Tokyo 2020, Harmanpreet at Paris 2024, and Balbir Singh Sr. at Melbourne 1956."},
    {listI:["परगट सिंह","मनप्रीत सिंह","हरमनप्रीत सिंह","बलबीर सिंह सीनियर"],listII:["पेरिस 2024 कांस्य पदक विजेता कप्तान","टोक्यो 2020 कांस्य पदक विजेता कप्तान","मेलबर्न 1956 स्वर्ण पदक विजेता कप्तान","1992 और 1996 दोनों ओलंपिक में भारत के कप्तान"],explanation:"परगट सिंह 1992 और 1996, मनप्रीत सिंह टोक्यो 2020, हरमनप्रीत सिंह पेरिस 2024 और बलबीर सिंह सीनियर मेलबर्न 1956 में भारतीय हॉकी टीम के कप्तान थे।"},
    {listI:["ਪਰਗਟ ਸਿੰਘ","ਮਨਪ੍ਰੀਤ ਸਿੰਘ","ਹਰਮਨਪ੍ਰੀਤ ਸਿੰਘ","ਬਲਬੀਰ ਸਿੰਘ ਸੀਨੀਅਰ"],listII:["ਪੈਰਿਸ 2024 ਕਾਂਸੀ ਤਗ਼ਮਾ ਜੇਤੂ ਕਪਤਾਨ","ਟੋਕੀਓ 2020 ਕਾਂਸੀ ਤਗ਼ਮਾ ਜੇਤੂ ਕਪਤਾਨ","ਮੈਲਬਰਨ 1956 ਸੋਨ ਤਗ਼ਮਾ ਜੇਤੂ ਕਪਤਾਨ","1992 ਅਤੇ 1996 ਦੀਆਂ ਦੋਵਾਂ ਓਲੰਪਿਕ ਖੇਡਾਂ ਵਿੱਚ ਭਾਰਤ ਦੇ ਕਪਤਾਨ"],explanation:"ਪਰਗਟ ਸਿੰਘ 1992 ਅਤੇ 1996, ਮਨਪ੍ਰੀਤ ਸਿੰਘ ਟੋਕੀਓ 2020, ਹਰਮਨਪ੍ਰੀਤ ਸਿੰਘ ਪੈਰਿਸ 2024 ਅਤੇ ਬਲਬੀਰ ਸਿੰਘ ਸੀਨੀਅਰ ਮੈਲਬਰਨ 1956 ਵਿੱਚ ਭਾਰਤੀ ਹਾਕੀ ਟੀਮ ਦੇ ਕਪਤਾਨ ਸਨ।"}),

  C("PGK-001-MTF-023","PGK-001-CP-026",["PGK-001-QL-176","PGK-001-QL-179","PGK-001-QL-180"],"Medium",[3,1,4,2],
    {listI:["Jalandhar","Hoshiarpur","Mansa","Fazilka"],listII:["Wood-inlay craft","Abohar Wildlife Sanctuary","Sports-goods industry","Cotton-belt / white-gold region"],explanation:"Jalandhar manufactures sports goods. Hoshiarpur specialises in wood inlay. Mansa lies in the cotton belt, and Abohar Wildlife Sanctuary is in Fazilka district."},
    {listI:["जालंधर","होशियारपुर","मानसा","फाजिल्का"],listII:["लकड़ी की जड़ाई","अबोहर वन्यजीव अभयारण्य","खेल-सामान उद्योग","कपास पट्टी / सफेद सोने का क्षेत्र"],explanation:"जालंधर खेल के सामान के लिए और होशियारपुर लकड़ी पर जड़ाई के काम के लिए प्रसिद्ध है। मानसा कपास की पट्टी में है। अबोहर वन्यजीव अभयारण्य फाजिल्का जिले में है।"},
    {listI:["ਜਲੰਧਰ","ਹੁਸ਼ਿਆਰਪੁਰ","ਮਾਨਸਾ","ਫ਼ਾਜ਼ਿਲਕਾ"],listII:["ਲੱਕੜ ਦੀ ਜੜਾਈ","ਅਬੋਹਰ ਜੰਗਲੀ ਜੀਵ ਅਸਥਾਨ","ਖੇਡਾਂ ਦਾ ਸਾਮਾਨ ਬਣਾਉਣ ਵਾਲਾ ਉਦਯੋਗ","ਕਪਾਹ ਪੱਟੀ / ਚਿੱਟੇ ਸੋਨੇ ਦਾ ਖੇਤਰ"],explanation:"ਜਲੰਧਰ ਖੇਡਾਂ ਦੇ ਸਾਮਾਨ ਅਤੇ ਹੁਸ਼ਿਆਰਪੁਰ ਲੱਕੜ ਉੱਤੇ ਜੜਾਈ ਦੇ ਕੰਮ ਲਈ ਮਸ਼ਹੂਰ ਹਨ। ਮਾਨਸਾ ਕਪਾਹ ਦੀ ਪੱਟੀ ਵਿੱਚ ਪੈਂਦਾ ਹੈ। ਅਬੋਹਰ ਦਾ ਜੰਗਲੀ ਜੀਵ ਅਸਥਾਨ ਫ਼ਾਜ਼ਿਲਕਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਹੈ।"}),
  C("PGK-001-MTF-024","PGK-001-CP-026",["PGK-001-QL-176","PGK-001-QL-178","PGK-001-QL-180"],"Hard",[4,2,1,3],
    {listI:["Ludhiana","S.A.S. Nagar","Kapurthala","Patiala"],listII:["Pushpa Gujral Science City","IISER Mohali","Netaji Subhas National Institute of Sports","Punjab Agricultural University"],explanation:"Punjab Agricultural University is in Ludhiana, IISER Mohali in S.A.S. Nagar, Pushpa Gujral Science City in Kapurthala and the National Institute of Sports in Patiala."},
    {listI:["लुधियाना","एस.ए.एस. नगर","कपूरथला","पटियाला"],listII:["पुष्पा गुजराल साइंस सिटी","आईआईएसईआर मोहाली","नेताजी सुभाष राष्ट्रीय खेल संस्थान","पंजाब कृषि विश्वविद्यालय"],explanation:"पंजाब कृषि विश्वविद्यालय लुधियाना, आईआईएसईआर मोहाली एस.ए.एस. नगर, पुष्पा गुजराल साइंस सिटी कपूरथला और राष्ट्रीय खेल संस्थान पटियाला में है।"},
    {listI:["ਲੁਧਿਆਣਾ","ਐੱਸ.ਏ.ਐੱਸ. ਨਗਰ","ਕਪੂਰਥਲਾ","ਪਟਿਆਲਾ"],listII:["ਪੁਸ਼ਪਾ ਗੁਜਰਾਲ ਸਾਇੰਸ ਸਿਟੀ","ਆਈਆਈਐੱਸਈਆਰ ਮੁਹਾਲੀ","ਨੇਤਾਜੀ ਸੁਭਾਸ਼ ਰਾਸ਼ਟਰੀ ਖੇਡ ਸੰਸਥਾਨ","ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ"],explanation:"ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ ਲੁਧਿਆਣਾ ਵਿੱਚ ਹੈ। ਆਈਆਈਐੱਸਈਆਰ ਮੁਹਾਲੀ ਐੱਸ.ਏ.ਐੱਸ. ਨਗਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਹੈ। ਪੁਸ਼ਪਾ ਗੁਜਰਾਲ ਸਾਇੰਸ ਸਿਟੀ ਕਪੂਰਥਲਾ ਵਿੱਚ ਅਤੇ ਨੇਤਾਜੀ ਸੁਭਾਸ਼ ਰਾਸ਼ਟਰੀ ਖੇਡ ਸੰਸਥਾਨ ਪਟਿਆਲਾ ਵਿੱਚ ਹੈ।"})
]);

const instructionByLocale: Record<PgkMatchingLocaleV1,string> = {
  en: "Match List I with List II and select the correct code.",
  hi: "सूची-1 को सूची-2 से मिलाइए और सही कूट चुनिए।",
  pa: "ਸੂਚੀ-1 ਦੀਆਂ ਮੱਦਾਂ ਦਾ ਸੂਚੀ-2 ਦੀਆਂ ਮੱਦਾਂ ਨਾਲ ਮੇਲ ਕਰੋ ਅਤੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।",
};

function swap(mapping: Mapping4,a:number,b:number): Mapping4 {
  const x=[...mapping] as number[]; [x[a],x[b]]=[x[b]!,x[a]!];
  return [x[0]!,x[1]!,x[2]!,x[3]!] as Mapping4;
}
function code(mapping: Mapping4) {
  return mapping.map((v,i)=>`${String.fromCharCode(65+i)}-${v}`).join(", ");
}
function balancedCodes(mapping: Mapping4, number: number): Mapping4[] {
  const [a, b, c, d] = ([[0,1,2,3], [0,2,1,3], [0,3,1,2]] as const)[number % 3]!;
  const first = swap(mapping, a, b);
  return [mapping, first, swap(mapping, c, d), swap(first, c, d)];
}
function optionsFor(id:string,mapping:Mapping4){
  // Knowing one pair eliminates two codes. A second independent match
  // resolves the choice without a frequency clue.
  const raw = balancedCodes(mapping, Number(id.slice(-3)));
  const unique=[...new Map(raw.map(m=>[code(m),m])).values()];
  if(unique.length!==4) throw new Error(`${id}: could not generate four unique answer codes`);
  const n=Number(id.slice(-3));
  const shift=n%4;
  const ordered=[...unique.slice(shift),...unique.slice(0,shift)];
  const correctCode=code(mapping);
  return {options:ordered.map(code),correctIndex:ordered.findIndex(m=>code(m)===correctCode),correctCode};
}
function contentFor(c:PgkMatchingConceptV1,l:PgkMatchingLocaleV1){return c[l];}
function stemFor(c:PgkMatchingConceptV1,l:PgkMatchingLocaleV1){
  const x=contentFor(c,l);
  return [
    instructionByLocale[l],
    "",
    l==="en" ? "List I" : l==="hi" ? "सूची-1" : "ਸੂਚੀ-1",
    ...x.listI.map((v,i)=>`${String.fromCharCode(65+i)}. ${v}`),
    "",
    l==="en" ? "List II" : l==="hi" ? "सूची-2" : "ਸੂਚੀ-2",
    ...x.listII.map((v,i)=>`${i+1}. ${v}`),
  ].join("\n");
}

export function generatePgkMatchFollowingReviewV1(locale: PgkMatchingLocaleV1): readonly PgkMatchingQuestionV1[] {
  return Object.freeze(PGK_001_MATCH_FOLLOWING_CONCEPTS_V1.map((c)=>{
    const x=contentFor(c,locale),o=optionsFor(c.id,c.correctMapping);
    const text=applyPgkEditorialV1(c.id,locale,{stem:stemFor(c,locale),options:o.options,explanation:x.explanation});
    return Object.freeze({
      questionId:`${c.id}-${locale.toUpperCase()}`,
      cpId:c.cpId,
      sourceQlIds:Object.freeze([...c.sourceQlIds]),
      difficulty:c.difficulty,
      questionType:"Match the Following" as const,
      locale,
      stem:text.stem,
      listI:Object.freeze([...x.listI]),
      listII:Object.freeze([...x.listII]),
      options:Object.freeze(o.options),
      correctIndex:o.correctIndex,
      canonicalAnswer:o.correctCode,
      explanation:text.explanation,
      reviewOnly:true as const,
      runtimeRegistered:false as const,
    });
  }));
}
