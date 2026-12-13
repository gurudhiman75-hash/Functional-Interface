// Statement & Conclusion exam-v2 bank A: STC-QL-001 facts and figures, STC-QL-002 what a person or body has said, STC-QL-003 rules and conditions.
import type { StcV2Item } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const STC_V2_BANK_A: readonly StcV2Item[] = [
  /* ------------------------------------------------------------------ */
  /* STC-QL-001 Facts, figures and quantity words                       */
  /* ------------------------------------------------------------------ */
  {
    id: "STC2-QL001-DAIRY-MILK",
    ql: "STC-QL-001",
    difficulty: "EASY",
    statement: t(
      "On Monday, a milk cooperative society in Moga collected 12,000 litres of milk, of which 4,000 litres was buffalo milk and the rest was cow milk.",
      "सोमवार को मोगा की एक दुग्ध सहकारी समिति ने 12,000 लीटर दूध इकट्ठा किया, जिसमें से 4,000 लीटर भैंस का दूध था और बाकी गाय का दूध था।",
      "ਸੋਮਵਾਰ ਨੂੰ ਮੋਗਾ ਦੀ ਇੱਕ ਦੁੱਧ ਸਹਿਕਾਰੀ ਸਭਾ ਨੇ 12,000 ਲੀਟਰ ਦੁੱਧ ਇਕੱਠਾ ਕੀਤਾ, ਜਿਸ ਵਿੱਚੋਂ 4,000 ਲੀਟਰ ਮੱਝ ਦਾ ਦੁੱਧ ਸੀ ਅਤੇ ਬਾਕੀ ਗਾਂ ਦਾ ਦੁੱਧ ਸੀ।",
    ),
    conclusions: [
      {
        text: t(
          "The society collected 8,000 litres of cow milk on Monday.",
          "सोमवार को समिति ने 8,000 लीटर गाय का दूध इकट्ठा किया।",
          "ਸੋਮਵਾਰ ਨੂੰ ਸਭਾ ਨੇ 8,000 ਲੀਟਰ ਗਾਂ ਦਾ ਦੁੱਧ ਇਕੱਠਾ ਕੀਤਾ।",
        ),
        follows: true,
        why: t(
          "The rest of the milk is 12,000 minus 4,000, that is 8,000 litres, and the statement says the rest was cow milk.",
          "बाकी दूध 12,000 में से 4,000 घटाकर 8,000 लीटर बनता है, और कथन के अनुसार बाकी दूध गाय का था।",
          "ਬਾਕੀ ਦੁੱਧ 12,000 ਵਿੱਚੋਂ 4,000 ਘਟਾ ਕੇ 8,000 ਲੀਟਰ ਬਣਦਾ ਹੈ, ਅਤੇ ਕਥਨ ਅਨੁਸਾਰ ਬਾਕੀ ਦੁੱਧ ਗਾਂ ਦਾ ਸੀ।",
        ),
      },
      {
        text: t(
          "One-third of the milk collected on Monday was buffalo milk.",
          "सोमवार को इकट्ठे किए गए दूध का एक-तिहाई भाग भैंस का दूध था।",
          "ਸੋਮਵਾਰ ਨੂੰ ਇਕੱਠੇ ਕੀਤੇ ਦੁੱਧ ਦਾ ਇੱਕ-ਤਿਹਾਈ ਹਿੱਸਾ ਮੱਝ ਦਾ ਦੁੱਧ ਸੀ।",
        ),
        follows: true,
        why: t(
          "4,000 litres out of 12,000 litres is exactly one-third.",
          "12,000 लीटर में से 4,000 लीटर ठीक एक-तिहाई है।",
          "12,000 ਲੀਟਰ ਵਿੱਚੋਂ 4,000 ਲੀਟਰ ਠੀਕ ਇੱਕ-ਤਿਹਾਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "On Monday, the society collected twice as much cow milk as buffalo milk.",
          "सोमवार को समिति ने भैंस के दूध से दोगुना गाय का दूध इकट्ठा किया।",
          "ਸੋਮਵਾਰ ਨੂੰ ਸਭਾ ਨੇ ਮੱਝ ਦੇ ਦੁੱਧ ਨਾਲੋਂ ਦੁੱਗਣਾ ਗਾਂ ਦਾ ਦੁੱਧ ਇਕੱਠਾ ਕੀਤਾ।",
        ),
        follows: true,
        why: t(
          "Cow milk was 8,000 litres and buffalo milk was 4,000 litres, and 8,000 is twice 4,000.",
          "गाय का दूध 8,000 लीटर और भैंस का दूध 4,000 लीटर था, और 8,000, 4,000 का दोगुना है।",
          "ਗਾਂ ਦਾ ਦੁੱਧ 8,000 ਲੀਟਰ ਅਤੇ ਮੱਝ ਦਾ ਦੁੱਧ 4,000 ਲੀਟਰ ਸੀ, ਅਤੇ 8,000, 4,000 ਦਾ ਦੁੱਗਣਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The society collects 12,000 litres of milk every day.",
          "समिति हर दिन 12,000 लीटर दूध इकट्ठा करती है।",
          "ਸਭਾ ਹਰ ਰੋਜ਼ 12,000 ਲੀਟਰ ਦੁੱਧ ਇਕੱਠਾ ਕਰਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The figure of 12,000 litres is given only for Monday; nothing is said about other days.",
          "12,000 लीटर का आँकड़ा केवल सोमवार का है; बाकी दिनों के बारे में कुछ नहीं कहा गया।",
          "12,000 ਲੀਟਰ ਦਾ ਅੰਕੜਾ ਸਿਰਫ਼ ਸੋਮਵਾਰ ਦਾ ਹੈ; ਬਾਕੀ ਦਿਨਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL001-SCHOOL-RESULT",
    ql: "STC-QL-001",
    difficulty: "EASY",
    statement: t(
      "In this year's Class 10 board examination, 45 of the 60 students of Government High School, Nabha passed.",
      "इस वर्ष की दसवीं कक्षा की बोर्ड परीक्षा में सरकारी हाई स्कूल, नाभा के 60 में से 45 विद्यार्थी उत्तीर्ण हुए।",
      "ਇਸ ਸਾਲ ਦੀ ਦਸਵੀਂ ਜਮਾਤ ਦੀ ਬੋਰਡ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਸਰਕਾਰੀ ਹਾਈ ਸਕੂਲ, ਨਾਭਾ ਦੇ 60 ਵਿੱਚੋਂ 45 ਵਿਦਿਆਰਥੀ ਪਾਸ ਹੋਏ।",
    ),
    conclusions: [
      {
        text: t(
          "15 Class 10 students of the school did not pass the examination this year.",
          "इस वर्ष स्कूल के दसवीं कक्षा के 15 विद्यार्थी परीक्षा में उत्तीर्ण नहीं हुए।",
          "ਇਸ ਸਾਲ ਸਕੂਲ ਦੇ ਦਸਵੀਂ ਜਮਾਤ ਦੇ 15 ਵਿਦਿਆਰਥੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਪਾਸ ਨਹੀਂ ਹੋਏ।",
        ),
        follows: true,
        why: t(
          "Out of 60 students 45 passed, so 60 minus 45, that is 15, did not pass.",
          "60 में से 45 विद्यार्थी उत्तीर्ण हुए, इसलिए 60 में से 45 घटाकर 15 विद्यार्थी उत्तीर्ण नहीं हुए।",
          "60 ਵਿੱਚੋਂ 45 ਵਿਦਿਆਰਥੀ ਪਾਸ ਹੋਏ, ਇਸ ਲਈ 60 ਵਿੱਚੋਂ 45 ਘਟਾ ਕੇ 15 ਵਿਦਿਆਰਥੀ ਪਾਸ ਨਹੀਂ ਹੋਏ।",
        ),
      },
      {
        text: t(
          "Three-fourths of the school's Class 10 students passed the examination.",
          "स्कूल के दसवीं कक्षा के तीन-चौथाई विद्यार्थी परीक्षा में उत्तीर्ण हुए।",
          "ਸਕੂਲ ਦੇ ਦਸਵੀਂ ਜਮਾਤ ਦੇ ਤਿੰਨ-ਚੌਥਾਈ ਵਿਦਿਆਰਥੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਪਾਸ ਹੋਏ।",
        ),
        follows: true,
        why: t(
          "45 out of 60 is the same as 3 out of 4, which is three-fourths.",
          "60 में से 45 का अर्थ है 4 में से 3, यानी तीन-चौथाई।",
          "60 ਵਿੱਚੋਂ 45 ਦਾ ਅਰਥ ਹੈ 4 ਵਿੱਚੋਂ 3, ਭਾਵ ਤਿੰਨ-ਚੌਥਾਈ।",
        ),
      },
      {
        text: t(
          "All the students of the school who passed got a first division.",
          "स्कूल के सभी उत्तीर्ण विद्यार्थियों ने प्रथम श्रेणी प्राप्त की।",
          "ਸਕੂਲ ਦੇ ਸਾਰੇ ਪਾਸ ਹੋਏ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਪਹਿਲੀ ਸ਼੍ਰੇਣੀ ਪ੍ਰਾਪਤ ਕੀਤੀ।",
        ),
        follows: false,
        why: t(
          "The statement gives only the number of students who passed, not their marks or divisions.",
          "कथन में केवल उत्तीर्ण विद्यार्थियों की संख्या दी गई है, उनके अंक या श्रेणी नहीं।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਪਾਸ ਹੋਏ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਦਿੱਤੀ ਗਈ ਹੈ, ਉਨ੍ਹਾਂ ਦੇ ਅੰਕ ਜਾਂ ਸ਼੍ਰੇਣੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The school's Class 10 result this year was better than last year's.",
          "इस वर्ष स्कूल का दसवीं कक्षा का परिणाम पिछले वर्ष से बेहतर रहा।",
          "ਇਸ ਸਾਲ ਸਕੂਲ ਦਾ ਦਸਵੀਂ ਜਮਾਤ ਦਾ ਨਤੀਜਾ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ ਵਧੀਆ ਰਿਹਾ।",
        ),
        follows: false,
        why: t(
          "Last year's result is not given at all, so no comparison can be made.",
          "पिछले वर्ष का परिणाम दिया ही नहीं गया, इसलिए तुलना नहीं की जा सकती।",
          "ਪਿਛਲੇ ਸਾਲ ਦਾ ਨਤੀਜਾ ਦਿੱਤਾ ਹੀ ਨਹੀਂ ਗਿਆ, ਇਸ ਲਈ ਤੁਲਨਾ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL001-VET-HOSPITAL",
    ql: "STC-QL-001",
    difficulty: "EASY",
    statement: t(
      "Only 2 of the 30 villages in Fazilka block have a government veterinary hospital.",
      "फ़ाज़िल्का ब्लॉक के 30 गाँवों में से केवल 2 गाँवों में सरकारी पशु अस्पताल है।",
      "ਫ਼ਾਜ਼ਿਲਕਾ ਬਲਾਕ ਦੇ 30 ਪਿੰਡਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ 2 ਪਿੰਡਾਂ ਵਿੱਚ ਸਰਕਾਰੀ ਪਸ਼ੂ ਹਸਪਤਾਲ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "28 villages of Fazilka block have no government veterinary hospital.",
          "फ़ाज़िल्का ब्लॉक के 28 गाँवों में कोई सरकारी पशु अस्पताल नहीं है।",
          "ਫ਼ਾਜ਼ਿਲਕਾ ਬਲਾਕ ਦੇ 28 ਪਿੰਡਾਂ ਵਿੱਚ ਕੋਈ ਸਰਕਾਰੀ ਪਸ਼ੂ ਹਸਪਤਾਲ ਨਹੀਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "If only 2 of the 30 villages have one, the remaining 28 villages do not.",
          "यदि 30 में से केवल 2 गाँवों में यह अस्पताल है, तो बाकी 28 गाँवों में नहीं है।",
          "ਜੇ 30 ਵਿੱਚੋਂ ਸਿਰਫ਼ 2 ਪਿੰਡਾਂ ਵਿੱਚ ਇਹ ਹਸਪਤਾਲ ਹੈ, ਤਾਂ ਬਾਕੀ 28 ਪਿੰਡਾਂ ਵਿੱਚ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Most villages of Fazilka block do not have a government veterinary hospital.",
          "फ़ाज़िल्का ब्लॉक के अधिकतर गाँवों में सरकारी पशु अस्पताल नहीं है।",
          "ਫ਼ਾਜ਼ਿਲਕਾ ਬਲਾਕ ਦੇ ਬਹੁਤੇ ਪਿੰਡਾਂ ਵਿੱਚ ਸਰਕਾਰੀ ਪਸ਼ੂ ਹਸਪਤਾਲ ਨਹੀਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "28 out of 30 villages are without one, which is far more than half.",
          "30 में से 28 गाँवों में यह अस्पताल नहीं है, जो आधे से बहुत अधिक है।",
          "30 ਵਿੱਚੋਂ 28 ਪਿੰਡਾਂ ਵਿੱਚ ਇਹ ਹਸਪਤਾਲ ਨਹੀਂ ਹੈ, ਜੋ ਅੱਧੇ ਨਾਲੋਂ ਕਿਤੇ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "The two villages with a veterinary hospital are the largest villages of the block.",
          "जिन दो गाँवों में पशु अस्पताल है, वे ब्लॉक के सबसे बड़े गाँव हैं।",
          "ਜਿਨ੍ਹਾਂ ਦੋ ਪਿੰਡਾਂ ਵਿੱਚ ਪਸ਼ੂ ਹਸਪਤਾਲ ਹੈ, ਉਹ ਬਲਾਕ ਦੇ ਸਭ ਤੋਂ ਵੱਡੇ ਪਿੰਡ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement does not say which villages have the hospitals or why; their size is not mentioned.",
          "कथन यह नहीं बताता कि अस्पताल किन गाँवों में हैं या क्यों हैं; गाँवों के आकार का कोई ज़िक्र नहीं है।",
          "ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਹਸਪਤਾਲ ਕਿਹੜੇ ਪਿੰਡਾਂ ਵਿੱਚ ਹਨ ਜਾਂ ਕਿਉਂ ਹਨ; ਪਿੰਡਾਂ ਦੇ ਆਕਾਰ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Farmers of Fazilka block cannot get their animals treated anywhere.",
          "फ़ाज़िल्का ब्लॉक के किसान अपने पशुओं का इलाज कहीं भी नहीं करवा सकते।",
          "ਫ਼ਾਜ਼ਿਲਕਾ ਬਲਾਕ ਦੇ ਕਿਸਾਨ ਆਪਣੇ ਪਸ਼ੂਆਂ ਦਾ ਇਲਾਜ ਕਿਤੇ ਵੀ ਨਹੀਂ ਕਰਵਾ ਸਕਦੇ।",
        ),
        follows: false,
        why: t(
          "Two villages of the block do have a government veterinary hospital, and other ways of treatment are not ruled out.",
          "ब्लॉक के दो गाँवों में सरकारी पशु अस्पताल है, और इलाज के दूसरे साधनों को भी नकारा नहीं गया है।",
          "ਬਲਾਕ ਦੇ ਦੋ ਪਿੰਡਾਂ ਵਿੱਚ ਸਰਕਾਰੀ ਪਸ਼ੂ ਹਸਪਤਾਲ ਹੈ, ਅਤੇ ਇਲਾਜ ਦੇ ਹੋਰ ਸਾਧਨਾਂ ਤੋਂ ਵੀ ਇਨਕਾਰ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL001-MANDI-WHEAT",
    ql: "STC-QL-001",
    difficulty: "MEDIUM",
    statement: t(
      "This season, Khanna mandi received 5 lakh quintals of wheat, which is 1 lakh quintals more than last season. Government agencies bought 80 per cent of this season's arrival.",
      "इस बार खन्ना मंडी में 5 लाख क्विंटल गेहूँ आया, जो पिछली बार से 1 लाख क्विंटल अधिक है। इस बार की आवक का 80 प्रतिशत गेहूँ सरकारी खरीद एजेंसियों ने खरीदा।",
      "ਇਸ ਵਾਰ ਖੰਨਾ ਮੰਡੀ ਵਿੱਚ 5 ਲੱਖ ਕੁਇੰਟਲ ਕਣਕ ਆਈ, ਜੋ ਪਿਛਲੀ ਵਾਰ ਨਾਲੋਂ 1 ਲੱਖ ਕੁਇੰਟਲ ਵੱਧ ਹੈ। ਇਸ ਵਾਰ ਦੀ ਆਮਦ ਦੀ 80 ਪ੍ਰਤੀਸ਼ਤ ਕਣਕ ਸਰਕਾਰੀ ਖ਼ਰੀਦ ਏਜੰਸੀਆਂ ਨੇ ਖ਼ਰੀਦੀ।",
    ),
    conclusions: [
      {
        text: t(
          "Last season, Khanna mandi received 4 lakh quintals of wheat.",
          "पिछली बार खन्ना मंडी में 4 लाख क्विंटल गेहूँ आया था।",
          "ਪਿਛਲੀ ਵਾਰ ਖੰਨਾ ਮੰਡੀ ਵਿੱਚ 4 ਲੱਖ ਕੁਇੰਟਲ ਕਣਕ ਆਈ ਸੀ।",
        ),
        follows: true,
        why: t(
          "This season's 5 lakh quintals is 1 lakh more than last season, so last season it was 4 lakh quintals.",
          "इस बार के 5 लाख क्विंटल पिछली बार से 1 लाख अधिक हैं, इसलिए पिछली बार 4 लाख क्विंटल गेहूँ आया था।",
          "ਇਸ ਵਾਰ ਦੇ 5 ਲੱਖ ਕੁਇੰਟਲ ਪਿਛਲੀ ਵਾਰ ਨਾਲੋਂ 1 ਲੱਖ ਵੱਧ ਹਨ, ਇਸ ਲਈ ਪਿਛਲੀ ਵਾਰ 4 ਲੱਖ ਕੁਇੰਟਲ ਕਣਕ ਆਈ ਸੀ।",
        ),
      },
      {
        text: t(
          "Government agencies bought 4 lakh quintals of wheat at Khanna mandi this season.",
          "इस बार सरकारी एजेंसियों ने खन्ना मंडी में 4 लाख क्विंटल गेहूँ खरीदा।",
          "ਇਸ ਵਾਰ ਸਰਕਾਰੀ ਏਜੰਸੀਆਂ ਨੇ ਖੰਨਾ ਮੰਡੀ ਵਿੱਚ 4 ਲੱਖ ਕੁਇੰਟਲ ਕਣਕ ਖ਼ਰੀਦੀ।",
        ),
        follows: true,
        why: t(
          "80 per cent of 5 lakh quintals is 4 lakh quintals.",
          "5 लाख क्विंटल का 80 प्रतिशत 4 लाख क्विंटल होता है।",
          "5 ਲੱਖ ਕੁਇੰਟਲ ਦਾ 80 ਪ੍ਰਤੀਸ਼ਤ 4 ਲੱਖ ਕੁਇੰਟਲ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Wheat arrival at Khanna mandi rose by 20 per cent over last season.",
          "खन्ना मंडी में गेहूँ की आवक पिछली बार से 20 प्रतिशत बढ़ी।",
          "ਖੰਨਾ ਮੰਡੀ ਵਿੱਚ ਕਣਕ ਦੀ ਆਮਦ ਪਿਛਲੀ ਵਾਰ ਨਾਲੋਂ 20 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ।",
        ),
        follows: false,
        why: t(
          "The rise of 1 lakh quintals must be worked out on last season's 4 lakh, so it is 25 per cent, not 20 per cent.",
          "1 लाख क्विंटल की बढ़त पिछली बार के 4 लाख पर निकाली जाएगी, इसलिए यह 25 प्रतिशत है, 20 प्रतिशत नहीं।",
          "1 ਲੱਖ ਕੁਇੰਟਲ ਦਾ ਵਾਧਾ ਪਿਛਲੀ ਵਾਰ ਦੇ 4 ਲੱਖ ਉੱਤੇ ਕੱਢਿਆ ਜਾਵੇਗਾ, ਇਸ ਲਈ ਇਹ 25 ਪ੍ਰਤੀਸ਼ਤ ਹੈ, 20 ਪ੍ਰਤੀਸ਼ਤ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Private traders bought the remaining 1 lakh quintals of this season's wheat.",
          "इस बार के बाकी 1 लाख क्विंटल गेहूँ को निजी व्यापारियों ने खरीदा।",
          "ਇਸ ਵਾਰ ਦੀ ਬਾਕੀ 1 ਲੱਖ ਕੁਇੰਟਲ ਕਣਕ ਨਿੱਜੀ ਵਪਾਰੀਆਂ ਨੇ ਖ਼ਰੀਦੀ।",
        ),
        follows: false,
        why: t(
          "The statement says nothing about the rest of the wheat; it may have been bought by others or may still be unsold.",
          "कथन बाकी गेहूँ के बारे में कुछ नहीं कहता; उसे किसी और ने खरीदा हो सकता है या वह अभी बिका ही न हो।",
          "ਕਥਨ ਬਾਕੀ ਕਣਕ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ; ਉਹ ਕਿਸੇ ਹੋਰ ਨੇ ਖ਼ਰੀਦੀ ਹੋ ਸਕਦੀ ਹੈ ਜਾਂ ਹਾਲੇ ਵਿਕੀ ਹੀ ਨਾ ਹੋਵੇ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL001-BANK-LOANS",
    ql: "STC-QL-001",
    difficulty: "MEDIUM",
    statement: t(
      "Of the 400 loans given by a bank branch in Bathinda last year, 300 were farm loans. Some of these farm loans were given to women farmers.",
      "बठिंडा की एक बैंक शाखा ने पिछले वर्ष जो 400 ऋण दिए, उनमें से 300 कृषि ऋण थे। इनमें से कुछ कृषि ऋण महिला किसानों को दिए गए।",
      "ਬਠਿੰਡਾ ਦੀ ਇੱਕ ਬੈਂਕ ਸ਼ਾਖਾ ਨੇ ਪਿਛਲੇ ਸਾਲ ਜੋ 400 ਕਰਜ਼ੇ ਦਿੱਤੇ, ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ 300 ਖੇਤੀ ਕਰਜ਼ੇ ਸਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੁਝ ਖੇਤੀ ਕਰਜ਼ੇ ਮਹਿਲਾ ਕਿਸਾਨਾਂ ਨੂੰ ਦਿੱਤੇ ਗਏ।",
    ),
    conclusions: [
      {
        text: t(
          "One-fourth of the loans given by the branch last year were not farm loans.",
          "पिछले वर्ष शाखा द्वारा दिए गए ऋणों में से एक-चौथाई कृषि ऋण नहीं थे।",
          "ਪਿਛਲੇ ਸਾਲ ਸ਼ਾਖਾ ਵੱਲੋਂ ਦਿੱਤੇ ਕਰਜ਼ਿਆਂ ਵਿੱਚੋਂ ਇੱਕ-ਚੌਥਾਈ ਖੇਤੀ ਕਰਜ਼ੇ ਨਹੀਂ ਸਨ।",
        ),
        follows: true,
        why: t(
          "400 minus 300 leaves 100 loans that were not farm loans, and 100 out of 400 is one-fourth.",
          "400 में से 300 घटाने पर 100 ऋण बचते हैं जो कृषि ऋण नहीं थे, और 400 में से 100 एक-चौथाई है।",
          "400 ਵਿੱਚੋਂ 300 ਘਟਾਉਣ ਤੇ 100 ਕਰਜ਼ੇ ਬਚਦੇ ਹਨ ਜੋ ਖੇਤੀ ਕਰਜ਼ੇ ਨਹੀਂ ਸਨ, ਅਤੇ 400 ਵਿੱਚੋਂ 100 ਇੱਕ-ਚੌਥਾਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "At least one woman farmer got a farm loan from the branch last year.",
          "पिछले वर्ष कम से कम एक महिला किसान को शाखा से कृषि ऋण मिला।",
          "ਪਿਛਲੇ ਸਾਲ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਮਹਿਲਾ ਕਿਸਾਨ ਨੂੰ ਸ਼ਾਖਾ ਤੋਂ ਖੇਤੀ ਕਰਜ਼ਾ ਮਿਲਿਆ।",
        ),
        follows: true,
        why: t(
          "'Some of these farm loans were given to women farmers' means that at least one woman farmer received one.",
          "'इनमें से कुछ कृषि ऋण महिला किसानों को दिए गए' का अर्थ है कि कम से कम एक महिला किसान को ऋण मिला।",
          "'ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੁਝ ਖੇਤੀ ਕਰਜ਼ੇ ਮਹਿਲਾ ਕਿਸਾਨਾਂ ਨੂੰ ਦਿੱਤੇ ਗਏ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਮਹਿਲਾ ਕਿਸਾਨ ਨੂੰ ਕਰਜ਼ਾ ਮਿਲਿਆ।",
        ),
      },
      {
        text: t(
          "Most of the branch's farm loans last year went to women farmers.",
          "पिछले वर्ष शाखा के अधिकतर कृषि ऋण महिला किसानों को मिले।",
          "ਪਿਛਲੇ ਸਾਲ ਸ਼ਾਖਾ ਦੇ ਬਹੁਤੇ ਖੇਤੀ ਕਰਜ਼ੇ ਮਹਿਲਾ ਕਿਸਾਨਾਂ ਨੂੰ ਮਿਲੇ।",
        ),
        follows: false,
        why: t(
          "'Some' does not mean 'most'; the number of farm loans given to women farmers is not stated.",
          "'कुछ' का अर्थ 'अधिकतर' नहीं है; महिला किसानों को दिए गए ऋणों की संख्या नहीं बताई गई।",
          "'ਕੁਝ' ਦਾ ਅਰਥ 'ਬਹੁਤੇ' ਨਹੀਂ ਹੈ; ਮਹਿਲਾ ਕਿਸਾਨਾਂ ਨੂੰ ਦਿੱਤੇ ਕਰਜ਼ਿਆਂ ਦੀ ਗਿਣਤੀ ਨਹੀਂ ਦੱਸੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "The branch did not give a single farm loan to a male farmer last year.",
          "पिछले वर्ष शाखा ने किसी भी पुरुष किसान को एक भी कृषि ऋण नहीं दिया।",
          "ਪਿਛਲੇ ਸਾਲ ਸ਼ਾਖਾ ਨੇ ਕਿਸੇ ਵੀ ਪੁਰਸ਼ ਕਿਸਾਨ ਨੂੰ ਇੱਕ ਵੀ ਖੇਤੀ ਕਰਜ਼ਾ ਨਹੀਂ ਦਿੱਤਾ।",
        ),
        follows: false,
        why: t(
          "Saying that some farm loans went to women farmers does not mean that none went to men.",
          "कुछ कृषि ऋण महिला किसानों को मिलने का अर्थ यह नहीं कि पुरुष किसानों को कोई ऋण नहीं मिला।",
          "ਕੁਝ ਖੇਤੀ ਕਰਜ਼ੇ ਮਹਿਲਾ ਕਿਸਾਨਾਂ ਨੂੰ ਮਿਲਣ ਦਾ ਅਰਥ ਇਹ ਨਹੀਂ ਕਿ ਪੁਰਸ਼ ਕਿਸਾਨਾਂ ਨੂੰ ਕੋਈ ਕਰਜ਼ਾ ਨਹੀਂ ਮਿਲਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL001-RANJI-CAPTAIN",
    ql: "STC-QL-001",
    difficulty: "MEDIUM",
    statement: t(
      "Punjab scored 320 runs in the first innings of a Ranji Trophy match, and the team's captain scored 80 of these runs.",
      "रणजी ट्रॉफ़ी के एक मैच की पहली पारी में पंजाब ने 320 रन बनाए, जिनमें से 80 रन टीम के कप्तान ने बनाए।",
      "ਰਣਜੀ ਟਰਾਫ਼ੀ ਦੇ ਇੱਕ ਮੈਚ ਦੀ ਪਹਿਲੀ ਪਾਰੀ ਵਿੱਚ ਪੰਜਾਬ ਨੇ 320 ਦੌੜਾਂ ਬਣਾਈਆਂ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ 80 ਦੌੜਾਂ ਟੀਮ ਦੇ ਕਪਤਾਨ ਨੇ ਬਣਾਈਆਂ।",
    ),
    conclusions: [
      {
        text: t(
          "Punjab's captain scored one-fourth of the team's first-innings runs.",
          "पंजाब के कप्तान ने टीम की पहली पारी के एक-चौथाई रन बनाए।",
          "ਪੰਜਾਬ ਦੇ ਕਪਤਾਨ ਨੇ ਟੀਮ ਦੀ ਪਹਿਲੀ ਪਾਰੀ ਦੀਆਂ ਇੱਕ-ਚੌਥਾਈ ਦੌੜਾਂ ਬਣਾਈਆਂ।",
        ),
        follows: true,
        why: t(
          "80 runs out of 320 runs is one-fourth.",
          "320 रनों में से 80 रन एक-चौथाई होते हैं।",
          "320 ਦੌੜਾਂ ਵਿੱਚੋਂ 80 ਦੌੜਾਂ ਇੱਕ-ਚੌਥਾਈ ਹੁੰਦੀਆਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Punjab's first-innings total in the match was more than 300 runs.",
          "इस मैच में पंजाब की पहली पारी का कुल स्कोर 300 रन से अधिक था।",
          "ਇਸ ਮੈਚ ਵਿੱਚ ਪੰਜਾਬ ਦੀ ਪਹਿਲੀ ਪਾਰੀ ਦਾ ਕੁੱਲ ਸਕੋਰ 300 ਦੌੜਾਂ ਤੋਂ ਵੱਧ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The team scored 320 runs in the first innings, which is more than 300.",
          "टीम ने पहली पारी में 320 रन बनाए, जो 300 से अधिक हैं।",
          "ਟੀਮ ਨੇ ਪਹਿਲੀ ਪਾਰੀ ਵਿੱਚ 320 ਦੌੜਾਂ ਬਣਾਈਆਂ, ਜੋ 300 ਤੋਂ ਵੱਧ ਹਨ।",
        ),
      },
      {
        text: t(
          "Punjab's captain was the top scorer of the team's first innings.",
          "पंजाब का कप्तान टीम की पहली पारी में सबसे अधिक रन बनाने वाला खिलाड़ी था।",
          "ਪੰਜਾਬ ਦਾ ਕਪਤਾਨ ਟੀਮ ਦੀ ਪਹਿਲੀ ਪਾਰੀ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਦੌੜਾਂ ਬਣਾਉਣ ਵਾਲਾ ਖਿਡਾਰੀ ਸੀ।",
        ),
        follows: false,
        why: t(
          "Only the captain's score is given; with 240 other runs in the innings, another batter may have scored more than 80.",
          "केवल कप्तान के रन बताए गए हैं; पारी के बाकी 240 रनों में किसी दूसरे बल्लेबाज़ ने 80 से अधिक रन बनाए हो सकते हैं।",
          "ਸਿਰਫ਼ ਕਪਤਾਨ ਦੀਆਂ ਦੌੜਾਂ ਦੱਸੀਆਂ ਗਈਆਂ ਹਨ; ਪਾਰੀ ਦੀਆਂ ਬਾਕੀ 240 ਦੌੜਾਂ ਵਿੱਚ ਕਿਸੇ ਹੋਰ ਬੱਲੇਬਾਜ਼ ਨੇ 80 ਤੋਂ ਵੱਧ ਦੌੜਾਂ ਬਣਾਈਆਂ ਹੋ ਸਕਦੀਆਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Punjab won the Ranji Trophy match.",
          "पंजाब ने रणजी ट्रॉफ़ी का वह मैच जीत लिया।",
          "ਪੰਜਾਬ ਨੇ ਰਣਜੀ ਟਰਾਫ਼ੀ ਦਾ ਉਹ ਮੈਚ ਜਿੱਤ ਲਿਆ।",
        ),
        follows: false,
        why: t(
          "The statement gives only the first-innings score; the result of the match is not given.",
          "कथन में केवल पहली पारी का स्कोर दिया गया है; मैच का नतीजा नहीं बताया गया।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਪਹਿਲੀ ਪਾਰੀ ਦਾ ਸਕੋਰ ਦਿੱਤਾ ਗਿਆ ਹੈ; ਮੈਚ ਦਾ ਨਤੀਜਾ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL001-BUS-FLEET",
    ql: "STC-QL-001",
    difficulty: "MEDIUM",
    statement: t(
      "Of the 200 buses at the Ludhiana depot of Punjab Roadways, 150 run on diesel and the rest are electric. The depot plans to replace 30 more diesel buses with electric buses next year.",
      "पंजाब रोडवेज़ के लुधियाना डिपो की 200 बसों में से 150 डीज़ल से चलती हैं और बाकी बिजली से चलती हैं। डिपो की योजना अगले वर्ष 30 और डीज़ल बसों की जगह बिजली से चलने वाली बसें लाने की है।",
      "ਪੰਜਾਬ ਰੋਡਵੇਜ਼ ਦੇ ਲੁਧਿਆਣਾ ਡਿਪੂ ਦੀਆਂ 200 ਬੱਸਾਂ ਵਿੱਚੋਂ 150 ਡੀਜ਼ਲ ਨਾਲ ਚੱਲਦੀਆਂ ਹਨ ਅਤੇ ਬਾਕੀ ਬਿਜਲੀ ਨਾਲ ਚੱਲਦੀਆਂ ਹਨ। ਡਿਪੂ ਦੀ ਯੋਜਨਾ ਅਗਲੇ ਸਾਲ 30 ਹੋਰ ਡੀਜ਼ਲ ਬੱਸਾਂ ਦੀ ਥਾਂ ਬਿਜਲੀ ਨਾਲ ਚੱਲਣ ਵਾਲੀਆਂ ਬੱਸਾਂ ਲਿਆਉਣ ਦੀ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "At present, one-fourth of the buses at the Ludhiana depot are electric.",
          "इस समय लुधियाना डिपो की एक-चौथाई बसें बिजली से चलती हैं।",
          "ਇਸ ਵੇਲੇ ਲੁਧਿਆਣਾ ਡਿਪੂ ਦੀਆਂ ਇੱਕ-ਚੌਥਾਈ ਬੱਸਾਂ ਬਿਜਲੀ ਨਾਲ ਚੱਲਦੀਆਂ ਹਨ।",
        ),
        follows: true,
        why: t(
          "200 minus 150 gives 50 electric buses, and 50 out of 200 is one-fourth.",
          "200 में से 150 घटाने पर 50 बिजली वाली बसें बचती हैं, और 200 में से 50 एक-चौथाई है।",
          "200 ਵਿੱਚੋਂ 150 ਘਟਾਉਣ ਤੇ 50 ਬਿਜਲੀ ਵਾਲੀਆਂ ਬੱਸਾਂ ਬਚਦੀਆਂ ਹਨ, ਅਤੇ 200 ਵਿੱਚੋਂ 50 ਇੱਕ-ਚੌਥਾਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "Most of the depot's buses run on diesel at present.",
          "इस समय डिपो की अधिकतर बसें डीज़ल से चलती हैं।",
          "ਇਸ ਵੇਲੇ ਡਿਪੂ ਦੀਆਂ ਬਹੁਤੀਆਂ ਬੱਸਾਂ ਡੀਜ਼ਲ ਨਾਲ ਚੱਲਦੀਆਂ ਹਨ।",
        ),
        follows: true,
        why: t(
          "150 of the 200 buses run on diesel, which is more than half.",
          "200 में से 150 बसें डीज़ल से चलती हैं, जो आधे से अधिक हैं।",
          "200 ਵਿੱਚੋਂ 150 ਬੱਸਾਂ ਡੀਜ਼ਲ ਨਾਲ ਚੱਲਦੀਆਂ ਹਨ, ਜੋ ਅੱਧੇ ਤੋਂ ਵੱਧ ਹਨ।",
        ),
      },
      {
        text: t(
          "The depot will certainly have 80 electric buses next year.",
          "अगले वर्ष डिपो के पास निश्चित रूप से 80 बिजली वाली बसें होंगी।",
          "ਅਗਲੇ ਸਾਲ ਡਿਪੂ ਕੋਲ ਯਕੀਨੀ ਤੌਰ ਤੇ 80 ਬਿਜਲੀ ਵਾਲੀਆਂ ਬੱਸਾਂ ਹੋਣਗੀਆਂ।",
        ),
        follows: false,
        why: t(
          "The replacement is only a plan, so next year's number of electric buses cannot be stated for certain.",
          "बसें बदलना अभी केवल योजना है, इसलिए अगले वर्ष बिजली वाली बसों की संख्या निश्चित रूप से नहीं बताई जा सकती।",
          "ਬੱਸਾਂ ਬਦਲਣਾ ਹਾਲੇ ਸਿਰਫ਼ ਯੋਜਨਾ ਹੈ, ਇਸ ਲਈ ਅਗਲੇ ਸਾਲ ਬਿਜਲੀ ਵਾਲੀਆਂ ਬੱਸਾਂ ਦੀ ਗਿਣਤੀ ਯਕੀਨ ਨਾਲ ਨਹੀਂ ਦੱਸੀ ਜਾ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "Next year, the depot will have more electric buses than diesel buses.",
          "अगले वर्ष डिपो में डीज़ल बसों से अधिक बिजली वाली बसें होंगी।",
          "ਅਗਲੇ ਸਾਲ ਡਿਪੂ ਵਿੱਚ ਡੀਜ਼ਲ ਬੱਸਾਂ ਨਾਲੋਂ ਵੱਧ ਬਿਜਲੀ ਵਾਲੀਆਂ ਬੱਸਾਂ ਹੋਣਗੀਆਂ।",
        ),
        follows: false,
        why: t(
          "Even if the plan is carried out, there would be 80 electric and 120 diesel buses, so electric buses would still be fewer.",
          "योजना पूरी होने पर भी 80 बिजली वाली और 120 डीज़ल बसें होंगी, यानी बिजली वाली बसें फिर भी कम रहेंगी।",
          "ਯੋਜਨਾ ਪੂਰੀ ਹੋਣ ਤੇ ਵੀ 80 ਬਿਜਲੀ ਵਾਲੀਆਂ ਅਤੇ 120 ਡੀਜ਼ਲ ਬੱਸਾਂ ਹੋਣਗੀਆਂ, ਭਾਵ ਬਿਜਲੀ ਵਾਲੀਆਂ ਬੱਸਾਂ ਫਿਰ ਵੀ ਘੱਟ ਰਹਿਣਗੀਆਂ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL001-GAS-BIOGAS",
    ql: "STC-QL-001",
    difficulty: "HARD",
    statement: t(
      "In Kheri village of Sangrur district, 600 of the 1,000 households have a cooking gas connection, and 300 of these 600 households also have a biogas plant.",
      "संगरूर ज़िले के खेड़ी गाँव के 1,000 परिवारों में से 600 के पास रसोई गैस कनेक्शन है, और इन 600 में से 300 परिवारों के पास बायोगैस संयंत्र भी है।",
      "ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਖੇੜੀ ਪਿੰਡ ਦੇ 1,000 ਪਰਿਵਾਰਾਂ ਵਿੱਚੋਂ 600 ਕੋਲ ਰਸੋਈ ਗੈਸ ਕੁਨੈਕਸ਼ਨ ਹੈ, ਅਤੇ ਇਨ੍ਹਾਂ 600 ਵਿੱਚੋਂ 300 ਪਰਿਵਾਰਾਂ ਕੋਲ ਬਾਇਓਗੈਸ ਪਲਾਂਟ ਵੀ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "Half of the households in Kheri that have a cooking gas connection also have a biogas plant.",
          "खेड़ी के जिन परिवारों के पास रसोई गैस कनेक्शन है, उनमें से आधों के पास बायोगैस संयंत्र भी है।",
          "ਖੇੜੀ ਦੇ ਜਿਨ੍ਹਾਂ ਪਰਿਵਾਰਾਂ ਕੋਲ ਰਸੋਈ ਗੈਸ ਕੁਨੈਕਸ਼ਨ ਹੈ, ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਅੱਧਿਆਂ ਕੋਲ ਬਾਇਓਗੈਸ ਪਲਾਂਟ ਵੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "300 out of the 600 households with a gas connection have a biogas plant, and 300 is half of 600.",
          "गैस कनेक्शन वाले 600 परिवारों में से 300 के पास बायोगैस संयंत्र है, और 300, 600 का आधा है।",
          "ਗੈਸ ਕੁਨੈਕਸ਼ਨ ਵਾਲੇ 600 ਪਰਿਵਾਰਾਂ ਵਿੱਚੋਂ 300 ਕੋਲ ਬਾਇਓਗੈਸ ਪਲਾਂਟ ਹੈ, ਅਤੇ 300, 600 ਦਾ ਅੱਧਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "At least 300 households in Kheri have a biogas plant.",
          "खेड़ी में कम से कम 300 परिवारों के पास बायोगैस संयंत्र है।",
          "ਖੇੜੀ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 300 ਪਰਿਵਾਰਾਂ ਕੋਲ ਬਾਇਓਗੈਸ ਪਲਾਂਟ ਹੈ।",
        ),
        follows: true,
        why: t(
          "300 gas-connection households have a biogas plant, and others may have one too, so the number is 300 or more.",
          "गैस कनेक्शन वाले 300 परिवारों के पास बायोगैस संयंत्र है, और दूसरों के पास भी हो सकता है, इसलिए संख्या 300 या उससे अधिक है।",
          "ਗੈਸ ਕੁਨੈਕਸ਼ਨ ਵਾਲੇ 300 ਪਰਿਵਾਰਾਂ ਕੋਲ ਬਾਇਓਗੈਸ ਪਲਾਂਟ ਹੈ, ਅਤੇ ਹੋਰਾਂ ਕੋਲ ਵੀ ਹੋ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਗਿਣਤੀ 300 ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "Exactly 300 households in Kheri have a biogas plant.",
          "खेड़ी में ठीक 300 परिवारों के पास बायोगैस संयंत्र है।",
          "ਖੇੜੀ ਵਿੱਚ ਠੀਕ 300 ਪਰਿਵਾਰਾਂ ਕੋਲ ਬਾਇਓਗੈਸ ਪਲਾਂਟ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Biogas plants are counted only among the 600 gas households; some of the other 400 households may also have one.",
          "बायोगैस संयंत्र केवल गैस कनेक्शन वाले 600 परिवारों में गिने गए हैं; बाकी 400 परिवारों में से भी कुछ के पास यह हो सकता है।",
          "ਬਾਇਓਗੈਸ ਪਲਾਂਟ ਸਿਰਫ਼ ਗੈਸ ਕੁਨੈਕਸ਼ਨ ਵਾਲੇ 600 ਪਰਿਵਾਰਾਂ ਵਿੱਚ ਗਿਣੇ ਗਏ ਹਨ; ਬਾਕੀ 400 ਪਰਿਵਾਰਾਂ ਵਿੱਚੋਂ ਵੀ ਕੁਝ ਕੋਲ ਇਹ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "400 households in Kheri cook only on firewood.",
          "खेड़ी में 400 परिवार केवल लकड़ी पर खाना पकाते हैं।",
          "ਖੇੜੀ ਵਿੱਚ 400 ਪਰਿਵਾਰ ਸਿਰਫ਼ ਲੱਕੜ ਉੱਤੇ ਖਾਣਾ ਪਕਾਉਂਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "We only know that 400 households have no gas connection; they may cook with biogas, kerosene or something else.",
          "हमें केवल इतना पता है कि 400 परिवारों के पास गैस कनेक्शन नहीं है; वे बायोगैस, मिट्टी के तेल या किसी और चीज़ से खाना पका सकते हैं।",
          "ਸਾਨੂੰ ਸਿਰਫ਼ ਇੰਨਾ ਪਤਾ ਹੈ ਕਿ 400 ਪਰਿਵਾਰਾਂ ਕੋਲ ਗੈਸ ਕੁਨੈਕਸ਼ਨ ਨਹੀਂ ਹੈ; ਉਹ ਬਾਇਓਗੈਸ, ਮਿੱਟੀ ਦੇ ਤੇਲ ਜਾਂ ਕਿਸੇ ਹੋਰ ਚੀਜ਼ ਨਾਲ ਖਾਣਾ ਪਕਾ ਸਕਦੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL001-SARPANCH-VOTES",
    ql: "STC-QL-001",
    difficulty: "HARD",
    statement: t(
      "In a sarpanch election in a village near Mansa, 2,000 of the 2,500 registered voters cast their votes. The winner got 1,100 votes, and the remaining votes were shared by the other two candidates.",
      "मानसा के पास एक गाँव में सरपंच चुनाव में 2,500 पंजीकृत मतदाताओं में से 2,000 ने मतदान किया। विजेता को 1,100 मत मिले और बाकी मत अन्य दो उम्मीदवारों में बँट गए।",
      "ਮਾਨਸਾ ਨੇੜੇ ਇੱਕ ਪਿੰਡ ਵਿੱਚ ਸਰਪੰਚ ਦੀ ਚੋਣ ਵਿੱਚ ਵੋਟਰ ਸੂਚੀ ਵਿੱਚ ਦਰਜ 2,500 ਵੋਟਰਾਂ ਵਿੱਚੋਂ 2,000 ਨੇ ਵੋਟ ਪਾਈ। ਜੇਤੂ ਨੂੰ 1,100 ਵੋਟਾਂ ਮਿਲੀਆਂ ਅਤੇ ਬਾਕੀ ਵੋਟਾਂ ਹੋਰ ਦੋ ਉਮੀਦਵਾਰਾਂ ਵਿੱਚ ਵੰਡੀਆਂ ਗਈਆਂ।",
    ),
    conclusions: [
      {
        text: t(
          "80 per cent of the registered voters of the village cast their votes.",
          "गाँव के 80 प्रतिशत पंजीकृत मतदाताओं ने मतदान किया।",
          "ਪਿੰਡ ਦੇ ਦਰਜ ਵੋਟਰਾਂ ਵਿੱਚੋਂ 80 ਪ੍ਰਤੀਸ਼ਤ ਨੇ ਵੋਟ ਪਾਈ।",
        ),
        follows: true,
        why: t(
          "2,000 out of 2,500 is 4 out of 5, which is 80 per cent.",
          "2,500 में से 2,000 का अर्थ है 5 में से 4, जो 80 प्रतिशत है।",
          "2,500 ਵਿੱਚੋਂ 2,000 ਦਾ ਅਰਥ ਹੈ 5 ਵਿੱਚੋਂ 4, ਜੋ 80 ਪ੍ਰਤੀਸ਼ਤ ਹੈ।",
        ),
      },
      {
        text: t(
          "The winner got more than half of the votes cast.",
          "विजेता को डाले गए मतों में से आधे से अधिक मत मिले।",
          "ਜੇਤੂ ਨੂੰ ਪਾਈਆਂ ਗਈਆਂ ਵੋਟਾਂ ਵਿੱਚੋਂ ਅੱਧੀਆਂ ਤੋਂ ਵੱਧ ਵੋਟਾਂ ਮਿਲੀਆਂ।",
        ),
        follows: true,
        why: t(
          "Half of the 2,000 votes cast is 1,000, and the winner got 1,100.",
          "डाले गए 2,000 मतों का आधा 1,000 है, और विजेता को 1,100 मत मिले।",
          "ਪਾਈਆਂ ਗਈਆਂ 2,000 ਵੋਟਾਂ ਦਾ ਅੱਧ 1,000 ਹੈ, ਅਤੇ ਜੇਤੂ ਨੂੰ 1,100 ਵੋਟਾਂ ਮਿਲੀਆਂ।",
        ),
      },
      {
        text: t(
          "More than half of the registered voters of the village voted for the winner.",
          "गाँव के आधे से अधिक पंजीकृत मतदाताओं ने विजेता को मत दिया।",
          "ਪਿੰਡ ਦੇ ਅੱਧੇ ਤੋਂ ਵੱਧ ਦਰਜ ਵੋਟਰਾਂ ਨੇ ਜੇਤੂ ਨੂੰ ਵੋਟ ਪਾਈ।",
        ),
        follows: false,
        why: t(
          "Half of the 2,500 registered voters is 1,250, and the winner got only 1,100 votes.",
          "2,500 पंजीकृत मतदाताओं का आधा 1,250 है, जबकि विजेता को केवल 1,100 मत मिले।",
          "2,500 ਦਰਜ ਵੋਟਰਾਂ ਦਾ ਅੱਧ 1,250 ਹੈ, ਜਦਕਿ ਜੇਤੂ ਨੂੰ ਸਿਰਫ਼ 1,100 ਵੋਟਾਂ ਮਿਲੀਆਂ।",
        ),
      },
      {
        text: t(
          "Each of the other two candidates got 450 votes.",
          "अन्य दो उम्मीदवारों में से प्रत्येक को 450 मत मिले।",
          "ਹੋਰ ਦੋ ਉਮੀਦਵਾਰਾਂ ਵਿੱਚੋਂ ਹਰੇਕ ਨੂੰ 450 ਵੋਟਾਂ ਮਿਲੀਆਂ।",
        ),
        follows: false,
        why: t(
          "Together they got 900 votes, but the statement does not say how these 900 votes were divided between them.",
          "दोनों को मिलाकर 900 मत मिले, पर कथन यह नहीं बताता कि ये 900 मत उनमें कैसे बँटे।",
          "ਦੋਵਾਂ ਨੂੰ ਮਿਲਾ ਕੇ 900 ਵੋਟਾਂ ਮਿਲੀਆਂ, ਪਰ ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਇਹ 900 ਵੋਟਾਂ ਉਨ੍ਹਾਂ ਵਿੱਚ ਕਿਵੇਂ ਵੰਡੀਆਂ ਗਈਆਂ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* STC-QL-002 What a person or body has said                          */
  /* ------------------------------------------------------------------ */
  {
    id: "STC2-QL002-DOCTOR-WALK",
    ql: "STC-QL-002",
    difficulty: "EASY",
    statement: t(
      "Dr. Harpreet Kaur, a doctor at the Civil Hospital, Barnala, said at a health camp that walking for 30 minutes every day helps to control blood sugar.",
      "बरनाला के सिविल अस्पताल में कार्यरत डॉ. हरप्रीत कौर ने एक स्वास्थ्य शिविर में कहा कि रोज़ 30 मिनट पैदल चलने से रक्त शर्करा को नियंत्रित रखने में मदद मिलती है।",
      "ਬਰਨਾਲਾ ਦੇ ਸਿਵਲ ਹਸਪਤਾਲ ਵਿੱਚ ਤਾਇਨਾਤ ਡਾ. ਹਰਪ੍ਰੀਤ ਕੌਰ ਨੇ ਇੱਕ ਸਿਹਤ ਕੈਂਪ ਵਿੱਚ ਕਿਹਾ ਕਿ ਰੋਜ਼ਾਨਾ 30 ਮਿੰਟ ਪੈਦਲ ਤੁਰਨ ਨਾਲ ਖ਼ੂਨ ਵਿੱਚ ਸ਼ੱਕਰ ਨੂੰ ਕਾਬੂ ਵਿੱਚ ਰੱਖਣ ਵਿੱਚ ਮਦਦ ਮਿਲਦੀ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "According to Dr. Harpreet Kaur, a daily 30-minute walk helps to control blood sugar.",
          "डॉ. हरप्रीत कौर के अनुसार रोज़ 30 मिनट की सैर रक्त शर्करा को नियंत्रित रखने में मदद करती है।",
          "ਡਾ. ਹਰਪ੍ਰੀਤ ਕੌਰ ਅਨੁਸਾਰ ਰੋਜ਼ਾਨਾ 30 ਮਿੰਟ ਦੀ ਸੈਰ ਖ਼ੂਨ ਵਿੱਚ ਸ਼ੱਕਰ ਨੂੰ ਕਾਬੂ ਵਿੱਚ ਰੱਖਣ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "This only repeats what the doctor said at the camp, so it follows.",
          "यह केवल वही दोहराता है जो डॉक्टर ने शिविर में कहा, इसलिए यह निकलता है।",
          "ਇਹ ਸਿਰਫ਼ ਉਹੀ ਦੁਹਰਾਉਂਦਾ ਹੈ ਜੋ ਡਾਕਟਰ ਨੇ ਕੈਂਪ ਵਿੱਚ ਕਿਹਾ, ਇਸ ਲਈ ਇਹ ਨਿਕਲਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Dr. Harpreet Kaur spoke about blood sugar at a health camp.",
          "डॉ. हरप्रीत कौर ने एक स्वास्थ्य शिविर में रक्त शर्करा के बारे में बात की।",
          "ਡਾ. ਹਰਪ੍ਰੀਤ ਕੌਰ ਨੇ ਇੱਕ ਸਿਹਤ ਕੈਂਪ ਵਿੱਚ ਖ਼ੂਨ ਵਿੱਚ ਸ਼ੱਕਰ ਬਾਰੇ ਗੱਲ ਕੀਤੀ।",
        ),
        follows: true,
        why: t(
          "The statement says the doctor gave this advice about blood sugar at a health camp.",
          "कथन में कहा गया है कि डॉक्टर ने रक्त शर्करा के बारे में यह सलाह एक स्वास्थ्य शिविर में दी।",
          "ਕਥਨ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ ਡਾਕਟਰ ਨੇ ਖ਼ੂਨ ਵਿੱਚ ਸ਼ੱਕਰ ਬਾਰੇ ਇਹ ਸਲਾਹ ਇੱਕ ਸਿਹਤ ਕੈਂਪ ਵਿੱਚ ਦਿੱਤੀ।",
        ),
      },
      {
        text: t(
          "Walking for 30 minutes every day cures diabetes.",
          "रोज़ 30 मिनट पैदल चलने से मधुमेह ठीक हो जाता है।",
          "ਰੋਜ਼ਾਨਾ 30 ਮਿੰਟ ਪੈਦਲ ਤੁਰਨ ਨਾਲ ਸ਼ੂਗਰ ਦੀ ਬਿਮਾਰੀ ਠੀਕ ਹੋ ਜਾਂਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The doctor said walking 'helps to control' blood sugar; nothing was said about curing diabetes.",
          "डॉक्टर ने कहा कि पैदल चलना रक्त शर्करा को 'नियंत्रित रखने में मदद' करता है; मधुमेह ठीक होने की कोई बात नहीं कही गई।",
          "ਡਾਕਟਰ ਨੇ ਕਿਹਾ ਕਿ ਤੁਰਨਾ ਖ਼ੂਨ ਵਿੱਚ ਸ਼ੱਕਰ ਨੂੰ 'ਕਾਬੂ ਵਿੱਚ ਰੱਖਣ ਵਿੱਚ ਮਦਦ' ਕਰਦਾ ਹੈ; ਸ਼ੂਗਰ ਦੀ ਬਿਮਾਰੀ ਠੀਕ ਹੋਣ ਦੀ ਕੋਈ ਗੱਲ ਨਹੀਂ ਕਹੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "Everyone who came to the health camp walks for 30 minutes daily.",
          "स्वास्थ्य शिविर में आया हर व्यक्ति रोज़ 30 मिनट पैदल चलता है।",
          "ਸਿਹਤ ਕੈਂਪ ਵਿੱਚ ਆਇਆ ਹਰ ਵਿਅਕਤੀ ਰੋਜ਼ਾਨਾ 30 ਮਿੰਟ ਪੈਦਲ ਤੁਰਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement gives only the doctor's advice; it does not tell us what the people at the camp actually do.",
          "कथन में केवल डॉक्टर की सलाह है; शिविर में आए लोग असल में क्या करते हैं, यह नहीं बताया गया।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਹੈ; ਕੈਂਪ ਵਿੱਚ ਆਏ ਲੋਕ ਅਸਲ ਵਿੱਚ ਕੀ ਕਰਦੇ ਹਨ, ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL002-HOCKEY-COACH",
    ql: "STC-QL-002",
    difficulty: "EASY",
    statement: t(
      "After Punjab lost the hockey final to Haryana in Jalandhar, the Punjab coach said that the team's forwards had missed too many easy chances.",
      "जालंधर में हॉकी के फ़ाइनल मुकाबले में हरियाणा से हारने के बाद पंजाब के कोच ने कहा कि टीम की अग्रिम पंक्ति के खिलाड़ियों ने बहुत से आसान मौके गँवा दिए।",
      "ਜਲੰਧਰ ਵਿੱਚ ਹਾਕੀ ਦੇ ਫ਼ਾਈਨਲ ਮੁਕਾਬਲੇ ਵਿੱਚ ਹਰਿਆਣਾ ਤੋਂ ਹਾਰਨ ਤੋਂ ਬਾਅਦ ਪੰਜਾਬ ਦੇ ਕੋਚ ਨੇ ਕਿਹਾ ਕਿ ਟੀਮ ਦੀ ਮੂਹਰਲੀ ਕਤਾਰ ਦੇ ਖਿਡਾਰੀਆਂ ਨੇ ਬਹੁਤ ਸਾਰੇ ਸੌਖੇ ਮੌਕੇ ਗੁਆ ਦਿੱਤੇ।",
    ),
    conclusions: [
      {
        text: t(
          "Haryana won the hockey final played in Jalandhar.",
          "जालंधर में खेला गया हॉकी का फ़ाइनल मुकाबला हरियाणा ने जीता।",
          "ਜਲੰਧਰ ਵਿੱਚ ਖੇਡਿਆ ਗਿਆ ਹਾਕੀ ਦਾ ਫ਼ਾਈਨਲ ਮੁਕਾਬਲਾ ਹਰਿਆਣਾ ਨੇ ਜਿੱਤਿਆ।",
        ),
        follows: true,
        why: t(
          "The statement says Punjab lost the final to Haryana, which means Haryana won it.",
          "कथन कहता है कि पंजाब फ़ाइनल में हरियाणा से हारा, यानी फ़ाइनल हरियाणा ने जीता।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਪੰਜਾਬ ਫ਼ਾਈਨਲ ਵਿੱਚ ਹਰਿਆਣਾ ਤੋਂ ਹਾਰਿਆ, ਭਾਵ ਫ਼ਾਈਨਲ ਹਰਿਆਣਾ ਨੇ ਜਿੱਤਿਆ।",
        ),
      },
      {
        text: t(
          "In the Punjab coach's view, the team's forwards missed many easy chances.",
          "पंजाब के कोच की राय में टीम की अग्रिम पंक्ति के खिलाड़ियों ने कई आसान मौके गँवाए।",
          "ਪੰਜਾਬ ਦੇ ਕੋਚ ਦੀ ਰਾਇ ਵਿੱਚ ਟੀਮ ਦੀ ਮੂਹਰਲੀ ਕਤਾਰ ਦੇ ਖਿਡਾਰੀਆਂ ਨੇ ਕਈ ਸੌਖੇ ਮੌਕੇ ਗੁਆਏ।",
        ),
        follows: true,
        why: t(
          "This is exactly what the Punjab coach said after the match.",
          "मैच के बाद पंजाब के कोच ने ठीक यही कहा था।",
          "ਮੈਚ ਤੋਂ ਬਾਅਦ ਪੰਜਾਬ ਦੇ ਕੋਚ ਨੇ ਠੀਕ ਇਹੀ ਕਿਹਾ ਸੀ।",
        ),
      },
      {
        text: t(
          "Punjab lost the final only because its forwards missed easy chances.",
          "पंजाब केवल इसलिए फ़ाइनल हारा क्योंकि उसकी अग्रिम पंक्ति के खिलाड़ियों ने आसान मौके गँवाए।",
          "ਪੰਜਾਬ ਸਿਰਫ਼ ਇਸ ਲਈ ਫ਼ਾਈਨਲ ਹਾਰਿਆ ਕਿਉਂਕਿ ਉਸ ਦੀ ਮੂਹਰਲੀ ਕਤਾਰ ਦੇ ਖਿਡਾਰੀਆਂ ਨੇ ਸੌਖੇ ਮੌਕੇ ਗੁਆਏ।",
        ),
        follows: false,
        why: t(
          "The coach only gave an opinion; the statement does not prove that this was the only reason for the defeat.",
          "कोच ने केवल अपनी राय दी; कथन से यह सिद्ध नहीं होता कि हार का यही एकमात्र कारण था।",
          "ਕੋਚ ਨੇ ਸਿਰਫ਼ ਆਪਣੀ ਰਾਇ ਦਿੱਤੀ; ਕਥਨ ਤੋਂ ਇਹ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ਹਾਰ ਦਾ ਇਹੀ ਇੱਕੋ-ਇੱਕ ਕਾਰਨ ਸੀ।",
        ),
      },
      {
        text: t(
          "The forwards will be dropped from the team for the next match.",
          "अगले मैच के लिए अग्रिम पंक्ति के खिलाड़ियों को टीम से बाहर कर दिया जाएगा।",
          "ਅਗਲੇ ਮੈਚ ਲਈ ਮੂਹਰਲੀ ਕਤਾਰ ਦੇ ਖਿਡਾਰੀਆਂ ਨੂੰ ਟੀਮ ਵਿੱਚੋਂ ਬਾਹਰ ਕਰ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Nothing is said about any action against the players; this is only a guess about the future.",
          "खिलाड़ियों पर किसी कार्रवाई की कोई बात नहीं कही गई; यह भविष्य के बारे में केवल एक अनुमान है।",
          "ਖਿਡਾਰੀਆਂ ਉੱਤੇ ਕਿਸੇ ਕਾਰਵਾਈ ਦੀ ਕੋਈ ਗੱਲ ਨਹੀਂ ਕਹੀ ਗਈ; ਇਹ ਭਵਿੱਖ ਬਾਰੇ ਸਿਰਫ਼ ਇੱਕ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL002-FLYOVER-NEWS",
    ql: "STC-QL-002",
    difficulty: "EASY",
    statement: t(
      "A newspaper report says that the new flyover on the Amritsar-Pathankot highway, built at a cost of 60 crore rupees, will be opened to traffic next week.",
      "एक समाचार पत्र की खबर के अनुसार अमृतसर-पठानकोट राजमार्ग पर 60 करोड़ रुपये की लागत से बना नया फ़्लाईओवर अगले सप्ताह यातायात के लिए खोल दिया जाएगा।",
      "ਇੱਕ ਅਖ਼ਬਾਰ ਦੀ ਖ਼ਬਰ ਅਨੁਸਾਰ ਅੰਮ੍ਰਿਤਸਰ-ਪਠਾਨਕੋਟ ਸ਼ਾਹਰਾਹ ਉੱਤੇ 60 ਕਰੋੜ ਰੁਪਏ ਦੀ ਲਾਗਤ ਨਾਲ ਬਣਿਆ ਨਵਾਂ ਫ਼ਲਾਈਓਵਰ ਅਗਲੇ ਹਫ਼ਤੇ ਆਵਾਜਾਈ ਲਈ ਖੋਲ੍ਹ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
    ),
    conclusions: [
      {
        text: t(
          "According to the newspaper, the new flyover will be opened to traffic next week.",
          "समाचार पत्र के अनुसार नया फ़्लाईओवर अगले सप्ताह यातायात के लिए खोल दिया जाएगा।",
          "ਅਖ਼ਬਾਰ ਅਨੁਸਾਰ ਨਵਾਂ ਫ਼ਲਾਈਓਵਰ ਅਗਲੇ ਹਫ਼ਤੇ ਆਵਾਜਾਈ ਲਈ ਖੋਲ੍ਹ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "This repeats what the newspaper report says.",
          "यह वही दोहराता है जो समाचार पत्र की खबर में कहा गया है।",
          "ਇਹ ਉਹੀ ਦੁਹਰਾਉਂਦਾ ਹੈ ਜੋ ਅਖ਼ਬਾਰ ਦੀ ਖ਼ਬਰ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ।",
        ),
      },
      {
        text: t(
          "The newspaper report gives the cost of the flyover as 60 crore rupees.",
          "समाचार पत्र की खबर में फ़्लाईओवर की लागत 60 करोड़ रुपये बताई गई है।",
          "ਅਖ਼ਬਾਰ ਦੀ ਖ਼ਬਰ ਵਿੱਚ ਫ਼ਲਾਈਓਵਰ ਦੀ ਲਾਗਤ 60 ਕਰੋੜ ਰੁਪਏ ਦੱਸੀ ਗਈ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The report mentions that the flyover was built at a cost of 60 crore rupees.",
          "खबर में लिखा है कि फ़्लाईओवर 60 करोड़ रुपये की लागत से बना है।",
          "ਖ਼ਬਰ ਵਿੱਚ ਲਿਖਿਆ ਹੈ ਕਿ ਫ਼ਲਾਈਓਵਰ 60 ਕਰੋੜ ਰੁਪਏ ਦੀ ਲਾਗਤ ਨਾਲ ਬਣਿਆ ਹੈ।",
        ),
      },
      {
        text: t(
          "Traffic jams on the Amritsar-Pathankot highway will end next week.",
          "अगले सप्ताह से अमृतसर-पठानकोट राजमार्ग पर जाम लगना बंद हो जाएगा।",
          "ਅਗਲੇ ਹਫ਼ਤੇ ਤੋਂ ਅੰਮ੍ਰਿਤਸਰ-ਪਠਾਨਕੋਟ ਸ਼ਾਹਰਾਹ ਉੱਤੇ ਜਾਮ ਲੱਗਣਾ ਬੰਦ ਹੋ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The report speaks only of the flyover opening; it says nothing about traffic jams ending.",
          "खबर केवल फ़्लाईओवर खुलने की बात करती है; जाम खत्म होने के बारे में कुछ नहीं कहती।",
          "ਖ਼ਬਰ ਸਿਰਫ਼ ਫ਼ਲਾਈਓਵਰ ਖੁੱਲ੍ਹਣ ਦੀ ਗੱਲ ਕਰਦੀ ਹੈ; ਜਾਮ ਖ਼ਤਮ ਹੋਣ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦੀ।",
        ),
      },
      {
        text: t(
          "The new flyover was built by a private company.",
          "नया फ़्लाईओवर एक निजी कंपनी ने बनाया था।",
          "ਨਵਾਂ ਫ਼ਲਾਈਓਵਰ ਇੱਕ ਨਿੱਜੀ ਕੰਪਨੀ ਨੇ ਬਣਾਇਆ ਸੀ।",
        ),
        follows: false,
        why: t(
          "The report does not say who built the flyover.",
          "खबर यह नहीं बताती कि फ़्लाईओवर किसने बनाया।",
          "ਖ਼ਬਰ ਇਹ ਨਹੀਂ ਦੱਸਦੀ ਕਿ ਫ਼ਲਾਈਓਵਰ ਕਿਸ ਨੇ ਬਣਾਇਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL002-COLLEGE-SURVEY",
    ql: "STC-QL-002",
    difficulty: "MEDIUM",
    statement: t(
      "A survey by a Chandigarh college found that 7 out of every 10 students it questioned use their mobile phones for more than four hours a day.",
      "चंडीगढ़ के एक कॉलेज के सर्वेक्षण में पाया गया कि जिन विद्यार्थियों से प्रश्न पूछे गए, उनमें से हर 10 में से 7 दिन में चार घंटे से अधिक मोबाइल फ़ोन चलाते हैं।",
      "ਚੰਡੀਗੜ੍ਹ ਦੇ ਇੱਕ ਕਾਲਜ ਦੇ ਸਰਵੇਖਣ ਵਿੱਚ ਪਤਾ ਲੱਗਾ ਕਿ ਜਿਨ੍ਹਾਂ ਵਿਦਿਆਰਥੀਆਂ ਤੋਂ ਸਵਾਲ ਪੁੱਛੇ ਗਏ, ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਹਰ 10 ਵਿੱਚੋਂ 7 ਦਿਨ ਵਿੱਚ ਚਾਰ ਘੰਟਿਆਂ ਤੋਂ ਵੱਧ ਮੋਬਾਈਲ ਫ਼ੋਨ ਵਰਤਦੇ ਹਨ।",
    ),
    conclusions: [
      {
        text: t(
          "According to the survey, most of the students questioned use their phones for more than four hours a day.",
          "सर्वेक्षण के अनुसार जिन विद्यार्थियों से प्रश्न पूछे गए, उनमें से अधिकतर दिन में चार घंटे से अधिक फ़ोन चलाते हैं।",
          "ਸਰਵੇਖਣ ਅਨੁਸਾਰ ਜਿਨ੍ਹਾਂ ਵਿਦਿਆਰਥੀਆਂ ਤੋਂ ਸਵਾਲ ਪੁੱਛੇ ਗਏ, ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਬਹੁਤੇ ਦਿਨ ਵਿੱਚ ਚਾਰ ਘੰਟਿਆਂ ਤੋਂ ਵੱਧ ਫ਼ੋਨ ਵਰਤਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "7 out of 10 is more than half, so the survey's finding covers most of the students it questioned.",
          "10 में से 7 आधे से अधिक हैं, इसलिए सर्वेक्षण का यह नतीजा पूछे गए अधिकतर विद्यार्थियों पर लागू होता है।",
          "10 ਵਿੱਚੋਂ 7 ਅੱਧੇ ਤੋਂ ਵੱਧ ਹਨ, ਇਸ ਲਈ ਸਰਵੇਖਣ ਦਾ ਇਹ ਨਤੀਜਾ ਪੁੱਛੇ ਗਏ ਬਹੁਤੇ ਵਿਦਿਆਰਥੀਆਂ ਉੱਤੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "As per the survey, 3 out of every 10 students questioned do not use their phones for more than four hours a day.",
          "सर्वेक्षण के अनुसार पूछे गए हर 10 में से 3 विद्यार्थी दिन में चार घंटे से अधिक फ़ोन नहीं चलाते।",
          "ਸਰਵੇਖਣ ਅਨੁਸਾਰ ਪੁੱਛੇ ਗਏ ਹਰ 10 ਵਿੱਚੋਂ 3 ਵਿਦਿਆਰਥੀ ਦਿਨ ਵਿੱਚ ਚਾਰ ਘੰਟਿਆਂ ਤੋਂ ਵੱਧ ਫ਼ੋਨ ਨਹੀਂ ਵਰਤਦੇ।",
        ),
        follows: true,
        why: t(
          "If 7 out of 10 use their phones for more than four hours, then, as per the survey, the other 3 out of 10 do not.",
          "यदि 10 में से 7 चार घंटे से अधिक फ़ोन चलाते हैं, तो सर्वेक्षण के अनुसार बाकी 10 में से 3 ऐसा नहीं करते।",
          "ਜੇ 10 ਵਿੱਚੋਂ 7 ਚਾਰ ਘੰਟਿਆਂ ਤੋਂ ਵੱਧ ਫ਼ੋਨ ਵਰਤਦੇ ਹਨ, ਤਾਂ ਸਰਵੇਖਣ ਅਨੁਸਾਰ ਬਾਕੀ 10 ਵਿੱਚੋਂ 3 ਅਜਿਹਾ ਨਹੀਂ ਕਰਦੇ।",
        ),
      },
      {
        text: t(
          "Seven out of ten college students in India use their phones for more than four hours a day.",
          "भारत के हर दस में से सात कॉलेज विद्यार्थी दिन में चार घंटे से अधिक फ़ोन चलाते हैं।",
          "ਭਾਰਤ ਦੇ ਹਰ ਦਸ ਵਿੱਚੋਂ ਸੱਤ ਕਾਲਜ ਵਿਦਿਆਰਥੀ ਦਿਨ ਵਿੱਚ ਚਾਰ ਘੰਟਿਆਂ ਤੋਂ ਵੱਧ ਫ਼ੋਨ ਵਰਤਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The survey covered only the students questioned by one Chandigarh college; it cannot be stretched to all students in India.",
          "सर्वेक्षण केवल चंडीगढ़ के एक कॉलेज द्वारा पूछे गए विद्यार्थियों पर था; इसे पूरे भारत के विद्यार्थियों पर लागू नहीं किया जा सकता।",
          "ਸਰਵੇਖਣ ਸਿਰਫ਼ ਚੰਡੀਗੜ੍ਹ ਦੇ ਇੱਕ ਕਾਲਜ ਵੱਲੋਂ ਪੁੱਛੇ ਗਏ ਵਿਦਿਆਰਥੀਆਂ ਉੱਤੇ ਸੀ; ਇਸ ਨੂੰ ਪੂਰੇ ਭਾਰਤ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਉੱਤੇ ਲਾਗੂ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Using a phone for more than four hours a day lowers students' marks.",
          "दिन में चार घंटे से अधिक फ़ोन चलाने से विद्यार्थियों के अंक कम हो जाते हैं।",
          "ਦਿਨ ਵਿੱਚ ਚਾਰ ਘੰਟਿਆਂ ਤੋਂ ਵੱਧ ਫ਼ੋਨ ਵਰਤਣ ਨਾਲ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਅੰਕ ਘਟ ਜਾਂਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The survey reports only how long students use their phones; it says nothing about their marks.",
          "सर्वेक्षण केवल फ़ोन चलाने के समय के बारे में बताता है; अंकों के बारे में कुछ नहीं कहता।",
          "ਸਰਵੇਖਣ ਸਿਰਫ਼ ਫ਼ੋਨ ਵਰਤਣ ਦੇ ਸਮੇਂ ਬਾਰੇ ਦੱਸਦਾ ਹੈ; ਅੰਕਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL002-MINISTER-TEACHERS",
    ql: "STC-QL-002",
    difficulty: "MEDIUM",
    statement: t(
      "The state Education Minister told the Assembly that 500 new teachers will be appointed in government schools before the new session begins in April.",
      "राज्य के शिक्षा मंत्री ने विधानसभा में कहा कि अप्रैल में नया सत्र शुरू होने से पहले सरकारी स्कूलों में 500 नए अध्यापक नियुक्त किए जाएँगे।",
      "ਰਾਜ ਦੇ ਸਿੱਖਿਆ ਮੰਤਰੀ ਨੇ ਵਿਧਾਨ ਸਭਾ ਵਿੱਚ ਕਿਹਾ ਕਿ ਅਪ੍ਰੈਲ ਵਿੱਚ ਨਵਾਂ ਸੈਸ਼ਨ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ 500 ਨਵੇਂ ਅਧਿਆਪਕ ਨਿਯੁਕਤ ਕੀਤੇ ਜਾਣਗੇ।",
    ),
    conclusions: [
      {
        text: t(
          "The Education Minister has told the Assembly that new teachers will be appointed in government schools.",
          "शिक्षा मंत्री ने विधानसभा में कहा है कि सरकारी स्कूलों में नए अध्यापक नियुक्त किए जाएँगे।",
          "ਸਿੱਖਿਆ ਮੰਤਰੀ ਨੇ ਵਿਧਾਨ ਸਭਾ ਵਿੱਚ ਕਿਹਾ ਹੈ ਕਿ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਨਵੇਂ ਅਧਿਆਪਕ ਨਿਯੁਕਤ ਕੀਤੇ ਜਾਣਗੇ।",
        ),
        follows: true,
        why: t(
          "The minister told the Assembly that 500 new teachers will be appointed in government schools, so this follows.",
          "मंत्री ने विधानसभा में कहा कि सरकारी स्कूलों में 500 नए अध्यापक नियुक्त होंगे, इसलिए यह निकलता है।",
          "ਮੰਤਰੀ ਨੇ ਵਿਧਾਨ ਸਭਾ ਵਿੱਚ ਕਿਹਾ ਕਿ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ 500 ਨਵੇਂ ਅਧਿਆਪਕ ਨਿਯੁਕਤ ਹੋਣਗੇ, ਇਸ ਲਈ ਇਹ ਨਿਕਲਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "All vacant teacher posts in government schools will be filled before April.",
          "अप्रैल से पहले सरकारी स्कूलों में अध्यापकों के सभी खाली पद भर दिए जाएँगे।",
          "ਅਪ੍ਰੈਲ ਤੋਂ ਪਹਿਲਾਂ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਅਧਿਆਪਕਾਂ ਦੀਆਂ ਸਾਰੀਆਂ ਖ਼ਾਲੀ ਅਸਾਮੀਆਂ ਭਰ ਦਿੱਤੀਆਂ ਜਾਣਗੀਆਂ।",
        ),
        follows: false,
        why: t(
          "The minister spoke of 500 teachers only; how many posts are vacant is not given.",
          "मंत्री ने केवल 500 अध्यापकों की बात की; कितने पद खाली हैं, यह नहीं बताया गया।",
          "ਮੰਤਰੀ ਨੇ ਸਿਰਫ਼ 500 ਅਧਿਆਪਕਾਂ ਦੀ ਗੱਲ ਕੀਤੀ; ਕਿੰਨੀਆਂ ਅਸਾਮੀਆਂ ਖ਼ਾਲੀ ਹਨ, ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "500 new teachers have already joined government schools in the state.",
          "राज्य के सरकारी स्कूलों में 500 नए अध्यापक पहले ही कार्यभार सँभाल चुके हैं।",
          "ਰਾਜ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ 500 ਨਵੇਂ ਅਧਿਆਪਕ ਪਹਿਲਾਂ ਹੀ ਆਪਣਾ ਕੰਮ ਸੰਭਾਲ ਚੁੱਕੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The minister said the teachers 'will be appointed', which is about the future, not something already done.",
          "मंत्री ने कहा कि अध्यापक 'नियुक्त किए जाएँगे', जो आगे होने वाली बात है, पहले हो चुकी बात नहीं।",
          "ਮੰਤਰੀ ਨੇ ਕਿਹਾ ਕਿ ਅਧਿਆਪਕ 'ਨਿਯੁਕਤ ਕੀਤੇ ਜਾਣਗੇ', ਜੋ ਅੱਗੇ ਹੋਣ ਵਾਲੀ ਗੱਲ ਹੈ, ਪਹਿਲਾਂ ਹੋ ਚੁੱਕੀ ਗੱਲ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Government schools in the state have fewer teachers than private schools.",
          "राज्य के सरकारी स्कूलों में निजी स्कूलों से कम अध्यापक हैं।",
          "ਰਾਜ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਨਿੱਜੀ ਸਕੂਲਾਂ ਨਾਲੋਂ ਘੱਟ ਅਧਿਆਪਕ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement makes no comparison with private schools.",
          "कथन में निजी स्कूलों से कोई तुलना नहीं की गई है।",
          "ਕਥਨ ਵਿੱਚ ਨਿੱਜੀ ਸਕੂਲਾਂ ਨਾਲ ਕੋਈ ਤੁਲਨਾ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL002-HIGH-COURT-DOGS",
    ql: "STC-QL-002",
    difficulty: "MEDIUM",
    statement: t(
      "During a hearing, the Punjab and Haryana High Court remarked that the problem of stray dogs in cities needs urgent attention from municipal bodies.",
      "एक सुनवाई के दौरान पंजाब एवं हरियाणा उच्च न्यायालय ने टिप्पणी की कि शहरों में आवारा कुत्तों की समस्या पर नगर निकायों को तुरंत ध्यान देने की ज़रूरत है।",
      "ਇੱਕ ਸੁਣਵਾਈ ਦੌਰਾਨ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਨੇ ਟਿੱਪਣੀ ਕੀਤੀ ਕਿ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਅਵਾਰਾ ਕੁੱਤਿਆਂ ਦੀ ਸਮੱਸਿਆ ਵੱਲ ਨਗਰ ਨਿਕਾਇਆਂ ਨੂੰ ਤੁਰੰਤ ਧਿਆਨ ਦੇਣ ਦੀ ਲੋੜ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "The High Court commented on the problem of stray dogs in cities during a hearing.",
          "उच्च न्यायालय ने एक सुनवाई के दौरान शहरों में आवारा कुत्तों की समस्या पर टिप्पणी की।",
          "ਹਾਈ ਕੋਰਟ ਨੇ ਇੱਕ ਸੁਣਵਾਈ ਦੌਰਾਨ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਅਵਾਰਾ ਕੁੱਤਿਆਂ ਦੀ ਸਮੱਸਿਆ ਉੱਤੇ ਟਿੱਪਣੀ ਕੀਤੀ।",
        ),
        follows: true,
        why: t(
          "The statement says the court made this remark about stray dogs during a hearing.",
          "कथन कहता है कि न्यायालय ने आवारा कुत्तों के बारे में यह टिप्पणी एक सुनवाई के दौरान की।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਅਦਾਲਤ ਨੇ ਅਵਾਰਾ ਕੁੱਤਿਆਂ ਬਾਰੇ ਇਹ ਟਿੱਪਣੀ ਇੱਕ ਸੁਣਵਾਈ ਦੌਰਾਨ ਕੀਤੀ।",
        ),
      },
      {
        text: t(
          "In the High Court's view, municipal bodies should act quickly on the stray dog problem.",
          "उच्च न्यायालय की राय में नगर निकायों को आवारा कुत्तों की समस्या पर जल्दी कदम उठाने चाहिए।",
          "ਹਾਈ ਕੋਰਟ ਦੀ ਰਾਇ ਵਿੱਚ ਨਗਰ ਨਿਕਾਇਆਂ ਨੂੰ ਅਵਾਰਾ ਕੁੱਤਿਆਂ ਦੀ ਸਮੱਸਿਆ ਉੱਤੇ ਛੇਤੀ ਕਦਮ ਚੁੱਕਣੇ ਚਾਹੀਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "The court said the problem needs urgent attention from municipal bodies, which is the same view.",
          "न्यायालय ने कहा कि इस समस्या पर नगर निकायों को तुरंत ध्यान देना चाहिए, जो यही राय है।",
          "ਅਦਾਲਤ ਨੇ ਕਿਹਾ ਕਿ ਇਸ ਸਮੱਸਿਆ ਵੱਲ ਨਗਰ ਨਿਕਾਇਆਂ ਨੂੰ ਤੁਰੰਤ ਧਿਆਨ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ, ਜੋ ਇਹੀ ਰਾਇ ਹੈ।",
        ),
      },
      {
        text: t(
          "The High Court has ordered municipal bodies to remove all stray dogs from cities.",
          "उच्च न्यायालय ने नगर निकायों को शहरों से सभी आवारा कुत्ते हटाने का आदेश दिया है।",
          "ਹਾਈ ਕੋਰਟ ਨੇ ਨਗਰ ਨਿਕਾਇਆਂ ਨੂੰ ਸ਼ਹਿਰਾਂ ਵਿੱਚੋਂ ਸਾਰੇ ਅਵਾਰਾ ਕੁੱਤੇ ਹਟਾਉਣ ਦਾ ਹੁਕਮ ਦਿੱਤਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The court only made a remark; no order, and no removal of all dogs, is mentioned.",
          "न्यायालय ने केवल टिप्पणी की; किसी आदेश या सभी कुत्ते हटाने की कोई बात नहीं कही गई।",
          "ਅਦਾਲਤ ਨੇ ਸਿਰਫ਼ ਟਿੱਪਣੀ ਕੀਤੀ; ਕਿਸੇ ਹੁਕਮ ਜਾਂ ਸਾਰੇ ਕੁੱਤੇ ਹਟਾਉਣ ਦੀ ਕੋਈ ਗੱਲ ਨਹੀਂ ਕਹੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "Municipal bodies have done nothing so far about stray dogs.",
          "नगर निकायों ने अब तक आवारा कुत्तों के बारे में कुछ भी नहीं किया है।",
          "ਨਗਰ ਨਿਕਾਇਆਂ ਨੇ ਹੁਣ ਤੱਕ ਅਵਾਰਾ ਕੁੱਤਿਆਂ ਬਾਰੇ ਕੁਝ ਵੀ ਨਹੀਂ ਕੀਤਾ।",
        ),
        follows: false,
        why: t(
          "The court said the problem needs urgent attention; it did not say that nothing has been done so far.",
          "न्यायालय ने कहा कि समस्या पर तुरंत ध्यान देने की ज़रूरत है; यह नहीं कहा कि अब तक कुछ नहीं किया गया।",
          "ਅਦਾਲਤ ਨੇ ਕਿਹਾ ਕਿ ਸਮੱਸਿਆ ਵੱਲ ਤੁਰੰਤ ਧਿਆਨ ਦੇਣ ਦੀ ਲੋੜ ਹੈ; ਇਹ ਨਹੀਂ ਕਿਹਾ ਕਿ ਹੁਣ ਤੱਕ ਕੁਝ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL002-RAIN-FORECAST",
    ql: "STC-QL-002",
    difficulty: "MEDIUM",
    statement: t(
      "The India Meteorological Department has said that moderate rain is likely in Ludhiana and Patiala districts during the next two days.",
      "भारत मौसम विज्ञान विभाग ने कहा है कि अगले दो दिनों में लुधियाना और पटियाला ज़िलों में मध्यम वर्षा होने की संभावना है।",
      "ਭਾਰਤ ਮੌਸਮ ਵਿਗਿਆਨ ਵਿਭਾਗ ਨੇ ਕਿਹਾ ਹੈ ਕਿ ਅਗਲੇ ਦੋ ਦਿਨਾਂ ਵਿੱਚ ਲੁਧਿਆਣਾ ਅਤੇ ਪਟਿਆਲਾ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਦਰਮਿਆਨੇ ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "According to the weather department, rain is likely in Patiala district in the next two days.",
          "मौसम विभाग के अनुसार अगले दो दिनों में पटियाला ज़िले में वर्षा होने की संभावना है।",
          "ਮੌਸਮ ਵਿਭਾਗ ਅਨੁਸਾਰ ਅਗਲੇ ਦੋ ਦਿਨਾਂ ਵਿੱਚ ਪਟਿਆਲਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Patiala is one of the two districts named in the department's forecast of likely rain.",
          "पटियाला उन दो ज़िलों में से एक है जिनमें विभाग ने वर्षा की संभावना बताई है।",
          "ਪਟਿਆਲਾ ਉਨ੍ਹਾਂ ਦੋ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਵਿਭਾਗ ਨੇ ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ ਦੱਸੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "It will certainly rain in Ludhiana during the next two days.",
          "अगले दो दिनों में लुधियाना में निश्चित रूप से वर्षा होगी।",
          "ਅਗਲੇ ਦੋ ਦਿਨਾਂ ਵਿੱਚ ਲੁਧਿਆਣਾ ਵਿੱਚ ਯਕੀਨੀ ਤੌਰ ਤੇ ਮੀਂਹ ਪਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The department said rain is 'likely', which is not the same as certain.",
          "विभाग ने वर्षा की 'संभावना' बताई है, जो निश्चित होने के बराबर नहीं है।",
          "ਵਿਭਾਗ ਨੇ ਮੀਂਹ ਦੀ 'ਸੰਭਾਵਨਾ' ਦੱਸੀ ਹੈ, ਜੋ ਯਕੀਨੀ ਹੋਣ ਦੇ ਬਰਾਬਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The weather department expects no rain in any other district of Punjab.",
          "मौसम विभाग को पंजाब के किसी और ज़िले में वर्षा की उम्मीद नहीं है।",
          "ਮੌਸਮ ਵਿਭਾਗ ਨੂੰ ਪੰਜਾਬ ਦੇ ਕਿਸੇ ਹੋਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਮੀਂਹ ਦੀ ਉਮੀਦ ਨਹੀਂ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The forecast names only two districts; it says nothing at all about the other districts.",
          "पूर्वानुमान में केवल दो ज़िलों के नाम हैं; बाकी ज़िलों के बारे में इसमें कुछ भी नहीं कहा गया।",
          "ਭਵਿੱਖਬਾਣੀ ਵਿੱਚ ਸਿਰਫ਼ ਦੋ ਜ਼ਿਲ੍ਹਿਆਂ ਦੇ ਨਾਂ ਹਨ; ਬਾਕੀ ਜ਼ਿਲ੍ਹਿਆਂ ਬਾਰੇ ਇਸ ਵਿੱਚ ਕੁਝ ਵੀ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "The weather department has advised farmers in Patiala to delay sowing.",
          "मौसम विभाग ने पटियाला के किसानों को बुआई टालने की सलाह दी है।",
          "ਮੌਸਮ ਵਿਭਾਗ ਨੇ ਪਟਿਆਲਾ ਦੇ ਕਿਸਾਨਾਂ ਨੂੰ ਬਿਜਾਈ ਟਾਲਣ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The department gave only a rain forecast; no advice to farmers is mentioned.",
          "विभाग ने केवल वर्षा का पूर्वानुमान दिया; किसानों को किसी सलाह का कोई ज़िक्र नहीं है।",
          "ਵਿਭਾਗ ਨੇ ਸਿਰਫ਼ ਮੀਂਹ ਦੀ ਭਵਿੱਖਬਾਣੀ ਕੀਤੀ; ਕਿਸਾਨਾਂ ਨੂੰ ਕਿਸੇ ਸਲਾਹ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL002-CANAL-COMMITTEE",
    ql: "STC-QL-002",
    difficulty: "HARD",
    statement: t(
      "A committee set up by the state government has reported that about 40 per cent of the canal water meant for tail-end villages is lost through seepage. It has recommended lining these canals with concrete.",
      "राज्य सरकार द्वारा गठित एक समिति ने अपनी रिपोर्ट में कहा है कि नहर के आखिरी छोर वाले गाँवों के लिए छोड़े गए पानी का लगभग 40 प्रतिशत रिसाव में बर्बाद हो जाता है। समिति ने इन नहरों को कंक्रीट से पक्का करने की सिफ़ारिश की है।",
      "ਰਾਜ ਸਰਕਾਰ ਵੱਲੋਂ ਬਣਾਈ ਇੱਕ ਕਮੇਟੀ ਨੇ ਆਪਣੀ ਰਿਪੋਰਟ ਵਿੱਚ ਕਿਹਾ ਹੈ ਕਿ ਨਹਿਰ ਦੇ ਆਖ਼ਰੀ ਸਿਰੇ ਵਾਲੇ ਪਿੰਡਾਂ ਲਈ ਛੱਡੇ ਪਾਣੀ ਦਾ ਲਗਭਗ 40 ਪ੍ਰਤੀਸ਼ਤ ਰਿਸਾਅ ਕਾਰਨ ਬਰਬਾਦ ਹੋ ਜਾਂਦਾ ਹੈ। ਕਮੇਟੀ ਨੇ ਇਨ੍ਹਾਂ ਨਹਿਰਾਂ ਨੂੰ ਕੰਕਰੀਟ ਨਾਲ ਪੱਕਾ ਕਰਨ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "The committee has suggested that these canals be lined with concrete.",
          "समिति ने इन नहरों को कंक्रीट से पक्का करने का सुझाव दिया है।",
          "ਕਮੇਟੀ ਨੇ ਇਨ੍ਹਾਂ ਨਹਿਰਾਂ ਨੂੰ ਕੰਕਰੀਟ ਨਾਲ ਪੱਕਾ ਕਰਨ ਦਾ ਸੁਝਾਅ ਦਿੱਤਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The statement says the committee has recommended lining these canals with concrete.",
          "कथन कहता है कि समिति ने इन नहरों को कंक्रीट से पक्का करने की सिफ़ारिश की है।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਕਮੇਟੀ ਨੇ ਇਨ੍ਹਾਂ ਨਹਿਰਾਂ ਨੂੰ ਕੰਕਰੀਟ ਨਾਲ ਪੱਕਾ ਕਰਨ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "According to the committee, less than half of the canal water meant for tail-end villages is lost through seepage.",
          "समिति के अनुसार आखिरी छोर वाले गाँवों के लिए छोड़े गए नहरी पानी का आधे से कम हिस्सा रिसाव में बर्बाद होता है।",
          "ਕਮੇਟੀ ਅਨੁਸਾਰ ਆਖ਼ਰੀ ਸਿਰੇ ਵਾਲੇ ਪਿੰਡਾਂ ਲਈ ਛੱਡੇ ਨਹਿਰੀ ਪਾਣੀ ਦਾ ਅੱਧੇ ਤੋਂ ਘੱਟ ਹਿੱਸਾ ਰਿਸਾਅ ਕਾਰਨ ਬਰਬਾਦ ਹੁੰਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The committee put the loss at about 40 per cent, which is less than half.",
          "समिति ने यह नुकसान लगभग 40 प्रतिशत बताया है, जो आधे से कम है।",
          "ਕਮੇਟੀ ਨੇ ਇਹ ਨੁਕਸਾਨ ਲਗਭਗ 40 ਪ੍ਰਤੀਸ਼ਤ ਦੱਸਿਆ ਹੈ, ਜੋ ਅੱਧੇ ਤੋਂ ਘੱਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "The state government has decided to line these canals with concrete.",
          "राज्य सरकार ने इन नहरों को कंक्रीट से पक्का करने का फ़ैसला कर लिया है।",
          "ਰਾਜ ਸਰਕਾਰ ਨੇ ਇਨ੍ਹਾਂ ਨਹਿਰਾਂ ਨੂੰ ਕੰਕਰੀਟ ਨਾਲ ਪੱਕਾ ਕਰਨ ਦਾ ਫ਼ੈਸਲਾ ਕਰ ਲਿਆ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Lining the canals is only the committee's recommendation; the statement does not say the government has accepted it.",
          "नहरें पक्की करना केवल समिति की सिफ़ारिश है; कथन यह नहीं कहता कि सरकार ने इसे मान लिया है।",
          "ਨਹਿਰਾਂ ਪੱਕੀਆਂ ਕਰਨਾ ਸਿਰਫ਼ ਕਮੇਟੀ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਹੈ; ਕਥਨ ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਸਰਕਾਰ ਨੇ ਇਸ ਨੂੰ ਮੰਨ ਲਿਆ ਹੈ।",
        ),
      },
      {
        text: t(
          "Tail-end villages receive 60 per cent of the canal water meant for them.",
          "आखिरी छोर वाले गाँवों को उनके लिए छोड़े गए नहरी पानी का 60 प्रतिशत मिलता है।",
          "ਆਖ਼ਰੀ ਸਿਰੇ ਵਾਲੇ ਪਿੰਡਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਲਈ ਛੱਡੇ ਨਹਿਰੀ ਪਾਣੀ ਦਾ 60 ਪ੍ਰਤੀਸ਼ਤ ਮਿਲਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The committee's figure is only approximate and covers seepage alone; water may be lost in other ways too, so the share received is not known.",
          "समिति का आँकड़ा केवल अनुमानित है और सिर्फ़ रिसाव का है; पानी दूसरे तरीकों से भी घट सकता है, इसलिए गाँवों तक पहुँचने वाला हिस्सा पता नहीं है।",
          "ਕਮੇਟੀ ਦਾ ਅੰਕੜਾ ਸਿਰਫ਼ ਅੰਦਾਜ਼ਨ ਹੈ ਅਤੇ ਸਿਰਫ਼ ਰਿਸਾਅ ਦਾ ਹੈ; ਪਾਣੀ ਹੋਰ ਤਰੀਕਿਆਂ ਨਾਲ ਵੀ ਘਟ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਪਿੰਡਾਂ ਤੱਕ ਪਹੁੰਚਣ ਵਾਲਾ ਹਿੱਸਾ ਪਤਾ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL002-BANK-CHAIRMAN",
    ql: "STC-QL-002",
    difficulty: "HARD",
    statement: t(
      "The chairman of a public sector bank told reporters in Mumbai that the bank's bad loans had fallen in the last quarter, and expressed the hope that they would fall further this year.",
      "सार्वजनिक क्षेत्र के एक बैंक के अध्यक्ष ने मुंबई में पत्रकारों से कहा कि पिछली तिमाही में बैंक के फँसे हुए कर्ज़ घटे हैं, और उम्मीद जताई कि इस वर्ष ये और घटेंगे।",
      "ਜਨਤਕ ਖੇਤਰ ਦੇ ਇੱਕ ਬੈਂਕ ਦੇ ਚੇਅਰਮੈਨ ਨੇ ਮੁੰਬਈ ਵਿੱਚ ਪੱਤਰਕਾਰਾਂ ਨੂੰ ਕਿਹਾ ਕਿ ਪਿਛਲੀ ਤਿਮਾਹੀ ਵਿੱਚ ਬੈਂਕ ਦੇ ਫਸੇ ਹੋਏ ਕਰਜ਼ੇ ਘਟੇ ਹਨ, ਅਤੇ ਉਮੀਦ ਜਤਾਈ ਕਿ ਇਸ ਸਾਲ ਇਹ ਹੋਰ ਘਟਣਗੇ।",
    ),
    conclusions: [
      {
        text: t(
          "The chairman said that the bank's bad loans had come down in the last quarter.",
          "अध्यक्ष ने कहा कि पिछली तिमाही में बैंक के फँसे हुए कर्ज़ कम हुए हैं।",
          "ਚੇਅਰਮੈਨ ਨੇ ਕਿਹਾ ਕਿ ਪਿਛਲੀ ਤਿਮਾਹੀ ਵਿੱਚ ਬੈਂਕ ਦੇ ਫਸੇ ਹੋਏ ਕਰਜ਼ੇ ਘਟੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "This is exactly what the chairman told reporters in Mumbai.",
          "अध्यक्ष ने मुंबई में पत्रकारों से ठीक यही कहा था।",
          "ਚੇਅਰਮੈਨ ਨੇ ਮੁੰਬਈ ਵਿੱਚ ਪੱਤਰਕਾਰਾਂ ਨੂੰ ਠੀਕ ਇਹੀ ਕਿਹਾ ਸੀ।",
        ),
      },
      {
        text: t(
          "The chairman hopes that the bank's bad loans will come down further this year.",
          "अध्यक्ष को उम्मीद है कि इस वर्ष बैंक के फँसे हुए कर्ज़ और कम होंगे।",
          "ਚੇਅਰਮੈਨ ਨੂੰ ਉਮੀਦ ਹੈ ਕਿ ਇਸ ਸਾਲ ਬੈਂਕ ਦੇ ਫਸੇ ਹੋਏ ਕਰਜ਼ੇ ਹੋਰ ਘਟਣਗੇ।",
        ),
        follows: true,
        why: t(
          "The chairman expressed exactly this hope, and the conclusion is only about that hope.",
          "अध्यक्ष ने ठीक यही उम्मीद जताई थी, और निष्कर्ष केवल उसी उम्मीद के बारे में है।",
          "ਚੇਅਰਮੈਨ ਨੇ ਠੀਕ ਇਹੀ ਉਮੀਦ ਜਤਾਈ ਸੀ, ਅਤੇ ਸਿੱਟਾ ਸਿਰਫ਼ ਉਸੇ ਉਮੀਦ ਬਾਰੇ ਹੈ।",
        ),
      },
      {
        text: t(
          "The bank's bad loans will certainly fall further this year.",
          "इस वर्ष बैंक के फँसे हुए कर्ज़ निश्चित रूप से और घटेंगे।",
          "ਇਸ ਸਾਲ ਬੈਂਕ ਦੇ ਫਸੇ ਹੋਏ ਕਰਜ਼ੇ ਯਕੀਨੀ ਤੌਰ ਤੇ ਹੋਰ ਘਟਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The chairman only expressed a hope; a hope does not make the future fall certain.",
          "अध्यक्ष ने केवल उम्मीद जताई है; उम्मीद से आगे की कमी निश्चित नहीं हो जाती।",
          "ਚੇਅਰਮੈਨ ਨੇ ਸਿਰਫ਼ ਉਮੀਦ ਜਤਾਈ ਹੈ; ਉਮੀਦ ਨਾਲ ਅੱਗੇ ਦੀ ਕਮੀ ਯਕੀਨੀ ਨਹੀਂ ਹੋ ਜਾਂਦੀ।",
        ),
      },
      {
        text: t(
          "The bank now has the lowest bad loans among all public sector banks.",
          "अब सभी सार्वजनिक क्षेत्र के बैंकों में इस बैंक के फँसे हुए कर्ज़ सबसे कम हैं।",
          "ਹੁਣ ਸਾਰੇ ਜਨਤਕ ਖੇਤਰ ਦੇ ਬੈਂਕਾਂ ਵਿੱਚੋਂ ਇਸ ਬੈਂਕ ਦੇ ਫਸੇ ਹੋਏ ਕਰਜ਼ੇ ਸਭ ਤੋਂ ਘੱਟ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The chairman spoke only about this bank's own loans; no comparison with other banks was made.",
          "अध्यक्ष ने केवल इसी बैंक के कर्ज़ों की बात की; दूसरे बैंकों से कोई तुलना नहीं की गई।",
          "ਚੇਅਰਮੈਨ ਨੇ ਸਿਰਫ਼ ਇਸੇ ਬੈਂਕ ਦੇ ਕਰਜ਼ਿਆਂ ਦੀ ਗੱਲ ਕੀਤੀ; ਹੋਰ ਬੈਂਕਾਂ ਨਾਲ ਕੋਈ ਤੁਲਨਾ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* STC-QL-003 Rules and conditions                                    */
  /* ------------------------------------------------------------------ */
  {
    id: "STC2-QL003-LIBRARY-FINE",
    ql: "STC-QL-003",
    difficulty: "EASY",
    statement: t(
      "A notice in the library of Government College, Hoshiarpur says that a fine of 5 rupees per day will be charged for every book returned after its due date.",
      "सरकारी कॉलेज, होशियारपुर के पुस्तकालय में लगी एक सूचना में लिखा है कि नियत तिथि के बाद लौटाई गई हर पुस्तक पर प्रतिदिन 5 रुपये जुर्माना लिया जाएगा।",
      "ਸਰਕਾਰੀ ਕਾਲਜ, ਹੁਸ਼ਿਆਰਪੁਰ ਦੇ ਪੁਸਤਕਾਲੇ ਵਿੱਚ ਲੱਗੀ ਇੱਕ ਸੂਚਨਾ ਵਿੱਚ ਲਿਖਿਆ ਹੈ ਕਿ ਮਿੱਥੀ ਤਾਰੀਖ਼ ਤੋਂ ਬਾਅਦ ਵਾਪਸ ਕੀਤੀ ਹਰ ਕਿਤਾਬ ਉੱਤੇ ਪ੍ਰਤੀ ਦਿਨ 5 ਰੁਪਏ ਜੁਰਮਾਨਾ ਲਿਆ ਜਾਵੇਗਾ।",
    ),
    conclusions: [
      {
        text: t(
          "A student who returns a book 4 days after its due date will be fined 20 rupees.",
          "जो विद्यार्थी कोई पुस्तक नियत तिथि के 4 दिन बाद लौटाएगा, उस पर 20 रुपये जुर्माना लगेगा।",
          "ਜਿਹੜਾ ਵਿਦਿਆਰਥੀ ਕੋਈ ਕਿਤਾਬ ਮਿੱਥੀ ਤਾਰੀਖ਼ ਤੋਂ 4 ਦਿਨ ਬਾਅਦ ਵਾਪਸ ਕਰੇਗਾ, ਉਸ ਨੂੰ 20 ਰੁਪਏ ਜੁਰਮਾਨਾ ਲੱਗੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The fine is 5 rupees for each day, and 5 rupees for 4 days comes to 20 rupees.",
          "जुर्माना हर दिन का 5 रुपये है, और 4 दिन का 5 रुपये के हिसाब से 20 रुपये बनता है।",
          "ਜੁਰਮਾਨਾ ਹਰ ਦਿਨ ਦਾ 5 ਰੁਪਏ ਹੈ, ਅਤੇ 4 ਦਿਨਾਂ ਦਾ 5 ਰੁਪਏ ਦੇ ਹਿਸਾਬ ਨਾਲ 20 ਰੁਪਏ ਬਣਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The longer a book is kept after its due date, the bigger the fine on it.",
          "कोई पुस्तक नियत तिथि के बाद जितनी देर रखी जाएगी, उस पर उतना ही अधिक जुर्माना लगेगा।",
          "ਕੋਈ ਕਿਤਾਬ ਮਿੱਥੀ ਤਾਰੀਖ਼ ਤੋਂ ਬਾਅਦ ਜਿੰਨੀ ਦੇਰ ਰੱਖੀ ਜਾਵੇਗੀ, ਉਸ ਉੱਤੇ ਓਨਾ ਹੀ ਵੱਧ ਜੁਰਮਾਨਾ ਲੱਗੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The fine is charged for every day of delay, so more days late means a bigger fine.",
          "जुर्माना देरी के हर दिन के लिए लगता है, इसलिए जितने अधिक दिन की देरी, उतना अधिक जुर्माना।",
          "ਜੁਰਮਾਨਾ ਦੇਰੀ ਦੇ ਹਰ ਦਿਨ ਲਈ ਲੱਗਦਾ ਹੈ, ਇਸ ਲਈ ਜਿੰਨੇ ਵੱਧ ਦਿਨ ਦੀ ਦੇਰੀ, ਓਨਾ ਵੱਧ ਜੁਰਮਾਨਾ।",
        ),
      },
      {
        text: t(
          "A student who loses a library book will be fined 5 rupees per day.",
          "जो विद्यार्थी पुस्तकालय की पुस्तक खो देगा, उस पर प्रतिदिन 5 रुपये जुर्माना लगेगा।",
          "ਜਿਹੜਾ ਵਿਦਿਆਰਥੀ ਪੁਸਤਕਾਲੇ ਦੀ ਕਿਤਾਬ ਗੁਆ ਦੇਵੇਗਾ, ਉਸ ਨੂੰ ਪ੍ਰਤੀ ਦਿਨ 5 ਰੁਪਏ ਜੁਰਮਾਨਾ ਲੱਗੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The notice is about books returned late; it says nothing about lost books.",
          "सूचना देर से लौटाई गई पुस्तकों के बारे में है; खोई हुई पुस्तकों के बारे में इसमें कुछ नहीं कहा गया।",
          "ਸੂਚਨਾ ਦੇਰ ਨਾਲ ਵਾਪਸ ਕੀਤੀਆਂ ਕਿਤਾਬਾਂ ਬਾਰੇ ਹੈ; ਗੁਆਚੀਆਂ ਕਿਤਾਬਾਂ ਬਾਰੇ ਇਸ ਵਿੱਚ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "Most students of the college return their library books late.",
          "कॉलेज के अधिकतर विद्यार्थी पुस्तकालय की पुस्तकें देर से लौटाते हैं।",
          "ਕਾਲਜ ਦੇ ਬਹੁਤੇ ਵਿਦਿਆਰਥੀ ਪੁਸਤਕਾਲੇ ਦੀਆਂ ਕਿਤਾਬਾਂ ਦੇਰ ਨਾਲ ਵਾਪਸ ਕਰਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The notice only states the fine; it gives no information about how many students return books late.",
          "सूचना में केवल जुर्माना बताया गया है; कितने विद्यार्थी देर से पुस्तकें लौटाते हैं, इसकी कोई जानकारी नहीं है।",
          "ਸੂਚਨਾ ਵਿੱਚ ਸਿਰਫ਼ ਜੁਰਮਾਨਾ ਦੱਸਿਆ ਗਿਆ ਹੈ; ਕਿੰਨੇ ਵਿਦਿਆਰਥੀ ਦੇਰ ਨਾਲ ਕਿਤਾਬਾਂ ਵਾਪਸ ਕਰਦੇ ਹਨ, ਇਸ ਦੀ ਕੋਈ ਜਾਣਕਾਰੀ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL003-HELMET-FINE",
    ql: "STC-QL-003",
    difficulty: "EASY",
    statement: t(
      "The Mohali traffic police have announced that two-wheeler riders found without a helmet will be fined 1,000 rupees on the spot.",
      "मोहाली यातायात पुलिस ने घोषणा की है कि बिना हेलमेट पाए जाने वाले दोपहिया वाहन चालकों पर मौके पर ही 1,000 रुपये जुर्माना लगाया जाएगा।",
      "ਮੋਹਾਲੀ ਟ੍ਰੈਫ਼ਿਕ ਪੁਲਿਸ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਬਿਨਾਂ ਹੈਲਮਟ ਫੜੇ ਜਾਣ ਵਾਲੇ ਦੋਪਹੀਆ ਵਾਹਨ ਚਾਲਕਾਂ ਨੂੰ ਮੌਕੇ ਉੱਤੇ ਹੀ 1,000 ਰੁਪਏ ਜੁਰਮਾਨਾ ਕੀਤਾ ਜਾਵੇਗਾ।",
    ),
    conclusions: [
      {
        text: t(
          "A motorcyclist found without a helmet in Mohali will have to pay a fine of 1,000 rupees.",
          "मोहाली में बिना हेलमेट पाए गए मोटरसाइकिल चालक को 1,000 रुपये जुर्माना भरना होगा।",
          "ਮੋਹਾਲੀ ਵਿੱਚ ਬਿਨਾਂ ਹੈਲਮਟ ਫੜੇ ਗਏ ਮੋਟਰਸਾਈਕਲ ਚਾਲਕ ਨੂੰ 1,000 ਰੁਪਏ ਜੁਰਮਾਨਾ ਭਰਨਾ ਪਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "A motorcycle is a two-wheeler, and the police have said such riders without a helmet will be fined 1,000 rupees.",
          "मोटरसाइकिल एक दोपहिया वाहन है, और पुलिस ने कहा है कि ऐसे बिना हेलमेट चालकों पर 1,000 रुपये जुर्माना लगेगा।",
          "ਮੋਟਰਸਾਈਕਲ ਇੱਕ ਦੋਪਹੀਆ ਵਾਹਨ ਹੈ, ਅਤੇ ਪੁਲਿਸ ਨੇ ਕਿਹਾ ਹੈ ਕਿ ਅਜਿਹੇ ਬਿਨਾਂ ਹੈਲਮਟ ਚਾਲਕਾਂ ਨੂੰ 1,000 ਰੁਪਏ ਜੁਰਮਾਨਾ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Car drivers in Mohali found without a seat belt will also be fined 1,000 rupees.",
          "मोहाली में बिना सीट बेल्ट पाए गए कार चालकों पर भी 1,000 रुपये जुर्माना लगेगा।",
          "ਮੋਹਾਲੀ ਵਿੱਚ ਬਿਨਾਂ ਸੀਟ ਬੈਲਟ ਫੜੇ ਗਏ ਕਾਰ ਚਾਲਕਾਂ ਨੂੰ ਵੀ 1,000 ਰੁਪਏ ਜੁਰਮਾਨਾ ਹੋਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The announcement covers only two-wheeler riders without a helmet; cars are not mentioned.",
          "घोषणा केवल बिना हेलमेट वाले दोपहिया चालकों के बारे में है; कारों का कोई ज़िक्र नहीं है।",
          "ਐਲਾਨ ਸਿਰਫ਼ ਬਿਨਾਂ ਹੈਲਮਟ ਵਾਲੇ ਦੋਪਹੀਆ ਚਾਲਕਾਂ ਬਾਰੇ ਹੈ; ਕਾਰਾਂ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Any two-wheeler rider fined in Mohali must have been riding without a helmet.",
          "मोहाली में जिस भी दोपहिया चालक पर जुर्माना लगा है, वह ज़रूर बिना हेलमेट चला रहा होगा।",
          "ਮੋਹਾਲੀ ਵਿੱਚ ਜਿਸ ਵੀ ਦੋਪਹੀਆ ਚਾਲਕ ਨੂੰ ਜੁਰਮਾਨਾ ਹੋਇਆ ਹੈ, ਉਹ ਜ਼ਰੂਰ ਬਿਨਾਂ ਹੈਲਮਟ ਚਲਾ ਰਿਹਾ ਹੋਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "A rider can be fined for other offences too; the notice only tells what happens to riders without a helmet.",
          "किसी चालक पर दूसरे नियम तोड़ने पर भी जुर्माना लग सकता है; घोषणा केवल बिना हेलमेट वालों के बारे में बताती है।",
          "ਕਿਸੇ ਚਾਲਕ ਨੂੰ ਹੋਰ ਨਿਯਮ ਤੋੜਨ ਤੇ ਵੀ ਜੁਰਮਾਨਾ ਹੋ ਸਕਦਾ ਹੈ; ਐਲਾਨ ਸਿਰਫ਼ ਬਿਨਾਂ ਹੈਲਮਟ ਵਾਲਿਆਂ ਬਾਰੇ ਦੱਸਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Many two-wheeler riders in Mohali do not wear helmets.",
          "मोहाली में बहुत से दोपहिया चालक हेलमेट नहीं पहनते।",
          "ਮੋਹਾਲੀ ਵਿੱਚ ਬਹੁਤ ਸਾਰੇ ਦੋਪਹੀਆ ਚਾਲਕ ਹੈਲਮਟ ਨਹੀਂ ਪਾਉਂਦੇ।",
        ),
        follows: false,
        why: t(
          "The announcement only states a fine; it gives no figure about how many riders go without a helmet.",
          "घोषणा में केवल जुर्माना बताया गया है; कितने चालक बिना हेलमेट चलते हैं, इसका कोई आँकड़ा नहीं है।",
          "ਐਲਾਨ ਵਿੱਚ ਸਿਰਫ਼ ਜੁਰਮਾਨਾ ਦੱਸਿਆ ਗਿਆ ਹੈ; ਕਿੰਨੇ ਚਾਲਕ ਬਿਨਾਂ ਹੈਲਮਟ ਚੱਲਦੇ ਹਨ, ਇਸ ਦਾ ਕੋਈ ਅੰਕੜਾ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL003-EXAM-ENTRY",
    ql: "STC-QL-003",
    difficulty: "EASY",
    statement: t(
      "The Punjab Public Service Commission has announced that no candidate will be allowed to enter the examination centre after 9:30 a.m. on the day of the test.",
      "पंजाब लोक सेवा आयोग ने घोषणा की है कि परीक्षा वाले दिन सुबह 9:30 बजे के बाद किसी भी उम्मीदवार को परीक्षा केंद्र में प्रवेश नहीं दिया जाएगा।",
      "ਪੰਜਾਬ ਲੋਕ ਸੇਵਾ ਕਮਿਸ਼ਨ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਪ੍ਰੀਖਿਆ ਵਾਲੇ ਦਿਨ ਸਵੇਰੇ 9:30 ਵਜੇ ਤੋਂ ਬਾਅਦ ਕਿਸੇ ਵੀ ਉਮੀਦਵਾਰ ਨੂੰ ਪ੍ਰੀਖਿਆ ਕੇਂਦਰ ਵਿੱਚ ਦਾਖ਼ਲ ਨਹੀਂ ਹੋਣ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
    ),
    conclusions: [
      {
        text: t(
          "A candidate who reaches the centre at 9:45 a.m. on the day of the test will not be allowed to enter.",
          "परीक्षा वाले दिन सुबह 9:45 बजे केंद्र पहुँचने वाले उम्मीदवार को प्रवेश नहीं मिलेगा।",
          "ਪ੍ਰੀਖਿਆ ਵਾਲੇ ਦਿਨ ਸਵੇਰੇ 9:45 ਵਜੇ ਕੇਂਦਰ ਪਹੁੰਚਣ ਵਾਲੇ ਉਮੀਦਵਾਰ ਨੂੰ ਦਾਖ਼ਲਾ ਨਹੀਂ ਮਿਲੇਗਾ।",
        ),
        follows: true,
        why: t(
          "9:45 a.m. is after 9:30 a.m., and no candidate is allowed in after that time.",
          "सुबह 9:45 बजे का समय 9:30 बजे के बाद का है, और उसके बाद किसी उम्मीदवार को प्रवेश नहीं मिलता।",
          "ਸਵੇਰੇ 9:45 ਵਜੇ ਦਾ ਸਮਾਂ 9:30 ਵਜੇ ਤੋਂ ਬਾਅਦ ਦਾ ਹੈ, ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਕਿਸੇ ਉਮੀਦਵਾਰ ਨੂੰ ਦਾਖ਼ਲਾ ਨਹੀਂ ਮਿਲਦਾ।",
        ),
      },
      {
        text: t(
          "To be allowed into the centre, a candidate must arrive by 9:30 a.m.",
          "केंद्र में प्रवेश पाने के लिए उम्मीदवार को सुबह 9:30 बजे तक पहुँचना ज़रूरी है।",
          "ਕੇਂਦਰ ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਲਈ ਉਮੀਦਵਾਰ ਦਾ ਸਵੇਰੇ 9:30 ਵਜੇ ਤੱਕ ਪਹੁੰਚਣਾ ਜ਼ਰੂਰੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Since nobody is let in after 9:30 a.m., reaching by that time is a must for entry.",
          "क्योंकि 9:30 बजे के बाद किसी को अंदर नहीं जाने दिया जाएगा, इसलिए प्रवेश के लिए उस समय तक पहुँचना ज़रूरी है।",
          "ਕਿਉਂਕਿ 9:30 ਵਜੇ ਤੋਂ ਬਾਅਦ ਕਿਸੇ ਨੂੰ ਅੰਦਰ ਨਹੀਂ ਜਾਣ ਦਿੱਤਾ ਜਾਵੇਗਾ, ਇਸ ਲਈ ਦਾਖ਼ਲੇ ਲਈ ਉਸ ਸਮੇਂ ਤੱਕ ਪਹੁੰਚਣਾ ਜ਼ਰੂਰੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every candidate who reaches the centre before 9:30 a.m. will surely be allowed to enter.",
          "सुबह 9:30 बजे से पहले केंद्र पहुँचने वाले हर उम्मीदवार को निश्चित रूप से प्रवेश मिल जाएगा।",
          "ਸਵੇਰੇ 9:30 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ ਕੇਂਦਰ ਪਹੁੰਚਣ ਵਾਲੇ ਹਰ ਉਮੀਦਵਾਰ ਨੂੰ ਯਕੀਨੀ ਤੌਰ ਤੇ ਦਾਖ਼ਲਾ ਮਿਲ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The notice only says who will be kept out after 9:30 a.m.; an early candidate may still be stopped for another reason, such as having no admit card.",
          "सूचना केवल यह बताती है कि 9:30 बजे के बाद किसे रोका जाएगा; समय से पहले आए उम्मीदवार को भी किसी और कारण से, जैसे प्रवेश पत्र न होने पर, रोका जा सकता है।",
          "ਸੂਚਨਾ ਸਿਰਫ਼ ਇਹ ਦੱਸਦੀ ਹੈ ਕਿ 9:30 ਵਜੇ ਤੋਂ ਬਾਅਦ ਕਿਸ ਨੂੰ ਰੋਕਿਆ ਜਾਵੇਗਾ; ਸਮੇਂ ਤੋਂ ਪਹਿਲਾਂ ਆਏ ਉਮੀਦਵਾਰ ਨੂੰ ਵੀ ਕਿਸੇ ਹੋਰ ਕਾਰਨ ਕਰਕੇ, ਜਿਵੇਂ ਦਾਖ਼ਲਾ ਪੱਤਰ ਨਾ ਹੋਣ ਤੇ, ਰੋਕਿਆ ਜਾ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The examination will begin at 9:30 a.m.",
          "परीक्षा सुबह 9:30 बजे शुरू होगी।",
          "ਪ੍ਰੀਖਿਆ ਸਵੇਰੇ 9:30 ਵਜੇ ਸ਼ੁਰੂ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The notice gives only the last time for entry, not the time at which the paper starts.",
          "सूचना में केवल प्रवेश का अंतिम समय दिया गया है, परीक्षा शुरू होने का समय नहीं।",
          "ਸੂਚਨਾ ਵਿੱਚ ਸਿਰਫ਼ ਦਾਖ਼ਲੇ ਦਾ ਆਖ਼ਰੀ ਸਮਾਂ ਦਿੱਤਾ ਗਿਆ ਹੈ, ਪ੍ਰੀਖਿਆ ਸ਼ੁਰੂ ਹੋਣ ਦਾ ਸਮਾਂ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL003-STATION-PARKING",
    ql: "STC-QL-003",
    difficulty: "MEDIUM",
    statement: t(
      "At the parking lot of Ludhiana railway station, cars are charged 30 rupees for the first two hours and 20 rupees for every hour after that.",
      "लुधियाना रेलवे स्टेशन की पार्किंग में कारों से पहले दो घंटों के 30 रुपये और उसके बाद हर घंटे के 20 रुपये लिए जाते हैं।",
      "ਲੁਧਿਆਣਾ ਰੇਲਵੇ ਸਟੇਸ਼ਨ ਦੀ ਪਾਰਕਿੰਗ ਵਿੱਚ ਕਾਰਾਂ ਤੋਂ ਪਹਿਲੇ ਦੋ ਘੰਟਿਆਂ ਦੇ 30 ਰੁਪਏ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਹਰ ਘੰਟੇ ਦੇ 20 ਰੁਪਏ ਲਏ ਜਾਂਦੇ ਹਨ।",
    ),
    conclusions: [
      {
        text: t(
          "Parking a car there for four hours costs 70 rupees.",
          "वहाँ कार चार घंटे खड़ी करने के 70 रुपये लगते हैं।",
          "ਉੱਥੇ ਕਾਰ ਚਾਰ ਘੰਟੇ ਖੜ੍ਹੀ ਕਰਨ ਦੇ 70 ਰੁਪਏ ਲੱਗਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "The first two hours cost 30 rupees and the next two hours cost 20 rupees each, so the total is 30 plus 40, that is 70 rupees.",
          "पहले दो घंटों के 30 रुपये और अगले दो घंटों के 20-20 रुपये, यानी कुल 30 और 40 मिलाकर 70 रुपये।",
          "ਪਹਿਲੇ ਦੋ ਘੰਟਿਆਂ ਦੇ 30 ਰੁਪਏ ਅਤੇ ਅਗਲੇ ਦੋ ਘੰਟਿਆਂ ਦੇ 20-20 ਰੁਪਏ, ਭਾਵ ਕੁੱਲ 30 ਅਤੇ 40 ਮਿਲਾ ਕੇ 70 ਰੁਪਏ।",
        ),
      },
      {
        text: t(
          "A car parked there for three hours is charged 50 rupees.",
          "वहाँ तीन घंटे खड़ी की गई कार के 50 रुपये लिए जाते हैं।",
          "ਉੱਥੇ ਤਿੰਨ ਘੰਟੇ ਖੜ੍ਹੀ ਕੀਤੀ ਕਾਰ ਦੇ 50 ਰੁਪਏ ਲਏ ਜਾਂਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "30 rupees for the first two hours plus 20 rupees for the third hour makes 50 rupees.",
          "पहले दो घंटों के 30 रुपये और तीसरे घंटे के 20 रुपये मिलाकर 50 रुपये होते हैं।",
          "ਪਹਿਲੇ ਦੋ ਘੰਟਿਆਂ ਦੇ 30 ਰੁਪਏ ਅਤੇ ਤੀਜੇ ਘੰਟੇ ਦੇ 20 ਰੁਪਏ ਮਿਲਾ ਕੇ 50 ਰੁਪਏ ਹੁੰਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Parking a car there for five hours costs 100 rupees.",
          "वहाँ कार पाँच घंटे खड़ी करने के 100 रुपये लगते हैं।",
          "ਉੱਥੇ ਕਾਰ ਪੰਜ ਘੰਟੇ ਖੜ੍ਹੀ ਕਰਨ ਦੇ 100 ਰੁਪਏ ਲੱਗਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Five hours cost 30 rupees for the first two hours plus 3 times 20 rupees, which is 90 rupees, not 100.",
          "पाँच घंटे के लिए पहले दो घंटों के 30 रुपये और 3 बार 20 रुपये लगेंगे, जो 90 रुपये हैं, 100 नहीं।",
          "ਪੰਜ ਘੰਟਿਆਂ ਲਈ ਪਹਿਲੇ ਦੋ ਘੰਟਿਆਂ ਦੇ 30 ਰੁਪਏ ਅਤੇ 3 ਵਾਰ 20 ਰੁਪਏ ਲੱਗਣਗੇ, ਜੋ 90 ਰੁਪਏ ਹਨ, 100 ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Two-wheelers can be parked there free of charge.",
          "वहाँ दोपहिया वाहन मुफ़्त में खड़े किए जा सकते हैं।",
          "ਉੱਥੇ ਦੋਪਹੀਆ ਵਾਹਨ ਮੁਫ਼ਤ ਖੜ੍ਹੇ ਕੀਤੇ ਜਾ ਸਕਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement gives charges only for cars; it says nothing about two-wheelers.",
          "कथन में केवल कारों का शुल्क दिया गया है; दोपहिया वाहनों के बारे में कुछ नहीं कहा गया।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਕਾਰਾਂ ਦੀ ਫ਼ੀਸ ਦਿੱਤੀ ਗਈ ਹੈ; ਦੋਪਹੀਆ ਵਾਹਨਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL003-CLUB-POOL",
    ql: "STC-QL-003",
    difficulty: "MEDIUM",
    statement: t(
      "A notice at a sports club in Patiala says that after 6 p.m. only members of the club may use its swimming pool.",
      "पटियाला के एक खेल क्लब की सूचना में लिखा है कि शाम 6 बजे के बाद केवल क्लब के सदस्य ही उसके तरणताल का उपयोग कर सकते हैं।",
      "ਪਟਿਆਲਾ ਦੇ ਇੱਕ ਖੇਡ ਕਲੱਬ ਦੀ ਸੂਚਨਾ ਵਿੱਚ ਲਿਖਿਆ ਹੈ ਕਿ ਸ਼ਾਮ 6 ਵਜੇ ਤੋਂ ਬਾਅਦ ਸਿਰਫ਼ ਕਲੱਬ ਦੇ ਮੈਂਬਰ ਹੀ ਉਸ ਦੇ ਤੈਰਾਕੀ ਤਲਾਅ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹਨ।",
    ),
    conclusions: [
      {
        text: t(
          "A person who is not a member of the club may not use its pool at 7 p.m.",
          "जो व्यक्ति क्लब का सदस्य नहीं है, वह शाम 7 बजे उसके तरणताल का उपयोग नहीं कर सकता।",
          "ਜਿਹੜਾ ਵਿਅਕਤੀ ਕਲੱਬ ਦਾ ਮੈਂਬਰ ਨਹੀਂ ਹੈ, ਉਹ ਸ਼ਾਮ 7 ਵਜੇ ਉਸ ਦੇ ਤੈਰਾਕੀ ਤਲਾਅ ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਕਰ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "7 p.m. is after 6 p.m., and after 6 p.m. only members may use the pool.",
          "शाम 7 बजे का समय 6 बजे के बाद का है, और 6 बजे के बाद केवल सदस्य ही तरणताल का उपयोग कर सकते हैं।",
          "ਸ਼ਾਮ 7 ਵਜੇ ਦਾ ਸਮਾਂ 6 ਵਜੇ ਤੋਂ ਬਾਅਦ ਦਾ ਹੈ, ਅਤੇ 6 ਵਜੇ ਤੋਂ ਬਾਅਦ ਸਿਰਫ਼ ਮੈਂਬਰ ਹੀ ਤਲਾਅ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Non-members are never allowed to use the club's pool.",
          "जो सदस्य नहीं हैं, उन्हें क्लब के तरणताल का उपयोग कभी नहीं करने दिया जाता।",
          "ਜੋ ਮੈਂਬਰ ਨਹੀਂ ਹਨ, ਉਨ੍ਹਾਂ ਨੂੰ ਕਲੱਬ ਦੇ ਤੈਰਾਕੀ ਤਲਾਅ ਦੀ ਵਰਤੋਂ ਕਦੇ ਨਹੀਂ ਕਰਨ ਦਿੱਤੀ ਜਾਂਦੀ।",
        ),
        follows: false,
        why: t(
          "The rule applies only after 6 p.m.; it says nothing about who may use the pool before that time.",
          "यह नियम केवल शाम 6 बजे के बाद लागू है; उससे पहले तरणताल कौन उपयोग कर सकता है, इसके बारे में कुछ नहीं कहा गया।",
          "ਇਹ ਨਿਯਮ ਸਿਰਫ਼ ਸ਼ਾਮ 6 ਵਜੇ ਤੋਂ ਬਾਅਦ ਲਾਗੂ ਹੈ; ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਤਲਾਅ ਕੌਣ ਵਰਤ ਸਕਦਾ ਹੈ, ਇਸ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "Every member of the club uses the pool after 6 p.m.",
          "क्लब का हर सदस्य शाम 6 बजे के बाद तरणताल का उपयोग करता है।",
          "ਕਲੱਬ ਦਾ ਹਰ ਮੈਂਬਰ ਸ਼ਾਮ 6 ਵਜੇ ਤੋਂ ਬਾਅਦ ਤੈਰਾਕੀ ਤਲਾਅ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The notice says members may use the pool, not that all of them actually do.",
          "सूचना कहती है कि सदस्य तरणताल का उपयोग कर सकते हैं, यह नहीं कि सभी सदस्य सच में ऐसा करते हैं।",
          "ਸੂਚਨਾ ਕਹਿੰਦੀ ਹੈ ਕਿ ਮੈਂਬਰ ਤਲਾਅ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹਨ, ਇਹ ਨਹੀਂ ਕਿ ਸਾਰੇ ਮੈਂਬਰ ਸੱਚਮੁੱਚ ਅਜਿਹਾ ਕਰਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Members have to pay an extra charge to use the pool.",
          "सदस्यों को तरणताल के उपयोग के लिए अलग से शुल्क देना पड़ता है।",
          "ਮੈਂਬਰਾਂ ਨੂੰ ਤਲਾਅ ਦੀ ਵਰਤੋਂ ਲਈ ਵੱਖਰੀ ਫ਼ੀਸ ਦੇਣੀ ਪੈਂਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The notice says nothing about any charge for using the pool.",
          "सूचना में तरणताल के उपयोग के किसी शुल्क की कोई बात नहीं है।",
          "ਸੂਚਨਾ ਵਿੱਚ ਤਲਾਅ ਦੀ ਵਰਤੋਂ ਲਈ ਕਿਸੇ ਫ਼ੀਸ ਦੀ ਕੋਈ ਗੱਲ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL003-DAM-FLOODGATES",
    ql: "STC-QL-003",
    difficulty: "MEDIUM",
    statement: t(
      "Whenever the water level of the Ranjit Sagar dam rises above 525 metres, its floodgates are opened.",
      "जब भी रणजीत सागर बाँध का जलस्तर 525 मीटर से ऊपर जाता है, उसके बाढ़ द्वार खोल दिए जाते हैं।",
      "ਜਦੋਂ ਵੀ ਰਣਜੀਤ ਸਾਗਰ ਡੈਮ ਦਾ ਪਾਣੀ ਦਾ ਪੱਧਰ 525 ਮੀਟਰ ਤੋਂ ਉੱਪਰ ਜਾਂਦਾ ਹੈ, ਉਸ ਦੇ ਫਲੱਡ ਗੇਟ ਖੋਲ੍ਹ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ।",
    ),
    conclusions: [
      {
        text: t(
          "If the dam's water level reaches 530 metres, its floodgates are opened.",
          "यदि बाँध का जलस्तर 530 मीटर तक पहुँच जाए, तो उसके बाढ़ द्वार खोल दिए जाते हैं।",
          "ਜੇ ਡੈਮ ਦਾ ਪਾਣੀ ਦਾ ਪੱਧਰ 530 ਮੀਟਰ ਤੱਕ ਪਹੁੰਚ ਜਾਵੇ, ਤਾਂ ਉਸ ਦੇ ਫਲੱਡ ਗੇਟ ਖੋਲ੍ਹ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "530 metres is above 525 metres, and the gates are opened whenever the level goes above 525 metres.",
          "530 मीटर, 525 मीटर से ऊपर है, और जलस्तर 525 मीटर से ऊपर जाते ही द्वार खोल दिए जाते हैं।",
          "530 ਮੀਟਰ, 525 ਮੀਟਰ ਤੋਂ ਉੱਪਰ ਹੈ, ਅਤੇ ਪੱਧਰ 525 ਮੀਟਰ ਤੋਂ ਉੱਪਰ ਜਾਂਦੇ ਹੀ ਗੇਟ ਖੋਲ੍ਹ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Each time the level goes above 525 metres, the dam's floodgates are opened.",
          "हर बार जब जलस्तर 525 मीटर से ऊपर जाता है, बाँध के बाढ़ द्वार खोले जाते हैं।",
          "ਹਰ ਵਾਰ ਜਦੋਂ ਪੱਧਰ 525 ਮੀਟਰ ਤੋਂ ਉੱਪਰ ਜਾਂਦਾ ਹੈ, ਡੈਮ ਦੇ ਫਲੱਡ ਗੇਟ ਖੋਲ੍ਹੇ ਜਾਂਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "'Whenever' means every time the level crosses 525 metres, so this is the same rule in other words.",
          "'जब भी' का अर्थ है हर बार जब जलस्तर 525 मीटर पार करे, इसलिए यह वही नियम दूसरे शब्दों में है।",
          "'ਜਦੋਂ ਵੀ' ਦਾ ਅਰਥ ਹੈ ਹਰ ਵਾਰ ਜਦੋਂ ਪੱਧਰ 525 ਮੀਟਰ ਪਾਰ ਕਰੇ, ਇਸ ਲਈ ਇਹ ਉਹੀ ਨਿਯਮ ਹੋਰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਹੈ।",
        ),
      },
      {
        text: t(
          "If the dam's floodgates are open, the water level must be above 525 metres.",
          "यदि बाँध के बाढ़ द्वार खुले हैं, तो जलस्तर ज़रूर 525 मीटर से ऊपर होगा।",
          "ਜੇ ਡੈਮ ਦੇ ਫਲੱਡ ਗੇਟ ਖੁੱਲ੍ਹੇ ਹਨ, ਤਾਂ ਪਾਣੀ ਦਾ ਪੱਧਰ ਜ਼ਰੂਰ 525 ਮੀਟਰ ਤੋਂ ਉੱਪਰ ਹੋਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The rule says when the gates are opened, but they may also be opened for other reasons, such as repairs or releasing water for canals.",
          "नियम बताता है कि द्वार कब खोले जाते हैं, पर वे दूसरे कारणों से भी, जैसे मरम्मत या नहरों के लिए पानी छोड़ने को, खोले जा सकते हैं।",
          "ਨਿਯਮ ਦੱਸਦਾ ਹੈ ਕਿ ਗੇਟ ਕਦੋਂ ਖੋਲ੍ਹੇ ਜਾਂਦੇ ਹਨ, ਪਰ ਉਹ ਹੋਰ ਕਾਰਨਾਂ ਕਰਕੇ ਵੀ, ਜਿਵੇਂ ਮੁਰੰਮਤ ਜਾਂ ਨਹਿਰਾਂ ਲਈ ਪਾਣੀ ਛੱਡਣ ਲਈ, ਖੋਲ੍ਹੇ ਜਾ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "When the water level is below 525 metres, the floodgates are never opened.",
          "जब जलस्तर 525 मीटर से नीचे हो, तब बाढ़ द्वार कभी नहीं खोले जाते।",
          "ਜਦੋਂ ਪਾਣੀ ਦਾ ਪੱਧਰ 525 ਮੀਟਰ ਤੋਂ ਹੇਠਾਂ ਹੋਵੇ, ਤਦ ਫਲੱਡ ਗੇਟ ਕਦੇ ਨਹੀਂ ਖੋਲ੍ਹੇ ਜਾਂਦੇ।",
        ),
        follows: false,
        why: t(
          "The rule tells what happens above 525 metres; it does not say the gates always stay shut at lower levels.",
          "नियम केवल यह बताता है कि 525 मीटर से ऊपर क्या होता है; यह नहीं कहता कि उससे नीचे द्वार हमेशा बंद रहते हैं।",
          "ਨਿਯਮ ਸਿਰਫ਼ ਇਹ ਦੱਸਦਾ ਹੈ ਕਿ 525 ਮੀਟਰ ਤੋਂ ਉੱਪਰ ਕੀ ਹੁੰਦਾ ਹੈ; ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਉਸ ਤੋਂ ਹੇਠਾਂ ਗੇਟ ਹਮੇਸ਼ਾ ਬੰਦ ਰਹਿੰਦੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL003-FEE-DEADLINE",
    ql: "STC-QL-003",
    difficulty: "MEDIUM",
    statement: t(
      "A letter issued by a school in Kapurthala says that unless the annual fee is deposited by 15 March, the student's name will be struck off the school rolls.",
      "कपूरथला के एक स्कूल द्वारा जारी पत्र में लिखा है कि यदि 15 मार्च तक वार्षिक शुल्क जमा नहीं किया गया, तो विद्यार्थी का नाम स्कूल से काट दिया जाएगा।",
      "ਕਪੂਰਥਲਾ ਦੇ ਇੱਕ ਸਕੂਲ ਵੱਲੋਂ ਜਾਰੀ ਪੱਤਰ ਵਿੱਚ ਲਿਖਿਆ ਹੈ ਕਿ ਜੇ 15 ਮਾਰਚ ਤੱਕ ਸਾਲਾਨਾ ਫ਼ੀਸ ਜਮ੍ਹਾਂ ਨਾ ਕਰਵਾਈ ਗਈ, ਤਾਂ ਵਿਦਿਆਰਥੀ ਦਾ ਨਾਂ ਸਕੂਲ ਵਿੱਚੋਂ ਕੱਟ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
    ),
    conclusions: [
      {
        text: t(
          "The name of a student whose annual fee is still unpaid on 16 March will be struck off.",
          "जिस विद्यार्थी का वार्षिक शुल्क 16 मार्च को भी जमा नहीं हुआ है, उसका नाम काट दिया जाएगा।",
          "ਜਿਸ ਵਿਦਿਆਰਥੀ ਦੀ ਸਾਲਾਨਾ ਫ਼ੀਸ 16 ਮਾਰਚ ਨੂੰ ਵੀ ਜਮ੍ਹਾਂ ਨਹੀਂ ਹੋਈ, ਉਸ ਦਾ ਨਾਂ ਕੱਟ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "A fee still unpaid on 16 March was not deposited by 15 March, and the letter says the name is struck off in that case.",
          "जो शुल्क 16 मार्च को भी जमा नहीं है, वह 15 मार्च तक जमा नहीं हुआ, और पत्र के अनुसार ऐसे में नाम काट दिया जाता है।",
          "ਜੋ ਫ਼ੀਸ 16 ਮਾਰਚ ਨੂੰ ਵੀ ਜਮ੍ਹਾਂ ਨਹੀਂ ਹੈ, ਉਹ 15 ਮਾਰਚ ਤੱਕ ਜਮ੍ਹਾਂ ਨਹੀਂ ਹੋਈ, ਅਤੇ ਪੱਤਰ ਅਨੁਸਾਰ ਅਜਿਹੇ ਵਿੱਚ ਨਾਂ ਕੱਟ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "To keep a student's name on the school rolls, the annual fee must be deposited by 15 March.",
          "विद्यार्थी का नाम स्कूल में बनाए रखने के लिए 15 मार्च तक वार्षिक शुल्क जमा करना ज़रूरी है।",
          "ਵਿਦਿਆਰਥੀ ਦਾ ਨਾਂ ਸਕੂਲ ਵਿੱਚ ਬਣਾਈ ਰੱਖਣ ਲਈ 15 ਮਾਰਚ ਤੱਕ ਸਾਲਾਨਾ ਫ਼ੀਸ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣਾ ਜ਼ਰੂਰੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "If the fee is not deposited by 15 March the name is struck off, so paying by that date is a must for staying on the rolls.",
          "यदि 15 मार्च तक शुल्क जमा नहीं हुआ तो नाम कट जाएगा, इसलिए नाम बनाए रखने के लिए उस तारीख तक शुल्क देना ज़रूरी है।",
          "ਜੇ 15 ਮਾਰਚ ਤੱਕ ਫ਼ੀਸ ਜਮ੍ਹਾਂ ਨਾ ਹੋਈ ਤਾਂ ਨਾਂ ਕੱਟਿਆ ਜਾਵੇਗਾ, ਇਸ ਲਈ ਨਾਂ ਬਣਾਈ ਰੱਖਣ ਲਈ ਉਸ ਤਾਰੀਖ਼ ਤੱਕ ਫ਼ੀਸ ਦੇਣੀ ਜ਼ਰੂਰੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "If a student's name has been struck off, the student must not have paid the fee by 15 March.",
          "यदि किसी विद्यार्थी का नाम कट गया है, तो उसने ज़रूर 15 मार्च तक शुल्क जमा नहीं किया होगा।",
          "ਜੇ ਕਿਸੇ ਵਿਦਿਆਰਥੀ ਦਾ ਨਾਂ ਕੱਟਿਆ ਗਿਆ ਹੈ, ਤਾਂ ਉਸ ਨੇ ਜ਼ਰੂਰ 15 ਮਾਰਚ ਤੱਕ ਫ਼ੀਸ ਜਮ੍ਹਾਂ ਨਹੀਂ ਕਰਵਾਈ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The letter gives one reason for striking off a name; a name may also be struck off for other reasons, such as long absence.",
          "पत्र नाम काटने का एक कारण बताता है; नाम दूसरे कारणों से भी, जैसे लंबी अनुपस्थिति पर, काटा जा सकता है।",
          "ਪੱਤਰ ਨਾਂ ਕੱਟਣ ਦਾ ਇੱਕ ਕਾਰਨ ਦੱਸਦਾ ਹੈ; ਨਾਂ ਹੋਰ ਕਾਰਨਾਂ ਕਰਕੇ ਵੀ, ਜਿਵੇਂ ਲੰਮੀ ਗ਼ੈਰਹਾਜ਼ਰੀ ਤੇ, ਕੱਟਿਆ ਜਾ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The school will charge a late fee on payments made after 15 March.",
          "15 मार्च के बाद शुल्क जमा करने पर स्कूल विलंब शुल्क लेगा।",
          "15 ਮਾਰਚ ਤੋਂ ਬਾਅਦ ਫ਼ੀਸ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਤੇ ਸਕੂਲ ਦੇਰੀ ਫ਼ੀਸ ਲਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The letter speaks of striking off names, not of any late fee.",
          "पत्र में नाम काटने की बात है, किसी विलंब शुल्क की नहीं।",
          "ਪੱਤਰ ਵਿੱਚ ਨਾਂ ਕੱਟਣ ਦੀ ਗੱਲ ਹੈ, ਕਿਸੇ ਦੇਰੀ ਫ਼ੀਸ ਦੀ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL003-SCHOLARSHIP-RULE",
    ql: "STC-QL-003",
    difficulty: "HARD",
    statement: t(
      "A state scholarship is given only to students whose family income is below 2.5 lakh rupees a year and who have scored at least 60 per cent marks in Class 12.",
      "राज्य की एक छात्रवृत्ति केवल उन्हीं विद्यार्थियों को दी जाती है जिनकी पारिवारिक आय 2.5 लाख रुपये वार्षिक से कम है और जिन्होंने बारहवीं कक्षा में कम से कम 60 प्रतिशत अंक प्राप्त किए हैं।",
      "ਰਾਜ ਦਾ ਇੱਕ ਵਜ਼ੀਫ਼ਾ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਦੀ ਪਰਿਵਾਰਕ ਆਮਦਨ 2.5 ਲੱਖ ਰੁਪਏ ਸਾਲਾਨਾ ਤੋਂ ਘੱਟ ਹੈ ਅਤੇ ਜਿਨ੍ਹਾਂ ਨੇ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 60 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ ਹਨ।",
    ),
    conclusions: [
      {
        text: t(
          "A student whose family earns 3 lakh rupees a year cannot get this scholarship.",
          "जिस विद्यार्थी के परिवार की वार्षिक आय 3 लाख रुपये है, उसे यह छात्रवृत्ति नहीं मिल सकती।",
          "ਜਿਸ ਵਿਦਿਆਰਥੀ ਦੇ ਪਰਿਵਾਰ ਦੀ ਸਾਲਾਨਾ ਆਮਦਨ 3 ਲੱਖ ਰੁਪਏ ਹੈ, ਉਸ ਨੂੰ ਇਹ ਵਜ਼ੀਫ਼ਾ ਨਹੀਂ ਮਿਲ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "3 lakh rupees is not below 2.5 lakh rupees, and the scholarship is given only below that income.",
          "3 लाख रुपये, 2.5 लाख रुपये से कम नहीं है, और छात्रवृत्ति केवल इससे कम आय वालों को ही मिलती है।",
          "3 ਲੱਖ ਰੁਪਏ, 2.5 ਲੱਖ ਰੁਪਏ ਤੋਂ ਘੱਟ ਨਹੀਂ ਹੈ, ਅਤੇ ਵਜ਼ੀਫ਼ਾ ਸਿਰਫ਼ ਇਸ ਤੋਂ ਘੱਟ ਆਮਦਨ ਵਾਲਿਆਂ ਨੂੰ ਹੀ ਮਿਲਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "A student who scored 55 per cent marks in Class 12 is not eligible for this scholarship.",
          "बारहवीं कक्षा में 55 प्रतिशत अंक पाने वाला विद्यार्थी इस छात्रवृत्ति का पात्र नहीं है।",
          "ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਵਿੱਚ 55 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਲੈਣ ਵਾਲਾ ਵਿਦਿਆਰਥੀ ਇਸ ਵਜ਼ੀਫ਼ੇ ਦਾ ਹੱਕਦਾਰ ਨਹੀਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "55 per cent is less than the 60 per cent marks that the rule asks for.",
          "55 प्रतिशत, नियम में माँगे गए 60 प्रतिशत अंकों से कम है।",
          "55 ਪ੍ਰਤੀਸ਼ਤ, ਨਿਯਮ ਵਿੱਚ ਮੰਗੇ ਗਏ 60 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕਾਂ ਤੋਂ ਘੱਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "A student with a family income of 2 lakh rupees and 65 per cent marks will surely get the scholarship.",
          "2 लाख रुपये पारिवारिक आय और 65 प्रतिशत अंकों वाले विद्यार्थी को यह छात्रवृत्ति निश्चित रूप से मिलेगी।",
          "2 ਲੱਖ ਰੁਪਏ ਪਰਿਵਾਰਕ ਆਮਦਨ ਅਤੇ 65 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕਾਂ ਵਾਲੇ ਵਿਦਿਆਰਥੀ ਨੂੰ ਇਹ ਵਜ਼ੀਫ਼ਾ ਯਕੀਨੀ ਤੌਰ ਤੇ ਮਿਲੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The word 'only' tells who alone can get it; meeting both conditions makes the student eligible but does not promise the scholarship.",
          "'केवल' शब्द बताता है कि यह किन्हें ही मिल सकती है; दोनों शर्तें पूरी करने से विद्यार्थी पात्र बनता है, पर छात्रवृत्ति मिलना पक्का नहीं होता।",
          "'ਸਿਰਫ਼' ਸ਼ਬਦ ਦੱਸਦਾ ਹੈ ਕਿ ਇਹ ਕਿਨ੍ਹਾਂ ਨੂੰ ਹੀ ਮਿਲ ਸਕਦਾ ਹੈ; ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਨ ਨਾਲ ਵਿਦਿਆਰਥੀ ਹੱਕਦਾਰ ਬਣਦਾ ਹੈ, ਪਰ ਵਜ਼ੀਫ਼ਾ ਮਿਲਣਾ ਪੱਕਾ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
      },
      {
        text: t(
          "Students of private schools cannot get this scholarship.",
          "निजी स्कूलों के विद्यार्थियों को यह छात्रवृत्ति नहीं मिल सकती।",
          "ਨਿੱਜੀ ਸਕੂਲਾਂ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਇਹ ਵਜ਼ੀਫ਼ਾ ਨਹੀਂ ਮਿਲ ਸਕਦਾ।",
        ),
        follows: false,
        why: t(
          "The rule sets conditions of family income and marks only; it says nothing about the type of school.",
          "नियम केवल पारिवारिक आय और अंकों की शर्तें रखता है; स्कूल के प्रकार के बारे में कुछ नहीं कहता।",
          "ਨਿਯਮ ਸਿਰਫ਼ ਪਰਿਵਾਰਕ ਆਮਦਨ ਅਤੇ ਅੰਕਾਂ ਦੀਆਂ ਸ਼ਰਤਾਂ ਰੱਖਦਾ ਹੈ; ਸਕੂਲ ਦੀ ਕਿਸਮ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL003-NURSING-ADMISSION",
    ql: "STC-QL-003",
    difficulty: "HARD",
    statement: t(
      "For admission to the nursing course at a government college in Faridkot, a candidate must be between 17 and 35 years of age on 31 December and must have passed Class 12 with science. Women candidates get a relaxation of 5 years in the upper age limit.",
      "फ़रीदकोट के एक सरकारी कॉलेज में नर्सिंग पाठ्यक्रम में प्रवेश के लिए 31 दिसंबर को उम्मीदवार की आयु 17 से 35 वर्ष के बीच होनी चाहिए और बारहवीं कक्षा विज्ञान विषयों के साथ उत्तीर्ण होनी चाहिए। महिला उम्मीदवारों को अधिकतम आयु सीमा में 5 वर्ष की छूट मिलती है।",
      "ਫ਼ਰੀਦਕੋਟ ਦੇ ਇੱਕ ਸਰਕਾਰੀ ਕਾਲਜ ਵਿੱਚ ਨਰਸਿੰਗ ਕੋਰਸ ਵਿੱਚ ਦਾਖ਼ਲੇ ਲਈ 31 ਦਸੰਬਰ ਨੂੰ ਉਮੀਦਵਾਰ ਦੀ ਉਮਰ 17 ਤੋਂ 35 ਸਾਲ ਦੇ ਵਿਚਕਾਰ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ ਅਤੇ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਵਿਗਿਆਨ ਵਿਸ਼ਿਆਂ ਨਾਲ ਪਾਸ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ। ਮਹਿਲਾ ਉਮੀਦਵਾਰਾਂ ਨੂੰ ਵੱਧ ਤੋਂ ਵੱਧ ਉਮਰ ਹੱਦ ਵਿੱਚ 5 ਸਾਲ ਦੀ ਛੋਟ ਮਿਲਦੀ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "A woman candidate aged 38 on 31 December is within the age limit for this course.",
          "31 दिसंबर को 38 वर्ष की महिला उम्मीदवार इस पाठ्यक्रम की आयु सीमा के भीतर है।",
          "31 ਦਸੰਬਰ ਨੂੰ 38 ਸਾਲ ਦੀ ਮਹਿਲਾ ਉਮੀਦਵਾਰ ਇਸ ਕੋਰਸ ਦੀ ਉਮਰ ਹੱਦ ਦੇ ਅੰਦਰ ਹੈ।",
        ),
        follows: true,
        why: t(
          "For women the upper limit is 35 plus 5, that is 40 years, and 38 is within it.",
          "महिलाओं के लिए अधिकतम आयु 35 और 5 मिलाकर 40 वर्ष है, और 38 वर्ष इसके भीतर है।",
          "ਮਹਿਲਾਵਾਂ ਲਈ ਵੱਧ ਤੋਂ ਵੱਧ ਉਮਰ 35 ਅਤੇ 5 ਮਿਲਾ ਕੇ 40 ਸਾਲ ਹੈ, ਅਤੇ 38 ਸਾਲ ਇਸ ਦੇ ਅੰਦਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "A male candidate aged 38 on 31 December cannot get admission to this course.",
          "31 दिसंबर को 38 वर्ष के पुरुष उम्मीदवार को इस पाठ्यक्रम में प्रवेश नहीं मिल सकता।",
          "31 ਦਸੰਬਰ ਨੂੰ 38 ਸਾਲ ਦੇ ਪੁਰਸ਼ ਉਮੀਦਵਾਰ ਨੂੰ ਇਸ ਕੋਰਸ ਵਿੱਚ ਦਾਖ਼ਲਾ ਨਹੀਂ ਮਿਲ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "The relaxation is only for women, so for men the upper limit stays at 35 years, and 38 is above it.",
          "छूट केवल महिलाओं के लिए है, इसलिए पुरुषों के लिए अधिकतम आयु 35 वर्ष ही रहती है, और 38 उससे अधिक है।",
          "ਛੋਟ ਸਿਰਫ਼ ਮਹਿਲਾਵਾਂ ਲਈ ਹੈ, ਇਸ ਲਈ ਪੁਰਸ਼ਾਂ ਲਈ ਵੱਧ ਤੋਂ ਵੱਧ ਉਮਰ 35 ਸਾਲ ਹੀ ਰਹਿੰਦੀ ਹੈ, ਅਤੇ 38 ਉਸ ਤੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "A woman candidate aged 16 on 31 December can get admission because of the relaxation.",
          "31 दिसंबर को 16 वर्ष की महिला उम्मीदवार को छूट के कारण प्रवेश मिल सकता है।",
          "31 ਦਸੰਬਰ ਨੂੰ 16 ਸਾਲ ਦੀ ਮਹਿਲਾ ਉਮੀਦਵਾਰ ਨੂੰ ਛੋਟ ਕਾਰਨ ਦਾਖ਼ਲਾ ਮਿਲ ਸਕਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The relaxation raises only the upper age limit; the lower limit of 17 years still applies to everyone.",
          "छूट केवल अधिकतम आयु सीमा बढ़ाती है; 17 वर्ष की न्यूनतम आयु सीमा सब पर लागू रहती है।",
          "ਛੋਟ ਸਿਰਫ਼ ਵੱਧ ਤੋਂ ਵੱਧ ਉਮਰ ਹੱਦ ਵਧਾਉਂਦੀ ਹੈ; 17 ਸਾਲ ਦੀ ਘੱਟੋ-ਘੱਟ ਉਮਰ ਹੱਦ ਸਭ ਉੱਤੇ ਲਾਗੂ ਰਹਿੰਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "A candidate aged 30 who passed Class 12 with commerce is eligible for admission.",
          "बारहवीं कक्षा वाणिज्य विषयों के साथ उत्तीर्ण 30 वर्ष का उम्मीदवार प्रवेश का पात्र है।",
          "ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਵਣਜ ਵਿਸ਼ਿਆਂ ਨਾਲ ਪਾਸ 30 ਸਾਲ ਦਾ ਉਮੀਦਵਾਰ ਦਾਖ਼ਲੇ ਦਾ ਹੱਕਦਾਰ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The candidate's age is fine, but the rule asks for Class 12 passed with science, not commerce.",
          "उम्मीदवार की आयु ठीक है, पर नियम बारहवीं कक्षा विज्ञान विषयों के साथ माँगता है, वाणिज्य के साथ नहीं।",
          "ਉਮੀਦਵਾਰ ਦੀ ਉਮਰ ਠੀਕ ਹੈ, ਪਰ ਨਿਯਮ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਵਿਗਿਆਨ ਵਿਸ਼ਿਆਂ ਨਾਲ ਮੰਗਦਾ ਹੈ, ਵਣਜ ਨਾਲ ਨਹੀਂ।",
        ),
      },
    ],
  },
];
