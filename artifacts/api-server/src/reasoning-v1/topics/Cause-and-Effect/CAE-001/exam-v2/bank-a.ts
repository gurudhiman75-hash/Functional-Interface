import type { CaeV2Pair, CaeV2EventCandidates } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const CAE_V2_PAIRS: readonly CaeV2Pair[] = [
  /* ------------------------------------------------------------------ */
  /* CAE-CP-001: direct cause and effect                                 */
  /* ------------------------------------------------------------------ */
  {
    id: "CAE2-CP001-LEOPARD-SCHOOL",
    cp: "CAE-CP-001",
    difficulty: "EASY",
    first: t(
      "A leopard has been seen several times this week near the school of Kotli village.",
      "इस सप्ताह कोटली गाँव के विद्यालय के पास कई बार एक तेंदुआ देखा गया है।",
      "ਇਸ ਹਫ਼ਤੇ ਕੋਟਲੀ ਪਿੰਡ ਦੇ ਸਕੂਲ ਨੇੜੇ ਕਈ ਵਾਰ ਇੱਕ ਤੇਂਦੂਆ ਦੇਖਿਆ ਗਿਆ ਹੈ।",
    ),
    second: t(
      "The forest department has placed a cage near the school to catch the animal.",
      "वन विभाग ने जानवर को पकड़ने के लिए विद्यालय के पास एक पिंजरा लगाया है।",
      "ਜੰਗਲਾਤ ਵਿਭਾਗ ਨੇ ਜਾਨਵਰ ਨੂੰ ਫੜਨ ਲਈ ਸਕੂਲ ਨੇੜੇ ਇੱਕ ਪਿੰਜਰਾ ਲਗਾਇਆ ਹੈ।",
    ),
    relation: "I_CAUSE_II",
    why: t(
      "The leopard was seen again and again near the school, and that is why the forest department has set a cage there; the cage is a direct answer to this danger.",
      "विद्यालय के पास बार-बार तेंदुआ दिखने के कारण ही वन विभाग ने वहाँ पिंजरा लगाया है; पिंजरा इसी खतरे से निपटने के लिए लगाया गया है।",
      "ਸਕੂਲ ਨੇੜੇ ਵਾਰ-ਵਾਰ ਤੇਂਦੂਆ ਦਿਸਣ ਕਾਰਨ ਹੀ ਜੰਗਲਾਤ ਵਿਭਾਗ ਨੇ ਉੱਥੇ ਪਿੰਜਰਾ ਲਗਾਇਆ ਹੈ; ਪਿੰਜਰਾ ਇਸੇ ਖ਼ਤਰੇ ਨਾਲ ਨਜਿੱਠਣ ਲਈ ਲਾਇਆ ਗਿਆ ਹੈ।",
    ),
  },
  {
    id: "CAE2-CP001-ONION-PRICE",
    cp: "CAE-CP-001",
    difficulty: "EASY",
    first: t(
      "The wholesale price of onions in the markets of Nashik has doubled in two weeks.",
      "नासिक की मंडियों में प्याज़ का थोक भाव दो सप्ताह में दोगुना हो गया है।",
      "ਨਾਸਿਕ ਦੀਆਂ ਮੰਡੀਆਂ ਵਿੱਚ ਪਿਆਜ਼ ਦਾ ਥੋਕ ਭਾਅ ਦੋ ਹਫ਼ਤਿਆਂ ਵਿੱਚ ਦੁੱਗਣਾ ਹੋ ਗਿਆ ਹੈ।",
    ),
    second: t(
      "Unseasonal heavy rain has destroyed a large part of the onion crop in Nashik district.",
      "बेमौसम भारी बारिश ने नासिक ज़िले में प्याज़ की फसल का बड़ा हिस्सा नष्ट कर दिया है।",
      "ਬੇਮੌਸਮੀ ਭਾਰੀ ਮੀਂਹ ਨੇ ਨਾਸਿਕ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਪਿਆਜ਼ ਦੀ ਫ਼ਸਲ ਦਾ ਵੱਡਾ ਹਿੱਸਾ ਤਬਾਹ ਕਰ ਦਿੱਤਾ ਹੈ।",
    ),
    relation: "II_CAUSE_I",
    why: t(
      "The rain destroyed much of the onion crop, so far fewer onions now reach the markets; this short supply has pushed the price up.",
      "बारिश ने प्याज़ की फसल का बड़ा हिस्सा नष्ट कर दिया, इसलिए मंडियों में प्याज़ बहुत कम पहुँच रहा है; इसी कमी से भाव बढ़ा है।",
      "ਮੀਂਹ ਨੇ ਪਿਆਜ਼ ਦੀ ਫ਼ਸਲ ਦਾ ਵੱਡਾ ਹਿੱਸਾ ਤਬਾਹ ਕਰ ਦਿੱਤਾ, ਇਸ ਲਈ ਮੰਡੀਆਂ ਵਿੱਚ ਪਿਆਜ਼ ਬਹੁਤ ਘੱਟ ਪਹੁੰਚ ਰਿਹਾ ਹੈ; ਇਸੇ ਘਾਟ ਕਾਰਨ ਭਾਅ ਵਧਿਆ ਹੈ।",
    ),
  },
  {
    id: "CAE2-CP001-RIVER-FISH",
    cp: "CAE-CP-001",
    difficulty: "EASY",
    first: t(
      "Thousands of dead fish have been found floating in the river just below the industrial area.",
      "औद्योगिक क्षेत्र से ठीक आगे बहाव की ओर नदी में हज़ारों मरी हुई मछलियाँ तैरती मिली हैं।",
      "ਉਦਯੋਗਿਕ ਖੇਤਰ ਤੋਂ ਠੀਕ ਅੱਗੇ ਵਹਾਅ ਵਾਲੇ ਪਾਸੇ ਦਰਿਆ ਵਿੱਚ ਹਜ਼ਾਰਾਂ ਮਰੀਆਂ ਮੱਛੀਆਂ ਤੈਰਦੀਆਂ ਮਿਲੀਆਂ ਹਨ।",
    ),
    second: t(
      "A factory in the industrial area released untreated chemical waste into the river last week.",
      "औद्योगिक क्षेत्र के एक कारखाने ने पिछले सप्ताह अशोधित रासायनिक कचरा नदी में छोड़ा था।",
      "ਉਦਯੋਗਿਕ ਖੇਤਰ ਦੇ ਇੱਕ ਕਾਰਖ਼ਾਨੇ ਨੇ ਪਿਛਲੇ ਹਫ਼ਤੇ ਬਿਨਾਂ ਸੋਧਿਆ ਰਸਾਇਣਕ ਕੂੜਾ ਦਰਿਆ ਵਿੱਚ ਛੱਡਿਆ ਸੀ।",
    ),
    relation: "II_CAUSE_I",
    why: t(
      "The chemical waste poisoned the river water below the factory, and the fish in that stretch died; both the place and the timing match.",
      "रासायनिक कचरे ने कारखाने से आगे नदी का पानी ज़हरीला कर दिया और उस हिस्से की मछलियाँ मर गईं; जगह और समय दोनों मेल खाते हैं।",
      "ਰਸਾਇਣਕ ਕੂੜੇ ਨੇ ਕਾਰਖ਼ਾਨੇ ਤੋਂ ਅੱਗੇ ਦਰਿਆ ਦਾ ਪਾਣੀ ਜ਼ਹਿਰੀਲਾ ਕਰ ਦਿੱਤਾ ਅਤੇ ਉਸ ਹਿੱਸੇ ਦੀਆਂ ਮੱਛੀਆਂ ਮਰ ਗਈਆਂ; ਥਾਂ ਅਤੇ ਸਮਾਂ ਦੋਵੇਂ ਮੇਲ ਖਾਂਦੇ ਹਨ।",
    ),
  },
  {
    id: "CAE2-CP001-HOME-LOAN",
    cp: "CAE-CP-001",
    difficulty: "MEDIUM",
    first: t(
      "A large public sector bank has cut its home loan interest rate by half a percentage point.",
      "एक बड़े सरकारी बैंक ने गृह ऋण की ब्याज दर आधा प्रतिशत अंक घटा दी है।",
      "ਇੱਕ ਵੱਡੇ ਸਰਕਾਰੀ ਬੈਂਕ ਨੇ ਮਕਾਨ ਕਰਜ਼ੇ ਦੀ ਵਿਆਜ ਦਰ ਅੱਧਾ ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਘਟਾ ਦਿੱਤੀ ਹੈ।",
    ),
    second: t(
      "Applications for home loans at the bank have risen sharply this month.",
      "इस महीने उस बैंक में गृह ऋण के लिए आवेदन तेज़ी से बढ़े हैं।",
      "ਇਸ ਮਹੀਨੇ ਉਸ ਬੈਂਕ ਕੋਲ ਮਕਾਨ ਕਰਜ਼ੇ ਲਈ ਅਰਜ਼ੀਆਂ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀਆਂ ਹਨ।",
    ),
    relation: "I_CAUSE_II",
    why: t(
      "A lower interest rate makes the monthly repayment smaller, so more people now apply for home loans at that bank.",
      "कम ब्याज दर से हर महीने की किस्त घट जाती है, इसलिए अब अधिक लोग उस बैंक से गृह ऋण के लिए आवेदन कर रहे हैं।",
      "ਘੱਟ ਵਿਆਜ ਦਰ ਨਾਲ ਹਰ ਮਹੀਨੇ ਦੀ ਕਿਸ਼ਤ ਘਟ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਹੁਣ ਵੱਧ ਲੋਕ ਉਸ ਬੈਂਕ ਤੋਂ ਮਕਾਨ ਕਰਜ਼ੇ ਲਈ ਅਰਜ਼ੀ ਦੇ ਰਹੇ ਹਨ।",
    ),
  },
  {
    id: "CAE2-CP001-PAPER-LEAK",
    cp: "CAE-CP-001",
    difficulty: "MEDIUM",
    first: t(
      "The question paper of the state police constable recruitment exam had reached some candidates an hour before the exam began.",
      "राज्य पुलिस सिपाही भर्ती परीक्षा का प्रश्न-पत्र परीक्षा शुरू होने से एक घंटा पहले ही कुछ उम्मीदवारों तक पहुँच गया था।",
      "ਸੂਬਾ ਪੁਲਿਸ ਸਿਪਾਹੀ ਭਰਤੀ ਪ੍ਰੀਖਿਆ ਦਾ ਪ੍ਰਸ਼ਨ-ਪੱਤਰ ਪ੍ਰੀਖਿਆ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਇੱਕ ਘੰਟਾ ਪਹਿਲਾਂ ਹੀ ਕੁਝ ਉਮੀਦਵਾਰਾਂ ਤੱਕ ਪਹੁੰਚ ਗਿਆ ਸੀ।",
    ),
    second: t(
      "The authorities have cancelled the exam and announced that it will be held again.",
      "अधिकारियों ने परीक्षा रद्द कर दी है और घोषणा की है कि यह दोबारा कराई जाएगी।",
      "ਅਧਿਕਾਰੀਆਂ ਨੇ ਪ੍ਰੀਖਿਆ ਰੱਦ ਕਰ ਦਿੱਤੀ ਹੈ ਅਤੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਇਹ ਦੁਬਾਰਾ ਕਰਵਾਈ ਜਾਵੇਗੀ।",
    ),
    relation: "I_CAUSE_II",
    why: t(
      "Once the paper reached some candidates in advance, the exam was no longer fair to everyone, so the authorities cancelled it and will hold it again.",
      "प्रश्न-पत्र पहले से कुछ उम्मीदवारों तक पहुँच जाने के बाद परीक्षा सबके लिए निष्पक्ष नहीं रही, इसलिए अधिकारियों ने उसे रद्द करके दोबारा कराने का निर्णय लिया।",
      "ਪ੍ਰਸ਼ਨ-ਪੱਤਰ ਪਹਿਲਾਂ ਹੀ ਕੁਝ ਉਮੀਦਵਾਰਾਂ ਤੱਕ ਪਹੁੰਚ ਜਾਣ ਮਗਰੋਂ ਪ੍ਰੀਖਿਆ ਸਭ ਲਈ ਨਿਰਪੱਖ ਨਹੀਂ ਰਹੀ, ਇਸ ਲਈ ਅਧਿਕਾਰੀਆਂ ਨੇ ਇਸ ਨੂੰ ਰੱਦ ਕਰਕੇ ਦੁਬਾਰਾ ਕਰਵਾਉਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ।",
    ),
  },
  {
    id: "CAE2-CP001-BRIDGE-REPAIR",
    cp: "CAE-CP-001",
    difficulty: "MEDIUM",
    first: t(
      "The municipal corporation has closed the city's main bridge over the railway line for three months for repairs.",
      "नगर निगम ने रेल पटरी के ऊपर बने शहर के मुख्य पुल को मरम्मत के लिए तीन महीने तक बंद कर दिया है।",
      "ਨਗਰ ਨਿਗਮ ਨੇ ਰੇਲ ਪਟੜੀ ਉੱਤੇ ਬਣੇ ਸ਼ਹਿਰ ਦੇ ਮੁੱਖ ਪੁਲ ਨੂੰ ਮੁਰੰਮਤ ਲਈ ਤਿੰਨ ਮਹੀਨਿਆਂ ਵਾਸਤੇ ਬੰਦ ਕਰ ਦਿੱਤਾ ਹੈ।",
    ),
    second: t(
      "Office-goers are taking forty minutes longer than before to reach the city centre in the morning.",
      "दफ़्तर जाने वालों को सुबह शहर के मध्य भाग तक पहुँचने में पहले से चालीस मिनट अधिक लग रहे हैं।",
      "ਦਫ਼ਤਰ ਜਾਣ ਵਾਲਿਆਂ ਨੂੰ ਸਵੇਰੇ ਸ਼ਹਿਰ ਦੇ ਕੇਂਦਰ ਤੱਕ ਪਹੁੰਚਣ ਵਿੱਚ ਪਹਿਲਾਂ ਨਾਲੋਂ ਚਾਲੀ ਮਿੰਟ ਵੱਧ ਲੱਗ ਰਹੇ ਹਨ।",
    ),
    relation: "I_CAUSE_II",
    why: t(
      "With the main bridge closed, its traffic is pushed onto other longer and more crowded roads, so the morning trip to the city centre takes more time.",
      "मुख्य पुल बंद होने से उसका सारा यातायात दूसरी लंबी और भीड़ भरी सड़कों पर चला गया है, इसलिए सुबह शहर के मध्य तक पहुँचने में अधिक समय लग रहा है।",
      "ਮੁੱਖ ਪੁਲ ਬੰਦ ਹੋਣ ਨਾਲ ਉਸ ਦੀ ਸਾਰੀ ਆਵਾਜਾਈ ਹੋਰ ਲੰਬੀਆਂ ਅਤੇ ਭੀੜ ਵਾਲੀਆਂ ਸੜਕਾਂ 'ਤੇ ਪੈ ਗਈ ਹੈ, ਇਸ ਲਈ ਸਵੇਰੇ ਸ਼ਹਿਰ ਦੇ ਕੇਂਦਰ ਤੱਕ ਪਹੁੰਚਣ ਵਿੱਚ ਵੱਧ ਸਮਾਂ ਲੱਗ ਰਿਹਾ ਹੈ।",
    ),
  },
  {
    id: "CAE2-CP001-RESERVOIR-CROPS",
    cp: "CAE-CP-001",
    difficulty: "MEDIUM",
    first: t(
      "The irrigation department has advised farmers not to sow paddy this season and to choose crops that need less water.",
      "सिंचाई विभाग ने किसानों को इस मौसम में धान न बोने और कम पानी वाली फसलें चुनने की सलाह दी है।",
      "ਸਿੰਚਾਈ ਵਿਭਾਗ ਨੇ ਕਿਸਾਨਾਂ ਨੂੰ ਇਸ ਮੌਸਮ ਵਿੱਚ ਝੋਨਾ ਨਾ ਲਾਉਣ ਅਤੇ ਘੱਟ ਪਾਣੀ ਵਾਲੀਆਂ ਫ਼ਸਲਾਂ ਚੁਣਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਹੈ।",
    ),
    second: t(
      "The water stored in the region's main reservoir is at its lowest level in fifteen years.",
      "क्षेत्र के मुख्य जलाशय में जमा पानी पंद्रह वर्षों के सबसे निचले स्तर पर है।",
      "ਖੇਤਰ ਦੇ ਮੁੱਖ ਜਲ ਭੰਡਾਰ ਵਿੱਚ ਜਮ੍ਹਾਂ ਪਾਣੀ ਪੰਦਰਾਂ ਸਾਲਾਂ ਦੇ ਸਭ ਤੋਂ ਹੇਠਲੇ ਪੱਧਰ 'ਤੇ ਹੈ।",
    ),
    relation: "II_CAUSE_I",
    why: t(
      "Because the reservoir holds very little water, the canals cannot give enough for a thirsty crop like paddy; so the department has asked farmers to grow crops that need less water.",
      "जलाशय में बहुत कम पानी होने से नहरें धान जैसी अधिक पानी वाली फसल के लिए पर्याप्त पानी नहीं दे सकतीं; इसलिए विभाग ने कम पानी वाली फसलें उगाने की सलाह दी है।",
      "ਜਲ ਭੰਡਾਰ ਵਿੱਚ ਬਹੁਤ ਘੱਟ ਪਾਣੀ ਹੋਣ ਕਾਰਨ ਨਹਿਰਾਂ ਝੋਨੇ ਵਰਗੀ ਵੱਧ ਪਾਣੀ ਵਾਲੀ ਫ਼ਸਲ ਲਈ ਲੋੜੀਂਦਾ ਪਾਣੀ ਨਹੀਂ ਦੇ ਸਕਦੀਆਂ; ਇਸ ਲਈ ਵਿਭਾਗ ਨੇ ਘੱਟ ਪਾਣੀ ਵਾਲੀਆਂ ਫ਼ਸਲਾਂ ਬੀਜਣ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਹੈ।",
    ),
  },
  {
    id: "CAE2-CP001-MILK-FODDER",
    cp: "CAE-CP-001",
    difficulty: "MEDIUM",
    first: t(
      "The district milk cooperative has raised the price of milk by three rupees a litre.",
      "ज़िला दुग्ध सहकारी संघ ने दूध का दाम तीन रुपये प्रति लीटर बढ़ा दिया है।",
      "ਜ਼ਿਲ੍ਹਾ ਦੁੱਧ ਸਹਿਕਾਰੀ ਸੰਘ ਨੇ ਦੁੱਧ ਦਾ ਭਾਅ ਤਿੰਨ ਰੁਪਏ ਪ੍ਰਤੀ ਲੀਟਰ ਵਧਾ ਦਿੱਤਾ ਹੈ।",
    ),
    second: t(
      "The price of green fodder and cattle feed has risen steeply over the last three months.",
      "पिछले तीन महीनों में हरे चारे और पशु आहार के दाम तेज़ी से बढ़े हैं।",
      "ਪਿਛਲੇ ਤਿੰਨ ਮਹੀਨਿਆਂ ਵਿੱਚ ਹਰੇ ਚਾਰੇ ਅਤੇ ਪਸ਼ੂ ਖੁਰਾਕ ਦੇ ਭਾਅ ਤੇਜ਼ੀ ਨਾਲ ਵਧੇ ਹਨ।",
    ),
    relation: "II_CAUSE_I",
    why: t(
      "Costlier fodder and feed raise the cost of keeping milch animals, and the cooperative has passed this extra cost on through a higher milk price.",
      "चारा और पशु आहार महँगा होने से दुधारू पशु पालने का खर्च बढ़ गया है, और सहकारी संघ ने यही बढ़ा हुआ खर्च दूध का दाम बढ़ाकर आगे डाला है।",
      "ਚਾਰਾ ਅਤੇ ਪਸ਼ੂ ਖੁਰਾਕ ਮਹਿੰਗੀ ਹੋਣ ਨਾਲ ਦੁਧਾਰੂ ਪਸ਼ੂ ਪਾਲਣ ਦਾ ਖ਼ਰਚਾ ਵਧ ਗਿਆ ਹੈ, ਅਤੇ ਸਹਿਕਾਰੀ ਸੰਘ ਨੇ ਇਹੀ ਵਧਿਆ ਖ਼ਰਚਾ ਦੁੱਧ ਦਾ ਭਾਅ ਵਧਾ ਕੇ ਅੱਗੇ ਪਾਇਆ ਹੈ।",
    ),
  },
  {
    id: "CAE2-CP001-HOSPITAL-DUES",
    cp: "CAE-CP-001",
    difficulty: "HARD",
    first: t(
      "Several private hospitals in the state have stopped treating patients under the state health insurance scheme.",
      "राज्य के कई निजी अस्पतालों ने राज्य स्वास्थ्य बीमा योजना के तहत मरीज़ों का इलाज बंद कर दिया है।",
      "ਸੂਬੇ ਦੇ ਕਈ ਨਿੱਜੀ ਹਸਪਤਾਲਾਂ ਨੇ ਸੂਬਾ ਸਿਹਤ ਬੀਮਾ ਯੋਜਨਾ ਅਧੀਨ ਮਰੀਜ਼ਾਂ ਦਾ ਇਲਾਜ ਬੰਦ ਕਰ ਦਿੱਤਾ ਹੈ।",
    ),
    second: t(
      "The state government has not paid private hospitals their dues under the scheme for the last eight months.",
      "राज्य सरकार ने पिछले आठ महीनों से निजी अस्पतालों को इस योजना की बकाया राशि का भुगतान नहीं किया है।",
      "ਸੂਬਾ ਸਰਕਾਰ ਨੇ ਪਿਛਲੇ ਅੱਠ ਮਹੀਨਿਆਂ ਤੋਂ ਨਿੱਜੀ ਹਸਪਤਾਲਾਂ ਨੂੰ ਇਸ ਯੋਜਨਾ ਦੀ ਬਕਾਇਆ ਰਕਮ ਦਾ ਭੁਗਤਾਨ ਨਹੀਂ ਕੀਤਾ ਹੈ।",
    ),
    relation: "II_CAUSE_I",
    why: t(
      "Private hospitals treat patients under the scheme on the promise that the government will pay them; eight months without payment leaves them short of money, so they have stopped taking such patients.",
      "निजी अस्पताल इस भरोसे पर योजना के मरीज़ों का इलाज करते हैं कि सरकार भुगतान करेगी; आठ महीने तक पैसा न मिलने से उनके पास धन की कमी हो गई, इसलिए उन्होंने ऐसे मरीज़ लेना बंद कर दिया।",
      "ਨਿੱਜੀ ਹਸਪਤਾਲ ਇਸ ਭਰੋਸੇ 'ਤੇ ਯੋਜਨਾ ਦੇ ਮਰੀਜ਼ਾਂ ਦਾ ਇਲਾਜ ਕਰਦੇ ਹਨ ਕਿ ਸਰਕਾਰ ਭੁਗਤਾਨ ਕਰੇਗੀ; ਅੱਠ ਮਹੀਨੇ ਪੈਸਾ ਨਾ ਮਿਲਣ ਕਾਰਨ ਉਨ੍ਹਾਂ ਕੋਲ ਪੈਸੇ ਦੀ ਤੰਗੀ ਹੋ ਗਈ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਨੇ ਅਜਿਹੇ ਮਰੀਜ਼ ਲੈਣੇ ਬੰਦ ਕਰ ਦਿੱਤੇ।",
    ),
  },
  {
    id: "CAE2-CP001-MAIZE-PURCHASE",
    cp: "CAE-CP-001",
    difficulty: "HARD",
    first: t(
      "The Punjab government has started buying maize from farmers at a fixed minimum price at its purchase centres.",
      "पंजाब सरकार ने अपने खरीद केंद्रों पर किसानों से तय न्यूनतम मूल्य पर मक्का खरीदना शुरू कर दिया है।",
      "ਪੰਜਾਬ ਸਰਕਾਰ ਨੇ ਆਪਣੇ ਖ਼ਰੀਦ ਕੇਂਦਰਾਂ 'ਤੇ ਕਿਸਾਨਾਂ ਤੋਂ ਤੈਅ ਘੱਟੋ-ਘੱਟ ਮੁੱਲ 'ਤੇ ਮੱਕੀ ਖ਼ਰੀਦਣੀ ਸ਼ੁਰੂ ਕਰ ਦਿੱਤੀ ਹੈ।",
    ),
    second: t(
      "Many farmers in Punjab's Doaba region have moved a large part of their land from paddy to maize this season.",
      "पंजाब के दोआबा क्षेत्र के कई किसानों ने इस मौसम में अपनी ज़मीन का बड़ा हिस्सा धान से हटाकर मक्के में लगा दिया है।",
      "ਪੰਜਾਬ ਦੇ ਦੁਆਬਾ ਖੇਤਰ ਦੇ ਕਈ ਕਿਸਾਨਾਂ ਨੇ ਇਸ ਮੌਸਮ ਵਿੱਚ ਆਪਣੀ ਜ਼ਮੀਨ ਦਾ ਵੱਡਾ ਹਿੱਸਾ ਝੋਨੇ ਤੋਂ ਹਟਾ ਕੇ ਮੱਕੀ ਹੇਠ ਲਿਆਂਦਾ ਹੈ।",
    ),
    relation: "I_CAUSE_II",
    why: t(
      "Farmers move to a new crop only when they are sure of selling it at a fair price; the assured government purchase of maize removed that worry, so many shifted land from paddy to maize.",
      "किसान नई फसल तभी अपनाते हैं जब उसे उचित दाम पर बेच पाने का भरोसा हो; सरकार की पक्की खरीद ने मक्के को लेकर यह चिंता दूर कर दी, इसलिए कई किसानों ने धान की जगह मक्का बोया।",
      "ਕਿਸਾਨ ਨਵੀਂ ਫ਼ਸਲ ਤਾਂ ਹੀ ਅਪਣਾਉਂਦੇ ਹਨ ਜਦੋਂ ਉਸ ਨੂੰ ਵਾਜਬ ਭਾਅ 'ਤੇ ਵੇਚਣ ਦਾ ਭਰੋਸਾ ਹੋਵੇ; ਸਰਕਾਰ ਦੀ ਪੱਕੀ ਖ਼ਰੀਦ ਨੇ ਮੱਕੀ ਬਾਰੇ ਇਹ ਚਿੰਤਾ ਦੂਰ ਕਰ ਦਿੱਤੀ, ਇਸ ਲਈ ਕਈ ਕਿਸਾਨਾਂ ਨੇ ਝੋਨੇ ਦੀ ਥਾਂ ਮੱਕੀ ਬੀਜੀ।",
    ),
  },

  /* ------------------------------------------------------------------ */
  /* CAE-CP-002: common cause / independent                             */
  /* ------------------------------------------------------------------ */
  {
    id: "CAE2-CP002-CYCLONE-COAST",
    cp: "CAE-CP-002",
    difficulty: "EASY",
    first: t(
      "Fishermen along the Odisha coast have been told not to go out to sea for the next three days.",
      "ओडिशा तट के मछुआरों को अगले तीन दिनों तक समुद्र में न जाने को कहा गया है।",
      "ਓਡੀਸ਼ਾ ਦੇ ਤਟ ਦੇ ਮਛੇਰਿਆਂ ਨੂੰ ਅਗਲੇ ਤਿੰਨ ਦਿਨਾਂ ਤੱਕ ਸਮੁੰਦਰ ਵਿੱਚ ਨਾ ਜਾਣ ਲਈ ਕਿਹਾ ਗਿਆ ਹੈ।",
    ),
    second: t(
      "Schools in the coastal districts of Odisha will remain closed for the next three days.",
      "ओडिशा के तटीय ज़िलों में विद्यालय अगले तीन दिनों तक बंद रहेंगे।",
      "ਓਡੀਸ਼ਾ ਦੇ ਤਟੀ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਸਕੂਲ ਅਗਲੇ ਤਿੰਨ ਦਿਨ ਬੰਦ ਰਹਿਣਗੇ।",
    ),
    relation: "COMMON_CAUSE",
    why: t(
      "Both are safety steps taken because a cyclone is expected to hit the Odisha coast; the warning to fishermen does not close schools, and closing schools does not keep boats ashore.",
      "दोनों सुरक्षा के कदम हैं जो ओडिशा तट पर चक्रवात आने की आशंका के कारण उठाए गए हैं; मछुआरों को दी गई चेतावनी से विद्यालय बंद नहीं होते, और विद्यालय बंद होने से नावें किनारे पर नहीं रुकतीं।",
      "ਦੋਵੇਂ ਸੁਰੱਖਿਆ ਦੇ ਕਦਮ ਹਨ ਜੋ ਓਡੀਸ਼ਾ ਦੇ ਤਟ 'ਤੇ ਚੱਕਰਵਾਤ ਆਉਣ ਦੇ ਖ਼ਦਸ਼ੇ ਕਾਰਨ ਚੁੱਕੇ ਗਏ ਹਨ; ਮਛੇਰਿਆਂ ਨੂੰ ਦਿੱਤੀ ਚਿਤਾਵਨੀ ਨਾਲ ਸਕੂਲ ਬੰਦ ਨਹੀਂ ਹੁੰਦੇ, ਅਤੇ ਸਕੂਲ ਬੰਦ ਹੋਣ ਨਾਲ ਕਿਸ਼ਤੀਆਂ ਕੰਢੇ 'ਤੇ ਨਹੀਂ ਰੁਕਦੀਆਂ।",
    ),
  },
  {
    id: "CAE2-CP002-SNOW-SRINAGAR",
    cp: "CAE-CP-002",
    difficulty: "EASY",
    first: t(
      "The Jammu-Srinagar national highway has been closed to traffic since Monday morning.",
      "जम्मू-श्रीनगर राष्ट्रीय राजमार्ग सोमवार सुबह से यातायात के लिए बंद है।",
      "ਜੰਮੂ-ਸ੍ਰੀਨਗਰ ਕੌਮੀ ਮਾਰਗ ਸੋਮਵਾਰ ਸਵੇਰ ਤੋਂ ਆਵਾਜਾਈ ਲਈ ਬੰਦ ਹੈ।",
    ),
    second: t(
      "All flights to and from Srinagar were cancelled on Monday.",
      "सोमवार को श्रीनगर आने-जाने वाली सभी उड़ानें रद्द कर दी गईं।",
      "ਸੋਮਵਾਰ ਨੂੰ ਸ੍ਰੀਨਗਰ ਆਉਣ-ਜਾਣ ਵਾਲੀਆਂ ਸਾਰੀਆਂ ਉਡਾਣਾਂ ਰੱਦ ਕਰ ਦਿੱਤੀਆਂ ਗਈਆਂ।",
    ),
    relation: "COMMON_CAUSE",
    why: t(
      "Heavy snowfall in the Kashmir valley blocked the highway and also made flying unsafe; the road closure does not stop flights, and cancelled flights do not close the road.",
      "कश्मीर घाटी में भारी बर्फ़बारी ने राजमार्ग बंद कर दिया और उड़ान भरना भी असुरक्षित बना दिया; सड़क बंद होने से उड़ानें नहीं रुकतीं, और उड़ानें रद्द होने से सड़क बंद नहीं होती।",
      "ਕਸ਼ਮੀਰ ਵਾਦੀ ਵਿੱਚ ਭਾਰੀ ਬਰਫ਼ਬਾਰੀ ਨੇ ਮਾਰਗ ਬੰਦ ਕਰ ਦਿੱਤਾ ਅਤੇ ਉਡਾਣ ਭਰਨਾ ਵੀ ਅਸੁਰੱਖਿਅਤ ਬਣਾ ਦਿੱਤਾ; ਸੜਕ ਬੰਦ ਹੋਣ ਨਾਲ ਉਡਾਣਾਂ ਨਹੀਂ ਰੁਕਦੀਆਂ, ਅਤੇ ਉਡਾਣਾਂ ਰੱਦ ਹੋਣ ਨਾਲ ਸੜਕ ਬੰਦ ਨਹੀਂ ਹੁੰਦੀ।",
    ),
  },
  {
    id: "CAE2-CP002-TRANSPORT-STRIKE",
    cp: "CAE-CP-002",
    difficulty: "MEDIUM",
    first: t(
      "Since Monday, the arrival of fruit and vegetables in Delhi's wholesale markets has fallen to a third of the usual level.",
      "सोमवार से दिल्ली की थोक मंडियों में फलों और सब्ज़ियों की आवक घटकर सामान्य की एक-तिहाई रह गई है।",
      "ਸੋਮਵਾਰ ਤੋਂ ਦਿੱਲੀ ਦੀਆਂ ਥੋਕ ਮੰਡੀਆਂ ਵਿੱਚ ਫਲਾਂ ਅਤੇ ਸਬਜ਼ੀਆਂ ਦੀ ਆਮਦ ਘਟ ਕੇ ਆਮ ਨਾਲੋਂ ਇੱਕ-ਤਿਹਾਈ ਰਹਿ ਗਈ ਹੈ।",
    ),
    second: t(
      "Since Monday, work has stopped at many building sites in Delhi because cement and bricks have not arrived.",
      "सोमवार से दिल्ली में कई निर्माण स्थलों पर सीमेंट और ईंटें न पहुँचने से काम रुक गया है।",
      "ਸੋਮਵਾਰ ਤੋਂ ਦਿੱਲੀ ਵਿੱਚ ਕਈ ਉਸਾਰੀ ਥਾਵਾਂ 'ਤੇ ਸੀਮਿੰਟ ਅਤੇ ਇੱਟਾਂ ਨਾ ਪਹੁੰਚਣ ਕਾਰਨ ਕੰਮ ਰੁਕ ਗਿਆ ਹੈ।",
    ),
    relation: "COMMON_CAUSE",
    why: t(
      "A strike by goods vehicle owners that began on Monday stopped both the trucks that bring fruit and vegetables and those that carry cement and bricks; fewer vegetables in the markets do not stop building work, and stalled building work does not cut the arrival of vegetables.",
      "सोमवार से शुरू हुई माल वाहन मालिकों की हड़ताल ने फल-सब्ज़ी लाने वाले ट्रक और सीमेंट-ईंटें ढोने वाले ट्रक, दोनों रोक दिए; मंडियों में सब्ज़ी कम आने से निर्माण का काम नहीं रुकता, और रुके हुए निर्माण से सब्ज़ियों की आवक नहीं घटती।",
      "ਸੋਮਵਾਰ ਤੋਂ ਸ਼ੁਰੂ ਹੋਈ ਮਾਲ ਵਾਹਨ ਮਾਲਕਾਂ ਦੀ ਹੜਤਾਲ ਨੇ ਫਲ-ਸਬਜ਼ੀਆਂ ਲਿਆਉਣ ਵਾਲੇ ਟਰੱਕ ਅਤੇ ਸੀਮਿੰਟ-ਇੱਟਾਂ ਢੋਣ ਵਾਲੇ ਟਰੱਕ, ਦੋਵੇਂ ਰੋਕ ਦਿੱਤੇ; ਮੰਡੀਆਂ ਵਿੱਚ ਸਬਜ਼ੀ ਘੱਟ ਆਉਣ ਨਾਲ ਉਸਾਰੀ ਦਾ ਕੰਮ ਨਹੀਂ ਰੁਕਦਾ, ਅਤੇ ਰੁਕੀ ਹੋਈ ਉਸਾਰੀ ਨਾਲ ਸਬਜ਼ੀਆਂ ਦੀ ਆਮਦ ਨਹੀਂ ਘਟਦੀ।",
    ),
  },
  {
    id: "CAE2-CP002-POWER-FAILURE",
    cp: "CAE-CP-002",
    difficulty: "MEDIUM",
    first: t(
      "Metro trains in Hyderabad stood still between stations for over an hour on Tuesday afternoon.",
      "मंगलवार दोपहर हैदराबाद में मेट्रो रेलगाड़ियाँ एक घंटे से अधिक समय तक स्टेशनों के बीच रुकी रहीं।",
      "ਮੰਗਲਵਾਰ ਦੁਪਹਿਰ ਹੈਦਰਾਬਾਦ ਵਿੱਚ ਮੈਟਰੋ ਰੇਲਾਂ ਇੱਕ ਘੰਟੇ ਤੋਂ ਵੱਧ ਸਮੇਂ ਤੱਕ ਸਟੇਸ਼ਨਾਂ ਵਿਚਕਾਰ ਰੁਕੀਆਂ ਰਹੀਆਂ।",
    ),
    second: t(
      "Traffic lights across Hyderabad stopped working on Tuesday afternoon.",
      "मंगलवार दोपहर पूरे हैदराबाद में यातायात बत्तियाँ बंद हो गईं।",
      "ਮੰਗਲਵਾਰ ਦੁਪਹਿਰ ਪੂਰੇ ਹੈਦਰਾਬਾਦ ਵਿੱਚ ਆਵਾਜਾਈ ਬੱਤੀਆਂ ਬੰਦ ਹੋ ਗਈਆਂ।",
    ),
    relation: "COMMON_CAUSE",
    why: t(
      "Both metro trains and traffic lights run on electricity; a major power failure in the city on Tuesday afternoon stopped both at the same time, and neither stoppage caused the other.",
      "मेट्रो रेलगाड़ियाँ और यातायात बत्तियाँ दोनों बिजली से चलती हैं; मंगलवार दोपहर शहर में बिजली की बड़ी गड़बड़ी ने दोनों को एक साथ रोक दिया, और इनमें से किसी ने दूसरे को नहीं रोका।",
      "ਮੈਟਰੋ ਰੇਲਾਂ ਅਤੇ ਆਵਾਜਾਈ ਬੱਤੀਆਂ ਦੋਵੇਂ ਬਿਜਲੀ ਨਾਲ ਚੱਲਦੀਆਂ ਹਨ; ਮੰਗਲਵਾਰ ਦੁਪਹਿਰ ਸ਼ਹਿਰ ਵਿੱਚ ਬਿਜਲੀ ਦੀ ਵੱਡੀ ਖ਼ਰਾਬੀ ਨੇ ਦੋਵਾਂ ਨੂੰ ਇੱਕੋ ਸਮੇਂ ਰੋਕ ਦਿੱਤਾ, ਅਤੇ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਨੇ ਦੂਜੇ ਨੂੰ ਨਹੀਂ ਰੋਕਿਆ।",
    ),
  },
  {
    id: "CAE2-CP002-DROUGHT-MARATHWADA",
    cp: "CAE-CP-002",
    difficulty: "MEDIUM",
    first: t(
      "Sales of tractors in the villages of Marathwada have fallen sharply this year.",
      "इस वर्ष मराठवाड़ा के गाँवों में ट्रैक्टरों की बिक्री में भारी गिरावट आई है।",
      "ਇਸ ਸਾਲ ਮਰਾਠਵਾੜਾ ਦੇ ਪਿੰਡਾਂ ਵਿੱਚ ਟਰੈਕਟਰਾਂ ਦੀ ਵਿਕਰੀ ਬਹੁਤ ਘਟ ਗਈ ਹੈ।",
    ),
    second: t(
      "Wells and village ponds in many parts of Marathwada have dried up this year.",
      "इस वर्ष मराठवाड़ा के कई भागों में कुएँ और गाँवों के तालाब सूख गए हैं।",
      "ਇਸ ਸਾਲ ਮਰਾਠਵਾੜਾ ਦੇ ਕਈ ਹਿੱਸਿਆਂ ਵਿੱਚ ਖੂਹ ਅਤੇ ਪਿੰਡਾਂ ਦੇ ਛੱਪੜ ਸੁੱਕ ਗਏ ਹਨ।",
    ),
    relation: "COMMON_CAUSE",
    why: t(
      "A failed monsoon has left the region in drought: too little rain dried up the wells and ponds, and poor harvests left farmers without money to buy tractors.",
      "कमज़ोर मानसून से पूरा क्षेत्र सूखे की चपेट में है: बहुत कम बारिश से कुएँ और तालाब सूख गए, और खराब फसल के कारण किसानों के पास ट्रैक्टर खरीदने के लिए पैसा नहीं रहा।",
      "ਕਮਜ਼ੋਰ ਮਾਨਸੂਨ ਕਾਰਨ ਸਾਰਾ ਖੇਤਰ ਸੋਕੇ ਦੀ ਲਪੇਟ ਵਿੱਚ ਹੈ: ਬਹੁਤ ਘੱਟ ਮੀਂਹ ਨਾਲ ਖੂਹ ਅਤੇ ਛੱਪੜ ਸੁੱਕ ਗਏ, ਅਤੇ ਮਾੜੀ ਫ਼ਸਲ ਕਾਰਨ ਕਿਸਾਨਾਂ ਕੋਲ ਟਰੈਕਟਰ ਖ਼ਰੀਦਣ ਲਈ ਪੈਸਾ ਨਹੀਂ ਰਿਹਾ।",
    ),
  },
  {
    id: "CAE2-CP002-WARM-WINTER",
    cp: "CAE-CP-002",
    difficulty: "HARD",
    first: t(
      "Sales of woollen clothes in Ludhiana's markets have dropped sharply this winter.",
      "इस सर्दी में लुधियाना के बाज़ारों में ऊनी कपड़ों की बिक्री बहुत घट गई है।",
      "ਇਸ ਸਰਦੀ ਲੁਧਿਆਣਾ ਦੇ ਬਾਜ਼ਾਰਾਂ ਵਿੱਚ ਊਨੀ ਕੱਪੜਿਆਂ ਦੀ ਵਿਕਰੀ ਬਹੁਤ ਘਟ ਗਈ ਹੈ।",
    ),
    second: t(
      "Wheat farmers in Punjab fear that their crop may not get enough cold for the grain to form well.",
      "पंजाब के गेहूँ किसानों को डर है कि उनकी फसल को दाना ठीक से बनने लायक ठंड नहीं मिल पाएगी।",
      "ਪੰਜਾਬ ਦੇ ਕਣਕ ਉਗਾਉਣ ਵਾਲੇ ਕਿਸਾਨਾਂ ਨੂੰ ਡਰ ਹੈ ਕਿ ਉਨ੍ਹਾਂ ਦੀ ਫ਼ਸਲ ਨੂੰ ਦਾਣਾ ਚੰਗੀ ਤਰ੍ਹਾਂ ਬਣਨ ਜੋਗੀ ਠੰਢ ਨਹੀਂ ਮਿਲੇਗੀ।",
    ),
    relation: "COMMON_CAUSE",
    why: t(
      "An unusually warm winter is behind both: people do not buy woollens when it is not cold, and wheat needs cold weather for its grain to form; poor sales do not worry farmers, and the farmers' worry does not cut sales.",
      "असामान्य रूप से गर्म सर्दी दोनों का कारण है: ठंड न होने पर लोग ऊनी कपड़े नहीं खरीदते, और गेहूँ का दाना बनने के लिए ठंड ज़रूरी है; कम बिक्री से किसान चिंतित नहीं होते, और किसानों की चिंता से बिक्री नहीं घटती।",
      "ਆਮ ਨਾਲੋਂ ਗਰਮ ਸਰਦੀ ਦੋਵਾਂ ਦਾ ਕਾਰਨ ਹੈ: ਠੰਢ ਨਾ ਹੋਣ 'ਤੇ ਲੋਕ ਊਨੀ ਕੱਪੜੇ ਨਹੀਂ ਖ਼ਰੀਦਦੇ, ਅਤੇ ਕਣਕ ਦਾ ਦਾਣਾ ਬਣਨ ਲਈ ਠੰਢ ਜ਼ਰੂਰੀ ਹੈ; ਘੱਟ ਵਿਕਰੀ ਨਾਲ ਕਿਸਾਨ ਚਿੰਤਤ ਨਹੀਂ ਹੁੰਦੇ, ਅਤੇ ਕਿਸਾਨਾਂ ਦੀ ਚਿੰਤਾ ਨਾਲ ਵਿਕਰੀ ਨਹੀਂ ਘਟਦੀ।",
    ),
  },
  {
    id: "CAE2-CP002-TOMATO-SCHOOLS",
    cp: "CAE-CP-002",
    difficulty: "EASY",
    first: t(
      "The price of tomatoes in Kolar's wholesale market has fallen to two rupees a kilo.",
      "कोलार की थोक मंडी में टमाटर का भाव गिरकर दो रुपये किलो रह गया है।",
      "ਕੋਲਾਰ ਦੀ ਥੋਕ ਮੰਡੀ ਵਿੱਚ ਟਮਾਟਰ ਦਾ ਭਾਅ ਡਿੱਗ ਕੇ ਦੋ ਰੁਪਏ ਕਿੱਲੋ ਰਹਿ ਗਿਆ ਹੈ।",
    ),
    second: t(
      "Attendance in the government schools of Kolar district has improved this year.",
      "इस वर्ष कोलार ज़िले के सरकारी विद्यालयों में उपस्थिति बढ़ी है।",
      "ਇਸ ਸਾਲ ਕੋਲਾਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਹਾਜ਼ਰੀ ਵਧੀ ਹੈ।",
    ),
    relation: "INDEPENDENT_EFFECTS",
    why: t(
      "The price fall is likely the result of a very large tomato harvest, while better attendance may come from steps such as better mid-day meals or an admission drive; each has its own separate cause.",
      "भाव गिरने का कारण संभवतः टमाटर की बहुत बड़ी पैदावार है, जबकि उपस्थिति बढ़ने का कारण बेहतर मध्याह्न भोजन या दाखिला अभियान जैसे कदम हो सकते हैं; दोनों के अलग-अलग कारण हैं।",
      "ਭਾਅ ਡਿੱਗਣ ਦਾ ਕਾਰਨ ਸ਼ਾਇਦ ਟਮਾਟਰ ਦੀ ਬਹੁਤ ਵੱਡੀ ਪੈਦਾਵਾਰ ਹੈ, ਜਦਕਿ ਹਾਜ਼ਰੀ ਵਧਣ ਦਾ ਕਾਰਨ ਵਧੀਆ ਦੁਪਹਿਰ ਦਾ ਭੋਜਨ ਜਾਂ ਦਾਖ਼ਲਾ ਮੁਹਿੰਮ ਵਰਗੇ ਕਦਮ ਹੋ ਸਕਦੇ ਹਨ; ਦੋਵਾਂ ਦੇ ਵੱਖ-ਵੱਖ ਕਾਰਨ ਹਨ।",
    ),
  },
  {
    id: "CAE2-CP002-BIRDS-PROPERTY",
    cp: "CAE-CP-002",
    difficulty: "MEDIUM",
    first: t(
      "Fewer migratory birds have come to Sukhna Lake in Chandigarh this winter.",
      "इस सर्दी चंडीगढ़ की सुखना झील पर कम प्रवासी पक्षी आए हैं।",
      "ਇਸ ਸਰਦੀ ਚੰਡੀਗੜ੍ਹ ਦੀ ਸੁਖਨਾ ਝੀਲ 'ਤੇ ਘੱਟ ਪਰਵਾਸੀ ਪੰਛੀ ਆਏ ਹਨ।",
    ),
    second: t(
      "The number of property registrations in Chandigarh has gone up this winter.",
      "इस सर्दी चंडीगढ़ में संपत्ति पंजीकरण की संख्या बढ़ी है।",
      "ਇਸ ਸਰਦੀ ਚੰਡੀਗੜ੍ਹ ਵਿੱਚ ਜਾਇਦਾਦ ਦੇ ਪੰਜੀਕਰਨ ਦੀ ਗਿਣਤੀ ਵਧੀ ਹੈ।",
    ),
    relation: "INDEPENDENT_EFFECTS",
    why: t(
      "Fewer birds may be due to changes in weather or water along their route, while more property registrations may be due to lower registration charges or cheaper home loans; the two have separate causes.",
      "कम पक्षी आने का कारण उनके रास्ते में मौसम या पानी में बदलाव हो सकता है, जबकि संपत्ति पंजीकरण बढ़ने का कारण कम पंजीकरण शुल्क या सस्ता गृह ऋण हो सकता है; दोनों के कारण अलग हैं।",
      "ਘੱਟ ਪੰਛੀ ਆਉਣ ਦਾ ਕਾਰਨ ਉਨ੍ਹਾਂ ਦੇ ਰਾਹ ਵਿੱਚ ਮੌਸਮ ਜਾਂ ਪਾਣੀ ਵਿੱਚ ਤਬਦੀਲੀ ਹੋ ਸਕਦੀ ਹੈ, ਜਦਕਿ ਜਾਇਦਾਦ ਦਾ ਪੰਜੀਕਰਨ ਵਧਣ ਦਾ ਕਾਰਨ ਘੱਟ ਪੰਜੀਕਰਨ ਖ਼ਰਚਾ ਜਾਂ ਸਸਤਾ ਮਕਾਨ ਕਰਜ਼ਾ ਹੋ ਸਕਦਾ ਹੈ; ਦੋਵਾਂ ਦੇ ਕਾਰਨ ਵੱਖਰੇ ਹਨ।",
    ),
  },
  {
    id: "CAE2-CP002-GAS-RESULTS",
    cp: "CAE-CP-002",
    difficulty: "MEDIUM",
    first: t(
      "The price of a cooking gas cylinder has gone up by fifty rupees.",
      "रसोई गैस सिलेंडर का दाम पचास रुपये बढ़ गया है।",
      "ਰਸੋਈ ਗੈਸ ਦੇ ਸਿਲੰਡਰ ਦਾ ਭਾਅ ਪੰਜਾਹ ਰੁਪਏ ਵਧ ਗਿਆ ਹੈ।",
    ),
    second: t(
      "A larger share of students has passed the state's Class 10 board examination than last year.",
      "इस बार राज्य की दसवीं कक्षा की बोर्ड परीक्षा में पिछले वर्ष से अधिक प्रतिशत विद्यार्थी उत्तीर्ण हुए हैं।",
      "ਇਸ ਵਾਰ ਸੂਬੇ ਦੀ ਦਸਵੀਂ ਜਮਾਤ ਦੀ ਬੋਰਡ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ ਵੱਧ ਪ੍ਰਤੀਸ਼ਤ ਵਿਦਿਆਰਥੀ ਸਫ਼ਲ ਹੋਏ ਹਨ।",
    ),
    relation: "INDEPENDENT_EFFECTS",
    why: t(
      "The gas price rise likely comes from a higher cost of buying gas, while better results come from better teaching or preparation; there is no link between the two and no single cause for both.",
      "गैस का दाम बढ़ने का कारण संभवतः गैस खरीदने की लागत बढ़ना है, जबकि बेहतर परिणाम का कारण अच्छी पढ़ाई या तैयारी है; दोनों में कोई संबंध नहीं है और न ही इनका कोई एक साझा कारण है।",
      "ਗੈਸ ਦਾ ਭਾਅ ਵਧਣ ਦਾ ਕਾਰਨ ਸ਼ਾਇਦ ਗੈਸ ਖ਼ਰੀਦਣ ਦੀ ਲਾਗਤ ਵਧਣਾ ਹੈ, ਜਦਕਿ ਵਧੀਆ ਨਤੀਜੇ ਦਾ ਕਾਰਨ ਚੰਗੀ ਪੜ੍ਹਾਈ ਜਾਂ ਤਿਆਰੀ ਹੈ; ਦੋਵਾਂ ਵਿੱਚ ਕੋਈ ਸਬੰਧ ਨਹੀਂ ਅਤੇ ਨਾ ਹੀ ਇਨ੍ਹਾਂ ਦਾ ਕੋਈ ਇੱਕ ਸਾਂਝਾ ਕਾਰਨ ਹੈ।",
    ),
  },
  {
    id: "CAE2-CP002-COTTON-PADDY-MANSA",
    cp: "CAE-CP-002",
    difficulty: "HARD",
    first: t(
      "Cotton growers in Mansa district have suffered heavy losses this season because of a pest attack.",
      "इस मौसम में कीटों के हमले के कारण मानसा ज़िले के कपास उत्पादकों को भारी नुकसान हुआ है।",
      "ਇਸ ਮੌਸਮ ਵਿੱਚ ਕੀੜਿਆਂ ਦੇ ਹਮਲੇ ਕਾਰਨ ਮਾਨਸਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਪਾਹ ਉਤਪਾਦਕਾਂ ਨੂੰ ਭਾਰੀ ਨੁਕਸਾਨ ਹੋਇਆ ਹੈ।",
    ),
    second: t(
      "Paddy growers in Mansa district have got a better price for their crop this season.",
      "इस मौसम में मानसा ज़िले के धान उत्पादकों को अपनी फसल का बेहतर दाम मिला है।",
      "ਇਸ ਮੌਸਮ ਵਿੱਚ ਮਾਨਸਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਝੋਨਾ ਉਤਪਾਦਕਾਂ ਨੂੰ ਆਪਣੀ ਫ਼ਸਲ ਦਾ ਵਧੀਆ ਭਾਅ ਮਿਲਿਆ ਹੈ।",
    ),
    relation: "INDEPENDENT_EFFECTS",
    why: t(
      "Both concern farmers of the same district in the same season, but the cotton losses came from a pest attack on cotton, while the better paddy price likely came from strong demand for rice; neither causes the other.",
      "दोनों एक ही ज़िले और एक ही मौसम के किसानों से जुड़े हैं, पर कपास का नुकसान कपास पर कीटों के हमले से हुआ, जबकि धान का बेहतर दाम संभवतः चावल की अच्छी मांग से मिला; इनमें से कोई दूसरे का कारण नहीं है।",
      "ਦੋਵੇਂ ਇੱਕੋ ਜ਼ਿਲ੍ਹੇ ਅਤੇ ਇੱਕੋ ਮੌਸਮ ਦੇ ਕਿਸਾਨਾਂ ਨਾਲ ਜੁੜੇ ਹਨ, ਪਰ ਕਪਾਹ ਦਾ ਨੁਕਸਾਨ ਕਪਾਹ 'ਤੇ ਕੀੜਿਆਂ ਦੇ ਹਮਲੇ ਨਾਲ ਹੋਇਆ, ਜਦਕਿ ਝੋਨੇ ਦਾ ਵਧੀਆ ਭਾਅ ਸ਼ਾਇਦ ਚੌਲਾਂ ਦੀ ਚੰਗੀ ਮੰਗ ਕਾਰਨ ਮਿਲਿਆ; ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਦੂਜੇ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹੈ।",
    ),
  },
  {
    id: "CAE2-CP002-GOLD-COACHES",
    cp: "CAE-CP-002",
    difficulty: "MEDIUM",
    first: t(
      "The central government has reduced the import duty on gold.",
      "केंद्र सरकार ने सोने पर आयात शुल्क घटा दिया है।",
      "ਕੇਂਦਰ ਸਰਕਾਰ ਨੇ ਸੋਨੇ 'ਤੇ ਦਰਾਮਦ ਮਹਿਸੂਲ ਘਟਾ ਦਿੱਤਾ ਹੈ।",
    ),
    second: t(
      "The railways have decided to add two general coaches to every long-distance train.",
      "रेल विभाग ने लंबी दूरी की हर रेलगाड़ी में दो सामान्य डिब्बे जोड़ने का निर्णय लिया है।",
      "ਰੇਲ ਵਿਭਾਗ ਨੇ ਲੰਬੀ ਦੂਰੀ ਦੀ ਹਰ ਰੇਲ ਗੱਡੀ ਵਿੱਚ ਦੋ ਆਮ ਡੱਬੇ ਜੋੜਨ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
    ),
    relation: "INDEPENDENT_CAUSES",
    why: t(
      "These are two separate decisions by different bodies on unrelated matters; each will start its own results, such as cheaper gold on one side and more seats for ordinary passengers on the other.",
      "ये अलग-अलग संस्थाओं के, आपस में असंबंधित विषयों पर लिए गए दो अलग निर्णय हैं; दोनों अपने-अपने परिणाम लाएँगे, जैसे एक ओर सस्ता सोना और दूसरी ओर आम यात्रियों के लिए अधिक जगह।",
      "ਇਹ ਵੱਖ-ਵੱਖ ਅਦਾਰਿਆਂ ਵੱਲੋਂ ਆਪਸ ਵਿੱਚ ਅਸਬੰਧਿਤ ਮਾਮਲਿਆਂ 'ਤੇ ਲਏ ਦੋ ਵੱਖਰੇ ਫ਼ੈਸਲੇ ਹਨ; ਦੋਵੇਂ ਆਪਣੇ-ਆਪਣੇ ਨਤੀਜੇ ਲਿਆਉਣਗੇ, ਜਿਵੇਂ ਇੱਕ ਪਾਸੇ ਸਸਤਾ ਸੋਨਾ ਅਤੇ ਦੂਜੇ ਪਾਸੇ ਆਮ ਮੁਸਾਫ਼ਰਾਂ ਲਈ ਵੱਧ ਥਾਂ।",
    ),
  },
  {
    id: "CAE2-CP002-TRACTOR-LIBRARIES",
    cp: "CAE-CP-002",
    difficulty: "HARD",
    first: t(
      "The central government has cut the tax on new tractors.",
      "केंद्र सरकार ने नए ट्रैक्टरों पर कर घटा दिया है।",
      "ਕੇਂਦਰ ਸਰਕਾਰ ਨੇ ਨਵੇਂ ਟਰੈਕਟਰਾਂ 'ਤੇ ਕਰ ਘਟਾ ਦਿੱਤਾ ਹੈ।",
    ),
    second: t(
      "The municipal corporation of Amritsar has decided to open a free reading room in every ward.",
      "अमृतसर नगर निगम ने हर वार्ड में एक निःशुल्क वाचनालय खोलने का निर्णय लिया है।",
      "ਅੰਮ੍ਰਿਤਸਰ ਨਗਰ ਨਿਗਮ ਨੇ ਹਰ ਵਾਰਡ ਵਿੱਚ ਇੱਕ ਮੁਫ਼ਤ ਪੜ੍ਹਨ-ਕਮਰਾ ਖੋਲ੍ਹਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
    ),
    relation: "INDEPENDENT_CAUSES",
    why: t(
      "These are two separate decisions by different bodies on unrelated matters; neither is a result of the other or of any shared event, and each will start its own results, such as more tractor sales on one side and more readers in the wards on the other.",
      "ये अलग-अलग संस्थाओं के, आपस में असंबंधित विषयों पर लिए गए दो अलग निर्णय हैं; कोई भी दूसरे का या किसी साझा घटना का परिणाम नहीं है, और दोनों के अपने-अपने परिणाम होंगे, जैसे एक ओर ट्रैक्टरों की अधिक बिक्री और दूसरी ओर वार्डों में अधिक पाठक।",
      "ਇਹ ਵੱਖ-ਵੱਖ ਅਦਾਰਿਆਂ ਦੇ, ਆਪਸ ਵਿੱਚ ਨਾ ਜੁੜੇ ਮਾਮਲਿਆਂ 'ਤੇ ਲਏ ਦੋ ਵੱਖਰੇ ਫ਼ੈਸਲੇ ਹਨ; ਕੋਈ ਵੀ ਦੂਜੇ ਦਾ ਜਾਂ ਕਿਸੇ ਸਾਂਝੀ ਘਟਨਾ ਦਾ ਨਤੀਜਾ ਨਹੀਂ ਹੈ, ਅਤੇ ਦੋਵਾਂ ਦੇ ਆਪਣੇ-ਆਪਣੇ ਨਤੀਜੇ ਹੋਣਗੇ, ਜਿਵੇਂ ਇੱਕ ਪਾਸੇ ਟਰੈਕਟਰਾਂ ਦੀ ਵੱਧ ਵਿਕਰੀ ਅਤੇ ਦੂਜੇ ਪਾਸੇ ਵਾਰਡਾਂ ਵਿੱਚ ਵੱਧ ਪਾਠਕ।",
    ),
  },

  {
    id: "CAE2-CP002-MUSTARD-PRICE-TREES",
    cp: "CAE-CP-002",
    difficulty: "MEDIUM",
    first: t(
      "The central government has raised the minimum support price of mustard.",
      "केंद्र सरकार ने सरसों का न्यूनतम समर्थन मूल्य बढ़ा दिया है।",
      "ਕੇਂਦਰ ਸਰਕਾਰ ਨੇ ਸਰ੍ਹੋਂ ਦਾ ਘੱਟੋ-ਘੱਟ ਸਮਰਥਨ ਮੁੱਲ ਵਧਾ ਦਿੱਤਾ ਹੈ।",
    ),
    second: t(
      "The Ludhiana municipal corporation has decided to plant ten thousand trees along the city's roads this monsoon.",
      "लुधियाना नगर निगम ने इस वर्षा ऋतु में शहर की सड़कों के किनारे दस हज़ार पेड़ लगाने का निर्णय लिया है।",
      "ਲੁਧਿਆਣਾ ਨਗਰ ਨਿਗਮ ਨੇ ਇਸ ਬਰਸਾਤ ਵਿੱਚ ਸ਼ਹਿਰ ਦੀਆਂ ਸੜਕਾਂ ਦੇ ਕੰਢੇ ਦਸ ਹਜ਼ਾਰ ਰੁੱਖ ਲਾਉਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
    ),
    relation: "INDEPENDENT_CAUSES",
    why: t(
      "These are two separate decisions by different bodies on unrelated matters; neither follows from the other, and each will start its own results, such as more mustard sown by farmers on one side and greener, cooler roads in Ludhiana on the other.",
      "ये अलग-अलग संस्थाओं के, आपस में असंबंधित विषयों पर लिए गए दो अलग निर्णय हैं; कोई भी दूसरे से नहीं निकला है, और दोनों के अपने-अपने परिणाम होंगे, जैसे एक ओर किसानों द्वारा अधिक सरसों की बुआई और दूसरी ओर लुधियाना की अधिक हरी और ठंडी सड़कें।",
      "ਇਹ ਵੱਖ-ਵੱਖ ਅਦਾਰਿਆਂ ਦੇ, ਆਪਸ ਵਿੱਚ ਨਾ ਜੁੜੇ ਮਾਮਲਿਆਂ 'ਤੇ ਲਏ ਦੋ ਵੱਖਰੇ ਫ਼ੈਸਲੇ ਹਨ; ਕੋਈ ਵੀ ਦੂਜੇ ਤੋਂ ਨਹੀਂ ਨਿਕਲਿਆ, ਅਤੇ ਦੋਵਾਂ ਦੇ ਆਪਣੇ-ਆਪਣੇ ਨਤੀਜੇ ਹੋਣਗੇ, ਜਿਵੇਂ ਇੱਕ ਪਾਸੇ ਕਿਸਾਨਾਂ ਵੱਲੋਂ ਵੱਧ ਸਰ੍ਹੋਂ ਦੀ ਬਿਜਾਈ ਅਤੇ ਦੂਜੇ ਪਾਸੇ ਲੁਧਿਆਣਾ ਦੀਆਂ ਵੱਧ ਹਰੀਆਂ ਅਤੇ ਠੰਢੀਆਂ ਸੜਕਾਂ।",
    ),
  },

  /* ------------------------------------------------------------------ */
  /* CAE-CP-007: correlation trap                                       */
  /* ------------------------------------------------------------------ */
  {
    id: "CAE2-CP007-KULFI-HEATSTROKE",
    cp: "CAE-CP-007",
    difficulty: "MEDIUM",
    first: t(
      "Sales of kulfi and cold drinks in Nagpur have risen sharply this week.",
      "इस सप्ताह नागपुर में कुल्फ़ी और ठंडे पेयों की बिक्री तेज़ी से बढ़ी है।",
      "ਇਸ ਹਫ਼ਤੇ ਨਾਗਪੁਰ ਵਿੱਚ ਕੁਲਫ਼ੀ ਅਤੇ ਠੰਢੇ ਪੀਣ ਵਾਲੇ ਪਦਾਰਥਾਂ ਦੀ ਵਿਕਰੀ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀ ਹੈ।",
    ),
    second: t(
      "Hospitals in Nagpur have admitted many more patients with heatstroke this week.",
      "इस सप्ताह नागपुर के अस्पतालों में लू लगने के कहीं अधिक मरीज़ भर्ती हुए हैं।",
      "ਇਸ ਹਫ਼ਤੇ ਨਾਗਪੁਰ ਦੇ ਹਸਪਤਾਲਾਂ ਵਿੱਚ ਲੂ ਲੱਗਣ ਦੇ ਕਿਤੇ ਵੱਧ ਮਰੀਜ਼ ਦਾਖ਼ਲ ਹੋਏ ਹਨ।",
    ),
    relation: "COMMON_CAUSE",
    why: t(
      "The two rose together, but cold drinks do not cause heatstroke and heatstroke does not raise kulfi sales; a severe heatwave in Nagpur this week caused both.",
      "दोनों एक साथ बढ़े हैं, पर ठंडे पेय लू का कारण नहीं हैं और लू से कुल्फ़ी की बिक्री नहीं बढ़ती; इस सप्ताह नागपुर में पड़ी भीषण गर्मी दोनों का कारण है।",
      "ਦੋਵੇਂ ਇਕੱਠੇ ਵਧੇ ਹਨ, ਪਰ ਠੰਢੇ ਪੀਣ ਵਾਲੇ ਪਦਾਰਥ ਲੂ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹਨ ਅਤੇ ਲੂ ਨਾਲ ਕੁਲਫ਼ੀ ਦੀ ਵਿਕਰੀ ਨਹੀਂ ਵਧਦੀ; ਇਸ ਹਫ਼ਤੇ ਨਾਗਪੁਰ ਵਿੱਚ ਪਈ ਕਹਿਰ ਦੀ ਗਰਮੀ ਦੋਵਾਂ ਦਾ ਕਾਰਨ ਹੈ।",
    ),
  },
  {
    id: "CAE2-CP007-MONSOON-MUMBAI",
    cp: "CAE-CP-007",
    difficulty: "MEDIUM",
    first: t(
      "Sales of umbrellas and raincoats in Mumbai have jumped in the past week.",
      "पिछले एक सप्ताह में मुंबई में छातों और बरसातियों की बिक्री अचानक बढ़ गई है।",
      "ਪਿਛਲੇ ਇੱਕ ਹਫ਼ਤੇ ਵਿੱਚ ਮੁੰਬਈ ਵਿੱਚ ਛੱਤਰੀਆਂ ਅਤੇ ਬਰਸਾਤੀਆਂ ਦੀ ਵਿਕਰੀ ਅਚਾਨਕ ਵਧ ਗਈ ਹੈ।",
    ),
    second: t(
      "The lakes that supply drinking water to Mumbai have filled to ninety per cent of their capacity in the past week.",
      "पिछले एक सप्ताह में मुंबई को पीने का पानी देने वाली झीलें अपनी क्षमता के नब्बे प्रतिशत तक भर गई हैं।",
      "ਪਿਛਲੇ ਇੱਕ ਹਫ਼ਤੇ ਵਿੱਚ ਮੁੰਬਈ ਨੂੰ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਦੇਣ ਵਾਲੀਆਂ ਝੀਲਾਂ ਆਪਣੀ ਸਮਰੱਥਾ ਦੇ ਨੱਬੇ ਪ੍ਰਤੀਸ਼ਤ ਤੱਕ ਭਰ ਗਈਆਂ ਹਨ।",
    ),
    relation: "COMMON_CAUSE",
    why: t(
      "Heavy monsoon rain over the past week made people buy umbrellas and raincoats and also filled the lakes; the sales and the lake levels do not affect each other.",
      "पिछले सप्ताह की भारी मानसूनी बारिश के कारण लोगों ने छाते और बरसातियाँ खरीदीं और झीलें भी भर गईं; बिक्री और झीलों का जलस्तर एक-दूसरे को प्रभावित नहीं करते।",
      "ਪਿਛਲੇ ਹਫ਼ਤੇ ਦੇ ਭਾਰੀ ਮਾਨਸੂਨੀ ਮੀਂਹ ਕਾਰਨ ਲੋਕਾਂ ਨੇ ਛੱਤਰੀਆਂ ਅਤੇ ਬਰਸਾਤੀਆਂ ਖ਼ਰੀਦੀਆਂ ਅਤੇ ਝੀਲਾਂ ਵੀ ਭਰ ਗਈਆਂ; ਵਿਕਰੀ ਅਤੇ ਝੀਲਾਂ ਦੇ ਪਾਣੀ ਦਾ ਪੱਧਰ ਇੱਕ-ਦੂਜੇ 'ਤੇ ਅਸਰ ਨਹੀਂ ਪਾਉਂਦੇ।",
    ),
  },
  {
    id: "CAE2-CP007-SMOG-DELHI",
    cp: "CAE-CP-007",
    difficulty: "HARD",
    first: t(
      "Sales of cough medicines at chemist shops in Delhi have doubled this month.",
      "इस महीने दिल्ली की दवा दुकानों पर खांसी की दवाओं की बिक्री दोगुनी हो गई है।",
      "ਇਸ ਮਹੀਨੇ ਦਿੱਲੀ ਦੀਆਂ ਦਵਾਈਆਂ ਦੀਆਂ ਦੁਕਾਨਾਂ 'ਤੇ ਖੰਘ ਦੀਆਂ ਦਵਾਈਆਂ ਦੀ ਵਿਕਰੀ ਦੁੱਗਣੀ ਹੋ ਗਈ ਹੈ।",
    ),
    second: t(
      "Many schools in Delhi have stopped outdoor games and open-air morning assemblies this month.",
      "इस महीने दिल्ली के कई विद्यालयों ने बाहर होने वाले खेल और खुले में सुबह की प्रार्थना सभा रोक दी है।",
      "ਇਸ ਮਹੀਨੇ ਦਿੱਲੀ ਦੇ ਕਈ ਸਕੂਲਾਂ ਨੇ ਬਾਹਰ ਹੋਣ ਵਾਲੀਆਂ ਖੇਡਾਂ ਅਤੇ ਖੁੱਲ੍ਹੇ ਵਿੱਚ ਸਵੇਰ ਦੀ ਪ੍ਰਾਰਥਨਾ ਸਭਾ ਰੋਕ ਦਿੱਤੀ ਹੈ।",
    ),
    relation: "COMMON_CAUSE",
    why: t(
      "Severe air pollution over Delhi is the hidden cause: the smoky air makes people cough, and schools keep children indoors to protect them from it. Medicine sales do not make schools act, and school rules do not make people cough.",
      "दिल्ली की हवा का गंभीर प्रदूषण इसका छिपा हुआ कारण है: धुएँ भरी हवा से लोगों को खांसी होती है, और उससे बचाने के लिए विद्यालय बच्चों को भीतर रखते हैं। दवाओं की बिक्री से विद्यालय कोई कदम नहीं उठाते, और विद्यालयों के नियमों से लोगों को खांसी नहीं होती।",
      "ਦਿੱਲੀ ਦੀ ਹਵਾ ਦਾ ਗੰਭੀਰ ਪ੍ਰਦੂਸ਼ਣ ਇਸ ਦਾ ਲੁਕਿਆ ਕਾਰਨ ਹੈ: ਧੂੰਏਂ ਵਾਲੀ ਹਵਾ ਨਾਲ ਲੋਕਾਂ ਨੂੰ ਖੰਘ ਹੁੰਦੀ ਹੈ, ਅਤੇ ਉਸ ਤੋਂ ਬਚਾਉਣ ਲਈ ਸਕੂਲ ਬੱਚਿਆਂ ਨੂੰ ਅੰਦਰ ਰੱਖਦੇ ਹਨ। ਦਵਾਈਆਂ ਦੀ ਵਿਕਰੀ ਨਾਲ ਸਕੂਲ ਕੋਈ ਕਦਮ ਨਹੀਂ ਚੁੱਕਦੇ, ਅਤੇ ਸਕੂਲਾਂ ਦੇ ਨਿਯਮਾਂ ਨਾਲ ਲੋਕਾਂ ਨੂੰ ਖੰਘ ਨਹੀਂ ਹੁੰਦੀ।",
    ),
  },
  {
    id: "CAE2-CP007-PADDY-SEASON",
    cp: "CAE-CP-007",
    difficulty: "HARD",
    first: t(
      "Labourers for paddy transplanting in Punjab's villages are charging nearly double their usual wages this week.",
      "इस सप्ताह पंजाब के गाँवों में धान की रोपाई करने वाले मज़दूर सामान्य से लगभग दोगुनी मज़दूरी ले रहे हैं।",
      "ਇਸ ਹਫ਼ਤੇ ਪੰਜਾਬ ਦੇ ਪਿੰਡਾਂ ਵਿੱਚ ਝੋਨਾ ਲਾਉਣ ਵਾਲੇ ਮਜ਼ਦੂਰ ਆਮ ਨਾਲੋਂ ਲਗਭਗ ਦੁੱਗਣੀ ਦਿਹਾੜੀ ਲੈ ਰਹੇ ਹਨ।",
    ),
    second: t(
      "The demand for electricity for farm use in Punjab has reached its highest level ever this week.",
      "इस सप्ताह पंजाब में खेती के लिए बिजली की मांग अब तक के सबसे ऊँचे स्तर पर पहुँच गई है।",
      "ਇਸ ਹਫ਼ਤੇ ਪੰਜਾਬ ਵਿੱਚ ਖੇਤੀ ਲਈ ਬਿਜਲੀ ਦੀ ਮੰਗ ਹੁਣ ਤੱਕ ਦੇ ਸਭ ਤੋਂ ਉੱਚੇ ਪੱਧਰ 'ਤੇ ਪਹੁੰਚ ਗਈ ਹੈ।",
    ),
    relation: "COMMON_CAUSE",
    why: t(
      "Paddy transplanting has begun across Punjab this week: all farmers need labourers at the same time, which pushes up wages, and they draw groundwater with electric pumps to flood the fields, which pushes up power demand. Higher wages do not raise power use, and power use does not raise wages.",
      "इस सप्ताह पूरे पंजाब में धान की रोपाई शुरू हुई है: सभी किसानों को एक साथ मज़दूर चाहिए, जिससे मज़दूरी बढ़ी है, और खेतों में पानी भरने के लिए वे बिजली से भूजल निकालते हैं, जिससे बिजली की मांग बढ़ी है। मज़दूरी बढ़ने से बिजली की खपत नहीं बढ़ती, और बिजली की खपत से मज़दूरी नहीं बढ़ती।",
      "ਇਸ ਹਫ਼ਤੇ ਪੂਰੇ ਪੰਜਾਬ ਵਿੱਚ ਝੋਨੇ ਦੀ ਲੁਆਈ ਸ਼ੁਰੂ ਹੋਈ ਹੈ: ਸਾਰੇ ਕਿਸਾਨਾਂ ਨੂੰ ਇੱਕੋ ਸਮੇਂ ਮਜ਼ਦੂਰ ਚਾਹੀਦੇ ਹਨ, ਜਿਸ ਨਾਲ ਦਿਹਾੜੀ ਵਧੀ ਹੈ, ਅਤੇ ਖੇਤਾਂ ਵਿੱਚ ਪਾਣੀ ਭਰਨ ਲਈ ਉਹ ਬਿਜਲੀ ਨਾਲ ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਕੱਢਦੇ ਹਨ, ਜਿਸ ਨਾਲ ਬਿਜਲੀ ਦੀ ਮੰਗ ਵਧੀ ਹੈ। ਦਿਹਾੜੀ ਵਧਣ ਨਾਲ ਬਿਜਲੀ ਦੀ ਖਪਤ ਨਹੀਂ ਵਧਦੀ, ਅਤੇ ਬਿਜਲੀ ਦੀ ਖਪਤ ਨਾਲ ਦਿਹਾੜੀ ਨਹੀਂ ਵਧਦੀ।",
    ),
  },
  {
    id: "CAE2-CP007-TWOWHEELERS-DENGUE",
    cp: "CAE-CP-007",
    difficulty: "MEDIUM",
    first: t(
      "The number of new two-wheelers registered in Jalandhar has risen sharply this year.",
      "इस वर्ष जालंधर में पंजीकृत नए दोपहिया वाहनों की संख्या तेज़ी से बढ़ी है।",
      "ਇਸ ਸਾਲ ਜਲੰਧਰ ਵਿੱਚ ਦਰਜ ਹੋਏ ਨਵੇਂ ਦੋਪਹੀਆ ਵਾਹਨਾਂ ਦੀ ਗਿਣਤੀ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀ ਹੈ।",
    ),
    second: t(
      "Cases of dengue in Jalandhar have risen sharply this year.",
      "इस वर्ष जालंधर में डेंगू के मामले तेज़ी से बढ़े हैं।",
      "ਇਸ ਸਾਲ ਜਲੰਧਰ ਵਿੱਚ ਡੇਂਗੂ ਦੇ ਮਾਮਲੇ ਤੇਜ਼ੀ ਨਾਲ ਵਧੇ ਹਨ।",
    ),
    relation: "INDEPENDENT_EFFECTS",
    why: t(
      "Rising in the same year does not link them: more two-wheelers may come from easy loans or higher incomes, while dengue spreads when mosquitoes breed in stagnant water. Each has its own cause.",
      "एक ही वर्ष में बढ़ने से दोनों जुड़े नहीं हो जाते: दोपहिया वाहन आसान ऋण या बढ़ी हुई आय से बढ़े हो सकते हैं, जबकि डेंगू रुके हुए पानी में मच्छर पनपने से फैलता है। दोनों के अपने-अपने कारण हैं।",
      "ਇੱਕੋ ਸਾਲ ਵਿੱਚ ਵਧਣ ਨਾਲ ਦੋਵੇਂ ਜੁੜੇ ਨਹੀਂ ਹੋ ਜਾਂਦੇ: ਦੋਪਹੀਆ ਵਾਹਨ ਸੌਖੇ ਕਰਜ਼ੇ ਜਾਂ ਵਧੀ ਆਮਦਨ ਕਾਰਨ ਵਧੇ ਹੋ ਸਕਦੇ ਹਨ, ਜਦਕਿ ਡੇਂਗੂ ਖੜ੍ਹੇ ਪਾਣੀ ਵਿੱਚ ਮੱਛਰ ਪਲਣ ਨਾਲ ਫੈਲਦਾ ਹੈ। ਦੋਵਾਂ ਦੇ ਆਪਣੇ-ਆਪਣੇ ਕਾਰਨ ਹਨ।",
    ),
  },
  {
    id: "CAE2-CP007-BUSSTAND-NOTEBOOKS",
    cp: "CAE-CP-007",
    difficulty: "MEDIUM",
    first: t(
      "Work on the new bus stand of Kharar town was completed in March.",
      "खरड़ कस्बे के नए बस अड्डे का निर्माण कार्य मार्च में पूरा हुआ।",
      "ਖਰੜ ਕਸਬੇ ਦੇ ਨਵੇਂ ਬੱਸ ਅੱਡੇ ਦਾ ਨਿਰਮਾਣ ਕਾਰਜ ਮਾਰਚ ਵਿੱਚ ਪੂਰਾ ਹੋਇਆ।",
    ),
    second: t(
      "Sales of school notebooks in Kharar rose sharply in April.",
      "अप्रैल में खरड़ में स्कूली कॉपियों की बिक्री तेज़ी से बढ़ी।",
      "ਅਪ੍ਰੈਲ ਵਿੱਚ ਖਰੜ ਵਿੱਚ ਸਕੂਲੀ ਕਾਪੀਆਂ ਦੀ ਵਿਕਰੀ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀ।",
    ),
    relation: "INDEPENDENT_EFFECTS",
    why: t(
      "Coming one after the other does not make one the cause: the bus stand was finished because its building work ran to plan, while notebook sales rise every April because the new school session begins then.",
      "एक के बाद एक होने से कोई कारण नहीं बन जाता: बस अड्डा इसलिए पूरा हुआ क्योंकि उसका निर्माण योजना के अनुसार चला, जबकि कॉपियों की बिक्री हर अप्रैल इसलिए बढ़ती है क्योंकि तभी नया शैक्षिक सत्र शुरू होता है।",
      "ਇੱਕ ਤੋਂ ਬਾਅਦ ਇੱਕ ਹੋਣ ਨਾਲ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਬਣ ਜਾਂਦਾ: ਬੱਸ ਅੱਡਾ ਇਸ ਲਈ ਪੂਰਾ ਹੋਇਆ ਕਿਉਂਕਿ ਉਸ ਦੀ ਉਸਾਰੀ ਯੋਜਨਾ ਮੁਤਾਬਕ ਚੱਲੀ, ਜਦਕਿ ਕਾਪੀਆਂ ਦੀ ਵਿਕਰੀ ਹਰ ਅਪ੍ਰੈਲ ਇਸ ਲਈ ਵਧਦੀ ਹੈ ਕਿਉਂਕਿ ਉਦੋਂ ਹੀ ਨਵਾਂ ਵਿੱਦਿਅਕ ਵਰ੍ਹਾ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।",
    ),
  },
  {
    id: "CAE2-CP007-SAPLINGS-RAIN",
    cp: "CAE-CP-007",
    difficulty: "HARD",
    first: t(
      "In June, farmers in the state planted more saplings than ever before under a free sapling scheme.",
      "जून में मुफ़्त पौधा योजना के तहत राज्य के किसानों ने अब तक के सबसे अधिक पौधे लगाए।",
      "ਜੂਨ ਵਿੱਚ ਮੁਫ਼ਤ ਬੂਟਾ ਯੋਜਨਾ ਅਧੀਨ ਸੂਬੇ ਦੇ ਕਿਸਾਨਾਂ ਨੇ ਹੁਣ ਤੱਕ ਦੇ ਸਭ ਤੋਂ ਵੱਧ ਬੂਟੇ ਲਗਾਏ।",
    ),
    second: t(
      "This July, the state received its highest rainfall in ten years.",
      "इस बार जुलाई में राज्य में दस वर्षों की सबसे अधिक बारिश हुई।",
      "ਇਸ ਵਾਰ ਜੁਲਾਈ ਵਿੱਚ ਸੂਬੇ ਵਿੱਚ ਦਸ ਸਾਲਾਂ ਦਾ ਸਭ ਤੋਂ ਵੱਧ ਮੀਂਹ ਪਿਆ।",
    ),
    relation: "INDEPENDENT_EFFECTS",
    why: t(
      "Saplings planted in June are still tiny in July and cannot change the rainfall: farmers planted them because the saplings were free, and the heavy rain came from a strong monsoon. Coming one after the other does not make one the cause.",
      "जून में लगाए गए पौधे जुलाई में बहुत छोटे होते हैं और बारिश पर कोई असर नहीं डाल सकते: किसानों ने पौधे इसलिए लगाए क्योंकि वे मुफ़्त मिले, और भारी बारिश तेज़ मानसून के कारण हुई। एक के बाद एक होने से कोई कारण नहीं बन जाता।",
      "ਜੂਨ ਵਿੱਚ ਲਾਏ ਬੂਟੇ ਜੁਲਾਈ ਵਿੱਚ ਬਹੁਤ ਛੋਟੇ ਹੁੰਦੇ ਹਨ ਅਤੇ ਮੀਂਹ 'ਤੇ ਕੋਈ ਅਸਰ ਨਹੀਂ ਪਾ ਸਕਦੇ: ਕਿਸਾਨਾਂ ਨੇ ਬੂਟੇ ਇਸ ਲਈ ਲਾਏ ਕਿਉਂਕਿ ਉਹ ਮੁਫ਼ਤ ਮਿਲੇ, ਅਤੇ ਭਾਰੀ ਮੀਂਹ ਤਕੜੇ ਮਾਨਸੂਨ ਕਾਰਨ ਪਿਆ। ਇੱਕ ਤੋਂ ਬਾਅਦ ਇੱਕ ਹੋਣ ਨਾਲ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਬਣ ਜਾਂਦਾ।",
    ),
  },
  {
    id: "CAE2-CP007-FLOOD-DROUGHT",
    cp: "CAE-CP-007",
    difficulty: "HARD",
    first: t(
      "Farmers in Assam's Barpeta district have lost their standing paddy to floods this month.",
      "इस महीने असम के बारपेटा ज़िले के किसानों की खड़ी धान की फसल बाढ़ में नष्ट हो गई है।",
      "ਇਸ ਮਹੀਨੇ ਅਸਾਮ ਦੇ ਬਾਰਪੇਟਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸਾਨਾਂ ਦੀ ਖੜ੍ਹੀ ਝੋਨੇ ਦੀ ਫ਼ਸਲ ਹੜ੍ਹ ਵਿੱਚ ਤਬਾਹ ਹੋ ਗਈ ਹੈ।",
    ),
    second: t(
      "Farmers in Rajasthan's Barmer district have lost their standing bajra to drought this month.",
      "इस महीने राजस्थान के बाड़मेर ज़िले के किसानों की खड़ी बाजरे की फसल सूखे से नष्ट हो गई है।",
      "ਇਸ ਮਹੀਨੇ ਰਾਜਸਥਾਨ ਦੇ ਬਾੜਮੇਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸਾਨਾਂ ਦੀ ਖੜ੍ਹੀ ਬਾਜਰੇ ਦੀ ਫ਼ਸਲ ਸੋਕੇ ਨਾਲ ਤਬਾਹ ਹੋ ਗਈ ਹੈ।",
    ),
    relation: "INDEPENDENT_EFFECTS",
    why: t(
      "Both are crop losses in the same month, but they come from opposite conditions in different regions: too much rain flooded the fields in Assam, while too little rain dried them out in Rajasthan. No single event caused both.",
      "दोनों एक ही महीने में हुए फसल नुकसान हैं, पर अलग-अलग क्षेत्रों की उलटी परिस्थितियों से हुए हैं: असम में बहुत अधिक बारिश से खेत डूबे, जबकि राजस्थान में बहुत कम बारिश से खेत सूखे। कोई एक घटना दोनों का कारण नहीं है।",
      "ਦੋਵੇਂ ਇੱਕੋ ਮਹੀਨੇ ਵਿੱਚ ਹੋਏ ਫ਼ਸਲੀ ਨੁਕਸਾਨ ਹਨ, ਪਰ ਵੱਖ-ਵੱਖ ਖੇਤਰਾਂ ਦੇ ਉਲਟ ਹਾਲਾਤਾਂ ਕਾਰਨ ਹੋਏ ਹਨ: ਅਸਾਮ ਵਿੱਚ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮੀਂਹ ਨਾਲ ਖੇਤ ਡੁੱਬੇ, ਜਦਕਿ ਰਾਜਸਥਾਨ ਵਿੱਚ ਬਹੁਤ ਘੱਟ ਮੀਂਹ ਨਾਲ ਖੇਤ ਸੁੱਕੇ। ਕੋਈ ਇੱਕ ਘਟਨਾ ਦੋਵਾਂ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹੈ।",
    ),
  },
];

