import type { ReviewedGeoQuestionV1 } from "../geo-native-corrections-v1";

// Options are keyed by canonical English so shuffling preserves the answer.
export const GEO_MIN_NATIVE_CP001_V1: Readonly<Record<string, ReviewedGeoQuestionV1>> = {
  "GEO-MIN-001-CP001-Q001": {
    "englishStem": "Which statement correctly defines a mineral in geography?",
    "hi": {
      "stem": "भूगोल में खनिज की सही परिभाषा कौन-सी है?",
      "options": {
        "Any rock used for construction": "निर्माण में उपयोग की जाने वाली कोई भी चट्टान",
        "Any material extracted from a mine": "खान से निकाला गया कोई भी पदार्थ",
        "A naturally occurring homogeneous substance with a definable internal structure": "प्राकृतिक रूप से मिलने वाला समरूप पदार्थ जिसकी आंतरिक संरचना निश्चित हो",
        "A manufactured substance with metallic properties": "धात्विक गुणों वाला निर्मित पदार्थ"
      },
      "explanation": "खनिज प्राकृतिक रूप से मिलने वाला समरूप पदार्थ है जिसकी आंतरिक संरचना निश्चित होती है। चट्टान में एक या अनेक खनिज हो सकते हैं; इसलिए दोनों शब्द समानार्थी नहीं हैं।"
    },
    "pa": {
      "stem": "ਭੂਗੋਲ ਵਿੱਚ ਖਣਿਜ ਦੀ ਸਹੀ ਪਰਿਭਾਸ਼ਾ ਕਿਹੜੀ ਹੈ?",
      "options": {
        "Any rock used for construction": "ਉਸਾਰੀ ਲਈ ਵਰਤੀ ਜਾਣ ਵਾਲੀ ਕੋਈ ਵੀ ਚੱਟਾਨ",
        "Any material extracted from a mine": "ਖਾਣ ਵਿੱਚੋਂ ਕੱਢਿਆ ਕੋਈ ਵੀ ਪਦਾਰਥ",
        "A naturally occurring homogeneous substance with a definable internal structure": "ਕੁਦਰਤੀ ਤੌਰ ਉੱਤੇ ਮਿਲਣ ਵਾਲਾ ਸਮਰੂਪੀ ਪਦਾਰਥ ਜਿਸ ਦੀ ਅੰਦਰੂਨੀ ਬਣਤਰ ਨਿਸ਼ਚਿਤ ਹੋਵੇ",
        "A manufactured substance with metallic properties": "ਧਾਤੂ ਗੁਣਾਂ ਵਾਲਾ ਬਣਾਇਆ ਹੋਇਆ ਪਦਾਰਥ"
      },
      "explanation": "ਖਣਿਜ ਕੁਦਰਤੀ ਤੌਰ ਉੱਤੇ ਮਿਲਣ ਵਾਲਾ ਸਮਰੂਪੀ ਪਦਾਰਥ ਹੈ ਜਿਸ ਦੀ ਅੰਦਰੂਨੀ ਬਣਤਰ ਨਿਸ਼ਚਿਤ ਹੁੰਦੀ ਹੈ। ਚੱਟਾਨ ਵਿੱਚ ਇੱਕ ਜਾਂ ਕਈ ਖਣਿਜ ਹੋ ਸਕਦੇ ਹਨ; ਇਸ ਲਈ ਦੋਵੇਂ ਸ਼ਬਦ ਇੱਕੋ ਅਰਥ ਨਹੀਂ ਰੱਖਦੇ।"
    }
  },
  "GEO-MIN-001-CP001-Q002": {
    "englishStem": "A geographer finds a naturally formed substance with a definite internal structure. How should it be classified?",
    "hi": {
      "stem": "एक भूगोलवेत्ता को निश्चित आंतरिक संरचना वाला एक प्राकृतिक पदार्थ मिलता है। इसे किस वर्ग में रखा जाएगा?",
      "options": {
        "As an ore in every case": "हर स्थिति में अयस्क",
        "As a sedimentary rock only": "केवल अवसादी चट्टान",
        "As an industrial product": "औद्योगिक उत्पाद",
        "As a mineral": "खनिज"
      },
      "explanation": "प्राकृतिक उत्पत्ति और निश्चित आंतरिक संरचना खनिज की पहचान हैं। अयस्क एक आर्थिक अवधारणा है; प्रत्येक खनिज अयस्क नहीं होता।"
    },
    "pa": {
      "stem": "ਇੱਕ ਭੂਗੋਲ ਵਿਗਿਆਨੀ ਨੂੰ ਕੁਦਰਤੀ ਤੌਰ ’ਤੇ ਬਣਿਆ ਇੱਕ ਪਦਾਰਥ ਮਿਲਦਾ ਹੈ ਜਿਸ ਦੀ ਅੰਦਰੂਨੀ ਬਣਤਰ ਨਿਸ਼ਚਿਤ ਹੈ। ਇਸ ਨੂੰ ਕਿਸ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਰੱਖਿਆ ਜਾਵੇ?",
      "options": {
        "As an ore in every case": "ਹਰ ਹਾਲਤ ਵਿੱਚ ਅਯਸਕ",
        "As a sedimentary rock only": "ਕੇਵਲ ਤਲਛਟੀ ਚੱਟਾਨ",
        "As an industrial product": "ਉਦਯੋਗਿਕ ਉਤਪਾਦ",
        "As a mineral": "ਖਣਿਜ"
      },
      "explanation": "ਕੁਦਰਤੀ ਉਤਪੱਤੀ ਅਤੇ ਨਿਸ਼ਚਿਤ ਅੰਦਰੂਨੀ ਬਣਤਰ ਖਣਿਜ ਦੀ ਪਛਾਣ ਹਨ। ਅਯਸਕ ਇੱਕ ਆਰਥਿਕ ਧਾਰਨਾ ਹੈ; ਹਰ ਖਣਿਜ ਅਯਸਕ ਨਹੀਂ ਹੁੰਦਾ।"
    }
  },
  "GEO-MIN-001-CP001-Q003": {
    "englishStem": "Consider the statements: I. Minerals occur naturally. II. Every mineral is necessarily an ore. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. खनिज प्राकृतिक रूप से पाए जाते हैं। II. हर खनिज अनिवार्य रूप से अयस्क होता है। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न I सही है, न II"
      },
      "explanation": "खनिज प्राकृतिक पदार्थ हैं। केवल कुछ खनिज भंडारों से लाभकारी ढंग से उपयोगी पदार्थ निकालना संभव होता है, इसलिए हर खनिज अयस्क नहीं है। कथन I सही और II गलत है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਖਣਿਜ ਕੁਦਰਤੀ ਤੌਰ ’ਤੇ ਮਿਲਦੇ ਹਨ। II. ਹਰ ਖਣਿਜ ਲਾਜ਼ਮੀ ਤੌਰ ’ਤੇ ਧਾਤੂ ਅਯਸਕ ਹੁੰਦਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II"
      },
      "explanation": "ਖਣਿਜ ਕੁਦਰਤੀ ਪਦਾਰਥ ਹਨ। ਕੇਵਲ ਕੁਝ ਖਣਿਜ ਭੰਡਾਰਾਂ ਵਿੱਚੋਂ ਲਾਭਕਾਰੀ ਢੰਗ ਨਾਲ ਵਰਤੋਂਯੋਗ ਪਦਾਰਥ ਕੱਢਣਾ ਸੰਭਵ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਖਣਿਜ ਅਯਸਕ ਨਹੀਂ ਹੈ। ਕਥਨ I ਸਹੀ ਅਤੇ II ਗ਼ਲਤ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q004": {
    "englishStem": "Which pair is correctly matched in Mineral meaning and basic character?",
    "hi": {
      "stem": "खनिज की परिभाषा और मूल विशेषताओं के बारे में कौन-सी जोड़ी सही है?",
      "options": {
        "Ore — every mineral found in the crust": "अयस्क—भूपर्पटी में मिलने वाला प्रत्येक खनिज",
        "Mineral — naturally occurring homogeneous substance": "खनिज—प्राकृतिक रूप से मिलने वाला समरूप पदार्थ",
        "Rock — always made of one mineral": "चट्टान—हमेशा केवल एक खनिज से बनी",
        "Mineral — necessarily metallic": "खनिज—अनिवार्य रूप से धात्विक"
      },
      "explanation": "खनिज की पहचान प्राकृतिक उत्पत्ति और विशिष्ट आंतरिक संरचना है। अयस्क से आर्थिक रूप से उपयोगी पदार्थ निकाला जा सकता है, जबकि चट्टान में अनेक खनिज हो सकते हैं।"
    },
    "pa": {
      "stem": "ਖਣਿਜ ਦੀ ਪਰਿਭਾਸ਼ਾ ਅਤੇ ਮੁੱਢਲੀਆਂ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਬਾਰੇ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Ore — every mineral found in the crust": "ਅਯਸਕ—ਧਰਤੀ ਦੀ ਪੇਪੜੀ ਵਿੱਚ ਮਿਲਣ ਵਾਲਾ ਹਰ ਖਣਿਜ",
        "Mineral — naturally occurring homogeneous substance": "ਖਣਿਜ—ਕੁਦਰਤੀ ਤੌਰ ਉੱਤੇ ਮਿਲਣ ਵਾਲਾ ਸਮਰੂਪੀ ਪਦਾਰਥ",
        "Rock — always made of one mineral": "ਚੱਟਾਨ—ਹਮੇਸ਼ਾ ਕੇਵਲ ਇੱਕ ਖਣਿਜ ਤੋਂ ਬਣੀ",
        "Mineral — necessarily metallic": "ਖਣਿਜ—ਲਾਜ਼ਮੀ ਤੌਰ ਉੱਤੇ ਧਾਤੂ"
      },
      "explanation": "ਖਣਿਜ ਦੀ ਪਛਾਣ ਕੁਦਰਤੀ ਉਤਪੱਤੀ ਅਤੇ ਖ਼ਾਸ ਅੰਦਰੂਨੀ ਬਣਤਰ ਹੈ। ਅਯਸਕ ਵਿੱਚੋਂ ਆਰਥਿਕ ਤੌਰ ਉੱਤੇ ਵਰਤੋਂਯੋਗ ਪਦਾਰਥ ਕੱਢਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਜਦਕਿ ਚੱਟਾਨ ਵਿੱਚ ਕਈ ਖਣਿਜ ਹੋ ਸਕਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q005": {
    "englishStem": "Why can two rocks of the same rock type contain different mineral combinations?",
    "hi": {
      "stem": "एक ही प्रकार की दो चट्टानों में अलग-अलग खनिज क्यों हो सकते हैं?",
      "options": {
        "Every rock is a pure mineral": "प्रत्येक चट्टान शुद्ध खनिज है",
        "Minerals occur only in sedimentary rocks": "खनिज केवल अवसादी चट्टानों में मिलते हैं",
        "Rocks may be aggregates of different minerals": "चट्टानें विभिन्न खनिजों का समुच्चय हो सकती हैं",
        "Rock composition is fixed throughout India": "पूरे भारत में चट्टानों का संघटन एक जैसा है"
      },
      "explanation": "चट्टान प्रायः एक या अधिक खनिजों से बनती है। खनिजों का मिश्रण बदल सकता है, इसलिए एक ही व्यापक चट्टान समूह का खनिज संघटन हमेशा समान नहीं होता।"
    },
    "pa": {
      "stem": "ਇੱਕੋ ਕਿਸਮ ਦੀਆਂ ਦੋ ਚੱਟਾਨਾਂ ਵਿੱਚ ਵੱਖੋ-ਵੱਖਰੇ ਖਣਿਜ ਕਿਉਂ ਹੋ ਸਕਦੇ ਹਨ?",
      "options": {
        "Every rock is a pure mineral": "ਹਰ ਚੱਟਾਨ ਸ਼ੁੱਧ ਖਣਿਜ ਹੈ",
        "Minerals occur only in sedimentary rocks": "ਖਣਿਜ ਕੇਵਲ ਤਲਛਟੀ ਚੱਟਾਨਾਂ ਵਿੱਚ ਮਿਲਦੇ ਹਨ",
        "Rocks may be aggregates of different minerals": "ਚੱਟਾਨਾਂ ਵੱਖ-ਵੱਖ ਖਣਿਜਾਂ ਦਾ ਇਕੱਠ ਹੋ ਸਕਦੀਆਂ ਹਨ",
        "Rock composition is fixed throughout India": "ਸਾਰੇ ਭਾਰਤ ਵਿੱਚ ਚੱਟਾਨਾਂ ਦੀ ਬਣਤਰ ਇੱਕੋ ਜਿਹੀ ਹੈ"
      },
      "explanation": "ਚੱਟਾਨ ਆਮ ਤੌਰ ਉੱਤੇ ਇੱਕ ਜਾਂ ਕਈ ਖਣਿਜਾਂ ਤੋਂ ਬਣਦੀ ਹੈ। ਖਣਿਜਾਂ ਦਾ ਮਿਸ਼ਰਣ ਬਦਲ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਇੱਕੋ ਵੱਡੇ ਚੱਟਾਨ ਸਮੂਹ ਵਿੱਚ ਖਣਿਜਾਂ ਦੀ ਬਣਤਰ ਹਮੇਸ਼ਾ ਇੱਕੋ ਜਿਹੀ ਨਹੀਂ ਹੁੰਦੀ।"
    }
  },
  "GEO-MIN-001-CP001-Q006": {
    "englishStem": "A question asks for the most precise distinction between a mineral and an ore. Which response is correct?",
    "hi": {
      "stem": "खनिज और अयस्क के बीच का अंतर सबसे सटीक ढंग से कौन-सा उत्तर बताता है?",
      "options": {
        "A mineral is always commercially workable but an ore is not": "खनिज हमेशा व्यावसायिक रूप से उपयोगी होता है, अयस्क नहीं",
        "An ore must be non-metallic while a mineral must be metallic": "अयस्क अधात्विक और खनिज धात्विक होना चाहिए",
        "There is no distinction between the two terms": "दोनों शब्दों में कोई अंतर नहीं है",
        "An ore is a mineral-bearing material that can be worked economically": "अयस्क खनिजयुक्त पदार्थ है जिसका आर्थिक रूप से दोहन संभव है"
      },
      "explanation": "अयस्क में उपयोगी खनिज इतनी मात्रा में होता है कि दी गई दशाओं में उसका निष्कर्षण आर्थिक रूप से उचित हो। खनिज व्यापक प्राकृतिक श्रेणी है; उसका व्यावसायिक दोहन आवश्यक नहीं।"
    },
    "pa": {
      "stem": "ਖਣਿਜ ਅਤੇ ਧਾਤੂ ਅਯਸਕ ਵਿਚਲਾ ਫ਼ਰਕ ਕਿਹੜਾ ਜਵਾਬ ਸਭ ਤੋਂ ਸਹੀ ਢੰਗ ਨਾਲ ਦੱਸਦਾ ਹੈ?",
      "options": {
        "A mineral is always commercially workable but an ore is not": "ਖਣਿਜ ਹਮੇਸ਼ਾ ਵਪਾਰਕ ਤੌਰ ਉੱਤੇ ਲਾਭਕਾਰੀ ਹੁੰਦਾ ਹੈ, ਅਯਸਕ ਨਹੀਂ",
        "An ore must be non-metallic while a mineral must be metallic": "ਅਯਸਕ ਅਧਾਤੂ ਅਤੇ ਖਣਿਜ ਧਾਤੂ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ",
        "There is no distinction between the two terms": "ਦੋਵਾਂ ਸ਼ਬਦਾਂ ਵਿੱਚ ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ",
        "An ore is a mineral-bearing material that can be worked economically": "ਅਯਸਕ ਖਣਿਜ ਵਾਲਾ ਪਦਾਰਥ ਹੈ ਜਿਸ ਵਿੱਚੋਂ ਆਰਥਿਕ ਤੌਰ ਉੱਤੇ ਲਾਭਕਾਰੀ ਨਿਕਾਸੀ ਸੰਭਵ ਹੈ"
      },
      "explanation": "ਅਯਸਕ ਵਿੱਚ ਲਾਭਕਾਰੀ ਖਣਿਜ ਇੰਨੀ ਮਾਤਰਾ ਵਿੱਚ ਹੁੰਦਾ ਹੈ ਕਿ ਦਿੱਤੇ ਹਾਲਾਤ ਵਿੱਚ ਉਸ ਨੂੰ ਕੱਢਣਾ ਆਰਥਿਕ ਤੌਰ ਉੱਤੇ ਢੁੱਕਵਾਂ ਹੋਵੇ। ਖਣਿਜ ਵਧੇਰੇ ਵਿਆਪਕ ਕੁਦਰਤੀ ਸ਼੍ਰੇਣੀ ਹੈ; ਉਸ ਦੀ ਵਪਾਰਕ ਨਿਕਾਸੀ ਲਾਜ਼ਮੀ ਨਹੀਂ।"
    }
  },
  "GEO-MIN-001-CP001-Q007": {
    "englishStem": "Metallic minerals found in cracks, faults and joints of igneous and metamorphic rocks commonly occur in what form?",
    "hi": {
      "stem": "आग्नेय और कायांतरित चट्टानों की दरारों, भ्रंशों और संधियों में धात्विक खनिज प्रायः किस रूप में पाए जाते हैं?",
      "options": {
        "Veins and lodes": "शिराएँ और बड़ी खनिज शिराएँ",
        "Beds and layers": "संस्तर और परतें",
        "Placer deposits": "प्लेसर निक्षेप",
        "Residual blankets": "अवशिष्ट आवरण"
      },
      "explanation": "आग्नेय और कायांतरित चट्टानों की दरारों, भ्रंशों और संधियों में खनिज भरकर शिराएँ बनाते हैं। बड़े निक्षेप लोड कहलाते हैं।"
    },
    "pa": {
      "stem": "ਅਗਨੀ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਦੀਆਂ ਤਰੇੜਾਂ, ਭ੍ਰੰਸ਼ਾਂ ਅਤੇ ਜੋੜਾਂ ਵਿੱਚ ਧਾਤੂ ਖਣਿਜ ਆਮ ਤੌਰ ’ਤੇ ਕਿਸ ਰੂਪ ਵਿੱਚ ਮਿਲਦੇ ਹਨ?",
      "options": {
        "Veins and lodes": "ਖਣਿਜ ਨਾੜਾਂ ਅਤੇ ਵੱਡੀਆਂ ਖਣਿਜ ਨਾੜਾਂ",
        "Beds and layers": "ਤਹਿਆਂ ਅਤੇ ਪਰਤਾਂ",
        "Placer deposits": "ਪਲੇਸਰ ਜਮ੍ਹਾਂਵਾਂ",
        "Residual blankets": "ਬਚੇ ਹੋਏ ਪਦਾਰਥ ਦੀਆਂ ਪਰਤਾਂ"
      },
      "explanation": "ਅਗਨੀ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਦੀਆਂ ਤਰੇੜਾਂ, ਭ੍ਰੰਸ਼ਾਂ ਅਤੇ ਜੋੜਾਂ ਵਿੱਚ ਖਣਿਜ ਭਰ ਕੇ ਨਾੜਾਂ ਬਣਾਉਂਦੇ ਹਨ। ਵੱਡੀਆਂ ਖਣਿਜ ਨਾੜਾਂ ਨੂੰ ਲੋਡ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q008": {
    "englishStem": "Which mode of mineral occurrence is typical when molten or gaseous mineral matter is forced into rock fissures and solidifies there?",
    "hi": {
      "stem": "जब पिघला हुआ या गैसीय खनिज पदार्थ दबाव से चट्टानों की दरारों में घुसकर वहीं जम जाता है, तो किस प्रकार का निक्षेप बनता है?",
      "options": {
        "Veins and lodes": "शिराएँ और बड़ी खनिज शिराएँ",
        "Alluvial placers": "जलोढ़ प्लेसर",
        "Sedimentary beds": "अवसादी संस्तर",
        "Evaporite layers": "वाष्पीकरण से बनी परतें"
      },
      "explanation": "पिघला या गैसीय खनिज पदार्थ दरार में घुसकर ठोस हो जाए तो शिरा या लोड बनता है।"
    },
    "pa": {
      "stem": "ਜਦੋਂ ਪਿਘਲਿਆ ਜਾਂ ਗੈਸੀ ਖਣਿਜ ਪਦਾਰਥ ਦਬਾਅ ਨਾਲ ਚੱਟਾਨਾਂ ਦੀਆਂ ਤਰੇੜਾਂ ਵਿੱਚ ਦਾਖ਼ਲ ਹੋ ਕੇ ਉੱਥੇ ਹੀ ਜੰਮ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਕਿਸ ਕਿਸਮ ਦਾ ਭੰਡਾਰ ਬਣਦਾ ਹੈ?",
      "options": {
        "Veins and lodes": "ਖਣਿਜ ਨਾੜਾਂ ਅਤੇ ਵੱਡੀਆਂ ਖਣਿਜ ਨਾੜਾਂ",
        "Alluvial placers": "ਜਲੋੜ ਪਲੇਸਰ",
        "Sedimentary beds": "ਤਲਛਟੀ ਤਹਿਆਂ",
        "Evaporite layers": "ਵਾਸ਼ਪੀਕਰਨ ਨਾਲ ਬਣੀਆਂ ਪਰਤਾਂ"
      },
      "explanation": "ਪਿਘਲਿਆ ਜਾਂ ਗੈਸੀ ਖਣਿਜ ਪਦਾਰਥ ਤਰੇੜ ਵਿੱਚ ਵੜ ਕੇ ਠੋਸ ਹੋ ਜਾਵੇ ਤਾਂ ਖਣਿਜ ਨਾੜ ਜਾਂ ਲੋਡ ਬਣਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q009": {
    "englishStem": "Consider the statements: I. Veins and lodes are linked with cracks and faults. II. They are formed only by river deposition. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. खनिज शिराएँ और बड़ी खनिज धारियाँ दरारों और भ्रंशों से जुड़ी होती हैं। II. ये केवल नदी के निक्षेपण से बनती हैं। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न I सही है, न II"
      },
      "explanation": "शिराएँ और लोड चट्टानों की दरारों और भ्रंशों में बनते हैं। नदी द्वारा निक्षेपण इनके बनने की अनिवार्य प्रक्रिया नहीं है। इसलिए केवल I सही है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਖਣਿਜ ਨਾੜਾਂ ਅਤੇ ਵੱਡੀਆਂ ਖਣਿਜ ਨਾੜਾਂ ਤਰੇੜਾਂ ਅਤੇ ਭ੍ਰੰਸ਼ਾਂ ਨਾਲ ਜੁੜੀਆਂ ਹੁੰਦੀਆਂ ਹਨ। II. ਇਹ ਸਿਰਫ਼ ਦਰਿਆ ਵੱਲੋਂ ਤਲਛਟ ਜਮ੍ਹਾਂ ਕਰਨ ਨਾਲ ਬਣਦੀਆਂ ਹਨ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II"
      },
      "explanation": "ਖਣਿਜ ਨਾੜਾਂ ਅਤੇ ਲੋਡ ਚੱਟਾਨਾਂ ਦੀਆਂ ਤਰੇੜਾਂ ਤੇ ਭ੍ਰੰਸ਼ਾਂ ਵਿੱਚ ਬਣਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਲਈ ਦਰਿਆਈ ਜਮ੍ਹਾਂਵਾਂ ਜ਼ਰੂਰੀ ਨਹੀਂ ਹਨ। ਇਸ ਲਈ ਕੇਵਲ I ਸਹੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q010": {
    "englishStem": "Which occurrence would most strongly indicate a lode deposit?",
    "hi": {
      "stem": "कौन-सी स्थिति बड़ी खनिज धारी का सबसे स्पष्ट संकेत देती है?",
      "options": {
        "A large mineral-filled fissure cutting through hard rock": "कठोर चट्टान को काटती खनिज से भरी बड़ी दरार",
        "Heavy grains concentrated in river sand": "नदी की रेत में जमा भारी कण",
        "A horizontal coal seam": "कोयले की क्षैतिज परत",
        "A surface residue left after weathering": "अपक्षय के बाद सतह पर बचा पदार्थ"
      },
      "explanation": "लोड चट्टान की बड़ी दरार में भरा खनिज निक्षेप है।"
    },
    "pa": {
      "stem": "ਕਿਹੜੀ ਸਥਿਤੀ ਵੱਡੀ ਖਣਿਜ ਪੱਟੀ ਦਾ ਸਭ ਤੋਂ ਸਪਸ਼ਟ ਸੰਕੇਤ ਦਿੰਦੀ ਹੈ?",
      "options": {
        "A large mineral-filled fissure cutting through hard rock": "ਸਖ਼ਤ ਚੱਟਾਨ ਨੂੰ ਕੱਟਦੀ ਖਣਿਜ ਨਾਲ ਭਰੀ ਵੱਡੀ ਤਰੇੜ",
        "Heavy grains concentrated in river sand": "ਦਰਿਆ ਦੀ ਰੇਤ ਵਿੱਚ ਜਮ੍ਹਾਂ ਭਾਰੀ ਕਣ",
        "A horizontal coal seam": "ਕੋਲੇ ਦੀ ਪੱਧਰੀ ਪਰਤ",
        "A surface residue left after weathering": "ਚੱਟਾਨ ਭੁਰਨ ਮਗਰੋਂ ਸਤਹ ਉੱਤੇ ਬਚਿਆ ਪਦਾਰਥ"
      },
      "explanation": "ਚੱਟਾਨ ਦੀ ਵੱਡੀ ਤਰੇੜ ਵਿੱਚ ਭਰੇ ਖਣਿਜਾਂ ਦੇ ਜਮਾਵ ਨੂੰ ਲੋਡ ਕਹਿੰਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q011": {
    "englishStem": "Which pair is correctly matched in Veins and lodes?",
    "hi": {
      "stem": "खनिज शिराओं और बड़ी खनिज धारियों के बारे में कौन-सी जोड़ी सही है?",
      "options": {
        "Lode — larger mineral deposit in a rock fissure": "लोड—चट्टान की दरार में बड़ा खनिज निक्षेप",
        "Vein — river-borne heavy mineral deposit": "शिरा—नदी से आया भारी खनिज निक्षेप",
        "Lode — horizontal sedimentary bed": "लोड—क्षैतिज अवसादी परत",
        "Vein — residual deposit formed by weathering": "शिरा—अपक्षय से बना अवशिष्ट निक्षेप"
      },
      "explanation": "चट्टान की दरार में भरे बड़े खनिज निक्षेप को लोड कहते हैं।"
    },
    "pa": {
      "stem": "ਖਣਿਜ ਨਾੜਾਂ ਅਤੇ ਵੱਡੀਆਂ ਖਣਿਜ ਨਾੜਾਂ ਬਾਰੇ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Lode — larger mineral deposit in a rock fissure": "ਲੋਡ—ਚੱਟਾਨ ਦੀ ਤਰੇੜ ਵਿੱਚ ਖਣਿਜਾਂ ਦਾ ਵੱਡਾ ਜਮਾਵ",
        "Vein — river-borne heavy mineral deposit": "ਖਣਿਜ ਨਾੜ—ਦਰਿਆ ਵੱਲੋਂ ਲਿਆਂਦੀ ਭਾਰੀ ਖਣਿਜ ਜਮ੍ਹਾਂਵਾਂ",
        "Lode — horizontal sedimentary bed": "ਲੋਡ—ਪੱਧਰੀ ਤਲਛਟੀ ਪਰਤ",
        "Vein — residual deposit formed by weathering": "ਖਣਿਜ ਨਾੜ—ਚੱਟਾਨ ਭੁਰਨ ਨਾਲ ਬਣੀਆਂ ਬਚੀਆਂ ਜਮ੍ਹਾਂਵਾਂ"
      },
      "explanation": "ਚੱਟਾਨ ਦੀ ਤਰੇੜ ਵਿੱਚ ਭਰੀਆਂ ਵੱਡੀਆਂ ਖਣਿਜ ਜਮ੍ਹਾਂਵਾਂ ਨੂੰ ਲੋਡ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q012": {
    "englishStem": "A mineral belt follows a major fault zone through metamorphic rock rather than a river valley or sedimentary basin. Which occurrence is most likely?",
    "hi": {
      "stem": "एक खनिज पट्टी नदी घाटी या अवसादी बेसिन के बजाय कायांतरित चट्टानों के एक बड़े भ्रंश क्षेत्र के साथ फैली है। खनिज किस रूप में मिलने की सबसे अधिक संभावना है?",
      "options": {
        "Vein or lode mineralisation": "शिरा या लोड के रूप में खनिज जमाव",
        "Placer concentration": "प्लेसर सांद्रण",
        "Bedded sedimentary deposition": "अवसादी परतों में निक्षेपण",
        "Residual weathering deposit": "अपक्षय से बना अवशिष्ट निक्षेप"
      },
      "explanation": "भ्रंश की दरारों में खनिज भर सकते हैं, इसलिए यहाँ शिरा या लोड मिलने की संभावना अधिक है।"
    },
    "pa": {
      "stem": "ਇੱਕ ਖਣਿਜ ਪੱਟੀ ਦਰਿਆਈ ਘਾਟੀ ਜਾਂ ਤਲਛਟੀ ਬੇਸਿਨ ਦੀ ਥਾਂ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਦੇ ਇੱਕ ਵੱਡੇ ਭ੍ਰੰਸ਼ ਖੇਤਰ ਦੇ ਨਾਲ ਫੈਲੀ ਹੋਈ ਹੈ। ਇੱਥੇ ਖਣਿਜ ਕਿਸ ਰੂਪ ਵਿੱਚ ਮਿਲਣ ਦੀ ਸਭ ਤੋਂ ਵੱਧ ਸੰਭਾਵਨਾ ਹੈ?",
      "options": {
        "Vein or lode mineralisation": "ਨਾੜ ਜਾਂ ਲੋਡ ਦੇ ਰੂਪ ਵਿੱਚ ਖਣਿਜ ਜਮ੍ਹਾਂ ਹੋਣਾ",
        "Placer concentration": "ਪਲੇਸਰ ਵਿੱਚ ਖਣਿਜਾਂ ਦਾ ਇਕੱਠ",
        "Bedded sedimentary deposition": "ਤਲਛਟੀ ਪਰਤਾਂ ਵਿੱਚ ਜਮ੍ਹਾਂ ਹੋਣਾ",
        "Residual weathering deposit": "ਚੱਟਾਨ ਭੁਰਨ ਨਾਲ ਬਣੀਆਂ ਬਚੀਆਂ ਜਮ੍ਹਾਂਵਾਂ"
      },
      "explanation": "ਭ੍ਰੰਸ਼ ਦੀਆਂ ਤਰੇੜਾਂ ਵਿੱਚ ਖਣਿਜ ਭਰ ਸਕਦੇ ਹਨ, ਇਸ ਲਈ ਇੱਥੇ ਖਣਿਜ ਨਾੜ ਜਾਂ ਲੋਡ ਮਿਲਣ ਦੀ ਸੰਭਾਵਨਾ ਵੱਧ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q013": {
    "englishStem": "Coal and some other minerals in sedimentary rocks commonly occur in which form?",
    "hi": {
      "stem": "अवसादी चट्टानों में कोयला और कुछ अन्य खनिज प्रायः किस रूप में पाए जाते हैं?",
      "options": {
        "Beds or layers": "संस्तर या परतें",
        "Veins only": "केवल शिराएँ",
        "Placer pockets": "प्लेसर के छोटे जमाव",
        "Residual caps only": "केवल अवशिष्ट आवरण"
      },
      "explanation": "कोयला और कई अन्य खनिज अवसादी चट्टानों में परतों के रूप में मिलते हैं।"
    },
    "pa": {
      "stem": "ਤਲਛਟੀ ਚੱਟਾਨਾਂ ਵਿੱਚ ਕੋਇਲਾ ਅਤੇ ਕੁਝ ਹੋਰ ਖਣਿਜ ਆਮ ਤੌਰ ’ਤੇ ਕਿਸ ਰੂਪ ਵਿੱਚ ਮਿਲਦੇ ਹਨ?",
      "options": {
        "Beds or layers": "ਤਹਿਆਂ ਜਾਂ ਪਰਤਾਂ",
        "Veins only": "ਕੇਵਲ ਖਣਿਜ ਨਾੜਾਂ",
        "Placer pockets": "ਪਲੇਸਰ ਦੀਆਂ ਛੋਟੀਆਂ ਜਮ੍ਹਾਂਵਾਂ",
        "Residual caps only": "ਕੇਵਲ ਬਚੇ ਹੋਏ ਪਦਾਰਥ ਦੀਆਂ ਪਰਤਾਂ"
      },
      "explanation": "ਕੋਲਾ ਅਤੇ ਕਈ ਹੋਰ ਖਣਿਜ ਤਲਛਟੀ ਚੱਟਾਨਾਂ ਵਿੱਚ ਪਰਤਾਂ ਦੇ ਰੂਪ ਵਿੱਚ ਮਿਲਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q014": {
    "englishStem": "Which geological setting is most suitable for mineral deposits formed by repeated sedimentation in horizontal strata?",
    "hi": {
      "stem": "क्षैतिज परतों में बार-बार अवसाद जमने से बने खनिज निक्षेपों के लिए कौन-सी भूवैज्ञानिक स्थिति सबसे अनुकूल है?",
      "options": {
        "Sedimentary basins": "अवसादी बेसिन",
        "Fault-filled metamorphic zones": "भ्रंशों में खनिज भराव वाले कायांतरित क्षेत्र",
        "River placers only": "केवल नदी के प्लेसर",
        "Fresh volcanic vents only": "केवल नए ज्वालामुखीय मुख"
      },
      "explanation": "अवसादी बेसिन में बार-बार जमने वाला अवसाद क्षैतिज खनिज परतें बना सकता है।"
    },
    "pa": {
      "stem": "ਸਮਤਲ ਪਰਤਾਂ ਵਿੱਚ ਵਾਰ-ਵਾਰ ਤਲਛਟ ਜਮ੍ਹਾਂ ਹੋਣ ਨਾਲ ਬਣਦੇ ਖਣਿਜ ਭੰਡਾਰਾਂ ਲਈ ਕਿਹੜੀ ਭੂ-ਵਿਗਿਆਨਕ ਸਥਿਤੀ ਸਭ ਤੋਂ ਢੁਕਵੀਂ ਹੈ?",
      "options": {
        "Sedimentary basins": "ਤਲਛਟੀ ਬੇਸਿਨ",
        "Fault-filled metamorphic zones": "ਭ੍ਰੰਸ਼ਾਂ ਵਿੱਚ ਖਣਿਜ ਭਰਾਵ ਵਾਲੇ ਰੂਪਾਂਤਰਿਤ ਖੇਤਰ",
        "River placers only": "ਕੇਵਲ ਦਰਿਆਈ ਪਲੇਸਰ",
        "Fresh volcanic vents only": "ਕੇਵਲ ਨਵੇਂ ਜਵਾਲਾਮੁਖੀ ਮੁਹਾਣੇ"
      },
      "explanation": "ਤਲਛਟੀ ਬੇਸਿਨ ਵਿੱਚ ਵਾਰ-ਵਾਰ ਜਮ੍ਹਾਂ ਹੁੰਦੀ ਤਲਛਟ ਪੱਧਰੀ ਖਣਿਜ ਪਰਤਾਂ ਬਣਾ ਸਕਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q015": {
    "englishStem": "Consider the statements: I. Bedded mineral deposits are common in sedimentary rocks. II. Veins and lodes are the only form in which minerals occur. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. अवसादी चट्टानों में परतदार खनिज निक्षेप सामान्य हैं। II. खनिज केवल शिराओं और बड़ी खनिज धारियों के रूप में पाए जाते हैं। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न I सही है, न II"
      },
      "explanation": "अवसादी चट्टानों में परतदार निक्षेप सामान्य हैं। खनिज कई रूपों में मिलते हैं, इसलिए केवल I सही है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਤਲਛਟੀ ਚੱਟਾਨਾਂ ਵਿੱਚ ਪਰਤਾਂ ਵਾਲੇ ਖਣਿਜ ਭੰਡਾਰ ਆਮ ਹਨ। II. ਖਣਿਜ ਸਿਰਫ਼ ਨਾੜੀਆਂ ਅਤੇ ਵੱਡੀਆਂ ਖਣਿਜ ਨਾੜਾਂ ਦੇ ਰੂਪ ਵਿੱਚ ਮਿਲਦੇ ਹਨ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II"
      },
      "explanation": "ਤਲਛਟੀ ਚੱਟਾਨਾਂ ਵਿੱਚ ਪਰਤਾਂ ਵਾਲੀਆਂ ਖਣਿਜ ਜਮ੍ਹਾਂਵਾਂ ਆਮ ਹਨ। ਖਣਿਜ ਕਈ ਰੂਪਾਂ ਵਿੱਚ ਮਿਲਦੇ ਹਨ, ਇਸ ਲਈ ਕੇਵਲ I ਸਹੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q016": {
    "englishStem": "A thick mineral seam lies parallel to surrounding sedimentary strata. Which mode of occurrence does this show?",
    "hi": {
      "stem": "खनिज की एक मोटी परत आसपास की अवसादी परतों के समानांतर है। खनिजों के पाए जाने का यह कौन-सा रूप है?",
      "options": {
        "A bedded or layered deposit": "परतदार निक्षेप",
        "A placer deposit": "प्लेसर निक्षेप",
        "A residual deposit": "अवशिष्ट निक्षेप",
        "A fissure vein": "दरार में बनी शिरा"
      },
      "explanation": "आसपास की अवसादी परतों के समानांतर खनिज परत, परतदार निक्षेप का संकेत है।"
    },
    "pa": {
      "stem": "ਖਣਿਜ ਦੀ ਇੱਕ ਮੋਟੀ ਪਰਤ ਆਲੇ-ਦੁਆਲੇ ਦੀਆਂ ਤਲਛਟੀ ਪਰਤਾਂ ਦੇ ਸਮਾਂਤਰ ਹੈ। ਇਹ ਖਣਿਜ ਮਿਲਣ ਦਾ ਕਿਹੜਾ ਰੂਪ ਹੈ?",
      "options": {
        "A bedded or layered deposit": "ਪਰਤਾਂ ਵਾਲੀਆਂ ਜਮ੍ਹਾਂਵਾਂ",
        "A placer deposit": "ਪਲੇਸਰ ਜਮ੍ਹਾਂਵਾਂ",
        "A residual deposit": "ਬਚੇ ਹੋਏ ਪਦਾਰਥ ਦੀਆਂ ਜਮ੍ਹਾਂਵਾਂ",
        "A fissure vein": "ਤਰੇੜ ਵਿੱਚ ਬਣੀ ਖਣਿਜ ਨਾੜ"
      },
      "explanation": "ਆਲੇ-ਦੁਆਲੇ ਦੀਆਂ ਤਲਛਟੀ ਪਰਤਾਂ ਦੇ ਸਮਾਂਤਰ ਖਣਿਜ ਪਰਤ, ਪਰਤਦਾਰ ਜਮ੍ਹਾਂਵਾਂ ਦੀ ਨਿਸ਼ਾਨੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q017": {
    "englishStem": "Which pair is correctly matched in Beds and layers in sedimentary rocks?",
    "hi": {
      "stem": "अवसादी चट्टानों में खनिजों की परतों के बारे में कौन-सी जोड़ी सही है?",
      "options": {
        "Coal seam — bedded sedimentary occurrence": "कोयले की परत—अवसादी परतदार निक्षेप",
        "Gold in river sand — lode occurrence": "नदी की रेत में सोना—लोड निक्षेप",
        "Bauxite residue — placer occurrence": "बॉक्साइट अवशेष—प्लेसर निक्षेप",
        "Mineral in a fault crack — sedimentary bed": "भ्रंश की दरार में खनिज—अवसादी परत"
      },
      "explanation": "कोयले की परत अवसादी चट्टानों में परतदार निक्षेप का उदाहरण है।"
    },
    "pa": {
      "stem": "ਤਲਛਟੀ ਚੱਟਾਨਾਂ ਵਿੱਚ ਖਣਿਜਾਂ ਦੀਆਂ ਪਰਤਾਂ ਬਾਰੇ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Coal seam — bedded sedimentary occurrence": "ਕੋਲੇ ਦੀ ਪਰਤ—ਤਲਛਟੀ ਪਰਤਦਾਰ ਜਮ੍ਹਾਂਵਾਂ",
        "Gold in river sand — lode occurrence": "ਦਰਿਆ ਦੀ ਰੇਤ ਵਿੱਚ ਸੋਨਾ—ਲੋਡ ਜਮ੍ਹਾਂਵਾਂ",
        "Bauxite residue — placer occurrence": "ਬਾਕਸਾਈਟ ਦਾ ਬਚਿਆ ਪਦਾਰਥ—ਪਲੇਸਰ ਜਮ੍ਹਾਂਵਾਂ",
        "Mineral in a fault crack — sedimentary bed": "ਭ੍ਰੰਸ਼ ਦੀ ਤਰੇੜ ਵਿੱਚ ਖਣਿਜ—ਤਲਛਟੀ ਪਰਤ"
      },
      "explanation": "ਕੋਲੇ ਦੀ ਪਰਤ ਤਲਛਟੀ ਚੱਟਾਨਾਂ ਵਿੱਚ ਪਰਤਦਾਰ ਜਮ੍ਹਾਂਵਾਂ ਦੀ ਮਿਸਾਲ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q018": {
    "englishStem": "A survey finds two deposits: X is parallel to sedimentary strata; Y fills a cross-cutting fracture. How should X and Y be classified?",
    "hi": {
      "stem": "सर्वेक्षण में दो निक्षेप मिले। X अवसादी परतों के समानांतर है और Y उन परतों को काटने वाली दरार में भरा है। X और Y का वर्गीकरण कैसे होगा?",
      "options": {
        "X as bedded, Y as vein or lode": "X परतदार, Y शिरा या लोड",
        "X as placer, Y as residual": "X प्लेसर, Y अवशिष्ट",
        "X as vein, Y as bedded": "X शिरा, Y परतदार",
        "Both as placer deposits": "दोनों प्लेसर निक्षेप"
      },
      "explanation": "X अवसादी परतों के समानांतर है, जबकि Y उन्हें काटती दरार में भरा है। इसलिए X परतदार और Y शिरा या लोड है।"
    },
    "pa": {
      "stem": "ਸਰਵੇਖਣ ਵਿੱਚ ਦੋ ਖਣਿਜ ਭੰਡਾਰ ਮਿਲੇ। X ਤਲਛਟੀ ਪਰਤਾਂ ਦੇ ਸਮਾਂਤਰ ਹੈ ਅਤੇ Y ਉਨ੍ਹਾਂ ਪਰਤਾਂ ਨੂੰ ਕੱਟਦੀ ਤਰੇੜ ਵਿੱਚ ਭਰਿਆ ਹੋਇਆ ਹੈ। X ਅਤੇ Y ਨੂੰ ਕਿਵੇਂ ਵਰਗੀਕ੍ਰਿਤ ਕੀਤਾ ਜਾਵੇ?",
      "options": {
        "X as bedded, Y as vein or lode": "X ਪਰਤਦਾਰ, Y ਖਣਿਜ ਨਾੜ ਜਾਂ ਲੋਡ",
        "X as placer, Y as residual": "X ਪਲੇਸਰ, Y ਬਚੇ ਹੋਏ ਪਦਾਰਥ ਦਾ ਜਮਾਵ",
        "X as vein, Y as bedded": "X ਖਣਿਜ ਨਾੜ, Y ਪਰਤਦਾਰ",
        "Both as placer deposits": "ਦੋਵੇਂ ਪਲੇਸਰ ਜਮ੍ਹਾਂਵਾਂ"
      },
      "explanation": "X ਤਲਛਟੀ ਪਰਤਾਂ ਦੇ ਸਮਾਂਤਰ ਹੈ, ਜਦਕਿ Y ਉਨ੍ਹਾਂ ਨੂੰ ਕੱਟਦੀ ਤਰੇੜ ਵਿੱਚ ਭਰਿਆ ਹੈ। ਇਸ ਲਈ X ਪਰਤਦਾਰ ਅਤੇ Y ਨਾੜ ਜਾਂ ਲੋਡ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q019": {
    "englishStem": "Which mineral is a standard example of a residual deposit formed by decomposition of surface rocks?",
    "hi": {
      "stem": "प्राचीन चट्टानों के अपक्षय से बने अवशिष्ट निक्षेप का मानक उदाहरण कौन-सा खनिज है?",
      "options": {
        "Bauxite": "बॉक्साइट",
        "Coal": "कोयला",
        "Petroleum": "पेट्रोलियम",
        "Rock salt": "सेंधा नमक"
      },
      "explanation": "सतही चट्टानों के अपक्षय से घुलनशील पदार्थ हट सकते हैं और ऐलुमिनियम-समृद्ध बॉक्साइट बच सकता है।"
    },
    "pa": {
      "stem": "ਪੁਰਾਣੀਆਂ ਚੱਟਾਨਾਂ ਦੇ ਅਪਖੰਡਨ ਨਾਲ ਬਣੇ ਬਚੇ ਹੋਏ ਭੰਡਾਰ ਦੀ ਆਮ ਮਿਸਾਲ ਕਿਹੜਾ ਖਣਿਜ ਹੈ?",
      "options": {
        "Bauxite": "ਬਾਕਸਾਈਟ",
        "Coal": "ਕੋਲਾ",
        "Petroleum": "ਪੈਟਰੋਲੀਅਮ",
        "Rock salt": "ਸੇਂਧਾ ਲੂਣ"
      },
      "explanation": "ਸਤਹ ਦੀਆਂ ਚੱਟਾਨਾਂ ਭੁਰਨ ਨਾਲ ਘੁਲਣਸ਼ੀਲ ਪਦਾਰਥ ਹਟ ਸਕਦੇ ਹਨ ਅਤੇ ਐਲੂਮੀਨੀਅਮ ਨਾਲ ਭਰਪੂਰ ਬਾਕਸਾਈਟ ਬਚ ਸਕਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q020": {
    "englishStem": "What process is most directly responsible for residual mineral concentration near the land surface?",
    "hi": {
      "stem": "भूमि की सतह के पास अवशिष्ट खनिजों के संकेंद्रण के लिए मुख्यतः कौन-सी प्रक्रिया जिम्मेदार है?",
      "options": {
        "Weathering and removal of soluble constituents": "अपक्षय और घुलनशील घटकों का हटना",
        "River sorting alone": "केवल नदी द्वारा छँटाई",
        "Cooling of magma in a fissure": "दरार में मैग्मा का ठंडा होना",
        "Burial of organic matter only": "केवल जैविक पदार्थ का दबना"
      },
      "explanation": "अपक्षय से घुलनशील घटक निकल जाते हैं और कम घुलनशील खनिज सतह के पास बचे रहते हैं।"
    },
    "pa": {
      "stem": "ਧਰਤੀ ਦੀ ਸਤ੍ਹਾ ਨੇੜੇ ਬਚੇ ਹੋਏ ਖਣਿਜਾਂ ਦੇ ਇਕੱਠੇ ਹੋਣ ਲਈ ਮੁੱਖ ਤੌਰ ’ਤੇ ਕਿਹੜੀ ਕਿਰਿਆ ਜ਼ਿੰਮੇਵਾਰ ਹੈ?",
      "options": {
        "Weathering and removal of soluble constituents": "ਚੱਟਾਨਾਂ ਦਾ ਭੁਰਨਾ ਅਤੇ ਘੁਲਣਸ਼ੀਲ ਤੱਤਾਂ ਦਾ ਹਟਣਾ",
        "River sorting alone": "ਕੇਵਲ ਦਰਿਆ ਵੱਲੋਂ ਕਣਾਂ ਦੀ ਛਾਂਟੀ",
        "Cooling of magma in a fissure": "ਤਰੇੜ ਵਿੱਚ ਮੈਗਮਾ ਦਾ ਠੰਢਾ ਹੋਣਾ",
        "Burial of organic matter only": "ਕੇਵਲ ਜੈਵਿਕ ਪਦਾਰਥ ਦਾ ਦੱਬਣਾ"
      },
      "explanation": "ਚੱਟਾਨ ਭੁਰਨ ਨਾਲ ਘੁਲਣਸ਼ੀਲ ਤੱਤ ਨਿਕਲ ਜਾਂਦੇ ਹਨ ਅਤੇ ਘੱਟ ਘੁਲਣਸ਼ੀਲ ਖਣਿਜ ਸਤਹ ਨੇੜੇ ਰਹਿ ਜਾਂਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q021": {
    "englishStem": "Consider the statements: I. Residual deposits can form through weathering. II. They require minerals to be transported far downstream. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. अवशिष्ट निक्षेप अपक्षय से बन सकते हैं। II. इसके लिए खनिजों का नदी के साथ बहुत दूर तक बहना आवश्यक है। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न I सही है, न II"
      },
      "explanation": "अवशिष्ट निक्षेप अपक्षय के बाद उसी स्थान पर बचता है। दूर तक नदी द्वारा परिवहन आवश्यक नहीं है। केवल I सही है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਬਚੇ ਹੋਏ ਖਣਿਜ ਭੰਡਾਰ ਚੱਟਾਨਾਂ ਦੇ ਅਪਖੰਡਨ ਨਾਲ ਬਣ ਸਕਦੇ ਹਨ। II. ਇਸ ਲਈ ਖਣਿਜਾਂ ਦਾ ਦਰਿਆ ਨਾਲ ਬਹੁਤ ਦੂਰ ਤੱਕ ਵਹਿਣਾ ਲਾਜ਼ਮੀ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II"
      },
      "explanation": "ਬਚਿਆ ਹੋਇਆ ਖਣਿਜ ਪਦਾਰਥ ਚੱਟਾਨ ਭੁਰਨ ਮਗਰੋਂ ਉਸੇ ਥਾਂ ਰਹਿੰਦਾ ਹੈ। ਇਸ ਨੂੰ ਦਰਿਆ ਰਾਹੀਂ ਦੂਰ ਜਾਣ ਦੀ ਲੋੜ ਨਹੀਂ। ਕੇਵਲ I ਸਹੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q022": {
    "englishStem": "A plateau surface has been deeply weathered, leaving an aluminium-rich mantle after soluble material was removed. What deposit is indicated?",
    "hi": {
      "stem": "पठार की सतह पर गहरे अपक्षय से घुलनशील पदार्थ हट गए और एल्यूमिनियम से समृद्ध परत बची। यह किस निक्षेप का संकेत है?",
      "options": {
        "A residual bauxite deposit": "अवशिष्ट बॉक्साइट निक्षेप",
        "A coal seam": "कोयले की परत",
        "A petroleum trap": "पेट्रोलियम संचयन स्थल",
        "A placer gold deposit": "सोने का प्लेसर निक्षेप"
      },
      "explanation": "गहरे अपक्षय और घुलनशील पदार्थ हटने के बाद बची ऐलुमिनियम-समृद्ध परत बॉक्साइट की ओर संकेत करती है।"
    },
    "pa": {
      "stem": "ਪਠਾਰ ਦੀ ਸਤ੍ਹਾ ਉੱਤੇ ਚੱਟਾਨਾਂ ਦੇ ਡੂੰਘੇ ਅਪਖੰਡਨ ਨਾਲ ਘੁਲਣ ਵਾਲੇ ਪਦਾਰਥ ਹਟ ਗਏ ਅਤੇ ਐਲੂਮੀਨੀਅਮ ਨਾਲ ਭਰਪੂਰ ਪਰਤ ਬਚੀ। ਇਹ ਕਿਹੜੇ ਭੰਡਾਰ ਦਾ ਸੰਕੇਤ ਹੈ?",
      "options": {
        "A residual bauxite deposit": "ਬਾਕਸਾਈਟ ਦੀਆਂ ਬਚੀਆਂ ਜਮ੍ਹਾਂਵਾਂ",
        "A coal seam": "ਕੋਲੇ ਦੀ ਪਰਤ",
        "A petroleum trap": "ਪੈਟਰੋਲੀਅਮ ਇਕੱਠਾ ਹੋਣ ਦੀ ਥਾਂ",
        "A placer gold deposit": "ਸੋਨੇ ਦੀਆਂ ਪਲੇਸਰ ਜਮ੍ਹਾਂਵਾਂ"
      },
      "explanation": "ਚੱਟਾਨਾਂ ਦੇ ਡੂੰਘੇ ਭੁਰਨ ਅਤੇ ਘੁਲਣਸ਼ੀਲ ਪਦਾਰਥ ਹਟਣ ਮਗਰੋਂ ਬਚੀ ਐਲੂਮੀਨੀਅਮ ਵਾਲੀ ਪਰਤ ਬਾਕਸਾਈਟ ਵੱਲ ਸੰਕੇਤ ਕਰਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q023": {
    "englishStem": "Which pair is correctly matched in Residual deposits and weathering?",
    "hi": {
      "stem": "अवशिष्ट निक्षेप और अपक्षय की कौन-सी जोड़ी सही है?",
      "options": {
        "Residual deposit — concentration left after weathering": "अवशिष्ट निक्षेप—अपक्षय के बाद बचा सांद्रण",
        "Placer deposit — mineral filling a deep rock crack": "प्लेसर—गहरी चट्टानी दरार में भरा खनिज",
        "Lode — horizontal sedimentary seam": "लोड—क्षैतिज अवसादी परत",
        "Bed deposit — material left after leaching": "परतदार निक्षेप—धुलकर निकलने के बाद बचा पदार्थ"
      },
      "explanation": "अवशिष्ट निक्षेप में मूल चट्टान के अपक्षय के बाद कम घुलनशील पदार्थ वहीं जमा रहता है।"
    },
    "pa": {
      "stem": "ਬਚੇ ਹੋਏ ਖਣਿਜ ਭੰਡਾਰ ਅਤੇ ਚੱਟਾਨਾਂ ਦੇ ਅਪਖੰਡਨ ਦੀ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Residual deposit — concentration left after weathering": "ਬਚੀਆਂ ਜਮ੍ਹਾਂਵਾਂ—ਚੱਟਾਨ ਭੁਰਨ ਮਗਰੋਂ ਬਚਿਆ ਖਣਿਜ ਇਕੱਠ",
        "Placer deposit — mineral filling a deep rock crack": "ਪਲੇਸਰ—ਡੂੰਘੀ ਚੱਟਾਨੀ ਤਰੇੜ ਵਿੱਚ ਭਰਿਆ ਖਣਿਜ",
        "Lode — horizontal sedimentary seam": "ਲੋਡ—ਪੱਧਰੀ ਤਲਛਟੀ ਪਰਤ",
        "Bed deposit — material left after leaching": "ਪਰਤਦਾਰ ਜਮ੍ਹਾਂਵਾਂ—ਧੁਲਾਈ ਮਗਰੋਂ ਬਚਿਆ ਪਦਾਰਥ"
      },
      "explanation": "ਬਚੀਆਂ ਜਮ੍ਹਾਂਵਾਂ ਵਿੱਚ ਮੂਲ ਚੱਟਾਨ ਦੇ ਭੁਰਨ ਮਗਰੋਂ ਘੱਟ ਘੁਲਣਸ਼ੀਲ ਪਦਾਰਥ ਉੱਥੇ ਹੀ ਰਹਿ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q024": {
    "englishStem": "Why is bauxite often linked with old plateau surfaces rather than active river channels?",
    "hi": {
      "stem": "बॉक्साइट का संबंध सक्रिय नदी धाराओं की अपेक्षा पुराने पठारों से अधिक क्यों है?",
      "options": {
        "Prolonged weathering can leave aluminium-rich residual material in place": "लंबे अपक्षय से ऐलुमिनियम-समृद्ध पदार्थ वहीं बच सकता है",
        "Bauxite forms only by river sorting": "बॉक्साइट केवल नदी की छँटाई से बनता है",
        "It is created by coalification": "यह कोयला बनने की प्रक्रिया से बनता है",
        "It requires marine salt evaporation": "इसके लिए समुद्री नमक का वाष्पीकरण आवश्यक है"
      },
      "explanation": "पुरानी पठारी सतहों पर लंबे अपक्षय के बाद ऐलुमिनियम-समृद्ध पदार्थ बचने से बॉक्साइट बन सकता है।"
    },
    "pa": {
      "stem": "ਬਾਕਸਾਈਟ ਦਾ ਸਬੰਧ ਵਗਦੇ ਦਰਿਆਵਾਂ ਨਾਲੋਂ ਪੁਰਾਣੇ ਪਠਾਰਾਂ ਨਾਲ ਵਧੇਰੇ ਕਿਉਂ ਹੈ?",
      "options": {
        "Prolonged weathering can leave aluminium-rich residual material in place": "ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਚੱਟਾਨ ਭੁਰਨ ਨਾਲ ਐਲੂਮੀਨੀਅਮ ਵਾਲਾ ਪਦਾਰਥ ਉੱਥੇ ਬਚ ਸਕਦਾ ਹੈ",
        "Bauxite forms only by river sorting": "ਬਾਕਸਾਈਟ ਕੇਵਲ ਦਰਿਆ ਦੀ ਛਾਂਟੀ ਨਾਲ ਬਣਦਾ ਹੈ",
        "It is created by coalification": "ਇਹ ਕੋਲਾ ਬਣਨ ਦੀ ਪ੍ਰਕਿਰਿਆ ਨਾਲ ਬਣਦਾ ਹੈ",
        "It requires marine salt evaporation": "ਇਸ ਲਈ ਸਮੁੰਦਰੀ ਲੂਣ ਦਾ ਵਾਸ਼ਪੀਕਰਨ ਜ਼ਰੂਰੀ ਹੈ"
      },
      "explanation": "ਪੁਰਾਣੀਆਂ ਪਠਾਰੀ ਸਤਹਾਂ ਉੱਤੇ ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਚੱਟਾਨ ਭੁਰਨ ਮਗਰੋਂ ਐਲੂਮੀਨੀਅਮ ਵਾਲਾ ਪਦਾਰਥ ਬਚਣ ਨਾਲ ਬਾਕਸਾਈਟ ਬਣ ਸਕਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q025": {
    "englishStem": "Heavy minerals such as gold may become concentrated in river sands as what type of deposit?",
    "hi": {
      "stem": "नदी की रेत में सोने जैसे भारी खनिज किस प्रकार के निक्षेप के रूप में जमा हो सकते हैं?",
      "options": {
        "Placer deposit": "प्लेसर निक्षेप",
        "Residual deposit": "अवशिष्ट निक्षेप",
        "Bedded coal deposit": "कोयले का परतदार निक्षेप",
        "Evaporite layer": "वाष्पीकरण से बनी परत"
      },
      "explanation": "सोने जैसे भारी खनिज नदी की रेत में अलग होकर जमा हो सकते हैं। ऐसी सांद्रता प्लेसर कहलाती है।"
    },
    "pa": {
      "stem": "ਦਰਿਆ ਦੀ ਰੇਤ ਵਿੱਚ ਸੋਨੇ ਵਰਗੇ ਭਾਰੀ ਖਣਿਜ ਕਿਸ ਕਿਸਮ ਦੇ ਭੰਡਾਰ ਵਜੋਂ ਇਕੱਠੇ ਹੋ ਸਕਦੇ ਹਨ?",
      "options": {
        "Placer deposit": "ਪਲੇਸਰ ਜਮ੍ਹਾਂਵਾਂ",
        "Residual deposit": "ਬਚੇ ਹੋਏ ਪਦਾਰਥ ਦੀਆਂ ਜਮ੍ਹਾਂਵਾਂ",
        "Bedded coal deposit": "ਕੋਲੇ ਦੀਆਂ ਪਰਤਦਾਰ ਜਮ੍ਹਾਂਵਾਂ",
        "Evaporite layer": "ਵਾਸ਼ਪੀਕਰਨ ਨਾਲ ਬਣੀ ਪਰਤ"
      },
      "explanation": "ਸੋਨੇ ਵਰਗੇ ਭਾਰੀ ਖਣਿਜ ਦਰਿਆ ਦੀ ਰੇਤ ਵਿੱਚ ਵੱਖ ਹੋ ਕੇ ਜਮ੍ਹਾਂ ਹੋ ਸਕਦੇ ਹਨ। ਅਜਿਹਾ ਇਕੱਠ ਪਲੇਸਰ ਕਹਾਉਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q026": {
    "englishStem": "Which process is central to the formation of placer deposits?",
    "hi": {
      "stem": "प्लेसर निक्षेपों के निर्माण में कौन-सी प्रक्रिया मुख्य है?",
      "options": {
        "Mechanical sorting by flowing water": "बहते पानी से कणों की छँटाई",
        "Leaching on a plateau": "पठार पर घुलनशील पदार्थों का धुलना",
        "Cooling inside a fault": "भ्रंश के अंदर ठंडा होना",
        "Compaction of plant remains": "पौधों के अवशेषों का दबकर सघन होना"
      },
      "explanation": "बहता पानी कणों को छाँटता है। भारी खनिज अनुकूल स्थानों पर जमा होकर प्लेसर बनाते हैं।"
    },
    "pa": {
      "stem": "ਦਰਿਆਈ ਰੇਤ ਵਿੱਚ ਭਾਰੀ ਖਣਿਜਾਂ ਦੇ ਭੰਡਾਰ ਬਣਨ ਵਿੱਚ ਕਿਹੜੀ ਕਿਰਿਆ ਮੁੱਖ ਹੈ?",
      "options": {
        "Mechanical sorting by flowing water": "ਵਗਦੇ ਪਾਣੀ ਨਾਲ ਕਣਾਂ ਦੀ ਛਾਂਟੀ",
        "Leaching on a plateau": "ਪਠਾਰ ਉੱਤੇ ਘੁਲਣਸ਼ੀਲ ਪਦਾਰਥਾਂ ਦਾ ਧੁਲਣਾ",
        "Cooling inside a fault": "ਭ੍ਰੰਸ਼ ਦੇ ਅੰਦਰ ਠੰਢਾ ਹੋਣਾ",
        "Compaction of plant remains": "ਪੌਦਿਆਂ ਦੀ ਰਹਿੰਦ ਦਾ ਦੱਬ ਕੇ ਸੰਘਣਾ ਹੋਣਾ"
      },
      "explanation": "ਵਗਦਾ ਪਾਣੀ ਕਣਾਂ ਦੀ ਛਾਂਟੀ ਕਰਦਾ ਹੈ। ਭਾਰੀ ਖਣਿਜ ਢੁੱਕਵੀਆਂ ਥਾਵਾਂ ਉੱਤੇ ਇਕੱਠੇ ਹੋ ਕੇ ਪਲੇਸਰ ਬਣਾਉਂਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q027": {
    "englishStem": "Consider the statements: I. Placer deposits are often found in alluvial sands. II. They form because heavy minerals are easily dissolved in water. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. प्लेसर निक्षेप अक्सर जलोढ़ रेत में मिलते हैं। II. वे इसलिए बनते हैं क्योंकि भारी खनिज पानी में आसानी से घुल जाते हैं। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न I सही है, न II"
      },
      "explanation": "प्लेसर जलोढ़ रेत में सामान्य हैं। भारी खनिज घुलकर नहीं, कणों की छँटाई से जमा होते हैं। केवल I सही है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਦਰਿਆਈ ਰੇਤ ਵਿੱਚ ਭਾਰੀ ਖਣਿਜਾਂ ਦੇ ਭੰਡਾਰ ਅਕਸਰ ਮਿਲਦੇ ਹਨ। II. ਇਹ ਇਸ ਲਈ ਬਣਦੇ ਹਨ ਕਿਉਂਕਿ ਭਾਰੀ ਖਣਿਜ ਪਾਣੀ ਵਿੱਚ ਆਸਾਨੀ ਨਾਲ ਘੁਲ ਜਾਂਦੇ ਹਨ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II"
      },
      "explanation": "ਪਲੇਸਰ ਜਲੋੜ ਰੇਤ ਵਿੱਚ ਆਮ ਹਨ। ਭਾਰੀ ਖਣਿਜ ਘੁਲ ਕੇ ਨਹੀਂ, ਕਣਾਂ ਦੀ ਛਾਂਟੀ ਨਾਲ ਇਕੱਠੇ ਹੁੰਦੇ ਹਨ। ਕੇਵਲ I ਸਹੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q028": {
    "englishStem": "A prospector finds dense metallic grains concentrated behind bends in a river channel. Which deposit is most likely?",
    "hi": {
      "stem": "नदी के मोड़ के पीछे भारी धात्विक कण जमा मिले हैं। यह किस प्रकार का निक्षेप हो सकता है?",
      "options": {
        "A placer deposit": "प्लेसर निक्षेप",
        "A lode deposit": "लोड निक्षेप",
        "A residual bauxite deposit": "अवशिष्ट बॉक्साइट निक्षेप",
        "A sedimentary coal seam": "कोयले की अवसादी परत"
      },
      "explanation": "नदी के मोड़ के पास पानी की गति कम होने से भारी धात्विक कण जमा हो सकते हैं। यह प्लेसर का संकेत है।"
    },
    "pa": {
      "stem": "ਦਰਿਆ ਦੇ ਮੋੜ ਪਿੱਛੇ ਭਾਰੀ ਧਾਤੂ ਕਣ ਇਕੱਠੇ ਮਿਲੇ ਹਨ। ਇਹ ਕਿਸ ਕਿਸਮ ਦਾ ਭੰਡਾਰ ਹੋ ਸਕਦਾ ਹੈ?",
      "options": {
        "A placer deposit": "ਪਲੇਸਰ ਜਮ੍ਹਾਂਵਾਂ",
        "A lode deposit": "ਲੋਡ ਜਮ੍ਹਾਂਵਾਂ",
        "A residual bauxite deposit": "ਬਾਕਸਾਈਟ ਦੀਆਂ ਬਚੀਆਂ ਜਮ੍ਹਾਂਵਾਂ",
        "A sedimentary coal seam": "ਕੋਲੇ ਦੀ ਤਲਛਟੀ ਪਰਤ"
      },
      "explanation": "ਦਰਿਆ ਦੇ ਮੋੜ ਨੇੜੇ ਪਾਣੀ ਦੀ ਰਫ਼ਤਾਰ ਘਟਣ ਨਾਲ ਭਾਰੀ ਧਾਤੂ ਕਣ ਜਮ੍ਹਾਂ ਹੋ ਸਕਦੇ ਹਨ। ਇਹ ਪਲੇਸਰ ਦੀ ਨਿਸ਼ਾਨੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q029": {
    "englishStem": "Which pair is correctly matched in Placer and alluvial deposits?",
    "hi": {
      "stem": "प्लेसर और जलोढ़ निक्षेपों की कौन-सी जोड़ी सही है?",
      "options": {
        "Placer — heavy mineral concentration in alluvial material": "प्लेसर—जलोढ़ पदार्थ में भारी खनिजों का जमाव",
        "Lode — mineral concentration in river sand": "लोड—नदी की रेत में खनिजों का जमाव",
        "Residual — mineral seam parallel to strata": "अवशिष्ट—संस्तरों के समानांतर खनिज परत",
        "Bed — mineral left after surface leaching": "संस्तर—सतह पर धुलाई के बाद बचा खनिज"
      },
      "explanation": "प्लेसर में भारी खनिज कण जलोढ़ पदार्थ में छँटकर एकत्र होते हैं।"
    },
    "pa": {
      "stem": "ਦਰਿਆਈ ਰੇਤ ਵਿੱਚ ਭਾਰੀ ਖਣਿਜਾਂ ਦੇ ਭੰਡਾਰ ਅਤੇ ਜਲੋੜ ਭੰਡਾਰਾਂ ਦੀ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Placer — heavy mineral concentration in alluvial material": "ਪਲੇਸਰ—ਜਲੋੜ ਪਦਾਰਥ ਵਿੱਚ ਭਾਰੀ ਖਣਿਜਾਂ ਦਾ ਇਕੱਠ",
        "Lode — mineral concentration in river sand": "ਲੋਡ—ਦਰਿਆ ਦੀ ਰੇਤ ਵਿੱਚ ਖਣਿਜਾਂ ਦਾ ਇਕੱਠ",
        "Residual — mineral seam parallel to strata": "ਬਚੀਆਂ ਜਮ੍ਹਾਂਵਾਂ—ਤਹਿਆਂ ਦੇ ਸਮਾਂਤਰ ਖਣਿਜ ਪਰਤ",
        "Bed — mineral left after surface leaching": "ਤਹਿ—ਸਤਹ ਉੱਤੇ ਧੁਲਾਈ ਮਗਰੋਂ ਬਚਿਆ ਖਣਿਜ"
      },
      "explanation": "ਪਲੇਸਰ ਵਿੱਚ ਭਾਰੀ ਖਣਿਜ ਕਣ ਜਲੋੜ ਪਦਾਰਥ ਵਿੱਚੋਂ ਵੱਖ ਹੋ ਕੇ ਇਕੱਠੇ ਹੁੰਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q030": {
    "englishStem": "Deposit X is a gold-rich river sand; deposit Y is aluminium-rich material left after intense weathering. Which classification is correct?",
    "hi": {
      "stem": "निक्षेप X सोने से समृद्ध नदी की रेत है और Y तीव्र अपक्षय के बाद बचा एल्यूमिनियम समृद्ध पदार्थ है। इनका सही वर्गीकरण क्या है?",
      "options": {
        "X is placer and Y is residual": "X प्लेसर और Y अवशिष्ट है",
        "X is residual and Y is placer": "X अवशिष्ट और Y प्लेसर है",
        "Both are lodes": "दोनों लोड हैं",
        "Both are bedded deposits": "दोनों परतदार निक्षेप हैं"
      },
      "explanation": "नदी की रेत में सोने का सांद्रण प्लेसर है। अपक्षय के बाद वहीं बचा ऐलुमिनियम-समृद्ध पदार्थ अवशिष्ट निक्षेप है।"
    },
    "pa": {
      "stem": "ਭੰਡਾਰ X ਸੋਨੇ ਨਾਲ ਭਰਪੂਰ ਦਰਿਆਈ ਰੇਤ ਹੈ ਅਤੇ Y ਤੀਬਰ ਅਪਖੰਡਨ ਤੋਂ ਬਾਅਦ ਬਚਿਆ ਐਲੂਮੀਨੀਅਮ ਨਾਲ ਭਰਪੂਰ ਪਦਾਰਥ ਹੈ। ਇਨ੍ਹਾਂ ਦਾ ਸਹੀ ਵਰਗੀਕਰਨ ਕੀ ਹੈ?",
      "options": {
        "X is placer and Y is residual": "X ਪਲੇਸਰ ਅਤੇ Y ਬਚੀਆਂ ਜਮ੍ਹਾਂਵਾਂ ਹਨ",
        "X is residual and Y is placer": "X ਬਚੀਆਂ ਜਮ੍ਹਾਂਵਾਂ ਅਤੇ Y ਪਲੇਸਰ ਹੈ",
        "Both are lodes": "ਦੋਵੇਂ ਲੋਡ ਹਨ",
        "Both are bedded deposits": "ਦੋਵੇਂ ਪਰਤਦਾਰ ਜਮ੍ਹਾਂਵਾਂ ਹਨ"
      },
      "explanation": "ਦਰਿਆ ਦੀ ਰੇਤ ਵਿੱਚ ਸੋਨੇ ਦਾ ਇਕੱਠ ਪਲੇਸਰ ਹੈ। ਚੱਟਾਨ ਭੁਰਨ ਮਗਰੋਂ ਉੱਥੇ ਬਚਿਆ ਐਲੂਮੀਨੀਅਮ ਵਾਲਾ ਪਦਾਰਥ ਬਚੀਆਂ ਜਮ੍ਹਾਂਵਾਂ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q031": {
    "englishStem": "Which group of minerals contains iron and is therefore classed as ferrous?",
    "hi": {
      "stem": "किस खनिज समूह में लोहा होता है और इसीलिए उसे लौह खनिज माना जाता है?",
      "options": {
        "Iron ore, manganese and chromite": "लौह अयस्क, मैंगनीज और क्रोमाइट",
        "Bauxite, copper and lead": "बॉक्साइट, तांबा और सीसा",
        "Mica, limestone and gypsum": "अभ्रक, चूना पत्थर और जिप्सम",
        "Gold, silver and copper": "सोना, चाँदी और तांबा"
      },
      "explanation": "लौह अयस्क, मैंगनीज और क्रोमाइट को इस्पात उद्योग से जुड़े लौह और लौह-मिश्रधातु खनिजों में रखा जाता है।"
    },
    "pa": {
      "stem": "ਕਿਹੜੇ ਖਣਿਜ ਸਮੂਹ ਵਿੱਚ ਲੋਹਾ ਹੁੰਦਾ ਹੈ ਅਤੇ ਇਸ ਕਰਕੇ ਉਸ ਨੂੰ ਲੋਹੇ ਵਾਲੇ ਖਣਿਜਾਂ ਵਿੱਚ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ?",
      "options": {
        "Iron ore, manganese and chromite": "ਲੋਹ ਅਯਸਕ, ਮੈਂਗਨੀਜ਼ ਅਤੇ ਕ੍ਰੋਮਾਈਟ",
        "Bauxite, copper and lead": "ਬਾਕਸਾਈਟ, ਤਾਂਬਾ ਅਤੇ ਸਿੱਕਾ",
        "Mica, limestone and gypsum": "ਅਭਰਕ, ਚੂਨਾ ਪੱਥਰ ਅਤੇ ਜਿਪਸਮ",
        "Gold, silver and copper": "ਸੋਨਾ, ਚਾਂਦੀ ਅਤੇ ਤਾਂਬਾ"
      },
      "explanation": "ਲੋਹ ਅਯਸਕ, ਮੈਂਗਨੀਜ਼ ਅਤੇ ਕ੍ਰੋਮਾਈਟ ਨੂੰ ਸਟੀਲ ਉਦਯੋਗ ਨਾਲ ਜੁੜੇ ਲੋਹ ਅਤੇ ਲੋਹ ਮਿਸ਼ਰਧਾਤੂ ਖਣਿਜਾਂ ਵਿੱਚ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q032": {
    "englishStem": "Why are manganese and chromite commonly grouped with iron ore in mineral geography?",
    "hi": {
      "stem": "खनिज भूगोल में मैंगनीज और क्रोमाइट को लौह अयस्क के साथ क्यों रखा जाता है?",
      "options": {
        "They are important ferrous or ferro-alloy minerals used with iron and steel": "ये लोहे और इस्पात के साथ काम आने वाले लौह या लौह-मिश्रधातु खनिज हैं",
        "They are all non-metallic minerals": "ये सभी अधात्विक खनिज हैं",
        "They occur only in river sands": "ये केवल नदी की रेत में मिलते हैं",
        "They are all fuels": "ये सभी ईंधन हैं"
      },
      "explanation": "मैंगनीज और क्रोमाइट इस्पात व लौह मिश्रधातुओं के उत्पादन में काम आते हैं। इसी उपयोग के कारण इन्हें लौह अयस्क के साथ पढ़ा जाता है।"
    },
    "pa": {
      "stem": "ਖਣਿਜ ਭੂਗੋਲ ਵਿੱਚ ਮੈਂਗਨੀਜ਼ ਅਤੇ ਕ੍ਰੋਮਾਈਟ ਨੂੰ ਲੋਹੇ ਦੀ ਅਯਸਕ ਦੇ ਨਾਲ ਕਿਉਂ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ?",
      "options": {
        "They are important ferrous or ferro-alloy minerals used with iron and steel": "ਇਹ ਲੋਹੇ ਅਤੇ ਸਟੀਲ ਨਾਲ ਵਰਤੇ ਜਾਣ ਵਾਲੇ ਲੋਹ ਜਾਂ ਲੋਹ ਮਿਸ਼ਰਧਾਤੂ ਖਣਿਜ ਹਨ",
        "They are all non-metallic minerals": "ਇਹ ਸਾਰੇ ਅਧਾਤੂ ਖਣਿਜ ਹਨ",
        "They occur only in river sands": "ਇਹ ਕੇਵਲ ਦਰਿਆ ਦੀ ਰੇਤ ਵਿੱਚ ਮਿਲਦੇ ਹਨ",
        "They are all fuels": "ਇਹ ਸਾਰੇ ਬਾਲਣ ਹਨ"
      },
      "explanation": "ਮੈਂਗਨੀਜ਼ ਅਤੇ ਕ੍ਰੋਮਾਈਟ ਸਟੀਲ ਤੇ ਲੋਹ ਮਿਸ਼ਰਧਾਤਾਂ ਬਣਾਉਣ ਵਿੱਚ ਵਰਤੇ ਜਾਂਦੇ ਹਨ। ਇਸੇ ਵਰਤੋਂ ਕਰਕੇ ਇਨ੍ਹਾਂ ਨੂੰ ਲੋਹ ਅਯਸਕ ਨਾਲ ਪੜ੍ਹਿਆ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q033": {
    "englishStem": "Consider the statements: I. Ferrous minerals are important to metallurgical industries. II. Bauxite is a ferrous mineral. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. लौह खनिज धातुकर्म उद्योगों के लिए महत्वपूर्ण हैं। II. बॉक्साइट एक लौह खनिज है। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न I सही है, न II"
      },
      "explanation": "लौह खनिज धातुकर्म में महत्त्वपूर्ण हैं। बॉक्साइट ऐलुमिनियम का अयस्क है, इसलिए अलौह है। केवल I सही है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਲੋਹੇ ਵਾਲੇ ਖਣਿਜ ਧਾਤ ਉਦਯੋਗਾਂ ਲਈ ਮਹੱਤਵਪੂਰਨ ਹਨ। II. ਬਾਕਸਾਈਟ ਲੋਹੇ ਵਾਲਾ ਖਣਿਜ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II"
      },
      "explanation": "ਲੋਹ ਖਣਿਜ ਧਾਤਾਂ ਬਣਾਉਣ ਵਿੱਚ ਮਹੱਤਵਪੂਰਨ ਹਨ। ਬਾਕਸਾਈਟ ਐਲੂਮੀਨੀਅਮ ਦਾ ਅਯਸਕ ਹੈ, ਇਸ ਲਈ ਅਲੋਹ ਹੈ। ਕੇਵਲ I ਸਹੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q034": {
    "englishStem": "Which of the following is NOT a ferrous mineral?",
    "hi": {
      "stem": "निम्न में से कौन-सा लौह खनिज नहीं है?",
      "options": {
        "Bauxite": "बॉक्साइट",
        "Iron ore": "लौह अयस्क",
        "Manganese": "मैंगनीज",
        "Chromite": "क्रोमाइट"
      },
      "explanation": "बॉक्साइट ऐलुमिनियम का अयस्क है और अलौह श्रेणी में आता है।"
    },
    "pa": {
      "stem": "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਖਣਿਜ ਲੋਹੇ ਵਾਲਾ ਨਹੀਂ ਹੈ?",
      "options": {
        "Bauxite": "ਬਾਕਸਾਈਟ",
        "Iron ore": "ਲੋਹ ਅਯਸਕ",
        "Manganese": "ਮੈਂਗਨੀਜ਼",
        "Chromite": "ਕ੍ਰੋਮਾਈਟ"
      },
      "explanation": "ਬਾਕਸਾਈਟ ਐਲੂਮੀਨੀਅਮ ਦਾ ਅਯਸਕ ਹੈ ਅਤੇ ਅਲੋਹ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਆਉਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q035": {
    "englishStem": "Which pair is correctly matched in Ferrous minerals?",
    "hi": {
      "stem": "लौह खनिजों की कौन-सी जोड़ी सही है?",
      "options": {
        "Chromite — ferrous/ferro-alloy mineral": "क्रोमाइट—लौह या लौह-मिश्रधातु खनिज",
        "Bauxite — ferrous mineral": "बॉक्साइट—लौह खनिज",
        "Mica — metallic ferrous mineral": "अभ्रक—धात्विक लौह खनिज",
        "Limestone — non-ferrous metal ore": "चूना पत्थर—अलौह धातु का अयस्क"
      },
      "explanation": "क्रोमाइट इस्पात में प्रयुक्त लौह-मिश्रधातु खनिज है। बॉक्साइट अलौह है और अभ्रक व चूना पत्थर अधात्विक हैं।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਵਾਲੇ ਖਣਿਜਾਂ ਦੀ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Chromite — ferrous/ferro-alloy mineral": "ਕ੍ਰੋਮਾਈਟ—ਲੋਹ ਜਾਂ ਲੋਹ ਮਿਸ਼ਰਧਾਤੂ ਖਣਿਜ",
        "Bauxite — ferrous mineral": "ਬਾਕਸਾਈਟ—ਲੋਹ ਖਣਿਜ",
        "Mica — metallic ferrous mineral": "ਅਭਰਕ—ਧਾਤੂ ਲੋਹ ਖਣਿਜ",
        "Limestone — non-ferrous metal ore": "ਚੂਨਾ ਪੱਥਰ—ਅਲੋਹ ਧਾਤ ਦਾ ਅਯਸਕ"
      },
      "explanation": "ਕ੍ਰੋਮਾਈਟ ਸਟੀਲ ਵਿੱਚ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਲੋਹ ਮਿਸ਼ਰਧਾਤੂ ਖਣਿਜ ਹੈ। ਬਾਕਸਾਈਟ ਅਲੋਹ ਹੈ ਅਤੇ ਅਭਰਕ ਤੇ ਚੂਨਾ ਪੱਥਰ ਅਧਾਤੂ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q036": {
    "englishStem": "A proposed alloy-steel plant wants nearby supplies of iron ore plus two important alloy minerals. Which pair would be most relevant?",
    "hi": {
      "stem": "प्रस्तावित मिश्र धातु इस्पात संयंत्र को लौह अयस्क के साथ किन दो मिश्र धातु खनिजों की आपूर्ति सबसे अधिक उपयोगी होगी?",
      "options": {
        "Manganese and chromite": "मैंगनीज और क्रोमाइट",
        "Mica and gypsum": "अभ्रक और जिप्सम",
        "Bauxite and limestone only": "केवल बॉक्साइट और चूना पत्थर",
        "Gold and silver": "सोना और चाँदी"
      },
      "explanation": "मैंगनीज और क्रोमाइट लौह अयस्क के साथ मिश्रधातु इस्पात बनाने में उपयोगी हैं।"
    },
    "pa": {
      "stem": "ਪ੍ਰਸਤਾਵਿਤ ਮਿਸ਼ਰਤ ਇਸਪਾਤ ਕਾਰਖ਼ਾਨੇ ਨੂੰ ਲੋਹੇ ਦੀ ਅਯਸਕ ਦੇ ਨਾਲ ਕਿਹੜੇ ਦੋ ਮਿਸ਼ਰਤ ਧਾਤ ਬਣਾਉਣ ਵਾਲੇ ਖਣਿਜਾਂ ਦੀ ਸਪਲਾਈ ਸਭ ਤੋਂ ਲਾਭਕਾਰੀ ਹੋਵੇਗੀ?",
      "options": {
        "Manganese and chromite": "ਮੈਂਗਨੀਜ਼ ਅਤੇ ਕ੍ਰੋਮਾਈਟ",
        "Mica and gypsum": "ਅਭਰਕ ਅਤੇ ਜਿਪਸਮ",
        "Bauxite and limestone only": "ਕੇਵਲ ਬਾਕਸਾਈਟ ਅਤੇ ਚੂਨਾ ਪੱਥਰ",
        "Gold and silver": "ਸੋਨਾ ਅਤੇ ਚਾਂਦੀ"
      },
      "explanation": "ਮੈਂਗਨੀਜ਼ ਅਤੇ ਕ੍ਰੋਮਾਈਟ ਲੋਹ ਅਯਸਕ ਨਾਲ ਮਿਸ਼ਰਧਾਤੂ ਸਟੀਲ ਬਣਾਉਣ ਵਿੱਚ ਲਾਭਕਾਰੀ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q037": {
    "englishStem": "Which set consists entirely of non-ferrous metallic minerals?",
    "hi": {
      "stem": "किस समूह में केवल अलौह धात्विक खनिज हैं?",
      "options": {
        "Bauxite, copper and lead-zinc": "बॉक्साइट, तांबा और सीसा-जस्ता",
        "Iron ore, manganese and chromite": "लौह अयस्क, मैंगनीज और क्रोमाइट",
        "Mica, gypsum and limestone": "अभ्रक, जिप्सम और चूना पत्थर",
        "Coal, petroleum and natural gas": "कोयला, पेट्रोलियम और प्राकृतिक गैस"
      },
      "explanation": "बॉक्साइट, तांबा और सीसा-जस्ता अलौह धातुओं के स्रोत हैं।"
    },
    "pa": {
      "stem": "ਕਿਹੜੇ ਸਮੂਹ ਵਿੱਚ ਸਿਰਫ਼ ਲੋਹੇ ਤੋਂ ਰਹਿਤ ਧਾਤੂ ਖਣਿਜ ਹਨ?",
      "options": {
        "Bauxite, copper and lead-zinc": "ਬਾਕਸਾਈਟ, ਤਾਂਬਾ ਅਤੇ ਸੀਸਾ-ਜ਼ਿੰਕ",
        "Iron ore, manganese and chromite": "ਲੋਹ ਅਯਸਕ, ਮੈਂਗਨੀਜ਼ ਅਤੇ ਕ੍ਰੋਮਾਈਟ",
        "Mica, gypsum and limestone": "ਅਭਰਕ, ਜਿਪਸਮ ਅਤੇ ਚੂਨਾ ਪੱਥਰ",
        "Coal, petroleum and natural gas": "ਕੋਲਾ, ਪੈਟਰੋਲੀਅਮ ਅਤੇ ਕੁਦਰਤੀ ਗੈਸ"
      },
      "explanation": "ਬਾਕਸਾਈਟ, ਤਾਂਬਾ ਅਤੇ ਸੀਸਾ-ਜ਼ਿੰਕ ਅਲੋਹ ਧਾਤਾਂ ਦੇ ਸਰੋਤ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q038": {
    "englishStem": "Which mineral should be placed in the non-ferrous category rather than the ferrous category?",
    "hi": {
      "stem": "किस खनिज को लौह के बजाय अलौह वर्ग में रखा जाना चाहिए?",
      "options": {
        "Copper": "तांबा",
        "Iron ore": "लौह अयस्क",
        "Manganese": "मैंगनीज",
        "Chromite": "क्रोमाइट"
      },
      "explanation": "तांबा अलौह धातु है। लौह अयस्क, मैंगनीज और क्रोमाइट लौह तथा लौह-मिश्रधातु समूह में आते हैं।"
    },
    "pa": {
      "stem": "ਕਿਹੜੇ ਖਣਿਜ ਨੂੰ ਲੋਹੇ ਵਾਲੇ ਵਰਗ ਦੀ ਥਾਂ ਲੋਹੇ ਤੋਂ ਰਹਿਤ ਵਰਗ ਵਿੱਚ ਰੱਖਣਾ ਚਾਹੀਦਾ ਹੈ?",
      "options": {
        "Copper": "ਤਾਂਬਾ",
        "Iron ore": "ਲੋਹ ਅਯਸਕ",
        "Manganese": "ਮੈਂਗਨੀਜ਼",
        "Chromite": "ਕ੍ਰੋਮਾਈਟ"
      },
      "explanation": "ਤਾਂਬਾ ਅਲੋਹ ਧਾਤ ਹੈ। ਲੋਹ ਅਯਸਕ, ਮੈਂਗਨੀਜ਼ ਅਤੇ ਕ੍ਰੋਮਾਈਟ ਲੋਹ ਤੇ ਲੋਹ ਮਿਸ਼ਰਧਾਤੂ ਸਮੂਹ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q039": {
    "englishStem": "Consider the statements: I. Bauxite is non-ferrous. II. Copper is non-metallic. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. बॉक्साइट अलौह खनिज है। II. ताँबा अधात्विक खनिज है। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न I सही है, न II"
      },
      "explanation": "बॉक्साइट अलौह है और तांबा धात्विक है। इसलिए केवल I सही है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਬਾਕਸਾਈਟ ਲੋਹੇ ਤੋਂ ਰਹਿਤ ਧਾਤੂ ਖਣਿਜ ਹੈ। II. ਤਾਂਬਾ ਗੈਰ-ਧਾਤੂ ਖਣਿਜ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II"
      },
      "explanation": "ਬਾਕਸਾਈਟ ਅਲੋਹ ਹੈ ਅਤੇ ਤਾਂਬਾ ਧਾਤੂ ਹੈ। ਇਸ ਲਈ ਕੇਵਲ I ਸਹੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q040": {
    "englishStem": "A mineral is metallic but has no role as an iron-bearing ore. Which classification is most appropriate?",
    "hi": {
      "stem": "कोई खनिज धात्विक है, लेकिन लौह अयस्क नहीं है। उसका सबसे उपयुक्त वर्ग कौन-सा है?",
      "options": {
        "Non-ferrous metallic mineral": "अलौह धात्विक खनिज",
        "Non-metallic mineral in every case": "हर स्थिति में अधात्विक खनिज",
        "Fuel mineral": "ईंधन खनिज",
        "Sedimentary rock": "अवसादी चट्टान"
      },
      "explanation": "लोहे के अयस्क की श्रेणी में न आने वाला धात्विक खनिज अलौह माना जाता है।"
    },
    "pa": {
      "stem": "ਕੋਈ ਖਣਿਜ ਧਾਤੂ ਹੈ ਪਰ ਲੋਹੇ ਦੀ ਅਯਸਕ ਨਹੀਂ ਹੈ। ਉਸ ਦੀ ਸਭ ਤੋਂ ਢੁਕਵੀਂ ਸ਼੍ਰੇਣੀ ਕਿਹੜੀ ਹੈ?",
      "options": {
        "Non-ferrous metallic mineral": "ਅਲੋਹ ਧਾਤੂ ਖਣਿਜ",
        "Non-metallic mineral in every case": "ਹਰ ਹਾਲਤ ਵਿੱਚ ਅਧਾਤੂ ਖਣਿਜ",
        "Fuel mineral": "ਬਾਲਣ ਖਣਿਜ",
        "Sedimentary rock": "ਤਲਛਟੀ ਚੱਟਾਨ"
      },
      "explanation": "ਲੋਹੇ ਦੇ ਅਯਸਕ ਦੀ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਨਾ ਆਉਣ ਵਾਲਾ ਧਾਤੂ ਖਣਿਜ ਅਲੋਹ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q041": {
    "englishStem": "Which pair is correctly matched in Non-ferrous metallic minerals?",
    "hi": {
      "stem": "अलौह धात्विक खनिजों की कौन-सी जोड़ी सही है?",
      "options": {
        "Bauxite — non-ferrous metallic mineral": "बॉक्साइट—अलौह धात्विक खनिज",
        "Manganese — non-ferrous mineral": "मैंगनीज—अलौह खनिज",
        "Limestone — metallic mineral": "चूना पत्थर—धात्विक खनिज",
        "Coal — non-ferrous metal": "कोयला—अलौह धातु"
      },
      "explanation": "बॉक्साइट ऐलुमिनियम का स्रोत है, इसलिए यह अलौह धात्विक खनिज है।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਤੋਂ ਰਹਿਤ ਧਾਤੂ ਖਣਿਜਾਂ ਦੀ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Bauxite — non-ferrous metallic mineral": "ਬਾਕਸਾਈਟ—ਅਲੋਹ ਧਾਤੂ ਖਣਿਜ",
        "Manganese — non-ferrous mineral": "ਮੈਂਗਨੀਜ਼—ਅਲੋਹ ਖਣਿਜ",
        "Limestone — metallic mineral": "ਚੂਨਾ ਪੱਥਰ—ਧਾਤੂ ਖਣਿਜ",
        "Coal — non-ferrous metal": "ਕੋਲਾ—ਅਲੋਹ ਧਾਤ"
      },
      "explanation": "ਬਾਕਸਾਈਟ ਐਲੂਮੀਨੀਅਮ ਦਾ ਸਰੋਤ ਹੈ, ਇਸ ਲਈ ਇਹ ਅਲੋਹ ਧਾਤੂ ਖਣਿਜ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q042": {
    "englishStem": "A classification table places iron ore, copper, bauxite and mica together. Which two entries should form the non-ferrous metallic subgroup?",
    "hi": {
      "stem": "लौह अयस्क, ताँबा, बॉक्साइट और अभ्रक में से कौन-से दो अलौह धात्विक खनिज हैं?",
      "options": {
        "Copper and bauxite": "तांबा और बॉक्साइट",
        "Iron ore and mica": "लौह अयस्क और अभ्रक",
        "Iron ore and copper": "लौह अयस्क और तांबा",
        "Bauxite and mica": "बॉक्साइट और अभ्रक"
      },
      "explanation": "तांबा और बॉक्साइट अलौह धात्विक समूह में हैं। लौह अयस्क लौह और अभ्रक अधात्विक है।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਦੀ ਅਯਸਕ, ਤਾਂਬਾ, ਬਾਕਸਾਈਟ ਅਤੇ ਅਭਰਕ ਵਿੱਚੋਂ ਕਿਹੜੇ ਦੋ ਲੋਹੇ ਤੋਂ ਰਹਿਤ ਧਾਤੂ ਖਣਿਜ ਹਨ?",
      "options": {
        "Copper and bauxite": "ਤਾਂਬਾ ਅਤੇ ਬਾਕਸਾਈਟ",
        "Iron ore and mica": "ਲੋਹ ਅਯਸਕ ਅਤੇ ਅਭਰਕ",
        "Iron ore and copper": "ਲੋਹ ਅਯਸਕ ਅਤੇ ਤਾਂਬਾ",
        "Bauxite and mica": "ਬਾਕਸਾਈਟ ਅਤੇ ਅਭਰਕ"
      },
      "explanation": "ਤਾਂਬਾ ਅਤੇ ਬਾਕਸਾਈਟ ਅਲੋਹ ਧਾਤੂ ਸਮੂਹ ਵਿੱਚ ਹਨ। ਲੋਹ ਅਯਸਕ ਲੋਹ ਸ਼੍ਰੇਣੀ ਦਾ ਅਤੇ ਅਭਰਕ ਅਧਾਤੂ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q043": {
    "englishStem": "Which set consists entirely of non-metallic minerals?",
    "hi": {
      "stem": "किस समूह में केवल अधात्विक खनिज हैं?",
      "options": {
        "Mica, limestone and gypsum": "अभ्रक, चूना पत्थर और जिप्सम",
        "Iron ore, manganese and chromite": "लौह अयस्क, मैंगनीज और क्रोमाइट",
        "Bauxite, copper and zinc": "बॉक्साइट, तांबा और जस्ता",
        "Coal, petroleum and natural gas": "कोयला, पेट्रोलियम और प्राकृतिक गैस"
      },
      "explanation": "अभ्रक, चूना पत्थर और जिप्सम अधात्विक खनिज संसाधन हैं।"
    },
    "pa": {
      "stem": "ਕਿਹੜੇ ਸਮੂਹ ਵਿੱਚ ਸਿਰਫ਼ ਗੈਰ-ਧਾਤੂ ਖਣਿਜ ਹਨ?",
      "options": {
        "Mica, limestone and gypsum": "ਅਭਰਕ, ਚੂਨਾ ਪੱਥਰ ਅਤੇ ਜਿਪਸਮ",
        "Iron ore, manganese and chromite": "ਲੋਹ ਅਯਸਕ, ਮੈਂਗਨੀਜ਼ ਅਤੇ ਕ੍ਰੋਮਾਈਟ",
        "Bauxite, copper and zinc": "ਬਾਕਸਾਈਟ, ਤਾਂਬਾ ਅਤੇ ਜ਼ਿੰਕ",
        "Coal, petroleum and natural gas": "ਕੋਲਾ, ਪੈਟਰੋਲੀਅਮ ਅਤੇ ਕੁਦਰਤੀ ਗੈਸ"
      },
      "explanation": "ਅਭਰਕ, ਚੂਨਾ ਪੱਥਰ ਅਤੇ ਜਿਪਸਮ ਅਧਾਤੂ ਖਣਿਜ ਸਰੋਤ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q044": {
    "englishStem": "Which mineral is non-metallic despite its major industrial importance?",
    "hi": {
      "stem": "औद्योगिक महत्व के बावजूद कौन-सा खनिज अधात्विक है?",
      "options": {
        "Mica": "अभ्रक",
        "Copper": "तांबा",
        "Bauxite": "बॉक्साइट",
        "Chromite": "क्रोमाइट"
      },
      "explanation": "अभ्रक विद्युत रोधन जैसे औद्योगिक उपयोगों वाला अधात्विक खनिज है।"
    },
    "pa": {
      "stem": "ਉਦਯੋਗਿਕ ਮਹੱਤਤਾ ਦੇ ਬਾਵਜੂਦ ਕਿਹੜਾ ਖਣਿਜ ਗੈਰ-ਧਾਤੂ ਹੈ?",
      "options": {
        "Mica": "ਅਭਰਕ",
        "Copper": "ਤਾਂਬਾ",
        "Bauxite": "ਬਾਕਸਾਈਟ",
        "Chromite": "ਕ੍ਰੋਮਾਈਟ"
      },
      "explanation": "ਅਭਰਕ ਅਧਾਤੂ ਖਣਿਜ ਹੈ ਜੋ ਬਿਜਲੀ ਰੋਕਣ ਵਾਲੀ ਪਰਤ ਬਣਾਉਣ ਵਰਗੇ ਉਦਯੋਗਿਕ ਕੰਮਾਂ ਵਿੱਚ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q045": {
    "englishStem": "Consider the statements: I. Limestone is non-metallic. II. Every non-metallic mineral is an energy resource. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. चूना पत्थर अधात्विक है। II. हर अधात्विक खनिज ऊर्जा संसाधन है। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न I सही है, न II"
      },
      "explanation": "चूना पत्थर अधात्विक है, लेकिन सभी अधात्विक खनिज ऊर्जा स्रोत नहीं हैं। केवल I सही है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਚੂਨਾ ਪੱਥਰ ਗੈਰ-ਧਾਤੂ ਹੈ। II. ਹਰ ਗੈਰ-ਧਾਤੂ ਖਣਿਜ ਊਰਜਾ ਸਰੋਤ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II"
      },
      "explanation": "ਚੂਨਾ ਪੱਥਰ ਅਧਾਤੂ ਹੈ, ਪਰ ਸਾਰੇ ਅਧਾਤੂ ਖਣਿਜ ਊਰਜਾ ਦੇ ਸਰੋਤ ਨਹੀਂ ਹਨ। ਕੇਵਲ I ਸਹੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q046": {
    "englishStem": "A factory needs a mineral raw material for cement rather than a metal ore. Which mineral is most relevant?",
    "hi": {
      "stem": "सीमेंट बनाने के लिए धात्विक अयस्क के बजाय किस खनिज कच्चे माल की आवश्यकता है?",
      "options": {
        "Limestone": "चूना पत्थर",
        "Iron ore": "लौह अयस्क",
        "Copper ore": "तांबे का अयस्क",
        "Chromite": "क्रोमाइट"
      },
      "explanation": "चूना पत्थर सीमेंट के निर्माण का प्रमुख कच्चा माल है।"
    },
    "pa": {
      "stem": "ਸੀਮਿੰਟ ਬਣਾਉਣ ਲਈ ਅਯਸਕ ਦੀ ਥਾਂ ਕਿਹੜੇ ਖਣਿਜ ਕੱਚੇ ਮਾਲ ਦੀ ਲੋੜ ਹੈ?",
      "options": {
        "Limestone": "ਚੂਨਾ ਪੱਥਰ",
        "Iron ore": "ਲੋਹ ਅਯਸਕ",
        "Copper ore": "ਤਾਂਬੇ ਦਾ ਅਯਸਕ",
        "Chromite": "ਕ੍ਰੋਮਾਈਟ"
      },
      "explanation": "ਚੂਨਾ ਪੱਥਰ ਸੀਮਿੰਟ ਬਣਾਉਣ ਦਾ ਮੁੱਖ ਕੱਚਾ ਮਾਲ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q047": {
    "englishStem": "Which pair is correctly matched in Non-metallic minerals?",
    "hi": {
      "stem": "अधात्विक खनिजों की कौन-सी जोड़ी सही है?",
      "options": {
        "Gypsum — non-metallic mineral": "जिप्सम—अधात्विक खनिज",
        "Copper — non-metallic mineral": "तांबा—अधात्विक खनिज",
        "Manganese — non-metallic mineral": "मैंगनीज—अधात्विक खनिज",
        "Bauxite — non-metallic mineral": "बॉक्साइट—अधात्विक खनिज"
      },
      "explanation": "जिप्सम अधात्विक है। तांबा, मैंगनीज और बॉक्साइट धात्विक समूह से जुड़े हैं।"
    },
    "pa": {
      "stem": "ਗੈਰ-ਧਾਤੂ ਖਣਿਜਾਂ ਦੀ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Gypsum — non-metallic mineral": "ਜਿਪਸਮ—ਅਧਾਤੂ ਖਣਿਜ",
        "Copper — non-metallic mineral": "ਤਾਂਬਾ—ਅਧਾਤੂ ਖਣਿਜ",
        "Manganese — non-metallic mineral": "ਮੈਂਗਨੀਜ਼—ਅਧਾਤੂ ਖਣਿਜ",
        "Bauxite — non-metallic mineral": "ਬਾਕਸਾਈਟ—ਅਧਾਤੂ ਖਣਿਜ"
      },
      "explanation": "ਜਿਪਸਮ ਅਧਾਤੂ ਹੈ। ਤਾਂਬਾ, ਮੈਂਗਨੀਜ਼ ਅਤੇ ਬਾਕਸਾਈਟ ਧਾਤੂ ਸਮੂਹ ਨਾਲ ਜੁੜੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q048": {
    "englishStem": "Which classification correctly separates four resources: mica, limestone, copper and iron ore?",
    "hi": {
      "stem": "अभ्रक, चूना पत्थर, ताँबा और लौह अयस्क का सही वर्गीकरण कौन-सा है?",
      "options": {
        "Mica and limestone are non-metallic; copper and iron ore are metallic": "अभ्रक और चूना पत्थर अधात्विक हैं, तांबा और लौह अयस्क धात्विक हैं",
        "Only mica is non-metallic": "केवल अभ्रक अधात्विक है",
        "Copper and limestone are non-metallic": "तांबा और चूना पत्थर अधात्विक हैं",
        "All four are metallic": "चारों धात्विक हैं"
      },
      "explanation": "अभ्रक और चूना पत्थर अधात्विक संसाधन हैं। तांबा धातु है और लौह अयस्क लोहे का स्रोत है।"
    },
    "pa": {
      "stem": "ਅਭਰਕ, ਚੂਨਾ ਪੱਥਰ, ਤਾਂਬਾ ਅਤੇ ਲੋਹੇ ਦੀ ਅਯਸਕ ਦਾ ਸਹੀ ਵਰਗੀਕਰਨ ਕਿਹੜਾ ਹੈ?",
      "options": {
        "Mica and limestone are non-metallic; copper and iron ore are metallic": "ਅਭਰਕ ਤੇ ਚੂਨਾ ਪੱਥਰ ਅਧਾਤੂ ਹਨ, ਤਾਂਬਾ ਤੇ ਲੋਹ ਅਯਸਕ ਧਾਤੂ ਹਨ",
        "Only mica is non-metallic": "ਕੇਵਲ ਅਭਰਕ ਅਧਾਤੂ ਹੈ",
        "Copper and limestone are non-metallic": "ਤਾਂਬਾ ਅਤੇ ਚੂਨਾ ਪੱਥਰ ਅਧਾਤੂ ਹਨ",
        "All four are metallic": "ਚਾਰੇ ਧਾਤੂ ਹਨ"
      },
      "explanation": "ਅਭਰਕ ਅਤੇ ਚੂਨਾ ਪੱਥਰ ਅਧਾਤੂ ਸਰੋਤ ਹਨ। ਤਾਂਬਾ ਧਾਤ ਹੈ ਅਤੇ ਲੋਹ ਅਯਸਕ ਲੋਹੇ ਦਾ ਸਰੋਤ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q049": {
    "englishStem": "Why is conservation important for mineral resources?",
    "hi": {
      "stem": "खनिज संसाधनों का संरक्षण क्यों महत्वपूर्ण है?",
      "options": {
        "They are finite and form over very long geological periods": "इनकी मात्रा सीमित है और ये बहुत लंबे भूवैज्ञानिक काल में बनते हैं",
        "They can be regenerated every crop season": "ये हर फसल ऋतु में फिर बन सकते हैं",
        "They are manufactured whenever demand rises": "माँग बढ़ने पर ये बनाए जाते हैं",
        "Mining automatically replaces depleted deposits": "खनन से समाप्त भंडार अपने आप भर जाते हैं"
      },
      "explanation": "खनिज भंडार सीमित हैं और मानव जीवन की समय-सीमा में फिर नहीं बनते। इसलिए उनका संरक्षण महत्त्वपूर्ण है।"
    },
    "pa": {
      "stem": "ਖਣਿਜ ਸਰੋਤਾਂ ਦੀ ਸੰਭਾਲ ਕਿਉਂ ਮਹੱਤਵਪੂਰਨ ਹੈ?",
      "options": {
        "They are finite and form over very long geological periods": "ਇਨ੍ਹਾਂ ਦੀ ਮਾਤਰਾ ਸੀਮਤ ਹੈ ਅਤੇ ਇਹ ਬਹੁਤ ਲੰਮੇ ਭੂ-ਵਿਗਿਆਨਕ ਸਮੇਂ ਵਿੱਚ ਬਣਦੇ ਹਨ",
        "They can be regenerated every crop season": "ਇਹ ਹਰ ਫ਼ਸਲੀ ਰੁੱਤ ਵਿੱਚ ਮੁੜ ਬਣ ਸਕਦੇ ਹਨ",
        "They are manufactured whenever demand rises": "ਮੰਗ ਵਧਣ ਉੱਤੇ ਇਹ ਬਣਾਏ ਜਾਂਦੇ ਹਨ",
        "Mining automatically replaces depleted deposits": "ਖਣਨ ਨਾਲ ਮੁੱਕੇ ਭੰਡਾਰ ਆਪਣੇ ਆਪ ਮੁੜ ਭਰ ਜਾਂਦੇ ਹਨ"
      },
      "explanation": "ਖਣਿਜ ਭੰਡਾਰ ਸੀਮਤ ਹਨ ਅਤੇ ਮਨੁੱਖੀ ਜੀਵਨ ਦੇ ਸਮੇਂ ਅੰਦਰ ਮੁੜ ਨਹੀਂ ਬਣਦੇ। ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਦੀ ਸੰਭਾਲ ਜ਼ਰੂਰੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q050": {
    "englishStem": "Which action most directly supports mineral conservation?",
    "hi": {
      "stem": "कौन-सा कदम खनिजों के संरक्षण में सीधे मदद करता है?",
      "options": {
        "Recycling metals and using mineral resources efficiently": "धातुओं का पुनर्चक्रण और खनिज संसाधनों का कुशल उपयोग",
        "Discarding metal scrap after one use": "धातु कबाड़ को एक बार उपयोग करके फेंकना",
        "Mining lower-grade ore without improving recovery": "प्राप्ति सुधारे बिना निम्न श्रेणी के अयस्क का खनन",
        "Replacing durable products more frequently": "टिकाऊ उत्पाद अधिक बार बदलना"
      },
      "explanation": "पुनर्चक्रण और कुशल उपयोग से नए खनन की आवश्यकता और संसाधनों की बर्बादी घटती है।"
    },
    "pa": {
      "stem": "ਕਿਹੜਾ ਕਦਮ ਖਣਿਜਾਂ ਦੀ ਸੰਭਾਲ ਵਿੱਚ ਸਿੱਧੀ ਮਦਦ ਕਰਦਾ ਹੈ?",
      "options": {
        "Recycling metals and using mineral resources efficiently": "ਧਾਤਾਂ ਦੀ ਰੀਸਾਈਕਲਿੰਗ ਅਤੇ ਖਣਿਜ ਸਰੋਤਾਂ ਦੀ ਸੁਚੱਜੀ ਵਰਤੋਂ",
        "Discarding metal scrap after one use": "ਧਾਤ ਦੇ ਕਬਾੜ ਨੂੰ ਇੱਕ ਵਾਰ ਵਰਤ ਕੇ ਸੁੱਟਣਾ",
        "Mining lower-grade ore without improving recovery": "ਖਣਿਜ ਦੀ ਪ੍ਰਾਪਤੀ ਸੁਧਾਰੇ ਬਿਨਾਂ ਘੱਟ ਦਰਜੇ ਦੇ ਅਯਸਕ ਦਾ ਖਣਨ",
        "Replacing durable products more frequently": "ਟਿਕਾਊ ਉਤਪਾਦ ਵੱਧ ਵਾਰ ਬਦਲਣਾ"
      },
      "explanation": "ਰੀਸਾਈਕਲਿੰਗ ਅਤੇ ਸੁਚੱਜੀ ਵਰਤੋਂ ਨਾਲ ਨਵੇਂ ਖਣਨ ਦੀ ਲੋੜ ਅਤੇ ਸਰੋਤਾਂ ਦੀ ਬਰਬਾਦੀ ਘਟਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q051": {
    "englishStem": "Consider the statements: I. Mineral resources are exhaustible on a human time scale. II. Recycling can reduce pressure on new mining. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. मानवीय समय पैमाने पर खनिज संसाधन समाप्त हो सकते हैं। II. पुनर्चक्रण से नए खनन पर दबाव कम हो सकता है। कौन-सा कथन सही है?",
      "options": {
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न I सही है, न II"
      },
      "explanation": "खनिज मानव समय-सीमा में समाप्त हो सकते हैं। पुनर्चक्रण नई खदानों पर दबाव घटा सकता है, इसलिए दोनों कथन सही हैं।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਮਨੁੱਖੀ ਸਮੇਂ ਦੇ ਪੈਮਾਨੇ ਉੱਤੇ ਖਣਿਜ ਸਰੋਤ ਖ਼ਤਮ ਹੋ ਸਕਦੇ ਹਨ। II. ਮੁੜ ਵਰਤੋਂ ਲਈ ਧਾਤਾਂ ਨੂੰ ਚੱਕਰ ਵਿੱਚ ਲਿਆਉਣ ਨਾਲ ਨਵੀਆਂ ਖਾਣਾਂ ਉੱਤੇ ਦਬਾਅ ਘਟ ਸਕਦਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II"
      },
      "explanation": "ਖਣਿਜ ਮਨੁੱਖੀ ਸਮੇਂ ਦੇ ਪੈਮਾਨੇ ਉੱਤੇ ਮੁੱਕ ਸਕਦੇ ਹਨ। ਰੀਸਾਈਕਲਿੰਗ ਨਵੇਂ ਖਣਨ ਉੱਤੇ ਦਬਾਅ ਘਟਾ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q052": {
    "englishStem": "A metal-intensive industry wants to lower its dependence on freshly mined ore. Which measure should receive priority?",
    "hi": {
      "stem": "अधिक धातु उपयोग करने वाला उद्योग नए खनिज अयस्क पर निर्भरता घटाना चाहता है। उसे किस उपाय को प्राथमिकता देनी चाहिए?",
      "options": {
        "Greater recovery and recycling of scrap metal": "धातु कबाड़ से अधिक धातु प्राप्त करना और उसका पुनर्चक्रण",
        "Increasing avoidable processing losses": "प्रसंस्करण में टाली जा सकने वाली हानि बढ़ाना",
        "Using ore once and discarding the product": "अयस्क को एक बार उपयोग कर उत्पाद फेंकना",
        "Rejecting all secondary metal": "पुनर्प्राप्त धातु को पूरी तरह अस्वीकार करना"
      },
      "explanation": "कबाड़ से धातु की प्राप्ति बढ़ने पर उद्योग को नए खनन से कम अयस्क लेना पड़ता है।"
    },
    "pa": {
      "stem": "ਵੱਡੀ ਮਾਤਰਾ ਵਿੱਚ ਧਾਤ ਵਰਤਣ ਵਾਲਾ ਉਦਯੋਗ ਨਵੀਂ ਖਾਣ ਵਿੱਚੋਂ ਮਿਲਦੀ ਅਯਸਕ ਉੱਤੇ ਨਿਰਭਰਤਾ ਘਟਾਉਣਾ ਚਾਹੁੰਦਾ ਹੈ। ਉਸ ਨੂੰ ਕਿਹੜੇ ਉਪਾਅ ਨੂੰ ਪਹਿਲ ਦੇਣੀ ਚਾਹੀਦੀ ਹੈ?",
      "options": {
        "Greater recovery and recycling of scrap metal": "ਧਾਤ ਦੇ ਕਬਾੜ ਵਿੱਚੋਂ ਵੱਧ ਧਾਤ ਕੱਢਣਾ ਅਤੇ ਉਸ ਦੀ ਰੀਸਾਈਕਲਿੰਗ",
        "Increasing avoidable processing losses": "ਪ੍ਰੋਸੈਸਿੰਗ ਵਿੱਚ ਟਾਲੇ ਜਾ ਸਕਣ ਵਾਲੇ ਨੁਕਸਾਨ ਵਧਾਉਣਾ",
        "Using ore once and discarding the product": "ਅਯਸਕ ਨੂੰ ਇੱਕ ਵਾਰ ਵਰਤ ਕੇ ਉਤਪਾਦ ਸੁੱਟਣਾ",
        "Rejecting all secondary metal": "ਮੁੜ ਪ੍ਰਾਪਤ ਕੀਤੀ ਸਾਰੀ ਧਾਤ ਰੱਦ ਕਰਨੀ"
      },
      "explanation": "ਕਬਾੜ ਵਿੱਚੋਂ ਵੱਧ ਧਾਤ ਮਿਲਣ ਉੱਤੇ ਉਦਯੋਗ ਨੂੰ ਨਵੇਂ ਖਣਨ ਤੋਂ ਘੱਟ ਅਯਸਕ ਲੈਣਾ ਪੈਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP001-Q053": {
    "englishStem": "Which pair is correctly matched in Mineral conservation?",
    "hi": {
      "stem": "खनिज संरक्षण से संबंधित कौन-सी जोड़ी सही है?",
      "options": {
        "Mineral conservation — recycling and efficient use": "खनिज संरक्षण—पुनर्चक्रण और कुशल उपयोग",
        "Mineral conservation — faster disposal of metals": "खनिज संरक्षण—धातुओं को जल्दी फेंकना",
        "Resource security — maximum processing loss": "संसाधन सुरक्षा—प्रसंस्करण में अधिकतम हानि",
        "Sustainable mining — ignoring low-waste technology": "टिकाऊ खनन—कम अपशिष्ट वाली तकनीक की उपेक्षा"
      },
      "explanation": "पुनर्चक्रण और कुशल उपयोग से खनिजों की बर्बादी घटती है और उपलब्ध भंडार अधिक समय चलते हैं।"
    },
    "pa": {
      "stem": "ਖਣਿਜਾਂ ਦੀ ਸੰਭਾਲ ਨਾਲ ਸੰਬੰਧਿਤ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Mineral conservation — recycling and efficient use": "ਖਣਿਜਾਂ ਦੀ ਸੰਭਾਲ—ਰੀਸਾਈਕਲਿੰਗ ਅਤੇ ਸੁਚੱਜੀ ਵਰਤੋਂ",
        "Mineral conservation — faster disposal of metals": "ਖਣਿਜਾਂ ਦੀ ਸੰਭਾਲ—ਧਾਤਾਂ ਨੂੰ ਛੇਤੀ ਸੁੱਟਣਾ",
        "Resource security — maximum processing loss": "ਸਰੋਤਾਂ ਦੀ ਸੁਰੱਖਿਆ—ਪ੍ਰੋਸੈਸਿੰਗ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਨੁਕਸਾਨ",
        "Sustainable mining — ignoring low-waste technology": "ਟਿਕਾਊ ਖਣਨ—ਘੱਟ ਰਹਿੰਦ ਵਾਲੀ ਤਕਨੀਕ ਨੂੰ ਅਣਡਿੱਠ ਕਰਨਾ"
      },
      "explanation": "ਰੀਸਾਈਕਲਿੰਗ ਅਤੇ ਸੁਚੱਜੀ ਵਰਤੋਂ ਨਾਲ ਖਣਿਜਾਂ ਦੀ ਬਰਬਾਦੀ ਘਟਦੀ ਹੈ ਅਤੇ ਭੰਡਾਰ ਵੱਧ ਸਮਾਂ ਚੱਲਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP001-Q054": {
    "englishStem": "Two policies are proposed: X improves ore recovery during processing; Y increases recycling of finished metal products. What is their combined effect?",
    "hi": {
      "stem": "दो नीतियाँ प्रस्तावित हैं। X प्रसंस्करण के दौरान अयस्क की प्राप्ति बढ़ाती है और Y तैयार धातु उत्पादों का पुनर्चक्रण बढ़ाती है। दोनों का संयुक्त प्रभाव क्या होगा?",
      "options": {
        "Both can reduce pressure on fresh mineral extraction": "दोनों नए खनिज निष्कर्षण का दबाव घटा सकते हैं",
        "Only X helps conservation": "केवल X संरक्षण में सहायक है",
        "Only Y helps conservation": "केवल Y संरक्षण में सहायक है",
        "Neither affects mineral demand": "किसी से भी खनिज माँग पर प्रभाव नहीं पड़ता"
      },
      "explanation": "X मौजूदा अयस्क से अधिक खनिज प्राप्त करता है और Y धातु को दोबारा उपयोग में लाता है। दोनों से नए खनन की माँग घट सकती है।"
    },
    "pa": {
      "stem": "ਦੋ ਨੀਤੀਆਂ ਤਜਵੀਜ਼ ਕੀਤੀਆਂ ਗਈਆਂ ਹਨ। X ਅਯਸਕ ਨੂੰ ਸਾਫ਼ ਕਰਨ ਸਮੇਂ ਵਧੇਰੇ ਧਾਤ ਪ੍ਰਾਪਤ ਕਰਦੀ ਹੈ ਅਤੇ Y ਤਿਆਰ ਧਾਤੂ ਵਸਤਾਂ ਦੀ ਮੁੜ ਵਰਤੋਂ ਵਧਾਉਂਦੀ ਹੈ। ਦੋਵਾਂ ਦਾ ਸਾਂਝਾ ਅਸਰ ਕੀ ਹੋਵੇਗਾ?",
      "options": {
        "Both can reduce pressure on fresh mineral extraction": "ਦੋਵੇਂ ਨਵੇਂ ਖਣਿਜ ਕੱਢਣ ਦਾ ਦਬਾਅ ਘਟਾ ਸਕਦੇ ਹਨ",
        "Only X helps conservation": "ਕੇਵਲ X ਸੰਭਾਲ ਵਿੱਚ ਸਹਾਈ ਹੈ",
        "Only Y helps conservation": "ਕੇਵਲ Y ਸੰਭਾਲ ਵਿੱਚ ਸਹਾਈ ਹੈ",
        "Neither affects mineral demand": "ਕਿਸੇ ਦਾ ਵੀ ਖਣਿਜਾਂ ਦੀ ਮੰਗ ਉੱਤੇ ਅਸਰ ਨਹੀਂ ਪੈਂਦਾ"
      },
      "explanation": "X ਮੌਜੂਦਾ ਅਯਸਕ ਵਿੱਚੋਂ ਵੱਧ ਖਣਿਜ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ ਅਤੇ Y ਧਾਤ ਨੂੰ ਮੁੜ ਵਰਤੋਂ ਵਿੱਚ ਲਿਆਉਂਦਾ ਹੈ। ਦੋਵਾਂ ਨਾਲ ਨਵੇਂ ਖਣਨ ਦੀ ਮੰਗ ਘਟ ਸਕਦੀ ਹੈ।"
    }
  }
};
