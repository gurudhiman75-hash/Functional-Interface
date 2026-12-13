/** Statement & Assumption exam-v2 bank A: STA-QL-001 (instructions, routes, facilities), STA-QL-002 (advice), STA-QL-003 (public notices); nine items each. */
import type { StaV2Item } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const STA_V2_BANK_A: readonly StaV2Item[] = [
  /* ------------------------------------------------------------------ */
  /* STA-QL-001 Instructions, routes and facilities                     */
  /* ------------------------------------------------------------------ */
  {
    id: "STA2-QL001-ONLINE-CLERK-FORM",
    ql: "STA-QL-001",
    difficulty: "EASY",
    statement: t(
      "The Punjab Subordinate Services Selection Board has announced that application forms for the post of clerk must be submitted online on its website; forms sent by post will not be accepted.",
      "पंजाब अधीनस्थ सेवा चयन बोर्ड ने घोषणा की है कि क्लर्क के पद के लिए आवेदन पत्र उसकी वेबसाइट पर ऑनलाइन जमा करने होंगे; डाक से भेजे गए आवेदन पत्र स्वीकार नहीं किए जाएँगे।",
      "ਪੰਜਾਬ ਅਧੀਨ ਸੇਵਾਵਾਂ ਚੋਣ ਬੋਰਡ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਕਲਰਕ ਦੀ ਅਸਾਮੀ ਲਈ ਅਰਜ਼ੀ ਫ਼ਾਰਮ ਉਸ ਦੀ ਵੈੱਬਸਾਈਟ ਤੇ ਆਨਲਾਈਨ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣੇ ਪੈਣਗੇ; ਡਾਕ ਰਾਹੀਂ ਭੇਜੇ ਅਰਜ਼ੀ ਫ਼ਾਰਮ ਸਵੀਕਾਰ ਨਹੀਂ ਕੀਤੇ ਜਾਣਗੇ।",
    ),
    assumptions: [
      {
        text: t(
          "The Board's website will work properly when candidates submit their forms.",
          "जब उम्मीदवार अपने आवेदन पत्र जमा करेंगे, तब बोर्ड की वेबसाइट ठीक से काम करेगी।",
          "ਜਦੋਂ ਉਮੀਦਵਾਰ ਆਪਣੇ ਅਰਜ਼ੀ ਫ਼ਾਰਮ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣਗੇ, ਉਦੋਂ ਬੋਰਡ ਦੀ ਵੈੱਬਸਾਈਟ ਠੀਕ ਤਰ੍ਹਾਂ ਕੰਮ ਕਰੇਗੀ।",
        ),
        implicit: true,
        why: t(
          "If the website did not work, telling candidates to apply on it would be pointless.",
          "अगर वेबसाइट काम ही न करे, तो उम्मीदवारों को उस पर आवेदन करने के लिए कहना बेकार होगा।",
          "ਜੇ ਵੈੱਬਸਾਈਟ ਕੰਮ ਹੀ ਨਾ ਕਰੇ, ਤਾਂ ਉਮੀਦਵਾਰਾਂ ਨੂੰ ਉਸ ਤੇ ਅਰਜ਼ੀ ਦੇਣ ਲਈ ਕਹਿਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Candidates are able to use the internet to fill in and submit the form.",
          "उम्मीदवार फ़ॉर्म भरने और जमा करने के लिए इंटरनेट का उपयोग कर सकते हैं।",
          "ਉਮੀਦਵਾਰ ਫ਼ਾਰਮ ਭਰਨ ਅਤੇ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਲਈ ਇੰਟਰਨੈੱਟ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The Board accepts forms only online, so it must believe that candidates can use the internet; otherwise nobody could apply.",
          "बोर्ड केवल ऑनलाइन फ़ॉर्म ले रहा है, इसलिए वह मानकर चलता है कि उम्मीदवार इंटरनेट चला सकते हैं; वरना कोई आवेदन ही नहीं कर पाएगा।",
          "ਬੋਰਡ ਸਿਰਫ਼ ਆਨਲਾਈਨ ਫ਼ਾਰਮ ਲੈ ਰਿਹਾ ਹੈ, ਇਸ ਲਈ ਉਹ ਮੰਨ ਕੇ ਚੱਲਦਾ ਹੈ ਕਿ ਉਮੀਦਵਾਰ ਇੰਟਰਨੈੱਟ ਵਰਤ ਸਕਦੇ ਹਨ; ਨਹੀਂ ਤਾਂ ਕੋਈ ਅਰਜ਼ੀ ਹੀ ਨਹੀਂ ਦੇ ਸਕੇਗਾ।",
        ),
      },
      {
        text: t(
          "Applying online is the best way to apply for any government job.",
          "किसी भी सरकारी नौकरी के लिए आवेदन करने का सबसे अच्छा तरीका ऑनलाइन आवेदन है।",
          "ਕਿਸੇ ਵੀ ਸਰਕਾਰੀ ਨੌਕਰੀ ਲਈ ਅਰਜ਼ੀ ਦੇਣ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਤਰੀਕਾ ਆਨਲਾਈਨ ਅਰਜ਼ੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The notice is only about the clerk forms of this Board; 'best way' for 'any government job' is an extreme claim it does not need.",
          "सूचना केवल इस बोर्ड के क्लर्क वाले फ़ॉर्म के बारे में है; 'किसी भी सरकारी नौकरी' के लिए 'सबसे अच्छा तरीका' बहुत बढ़ा-चढ़ाकर कही गई बात है।",
          "ਸੂਚਨਾ ਸਿਰਫ਼ ਇਸ ਬੋਰਡ ਦੇ ਕਲਰਕ ਵਾਲੇ ਫ਼ਾਰਮਾਂ ਬਾਰੇ ਹੈ; 'ਕਿਸੇ ਵੀ ਸਰਕਾਰੀ ਨੌਕਰੀ' ਲਈ 'ਸਭ ਤੋਂ ਵਧੀਆ ਤਰੀਕਾ' ਬਹੁਤ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Many forms sent by post were lost in earlier recruitments.",
          "पिछली भर्तियों में डाक से भेजे गए कई फ़ॉर्म खो गए थे।",
          "ਪਿਛਲੀਆਂ ਭਰਤੀਆਂ ਵਿੱਚ ਡਾਕ ਰਾਹੀਂ ਭੇਜੇ ਕਈ ਫ਼ਾਰਮ ਗੁਆਚ ਗਏ ਸਨ।",
        ),
        implicit: false,
        why: t(
          "The Board gives no reason for refusing postal forms; past losses are a guess about history that the notice does not need.",
          "बोर्ड ने डाक वाले फ़ॉर्म न लेने का कोई कारण नहीं बताया; पहले फ़ॉर्म खोने की बात पुरानी घटनाओं का अनुमान है, जिसकी इस सूचना को ज़रूरत नहीं।",
          "ਬੋਰਡ ਨੇ ਡਾਕ ਵਾਲੇ ਫ਼ਾਰਮ ਨਾ ਲੈਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਿਆ; ਪਹਿਲਾਂ ਫ਼ਾਰਮ ਗੁਆਚਣ ਦੀ ਗੱਲ ਪੁਰਾਣੀਆਂ ਘਟਨਾਵਾਂ ਦਾ ਅੰਦਾਜ਼ਾ ਹੈ, ਜਿਸ ਦੀ ਇਸ ਸੂਚਨਾ ਨੂੰ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL001-HOSPITAL-SIDE-GATE",
    ql: "STA-QL-001",
    difficulty: "EASY",
    statement: t(
      "Notice at the Civil Hospital, Bathinda: Because the main gate is under repair, patients and visitors are requested to use the side gate on Mall Road till Friday.",
      "सिविल अस्पताल, बठिंडा में सूचना: मुख्य द्वार की मरम्मत चल रही है, इसलिए मरीज़ों और आगंतुकों से अनुरोध है कि वे शुक्रवार तक माल रोड वाले साइड गेट का उपयोग करें।",
      "ਸਿਵਲ ਹਸਪਤਾਲ, ਬਠਿੰਡਾ ਵਿੱਚ ਸੂਚਨਾ: ਮੁੱਖ ਗੇਟ ਦੀ ਮੁਰੰਮਤ ਚੱਲ ਰਹੀ ਹੈ, ਇਸ ਲਈ ਮਰੀਜ਼ਾਂ ਅਤੇ ਮਿਲਣ ਆਉਣ ਵਾਲਿਆਂ ਨੂੰ ਬੇਨਤੀ ਹੈ ਕਿ ਉਹ ਸ਼ੁੱਕਰਵਾਰ ਤੱਕ ਮਾਲ ਰੋਡ ਵਾਲਾ ਸਾਈਡ ਗੇਟ ਵਰਤਣ।",
    ),
    assumptions: [
      {
        text: t(
          "The side gate on Mall Road is open and can be used by patients and visitors.",
          "माल रोड वाला साइड गेट खुला है और मरीज़ तथा आगंतुक उसका उपयोग कर सकते हैं।",
          "ਮਾਲ ਰੋਡ ਵਾਲਾ ਸਾਈਡ ਗੇਟ ਖੁੱਲ੍ਹਾ ਹੈ ਅਤੇ ਮਰੀਜ਼ ਤੇ ਮਿਲਣ ਆਉਣ ਵਾਲੇ ਉਸ ਨੂੰ ਵਰਤ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If the side gate were shut or blocked, asking people to use it would make no sense.",
          "अगर साइड गेट बंद या रुका हुआ हो, तो लोगों से उसका उपयोग करने को कहना बेमतलब होगा।",
          "ਜੇ ਸਾਈਡ ਗੇਟ ਬੰਦ ਜਾਂ ਰੁਕਿਆ ਹੋਵੇ, ਤਾਂ ਲੋਕਾਂ ਨੂੰ ਉਸ ਨੂੰ ਵਰਤਣ ਲਈ ਕਹਿਣਾ ਬੇਮਤਲਬ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "People coming to the hospital will follow the request to use the side gate.",
          "अस्पताल आने वाले लोग साइड गेट का उपयोग करने का अनुरोध मानेंगे।",
          "ਹਸਪਤਾਲ ਆਉਣ ਵਾਲੇ ਲੋਕ ਸਾਈਡ ਗੇਟ ਵਰਤਣ ਦੀ ਬੇਨਤੀ ਮੰਨਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "A request is made only when the hospital expects people to act on it; otherwise the notice would be useless.",
          "अनुरोध तभी किया जाता है जब अस्पताल को उम्मीद हो कि लोग उसे मानेंगे; नहीं तो सूचना बेकार होगी।",
          "ਬੇਨਤੀ ਤਾਂ ਹੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ ਜਦੋਂ ਹਸਪਤਾਲ ਨੂੰ ਉਮੀਦ ਹੋਵੇ ਕਿ ਲੋਕ ਉਸ ਨੂੰ ਮੰਨਣਗੇ; ਨਹੀਂ ਤਾਂ ਸੂਚਨਾ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "The side gate is wider than the main gate of the hospital.",
          "साइड गेट अस्पताल के मुख्य द्वार से अधिक चौड़ा है।",
          "ਸਾਈਡ ਗੇਟ ਹਸਪਤਾਲ ਦੇ ਮੁੱਖ ਗੇਟ ਨਾਲੋਂ ਵੱਧ ਚੌੜਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The notice does not compare the two gates; the side gate only has to be usable, not wider.",
          "सूचना दोनों गेटों की तुलना नहीं करती; साइड गेट का केवल उपयोग के लायक होना ज़रूरी है, चौड़ा होना नहीं।",
          "ਸੂਚਨਾ ਦੋਵਾਂ ਗੇਟਾਂ ਦੀ ਤੁਲਨਾ ਨਹੀਂ ਕਰਦੀ; ਸਾਈਡ ਗੇਟ ਦਾ ਸਿਰਫ਼ ਵਰਤਣ ਯੋਗ ਹੋਣਾ ਜ਼ਰੂਰੀ ਹੈ, ਚੌੜਾ ਹੋਣਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The main gate was damaged when a truck hit it.",
          "एक ट्रक की टक्कर से मुख्य द्वार टूट गया था।",
          "ਇੱਕ ਟਰੱਕ ਦੀ ਟੱਕਰ ਨਾਲ ਮੁੱਖ ਗੇਟ ਟੁੱਟ ਗਿਆ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "The notice says only that the main gate is under repair; how it got damaged is not needed for the request.",
          "सूचना केवल इतना कहती है कि मुख्य द्वार की मरम्मत हो रही है; वह कैसे टूटा, यह जानना अनुरोध के लिए ज़रूरी नहीं।",
          "ਸੂਚਨਾ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦੀ ਹੈ ਕਿ ਮੁੱਖ ਗੇਟ ਦੀ ਮੁਰੰਮਤ ਹੋ ਰਹੀ ਹੈ; ਉਹ ਕਿਵੇਂ ਟੁੱਟਿਆ, ਇਹ ਜਾਣਨਾ ਬੇਨਤੀ ਲਈ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL001-MUSEUM-APP-TICKETS",
    ql: "STA-QL-001",
    difficulty: "EASY",
    statement: t(
      "Visitors to the Virasat-e-Khalsa museum in Anandpur Sahib can now book their entry tickets through the museum's mobile app.",
      "आनंदपुर साहिब के विरासत-ए-खालसा संग्रहालय में आने वाले दर्शक अब संग्रहालय के मोबाइल ऐप से अपने प्रवेश टिकट बुक कर सकते हैं।",
      "ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਦੇ ਵਿਰਾਸਤ-ਏ-ਖ਼ਾਲਸਾ ਅਜਾਇਬ ਘਰ ਵਿੱਚ ਆਉਣ ਵਾਲੇ ਦਰਸ਼ਕ ਹੁਣ ਅਜਾਇਬ ਘਰ ਦੇ ਮੋਬਾਈਲ ਐਪ ਰਾਹੀਂ ਆਪਣੀਆਂ ਦਾਖ਼ਲਾ ਟਿਕਟਾਂ ਬੁੱਕ ਕਰ ਸਕਦੇ ਹਨ।",
    ),
    assumptions: [
      {
        text: t(
          "Many visitors are able to use a mobile app to book tickets.",
          "कई दर्शक टिकट बुक करने के लिए मोबाइल ऐप चला सकते हैं।",
          "ਕਈ ਦਰਸ਼ਕ ਟਿਕਟਾਂ ਬੁੱਕ ਕਰਨ ਲਈ ਮੋਬਾਈਲ ਐਪ ਚਲਾ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If no visitor could use the app, offering booking through it would serve no purpose.",
          "अगर कोई भी दर्शक ऐप न चला सके, तो उससे बुकिंग की सुविधा देने का कोई अर्थ नहीं रहेगा।",
          "ਜੇ ਕੋਈ ਵੀ ਦਰਸ਼ਕ ਐਪ ਨਾ ਚਲਾ ਸਕੇ, ਤਾਂ ਉਸ ਰਾਹੀਂ ਬੁਕਿੰਗ ਦੀ ਸਹੂਲਤ ਦੇਣ ਦਾ ਕੋਈ ਅਰਥ ਨਹੀਂ ਰਹੇਗਾ।",
        ),
      },
      {
        text: t(
          "The booking service on the museum's app works properly.",
          "संग्रहालय के ऐप पर बुकिंग की सुविधा ठीक से काम करती है।",
          "ਅਜਾਇਬ ਘਰ ਦੇ ਐਪ ਤੇ ਬੁਕਿੰਗ ਦੀ ਸਹੂਲਤ ਠੀਕ ਤਰ੍ਹਾਂ ਕੰਮ ਕਰਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "Telling visitors that they 'can book' through the app makes sense only if its booking actually works.",
          "दर्शकों से यह कहना कि वे ऐप से 'बुक कर सकते हैं' तभी सार्थक है जब उसकी बुकिंग सच में काम करे।",
          "ਦਰਸ਼ਕਾਂ ਨੂੰ ਇਹ ਕਹਿਣਾ ਕਿ ਉਹ ਐਪ ਰਾਹੀਂ 'ਬੁੱਕ ਕਰ ਸਕਦੇ ਹਨ' ਤਾਂ ਹੀ ਸਾਰਥਕ ਹੈ ਜੇ ਉਸ ਦੀ ਬੁਕਿੰਗ ਸੱਚਮੁੱਚ ਕੰਮ ਕਰੇ।",
        ),
      },
      {
        text: t(
          "The app is now the only way to buy an entry ticket for the museum.",
          "अब संग्रहालय का प्रवेश टिकट लेने का एकमात्र तरीका यह ऐप ही है।",
          "ਹੁਣ ਅਜਾਇਬ ਘਰ ਦੀ ਦਾਖ਼ਲਾ ਟਿਕਟ ਲੈਣ ਦਾ ਇੱਕੋ-ਇੱਕ ਤਰੀਕਾ ਇਹ ਐਪ ਹੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The word 'can' adds one more way to book; it does not say that the ticket counter has closed.",
          "'कर सकते हैं' शब्द बुकिंग का एक और तरीका बताते हैं; इनसे यह नहीं पता चलता कि टिकट खिड़की बंद हो गई है।",
          "'ਕਰ ਸਕਦੇ ਹਨ' ਸ਼ਬਦ ਬੁਕਿੰਗ ਦਾ ਇੱਕ ਹੋਰ ਤਰੀਕਾ ਦੱਸਦੇ ਹਨ; ਇਨ੍ਹਾਂ ਤੋਂ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਟਿਕਟ ਖਿੜਕੀ ਬੰਦ ਹੋ ਗਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "Long queues at the ticket counter had made visitors angry.",
          "टिकट खिड़की पर लंबी कतारों से दर्शक नाराज़ थे।",
          "ਟਿਕਟ ਖਿੜਕੀ ਤੇ ਲੰਮੀਆਂ ਕਤਾਰਾਂ ਕਾਰਨ ਦਰਸ਼ਕ ਨਾਰਾਜ਼ ਸਨ।",
        ),
        implicit: false,
        why: t(
          "The statement gives no reason for starting app booking; complaints about queues are past history it does not need.",
          "कथन ऐप बुकिंग शुरू करने का कोई कारण नहीं बताता; कतारों की शिकायत पुरानी बात है, जिसकी इसे ज़रूरत नहीं।",
          "ਕਥਨ ਐਪ ਬੁਕਿੰਗ ਸ਼ੁਰੂ ਕਰਨ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਦਾ; ਕਤਾਰਾਂ ਦੀ ਸ਼ਿਕਾਇਤ ਪੁਰਾਣੀ ਗੱਲ ਹੈ, ਜਿਸ ਦੀ ਇਸ ਨੂੰ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL001-MANDI-HELPLINE",
    ql: "STA-QL-001",
    difficulty: "MEDIUM",
    statement: t(
      "Deputy Commissioner, Sangrur: Farmers who face any problem while selling paddy in the mandis can call the district's toll-free helpline between 9 a.m. and 6 p.m.",
      "उपायुक्त, संगरूर: मंडियों में धान बेचते समय किसी भी समस्या का सामना करने वाले किसान सुबह 9 बजे से शाम 6 बजे के बीच ज़िले की निःशुल्क हेल्पलाइन पर फ़ोन कर सकते हैं।",
      "ਡਿਪਟੀ ਕਮਿਸ਼ਨਰ, ਸੰਗਰੂਰ: ਮੰਡੀਆਂ ਵਿੱਚ ਝੋਨਾ ਵੇਚਦੇ ਸਮੇਂ ਕਿਸੇ ਵੀ ਮੁਸ਼ਕਲ ਦਾ ਸਾਹਮਣਾ ਕਰਨ ਵਾਲੇ ਕਿਸਾਨ ਸਵੇਰੇ 9 ਵਜੇ ਤੋਂ ਸ਼ਾਮ 6 ਵਜੇ ਤੱਕ ਜ਼ਿਲ੍ਹੇ ਦੀ ਮੁਫ਼ਤ ਹੈਲਪਲਾਈਨ ਤੇ ਫ਼ੋਨ ਕਰ ਸਕਦੇ ਹਨ।",
    ),
    assumptions: [
      {
        text: t(
          "Calls to the helpline will be answered between 9 a.m. and 6 p.m.",
          "सुबह 9 बजे से शाम 6 बजे के बीच हेल्पलाइन पर आए फ़ोन उठाए जाएँगे।",
          "ਸਵੇਰੇ 9 ਵਜੇ ਤੋਂ ਸ਼ਾਮ 6 ਵਜੇ ਤੱਕ ਹੈਲਪਲਾਈਨ ਤੇ ਆਏ ਫ਼ੋਨ ਚੁੱਕੇ ਜਾਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "If nobody picked up the calls during these hours, asking farmers to call would be useless.",
          "अगर इन घंटों में कोई फ़ोन ही न उठाए, तो किसानों को फ़ोन करने के लिए कहना बेकार होगा।",
          "ਜੇ ਇਨ੍ਹਾਂ ਘੰਟਿਆਂ ਵਿੱਚ ਕੋਈ ਫ਼ੋਨ ਹੀ ਨਾ ਚੁੱਕੇ, ਤਾਂ ਕਿਸਾਨਾਂ ਨੂੰ ਫ਼ੋਨ ਕਰਨ ਲਈ ਕਹਿਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Some farmers may face problems while selling paddy in the mandis.",
          "कुछ किसानों को मंडियों में धान बेचते समय समस्याएँ आ सकती हैं।",
          "ਕੁਝ ਕਿਸਾਨਾਂ ਨੂੰ ਮੰਡੀਆਂ ਵਿੱਚ ਝੋਨਾ ਵੇਚਦੇ ਸਮੇਂ ਮੁਸ਼ਕਲਾਂ ਆ ਸਕਦੀਆਂ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "A helpline for mandi problems is set up only if such problems can arise; if they never could, it would be pointless.",
          "मंडी की समस्याओं के लिए हेल्पलाइन तभी बनाई जाती है जब ऐसी समस्याएँ आ सकती हों; अगर कभी आ ही न सकें, तो यह बेमतलब होगी।",
          "ਮੰਡੀ ਦੀਆਂ ਮੁਸ਼ਕਲਾਂ ਲਈ ਹੈਲਪਲਾਈਨ ਤਾਂ ਹੀ ਬਣਾਈ ਜਾਂਦੀ ਹੈ ਜੇ ਅਜਿਹੀਆਂ ਮੁਸ਼ਕਲਾਂ ਆ ਸਕਦੀਆਂ ਹੋਣ; ਜੇ ਕਦੇ ਆ ਹੀ ਨਾ ਸਕਣ, ਤਾਂ ਇਹ ਬੇਮਤਲਬ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "In earlier seasons, farmers used to go directly to the Deputy Commissioner's office with their complaints.",
          "पिछले सीज़नों में किसान अपनी शिकायतें लेकर सीधे उपायुक्त कार्यालय जाते थे।",
          "ਪਿਛਲੇ ਸੀਜ਼ਨਾਂ ਵਿੱਚ ਕਿਸਾਨ ਆਪਣੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਲੈ ਕੇ ਸਿੱਧੇ ਡਿਪਟੀ ਕਮਿਸ਼ਨਰ ਦਫ਼ਤਰ ਜਾਂਦੇ ਸਨ।",
        ),
        implicit: false,
        why: t(
          "The statement says nothing about how complaints were made earlier; the helpline makes sense whatever happened in the past.",
          "कथन यह नहीं बताता कि पहले शिकायतें कैसे की जाती थीं; पहले जो भी हुआ हो, हेल्पलाइन का अर्थ बना रहता है।",
          "ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਪਹਿਲਾਂ ਸ਼ਿਕਾਇਤਾਂ ਕਿਵੇਂ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਸਨ; ਪਹਿਲਾਂ ਜੋ ਵੀ ਹੋਇਆ ਹੋਵੇ, ਹੈਲਪਲਾਈਨ ਦਾ ਅਰਥ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every complaint made on the helpline will be solved on the same day.",
          "हेल्पलाइन पर की गई हर शिकायत उसी दिन हल हो जाएगी।",
          "ਹੈਲਪਲਾਈਨ ਤੇ ਕੀਤੀ ਹਰ ਸ਼ਿਕਾਇਤ ਉਸੇ ਦਿਨ ਹੱਲ ਹੋ ਜਾਵੇਗੀ।",
        ),
        implicit: false,
        why: t(
          "The statement only offers a number to call; 'every complaint' solved 'the same day' is an extreme promise it does not make or need.",
          "कथन केवल फ़ोन करने की सुविधा देता है; 'हर शिकायत' का 'उसी दिन' हल होना बहुत बढ़ी हुई बात है, जिसकी इसे ज़रूरत नहीं।",
          "ਕਥਨ ਸਿਰਫ਼ ਫ਼ੋਨ ਕਰਨ ਦੀ ਸਹੂਲਤ ਦਿੰਦਾ ਹੈ; 'ਹਰ ਸ਼ਿਕਾਇਤ' ਦਾ 'ਉਸੇ ਦਿਨ' ਹੱਲ ਹੋਣਾ ਬਹੁਤ ਵਧਾਈ ਹੋਈ ਗੱਲ ਹੈ, ਜਿਸ ਦੀ ਇਸ ਨੂੰ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL001-FAIR-DIVERSION",
    ql: "STA-QL-001",
    difficulty: "MEDIUM",
    statement: t(
      "Jalandhar traffic police: Because of the Dussehra fair on Sunday, heavy vehicles going towards Amritsar should take the bypass road from 2 p.m. to 10 p.m. instead of passing through the city.",
      "जालंधर ट्रैफ़िक पुलिस: रविवार को दशहरा मेले के कारण अमृतसर की ओर जाने वाले भारी वाहन दोपहर 2 बजे से रात 10 बजे तक शहर के अंदर से जाने के बजाय बाईपास सड़क से जाएँ।",
      "ਜਲੰਧਰ ਟਰੈਫ਼ਿਕ ਪੁਲਿਸ: ਐਤਵਾਰ ਨੂੰ ਦੁਸਹਿਰੇ ਦੇ ਮੇਲੇ ਕਾਰਨ ਅੰਮ੍ਰਿਤਸਰ ਵੱਲ ਜਾਣ ਵਾਲੇ ਭਾਰੀ ਵਾਹਨ ਦੁਪਹਿਰ 2 ਵਜੇ ਤੋਂ ਰਾਤ 10 ਵਜੇ ਤੱਕ ਸ਼ਹਿਰ ਦੇ ਅੰਦਰੋਂ ਲੰਘਣ ਦੀ ਥਾਂ ਬਾਈਪਾਸ ਸੜਕ ਰਾਹੀਂ ਜਾਣ।",
    ),
    assumptions: [
      {
        text: t(
          "The bypass road is fit for heavy vehicles to travel on.",
          "बाईपास सड़क भारी वाहनों के चलने लायक है।",
          "ਬਾਈਪਾਸ ਸੜਕ ਭਾਰੀ ਵਾਹਨਾਂ ਦੇ ਚੱਲਣ ਯੋਗ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If heavy vehicles could not use the bypass, sending them that way would make no sense.",
          "अगर भारी वाहन बाईपास पर चल ही न सकें, तो उन्हें उस रास्ते भेजने का कोई अर्थ नहीं होगा।",
          "ਜੇ ਭਾਰੀ ਵਾਹਨ ਬਾਈਪਾਸ ਤੇ ਚੱਲ ਹੀ ਨਾ ਸਕਣ, ਤਾਂ ਉਨ੍ਹਾਂ ਨੂੰ ਉਸ ਰਸਤੇ ਭੇਜਣ ਦਾ ਕੋਈ ਅਰਥ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The fair is expected to bring large crowds onto the city roads on Sunday.",
          "उम्मीद है कि रविवार को मेले के कारण शहर की सड़कों पर भारी भीड़ होगी।",
          "ਉਮੀਦ ਹੈ ਕਿ ਐਤਵਾਰ ਨੂੰ ਮੇਲੇ ਕਾਰਨ ਸ਼ਹਿਰ ਦੀਆਂ ਸੜਕਾਂ ਤੇ ਭਾਰੀ ਭੀੜ ਹੋਵੇਗੀ।",
        ),
        implicit: true,
        why: t(
          "The police divert trucks 'because of the fair'; if the fair brought no crowd to the city roads, the diversion would be pointless.",
          "पुलिस 'मेले के कारण' भारी वाहनों का रास्ता बदल रही है; अगर मेले से शहर की सड़कों पर भीड़ न हो, तो यह बदलाव बेमतलब होगा।",
          "ਪੁਲਿਸ 'ਮੇਲੇ ਕਾਰਨ' ਭਾਰੀ ਵਾਹਨਾਂ ਦਾ ਰਸਤਾ ਬਦਲ ਰਹੀ ਹੈ; ਜੇ ਮੇਲੇ ਨਾਲ ਸ਼ਹਿਰ ਦੀਆਂ ਸੜਕਾਂ ਤੇ ਭੀੜ ਨਾ ਹੋਵੇ, ਤਾਂ ਇਹ ਬਦਲਾਅ ਬੇਮਤਲਬ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The bypass road is a shorter route to Amritsar than the road through the city.",
          "अमृतसर के लिए बाईपास सड़क शहर वाले रास्ते से छोटी है।",
          "ਅੰਮ੍ਰਿਤਸਰ ਲਈ ਬਾਈਪਾਸ ਸੜਕ ਸ਼ਹਿਰ ਵਾਲੇ ਰਸਤੇ ਨਾਲੋਂ ਛੋਟੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The bypass is chosen to avoid the fair crowd; it may be longer, and the order still makes sense.",
          "बाईपास मेले की भीड़ से बचने के लिए चुना गया है; वह लंबा भी हो सकता है, तब भी आदेश का अर्थ बना रहता है।",
          "ਬਾਈਪਾਸ ਮੇਲੇ ਦੀ ਭੀੜ ਤੋਂ ਬਚਣ ਲਈ ਚੁਣਿਆ ਗਿਆ ਹੈ; ਉਹ ਲੰਮਾ ਵੀ ਹੋ ਸਕਦਾ ਹੈ, ਫਿਰ ਵੀ ਹੁਕਮ ਦਾ ਅਰਥ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Drivers of heavy vehicles have caused many accidents during past fairs.",
          "पिछले मेलों के दौरान भारी वाहनों के चालकों ने कई दुर्घटनाएँ की हैं।",
          "ਪਿਛਲੇ ਮੇਲਿਆਂ ਦੌਰਾਨ ਭਾਰੀ ਵਾਹਨਾਂ ਦੇ ਡਰਾਈਵਰਾਂ ਨੇ ਕਈ ਹਾਦਸੇ ਕੀਤੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The statement says nothing about past accidents; the diversion is explained by the fair alone.",
          "कथन पिछली दुर्घटनाओं के बारे में कुछ नहीं कहता; रास्ता बदलने का कारण केवल मेला बताया गया है।",
          "ਕਥਨ ਪਿਛਲੇ ਹਾਦਸਿਆਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ; ਰਸਤਾ ਬਦਲਣ ਦਾ ਕਾਰਨ ਸਿਰਫ਼ ਮੇਲਾ ਦੱਸਿਆ ਗਿਆ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL001-BANK-TOKEN-MACHINE",
    ql: "STA-QL-001",
    difficulty: "MEDIUM",
    statement: t(
      "Notice at a bank branch in Model Town, Ludhiana: Customers who wish to deposit more than 50,000 rupees in cash should take a token from the machine near the entrance and wait for their number to be called.",
      "मॉडल टाउन, लुधियाना की एक बैंक शाखा में सूचना: जो ग्राहक 50,000 रुपये से अधिक नकद जमा करना चाहते हैं, वे प्रवेश द्वार के पास लगी मशीन से टोकन लें और अपना नंबर पुकारे जाने की प्रतीक्षा करें।",
      "ਮਾਡਲ ਟਾਊਨ, ਲੁਧਿਆਣਾ ਦੀ ਇੱਕ ਬੈਂਕ ਸ਼ਾਖਾ ਵਿੱਚ ਸੂਚਨਾ: ਜਿਹੜੇ ਗਾਹਕ 50,000 ਰੁਪਏ ਤੋਂ ਵੱਧ ਨਕਦ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣਾ ਚਾਹੁੰਦੇ ਹਨ, ਉਹ ਦਾਖ਼ਲੇ ਵਾਲੇ ਦਰਵਾਜ਼ੇ ਕੋਲ ਲੱਗੀ ਮਸ਼ੀਨ ਤੋਂ ਟੋਕਨ ਲੈਣ ਅਤੇ ਆਪਣਾ ਨੰਬਰ ਬੋਲੇ ਜਾਣ ਦੀ ਉਡੀਕ ਕਰਨ।",
    ),
    assumptions: [
      {
        text: t(
          "The token machine near the entrance is in working order.",
          "प्रवेश द्वार के पास लगी टोकन मशीन चालू हालत में है।",
          "ਦਾਖ਼ਲੇ ਵਾਲੇ ਦਰਵਾਜ਼ੇ ਕੋਲ ਲੱਗੀ ਟੋਕਨ ਮਸ਼ੀਨ ਚਾਲੂ ਹਾਲਤ ਵਿੱਚ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If the machine gave no tokens, telling customers to take a token from it would be useless.",
          "अगर मशीन से टोकन ही न निकले, तो ग्राहकों को उससे टोकन लेने के लिए कहना बेकार होगा।",
          "ਜੇ ਮਸ਼ੀਨ ਵਿੱਚੋਂ ਟੋਕਨ ਹੀ ਨਾ ਨਿਕਲੇ, ਤਾਂ ਗਾਹਕਾਂ ਨੂੰ ਉਸ ਤੋਂ ਟੋਕਨ ਲੈਣ ਲਈ ਕਹਿਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Customers depositing less than 50,000 rupees do not need to wait at the branch.",
          "50,000 रुपये से कम जमा करने वाले ग्राहकों को शाखा में प्रतीक्षा नहीं करनी पड़ती।",
          "50,000 ਰੁਪਏ ਤੋਂ ਘੱਟ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਵਾਲੇ ਗਾਹਕਾਂ ਨੂੰ ਸ਼ਾਖਾ ਵਿੱਚ ਉਡੀਕ ਨਹੀਂ ਕਰਨੀ ਪੈਂਦੀ।",
        ),
        implicit: false,
        why: t(
          "The notice is only about deposits above 50,000 rupees; it takes nothing for granted about smaller deposits.",
          "सूचना केवल 50,000 रुपये से अधिक की जमा राशि के बारे में है; छोटी राशि के बारे में वह कुछ भी मानकर नहीं चलती।",
          "ਸੂਚਨਾ ਸਿਰਫ਼ 50,000 ਰੁਪਏ ਤੋਂ ਵੱਧ ਦੀ ਜਮ੍ਹਾਂ ਰਕਮ ਬਾਰੇ ਹੈ; ਛੋਟੀ ਰਕਮ ਬਾਰੇ ਉਹ ਕੁਝ ਵੀ ਮੰਨ ਕੇ ਨਹੀਂ ਚੱਲਦੀ।",
        ),
      },
      {
        text: t(
          "The token machine was installed in the branch only last month.",
          "टोकन मशीन शाखा में पिछले महीने ही लगाई गई थी।",
          "ਟੋਕਨ ਮਸ਼ੀਨ ਸ਼ਾਖਾ ਵਿੱਚ ਪਿਛਲੇ ਮਹੀਨੇ ਹੀ ਲਗਾਈ ਗਈ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "When the machine was put up does not matter; the notice works whether it is new or old.",
          "मशीन कब लगी, इससे कोई फ़र्क नहीं पड़ता; मशीन नई हो या पुरानी, सूचना का अर्थ वही रहता है।",
          "ਮਸ਼ੀਨ ਕਦੋਂ ਲੱਗੀ, ਇਸ ਨਾਲ ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ ਪੈਂਦਾ; ਮਸ਼ੀਨ ਨਵੀਂ ਹੋਵੇ ਜਾਂ ਪੁਰਾਣੀ, ਸੂਚਨਾ ਦਾ ਅਰਥ ਉਹੀ ਰਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Customers used to quarrel at the cash counter before the token system began.",
          "टोकन व्यवस्था शुरू होने से पहले ग्राहक नकद काउंटर पर झगड़ते थे।",
          "ਟੋਕਨ ਪ੍ਰਬੰਧ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਗਾਹਕ ਨਕਦ ਕਾਊਂਟਰ ਤੇ ਝਗੜਦੇ ਸਨ।",
        ),
        implicit: false,
        why: t(
          "The notice gives no history of the counter; past quarrels are an added story, not something it needs.",
          "सूचना काउंटर का कोई पुराना हाल नहीं बताती; पहले के झगड़े ऊपर से जोड़ी गई बात है, जिसकी इसे ज़रूरत नहीं।",
          "ਸੂਚਨਾ ਕਾਊਂਟਰ ਦਾ ਕੋਈ ਪੁਰਾਣਾ ਹਾਲ ਨਹੀਂ ਦੱਸਦੀ; ਪਹਿਲਾਂ ਦੇ ਝਗੜੇ ਉੱਤੋਂ ਜੋੜੀ ਗਈ ਗੱਲ ਹੈ, ਜਿਸ ਦੀ ਇਸ ਨੂੰ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL001-COURT-LIFT",
    ql: "STA-QL-001",
    difficulty: "MEDIUM",
    statement: t(
      "Notice in the district courts complex, Patiala: Elderly and disabled visitors may use the lift near Gate No. 2 to reach the courtrooms on the upper floors.",
      "ज़िला न्यायालय परिसर, पटियाला में सूचना: बुज़ुर्ग और दिव्यांग आगंतुक ऊपरी मंज़िलों के न्यायालय कक्षों तक पहुँचने के लिए गेट नंबर 2 के पास वाली लिफ़्ट का उपयोग कर सकते हैं।",
      "ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਕੰਪਲੈਕਸ, ਪਟਿਆਲਾ ਵਿੱਚ ਸੂਚਨਾ: ਬਜ਼ੁਰਗ ਅਤੇ ਦਿਵਿਆਂਗ ਆਉਣ ਵਾਲੇ ਉੱਪਰਲੀਆਂ ਮੰਜ਼ਿਲਾਂ ਦੇ ਅਦਾਲਤੀ ਕਮਰਿਆਂ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਗੇਟ ਨੰਬਰ 2 ਕੋਲ ਵਾਲੀ ਲਿਫ਼ਟ ਵਰਤ ਸਕਦੇ ਹਨ।",
    ),
    assumptions: [
      {
        text: t(
          "The lift near Gate No. 2 is in working order.",
          "गेट नंबर 2 के पास वाली लिफ़्ट चालू हालत में है।",
          "ਗੇਟ ਨੰਬਰ 2 ਕੋਲ ਵਾਲੀ ਲਿਫ਼ਟ ਚਾਲੂ ਹਾਲਤ ਵਿੱਚ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If the lift did not work, telling visitors that they may use it would be meaningless.",
          "अगर लिफ़्ट चलती ही न हो, तो आगंतुकों से यह कहना कि वे उसका उपयोग कर सकते हैं, बेमतलब होगा।",
          "ਜੇ ਲਿਫ਼ਟ ਚੱਲਦੀ ਹੀ ਨਾ ਹੋਵੇ, ਤਾਂ ਆਉਣ ਵਾਲਿਆਂ ਨੂੰ ਇਹ ਕਹਿਣਾ ਕਿ ਉਹ ਇਸ ਨੂੰ ਵਰਤ ਸਕਦੇ ਹਨ, ਬੇਮਤਲਬ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Some elderly or disabled visitors find it hard to climb the stairs to the upper floors.",
          "कुछ बुज़ुर्ग या दिव्यांग आगंतुकों को ऊपरी मंज़िलों तक सीढ़ियाँ चढ़ने में कठिनाई होती है।",
          "ਕੁਝ ਬਜ਼ੁਰਗ ਜਾਂ ਦਿਵਿਆਂਗ ਆਉਣ ਵਾਲਿਆਂ ਨੂੰ ਉੱਪਰਲੀਆਂ ਮੰਜ਼ਿਲਾਂ ਤੱਕ ਪੌੜੀਆਂ ਚੜ੍ਹਨ ਵਿੱਚ ਔਖ ਹੁੰਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The lift is offered specially to elderly and disabled visitors; if none of them had trouble with stairs, this facility would be pointless.",
          "लिफ़्ट खास तौर पर बुज़ुर्ग और दिव्यांग आगंतुकों के लिए बताई गई है; अगर उनमें से किसी को सीढ़ियों में कठिनाई न हो, तो यह सुविधा बेमतलब होगी।",
          "ਲਿਫ਼ਟ ਖ਼ਾਸ ਤੌਰ ਤੇ ਬਜ਼ੁਰਗ ਅਤੇ ਦਿਵਿਆਂਗ ਆਉਣ ਵਾਲਿਆਂ ਲਈ ਦੱਸੀ ਗਈ ਹੈ; ਜੇ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਨੂੰ ਪੌੜੀਆਂ ਵਿੱਚ ਔਖ ਨਾ ਹੋਵੇ, ਤਾਂ ਇਹ ਸਹੂਲਤ ਬੇਮਤਲਬ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Lawyers and other visitors are not allowed to use the lift.",
          "वकीलों और दूसरे आगंतुकों को लिफ़्ट का उपयोग करने की अनुमति नहीं है।",
          "ਵਕੀਲਾਂ ਅਤੇ ਹੋਰ ਆਉਣ ਵਾਲਿਆਂ ਨੂੰ ਲਿਫ਼ਟ ਵਰਤਣ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The notice only says who 'may use' the lift; it would still make sense even if others were also allowed.",
          "सूचना केवल यह बताती है कि लिफ़्ट का उपयोग कौन 'कर सकता है'; दूसरों को अनुमति हो, तब भी सूचना का अर्थ बना रहता है।",
          "ਸੂਚਨਾ ਸਿਰਫ਼ ਇਹ ਦੱਸਦੀ ਹੈ ਕਿ ਲਿਫ਼ਟ ਕੌਣ 'ਵਰਤ ਸਕਦਾ ਹੈ'; ਹੋਰਾਂ ਨੂੰ ਇਜਾਜ਼ਤ ਹੋਵੇ, ਤਾਂ ਵੀ ਸੂਚਨਾ ਦਾ ਅਰਥ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The lift is the only way to reach the upper floors of the complex.",
          "परिसर की ऊपरी मंज़िलों तक पहुँचने का एकमात्र रास्ता यह लिफ़्ट ही है।",
          "ਕੰਪਲੈਕਸ ਦੀਆਂ ਉੱਪਰਲੀਆਂ ਮੰਜ਼ਿਲਾਂ ਤੱਕ ਪਹੁੰਚਣ ਦਾ ਇੱਕੋ-ਇੱਕ ਰਸਤਾ ਇਹ ਲਿਫ਼ਟ ਹੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "'Only way' is an extreme claim; the notice needs only that the lift works, and there may well be stairs too.",
          "'एकमात्र रास्ता' बहुत बढ़ा-चढ़ाकर कही गई बात है; सूचना के लिए केवल लिफ़्ट का चालू होना ज़रूरी है, सीढ़ियाँ भी हो सकती हैं।",
          "'ਇੱਕੋ-ਇੱਕ ਰਸਤਾ' ਬਹੁਤ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ; ਸੂਚਨਾ ਲਈ ਸਿਰਫ਼ ਲਿਫ਼ਟ ਦਾ ਚਾਲੂ ਹੋਣਾ ਜ਼ਰੂਰੀ ਹੈ, ਪੌੜੀਆਂ ਵੀ ਹੋ ਸਕਦੀਆਂ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL001-ADMIT-CARD-GATE",
    ql: "STA-QL-001",
    difficulty: "HARD",
    statement: t(
      "Instruction printed on the admit card: Candidates appearing at Government College, Mohali, must enter only through Gate No. 3, as Gates 1 and 2 will remain closed on the day of the exam. No candidate will be allowed in after 9:30 a.m.",
      "प्रवेश पत्र पर छपा निर्देश: सरकारी कॉलेज, मोहाली में परीक्षा देने वाले उम्मीदवार केवल गेट नंबर 3 से प्रवेश करें, क्योंकि परीक्षा के दिन गेट नंबर 1 और 2 बंद रहेंगे। सुबह 9:30 बजे के बाद किसी उम्मीदवार को अंदर नहीं आने दिया जाएगा।",
      "ਦਾਖ਼ਲਾ ਕਾਰਡ ਤੇ ਛਪੀ ਹਦਾਇਤ: ਸਰਕਾਰੀ ਕਾਲਜ, ਮੋਹਾਲੀ ਵਿੱਚ ਪ੍ਰੀਖਿਆ ਦੇਣ ਵਾਲੇ ਉਮੀਦਵਾਰ ਸਿਰਫ਼ ਗੇਟ ਨੰਬਰ 3 ਰਾਹੀਂ ਅੰਦਰ ਆਉਣ, ਕਿਉਂਕਿ ਪ੍ਰੀਖਿਆ ਵਾਲੇ ਦਿਨ ਗੇਟ ਨੰਬਰ 1 ਅਤੇ 2 ਬੰਦ ਰਹਿਣਗੇ। ਸਵੇਰੇ 9:30 ਵਜੇ ਤੋਂ ਬਾਅਦ ਕਿਸੇ ਉਮੀਦਵਾਰ ਨੂੰ ਅੰਦਰ ਨਹੀਂ ਆਉਣ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
    ),
    assumptions: [
      {
        text: t(
          "Gate No. 3 will be open for candidates on the day of the exam.",
          "परीक्षा के दिन गेट नंबर 3 उम्मीदवारों के लिए खुला रहेगा।",
          "ਪ੍ਰੀਖਿਆ ਵਾਲੇ ਦਿਨ ਗੇਟ ਨੰਬਰ 3 ਉਮੀਦਵਾਰਾਂ ਲਈ ਖੁੱਲ੍ਹਾ ਰਹੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "Candidates are told to enter 'only through Gate No. 3'; if that gate were also shut, nobody could get in.",
          "उम्मीदवारों से 'केवल गेट नंबर 3 से' आने को कहा गया है; अगर वह गेट भी बंद हो, तो कोई अंदर नहीं आ पाएगा।",
          "ਉਮੀਦਵਾਰਾਂ ਨੂੰ 'ਸਿਰਫ਼ ਗੇਟ ਨੰਬਰ 3 ਰਾਹੀਂ' ਆਉਣ ਲਈ ਕਿਹਾ ਗਿਆ ਹੈ; ਜੇ ਉਹ ਗੇਟ ਵੀ ਬੰਦ ਹੋਵੇ, ਤਾਂ ਕੋਈ ਅੰਦਰ ਨਹੀਂ ਆ ਸਕੇਗਾ।",
        ),
      },
      {
        text: t(
          "Candidates will read the instructions on their admit cards before the day of the exam.",
          "उम्मीदवार परीक्षा के दिन से पहले अपने प्रवेश पत्र पर लिखे निर्देश पढ़ लेंगे।",
          "ਉਮੀਦਵਾਰ ਪ੍ਰੀਖਿਆ ਵਾਲੇ ਦਿਨ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ ਦਾਖ਼ਲਾ ਕਾਰਡ ਤੇ ਲਿਖੀਆਂ ਹਦਾਇਤਾਂ ਪੜ੍ਹ ਲੈਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "The instruction is printed on the admit card so that candidates see it in time; if they never read it, printing it would be useless.",
          "निर्देश प्रवेश पत्र पर इसलिए छापा गया है कि उम्मीदवार उसे समय पर देख लें; अगर वे उसे पढ़ें ही नहीं, तो छापना बेकार होगा।",
          "ਹਦਾਇਤ ਦਾਖ਼ਲਾ ਕਾਰਡ ਤੇ ਇਸ ਲਈ ਛਾਪੀ ਗਈ ਹੈ ਕਿ ਉਮੀਦਵਾਰ ਉਸ ਨੂੰ ਸਮੇਂ ਸਿਰ ਵੇਖ ਲੈਣ; ਜੇ ਉਹ ਉਸ ਨੂੰ ਪੜ੍ਹਨ ਹੀ ਨਾ, ਤਾਂ ਛਾਪਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Gates 1 and 2 of the college will be closed on the day of the exam.",
          "परीक्षा के दिन कॉलेज के गेट नंबर 1 और 2 बंद रहेंगे।",
          "ਪ੍ਰੀਖਿਆ ਵਾਲੇ ਦਿਨ ਕਾਲਜ ਦੇ ਗੇਟ ਨੰਬਰ 1 ਅਤੇ 2 ਬੰਦ ਰਹਿਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "This is written in the instruction itself; a fact that is already stated is not an assumption.",
          "यह बात निर्देश में ही लिखी है; जो बात साफ़ कही गई हो, वह पूर्वधारणा नहीं होती।",
          "ਇਹ ਗੱਲ ਹਦਾਇਤ ਵਿੱਚ ਹੀ ਲਿਖੀ ਹੈ; ਜੋ ਗੱਲ ਸਾਫ਼ ਕਹੀ ਗਈ ਹੋਵੇ, ਉਹ ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Gate No. 3 is nearer to the examination halls than the other two gates.",
          "गेट नंबर 3 बाकी दोनों गेटों की तुलना में परीक्षा भवनों के अधिक पास है।",
          "ਗੇਟ ਨੰਬਰ 3 ਬਾਕੀ ਦੋਵਾਂ ਗੇਟਾਂ ਨਾਲੋਂ ਪ੍ਰੀਖਿਆ ਹਾਲਾਂ ਦੇ ਵੱਧ ਨੇੜੇ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Gate No. 3 is used because the others are closed, not because it is nearer; the instruction makes no such comparison.",
          "गेट नंबर 3 इसलिए चुना गया है क्योंकि बाकी गेट बंद हैं, इसलिए नहीं कि वह पास है; निर्देश ऐसी कोई तुलना नहीं करता।",
          "ਗੇਟ ਨੰਬਰ 3 ਇਸ ਲਈ ਚੁਣਿਆ ਗਿਆ ਹੈ ਕਿਉਂਕਿ ਬਾਕੀ ਗੇਟ ਬੰਦ ਹਨ, ਇਸ ਲਈ ਨਹੀਂ ਕਿ ਉਹ ਨੇੜੇ ਹੈ; ਹਦਾਇਤ ਅਜਿਹੀ ਕੋਈ ਤੁਲਨਾ ਨਹੀਂ ਕਰਦੀ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL001-PENSION-GRIEVANCE",
    ql: "STA-QL-001",
    difficulty: "HARD",
    statement: t(
      "Punjab Pension Department: Pensioners should register complaints about delayed pension on the online grievance portal. Those who cannot use the internet may give a written complaint at their district treasury office.",
      "पंजाब पेंशन विभाग: पेंशनभोगी पेंशन में देरी की शिकायतें ऑनलाइन शिकायत पोर्टल पर दर्ज करें। जो लोग इंटरनेट का उपयोग नहीं कर सकते, वे अपने ज़िला कोषागार कार्यालय में लिखित शिकायत दे सकते हैं।",
      "ਪੰਜਾਬ ਪੈਨਸ਼ਨ ਵਿਭਾਗ: ਪੈਨਸ਼ਨਰ ਪੈਨਸ਼ਨ ਵਿੱਚ ਦੇਰੀ ਦੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਆਨਲਾਈਨ ਸ਼ਿਕਾਇਤ ਪੋਰਟਲ ਤੇ ਦਰਜ ਕਰਨ। ਜਿਹੜੇ ਇੰਟਰਨੈੱਟ ਨਹੀਂ ਵਰਤ ਸਕਦੇ, ਉਹ ਆਪਣੇ ਜ਼ਿਲ੍ਹਾ ਖ਼ਜ਼ਾਨਾ ਦਫ਼ਤਰ ਵਿੱਚ ਲਿਖਤੀ ਸ਼ਿਕਾਇਤ ਦੇ ਸਕਦੇ ਹਨ।",
    ),
    assumptions: [
      {
        text: t(
          "Some pensioners are able to use the online grievance portal.",
          "कुछ पेंशनभोगी ऑनलाइन शिकायत पोर्टल का उपयोग कर सकते हैं।",
          "ਕੁਝ ਪੈਨਸ਼ਨਰ ਆਨਲਾਈਨ ਸ਼ਿਕਾਇਤ ਪੋਰਟਲ ਵਰਤ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The department sends pensioners to the portal first; if no pensioner could use it, that advice would be pointless.",
          "विभाग पेंशनभोगियों को पहले पोर्टल पर भेजता है; अगर कोई भी पेंशनभोगी उसे न चला सके, तो यह सलाह बेमतलब होगी।",
          "ਵਿਭਾਗ ਪੈਨਸ਼ਨਰਾਂ ਨੂੰ ਪਹਿਲਾਂ ਪੋਰਟਲ ਤੇ ਭੇਜਦਾ ਹੈ; ਜੇ ਕੋਈ ਵੀ ਪੈਨਸ਼ਨਰ ਉਸ ਨੂੰ ਨਾ ਵਰਤ ਸਕੇ, ਤਾਂ ਇਹ ਸਲਾਹ ਬੇਮਤਲਬ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "District treasury offices will accept written complaints from pensioners.",
          "ज़िला कोषागार कार्यालय पेंशनभोगियों की लिखित शिकायतें स्वीकार करेंगे।",
          "ਜ਼ਿਲ੍ਹਾ ਖ਼ਜ਼ਾਨਾ ਦਫ਼ਤਰ ਪੈਨਸ਼ਨਰਾਂ ਦੀਆਂ ਲਿਖਤੀ ਸ਼ਿਕਾਇਤਾਂ ਲੈਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "If the treasury offices refused written complaints, telling pensioners to go there would make no sense.",
          "अगर कोषागार कार्यालय लिखित शिकायतें लेने से मना कर दें, तो पेंशनभोगियों को वहाँ भेजने का कोई अर्थ नहीं होगा।",
          "ਜੇ ਖ਼ਜ਼ਾਨਾ ਦਫ਼ਤਰ ਲਿਖਤੀ ਸ਼ਿਕਾਇਤਾਂ ਲੈਣ ਤੋਂ ਨਾਂਹ ਕਰ ਦੇਣ, ਤਾਂ ਪੈਨਸ਼ਨਰਾਂ ਨੂੰ ਉੱਥੇ ਭੇਜਣ ਦਾ ਕੋਈ ਅਰਥ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "All pensioners in Punjab know how to use the internet.",
          "पंजाब के सभी पेंशनभोगी इंटरनेट चलाना जानते हैं।",
          "ਪੰਜਾਬ ਦੇ ਸਾਰੇ ਪੈਨਸ਼ਨਰ ਇੰਟਰਨੈੱਟ ਵਰਤਣਾ ਜਾਣਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The notice itself speaks of 'those who cannot use the internet', so it does not take this for granted.",
          "सूचना में ही 'जो लोग इंटरनेट का उपयोग नहीं कर सकते' की बात है, इसलिए वह यह मानकर नहीं चलती।",
          "ਸੂਚਨਾ ਵਿੱਚ ਹੀ 'ਜਿਹੜੇ ਇੰਟਰਨੈੱਟ ਨਹੀਂ ਵਰਤ ਸਕਦੇ' ਦੀ ਗੱਲ ਹੈ, ਇਸ ਲਈ ਉਹ ਇਹ ਮੰਨ ਕੇ ਨਹੀਂ ਚੱਲਦੀ।",
        ),
      },
      {
        text: t(
          "Pensions are being paid late in every district of Punjab.",
          "पंजाब के हर ज़िले में पेंशन देरी से मिल रही है।",
          "ਪੰਜਾਬ ਦੇ ਹਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਪੈਨਸ਼ਨ ਦੇਰੀ ਨਾਲ ਮਿਲ ਰਹੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The notice needs only that some pensions may be delayed; 'every district' goes far beyond that.",
          "सूचना के लिए इतना काफ़ी है कि कुछ पेंशनें देर से मिल सकती हैं; 'हर ज़िले' की बात उससे बहुत आगे की है।",
          "ਸੂਚਨਾ ਲਈ ਇੰਨਾ ਕਾਫ਼ੀ ਹੈ ਕਿ ਕੁਝ ਪੈਨਸ਼ਨਾਂ ਦੇਰੀ ਨਾਲ ਮਿਲ ਸਕਦੀਆਂ ਹਨ; 'ਹਰ ਜ਼ਿਲ੍ਹੇ' ਦੀ ਗੱਲ ਉਸ ਤੋਂ ਬਹੁਤ ਅੱਗੇ ਦੀ ਹੈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* STA-QL-002 Advice and recommendations                              */
  /* ------------------------------------------------------------------ */
  {
    id: "STA2-QL002-DOCTOR-MORNING-WALK",
    ql: "STA-QL-002",
    difficulty: "EASY",
    statement: t(
      "A doctor tells Mr. Harjit Singh, 'Walk for 30 minutes every morning to keep your blood sugar under control.'",
      "एक डॉक्टर श्री हरजीत सिंह से कहते हैं, 'अपनी रक्त शर्करा को काबू में रखने के लिए रोज़ सुबह 30 मिनट सैर कीजिए।'",
      "ਇੱਕ ਡਾਕਟਰ ਸ੍ਰੀ ਹਰਜੀਤ ਸਿੰਘ ਨੂੰ ਕਹਿੰਦੇ ਹਨ, 'ਆਪਣੀ ਖ਼ੂਨ ਦੀ ਸ਼ੂਗਰ ਨੂੰ ਕਾਬੂ ਵਿੱਚ ਰੱਖਣ ਲਈ ਹਰ ਰੋਜ਼ ਸਵੇਰੇ 30 ਮਿੰਟ ਸੈਰ ਕਰੋ।'",
    ),
    assumptions: [
      {
        text: t(
          "Regular walking can help to control blood sugar.",
          "नियमित सैर रक्त शर्करा को काबू में रखने में मदद कर सकती है।",
          "ਨਿਯਮਿਤ ਸੈਰ ਖ਼ੂਨ ਦੀ ਸ਼ੂਗਰ ਨੂੰ ਕਾਬੂ ਵਿੱਚ ਰੱਖਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The doctor advises walking 'to keep your blood sugar under control'; if walking did not help, the advice would be pointless.",
          "डॉक्टर रक्त शर्करा 'काबू में रखने के लिए' सैर की सलाह देते हैं; अगर सैर से मदद न मिले, तो सलाह बेकार होगी।",
          "ਡਾਕਟਰ ਸ਼ੂਗਰ 'ਕਾਬੂ ਵਿੱਚ ਰੱਖਣ ਲਈ' ਸੈਰ ਦੀ ਸਲਾਹ ਦਿੰਦੇ ਹਨ; ਜੇ ਸੈਰ ਨਾਲ ਮਦਦ ਨਾ ਮਿਲੇ, ਤਾਂ ਸਲਾਹ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Harjit Singh is able to walk for 30 minutes every day.",
          "हरजीत सिंह रोज़ 30 मिनट चल सकते हैं।",
          "ਹਰਜੀਤ ਸਿੰਘ ਹਰ ਰੋਜ਼ 30 ਮਿੰਟ ਤੁਰ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "Nobody advises a person to do what the person cannot do; if he could not walk that long, the advice would make no sense.",
          "कोई किसी को वह करने की सलाह नहीं देता जो वह कर ही न सके; अगर वे इतनी देर चल न सकें, तो सलाह का कोई अर्थ नहीं।",
          "ਕੋਈ ਕਿਸੇ ਨੂੰ ਉਹ ਕਰਨ ਦੀ ਸਲਾਹ ਨਹੀਂ ਦਿੰਦਾ ਜੋ ਉਹ ਕਰ ਹੀ ਨਾ ਸਕੇ; ਜੇ ਉਹ ਇੰਨਾ ਸਮਾਂ ਤੁਰ ਨਾ ਸਕਣ, ਤਾਂ ਸਲਾਹ ਦਾ ਕੋਈ ਅਰਥ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Harjit Singh has never done any exercise in his life.",
          "हरजीत सिंह ने अपने जीवन में कभी कोई व्यायाम नहीं किया।",
          "ਹਰਜੀਤ ਸਿੰਘ ਨੇ ਆਪਣੀ ਜ਼ਿੰਦਗੀ ਵਿੱਚ ਕਦੇ ਕੋਈ ਕਸਰਤ ਨਹੀਂ ਕੀਤੀ।",
        ),
        implicit: false,
        why: t(
          "The advice would be just as sensible for someone who has exercised before; 'never' is an extreme claim about his past.",
          "यह सलाह पहले व्यायाम कर चुके व्यक्ति के लिए भी उतनी ही सही होगी; 'कभी नहीं' उनके अतीत के बारे में बढ़ी हुई बात है।",
          "ਇਹ ਸਲਾਹ ਪਹਿਲਾਂ ਕਸਰਤ ਕਰ ਚੁੱਕੇ ਵਿਅਕਤੀ ਲਈ ਵੀ ਓਨੀ ਹੀ ਠੀਕ ਹੋਵੇਗੀ; 'ਕਦੇ ਨਹੀਂ' ਉਨ੍ਹਾਂ ਦੇ ਬੀਤੇ ਬਾਰੇ ਵਧਾਈ ਹੋਈ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Walking is the only treatment for high blood sugar.",
          "बढ़ी हुई रक्त शर्करा का एकमात्र इलाज सैर ही है।",
          "ਵੱਧ ਸ਼ੂਗਰ ਦਾ ਇੱਕੋ-ਇੱਕ ਇਲਾਜ ਸੈਰ ਹੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The doctor says walking helps, not that it is the 'only' treatment; medicines or diet may also be used.",
          "डॉक्टर कहते हैं कि सैर से मदद मिलती है, यह नहीं कि यही 'एकमात्र' इलाज है; दवा या खान-पान भी काम आ सकते हैं।",
          "ਡਾਕਟਰ ਕਹਿੰਦੇ ਹਨ ਕਿ ਸੈਰ ਨਾਲ ਮਦਦ ਮਿਲਦੀ ਹੈ, ਇਹ ਨਹੀਂ ਕਿ ਇਹੀ 'ਇੱਕੋ-ਇੱਕ' ਇਲਾਜ ਹੈ; ਦਵਾਈ ਜਾਂ ਖ਼ੁਰਾਕ ਵੀ ਕੰਮ ਆ ਸਕਦੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL002-TEACHER-NEWSPAPER",
    ql: "STA-QL-002",
    difficulty: "EASY",
    statement: t(
      "A teacher tells the students of Class 10, 'Read an English newspaper every day to improve your vocabulary.'",
      "एक शिक्षक कक्षा 10 के विद्यार्थियों से कहते हैं, 'अपनी शब्दावली सुधारने के लिए रोज़ एक अंग्रेज़ी अख़बार पढ़ो।'",
      "ਇੱਕ ਅਧਿਆਪਕ ਦਸਵੀਂ ਜਮਾਤ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਕਹਿੰਦੇ ਹਨ, 'ਆਪਣੀ ਸ਼ਬਦਾਵਲੀ ਸੁਧਾਰਨ ਲਈ ਹਰ ਰੋਜ਼ ਇੱਕ ਅੰਗਰੇਜ਼ੀ ਅਖ਼ਬਾਰ ਪੜ੍ਹੋ।'",
    ),
    assumptions: [
      {
        text: t(
          "Reading an English newspaper regularly can improve a student's vocabulary.",
          "नियमित रूप से अंग्रेज़ी अख़बार पढ़ने से विद्यार्थी की शब्दावली सुधर सकती है।",
          "ਨਿਯਮਿਤ ਤੌਰ ਤੇ ਅੰਗਰੇਜ਼ੀ ਅਖ਼ਬਾਰ ਪੜ੍ਹਨ ਨਾਲ ਵਿਦਿਆਰਥੀ ਦੀ ਸ਼ਬਦਾਵਲੀ ਸੁਧਰ ਸਕਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The teacher links the newspaper to better vocabulary; if reading it did not help, the advice would be useless.",
          "शिक्षक अख़बार पढ़ने को बेहतर शब्दावली से जोड़ते हैं; अगर इससे मदद न मिले, तो सलाह बेकार होगी।",
          "ਅਧਿਆਪਕ ਅਖ਼ਬਾਰ ਪੜ੍ਹਨ ਨੂੰ ਵਧੀਆ ਸ਼ਬਦਾਵਲੀ ਨਾਲ ਜੋੜਦੇ ਹਨ; ਜੇ ਇਸ ਨਾਲ ਮਦਦ ਨਾ ਮਿਲੇ, ਤਾਂ ਸਲਾਹ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "The students of Class 10 do not read anything except their textbooks.",
          "कक्षा 10 के विद्यार्थी अपनी पाठ्यपुस्तकों के अलावा कुछ नहीं पढ़ते।",
          "ਦਸਵੀਂ ਜਮਾਤ ਦੇ ਵਿਦਿਆਰਥੀ ਆਪਣੀਆਂ ਪਾਠ-ਪੁਸਤਕਾਂ ਤੋਂ ਬਿਨਾਂ ਹੋਰ ਕੁਝ ਨਹੀਂ ਪੜ੍ਹਦੇ।",
        ),
        implicit: false,
        why: t(
          "The advice makes sense even if the students already read other books; this extreme claim is not needed.",
          "विद्यार्थी पहले से दूसरी किताबें पढ़ते हों, तब भी सलाह का अर्थ बना रहता है; इस बढ़ी हुई बात की ज़रूरत नहीं।",
          "ਵਿਦਿਆਰਥੀ ਪਹਿਲਾਂ ਹੀ ਹੋਰ ਕਿਤਾਬਾਂ ਪੜ੍ਹਦੇ ਹੋਣ, ਤਾਂ ਵੀ ਸਲਾਹ ਦਾ ਅਰਥ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ; ਇਸ ਵਧਾਈ ਹੋਈ ਗੱਲ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "A newspaper is the best source for learning new English words.",
          "अंग्रेज़ी के नए शब्द सीखने का सबसे अच्छा साधन अख़बार है।",
          "ਅੰਗਰੇਜ਼ੀ ਦੇ ਨਵੇਂ ਸ਼ਬਦ ਸਿੱਖਣ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਸਾਧਨ ਅਖ਼ਬਾਰ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The teacher only says a newspaper helps; calling it the 'best' source compares it with others, which the advice does not do.",
          "शिक्षक केवल इतना कहते हैं कि अख़बार मदद करता है; उसे 'सबसे अच्छा' कहना दूसरों से तुलना करना है, जो सलाह में नहीं है।",
          "ਅਧਿਆਪਕ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦੇ ਹਨ ਕਿ ਅਖ਼ਬਾਰ ਮਦਦ ਕਰਦਾ ਹੈ; ਉਸ ਨੂੰ 'ਸਭ ਤੋਂ ਵਧੀਆ' ਕਹਿਣਾ ਹੋਰਾਂ ਨਾਲ ਤੁਲਨਾ ਕਰਨਾ ਹੈ, ਜੋ ਸਲਾਹ ਵਿੱਚ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Most students of the class failed in English in the last test.",
          "पिछली परीक्षा में कक्षा के ज़्यादातर विद्यार्थी अंग्रेज़ी में फ़ेल हो गए थे।",
          "ਪਿਛਲੇ ਟੈਸਟ ਵਿੱਚ ਜਮਾਤ ਦੇ ਬਹੁਤੇ ਵਿਦਿਆਰਥੀ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚੋਂ ਫ਼ੇਲ੍ਹ ਹੋ ਗਏ ਸਨ।",
        ),
        implicit: false,
        why: t(
          "Vocabulary can be improved even when marks are good; the advice does not depend on past test results.",
          "अंक अच्छे हों, तब भी शब्दावली सुधारी जा सकती है; सलाह पिछली परीक्षा के परिणाम पर निर्भर नहीं करती।",
          "ਅੰਕ ਚੰਗੇ ਹੋਣ, ਤਾਂ ਵੀ ਸ਼ਬਦਾਵਲੀ ਸੁਧਾਰੀ ਜਾ ਸਕਦੀ ਹੈ; ਸਲਾਹ ਪਿਛਲੇ ਟੈਸਟ ਦੇ ਨਤੀਜੇ ਤੇ ਨਿਰਭਰ ਨਹੀਂ ਕਰਦੀ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL002-FATHER-FIXED-DEPOSIT",
    ql: "STA-QL-002",
    difficulty: "EASY",
    statement: t(
      "A father tells his son Gagandeep, who has just joined a job in Ludhiana, 'Put a part of your first salary in a fixed deposit at the bank.'",
      "एक पिता अपने बेटे गगनदीप से, जिसने अभी लुधियाना में नौकरी शुरू की है, कहते हैं, 'अपनी पहली तनख़्वाह का कुछ हिस्सा बैंक में सावधि जमा में रख देना।'",
      "ਇੱਕ ਪਿਤਾ ਆਪਣੇ ਪੁੱਤਰ ਗਗਨਦੀਪ ਨੂੰ, ਜਿਸ ਨੇ ਹੁਣੇ ਲੁਧਿਆਣੇ ਵਿੱਚ ਨੌਕਰੀ ਸ਼ੁਰੂ ਕੀਤੀ ਹੈ, ਕਹਿੰਦੇ ਹਨ, 'ਆਪਣੀ ਪਹਿਲੀ ਤਨਖ਼ਾਹ ਦਾ ਕੁਝ ਹਿੱਸਾ ਬੈਂਕ ਵਿੱਚ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਵਿੱਚ ਰੱਖ ਦੇਣਾ।'",
    ),
    assumptions: [
      {
        text: t(
          "Gagandeep will get a salary from his new job.",
          "गगनदीप को अपनी नई नौकरी से तनख़्वाह मिलेगी।",
          "ਗਗਨਦੀਪ ਨੂੰ ਆਪਣੀ ਨਵੀਂ ਨੌਕਰੀ ਤੋਂ ਤਨਖ਼ਾਹ ਮਿਲੇਗੀ।",
        ),
        implicit: true,
        why: t(
          "The advice is about the 'first salary'; if no salary were coming, there would be nothing to save.",
          "सलाह 'पहली तनख़्वाह' के बारे में है; अगर तनख़्वाह मिलनी ही न हो, तो बचाने को कुछ नहीं होगा।",
          "ਸਲਾਹ 'ਪਹਿਲੀ ਤਨਖ਼ਾਹ' ਬਾਰੇ ਹੈ; ਜੇ ਤਨਖ਼ਾਹ ਮਿਲਣੀ ਹੀ ਨਾ ਹੋਵੇ, ਤਾਂ ਬਚਾਉਣ ਲਈ ਕੁਝ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Keeping some money in a fixed deposit will be useful for Gagandeep.",
          "कुछ पैसा सावधि जमा में रखना गगनदीप के लिए फ़ायदेमंद होगा।",
          "ਕੁਝ ਪੈਸਾ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਵਿੱਚ ਰੱਖਣਾ ਗਗਨਦੀਪ ਲਈ ਲਾਹੇਵੰਦ ਹੋਵੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "A father gives such advice only if he thinks it will help his son; otherwise there would be no reason to say it.",
          "पिता ऐसी सलाह तभी देते हैं जब उन्हें लगे कि इससे बेटे का भला होगा; वरना इसे कहने का कोई कारण नहीं होगा।",
          "ਪਿਤਾ ਅਜਿਹੀ ਸਲਾਹ ਤਾਂ ਹੀ ਦਿੰਦੇ ਹਨ ਜੇ ਉਨ੍ਹਾਂ ਨੂੰ ਲੱਗੇ ਕਿ ਇਸ ਨਾਲ ਪੁੱਤਰ ਦਾ ਭਲਾ ਹੋਵੇਗਾ; ਨਹੀਂ ਤਾਂ ਇਹ ਕਹਿਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Gagandeep usually spends all his money on clothes and mobile phones.",
          "गगनदीप आमतौर पर अपना सारा पैसा कपड़ों और मोबाइल फ़ोन पर खर्च कर देता है।",
          "ਗਗਨਦੀਪ ਆਮ ਤੌਰ ਤੇ ਆਪਣਾ ਸਾਰਾ ਪੈਸਾ ਕੱਪੜਿਆਂ ਅਤੇ ਮੋਬਾਈਲ ਫ਼ੋਨਾਂ ਤੇ ਖ਼ਰਚ ਕਰ ਦਿੰਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Saving is good advice for anyone with a new job; nothing in the statement is about how Gagandeep spends money.",
          "नई नौकरी वाले किसी के लिए भी बचत अच्छी सलाह है; कथन में गगनदीप के खर्च करने के ढंग के बारे में कुछ नहीं है।",
          "ਨਵੀਂ ਨੌਕਰੀ ਵਾਲੇ ਕਿਸੇ ਲਈ ਵੀ ਬੱਚਤ ਚੰਗੀ ਸਲਾਹ ਹੈ; ਕਥਨ ਵਿੱਚ ਗਗਨਦੀਪ ਦੇ ਖ਼ਰਚ ਕਰਨ ਦੇ ਢੰਗ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "A fixed deposit gives the highest return among all ways of saving.",
          "बचत के सभी तरीकों में सबसे ज़्यादा लाभ सावधि जमा से मिलता है।",
          "ਬੱਚਤ ਦੇ ਸਾਰੇ ਤਰੀਕਿਆਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਵੱਧ ਲਾਭ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਤੋਂ ਮਿਲਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The father only says a fixed deposit is a good place for some money; 'highest return among all' is an extreme comparison he does not need.",
          "पिता केवल इतना कहते हैं कि कुछ पैसा सावधि जमा में रखना अच्छा है; 'सबसे ज़्यादा लाभ' वाली तुलना की उन्हें ज़रूरत नहीं।",
          "ਪਿਤਾ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦੇ ਹਨ ਕਿ ਕੁਝ ਪੈਸਾ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਵਿੱਚ ਰੱਖਣਾ ਚੰਗਾ ਹੈ; 'ਸਭ ਤੋਂ ਵੱਧ ਲਾਭ' ਵਾਲੀ ਤੁਲਨਾ ਦੀ ਉਨ੍ਹਾਂ ਨੂੰ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL002-DRAIN-CLEANING",
    ql: "STA-QL-002",
    difficulty: "MEDIUM",
    statement: t(
      "An expert committee has recommended that the Punjab government get all the drains of Ludhiana cleaned before 15 June every year to prevent waterlogging during the monsoon.",
      "एक विशेषज्ञ समिति ने सिफ़ारिश की है कि मानसून में जलभराव रोकने के लिए पंजाब सरकार हर वर्ष 15 जून से पहले लुधियाना के सभी नालों की सफ़ाई करवाए।",
      "ਇੱਕ ਮਾਹਿਰ ਕਮੇਟੀ ਨੇ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਹੈ ਕਿ ਮਾਨਸੂਨ ਦੌਰਾਨ ਪਾਣੀ ਖੜ੍ਹਨ ਤੋਂ ਰੋਕਣ ਲਈ ਪੰਜਾਬ ਸਰਕਾਰ ਹਰ ਸਾਲ 15 ਜੂਨ ਤੋਂ ਪਹਿਲਾਂ ਲੁਧਿਆਣੇ ਦੇ ਸਾਰੇ ਨਾਲਿਆਂ ਦੀ ਸਫ਼ਾਈ ਕਰਵਾਏ।",
    ),
    assumptions: [
      {
        text: t(
          "Clean drains help to reduce waterlogging in the city during heavy rain.",
          "साफ़ नाले भारी बारिश के समय शहर में जलभराव कम करने में मदद करते हैं।",
          "ਸਾਫ਼ ਨਾਲੇ ਭਾਰੀ ਮੀਂਹ ਸਮੇਂ ਸ਼ਹਿਰ ਵਿੱਚ ਪਾਣੀ ਖੜ੍ਹਨ ਨੂੰ ਘਟਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The committee wants cleaning 'to prevent waterlogging'; if clean drains made no difference, the recommendation would be pointless.",
          "समिति 'जलभराव रोकने के लिए' सफ़ाई चाहती है; अगर साफ़ नालों से कोई फ़र्क न पड़े, तो सिफ़ारिश बेकार होगी।",
          "ਕਮੇਟੀ 'ਪਾਣੀ ਖੜ੍ਹਨ ਤੋਂ ਰੋਕਣ ਲਈ' ਸਫ਼ਾਈ ਚਾਹੁੰਦੀ ਹੈ; ਜੇ ਸਾਫ਼ ਨਾਲਿਆਂ ਨਾਲ ਕੋਈ ਫ਼ਰਕ ਨਾ ਪਵੇ, ਤਾਂ ਸਿਫ਼ਾਰਸ਼ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "The government is in a position to get the drains cleaned before 15 June.",
          "सरकार 15 जून से पहले नालों की सफ़ाई करवाने की स्थिति में है।",
          "ਸਰਕਾਰ 15 ਜੂਨ ਤੋਂ ਪਹਿਲਾਂ ਨਾਲਿਆਂ ਦੀ ਸਫ਼ਾਈ ਕਰਵਾਉਣ ਦੀ ਹਾਲਤ ਵਿੱਚ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "A committee recommends only what can be done; if the work could not be finished by 15 June, the deadline would be meaningless.",
          "समिति वही सिफ़ारिश करती है जो किया जा सके; अगर काम 15 जून तक हो ही न सके, तो यह समय-सीमा बेमतलब होगी।",
          "ਕਮੇਟੀ ਉਹੀ ਸਿਫ਼ਾਰਸ਼ ਕਰਦੀ ਹੈ ਜੋ ਕੀਤਾ ਜਾ ਸਕੇ; ਜੇ ਕੰਮ 15 ਜੂਨ ਤੱਕ ਹੋ ਹੀ ਨਾ ਸਕੇ, ਤਾਂ ਇਹ ਸਮਾਂ-ਸੀਮਾ ਬੇਮਤਲਬ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Blocked drains are the only cause of waterlogging in Ludhiana.",
          "लुधियाना में जलभराव का एकमात्र कारण बंद नाले हैं।",
          "ਲੁਧਿਆਣੇ ਵਿੱਚ ਪਾਣੀ ਖੜ੍ਹਨ ਦਾ ਇੱਕੋ-ਇੱਕ ਕਾਰਨ ਬੰਦ ਨਾਲੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "Cleaning drains can help even if there are other causes too; the word 'only' makes this an extreme claim.",
          "दूसरे कारण भी हों, तब भी नालों की सफ़ाई मदद कर सकती है; 'एकमात्र' शब्द इसे बढ़ा-चढ़ाकर कही गई बात बनाता है।",
          "ਹੋਰ ਕਾਰਨ ਵੀ ਹੋਣ, ਤਾਂ ਵੀ ਨਾਲਿਆਂ ਦੀ ਸਫ਼ਾਈ ਮਦਦ ਕਰ ਸਕਦੀ ਹੈ; 'ਇੱਕੋ-ਇੱਕ' ਸ਼ਬਦ ਇਸ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਬਣਾਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Other cities of Punjab do not face waterlogging during the monsoon.",
          "पंजाब के दूसरे शहरों में मानसून के दौरान जलभराव नहीं होता।",
          "ਪੰਜਾਬ ਦੇ ਹੋਰ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਮਾਨਸੂਨ ਦੌਰਾਨ ਪਾਣੀ ਨਹੀਂ ਖੜ੍ਹਦਾ।",
        ),
        implicit: false,
        why: t(
          "The recommendation is only about Ludhiana; it says nothing about, and needs nothing from, other cities.",
          "सिफ़ारिश केवल लुधियाना के बारे में है; दूसरे शहरों के बारे में वह न कुछ कहती है, न उसे कुछ मानने की ज़रूरत है।",
          "ਸਿਫ਼ਾਰਸ਼ ਸਿਰਫ਼ ਲੁਧਿਆਣੇ ਬਾਰੇ ਹੈ; ਹੋਰ ਸ਼ਹਿਰਾਂ ਬਾਰੇ ਉਹ ਨਾ ਕੁਝ ਕਹਿੰਦੀ ਹੈ, ਨਾ ਉਸ ਨੂੰ ਕੁਝ ਮੰਨਣ ਦੀ ਲੋੜ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL002-COACH-FAST-BOWLING",
    ql: "STA-QL-002",
    difficulty: "MEDIUM",
    statement: t(
      "The coach of the Mohali under-19 cricket team has advised the batsmen to practise against fast bowling for one hour daily before next month's zonal tournament.",
      "मोहाली अंडर-19 क्रिकेट टीम के कोच ने बल्लेबाज़ों को सलाह दी है कि अगले महीने होने वाले क्षेत्रीय टूर्नामेंट से पहले वे रोज़ एक घंटा तेज़ गेंदबाज़ी के सामने अभ्यास करें।",
      "ਮੋਹਾਲੀ ਅੰਡਰ-19 ਕ੍ਰਿਕਟ ਟੀਮ ਦੇ ਕੋਚ ਨੇ ਬੱਲੇਬਾਜ਼ਾਂ ਨੂੰ ਸਲਾਹ ਦਿੱਤੀ ਹੈ ਕਿ ਅਗਲੇ ਮਹੀਨੇ ਹੋਣ ਵਾਲੇ ਖੇਤਰੀ ਟੂਰਨਾਮੈਂਟ ਤੋਂ ਪਹਿਲਾਂ ਉਹ ਹਰ ਰੋਜ਼ ਇੱਕ ਘੰਟਾ ਤੇਜ਼ ਗੇਂਦਬਾਜ਼ੀ ਅੱਗੇ ਅਭਿਆਸ ਕਰਨ।",
    ),
    assumptions: [
      {
        text: t(
          "Practice against fast bowling will help the batsmen in the tournament.",
          "तेज़ गेंदबाज़ी के सामने अभ्यास से बल्लेबाज़ों को टूर्नामेंट में मदद मिलेगी।",
          "ਤੇਜ਼ ਗੇਂਦਬਾਜ਼ੀ ਅੱਗੇ ਅਭਿਆਸ ਨਾਲ ਬੱਲੇਬਾਜ਼ਾਂ ਨੂੰ ਟੂਰਨਾਮੈਂਟ ਵਿੱਚ ਮਦਦ ਮਿਲੇਗੀ।",
        ),
        implicit: true,
        why: t(
          "The coach links the practice to the coming tournament; if it would not help there, the advice would be pointless.",
          "कोच इस अभ्यास को आने वाले टूर्नामेंट से जोड़ते हैं; अगर इससे वहाँ मदद न मिले, तो सलाह बेकार होगी।",
          "ਕੋਚ ਇਸ ਅਭਿਆਸ ਨੂੰ ਆਉਣ ਵਾਲੇ ਟੂਰਨਾਮੈਂਟ ਨਾਲ ਜੋੜਦੇ ਹਨ; ਜੇ ਇਸ ਨਾਲ ਉੱਥੇ ਮਦਦ ਨਾ ਮਿਲੇ, ਤਾਂ ਸਲਾਹ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "The team is likely to face fast bowlers in the zonal tournament.",
          "क्षेत्रीय टूर्नामेंट में टीम का सामना तेज़ गेंदबाज़ों से होने की संभावना है।",
          "ਖੇਤਰੀ ਟੂਰਨਾਮੈਂਟ ਵਿੱਚ ਟੀਮ ਦਾ ਤੇਜ਼ ਗੇਂਦਬਾਜ਼ਾਂ ਨਾਲ ਸਾਹਮਣਾ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If the batsmen were not going to meet any fast bowling in the tournament, special practice against it would make no sense.",
          "अगर टूर्नामेंट में बल्लेबाज़ों को तेज़ गेंदबाज़ी मिलनी ही न हो, तो उसके लिए खास अभ्यास का कोई अर्थ नहीं होगा।",
          "ਜੇ ਟੂਰਨਾਮੈਂਟ ਵਿੱਚ ਬੱਲੇਬਾਜ਼ਾਂ ਨੂੰ ਤੇਜ਼ ਗੇਂਦਬਾਜ਼ੀ ਮਿਲਣੀ ਹੀ ਨਾ ਹੋਵੇ, ਤਾਂ ਉਸ ਲਈ ਖ਼ਾਸ ਅਭਿਆਸ ਦਾ ਕੋਈ ਅਰਥ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The batsmen of the team play spin bowling very well.",
          "टीम के बल्लेबाज़ स्पिन गेंदबाज़ी बहुत अच्छी खेलते हैं।",
          "ਟੀਮ ਦੇ ਬੱਲੇਬਾਜ਼ ਸਪਿਨ ਗੇਂਦਬਾਜ਼ੀ ਬਹੁਤ ਵਧੀਆ ਖੇਡਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The advice is only about fast bowling; it takes nothing for granted about how the batsmen play spin.",
          "सलाह केवल तेज़ गेंदबाज़ी के बारे में है; स्पिन खेलने के बारे में वह कुछ भी मानकर नहीं चलती।",
          "ਸਲਾਹ ਸਿਰਫ਼ ਤੇਜ਼ ਗੇਂਦਬਾਜ਼ੀ ਬਾਰੇ ਹੈ; ਸਪਿਨ ਖੇਡਣ ਬਾਰੇ ਉਹ ਕੁਝ ਵੀ ਮੰਨ ਕੇ ਨਹੀਂ ਚੱਲਦੀ।",
        ),
      },
      {
        text: t(
          "The team lost all its matches in the last season.",
          "पिछले सीज़न में टीम अपने सभी मैच हार गई थी।",
          "ਪਿਛਲੇ ਸੀਜ਼ਨ ਵਿੱਚ ਟੀਮ ਆਪਣੇ ਸਾਰੇ ਮੈਚ ਹਾਰ ਗਈ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "A coach can advise practice before any tournament; the team's past results are not needed for this advice.",
          "कोच किसी भी टूर्नामेंट से पहले अभ्यास की सलाह दे सकते हैं; इस सलाह के लिए टीम के पिछले परिणाम ज़रूरी नहीं।",
          "ਕੋਚ ਕਿਸੇ ਵੀ ਟੂਰਨਾਮੈਂਟ ਤੋਂ ਪਹਿਲਾਂ ਅਭਿਆਸ ਦੀ ਸਲਾਹ ਦੇ ਸਕਦੇ ਹਨ; ਇਸ ਸਲਾਹ ਲਈ ਟੀਮ ਦੇ ਪਿਛਲੇ ਨਤੀਜੇ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL002-RECURRING-DEPOSIT",
    ql: "STA-QL-002",
    difficulty: "MEDIUM",
    statement: t(
      "A financial adviser says, 'Young people who have just started earning should begin a recurring deposit of at least 1,000 rupees a month as early as possible.'",
      "एक वित्तीय सलाहकार कहते हैं, 'जिन युवाओं ने अभी कमाना शुरू किया है, उन्हें जितनी जल्दी हो सके, हर महीने कम से कम 1,000 रुपये की आवर्ती जमा शुरू कर देनी चाहिए।'",
      "ਇੱਕ ਵਿੱਤੀ ਸਲਾਹਕਾਰ ਕਹਿੰਦੇ ਹਨ, 'ਜਿਨ੍ਹਾਂ ਨੌਜਵਾਨਾਂ ਨੇ ਹੁਣੇ ਕਮਾਉਣਾ ਸ਼ੁਰੂ ਕੀਤਾ ਹੈ, ਉਨ੍ਹਾਂ ਨੂੰ ਜਿੰਨੀ ਜਲਦੀ ਹੋ ਸਕੇ, ਹਰ ਮਹੀਨੇ ਘੱਟੋ-ਘੱਟ 1,000 ਰੁਪਏ ਦੀ ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਸ਼ੁਰੂ ਕਰ ਦੇਣੀ ਚਾਹੀਦੀ ਹੈ।'",
    ),
    assumptions: [
      {
        text: t(
          "Young people who have just started earning can save at least 1,000 rupees a month.",
          "अभी-अभी कमाना शुरू करने वाले युवा हर महीने कम से कम 1,000 रुपये बचा सकते हैं।",
          "ਹੁਣੇ-ਹੁਣੇ ਕਮਾਉਣਾ ਸ਼ੁਰੂ ਕਰਨ ਵਾਲੇ ਨੌਜਵਾਨ ਹਰ ਮਹੀਨੇ ਘੱਟੋ-ਘੱਟ 1,000 ਰੁਪਏ ਬਚਾ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The adviser fixes a minimum of 1,000 rupees; if young earners could not spare that much, the advice could not be followed.",
          "सलाहकार कम से कम 1,000 रुपये की बात करते हैं; अगर युवा इतना बचा ही न सकें, तो सलाह मानी नहीं जा सकेगी।",
          "ਸਲਾਹਕਾਰ ਘੱਟੋ-ਘੱਟ 1,000 ਰੁਪਏ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ; ਜੇ ਨੌਜਵਾਨ ਇੰਨਾ ਬਚਾ ਹੀ ਨਾ ਸਕਣ, ਤਾਂ ਸਲਾਹ ਮੰਨੀ ਨਹੀਂ ਜਾ ਸਕੇਗੀ।",
        ),
      },
      {
        text: t(
          "Starting to save early is better for young earners than starting late.",
          "कमाने वाले युवाओं के लिए देर से बचत शुरू करने की तुलना में जल्दी शुरू करना बेहतर है।",
          "ਕਮਾਉਣ ਵਾਲੇ ਨੌਜਵਾਨਾਂ ਲਈ ਦੇਰ ਨਾਲ ਬੱਚਤ ਸ਼ੁਰੂ ਕਰਨ ਨਾਲੋਂ ਜਲਦੀ ਸ਼ੁਰੂ ਕਰਨਾ ਵਧੀਆ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The words 'as early as possible' make sense only if an early start is better; otherwise the timing would not matter.",
          "'जितनी जल्दी हो सके' कहना तभी सार्थक है जब जल्दी शुरू करना बेहतर हो; वरना समय से कोई फ़र्क नहीं पड़ेगा।",
          "'ਜਿੰਨੀ ਜਲਦੀ ਹੋ ਸਕੇ' ਕਹਿਣਾ ਤਾਂ ਹੀ ਸਾਰਥਕ ਹੈ ਜੇ ਜਲਦੀ ਸ਼ੁਰੂ ਕਰਨਾ ਵਧੀਆ ਹੋਵੇ; ਨਹੀਂ ਤਾਂ ਸਮੇਂ ਨਾਲ ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ ਪਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Young earners waste most of their income on things they do not need.",
          "कमाने वाले युवा अपनी ज़्यादातर कमाई बेकार की चीज़ों पर उड़ा देते हैं।",
          "ਕਮਾਉਣ ਵਾਲੇ ਨੌਜਵਾਨ ਆਪਣੀ ਬਹੁਤੀ ਕਮਾਈ ਬੇਲੋੜੀਆਂ ਚੀਜ਼ਾਂ ਤੇ ਉਡਾ ਦਿੰਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "Saving is useful even for careful spenders; the adviser passes no judgement on how young people spend.",
          "सोच-समझकर खर्च करने वालों के लिए भी बचत उपयोगी है; सलाहकार युवाओं के खर्च के बारे में कोई राय नहीं देते।",
          "ਸੋਚ-ਸਮਝ ਕੇ ਖ਼ਰਚ ਕਰਨ ਵਾਲਿਆਂ ਲਈ ਵੀ ਬੱਚਤ ਲਾਭਦਾਇਕ ਹੈ; ਸਲਾਹਕਾਰ ਨੌਜਵਾਨਾਂ ਦੇ ਖ਼ਰਚ ਬਾਰੇ ਕੋਈ ਰਾਇ ਨਹੀਂ ਦਿੰਦੇ।",
        ),
      },
      {
        text: t(
          "A recurring deposit is better than every other form of saving.",
          "आवर्ती जमा बचत के हर दूसरे तरीके से बेहतर है।",
          "ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਬੱਚਤ ਦੇ ਹਰ ਦੂਜੇ ਤਰੀਕੇ ਨਾਲੋਂ ਵਧੀਆ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The adviser recommends a recurring deposit as a good start, not as better than 'every other' form; that comparison is not made.",
          "सलाहकार आवर्ती जमा को अच्छी शुरुआत बताते हैं, 'हर दूसरे' तरीके से बेहतर नहीं; ऐसी तुलना नहीं की गई।",
          "ਸਲਾਹਕਾਰ ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਨੂੰ ਚੰਗੀ ਸ਼ੁਰੂਆਤ ਦੱਸਦੇ ਹਨ, 'ਹਰ ਦੂਜੇ' ਤਰੀਕੇ ਨਾਲੋਂ ਵਧੀਆ ਨਹੀਂ; ਅਜਿਹੀ ਤੁਲਨਾ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL002-SARPANCH-BOIL-WATER",
    ql: "STA-QL-002",
    difficulty: "MEDIUM",
    statement: t(
      "After the village water tank was found to be dirty, the sarpanch of Kot Bhai advised all villagers to boil their drinking water for the next two weeks.",
      "गाँव की पानी की टंकी गंदी पाए जाने के बाद कोट भाई के सरपंच ने सभी गाँववालों को अगले दो सप्ताह तक पीने का पानी उबालकर पीने की सलाह दी।",
      "ਪਿੰਡ ਦੀ ਪਾਣੀ ਵਾਲੀ ਟੈਂਕੀ ਗੰਦੀ ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਕੋਟ ਭਾਈ ਦੇ ਸਰਪੰਚ ਨੇ ਸਾਰੇ ਪਿੰਡ ਵਾਸੀਆਂ ਨੂੰ ਅਗਲੇ ਦੋ ਹਫ਼ਤਿਆਂ ਤੱਕ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਉਬਾਲ ਕੇ ਪੀਣ ਦੀ ਸਲਾਹ ਦਿੱਤੀ।",
    ),
    assumptions: [
      {
        text: t(
          "Boiling makes the water from the tank safer to drink.",
          "उबालने से टंकी का पानी पीने के लिए अधिक सुरक्षित हो जाता है।",
          "ਉਬਾਲਣ ਨਾਲ ਟੈਂਕੀ ਦਾ ਪਾਣੀ ਪੀਣ ਲਈ ਵੱਧ ਸੁਰੱਖਿਅਤ ਹੋ ਜਾਂਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If boiling did not make the water any safer, advising villagers to boil it would be pointless.",
          "अगर उबालने से पानी ज़रा भी सुरक्षित न हो, तो गाँववालों को उबालने की सलाह देना बेकार होगा।",
          "ਜੇ ਉਬਾਲਣ ਨਾਲ ਪਾਣੀ ਜ਼ਰਾ ਵੀ ਸੁਰੱਖਿਅਤ ਨਾ ਹੋਵੇ, ਤਾਂ ਪਿੰਡ ਵਾਸੀਆਂ ਨੂੰ ਉਬਾਲਣ ਦੀ ਸਲਾਹ ਦੇਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The villagers have the means to boil their drinking water at home.",
          "गाँववालों के पास घर पर पीने का पानी उबालने के साधन हैं।",
          "ਪਿੰਡ ਵਾਸੀਆਂ ਕੋਲ ਘਰ ਵਿੱਚ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਉਬਾਲਣ ਦੇ ਸਾਧਨ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The sarpanch expects villagers to follow the advice; if they had no way to boil water, it could not be followed.",
          "सरपंच उम्मीद करते हैं कि गाँववाले सलाह मानेंगे; अगर उनके पास पानी उबालने का कोई साधन न हो, तो सलाह मानी ही नहीं जा सकती।",
          "ਸਰਪੰਚ ਉਮੀਦ ਕਰਦੇ ਹਨ ਕਿ ਪਿੰਡ ਵਾਸੀ ਸਲਾਹ ਮੰਨਣਗੇ; ਜੇ ਉਨ੍ਹਾਂ ਕੋਲ ਪਾਣੀ ਉਬਾਲਣ ਦਾ ਕੋਈ ਸਾਧਨ ਨਾ ਹੋਵੇ, ਤਾਂ ਸਲਾਹ ਮੰਨੀ ਹੀ ਨਹੀਂ ਜਾ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "The village water tank was found to be dirty.",
          "गाँव की पानी की टंकी गंदी पाई गई थी।",
          "ਪਿੰਡ ਦੀ ਪਾਣੀ ਵਾਲੀ ਟੈਂਕੀ ਗੰਦੀ ਮਿਲੀ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "This is already stated in the statement; a fact that is written down is not an assumption.",
          "यह बात कथन में पहले से लिखी है; जो बात लिखी हुई हो, वह पूर्वधारणा नहीं होती।",
          "ਇਹ ਗੱਲ ਕਥਨ ਵਿੱਚ ਪਹਿਲਾਂ ਹੀ ਲਿਖੀ ਹੈ; ਜੋ ਗੱਲ ਲਿਖੀ ਹੋਈ ਹੋਵੇ, ਉਹ ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Many villagers fell ill after drinking water from the tank.",
          "टंकी का पानी पीने के बाद कई गाँववाले बीमार पड़ गए थे।",
          "ਟੈਂਕੀ ਦਾ ਪਾਣੀ ਪੀਣ ਤੋਂ ਬਾਅਦ ਕਈ ਪਿੰਡ ਵਾਸੀ ਬਿਮਾਰ ਹੋ ਗਏ ਸਨ।",
        ),
        implicit: false,
        why: t(
          "The advice follows from the dirty tank alone; nobody needs to have fallen ill for it to make sense.",
          "सलाह केवल टंकी गंदी होने के कारण दी गई है; इसके सार्थक होने के लिए किसी का बीमार पड़ना ज़रूरी नहीं।",
          "ਸਲਾਹ ਸਿਰਫ਼ ਟੈਂਕੀ ਗੰਦੀ ਹੋਣ ਕਾਰਨ ਦਿੱਤੀ ਗਈ ਹੈ; ਇਸ ਦੇ ਸਾਰਥਕ ਹੋਣ ਲਈ ਕਿਸੇ ਦਾ ਬਿਮਾਰ ਹੋਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL002-MEDICINE-DIZZINESS",
    ql: "STA-QL-002",
    difficulty: "HARD",
    statement: t(
      "A doctor at the Government Medical College, Amritsar, tells a patient, 'Take this medicine after meals. If you feel dizzy, stop taking it and come to see me at once.'",
      "सरकारी मेडिकल कॉलेज, अमृतसर के एक डॉक्टर एक मरीज़ से कहते हैं, 'यह दवा खाना खाने के बाद लेना। अगर चक्कर आएँ, तो इसे लेना बंद कर देना और तुरंत मुझसे मिलने आना।'",
      "ਸਰਕਾਰੀ ਮੈਡੀਕਲ ਕਾਲਜ, ਅੰਮ੍ਰਿਤਸਰ ਦੇ ਇੱਕ ਡਾਕਟਰ ਇੱਕ ਮਰੀਜ਼ ਨੂੰ ਕਹਿੰਦੇ ਹਨ, 'ਇਹ ਦਵਾਈ ਰੋਟੀ ਖਾਣ ਤੋਂ ਬਾਅਦ ਲੈਣੀ। ਜੇ ਚੱਕਰ ਆਉਣ, ਤਾਂ ਇਹ ਲੈਣੀ ਬੰਦ ਕਰ ਦੇਣੀ ਅਤੇ ਤੁਰੰਤ ਮੈਨੂੰ ਮਿਲਣ ਆਉਣਾ।'",
    ),
    assumptions: [
      {
        text: t(
          "The medicine may cause dizziness in some patients.",
          "यह दवा कुछ मरीज़ों में चक्कर पैदा कर सकती है।",
          "ਇਹ ਦਵਾਈ ਕੁਝ ਮਰੀਜ਼ਾਂ ਨੂੰ ਚੱਕਰ ਲਿਆ ਸਕਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The doctor asks the patient to stop the medicine if dizziness comes; this warning makes sense only if the medicine can cause it.",
          "डॉक्टर चक्कर आने पर दवा बंद करने को कहते हैं; यह चेतावनी तभी सार्थक है जब दवा से चक्कर आ सकते हों।",
          "ਡਾਕਟਰ ਚੱਕਰ ਆਉਣ ਤੇ ਦਵਾਈ ਬੰਦ ਕਰਨ ਲਈ ਕਹਿੰਦੇ ਹਨ; ਇਹ ਚੇਤਾਵਨੀ ਤਾਂ ਹੀ ਸਾਰਥਕ ਹੈ ਜੇ ਦਵਾਈ ਨਾਲ ਚੱਕਰ ਆ ਸਕਦੇ ਹੋਣ।",
        ),
      },
      {
        text: t(
          "The patient will be able to reach the doctor quickly if a problem arises.",
          "कोई परेशानी होने पर मरीज़ जल्दी डॉक्टर तक पहुँच सकेगा।",
          "ਕੋਈ ਤਕਲੀਫ਼ ਹੋਣ ਤੇ ਮਰੀਜ਼ ਜਲਦੀ ਡਾਕਟਰ ਤੱਕ ਪਹੁੰਚ ਸਕੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "The doctor says 'come to see me at once'; if the patient could not reach the doctor, this part of the advice would be useless.",
          "डॉक्टर कहते हैं 'तुरंत मुझसे मिलने आना'; अगर मरीज़ डॉक्टर तक पहुँच ही न सके, तो सलाह का यह हिस्सा बेकार होगा।",
          "ਡਾਕਟਰ ਕਹਿੰਦੇ ਹਨ 'ਤੁਰੰਤ ਮੈਨੂੰ ਮਿਲਣ ਆਉਣਾ'; ਜੇ ਮਰੀਜ਼ ਡਾਕਟਰ ਤੱਕ ਪਹੁੰਚ ਹੀ ਨਾ ਸਕੇ, ਤਾਂ ਸਲਾਹ ਦਾ ਇਹ ਹਿੱਸਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The medicine will not work at all if it is taken before meals.",
          "अगर दवा खाने से पहले ली जाए, तो वह बिल्कुल असर नहीं करेगी।",
          "ਜੇ ਦਵਾਈ ਰੋਟੀ ਖਾਣ ਤੋਂ ਪਹਿਲਾਂ ਲਈ ਜਾਵੇ, ਤਾਂ ਉਹ ਬਿਲਕੁਲ ਅਸਰ ਨਹੀਂ ਕਰੇਗੀ।",
        ),
        implicit: false,
        why: t(
          "'After meals' may be advised for many reasons, such as an upset stomach; 'will not work at all' is far stronger than the advice needs.",
          "'खाने के बाद' कई कारणों से कहा जा सकता है, जैसे पेट खराब न हो; 'बिल्कुल असर नहीं करेगी' सलाह की ज़रूरत से बहुत आगे की बात है।",
          "'ਰੋਟੀ ਤੋਂ ਬਾਅਦ' ਕਈ ਕਾਰਨਾਂ ਕਰਕੇ ਕਿਹਾ ਜਾ ਸਕਦਾ ਹੈ, ਜਿਵੇਂ ਪੇਟ ਖ਼ਰਾਬ ਨਾ ਹੋਵੇ; 'ਬਿਲਕੁਲ ਅਸਰ ਨਹੀਂ ਕਰੇਗੀ' ਸਲਾਹ ਦੀ ਲੋੜ ਤੋਂ ਬਹੁਤ ਅੱਗੇ ਦੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "The patient will surely feel dizzy after taking the medicine.",
          "दवा लेने के बाद मरीज़ को निश्चित रूप से चक्कर आएँगे।",
          "ਦਵਾਈ ਲੈਣ ਤੋਂ ਬਾਅਦ ਮਰੀਜ਼ ਨੂੰ ਜ਼ਰੂਰ ਚੱਕਰ ਆਉਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "The doctor says 'if you feel dizzy', which shows it may or may not happen; if it were sure, the doctor would not prescribe the medicine this way.",
          "डॉक्टर 'अगर चक्कर आएँ' कहते हैं, यानी ऐसा हो भी सकता है और नहीं भी; अगर यह पक्का होता, तो डॉक्टर इस तरह दवा न देते।",
          "ਡਾਕਟਰ 'ਜੇ ਚੱਕਰ ਆਉਣ' ਕਹਿੰਦੇ ਹਨ, ਭਾਵ ਅਜਿਹਾ ਹੋ ਵੀ ਸਕਦਾ ਹੈ ਅਤੇ ਨਹੀਂ ਵੀ; ਜੇ ਇਹ ਪੱਕਾ ਹੁੰਦਾ, ਤਾਂ ਡਾਕਟਰ ਇਸ ਤਰ੍ਹਾਂ ਦਵਾਈ ਨਾ ਦਿੰਦੇ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL002-WINTER-SCHOOL-TIMINGS",
    ql: "STA-QL-002",
    difficulty: "HARD",
    statement: t(
      "A committee of the state education department has recommended that in December and January, primary schools should open at 10 a.m. instead of 8:30 a.m., so that young children do not have to travel in dense fog.",
      "राज्य शिक्षा विभाग की एक समिति ने सिफ़ारिश की है कि दिसंबर और जनवरी में प्राथमिक स्कूल सुबह 8:30 बजे के बजाय 10 बजे खुलें, ताकि छोटे बच्चों को घने कोहरे में आना-जाना न पड़े।",
      "ਰਾਜ ਸਿੱਖਿਆ ਵਿਭਾਗ ਦੀ ਇੱਕ ਕਮੇਟੀ ਨੇ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਹੈ ਕਿ ਦਸੰਬਰ ਅਤੇ ਜਨਵਰੀ ਵਿੱਚ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲ ਸਵੇਰੇ 8:30 ਵਜੇ ਦੀ ਥਾਂ 10 ਵਜੇ ਖੁੱਲ੍ਹਣ, ਤਾਂ ਜੋ ਛੋਟੇ ਬੱਚਿਆਂ ਨੂੰ ਸੰਘਣੀ ਧੁੰਦ ਵਿੱਚ ਆਉਣਾ-ਜਾਣਾ ਨਾ ਪਵੇ।",
    ),
    assumptions: [
      {
        text: t(
          "Dense fog is common in the early morning during December and January.",
          "दिसंबर और जनवरी में सुबह-सुबह घना कोहरा आम तौर पर होता है।",
          "ਦਸੰਬਰ ਅਤੇ ਜਨਵਰੀ ਵਿੱਚ ਸਵੇਰੇ-ਸਵੇਰੇ ਸੰਘਣੀ ਧੁੰਦ ਆਮ ਤੌਰ ਤੇ ਹੁੰਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The later timing is meant to keep children out of dense fog; if there were no such fog in these months, the change would be pointless.",
          "समय बदलने का उद्देश्य बच्चों को घने कोहरे से बचाना है; अगर इन महीनों में ऐसा कोहरा होता ही न हो, तो बदलाव बेमतलब होगा।",
          "ਸਮਾਂ ਬਦਲਣ ਦਾ ਮਕਸਦ ਬੱਚਿਆਂ ਨੂੰ ਸੰਘਣੀ ਧੁੰਦ ਤੋਂ ਬਚਾਉਣਾ ਹੈ; ਜੇ ਇਨ੍ਹਾਂ ਮਹੀਨਿਆਂ ਵਿੱਚ ਅਜਿਹੀ ਧੁੰਦ ਹੁੰਦੀ ਹੀ ਨਾ ਹੋਵੇ, ਤਾਂ ਬਦਲਾਅ ਬੇਮਤਲਬ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The fog is usually thinner by 10 a.m. than it is at 8:30 a.m.",
          "सुबह 10 बजे तक कोहरा आम तौर पर 8:30 बजे की तुलना में कम घना हो जाता है।",
          "ਸਵੇਰੇ 10 ਵਜੇ ਤੱਕ ਧੁੰਦ ਆਮ ਤੌਰ ਤੇ 8:30 ਵਜੇ ਨਾਲੋਂ ਘੱਟ ਸੰਘਣੀ ਹੋ ਜਾਂਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "Moving the opening time to 10 a.m. helps only if the fog is lighter by then; if it were just as dense, the later time would not help.",
          "स्कूल का समय 10 बजे करने से तभी मदद मिलेगी जब तब तक कोहरा कम हो जाए; अगर तब भी उतना ही घना हो, तो देर से खोलने का लाभ नहीं।",
          "ਸਕੂਲ ਦਾ ਸਮਾਂ 10 ਵਜੇ ਕਰਨ ਨਾਲ ਤਾਂ ਹੀ ਮਦਦ ਮਿਲੇਗੀ ਜੇ ਉਦੋਂ ਤੱਕ ਧੁੰਦ ਘੱਟ ਹੋ ਜਾਵੇ; ਜੇ ਉਦੋਂ ਵੀ ਓਨੀ ਹੀ ਸੰਘਣੀ ਹੋਵੇ, ਤਾਂ ਦੇਰ ਨਾਲ ਖੋਲ੍ਹਣ ਦਾ ਲਾਭ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Primary schools should open at 10 a.m. throughout the year.",
          "प्राथमिक स्कूल पूरे वर्ष सुबह 10 बजे खुलने चाहिए।",
          "ਪ੍ਰਾਇਮਰੀ ਸਕੂਲ ਪੂਰਾ ਸਾਲ ਸਵੇਰੇ 10 ਵਜੇ ਖੁੱਲ੍ਹਣੇ ਚਾਹੀਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The committee limits the change to December and January; a year-round change goes against its own words.",
          "समिति बदलाव को केवल दिसंबर और जनवरी तक रखती है; पूरे वर्ष की बात उसके अपने शब्दों के उलट है।",
          "ਕਮੇਟੀ ਬਦਲਾਅ ਨੂੰ ਸਿਰਫ਼ ਦਸੰਬਰ ਅਤੇ ਜਨਵਰੀ ਤੱਕ ਰੱਖਦੀ ਹੈ; ਪੂਰੇ ਸਾਲ ਦੀ ਗੱਲ ਉਸ ਦੇ ਆਪਣੇ ਸ਼ਬਦਾਂ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "Fog causes road accidents only in the early morning.",
          "कोहरे के कारण सड़क दुर्घटनाएँ केवल सुबह-सुबह ही होती हैं।",
          "ਧੁੰਦ ਕਾਰਨ ਸੜਕ ਹਾਦਸੇ ਸਿਰਫ਼ ਸਵੇਰੇ-ਸਵੇਰੇ ਹੀ ਹੁੰਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The committee needs only that fog is worse early in the morning; the word 'only' makes this an extreme claim it does not need.",
          "समिति के लिए इतना काफ़ी है कि सुबह-सुबह कोहरा ज़्यादा होता है; 'केवल' शब्द इसे ऐसी बढ़ी हुई बात बनाता है जिसकी ज़रूरत नहीं।",
          "ਕਮੇਟੀ ਲਈ ਇੰਨਾ ਕਾਫ਼ੀ ਹੈ ਕਿ ਸਵੇਰੇ-ਸਵੇਰੇ ਧੁੰਦ ਵੱਧ ਹੁੰਦੀ ਹੈ; 'ਸਿਰਫ਼' ਸ਼ਬਦ ਇਸ ਨੂੰ ਅਜਿਹੀ ਵਧਾਈ ਹੋਈ ਗੱਲ ਬਣਾਉਂਦਾ ਹੈ ਜਿਸ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* STA-QL-003 Notices and announcements to the public                 */
  /* ------------------------------------------------------------------ */
  {
    id: "STA2-QL003-PLATFORM-CHANGE",
    ql: "STA-QL-003",
    difficulty: "EASY",
    statement: t(
      "Announcement at Ambala Cantt railway station: 'Passengers, please note that the Paschim Express going to Amritsar will now arrive on platform number 5 instead of platform number 2.'",
      "अंबाला कैंट रेलवे स्टेशन पर घोषणा: 'यात्री कृपया ध्यान दें, अमृतसर जाने वाली पश्चिम एक्सप्रेस अब प्लेटफ़ॉर्म नंबर 2 के बजाय प्लेटफ़ॉर्म नंबर 5 पर आएगी।'",
      "ਅੰਬਾਲਾ ਛਾਉਣੀ ਰੇਲਵੇ ਸਟੇਸ਼ਨ ਤੇ ਐਲਾਨ: 'ਯਾਤਰੀ ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਦੇਣ, ਅੰਮ੍ਰਿਤਸਰ ਜਾਣ ਵਾਲੀ ਪੱਛਮ ਐਕਸਪ੍ਰੈੱਸ ਹੁਣ ਪਲੇਟਫ਼ਾਰਮ ਨੰਬਰ 2 ਦੀ ਥਾਂ ਪਲੇਟਫ਼ਾਰਮ ਨੰਬਰ 5 ਤੇ ਆਵੇਗੀ।'",
    ),
    assumptions: [
      {
        text: t(
          "Passengers at the station will hear and understand the announcement.",
          "स्टेशन पर मौजूद यात्री घोषणा सुनेंगे और समझेंगे।",
          "ਸਟੇਸ਼ਨ ਤੇ ਮੌਜੂਦ ਯਾਤਰੀ ਐਲਾਨ ਸੁਣਨਗੇ ਅਤੇ ਸਮਝਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "An announcement is made so that passengers hear it; if nobody could hear or understand it, making it would be useless.",
          "घोषणा इसलिए की जाती है कि यात्री उसे सुनें; अगर कोई उसे सुन या समझ ही न सके, तो घोषणा करना बेकार होगा।",
          "ਐਲਾਨ ਇਸ ਲਈ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਕਿ ਯਾਤਰੀ ਉਸ ਨੂੰ ਸੁਣਨ; ਜੇ ਕੋਈ ਉਸ ਨੂੰ ਸੁਣ ਜਾਂ ਸਮਝ ਹੀ ਨਾ ਸਕੇ, ਤਾਂ ਐਲਾਨ ਕਰਨਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Passengers for this train will move to platform number 5 to board it.",
          "इस गाड़ी के यात्री उसमें चढ़ने के लिए प्लेटफ़ॉर्म नंबर 5 पर चले जाएँगे।",
          "ਇਸ ਗੱਡੀ ਦੇ ਯਾਤਰੀ ਉਸ ਵਿੱਚ ਚੜ੍ਹਨ ਲਈ ਪਲੇਟਫ਼ਾਰਮ ਨੰਬਰ 5 ਤੇ ਚਲੇ ਜਾਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "The railway announces the change expecting passengers to act on it; if they stayed on platform 2, the announcement would serve no purpose.",
          "रेलवे यह बदलाव इस उम्मीद से बताती है कि यात्री उसके अनुसार चलेंगे; अगर वे प्लेटफ़ॉर्म 2 पर ही रहें, तो घोषणा का कोई अर्थ नहीं।",
          "ਰੇਲਵੇ ਇਹ ਬਦਲਾਅ ਇਸ ਉਮੀਦ ਨਾਲ ਦੱਸਦੀ ਹੈ ਕਿ ਯਾਤਰੀ ਉਸ ਮੁਤਾਬਕ ਚੱਲਣਗੇ; ਜੇ ਉਹ ਪਲੇਟਫ਼ਾਰਮ 2 ਤੇ ਹੀ ਰਹਿਣ, ਤਾਂ ਐਲਾਨ ਦਾ ਕੋਈ ਅਰਥ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Platform number 2 is closed for repairs today.",
          "प्लेटफ़ॉर्म नंबर 2 आज मरम्मत के लिए बंद है।",
          "ਪਲੇਟਫ਼ਾਰਮ ਨੰਬਰ 2 ਅੱਜ ਮੁਰੰਮਤ ਲਈ ਬੰਦ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The announcement gives no reason for the change; repair work is only one guess and is not needed.",
          "घोषणा में बदलाव का कोई कारण नहीं बताया गया; मरम्मत केवल एक अनुमान है, जिसकी ज़रूरत नहीं।",
          "ਐਲਾਨ ਵਿੱਚ ਬਦਲਾਅ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ; ਮੁਰੰਮਤ ਸਿਰਫ਼ ਇੱਕ ਅੰਦਾਜ਼ਾ ਹੈ, ਜਿਸ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The Paschim Express is running late today.",
          "पश्चिम एक्सप्रेस आज देरी से चल रही है।",
          "ਪੱਛਮ ਐਕਸਪ੍ਰੈੱਸ ਅੱਜ ਦੇਰੀ ਨਾਲ ਚੱਲ ਰਹੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Only the platform has changed; the announcement says nothing about the train's time.",
          "केवल प्लेटफ़ॉर्म बदला है; घोषणा गाड़ी के समय के बारे में कुछ नहीं कहती।",
          "ਸਿਰਫ਼ ਪਲੇਟਫ਼ਾਰਮ ਬਦਲਿਆ ਹੈ; ਐਲਾਨ ਗੱਡੀ ਦੇ ਸਮੇਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL003-SCHOOL-HOLIDAY-CIRCULAR",
    ql: "STA-QL-003",
    difficulty: "EASY",
    statement: t(
      "Circular from the principal of Government Senior Secondary School, Nabha: The school will remain closed on Monday on account of the local fair. Classes will be held as usual on Tuesday.",
      "सरकारी सीनियर सेकेंडरी स्कूल, नाभा के प्रधानाचार्य का परिपत्र: स्थानीय मेले के कारण सोमवार को स्कूल बंद रहेगा। मंगलवार को कक्षाएँ सामान्य रूप से लगेंगी।",
      "ਸਰਕਾਰੀ ਸੀਨੀਅਰ ਸੈਕੰਡਰੀ ਸਕੂਲ, ਨਾਭਾ ਦੇ ਪ੍ਰਿੰਸੀਪਲ ਦਾ ਸਰਕੂਲਰ: ਸਥਾਨਕ ਮੇਲੇ ਕਾਰਨ ਸੋਮਵਾਰ ਨੂੰ ਸਕੂਲ ਬੰਦ ਰਹੇਗਾ। ਮੰਗਲਵਾਰ ਨੂੰ ਜਮਾਤਾਂ ਆਮ ਵਾਂਗ ਲੱਗਣਗੀਆਂ।",
    ),
    assumptions: [
      {
        text: t(
          "Students and their parents will come to know about the holiday through the circular.",
          "विद्यार्थियों और उनके माता-पिता को परिपत्र से छुट्टी के बारे में पता चल जाएगा।",
          "ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਮਾਪਿਆਂ ਨੂੰ ਸਰਕੂਲਰ ਰਾਹੀਂ ਛੁੱਟੀ ਬਾਰੇ ਪਤਾ ਲੱਗ ਜਾਵੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "The principal issues a circular so that the news reaches students and parents; if it reached nobody, issuing it would be pointless.",
          "प्रधानाचार्य परिपत्र इसलिए जारी करते हैं कि सूचना विद्यार्थियों और माता-पिता तक पहुँचे; अगर यह किसी तक न पहुँचे, तो इसे जारी करना बेकार होगा।",
          "ਪ੍ਰਿੰਸੀਪਲ ਸਰਕੂਲਰ ਇਸ ਲਈ ਜਾਰੀ ਕਰਦੇ ਹਨ ਕਿ ਸੂਚਨਾ ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਮਾਪਿਆਂ ਤੱਕ ਪਹੁੰਚੇ; ਜੇ ਇਹ ਕਿਸੇ ਤੱਕ ਨਾ ਪਹੁੰਚੇ, ਤਾਂ ਇਸ ਨੂੰ ਜਾਰੀ ਕਰਨਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "All the schools of Nabha will be closed on Monday.",
          "सोमवार को नाभा के सभी स्कूल बंद रहेंगे।",
          "ਸੋਮਵਾਰ ਨੂੰ ਨਾਭਾ ਦੇ ਸਾਰੇ ਸਕੂਲ ਬੰਦ ਰਹਿਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "The circular is about one school only; it takes nothing for granted about 'all the schools' of the town.",
          "परिपत्र केवल एक स्कूल के बारे में है; वह शहर के 'सभी स्कूलों' के बारे में कुछ भी मानकर नहीं चलता।",
          "ਸਰਕੂਲਰ ਸਿਰਫ਼ ਇੱਕ ਸਕੂਲ ਬਾਰੇ ਹੈ; ਉਹ ਸ਼ਹਿਰ ਦੇ 'ਸਾਰੇ ਸਕੂਲਾਂ' ਬਾਰੇ ਕੁਝ ਵੀ ਮੰਨ ਕੇ ਨਹੀਂ ਚੱਲਦਾ।",
        ),
      },
      {
        text: t(
          "The students had asked the principal for a holiday on Monday.",
          "विद्यार्थियों ने प्रधानाचार्य से सोमवार की छुट्टी माँगी थी।",
          "ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਪ੍ਰਿੰਸੀਪਲ ਤੋਂ ਸੋਮਵਾਰ ਦੀ ਛੁੱਟੀ ਮੰਗੀ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "The circular gives the local fair as the reason; a request from students is an added story it does not need.",
          "परिपत्र में कारण स्थानीय मेला बताया गया है; विद्यार्थियों की माँग ऊपर से जोड़ी गई बात है, जिसकी इसे ज़रूरत नहीं।",
          "ਸਰਕੂਲਰ ਵਿੱਚ ਕਾਰਨ ਸਥਾਨਕ ਮੇਲਾ ਦੱਸਿਆ ਗਿਆ ਹੈ; ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਮੰਗ ਉੱਤੋਂ ਜੋੜੀ ਗਈ ਗੱਲ ਹੈ, ਜਿਸ ਦੀ ਇਸ ਨੂੰ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Every student of the school will visit the fair on Monday.",
          "स्कूल का हर विद्यार्थी सोमवार को मेला देखने जाएगा।",
          "ਸਕੂਲ ਦਾ ਹਰ ਵਿਦਿਆਰਥੀ ਸੋਮਵਾਰ ਨੂੰ ਮੇਲਾ ਵੇਖਣ ਜਾਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The school closes because of the fair, but the circular does not need 'every student' to go there; this is an extreme guess.",
          "स्कूल मेले के कारण बंद है, पर परिपत्र के लिए यह ज़रूरी नहीं कि 'हर विद्यार्थी' मेले में जाए; यह बढ़ा-चढ़ाकर लगाया गया अनुमान है।",
          "ਸਕੂਲ ਮੇਲੇ ਕਾਰਨ ਬੰਦ ਹੈ, ਪਰ ਸਰਕੂਲਰ ਲਈ ਇਹ ਜ਼ਰੂਰੀ ਨਹੀਂ ਕਿ 'ਹਰ ਵਿਦਿਆਰਥੀ' ਮੇਲੇ ਵਿੱਚ ਜਾਵੇ; ਇਹ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਲਾਇਆ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL003-BANK-CLOSED-ATM",
    ql: "STA-QL-003",
    difficulty: "EASY",
    statement: t(
      "Notice at a bank branch in Hoshiarpur: The branch will remain closed on Thursday for renovation work. Customers can use the ATM outside the branch to withdraw cash that day.",
      "होशियारपुर की एक बैंक शाखा में सूचना: नवीनीकरण के काम के कारण गुरुवार को शाखा बंद रहेगी। उस दिन ग्राहक नकद निकालने के लिए शाखा के बाहर लगे एटीएम का उपयोग कर सकते हैं।",
      "ਹੁਸ਼ਿਆਰਪੁਰ ਦੀ ਇੱਕ ਬੈਂਕ ਸ਼ਾਖਾ ਵਿੱਚ ਸੂਚਨਾ: ਨਵੀਨੀਕਰਨ ਦੇ ਕੰਮ ਕਾਰਨ ਵੀਰਵਾਰ ਨੂੰ ਸ਼ਾਖਾ ਬੰਦ ਰਹੇਗੀ। ਉਸ ਦਿਨ ਗਾਹਕ ਨਕਦੀ ਕਢਵਾਉਣ ਲਈ ਸ਼ਾਖਾ ਦੇ ਬਾਹਰ ਲੱਗਿਆ ਏਟੀਐਮ ਵਰਤ ਸਕਦੇ ਹਨ।",
    ),
    assumptions: [
      {
        text: t(
          "The ATM outside the branch will be working on Thursday.",
          "शाखा के बाहर लगा एटीएम गुरुवार को चालू रहेगा।",
          "ਸ਼ਾਖਾ ਦੇ ਬਾਹਰ ਲੱਗਿਆ ਏਟੀਐਮ ਵੀਰਵਾਰ ਨੂੰ ਚਾਲੂ ਰਹੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "If the ATM were also shut on Thursday, telling customers to use it would make no sense.",
          "अगर गुरुवार को एटीएम भी बंद हो, तो ग्राहकों से उसका उपयोग करने को कहना बेमतलब होगा।",
          "ਜੇ ਵੀਰਵਾਰ ਨੂੰ ਏਟੀਐਮ ਵੀ ਬੰਦ ਹੋਵੇ, ਤਾਂ ਗਾਹਕਾਂ ਨੂੰ ਉਸ ਨੂੰ ਵਰਤਣ ਲਈ ਕਹਿਣਾ ਬੇਮਤਲਬ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Customers will see the notice before Thursday.",
          "ग्राहक गुरुवार से पहले यह सूचना देख लेंगे।",
          "ਗਾਹਕ ਵੀਰਵਾਰ ਤੋਂ ਪਹਿਲਾਂ ਇਹ ਸੂਚਨਾ ਵੇਖ ਲੈਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "The notice is put up in advance so that customers can plan; if nobody saw it before Thursday, it would be useless.",
          "सूचना पहले से इसलिए लगाई गई है कि ग्राहक योजना बना सकें; अगर गुरुवार से पहले कोई इसे न देखे, तो यह बेकार होगी।",
          "ਸੂਚਨਾ ਪਹਿਲਾਂ ਤੋਂ ਇਸ ਲਈ ਲਾਈ ਗਈ ਹੈ ਕਿ ਗਾਹਕ ਯੋਜਨਾ ਬਣਾ ਸਕਣ; ਜੇ ਵੀਰਵਾਰ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਇਸ ਨੂੰ ਨਾ ਵੇਖੇ, ਤਾਂ ਇਹ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "The branch building was in a very bad condition.",
          "शाखा की इमारत बहुत खराब हालत में थी।",
          "ਸ਼ਾਖਾ ਦੀ ਇਮਾਰਤ ਬਹੁਤ ਮਾੜੀ ਹਾਲਤ ਵਿੱਚ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "Renovation can be done to a building in any condition; the notice says nothing about how bad the building was.",
          "नवीनीकरण किसी भी हालत की इमारत में हो सकता है; सूचना यह नहीं बताती कि इमारत कितनी खराब थी।",
          "ਨਵੀਨੀਕਰਨ ਕਿਸੇ ਵੀ ਹਾਲਤ ਦੀ ਇਮਾਰਤ ਵਿੱਚ ਹੋ ਸਕਦਾ ਹੈ; ਸੂਚਨਾ ਇਹ ਨਹੀਂ ਦੱਸਦੀ ਕਿ ਇਮਾਰਤ ਕਿੰਨੀ ਮਾੜੀ ਸੀ।",
        ),
      },
      {
        text: t(
          "None of the customers will need any other bank service on Thursday.",
          "गुरुवार को किसी ग्राहक को बैंक की कोई दूसरी सेवा नहीं चाहिए होगी।",
          "ਵੀਰਵਾਰ ਨੂੰ ਕਿਸੇ ਗਾਹਕ ਨੂੰ ਬੈਂਕ ਦੀ ਕੋਈ ਹੋਰ ਸੇਵਾ ਨਹੀਂ ਚਾਹੀਦੀ ਹੋਵੇਗੀ।",
        ),
        implicit: false,
        why: t(
          "The bank only offers the ATM for cash; it does not need to believe that nobody will want other services that day.",
          "बैंक केवल नकद के लिए एटीएम बताता है; उसे यह मानने की ज़रूरत नहीं कि उस दिन किसी को दूसरी सेवा नहीं चाहिए।",
          "ਬੈਂਕ ਸਿਰਫ਼ ਨਕਦੀ ਲਈ ਏਟੀਐਮ ਦੱਸਦਾ ਹੈ; ਉਸ ਨੂੰ ਇਹ ਮੰਨਣ ਦੀ ਲੋੜ ਨਹੀਂ ਕਿ ਉਸ ਦਿਨ ਕਿਸੇ ਨੂੰ ਹੋਰ ਸੇਵਾ ਨਹੀਂ ਚਾਹੀਦੀ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL003-BUS-COUNTER-CHANGE",
    ql: "STA-QL-003",
    difficulty: "MEDIUM",
    statement: t(
      "Announcement at the Ludhiana bus stand: 'From today, buses to Chandigarh will leave from counter number 8. Passengers are requested not to wait at counter number 3.'",
      "लुधियाना बस अड्डे पर घोषणा: 'आज से चंडीगढ़ जाने वाली बसें काउंटर नंबर 8 से चलेंगी। यात्रियों से अनुरोध है कि वे काउंटर नंबर 3 पर प्रतीक्षा न करें।'",
      "ਲੁਧਿਆਣਾ ਬੱਸ ਅੱਡੇ ਤੇ ਐਲਾਨ: 'ਅੱਜ ਤੋਂ ਚੰਡੀਗੜ੍ਹ ਜਾਣ ਵਾਲੀਆਂ ਬੱਸਾਂ ਕਾਊਂਟਰ ਨੰਬਰ 8 ਤੋਂ ਚੱਲਣਗੀਆਂ। ਯਾਤਰੀਆਂ ਨੂੰ ਬੇਨਤੀ ਹੈ ਕਿ ਉਹ ਕਾਊਂਟਰ ਨੰਬਰ 3 ਤੇ ਉਡੀਕ ਨਾ ਕਰਨ।'",
    ),
    assumptions: [
      {
        text: t(
          "Passengers going to Chandigarh will act on the announcement.",
          "चंडीगढ़ जाने वाले यात्री घोषणा के अनुसार चलेंगे।",
          "ਚੰਡੀਗੜ੍ਹ ਜਾਣ ਵਾਲੇ ਯਾਤਰੀ ਐਲਾਨ ਮੁਤਾਬਕ ਚੱਲਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "The bus stand makes the announcement expecting passengers to follow it; otherwise it would be useless.",
          "बस अड्डा यह घोषणा इस उम्मीद से करता है कि यात्री उसे मानेंगे; वरना यह बेकार होगी।",
          "ਬੱਸ ਅੱਡਾ ਇਹ ਐਲਾਨ ਇਸ ਉਮੀਦ ਨਾਲ ਕਰਦਾ ਹੈ ਕਿ ਯਾਤਰੀ ਉਸ ਨੂੰ ਮੰਨਣਗੇ; ਨਹੀਂ ਤਾਂ ਇਹ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Some passengers might otherwise go to counter number 3 for Chandigarh buses.",
          "ऐसा न बताया जाए, तो कुछ यात्री चंडीगढ़ की बस के लिए काउंटर नंबर 3 पर जा सकते हैं।",
          "ਜੇ ਇਹ ਨਾ ਦੱਸਿਆ ਜਾਵੇ, ਤਾਂ ਕੁਝ ਯਾਤਰੀ ਚੰਡੀਗੜ੍ਹ ਦੀ ਬੱਸ ਲਈ ਕਾਊਂਟਰ ਨੰਬਰ 3 ਤੇ ਜਾ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "Passengers are told 'not to wait at counter number 3'; if nobody would ever go there, this request would be pointless.",
          "यात्रियों से 'काउंटर नंबर 3 पर प्रतीक्षा न करने' को कहा गया है; अगर वहाँ कोई जाता ही नहीं, तो यह अनुरोध बेमतलब होता।",
          "ਯਾਤਰੀਆਂ ਨੂੰ 'ਕਾਊਂਟਰ ਨੰਬਰ 3 ਤੇ ਉਡੀਕ ਨਾ ਕਰਨ' ਲਈ ਕਿਹਾ ਗਿਆ ਹੈ; ਜੇ ਉੱਥੇ ਕੋਈ ਜਾਂਦਾ ਹੀ ਨਾ, ਤਾਂ ਇਹ ਬੇਨਤੀ ਬੇਮਤਲਬ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Counter number 8 has more seats and fans than counter number 3.",
          "काउंटर नंबर 8 पर काउंटर नंबर 3 की तुलना में अधिक सीटें और पंखे हैं।",
          "ਕਾਊਂਟਰ ਨੰਬਰ 8 ਤੇ ਕਾਊਂਟਰ ਨੰਬਰ 3 ਨਾਲੋਂ ਵੱਧ ਸੀਟਾਂ ਅਤੇ ਪੱਖੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The announcement only tells passengers where to go; it does not compare the comfort of the two counters.",
          "घोषणा केवल यह बताती है कि यात्री कहाँ जाएँ; वह दोनों काउंटरों की सुविधाओं की तुलना नहीं करती।",
          "ਐਲਾਨ ਸਿਰਫ਼ ਇਹ ਦੱਸਦਾ ਹੈ ਕਿ ਯਾਤਰੀ ਕਿੱਥੇ ਜਾਣ; ਉਹ ਦੋਵਾਂ ਕਾਊਂਟਰਾਂ ਦੀਆਂ ਸਹੂਲਤਾਂ ਦੀ ਤੁਲਨਾ ਨਹੀਂ ਕਰਦਾ।",
        ),
      },
      {
        text: t(
          "The number of buses to Chandigarh has been increased from today.",
          "आज से चंडीगढ़ जाने वाली बसों की संख्या बढ़ा दी गई है।",
          "ਅੱਜ ਤੋਂ ਚੰਡੀਗੜ੍ਹ ਜਾਣ ਵਾਲੀਆਂ ਬੱਸਾਂ ਦੀ ਗਿਣਤੀ ਵਧਾ ਦਿੱਤੀ ਗਈ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Only the counter has changed; the announcement says nothing about how many buses will run.",
          "केवल काउंटर बदला है; घोषणा यह नहीं बताती कि कितनी बसें चलेंगी।",
          "ਸਿਰਫ਼ ਕਾਊਂਟਰ ਬਦਲਿਆ ਹੈ; ਐਲਾਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਕਿੰਨੀਆਂ ਬੱਸਾਂ ਚੱਲਣਗੀਆਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL003-SUTLEJ-WARNING-BOARD",
    ql: "STA-QL-003",
    difficulty: "MEDIUM",
    statement: t(
      "Warning board put up by the irrigation department on the bank of the Sutlej near Ropar: 'Danger! The water level may rise suddenly when water is released from the dam upstream. Do not go into the river.'",
      "रोपड़ के पास सतलुज के किनारे सिंचाई विभाग का चेतावनी बोर्ड: 'खतरा! ऊपर बाँध से पानी छोड़े जाने पर जल-स्तर अचानक बढ़ सकता है। नदी में न उतरें।'",
      "ਰੋਪੜ ਨੇੜੇ ਸਤਲੁਜ ਦੇ ਕੰਢੇ ਸਿੰਜਾਈ ਵਿਭਾਗ ਦਾ ਚੇਤਾਵਨੀ ਬੋਰਡ: 'ਖ਼ਤਰਾ! ਉੱਪਰ ਡੈਮ ਤੋਂ ਪਾਣੀ ਛੱਡੇ ਜਾਣ ਤੇ ਪਾਣੀ ਦਾ ਪੱਧਰ ਅਚਾਨਕ ਵਧ ਸਕਦਾ ਹੈ। ਦਰਿਆ ਵਿੱਚ ਨਾ ਉਤਰੋ।'",
    ),
    assumptions: [
      {
        text: t(
          "People who come to the river bank will read the board and stay out of the water.",
          "नदी के किनारे आने वाले लोग बोर्ड पढ़ेंगे और पानी में नहीं उतरेंगे।",
          "ਦਰਿਆ ਦੇ ਕੰਢੇ ਆਉਣ ਵਾਲੇ ਲੋਕ ਬੋਰਡ ਪੜ੍ਹਨਗੇ ਅਤੇ ਪਾਣੀ ਵਿੱਚ ਨਹੀਂ ਉਤਰਨਗੇ।",
        ),
        implicit: true,
        why: t(
          "A warning board is put up so that people read it and obey; if nobody read or heeded it, the board would be useless.",
          "चेतावनी बोर्ड इसलिए लगाया जाता है कि लोग उसे पढ़कर मानें; अगर कोई न पढ़े या न माने, तो बोर्ड बेकार होगा।",
          "ਚੇਤਾਵਨੀ ਬੋਰਡ ਇਸ ਲਈ ਲਾਇਆ ਜਾਂਦਾ ਹੈ ਕਿ ਲੋਕ ਉਸ ਨੂੰ ਪੜ੍ਹ ਕੇ ਮੰਨਣ; ਜੇ ਕੋਈ ਨਾ ਪੜ੍ਹੇ ਜਾਂ ਨਾ ਮੰਨੇ, ਤਾਂ ਬੋਰਡ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "A sudden rise in the water level can be dangerous for people in the river.",
          "जल-स्तर का अचानक बढ़ना नदी में मौजूद लोगों के लिए खतरनाक हो सकता है।",
          "ਪਾਣੀ ਦੇ ਪੱਧਰ ਦਾ ਅਚਾਨਕ ਵਧਣਾ ਦਰਿਆ ਵਿੱਚ ਮੌਜੂਦ ਲੋਕਾਂ ਲਈ ਖ਼ਤਰਨਾਕ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The board calls the rising water a 'danger'; if a sudden rise could not harm anyone, there would be no reason to keep people out.",
          "बोर्ड बढ़ते पानी को 'खतरा' बताता है; अगर अचानक बढ़ा पानी किसी को नुकसान न पहुँचा सके, तो लोगों को रोकने का कोई कारण नहीं होगा।",
          "ਬੋਰਡ ਵਧਦੇ ਪਾਣੀ ਨੂੰ 'ਖ਼ਤਰਾ' ਦੱਸਦਾ ਹੈ; ਜੇ ਅਚਾਨਕ ਵਧਿਆ ਪਾਣੀ ਕਿਸੇ ਦਾ ਨੁਕਸਾਨ ਨਾ ਕਰ ਸਕੇ, ਤਾਂ ਲੋਕਾਂ ਨੂੰ ਰੋਕਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Water is released from the dam every single day.",
          "बाँध से हर दिन पानी छोड़ा जाता है।",
          "ਡੈਮ ਤੋਂ ਹਰ ਰੋਜ਼ ਪਾਣੀ ਛੱਡਿਆ ਜਾਂਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The board says the level 'may' rise 'when' water is released; it does not need water to be released every day.",
          "बोर्ड कहता है कि पानी छोड़े जाने 'पर' स्तर बढ़ 'सकता' है; इसके लिए रोज़ पानी छोड़ा जाना ज़रूरी नहीं।",
          "ਬੋਰਡ ਕਹਿੰਦਾ ਹੈ ਕਿ ਪਾਣੀ ਛੱਡੇ ਜਾਣ 'ਤੇ' ਪੱਧਰ ਵਧ 'ਸਕਦਾ' ਹੈ; ਇਸ ਲਈ ਹਰ ਰੋਜ਼ ਪਾਣੀ ਛੱਡਿਆ ਜਾਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Many people have drowned at this spot in the past.",
          "पहले इस जगह पर कई लोग डूब चुके हैं।",
          "ਪਹਿਲਾਂ ਇਸ ਥਾਂ ਤੇ ਕਈ ਲੋਕ ਡੁੱਬ ਚੁੱਕੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "A warning can be put up before any accident happens; past drownings are history that the board does not need.",
          "चेतावनी किसी दुर्घटना से पहले भी लगाई जा सकती है; पहले हुई मौतें पुरानी बात है, जिसकी बोर्ड को ज़रूरत नहीं।",
          "ਚੇਤਾਵਨੀ ਕਿਸੇ ਹਾਦਸੇ ਤੋਂ ਪਹਿਲਾਂ ਵੀ ਲਾਈ ਜਾ ਸਕਦੀ ਹੈ; ਪਹਿਲਾਂ ਹੋਈਆਂ ਮੌਤਾਂ ਪੁਰਾਣੀ ਗੱਲ ਹੈ, ਜਿਸ ਦੀ ਬੋਰਡ ਨੂੰ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL003-PROPERTY-TAX-REBATE",
    ql: "STA-QL-003",
    difficulty: "MEDIUM",
    statement: t(
      "Notice by the Bathinda Municipal Corporation: Property owners who pay this year's property tax by 31 March will get a rebate of 10 per cent on the tax amount.",
      "बठिंडा नगर निगम की सूचना: जो संपत्ति मालिक इस वर्ष का संपत्ति कर 31 मार्च तक जमा करेंगे, उन्हें कर की राशि पर 10 प्रतिशत की छूट मिलेगी।",
      "ਬਠਿੰਡਾ ਨਗਰ ਨਿਗਮ ਦੀ ਸੂਚਨਾ: ਜਿਹੜੇ ਜਾਇਦਾਦ ਮਾਲਕ ਇਸ ਸਾਲ ਦਾ ਜਾਇਦਾਦ ਟੈਕਸ 31 ਮਾਰਚ ਤੱਕ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣਗੇ, ਉਨ੍ਹਾਂ ਨੂੰ ਟੈਕਸ ਦੀ ਰਕਮ ਤੇ 10 ਪ੍ਰਤੀਸ਼ਤ ਛੋਟ ਮਿਲੇਗੀ।",
    ),
    assumptions: [
      {
        text: t(
          "The rebate will encourage some property owners to pay their tax by 31 March.",
          "छूट के कारण कुछ संपत्ति मालिक 31 मार्च तक कर जमा करने के लिए प्रेरित होंगे।",
          "ਛੋਟ ਕਾਰਨ ਕੁਝ ਜਾਇਦਾਦ ਮਾਲਕ 31 ਮਾਰਚ ਤੱਕ ਟੈਕਸ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਲਈ ਪ੍ਰੇਰਿਤ ਹੋਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "A rebate is offered to get people to pay on time; if it moved nobody to pay early, offering it would be pointless.",
          "छूट इसलिए दी जाती है कि लोग समय पर कर भरें; अगर इससे कोई भी जल्दी न भरे, तो छूट देना बेकार होगा।",
          "ਛੋਟ ਇਸ ਲਈ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ ਕਿ ਲੋਕ ਸਮੇਂ ਸਿਰ ਟੈਕਸ ਭਰਨ; ਜੇ ਇਸ ਨਾਲ ਕੋਈ ਵੀ ਜਲਦੀ ਨਾ ਭਰੇ, ਤਾਂ ਛੋਟ ਦੇਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Property owners will come to know about the rebate through this notice.",
          "संपत्ति मालिकों को इस सूचना से छूट के बारे में पता चल जाएगा।",
          "ਜਾਇਦਾਦ ਮਾਲਕਾਂ ਨੂੰ ਇਸ ਸੂਚਨਾ ਰਾਹੀਂ ਛੋਟ ਬਾਰੇ ਪਤਾ ਲੱਗ ਜਾਵੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "The corporation puts out the notice so that owners learn of the offer; if it reached nobody, it would be useless.",
          "नगर निगम सूचना इसलिए देता है कि मालिकों को छूट का पता चले; अगर यह किसी तक न पहुँचे, तो बेकार होगी।",
          "ਨਗਰ ਨਿਗਮ ਸੂਚਨਾ ਇਸ ਲਈ ਦਿੰਦਾ ਹੈ ਕਿ ਮਾਲਕਾਂ ਨੂੰ ਛੋਟ ਦਾ ਪਤਾ ਲੱਗੇ; ਜੇ ਇਹ ਕਿਸੇ ਤੱਕ ਨਾ ਪਹੁੰਚੇ, ਤਾਂ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Owners who pay after 31 March will have to pay a penalty.",
          "31 मार्च के बाद कर भरने वाले मालिकों को जुर्माना देना होगा।",
          "31 ਮਾਰਚ ਤੋਂ ਬਾਅਦ ਟੈਕਸ ਭਰਨ ਵਾਲੇ ਮਾਲਕਾਂ ਨੂੰ ਜੁਰਮਾਨਾ ਦੇਣਾ ਪਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The notice speaks only of a rebate for early payment; it gives no detail of any penalty for late payment.",
          "सूचना केवल जल्दी भरने पर छूट की बात करती है; देर से भरने पर किसी जुर्माने का कोई ब्योरा नहीं देती।",
          "ਸੂਚਨਾ ਸਿਰਫ਼ ਜਲਦੀ ਭਰਨ ਤੇ ਛੋਟ ਦੀ ਗੱਲ ਕਰਦੀ ਹੈ; ਦੇਰ ਨਾਲ ਭਰਨ ਤੇ ਕਿਸੇ ਜੁਰਮਾਨੇ ਦਾ ਕੋਈ ਵੇਰਵਾ ਨਹੀਂ ਦਿੰਦੀ।",
        ),
      },
      {
        text: t(
          "Most property owners of Bathinda did not pay their tax last year.",
          "पिछले वर्ष बठिंडा के ज़्यादातर संपत्ति मालिकों ने कर नहीं भरा था।",
          "ਪਿਛਲੇ ਸਾਲ ਬਠਿੰਡਾ ਦੇ ਬਹੁਤੇ ਜਾਇਦਾਦ ਮਾਲਕਾਂ ਨੇ ਟੈਕਸ ਨਹੀਂ ਭਰਿਆ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "An early-payment rebate makes sense even if most owners paid last year; past figures are not needed.",
          "पिछले वर्ष ज़्यादातर मालिकों ने कर भरा हो, तब भी जल्दी भरने पर छूट का अर्थ बना रहता है; पुराने आँकड़ों की ज़रूरत नहीं।",
          "ਪਿਛਲੇ ਸਾਲ ਬਹੁਤੇ ਮਾਲਕਾਂ ਨੇ ਟੈਕਸ ਭਰਿਆ ਹੋਵੇ, ਤਾਂ ਵੀ ਜਲਦੀ ਭਰਨ ਤੇ ਛੋਟ ਦਾ ਅਰਥ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ; ਪੁਰਾਣੇ ਅੰਕੜਿਆਂ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL003-OPD-NEW-TIMINGS",
    ql: "STA-QL-003",
    difficulty: "MEDIUM",
    statement: t(
      "Notice at the Civil Hospital, Moga: From 1 January, registration for the OPD will be done only between 8 a.m. and 12 noon. Patients who come after 12 noon will be seen only in the emergency ward.",
      "सिविल अस्पताल, मोगा में सूचना: 1 जनवरी से ओपीडी के लिए पंजीकरण केवल सुबह 8 बजे से दोपहर 12 बजे के बीच होगा। दोपहर 12 बजे के बाद आने वाले मरीज़ों को केवल आपातकालीन वार्ड में देखा जाएगा।",
      "ਸਿਵਲ ਹਸਪਤਾਲ, ਮੋਗਾ ਵਿੱਚ ਸੂਚਨਾ: 1 ਜਨਵਰੀ ਤੋਂ ਓਪੀਡੀ ਲਈ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਸਿਰਫ਼ ਸਵੇਰੇ 8 ਵਜੇ ਤੋਂ ਦੁਪਹਿਰ 12 ਵਜੇ ਤੱਕ ਹੋਵੇਗੀ। ਦੁਪਹਿਰ 12 ਵਜੇ ਤੋਂ ਬਾਅਦ ਆਉਣ ਵਾਲੇ ਮਰੀਜ਼ਾਂ ਨੂੰ ਸਿਰਫ਼ ਐਮਰਜੈਂਸੀ ਵਾਰਡ ਵਿੱਚ ਵੇਖਿਆ ਜਾਵੇਗਾ।",
    ),
    assumptions: [
      {
        text: t(
          "Patients needing the OPD are able to come to the hospital between 8 a.m. and 12 noon.",
          "ओपीडी में दिखाने वाले मरीज़ सुबह 8 बजे से दोपहर 12 बजे के बीच अस्पताल आ सकते हैं।",
          "ਓਪੀਡੀ ਵਿੱਚ ਵਿਖਾਉਣ ਵਾਲੇ ਮਰੀਜ਼ ਸਵੇਰੇ 8 ਵਜੇ ਤੋਂ ਦੁਪਹਿਰ 12 ਵਜੇ ਤੱਕ ਹਸਪਤਾਲ ਆ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The hospital limits registration to these hours; if patients could not come then, the new timing would not work.",
          "अस्पताल पंजीकरण को इन्हीं घंटों तक सीमित करता है; अगर मरीज़ तब आ ही न सकें, तो नया समय चल नहीं पाएगा।",
          "ਹਸਪਤਾਲ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੂੰ ਇਨ੍ਹਾਂ ਘੰਟਿਆਂ ਤੱਕ ਸੀਮਤ ਕਰਦਾ ਹੈ; ਜੇ ਮਰੀਜ਼ ਉਦੋਂ ਆ ਹੀ ਨਾ ਸਕਣ, ਤਾਂ ਨਵਾਂ ਸਮਾਂ ਚੱਲ ਨਹੀਂ ਸਕੇਗਾ।",
        ),
      },
      {
        text: t(
          "Patients will come to know of the new registration hours before 1 January.",
          "मरीज़ों को 1 जनवरी से पहले पंजीकरण के नए समय का पता चल जाएगा।",
          "ਮਰੀਜ਼ਾਂ ਨੂੰ 1 ਜਨਵਰੀ ਤੋਂ ਪਹਿਲਾਂ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਦੇ ਨਵੇਂ ਸਮੇਂ ਦਾ ਪਤਾ ਲੱਗ ਜਾਵੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "The notice is put up before the change so that patients can plan; if nobody learnt of it, many would be turned away.",
          "सूचना बदलाव से पहले इसलिए लगाई गई है कि मरीज़ योजना बना सकें; अगर किसी को पता न चले, तो कई लोग लौटा दिए जाएँगे।",
          "ਸੂਚਨਾ ਬਦਲਾਅ ਤੋਂ ਪਹਿਲਾਂ ਇਸ ਲਈ ਲਾਈ ਗਈ ਹੈ ਕਿ ਮਰੀਜ਼ ਯੋਜਨਾ ਬਣਾ ਸਕਣ; ਜੇ ਕਿਸੇ ਨੂੰ ਪਤਾ ਨਾ ਲੱਗੇ, ਤਾਂ ਕਈ ਲੋਕ ਮੋੜ ਦਿੱਤੇ ਜਾਣਗੇ।",
        ),
      },
      {
        text: t(
          "Doctors in the OPD were not available in the afternoons.",
          "ओपीडी में डॉक्टर दोपहर बाद उपलब्ध नहीं रहते थे।",
          "ਓਪੀਡੀ ਵਿੱਚ ਡਾਕਟਰ ਦੁਪਹਿਰ ਤੋਂ ਬਾਅਦ ਮਿਲਦੇ ਨਹੀਂ ਸਨ।",
        ),
        implicit: false,
        why: t(
          "The notice gives no reason for the new timings; a complaint about absent doctors is a past story it does not need.",
          "सूचना नए समय का कोई कारण नहीं बताती; डॉक्टरों के न मिलने की शिकायत पुरानी बात है, जिसकी इसे ज़रूरत नहीं।",
          "ਸੂਚਨਾ ਨਵੇਂ ਸਮੇਂ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਦੀ; ਡਾਕਟਰਾਂ ਦੇ ਨਾ ਮਿਲਣ ਦੀ ਸ਼ਿਕਾਇਤ ਪੁਰਾਣੀ ਗੱਲ ਹੈ, ਜਿਸ ਦੀ ਇਸ ਨੂੰ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Every patient who comes after 12 noon is seriously ill.",
          "दोपहर 12 बजे के बाद आने वाला हर मरीज़ गंभीर रूप से बीमार होता है।",
          "ਦੁਪਹਿਰ 12 ਵਜੇ ਤੋਂ ਬਾਅਦ ਆਉਣ ਵਾਲਾ ਹਰ ਮਰੀਜ਼ ਗੰਭੀਰ ਬਿਮਾਰ ਹੁੰਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Late patients are sent to the emergency ward because the OPD is closed, not because all of them are seriously ill.",
          "देर से आने वाले मरीज़ों को आपातकालीन वार्ड इसलिए भेजा जाता है कि ओपीडी बंद है, इसलिए नहीं कि सभी गंभीर रूप से बीमार हैं।",
          "ਦੇਰ ਨਾਲ ਆਉਣ ਵਾਲੇ ਮਰੀਜ਼ਾਂ ਨੂੰ ਐਮਰਜੈਂਸੀ ਵਾਰਡ ਇਸ ਲਈ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ ਕਿ ਓਪੀਡੀ ਬੰਦ ਹੈ, ਇਸ ਲਈ ਨਹੀਂ ਕਿ ਸਾਰੇ ਗੰਭੀਰ ਬਿਮਾਰ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL003-WATER-BILL-DISCONNECTION",
    ql: "STA-QL-003",
    difficulty: "HARD",
    statement: t(
      "Public notice by the Municipal Council, Phagwara: Consumers whose water bills have been unpaid for more than three months will have their connections cut after 15 days. Those who clear their dues within this period will face no action.",
      "नगर परिषद, फगवाड़ा की सार्वजनिक सूचना: जिन उपभोक्ताओं के पानी के बिल तीन महीने से अधिक समय से नहीं भरे गए हैं, उनके कनेक्शन 15 दिन बाद काट दिए जाएँगे। जो इस अवधि में अपना बकाया चुका देंगे, उन पर कोई कार्रवाई नहीं होगी।",
      "ਨਗਰ ਕੌਂਸਲ, ਫਗਵਾੜਾ ਦੀ ਜਨਤਕ ਸੂਚਨਾ: ਜਿਨ੍ਹਾਂ ਖਪਤਕਾਰਾਂ ਦੇ ਪਾਣੀ ਦੇ ਬਿੱਲ ਤਿੰਨ ਮਹੀਨਿਆਂ ਤੋਂ ਵੱਧ ਸਮੇਂ ਤੋਂ ਨਹੀਂ ਭਰੇ ਗਏ, ਉਨ੍ਹਾਂ ਦੇ ਕੁਨੈਕਸ਼ਨ 15 ਦਿਨਾਂ ਬਾਅਦ ਕੱਟ ਦਿੱਤੇ ਜਾਣਗੇ। ਜਿਹੜੇ ਇਸ ਸਮੇਂ ਵਿੱਚ ਆਪਣਾ ਬਕਾਇਆ ਚੁਕਾ ਦੇਣਗੇ, ਉਨ੍ਹਾਂ ਤੇ ਕੋਈ ਕਾਰਵਾਈ ਨਹੀਂ ਹੋਵੇਗੀ।",
    ),
    assumptions: [
      {
        text: t(
          "Consumers with unpaid bills will come to know of the notice within the 15 days.",
          "जिन उपभोक्ताओं के बिल बकाया हैं, उन्हें 15 दिनों के भीतर इस सूचना का पता चल जाएगा।",
          "ਜਿਨ੍ਹਾਂ ਖਪਤਕਾਰਾਂ ਦੇ ਬਿੱਲ ਬਕਾਇਆ ਹਨ, ਉਨ੍ਹਾਂ ਨੂੰ 15 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਇਸ ਸੂਚਨਾ ਦਾ ਪਤਾ ਲੱਗ ਜਾਵੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "The notice gives defaulters 15 days to pay; if they did not learn of it in time, that chance would mean nothing.",
          "सूचना बकायेदारों को भरने के लिए 15 दिन देती है; अगर उन्हें समय पर पता ही न चले, तो इस मौके का कोई अर्थ नहीं।",
          "ਸੂਚਨਾ ਬਕਾਇਆਦਾਰਾਂ ਨੂੰ ਭਰਨ ਲਈ 15 ਦਿਨ ਦਿੰਦੀ ਹੈ; ਜੇ ਉਨ੍ਹਾਂ ਨੂੰ ਸਮੇਂ ਸਿਰ ਪਤਾ ਹੀ ਨਾ ਲੱਗੇ, ਤਾਂ ਇਸ ਮੌਕੇ ਦਾ ਕੋਈ ਅਰਥ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The warning of disconnection will lead some consumers to clear their dues.",
          "कनेक्शन कटने की चेतावनी से कुछ उपभोक्ता अपना बकाया चुका देंगे।",
          "ਕੁਨੈਕਸ਼ਨ ਕੱਟਣ ਦੀ ਚੇਤਾਵਨੀ ਨਾਲ ਕੁਝ ਖਪਤਕਾਰ ਆਪਣਾ ਬਕਾਇਆ ਚੁਕਾ ਦੇਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "The council offers 'no action' to those who pay in time; this offer makes sense only if it expects some to pay.",
          "परिषद समय पर भरने वालों पर 'कोई कार्रवाई नहीं' की बात करती है; यह तभी सार्थक है जब उसे उम्मीद हो कि कुछ लोग भरेंगे।",
          "ਕੌਂਸਲ ਸਮੇਂ ਸਿਰ ਭਰਨ ਵਾਲਿਆਂ ਤੇ 'ਕੋਈ ਕਾਰਵਾਈ ਨਹੀਂ' ਦੀ ਗੱਲ ਕਰਦੀ ਹੈ; ਇਹ ਤਾਂ ਹੀ ਸਾਰਥਕ ਹੈ ਜੇ ਉਸ ਨੂੰ ਉਮੀਦ ਹੋਵੇ ਕਿ ਕੁਝ ਲੋਕ ਭਰਨਗੇ।",
        ),
      },
      {
        text: t(
          "Consumers whose connections are cut will also have to pay a heavy fine.",
          "जिनके कनेक्शन कटेंगे, उन्हें भारी जुर्माना भी देना होगा।",
          "ਜਿਨ੍ਹਾਂ ਦੇ ਕੁਨੈਕਸ਼ਨ ਕੱਟੇ ਜਾਣਗੇ, ਉਨ੍ਹਾਂ ਨੂੰ ਭਾਰੀ ਜੁਰਮਾਨਾ ਵੀ ਦੇਣਾ ਪਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The only action named is cutting the connection; a fine is a punishment the notice does not mention or need.",
          "सूचना में केवल कनेक्शन काटने की कार्रवाई बताई गई है; जुर्माना ऐसी सज़ा है जिसका इसमें न ज़िक्र है, न ज़रूरत।",
          "ਸੂਚਨਾ ਵਿੱਚ ਸਿਰਫ਼ ਕੁਨੈਕਸ਼ਨ ਕੱਟਣ ਦੀ ਕਾਰਵਾਈ ਦੱਸੀ ਗਈ ਹੈ; ਜੁਰਮਾਨਾ ਅਜਿਹੀ ਸਜ਼ਾ ਹੈ ਜਿਸ ਦਾ ਇਸ ਵਿੱਚ ਨਾ ਜ਼ਿਕਰ ਹੈ, ਨਾ ਲੋੜ।",
        ),
      },
      {
        text: t(
          "Consumers whose bills are unpaid for two months will also lose their connections.",
          "जिन उपभोक्ताओं के बिल दो महीने से नहीं भरे गए, उनके कनेक्शन भी काटे जाएँगे।",
          "ਜਿਨ੍ਹਾਂ ਖਪਤਕਾਰਾਂ ਦੇ ਬਿੱਲ ਦੋ ਮਹੀਨਿਆਂ ਤੋਂ ਨਹੀਂ ਭਰੇ ਗਏ, ਉਨ੍ਹਾਂ ਦੇ ਕੁਨੈਕਸ਼ਨ ਵੀ ਕੱਟੇ ਜਾਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "The notice is only for bills unpaid for 'more than three months'; it takes nothing for granted about two-month defaulters.",
          "सूचना केवल 'तीन महीने से अधिक' के बकाया बिलों के लिए है; दो महीने वालों के बारे में वह कुछ भी मानकर नहीं चलती।",
          "ਸੂਚਨਾ ਸਿਰਫ਼ 'ਤਿੰਨ ਮਹੀਨਿਆਂ ਤੋਂ ਵੱਧ' ਦੇ ਬਕਾਇਆ ਬਿੱਲਾਂ ਲਈ ਹੈ; ਦੋ ਮਹੀਨਿਆਂ ਵਾਲਿਆਂ ਬਾਰੇ ਉਹ ਕੁਝ ਵੀ ਮੰਨ ਕੇ ਨਹੀਂ ਚੱਲਦੀ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL003-EXAM-PHOTO-ID",
    ql: "STA-QL-003",
    difficulty: "HARD",
    statement: t(
      "Notice from the regional office of the Staff Selection Commission, Chandigarh: Candidates must bring an original photo identity card to the examination hall. A candidate whose photograph on the card does not match the face will not be allowed to take the exam.",
      "कर्मचारी चयन आयोग के क्षेत्रीय कार्यालय, चंडीगढ़ की सूचना: उम्मीदवारों को परीक्षा भवन में मूल फ़ोटो पहचान पत्र लाना होगा। जिस उम्मीदवार के पहचान पत्र की फ़ोटो उसके चेहरे से नहीं मिलेगी, उसे परीक्षा नहीं देने दी जाएगी।",
      "ਕਰਮਚਾਰੀ ਚੋਣ ਕਮਿਸ਼ਨ ਦੇ ਖੇਤਰੀ ਦਫ਼ਤਰ, ਚੰਡੀਗੜ੍ਹ ਦੀ ਸੂਚਨਾ: ਉਮੀਦਵਾਰਾਂ ਨੂੰ ਪ੍ਰੀਖਿਆ ਹਾਲ ਵਿੱਚ ਅਸਲ ਫ਼ੋਟੋ ਪਛਾਣ ਪੱਤਰ ਲਿਆਉਣਾ ਪਵੇਗਾ। ਜਿਸ ਉਮੀਦਵਾਰ ਦੇ ਪਛਾਣ ਪੱਤਰ ਦੀ ਫ਼ੋਟੋ ਉਸ ਦੇ ਚਿਹਰੇ ਨਾਲ ਨਹੀਂ ਮਿਲੇਗੀ, ਉਸ ਨੂੰ ਪ੍ਰੀਖਿਆ ਨਹੀਂ ਦੇਣ ਦਿੱਤੀ ਜਾਵੇਗੀ।",
    ),
    assumptions: [
      {
        text: t(
          "Staff at the examination hall will check each candidate's identity card.",
          "परीक्षा भवन में कर्मचारी हर उम्मीदवार का पहचान पत्र जाँचेंगे।",
          "ਪ੍ਰੀਖਿਆ ਹਾਲ ਵਿੱਚ ਅਮਲਾ ਹਰ ਉਮੀਦਵਾਰ ਦਾ ਪਛਾਣ ਪੱਤਰ ਜਾਂਚੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "A mismatch can be found only if someone looks at the card; if nobody checked, the rule would be pointless.",
          "फ़ोटो न मिलने का पता तभी चलेगा जब कोई पहचान पत्र देखे; अगर कोई जाँच ही न करे, तो नियम बेकार होगा।",
          "ਫ਼ੋਟੋ ਨਾ ਮਿਲਣ ਦਾ ਪਤਾ ਤਾਂ ਹੀ ਲੱਗੇਗਾ ਜੇ ਕੋਈ ਪਛਾਣ ਪੱਤਰ ਵੇਖੇ; ਜੇ ਕੋਈ ਜਾਂਚ ਹੀ ਨਾ ਕਰੇ, ਤਾਂ ਨਿਯਮ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Candidates are able to get an original photo identity card.",
          "उम्मीदवार मूल फ़ोटो पहचान पत्र प्राप्त कर सकते हैं।",
          "ਉਮੀਦਵਾਰ ਅਸਲ ਫ਼ੋਟੋ ਪਛਾਣ ਪੱਤਰ ਹਾਸਲ ਕਰ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The Commission asks candidates to bring such a card; if they could not get one, nobody could take the exam.",
          "आयोग उम्मीदवारों से ऐसा पहचान पत्र लाने को कहता है; अगर वे इसे पा ही न सकें, तो कोई परीक्षा नहीं दे पाएगा।",
          "ਕਮਿਸ਼ਨ ਉਮੀਦਵਾਰਾਂ ਨੂੰ ਅਜਿਹਾ ਪਛਾਣ ਪੱਤਰ ਲਿਆਉਣ ਲਈ ਕਹਿੰਦਾ ਹੈ; ਜੇ ਉਹ ਇਸ ਨੂੰ ਹਾਸਲ ਹੀ ਨਾ ਕਰ ਸਕਣ, ਤਾਂ ਕੋਈ ਪ੍ਰੀਖਿਆ ਨਹੀਂ ਦੇ ਸਕੇਗਾ।",
        ),
      },
      {
        text: t(
          "In earlier exams, some people wrote the paper in place of the real candidates.",
          "पिछली परीक्षाओं में कुछ लोगों ने असली उम्मीदवारों की जगह पेपर दिया था।",
          "ਪਿਛਲੀਆਂ ਪ੍ਰੀਖਿਆਵਾਂ ਵਿੱਚ ਕੁਝ ਲੋਕਾਂ ਨੇ ਅਸਲ ਉਮੀਦਵਾਰਾਂ ਦੀ ਥਾਂ ਪੇਪਰ ਦਿੱਤਾ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "An identity check can be a normal safety step even if no cheating has ever happened; past cases are not needed.",
          "पहचान की जाँच एक सामान्य सावधानी हो सकती है, चाहे पहले कभी ऐसी धोखाधड़ी न हुई हो; पुराने मामलों की ज़रूरत नहीं।",
          "ਪਛਾਣ ਦੀ ਜਾਂਚ ਇੱਕ ਆਮ ਸਾਵਧਾਨੀ ਹੋ ਸਕਦੀ ਹੈ, ਭਾਵੇਂ ਪਹਿਲਾਂ ਕਦੇ ਅਜਿਹੀ ਧੋਖਾਧੜੀ ਨਾ ਹੋਈ ਹੋਵੇ; ਪੁਰਾਣੇ ਮਾਮਲਿਆਂ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Every candidate will bring an original identity card on the day of the exam.",
          "परीक्षा के दिन हर उम्मीदवार मूल पहचान पत्र लेकर आएगा।",
          "ਪ੍ਰੀਖਿਆ ਵਾਲੇ ਦਿਨ ਹਰ ਉਮੀਦਵਾਰ ਅਸਲ ਪਛਾਣ ਪੱਤਰ ਲੈ ਕੇ ਆਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The notice warns of what happens to those who fail the check, so it does not assume that 'every' candidate will obey.",
          "सूचना बताती है कि जाँच में असफल रहने वालों का क्या होगा, इसलिए वह यह नहीं मानती कि 'हर' उम्मीदवार नियम मानेगा।",
          "ਸੂਚਨਾ ਦੱਸਦੀ ਹੈ ਕਿ ਜਾਂਚ ਵਿੱਚ ਨਾਕਾਮ ਰਹਿਣ ਵਾਲਿਆਂ ਨਾਲ ਕੀ ਹੋਵੇਗਾ, ਇਸ ਲਈ ਉਹ ਇਹ ਨਹੀਂ ਮੰਨਦੀ ਕਿ 'ਹਰ' ਉਮੀਦਵਾਰ ਨਿਯਮ ਮੰਨੇਗਾ।",
        ),
      },
    ],
  },
];
