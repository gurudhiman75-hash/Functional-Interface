import type { ReviewedGeoQuestionV1 } from "../geo-native-corrections-v1";

// Iron ore properties and uses. Options are keyed by canonical English.
export const GEO_MIN_NATIVE_CP002_V1: Readonly<Record<string, ReviewedGeoQuestionV1>> = {
  "GEO-MIN-001-CP002-Q001": {
    "englishStem": "Which iron ore is widely used in India and has a high iron content suitable for steel making?",
    "hi": {
      "stem": "भारत में व्यापक रूप से प्रयुक्त और इस्पात निर्माण के लिए पर्याप्त लौह मात्रा वाला अयस्क कौन-सा है?",
      "options": {
        "Hematite": "हेमेटाइट",
        "Bauxite": "बॉक्साइट",
        "Mica": "अभ्रक",
        "Gypsum": "जिप्सम"
      },
      "explanation": "हेमेटाइट लौह ऑक्साइड का अयस्क है। यह भारत के प्रमुख लौह अयस्कों में है और इस्पात उद्योग में खूब इस्तेमाल होता है।"
    },
    "pa": {
      "stem": "ਭਾਰਤ ਵਿੱਚ ਵੱਡੇ ਪੱਧਰ ’ਤੇ ਵਰਤੀ ਜਾਂਦੀ ਅਤੇ ਇਸਪਾਤ ਬਣਾਉਣ ਲਈ ਲੋਹੇ ਦੀ ਵਧੀਆ ਮਾਤਰਾ ਵਾਲੀ ਅਯਸਕ ਕਿਹੜੀ ਹੈ?",
      "options": {
        "Hematite": "ਹੈਮਾਟਾਈਟ",
        "Bauxite": "ਬਾਕਸਾਈਟ",
        "Mica": "ਅਭਰਕ",
        "Gypsum": "ਜਿਪਸਮ"
      },
      "explanation": "ਹੈਮਾਟਾਈਟ ਲੋਹੇ ਦੇ ਆਕਸਾਈਡ ਦਾ ਅਯਸਕ ਹੈ। ਇਹ ਭਾਰਤ ਦੇ ਮੁੱਖ ਲੋਹ ਅਯਸਕਾਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ ਅਤੇ ਸਟੀਲ ਉਦਯੋਗ ਵਿੱਚ ਵੱਡੇ ਪੱਧਰ ਉੱਤੇ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q002": {
    "englishStem": "A red to reddish-brown iron ore supplies raw material to many Indian steel plants. Which ore is indicated?",
    "hi": {
      "stem": "लाल या लाल-भूरे रंग का कौन-सा लौह अयस्क कई भारतीय इस्पात संयंत्रों को कच्चा माल देता है?",
      "options": {
        "Lignite": "लिग्नाइट",
        "Hematite": "हेमेटाइट",
        "Chromite": "क्रोमाइट",
        "Limestone": "चूना पत्थर"
      },
      "explanation": "हेमेटाइट लौह ऑक्साइड है। इसका रंग अक्सर लालिमा लिए होता है और यह लोहे का प्रमुख स्रोत है।"
    },
    "pa": {
      "stem": "ਲਾਲ ਜਾਂ ਲਾਲ-ਭੂਰੇ ਰੰਗ ਦੀ ਕਿਹੜੀ ਲੋਹੇ ਦੀ ਅਯਸਕ ਕਈ ਭਾਰਤੀ ਇਸਪਾਤ ਕਾਰਖ਼ਾਨਿਆਂ ਨੂੰ ਕੱਚਾ ਮਾਲ ਦਿੰਦੀ ਹੈ?",
      "options": {
        "Lignite": "ਲਿਗਨਾਈਟ",
        "Hematite": "ਹੈਮਾਟਾਈਟ",
        "Chromite": "ਕ੍ਰੋਮਾਈਟ",
        "Limestone": "ਚੂਨਾ ਪੱਥਰ"
      },
      "explanation": "ਹੈਮਾਟਾਈਟ ਲੋਹੇ ਦਾ ਆਕਸਾਈਡ ਹੈ। ਇਸ ਦਾ ਰੰਗ ਅਕਸਰ ਲਾਲੀ ਵਾਲਾ ਹੁੰਦਾ ਹੈ ਅਤੇ ਇਹ ਲੋਹੇ ਦਾ ਮੁੱਖ ਸਰੋਤ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q003": {
    "englishStem": "Consider the statements: I. Hematite is an iron ore. II. It is a non-metallic mineral. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. हेमेटाइट लौह अयस्क है। II. यह अधात्विक खनिज है। कौन-सा कथन सही है?",
      "options": {
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Only I is correct": "केवल I सही है",
        "Neither I nor II is correct": "न I सही है, न II"
      },
      "explanation": "हेमेटाइट धात्विक लौह खनिज और लोहे का महत्त्वपूर्ण स्रोत है। इसे अधात्विक खनिज कहना गलत है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਹੇਮੈਟਾਈਟ ਲੋਹੇ ਦੀ ਅਯਸਕ ਹੈ। II. ਇਹ ਗੈਰ-ਧਾਤੂ ਖਣਿਜ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II"
      },
      "explanation": "ਹੈਮਾਟਾਈਟ ਧਾਤੂ ਲੋਹ ਖਣਿਜ ਅਤੇ ਲੋਹੇ ਦਾ ਮਹੱਤਵਪੂਰਨ ਸਰੋਤ ਹੈ। ਇਸ ਨੂੰ ਅਧਾਤੂ ਖਣਿਜ ਕਹਿਣਾ ਗ਼ਲਤ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q004": {
    "englishStem": "Which pair is correctly matched in Hematite iron ore?",
    "hi": {
      "stem": "हेमेटाइट लौह अयस्क के बारे में कौन-सी जोड़ी सही है?",
      "options": {
        "Hematite — aluminium ore": "हेमेटाइट—ऐलुमिनियम अयस्क",
        "Hematite — non-metallic insulator": "हेमेटाइट—अधात्विक विद्युतरोधी खनिज",
        "Hematite — fuel mineral": "हेमेटाइट—ईंधन खनिज",
        "Hematite — iron ore": "हेमेटाइट—लौह अयस्क"
      },
      "explanation": "हेमेटाइट इस्पात निर्माण में इस्तेमाल होने वाला लौह अयस्क है। ऐलुमिनियम बॉक्साइट से मिलता है और अभ्रक विद्युतरोधी है।"
    },
    "pa": {
      "stem": "ਹੇਮੈਟਾਈਟ ਬਾਰੇ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Hematite — aluminium ore": "ਹੈਮਾਟਾਈਟ—ਐਲੂਮੀਨੀਅਮ ਦਾ ਅਯਸਕ",
        "Hematite — non-metallic insulator": "ਹੈਮਾਟਾਈਟ—ਅਧਾਤੂ ਬਿਜਲੀ ਰੋਧਕ ਖਣਿਜ",
        "Hematite — fuel mineral": "ਹੈਮਾਟਾਈਟ—ਬਾਲਣ ਖਣਿਜ",
        "Hematite — iron ore": "ਹੈਮਾਟਾਈਟ—ਲੋਹ ਅਯਸਕ"
      },
      "explanation": "ਹੈਮਾਟਾਈਟ ਸਟੀਲ ਬਣਾਉਣ ਵਿੱਚ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਲੋਹ ਅਯਸਕ ਹੈ। ਐਲੂਮੀਨੀਅਮ ਬਾਕਸਾਈਟ ਤੋਂ ਮਿਲਦਾ ਹੈ ਅਤੇ ਅਭਰਕ ਬਿਜਲੀ ਰੋਧਕ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q005": {
    "englishStem": "Which industry has the most direct dependence on hematite ore?",
    "hi": {
      "stem": "कौन-सा उद्योग हेमेटाइट अयस्क पर सबसे सीधे निर्भर है?",
      "options": {
        "Iron and steel industry": "लोहा और इस्पात उद्योग",
        "Paper industry": "कागज उद्योग",
        "Sugar industry": "चीनी उद्योग",
        "Jute industry": "जूट उद्योग"
      },
      "explanation": "हेमेटाइट से लोहा मिलता है, जो इस्पात का मुख्य कच्चा माल है। बाकी उद्योग कृषि या वनों से मिलने वाले कच्चे माल पर निर्भर हैं।"
    },
    "pa": {
      "stem": "ਕਿਹੜਾ ਉਦਯੋਗ ਹੇਮੈਟਾਈਟ ਉੱਤੇ ਸਭ ਤੋਂ ਸਿੱਧਾ ਨਿਰਭਰ ਹੈ?",
      "options": {
        "Iron and steel industry": "ਲੋਹਾ ਅਤੇ ਸਟੀਲ ਉਦਯੋਗ",
        "Paper industry": "ਕਾਗਜ਼ ਉਦਯੋਗ",
        "Sugar industry": "ਖੰਡ ਉਦਯੋਗ",
        "Jute industry": "ਜੂਟ ਉਦਯੋਗ"
      },
      "explanation": "ਹੈਮਾਟਾਈਟ ਤੋਂ ਲੋਹਾ ਮਿਲਦਾ ਹੈ, ਜੋ ਸਟੀਲ ਦਾ ਮੁੱਖ ਕੱਚਾ ਮਾਲ ਹੈ। ਬਾਕੀ ਉਦਯੋਗ ਖੇਤੀ ਜਾਂ ਜੰਗਲਾਂ ਤੋਂ ਮਿਲਦੇ ਕੱਚੇ ਮਾਲ ਉੱਤੇ ਨਿਰਭਰ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q006": {
    "englishStem": "A district has large hematite reserves, coking coal access and rail links. Which heavy industry would this combination favour most strongly?",
    "hi": {
      "stem": "किसी जिले में हेमेटाइट के बड़े भंडार, कोकिंग कोयला और रेल संपर्क हैं। वहाँ किस भारी उद्योग को सबसे अधिक लाभ होगा?",
      "options": {
        "Tea processing": "चाय का प्रसंस्करण",
        "Iron and steel production": "लोहा और इस्पात उत्पादन",
        "Cotton ginning": "कपास से बीज अलग करना",
        "Marine fishing": "समुद्र में मछली पकड़ना"
      },
      "explanation": "लौह अयस्क और कोक बनाने वाला कोयला लोहा और इस्पात बनाने के प्रमुख कच्चे माल हैं। अच्छी परिवहन सुविधा से इन्हें संयंत्र तक पहुँचाना आसान होता है।"
    },
    "pa": {
      "stem": "ਕਿਸੇ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਹੇਮੈਟਾਈਟ ਦੇ ਵੱਡੇ ਭੰਡਾਰ, ਕੋਕਿੰਗ ਕੋਇਲਾ ਅਤੇ ਰੇਲ ਸੰਪਰਕ ਹਨ। ਉੱਥੇ ਕਿਹੜੇ ਭਾਰੀ ਉਦਯੋਗ ਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਲਾਭ ਹੋਵੇਗਾ?",
      "options": {
        "Tea processing": "ਚਾਹ ਦੀ ਪ੍ਰੋਸੈਸਿੰਗ",
        "Iron and steel production": "ਲੋਹੇ ਅਤੇ ਸਟੀਲ ਦਾ ਉਤਪਾਦਨ",
        "Cotton ginning": "ਕਪਾਹ ਵਿੱਚੋਂ ਬੀਜ ਵੱਖ ਕਰਨਾ",
        "Marine fishing": "ਸਮੁੰਦਰ ਵਿੱਚ ਮੱਛੀਆਂ ਫੜਨਾ"
      },
      "explanation": "ਲੋਹ ਅਯਸਕ ਅਤੇ ਕੋਕ ਬਣਾਉਣ ਵਾਲਾ ਕੋਲਾ ਲੋਹਾ ਤੇ ਸਟੀਲ ਬਣਾਉਣ ਦੇ ਮੁੱਖ ਕੱਚੇ ਮਾਲ ਹਨ। ਚੰਗੀ ਆਵਾਜਾਈ ਨਾਲ ਇਨ੍ਹਾਂ ਨੂੰ ਪਲਾਂਟ ਤੱਕ ਪਹੁੰਚਾਉਣਾ ਸੌਖਾ ਹੁੰਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q007": {
    "englishStem": "Which iron ore is known for very high iron content and magnetic properties?",
    "hi": {
      "stem": "बहुत अधिक लौह मात्रा और चुंबकीय गुणों के लिए कौन-सा लौह अयस्क जाना जाता है?",
      "options": {
        "Limestone": "चूना पत्थर",
        "Magnetite": "मैग्नेटाइट",
        "Bauxite": "बॉक्साइट",
        "Mica": "अभ्रक"
      },
      "explanation": "मैग्नेटाइट लौह ऑक्साइड का अयस्क है। इसमें लोहे का अनुपात अधिक होता है और इसमें प्रबल चुंबकीय गुण होते हैं।"
    },
    "pa": {
      "stem": "ਬਹੁਤ ਵੱਧ ਲੋਹੇ ਦੀ ਮਾਤਰਾ ਅਤੇ ਚੁੰਬਕੀ ਗੁਣਾਂ ਲਈ ਕਿਹੜੀ ਅਯਸਕ ਜਾਣੀ ਜਾਂਦੀ ਹੈ?",
      "options": {
        "Limestone": "ਚੂਨਾ ਪੱਥਰ",
        "Magnetite": "ਮੈਗਨੇਟਾਈਟ",
        "Bauxite": "ਬਾਕਸਾਈਟ",
        "Mica": "ਅਭਰਕ"
      },
      "explanation": "ਮੈਗਨੇਟਾਈਟ ਲੋਹੇ ਦੇ ਆਕਸਾਈਡ ਦਾ ਅਯਸਕ ਹੈ। ਇਸ ਵਿੱਚ ਲੋਹੇ ਦੀ ਮਾਤਰਾ ਵੱਧ ਹੁੰਦੀ ਹੈ ਅਤੇ ਇਸ ਦੇ ਚੁੰਬਕੀ ਗੁਣ ਮਜ਼ਬੂਤ ਹੁੰਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q008": {
    "englishStem": "A sample of iron ore strongly attracts a magnet. Which ore is the most likely identification?",
    "hi": {
      "stem": "लौह अयस्क का एक नमूना चुंबक की ओर तेजी से आकर्षित होता है। यह कौन-सा अयस्क हो सकता है?",
      "options": {
        "Hematite": "हेमेटाइट",
        "Gypsum": "जिप्सम",
        "Magnetite": "मैग्नेटाइट",
        "Copper ore": "तांबे का अयस्क"
      },
      "explanation": "मैग्नेटाइट का नाम उसके चुंबकीय गुण से जुड़ा है। हेमेटाइट भी लौह अयस्क है, लेकिन मैग्नेटाइट अधिक चुंबकीय है।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਦੀ ਅਯਸਕ ਦਾ ਇੱਕ ਨਮੂਨਾ ਚੁੰਬਕ ਵੱਲ ਬਹੁਤ ਖਿੱਚਿਆ ਜਾਂਦਾ ਹੈ। ਇਹ ਕਿਹੜੀ ਅਯਸਕ ਹੋ ਸਕਦੀ ਹੈ?",
      "options": {
        "Hematite": "ਹੈਮਾਟਾਈਟ",
        "Gypsum": "ਜਿਪਸਮ",
        "Magnetite": "ਮੈਗਨੇਟਾਈਟ",
        "Copper ore": "ਤਾਂਬੇ ਦਾ ਅਯਸਕ"
      },
      "explanation": "ਮੈਗਨੇਟਾਈਟ ਦਾ ਨਾਂ ਇਸ ਦੇ ਚੁੰਬਕੀ ਗੁਣ ਨਾਲ ਜੁੜਿਆ ਹੈ। ਹੈਮਾਟਾਈਟ ਵੀ ਲੋਹ ਅਯਸਕ ਹੈ, ਪਰ ਮੈਗਨੇਟਾਈਟ ਵੱਧ ਚੁੰਬਕੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q009": {
    "englishStem": "Consider the statements: I. Magnetite is a ferrous mineral. II. Its magnetic character helps distinguish it from hematite. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. मैग्नेटाइट लौह खनिज है। II. उसका चुंबकीय गुण उसे हेमेटाइट से अलग पहचानने में मदद करता है। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न I सही है, न II",
        "Both I and II are correct": "I और II दोनों सही हैं"
      },
      "explanation": "मैग्नेटाइट लौह खनिज है और इसके चुंबकीय गुण स्पष्ट होते हैं। हेमेटाइट भी लौह अयस्क है, लेकिन उसकी चुंबकीय प्रतिक्रिया इतनी प्रबल नहीं होती।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਮੈਗਨੇਟਾਈਟ ਲੋਹੇ ਵਾਲਾ ਖਣਿਜ ਹੈ। II. ਇਸ ਦਾ ਚੁੰਬਕੀ ਗੁਣ ਇਸ ਨੂੰ ਹੇਮੈਟਾਈਟ ਤੋਂ ਵੱਖ ਪਛਾਣਨ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ"
      },
      "explanation": "ਮੈਗਨੇਟਾਈਟ ਲੋਹ ਖਣਿਜ ਹੈ ਅਤੇ ਇਸ ਦੇ ਚੁੰਬਕੀ ਗੁਣ ਸਪਸ਼ਟ ਹੁੰਦੇ ਹਨ। ਹੈਮਾਟਾਈਟ ਵੀ ਲੋਹ ਅਯਸਕ ਹੈ, ਪਰ ਉਸ ਦਾ ਚੁੰਬਕੀ ਅਸਰ ਇੰਨਾ ਮਜ਼ਬੂਤ ਨਹੀਂ ਹੁੰਦਾ।"
    }
  },
  "GEO-MIN-001-CP002-Q010": {
    "englishStem": "Which pair is correctly matched in Magnetite iron ore?",
    "hi": {
      "stem": "मैग्नेटाइट लौह अयस्क के बारे में कौन-सी जोड़ी सही है?",
      "options": {
        "Magnetite — magnetic iron ore": "मैग्नेटाइट—चुंबकीय लौह अयस्क",
        "Magnetite — principal aluminium ore": "मैग्नेटाइट—ऐलुमिनियम का प्रमुख अयस्क",
        "Magnetite — non-metallic sheet mineral": "मैग्नेटाइट—पतली परतों वाला अधात्विक खनिज",
        "Magnetite — evaporite mineral": "मैग्नेटाइट—वाष्पीकरण से बनने वाला खनिज"
      },
      "explanation": "मैग्नेटाइट एक लौह ऑक्साइड है। इसमें लोहा अधिक होता है और इसका चुंबकीय गुण इसकी पहचान है।"
    },
    "pa": {
      "stem": "ਮੈਗਨੇਟਾਈਟ ਬਾਰੇ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Magnetite — magnetic iron ore": "ਮੈਗਨੇਟਾਈਟ—ਚੁੰਬਕੀ ਲੋਹ ਅਯਸਕ",
        "Magnetite — principal aluminium ore": "ਮੈਗਨੇਟਾਈਟ—ਐਲੂਮੀਨੀਅਮ ਦਾ ਮੁੱਖ ਅਯਸਕ",
        "Magnetite — non-metallic sheet mineral": "ਮੈਗਨੇਟਾਈਟ—ਪਤਲੀਆਂ ਪਰਤਾਂ ਵਾਲਾ ਅਧਾਤੂ ਖਣਿਜ",
        "Magnetite — evaporite mineral": "ਮੈਗਨੇਟਾਈਟ—ਵਾਸ਼ਪੀਕਰਨ ਨਾਲ ਬਣਨ ਵਾਲਾ ਖਣਿਜ"
      },
      "explanation": "ਮੈਗਨੇਟਾਈਟ ਲੋਹੇ ਦਾ ਆਕਸਾਈਡ ਹੈ। ਇਸ ਵਿੱਚ ਲੋਹਾ ਵੱਧ ਹੁੰਦਾ ਹੈ ਅਤੇ ਚੁੰਬਕੀ ਗੁਣ ਇਸ ਦੀ ਪਛਾਣ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q011": {
    "englishStem": "Which comparison between hematite and magnetite is correct?",
    "hi": {
      "stem": "हेमेटाइट और मैग्नेटाइट की कौन-सी तुलना सही है?",
      "options": {
        "Only hematite contains iron": "केवल हेमेटाइट में लोहा होता है",
        "Both are iron ores, but magnetite is strongly magnetic": "दोनों लौह अयस्क हैं, लेकिन मैग्नेटाइट प्रबल चुंबकीय है",
        "Magnetite is non-metallic while hematite is metallic": "मैग्नेटाइट अधात्विक है और हेमेटाइट धात्विक है",
        "Both are fuel minerals": "दोनों ईंधन खनिज हैं"
      },
      "explanation": "हेमेटाइट और मैग्नेटाइट दोनों प्रमुख लौह अयस्क हैं। मैग्नेटाइट की खास पहचान उसका चुंबकीय गुण है और हेमेटाइट का भारत में बड़े पैमाने पर खनन होता है।"
    },
    "pa": {
      "stem": "ਹੇਮੈਟਾਈਟ ਅਤੇ ਮੈਗਨੇਟਾਈਟ ਦੀ ਕਿਹੜੀ ਤੁਲਨਾ ਸਹੀ ਹੈ?",
      "options": {
        "Only hematite contains iron": "ਕੇਵਲ ਹੈਮਾਟਾਈਟ ਵਿੱਚ ਲੋਹਾ ਹੁੰਦਾ ਹੈ",
        "Both are iron ores, but magnetite is strongly magnetic": "ਦੋਵੇਂ ਲੋਹ ਅਯਸਕ ਹਨ, ਪਰ ਮੈਗਨੇਟਾਈਟ ਵੱਧ ਚੁੰਬਕੀ ਹੈ",
        "Magnetite is non-metallic while hematite is metallic": "ਮੈਗਨੇਟਾਈਟ ਅਧਾਤੂ ਹੈ ਅਤੇ ਹੈਮਾਟਾਈਟ ਧਾਤੂ ਹੈ",
        "Both are fuel minerals": "ਦੋਵੇਂ ਬਾਲਣ ਖਣਿਜ ਹਨ"
      },
      "explanation": "ਹੈਮਾਟਾਈਟ ਅਤੇ ਮੈਗਨੇਟਾਈਟ ਦੋਵੇਂ ਮੁੱਖ ਲੋਹ ਅਯਸਕ ਹਨ। ਮੈਗਨੇਟਾਈਟ ਦੀ ਖ਼ਾਸ ਪਛਾਣ ਚੁੰਬਕੀ ਗੁਣ ਹੈ ਅਤੇ ਹੈਮਾਟਾਈਟ ਦਾ ਭਾਰਤ ਵਿੱਚ ਵੱਡੇ ਪੱਧਰ ਉੱਤੇ ਖਣਨ ਹੁੰਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q012": {
    "englishStem": "A beneficiation unit can separate magnetic particles from crushed ore using magnets. Which iron ore would respond most directly to this method?",
    "hi": {
      "stem": "किस लौह अयस्क के पिसे हुए कणों को चुंबक से आसानी से अलग किया जा सकता है?",
      "options": {
        "Hematite only": "केवल हेमेटाइट",
        "Bauxite": "बॉक्साइट",
        "Magnetite": "मैग्नेटाइट",
        "Limestone": "चूना पत्थर"
      },
      "explanation": "मैग्नेटाइट के कण चुंबकीय क्षेत्र की ओर खिंचते हैं। इस गुण के कारण उन्हें अन्य पदार्थों से चुंबक की मदद से अलग किया जा सकता है।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਦੀ ਕਿਹੜੀ ਅਯਸਕ ਦੇ ਪੀਸੇ ਹੋਏ ਕਣਾਂ ਨੂੰ ਚੁੰਬਕ ਨਾਲ ਆਸਾਨੀ ਨਾਲ ਵੱਖ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ?",
      "options": {
        "Hematite only": "ਕੇਵਲ ਹੈਮਾਟਾਈਟ",
        "Bauxite": "ਬਾਕਸਾਈਟ",
        "Magnetite": "ਮੈਗਨੇਟਾਈਟ",
        "Limestone": "ਚੂਨਾ ਪੱਥਰ"
      },
      "explanation": "ਮੈਗਨੇਟਾਈਟ ਦੇ ਕਣ ਚੁੰਬਕੀ ਖੇਤਰ ਵੱਲ ਖਿੱਚੇ ਜਾਂਦੇ ਹਨ। ਇਸ ਗੁਣ ਕਰਕੇ ਉਨ੍ਹਾਂ ਨੂੰ ਚੁੰਬਕ ਦੀ ਮਦਦ ਨਾਲ ਹੋਰ ਪਦਾਰਥਾਂ ਤੋਂ ਵੱਖ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q013": {
    "englishStem": "The Badampahar mines and adjoining iron-ore deposits belong to which major belt?",
    "hi": {
      "stem": "बादामपहाड़ की खानें और आसपास के लौह अयस्क निक्षेप किस प्रमुख पट्टी में आते हैं?",
      "options": {
        "Maharashtra–Goa belt": "महाराष्ट्र–गोवा पट्टी",
        "Ballari–Chitradurga belt": "बल्लारी–चित्रदुर्ग पट्टी",
        "Durg–Bastar–Chandrapur belt": "दुर्ग–बस्तर–चंद्रपुर पट्टी",
        "Odisha–Jharkhand belt": "ओडिशा–झारखंड पट्टी"
      },
      "explanation": "मयूरभंज, क्योंझर और झारखंड के सटे इलाकों में लौह अयस्क मिलता है। बादामपहाड़ इसी पट्टी का प्रमुख स्थान है।"
    },
    "pa": {
      "stem": "ਬਾਦਾਮਪਹਾੜ ਦੀਆਂ ਖਾਣਾਂ ਅਤੇ ਆਲੇ-ਦੁਆਲੇ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦੇ ਭੰਡਾਰ ਕਿਹੜੀ ਮੁੱਖ ਪੱਟੀ ਵਿੱਚ ਆਉਂਦੇ ਹਨ?",
      "options": {
        "Maharashtra–Goa belt": "ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਪੱਟੀ",
        "Ballari–Chitradurga belt": "ਬੱਲਾਰੀ–ਚਿੱਤਰਦੁਰਗ ਪੱਟੀ",
        "Durg–Bastar–Chandrapur belt": "ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ ਪੱਟੀ",
        "Odisha–Jharkhand belt": "ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ ਪੱਟੀ"
      },
      "explanation": "ਮਯੂਰਭੰਜ, ਕਿਉਂਝਰ ਅਤੇ ਝਾਰਖੰਡ ਦੇ ਨਾਲ ਲੱਗਦੇ ਇਲਾਕਿਆਂ ਵਿੱਚ ਲੋਹ ਅਯਸਕ ਮਿਲਦਾ ਹੈ। ਬਾਦਾਮਪਹਾੜ ਇਸੇ ਪੱਟੀ ਦਾ ਮੁੱਖ ਸਥਾਨ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q014": {
    "englishStem": "Which state pair is linked by a major eastern Indian iron-ore belt?",
    "hi": {
      "stem": "पूर्वी भारत की प्रमुख लौह अयस्क पट्टी किन दो राज्यों में फैली है?",
      "options": {
        "Odisha and Jharkhand": "ओडिशा और झारखंड",
        "Punjab and Haryana": "पंजाब और हरियाणा",
        "Kerala and Tamil Nadu": "केरल और तमिलनाडु",
        "Gujarat and Rajasthan": "गुजरात और राजस्थान"
      },
      "explanation": "यह लौह अयस्क पट्टी उत्तरी ओडिशा और उसके पास झारखंड में फैली है।"
    },
    "pa": {
      "stem": "ਪੂਰਬੀ ਭਾਰਤ ਦੀ ਮੁੱਖ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦੀ ਪੱਟੀ ਕਿਹੜੇ ਦੋ ਸੂਬਿਆਂ ਵਿੱਚ ਫੈਲੀ ਹੈ?",
      "options": {
        "Odisha and Jharkhand": "ਓਡੀਸ਼ਾ ਅਤੇ ਝਾਰਖੰਡ",
        "Punjab and Haryana": "ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ",
        "Kerala and Tamil Nadu": "ਕੇਰਲ ਅਤੇ ਤਾਮਿਲਨਾਡੂ",
        "Gujarat and Rajasthan": "ਗੁਜਰਾਤ ਅਤੇ ਰਾਜਸਥਾਨ"
      },
      "explanation": "ਇਹ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਉੱਤਰੀ ਓਡੀਸ਼ਾ ਅਤੇ ਇਸ ਦੇ ਨਾਲ ਲੱਗਦੇ ਝਾਰਖੰਡ ਵਿੱਚ ਫੈਲੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q015": {
    "englishStem": "Consider the statements: I. Keonjhar is part of an important iron-ore region. II. This region lies in the Odisha–Jharkhand belt. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. क्योंझर एक महत्वपूर्ण लौह अयस्क क्षेत्र है। II. यह ओडिशा-झारखंड पट्टी में आता है। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "क्योंझर ओडिशा का प्रमुख खनिज जिला है और ओडिशा–झारखंड लौह अयस्क पट्टी का भाग है। दोनों कथन सही हैं।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਕਿਉਂਝਰ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦਾ ਮਹੱਤਵਪੂਰਨ ਖੇਤਰ ਹੈ। II. ਇਹ ਓਡੀਸ਼ਾ-ਝਾਰਖੰਡ ਪੱਟੀ ਵਿੱਚ ਆਉਂਦਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਕਿਉਂਝਰ ਓਡੀਸ਼ਾ ਦਾ ਮੁੱਖ ਖਣਿਜ ਜ਼ਿਲ੍ਹਾ ਹੈ ਅਤੇ ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਦਾ ਹਿੱਸਾ ਹੈ। ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q016": {
    "englishStem": "Which pair is correctly matched in Odisha-Jharkhand iron ore belt?",
    "hi": {
      "stem": "ओडिशा-झारखंड लौह अयस्क पट्टी से संबंधित कौन-सी जोड़ी सही है?",
      "options": {
        "Badampahar — Maharashtra–Goa belt": "बादामपहाड़ — महाराष्ट्र–गोवा पट्टी",
        "Keonjhar — Punjab iron belt": "क्योंझर — पंजाब की लौह पट्टी",
        "Badampahar — Odisha–Jharkhand iron-ore belt": "बादामपहाड़ — ओडिशा–झारखंड लौह अयस्क पट्टी",
        "Singhbhum — Kerala iron belt": "सिंहभूम — केरल की लौह पट्टी"
      },
      "explanation": "ओडिशा का बादामपहाड़ ओडिशा–झारखंड पट्टी का प्रसिद्ध लौह अयस्क क्षेत्र है।"
    },
    "pa": {
      "stem": "ਓਡੀਸ਼ਾ-ਝਾਰਖੰਡ ਦੀ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੀ ਪੱਟੀ ਨਾਲ ਸੰਬੰਧਿਤ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Badampahar — Maharashtra–Goa belt": "ਬਾਦਾਮਪਹਾੜ — ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਪੱਟੀ",
        "Keonjhar — Punjab iron belt": "ਕਿਉਂਝਰ — ਪੰਜਾਬ ਦੀ ਲੋਹ ਪੱਟੀ",
        "Badampahar — Odisha–Jharkhand iron-ore belt": "ਬਾਦਾਮਪਹਾੜ — ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ ਲੋਹ ਅਯਸਕ ਪੱਟੀ",
        "Singhbhum — Kerala iron belt": "ਸਿੰਘਭੂਮ — ਕੇਰਲ ਦੀ ਲੋਹ ਪੱਟੀ"
      },
      "explanation": "ਓਡੀਸ਼ਾ ਦਾ ਬਾਦਾਮਪਹਾੜ ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ ਪੱਟੀ ਦਾ ਮਸ਼ਹੂਰ ਲੋਹ ਅਯਸਕ ਖੇਤਰ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q017": {
    "englishStem": "A map marks Mayurbhanj, Keonjhar and adjoining Singhbhum. Which mineral belt is being shown?",
    "hi": {
      "stem": "मयूरभंज, क्योंझर और पास के सिंहभूम को दर्शाने वाला मानचित्र किस खनिज पट्टी का है?",
      "options": {
        "Petroleum belt of western India": "पेट्रोलियम पट्टी का पश्चिमी भारत",
        "Mica belt of Andhra Pradesh": "अभ्रक पट्टी का आंध्र प्रदेश",
        "Lignite belt of Tamil Nadu": "लिग्नाइट पट्टी का तमिलनाडु",
        "Iron ore belt of Odisha–Jharkhand": "लौह अयस्क पट्टी का ओडिशा–झारखंड"
      },
      "explanation": "मयूरभंज, क्योंझर और सिंहभूम पूर्वी भारत की ओडिशा–झारखंड लौह अयस्क पट्टी की पहचान हैं।"
    },
    "pa": {
      "stem": "ਮਯੂਰਭੰਜ, ਕਿਉਂਝਰ ਅਤੇ ਨੇੜਲੇ ਸਿੰਘਭੂਮ ਨੂੰ ਦਰਸਾਉਣ ਵਾਲਾ ਨਕਸ਼ਾ ਕਿਹੜੀ ਖਣਿਜ ਪੱਟੀ ਦਾ ਹੈ?",
      "options": {
        "Petroleum belt of western India": "ਪੈਟਰੋਲਿਅਮ ਪੱਟੀ ਦਾ ਪੱਛਮੀ ਭਾਰਤ",
        "Mica belt of Andhra Pradesh": "ਅਭਰਕ ਪੱਟੀ ਦਾ ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼",
        "Lignite belt of Tamil Nadu": "ਲਿਗਨਾਈਟ ਪੱਟੀ ਦਾ ਤਾਮਿਲਨਾਡੂ",
        "Iron ore belt of Odisha–Jharkhand": "ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਪੱਟੀ ਦਾ ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ"
      },
      "explanation": "ਮਯੂਰਭੰਜ, ਕਿਉਂਝਰ ਅਤੇ ਸਿੰਘਭੂਮ ਪੂਰਬੀ ਭਾਰਤ ਦੀ ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਦੀ ਪਛਾਣ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q018": {
    "englishStem": "A steel plant is planned near eastern India's Keonjhar–Singhbhum mineral zone. Which local raw-material advantage is most obvious?",
    "hi": {
      "stem": "पूर्वी भारत के क्योंझर-सिंहभूम क्षेत्र के निकट इस्पात संयंत्र को कच्चे माल का कौन-सा स्पष्ट लाभ मिलेगा?",
      "options": {
        "Access to iron ore": "लौह अयस्क की उपलब्धता",
        "Access to offshore petroleum": "समुद्र में स्थित पेट्रोलियम भंडारों तक पहुँच",
        "Access to coastal lignite only": "केवल तटीय लिग्नाइट की उपलब्धता",
        "Access to mica sheets as the main feedstock": "मुख्य कच्चे माल के रूप में अभ्रक की चादरों की उपलब्धता"
      },
      "explanation": "क्योंझर और सिंहभूम के लौह अयस्क भंडार पूर्वी भारत के इस्पात उद्योग को कच्चा माल देते हैं।"
    },
    "pa": {
      "stem": "ਪੂਰਬੀ ਭਾਰਤ ਦੇ ਕਿਉਂਝਰ-ਸਿੰਘਭੂਮ ਖੇਤਰ ਨੇੜੇ ਇਸਪਾਤ ਕਾਰਖ਼ਾਨੇ ਨੂੰ ਕੱਚੇ ਮਾਲ ਦਾ ਕਿਹੜਾ ਸਪਸ਼ਟ ਲਾਭ ਮਿਲੇਗਾ?",
      "options": {
        "Access to iron ore": "ਲੋਹ ਅਯਸਕ ਦੀ ਉਪਲਬਧਤਾ",
        "Access to offshore petroleum": "ਸਮੁੰਦਰ ਵਿਚਲੇ ਪੈਟਰੋਲੀਅਮ ਭੰਡਾਰਾਂ ਤੱਕ ਪਹੁੰਚ",
        "Access to coastal lignite only": "ਕੇਵਲ ਤੱਟੀ ਲਿਗਨਾਈਟ ਦੀ ਉਪਲਬਧਤਾ",
        "Access to mica sheets as the main feedstock": "ਮੁੱਖ ਕੱਚੇ ਮਾਲ ਵਜੋਂ ਅਭਰਕ ਦੀਆਂ ਚਾਦਰਾਂ ਦੀ ਉਪਲਬਧਤਾ"
      },
      "explanation": "ਕਿਉਂਝਰ ਅਤੇ ਸਿੰਘਭੂਮ ਦੇ ਲੋਹ ਅਯਸਕ ਭੰਡਾਰ ਪੂਰਬੀ ਭਾਰਤ ਦੇ ਸਟੀਲ ਉਦਯੋਗ ਨੂੰ ਕੱਚਾ ਮਾਲ ਦਿੰਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q019": {
    "englishStem": "The Bailadila hills are part of which major iron-ore belt?",
    "hi": {
      "stem": "बैलाडीला पहाड़ियाँ किस प्रमुख लौह अयस्क पट्टी का भाग हैं?",
      "options": {
        "Odisha–Jharkhand belt": "ओडिशा–झारखंड पट्टी",
        "Maharashtra–Goa coastal belt": "महाराष्ट्र–गोवा तटीय पट्टी",
        "Durg–Bastar–Chandrapur belt": "दुर्ग–बस्तर–चंद्रपुर पट्टी",
        "Ballari–Chitradurga belt": "बल्लारी–चित्रदुर्ग पट्टी"
      },
      "explanation": "दुर्ग–बस्तर–चंद्रपुर पट्टी छत्तीसगढ़ से महाराष्ट्र तक जाती है। बस्तर का बैलाडीला उच्च श्रेणी के लौह अयस्क के लिए प्रसिद्ध है।"
    },
    "pa": {
      "stem": "ਬੈਲਾਡੀਲਾ ਪਹਾੜੀਆਂ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦੀ ਕਿਹੜੀ ਮੁੱਖ ਪੱਟੀ ਦਾ ਹਿੱਸਾ ਹਨ?",
      "options": {
        "Odisha–Jharkhand belt": "ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ ਪੱਟੀ",
        "Maharashtra–Goa coastal belt": "ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਤਟੀ ਪੱਟੀ",
        "Durg–Bastar–Chandrapur belt": "ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ ਪੱਟੀ",
        "Ballari–Chitradurga belt": "ਬੱਲਾਰੀ–ਚਿੱਤਰਦੁਰਗ ਪੱਟੀ"
      },
      "explanation": "ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ ਪੱਟੀ ਛੱਤੀਸਗੜ੍ਹ ਤੋਂ ਮਹਾਰਾਸ਼ਟਰ ਤੱਕ ਜਾਂਦੀ ਹੈ। ਬਸਤਰ ਦਾ ਬੈਲਾਡੀਲਾ ਉੱਚ ਦਰਜੇ ਦੇ ਲੋਹ ਅਯਸਕ ਲਈ ਮਸ਼ਹੂਰ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q020": {
    "englishStem": "Bailadila iron-ore deposits are located in which state?",
    "hi": {
      "stem": "बैलाडीला के लौह अयस्क के निक्षेप किस राज्य में हैं?",
      "options": {
        "Punjab": "पंजाब",
        "Kerala": "केरल",
        "Haryana": "हरियाणा",
        "Chhattisgarh": "छत्तीसगढ़"
      },
      "explanation": "बैलाडीला छत्तीसगढ़ के बस्तर क्षेत्र में है और उच्च श्रेणी के लौह अयस्क के लिए प्रसिद्ध है।"
    },
    "pa": {
      "stem": "ਬੈਲਾਡੀਲਾ ਦੇ ਲੋਹੇ ਦੇ ਕੱਚੇ ਮਾਲ ਦੇ ਭੰਡਾਰ ਕਿਹੜੇ ਸੂਬੇ ਵਿੱਚ ਹਨ?",
      "options": {
        "Punjab": "ਪੰਜਾਬ",
        "Kerala": "ਕੇਰਲ",
        "Haryana": "ਹਰਿਆਣਾ",
        "Chhattisgarh": "ਛੱਤੀਸਗੜ੍ਹ"
      },
      "explanation": "ਬੈਲਾਡੀਲਾ ਛੱਤੀਸਗੜ੍ਹ ਦੇ ਬਸਤਰ ਖੇਤਰ ਵਿੱਚ ਹੈ ਅਤੇ ਉੱਚ ਦਰਜੇ ਦੇ ਲੋਹ ਅਯਸਕ ਲਈ ਮਸ਼ਹੂਰ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q021": {
    "englishStem": "Consider the statements: I. Bastar is linked with major iron-ore deposits. II. It forms part of the Durg–Bastar–Chandrapur belt. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. बस्तर में लौह अयस्क के बड़े भंडार हैं। II. यह दुर्ग-बस्तर-चंद्रपुर पट्टी का भाग है। कौन-सा कथन सही है?",
      "options": {
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "बैलाडीला के लौह अयस्क भंडार बस्तर में हैं। बस्तर दुर्ग–बस्तर–चंद्रपुर पट्टी का प्रमुख भाग है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਬਸਤਰ ਵਿੱਚ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦੇ ਵੱਡੇ ਭੰਡਾਰ ਹਨ। II. ਇਹ ਦੁਰਗ-ਬਸਤਰ-ਚੰਦਰਪੁਰ ਪੱਟੀ ਦਾ ਹਿੱਸਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਬੈਲਾਡੀਲਾ ਦੇ ਲੋਹ ਅਯਸਕ ਭੰਡਾਰ ਬਸਤਰ ਵਿੱਚ ਹਨ। ਬਸਤਰ ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ ਪੱਟੀ ਦਾ ਮੁੱਖ ਹਿੱਸਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q022": {
    "englishStem": "Which pair is correctly matched in Durg-Bastar-Chandrapur iron ore belt?",
    "hi": {
      "stem": "दुर्ग-बस्तर-चंद्रपुर लौह अयस्क पट्टी से संबंधित कौन-सी जोड़ी सही है?",
      "options": {
        "Bailadila — Rajasthan copper": "बैलाडीला — राजस्थान तांबा",
        "Bailadila — Chhattisgarh iron ore": "बैलाडीला — छत्तीसगढ़ लौह अयस्क",
        "Durg — Kerala mica": "दुर्ग — केरल का अभ्रक",
        "Bastar — Assam petroleum": "बस्तर — असम का पेट्रोलियम"
      },
      "explanation": "बैलाडीला छत्तीसगढ़ का प्रमुख लौह अयस्क खनन क्षेत्र है।"
    },
    "pa": {
      "stem": "ਦੁਰਗ-ਬਸਤਰ-ਚੰਦਰਪੁਰ ਦੀ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੀ ਪੱਟੀ ਨਾਲ ਸੰਬੰਧਿਤ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Bailadila — Rajasthan copper": "ਬੈਲਾਡੀਲਾ — ਰਾਜਸਥਾਨ ਤਾਂਬਾ",
        "Bailadila — Chhattisgarh iron ore": "ਬੈਲਾਡੀਲਾ — ਛੱਤੀਸਗੜ੍ਹ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ",
        "Durg — Kerala mica": "ਦੁਰਗ — ਕੇਰਲ ਦਾ ਅਭਰਕ",
        "Bastar — Assam petroleum": "ਬਸਤਰ — ਅਸਾਮ ਦਾ ਪੈਟਰੋਲੀਅਮ"
      },
      "explanation": "ਬੈਲਾਡੀਲਾ ਛੱਤੀਸਗੜ੍ਹ ਦਾ ਮੁੱਖ ਲੋਹ ਅਯਸਕ ਖਣਨ ਖੇਤਰ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q023": {
    "englishStem": "A map highlights Durg and Bastar in Chhattisgarh and Chandrapur in Maharashtra. What does this belt represent?",
    "hi": {
      "stem": "छत्तीसगढ़ के दुर्ग-बस्तर और महाराष्ट्र के चंद्रपुर को जोड़ने वाली पट्टी किस खनिज की है?",
      "options": {
        "A major offshore oil belt": "समुद्र में स्थित प्रमुख तेल पट्टी",
        "A major mica belt": "एक प्रमुख अभ्रक पट्टी",
        "A major iron-ore belt": "प्रमुख लौह अयस्क पट्टी",
        "A major lignite-only belt": "एक प्रमुख लिग्नाइट-केवल पट्टी"
      },
      "explanation": "दुर्ग, बस्तर और चंद्रपुर के नाम पर मध्य भारत की यह प्रमुख लौह अयस्क पट्टी जानी जाती है।"
    },
    "pa": {
      "stem": "ਛੱਤੀਸਗੜ੍ਹ ਦੇ ਦੁਰਗ-ਬਸਤਰ ਅਤੇ ਮਹਾਰਾਸ਼ਟਰ ਦੇ ਚੰਦਰਪੁਰ ਨੂੰ ਜੋੜਨ ਵਾਲੀ ਪੱਟੀ ਕਿਹੜੇ ਖਣਿਜ ਦੀ ਹੈ?",
      "options": {
        "A major offshore oil belt": "ਸਮੁੰਦਰ ਵਿਚਲੀ ਮੁੱਖ ਤੇਲ ਪੱਟੀ",
        "A major mica belt": "ਇੱਕ ਮੁੱਖ ਅਭਰਕ ਪੱਟੀ",
        "A major iron-ore belt": "ਮੁੱਖ ਲੋਹ ਅਯਸਕ ਪੱਟੀ",
        "A major lignite-only belt": "ਇੱਕ ਮੁੱਖ ਲਿਗਨਾਈਟ-ਕੇਵਲ ਪੱਟੀ"
      },
      "explanation": "ਦੁਰਗ, ਬਸਤਰ ਅਤੇ ਚੰਦਰਪੁਰ ਦੇ ਨਾਂ ਉੱਤੇ ਮੱਧ ਭਾਰਤ ਦੀ ਇਹ ਮੁੱਖ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਜਾਣੀ ਜਾਂਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q024": {
    "englishStem": "Why is the Bailadila region important in India's mineral geography?",
    "hi": {
      "stem": "भारत के खनिज भूगोल में बैलाडीला क्षेत्र महत्वपूर्ण क्यों है?",
      "options": {
        "It is India's principal mica belt": "यह भारत की प्रमुख अभ्रक पट्टी है",
        "It is an offshore petroleum field": "यह समुद्र में स्थित पेट्रोलियम क्षेत्र है",
        "It is known only for gypsum": "यह केवल जिप्सम के लिए जाना जाता है",
        "It contains high-grade iron ore within the Durg–Bastar–Chandrapur belt": "यहाँ दुर्ग–बस्तर–चंद्रपुर पट्टी में उच्च श्रेणी का लौह अयस्क मिलता है"
      },
      "explanation": "बैलाडीला में उच्च श्रेणी का लौह अयस्क मिलता है और यह दुर्ग–बस्तर–चंद्रपुर पट्टी का प्रमुख औद्योगिक स्रोत है।"
    },
    "pa": {
      "stem": "ਭਾਰਤ ਦੇ ਖਣਿਜ ਭੂਗੋਲ ਵਿੱਚ ਬੈਲਾਡੀਲਾ ਖੇਤਰ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ?",
      "options": {
        "It is India's principal mica belt": "ਇਹ ਭਾਰਤ ਦੀ ਮੁੱਖ ਅਭਰਕ ਪੱਟੀ ਹੈ",
        "It is an offshore petroleum field": "ਇਹ ਸਮੁੰਦਰ ਵਿਚਲਾ ਪੈਟਰੋਲੀਅਮ ਖੇਤਰ ਹੈ",
        "It is known only for gypsum": "ਇਹ ਕੇਵਲ ਜਿਪਸਮ ਲਈ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ",
        "It contains high-grade iron ore within the Durg–Bastar–Chandrapur belt": "ਇੱਥੇ ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ ਪੱਟੀ ਵਿੱਚ ਉੱਚ ਦਰਜੇ ਦਾ ਲੋਹ ਅਯਸਕ ਮਿਲਦਾ ਹੈ"
      },
      "explanation": "ਬੈਲਾਡੀਲਾ ਵਿੱਚ ਉੱਚ ਦਰਜੇ ਦਾ ਲੋਹ ਅਯਸਕ ਮਿਲਦਾ ਹੈ ਅਤੇ ਇਹ ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ ਪੱਟੀ ਦਾ ਮੁੱਖ ਉਦਯੋਗਿਕ ਸਰੋਤ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q025": {
    "englishStem": "Which state contains the Ballari–Chitradurga–Chikkamagaluru–Tumakuru iron-ore belt?",
    "hi": {
      "stem": "बल्लारी-चित्रदुर्ग-चिक्कमगलूरु-तुमकूरु लौह अयस्क पट्टी किस राज्य में है?",
      "options": {
        "Karnataka": "कर्नाटक",
        "Odisha": "ओडिशा",
        "Assam": "असम",
        "Rajasthan": "राजस्थान"
      },
      "explanation": "बल्लारी–चित्रदुर्ग–चिक्कमगलूरु–तुमकुरु भारत की प्रमुख लौह अयस्क पट्टियों में से एक है और कर्नाटक में है।"
    },
    "pa": {
      "stem": "ਬੱਲਾਰੀ-ਚਿੱਤਰਦੁਰਗ-ਚਿੱਕਮਗਲੂਰੂ-ਤੁਮਕੂਰੂ ਦੀ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੀ ਪੱਟੀ ਕਿਹੜੇ ਸੂਬੇ ਵਿੱਚ ਹੈ?",
      "options": {
        "Karnataka": "ਕਰਨਾਟਕ",
        "Odisha": "ਓਡੀਸ਼ਾ",
        "Assam": "ਅਸਾਮ",
        "Rajasthan": "ਰਾਜਸਥਾਨ"
      },
      "explanation": "ਬੱਲਾਰੀ–ਚਿੱਤਰਦੁਰਗ–ਚਿੱਕਮਗਲੂਰੂ–ਤੁਮਕੂਰੂ ਭਾਰਤ ਦੀਆਂ ਮੁੱਖ ਲੋਹ ਅਯਸਕ ਪੱਟੀਆਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ ਅਤੇ ਕਰਨਾਟਕ ਵਿੱਚ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q026": {
    "englishStem": "Kudremukh, historically known for iron ore, is located in which state?",
    "hi": {
      "stem": "लौह अयस्क के लिए ऐतिहासिक रूप से प्रसिद्ध कुद्रेमुख किस राज्य में है?",
      "options": {
        "Jharkhand": "झारखंड",
        "Karnataka": "कर्नाटक",
        "Goa": "गोवा",
        "Chhattisgarh": "छत्तीसगढ़"
      },
      "explanation": "कुद्रेमुख कर्नाटक के पश्चिमी घाट में है और लौह अयस्क के खनन तथा उसे समृद्ध करने के लिए प्रसिद्ध रहा है।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਦੇ ਕੱਚੇ ਮਾਲ ਲਈ ਲੰਮੇ ਸਮੇਂ ਤੋਂ ਮਸ਼ਹੂਰ ਕੁਦਰੇਮੁਖ ਕਿਹੜੇ ਸੂਬੇ ਵਿੱਚ ਹੈ?",
      "options": {
        "Jharkhand": "ਝਾਰਖੰਡ",
        "Karnataka": "ਕਰਨਾਟਕ",
        "Goa": "ਗੋਆ",
        "Chhattisgarh": "ਛੱਤੀਸਗੜ੍ਹ"
      },
      "explanation": "ਕੁਦਰੇਮੁਖ ਕਰਨਾਟਕ ਦੇ ਪੱਛਮੀ ਘਾਟ ਵਿੱਚ ਹੈ ਅਤੇ ਲੋਹ ਅਯਸਕ ਦੇ ਖਣਨ ਤੇ ਉਸ ਵਿੱਚ ਲੋਹੇ ਦੀ ਮਾਤਰਾ ਵਧਾਉਣ ਲਈ ਮਸ਼ਹੂਰ ਰਿਹਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q027": {
    "englishStem": "Consider the statements: I. Ballari is an important iron-ore district. II. It lies in Karnataka. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. बल्लारी एक महत्वपूर्ण लौह अयस्क जिला है। II. यह कर्नाटक में है। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "बल्लारी पूर्वी कर्नाटक का प्रमुख लौह अयस्क क्षेत्र है और कर्नाटक की लौह पट्टी का हिस्सा है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਬੱਲਾਰੀ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦਾ ਮਹੱਤਵਪੂਰਨ ਜ਼ਿਲ੍ਹਾ ਹੈ। II. ਇਹ ਕਰਨਾਟਕ ਵਿੱਚ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਬੱਲਾਰੀ ਪੂਰਬੀ ਕਰਨਾਟਕ ਦਾ ਮੁੱਖ ਲੋਹ ਅਯਸਕ ਖੇਤਰ ਹੈ ਅਤੇ ਕਰਨਾਟਕ ਦੀ ਲੋਹ ਪੱਟੀ ਦਾ ਹਿੱਸਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q028": {
    "englishStem": "Which pair is correctly matched in Ballari-Chitradurga-Chikkamagaluru-Tumakuru belt?",
    "hi": {
      "stem": "बल्लारी-चित्रदुर्ग-चिक्कमगलूरु-तुमकूरु पट्टी से संबंधित कौन-सी जोड़ी सही है?",
      "options": {
        "Ballari — Assam petroleum field": "बल्लारी — असम का पेट्रोलियम क्षेत्र",
        "Chitradurga — Rajasthan gypsum belt": "चित्रदुर्ग — राजस्थान की जिप्सम पट्टी",
        "Kudremukh — Jharkhand coalfield": "कुद्रेमुख — झारखंड कोयला क्षेत्र",
        "Ballari — Karnataka iron-ore belt": "बल्लारी — कर्नाटक की लौह अयस्क पट्टी"
      },
      "explanation": "बल्लारी और चित्रदुर्ग, दोनों कर्नाटक की लौह अयस्क पट्टी के प्रसिद्ध क्षेत्र हैं।"
    },
    "pa": {
      "stem": "ਬੱਲਾਰੀ-ਚਿੱਤਰਦੁਰਗ-ਚਿੱਕਮਗਲੂਰੂ-ਤੁਮਕੂਰੂ ਪੱਟੀ ਨਾਲ ਸੰਬੰਧਿਤ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Ballari — Assam petroleum field": "ਬੱਲਾਰੀ — ਅਸਾਮ ਦਾ ਪੈਟਰੋਲੀਅਮ ਖੇਤਰ",
        "Chitradurga — Rajasthan gypsum belt": "ਚਿੱਤਰਦੁਰਗ — ਰਾਜਸਥਾਨ ਦੀ ਜਿਪਸਮ ਪੱਟੀ",
        "Kudremukh — Jharkhand coalfield": "ਕੁਦਰੇਮੁਖ — ਝਾਰਖੰਡ ਕੋਇਲਾ ਖੇਤਰ",
        "Ballari — Karnataka iron-ore belt": "ਬੱਲਾਰੀ — ਕਰਨਾਟਕ ਦੀ ਲੋਹ ਅਯਸਕ ਪੱਟੀ"
      },
      "explanation": "ਬੱਲਾਰੀ ਅਤੇ ਚਿੱਤਰਦੁਰਗ ਦੋਵੇਂ ਕਰਨਾਟਕ ਦੀ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਦੇ ਮਸ਼ਹੂਰ ਖੇਤਰ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q029": {
    "englishStem": "A map shows Ballari and Chitradurga in the Deccan interior. Which mineral should you identify first?",
    "hi": {
      "stem": "दक्कन के अंदरूनी भाग में बल्लारी और चित्रदुर्ग को दर्शाने वाले मानचित्र में पहले किस खनिज को पहचानेंगे?",
      "options": {
        "Iron ore": "लौह अयस्क",
        "Petroleum": "पेट्रोलियम",
        "Mica only": "अभ्रक केवल",
        "Lignite only": "लिग्नाइट केवल"
      },
      "explanation": "खनिज मानचित्र पर बल्लारी और चित्रदुर्ग का साथ दिखना कर्नाटक की लौह अयस्क पट्टी की पहचान है।"
    },
    "pa": {
      "stem": "ਦੱਖਣ ਦੇ ਪਠਾਰ ਦੇ ਅੰਦਰੂਨੀ ਹਿੱਸੇ ਵਿੱਚ ਬੱਲਾਰੀ ਅਤੇ ਚਿੱਤਰਦੁਰਗ ਨੂੰ ਦਰਸਾਉਂਦੇ ਨਕਸ਼ੇ ਵਿੱਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜਾ ਖਣਿਜ ਪਛਾਣੋਗੇ?",
      "options": {
        "Iron ore": "ਲੋਹ ਅਯਸਕ",
        "Petroleum": "ਪੈਟਰੋਲਿਅਮ",
        "Mica only": "ਅਭਰਕ ਕੇਵਲ",
        "Lignite only": "ਲਿਗਨਾਈਟ ਕੇਵਲ"
      },
      "explanation": "ਖਣਿਜ ਨਕਸ਼ੇ ਉੱਤੇ ਬੱਲਾਰੀ ਅਤੇ ਚਿੱਤਰਦੁਰਗ ਦਾ ਇਕੱਠੇ ਦਿਸਣਾ ਕਰਨਾਟਕ ਦੀ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਦੀ ਪਛਾਣ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q030": {
    "englishStem": "Which comparison is correct between Bailadila and Ballari?",
    "hi": {
      "stem": "बैलाडीला और बल्लारी की कौन-सी तुलना सही है?",
      "options": {
        "Both are in Odisha": "दोनों ओडिशा में हैं",
        "Bailadila is in Chhattisgarh, while Ballari is in Karnataka": "बैलाडीला छत्तीसगढ़ में और बल्लारी कर्नाटक में है",
        "Both are in Goa": "दोनों गोवा में हैं",
        "Bailadila is in Karnataka and Ballari in Chhattisgarh": "बैलाडीला कर्नाटक में और बल्लारी छत्तीसगढ़ में है"
      },
      "explanation": "बैलाडीला छत्तीसगढ़ के बस्तर में है। बल्लारी कर्नाटक की अलग लौह अयस्क पट्टी में है।"
    },
    "pa": {
      "stem": "ਬੈਲਾਡੀਲਾ ਅਤੇ ਬੱਲਾਰੀ ਦੀ ਕਿਹੜੀ ਤੁਲਨਾ ਸਹੀ ਹੈ?",
      "options": {
        "Both are in Odisha": "ਦੋਵੇਂ ਓਡੀਸ਼ਾ ਵਿੱਚ ਹਨ",
        "Bailadila is in Chhattisgarh, while Ballari is in Karnataka": "ਬੈਲਾਡੀਲਾ ਛੱਤੀਸਗੜ੍ਹ ਵਿੱਚ ਅਤੇ ਬੱਲਾਰੀ ਕਰਨਾਟਕ ਵਿੱਚ ਹੈ",
        "Both are in Goa": "ਦੋਵੇਂ ਗੋਆ ਵਿੱਚ ਹਨ",
        "Bailadila is in Karnataka and Ballari in Chhattisgarh": "ਬੈਲਾਡੀਲਾ ਕਰਨਾਟਕ ਵਿੱਚ ਅਤੇ ਬੱਲਾਰੀ ਛੱਤੀਸਗੜ੍ਹ ਵਿੱਚ ਹੈ"
      },
      "explanation": "ਬੈਲਾਡੀਲਾ ਛੱਤੀਸਗੜ੍ਹ ਦੇ ਬਸਤਰ ਵਿੱਚ ਹੈ। ਬੱਲਾਰੀ ਕਰਨਾਟਕ ਦੀ ਵੱਖਰੀ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਵਿੱਚ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q031": {
    "englishStem": "Which major iron-ore belt lies along parts of the western coast and adjoining Western Ghats?",
    "hi": {
      "stem": "पश्चिमी तट और उससे लगे पश्चिमी घाट के भागों में कौन-सी प्रमुख लौह अयस्क पट्टी है?",
      "options": {
        "Odisha–Jharkhand belt": "ओडिशा–झारखंड पट्टी",
        "Maharashtra–Goa belt": "महाराष्ट्र–गोवा पट्टी",
        "Durg–Bastar–Chandrapur belt": "दुर्ग–बस्तर–चंद्रपुर पट्टी",
        "Ballari–Chitradurga belt": "बल्लारी–चित्रदुर्ग पट्टी"
      },
      "explanation": "महाराष्ट्र–गोवा पश्चिमी भारत की प्रमुख लौह अयस्क पट्टी है। गोवा में पास के बंदरगाहों से अयस्क ढोना आसान रहा है।"
    },
    "pa": {
      "stem": "ਪੱਛਮੀ ਤੱਟ ਅਤੇ ਉਸ ਨਾਲ ਲੱਗਦੇ ਪੱਛਮੀ ਘਾਟ ਦੇ ਹਿੱਸਿਆਂ ਵਿੱਚ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦੀ ਕਿਹੜੀ ਮੁੱਖ ਪੱਟੀ ਹੈ?",
      "options": {
        "Odisha–Jharkhand belt": "ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ ਪੱਟੀ",
        "Maharashtra–Goa belt": "ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਪੱਟੀ",
        "Durg–Bastar–Chandrapur belt": "ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ ਪੱਟੀ",
        "Ballari–Chitradurga belt": "ਬੱਲਾਰੀ–ਚਿੱਤਰਦੁਰਗ ਪੱਟੀ"
      },
      "explanation": "ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਪੱਛਮੀ ਭਾਰਤ ਦੀ ਮੁੱਖ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਹੈ। ਗੋਆ ਵਿੱਚ ਨੇੜਲੀਆਂ ਬੰਦਰਗਾਹਾਂ ਕਰਕੇ ਅਯਸਕ ਦੀ ਢੁਆਈ ਸੌਖੀ ਰਹੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q032": {
    "englishStem": "Goa is especially known in Indian mineral geography for deposits of which mineral?",
    "hi": {
      "stem": "भारतीय खनिज भूगोल में गोवा किस खनिज के भंडारों के लिए प्रसिद्ध है?",
      "options": {
        "Uranium only": "यूरेनियम केवल",
        "Rock salt only": "केवल सेंधा नमक",
        "Iron ore": "लौह अयस्क",
        "Natural gas only": "प्राकृतिक गैस केवल"
      },
      "explanation": "गोवा महाराष्ट्र–गोवा पट्टी का लौह अयस्क उत्पादक क्षेत्र रहा है। तटीय स्थिति ने बंदरगाहों तक ढुलाई आसान की।"
    },
    "pa": {
      "stem": "ਭਾਰਤੀ ਖਣਿਜ ਭੂਗੋਲ ਵਿੱਚ ਗੋਆ ਕਿਹੜੇ ਖਣਿਜ ਦੇ ਭੰਡਾਰਾਂ ਲਈ ਮਸ਼ਹੂਰ ਹੈ?",
      "options": {
        "Uranium only": "ਯੂਰੇਨੀਅਮ ਕੇਵਲ",
        "Rock salt only": "ਕੇਵਲ ਸੇਂਧਾ ਲੂਣ",
        "Iron ore": "ਲੋਹ ਅਯਸਕ",
        "Natural gas only": "ਕੁਦਰਤੀ ਗੈਸ ਕੇਵਲ"
      },
      "explanation": "ਗੋਆ ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਪੱਟੀ ਦਾ ਲੋਹ ਅਯਸਕ ਪੈਦਾ ਕਰਨ ਵਾਲਾ ਖੇਤਰ ਰਿਹਾ ਹੈ। ਤੱਟੀ ਸਥਿਤੀ ਨੇ ਬੰਦਰਗਾਹਾਂ ਤੱਕ ਢੁਆਈ ਸੌਖੀ ਬਣਾਈ।"
    }
  },
  "GEO-MIN-001-CP002-Q033": {
    "englishStem": "Consider the statements: I. Goa forms part of a major iron-ore belt. II. Its coastal location can assist mineral transport. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. गोवा एक प्रमुख लौह अयस्क पट्टी का भाग है। II. समुद्र तट पर होने से वहाँ खनिजों का परिवहन आसान हो सकता है। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न तो I और न ही II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं"
      },
      "explanation": "गोवा महाराष्ट्र–गोवा लौह अयस्क पट्टी में है और पश्चिमी बंदरगाह इसके पास हैं। इससे समुद्री ढुलाई सुविधाजनक रही है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਗੋਆ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦੀ ਇੱਕ ਮੁੱਖ ਪੱਟੀ ਦਾ ਹਿੱਸਾ ਹੈ। II. ਸਮੁੰਦਰੀ ਤੱਟ ਉੱਤੇ ਹੋਣ ਕਰਕੇ ਉੱਥੇ ਖਣਿਜਾਂ ਦੀ ਆਵਾਜਾਈ ਸੌਖੀ ਹੋ ਸਕਦੀ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ"
      },
      "explanation": "ਗੋਆ ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਵਿੱਚ ਹੈ ਅਤੇ ਪੱਛਮੀ ਬੰਦਰਗਾਹਾਂ ਇਸ ਦੇ ਨੇੜੇ ਹਨ। ਇਸ ਨਾਲ ਸਮੁੰਦਰੀ ਢੁਆਈ ਸੌਖੀ ਰਹੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q034": {
    "englishStem": "Which pair is correctly matched in Maharashtra-Goa iron ore belt?",
    "hi": {
      "stem": "महाराष्ट्र-गोवा लौह अयस्क पट्टी से संबंधित कौन-सी जोड़ी सही है?",
      "options": {
        "Goa — western iron-ore belt": "गोवा — पश्चिमी लौह अयस्क पट्टी",
        "Goa — eastern coalfield belt": "गोवा — पूर्वी कोयला क्षेत्र पट्टी",
        "Maharashtra–Goa — mica belt": "महाराष्ट्र–गोवा — अभ्रक पट्टी",
        "Goa — principal bauxite-only belt": "गोवा — केवल बॉक्साइट वाली प्रमुख पट्टी"
      },
      "explanation": "गोवा महाराष्ट्र के साथ साझा पश्चिमी लौह अयस्क पट्टी का भाग है।"
    },
    "pa": {
      "stem": "ਮਹਾਰਾਸ਼ਟਰ-ਗੋਆ ਦੀ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੀ ਪੱਟੀ ਨਾਲ ਸੰਬੰਧਿਤ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Goa — western iron-ore belt": "ਗੋਆ — ਪੱਛਮੀ ਲੋਹ ਅਯਸਕ ਪੱਟੀ",
        "Goa — eastern coalfield belt": "ਗੋਆ — ਪੂਰਬੀ ਕੋਇਲਾ ਖੇਤਰ ਪੱਟੀ",
        "Maharashtra–Goa — mica belt": "ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ — ਅਭਰਕ ਪੱਟੀ",
        "Goa — principal bauxite-only belt": "ਗੋਆ — ਕੇਵਲ ਬਾਕਸਾਈਟ ਵਾਲੀ ਮੁੱਖ ਪੱਟੀ"
      },
      "explanation": "ਗੋਆ ਮਹਾਰਾਸ਼ਟਰ ਨਾਲ ਸਾਂਝੀ ਪੱਛਮੀ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਦਾ ਹਿੱਸਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q035": {
    "englishStem": "A mineral map marks a compact iron-ore zone near India's west coast south of Maharashtra. Which state is most likely highlighted?",
    "hi": {
      "stem": "महाराष्ट्र के दक्षिण में पश्चिमी तट के पास लौह अयस्क का छोटा क्षेत्र किस राज्य में है?",
      "options": {
        "Bihar": "बिहार",
        "Goa": "गोवा",
        "Punjab": "पंजाब",
        "Uttar Pradesh": "उत्तर प्रदेश"
      },
      "explanation": "गोवा पश्चिमी तट पर है और महाराष्ट्र–गोवा लौह अयस्क पट्टी का भाग है।"
    },
    "pa": {
      "stem": "ਮਹਾਰਾਸ਼ਟਰ ਦੇ ਦੱਖਣ ਵੱਲ ਪੱਛਮੀ ਤੱਟ ਨੇੜੇ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦਾ ਛੋਟਾ ਖੇਤਰ ਕਿਹੜੇ ਸੂਬੇ ਵਿੱਚ ਹੈ?",
      "options": {
        "Bihar": "ਬਿਹਾਰ",
        "Goa": "ਗੋਆ",
        "Punjab": "ਪੰਜਾਬ",
        "Uttar Pradesh": "ਉੱਤਰ ਪ੍ਰਦੇਸ਼"
      },
      "explanation": "ਗੋਆ ਪੱਛਮੀ ਤੱਟ ਉੱਤੇ ਹੈ ਅਤੇ ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਦਾ ਹਿੱਸਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q036": {
    "englishStem": "Why did Goa's geography historically favour export-oriented movement of iron ore?",
    "hi": {
      "stem": "गोवा की भौगोलिक स्थिति ने ऐतिहासिक रूप से लौह अयस्क के निर्यात में कैसे मदद की?",
      "options": {
        "The state is landlocked beside Himalayan passes": "राज्य समुद्र से घिरा नहीं है और हिमालयी दर्रों के पास है",
        "Its ores occur only in desert interiors": "इसके अयस्क केवल मरुस्थल के भीतरी भागों में मिलते हैं",
        "Iron-ore deposits lie relatively close to west-coast port routes": "लौह अयस्क भंडार पश्चिमी तट के बंदरगाह मार्गों के अपेक्षाकृत पास हैं",
        "The deposits are located beside eastern coalfields": "भंडार पूर्वी कोयला क्षेत्रों के पास हैं"
      },
      "explanation": "गोवा के लौह अयस्क भंडार अरब सागर के बंदरगाह मार्गों के पास हैं। इसलिए कम दूरी तक स्थल मार्ग से ढुलाई करनी पड़ती है।"
    },
    "pa": {
      "stem": "ਗੋਆ ਦੀ ਭੂਗੋਲਿਕ ਸਥਿਤੀ ਨੇ ਇਤਿਹਾਸਕ ਤੌਰ ’ਤੇ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦੇ ਨਿਰਯਾਤ ਵਿੱਚ ਕਿਵੇਂ ਮਦਦ ਕੀਤੀ?",
      "options": {
        "The state is landlocked beside Himalayan passes": "ਸੂਬੇ ਦੀ ਸਮੁੰਦਰ ਨਾਲ ਹੱਦ ਨਹੀਂ ਲੱਗਦੀ ਅਤੇ ਇਹ ਹਿਮਾਲਿਆਈ ਦੱਰਿਆਂ ਨੇੜੇ ਹੈ",
        "Its ores occur only in desert interiors": "ਇਸ ਦੇ ਅਯਸਕ ਕੇਵਲ ਮਾਰੂਥਲ ਦੇ ਅੰਦਰੂਨੀ ਹਿੱਸਿਆਂ ਵਿੱਚ ਮਿਲਦੇ ਹਨ",
        "Iron-ore deposits lie relatively close to west-coast port routes": "ਲੋਹ ਅਯਸਕ ਭੰਡਾਰ ਪੱਛਮੀ ਤੱਟ ਦੇ ਬੰਦਰਗਾਹਾਂ ਵਾਲੇ ਰਸਤਿਆਂ ਦੇ ਮੁਕਾਬਲਤਨ ਨੇੜੇ ਹਨ",
        "The deposits are located beside eastern coalfields": "ਭੰਡਾਰ ਪੂਰਬੀ ਕੋਲਾ ਖੇਤਰਾਂ ਦੇ ਨੇੜੇ ਹਨ"
      },
      "explanation": "ਗੋਆ ਦੇ ਲੋਹ ਅਯਸਕ ਭੰਡਾਰ ਅਰਬ ਸਾਗਰ ਦੀਆਂ ਬੰਦਰਗਾਹਾਂ ਦੇ ਰਸਤਿਆਂ ਨੇੜੇ ਹਨ। ਇਸ ਲਈ ਥੋੜ੍ਹੀ ਦੂਰੀ ਤੱਕ ਜ਼ਮੀਨੀ ਢੁਆਈ ਕਰਨੀ ਪੈਂਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q037": {
    "englishStem": "Which mineral raw material supplies the iron required for steel manufacture?",
    "hi": {
      "stem": "इस्पात बनाने के लिए आवश्यक लोहा किस खनिज कच्चे माल से मिलता है?",
      "options": {
        "Iron ore": "लौह अयस्क",
        "Mica": "अभ्रक",
        "Gypsum": "जिप्सम",
        "Bauxite": "बॉक्साइट"
      },
      "explanation": "लौह अयस्क लोहा और इस्पात बनाने में लोहे का बुनियादी स्रोत है। दूसरे खनिज उत्पादन में सहायक हो सकते हैं।"
    },
    "pa": {
      "stem": "ਇਸਪਾਤ ਬਣਾਉਣ ਲਈ ਲੋੜੀਂਦਾ ਲੋਹਾ ਕਿਹੜੇ ਖਣਿਜ ਕੱਚੇ ਮਾਲ ਤੋਂ ਮਿਲਦਾ ਹੈ?",
      "options": {
        "Iron ore": "ਲੋਹ ਅਯਸਕ",
        "Mica": "ਅਭਰਕ",
        "Gypsum": "ਜਿਪਸਮ",
        "Bauxite": "ਬਾਕਸਾਈਟ"
      },
      "explanation": "ਲੋਹ ਅਯਸਕ ਲੋਹਾ ਤੇ ਸਟੀਲ ਬਣਾਉਣ ਵਿੱਚ ਲੋਹੇ ਦਾ ਬੁਨਿਆਦੀ ਸਰੋਤ ਹੈ। ਹੋਰ ਖਣਿਜ ਉਤਪਾਦਨ ਵਿੱਚ ਸਹਾਈ ਹੋ ਸਕਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q038": {
    "englishStem": "A steel plant's raw-material plan omits iron ore. Which essential input is therefore missing?",
    "hi": {
      "stem": "इस्पात संयंत्र की कच्चे माल की सूची में लौह अयस्क नहीं है। कौन-सा आवश्यक पदार्थ छूट गया है?",
      "options": {
        "Source of aluminium only": "स्रोत का एल्यूमिनियम केवल",
        "Source of iron": "लोहे का स्रोत",
        "Electrical insulation mineral": "विद्युत रोधन का खनिज",
        "Plaster raw material": "प्लास्टर का कच्चा माल"
      },
      "explanation": "इस्पात मुख्यतः लोहे की मिश्रधातु है। पारंपरिक इस्पात निर्माण में शोधन और मिश्रण से पहले लौह अयस्क से लोहा मिलता है।"
    },
    "pa": {
      "stem": "ਇਸਪਾਤ ਕਾਰਖ਼ਾਨੇ ਦੀ ਕੱਚੇ ਮਾਲ ਦੀ ਸੂਚੀ ਵਿੱਚ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਨਹੀਂ ਹੈ। ਕਿਹੜੀ ਲੋੜੀਂਦੀ ਚੀਜ਼ ਰਹਿ ਗਈ ਹੈ?",
      "options": {
        "Source of aluminium only": "ਸਰੋਤ ਦਾ ਐਲੂਮੀਨੀਅਮ ਕੇਵਲ",
        "Source of iron": "ਲੋਹੇ ਦਾ ਸਰੋਤ",
        "Electrical insulation mineral": "ਬਿਜਲੀ ਰੋਧਕ ਖਣਿਜ",
        "Plaster raw material": "ਪਲਾਸਟਰ ਦਾ ਕੱਚਾ ਮਾਲ"
      },
      "explanation": "ਸਟੀਲ ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਲੋਹੇ ਦੀ ਮਿਸ਼ਰਧਾਤ ਹੈ। ਰਵਾਇਤੀ ਸਟੀਲ ਉਤਪਾਦਨ ਵਿੱਚ ਸੁਧਾਈ ਅਤੇ ਮਿਸ਼ਰਣ ਤੋਂ ਪਹਿਲਾਂ ਲੋਹ ਅਯਸਕ ਤੋਂ ਲੋਹਾ ਮਿਲਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q039": {
    "englishStem": "Consider the statements: I. Iron ore is a ferrous mineral. II. Steel production depends on a source of iron. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. लौह अयस्क लौह खनिज है। II. इस्पात उत्पादन के लिए लोहे का स्रोत चाहिए। कौन-सा कथन सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "लौह अयस्क लौह खनिज है और इस्पात के लिए लोहा देता है। दोनों कथन सही हैं।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਲੋਹੇ ਵਾਲਾ ਖਣਿਜ ਹੈ। II. ਇਸਪਾਤ ਬਣਾਉਣ ਲਈ ਲੋਹੇ ਦਾ ਸਰੋਤ ਚਾਹੀਦਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਲੋਹ ਅਯਸਕ ਲੋਹ ਖਣਿਜ ਹੈ ਅਤੇ ਸਟੀਲ ਲਈ ਲੋਹਾ ਦਿੰਦਾ ਹੈ। ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q040": {
    "englishStem": "Which pair is correctly matched in Iron ore as steel raw material?",
    "hi": {
      "stem": "इस्पात के कच्चे माल के रूप में लौह अयस्क से संबंधित कौन-सी जोड़ी सही है?",
      "options": {
        "Mica — primary source of iron": "अभ्रक — लोहे का प्राथमिक स्रोत",
        "Gypsum — aluminium smelting ore": "जिप्सम — एल्यूमिनियम गलन अयस्क",
        "Bauxite — principal source of iron": "बॉक्साइट — लोहे का प्रमुख स्रोत",
        "Iron ore — steel industry": "लौह अयस्क — इस्पात उद्योग"
      },
      "explanation": "इस्पात उद्योग का सीधा खनिज कच्चा माल लौह अयस्क है। अभ्रक, जिप्सम और बॉक्साइट के औद्योगिक उपयोग अलग हैं।"
    },
    "pa": {
      "stem": "ਇਸਪਾਤ ਦੇ ਕੱਚੇ ਮਾਲ ਵਜੋਂ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਨਾਲ ਸੰਬੰਧਿਤ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Mica — primary source of iron": "ਅਭਰਕ — ਲੋਹੇ ਦਾ ਮੁੱਢਲਾ ਸਰੋਤ",
        "Gypsum — aluminium smelting ore": "ਜਿਪਸਮ — ਐਲੂਮੀਨੀਅਮ ਗਲਨ ਕੱਚੀ ਧਾਤ",
        "Bauxite — principal source of iron": "ਬਾਕਸਾਈਟ — ਲੋਹੇ ਦਾ ਮੁੱਖ ਸਰੋਤ",
        "Iron ore — steel industry": "ਲੋਹ ਅਯਸਕ — ਸਟੀਲ ਉਦਯੋਗ"
      },
      "explanation": "ਸਟੀਲ ਉਦਯੋਗ ਦਾ ਸਿੱਧਾ ਖਣਿਜ ਕੱਚਾ ਮਾਲ ਲੋਹ ਅਯਸਕ ਹੈ। ਅਭਰਕ, ਜਿਪਸਮ ਅਤੇ ਬਾਕਸਾਈਟ ਦੀਆਂ ਉਦਯੋਗਿਕ ਵਰਤੋਂ ਵੱਖ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q041": {
    "englishStem": "Which location factor would most directly reduce the bulk transport cost of an integrated steel plant?",
    "hi": {
      "stem": "किस स्थानिक कारक से एकीकृत इस्पात संयंत्र की भारी कच्चे माल की ढुलाई लागत सीधे घटेगी?",
      "options": {
        "Proximity to major iron-ore deposits": "प्रमुख लौह अयस्क भंडारों के पास होना",
        "Distance from all mineral belts": "सभी खनिज पट्टियों से दूरी",
        "Absence of transport links": "परिवहन सुविधाओं का अभाव",
        "Location far from raw materials": "कच्चे माल से दूर स्थान"
      },
      "explanation": "लौह अयस्क भारी होता है और इस्पात संयंत्रों को बड़ी मात्रा में चाहिए। भंडार के पास संयंत्र होने से ढुलाई की लागत कम हो सकती है।"
    },
    "pa": {
      "stem": "ਕਿਹੜੇ ਸਥਾਨਕ ਕਾਰਕ ਨਾਲ ਏਕੀਕ੍ਰਿਤ ਇਸਪਾਤ ਕਾਰਖ਼ਾਨੇ ਦੇ ਭਾਰੀ ਕੱਚੇ ਮਾਲ ਦੀ ਢੋਆ-ਢੁਆਈ ਦਾ ਖ਼ਰਚਾ ਸਿੱਧਾ ਘਟੇਗਾ?",
      "options": {
        "Proximity to major iron-ore deposits": "ਮੁੱਖ ਲੋਹ ਅਯਸਕ ਭੰਡਾਰਾਂ ਦੇ ਨੇੜੇ ਹੋਣਾ",
        "Distance from all mineral belts": "ਸਾਰੀਆਂ ਖਣਿਜ ਪੱਟੀਆਂ ਤੋਂ ਦੂਰੀ",
        "Absence of transport links": "ਆਵਾਜਾਈ ਦੀਆਂ ਸਹੂਲਤਾਂ ਦੀ ਘਾਟ",
        "Location far from raw materials": "ਕੱਚੇ ਮਾਲ ਤੋਂ ਦੂਰ ਥਾਂ"
      },
      "explanation": "ਲੋਹ ਅਯਸਕ ਭਾਰੀ ਹੁੰਦਾ ਹੈ ਅਤੇ ਸਟੀਲ ਪਲਾਂਟਾਂ ਨੂੰ ਵੱਡੀ ਮਾਤਰਾ ਵਿੱਚ ਚਾਹੀਦਾ ਹੈ। ਭੰਡਾਰ ਨੇੜੇ ਪਲਾਂਟ ਹੋਣ ਨਾਲ ਢੁਆਈ ਦਾ ਖ਼ਰਚ ਘਟ ਸਕਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q042": {
    "englishStem": "A region has iron ore but no nearby market; another has a large market but must import all ore. Which fact still gives the first region a raw-material advantage for primary steel?",
    "hi": {
      "stem": "एक क्षेत्र में लौह अयस्क है, लेकिन पास में बाजार नहीं है। दूसरे में बड़ा बाजार है, लेकिन सारा अयस्क बाहर से लाना होगा। प्राथमिक इस्पात उत्पादन में पहले क्षेत्र को कौन-सा कच्चे माल का लाभ है?",
      "options": {
        "Absence of consumers": "उपभोक्ताओं का अभाव",
        "Local access to bulky iron ore": "भारी लौह अयस्क की स्थानीय उपलब्धता",
        "Lack of power": "बिजली की कमी",
        "No transport requirement": "परिवहन की जरूरत नहीं"
      },
      "explanation": "प्राथमिक इस्पात उत्पादन में बड़ी मात्रा में लौह अयस्क चाहिए। स्थानीय अयस्क से लाभ होता है, और बिजली, कोयला, परिवहन तथा बाजार भी महत्त्वपूर्ण हैं।"
    },
    "pa": {
      "stem": "ਇੱਕ ਖੇਤਰ ਵਿੱਚ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਹੈ ਪਰ ਨੇੜੇ ਬਾਜ਼ਾਰ ਨਹੀਂ ਹੈ। ਦੂਜੇ ਵਿੱਚ ਵੱਡਾ ਬਾਜ਼ਾਰ ਹੈ ਪਰ ਸਾਰੀ ਕੱਚੀ ਧਾਤ ਬਾਹਰੋਂ ਲਿਆਉਣੀ ਪਵੇਗੀ। ਮੁੱਢਲੇ ਇਸਪਾਤ ਉਤਪਾਦਨ ਵਿੱਚ ਪਹਿਲੇ ਖੇਤਰ ਨੂੰ ਕੱਚੇ ਮਾਲ ਦਾ ਕਿਹੜਾ ਲਾਭ ਹੈ?",
      "options": {
        "Absence of consumers": "ਖਪਤਕਾਰਾਂ ਦੀ ਘਾਟ",
        "Local access to bulky iron ore": "ਭਾਰੀ ਲੋਹ ਅਯਸਕ ਦੀ ਸਥਾਨਕ ਉਪਲਬਧਤਾ",
        "Lack of power": "ਬਿਜਲੀ ਦੀ ਘਾਟ",
        "No transport requirement": "ਆਵਾਜਾਈ ਦੀ ਲੋੜ ਨਹੀਂ"
      },
      "explanation": "ਮੁੱਢਲੇ ਸਟੀਲ ਉਤਪਾਦਨ ਵਿੱਚ ਵੱਡੀ ਮਾਤਰਾ ਵਿੱਚ ਲੋਹ ਅਯਸਕ ਚਾਹੀਦਾ ਹੈ। ਸਥਾਨਕ ਅਯਸਕ ਨਾਲ ਲਾਭ ਹੁੰਦਾ ਹੈ ਅਤੇ ਬਿਜਲੀ, ਕੋਲਾ, ਆਵਾਜਾਈ ਤੇ ਬਾਜ਼ਾਰ ਵੀ ਮਹੱਤਵਪੂਰਨ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q043": {
    "englishStem": "Which sequence lists only major Indian iron-ore belts?",
    "hi": {
      "stem": "किस क्रम में केवल भारत की प्रमुख लौह अयस्क पट्टियाँ हैं?",
      "options": {
        "Koderma–Nellore; Jharia–Raniganj; Mumbai High–Assam; Neyveli–Khetri": "कोडरमा–नेल्लोर, झरिया–रानीगंज, मुंबई हाई–असम, नेवेली–खेतड़ी",
        "Odisha–Jharkhand; Durg–Bastar–Chandrapur; Ballari–Chitradurga; Maharashtra–Goa": "ओडिशा–झारखंड, दुर्ग–बस्तर–चंद्रपुर, बल्लारी–चित्रदुर्ग, महाराष्ट्र–गोवा",
        "Punjab–Haryana; Kerala–Tamil Nadu; Assam–Meghalaya; Delhi–NCR": "पंजाब–हरियाणा, केरल–तमिलनाडु, असम–मेघालय, दिल्ली–राष्ट्रीय राजधानी क्षेत्र",
        "Khetri–Singhbhum copper; Zawar zinc; Jharia coal; Digboi oil": "खेतड़ी–सिंहभूम का तांबा, जावर का जस्ता, झरिया का कोयला, डिगबोई का तेल"
      },
      "explanation": "प्रमुख पट्टियों में पूर्व की ओडिशा–झारखंड, मध्य की दुर्ग–बस्तर–चंद्रपुर, दक्षिण की कर्नाटक और पश्चिम की महाराष्ट्र–गोवा पट्टी शामिल हैं।"
    },
    "pa": {
      "stem": "ਕਿਹੜੇ ਕ੍ਰਮ ਵਿੱਚ ਸਿਰਫ਼ ਭਾਰਤ ਦੀਆਂ ਮੁੱਖ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੀਆਂ ਪੱਟੀਆਂ ਹਨ?",
      "options": {
        "Koderma–Nellore; Jharia–Raniganj; Mumbai High–Assam; Neyveli–Khetri": "ਕੋਡਰਮਾ–ਨੈੱਲੋਰ, ਝਰੀਆ–ਰਾਣੀਗੰਜ, ਮੁੰਬਈ ਹਾਈ–ਅਸਾਮ, ਨੇਵੇਲੀ–ਖੇਤੜੀ",
        "Odisha–Jharkhand; Durg–Bastar–Chandrapur; Ballari–Chitradurga; Maharashtra–Goa": "ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ, ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ, ਬੱਲਾਰੀ–ਚਿੱਤਰਦੁਰਗ, ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ",
        "Punjab–Haryana; Kerala–Tamil Nadu; Assam–Meghalaya; Delhi–NCR": "ਪੰਜਾਬ–ਹਰਿਆਣਾ, ਕੇਰਲ–ਤਾਮਿਲਨਾਡੂ, ਅਸਾਮ–ਮੇਘਾਲਿਆ, ਦਿੱਲੀ–ਕੌਮੀ ਰਾਜਧਾਨੀ ਖੇਤਰ",
        "Khetri–Singhbhum copper; Zawar zinc; Jharia coal; Digboi oil": "ਖੇਤੜੀ–ਸਿੰਘਭੂਮ ਦਾ ਤਾਂਬਾ, ਜ਼ਾਵਰ ਦਾ ਜ਼ਿੰਕ, ਝਰੀਆ ਦਾ ਕੋਲਾ, ਡਿਗਬੋਈ ਦਾ ਤੇਲ"
      },
      "explanation": "ਮੁੱਖ ਪੱਟੀਆਂ ਵਿੱਚ ਪੂਰਬ ਦੀ ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ, ਮੱਧ ਦੀ ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ, ਦੱਖਣ ਦੀ ਕਰਨਾਟਕ ਅਤੇ ਪੱਛਮ ਦੀ ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਪੱਟੀ ਸ਼ਾਮਲ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q044": {
    "englishStem": "Which iron-ore belt is correctly paired with its region?",
    "hi": {
      "stem": "लौह अयस्क पट्टी और क्षेत्र की कौन-सी जोड़ी सही है?",
      "options": {
        "Odisha–Jharkhand — western coast": "ओडिशा–झारखंड — पश्चिमी तट",
        "Maharashtra–Goa — eastern plateau only": "महाराष्ट्र–गोवा — पूर्वी पठार केवल",
        "Ballari–Chitradurga — Karnataka": "बल्लारी–चित्रदुर्ग — कर्नाटक",
        "Durg–Bastar–Chandrapur — Kerala": "दुर्ग–बस्तर–चंद्रपुर — केरल"
      },
      "explanation": "बल्लारी और चित्रदुर्ग कर्नाटक में हैं और दक्षिण भारत की प्रमुख लौह अयस्क पट्टी का भाग हैं।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੀ ਪੱਟੀ ਅਤੇ ਖੇਤਰ ਦੀ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Odisha–Jharkhand — western coast": "ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ — ਪੱਛਮੀ ਤਟ",
        "Maharashtra–Goa — eastern plateau only": "ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ — ਪੂਰਬੀ ਪਠਾਰ ਕੇਵਲ",
        "Ballari–Chitradurga — Karnataka": "ਬੱਲਾਰੀ–ਚਿੱਤਰਦੁਰਗ — ਕਰਨਾਟਕ",
        "Durg–Bastar–Chandrapur — Kerala": "ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ — ਕੇਰਲ"
      },
      "explanation": "ਬੱਲਾਰੀ ਅਤੇ ਚਿੱਤਰਦੁਰਗ ਕਰਨਾਟਕ ਵਿੱਚ ਹਨ ਅਤੇ ਦੱਖਣੀ ਭਾਰਤ ਦੀ ਮੁੱਖ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਦਾ ਹਿੱਸਾ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q045": {
    "englishStem": "Consider the statements: I. India's major iron-ore belts are spread across eastern, central, southern and western regions. II. All major belts lie in one state. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. भारत की प्रमुख लौह अयस्क पट्टियाँ पूर्वी, मध्य, दक्षिणी और पश्चिमी क्षेत्रों में फैली हैं। II. सभी प्रमुख पट्टियाँ एक ही राज्य में हैं। कौन-सा कथन सही है?",
      "options": {
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न तो I और न ही II सही है",
        "Only I is correct": "केवल I सही है"
      },
      "explanation": "भारत की लौह अयस्क पट्टियाँ कई राज्यों और भौतिक क्षेत्रों में फैली हैं। इसलिए केवल I सही है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਭਾਰਤ ਦੀਆਂ ਮੁੱਖ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੀਆਂ ਪੱਟੀਆਂ ਪੂਰਬੀ, ਮੱਧ, ਦੱਖਣੀ ਅਤੇ ਪੱਛਮੀ ਖੇਤਰਾਂ ਵਿੱਚ ਫੈਲੀਆਂ ਹਨ। II. ਸਾਰੀਆਂ ਮੁੱਖ ਪੱਟੀਆਂ ਇੱਕੋ ਸੂਬੇ ਵਿੱਚ ਹਨ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ",
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ"
      },
      "explanation": "ਭਾਰਤ ਦੀਆਂ ਲੋਹ ਅਯਸਕ ਪੱਟੀਆਂ ਕਈ ਸੂਬਿਆਂ ਅਤੇ ਭੌਤਿਕ ਖੇਤਰਾਂ ਵਿੱਚ ਫੈਲੀਆਂ ਹਨ। ਇਸ ਲਈ ਕੇਵਲ I ਸਹੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q046": {
    "englishStem": "Which location should NOT be placed on an iron-ore belt map?",
    "hi": {
      "stem": "किस स्थान को लौह अयस्क पट्टियों के मानचित्र पर नहीं दिखाना चाहिए?",
      "options": {
        "Digboi": "डिगबोई",
        "Bailadila": "बैलाडीला",
        "Ballari": "बल्लारी",
        "Keonjhar": "क्योंझर"
      },
      "explanation": "असम का डिगबोई पेट्रोलियम के लिए जाना जाता है। बैलाडीला, बल्लारी और क्योंझर लौह अयस्क के प्रमुख स्थान हैं।"
    },
    "pa": {
      "stem": "ਕਿਹੜੀ ਥਾਂ ਨੂੰ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੀਆਂ ਪੱਟੀਆਂ ਦੇ ਨਕਸ਼ੇ ਉੱਤੇ ਨਹੀਂ ਦਰਸਾਉਣਾ ਚਾਹੀਦਾ?",
      "options": {
        "Digboi": "ਡਿਗਬੋਈ",
        "Bailadila": "ਬੈਲਾਡੀਲਾ",
        "Ballari": "ਬੱਲਾਰੀ",
        "Keonjhar": "ਕਿਉਂਝਰ"
      },
      "explanation": "ਅਸਾਮ ਦਾ ਡਿਗਬੋਈ ਪੈਟਰੋਲੀਅਮ ਲਈ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ। ਬੈਲਾਡੀਲਾ, ਬੱਲਾਰੀ ਅਤੇ ਕਿਉਂਝਰ ਲੋਹ ਅਯਸਕ ਦੇ ਮੁੱਖ ਸਥਾਨ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q047": {
    "englishStem": "Which pair contains two iron-ore locations from different major belts?",
    "hi": {
      "stem": "कौन-सी जोड़ी अलग-अलग प्रमुख पट्टियों के दो लौह अयस्क क्षेत्रों को दर्शाती है?",
      "options": {
        "Digboi and Mumbai High": "डिगबोई और मुंबई हाई",
        "Bailadila and Keonjhar": "बैलाडीला और क्योंझर",
        "Koderma and Nellore": "कोडरमा और नेल्लोर",
        "Khetri and Zawar": "खेतड़ी और जावर"
      },
      "explanation": "बैलाडीला दुर्ग–बस्तर–चंद्रपुर पट्टी में है और क्योंझर ओडिशा–झारखंड पट्टी में है। दोनों लौह अयस्क क्षेत्र हैं।"
    },
    "pa": {
      "stem": "ਕਿਹੜੀ ਜੋੜੀ ਵੱਖ-ਵੱਖ ਮੁੱਖ ਪੱਟੀਆਂ ਦੇ ਦੋ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੇ ਖੇਤਰਾਂ ਨੂੰ ਦਰਸਾਉਂਦੀ ਹੈ?",
      "options": {
        "Digboi and Mumbai High": "ਡਿਗਬੋਈ ਅਤੇ ਮੁੰਬਈ ਹਾਈ",
        "Bailadila and Keonjhar": "ਬੈਲਾਡੀਲਾ ਅਤੇ ਕਿਉਂਝਰ",
        "Koderma and Nellore": "ਕੋਡਰਮਾ ਅਤੇ ਨੈੱਲੋਰ",
        "Khetri and Zawar": "ਖੇਤੜੀ ਅਤੇ ਜ਼ਾਵਰ"
      },
      "explanation": "ਬੈਲਾਡੀਲਾ ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ ਪੱਟੀ ਵਿੱਚ ਹੈ ਅਤੇ ਕਿਉਂਝਰ ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ ਪੱਟੀ ਵਿੱਚ ਹੈ। ਦੋਵੇਂ ਲੋਹ ਅਯਸਕ ਖੇਤਰ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q048": {
    "englishStem": "A map shows four clusters: Keonjhar, Bailadila, Ballari and Goa. What common resource connects all four?",
    "hi": {
      "stem": "क्योंझर, बैलाडीला, बल्लारी और गोवा के चार क्षेत्र किस साझा खनिज के लिए जाने जाते हैं?",
      "options": {
        "Petroleum": "पेट्रोलियम",
        "Mica": "अभ्रक",
        "Iron ore": "लौह अयस्क",
        "Gypsum": "जिप्सम"
      },
      "explanation": "दिए गए स्थान भारत के पूर्वी, मध्य, दक्षिणी और पश्चिमी लौह अयस्क क्षेत्रों की पहचान हैं।"
    },
    "pa": {
      "stem": "ਕਿਉਂਝਰ, ਬੈਲਾਡੀਲਾ, ਬੱਲਾਰੀ ਅਤੇ ਗੋਆ ਦੇ ਚਾਰ ਖੇਤਰ ਕਿਹੜੇ ਸਾਂਝੇ ਖਣਿਜ ਲਈ ਜਾਣੇ ਜਾਂਦੇ ਹਨ?",
      "options": {
        "Petroleum": "ਪੈਟਰੋਲਿਅਮ",
        "Mica": "ਅਭਰਕ",
        "Iron ore": "ਲੋਹ ਅਯਸਕ",
        "Gypsum": "ਜਿਪਸਮ"
      },
      "explanation": "ਦਿੱਤੇ ਸਥਾਨ ਭਾਰਤ ਦੇ ਪੂਰਬੀ, ਮੱਧ, ਦੱਖਣੀ ਅਤੇ ਪੱਛਮੀ ਲੋਹ ਅਯਸਕ ਖੇਤਰਾਂ ਦੀ ਪਛਾਣ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q049": {
    "englishStem": "Which statement correctly compares hematite and magnetite?",
    "hi": {
      "stem": "हेमेटाइट और मैग्नेटाइट की सही तुलना कौन-सा कथन करता है?",
      "options": {
        "Only magnetite contains iron": "केवल मैग्नेटाइट में लोहा है",
        "Hematite is non-metallic": "हेमेटाइट अधात्विक है",
        "Both are iron ores, while magnetite is strongly magnetic": "दोनों लौह अयस्क हैं और मैग्नेटाइट प्रबल चुंबकीय है",
        "Both are aluminium ores": "दोनों ऐलुमिनियम के अयस्क हैं"
      },
      "explanation": "हेमेटाइट और मैग्नेटाइट दोनों लौह अयस्क हैं। मैग्नेटाइट प्रबल चुंबकीय है और हेमेटाइट अक्सर लालिमा लिए होता है।"
    },
    "pa": {
      "stem": "ਹੇਮੈਟਾਈਟ ਅਤੇ ਮੈਗਨੇਟਾਈਟ ਦੀ ਸਹੀ ਤੁਲਨਾ ਕਿਹੜਾ ਕਥਨ ਕਰਦਾ ਹੈ?",
      "options": {
        "Only magnetite contains iron": "ਕੇਵਲ ਮੈਗਨੇਟਾਈਟ ਵਿੱਚ ਲੋਹਾ ਹੈ",
        "Hematite is non-metallic": "ਹੈਮਾਟਾਈਟ ਅਧਾਤੂ ਹੈ",
        "Both are iron ores, while magnetite is strongly magnetic": "ਦੋਵੇਂ ਲੋਹ ਅਯਸਕ ਹਨ ਅਤੇ ਮੈਗਨੇਟਾਈਟ ਵੱਧ ਚੁੰਬਕੀ ਹੈ",
        "Both are aluminium ores": "ਦੋਵੇਂ ਐਲੂਮੀਨੀਅਮ ਦੇ ਅਯਸਕ ਹਨ"
      },
      "explanation": "ਹੈਮਾਟਾਈਟ ਅਤੇ ਮੈਗਨੇਟਾਈਟ ਦੋਵੇਂ ਲੋਹ ਅਯਸਕ ਹਨ। ਮੈਗਨੇਟਾਈਟ ਵੱਧ ਚੁੰਬਕੀ ਹੈ ਅਤੇ ਹੈਮਾਟਾਈਟ ਦਾ ਰੰਗ ਅਕਸਰ ਲਾਲੀ ਵਾਲਾ ਹੁੰਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q050": {
    "englishStem": "Which location-resource pair is incorrect for Integrated iron ore comparison?",
    "hi": {
      "stem": "एकीकृत लौह अयस्क तुलना में कौन-सी स्थान-खनिज जोड़ी गलत है?",
      "options": {
        "Bailadila — iron ore": "बैलाडीला — लौह अयस्क",
        "Ballari — iron ore": "बल्लारी — लौह अयस्क",
        "Keonjhar — iron ore": "क्योंझर — लौह अयस्क",
        "Digboi — iron ore": "डिगबोई — लौह अयस्क"
      },
      "explanation": "डिगबोई असम का ऐतिहासिक पेट्रोलियम केंद्र है। बैलाडीला, बल्लारी और क्योंझर लौह अयस्क से जुड़े हैं।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦੇ ਸਮੁੱਚੇ ਅਧਿਐਨ ਵਿੱਚ ਕਿਹੜੀ ਥਾਂ-ਖਣਿਜ ਜੋੜੀ ਗ਼ਲਤ ਹੈ?",
      "options": {
        "Bailadila — iron ore": "ਬੈਲਾਡੀਲਾ — ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ",
        "Ballari — iron ore": "ਬੱਲਾਰੀ — ਲੋਹ ਅਯਸਕ",
        "Keonjhar — iron ore": "ਕਿਉਂਝਰ — ਲੋਹ ਅਯਸਕ",
        "Digboi — iron ore": "ਡਿਗਬੋਈ — ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ"
      },
      "explanation": "ਡਿਗਬੋਈ ਅਸਾਮ ਦਾ ਇਤਿਹਾਸਕ ਪੈਟਰੋਲੀਅਮ ਕੇਂਦਰ ਹੈ। ਬੈਲਾਡੀਲਾ, ਬੱਲਾਰੀ ਅਤੇ ਕਿਉਂਝਰ ਲੋਹ ਅਯਸਕ ਨਾਲ ਜੁੜੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q051": {
    "englishStem": "Consider the statements: I. Bailadila is in Chhattisgarh. II. Ballari is in Karnataka. III. Keonjhar is in Odisha. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. बैलाडीला छत्तीसगढ़ में है। II. बल्लारी कर्नाटक में है। III. क्योंझर ओडिशा में है। कौन-से कथन सही हैं?",
      "options": {
        "I, II and III": "I, II और III",
        "I and II only": "केवल I और II",
        "II and III only": "केवल II और III",
        "I and III only": "केवल I और III"
      },
      "explanation": "तीनों सही हैं: बैलाडीला छत्तीसगढ़, बल्लारी कर्नाटक और क्योंझर ओडिशा की अलग-अलग लौह अयस्क पट्टियों में हैं।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਬੈਲਾਡੀਲਾ ਛੱਤੀਸਗੜ੍ਹ ਵਿੱਚ ਹੈ। II. ਬੱਲਾਰੀ ਕਰਨਾਟਕ ਵਿੱਚ ਹੈ। III. ਕਿਉਂਝਰ ਓਡੀਸ਼ਾ ਵਿੱਚ ਹੈ। ਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?",
      "options": {
        "I, II and III": "I, II ਅਤੇ III",
        "I and II only": "ਕੇਵਲ I ਅਤੇ II",
        "II and III only": "ਕੇਵਲ II ਅਤੇ III",
        "I and III only": "ਕੇਵਲ I ਅਤੇ III"
      },
      "explanation": "ਤਿੰਨੇ ਸਹੀ ਹਨ: ਬੈਲਾਡੀਲਾ ਛੱਤੀਸਗੜ੍ਹ, ਬੱਲਾਰੀ ਕਰਨਾਟਕ ਅਤੇ ਕਿਉਂਝਰ ਓਡੀਸ਼ਾ ਦੀਆਂ ਵੱਖ-ਵੱਖ ਲੋਹ ਅਯਸਕ ਪੱਟੀਆਂ ਵਿੱਚ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q052": {
    "englishStem": "Which pair of belts lies respectively in eastern and western India?",
    "hi": {
      "stem": "कौन-सी दो लौह अयस्क पट्टियाँ क्रमशः पूर्वी और पश्चिमी भारत में हैं?",
      "options": {
        "Ballari–Chitradurga and Durg–Bastar–Chandrapur": "बल्लारी–चित्रदुर्ग और दुर्ग–बस्तर–चंद्रपुर",
        "Odisha–Jharkhand and Maharashtra–Goa": "ओडिशा–झारखंड और महाराष्ट्र–गोवा",
        "Maharashtra–Goa and Odisha–Jharkhand": "महाराष्ट्र–गोवा और ओडिशा–झारखंड",
        "Durg–Bastar–Chandrapur and Ballari–Chitradurga": "दुर्ग–बस्तर–चंद्रपुर और बल्लारी–चित्रदुर्ग"
      },
      "explanation": "ओडिशा–झारखंड पट्टी पूर्वी भारत में है और महाराष्ट्र–गोवा पट्टी पश्चिमी तट की ओर है।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੀਆਂ ਕਿਹੜੀਆਂ ਦੋ ਪੱਟੀਆਂ ਕ੍ਰਮਵਾਰ ਪੂਰਬੀ ਅਤੇ ਪੱਛਮੀ ਭਾਰਤ ਵਿੱਚ ਹਨ?",
      "options": {
        "Ballari–Chitradurga and Durg–Bastar–Chandrapur": "ਬੱਲਾਰੀ–ਚਿੱਤਰਦੁਰਗ ਅਤੇ ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ",
        "Odisha–Jharkhand and Maharashtra–Goa": "ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ ਅਤੇ ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ",
        "Maharashtra–Goa and Odisha–Jharkhand": "ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਅਤੇ ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ",
        "Durg–Bastar–Chandrapur and Ballari–Chitradurga": "ਦੁਰਗ–ਬਸਤਰ–ਚੰਦਰਪੁਰ ਅਤੇ ਬੱਲਾਰੀ–ਚਿੱਤਰਦੁਰਗ"
      },
      "explanation": "ਓਡੀਸ਼ਾ–ਝਾਰਖੰਡ ਪੱਟੀ ਪੂਰਬੀ ਭਾਰਤ ਵਿੱਚ ਹੈ ਅਤੇ ਮਹਾਰਾਸ਼ਟਰ–ਗੋਆ ਪੱਟੀ ਪੱਛਮੀ ਤੱਟ ਵੱਲ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q053": {
    "englishStem": "A question gives the clues 'high-grade ore, Bastar, Chhattisgarh'. Which location should be selected?",
    "hi": {
      "stem": "‘उच्च श्रेणी का अयस्क, बस्तर, छत्तीसगढ़’ से किस स्थान का संकेत मिलता है?",
      "options": {
        "Koderma": "कोडरमा",
        "Khetri": "खेतड़ी",
        "Bailadila": "बैलाडीला",
        "Nellore": "नेल्लोर"
      },
      "explanation": "बैलाडीला बस्तर में उच्च श्रेणी के लौह अयस्क का क्षेत्र है। कोडरमा और नेल्लोर अभ्रक तथा खेतड़ी तांबे से जुड़े हैं।"
    },
    "pa": {
      "stem": "‘ਉੱਚ ਦਰਜੇ ਦੀ ਕੱਚੀ ਧਾਤ, ਬਸਤਰ, ਛੱਤੀਸਗੜ੍ਹ’ ਤੋਂ ਕਿਹੜੀ ਥਾਂ ਦਾ ਸੰਕੇਤ ਮਿਲਦਾ ਹੈ?",
      "options": {
        "Koderma": "ਕੋਡਰਮਾ",
        "Khetri": "ਖੇਤੜੀ",
        "Bailadila": "ਬੈਲਾਡੀਲਾ",
        "Nellore": "ਨੈੱਲੋਰ"
      },
      "explanation": "ਬੈਲਾਡੀਲਾ ਬਸਤਰ ਵਿੱਚ ਉੱਚ ਦਰਜੇ ਦੇ ਲੋਹ ਅਯਸਕ ਦਾ ਖੇਤਰ ਹੈ। ਕੋਡਰਮਾ ਤੇ ਨੈੱਲੋਰ ਅਭਰਕ ਅਤੇ ਖੇਤੜੀ ਤਾਂਬੇ ਨਾਲ ਜੁੜੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q054": {
    "englishStem": "Which chain is geographically and economically correct for Integrated iron ore comparison?",
    "hi": {
      "stem": "लौह अयस्क के स्थान और आर्थिक उपयोग की कौन-सी शृंखला सही है?",
      "options": {
        "Koderma → iron ore → non-ferrous mineral → steel raw material": "कोडरमा → लौह अयस्क → अलौह खनिज → इस्पात का कच्चा माल",
        "Digboi → iron ore → ferrous mineral → aluminium raw material": "डिगबोई → लौह अयस्क → लौह खनिज → एल्यूमिनियम कच्चा माल",
        "Khetri → hematite → non-metallic mineral → cement raw material": "खेतड़ी → हेमेटाइट → अधात्विक खनिज → सीमेंट का कच्चा माल",
        "Keonjhar → iron ore → ferrous mineral → steel raw material": "क्योंझर → लौह अयस्क → लौह खनिज → इस्पात का कच्चा माल"
      },
      "explanation": "क्योंझर में लौह अयस्क मिलता है। यह लौह खनिज है और इस्पात के लिए लोहा देता है।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਦੀ ਥਾਂ ਅਤੇ ਆਰਥਿਕ ਵਰਤੋਂ ਦੀ ਕਿਹੜੀ ਲੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Koderma → iron ore → non-ferrous mineral → steel raw material": "ਕੋਡਰਮਾ → ਲੋਹ ਅਯਸਕ → ਅਲੋਹ ਖਣਿਜ → ਸਟੀਲ ਦਾ ਕੱਚਾ ਮਾਲ",
        "Digboi → iron ore → ferrous mineral → aluminium raw material": "ਡਿਗਬੋਈ → ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ → ਲੋਹ-ਧਾਤੂ ਖਣਿਜ → ਐਲੂਮੀਨੀਅਮ ਕੱਚਾ ਮਾਲ",
        "Khetri → hematite → non-metallic mineral → cement raw material": "ਖੇਤੜੀ → ਹੈਮਾਟਾਈਟ → ਅਧਾਤੂ ਖਣਿਜ → ਸੀਮਿੰਟ ਦਾ ਕੱਚਾ ਮਾਲ",
        "Keonjhar → iron ore → ferrous mineral → steel raw material": "ਕਿਉਂਝਰ → ਲੋਹ ਅਯਸਕ → ਲੋਹ ਖਣਿਜ → ਸਟੀਲ ਦਾ ਕੱਚਾ ਮਾਲ"
      },
      "explanation": "ਕਿਉਂਝਰ ਵਿੱਚ ਲੋਹ ਅਯਸਕ ਮਿਲਦਾ ਹੈ। ਇਹ ਲੋਹ ਖਣਿਜ ਹੈ ਅਤੇ ਸਟੀਲ ਲਈ ਲੋਹਾ ਦਿੰਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q055": {
    "englishStem": "Noamundi, an important iron-ore mining centre, is located in which state?",
    "hi": {
      "stem": "लौह अयस्क खनन का प्रमुख केंद्र नोआमुंडी किस राज्य में है?",
      "options": {
        "Odisha": "ओडिशा",
        "Chhattisgarh": "छत्तीसगढ़",
        "Jharkhand": "झारखंड",
        "Karnataka": "कर्नाटक"
      },
      "explanation": "नोआमुंडी झारखंड के पश्चिमी सिंहभूम जिले में है और सिंहभूम लौह अयस्क क्षेत्र से जुड़ा है।"
    },
    "pa": {
      "stem": "ਲੋਹੇ ਦੀਆਂ ਖਾਣਾਂ ਦਾ ਮੁੱਖ ਕੇਂਦਰ ਨੋਆਮੁੰਡੀ ਕਿਹੜੇ ਸੂਬੇ ਵਿੱਚ ਹੈ?",
      "options": {
        "Odisha": "ਓਡੀਸ਼ਾ",
        "Chhattisgarh": "ਛੱਤੀਸਗੜ੍ਹ",
        "Jharkhand": "ਝਾਰਖੰਡ",
        "Karnataka": "ਕਰਨਾਟਕ"
      },
      "explanation": "ਨੋਆਮੁੰਡੀ ਝਾਰਖੰਡ ਦੇ ਪੱਛਮੀ ਸਿੰਘਭੂਮ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਹੈ ਅਤੇ ਸਿੰਘਭੂਮ ਲੋਹ ਅਯਸਕ ਖੇਤਰ ਨਾਲ ਜੁੜਿਆ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q056": {
    "englishStem": "Which mineral is most strongly linked with Noamundi in Indian geography?",
    "hi": {
      "stem": "भारतीय भूगोल में नोआमुंडी का संबंध मुख्यतः किस खनिज से है?",
      "options": {
        "Bauxite": "बॉक्साइट",
        "Mica": "अभ्रक",
        "Gypsum": "जिप्सम",
        "Iron ore": "लौह अयस्क"
      },
      "explanation": "नोआमुंडी झारखंड की सिंहभूम पट्टी का प्रमुख लौह अयस्क खनन केंद्र है।"
    },
    "pa": {
      "stem": "ਭਾਰਤੀ ਭੂਗੋਲ ਵਿੱਚ ਨੋਆਮੁੰਡੀ ਦਾ ਸਬੰਧ ਮੁੱਖ ਤੌਰ ’ਤੇ ਕਿਹੜੇ ਖਣਿਜ ਨਾਲ ਹੈ?",
      "options": {
        "Bauxite": "ਬਾਕਸਾਈਟ",
        "Mica": "ਅਭਰਕ",
        "Gypsum": "ਜਿਪਸਮ",
        "Iron ore": "ਲੋਹ ਅਯਸਕ"
      },
      "explanation": "ਨੋਆਮੁੰਡੀ ਝਾਰਖੰਡ ਦੀ ਸਿੰਘਭੂਮ ਪੱਟੀ ਦਾ ਮੁੱਖ ਲੋਹ ਅਯਸਕ ਖਣਨ ਕੇਂਦਰ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q057": {
    "englishStem": "Consider the statements: I. Noamundi lies in Jharkhand. II. It forms part of the Singhbhum iron-ore region. Which is correct?",
    "hi": {
      "stem": "कथन पढ़िए: I. नोआमुंडी झारखंड में है। II. यह सिंहभूम लौह अयस्क क्षेत्र का भाग है। कौन-सा कथन सही है?",
      "options": {
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "दोनों कथन सही हैं। नोआमुंडी पश्चिमी सिंहभूम जिले में है और सिंहभूम लौह अयस्क पट्टी का भाग है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਪੜ੍ਹੋ: I. ਨੋਆਮੁੰਡੀ ਝਾਰਖੰਡ ਵਿੱਚ ਹੈ। II. ਇਹ ਸਿੰਘਭੂਮ ਦੀ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੇ ਖੇਤਰ ਦਾ ਹਿੱਸਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      "options": {
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ। ਨੋਆਮੁੰਡੀ ਪੱਛਮੀ ਸਿੰਘਭੂਮ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਹੈ ਅਤੇ ਸਿੰਘਭੂਮ ਲੋਹ ਅਯਸਕ ਪੱਟੀ ਦਾ ਹਿੱਸਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP002-Q058": {
    "englishStem": "Which pair is correctly matched in Noamundi and Singhbhum iron-ore geography?",
    "hi": {
      "stem": "नोआमुंडी और सिंहभूम के लौह अयस्क क्षेत्र से संबंधित कौन-सी जोड़ी सही है?",
      "options": {
        "Noamundi — petroleum": "नोआमुंडी — पेट्रोलियम",
        "Noamundi — iron ore": "नोआमुंडी — लौह अयस्क",
        "Noamundi — mica": "नोआमुंडी — अभ्रक",
        "Noamundi — gypsum": "नोआमुंडी — जिप्सम"
      },
      "explanation": "नोआमुंडी झारखंड का लौह अयस्क केंद्र है। पेट्रोलियम, अभ्रक और जिप्सम के प्रमुख क्षेत्र अलग हैं।"
    },
    "pa": {
      "stem": "ਨੋਆਮੁੰਡੀ ਅਤੇ ਸਿੰਘਭੂਮ ਦੀ ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ ਵਾਲੇ ਖੇਤਰ ਨਾਲ ਸੰਬੰਧਿਤ ਕਿਹੜੀ ਜੋੜੀ ਸਹੀ ਹੈ?",
      "options": {
        "Noamundi — petroleum": "ਨੋਆਮੁੰਡੀ — ਪੈਟਰੋਲੀਅਮ",
        "Noamundi — iron ore": "ਨੋਆਮੁੰਡੀ — ਲੋਹ ਅਯਸਕ",
        "Noamundi — mica": "ਨੋਆਮੁੰਡੀ — ਅਭਰਕ",
        "Noamundi — gypsum": "ਨੋਆਮੁੰਡੀ — ਜਿਪਸਮ"
      },
      "explanation": "ਨੋਆਮੁੰਡੀ ਝਾਰਖੰਡ ਦਾ ਲੋਹ ਅਯਸਕ ਕੇਂਦਰ ਹੈ। ਪੈਟਰੋਲੀਅਮ, ਅਭਰਕ ਅਤੇ ਜਿਪਸਮ ਦੇ ਮੁੱਖ ਖੇਤਰ ਵੱਖ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q059": {
    "englishStem": "A mineral map marks Noamundi and adjoining Singhbhum. Which resource should be identified first?",
    "hi": {
      "stem": "नोआमुंडी और आसपास के सिंहभूम को दर्शाने वाला मानचित्र मुख्यतः किस खनिज का है?",
      "options": {
        "Lignite": "लिग्नाइट",
        "Natural gas": "प्राकृतिक गैस",
        "Iron ore": "लौह अयस्क",
        "Rock phosphate": "शैल फॉस्फेट"
      },
      "explanation": "नोआमुंडी और सिंहभूम पूर्वी भारत के लौह अयस्क क्षेत्र की पहचान हैं।"
    },
    "pa": {
      "stem": "ਨੋਆਮੁੰਡੀ ਅਤੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਸਿੰਘਭੂਮ ਨੂੰ ਦਰਸਾਉਂਦਾ ਨਕਸ਼ਾ ਮੁੱਖ ਤੌਰ ’ਤੇ ਕਿਹੜੇ ਖਣਿਜ ਦਾ ਹੈ?",
      "options": {
        "Lignite": "ਲਿਗਨਾਈਟ",
        "Natural gas": "ਕੁਦਰਤੀ ਗੈਸ",
        "Iron ore": "ਲੋਹ ਅਯਸਕ",
        "Rock phosphate": "ਚੱਟਾਨੀ ਫਾਸਫੇਟ"
      },
      "explanation": "ਨੋਆਮੁੰਡੀ ਅਤੇ ਸਿੰਘਭੂਮ ਪੂਰਬੀ ਭਾਰਤ ਦੇ ਲੋਹ ਅਯਸਕ ਖੇਤਰ ਦੀ ਪਛਾਣ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP002-Q060": {
    "englishStem": "Which comparison is correct for Noamundi and Singhbhum iron-ore geography?",
    "hi": {
      "stem": "नोआमुंडी और सिंहभूम की कौन-सी तुलना सही है?",
      "options": {
        "Both are in Karnataka": "दोनों कर्नाटक में हैं",
        "Noamundi is in Goa and Bailadila in Odisha": "नोआमुंडी गोवा में और बैलाडीला ओडिशा में है",
        "Both are petroleum fields": "दोनों पेट्रोलियम क्षेत्र हैं",
        "Noamundi is in Jharkhand, while Bailadila is in Chhattisgarh": "नोआमुंडी झारखंड और बैलाडीला छत्तीसगढ़ में है"
      },
      "explanation": "नोआमुंडी झारखंड के सिंहभूम में और बैलाडीला छत्तीसगढ़ के बस्तर में है। दोनों अलग लौह अयस्क पट्टियों के खनन क्षेत्र हैं।"
    },
    "pa": {
      "stem": "ਨੋਆਮੁੰਡੀ ਅਤੇ ਸਿੰਘਭੂਮ ਦੀ ਕਿਹੜੀ ਤੁਲਨਾ ਸਹੀ ਹੈ?",
      "options": {
        "Both are in Karnataka": "ਦੋਵੇਂ ਕਰਨਾਟਕ ਵਿੱਚ ਹਨ",
        "Noamundi is in Goa and Bailadila in Odisha": "ਨੋਆਮੁੰਡੀ ਗੋਆ ਵਿੱਚ ਅਤੇ ਬੈਲਾਡੀਲਾ ਓਡੀਸ਼ਾ ਵਿੱਚ ਹੈ",
        "Both are petroleum fields": "ਦੋਵੇਂ ਪੈਟਰੋਲੀਅਮ ਖੇਤਰ ਹਨ",
        "Noamundi is in Jharkhand, while Bailadila is in Chhattisgarh": "ਨੋਆਮੁੰਡੀ ਝਾਰਖੰਡ ਅਤੇ ਬੈਲਾਡੀਲਾ ਛੱਤੀਸਗੜ੍ਹ ਵਿੱਚ ਹੈ"
      },
      "explanation": "ਨੋਆਮੁੰਡੀ ਝਾਰਖੰਡ ਦੇ ਸਿੰਘਭੂਮ ਵਿੱਚ ਅਤੇ ਬੈਲਾਡੀਲਾ ਛੱਤੀਸਗੜ੍ਹ ਦੇ ਬਸਤਰ ਵਿੱਚ ਹੈ। ਦੋਵੇਂ ਵੱਖਰੀਆਂ ਲੋਹ ਅਯਸਕ ਪੱਟੀਆਂ ਦੇ ਖਣਨ ਖੇਤਰ ਹਨ।"
    }
  }
};
