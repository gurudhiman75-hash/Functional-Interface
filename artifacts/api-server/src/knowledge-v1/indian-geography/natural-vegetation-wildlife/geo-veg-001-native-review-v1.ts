import { GEO_VEG_NATIVE_CP012_V1 } from "./geo-veg-001-native-cp012-v1";
import { GEO_VEG_NATIVE_CP011_V1 } from "./geo-veg-001-native-cp011-v1";
import { GEO_VEG_NATIVE_CP010_V1 } from "./geo-veg-001-native-cp010-v1";
import { GEO_VEG_NATIVE_CP009_V1 } from "./geo-veg-001-native-cp009-v1";
import { GEO_VEG_NATIVE_CP008_V1 } from "./geo-veg-001-native-cp008-v1";
import { GEO_VEG_NATIVE_CP007_V1 } from "./geo-veg-001-native-cp007-v1";
import { GEO_VEG_NATIVE_CP006_V1 } from "./geo-veg-001-native-cp006-v1";
import { GEO_VEG_NATIVE_CP005_V1 } from "./geo-veg-001-native-cp005-v1";
import { GEO_VEG_NATIVE_CP004_V1 } from "./geo-veg-001-native-cp004-v1";
import { GEO_VEG_NATIVE_CP003_V1 } from "./geo-veg-001-native-cp003-v1";
import { GEO_VEG_NATIVE_CP002_V1 } from "./geo-veg-001-native-cp002-v1";

type LocalizedFields = {
  stem: string;
  options: Readonly<Record<string, string>>;
  explanation: string;
};

