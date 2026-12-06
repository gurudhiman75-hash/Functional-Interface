import type { ReviewedGeoQuestionV1 } from "../geo-native-corrections-v1";

export const GEO_MIN_NATIVE_CP008_V1: Readonly<Record<string, ReviewedGeoQuestionV1>> = {
  "GEO-MIN-001-CP008-Q001": {
    "englishStem": "Coal-based thermal power stations convert which form of energy first?",
    "hi": {
      "stem": "कोयला आधारित ताप विद्युत संयंत्र सबसे पहले किस प्रकार की ऊर्जा का रूपांतरण करते हैं?",
      "options": {
        "Chemical energy of fuel into heat": "ईंधन की रासायनिक ऊर्जा को ऊष्मा में",
        "Solar radiation directly into electricity": "सौर विकिरण को सीधे बिजली में",
        "Wind energy into heat": "पवन ऊर्जा को ऊष्मा में",
        "Tidal energy into coal": "ज्वारीय ऊर्जा में कोयला"
      },
      "explanation": "कोयला जलने पर उसकी रासायनिक ऊर्जा पहले ऊष्मा में बदलती है। इससे बनी भाप टरबाइन चलाती है।"
    },
    "pa": {
      "stem": "ਕੋਲੇ ਨਾਲ ਚੱਲਣ ਵਾਲੇ ਤਾਪ ਬਿਜਲੀ ਘਰ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸ ਕਿਸਮ ਦੀ ਊਰਜਾ ਨੂੰ ਬਦਲਦੇ ਹਨ?",
      "options": {
        "Chemical energy of fuel into heat": "ਬਾਲਣ ਦੀ ਰਸਾਇਣਕ ਊਰਜਾ ਨੂੰ ਤਾਪ ਵਿੱਚ",
        "Solar radiation directly into electricity": "ਸੂਰਜੀ ਕਿਰਨਾਂ ਨੂੰ ਸਿੱਧਾ ਬਿਜਲੀ ਵਿੱਚ",
        "Wind energy into heat": "ਹਵਾ ਦੀ ਊਰਜਾ ਨੂੰ ਤਾਪ ਵਿੱਚ",
        "Tidal energy into coal": "ਜਵਾਰੀ ਊਰਜਾ ਵਿੱਚ ਕੋਇਲਾ"
      },
      "explanation": "ਕੋਇਲਾ ਬਲਣ ਵੇਲੇ ਉਸ ਦੀ ਰਸਾਇਣਕ ਊਰਜਾ ਪਹਿਲਾਂ ਤਾਪ ਵਿੱਚ ਬਦਲਦੀ ਹੈ। ਇਸ ਨਾਲ ਬਣੀ ਭਾਫ਼ ਟਰਬਾਈਨ ਚਲਾਉਂਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q002": {
    "englishStem": "Why are many large thermal stations located near coalfields?",
    "hi": {
      "stem": "कई बड़े ताप विद्युत संयंत्र कोयला क्षेत्रों के पास क्यों लगाए जाते हैं?",
      "options": {
        "Coal can only burn underground": "कोयला केवल जमीन के नीचे जल सकता है",
        "Coal is bulky and costly to transport in large quantities": "बड़ी मात्रा में भारी कोयला ढोना महँगा है",
        "Electricity cannot be transmitted": "बिजली दूर तक नहीं भेजी जा सकती",
        "Thermal plants require sea coasts only": "ताप विद्युत संयंत्रों को केवल समुद्री तट चाहिए"
      },
      "explanation": "बड़े बिजलीघरों को लगातार बड़ी मात्रा में कोयला चाहिए। खदान के पास होने से ढुलाई का खर्च कम होता है।"
    },
    "pa": {
      "stem": "ਕਈ ਵੱਡੇ ਤਾਪ ਬਿਜਲੀ ਘਰ ਕੋਲਾ ਖੇਤਰਾਂ ਨੇੜੇ ਕਿਉਂ ਲਗਾਏ ਜਾਂਦੇ ਹਨ?",
      "options": {
        "Coal can only burn underground": "ਕੋਇਲਾ ਸਿਰਫ਼ ਜ਼ਮੀਨ ਹੇਠ ਬਲ ਸਕਦਾ ਹੈ",
        "Coal is bulky and costly to transport in large quantities": "ਵੱਡੀ ਮਾਤਰਾ ਵਿੱਚ ਭਾਰਾ ਕੋਇਲਾ ਢੋਣਾ ਮਹਿੰਗਾ ਹੈ",
        "Electricity cannot be transmitted": "ਬਿਜਲੀ ਦੂਰ ਤੱਕ ਨਹੀਂ ਭੇਜੀ ਜਾ ਸਕਦੀ",
        "Thermal plants require sea coasts only": "ਤਾਪ ਬਿਜਲੀ ਘਰਾਂ ਲਈ ਸਿਰਫ਼ ਸਮੁੰਦਰੀ ਤੱਟ ਚਾਹੀਦਾ ਹੈ"
      },
      "explanation": "ਵੱਡੇ ਬਿਜਲੀ ਘਰਾਂ ਨੂੰ ਲਗਾਤਾਰ ਵੱਡੀ ਮਾਤਰਾ ਵਿੱਚ ਕੋਇਲਾ ਚਾਹੀਦਾ ਹੈ। ਖਾਣ ਨੇੜੇ ਹੋਵੇ ਤਾਂ ਢੋਆ-ਢੁਆਈ ਦਾ ਖ਼ਰਚ ਘਟਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q003": {
    "englishStem": "Consider the statements: I. Thermal power can use coal or lignite. II. Mine-mouth location can reduce fuel transport. Which is correct?",
    "hi": {
      "stem": "कथनों पर विचार करें: I. ताप विद्युत के लिए कोयला या लिग्नाइट इस्तेमाल हो सकता है। II. खदान के पास संयंत्र लगाने से ईंधन की ढुलाई घट सकती है। कौन-सा सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "दोनों कथन सही हैं। कोयला और लिग्नाइट ताप विद्युत के ईंधन हैं और खदान के पास संयंत्र लगाने से ढुलाई घट सकती है।"
    },
    "pa": {
      "stem": "ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ: I. ਤਾਪ ਬਿਜਲੀ ਲਈ ਕੋਲਾ ਜਾਂ ਲਿਗਨਾਈਟ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ। II. ਖਾਣ ਨੇੜੇ ਬਿਜਲੀ ਘਰ ਲਗਾਉਣ ਨਾਲ ਬਾਲਣ ਦੀ ਢੋਆ-ਢੁਆਈ ਘਟ ਸਕਦੀ ਹੈ। ਕਿਹੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ। ਕੋਇਲਾ ਤੇ ਲਿਗਨਾਈਟ ਤਾਪ ਬਿਜਲੀ ਦੇ ਬਾਲਣ ਹਨ ਅਤੇ ਖਾਣ ਨੇੜੇ ਬਿਜਲੀ ਘਰ ਬਣਾਉਣ ਨਾਲ ਢੋਆ-ਢੁਆਈ ਘਟ ਸਕਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q004": {
    "englishStem": "Which pair is correctly matched in Thermal power and fuel-location logic?",
    "hi": {
      "stem": "ताप विद्युत और ईंधन के निकट संयंत्र लगाने के संबंध में कौन-सा युग्म सही है?",
      "options": {
        "Hydel power — coal combustion": "जलविद्युत — कोयले का दहन",
        "Thermal power — river-head energy only": "ताप विद्युत — केवल नदी के जलस्तर के अंतर की ऊर्जा",
        "Hydel power — petroleum refining": "जलविद्युत — पेट्रोलियम शोधन",
        "Thermal power — combustion of fuel": "ताप विद्युत — ईंधन का दहन"
      },
      "explanation": "ताप विद्युत संयंत्र ईंधन जलाकर ऊष्मा पैदा करते हैं। इसी ऊष्मा से बनी भाप टरबाइन चलाती है।"
    },
    "pa": {
      "stem": "ਤਾਪ ਬਿਜਲੀ ਅਤੇ ਬਾਲਣ ਦੇ ਨੇੜੇ ਬਿਜਲੀ ਘਰ ਲਗਾਉਣ ਦੇ ਸਬੰਧ ਵਿੱਚ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Hydel power — coal combustion": "ਪਣ-ਬਿਜਲੀ — ਕੋਇਲਾ ਬਾਲਣਾ",
        "Thermal power — river-head energy only": "ਤਾਪ ਬਿਜਲੀ — ਸਿਰਫ਼ ਦਰਿਆ ਦੇ ਪਾਣੀ ਦੀ ਉਚਾਈ ਦੇ ਫ਼ਰਕ ਦੀ ਊਰਜਾ",
        "Hydel power — petroleum refining": "ਜਲ-ਬਿਜਲੀ — ਪੈਟਰੋਲਿਅਮ ਸ਼ੋਧਨ",
        "Thermal power — combustion of fuel": "ਤਾਪ ਬਿਜਲੀ — ਬਾਲਣ ਸਾੜਨਾ"
      },
      "explanation": "ਤਾਪ ਬਿਜਲੀ ਘਰ ਬਾਲਣ ਸਾੜ ਕੇ ਤਾਪ ਪੈਦਾ ਕਰਦੇ ਹਨ। ਇਸ ਤਾਪ ਨਾਲ ਬਣੀ ਭਾਫ਼ ਟਰਬਾਈਨ ਚਲਾਉਂਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q005": {
    "englishStem": "A power plant is supplied continuously by conveyor from a nearby open-cast coal mine. What location type is this?",
    "hi": {
      "stem": "एक खुली कोयला खदान से पास के विद्युत संयंत्र को कन्वेयर से लगातार ईंधन मिलता है। ऐसे संयंत्र की अवस्थिति को क्या कहेंगे?",
      "options": {
        "Mine-mouth thermal plant": "खदान के पास का ताप विद्युत संयंत्र",
        "Offshore wind farm": "समुद्र में पवन ऊर्जा संयंत्र",
        "Run-of-river hydro plant": "नदी के प्राकृतिक बहाव पर आधारित जलविद्युत संयंत्र",
        "Nuclear fuel mine": "परमाणु ईंधन की खदान"
      },
      "explanation": "खदान के पास लगे ताप विद्युत संयंत्र को बेल्ट से सीधे कोयला मिल सकता है।"
    },
    "pa": {
      "stem": "ਇੱਕ ਖੁੱਲ੍ਹੀ ਕੋਲਾ ਖਾਣ ਤੋਂ ਨੇੜਲੇ ਬਿਜਲੀ ਘਰ ਨੂੰ ਕਨਵੇਅਰ ਰਾਹੀਂ ਲਗਾਤਾਰ ਬਾਲਣ ਮਿਲਦਾ ਹੈ। ਅਜਿਹੇ ਬਿਜਲੀ ਘਰ ਦੀ ਸਥਿਤੀ ਨੂੰ ਕੀ ਕਹਾਂਗੇ?",
      "options": {
        "Mine-mouth thermal plant": "ਖਾਣ ਕੋਲ ਬਣਿਆ ਤਾਪ ਬਿਜਲੀ ਘਰ",
        "Offshore wind farm": "ਸਮੁੰਦਰ ਵਿੱਚ ਪੌਣ ਊਰਜਾ ਕੇਂਦਰ",
        "Run-of-river hydro plant": "ਦਰਿਆ ਦੇ ਕੁਦਰਤੀ ਵਹਾਅ ਨਾਲ ਚੱਲਣ ਵਾਲਾ ਪਣ-ਬਿਜਲੀ ਘਰ",
        "Nuclear fuel mine": "ਪਰਮਾਣੂ ਬਾਲਣ ਦੀ ਖਾਣ"
      },
      "explanation": "ਖਾਣ ਕੋਲ ਬਣੇ ਤਾਪ ਬਿਜਲੀ ਘਰ ਨੂੰ ਬੈਲਟ ਰਾਹੀਂ ਸਿੱਧਾ ਕੋਇਲਾ ਮਿਲ ਸਕਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q006": {
    "englishStem": "Which factor most directly links coal geography with thermal-power geography?",
    "hi": {
      "stem": "कौन-सा कारक कोयले के क्षेत्रों और ताप विद्युत संयंत्रों की अवस्थिति को सीधे जोड़ता है?",
      "options": {
        "Need for mica sheets": "अभ्रक की चादरों की जरूरत",
        "Bulk fuel supply": "बड़ी मात्रा में ईंधन की आपूर्ति",
        "Need for beach sand": "तटीय रेत की जरूरत",
        "Need for rock phosphate": "रॉक फॉस्फेट की जरूरत"
      },
      "explanation": "कोयला आधारित संयंत्रों को बड़ी मात्रा में ईंधन की नियमित आपूर्ति चाहिए। इससे उनकी जगह का कोयला क्षेत्रों से गहरा संबंध होता है।"
    },
    "pa": {
      "stem": "ਕਿਹੜਾ ਕਾਰਕ ਕੋਲਾ ਖੇਤਰਾਂ ਅਤੇ ਤਾਪ ਬਿਜਲੀ ਘਰਾਂ ਦੀ ਸਥਿਤੀ ਨੂੰ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਜੋੜਦਾ ਹੈ?",
      "options": {
        "Need for mica sheets": "ਅਭਰਕ ਦੀਆਂ ਪਰਤਾਂ ਦੀ ਲੋੜ",
        "Bulk fuel supply": "ਵੱਡੀ ਮਾਤਰਾ ਵਿੱਚ ਬਾਲਣ ਦੀ ਸਪਲਾਈ",
        "Need for beach sand": "ਤੱਟੀ ਰੇਤ ਦੀ ਲੋੜ",
        "Need for rock phosphate": "ਰਾਕ ਫਾਸਫੇਟ ਦੀ ਲੋੜ"
      },
      "explanation": "ਕੋਇਲੇ ਨਾਲ ਚੱਲਦੇ ਬਿਜਲੀ ਘਰਾਂ ਨੂੰ ਬਾਲਣ ਦੀ ਵੱਡੀ ਅਤੇ ਨਿਯਮਤ ਸਪਲਾਈ ਚਾਹੀਦੀ ਹੈ। ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀ ਥਾਂ ਕੋਇਲਾ ਖੇਤਰਾਂ ਨਾਲ ਜੁੜੀ ਹੁੰਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q007": {
    "englishStem": "Singrauli is especially known for the combination of coal mining and what activity?",
    "hi": {
      "stem": "सिंगरौली कोयला खनन के साथ किस गतिविधि के लिए विशेष रूप से जाना जाता है?",
      "options": {
        "Marine salt production": "समुद्री नमक का उत्पादन",
        "Tea cultivation": "चाय खेती",
        "Thermal power generation": "ताप विद्युत उत्पादन",
        "Mica cutting": "अभ्रक की कटाई"
      },
      "explanation": "सिंगरौली के कोयले का इस्तेमाल पास के बड़े ताप विद्युत संयंत्रों में होता है।"
    },
    "pa": {
      "stem": "ਸਿੰਗਰੌਲੀ ਕੋਲਾ ਖਣਨ ਦੇ ਨਾਲ ਕਿਸ ਕੰਮ ਲਈ ਖ਼ਾਸ ਤੌਰ 'ਤੇ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ?",
      "options": {
        "Marine salt production": "ਸਮੁੰਦਰੀ ਲੂਣ ਬਣਾਉਣਾ",
        "Tea cultivation": "ਚਾਹ ਕਾਸ਼ਤ",
        "Thermal power generation": "ਤਾਪ ਬਿਜਲੀ ਪੈਦਾ ਕਰਨਾ",
        "Mica cutting": "ਅਭਰਕ ਦੀ ਕਟਾਈ"
      },
      "explanation": "ਸਿੰਗਰੌਲੀ ਦਾ ਕੋਇਲਾ ਨੇੜਲੇ ਵੱਡੇ ਤਾਪ ਬਿਜਲੀ ਘਰਾਂ ਵਿੱਚ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q008": {
    "englishStem": "Which two states share the Singrauli coal-power region?",
    "hi": {
      "stem": "सिंगरौली का कोयला और विद्युत उत्पादन क्षेत्र किन दो राज्यों में फैला है?",
      "options": {
        "Odisha and Jharkhand": "ओडिशा और झारखंड",
        "Tamil Nadu and Kerala": "तमिलनाडु और केरल",
        "Gujarat and Rajasthan": "गुजरात और राजस्थान",
        "Madhya Pradesh and Uttar Pradesh": "मध्य प्रदेश और उत्तर प्रदेश"
      },
      "explanation": "सिंगरौली का कोयला और बिजली उत्पादन क्षेत्र मध्य प्रदेश तथा उत्तर प्रदेश की सीमा के दोनों ओर है।"
    },
    "pa": {
      "stem": "ਸਿੰਗਰੌਲੀ ਦਾ ਕੋਲਾ ਅਤੇ ਬਿਜਲੀ ਉਤਪਾਦਨ ਖੇਤਰ ਕਿਹੜੇ ਦੋ ਰਾਜਾਂ ਵਿੱਚ ਫੈਲਿਆ ਹੈ?",
      "options": {
        "Odisha and Jharkhand": "ਓਡੀਸ਼ਾ ਅਤੇ ਝਾਰਖੰਡ",
        "Tamil Nadu and Kerala": "ਤਾਮਿਲਨਾਡੂ ਅਤੇ ਕੇਰਲ",
        "Gujarat and Rajasthan": "ਗੁਜਰਾਤ ਅਤੇ ਰਾਜਸਥਾਨ",
        "Madhya Pradesh and Uttar Pradesh": "ਮੱਧ ਪ੍ਰਦੇਸ਼ ਅਤੇ ਉੱਤਰ ਪ੍ਰਦੇਸ਼"
      },
      "explanation": "ਸਿੰਗਰੌਲੀ ਦਾ ਕੋਇਲਾ ਤੇ ਬਿਜਲੀ ਉਤਪਾਦਨ ਖੇਤਰ ਮੱਧ ਪ੍ਰਦੇਸ਼ ਅਤੇ ਉੱਤਰ ਪ੍ਰਦੇਸ਼ ਦੀ ਹੱਦ ਦੇ ਦੋਵਾਂ ਪਾਸਿਆਂ ਵੱਲ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q009": {
    "englishStem": "Consider the statements: I. Singrauli is a coalfield. II. It also contains major thermal stations. Which is correct?",
    "hi": {
      "stem": "कथनों पर विचार करें: I. सिंगरौली एक कोयला क्षेत्र है। II. यहाँ बड़े ताप विद्युत संयंत्र भी हैं। कौन-सा सही है?",
      "options": {
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "दोनों कथन सही हैं। सिंगरौली में कोयले की खदानें और बड़े ताप विद्युत संयंत्र हैं।"
    },
    "pa": {
      "stem": "ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ: I. ਸਿੰਗਰੌਲੀ ਇੱਕ ਕੋਲਾ ਖੇਤਰ ਹੈ। II. ਇੱਥੇ ਵੱਡੇ ਤਾਪ ਬਿਜਲੀ ਘਰ ਵੀ ਹਨ। ਕਿਹੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ। ਸਿੰਗਰੌਲੀ ਵਿੱਚ ਕੋਇਲੇ ਦੀਆਂ ਖਾਣਾਂ ਅਤੇ ਵੱਡੇ ਤਾਪ ਬਿਜਲੀ ਘਰ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP008-Q010": {
    "englishStem": "Which pair is correctly matched in Singrauli thermal-power complex?",
    "hi": {
      "stem": "सिंगरौली ताप विद्युत परिसर में कौन-सा युग्म सही है?",
      "options": {
        "Singrauli — offshore oil": "सिंगरौली — समुद्र में तेल",
        "Singrauli — coal-based power": "सिंगरौली — कोयले से बिजली",
        "Singrauli — mica belt": "सिंगरौली — अभ्रक पट्टी",
        "Singrauli — marine salt": "सिंगरौली — समुद्री नमक"
      },
      "explanation": "सिंगरौली में स्थानीय कोयले पर आधारित बड़े बिजलीघर हैं।"
    },
    "pa": {
      "stem": "ਸਿੰਗਰੌਲੀ ਤਾਪ ਬਿਜਲੀ ਖੇਤਰ ਵਿੱਚ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Singrauli — offshore oil": "ਸਿੰਗਰੌਲੀ — ਸਮੁੰਦਰ ਵਿੱਚ ਤੇਲ",
        "Singrauli — coal-based power": "ਸਿੰਗਰੌਲੀ — ਕੋਇਲੇ ਤੋਂ ਬਿਜਲੀ",
        "Singrauli — mica belt": "ਸਿੰਗਰੌਲੀ — ਅਭਰਕ ਪੱਟੀ",
        "Singrauli — marine salt": "ਸਿੰਗਰੌਲੀ — ਸਮੁੰਦਰੀ ਲੂਣ"
      },
      "explanation": "ਸਿੰਗਰੌਲੀ ਵਿੱਚ ਸਥਾਨਕ ਕੋਇਲੇ ਨਾਲ ਚੱਲਣ ਵਾਲੇ ਵੱਡੇ ਬਿਜਲੀ ਘਰ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP008-Q011": {
    "englishStem": "A map marks a major coal-power cluster near the Madhya Pradesh–Uttar Pradesh border. Which region is indicated?",
    "hi": {
      "stem": "मानचित्र में मध्य प्रदेश और उत्तर प्रदेश की सीमा के पास एक बड़ा कोयला-विद्युत केंद्र दिखता है। यह कौन-सा क्षेत्र है?",
      "options": {
        "Neyveli": "नेवेली",
        "Raniganj": "रानीगंज",
        "Singrauli": "सिंगरौली",
        "Digboi": "डिगबोई"
      },
      "explanation": "मध्य प्रदेश और उत्तर प्रदेश की सीमा के पास सिंगरौली का प्रमुख कोयला और ताप विद्युत क्षेत्र है।"
    },
    "pa": {
      "stem": "ਨਕਸ਼ੇ ਵਿੱਚ ਮੱਧ ਪ੍ਰਦੇਸ਼ ਅਤੇ ਉੱਤਰ ਪ੍ਰਦੇਸ਼ ਦੀ ਸਰਹੱਦ ਨੇੜੇ ਇੱਕ ਵੱਡਾ ਕੋਲਾ ਅਤੇ ਬਿਜਲੀ ਕੇਂਦਰ ਦਿਖਦਾ ਹੈ। ਇਹ ਕਿਹੜਾ ਖੇਤਰ ਹੈ?",
      "options": {
        "Neyveli": "ਨੇਵੈਲੀ",
        "Raniganj": "ਰਾਨੀਗੰਜ",
        "Singrauli": "ਸਿੰਗਰੌਲੀ",
        "Digboi": "ਡਿਗਬੋਈ"
      },
      "explanation": "ਮੱਧ ਪ੍ਰਦੇਸ਼ ਅਤੇ ਉੱਤਰ ਪ੍ਰਦੇਸ਼ ਦੀ ਹੱਦ ਨੇੜੇ ਸਿੰਗਰੌਲੀ ਦਾ ਮੁੱਖ ਕੋਇਲਾ ਅਤੇ ਤਾਪ ਬਿਜਲੀ ਖੇਤਰ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q012": {
    "englishStem": "Why is Singrauli a good example of resource-based power-plant location?",
    "hi": {
      "stem": "संसाधन के आधार पर विद्युत संयंत्र लगाने का सिंगरौली अच्छा उदाहरण क्यों है?",
      "options": {
        "The region lacks coal": "इस क्षेत्र में कोयला नहीं है",
        "The plants rely only on imported gas": "ये संयंत्र केवल आयातित गैस पर निर्भर हैं",
        "Hydropower requires no river there": "वहाँ जलविद्युत के लिए नदी की जरूरत नहीं है",
        "Large thermal stations developed beside abundant coal deposits": "कोयले के बड़े भंडारों के पास बड़े ताप विद्युत संयंत्र विकसित हुए"
      },
      "explanation": "सिंगरौली में बड़े ताप विद्युत संयंत्र प्रचुर कोयले की खदानों के पास बने, जिससे उन्हें ईंधन आसानी से मिलता है।"
    },
    "pa": {
      "stem": "ਸਰੋਤ ਦੀ ਉਪਲਬਧਤਾ ਮੁਤਾਬਕ ਬਿਜਲੀ ਘਰ ਲਗਾਉਣ ਦੀ ਸਿੰਗਰੌਲੀ ਚੰਗੀ ਉਦਾਹਰਨ ਕਿਉਂ ਹੈ?",
      "options": {
        "The region lacks coal": "ਇਸ ਇਲਾਕੇ ਵਿੱਚ ਕੋਇਲਾ ਨਹੀਂ ਹੈ",
        "The plants rely only on imported gas": "ਇਹ ਬਿਜਲੀ ਘਰ ਸਿਰਫ਼ ਦਰਾਮਦ ਕੀਤੀ ਗੈਸ ਉੱਤੇ ਨਿਰਭਰ ਹਨ",
        "Hydropower requires no river there": "ਉੱਥੇ ਪਣ-ਬਿਜਲੀ ਲਈ ਦਰਿਆ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ",
        "Large thermal stations developed beside abundant coal deposits": "ਕੋਇਲੇ ਦੇ ਵੱਡੇ ਭੰਡਾਰਾਂ ਨੇੜੇ ਵੱਡੇ ਤਾਪ ਬਿਜਲੀ ਘਰ ਬਣੇ"
      },
      "explanation": "ਸਿੰਗਰੌਲੀ ਵਿੱਚ ਵੱਡੇ ਤਾਪ ਬਿਜਲੀ ਘਰ ਕੋਇਲੇ ਦੀਆਂ ਖਾਣਾਂ ਦੇ ਨੇੜੇ ਬਣੇ ਹਨ, ਜਿਸ ਨਾਲ ਉਨ੍ਹਾਂ ਨੂੰ ਬਾਲਣ ਸੌਖਿਆਂ ਮਿਲਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q013": {
    "englishStem": "Korba, a major thermal-power centre, is located in which state?",
    "hi": {
      "stem": "ताप विद्युत का प्रमुख केंद्र कोरबा किस राज्य में है?",
      "options": {
        "Chhattisgarh": "छत्तीसगढ़",
        "Assam": "असम",
        "Rajasthan": "राजस्थान",
        "Tamil Nadu": "तमिलनाडु"
      },
      "explanation": "कोरबा छत्तीसगढ़ का प्रमुख ताप विद्युत केंद्र है।"
    },
    "pa": {
      "stem": "ਤਾਪ ਬਿਜਲੀ ਦਾ ਮੁੱਖ ਕੇਂਦਰ ਕੋਰਬਾ ਕਿਹੜੇ ਸੂਬੇ ਵਿੱਚ ਹੈ?",
      "options": {
        "Chhattisgarh": "ਛੱਤੀਸਗੜ੍ਹ",
        "Assam": "ਅਸਾਮ",
        "Rajasthan": "ਰਾਜਸਥਾਨ",
        "Tamil Nadu": "ਤਾਮਿਲਨਾਡੂ"
      },
      "explanation": "ਕੋਰਬਾ ਛੱਤੀਸਗੜ੍ਹ ਦਾ ਮੁੱਖ ਤਾਪ ਬਿਜਲੀ ਕੇਂਦਰ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q014": {
    "englishStem": "Which fuel provides the main resource base for Korba's large thermal stations?",
    "hi": {
      "stem": "कोरबा के बड़े ताप विद्युत संयंत्रों का मुख्य स्थानीय ईंधन क्या है?",
      "options": {
        "Uranium": "यूरेनियम",
        "Coal": "कोयला",
        "Natural gas only": "प्राकृतिक गैस केवल",
        "Mica": "अभ्रक"
      },
      "explanation": "कोरबा के बड़े ताप विद्युत संयंत्रों का मुख्य ईंधन स्थानीय खदानों से मिलने वाला कोयला है।"
    },
    "pa": {
      "stem": "ਕੋਰਬਾ ਦੇ ਵੱਡੇ ਤਾਪ ਬਿਜਲੀ ਘਰਾਂ ਦਾ ਮੁੱਖ ਸਥਾਨਕ ਬਾਲਣ ਕੀ ਹੈ?",
      "options": {
        "Uranium": "ਯੂਰੇਨੀਅਮ",
        "Coal": "ਕੋਇਲਾ",
        "Natural gas only": "ਕੁਦਰਤੀ ਗੈਸ ਕੇਵਲ",
        "Mica": "ਅਭਰਕ"
      },
      "explanation": "ਕੋਰਬਾ ਦੇ ਵੱਡੇ ਤਾਪ ਬਿਜਲੀ ਘਰਾਂ ਦਾ ਮੁੱਖ ਬਾਲਣ ਸਥਾਨਕ ਖਾਣਾਂ ਵਿੱਚੋਂ ਮਿਲਣ ਵਾਲਾ ਕੋਇਲਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q015": {
    "englishStem": "Consider the statements: I. Korba is a coalfield. II. Korba is also a thermal-power centre. Which is correct?",
    "hi": {
      "stem": "कथनों पर विचार करें: I. कोरबा एक कोयला क्षेत्र है। II. कोरबा ताप विद्युत का केंद्र भी है। कौन-सा सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "दोनों कथन सही हैं। कोरबा में कोयला खनन के साथ ताप विद्युत उत्पादन भी होता है।"
    },
    "pa": {
      "stem": "ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ: I. ਕੋਰਬਾ ਇੱਕ ਕੋਲਾ ਖੇਤਰ ਹੈ। II. ਕੋਰਬਾ ਤਾਪ ਬਿਜਲੀ ਦਾ ਕੇਂਦਰ ਵੀ ਹੈ। ਕਿਹੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ। ਕੋਰਬਾ ਵਿੱਚ ਕੋਇਲਾ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਤਾਪ ਬਿਜਲੀ ਵੀ ਬਣਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q016": {
    "englishStem": "Which pair is correctly matched in Korba thermal-power region?",
    "hi": {
      "stem": "कोरबा ताप विद्युत क्षेत्र में कौन-सा युग्म सही है?",
      "options": {
        "Korba — Assam petroleum": "कोरबा — असम पेट्रोलियम",
        "Korba — Tamil Nadu lignite": "कोरबा — तमिलनाडु लिग्नाइट",
        "Korba — Rajasthan gypsum": "कोरबा — राजस्थान जिप्सम",
        "Korba — Chhattisgarh thermal power": "कोरबा — छत्तीसगढ़ ताप विद्युत"
      },
      "explanation": "कोरबा छत्तीसगढ़ में कोयले पर आधारित ताप विद्युत का प्रमुख क्षेत्र है।"
    },
    "pa": {
      "stem": "ਕੋਰਬਾ ਤਾਪ ਬਿਜਲੀ ਖੇਤਰ ਵਿੱਚ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Korba — Assam petroleum": "ਕੋਰਬਾ — ਅਸਾਮ ਪੈਟਰੋਲਿਅਮ",
        "Korba — Tamil Nadu lignite": "ਕੋਰਬਾ — ਤਾਮਿਲਨਾਡੂ ਲਿਗਨਾਈਟ",
        "Korba — Rajasthan gypsum": "ਕੋਰਬਾ — ਰਾਜਸਥਾਨ ਜਿਪਸਮ",
        "Korba — Chhattisgarh thermal power": "ਕੋਰਬਾ — ਛੱਤੀਸਗੜ੍ਹ ਤਾਪ ਬਿਜਲੀ"
      },
      "explanation": "ਕੋਰਬਾ ਛੱਤੀਸਗੜ੍ਹ ਵਿੱਚ ਕੋਇਲੇ ਨਾਲ ਬਣਦੀ ਤਾਪ ਬਿਜਲੀ ਦਾ ਮੁੱਖ ਖੇਤਰ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q017": {
    "englishStem": "Which comparison is correct for Korba thermal-power region?",
    "hi": {
      "stem": "कोरबा ताप विद्युत क्षेत्र के बारे में कौन-सी तुलना सही है?",
      "options": {
        "Korba is in Chhattisgarh, while Talcher is in Odisha": "कोरबा छत्तीसगढ़ में और तालचेर ओडिशा में है",
        "Both are in Assam": "दोनों असम में हैं",
        "Korba is in Odisha and Talcher in Chhattisgarh": "कोरबा ओडिशा में और तालचेर छत्तीसगढ़ में है",
        "Both are nuclear-only centres": "दोनों केवल परमाणु ऊर्जा केंद्र हैं"
      },
      "explanation": "कोरबा छत्तीसगढ़ में है और तालचेर ओडिशा में है। दोनों का संबंध कोयले और ताप विद्युत से है।"
    },
    "pa": {
      "stem": "ਕੋਰਬਾ ਤਾਪ ਬਿਜਲੀ ਖੇਤਰ ਬਾਰੇ ਕਿਹੜੀ ਤੁਲਨਾ ਸਹੀ ਹੈ?",
      "options": {
        "Korba is in Chhattisgarh, while Talcher is in Odisha": "ਕੋਰਬਾ ਛੱਤੀਸਗੜ੍ਹ ਵਿੱਚ ਅਤੇ ਤਾਲਚੇਰ ਓਡੀਸ਼ਾ ਵਿੱਚ ਹੈ",
        "Both are in Assam": "ਦੋਵੇਂ ਅਸਾਮ ਵਿੱਚ ਹਨ",
        "Korba is in Odisha and Talcher in Chhattisgarh": "ਕੋਰਬਾ ਓਡੀਸ਼ਾ ਵਿੱਚ ਅਤੇ ਤਾਲਚੇਰ ਛੱਤੀਸਗੜ੍ਹ ਵਿੱਚ ਹੈ",
        "Both are nuclear-only centres": "ਦੋਵੇਂ ਸਿਰਫ਼ ਪਰਮਾਣੂ ਊਰਜਾ ਕੇਂਦਰ ਹਨ"
      },
      "explanation": "ਕੋਰਬਾ ਛੱਤੀਸਗੜ੍ਹ ਵਿੱਚ ਅਤੇ ਤਾਲਚੇਰ ਓਡੀਸ਼ਾ ਵਿੱਚ ਹੈ। ਦੋਵਾਂ ਦਾ ਸਬੰਧ ਕੋਇਲੇ ਅਤੇ ਤਾਪ ਬਿਜਲੀ ਨਾਲ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q018": {
    "englishStem": "A district has coal mines, large thermal stations and heavy industry. Which place is a strong example?",
    "hi": {
      "stem": "एक जिले में कोयला खदानें, बड़े ताप विद्युत संयंत्र और भारी उद्योग हैं। इसका अच्छा उदाहरण कौन-सा स्थान है?",
      "options": {
        "Koderma": "कोडरमा",
        "Korba": "कोरबा",
        "Panna": "पन्ना",
        "Sambhar": "सांभर"
      },
      "explanation": "कोरबा में स्थानीय कोयला खदानों के पास बड़े ताप विद्युत संयंत्र और भारी उद्योग हैं।"
    },
    "pa": {
      "stem": "ਇੱਕ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਕੋਲਾ ਖਾਣਾਂ, ਵੱਡੇ ਤਾਪ ਬਿਜਲੀ ਘਰ ਅਤੇ ਭਾਰੀ ਉਦਯੋਗ ਹਨ। ਇਸ ਦੀ ਚੰਗੀ ਉਦਾਹਰਨ ਕਿਹੜੀ ਥਾਂ ਹੈ?",
      "options": {
        "Koderma": "ਕੋਡਰਮਾ",
        "Korba": "ਕੋਰਬਾ",
        "Panna": "ਪੰਨਾ",
        "Sambhar": "ਸਾਂਭਰ"
      },
      "explanation": "ਕੋਰਬਾ ਵਿੱਚ ਸਥਾਨਕ ਕੋਇਲਾ ਖਾਣਾਂ ਨੇੜੇ ਵੱਡੇ ਤਾਪ ਬਿਜਲੀ ਘਰ ਅਤੇ ਭਾਰੀ ਉਦਯੋਗ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP008-Q019": {
    "englishStem": "Talcher thermal-power region is located in which state?",
    "hi": {
      "stem": "तालचेर का ताप विद्युत क्षेत्र किस राज्य में है?",
      "options": {
        "Odisha": "ओडिशा",
        "Jharkhand": "झारखंड",
        "Gujarat": "गुजरात",
        "Tamil Nadu": "तमिलनाडु"
      },
      "explanation": "तालचेर ताप विद्युत क्षेत्र ओडिशा में है।"
    },
    "pa": {
      "stem": "ਤਾਲਚੇਰ ਦਾ ਤਾਪ ਬਿਜਲੀ ਖੇਤਰ ਕਿਹੜੇ ਸੂਬੇ ਵਿੱਚ ਹੈ?",
      "options": {
        "Odisha": "ਓਡੀਸ਼ਾ",
        "Jharkhand": "ਝਾਰਖੰਡ",
        "Gujarat": "ਗੁਜਰਾਤ",
        "Tamil Nadu": "ਤਾਮਿਲਨਾਡੂ"
      },
      "explanation": "ਤਾਲਚੇਰ ਦਾ ਤਾਪ ਬਿਜਲੀ ਖੇਤਰ ਓਡੀਸ਼ਾ ਵਿੱਚ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q020": {
    "englishStem": "Which fuel is the principal local resource behind Talcher's thermal-power development?",
    "hi": {
      "stem": "तालचेर के ताप विद्युत विकास के पीछे मुख्य स्थानीय ईंधन कौन-सा है?",
      "options": {
        "Lignite only": "लिग्नाइट केवल",
        "Coal": "कोयला",
        "Uranium": "यूरेनियम",
        "Natural gas only": "प्राकृतिक गैस केवल"
      },
      "explanation": "तालचेर की स्थानीय खदानें ताप विद्युत संयंत्रों को कोयला देती हैं।"
    },
    "pa": {
      "stem": "ਤਾਲਚੇਰ ਦੇ ਤਾਪ ਬਿਜਲੀ ਵਿਕਾਸ ਪਿੱਛੇ ਮੁੱਖ ਸਥਾਨਕ ਬਾਲਣ ਕਿਹੜਾ ਹੈ?",
      "options": {
        "Lignite only": "ਲਿਗਨਾਈਟ ਕੇਵਲ",
        "Coal": "ਕੋਇਲਾ",
        "Uranium": "ਯੂਰੇਨੀਅਮ",
        "Natural gas only": "ਕੁਦਰਤੀ ਗੈਸ ਕੇਵਲ"
      },
      "explanation": "ਤਾਲਚੇਰ ਦੀਆਂ ਸਥਾਨਕ ਖਾਣਾਂ ਤਾਪ ਬਿਜਲੀ ਘਰਾਂ ਨੂੰ ਕੋਇਲਾ ਦਿੰਦੀਆਂ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP008-Q021": {
    "englishStem": "Consider the statements: I. Talcher is in Odisha. II. It is part of a major coal-power complex. Which is correct?",
    "hi": {
      "stem": "कथनों पर विचार करें: I. तालचेर ओडिशा में है। II. यह बड़े कोयला-विद्युत क्षेत्र का हिस्सा है। कौन-सा सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "दोनों कथन सही हैं। ओडिशा का तालचेर बड़ा कोयला और ताप विद्युत क्षेत्र है।"
    },
    "pa": {
      "stem": "ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ: I. ਤਾਲਚੇਰ ਓਡੀਸ਼ਾ ਵਿੱਚ ਹੈ। II. ਇਹ ਵੱਡੇ ਕੋਲਾ ਅਤੇ ਬਿਜਲੀ ਖੇਤਰ ਦਾ ਹਿੱਸਾ ਹੈ। ਕਿਹੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ। ਓਡੀਸ਼ਾ ਦਾ ਤਾਲਚੇਰ ਵੱਡਾ ਕੋਇਲਾ ਅਤੇ ਤਾਪ ਬਿਜਲੀ ਖੇਤਰ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q022": {
    "englishStem": "Which pair is correctly matched in Talcher coal-power region?",
    "hi": {
      "stem": "तालचेर कोयला-विद्युत क्षेत्र में कौन-सा युग्म सही है?",
      "options": {
        "Talcher — Assam oil": "तालचेर — असम का तेल",
        "Talcher — Rajasthan lead-zinc": "तालचेर — राजस्थान सीसा-जस्ता",
        "Talcher — Kerala beach sand": "तालचेर — केरल की तटीय रेत",
        "Talcher — Odisha coal and power": "तालचेर — ओडिशा कोयला और बिजली"
      },
      "explanation": "तालचेर ओडिशा में कोयला खनन और उससे बिजली उत्पादन के लिए जाना जाता है।"
    },
    "pa": {
      "stem": "ਤਾਲਚੇਰ ਕੋਲਾ ਅਤੇ ਬਿਜਲੀ ਖੇਤਰ ਵਿੱਚ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Talcher — Assam oil": "ਤਾਲਚੇਰ — ਅਸਾਮ ਦਾ ਤੇਲ",
        "Talcher — Rajasthan lead-zinc": "ਤਾਲਚੇਰ — ਰਾਜਸਥਾਨ ਸੀਸਾ-ਜ਼ਿੰਕ",
        "Talcher — Kerala beach sand": "ਤਾਲਚੇਰ — ਕੇਰਲ ਦੀ ਤੱਟੀ ਰੇਤ",
        "Talcher — Odisha coal and power": "ਤਾਲਚੇਰ — ਓਡੀਸ਼ਾ ਕੋਇਲਾ ਅਤੇ ਬਿਜਲੀ"
      },
      "explanation": "ਤਾਲਚੇਰ ਓਡੀਸ਼ਾ ਵਿੱਚ ਕੋਇਲਾ ਕੱਢਣ ਅਤੇ ਉਸ ਤੋਂ ਬਿਜਲੀ ਬਣਾਉਣ ਲਈ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q023": {
    "englishStem": "Which state is identified by the clues 'Talcher, Ib Valley, coal and large thermal generation'?",
    "hi": {
      "stem": "'तालचेर, इब घाटी, कोयला और बड़े पैमाने पर ताप विद्युत उत्पादन'—ये संकेत किस राज्य की पहचान कराते हैं?",
      "options": {
        "Odisha": "ओडिशा",
        "Punjab": "पंजाब",
        "Kerala": "केरल",
        "Goa": "गोवा"
      },
      "explanation": "तालचेर और ईब घाटी दोनों ओडिशा के कोयला क्षेत्र हैं। तालचेर ताप विद्युत का भी प्रमुख केंद्र है।"
    },
    "pa": {
      "stem": "'ਤਾਲਚੇਰ, ਇਬ ਘਾਟੀ, ਕੋਲਾ ਅਤੇ ਵੱਡੇ ਪੱਧਰ 'ਤੇ ਤਾਪ ਬਿਜਲੀ ਉਤਪਾਦਨ'—ਇਹ ਸੰਕੇਤ ਕਿਸ ਰਾਜ ਦੀ ਪਛਾਣ ਕਰਾਉਂਦੇ ਹਨ?",
      "options": {
        "Odisha": "ਓਡੀਸ਼ਾ",
        "Punjab": "ਪੰਜਾਬ",
        "Kerala": "ਕੇਰਲ",
        "Goa": "ਗੋਆ"
      },
      "explanation": "ਤਾਲਚੇਰ ਅਤੇ ਈਬ ਘਾਟੀ ਦੋਵੇਂ ਓਡੀਸ਼ਾ ਦੇ ਕੋਇਲਾ ਖੇਤਰ ਹਨ। ਤਾਲਚੇਰ ਤਾਪ ਬਿਜਲੀ ਦਾ ਮੁੱਖ ਕੇਂਦਰ ਵੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q024": {
    "englishStem": "Why are Talcher's coal resources important beyond mining alone?",
    "hi": {
      "stem": "तालचेर का कोयला केवल खनन के लिए ही नहीं, और किसलिए महत्त्वपूर्ण है?",
      "options": {
        "They are used only for jewellery": "उनका उपयोग केवल आभूषणों के लिए होता है",
        "They support thermal power and mineral-based industry": "वे ताप विद्युत और खनिज आधारित उद्योगों को सहारा देते हैं",
        "They are the state's main fertilizer mineral": "वे राज्य के मुख्य उर्वरक खनिज हैं",
        "They form beach placers": "वे तटीय प्लेसर बनाते हैं"
      },
      "explanation": "तालचेर का कोयला ताप विद्युत और खनिज आधारित उद्योगों को ईंधन देता है।"
    },
    "pa": {
      "stem": "ਤਾਲਚੇਰ ਦਾ ਕੋਲਾ ਸਿਰਫ਼ ਖਣਨ ਲਈ ਹੀ ਨਹੀਂ, ਹੋਰ ਕਿਸ ਲਈ ਮਹੱਤਵਪੂਰਨ ਹੈ?",
      "options": {
        "They are used only for jewellery": "ਉਹ ਸਿਰਫ਼ ਗਹਿਣਿਆਂ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਹਨ",
        "They support thermal power and mineral-based industry": "ਉਹ ਤਾਪ ਬਿਜਲੀ ਅਤੇ ਖਣਿਜਾਂ ਉੱਤੇ ਚੱਲਦੇ ਉਦਯੋਗਾਂ ਦੇ ਕੰਮ ਆਉਂਦੇ ਹਨ",
        "They are the state's main fertilizer mineral": "ਉਹ ਸੂਬੇ ਦੇ ਮੁੱਖ ਖਾਦ ਵਾਲੇ ਖਣਿਜ ਹਨ",
        "They form beach placers": "ਉਹ ਤੱਟੀ ਪਲੇਸਰ ਬਣਾਉਂਦੇ ਹਨ"
      },
      "explanation": "ਤਾਲਚੇਰ ਦਾ ਕੋਇਲਾ ਤਾਪ ਬਿਜਲੀ ਅਤੇ ਖਣਿਜਾਂ ਉੱਤੇ ਨਿਰਭਰ ਉਦਯੋਗਾਂ ਨੂੰ ਬਾਲਣ ਦਿੰਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q025": {
    "englishStem": "Hydroelectric power uses the energy of what?",
    "hi": {
      "stem": "जलविद्युत किसकी ऊर्जा का उपयोग करता है?",
      "options": {
        "Burning coal": "कोयले का दहन",
        "Flowing or falling water": "बहता या गिरता पानी",
        "Uranium fission": "यूरेनियम का विखंडन",
        "Natural gas combustion": "प्राकृतिक गैस का दहन"
      },
      "explanation": "जलविद्युत में बहता या नीचे गिरता पानी टरबाइन चलाता है।"
    },
    "pa": {
      "stem": "ਪਣ ਬਿਜਲੀ ਕਿਸ ਦੀ ਊਰਜਾ ਵਰਤਦੀ ਹੈ?",
      "options": {
        "Burning coal": "ਕੋਇਲਾ ਬਾਲਣਾ",
        "Flowing or falling water": "ਵਗਦਾ ਜਾਂ ਡਿੱਗਦਾ ਪਾਣੀ",
        "Uranium fission": "ਯੂਰੇਨੀਅਮ ਦੇ ਪਰਮਾਣੂ ਦਾ ਟੁੱਟਣਾ",
        "Natural gas combustion": "ਕੁਦਰਤੀ ਗੈਸ ਸਾੜਨਾ"
      },
      "explanation": "ਪਣ-ਬਿਜਲੀ ਵਿੱਚ ਵਗਦਾ ਜਾਂ ਹੇਠਾਂ ਡਿੱਗਦਾ ਪਾਣੀ ਟਰਬਾਈਨ ਚਲਾਉਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q026": {
    "englishStem": "Which physical factor is especially favourable for hydropower generation?",
    "hi": {
      "stem": "जलविद्युत उत्पादन के लिए कौन-सी भौतिक परिस्थिति विशेष रूप से अनुकूल है?",
      "options": {
        "Flat dry desert without rivers": "नदियों के बिना समतल सूखा रेगिस्तान",
        "Absence of relief": "भूमि की ऊँचाई में कोई अंतर नहीं",
        "Large water discharge with significant elevation difference": "पानी का अधिक बहाव और ऊँचाई में बड़ा अंतर",
        "No water storage or flow": "पानी का न भंडारण, न बहाव"
      },
      "explanation": "पानी का अधिक बहाव और ऊँचाई का बड़ा अंतर मिलकर जलविद्युत की क्षमता बढ़ाते हैं।"
    },
    "pa": {
      "stem": "ਪਣ ਬਿਜਲੀ ਉਤਪਾਦਨ ਲਈ ਕਿਹੜੀ ਕੁਦਰਤੀ ਸਥਿਤੀ ਖ਼ਾਸ ਤੌਰ 'ਤੇ ਅਨੁਕੂਲ ਹੈ?",
      "options": {
        "Flat dry desert without rivers": "ਬਿਨਾਂ ਦਰਿਆਵਾਂ ਵਾਲਾ ਪੱਧਰਾ ਸੁੱਕਾ ਮਾਰੂਥਲ",
        "Absence of relief": "ਜ਼ਮੀਨ ਦੀ ਉਚਾਈ ਵਿੱਚ ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ",
        "Large water discharge with significant elevation difference": "ਪਾਣੀ ਦਾ ਵੱਧ ਵਹਾਅ ਅਤੇ ਉਚਾਈ ਵਿੱਚ ਵੱਡਾ ਫ਼ਰਕ",
        "No water storage or flow": "ਨਾ ਪਾਣੀ ਦਾ ਭੰਡਾਰ, ਨਾ ਵਹਾਅ"
      },
      "explanation": "ਪਾਣੀ ਦਾ ਵੱਧ ਵਹਾਅ ਅਤੇ ਉਚਾਈ ਦਾ ਵੱਡਾ ਫ਼ਰਕ ਮਿਲ ਕੇ ਪਣ-ਬਿਜਲੀ ਪੈਦਾ ਕਰਨ ਦੀ ਸਮਰੱਥਾ ਵਧਾਉਂਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP008-Q027": {
    "englishStem": "Consider the statements: I. Hydropower is renewable. II. It depends on river flow and relief. Which is correct?",
    "hi": {
      "stem": "कथनों पर विचार करें: I. जलविद्युत नवीकरणीय है। II. यह नदी के प्रवाह और ऊँचाई के अंतर पर निर्भर करती है। कौन-सा सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न तो I और न ही II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं"
      },
      "explanation": "दोनों कथन सही हैं। जल चक्र से पानी की पूर्ति होती रहती है और उत्पादन बहाव व ऊँचाई के अंतर पर निर्भर करता है।"
    },
    "pa": {
      "stem": "ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ: I. ਪਣ ਬਿਜਲੀ ਨਵਿਆਉਣਯੋਗ ਹੈ। II. ਇਹ ਦਰਿਆ ਦੇ ਵਹਾਅ ਅਤੇ ਉਚਾਈ ਦੇ ਫ਼ਰਕ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ। ਕਿਹੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ"
      },
      "explanation": "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ। ਜਲ ਚੱਕਰ ਨਾਲ ਪਾਣੀ ਮੁੜ ਮਿਲਦਾ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਉਤਪਾਦਨ ਵਹਾਅ ਤੇ ਉਚਾਈ ਦੇ ਫ਼ਰਕ ਉੱਤੇ ਨਿਰਭਰ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q028": {
    "englishStem": "Which pair is correctly matched in Hydropower principle and location?",
    "hi": {
      "stem": "जलविद्युत के सिद्धांत और अवस्थिति में कौन-सा युग्म सही है?",
      "options": {
        "Hydropower — hydraulic head": "जलविद्युत — जलस्तरों की ऊँचाई का अंतर",
        "Thermal power — hydraulic head only": "ताप विद्युत — केवल जलस्तरों की ऊँचाई का अंतर",
        "Hydropower — coking coal": "जलविद्युत — कोकिंग कोयला",
        "Hydropower — uranium fuel": "जलविद्युत — यूरेनियम ईंधन"
      },
      "explanation": "जलविद्युत के लिए हाइड्रॉलिक हेड यानी पानी के ऊपरी और निचले स्तर की ऊँचाई का अंतर महत्वपूर्ण है।"
    },
    "pa": {
      "stem": "ਪਣ ਬਿਜਲੀ ਦੇ ਸਿਧਾਂਤ ਅਤੇ ਸਥਿਤੀ ਵਿੱਚ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Hydropower — hydraulic head": "ਪਣ-ਬਿਜਲੀ — ਪਾਣੀ ਦੇ ਪੱਧਰਾਂ ਦੀ ਉਚਾਈ ਦਾ ਫ਼ਰਕ",
        "Thermal power — hydraulic head only": "ਤਾਪ ਬਿਜਲੀ — ਸਿਰਫ਼ ਪਾਣੀ ਦੇ ਪੱਧਰਾਂ ਦੀ ਉਚਾਈ ਦਾ ਫ਼ਰਕ",
        "Hydropower — coking coal": "ਪਣ-ਬਿਜਲੀ — ਕੋਕਿੰਗ ਕੋਇਲਾ",
        "Hydropower — uranium fuel": "ਪਣ-ਬਿਜਲੀ — ਯੂਰੇਨੀਅਮ ਬਾਲਣ"
      },
      "explanation": "ਪਣ-ਬਿਜਲੀ ਲਈ ਹਾਈਡ੍ਰੌਲਿਕ ਹੈੱਡ, ਯਾਨੀ ਪਾਣੀ ਦੇ ਉੱਪਰਲੇ ਅਤੇ ਹੇਠਲੇ ਪੱਧਰਾਂ ਦੀ ਉਚਾਈ ਦਾ ਫ਼ਰਕ, ਅਹਿਮ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q029": {
    "englishStem": "A river descends rapidly through a mountain valley with high discharge. Which energy resource is especially favoured?",
    "hi": {
      "stem": "अधिक जल प्रवाह वाली नदी पहाड़ी घाटी में तेज़ी से नीचे उतरती है। इससे किस ऊर्जा संसाधन को विशेष लाभ होता है?",
      "options": {
        "Lignite mining": "लिग्नाइट खनन",
        "Hydroelectric power": "जलविद्युत",
        "Offshore petroleum": "समुद्र में पेट्रोलियम",
        "Salt production": "नमक उत्पादन"
      },
      "explanation": "पहाड़ी घाटी की तेज ढाल और भरपूर बहाव टरबाइन चलाने के लिए उपयुक्त हैं।"
    },
    "pa": {
      "stem": "ਵੱਧ ਪਾਣੀ ਵਾਲਾ ਦਰਿਆ ਪਹਾੜੀ ਘਾਟੀ ਵਿੱਚ ਤੇਜ਼ੀ ਨਾਲ ਹੇਠਾਂ ਵਗਦਾ ਹੈ। ਇਸ ਨਾਲ ਕਿਸ ਊਰਜਾ ਸਰੋਤ ਨੂੰ ਖ਼ਾਸ ਲਾਭ ਹੁੰਦਾ ਹੈ?",
      "options": {
        "Lignite mining": "ਲਿਗਨਾਈਟ ਖਣਨ",
        "Hydroelectric power": "ਜਲ-ਬਿਜਲੀ",
        "Offshore petroleum": "ਸਮੁੰਦਰ ਵਿਚਲਾ ਪੈਟਰੋਲੀਅਮ",
        "Salt production": "ਲੂਣ ਬਣਾਉਣਾ"
      },
      "explanation": "ਪਹਾੜੀ ਘਾਟੀ ਦੀ ਤਿੱਖੀ ਢਲਾਣ ਅਤੇ ਪਾਣੀ ਦਾ ਵੱਧ ਵਹਾਅ ਟਰਬਾਈਨ ਚਲਾਉਣ ਲਈ ਢੁੱਕਵੇਂ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP008-Q030": {
    "englishStem": "Why can the Himalayan region have high hydropower potential?",
    "hi": {
      "stem": "हिमालयी क्षेत्र में जलविद्युत की अधिक संभावना क्यों है?",
      "options": {
        "It has no rivers": "इस क्षेत्र में नदियाँ नहीं हैं",
        "Coal seams create hydraulic head": "कोयले की परतें जलस्तरों में ऊँचाई का अंतर पैदा करती हैं",
        "Many rivers combine large flows with steep relief": "कई नदियों में तेज ढाल के साथ पानी का अधिक बहाव है",
        "Petroleum traps generate electricity directly": "पेट्रोलियम के भूमिगत भंडार सीधे बिजली बनाते हैं"
      },
      "explanation": "हिमालय की कई नदियों में पानी का अधिक बहाव और तेज ढाल है। दोनों जलविद्युत के लिए अनुकूल हैं।"
    },
    "pa": {
      "stem": "ਹਿਮਾਲਿਆ ਖੇਤਰ ਵਿੱਚ ਪਣ ਬਿਜਲੀ ਦੀ ਵੱਧ ਸੰਭਾਵਨਾ ਕਿਉਂ ਹੈ?",
      "options": {
        "It has no rivers": "ਇਸ ਇਲਾਕੇ ਵਿੱਚ ਦਰਿਆ ਨਹੀਂ ਹਨ",
        "Coal seams create hydraulic head": "ਕੋਇਲੇ ਦੀਆਂ ਪਰਤਾਂ ਪਾਣੀ ਦੇ ਪੱਧਰਾਂ ਦੀ ਉਚਾਈ ਵਿੱਚ ਫ਼ਰਕ ਪੈਦਾ ਕਰਦੀਆਂ ਹਨ",
        "Many rivers combine large flows with steep relief": "ਕਈ ਦਰਿਆਵਾਂ ਦੀ ਢਲਾਣ ਤਿੱਖੀ ਹੈ ਅਤੇ ਪਾਣੀ ਦਾ ਵਹਾਅ ਵੱਧ ਹੈ",
        "Petroleum traps generate electricity directly": "ਪੈਟਰੋਲੀਅਮ ਦੇ ਜ਼ਮੀਨ ਹੇਠਲੇ ਭੰਡਾਰ ਸਿੱਧੀ ਬਿਜਲੀ ਬਣਾਉਂਦੇ ਹਨ"
      },
      "explanation": "ਹਿਮਾਲਿਆ ਦੇ ਕਈ ਦਰਿਆਵਾਂ ਵਿੱਚ ਪਾਣੀ ਦਾ ਵੱਧ ਵਹਾਅ ਅਤੇ ਤਿੱਖੀ ਢਲਾਣ ਹੈ। ਦੋਵੇਂ ਪਣ-ਬਿਜਲੀ ਲਈ ਢੁੱਕਵੇਂ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP008-Q031": {
    "englishStem": "Bhakra-Nangal project is built on which river?",
    "hi": {
      "stem": "भाखड़ा-नांगल परियोजना किस नदी पर बनी है?",
      "options": {
        "Sutlej": "सतलुज",
        "Godavari": "गोदावरी",
        "Mahanadi": "महानदी",
        "Narmada": "नर्मदा"
      },
      "explanation": "भाखड़ा–नांगल परियोजना सतलुज नदी पर है।"
    },
    "pa": {
      "stem": "ਭਾਖੜਾ-ਨੰਗਲ ਪ੍ਰੋਜੈਕਟ ਕਿਸ ਦਰਿਆ 'ਤੇ ਬਣਿਆ ਹੈ?",
      "options": {
        "Sutlej": "ਸਤਲੁਜ",
        "Godavari": "ਗੋਦਾਵਰੀ",
        "Mahanadi": "ਮਹਾਨਦੀ",
        "Narmada": "ਨਰਮਦਾ"
      },
      "explanation": "ਭਾਖੜਾ–ਨੰਗਲ ਪ੍ਰੋਜੈਕਟ ਸਤਲੁਜ ਦਰਿਆ ਉੱਤੇ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q032": {
    "englishStem": "Which project is most strongly linked with the Sutlej River?",
    "hi": {
      "stem": "सतलुज नदी से मुख्यतः किस परियोजना का संबंध है?",
      "options": {
        "Hirakud": "हीराकुंड",
        "Bhakra-Nangal": "भाखड़ा-नांगल",
        "Tehri": "टिहरी",
        "Koyna": "कोयना"
      },
      "explanation": "सतलुज पर बनी भाखड़ा–नांगल परियोजना से सिंचाई और बिजली मिलती है।"
    },
    "pa": {
      "stem": "ਸਤਲੁਜ ਦਰਿਆ ਨਾਲ ਮੁੱਖ ਤੌਰ 'ਤੇ ਕਿਸ ਪ੍ਰੋਜੈਕਟ ਦਾ ਸਬੰਧ ਹੈ?",
      "options": {
        "Hirakud": "ਹੀਰਾਕੁਡ",
        "Bhakra-Nangal": "ਭਾਖੜਾ-ਨੰਗਲ",
        "Tehri": "ਟਿਹਰੀ",
        "Koyna": "ਕੋਇਨਾ"
      },
      "explanation": "ਸਤਲੁਜ ਉੱਤੇ ਬਣੇ ਭਾਖੜਾ–ਨੰਗਲ ਪ੍ਰੋਜੈਕਟ ਤੋਂ ਸਿੰਚਾਈ ਲਈ ਪਾਣੀ ਅਤੇ ਬਿਜਲੀ ਮਿਲਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q033": {
    "englishStem": "Consider the statements: I. Bhakra-Nangal generates hydropower. II. It is a multipurpose river-valley project. Which is correct?",
    "hi": {
      "stem": "कथनों पर विचार करें: I. भाखड़ा-नांगल जलविद्युत पैदा करती है। II. यह बहुउद्देशीय नदी घाटी परियोजना है। कौन-सा सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "दोनों कथन सही हैं। सतलुज की भाखड़ा–नांगल परियोजना जलविद्युत के साथ सिंचाई जैसे अन्य काम भी करती है।"
    },
    "pa": {
      "stem": "ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ: I. ਭਾਖੜਾ-ਨੰਗਲ ਪਣ ਬਿਜਲੀ ਪੈਦਾ ਕਰਦਾ ਹੈ। II. ਇਹ ਬਹੁਮੰਤਵੀ ਦਰਿਆ ਘਾਟੀ ਪ੍ਰੋਜੈਕਟ ਹੈ। ਕਿਹੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ। ਸਤਲੁਜ ਉੱਤੇ ਭਾਖੜਾ–ਨੰਗਲ ਪ੍ਰੋਜੈਕਟ ਪਣ-ਬਿਜਲੀ ਦੇ ਨਾਲ ਸਿੰਚਾਈ ਵਰਗੇ ਹੋਰ ਕੰਮ ਵੀ ਕਰਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q034": {
    "englishStem": "Which pair is correctly matched in Bhakra-Nangal hydropower?",
    "hi": {
      "stem": "भाखड़ा-नांगल जलविद्युत परियोजना में कौन-सा युग्म सही है?",
      "options": {
        "Bhakra-Nangal — Mahanadi": "भाखड़ा-नांगल — महानदी",
        "Bhakra-Nangal — Koyna": "भाखड़ा–नांगल — कोयना",
        "Bhakra-Nangal — Krishna": "भाखड़ा-नांगल — कृष्णा",
        "Bhakra-Nangal — Sutlej": "भाखड़ा-नांगल — सतलुज"
      },
      "explanation": "भाखड़ा–नांगल और सतलुज सही जोड़ी है।"
    },
    "pa": {
      "stem": "ਭਾਖੜਾ-ਨੰਗਲ ਪਣ ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Bhakra-Nangal — Mahanadi": "ਭਾਖੜਾ-ਨੰਗਲ — ਮਹਾਨਦੀ",
        "Bhakra-Nangal — Koyna": "ਭਾਖੜਾ–ਨੰਗਲ — ਕੋਇਨਾ",
        "Bhakra-Nangal — Krishna": "ਭਾਖੜਾ-ਨੰਗਲ — ਕ੍ਰਿਸ਼ਨਾ",
        "Bhakra-Nangal — Sutlej": "ਭਾਖੜਾ-ਨੰਗਲ — ਸਤਲੁਜ"
      },
      "explanation": "ਭਾਖੜਾ–ਨੰਗਲ ਅਤੇ ਸਤਲੁਜ ਸਹੀ ਜੋੜੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q035": {
    "englishStem": "Which northern project combines irrigation and hydropower on the Sutlej?",
    "hi": {
      "stem": "उत्तर भारत में सतलुज पर कौन-सी परियोजना सिंचाई और जलविद्युत, दोनों प्रदान करती है?",
      "options": {
        "Bhakra-Nangal": "भाखड़ा-नांगल",
        "Neyveli": "नेवेली",
        "Talcher": "तालचेर",
        "Korba": "कोरबा"
      },
      "explanation": "भाखड़ा–नांगल सतलुज पर उत्तर भारत की सिंचाई और जलविद्युत परियोजना है।"
    },
    "pa": {
      "stem": "ਉੱਤਰੀ ਭਾਰਤ ਵਿੱਚ ਸਤਲੁਜ ਉੱਤੇ ਕਿਹੜਾ ਪ੍ਰੋਜੈਕਟ ਸਿੰਚਾਈ ਅਤੇ ਪਣ ਬਿਜਲੀ, ਦੋਵੇਂ ਦਿੰਦਾ ਹੈ?",
      "options": {
        "Bhakra-Nangal": "ਭਾਖੜਾ-ਨੰਗਲ",
        "Neyveli": "ਨੇਵੈਲੀ",
        "Talcher": "ਤਾਲਚੇਰ",
        "Korba": "ਕੋਰਬਾ"
      },
      "explanation": "ਭਾਖੜਾ–ਨੰਗਲ ਸਤਲੁਜ ਉੱਤੇ ਉੱਤਰੀ ਭਾਰਤ ਦਾ ਸਿੰਚਾਈ ਅਤੇ ਪਣ-ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q036": {
    "englishStem": "Why is Bhakra-Nangal classed as a multipurpose project?",
    "hi": {
      "stem": "भाखड़ा-नांगल को बहुउद्देशीय परियोजना क्यों कहते हैं?",
      "options": {
        "It produces only coal": "इससे केवल कोयला निकलता है",
        "It provides several benefits including irrigation and power generation": "इससे सिंचाई और बिजली उत्पादन समेत कई लाभ मिलते हैं",
        "It is an offshore oilfield": "यह समुद्र में स्थित तेल क्षेत्र है",
        "It mines uranium": "यहाँ यूरेनियम निकाला जाता है"
      },
      "explanation": "भाखड़ा–नांगल से सिंचाई के लिए पानी और जलविद्युत, दोनों मिलते हैं। इसलिए इसे बहुउद्देशीय परियोजना कहते हैं।"
    },
    "pa": {
      "stem": "ਭਾਖੜਾ-ਨੰਗਲ ਨੂੰ ਬਹੁਮੰਤਵੀ ਪ੍ਰੋਜੈਕਟ ਕਿਉਂ ਕਹਿੰਦੇ ਹਨ?",
      "options": {
        "It produces only coal": "ਇਸ ਤੋਂ ਸਿਰਫ਼ ਕੋਇਲਾ ਨਿਕਲਦਾ ਹੈ",
        "It provides several benefits including irrigation and power generation": "ਇਸ ਨਾਲ ਸਿੰਚਾਈ ਅਤੇ ਬਿਜਲੀ ਪੈਦਾ ਕਰਨ ਸਮੇਤ ਕਈ ਫ਼ਾਇਦੇ ਹੁੰਦੇ ਹਨ",
        "It is an offshore oilfield": "ਇਹ ਸਮੁੰਦਰ ਵਿੱਚ ਸਥਿਤ ਤੇਲ ਖੇਤਰ ਹੈ",
        "It mines uranium": "ਇੱਥੇ ਯੂਰੇਨੀਅਮ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ"
      },
      "explanation": "ਭਾਖੜਾ–ਨੰਗਲ ਤੋਂ ਸਿੰਚਾਈ ਲਈ ਪਾਣੀ ਅਤੇ ਪਣ-ਬਿਜਲੀ ਦੋਵੇਂ ਮਿਲਦੇ ਹਨ। ਇਸ ਲਈ ਇਸ ਨੂੰ ਬਹੁ-ਮੰਤਵੀ ਪ੍ਰੋਜੈਕਟ ਕਹਿੰਦੇ ਹਨ।"
    }
  },
  "GEO-MIN-001-CP008-Q037": {
    "englishStem": "Tehri Dam is built on which river?",
    "hi": {
      "stem": "टिहरी बाँध किस नदी पर बना है?",
      "options": {
        "Sutlej": "सतलुज",
        "Mahanadi": "महानदी",
        "Koyna": "कोयना",
        "Bhagirathi": "भागीरथी"
      },
      "explanation": "टिहरी बाँध उत्तराखंड की भागीरथी नदी पर है।"
    },
    "pa": {
      "stem": "ਟਿਹਰੀ ਡੈਮ ਕਿਸ ਦਰਿਆ 'ਤੇ ਬਣਿਆ ਹੈ?",
      "options": {
        "Sutlej": "ਸਤਲੁਜ",
        "Mahanadi": "ਮਹਾਨਦੀ",
        "Koyna": "ਕੋਇਨਾ",
        "Bhagirathi": "ਭਾਗੀਰਥੀ"
      },
      "explanation": "ਟਿਹਰੀ ਬੰਨ੍ਹ ਉੱਤਰਾਖੰਡ ਦੇ ਭਾਗੀਰਥੀ ਦਰਿਆ ਉੱਤੇ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q038": {
    "englishStem": "Tehri hydropower project is located in which state?",
    "hi": {
      "stem": "टिहरी जलविद्युत परियोजना किस राज्य में है?",
      "options": {
        "Uttarakhand": "उत्तराखंड",
        "Odisha": "ओडिशा",
        "Tamil Nadu": "तमिलनाडु",
        "Gujarat": "गुजरात"
      },
      "explanation": "टिहरी जलविद्युत परियोजना उत्तराखंड में है।"
    },
    "pa": {
      "stem": "ਟਿਹਰੀ ਜਲ-ਬਿਜਲੀ ਪ੍ਰਾਜੈਕਟ ਕਿਹੜੇ ਸੂਬੇ ਵਿੱਚ ਹੈ?",
      "options": {
        "Uttarakhand": "ਉੱਤਰਾਖੰਡ",
        "Odisha": "ਓਡੀਸ਼ਾ",
        "Tamil Nadu": "ਤਾਮਿਲਨਾਡੂ",
        "Gujarat": "ਗੁਜਰਾਤ"
      },
      "explanation": "ਟਿਹਰੀ ਪਣ-ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਉੱਤਰਾਖੰਡ ਵਿੱਚ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q039": {
    "englishStem": "Consider the statements: I. Tehri lies on the Bhagirathi. II. It is a Himalayan hydropower project. Which is correct?",
    "hi": {
      "stem": "कथनों पर विचार करें: I. टिहरी भागीरथी पर है। II. यह हिमालयी जलविद्युत परियोजना है। कौन-सा सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "दोनों कथन सही हैं। टिहरी हिमालय में भागीरथी पर बनी जलविद्युत परियोजना है।"
    },
    "pa": {
      "stem": "ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ: I. ਟਿਹਰੀ ਭਾਗੀਰਥੀ ਉੱਤੇ ਹੈ। II. ਇਹ ਹਿਮਾਲਿਆਈ ਪਣ ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਹੈ। ਕਿਹੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ। ਟਿਹਰੀ ਹਿਮਾਲਿਆ ਵਿੱਚ ਭਾਗੀਰਥੀ ਉੱਤੇ ਬਣਿਆ ਪਣ-ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q040": {
    "englishStem": "Which pair is correctly matched in Tehri hydropower?",
    "hi": {
      "stem": "टिहरी जलविद्युत परियोजना में कौन-सा युग्म सही है?",
      "options": {
        "Tehri — Mahanadi": "टिहरी — महानदी",
        "Tehri — Sutlej": "टिहरी — सतलुज",
        "Tehri — Bhagirathi": "टिहरी — भागीरथी",
        "Tehri — Godavari": "टिहरी — गोदावरी"
      },
      "explanation": "टिहरी और भागीरथी सही जोड़ी है। बाँध उत्तराखंड में है।"
    },
    "pa": {
      "stem": "ਟਿਹਰੀ ਪਣ ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Tehri — Mahanadi": "ਟਿਹਰੀ — ਮਹਾਨਦੀ",
        "Tehri — Sutlej": "ਟਿਹਰੀ — ਸਤਲੁਜ",
        "Tehri — Bhagirathi": "ਟਿਹਰੀ — ਭਾਗੀਰਥੀ",
        "Tehri — Godavari": "ਟਿਹਰੀ — ਗੋਦਾਵਰੀ"
      },
      "explanation": "ਟਿਹਰੀ ਅਤੇ ਭਾਗੀਰਥੀ ਸਹੀ ਜੋੜੀ ਹੈ। ਬੰਨ੍ਹ ਉੱਤਰਾਖੰਡ ਵਿੱਚ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q041": {
    "englishStem": "A major dam in Uttarakhand is identified by the clues 'Bhagirathi and hydropower'. Which project is it?",
    "hi": {
      "stem": "उत्तराखंड का कौन-सा बड़ा बाँध 'भागीरथी और जलविद्युत' संकेतों से पहचाना जाता है?",
      "options": {
        "Hirakud": "हीराकुंड",
        "Koyna": "कोयना",
        "Neyveli": "नेवेली",
        "Tehri": "टिहरी"
      },
      "explanation": "उत्तराखंड में भागीरथी पर टिहरी बाँध से जलविद्युत बनती है।"
    },
    "pa": {
      "stem": "'ਭਾਗੀਰਥੀ ਅਤੇ ਪਣ ਬਿਜਲੀ' ਦੇ ਸੰਕੇਤਾਂ ਨਾਲ ਉੱਤਰਾਖੰਡ ਦੇ ਕਿਹੜੇ ਵੱਡੇ ਡੈਮ ਦੀ ਪਛਾਣ ਹੁੰਦੀ ਹੈ?",
      "options": {
        "Hirakud": "ਹੀਰਾਕੁਡ",
        "Koyna": "ਕੋਇਨਾ",
        "Neyveli": "ਨੇਵੈਲੀ",
        "Tehri": "ਟਿਹਰੀ"
      },
      "explanation": "ਉੱਤਰਾਖੰਡ ਵਿੱਚ ਭਾਗੀਰਥੀ ਉੱਤੇ ਟਿਹਰੀ ਬੰਨ੍ਹ ਤੋਂ ਪਣ-ਬਿਜਲੀ ਬਣਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q042": {
    "englishStem": "Which feature of Uttarakhand favours projects such as Tehri?",
    "hi": {
      "stem": "उत्तराखंड की कौन-सी विशेषता टिहरी जैसी परियोजनाओं के लिए अनुकूल है?",
      "options": {
        "Steep river gradients in mountainous terrain": "पहाड़ी इलाकों में नदियों की तीव्र ढाल",
        "Flat desert relief": "रेगिस्तान की समतल भूमि",
        "Absence of perennial rivers": "बारहमासी नदियों का अभाव",
        "Offshore petroleum basins": "समुद्र में पेट्रोलियम बेसिन"
      },
      "explanation": "उत्तराखंड की पहाड़ी नदियों की तेज ढाल पानी के स्तर में बड़ा अंतर देती है, जो जलविद्युत के लिए उपयोगी है।"
    },
    "pa": {
      "stem": "ਉੱਤਰਾਖੰਡ ਦੀ ਕਿਹੜੀ ਵਿਸ਼ੇਸ਼ਤਾ ਟਿਹਰੀ ਵਰਗੇ ਪ੍ਰੋਜੈਕਟਾਂ ਲਈ ਅਨੁਕੂਲ ਹੈ?",
      "options": {
        "Steep river gradients in mountainous terrain": "ਪਹਾੜੀ ਇਲਾਕਿਆਂ ਵਿੱਚ ਦਰਿਆਵਾਂ ਦੀ ਤਿੱਖੀ ਢਲਾਣ",
        "Flat desert relief": "ਮਾਰੂਥਲ ਦੀ ਪੱਧਰੀ ਜ਼ਮੀਨ",
        "Absence of perennial rivers": "ਸਾਰਾ ਸਾਲ ਵਗਦੇ ਦਰਿਆਵਾਂ ਦੀ ਘਾਟ",
        "Offshore petroleum basins": "ਸਮੁੰਦਰ ਵਿੱਚ ਪੈਟਰੋਲੀਅਮ ਬੇਸਿਨ"
      },
      "explanation": "ਉੱਤਰਾਖੰਡ ਦੇ ਪਹਾੜੀ ਦਰਿਆਵਾਂ ਦੀ ਤਿੱਖੀ ਢਲਾਣ ਪਾਣੀ ਦੇ ਪੱਧਰਾਂ ਵਿੱਚ ਵੱਡਾ ਫ਼ਰਕ ਦਿੰਦੀ ਹੈ, ਜੋ ਪਣ-ਬਿਜਲੀ ਲਈ ਕੰਮ ਆਉਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q043": {
    "englishStem": "Hirakud Dam is built on which river?",
    "hi": {
      "stem": "हीराकुंड बाँध किस नदी पर बना है?",
      "options": {
        "Sutlej": "सतलुज",
        "Bhagirathi": "भागीरथी",
        "Koyna": "कोयना",
        "Mahanadi": "महानदी"
      },
      "explanation": "हीराकुंड बाँध महानदी पर बना है।"
    },
    "pa": {
      "stem": "ਹੀਰਾਕੁੰਡ ਡੈਮ ਕਿਸ ਦਰਿਆ 'ਤੇ ਬਣਿਆ ਹੈ?",
      "options": {
        "Sutlej": "ਸਤਲੁਜ",
        "Bhagirathi": "ਭਾਗੀਰਥੀ",
        "Koyna": "ਕੋਇਨਾ",
        "Mahanadi": "ਮਹਾਨਦੀ"
      },
      "explanation": "ਹੀਰਾਕੁੰਡ ਬੰਨ੍ਹ ਮਹਾਨਦੀ ਉੱਤੇ ਬਣਿਆ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q044": {
    "englishStem": "Hirakud project is located in which state?",
    "hi": {
      "stem": "हीराकुंड परियोजना किस राज्य में है?",
      "options": {
        "Odisha": "ओडिशा",
        "Punjab": "पंजाब",
        "Uttarakhand": "उत्तराखंड",
        "Maharashtra": "महाराष्ट्र"
      },
      "explanation": "महानदी पर हीराकुंड परियोजना ओडिशा में है।"
    },
    "pa": {
      "stem": "ਹੀਰਾਕੁੰਡ ਪ੍ਰਾਜੈਕਟ ਕਿਹੜੇ ਸੂਬੇ ਵਿੱਚ ਹੈ?",
      "options": {
        "Odisha": "ਓਡੀਸ਼ਾ",
        "Punjab": "ਪੰਜਾਬ",
        "Uttarakhand": "ਉੱਤਰਾਖੰਡ",
        "Maharashtra": "ਮਹਾਰਾਸ਼ਟਰ"
      },
      "explanation": "ਮਹਾਨਦੀ ਉੱਤੇ ਹੀਰਾਕੁੰਡ ਪ੍ਰੋਜੈਕਟ ਓਡੀਸ਼ਾ ਵਿੱਚ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q045": {
    "englishStem": "Consider the statements: I. Hirakud is on the Mahanadi. II. Hydropower is one of its functions. Which is correct?",
    "hi": {
      "stem": "कथनों पर विचार करें: I. हीराकुंड महानदी पर है। II. जलविद्युत उत्पादन इसका एक कार्य है। कौन-सा सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न तो I और न ही II सही है"
      },
      "explanation": "दोनों कथन सही हैं। हीराकुंड महानदी पर है और जलविद्युत बनाना इसके कार्यों में शामिल है।"
    },
    "pa": {
      "stem": "ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ: I. ਹੀਰਾਕੁੰਡ ਮਹਾਨਦੀ ਉੱਤੇ ਹੈ। II. ਪਣ ਬਿਜਲੀ ਪੈਦਾ ਕਰਨਾ ਇਸ ਦਾ ਇੱਕ ਕੰਮ ਹੈ। ਕਿਹੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ"
      },
      "explanation": "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ। ਹੀਰਾਕੁੰਡ ਮਹਾਨਦੀ ਉੱਤੇ ਹੈ ਅਤੇ ਪਣ-ਬਿਜਲੀ ਬਣਾਉਣਾ ਇਸ ਦੇ ਕੰਮਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q046": {
    "englishStem": "Which pair is correctly matched in Hirakud multipurpose project?",
    "hi": {
      "stem": "हीराकुंड बहुउद्देशीय परियोजना में कौन-सा युग्म सही है?",
      "options": {
        "Hirakud — Sutlej": "हीराकुंड — सतलुज",
        "Hirakud — Bhagirathi": "हीराकुंड — भागीरथी",
        "Hirakud — Mahanadi": "हीराकुंड — महानदी",
        "Hirakud — Koyna": "हीराकुंड — कोयना"
      },
      "explanation": "हीराकुंड और महानदी सही जोड़ी है। यह बहुउद्देशीय परियोजना ओडिशा में है।"
    },
    "pa": {
      "stem": "ਹੀਰਾਕੁੰਡ ਬਹੁਮੰਤਵੀ ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Hirakud — Sutlej": "ਹੀਰਾਕੁਡ — ਸਤਲੁਜ",
        "Hirakud — Bhagirathi": "ਹੀਰਾਕੁਡ — ਭਾਗੀਰਥੀ",
        "Hirakud — Mahanadi": "ਹੀਰਾਕੁਡ — ਮਹਾਨਦੀ",
        "Hirakud — Koyna": "ਹੀਰਾਕੁੰਡ — ਕੋਇਨਾ"
      },
      "explanation": "ਹੀਰਾਕੁੰਡ ਅਤੇ ਮਹਾਨਦੀ ਸਹੀ ਜੋੜੀ ਹੈ। ਇਹ ਬਹੁ-ਮੰਤਵੀ ਪ੍ਰੋਜੈਕਟ ਓਡੀਸ਼ਾ ਵਿੱਚ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q047": {
    "englishStem": "Which Odisha project combines flood moderation, irrigation and electricity generation?",
    "hi": {
      "stem": "ओडिशा की कौन-सी परियोजना बाढ़ नियंत्रण, सिंचाई और बिजली उत्पादन करती है?",
      "options": {
        "Singrauli": "सिंगरौली",
        "Neyveli": "नेवेली",
        "Digboi": "डिगबोई",
        "Hirakud": "हीराकुंड"
      },
      "explanation": "ओडिशा की हीराकुंड परियोजना बाढ़ का असर कम करने, सिंचाई और बिजली उत्पादन में काम आती है।"
    },
    "pa": {
      "stem": "ਓਡੀਸ਼ਾ ਦਾ ਕਿਹੜਾ ਪ੍ਰੋਜੈਕਟ ਹੜ੍ਹ ਰੋਕਣ, ਸਿੰਚਾਈ ਅਤੇ ਬਿਜਲੀ ਉਤਪਾਦਨ ਦੇ ਕੰਮ ਕਰਦਾ ਹੈ?",
      "options": {
        "Singrauli": "ਸਿੰਗਰੌਲੀ",
        "Neyveli": "ਨੇਵੈਲੀ",
        "Digboi": "ਡਿਗਬੋਈ",
        "Hirakud": "ਹੀਰਾਕੁਡ"
      },
      "explanation": "ਓਡੀਸ਼ਾ ਦਾ ਹੀਰਾਕੁੰਡ ਪ੍ਰੋਜੈਕਟ ਹੜ੍ਹਾਂ ਦਾ ਅਸਰ ਘਟਾਉਣ, ਸਿੰਚਾਈ ਅਤੇ ਬਿਜਲੀ ਪੈਦਾ ਕਰਨ ਦੇ ਕੰਮ ਆਉਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q048": {
    "englishStem": "Why is Hirakud relevant to both river and energy geography?",
    "hi": {
      "stem": "हीराकुंड नदी भूगोल और ऊर्जा भूगोल, दोनों में क्यों महत्त्वपूर्ण है?",
      "options": {
        "It stores Mahanadi water and generates hydroelectric power": "यह महानदी का पानी रोककर जलविद्युत बनाता है",
        "It mines coal beneath the reservoir": "यह जलाशय के नीचे कोयला निकालता है",
        "It is an offshore oil platform": "यह समुद्र में तेल निकालने का मंच है",
        "It extracts uranium": "इससे यूरेनियम निकाला जाता है"
      },
      "explanation": "हीराकुंड महानदी का पानी जमा करता है और उसी पानी से टरबाइन चलाकर बिजली बनाता है।"
    },
    "pa": {
      "stem": "ਹੀਰਾਕੁੰਡ ਦਰਿਆਵਾਂ ਅਤੇ ਊਰਜਾ ਦੇ ਭੂਗੋਲ, ਦੋਵਾਂ ਵਿੱਚ ਕਿਉਂ ਮਹੱਤਵਪੂਰਨ ਹੈ?",
      "options": {
        "It stores Mahanadi water and generates hydroelectric power": "ਇਹ ਮਹਾਨਦੀ ਦਾ ਪਾਣੀ ਇਕੱਠਾ ਕਰਕੇ ਪਣ-ਬਿਜਲੀ ਬਣਾਉਂਦਾ ਹੈ",
        "It mines coal beneath the reservoir": "ਇਹ ਜਲ ਭੰਡਾਰ ਹੇਠੋਂ ਕੋਇਲਾ ਕੱਢਦਾ ਹੈ",
        "It is an offshore oil platform": "ਇਹ ਸਮੁੰਦਰ ਵਿੱਚ ਤੇਲ ਕੱਢਣ ਦਾ ਪਲੇਟਫਾਰਮ ਹੈ",
        "It extracts uranium": "ਇਸ ਤੋਂ ਯੂਰੇਨੀਅਮ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ"
      },
      "explanation": "ਹੀਰਾਕੁੰਡ ਮਹਾਨਦੀ ਦਾ ਪਾਣੀ ਇਕੱਠਾ ਕਰਦਾ ਹੈ ਅਤੇ ਉਸੇ ਪਾਣੀ ਨਾਲ ਟਰਬਾਈਨ ਚਲਾ ਕੇ ਬਿਜਲੀ ਬਣਾਉਂਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q049": {
    "englishStem": "Koyna hydroelectric project is located in which state?",
    "hi": {
      "stem": "कोयना जलविद्युत परियोजना किस राज्य में है?",
      "options": {
        "Odisha": "ओडिशा",
        "Maharashtra": "महाराष्ट्र",
        "Punjab": "पंजाब",
        "Assam": "असम"
      },
      "explanation": "कोयना जलविद्युत परियोजना महाराष्ट्र में पश्चिमी घाट क्षेत्र में है।"
    },
    "pa": {
      "stem": "ਕੋਇਨਾ ਜਲ-ਬਿਜਲੀ ਪ੍ਰਾਜੈਕਟ ਕਿਹੜੇ ਸੂਬੇ ਵਿੱਚ ਹੈ?",
      "options": {
        "Odisha": "ਓਡੀਸ਼ਾ",
        "Maharashtra": "ਮਹਾਰਾਸ਼ਟਰ",
        "Punjab": "ਪੰਜਾਬ",
        "Assam": "ਅਸਾਮ"
      },
      "explanation": "ਕੋਇਨਾ ਪਣ-ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਮਹਾਰਾਸ਼ਟਰ ਵਿੱਚ ਪੱਛਮੀ ਘਾਟ ਦੇ ਇਲਾਕੇ ਵਿੱਚ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q050": {
    "englishStem": "Koyna project is built on which river?",
    "hi": {
      "stem": "कोयना परियोजना किस नदी पर बनी है?",
      "options": {
        "Sutlej": "सतलुज",
        "Mahanadi": "महानदी",
        "Koyna River": "कोयना नदी",
        "Bhagirathi": "भागीरथी"
      },
      "explanation": "कोयना परियोजना कोयना नदी का पानी इस्तेमाल करती है।"
    },
    "pa": {
      "stem": "ਕੋਇਨਾ ਪ੍ਰੋਜੈਕਟ ਕਿਸ ਦਰਿਆ 'ਤੇ ਬਣਿਆ ਹੈ?",
      "options": {
        "Sutlej": "ਸਤਲੁਜ",
        "Mahanadi": "ਮਹਾਨਦੀ",
        "Koyna River": "ਕੋਇਨਾ ਦਰਿਆ",
        "Bhagirathi": "ਭਾਗੀਰਥੀ"
      },
      "explanation": "ਕੋਇਨਾ ਪ੍ਰੋਜੈਕਟ ਕੋਇਨਾ ਦਰਿਆ ਦਾ ਪਾਣੀ ਵਰਤਦਾ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q051": {
    "englishStem": "Consider the statements: I. Koyna is in Maharashtra. II. It is a hydroelectric project. Which is correct?",
    "hi": {
      "stem": "कथनों पर विचार करें: I. कोयना महाराष्ट्र में है। II. यह जलविद्युत परियोजना है। कौन-सा सही है?",
      "options": {
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न तो I और न ही II सही है",
        "Both I and II are correct": "I और II दोनों सही हैं"
      },
      "explanation": "दोनों कथन सही हैं। कोयना महाराष्ट्र की जलविद्युत परियोजना है।"
    },
    "pa": {
      "stem": "ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ: I. ਕੋਇਨਾ ਮਹਾਰਾਸ਼ਟਰ ਵਿੱਚ ਹੈ। II. ਇਹ ਪਣ ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਹੈ। ਕਿਹੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Only I is correct": "ਕੇਵਲ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਕੇਵਲ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ"
      },
      "explanation": "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ। ਕੋਇਨਾ ਮਹਾਰਾਸ਼ਟਰ ਦਾ ਪਣ-ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q052": {
    "englishStem": "Which pair is correctly matched in Koyna hydropower?",
    "hi": {
      "stem": "कोयना जलविद्युत परियोजना में कौन-सा युग्म सही है?",
      "options": {
        "Koyna — Maharashtra hydropower": "कोयना — महाराष्ट्र की जलविद्युत परियोजना",
        "Koyna — Assam oil": "कोयना — असम का तेल",
        "Koyna — Rajasthan lignite": "कोयना — राजस्थान का लिग्नाइट",
        "Koyna — Jharkhand coal": "कोयना — झारखंड का कोयला"
      },
      "explanation": "कोयना और महाराष्ट्र की जलविद्युत परियोजना सही जोड़ी है।"
    },
    "pa": {
      "stem": "ਕੋਇਨਾ ਪਣ ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Koyna — Maharashtra hydropower": "ਕੋਇਨਾ — ਮਹਾਰਾਸ਼ਟਰ ਦਾ ਪਣ-ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ",
        "Koyna — Assam oil": "ਕੋਇਨਾ — ਅਸਾਮ ਦਾ ਤੇਲ",
        "Koyna — Rajasthan lignite": "ਕੋਇਨਾ — ਰਾਜਸਥਾਨ ਦਾ ਲਿਗਨਾਈਟ",
        "Koyna — Jharkhand coal": "ਕੋਇਨਾ — ਝਾਰਖੰਡ ਦਾ ਕੋਇਲਾ"
      },
      "explanation": "ਕੋਇਨਾ ਅਤੇ ਮਹਾਰਾਸ਼ਟਰ ਦਾ ਪਣ-ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਸਹੀ ਜੋੜੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q053": {
    "englishStem": "Which physiographic feature helps Koyna generate hydropower?",
    "hi": {
      "stem": "कौन-सी भू-आकृतिक विशेषता कोयना में जलविद्युत उत्पादन में सहायक है?",
      "options": {
        "Thar Desert dunes": "थार मरुस्थल के टीले",
        "Western Ghats relief": "पश्चिमी घाट का ऊबड़-खाबड़ भूभाग",
        "Flat Indo-Gangetic plain only": "केवल समतल सिंधु–गंगा मैदान",
        "Offshore continental shelf": "समुद्र में महाद्वीपीय शेल्फ"
      },
      "explanation": "पश्चिमी घाट की ढाल और ऊँचाई के अंतर से कोयना में पानी की ऊर्जा का उपयोग किया जा सकता है।"
    },
    "pa": {
      "stem": "ਕਿਹੜੀ ਭੂ-ਆਕ੍ਰਿਤੀ ਕੋਇਨਾ ਵਿੱਚ ਪਣ ਬਿਜਲੀ ਉਤਪਾਦਨ ਲਈ ਸਹਾਇਕ ਹੈ?",
      "options": {
        "Thar Desert dunes": "ਥਾਰ ਮਾਰੂਥਲ ਦੇ ਟਿੱਬੇ",
        "Western Ghats relief": "ਪੱਛਮੀ ਘਾਟ ਦੀਆਂ ਉੱਚੀਆਂ-ਨੀਵੀਆਂ ਢਲਾਣਾਂ",
        "Flat Indo-Gangetic plain only": "ਸਿਰਫ਼ ਪੱਧਰਾ ਸਿੰਧੂ–ਗੰਗਾ ਮੈਦਾਨ",
        "Offshore continental shelf": "ਸਮੁੰਦਰ ਵਿੱਚ ਮਹਾਂਦੀਪੀ ਸ਼ੈਲਫ਼"
      },
      "explanation": "ਪੱਛਮੀ ਘਾਟ ਦੀਆਂ ਢਲਾਣਾਂ ਅਤੇ ਉਚਾਈ ਦੇ ਫ਼ਰਕ ਕਰਕੇ ਕੋਇਨਾ ਵਿੱਚ ਪਾਣੀ ਦੀ ਊਰਜਾ ਵਰਤੀ ਜਾ ਸਕਦੀ ਹੈ।"
    }
  },
  "GEO-MIN-001-CP008-Q054": {
    "englishStem": "Which comparison is correct for Koyna hydropower?",
    "hi": {
      "stem": "कोयना जलविद्युत के बारे में कौन-सी तुलना सही है?",
      "options": {
        "Both are in Odisha": "दोनों ओडिशा में हैं",
        "Koyna is in Uttarakhand and Tehri in Maharashtra": "कोयना उत्तराखंड में और टिहरी महाराष्ट्र में है",
        "Koyna is in Maharashtra, while Tehri is in Uttarakhand": "कोयना महाराष्ट्र में और टिहरी उत्तराखंड में है",
        "Both are coal-based thermal stations": "दोनों कोयला आधारित ताप विद्युत संयंत्र हैं"
      },
      "explanation": "कोयना महाराष्ट्र में है और टिहरी उत्तराखंड में। दोनों जलविद्युत परियोजनाएँ हैं।"
    },
    "pa": {
      "stem": "ਕੋਇਨਾ ਪਣ ਬਿਜਲੀ ਬਾਰੇ ਕਿਹੜੀ ਤੁਲਨਾ ਸਹੀ ਹੈ?",
      "options": {
        "Both are in Odisha": "ਦੋਵੇਂ ਓਡੀਸ਼ਾ ਵਿੱਚ ਹਨ",
        "Koyna is in Uttarakhand and Tehri in Maharashtra": "ਕੋਇਨਾ ਉੱਤਰਾਖੰਡ ਵਿੱਚ ਅਤੇ ਟਿਹਰੀ ਮਹਾਰਾਸ਼ਟਰ ਵਿੱਚ ਹੈ",
        "Koyna is in Maharashtra, while Tehri is in Uttarakhand": "ਕੋਇਨਾ ਮਹਾਰਾਸ਼ਟਰ ਵਿੱਚ ਅਤੇ ਟਿਹਰੀ ਉੱਤਰਾਖੰਡ ਵਿੱਚ ਹੈ",
        "Both are coal-based thermal stations": "ਦੋਵੇਂ ਕੋਇਲੇ ਨਾਲ ਚੱਲਣ ਵਾਲੇ ਤਾਪ ਬਿਜਲੀ ਘਰ ਹਨ"
      },
      "explanation": "ਕੋਇਨਾ ਮਹਾਰਾਸ਼ਟਰ ਵਿੱਚ ਹੈ ਅਤੇ ਟਿਹਰੀ ਉੱਤਰਾਖੰਡ ਵਿੱਚ। ਦੋਵੇਂ ਪਣ-ਬਿਜਲੀ ਪ੍ਰੋਜੈਕਟ ਹਨ।"
    }
  }
};
