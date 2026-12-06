export type ReviewedGeoQuestionV1 = Readonly<{ englishStem: string; hi: Fields; pa: Fields }>;
type Fields = Readonly<{ stem: string; options: Readonly<Record<string, string>>; explanation: string }>;

// Complete native text for reviewed questions; options are keyed by canonical English.
export const GEO_NATIVE_CORRECTIONS_V1: Readonly<Record<string, ReviewedGeoQuestionV1>> = {
  "GEO-PHY-001-CP001-V1-001": {
    "englishStem": "Which major physical region of India matches this description: young fold mountains along the northern border of India?",
    "hi": {
      "stem": "भारत की उत्तरी सीमा के साथ फैले युवा वलित पर्वत किस प्रमुख भौतिक प्रदेश का वर्णन करते हैं?",
      "options": {
        "The Himalayan Mountains": "हिमालय पर्वत",
        "The Indian Desert": "भारतीय मरुस्थल",
        "The Islands": "द्वीपसमूह",
        "The Northern Plains": "उत्तरी मैदान"
      },
      "explanation": "हिमालय पर्वत का प्रमुख लक्षण है: भारत की उत्तरी सीमा के साथ फैले युवा वलित पर्वत।"
    },
    "pa": {
      "stem": "ਭਾਰਤ ਦੀ ਉੱਤਰੀ ਸਰਹੱਦ ਨਾਲ ਫੈਲੇ ਨਵੇਂ ਵਲਿਤ ਪਹਾੜ ਕਿਸ ਮੁੱਖ ਭੂਗੋਲਿਕ ਖੇਤਰ ਦਾ ਵਰਣਨ ਕਰਦੇ ਹਨ?",
      "options": {
        "The Himalayan Mountains": "ਹਿਮਾਲਿਆ ਪਹਾੜ",
        "The Indian Desert": "ਭਾਰਤੀ ਮਾਰੂਥਲ",
        "The Islands": "ਟਾਪੂ-ਸਮੂਹ",
        "The Northern Plains": "ਉੱਤਰੀ ਮੈਦਾਨ"
      },
      "explanation": "ਹਿਮਾਲਿਆ ਪਹਾੜ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਭਾਰਤ ਦੀ ਉੱਤਰੀ ਸਰਹੱਦ ਨਾਲ ਫੈਲੇ ਨਵੇਂ ਵਲਿਤ ਪਹਾੜ।"
    }
  },
  "GEO-PHY-001-CP001-V1-002": {
    "englishStem": "Which major physical region of India matches this description: an extensive alluvial plain formed by the Indus, Ganga and Brahmaputra river systems and their tributaries?",
    "hi": {
      "stem": "सिंधु, गंगा और ब्रह्मपुत्र तथा उनकी सहायक नदियों के निक्षेप से बना विशाल जलोढ़ मैदान किस प्रमुख भौतिक प्रदेश का वर्णन है?",
      "options": {
        "The Indian Desert": "भारतीय मरुस्थल",
        "The Northern Plains": "उत्तरी मैदान",
        "The Peninsular Plateau": "प्रायद्वीपीय पठार",
        "The Coastal Plains": "तटीय मैदान"
      },
      "explanation": "उत्तरी मैदान का प्रमुख लक्षण है: सिंधु, गंगा, ब्रह्मपुत्र और उनकी सहायक नदियों से बना विशाल जलोढ़ मैदान।"
    },
    "pa": {
      "stem": "ਸਿੰਧੂ, ਗੰਗਾ ਤੇ ਬ੍ਰਹਮਪੁੱਤਰ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਸਹਾਇਕ ਨਦੀਆਂ ਦੀ ਜਮ੍ਹਾਂ ਕੀਤੀ ਮਿੱਟੀ ਨਾਲ ਬਣਿਆ ਵਿਸ਼ਾਲ ਜਲੋੜ ਮੈਦਾਨ ਕਿਹੜਾ ਮੁੱਖ ਭੂਗੋਲਿਕ ਖੇਤਰ ਹੈ?",
      "options": {
        "The Indian Desert": "ਭਾਰਤੀ ਮਾਰੂਥਲ",
        "The Northern Plains": "ਉੱਤਰੀ ਮੈਦਾਨ",
        "The Peninsular Plateau": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ",
        "The Coastal Plains": "ਤੱਟੀ ਮੈਦਾਨ"
      },
      "explanation": "ਉੱਤਰੀ ਮੈਦਾਨ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਸਿੰਧੂ, ਗੰਗਾ, ਬ੍ਰਹਮਪੁੱਤਰ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਸਹਾਇਕ ਨਦੀਆਂ ਤੋਂ ਬਣਿਆ ਵਿਸ਼ਾਲ ਜਲੋੜ ਮੈਦਾਨ।"
    }
  },
  "GEO-PHY-001-CP001-V1-003": {
    "englishStem": "Which major physical region of India matches this description: an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks?",
    "hi": {
      "stem": "मुख्यतः पुरानी स्फटिकीय, आग्नेय और कायांतरित चट्टानों से बना प्राचीन पठार किस प्रमुख भौतिक प्रदेश का वर्णन है?",
      "options": {
        "The Himalayan Mountains": "हिमालय पर्वत",
        "The Indian Desert": "भारतीय मरुस्थल",
        "The Peninsular Plateau": "प्रायद्वीपीय पठार",
        "The Coastal Plains": "तटीय मैदान"
      },
      "explanation": "प्रायद्वीपीय पठार का प्रमुख लक्षण है: मुख्यतः पुरानी क्रिस्टलीय, आग्नेय और कायांतरित चट्टानों से बना प्राचीन पठार।"
    },
    "pa": {
      "stem": "ਮੁੱਖ ਤੌਰ ’ਤੇ ਪੁਰਾਣੀਆਂ ਸਫ਼ਟਿਕੀ, ਅਗਨੀਜ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਦਾ ਬਣਿਆ ਪ੍ਰਾਚੀਨ ਪਠਾਰ ਕਿਹੜਾ ਮੁੱਖ ਭੂਗੋਲਿਕ ਖੇਤਰ ਹੈ?",
      "options": {
        "The Himalayan Mountains": "ਹਿਮਾਲਿਆ ਪਹਾੜ",
        "The Indian Desert": "ਭਾਰਤੀ ਮਾਰੂਥਲ",
        "The Peninsular Plateau": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ",
        "The Coastal Plains": "ਤੱਟੀ ਮੈਦਾਨ"
      },
      "explanation": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਪੁਰਾਣੀਆਂ ਕ੍ਰਿਸਟਲੀ, ਅਗਨੀ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਤੋਂ ਬਣਿਆ ਪ੍ਰਾਚੀਨ ਪਠਾਰ।"
    }
  },
  "GEO-PHY-001-CP001-V1-004": {
    "englishStem": "Which major physical region of India matches this description: an arid region of undulating sandy plain lying mainly to the west of the Aravali Hills?",
    "hi": {
      "stem": "अरावली की पहाड़ियों के मुख्यतः पश्चिम में फैला ऊबड़-खाबड़ रेतीला मैदान किस प्रमुख शुष्क भौतिक प्रदेश का वर्णन है?",
      "options": {
        "The Himalayan Mountains": "हिमालय पर्वत",
        "The Coastal Plains": "तटीय मैदान",
        "The Islands": "द्वीपसमूह",
        "The Indian Desert": "भारतीय मरुस्थल"
      },
      "explanation": "भारतीय मरुस्थल का प्रमुख लक्षण है: मुख्यतः अरावली के पश्चिम में स्थित लहरदार रेतीले मैदान का शुष्क क्षेत्र।"
    },
    "pa": {
      "stem": "ਮੁੱਖ ਤੌਰ ’ਤੇ ਅਰਾਵਲੀ ਦੀਆਂ ਪਹਾੜੀਆਂ ਦੇ ਪੱਛਮ ਵੱਲ ਫੈਲਿਆ ਉੱਚਾ-ਨੀਵਾਂ ਰੇਤਲਾ ਮੈਦਾਨ ਕਿਹੜਾ ਮੁੱਖ ਖ਼ੁਸ਼ਕ ਭੂਗੋਲਿਕ ਖੇਤਰ ਹੈ?",
      "options": {
        "The Himalayan Mountains": "ਹਿਮਾਲਿਆ ਪਹਾੜ",
        "The Coastal Plains": "ਤੱਟੀ ਮੈਦਾਨ",
        "The Islands": "ਟਾਪੂ-ਸਮੂਹ",
        "The Indian Desert": "ਭਾਰਤੀ ਮਾਰੂਥਲ"
      },
      "explanation": "ਭਾਰਤੀ ਮਾਰੂਥਲ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਅਰਾਵਲੀ ਦੇ ਪੱਛਮ ਵਿੱਚ ਲਹਿਰਦਾਰ ਰੇਤਲੇ ਮੈਦਾਨ ਵਾਲਾ ਸੁੱਕਾ ਖੇਤਰ।"
    }
  },
  "GEO-PHY-001-CP001-V1-005": {
    "englishStem": "Which major physical region of India matches this description: coastal lowlands extending along the Arabian Sea and the Bay of Bengal margins of the Peninsular Plateau?",
    "hi": {
      "stem": "प्रायद्वीपीय पठार के किनारों पर अरब सागर और बंगाल की खाड़ी के साथ फैली निचली भूमि किस प्रमुख भौतिक प्रदेश का वर्णन है?",
      "options": {
        "The Coastal Plains": "तटीय मैदान",
        "The Indian Desert": "भारतीय मरुस्थल",
        "The Northern Plains": "उत्तरी मैदान",
        "The Peninsular Plateau": "प्रायद्वीपीय पठार"
      },
      "explanation": "तटीय मैदान का प्रमुख लक्षण है: प्रायद्वीपीय पठार के अरब सागर और बंगाल की खाड़ी वाले किनारों पर फैली तटीय निम्नभूमियाँ।"
    },
    "pa": {
      "stem": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ ਦੇ ਕਿਨਾਰਿਆਂ ’ਤੇ ਅਰਬ ਸਾਗਰ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਨਾਲ ਫੈਲੀ ਨੀਵੀਂ ਜ਼ਮੀਨ ਕਿਹੜਾ ਮੁੱਖ ਭੂਗੋਲਿਕ ਖੇਤਰ ਹੈ?",
      "options": {
        "The Coastal Plains": "ਤੱਟੀ ਮੈਦਾਨ",
        "The Indian Desert": "ਭਾਰਤੀ ਮਾਰੂਥਲ",
        "The Northern Plains": "ਉੱਤਰੀ ਮੈਦਾਨ",
        "The Peninsular Plateau": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ"
      },
      "explanation": "ਤੱਟੀ ਮੈਦਾਨ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ ਦੇ ਅਰਬ ਸਾਗਰ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਵਾਲੇ ਕਿਨਾਰਿਆਂ ਨਾਲ ਫੈਲੇ ਨੀਵੇਂ ਤੱਟੀ ਖੇਤਰ।"
    }
  },
  "GEO-PHY-001-CP001-V1-006": {
    "englishStem": "Which major physical region of India matches this description: the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal?",
    "hi": {
      "stem": "अरब सागर के लक्षद्वीप और बंगाल की खाड़ी के अंडमान व निकोबार समेत भारत के द्वीप समूह किस प्रमुख भौतिक प्रदेश में आते हैं?",
      "options": {
        "The Peninsular Plateau": "प्रायद्वीपीय पठार",
        "The Islands": "द्वीपसमूह",
        "The Northern Plains": "उत्तरी मैदान",
        "The Coastal Plains": "तटीय मैदान"
      },
      "explanation": "द्वीपसमूह का प्रमुख लक्षण है: अरब सागर के लक्षद्वीप तथा बंगाल की खाड़ी के अंडमान–निकोबार सहित भारत के द्वीपसमूह।"
    },
    "pa": {
      "stem": "ਅਰਬ ਸਾਗਰ ਦੇ ਲਕਸ਼ਦੀਪ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਦੇ ਅੰਡੇਮਾਨ ਤੇ ਨਿਕੋਬਾਰ ਸਮੇਤ ਭਾਰਤ ਦੇ ਟਾਪੂ ਸਮੂਹ ਕਿਹੜੇ ਮੁੱਖ ਭੂਗੋਲਿਕ ਖੇਤਰ ਵਿੱਚ ਆਉਂਦੇ ਹਨ?",
      "options": {
        "The Peninsular Plateau": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ",
        "The Islands": "ਟਾਪੂ-ਸਮੂਹ",
        "The Northern Plains": "ਉੱਤਰੀ ਮੈਦਾਨ",
        "The Coastal Plains": "ਤੱਟੀ ਮੈਦਾਨ"
      },
      "explanation": "ਟਾਪੂ-ਸਮੂਹ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਅਰਬ ਸਾਗਰ ਦੇ ਲਕਸ਼ਦੀਪ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਦੇ ਅੰਡਮਾਨ–ਨਿਕੋਬਾਰ ਸਮੇਤ ਭਾਰਤ ਦੇ ਟਾਪੂ-ਸਮੂਹ।"
    }
  },
  "GEO-PHY-001-CP001-V1-007": {
    "englishStem": "Which of the following best describes The Himalayan Mountains?",
    "hi": {
      "stem": "इनमें से कौन-सा विकल्प हिमालय पर्वत का सबसे सटीक वर्णन करता है?",
      "options": {
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "मुख्यतः पुरानी क्रिस्टलीय, आग्नेय और कायांतरित चट्टानों से बना प्राचीन पठार",
        "the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal": "अरब सागर के लक्षद्वीप तथा बंगाल की खाड़ी के अंडमान–निकोबार सहित भारत के द्वीपसमूह",
        "young fold mountains along the northern border of India": "भारत की उत्तरी सीमा के साथ फैले युवा वलित पर्वत",
        "coastal lowlands extending along the Arabian Sea and the Bay of Bengal margins of the Peninsular Plateau": "प्रायद्वीपीय पठार के अरब सागर और बंगाल की खाड़ी वाले किनारों पर फैली तटीय निम्नभूमियाँ"
      },
      "explanation": "हिमालय पर्वत का प्रमुख लक्षण है: भारत की उत्तरी सीमा के साथ फैले युवा वलित पर्वत।"
    },
    "pa": {
      "stem": "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਿਕਲਪ ਹਿਮਾਲਿਆ ਦੇ ਪਹਾੜ ਦਾ ਸਭ ਤੋਂ ਸਹੀ ਵਰਣਨ ਕਰਦਾ ਹੈ?",
      "options": {
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਪੁਰਾਣੀਆਂ ਕ੍ਰਿਸਟਲੀ, ਅਗਨੀ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਤੋਂ ਬਣਿਆ ਪ੍ਰਾਚੀਨ ਪਠਾਰ",
        "the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal": "ਅਰਬ ਸਾਗਰ ਦੇ ਲਕਸ਼ਦੀਪ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਦੇ ਅੰਡਮਾਨ–ਨਿਕੋਬਾਰ ਸਮੇਤ ਭਾਰਤ ਦੇ ਟਾਪੂ-ਸਮੂਹ",
        "young fold mountains along the northern border of India": "ਭਾਰਤ ਦੀ ਉੱਤਰੀ ਸਰਹੱਦ ਨਾਲ ਫੈਲੇ ਨਵੇਂ ਵਲਿਤ ਪਹਾੜ",
        "coastal lowlands extending along the Arabian Sea and the Bay of Bengal margins of the Peninsular Plateau": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ ਦੇ ਅਰਬ ਸਾਗਰ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਵਾਲੇ ਕਿਨਾਰਿਆਂ ਨਾਲ ਫੈਲੇ ਨੀਵੇਂ ਤੱਟੀ ਖੇਤਰ"
      },
      "explanation": "ਹਿਮਾਲਿਆ ਪਹਾੜ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਭਾਰਤ ਦੀ ਉੱਤਰੀ ਸਰਹੱਦ ਨਾਲ ਫੈਲੇ ਨਵੇਂ ਵਲਿਤ ਪਹਾੜ।"
    }
  },
  "GEO-PHY-001-CP001-V1-008": {
    "englishStem": "Which of the following best describes The Northern Plains?",
    "hi": {
      "stem": "इनमें से कौन-सा विकल्प उत्तरी मैदान का सबसे सटीक वर्णन करता है?",
      "options": {
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "मुख्यतः पुरानी क्रिस्टलीय, आग्नेय और कायांतरित चट्टानों से बना प्राचीन पठार",
        "the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal": "अरब सागर के लक्षद्वीप तथा बंगाल की खाड़ी के अंडमान–निकोबार सहित भारत के द्वीपसमूह",
        "an arid region of undulating sandy plain lying mainly to the west of the Aravali Hills": "मुख्यतः अरावली के पश्चिम में स्थित लहरदार रेतीले मैदान का शुष्क क्षेत्र",
        "an extensive alluvial plain formed by the Indus, Ganga and Brahmaputra river systems and their tributaries": "सिंधु, गंगा, ब्रह्मपुत्र और उनकी सहायक नदियों से बना विशाल जलोढ़ मैदान"
      },
      "explanation": "उत्तरी मैदान का प्रमुख लक्षण है: सिंधु, गंगा, ब्रह्मपुत्र और उनकी सहायक नदियों से बना विशाल जलोढ़ मैदान।"
    },
    "pa": {
      "stem": "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਿਕਲਪ ਉੱਤਰੀ ਮੈਦਾਨ ਦਾ ਸਭ ਤੋਂ ਸਹੀ ਵਰਣਨ ਕਰਦਾ ਹੈ?",
      "options": {
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਪੁਰਾਣੀਆਂ ਕ੍ਰਿਸਟਲੀ, ਅਗਨੀ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਤੋਂ ਬਣਿਆ ਪ੍ਰਾਚੀਨ ਪਠਾਰ",
        "the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal": "ਅਰਬ ਸਾਗਰ ਦੇ ਲਕਸ਼ਦੀਪ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਦੇ ਅੰਡਮਾਨ–ਨਿਕੋਬਾਰ ਸਮੇਤ ਭਾਰਤ ਦੇ ਟਾਪੂ-ਸਮੂਹ",
        "an arid region of undulating sandy plain lying mainly to the west of the Aravali Hills": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਅਰਾਵਲੀ ਦੇ ਪੱਛਮ ਵਿੱਚ ਲਹਿਰਦਾਰ ਰੇਤਲੇ ਮੈਦਾਨ ਵਾਲਾ ਸੁੱਕਾ ਖੇਤਰ",
        "an extensive alluvial plain formed by the Indus, Ganga and Brahmaputra river systems and their tributaries": "ਸਿੰਧੂ, ਗੰਗਾ, ਬ੍ਰਹਮਪੁੱਤਰ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਸਹਾਇਕ ਨਦੀਆਂ ਤੋਂ ਬਣਿਆ ਵਿਸ਼ਾਲ ਜਲੋੜ ਮੈਦਾਨ"
      },
      "explanation": "ਉੱਤਰੀ ਮੈਦਾਨ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਸਿੰਧੂ, ਗੰਗਾ, ਬ੍ਰਹਮਪੁੱਤਰ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਸਹਾਇਕ ਨਦੀਆਂ ਤੋਂ ਬਣਿਆ ਵਿਸ਼ਾਲ ਜਲੋੜ ਮੈਦਾਨ।"
    }
  },
  "GEO-PHY-001-CP001-V1-009": {
    "englishStem": "Which of the following best describes The Peninsular Plateau?",
    "hi": {
      "stem": "इनमें से कौन-सा विकल्प प्रायद्वीपीय पठार का सबसे सटीक वर्णन करता है?",
      "options": {
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "मुख्यतः पुरानी क्रिस्टलीय, आग्नेय और कायांतरित चट्टानों से बना प्राचीन पठार",
        "an arid region of undulating sandy plain lying mainly to the west of the Aravali Hills": "मुख्यतः अरावली के पश्चिम में स्थित लहरदार रेतीले मैदान का शुष्क क्षेत्र",
        "an extensive alluvial plain formed by the Indus, Ganga and Brahmaputra river systems and their tributaries": "सिंधु, गंगा, ब्रह्मपुत्र और उनकी सहायक नदियों से बना विशाल जलोढ़ मैदान",
        "young fold mountains along the northern border of India": "भारत की उत्तरी सीमा के साथ फैले युवा वलित पर्वत"
      },
      "explanation": "प्रायद्वीपीय पठार का प्रमुख लक्षण है: मुख्यतः पुरानी क्रिस्टलीय, आग्नेय और कायांतरित चट्टानों से बना प्राचीन पठार।"
    },
    "pa": {
      "stem": "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਿਕਲਪ ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ ਦਾ ਸਭ ਤੋਂ ਸਹੀ ਵਰਣਨ ਕਰਦਾ ਹੈ?",
      "options": {
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਪੁਰਾਣੀਆਂ ਕ੍ਰਿਸਟਲੀ, ਅਗਨੀ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਤੋਂ ਬਣਿਆ ਪ੍ਰਾਚੀਨ ਪਠਾਰ",
        "an arid region of undulating sandy plain lying mainly to the west of the Aravali Hills": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਅਰਾਵਲੀ ਦੇ ਪੱਛਮ ਵਿੱਚ ਲਹਿਰਦਾਰ ਰੇਤਲੇ ਮੈਦਾਨ ਵਾਲਾ ਸੁੱਕਾ ਖੇਤਰ",
        "an extensive alluvial plain formed by the Indus, Ganga and Brahmaputra river systems and their tributaries": "ਸਿੰਧੂ, ਗੰਗਾ, ਬ੍ਰਹਮਪੁੱਤਰ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਸਹਾਇਕ ਨਦੀਆਂ ਤੋਂ ਬਣਿਆ ਵਿਸ਼ਾਲ ਜਲੋੜ ਮੈਦਾਨ",
        "young fold mountains along the northern border of India": "ਭਾਰਤ ਦੀ ਉੱਤਰੀ ਸਰਹੱਦ ਨਾਲ ਫੈਲੇ ਨਵੇਂ ਵਲਿਤ ਪਹਾੜ"
      },
      "explanation": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਪੁਰਾਣੀਆਂ ਕ੍ਰਿਸਟਲੀ, ਅਗਨੀ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਤੋਂ ਬਣਿਆ ਪ੍ਰਾਚੀਨ ਪਠਾਰ।"
    }
  },
  "GEO-PHY-001-CP001-V1-010": {
    "englishStem": "Which of the following best describes The Indian Desert?",
    "hi": {
      "stem": "इनमें से कौन-सा विकल्प भारतीय मरुस्थल का सबसे सटीक वर्णन करता है?",
      "options": {
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "मुख्यतः पुरानी क्रिस्टलीय, आग्नेय और कायांतरित चट्टानों से बना प्राचीन पठार",
        "an arid region of undulating sandy plain lying mainly to the west of the Aravali Hills": "मुख्यतः अरावली के पश्चिम में स्थित लहरदार रेतीले मैदान का शुष्क क्षेत्र",
        "the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal": "अरब सागर के लक्षद्वीप तथा बंगाल की खाड़ी के अंडमान–निकोबार सहित भारत के द्वीपसमूह",
        "coastal lowlands extending along the Arabian Sea and the Bay of Bengal margins of the Peninsular Plateau": "प्रायद्वीपीय पठार के अरब सागर और बंगाल की खाड़ी वाले किनारों पर फैली तटीय निम्नभूमियाँ"
      },
      "explanation": "भारतीय मरुस्थल का प्रमुख लक्षण है: मुख्यतः अरावली के पश्चिम में स्थित लहरदार रेतीले मैदान का शुष्क क्षेत्र।"
    },
    "pa": {
      "stem": "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਿਕਲਪ ਭਾਰਤੀ ਮਾਰੂਥਲ ਦਾ ਸਭ ਤੋਂ ਸਹੀ ਵਰਣਨ ਕਰਦਾ ਹੈ?",
      "options": {
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਪੁਰਾਣੀਆਂ ਕ੍ਰਿਸਟਲੀ, ਅਗਨੀ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਤੋਂ ਬਣਿਆ ਪ੍ਰਾਚੀਨ ਪਠਾਰ",
        "an arid region of undulating sandy plain lying mainly to the west of the Aravali Hills": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਅਰਾਵਲੀ ਦੇ ਪੱਛਮ ਵਿੱਚ ਲਹਿਰਦਾਰ ਰੇਤਲੇ ਮੈਦਾਨ ਵਾਲਾ ਸੁੱਕਾ ਖੇਤਰ",
        "the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal": "ਅਰਬ ਸਾਗਰ ਦੇ ਲਕਸ਼ਦੀਪ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਦੇ ਅੰਡਮਾਨ–ਨਿਕੋਬਾਰ ਸਮੇਤ ਭਾਰਤ ਦੇ ਟਾਪੂ-ਸਮੂਹ",
        "coastal lowlands extending along the Arabian Sea and the Bay of Bengal margins of the Peninsular Plateau": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ ਦੇ ਅਰਬ ਸਾਗਰ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਵਾਲੇ ਕਿਨਾਰਿਆਂ ਨਾਲ ਫੈਲੇ ਨੀਵੇਂ ਤੱਟੀ ਖੇਤਰ"
      },
      "explanation": "ਭਾਰਤੀ ਮਾਰੂਥਲ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਅਰਾਵਲੀ ਦੇ ਪੱਛਮ ਵਿੱਚ ਲਹਿਰਦਾਰ ਰੇਤਲੇ ਮੈਦਾਨ ਵਾਲਾ ਸੁੱਕਾ ਖੇਤਰ।"
    }
  },
  "GEO-PHY-001-CP001-V1-011": {
    "englishStem": "Which of the following best describes The Coastal Plains?",
    "hi": {
      "stem": "इनमें से कौन-सा विकल्प तटीय मैदान का सबसे सटीक वर्णन करता है?",
      "options": {
        "young fold mountains along the northern border of India": "भारत की उत्तरी सीमा के साथ फैले युवा वलित पर्वत",
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "मुख्यतः पुरानी क्रिस्टलीय, आग्नेय और कायांतरित चट्टानों से बना प्राचीन पठार",
        "coastal lowlands extending along the Arabian Sea and the Bay of Bengal margins of the Peninsular Plateau": "प्रायद्वीपीय पठार के अरब सागर और बंगाल की खाड़ी वाले किनारों पर फैली तटीय निम्नभूमियाँ",
        "the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal": "अरब सागर के लक्षद्वीप तथा बंगाल की खाड़ी के अंडमान–निकोबार सहित भारत के द्वीपसमूह"
      },
      "explanation": "तटीय मैदान का प्रमुख लक्षण है: प्रायद्वीपीय पठार के अरब सागर और बंगाल की खाड़ी वाले किनारों पर फैली तटीय निम्नभूमियाँ।"
    },
    "pa": {
      "stem": "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਿਕਲਪ ਤੱਟੀ ਮੈਦਾਨ ਦਾ ਸਭ ਤੋਂ ਸਹੀ ਵਰਣਨ ਕਰਦਾ ਹੈ?",
      "options": {
        "young fold mountains along the northern border of India": "ਭਾਰਤ ਦੀ ਉੱਤਰੀ ਸਰਹੱਦ ਨਾਲ ਫੈਲੇ ਨਵੇਂ ਵਲਿਤ ਪਹਾੜ",
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਪੁਰਾਣੀਆਂ ਕ੍ਰਿਸਟਲੀ, ਅਗਨੀ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਤੋਂ ਬਣਿਆ ਪ੍ਰਾਚੀਨ ਪਠਾਰ",
        "coastal lowlands extending along the Arabian Sea and the Bay of Bengal margins of the Peninsular Plateau": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ ਦੇ ਅਰਬ ਸਾਗਰ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਵਾਲੇ ਕਿਨਾਰਿਆਂ ਨਾਲ ਫੈਲੇ ਨੀਵੇਂ ਤੱਟੀ ਖੇਤਰ",
        "the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal": "ਅਰਬ ਸਾਗਰ ਦੇ ਲਕਸ਼ਦੀਪ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਦੇ ਅੰਡਮਾਨ–ਨਿਕੋਬਾਰ ਸਮੇਤ ਭਾਰਤ ਦੇ ਟਾਪੂ-ਸਮੂਹ"
      },
      "explanation": "ਤੱਟੀ ਮੈਦਾਨ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ ਦੇ ਅਰਬ ਸਾਗਰ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਵਾਲੇ ਕਿਨਾਰਿਆਂ ਨਾਲ ਫੈਲੇ ਨੀਵੇਂ ਤੱਟੀ ਖੇਤਰ।"
    }
  },
  "GEO-PHY-001-CP001-V1-012": {
    "englishStem": "Which of the following best describes The Islands?",
    "hi": {
      "stem": "इनमें से कौन-सा विकल्प द्वीप समूह का सबसे सटीक वर्णन करता है?",
      "options": {
        "coastal lowlands extending along the Arabian Sea and the Bay of Bengal margins of the Peninsular Plateau": "प्रायद्वीपीय पठार के अरब सागर और बंगाल की खाड़ी वाले किनारों पर फैली तटीय निम्नभूमियाँ",
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "मुख्यतः पुरानी क्रिस्टलीय, आग्नेय और कायांतरित चट्टानों से बना प्राचीन पठार",
        "an arid region of undulating sandy plain lying mainly to the west of the Aravali Hills": "मुख्यतः अरावली के पश्चिम में स्थित लहरदार रेतीले मैदान का शुष्क क्षेत्र",
        "the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal": "अरब सागर के लक्षद्वीप तथा बंगाल की खाड़ी के अंडमान–निकोबार सहित भारत के द्वीपसमूह"
      },
      "explanation": "द्वीपसमूह का प्रमुख लक्षण है: अरब सागर के लक्षद्वीप तथा बंगाल की खाड़ी के अंडमान–निकोबार सहित भारत के द्वीपसमूह।"
    },
    "pa": {
      "stem": "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਿਕਲਪ ਟਾਪੂ ਸਮੂਹ ਦਾ ਸਭ ਤੋਂ ਸਹੀ ਵਰਣਨ ਕਰਦਾ ਹੈ?",
      "options": {
        "coastal lowlands extending along the Arabian Sea and the Bay of Bengal margins of the Peninsular Plateau": "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ ਦੇ ਅਰਬ ਸਾਗਰ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਵਾਲੇ ਕਿਨਾਰਿਆਂ ਨਾਲ ਫੈਲੇ ਨੀਵੇਂ ਤੱਟੀ ਖੇਤਰ",
        "an ancient tableland composed largely of old crystalline, igneous and metamorphic rocks": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਪੁਰਾਣੀਆਂ ਕ੍ਰਿਸਟਲੀ, ਅਗਨੀ ਅਤੇ ਰੂਪਾਂਤਰਿਤ ਚੱਟਾਨਾਂ ਤੋਂ ਬਣਿਆ ਪ੍ਰਾਚੀਨ ਪਠਾਰ",
        "an arid region of undulating sandy plain lying mainly to the west of the Aravali Hills": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਅਰਾਵਲੀ ਦੇ ਪੱਛਮ ਵਿੱਚ ਲਹਿਰਦਾਰ ਰੇਤਲੇ ਮੈਦਾਨ ਵਾਲਾ ਸੁੱਕਾ ਖੇਤਰ",
        "the island groups of India, including Lakshadweep in the Arabian Sea and Andaman and Nicobar in the Bay of Bengal": "ਅਰਬ ਸਾਗਰ ਦੇ ਲਕਸ਼ਦੀਪ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਦੇ ਅੰਡਮਾਨ–ਨਿਕੋਬਾਰ ਸਮੇਤ ਭਾਰਤ ਦੇ ਟਾਪੂ-ਸਮੂਹ"
      },
      "explanation": "ਟਾਪੂ-ਸਮੂਹ ਦੀ ਮੁੱਖ ਪਛਾਣ ਹੈ: ਅਰਬ ਸਾਗਰ ਦੇ ਲਕਸ਼ਦੀਪ ਅਤੇ ਬੰਗਾਲ ਦੀ ਖਾੜੀ ਦੇ ਅੰਡਮਾਨ–ਨਿਕੋਬਾਰ ਸਮੇਤ ਭਾਰਤ ਦੇ ਟਾਪੂ-ਸਮੂਹ।"
    }
  },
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
  "GEO-LOC-001-CP002-Q002": {
    "englishStem": "Kanyakumari, the southernmost point of mainland India, is in which state?",
    "hi": {
      "stem": "भारत की मुख्यभूमि का सबसे दक्षिणी बिंदु कन्याकुमारी किस राज्य में है?",
      "options": {
        "Kerala": "केरल",
        "Tamil Nadu": "तमिलनाडु",
        "Karnataka": "कर्नाटक",
        "Andhra Pradesh": "आंध्र प्रदेश"
      },
      "explanation": "कन्याकुमारी तमिलनाडु में भारतीय मुख्यभूमि के दक्षिणी सिरे पर स्थित है। भारत का समग्र दक्षिणतम बिंदु इंदिरा पॉइंट ग्रेट निकोबार द्वीप पर इससे और दक्षिण में है।"
    },
    "pa": {
      "stem": "ਭਾਰਤ ਦੀ ਮੁੱਖ ਭੂਮੀ ਦਾ ਸਭ ਤੋਂ ਦੱਖਣੀ ਬਿੰਦੂ ਕੰਨਿਆਕੁਮਾਰੀ ਕਿਸ ਰਾਜ ਵਿੱਚ ਹੈ?",
      "options": {
        "Kerala": "ਕੇਰਲ",
        "Tamil Nadu": "ਤਾਮਿਲਨਾਡੂ",
        "Karnataka": "ਕਰਨਾਟਕ",
        "Andhra Pradesh": "ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼"
      },
      "explanation": "ਕੰਨਿਆਕੁਮਾਰੀ ਤਾਮਿਲਨਾਡੂ ਵਿੱਚ ਭਾਰਤ ਦੀ ਮੁੱਖ ਭੂਮੀ ਦੇ ਦੱਖਣੀ ਸਿਰੇ ਉੱਤੇ ਹੈ। ਪੂਰੇ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਦੱਖਣੀ ਬਿੰਦੂ ਇੰਦਿਰਾ ਪੁਆਇੰਟ ਗ੍ਰੇਟ ਨਿਕੋਬਾਰ ਟਾਪੂ ਉੱਤੇ ਇਸ ਤੋਂ ਹੋਰ ਦੱਖਣ ਵੱਲ ਹੈ।"
    }
  }
};