export const GEO_VEG_NATIVE_REVIEW_V1: Readonly<Record<string, Record<"hi" | "pa", LocalizedFields>>> = {
  ...GEO_VEG_NATIVE_CP012_V1,
  ...GEO_VEG_NATIVE_CP011_V1,
  ...GEO_VEG_NATIVE_CP010_V1,
  ...GEO_VEG_NATIVE_CP009_V1,
  ...GEO_VEG_NATIVE_CP008_V1,
  ...GEO_VEG_NATIVE_CP007_V1,
  ...GEO_VEG_NATIVE_CP006_V1,
  ...GEO_VEG_NATIVE_CP005_V1,
  ...GEO_VEG_NATIVE_CP002_V1,
  ...GEO_VEG_NATIVE_CP003_V1,
  ...GEO_VEG_NATIVE_CP004_V1,
  "GEO-VEG-001-CP001-Q001": {
    hi: {
      stem: "प्राकृतिक वनस्पति की सबसे सही परिभाषा कौन-सी है?",
      options: {
        "A plant community that grows naturally without human aid and remains undisturbed for a long time": "पौधों का ऐसा समुदाय जो बिना मानवीय सहायता के उगे और लंबे समय तक बिना हस्तक्षेप के बना रहे",
        "A crop raised every season with irrigation": "हर मौसम में सिंचाई करके उगाई गई फसल",
        "Trees planted along roads by people": "लोगों द्वारा सड़कों के किनारे लगाए गए पेड़",
        "Any group of plants grown for commercial use": "व्यावसायिक उपयोग के लिए उगाए गए पौधों का कोई भी समूह",
      },
      explanation: "प्राकृतिक वनस्पति बिना मानवीय रोपण या खेती के विकसित होती है। लंबे समय तक हस्तक्षेप न होने से पौधे स्थानीय परिस्थितियों के अनुकूल ढलते हैं।",
    },
    pa: {
      stem: "ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਦੀ ਸਭ ਤੋਂ ਸਹੀ ਪਰਿਭਾਸ਼ਾ ਕਿਹੜੀ ਹੈ?",
      options: {
        "A plant community that grows naturally without human aid and remains undisturbed for a long time": "ਪੌਦਿਆਂ ਦਾ ਅਜਿਹਾ ਸਮੂਹ ਜੋ ਮਨੁੱਖੀ ਮਦਦ ਤੋਂ ਬਿਨਾਂ ਉੱਗੇ ਅਤੇ ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਬਿਨਾਂ ਦਖ਼ਲ ਦੇ ਬਣਿਆ ਰਹੇ",
        "A crop raised every season with irrigation": "ਹਰ ਮੌਸਮ ਵਿੱਚ ਸਿੰਜਾਈ ਕਰਕੇ ਉਗਾਈ ਗਈ ਫ਼ਸਲ",
        "Trees planted along roads by people": "ਲੋਕਾਂ ਵੱਲੋਂ ਸੜਕਾਂ ਕਿਨਾਰੇ ਲਾਏ ਰੁੱਖ",
        "Any group of plants grown for commercial use": "ਵਪਾਰ ਲਈ ਉਗਾਇਆ ਗਿਆ ਪੌਦਿਆਂ ਦਾ ਕੋਈ ਵੀ ਸਮੂਹ",
      },
      explanation: "ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਮਨੁੱਖਾਂ ਵੱਲੋਂ ਲਾਏ ਜਾਂ ਕਾਸ਼ਤ ਕੀਤੇ ਬਿਨਾਂ ਵਿਕਸਦੀ ਹੈ। ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਦਖ਼ਲ ਨਾ ਹੋਣ ਕਾਰਨ ਪੌਦੇ ਸਥਾਨਕ ਹਾਲਾਤਾਂ ਅਨੁਸਾਰ ਢਲ ਜਾਂਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q002": {
    hi: {
      stem: "इनमें से कौन-सा प्राकृतिक वनस्पति का उदाहरण है?",
      options: {
        "A mango orchard": "आम का बाग",
        "A naturally growing forest community": "अपने आप विकसित हुआ वन",
        "A tea plantation": "चाय का बागान",
        "A city park planted with decorative trees": "सजावटी पेड़ों वाला शहरी पार्क",
      },
      explanation: "अपने आप विकसित हुआ वन प्राकृतिक वनस्पति है। फलों के बाग, बागान और सजावटी पार्क लोग लगाते या सँभालते हैं।",
    },
    pa: {
      stem: "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਦੀ ਮਿਸਾਲ ਕਿਹੜੀ ਹੈ?",
      options: {
        "A mango orchard": "ਅੰਬਾਂ ਦਾ ਬਾਗ਼",
        "A naturally growing forest community": "ਆਪਣੇ ਆਪ ਵਿਕਸਿਆ ਜੰਗਲ",
        "A tea plantation": "ਚਾਹ ਦਾ ਬਾਗ਼ਾਨ",
        "A city park planted with decorative trees": "ਸਜਾਵਟੀ ਰੁੱਖਾਂ ਵਾਲਾ ਸ਼ਹਿਰੀ ਪਾਰਕ",
      },
      explanation: "ਆਪਣੇ ਆਪ ਵਿਕਸਿਆ ਜੰਗਲ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਹੈ। ਫਲਾਂ ਦੇ ਬਾਗ਼, ਬਾਗ਼ਾਨ ਅਤੇ ਸਜਾਵਟੀ ਪਾਰਕ ਲੋਕ ਲਾਉਂਦੇ ਜਾਂ ਸਾਂਭਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q003": {
    hi: {
      stem: "एक ही प्रजाति का पेड़ जंगल में अपने आप उगता है और बगीचे में लगाया भी जाता है। किस बात से तय होगा कि वह प्राकृतिक वनस्पति का हिस्सा है?",
      options: {
        "Whether the tree is tall": "पेड़ लंबा है या नहीं",
        "Whether the tree produces fruit": "पेड़ पर फल लगते हैं या नहीं",
        "Whether it developed naturally without human planting and remained undisturbed": "पेड़ बिना मानवीय रोपण के उगा और बिना हस्तक्षेप के बढ़ा या नहीं",
        "Whether the tree has wide leaves": "पेड़ की पत्तियाँ चौड़ी हैं या नहीं",
      },
      explanation: "किसी पेड़ का प्राकृतिक वनस्पति में होना उसके उगने और बढ़ने के तरीके पर निर्भर है। उसी प्रजाति का बगीचे में लगाया गया पेड़ इसका हिस्सा नहीं है।",
    },
    pa: {
      stem: "ਇੱਕੋ ਪ੍ਰਜਾਤੀ ਦਾ ਰੁੱਖ ਜੰਗਲ ਵਿੱਚ ਆਪਣੇ ਆਪ ਉੱਗਦਾ ਹੈ ਅਤੇ ਬਾਗ਼ ਵਿੱਚ ਲਾਇਆ ਵੀ ਜਾਂਦਾ ਹੈ। ਉਹ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਦਾ ਹਿੱਸਾ ਹੈ ਜਾਂ ਨਹੀਂ, ਇਹ ਕਿਸ ਗੱਲ ਤੋਂ ਪਤਾ ਲੱਗੇਗਾ?",
      options: {
        "Whether the tree is tall": "ਰੁੱਖ ਉੱਚਾ ਹੈ ਜਾਂ ਨਹੀਂ",
        "Whether the tree produces fruit": "ਰੁੱਖ ਨੂੰ ਫਲ ਲੱਗਦੇ ਹਨ ਜਾਂ ਨਹੀਂ",
        "Whether it developed naturally without human planting and remained undisturbed": "ਰੁੱਖ ਆਪਣੇ ਆਪ ਉੱਗਿਆ ਤੇ ਬਿਨਾਂ ਮਨੁੱਖੀ ਦਖ਼ਲ ਦੇ ਵਧਿਆ ਜਾਂ ਨਹੀਂ",
        "Whether the tree has wide leaves": "ਰੁੱਖ ਦੇ ਪੱਤੇ ਚੌੜੇ ਹਨ ਜਾਂ ਨਹੀਂ",
      },
      explanation: "ਰੁੱਖ ਦਾ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਦਾ ਹਿੱਸਾ ਹੋਣਾ ਉਸ ਦੇ ਉੱਗਣ ਅਤੇ ਵਧਣ ਦੇ ਢੰਗ ਉੱਤੇ ਨਿਰਭਰ ਹੈ। ਉਸੇ ਪ੍ਰਜਾਤੀ ਦਾ ਬਾਗ਼ ਵਿੱਚ ਲਾਇਆ ਰੁੱਖ ਇਸ ਦਾ ਹਿੱਸਾ ਨਹੀਂ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q004": {
    hi: {
      stem: "प्राकृतिक वनस्पति के लिए लंबे समय तक मानवीय हस्तक्षेप न होना क्यों ज़रूरी है?",
      options: {
        "It guarantees that all plants become evergreen": "इससे सभी पौधे सदाबहार बन जाते हैं",
        "It removes the influence of rainfall": "इससे वर्षा का प्रभाव खत्म हो जाता है",
        "It makes every soil equally fertile": "इससे हर मिट्टी समान रूप से उपजाऊ हो जाती है",
        "It allows plant species to adjust to local climate and soil conditions": "इससे पौधे स्थानीय जलवायु और मिट्टी के अनुकूल ढल पाते हैं",
      },
      explanation: "लंबे समय तक हस्तक्षेप न होने से पौधों की प्रजातियों को स्थानीय जलवायु और मिट्टी के अनुकूल ढलने का समय मिलता है।",
    },
    pa: {
      stem: "ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਲਈ ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਮਨੁੱਖੀ ਦਖ਼ਲ ਨਾ ਹੋਣਾ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ?",
      options: {
        "It guarantees that all plants become evergreen": "ਇਸ ਨਾਲ ਸਾਰੇ ਪੌਦੇ ਸਦਾਬਹਾਰ ਬਣ ਜਾਂਦੇ ਹਨ",
        "It removes the influence of rainfall": "ਇਸ ਨਾਲ ਮੀਂਹ ਦਾ ਅਸਰ ਖ਼ਤਮ ਹੋ ਜਾਂਦਾ ਹੈ",
        "It makes every soil equally fertile": "ਇਸ ਨਾਲ ਹਰ ਮਿੱਟੀ ਇੱਕੋ ਜਿੰਨੀ ਉਪਜਾਊ ਹੋ ਜਾਂਦੀ ਹੈ",
        "It allows plant species to adjust to local climate and soil conditions": "ਇਸ ਨਾਲ ਪੌਦੇ ਸਥਾਨਕ ਜਲਵਾਯੂ ਅਤੇ ਮਿੱਟੀ ਅਨੁਸਾਰ ਢਲ ਜਾਂਦੇ ਹਨ",
      },
      explanation: "ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਦਖ਼ਲ ਨਾ ਹੋਣ ਨਾਲ ਪੌਦਿਆਂ ਦੀਆਂ ਪ੍ਰਜਾਤੀਆਂ ਨੂੰ ਸਥਾਨਕ ਜਲਵਾਯੂ ਅਤੇ ਮਿੱਟੀ ਅਨੁਸਾਰ ਢਲਣ ਦਾ ਸਮਾਂ ਮਿਲਦਾ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q005": {
    hi: {
      stem: "कौन-सी विशेषता प्राकृतिक वनस्पति को खेती करके उगाए गए पौधों से अलग करती है?",
      options: {
        "Natural development without deliberate human cultivation": "मानवीय खेती के बिना अपने आप विकसित होना",
        "Presence of green leaves": "हरी पत्तियाँ होना",
        "Growth on fertile soil": "उपजाऊ मिट्टी पर उगना",
        "Occurrence in a warm climate": "गर्म जलवायु में पाया जाना",
      },
      explanation: "हरी पत्तियाँ, उपजाऊ मिट्टी और गर्म जलवायु दोनों प्रकार की वनस्पति में हो सकती हैं। मुख्य अंतर यह है कि पौधे अपने आप उगे या लोगों ने उन्हें उगाया।",
    },
    pa: {
      stem: "ਕਿਹੜੀ ਖ਼ਾਸੀਅਤ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਨੂੰ ਕਾਸ਼ਤ ਕਰਕੇ ਉਗਾਏ ਪੌਦਿਆਂ ਤੋਂ ਵੱਖ ਕਰਦੀ ਹੈ?",
      options: {
        "Natural development without deliberate human cultivation": "ਮਨੁੱਖੀ ਕਾਸ਼ਤ ਤੋਂ ਬਿਨਾਂ ਆਪਣੇ ਆਪ ਵਿਕਸਣਾ",
        "Presence of green leaves": "ਹਰੇ ਪੱਤਿਆਂ ਦਾ ਹੋਣਾ",
        "Growth on fertile soil": "ਉਪਜਾਊ ਮਿੱਟੀ ਉੱਤੇ ਉੱਗਣਾ",
        "Occurrence in a warm climate": "ਗਰਮ ਜਲਵਾਯੂ ਵਿੱਚ ਮਿਲਣਾ",
      },
      explanation: "ਹਰੇ ਪੱਤੇ, ਉਪਜਾਊ ਮਿੱਟੀ ਅਤੇ ਗਰਮ ਜਲਵਾਯੂ ਦੋਵੇਂ ਕਿਸਮਾਂ ਦੀ ਬਨਸਪਤੀ ਵਿੱਚ ਹੋ ਸਕਦੇ ਹਨ। ਮੁੱਖ ਫ਼ਰਕ ਇਹ ਹੈ ਕਿ ਪੌਦੇ ਆਪਣੇ ਆਪ ਉੱਗੇ ਜਾਂ ਲੋਕਾਂ ਨੇ ਉਗਾਏ।",
    },
  },
  "GEO-VEG-001-CP001-Q006": {
    hi: {
      stem: "स्थल A पर कई वर्षों में अपने आप विकसित हुआ वन है। स्थल B पर उन्हीं प्रजातियों के पेड़ों का प्रबंधित बागान है। कौन-सा निष्कर्ष सही है?",
      options: {
        "Both are natural because the species are identical": "प्रजातियाँ एक जैसी हैं, इसलिए दोनों प्राकृतिक हैं",
        "Site A is natural vegetation, while Site B is planted vegetation": "स्थल A की वनस्पति प्राकृतिक है, जबकि स्थल B की वनस्पति लगाई गई है",
        "Only Site B is natural because it is managed": "केवल स्थल B प्राकृतिक है, क्योंकि उसका प्रबंधन किया जाता है",
        "Neither can be called vegetation": "दोनों में से किसी को भी वनस्पति नहीं कह सकते",
      },
      explanation: "स्थल A पर वन अपने आप विकसित हुआ और लंबे समय तक उसमें मानवीय हस्तक्षेप नहीं हुआ। स्थल B पर पेड़ लोगों ने लगाए और उनकी देखभाल की।",
    },
    pa: {
      stem: "ਥਾਂ A ਉੱਤੇ ਕਈ ਸਾਲਾਂ ਵਿੱਚ ਆਪਣੇ ਆਪ ਵਿਕਸਿਆ ਜੰਗਲ ਹੈ। ਥਾਂ B ਉੱਤੇ ਉਨ੍ਹਾਂ ਹੀ ਪ੍ਰਜਾਤੀਆਂ ਦੇ ਰੁੱਖਾਂ ਦਾ ਬਾਗ਼ਾਨ ਹੈ ਜਿਸ ਦੀ ਦੇਖਭਾਲ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਕਿਹੜਾ ਸਿੱਟਾ ਸਹੀ ਹੈ?",
      options: {
        "Both are natural because the species are identical": "ਪ੍ਰਜਾਤੀਆਂ ਇੱਕੋ ਜਿਹੀਆਂ ਹਨ, ਇਸ ਲਈ ਦੋਵੇਂ ਕੁਦਰਤੀ ਹਨ",
        "Site A is natural vegetation, while Site B is planted vegetation": "ਥਾਂ A ਦੀ ਬਨਸਪਤੀ ਕੁਦਰਤੀ ਹੈ, ਜਦਕਿ ਥਾਂ B ਦੀ ਬਨਸਪਤੀ ਲਾਈ ਗਈ ਹੈ",
        "Only Site B is natural because it is managed": "ਸਿਰਫ਼ ਥਾਂ B ਕੁਦਰਤੀ ਹੈ ਕਿਉਂਕਿ ਉਸ ਦੀ ਦੇਖਭਾਲ ਹੁੰਦੀ ਹੈ",
        "Neither can be called vegetation": "ਦੋਵਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਨੂੰ ਵੀ ਬਨਸਪਤੀ ਨਹੀਂ ਕਹਿ ਸਕਦੇ",
      },
      explanation: "ਥਾਂ A ਦਾ ਜੰਗਲ ਆਪਣੇ ਆਪ ਵਿਕਸਿਆ ਅਤੇ ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਉਸ ਵਿੱਚ ਮਨੁੱਖੀ ਦਖ਼ਲ ਨਹੀਂ ਹੋਇਆ। ਥਾਂ B ਦੇ ਰੁੱਖ ਲੋਕਾਂ ਨੇ ਲਾਏ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀ ਦੇਖਭਾਲ ਕੀਤੀ।",
    },
  },
  "GEO-VEG-001-CP001-Q007": {
    hi: {
      stem: "जो वनस्पति बिना मानवीय सहायता के उगी हो और लंबे समय तक बिना हस्तक्षेप के बनी रही हो, उसे क्या कहते हैं?",
      options: {
        "Plantation vegetation": "बागान की वनस्पति",
        "Seasonal crop cover": "मौसमी फसलें",
        "Virgin vegetation": "अक्षत वनस्पति",
        "Urban landscaping": "शहरी हरित सजावट",
      },
      explanation: "लंबे समय तक बिना हस्तक्षेप के अपने आप विकसित हुई वनस्पति को अक्षत वनस्पति कहते हैं।",
    },
    pa: {
      stem: "ਜਿਹੜੀ ਬਨਸਪਤੀ ਮਨੁੱਖੀ ਮਦਦ ਤੋਂ ਬਿਨਾਂ ਉੱਗੀ ਹੋਵੇ ਅਤੇ ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਬਿਨਾਂ ਦਖ਼ਲ ਦੇ ਬਣੀ ਰਹੀ ਹੋਵੇ, ਉਸ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?",
      options: {
        "Plantation vegetation": "ਬਾਗ਼ਾਨ ਦੀ ਬਨਸਪਤੀ",
        "Seasonal crop cover": "ਮੌਸਮੀ ਫ਼ਸਲਾਂ",
        "Virgin vegetation": "ਅਛੂਤੀ ਬਨਸਪਤੀ",
        "Urban landscaping": "ਸ਼ਹਿਰੀ ਹਰਿਆਵਲ ਦੀ ਸਜਾਵਟ",
      },
      explanation: "ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਬਿਨਾਂ ਦਖ਼ਲ ਦੇ ਆਪਣੇ ਆਪ ਵਿਕਸੀ ਬਨਸਪਤੀ ਨੂੰ ਅਛੂਤੀ ਬਨਸਪਤੀ ਕਹਿੰਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q008": {
    hi: {
      stem: "एनसीईआरटी की परिभाषा के अनुसार इनमें से किसे प्राकृतिक या अक्षत वनस्पति नहीं माना जाता?",
      options: {
        "An undisturbed natural forest": "बिना हस्तक्षेप वाला प्राकृतिक वन",
        "Naturally growing woodland": "अपने आप उगे पेड़ों वाला वन",
        "Wild plant communities in an uncultivated area": "बिना खेती वाले इलाके में जंगली पौधों के समुदाय",
        "A cultivated fruit orchard": "लगाया गया फलों का बाग",
      },
      explanation: "फलों का बाग लोग लगाते और सँभालते हैं। अपने आप उगी वनस्पति लंबे समय तक बिना हस्तक्षेप के बनी रहे तो वह इस परिभाषा में आती है।",
    },
    pa: {
      stem: "ਐੱਨਸੀਈਆਰਟੀ ਦੀ ਪਰਿਭਾਸ਼ਾ ਅਨੁਸਾਰ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸ ਨੂੰ ਕੁਦਰਤੀ ਜਾਂ ਅਛੂਤੀ ਬਨਸਪਤੀ ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ?",
      options: {
        "An undisturbed natural forest": "ਮਨੁੱਖੀ ਦਖ਼ਲ ਤੋਂ ਰਹਿਤ ਕੁਦਰਤੀ ਜੰਗਲ",
        "Naturally growing woodland": "ਆਪਣੇ ਆਪ ਉੱਗੇ ਰੁੱਖਾਂ ਵਾਲਾ ਜੰਗਲ",
        "Wild plant communities in an uncultivated area": "ਬਿਨਾਂ ਕਾਸ਼ਤ ਵਾਲੇ ਇਲਾਕੇ ਵਿੱਚ ਜੰਗਲੀ ਪੌਦਿਆਂ ਦੇ ਸਮੂਹ",
        "A cultivated fruit orchard": "ਲਾਇਆ ਹੋਇਆ ਫਲਾਂ ਦਾ ਬਾਗ਼",
      },
      explanation: "ਫਲਾਂ ਦਾ ਬਾਗ਼ ਲੋਕ ਲਾਉਂਦੇ ਅਤੇ ਸਾਂਭਦੇ ਹਨ। ਆਪਣੇ ਆਪ ਉੱਗੀ ਬਨਸਪਤੀ ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਬਿਨਾਂ ਦਖ਼ਲ ਦੇ ਬਣੀ ਰਹੇ ਤਾਂ ਉਹ ਇਸ ਪਰਿਭਾਸ਼ਾ ਵਿੱਚ ਆਉਂਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q009": {
    hi: {
      stem: "कौन-सा कथन अक्षत वनस्पति और बागान के बीच सही अंतर बताता है?",
      options: {
        "Virgin vegetation develops naturally, whereas a plantation is deliberately established by people": "अक्षत वनस्पति अपने आप विकसित होती है, जबकि बागान लोग लगाते हैं",
        "Virgin vegetation always contains only one species": "अक्षत वनस्पति में हमेशा केवल एक प्रजाति होती है",
        "A plantation can never contain trees": "बागान में कभी पेड़ नहीं हो सकते",
        "Virgin vegetation occurs only in mountains": "अक्षत वनस्पति केवल पहाड़ों में पाई जाती है",
      },
      explanation: "अक्षत वनस्पति अपने आप विकसित होती है और लंबे समय तक उससे छेड़छाड़ नहीं होती। बागान लोग किसी उद्देश्य से लगाते हैं और आम तौर पर उसकी देखभाल करते हैं।",
    },
    pa: {
      stem: "ਕਿਹੜਾ ਕਥਨ ਅਛੂਤੀ ਬਨਸਪਤੀ ਅਤੇ ਬਾਗ਼ਾਨ ਵਿਚਲਾ ਸਹੀ ਫ਼ਰਕ ਦੱਸਦਾ ਹੈ?",
      options: {
        "Virgin vegetation develops naturally, whereas a plantation is deliberately established by people": "ਅਛੂਤੀ ਬਨਸਪਤੀ ਆਪਣੇ ਆਪ ਵਿਕਸਦੀ ਹੈ, ਜਦਕਿ ਬਾਗ਼ਾਨ ਲੋਕ ਲਾਉਂਦੇ ਹਨ",
        "Virgin vegetation always contains only one species": "ਅਛੂਤੀ ਬਨਸਪਤੀ ਵਿੱਚ ਹਮੇਸ਼ਾ ਸਿਰਫ਼ ਇੱਕ ਪ੍ਰਜਾਤੀ ਹੁੰਦੀ ਹੈ",
        "A plantation can never contain trees": "ਬਾਗ਼ਾਨ ਵਿੱਚ ਕਦੇ ਰੁੱਖ ਨਹੀਂ ਹੋ ਸਕਦੇ",
        "Virgin vegetation occurs only in mountains": "ਅਛੂਤੀ ਬਨਸਪਤੀ ਸਿਰਫ਼ ਪਹਾੜਾਂ ਵਿੱਚ ਮਿਲਦੀ ਹੈ",
      },
      explanation: "ਅਛੂਤੀ ਬਨਸਪਤੀ ਆਪਣੇ ਆਪ ਵਿਕਸਦੀ ਹੈ ਅਤੇ ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਉਸ ਵਿੱਚ ਦਖ਼ਲ ਨਹੀਂ ਹੁੰਦਾ। ਬਾਗ਼ਾਨ ਲੋਕ ਕਿਸੇ ਮਕਸਦ ਲਈ ਲਾਉਂਦੇ ਹਨ ਅਤੇ ਆਮ ਤੌਰ ਉੱਤੇ ਉਸ ਦੀ ਦੇਖਭਾਲ ਕਰਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q010": {
    hi: {
      stem: "कथन पढ़ें। I. अक्षत वनस्पति बिना मानवीय सहायता के विकसित होती है। II. खेती की फसलें अक्षत वनस्पति में शामिल हैं। कौन-सा विकल्प सही है?",
      options: {
        "Only II is correct": "केवल II सही है",
        "Only I is correct": "केवल I सही है",
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Neither I nor II is correct": "न I सही है, न II",
      },
      explanation: "अक्षत वनस्पति अपने आप विकसित होती है, इसलिए कथन I सही है। फसलें वनस्पति तो हैं, पर उन्हें लोग उगाते हैं, इसलिए कथन II गलत है।",
    },
    pa: {
      stem: "ਕਥਨ ਪੜ੍ਹੋ। I. ਅਛੂਤੀ ਬਨਸਪਤੀ ਮਨੁੱਖੀ ਮਦਦ ਤੋਂ ਬਿਨਾਂ ਵਿਕਸਦੀ ਹੈ। II. ਕਾਸ਼ਤ ਕੀਤੀਆਂ ਫ਼ਸਲਾਂ ਅਛੂਤੀ ਬਨਸਪਤੀ ਵਿੱਚ ਸ਼ਾਮਲ ਹਨ। ਕਿਹੜਾ ਵਿਕਲਪ ਸਹੀ ਹੈ?",
      options: {
        "Only II is correct": "ਸਿਰਫ਼ II ਸਹੀ ਹੈ",
        "Only I is correct": "ਸਿਰਫ਼ I ਸਹੀ ਹੈ",
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II",
      },
      explanation: "ਅਛੂਤੀ ਬਨਸਪਤੀ ਆਪਣੇ ਆਪ ਵਿਕਸਦੀ ਹੈ, ਇਸ ਲਈ ਕਥਨ I ਸਹੀ ਹੈ। ਫ਼ਸਲਾਂ ਬਨਸਪਤੀ ਤਾਂ ਹਨ, ਪਰ ਉਨ੍ਹਾਂ ਨੂੰ ਲੋਕ ਉਗਾਉਂਦੇ ਹਨ, ਇਸ ਲਈ ਕਥਨ II ਗ਼ਲਤ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q011": {
    hi: {
      stem: "खेती की फसलों को अक्षत वनस्पति क्यों नहीं माना जाता?",
      options: {
        "They always grow in deserts": "वे हमेशा रेगिस्तान में उगती हैं",
        "They contain no plant species": "उनमें पौधों की कोई प्रजाति नहीं होती",
        "Their growth is deliberately directed by human cultivation": "लोग खेती करके उन्हें उगाते हैं",
        "They cannot survive rainfall": "वे वर्षा में जीवित नहीं रह सकतीं",
      },
      explanation: "बुआई, किस्म का चुनाव और खेत की देखभाल लोगों के फैसलों पर निर्भर हैं। अक्षत वनस्पति इस तरह की खेती के बिना विकसित होती है।",
    },
    pa: {
      stem: "ਕਾਸ਼ਤ ਕੀਤੀਆਂ ਫ਼ਸਲਾਂ ਨੂੰ ਅਛੂਤੀ ਬਨਸਪਤੀ ਕਿਉਂ ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ?",
      options: {
        "They always grow in deserts": "ਉਹ ਹਮੇਸ਼ਾ ਮਾਰੂਥਲਾਂ ਵਿੱਚ ਉੱਗਦੀਆਂ ਹਨ",
        "They contain no plant species": "ਉਨ੍ਹਾਂ ਵਿੱਚ ਪੌਦਿਆਂ ਦੀ ਕੋਈ ਪ੍ਰਜਾਤੀ ਨਹੀਂ ਹੁੰਦੀ",
        "Their growth is deliberately directed by human cultivation": "ਲੋਕ ਉਨ੍ਹਾਂ ਦੀ ਕਾਸ਼ਤ ਕਰਕੇ ਉਗਾਉਂਦੇ ਹਨ",
        "They cannot survive rainfall": "ਉਹ ਮੀਂਹ ਵਿੱਚ ਜਿਉਂਦੀਆਂ ਨਹੀਂ ਰਹਿ ਸਕਦੀਆਂ",
      },
      explanation: "ਬਿਜਾਈ, ਕਿਸਮ ਦੀ ਚੋਣ ਅਤੇ ਖੇਤ ਦੀ ਦੇਖਭਾਲ ਲੋਕਾਂ ਦੇ ਫ਼ੈਸਲਿਆਂ ਉੱਤੇ ਨਿਰਭਰ ਹੈ। ਅਛੂਤੀ ਬਨਸਪਤੀ ਅਜਿਹੀ ਕਾਸ਼ਤ ਤੋਂ ਬਿਨਾਂ ਵਿਕਸਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q012": {
    hi: {
      stem: "इनमें से कौन-सी जगह अक्षत वनस्पति का सबसे स्पष्ट उदाहरण है?",
      options: {
        "The managed timber plantation": "लकड़ी के लिए लगाया गया बागान",
        "The fruit orchard": "फलों का बाग",
        "The landscaped park": "सजाकर बनाया गया पार्क",
        "The old natural forest": "पुराना प्राकृतिक वन",
      },
      explanation: "पुराना प्राकृतिक वन अपने आप विकसित हुआ। बाकी तीनों जगहों पर लोगों ने पौधे लगाए या उनकी देखभाल की।",
    },
    pa: {
      stem: "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਥਾਂ ਅਛੂਤੀ ਬਨਸਪਤੀ ਦੀ ਸਭ ਤੋਂ ਸਪਸ਼ਟ ਮਿਸਾਲ ਹੈ?",
      options: {
        "The managed timber plantation": "ਲੱਕੜ ਲਈ ਲਾਇਆ ਬਾਗ਼ਾਨ",
        "The fruit orchard": "ਫਲਾਂ ਦਾ ਬਾਗ਼",
        "The landscaped park": "ਸਜਾ ਕੇ ਬਣਾਇਆ ਪਾਰਕ",
        "The old natural forest": "ਪੁਰਾਣਾ ਕੁਦਰਤੀ ਜੰਗਲ",
      },
      explanation: "ਪੁਰਾਣਾ ਕੁਦਰਤੀ ਜੰਗਲ ਆਪਣੇ ਆਪ ਵਿਕਸਿਆ। ਬਾਕੀ ਤਿੰਨ ਥਾਵਾਂ ਉੱਤੇ ਲੋਕਾਂ ਨੇ ਪੌਦੇ ਲਾਏ ਜਾਂ ਉਨ੍ਹਾਂ ਦੀ ਦੇਖਭਾਲ ਕੀਤੀ।",
    },
  },
  "GEO-VEG-001-CP001-Q013": {
    hi: {
      stem: "'फ्लोरा' शब्द का क्या अर्थ है?",
      options: {
        "Plants of a particular region or period": "किसी क्षेत्र या काल के पौधे",
        "Animals of a particular region": "किसी क्षेत्र के जीव-जंतु",
        "Only cultivated crops": "केवल खेती की फसलें",
        "Only forest trees": "केवल जंगल के पेड़",
      },
      explanation: "फ्लोरा किसी क्षेत्र या काल के समस्त पादप जीवन को कहते हैं। इसमें कई प्रकार के पौधे शामिल होते हैं।",
    },
    pa: {
      stem: "‘ਫਲੋਰਾ’ ਸ਼ਬਦ ਦਾ ਕੀ ਅਰਥ ਹੈ?",
      options: {
        "Plants of a particular region or period": "ਕਿਸੇ ਖੇਤਰ ਜਾਂ ਕਾਲ ਦੇ ਪੌਦੇ",
        "Animals of a particular region": "ਕਿਸੇ ਖੇਤਰ ਦੇ ਜੀਵ-ਜੰਤੂ",
        "Only cultivated crops": "ਸਿਰਫ਼ ਕਾਸ਼ਤ ਕੀਤੀਆਂ ਫ਼ਸਲਾਂ",
        "Only forest trees": "ਸਿਰਫ਼ ਜੰਗਲ ਦੇ ਰੁੱਖ",
      },
      explanation: "ਫਲੋਰਾ ਕਿਸੇ ਖੇਤਰ ਜਾਂ ਕਾਲ ਦੇ ਸਮੁੱਚੇ ਪੌਦਾ ਜਗਤ ਨੂੰ ਕਹਿੰਦੇ ਹਨ। ਇਸ ਵਿੱਚ ਕਈ ਕਿਸਮਾਂ ਦੇ ਪੌਦੇ ਸ਼ਾਮਲ ਹੁੰਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q014": {
    hi: {
      stem: "'फॉना' शब्द का क्या अर्थ है?",
      options: {
        "Animal species of a particular region": "किसी क्षेत्र की जीव-जंतु प्रजातियाँ",
        "Plant species of a region": "किसी क्षेत्र की पादप प्रजातियाँ",
        "Only domestic animals": "केवल पालतू पशु",
        "Only aquatic plants": "केवल जलीय पौधे",
      },
      explanation: "फॉना किसी क्षेत्र के जीव-जंतुओं को कहते हैं। इसमें अलग-अलग आवासों में रहने वाली जंगली प्रजातियाँ भी शामिल हैं।",
    },
    pa: {
      stem: "‘ਫੌਨਾ’ ਸ਼ਬਦ ਦਾ ਕੀ ਅਰਥ ਹੈ?",
      options: {
        "Animal species of a particular region": "ਕਿਸੇ ਖੇਤਰ ਦੀਆਂ ਜੀਵ-ਜੰਤੂ ਪ੍ਰਜਾਤੀਆਂ",
        "Plant species of a region": "ਕਿਸੇ ਖੇਤਰ ਦੀਆਂ ਪੌਦਾ ਪ੍ਰਜਾਤੀਆਂ",
        "Only domestic animals": "ਸਿਰਫ਼ ਪਾਲਤੂ ਪਸ਼ੂ",
        "Only aquatic plants": "ਸਿਰਫ਼ ਜਲ-ਪੌਦੇ",
      },
      explanation: "ਫੌਨਾ ਕਿਸੇ ਖੇਤਰ ਦੇ ਜੀਵ-ਜੰਤੂਆਂ ਨੂੰ ਕਹਿੰਦੇ ਹਨ। ਇਸ ਵਿੱਚ ਵੱਖ-ਵੱਖ ਵਾਸ-ਥਾਵਾਂ ਵਿੱਚ ਰਹਿਣ ਵਾਲੀਆਂ ਜੰਗਲੀ ਪ੍ਰਜਾਤੀਆਂ ਵੀ ਸ਼ਾਮਲ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q015": {
    hi: {
      stem: "कौन-सा जोड़ा सही है?",
      options: {
        "Flora—plants; fauna—animals": "फ्लोरा — पौधे, फॉना — जीव-जंतु",
        "Flora—animals; fauna—plants": "फ्लोरा — जीव-जंतु, फॉना — पौधे",
        "Flora—soil; fauna—rainfall": "फ्लोरा — मिट्टी, फॉना — वर्षा",
        "Flora—climate; fauna—relief": "फ्लोरा — जलवायु, फॉना — धरातलीय बनावट",
      },
      explanation: "फ्लोरा और फॉना क्रमशः पादप जीवन और जीव-जंतुओं को दर्शाते हैं। किसी क्षेत्र की जैव विविधता का वर्णन करते समय दोनों शब्द साथ इस्तेमाल होते हैं।",
    },
    pa: {
      stem: "ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      options: {
        "Flora—plants; fauna—animals": "ਫਲੋਰਾ — ਪੌਦੇ, ਫੌਨਾ — ਜੀਵ-ਜੰਤੂ",
        "Flora—animals; fauna—plants": "ਫਲੋਰਾ — ਜੀਵ-ਜੰਤੂ, ਫੌਨਾ — ਪੌਦੇ",
        "Flora—soil; fauna—rainfall": "ਫਲੋਰਾ — ਮਿੱਟੀ, ਫੌਨਾ — ਮੀਂਹ",
        "Flora—climate; fauna—relief": "ਫਲੋਰਾ — ਜਲਵਾਯੂ, ਫੌਨਾ — ਧਰਾਤਲ ਦੀ ਬਣਤਰ",
      },
      explanation: "ਫਲੋਰਾ ਅਤੇ ਫੌਨਾ ਕ੍ਰਮਵਾਰ ਪੌਦਾ ਜਗਤ ਅਤੇ ਜੀਵ-ਜੰਤੂਆਂ ਨੂੰ ਦਰਸਾਉਂਦੇ ਹਨ। ਕਿਸੇ ਖੇਤਰ ਦੀ ਜੈਵ ਵਿਭਿੰਨਤਾ ਦੱਸਣ ਲਈ ਦੋਵੇਂ ਸ਼ਬਦ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q016": {
    hi: {
      stem: "एक अध्ययन में किसी ज़िले के पेड़, घास और झाड़ियाँ दर्ज की गई हैं। अध्ययन के विषय को क्या कहेंगे?",
      options: {
        "Flora": "फ्लोरा",
        "Fauna": "फॉना",
        "Relief": "धरातलीय बनावट",
        "Drainage": "अपवाह तंत्र",
      },
      explanation: "पेड़, घास और झाड़ियाँ पादप जीवन का हिस्सा हैं, इसलिए अध्ययन ज़िले के फ्लोरा का है। फॉना में उस क्षेत्र के जीव-जंतु आते हैं।",
    },
    pa: {
      stem: "ਇੱਕ ਅਧਿਐਨ ਵਿੱਚ ਕਿਸੇ ਜ਼ਿਲ੍ਹੇ ਦੇ ਰੁੱਖ, ਘਾਹ ਅਤੇ ਝਾੜੀਆਂ ਦਰਜ ਕੀਤੀਆਂ ਗਈਆਂ ਹਨ। ਅਧਿਐਨ ਦੇ ਵਿਸ਼ੇ ਨੂੰ ਕੀ ਕਹਾਂਗੇ?",
      options: {
        "Flora": "ਫਲੋਰਾ",
        "Fauna": "ਫੌਨਾ",
        "Relief": "ਧਰਾਤਲ ਦੀ ਬਣਤਰ",
        "Drainage": "ਜਲ-ਨਿਕਾਸ ਪ੍ਰਣਾਲੀ",
      },
      explanation: "ਰੁੱਖ, ਘਾਹ ਤੇ ਝਾੜੀਆਂ ਪੌਦਾ ਜਗਤ ਦਾ ਹਿੱਸਾ ਹਨ, ਇਸ ਲਈ ਅਧਿਐਨ ਜ਼ਿਲ੍ਹੇ ਦੇ ਫਲੋਰਾ ਬਾਰੇ ਹੈ। ਫੌਨਾ ਵਿੱਚ ਉਸ ਖੇਤਰ ਦੇ ਜੀਵ-ਜੰਤੂ ਆਉਂਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q017": {
    hi: {
      stem: "एक सर्वेक्षण में जंगल के हिरण, पक्षी, सरीसृप और कीट दर्ज किए गए हैं। इन सबके लिए कौन-सा शब्द इस्तेमाल होता है?",
      options: {
        "Fauna": "फॉना",
        "Flora": "फ्लोरा",
        "Soil profile": "मिट्टी की परतों की रूपरेखा",
        "Vegetation type only": "केवल वनस्पति का प्रकार",
      },
      explanation: "हिरण, पक्षी, सरीसृप और कीट सभी जीव-जंतु हैं और जंगल के फॉना का हिस्सा हैं। वहाँ के पौधे फ्लोरा में आते हैं।",
    },
    pa: {
      stem: "ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ ਜੰਗਲ ਦੇ ਹਿਰਨ, ਪੰਛੀ, ਸੱਪਾਂ ਵਰਗੇ ਰੀਂਗਣ ਵਾਲੇ ਜੀਵ ਅਤੇ ਕੀੜੇ ਦਰਜ ਕੀਤੇ ਗਏ ਹਨ। ਇਨ੍ਹਾਂ ਸਭ ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?",
      options: {
        "Fauna": "ਫੌਨਾ",
        "Flora": "ਫਲੋਰਾ",
        "Soil profile": "ਮਿੱਟੀ ਦੀਆਂ ਪਰਤਾਂ ਦੀ ਰੂਪਰੇਖਾ",
        "Vegetation type only": "ਸਿਰਫ਼ ਬਨਸਪਤੀ ਦੀ ਕਿਸਮ",
      },
      explanation: "ਹਿਰਨ, ਪੰਛੀ, ਰੀਂਗਣ ਵਾਲੇ ਜੀਵ ਅਤੇ ਕੀੜੇ ਜੰਗਲ ਦੇ ਫੌਨਾ ਦਾ ਹਿੱਸਾ ਹਨ। ਉੱਥੋਂ ਦੇ ਪੌਦੇ ਫਲੋਰਾ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q018": {
    hi: {
      stem: "फ्लोरा और फॉना के बारे में कौन-सा कथन सही है?",
      options: {
        "They refer respectively to plant life and animal life of a region": "ये क्रमशः किसी क्षेत्र के पौधों और जीव-जंतुओं को दर्शाते हैं",
        "Both terms refer only to forests": "दोनों शब्द केवल जंगलों के लिए हैं",
        "Flora refers only to crops and fauna only to livestock": "फ्लोरा केवल फसलों और फॉना केवल पशुधन के लिए है",
        "Both terms refer to climatic factors": "दोनों शब्द जलवायु के कारकों के लिए हैं",
      },
      explanation: "फ्लोरा और फॉना किसी क्षेत्र के पादप जीवन और जीव-जंतुओं के लिए व्यापक शब्द हैं। इनका दायरा खेती, जंगल, पशुधन या किसी एक जलवायु तक सीमित नहीं है।",
    },
    pa: {
      stem: "ਫਲੋਰਾ ਅਤੇ ਫੌਨਾ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      options: {
        "They refer respectively to plant life and animal life of a region": "ਇਹ ਕ੍ਰਮਵਾਰ ਕਿਸੇ ਖੇਤਰ ਦੇ ਪੌਦਿਆਂ ਅਤੇ ਜੀਵ-ਜੰਤੂਆਂ ਨੂੰ ਦਰਸਾਉਂਦੇ ਹਨ",
        "Both terms refer only to forests": "ਦੋਵੇਂ ਸ਼ਬਦ ਸਿਰਫ਼ ਜੰਗਲਾਂ ਲਈ ਹਨ",
        "Flora refers only to crops and fauna only to livestock": "ਫਲੋਰਾ ਸਿਰਫ਼ ਫ਼ਸਲਾਂ ਅਤੇ ਫੌਨਾ ਸਿਰਫ਼ ਪਸ਼ੂਧਨ ਲਈ ਹੈ",
        "Both terms refer to climatic factors": "ਦੋਵੇਂ ਸ਼ਬਦ ਜਲਵਾਯੂ ਦੇ ਕਾਰਕਾਂ ਲਈ ਹਨ",
      },
      explanation: "ਫਲੋਰਾ ਤੇ ਫੌਨਾ ਕਿਸੇ ਖੇਤਰ ਦੇ ਪੌਦਾ ਜਗਤ ਅਤੇ ਜੀਵ-ਜੰਤੂਆਂ ਲਈ ਵਿਆਪਕ ਸ਼ਬਦ ਹਨ। ਇਹ ਖੇਤੀ, ਜੰਗਲਾਂ, ਪਸ਼ੂਧਨ ਜਾਂ ਕਿਸੇ ਇੱਕ ਜਲਵਾਯੂ ਤੱਕ ਸੀਮਤ ਨਹੀਂ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q019": {
    hi: {
      stem: "इस अध्याय में एनसीईआरटी पूरी तरह भारतीय मूल की अक्षत वनस्पति को क्या कहती है?",
      options: {
        "Endemic or indigenous vegetation": "स्थानिक या देशज वनस्पति",
        "Exotic vegetation": "विदेशी वनस्पति",
        "Plantation vegetation": "बागान की वनस्पति",
        "Seasonal vegetation": "मौसमी वनस्पति",
      },
      explanation: "इस अध्याय में पूरी तरह भारतीय मूल की अक्षत वनस्पति को स्थानिक या देशज कहा गया है। बाहर से आए पौधे विदेशी श्रेणी में आते हैं।",
    },
    pa: {
      stem: "ਇਸ ਅਧਿਆਇ ਵਿੱਚ ਐੱਨਸੀਈਆਰਟੀ ਪੂਰੀ ਤਰ੍ਹਾਂ ਭਾਰਤੀ ਮੂਲ ਦੀ ਅਛੂਤੀ ਬਨਸਪਤੀ ਨੂੰ ਕੀ ਕਹਿੰਦੀ ਹੈ?",
      options: {
        "Endemic or indigenous vegetation": "ਸਥਾਨਕ ਜਾਂ ਦੇਸੀ ਬਨਸਪਤੀ",
        "Exotic vegetation": "ਵਿਦੇਸ਼ੀ ਬਨਸਪਤੀ",
        "Plantation vegetation": "ਬਾਗ਼ਾਨ ਦੀ ਬਨਸਪਤੀ",
        "Seasonal vegetation": "ਮੌਸਮੀ ਬਨਸਪਤੀ",
      },
      explanation: "ਇਸ ਅਧਿਆਇ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਭਾਰਤੀ ਮੂਲ ਦੀ ਅਛੂਤੀ ਬਨਸਪਤੀ ਨੂੰ ਸਥਾਨਕ ਜਾਂ ਦੇਸੀ ਕਿਹਾ ਗਿਆ ਹੈ। ਬਾਹਰੋਂ ਆਏ ਪੌਦੇ ਵਿਦੇਸ਼ੀ ਵਰਗ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q020": {
    hi: {
      stem: "अध्याय में भारत में मूल रूप से पाई जाने वाली वनस्पति के लिए कौन-सा शब्द इस्तेमाल हुआ है?",
      options: {
        "Indigenous": "देशज",
        "Exotic": "विदेशी",
        "Cultivated only": "केवल खेती की",
        "Artificial": "कृत्रिम",
      },
      explanation: "देशज वनस्पति मूल रूप से देश में पाई जाती है। विदेशी पौधों की उत्पत्ति देश के बाहर हुई और उन्हें बाद में यहाँ लाया गया।",
    },
    pa: {
      stem: "ਅਧਿਆਇ ਵਿੱਚ ਭਾਰਤ ਵਿੱਚ ਮੂਲ ਰੂਪ ਵਿੱਚ ਮਿਲਣ ਵਾਲੀ ਬਨਸਪਤੀ ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਵਰਤਿਆ ਗਿਆ ਹੈ?",
      options: {
        "Indigenous": "ਦੇਸੀ",
        "Exotic": "ਵਿਦੇਸ਼ੀ",
        "Cultivated only": "ਸਿਰਫ਼ ਕਾਸ਼ਤ ਵਾਲੀ",
        "Artificial": "ਬਣਾਵਟੀ",
      },
      explanation: "ਦੇਸੀ ਬਨਸਪਤੀ ਮੂਲ ਰੂਪ ਵਿੱਚ ਦੇਸ਼ ਵਿੱਚ ਮਿਲਦੀ ਹੈ। ਵਿਦੇਸ਼ੀ ਪੌਦਿਆਂ ਦਾ ਮੂਲ ਦੇਸ਼ ਤੋਂ ਬਾਹਰ ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਬਾਅਦ ਵਿੱਚ ਇੱਥੇ ਲਿਆਂਦਾ ਗਿਆ।",
    },
  },
  "GEO-VEG-001-CP001-Q021": {
    hi: {
      stem: "अध्याय में प्रयुक्त शब्दों के अनुसार कौन-सा जोड़ा सही है?",
      options: {
        "Indigenous—native to India; exotic—introduced from outside India": "देशज — भारत के मूल निवासी, विदेशी — भारत के बाहर से लाए गए",
        "Indigenous—introduced from abroad; exotic—native to India": "देशज — विदेश से लाए गए, विदेशी — भारत के मूल निवासी",
        "Indigenous—cultivated crop only; exotic—wild animal": "देशज — केवल खेती की फसल, विदेशी — जंगली जीव",
        "Indigenous—rainfall; exotic—soil": "देशज — वर्षा, विदेशी — मिट्टी",
      },
      explanation: "फर्क पौधों के मूल स्थान का है। देशज पौधे मूल रूप से भारत में पाए जाते हैं और विदेशी पौधे दूसरे देशों से आए हैं।",
    },
    pa: {
      stem: "ਅਧਿਆਇ ਵਿੱਚ ਵਰਤੇ ਸ਼ਬਦਾਂ ਅਨੁਸਾਰ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      options: {
        "Indigenous—native to India; exotic—introduced from outside India": "ਦੇਸੀ — ਭਾਰਤ ਦੇ ਮੂਲ ਵਾਸੀ, ਵਿਦੇਸ਼ੀ — ਭਾਰਤ ਤੋਂ ਬਾਹਰੋਂ ਲਿਆਂਦੇ",
        "Indigenous—introduced from abroad; exotic—native to India": "ਦੇਸੀ — ਵਿਦੇਸ਼ ਤੋਂ ਲਿਆਂਦੇ, ਵਿਦੇਸ਼ੀ — ਭਾਰਤ ਦੇ ਮੂਲ ਵਾਸੀ",
        "Indigenous—cultivated crop only; exotic—wild animal": "ਦੇਸੀ — ਸਿਰਫ਼ ਕਾਸ਼ਤ ਕੀਤੀ ਫ਼ਸਲ, ਵਿਦੇਸ਼ੀ — ਜੰਗਲੀ ਜੀਵ",
        "Indigenous—rainfall; exotic—soil": "ਦੇਸੀ — ਮੀਂਹ, ਵਿਦੇਸ਼ੀ — ਮਿੱਟੀ",
      },
      explanation: "ਫ਼ਰਕ ਪੌਦਿਆਂ ਦੇ ਮੂਲ ਸਥਾਨ ਦਾ ਹੈ। ਦੇਸੀ ਪੌਦੇ ਮੂਲ ਰੂਪ ਵਿੱਚ ਭਾਰਤ ਵਿੱਚ ਮਿਲਦੇ ਹਨ ਅਤੇ ਵਿਦੇਸ਼ੀ ਪੌਦੇ ਦੂਜੇ ਦੇਸ਼ਾਂ ਤੋਂ ਆਏ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q022": {
    hi: {
      stem: "एक पौधा भारत की मूल अक्षत वनस्पति का स्वाभाविक हिस्सा है। अध्याय के वर्गीकरण में उसे क्या कहेंगे?",
      options: {
        "Indigenous or endemic": "देशज या स्थानिक",
        "Exotic": "विदेशी",
        "Imported plantation only": "केवल आयातित बागान का पौधा",
        "Seasonal crop": "मौसमी फसल",
      },
      explanation: "एनसीईआरटी के इस अध्याय में भारत की मूल अक्षत वनस्पति के पौधों को देशज या स्थानिक कहा गया है। यह पहचान उनके मूल स्थान पर आधारित है।",
    },
    pa: {
      stem: "ਇੱਕ ਪੌਦਾ ਭਾਰਤ ਦੀ ਮੂਲ ਅਛੂਤੀ ਬਨਸਪਤੀ ਦਾ ਕੁਦਰਤੀ ਹਿੱਸਾ ਹੈ। ਅਧਿਆਇ ਦੇ ਵਰਗੀਕਰਨ ਅਨੁਸਾਰ ਉਸ ਨੂੰ ਕੀ ਕਹਾਂਗੇ?",
      options: {
        "Indigenous or endemic": "ਦੇਸੀ ਜਾਂ ਸਥਾਨਕ",
        "Exotic": "ਵਿਦੇਸ਼ੀ",
        "Imported plantation only": "ਸਿਰਫ਼ ਬਾਹਰੋਂ ਲਿਆਂਦਾ ਬਾਗ਼ਾਨੀ ਪੌਦਾ",
        "Seasonal crop": "ਮੌਸਮੀ ਫ਼ਸਲ",
      },
      explanation: "ਐੱਨਸੀਈਆਰਟੀ ਦੇ ਇਸ ਅਧਿਆਇ ਵਿੱਚ ਭਾਰਤ ਦੀ ਮੂਲ ਅਛੂਤੀ ਬਨਸਪਤੀ ਦੇ ਪੌਦਿਆਂ ਨੂੰ ਦੇਸੀ ਜਾਂ ਸਥਾਨਕ ਕਿਹਾ ਗਿਆ ਹੈ। ਇਹ ਪਛਾਣ ਉਨ੍ਹਾਂ ਦੇ ਮੂਲ ਸਥਾਨ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q023": {
    hi: {
      stem: "इस अध्याय में वनस्पति को 'देशज' कहने का मुख्य आधार क्या है?",
      options: {
        "Native origin within India": "भारत में उसका प्राकृतिक मूल",
        "High commercial value": "अधिक व्यावसायिक मूल्य",
        "Growth only above the snowline": "केवल हिमरेखा से ऊपर उगना",
        "Dependence on irrigation": "सिंचाई पर निर्भर होना",
      },
      explanation: "देशज होने का आधार पौधे का भौगोलिक मूल है। उसका व्यावसायिक मूल्य, ऊँचाई या सिंचाई इसकी पहचान तय नहीं करते।",
    },
    pa: {
      stem: "ਇਸ ਅਧਿਆਇ ਵਿੱਚ ਬਨਸਪਤੀ ਨੂੰ ‘ਦੇਸੀ’ ਕਹਿਣ ਦਾ ਮੁੱਖ ਆਧਾਰ ਕੀ ਹੈ?",
      options: {
        "Native origin within India": "ਭਾਰਤ ਵਿੱਚ ਉਸ ਦਾ ਕੁਦਰਤੀ ਮੂਲ",
        "High commercial value": "ਵੱਧ ਵਪਾਰਕ ਮੁੱਲ",
        "Growth only above the snowline": "ਸਿਰਫ਼ ਹਿਮ-ਰੇਖਾ ਤੋਂ ਉੱਪਰ ਉੱਗਣਾ",
        "Dependence on irrigation": "ਸਿੰਜਾਈ ਉੱਤੇ ਨਿਰਭਰ ਹੋਣਾ",
      },
      explanation: "ਦੇਸੀ ਹੋਣ ਦਾ ਆਧਾਰ ਪੌਦੇ ਦਾ ਭੂਗੋਲਿਕ ਮੂਲ ਹੈ। ਵਪਾਰਕ ਮੁੱਲ, ਉਚਾਈ ਜਾਂ ਸਿੰਜਾਈ ਤੋਂ ਇਸ ਦੀ ਪਛਾਣ ਤੈਅ ਨਹੀਂ ਹੁੰਦੀ।",
    },
  },
  "GEO-VEG-001-CP001-Q024": {
    hi: {
      stem: "कथन पढ़ें। I. अध्याय के वर्गीकरण में देशज वनस्पति भारत की मूल वनस्पति है। II. दूसरे देश से लाया गया पौधा विदेशी कहलाता है। कौन-सा विकल्प सही है?",
      options: {
        "Both I and II are correct": "I और II दोनों सही हैं",
        "Only I is correct": "केवल I सही है",
        "Only II is correct": "केवल II सही है",
        "Neither I nor II is correct": "न I सही है, न II",
      },
      explanation: "दोनों कथन मूल स्थान पर आधारित वर्गीकरण से मेल खाते हैं। देशज वनस्पति भारत की मूल वनस्पति है और बाहर से लाए गए पौधे विदेशी माने जाते हैं।",
    },
    pa: {
      stem: "ਕਥਨ ਪੜ੍ਹੋ। I. ਅਧਿਆਇ ਦੇ ਵਰਗੀਕਰਨ ਵਿੱਚ ਦੇਸੀ ਬਨਸਪਤੀ ਭਾਰਤ ਦੀ ਮੂਲ ਬਨਸਪਤੀ ਹੈ। II. ਦੂਜੇ ਦੇਸ਼ ਤੋਂ ਲਿਆਂਦਾ ਪੌਦਾ ਵਿਦੇਸ਼ੀ ਕਹਾਉਂਦਾ ਹੈ। ਕਿਹੜਾ ਵਿਕਲਪ ਸਹੀ ਹੈ?",
      options: {
        "Both I and II are correct": "I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
        "Only I is correct": "ਸਿਰਫ਼ I ਸਹੀ ਹੈ",
        "Only II is correct": "ਸਿਰਫ਼ II ਸਹੀ ਹੈ",
        "Neither I nor II is correct": "ਨਾ I ਸਹੀ ਹੈ, ਨਾ II",
      },
      explanation: "ਦੋਵੇਂ ਕਥਨ ਮੂਲ ਸਥਾਨ ਉੱਤੇ ਆਧਾਰਿਤ ਵਰਗੀਕਰਨ ਨਾਲ ਮੇਲ ਖਾਂਦੇ ਹਨ। ਦੇਸੀ ਬਨਸਪਤੀ ਭਾਰਤ ਦੀ ਮੂਲ ਬਨਸਪਤੀ ਹੈ ਅਤੇ ਬਾਹਰੋਂ ਲਿਆਂਦੇ ਪੌਦੇ ਵਿਦੇਸ਼ੀ ਮੰਨੇ ਜਾਂਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q025": {
    hi: {
      stem: "भारत के बाहर से आए पौधों को क्या कहते हैं?",
      options: {
        "Exotic plants": "विदेशी पौधे",
        "Indigenous plants": "देशज पौधे",
        "Virgin vegetation only": "केवल अक्षत वनस्पति",
        "Endemic animals": "स्थानिक जीव-जंतु",
      },
      explanation: "जिन पौधों का मूल स्थान भारत के बाहर है और जिन्हें यहाँ लाया गया है, वे विदेशी पौधे कहलाते हैं। यह पहचान उनके मूल स्थान पर निर्भर है।",
    },
    pa: {
      stem: "ਭਾਰਤ ਤੋਂ ਬਾਹਰੋਂ ਆਏ ਪੌਦਿਆਂ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?",
      options: {
        "Exotic plants": "ਵਿਦੇਸ਼ੀ ਪੌਦੇ",
        "Indigenous plants": "ਦੇਸੀ ਪੌਦੇ",
        "Virgin vegetation only": "ਸਿਰਫ਼ ਅਛੂਤੀ ਬਨਸਪਤੀ",
        "Endemic animals": "ਸਥਾਨਕ ਜੀਵ-ਜੰਤੂ",
      },
      explanation: "ਜਿਨ੍ਹਾਂ ਪੌਦਿਆਂ ਦਾ ਮੂਲ ਸਥਾਨ ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਹੈ ਅਤੇ ਜਿਨ੍ਹਾਂ ਨੂੰ ਇੱਥੇ ਲਿਆਂਦਾ ਗਿਆ ਹੈ, ਉਹ ਵਿਦੇਸ਼ੀ ਪੌਦੇ ਹਨ। ਇਹ ਪਛਾਣ ਉਨ੍ਹਾਂ ਦੇ ਮੂਲ ਸਥਾਨ ਨਾਲ ਜੁੜੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q026": {
    hi: {
      stem: "किसी दूसरे देश से भारत लाए गए पौधे के लिए कौन-सा शब्द सबसे उपयुक्त है?",
      options: {
        "Exotic": "विदेशी",
        "Indigenous": "देशज",
        "Endemic in the chapter's usage": "अध्याय के अनुसार स्थानिक",
        "Native": "मूल निवासी",
      },
      explanation: "दूसरे देश से लाया गया पौधा विदेशी है, क्योंकि उसका मूल स्थान भारत के बाहर है। देशज पौधे देश में स्वाभाविक रूप से पाए जाते हैं।",
    },
    pa: {
      stem: "ਕਿਸੇ ਹੋਰ ਦੇਸ਼ ਤੋਂ ਭਾਰਤ ਲਿਆਂਦੇ ਪੌਦੇ ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਸਭ ਤੋਂ ਢੁਕਵਾਂ ਹੈ?",
      options: {
        "Exotic": "ਵਿਦੇਸ਼ੀ",
        "Indigenous": "ਦੇਸੀ",
        "Endemic in the chapter's usage": "ਅਧਿਆਇ ਅਨੁਸਾਰ ਸਥਾਨਕ",
        "Native": "ਮੂਲ ਵਾਸੀ",
      },
      explanation: "ਦੂਜੇ ਦੇਸ਼ ਤੋਂ ਲਿਆਂਦਾ ਪੌਦਾ ਵਿਦੇਸ਼ੀ ਹੈ ਕਿਉਂਕਿ ਉਸ ਦਾ ਮੂਲ ਸਥਾਨ ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਹੈ। ਦੇਸੀ ਪੌਦੇ ਦੇਸ਼ ਵਿੱਚ ਕੁਦਰਤੀ ਤੌਰ ਉੱਤੇ ਮਿਲਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q027": {
    hi: {
      stem: "किस आधार पर किसी पौधे को विदेशी माना जाता है?",
      options: {
        "It originated outside India and was introduced into the country": "उसका मूल स्थान भारत के बाहर है और उसे यहाँ लाया गया है",
        "It grows in a forest": "वह जंगल में उगता है",
        "It needs heavy rainfall": "उसे भारी वर्षा की आवश्यकता है",
        "It is commercially valuable": "उसका व्यावसायिक मूल्य है",
      },
      explanation: "विदेशी होने का आधार पौधे का भौगोलिक मूल और बाहर से उसका लाया जाना है। जंगल में उगना, बारिश की ज़रूरत या व्यावसायिक मूल्य अपने आप में यह पहचान तय नहीं करते।",
    },
    pa: {
      stem: "ਕਿਸ ਆਧਾਰ ਉੱਤੇ ਕਿਸੇ ਪੌਦੇ ਨੂੰ ਵਿਦੇਸ਼ੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ?",
      options: {
        "It originated outside India and was introduced into the country": "ਉਸ ਦਾ ਮੂਲ ਸਥਾਨ ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ਇੱਥੇ ਲਿਆਂਦਾ ਗਿਆ ਹੈ",
        "It grows in a forest": "ਉਹ ਜੰਗਲ ਵਿੱਚ ਉੱਗਦਾ ਹੈ",
        "It needs heavy rainfall": "ਉਸ ਨੂੰ ਭਾਰੀ ਮੀਂਹ ਦੀ ਲੋੜ ਹੈ",
        "It is commercially valuable": "ਉਸ ਦਾ ਵਪਾਰਕ ਮੁੱਲ ਹੈ",
      },
      explanation: "ਵਿਦੇਸ਼ੀ ਹੋਣ ਦਾ ਆਧਾਰ ਪੌਦੇ ਦਾ ਭੂਗੋਲਿਕ ਮੂਲ ਅਤੇ ਉਸ ਨੂੰ ਬਾਹਰੋਂ ਲਿਆਂਦਾ ਜਾਣਾ ਹੈ। ਜੰਗਲ ਵਿੱਚ ਉੱਗਣਾ, ਮੀਂਹ ਦੀ ਲੋੜ ਜਾਂ ਵਪਾਰਕ ਮੁੱਲ ਆਪਣੇ ਆਪ ਇਹ ਪਛਾਣ ਤੈਅ ਨਹੀਂ ਕਰਦੇ।",
    },
  },
  "GEO-VEG-001-CP001-Q028": {
    hi: {
      stem: "कौन-सा कथन सही है?",
      options: {
        "A plant can be cultivated in India and still be exotic if its origin is outside India": "भारत में उगाया जाने वाला पौधा भी विदेशी हो सकता है यदि उसका मूल स्थान भारत के बाहर हो",
        "Every cultivated plant is indigenous": "खेती में उगाया जाने वाला हर पौधा देशज है",
        "Every forest plant is exotic": "जंगल का हर पौधा विदेशी है",
        "Exotic plants must grow only in deserts": "विदेशी पौधे केवल रेगिस्तान में उगते हैं",
      },
      explanation: "भारत में खेती करने से प्रजाति का मूल स्थान नहीं बदलता। बाहर से लाया गया पौधा यहाँ बड़े पैमाने पर उगाए जाने पर भी विदेशी माना जाता है।",
    },
    pa: {
      stem: "ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
      options: {
        "A plant can be cultivated in India and still be exotic if its origin is outside India": "ਭਾਰਤ ਵਿੱਚ ਉਗਾਇਆ ਜਾਣ ਵਾਲਾ ਪੌਦਾ ਵੀ ਵਿਦੇਸ਼ੀ ਹੋ ਸਕਦਾ ਹੈ ਜੇ ਉਸ ਦਾ ਮੂਲ ਸਥਾਨ ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਹੋਵੇ",
        "Every cultivated plant is indigenous": "ਕਾਸ਼ਤ ਕੀਤਾ ਜਾਣ ਵਾਲਾ ਹਰ ਪੌਦਾ ਦੇਸੀ ਹੈ",
        "Every forest plant is exotic": "ਜੰਗਲ ਦਾ ਹਰ ਪੌਦਾ ਵਿਦੇਸ਼ੀ ਹੈ",
        "Exotic plants must grow only in deserts": "ਵਿਦੇਸ਼ੀ ਪੌਦੇ ਸਿਰਫ਼ ਮਾਰੂਥਲਾਂ ਵਿੱਚ ਉੱਗਦੇ ਹਨ",
      },
      explanation: "ਭਾਰਤ ਵਿੱਚ ਕਾਸ਼ਤ ਕਰਨ ਨਾਲ ਪ੍ਰਜਾਤੀ ਦਾ ਮੂਲ ਸਥਾਨ ਨਹੀਂ ਬਦਲਦਾ। ਬਾਹਰੋਂ ਲਿਆਂਦਾ ਪੌਦਾ ਇੱਥੇ ਵੱਡੇ ਪੱਧਰ ਉੱਤੇ ਉਗਾਏ ਜਾਣ ਦੇ ਬਾਵਜੂਦ ਵਿਦੇਸ਼ੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q029": {
    hi: {
      stem: "देशज और विदेशी पौधों के बीच सही अंतर क्या है?",
      options: {
        "The distinction concerns native versus introduced origin": "कुछ पौधे देश के मूल निवासी हैं, जबकि कुछ बाहर से लाए गए हैं",
        "The distinction concerns tall versus short plants": "कुछ पौधे लंबे हैं, जबकि कुछ छोटे हैं",
        "The distinction concerns trees versus grasses": "कुछ पेड़ हैं, जबकि कुछ घास हैं",
        "The distinction concerns wet versus dry climate": "कुछ नम जलवायु में उगते हैं, जबकि कुछ शुष्क जलवायु में",
      },
      explanation: "देशज और विदेशी श्रेणियाँ पौधों के मूल स्थान पर आधारित हैं। ऊँचाई, पौधे की बनावट या वर्तमान स्थान की वर्षा से ये श्रेणियाँ तय नहीं होतीं।",
    },
    pa: {
      stem: "ਦੇਸੀ ਅਤੇ ਵਿਦੇਸ਼ੀ ਪੌਦਿਆਂ ਵਿੱਚ ਸਹੀ ਫ਼ਰਕ ਕੀ ਹੈ?",
      options: {
        "The distinction concerns native versus introduced origin": "ਕੁਝ ਪੌਦੇ ਦੇਸ਼ ਦੇ ਮੂਲ ਵਾਸੀ ਹਨ, ਜਦਕਿ ਕੁਝ ਬਾਹਰੋਂ ਲਿਆਂਦੇ ਗਏ ਹਨ",
        "The distinction concerns tall versus short plants": "ਕੁਝ ਪੌਦੇ ਉੱਚੇ ਹਨ, ਜਦਕਿ ਕੁਝ ਛੋਟੇ ਹਨ",
        "The distinction concerns trees versus grasses": "ਕੁਝ ਰੁੱਖ ਹਨ, ਜਦਕਿ ਕੁਝ ਘਾਹ ਹਨ",
        "The distinction concerns wet versus dry climate": "ਕੁਝ ਨਮੀ ਵਾਲੀ ਜਲਵਾਯੂ ਵਿੱਚ ਉੱਗਦੇ ਹਨ, ਜਦਕਿ ਕੁਝ ਖ਼ੁਸ਼ਕ ਜਲਵਾਯੂ ਵਿੱਚ",
      },
      explanation: "ਦੇਸੀ ਅਤੇ ਵਿਦੇਸ਼ੀ ਵਰਗ ਪੌਦਿਆਂ ਦੇ ਮੂਲ ਸਥਾਨ ਉੱਤੇ ਆਧਾਰਿਤ ਹਨ। ਉਚਾਈ, ਪੌਦੇ ਦੀ ਬਣਤਰ ਜਾਂ ਮੌਜੂਦਾ ਥਾਂ ਦੇ ਮੀਂਹ ਤੋਂ ਇਹ ਵਰਗ ਤੈਅ ਨਹੀਂ ਹੁੰਦੇ।",
    },
  },
  "GEO-VEG-001-CP001-Q030": {
    hi: {
      stem: "एक प्रजाति भारत में अच्छी तरह उगती है, लेकिन ऐतिहासिक प्रमाण बताते हैं कि उसे विदेश से लाया गया था। इस अध्याय में उसे किस श्रेणी में रखेंगे?",
      options: {
        "Exotic": "विदेशी",
        "Indigenous solely because it grows in India": "देशज, केवल इसलिए कि वह भारत में उगती है",
        "Virgin solely because it is old": "अक्षत, केवल इसलिए कि वह पुरानी है",
        "Fauna": "जीव-जंतु",
      },
      explanation: "भारत में अच्छी तरह उगने से बाहर से लाई गई प्रजाति देशज नहीं बन जाती। उसके मूल स्थान के आधार पर उसे विदेशी माना जाता है।",
    },
    pa: {
      stem: "ਇੱਕ ਪ੍ਰਜਾਤੀ ਭਾਰਤ ਵਿੱਚ ਚੰਗੀ ਤਰ੍ਹਾਂ ਉੱਗਦੀ ਹੈ, ਪਰ ਇਤਿਹਾਸਕ ਸਬੂਤ ਦੱਸਦੇ ਹਨ ਕਿ ਇਸ ਨੂੰ ਵਿਦੇਸ਼ ਤੋਂ ਲਿਆਂਦਾ ਗਿਆ ਸੀ। ਇਸ ਅਧਿਆਇ ਵਿੱਚ ਇਸ ਨੂੰ ਕਿਸ ਵਰਗ ਵਿੱਚ ਰੱਖਾਂਗੇ?",
      options: {
        "Exotic": "ਵਿਦੇਸ਼ੀ",
        "Indigenous solely because it grows in India": "ਦੇਸੀ, ਸਿਰਫ਼ ਇਸ ਲਈ ਕਿ ਇਹ ਭਾਰਤ ਵਿੱਚ ਉੱਗਦੀ ਹੈ",
        "Virgin solely because it is old": "ਅਛੂਤੀ, ਸਿਰਫ਼ ਇਸ ਲਈ ਕਿ ਇਹ ਪੁਰਾਣੀ ਹੈ",
        "Fauna": "ਜੀਵ-ਜੰਤੂ",
      },
      explanation: "ਭਾਰਤ ਵਿੱਚ ਚੰਗੀ ਤਰ੍ਹਾਂ ਉੱਗਣ ਨਾਲ ਬਾਹਰੋਂ ਲਿਆਂਦੀ ਪ੍ਰਜਾਤੀ ਦੇਸੀ ਨਹੀਂ ਬਣ ਜਾਂਦੀ। ਉਸ ਦੇ ਮੂਲ ਸਥਾਨ ਦੇ ਆਧਾਰ ਉੱਤੇ ਉਸ ਨੂੰ ਵਿਦੇਸ਼ੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q031": {
    hi: {
      stem: "ढाल और ऊँचाई वाला कौन-सा भौतिक कारक वनस्पति और भूमि उपयोग दोनों को प्रभावित करता है?",
      options: {
        "Relief": "धरातलीय बनावट",
        "Soil": "मिट्टी",
        "Precipitation": "वर्षण",
        "Photoperiod": "दिन की अवधि",
      },
      explanation: "ढाल, ऊँचाई और भूमि की बनावट पौधों की वृद्धि तथा भूमि उपयोग पर असर डालती हैं। मिट्टी और जलवायु का भी प्रभाव होता है।",
    },
    pa: {
      stem: "ਢਲਾਣ ਅਤੇ ਉਚਾਈ ਵਾਲਾ ਕਿਹੜਾ ਭੌਤਿਕ ਕਾਰਕ ਬਨਸਪਤੀ ਤੇ ਜ਼ਮੀਨ ਦੀ ਵਰਤੋਂ ਦੋਵਾਂ ਉੱਤੇ ਅਸਰ ਪਾਉਂਦਾ ਹੈ?",
      options: {
        "Relief": "ਧਰਾਤਲ ਦੀ ਬਣਤਰ",
        "Soil": "ਮਿੱਟੀ",
        "Precipitation": "ਵਰਖਾ",
        "Photoperiod": "ਦਿਨ ਦੀ ਮਿਆਦ",
      },
      explanation: "ਢਲਾਣ, ਉਚਾਈ ਤੇ ਜ਼ਮੀਨ ਦੀ ਬਣਤਰ ਪੌਦਿਆਂ ਦੇ ਵਾਧੇ ਅਤੇ ਜ਼ਮੀਨ ਦੀ ਵਰਤੋਂ ਉੱਤੇ ਅਸਰ ਪਾਉਂਦੀਆਂ ਹਨ। ਮਿੱਟੀ ਤੇ ਜਲਵਾਯੂ ਦਾ ਵੀ ਅਸਰ ਹੁੰਦਾ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q032": {
    hi: {
      stem: "समतल और उपजाऊ भूमि का आम तौर पर किस काम के लिए इस्तेमाल होता है, जिससे प्राकृतिक वनस्पति के लिए जगह कम पड़ती है?",
      options: {
        "Agriculture": "खेती",
        "Glacial erosion": "हिमनदीय अपरदन",
        "Coral growth": "मूँगों की वृद्धि",
        "Volcanic activity": "ज्वालामुखीय गतिविधि",
      },
      explanation: "उपजाऊ और समतल भूमि पर खेती करना आसान होता है। इसलिए वहाँ ऊबड़-खाबड़ इलाकों की तुलना में कम प्राकृतिक वनस्पति बच सकती है।",
    },
    pa: {
      stem: "ਉਪਜਾਊ ਤੇ ਪੱਧਰੀ ਜ਼ਮੀਨ ਆਮ ਤੌਰ ਉੱਤੇ ਕਿਸ ਕੰਮ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ, ਜਿਸ ਕਰਕੇ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਲਈ ਥਾਂ ਘਟਦੀ ਹੈ?",
      options: {
        "Agriculture": "ਖੇਤੀ",
        "Glacial erosion": "ਹਿਮਨਦਾਂ ਨਾਲ ਭੌਂ-ਖੋਰ",
        "Coral growth": "ਮੂੰਗਿਆਂ ਦਾ ਵਾਧਾ",
        "Volcanic activity": "ਜਵਾਲਾਮੁਖੀ ਸਰਗਰਮੀ",
      },
      explanation: "ਉਪਜਾਊ ਤੇ ਪੱਧਰੀ ਜ਼ਮੀਨ ਉੱਤੇ ਖੇਤੀ ਕਰਨੀ ਸੌਖੀ ਹੁੰਦੀ ਹੈ। ਇਸ ਕਰਕੇ ਉੱਥੇ ਉੱਚੀ-ਨੀਵੀਂ ਜ਼ਮੀਨ ਨਾਲੋਂ ਘੱਟ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਬਚ ਸਕਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q033": {
    hi: {
      stem: "उपजाऊ मैदानों के मुकाबले ऊबड़-खाबड़ ज़मीन पर अक्सर अधिक घास के मैदान या वन क्यों बचते हैं?",
      options: {
        "They are less suitable for intensive cultivation and can support natural cover": "वहाँ गहन खेती कठिन है और प्राकृतिक वनस्पति बनी रह सकती है",
        "They always receive more than 200 cm of rain": "वहाँ हमेशा 200 सेमी से अधिक वर्षा होती है",
        "They contain no soil": "वहाँ मिट्टी नहीं होती",
        "They remain permanently snow-covered": "वह हमेशा बर्फ से ढकी रहती है",
      },
      explanation: "समतल उपजाऊ मैदानों की तुलना में ऊबड़-खाबड़ ज़मीन पर गहन खेती कठिन होती है। वहाँ बचे घास के मैदान और वन वन्यजीवों को आवास देते हैं।",
    },
    pa: {
      stem: "ਉਪਜਾਊ ਮੈਦਾਨਾਂ ਨਾਲੋਂ ਉੱਚੀ-ਨੀਵੀਂ ਜ਼ਮੀਨ ਉੱਤੇ ਅਕਸਰ ਵੱਧ ਘਾਹ ਦੇ ਮੈਦਾਨ ਜਾਂ ਜੰਗਲ ਕਿਉਂ ਬਚੇ ਰਹਿੰਦੇ ਹਨ?",
      options: {
        "They are less suitable for intensive cultivation and can support natural cover": "ਉੱਥੇ ਸੰਘਣੀ ਖੇਤੀ ਕਰਨੀ ਔਖੀ ਹੈ ਅਤੇ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਬਣੀ ਰਹਿ ਸਕਦੀ ਹੈ",
        "They always receive more than 200 cm of rain": "ਉੱਥੇ ਹਮੇਸ਼ਾ 200 ਸੈਂਟੀਮੀਟਰ ਤੋਂ ਵੱਧ ਵਰਖਾ ਹੁੰਦੀ ਹੈ",
        "They contain no soil": "ਉੱਥੇ ਮਿੱਟੀ ਨਹੀਂ ਹੁੰਦੀ",
        "They remain permanently snow-covered": "ਉਹ ਹਮੇਸ਼ਾ ਬਰਫ਼ ਨਾਲ ਢਕੀ ਰਹਿੰਦੀ ਹੈ",
      },
      explanation: "ਪੱਧਰੇ ਉਪਜਾਊ ਮੈਦਾਨਾਂ ਨਾਲੋਂ ਉੱਚੀ-ਨੀਵੀਂ ਜ਼ਮੀਨ ਉੱਤੇ ਸੰਘਣੀ ਖੇਤੀ ਔਖੀ ਹੁੰਦੀ ਹੈ। ਉੱਥੇ ਬਚੇ ਘਾਹ ਦੇ ਮੈਦਾਨ ਤੇ ਜੰਗਲ ਜੰਗਲੀ ਜੀਵਾਂ ਨੂੰ ਰਹਿਣ ਦੀ ਥਾਂ ਦਿੰਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q034": {
    hi: {
      stem: "कौन-सी तुलना वनस्पति पर भू-आकृति का असर सबसे अच्छी तरह दिखाती है?",
      options: {
        "Level fertile plains are often cultivated, while rough terrain may retain grassland and woodland": "समतल उपजाऊ मैदानों में अक्सर खेती होती है, जबकि ऊबड़-खाबड़ भूमि पर घास के मैदान और वन बचे रह सकते हैं",
        "Both landforms always carry identical vegetation": "दोनों भू-आकृतियों पर हमेशा एक जैसी वनस्पति होती है",
        "Rough terrain is always used for paddy cultivation": "ऊबड़-खाबड़ भूमि पर हमेशा धान उगाया जाता है",
        "Level plains can never support plants": "समतल मैदानों में पौधे कभी नहीं उग सकते",
      },
      explanation: "भू-आकृति पौधों की प्राकृतिक वृद्धि और भूमि के मानवीय उपयोग पर असर डालती है। खेती के लिए समतल उपजाऊ मैदानों का इस्तेमाल अधिक होता है।",
    },
    pa: {
      stem: "ਕਿਹੜੀ ਤੁਲਨਾ ਬਨਸਪਤੀ ਉੱਤੇ ਜ਼ਮੀਨ ਦੀ ਬਣਤਰ ਦਾ ਅਸਰ ਸਭ ਤੋਂ ਚੰਗੀ ਤਰ੍ਹਾਂ ਦਿਖਾਉਂਦੀ ਹੈ?",
      options: {
        "Level fertile plains are often cultivated, while rough terrain may retain grassland and woodland": "ਪੱਧਰੇ ਉਪਜਾਊ ਮੈਦਾਨਾਂ ਵਿੱਚ ਅਕਸਰ ਖੇਤੀ ਹੁੰਦੀ ਹੈ, ਜਦਕਿ ਉੱਚੀ-ਨੀਵੀਂ ਜ਼ਮੀਨ ਉੱਤੇ ਘਾਹ ਦੇ ਮੈਦਾਨ ਤੇ ਜੰਗਲ ਬਚ ਸਕਦੇ ਹਨ",
        "Both landforms always carry identical vegetation": "ਦੋਵਾਂ ਕਿਸਮਾਂ ਦੀ ਜ਼ਮੀਨ ਉੱਤੇ ਹਮੇਸ਼ਾ ਇੱਕੋ ਜਿਹੀ ਬਨਸਪਤੀ ਹੁੰਦੀ ਹੈ",
        "Rough terrain is always used for paddy cultivation": "ਉੱਚੀ-ਨੀਵੀਂ ਜ਼ਮੀਨ ਉੱਤੇ ਹਮੇਸ਼ਾ ਝੋਨਾ ਲਾਇਆ ਜਾਂਦਾ ਹੈ",
        "Level plains can never support plants": "ਪੱਧਰੇ ਮੈਦਾਨਾਂ ਵਿੱਚ ਪੌਦੇ ਕਦੇ ਨਹੀਂ ਉੱਗ ਸਕਦੇ",
      },
      explanation: "ਜ਼ਮੀਨ ਦੀ ਬਣਤਰ ਪੌਦਿਆਂ ਦੇ ਕੁਦਰਤੀ ਵਾਧੇ ਅਤੇ ਲੋਕਾਂ ਵੱਲੋਂ ਜ਼ਮੀਨ ਦੀ ਵਰਤੋਂ ਉੱਤੇ ਅਸਰ ਪਾਉਂਦੀ ਹੈ। ਖੇਤੀ ਲਈ ਪੱਧਰੇ ਉਪਜਾਊ ਮੈਦਾਨ ਵੱਧ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q035": {
    hi: {
      stem: "धरातलीय बनावट का वन्यजीवों के आवास पर अप्रत्यक्ष असर कैसे पड़ सकता है?",
      options: {
        "By helping determine where grassland and woodland remain": "वह प्रभावित करती है कि घास के मैदान और वन कहाँ बचे रहते हैं",
        "By changing animals into plants": "वह जीव-जंतुओं को पौधों में बदल देती है",
        "By removing all soil from every slope": "वह हर ढाल से सारी मिट्टी हटा देती है",
        "By making rainfall unnecessary": "वह वर्षा की ज़रूरत खत्म कर देती है",
      },
      explanation: "धरातलीय बनावट तय करने में भूमिका निभाती है कि प्राकृतिक वनस्पति कहाँ रहेगी। वनस्पति वन्यजीवों को भोजन और आश्रय देती है।",
    },
    pa: {
      stem: "ਧਰਾਤਲ ਦੀ ਬਣਤਰ ਜੰਗਲੀ ਜੀਵਾਂ ਦੇ ਰਹਿਣ ਦੀਆਂ ਥਾਵਾਂ ਉੱਤੇ ਅਸਿੱਧਾ ਅਸਰ ਕਿਵੇਂ ਪਾ ਸਕਦੀ ਹੈ?",
      options: {
        "By helping determine where grassland and woodland remain": "ਇਸ ਦਾ ਅਸਰ ਪੈਂਦਾ ਹੈ ਕਿ ਘਾਹ ਦੇ ਮੈਦਾਨ ਤੇ ਜੰਗਲ ਕਿੱਥੇ ਬਚਦੇ ਹਨ",
        "By changing animals into plants": "ਇਹ ਜੀਵ-ਜੰਤੂਆਂ ਨੂੰ ਪੌਦਿਆਂ ਵਿੱਚ ਬਦਲ ਦਿੰਦੀ ਹੈ",
        "By removing all soil from every slope": "ਇਹ ਹਰ ਢਲਾਣ ਤੋਂ ਸਾਰੀ ਮਿੱਟੀ ਹਟਾ ਦਿੰਦੀ ਹੈ",
        "By making rainfall unnecessary": "ਇਹ ਮੀਂਹ ਦੀ ਲੋੜ ਖ਼ਤਮ ਕਰ ਦਿੰਦੀ ਹੈ",
      },
      explanation: "ਧਰਾਤਲ ਦੀ ਬਣਤਰ ਦਾ ਅਸਰ ਇਸ ਗੱਲ ਉੱਤੇ ਪੈਂਦਾ ਹੈ ਕਿ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਕਿੱਥੇ ਰਹੇਗੀ। ਬਨਸਪਤੀ ਜੰਗਲੀ ਜੀਵਾਂ ਨੂੰ ਖੁਰਾਕ ਤੇ ਆਸਰਾ ਦਿੰਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q036": {
    hi: {
      stem: "दो क्षेत्रों की जलवायु मिलती-जुलती है। क्षेत्र A समतल और उपजाऊ है, जबकि क्षेत्र B ऊबड़-खाबड़ है। क्षेत्र B में अधिक प्राकृतिक वन क्यों बच सकते हैं?",
      options: {
        "Area A is more likely to be converted to cultivation, while rough Area B is less suitable for intensive farming": "क्षेत्र A में खेती की संभावना अधिक है, जबकि क्षेत्र B गहन खेती के लिए कम उपयुक्त है",
        "Area B must receive twice as much rainfall": "क्षेत्र B में दोगुनी वर्षा होती ही होगी",
        "Area A cannot support any vegetation": "क्षेत्र A में कोई वनस्पति नहीं उग सकती",
        "Rough land automatically becomes evergreen forest": "ऊबड़-खाबड़ भूमि अपने आप सदाबहार वन बन जाती है",
      },
      explanation: "समान जलवायु में भी भूमि की बनावट उसके उपयोग को प्रभावित करती है। ऊबड़-खाबड़ भूमि पर खेती कठिन होने से अधिक प्राकृतिक वनस्पति बच सकती है।",
    },
    pa: {
      stem: "ਦੋ ਖੇਤਰਾਂ ਦੀ ਜਲਵਾਯੂ ਮਿਲਦੀ-ਜੁਲਦੀ ਹੈ। ਖੇਤਰ A ਪੱਧਰਾ ਤੇ ਉਪਜਾਊ ਹੈ ਅਤੇ ਖੇਤਰ B ਉੱਚਾ-ਨੀਵਾਂ ਹੈ। ਖੇਤਰ B ਵਿੱਚ ਵੱਧ ਕੁਦਰਤੀ ਜੰਗਲ ਕਿਉਂ ਬਚ ਸਕਦੇ ਹਨ?",
      options: {
        "Area A is more likely to be converted to cultivation, while rough Area B is less suitable for intensive farming": "ਖੇਤਰ A ਵਿੱਚ ਖੇਤੀ ਦੀ ਸੰਭਾਵਨਾ ਵੱਧ ਹੈ, ਜਦਕਿ ਖੇਤਰ B ਸੰਘਣੀ ਖੇਤੀ ਲਈ ਘੱਟ ਢੁਕਵਾਂ ਹੈ",
        "Area B must receive twice as much rainfall": "ਖੇਤਰ B ਵਿੱਚ ਦੁੱਗਣਾ ਮੀਂਹ ਜ਼ਰੂਰ ਪੈਂਦਾ ਹੋਵੇਗਾ",
        "Area A cannot support any vegetation": "ਖੇਤਰ A ਵਿੱਚ ਕੋਈ ਬਨਸਪਤੀ ਨਹੀਂ ਉੱਗ ਸਕਦੀ",
        "Rough land automatically becomes evergreen forest": "ਉੱਚੀ-ਨੀਵੀਂ ਜ਼ਮੀਨ ਆਪਣੇ ਆਪ ਸਦਾਬਹਾਰ ਜੰਗਲ ਬਣ ਜਾਂਦੀ ਹੈ",
      },
      explanation: "ਇੱਕੋ ਜਿਹੀ ਜਲਵਾਯੂ ਵਿੱਚ ਵੀ ਜ਼ਮੀਨ ਦੀ ਬਣਤਰ ਉਸ ਦੀ ਵਰਤੋਂ ਉੱਤੇ ਅਸਰ ਪਾਉਂਦੀ ਹੈ। ਉੱਚੀ-ਨੀਵੀਂ ਜ਼ਮੀਨ ਉੱਤੇ ਖੇਤੀ ਔਖੀ ਹੋਣ ਕਰਕੇ ਵੱਧ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਬਚ ਸਕਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q037": {
    hi: {
      stem: "रेगिस्तान की रेतीली मिट्टी में आम तौर पर कौन-सी वनस्पति मिलती है?",
      options: {
        "Cactus and thorny bushes": "कैक्टस और काँटेदार झाड़ियाँ",
        "Mangroves": "मैंग्रोव",
        "Dense alpine meadow only": "केवल घने अल्पाइन घास के मैदान",
        "Tropical evergreen canopy only": "केवल उष्णकटिबंधीय सदाबहार वृक्षों की छतरी",
      },
      explanation: "रेतीली मरुस्थलीय मिट्टी में पानी कम उपलब्ध होता है। वहाँ कैक्टस और काँटेदार झाड़ियों जैसे सूखा सहने वाले पौधे उगते हैं।",
    },
    pa: {
      stem: "ਮਾਰੂਥਲ ਦੀ ਰੇਤਲੀ ਮਿੱਟੀ ਵਿੱਚ ਆਮ ਤੌਰ ਉੱਤੇ ਕਿਹੜੀ ਬਨਸਪਤੀ ਮਿਲਦੀ ਹੈ?",
      options: {
        "Cactus and thorny bushes": "ਕੈਕਟਸ ਅਤੇ ਕੰਡਿਆਲੀਆਂ ਝਾੜੀਆਂ",
        "Mangroves": "ਮੈਂਗਰੋਵ",
        "Dense alpine meadow only": "ਸਿਰਫ਼ ਸੰਘਣੇ ਐਲਪਾਈਨ ਘਾਹ ਦੇ ਮੈਦਾਨ",
        "Tropical evergreen canopy only": "ਸਿਰਫ਼ ਗਰਮ ਖੰਡੀ ਸਦਾਬਹਾਰ ਰੁੱਖਾਂ ਦੀ ਛੱਤਰੀ",
      },
      explanation: "ਮਾਰੂਥਲ ਦੀ ਰੇਤਲੀ ਮਿੱਟੀ ਵਿੱਚ ਪਾਣੀ ਘੱਟ ਮਿਲਦਾ ਹੈ। ਉੱਥੇ ਕੈਕਟਸ ਅਤੇ ਕੰਡਿਆਲੀਆਂ ਝਾੜੀਆਂ ਵਰਗੇ ਸੋਕਾ ਸਹਿਣ ਵਾਲੇ ਪੌਦੇ ਉੱਗਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q038": {
    hi: {
      stem: "डेल्टा की गीली और दलदली मिट्टी किस वनस्पति के लिए विशेष रूप से उपयुक्त होती है?",
      options: {
        "Mangroves and deltaic vegetation": "मैंग्रोव और डेल्टा की वनस्पति",
        "Cactus and thorn scrub": "कैक्टस और काँटेदार झाड़ियाँ",
        "Alpine grasses only": "केवल अल्पाइन घास",
        "Dry deciduous teak only": "केवल शुष्क पर्णपाती सागौन",
      },
      explanation: "मैंग्रोव और डेल्टा के अन्य पौधे जलभराव और अक्सर ज्वार-भाटे के असर वाले इलाकों के अनुकूल होते हैं।",
    },
    pa: {
      stem: "ਡੈਲਟੇ ਦੀ ਗਿੱਲੀ ਤੇ ਦਲਦਲੀ ਮਿੱਟੀ ਕਿਹੜੀ ਬਨਸਪਤੀ ਲਈ ਖ਼ਾਸ ਤੌਰ ਉੱਤੇ ਢੁਕਵੀਂ ਹੁੰਦੀ ਹੈ?",
      options: {
        "Mangroves and deltaic vegetation": "ਮੈਂਗਰੋਵ ਅਤੇ ਡੈਲਟੇ ਦੀ ਬਨਸਪਤੀ",
        "Cactus and thorn scrub": "ਕੈਕਟਸ ਅਤੇ ਕੰਡਿਆਲੀਆਂ ਝਾੜੀਆਂ",
        "Alpine grasses only": "ਸਿਰਫ਼ ਐਲਪਾਈਨ ਘਾਹ",
        "Dry deciduous teak only": "ਸਿਰਫ਼ ਖ਼ੁਸ਼ਕ ਪੱਤਝੜੀ ਸਾਗਵਾਨ",
      },
      explanation: "ਮੈਂਗਰੋਵ ਤੇ ਡੈਲਟੇ ਦੇ ਹੋਰ ਪੌਦੇ ਉਨ੍ਹਾਂ ਇਲਾਕਿਆਂ ਦੇ ਅਨੁਕੂਲ ਹੁੰਦੇ ਹਨ ਜਿੱਥੇ ਪਾਣੀ ਖੜ੍ਹਾ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਅਕਸਰ ਜਵਾਰ-ਭਾਟੇ ਦਾ ਅਸਰ ਪੈਂਦਾ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q039": {
    hi: {
      stem: "मिट्टी और वनस्पति का कौन-सा जोड़ा सही है?",
      options: {
        "Sandy desert soil—cactus and thorny bushes": "रेगिस्तान की रेतीली मिट्टी — कैक्टस और काँटेदार झाड़ियाँ",
        "Marshy deltaic soil—desert cactus": "डेल्टा की दलदली मिट्टी — रेगिस्तानी कैक्टस",
        "Sandy desert soil—mangrove forest": "रेगिस्तान की रेतीली मिट्टी — मैंग्रोव वन",
        "Waterlogged deltaic soil—dry thorn scrub": "डेल्टा की जलभराव वाली मिट्टी — शुष्क काँटेदार झाड़ियाँ",
      },
      explanation: "रेतीली मरुस्थलीय मिट्टी में सूखा सहने वाले कैक्टस और काँटेदार झाड़ियाँ उगती हैं। मैंग्रोव के लिए जलभराव वाली दलदली मिट्टी उपयुक्त होती है।",
    },
    pa: {
      stem: "ਮਿੱਟੀ ਤੇ ਬਨਸਪਤੀ ਦਾ ਕਿਹੜਾ ਜੋੜਾ ਸਹੀ ਹੈ?",
      options: {
        "Sandy desert soil—cactus and thorny bushes": "ਮਾਰੂਥਲ ਦੀ ਰੇਤਲੀ ਮਿੱਟੀ — ਕੈਕਟਸ ਤੇ ਕੰਡਿਆਲੀਆਂ ਝਾੜੀਆਂ",
        "Marshy deltaic soil—desert cactus": "ਡੈਲਟੇ ਦੀ ਦਲਦਲੀ ਮਿੱਟੀ — ਮਾਰੂਥਲੀ ਕੈਕਟਸ",
        "Sandy desert soil—mangrove forest": "ਮਾਰੂਥਲ ਦੀ ਰੇਤਲੀ ਮਿੱਟੀ — ਮੈਂਗਰੋਵ ਜੰਗਲ",
        "Waterlogged deltaic soil—dry thorn scrub": "ਡੈਲਟੇ ਦੀ ਪਾਣੀ ਭਰੀ ਮਿੱਟੀ — ਖ਼ੁਸ਼ਕ ਕੰਡਿਆਲੀਆਂ ਝਾੜੀਆਂ",
      },
      explanation: "ਮਾਰੂਥਲ ਦੀ ਰੇਤਲੀ ਮਿੱਟੀ ਵਿੱਚ ਸੋਕਾ ਸਹਿਣ ਵਾਲੇ ਕੈਕਟਸ ਤੇ ਕੰਡਿਆਲੀਆਂ ਝਾੜੀਆਂ ਉੱਗਦੀਆਂ ਹਨ। ਮੈਂਗਰੋਵ ਲਈ ਪਾਣੀ ਭਰੀ ਦਲਦਲੀ ਮਿੱਟੀ ਢੁਕਵੀਂ ਹੁੰਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q040": {
    hi: {
      stem: "एक ही देश में अलग-अलग मिट्टियों पर अलग तरह की प्राकृतिक वनस्पति क्यों उग सकती है?",
      options: {
        "Soil properties influence water, nutrients and rooting conditions available to plants": "मिट्टी के गुण पौधों को मिलने वाले पानी, पोषक तत्वों और जड़ों के बढ़ने की दशाओं पर असर डालते हैं",
        "All soils have identical physical properties": "सभी मिट्टियों के भौतिक गुण एक जैसे होते हैं",
        "Vegetation is unrelated to the ground it grows in": "वनस्पति का उस मिट्टी से कोई संबंध नहीं होता जिसमें वह उगती है",
        "Only latitude controls plant growth": "पौधों की वृद्धि केवल अक्षांश पर निर्भर करती है",
      },
      explanation: "मिट्टी तय करती है कि कितना पानी टिकता है, उसकी निकासी कैसे होती है, कौन-से पोषक तत्व मिलते हैं और जड़ों को कितनी जगह मिलती है। इसीलिए रेगिस्तान, दलदली डेल्टा और पहाड़ी ढालों की वनस्पति में फर्क होता है।",
    },
    pa: {
      stem: "ਇੱਕੋ ਦੇਸ਼ ਵਿੱਚ ਵੱਖ-ਵੱਖ ਮਿੱਟੀਆਂ ਉੱਤੇ ਵੱਖਰੀ ਕਿਸਮ ਦੀ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਕਿਉਂ ਉੱਗ ਸਕਦੀ ਹੈ?",
      options: {
        "Soil properties influence water, nutrients and rooting conditions available to plants": "ਮਿੱਟੀ ਦੇ ਗੁਣ ਪੌਦਿਆਂ ਨੂੰ ਮਿਲਦੇ ਪਾਣੀ, ਪੋਸ਼ਕ ਤੱਤਾਂ ਤੇ ਜੜ੍ਹਾਂ ਦੇ ਵਧਣ ਦੀਆਂ ਹਾਲਤਾਂ ਉੱਤੇ ਅਸਰ ਪਾਉਂਦੇ ਹਨ",
        "All soils have identical physical properties": "ਸਾਰੀਆਂ ਮਿੱਟੀਆਂ ਦੇ ਭੌਤਿਕ ਗੁਣ ਇੱਕੋ ਜਿਹੇ ਹਨ",
        "Vegetation is unrelated to the ground it grows in": "ਬਨਸਪਤੀ ਦਾ ਉਸ ਮਿੱਟੀ ਨਾਲ ਕੋਈ ਸਬੰਧ ਨਹੀਂ ਜਿਸ ਵਿੱਚ ਉਹ ਉੱਗਦੀ ਹੈ",
        "Only latitude controls plant growth": "ਪੌਦਿਆਂ ਦਾ ਵਾਧਾ ਸਿਰਫ਼ ਅਕਸ਼ਾਂਸ਼ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ",
      },
      explanation: "ਮਿੱਟੀ ਦਾ ਅਸਰ ਪੈਂਦਾ ਹੈ ਕਿ ਕਿੰਨਾ ਪਾਣੀ ਟਿਕਦਾ ਹੈ, ਪਾਣੀ ਕਿਵੇਂ ਨਿਕਲਦਾ ਹੈ, ਕਿਹੜੇ ਪੋਸ਼ਕ ਤੱਤ ਮਿਲਦੇ ਹਨ ਅਤੇ ਜੜ੍ਹਾਂ ਨੂੰ ਕਿੰਨੀ ਥਾਂ ਮਿਲਦੀ ਹੈ। ਇਸ ਕਰਕੇ ਮਾਰੂਥਲਾਂ, ਦਲਦਲੀ ਡੈਲਟਿਆਂ ਤੇ ਪਹਾੜੀ ਢਲਾਣਾਂ ਦੀ ਬਨਸਪਤੀ ਵੱਖਰੀ ਹੁੰਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q041": {
    hi: {
      stem: "एक निचले डेल्टा में दलदली मिट्टी है और अक्सर पानी भरा रहता है। वहाँ कौन-सी वनस्पति मिलने की सबसे अधिक संभावना है?",
      options: {
        "Mangrove vegetation": "मैंग्रोव वनस्पति",
        "Desert thorn scrub": "मरुस्थलीय काँटेदार झाड़ियाँ",
        "Cactus-dominated vegetation": "कैक्टस प्रधान वनस्पति",
        "Cold alpine scrub only": "केवल ठंडे अल्पाइन इलाकों की झाड़ियाँ",
      },
      explanation: "मैंग्रोव तटीय और डेल्टा के जलभराव वाले इलाकों के अनुकूल होते हैं। कैक्टस और मरुस्थलीय काँटेदार झाड़ियाँ सूखी दशाओं के अनुकूल होती हैं।",
    },
    pa: {
      stem: "ਇੱਕ ਨੀਵੇਂ ਡੈਲਟੇ ਵਿੱਚ ਦਲਦਲੀ ਮਿੱਟੀ ਹੈ ਅਤੇ ਅਕਸਰ ਪਾਣੀ ਖੜ੍ਹਾ ਰਹਿੰਦਾ ਹੈ। ਉੱਥੇ ਕਿਹੜੀ ਬਨਸਪਤੀ ਮਿਲਣ ਦੀ ਸਭ ਤੋਂ ਵੱਧ ਸੰਭਾਵਨਾ ਹੈ?",
      options: {
        "Mangrove vegetation": "ਮੈਂਗਰੋਵ ਬਨਸਪਤੀ",
        "Desert thorn scrub": "ਮਾਰੂਥਲੀ ਕੰਡਿਆਲੀਆਂ ਝਾੜੀਆਂ",
        "Cactus-dominated vegetation": "ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਕੈਕਟਸ ਵਾਲੀ ਬਨਸਪਤੀ",
        "Cold alpine scrub only": "ਸਿਰਫ਼ ਠੰਢੇ ਐਲਪਾਈਨ ਇਲਾਕਿਆਂ ਦੀਆਂ ਝਾੜੀਆਂ",
      },
      explanation: "ਮੈਂਗਰੋਵ ਤੱਟ ਅਤੇ ਡੈਲਟੇ ਦੇ ਉਨ੍ਹਾਂ ਇਲਾਕਿਆਂ ਦੇ ਅਨੁਕੂਲ ਹਨ ਜਿੱਥੇ ਪਾਣੀ ਖੜ੍ਹਾ ਰਹਿੰਦਾ ਹੈ। ਕੈਕਟਸ ਅਤੇ ਮਾਰੂਥਲੀ ਕੰਡਿਆਲੀਆਂ ਝਾੜੀਆਂ ਖ਼ੁਸ਼ਕ ਹਾਲਤਾਂ ਦੇ ਅਨੁਕੂਲ ਹੁੰਦੀਆਂ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q042": {
    hi: {
      stem: "स्थान A की मिट्टी सूखी और रेतीली है। स्थान B की मिट्टी गीली और दलदली डेल्टा की मिट्टी है। दोनों स्थानों पर क्रम से कौन-सी वनस्पति मिलने की सबसे अधिक संभावना है?",
      options: {
        "Cactus and thorny bushes at A; mangroves at B": "A पर कैक्टस और काँटेदार झाड़ियाँ, B पर मैंग्रोव",
        "Mangroves at A; cactus at B": "A पर मैंग्रोव, B पर कैक्टस",
        "Evergreen forest at A; alpine meadow at B": "A पर सदाबहार वन, B पर अल्पाइन घास का मैदान",
        "Identical vegetation at both sites": "दोनों स्थानों पर एक जैसी वनस्पति",
      },
      explanation: "सूखी रेतीली मिट्टी कैक्टस और काँटेदार झाड़ियों के लिए उपयुक्त है। गीली दलदली डेल्टा मिट्टी मैंग्रोव के लिए उपयुक्त है। नमी और पानी की निकासी दोनों वनस्पति पर असर डालती हैं।",
    },
    pa: {
      stem: "ਥਾਂ A ਦੀ ਮਿੱਟੀ ਸੁੱਕੀ ਤੇ ਰੇਤਲੀ ਹੈ। ਥਾਂ B ਦੀ ਮਿੱਟੀ ਗਿੱਲੀ ਤੇ ਦਲਦਲੀ ਡੈਲਟੇ ਦੀ ਮਿੱਟੀ ਹੈ। ਦੋਵਾਂ ਥਾਵਾਂ ਉੱਤੇ ਕ੍ਰਮਵਾਰ ਕਿਹੜੀ ਬਨਸਪਤੀ ਮਿਲਣ ਦੀ ਸਭ ਤੋਂ ਵੱਧ ਸੰਭਾਵਨਾ ਹੈ?",
      options: {
        "Cactus and thorny bushes at A; mangroves at B": "A ਉੱਤੇ ਕੈਕਟਸ ਤੇ ਕੰਡਿਆਲੀਆਂ ਝਾੜੀਆਂ, B ਉੱਤੇ ਮੈਂਗਰੋਵ",
        "Mangroves at A; cactus at B": "A ਉੱਤੇ ਮੈਂਗਰੋਵ, B ਉੱਤੇ ਕੈਕਟਸ",
        "Evergreen forest at A; alpine meadow at B": "A ਉੱਤੇ ਸਦਾਬਹਾਰ ਜੰਗਲ, B ਉੱਤੇ ਐਲਪਾਈਨ ਘਾਹ ਦਾ ਮੈਦਾਨ",
        "Identical vegetation at both sites": "ਦੋਵਾਂ ਥਾਵਾਂ ਉੱਤੇ ਇੱਕੋ ਜਿਹੀ ਬਨਸਪਤੀ",
      },
      explanation: "ਸੁੱਕੀ ਰੇਤਲੀ ਮਿੱਟੀ ਕੈਕਟਸ ਤੇ ਕੰਡਿਆਲੀਆਂ ਝਾੜੀਆਂ ਲਈ ਢੁਕਵੀਂ ਹੈ। ਗਿੱਲੀ ਦਲਦਲੀ ਡੈਲਟਾਈ ਮਿੱਟੀ ਮੈਂਗਰੋਵ ਲਈ ਢੁਕਵੀਂ ਹੈ। ਨਮੀ ਤੇ ਪਾਣੀ ਦਾ ਨਿਕਾਸ ਦੋਵੇਂ ਬਨਸਪਤੀ ਉੱਤੇ ਅਸਰ ਪਾਉਂਦੇ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q043": {
    hi: {
      stem: "ऊँचाई बढ़ने पर कौन-सा जलवायु कारक आम तौर पर घटता है और वनस्पति के प्रकार व वृद्धि पर गहरा असर डालता है?",
      options: {
        "Temperature": "तापमान",
        "Precipitation": "वर्षण",
        "Photoperiod": "दिन के उजाले की अवधि",
        "Humidity": "आर्द्रता",
      },
      explanation: "ऊँचाई के साथ तापमान आम तौर पर घटता है। इसी कारण ऊँचे पहाड़ों पर उष्णकटिबंधीय वनस्पति के बाद उपोष्णकटिबंधीय, समशीतोष्ण और अल्पाइन वनस्पति मिल सकती है।",
    },
    pa: {
      stem: "ਉਚਾਈ ਵਧਣ ਨਾਲ ਕਿਹੜਾ ਜਲਵਾਯੂ ਕਾਰਕ ਆਮ ਤੌਰ ਉੱਤੇ ਘਟਦਾ ਹੈ ਅਤੇ ਬਨਸਪਤੀ ਦੀ ਕਿਸਮ ਤੇ ਵਾਧੇ ਉੱਤੇ ਵੱਡਾ ਅਸਰ ਪਾਉਂਦਾ ਹੈ?",
      options: {
        "Temperature": "ਤਾਪਮਾਨ",
        "Precipitation": "ਵਰਖਾ",
        "Photoperiod": "ਦਿਨ ਦੇ ਚਾਨਣ ਦੀ ਮਿਆਦ",
        "Humidity": "ਨਮੀ",
      },
      explanation: "ਉਚਾਈ ਨਾਲ ਤਾਪਮਾਨ ਆਮ ਤੌਰ ਉੱਤੇ ਘਟਦਾ ਹੈ। ਇਸੇ ਕਰਕੇ ਉੱਚੇ ਪਹਾੜਾਂ ਉੱਤੇ ਗਰਮ ਖੰਡੀ ਬਨਸਪਤੀ ਤੋਂ ਬਾਅਦ ਉਪਗਰਮ ਖੰਡੀ, ਸਮਸ਼ੀਤੋਸ਼ਣ ਅਤੇ ਐਲਪਾਈਨ ਬਨਸਪਤੀ ਮਿਲ ਸਕਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q044": {
    hi: {
      stem: "वनस्पति के अध्ययन में 'प्रकाश अवधि' का क्या मतलब है?",
      options: {
        "The duration of sunlight received by a place": "किसी स्थान पर धूप मिलने की अवधि",
        "The amount of soil in a field": "खेत में मिट्टी की मात्रा",
        "The speed of a river": "नदी की गति",
        "The depth of groundwater only": "केवल भूजल की गहराई",
      },
      explanation: "प्रकाश अवधि बताती है कि किसी स्थान को कितनी देर धूप मिलती है। अक्षांश, ऊँचाई और ऋतु के साथ इसमें बदलाव होता है, जिसका असर पौधों की वृद्धि पर पड़ सकता है।",
    },
    pa: {
      stem: "ਬਨਸਪਤੀ ਦੇ ਅਧਿਐਨ ਵਿੱਚ ‘ਪ੍ਰਕਾਸ਼ ਮਿਆਦ’ ਦਾ ਕੀ ਅਰਥ ਹੈ?",
      options: {
        "The duration of sunlight received by a place": "ਕਿਸੇ ਥਾਂ ਨੂੰ ਧੁੱਪ ਮਿਲਣ ਦੀ ਮਿਆਦ",
        "The amount of soil in a field": "ਖੇਤ ਵਿੱਚ ਮਿੱਟੀ ਦੀ ਮਾਤਰਾ",
        "The speed of a river": "ਨਦੀ ਦੀ ਰਫ਼ਤਾਰ",
        "The depth of groundwater only": "ਸਿਰਫ਼ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦੀ ਡੂੰਘਾਈ",
      },
      explanation: "ਪ੍ਰਕਾਸ਼ ਮਿਆਦ ਦੱਸਦੀ ਹੈ ਕਿ ਕਿਸੇ ਥਾਂ ਨੂੰ ਕਿੰਨਾ ਸਮਾਂ ਧੁੱਪ ਮਿਲਦੀ ਹੈ। ਅਕਸ਼ਾਂਸ਼, ਉਚਾਈ ਤੇ ਰੁੱਤ ਨਾਲ ਇਹ ਮਿਆਦ ਬਦਲਦੀ ਹੈ ਅਤੇ ਪੌਦਿਆਂ ਦੇ ਵਾਧੇ ਉੱਤੇ ਅਸਰ ਪਾ ਸਕਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q045": {
    hi: {
      stem: "हिमालयी और प्रायद्वीपीय पहाड़ियों पर ऊँचाई बढ़ने के साथ वनस्पति क्यों बदलती है?",
      options: {
        "Temperature falls with height and alters growing conditions": "ऊँचाई बढ़ने पर तापमान घटता है और वृद्धि की परिस्थितियाँ बदल जाती हैं",
        "Rainfall becomes unnecessary at higher elevations": "ज़्यादा ऊँचाई पर वर्षा की ज़रूरत नहीं रहती",
        "Soil disappears at exactly the same height everywhere": "हर जगह ठीक एक ही ऊँचाई पर मिट्टी गायब हो जाती है",
        "Photoperiod becomes zero above 915 m": "915 मीटर के ऊपर प्रकाश अवधि शून्य हो जाती है",
      },
      explanation: "ऊँचाई बढ़ने पर तापमान आम तौर पर घटता है। पौधों की वृद्धि की परिस्थितियाँ बदलने से गर्म इलाकों की वनस्पति की जगह समशीतोष्ण और अल्पाइन प्रकार दिखाई दे सकते हैं।",
    },
    pa: {
      stem: "ਹਿਮਾਲਿਆ ਅਤੇ ਪ੍ਰਾਇਦੀਪੀ ਪਹਾੜੀਆਂ ਉੱਤੇ ਉਚਾਈ ਵਧਣ ਨਾਲ ਬਨਸਪਤੀ ਕਿਉਂ ਬਦਲਦੀ ਹੈ?",
      options: {
        "Temperature falls with height and alters growing conditions": "ਉਚਾਈ ਵਧਣ ਨਾਲ ਤਾਪਮਾਨ ਘਟਦਾ ਹੈ ਅਤੇ ਵਾਧੇ ਦੀਆਂ ਹਾਲਤਾਂ ਬਦਲਦੀਆਂ ਹਨ",
        "Rainfall becomes unnecessary at higher elevations": "ਵੱਧ ਉਚਾਈ ਉੱਤੇ ਮੀਂਹ ਦੀ ਲੋੜ ਨਹੀਂ ਰਹਿੰਦੀ",
        "Soil disappears at exactly the same height everywhere": "ਹਰ ਥਾਂ ਠੀਕ ਇੱਕੋ ਉਚਾਈ ਉੱਤੇ ਮਿੱਟੀ ਗਾਇਬ ਹੋ ਜਾਂਦੀ ਹੈ",
        "Photoperiod becomes zero above 915 m": "915 ਮੀਟਰ ਤੋਂ ਉੱਪਰ ਪ੍ਰਕਾਸ਼ ਮਿਆਦ ਸਿਫ਼ਰ ਹੋ ਜਾਂਦੀ ਹੈ",
      },
      explanation: "ਉਚਾਈ ਵਧਣ ਨਾਲ ਤਾਪਮਾਨ ਆਮ ਤੌਰ ਉੱਤੇ ਘਟਦਾ ਹੈ। ਪੌਦਿਆਂ ਦੇ ਵਾਧੇ ਦੀਆਂ ਹਾਲਤਾਂ ਬਦਲਣ ਕਰਕੇ ਗਰਮ ਇਲਾਕਿਆਂ ਦੀ ਬਨਸਪਤੀ ਦੀ ਥਾਂ ਸਮਸ਼ੀਤੋਸ਼ਣ ਤੇ ਐਲਪਾਈਨ ਕਿਸਮਾਂ ਮਿਲ ਸਕਦੀਆਂ ਹਨ।",
    },
  },
  "GEO-VEG-001-CP001-Q046": {
    hi: {
      stem: "हिमालय और प्रायद्वीप की कई ढलानों पर लगभग 915 मीटर से ऊपर वनस्पति के लिए कौन-सा बदलाव महत्वपूर्ण हो जाता है?",
      options: {
        "The fall in temperature with height": "ऊँचाई के साथ तापमान में गिरावट",
        "A sudden end to all rainfall": "सारी वर्षा का अचानक रुक जाना",
        "Permanent conversion of soil to sand": "मिट्टी का हमेशा के लिए रेत बन जाना",
        "Complete disappearance of sunlight": "धूप का पूरी तरह गायब हो जाना",
      },
      explanation: "एनसीईआरटी लगभग 915 मीटर से ऊपर तापमान में गिरावट को वनस्पति के प्रकार और वृद्धि का एक महत्वपूर्ण कारक बताती है। वहाँ नमी, मिट्टी और अन्य स्थानीय परिस्थितियों का भी असर पड़ता है।",
    },
    pa: {
      stem: "ਹਿਮਾਲਿਆ ਅਤੇ ਪ੍ਰਾਇਦੀਪ ਦੀਆਂ ਕਈ ਢਲਾਣਾਂ ਉੱਤੇ ਲਗਭਗ 915 ਮੀਟਰ ਤੋਂ ਉੱਪਰ ਕਿਹੜੀ ਤਬਦੀਲੀ ਬਨਸਪਤੀ ਲਈ ਮਹੱਤਵਪੂਰਨ ਬਣ ਜਾਂਦੀ ਹੈ?",
      options: {
        "The fall in temperature with height": "ਉਚਾਈ ਨਾਲ ਤਾਪਮਾਨ ਵਿੱਚ ਕਮੀ",
        "A sudden end to all rainfall": "ਸਾਰੀ ਵਰਖਾ ਦਾ ਅਚਾਨਕ ਬੰਦ ਹੋ ਜਾਣਾ",
        "Permanent conversion of soil to sand": "ਮਿੱਟੀ ਦਾ ਹਮੇਸ਼ਾ ਲਈ ਰੇਤ ਬਣ ਜਾਣਾ",
        "Complete disappearance of sunlight": "ਧੁੱਪ ਦਾ ਪੂਰੀ ਤਰ੍ਹਾਂ ਗਾਇਬ ਹੋ ਜਾਣਾ",
      },
      explanation: "ਐੱਨਸੀਈਆਰਟੀ ਲਗਭਗ 915 ਮੀਟਰ ਤੋਂ ਉੱਪਰ ਤਾਪਮਾਨ ਦੀ ਕਮੀ ਨੂੰ ਬਨਸਪਤੀ ਦੀ ਕਿਸਮ ਅਤੇ ਵਾਧੇ ਦਾ ਮਹੱਤਵਪੂਰਨ ਕਾਰਕ ਦੱਸਦੀ ਹੈ। ਨਮੀ, ਮਿੱਟੀ ਅਤੇ ਹੋਰ ਸਥਾਨਕ ਹਾਲਤਾਂ ਦਾ ਵੀ ਅਸਰ ਪੈਂਦਾ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q047": {
    hi: {
      stem: "अगर बाकी परिस्थितियाँ अनुकूल हों, तो अधिक देर तक उजाला रहने वाली ऋतुओं में पेड़ तेज़ी से क्यों बढ़ सकते हैं?",
      options: {
        "A longer photoperiod provides more time for sunlight-dependent growth processes": "लंबी प्रकाश अवधि से प्रकाश पर निर्भर वृद्धि प्रक्रियाओं के लिए अधिक समय मिलता है",
        "Longer days remove the need for water": "लंबे दिन पानी की ज़रूरत खत्म कर देते हैं",
        "Sunlight changes fauna into flora": "धूप जीव-जंतुओं को पौधों में बदल देती है",
        "Longer days make every soil fertile": "लंबे दिन हर मिट्टी को उपजाऊ बना देते हैं",
      },
      explanation: "लंबे समय तक धूप मिलने से पौधों को प्रकाश संश्लेषण के लिए अधिक समय मिलता है, बशर्ते नमी और तापमान अनुकूल हों।",
    },
    pa: {
      stem: "ਜੇ ਬਾਕੀ ਹਾਲਤਾਂ ਢੁਕਵੀਆਂ ਹੋਣ, ਤਾਂ ਵੱਧ ਸਮਾਂ ਚਾਨਣ ਰਹਿਣ ਵਾਲੀਆਂ ਰੁੱਤਾਂ ਵਿੱਚ ਰੁੱਖ ਤੇਜ਼ੀ ਨਾਲ ਕਿਉਂ ਵਧ ਸਕਦੇ ਹਨ?",
      options: {
        "A longer photoperiod provides more time for sunlight-dependent growth processes": "ਲੰਮੀ ਪ੍ਰਕਾਸ਼ ਮਿਆਦ ਚਾਨਣ ਉੱਤੇ ਨਿਰਭਰ ਵਾਧੇ ਦੀਆਂ ਪ੍ਰਕਿਰਿਆਵਾਂ ਲਈ ਵੱਧ ਸਮਾਂ ਦਿੰਦੀ ਹੈ",
        "Longer days remove the need for water": "ਲੰਮੇ ਦਿਨ ਪਾਣੀ ਦੀ ਲੋੜ ਖ਼ਤਮ ਕਰ ਦਿੰਦੇ ਹਨ",
        "Sunlight changes fauna into flora": "ਧੁੱਪ ਜੀਵ-ਜੰਤੂਆਂ ਨੂੰ ਪੌਦਿਆਂ ਵਿੱਚ ਬਦਲ ਦਿੰਦੀ ਹੈ",
        "Longer days make every soil fertile": "ਲੰਮੇ ਦਿਨ ਹਰ ਮਿੱਟੀ ਨੂੰ ਉਪਜਾਊ ਬਣਾ ਦਿੰਦੇ ਹਨ",
      },
      explanation: "ਲੰਮਾ ਸਮਾਂ ਧੁੱਪ ਮਿਲਣ ਨਾਲ ਪੌਦਿਆਂ ਨੂੰ ਪ੍ਰਕਾਸ਼ ਸੰਸ਼ਲੇਸ਼ਣ ਲਈ ਵੱਧ ਸਮਾਂ ਮਿਲਦਾ ਹੈ, ਜੇ ਨਮੀ ਅਤੇ ਤਾਪਮਾਨ ਢੁਕਵੇਂ ਹੋਣ।",
    },
  },
  "GEO-VEG-001-CP001-Q048": {
    hi: {
      stem: "स्थान और ऋतु के अनुसार धूप मिलने की अवधि में बदलाव को कौन-सा समूह सबसे अच्छी तरह समझाता है?",
      options: {
        "Latitude, altitude and season": "अक्षांश, ऊँचाई और ऋतु",
        "Latitude, rainfall and soil type": "अक्षांश, वर्षा और मिट्टी का प्रकार",
        "Altitude, precipitation and soil moisture": "ऊँचाई, वर्षण और मिट्टी की नमी",
        "Temperature, relief and soil type": "तापमान, धरातलीय बनावट और मिट्टी का प्रकार",
      },
      explanation: "अक्षांश, ऊँचाई और ऋतु के साथ दिन के उजाले की अवधि बदलती है। यह बदलाव तापमान, नमी और मिट्टी की दशाओं के साथ मिलकर पौधों की वृद्धि को प्रभावित करता है।",
    },
    pa: {
      stem: "ਥਾਂ ਅਤੇ ਰੁੱਤ ਮੁਤਾਬਕ ਧੁੱਪ ਮਿਲਣ ਦੀ ਮਿਆਦ ਵਿੱਚ ਫ਼ਰਕ ਨੂੰ ਕਿਹੜਾ ਸਮੂਹ ਸਭ ਤੋਂ ਚੰਗੀ ਤਰ੍ਹਾਂ ਸਮਝਾਉਂਦਾ ਹੈ?",
      options: {
        "Latitude, altitude and season": "ਅਕਸ਼ਾਂਸ਼, ਉਚਾਈ ਤੇ ਰੁੱਤ",
        "Latitude, rainfall and soil type": "ਅਕਸ਼ਾਂਸ਼, ਮੀਂਹ ਤੇ ਮਿੱਟੀ ਦੀ ਕਿਸਮ",
        "Altitude, precipitation and soil moisture": "ਉਚਾਈ, ਵਰਖਾ ਤੇ ਮਿੱਟੀ ਦੀ ਨਮੀ",
        "Temperature, relief and soil type": "ਤਾਪਮਾਨ, ਧਰਾਤਲ ਦੀ ਬਣਤਰ ਤੇ ਮਿੱਟੀ ਦੀ ਕਿਸਮ",
      },
      explanation: "ਅਕਸ਼ਾਂਸ਼, ਉਚਾਈ ਤੇ ਰੁੱਤ ਨਾਲ ਦਿਨ ਦੇ ਚਾਨਣ ਦੀ ਮਿਆਦ ਬਦਲਦੀ ਹੈ। ਇਹ ਫ਼ਰਕ ਤਾਪਮਾਨ, ਨਮੀ ਤੇ ਮਿੱਟੀ ਦੀਆਂ ਹਾਲਤਾਂ ਨਾਲ ਮਿਲ ਕੇ ਪੌਦਿਆਂ ਦੇ ਵਾਧੇ ਉੱਤੇ ਅਸਰ ਪਾਉਂਦਾ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q049": {
    hi: {
      stem: "अधिक और कम वर्षा वाले क्षेत्रों की प्राकृतिक वनस्पति में आम तौर पर क्या अंतर होता है?",
      options: {
        "High-rainfall areas usually support denser vegetation": "अधिक वर्षा वाले क्षेत्रों में वनस्पति आम तौर पर घनी होती है",
        "Low-rainfall areas always support denser forests": "कम वर्षा वाले क्षेत्रों में वन हमेशा अधिक घने होते हैं",
        "Rainfall has no effect on vegetation": "वर्षा का वनस्पति पर कोई असर नहीं होता",
        "All rainfall zones support identical vegetation": "सभी वर्षा क्षेत्रों में एक जैसी वनस्पति होती है",
      },
      explanation: "अधिक वर्षा से पौधों की वृद्धि के लिए ज़्यादा नमी मिलती है। सूखे क्षेत्रों में वनस्पति प्रायः विरल होती है और पानी की कमी के अनुकूल होती है।",
    },
    pa: {
      stem: "ਵੱਧ ਅਤੇ ਘੱਟ ਵਰਖਾ ਵਾਲੇ ਇਲਾਕਿਆਂ ਦੀ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਵਿੱਚ ਆਮ ਤੌਰ ਉੱਤੇ ਕੀ ਫ਼ਰਕ ਹੁੰਦਾ ਹੈ?",
      options: {
        "High-rainfall areas usually support denser vegetation": "ਵੱਧ ਵਰਖਾ ਵਾਲੇ ਇਲਾਕਿਆਂ ਵਿੱਚ ਬਨਸਪਤੀ ਆਮ ਤੌਰ ਉੱਤੇ ਸੰਘਣੀ ਹੁੰਦੀ ਹੈ",
        "Low-rainfall areas always support denser forests": "ਘੱਟ ਵਰਖਾ ਵਾਲੇ ਇਲਾਕਿਆਂ ਵਿੱਚ ਜੰਗਲ ਹਮੇਸ਼ਾ ਵੱਧ ਸੰਘਣੇ ਹੁੰਦੇ ਹਨ",
        "Rainfall has no effect on vegetation": "ਵਰਖਾ ਦਾ ਬਨਸਪਤੀ ਉੱਤੇ ਕੋਈ ਅਸਰ ਨਹੀਂ ਹੁੰਦਾ",
        "All rainfall zones support identical vegetation": "ਸਾਰੇ ਵਰਖਾ ਖੇਤਰਾਂ ਵਿੱਚ ਇੱਕੋ ਜਿਹੀ ਬਨਸਪਤੀ ਹੁੰਦੀ ਹੈ",
      },
      explanation: "ਵੱਧ ਵਰਖਾ ਨਾਲ ਪੌਦਿਆਂ ਦੇ ਵਾਧੇ ਲਈ ਵੱਧ ਨਮੀ ਮਿਲਦੀ ਹੈ। ਸੁੱਕੇ ਇਲਾਕਿਆਂ ਵਿੱਚ ਬਨਸਪਤੀ ਅਕਸਰ ਵਿਰਲੀ ਹੁੰਦੀ ਹੈ ਅਤੇ ਪਾਣੀ ਦੀ ਘਾਟ ਸਹਿ ਸਕਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q050": {
    hi: {
      stem: "कौन-सा जलवायु तत्व प्राकृतिक वनस्पति के लिए ज़रूरी नमी का बड़ा हिस्सा सीधे उपलब्ध कराता है?",
      options: {
        "Precipitation": "वर्षण",
        "Temperature": "तापमान",
        "Photoperiod": "प्रकाश अवधि",
        "Relief": "धरातलीय बनावट",
      },
      explanation: "वर्षण से मिट्टी और पौधों को पानी मिलता है। इसका असर तापमान, मिट्टी, धरातलीय बनावट और वाष्पीकरण के साथ मिलकर वनस्पति की घनता और प्रकार तय करता है।",
    },
    pa: {
      stem: "ਕਿਹੜਾ ਜਲਵਾਯੂ ਤੱਤ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਲਈ ਲੋੜੀਂਦੀ ਨਮੀ ਦਾ ਵੱਡਾ ਹਿੱਸਾ ਸਿੱਧਾ ਦਿੰਦਾ ਹੈ?",
      options: {
        "Precipitation": "ਵਰਖਾ",
        "Temperature": "ਤਾਪਮਾਨ",
        "Photoperiod": "ਪ੍ਰਕਾਸ਼ ਮਿਆਦ",
        "Relief": "ਧਰਾਤਲ ਦੀ ਬਣਤਰ",
      },
      explanation: "ਵਰਖਾ ਨਾਲ ਮਿੱਟੀ ਤੇ ਪੌਦਿਆਂ ਨੂੰ ਪਾਣੀ ਮਿਲਦਾ ਹੈ। ਤਾਪਮਾਨ, ਮਿੱਟੀ, ਧਰਾਤਲ ਦੀ ਬਣਤਰ ਅਤੇ ਵਾਸ਼ਪੀਕਰਨ ਦੇ ਨਾਲ ਮਿਲ ਕੇ ਇਹ ਬਨਸਪਤੀ ਦੀ ਸੰਘਣਤਾ ਤੇ ਕਿਸਮ ਉੱਤੇ ਅਸਰ ਪਾਉਂਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q051": {
    hi: {
      stem: "कम वर्षा वाले इलाकों की तुलना में अधिक वर्षा वाले इलाकों में वन आम तौर पर घने क्यों होते हैं?",
      options: {
        "Greater moisture availability supports more continuous plant growth": "अधिक नमी से पौधे अधिक सघन रूप से उग पाते हैं",
        "Heavy rain removes the need for soil": "भारी बारिश से मिट्टी की ज़रूरत खत्म हो जाती है",
        "Low rainfall always produces mangroves": "कम वर्षा से हमेशा मैंग्रोव उगते हैं",
        "Rainfall changes elevation": "वर्षा ऊँचाई बदल देती है",
      },
      explanation: "अन्य दशाएँ अनुकूल हों तो अधिक वर्षा से पौधों को अधिक नमी मिलती है। इससे ऊँची और घनी वनस्पति उग पाती है। कम वर्षा में सूखा सहने वाली विरल वनस्पति अधिक मिलती है।",
    },
    pa: {
      stem: "ਘੱਟ ਮੀਂਹ ਵਾਲੇ ਇਲਾਕਿਆਂ ਨਾਲੋਂ ਵੱਧ ਮੀਂਹ ਵਾਲੇ ਇਲਾਕਿਆਂ ਵਿੱਚ ਜੰਗਲ ਆਮ ਤੌਰ ਉੱਤੇ ਵੱਧ ਸੰਘਣੇ ਕਿਉਂ ਹੁੰਦੇ ਹਨ?",
      options: {
        "Greater moisture availability supports more continuous plant growth": "ਵੱਧ ਨਮੀ ਕਰਕੇ ਪੌਦੇ ਵੱਧ ਸੰਘਣੇ ਉੱਗ ਸਕਦੇ ਹਨ",
        "Heavy rain removes the need for soil": "ਭਾਰੀ ਮੀਂਹ ਮਿੱਟੀ ਦੀ ਲੋੜ ਖ਼ਤਮ ਕਰ ਦਿੰਦਾ ਹੈ",
        "Low rainfall always produces mangroves": "ਘੱਟ ਮੀਂਹ ਨਾਲ ਹਮੇਸ਼ਾ ਮੈਂਗਰੋਵ ਉੱਗਦੇ ਹਨ",
        "Rainfall changes elevation": "ਮੀਂਹ ਉਚਾਈ ਬਦਲ ਦਿੰਦਾ ਹੈ",
      },
      explanation: "ਬਾਕੀ ਹਾਲਤਾਂ ਢੁਕਵੀਆਂ ਹੋਣ ਤਾਂ ਵੱਧ ਮੀਂਹ ਨਾਲ ਪੌਦਿਆਂ ਨੂੰ ਵੱਧ ਨਮੀ ਮਿਲਦੀ ਹੈ। ਇਸ ਨਾਲ ਉੱਚੀ ਅਤੇ ਸੰਘਣੀ ਬਨਸਪਤੀ ਉੱਗ ਸਕਦੀ ਹੈ। ਘੱਟ ਮੀਂਹ ਵਿੱਚ ਸੋਕਾ ਸਹਿਣ ਵਾਲੀ ਵਿਰਲੀ ਬਨਸਪਤੀ ਵੱਧ ਮਿਲਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q052": {
    hi: {
      stem: "अध्याय में बताए गए प्राकृतिक वनस्पति के मुख्य जलवायु कारक किस समूह में हैं?",
      options: {
        "Temperature, photoperiod and precipitation": "तापमान, प्रकाश अवधि और वर्षण",
        "Temperature, precipitation and soil": "तापमान, वर्षण और मिट्टी",
        "Temperature, photoperiod and relief": "तापमान, प्रकाश अवधि और धरातलीय बनावट",
        "Precipitation, photoperiod and soil": "वर्षण, प्रकाश अवधि और मिट्टी",
      },
      explanation: "तापमान, धूप मिलने की अवधि और वर्षण मुख्य जलवायु कारक हैं। उनका प्रभाव धरातलीय बनावट और मिट्टी के साथ मिलकर किसी क्षेत्र की वनस्पति को आकार देता है।",
    },
    pa: {
      stem: "ਅਧਿਆਇ ਵਿੱਚ ਦੱਸੇ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਦੇ ਮੁੱਖ ਜਲਵਾਯੂ ਕਾਰਕ ਕਿਹੜੇ ਸਮੂਹ ਵਿੱਚ ਹਨ?",
      options: {
        "Temperature, photoperiod and precipitation": "ਤਾਪਮਾਨ, ਪ੍ਰਕਾਸ਼ ਮਿਆਦ ਅਤੇ ਵਰਖਾ",
        "Temperature, precipitation and soil": "ਤਾਪਮਾਨ, ਵਰਖਾ ਅਤੇ ਮਿੱਟੀ",
        "Temperature, photoperiod and relief": "ਤਾਪਮਾਨ, ਪ੍ਰਕਾਸ਼ ਮਿਆਦ ਅਤੇ ਧਰਾਤਲ ਦੀ ਬਣਤਰ",
        "Precipitation, photoperiod and soil": "ਵਰਖਾ, ਪ੍ਰਕਾਸ਼ ਮਿਆਦ ਅਤੇ ਮਿੱਟੀ",
      },
      explanation: "ਤਾਪਮਾਨ, ਧੁੱਪ ਮਿਲਣ ਦੀ ਮਿਆਦ ਅਤੇ ਵਰਖਾ ਮੁੱਖ ਜਲਵਾਯੂ ਕਾਰਕ ਹਨ। ਇਨ੍ਹਾਂ ਦਾ ਅਸਰ ਧਰਾਤਲ ਦੀ ਬਣਤਰ ਤੇ ਮਿੱਟੀ ਨਾਲ ਮਿਲ ਕੇ ਕਿਸੇ ਖੇਤਰ ਦੀ ਬਨਸਪਤੀ ਨੂੰ ਆਕਾਰ ਦਿੰਦਾ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q053": {
    hi: {
      stem: "किसी क्षेत्र में ऊँचाई के साथ तापमान घटता है और पर्याप्त वर्षा भी होती है। वहाँ की वनस्पति गर्म और नम निचले इलाके से अलग क्यों हो सकती है?",
      options: {
        "Vegetation responds to several controls, including temperature as well as moisture": "वनस्पति पर नमी और तापमान सहित कई कारकों का प्रभाव पड़ता है",
        "Rainfall is the only factor that ever matters": "केवल वर्षा का ही प्रभाव पड़ता है",
        "Altitude affects animals but never plants": "ऊँचाई का असर जीवों पर पड़ता है, पौधों पर कभी नहीं",
        "Cooler conditions always produce desert scrub": "ठंडे इलाकों में हमेशा रेगिस्तानी झाड़ियाँ उगती हैं",
      },
      explanation: "पर्याप्त वर्षा होने पर भी ऊँचाई के साथ तापमान घटने से पौधों की वृद्धि की दशाएँ बदलती हैं। इसीलिए ठंडी और नम ढलान की वनस्पति गर्म और नम निचले इलाके से अलग हो सकती है।",
    },
    pa: {
      stem: "ਕਿਸੇ ਖੇਤਰ ਵਿੱਚ ਉਚਾਈ ਨਾਲ ਤਾਪਮਾਨ ਘਟਦਾ ਹੈ ਅਤੇ ਕਾਫ਼ੀ ਮੀਂਹ ਵੀ ਪੈਂਦਾ ਹੈ। ਉੱਥੋਂ ਦੀ ਬਨਸਪਤੀ ਗਰਮ ਤੇ ਨਮੀ ਵਾਲੇ ਨੀਵੇਂ ਇਲਾਕੇ ਤੋਂ ਵੱਖਰੀ ਕਿਉਂ ਹੋ ਸਕਦੀ ਹੈ?",
      options: {
        "Vegetation responds to several controls, including temperature as well as moisture": "ਬਨਸਪਤੀ ਉੱਤੇ ਨਮੀ ਤੇ ਤਾਪਮਾਨ ਸਮੇਤ ਕਈ ਕਾਰਕਾਂ ਦਾ ਅਸਰ ਪੈਂਦਾ ਹੈ",
        "Rainfall is the only factor that ever matters": "ਸਿਰਫ਼ ਵਰਖਾ ਦਾ ਅਸਰ ਪੈਂਦਾ ਹੈ",
        "Altitude affects animals but never plants": "ਉਚਾਈ ਦਾ ਅਸਰ ਜੀਵਾਂ ਉੱਤੇ ਪੈਂਦਾ ਹੈ, ਪੌਦਿਆਂ ਉੱਤੇ ਕਦੇ ਨਹੀਂ",
        "Cooler conditions always produce desert scrub": "ਠੰਢੇ ਇਲਾਕਿਆਂ ਵਿੱਚ ਹਮੇਸ਼ਾ ਮਾਰੂਥਲੀ ਝਾੜੀਆਂ ਉੱਗਦੀਆਂ ਹਨ",
      },
      explanation: "ਕਾਫ਼ੀ ਮੀਂਹ ਦੇ ਬਾਵਜੂਦ ਉਚਾਈ ਨਾਲ ਤਾਪਮਾਨ ਘਟਣ ਕਰਕੇ ਪੌਦਿਆਂ ਦੇ ਵਾਧੇ ਦੀਆਂ ਹਾਲਤਾਂ ਬਦਲ ਜਾਂਦੀਆਂ ਹਨ। ਇਸੇ ਲਈ ਠੰਢੀ ਤੇ ਨਮੀ ਵਾਲੀ ਢਲਾਣ ਦੀ ਬਨਸਪਤੀ ਗਰਮ ਤੇ ਨਮੀ ਵਾਲੇ ਨੀਵੇਂ ਇਲਾਕੇ ਤੋਂ ਵੱਖਰੀ ਹੋ ਸਕਦੀ ਹੈ।",
    },
  },
  "GEO-VEG-001-CP001-Q054": {
    hi: {
      stem: "क्षेत्र A गर्म और बहुत नम है। क्षेत्र B गर्म और शुष्क है तथा उसकी मिट्टी रेतीली है। क्षेत्र C अधिक ऊँचाई के कारण ठंडा है। इनकी प्राकृतिक वनस्पति अलग क्यों है?",
      options: {
        "Different combinations of climate, soil and relief create different growing conditions": "जलवायु, मिट्टी और धरातलीय बनावट के अलग-अलग मेल से पौधों की वृद्धि की दशाएँ बदलती हैं",
        "Only latitude matters in every region": "हर क्षेत्र में केवल अक्षांश मायने रखता है",
        "Vegetation differences are unrelated to physical conditions": "वनस्पति के फर्क का भौतिक दशाओं से कोई संबंध नहीं है",
        "All three regions should naturally carry the same forest type": "तीनों क्षेत्रों में प्राकृतिक रूप से एक ही प्रकार के वन होने चाहिए",
      },
      explanation: "वर्षा और तापमान नमी तथा ऊर्जा की उपलब्धता को प्रभावित करते हैं। मिट्टी और धरातलीय बनावट भी तय करती हैं कि किसी क्षेत्र में कौन-से पौधे अच्छी तरह उग सकते हैं।",
    },
    pa: {
      stem: "ਖੇਤਰ A ਗਰਮ ਅਤੇ ਬਹੁਤ ਨਮੀ ਵਾਲਾ ਹੈ। ਖੇਤਰ B ਗਰਮ ਤੇ ਖ਼ੁਸ਼ਕ ਹੈ ਅਤੇ ਉਸ ਦੀ ਮਿੱਟੀ ਰੇਤਲੀ ਹੈ। ਖੇਤਰ C ਵੱਧ ਉਚਾਈ ਕਾਰਨ ਠੰਢਾ ਹੈ। ਇਨ੍ਹਾਂ ਦੀ ਕੁਦਰਤੀ ਬਨਸਪਤੀ ਵੱਖਰੀ ਕਿਉਂ ਹੈ?",
      options: {
        "Different combinations of climate, soil and relief create different growing conditions": "ਜਲਵਾਯੂ, ਮਿੱਟੀ ਅਤੇ ਧਰਾਤਲ ਦੀ ਬਣਤਰ ਦੇ ਵੱਖੋ-ਵੱਖਰੇ ਮੇਲ ਨਾਲ ਪੌਦਿਆਂ ਦੇ ਵਾਧੇ ਦੀਆਂ ਹਾਲਤਾਂ ਬਦਲਦੀਆਂ ਹਨ",
        "Only latitude matters in every region": "ਹਰ ਖੇਤਰ ਵਿੱਚ ਸਿਰਫ਼ ਅਕਸ਼ਾਂਸ਼ ਮਾਇਨੇ ਰੱਖਦਾ ਹੈ",
        "Vegetation differences are unrelated to physical conditions": "ਬਨਸਪਤੀ ਦੇ ਫ਼ਰਕ ਦਾ ਭੌਤਿਕ ਹਾਲਤਾਂ ਨਾਲ ਕੋਈ ਸਬੰਧ ਨਹੀਂ ਹੈ",
        "All three regions should naturally carry the same forest type": "ਤਿੰਨਾਂ ਖੇਤਰਾਂ ਵਿੱਚ ਕੁਦਰਤੀ ਤੌਰ ਉੱਤੇ ਇੱਕੋ ਕਿਸਮ ਦੇ ਜੰਗਲ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ",
      },
      explanation: "ਵਰਖਾ ਤੇ ਤਾਪਮਾਨ ਨਮੀ ਅਤੇ ਊਰਜਾ ਦੀ ਉਪਲਬਧਤਾ ਉੱਤੇ ਅਸਰ ਪਾਉਂਦੇ ਹਨ। ਮਿੱਟੀ ਤੇ ਧਰਾਤਲ ਦੀ ਬਣਤਰ ਦਾ ਵੀ ਅਸਰ ਪੈਂਦਾ ਹੈ ਕਿ ਕਿਸੇ ਖੇਤਰ ਵਿੱਚ ਕਿਹੜੇ ਪੌਦੇ ਚੰਗੀ ਤਰ੍ਹਾਂ ਉੱਗ ਸਕਦੇ ਹਨ।",
    },
  },
};
