import { GEO_SOI_NATIVE_CP012_V1 } from "./geo-soi-001-native-cp012-v1";
import { GEO_SOI_NATIVE_CP011_V1 } from "./geo-soi-001-native-cp011-v1";
import { GEO_SOI_NATIVE_CP010_V1 } from "./geo-soi-001-native-cp010-v1";
import { GEO_SOI_NATIVE_CP009_V1 } from "./geo-soi-001-native-cp009-v1";
import { GEO_SOI_NATIVE_CP008_V1 } from "./geo-soi-001-native-cp008-v1";
import { GEO_SOI_NATIVE_CP007_V1 } from "./geo-soi-001-native-cp007-v1";
import { GEO_SOI_NATIVE_CP006_V1 } from "./geo-soi-001-native-cp006-v1";
import { GEO_SOI_NATIVE_CP005_V1 } from "./geo-soi-001-native-cp005-v1";
type Fields = Readonly<{stem:string;options:Readonly<Record<string,string>>;explanation:string}>;
export const GEO_SOI_NATIVE_REVIEW_V1: Readonly<Record<string,Readonly<Record<"hi"|"pa",Fields>>>> = {
  ...GEO_SOI_NATIVE_CP012_V1,
  ...GEO_SOI_NATIVE_CP011_V1,
  ...GEO_SOI_NATIVE_CP010_V1,
  ...GEO_SOI_NATIVE_CP009_V1,
  ...GEO_SOI_NATIVE_CP008_V1,
  ...GEO_SOI_NATIVE_CP007_V1,
  ...GEO_SOI_NATIVE_CP006_V1,
  ...GEO_SOI_NATIVE_CP005_V1,
  "GEO-SOI-001-CP004-Q001": {
    "hi": {
      "stem": "लाल और पीली मिट्टी सामान्यतः किस मूल चट्टान से विकसित होती है?",
      "options": {
        "Crystalline igneous rocks": "स्फटिकीय आग्नेय चट्टानें",
        "Recent river alluvium": "नदी का हाल का जलोढ़",
        "Coral limestone only": "केवल प्रवाली चूना पत्थर",
        "Wind-blown dune sand only": "केवल हवा से आई टीलों की रेत"
      },
      "explanation": "स्फटिकीय आग्नेय चट्टानों का अपक्षय मिट्टी बनने के लिए खनिज पदार्थ देता है।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਆਮ ਤੌਰ 'ਤੇ ਕਿਹੜੀ ਮੂਲ ਚੱਟਾਨ ਤੋਂ ਵਿਕਸਦੀ ਹੈ?",
      "options": {
        "Crystalline igneous rocks": "ਸਫ਼ਟਿਕੀ ਅਗਨੀ ਚੱਟਾਨਾਂ",
        "Recent river alluvium": "ਦਰਿਆ ਦਾ ਨਵਾਂ ਜਲੋੜ",
        "Coral limestone only": "ਸਿਰਫ਼ ਮੂੰਗੇ ਦਾ ਚੂਨਾ ਪੱਥਰ",
        "Wind-blown dune sand only": "ਸਿਰਫ਼ ਹਵਾ ਨਾਲ ਆਈ ਟਿੱਬਿਆਂ ਦੀ ਰੇਤ"
      },
      "explanation": "ਸਫ਼ਟਿਕੀ ਅਗਨੀ ਚੱਟਾਨਾਂ ਦਾ ਅਪਖੰਡਨ ਮਿੱਟੀ ਬਣਨ ਲਈ ਖਣਿਜ ਪਦਾਰਥ ਦਿੰਦਾ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q002": {
    "hi": {
      "stem": "प्रायद्वीपीय भारत में लाल मिट्टी के निर्माण से कौन-सा मूल पदार्थ सबसे अधिक जुड़ा है?",
      "options": {
        "Weathered crystalline igneous rock": "अपक्षयित स्फटिकीय आग्नेय चट्टान",
        "Fresh floodplain silt": "बाढ़ मैदान की नई गाद",
        "Marine coral deposits": "समुद्री प्रवाल निक्षेप",
        "Permanent glacial ice": "स्थायी हिमनदीय बर्फ"
      },
      "explanation": "लाल मिट्टी प्रायः स्फटिकीय आग्नेय चट्टानों के अपक्षयित पदार्थ से बनती है।"
    },
    "pa": {
      "stem": "ਪ੍ਰਾਇਦੀਪੀ ਭਾਰਤ ਵਿੱਚ ਲਾਲ ਮਿੱਟੀ ਦੇ ਬਣਨ ਨਾਲ ਕਿਹੜਾ ਮੂਲ ਪਦਾਰਥ ਸਭ ਤੋਂ ਵੱਧ ਜੁੜਿਆ ਹੈ?",
      "options": {
        "Weathered crystalline igneous rock": "ਅਪਖੰਡਿਤ ਸਫ਼ਟਿਕੀ ਅਗਨੀ ਚੱਟਾਨ",
        "Fresh floodplain silt": "ਹੜ੍ਹ-ਮੈਦਾਨ ਦੀ ਨਵੀਂ ਗਾਰ",
        "Marine coral deposits": "ਸਮੁੰਦਰੀ ਮੂੰਗੇ ਦੇ ਨਿਖੇਪ",
        "Permanent glacial ice": "ਸਥਾਈ ਹਿਮਨਦੀ ਬਰਫ਼"
      },
      "explanation": "ਲਾਲ ਮਿੱਟੀ ਅਕਸਰ ਸਫ਼ਟਿਕੀ ਅਗਨੀ ਚੱਟਾਨਾਂ ਦੇ ਅਪਖੰਡਿਤ ਪਦਾਰਥ ਤੋਂ ਬਣਦੀ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q003": {
    "hi": {
      "stem": "दक्कन के कम वर्षा वाले भाग में मिट्टी नए नदी निक्षेप के बजाय पुरानी स्फटिकीय आग्नेय चट्टान पर सीधे बनती है। कौन-सा समूह संभावित है?",
      "options": {
        "Red and yellow soil": "लाल और पीली मिट्टी",
        "Khadar": "खादर",
        "Bhangar": "बांगर",
        "Deltaic alluvium": "डेल्टाई जलोढ़"
      },
      "explanation": "लाल-पीली मिट्टी चट्टानों के अपक्षय से जुड़ी है; अन्य विकल्प नदी-निक्षेपित जलोढ़ हैं।"
    },
    "pa": {
      "stem": "ਦੱਕਣ ਦੇ ਘੱਟ ਵਰਖਾ ਵਾਲੇ ਹਿੱਸੇ ਵਿੱਚ ਮਿੱਟੀ ਨਵੇਂ ਦਰਿਆਈ ਨਿਖੇਪ ਦੀ ਥਾਂ ਪੁਰਾਣੀ ਸਫ਼ਟਿਕੀ ਅਗਨੀ ਚੱਟਾਨ ਉੱਤੇ ਸਿੱਧੀ ਬਣਦੀ ਹੈ। ਕਿਹੜਾ ਸਮੂਹ ਸੰਭਾਵਿਤ ਹੈ?",
      "options": {
        "Red and yellow soil": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ",
        "Khadar": "ਖਾਦਰ",
        "Bhangar": "ਬਾਂਗਰ",
        "Deltaic alluvium": "ਡੈਲਟਾਈ ਜਲੋੜ"
      },
      "explanation": "ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਚੱਟਾਨਾਂ ਦੇ ਅਪਖੰਡਨ ਨਾਲ ਜੁੜੀ ਹੈ; ਹੋਰ ਚੋਣਾਂ ਦਰਿਆਈ ਜਲੋੜ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q004": {
    "hi": {
      "stem": "लाल और पीली मिट्टी की मूल उत्पत्ति का कौन-सा क्रम सही है?",
      "options": {
        "Crystalline igneous rock → weathering → red or yellow soil development": "स्फटिकीय आग्नेय चट्टान → अपक्षय → लाल या पीली मिट्टी का विकास",
        "River flood → fresh silt → regur": "नदी बाढ़ → नई गाद → रेगुर",
        "Coral reef → uplift → khadar": "प्रवाल भित्ति → उत्थान → खादर",
        "Glacier melt → dune formation → laterite": "हिमनद पिघलना → टीला निर्माण → लैटेराइट"
      },
      "explanation": "आग्नेय चट्टानों का अपक्षय उपयुक्त जलवायु में लाल-पीली मिट्टी का मूल पदार्थ देता है।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਦੀ ਮੂਲ ਉਤਪੱਤੀ ਦਾ ਕਿਹੜਾ ਕ੍ਰਮ ਸਹੀ ਹੈ?",
      "options": {
        "Crystalline igneous rock → weathering → red or yellow soil development": "ਸਫ਼ਟਿਕੀ ਅਗਨੀ ਚੱਟਾਨ → ਅਪਖੰਡਨ → ਲਾਲ ਜਾਂ ਪੀਲੀ ਮਿੱਟੀ ਦਾ ਵਿਕਾਸ",
        "River flood → fresh silt → regur": "ਦਰਿਆਈ ਹੜ੍ਹ → ਨਵੀਂ ਗਾਰ → ਰੇਗੁਰ",
        "Coral reef → uplift → khadar": "ਮੂੰਗੇ ਦੀ ਚੱਟਾਨ → ਉੱਪਰ ਉੱਠਣਾ → ਖਾਦਰ",
        "Glacier melt → dune formation → laterite": "ਹਿਮਨਦ ਪਿਘਲਣਾ → ਟਿੱਬਾ ਬਣਨਾ → ਲੈਟਰਾਈਟ"
      },
      "explanation": "ਅਗਨੀ ਚੱਟਾਨਾਂ ਦਾ ਅਪਖੰਡਨ ਢੁੱਕਵੇਂ ਜਲਵਾਯੂ ਵਿੱਚ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦਾ ਮੂਲ ਪਦਾਰਥ ਦਿੰਦਾ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q005": {
    "hi": {
      "stem": "लाल और पीली मिट्टी के निर्माण में मूल चट्टान महत्त्वपूर्ण क्यों है?",
      "options": {
        "It supplies the mineral material from which the soil develops": "वह मिट्टी बनने का खनिज पदार्थ देती है",
        "It fixes annual rainfall by itself": "वह अकेले वार्षिक वर्षा तय करती है",
        "It prevents all weathering": "वह सारा अपक्षय रोकती है",
        "It renews the soil through floods every year": "वह हर साल बाढ़ से मिट्टी नई करती है"
      },
      "explanation": "मूल चट्टान मिट्टी का प्रारंभिक खनिज पदार्थ देती है; वर्षा और बाढ़ अलग नियंत्रक हैं।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਬਣਨ ਵਿੱਚ ਮੂਲ ਚੱਟਾਨ ਅਹਿਮ ਕਿਉਂ ਹੈ?",
      "options": {
        "It supplies the mineral material from which the soil develops": "ਉਹ ਮਿੱਟੀ ਬਣਨ ਦਾ ਖਣਿਜ ਪਦਾਰਥ ਦਿੰਦੀ ਹੈ",
        "It fixes annual rainfall by itself": "ਉਹ ਇਕੱਲੀ ਸਾਲਾਨਾ ਵਰਖਾ ਤੈਅ ਕਰਦੀ ਹੈ",
        "It prevents all weathering": "ਉਹ ਸਾਰਾ ਅਪਖੰਡਨ ਰੋਕਦੀ ਹੈ",
        "It renews the soil through floods every year": "ਉਹ ਹਰ ਸਾਲ ਹੜ੍ਹਾਂ ਨਾਲ ਮਿੱਟੀ ਨਵੀਂ ਕਰਦੀ ਹੈ"
      },
      "explanation": "ਮੂਲ ਚੱਟਾਨ ਮਿੱਟੀ ਦਾ ਸ਼ੁਰੂਆਤੀ ਖਣਿਜ ਪਦਾਰਥ ਦਿੰਦੀ ਹੈ; ਵਰਖਾ ਅਤੇ ਹੜ੍ਹ ਵੱਖਰੇ ਨਿਯੰਤਰਕ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q006": {
    "hi": {
      "stem": "समान वर्षा वाले दो स्थानों में एक स्फटिकीय आग्नेय चट्टान और दूसरा नए नदी जलोढ़ पर है। सामान्य लाल-पीली मिट्टी कहाँ अधिक संभावित है?",
      "options": {
        "The site on crystalline igneous rock": "स्फटिकीय आग्नेय चट्टान वाला स्थान",
        "The site on fresh river alluvium": "नए नदी जलोढ़ वाला स्थान",
        "Both must form khadar": "दोनों में अवश्य खादर बनेगी",
        "Parent material has no effect on soil formation": "मूल पदार्थ मिट्टी निर्माण को प्रभावित नहीं करता"
      },
      "explanation": "समान वर्षा में मूल पदार्थ का अंतर महत्त्वपूर्ण है; चट्टानी स्थान लाल-पीली और नया नदी पदार्थ जलोढ़ मिट्टी के अनुकूल है।"
    },
    "pa": {
      "stem": "ਇੱਕੋ ਵਰਖਾ ਵਾਲੀਆਂ ਦੋ ਥਾਵਾਂ ਵਿੱਚ ਇੱਕ ਸਫ਼ਟਿਕੀ ਅਗਨੀ ਚੱਟਾਨ ਅਤੇ ਦੂਜੀ ਨਵੇਂ ਦਰਿਆਈ ਜਲੋੜ ਉੱਤੇ ਹੈ। ਆਮ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਕਿੱਥੇ ਵੱਧ ਸੰਭਾਵਿਤ ਹੈ?",
      "options": {
        "The site on crystalline igneous rock": "ਸਫ਼ਟਿਕੀ ਅਗਨੀ ਚੱਟਾਨ ਵਾਲੀ ਥਾਂ",
        "The site on fresh river alluvium": "ਨਵੇਂ ਦਰਿਆਈ ਜਲੋੜ ਵਾਲੀ ਥਾਂ",
        "Both must form khadar": "ਦੋਵਾਂ ਵਿੱਚ ਲਾਜ਼ਮੀ ਖਾਦਰ ਬਣੇਗੀ",
        "Parent material has no effect on soil formation": "ਮੂਲ ਪਦਾਰਥ ਮਿੱਟੀ ਬਣਨ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਨਹੀਂ ਕਰਦਾ"
      },
      "explanation": "ਇੱਕੋ ਵਰਖਾ ਵਿੱਚ ਮੂਲ ਪਦਾਰਥ ਦਾ ਫ਼ਰਕ ਅਹਿਮ ਹੈ; ਚੱਟਾਨੀ ਥਾਂ ਲਾਲ-ਪੀਲੀ ਅਤੇ ਨਵਾਂ ਦਰਿਆਈ ਪਦਾਰਥ ਜਲੋੜ ਮਿੱਟੀ ਲਈ ਢੁੱਕਵਾਂ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q007": {
    "hi": {
      "stem": "लाल और पीली मिट्टी सामान्यतः कैसी वर्षा वाले क्षेत्रों में विकसित होती है?",
      "options": {
        "Low rainfall": "कम वर्षा",
        "Very high rainfall only": "केवल बहुत अधिक वर्षा",
        "Permanent snowfall": "स्थायी हिमपात",
        "Daily river flooding": "रोज नदी की बाढ़"
      },
      "explanation": "दक्कन के कम वर्षा वाले स्फटिकीय क्षेत्रों में लाल-पीली मिट्टी सामान्य है।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਆਮ ਤੌਰ 'ਤੇ ਕਿਹੋ ਜਿਹੀ ਵਰਖਾ ਵਾਲੇ ਖੇਤਰਾਂ ਵਿੱਚ ਵਿਕਸਦੀ ਹੈ?",
      "options": {
        "Low rainfall": "ਘੱਟ ਵਰਖਾ",
        "Very high rainfall only": "ਸਿਰਫ਼ ਬਹੁਤ ਵੱਧ ਵਰਖਾ",
        "Permanent snowfall": "ਸਥਾਈ ਬਰਫ਼ਬਾਰੀ",
        "Daily river flooding": "ਰੋਜ਼ ਦਰਿਆਈ ਹੜ੍ਹ"
      },
      "explanation": "ਦੱਕਣ ਦੇ ਘੱਟ ਵਰਖਾ ਵਾਲੇ ਸਫ਼ਟਿਕੀ ਖੇਤਰਾਂ ਵਿੱਚ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਆਮ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q008": {
    "hi": {
      "stem": "लाल और पीली मिट्टी के सामान्य निर्माण से कौन-सी जलवायु दशा मेल खाती है?",
      "options": {
        "A relatively dry tropical setting with low rainfall": "कम वर्षा वाला अपेक्षाकृत शुष्क उष्णकटिबंधीय क्षेत्र",
        "A permanently frozen polar setting": "स्थायी जमा हुआ ध्रुवीय क्षेत्र",
        "A constantly flooded river delta only": "केवल लगातार जलमग्न नदी डेल्टा",
        "A very wet mountain rainforest only": "केवल बहुत नम पर्वतीय वर्षावन"
      },
      "explanation": "कम वर्षा और स्फटिकीय मूल पदार्थ इस मिट्टी के उपयोगी निर्माण-संकेत हैं।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਆਮ ਬਣਨ ਨਾਲ ਕਿਹੜੀ ਜਲਵਾਯੂ ਹਾਲਤ ਮੇਲ ਖਾਂਦੀ ਹੈ?",
      "options": {
        "A relatively dry tropical setting with low rainfall": "ਘੱਟ ਵਰਖਾ ਵਾਲਾ ਮੁਕਾਬਲਤਨ ਖ਼ੁਸ਼ਕ ਗਰਮ ਖੰਡੀ ਖੇਤਰ",
        "A permanently frozen polar setting": "ਪੱਕਾ ਜੰਮਿਆ ਧਰੁਵੀ ਖੇਤਰ",
        "A constantly flooded river delta only": "ਸਿਰਫ਼ ਲਗਾਤਾਰ ਡੁੱਬਿਆ ਦਰਿਆਈ ਡੈਲਟਾ",
        "A very wet mountain rainforest only": "ਸਿਰਫ਼ ਬਹੁਤ ਸਿੱਲ੍ਹਾ ਪਹਾੜੀ ਵਰਖਾ-ਜੰਗਲ"
      },
      "explanation": "ਘੱਟ ਵਰਖਾ ਅਤੇ ਸਫ਼ਟਿਕੀ ਮੂਲ ਪਦਾਰਥ ਇਸ ਮਿੱਟੀ ਦੇ ਲਾਭਦਾਇਕ ਬਣਤਰੀ ਸੰਕੇਤ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q009": {
    "hi": {
      "stem": "लाल और पीली मिट्टी पहचानने में कम वर्षा उपयोगी संकेत क्यों है?",
      "options": {
        "Its standard formation zone includes low-rainfall parts of the Deccan plateau": "उसके सामान्य निर्माण क्षेत्र में दक्कन पठार के कम वर्षा वाले भाग आते हैं",
        "It forms only under permanent snow": "वह केवल स्थायी बर्फ में बनती है",
        "Low rainfall automatically produces alluvial soil": "कम वर्षा अपने आप जलोढ़ मिट्टी बनाती है",
        "Rainfall has no relation to soil formation": "वर्षा का मिट्टी निर्माण से संबंध नहीं"
      },
      "explanation": "इस मिट्टी का सामान्य भूगोल दक्कन के कम वर्षा वाले चट्टानी भागों से जुड़ा है।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਪਛਾਣਨ ਵਿੱਚ ਘੱਟ ਵਰਖਾ ਲਾਭਦਾਇਕ ਸੰਕੇਤ ਕਿਉਂ ਹੈ?",
      "options": {
        "Its standard formation zone includes low-rainfall parts of the Deccan plateau": "ਉਸ ਦੇ ਆਮ ਬਣਨ ਵਾਲੇ ਖੇਤਰ ਵਿੱਚ ਦੱਕਣ ਪਠਾਰ ਦੇ ਘੱਟ ਵਰਖਾ ਵਾਲੇ ਹਿੱਸੇ ਆਉਂਦੇ ਹਨ",
        "It forms only under permanent snow": "ਉਹ ਸਿਰਫ਼ ਸਥਾਈ ਬਰਫ਼ ਵਿੱਚ ਬਣਦੀ ਹੈ",
        "Low rainfall automatically produces alluvial soil": "ਘੱਟ ਵਰਖਾ ਆਪਣੇ ਆਪ ਜਲੋੜ ਮਿੱਟੀ ਬਣਾਉਂਦੀ ਹੈ",
        "Rainfall has no relation to soil formation": "ਵਰਖਾ ਦਾ ਮਿੱਟੀ ਬਣਨ ਨਾਲ ਸਬੰਧ ਨਹੀਂ"
      },
      "explanation": "ਇਸ ਮਿੱਟੀ ਦਾ ਆਮ ਭੂਗੋਲ ਦੱਕਣ ਦੇ ਘੱਟ ਵਰਖਾ ਵਾਲੇ ਚੱਟਾਨੀ ਹਿੱਸਿਆਂ ਨਾਲ ਜੁੜਿਆ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q010": {
    "hi": {
      "stem": "स्फटिकीय चट्टानों और अपेक्षाकृत कम वर्षा वाले पठार में लैटेराइट से अधिक संभावित मिट्टी कौन-सी है?",
      "options": {
        "Red and yellow soil": "लाल और पीली मिट्टी",
        "Laterite soil": "लैटेराइट मिट्टी",
        "Khadar": "खादर",
        "Deltaic alluvium": "डेल्टाई जलोढ़"
      },
      "explanation": "लैटेराइट की तीव्र निक्षालन दशाओं की तुलना में ये संकेत लाल-पीली मिट्टी के अधिक अनुकूल हैं।"
    },
    "pa": {
      "stem": "ਸਫ਼ਟਿਕੀ ਚੱਟਾਨਾਂ ਅਤੇ ਮੁਕਾਬਲਤਨ ਘੱਟ ਵਰਖਾ ਵਾਲੇ ਪਠਾਰ ਵਿੱਚ ਲੈਟਰਾਈਟ ਨਾਲੋਂ ਵੱਧ ਸੰਭਾਵਿਤ ਮਿੱਟੀ ਕਿਹੜੀ ਹੈ?",
      "options": {
        "Red and yellow soil": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ",
        "Laterite soil": "ਲੈਟਰਾਈਟ ਮਿੱਟੀ",
        "Khadar": "ਖਾਦਰ",
        "Deltaic alluvium": "ਡੈਲਟਾਈ ਜਲੋੜ"
      },
      "explanation": "ਲੈਟਰਾਈਟ ਦੀ ਤੀਬਰ ਧੁਲਾਈ ਵਾਲੀ ਹਾਲਤ ਨਾਲੋਂ ਇਹ ਸੰਕੇਤ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਲਈ ਵੱਧ ਢੁੱਕਵੇਂ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q011": {
    "hi": {
      "stem": "लाल और पीली मिट्टी की निर्माण-दशाओं का सबसे अच्छा संयोजन क्या है?",
      "options": {
        "Crystalline igneous rocks and relatively low rainfall": "स्फटिकीय आग्नेय चट्टानें और अपेक्षाकृत कम वर्षा",
        "Recent river silt and annual floods": "नई नदी गाद और वार्षिक बाढ़",
        "Heavy rainfall and intense leaching only": "केवल भारी वर्षा और तीव्र निक्षालन",
        "Permanent ice and glacial deposition": "स्थायी बर्फ और हिमनदीय निक्षेपण"
      },
      "explanation": "मूल चट्टान तथा कम वर्षा का मेल इस मिट्टी की सामान्य पहचान है।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਬਣਨ ਦੀਆਂ ਹਾਲਤਾਂ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਸੁਮੇਲ ਕੀ ਹੈ?",
      "options": {
        "Crystalline igneous rocks and relatively low rainfall": "ਸਫ਼ਟਿਕੀ ਅਗਨੀ ਚੱਟਾਨਾਂ ਅਤੇ ਮੁਕਾਬਲਤਨ ਘੱਟ ਵਰਖਾ",
        "Recent river silt and annual floods": "ਨਵੀਂ ਦਰਿਆਈ ਗਾਰ ਅਤੇ ਸਾਲਾਨਾ ਹੜ੍ਹ",
        "Heavy rainfall and intense leaching only": "ਸਿਰਫ਼ ਭਾਰੀ ਵਰਖਾ ਅਤੇ ਤੀਬਰ ਧੁਲਾਈ",
        "Permanent ice and glacial deposition": "ਸਥਾਈ ਬਰਫ਼ ਅਤੇ ਹਿਮਨਦੀ ਨਿਖੇਪਣ"
      },
      "explanation": "ਮੂਲ ਚੱਟਾਨ ਅਤੇ ਘੱਟ ਵਰਖਾ ਦਾ ਮੇਲ ਇਸ ਮਿੱਟੀ ਦੀ ਆਮ ਪਛਾਣ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q012": {
    "hi": {
      "stem": "स्थान क कम वर्षा वाले दक्कन में स्फटिकीय चट्टान पर है; ख बहुत नम, तीव्र निक्षालन वाली ढाल पर है। लाल-पीली मिट्टी से कौन अधिक मेल खाता है?",
      "options": {
        "Site A": "स्थान क",
        "Site B": "स्थान ख",
        "Both equally for the same reason": "एक ही कारण से दोनों समान",
        "Neither because rainfall never affects soil": "कोई नहीं, क्योंकि वर्षा मिट्टी प्रभावित नहीं करती"
      },
      "explanation": "क लाल-पीली मिट्टी की सामान्य दशाओं से, जबकि ख लैटेराइट निर्माण से अधिक मेल खाता है।"
    },
    "pa": {
      "stem": "ਥਾਂ ੳ ਘੱਟ ਵਰਖਾ ਵਾਲੇ ਦੱਕਣ ਵਿੱਚ ਸਫ਼ਟਿਕੀ ਚੱਟਾਨ ਉੱਤੇ ਹੈ; ਅ ਬਹੁਤ ਸਿੱਲ੍ਹੀ, ਤੀਬਰ ਧੁਲਾਈ ਵਾਲੀ ਢਲਾਣ ਉੱਤੇ ਹੈ। ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਨਾਲ ਕਿਹੜੀ ਵੱਧ ਮੇਲ ਖਾਂਦੀ ਹੈ?",
      "options": {
        "Site A": "ਥਾਂ ੳ",
        "Site B": "ਥਾਂ ਅ",
        "Both equally for the same reason": "ਇੱਕੋ ਕਾਰਨ ਨਾਲ ਦੋਵੇਂ ਇੱਕੋ",
        "Neither because rainfall never affects soil": "ਕੋਈ ਨਹੀਂ, ਕਿਉਂਕਿ ਵਰਖਾ ਮਿੱਟੀ ਪ੍ਰਭਾਵਿਤ ਨਹੀਂ ਕਰਦੀ"
      },
      "explanation": "ੳ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੀਆਂ ਆਮ ਹਾਲਤਾਂ ਨਾਲ, ਜਦਕਿ ਅ ਲੈਟਰਾਈਟ ਬਣਨ ਨਾਲ ਵੱਧ ਮੇਲ ਖਾਂਦੀ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q013": {
    "hi": {
      "stem": "लाल मिट्टी का विशिष्ट लाल रंग किससे आता है?",
      "options": {
        "Iron compounds in the soil": "मिट्टी के लौह यौगिकों से",
        "Calcium carbonate alone": "केवल कैल्शियम कार्बोनेट से",
        "Fresh river humus": "नदी के नए ह्यूमस से",
        "Sea salt": "समुद्री नमक से"
      },
      "explanation": "मिट्टी में लौह यौगिकों का वितरण और ऑक्सीकरण लाल रंग देते हैं।"
    },
    "pa": {
      "stem": "ਲਾਲ ਮਿੱਟੀ ਦਾ ਵਿਸ਼ੇਸ਼ ਲਾਲ ਰੰਗ ਕਿਸ ਤੋਂ ਆਉਂਦਾ ਹੈ?",
      "options": {
        "Iron compounds in the soil": "ਮਿੱਟੀ ਦੇ ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਤੋਂ",
        "Calcium carbonate alone": "ਸਿਰਫ਼ ਕੈਲਸ਼ੀਅਮ ਕਾਰਬੋਨੇਟ ਤੋਂ",
        "Fresh river humus": "ਦਰਿਆ ਦੇ ਨਵੇਂ ਹਿਊਮਸ ਤੋਂ",
        "Sea salt": "ਸਮੁੰਦਰੀ ਲੂਣ ਤੋਂ"
      },
      "explanation": "ਮਿੱਟੀ ਵਿੱਚ ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਦੀ ਵੰਡ ਅਤੇ ਆਕਸੀਕਰਨ ਲਾਲ ਰੰਗ ਦਿੰਦੇ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q014": {
    "hi": {
      "stem": "लाल मिट्टी का लाल रंग किस तत्त्व के फैलाव से आता है?",
      "options": {
        "Iron": "लोहा",
        "Gold": "सोना",
        "Sodium": "सोडियम",
        "Carbon": "कार्बन"
      },
      "explanation": "मिट्टी में फैले लौह यौगिक लाल रंग का मुख्य कारण हैं।"
    },
    "pa": {
      "stem": "ਲਾਲ ਮਿੱਟੀ ਦਾ ਲਾਲ ਰੰਗ ਕਿਹੜੇ ਤੱਤ ਦੇ ਫੈਲਾਅ ਤੋਂ ਆਉਂਦਾ ਹੈ?",
      "options": {
        "Iron": "ਲੋਹਾ",
        "Gold": "ਸੋਨਾ",
        "Sodium": "ਸੋਡੀਅਮ",
        "Carbon": "ਕਾਰਬਨ"
      },
      "explanation": "ਮਿੱਟੀ ਵਿੱਚ ਫੈਲੇ ਲੋਹੇ ਦੇ ਯੋਗਿਕ ਲਾਲ ਰੰਗ ਦਾ ਮੁੱਖ ਕਾਰਨ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q015": {
    "hi": {
      "stem": "स्फटिकीय चट्टान स्वयं चमकीली लाल न हो तो भी उससे बनी मिट्टी लाल क्यों दिख सकती है?",
      "options": {
        "Iron becomes diffused through the soil material during weathering": "अपक्षय के दौरान लोहा मिट्टी के पदार्थ में फैलता है",
        "River floods paint the soil red": "नदी की बाढ़ मिट्टी को लाल रंगती है",
        "The soil contains no minerals": "मिट्टी में खनिज नहीं हैं",
        "Clay automatically becomes red without iron": "लोहे के बिना चिकनी मिट्टी अपने आप लाल होती है"
      },
      "explanation": "अपक्षय में लौह यौगिकों का फैलाव और ऑक्सीकरण मिट्टी का रंग बदलते हैं।"
    },
    "pa": {
      "stem": "ਸਫ਼ਟਿਕੀ ਚੱਟਾਨ ਆਪ ਚਮਕੀਲੀ ਲਾਲ ਨਾ ਹੋਵੇ ਤਾਂ ਵੀ ਉਸ ਤੋਂ ਬਣੀ ਮਿੱਟੀ ਲਾਲ ਕਿਉਂ ਦਿਸ ਸਕਦੀ ਹੈ?",
      "options": {
        "Iron becomes diffused through the soil material during weathering": "ਅਪਖੰਡਨ ਦੌਰਾਨ ਲੋਹਾ ਮਿੱਟੀ ਦੇ ਪਦਾਰਥ ਵਿੱਚ ਫੈਲਦਾ ਹੈ",
        "River floods paint the soil red": "ਦਰਿਆਈ ਹੜ੍ਹ ਮਿੱਟੀ ਲਾਲ ਰੰਗਦੇ ਹਨ",
        "The soil contains no minerals": "ਮਿੱਟੀ ਵਿੱਚ ਖਣਿਜ ਨਹੀਂ ਹਨ",
        "Clay automatically becomes red without iron": "ਲੋਹੇ ਤੋਂ ਬਿਨਾਂ ਚੀਕਣੀ ਮਿੱਟੀ ਆਪਣੇ ਆਪ ਲਾਲ ਹੁੰਦੀ ਹੈ"
      },
      "explanation": "ਅਪਖੰਡਨ ਵਿੱਚ ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਦਾ ਫੈਲਾਅ ਅਤੇ ਆਕਸੀਕਰਨ ਮਿੱਟੀ ਦਾ ਰੰਗ ਬਦਲਦੇ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q016": {
    "hi": {
      "stem": "कौन-सा संकेत लाल मिट्टी के रंग को सबसे सीधे समझाता है?",
      "options": {
        "Oxidised iron spread through the soil": "मिट्टी में फैला ऑक्सीकृत लोहा",
        "Annual renewal by river silt": "नदी गाद से वार्षिक नवीकरण",
        "High calcium nodules only": "केवल अधिक कैल्शियम ग्रंथियाँ",
        "Permanent waterlogging": "स्थायी जलभराव"
      },
      "explanation": "ऑक्सीकृत लौह यौगिक लाल रंग का प्रत्यक्ष कारण हैं।"
    },
    "pa": {
      "stem": "ਕਿਹੜਾ ਸੰਕੇਤ ਲਾਲ ਮਿੱਟੀ ਦੇ ਰੰਗ ਨੂੰ ਸਭ ਤੋਂ ਸਿੱਧਾ ਸਮਝਾਉਂਦਾ ਹੈ?",
      "options": {
        "Oxidised iron spread through the soil": "ਮਿੱਟੀ ਵਿੱਚ ਫੈਲਿਆ ਆਕਸੀਕ੍ਰਿਤ ਲੋਹਾ",
        "Annual renewal by river silt": "ਦਰਿਆਈ ਗਾਰ ਨਾਲ ਸਾਲਾਨਾ ਨਵੀਨੀਕਰਨ",
        "High calcium nodules only": "ਸਿਰਫ਼ ਵੱਧ ਕੈਲਸ਼ੀਅਮ ਦੀਆਂ ਗੰਢਾਂ",
        "Permanent waterlogging": "ਪੱਕਾ ਪਾਣੀ ਦਾ ਭਰਾਅ"
      },
      "explanation": "ਆਕਸੀਕ੍ਰਿਤ ਲੋਹੇ ਦੇ ਯੋਗਿਕ ਲਾਲ ਰੰਗ ਦਾ ਸਿੱਧਾ ਕਾਰਨ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q017": {
    "hi": {
      "stem": "पश्चिमी घाट के संदर्भ में कौन-सा मिट्टी–विशेषता युग्म सही है?",
      "options": {
        "Red soil — colour from iron diffusion": "लाल मिट्टी — लोहे के फैलाव से रंग",
        "Black soil — red colour from iron diffusion": "काली मिट्टी — लोहे के फैलाव से लाल रंग",
        "Khadar — red colour from lava": "खादर — लावा से लाल रंग",
        "Laterite — yellow colour only from river silt": "लैटेराइट — केवल नदी गाद से पीला रंग"
      },
      "explanation": "लाल मिट्टी का रंग लौह यौगिकों से जुड़ा है; अन्य युग्म गलत कारण जोड़ते हैं।"
    },
    "pa": {
      "stem": "ਪੱਛਮੀ ਘਾਟ ਦੇ ਸੰਦਰਭ ਵਿੱਚ ਕਿਹੜਾ ਮਿੱਟੀ–ਵਿਸ਼ੇਸ਼ਤਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Red soil — colour from iron diffusion": "ਲਾਲ ਮਿੱਟੀ — ਲੋਹੇ ਦੇ ਫੈਲਾਅ ਤੋਂ ਰੰਗ",
        "Black soil — red colour from iron diffusion": "ਕਾਲੀ ਮਿੱਟੀ — ਲੋਹੇ ਦੇ ਫੈਲਾਅ ਤੋਂ ਲਾਲ ਰੰਗ",
        "Khadar — red colour from lava": "ਖਾਦਰ — ਲਾਵੇ ਤੋਂ ਲਾਲ ਰੰਗ",
        "Laterite — yellow colour only from river silt": "ਲੈਟਰਾਈਟ — ਸਿਰਫ਼ ਦਰਿਆਈ ਗਾਰ ਤੋਂ ਪੀਲਾ ਰੰਗ"
      },
      "explanation": "ਲਾਲ ਮਿੱਟੀ ਦਾ ਰੰਗ ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਨਾਲ ਜੁੜਿਆ ਹੈ; ਹੋਰ ਜੋੜੇ ਗ਼ਲਤ ਕਾਰਨ ਜੋੜਦੇ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q018": {
    "hi": {
      "stem": "स्फटिकीय चट्टान पर बनी मिट्टी नए नदी निक्षेप के बिना गहरी लाल है। रंग का सबसे उचित कारण क्या है?",
      "options": {
        "Oxidation and diffusion of iron in the soil material": "मिट्टी के पदार्थ में लोहे का ऑक्सीकरण और फैलाव",
        "Annual flood deposition": "वार्षिक बाढ़ निक्षेपण",
        "Accumulation of coral fragments": "प्रवाल टुकड़ों का संचय",
        "Permanent freezing of mineral particles": "खनिज कणों का स्थायी जमना"
      },
      "explanation": "लोहे का ऑक्सीकरण और वितरण बिना नए नदी निक्षेप के भी लाल रंग दे सकता है।"
    },
    "pa": {
      "stem": "ਸਫ਼ਟਿਕੀ ਚੱਟਾਨ ਉੱਤੇ ਬਣੀ ਮਿੱਟੀ ਨਵੇਂ ਦਰਿਆਈ ਨਿਖੇਪ ਤੋਂ ਬਿਨਾਂ ਗੂੜ੍ਹੀ ਲਾਲ ਹੈ। ਰੰਗ ਦਾ ਸਭ ਤੋਂ ਢੁੱਕਵਾਂ ਕਾਰਨ ਕੀ ਹੈ?",
      "options": {
        "Oxidation and diffusion of iron in the soil material": "ਮਿੱਟੀ ਦੇ ਪਦਾਰਥ ਵਿੱਚ ਲੋਹੇ ਦਾ ਆਕਸੀਕਰਨ ਅਤੇ ਫੈਲਾਅ",
        "Annual flood deposition": "ਸਾਲਾਨਾ ਹੜ੍ਹ ਨਿਖੇਪਣ",
        "Accumulation of coral fragments": "ਮੂੰਗੇ ਦੇ ਟੁਕੜਿਆਂ ਦਾ ਇਕੱਠ",
        "Permanent freezing of mineral particles": "ਖਣਿਜ ਕਣਾਂ ਦਾ ਪੱਕਾ ਜੰਮਣਾ"
      },
      "explanation": "ਲੋਹੇ ਦਾ ਆਕਸੀਕਰਨ ਅਤੇ ਵੰਡ ਨਵੇਂ ਦਰਿਆਈ ਨਿਖੇਪ ਤੋਂ ਬਿਨਾਂ ਵੀ ਲਾਲ ਰੰਗ ਦੇ ਸਕਦੇ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q019": {
    "hi": {
      "stem": "लाल मिट्टी पीली पड़ने पर लोहे का कौन-सा बदलाव जिम्मेदार है?",
      "options": {
        "Hydration of iron compounds": "लौह यौगिकों का जलयोजन",
        "Complete loss of all iron": "सारे लोहे का पूर्ण अभाव",
        "Replacement of iron by coal": "लोहे की जगह कोयला आना",
        "Annual river flooding": "वार्षिक नदी बाढ़"
      },
      "explanation": "जलयोजित लौह यौगिक मिट्टी को पीला आभास देते हैं।"
    },
    "pa": {
      "stem": "ਲਾਲ ਮਿੱਟੀ ਪੀਲੀ ਪੈਣ ਉੱਤੇ ਲੋਹੇ ਦਾ ਕਿਹੜਾ ਬਦਲਾਅ ਜ਼ਿੰਮੇਵਾਰ ਹੈ?",
      "options": {
        "Hydration of iron compounds": "ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਦਾ ਜਲਯੋਜਨ",
        "Complete loss of all iron": "ਸਾਰੇ ਲੋਹੇ ਦਾ ਪੂਰਾ ਅਭਾਵ",
        "Replacement of iron by coal": "ਲੋਹੇ ਦੀ ਥਾਂ ਕੋਲਾ ਆਉਣਾ",
        "Annual river flooding": "ਸਾਲਾਨਾ ਦਰਿਆਈ ਹੜ੍ਹ"
      },
      "explanation": "ਪਾਣੀ ਨਾਲ ਜੁੜੇ ਲੋਹੇ ਦੇ ਯੋਗਿਕ ਮਿੱਟੀ ਨੂੰ ਪੀਲੀ ਦਿੱਖ ਦਿੰਦੇ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q020": {
    "hi": {
      "stem": "पीली मिट्टी लाल मिट्टी से संबंधित है, पर उसमें लोहे की कौन-सी अवस्था रंग बदलती है?",
      "options": {
        "Hydrated": "जलयोजित",
        "Absent": "अनुपस्थित",
        "Frozen": "जमा हुआ",
        "Replaced by limestone": "चूना पत्थर से प्रतिस्थापित"
      },
      "explanation": "लौह यौगिकों का जलयोजन पीले रंग से जुड़ा है।"
    },
    "pa": {
      "stem": "ਪੀਲੀ ਮਿੱਟੀ ਲਾਲ ਮਿੱਟੀ ਨਾਲ ਜੁੜੀ ਹੈ, ਪਰ ਉਸ ਵਿੱਚ ਲੋਹੇ ਦੀ ਕਿਹੜੀ ਹਾਲਤ ਰੰਗ ਬਦਲਦੀ ਹੈ?",
      "options": {
        "Hydrated": "ਜਲਯੋਜਿਤ",
        "Absent": "ਗ਼ੈਰਮੌਜੂਦ",
        "Frozen": "ਜੰਮਿਆ",
        "Replaced by limestone": "ਚੂਨਾ ਪੱਥਰ ਨਾਲ ਬਦਲਿਆ"
      },
      "explanation": "ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਦਾ ਪਾਣੀ ਨਾਲ ਜੁੜਨਾ ਪੀਲੇ ਰੰਗ ਨਾਲ ਸਬੰਧਤ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q021": {
    "hi": {
      "stem": "एक ही मिट्टी-परिवार एक स्थान पर लाल और दूसरे पर पीला क्यों दिख सकता है?",
      "options": {
        "The state of hydration of iron compounds can differ": "लौह यौगिकों के जलयोजन की अवस्था अलग हो सकती है",
        "One area contains no minerals": "एक क्षेत्र में खनिज नहीं होते",
        "Yellow soil must be river-deposited": "पीली मिट्टी अवश्य नदी-निक्षेपित है",
        "Red soil contains no water at all": "लाल मिट्टी में बिल्कुल पानी नहीं होता"
      },
      "explanation": "लोहे की अवस्था बदलने से समान मूल वाली मिट्टी का रंग अलग हो सकता है।"
    },
    "pa": {
      "stem": "ਇੱਕੋ ਮਿੱਟੀ-ਪਰਿਵਾਰ ਇੱਕ ਥਾਂ ਲਾਲ ਅਤੇ ਦੂਜੀ ਥਾਂ ਪੀਲਾ ਕਿਉਂ ਦਿਸ ਸਕਦਾ ਹੈ?",
      "options": {
        "The state of hydration of iron compounds can differ": "ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਦੇ ਜਲਯੋਜਨ ਦੀ ਹਾਲਤ ਵੱਖਰੀ ਹੋ ਸਕਦੀ ਹੈ",
        "One area contains no minerals": "ਇੱਕ ਖੇਤਰ ਵਿੱਚ ਖਣਿਜ ਨਹੀਂ ਹੁੰਦੇ",
        "Yellow soil must be river-deposited": "ਪੀਲੀ ਮਿੱਟੀ ਲਾਜ਼ਮੀ ਦਰਿਆਈ ਨਿਖੇਪ ਹੈ",
        "Red soil contains no water at all": "ਲਾਲ ਮਿੱਟੀ ਵਿੱਚ ਬਿਲਕੁਲ ਪਾਣੀ ਨਹੀਂ ਹੁੰਦਾ"
      },
      "explanation": "ਲੋਹੇ ਦੀ ਹਾਲਤ ਬਦਲਣ ਨਾਲ ਇੱਕੋ ਮੂਲ ਦੀ ਮਿੱਟੀ ਦਾ ਰੰਗ ਵੱਖ ਹੋ ਸਕਦਾ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q022": {
    "hi": {
      "stem": "लाल-पीली मिट्टी के पीले रंग की सही व्याख्या कौन-सी है?",
      "options": {
        "Hydrated iron gives the soil a yellowish appearance": "जलयोजित लोहा पीला आभास देता है",
        "Calcium nodules create all yellow soil": "कैल्शियम ग्रंथियाँ सारी पीली मिट्टी बनाती हैं",
        "River humus is the only cause": "केवल नदी का ह्यूमस कारण है",
        "Yellow colour proves the soil is alluvial": "पीला रंग जलोढ़ मिट्टी सिद्ध करता है"
      },
      "explanation": "पीला रंग लौह यौगिकों के जलयोजन से जुड़ा है, केवल नदी निक्षेपण से नहीं।"
    },
    "pa": {
      "stem": "ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਪੀਲੇ ਰੰਗ ਦੀ ਸਹੀ ਵਿਆਖਿਆ ਕਿਹੜੀ ਹੈ?",
      "options": {
        "Hydrated iron gives the soil a yellowish appearance": "ਜਲਯੋਜਿਤ ਲੋਹਾ ਪੀਲੀ ਦਿੱਖ ਦਿੰਦਾ ਹੈ",
        "Calcium nodules create all yellow soil": "ਕੈਲਸ਼ੀਅਮ ਦੀਆਂ ਗੰਢਾਂ ਸਾਰੀ ਪੀਲੀ ਮਿੱਟੀ ਬਣਾਉਂਦੀਆਂ ਹਨ",
        "River humus is the only cause": "ਸਿਰਫ਼ ਦਰਿਆਈ ਹਿਊਮਸ ਕਾਰਨ ਹੈ",
        "Yellow colour proves the soil is alluvial": "ਪੀਲਾ ਰੰਗ ਜਲੋੜ ਮਿੱਟੀ ਸਾਬਤ ਕਰਦਾ ਹੈ"
      },
      "explanation": "ਪੀਲਾ ਰੰਗ ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਦੇ ਜਲਯੋਜਨ ਨਾਲ ਜੁੜਿਆ ਹੈ, ਸਿਰਫ਼ ਦਰਿਆਈ ਨਿਖੇਪਣ ਨਾਲ ਨਹੀਂ।"
    }
  },
  "GEO-SOI-001-CP004-Q023": {
    "hi": {
      "stem": "स्फटिकीय चट्टान से बनी मिट्टी अधिक नम स्थानीय दशा में लाल से पीली पड़ती है। कौन-सी प्रक्रिया उचित है?",
      "options": {
        "Greater hydration of iron compounds": "लौह यौगिकों का अधिक जलयोजन",
        "Loss of every iron mineral": "हर लौह खनिज का अभाव",
        "Fresh basalt eruption": "नया बेसाल्ट उद्गार",
        "Annual deposition of new silt": "हर साल नई गाद का जमना"
      },
      "explanation": "अधिक नम जगह में लौह यौगिकों का अधिक जलयोजन पीला रंग समझाता है।"
    },
    "pa": {
      "stem": "ਸਫ਼ਟਿਕੀ ਚੱਟਾਨ ਤੋਂ ਬਣੀ ਮਿੱਟੀ ਵੱਧ ਸਿੱਲ੍ਹੀ ਸਥਾਨਕ ਹਾਲਤ ਵਿੱਚ ਲਾਲ ਤੋਂ ਪੀਲੀ ਪੈਂਦੀ ਹੈ। ਕਿਹੜੀ ਪ੍ਰਕਿਰਿਆ ਢੁੱਕਵੀਂ ਹੈ?",
      "options": {
        "Greater hydration of iron compounds": "ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਦਾ ਵੱਧ ਜਲਯੋਜਨ",
        "Loss of every iron mineral": "ਹਰ ਲੋਹੇ ਦੇ ਖਣਿਜ ਦਾ ਅਭਾਵ",
        "Fresh basalt eruption": "ਨਵਾਂ ਬਸਾਲਟ ਫੁੱਟਣਾ",
        "Annual deposition of new silt": "ਹਰ ਸਾਲ ਨਵੀਂ ਗਾਰ ਜਮ੍ਹਾਂ ਹੋਣਾ"
      },
      "explanation": "ਵੱਧ ਸਿੱਲ੍ਹੀ ਥਾਂ ਵਿੱਚ ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਦਾ ਵੱਧ ਜਲਯੋਜਨ ਪੀਲਾ ਰੰਗ ਸਮਝਾਉਂਦਾ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q024": {
    "hi": {
      "stem": "कथन देखें: I. लाल रंग लौह फैलाव और ऑक्सीकरण से जुड़ा है। II. लौह जलयोजन से पीला रंग बन सकता है। III. लाल और पीले रंग के लिए पूरी तरह अलग मूल चट्टानें जरूरी हैं। कौन-से सही हैं?",
      "options": {
        "I and II only": "केवल I और II",
        "I only": "केवल I",
        "II and III only": "केवल II और III",
        "I, II and III": "I, II और III"
      },
      "explanation": "पहले दो सही हैं; रंगों का अंतर समान मूल पदार्थ में लोहे की अवस्था से भी बन सकता है।"
    },
    "pa": {
      "stem": "ਕਥਨ ਵੇਖੋ: I. ਲਾਲ ਰੰਗ ਲੋਹੇ ਦੇ ਫੈਲਾਅ ਅਤੇ ਆਕਸੀਕਰਨ ਨਾਲ ਜੁੜਿਆ ਹੈ। II. ਲੋਹੇ ਦੇ ਜਲਯੋਜਨ ਨਾਲ ਪੀਲਾ ਰੰਗ ਬਣ ਸਕਦਾ ਹੈ। III. ਲਾਲ ਅਤੇ ਪੀਲੇ ਰੰਗ ਲਈ ਪੂਰੀਆਂ ਵੱਖਰੀਆਂ ਮੂਲ ਚੱਟਾਨਾਂ ਲਾਜ਼ਮੀ ਹਨ। ਕਿਹੜੇ ਸਹੀ ਹਨ?",
      "options": {
        "I and II only": "ਸਿਰਫ਼ I ਅਤੇ II",
        "I only": "ਸਿਰਫ਼ I",
        "II and III only": "ਸਿਰਫ਼ II ਅਤੇ III",
        "I, II and III": "I, II ਅਤੇ III"
      },
      "explanation": "ਪਹਿਲੇ ਦੋ ਸਹੀ ਹਨ; ਰੰਗਾਂ ਦਾ ਫ਼ਰਕ ਇੱਕੋ ਮੂਲ ਪਦਾਰਥ ਵਿੱਚ ਲੋਹੇ ਦੀ ਹਾਲਤ ਨਾਲ ਵੀ ਬਣ ਸਕਦਾ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q025": {
    "hi": {
      "stem": "दक्कन पठार के किस भाग में लाल और पीली मिट्टी व्यापक है?",
      "options": {
        "Eastern and southern parts": "पूर्वी और दक्षिणी भाग",
        "Only the far northern plains": "केवल सुदूर उत्तरी मैदान",
        "Only the western coastal delta": "केवल पश्चिमी तटीय डेल्टा",
        "Only the high Himalaya": "केवल ऊँचा हिमालय"
      },
      "explanation": "पूर्वी और दक्षिणी दक्कन इस मिट्टी की मुख्य वितरण पट्टी हैं।"
    },
    "pa": {
      "stem": "ਦੱਕਣ ਪਠਾਰ ਦੇ ਕਿਹੜੇ ਹਿੱਸੇ ਵਿੱਚ ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਵਿਆਪਕ ਹੈ?",
      "options": {
        "Eastern and southern parts": "ਪੂਰਬੀ ਅਤੇ ਦੱਖਣੀ ਹਿੱਸੇ",
        "Only the far northern plains": "ਸਿਰਫ਼ ਦੂਰਲੇ ਉੱਤਰੀ ਮੈਦਾਨ",
        "Only the western coastal delta": "ਸਿਰਫ਼ ਪੱਛਮੀ ਤੱਟੀ ਡੈਲਟਾ",
        "Only the high Himalaya": "ਸਿਰਫ਼ ਉੱਚਾ ਹਿਮਾਲਿਆ"
      },
      "explanation": "ਪੂਰਬੀ ਅਤੇ ਦੱਖਣੀ ਦੱਕਣ ਇਸ ਮਿੱਟੀ ਦੀ ਮੁੱਖ ਵੰਡ ਪੱਟੀ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q026": {
    "hi": {
      "stem": "लाल और पीली मिट्टी का प्रमुख क्षेत्र कौन-सा है?",
      "options": {
        "The eastern Deccan plateau": "पूर्वी दक्कन पठार",
        "The active Ganga floodplain only": "केवल सक्रिय गंगा बाढ़ मैदान",
        "The Indus delta only": "केवल सिंधु डेल्टा",
        "The highest Himalayan snowfields": "सबसे ऊँचे हिमालयी हिमक्षेत्र"
      },
      "explanation": "पूर्वी दक्कन की उपयुक्त स्फटिकीय चट्टानें इस मिट्टी के विकास का आधार हैं।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਦਾ ਪ੍ਰਮੁੱਖ ਖੇਤਰ ਕਿਹੜਾ ਹੈ?",
      "options": {
        "The eastern Deccan plateau": "ਪੂਰਬੀ ਦੱਕਣ ਪਠਾਰ",
        "The active Ganga floodplain only": "ਸਿਰਫ਼ ਸਰਗਰਮ ਗੰਗਾ ਹੜ੍ਹ-ਮੈਦਾਨ",
        "The Indus delta only": "ਸਿਰਫ਼ ਸਿੰਧ ਡੈਲਟਾ",
        "The highest Himalayan snowfields": "ਸਭ ਤੋਂ ਉੱਚੇ ਹਿਮਾਲਿਆਈ ਬਰਫ਼ੀਲੇ ਖੇਤਰ"
      },
      "explanation": "ਪੂਰਬੀ ਦੱਕਣ ਦੀਆਂ ਢੁੱਕਵੀਆਂ ਸਫ਼ਟਿਕੀ ਚੱਟਾਨਾਂ ਇਸ ਮਿੱਟੀ ਦੇ ਵਿਕਾਸ ਦਾ ਆਧਾਰ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q027": {
    "hi": {
      "stem": "लाल और पीली मिट्टी का कौन-सा वितरण सबसे उपयुक्त है?",
      "options": {
        "Large areas of the eastern and southern Deccan plateau": "पूर्वी और दक्षिणी दक्कन पठार के बड़े क्षेत्र",
        "Only active river floodplains of northern India": "केवल उत्तर भारत के सक्रिय बाढ़ मैदान",
        "Only desert dunes of western Rajasthan": "केवल पश्चिमी राजस्थान के मरुस्थलीय टीले",
        "Only coral islands": "केवल प्रवाल द्वीप"
      },
      "explanation": "इस मिट्टी का मुख्य वितरण नदी के मैदानों के बजाय पूर्वी-दक्षिणी दक्कन से जुड़ा है।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਦੀ ਕਿਹੜੀ ਵੰਡ ਸਭ ਤੋਂ ਢੁੱਕਵੀਂ ਹੈ?",
      "options": {
        "Large areas of the eastern and southern Deccan plateau": "ਪੂਰਬੀ ਅਤੇ ਦੱਖਣੀ ਦੱਕਣ ਪਠਾਰ ਦੇ ਵੱਡੇ ਖੇਤਰ",
        "Only active river floodplains of northern India": "ਸਿਰਫ਼ ਉੱਤਰੀ ਭਾਰਤ ਦੇ ਸਰਗਰਮ ਹੜ੍ਹ-ਮੈਦਾਨ",
        "Only desert dunes of western Rajasthan": "ਸਿਰਫ਼ ਪੱਛਮੀ ਰਾਜਸਥਾਨ ਦੇ ਮਾਰੂਥਲੀ ਟਿੱਬੇ",
        "Only coral islands": "ਸਿਰਫ਼ ਮੂੰਗੇ ਦੇ ਟਾਪੂ"
      },
      "explanation": "ਇਸ ਮਿੱਟੀ ਦੀ ਮੁੱਖ ਵੰਡ ਦਰਿਆਈ ਮੈਦਾਨਾਂ ਦੀ ਥਾਂ ਪੂਰਬੀ-ਦੱਖਣੀ ਦੱਕਣ ਨਾਲ ਜੁੜੀ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q028": {
    "hi": {
      "stem": "मानचित्र उत्तरी नदी मैदानों के बजाय पूर्वी-दक्षिणी दक्कन के स्फटिकीय ऊँचे भाग दिखाता है। कौन-सी मिट्टी संभावित है?",
      "options": {
        "Red and yellow soil": "लाल और पीली मिट्टी",
        "Alluvial soil": "जलोढ़ मिट्टी",
        "Khadar only": "केवल खादर",
        "Bhangar only": "केवल बांगर"
      },
      "explanation": "दक्कन का स्फटिकीय ऊँचा भूभाग लाल-पीली मिट्टी का मजबूत संकेत है।"
    },
    "pa": {
      "stem": "ਨਕਸ਼ਾ ਉੱਤਰੀ ਦਰਿਆਈ ਮੈਦਾਨਾਂ ਦੀ ਥਾਂ ਪੂਰਬੀ-ਦੱਖਣੀ ਦੱਕਣ ਦੇ ਸਫ਼ਟਿਕੀ ਉੱਚੇ ਹਿੱਸੇ ਦਿਖਾਉਂਦਾ ਹੈ। ਕਿਹੜੀ ਮਿੱਟੀ ਸੰਭਾਵਿਤ ਹੈ?",
      "options": {
        "Red and yellow soil": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ",
        "Alluvial soil": "ਜਲੋੜ ਮਿੱਟੀ",
        "Khadar only": "ਸਿਰਫ਼ ਖਾਦਰ",
        "Bhangar only": "ਸਿਰਫ਼ ਬਾਂਗਰ"
      },
      "explanation": "ਦੱਕਣ ਦਾ ਸਫ਼ਟਿਕੀ ਉੱਚਾ ਭੂਭਾਗ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦਾ ਮਜ਼ਬੂਤ ਸੰਕੇਤ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q029": {
    "hi": {
      "stem": "लाल-पीली मिट्टी का वितरण विशाल जलोढ़ मैदानों से अलग क्यों है?",
      "options": {
        "It is linked with weathered crystalline plateau rocks rather than recent river deposits": "यह हाल के नदी निक्षेप के बजाय अपक्षयित स्फटिकीय पठारी चट्टानों से जुड़ी है",
        "It is renewed by every river flood": "यह हर नदी बाढ़ से नई होती है",
        "It forms only from marine sediment": "यह केवल समुद्री अवसाद से बनती है",
        "It requires permanent snow cover": "इसे स्थायी हिमावरण चाहिए"
      },
      "explanation": "मूल पदार्थ और निर्माण प्रक्रिया का अंतर पठारी तथा जलोढ़ मिट्टियाँ अलग करता है।"
    },
    "pa": {
      "stem": "ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੀ ਵੰਡ ਵਿਸ਼ਾਲ ਜਲੋੜ ਮੈਦਾਨਾਂ ਤੋਂ ਵੱਖਰੀ ਕਿਉਂ ਹੈ?",
      "options": {
        "It is linked with weathered crystalline plateau rocks rather than recent river deposits": "ਇਹ ਨਵੇਂ ਦਰਿਆਈ ਨਿਖੇਪ ਦੀ ਥਾਂ ਅਪਖੰਡਿਤ ਸਫ਼ਟਿਕੀ ਪਠਾਰੀ ਚੱਟਾਨਾਂ ਨਾਲ ਜੁੜੀ ਹੈ",
        "It is renewed by every river flood": "ਇਹ ਹਰ ਦਰਿਆਈ ਹੜ੍ਹ ਨਾਲ ਨਵੀਂ ਹੁੰਦੀ ਹੈ",
        "It forms only from marine sediment": "ਇਹ ਸਿਰਫ਼ ਸਮੁੰਦਰੀ ਨਿਖੇਪ ਤੋਂ ਬਣਦੀ ਹੈ",
        "It requires permanent snow cover": "ਇਸ ਨੂੰ ਸਥਾਈ ਬਰਫ਼ ਚਾਹੀਦੀ ਹੈ"
      },
      "explanation": "ਮੂਲ ਪਦਾਰਥ ਅਤੇ ਬਣਨ ਦੀ ਪ੍ਰਕਿਰਿਆ ਦਾ ਫ਼ਰਕ ਪਠਾਰੀ ਅਤੇ ਜਲੋੜ ਮਿੱਟੀਆਂ ਵੱਖ ਕਰਦਾ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q030": {
    "hi": {
      "stem": "पूर्वी-दक्षिणी दक्कन के कम वर्षा वाले स्फटिकीय भूभाग की मिट्टी-पट्टी कौन-से संकेतों से पहचानी जाती है?",
      "options": {
        "Red and yellow soil with iron-controlled colour": "लौह-नियंत्रित रंग वाली लाल और पीली मिट्टी",
        "Alluvial soil renewed by floods": "बाढ़ से नई होने वाली जलोढ़ मिट्टी",
        "Black soil defined only by khadar deposits": "केवल खादर निक्षेप से परिभाषित काली मिट्टी",
        "Mountain soil formed under permanent snow": "स्थायी बर्फ में बनी पर्वतीय मिट्टी"
      },
      "explanation": "मूल चट्टान, वर्षा और लौह रंग—तीनों लाल-पीली मिट्टी की ओर संकेत करते हैं।"
    },
    "pa": {
      "stem": "ਪੂਰਬੀ-ਦੱਖਣੀ ਦੱਕਣ ਦੇ ਘੱਟ ਵਰਖਾ ਵਾਲੇ ਸਫ਼ਟਿਕੀ ਭੂਭਾਗ ਦੀ ਮਿੱਟੀ-ਪੱਟੀ ਕਿਹੜੇ ਸੰਕੇਤਾਂ ਨਾਲ ਪਛਾਣੀ ਜਾਂਦੀ ਹੈ?",
      "options": {
        "Red and yellow soil with iron-controlled colour": "ਲੋਹੇ ਨਾਲ ਨਿਯੰਤਰਿਤ ਰੰਗ ਵਾਲੀ ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ",
        "Alluvial soil renewed by floods": "ਹੜ੍ਹਾਂ ਨਾਲ ਨਵੀਂ ਹੁੰਦੀ ਜਲੋੜ ਮਿੱਟੀ",
        "Black soil defined only by khadar deposits": "ਸਿਰਫ਼ ਖਾਦਰ ਨਿਖੇਪ ਤੋਂ ਪਰਿਭਾਸ਼ਿਤ ਕਾਲੀ ਮਿੱਟੀ",
        "Mountain soil formed under permanent snow": "ਸਥਾਈ ਬਰਫ਼ ਵਿੱਚ ਬਣੀ ਪਹਾੜੀ ਮਿੱਟੀ"
      },
      "explanation": "ਮੂਲ ਚੱਟਾਨ, ਵਰਖਾ ਅਤੇ ਲੋਹੇ ਦਾ ਰੰਗ—ਤਿੰਨੇ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਵੱਲ ਸੰਕੇਤ ਕਰਦੇ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q031": {
    "hi": {
      "stem": "किस पूर्वी भारतीय राज्य के महत्त्वपूर्ण भागों में लाल और पीली मिट्टी है?",
      "options": {
        "Odisha": "ओडिशा",
        "Punjab": "पंजाब",
        "Haryana": "हरियाणा",
        "Jammu and Kashmir only": "केवल जम्मू-कश्मीर"
      },
      "explanation": "ओडिशा लाल-पीली मिट्टी के मान्य वितरण क्षेत्रों में है।"
    },
    "pa": {
      "stem": "ਕਿਹੜੇ ਪੂਰਬੀ ਭਾਰਤੀ ਰਾਜ ਦੇ ਅਹਿਮ ਹਿੱਸਿਆਂ ਵਿੱਚ ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਹੈ?",
      "options": {
        "Odisha": "ਓਡੀਸ਼ਾ",
        "Punjab": "ਪੰਜਾਬ",
        "Haryana": "ਹਰਿਆਣਾ",
        "Jammu and Kashmir only": "ਸਿਰਫ਼ ਜੰਮੂ-ਕਸ਼ਮੀਰ"
      },
      "explanation": "ਓਡੀਸ਼ਾ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਮੰਨੇ ਹੋਏ ਵੰਡ ਖੇਤਰਾਂ ਵਿੱਚ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q032": {
    "hi": {
      "stem": "किस मध्य-पूर्वी राज्य में लाल और पीली मिट्टी के महत्त्वपूर्ण क्षेत्र हैं?",
      "options": {
        "Chhattisgarh": "छत्तीसगढ़",
        "Punjab": "पंजाब",
        "Haryana": "हरियाणा",
        "Goa only": "केवल गोवा"
      },
      "explanation": "छत्तीसगढ़ में लाल-पीली मिट्टी के उल्लेखनीय क्षेत्र मिलते हैं।"
    },
    "pa": {
      "stem": "ਕਿਹੜੇ ਮੱਧ-ਪੂਰਬੀ ਰਾਜ ਵਿੱਚ ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਅਹਿਮ ਖੇਤਰ ਹਨ?",
      "options": {
        "Chhattisgarh": "ਛੱਤੀਸਗੜ੍ਹ",
        "Punjab": "ਪੰਜਾਬ",
        "Haryana": "ਹਰਿਆਣਾ",
        "Goa only": "ਸਿਰਫ਼ ਗੋਆ"
      },
      "explanation": "ਛੱਤੀਸਗੜ੍ਹ ਵਿੱਚ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਅਹਿਮ ਖੇਤਰ ਮਿਲਦੇ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q033": {
    "hi": {
      "stem": "गंगा मैदान के किस भाग में भी लाल और पीली मिट्टी मिलती है?",
      "options": {
        "Southern parts of the middle Ganga plain": "मध्य गंगा मैदान के दक्षिणी भाग",
        "Only the active delta mouth": "केवल सक्रिय डेल्टा मुख",
        "Only the northernmost Himalayan edge": "केवल सबसे उत्तरी हिमालयी किनारा",
        "Only the western Indus plain": "केवल पश्चिमी सिंधु मैदान"
      },
      "explanation": "मध्य गंगा मैदान के दक्षिणी भाग भी इसके वितरण में शामिल हैं।"
    },
    "pa": {
      "stem": "ਗੰਗਾ ਮੈਦਾਨ ਦੇ ਕਿਹੜੇ ਹਿੱਸੇ ਵਿੱਚ ਵੀ ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਮਿਲਦੀ ਹੈ?",
      "options": {
        "Southern parts of the middle Ganga plain": "ਮੱਧ ਗੰਗਾ ਮੈਦਾਨ ਦੇ ਦੱਖਣੀ ਹਿੱਸੇ",
        "Only the active delta mouth": "ਸਿਰਫ਼ ਸਰਗਰਮ ਡੈਲਟੇ ਦਾ ਮੂੰਹ",
        "Only the northernmost Himalayan edge": "ਸਿਰਫ਼ ਸਭ ਤੋਂ ਉੱਤਰੀ ਹਿਮਾਲਿਆਈ ਕਿਨਾਰਾ",
        "Only the western Indus plain": "ਸਿਰਫ਼ ਪੱਛਮੀ ਸਿੰਧ ਮੈਦਾਨ"
      },
      "explanation": "ਮੱਧ ਗੰਗਾ ਮੈਦਾਨ ਦੇ ਦੱਖਣੀ ਹਿੱਸੇ ਵੀ ਇਸ ਦੀ ਵੰਡ ਵਿੱਚ ਸ਼ਾਮਲ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q034": {
    "hi": {
      "stem": "किस समूह में लाल-पीली मिट्टी के मान्य क्षेत्र हैं?",
      "options": {
        "Odisha, Chhattisgarh and southern parts of the middle Ganga plain": "ओडिशा, छत्तीसगढ़ और मध्य गंगा मैदान के दक्षिणी भाग",
        "Punjab, Haryana and the active Indus floodplain only": "केवल पंजाब, हरियाणा और सक्रिय सिंधु बाढ़ मैदान",
        "Lakshadweep, Andaman reefs and Thar dunes only": "केवल लक्षद्वीप, अंडमान प्रवाल भित्तियाँ और थार टीले",
        "Kashmir snowfields, Ladakh and Siachen only": "केवल कश्मीर हिमक्षेत्र, लद्दाख और सियाचिन"
      },
      "explanation": "ओडिशा, छत्तीसगढ़ और मध्य गंगा मैदान के दक्षिणी भागों में लाल–पीली मिट्टी मिलती है।"
    },
    "pa": {
      "stem": "ਕਿਹੜੇ ਸਮੂਹ ਵਿੱਚ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਮੰਨੇ ਹੋਏ ਖੇਤਰ ਹਨ?",
      "options": {
        "Odisha, Chhattisgarh and southern parts of the middle Ganga plain": "ਓਡੀਸ਼ਾ, ਛੱਤੀਸਗੜ੍ਹ ਅਤੇ ਮੱਧ ਗੰਗਾ ਮੈਦਾਨ ਦੇ ਦੱਖਣੀ ਹਿੱਸੇ",
        "Punjab, Haryana and the active Indus floodplain only": "ਸਿਰਫ਼ ਪੰਜਾਬ, ਹਰਿਆਣਾ ਅਤੇ ਸਰਗਰਮ ਸਿੰਧ ਹੜ੍ਹ-ਮੈਦਾਨ",
        "Lakshadweep, Andaman reefs and Thar dunes only": "ਸਿਰਫ਼ ਲਕਸ਼ਦੀਪ, ਅੰਡਮਾਨ ਦੀਆਂ ਮੂੰਗੇ ਦੀਆਂ ਚੱਟਾਨਾਂ ਅਤੇ ਥਾਰ ਟਿੱਬੇ",
        "Kashmir snowfields, Ladakh and Siachen only": "ਸਿਰਫ਼ ਕਸ਼ਮੀਰ ਦੇ ਬਰਫ਼ੀਲੇ ਖੇਤਰ, ਲੱਦਾਖ ਅਤੇ ਸਿਆਚਿਨ"
      },
      "explanation": "ਓਡੀਸ਼ਾ, ਛੱਤੀਸਗੜ੍ਹ ਅਤੇ ਮੱਧ ਗੰਗਾ ਮੈਦਾਨ ਦੇ ਦੱਖਣੀ ਹਿੱਸਿਆਂ ਵਿੱਚ ਲਾਲ–ਪੀਲੀ ਮਿੱਟੀ ਮਿਲਦੀ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q035": {
    "hi": {
      "stem": "एक प्रश्न छत्तीसगढ़ और दक्षिणी मध्य गंगा मैदान में लाल-पीली मिट्टी बताता है। क्या यह मानक वितरण से संगत है?",
      "options": {
        "Yes, both are recognised occurrence areas": "हाँ, दोनों मान्य क्षेत्र हैं",
        "No, the soil occurs only in Maharashtra": "नहीं, यह केवल महाराष्ट्र में है",
        "No, it occurs only in river deltas": "नहीं, यह केवल नदी डेल्टा में है",
        "No, it is restricted to high mountains": "नहीं, यह केवल ऊँचे पर्वतों में है"
      },
      "explanation": "दोनों क्षेत्र भारतीय भूगोल में लाल-पीली मिट्टी के वितरण में गिने जाते हैं।"
    },
    "pa": {
      "stem": "ਇੱਕ ਸਵਾਲ ਛੱਤੀਸਗੜ੍ਹ ਅਤੇ ਦੱਖਣੀ ਮੱਧ ਗੰਗਾ ਮੈਦਾਨ ਵਿੱਚ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੱਸਦਾ ਹੈ। ਕੀ ਇਹ ਮਿਆਰੀ ਵੰਡ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ?",
      "options": {
        "Yes, both are recognised occurrence areas": "ਹਾਂ, ਦੋਵੇਂ ਮੰਨੇ ਹੋਏ ਖੇਤਰ ਹਨ",
        "No, the soil occurs only in Maharashtra": "ਨਹੀਂ, ਇਹ ਸਿਰਫ਼ ਮਹਾਰਾਸ਼ਟਰ ਵਿੱਚ ਹੈ",
        "No, it occurs only in river deltas": "ਨਹੀਂ, ਇਹ ਸਿਰਫ਼ ਦਰਿਆਈ ਡੈਲਟਿਆਂ ਵਿੱਚ ਹੈ",
        "No, it is restricted to high mountains": "ਨਹੀਂ, ਇਹ ਸਿਰਫ਼ ਉੱਚੇ ਪਹਾੜਾਂ ਵਿੱਚ ਹੈ"
      },
      "explanation": "ਦੋਵੇਂ ਖੇਤਰ ਭਾਰਤੀ ਭੂਗੋਲ ਵਿੱਚ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੀ ਵੰਡ ਵਿੱਚ ਗਿਣੇ ਜਾਂਦੇ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q036": {
    "hi": {
      "stem": "दक्कन के अलावा ओडिशा, छत्तीसगढ़ और दक्षिणी मध्य गंगा मैदान में लाल-पीली मिट्टी के क्षेत्र क्या दर्शाते हैं?",
      "options": {
        "The soil extends beyond the core Deccan plateau into adjoining eastern and northern-margin regions": "मिट्टी मुख्य दक्कन से आसपास के पूर्वी और उत्तरी किनारे वाले क्षेत्रों तक फैलती है",
        "The soil is limited to coastal deltas": "मिट्टी केवल तटीय डेल्टा में है",
        "The soil is confined to Maharashtra": "मिट्टी केवल महाराष्ट्र में है",
        "All marked areas are active floodplains": "सभी अंकित क्षेत्र सक्रिय बाढ़ मैदान हैं"
      },
      "explanation": "वितरण मुख्य दक्कन तक सीमित नहीं, आसपास के क्षेत्रों में भी है।"
    },
    "pa": {
      "stem": "ਦੱਕਣ ਤੋਂ ਇਲਾਵਾ ਓਡੀਸ਼ਾ, ਛੱਤੀਸਗੜ੍ਹ ਅਤੇ ਦੱਖਣੀ ਮੱਧ ਗੰਗਾ ਮੈਦਾਨ ਵਿੱਚ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਖੇਤਰ ਕੀ ਦਰਸਾਉਂਦੇ ਹਨ?",
      "options": {
        "The soil extends beyond the core Deccan plateau into adjoining eastern and northern-margin regions": "ਮਿੱਟੀ ਮੁੱਖ ਦੱਕਣ ਤੋਂ ਨੇੜਲੇ ਪੂਰਬੀ ਅਤੇ ਉੱਤਰੀ ਕਿਨਾਰੇ ਵਾਲੇ ਖੇਤਰਾਂ ਤੱਕ ਫੈਲਦੀ ਹੈ",
        "The soil is limited to coastal deltas": "ਮਿੱਟੀ ਸਿਰਫ਼ ਤੱਟੀ ਡੈਲਟਿਆਂ ਵਿੱਚ ਹੈ",
        "The soil is confined to Maharashtra": "ਮਿੱਟੀ ਸਿਰਫ਼ ਮਹਾਰਾਸ਼ਟਰ ਵਿੱਚ ਹੈ",
        "All marked areas are active floodplains": "ਸਾਰੇ ਦਰਸਾਏ ਖੇਤਰ ਸਰਗਰਮ ਹੜ੍ਹ-ਮੈਦਾਨ ਹਨ"
      },
      "explanation": "ਵੰਡ ਮੁੱਖ ਦੱਕਣ ਤੱਕ ਸੀਮਤ ਨਹੀਂ, ਆਲੇ-ਦੁਆਲੇ ਦੇ ਖੇਤਰਾਂ ਵਿੱਚ ਵੀ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q037": {
    "hi": {
      "stem": "पश्चिमी घाट की तलहटी के कुछ भागों में कौन-सी मिट्टी मिलती है?",
      "options": {
        "Red loamy soil": "लाल दोमट मिट्टी",
        "Khadar": "खादर",
        "Bhangar": "बांगर",
        "Arid dune soil": "शुष्क टीलों की मिट्टी"
      },
      "explanation": "पश्चिमी घाट की तलहटी लाल दोमट मिट्टी की मान्य पट्टी है।"
    },
    "pa": {
      "stem": "ਪੱਛਮੀ ਘਾਟ ਦੀ ਪਹਾੜੀ ਪੈਰਾਂ ਵਾਲੀ ਪੱਟੀ ਦੇ ਕੁਝ ਹਿੱਸਿਆਂ ਵਿੱਚ ਕਿਹੜੀ ਮਿੱਟੀ ਮਿਲਦੀ ਹੈ?",
      "options": {
        "Red loamy soil": "ਲਾਲ ਦੋਮਟ ਮਿੱਟੀ",
        "Khadar": "ਖਾਦਰ",
        "Bhangar": "ਬਾਂਗਰ",
        "Arid dune soil": "ਖ਼ੁਸ਼ਕ ਟਿੱਬਿਆਂ ਦੀ ਮਿੱਟੀ"
      },
      "explanation": "ਪੱਛਮੀ ਘਾਟ ਦੇ ਪੈਰ ਲਾਲ ਦੋਮਟ ਮਿੱਟੀ ਦੀ ਮੰਨੀ ਹੋਈ ਪੱਟੀ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q038": {
    "hi": {
      "stem": "पश्चिमी घाट की तलहटी में लाल मिट्टी का कौन-सा प्रकार मिलता है?",
      "options": {
        "Red loamy soil": "लाल दोमट मिट्टी",
        "Black cotton soil only": "केवल काली कपास मिट्टी",
        "Newer alluvium": "नया जलोढ़",
        "Desert sand": "मरुस्थलीय रेत"
      },
      "explanation": "इस तलहटी पट्टी से लाल दोमट मिट्टी जुड़ी है।"
    },
    "pa": {
      "stem": "ਪੱਛਮੀ ਘਾਟ ਦੇ ਪਹਾੜੀ ਪੈਰਾਂ ਵਿੱਚ ਲਾਲ ਮਿੱਟੀ ਦੀ ਕਿਹੜੀ ਕਿਸਮ ਮਿਲਦੀ ਹੈ?",
      "options": {
        "Red loamy soil": "ਲਾਲ ਦੋਮਟ ਮਿੱਟੀ",
        "Black cotton soil only": "ਸਿਰਫ਼ ਕਾਲੀ ਕਪਾਹ ਮਿੱਟੀ",
        "Newer alluvium": "ਨਵਾਂ ਜਲੋੜ",
        "Desert sand": "ਮਾਰੂਥਲੀ ਰੇਤ"
      },
      "explanation": "ਇਸ ਪਹਾੜੀ ਪੈਰਾਂ ਵਾਲੀ ਪੱਟੀ ਨਾਲ ਲਾਲ ਦੋਮਟ ਮਿੱਟੀ ਜੁੜੀ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q039": {
    "hi": {
      "stem": "कौन-सा युग्म सही है?",
      "options": {
        "Western Ghats piedmont — red loamy soil": "पश्चिमी घाट की तलहटी — लाल दोमट मिट्टी",
        "Active Ganga floodplain — red loamy soil as its defining soil": "सक्रिय गंगा बाढ़ मैदान — पहचान के रूप में लाल दोमट मिट्टी",
        "Thar dunes — red loamy soil only": "थार टीले — केवल लाल दोमट मिट्टी",
        "Brahmaputra delta — regur soil": "ब्रह्मपुत्र डेल्टा — रेगुर मिट्टी"
      },
      "explanation": "पश्चिमी घाट की तलहटी लाल दोमट का सही क्षेत्रीय मेल है।"
    },
    "pa": {
      "stem": "ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      "options": {
        "Western Ghats piedmont — red loamy soil": "ਪੱਛਮੀ ਘਾਟ ਦੇ ਪੈਰ — ਲਾਲ ਦੋਮਟ ਮਿੱਟੀ",
        "Active Ganga floodplain — red loamy soil as its defining soil": "ਸਰਗਰਮ ਗੰਗਾ ਹੜ੍ਹ-ਮੈਦਾਨ — ਪਛਾਣ ਵਜੋਂ ਲਾਲ ਦੋਮਟ ਮਿੱਟੀ",
        "Thar dunes — red loamy soil only": "ਥਾਰ ਟਿੱਬੇ — ਸਿਰਫ਼ ਲਾਲ ਦੋਮਟ ਮਿੱਟੀ",
        "Brahmaputra delta — regur soil": "ਬ੍ਰਹਮਪੁੱਤਰ ਡੈਲਟਾ — ਰੇਗੁਰ ਮਿੱਟੀ"
      },
      "explanation": "ਪੱਛਮੀ ਘਾਟ ਦੇ ਪੈਰ ਲਾਲ ਦੋਮਟ ਦਾ ਸਹੀ ਖੇਤਰੀ ਮੇਲ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q040": {
    "hi": {
      "stem": "पश्चिमी घाट के ठीक पूर्व की तलहटी में लाल दोमट पदार्थ है। वह किस मिट्टी-समूह का है?",
      "options": {
        "Red and yellow soil": "लाल और पीली मिट्टी",
        "Alluvial soil": "जलोढ़ मिट्टी",
        "Black soil only": "केवल काली मिट्टी",
        "Arid soil": "शुष्क मिट्टी"
      },
      "explanation": "लाल दोमट इस क्षेत्र में लाल-पीली मिट्टी-परिवार का रूप है।"
    },
    "pa": {
      "stem": "ਪੱਛਮੀ ਘਾਟ ਦੇ ਠੀਕ ਪੂਰਬ ਦੇ ਪੈਰਾਂ ਵਾਲੇ ਖੇਤਰ ਵਿੱਚ ਲਾਲ ਦੋਮਟ ਪਦਾਰਥ ਹੈ। ਉਹ ਕਿਹੜੇ ਮਿੱਟੀ-ਸਮੂਹ ਦਾ ਹੈ?",
      "options": {
        "Red and yellow soil": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ",
        "Alluvial soil": "ਜਲੋੜ ਮਿੱਟੀ",
        "Black soil only": "ਸਿਰਫ਼ ਕਾਲੀ ਮਿੱਟੀ",
        "Arid soil": "ਖ਼ੁਸ਼ਕ ਮਿੱਟੀ"
      },
      "explanation": "ਲਾਲ ਦੋਮਟ ਇਸ ਖੇਤਰ ਵਿੱਚ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ-ਪਰਿਵਾਰ ਦਾ ਰੂਪ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q041": {
    "hi": {
      "stem": "लाल-पीली मिट्टी के प्रश्नों में पश्चिमी घाट की तलहटी महत्त्वपूर्ण क्यों है?",
      "options": {
        "It provides a recognised long stretch of red loamy soil": "वहाँ लाल दोमट मिट्टी की मान्य लंबी पट्टी है",
        "It is the only area of khadar in India": "वह भारत का एकमात्र खादर क्षेत्र है",
        "It is India's main desert-soil belt": "वह भारत की मुख्य मरुस्थलीय मिट्टी पट्टी है",
        "It contains no crystalline terrain": "वहाँ स्फटिकीय भूभाग नहीं है"
      },
      "explanation": "तलहटी की लंबी लाल दोमट पट्टी एक उपयोगी वितरण-संकेत है।"
    },
    "pa": {
      "stem": "ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਸਵਾਲਾਂ ਵਿੱਚ ਪੱਛਮੀ ਘਾਟ ਦੇ ਪੈਰਾਂ ਦੀ ਪੱਟੀ ਅਹਿਮ ਕਿਉਂ ਹੈ?",
      "options": {
        "It provides a recognised long stretch of red loamy soil": "ਉੱਥੇ ਲਾਲ ਦੋਮਟ ਮਿੱਟੀ ਦੀ ਮੰਨੀ ਹੋਈ ਲੰਮੀ ਪੱਟੀ ਹੈ",
        "It is the only area of khadar in India": "ਉਹ ਭਾਰਤ ਦਾ ਇਕਲੌਤਾ ਖਾਦਰ ਖੇਤਰ ਹੈ",
        "It is India's main desert-soil belt": "ਉਹ ਭਾਰਤ ਦੀ ਮੁੱਖ ਮਾਰੂਥਲੀ ਮਿੱਟੀ ਪੱਟੀ ਹੈ",
        "It contains no crystalline terrain": "ਉੱਥੇ ਸਫ਼ਟਿਕੀ ਭੂਭਾਗ ਨਹੀਂ ਹੈ"
      },
      "explanation": "ਪਹਾੜੀ ਪੈਰਾਂ ਦੀ ਲੰਮੀ ਲਾਲ ਦੋਮਟ ਪੱਟੀ ਲਾਭਦਾਇਕ ਵੰਡ-ਸੰਕੇਤ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q042": {
    "hi": {
      "stem": "मानचित्र में पश्चिमी घाट की संकरी तलहटी पट्टी पर संकेत 'लाल दोमट' है, नदी बाढ़ मैदान नहीं। किस परिवार की कुंजी होनी चाहिए?",
      "options": {
        "Red and yellow soils": "लाल और पीली मिट्टियाँ",
        "Alluvial soils": "जलोढ़ मिट्टियाँ",
        "Black soils only": "केवल काली मिट्टियाँ",
        "Arid soils": "शुष्क मिट्टियाँ"
      },
      "explanation": "लाल दोमट को यहाँ लाल-पीली मिट्टी समूह में रखा जाता है।"
    },
    "pa": {
      "stem": "ਨਕਸ਼ੇ ਵਿੱਚ ਪੱਛਮੀ ਘਾਟ ਦੇ ਪੈਰਾਂ ਦੀ ਤੰਗ ਪੱਟੀ ਉੱਤੇ ਨਿਸ਼ਾਨ 'ਲਾਲ ਦੋਮਟ' ਹੈ, ਦਰਿਆਈ ਹੜ੍ਹ-ਮੈਦਾਨ ਨਹੀਂ। ਕਿਹੜੇ ਪਰਿਵਾਰ ਦੀ ਕੁੰਜੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ?",
      "options": {
        "Red and yellow soils": "ਲਾਲ ਅਤੇ ਪੀਲੀਆਂ ਮਿੱਟੀਆਂ",
        "Alluvial soils": "ਜਲੋੜ ਮਿੱਟੀਆਂ",
        "Black soils only": "ਸਿਰਫ਼ ਕਾਲੀਆਂ ਮਿੱਟੀਆਂ",
        "Arid soils": "ਖ਼ੁਸ਼ਕ ਮਿੱਟੀਆਂ"
      },
      "explanation": "ਲਾਲ ਦੋਮਟ ਨੂੰ ਇੱਥੇ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਸਮੂਹ ਵਿੱਚ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q043": {
    "hi": {
      "stem": "इस मिट्टी-परिवार के लाल और पीले रूपों में मुख्य अंतर क्या है?",
      "options": {
        "The condition of iron affects the visible colour": "लोहे की अवस्था दिखाई देने वाला रंग प्रभावित करती है",
        "They always come from unrelated parent rocks": "वे हमेशा असंबंधित मूल चट्टानों से बनते हैं",
        "One is river-deposited and the other volcanic": "एक नदी-निक्षेपित और दूसरा ज्वालामुखीय है",
        "Only yellow soil contains minerals": "केवल पीली मिट्टी में खनिज हैं"
      },
      "explanation": "लोहे के ऑक्सीकरण और जलयोजन की दशाएँ रंग का अंतर समझाती हैं।"
    },
    "pa": {
      "stem": "ਇਸ ਮਿੱਟੀ-ਪਰਿਵਾਰ ਦੇ ਲਾਲ ਅਤੇ ਪੀਲੇ ਰੂਪਾਂ ਵਿੱਚ ਮੁੱਖ ਫ਼ਰਕ ਕੀ ਹੈ?",
      "options": {
        "The condition of iron affects the visible colour": "ਲੋਹੇ ਦੀ ਹਾਲਤ ਦਿਸਦਾ ਰੰਗ ਪ੍ਰਭਾਵਿਤ ਕਰਦੀ ਹੈ",
        "They always come from unrelated parent rocks": "ਉਹ ਹਮੇਸ਼ਾ ਅਸਬੰਧਤ ਮੂਲ ਚੱਟਾਨਾਂ ਤੋਂ ਬਣਦੇ ਹਨ",
        "One is river-deposited and the other volcanic": "ਇੱਕ ਦਰਿਆਈ ਨਿਖੇਪ ਅਤੇ ਦੂਜਾ ਜੁਆਲਾਮੁਖੀ ਹੈ",
        "Only yellow soil contains minerals": "ਸਿਰਫ਼ ਪੀਲੀ ਮਿੱਟੀ ਵਿੱਚ ਖਣਿਜ ਹਨ"
      },
      "explanation": "ਲੋਹੇ ਦੇ ਆਕਸੀਕਰਨ ਅਤੇ ਜਲਯੋਜਨ ਦੀਆਂ ਹਾਲਤਾਂ ਰੰਗ ਦਾ ਫ਼ਰਕ ਸਮਝਾਉਂਦੀਆਂ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q044": {
    "hi": {
      "stem": "लाल और पीली मिट्टी के रंगों की सही तुलना क्या है?",
      "options": {
        "Red reflects oxidised iron; yellow reflects more hydrated iron": "लाल ऑक्सीकृत और पीला अधिक जलयोजित लोहे से जुड़ा है",
        "Red contains no iron; yellow contains all the iron": "लाल में लोहा नहीं; सारा लोहा पीली में है",
        "Both colours come only from river silt": "दोनों रंग केवल नदी गाद से हैं",
        "Yellow colour proves the soil is black soil": "पीला रंग काली मिट्टी सिद्ध करता है"
      },
      "explanation": "लोहा दोनों रूपों में हो सकता है; उसकी अवस्था अलग रंग पैदा करती है।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਰੰਗਾਂ ਦੀ ਸਹੀ ਤੁਲਨਾ ਕੀ ਹੈ?",
      "options": {
        "Red reflects oxidised iron; yellow reflects more hydrated iron": "ਲਾਲ ਆਕਸੀਕ੍ਰਿਤ ਅਤੇ ਪੀਲਾ ਵੱਧ ਜਲਯੋਜਿਤ ਲੋਹੇ ਨਾਲ ਜੁੜਿਆ ਹੈ",
        "Red contains no iron; yellow contains all the iron": "ਲਾਲ ਵਿੱਚ ਲੋਹਾ ਨਹੀਂ; ਸਾਰਾ ਲੋਹਾ ਪੀਲੀ ਵਿੱਚ ਹੈ",
        "Both colours come only from river silt": "ਦੋਵੇਂ ਰੰਗ ਸਿਰਫ਼ ਦਰਿਆਈ ਗਾਰ ਤੋਂ ਹਨ",
        "Yellow colour proves the soil is black soil": "ਪੀਲਾ ਰੰਗ ਕਾਲੀ ਮਿੱਟੀ ਸਾਬਤ ਕਰਦਾ ਹੈ"
      },
      "explanation": "ਲੋਹਾ ਦੋਵਾਂ ਰੂਪਾਂ ਵਿੱਚ ਹੋ ਸਕਦਾ ਹੈ; ਉਸ ਦੀ ਹਾਲਤ ਵੱਖਰੇ ਰੰਗ ਪੈਦਾ ਕਰਦੀ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q045": {
    "hi": {
      "stem": "लाल और पीली मिट्टी पूरी तरह असंबंधित मानने के बजाय साथ क्यों रखी जाती हैं?",
      "options": {
        "They share a similar origin and differ largely in iron condition and colour": "उत्पत्ति समान है और मुख्य अंतर लोहे की अवस्था तथा रंग में है",
        "One is a river soil and one is a desert soil": "एक नदी और दूसरी मरुस्थलीय मिट्टी है",
        "They occur on opposite continents only": "वे केवल विपरीत महाद्वीपों पर हैं",
        "They have no mineral relationship": "उनका कोई खनिज संबंध नहीं"
      },
      "explanation": "समान मूल और लौह-नियंत्रित रंग उन्हें एक संबंधित परिवार बनाते हैं।"
    },
    "pa": {
      "stem": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਪੂਰੀਆਂ ਅਸਬੰਧਤ ਮੰਨਣ ਦੀ ਥਾਂ ਇਕੱਠੀਆਂ ਕਿਉਂ ਰੱਖੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?",
      "options": {
        "They share a similar origin and differ largely in iron condition and colour": "ਉਤਪੱਤੀ ਇੱਕੋ ਹੈ ਅਤੇ ਮੁੱਖ ਫ਼ਰਕ ਲੋਹੇ ਦੀ ਹਾਲਤ ਤੇ ਰੰਗ ਵਿੱਚ ਹੈ",
        "One is a river soil and one is a desert soil": "ਇੱਕ ਦਰਿਆਈ ਅਤੇ ਦੂਜੀ ਮਾਰੂਥਲੀ ਮਿੱਟੀ ਹੈ",
        "They occur on opposite continents only": "ਉਹ ਸਿਰਫ਼ ਉਲਟ ਮਹਾਂਦੀਪਾਂ ਉੱਤੇ ਹਨ",
        "They have no mineral relationship": "ਉਨ੍ਹਾਂ ਦਾ ਕੋਈ ਖਣਿਜ ਸਬੰਧ ਨਹੀਂ"
      },
      "explanation": "ਇੱਕੋ ਮੂਲ ਅਤੇ ਲੋਹੇ ਨਾਲ ਨਿਯੰਤਰਿਤ ਰੰਗ ਉਨ੍ਹਾਂ ਨੂੰ ਇੱਕ ਸਬੰਧਤ ਪਰਿਵਾਰ ਬਣਾਉਂਦੇ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q046": {
    "hi": {
      "stem": "मिट्टी अच्छी जलनिकासी वाली ढाल पर लाल और अधिक नम जगह में पीली है। उचित व्याख्या क्या है?",
      "options": {
        "Iron is more hydrated in the moister pocket": "नम जगह में लोहा अधिक जलयोजित है",
        "All iron disappears in the moister pocket": "नम जगह से सारा लोहा गायब है",
        "The parent rock instantly changes to river silt": "मूल चट्टान तुरंत नदी गाद बनती है",
        "Yellow colour requires a new soil group": "पीले रंग के लिए नया समूह चाहिए"
      },
      "explanation": "स्थानीय नमी लौह यौगिकों का जलयोजन बढ़ाकर रंग बदल सकती है।"
    },
    "pa": {
      "stem": "ਮਿੱਟੀ ਚੰਗੇ ਜਲ-ਨਿਕਾਸ ਵਾਲੀ ਢਲਾਣ ਉੱਤੇ ਲਾਲ ਅਤੇ ਵੱਧ ਸਿੱਲ੍ਹੀ ਥਾਂ ਵਿੱਚ ਪੀਲੀ ਹੈ। ਢੁੱਕਵੀਂ ਵਿਆਖਿਆ ਕੀ ਹੈ?",
      "options": {
        "Iron is more hydrated in the moister pocket": "ਸਿੱਲ੍ਹੀ ਥਾਂ ਵਿੱਚ ਲੋਹਾ ਵੱਧ ਜਲਯੋਜਿਤ ਹੈ",
        "All iron disappears in the moister pocket": "ਸਿੱਲ੍ਹੀ ਥਾਂ ਤੋਂ ਸਾਰਾ ਲੋਹਾ ਗਾਇਬ ਹੈ",
        "The parent rock instantly changes to river silt": "ਮੂਲ ਚੱਟਾਨ ਤੁਰੰਤ ਦਰਿਆਈ ਗਾਰ ਬਣਦੀ ਹੈ",
        "Yellow colour requires a new soil group": "ਪੀਲੇ ਰੰਗ ਲਈ ਨਵਾਂ ਸਮੂਹ ਚਾਹੀਦਾ ਹੈ"
      },
      "explanation": "ਸਥਾਨਕ ਨਮੀ ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਦਾ ਜਲਯੋਜਨ ਵਧਾ ਕੇ ਰੰਗ ਬਦਲ ਸਕਦੀ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q047": {
    "hi": {
      "stem": "कौन-सी विशेषता अकेले लाल और पीली मिट्टी की अलग उत्पत्ति सिद्ध नहीं करती?",
      "options": {
        "A difference in red versus yellow colour": "लाल और पीले रंग का अंतर",
        "Different parent rocks verified by geology": "भूविज्ञान से प्रमाणित अलग मूल चट्टानें",
        "Different depositional processes verified by evidence": "साक्ष्य से प्रमाणित अलग निक्षेपण प्रक्रियाएँ",
        "Different formation histories established by sources": "स्रोतों से स्थापित अलग निर्माण इतिहास"
      },
      "explanation": "केवल रंग बदलना समान मूल वाली मिट्टी में लोहे की अवस्था बदलने से भी संभव है।"
    },
    "pa": {
      "stem": "ਕਿਹੜੀ ਵਿਸ਼ੇਸ਼ਤਾ ਇਕੱਲੀ ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਦੀ ਵੱਖਰੀ ਉਤਪੱਤੀ ਸਾਬਤ ਨਹੀਂ ਕਰਦੀ?",
      "options": {
        "A difference in red versus yellow colour": "ਲਾਲ ਅਤੇ ਪੀਲੇ ਰੰਗ ਦਾ ਫ਼ਰਕ",
        "Different parent rocks verified by geology": "ਭੂਵਿਗਿਆਨ ਨਾਲ ਸਾਬਤ ਵੱਖਰੀਆਂ ਮੂਲ ਚੱਟਾਨਾਂ",
        "Different depositional processes verified by evidence": "ਸਬੂਤ ਨਾਲ ਸਾਬਤ ਵੱਖਰੀਆਂ ਨਿਖੇਪਣ ਪ੍ਰਕਿਰਿਆਵਾਂ",
        "Different formation histories established by sources": "ਸਰੋਤਾਂ ਨਾਲ ਸਥਾਪਤ ਵੱਖਰੇ ਬਣਨ ਦੇ ਇਤਿਹਾਸ"
      },
      "explanation": "ਸਿਰਫ਼ ਰੰਗ ਬਦਲਣਾ ਇੱਕੋ ਮੂਲ ਦੀ ਮਿੱਟੀ ਵਿੱਚ ਲੋਹੇ ਦੀ ਹਾਲਤ ਬਦਲਣ ਨਾਲ ਵੀ ਸੰਭਵ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q048": {
    "hi": {
      "stem": "सबसे सटीक तुलना कौन-सी है?",
      "options": {
        "Both are linked with crystalline rocks; iron condition helps determine whether the soil looks red or yellow": "दोनों स्फटिकीय चट्टानों से जुड़ी हैं; लोहे की अवस्था लाल या पीला रूप तय करने में मदद करती है",
        "Red soil is alluvial while yellow soil is black soil": "लाल जलोढ़ और पीली काली मिट्टी है",
        "Yellow soil forms only from desert sand": "पीली केवल मरुस्थलीय रेत से बनती है",
        "Red soil has no iron compounds": "लाल मिट्टी में लौह यौगिक नहीं"
      },
      "explanation": "समान स्फटिकीय मूल और लौह अवस्था दोनों रूपों का संबंध समझाते हैं।"
    },
    "pa": {
      "stem": "ਸਭ ਤੋਂ ਸਟੀਕ ਤੁਲਨਾ ਕਿਹੜੀ ਹੈ?",
      "options": {
        "Both are linked with crystalline rocks; iron condition helps determine whether the soil looks red or yellow": "ਦੋਵੇਂ ਸਫ਼ਟਿਕੀ ਚੱਟਾਨਾਂ ਨਾਲ ਜੁੜੀਆਂ ਹਨ; ਲੋਹੇ ਦੀ ਹਾਲਤ ਲਾਲ ਜਾਂ ਪੀਲਾ ਰੂਪ ਤੈਅ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ",
        "Red soil is alluvial while yellow soil is black soil": "ਲਾਲ ਜਲੋੜ ਅਤੇ ਪੀਲੀ ਕਾਲੀ ਮਿੱਟੀ ਹੈ",
        "Yellow soil forms only from desert sand": "ਪੀਲੀ ਸਿਰਫ਼ ਮਾਰੂਥਲੀ ਰੇਤ ਤੋਂ ਬਣਦੀ ਹੈ",
        "Red soil has no iron compounds": "ਲਾਲ ਮਿੱਟੀ ਵਿੱਚ ਲੋਹੇ ਦੇ ਯੋਗਿਕ ਨਹੀਂ"
      },
      "explanation": "ਇੱਕੋ ਸਫ਼ਟਿਕੀ ਮੂਲ ਅਤੇ ਲੋਹੇ ਦੀ ਹਾਲਤ ਦੋਵਾਂ ਰੂਪਾਂ ਦਾ ਸਬੰਧ ਸਮਝਾਉਂਦੇ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q049": {
    "hi": {
      "stem": "दक्कन के कम वर्षा वाले क्षेत्र में स्फटिकीय चट्टान पर बनी लालिमा वाली मिट्टी कौन-सी है?",
      "options": {
        "Red and yellow soil": "लाल और पीली मिट्टी",
        "Alluvial soil": "जलोढ़ मिट्टी",
        "Black soil": "काली मिट्टी",
        "Arid soil": "शुष्क मिट्टी"
      },
      "explanation": "मूल चट्टान, कम वर्षा और लाल लौह रंग इस समूह की पहचान हैं।"
    },
    "pa": {
      "stem": "ਦੱਕਣ ਦੇ ਘੱਟ ਵਰਖਾ ਵਾਲੇ ਖੇਤਰ ਵਿੱਚ ਸਫ਼ਟਿਕੀ ਚੱਟਾਨ ਉੱਤੇ ਬਣੀ ਲਾਲੀ ਵਾਲੀ ਮਿੱਟੀ ਕਿਹੜੀ ਹੈ?",
      "options": {
        "Red and yellow soil": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ",
        "Alluvial soil": "ਜਲੋੜ ਮਿੱਟੀ",
        "Black soil": "ਕਾਲੀ ਮਿੱਟੀ",
        "Arid soil": "ਖ਼ੁਸ਼ਕ ਮਿੱਟੀ"
      },
      "explanation": "ਮੂਲ ਚੱਟਾਨ, ਘੱਟ ਵਰਖਾ ਅਤੇ ਲੋਹੇ ਦਾ ਲਾਲ ਰੰਗ ਇਸ ਸਮੂਹ ਦੀ ਪਛਾਣ ਹਨ।"
    }
  },
  "GEO-SOI-001-CP004-Q050": {
    "hi": {
      "stem": "लाल मिट्टी के ही परिवार की पीली मिट्टी में जलयोजित लोहा है। कौन-सा समूह है?",
      "options": {
        "Red and yellow soil": "लाल और पीली मिट्टी",
        "Black soil": "काली मिट्टी",
        "Khadar": "खादर",
        "Forest soil": "वन मिट्टी"
      },
      "explanation": "जलयोजित लोहे से पीला रूप लाल-पीली मिट्टी-परिवार में बनता है।"
    },
    "pa": {
      "stem": "ਲਾਲ ਮਿੱਟੀ ਦੇ ਹੀ ਪਰਿਵਾਰ ਦੀ ਪੀਲੀ ਮਿੱਟੀ ਵਿੱਚ ਜਲਯੋਜਿਤ ਲੋਹਾ ਹੈ। ਕਿਹੜਾ ਸਮੂਹ ਹੈ?",
      "options": {
        "Red and yellow soil": "ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ",
        "Black soil": "ਕਾਲੀ ਮਿੱਟੀ",
        "Khadar": "ਖਾਦਰ",
        "Forest soil": "ਜੰਗਲੀ ਮਿੱਟੀ"
      },
      "explanation": "ਜਲਯੋਜਿਤ ਲੋਹੇ ਨਾਲ ਪੀਲਾ ਰੂਪ ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ-ਪਰਿਵਾਰ ਵਿੱਚ ਬਣਦਾ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q051": {
    "hi": {
      "stem": "कौन-सा संयोजन लाल और पीली मिट्टी की सही पहचान है?",
      "options": {
        "Crystalline-rock origin, low-rainfall setting and iron-controlled colour": "स्फटिकीय चट्टान से उत्पत्ति, कम वर्षा और लौह-नियंत्रित रंग",
        "Recent river deposition, annual flood renewal and kankar only": "नया नदी निक्षेप, वार्षिक बाढ़ नवीकरण और केवल कंकर",
        "Basaltic clay, self-ploughing and cotton as the only clues": "केवल बेसाल्टी चिकनी मिट्टी, स्वतः जुताई और कपास के संकेत",
        "Desert dunes, high salinity and no iron": "मरुस्थलीय टीले, अधिक लवणता और लोहे का अभाव"
      },
      "explanation": "लाल–पीली मिट्टी कम वर्षा वाले क्षेत्रों की क्रिस्टलीय चट्टानों पर बनती है और इसका रंग लौह से जुड़ा है।"
    },
    "pa": {
      "stem": "ਕਿਹੜਾ ਸੁਮੇਲ ਲਾਲ ਅਤੇ ਪੀਲੀ ਮਿੱਟੀ ਦੀ ਸਹੀ ਪਛਾਣ ਹੈ?",
      "options": {
        "Crystalline-rock origin, low-rainfall setting and iron-controlled colour": "ਸਫ਼ਟਿਕੀ ਚੱਟਾਨ ਤੋਂ ਉਤਪੱਤੀ, ਘੱਟ ਵਰਖਾ ਅਤੇ ਲੋਹੇ ਨਾਲ ਨਿਯੰਤਰਿਤ ਰੰਗ",
        "Recent river deposition, annual flood renewal and kankar only": "ਨਵਾਂ ਦਰਿਆਈ ਨਿਖੇਪ, ਸਾਲਾਨਾ ਹੜ੍ਹ ਨਵੀਨੀਕਰਨ ਅਤੇ ਸਿਰਫ਼ ਕੰਕਰ",
        "Basaltic clay, self-ploughing and cotton as the only clues": "ਸਿਰਫ਼ ਬਸਾਲਟੀ ਚੀਕਣੀ ਮਿੱਟੀ, ਆਪਣੇ ਆਪ ਵਾਹੀ ਅਤੇ ਕਪਾਹ ਦੇ ਸੰਕੇਤ",
        "Desert dunes, high salinity and no iron": "ਮਾਰੂਥਲੀ ਟਿੱਬੇ, ਵੱਧ ਖਾਰਾਪਣ ਅਤੇ ਲੋਹੇ ਦਾ ਅਭਾਵ"
      },
      "explanation": "ਲਾਲ–ਪੀਲੀ ਮਿੱਟੀ ਘੱਟ ਮੀਂਹ ਵਾਲੇ ਖੇਤਰਾਂ ਦੀਆਂ ਕ੍ਰਿਸਟਲੀ ਚੱਟਾਨਾਂ ਉੱਤੇ ਬਣਦੀ ਹੈ ਅਤੇ ਇਸ ਦਾ ਰੰਗ ਲੋਹੇ ਨਾਲ ਜੁੜਿਆ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q052": {
    "hi": {
      "stem": "मानचित्र में पूर्वी-दक्षिणी दक्कन, ओडिशा और छत्तीसगढ़ की लाल-पीली मिट्टियाँ हैं। कौन-सा साझा कारक इन्हें जोड़ता है?",
      "options": {
        "Suitable crystalline upland terrain for red-yellow soil development": "लाल-पीली मिट्टी विकास के लिए उपयुक्त स्फटिकीय ऊँचा भूभाग",
        "Annual Himalayan flood deposition": "वार्षिक हिमालयी बाढ़ निक्षेपण",
        "Permanent snow cover": "स्थायी हिमावरण",
        "Marine coral accumulation": "समुद्री प्रवाल संचय"
      },
      "explanation": "उपयुक्त स्फटिकीय भूभाग इन क्षेत्रों में समान मिट्टी विकास का आधार है।"
    },
    "pa": {
      "stem": "ਨਕਸ਼ੇ ਵਿੱਚ ਪੂਰਬੀ-ਦੱਖਣੀ ਦੱਕਣ, ਓਡੀਸ਼ਾ ਅਤੇ ਛੱਤੀਸਗੜ੍ਹ ਦੀਆਂ ਲਾਲ-ਪੀਲੀਆਂ ਮਿੱਟੀਆਂ ਹਨ। ਕਿਹੜਾ ਸਾਂਝਾ ਕਾਰਕ ਇਨ੍ਹਾਂ ਨੂੰ ਜੋੜਦਾ ਹੈ?",
      "options": {
        "Suitable crystalline upland terrain for red-yellow soil development": "ਲਾਲ-ਪੀਲੀ ਮਿੱਟੀ ਦੇ ਵਿਕਾਸ ਲਈ ਢੁੱਕਵਾਂ ਸਫ਼ਟਿਕੀ ਉੱਚਾ ਭੂਭਾਗ",
        "Annual Himalayan flood deposition": "ਸਾਲਾਨਾ ਹਿਮਾਲਿਆਈ ਹੜ੍ਹ ਨਿਖੇਪਣ",
        "Permanent snow cover": "ਸਥਾਈ ਬਰਫ਼",
        "Marine coral accumulation": "ਸਮੁੰਦਰੀ ਮੂੰਗੇ ਦਾ ਇਕੱਠ"
      },
      "explanation": "ਢੁੱਕਵਾਂ ਸਫ਼ਟਿਕੀ ਭੂਭਾਗ ਇਨ੍ਹਾਂ ਖੇਤਰਾਂ ਵਿੱਚ ਇੱਕੋ ਜਿਹੀ ਮਿੱਟੀ ਦੇ ਵਿਕਾਸ ਦਾ ਆਧਾਰ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q053": {
    "hi": {
      "stem": "लाल मिट्टी क्षेत्र में पीले हिस्से की सबसे अच्छी प्रक्रिया-शृंखला क्या है?",
      "options": {
        "Iron-bearing soil → greater hydration → yellowish colour": "लौहयुक्त मिट्टी → अधिक जलयोजन → पीला रंग",
        "River flood → khadar renewal → black soil": "नदी बाढ़ → खादर नवीकरण → काली मिट्टी",
        "Basalt eruption → alluvium → yellow colour": "बेसाल्ट उद्गार → जलोढ़ → पीला रंग",
        "Sand dune → permanent flooding → red colour": "बालू का टीला → स्थायी बाढ़ → लाल रंग"
      },
      "explanation": "लौह यौगिकों का अधिक जलयोजन स्थानीय पीला रंग समझाता है।"
    },
    "pa": {
      "stem": "ਲਾਲ ਮਿੱਟੀ ਵਾਲੇ ਖੇਤਰ ਵਿੱਚ ਪੀਲੇ ਹਿੱਸੇ ਦੀ ਸਭ ਤੋਂ ਵਧੀਆ ਪ੍ਰਕਿਰਿਆ-ਲੜੀ ਕੀ ਹੈ?",
      "options": {
        "Iron-bearing soil → greater hydration → yellowish colour": "ਲੋਹੇ ਵਾਲੀ ਮਿੱਟੀ → ਵੱਧ ਜਲਯੋਜਨ → ਪੀਲਾ ਰੰਗ",
        "River flood → khadar renewal → black soil": "ਦਰਿਆਈ ਹੜ੍ਹ → ਖਾਦਰ ਨਵੀਨੀਕਰਨ → ਕਾਲੀ ਮਿੱਟੀ",
        "Basalt eruption → alluvium → yellow colour": "ਬਸਾਲਟ ਫੁੱਟਣਾ → ਜਲੋੜ → ਪੀਲਾ ਰੰਗ",
        "Sand dune → permanent flooding → red colour": "ਰੇਤ ਦਾ ਟਿੱਬਾ → ਸਥਾਈ ਹੜ੍ਹ → ਲਾਲ ਰੰਗ"
      },
      "explanation": "ਲੋਹੇ ਦੇ ਯੋਗਿਕਾਂ ਦਾ ਵੱਧ ਜਲਯੋਜਨ ਸਥਾਨਕ ਪੀਲਾ ਰੰਗ ਸਮਝਾਉਂਦਾ ਹੈ।"
    }
  },
  "GEO-SOI-001-CP004-Q054": {
    "hi": {
      "stem": "लाल-पीली और काली मिट्टी में सबसे अच्छा अंतर कौन-सा है?",
      "options": {
        "Red-yellow soil is linked with crystalline rocks and iron colour, while black soil is strongly linked with basaltic clay and shrink-crack behaviour": "लाल-पीली स्फटिकीय चट्टानों और लौह रंग से; काली बेसाल्टी चिकनी मिट्टी और सिकुड़न-दरारों से जुड़ी है",
        "Both are identical forms of khadar": "दोनों खादर के समान रूप हैं",
        "Black soil is always river-deposited": "काली मिट्टी हमेशा नदी-निक्षेपित है",
        "Red-yellow soil is defined by annual flood renewal": "लाल-पीली वार्षिक बाढ़ नवीकरण से परिभाषित है"
      },
      "explanation": "मूल पदार्थ, रंग और सिकुड़न का अंतर दोनों मिट्टी-समूहों को अलग करता है।"
    },
    "pa": {
      "stem": "ਲਾਲ-ਪੀਲੀ ਅਤੇ ਕਾਲੀ ਮਿੱਟੀ ਵਿੱਚ ਸਭ ਤੋਂ ਵਧੀਆ ਫ਼ਰਕ ਕਿਹੜਾ ਹੈ?",
      "options": {
        "Red-yellow soil is linked with crystalline rocks and iron colour, while black soil is strongly linked with basaltic clay and shrink-crack behaviour": "ਲਾਲ-ਪੀਲੀ ਸਫ਼ਟਿਕੀ ਚੱਟਾਨਾਂ ਅਤੇ ਲੋਹੇ ਦੇ ਰੰਗ ਨਾਲ; ਕਾਲੀ ਬਸਾਲਟੀ ਚੀਕਣੀ ਮਿੱਟੀ ਅਤੇ ਸੁੰਗੜਨ-ਦਰਾਰਾਂ ਨਾਲ ਜੁੜੀ ਹੈ",
        "Both are identical forms of khadar": "ਦੋਵੇਂ ਖਾਦਰ ਦੇ ਇੱਕੋ ਰੂਪ ਹਨ",
        "Black soil is always river-deposited": "ਕਾਲੀ ਮਿੱਟੀ ਹਮੇਸ਼ਾ ਦਰਿਆਈ ਨਿਖੇਪ ਹੈ",
        "Red-yellow soil is defined by annual flood renewal": "ਲਾਲ-ਪੀਲੀ ਸਾਲਾਨਾ ਹੜ੍ਹ ਨਵੀਨੀਕਰਨ ਨਾਲ ਪਰਿਭਾਸ਼ਿਤ ਹੈ"
      },
      "explanation": "ਮੂਲ ਪਦਾਰਥ, ਰੰਗ ਅਤੇ ਸੁੰਗੜਨ ਦਾ ਫ਼ਰਕ ਦੋਵੇਂ ਮਿੱਟੀ-ਸਮੂਹ ਵੱਖ ਕਰਦਾ ਹੈ।"
    }
  }
};
