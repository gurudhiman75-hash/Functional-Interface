type LocalizedFields = {
  stem: string;
  options: Readonly<Record<string, string>>;
  explanation: string;
};

export const GEO_VEG_NATIVE_REVIEW_V1: Readonly<Record<string, Record<"hi" | "pa", LocalizedFields>>> = {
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
};