export const CAE_V2_EVENT_CANDIDATES: readonly CaeV2EventCandidates[] = [
  /* ------------------------------------------------------------------ */
  /* CAE-CP-003: possible cause                                         */
  /* ------------------------------------------------------------------ */
  {
    id: "CAE2-CP003-WATER-SUPPLY",
    cp: "CAE-CP-003",
    difficulty: "EASY",
    mode: "CAUSE",
    event: t(
      "Water supply to the eastern half of the city will remain suspended for two days.",
      "शहर के पूर्वी हिस्से में दो दिन तक पानी की आपूर्ति बंद रहेगी।",
      "ਸ਼ਹਿਰ ਦੇ ਪੂਰਬੀ ਹਿੱਸੇ ਵਿੱਚ ਦੋ ਦਿਨ ਪਾਣੀ ਦੀ ਪੂਰਤੀ ਬੰਦ ਰਹੇਗੀ।",
    ),
    candidates: [
      {
        text: t(
          "The main pipeline carrying water to the eastern half of the city has burst near the water works.",
          "शहर के पूर्वी हिस्से तक पानी ले जाने वाली मुख्य पाइपलाइन जलघर के पास फट गई है।",
          "ਸ਼ਹਿਰ ਦੇ ਪੂਰਬੀ ਹਿੱਸੇ ਤੱਕ ਪਾਣੀ ਲਿਜਾਣ ਵਾਲੀ ਮੁੱਖ ਪਾਈਪਲਾਈਨ ਜਲਘਰ ਨੇੜੇ ਫਟ ਗਈ ਹੈ।",
        ),
        fits: true,
        why: t(
          "A burst main line cuts off water to the whole area it serves, and repairing it can take a couple of days.",
          "मुख्य पाइपलाइन फटने से उससे जुड़े पूरे इलाके का पानी बंद हो जाता है, और उसकी मरम्मत में एक-दो दिन लग सकते हैं।",
          "ਮੁੱਖ ਪਾਈਪਲਾਈਨ ਫਟਣ ਨਾਲ ਉਸ ਨਾਲ ਜੁੜੇ ਸਾਰੇ ਇਲਾਕੇ ਦਾ ਪਾਣੀ ਬੰਦ ਹੋ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਉਸ ਦੀ ਮੁਰੰਮਤ ਵਿੱਚ ਇੱਕ-ਦੋ ਦਿਨ ਲੱਗ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "The tanks of the treatment plant that serves the eastern half of the city are being cleaned.",
          "शहर के पूर्वी हिस्से को पानी देने वाले जल शोधन संयंत्र की टंकियों की सफ़ाई की जा रही है।",
          "ਸ਼ਹਿਰ ਦੇ ਪੂਰਬੀ ਹਿੱਸੇ ਨੂੰ ਪਾਣੀ ਦੇਣ ਵਾਲੇ ਜਲ ਸੋਧ ਕੇਂਦਰ ਦੀਆਂ ਟੈਂਕੀਆਂ ਦੀ ਸਫ਼ਾਈ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।",
        ),
        fits: true,
        why: t(
          "While its tanks are being cleaned, the plant cannot send clean water to the area it serves, so supply there has to stop for those days.",
          "टंकियों की सफ़ाई के दौरान संयंत्र अपने इलाके को साफ़ पानी नहीं भेज सकता, इसलिए उन दिनों वहाँ आपूर्ति रोकनी पड़ती है।",
          "ਟੈਂਕੀਆਂ ਦੀ ਸਫ਼ਾਈ ਦੌਰਾਨ ਕੇਂਦਰ ਆਪਣੇ ਇਲਾਕੇ ਨੂੰ ਸਾਫ਼ ਪਾਣੀ ਨਹੀਂ ਭੇਜ ਸਕਦਾ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦਿਨਾਂ ਵਿੱਚ ਉੱਥੇ ਪੂਰਤੀ ਰੋਕਣੀ ਪੈਂਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Residents of one street have complained that their taps run slowly in the mornings.",
          "एक गली के निवासियों ने शिकायत की है कि सुबह उनके नलों में पानी धीरे आता है।",
          "ਇੱਕ ਗਲੀ ਦੇ ਵਸਨੀਕਾਂ ਨੇ ਸ਼ਿਕਾਇਤ ਕੀਤੀ ਹੈ ਕਿ ਸਵੇਰੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਟੂਟੀਆਂ ਵਿੱਚ ਪਾਣੀ ਹੌਲੀ ਆਉਂਦਾ ਹੈ।",
        ),
        fits: false,
        why: t(
          "A complaint about slow taps in one street is far too small a matter to stop water to half the city for two days.",
          "एक गली में धीमे पानी की शिकायत इतनी छोटी बात है कि उससे आधे शहर का पानी दो दिन के लिए बंद नहीं किया जाता।",
          "ਇੱਕ ਗਲੀ ਵਿੱਚ ਹੌਲੀ ਪਾਣੀ ਦੀ ਸ਼ਿਕਾਇਤ ਇੰਨੀ ਛੋਟੀ ਗੱਲ ਹੈ ਕਿ ਉਸ ਕਾਰਨ ਅੱਧੇ ਸ਼ਹਿਰ ਦਾ ਪਾਣੀ ਦੋ ਦਿਨਾਂ ਲਈ ਬੰਦ ਨਹੀਂ ਕੀਤਾ ਜਾਂਦਾ।",
        ),
      },
      {
        text: t(
          "The municipal corporation has decided to raise water charges from next year.",
          "नगर निगम ने अगले वर्ष से पानी का शुल्क बढ़ाने का निर्णय लिया है।",
          "ਨਗਰ ਨਿਗਮ ਨੇ ਅਗਲੇ ਸਾਲ ਤੋਂ ਪਾਣੀ ਦੀਆਂ ਦਰਾਂ ਵਧਾਉਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
        ),
        fits: false,
        why: t(
          "Higher charges from next year have nothing to do with stopping the supply now, so they cannot explain the two-day shutdown.",
          "अगले वर्ष से बढ़ने वाले शुल्क का अभी आपूर्ति रोकने से कोई संबंध नहीं है, इसलिए यह दो दिन की बंदी का कारण नहीं हो सकता।",
          "ਅਗਲੇ ਸਾਲ ਤੋਂ ਵਧਣ ਵਾਲੀਆਂ ਦਰਾਂ ਦਾ ਹੁਣ ਪੂਰਤੀ ਰੋਕਣ ਨਾਲ ਕੋਈ ਸਬੰਧ ਨਹੀਂ, ਇਸ ਲਈ ਇਹ ਦੋ ਦਿਨਾਂ ਦੀ ਬੰਦੀ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹੋ ਸਕਦਾ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP003-FLOUR-PRICE",
    cp: "CAE-CP-003",
    difficulty: "EASY",
    mode: "CAUSE",
    event: t(
      "The price of wheat flour in the city has gone up by eight rupees a kilo in one month.",
      "एक महीने में शहर में गेहूँ के आटे का दाम आठ रुपये किलो बढ़ गया है।",
      "ਇੱਕ ਮਹੀਨੇ ਵਿੱਚ ਸ਼ਹਿਰ ਵਿੱਚ ਕਣਕ ਦੇ ਆਟੇ ਦਾ ਭਾਅ ਅੱਠ ਰੁਪਏ ਕਿੱਲੋ ਵਧ ਗਿਆ ਹੈ।",
    ),
    candidates: [
      {
        text: t(
          "Wheat production in the country fell sharply this year because of a heatwave just before harvest.",
          "कटाई से ठीक पहले पड़ी लू के कारण इस वर्ष देश में गेहूँ का उत्पादन बहुत घट गया।",
          "ਵਾਢੀ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਪਈ ਲੂ ਕਾਰਨ ਇਸ ਸਾਲ ਦੇਸ਼ ਵਿੱਚ ਕਣਕ ਦੀ ਪੈਦਾਵਾਰ ਬਹੁਤ ਘਟ ਗਈ।",
        ),
        fits: true,
        why: t(
          "Less wheat means less flour for the same number of buyers, so its price goes up everywhere, including in this city.",
          "गेहूँ कम होने से उतने ही खरीदारों के लिए आटा कम पड़ता है, इसलिए इस शहर समेत हर जगह उसका दाम बढ़ जाता है।",
          "ਕਣਕ ਘੱਟ ਹੋਣ ਨਾਲ ਓਨੇ ਹੀ ਖ਼ਰੀਦਦਾਰਾਂ ਲਈ ਆਟਾ ਘੱਟ ਪੈਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਸ ਸ਼ਹਿਰ ਸਮੇਤ ਹਰ ਥਾਂ ਉਸ ਦਾ ਭਾਅ ਵਧ ਜਾਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "A flour mill in a nearby village was shut for one day for repairs.",
          "पास के एक गाँव की आटा चक्की मरम्मत के लिए एक दिन बंद रही।",
          "ਨੇੜਲੇ ਇੱਕ ਪਿੰਡ ਦੀ ਆਟਾ ਚੱਕੀ ਮੁਰੰਮਤ ਲਈ ਇੱਕ ਦਿਨ ਬੰਦ ਰਹੀ।",
        ),
        fits: false,
        why: t(
          "One small mill closed for a single day cannot raise the price of flour across a whole city for a month.",
          "एक छोटी चक्की के एक दिन बंद रहने से पूरे शहर में महीने भर आटे का दाम नहीं बढ़ सकता।",
          "ਇੱਕ ਛੋਟੀ ਚੱਕੀ ਦੇ ਇੱਕ ਦਿਨ ਬੰਦ ਰਹਿਣ ਨਾਲ ਪੂਰੇ ਸ਼ਹਿਰ ਵਿੱਚ ਮਹੀਨਾ ਭਰ ਆਟੇ ਦਾ ਭਾਅ ਨਹੀਂ ਵਧ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Many families in the city have started buying less flour than before.",
          "शहर के कई परिवारों ने पहले से कम आटा खरीदना शुरू कर दिया है।",
          "ਸ਼ਹਿਰ ਦੇ ਕਈ ਪਰਿਵਾਰਾਂ ਨੇ ਪਹਿਲਾਂ ਨਾਲੋਂ ਘੱਟ ਆਟਾ ਖ਼ਰੀਦਣਾ ਸ਼ੁਰੂ ਕਰ ਦਿੱਤਾ ਹੈ।",
        ),
        fits: false,
        why: t(
          "Buying less is what families do after the price rises, so it is a result, not a cause; lower demand would pull the price down, not up.",
          "कम खरीदना वह है जो परिवार दाम बढ़ने के बाद करते हैं, इसलिए यह परिणाम है, कारण नहीं; मांग घटने से दाम घटता है, बढ़ता नहीं।",
          "ਘੱਟ ਖ਼ਰੀਦਣਾ ਉਹ ਹੈ ਜੋ ਪਰਿਵਾਰ ਭਾਅ ਵਧਣ ਤੋਂ ਬਾਅਦ ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ਇਹ ਨਤੀਜਾ ਹੈ, ਕਾਰਨ ਨਹੀਂ; ਮੰਗ ਘਟਣ ਨਾਲ ਭਾਅ ਘਟਦਾ ਹੈ, ਵਧਦਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "A new sweet shop has opened in the city's main market.",
          "शहर के मुख्य बाज़ार में मिठाई की एक नई दुकान खुली है।",
          "ਸ਼ਹਿਰ ਦੇ ਮੁੱਖ ਬਾਜ਼ਾਰ ਵਿੱਚ ਮਠਿਆਈ ਦੀ ਇੱਕ ਨਵੀਂ ਦੁਕਾਨ ਖੁੱਲ੍ਹੀ ਹੈ।",
        ),
        fits: false,
        why: t(
          "One new shop adds very little demand and cannot push up the price of flour for the whole city.",
          "एक नई दुकान से मांग बहुत थोड़ी बढ़ती है, इससे पूरे शहर में आटे का दाम नहीं बढ़ सकता।",
          "ਇੱਕ ਨਵੀਂ ਦੁਕਾਨ ਨਾਲ ਮੰਗ ਬਹੁਤ ਥੋੜ੍ਹੀ ਵਧਦੀ ਹੈ, ਇਸ ਨਾਲ ਪੂਰੇ ਸ਼ਹਿਰ ਵਿੱਚ ਆਟੇ ਦਾ ਭਾਅ ਨਹੀਂ ਵਧ ਸਕਦਾ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP003-TRAINS-LATE",
    cp: "CAE-CP-003",
    difficulty: "MEDIUM",
    mode: "CAUSE",
    event: t(
      "Most trains on the Delhi-Ambala route ran five to eight hours late on Wednesday.",
      "बुधवार को दिल्ली-अंबाला मार्ग की अधिकांश रेलगाड़ियाँ पाँच से आठ घंटे की देरी से चलीं।",
      "ਬੁੱਧਵਾਰ ਨੂੰ ਦਿੱਲੀ-ਅੰਬਾਲਾ ਮਾਰਗ ਦੀਆਂ ਜ਼ਿਆਦਾਤਰ ਰੇਲ ਗੱਡੀਆਂ ਪੰਜ ਤੋਂ ਅੱਠ ਘੰਟੇ ਦੇਰੀ ਨਾਲ ਚੱਲੀਆਂ।",
    ),
    candidates: [
      {
        text: t(
          "Dense fog cut visibility to a few metres along the route on Tuesday night and Wednesday morning.",
          "मंगलवार रात और बुधवार सुबह इस मार्ग पर घने कोहरे के कारण कुछ मीटर से आगे दिखाई नहीं दे रहा था।",
          "ਮੰਗਲਵਾਰ ਰਾਤ ਅਤੇ ਬੁੱਧਵਾਰ ਸਵੇਰੇ ਇਸ ਮਾਰਗ 'ਤੇ ਸੰਘਣੀ ਧੁੰਦ ਕਾਰਨ ਕੁਝ ਮੀਟਰ ਤੋਂ ਅੱਗੇ ਦਿਖਾਈ ਨਹੀਂ ਦੇ ਰਿਹਾ ਸੀ।",
        ),
        fits: true,
        why: t(
          "In thick fog, drivers must run trains slowly to see the signals, so every train on the route falls behind time.",
          "घने कोहरे में चालकों को संकेत देखने के लिए गाड़ियाँ धीरे चलानी पड़ती हैं, इसलिए मार्ग की हर गाड़ी देर से चलती है।",
          "ਸੰਘਣੀ ਧੁੰਦ ਵਿੱਚ ਚਾਲਕਾਂ ਨੂੰ ਸੰਕੇਤ ਦੇਖਣ ਲਈ ਗੱਡੀਆਂ ਹੌਲੀ ਚਲਾਉਣੀਆਂ ਪੈਂਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਮਾਰਗ ਦੀ ਹਰ ਗੱਡੀ ਦੇਰੀ ਨਾਲ ਚੱਲਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "A goods train went off the tracks on this route near Panipat early on Wednesday and blocked the line for several hours.",
          "बुधवार तड़के इस मार्ग पर पानीपत के पास एक मालगाड़ी पटरी से उतर गई और कई घंटों तक रास्ता बंद रहा।",
          "ਬੁੱਧਵਾਰ ਤੜਕੇ ਇਸ ਮਾਰਗ 'ਤੇ ਪਾਣੀਪਤ ਨੇੜੇ ਇੱਕ ਮਾਲਗੱਡੀ ਪਟੜੀ ਤੋਂ ਉੱਤਰ ਗਈ ਅਤੇ ਕਈ ਘੰਟੇ ਰਸਤਾ ਬੰਦ ਰਿਹਾ।",
        ),
        fits: true,
        why: t(
          "With the line blocked for hours, all trains behind the derailed goods train had to wait, so they ran hours late.",
          "रास्ता घंटों बंद रहने से पटरी से उतरी मालगाड़ी के पीछे की सभी गाड़ियों को रुकना पड़ा, इसलिए वे घंटों देर से चलीं।",
          "ਰਸਤਾ ਘੰਟਿਆਂ ਬੰਦ ਰਹਿਣ ਨਾਲ ਪਟੜੀ ਤੋਂ ਉੱਤਰੀ ਮਾਲਗੱਡੀ ਦੇ ਪਿੱਛੇ ਦੀਆਂ ਸਾਰੀਆਂ ਗੱਡੀਆਂ ਨੂੰ ਰੁਕਣਾ ਪਿਆ, ਇਸ ਲਈ ਉਹ ਘੰਟਿਆਂ ਦੇਰੀ ਨਾਲ ਚੱਲੀਆਂ।",
        ),
      },
      {
        text: t(
          "Thieves cut the signal cables along a long stretch of the route on Tuesday night.",
          "मंगलवार रात चोरों ने इस मार्ग के एक लंबे हिस्से में रेल संकेतों की तारें काट दीं।",
          "ਮੰਗਲਵਾਰ ਰਾਤ ਚੋਰਾਂ ਨੇ ਇਸ ਮਾਰਗ ਦੇ ਇੱਕ ਲੰਬੇ ਹਿੱਸੇ ਵਿੱਚ ਰੇਲ ਸੰਕੇਤਾਂ ਦੀਆਂ ਤਾਰਾਂ ਕੱਟ ਦਿੱਤੀਆਂ।",
        ),
        fits: true,
        why: t(
          "Without working signals, trains can move only slowly and with written permission at each stage, which causes long delays.",
          "संकेत काम न करने पर गाड़ियाँ हर चरण पर लिखित अनुमति लेकर धीरे-धीरे ही चल पाती हैं, जिससे लंबी देरी होती है।",
          "ਸੰਕੇਤ ਕੰਮ ਨਾ ਕਰਨ 'ਤੇ ਗੱਡੀਆਂ ਹਰ ਪੜਾਅ 'ਤੇ ਲਿਖਤੀ ਇਜਾਜ਼ਤ ਲੈ ਕੇ ਹੌਲੀ-ਹੌਲੀ ਹੀ ਚੱਲ ਸਕਦੀਆਂ ਹਨ, ਜਿਸ ਨਾਲ ਲੰਬੀ ਦੇਰੀ ਹੁੰਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "The railways have announced a new fast train on this route from next month.",
          "रेल विभाग ने अगले महीने से इस मार्ग पर एक नई तेज़ रेलगाड़ी चलाने की घोषणा की है।",
          "ਰੇਲ ਵਿਭਾਗ ਨੇ ਅਗਲੇ ਮਹੀਨੇ ਤੋਂ ਇਸ ਮਾਰਗ 'ਤੇ ਇੱਕ ਨਵੀਂ ਤੇਜ਼ ਰੇਲ ਗੱਡੀ ਚਲਾਉਣ ਦਾ ਐਲਾਨ ਕੀਤਾ ਹੈ।",
        ),
        fits: false,
        why: t(
          "A train that will start running next month cannot delay the trains that ran this Wednesday.",
          "जो गाड़ी अगले महीने से चलेगी, वह इस बुधवार चली गाड़ियों को देर नहीं करा सकती।",
          "ਜਿਹੜੀ ਗੱਡੀ ਅਗਲੇ ਮਹੀਨੇ ਤੋਂ ਚੱਲੇਗੀ, ਉਹ ਇਸ ਬੁੱਧਵਾਰ ਚੱਲੀਆਂ ਗੱਡੀਆਂ ਨੂੰ ਦੇਰੀ ਨਾਲ ਨਹੀਂ ਚਲਾ ਸਕਦੀ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP003-DIARRHOEA-RAMPUR",
    cp: "CAE-CP-003",
    difficulty: "MEDIUM",
    mode: "CAUSE",
    event: t(
      "The number of diarrhoea patients at the primary health centre of Rampur village has tripled in a week.",
      "रामपुर गाँव के प्राथमिक स्वास्थ्य केंद्र में दस्त के मरीज़ एक सप्ताह में तीन गुना हो गए हैं।",
      "ਰਾਮਪੁਰ ਪਿੰਡ ਦੇ ਮੁੱਢਲੇ ਸਿਹਤ ਕੇਂਦਰ ਵਿੱਚ ਦਸਤ ਦੇ ਮਰੀਜ਼ ਇੱਕ ਹਫ਼ਤੇ ਵਿੱਚ ਤਿੰਨ ਗੁਣਾ ਹੋ ਗਏ ਹਨ।",
    ),
    candidates: [
      {
        text: t(
          "A drinking water pipe in the village has been leaking next to an open drain.",
          "गाँव में पीने के पानी की एक पाइपलाइन खुली नाली के पास से रिस रही है।",
          "ਪਿੰਡ ਵਿੱਚ ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦੀ ਇੱਕ ਪਾਈਪਲਾਈਨ ਖੁੱਲ੍ਹੀ ਨਾਲੀ ਕੋਲੋਂ ਰਿਸ ਰਹੀ ਹੈ।",
        ),
        fits: true,
        why: t(
          "Dirty drain water can seep into a leaking pipe, and people who drink it fall ill with diarrhoea; many cases at once point to such a shared source.",
          "रिसती पाइपलाइन में नाली का गंदा पानी मिल सकता है, और उसे पीने वाले दस्त से बीमार पड़ते हैं; एक साथ इतने मामले ऐसे ही साझा स्रोत की ओर इशारा करते हैं।",
          "ਰਿਸਦੀ ਪਾਈਪਲਾਈਨ ਵਿੱਚ ਨਾਲੀ ਦਾ ਗੰਦਾ ਪਾਣੀ ਰਲ ਸਕਦਾ ਹੈ, ਅਤੇ ਉਹ ਪੀਣ ਵਾਲੇ ਦਸਤ ਨਾਲ ਬਿਮਾਰ ਹੁੰਦੇ ਹਨ; ਇੱਕੋ ਵੇਲੇ ਇੰਨੇ ਮਾਮਲੇ ਅਜਿਹੇ ਹੀ ਸਾਂਝੇ ਸਰੋਤ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Floodwater entered the village last week and got into many wells and hand pumps.",
          "पिछले सप्ताह बाढ़ का पानी गाँव में घुस गया और कई कुओं और नलकों में मिल गया।",
          "ਪਿਛਲੇ ਹਫ਼ਤੇ ਹੜ੍ਹ ਦਾ ਪਾਣੀ ਪਿੰਡ ਵਿੱਚ ਵੜ ਗਿਆ ਅਤੇ ਕਈ ਖੂਹਾਂ ਅਤੇ ਨਲਕਿਆਂ ਵਿੱਚ ਰਲ ਗਿਆ।",
        ),
        fits: true,
        why: t(
          "Floodwater carries dirt and germs; once it mixes with drinking water, diarrhoea spreads in the following days, which fits the sudden rise this week.",
          "बाढ़ का पानी गंदगी और कीटाणु लाता है; पीने के पानी में मिलने पर अगले दिनों में दस्त फैलते हैं, जो इस सप्ताह की अचानक बढ़ोतरी से मेल खाता है।",
          "ਹੜ੍ਹ ਦਾ ਪਾਣੀ ਗੰਦਗੀ ਅਤੇ ਕੀਟਾਣੂ ਲਿਆਉਂਦਾ ਹੈ; ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਵਿੱਚ ਰਲਣ 'ਤੇ ਅਗਲੇ ਦਿਨਾਂ ਵਿੱਚ ਦਸਤ ਫੈਲਦੇ ਹਨ, ਜੋ ਇਸ ਹਫ਼ਤੇ ਦੇ ਅਚਾਨਕ ਵਾਧੇ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The village panchayat began a cleanliness drive this week.",
          "ग्राम पंचायत ने इस सप्ताह स्वच्छता अभियान शुरू किया है।",
          "ਪਿੰਡ ਦੀ ਪੰਚਾਇਤ ਨੇ ਇਸ ਹਫ਼ਤੇ ਸਫ਼ਾਈ ਮੁਹਿੰਮ ਸ਼ੁਰੂ ਕੀਤੀ ਹੈ।",
        ),
        fits: false,
        why: t(
          "A cleanliness drive reduces disease instead of spreading it; at most it is a response to the illness, not its cause.",
          "स्वच्छता अभियान बीमारी घटाता है, फैलाता नहीं; अधिक से अधिक यह बीमारी के जवाब में उठाया गया कदम है, उसका कारण नहीं।",
          "ਸਫ਼ਾਈ ਮੁਹਿੰਮ ਬਿਮਾਰੀ ਘਟਾਉਂਦੀ ਹੈ, ਫੈਲਾਉਂਦੀ ਨਹੀਂ; ਵੱਧ ਤੋਂ ਵੱਧ ਇਹ ਬਿਮਾਰੀ ਦੇ ਜਵਾਬ ਵਿੱਚ ਚੁੱਕਿਆ ਕਦਮ ਹੈ, ਉਸ ਦਾ ਕਾਰਨ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The state has launched a polio vaccination drive for young children.",
          "राज्य ने छोटे बच्चों के लिए पोलियो टीकाकरण अभियान शुरू किया है।",
          "ਸੂਬੇ ਨੇ ਛੋਟੇ ਬੱਚਿਆਂ ਲਈ ਪੋਲੀਓ ਟੀਕਾਕਰਨ ਮੁਹਿੰਮ ਸ਼ੁਰੂ ਕੀਤੀ ਹੈ।",
        ),
        fits: false,
        why: t(
          "A state-wide drive against a different disease cannot explain a sudden rise in diarrhoea among people of all ages in one village.",
          "किसी दूसरी बीमारी के विरुद्ध पूरे राज्य में चला अभियान एक गाँव में हर उम्र के लोगों में दस्त के अचानक बढ़ने को नहीं समझा सकता।",
          "ਕਿਸੇ ਹੋਰ ਬਿਮਾਰੀ ਵਿਰੁੱਧ ਪੂਰੇ ਸੂਬੇ ਵਿੱਚ ਚੱਲੀ ਮੁਹਿੰਮ ਇੱਕ ਪਿੰਡ ਵਿੱਚ ਹਰ ਉਮਰ ਦੇ ਲੋਕਾਂ ਵਿੱਚ ਦਸਤ ਦੇ ਅਚਾਨਕ ਵਾਧੇ ਨੂੰ ਨਹੀਂ ਸਮਝਾ ਸਕਦੀ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP003-CAR-SALES",
    cp: "CAE-CP-003",
    difficulty: "MEDIUM",
    mode: "CAUSE",
    event: t(
      "Sales of new cars across the country fell by twenty per cent in September compared with August.",
      "सितंबर में देशभर में नई कारों की बिक्री अगस्त की तुलना में बीस प्रतिशत घट गई।",
      "ਸਤੰਬਰ ਵਿੱਚ ਦੇਸ਼ ਭਰ ਵਿੱਚ ਨਵੀਆਂ ਕਾਰਾਂ ਦੀ ਵਿਕਰੀ ਅਗਸਤ ਦੇ ਮੁਕਾਬਲੇ ਵੀਹ ਪ੍ਰਤੀਸ਼ਤ ਘਟ ਗਈ।",
    ),
    candidates: [
      {
        text: t(
          "Banks sharply raised the interest rates on car loans at the end of August.",
          "अगस्त के अंत में बैंकों ने कार ऋण की ब्याज दरें तेज़ी से बढ़ा दीं।",
          "ਅਗਸਤ ਦੇ ਅੰਤ ਵਿੱਚ ਬੈਂਕਾਂ ਨੇ ਕਾਰ ਕਰਜ਼ਿਆਂ ਦੀਆਂ ਵਿਆਜ ਦਰਾਂ ਤੇਜ਼ੀ ਨਾਲ ਵਧਾ ਦਿੱਤੀਆਂ।",
        ),
        fits: true,
        why: t(
          "Most cars are bought on loans; costlier loans just before September would make many buyers across the country put off their purchase.",
          "अधिकतर कारें ऋण पर खरीदी जाती हैं; सितंबर से ठीक पहले ऋण महँगा होने से देशभर में कई खरीदार अपनी खरीद टाल देंगे।",
          "ਜ਼ਿਆਦਾਤਰ ਕਾਰਾਂ ਕਰਜ਼ੇ 'ਤੇ ਖ਼ਰੀਦੀਆਂ ਜਾਂਦੀਆਂ ਹਨ; ਸਤੰਬਰ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਕਰਜ਼ਾ ਮਹਿੰਗਾ ਹੋਣ ਨਾਲ ਦੇਸ਼ ਭਰ ਵਿੱਚ ਕਈ ਖ਼ਰੀਦਦਾਰ ਆਪਣੀ ਖ਼ਰੀਦ ਟਾਲ ਦੇਣਗੇ।",
        ),
      },
      {
        text: t(
          "One car maker brought a new small car to the market in September.",
          "सितंबर में एक कार निर्माता ने एक नई छोटी कार बाज़ार में उतारी।",
          "ਸਤੰਬਰ ਵਿੱਚ ਇੱਕ ਕਾਰ ਨਿਰਮਾਤਾ ਨੇ ਇੱਕ ਨਵੀਂ ਛੋਟੀ ਕਾਰ ਬਾਜ਼ਾਰ ਵਿੱਚ ਉਤਾਰੀ।",
        ),
        fits: false,
        why: t(
          "A new model usually adds to sales, and a single launch cannot cause a fall across the whole country.",
          "नई कार आमतौर पर बिक्री बढ़ाती है, और एक कार के आने से पूरे देश में बिक्री नहीं गिर सकती।",
          "ਨਵੀਂ ਕਾਰ ਆਮ ਤੌਰ 'ਤੇ ਵਿਕਰੀ ਵਧਾਉਂਦੀ ਹੈ, ਅਤੇ ਇੱਕ ਕਾਰ ਦੇ ਆਉਣ ਨਾਲ ਪੂਰੇ ਦੇਸ਼ ਵਿੱਚ ਵਿਕਰੀ ਨਹੀਂ ਡਿੱਗ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "Traffic police in one city have started fining drivers who park on footpaths.",
          "एक शहर की यातायात पुलिस ने पैदल पथ पर गाड़ी खड़ी करने वालों पर जुर्माना लगाना शुरू किया है।",
          "ਇੱਕ ਸ਼ਹਿਰ ਦੀ ਆਵਾਜਾਈ ਪੁਲਿਸ ਨੇ ਪੈਦਲ ਰਸਤੇ 'ਤੇ ਗੱਡੀ ਖੜ੍ਹੀ ਕਰਨ ਵਾਲਿਆਂ ਨੂੰ ਜੁਰਮਾਨਾ ਕਰਨਾ ਸ਼ੁਰੂ ਕੀਤਾ ਹੈ।",
        ),
        fits: false,
        why: t(
          "A parking rule in one city is too small and too distant to cut car sales across the whole country by a fifth.",
          "एक शहर का गाड़ी खड़ी करने का नियम इतना छोटा और दूर का है कि इससे पूरे देश में कारों की बिक्री पाँचवाँ हिस्सा नहीं घट सकती।",
          "ਇੱਕ ਸ਼ਹਿਰ ਦਾ ਗੱਡੀ ਖੜ੍ਹੀ ਕਰਨ ਦਾ ਨਿਯਮ ਇੰਨਾ ਛੋਟਾ ਅਤੇ ਦੂਰ ਦਾ ਹੈ ਕਿ ਇਸ ਨਾਲ ਪੂਰੇ ਦੇਸ਼ ਵਿੱਚ ਕਾਰਾਂ ਦੀ ਵਿਕਰੀ ਪੰਜਵਾਂ ਹਿੱਸਾ ਨਹੀਂ ਘਟ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "Petrol became one rupee a litre cheaper at the start of September.",
          "सितंबर की शुरुआत में पेट्रोल एक रुपया प्रति लीटर सस्ता हुआ।",
          "ਸਤੰਬਰ ਦੀ ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਪੈਟਰੋਲ ਇੱਕ ਰੁਪਇਆ ਪ੍ਰਤੀ ਲੀਟਰ ਸਸਤਾ ਹੋਇਆ।",
        ),
        fits: false,
        why: t(
          "Cheaper fuel makes running a car slightly less costly, so it would encourage buying, not reduce it.",
          "सस्ता ईंधन कार चलाने का खर्च थोड़ा घटाता है, इसलिए यह खरीद को बढ़ावा देगा, घटाएगा नहीं।",
          "ਸਸਤਾ ਤੇਲ ਕਾਰ ਚਲਾਉਣ ਦਾ ਖ਼ਰਚਾ ਥੋੜ੍ਹਾ ਘਟਾਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਖ਼ਰੀਦ ਨੂੰ ਹੁਲਾਰਾ ਦੇਵੇਗਾ, ਘਟਾਏਗਾ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP003-GROUNDWATER-MOGA",
    cp: "CAE-CP-003",
    difficulty: "HARD",
    mode: "CAUSE",
    event: t(
      "The groundwater level in most parts of Moga district has fallen by more than a metre in one year.",
      "मोगा ज़िले के अधिकांश भागों में भूजल स्तर एक वर्ष में एक मीटर से अधिक गिर गया है।",
      "ਮੋਗਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਜ਼ਿਆਦਾਤਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦਾ ਪੱਧਰ ਇੱਕ ਸਾਲ ਵਿੱਚ ਇੱਕ ਮੀਟਰ ਤੋਂ ਵੱਧ ਡਿੱਗ ਗਿਆ ਹੈ।",
    ),
    candidates: [
      {
        text: t(
          "Rainfall in the district this year was far below normal.",
          "इस वर्ष ज़िले में बारिश सामान्य से बहुत कम हुई।",
          "ਇਸ ਸਾਲ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਮੀਂਹ ਆਮ ਨਾਲੋਂ ਬਹੁਤ ਘੱਟ ਪਿਆ।",
        ),
        fits: true,
        why: t(
          "Rain is what refills groundwater; with much less rain, little water went back into the ground while its use went on.",
          "भूजल की भरपाई बारिश से ही होती है; बहुत कम बारिश होने से ज़मीन में थोड़ा ही पानी लौटा, जबकि उसका उपयोग चलता रहा।",
          "ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਮੀਂਹ ਨਾਲ ਹੀ ਮੁੜ ਭਰਦਾ ਹੈ; ਬਹੁਤ ਘੱਟ ਮੀਂਹ ਕਾਰਨ ਜ਼ਮੀਨ ਵਿੱਚ ਥੋੜ੍ਹਾ ਹੀ ਪਾਣੀ ਮੁੜਿਆ, ਜਦਕਿ ਉਸ ਦੀ ਵਰਤੋਂ ਚੱਲਦੀ ਰਹੀ।",
        ),
      },
      {
        text: t(
          "Farmers in the district sowed paddy, which needs a great deal of water, on a much larger area than last year.",
          "ज़िले के किसानों ने बहुत अधिक पानी मांगने वाला धान पिछले वर्ष से कहीं बड़े क्षेत्र में बोया।",
          "ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸਾਨਾਂ ਨੇ ਬਹੁਤ ਜ਼ਿਆਦਾ ਪਾਣੀ ਮੰਗਣ ਵਾਲਾ ਝੋਨਾ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ ਕਿਤੇ ਵੱਡੇ ਰਕਬੇ ਵਿੱਚ ਲਾਇਆ।",
        ),
        fits: true,
        why: t(
          "Paddy fields are kept flooded, mostly with water drawn from the ground; a much larger paddy area means far more groundwater is used up.",
          "धान के खेतों में पानी भरा रखा जाता है, जो अधिकतर ज़मीन से निकाला जाता है; धान का क्षेत्र बहुत बढ़ने का अर्थ है कहीं अधिक भूजल की खपत।",
          "ਝੋਨੇ ਦੇ ਖੇਤਾਂ ਵਿੱਚ ਪਾਣੀ ਭਰਿਆ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ, ਜੋ ਜ਼ਿਆਦਾਤਰ ਧਰਤੀ ਹੇਠੋਂ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ; ਝੋਨੇ ਦਾ ਰਕਬਾ ਬਹੁਤ ਵਧਣ ਦਾ ਅਰਥ ਹੈ ਕਿਤੇ ਵੱਧ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦੀ ਖਪਤ।",
        ),
      },
      {
        text: t(
          "The canal that waters the district's fields stayed shut for repairs for most of the year, so farmers watered their crops only from underground.",
          "ज़िले के खेतों को पानी देने वाली नहर वर्ष के अधिकतर समय मरम्मत के लिए बंद रही, इसलिए किसानों ने फसलों को केवल ज़मीन के नीचे के पानी से सींचा।",
          "ਜ਼ਿਲ੍ਹੇ ਦੇ ਖੇਤਾਂ ਨੂੰ ਪਾਣੀ ਦੇਣ ਵਾਲੀ ਨਹਿਰ ਸਾਲ ਦਾ ਜ਼ਿਆਦਾਤਰ ਸਮਾਂ ਮੁਰੰਮਤ ਲਈ ਬੰਦ ਰਹੀ, ਇਸ ਲਈ ਕਿਸਾਨਾਂ ਨੇ ਫ਼ਸਲਾਂ ਨੂੰ ਸਿਰਫ਼ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਨਾਲ ਸਿੰਜਿਆ।",
        ),
        fits: true,
        why: t(
          "With no canal water, every field had to be watered from below the ground, so much more groundwater was drawn than usual.",
          "नहर का पानी न मिलने से हर खेत को ज़मीन के नीचे के पानी से सींचना पड़ा, इसलिए सामान्य से कहीं अधिक भूजल निकाला गया।",
          "ਨਹਿਰੀ ਪਾਣੀ ਨਾ ਮਿਲਣ ਕਾਰਨ ਹਰ ਖੇਤ ਨੂੰ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਨਾਲ ਸਿੰਜਣਾ ਪਿਆ, ਇਸ ਲਈ ਆਮ ਨਾਲੋਂ ਕਿਤੇ ਵੱਧ ਪਾਣੀ ਕੱਢਿਆ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "The district administration has banned the digging of new wells for drawing groundwater.",
          "ज़िला प्रशासन ने भूजल निकालने के लिए नए कुएँ खोदने पर रोक लगा दी है।",
          "ਜ਼ਿਲ੍ਹਾ ਪ੍ਰਸ਼ਾਸਨ ਨੇ ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਕੱਢਣ ਲਈ ਨਵੇਂ ਖੂਹ ਪੁੱਟਣ 'ਤੇ ਪਾਬੰਦੀ ਲਗਾ ਦਿੱਤੀ ਹੈ।",
        ),
        fits: false,
        why: t(
          "A ban on new wells cuts down the use of groundwater; it is more likely a response to the falling level than a cause of it.",
          "नए कुओं पर रोक भूजल का उपयोग घटाती है; यह गिरते स्तर का कारण नहीं, बल्कि उसके जवाब में उठाया गया कदम अधिक लगता है।",
          "ਨਵੇਂ ਖੂਹਾਂ 'ਤੇ ਪਾਬੰਦੀ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦੀ ਵਰਤੋਂ ਘਟਾਉਂਦੀ ਹੈ; ਇਹ ਡਿੱਗਦੇ ਪੱਧਰ ਦਾ ਕਾਰਨ ਨਹੀਂ, ਸਗੋਂ ਉਸ ਦੇ ਜਵਾਬ ਵਿੱਚ ਚੁੱਕਿਆ ਕਦਮ ਜ਼ਿਆਦਾ ਲੱਗਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP003-BANK-CASH-DHURI",
    cp: "CAE-CP-003",
    difficulty: "HARD",
    mode: "CAUSE",
    event: t(
      "The bank branch in Dhuri's grain market ran out of cash by noon on Monday, and many customers went back without money.",
      "सोमवार दोपहर तक धूरी की अनाज मंडी वाली बैंक शाखा में नकदी खत्म हो गई और कई ग्राहक बिना पैसे लिए लौट गए।",
      "ਸੋਮਵਾਰ ਦੁਪਹਿਰ ਤੱਕ ਧੂਰੀ ਦੀ ਅਨਾਜ ਮੰਡੀ ਵਾਲੀ ਬੈਂਕ ਸ਼ਾਖਾ ਵਿੱਚ ਨਕਦੀ ਮੁੱਕ ਗਈ ਅਤੇ ਕਈ ਗਾਹਕ ਬਿਨਾਂ ਪੈਸੇ ਲਏ ਵਾਪਸ ਮੁੜ ਗਏ।",
    ),
    candidates: [
      {
        text: t(
          "A protest blocked the highway on Monday morning, so the van bringing fresh cash could not reach the town.",
          "सोमवार सुबह धरने के कारण राजमार्ग बंद रहा, इसलिए नई नकदी लाने वाली गाड़ी शहर नहीं पहुँच सकी।",
          "ਸੋਮਵਾਰ ਸਵੇਰੇ ਧਰਨੇ ਕਾਰਨ ਰਾਜਮਾਰਗ ਬੰਦ ਰਿਹਾ, ਇਸ ਲਈ ਨਵੀਂ ਨਕਦੀ ਲਿਆਉਣ ਵਾਲੀ ਗੱਡੀ ਸ਼ਹਿਰ ਨਹੀਂ ਪਹੁੰਚ ਸਕੀ।",
        ),
        fits: true,
        why: t(
          "Without the fresh cash it was expecting, the branch had only its old stock, which would run out early in the day.",
          "जिस नई नकदी की उम्मीद थी, वह न आने से शाखा के पास केवल पुराना भंडार बचा, जो दिन में जल्दी खत्म हो जाता।",
          "ਜਿਸ ਨਵੀਂ ਨਕਦੀ ਦੀ ਉਮੀਦ ਸੀ, ਉਹ ਨਾ ਆਉਣ ਕਾਰਨ ਸ਼ਾਖਾ ਕੋਲ ਸਿਰਫ਼ ਪੁਰਾਣਾ ਭੰਡਾਰ ਬਚਿਆ, ਜੋ ਦਿਨ ਵਿੱਚ ਛੇਤੀ ਮੁੱਕ ਜਾਂਦਾ।",
        ),
      },
      {
        text: t(
          "On Friday, payments for wheat sold by hundreds of farmers were credited to their accounts at this branch.",
          "शुक्रवार को सैकड़ों किसानों के बेचे गए गेहूँ का भुगतान इसी शाखा में उनके खातों में जमा हुआ।",
          "ਸ਼ੁੱਕਰਵਾਰ ਨੂੰ ਸੈਂਕੜੇ ਕਿਸਾਨਾਂ ਦੀ ਵੇਚੀ ਕਣਕ ਦੀ ਅਦਾਇਗੀ ਇਸੇ ਸ਼ਾਖਾ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੇ ਖਾਤਿਆਂ ਵਿੱਚ ਜਮ੍ਹਾਂ ਹੋਈ।",
        ),
        fits: true,
        why: t(
          "Hundreds of farmers coming after the weekend to withdraw large sums would quickly empty the branch's cash on Monday.",
          "सप्ताहांत के बाद सैकड़ों किसानों के बड़ी रकम निकालने आने से सोमवार को शाखा की नकदी जल्दी खत्म हो जाती।",
          "ਹਫ਼ਤੇ ਦੀ ਛੁੱਟੀ ਤੋਂ ਬਾਅਦ ਸੈਂਕੜੇ ਕਿਸਾਨਾਂ ਦੇ ਵੱਡੀਆਂ ਰਕਮਾਂ ਕਢਵਾਉਣ ਆਉਣ ਨਾਲ ਸੋਮਵਾਰ ਨੂੰ ਸ਼ਾਖਾ ਦੀ ਨਕਦੀ ਛੇਤੀ ਮੁੱਕ ਜਾਂਦੀ।",
        ),
      },
      {
        text: t(
          "The bank has decided to open a second branch in the grain market next year.",
          "बैंक ने अगले वर्ष अनाज मंडी में दूसरी शाखा खोलने का निर्णय लिया है।",
          "ਬੈਂਕ ਨੇ ਅਗਲੇ ਸਾਲ ਅਨਾਜ ਮੰਡੀ ਵਿੱਚ ਦੂਜੀ ਸ਼ਾਖਾ ਖੋਲ੍ਹਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
        ),
        fits: false,
        why: t(
          "A branch that will open next year cannot explain the cash running out this Monday.",
          "अगले वर्ष खुलने वाली शाखा इस सोमवार नकदी खत्म होने को नहीं समझा सकती।",
          "ਅਗਲੇ ਸਾਲ ਖੁੱਲ੍ਹਣ ਵਾਲੀ ਸ਼ਾਖਾ ਇਸ ਸੋਮਵਾਰ ਨਕਦੀ ਮੁੱਕਣ ਨੂੰ ਨਹੀਂ ਸਮਝਾ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "On Monday, one customer complained that the branch's note-counting machine was slow.",
          "सोमवार को एक ग्राहक ने शिकायत की कि शाखा की नोट गिनने वाली मशीन धीमी है।",
          "ਸੋਮਵਾਰ ਨੂੰ ਇੱਕ ਗਾਹਕ ਨੇ ਸ਼ਿਕਾਇਤ ਕੀਤੀ ਕਿ ਸ਼ਾਖਾ ਦੀ ਨੋਟ ਗਿਣਨ ਵਾਲੀ ਮਸ਼ੀਨ ਹੌਲੀ ਹੈ।",
        ),
        fits: false,
        why: t(
          "A slow counting machine may make people wait longer, but it does not use up the branch's cash.",
          "धीमी मशीन से लोगों को अधिक इंतज़ार करना पड़ सकता है, पर इससे शाखा की नकदी खत्म नहीं होती।",
          "ਹੌਲੀ ਮਸ਼ੀਨ ਨਾਲ ਲੋਕਾਂ ਨੂੰ ਵੱਧ ਉਡੀਕ ਕਰਨੀ ਪੈ ਸਕਦੀ ਹੈ, ਪਰ ਇਸ ਨਾਲ ਸ਼ਾਖਾ ਦੀ ਨਕਦੀ ਨਹੀਂ ਮੁੱਕਦੀ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* CAE-CP-004: possible effect                                        */
  /* ------------------------------------------------------------------ */
  {
    id: "CAE2-CP004-PLASTIC-BAGS",
    cp: "CAE-CP-004",
    difficulty: "EASY",
    mode: "EFFECT",
    event: t(
      "The municipal corporation has banned the sale and use of plastic carry bags in the city from next month.",
      "नगर निगम ने अगले महीने से शहर में प्लास्टिक की थैलियों की बिक्री और उपयोग पर रोक लगा दी है।",
      "ਨਗਰ ਨਿਗਮ ਨੇ ਅਗਲੇ ਮਹੀਨੇ ਤੋਂ ਸ਼ਹਿਰ ਵਿੱਚ ਪਲਾਸਟਿਕ ਦੇ ਲਿਫ਼ਾਫ਼ਿਆਂ ਦੀ ਵਿਕਰੀ ਅਤੇ ਵਰਤੋਂ 'ਤੇ ਪਾਬੰਦੀ ਲਗਾ ਦਿੱਤੀ ਹੈ।",
    ),
    candidates: [
      {
        text: t(
          "Shopkeepers in the city will start packing goods in cloth or paper bags.",
          "शहर के दुकानदार सामान कपड़े या कागज़ के थैलों में देना शुरू करेंगे।",
          "ਸ਼ਹਿਰ ਦੇ ਦੁਕਾਨਦਾਰ ਸਾਮਾਨ ਕੱਪੜੇ ਜਾਂ ਕਾਗ਼ਜ਼ ਦੇ ਥੈਲਿਆਂ ਵਿੱਚ ਦੇਣਾ ਸ਼ੁਰੂ ਕਰਨਗੇ।",
        ),
        fits: true,
        why: t(
          "Once plastic bags cannot be used, shops must pack goods in something else, such as cloth or paper bags.",
          "प्लास्टिक की थैलियाँ बंद होने पर दुकानों को सामान किसी और चीज़ में देना होगा, जैसे कपड़े या कागज़ के थैले।",
          "ਪਲਾਸਟਿਕ ਦੇ ਲਿਫ਼ਾਫ਼ੇ ਬੰਦ ਹੋਣ 'ਤੇ ਦੁਕਾਨਾਂ ਨੂੰ ਸਾਮਾਨ ਕਿਸੇ ਹੋਰ ਚੀਜ਼ ਵਿੱਚ ਦੇਣਾ ਪਵੇਗਾ, ਜਿਵੇਂ ਕੱਪੜੇ ਜਾਂ ਕਾਗ਼ਜ਼ ਦੇ ਥੈਲੇ।",
        ),
      },
      {
        text: t(
          "The demand for cloth bags in the city is likely to rise.",
          "शहर में कपड़े के थैलों की मांग बढ़ने की संभावना है।",
          "ਸ਼ਹਿਰ ਵਿੱਚ ਕੱਪੜੇ ਦੇ ਥੈਲਿਆਂ ਦੀ ਮੰਗ ਵਧਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
        fits: true,
        why: t(
          "Shoppers who can no longer get plastic bags will buy or carry cloth bags, so more of them will be needed.",
          "जिन खरीदारों को अब प्लास्टिक की थैली नहीं मिलेगी, वे कपड़े के थैले खरीदेंगे या साथ लाएँगे, इसलिए इनकी ज़रूरत बढ़ेगी।",
          "ਜਿਨ੍ਹਾਂ ਖ਼ਰੀਦਦਾਰਾਂ ਨੂੰ ਹੁਣ ਪਲਾਸਟਿਕ ਦਾ ਲਿਫ਼ਾਫ਼ਾ ਨਹੀਂ ਮਿਲੇਗਾ, ਉਹ ਕੱਪੜੇ ਦੇ ਥੈਲੇ ਖ਼ਰੀਦਣਗੇ ਜਾਂ ਨਾਲ ਲਿਆਉਣਗੇ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਦੀ ਲੋੜ ਵਧੇਗੀ।",
        ),
      },
      {
        text: t(
          "Plastic waste will disappear completely from the city within a month.",
          "एक महीने के भीतर शहर से प्लास्टिक का कचरा पूरी तरह खत्म हो जाएगा।",
          "ਇੱਕ ਮਹੀਨੇ ਦੇ ਅੰਦਰ ਸ਼ਹਿਰ ਵਿੱਚੋਂ ਪਲਾਸਟਿਕ ਦਾ ਕੂੜਾ ਪੂਰੀ ਤਰ੍ਹਾਂ ਖ਼ਤਮ ਹੋ ਜਾਵੇਗਾ।",
        ),
        fits: false,
        why: t(
          "Carry bags are only one kind of plastic waste, and old waste stays where it is; 'disappear completely' is far too sweeping.",
          "थैलियाँ प्लास्टिक कचरे का केवल एक प्रकार हैं, और पुराना कचरा वहीं पड़ा रहेगा; 'पूरी तरह खत्म' कहना बहुत बढ़ा-चढ़ाकर कहना है।",
          "ਲਿਫ਼ਾਫ਼ੇ ਪਲਾਸਟਿਕ ਕੂੜੇ ਦੀ ਸਿਰਫ਼ ਇੱਕ ਕਿਸਮ ਹਨ, ਅਤੇ ਪੁਰਾਣਾ ਕੂੜਾ ਉੱਥੇ ਹੀ ਪਿਆ ਰਹੇਗਾ; 'ਪੂਰੀ ਤਰ੍ਹਾਂ ਖ਼ਤਮ' ਕਹਿਣਾ ਬਹੁਤ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿਣਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The city's vegetable sellers will stop selling vegetables.",
          "शहर के सब्ज़ी विक्रेता सब्ज़ियाँ बेचना बंद कर देंगे।",
          "ਸ਼ਹਿਰ ਦੇ ਸਬਜ਼ੀ ਵਿਕਰੇਤਾ ਸਬਜ਼ੀਆਂ ਵੇਚਣੀਆਂ ਬੰਦ ਕਰ ਦੇਣਗੇ।",
        ),
        fits: false,
        why: t(
          "Sellers can put vegetables in cloth or paper bags or in the buyer's own bag; a ban on one kind of bag does not end their trade.",
          "विक्रेता सब्ज़ियाँ कपड़े या कागज़ के थैले में या खरीदार के अपने थैले में दे सकते हैं; एक तरह की थैली पर रोक से उनका धंधा बंद नहीं होता।",
          "ਵਿਕਰੇਤਾ ਸਬਜ਼ੀਆਂ ਕੱਪੜੇ ਜਾਂ ਕਾਗ਼ਜ਼ ਦੇ ਥੈਲੇ ਵਿੱਚ ਜਾਂ ਖ਼ਰੀਦਦਾਰ ਦੇ ਆਪਣੇ ਥੈਲੇ ਵਿੱਚ ਦੇ ਸਕਦੇ ਹਨ; ਇੱਕ ਕਿਸਮ ਦੇ ਲਿਫ਼ਾਫ਼ੇ 'ਤੇ ਪਾਬੰਦੀ ਨਾਲ ਉਨ੍ਹਾਂ ਦਾ ਕੰਮ ਬੰਦ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP004-FREE-BUS-WOMEN",
    cp: "CAE-CP-004",
    difficulty: "EASY",
    mode: "EFFECT",
    event: t(
      "The state government has announced free travel for women in all state-run buses.",
      "राज्य सरकार ने सभी सरकारी बसों में महिलाओं के लिए मुफ़्त यात्रा की घोषणा की है।",
      "ਸੂਬਾ ਸਰਕਾਰ ਨੇ ਸਾਰੀਆਂ ਸਰਕਾਰੀ ਬੱਸਾਂ ਵਿੱਚ ਔਰਤਾਂ ਲਈ ਮੁਫ਼ਤ ਸਫ਼ਰ ਦਾ ਐਲਾਨ ਕੀਤਾ ਹੈ।",
    ),
    candidates: [
      {
        text: t(
          "More women are likely to travel by state-run buses.",
          "अधिक महिलाओं के सरकारी बसों से यात्रा करने की संभावना है।",
          "ਵੱਧ ਔਰਤਾਂ ਦੇ ਸਰਕਾਰੀ ਬੱਸਾਂ ਰਾਹੀਂ ਸਫ਼ਰ ਕਰਨ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
        fits: true,
        why: t(
          "When a journey costs nothing, more women will choose these buses for work, study and other trips.",
          "जब यात्रा का कोई किराया नहीं लगेगा, तो अधिक महिलाएँ काम, पढ़ाई और दूसरी यात्राओं के लिए इन बसों को चुनेंगी।",
          "ਜਦੋਂ ਸਫ਼ਰ ਦਾ ਕੋਈ ਕਿਰਾਇਆ ਨਹੀਂ ਲੱਗੇਗਾ, ਤਾਂ ਵੱਧ ਔਰਤਾਂ ਕੰਮ, ਪੜ੍ਹਾਈ ਅਤੇ ਹੋਰ ਸਫ਼ਰਾਂ ਲਈ ਇਹ ਬੱਸਾਂ ਚੁਣਨਗੀਆਂ।",
        ),
      },
      {
        text: t(
          "The money the state transport corporation earns from tickets is likely to fall.",
          "राज्य परिवहन निगम की टिकटों से होने वाली कमाई घटने की संभावना है।",
          "ਸੂਬਾ ਆਵਾਜਾਈ ਨਿਗਮ ਦੀ ਟਿਕਟਾਂ ਤੋਂ ਹੋਣ ਵਾਲੀ ਕਮਾਈ ਘਟਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
        fits: true,
        why: t(
          "Women passengers will no longer buy tickets, so the money the corporation collects from ticket sales will go down.",
          "महिला यात्री अब टिकट नहीं खरीदेंगी, इसलिए निगम को टिकट बिक्री से मिलने वाला पैसा घटेगा।",
          "ਔਰਤ ਮੁਸਾਫ਼ਰ ਹੁਣ ਟਿਕਟ ਨਹੀਂ ਖ਼ਰੀਦਣਗੀਆਂ, ਇਸ ਲਈ ਨਿਗਮ ਨੂੰ ਟਿਕਟਾਂ ਦੀ ਵਿਕਰੀ ਤੋਂ ਮਿਲਣ ਵਾਲਾ ਪੈਸਾ ਘਟੇਗਾ।",
        ),
      },
      {
        text: t(
          "Private bus operators may lose some of their women passengers.",
          "निजी बस चालकों की कुछ महिला सवारियाँ कम हो सकती हैं।",
          "ਨਿੱਜੀ ਬੱਸ ਮਾਲਕਾਂ ਦੀਆਂ ਕੁਝ ਔਰਤ ਸਵਾਰੀਆਂ ਘਟ ਸਕਦੀਆਂ ਹਨ।",
        ),
        fits: true,
        why: t(
          "Women who used private buses may shift to the free government buses on the same routes.",
          "जो महिलाएँ निजी बसों में चलती थीं, वे उन्हीं रास्तों पर मुफ़्त सरकारी बसों में जा सकती हैं।",
          "ਜਿਹੜੀਆਂ ਔਰਤਾਂ ਨਿੱਜੀ ਬੱਸਾਂ ਵਿੱਚ ਸਫ਼ਰ ਕਰਦੀਆਂ ਸਨ, ਉਹ ਉਨ੍ਹਾਂ ਹੀ ਰਸਤਿਆਂ 'ਤੇ ਮੁਫ਼ਤ ਸਰਕਾਰੀ ਬੱਸਾਂ ਵਿੱਚ ਜਾ ਸਕਦੀਆਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "The price of diesel in the state is likely to come down.",
          "राज्य में डीज़ल का दाम घटने की संभावना है।",
          "ਸੂਬੇ ਵਿੱਚ ਡੀਜ਼ਲ ਦਾ ਭਾਅ ਘਟਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
        fits: false,
        why: t(
          "The price of diesel does not depend on who rides the buses free; the scheme gives no reason for fuel to become cheaper.",
          "डीज़ल का दाम इस पर निर्भर नहीं करता कि बसों में कौन मुफ़्त सफ़र करता है; इस योजना से ईंधन सस्ता होने का कोई कारण नहीं बनता।",
          "ਡੀਜ਼ਲ ਦਾ ਭਾਅ ਇਸ ਗੱਲ 'ਤੇ ਨਿਰਭਰ ਨਹੀਂ ਕਰਦਾ ਕਿ ਬੱਸਾਂ ਵਿੱਚ ਕੌਣ ਮੁਫ਼ਤ ਸਫ਼ਰ ਕਰਦਾ ਹੈ; ਇਸ ਯੋਜਨਾ ਨਾਲ ਤੇਲ ਸਸਤਾ ਹੋਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਬਣਦਾ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP004-FERTILISER-FIRE",
    cp: "CAE-CP-004",
    difficulty: "MEDIUM",
    mode: "EFFECT",
    event: t(
      "A fire has destroyed the main godown of the district's cooperative fertiliser store just before the sowing season.",
      "बुआई के मौसम से ठीक पहले आग ने ज़िले के सहकारी खाद भंडार का मुख्य गोदाम नष्ट कर दिया है।",
      "ਬਿਜਾਈ ਦੇ ਮੌਸਮ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਅੱਗ ਨੇ ਜ਼ਿਲ੍ਹੇ ਦੇ ਸਹਿਕਾਰੀ ਖਾਦ ਭੰਡਾਰ ਦਾ ਮੁੱਖ ਗੋਦਾਮ ਤਬਾਹ ਕਰ ਦਿੱਤਾ ਹੈ।",
    ),
    candidates: [
      {
        text: t(
          "Farmers of the district may find too little fertiliser at the cooperative store this season.",
          "इस मौसम में ज़िले के किसानों को सहकारी भंडार पर खाद की कमी का सामना करना पड़ सकता है।",
          "ਇਸ ਮੌਸਮ ਵਿੱਚ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸਾਨਾਂ ਨੂੰ ਸਹਿਕਾਰੀ ਭੰਡਾਰ 'ਤੇ ਖਾਦ ਦੀ ਘਾਟ ਦਾ ਸਾਹਮਣਾ ਕਰਨਾ ਪੈ ਸਕਦਾ ਹੈ।",
        ),
        fits: true,
        why: t(
          "The stock kept for the season has burnt just when farmers need it, so the store will have little to sell for some time.",
          "मौसम के लिए रखा भंडार ठीक उसी समय जल गया जब किसानों को उसकी ज़रूरत है, इसलिए कुछ समय तक भंडार के पास बेचने को कम खाद होगी।",
          "ਮੌਸਮ ਲਈ ਰੱਖਿਆ ਭੰਡਾਰ ਠੀਕ ਉਸੇ ਵੇਲੇ ਸੜ ਗਿਆ ਜਦੋਂ ਕਿਸਾਨਾਂ ਨੂੰ ਉਸ ਦੀ ਲੋੜ ਹੈ, ਇਸ ਲਈ ਕੁਝ ਸਮਾਂ ਭੰਡਾਰ ਕੋਲ ਵੇਚਣ ਲਈ ਘੱਟ ਖਾਦ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Many farmers may have to buy fertiliser from private sellers at higher prices.",
          "कई किसानों को निजी विक्रेताओं से ऊँचे दाम पर खाद खरीदनी पड़ सकती है।",
          "ਕਈ ਕਿਸਾਨਾਂ ਨੂੰ ਨਿੱਜੀ ਵਿਕਰੇਤਾਵਾਂ ਤੋਂ ਉੱਚੇ ਭਾਅ 'ਤੇ ਖਾਦ ਖ਼ਰੀਦਣੀ ਪੈ ਸਕਦੀ ਹੈ।",
        ),
        fits: true,
        why: t(
          "Farmers cannot wait to sow, so those who find nothing at the cooperative store will turn to private sellers, who may charge more when demand is high.",
          "किसान बुआई टाल नहीं सकते, इसलिए जिन्हें सहकारी भंडार पर खाद नहीं मिलेगी वे निजी विक्रेताओं के पास जाएँगे, जो मांग अधिक होने पर ज़्यादा दाम ले सकते हैं।",
          "ਕਿਸਾਨ ਬਿਜਾਈ ਟਾਲ ਨਹੀਂ ਸਕਦੇ, ਇਸ ਲਈ ਜਿਨ੍ਹਾਂ ਨੂੰ ਸਹਿਕਾਰੀ ਭੰਡਾਰ 'ਤੇ ਖਾਦ ਨਹੀਂ ਮਿਲੇਗੀ ਉਹ ਨਿੱਜੀ ਵਿਕਰੇਤਾਵਾਂ ਕੋਲ ਜਾਣਗੇ, ਜੋ ਮੰਗ ਵੱਧ ਹੋਣ 'ਤੇ ਵੱਧ ਭਾਅ ਲੈ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "The factory that makes fertiliser for this store will shut down.",
          "इस भंडार के लिए खाद बनाने वाला कारखाना बंद हो जाएगा।",
          "ਇਸ ਭੰਡਾਰ ਲਈ ਖਾਦ ਬਣਾਉਣ ਵਾਲਾ ਕਾਰਖ਼ਾਨਾ ਬੰਦ ਹੋ ਜਾਵੇਗਾ।",
        ),
        fits: false,
        why: t(
          "The fire was at the store's godown, not at the factory; the factory can go on making fertiliser and may even send more.",
          "आग भंडार के गोदाम में लगी थी, कारखाने में नहीं; कारखाना खाद बनाता रह सकता है और अधिक खाद भेज भी सकता है।",
          "ਅੱਗ ਭੰਡਾਰ ਦੇ ਗੋਦਾਮ ਵਿੱਚ ਲੱਗੀ ਸੀ, ਕਾਰਖ਼ਾਨੇ ਵਿੱਚ ਨਹੀਂ; ਕਾਰਖ਼ਾਨਾ ਖਾਦ ਬਣਾਉਂਦਾ ਰਹਿ ਸਕਦਾ ਹੈ ਅਤੇ ਹੋਰ ਖਾਦ ਭੇਜ ਵੀ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Farmers across the country will get lower prices for their crops this year.",
          "इस वर्ष देशभर के किसानों को अपनी फसलों का कम दाम मिलेगा।",
          "ਇਸ ਸਾਲ ਦੇਸ਼ ਭਰ ਦੇ ਕਿਸਾਨਾਂ ਨੂੰ ਆਪਣੀਆਂ ਫ਼ਸਲਾਂ ਦਾ ਘੱਟ ਭਾਅ ਮਿਲੇਗਾ।",
        ),
        fits: false,
        why: t(
          "A fire at one district's store cannot change crop prices across the whole country; the effect claimed is far too wide.",
          "एक ज़िले के भंडार में लगी आग से पूरे देश में फसलों के दाम नहीं बदल सकते; बताया गया प्रभाव बहुत अधिक व्यापक है।",
          "ਇੱਕ ਜ਼ਿਲ੍ਹੇ ਦੇ ਭੰਡਾਰ ਵਿੱਚ ਲੱਗੀ ਅੱਗ ਨਾਲ ਪੂਰੇ ਦੇਸ਼ ਵਿੱਚ ਫ਼ਸਲਾਂ ਦੇ ਭਾਅ ਨਹੀਂ ਬਦਲ ਸਕਦੇ; ਦੱਸਿਆ ਗਿਆ ਅਸਰ ਬਹੁਤ ਜ਼ਿਆਦਾ ਵਿਆਪਕ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP004-DEPOSIT-RATE",
    cp: "CAE-CP-004",
    difficulty: "MEDIUM",
    mode: "EFFECT",
    event: t(
      "A public sector bank has raised the interest rate on its fixed deposits by one percentage point.",
      "एक सरकारी बैंक ने अपनी सावधि जमा पर ब्याज दर एक प्रतिशत अंक बढ़ा दी है।",
      "ਇੱਕ ਸਰਕਾਰੀ ਬੈਂਕ ਨੇ ਆਪਣੀਆਂ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਰਕਮਾਂ 'ਤੇ ਵਿਆਜ ਦਰ ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਵਧਾ ਦਿੱਤੀ ਹੈ।",
    ),
    candidates: [
      {
        text: t(
          "More people may choose to keep their savings in fixed deposits with this bank.",
          "अधिक लोग अपनी बचत इस बैंक की सावधि जमा में रखना पसंद कर सकते हैं।",
          "ਵੱਧ ਲੋਕ ਆਪਣੀ ਬੱਚਤ ਇਸ ਬੈਂਕ ਦੀਆਂ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਰਕਮਾਂ ਵਿੱਚ ਰੱਖਣਾ ਪਸੰਦ ਕਰ ਸਕਦੇ ਹਨ।",
        ),
        fits: true,
        why: t(
          "A higher rate gives a better return on savings, which draws more depositors to the bank.",
          "ऊँची ब्याज दर से बचत पर अधिक कमाई होती है, जो बैंक की ओर अधिक जमाकर्ताओं को खींचती है।",
          "ਉੱਚੀ ਵਿਆਜ ਦਰ ਨਾਲ ਬੱਚਤ 'ਤੇ ਵੱਧ ਕਮਾਈ ਹੁੰਦੀ ਹੈ, ਜੋ ਬੈਂਕ ਵੱਲ ਵੱਧ ਜਮ੍ਹਾਂਕਰਤਾਵਾਂ ਨੂੰ ਖਿੱਚਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Customers of the bank will rush to withdraw their fixed deposits.",
          "बैंक के ग्राहक अपनी सावधि जमा निकालने के लिए दौड़ पड़ेंगे।",
          "ਬੈਂਕ ਦੇ ਗਾਹਕ ਆਪਣੀਆਂ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਰਕਮਾਂ ਕਢਵਾਉਣ ਲਈ ਦੌੜ ਪੈਣਗੇ।",
        ),
        fits: false,
        why: t(
          "A better rate gives depositors a reason to stay, not to leave; this is the opposite of the likely effect.",
          "बेहतर ब्याज दर जमाकर्ताओं को बने रहने का कारण देती है, पैसा निकालने का नहीं; यह संभावित प्रभाव का उलटा है।",
          "ਵਧੀਆ ਵਿਆਜ ਦਰ ਜਮ੍ਹਾਂਕਰਤਾਵਾਂ ਨੂੰ ਟਿਕੇ ਰਹਿਣ ਦਾ ਕਾਰਨ ਦਿੰਦੀ ਹੈ, ਪੈਸਾ ਕਢਵਾਉਣ ਦਾ ਨਹੀਂ; ਇਹ ਸੰਭਾਵੀ ਅਸਰ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every customer of the bank will move all their savings into fixed deposits.",
          "बैंक का हर ग्राहक अपनी सारी बचत सावधि जमा में डाल देगा।",
          "ਬੈਂਕ ਦਾ ਹਰ ਗਾਹਕ ਆਪਣੀ ਸਾਰੀ ਬੱਚਤ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਰਕਮਾਂ ਵਿੱਚ ਪਾ ਦੇਵੇਗਾ।",
        ),
        fits: false,
        why: t(
          "Some people may shift savings, but 'every customer' and 'all their savings' go too far; many people need money at hand for daily use.",
          "कुछ लोग बचत बदल सकते हैं, पर 'हर ग्राहक' और 'सारी बचत' कहना बहुत अधिक है; बहुत से लोगों को रोज़ के खर्च के लिए पैसा हाथ में चाहिए।",
          "ਕੁਝ ਲੋਕ ਬੱਚਤ ਬਦਲ ਸਕਦੇ ਹਨ, ਪਰ 'ਹਰ ਗਾਹਕ' ਅਤੇ 'ਸਾਰੀ ਬੱਚਤ' ਕਹਿਣਾ ਬਹੁਤ ਜ਼ਿਆਦਾ ਹੈ; ਬਹੁਤੇ ਲੋਕਾਂ ਨੂੰ ਰੋਜ਼ ਦੇ ਖ਼ਰਚੇ ਲਈ ਪੈਸਾ ਹੱਥ ਵਿੱਚ ਚਾਹੀਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The bank will have to close some of its branches.",
          "बैंक को अपनी कुछ शाखाएँ बंद करनी पड़ेंगी।",
          "ਬੈਂਕ ਨੂੰ ਆਪਣੀਆਂ ਕੁਝ ਸ਼ਾਖਾਵਾਂ ਬੰਦ ਕਰਨੀਆਂ ਪੈਣਗੀਆਂ।",
        ),
        fits: false,
        why: t(
          "Paying a higher rate on deposits gives no reason to close branches; nothing in the event leads to that.",
          "जमा पर अधिक ब्याज देने से शाखाएँ बंद करने का कोई कारण नहीं बनता; घटना में ऐसा कुछ नहीं है जो इस ओर ले जाए।",
          "ਜਮ੍ਹਾਂ ਰਕਮਾਂ 'ਤੇ ਵੱਧ ਵਿਆਜ ਦੇਣ ਨਾਲ ਸ਼ਾਖਾਵਾਂ ਬੰਦ ਕਰਨ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਬਣਦਾ; ਘਟਨਾ ਵਿੱਚ ਅਜਿਹਾ ਕੁਝ ਨਹੀਂ ਜੋ ਇਸ ਵੱਲ ਲੈ ਜਾਵੇ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP004-RAINWATER-RULE",
    cp: "CAE-CP-004",
    difficulty: "MEDIUM",
    mode: "EFFECT",
    event: t(
      "The state government has made rainwater harvesting compulsory for every new building larger than 200 square metres.",
      "राज्य सरकार ने 200 वर्ग मीटर से बड़े हर नए भवन के लिए वर्षा जल संचयन अनिवार्य कर दिया है।",
      "ਸੂਬਾ ਸਰਕਾਰ ਨੇ 200 ਵਰਗ ਮੀਟਰ ਤੋਂ ਵੱਡੀ ਹਰ ਨਵੀਂ ਇਮਾਰਤ ਲਈ ਮੀਂਹ ਦੇ ਪਾਣੀ ਦੀ ਸੰਭਾਲ ਲਾਜ਼ਮੀ ਕਰ ਦਿੱਤੀ ਹੈ।",
    ),
    candidates: [
      {
        text: t(
          "Over the years, more rainwater may soak into the ground and help the groundwater level.",
          "आने वाले वर्षों में अधिक वर्षा जल ज़मीन में समा सकता है और भूजल स्तर को सहारा दे सकता है।",
          "ਆਉਣ ਵਾਲੇ ਸਾਲਾਂ ਵਿੱਚ ਵੱਧ ਮੀਂਹ ਦਾ ਪਾਣੀ ਧਰਤੀ ਵਿੱਚ ਰਚ ਸਕਦਾ ਹੈ ਅਤੇ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦੇ ਪੱਧਰ ਨੂੰ ਸਹਾਰਾ ਦੇ ਸਕਦਾ ਹੈ।",
        ),
        fits: true,
        why: t(
          "Collected rainwater is sent into the ground instead of running off into drains, which slowly refills the groundwater.",
          "इकट्ठा किया गया वर्षा जल नालियों में बहने के बजाय ज़मीन में भेजा जाता है, जिससे भूजल धीरे-धीरे फिर भरता है।",
          "ਇਕੱਠਾ ਕੀਤਾ ਮੀਂਹ ਦਾ ਪਾਣੀ ਨਾਲੀਆਂ ਵਿੱਚ ਵਹਿਣ ਦੀ ਥਾਂ ਧਰਤੀ ਵਿੱਚ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਹੌਲੀ-ਹੌਲੀ ਮੁੜ ਭਰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Putting up such buildings will cost a little more than before.",
          "ऐसे भवन बनाने का खर्च पहले से थोड़ा बढ़ जाएगा।",
          "ਅਜਿਹੀਆਂ ਇਮਾਰਤਾਂ ਬਣਾਉਣ ਦਾ ਖ਼ਰਚਾ ਪਹਿਲਾਂ ਨਾਲੋਂ ਥੋੜ੍ਹਾ ਵਧ ਜਾਵੇਗਾ।",
        ),
        fits: true,
        why: t(
          "Owners must now pay for pits, pipes and tanks to collect rainwater, which adds a little to the cost of building.",
          "मालिकों को अब वर्षा जल इकट्ठा करने के गड्ढों, नलियों और टंकियों का खर्च उठाना होगा, जिससे निर्माण का खर्च थोड़ा बढ़ेगा।",
          "ਮਾਲਕਾਂ ਨੂੰ ਹੁਣ ਮੀਂਹ ਦਾ ਪਾਣੀ ਇਕੱਠਾ ਕਰਨ ਲਈ ਟੋਇਆਂ, ਨਾਲੀਆਂ ਅਤੇ ਟੈਂਕੀਆਂ ਦਾ ਖ਼ਰਚਾ ਚੁੱਕਣਾ ਪਵੇਗਾ, ਜਿਸ ਨਾਲ ਉਸਾਰੀ ਦਾ ਖ਼ਰਚਾ ਥੋੜ੍ਹਾ ਵਧੇਗਾ।",
        ),
      },
      {
        text: t(
          "There will be more demand for workers who build rainwater collection pits.",
          "वर्षा जल इकट्ठा करने के गड्ढे बनाने वाले कारीगरों की मांग बढ़ेगी।",
          "ਮੀਂਹ ਦਾ ਪਾਣੀ ਇਕੱਠਾ ਕਰਨ ਵਾਲੇ ਟੋਏ ਬਣਾਉਣ ਵਾਲੇ ਕਾਰੀਗਰਾਂ ਦੀ ਮੰਗ ਵਧੇਗੀ।",
        ),
        fits: true,
        why: t(
          "Every large new building now needs such a pit, so more workers will be needed to build them.",
          "अब हर बड़े नए भवन में ऐसा गड्ढा ज़रूरी है, इसलिए इन्हें बनाने के लिए अधिक कारीगर चाहिए होंगे।",
          "ਹੁਣ ਹਰ ਵੱਡੀ ਨਵੀਂ ਇਮਾਰਤ ਵਿੱਚ ਅਜਿਹਾ ਟੋਇਆ ਜ਼ਰੂਰੀ ਹੈ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਨੂੰ ਬਣਾਉਣ ਲਈ ਵੱਧ ਕਾਰੀਗਰ ਚਾਹੀਦੇ ਹੋਣਗੇ।",
        ),
      },
      {
        text: t(
          "The state will never face a shortage of water again.",
          "राज्य में फिर कभी पानी की कमी नहीं होगी।",
          "ਸੂਬੇ ਵਿੱਚ ਮੁੜ ਕਦੇ ਪਾਣੀ ਦੀ ਘਾਟ ਨਹੀਂ ਹੋਵੇਗੀ।",
        ),
        fits: false,
        why: t(
          "The rule covers only large new buildings and depends on how much it rains; 'never again' is a sweeping claim the event cannot support.",
          "यह नियम केवल बड़े नए भवनों पर लागू है और बारिश की मात्रा पर निर्भर है; 'फिर कभी नहीं' ऐसा बढ़ा-चढ़ा दावा है जिसे यह घटना सिद्ध नहीं करती।",
          "ਇਹ ਨਿਯਮ ਸਿਰਫ਼ ਵੱਡੀਆਂ ਨਵੀਆਂ ਇਮਾਰਤਾਂ 'ਤੇ ਲਾਗੂ ਹੈ ਅਤੇ ਮੀਂਹ ਦੀ ਮਾਤਰਾ 'ਤੇ ਨਿਰਭਰ ਹੈ; 'ਮੁੜ ਕਦੇ ਨਹੀਂ' ਅਜਿਹਾ ਵਧਿਆ-ਚੜ੍ਹਿਆ ਦਾਅਵਾ ਹੈ ਜਿਸ ਨੂੰ ਇਹ ਘਟਨਾ ਸਾਬਤ ਨਹੀਂ ਕਰਦੀ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP004-RICE-EXPORT-BAN",
    cp: "CAE-CP-004",
    difficulty: "HARD",
    mode: "EFFECT",
    event: t(
      "The government has banned the export of non-basmati white rice with immediate effect.",
      "सरकार ने गैर-बासमती सफ़ेद चावल के निर्यात पर तुरंत प्रभाव से रोक लगा दी है।",
      "ਸਰਕਾਰ ਨੇ ਗ਼ੈਰ-ਬਾਸਮਤੀ ਚਿੱਟੇ ਚੌਲਾਂ ਦੀ ਬਰਾਮਦ 'ਤੇ ਤੁਰੰਤ ਪ੍ਰਭਾਵ ਨਾਲ ਪਾਬੰਦੀ ਲਗਾ ਦਿੱਤੀ ਹੈ।",
    ),
    candidates: [
      {
        text: t(
          "More of this rice will stay within the country, which may ease its price in local markets.",
          "यह चावल अधिक मात्रा में देश के भीतर ही रहेगा, जिससे स्थानीय बाज़ारों में इसका दाम नरम पड़ सकता है।",
          "ਇਹ ਚੌਲ ਵੱਧ ਮਾਤਰਾ ਵਿੱਚ ਦੇਸ਼ ਦੇ ਅੰਦਰ ਹੀ ਰਹਿਣਗੇ, ਜਿਸ ਨਾਲ ਸਥਾਨਕ ਬਾਜ਼ਾਰਾਂ ਵਿੱਚ ਇਨ੍ਹਾਂ ਦਾ ਭਾਅ ਨਰਮ ਪੈ ਸਕਦਾ ਹੈ।",
        ),
        fits: true,
        why: t(
          "Rice that would have gone abroad is now sold at home; more supply in local markets tends to keep the price down.",
          "जो चावल विदेश जाता, वह अब देश में ही बिकेगा; स्थानीय बाज़ार में आपूर्ति बढ़ने से दाम नीचे रहने की संभावना होती है।",
          "ਜਿਹੜੇ ਚੌਲ ਵਿਦੇਸ਼ ਜਾਂਦੇ, ਉਹ ਹੁਣ ਦੇਸ਼ ਵਿੱਚ ਹੀ ਵਿਕਣਗੇ; ਸਥਾਨਕ ਬਾਜ਼ਾਰ ਵਿੱਚ ਮਾਲ ਵਧਣ ਨਾਲ ਭਾਅ ਹੇਠਾਂ ਰਹਿਣ ਦੀ ਸੰਭਾਵਨਾ ਹੁੰਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "The price of this rice in the country's local markets will rise sharply.",
          "देश के स्थानीय बाज़ारों में इस चावल का दाम तेज़ी से बढ़ेगा।",
          "ਦੇਸ਼ ਦੇ ਸਥਾਨਕ ਬਾਜ਼ਾਰਾਂ ਵਿੱਚ ਇਨ੍ਹਾਂ ਚੌਲਾਂ ਦਾ ਭਾਅ ਤੇਜ਼ੀ ਨਾਲ ਵਧੇਗਾ।",
        ),
        fits: false,
        why: t(
          "The ban keeps more rice at home and so adds to local supply; that pushes the price down, not up.",
          "रोक से अधिक चावल देश में रहता है और स्थानीय आपूर्ति बढ़ती है; इससे दाम नीचे जाता है, ऊपर नहीं।",
          "ਪਾਬੰਦੀ ਨਾਲ ਵੱਧ ਚੌਲ ਦੇਸ਼ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ ਅਤੇ ਸਥਾਨਕ ਮਾਲ ਵਧਦਾ ਹੈ; ਇਸ ਨਾਲ ਭਾਅ ਹੇਠਾਂ ਜਾਂਦਾ ਹੈ, ਉੱਪਰ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Indian traders will earn more from selling this rice abroad.",
          "भारतीय व्यापारी यह चावल विदेश में बेचकर अधिक कमाएँगे।",
          "ਭਾਰਤੀ ਵਪਾਰੀ ਇਹ ਚੌਲ ਵਿਦੇਸ਼ ਵਿੱਚ ਵੇਚ ਕੇ ਵੱਧ ਕਮਾਉਣਗੇ।",
        ),
        fits: false,
        why: t(
          "The ban stops them from selling this rice abroad at all, so their earnings from such sales will fall, not rise.",
          "रोक के कारण वे यह चावल विदेश में बेच ही नहीं सकेंगे, इसलिए ऐसी बिक्री से उनकी कमाई घटेगी, बढ़ेगी नहीं।",
          "ਪਾਬੰਦੀ ਕਾਰਨ ਉਹ ਇਹ ਚੌਲ ਵਿਦੇਸ਼ ਵਿੱਚ ਵੇਚ ਹੀ ਨਹੀਂ ਸਕਣਗੇ, ਇਸ ਲਈ ਅਜਿਹੀ ਵਿਕਰੀ ਤੋਂ ਉਨ੍ਹਾਂ ਦੀ ਕਮਾਈ ਘਟੇਗੀ, ਵਧੇਗੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Farmers will stop growing rice altogether from next season.",
          "किसान अगले मौसम से चावल उगाना पूरी तरह छोड़ देंगे।",
          "ਕਿਸਾਨ ਅਗਲੇ ਮੌਸਮ ਤੋਂ ਝੋਨਾ ਉਗਾਉਣਾ ਪੂਰੀ ਤਰ੍ਹਾਂ ਛੱਡ ਦੇਣਗੇ।",
        ),
        fits: false,
        why: t(
          "Rice can still be sold within the country, so farmers have no reason to give it up completely; 'altogether' is far too extreme.",
          "चावल अब भी देश के भीतर बिक सकता है, इसलिए किसानों के पास इसे पूरी तरह छोड़ने का कोई कारण नहीं है; 'पूरी तरह' कहना बहुत अधिक है।",
          "ਚੌਲ ਹਾਲੇ ਵੀ ਦੇਸ਼ ਦੇ ਅੰਦਰ ਵਿਕ ਸਕਦੇ ਹਨ, ਇਸ ਲਈ ਕਿਸਾਨਾਂ ਕੋਲ ਇਸ ਨੂੰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਛੱਡਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ; 'ਪੂਰੀ ਤਰ੍ਹਾਂ' ਕਹਿਣਾ ਬਹੁਤ ਜ਼ਿਆਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP004-NEW-HIGHWAY",
    cp: "CAE-CP-004",
    difficulty: "HARD",
    mode: "EFFECT",
    event: t(
      "A new highway has cut the road travel time between Ludhiana and Delhi from seven hours to four.",
      "एक नए राजमार्ग ने लुधियाना और दिल्ली के बीच सड़क यात्रा का समय सात घंटे से घटाकर चार घंटे कर दिया है।",
      "ਇੱਕ ਨਵੇਂ ਰਾਜਮਾਰਗ ਨੇ ਲੁਧਿਆਣਾ ਅਤੇ ਦਿੱਲੀ ਵਿਚਕਾਰ ਸੜਕੀ ਸਫ਼ਰ ਦਾ ਸਮਾਂ ਸੱਤ ਘੰਟਿਆਂ ਤੋਂ ਘਟਾ ਕੇ ਚਾਰ ਘੰਟੇ ਕਰ ਦਿੱਤਾ ਹੈ।",
    ),
    candidates: [
      {
        text: t(
          "Trucks carrying goods between the two cities can make more trips in a week.",
          "दोनों शहरों के बीच माल ढोने वाले ट्रक एक सप्ताह में अधिक चक्कर लगा सकते हैं।",
          "ਦੋਵਾਂ ਸ਼ਹਿਰਾਂ ਵਿਚਕਾਰ ਮਾਲ ਢੋਣ ਵਾਲੇ ਟਰੱਕ ਇੱਕ ਹਫ਼ਤੇ ਵਿੱਚ ਵੱਧ ਗੇੜੇ ਲਾ ਸਕਦੇ ਹਨ।",
        ),
        fits: true,
        why: t(
          "Each trip now takes three hours less, so the same truck can finish more trips in the same time.",
          "अब हर यात्रा में तीन घंटे कम लगते हैं, इसलिए वही ट्रक उतने ही समय में अधिक चक्कर पूरे कर सकता है।",
          "ਹੁਣ ਹਰ ਸਫ਼ਰ ਵਿੱਚ ਤਿੰਨ ਘੰਟੇ ਘੱਟ ਲੱਗਦੇ ਹਨ, ਇਸ ਲਈ ਉਹੀ ਟਰੱਕ ਓਨੇ ਹੀ ਸਮੇਂ ਵਿੱਚ ਵੱਧ ਗੇੜੇ ਪੂਰੇ ਕਰ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Roadside eating places on the old route may lose many of their customers.",
          "पुराने रास्ते के सड़क किनारे के ढाबों के कई ग्राहक कम हो सकते हैं।",
          "ਪੁਰਾਣੇ ਰਸਤੇ ਦੇ ਸੜਕ ਕਿਨਾਰੇ ਵਾਲੇ ਢਾਬਿਆਂ ਦੇ ਕਈ ਗਾਹਕ ਘਟ ਸਕਦੇ ਹਨ।",
        ),
        fits: true,
        why: t(
          "Travellers and truck drivers will shift to the faster new highway, so fewer of them will stop on the old route.",
          "यात्री और ट्रक चालक तेज़ नए राजमार्ग पर चले जाएँगे, इसलिए पुराने रास्ते पर कम लोग रुकेंगे।",
          "ਮੁਸਾਫ਼ਰ ਅਤੇ ਟਰੱਕ ਚਾਲਕ ਤੇਜ਼ ਨਵੇਂ ਰਾਜਮਾਰਗ 'ਤੇ ਚਲੇ ਜਾਣਗੇ, ਇਸ ਲਈ ਪੁਰਾਣੇ ਰਸਤੇ 'ਤੇ ਘੱਟ ਲੋਕ ਰੁਕਣਗੇ।",
        ),
      },
      {
        text: t(
          "Trains between Ludhiana and Delhi will start reaching faster.",
          "लुधियाना और दिल्ली के बीच रेलगाड़ियाँ पहले से जल्दी पहुँचने लगेंगी।",
          "ਲੁਧਿਆਣਾ ਅਤੇ ਦਿੱਲੀ ਵਿਚਕਾਰ ਰੇਲ ਗੱਡੀਆਂ ਪਹਿਲਾਂ ਨਾਲੋਂ ਛੇਤੀ ਪਹੁੰਚਣ ਲੱਗਣਗੀਆਂ।",
        ),
        fits: false,
        why: t(
          "The new highway shortens road travel only; how fast trains run depends on the railway track, which has not changed.",
          "नया राजमार्ग केवल सड़क यात्रा का समय घटाता है; रेलगाड़ियों की रफ़्तार रेल पटरी पर निर्भर है, जो नहीं बदली।",
          "ਨਵਾਂ ਰਾਜਮਾਰਗ ਸਿਰਫ਼ ਸੜਕੀ ਸਫ਼ਰ ਦਾ ਸਮਾਂ ਘਟਾਉਂਦਾ ਹੈ; ਰੇਲ ਗੱਡੀਆਂ ਦੀ ਰਫ਼ਤਾਰ ਰੇਲ ਪਟੜੀ 'ਤੇ ਨਿਰਭਰ ਹੈ, ਜੋ ਨਹੀਂ ਬਦਲੀ।",
        ),
      },
      {
        text: t(
          "Nobody will travel between the two cities by train any more.",
          "अब कोई भी दोनों शहरों के बीच रेलगाड़ी से यात्रा नहीं करेगा।",
          "ਹੁਣ ਕੋਈ ਵੀ ਦੋਵਾਂ ਸ਼ਹਿਰਾਂ ਵਿਚਕਾਰ ਰੇਲ ਗੱਡੀ ਰਾਹੀਂ ਸਫ਼ਰ ਨਹੀਂ ਕਰੇਗਾ।",
        ),
        fits: false,
        why: t(
          "Some people may move to the road, but many will still prefer trains for cost or comfort; 'nobody' is far too extreme.",
          "कुछ लोग सड़क से जाने लगेंगे, पर बहुत से लोग किराए या आराम के कारण अब भी रेलगाड़ी पसंद करेंगे; 'कोई भी नहीं' कहना बहुत अधिक है।",
          "ਕੁਝ ਲੋਕ ਸੜਕ ਰਾਹੀਂ ਜਾਣ ਲੱਗਣਗੇ, ਪਰ ਬਹੁਤੇ ਲੋਕ ਕਿਰਾਏ ਜਾਂ ਆਰਾਮ ਕਾਰਨ ਹਾਲੇ ਵੀ ਰੇਲ ਗੱਡੀ ਪਸੰਦ ਕਰਨਗੇ; 'ਕੋਈ ਵੀ ਨਹੀਂ' ਕਹਿਣਾ ਬਹੁਤ ਜ਼ਿਆਦਾ ਹੈ।",
        ),
      },
    ],
  },
];
