/** Statement & Assumption exam-v2 bank C: STA-QL-007 (government and organisational decisions), STA-QL-008 (requests, letters and personal decisions), STA-QL-009 (banking passages). */
import type { StaV2Item, StaV2Passage } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const STA_V2_BANK_C: readonly StaV2Item[] = [
  /* ------------------------------------------------------------------ */
  /* STA-QL-007 government and organisational decisions                 */
  /* ------------------------------------------------------------------ */
  {
    id: "STA2-QL007-VET-HOSPITALS",
    ql: "STA-QL-007",
    difficulty: "EASY",
    statement: t(
      "The Punjab government has decided to open a veterinary hospital in every block of the state.",
      "पंजाब सरकार ने राज्य के हर ब्लॉक में एक पशु अस्पताल खोलने का निर्णय लिया है।",
      "ਪੰਜਾਬ ਸਰਕਾਰ ਨੇ ਸੂਬੇ ਦੇ ਹਰ ਬਲਾਕ ਵਿੱਚ ਇੱਕ ਪਸ਼ੂ ਹਸਪਤਾਲ ਖੋਲ੍ਹਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "Animal owners in the blocks need treatment for their animals.",
          "ब्लॉकों में पशुपालकों को अपने पशुओं के इलाज की ज़रूरत है।",
          "ਬਲਾਕਾਂ ਵਿੱਚ ਪਸ਼ੂ ਪਾਲਕਾਂ ਨੂੰ ਆਪਣੇ ਪਸ਼ੂਆਂ ਦੇ ਇਲਾਜ ਦੀ ਲੋੜ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If no one in the blocks needed treatment for animals, opening these hospitals would be pointless.",
          "यदि ब्लॉकों में किसी को पशुओं के इलाज की ज़रूरत न हो, तो ये अस्पताल खोलना बेकार होगा।",
          "ਜੇ ਬਲਾਕਾਂ ਵਿੱਚ ਕਿਸੇ ਨੂੰ ਪਸ਼ੂਆਂ ਦੇ ਇਲਾਜ ਦੀ ਲੋੜ ਨਾ ਹੋਵੇ, ਤਾਂ ਇਹ ਹਸਪਤਾਲ ਖੋਲ੍ਹਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The government will be able to find veterinary doctors to run these hospitals.",
          "सरकार इन अस्पतालों को चलाने के लिए पशु चिकित्सक जुटा सकेगी।",
          "ਸਰਕਾਰ ਇਨ੍ਹਾਂ ਹਸਪਤਾਲਾਂ ਨੂੰ ਚਲਾਉਣ ਲਈ ਪਸ਼ੂ ਡਾਕਟਰਾਂ ਦਾ ਪ੍ਰਬੰਧ ਕਰ ਸਕੇਗੀ।",
        ),
        implicit: true,
        why: t(
          "A hospital cannot run without doctors, so the government takes it for granted that it can get them.",
          "बिना डॉक्टर के अस्पताल नहीं चल सकता, इसलिए सरकार मानकर चल रही है कि उसे डॉक्टर मिल जाएँगे।",
          "ਡਾਕਟਰ ਤੋਂ ਬਿਨਾਂ ਹਸਪਤਾਲ ਨਹੀਂ ਚੱਲ ਸਕਦਾ, ਇਸ ਲਈ ਸਰਕਾਰ ਮੰਨ ਕੇ ਚੱਲ ਰਹੀ ਹੈ ਕਿ ਉਸ ਨੂੰ ਡਾਕਟਰ ਮਿਲ ਜਾਣਗੇ।",
        ),
      },
      {
        text: t(
          "Private animal clinics in the state have failed completely.",
          "राज्य में निजी पशु चिकित्सा केंद्र पूरी तरह विफल रहे हैं।",
          "ਸੂਬੇ ਵਿੱਚ ਨਿੱਜੀ ਪਸ਼ੂ ਇਲਾਜ ਕੇਂਦਰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਨਾਕਾਮ ਰਹੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The decision does not mention private clinics; the government need not believe they have failed in order to open its own hospitals.",
          "निर्णय में निजी केंद्रों का कोई ज़िक्र नहीं है; अपने अस्पताल खोलने के लिए सरकार को उनका विफल होना मानना ज़रूरी नहीं।",
          "ਫ਼ੈਸਲੇ ਵਿੱਚ ਨਿੱਜੀ ਕੇਂਦਰਾਂ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ; ਆਪਣੇ ਹਸਪਤਾਲ ਖੋਲ੍ਹਣ ਲਈ ਸਰਕਾਰ ਨੂੰ ਉਨ੍ਹਾਂ ਦਾ ਨਾਕਾਮ ਹੋਣਾ ਮੰਨਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Every farmer in Punjab supports this decision.",
          "पंजाब का हर किसान इस निर्णय का समर्थन करता है।",
          "ਪੰਜਾਬ ਦਾ ਹਰ ਕਿਸਾਨ ਇਸ ਫ਼ੈਸਲੇ ਦੀ ਹਮਾਇਤ ਕਰਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "A government can take a useful decision even if some people do not support it; 'every farmer' is an extreme claim.",
          "कुछ लोग समर्थन न भी करें, तब भी सरकार उपयोगी निर्णय ले सकती है; 'हर किसान' वाली बात बढ़ा-चढ़ाकर कही गई है।",
          "ਕੁਝ ਲੋਕ ਹਮਾਇਤ ਨਾ ਵੀ ਕਰਨ, ਤਾਂ ਵੀ ਸਰਕਾਰ ਲਾਹੇਵੰਦ ਫ਼ੈਸਲਾ ਲੈ ਸਕਦੀ ਹੈ; 'ਹਰ ਕਿਸਾਨ' ਵਾਲੀ ਗੱਲ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗਈ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL007-EXTRA-CASH-COUNTER",
    ql: "STA-QL-007",
    difficulty: "EASY",
    statement: t(
      "The Moga branch of a government bank has decided to open an extra cash counter during the first week of every month.",
      "एक सरकारी बैंक की मोगा शाखा ने हर महीने के पहले सप्ताह में एक अतिरिक्त नकद काउंटर खोलने का निर्णय लिया है।",
      "ਇੱਕ ਸਰਕਾਰੀ ਬੈਂਕ ਦੀ ਮੋਗਾ ਸ਼ਾਖਾ ਨੇ ਹਰ ਮਹੀਨੇ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ਵਾਧੂ ਨਕਦੀ ਕਾਊਂਟਰ ਖੋਲ੍ਹਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "More customers come to the branch for cash work in the first week of the month.",
          "महीने के पहले सप्ताह में शाखा में नकद लेन-देन के लिए ज़्यादा ग्राहक आते हैं।",
          "ਮਹੀਨੇ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ ਵਿੱਚ ਸ਼ਾਖਾ ਵਿੱਚ ਨਕਦ ਲੈਣ-ਦੇਣ ਲਈ ਵੱਧ ਗਾਹਕ ਆਉਂਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The extra counter is opened only in the first week; this makes sense only if that week is busier.",
          "अतिरिक्त काउंटर केवल पहले सप्ताह में खोला जा रहा है; यह तभी ठीक है जब उस सप्ताह भीड़ ज़्यादा हो।",
          "ਵਾਧੂ ਕਾਊਂਟਰ ਸਿਰਫ਼ ਪਹਿਲੇ ਹਫ਼ਤੇ ਖੋਲ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ; ਇਹ ਤਾਂ ਹੀ ਠੀਕ ਹੈ ਜੇ ਉਸ ਹਫ਼ਤੇ ਭੀੜ ਵੱਧ ਹੋਵੇ।",
        ),
      },
      {
        text: t(
          "An extra counter will help customers get their work done sooner.",
          "अतिरिक्त काउंटर से ग्राहकों का काम जल्दी हो सकेगा।",
          "ਵਾਧੂ ਕਾਊਂਟਰ ਨਾਲ ਗਾਹਕਾਂ ਦਾ ਕੰਮ ਛੇਤੀ ਹੋ ਸਕੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "If one more counter did not cut the waiting, the bank would have no reason to open it.",
          "यदि एक और काउंटर से इंतज़ार कम न हो, तो बैंक के पास उसे खोलने का कोई कारण नहीं होगा।",
          "ਜੇ ਇੱਕ ਹੋਰ ਕਾਊਂਟਰ ਨਾਲ ਉਡੀਕ ਘੱਟ ਨਾ ਹੋਵੇ, ਤਾਂ ਬੈਂਕ ਕੋਲ ਉਸ ਨੂੰ ਖੋਲ੍ਹਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Customers of the branch have complained to the Reserve Bank about long queues.",
          "शाखा के ग्राहकों ने लंबी कतारों की शिकायत रिज़र्व बैंक से की है।",
          "ਸ਼ਾਖਾ ਦੇ ਗਾਹਕਾਂ ਨੇ ਲੰਮੀਆਂ ਕਤਾਰਾਂ ਦੀ ਸ਼ਿਕਾਇਤ ਰਿਜ਼ਰਵ ਬੈਂਕ ਨੂੰ ਕੀਤੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The branch can see the rush on its own; a complaint to the Reserve Bank is a story added from outside.",
          "शाखा भीड़ को ख़ुद देख सकती है; रिज़र्व बैंक से शिकायत वाली बात बाहर से जोड़ी गई है।",
          "ਸ਼ਾਖਾ ਭੀੜ ਨੂੰ ਆਪ ਵੇਖ ਸਕਦੀ ਹੈ; ਰਿਜ਼ਰਵ ਬੈਂਕ ਨੂੰ ਸ਼ਿਕਾਇਤ ਵਾਲੀ ਗੱਲ ਬਾਹਰੋਂ ਜੋੜੀ ਗਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "Other bank branches in Moga have no rush in the first week of the month.",
          "मोगा की अन्य बैंक शाखाओं में महीने के पहले सप्ताह में कोई भीड़ नहीं होती।",
          "ਮੋਗਾ ਦੀਆਂ ਹੋਰ ਬੈਂਕ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਮਹੀਨੇ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ ਕੋਈ ਭੀੜ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
        implicit: false,
        why: t(
          "The decision is about this one branch; it does not compare it with other branches.",
          "निर्णय केवल इसी एक शाखा के बारे में है; इसमें दूसरी शाखाओं से कोई तुलना नहीं की गई।",
          "ਫ਼ੈਸਲਾ ਸਿਰਫ਼ ਇਸੇ ਇੱਕ ਸ਼ਾਖਾ ਬਾਰੇ ਹੈ; ਇਸ ਵਿੱਚ ਹੋਰ ਸ਼ਾਖਾਵਾਂ ਨਾਲ ਕੋਈ ਤੁਲਨਾ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL007-TEXTILE-HIRING",
    ql: "STA-QL-007",
    difficulty: "EASY",
    statement: t(
      "A textile company in Ludhiana has announced that it will hire 500 more workers before the festive season.",
      "लुधियाना की एक कपड़ा कंपनी ने घोषणा की है कि वह त्योहारों के मौसम से पहले 500 और कामगार रखेगी।",
      "ਲੁਧਿਆਣਾ ਦੀ ਇੱਕ ਕੱਪੜਾ ਕੰਪਨੀ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਉਹ ਤਿਉਹਾਰਾਂ ਦੇ ਮੌਸਮ ਤੋਂ ਪਹਿਲਾਂ 500 ਹੋਰ ਕਾਮੇ ਰੱਖੇਗੀ।",
    ),
    assumptions: [
      {
        text: t(
          "The company expects to have more work during the festive season.",
          "कंपनी को उम्मीद है कि त्योहारों के मौसम में उसके पास ज़्यादा काम होगा।",
          "ਕੰਪਨੀ ਨੂੰ ਉਮੀਦ ਹੈ ਕਿ ਤਿਉਹਾਰਾਂ ਦੇ ਮੌਸਮ ਵਿੱਚ ਉਸ ਕੋਲ ਵੱਧ ਕੰਮ ਹੋਵੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "If the company did not expect more work, hiring 500 extra workers before the festive season would make no sense.",
          "यदि कंपनी को ज़्यादा काम की उम्मीद न हो, तो त्योहारों से पहले 500 अतिरिक्त कामगार रखने का कोई अर्थ नहीं होगा।",
          "ਜੇ ਕੰਪਨੀ ਨੂੰ ਵੱਧ ਕੰਮ ਦੀ ਉਮੀਦ ਨਾ ਹੋਵੇ, ਤਾਂ ਤਿਉਹਾਰਾਂ ਤੋਂ ਪਹਿਲਾਂ 500 ਵਾਧੂ ਕਾਮੇ ਰੱਖਣ ਦਾ ਕੋਈ ਅਰਥ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The company will be able to find 500 suitable workers.",
          "कंपनी को 500 उपयुक्त कामगार मिल सकेंगे।",
          "ਕੰਪਨੀ ਨੂੰ 500 ਢੁਕਵੇਂ ਕਾਮੇ ਮਿਲ ਸਕਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "A company announces such hiring only when it believes that enough workers are available.",
          "कोई कंपनी ऐसी भर्ती की घोषणा तभी करती है जब उसे भरोसा हो कि पर्याप्त कामगार मिल जाएँगे।",
          "ਕੋਈ ਕੰਪਨੀ ਅਜਿਹੀ ਭਰਤੀ ਦਾ ਐਲਾਨ ਤਾਂ ਹੀ ਕਰਦੀ ਹੈ ਜਦੋਂ ਉਸ ਨੂੰ ਭਰੋਸਾ ਹੋਵੇ ਕਿ ਲੋੜੀਂਦੇ ਕਾਮੇ ਮਿਲ ਜਾਣਗੇ।",
        ),
      },
      {
        text: t(
          "The present workers of the company are lazy.",
          "कंपनी के मौजूदा कामगार आलसी हैं।",
          "ਕੰਪਨੀ ਦੇ ਮੌਜੂਦਾ ਕਾਮੇ ਆਲਸੀ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The company wants more hands for more work; nothing suggests that it is unhappy with its present workers.",
          "कंपनी को ज़्यादा काम के लिए ज़्यादा हाथ चाहिए; मौजूदा कामगारों से नाराज़गी का कोई संकेत नहीं है।",
          "ਕੰਪਨੀ ਨੂੰ ਵੱਧ ਕੰਮ ਲਈ ਵੱਧ ਹੱਥ ਚਾਹੀਦੇ ਹਨ; ਮੌਜੂਦਾ ਕਾਮਿਆਂ ਤੋਂ ਨਾਰਾਜ਼ਗੀ ਦਾ ਕੋਈ ਸੰਕੇਤ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The company has never hired extra workers before a festive season.",
          "कंपनी ने पहले कभी त्योहारों से पहले अतिरिक्त कामगार नहीं रखे।",
          "ਕੰਪਨੀ ਨੇ ਪਹਿਲਾਂ ਕਦੇ ਤਿਉਹਾਰਾਂ ਤੋਂ ਪਹਿਲਾਂ ਵਾਧੂ ਕਾਮੇ ਨਹੀਂ ਰੱਖੇ।",
        ),
        implicit: false,
        why: t(
          "What the company did in past years is not needed for this year's decision.",
          "कंपनी ने पिछले वर्षों में क्या किया, यह इस वर्ष के निर्णय के लिए ज़रूरी नहीं है।",
          "ਕੰਪਨੀ ਨੇ ਪਿਛਲੇ ਸਾਲਾਂ ਵਿੱਚ ਕੀ ਕੀਤਾ, ਇਹ ਇਸ ਸਾਲ ਦੇ ਫ਼ੈਸਲੇ ਲਈ ਜ਼ਰੂਰੀ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL007-TRAIN-CAMERAS",
    ql: "STA-QL-007",
    difficulty: "MEDIUM",
    statement: t(
      "The Railway Board has decided to install CCTV cameras in all coaches of long-distance trains to improve the safety of passengers.",
      "रेलवे बोर्ड ने यात्रियों की सुरक्षा बढ़ाने के लिए लंबी दूरी की रेलगाड़ियों के सभी डिब्बों में सीसीटीवी कैमरे लगाने का निर्णय लिया है।",
      "ਰੇਲਵੇ ਬੋਰਡ ਨੇ ਯਾਤਰੀਆਂ ਦੀ ਸੁਰੱਖਿਆ ਵਧਾਉਣ ਲਈ ਲੰਮੀ ਦੂਰੀ ਦੀਆਂ ਰੇਲ ਗੱਡੀਆਂ ਦੇ ਸਾਰੇ ਡੱਬਿਆਂ ਵਿੱਚ ਸੀਸੀਟੀਵੀ ਕੈਮਰੇ ਲਗਾਉਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "Cameras in the coaches can help make passengers safer.",
          "डिब्बों में लगे कैमरे यात्रियों को अधिक सुरक्षित बनाने में मदद कर सकते हैं।",
          "ਡੱਬਿਆਂ ਵਿੱਚ ਲੱਗੇ ਕੈਮਰੇ ਯਾਤਰੀਆਂ ਨੂੰ ਵੱਧ ਸੁਰੱਖਿਅਤ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The cameras are being put up 'to improve the safety of passengers'; if they could not help, the decision would be pointless.",
          "कैमरे 'यात्रियों की सुरक्षा बढ़ाने के लिए' लगाए जा रहे हैं; यदि उनसे मदद न मिले, तो यह निर्णय बेकार होगा।",
          "ਕੈਮਰੇ 'ਯਾਤਰੀਆਂ ਦੀ ਸੁਰੱਖਿਆ ਵਧਾਉਣ ਲਈ' ਲਗਾਏ ਜਾ ਰਹੇ ਹਨ; ਜੇ ਉਨ੍ਹਾਂ ਤੋਂ ਮਦਦ ਨਾ ਮਿਲੇ, ਤਾਂ ਇਹ ਫ਼ੈਸਲਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Installing cameras is the only way to keep passengers safe.",
          "कैमरे लगाना ही यात्रियों को सुरक्षित रखने का एकमात्र तरीका है।",
          "ਕੈਮਰੇ ਲਗਾਉਣਾ ਹੀ ਯਾਤਰੀਆਂ ਨੂੰ ਸੁਰੱਖਿਅਤ ਰੱਖਣ ਦਾ ਇੱਕੋ-ਇੱਕ ਤਰੀਕਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The Board thinks cameras will help, not that nothing else can help; 'the only way' goes too far.",
          "बोर्ड मानता है कि कैमरे मदद करेंगे, यह नहीं कि और कुछ मदद नहीं कर सकता; 'एकमात्र तरीका' बहुत आगे की बात है।",
          "ਬੋਰਡ ਮੰਨਦਾ ਹੈ ਕਿ ਕੈਮਰੇ ਮਦਦ ਕਰਨਗੇ, ਇਹ ਨਹੀਂ ਕਿ ਹੋਰ ਕੁਝ ਮਦਦ ਨਹੀਂ ਕਰ ਸਕਦਾ; 'ਇੱਕੋ-ਇੱਕ ਤਰੀਕਾ' ਬਹੁਤ ਅੱਗੇ ਦੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Passengers on short-distance trains face no safety problems.",
          "कम दूरी की रेलगाड़ियों के यात्रियों को सुरक्षा की कोई समस्या नहीं है।",
          "ਘੱਟ ਦੂਰੀ ਦੀਆਂ ਰੇਲ ਗੱਡੀਆਂ ਦੇ ਯਾਤਰੀਆਂ ਨੂੰ ਸੁਰੱਖਿਆ ਦੀ ਕੋਈ ਸਮੱਸਿਆ ਨਹੀਂ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The Board may simply be starting with long-distance trains; the decision says nothing about short-distance trains.",
          "हो सकता है बोर्ड केवल लंबी दूरी की रेलगाड़ियों से शुरुआत कर रहा हो; निर्णय में कम दूरी की रेलगाड़ियों के बारे में कुछ नहीं कहा गया।",
          "ਹੋ ਸਕਦਾ ਹੈ ਬੋਰਡ ਸਿਰਫ਼ ਲੰਮੀ ਦੂਰੀ ਦੀਆਂ ਗੱਡੀਆਂ ਤੋਂ ਸ਼ੁਰੂਆਤ ਕਰ ਰਿਹਾ ਹੋਵੇ; ਫ਼ੈਸਲੇ ਵਿੱਚ ਘੱਟ ਦੂਰੀ ਦੀਆਂ ਗੱਡੀਆਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "Passengers have been demanding cameras in every coach for many years.",
          "यात्री कई वर्षों से हर डिब्बे में कैमरे लगाने की माँग कर रहे हैं।",
          "ਯਾਤਰੀ ਕਈ ਸਾਲਾਂ ਤੋਂ ਹਰ ਡੱਬੇ ਵਿੱਚ ਕੈਮਰੇ ਲਗਾਉਣ ਦੀ ਮੰਗ ਕਰ ਰਹੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The Board can decide on its own to improve safety; a long-standing demand by passengers is not needed.",
          "बोर्ड सुरक्षा बढ़ाने का निर्णय अपने आप भी ले सकता है; यात्रियों की पुरानी माँग का होना ज़रूरी नहीं।",
          "ਬੋਰਡ ਸੁਰੱਖਿਆ ਵਧਾਉਣ ਦਾ ਫ਼ੈਸਲਾ ਆਪਣੇ ਆਪ ਵੀ ਲੈ ਸਕਦਾ ਹੈ; ਯਾਤਰੀਆਂ ਦੀ ਪੁਰਾਣੀ ਮੰਗ ਦਾ ਹੋਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL007-COTTON-CENTRES",
    ql: "STA-QL-007",
    difficulty: "MEDIUM",
    statement: t(
      "The Bathinda district administration has decided to set up 20 new cotton purchase centres so that farmers do not have to travel far to sell their crop.",
      "बठिंडा ज़िला प्रशासन ने 20 नए कपास ख़रीद केंद्र खोलने का निर्णय लिया है, ताकि किसानों को अपनी फ़सल बेचने के लिए दूर न जाना पड़े।",
      "ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹਾ ਪ੍ਰਸ਼ਾਸਨ ਨੇ 20 ਨਵੇਂ ਕਪਾਹ ਖ਼ਰੀਦ ਕੇਂਦਰ ਖੋਲ੍ਹਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ, ਤਾਂ ਜੋ ਕਿਸਾਨਾਂ ਨੂੰ ਆਪਣੀ ਫ਼ਸਲ ਵੇਚਣ ਲਈ ਦੂਰ ਨਾ ਜਾਣਾ ਪਵੇ।",
    ),
    assumptions: [
      {
        text: t(
          "At present, many cotton farmers in the district have to travel long distances to sell their crop.",
          "इस समय ज़िले के कई कपास किसानों को फ़सल बेचने के लिए लंबी दूरी तय करनी पड़ती है।",
          "ਇਸ ਵੇਲੇ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਈ ਕਪਾਹ ਕਿਸਾਨਾਂ ਨੂੰ ਫ਼ਸਲ ਵੇਚਣ ਲਈ ਲੰਮਾ ਸਫ਼ਰ ਕਰਨਾ ਪੈਂਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If farmers already had centres close by, opening new ones 'so that farmers do not have to travel far' would be pointless.",
          "यदि किसानों के पास पहले से नज़दीक केंद्र हों, तो 'ताकि दूर न जाना पड़े' कहकर नए केंद्र खोलना बेकार होगा।",
          "ਜੇ ਕਿਸਾਨਾਂ ਕੋਲ ਪਹਿਲਾਂ ਹੀ ਨੇੜੇ ਕੇਂਦਰ ਹੋਣ, ਤਾਂ 'ਤਾਂ ਜੋ ਦੂਰ ਨਾ ਜਾਣਾ ਪਵੇ' ਕਹਿ ਕੇ ਨਵੇਂ ਕੇਂਦਰ ਖੋਲ੍ਹਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The new centres can be located closer to the farmers' villages than the present ones.",
          "नए केंद्र मौजूदा केंद्रों की तुलना में किसानों के गाँवों के ज़्यादा पास बनाए जा सकते हैं।",
          "ਨਵੇਂ ਕੇਂਦਰ ਮੌਜੂਦਾ ਕੇਂਦਰਾਂ ਦੇ ਮੁਕਾਬਲੇ ਕਿਸਾਨਾਂ ਦੇ ਪਿੰਡਾਂ ਦੇ ਵੱਧ ਨੇੜੇ ਬਣਾਏ ਜਾ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "New centres can cut the farmers' travel only if they are nearer to the villages; otherwise the stated aim fails.",
          "नए केंद्र किसानों का सफ़र तभी घटा सकते हैं जब वे गाँवों के ज़्यादा पास हों; वरना बताया गया उद्देश्य पूरा नहीं होगा।",
          "ਨਵੇਂ ਕੇਂਦਰ ਕਿਸਾਨਾਂ ਦਾ ਸਫ਼ਰ ਤਾਂ ਹੀ ਘਟਾ ਸਕਦੇ ਹਨ ਜੇ ਉਹ ਪਿੰਡਾਂ ਦੇ ਵੱਧ ਨੇੜੇ ਹੋਣ; ਨਹੀਂ ਤਾਂ ਦੱਸਿਆ ਗਿਆ ਮਕਸਦ ਪੂਰਾ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Farmers of Bathinda will get a higher price for cotton this year.",
          "इस वर्ष बठिंडा के किसानों को कपास का ज़्यादा दाम मिलेगा।",
          "ਇਸ ਸਾਲ ਬਠਿੰਡਾ ਦੇ ਕਿਸਾਨਾਂ ਨੂੰ ਕਪਾਹ ਦਾ ਵੱਧ ਭਾਅ ਮਿਲੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The decision is about distance, not about price; a higher price is neither stated nor needed.",
          "निर्णय दूरी के बारे में है, दाम के बारे में नहीं; ज़्यादा दाम की बात न कही गई है, न उसकी ज़रूरत है।",
          "ਫ਼ੈਸਲਾ ਦੂਰੀ ਬਾਰੇ ਹੈ, ਭਾਅ ਬਾਰੇ ਨਹੀਂ; ਵੱਧ ਭਾਅ ਦੀ ਗੱਲ ਨਾ ਕਹੀ ਗਈ ਹੈ, ਨਾ ਉਸ ਦੀ ਲੋੜ ਹੈ।",
        ),
      },
      {
        text: t(
          "Bathinda grows more cotton than any other district of Punjab.",
          "बठिंडा पंजाब के किसी भी अन्य ज़िले से ज़्यादा कपास उगाता है।",
          "ਬਠਿੰਡਾ ਪੰਜਾਬ ਦੇ ਕਿਸੇ ਵੀ ਹੋਰ ਜ਼ਿਲ੍ਹੇ ਨਾਲੋਂ ਵੱਧ ਕਪਾਹ ਉਗਾਉਂਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The decision does not compare Bathinda with other districts; it deals only with the farmers' travel.",
          "निर्णय में बठिंडा की अन्य ज़िलों से कोई तुलना नहीं है; वह केवल किसानों के सफ़र से जुड़ा है।",
          "ਫ਼ੈਸਲੇ ਵਿੱਚ ਬਠਿੰਡੇ ਦੀ ਹੋਰ ਜ਼ਿਲ੍ਹਿਆਂ ਨਾਲ ਕੋਈ ਤੁਲਨਾ ਨਹੀਂ ਹੈ; ਉਹ ਸਿਰਫ਼ ਕਿਸਾਨਾਂ ਦੇ ਸਫ਼ਰ ਨਾਲ ਜੁੜਿਆ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL007-PUNJABI-ALERTS",
    ql: "STA-QL-007",
    difficulty: "MEDIUM",
    statement: t(
      "A cooperative bank in Hoshiarpur has decided to send its messages to account holders' mobile phones in Punjabi as well as in English.",
      "होशियारपुर के एक सहकारी बैंक ने खाताधारकों के मोबाइल फ़ोन पर अपने संदेश अंग्रेज़ी के साथ-साथ पंजाबी में भी भेजने का निर्णय लिया है।",
      "ਹੁਸ਼ਿਆਰਪੁਰ ਦੇ ਇੱਕ ਸਹਿਕਾਰੀ ਬੈਂਕ ਨੇ ਖਾਤਾਧਾਰਕਾਂ ਦੇ ਮੋਬਾਈਲ ਫ਼ੋਨਾਂ ਉੱਤੇ ਆਪਣੇ ਸੁਨੇਹੇ ਅੰਗਰੇਜ਼ੀ ਦੇ ਨਾਲ-ਨਾਲ ਪੰਜਾਬੀ ਵਿੱਚ ਵੀ ਭੇਜਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "Some account holders find it easier to read messages in Punjabi than in English.",
          "कुछ खाताधारकों को अंग्रेज़ी की तुलना में पंजाबी में संदेश पढ़ना आसान लगता है।",
          "ਕੁਝ ਖਾਤਾਧਾਰਕਾਂ ਨੂੰ ਅੰਗਰੇਜ਼ੀ ਨਾਲੋਂ ਪੰਜਾਬੀ ਵਿੱਚ ਸੁਨੇਹੇ ਪੜ੍ਹਨੇ ਸੌਖੇ ਲੱਗਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If every account holder read English with ease, adding Punjabi messages would serve no purpose.",
          "यदि हर खाताधारक अंग्रेज़ी आसानी से पढ़ लेता, तो पंजाबी संदेश जोड़ने का कोई लाभ नहीं होता।",
          "ਜੇ ਹਰ ਖਾਤਾਧਾਰਕ ਅੰਗਰੇਜ਼ੀ ਸੌਖਿਆਂ ਪੜ੍ਹ ਲੈਂਦਾ, ਤਾਂ ਪੰਜਾਬੀ ਸੁਨੇਹੇ ਜੋੜਨ ਦਾ ਕੋਈ ਲਾਭ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
      },
      {
        text: t(
          "Account holders read the messages that the bank sends to their phones.",
          "खाताधारक बैंक द्वारा उनके फ़ोन पर भेजे गए संदेश पढ़ते हैं।",
          "ਖਾਤਾਧਾਰਕ ਬੈਂਕ ਵੱਲੋਂ ਉਨ੍ਹਾਂ ਦੇ ਫ਼ੋਨ ਉੱਤੇ ਭੇਜੇ ਸੁਨੇਹੇ ਪੜ੍ਹਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If no one read these messages, changing their language would be pointless.",
          "यदि कोई इन संदेशों को पढ़ता ही नहीं, तो उनकी भाषा बदलना बेकार होगा।",
          "ਜੇ ਕੋਈ ਇਹ ਸੁਨੇਹੇ ਪੜ੍ਹਦਾ ਹੀ ਨਹੀਂ, ਤਾਂ ਉਨ੍ਹਾਂ ਦੀ ਭਾਸ਼ਾ ਬਦਲਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The account holders of the bank cannot read English at all.",
          "बैंक के खाताधारक अंग्रेज़ी बिल्कुल नहीं पढ़ सकते।",
          "ਬੈਂਕ ਦੇ ਖਾਤਾਧਾਰਕ ਅੰਗਰੇਜ਼ੀ ਬਿਲਕੁਲ ਨਹੀਂ ਪੜ੍ਹ ਸਕਦੇ।",
        ),
        implicit: false,
        why: t(
          "The bank will go on sending English messages too, so it does not believe that nobody reads English; 'at all' is extreme.",
          "बैंक अंग्रेज़ी में भी संदेश भेजता रहेगा, इसलिए वह यह नहीं मानता कि कोई अंग्रेज़ी नहीं पढ़ता; 'बिल्कुल' वाली बात अतिशयोक्ति है।",
          "ਬੈਂਕ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਵੀ ਸੁਨੇਹੇ ਭੇਜਦਾ ਰਹੇਗਾ, ਇਸ ਲਈ ਉਹ ਇਹ ਨਹੀਂ ਮੰਨਦਾ ਕਿ ਕੋਈ ਅੰਗਰੇਜ਼ੀ ਨਹੀਂ ਪੜ੍ਹਦਾ; 'ਬਿਲਕੁਲ' ਵਾਲੀ ਗੱਲ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "Other banks in Hoshiarpur send their messages only in English.",
          "होशियारपुर के अन्य बैंक अपने संदेश केवल अंग्रेज़ी में भेजते हैं।",
          "ਹੁਸ਼ਿਆਰਪੁਰ ਦੇ ਹੋਰ ਬੈਂਕ ਆਪਣੇ ਸੁਨੇਹੇ ਸਿਰਫ਼ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਭੇਜਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The decision is about this bank alone; what other banks do is not compared or needed.",
          "निर्णय केवल इसी बैंक का है; दूसरे बैंक क्या करते हैं, इसकी न तुलना की गई है, न ज़रूरत है।",
          "ਫ਼ੈਸਲਾ ਸਿਰਫ਼ ਇਸੇ ਬੈਂਕ ਦਾ ਹੈ; ਹੋਰ ਬੈਂਕ ਕੀ ਕਰਦੇ ਹਨ, ਇਸ ਦੀ ਨਾ ਤੁਲਨਾ ਕੀਤੀ ਗਈ ਹੈ, ਨਾ ਲੋੜ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL007-PARKING-FEE",
    ql: "STA-QL-007",
    difficulty: "MEDIUM",
    statement: t(
      "To reduce traffic jams, the Amritsar Municipal Corporation has decided to raise the parking fee near Hall Bazaar from 20 rupees to 50 rupees per hour.",
      "यातायात जाम कम करने के लिए अमृतसर नगर निगम ने हॉल बाज़ार के पास पार्किंग शुल्क 20 रुपये से बढ़ाकर 50 रुपये प्रति घंटा करने का निर्णय लिया है।",
      "ਆਵਾਜਾਈ ਦੇ ਜਾਮ ਘਟਾਉਣ ਲਈ ਅੰਮ੍ਰਿਤਸਰ ਨਗਰ ਨਿਗਮ ਨੇ ਹਾਲ ਬਾਜ਼ਾਰ ਦੇ ਨੇੜੇ ਪਾਰਕਿੰਗ ਫ਼ੀਸ 20 ਰੁਪਏ ਤੋਂ ਵਧਾ ਕੇ 50 ਰੁਪਏ ਪ੍ਰਤੀ ਘੰਟਾ ਕਰਨ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "Traffic jams are a problem in the area near Hall Bazaar.",
          "हॉल बाज़ार के आसपास के इलाके में यातायात जाम एक समस्या है।",
          "ਹਾਲ ਬਾਜ਼ਾਰ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਇਲਾਕੇ ਵਿੱਚ ਆਵਾਜਾਈ ਦੇ ਜਾਮ ਇੱਕ ਸਮੱਸਿਆ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The fee is being raised 'to reduce traffic jams'; if there were no jams there, the step would be pointless.",
          "शुल्क 'यातायात जाम कम करने के लिए' बढ़ाया जा रहा है; यदि वहाँ जाम ही न हों, तो यह कदम बेकार होगा।",
          "ਫ਼ੀਸ 'ਆਵਾਜਾਈ ਦੇ ਜਾਮ ਘਟਾਉਣ ਲਈ' ਵਧਾਈ ਜਾ ਰਹੀ ਹੈ; ਜੇ ਉੱਥੇ ਜਾਮ ਹੀ ਨਾ ਲੱਗਣ, ਤਾਂ ਇਹ ਕਦਮ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "A higher fee will make some people avoid bringing their vehicles to the area.",
          "ज़्यादा शुल्क के कारण कुछ लोग उस इलाके में अपने वाहन लाने से बचेंगे।",
          "ਵੱਧ ਫ਼ੀਸ ਕਾਰਨ ਕੁਝ ਲੋਕ ਉਸ ਇਲਾਕੇ ਵਿੱਚ ਆਪਣੇ ਵਾਹਨ ਲਿਆਉਣ ਤੋਂ ਬਚਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "A costlier fee can reduce jams only if some drivers decide not to bring their vehicles there.",
          "महँगा शुल्क जाम तभी घटा सकता है जब कुछ चालक वहाँ अपने वाहन न लाने का फ़ैसला करें।",
          "ਮਹਿੰਗੀ ਫ਼ੀਸ ਜਾਮ ਤਾਂ ਹੀ ਘਟਾ ਸਕਦੀ ਹੈ ਜੇ ਕੁਝ ਚਾਲਕ ਉੱਥੇ ਆਪਣੇ ਵਾਹਨ ਨਾ ਲਿਆਉਣ ਦਾ ਫ਼ੈਸਲਾ ਕਰਨ।",
        ),
      },
      {
        text: t(
          "People will stop visiting Hall Bazaar after the fee is raised.",
          "शुल्क बढ़ने के बाद लोग हॉल बाज़ार आना बंद कर देंगे।",
          "ਫ਼ੀਸ ਵਧਣ ਤੋਂ ਬਾਅਦ ਲੋਕ ਹਾਲ ਬਾਜ਼ਾਰ ਆਉਣਾ ਬੰਦ ਕਰ ਦੇਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "This is a guessed result, and an extreme one; the corporation only expects fewer vehicles, not fewer visitors.",
          "यह अनुमानित और बढ़ा-चढ़ाकर कहा गया परिणाम है; निगम केवल कम वाहनों की उम्मीद करता है, कम लोगों की नहीं।",
          "ਇਹ ਅੰਦਾਜ਼ੇ ਵਾਲਾ ਅਤੇ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਿਹਾ ਨਤੀਜਾ ਹੈ; ਨਿਗਮ ਸਿਰਫ਼ ਘੱਟ ਵਾਹਨਾਂ ਦੀ ਉਮੀਦ ਕਰਦਾ ਹੈ, ਘੱਟ ਲੋਕਾਂ ਦੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Raising the parking fee is the only way to reduce traffic jams.",
          "पार्किंग शुल्क बढ़ाना ही यातायात जाम कम करने का एकमात्र तरीका है।",
          "ਪਾਰਕਿੰਗ ਫ਼ੀਸ ਵਧਾਉਣਾ ਹੀ ਆਵਾਜਾਈ ਦੇ ਜਾਮ ਘਟਾਉਣ ਦਾ ਇੱਕੋ-ਇੱਕ ਤਰੀਕਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The corporation has chosen one step; it does not take for granted that no other step can work.",
          "निगम ने एक कदम चुना है; वह यह नहीं मानता कि कोई और कदम काम नहीं कर सकता।",
          "ਨਿਗਮ ਨੇ ਇੱਕ ਕਦਮ ਚੁਣਿਆ ਹੈ; ਉਹ ਇਹ ਨਹੀਂ ਮੰਨਦਾ ਕਿ ਕੋਈ ਹੋਰ ਕਦਮ ਕੰਮ ਨਹੀਂ ਕਰ ਸਕਦਾ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL007-HOSPITAL-FIRE-RULE",
    ql: "STA-QL-007",
    difficulty: "HARD",
    statement: t(
      "To make patients safer from fire accidents, the state government has decided that from next year only private hospitals holding a valid fire safety certificate will be allowed to treat patients under its health insurance scheme.",
      "मरीज़ों को आग की दुर्घटनाओं से अधिक सुरक्षित रखने के लिए राज्य सरकार ने निर्णय लिया है कि अगले वर्ष से उसकी स्वास्थ्य बीमा योजना के अंतर्गत केवल वही निजी अस्पताल मरीज़ों का इलाज कर सकेंगे जिनके पास अग्नि सुरक्षा का वैध प्रमाणपत्र होगा।",
      "ਮਰੀਜ਼ਾਂ ਨੂੰ ਅੱਗ ਦੇ ਹਾਦਸਿਆਂ ਤੋਂ ਵੱਧ ਸੁਰੱਖਿਅਤ ਰੱਖਣ ਲਈ ਸੂਬਾ ਸਰਕਾਰ ਨੇ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ ਕਿ ਅਗਲੇ ਸਾਲ ਤੋਂ ਉਸ ਦੀ ਸਿਹਤ ਬੀਮਾ ਯੋਜਨਾ ਅਧੀਨ ਸਿਰਫ਼ ਉਹੀ ਨਿੱਜੀ ਹਸਪਤਾਲ ਮਰੀਜ਼ਾਂ ਦਾ ਇਲਾਜ ਕਰ ਸਕਣਗੇ ਜਿਨ੍ਹਾਂ ਕੋਲ ਅੱਗ ਸੁਰੱਖਿਆ ਦਾ ਵੈਧ ਪ੍ਰਮਾਣ ਪੱਤਰ ਹੋਵੇਗਾ।",
    ),
    assumptions: [
      {
        text: t(
          "A fire safety certificate shows that a hospital has taken proper steps against fire.",
          "अग्नि सुरक्षा प्रमाणपत्र दिखाता है कि अस्पताल ने आग से बचाव के उचित इंतज़ाम किए हैं।",
          "ਅੱਗ ਸੁਰੱਖਿਆ ਪ੍ਰਮਾਣ ਪੱਤਰ ਦਰਸਾਉਂਦਾ ਹੈ ਕਿ ਹਸਪਤਾਲ ਨੇ ਅੱਗ ਤੋਂ ਬਚਾਅ ਦੇ ਢੁਕਵੇਂ ਪ੍ਰਬੰਧ ਕੀਤੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If the certificate said nothing about a hospital's fire safety, demanding it would not make patients any safer.",
          "यदि प्रमाणपत्र से अस्पताल की अग्नि सुरक्षा का कुछ पता न चले, तो उसे माँगने से मरीज़ ज़रा भी सुरक्षित नहीं होंगे।",
          "ਜੇ ਪ੍ਰਮਾਣ ਪੱਤਰ ਤੋਂ ਹਸਪਤਾਲ ਦੀ ਅੱਗ ਸੁਰੱਖਿਆ ਬਾਰੇ ਕੁਝ ਪਤਾ ਨਾ ਲੱਗੇ, ਤਾਂ ਇਸ ਨੂੰ ਮੰਗਣ ਨਾਲ ਮਰੀਜ਼ ਜ਼ਰਾ ਵੀ ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਹੋਣਗੇ।",
        ),
      },
      {
        text: t(
          "The government can check whether a hospital holds a valid certificate.",
          "सरकार जाँच सकती है कि किसी अस्पताल के पास वैध प्रमाणपत्र है या नहीं।",
          "ਸਰਕਾਰ ਜਾਂਚ ਕਰ ਸਕਦੀ ਹੈ ਕਿ ਕਿਸੇ ਹਸਪਤਾਲ ਕੋਲ ਵੈਧ ਪ੍ਰਮਾਣ ਪੱਤਰ ਹੈ ਜਾਂ ਨਹੀਂ।",
        ),
        implicit: true,
        why: t(
          "The rule can be applied only if the government is able to check which hospitals hold a valid certificate.",
          "यह नियम तभी लागू हो सकता है जब सरकार जाँच सके कि किन अस्पतालों के पास वैध प्रमाणपत्र है।",
          "ਇਹ ਨਿਯਮ ਤਾਂ ਹੀ ਲਾਗੂ ਹੋ ਸਕਦਾ ਹੈ ਜੇ ਸਰਕਾਰ ਜਾਂਚ ਸਕੇ ਕਿ ਕਿਹੜੇ ਹਸਪਤਾਲਾਂ ਕੋਲ ਵੈਧ ਪ੍ਰਮਾਣ ਪੱਤਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "Government hospitals in the state are completely safe from fire.",
          "राज्य के सरकारी अस्पताल आग से पूरी तरह सुरक्षित हैं।",
          "ਸੂਬੇ ਦੇ ਸਰਕਾਰੀ ਹਸਪਤਾਲ ਅੱਗ ਤੋਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੁਰੱਖਿਅਤ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The rule is only about private hospitals in the scheme; it says nothing about government hospitals, and 'completely' is extreme.",
          "नियम केवल योजना से जुड़े निजी अस्पतालों के बारे में है; सरकारी अस्पतालों के बारे में कुछ नहीं कहा गया, और 'पूरी तरह' अतिशयोक्ति है।",
          "ਨਿਯਮ ਸਿਰਫ਼ ਯੋਜਨਾ ਨਾਲ ਜੁੜੇ ਨਿੱਜੀ ਹਸਪਤਾਲਾਂ ਬਾਰੇ ਹੈ; ਸਰਕਾਰੀ ਹਸਪਤਾਲਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ, ਅਤੇ 'ਪੂਰੀ ਤਰ੍ਹਾਂ' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Private hospitals without the certificate will have to shut down.",
          "बिना प्रमाणपत्र वाले निजी अस्पतालों को बंद करना पड़ेगा।",
          "ਪ੍ਰਮਾਣ ਪੱਤਰ ਤੋਂ ਬਿਨਾਂ ਵਾਲੇ ਨਿੱਜੀ ਹਸਪਤਾਲਾਂ ਨੂੰ ਬੰਦ ਕਰਨਾ ਪਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "Such hospitals only lose the right to treat patients under the scheme; closing down goes beyond the rule.",
          "ऐसे अस्पताल केवल योजना के अंतर्गत इलाज करने का अधिकार खोएँगे; बंद होने की बात नियम से आगे की है।",
          "ਅਜਿਹੇ ਹਸਪਤਾਲ ਸਿਰਫ਼ ਯੋਜਨਾ ਅਧੀਨ ਇਲਾਜ ਕਰਨ ਦਾ ਹੱਕ ਗੁਆਉਣਗੇ; ਬੰਦ ਹੋਣ ਦੀ ਗੱਲ ਨਿਯਮ ਤੋਂ ਅੱਗੇ ਦੀ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL007-FREE-BUS-GIRLS",
    ql: "STA-QL-007",
    difficulty: "HARD",
    statement: t(
      "The Haryana government has decided to give free bus travel to girl students up to Class 12 on the routes to their schools, so that fewer girls leave their studies midway.",
      "हरियाणा सरकार ने 12वीं कक्षा तक की छात्राओं को उनके स्कूल के रास्तों पर मुफ़्त बस यात्रा देने का निर्णय लिया है, ताकि कम लड़कियाँ बीच में पढ़ाई छोड़ें।",
      "ਹਰਿਆਣਾ ਸਰਕਾਰ ਨੇ 12ਵੀਂ ਜਮਾਤ ਤੱਕ ਦੀਆਂ ਵਿਦਿਆਰਥਣਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਸਕੂਲ ਦੇ ਰਸਤਿਆਂ ਉੱਤੇ ਮੁਫ਼ਤ ਬੱਸ ਸਫ਼ਰ ਦੇਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ, ਤਾਂ ਜੋ ਘੱਟ ਕੁੜੀਆਂ ਵਿਚਾਲੇ ਪੜ੍ਹਾਈ ਛੱਡਣ।",
    ),
    assumptions: [
      {
        text: t(
          "The cost of travel is one of the reasons why some girls leave school.",
          "यात्रा का ख़र्च उन कारणों में से एक है जिनसे कुछ लड़कियाँ स्कूल छोड़ देती हैं।",
          "ਸਫ਼ਰ ਦਾ ਖ਼ਰਚਾ ਉਨ੍ਹਾਂ ਕਾਰਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ ਜਿਨ੍ਹਾਂ ਕਰਕੇ ਕੁਝ ਕੁੜੀਆਂ ਸਕੂਲ ਛੱਡ ਦਿੰਦੀਆਂ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "Free travel can make fewer girls leave school only if the cost of travel is one of the things pushing them out.",
          "मुफ़्त यात्रा से पढ़ाई छोड़ने वाली लड़कियाँ तभी घटेंगी जब यात्रा का ख़र्च उनके स्कूल छोड़ने का एक कारण हो।",
          "ਮੁਫ਼ਤ ਸਫ਼ਰ ਨਾਲ ਪੜ੍ਹਾਈ ਛੱਡਣ ਵਾਲੀਆਂ ਕੁੜੀਆਂ ਤਾਂ ਹੀ ਘਟਣਗੀਆਂ ਜੇ ਸਫ਼ਰ ਦਾ ਖ਼ਰਚਾ ਉਨ੍ਹਾਂ ਦੇ ਸਕੂਲ ਛੱਡਣ ਦਾ ਇੱਕ ਕਾਰਨ ਹੋਵੇ।",
        ),
      },
      {
        text: t(
          "Buses run on the routes that girl students take to their schools.",
          "छात्राओं के स्कूल जाने वाले रास्तों पर बसें चलती हैं।",
          "ਵਿਦਿਆਰਥਣਾਂ ਦੇ ਸਕੂਲ ਜਾਣ ਵਾਲੇ ਰਸਤਿਆਂ ਉੱਤੇ ਬੱਸਾਂ ਚੱਲਦੀਆਂ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "Free bus travel is of no use to students if no buses run on their school routes.",
          "यदि स्कूल के रास्तों पर बसें ही न चलें, तो मुफ़्त बस यात्रा का छात्राओं को कोई लाभ नहीं।",
          "ਜੇ ਸਕੂਲ ਦੇ ਰਸਤਿਆਂ ਉੱਤੇ ਬੱਸਾਂ ਹੀ ਨਾ ਚੱਲਣ, ਤਾਂ ਮੁਫ਼ਤ ਬੱਸ ਸਫ਼ਰ ਦਾ ਵਿਦਿਆਰਥਣਾਂ ਨੂੰ ਕੋਈ ਲਾਭ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The cost of travel is the main reason why girls leave school.",
          "यात्रा का ख़र्च ही लड़कियों के स्कूल छोड़ने का मुख्य कारण है।",
          "ਸਫ਼ਰ ਦਾ ਖ਼ਰਚਾ ਹੀ ਕੁੜੀਆਂ ਦੇ ਸਕੂਲ ਛੱਡਣ ਦਾ ਮੁੱਖ ਕਾਰਨ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The decision needs travel cost to be one reason, not the biggest one; 'main reason' claims more than needed.",
          "निर्णय के लिए यात्रा का ख़र्च एक कारण होना काफ़ी है, सबसे बड़ा होना ज़रूरी नहीं; 'मुख्य कारण' ज़रूरत से ज़्यादा दावा है।",
          "ਫ਼ੈਸਲੇ ਲਈ ਸਫ਼ਰ ਦਾ ਖ਼ਰਚਾ ਇੱਕ ਕਾਰਨ ਹੋਣਾ ਕਾਫ਼ੀ ਹੈ, ਸਭ ਤੋਂ ਵੱਡਾ ਹੋਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ; 'ਮੁੱਖ ਕਾਰਨ' ਲੋੜ ਤੋਂ ਵੱਧ ਦਾਅਵਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every girl student in Haryana will now complete Class 12.",
          "अब हरियाणा की हर छात्रा 12वीं कक्षा पूरी करेगी।",
          "ਹੁਣ ਹਰਿਆਣਾ ਦੀ ਹਰ ਵਿਦਿਆਰਥਣ 12ਵੀਂ ਜਮਾਤ ਪੂਰੀ ਕਰੇਗੀ।",
        ),
        implicit: false,
        why: t(
          "The aim is only that 'fewer' girls leave their studies; expecting every girl to finish is an extreme result, not an assumption.",
          "उद्देश्य केवल इतना है कि 'कम' लड़कियाँ पढ़ाई छोड़ें; हर लड़की के पढ़ाई पूरी करने की बात बढ़ा-चढ़ाकर कहा गया परिणाम है, पूर्वधारणा नहीं।",
          "ਮਕਸਦ ਸਿਰਫ਼ ਇੰਨਾ ਹੈ ਕਿ 'ਘੱਟ' ਕੁੜੀਆਂ ਪੜ੍ਹਾਈ ਛੱਡਣ; ਹਰ ਕੁੜੀ ਦੇ ਪੜ੍ਹਾਈ ਪੂਰੀ ਕਰਨ ਦੀ ਗੱਲ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਿਹਾ ਨਤੀਜਾ ਹੈ, ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* STA-QL-008 requests, letters and personal decisions                */
  /* ------------------------------------------------------------------ */
  {
    id: "STA2-QL008-EDUCATION-LOAN",
    ql: "STA-QL-008",
    difficulty: "EASY",
    statement: t(
      "Raman has applied to his bank for an education loan of 4 lakh rupees to study nursing.",
      "रमन ने नर्सिंग की पढ़ाई के लिए अपने बैंक में 4 लाख रुपये के शिक्षा ऋण के लिए आवेदन किया है।",
      "ਰਮਨ ਨੇ ਨਰਸਿੰਗ ਦੀ ਪੜ੍ਹਾਈ ਲਈ ਆਪਣੇ ਬੈਂਕ ਵਿੱਚ 4 ਲੱਖ ਰੁਪਏ ਦੇ ਸਿੱਖਿਆ ਕਰਜ਼ੇ ਲਈ ਅਰਜ਼ੀ ਦਿੱਤੀ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "The bank may give education loans to students like Raman.",
          "बैंक रमन जैसे विद्यार्थियों को शिक्षा ऋण दे सकता है।",
          "ਬੈਂਕ ਰਮਨ ਵਰਗੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਸਿੱਖਿਆ ਕਰਜ਼ਾ ਦੇ ਸਕਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "Raman would not apply to the bank if he believed it could never give him such a loan.",
          "यदि रमन मानता कि बैंक उसे ऐसा ऋण कभी नहीं दे सकता, तो वह आवेदन ही नहीं करता।",
          "ਜੇ ਰਮਨ ਮੰਨਦਾ ਕਿ ਬੈਂਕ ਉਸ ਨੂੰ ਅਜਿਹਾ ਕਰਜ਼ਾ ਕਦੇ ਨਹੀਂ ਦੇ ਸਕਦਾ, ਤਾਂ ਉਹ ਅਰਜ਼ੀ ਹੀ ਨਾ ਦਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "Raman needs money to pay for his nursing course.",
          "रमन को अपने नर्सिंग पाठ्यक्रम का ख़र्च उठाने के लिए पैसों की ज़रूरत है।",
          "ਰਮਨ ਨੂੰ ਆਪਣੇ ਨਰਸਿੰਗ ਕੋਰਸ ਦਾ ਖ਼ਰਚਾ ਚੁੱਕਣ ਲਈ ਪੈਸਿਆਂ ਦੀ ਲੋੜ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If Raman already had enough money for the course, he would have no reason to ask for a loan.",
          "यदि रमन के पास पढ़ाई के लिए पहले से पूरे पैसे होते, तो उसे ऋण माँगने का कोई कारण नहीं होता।",
          "ਜੇ ਰਮਨ ਕੋਲ ਪੜ੍ਹਾਈ ਲਈ ਪਹਿਲਾਂ ਹੀ ਪੂਰੇ ਪੈਸੇ ਹੁੰਦੇ, ਤਾਂ ਉਸ ਕੋਲ ਕਰਜ਼ਾ ਮੰਗਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਾ ਹੁੰਦਾ।",
        ),
      },
      {
        text: t(
          "The bank will certainly approve Raman's loan.",
          "बैंक रमन का ऋण निश्चित रूप से मंज़ूर करेगा।",
          "ਬੈਂਕ ਰਮਨ ਦਾ ਕਰਜ਼ਾ ਜ਼ਰੂਰ ਮਨਜ਼ੂਰ ਕਰੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "Applying only shows that Raman hopes to get the loan; approval is not certain.",
          "आवेदन से केवल इतना पता चलता है कि रमन को ऋण मिलने की उम्मीद है; मंज़ूरी पक्की नहीं है।",
          "ਅਰਜ਼ੀ ਤੋਂ ਸਿਰਫ਼ ਇੰਨਾ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਰਮਨ ਨੂੰ ਕਰਜ਼ਾ ਮਿਲਣ ਦੀ ਉਮੀਦ ਹੈ; ਮਨਜ਼ੂਰੀ ਪੱਕੀ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Nursing is the best-paid job in the country.",
          "नर्सिंग देश की सबसे ज़्यादा वेतन वाली नौकरी है।",
          "ਨਰਸਿੰਗ ਦੇਸ਼ ਦੀ ਸਭ ਤੋਂ ਵੱਧ ਤਨਖ਼ਾਹ ਵਾਲੀ ਨੌਕਰੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Raman's reason for choosing nursing is not given, and 'best-paid' is an extreme comparison.",
          "रमन ने नर्सिंग क्यों चुनी, यह नहीं बताया गया, और 'सबसे ज़्यादा वेतन' बढ़ा-चढ़ाकर की गई तुलना है।",
          "ਰਮਨ ਨੇ ਨਰਸਿੰਗ ਕਿਉਂ ਚੁਣੀ, ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ, ਅਤੇ 'ਸਭ ਤੋਂ ਵੱਧ ਤਨਖ਼ਾਹ' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤੀ ਤੁਲਨਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL008-LEAVE-LETTER",
    ql: "STA-QL-008",
    difficulty: "EASY",
    statement: t(
      "Anjali, a Class 10 student, wrote to her principal requesting three days' leave to attend her sister's wedding.",
      "दसवीं कक्षा की छात्रा अंजलि ने अपनी बहन की शादी में शामिल होने के लिए प्रधानाचार्य को पत्र लिखकर तीन दिन की छुट्टी माँगी।",
      "ਦਸਵੀਂ ਜਮਾਤ ਦੀ ਵਿਦਿਆਰਥਣ ਅੰਜਲੀ ਨੇ ਆਪਣੀ ਭੈਣ ਦੇ ਵਿਆਹ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਪ੍ਰਿੰਸੀਪਲ ਨੂੰ ਚਿੱਠੀ ਲਿਖ ਕੇ ਤਿੰਨ ਦਿਨਾਂ ਦੀ ਛੁੱਟੀ ਮੰਗੀ।",
    ),
    assumptions: [
      {
        text: t(
          "The principal has the authority to grant leave to students.",
          "प्रधानाचार्य को विद्यार्थियों को छुट्टी देने का अधिकार है।",
          "ਪ੍ਰਿੰਸੀਪਲ ਨੂੰ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਛੁੱਟੀ ਦੇਣ ਦਾ ਅਧਿਕਾਰ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "Anjali writes to the principal only because she takes it for granted that the principal can allow the leave.",
          "अंजलि प्रधानाचार्य को इसीलिए लिखती है क्योंकि वह मानकर चलती है कि प्रधानाचार्य छुट्टी दे सकते हैं।",
          "ਅੰਜਲੀ ਪ੍ਰਿੰਸੀਪਲ ਨੂੰ ਇਸੇ ਲਈ ਲਿਖਦੀ ਹੈ ਕਿਉਂਕਿ ਉਹ ਮੰਨ ਕੇ ਚੱਲਦੀ ਹੈ ਕਿ ਪ੍ਰਿੰਸੀਪਲ ਛੁੱਟੀ ਦੇ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "The principal will surely grant Anjali the leave.",
          "प्रधानाचार्य अंजलि को छुट्टी ज़रूर दे देंगे।",
          "ਪ੍ਰਿੰਸੀਪਲ ਅੰਜਲੀ ਨੂੰ ਛੁੱਟੀ ਜ਼ਰੂਰ ਦੇ ਦੇਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "A request only hopes for approval; Anjali cannot be sure that it will be granted.",
          "अनुरोध में केवल मंज़ूरी की उम्मीद होती है; अंजलि पक्का नहीं मान सकती कि छुट्टी मिल ही जाएगी।",
          "ਬੇਨਤੀ ਵਿੱਚ ਸਿਰਫ਼ ਮਨਜ਼ੂਰੀ ਦੀ ਉਮੀਦ ਹੁੰਦੀ ਹੈ; ਅੰਜਲੀ ਪੱਕਾ ਨਹੀਂ ਮੰਨ ਸਕਦੀ ਕਿ ਛੁੱਟੀ ਮਿਲ ਹੀ ਜਾਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Anjali does not like going to school.",
          "अंजलि को स्कूल जाना पसंद नहीं है।",
          "ਅੰਜਲੀ ਨੂੰ ਸਕੂਲ ਜਾਣਾ ਪਸੰਦ ਨਹੀਂ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The letter gives the wedding as the reason; dislike of school is an unrelated motive.",
          "पत्र में कारण शादी बताया गया है; स्कूल से अरुचि का इससे कोई संबंध नहीं।",
          "ਚਿੱਠੀ ਵਿੱਚ ਕਾਰਨ ਵਿਆਹ ਦੱਸਿਆ ਗਿਆ ਹੈ; ਸਕੂਲ ਤੋਂ ਅਰੁਚੀ ਦਾ ਇਸ ਨਾਲ ਕੋਈ ਸਬੰਧ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Weddings in Anjali's family always last three days.",
          "अंजलि के परिवार में शादियाँ हमेशा तीन दिन चलती हैं।",
          "ਅੰਜਲੀ ਦੇ ਪਰਿਵਾਰ ਵਿੱਚ ਵਿਆਹ ਹਮੇਸ਼ਾ ਤਿੰਨ ਦਿਨ ਚੱਲਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The letter is about one wedding only; nothing is said about other weddings, and 'always' is an extreme word.",
          "पत्र केवल एक शादी के बारे में है; दूसरी शादियों के बारे में कुछ नहीं कहा गया, और 'हमेशा' बढ़ा-चढ़ाकर कहा गया शब्द है।",
          "ਚਿੱਠੀ ਸਿਰਫ਼ ਇੱਕ ਵਿਆਹ ਬਾਰੇ ਹੈ; ਹੋਰ ਵਿਆਹਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ, ਅਤੇ 'ਹਮੇਸ਼ਾ' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਿਹਾ ਸ਼ਬਦ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL008-TRAIN-NOT-BUS",
    ql: "STA-QL-008",
    difficulty: "EASY",
    statement: t(
      "Meena has decided to go from Ambala to Delhi by train instead of by bus for her job interview.",
      "मीना ने नौकरी के साक्षात्कार के लिए अंबाला से दिल्ली बस के बजाय रेलगाड़ी से जाने का निर्णय लिया है।",
      "ਮੀਨਾ ਨੇ ਨੌਕਰੀ ਦੀ ਇੰਟਰਵਿਊ ਲਈ ਅੰਬਾਲਾ ਤੋਂ ਦਿੱਲੀ ਬੱਸ ਦੀ ਥਾਂ ਰੇਲ ਗੱਡੀ ਰਾਹੀਂ ਜਾਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "There is a train that Meena can take from Ambala to Delhi.",
          "अंबाला से दिल्ली के लिए ऐसी रेलगाड़ी है जिससे मीना जा सकती है।",
          "ਅੰਬਾਲਾ ਤੋਂ ਦਿੱਲੀ ਲਈ ਅਜਿਹੀ ਰੇਲ ਗੱਡੀ ਹੈ ਜਿਸ ਰਾਹੀਂ ਮੀਨਾ ਜਾ ਸਕਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "Meena could not plan to go by train if no train were available for this journey.",
          "यदि इस यात्रा के लिए कोई रेलगाड़ी ही न हो, तो मीना रेलगाड़ी से जाने की योजना नहीं बना सकती।",
          "ਜੇ ਇਸ ਸਫ਼ਰ ਲਈ ਕੋਈ ਰੇਲ ਗੱਡੀ ਹੀ ਨਾ ਹੋਵੇ, ਤਾਂ ਮੀਨਾ ਰੇਲ ਗੱਡੀ ਰਾਹੀਂ ਜਾਣ ਦੀ ਯੋਜਨਾ ਨਹੀਂ ਬਣਾ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "Meena finds the train more suitable than the bus for this journey.",
          "मीना को इस यात्रा के लिए बस से ज़्यादा रेलगाड़ी उपयुक्त लगती है।",
          "ਮੀਨਾ ਨੂੰ ਇਸ ਸਫ਼ਰ ਲਈ ਬੱਸ ਨਾਲੋਂ ਰੇਲ ਗੱਡੀ ਵੱਧ ਢੁਕਵੀਂ ਲੱਗਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "People choose one way of travel over another only when they find it better for their need.",
          "लोग एक साधन को दूसरे पर तभी चुनते हैं जब वह उनकी ज़रूरत के लिए बेहतर लगे।",
          "ਲੋਕ ਇੱਕ ਸਾਧਨ ਨੂੰ ਦੂਜੇ ਉੱਤੇ ਤਾਂ ਹੀ ਚੁਣਦੇ ਹਨ ਜਦੋਂ ਉਹ ਉਨ੍ਹਾਂ ਦੀ ਲੋੜ ਲਈ ਬਿਹਤਰ ਲੱਗੇ।",
        ),
      },
      {
        text: t(
          "Buses from Ambala to Delhi have stopped running.",
          "अंबाला से दिल्ली की बसें चलनी बंद हो गई हैं।",
          "ਅੰਬਾਲਾ ਤੋਂ ਦਿੱਲੀ ਦੀਆਂ ਬੱਸਾਂ ਚੱਲਣੀਆਂ ਬੰਦ ਹੋ ਗਈਆਂ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "She chose the train 'instead of the bus', which shows the bus was also an option; nothing says buses have stopped.",
          "उसने 'बस के बजाय' रेलगाड़ी चुनी, यानी बस भी एक विकल्प थी; बसें बंद होने की कोई बात नहीं कही गई।",
          "ਉਸ ਨੇ 'ਬੱਸ ਦੀ ਥਾਂ' ਰੇਲ ਗੱਡੀ ਚੁਣੀ, ਭਾਵ ਬੱਸ ਵੀ ਇੱਕ ਵਿਕਲਪ ਸੀ; ਬੱਸਾਂ ਬੰਦ ਹੋਣ ਦੀ ਕੋਈ ਗੱਲ ਨਹੀਂ ਕਹੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "Trains are always faster than buses on every route.",
          "हर रास्ते पर रेलगाड़ियाँ हमेशा बसों से तेज़ चलती हैं।",
          "ਹਰ ਰਸਤੇ ਉੱਤੇ ਰੇਲ ਗੱਡੀਆਂ ਹਮੇਸ਼ਾ ਬੱਸਾਂ ਨਾਲੋਂ ਤੇਜ਼ ਚੱਲਦੀਆਂ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "Meena's choice is about one journey only; 'always' and 'every route' make an extreme comparison.",
          "मीना का फ़ैसला केवल एक यात्रा के बारे में है; 'हमेशा' और 'हर रास्ते' वाली तुलना बढ़ा-चढ़ाकर की गई है।",
          "ਮੀਨਾ ਦਾ ਫ਼ੈਸਲਾ ਸਿਰਫ਼ ਇੱਕ ਸਫ਼ਰ ਬਾਰੇ ਹੈ; 'ਹਮੇਸ਼ਾ' ਅਤੇ 'ਹਰ ਰਸਤੇ' ਵਾਲੀ ਤੁਲਨਾ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤੀ ਗਈ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL008-STREETLIGHTS-LETTER",
    ql: "STA-QL-008",
    difficulty: "MEDIUM",
    statement: t(
      "The residents of Sector 12 in Mohali have written to the Municipal Commissioner requesting that the broken streetlights in their area be repaired before winter.",
      "मोहाली के सेक्टर 12 के निवासियों ने नगर आयुक्त को पत्र लिखकर अनुरोध किया है कि उनके क्षेत्र की ख़राब सड़क बत्तियाँ सर्दियों से पहले ठीक करवाई जाएँ।",
      "ਮੁਹਾਲੀ ਦੇ ਸੈਕਟਰ 12 ਦੇ ਵਸਨੀਕਾਂ ਨੇ ਨਗਰ ਕਮਿਸ਼ਨਰ ਨੂੰ ਚਿੱਠੀ ਲਿਖ ਕੇ ਬੇਨਤੀ ਕੀਤੀ ਹੈ ਕਿ ਉਨ੍ਹਾਂ ਦੇ ਇਲਾਕੇ ਦੀਆਂ ਖ਼ਰਾਬ ਸੜਕੀ ਬੱਤੀਆਂ ਸਰਦੀਆਂ ਤੋਂ ਪਹਿਲਾਂ ਠੀਕ ਕਰਵਾਈਆਂ ਜਾਣ।",
    ),
    assumptions: [
      {
        text: t(
          "The Municipal Commissioner's office can get the streetlights repaired.",
          "नगर आयुक्त का कार्यालय सड़क बत्तियाँ ठीक करवा सकता है।",
          "ਨਗਰ ਕਮਿਸ਼ਨਰ ਦਾ ਦਫ਼ਤਰ ਸੜਕੀ ਬੱਤੀਆਂ ਠੀਕ ਕਰਵਾ ਸਕਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "Writing to the Commissioner would be useless if that office could do nothing about streetlights.",
          "यदि वह कार्यालय सड़क बत्तियों के बारे में कुछ न कर सकता, तो आयुक्त को लिखना बेकार होता।",
          "ਜੇ ਉਹ ਦਫ਼ਤਰ ਸੜਕੀ ਬੱਤੀਆਂ ਬਾਰੇ ਕੁਝ ਨਾ ਕਰ ਸਕਦਾ, ਤਾਂ ਕਮਿਸ਼ਨਰ ਨੂੰ ਲਿਖਣਾ ਬੇਕਾਰ ਹੁੰਦਾ।",
        ),
      },
      {
        text: t(
          "The residents believe that their request may be accepted.",
          "निवासियों को लगता है कि उनका अनुरोध माना जा सकता है।",
          "ਵਸਨੀਕਾਂ ਨੂੰ ਲੱਗਦਾ ਹੈ ਕਿ ਉਨ੍ਹਾਂ ਦੀ ਬੇਨਤੀ ਮੰਨੀ ਜਾ ਸਕਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "People make a written request only when they think it has some chance of being accepted.",
          "लोग लिखित अनुरोध तभी करते हैं जब उन्हें लगे कि उसके माने जाने की कुछ संभावना है।",
          "ਲੋਕ ਲਿਖਤੀ ਬੇਨਤੀ ਤਾਂ ਹੀ ਕਰਦੇ ਹਨ ਜਦੋਂ ਉਨ੍ਹਾਂ ਨੂੰ ਲੱਗੇ ਕਿ ਉਸ ਦੇ ਮੰਨੇ ਜਾਣ ਦੀ ਕੁਝ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The streetlights were broken by a storm.",
          "सड़क बत्तियाँ किसी आँधी से टूटी थीं।",
          "ਸੜਕੀ ਬੱਤੀਆਂ ਕਿਸੇ ਹਨੇਰੀ ਨਾਲ ਟੁੱਟੀਆਂ ਸਨ।",
        ),
        implicit: false,
        why: t(
          "The letter does not say how the lights broke; the storm is a guess added from outside.",
          "पत्र में यह नहीं लिखा कि बत्तियाँ कैसे टूटीं; आँधी वाली बात बाहर से जोड़ा गया अनुमान है।",
          "ਚਿੱਠੀ ਵਿੱਚ ਇਹ ਨਹੀਂ ਲਿਖਿਆ ਕਿ ਬੱਤੀਆਂ ਕਿਵੇਂ ਟੁੱਟੀਆਂ; ਹਨੇਰੀ ਵਾਲੀ ਗੱਲ ਬਾਹਰੋਂ ਜੋੜਿਆ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Only the Municipal Commissioner can repair streetlights in the city.",
          "शहर में केवल नगर आयुक्त ही सड़क बत्तियाँ ठीक करवा सकता है।",
          "ਸ਼ਹਿਰ ਵਿੱਚ ਸਿਰਫ਼ ਨਗਰ ਕਮਿਸ਼ਨਰ ਹੀ ਸੜਕੀ ਬੱਤੀਆਂ ਠੀਕ ਕਰਵਾ ਸਕਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The residents think the Commissioner can help, not that no one else can; 'only' is an extreme word.",
          "निवासी मानते हैं कि आयुक्त मदद कर सकता है, यह नहीं कि कोई और नहीं कर सकता; 'केवल' बढ़ा-चढ़ाकर कहा गया शब्द है।",
          "ਵਸਨੀਕ ਮੰਨਦੇ ਹਨ ਕਿ ਕਮਿਸ਼ਨਰ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ, ਇਹ ਨਹੀਂ ਕਿ ਕੋਈ ਹੋਰ ਨਹੀਂ ਕਰ ਸਕਦਾ; 'ਸਿਰਫ਼' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਿਹਾ ਸ਼ਬਦ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL008-SEED-DRILL-SUBSIDY",
    ql: "STA-QL-008",
    difficulty: "MEDIUM",
    statement: t(
      "Harpreet, a farmer from Sangrur, has applied to the agriculture department for a subsidy to buy a seed drill.",
      "संगरूर के किसान हरप्रीत ने बीज बोने की मशीन ख़रीदने के लिए कृषि विभाग में अनुदान के लिए आवेदन किया है।",
      "ਸੰਗਰੂਰ ਦੇ ਕਿਸਾਨ ਹਰਪ੍ਰੀਤ ਨੇ ਬੀਜ ਬੀਜਣ ਵਾਲੀ ਮਸ਼ੀਨ ਖ਼ਰੀਦਣ ਲਈ ਖੇਤੀਬਾੜੀ ਵਿਭਾਗ ਕੋਲ ਸਬਸਿਡੀ ਲਈ ਅਰਜ਼ੀ ਦਿੱਤੀ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "The agriculture department may give a subsidy for buying such a machine.",
          "कृषि विभाग ऐसी मशीन ख़रीदने के लिए अनुदान दे सकता है।",
          "ਖੇਤੀਬਾੜੀ ਵਿਭਾਗ ਅਜਿਹੀ ਮਸ਼ੀਨ ਖ਼ਰੀਦਣ ਲਈ ਸਬਸਿਡੀ ਦੇ ਸਕਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "Harpreet would not apply if the department could never give a subsidy for such a machine.",
          "यदि विभाग ऐसी मशीन पर कभी अनुदान दे ही न सकता, तो हरप्रीत आवेदन नहीं करता।",
          "ਜੇ ਵਿਭਾਗ ਅਜਿਹੀ ਮਸ਼ੀਨ ਉੱਤੇ ਕਦੇ ਸਬਸਿਡੀ ਦੇ ਹੀ ਨਾ ਸਕਦਾ, ਤਾਂ ਹਰਪ੍ਰੀਤ ਅਰਜ਼ੀ ਨਾ ਦਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "The subsidy would make it easier for Harpreet to buy the seed drill.",
          "अनुदान से हरप्रीत के लिए बीज बोने की मशीन ख़रीदना आसान हो जाएगा।",
          "ਸਬਸਿਡੀ ਨਾਲ ਹਰਪ੍ਰੀਤ ਲਈ ਬੀਜ ਬੀਜਣ ਵਾਲੀ ਮਸ਼ੀਨ ਖ਼ਰੀਦਣੀ ਸੌਖੀ ਹੋ ਜਾਵੇਗੀ।",
        ),
        implicit: true,
        why: t(
          "If the subsidy did not help him buy the machine, Harpreet would have no reason to apply for it.",
          "यदि अनुदान से मशीन ख़रीदने में कोई मदद न मिले, तो हरप्रीत के पास आवेदन करने का कोई कारण नहीं होगा।",
          "ਜੇ ਸਬਸਿਡੀ ਨਾਲ ਮਸ਼ੀਨ ਖ਼ਰੀਦਣ ਵਿੱਚ ਕੋਈ ਮਦਦ ਨਾ ਮਿਲੇ, ਤਾਂ ਹਰਪ੍ਰੀਤ ਕੋਲ ਅਰਜ਼ੀ ਦੇਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Harpreet cannot buy the seed drill at all without the subsidy.",
          "हरप्रीत अनुदान के बिना बीज बोने की मशीन बिल्कुल नहीं ख़रीद सकता।",
          "ਹਰਪ੍ਰੀਤ ਸਬਸਿਡੀ ਤੋਂ ਬਿਨਾਂ ਬੀਜ ਬੀਜਣ ਵਾਲੀ ਮਸ਼ੀਨ ਬਿਲਕੁਲ ਨਹੀਂ ਖ਼ਰੀਦ ਸਕਦਾ।",
        ),
        implicit: false,
        why: t(
          "He wants help with the cost, but he may still be able to manage without it; 'cannot at all' goes too far.",
          "वह ख़र्च में मदद चाहता है, पर हो सकता है वह उसके बिना भी मशीन ले सके; 'बिल्कुल नहीं' बहुत आगे की बात है।",
          "ਉਹ ਖ਼ਰਚੇ ਵਿੱਚ ਮਦਦ ਚਾਹੁੰਦਾ ਹੈ, ਪਰ ਹੋ ਸਕਦਾ ਹੈ ਉਹ ਇਸ ਤੋਂ ਬਿਨਾਂ ਵੀ ਮਸ਼ੀਨ ਲੈ ਸਕੇ; 'ਬਿਲਕੁਲ ਨਹੀਂ' ਬਹੁਤ ਅੱਗੇ ਦੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every farmer in Sangrur has applied for this subsidy.",
          "संगरूर के हर किसान ने इस अनुदान के लिए आवेदन किया है।",
          "ਸੰਗਰੂਰ ਦੇ ਹਰ ਕਿਸਾਨ ਨੇ ਇਸ ਸਬਸਿਡੀ ਲਈ ਅਰਜ਼ੀ ਦਿੱਤੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The statement is about Harpreet's application alone; what every other farmer has done is not needed.",
          "कथन केवल हरप्रीत के आवेदन के बारे में है; बाक़ी हर किसान ने क्या किया, यह ज़रूरी नहीं।",
          "ਕਥਨ ਸਿਰਫ਼ ਹਰਪ੍ਰੀਤ ਦੀ ਅਰਜ਼ੀ ਬਾਰੇ ਹੈ; ਬਾਕੀ ਹਰ ਕਿਸਾਨ ਨੇ ਕੀ ਕੀਤਾ, ਇਹ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL008-TRANSFER-REQUEST",
    ql: "STA-QL-008",
    difficulty: "MEDIUM",
    statement: t(
      "Rohit, a clerk posted at a bank branch in Fazilka, has requested a transfer to Jalandhar so that he can look after his ageing parents.",
      "फ़ाज़िल्का की एक बैंक शाखा में तैनात लिपिक रोहित ने जालंधर तबादले का अनुरोध किया है, ताकि वह अपने बूढ़े माता-पिता की देखभाल कर सके।",
      "ਫ਼ਾਜ਼ਿਲਕਾ ਦੀ ਇੱਕ ਬੈਂਕ ਸ਼ਾਖਾ ਵਿੱਚ ਤਾਇਨਾਤ ਕਲਰਕ ਰੋਹਿਤ ਨੇ ਜਲੰਧਰ ਬਦਲੀ ਦੀ ਬੇਨਤੀ ਕੀਤੀ ਹੈ, ਤਾਂ ਜੋ ਉਹ ਆਪਣੇ ਬਜ਼ੁਰਗ ਮਾਪਿਆਂ ਦੀ ਦੇਖਭਾਲ ਕਰ ਸਕੇ।",
    ),
    assumptions: [
      {
        text: t(
          "The bank can transfer its staff from one branch to another.",
          "बैंक अपने कर्मचारियों का एक शाखा से दूसरी शाखा में तबादला कर सकता है।",
          "ਬੈਂਕ ਆਪਣੇ ਮੁਲਾਜ਼ਮਾਂ ਦੀ ਇੱਕ ਸ਼ਾਖਾ ਤੋਂ ਦੂਜੀ ਸ਼ਾਖਾ ਵਿੱਚ ਬਦਲੀ ਕਰ ਸਕਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "Asking for a transfer makes sense only if the bank is able to move staff between branches.",
          "तबादले का अनुरोध तभी समझ में आता है जब बैंक कर्मचारियों को एक शाखा से दूसरी में भेज सकता हो।",
          "ਬਦਲੀ ਦੀ ਬੇਨਤੀ ਤਾਂ ਹੀ ਸਮਝ ਆਉਂਦੀ ਹੈ ਜੇ ਬੈਂਕ ਮੁਲਾਜ਼ਮਾਂ ਨੂੰ ਇੱਕ ਸ਼ਾਖਾ ਤੋਂ ਦੂਜੀ ਵਿੱਚ ਭੇਜ ਸਕਦਾ ਹੋਵੇ।",
        ),
      },
      {
        text: t(
          "A posting in Jalandhar will let Rohit stay close to his parents.",
          "जालंधर में तैनाती से रोहित अपने माता-पिता के पास रह सकेगा।",
          "ਜਲੰਧਰ ਵਿੱਚ ਤਾਇਨਾਤੀ ਨਾਲ ਰੋਹਿਤ ਆਪਣੇ ਮਾਪਿਆਂ ਦੇ ਨੇੜੇ ਰਹਿ ਸਕੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "He asks for Jalandhar so that he can look after his parents; this makes sense only if a posting there keeps him close to them.",
          "वह माता-पिता की देखभाल के लिए जालंधर माँग रहा है; यह तभी ठीक है जब वहाँ तैनाती से वह उनके पास रह सके।",
          "ਉਹ ਮਾਪਿਆਂ ਦੀ ਦੇਖਭਾਲ ਲਈ ਜਲੰਧਰ ਮੰਗ ਰਿਹਾ ਹੈ; ਇਹ ਤਾਂ ਹੀ ਠੀਕ ਹੈ ਜੇ ਉੱਥੇ ਤਾਇਨਾਤੀ ਨਾਲ ਉਹ ਉਨ੍ਹਾਂ ਦੇ ਨੇੜੇ ਰਹਿ ਸਕੇ।",
        ),
      },
      {
        text: t(
          "The bank will transfer Rohit within a month.",
          "बैंक एक महीने के भीतर रोहित का तबादला कर देगा।",
          "ਬੈਂਕ ਇੱਕ ਮਹੀਨੇ ਦੇ ਅੰਦਰ ਰੋਹਿਤ ਦੀ ਬਦਲੀ ਕਰ ਦੇਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "A request may or may not be granted, and the statement gives no time limit at all.",
          "अनुरोध माना भी जा सकता है और नहीं भी, और कथन में कोई समय सीमा नहीं दी गई।",
          "ਬੇਨਤੀ ਮੰਨੀ ਵੀ ਜਾ ਸਕਦੀ ਹੈ ਅਤੇ ਨਹੀਂ ਵੀ, ਅਤੇ ਕਥਨ ਵਿੱਚ ਕੋਈ ਸਮਾਂ ਸੀਮਾ ਨਹੀਂ ਦਿੱਤੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "Rohit does not get along with his colleagues in Fazilka.",
          "रोहित की फ़ाज़िल्का में अपने साथियों से नहीं बनती।",
          "ਰੋਹਿਤ ਦੀ ਫ਼ਾਜ਼ਿਲਕਾ ਵਿੱਚ ਆਪਣੇ ਸਾਥੀਆਂ ਨਾਲ ਨਹੀਂ ਬਣਦੀ।",
        ),
        implicit: false,
        why: t(
          "The only reason given is the care of his parents; trouble with colleagues is an unrelated motive.",
          "बताया गया एकमात्र कारण माता-पिता की देखभाल है; साथियों से अनबन का इससे कोई संबंध नहीं।",
          "ਦੱਸਿਆ ਗਿਆ ਇੱਕੋ-ਇੱਕ ਕਾਰਨ ਮਾਪਿਆਂ ਦੀ ਦੇਖਭਾਲ ਹੈ; ਸਾਥੀਆਂ ਨਾਲ ਅਣਬਣ ਦਾ ਇਸ ਨਾਲ ਕੋਈ ਸਬੰਧ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL008-EVENING-COACHING",
    ql: "STA-QL-008",
    difficulty: "MEDIUM",
    statement: t(
      "Kavita has decided to join the evening classes of a coaching centre in Patiala so that she can keep her day job while preparing for the bank exam.",
      "कविता ने पटियाला के एक कोचिंग केंद्र की शाम की कक्षाओं में दाख़िला लेने का निर्णय लिया है, ताकि बैंक परीक्षा की तैयारी करते हुए वह अपनी दिन की नौकरी भी जारी रख सके।",
      "ਕਵਿਤਾ ਨੇ ਪਟਿਆਲਾ ਦੇ ਇੱਕ ਕੋਚਿੰਗ ਕੇਂਦਰ ਦੀਆਂ ਸ਼ਾਮ ਦੀਆਂ ਕਲਾਸਾਂ ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ, ਤਾਂ ਜੋ ਬੈਂਕ ਪ੍ਰੀਖਿਆ ਦੀ ਤਿਆਰੀ ਕਰਦਿਆਂ ਉਹ ਆਪਣੀ ਦਿਨ ਦੀ ਨੌਕਰੀ ਵੀ ਜਾਰੀ ਰੱਖ ਸਕੇ।",
    ),
    assumptions: [
      {
        text: t(
          "The evening classes will not clash with Kavita's working hours.",
          "शाम की कक्षाओं का समय कविता की नौकरी के समय से नहीं टकराएगा।",
          "ਸ਼ਾਮ ਦੀਆਂ ਕਲਾਸਾਂ ਦਾ ਸਮਾਂ ਕਵਿਤਾ ਦੀ ਨੌਕਰੀ ਦੇ ਸਮੇਂ ਨਾਲ ਨਹੀਂ ਟਕਰਾਏਗਾ।",
        ),
        implicit: true,
        why: t(
          "She picked evening classes to keep her day job; if they clashed with her job hours, the choice would not serve her need.",
          "उसने नौकरी जारी रखने के लिए शाम की कक्षाएँ चुनीं; यदि वे नौकरी के समय से टकराएँ, तो यह चुनाव उसके काम का नहीं रहेगा।",
          "ਉਸ ਨੇ ਨੌਕਰੀ ਜਾਰੀ ਰੱਖਣ ਲਈ ਸ਼ਾਮ ਦੀਆਂ ਕਲਾਸਾਂ ਚੁਣੀਆਂ; ਜੇ ਉਹ ਨੌਕਰੀ ਦੇ ਸਮੇਂ ਨਾਲ ਟਕਰਾਉਣ, ਤਾਂ ਇਹ ਚੋਣ ਉਸ ਦੇ ਕੰਮ ਦੀ ਨਹੀਂ ਰਹੇਗੀ।",
        ),
      },
      {
        text: t(
          "Coaching can help Kavita prepare for the bank exam.",
          "कोचिंग से कविता को बैंक परीक्षा की तैयारी में मदद मिल सकती है।",
          "ਕੋਚਿੰਗ ਨਾਲ ਕਵਿਤਾ ਨੂੰ ਬੈਂਕ ਪ੍ਰੀਖਿਆ ਦੀ ਤਿਆਰੀ ਵਿੱਚ ਮਦਦ ਮਿਲ ਸਕਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If coaching gave no help with her preparation, Kavita would have no reason to join it.",
          "यदि कोचिंग से तैयारी में कोई मदद न मिले, तो कविता के पास उसमें दाख़िला लेने का कोई कारण नहीं होगा।",
          "ਜੇ ਕੋਚਿੰਗ ਨਾਲ ਤਿਆਰੀ ਵਿੱਚ ਕੋਈ ਮਦਦ ਨਾ ਮਿਲੇ, ਤਾਂ ਕਵਿਤਾ ਕੋਲ ਉਸ ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The morning classes at the centre are poorly taught.",
          "केंद्र की सुबह की कक्षाओं में पढ़ाई ठीक से नहीं होती।",
          "ਕੇਂਦਰ ਦੀਆਂ ਸਵੇਰ ਦੀਆਂ ਕਲਾਸਾਂ ਵਿੱਚ ਪੜ੍ਹਾਈ ਠੀਕ ਤਰ੍ਹਾਂ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
        implicit: false,
        why: t(
          "She chose the evening because of her job, not because of the quality of the morning classes.",
          "उसने नौकरी के कारण शाम का समय चुना, सुबह की कक्षाओं की गुणवत्ता के कारण नहीं।",
          "ਉਸ ਨੇ ਨੌਕਰੀ ਕਾਰਨ ਸ਼ਾਮ ਦਾ ਸਮਾਂ ਚੁਣਿਆ, ਸਵੇਰ ਦੀਆਂ ਕਲਾਸਾਂ ਦੇ ਮਿਆਰ ਕਾਰਨ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Kavita will certainly clear the bank exam.",
          "कविता बैंक परीक्षा निश्चित रूप से पास कर लेगी।",
          "ਕਵਿਤਾ ਬੈਂਕ ਪ੍ਰੀਖਿਆ ਜ਼ਰੂਰ ਪਾਸ ਕਰ ਲਵੇਗੀ।",
        ),
        implicit: false,
        why: t(
          "She is only preparing for the exam; passing it is a hoped-for result, not something she takes for granted.",
          "वह अभी केवल तैयारी कर रही है; पास होना एक उम्मीद है, कोई पक्की मानी हुई बात नहीं।",
          "ਉਹ ਅਜੇ ਸਿਰਫ਼ ਤਿਆਰੀ ਕਰ ਰਹੀ ਹੈ; ਪਾਸ ਹੋਣਾ ਇੱਕ ਉਮੀਦ ਹੈ, ਕੋਈ ਪੱਕੀ ਮੰਨੀ ਹੋਈ ਗੱਲ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL008-DIRECT-BUS-LETTER",
    ql: "STA-QL-008",
    difficulty: "HARD",
    statement: t(
      "A retired teacher from Nabha has written to the State Transport Department requesting a direct bus to PGI hospital in Chandigarh, as patients from the area now have to change two buses to reach it.",
      "नाभा के एक सेवानिवृत्त शिक्षक ने राज्य परिवहन विभाग को पत्र लिखकर चंडीगढ़ के पीजीआई अस्पताल तक सीधी बस चलाने का अनुरोध किया है, क्योंकि अभी इलाके के मरीज़ों को वहाँ पहुँचने के लिए दो बसें बदलनी पड़ती हैं।",
      "ਨਾਭਾ ਦੇ ਇੱਕ ਸੇਵਾਮੁਕਤ ਅਧਿਆਪਕ ਨੇ ਰਾਜ ਟਰਾਂਸਪੋਰਟ ਵਿਭਾਗ ਨੂੰ ਚਿੱਠੀ ਲਿਖ ਕੇ ਚੰਡੀਗੜ੍ਹ ਦੇ ਪੀਜੀਆਈ ਹਸਪਤਾਲ ਤੱਕ ਸਿੱਧੀ ਬੱਸ ਚਲਾਉਣ ਦੀ ਬੇਨਤੀ ਕੀਤੀ ਹੈ, ਕਿਉਂਕਿ ਹੁਣ ਇਲਾਕੇ ਦੇ ਮਰੀਜ਼ਾਂ ਨੂੰ ਉੱਥੇ ਪਹੁੰਚਣ ਲਈ ਦੋ ਬੱਸਾਂ ਬਦਲਣੀਆਂ ਪੈਂਦੀਆਂ ਹਨ।",
    ),
    assumptions: [
      {
        text: t(
          "Enough patients travel from the Nabha area to PGI hospital to make a direct bus worthwhile.",
          "नाभा क्षेत्र से पीजीआई अस्पताल जाने वाले मरीज़ इतने हैं कि सीधी बस चलाना उचित हो।",
          "ਨਾਭਾ ਇਲਾਕੇ ਤੋਂ ਪੀਜੀਆਈ ਹਸਪਤਾਲ ਜਾਣ ਵਾਲੇ ਮਰੀਜ਼ ਇੰਨੇ ਹਨ ਕਿ ਸਿੱਧੀ ਬੱਸ ਚਲਾਉਣਾ ਵਾਜਬ ਹੋਵੇ।",
        ),
        implicit: true,
        why: t(
          "If only a handful of patients made this trip, a whole new bus route for them would make no sense to ask for.",
          "यदि केवल गिने-चुने मरीज़ ही यह सफ़र करते, तो उनके लिए पूरा नया बस मार्ग माँगने का कोई अर्थ नहीं होता।",
          "ਜੇ ਸਿਰਫ਼ ਗਿਣਤੀ ਦੇ ਮਰੀਜ਼ ਹੀ ਇਹ ਸਫ਼ਰ ਕਰਦੇ, ਤਾਂ ਉਨ੍ਹਾਂ ਲਈ ਪੂਰਾ ਨਵਾਂ ਬੱਸ ਰੂਟ ਮੰਗਣ ਦਾ ਕੋਈ ਅਰਥ ਨਾ ਹੁੰਦਾ।",
        ),
      },
      {
        text: t(
          "A direct bus would make the journey easier for these patients.",
          "सीधी बस से इन मरीज़ों का सफ़र आसान हो जाएगा।",
          "ਸਿੱਧੀ ਬੱਸ ਨਾਲ ਇਨ੍ਹਾਂ ਮਰੀਜ਼ਾਂ ਦਾ ਸਫ਼ਰ ਸੌਖਾ ਹੋ ਜਾਵੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "The teacher complains about changing two buses; asking for a direct bus makes sense only if it would ease the journey.",
          "शिक्षक दो बसें बदलने की परेशानी बता रहे हैं; सीधी बस माँगना तभी ठीक है जब उससे सफ़र आसान हो।",
          "ਅਧਿਆਪਕ ਦੋ ਬੱਸਾਂ ਬਦਲਣ ਦੀ ਔਖ ਦੱਸ ਰਹੇ ਹਨ; ਸਿੱਧੀ ਬੱਸ ਮੰਗਣਾ ਤਾਂ ਹੀ ਠੀਕ ਹੈ ਜੇ ਉਸ ਨਾਲ ਸਫ਼ਰ ਸੌਖਾ ਹੋਵੇ।",
        ),
      },
      {
        text: t(
          "The Transport Department does not know that patients have to change two buses.",
          "परिवहन विभाग को नहीं पता कि मरीज़ों को दो बसें बदलनी पड़ती हैं।",
          "ਟਰਾਂਸਪੋਰਟ ਵਿਭਾਗ ਨੂੰ ਨਹੀਂ ਪਤਾ ਕਿ ਮਰੀਜ਼ਾਂ ਨੂੰ ਦੋ ਬੱਸਾਂ ਬਦਲਣੀਆਂ ਪੈਂਦੀਆਂ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The teacher may write simply to press for action; the letter does not need the department to be unaware of the problem.",
          "शिक्षक केवल कार्रवाई के लिए ज़ोर देने को भी लिख सकते हैं; पत्र के लिए यह ज़रूरी नहीं कि विभाग को समस्या का पता न हो।",
          "ਅਧਿਆਪਕ ਸਿਰਫ਼ ਕਾਰਵਾਈ ਲਈ ਜ਼ੋਰ ਪਾਉਣ ਵਾਸਤੇ ਵੀ ਲਿਖ ਸਕਦੇ ਹਨ; ਚਿੱਠੀ ਲਈ ਇਹ ਜ਼ਰੂਰੀ ਨਹੀਂ ਕਿ ਵਿਭਾਗ ਨੂੰ ਸਮੱਸਿਆ ਦਾ ਪਤਾ ਨਾ ਹੋਵੇ।",
        ),
      },
      {
        text: t(
          "Patients from Nabha cannot reach PGI hospital at present.",
          "इस समय नाभा के मरीज़ पीजीआई अस्पताल पहुँच ही नहीं सकते।",
          "ਇਸ ਵੇਲੇ ਨਾਭਾ ਦੇ ਮਰੀਜ਼ ਪੀਜੀਆਈ ਹਸਪਤਾਲ ਪਹੁੰਚ ਹੀ ਨਹੀਂ ਸਕਦੇ।",
        ),
        implicit: false,
        why: t(
          "The letter says patients reach the hospital by changing two buses, so this goes against the statement.",
          "पत्र में लिखा है कि मरीज़ दो बसें बदलकर अस्पताल पहुँचते हैं, इसलिए यह बात कथन के उलट है।",
          "ਚਿੱਠੀ ਵਿੱਚ ਲਿਖਿਆ ਹੈ ਕਿ ਮਰੀਜ਼ ਦੋ ਬੱਸਾਂ ਬਦਲ ਕੇ ਹਸਪਤਾਲ ਪਹੁੰਚਦੇ ਹਨ, ਇਸ ਲਈ ਇਹ ਗੱਲ ਕਥਨ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL008-FIXED-DEPOSIT",
    ql: "STA-QL-008",
    difficulty: "HARD",
    statement: t(
      "Gurpreet has decided to keep her savings in a bank fixed deposit rather than invest them in shares, because she will need the money for her daughter's college admission in two years.",
      "गुरप्रीत ने अपनी बचत शेयरों में लगाने के बजाय बैंक की सावधि जमा में रखने का निर्णय लिया है, क्योंकि दो वर्ष बाद उसे बेटी के कॉलेज दाख़िले के लिए पैसों की ज़रूरत होगी।",
      "ਗੁਰਪ੍ਰੀਤ ਨੇ ਆਪਣੀ ਬੱਚਤ ਸ਼ੇਅਰਾਂ ਵਿੱਚ ਲਾਉਣ ਦੀ ਥਾਂ ਬੈਂਕ ਦੀ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਵਿੱਚ ਰੱਖਣ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ, ਕਿਉਂਕਿ ਦੋ ਸਾਲਾਂ ਬਾਅਦ ਉਸ ਨੂੰ ਧੀ ਦੇ ਕਾਲਜ ਦਾਖ਼ਲੇ ਲਈ ਪੈਸਿਆਂ ਦੀ ਲੋੜ ਹੋਵੇਗੀ।",
    ),
    assumptions: [
      {
        text: t(
          "Gurpreet will be able to take her money out of the fixed deposit when the admission is due.",
          "दाख़िले के समय गुरप्रीत सावधि जमा से अपना पैसा निकाल सकेगी।",
          "ਦਾਖ਼ਲੇ ਦੇ ਸਮੇਂ ਗੁਰਪ੍ਰੀਤ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਵਿੱਚੋਂ ਆਪਣਾ ਪੈਸਾ ਕਢਵਾ ਸਕੇਗੀ।",
        ),
        implicit: true,
        why: t(
          "She is saving for a need two years away; if she could not get the money back by then, her plan would fail.",
          "वह दो वर्ष बाद की ज़रूरत के लिए बचत रख रही है; यदि तब तक पैसा वापस न मिले, तो उसकी योजना बेकार हो जाएगी।",
          "ਉਹ ਦੋ ਸਾਲਾਂ ਬਾਅਦ ਦੀ ਲੋੜ ਲਈ ਬੱਚਤ ਰੱਖ ਰਹੀ ਹੈ; ਜੇ ਉਦੋਂ ਤੱਕ ਪੈਸਾ ਵਾਪਸ ਨਾ ਮਿਲੇ, ਤਾਂ ਉਸ ਦੀ ਯੋਜਨਾ ਬੇਕਾਰ ਹੋ ਜਾਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Gurpreet believes that money needed soon is safer in a fixed deposit than in shares.",
          "गुरप्रीत मानती है कि जल्दी चाहिए होने वाला पैसा शेयरों की तुलना में सावधि जमा में अधिक सुरक्षित है।",
          "ਗੁਰਪ੍ਰੀਤ ਮੰਨਦੀ ਹੈ ਕਿ ਛੇਤੀ ਲੋੜੀਂਦਾ ਪੈਸਾ ਸ਼ੇਅਰਾਂ ਨਾਲੋਂ ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਵਿੱਚ ਵੱਧ ਸੁਰੱਖਿਅਤ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "She picks the deposit over shares 'because' she needs the money soon; this makes sense only if she sees the deposit as safer for such money.",
          "वह 'क्योंकि' पैसा जल्दी चाहिए, इसलिए शेयरों के बजाय जमा चुनती है; यह तभी ठीक है जब वह ऐसे पैसे के लिए जमा को अधिक सुरक्षित माने।",
          "ਉਹ 'ਕਿਉਂਕਿ' ਪੈਸਾ ਛੇਤੀ ਚਾਹੀਦਾ ਹੈ, ਇਸ ਲਈ ਸ਼ੇਅਰਾਂ ਦੀ ਥਾਂ ਜਮ੍ਹਾਂ ਚੁਣਦੀ ਹੈ; ਇਹ ਤਾਂ ਹੀ ਠੀਕ ਹੈ ਜੇ ਉਹ ਅਜਿਹੇ ਪੈਸੇ ਲਈ ਜਮ੍ਹਾਂ ਨੂੰ ਵੱਧ ਸੁਰੱਖਿਅਤ ਮੰਨੇ।",
        ),
      },
      {
        text: t(
          "A fixed deposit always earns more than shares.",
          "सावधि जमा से हमेशा शेयरों से ज़्यादा कमाई होती है।",
          "ਮਿਆਦੀ ਜਮ੍ਹਾਂ ਤੋਂ ਹਮੇਸ਼ਾ ਸ਼ੇਅਰਾਂ ਨਾਲੋਂ ਵੱਧ ਕਮਾਈ ਹੁੰਦੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Her choice is about keeping money safe for a near need, not about earning more; 'always earns more' is an extreme comparison.",
          "उसका फ़ैसला नज़दीकी ज़रूरत के लिए पैसा सुरक्षित रखने का है, ज़्यादा कमाने का नहीं; 'हमेशा ज़्यादा कमाई' बढ़ा-चढ़ाकर की गई तुलना है।",
          "ਉਸ ਦਾ ਫ਼ੈਸਲਾ ਨੇੜਲੀ ਲੋੜ ਲਈ ਪੈਸਾ ਸੁਰੱਖਿਅਤ ਰੱਖਣ ਦਾ ਹੈ, ਵੱਧ ਕਮਾਉਣ ਦਾ ਨਹੀਂ; 'ਹਮੇਸ਼ਾ ਵੱਧ ਕਮਾਈ' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤੀ ਤੁਲਨਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Gurpreet has lost money in shares in the past.",
          "गुरप्रीत पहले शेयरों में पैसा गँवा चुकी है।",
          "ਗੁਰਪ੍ਰੀਤ ਪਹਿਲਾਂ ਸ਼ੇਅਰਾਂ ਵਿੱਚ ਪੈਸਾ ਗੁਆ ਚੁੱਕੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Her stated reason is the coming admission; a past loss is history that the decision does not need.",
          "उसने कारण आने वाला दाख़िला बताया है; पहले हुआ नुकसान एक पुरानी बात है, जिसकी इस फ़ैसले को ज़रूरत नहीं।",
          "ਉਸ ਨੇ ਕਾਰਨ ਆਉਣ ਵਾਲਾ ਦਾਖ਼ਲਾ ਦੱਸਿਆ ਹੈ; ਪਹਿਲਾਂ ਹੋਇਆ ਨੁਕਸਾਨ ਇੱਕ ਪੁਰਾਣੀ ਗੱਲ ਹੈ, ਜਿਸ ਦੀ ਇਸ ਫ਼ੈਸਲੇ ਨੂੰ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* STA-QL-009 banking passages: "Which of the following is assumed?"  */
/* ------------------------------------------------------------------ */
export const STA_V2_PASSAGES: readonly StaV2Passage[] = [
  {
    id: "STA2-QL009-BANK-MITRA",
    ql: "STA-QL-009",
    difficulty: "EASY",
    passage: t(
      "Many villages in India still do not have a bank branch within easy reach. To serve these people, banks have appointed local agents who open accounts and handle small deposits and withdrawals with a handheld machine. The government has now asked banks to double the number of such agents in the next two years. Officials say this will bring lakhs of new families into the banking system.",
      "भारत के कई गाँवों में अब भी पास में कोई बैंक शाखा नहीं है। इन लोगों की सेवा के लिए बैंकों ने स्थानीय बैंक मित्र नियुक्त किए हैं, जो हाथ में पकड़ी जाने वाली मशीन से खाते खोलते हैं और छोटी रकम जमा करते व निकालते हैं। सरकार ने अब बैंकों से अगले दो वर्षों में ऐसे बैंक मित्रों की संख्या दोगुनी करने को कहा है। अधिकारियों का कहना है कि इससे लाखों नए परिवार बैंकिंग व्यवस्था से जुड़ेंगे।",
      "ਭਾਰਤ ਦੇ ਕਈ ਪਿੰਡਾਂ ਵਿੱਚ ਅਜੇ ਵੀ ਨੇੜੇ ਕੋਈ ਬੈਂਕ ਸ਼ਾਖਾ ਨਹੀਂ ਹੈ। ਇਨ੍ਹਾਂ ਲੋਕਾਂ ਦੀ ਸੇਵਾ ਲਈ ਬੈਂਕਾਂ ਨੇ ਸਥਾਨਕ ਬੈਂਕ ਮਿੱਤਰ ਨਿਯੁਕਤ ਕੀਤੇ ਹਨ, ਜੋ ਹੱਥ ਵਿੱਚ ਫੜੀ ਜਾਣ ਵਾਲੀ ਮਸ਼ੀਨ ਨਾਲ ਖਾਤੇ ਖੋਲ੍ਹਦੇ ਹਨ ਅਤੇ ਛੋਟੀਆਂ ਰਕਮਾਂ ਜਮ੍ਹਾਂ ਕਰਦੇ ਅਤੇ ਕਢਵਾਉਂਦੇ ਹਨ। ਸਰਕਾਰ ਨੇ ਹੁਣ ਬੈਂਕਾਂ ਨੂੰ ਅਗਲੇ ਦੋ ਸਾਲਾਂ ਵਿੱਚ ਅਜਿਹੇ ਬੈਂਕ ਮਿੱਤਰਾਂ ਦੀ ਗਿਣਤੀ ਦੁੱਗਣੀ ਕਰਨ ਲਈ ਕਿਹਾ ਹੈ। ਅਧਿਕਾਰੀਆਂ ਦਾ ਕਹਿਣਾ ਹੈ ਕਿ ਇਸ ਨਾਲ ਲੱਖਾਂ ਨਵੇਂ ਪਰਿਵਾਰ ਬੈਂਕਿੰਗ ਪ੍ਰਬੰਧ ਨਾਲ ਜੁੜਨਗੇ।",
    ),
    choices: [
      {
        text: t(
          "Village people will be willing to do their banking through these local agents.",
          "गाँव के लोग इन स्थानीय बैंक मित्रों के ज़रिए अपना बैंक का काम करवाने को तैयार होंगे।",
          "ਪਿੰਡਾਂ ਦੇ ਲੋਕ ਇਨ੍ਹਾਂ ਸਥਾਨਕ ਬੈਂਕ ਮਿੱਤਰਾਂ ਰਾਹੀਂ ਆਪਣਾ ਬੈਂਕ ਦਾ ਕੰਮ ਕਰਵਾਉਣ ਲਈ ਤਿਆਰ ਹੋਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "If villagers would not use these agents, adding more of them could not bring new families into banking.",
          "यदि गाँव वाले इन बैंक मित्रों की सेवा लें ही नहीं, तो इनकी संख्या बढ़ाने से नए परिवार बैंकिंग से नहीं जुड़ेंगे।",
          "ਜੇ ਪਿੰਡਾਂ ਵਾਲੇ ਇਨ੍ਹਾਂ ਬੈਂਕ ਮਿੱਤਰਾਂ ਦੀ ਸੇਵਾ ਲੈਣ ਹੀ ਨਾ, ਤਾਂ ਇਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਵਧਾਉਣ ਨਾਲ ਨਵੇਂ ਪਰਿਵਾਰ ਬੈਂਕਿੰਗ ਨਾਲ ਨਹੀਂ ਜੁੜਨਗੇ।",
        ),
      },
      {
        text: t(
          "Many villages in India do not have a bank branch nearby.",
          "भारत के कई गाँवों में पास में बैंक शाखा नहीं है।",
          "ਭਾਰਤ ਦੇ ਕਈ ਪਿੰਡਾਂ ਵਿੱਚ ਨੇੜੇ ਬੈਂਕ ਸ਼ਾਖਾ ਨਹੀਂ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "This is stated in the very first sentence, and a stated fact is not an assumption.",
          "यह बात पहले ही वाक्य में कही गई है, और कही गई बात पूर्वधारणा नहीं होती।",
          "ਇਹ ਗੱਲ ਪਹਿਲੇ ਹੀ ਵਾਕ ਵਿੱਚ ਕਹੀ ਗਈ ਹੈ, ਅਤੇ ਕਹੀ ਗਈ ਗੱਲ ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Local agents are the only way to bring banking to villages.",
          "गाँवों तक बैंकिंग पहुँचाने का एकमात्र तरीका स्थानीय बैंक मित्र ही हैं।",
          "ਪਿੰਡਾਂ ਤੱਕ ਬੈਂਕਿੰਗ ਪਹੁੰਚਾਉਣ ਦਾ ਇੱਕੋ-ਇੱਕ ਤਰੀਕਾ ਸਥਾਨਕ ਬੈਂਕ ਮਿੱਤਰ ਹੀ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The plan relies on agents being helpful, not on every other way being useless; 'the only way' is extreme.",
          "योजना यह मानती है कि बैंक मित्र मददगार हैं, यह नहीं कि बाक़ी सब तरीके बेकार हैं; 'एकमात्र तरीका' अतिशयोक्ति है।",
          "ਯੋਜਨਾ ਇਹ ਮੰਨਦੀ ਹੈ ਕਿ ਬੈਂਕ ਮਿੱਤਰ ਮਦਦਗਾਰ ਹਨ, ਇਹ ਨਹੀਂ ਕਿ ਬਾਕੀ ਸਾਰੇ ਤਰੀਕੇ ਬੇਕਾਰ ਹਨ; 'ਇੱਕੋ-ਇੱਕ ਤਰੀਕਾ' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Lakhs of new families will join the banking system within two years.",
          "दो वर्षों के भीतर लाखों नए परिवार बैंकिंग व्यवस्था से जुड़ जाएँगे।",
          "ਦੋ ਸਾਲਾਂ ਦੇ ਅੰਦਰ ਲੱਖਾਂ ਨਵੇਂ ਪਰਿਵਾਰ ਬੈਂਕਿੰਗ ਪ੍ਰਬੰਧ ਨਾਲ ਜੁੜ ਜਾਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "This is the result that officials expect and have already said; a hoped-for result is not an assumption.",
          "यह वह परिणाम है जिसकी अधिकारी उम्मीद करते हैं और जो अनुच्छेद में कहा भी गया है; उम्मीद किया गया परिणाम पूर्वधारणा नहीं होता।",
          "ਇਹ ਉਹ ਨਤੀਜਾ ਹੈ ਜਿਸ ਦੀ ਅਧਿਕਾਰੀ ਉਮੀਦ ਕਰਦੇ ਹਨ ਅਤੇ ਜੋ ਪੈਰੇ ਵਿੱਚ ਕਿਹਾ ਵੀ ਗਿਆ ਹੈ; ਉਮੀਦ ਕੀਤਾ ਨਤੀਜਾ ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
      },
      {
        text: t(
          "Bank branches in cities have more staff than they need.",
          "शहरों की बैंक शाखाओं में ज़रूरत से ज़्यादा कर्मचारी हैं।",
          "ਸ਼ਹਿਰਾਂ ਦੀਆਂ ਬੈਂਕ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਲੋੜ ਤੋਂ ਵੱਧ ਮੁਲਾਜ਼ਮ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The passage says nothing about staff in city branches; this is unrelated to the plan.",
          "अनुच्छेद में शहरों की शाखाओं के कर्मचारियों के बारे में कुछ नहीं कहा गया; इसका योजना से कोई संबंध नहीं।",
          "ਪੈਰੇ ਵਿੱਚ ਸ਼ਹਿਰਾਂ ਦੀਆਂ ਸ਼ਾਖਾਵਾਂ ਦੇ ਮੁਲਾਜ਼ਮਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ; ਇਸ ਦਾ ਯੋਜਨਾ ਨਾਲ ਕੋਈ ਸਬੰਧ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL009-HEALTH-VAN",
    ql: "STA-QL-009",
    difficulty: "EASY",
    passage: t(
      "The state health department has started a van service that visits remote villages twice a week to test people for high blood pressure and diabetes free of charge. Doctors say that many villagers come to know about these diseases only when it is too late. Early testing can help them start treatment in time. The department plans to add ten more vans next year.",
      "राज्य के स्वास्थ्य विभाग ने एक वाहन सेवा शुरू की है, जो सप्ताह में दो बार दूर-दराज़ के गाँवों में जाकर लोगों के उच्च रक्तचाप और मधुमेह की मुफ़्त जाँच करती है। डॉक्टरों का कहना है कि कई ग्रामीणों को इन बीमारियों का पता तब चलता है जब बहुत देर हो चुकी होती है। जल्दी जाँच से वे समय पर इलाज शुरू कर सकते हैं। विभाग अगले वर्ष दस और वाहन जोड़ने की योजना बना रहा है।",
      "ਸੂਬੇ ਦੇ ਸਿਹਤ ਵਿਭਾਗ ਨੇ ਇੱਕ ਗੱਡੀ ਸੇਵਾ ਸ਼ੁਰੂ ਕੀਤੀ ਹੈ, ਜੋ ਹਫ਼ਤੇ ਵਿੱਚ ਦੋ ਵਾਰ ਦੂਰ-ਦੁਰਾਡੇ ਪਿੰਡਾਂ ਵਿੱਚ ਜਾ ਕੇ ਲੋਕਾਂ ਦੇ ਉੱਚ ਖ਼ੂਨ ਦਬਾਅ ਅਤੇ ਸ਼ੂਗਰ ਦੀ ਮੁਫ਼ਤ ਜਾਂਚ ਕਰਦੀ ਹੈ। ਡਾਕਟਰਾਂ ਦਾ ਕਹਿਣਾ ਹੈ ਕਿ ਕਈ ਪਿੰਡ ਵਾਸੀਆਂ ਨੂੰ ਇਨ੍ਹਾਂ ਬਿਮਾਰੀਆਂ ਦਾ ਪਤਾ ਉਦੋਂ ਲੱਗਦਾ ਹੈ ਜਦੋਂ ਬਹੁਤ ਦੇਰ ਹੋ ਚੁੱਕੀ ਹੁੰਦੀ ਹੈ। ਛੇਤੀ ਜਾਂਚ ਨਾਲ ਉਹ ਸਮੇਂ ਸਿਰ ਇਲਾਜ ਸ਼ੁਰੂ ਕਰ ਸਕਦੇ ਹਨ। ਵਿਭਾਗ ਅਗਲੇ ਸਾਲ ਦਸ ਹੋਰ ਗੱਡੀਆਂ ਜੋੜਨ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਿਹਾ ਹੈ।",
    ),
    choices: [
      {
        text: t(
          "Villagers will come to the van to get themselves tested.",
          "गाँव के लोग जाँच करवाने के लिए वाहन तक आएँगे।",
          "ਪਿੰਡਾਂ ਦੇ ਲੋਕ ਜਾਂਚ ਕਰਵਾਉਣ ਲਈ ਗੱਡੀ ਤੱਕ ਆਉਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "If no villager came forward for testing, sending vans to the villages would be pointless.",
          "यदि कोई ग्रामीण जाँच के लिए आए ही नहीं, तो गाँवों में वाहन भेजना बेकार होगा।",
          "ਜੇ ਕੋਈ ਪਿੰਡ ਵਾਸੀ ਜਾਂਚ ਲਈ ਆਵੇ ਹੀ ਨਾ, ਤਾਂ ਪਿੰਡਾਂ ਵਿੱਚ ਗੱਡੀਆਂ ਭੇਜਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Many villagers learn about these diseases too late.",
          "कई ग्रामीणों को इन बीमारियों का पता बहुत देर से चलता है।",
          "ਕਈ ਪਿੰਡ ਵਾਸੀਆਂ ਨੂੰ ਇਨ੍ਹਾਂ ਬਿਮਾਰੀਆਂ ਦਾ ਪਤਾ ਬਹੁਤ ਦੇਰ ਨਾਲ ਲੱਗਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The passage states this in the doctors' words, so it is a given fact, not an assumption.",
          "अनुच्छेद में डॉक्टरों के शब्दों में यह बात कही गई है, इसलिए यह दिया हुआ तथ्य है, पूर्वधारणा नहीं।",
          "ਪੈਰੇ ਵਿੱਚ ਡਾਕਟਰਾਂ ਦੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਇਹ ਗੱਲ ਕਹੀ ਗਈ ਹੈ, ਇਸ ਲਈ ਇਹ ਦਿੱਤਾ ਹੋਇਆ ਤੱਥ ਹੈ, ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "People living in cities do not suffer from these diseases.",
          "शहरों में रहने वाले लोगों को ये बीमारियाँ नहीं होतीं।",
          "ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਰਹਿਣ ਵਾਲੇ ਲੋਕਾਂ ਨੂੰ ਇਹ ਬਿਮਾਰੀਆਂ ਨਹੀਂ ਹੁੰਦੀਆਂ।",
        ),
        implicit: false,
        why: t(
          "The service is meant for remote villages; it says nothing about city people and does not need this.",
          "यह सेवा दूर-दराज़ के गाँवों के लिए है; इसमें शहर के लोगों के बारे में कुछ नहीं कहा गया और इसकी ज़रूरत भी नहीं।",
          "ਇਹ ਸੇਵਾ ਦੂਰ-ਦੁਰਾਡੇ ਪਿੰਡਾਂ ਲਈ ਹੈ; ਇਸ ਵਿੱਚ ਸ਼ਹਿਰੀ ਲੋਕਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ ਅਤੇ ਇਸ ਦੀ ਲੋੜ ਵੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The vans will stop all deaths caused by these diseases.",
          "ये वाहन इन बीमारियों से होने वाली सभी मौतें रोक देंगे।",
          "ਇਹ ਗੱਡੀਆਂ ਇਨ੍ਹਾਂ ਬਿਮਾਰੀਆਂ ਨਾਲ ਹੋਣ ਵਾਲੀਆਂ ਸਾਰੀਆਂ ਮੌਤਾਂ ਰੋਕ ਦੇਣਗੀਆਂ।",
        ),
        implicit: false,
        why: t(
          "This is an extreme result; the passage only says early testing can help start treatment in time.",
          "यह बढ़ा-चढ़ाकर कहा गया परिणाम है; अनुच्छेद केवल इतना कहता है कि जल्दी जाँच से समय पर इलाज शुरू हो सकता है।",
          "ਇਹ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਿਹਾ ਨਤੀਜਾ ਹੈ; ਪੈਰਾ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਛੇਤੀ ਜਾਂਚ ਨਾਲ ਸਮੇਂ ਸਿਰ ਇਲਾਜ ਸ਼ੁਰੂ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Private clinics in villages charge very high fees for these tests.",
          "गाँवों के निजी दवाखाने इन जाँचों के लिए बहुत ज़्यादा फ़ीस लेते हैं।",
          "ਪਿੰਡਾਂ ਦੇ ਨਿੱਜੀ ਦਵਾਖ਼ਾਨੇ ਇਨ੍ਹਾਂ ਜਾਂਚਾਂ ਲਈ ਬਹੁਤ ਵੱਧ ਫ਼ੀਸ ਲੈਂਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "Private clinics and their fees are not mentioned; the free service does not depend on this claim.",
          "निजी दवाख़ानों और उनकी फ़ीस का कोई ज़िक्र नहीं है; मुफ़्त सेवा इस दावे पर टिकी नहीं है।",
          "ਨਿੱਜੀ ਦਵਾਖ਼ਾਨਿਆਂ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀ ਫ਼ੀਸ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ; ਮੁਫ਼ਤ ਸੇਵਾ ਇਸ ਦਾਅਵੇ ਉੱਤੇ ਟਿਕੀ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL009-STUBBLE-REWARD",
    ql: "STA-QL-009",
    difficulty: "MEDIUM",
    passage: t(
      "Every year after the paddy harvest, smoke from burning crop stubble adds to air pollution in north India. To reduce this, the Punjab government gives farmers a subsidy on machines that mix the stubble into the soil. This year it has also decided to pay 1000 rupees per acre to farmers who do not burn stubble, after checking their fields through satellite images. Officials hope the cash reward will persuade even those small farmers who cannot afford the machines.",
      "हर वर्ष धान की कटाई के बाद पराली जलाने से उठने वाला धुआँ उत्तर भारत में वायु प्रदूषण बढ़ाता है। इसे कम करने के लिए पंजाब सरकार किसानों को उन मशीनों पर अनुदान देती है जो पराली को मिट्टी में मिला देती हैं। इस वर्ष सरकार ने यह भी तय किया है कि उपग्रह चित्रों से खेतों की जाँच करने के बाद पराली न जलाने वाले किसानों को 1000 रुपये प्रति एकड़ दिए जाएँगे। अधिकारियों को उम्मीद है कि यह नकद इनाम उन छोटे किसानों को भी प्रेरित करेगा जो मशीनें नहीं ख़रीद सकते।",
      "ਹਰ ਸਾਲ ਝੋਨੇ ਦੀ ਵਾਢੀ ਤੋਂ ਬਾਅਦ ਪਰਾਲੀ ਸਾੜਨ ਨਾਲ ਉੱਠਦਾ ਧੂੰਆਂ ਉੱਤਰੀ ਭਾਰਤ ਵਿੱਚ ਹਵਾ ਪ੍ਰਦੂਸ਼ਣ ਵਧਾਉਂਦਾ ਹੈ। ਇਸ ਨੂੰ ਘਟਾਉਣ ਲਈ ਪੰਜਾਬ ਸਰਕਾਰ ਕਿਸਾਨਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਮਸ਼ੀਨਾਂ ਉੱਤੇ ਸਬਸਿਡੀ ਦਿੰਦੀ ਹੈ ਜੋ ਪਰਾਲੀ ਨੂੰ ਮਿੱਟੀ ਵਿੱਚ ਮਿਲਾ ਦਿੰਦੀਆਂ ਹਨ। ਇਸ ਸਾਲ ਸਰਕਾਰ ਨੇ ਇਹ ਵੀ ਤੈਅ ਕੀਤਾ ਹੈ ਕਿ ਉਪਗ੍ਰਹਿ ਤਸਵੀਰਾਂ ਰਾਹੀਂ ਖੇਤਾਂ ਦੀ ਜਾਂਚ ਕਰਨ ਤੋਂ ਬਾਅਦ ਪਰਾਲੀ ਨਾ ਸਾੜਨ ਵਾਲੇ ਕਿਸਾਨਾਂ ਨੂੰ 1000 ਰੁਪਏ ਪ੍ਰਤੀ ਏਕੜ ਦਿੱਤੇ ਜਾਣਗੇ। ਅਧਿਕਾਰੀਆਂ ਨੂੰ ਉਮੀਦ ਹੈ ਕਿ ਇਹ ਨਕਦ ਇਨਾਮ ਉਨ੍ਹਾਂ ਛੋਟੇ ਕਿਸਾਨਾਂ ਨੂੰ ਵੀ ਪ੍ਰੇਰਿਤ ਕਰੇਗਾ ਜੋ ਮਸ਼ੀਨਾਂ ਨਹੀਂ ਖ਼ਰੀਦ ਸਕਦੇ।",
    ),
    choices: [
      {
        text: t(
          "Satellite images can show whether stubble has been burnt in a field.",
          "उपग्रह चित्रों से पता चल सकता है कि किसी खेत में पराली जलाई गई है या नहीं।",
          "ਉਪਗ੍ਰਹਿ ਤਸਵੀਰਾਂ ਤੋਂ ਪਤਾ ਲੱਗ ਸਕਦਾ ਹੈ ਕਿ ਕਿਸੇ ਖੇਤ ਵਿੱਚ ਪਰਾਲੀ ਸਾੜੀ ਗਈ ਹੈ ਜਾਂ ਨਹੀਂ।",
        ),
        implicit: true,
        why: t(
          "The reward is paid after checking fields through satellite images; if the images could not show burning, the check would be useless.",
          "इनाम उपग्रह चित्रों से खेतों की जाँच के बाद दिया जाएगा; यदि चित्रों से जलाने का पता न चले, तो यह जाँच बेकार होगी।",
          "ਇਨਾਮ ਉਪਗ੍ਰਹਿ ਤਸਵੀਰਾਂ ਰਾਹੀਂ ਖੇਤਾਂ ਦੀ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਦਿੱਤਾ ਜਾਵੇਗਾ; ਜੇ ਤਸਵੀਰਾਂ ਤੋਂ ਸਾੜਨ ਦਾ ਪਤਾ ਨਾ ਲੱਗੇ, ਤਾਂ ਇਹ ਜਾਂਚ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Stubble burning is the only cause of air pollution in north India.",
          "उत्तर भारत में वायु प्रदूषण का एकमात्र कारण पराली जलाना है।",
          "ਉੱਤਰੀ ਭਾਰਤ ਵਿੱਚ ਹਵਾ ਪ੍ਰਦੂਸ਼ਣ ਦਾ ਇੱਕੋ-ਇੱਕ ਕਾਰਨ ਪਰਾਲੀ ਸਾੜਨਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The passage says the smoke 'adds to' pollution, which means there are other causes too; 'the only cause' goes against it.",
          "अनुच्छेद कहता है कि धुआँ प्रदूषण 'बढ़ाता है', यानी और कारण भी हैं; 'एकमात्र कारण' इसके उलट है।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਧੂੰਆਂ ਪ੍ਰਦੂਸ਼ਣ 'ਵਧਾਉਂਦਾ ਹੈ', ਭਾਵ ਹੋਰ ਕਾਰਨ ਵੀ ਹਨ; 'ਇੱਕੋ-ਇੱਕ ਕਾਰਨ' ਇਸ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "The Punjab government gives a subsidy on machines that mix stubble into the soil.",
          "पंजाब सरकार पराली को मिट्टी में मिलाने वाली मशीनों पर अनुदान देती है।",
          "ਪੰਜਾਬ ਸਰਕਾਰ ਪਰਾਲੀ ਨੂੰ ਮਿੱਟੀ ਵਿੱਚ ਮਿਲਾਉਣ ਵਾਲੀਆਂ ਮਸ਼ੀਨਾਂ ਉੱਤੇ ਸਬਸਿਡੀ ਦਿੰਦੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "This is written plainly in the passage, so it is a stated fact and not something taken for granted.",
          "यह बात अनुच्छेद में साफ़ लिखी है, इसलिए यह कहा गया तथ्य है, मानी हुई बात नहीं।",
          "ਇਹ ਗੱਲ ਪੈਰੇ ਵਿੱਚ ਸਾਫ਼ ਲਿਖੀ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਿਹਾ ਗਿਆ ਤੱਥ ਹੈ, ਮੰਨੀ ਹੋਈ ਗੱਲ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "All small farmers in Punjab will stop burning stubble this year.",
          "इस वर्ष पंजाब के सभी छोटे किसान पराली जलाना बंद कर देंगे।",
          "ਇਸ ਸਾਲ ਪੰਜਾਬ ਦੇ ਸਾਰੇ ਛੋਟੇ ਕਿਸਾਨ ਪਰਾਲੀ ਸਾੜਨਾ ਬੰਦ ਕਰ ਦੇਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "Officials only 'hope' to persuade small farmers; saying all of them will stop is an extreme result, not an assumption.",
          "अधिकारी केवल छोटे किसानों को प्रेरित करने की 'उम्मीद' करते हैं; सभी के रुक जाने की बात बढ़ा-चढ़ाकर कहा गया परिणाम है।",
          "ਅਧਿਕਾਰੀ ਸਿਰਫ਼ ਛੋਟੇ ਕਿਸਾਨਾਂ ਨੂੰ ਪ੍ਰੇਰਿਤ ਕਰਨ ਦੀ 'ਉਮੀਦ' ਕਰਦੇ ਹਨ; ਸਾਰਿਆਂ ਦੇ ਰੁਕ ਜਾਣ ਦੀ ਗੱਲ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਿਹਾ ਨਤੀਜਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Large farmers in Punjab do not burn stubble at all.",
          "पंजाब के बड़े किसान पराली बिल्कुल नहीं जलाते।",
          "ਪੰਜਾਬ ਦੇ ਵੱਡੇ ਕਿਸਾਨ ਪਰਾਲੀ ਬਿਲਕੁਲ ਨਹੀਂ ਸਾੜਦੇ।",
        ),
        implicit: false,
        why: t(
          "The reward is for all farmers who do not burn stubble; nothing suggests that large farmers never burn it.",
          "इनाम पराली न जलाने वाले सभी किसानों के लिए है; कहीं नहीं लगता कि बड़े किसान कभी पराली नहीं जलाते।",
          "ਇਨਾਮ ਪਰਾਲੀ ਨਾ ਸਾੜਨ ਵਾਲੇ ਸਾਰੇ ਕਿਸਾਨਾਂ ਲਈ ਹੈ; ਕਿਤੇ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਵੱਡੇ ਕਿਸਾਨ ਕਦੇ ਪਰਾਲੀ ਨਹੀਂ ਸਾੜਦੇ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL009-READING-PRACTICE",
    ql: "STA-QL-009",
    difficulty: "MEDIUM",
    passage: t(
      "A survey of government schools in a district found that many Class 5 students could not read a simple paragraph in their own language. The district education officer has now ordered that the first 30 minutes of every school day be used only for reading practice. Teachers will be given a short training on how to run these reading sessions. The officer expects reading levels to improve within one school year.",
      "एक ज़िले के सरकारी स्कूलों के सर्वेक्षण में पाया गया कि पाँचवीं कक्षा के कई विद्यार्थी अपनी ही भाषा का एक सरल अनुच्छेद नहीं पढ़ पाते। ज़िला शिक्षा अधिकारी ने अब आदेश दिया है कि हर स्कूल दिवस के पहले 30 मिनट केवल पढ़ने के अभ्यास के लिए रखे जाएँ। शिक्षकों को पढ़ने का यह अभ्यास करवाने का छोटा प्रशिक्षण दिया जाएगा। अधिकारी को उम्मीद है कि एक शैक्षिक वर्ष के भीतर पढ़ने का स्तर सुधर जाएगा।",
      "ਇੱਕ ਜ਼ਿਲ੍ਹੇ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਦੇ ਸਰਵੇਖਣ ਵਿੱਚ ਪਤਾ ਲੱਗਿਆ ਕਿ ਪੰਜਵੀਂ ਜਮਾਤ ਦੇ ਕਈ ਵਿਦਿਆਰਥੀ ਆਪਣੀ ਹੀ ਭਾਸ਼ਾ ਦਾ ਇੱਕ ਸੌਖਾ ਪੈਰਾ ਨਹੀਂ ਪੜ੍ਹ ਸਕਦੇ। ਜ਼ਿਲ੍ਹਾ ਸਿੱਖਿਆ ਅਫ਼ਸਰ ਨੇ ਹੁਣ ਹੁਕਮ ਦਿੱਤਾ ਹੈ ਕਿ ਹਰ ਸਕੂਲੀ ਦਿਨ ਦੇ ਪਹਿਲੇ 30 ਮਿੰਟ ਸਿਰਫ਼ ਪੜ੍ਹਨ ਦੇ ਅਭਿਆਸ ਲਈ ਰੱਖੇ ਜਾਣ। ਅਧਿਆਪਕਾਂ ਨੂੰ ਪੜ੍ਹਨ ਦਾ ਇਹ ਅਭਿਆਸ ਕਰਵਾਉਣ ਦੀ ਛੋਟੀ ਸਿਖਲਾਈ ਦਿੱਤੀ ਜਾਵੇਗੀ। ਅਫ਼ਸਰ ਨੂੰ ਉਮੀਦ ਹੈ ਕਿ ਇੱਕ ਵਿੱਦਿਅਕ ਸਾਲ ਦੇ ਅੰਦਰ ਪੜ੍ਹਨ ਦਾ ਪੱਧਰ ਸੁਧਰ ਜਾਵੇਗਾ।",
    ),
    choices: [
      {
        text: t(
          "Regular daily reading practice can improve children's reading ability.",
          "रोज़ नियमित रूप से पढ़ने का अभ्यास बच्चों की पढ़ने की क्षमता सुधार सकता है।",
          "ਰੋਜ਼ ਨਿਯਮਿਤ ਤੌਰ ਤੇ ਪੜ੍ਹਨ ਦਾ ਅਭਿਆਸ ਬੱਚਿਆਂ ਦੀ ਪੜ੍ਹਨ ਦੀ ਯੋਗਤਾ ਸੁਧਾਰ ਸਕਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The officer sets aside 30 minutes a day for reading; if daily practice could not improve reading, the order would be pointless.",
          "अधिकारी रोज़ 30 मिनट पढ़ने के लिए रखते हैं; यदि रोज़ के अभ्यास से पढ़ाई न सुधरे, तो यह आदेश बेकार होगा।",
          "ਅਫ਼ਸਰ ਰੋਜ਼ 30 ਮਿੰਟ ਪੜ੍ਹਨ ਲਈ ਰੱਖਦੇ ਹਨ; ਜੇ ਰੋਜ਼ ਦੇ ਅਭਿਆਸ ਨਾਲ ਪੜ੍ਹਨਾ ਨਾ ਸੁਧਰੇ, ਤਾਂ ਇਹ ਹੁਕਮ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Many Class 5 students in the district could not read a simple paragraph.",
          "ज़िले में पाँचवीं कक्षा के कई विद्यार्थी एक सरल अनुच्छेद नहीं पढ़ पाए।",
          "ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਪੰਜਵੀਂ ਜਮਾਤ ਦੇ ਕਈ ਵਿਦਿਆਰਥੀ ਇੱਕ ਸੌਖਾ ਪੈਰਾ ਨਹੀਂ ਪੜ੍ਹ ਸਕੇ।",
        ),
        implicit: false,
        why: t(
          "This is the survey finding given in the passage; a stated fact is not an assumption.",
          "यह अनुच्छेद में दिया गया सर्वेक्षण का नतीजा है; कहा गया तथ्य पूर्वधारणा नहीं होता।",
          "ਇਹ ਪੈਰੇ ਵਿੱਚ ਦਿੱਤਾ ਸਰਵੇਖਣ ਦਾ ਨਤੀਜਾ ਹੈ; ਕਿਹਾ ਗਿਆ ਤੱਥ ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
      },
      {
        text: t(
          "Teachers in the district do not know how to teach at all.",
          "ज़िले के शिक्षकों को पढ़ाना बिल्कुल नहीं आता।",
          "ਜ਼ਿਲ੍ਹੇ ਦੇ ਅਧਿਆਪਕਾਂ ਨੂੰ ਪੜ੍ਹਾਉਣਾ ਬਿਲਕੁਲ ਨਹੀਂ ਆਉਂਦਾ।",
        ),
        implicit: false,
        why: t(
          "The short training is only for running the new reading sessions; it does not mean teachers cannot teach at all.",
          "छोटा प्रशिक्षण केवल पढ़ने का नया अभ्यास करवाने के लिए है; इसका अर्थ यह नहीं कि शिक्षकों को पढ़ाना ही नहीं आता।",
          "ਛੋਟੀ ਸਿਖਲਾਈ ਸਿਰਫ਼ ਪੜ੍ਹਨ ਦਾ ਨਵਾਂ ਅਭਿਆਸ ਕਰਵਾਉਣ ਲਈ ਹੈ; ਇਸ ਦਾ ਅਰਥ ਇਹ ਨਹੀਂ ਕਿ ਅਧਿਆਪਕਾਂ ਨੂੰ ਪੜ੍ਹਾਉਣਾ ਹੀ ਨਹੀਂ ਆਉਂਦਾ।",
        ),
      },
      {
        text: t(
          "Students of private schools in the district read well.",
          "ज़िले के निजी स्कूलों के विद्यार्थी अच्छी तरह पढ़ लेते हैं।",
          "ਜ਼ਿਲ੍ਹੇ ਦੇ ਨਿੱਜੀ ਸਕੂਲਾਂ ਦੇ ਵਿਦਿਆਰਥੀ ਚੰਗੀ ਤਰ੍ਹਾਂ ਪੜ੍ਹ ਲੈਂਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The survey covered only government schools; nothing is said or needed about private schools.",
          "सर्वेक्षण केवल सरकारी स्कूलों का था; निजी स्कूलों के बारे में न कुछ कहा गया है, न उसकी ज़रूरत है।",
          "ਸਰਵੇਖਣ ਸਿਰਫ਼ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਦਾ ਸੀ; ਨਿੱਜੀ ਸਕੂਲਾਂ ਬਾਰੇ ਨਾ ਕੁਝ ਕਿਹਾ ਗਿਆ ਹੈ, ਨਾ ਉਸ ਦੀ ਲੋੜ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every student in the district will read fluently by the end of the year.",
          "साल के अंत तक ज़िले का हर विद्यार्थी धाराप्रवाह पढ़ने लगेगा।",
          "ਸਾਲ ਦੇ ਅੰਤ ਤੱਕ ਜ਼ਿਲ੍ਹੇ ਦਾ ਹਰ ਵਿਦਿਆਰਥੀ ਰਵਾਨੀ ਨਾਲ ਪੜ੍ਹਨ ਲੱਗ ਪਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The officer only expects reading levels to improve; 'every student' reading fluently is an extreme result.",
          "अधिकारी केवल पढ़ने का स्तर सुधरने की उम्मीद करते हैं; 'हर विद्यार्थी' के धाराप्रवाह पढ़ने की बात बढ़ा-चढ़ाकर कहा गया परिणाम है।",
          "ਅਫ਼ਸਰ ਸਿਰਫ਼ ਪੜ੍ਹਨ ਦਾ ਪੱਧਰ ਸੁਧਰਨ ਦੀ ਉਮੀਦ ਕਰਦੇ ਹਨ; 'ਹਰ ਵਿਦਿਆਰਥੀ' ਦੇ ਰਵਾਨੀ ਨਾਲ ਪੜ੍ਹਨ ਦੀ ਗੱਲ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਿਹਾ ਨਤੀਜਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL009-TRADER-LOANS",
    ql: "STA-QL-009",
    difficulty: "MEDIUM",
    passage: t(
      "Several government banks have reported a rise in loans that small traders are failing to repay. To check this, one bank has decided to give new loans to small traders only after studying their digital payment records for the past twelve months. A senior officer said the step will help the bank lend to traders who are more likely to repay. Traders who accept payments only in cash may find it harder to get loans under the new rule.",
      "कई सरकारी बैंकों ने बताया है कि छोटे व्यापारियों द्वारा न चुकाए जा रहे ऋण बढ़ गए हैं। इस पर रोक लगाने के लिए एक बैंक ने तय किया है कि वह छोटे व्यापारियों को नया ऋण पिछले बारह महीनों के उनके डिजिटल भुगतान के ब्योरे की जाँच के बाद ही देगा। एक वरिष्ठ अधिकारी ने कहा कि इस कदम से बैंक उन व्यापारियों को ऋण दे सकेगा जिनके ऋण चुकाने की संभावना अधिक है। जो व्यापारी केवल नकद भुगतान लेते हैं, उन्हें नए नियम के तहत ऋण पाने में कठिनाई हो सकती है।",
      "ਕਈ ਸਰਕਾਰੀ ਬੈਂਕਾਂ ਨੇ ਦੱਸਿਆ ਹੈ ਕਿ ਛੋਟੇ ਵਪਾਰੀਆਂ ਵੱਲੋਂ ਨਾ ਮੋੜੇ ਜਾ ਰਹੇ ਕਰਜ਼ੇ ਵਧ ਗਏ ਹਨ। ਇਸ ਨੂੰ ਰੋਕਣ ਲਈ ਇੱਕ ਬੈਂਕ ਨੇ ਤੈਅ ਕੀਤਾ ਹੈ ਕਿ ਉਹ ਛੋਟੇ ਵਪਾਰੀਆਂ ਨੂੰ ਨਵਾਂ ਕਰਜ਼ਾ ਪਿਛਲੇ ਬਾਰਾਂ ਮਹੀਨਿਆਂ ਦੇ ਉਨ੍ਹਾਂ ਦੇ ਡਿਜੀਟਲ ਭੁਗਤਾਨ ਦੇ ਵੇਰਵੇ ਦੀ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਹੀ ਦੇਵੇਗਾ। ਇੱਕ ਉੱਚ ਅਧਿਕਾਰੀ ਨੇ ਕਿਹਾ ਕਿ ਇਸ ਕਦਮ ਨਾਲ ਬੈਂਕ ਉਨ੍ਹਾਂ ਵਪਾਰੀਆਂ ਨੂੰ ਕਰਜ਼ਾ ਦੇ ਸਕੇਗਾ ਜਿਨ੍ਹਾਂ ਵੱਲੋਂ ਕਰਜ਼ਾ ਮੋੜਨ ਦੀ ਸੰਭਾਵਨਾ ਵੱਧ ਹੈ। ਜੋ ਵਪਾਰੀ ਸਿਰਫ਼ ਨਕਦ ਭੁਗਤਾਨ ਲੈਂਦੇ ਹਨ, ਉਨ੍ਹਾਂ ਨੂੰ ਨਵੇਂ ਨਿਯਮ ਅਧੀਨ ਕਰਜ਼ਾ ਲੈਣ ਵਿੱਚ ਔਖ ਹੋ ਸਕਦੀ ਹੈ।",
    ),
    choices: [
      {
        text: t(
          "A trader's digital payment record gives useful information about whether the trader can repay a loan.",
          "किसी व्यापारी के डिजिटल भुगतान के ब्योरे से उपयोगी जानकारी मिलती है कि वह ऋण चुका सकता है या नहीं।",
          "ਕਿਸੇ ਵਪਾਰੀ ਦੇ ਡਿਜੀਟਲ ਭੁਗਤਾਨ ਦੇ ਵੇਰਵੇ ਤੋਂ ਲਾਹੇਵੰਦ ਜਾਣਕਾਰੀ ਮਿਲਦੀ ਹੈ ਕਿ ਉਹ ਕਰਜ਼ਾ ਮੋੜ ਸਕਦਾ ਹੈ ਜਾਂ ਨਹੀਂ।",
        ),
        implicit: true,
        why: t(
          "The bank studies these records to pick traders likely to repay; if the records told it nothing about repaying, the step would be useless.",
          "बैंक ऋण चुकाने वाले व्यापारियों को चुनने के लिए यह ब्योरा देखता है; यदि इससे चुकाने के बारे में कुछ पता न चले, तो यह कदम बेकार होगा।",
          "ਬੈਂਕ ਕਰਜ਼ਾ ਮੋੜਨ ਵਾਲੇ ਵਪਾਰੀਆਂ ਨੂੰ ਚੁਣਨ ਲਈ ਇਹ ਵੇਰਵਾ ਵੇਖਦਾ ਹੈ; ਜੇ ਇਸ ਤੋਂ ਮੋੜਨ ਬਾਰੇ ਕੁਝ ਪਤਾ ਨਾ ਲੱਗੇ, ਤਾਂ ਇਹ ਕਦਮ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Small traders who take loans never repay them.",
          "ऋण लेने वाले छोटे व्यापारी उसे कभी नहीं चुकाते।",
          "ਕਰਜ਼ਾ ਲੈਣ ਵਾਲੇ ਛੋਟੇ ਵਪਾਰੀ ਉਸ ਨੂੰ ਕਦੇ ਨਹੀਂ ਮੋੜਦੇ।",
        ),
        implicit: false,
        why: t(
          "The passage speaks of a rise in unpaid loans, not of every trader failing; 'never' is extreme, and the bank still plans to lend.",
          "अनुच्छेद न चुकाए गए ऋणों के बढ़ने की बात करता है, हर व्यापारी के न चुकाने की नहीं; 'कभी नहीं' अतिशयोक्ति है, और बैंक अब भी ऋण देना चाहता है।",
          "ਪੈਰਾ ਨਾ ਮੋੜੇ ਗਏ ਕਰਜ਼ਿਆਂ ਦੇ ਵਧਣ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ, ਹਰ ਵਪਾਰੀ ਦੇ ਨਾ ਮੋੜਨ ਦੀ ਨਹੀਂ; 'ਕਦੇ ਨਹੀਂ' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ, ਅਤੇ ਬੈਂਕ ਅਜੇ ਵੀ ਕਰਜ਼ਾ ਦੇਣਾ ਚਾਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Traders who accept only cash may find it harder to get loans.",
          "केवल नकद लेने वाले व्यापारियों को ऋण पाने में कठिनाई हो सकती है।",
          "ਸਿਰਫ਼ ਨਕਦ ਲੈਣ ਵਾਲੇ ਵਪਾਰੀਆਂ ਨੂੰ ਕਰਜ਼ਾ ਲੈਣ ਵਿੱਚ ਔਖ ਹੋ ਸਕਦੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "This is said in the last sentence of the passage, so it is a stated point, not an assumption.",
          "यह अनुच्छेद के अंतिम वाक्य में कहा गया है, इसलिए यह कही गई बात है, पूर्वधारणा नहीं।",
          "ਇਹ ਪੈਰੇ ਦੇ ਆਖ਼ਰੀ ਵਾਕ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਹੀ ਗਈ ਗੱਲ ਹੈ, ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Other government banks will soon adopt the same rule.",
          "दूसरे सरकारी बैंक भी जल्द ही यही नियम अपना लेंगे।",
          "ਹੋਰ ਸਰਕਾਰੀ ਬੈਂਕ ਵੀ ਛੇਤੀ ਹੀ ਇਹੀ ਨਿਯਮ ਅਪਣਾ ਲੈਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "The decision is by one bank only; what other banks will do is an unsupported guess.",
          "यह निर्णय केवल एक बैंक का है; दूसरे बैंक क्या करेंगे, यह बिना आधार का अनुमान है।",
          "ਇਹ ਫ਼ੈਸਲਾ ਸਿਰਫ਼ ਇੱਕ ਬੈਂਕ ਦਾ ਹੈ; ਹੋਰ ਬੈਂਕ ਕੀ ਕਰਨਗੇ, ਇਹ ਬਿਨਾਂ ਆਧਾਰ ਦਾ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Loans given to large companies are always repaid on time.",
          "बड़ी कंपनियों को दिए गए ऋण हमेशा समय पर चुका दिए जाते हैं।",
          "ਵੱਡੀਆਂ ਕੰਪਨੀਆਂ ਨੂੰ ਦਿੱਤੇ ਕਰਜ਼ੇ ਹਮੇਸ਼ਾ ਸਮੇਂ ਸਿਰ ਮੋੜ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The passage does not compare small traders with large companies, and 'always' is an extreme word.",
          "अनुच्छेद में छोटे व्यापारियों की बड़ी कंपनियों से कोई तुलना नहीं है, और 'हमेशा' बढ़ा-चढ़ाकर कहा गया शब्द है।",
          "ਪੈਰੇ ਵਿੱਚ ਛੋਟੇ ਵਪਾਰੀਆਂ ਦੀ ਵੱਡੀਆਂ ਕੰਪਨੀਆਂ ਨਾਲ ਕੋਈ ਤੁਲਨਾ ਨਹੀਂ ਹੈ, ਅਤੇ 'ਹਮੇਸ਼ਾ' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਿਹਾ ਸ਼ਬਦ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL009-FERTILISER-SUBSIDY",
    ql: "STA-QL-009",
    difficulty: "HARD",
    passage: t(
      "The government has proposed that the fertiliser subsidy be paid directly into farmers' bank accounts instead of to fertiliser companies. At present, the subsidy is given to the companies, which then sell fertiliser to farmers at a low fixed price. Critics say that part of this cheap fertiliser goes to factories or is smuggled across the border. Under the new plan, farmers will buy fertiliser at the market price and receive the subsidy amount in their accounts. The government says this will ensure that the subsidy reaches only genuine farmers.",
      "सरकार ने प्रस्ताव रखा है कि उर्वरक अनुदान उर्वरक कंपनियों को देने के बजाय सीधे किसानों के बैंक खातों में डाला जाए। अभी यह अनुदान कंपनियों को मिलता है, जो फिर किसानों को कम तय दाम पर उर्वरक बेचती हैं। आलोचकों का कहना है कि इस सस्ते उर्वरक का कुछ हिस्सा कारख़ानों में चला जाता है या सीमा पार तस्करी कर दिया जाता है। नई योजना में किसान बाज़ार भाव पर उर्वरक ख़रीदेंगे और अनुदान की राशि उनके खातों में आएगी। सरकार का कहना है कि इससे अनुदान केवल असली किसानों तक पहुँचेगा।",
      "ਸਰਕਾਰ ਨੇ ਤਜਵੀਜ਼ ਰੱਖੀ ਹੈ ਕਿ ਖਾਦ ਸਬਸਿਡੀ ਖਾਦ ਕੰਪਨੀਆਂ ਨੂੰ ਦੇਣ ਦੀ ਥਾਂ ਸਿੱਧੀ ਕਿਸਾਨਾਂ ਦੇ ਬੈਂਕ ਖਾਤਿਆਂ ਵਿੱਚ ਪਾਈ ਜਾਵੇ। ਇਸ ਵੇਲੇ ਇਹ ਸਬਸਿਡੀ ਕੰਪਨੀਆਂ ਨੂੰ ਮਿਲਦੀ ਹੈ, ਜੋ ਫਿਰ ਕਿਸਾਨਾਂ ਨੂੰ ਘੱਟ ਤੈਅ ਕੀਮਤ ਉੱਤੇ ਖਾਦ ਵੇਚਦੀਆਂ ਹਨ। ਆਲੋਚਕਾਂ ਦਾ ਕਹਿਣਾ ਹੈ ਕਿ ਇਸ ਸਸਤੀ ਖਾਦ ਦਾ ਕੁਝ ਹਿੱਸਾ ਕਾਰਖ਼ਾਨਿਆਂ ਵਿੱਚ ਚਲਾ ਜਾਂਦਾ ਹੈ ਜਾਂ ਸਰਹੱਦ ਪਾਰ ਤਸਕਰੀ ਕਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਨਵੀਂ ਯੋਜਨਾ ਅਧੀਨ ਕਿਸਾਨ ਬਾਜ਼ਾਰ ਭਾਅ ਉੱਤੇ ਖਾਦ ਖ਼ਰੀਦਣਗੇ ਅਤੇ ਸਬਸਿਡੀ ਦੀ ਰਕਮ ਉਨ੍ਹਾਂ ਦੇ ਖਾਤਿਆਂ ਵਿੱਚ ਆਵੇਗੀ। ਸਰਕਾਰ ਦਾ ਕਹਿਣਾ ਹੈ ਕਿ ਇਸ ਨਾਲ ਸਬਸਿਡੀ ਸਿਰਫ਼ ਅਸਲੀ ਕਿਸਾਨਾਂ ਤੱਕ ਪਹੁੰਚੇਗੀ।",
    ),
    choices: [
      {
        text: t(
          "Farmers who need the subsidy have bank accounts into which it can be paid.",
          "जिन किसानों को अनुदान चाहिए, उनके ऐसे बैंक खाते हैं जिनमें यह राशि डाली जा सकती है।",
          "ਜਿਨ੍ਹਾਂ ਕਿਸਾਨਾਂ ਨੂੰ ਸਬਸਿਡੀ ਚਾਹੀਦੀ ਹੈ, ਉਨ੍ਹਾਂ ਦੇ ਅਜਿਹੇ ਬੈਂਕ ਖਾਤੇ ਹਨ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਇਹ ਰਕਮ ਪਾਈ ਜਾ ਸਕਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The plan is to pay the subsidy 'directly into farmers' bank accounts'; if farmers had no such accounts, the plan could not work.",
          "योजना अनुदान 'सीधे किसानों के बैंक खातों में' डालने की है; यदि किसानों के ऐसे खाते ही न हों, तो योजना चल नहीं सकती।",
          "ਯੋਜਨਾ ਸਬਸਿਡੀ 'ਸਿੱਧੀ ਕਿਸਾਨਾਂ ਦੇ ਬੈਂਕ ਖਾਤਿਆਂ ਵਿੱਚ' ਪਾਉਣ ਦੀ ਹੈ; ਜੇ ਕਿਸਾਨਾਂ ਦੇ ਅਜਿਹੇ ਖਾਤੇ ਹੀ ਨਾ ਹੋਣ, ਤਾਂ ਯੋਜਨਾ ਚੱਲ ਨਹੀਂ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "At present, the fertiliser subsidy is given to the companies.",
          "इस समय उर्वरक अनुदान कंपनियों को दिया जाता है।",
          "ਇਸ ਵੇਲੇ ਖਾਦ ਸਬਸਿਡੀ ਕੰਪਨੀਆਂ ਨੂੰ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The passage says this in its second sentence; a stated fact is not something taken for granted.",
          "अनुच्छेद के दूसरे वाक्य में यह बात कही गई है; कहा गया तथ्य मानी हुई बात नहीं होता।",
          "ਪੈਰੇ ਦੇ ਦੂਜੇ ਵਾਕ ਵਿੱਚ ਇਹ ਗੱਲ ਕਹੀ ਗਈ ਹੈ; ਕਿਹਾ ਗਿਆ ਤੱਥ ਮੰਨੀ ਹੋਈ ਗੱਲ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
      },
      {
        text: t(
          "Fertiliser companies have been cheating the government.",
          "उर्वरक कंपनियाँ सरकार को धोखा देती रही हैं।",
          "ਖਾਦ ਕੰਪਨੀਆਂ ਸਰਕਾਰ ਨੂੰ ਧੋਖਾ ਦਿੰਦੀਆਂ ਰਹੀਆਂ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "Critics only say that some cheap fertiliser goes to the wrong hands; they do not blame the companies, and the plan does not need this.",
          "आलोचक केवल इतना कहते हैं कि कुछ सस्ता उर्वरक ग़लत हाथों में जाता है; वे कंपनियों पर दोष नहीं लगाते, और योजना को इसकी ज़रूरत नहीं।",
          "ਆਲੋਚਕ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦੇ ਹਨ ਕਿ ਕੁਝ ਸਸਤੀ ਖਾਦ ਗ਼ਲਤ ਹੱਥਾਂ ਵਿੱਚ ਜਾਂਦੀ ਹੈ; ਉਹ ਕੰਪਨੀਆਂ ਉੱਤੇ ਦੋਸ਼ ਨਹੀਂ ਲਾਉਂਦੇ, ਅਤੇ ਯੋਜਨਾ ਨੂੰ ਇਸ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Under the new plan, no fertiliser will ever reach factories.",
          "नई योजना के बाद कोई भी उर्वरक कभी कारख़ानों तक नहीं पहुँचेगा।",
          "ਨਵੀਂ ਯੋਜਨਾ ਤੋਂ ਬਾਅਦ ਕੋਈ ਵੀ ਖਾਦ ਕਦੇ ਕਾਰਖ਼ਾਨਿਆਂ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚੇਗੀ।",
        ),
        implicit: false,
        why: t(
          "This is an extreme result of the plan, not an assumption behind it; 'no fertiliser ever' goes too far.",
          "यह योजना का बढ़ा-चढ़ाकर कहा गया परिणाम है, उसके पीछे की पूर्वधारणा नहीं; 'कोई भी कभी नहीं' बहुत आगे की बात है।",
          "ਇਹ ਯੋਜਨਾ ਦਾ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਿਹਾ ਨਤੀਜਾ ਹੈ, ਉਸ ਦੇ ਪਿੱਛੇ ਦੀ ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ; 'ਕੋਈ ਵੀ ਕਦੇ ਨਹੀਂ' ਬਹੁਤ ਅੱਗੇ ਦੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Farmers prefer receiving cash to buying cheap fertiliser.",
          "किसान सस्ता उर्वरक ख़रीदने की बजाय नकद राशि पाना पसंद करते हैं।",
          "ਕਿਸਾਨ ਸਸਤੀ ਖਾਦ ਖ਼ਰੀਦਣ ਦੀ ਥਾਂ ਨਕਦ ਰਕਮ ਲੈਣਾ ਪਸੰਦ ਕਰਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The plan aims to stop the subsidy from going to the wrong hands; it does not rely on what farmers like better.",
          "योजना का उद्देश्य अनुदान को ग़लत हाथों में जाने से रोकना है; वह किसानों की पसंद पर टिकी नहीं है।",
          "ਯੋਜਨਾ ਦਾ ਮਕਸਦ ਸਬਸਿਡੀ ਨੂੰ ਗ਼ਲਤ ਹੱਥਾਂ ਵਿੱਚ ਜਾਣ ਤੋਂ ਰੋਕਣਾ ਹੈ; ਉਹ ਕਿਸਾਨਾਂ ਦੀ ਪਸੰਦ ਉੱਤੇ ਟਿਕੀ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL009-FRAUD-AWARENESS",
    ql: "STA-QL-009",
    difficulty: "HARD",
    passage: t(
      "Complaints of online banking fraud have risen sharply in the last two years, especially among elderly customers. In most cases, the customer shares the secret code sent to their phone with a caller who claims to be a bank official. The Reserve Bank has now asked banks to run awareness messages in regional languages on television and radio. Every message must remind customers that no bank official ever asks for this code.",
      "पिछले दो वर्षों में ऑनलाइन बैंकिंग धोखाधड़ी की शिकायतें तेज़ी से बढ़ी हैं, ख़ासकर बुज़ुर्ग ग्राहकों में। ज़्यादातर मामलों में ग्राहक अपने फ़ोन पर आया गुप्त कोड ऐसे व्यक्ति को बता देते हैं जो फ़ोन करके ख़ुद को बैंक अधिकारी बताता है। रिज़र्व बैंक ने अब बैंकों से कहा है कि वे टेलीविज़न और रेडियो पर क्षेत्रीय भाषाओं में जागरूकता संदेश चलाएँ। हर संदेश में ग्राहकों को याद दिलाया जाना चाहिए कि कोई भी बैंक अधिकारी कभी यह कोड नहीं माँगता।",
      "ਪਿਛਲੇ ਦੋ ਸਾਲਾਂ ਵਿੱਚ ਆਨਲਾਈਨ ਬੈਂਕਿੰਗ ਧੋਖਾਧੜੀ ਦੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀਆਂ ਹਨ, ਖ਼ਾਸ ਕਰਕੇ ਬਜ਼ੁਰਗ ਗਾਹਕਾਂ ਵਿੱਚ। ਬਹੁਤੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਗਾਹਕ ਆਪਣੇ ਫ਼ੋਨ ਉੱਤੇ ਆਇਆ ਗੁਪਤ ਕੋਡ ਅਜਿਹੇ ਵਿਅਕਤੀ ਨੂੰ ਦੱਸ ਦਿੰਦੇ ਹਨ ਜੋ ਫ਼ੋਨ ਕਰਕੇ ਆਪਣੇ ਆਪ ਨੂੰ ਬੈਂਕ ਅਧਿਕਾਰੀ ਦੱਸਦਾ ਹੈ। ਰਿਜ਼ਰਵ ਬੈਂਕ ਨੇ ਹੁਣ ਬੈਂਕਾਂ ਨੂੰ ਕਿਹਾ ਹੈ ਕਿ ਉਹ ਟੈਲੀਵਿਜ਼ਨ ਅਤੇ ਰੇਡੀਓ ਉੱਤੇ ਖੇਤਰੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਜਾਗਰੂਕਤਾ ਸੁਨੇਹੇ ਚਲਾਉਣ। ਹਰ ਸੁਨੇਹੇ ਵਿੱਚ ਗਾਹਕਾਂ ਨੂੰ ਯਾਦ ਕਰਵਾਇਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ ਕਿ ਕੋਈ ਵੀ ਬੈਂਕ ਅਧਿਕਾਰੀ ਕਦੇ ਇਹ ਕੋਡ ਨਹੀਂ ਮੰਗਦਾ।",
    ),
    choices: [
      {
        text: t(
          "Customers who know how such frauds work are less likely to share the code.",
          "जो ग्राहक ऐसी धोखाधड़ी का तरीका जानते हैं, उनके कोड बताने की संभावना कम होती है।",
          "ਜੋ ਗਾਹਕ ਅਜਿਹੀ ਧੋਖਾਧੜੀ ਦਾ ਤਰੀਕਾ ਜਾਣਦੇ ਹਨ, ਉਨ੍ਹਾਂ ਵੱਲੋਂ ਕੋਡ ਦੱਸਣ ਦੀ ਸੰਭਾਵਨਾ ਘੱਟ ਹੁੰਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "Awareness messages can cut fraud only if informed customers are less likely to give away the code; otherwise the campaign is pointless.",
          "जागरूकता संदेश धोखाधड़ी तभी घटा सकते हैं जब जानकार ग्राहक कोड कम बताएँ; वरना यह अभियान बेकार है।",
          "ਜਾਗਰੂਕਤਾ ਸੁਨੇਹੇ ਧੋਖਾਧੜੀ ਤਾਂ ਹੀ ਘਟਾ ਸਕਦੇ ਹਨ ਜੇ ਜਾਣਕਾਰ ਗਾਹਕ ਕੋਡ ਘੱਟ ਦੱਸਣ; ਨਹੀਂ ਤਾਂ ਇਹ ਮੁਹਿੰਮ ਬੇਕਾਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "In most cases of such fraud, customers share the code with a fake caller.",
          "ऐसी धोखाधड़ी के ज़्यादातर मामलों में ग्राहक नकली फ़ोन करने वाले को कोड बता देते हैं।",
          "ਅਜਿਹੀ ਧੋਖਾਧੜੀ ਦੇ ਬਹੁਤੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਗਾਹਕ ਨਕਲੀ ਫ਼ੋਨ ਕਰਨ ਵਾਲੇ ਨੂੰ ਕੋਡ ਦੱਸ ਦਿੰਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The second sentence of the passage says this directly, so it is a stated fact, not an assumption.",
          "अनुच्छेद का दूसरा वाक्य यही सीधे कहता है, इसलिए यह कहा गया तथ्य है, पूर्वधारणा नहीं।",
          "ਪੈਰੇ ਦਾ ਦੂਜਾ ਵਾਕ ਇਹੀ ਸਿੱਧਾ ਕਹਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਿਹਾ ਗਿਆ ਤੱਥ ਹੈ, ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Elderly customers cannot use online banking safely at all.",
          "बुज़ुर्ग ग्राहक ऑनलाइन बैंकिंग का बिल्कुल भी सुरक्षित उपयोग नहीं कर सकते।",
          "ਬਜ਼ੁਰਗ ਗਾਹਕ ਆਨਲਾਈਨ ਬੈਂਕਿੰਗ ਦੀ ਬਿਲਕੁਲ ਵੀ ਸੁਰੱਖਿਅਤ ਵਰਤੋਂ ਨਹੀਂ ਕਰ ਸਕਦੇ।",
        ),
        implicit: false,
        why: t(
          "The passage says complaints are higher among the elderly, not that none of them can bank safely; 'at all' is extreme.",
          "अनुच्छेद कहता है कि बुज़ुर्गों में शिकायतें ज़्यादा हैं, यह नहीं कि कोई भी बुज़ुर्ग सुरक्षित बैंकिंग नहीं कर सकता; 'बिल्कुल भी' अतिशयोक्ति है।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਬਜ਼ੁਰਗਾਂ ਵਿੱਚ ਸ਼ਿਕਾਇਤਾਂ ਵੱਧ ਹਨ, ਇਹ ਨਹੀਂ ਕਿ ਕੋਈ ਵੀ ਬਜ਼ੁਰਗ ਸੁਰੱਖਿਅਤ ਬੈਂਕਿੰਗ ਨਹੀਂ ਕਰ ਸਕਦਾ; 'ਬਿਲਕੁਲ ਵੀ' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Real bank officials have been asking customers for this code.",
          "असली बैंक अधिकारी ग्राहकों से यह कोड माँगते रहे हैं।",
          "ਅਸਲੀ ਬੈਂਕ ਅਧਿਕਾਰੀ ਗਾਹਕਾਂ ਤੋਂ ਇਹ ਕੋਡ ਮੰਗਦੇ ਰਹੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The messages must say that 'no bank official ever asks for this code', so this goes against the passage.",
          "संदेशों में कहा जाना है कि 'कोई भी बैंक अधिकारी कभी यह कोड नहीं माँगता', इसलिए यह बात अनुच्छेद के उलट है।",
          "ਸੁਨੇਹਿਆਂ ਵਿੱਚ ਕਿਹਾ ਜਾਣਾ ਹੈ ਕਿ 'ਕੋਈ ਵੀ ਬੈਂਕ ਅਧਿਕਾਰੀ ਕਦੇ ਇਹ ਕੋਡ ਨਹੀਂ ਮੰਗਦਾ', ਇਸ ਲਈ ਇਹ ਗੱਲ ਪੈਰੇ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "Messages in English would reach more customers than messages in regional languages.",
          "अंग्रेज़ी के संदेश क्षेत्रीय भाषाओं के संदेशों से ज़्यादा ग्राहकों तक पहुँचेंगे।",
          "ਅੰਗਰੇਜ਼ੀ ਦੇ ਸੁਨੇਹੇ ਖੇਤਰੀ ਭਾਸ਼ਾਵਾਂ ਦੇ ਸੁਨੇਹਿਆਂ ਨਾਲੋਂ ਵੱਧ ਗਾਹਕਾਂ ਤੱਕ ਪਹੁੰਚਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "The Reserve Bank chose regional languages, so it does not believe English would reach more people; this reverses its thinking.",
          "रिज़र्व बैंक ने क्षेत्रीय भाषाएँ चुनीं, इसलिए वह नहीं मानता कि अंग्रेज़ी ज़्यादा लोगों तक पहुँचेगी; यह उसकी सोच के उलट है।",
          "ਰਿਜ਼ਰਵ ਬੈਂਕ ਨੇ ਖੇਤਰੀ ਭਾਸ਼ਾਵਾਂ ਚੁਣੀਆਂ, ਇਸ ਲਈ ਉਹ ਨਹੀਂ ਮੰਨਦਾ ਕਿ ਅੰਗਰੇਜ਼ੀ ਵੱਧ ਲੋਕਾਂ ਤੱਕ ਪਹੁੰਚੇਗੀ; ਇਹ ਉਸ ਦੀ ਸੋਚ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL009-DEPOSIT-INSURANCE",
    ql: "STA-QL-009",
    difficulty: "HARD",
    passage: t(
      "The government has raised the insurance cover on bank deposits from 1 lakh rupees to 5 lakh rupees per depositor in each bank. This means that if a bank fails, each depositor will get back up to 5 lakh rupees of their money. Officials said the change was made to increase people's trust in smaller banks, especially cooperative banks, where many depositors lost money in recent years. Experts, however, point out that deposits above 5 lakh rupees in a single bank are still not protected.",
      "सरकार ने बैंक जमा पर बीमा सुरक्षा को हर बैंक में प्रति जमाकर्ता 1 लाख रुपये से बढ़ाकर 5 लाख रुपये कर दिया है। इसका अर्थ है कि यदि कोई बैंक डूब जाता है, तो हर जमाकर्ता को उसके 5 लाख रुपये तक वापस मिलेंगे। अधिकारियों ने कहा कि यह बदलाव छोटे बैंकों, ख़ासकर सहकारी बैंकों, पर लोगों का भरोसा बढ़ाने के लिए किया गया है, जहाँ हाल के वर्षों में कई जमाकर्ताओं का पैसा डूब गया था। हालाँकि विशेषज्ञ बताते हैं कि एक ही बैंक में 5 लाख रुपये से अधिक की जमा अब भी सुरक्षित नहीं है।",
      "ਸਰਕਾਰ ਨੇ ਬੈਂਕ ਜਮ੍ਹਾਂ ਰਕਮਾਂ ਉੱਤੇ ਬੀਮਾ ਸੁਰੱਖਿਆ ਨੂੰ ਹਰ ਬੈਂਕ ਵਿੱਚ ਪ੍ਰਤੀ ਜਮ੍ਹਾਂਕਰਤਾ 1 ਲੱਖ ਰੁਪਏ ਤੋਂ ਵਧਾ ਕੇ 5 ਲੱਖ ਰੁਪਏ ਕਰ ਦਿੱਤਾ ਹੈ। ਇਸ ਦਾ ਅਰਥ ਹੈ ਕਿ ਜੇ ਕੋਈ ਬੈਂਕ ਡੁੱਬ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਹਰ ਜਮ੍ਹਾਂਕਰਤਾ ਨੂੰ ਉਸ ਦੇ 5 ਲੱਖ ਰੁਪਏ ਤੱਕ ਵਾਪਸ ਮਿਲਣਗੇ। ਅਧਿਕਾਰੀਆਂ ਨੇ ਕਿਹਾ ਕਿ ਇਹ ਤਬਦੀਲੀ ਛੋਟੇ ਬੈਂਕਾਂ, ਖ਼ਾਸ ਕਰਕੇ ਸਹਿਕਾਰੀ ਬੈਂਕਾਂ, ਉੱਤੇ ਲੋਕਾਂ ਦਾ ਭਰੋਸਾ ਵਧਾਉਣ ਲਈ ਕੀਤੀ ਗਈ ਹੈ, ਜਿੱਥੇ ਪਿਛਲੇ ਕੁਝ ਸਾਲਾਂ ਵਿੱਚ ਕਈ ਜਮ੍ਹਾਂਕਰਤਾਵਾਂ ਦਾ ਪੈਸਾ ਡੁੱਬ ਗਿਆ ਸੀ। ਹਾਲਾਂਕਿ ਮਾਹਿਰ ਦੱਸਦੇ ਹਨ ਕਿ ਇੱਕੋ ਬੈਂਕ ਵਿੱਚ 5 ਲੱਖ ਰੁਪਏ ਤੋਂ ਵੱਧ ਦੀ ਜਮ੍ਹਾਂ ਰਕਮ ਅਜੇ ਵੀ ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਹੈ।",
    ),
    choices: [
      {
        text: t(
          "People are more willing to keep money in a bank when they know their deposits are protected.",
          "जब लोगों को पता हो कि उनकी जमा सुरक्षित है, तो वे बैंक में पैसा रखने को अधिक तैयार रहते हैं।",
          "ਜਦੋਂ ਲੋਕਾਂ ਨੂੰ ਪਤਾ ਹੋਵੇ ਕਿ ਉਨ੍ਹਾਂ ਦੀ ਜਮ੍ਹਾਂ ਰਕਮ ਸੁਰੱਖਿਅਤ ਹੈ, ਤਾਂ ਉਹ ਬੈਂਕ ਵਿੱਚ ਪੈਸਾ ਰੱਖਣ ਲਈ ਵੱਧ ਤਿਆਰ ਰਹਿੰਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The cover was raised 'to increase people's trust'; if protection did not affect people's trust, raising it for this aim would be pointless.",
          "सुरक्षा 'लोगों का भरोसा बढ़ाने के लिए' बढ़ाई गई; यदि सुरक्षा से भरोसे पर कोई असर न पड़े, तो इस उद्देश्य से इसे बढ़ाना बेकार होगा।",
          "ਸੁਰੱਖਿਆ 'ਲੋਕਾਂ ਦਾ ਭਰੋਸਾ ਵਧਾਉਣ ਲਈ' ਵਧਾਈ ਗਈ; ਜੇ ਸੁਰੱਖਿਆ ਨਾਲ ਭਰੋਸੇ ਉੱਤੇ ਕੋਈ ਅਸਰ ਨਾ ਪਵੇ, ਤਾਂ ਇਸ ਮਕਸਦ ਨਾਲ ਇਸ ਨੂੰ ਵਧਾਉਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Many depositors of cooperative banks lost money in recent years.",
          "हाल के वर्षों में सहकारी बैंकों के कई जमाकर्ताओं का पैसा डूबा।",
          "ਪਿਛਲੇ ਕੁਝ ਸਾਲਾਂ ਵਿੱਚ ਸਹਿਕਾਰੀ ਬੈਂਕਾਂ ਦੇ ਕਈ ਜਮ੍ਹਾਂਕਰਤਾਵਾਂ ਦਾ ਪੈਸਾ ਡੁੱਬਿਆ।",
        ),
        implicit: false,
        why: t(
          "This is stated in the third sentence of the passage, so it is a given fact and not an assumption.",
          "यह अनुच्छेद के तीसरे वाक्य में कहा गया है, इसलिए यह दिया हुआ तथ्य है, पूर्वधारणा नहीं।",
          "ਇਹ ਪੈਰੇ ਦੇ ਤੀਜੇ ਵਾਕ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਇਹ ਦਿੱਤਾ ਹੋਇਆ ਤੱਥ ਹੈ, ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "From now on, depositors will never lose any money in a bank.",
          "अब किसी भी जमाकर्ता का पैसा बैंक में कभी नहीं डूबेगा।",
          "ਹੁਣ ਕਿਸੇ ਵੀ ਜਮ੍ਹਾਂਕਰਤਾ ਦਾ ਪੈਸਾ ਬੈਂਕ ਵਿੱਚ ਕਦੇ ਨਹੀਂ ਡੁੱਬੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The cover protects only up to 5 lakh rupees, and experts point out the gap above it; 'never again' is extreme.",
          "सुरक्षा केवल 5 लाख रुपये तक है, और विशेषज्ञ उससे ऊपर की कमी बताते हैं; 'कभी नहीं' बढ़ा-चढ़ाकर कही गई बात है।",
          "ਸੁਰੱਖਿਆ ਸਿਰਫ਼ 5 ਲੱਖ ਰੁਪਏ ਤੱਕ ਹੈ, ਅਤੇ ਮਾਹਿਰ ਉਸ ਤੋਂ ਉੱਪਰ ਦੀ ਕਮੀ ਦੱਸਦੇ ਹਨ; 'ਕਦੇ ਨਹੀਂ' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Large banks will now lose their customers to cooperative banks.",
          "अब बड़े बैंकों के ग्राहक सहकारी बैंकों में चले जाएँगे।",
          "ਹੁਣ ਵੱਡੇ ਬੈਂਕਾਂ ਦੇ ਗਾਹਕ ਸਹਿਕਾਰੀ ਬੈਂਕਾਂ ਵਿੱਚ ਚਲੇ ਜਾਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "The cover applies to every bank; customers moving away from large banks is an unsupported guess about the result.",
          "यह सुरक्षा हर बैंक पर लागू है; बड़े बैंकों से ग्राहकों के हटने की बात परिणाम के बारे में बिना आधार का अनुमान है।",
          "ਇਹ ਸੁਰੱਖਿਆ ਹਰ ਬੈਂਕ ਉੱਤੇ ਲਾਗੂ ਹੈ; ਵੱਡੇ ਬੈਂਕਾਂ ਤੋਂ ਗਾਹਕਾਂ ਦੇ ਹਟਣ ਦੀ ਗੱਲ ਨਤੀਜੇ ਬਾਰੇ ਬਿਨਾਂ ਆਧਾਰ ਦਾ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Deposits above 5 lakh rupees in a single bank are now fully protected.",
          "एक ही बैंक में 5 लाख रुपये से अधिक की जमा अब पूरी तरह सुरक्षित है।",
          "ਇੱਕੋ ਬੈਂਕ ਵਿੱਚ 5 ਲੱਖ ਰੁਪਏ ਤੋਂ ਵੱਧ ਦੀ ਜਮ੍ਹਾਂ ਰਕਮ ਹੁਣ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੁਰੱਖਿਅਤ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Experts say such deposits are 'still not protected', so this goes against the passage.",
          "विशेषज्ञ कहते हैं कि ऐसी जमा 'अब भी सुरक्षित नहीं' है, इसलिए यह बात अनुच्छेद के उलट है।",
          "ਮਾਹਿਰ ਕਹਿੰਦੇ ਹਨ ਕਿ ਅਜਿਹੀ ਜਮ੍ਹਾਂ ਰਕਮ 'ਅਜੇ ਵੀ ਸੁਰੱਖਿਅਤ ਨਹੀਂ' ਹੈ, ਇਸ ਲਈ ਇਹ ਗੱਲ ਪੈਰੇ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
    ],
  },
];
