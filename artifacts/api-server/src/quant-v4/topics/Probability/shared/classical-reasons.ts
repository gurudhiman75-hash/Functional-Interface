// Keep the reason separate from the calculation so each language uses the same working.
export const classicalReasons = {
  direct: [
    "Each item has the same chance, so the fraction that match gives the probability.",
    "हर वस्तु के चुने जाने की संभावना समान है। इसलिए शर्त पूरी करने वाली वस्तुओं का अंश ही प्रायिकता है।",
    "ਹਰ ਵਸਤੂ ਦੇ ਚੁਣੇ ਜਾਣ ਦੀ ਸੰਭਾਵਨਾ ਬਰਾਬਰ ਹੈ। ਇਸ ਲਈ ਸ਼ਰਤ ਪੂਰੀ ਕਰਨ ਵਾਲੀਆਂ ਵਸਤੂਆਂ ਦਾ ਹਿੱਸਾ ਹੀ ਸੰਭਾਵਨਾ ਹੈ।",
  ],
  colour: [
    "Any colour can be drawn, so the denominator includes all three colours.",
    "किसी भी रंग की वस्तु निकल सकती है, इसलिए हर में तीनों रंगों की कुल संख्या आएगी।",
    "ਕਿਸੇ ਵੀ ਰੰਗ ਦੀ ਵਸਤੂ ਨਿਕਲ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਹਰ ਵਿੱਚ ਤਿੰਨਾਂ ਰੰਗਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਆਵੇਗੀ।",
  ],
  certain: [
    "Every outcome is favourable, so the event is certain.",
    "हर परिणाम अनुकूल है, इसलिए घटना निश्चित है।",
    "ਹਰ ਪਰਿਣਾਮ ਅਨੁਕੂਲ ਹੈ, ਇਸ ਲਈ ਘਟਨਾ ਨਿਸ਼ਚਿਤ ਹੈ।",
  ],
  impossible: [
    "No outcome is favourable, so the event is impossible.",
    "कोई भी परिणाम अनुकूल नहीं है, इसलिए घटना असंभव है।",
    "ਕੋਈ ਵੀ ਪਰਿਣਾਮ ਅਨੁਕੂਲ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਘਟਨਾ ਅਸੰਭਵ ਹੈ।",
  ],
  possible: [
    "Only some integers qualify, so the event is possible but not certain.",
    "केवल कुछ पूर्णांक शर्त पूरी करते हैं, इसलिए घटना संभव है पर निश्चित नहीं।",
    "ਸਿਰਫ਼ ਕੁਝ ਪੂਰਨ ਅੰਕ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ਘਟਨਾ ਸੰਭਵ ਹੈ ਪਰ ਨਿਸ਼ਚਿਤ ਨਹੀਂ।",
  ],
  denominator: [
    "The denominator tells us how many equal parts make up the whole group.",
    "हर बताता है कि पूरा समूह कितने बराबर भागों में बँटा है।",
    "ਹਰ ਦੱਸਦਾ ਹੈ ਕਿ ਪੂਰਾ ਸਮੂਹ ਕਿੰਨੇ ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡਿਆ ਹੈ।",
  ],
  numerator: [
    "The numerator tells us how many of those parts are favourable.",
    "अंश बताता है कि इनमें से कितने भाग अनुकूल हैं।",
    "ਅੰਸ਼ ਦੱਸਦਾ ਹੈ ਕਿ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਹਿੱਸੇ ਅਨੁਕੂਲ ਹਨ।",
  ],
  losing: [
    "The denominator counts all parts and the numerator counts the winning parts. The rest are losing parts.",
    "हर में सभी भाग हैं और अंश में इनाम वाले भाग हैं। बाकी भाग बिना इनाम वाले टिकटों के हैं।",
    "ਹਰ ਵਿੱਚ ਸਾਰੇ ਹਿੱਸੇ ਹਨ ਅਤੇ ਅੰਸ਼ ਵਿੱਚ ਇਨਾਮ ਵਾਲੇ ਹਿੱਸੇ ਹਨ। ਬਾਕੀ ਹਿੱਸੇ ਬਿਨਾਂ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਦੇ ਹਨ।",
  ],
  undo: [
    "This count includes the added winners. Subtract them to recover the original count.",
    "इस गिनती में जोड़े गए इनाम वाले टिकट भी हैं। शुरू की संख्या निकालने के लिए इन्हें घटाएँ।",
    "ਇਸ ਗਿਣਤੀ ਵਿੱਚ ਜੋੜੀਆਂ ਗਈਆਂ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਵੀ ਹਨ। ਸ਼ੁਰੂ ਦੀ ਗਿਣਤੀ ਕੱਢਣ ਲਈ ਇਨ੍ਹਾਂ ਨੂੰ ਘਟਾਓ।",
  ],
} as const;

export function explainClassical(reason: keyof typeof classicalReasons, calculation: string): string {
  return classicalReasons[reason][0] + " " + calculation;
}
