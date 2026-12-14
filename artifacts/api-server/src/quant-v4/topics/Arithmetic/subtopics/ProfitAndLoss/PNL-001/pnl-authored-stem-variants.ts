// Authored, exam-style variants for dynamic review candidates only.
// Canonical frozen editorial libraries and solver/explanation authority are unchanged.
export type AuthoredStemLanguage = "en" | "hi" | "pa";
const STEMS: Record<string, Record<AuthoredStemLanguage, readonly [string, string]>> = {
  "PNL-QL-001": {
    "en": [
      "A trader pays ₹{costPrice} for a ceiling fan and sells it at ₹{sellingPrice}. Find his profit in rupees.",
      "A dealer bought a microwave oven for ₹{costPrice} and later sold it for ₹{sellingPrice}. How much profit did he make on the sale?"
    ],
    "hi": [
      "एक व्यापारी सीलिंग फैन के लिए ₹{costPrice} देता है और उसे ₹{sellingPrice} में बेच देता है। उसका लाभ कितने रुपये है?",
      "एक विक्रेता माइक्रोवेव ओवन ₹{costPrice} में खरीदता है और बाद में ₹{sellingPrice} में बेच देता है। इस बिक्री में उसे कितना लाभ हुआ?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਸੀਲਿੰਗ ਫੈਨ ਲਈ ₹{costPrice} ਦਿੰਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ। ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਕਿੰਨੇ ਰੁਪਏ ਹੈ?",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਮਾਈਕ੍ਰੋਵੇਵ ਓਵਨ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ। ਇਸ ਵਿਕਰੀ ਵਿੱਚ ਉਸ ਨੂੰ ਕਿੰਨਾ ਮੁਨਾਫ਼ਾ ਹੋਇਆ?"
    ]
  },
  "PNL-QL-005": {
    "en": [
      "A ceiling fan costs a trader ₹{costPrice}. If he sells it at a profit of {profitPercent}%, find the selling price.",
      "A dealer purchased a microwave oven at ₹{costPrice}. He sells it at a profit of {profitPercent}%. What is the selling price?"
    ],
    "hi": [
      "एक व्यापारी की सीलिंग फैन की लागत ₹{costPrice} है। यदि वह इसे {profitPercent}% लाभ पर बेचे, तो विक्रय मूल्य ज्ञात कीजिए।",
      "एक विक्रेता माइक्रोवेव ओवन ₹{costPrice} में खरीदता है। वह इसे {profitPercent}% लाभ पर बेचता है। विक्रय मूल्य क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਦੀ ਸੀਲਿੰਗ ਫੈਨ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਜੇ ਉਹ ਇਸ ਨੂੰ {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚੇ, ਤਾਂ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਮਾਈਕ੍ਰੋਵੇਵ ਓਵਨ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਇਸ ਨੂੰ {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-049": {
    "en": [
      "The cost price of a water purifier is ₹{costPrice} and its marked price is ₹{markedPrice}. Find the discount percentage at which the seller makes {targetRatePercent}% {targetDirection}.",
      "A shopkeeper buys a geyser at ₹{costPrice} and marks it ₹{markedPrice}. By allowing what discount will he get exactly {targetRatePercent}% {targetDirection}?"
    ],
    "hi": [
      "एक वॉटर प्यूरीफ़ायर का क्रय मूल्य ₹{costPrice} और अंकित मूल्य ₹{markedPrice} है। वह छूट प्रतिशत ज्ञात कीजिए जिस पर विक्रेता को {targetRatePercent}% {targetDirection} हो।",
      "एक दुकानदार एक गीज़र ₹{costPrice} में खरीदकर उस पर ₹{markedPrice} अंकित करता है। कितनी छूट देने पर उसे ठीक {targetRatePercent}% {targetDirection} होगा?"
    ],
    "pa": [
      "ਇੱਕ ਵਾਟਰ ਪਿਊਰੀਫ਼ਾਇਰ ਦਾ ਲਾਗਤ ਮੁੱਲ ₹{costPrice} ਅਤੇ ਅੰਕਿਤ ਮੁੱਲ ₹{markedPrice} ਹੈ। ਉਹ ਛੂਟ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ ਜਿਸ 'ਤੇ ਵਿਕਰੇਤਾ ਨੂੰ {targetRatePercent}% {targetDirection} ਹੋਵੇ।",
      "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਗੀਜ਼ਰ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ਉਸ ਉੱਤੇ ₹{markedPrice} ਲਿਖਦਾ ਹੈ। ਕਿੰਨੀ ਛੂਟ ਦੇਣ 'ਤੇ ਉਸ ਨੂੰ ਠੀਕ {targetRatePercent}% {targetDirection} ਹੋਵੇਗਾ?"
    ]
  },
  "PNL-QL-050": {
    "en": [
      "A trader pays ₹{costPrice} for an article. He plans to give {discountPercent}% discount and still make {targetRatePercent}% {targetDirection}. What markup percentage must he put on the cost price?",
      "The cost price of an item is ₹{costPrice}. The seller will allow {discountPercent}% off the marked price and wants {targetRatePercent}% {targetDirection} on cost. Find the required markup percentage."
    ],
    "hi": [
      "एक व्यापारी एक वस्तु के लिए ₹{costPrice} देता है। वह {discountPercent}% छूट देकर भी {targetRatePercent}% {targetDirection} कमाना चाहता है। उसे लागत पर कितने प्रतिशत अधिक मूल्य अंकित करना होगा?",
      "एक चीज़ का क्रय मूल्य ₹{costPrice} है। विक्रेता अंकित मूल्य पर {discountPercent}% छूट देगा और लागत पर {targetRatePercent}% {targetDirection} चाहता है। आवश्यक अंकन प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਇੱਕ ਵਸਤੂ ਲਈ ₹{costPrice} ਦਿੰਦਾ ਹੈ। ਉਹ {discountPercent}% ਛੂਟ ਦੇ ਕੇ ਵੀ {targetRatePercent}% {targetDirection} ਕਮਾਉਣਾ ਚਾਹੁੰਦਾ ਹੈ। ਉਸ ਨੂੰ ਲਾਗਤ ਉੱਤੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਮੁੱਲ ਲਿਖਣਾ ਪਵੇਗਾ?",
      "ਇੱਕ ਚੀਜ਼ ਦਾ ਲਾਗਤ ਮੁੱਲ ₹{costPrice} ਹੈ। ਵਿਕਰੇਤਾ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ {discountPercent}% ਛੂਟ ਦੇਵੇਗਾ ਅਤੇ ਲਾਗਤ 'ਤੇ {targetRatePercent}% {targetDirection} ਚਾਹੁੰਦਾ ਹੈ। ਲੋੜੀਂਦਾ ਅੰਕਨ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-066": {
    "en": [
      "A shop pays ₹{costPrice} for a trolley bag. The price tag is {markupPercent}% more than the cost, and a {discountPercent}% discount is given on the tag price. What is the profit or loss percentage on the sale?",
      "A travel bag bought for ₹{costPrice} is marked {markupPercent}% above cost and then sold at {discountPercent}% off the marked price. Find the resulting profit or loss percentage."
    ],
    "hi": [
      "एक दुकान एक ट्रॉली बैग के लिए ₹{costPrice} देती है। टैग मूल्य लागत से {markupPercent}% अधिक है और टैग मूल्य पर {discountPercent}% छूट दी जाती है। बिक्री पर लाभ या हानि प्रतिशत कितना है?",
      "₹{costPrice} में खरीदा गया एक ट्रैवल बैग लागत से {markupPercent}% अधिक अंकित किया जाता है और फिर अंकित मूल्य पर {discountPercent}% छूट देकर बेचा जाता है। परिणामी लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨ ਇੱਕ ਟਰਾਲੀ ਬੈਗ ਲਈ ₹{costPrice} ਦਿੰਦੀ ਹੈ। ਟੈਗ ਮੁੱਲ ਲਾਗਤ ਤੋਂ {markupPercent}% ਵੱਧ ਹੈ ਅਤੇ ਟੈਗ ਮੁੱਲ 'ਤੇ {discountPercent}% ਛੂਟ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਵਿਕਰੀ 'ਤੇ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "₹{costPrice} ਵਿੱਚ ਖਰੀਦਿਆ ਇੱਕ ਟ੍ਰੈਵਲ ਬੈਗ ਲਾਗਤ ਤੋਂ {markupPercent}% ਵੱਧ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਫਿਰ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ {discountPercent}% ਛੂਟ ਦੇ ਕੇ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ। ਨਤੀਜੇ ਵਜੋਂ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-037": {
    "en": [
      "The tag on a woollen coat shows ₹{markedPrice}, and a customer is given {discountPercent}% off. How much does the customer pay?",
      "A shop sells a sweater marked at ₹{markedPrice} at {discountPercent}% discount. Find the selling price."
    ],
    "hi": [
      "एक ऊनी कोट के टैग पर ₹{markedPrice} लिखा है और ग्राहक को {discountPercent}% की छूट मिलती है। ग्राहक कितना भुगतान करता है?",
      "एक दुकान ₹{markedPrice} अंकित मूल्य वाला एक स्वेटर {discountPercent}% छूट पर बेचती है। विक्रय मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਊਨੀ ਕੋਟ ਦੇ ਟੈਗ ਉੱਤੇ ₹{markedPrice} ਲਿਖਿਆ ਹੈ ਅਤੇ ਗਾਹਕ ਨੂੰ {discountPercent}% ਦੀ ਛੂਟ ਮਿਲਦੀ ਹੈ। ਗਾਹਕ ਕਿੰਨਾ ਭੁਗਤਾਨ ਕਰਦਾ ਹੈ?",
      "ਇੱਕ ਦੁਕਾਨ ₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲਾ ਇੱਕ ਸਵੈਟਰ {discountPercent}% ਛੂਟ 'ਤੇ ਵੇਚਦੀ ਹੈ। ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-038": {
    "en": [
      "The listed price of a laptop bag is ₹{markedPrice}, but the customer actually pays ₹{sellingPrice}. Find the discount percentage.",
      "A shopkeeper reduces the price of a fitness band from ₹{markedPrice} to ₹{sellingPrice}. What percentage discount does he allow?"
    ],
    "hi": [
      "एक लैपटॉप बैग का सूची मूल्य ₹{markedPrice} है, पर ग्राहक वास्तव में ₹{sellingPrice} देता है। छूट प्रतिशत ज्ञात कीजिए।",
      "एक दुकानदार एक फ़िटनेस बैंड का मूल्य ₹{markedPrice} से घटाकर ₹{sellingPrice} कर देता है। वह कितने प्रतिशत छूट देता है?"
    ],
    "pa": [
      "ਇੱਕ ਲੈਪਟਾਪ ਬੈਗ ਦਾ ਸੂਚੀ ਮੁੱਲ ₹{markedPrice} ਹੈ, ਪਰ ਗਾਹਕ ਅਸਲ ਵਿੱਚ ₹{sellingPrice} ਦਿੰਦਾ ਹੈ। ਛੂਟ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਫ਼ਿਟਨੈੱਸ ਬੈਂਡ ਦਾ ਮੁੱਲ ₹{markedPrice} ਤੋਂ ਘਟਾ ਕੇ ₹{sellingPrice} ਕਰ ਦਿੰਦਾ ਹੈ। ਉਹ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਛੂਟ ਦਿੰਦਾ ਹੈ?"
    ]
  },
  "PNL-QL-002": {
    "en": [
      "A trader pays ₹{costPrice} for a steel almirah and sells it at ₹{sellingPrice}. Find his loss in rupees.",
      "A dealer bought a dining table for ₹{costPrice} and later sold it for ₹{sellingPrice}. How much loss did he bear on the sale?"
    ],
    "hi": [
      "एक व्यापारी स्टील की अलमारी के लिए ₹{costPrice} देता है और उसे ₹{sellingPrice} में बेच देता है। उसकी हानि कितने रुपये है?",
      "एक विक्रेता डाइनिंग टेबल ₹{costPrice} में खरीदता है और बाद में ₹{sellingPrice} में बेच देता है। इस बिक्री में उसे कितनी हानि हुई?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਸਟੀਲ ਦੀ ਅਲਮਾਰੀ ਲਈ ₹{costPrice} ਦਿੰਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ। ਉਸ ਦਾ ਘਾਟਾ ਕਿੰਨੇ ਰੁਪਏ ਹੈ?",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਡਾਈਨਿੰਗ ਟੇਬਲ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ। ਇਸ ਵਿਕਰੀ ਵਿੱਚ ਉਸ ਨੂੰ ਕਿੰਨਾ ਘਾਟਾ ਹੋਈ?"
    ]
  },
  "PNL-QL-006": {
    "en": [
      "A flour mill costs a trader ₹{costPrice}. If he sells it at a loss of {lossPercent}%, find the selling price.",
      "A dealer purchased a generator at ₹{costPrice}. He sells it at a loss of {lossPercent}%. What is the selling price?"
    ],
    "hi": [
      "एक व्यापारी की आटा चक्की की लागत ₹{costPrice} है। यदि वह इसे {lossPercent}% हानि पर बेचे, तो विक्रय मूल्य ज्ञात कीजिए।",
      "एक विक्रेता जनरेटर ₹{costPrice} में खरीदता है। वह इसे {lossPercent}% हानि पर बेचता है। विक्रय मूल्य क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਦੀ ਆਟਾ ਚੱਕੀ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਜੇ ਉਹ ਇਸ ਨੂੰ {lossPercent}% ਘਾਟੇ 'ਤੇ ਵੇਚੇ, ਤਾਂ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਜਨਰੇਟਰ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਇਸ ਨੂੰ {lossPercent}% ਘਾਟੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-039": {
    "en": [
      "A customer pays ₹{sellingPrice} for a dining table after getting {discountPercent}% off the listed price. What was the listed price?",
      "After a {discountPercent}% discount, a shopkeeper sells a computer table for ₹{sellingPrice}. What price was marked on it?"
    ],
    "hi": [
      "एक ग्राहक सूची मूल्य पर {discountPercent}% की छूट पाकर एक डाइनिंग टेबल के लिए ₹{sellingPrice} देता है। सूची मूल्य कितना था?",
      "{discountPercent}% छूट देने के बाद एक दुकानदार एक कंप्यूटर टेबल ₹{sellingPrice} में बेचता है। उस पर कितना मूल्य अंकित था?"
    ],
    "pa": [
      "ਇੱਕ ਗਾਹਕ ਸੂਚੀ ਮੁੱਲ 'ਤੇ {discountPercent}% ਦੀ ਛੂਟ ਲੈ ਕੇ ਇੱਕ ਡਾਈਨਿੰਗ ਟੇਬਲ ਲਈ ₹{sellingPrice} ਦਿੰਦਾ ਹੈ। ਸੂਚੀ ਮੁੱਲ ਕਿੰਨਾ ਸੀ?",
      "{discountPercent}% ਛੂਟ ਦੇਣ ਤੋਂ ਬਾਅਦ ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਕੰਪਿਊਟਰ ਟੇਬਲ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ। ਉਸ ਉੱਤੇ ਕਿੰਨਾ ਮੁੱਲ ਲਿਖਿਆ ਸੀ?"
    ]
  },
  "PNL-QL-040": {
    "en": [
      "A shop first allows {firstDiscountPercent}% off and then another {secondDiscountPercent}% off on an induction cooktop marked at ₹{markedPrice}. What is the price after both discounts?",
      "Two successive discounts of {firstDiscountPercent}% and {secondDiscountPercent}% are given on a ceiling fan marked at ₹{markedPrice}. What is the final price paid?"
    ],
    "hi": [
      "एक दुकान ₹{markedPrice} अंकित मूल्य वाले एक इंडक्शन कुकटॉप पर पहले {firstDiscountPercent}% और फिर {secondDiscountPercent}% की छूट देती है। दोनों छूटों के बाद मूल्य कितना होगा?",
      "₹{markedPrice} अंकित मूल्य वाले एक सीलिंग फैन पर {firstDiscountPercent}% और {secondDiscountPercent}% की दो क्रमिक छूटें दी जाती हैं। ग्राहक अंत में कितना देता है?"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨ ₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਇੰਡਕਸ਼ਨ ਕੁੱਕਟੌਪ ਉੱਤੇ ਪਹਿਲਾਂ {firstDiscountPercent}% ਅਤੇ ਫਿਰ {secondDiscountPercent}% ਦੀ ਛੂਟ ਦਿੰਦੀ ਹੈ। ਦੋਵੇਂ ਛੂਟਾਂ ਤੋਂ ਬਾਅਦ ਮੁੱਲ ਕਿੰਨਾ ਹੋਵੇਗਾ?",
      "₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਸੀਲਿੰਗ ਫੈਨ ਉੱਤੇ {firstDiscountPercent}% ਅਤੇ {secondDiscountPercent}% ਦੀਆਂ ਦੋ ਲਗਾਤਾਰ ਛੂਟਾਂ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਗਾਹਕ ਅੰਤ ਵਿੱਚ ਕਿੰਨਾ ਦਿੰਦਾ ਹੈ?"
    ]
  },
  "PNL-QL-075": {
    "en": [
      "A seller buys {totalQuantity} ceramic sets at ₹{unitCostPrice} each. {damagedQuantity} damaged sets fetch ₹{damagedRecoveryPerUnit} each. To earn an overall {targetRatePercent}% {targetDirection}, at what price should each good set be sold?",
      "Out of {totalQuantity} ceramic sets costing ₹{unitCostPrice} each, {damagedQuantity} are damaged and sold for ₹{damagedRecoveryPerUnit} each. Find the selling price of each undamaged set needed for {targetRatePercent}% overall {targetDirection}."
    ],
    "hi": [
      "एक विक्रेता {totalQuantity} सिरेमिक सेट ₹{unitCostPrice} प्रति सेट की दर से खरीदता है। {damagedQuantity} खराब सेट ₹{damagedRecoveryPerUnit} प्रति सेट मिलते हैं। कुल {targetRatePercent}% {targetDirection} के लिए प्रत्येक सही सेट का विक्रय मूल्य ज्ञात कीजिए।",
      "{totalQuantity} सिरेमिक सेटों का क्रय मूल्य ₹{unitCostPrice} प्रति सेट है। इनमें से {damagedQuantity} खराब सेट ₹{damagedRecoveryPerUnit} प्रति सेट बिकते हैं। कुल {targetRatePercent}% {targetDirection} के लिए शेष प्रत्येक सेट किस मूल्य पर बेचना चाहिए?"
    ],
    "pa": [
      "ਇੱਕ ਵਿਕਰੇਤਾ {totalQuantity} ਸਿਰੈਮਿਕ ਸੈੱਟ ₹{unitCostPrice} ਪ੍ਰਤੀ ਸੈੱਟ ਖਰੀਦਦਾ ਹੈ। {damagedQuantity} ਖਰਾਬ ਸੈੱਟ ₹{damagedRecoveryPerUnit} ਪ੍ਰਤੀ ਸੈੱਟ ਵੇਚੇ ਜਾਂਦੇ ਹਨ। ਕੁੱਲ {targetRatePercent}% {targetDirection} ਲਈ ਹਰ ਠੀਕ ਸੈੱਟ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "{totalQuantity} ਸਿਰੈਮਿਕ ਸੈੱਟਾਂ ਦਾ ਖਰੀਦ ਮੁੱਲ ₹{unitCostPrice} ਪ੍ਰਤੀ ਸੈੱਟ ਹੈ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ {damagedQuantity} ਖਰਾਬ ਸੈੱਟ ₹{damagedRecoveryPerUnit} ਪ੍ਰਤੀ ਸੈੱਟ ਵੇਚੇ ਜਾਂਦੇ ਹਨ। ਕੁੱਲ {targetRatePercent}% {targetDirection} ਲਈ ਬਾਕੀ ਹਰ ਸੈੱਟ ਕਿਸ ਕੀਮਤ 'ਤੇ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
    ]
  },
  "PNL-QL-082": {
    "en": [
      "A merchant buys {totalQuantity} crates at ₹{unitCostPrice} each. {goodQuantity} good crates are sold at ₹{goodUnitSellingPrice} each and {spoiledQuantity} are spoiled. What recovery per spoiled crate is needed for {targetRatePercent}% overall {targetDirection}?",
      "Of {totalQuantity} crates costing ₹{unitCostPrice} each, {goodQuantity} are sold for ₹{goodUnitSellingPrice} each and {spoiledQuantity} are spoiled. Find the amount to be recovered from each spoiled crate to obtain {targetRatePercent}% overall {targetDirection}."
    ],
    "hi": [
      "एक व्यापारी {totalQuantity} क्रेट ₹{unitCostPrice} प्रति क्रेट खरीदता है। {goodQuantity} अच्छे क्रेट ₹{goodUnitSellingPrice} प्रति क्रेट बिकते हैं और {spoiledQuantity} खराब हो जाते हैं। कुल {targetRatePercent}% {targetDirection} के लिए प्रत्येक खराब क्रेट से कितनी राशि वसूलनी चाहिए?",
      "{totalQuantity} क्रेटों का क्रय मूल्य ₹{unitCostPrice} प्रति क्रेट है। {goodQuantity} क्रेट ₹{goodUnitSellingPrice} प्रति क्रेट बिकते हैं और {spoiledQuantity} खराब हैं। कुल {targetRatePercent}% {targetDirection} पाने के लिए प्रत्येक खराब क्रेट से आवश्यक वसूली ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ {totalQuantity} ਕਰੇਟ ₹{unitCostPrice} ਪ੍ਰਤੀ ਕਰੇਟ ਖਰੀਦਦਾ ਹੈ। {goodQuantity} ਚੰਗੇ ਕਰੇਟ ₹{goodUnitSellingPrice} ਪ੍ਰਤੀ ਕਰੇਟ ਵੇਚੇ ਜਾਂਦੇ ਹਨ ਅਤੇ {spoiledQuantity} ਖਰਾਬ ਹੋ ਜਾਂਦੇ ਹਨ। ਕੁੱਲ {targetRatePercent}% {targetDirection} ਲਈ ਹਰ ਖਰਾਬ ਕਰੇਟ ਤੋਂ ਕਿੰਨੀ ਵਸੂਲੀ ਲੋੜੀਂਦੀ ਹੈ?",
      "{totalQuantity} ਕਰੇਟਾਂ ਦਾ ਖਰੀਦ ਮੁੱਲ ₹{unitCostPrice} ਪ੍ਰਤੀ ਕਰੇਟ ਹੈ। {goodQuantity} ਕਰੇਟ ₹{goodUnitSellingPrice} ਪ੍ਰਤੀ ਕਰੇਟ ਵੇਚੇ ਜਾਂਦੇ ਹਨ ਅਤੇ {spoiledQuantity} ਖਰਾਬ ਹਨ। ਕੁੱਲ {targetRatePercent}% {targetDirection} ਹਾਸਲ ਕਰਨ ਲਈ ਹਰ ਖਰਾਬ ਕਰੇਟ ਤੋਂ ਲੋੜੀਂਦੀ ਵਸੂਲੀ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-083": {
    "en": [
      "Two articles are sold for the same price. One gives {ratePercent}% profit and the other {ratePercent}% loss. Find the overall loss percentage.",
      "A seller sells two items at an equal selling price. The profit on one and loss on the other are both {ratePercent}%. What is the net loss percentage?"
    ],
    "hi": [
      "दो वस्तुएँ समान विक्रय मूल्य पर बेची जाती हैं। एक पर {ratePercent}% लाभ और दूसरी पर {ratePercent}% हानि होती है। कुल हानि प्रतिशत ज्ञात कीजिए।",
      "एक विक्रेता दो वस्तुएँ समान मूल्य पर बेचता है। एक पर {ratePercent}% लाभ और दूसरी पर उतनी ही प्रतिशत हानि है। शुद्ध हानि प्रतिशत क्या होगा?"
    ],
    "pa": [
      "ਦੋ ਵਸਤਾਂ ਇੱਕੋ ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ਵੇਚੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਇੱਕ 'ਤੇ {ratePercent}% ਮੁਨਾਫ਼ਾ ਅਤੇ ਦੂਜੀ 'ਤੇ {ratePercent}% ਘਾਟਾ ਹੁੰਦਾ ਹੈ। ਕੁੱਲ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਦੋ ਵਸਤਾਂ ਇੱਕੋ ਕੀਮਤ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਇੱਕ 'ਤੇ {ratePercent}% ਮੁਨਾਫ਼ਾ ਅਤੇ ਦੂਜੀ 'ਤੇ ਉਤਨਾ ਹੀ ਪ੍ਰਤੀਸ਼ਤ ਘਾਟਾ ਹੈ। ਸ਼ੁੱਧ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?"
    ]
  },
  "PNL-QL-084": {
    "en": [
      "Two items have the same selling price. The first is sold at {knownRatePercent}% {knownDirection}. What {unknownDirection} percentage on the second will make the combined result {targetRatePercent}% {targetDirection}?",
      "Two electronic items are sold for equal amounts. One sale gives {knownRatePercent}% {knownDirection}. Determine the required {unknownDirection} rate on the other item so that the overall result is {targetRatePercent}% {targetDirection}."
    ],
    "hi": [
      "दो वस्तुओं का विक्रय मूल्य समान है। पहली वस्तु पर {knownRatePercent}% {knownDirection} है। कुल परिणाम {targetRatePercent}% {targetDirection} करने के लिए दूसरी वस्तु पर कितनी {unknownDirection} दर चाहिए?",
      "दो इलेक्ट्रॉनिक वस्तुएँ समान राशि में बेची जाती हैं। पहली पर {knownRatePercent}% {knownDirection} है। कुल {targetRatePercent}% {targetDirection} के लिए दूसरी वस्तु पर आवश्यक {unknownDirection} प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਦੋ ਵਸਤਾਂ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਇੱਕੋ ਹੈ। ਪਹਿਲੀ ਵਸਤ 'ਤੇ {knownRatePercent}% {knownDirection} ਹੈ। ਕੁੱਲ ਨਤੀਜਾ {targetRatePercent}% {targetDirection} ਬਣਾਉਣ ਲਈ ਦੂਜੀ ਵਸਤ 'ਤੇ ਕਿੰਨੀ {unknownDirection} ਦਰ ਚਾਹੀਦੀ ਹੈ?",
      "ਦੋ ਇਲੈਕਟ੍ਰਾਨਿਕ ਵਸਤਾਂ ਇੱਕੋ ਰਕਮ ਵਿੱਚ ਵੇਚੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਪਹਿਲੀ 'ਤੇ {knownRatePercent}% {knownDirection} ਹੈ। ਕੁੱਲ {targetRatePercent}% {targetDirection} ਲਈ ਦੂਜੀ ਵਸਤ 'ਤੇ ਲੋੜੀਂਦਾ {unknownDirection} ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-094": {
    "en": [
      "A distributor buys {totalQuantity} packs at ₹{unitCostPrice} each. {goodQuantity} good packs sell for ₹{goodUnitSellingPrice} each and {spoiledQuantity} packs are spoiled. Find the minimum recovery per spoiled pack to avoid an overall loss.",
      "Of {totalQuantity} packs bought at ₹{unitCostPrice} each, {goodQuantity} are sold at ₹{goodUnitSellingPrice} each while {spoiledQuantity} cannot be sold normally. What minimum amount per spoiled pack will make the transaction break even?"
    ],
    "hi": [
      "एक वितरक {totalQuantity} पैक ₹{unitCostPrice} प्रति पैक खरीदता है। {goodQuantity} अच्छे पैक ₹{goodUnitSellingPrice} प्रति पैक बिकते हैं और {spoiledQuantity} खराब हो जाते हैं। कुल हानि से बचने के लिए प्रत्येक खराब पैक से न्यूनतम कितनी वसूली चाहिए?",
      "{totalQuantity} पैक ₹{unitCostPrice} प्रति पैक खरीदे गए। {goodQuantity} पैक ₹{goodUnitSellingPrice} प्रति पैक बिकते हैं और {spoiledQuantity} सामान्य रूप से नहीं बिक सकते। लेन-देन को बराबरी पर लाने के लिए प्रत्येक खराब पैक से न्यूनतम कितनी राशि चाहिए?"
    ],
    "pa": [
      "ਇੱਕ ਵੰਡਕਾਰ {totalQuantity} ਪੈਕ ₹{unitCostPrice} ਪ੍ਰਤੀ ਪੈਕ ਖਰੀਦਦਾ ਹੈ। {goodQuantity} ਚੰਗੇ ਪੈਕ ₹{goodUnitSellingPrice} ਪ੍ਰਤੀ ਪੈਕ ਵੇਚੇ ਜਾਂਦੇ ਹਨ ਅਤੇ {spoiledQuantity} ਖਰਾਬ ਹੋ ਜਾਂਦੇ ਹਨ। ਕੁੱਲ ਘਾਟੇ ਤੋਂ ਬਚਣ ਲਈ ਹਰ ਖਰਾਬ ਪੈਕ ਤੋਂ ਘੱਟੋ-ਘੱਟ ਕਿੰਨੀ ਵਸੂਲੀ ਚਾਹੀਦੀ ਹੈ?",
      "{totalQuantity} ਪੈਕ ₹{unitCostPrice} ਪ੍ਰਤੀ ਪੈਕ ਖਰੀਦੇ ਗਏ। {goodQuantity} ਪੈਕ ₹{goodUnitSellingPrice} ਪ੍ਰਤੀ ਪੈਕ ਵੇਚੇ ਜਾਂਦੇ ਹਨ ਅਤੇ {spoiledQuantity} ਆਮ ਤੌਰ 'ਤੇ ਨਹੀਂ ਵੇਚੇ ਜਾ ਸਕਦੇ। ਲੈਣ-ਦੇਣ ਨੂੰ ਬਰਾਬਰੀ 'ਤੇ ਲਿਆਉਣ ਲਈ ਹਰ ਖਰਾਬ ਪੈਕ ਤੋਂ ਘੱਟੋ-ਘੱਟ ਕਿੰਨੀ ਰਕਮ ਚਾਹੀਦੀ ਹੈ?"
    ]
  },
  "PNL-QL-072": {
    "en": [
      "Two fruit crates are sold for ₹{commonSellingPrice} each. The first sale gives {firstRatePercent}% {firstDirection} and the second {secondRatePercent}% {secondDirection}. Find the combined profit or loss percentage.",
      "A merchant sells two crates at the same selling price of ₹{commonSellingPrice}. Their individual results are {firstRatePercent}% {firstDirection} and {secondRatePercent}% {secondDirection}. What is the overall percentage result?"
    ],
    "hi": [
      "दो फल-क्रेट ₹{commonSellingPrice} प्रति क्रेट की समान कीमत पर बेचे जाते हैं। पहली बिक्री में {firstRatePercent}% {firstDirection} और दूसरी में {secondRatePercent}% {secondDirection} है। कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "एक व्यापारी दो क्रेट ₹{commonSellingPrice} की समान विक्रय कीमत पर बेचता है। अलग-अलग परिणाम {firstRatePercent}% {firstDirection} और {secondRatePercent}% {secondDirection} हैं। कुल प्रतिशत परिणाम क्या है?"
    ],
    "pa": [
      "ਦੋ ਫਲਾਂ ਦੇ ਕਰੇਟ ₹{commonSellingPrice} ਪ੍ਰਤੀ ਕਰੇਟ ਇੱਕੋ ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ਵੇਚੇ ਜਾਂਦੇ ਹਨ। ਪਹਿਲੀ ਵਿਕਰੀ ਵਿੱਚ {firstRatePercent}% {firstDirection} ਅਤੇ ਦੂਜੀ ਵਿੱਚ {secondRatePercent}% {secondDirection} ਹੈ। ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਵਪਾਰੀ ਦੋ ਕਰੇਟ ₹{commonSellingPrice} ਦੇ ਇੱਕੋ ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਵੱਖ-ਵੱਖ ਨਤੀਜੇ {firstRatePercent}% {firstDirection} ਅਤੇ {secondRatePercent}% {secondDirection} ਹਨ। ਕੁੱਲ ਪ੍ਰਤੀਸ਼ਤ ਨਤੀਜਾ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-073": {
    "en": [
      "Two machines are bought for ₹{commonCostPrice} each. One is sold at {firstRatePercent}% {firstDirection} and the other at {secondRatePercent}% {secondDirection}. Find the overall profit or loss percentage.",
      "An equipment dealer pays the same cost, ₹{commonCostPrice}, for each of two machines. Their sale results are {firstRatePercent}% {firstDirection} and {secondRatePercent}% {secondDirection}. Determine the combined percentage result."
    ],
    "hi": [
      "दो मशीनें ₹{commonCostPrice} प्रति मशीन की समान लागत पर खरीदी जाती हैं। एक पर {firstRatePercent}% {firstDirection} और दूसरी पर {secondRatePercent}% {secondDirection} होता है। कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "एक उपकरण व्यापारी दो मशीनों के लिए समान क्रय मूल्य ₹{commonCostPrice} देता है। बिक्री परिणाम {firstRatePercent}% {firstDirection} और {secondRatePercent}% {secondDirection} हैं। संयुक्त प्रतिशत परिणाम ज्ञात कीजिए।"
    ],
    "pa": [
      "ਦੋ ਮਸ਼ੀਨਾਂ ₹{commonCostPrice} ਪ੍ਰਤੀ ਮਸ਼ੀਨ ਇੱਕੋ ਲਾਗਤ 'ਤੇ ਖਰੀਦੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਇੱਕ 'ਤੇ {firstRatePercent}% {firstDirection} ਅਤੇ ਦੂਜੀ 'ਤੇ {secondRatePercent}% {secondDirection} ਹੁੰਦਾ ਹੈ। ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਉਪਕਰਣ ਵਪਾਰੀ ਦੋ ਮਸ਼ੀਨਾਂ ਲਈ ਇੱਕੋ ਖਰੀਦ ਮੁੱਲ ₹{commonCostPrice} ਦਿੰਦਾ ਹੈ। ਵਿਕਰੀ ਨਤੀਜੇ {firstRatePercent}% {firstDirection} ਅਤੇ {secondRatePercent}% {secondDirection} ਹਨ। ਮਿਲਿਆ-ਜੁਲਿਆ ਪ੍ਰਤੀਸ਼ਤ ਨਤੀਜਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-076": {
    "en": [
      "A wholesaler pays for {paidQuantity} units at ₹{unitCostPrice} each and gets {freeQuantity} more units free. If every unit is sold for ₹{unitSellingPrice}, find the overall profit or loss percentage.",
      "Under a promotional purchase, {paidQuantity} units cost ₹{unitCostPrice} each and {freeQuantity} additional units are free. All units are later sold at ₹{unitSellingPrice} each. Determine the overall percentage result."
    ],
    "hi": [
      "एक थोक व्यापारी {paidQuantity} इकाइयों के लिए ₹{unitCostPrice} प्रति इकाई भुगतान करता है और {freeQuantity} अतिरिक्त इकाइयाँ मुफ्त मिलती हैं। सभी इकाइयाँ ₹{unitSellingPrice} प्रति इकाई बिकती हैं। कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "एक प्रचार प्रस्ताव में {paidQuantity} इकाइयाँ ₹{unitCostPrice} प्रति इकाई खरीदी जाती हैं और {freeQuantity} इकाइयाँ मुफ्त मिलती हैं। सभी इकाइयाँ ₹{unitSellingPrice} में बेची जाती हैं। कुल प्रतिशत परिणाम ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਥੋਕ ਵਪਾਰੀ {paidQuantity} ਇਕਾਈਆਂ ਲਈ ₹{unitCostPrice} ਪ੍ਰਤੀ ਇਕਾਈ ਭੁਗਤਾਨ ਕਰਦਾ ਹੈ ਅਤੇ {freeQuantity} ਹੋਰ ਇਕਾਈਆਂ ਮੁਫ਼ਤ ਮਿਲਦੀਆਂ ਹਨ। ਸਾਰੀਆਂ ਇਕਾਈਆਂ ₹{unitSellingPrice} ਪ੍ਰਤੀ ਇਕਾਈ ਵੇਚੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਪ੍ਰਚਾਰਕ ਪੇਸ਼ਕਸ਼ ਵਿੱਚ {paidQuantity} ਇਕਾਈਆਂ ₹{unitCostPrice} ਪ੍ਰਤੀ ਇਕਾਈ ਖਰੀਦੀਆਂ ਜਾਂਦੀਆਂ ਹਨ ਅਤੇ {freeQuantity} ਇਕਾਈਆਂ ਮੁਫ਼ਤ ਮਿਲਦੀਆਂ ਹਨ। ਸਾਰੀਆਂ ਇਕਾਈਆਂ ₹{unitSellingPrice} ਵਿੱਚ ਵੇਚੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਕੁੱਲ ਪ੍ਰਤੀਸ਼ਤ ਨਤੀਜਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-085": {
    "en": [
      "A stock costs ₹{totalCostPrice} in total. If it is sold at {ratePercent}% {direction}, find the total selling price.",
      "The total purchase cost of an inventory is ₹{totalCostPrice}. What total sale value corresponds to {ratePercent}% {direction}?"
    ],
    "hi": [
      "किसी स्टॉक का कुल क्रय मूल्य ₹{totalCostPrice} है। इसे {ratePercent}% {direction} पर बेचने पर कुल विक्रय मूल्य ज्ञात कीजिए।",
      "इन्वेंटरी की कुल लागत ₹{totalCostPrice} है। {ratePercent}% {direction} के लिए कुल बिक्री मूल्य क्या होगा?"
    ],
    "pa": [
      "ਕਿਸੇ ਸਟਾਕ ਦਾ ਕੁੱਲ ਖਰੀਦ ਮੁੱਲ ₹{totalCostPrice} ਹੈ। ਇਸਨੂੰ {ratePercent}% {direction} 'ਤੇ ਵੇਚਣ ਨਾਲ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਇਨਵੈਂਟਰੀ ਦੀ ਕੁੱਲ ਲਾਗਤ ₹{totalCostPrice} ਹੈ। {ratePercent}% {direction} ਲਈ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੋਵੇਗਾ?"
    ]
  },
  "PNL-QL-086": {
    "en": [
      "A stock is sold for ₹{totalSellingPrice} in total at {ratePercent}% {direction}. Find its total cost price.",
      "The total sale value of an inventory is ₹{totalSellingPrice}, representing {ratePercent}% {direction}. Determine the original total cost."
    ],
    "hi": [
      "एक स्टॉक कुल ₹{totalSellingPrice} में {ratePercent}% {direction} पर बेचा जाता है। उसका कुल क्रय मूल्य ज्ञात कीजिए।",
      "इन्वेंटरी का कुल विक्रय मूल्य ₹{totalSellingPrice} है और परिणाम {ratePercent}% {direction} है। मूल कुल लागत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਸਟਾਕ ਕੁੱਲ ₹{totalSellingPrice} ਵਿੱਚ {ratePercent}% {direction} 'ਤੇ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ। ਇਸਦਾ ਕੁੱਲ ਖਰੀਦ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਇਨਵੈਂਟਰੀ ਦਾ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ₹{totalSellingPrice} ਹੈ ਅਤੇ ਨਤੀਜਾ {ratePercent}% {direction} ਹੈ। ਮੂਲ ਕੁੱਲ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-087": {
    "en": [
      "The total cost of a stock is ₹{totalCostPrice}, while the amount recovered is {recoveredFraction} of that cost. Find the overall profit or loss percentage.",
      "A trader recovers {recoveredFraction} of the ₹{totalCostPrice} total stock cost. What is the overall percentage profit or loss?"
    ],
    "hi": [
      "स्टॉक की कुल लागत ₹{totalCostPrice} है और वसूली उस लागत का {recoveredFraction} है। कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "एक व्यापारी ₹{totalCostPrice} की कुल स्टॉक लागत का {recoveredFraction} वसूल करता है। कुल प्रतिशत लाभ या हानि क्या है?"
    ],
    "pa": [
      "ਸਟਾਕ ਦੀ ਕੁੱਲ ਲਾਗਤ ₹{totalCostPrice} ਹੈ ਅਤੇ ਵਸੂਲੀ ਉਸ ਲਾਗਤ ਦਾ {recoveredFraction} ਹੈ। ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਵਪਾਰੀ ₹{totalCostPrice} ਦੀ ਕੁੱਲ ਸਟਾਕ ਲਾਗਤ ਦਾ {recoveredFraction} ਵਸੂਲ ਕਰਦਾ ਹੈ। ਕੁੱਲ ਪ੍ਰਤੀਸ਼ਤ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-095": {
    "en": [
      "A wholesaler buys a fabric consignment for ₹{initialCostPrice}, sells it to a distributor at {firstRatePercent}% {firstDirection}, and the distributor sells it onward at {secondRatePercent}% {secondDirection}. Find the retailer's purchase price.",
      "A fabric lot costing ₹{initialCostPrice} passes through two sales: {firstRatePercent}% {firstDirection} followed by {secondRatePercent}% {secondDirection}. What does the final retailer pay?"
    ],
    "hi": [
      "एक थोक व्यापारी कपड़े की खेप ₹{initialCostPrice} में खरीदता है, उसे वितरक को {firstRatePercent}% {firstDirection} पर बेचता है और वितरक आगे {secondRatePercent}% {secondDirection} पर बेचता है। खुदरा विक्रेता द्वारा चुकाई गई कीमत ज्ञात कीजिए।",
      "₹{initialCostPrice} लागत वाली कपड़े की खेप दो बिक्री चरणों से गुजरती है: पहले {firstRatePercent}% {firstDirection}, फिर {secondRatePercent}% {secondDirection}। अंतिम खुदरा विक्रेता कितना भुगतान करेगा?"
    ],
    "pa": [
      "ਇੱਕ ਥੋਕ ਵਪਾਰੀ ਕੱਪੜੇ ਦੀ ਖੇਪ ₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ, ਇਸਨੂੰ ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਨੂੰ {firstRatePercent}% {firstDirection} 'ਤੇ ਵੇਚਦਾ ਹੈ ਅਤੇ ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਅੱਗੇ {secondRatePercent}% {secondDirection} 'ਤੇ ਵੇਚਦਾ ਹੈ। ਰਿਟੇਲਰ ਵੱਲੋਂ ਦਿੱਤੀ ਕੀਮਤ ਪਤਾ ਕਰੋ।",
      "₹{initialCostPrice} ਲਾਗਤ ਵਾਲੀ ਕੱਪੜੇ ਦੀ ਖੇਪ ਦੋ ਵਿਕਰੀ ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ: ਪਹਿਲਾਂ {firstRatePercent}% {firstDirection}, ਫਿਰ {secondRatePercent}% {secondDirection}। ਅੰਤਿਮ ਰਿਟੇਲਰ ਕਿੰਨਾ ਭੁਗਤਾਨ ਕਰੇਗਾ?"
    ]
  },
  "PNL-QL-096": {
    "en": [
      "A shipment costing ₹{initialCostPrice} is sold successively at {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection}, and {thirdRatePercent}% {thirdDirection}. Find the final retailer's price.",
      "An electronics shipment starts at ₹{initialCostPrice}. Three successive transfers give {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection}, and {thirdRatePercent}% {thirdDirection}. What is the final selling price?"
    ],
    "hi": [
      "₹{initialCostPrice} की खेप को क्रमशः {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} और {thirdRatePercent}% {thirdDirection} पर बेचा जाता है। अंतिम खुदरा मूल्य ज्ञात कीजिए।",
      "एक इलेक्ट्रॉनिक्स खेप की प्रारंभिक लागत ₹{initialCostPrice} है। तीन लगातार लेन-देन में {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} और {thirdRatePercent}% {thirdDirection} होता है। अंतिम विक्रय मूल्य क्या है?"
    ],
    "pa": [
      "₹{initialCostPrice} ਦੀ ਖੇਪ ਨੂੰ ਲਗਾਤਾਰ {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} ਅਤੇ {thirdRatePercent}% {thirdDirection} 'ਤੇ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ। ਅੰਤਿਮ ਰਿਟੇਲ ਕੀਮਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਇਲੈਕਟ੍ਰਾਨਿਕਸ ਖੇਪ ਦੀ ਸ਼ੁਰੂਆਤੀ ਲਾਗਤ ₹{initialCostPrice} ਹੈ। ਤਿੰਨ ਲਗਾਤਾਰ ਲੈਣ-ਦੇਣਾਂ ਵਿੱਚ {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} ਅਤੇ {thirdRatePercent}% {thirdDirection} ਹੁੰਦਾ ਹੈ। ਅੰਤਿਮ ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-097": {
    "en": [
      "A book lot changes hands twice at {firstRatePercent}% {firstDirection} and {secondRatePercent}% {secondDirection}. The bookstore finally pays ₹{finalSellingPrice}. Find the publisher's original cost.",
      "After two successive sales at {firstRatePercent}% {firstDirection} and {secondRatePercent}% {secondDirection}, a book lot reaches a bookstore for ₹{finalSellingPrice}. What was its initial cost price?"
    ],
    "hi": [
      "एक पुस्तक खेप दो बार क्रमशः {firstRatePercent}% {firstDirection} और {secondRatePercent}% {secondDirection} पर बेची जाती है। अंत में पुस्तक विक्रेता ₹{finalSellingPrice} देता है। प्रकाशक की मूल लागत ज्ञात कीजिए।",
      "{firstRatePercent}% {firstDirection} और {secondRatePercent}% {secondDirection} की दो लगातार बिक्री के बाद पुस्तक खेप ₹{finalSellingPrice} में पुस्तक विक्रेता तक पहुँचती है। प्रारंभिक क्रय मूल्य क्या था?"
    ],
    "pa": [
      "ਇੱਕ ਕਿਤਾਬਾਂ ਦੀ ਖੇਪ ਦੋ ਵਾਰ ਲਗਾਤਾਰ {firstRatePercent}% {firstDirection} ਅਤੇ {secondRatePercent}% {secondDirection} 'ਤੇ ਵੇਚੀ ਜਾਂਦੀ ਹੈ। ਅੰਤ ਵਿੱਚ ਬੁੱਕਸਟੋਰ ₹{finalSellingPrice} ਭਰਦਾ ਹੈ। ਪ੍ਰਕਾਸ਼ਕ ਦੀ ਮੂਲ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "{firstRatePercent}% {firstDirection} ਅਤੇ {secondRatePercent}% {secondDirection} ਦੀਆਂ ਦੋ ਲਗਾਤਾਰ ਵਿਕਰੀਆਂ ਤੋਂ ਬਾਅਦ ਕਿਤਾਬਾਂ ਦੀ ਖੇਪ ₹{finalSellingPrice} ਵਿੱਚ ਬੁੱਕਸਟੋਰ ਤੱਕ ਪਹੁੰਚਦੀ ਹੈ। ਸ਼ੁਰੂਆਤੀ ਖਰੀਦ ਮੁੱਲ ਕੀ ਸੀ?"
    ]
  },
  "PNL-QL-098": {
    "en": [
      "A used vehicle passes through three successive sales at {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection}, and {thirdRatePercent}% {thirdDirection}. The last buyer pays ₹{finalSellingPrice}. Find the first owner's cost price.",
      "The final price of a used vehicle is ₹{finalSellingPrice} after three transfers at {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection}, and {thirdRatePercent}% {thirdDirection}. Determine the original purchase price."
    ],
    "hi": [
      "एक पुराना वाहन तीन लगातार बिक्री चरणों से गुजरता है: {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} और {thirdRatePercent}% {thirdDirection}। अंतिम खरीदार ₹{finalSellingPrice} देता है। पहले मालिक का क्रय मूल्य ज्ञात कीजिए।",
      "तीन लेन-देन—{firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection}, और {thirdRatePercent}% {thirdDirection}—के बाद पुराने वाहन की अंतिम कीमत ₹{finalSellingPrice} है। मूल क्रय मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਪੁਰਾਣਾ ਵਾਹਨ ਤਿੰਨ ਲਗਾਤਾਰ ਵਿਕਰੀ ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ: {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} ਅਤੇ {thirdRatePercent}% {thirdDirection}। ਅੰਤਿਮ ਖਰੀਦਦਾਰ ₹{finalSellingPrice} ਭਰਦਾ ਹੈ। ਪਹਿਲੇ ਮਾਲਕ ਦਾ ਖਰੀਦ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਤਿੰਨ ਲੈਣ-ਦੇਣ—{firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} ਅਤੇ {thirdRatePercent}% {thirdDirection}—ਤੋਂ ਬਾਅਦ ਪੁਰਾਣੇ ਵਾਹਨ ਦੀ ਅੰਤਿਮ ਕੀਮਤ ₹{finalSellingPrice} ਹੈ। ਮੂਲ ਖਰੀਦ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-099": {
    "en": [
      "A farm-equipment unit costs ₹{initialCostPrice} initially and then goes through these resale stages: {stages}. Find its price immediately after stage {afterStage}.",
      "Starting from ₹{initialCostPrice}, a farm machine is resold through the stages {stages}. What is its value just after transaction {afterStage}?"
    ],
    "hi": [
      "कृषि उपकरण की प्रारंभिक लागत ₹{initialCostPrice} है और इसके बाद बिक्री चरण हैं: {stages}। चरण {afterStage} के तुरंत बाद की कीमत ज्ञात कीजिए।",
      "₹{initialCostPrice} से शुरू होकर एक कृषि मशीन इन पुनर्विक्रय चरणों से गुजरती है: {stages}। लेन-देन {afterStage} के बाद उसका मूल्य क्या है?"
    ],
    "pa": [
      "ਖੇਤੀਬਾੜੀ ਉਪਕਰਣ ਦੀ ਸ਼ੁਰੂਆਤੀ ਲਾਗਤ ₹{initialCostPrice} ਹੈ ਅਤੇ ਇਸ ਤੋਂ ਬਾਅਦ ਵਿਕਰੀ ਪੜਾਅ ਹਨ: {stages}। ਪੜਾਅ {afterStage} ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਦੀ ਕੀਮਤ ਪਤਾ ਕਰੋ।",
      "₹{initialCostPrice} ਤੋਂ ਸ਼ੁਰੂ ਹੋ ਕੇ ਇੱਕ ਖੇਤੀ ਮਸ਼ੀਨ ਇਨ੍ਹਾਂ ਮੁੜ-ਵਿਕਰੀ ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ: {stages}। ਲੈਣ-ਦੇਣ {afterStage} ਤੋਂ ਬਾਅਦ ਇਸਦੀ ਕੀਮਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-100": {
    "en": [
      "A furniture set passes through the resale stages {stages}. Find the overall percentage gain or loss from the first purchase to the last sale.",
      "Consider the complete resale chain {stages} for a furniture set. What is the net profit or loss percentage over the entire chain?"
    ],
    "hi": [
      "एक फर्नीचर सेट इन पुनर्विक्रय चरणों से गुजरता है: {stages}। पहली खरीद से अंतिम बिक्री तक कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "फर्नीचर सेट की पूरी बिक्री शृंखला {stages} है। पूरे क्रम में शुद्ध लाभ या हानि प्रतिशत क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਫਰਨੀਚਰ ਸੈੱਟ ਇਨ੍ਹਾਂ ਮੁੜ-ਵਿਕਰੀ ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ: {stages}। ਪਹਿਲੀ ਖਰੀਦ ਤੋਂ ਅੰਤਿਮ ਵਿਕਰੀ ਤੱਕ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਫਰਨੀਚਰ ਸੈੱਟ ਦੀ ਪੂਰੀ ਵਿਕਰੀ ਲੜੀ {stages} ਹੈ। ਪੂਰੀ ਲੜੀ ਵਿੱਚ ਸ਼ੁੱਧ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-101": {
    "en": [
      "A medicine consignment passes through three sales at {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection}, and {thirdRatePercent}% {thirdDirection}. Find the overall profit or loss percentage from the manufacturer's original cost.",
      "A manufacturer, distributor and stockist sell the same medicine lot successively at {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} and {thirdRatePercent}% {thirdDirection}. What is the net percentage result?"
    ],
    "hi": [
      "एक दवा खेप तीन बिक्री चरणों से गुजरती है: {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} और {thirdRatePercent}% {thirdDirection}। निर्माता की मूल लागत से कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "निर्माता, वितरक और स्टॉकिस्ट एक ही दवा खेप को क्रमशः {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} और {thirdRatePercent}% {thirdDirection} पर बेचते हैं। शुद्ध प्रतिशत परिणाम क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਦਵਾਈ ਖੇਪ ਤਿੰਨ ਵਿਕਰੀ ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ: {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} ਅਤੇ {thirdRatePercent}% {thirdDirection}। ਨਿਰਮਾਤਾ ਦੀ ਮੂਲ ਲਾਗਤ ਤੋਂ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਨਿਰਮਾਤਾ, ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਅਤੇ ਸਟਾਕਿਸਟ ਇੱਕੋ ਦਵਾਈ ਖੇਪ ਨੂੰ ਲਗਾਤਾਰ {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} ਅਤੇ {thirdRatePercent}% {thirdDirection} 'ਤੇ ਵੇਚਦੇ ਹਨ। ਸ਼ੁੱਧ ਪ੍ਰਤੀਸ਼ਤ ਨਤੀਜਾ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-102": {
    "en": [
      "An industrial pump is bought for ₹{initialCostPrice} and reaches the customer for ₹{finalSellingPrice}. With known stages {knownStages}, find the missing {missingDirection} percentage.",
      "A pump starts at ₹{initialCostPrice} and ends at ₹{finalSellingPrice}. All resale stages except one are {knownStages}; the missing stage is a {missingDirection}. Determine its percentage."
    ],
    "hi": [
      "एक औद्योगिक पंप ₹{initialCostPrice} में खरीदा जाता है और ग्राहक तक ₹{finalSellingPrice} में पहुँचता है। ज्ञात चरण {knownStages} हैं। लापता {missingDirection} प्रतिशत ज्ञात कीजिए।",
      "एक पंप की प्रारंभिक कीमत ₹{initialCostPrice} और अंतिम कीमत ₹{finalSellingPrice} है। एक को छोड़कर सभी बिक्री चरण {knownStages} हैं; लापता चरण {missingDirection} है। उसका प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਉਦਯੋਗਿਕ ਪੰਪ ₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਗਾਹਕ ਤੱਕ ₹{finalSellingPrice} ਵਿੱਚ ਪਹੁੰਚਦਾ ਹੈ। ਜਾਣੇ-ਪਛਾਣੇ ਪੜਾਅ {knownStages} ਹਨ। ਗੁੰਮ {missingDirection} ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਪੰਪ ਦੀ ਸ਼ੁਰੂਆਤੀ ਕੀਮਤ ₹{initialCostPrice} ਅਤੇ ਅੰਤਿਮ ਕੀਮਤ ₹{finalSellingPrice} ਹੈ। ਇੱਕ ਤੋਂ ਇਲਾਵਾ ਸਾਰੇ ਵਿਕਰੀ ਪੜਾਅ {knownStages} ਹਨ; ਗੁੰਮ ਪੜਾਅ {missingDirection} ਹੈ। ਇਸਦਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-103": {
    "en": [
      "A tile consignment starts at ₹{initialCostPrice} and is finally sold for ₹{finalSellingPrice}. Given the known transfers {knownStages}, determine the missing {missingDirection} percentage.",
      "The initial and final prices of a tile consignment are ₹{initialCostPrice} and ₹{finalSellingPrice}. The known resale stages are {knownStages}; find the rate of the missing {missingDirection} stage."
    ],
    "hi": [
      "एक टाइल खेप की प्रारंभिक कीमत ₹{initialCostPrice} और अंतिम विक्रय मूल्य ₹{finalSellingPrice} है। ज्ञात स्थानांतरण {knownStages} हैं। लापता {missingDirection} प्रतिशत ज्ञात कीजिए।",
      "टाइल खेप का आरंभिक मूल्य ₹{initialCostPrice} और अंतिम मूल्य ₹{finalSellingPrice} है। ज्ञात पुनर्विक्रय चरण {knownStages} हैं; लापता {missingDirection} चरण की दर ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਟਾਈਲ ਖੇਪ ਦੀ ਸ਼ੁਰੂਆਤੀ ਕੀਮਤ ₹{initialCostPrice} ਅਤੇ ਅੰਤਿਮ ਵਿਕਰੀ ਮੁੱਲ ₹{finalSellingPrice} ਹੈ। ਜਾਣੇ-ਪਛਾਣੇ ਟ੍ਰਾਂਸਫਰ {knownStages} ਹਨ। ਗੁੰਮ {missingDirection} ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਟਾਈਲ ਖੇਪ ਦਾ ਸ਼ੁਰੂਆਤੀ ਮੁੱਲ ₹{initialCostPrice} ਅਤੇ ਅੰਤਿਮ ਮੁੱਲ ₹{finalSellingPrice} ਹੈ। ਜਾਣੇ-ਪਛਾਣੇ ਮੁੜ-ਵਿਕਰੀ ਪੜਾਅ {knownStages} ਹਨ; ਗੁੰਮ {missingDirection} ਪੜਾਅ ਦੀ ਦਰ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-104": {
    "en": [
      "A sports-goods batch costing ₹{initialCostPrice} is resold through {stageCount} dealerships, each at {ratePercent}% {direction}. Find the final selling price.",
      "Starting from ₹{initialCostPrice}, the same {ratePercent}% {direction} is applied at each of {stageCount} successive sales. What is the final price?"
    ],
    "hi": [
      "₹{initialCostPrice} लागत वाले खेल-सामान के बैच को {stageCount} लगातार चरणों में हर बार {ratePercent}% {direction} पर बेचा जाता है। अंतिम विक्रय मूल्य ज्ञात कीजिए।",
      "₹{initialCostPrice} से शुरू होकर {stageCount} लगातार बिक्री में हर बार {ratePercent}% {direction} लागू होता है। अंतिम कीमत क्या होगी?"
    ],
    "pa": [
      "₹{initialCostPrice} ਲਾਗਤ ਵਾਲੇ ਖੇਡ ਸਮਾਨ ਦੇ ਬੈਚ ਨੂੰ {stageCount} ਲਗਾਤਾਰ ਪੜਾਵਾਂ ਵਿੱਚ ਹਰ ਵਾਰ {ratePercent}% {direction} 'ਤੇ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ। ਅੰਤਿਮ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "₹{initialCostPrice} ਤੋਂ ਸ਼ੁਰੂ ਹੋ ਕੇ {stageCount} ਲਗਾਤਾਰ ਵਿਕਰੀਆਂ ਵਿੱਚ ਹਰ ਵਾਰ {ratePercent}% {direction} ਲਾਗੂ ਹੁੰਦਾ ਹੈ। ਅੰਤਿਮ ਕੀਮਤ ਕੀ ਹੋਵੇਗੀ?"
    ]
  },
  "PNL-QL-107": {
    "en": [
      "A workshop buys a used generator for ₹{purchasePrice} and spends ₹{buyerExpense} on repairs. At what price should it be sold to obtain {ratePercent}% {direction} on effective cost?",
      "The purchase price of a generator is ₹{purchasePrice} and repair expense is ₹{buyerExpense}. Find the selling price required for {ratePercent}% {direction} on total effective cost."
    ],
    "hi": [
      "एक कार्यशाला पुराना जनरेटर ₹{purchasePrice} में खरीदती है और मरम्मत पर ₹{buyerExpense} खर्च करती है। प्रभावी लागत पर {ratePercent}% {direction} के लिए विक्रय मूल्य ज्ञात कीजिए।",
      "जनरेटर का क्रय मूल्य ₹{purchasePrice} और मरम्मत खर्च ₹{buyerExpense} है। कुल प्रभावी लागत पर {ratePercent}% {direction} के लिए आवश्यक विक्रय मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਰਕਸ਼ਾਪ ਪੁਰਾਣਾ ਜਨਰੇਟਰ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਦੀ ਹੈ ਅਤੇ ਮੁਰੰਮਤ 'ਤੇ ₹{buyerExpense} ਖਰਚਦੀ ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {ratePercent}% {direction} ਲਈ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਜਨਰੇਟਰ ਦਾ ਖਰੀਦ ਮੁੱਲ ₹{purchasePrice} ਅਤੇ ਮੁਰੰਮਤ ਖਰਚ ₹{buyerExpense} ਹੈ। ਕੁੱਲ ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {ratePercent}% {direction} ਲਈ ਲੋੜੀਂਦਾ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-108": {
    "en": [
      "An art dealer sells a painting for ₹{grossSellingPrice}, while the auction house deducts {commissionPercent}% commission from the gross price. Find the dealer's net receipt.",
      "A painting fetches ₹{grossSellingPrice} at auction. After {commissionPercent}% commission is deducted, how much does the dealer receive?"
    ],
    "hi": [
      "एक कला-विक्रेता पेंटिंग ₹{grossSellingPrice} में बेचता है और नीलामी घर सकल मूल्य का {commissionPercent}% कमीशन काटता है। विक्रेता की शुद्ध प्राप्ति ज्ञात कीजिए।",
      "एक पेंटिंग नीलामी में ₹{grossSellingPrice} में बिकती है। {commissionPercent}% कमीशन काटने के बाद विक्रेता को कितनी राशि मिलेगी?"
    ],
    "pa": [
      "ਇੱਕ ਕਲਾ-ਵਿਕਰੇਤਾ ਪੇਂਟਿੰਗ ₹{grossSellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ ਅਤੇ ਨਿਲਾਮੀ ਘਰ ਕੁੱਲ ਕੀਮਤ ਦਾ {commissionPercent}% ਕਮਿਸ਼ਨ ਕੱਟਦਾ ਹੈ। ਵਿਕਰੇਤਾ ਦੀ ਸ਼ੁੱਧ ਪ੍ਰਾਪਤੀ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਪੇਂਟਿੰਗ ਨਿਲਾਮੀ ਵਿੱਚ ₹{grossSellingPrice} ਵਿੱਚ ਵਿਕਦੀ ਹੈ। {commissionPercent}% ਕਮਿਸ਼ਨ ਕੱਟਣ ਤੋਂ ਬਾਅਦ ਵਿਕਰੇਤਾ ਨੂੰ ਕਿੰਨੀ ਰਕਮ ਮਿਲੇਗੀ?"
    ]
  },
  "PNL-QL-109": {
    "en": [
      "A property owner must receive ₹{requiredNetReceipt} after a broker deducts {commissionPercent}% commission. Find the gross selling price that should be quoted.",
      "After {commissionPercent}% brokerage is deducted, the owner wants a net receipt of ₹{requiredNetReceipt}. What gross sale price is required?"
    ],
    "hi": [
      "एक संपत्ति मालिक को दलाल का {commissionPercent}% कमीशन काटने के बाद ₹{requiredNetReceipt} मिलना चाहिए। आवश्यक सकल विक्रय मूल्य ज्ञात कीजिए।",
      "{commissionPercent}% दलाली काटने के बाद मालिक को ₹{requiredNetReceipt} शुद्ध प्राप्ति चाहिए। आवश्यक सकल बिक्री मूल्य क्या होगा?"
    ],
    "pa": [
      "ਇੱਕ ਜਾਇਦਾਦ ਮਾਲਕ ਨੂੰ ਦਲਾਲ ਦਾ {commissionPercent}% ਕਮਿਸ਼ਨ ਕੱਟਣ ਤੋਂ ਬਾਅਦ ₹{requiredNetReceipt} ਮਿਲਣਾ ਚਾਹੀਦਾ ਹੈ। ਲੋੜੀਂਦਾ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "{commissionPercent}% ਦਲਾਲੀ ਕੱਟਣ ਤੋਂ ਬਾਅਦ ਮਾਲਕ ਨੂੰ ₹{requiredNetReceipt} ਸ਼ੁੱਧ ਪ੍ਰਾਪਤੀ ਚਾਹੀਦੀ ਹੈ। ਲੋੜੀਂਦਾ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੋਵੇਗਾ?"
    ]
  },
  "PNL-QL-110": {
    "en": [
      "A trader buys machinery for ₹{purchasePrice}, spends ₹{buyerExpense} preparing it for sale, and sells it for ₹{grossSellingPrice}. An agent keeps {commissionPercent}% of the gross price. Find the trader's percentage gain or loss.",
      "Machinery costs ₹{purchasePrice} plus ₹{buyerExpense} in preparation. It is sold for ₹{grossSellingPrice}, with {commissionPercent}% commission deducted. Calculate the trader's profit or loss percentage."
    ],
    "hi": [
      "एक व्यापारी मशीन ₹{purchasePrice} में खरीदता है, बिक्री से पहले ₹{buyerExpense} खर्च करता है और उसे ₹{grossSellingPrice} में बेचता है। एजेंट सकल मूल्य का {commissionPercent}% रखता है। व्यापारी का लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "मशीनरी की खरीद ₹{purchasePrice} और तैयारी खर्च ₹{buyerExpense} है। उसे ₹{grossSellingPrice} में बेचा जाता है और {commissionPercent}% कमीशन काटा जाता है। व्यापारी का लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਮਸ਼ੀਨਰੀ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ, ਵਿਕਰੀ ਤੋਂ ਪਹਿਲਾਂ ₹{buyerExpense} ਖਰਚਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ ₹{grossSellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ। ਏਜੰਟ ਕੁੱਲ ਕੀਮਤ ਦਾ {commissionPercent}% ਰੱਖਦਾ ਹੈ। ਵਪਾਰੀ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਮਸ਼ੀਨਰੀ ਦੀ ਖਰੀਦ ₹{purchasePrice} ਅਤੇ ਤਿਆਰੀ ਖਰਚ ₹{buyerExpense} ਹੈ। ਇਸਨੂੰ ₹{grossSellingPrice} ਵਿੱਚ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ {commissionPercent}% ਕਮਿਸ਼ਨ ਕੱਟਿਆ ਜਾਂਦਾ ਹੈ। ਵਪਾਰੀ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-105": {
    "en": [
      "A phone consignment bought for ₹{initialCostPrice} moves through the stages {stages}. Find the profit or loss amount in transaction {selectedStage}.",
      "Starting with ₹{initialCostPrice}, a phone lot passes through {stages}. What is the absolute profit or loss amount at stage {selectedStage}?"
    ],
    "hi": [
      "₹{initialCostPrice} में खरीदी गई फोन खेप इन चरणों से गुजरती है: {stages}। लेन-देन {selectedStage} में लाभ या हानि की राशि ज्ञात कीजिए।",
      "₹{initialCostPrice} से शुरू होकर फोन की खेप {stages} चरणों से गुजरती है। चरण {selectedStage} में लाभ या हानि की राशि क्या है?"
    ],
    "pa": [
      "₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦੀ ਫੋਨ ਖੇਪ ਇਨ੍ਹਾਂ ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ: {stages}। ਲੈਣ-ਦੇਣ {selectedStage} ਵਿੱਚ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਪਤਾ ਕਰੋ।",
      "₹{initialCostPrice} ਤੋਂ ਸ਼ੁਰੂ ਹੋ ਕੇ ਫੋਨ ਦੀ ਖੇਪ {stages} ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ। ਪੜਾਅ {selectedStage} ਵਿੱਚ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-106": {
    "en": [
      "A grain lot costing ₹{initialCostPrice} passes through the trading stages {stages}. Which transaction has the largest absolute profit or loss amount?",
      "A grain consignment starts at ₹{initialCostPrice} and is traded through {stages}. Identify the stage with the greatest profit-or-loss amount in rupees."
    ],
    "hi": [
      "₹{initialCostPrice} की अनाज खेप इन व्यापारिक चरणों से गुजरती है: {stages}। किस लेन-देन में लाभ या हानि की राशि सबसे अधिक है?",
      "एक अनाज खेप ₹{initialCostPrice} से शुरू होकर {stages} चरणों से गुजरती है। रुपये में सबसे बड़ा लाभ या हानि किस चरण में है?"
    ],
    "pa": [
      "₹{initialCostPrice} ਦੀ ਅਨਾਜ ਖੇਪ ਇਨ੍ਹਾਂ ਵਪਾਰਕ ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ: {stages}। ਕਿਸ ਲੈਣ-ਦੇਣ ਵਿੱਚ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਸਭ ਤੋਂ ਵੱਧ ਹੈ?",
      "ਇੱਕ ਅਨਾਜ ਖੇਪ ₹{initialCostPrice} ਤੋਂ ਸ਼ੁਰੂ ਹੋ ਕੇ {stages} ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ। ਰੁਪਏ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਡਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਕਿਸ ਪੜਾਅ ਵਿੱਚ ਹੈ?"
    ]
  },
  "PNL-QL-111": {
    "en": [
      "An appliance lot bought for ₹{initialCostPrice} moves through the successive transfers {stages}. Find the profit or loss amount made by each trader.",
      "Starting from ₹{initialCostPrice}, an appliance consignment is resold through {stages}. Calculate the rupee gain or loss at every transaction."
    ],
    "hi": [
      "₹{initialCostPrice} में खरीदी गई उपकरण खेप क्रमिक चरणों {stages} से गुजरती है। प्रत्येक व्यापारी का लाभ या हानि राशि ज्ञात कीजिए।",
      "₹{initialCostPrice} से शुरू होकर उपकरण की खेप {stages} चरणों में पुनः बेची जाती है। हर लेन-देन का रुपये में लाभ या हानि ज्ञात कीजिए।"
    ],
    "pa": [
      "₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦੀ ਉਪਕਰਣ ਖੇਪ ਲਗਾਤਾਰ ਪੜਾਵਾਂ {stages} ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ। ਹਰ ਵਪਾਰੀ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਪਤਾ ਕਰੋ।",
      "₹{initialCostPrice} ਤੋਂ ਸ਼ੁਰੂ ਹੋ ਕੇ ਉਪਕਰਣ ਖੇਪ {stages} ਪੜਾਵਾਂ ਵਿੱਚ ਮੁੜ ਵੇਚੀ ਜਾਂਦੀ ਹੈ। ਹਰ ਲੈਣ-ਦੇਣ ਦਾ ਰੁਪਏ ਵਿੱਚ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-112": {
    "en": [
      "A handicraft consignment changes hands through {stages}. Find the overall percentage gain or loss from the artisan's original cost to the export buyer's final price.",
      "For the resale chain {stages}, calculate the net profit or loss percentage between the first purchase and the final export sale."
    ],
    "hi": [
      "हस्तशिल्प खेप {stages} चरणों से गुजरती है। कारीगर की मूल लागत से निर्यात खरीदार के अंतिम मूल्य तक कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "पुनर्विक्रय शृंखला {stages} के लिए पहली खरीद से अंतिम निर्यात बिक्री तक शुद्ध लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਹਸਤਕਲਾ ਖੇਪ {stages} ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ। ਕਾਰੀਗਰ ਦੀ ਮੂਲ ਲਾਗਤ ਤੋਂ ਨਿਰਯਾਤ ਖਰੀਦਦਾਰ ਦੀ ਅੰਤਿਮ ਕੀਮਤ ਤੱਕ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਮੁੜ-ਵਿਕਰੀ ਲੜੀ {stages} ਲਈ ਪਹਿਲੀ ਖਰੀਦ ਤੋਂ ਅੰਤਿਮ ਨਿਰਯਾਤ ਵਿਕਰੀ ਤੱਕ ਸ਼ੁੱਧ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-113": {
    "en": [
      "A laptop is resold through the mixed stages {stages}, and the final customer pays ₹{finalSellingPrice}. Find the first seller's original purchase price.",
      "After the resale sequence {stages}, a laptop reaches the customer for ₹{finalSellingPrice}. What was its starting cost price?"
    ],
    "hi": [
      "एक लैपटॉप मिश्रित पुनर्विक्रय चरणों {stages} से गुजरता है और अंतिम ग्राहक ₹{finalSellingPrice} देता है। पहले विक्रेता का मूल क्रय मूल्य ज्ञात कीजिए।",
      "{stages} पुनर्विक्रय क्रम के बाद लैपटॉप ग्राहक तक ₹{finalSellingPrice} में पहुँचता है। उसका प्रारंभिक क्रय मूल्य क्या था?"
    ],
    "pa": [
      "ਇੱਕ ਲੈਪਟਾਪ ਮਿਲੇ-ਜੁਲੇ ਮੁੜ-ਵਿਕਰੀ ਪੜਾਵਾਂ {stages} ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ ਅਤੇ ਅੰਤਿਮ ਗਾਹਕ ₹{finalSellingPrice} ਭਰਦਾ ਹੈ। ਪਹਿਲੇ ਵਿਕਰੇਤਾ ਦਾ ਮੂਲ ਖਰੀਦ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "{stages} ਮੁੜ-ਵਿਕਰੀ ਲੜੀ ਤੋਂ ਬਾਅਦ ਲੈਪਟਾਪ ਗਾਹਕ ਤੱਕ ₹{finalSellingPrice} ਵਿੱਚ ਪਹੁੰਚਦਾ ਹੈ। ਇਸਦਾ ਸ਼ੁਰੂਆਤੀ ਖਰੀਦ ਮੁੱਲ ਕੀ ਸੀ?"
    ]
  },
  "PNL-QL-114": {
    "en": [
      "A construction-material consignment bought for ₹{initialCostPrice} passes through {stages}. Find the difference between the prices after transactions {firstStageNumber} and {secondStageNumber}.",
      "Starting from ₹{initialCostPrice}, a construction-material lot moves through {stages}. By how much do the prices after stages {firstStageNumber} and {secondStageNumber} differ?"
    ],
    "hi": [
      "₹{initialCostPrice} में खरीदी गई निर्माण-सामग्री खेप {stages} चरणों से गुजरती है। लेन-देन {firstStageNumber} और {secondStageNumber} के बाद की कीमतों का अंतर ज्ञात कीजिए।",
      "₹{initialCostPrice} से शुरू होकर निर्माण सामग्री की खेप {stages} चरणों से गुजरती है। चरण {firstStageNumber} और {secondStageNumber} के बाद की कीमतों में कितना अंतर है?"
    ],
    "pa": [
      "₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦੀ ਨਿਰਮਾਣ ਸਮੱਗਰੀ ਦੀ ਖੇਪ {stages} ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ। ਲੈਣ-ਦੇਣ {firstStageNumber} ਅਤੇ {secondStageNumber} ਤੋਂ ਬਾਅਦ ਦੀਆਂ ਕੀਮਤਾਂ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।",
      "₹{initialCostPrice} ਤੋਂ ਸ਼ੁਰੂ ਹੋ ਕੇ ਨਿਰਮਾਣ ਸਮੱਗਰੀ ਦੀ ਖੇਪ {stages} ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ। ਪੜਾਅ {firstStageNumber} ਅਤੇ {secondStageNumber} ਤੋਂ ਬਾਅਦ ਦੀਆਂ ਕੀਮਤਾਂ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੈ?"
    ]
  },
  "PNL-QL-121": {
    "en": [
      "A grain merchant charges the cost price ₹{costPricePerTrueQuantity} for {trueQuantity} kg but actually gives only {deliveredQuantity} kg. Find the true profit percentage.",
      "A seller claims no profit by charging ₹{costPricePerTrueQuantity} for {trueQuantity} kg, yet delivers only {deliveredQuantity} kg. What profit percentage does he actually earn?"
    ],
    "hi": [
      "एक अनाज व्यापारी {trueQuantity} किलो के लिए क्रय मूल्य ₹{costPricePerTrueQuantity} ही लेता है, पर देता केवल {deliveredQuantity} किलो है। वास्तविक लाभ प्रतिशत ज्ञात कीजिए।",
      "एक विक्रेता ₹{costPricePerTrueQuantity} में {trueQuantity} किलो देने का दावा करता है, लेकिन देता केवल {deliveredQuantity} किलो है। वास्तविक लाभ प्रतिशत क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਅਨਾਜ ਵਪਾਰੀ {trueQuantity} ਕਿਲੋਗ੍ਰਾਮ ਲਈ ਖਰੀਦ ਮੁੱਲ ₹{costPricePerTrueQuantity} ਹੀ ਲੈਂਦਾ ਹੈ, ਪਰ ਦਿੰਦਾ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋਗ੍ਰਾਮ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਵਿਕਰੇਤਾ ₹{costPricePerTrueQuantity} ਵਿੱਚ {trueQuantity} ਕਿਲੋਗ੍ਰਾਮ ਦੇਣ ਦਾ ਦਾਅਵਾ ਕਰਦਾ ਹੈ, ਪਰ ਦਿੰਦਾ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋਗ੍ਰਾਮ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-122": {
    "en": [
      "A rice pack truly costs ₹{costPricePerTrueQuantity} for {trueQuantity} kg. The shopkeeper charges ₹{quotedSellingPricePerNominalQuantity} but supplies only {deliveredQuantity} kg. Find the actual profit or loss amount and percentage.",
      "For rice costing ₹{costPricePerTrueQuantity} per {trueQuantity} kg, a seller bills ₹{quotedSellingPricePerNominalQuantity} while delivering {deliveredQuantity} kg. Determine the actual amount and percentage result."
    ],
    "hi": [
      "{trueQuantity} किलो चावल की वास्तविक लागत ₹{costPricePerTrueQuantity} है। दुकानदार ₹{quotedSellingPricePerNominalQuantity} लेता है लेकिन देता {deliveredQuantity} किलो है। वास्तविक लाभ या हानि की राशि और प्रतिशत ज्ञात कीजिए।",
      "₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो लागत वाले चावल के लिए विक्रेता ₹{quotedSellingPricePerNominalQuantity} बिल करता है और {deliveredQuantity} किलो देता है। वास्तविक राशि और प्रतिशत परिणाम ज्ञात कीजिए।"
    ],
    "pa": [
      "{trueQuantity} ਕਿਲੋਗ੍ਰਾਮ ਚੌਲਾਂ ਦੀ ਅਸਲ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਹੈ। ਦੁਕਾਨਦਾਰ ₹{quotedSellingPricePerNominalQuantity} ਲੈਂਦਾ ਹੈ ਪਰ ਦਿੰਦਾ {deliveredQuantity} ਕਿਲੋਗ੍ਰਾਮ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਅਤੇ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋਗ੍ਰਾਮ ਲਾਗਤ ਵਾਲੇ ਚੌਲਾਂ ਲਈ ਵਿਕਰੇਤਾ ₹{quotedSellingPricePerNominalQuantity} ਬਿੱਲ ਕਰਦਾ ਹੈ ਅਤੇ {deliveredQuantity} ਕਿਲੋਗ੍ਰਾਮ ਦਿੰਦਾ ਹੈ। ਅਸਲ ਰਕਮ ਅਤੇ ਪ੍ਰਤੀਸ਼ਤ ਨਤੀਜਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-123": {
    "en": [
      "Fruit costs ₹{costPricePerTrueQuantity} per {trueQuantity} kg. A seller declares {declaredRatePercent}% {declaredDirection} but supplies only {deliveredQuantity} kg per billed lot. Find the actual percentage result.",
      "A fruit seller quotes a {declaredRatePercent}% {declaredDirection} on goods costing ₹{costPricePerTrueQuantity} per {trueQuantity} kg, while delivering just {deliveredQuantity} kg. What is the real profit or loss percentage?"
    ],
    "hi": [
      "फल की लागत ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो है। विक्रेता {declaredRatePercent}% {declaredDirection} बताता है, लेकिन प्रत्येक बिल किए गए लॉट में केवल {deliveredQuantity} किलो देता है। वास्तविक प्रतिशत परिणाम ज्ञात कीजिए।",
      "₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो लागत वाले फल पर विक्रेता {declaredRatePercent}% {declaredDirection} बताता है, पर देता केवल {deliveredQuantity} किलो है। वास्तविक लाभ या हानि प्रतिशत क्या है?"
    ],
    "pa": [
      "ਫਲਾਂ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋਗ੍ਰਾਮ ਹੈ। ਵਿਕਰੇਤਾ {declaredRatePercent}% {declaredDirection} ਦੱਸਦਾ ਹੈ, ਪਰ ਹਰ ਬਿੱਲ ਕੀਤੇ ਲਾਟ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋਗ੍ਰਾਮ ਦਿੰਦਾ ਹੈ। ਅਸਲ ਪ੍ਰਤੀਸ਼ਤ ਨਤੀਜਾ ਪਤਾ ਕਰੋ।",
      "₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋਗ੍ਰਾਮ ਲਾਗਤ ਵਾਲੇ ਫਲਾਂ 'ਤੇ ਵਿਕਰੇਤਾ {declaredRatePercent}% {declaredDirection} ਦੱਸਦਾ ਹੈ, ਪਰ ਦਿੰਦਾ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋਗ੍ਰਾਮ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-124": {
    "en": [
      "Milk costs ₹{costPricePerTrueQuantity} for {trueQuantity} litres. A retailer claims {declaredRatePercent}% {declaredDirection} but gives only {deliveredQuantity} litres. Find the actual profit or loss percentage.",
      "Milk costing ₹{costPricePerTrueQuantity} per {trueQuantity} litres is sold with a declared {declaredRatePercent}% {declaredDirection}; only {deliveredQuantity} litres are supplied. Determine the real percentage result."
    ],
    "hi": [
      "दूध की लागत ₹{costPricePerTrueQuantity} प्रति {trueQuantity} लीटर है। खुदरा विक्रेता {declaredRatePercent}% {declaredDirection} बताता है लेकिन देता केवल {deliveredQuantity} लीटर है। वास्तविक लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "₹{costPricePerTrueQuantity} प्रति {trueQuantity} लीटर लागत वाला दूध {declaredRatePercent}% {declaredDirection} बताकर बेचा जाता है, पर केवल {deliveredQuantity} लीटर दिया जाता है। वास्तविक प्रतिशत परिणाम ज्ञात कीजिए।"
    ],
    "pa": [
      "ਦੁੱਧ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਲੀਟਰ ਹੈ। ਦੁਕਾਨਦਾਰ {declaredRatePercent}% {declaredDirection} ਦੱਸਦਾ ਹੈ ਪਰ ਦਿੰਦਾ ਸਿਰਫ਼ {deliveredQuantity} ਲੀਟਰ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਲੀਟਰ ਲਾਗਤ ਵਾਲਾ ਦੁੱਧ {declaredRatePercent}% {declaredDirection} ਦੱਸ ਕੇ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ, ਪਰ ਸਿਰਫ਼ {deliveredQuantity} ਲੀਟਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਅਸਲ ਪ੍ਰਤੀਸ਼ਤ ਨਤੀਜਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-125": {
    "en": [
      "Fertilizer costs ₹{costPricePerTrueQuantity} for {trueQuantity} kg and is billed at ₹{quotedSellingPricePerNominalQuantity} per bag. What actual bag weight will give {targetRatePercent}% {targetDirection}?",
      "A fertilizer bag is priced at ₹{quotedSellingPricePerNominalQuantity}; the true cost is ₹{costPricePerTrueQuantity} per {trueQuantity} kg. Find the quantity per bag needed for an actual {targetRatePercent}% {targetDirection}."
    ],
    "hi": [
      "उर्वरक की लागत ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो है और प्रति बैग ₹{quotedSellingPricePerNominalQuantity} लिया जाता है। वास्तविक {targetRatePercent}% {targetDirection} के लिए बैग में कितनी मात्रा होनी चाहिए?",
      "उर्वरक बैग की कीमत ₹{quotedSellingPricePerNominalQuantity} है और वास्तविक लागत ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो है। {targetRatePercent}% {targetDirection} के लिए प्रति बैग आवश्यक मात्रा ज्ञात कीजिए।"
    ],
    "pa": [
      "ਖਾਦ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋਗ੍ਰਾਮ ਹੈ ਅਤੇ ਪ੍ਰਤੀ ਬੋਰੀ ₹{quotedSellingPricePerNominalQuantity} ਲਿਆ ਜਾਂਦਾ ਹੈ। ਅਸਲ {targetRatePercent}% {targetDirection} ਕਮਾਉਣ ਲਈ ਬੋਰੀ ਵਿੱਚ ਕਿੰਨੀ ਮਾਤਰਾ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ?",
      "ਖਾਦ ਦੀ ਬੋਰੀ ਦੀ ਕੀਮਤ ₹{quotedSellingPricePerNominalQuantity} ਹੈ ਅਤੇ ਅਸਲ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋਗ੍ਰਾਮ ਹੈ। {targetRatePercent}% {targetDirection} ਕਮਾਉਣ ਲਈ ਪ੍ਰਤੀ ਬੋਰੀ ਲੋੜੀਂਦੀ ਮਾਤਰਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-126": {
    "en": [
      "The cost of {trueQuantity} fasteners is ₹{costPricePerTrueQuantity}, but a nominal pack contains only {deliveredQuantity}. What price should be charged for {targetRatePercent}% {targetDirection}?",
      "A seller packs only {deliveredQuantity} fasteners instead of {trueQuantity}; the true cost of {trueQuantity} is ₹{costPricePerTrueQuantity}. Find the selling price needed for an actual {targetRatePercent}% {targetDirection}."
    ],
    "hi": [
      "{trueQuantity} फास्टनरों की लागत ₹{costPricePerTrueQuantity} है, पर नाममात्र पैक में केवल {deliveredQuantity} फास्टनर हैं। {targetRatePercent}% {targetDirection} के लिए कितना मूल्य लेना चाहिए?",
      "विक्रेता {trueQuantity} की जगह केवल {deliveredQuantity} फास्टनर पैक करता है; {trueQuantity} की वास्तविक लागत ₹{costPricePerTrueQuantity} है। वास्तविक {targetRatePercent}% {targetDirection} के लिए विक्रय मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "{trueQuantity} ਫਾਸਟਨਰਾਂ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਹੈ, ਪਰ ਨਾਮਾਤਰ ਪੈਕ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਫਾਸਟਨਰ ਹਨ। {targetRatePercent}% {targetDirection} ਲਈ ਕਿੰਨੀ ਕੀਮਤ ਲੈਣੀ ਚਾਹੀਦੀ ਹੈ?",
      "ਵਿਕਰੇਤਾ {trueQuantity} ਦੀ ਥਾਂ ਸਿਰਫ਼ {deliveredQuantity} ਫਾਸਟਨਰ ਪੈਕ ਕਰਦਾ ਹੈ; {trueQuantity} ਦੀ ਅਸਲ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਹੈ। ਅਸਲ {targetRatePercent}% {targetDirection} ਲਈ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-127": {
    "en": [
      "A sugar trader pays ₹{purchasePricePerNominalQuantity} for a nominal {nominalQuantity} kg but actually receives {receivedQuantity} kg. He charges ₹{sellingPricePerNominalQuantity} per nominal sale and delivers only {deliveredQuantity} kg. Find his actual profit percentage.",
      "On purchase, a trader pays ₹{purchasePricePerNominalQuantity} for {nominalQuantity} kg but receives {receivedQuantity} kg; on sale, he charges ₹{sellingPricePerNominalQuantity} and gives {deliveredQuantity} kg. What is the true profit percentage?"
    ],
    "hi": [
      "एक चीनी व्यापारी नाममात्र {nominalQuantity} किलो के लिए ₹{purchasePricePerNominalQuantity} देता है, पर वास्तव में {receivedQuantity} किलो प्राप्त करता है। बिक्री में ₹{sellingPricePerNominalQuantity} लेकर केवल {deliveredQuantity} किलो देता है। वास्तविक लाभ प्रतिशत ज्ञात कीजिए।",
      "खरीद पर व्यापारी {nominalQuantity} किलो के लिए ₹{purchasePricePerNominalQuantity} देता है लेकिन {receivedQuantity} किलो पाता है; बिक्री पर ₹{sellingPricePerNominalQuantity} लेकर {deliveredQuantity} किलो देता है। वास्तविक लाभ प्रतिशत क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਚੀਨੀ ਵਪਾਰੀ ਨਾਮਾਤਰ {nominalQuantity} ਕਿਲੋਗ੍ਰਾਮ ਲਈ ₹{purchasePricePerNominalQuantity} ਦਿੰਦਾ ਹੈ, ਪਰ ਅਸਲ ਵਿੱਚ {receivedQuantity} ਕਿਲੋਗ੍ਰਾਮ ਲੈਂਦਾ ਹੈ। ਵਿਕਰੀ ਵੇਲੇ ₹{sellingPricePerNominalQuantity} ਲੈ ਕੇ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋਗ੍ਰਾਮ ਦਿੰਦਾ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਖਰੀਦ ਵੇਲੇ ਵਪਾਰੀ {nominalQuantity} ਕਿਲੋਗ੍ਰਾਮ ਲਈ ₹{purchasePricePerNominalQuantity} ਦਿੰਦਾ ਹੈ ਪਰ {receivedQuantity} ਕਿਲੋਗ੍ਰਾਮ ਲੈਂਦਾ ਹੈ; ਵਿਕਰੀ ਵੇਲੇ ₹{sellingPricePerNominalQuantity} ਲੈ ਕੇ {deliveredQuantity} ਕਿਲੋਗ੍ਰਾਮ ਦਿੰਦਾ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-128": {
    "en": [
      "A milk dealer pays ₹{purchasePricePerNominalQuantity} for a nominal {nominalQuantity} litres but receives {receivedQuantity} litres. He charges ₹{sellingPricePerNominalQuantity} and supplies {deliveredQuantity} litres. Find the actual percentage gain or loss.",
      "A dealer gains quantity while buying milk and short-delivers while selling: purchase ₹{purchasePricePerNominalQuantity} for nominal {nominalQuantity} litres, actual receipt {receivedQuantity} litres; sale ₹{sellingPricePerNominalQuantity} with delivery {deliveredQuantity} litres. Determine the true percentage result."
    ],
    "hi": [
      "एक दूध व्यापारी नाममात्र {nominalQuantity} लीटर के लिए ₹{purchasePricePerNominalQuantity} देता है, पर {receivedQuantity} लीटर प्राप्त करता है। वह ₹{sellingPricePerNominalQuantity} लेता है और {deliveredQuantity} लीटर देता है। वास्तविक लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "दूध व्यापारी खरीद में अधिक मात्रा पाता और बिक्री में कम देता है: नाममात्र {nominalQuantity} लीटर के लिए ₹{purchasePricePerNominalQuantity}, वास्तविक प्राप्ति {receivedQuantity} लीटर; बिक्री ₹{sellingPricePerNominalQuantity} में {deliveredQuantity} लीटर। वास्तविक प्रतिशत परिणाम ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਦੁੱਧ ਵਪਾਰੀ ਨਾਮਾਤਰ {nominalQuantity} ਲੀਟਰ ਲਈ ₹{purchasePricePerNominalQuantity} ਦਿੰਦਾ ਹੈ, ਪਰ {receivedQuantity} ਲੀਟਰ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ। ਉਹ ₹{sellingPricePerNominalQuantity} ਲੈਂਦਾ ਹੈ ਅਤੇ {deliveredQuantity} ਲੀਟਰ ਦਿੰਦਾ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਦੁੱਧ ਵਪਾਰੀ ਖਰੀਦ ਵਿੱਚ ਵੱਧ ਮਾਤਰਾ ਲੈਂਦਾ ਅਤੇ ਵਿਕਰੀ ਵਿੱਚ ਘੱਟ ਦਿੰਦਾ ਹੈ: ਨਾਮਾਤਰ {nominalQuantity} ਲੀਟਰ ਲਈ ₹{purchasePricePerNominalQuantity}, ਅਸਲ ਪ੍ਰਾਪਤੀ {receivedQuantity} ਲੀਟਰ; ਵਿਕਰੀ ₹{sellingPricePerNominalQuantity} ਵਿੱਚ {deliveredQuantity} ਲੀਟਰ। ਅਸਲ ਪ੍ਰਤੀਸ਼ਤ ਨਤੀਜਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-129": {
    "en": [
      "Flour costs ₹{costPricePerTrueQuantity} per {trueQuantity} kg. They are marked {markupPercent}% above cost, discounted by {discountPercent}%, and only {deliveredQuantity} kg are supplied per pack. Find the actual profit or loss percentage.",
      "A flour retailer marks goods costing ₹{costPricePerTrueQuantity} per {trueQuantity} kg at {markupPercent}% above cost, allows {discountPercent}% discount, and short-delivers to {deliveredQuantity} kg. What is the true percentage result?"
    ],
    "hi": [
      "आटे की लागत ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो है। उन पर {markupPercent}% बढ़ाकर अंकित मूल्य रखा जाता है, {discountPercent}% छूट दी जाती है और केवल {deliveredQuantity} किलो दिया जाता है। वास्तविक लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "एक आटा विक्रेता ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो लागत पर {markupPercent}% बढ़ाकर मूल्य अंकित करता है, {discountPercent}% छूट देता है और केवल {deliveredQuantity} किलो देता है। वास्तविक प्रतिशत परिणाम क्या है?"
    ],
    "pa": [
      "ਆਟੇ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਹੈ। ਉਨ੍ਹਾਂ 'ਤੇ {markupPercent}% ਵਧਾ ਕੇ ਅੰਕਿਤ ਮੁੱਲ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ, {discountPercent}% ਛੂਟ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਆਟਾ ਵਿਕਰੇਤਾ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਲਾਗਤ 'ਤੇ {markupPercent}% ਵਧਾ ਕੇ ਕੀਮਤ ਲਗਾਉਂਦਾ ਹੈ, {discountPercent}% ਛੂਟ ਦਿੰਦਾ ਹੈ ਅਤੇ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ। ਅਸਲ ਪ੍ਰਤੀਸ਼ਤ ਨਤੀਜਾ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-130": {
    "en": [
      "Sugar costs ₹{costPricePerTrueQuantity} per {trueQuantity} kg. A shopkeeper packs only {deliveredQuantity} kg and offers a {discountPercent}% discount on the marked price. What percentage above the full cost should he mark the packet to earn {targetRatePercent}% {targetDirection}?",
      "A packet labelled {trueQuantity} kg contains only {deliveredQuantity} kg of sugar. The shopkeeper pays ₹{costPricePerTrueQuantity} for the full weight. What markup on that cost gives {targetRatePercent}% {targetDirection} after a {discountPercent}% discount?"
    ],
    "hi": [
      "चीनी की लागत ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो है। दुकानदार पैकेट में केवल {deliveredQuantity} किलो भरता है और अंकित मूल्य पर {discountPercent}% छूट देता है। {targetRatePercent}% {targetDirection} के लिए उसे पूरे वजन की लागत से कितने प्रतिशत अधिक मूल्य अंकित करना चाहिए?",
      "पैकेट पर {trueQuantity} किलो लिखा है लेकिन उसमें केवल {deliveredQuantity} किलो चीनी है। पूरे वजन की लागत ₹{costPricePerTrueQuantity} है। {discountPercent}% छूट देने के बाद भी {targetRatePercent}% {targetDirection} पाने के लिए दुकानदार को इस लागत से कितने प्रतिशत अधिक दाम लिखना चाहिए?"
    ],
    "pa": [
      "ਖੰਡ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਹੈ। ਦੁਕਾਨਦਾਰ ਪੈਕਟ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਭਰਦਾ ਹੈ ਤੇ ਅੰਕਿਤ ਮੁੱਲ ਉੱਤੇ {discountPercent}% ਛੂਟ ਦਿੰਦਾ ਹੈ। {targetRatePercent}% {targetDirection} ਕਮਾਉਣ ਲਈ ਉਸ ਨੂੰ ਪੂਰੇ ਭਾਰ ਦੀ ਲਾਗਤ ਤੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਮੁੱਲ ਲਿਖਣਾ ਚਾਹੀਦਾ ਹੈ?",
      "ਪੈਕਟ ਉੱਤੇ {trueQuantity} ਕਿਲੋ ਲਿਖਿਆ ਹੈ ਪਰ ਉਸ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਖੰਡ ਹੈ। ਪੂਰੇ ਭਾਰ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਹੈ। {discountPercent}% ਛੂਟ ਦੇਣ ਮਗਰੋਂ ਵੀ {targetRatePercent}% {targetDirection} ਕਮਾਉਣ ਲਈ ਦੁਕਾਨਦਾਰ ਨੂੰ ਇਸ ਲਾਗਤ ਤੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਭਾਅ ਲਿਖਣਾ ਚਾਹੀਦਾ ਹੈ?"
    ]
  },
  "PNL-QL-131": {
    "en": [
      "Rice costing ₹{costPricePerTrueQuantity} per {trueQuantity} kg is marked {markupPercent}% above cost, but each packet contains only {deliveredQuantity} kg. What discount gives an actual {targetRatePercent}% {targetDirection}?",
      "A rice packet is short-filled to {deliveredQuantity} kg instead of {trueQuantity}. The true cost is ₹{costPricePerTrueQuantity} and markup is {markupPercent}%. Find the discount needed for {targetRatePercent}% actual {targetDirection}."
    ],
    "hi": [
      "चावल की लागत ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो है और मूल्य {markupPercent}% बढ़ाकर अंकित किया गया है, लेकिन प्रत्येक पैकेट में केवल {deliveredQuantity} किलो है। वास्तविक {targetRatePercent}% {targetDirection} के लिए कितनी छूट चाहिए?",
      "चावल के पैकेट में {trueQuantity} किलो की जगह केवल {deliveredQuantity} किलो है। वास्तविक लागत ₹{costPricePerTrueQuantity} और मार्कअप {markupPercent}% है। {targetRatePercent}% वास्तविक {targetDirection} के लिए आवश्यक छूट ज्ञात कीजिए।"
    ],
    "pa": [
      "ਚੌਲਾਂ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਹੈ ਅਤੇ ਕੀਮਤ {markupPercent}% ਵਧਾ ਕੇ ਲਗਾਈ ਗਈ ਹੈ, ਪਰ ਹਰ ਪੈਕਟ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਹੈ। ਅਸਲ {targetRatePercent}% {targetDirection} ਲਈ ਕਿੰਨੀ ਛੂਟ ਚਾਹੀਦੀ ਹੈ?",
      "ਚੌਲਾਂ ਦੇ ਪੈਕਟ ਵਿੱਚ {trueQuantity} ਕਿਲੋ ਦੀ ਥਾਂ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਹੈ। ਅਸਲ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਅਤੇ ਮਾਰਕਅੱਪ {markupPercent}% ਹੈ। {targetRatePercent}% ਅਸਲ {targetDirection} ਲਈ ਲੋੜੀਂਦੀ ਛੂਟ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-132": {
    "en": [
      "A dealer pays ₹{costPricePerTrueQuantity} for a {trueQuantity} kg bag of cement. He raises the price by {priceChangePercent}% but puts {shortQuantityPercent}% less cement in each bag. Find his actual profit percentage.",
      "A bag labelled {trueQuantity} kg contains {shortQuantityPercent}% less cement. The dealer charges {priceChangePercent}% above the full bag cost of ₹{costPricePerTrueQuantity}. What percentage profit does he earn?"
    ],
    "hi": [
      "एक व्यापारी {trueQuantity} किलो सीमेंट ₹{costPricePerTrueQuantity} में खरीदता है। वह दाम {priceChangePercent}% बढ़ाता है और हर बोरी में {shortQuantityPercent}% कम सीमेंट भरता है। उसका वास्तविक लाभ प्रतिशत ज्ञात कीजिए।",
      "एक बोरी पर {trueQuantity} किलो लिखा है, लेकिन उसमें {shortQuantityPercent}% कम सीमेंट है। व्यापारी पूरी बोरी की लागत ₹{costPricePerTrueQuantity} से {priceChangePercent}% अधिक लेता है। उसे कितने प्रतिशत लाभ होता है?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ {trueQuantity} ਕਿਲੋ ਸੀਮੈਂਟ ₹{costPricePerTrueQuantity} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਭਾਅ {priceChangePercent}% ਵਧਾਉਂਦਾ ਹੈ ਅਤੇ ਹਰ ਬੋਰੀ ਵਿੱਚ {shortQuantityPercent}% ਘੱਟ ਸੀਮੈਂਟ ਭਰਦਾ ਹੈ। ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਬੋਰੀ ਉੱਤੇ {trueQuantity} ਕਿਲੋ ਲਿਖਿਆ ਹੈ ਪਰ ਉਸ ਵਿੱਚ {shortQuantityPercent}% ਘੱਟ ਸੀਮੈਂਟ ਹੈ। ਵਪਾਰੀ ਪੂਰੀ ਬੋਰੀ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਤੋਂ {priceChangePercent}% ਵੱਧ ਲੈਂਦਾ ਹੈ। ਉਸ ਨੂੰ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ?"
    ]
  },
  "PNL-QL-133": {
    "en": [
      "Animal feed costs ₹{costPricePerTrueQuantity} per {trueQuantity} kg. The seller applies a {priceChangePercent}% {priceDirection} to this cost and supplies {shortQuantityPercent}% less feed than billed. Find the actual profit or loss percentage.",
      "A bag marked {trueQuantity} kg contains {shortQuantityPercent}% less feed. The price reflects a {priceChangePercent}% {priceDirection} on the full bag cost of ₹{costPricePerTrueQuantity}. What is the actual profit or loss percentage?"
    ],
    "hi": [
      "पशु-आहार की लागत ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो है। लागत पर {priceChangePercent}% की {priceDirection} करके दाम तय होता है और {shortQuantityPercent}% कम मात्रा दी जाती है। वास्तविक लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो लागत वाले पशु-आहार के दाम में {priceChangePercent}% की {priceDirection} की जाती है और {shortQuantityPercent}% कम दिया जाता है। वास्तविक प्रतिशत परिणाम ज्ञात कीजिए।"
    ],
    "pa": [
      "ਪਸ਼ੂ-ਚਾਰੇ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋਗ੍ਰਾਮ ਹੈ। ਕੀਮਤ ਵਿੱਚ {priceChangePercent}% {priceDirection} ਹੁੰਦੀ ਹੈ ਅਤੇ {shortQuantityPercent}% ਘੱਟ ਮਾਤਰਾ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋਗ੍ਰਾਮ ਲਾਗਤ ਵਾਲੇ ਪਸ਼ੂ-ਚਾਰੇ ਦੀ ਕੀਮਤ ਵਿੱਚ {priceChangePercent}% {priceDirection} ਹੁੰਦੀ ਹੈ ਅਤੇ {shortQuantityPercent}% ਘੱਟ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਅਸਲ ਪ੍ਰਤੀਸ਼ਤ ਨਤੀਜਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-134": {
    "en": [
      "A customer is billed for {trueQuantity} units but receives only {deliveredQuantity}. By what percentage does the effective unit price exceed the fair unit price?",
      "Payment is taken for {trueQuantity} units, while only {deliveredQuantity} units are supplied. Find the percentage increase in effective price per true unit."
    ],
    "hi": [
      "ग्राहक से {trueQuantity} इकाइयों का मूल्य लिया जाता है, लेकिन उसे केवल {deliveredQuantity} इकाइयाँ मिलती हैं। प्रभावी प्रति-इकाई मूल्य उचित मूल्य से कितने प्रतिशत अधिक है?",
      "भुगतान {trueQuantity} इकाइयों का लिया जाता है, जबकि केवल {deliveredQuantity} इकाइयाँ दी जाती हैं। प्रभावी प्रति-इकाई मूल्य में प्रतिशत वृद्धि ज्ञात कीजिए।"
    ],
    "pa": [
      "ਗਾਹਕ ਤੋਂ {trueQuantity} ਇਕਾਈਆਂ ਦੀ ਕੀਮਤ ਲਈ ਜਾਂਦੀ ਹੈ, ਪਰ ਉਸਨੂੰ ਸਿਰਫ਼ {deliveredQuantity} ਇਕਾਈਆਂ ਮਿਲਦੀਆਂ ਹਨ। ਪ੍ਰਭਾਵੀ ਪ੍ਰਤੀ-ਇਕਾਈ ਕੀਮਤ ਸਹੀ ਕੀਮਤ ਤੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?",
      "ਭੁਗਤਾਨ {trueQuantity} ਇਕਾਈਆਂ ਦਾ ਲਿਆ ਜਾਂਦਾ ਹੈ, ਜਦਕਿ ਸਿਰਫ਼ {deliveredQuantity} ਇਕਾਈਆਂ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਪ੍ਰਭਾਵੀ ਪ੍ਰਤੀ-ਇਕਾਈ ਕੀਮਤ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-135": {
    "en": [
      "A rice seller quotes {declaredRatePercent}% {declaredDirection} on a {trueQuantity} kg pack but wants the actual result to be {actualRatePercent}% {actualDirection}. What quantity should the pack really contain?",
      "For a nominal {trueQuantity} kg rice pack, the declared result is {declaredRatePercent}% {declaredDirection}. Find the actual pack weight needed to make the true result {actualRatePercent}% {actualDirection}."
    ],
    "hi": [
      "एक चावल विक्रेता {trueQuantity} किलो पैक पर {declaredRatePercent}% {declaredDirection} बताता है, पर वास्तविक परिणाम {actualRatePercent}% {actualDirection} चाहता है। पैक में वास्तव में कितनी मात्रा होनी चाहिए?",
      "नाममात्र {trueQuantity} किलो चावल के पैक पर घोषित परिणाम {declaredRatePercent}% {declaredDirection} है। वास्तविक {actualRatePercent}% {actualDirection} के लिए सही पैक वजन ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਚੌਲ ਵਿਕਰੇਤਾ {trueQuantity} ਕਿਲੋ ਪੈਕ 'ਤੇ {declaredRatePercent}% {declaredDirection} ਦੱਸਦਾ ਹੈ, ਪਰ ਅਸਲ ਨਤੀਜਾ {actualRatePercent}% {actualDirection} ਚਾਹੁੰਦਾ ਹੈ। ਪੈਕ ਵਿੱਚ ਅਸਲ ਵਿੱਚ ਕਿੰਨੀ ਮਾਤਰਾ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ?",
      "ਨਾਮਾਤਰ {trueQuantity} ਕਿਲੋ ਚੌਲਾਂ ਦੇ ਪੈਕ 'ਤੇ ਦੱਸਿਆ ਨਤੀਜਾ {declaredRatePercent}% {declaredDirection} ਹੈ। ਅਸਲ {actualRatePercent}% {actualDirection} ਲਈ ਸਹੀ ਪੈਕ ਭਾਰ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-136": {
    "en": [
      "A seller charges for {trueQuantity} kg of wheat but supplies {deliveredQuantity} kg and actually earns {actualRatePercent}% {actualDirection}. Find the declared profit or loss percentage on the list price.",
      "A wheat pack is billed as {trueQuantity} kg but contains {deliveredQuantity} kg. If the true result is {actualRatePercent}% {actualDirection}, what declared percentage must appear on the price list?"
    ],
    "hi": [
      "विक्रेता {trueQuantity} किलो गेहूँ का मूल्य लेता है, पर देता {deliveredQuantity} किलो है और वास्तविक परिणाम {actualRatePercent}% {actualDirection} है। सूची मूल्य पर घोषित लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "गेहूँ के पैक का बिल {trueQuantity} किलो का है, लेकिन उसमें {deliveredQuantity} किलो है। यदि वास्तविक परिणाम {actualRatePercent}% {actualDirection} है, तो मूल्य सूची पर घोषित प्रतिशत क्या होगा?"
    ],
    "pa": [
      "ਵਿਕਰੇਤਾ {trueQuantity} ਕਿਲੋ ਕਣਕ ਦੀ ਕੀਮਤ ਲੈਂਦਾ ਹੈ, ਪਰ ਦਿੰਦਾ {deliveredQuantity} ਕਿਲੋ ਹੈ ਅਤੇ ਅਸਲ ਨਤੀਜਾ {actualRatePercent}% {actualDirection} ਹੈ। ਕੀਮਤ ਸੂਚੀ 'ਤੇ ਦੱਸਿਆ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਕਣਕ ਦੇ ਪੈਕ ਦਾ ਬਿੱਲ {trueQuantity} ਕਿਲੋ ਦਾ ਹੈ, ਪਰ ਇਸ ਵਿੱਚ {deliveredQuantity} ਕਿਲੋ ਹੈ। ਜੇ ਅਸਲ ਨਤੀਜਾ {actualRatePercent}% {actualDirection} ਹੈ, ਤਾਂ ਕੀਮਤ ਸੂਚੀ 'ਤੇ ਦੱਸਿਆ ਪ੍ਰਤੀਸ਼ਤ ਕੀ ਹੋਵੇਗਾ?"
    ]
  },
  "PNL-QL-137": {
    "en": [
      "A rice seller charges ₹{quotedSellingPricePerNominalQuantity} for {trueQuantity} kg but supplies only {deliveredQuantity} kg. If the actual result is {actualRatePercent}% {actualDirection}, find the true cost price per {trueQuantity} kg.",
      "A {trueQuantity} kg rice pack is billed at ₹{quotedSellingPricePerNominalQuantity} but contains only {deliveredQuantity} kg. Given an actual {actualRatePercent}% {actualDirection}, determine the true cost of {trueQuantity} kg."
    ],
    "hi": [
      "एक चावल विक्रेता {trueQuantity} किलो के लिए ₹{quotedSellingPricePerNominalQuantity} लेता है, लेकिन केवल {deliveredQuantity} किलो देता है। यदि वास्तविक परिणाम {actualRatePercent}% {actualDirection} है, तो {trueQuantity} किलो का वास्तविक क्रय मूल्य ज्ञात कीजिए।",
      "{trueQuantity} किलो चावल के पैक का मूल्य ₹{quotedSellingPricePerNominalQuantity} लिया जाता है, लेकिन उसमें केवल {deliveredQuantity} किलो है। वास्तविक {actualRatePercent}% {actualDirection} होने पर {trueQuantity} किलो की वास्तविक लागत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਚੌਲ ਵਿਕਰੇਤਾ {trueQuantity} ਕਿਲੋ ਲਈ ₹{quotedSellingPricePerNominalQuantity} ਲੈਂਦਾ ਹੈ, ਪਰ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ। ਜੇ ਅਸਲ ਨਤੀਜਾ {actualRatePercent}% {actualDirection} ਹੈ, ਤਾਂ {trueQuantity} ਕਿਲੋ ਦਾ ਅਸਲ ਖਰੀਦ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "{trueQuantity} ਕਿਲੋ ਚੌਲਾਂ ਦੇ ਪੈਕ ਦੀ ਕੀਮਤ ₹{quotedSellingPricePerNominalQuantity} ਲਈ ਜਾਂਦੀ ਹੈ, ਪਰ ਇਸ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਹੈ। ਅਸਲ {actualRatePercent}% {actualDirection} ਹੋਣ 'ਤੇ {trueQuantity} ਕਿਲੋ ਦੀ ਅਸਲ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-138": {
    "en": [
      "A retailer charges ₹{quotedSellingPricePerNominalQuantity} for {trueQuantity} kg of flour but supplies only {deliveredQuantity} kg. The actual {actualDirection} is ₹{actualAmount}. Find the true cost price per {trueQuantity} kg.",
      "A nominal {trueQuantity} kg pack of flour is sold for ₹{quotedSellingPricePerNominalQuantity}, though only {deliveredQuantity} kg are delivered. If the actual {actualDirection} amount is ₹{actualAmount}, determine the true cost of {trueQuantity} kg."
    ],
    "hi": [
      "एक विक्रेता {trueQuantity} किलो आटे के लिए ₹{quotedSellingPricePerNominalQuantity} लेता है, लेकिन केवल {deliveredQuantity} किलो देता है। वास्तविक {actualDirection} ₹{actualAmount} है। {trueQuantity} किलो का वास्तविक क्रय मूल्य ज्ञात कीजिए।",
      "नाममात्र {trueQuantity} किलो आटे का पैक ₹{quotedSellingPricePerNominalQuantity} में बेचा जाता है, पर केवल {deliveredQuantity} किलो दिए जाते हैं। वास्तविक {actualDirection} राशि ₹{actualAmount} होने पर {trueQuantity} किलो की वास्तविक लागत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਿਕਰੇਤਾ {trueQuantity} ਕਿਲੋ ਆਟੇ ਲਈ ₹{quotedSellingPricePerNominalQuantity} ਲੈਂਦਾ ਹੈ, ਪਰ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ। ਅਸਲ {actualDirection} ₹{actualAmount} ਹੈ। {trueQuantity} ਕਿਲੋ ਦਾ ਅਸਲ ਖਰੀਦ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਨਾਮਾਤਰ {trueQuantity} ਕਿਲੋ ਆਟੇ ਦਾ ਪੈਕ ₹{quotedSellingPricePerNominalQuantity} ਵਿੱਚ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ, ਪਰ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ। ਅਸਲ {actualDirection} ਰਕਮ ₹{actualAmount} ਹੋਣ 'ਤੇ {trueQuantity} ਕਿਲੋ ਦੀ ਅਸਲ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-139": {
    "en": [
      "A pulses trader pays ₹{purchasePricePerNominalQuantity} and receives {receivedQuantity} kg. He charges ₹{sellingPricePerNominalQuantity} per nominal sale. How much should he deliver to obtain {targetRatePercent}% actual {targetDirection}?",
      "A trader buys pulses for ₹{purchasePricePerNominalQuantity} and actually receives {receivedQuantity} kg. If each nominal sale is billed at ₹{sellingPricePerNominalQuantity}, find the delivery quantity required for {targetRatePercent}% {targetDirection}."
    ],
    "hi": [
      "एक दाल व्यापारी ₹{purchasePricePerNominalQuantity} देकर {receivedQuantity} किलो प्राप्त करता है। वह प्रति नाममात्र बिक्री ₹{sellingPricePerNominalQuantity} लेता है। वास्तविक {targetRatePercent}% {targetDirection} के लिए कितनी मात्रा देनी चाहिए?",
      "एक व्यापारी दाल ₹{purchasePricePerNominalQuantity} में खरीदता है और वास्तव में {receivedQuantity} किलो पाता है। प्रत्येक बिक्री ₹{sellingPricePerNominalQuantity} में करने पर {targetRatePercent}% {targetDirection} के लिए आवश्यक वितरण मात्रा ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਦਾਲ ਵਪਾਰੀ ₹{purchasePricePerNominalQuantity} ਦੇ ਕੇ {receivedQuantity} ਕਿਲੋਗ੍ਰਾਮ ਲੈਂਦਾ ਹੈ। ਉਹ ਹਰ ਨਾਮਾਤਰ ਵਿਕਰੀ ਲਈ ₹{sellingPricePerNominalQuantity} ਲੈਂਦਾ ਹੈ। ਅਸਲ {targetRatePercent}% {targetDirection} ਲਈ ਕਿੰਨੀ ਮਾਤਰਾ ਦੇਣੀ ਚਾਹੀਦੀ ਹੈ?",
      "ਇੱਕ ਵਪਾਰੀ ਦਾਲ ₹{purchasePricePerNominalQuantity} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਅਸਲ ਵਿੱਚ {receivedQuantity} ਕਿਲੋਗ੍ਰਾਮ ਲੈਂਦਾ ਹੈ। ਹਰ ਵਿਕਰੀ ₹{sellingPricePerNominalQuantity} ਵਿੱਚ ਕਰਨ 'ਤੇ {targetRatePercent}% {targetDirection} ਲਈ ਲੋੜੀਂਦੀ ਡਿਲਿਵਰੀ ਮਾਤਰਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-140": {
    "en": [
      "A flour trader pays ₹{purchasePricePerNominalQuantity} for a purchase lot and sells at ₹{sellingPricePerNominalQuantity} while delivering {deliveredQuantity} kg. How much flour must he receive in the purchase lot to make {targetRatePercent}% actual {targetDirection}?",
      "A trader buys a flour lot for ₹{purchasePricePerNominalQuantity}, charges ₹{sellingPricePerNominalQuantity} per sale, and delivers {deliveredQuantity} kg. Find the purchase quantity needed for an actual {targetRatePercent}% {targetDirection}."
    ],
    "hi": [
      "एक आटा व्यापारी खरीद लॉट के लिए ₹{purchasePricePerNominalQuantity} देता है और बिक्री में ₹{sellingPricePerNominalQuantity} लेकर {deliveredQuantity} किलो देता है। वास्तविक {targetRatePercent}% {targetDirection} के लिए खरीद में कितनी मात्रा मिलनी चाहिए?",
      "एक व्यापारी आटे का लॉट ₹{purchasePricePerNominalQuantity} में खरीदता है, बिक्री में ₹{sellingPricePerNominalQuantity} लेता है और {deliveredQuantity} किलो देता है। वास्तविक {targetRatePercent}% {targetDirection} के लिए आवश्यक खरीद मात्रा ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਆਟਾ ਵਪਾਰੀ ਖਰੀਦ ਲਾਟ ਲਈ ₹{purchasePricePerNominalQuantity} ਦਿੰਦਾ ਹੈ ਅਤੇ ਵਿਕਰੀ ਵਿੱਚ ₹{sellingPricePerNominalQuantity} ਲੈ ਕੇ {deliveredQuantity} ਕਿਲੋਗ੍ਰਾਮ ਦਿੰਦਾ ਹੈ। ਅਸਲ {targetRatePercent}% {targetDirection} ਲਈ ਖਰੀਦ ਵਿੱਚ ਕਿੰਨੀ ਮਾਤਰਾ ਮਿਲਣੀ ਚਾਹੀਦੀ ਹੈ?",
      "ਇੱਕ ਵਪਾਰੀ ਆਟੇ ਦਾ ਲਾਟ ₹{purchasePricePerNominalQuantity} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ, ਵਿਕਰੀ ਵਿੱਚ ₹{sellingPricePerNominalQuantity} ਲੈਂਦਾ ਹੈ ਅਤੇ {deliveredQuantity} ਕਿਲੋਗ੍ਰਾਮ ਦਿੰਦਾ ਹੈ। ਅਸਲ {targetRatePercent}% {targetDirection} ਲਈ ਲੋੜੀਂਦੀ ਖਰੀਦ ਮਾਤਰਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-141": {
    "en": [
      "A customer is charged ₹{quotedSellingPricePerNominalQuantity} for {trueQuantity} units but receives only {deliveredQuantity}. Find the effective price per true {trueQuantity} units.",
      "A bill of ₹{quotedSellingPricePerNominalQuantity} is raised for {trueQuantity} units, though only {deliveredQuantity} units are supplied. What is the effective price for a true {trueQuantity}-unit quantity?"
    ],
    "hi": [
      "ग्राहक से {trueQuantity} इकाइयों के लिए ₹{quotedSellingPricePerNominalQuantity} लिया जाता है, पर उसे केवल {deliveredQuantity} इकाइयाँ मिलती हैं। वास्तविक {trueQuantity} इकाइयों का प्रभावी मूल्य ज्ञात कीजिए।",
      "{trueQuantity} इकाइयों के लिए ₹{quotedSellingPricePerNominalQuantity} का बिल बनाया जाता है, जबकि केवल {deliveredQuantity} इकाइयाँ दी जाती हैं। वास्तविक {trueQuantity} इकाइयों का प्रभावी मूल्य क्या है?"
    ],
    "pa": [
      "ਗਾਹਕ ਤੋਂ {trueQuantity} ਇਕਾਈਆਂ ਲਈ ₹{quotedSellingPricePerNominalQuantity} ਲਿਆ ਜਾਂਦਾ ਹੈ, ਪਰ ਉਸਨੂੰ ਸਿਰਫ਼ {deliveredQuantity} ਇਕਾਈਆਂ ਮਿਲਦੀਆਂ ਹਨ। ਅਸਲ {trueQuantity} ਇਕਾਈਆਂ ਦੀ ਪ੍ਰਭਾਵੀ ਕੀਮਤ ਪਤਾ ਕਰੋ।",
      "{trueQuantity} ਇਕਾਈਆਂ ਲਈ ₹{quotedSellingPricePerNominalQuantity} ਦਾ ਬਿੱਲ ਬਣਾਇਆ ਜਾਂਦਾ ਹੈ, ਜਦਕਿ ਸਿਰਫ਼ {deliveredQuantity} ਇਕਾਈਆਂ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਅਸਲ {trueQuantity} ਇਕਾਈਆਂ ਦੀ ਪ੍ਰਭਾਵੀ ਕੀਮਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-143": {
    "en": [
      "The true cost of {trueQuantity} packaged items is ₹{costPricePerTrueQuantity}. A seller charges ₹{quotedSellingPricePerNominalQuantity} for {trueQuantity} items but puts only {deliveredQuantity} in the carton. Find the actual profit percentage.",
      "A carton is billed as {trueQuantity} items for ₹{quotedSellingPricePerNominalQuantity}, although it contains only {deliveredQuantity}. If {trueQuantity} items cost ₹{costPricePerTrueQuantity}, determine the real profit percentage."
    ],
    "hi": [
      "{trueQuantity} पैक की गई वस्तुओं की वास्तविक लागत ₹{costPricePerTrueQuantity} है। विक्रेता {trueQuantity} वस्तुओं के लिए ₹{quotedSellingPricePerNominalQuantity} लेता है, लेकिन डिब्बे में केवल {deliveredQuantity} रखता है। वास्तविक लाभ प्रतिशत ज्ञात कीजिए।",
      "कार्टन का बिल {trueQuantity} वस्तुओं के लिए ₹{quotedSellingPricePerNominalQuantity} बनाया जाता है, जबकि उसमें केवल {deliveredQuantity} वस्तुएँ हैं। यदि {trueQuantity} वस्तुओं की लागत ₹{costPricePerTrueQuantity} है, तो वास्तविक लाभ प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "{trueQuantity} ਪੈਕ ਕੀਤੀਆਂ ਵਸਤਾਂ ਦੀ ਅਸਲ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਹੈ। ਵਿਕਰੇਤਾ {trueQuantity} ਵਸਤਾਂ ਲਈ ₹{quotedSellingPricePerNominalQuantity} ਲੈਂਦਾ ਹੈ, ਪਰ ਡੱਬੇ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਰੱਖਦਾ ਹੈ। ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਕਾਰਟਨ ਦਾ ਬਿੱਲ {trueQuantity} ਵਸਤਾਂ ਲਈ ₹{quotedSellingPricePerNominalQuantity} ਬਣਾਇਆ ਜਾਂਦਾ ਹੈ, ਜਦਕਿ ਇਸ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਵਸਤਾਂ ਹਨ। ਜੇ {trueQuantity} ਵਸਤਾਂ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਹੈ, ਤਾਂ ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-144": {
    "en": [
      "A cloth merchant charges for {trueQuantity} cm, but the measuring rod marked as one metre is only {deliveredQuantity} cm long. Find the percentage overcharge.",
      "A customer pays for {trueQuantity} cm of cloth while the seller's 'metre' measure is actually {deliveredQuantity} cm. By what percentage is the customer effectively overcharged?"
    ],
    "hi": [
      "कपड़ा व्यापारी {trueQuantity} सेमी का मूल्य लेता है, लेकिन एक मीटर बताई गई माप-छड़ी केवल {deliveredQuantity} सेमी लंबी है। प्रतिशत अधिक वसूली ज्ञात कीजिए।",
      "ग्राहक {trueQuantity} सेमी कपड़े का भुगतान करता है, जबकि विक्रेता की 'मीटर' माप वास्तव में {deliveredQuantity} सेमी है। ग्राहक से प्रभावी रूप से कितने प्रतिशत अधिक लिया गया?"
    ],
    "pa": [
      "ਕੱਪੜਾ ਵਪਾਰੀ {trueQuantity} ਸੈਂਟੀਮੀਟਰ ਦੀ ਕੀਮਤ ਲੈਂਦਾ ਹੈ, ਪਰ ਇੱਕ ਮੀਟਰ ਦੱਸੀ ਮਾਪ-ਛੜੀ ਸਿਰਫ਼ {deliveredQuantity} ਸੈਂਟੀਮੀਟਰ ਲੰਬੀ ਹੈ। ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਵਸੂਲੀ ਪਤਾ ਕਰੋ।",
      "ਗਾਹਕ {trueQuantity} ਸੈਂਟੀਮੀਟਰ ਕੱਪੜੇ ਦਾ ਭੁਗਤਾਨ ਕਰਦਾ ਹੈ, ਜਦਕਿ ਵਿਕਰੇਤਾ ਦੀ 'ਮੀਟਰ' ਮਾਪ ਅਸਲ ਵਿੱਚ {deliveredQuantity} ਸੈਂਟੀਮੀਟਰ ਹੈ। ਗਾਹਕ ਤੋਂ ਪ੍ਰਭਾਵੀ ਤੌਰ 'ਤੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਲਿਆ ਗਿਆ?"
    ]
  },
  "PNL-QL-150": {
    "en": [
      "A workshop buys a machine for ₹{purchasePrice} and additionally spends ₹{repairExpense} on repairs, ₹{transportExpense} on transport, and ₹{installationExpense} on installation. Find the effective cost.",
      "A machine is purchased for ₹{purchasePrice}. Repair, transport and installation expenses are ₹{repairExpense}, ₹{transportExpense} and ₹{installationExpense}. What is its total effective cost?"
    ],
    "hi": [
      "एक कार्यशाला मशीन ₹{purchasePrice} में खरीदती है और मरम्मत पर ₹{repairExpense}, परिवहन पर ₹{transportExpense} तथा स्थापना पर ₹{installationExpense} खर्च करती है। प्रभावी लागत ज्ञात कीजिए।",
      "मशीन का क्रय मूल्य ₹{purchasePrice} है। मरम्मत, परिवहन और स्थापना खर्च क्रमशः ₹{repairExpense}, ₹{transportExpense} और ₹{installationExpense} हैं। कुल प्रभावी लागत क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਵਰਕਸ਼ਾਪ ਮਸ਼ੀਨ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਦੀ ਹੈ ਅਤੇ ਮੁਰੰਮਤ 'ਤੇ ₹{repairExpense}, ਆਵਾਜਾਈ 'ਤੇ ₹{transportExpense} ਅਤੇ ਇੰਸਟਾਲੇਸ਼ਨ 'ਤੇ ₹{installationExpense} ਖਰਚਦੀ ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "ਮਸ਼ੀਨ ਦਾ ਖਰੀਦ ਮੁੱਲ ₹{purchasePrice} ਹੈ। ਮੁਰੰਮਤ, ਆਵਾਜਾਈ ਅਤੇ ਇੰਸਟਾਲੇਸ਼ਨ ਖਰਚ ਕ੍ਰਮਵਾਰ ₹{repairExpense}, ₹{transportExpense} ਅਤੇ ₹{installationExpense} ਹਨ। ਕੁੱਲ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-151": {
    "en": [
      "Display equipment costs ₹{purchasePrice}. Setup expenses are {overheadPercent}% of the purchase price. Find the effective cost.",
      "A retailer buys display equipment for ₹{purchasePrice} and incurs setup overhead equal to {overheadPercent}% of purchase price. What is the total effective cost?"
    ],
    "hi": [
      "डिस्प्ले उपकरण का क्रय मूल्य ₹{purchasePrice} है। सेटअप खर्च क्रय मूल्य का {overheadPercent}% है। प्रभावी लागत ज्ञात कीजिए।",
      "एक खुदरा विक्रेता डिस्प्ले उपकरण ₹{purchasePrice} में खरीदता है और सेटअप ओवरहेड क्रय मूल्य का {overheadPercent}% है। कुल प्रभावी लागत क्या है?"
    ],
    "pa": [
      "ਡਿਸਪਲੇ ਉਪਕਰਣ ਦਾ ਖਰੀਦ ਮੁੱਲ ₹{purchasePrice} ਹੈ। ਸੈਟਅੱਪ ਖਰਚ ਖਰੀਦ ਮੁੱਲ ਦਾ {overheadPercent}% ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਰਿਟੇਲਰ ਡਿਸਪਲੇ ਉਪਕਰਣ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਸੈਟਅੱਪ ਓਵਰਹੈੱਡ ਖਰੀਦ ਮੁੱਲ ਦਾ {overheadPercent}% ਹੈ। ਕੁੱਲ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-152": {
    "en": [
      "Used equipment is bought for ₹{purchasePrice} and ₹{expenses} is spent to make it sale-ready. At what price should it be sold for {profitPercent}% profit on effective cost?",
      "A dealer's effective cost includes ₹{purchasePrice} purchase price plus ₹{expenses} preparation expenses. Find the selling price required for {profitPercent}% profit."
    ],
    "hi": [
      "पुराना उपकरण ₹{purchasePrice} में खरीदा जाता है और उसे बिक्री योग्य बनाने पर ₹{expenses} खर्च होते हैं। प्रभावी लागत पर {profitPercent}% लाभ के लिए विक्रय मूल्य ज्ञात कीजिए।",
      "डीलर की प्रभावी लागत में ₹{purchasePrice} का क्रय मूल्य और ₹{expenses} की तैयारी लागत शामिल है। {profitPercent}% लाभ के लिए आवश्यक विक्रय मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਪੁਰਾਣਾ ਉਪਕਰਣ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ ਵਿਕਰੀ ਲਈ ਤਿਆਰ ਕਰਨ 'ਤੇ ₹{expenses} ਖਰਚ ਹੁੰਦਾ ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {profitPercent}% ਮੁਨਾਫ਼ੇ ਲਈ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਡੀਲਰ ਦੀ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਵਿੱਚ ₹{purchasePrice} ਦਾ ਖਰੀਦ ਮੁੱਲ ਅਤੇ ₹{expenses} ਦੀ ਤਿਆਰੀ ਲਾਗਤ ਸ਼ਾਮਲ ਹੈ। {profitPercent}% ਮੁਨਾਫ਼ੇ ਲਈ ਲੋੜੀਂਦਾ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-153": {
    "en": [
      "A damaged appliance is bought for ₹{purchasePrice} and restored at a cost of ₹{expenses}. What selling price gives a {lossPercent}% loss on effective cost?",
      "A trader spends ₹{purchasePrice} to buy a damaged appliance and ₹{expenses} to restore it. Find the selling price corresponding to {lossPercent}% loss on total effective cost."
    ],
    "hi": [
      "एक खराब उपकरण ₹{purchasePrice} में खरीदा जाता है और उसकी मरम्मत पर ₹{expenses} खर्च होते हैं। प्रभावी लागत पर {lossPercent}% हानि के लिए विक्रय मूल्य ज्ञात कीजिए।",
      "व्यापारी खराब उपकरण ₹{purchasePrice} में खरीदता है और उसे ठीक करने पर ₹{expenses} खर्च करता है। कुल प्रभावी लागत पर {lossPercent}% हानि के अनुरूप विक्रय मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਖਰਾਬ ਉਪਕਰਣ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਇਸਦੀ ਮੁਰੰਮਤ 'ਤੇ ₹{expenses} ਖਰਚ ਹੁੰਦਾ ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {lossPercent}% ਘਾਟੇ ਲਈ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਵਪਾਰੀ ਖਰਾਬ ਉਪਕਰਣ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ ਠੀਕ ਕਰਨ 'ਤੇ ₹{expenses} ਖਰਚਦਾ ਹੈ। ਕੁੱਲ ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {lossPercent}% ਘਾਟੇ ਦੇ ਅਨੁਸਾਰ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-154": {
    "en": [
      "An antique desk is bought for ₹{purchasePrice}, restored for ₹{expenses}, and sold for ₹{sellingPrice}. Find the percentage gain or loss on effective cost.",
      "A desk costs ₹{purchasePrice} initially and needs ₹{expenses} restoration expense before being sold for ₹{sellingPrice}. Calculate the profit or loss percentage on total effective cost."
    ],
    "hi": [
      "एक पुरानी मेज ₹{purchasePrice} में खरीदी जाती है, उसकी बहाली पर ₹{expenses} खर्च होते हैं और उसे ₹{sellingPrice} में बेचा जाता है। प्रभावी लागत पर लाभ या हानि प्रतिशत ज्ञात कीजिए।",
      "मेज की प्रारंभिक लागत ₹{purchasePrice} है और बहाली खर्च ₹{expenses} है। इसे ₹{sellingPrice} में बेचने पर कुल प्रभावी लागत पर लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਪੁਰਾਣੀ ਮੇਜ਼ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦੀ ਜਾਂਦੀ ਹੈ, ਇਸਦੀ ਮੁਰੰਮਤ 'ਤੇ ₹{expenses} ਖਰਚ ਹੁੰਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਮੇਜ਼ ਦੀ ਸ਼ੁਰੂਆਤੀ ਲਾਗਤ ₹{purchasePrice} ਹੈ ਅਤੇ ਮੁਰੰਮਤ ਖਰਚ ₹{expenses} ਹੈ। ਇਸਨੂੰ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਣ 'ਤੇ ਕੁੱਲ ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-155": {
    "en": [
      "A second-hand generator is bought for ₹{purchasePrice} and is expected to sell for ₹{sellingPrice}. What is the maximum additional expense allowed if the final result must be {targetRatePercent}% {targetDirection} on effective cost?",
      "A dealer pays ₹{purchasePrice} for a second-hand generator and plans to sell it for ₹{sellingPrice}. Find the greatest extra expense that still allows {targetRatePercent}% {targetDirection} on total effective cost."
    ],
    "hi": [
      "एक पुराना जनरेटर ₹{purchasePrice} में खरीदा जाता है और ₹{sellingPrice} में बेचा जाना है। यदि प्रभावी लागत पर अंतिम परिणाम {targetRatePercent}% {targetDirection} होना चाहिए, तो अधिकतम अतिरिक्त खर्च कितना हो सकता है?",
      "डीलर पुराने जनरेटर के लिए ₹{purchasePrice} देता है और उसे ₹{sellingPrice} में बेचने की योजना है। कुल प्रभावी लागत पर {targetRatePercent}% {targetDirection} बनाए रखने के लिए अधिकतम अतिरिक्त खर्च ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਪੁਰਾਣਾ ਜਨਰੇਟਰ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਿਆ ਜਾਣਾ ਹੈ। ਜੇ ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ ਅੰਤਿਮ ਨਤੀਜਾ {targetRatePercent}% {targetDirection} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਤਾਂ ਵੱਧ ਤੋਂ ਵੱਧ ਵਾਧੂ ਖਰਚ ਕਿੰਨਾ ਹੋ ਸਕਦਾ ਹੈ?",
      "ਡੀਲਰ ਪੁਰਾਣੇ ਜਨਰੇਟਰ ਲਈ ₹{purchasePrice} ਦਿੰਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਣ ਦੀ ਯੋਜਨਾ ਹੈ। ਕੁੱਲ ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {targetRatePercent}% {targetDirection} ਬਣਾਈ ਰੱਖਣ ਲਈ ਵੱਧ ਤੋਂ ਵੱਧ ਵਾਧੂ ਖਰਚ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-156": {
    "en": [
      "A bakery spends ₹{totalInputCost} to produce {inputQuantity} units, but {wastedQuantity} units are lost during preparation. Find the effective cost per usable unit.",
      "Ingredients cost ₹{totalInputCost} for {inputQuantity} units of planned output. If {wastedQuantity} units are wasted, what is the effective cost of each usable unit?"
    ],
    "hi": [
      "एक बेकरी {inputQuantity} इकाइयों के लिए ₹{totalInputCost} खर्च करती है, लेकिन तैयारी में {wastedQuantity} इकाइयाँ खराब हो जाती हैं। प्रति उपयोगी इकाई प्रभावी लागत ज्ञात कीजिए।",
      "{inputQuantity} इकाइयों के नियोजित उत्पादन के लिए सामग्री की लागत ₹{totalInputCost} है। यदि {wastedQuantity} इकाइयाँ नष्ट हो जाएँ, तो प्रत्येक उपयोगी इकाई की प्रभावी लागत क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਬੇਕਰੀ {inputQuantity} ਇਕਾਈਆਂ ਲਈ ₹{totalInputCost} ਖਰਚਦੀ ਹੈ, ਪਰ ਤਿਆਰੀ ਦੌਰਾਨ {wastedQuantity} ਇਕਾਈਆਂ ਖਰਾਬ ਹੋ ਜਾਂਦੀਆਂ ਹਨ। ਪ੍ਰਤੀ ਵਰਤਣਯੋਗ ਇਕਾਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "{inputQuantity} ਇਕਾਈਆਂ ਦੇ ਯੋਜਿਤ ਉਤਪਾਦਨ ਲਈ ਸਮੱਗਰੀ ਦੀ ਲਾਗਤ ₹{totalInputCost} ਹੈ। ਜੇ {wastedQuantity} ਇਕਾਈਆਂ ਨਸ਼ਟ ਹੋ ਜਾਣ, ਤਾਂ ਹਰ ਵਰਤਣਯੋਗ ਇਕਾਈ ਦੀ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-157": {
    "en": [
      "A food-processing batch costs ₹{totalInputCost} for {inputQuantity} input units. After {wastedQuantity} units are lost, at what price should each usable unit be sold for {targetRatePercent}% {targetDirection}?",
      "A batch has total input cost ₹{totalInputCost} and starts with {inputQuantity} units; {wastedQuantity} are lost. Find the selling price per usable unit required for {targetRatePercent}% overall {targetDirection}."
    ],
    "hi": [
      "खाद्य-प्रसंस्करण बैच की लागत ₹{totalInputCost} है और प्रारंभिक मात्रा {inputQuantity} इकाइयाँ है। {wastedQuantity} इकाइयाँ नष्ट हो जाती हैं। {targetRatePercent}% {targetDirection} के लिए प्रति उपयोगी इकाई विक्रय मूल्य ज्ञात कीजिए।",
      "बैच की कुल इनपुट लागत ₹{totalInputCost} है और शुरुआत में {inputQuantity} इकाइयाँ हैं; {wastedQuantity} इकाइयाँ नष्ट हो जाती हैं। कुल {targetRatePercent}% {targetDirection} के लिए प्रति उपयोगी इकाई आवश्यक विक्रय मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਖਾਦ-ਪ੍ਰੋਸੈਸਿੰਗ ਬੈਚ ਦੀ ਲਾਗਤ ₹{totalInputCost} ਹੈ ਅਤੇ ਸ਼ੁਰੂਆਤੀ ਮਾਤਰਾ {inputQuantity} ਇਕਾਈਆਂ ਹੈ। {wastedQuantity} ਇਕਾਈਆਂ ਨਸ਼ਟ ਹੋ ਜਾਂਦੀਆਂ ਹਨ। {targetRatePercent}% {targetDirection} ਲਈ ਪ੍ਰਤੀ ਵਰਤਣਯੋਗ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਬੈਚ ਦੀ ਕੁੱਲ ਇਨਪੁੱਟ ਲਾਗਤ ₹{totalInputCost} ਹੈ ਅਤੇ ਸ਼ੁਰੂ ਵਿੱਚ {inputQuantity} ਇਕਾਈਆਂ ਹਨ; {wastedQuantity} ਇਕਾਈਆਂ ਨਸ਼ਟ ਹੋ ਜਾਂਦੀਆਂ ਹਨ। ਕੁੱਲ {targetRatePercent}% {targetDirection} ਲਈ ਪ੍ਰਤੀ ਵਰਤਣਯੋਗ ਇਕਾਈ ਲੋੜੀਂਦਾ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-158": {
    "en": [
      "A factory has fixed cost ₹{fixedCost}, variable cost ₹{variableCostPerUnit} per unit, and selling price ₹{sellingPricePerUnit} per unit. Find the minimum break-even quantity.",
      "With fixed cost ₹{fixedCost}, variable cost ₹{variableCostPerUnit} and unit selling price ₹{sellingPricePerUnit}, how many units must be sold to break even?"
    ],
    "hi": [
      "एक कारखाने की स्थिर लागत ₹{fixedCost}, प्रति इकाई परिवर्ती लागत ₹{variableCostPerUnit} और विक्रय मूल्य ₹{sellingPricePerUnit} है। न्यूनतम ब्रेक-ईवन मात्रा ज्ञात कीजिए।",
      "स्थिर लागत ₹{fixedCost}, परिवर्ती लागत ₹{variableCostPerUnit} और प्रति इकाई विक्रय मूल्य ₹{sellingPricePerUnit} होने पर ब्रेक-ईवन के लिए कितनी इकाइयाँ बेचनी होंगी?"
    ],
    "pa": [
      "ਇੱਕ ਫੈਕਟਰੀ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost}, ਪ੍ਰਤੀ ਇਕਾਈ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ₹{sellingPricePerUnit} ਹੈ। ਘੱਟੋ-ਘੱਟ ਬ੍ਰੇਕ-ਈਵਨ ਮਾਤਰਾ ਪਤਾ ਕਰੋ।",
      "ਸਥਿਰ ਲਾਗਤ ₹{fixedCost}, ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਅਤੇ ਪ੍ਰਤੀ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ₹{sellingPricePerUnit} ਹੋਣ 'ਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਕਿੰਨੀਆਂ ਇਕਾਈਆਂ ਵੇਚਣੀਆਂ ਪੈਣਗੀਆਂ?"
    ]
  },
  "PNL-QL-159": {
    "en": [
      "A printing press has fixed cost ₹{fixedCost}. Each booklet costs ₹{variableCostPerUnit} to print and sells for ₹{sellingPricePerUnit}. How many must be sold to earn at least ₹{targetProfit}?",
      "Booklets sell for ₹{sellingPricePerUnit} each and cost ₹{variableCostPerUnit} each to print, while fixed cost is ₹{fixedCost}. Find the minimum sales quantity for a profit of ₹{targetProfit}."
    ],
    "hi": [
      "एक प्रिंटिंग प्रेस की स्थिर लागत ₹{fixedCost} है। प्रत्येक पुस्तिका की परिवर्ती लागत ₹{variableCostPerUnit} और विक्रय मूल्य ₹{sellingPricePerUnit} है। कम से कम ₹{targetProfit} लाभ के लिए कितनी पुस्तिकाएँ बेचनी होंगी?",
      "प्रत्येक पुस्तिका ₹{sellingPricePerUnit} में बिकती है और छपाई लागत ₹{variableCostPerUnit} है, जबकि स्थिर लागत ₹{fixedCost} है। ₹{targetProfit} लाभ के लिए न्यूनतम बिक्री मात्रा ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਪ੍ਰਿੰਟਿੰਗ ਪ੍ਰੈੱਸ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ। ਹਰ ਪੁਸਤਿਕਾ ਦੀ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ₹{sellingPricePerUnit} ਹੈ। ਘੱਟੋ-ਘੱਟ ₹{targetProfit} ਮੁਨਾਫ਼ੇ ਲਈ ਕਿੰਨੀਆਂ ਪੁਸਤਿਕਾਵਾਂ ਵੇਚਣੀਆਂ ਪੈਣਗੀਆਂ?",
      "ਹਰ ਪੁਸਤਿਕਾ ₹{sellingPricePerUnit} ਵਿੱਚ ਵਿਕਦੀ ਹੈ ਅਤੇ ਛਪਾਈ ਲਾਗਤ ₹{variableCostPerUnit} ਹੈ, ਜਦਕਿ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ। ₹{targetProfit} ਮੁਨਾਫ਼ੇ ਲਈ ਘੱਟੋ-ਘੱਟ ਵਿਕਰੀ ਮਾਤਰਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-160": {
    "en": [
      "A workshop has fixed cost ₹{fixedCost} and variable cost ₹{variableCostPerUnit} per unit. If {quantity} units are produced and sold, find the break-even selling price per unit.",
      "For an output of {quantity} units, fixed cost is ₹{fixedCost} and variable cost is ₹{variableCostPerUnit} per unit. What unit selling price gives break even?"
    ],
    "hi": [
      "एक कार्यशाला की स्थिर लागत ₹{fixedCost} और प्रति इकाई परिवर्ती लागत ₹{variableCostPerUnit} है। यदि {quantity} इकाइयाँ बनाई और बेची जाएँ, तो ब्रेक-ईवन विक्रय मूल्य प्रति इकाई ज्ञात कीजिए।",
      "{quantity} इकाइयों के उत्पादन पर स्थिर लागत ₹{fixedCost} और प्रति इकाई परिवर्ती लागत ₹{variableCostPerUnit} है। ब्रेक-ईवन के लिए प्रति इकाई विक्रय मूल्य क्या होगा?"
    ],
    "pa": [
      "ਇੱਕ ਵਰਕਸ਼ਾਪ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਅਤੇ ਪ੍ਰਤੀ ਇਕਾਈ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਹੈ। ਜੇ {quantity} ਇਕਾਈਆਂ ਬਣਾਈਆਂ ਅਤੇ ਵੇਚੀਆਂ ਜਾਣ, ਤਾਂ ਬ੍ਰੇਕ-ਈਵਨ ਵਿਕਰੀ ਮੁੱਲ ਪ੍ਰਤੀ ਇਕਾਈ ਪਤਾ ਕਰੋ।",
      "{quantity} ਇਕਾਈਆਂ ਦੇ ਉਤਪਾਦਨ 'ਤੇ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਅਤੇ ਪ੍ਰਤੀ ਇਕਾਈ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਹੈ। ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਪ੍ਰਤੀ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੋਵੇਗਾ?"
    ]
  },
  "PNL-QL-161": {
    "en": [
      "A trader buys one asset for ₹{firstCostPrice} and sells it for ₹{firstSellingPrice}, making a loss. He buys a second asset for ₹{secondCostPrice}. At what price should the second asset be sold so that both transactions together break even?",
      "The first asset costs ₹{firstCostPrice} and is sold for ₹{firstSellingPrice}. A second asset costs ₹{secondCostPrice}. Find its required selling price to recover the first loss and break even overall."
    ],
    "hi": [
      "एक व्यापारी पहली संपत्ति ₹{firstCostPrice} में खरीदकर ₹{firstSellingPrice} में बेचता है और हानि होती है। दूसरी संपत्ति का क्रय मूल्य ₹{secondCostPrice} है। दोनों लेन-देन मिलाकर ब्रेक-ईवन के लिए दूसरी संपत्ति का विक्रय मूल्य ज्ञात कीजिए।",
      "पहली संपत्ति की लागत ₹{firstCostPrice} और विक्रय मूल्य ₹{firstSellingPrice} है। दूसरी संपत्ति की लागत ₹{secondCostPrice} है। पहली हानि की भरपाई कर कुल ब्रेक-ईवन के लिए आवश्यक विक्रय मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਪਹਿਲੀ ਸੰਪਤੀ ₹{firstCostPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ ਅਤੇ ਘਾਟਾ ਹੁੰਦਾ ਹੈ। ਦੂਜੀ ਸੰਪਤੀ ਦਾ ਖਰੀਦ ਮੁੱਲ ₹{secondCostPrice} ਹੈ। ਦੋਵੇਂ ਲੈਣ-ਦੇਣ ਮਿਲਾ ਕੇ ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਦੂਜੀ ਸੰਪਤੀ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਪਹਿਲੀ ਸੰਪਤੀ ਦੀ ਲਾਗਤ ₹{firstCostPrice} ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ₹{firstSellingPrice} ਹੈ। ਦੂਜੀ ਸੰਪਤੀ ਦੀ ਲਾਗਤ ₹{secondCostPrice} ਹੈ। ਪਹਿਲੇ ਘਾਟੇ ਦੀ ਭਰਪਾਈ ਕਰਕੇ ਕੁੱਲ ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਲੋੜੀਂਦਾ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-162": {
    "en": [
      "A trader buys one item for ₹{firstCostPrice} and sells it for ₹{firstSellingPrice}. A second item costs ₹{secondCostPrice}. Find the selling price of the second item needed for an overall {targetRatePercent}% {targetDirection}.",
      "The first transaction is ₹{firstCostPrice} cost and ₹{firstSellingPrice} sale; another item costs ₹{secondCostPrice}. What second selling price will make the combined result {targetRatePercent}% {targetDirection}?"
    ],
    "hi": [
      "एक व्यापारी पहली वस्तु ₹{firstCostPrice} में खरीदकर ₹{firstSellingPrice} में बेचता है। दूसरी वस्तु की लागत ₹{secondCostPrice} है। कुल {targetRatePercent}% {targetDirection} के लिए दूसरी वस्तु का आवश्यक विक्रय मूल्य ज्ञात कीजिए।",
      "पहले लेन-देन में लागत ₹{firstCostPrice} और बिक्री ₹{firstSellingPrice} है; दूसरी वस्तु की लागत ₹{secondCostPrice} है। संयुक्त परिणाम {targetRatePercent}% {targetDirection} करने के लिए दूसरी बिक्री कितनी होनी चाहिए?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਪਹਿਲੀ ਵਸਤ ₹{firstCostPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ। ਦੂਜੀ ਵਸਤ ਦੀ ਲਾਗਤ ₹{secondCostPrice} ਹੈ। ਕੁੱਲ {targetRatePercent}% {targetDirection} ਲਈ ਦੂਜੀ ਵਸਤ ਦਾ ਲੋੜੀਂਦਾ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਪਹਿਲੇ ਲੈਣ-ਦੇਣ ਵਿੱਚ ਲਾਗਤ ₹{firstCostPrice} ਅਤੇ ਵਿਕਰੀ ₹{firstSellingPrice} ਹੈ; ਦੂਜੀ ਵਸਤ ਦੀ ਲਾਗਤ ₹{secondCostPrice} ਹੈ। ਮਿਲਿਆ-ਜੁਲਿਆ ਨਤੀਜਾ {targetRatePercent}% {targetDirection} ਕਰਨ ਲਈ ਦੂਜੀ ਵਿਕਰੀ ਕਿੰਨੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ?"
    ]
  },
  "PNL-QL-163": {
    "en": [
      "A transaction recovers ₹{totalRecovery}, which represents {ratePercent}% {direction} on effective cost. Find the effective cost.",
      "The total recovery is ₹{totalRecovery} at {ratePercent}% {direction} relative to effective cost. What was the effective cost?"
    ],
    "hi": [
      "एक लेन-देन में ₹{totalRecovery} की वसूली होती है, जो प्रभावी लागत पर {ratePercent}% {direction} दर्शाती है। प्रभावी लागत ज्ञात कीजिए।",
      "कुल वसूली ₹{totalRecovery} है और यह प्रभावी लागत के सापेक्ष {ratePercent}% {direction} है। प्रभावी लागत क्या थी?"
    ],
    "pa": [
      "ਇੱਕ ਲੈਣ-ਦੇਣ ਵਿੱਚ ₹{totalRecovery} ਦੀ ਵਸੂਲੀ ਹੁੰਦੀ ਹੈ, ਜੋ ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {ratePercent}% {direction} ਦਰਸਾਉਂਦੀ ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "ਕੁੱਲ ਵਸੂਲੀ ₹{totalRecovery} ਹੈ ਅਤੇ ਇਹ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਦੇ ਮੁਕਾਬਲੇ {ratePercent}% {direction} ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਕੀ ਸੀ?"
    ]
  },
  "PNL-QL-164": {
    "en": [
      "Solar equipment is bought for ₹{purchasePrice}. Flat expenses are {flatExpenses}, followed by {overheadPercent}% overhead on {overheadBase}. Find the effective cost.",
      "A solar installation starts with purchase price ₹{purchasePrice}, adds flat expenses {flatExpenses}, then applies {overheadPercent}% overhead on {overheadBase}. What is the final effective cost?"
    ],
    "hi": [
      "सौर उपकरण ₹{purchasePrice} में खरीदा जाता है। निश्चित खर्च {flatExpenses} हैं और इसके बाद {overheadBase} पर {overheadPercent}% ओवरहेड लगता है। प्रभावी लागत ज्ञात कीजिए।",
      "सौर स्थापना की खरीद कीमत ₹{purchasePrice} है, निश्चित खर्च {flatExpenses} जोड़े जाते हैं और फिर {overheadBase} पर {overheadPercent}% ओवरहेड लगाया जाता है। अंतिम प्रभावी लागत क्या है?"
    ],
    "pa": [
      "ਸੋਲਰ ਉਪਕਰਣ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਿਆ ਜਾਂਦਾ ਹੈ। ਨਿਸ਼ਚਿਤ ਖਰਚ {flatExpenses} ਹਨ ਅਤੇ ਇਸ ਤੋਂ ਬਾਅਦ {overheadBase} 'ਤੇ {overheadPercent}% ਓਵਰਹੈੱਡ ਲੱਗਦਾ ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "ਸੋਲਰ ਇੰਸਟਾਲੇਸ਼ਨ ਦੀ ਖਰੀਦ ਕੀਮਤ ₹{purchasePrice} ਹੈ, ਨਿਸ਼ਚਿਤ ਖਰਚ {flatExpenses} ਜੋੜੇ ਜਾਂਦੇ ਹਨ ਅਤੇ ਫਿਰ {overheadBase} 'ਤੇ {overheadPercent}% ਓਵਰਹੈੱਡ ਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਅੰਤਿਮ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-165": {
    "en": [
      "An asset is purchased for ₹{purchasePrice} and its final effective cost is ₹{effectiveCost}. Find the total additional expense.",
      "The purchase price is ₹{purchasePrice}, while effective cost after all expenses is ₹{effectiveCost}. How much extra cost was added?"
    ],
    "hi": [
      "एक संपत्ति ₹{purchasePrice} में खरीदी जाती है और उसकी अंतिम प्रभावी लागत ₹{effectiveCost} है। कुल अतिरिक्त खर्च ज्ञात कीजिए।",
      "क्रय मूल्य ₹{purchasePrice} है, जबकि सभी खर्चों के बाद प्रभावी लागत ₹{effectiveCost} है। कितनी अतिरिक्त लागत जुड़ी?"
    ],
    "pa": [
      "ਇੱਕ ਸੰਪਤੀ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਇਸਦੀ ਅੰਤਿਮ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} ਹੈ। ਕੁੱਲ ਵਾਧੂ ਖਰਚ ਪਤਾ ਕਰੋ।",
      "ਖਰੀਦ ਮੁੱਲ ₹{purchasePrice} ਹੈ, ਜਦਕਿ ਸਾਰੇ ਖਰਚਾਂ ਤੋਂ ਬਾਅਦ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} ਹੈ। ਕਿੰਨੀ ਵਾਧੂ ਲਾਗਤ ਜੁੜੀ?"
    ]
  },
  "PNL-QL-166": {
    "en": [
      "A warehouse unit costs ₹{purchasePrice}, has flat expenses {flatExpenses}, and ends with effective cost ₹{effectiveCost}. If the remaining overhead is calculated on {overheadBase}, find the overhead percentage.",
      "A warehouse purchase of ₹{purchasePrice} plus flat expenses {flatExpenses} becomes ₹{effectiveCost} after overhead. The overhead base is {overheadBase}. Determine the overhead rate."
    ],
    "hi": [
      "गोदाम इकाई का क्रय मूल्य ₹{purchasePrice}, निश्चित खर्च {flatExpenses} और अंतिम प्रभावी लागत ₹{effectiveCost} है। शेष ओवरहेड {overheadBase} पर लगाया जाता है। ओवरहेड प्रतिशत ज्ञात कीजिए।",
      "गोदाम की खरीद ₹{purchasePrice} और निश्चित खर्च {flatExpenses} मिलकर ओवरहेड के बाद ₹{effectiveCost} हो जाते हैं। ओवरहेड आधार {overheadBase} है। ओवरहेड दर ज्ञात कीजिए।"
    ],
    "pa": [
      "ਗੋਦਾਮ ਇਕਾਈ ਦਾ ਖਰੀਦ ਮੁੱਲ ₹{purchasePrice}, ਨਿਸ਼ਚਿਤ ਖਰਚ {flatExpenses} ਅਤੇ ਅੰਤਿਮ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} ਹੈ। ਬਾਕੀ ਓਵਰਹੈੱਡ {overheadBase} 'ਤੇ ਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਓਵਰਹੈੱਡ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਗੋਦਾਮ ਦੀ ਖਰੀਦ ₹{purchasePrice} ਅਤੇ ਨਿਸ਼ਚਿਤ ਖਰਚ {flatExpenses} ਮਿਲ ਕੇ ਓਵਰਹੈੱਡ ਤੋਂ ਬਾਅਦ ₹{effectiveCost} ਹੋ ਜਾਂਦੇ ਹਨ। ਓਵਰਹੈੱਡ ਆਧਾਰ {overheadBase} ਹੈ। ਓਵਰਹੈੱਡ ਦਰ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-167": {
    "en": [
      "A factory spends ₹{rawMaterialCost} on material and ₹{labourCost} on labour. Overhead is {factoryOverheadPercent}% of prime cost, packaging costs ₹{packagingCost}, scrap fetches ₹{scrapRecovery}, and output is {outputQuantity} units. Find the net production cost.",
      "Material costs ₹{rawMaterialCost} and labour ₹{labourCost}. Add {factoryOverheadPercent}% factory overhead on prime cost and ₹{packagingCost} packaging, then deduct ₹{scrapRecovery} scrap recovery. What is the net production cost for {outputQuantity} units?"
    ],
    "hi": [
      "एक कारखाने में कच्चे माल पर ₹{rawMaterialCost} और श्रम पर ₹{labourCost} खर्च होता है। फैक्टरी ओवरहेड प्राइम कॉस्ट का {factoryOverheadPercent}% है, पैकेजिंग ₹{packagingCost} है और स्क्रैप से ₹{scrapRecovery} मिलते हैं। {outputQuantity} इकाइयों की शुद्ध उत्पादन लागत ज्ञात कीजिए।",
      "सामग्री लागत ₹{rawMaterialCost} और श्रम लागत ₹{labourCost} है। प्राइम कॉस्ट पर {factoryOverheadPercent}% ओवरहेड तथा ₹{packagingCost} पैकेजिंग जोड़कर ₹{scrapRecovery} स्क्रैप वसूली घटाइए। {outputQuantity} इकाइयों की शुद्ध उत्पादन लागत क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਫੈਕਟਰੀ ਵਿੱਚ ਕੱਚੇ ਮਾਲ 'ਤੇ ₹{rawMaterialCost} ਅਤੇ ਮਜ਼ਦੂਰੀ 'ਤੇ ₹{labourCost} ਖਰਚ ਹੁੰਦਾ ਹੈ। ਫੈਕਟਰੀ ਓਵਰਹੈੱਡ ਪ੍ਰਾਈਮ ਕਾਸਟ ਦਾ {factoryOverheadPercent}% ਹੈ, ਪੈਕਿੰਗ ₹{packagingCost} ਹੈ ਅਤੇ ਸਕ੍ਰੈਪ ਤੋਂ ₹{scrapRecovery} ਮਿਲਦੇ ਹਨ। {outputQuantity} ਇਕਾਈਆਂ ਦੀ ਸ਼ੁੱਧ ਉਤਪਾਦਨ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "ਸਮੱਗਰੀ ਲਾਗਤ ₹{rawMaterialCost} ਅਤੇ ਮਜ਼ਦੂਰੀ ਲਾਗਤ ₹{labourCost} ਹੈ। ਪ੍ਰਾਈਮ ਕਾਸਟ 'ਤੇ {factoryOverheadPercent}% ਓਵਰਹੈੱਡ ਅਤੇ ₹{packagingCost} ਪੈਕਿੰਗ ਜੋੜ ਕੇ ₹{scrapRecovery} ਸਕ੍ਰੈਪ ਵਸੂਲੀ ਘਟਾਓ। {outputQuantity} ਇਕਾਈਆਂ ਦੀ ਸ਼ੁੱਧ ਉਤਪਾਦਨ ਲਾਗਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-168": {
    "en": [
      "A manufacturing run uses ₹{rawMaterialCost} material and ₹{labourCost} labour. Overhead is {factoryOverheadPercent}% of prime cost, packaging costs ₹{packagingCost}, scrap recovery is ₹{scrapRecovery}, and {outputQuantity} usable units are made. Find the effective cost per unit.",
      "For {outputQuantity} usable units, material costs ₹{rawMaterialCost}, labour ₹{labourCost}, packaging ₹{packagingCost}, and overhead is {factoryOverheadPercent}% of prime cost. Scrap brings ₹{scrapRecovery}. What is the effective unit cost?"
    ],
    "hi": [
      "एक उत्पादन बैच में सामग्री लागत ₹{rawMaterialCost}, श्रम लागत ₹{labourCost}, पैकेजिंग ₹{packagingCost} और प्राइम कॉस्ट पर {factoryOverheadPercent}% ओवरहेड है। स्क्रैप से ₹{scrapRecovery} मिलते हैं और {outputQuantity} उपयोगी इकाइयाँ बनती हैं। प्रति इकाई प्रभावी लागत ज्ञात कीजिए।",
      "{outputQuantity} उपयोगी इकाइयों के लिए सामग्री ₹{rawMaterialCost}, श्रम ₹{labourCost}, पैकेजिंग ₹{packagingCost} और प्राइम कॉस्ट पर {factoryOverheadPercent}% ओवरहेड है। स्क्रैप से ₹{scrapRecovery} की वसूली होती है। प्रभावी इकाई लागत क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਉਤਪਾਦਨ ਬੈਚ ਵਿੱਚ ਸਮੱਗਰੀ ਲਾਗਤ ₹{rawMaterialCost}, ਮਜ਼ਦੂਰੀ ₹{labourCost}, ਪੈਕਿੰਗ ₹{packagingCost} ਅਤੇ ਪ੍ਰਾਈਮ ਕਾਸਟ 'ਤੇ {factoryOverheadPercent}% ਓਵਰਹੈੱਡ ਹੈ। ਸਕ੍ਰੈਪ ਤੋਂ ₹{scrapRecovery} ਮਿਲਦੇ ਹਨ ਅਤੇ {outputQuantity} ਵਰਤਣਯੋਗ ਇਕਾਈਆਂ ਬਣਦੀਆਂ ਹਨ। ਪ੍ਰਤੀ ਇਕਾਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "{outputQuantity} ਵਰਤਣਯੋਗ ਇਕਾਈਆਂ ਲਈ ਸਮੱਗਰੀ ₹{rawMaterialCost}, ਮਜ਼ਦੂਰੀ ₹{labourCost}, ਪੈਕਿੰਗ ₹{packagingCost} ਅਤੇ ਪ੍ਰਾਈਮ ਕਾਸਟ 'ਤੇ {factoryOverheadPercent}% ਓਵਰਹੈੱਡ ਹੈ। ਸਕ੍ਰੈਪ ਤੋਂ ₹{scrapRecovery} ਦੀ ਵਸੂਲੀ ਹੁੰਦੀ ਹੈ। ਪ੍ਰਭਾਵੀ ਇਕਾਈ ਲਾਗਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-169": {
    "en": [
      "Metal input costing ₹{totalInputCost} contains {inputQuantity} units. After {wastedQuantity} units are lost in cutting, the waste is sold for ₹{scrapRecovery}. Find the effective cost per usable unit.",
      "A fabrication batch costs ₹{totalInputCost} for {inputQuantity} units of input. Cutting wastes {wastedQuantity} units, and scrap yields ₹{scrapRecovery}. What is the net effective cost of each usable unit?"
    ],
    "hi": [
      "₹{totalInputCost} की धातु इनपुट में {inputQuantity} इकाइयाँ हैं। कटाई में {wastedQuantity} इकाइयाँ नष्ट होती हैं और स्क्रैप ₹{scrapRecovery} में बिकता है। प्रति उपयोगी इकाई प्रभावी लागत ज्ञात कीजिए।",
      "फैब्रिकेशन बैच की लागत ₹{totalInputCost} है और इनपुट {inputQuantity} इकाइयाँ है। कटाई में {wastedQuantity} इकाइयाँ नष्ट होती हैं तथा स्क्रैप से ₹{scrapRecovery} मिलते हैं। प्रत्येक उपयोगी इकाई की शुद्ध प्रभावी लागत क्या है?"
    ],
    "pa": [
      "₹{totalInputCost} ਦੀ ਧਾਤੂ ਇਨਪੁੱਟ ਵਿੱਚ {inputQuantity} ਇਕਾਈਆਂ ਹਨ। ਕਟਾਈ ਵਿੱਚ {wastedQuantity} ਇਕਾਈਆਂ ਨਸ਼ਟ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ ਸਕ੍ਰੈਪ ₹{scrapRecovery} ਵਿੱਚ ਵਿਕਦਾ ਹੈ। ਪ੍ਰਤੀ ਵਰਤਣਯੋਗ ਇਕਾਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "ਫੈਬਰਿਕੇਸ਼ਨ ਬੈਚ ਦੀ ਲਾਗਤ ₹{totalInputCost} ਹੈ ਅਤੇ ਇਨਪੁੱਟ {inputQuantity} ਇਕਾਈਆਂ ਹੈ। ਕਟਾਈ ਵਿੱਚ {wastedQuantity} ਇਕਾਈਆਂ ਨਸ਼ਟ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ ਸਕ੍ਰੈਪ ਤੋਂ ₹{scrapRecovery} ਮਿਲਦੇ ਹਨ। ਹਰ ਵਰਤਣਯੋਗ ਇਕਾਈ ਦੀ ਸ਼ੁੱਧ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-170": {
    "en": [
      "A bakery breaks even after selling {breakEvenQuantity} batches. Variable cost is ₹{variableCostPerUnit} per batch and selling price is ₹{sellingPricePerUnit}. Find the fixed cost.",
      "At break-even, a bakery sells {breakEvenQuantity} batches at ₹{sellingPricePerUnit} each with variable cost ₹{variableCostPerUnit} per batch. What is the bakery's fixed cost?"
    ],
    "hi": [
      "एक बेकरी {breakEvenQuantity} बैच बेचने पर ब्रेक-ईवन करती है। प्रति बैच परिवर्ती लागत ₹{variableCostPerUnit} और विक्रय मूल्य ₹{sellingPricePerUnit} है। स्थिर लागत ज्ञात कीजिए।",
      "ब्रेक-ईवन पर बेकरी {breakEvenQuantity} बैच ₹{sellingPricePerUnit} प्रति बैच बेचती है और परिवर्ती लागत ₹{variableCostPerUnit} प्रति बैच है। बेकरी की स्थिर लागत क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਬੇਕਰੀ {breakEvenQuantity} ਬੈਚ ਵੇਚਣ 'ਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਕਰਦੀ ਹੈ। ਪ੍ਰਤੀ ਬੈਚ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ₹{sellingPricePerUnit} ਹੈ। ਸਥਿਰ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "ਬ੍ਰੇਕ-ਈਵਨ 'ਤੇ ਬੇਕਰੀ {breakEvenQuantity} ਬੈਚ ₹{sellingPricePerUnit} ਪ੍ਰਤੀ ਬੈਚ ਵੇਚਦੀ ਹੈ ਅਤੇ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਪ੍ਰਤੀ ਬੈਚ ਹੈ। ਬੇਕਰੀ ਦੀ ਸਥਿਰ ਲਾਗਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-171": {
    "en": [
      "A service business has fixed cost ₹{fixedCost} and breaks even after {breakEvenQuantity} subscriptions sold at ₹{sellingPricePerUnit} each. Find the variable cost per subscription.",
      "A business reaches break-even at {breakEvenQuantity} subscriptions, each sold for ₹{sellingPricePerUnit}. If fixed cost is ₹{fixedCost}, what is the variable cost per subscription?"
    ],
    "hi": [
      "एक सेवा व्यवसाय की स्थिर लागत ₹{fixedCost} है और वह {breakEvenQuantity} सदस्यताएँ ₹{sellingPricePerUnit} प्रति सदस्यता बेचकर ब्रेक-ईवन करता है। प्रति सदस्यता परिवर्ती लागत ज्ञात कीजिए।",
      "व्यवसाय {breakEvenQuantity} सदस्यताओं पर ब्रेक-ईवन करता है, प्रत्येक की बिक्री ₹{sellingPricePerUnit} में होती है। यदि स्थिर लागत ₹{fixedCost} है, तो प्रति सदस्यता परिवर्ती लागत क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਸੇਵਾ ਕਾਰੋਬਾਰ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ ਅਤੇ ਉਹ {breakEvenQuantity} ਸਬਸਕ੍ਰਿਪਸ਼ਨ ₹{sellingPricePerUnit} ਪ੍ਰਤੀ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਵੇਚ ਕੇ ਬ੍ਰੇਕ-ਈਵਨ ਕਰਦਾ ਹੈ। ਪ੍ਰਤੀ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਬਦਲਦੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "ਕਾਰੋਬਾਰ {breakEvenQuantity} ਸਬਸਕ੍ਰਿਪਸ਼ਨਾਂ 'ਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਕਰਦਾ ਹੈ, ਹਰ ਇੱਕ ਦੀ ਵਿਕਰੀ ₹{sellingPricePerUnit} ਵਿੱਚ ਹੁੰਦੀ ਹੈ। ਜੇ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ, ਤਾਂ ਪ੍ਰਤੀ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਬਦਲਦੀ ਲਾਗਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-172": {
    "en": [
      "A furniture maker has fixed cost ₹{fixedCost} and variable cost ₹{variableCostPerUnit} per unit. To sell {quantity} units and earn ₹{targetProfit}, what selling price per unit is required?",
      "For {quantity} units, fixed cost is ₹{fixedCost}, variable cost is ₹{variableCostPerUnit} per unit, and target profit is ₹{targetProfit}. Find the required unit selling price."
    ],
    "hi": [
      "एक फर्नीचर निर्माता की स्थिर लागत ₹{fixedCost} और प्रति इकाई परिवर्ती लागत ₹{variableCostPerUnit} है। {quantity} इकाइयाँ बेचकर ₹{targetProfit} लाभ कमाने के लिए प्रति इकाई विक्रय मूल्य क्या होना चाहिए?",
      "{quantity} इकाइयों के लिए स्थिर लागत ₹{fixedCost}, प्रति इकाई परिवर्ती लागत ₹{variableCostPerUnit} और लक्ष्य लाभ ₹{targetProfit} है। आवश्यक प्रति इकाई विक्रय मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਫਰਨੀਚਰ ਨਿਰਮਾਤਾ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਅਤੇ ਪ੍ਰਤੀ ਇਕਾਈ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਹੈ। {quantity} ਇਕਾਈਆਂ ਵੇਚ ਕੇ ₹{targetProfit} ਮੁਨਾਫ਼ਾ ਕਮਾਉਣ ਲਈ ਪ੍ਰਤੀ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ਕਿੰਨਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?",
      "{quantity} ਇਕਾਈਆਂ ਲਈ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost}, ਪ੍ਰਤੀ ਇਕਾਈ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਅਤੇ ਟਾਰਗੇਟ ਮੁਨਾਫ਼ਾ ₹{targetProfit} ਹੈ। ਲੋੜੀਂਦਾ ਪ੍ਰਤੀ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-173": {
    "en": [
      "A retail business has fixed cost ₹{fixedCost} and contribution-margin ratio {contributionMarginPercent}%. Find the break-even revenue.",
      "If fixed cost is ₹{fixedCost} and the contribution-margin ratio is {contributionMarginPercent}%, what sales revenue is required to break even?"
    ],
    "hi": [
      "एक खुदरा व्यवसाय की स्थिर लागत ₹{fixedCost} और योगदान-मार्जिन अनुपात {contributionMarginPercent}% है। ब्रेक-ईवन राजस्व ज्ञात कीजिए।",
      "यदि स्थिर लागत ₹{fixedCost} और योगदान-मार्जिन अनुपात {contributionMarginPercent}% है, तो ब्रेक-ईवन के लिए कितना बिक्री राजस्व चाहिए?"
    ],
    "pa": [
      "ਇੱਕ ਰਿਟੇਲ ਕਾਰੋਬਾਰ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਅਤੇ ਯੋਗਦਾਨ-ਮਾਰਜਿਨ ਅਨੁਪਾਤ {contributionMarginPercent}% ਹੈ। ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ਪਤਾ ਕਰੋ।",
      "ਜੇ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਅਤੇ ਯੋਗਦਾਨ-ਮਾਰਜਿਨ ਅਨੁਪਾਤ {contributionMarginPercent}% ਹੈ, ਤਾਂ ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਕਿੰਨੀ ਵਿਕਰੀ ਆਮਦਨ ਚਾਹੀਦੀ ਹੈ?"
    ]
  },
  "PNL-QL-174": {
    "en": [
      "A business has fixed cost ₹{fixedCost} and break-even revenue ₹{breakEvenRevenue}. Find the contribution-margin ratio.",
      "A firm breaks even at revenue ₹{breakEvenRevenue} with fixed cost ₹{fixedCost}. What is its contribution-margin percentage?"
    ],
    "hi": [
      "एक व्यवसाय की स्थिर लागत ₹{fixedCost} और ब्रेक-ईवन राजस्व ₹{breakEvenRevenue} है। योगदान-मार्जिन अनुपात ज्ञात कीजिए।",
      "एक फर्म ₹{breakEvenRevenue} के राजस्व पर ब्रेक-ईवन करती है और स्थिर लागत ₹{fixedCost} है। योगदान-मार्जिन प्रतिशत क्या है?"
    ],
    "pa": [
      "ਇੱਕ ਕਾਰੋਬਾਰ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਅਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ₹{breakEvenRevenue} ਹੈ। ਯੋਗਦਾਨ-ਮਾਰਜਿਨ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਫਰਮ ₹{breakEvenRevenue} ਦੀ ਆਮਦਨ 'ਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਕਰਦੀ ਹੈ ਅਤੇ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ। ਯੋਗਦਾਨ-ਮਾਰਜਿਨ ਪ੍ਰਤੀਸ਼ਤ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-175": {
    "en": [
      "A cafe sells products in the fixed mix {productMix} and has fixed cost ₹{fixedCost}. Find the minimum number of complete mix bundles needed to break even.",
      "The cafe's sales mix is {productMix}. With total fixed cost ₹{fixedCost}, how many full product-mix bundles must be sold for break even?"
    ],
    "hi": [
      "एक कैफे उत्पादों को निश्चित मिश्रण {productMix} में बेचता है और उसकी स्थिर लागत ₹{fixedCost} है। ब्रेक-ईवन के लिए न्यूनतम कितने पूर्ण मिश्रण-बंडल बेचने होंगे?",
      "कैफे का बिक्री मिश्रण {productMix} है। कुल स्थिर लागत ₹{fixedCost} होने पर ब्रेक-ईवन के लिए कितने पूर्ण उत्पाद-मिश्रण बंडल बेचने होंगे?"
    ],
    "pa": [
      "ਇੱਕ ਕੈਫੇ ਉਤਪਾਦਾਂ ਨੂੰ ਨਿਸ਼ਚਿਤ ਮਿਸ਼ਰਣ {productMix} ਵਿੱਚ ਵੇਚਦਾ ਹੈ ਅਤੇ ਇਸਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ। ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਘੱਟੋ-ਘੱਟ ਕਿੰਨੇ ਪੂਰੇ ਮਿਸ਼ਰਣ-ਬੰਡਲ ਵੇਚਣੇ ਪੈਣਗੇ?",
      "ਕੈਫੇ ਦਾ ਵਿਕਰੀ ਮਿਸ਼ਰਣ {productMix} ਹੈ। ਕੁੱਲ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੋਣ 'ਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਕਿੰਨੇ ਪੂਰੇ ਉਤਪਾਦ-ਮਿਸ਼ਰਣ ਬੰਡਲ ਵੇਚਣੇ ਪੈਣਗੇ?"
    ]
  },
  "PNL-QL-176": {
    "en": [
      "A business records actual revenue of ₹{actualRevenue} and break-even revenue of ₹{breakEvenRevenue}. Find the margin of safety in rupees.",
      "Actual sales revenue is ₹{actualRevenue}, while break-even revenue is ₹{breakEvenRevenue}. By how much does actual revenue exceed break-even revenue?"
    ],
    "hi": [
      "एक व्यवसाय का वास्तविक राजस्व ₹{actualRevenue} और ब्रेक-ईवन राजस्व ₹{breakEvenRevenue} है। रुपये में सुरक्षा मार्जिन ज्ञात कीजिए।",
      "वास्तविक बिक्री राजस्व ₹{actualRevenue} है, जबकि ब्रेक-ईवन राजस्व ₹{breakEvenRevenue} है। वास्तविक राजस्व ब्रेक-ईवन से कितने रुपये अधिक है?"
    ],
    "pa": [
      "ਇੱਕ ਕਾਰੋਬਾਰ ਦੀ ਅਸਲ ਆਮਦਨ ₹{actualRevenue} ਅਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ₹{breakEvenRevenue} ਹੈ। ਰੁਪਏ ਵਿੱਚ ਸੁਰੱਖਿਆ ਮਾਰਜਿਨ ਪਤਾ ਕਰੋ।",
      "ਅਸਲ ਵਿਕਰੀ ਆਮਦਨ ₹{actualRevenue} ਹੈ, ਜਦਕਿ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ₹{breakEvenRevenue} ਹੈ। ਅਸਲ ਆਮਦਨ ਬ੍ਰੇਕ-ਈਵਨ ਤੋਂ ਕਿੰਨੇ ਰੁਪਏ ਵੱਧ ਹੈ?"
    ]
  },
  "PNL-QL-177": {
    "en": [
      "A business has actual revenue ₹{actualRevenue} and break-even revenue ₹{breakEvenRevenue}. Find the margin-of-safety percentage on actual revenue.",
      "Actual revenue is ₹{actualRevenue} and break-even revenue is ₹{breakEvenRevenue}. What percentage of actual revenue is the margin of safety?"
    ],
    "hi": [
      "एक व्यवसाय का वास्तविक राजस्व ₹{actualRevenue} और ब्रेक-ईवन राजस्व ₹{breakEvenRevenue} है। वास्तविक राजस्व पर सुरक्षा मार्जिन प्रतिशत ज्ञात कीजिए।",
      "वास्तविक राजस्व ₹{actualRevenue} और ब्रेक-ईवन राजस्व ₹{breakEvenRevenue} है। सुरक्षा मार्जिन वास्तविक राजस्व का कितने प्रतिशत है?"
    ],
    "pa": [
      "ਇੱਕ ਕਾਰੋਬਾਰ ਦੀ ਅਸਲ ਆਮਦਨ ₹{actualRevenue} ਅਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ₹{breakEvenRevenue} ਹੈ। ਅਸਲ ਆਮਦਨ 'ਤੇ ਸੁਰੱਖਿਆ ਮਾਰਜਿਨ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਅਸਲ ਆਮਦਨ ₹{actualRevenue} ਅਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ₹{breakEvenRevenue} ਹੈ। ਸੁਰੱਖਿਆ ਮਾਰਜਿਨ ਅਸਲ ਆਮਦਨ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?"
    ]
  },
  "PNL-QL-178": {
    "en": [
      "Several items have combined effective cost ₹{totalCost}. Earlier recoveries are {priorRecoveries}. Find the final recovery needed for an overall {targetRatePercent}% {targetDirection}.",
      "The total effective cost is ₹{totalCost}, and recoveries already made are {priorRecoveries}. What final recovery will make the complete result {targetRatePercent}% {targetDirection}?"
    ],
    "hi": [
      "कई वस्तुओं की संयुक्त प्रभावी लागत ₹{totalCost} है और पहले की वसूलियाँ {priorRecoveries} हैं। कुल {targetRatePercent}% {targetDirection} के लिए अंतिम आवश्यक वसूली ज्ञात कीजिए।",
      "कुल प्रभावी लागत ₹{totalCost} है और अब तक की वसूलियाँ {priorRecoveries} हैं। पूरे परिणाम को {targetRatePercent}% {targetDirection} करने के लिए अंतिम वसूली कितनी होनी चाहिए?"
    ],
    "pa": [
      "ਕਈ ਵਸਤਾਂ ਦੀ ਮਿਲੀ-ਜੁਲੀ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{totalCost} ਹੈ ਅਤੇ ਪਹਿਲਾਂ ਦੀਆਂ ਵਸੂਲੀਆਂ {priorRecoveries} ਹਨ। ਕੁੱਲ {targetRatePercent}% {targetDirection} ਲਈ ਅੰਤਿਮ ਲੋੜੀਂਦੀ ਵਸੂਲੀ ਪਤਾ ਕਰੋ।",
      "ਕੁੱਲ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{totalCost} ਹੈ ਅਤੇ ਹੁਣ ਤੱਕ ਦੀਆਂ ਵਸੂਲੀਆਂ {priorRecoveries} ਹਨ। ਪੂਰੇ ਨਤੀਜੇ ਨੂੰ {targetRatePercent}% {targetDirection} ਕਰਨ ਲਈ ਅੰਤਿਮ ਵਸੂਲੀ ਕਿੰਨੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ?"
    ]
  },
  "PNL-QL-179": {
    "en": [
      "A trader loses {lossPercent}% of capital. What profit percentage on the remaining capital is needed to restore the original amount?",
      "After a {lossPercent}% loss, only the reduced capital remains. Find the percentage gain on that remaining capital required to return to the original capital."
    ],
    "hi": [
      "एक व्यापारी अपनी पूंजी का {lossPercent}% खो देता है। मूल पूंजी वापस पाने के लिए शेष पूंजी पर कितने प्रतिशत लाभ की आवश्यकता है?",
      "{lossPercent}% हानि के बाद केवल घटी हुई पूंजी बचती है। मूल पूंजी तक वापस पहुँचने के लिए शेष राशि पर आवश्यक लाभ प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਆਪਣੀ ਪੂੰਜੀ ਦਾ {lossPercent}% ਗੁਆ ਲੈਂਦਾ ਹੈ। ਮੂਲ ਪੂੰਜੀ ਵਾਪਸ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਬਾਕੀ ਪੂੰਜੀ 'ਤੇ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਮੁਨਾਫ਼ਾ ਚਾਹੀਦਾ ਹੈ?",
      "{lossPercent}% ਘਾਟੇ ਤੋਂ ਬਾਅਦ ਘੱਟੀ ਹੋਈ ਪੂੰਜੀ ਬਚਦੀ ਹੈ। ਮੂਲ ਪੂੰਜੀ ਤੱਕ ਵਾਪਸ ਪਹੁੰਚਣ ਲਈ ਬਾਕੀ ਰਕਮ 'ਤੇ ਲੋੜੀਂਦਾ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-180": {
    "en": [
      "A product with effective cost ₹{effectiveCost} is sold online for ₹{grossSellingPrice}. The marketplace deducts {commissionPercent}% of the gross price. Find the profit or loss amount and percentage.",
      "An online sale fetches ₹{grossSellingPrice}, but the platform keeps {commissionPercent}% commission. If effective cost is ₹{effectiveCost}, determine the seller's actual profit or loss amount and rate."
    ],
    "hi": [
      "किसी उत्पाद की प्रभावी लागत ₹{effectiveCost} है और वह ऑनलाइन ₹{grossSellingPrice} में बिकता है। मार्केटप्लेस सकल मूल्य का {commissionPercent}% काटता है। लाभ या हानि की राशि और प्रतिशत ज्ञात कीजिए।",
      "ऑनलाइन बिक्री से ₹{grossSellingPrice} मिलते हैं, लेकिन प्लेटफॉर्म {commissionPercent}% कमीशन रखता है। प्रभावी लागत ₹{effectiveCost} होने पर वास्तविक लाभ या हानि की राशि और दर ज्ञात कीजिए।"
    ],
    "pa": [
      "ਕਿਸੇ ਉਤਪਾਦ ਦੀ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} ਹੈ ਅਤੇ ਇਹ ਆਨਲਾਈਨ ₹{grossSellingPrice} ਵਿੱਚ ਵਿਕਦਾ ਹੈ। ਮਾਰਕੀਟਪਲੇਸ ਕੁੱਲ ਕੀਮਤ ਦਾ {commissionPercent}% ਕੱਟਦਾ ਹੈ। ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਅਤੇ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਆਨਲਾਈਨ ਵਿਕਰੀ ਤੋਂ ₹{grossSellingPrice} ਮਿਲਦੇ ਹਨ, ਪਰ ਪਲੇਟਫਾਰਮ {commissionPercent}% ਕਮਿਸ਼ਨ ਰੱਖਦਾ ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} ਹੋਣ 'ਤੇ ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਅਤੇ ਦਰ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-181": {
    "en": [
      "An item has effective cost ₹{effectiveCost}, and an auction platform deducts {commissionPercent}% from the gross selling price. Find the gross price required for {targetRatePercent}% {targetDirection} on effective cost.",
      "To obtain {targetRatePercent}% {targetDirection} on effective cost ₹{effectiveCost}, a seller uses an auction platform charging {commissionPercent}% commission on gross price. What gross selling price is needed?"
    ],
    "hi": [
      "किसी वस्तु की प्रभावी लागत ₹{effectiveCost} है और नीलामी प्लेटफॉर्म सकल विक्रय मूल्य का {commissionPercent}% काटता है। प्रभावी लागत पर {targetRatePercent}% {targetDirection} के लिए आवश्यक सकल विक्रय मूल्य ज्ञात कीजिए।",
      "प्रभावी लागत ₹{effectiveCost} पर {targetRatePercent}% {targetDirection} पाने के लिए विक्रेता ऐसे नीलामी प्लेटफॉर्म का उपयोग करता है जो सकल मूल्य पर {commissionPercent}% कमीशन लेता है। आवश्यक सकल विक्रय मूल्य क्या है?"
    ],
    "pa": [
      "ਕਿਸੇ ਵਸਤ ਦੀ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} ਹੈ ਅਤੇ ਨਿਲਾਮੀ ਪਲੇਟਫਾਰਮ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {commissionPercent}% ਕੱਟਦਾ ਹੈ। ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {targetRatePercent}% {targetDirection} ਲਈ ਲੋੜੀਂਦਾ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} 'ਤੇ {targetRatePercent}% {targetDirection} ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਵਿਕਰੇਤਾ ਅਜਿਹਾ ਨਿਲਾਮੀ ਪਲੇਟਫਾਰਮ ਵਰਤਦਾ ਹੈ ਜੋ ਕੁੱਲ ਕੀਮਤ 'ਤੇ {commissionPercent}% ਕਮਿਸ਼ਨ ਲੈਂਦਾ ਹੈ। ਲੋੜੀਂਦਾ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੈ?"
    ]
  },
  "PNL-QL-003": {
    "en": [
      "A trader pays ₹{costPrice} for an exercise cycle and sells it at ₹{sellingPrice}. What is his profit percentage?",
      "A dealer bought a sewing machine for ₹{costPrice} and later sold it for ₹{sellingPrice}. Find his profit percentage on this sale."
    ],
    "hi": [
      "एक व्यापारी एक्सरसाइज़ साइकिल के लिए ₹{costPrice} देता है और उसे ₹{sellingPrice} में बेच देता है। उसका लाभ प्रतिशत कितना है?",
      "एक विक्रेता सिलाई मशीन ₹{costPrice} में खरीदता है और बाद में ₹{sellingPrice} में बेच देता है। इस बिक्री पर उसका लाभ प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਐਕਸਰਸਾਈਜ਼ ਸਾਈਕਲ ਲਈ ₹{costPrice} ਦਿੰਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ। ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਸਿਲਾਈ ਮਸ਼ੀਨ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ। ਇਸ ਵਿਕਰੀ 'ਤੇ ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-004": {
    "en": [
      "A trader pays ₹{costPrice} for a flour mill and sells it at ₹{sellingPrice}. What is his loss percentage?",
      "A dealer bought a generator for ₹{costPrice} and later sold it for ₹{sellingPrice}. Find his loss percentage on this sale."
    ],
    "hi": [
      "एक व्यापारी आटा चक्की के लिए ₹{costPrice} देता है और उसे ₹{sellingPrice} में बेच देता है। उसका हानि प्रतिशत कितना है?",
      "एक विक्रेता जनरेटर ₹{costPrice} में खरीदता है और बाद में ₹{sellingPrice} में बेच देता है। इस बिक्री पर उसका हानि प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਆਟਾ ਚੱਕੀ ਲਈ ₹{costPrice} ਦਿੰਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ। ਉਸ ਦਾ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਜਨਰੇਟਰ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ। ਇਸ ਵਿਕਰੀ 'ਤੇ ਉਸ ਦਾ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-007": {
    "en": [
      "A laptop was sold for ₹{sellingPrice}, giving a profit of {profitPercent}%. What was its cost price?",
      "By selling an LED television for ₹{sellingPrice}, a dealer makes a profit of {profitPercent}%. How much did he pay for it?"
    ],
    "hi": [
      "एक व्यापारी लैपटॉप ₹{sellingPrice} में बेचता है और उसे {profitPercent}% लाभ होता है। उसने इसे कितने में खरीदा था?",
      "एलईडी टीवी ₹{sellingPrice} में बेचने पर एक विक्रेता को {profitPercent}% लाभ होता है। उसने इसे कितने में खरीदा था?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਲੈਪਟਾਪ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ {profitPercent}% ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ। ਉਸ ਨੇ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਖਰੀਦਿਆ ਸੀ?",
      "ਐੱਲਈਡੀ ਟੀਵੀ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਿਕਰੇਤਾ ਨੂੰ {profitPercent}% ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ। ਉਸ ਨੇ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਖਰੀਦਿਆ ਸੀ?"
    ]
  },
  "PNL-QL-008": {
    "en": [
      "A steel almirah was sold for ₹{sellingPrice}, giving a loss of {lossPercent}%. What was its cost price?",
      "By selling a dining table for ₹{sellingPrice}, a dealer makes a loss of {lossPercent}%. How much did he pay for it?"
    ],
    "hi": [
      "एक व्यापारी स्टील की अलमारी ₹{sellingPrice} में बेचता है और उसे {lossPercent}% हानि होती है। उसने इसे कितने में खरीदा था?",
      "डाइनिंग टेबल ₹{sellingPrice} में बेचने पर एक विक्रेता को {lossPercent}% हानि होती है। उसने इसे कितने में खरीदा था?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਸਟੀਲ ਦੀ ਅਲਮਾਰੀ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ {lossPercent}% ਘਾਟਾ ਹੁੰਦਾ ਹੈ। ਉਸ ਨੇ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਖਰੀਦਿਆ ਸੀ?",
      "ਡਾਈਨਿੰਗ ਟੇਬਲ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਿਕਰੇਤਾ ਨੂੰ {lossPercent}% ਘਾਟਾ ਹੁੰਦਾ ਹੈ। ਉਸ ਨੇ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਖਰੀਦਿਆ ਸੀ?"
    ]
  },
  "PNL-QL-009": {
    "en": [
      "The profit on an item is ₹{profitAmount}, equal to {profitPercent}% of what the trader paid for it. How much did the trader pay?",
      "A dealer sells a product at a profit of ₹{profitAmount}. This is {profitPercent}% of the cost. What is the cost price?"
    ],
    "hi": [
      "एक चीज़ पर व्यापारी का लाभ ₹{profitAmount} है, जो उसके द्वारा चुकाई गई राशि का {profitPercent}% है। व्यापारी ने कितने रुपये चुकाए थे?",
      "एक विक्रेता एक उत्पाद बेचकर ₹{profitAmount} का लाभ पाता है। यह लागत का {profitPercent}% है। क्रय मूल्य कितना है?"
    ],
    "pa": [
      "ਇੱਕ ਚੀਜ਼ 'ਤੇ ਵਪਾਰੀ ਦਾ ਮੁਨਾਫ਼ਾ ₹{profitAmount} ਹੈ, ਜੋ ਉਸ ਵੱਲੋਂ ਦਿੱਤੀ ਰਕਮ ਦਾ {profitPercent}% ਹੈ। ਵਪਾਰੀ ਨੇ ਕਿੰਨੇ ਰੁਪਏ ਦਿੱਤੇ ਸਨ?",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਇੱਕ ਉਤਪਾਦ ਵੇਚ ਕੇ ₹{profitAmount} ਦਾ ਮੁਨਾਫ਼ਾ ਪਾਉਂਦਾ ਹੈ। ਇਹ ਲਾਗਤ ਦਾ {profitPercent}% ਹੈ। ਲਾਗਤ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    ]
  },
  "PNL-QL-010": {
    "en": [
      "The loss on a flour mill is ₹{lossAmount}, equal to {lossPercent}% of what the trader paid for it. How much did the trader pay?",
      "A dealer sells a generator at a loss of ₹{lossAmount}. This is {lossPercent}% of the cost. What is the cost price?"
    ],
    "hi": [
      "आटा चक्की पर व्यापारी की हानि ₹{lossAmount} है, जो उसके द्वारा चुकाई गई राशि का {lossPercent}% है। व्यापारी ने कितने रुपये चुकाए थे?",
      "एक विक्रेता जनरेटर बेचकर ₹{lossAmount} की हानि पाता है। यह लागत का {lossPercent}% है। क्रय मूल्य कितना है?"
    ],
    "pa": [
      "ਆਟਾ ਚੱਕੀ 'ਤੇ ਵਪਾਰੀ ਦਾ ਘਾਟਾ ₹{lossAmount} ਹੈ, ਜੋ ਉਸ ਵੱਲੋਂ ਦਿੱਤੀ ਰਕਮ ਦਾ {lossPercent}% ਹੈ। ਵਪਾਰੀ ਨੇ ਕਿੰਨੇ ਰੁਪਏ ਦਿੱਤੇ ਸਨ?",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਜਨਰੇਟਰ ਵੇਚ ਕੇ ₹{lossAmount} ਦਾ ਘਾਟਾ ਪਾਉਂਦਾ ਹੈ। ਇਹ ਲਾਗਤ ਦਾ {lossPercent}% ਹੈ। ਲਾਗਤ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    ]
  },
  "PNL-QL-011": {
    "en": [
      "A shopkeeper bought a badminton racket set for ₹{costPrice} and gained ₹{profitAmount} on selling it. What is his profit percentage?",
      "A trader's cost for a football kit is ₹{costPrice}. On selling it he makes a profit of ₹{profitAmount}. Find the profit percentage on cost price."
    ],
    "hi": [
      "एक दुकानदार बैडमिंटन रैकेट सेट ₹{costPrice} में खरीदकर बेचने पर ₹{profitAmount} कमाता है। उसका लाभ प्रतिशत कितना है?",
      "एक व्यापारी की फुटबॉल किट की लागत ₹{costPrice} है। इसे बेचने पर उसे ₹{profitAmount} का लाभ होता है। क्रय मूल्य पर लाभ प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨਦਾਰ ਬੈਡਮਿੰਟਨ ਰੈਕੇਟ ਸੈੱਟ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ਵੇਚਣ 'ਤੇ ₹{profitAmount} ਕਮਾਉਂਦਾ ਹੈ। ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "ਇੱਕ ਵਪਾਰੀ ਦੀ ਫੁੱਟਬਾਲ ਕਿੱਟ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਇਸ ਨੂੰ ਵੇਚਣ 'ਤੇ ਉਸ ਨੂੰ ₹{profitAmount} ਦਾ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ। ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-012": {
    "en": [
      "A shopkeeper bought a ceiling fan for ₹{costPrice} and lost ₹{lossAmount} on selling it. What is his loss percentage?",
      "A trader's cost for a microwave oven is ₹{costPrice}. On selling it he makes a loss of ₹{lossAmount}. Find the loss percentage on cost price."
    ],
    "hi": [
      "एक दुकानदार सीलिंग फैन ₹{costPrice} में खरीदकर बेचने पर ₹{lossAmount} गँवाता है। उसका हानि प्रतिशत कितना है?",
      "एक व्यापारी की माइक्रोवेव ओवन की लागत ₹{costPrice} है। इसे बेचने पर उसे ₹{lossAmount} की हानि होती है। क्रय मूल्य पर हानि प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸੀਲਿੰਗ ਫੈਨ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ਵੇਚਣ 'ਤੇ ₹{lossAmount} ਗੁਆਉਂਦਾ ਹੈ। ਉਸ ਦਾ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "ਇੱਕ ਵਪਾਰੀ ਦੀ ਮਾਈਕ੍ਰੋਵੇਵ ਓਵਨ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਇਸ ਨੂੰ ਵੇਚਣ 'ਤੇ ਉਸ ਨੂੰ ₹{lossAmount} ਦਾ ਘਾਟਾ ਹੁੰਦਾ ਹੈ। ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-013": {
    "en": [
      "A dealer finds that the cost price of a laptop is to its selling price as {costPart} : {sellingPart}. What is his profit or loss percentage?",
      "For an LED television, CP : SP = {costPart} : {sellingPart}. Find the gain or loss percentage."
    ],
    "hi": [
      "एक विक्रेता पाता है कि लैपटॉप का क्रय मूल्य : विक्रय मूल्य = {costPart} : {sellingPart} है। उसका लाभ या हानि प्रतिशत कितना है?",
      "एलईडी टीवी के लिए क्रय मूल्य : विक्रय मूल्य = {costPart} : {sellingPart} है। लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਿਕਰੇਤਾ ਦੇਖਦਾ ਹੈ ਕਿ ਲੈਪਟਾਪ ਦਾ ਲਾਗਤ ਮੁੱਲ : ਵਿਕਰੀ ਮੁੱਲ = {costPart} : {sellingPart} ਹੈ। ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "ਐੱਲਈਡੀ ਟੀਵੀ ਲਈ ਲਾਗਤ ਮੁੱਲ : ਵਿਕਰੀ ਮੁੱਲ = {costPart} : {sellingPart} ਹੈ। ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-014": {
    "en": [
      "A trader sells an item at {profitPercent}% profit. What is the ratio of cost price to selling price?",
      "A dealer sells a product at a profit of {profitPercent}%. Write the cost price to selling price ratio in its simplest form."
    ],
    "hi": [
      "एक व्यापारी एक चीज़ {profitPercent}% लाभ पर बेचता है। क्रय मूल्य : विक्रय मूल्य क्या है?",
      "एक विक्रेता एक उत्पाद {profitPercent}% लाभ पर बेचता है। क्रय मूल्य : विक्रय मूल्य को सरलतम रूप में लिखिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਇੱਕ ਚੀਜ਼ {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਲਾਗਤ ਮੁੱਲ : ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੈ?",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਇੱਕ ਉਤਪਾਦ {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਲਾਗਤ ਮੁੱਲ : ਵਿਕਰੀ ਮੁੱਲ ਨੂੰ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।"
    ]
  },
  "PNL-QL-015": {
    "en": [
      "A trader sells a blazer at {lossPercent}% loss. What is the ratio of cost price to selling price?",
      "A dealer sells a leather bag at a loss of {lossPercent}%. Write the cost price to selling price ratio in its simplest form."
    ],
    "hi": [
      "एक व्यापारी ब्लेज़र {lossPercent}% हानि पर बेचता है। क्रय मूल्य : विक्रय मूल्य क्या है?",
      "एक विक्रेता लेदर बैग {lossPercent}% हानि पर बेचता है। क्रय मूल्य : विक्रय मूल्य को सरलतम रूप में लिखिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਬਲੇਜ਼ਰ {lossPercent}% ਘਾਟੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਲਾਗਤ ਮੁੱਲ : ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੈ?",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਲੈਦਰ ਬੈਗ {lossPercent}% ਘਾਟੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਲਾਗਤ ਮੁੱਲ : ਵਿਕਰੀ ਮੁੱਲ ਨੂੰ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।"
    ]
  },
  "PNL-QL-016": {
    "en": [
      "A shopkeeper's profit on an item equals {marginPercent}% of its selling price. What is his profit percentage on cost price?",
      "The profit made on a product is {marginPercent}% of the price at which it is sold. Express this profit as a percentage of the cost price."
    ],
    "hi": [
      "एक दुकानदार का एक चीज़ पर लाभ उसके विक्रय मूल्य के {marginPercent}% के बराबर है। क्रय मूल्य पर उसका लाभ प्रतिशत कितना है?",
      "एक उत्पाद पर हुआ लाभ उसके विक्रय मूल्य का {marginPercent}% है। इस लाभ को क्रय मूल्य के प्रतिशत के रूप में ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦਾ ਇੱਕ ਚੀਜ਼ 'ਤੇ ਮੁਨਾਫ਼ਾ ਉਸ ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ {marginPercent}% ਦੇ ਬਰਾਬਰ ਹੈ। ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "ਇੱਕ ਉਤਪਾਦ 'ਤੇ ਹੋਇਆ ਮੁਨਾਫ਼ਾ ਉਸ ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {marginPercent}% ਹੈ। ਇਸ ਮੁਨਾਫ਼ੇ ਨੂੰ ਲਾਗਤ ਮੁੱਲ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-017": {
    "en": [
      "A trader sells an item at a profit of {profitPercent}% on cost price. Express the profit as a percentage of the selling price.",
      "The profit on a product is {profitPercent}% of its cost price. What is the profit as a percentage of the selling price?"
    ],
    "hi": [
      "एक व्यापारी एक चीज़ क्रय मूल्य पर {profitPercent}% लाभ लेकर बेचता है। इस लाभ को विक्रय मूल्य के प्रतिशत के रूप में ज्ञात कीजिए।",
      "एक उत्पाद पर लाभ उसके क्रय मूल्य का {profitPercent}% है। विक्रय मूल्य के प्रतिशत के रूप में लाभ कितना है?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਇੱਕ ਚੀਜ਼ ਲਾਗਤ ਮੁੱਲ 'ਤੇ {profitPercent}% ਮੁਨਾਫ਼ਾ ਲੈ ਕੇ ਵੇਚਦਾ ਹੈ। ਇਸ ਮੁਨਾਫ਼ੇ ਨੂੰ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਉਤਪਾਦ 'ਤੇ ਮੁਨਾਫ਼ਾ ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਦਾ {profitPercent}% ਹੈ। ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਮੁਨਾਫ਼ਾ ਕਿੰਨਾ ਹੈ?"
    ]
  },
  "PNL-QL-018": {
    "en": [
      "A trader buys a laptop for ₹{costPrice}. If he sells it at {profitPercent}% profit, how many rupees is his profit?",
      "The cost price of an LED television is ₹{costPrice}. What is the profit amount when it is sold at {profitPercent}% profit?"
    ],
    "hi": [
      "एक व्यापारी लैपटॉप ₹{costPrice} में खरीदता है। यदि वह इसे {profitPercent}% लाभ पर बेचे, तो उसका लाभ कितने रुपये होगा?",
      "एलईडी टीवी का क्रय मूल्य ₹{costPrice} है। {profitPercent}% लाभ पर बेचने पर लाभ की राशि कितनी होगी?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਲੈਪਟਾਪ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ਜੇ ਉਹ ਇਸ ਨੂੰ {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚੇ, ਤਾਂ ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਕਿੰਨੇ ਰੁਪਏ ਹੋਵੇਗਾ?",
      "ਐੱਲਈਡੀ ਟੀਵੀ ਦਾ ਲਾਗਤ ਮੁੱਲ ₹{costPrice} ਹੈ। {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਣ 'ਤੇ ਮੁਨਾਫ਼ੇ ਦੀ ਰਕਮ ਕਿੰਨੀ ਹੋਵੇਗੀ?"
    ]
  },
  "PNL-QL-019": {
    "en": [
      "A trader buys a ceiling fan for ₹{costPrice}. If he sells it at {lossPercent}% loss, how many rupees is his loss?",
      "The cost price of a microwave oven is ₹{costPrice}. What is the loss amount when it is sold at {lossPercent}% loss?"
    ],
    "hi": [
      "एक व्यापारी सीलिंग फैन ₹{costPrice} में खरीदता है। यदि वह इसे {lossPercent}% हानि पर बेचे, तो उसकी हानि कितने रुपये होगा?",
      "माइक्रोवेव ओवन का क्रय मूल्य ₹{costPrice} है। {lossPercent}% हानि पर बेचने पर हानि की राशि कितनी होगी?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਸੀਲਿੰਗ ਫੈਨ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ਜੇ ਉਹ ਇਸ ਨੂੰ {lossPercent}% ਘਾਟੇ 'ਤੇ ਵੇਚੇ, ਤਾਂ ਉਸ ਦਾ ਘਾਟਾ ਕਿੰਨੇ ਰੁਪਏ ਹੋਵੇਗਾ?",
      "ਮਾਈਕ੍ਰੋਵੇਵ ਓਵਨ ਦਾ ਲਾਗਤ ਮੁੱਲ ₹{costPrice} ਹੈ। {lossPercent}% ਘਾਟੇ 'ਤੇ ਵੇਚਣ 'ਤੇ ਘਾਟੇ ਦੀ ਰਕਮ ਕਿੰਨੀ ਹੋਵੇਗੀ?"
    ]
  },
  "PNL-QL-020": {
    "en": [
      "A shopkeeper bought a steel almirah for ₹{costPrice}. He earns ₹{profitAmount} on selling it. Find the selling price.",
      "The cost of a dining table is ₹{costPrice}. If the seller wants a profit of ₹{profitAmount}, what will the selling price be?"
    ],
    "hi": [
      "एक दुकानदार स्टील की अलमारी ₹{costPrice} में खरीदता है। इसे बेचने पर उसे ₹{profitAmount} का लाभ होता है। विक्रय मूल्य ज्ञात कीजिए।",
      "डाइनिंग टेबल की लागत ₹{costPrice} है। यदि विक्रेता ₹{profitAmount} का लाभ चाहता है, तो विक्रय मूल्य क्या होगा?"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਟੀਲ ਦੀ ਅਲਮਾਰੀ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ਇਸ ਨੂੰ ਵੇਚਣ 'ਤੇ ਉਸ ਨੂੰ ₹{profitAmount} ਦਾ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ। ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਡਾਈਨਿੰਗ ਟੇਬਲ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਜੇ ਵਿਕਰੇਤਾ ₹{profitAmount} ਦਾ ਮੁਨਾਫ਼ਾ ਚਾਹੁੰਦਾ ਹੈ, ਤਾਂ ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੋਵੇਗਾ?"
    ]
  },
  "PNL-QL-021": {
    "en": [
      "A shopkeeper bought a flour mill for ₹{costPrice}. He loses ₹{lossAmount} on selling it. Find the selling price.",
      "The cost of a generator is ₹{costPrice}. If the seller accepts a loss of ₹{lossAmount}, what will the selling price be?"
    ],
    "hi": [
      "एक दुकानदार आटा चक्की ₹{costPrice} में खरीदता है। इसे बेचने पर उसे ₹{lossAmount} की हानि होती है। विक्रय मूल्य ज्ञात कीजिए।",
      "जनरेटर की लागत ₹{costPrice} है। यदि विक्रेता ₹{lossAmount} की हानि स्वीकार करता है, तो विक्रय मूल्य क्या होगा?"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨਦਾਰ ਆਟਾ ਚੱਕੀ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ਇਸ ਨੂੰ ਵੇਚਣ 'ਤੇ ਉਸ ਨੂੰ ₹{lossAmount} ਦਾ ਘਾਟਾ ਹੁੰਦਾ ਹੈ। ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਜਨਰੇਟਰ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਜੇ ਵਿਕਰੇਤਾ ₹{lossAmount} ਦਾ ਘਾਟਾ ਮੰਨਦਾ ਹੈ, ਤਾਂ ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੋਵੇਗਾ?"
    ]
  },
  "PNL-QL-022": {
    "en": [
      "A pair of shoes was sold for ₹{sellingPrice}, which gave a profit of ₹{profitAmount}. Find its cost price.",
      "By selling a fitness band at ₹{sellingPrice}, a dealer makes a profit of ₹{profitAmount}. At what price did he buy it?"
    ],
    "hi": [
      "एक व्यापारी जूतों की जोड़ी ₹{sellingPrice} में बेचता है और उसे ₹{profitAmount} का लाभ होता है। इसका क्रय मूल्य ज्ञात कीजिए।",
      "फ़िटनेस बैंड ₹{sellingPrice} में बेचने पर एक विक्रेता को ₹{profitAmount} का लाभ होता है। उसने इसे कितने में खरीदा था?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਬੂਟਾਂ ਦੀ ਜੋੜੀ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ₹{profitAmount} ਦਾ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ। ਇਸ ਦਾ ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਫ਼ਿਟਨੈੱਸ ਬੈਂਡ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਿਕਰੇਤਾ ਨੂੰ ₹{profitAmount} ਦਾ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ। ਉਸ ਨੇ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਖਰੀਦਿਆ ਸੀ?"
    ]
  },
  "PNL-QL-023": {
    "en": [
      "A steel almirah was sold for ₹{sellingPrice}, which gave a loss of ₹{lossAmount}. Find its cost price.",
      "By selling a dining table at ₹{sellingPrice}, a dealer makes a loss of ₹{lossAmount}. At what price did he buy it?"
    ],
    "hi": [
      "एक व्यापारी स्टील की अलमारी ₹{sellingPrice} में बेचता है और उसे ₹{lossAmount} की हानि होती है। इसका क्रय मूल्य ज्ञात कीजिए।",
      "डाइनिंग टेबल ₹{sellingPrice} में बेचने पर एक विक्रेता को ₹{lossAmount} की हानि होती है। उसने इसे कितने में खरीदा था?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਸਟੀਲ ਦੀ ਅਲਮਾਰੀ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ₹{lossAmount} ਦਾ ਘਾਟਾ ਹੁੰਦਾ ਹੈ। ਇਸ ਦਾ ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਡਾਈਨਿੰਗ ਟੇਬਲ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਿਕਰੇਤਾ ਨੂੰ ₹{lossAmount} ਦਾ ਘਾਟਾ ਹੁੰਦਾ ਹੈ। ਉਸ ਨੇ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਖਰੀਦਿਆ ਸੀ?"
    ]
  },
  "PNL-QL-024": {
    "en": [
      "On selling an item, a trader makes a profit equal to {fractionNumerator}/{fractionDenominator} of the cost price. What is the profit rate?",
      "The profit on a product is {fractionNumerator}/{fractionDenominator} of what the dealer paid for it. Express the profit as a percentage."
    ],
    "hi": [
      "एक चीज़ बेचने पर एक व्यापारी का लाभ क्रय मूल्य के {fractionNumerator}/{fractionDenominator} के बराबर है। लाभ की दर क्या है?",
      "एक उत्पाद पर लाभ, विक्रेता द्वारा चुकाई गई राशि का {fractionNumerator}/{fractionDenominator} है। लाभ को प्रतिशत में व्यक्त कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਚੀਜ਼ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਪਾਰੀ ਦਾ ਮੁਨਾਫ਼ਾ ਲਾਗਤ ਮੁੱਲ ਦੇ {fractionNumerator}/{fractionDenominator} ਦੇ ਬਰਾਬਰ ਹੈ। ਮੁਨਾਫ਼ੇ ਦੀ ਦਰ ਕੀ ਹੈ?",
      "ਇੱਕ ਉਤਪਾਦ 'ਤੇ ਮੁਨਾਫ਼ਾ, ਵਿਕਰੇਤਾ ਵੱਲੋਂ ਦਿੱਤੀ ਰਕਮ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ। ਮੁਨਾਫ਼ੇ ਨੂੰ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਦੱਸੋ।"
    ]
  },
  "PNL-QL-025": {
    "en": [
      "On selling an item, a trader makes a loss equal to {fractionNumerator}/{fractionDenominator} of the cost price. What is the loss rate?",
      "The loss on a product is {fractionNumerator}/{fractionDenominator} of what the dealer paid for it. Express the loss as a percentage."
    ],
    "hi": [
      "एक चीज़ बेचने पर एक व्यापारी की हानि क्रय मूल्य के {fractionNumerator}/{fractionDenominator} के बराबर है। हानि की दर क्या है?",
      "एक उत्पाद पर हानि, विक्रेता द्वारा चुकाई गई राशि का {fractionNumerator}/{fractionDenominator} है। हानि को प्रतिशत में व्यक्त कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਚੀਜ਼ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਪਾਰੀ ਦਾ ਘਾਟਾ ਲਾਗਤ ਮੁੱਲ ਦੇ {fractionNumerator}/{fractionDenominator} ਦੇ ਬਰਾਬਰ ਹੈ। ਘਾਟੇ ਦੀ ਦਰ ਕੀ ਹੈ?",
      "ਇੱਕ ਉਤਪਾਦ 'ਤੇ ਘਾਟਾ, ਵਿਕਰੇਤਾ ਵੱਲੋਂ ਦਿੱਤੀ ਰਕਮ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ। ਘਾਟੇ ਨੂੰ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਦੱਸੋ।"
    ]
  },
  "PNL-QL-026": {
    "en": [
      "On selling an item, a trader's profit equals {fractionNumerator}/{fractionDenominator} of the selling price. What is his profit percentage on the cost price?",
      "The profit made on a product is {fractionNumerator}/{fractionDenominator} of the price at which it is sold. Find the profit as a percentage of the cost price."
    ],
    "hi": [
      "एक चीज़ बेचने पर एक व्यापारी का लाभ विक्रय मूल्य के {fractionNumerator}/{fractionDenominator} के बराबर है। क्रय मूल्य पर उसका लाभ प्रतिशत कितना है?",
      "एक उत्पाद पर हुआ लाभ उसके विक्रय मूल्य का {fractionNumerator}/{fractionDenominator} है। क्रय मूल्य के प्रतिशत के रूप में लाभ ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਚੀਜ਼ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਪਾਰੀ ਦਾ ਮੁਨਾਫ਼ਾ ਵਿਕਰੀ ਮੁੱਲ ਦੇ {fractionNumerator}/{fractionDenominator} ਦੇ ਬਰਾਬਰ ਹੈ। ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "ਇੱਕ ਉਤਪਾਦ 'ਤੇ ਹੋਇਆ ਮੁਨਾਫ਼ਾ ਉਸ ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ। ਲਾਗਤ ਮੁੱਲ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਮੁਨਾਫ਼ਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-027": {
    "en": [
      "On selling an item, a trader's loss equals {fractionNumerator}/{fractionDenominator} of the selling price. What is his loss percentage on the cost price?",
      "The loss made on a product is {fractionNumerator}/{fractionDenominator} of the price at which it is sold. Find the loss as a percentage of the cost price."
    ],
    "hi": [
      "एक चीज़ बेचने पर एक व्यापारी की हानि विक्रय मूल्य के {fractionNumerator}/{fractionDenominator} के बराबर है। क्रय मूल्य पर उसका हानि प्रतिशत कितना है?",
      "एक उत्पाद पर हुआ हानि उसके विक्रय मूल्य का {fractionNumerator}/{fractionDenominator} है। क्रय मूल्य के प्रतिशत के रूप में हानि ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਚੀਜ਼ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਪਾਰੀ ਦਾ ਘਾਟਾ ਵਿਕਰੀ ਮੁੱਲ ਦੇ {fractionNumerator}/{fractionDenominator} ਦੇ ਬਰਾਬਰ ਹੈ। ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਉਸ ਦਾ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "ਇੱਕ ਉਤਪਾਦ 'ਤੇ ਹੋਇਆ ਘਾਟਾ ਉਸ ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ। ਲਾਗਤ ਮੁੱਲ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਘਾਟਾ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-028": {
    "en": [
      "A trader sells an item at {profitPercent}% profit on cost. Express the profit as a fraction of the selling price.",
      "A dealer sells a product at a profit of {profitPercent}% on cost. Find the profit as a fraction of the selling price."
    ],
    "hi": [
      "एक व्यापारी एक चीज़ लागत पर {profitPercent}% लाभ लेकर बेचता है। लाभ को विक्रय मूल्य के भिन्न के रूप में लिखिए।",
      "एक विक्रेता एक उत्पाद लागत पर {profitPercent}% लाभ पर बेचता है। लाभ विक्रय मूल्य का कितना भिन्न है, ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਇੱਕ ਚੀਜ਼ ਲਾਗਤ 'ਤੇ {profitPercent}% ਮੁਨਾਫ਼ਾ ਲੈ ਕੇ ਵੇਚਦਾ ਹੈ। ਮੁਨਾਫ਼ੇ ਨੂੰ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਭਿੰਨ ਵਜੋਂ ਲਿਖੋ।",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਇੱਕ ਉਤਪਾਦ ਲਾਗਤ 'ਤੇ {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਮੁਨਾਫ਼ਾ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਕਿੰਨਾ ਭਿੰਨ ਹੈ, ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-029": {
    "en": [
      "A trader sells an item at {lossPercent}% loss on cost. Express the loss as a fraction of the selling price.",
      "A dealer sells a product at a loss of {lossPercent}% on cost. Find the loss as a fraction of the selling price."
    ],
    "hi": [
      "एक व्यापारी एक चीज़ लागत पर {lossPercent}% हानि लेकर बेचता है। हानि को विक्रय मूल्य के भिन्न के रूप में लिखिए।",
      "एक विक्रेता एक उत्पाद लागत पर {lossPercent}% हानि पर बेचता है। हानि विक्रय मूल्य का कितना भिन्न है, ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਇੱਕ ਚੀਜ਼ ਲਾਗਤ 'ਤੇ {lossPercent}% ਘਾਟਾ ਲੈ ਕੇ ਵੇਚਦਾ ਹੈ। ਘਾਟੇ ਨੂੰ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਭਿੰਨ ਵਜੋਂ ਲਿਖੋ।",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਇੱਕ ਉਤਪਾਦ ਲਾਗਤ 'ਤੇ {lossPercent}% ਘਾਟੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਘਾਟਾ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਕਿੰਨਾ ਭਿੰਨ ਹੈ, ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-030": {
    "en": [
      "A dealer bought a ceiling fan for ₹{costPrice}. He can sell it at {firstRatePercent}% profit or at {secondRatePercent}% profit. By how much do the two selling prices differ?",
      "The cost price of a microwave oven is ₹{costPrice}. If the selling price is fixed at {firstRatePercent}% or {secondRatePercent}% above cost, what is the difference between the two prices?"
    ],
    "hi": [
      "एक विक्रेता सीलिंग फैन ₹{costPrice} में खरीदता है। वह इसे {firstRatePercent}% या {secondRatePercent}% लाभ पर बेच सकता है। दोनों विक्रय मूल्यों में कितना अंतर है?",
      "माइक्रोवेव ओवन का क्रय मूल्य ₹{costPrice} है। यदि विक्रय मूल्य लागत से {firstRatePercent}% या {secondRatePercent}% अधिक रखा जाए, तो दोनों मूल्यों का अंतर कितना होगा?"
    ],
    "pa": [
      "ਇੱਕ ਵਿਕਰੇਤਾ ਸੀਲਿੰਗ ਫੈਨ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਇਸ ਨੂੰ {firstRatePercent}% ਜਾਂ {secondRatePercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚ ਸਕਦਾ ਹੈ। ਦੋਵਾਂ ਵਿਕਰੀ ਮੁੱਲਾਂ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੈ?",
      "ਮਾਈਕ੍ਰੋਵੇਵ ਓਵਨ ਦਾ ਲਾਗਤ ਮੁੱਲ ₹{costPrice} ਹੈ। ਜੇ ਵਿਕਰੀ ਮੁੱਲ ਲਾਗਤ ਤੋਂ {firstRatePercent}% ਜਾਂ {secondRatePercent}% ਵੱਧ ਰੱਖਿਆ ਜਾਵੇ, ਤਾਂ ਦੋਵਾਂ ਮੁੱਲਾਂ ਦਾ ਅੰਤਰ ਕਿੰਨਾ ਹੋਵੇਗਾ?"
    ]
  },
  "PNL-QL-031": {
    "en": [
      "A dealer bought a flour mill for ₹{costPrice}. Selling it at one price gives a {profitPercent}% profit; selling it at another gives a {lossPercent}% loss. What is the difference between the two selling prices?",
      "The cost of a generator is ₹{costPrice}. Find the gap between the selling price at a {profitPercent}% profit and the selling price at a {lossPercent}% loss."
    ],
    "hi": [
      "एक विक्रेता आटा चक्की ₹{costPrice} में खरीदता है। एक मूल्य पर बेचने से {profitPercent}% लाभ होता है और दूसरे मूल्य पर {lossPercent}% हानि। दोनों विक्रय मूल्यों में कितना अंतर है?",
      "जनरेटर की लागत ₹{costPrice} है। {profitPercent}% लाभ पर विक्रय मूल्य और {lossPercent}% हानि पर विक्रय मूल्य के बीच का अंतर ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਿਕਰੇਤਾ ਆਟਾ ਚੱਕੀ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ਇੱਕ ਮੁੱਲ 'ਤੇ ਵੇਚਣ ਨਾਲ {profitPercent}% ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ ਅਤੇ ਦੂਜੇ ਮੁੱਲ 'ਤੇ {lossPercent}% ਘਾਟਾ। ਦੋਵਾਂ ਵਿਕਰੀ ਮੁੱਲਾਂ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੈ?",
      "ਜਨਰੇਟਰ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵਿਕਰੀ ਮੁੱਲ ਅਤੇ {lossPercent}% ਘਾਟੇ 'ਤੇ ਵਿਕਰੀ ਮੁੱਲ ਵਿਚਕਾਰ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-032": {
    "en": [
      "A dealer can sell an item at a profit of {firstRatePercent}% or {secondRatePercent}%. The two selling prices differ by ₹{sellingPriceDifference}. What did the dealer pay for it?",
      "Selling a product at {secondRatePercent}% profit instead of {firstRatePercent}% profit changes the price by ₹{sellingPriceDifference}. Find its cost price."
    ],
    "hi": [
      "एक विक्रेता एक चीज़ को {firstRatePercent}% या {secondRatePercent}% लाभ पर बेच सकता है। दोनों विक्रय मूल्यों में ₹{sellingPriceDifference} का अंतर है। विक्रेता ने इसे कितने में खरीदा था?",
      "एक उत्पाद को {firstRatePercent}% लाभ के बजाय {secondRatePercent}% लाभ पर बेचने से मूल्य ₹{sellingPriceDifference} बदल जाता है। इसका क्रय मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਿਕਰੇਤਾ ਇੱਕ ਚੀਜ਼ ਨੂੰ {firstRatePercent}% ਜਾਂ {secondRatePercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚ ਸਕਦਾ ਹੈ। ਦੋਵਾਂ ਵਿਕਰੀ ਮੁੱਲਾਂ ਵਿੱਚ ₹{sellingPriceDifference} ਦਾ ਅੰਤਰ ਹੈ। ਵਿਕਰੇਤਾ ਨੇ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਖਰੀਦਿਆ ਸੀ?",
      "ਇੱਕ ਉਤਪਾਦ ਨੂੰ {firstRatePercent}% ਮੁਨਾਫ਼ੇ ਦੀ ਥਾਂ {secondRatePercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਣ ਨਾਲ ਮੁੱਲ ₹{sellingPriceDifference} ਬਦਲ ਜਾਂਦਾ ਹੈ। ਇਸ ਦਾ ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-033": {
    "en": [
      "A trader sells an exercise cycle for ₹{firstSellingPrice} and gets a profit of {firstRatePercent}%. What would be his profit or loss percentage if he had sold it for ₹{secondSellingPrice}?",
      "By selling a sewing machine at ₹{firstSellingPrice}, a dealer gets a profit of {firstRatePercent}%. What is the profit or loss percentage if the selling price is ₹{secondSellingPrice}?"
    ],
    "hi": [
      "एक व्यापारी एक्सरसाइज़ साइकिल ₹{firstSellingPrice} में बेचता है और उसे {firstRatePercent}% लाभ होता है। यदि वह इसे ₹{secondSellingPrice} में बेचता, तो उसका लाभ या हानि प्रतिशत क्या होता?",
      "सिलाई मशीन ₹{firstSellingPrice} में बेचने पर एक विक्रेता को {firstRatePercent}% लाभ होता है। यदि विक्रय मूल्य ₹{secondSellingPrice} हो, तो लाभ या हानि प्रतिशत क्या होगा?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਐਕਸਰਸਾਈਜ਼ ਸਾਈਕਲ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ {firstRatePercent}% ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ। ਜੇ ਉਹ ਇਸ ਨੂੰ ₹{secondSellingPrice} ਵਿੱਚ ਵੇਚਦਾ, ਤਾਂ ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕੀ ਹੁੰਦਾ?",
      "ਸਿਲਾਈ ਮਸ਼ੀਨ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਿਕਰੇਤਾ ਨੂੰ {firstRatePercent}% ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ। ਜੇ ਵਿਕਰੀ ਮੁੱਲ ₹{secondSellingPrice} ਹੋਵੇ, ਤਾਂ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕੀ ਹੋਵੇਗਾ?"
    ]
  },
  "PNL-QL-034": {
    "en": [
      "A trader sells a steel almirah for ₹{firstSellingPrice} and gets a loss of {firstRatePercent}%. What would be his profit or loss percentage if he had sold it for ₹{secondSellingPrice}?",
      "By selling a dining table at ₹{firstSellingPrice}, a dealer gets a loss of {firstRatePercent}%. What is the profit or loss percentage if the selling price is ₹{secondSellingPrice}?"
    ],
    "hi": [
      "एक व्यापारी स्टील की अलमारी ₹{firstSellingPrice} में बेचता है और उसे {firstRatePercent}% हानि होती है। यदि वह इसे ₹{secondSellingPrice} में बेचता, तो उसका लाभ या हानि प्रतिशत क्या होता?",
      "डाइनिंग टेबल ₹{firstSellingPrice} में बेचने पर एक विक्रेता को {firstRatePercent}% हानि होती है। यदि विक्रय मूल्य ₹{secondSellingPrice} हो, तो लाभ या हानि प्रतिशत क्या होगा?"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਸਟੀਲ ਦੀ ਅਲਮਾਰੀ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ {firstRatePercent}% ਘਾਟਾ ਹੁੰਦਾ ਹੈ। ਜੇ ਉਹ ਇਸ ਨੂੰ ₹{secondSellingPrice} ਵਿੱਚ ਵੇਚਦਾ, ਤਾਂ ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕੀ ਹੁੰਦਾ?",
      "ਡਾਈਨਿੰਗ ਟੇਬਲ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਿਕਰੇਤਾ ਨੂੰ {firstRatePercent}% ਘਾਟਾ ਹੁੰਦਾ ਹੈ। ਜੇ ਵਿਕਰੀ ਮੁੱਲ ₹{secondSellingPrice} ਹੋਵੇ, ਤਾਂ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕੀ ਹੋਵੇਗਾ?"
    ]
  },
  "PNL-QL-036": {
    "en": [
      "A water pump is sold at a {firstRatePercent}% profit in one case and at a {secondRatePercent}% loss in another, and the two selling prices differ by ₹{sellingPriceDifference}. Find the cost price.",
      "Selling a water pump at {firstRatePercent}% profit brings ₹{sellingPriceDifference} more than selling it at {secondRatePercent}% loss. What is its cost price?"
    ],
    "hi": [
      "एक वाटर पंप को एक बार {firstRatePercent}% लाभ पर और दूसरी बार {secondRatePercent}% हानि पर बेचा जाता है, और दोनों विक्रय मूल्यों में ₹{sellingPriceDifference} का अंतर है। क्रय मूल्य ज्ञात कीजिए।",
      "वाटर पंप को {firstRatePercent}% लाभ पर बेचने से {secondRatePercent}% हानि पर बेचने की तुलना में ₹{sellingPriceDifference} अधिक मिलते हैं। उसका क्रय मूल्य कितना है?"
    ],
    "pa": [
      "ਇੱਕ ਵਾਟਰ ਪੰਪ ਨੂੰ ਇੱਕ ਵਾਰ {firstRatePercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਅਤੇ ਦੂਜੀ ਵਾਰ {secondRatePercent}% ਘਾਟੇ 'ਤੇ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਦੋਵਾਂ ਵਿਕਰੀ ਮੁੱਲਾਂ ਵਿੱਚ ₹{sellingPriceDifference} ਦਾ ਅੰਤਰ ਹੈ। ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "ਵਾਟਰ ਪੰਪ ਨੂੰ {firstRatePercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਣ ਨਾਲ {secondRatePercent}% ਘਾਟੇ 'ਤੇ ਵੇਚਣ ਨਾਲੋਂ ₹{sellingPriceDifference} ਵੱਧ ਮਿਲਦੇ ਹਨ। ਉਸ ਦਾ ਲਾਗਤ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    ]
  },
  "PNL-QL-035": {
    "en": [
      "A trader pays ₹{costPrice} for an item and sells it at ₹{sellingPrice}. What is the profit or loss percentage?",
      "A dealer bought a product for ₹{costPrice} and later sold it for ₹{sellingPrice}. Find his profit or loss percentage on this sale."
    ],
    "hi": [
      "एक व्यापारी एक चीज़ के लिए ₹{costPrice} देता है और उसे ₹{sellingPrice} में बेच देता है। लाभ या हानि प्रतिशत कितना है?",
      "एक विक्रेता एक उत्पाद ₹{costPrice} में खरीदता है और बाद में ₹{sellingPrice} में बेच देता है। इस बिक्री पर उसका लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਪਾਰੀ ਇੱਕ ਚੀਜ਼ ਲਈ ₹{costPrice} ਦਿੰਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ। ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "ਇੱਕ ਵਿਕਰੇਤਾ ਇੱਕ ਉਤਪਾਦ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ। ਇਸ ਵਿਕਰੀ 'ਤੇ ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-041": {
    "en": [
      "A store gives a discount of {firstDiscountPercent}% and then a further {secondDiscountPercent}% on the reduced price. Find the single equivalent discount.",
      "Successive discounts of {firstDiscountPercent}% and {secondDiscountPercent}% are allowed on an article. Find the equivalent single discount percentage."
    ],
    "hi": [
      "एक स्टोर पहले {firstDiscountPercent}% छूट देता है और फिर घटे हुए मूल्य पर {secondDiscountPercent}% और छूट देता है। समतुल्य एकल छूट ज्ञात कीजिए।",
      "एक वस्तु पर {firstDiscountPercent}% और {secondDiscountPercent}% की क्रमिक छूटें दी जाती हैं। समतुल्य एकल छूट प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਸਟੋਰ ਪਹਿਲਾਂ {firstDiscountPercent}% ਛੂਟ ਦਿੰਦਾ ਹੈ ਅਤੇ ਫਿਰ ਘਟੇ ਹੋਏ ਮੁੱਲ 'ਤੇ {secondDiscountPercent}% ਹੋਰ ਛੂਟ ਦਿੰਦਾ ਹੈ। ਬਰਾਬਰ ਦੀ ਇੱਕਲੀ ਛੂਟ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਵਸਤੂ ਉੱਤੇ {firstDiscountPercent}% ਅਤੇ {secondDiscountPercent}% ਦੀਆਂ ਲਗਾਤਾਰ ਛੂਟਾਂ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਬਰਾਬਰ ਦੀ ਇੱਕਲੀ ਛੂਟ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-042": {
    "en": [
      "A bookseller allows {discountPercent}% discount on a set of exam guides whose marked price is ₹{markedPrice}. Find the discount in rupees.",
      "On a scientific calculator marked at ₹{markedPrice}, the shop gives {discountPercent}% off. What is the amount of the discount?"
    ],
    "hi": [
      "एक दुकानदार ₹{markedPrice} अंकित मूल्य वाले एक परीक्षा-गाइड सेट पर {discountPercent}% छूट देता है। रुपयों में छूट ज्ञात कीजिए।",
      "₹{markedPrice} अंकित मूल्य वाले एक वैज्ञानिक कैलकुलेटर पर दुकान {discountPercent}% की छूट देती है। छूट की राशि कितनी है?"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨਦਾਰ ₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਪ੍ਰੀਖਿਆ-ਗਾਈਡ ਸੈੱਟ ਉੱਤੇ {discountPercent}% ਛੂਟ ਦਿੰਦਾ ਹੈ। ਰੁਪਿਆਂ ਵਿੱਚ ਛੂਟ ਪਤਾ ਕਰੋ।",
      "₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਸਾਇੰਟਿਫ਼ਿਕ ਕੈਲਕੂਲੇਟਰ ਉੱਤੇ ਦੁਕਾਨ {discountPercent}% ਦੀ ਛੂਟ ਦਿੰਦੀ ਹੈ। ਛੂਟ ਦੀ ਰਕਮ ਕਿੰਨੀ ਹੈ?"
    ]
  },
  "PNL-QL-043": {
    "en": [
      "The marked price of an induction cooktop is ₹{markedPrice}, and the customer saves ₹{discountAmount}. Find the discount percentage.",
      "A shopkeeper takes ₹{discountAmount} off the marked price of ₹{markedPrice} for a ceiling fan. What percentage discount is this?"
    ],
    "hi": [
      "एक इंडक्शन कुकटॉप का अंकित मूल्य ₹{markedPrice} है और ग्राहक को ₹{discountAmount} की बचत होती है। छूट प्रतिशत ज्ञात कीजिए।",
      "एक दुकानदार एक सीलिंग फैन के ₹{markedPrice} के अंकित मूल्य में से ₹{discountAmount} घटा देता है। यह कितने प्रतिशत छूट है?"
    ],
    "pa": [
      "ਇੱਕ ਇੰਡਕਸ਼ਨ ਕੁੱਕਟੌਪ ਦਾ ਅੰਕਿਤ ਮੁੱਲ ₹{markedPrice} ਹੈ ਅਤੇ ਗਾਹਕ ਨੂੰ ₹{discountAmount} ਦੀ ਬੱਚਤ ਹੁੰਦੀ ਹੈ। ਛੂਟ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਸੀਲਿੰਗ ਫੈਨ ਦੇ ₹{markedPrice} ਦੇ ਅੰਕਿਤ ਮੁੱਲ ਵਿੱਚੋਂ ₹{discountAmount} ਘਟਾ ਦਿੰਦਾ ਹੈ। ਇਹ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਛੂਟ ਹੈ?"
    ]
  },
  "PNL-QL-044": {
    "en": [
      "A customer gets ₹{discountAmount} off on a laptop bag marked at ₹{markedPrice}. How much does the customer pay?",
      "The price tag on a fitness band reads ₹{markedPrice}; the shop reduces the bill by ₹{discountAmount}. Find the final price."
    ],
    "hi": [
      "एक ग्राहक को ₹{markedPrice} अंकित मूल्य वाले एक लैपटॉप बैग पर ₹{discountAmount} की छूट मिलती है। ग्राहक कितना भुगतान करता है?",
      "एक फ़िटनेस बैंड के टैग पर ₹{markedPrice} लिखा है; दुकान बिल में ₹{discountAmount} कम कर देती है। अंतिम मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਗਾਹਕ ਨੂੰ ₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਲੈਪਟਾਪ ਬੈਗ ਉੱਤੇ ₹{discountAmount} ਦੀ ਛੂਟ ਮਿਲਦੀ ਹੈ। ਗਾਹਕ ਕਿੰਨਾ ਭੁਗਤਾਨ ਕਰਦਾ ਹੈ?",
      "ਇੱਕ ਫ਼ਿਟਨੈੱਸ ਬੈਂਡ ਦੇ ਟੈਗ ਉੱਤੇ ₹{markedPrice} ਲਿਖਿਆ ਹੈ; ਦੁਕਾਨ ਬਿੱਲ ਵਿੱਚੋਂ ₹{discountAmount} ਘਟਾ ਦਿੰਦੀ ਹੈ। ਅੰਤਿਮ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-045": {
    "en": [
      "A shop allows {knownDiscountPercent}% discount and then a second discount. Together they equal a single discount of {equivalentDiscountPercent}%. What is the second discount?",
      "The first of two successive discounts is {knownDiscountPercent}%, and the net effect equals a single discount of {equivalentDiscountPercent}%. Find the rate of the second discount."
    ],
    "hi": [
      "एक दुकान पहले {knownDiscountPercent}% छूट देती है और फिर दूसरी छूट देती है। दोनों मिलकर {equivalentDiscountPercent}% की एकल छूट के बराबर हैं। दूसरी छूट कितनी है?",
      "दो क्रमिक छूटों में पहली {knownDiscountPercent}% है और कुल प्रभाव {equivalentDiscountPercent}% की एकल छूट के बराबर है। दूसरी छूट की दर ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨ ਪਹਿਲਾਂ {knownDiscountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ ਅਤੇ ਫਿਰ ਦੂਜੀ ਛੂਟ ਦਿੰਦੀ ਹੈ। ਦੋਵੇਂ ਮਿਲ ਕੇ {equivalentDiscountPercent}% ਦੀ ਇੱਕਲੀ ਛੂਟ ਦੇ ਬਰਾਬਰ ਹਨ। ਦੂਜੀ ਛੂਟ ਕਿੰਨੀ ਹੈ?",
      "ਦੋ ਲਗਾਤਾਰ ਛੂਟਾਂ ਵਿੱਚੋਂ ਪਹਿਲੀ {knownDiscountPercent}% ਹੈ ਅਤੇ ਕੁੱਲ ਅਸਰ {equivalentDiscountPercent}% ਦੀ ਇੱਕਲੀ ਛੂਟ ਦੇ ਬਰਾਬਰ ਹੈ। ਦੂਜੀ ਛੂਟ ਦੀ ਦਰ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-046": {
    "en": [
      "Two shops sell a tablet marked at ₹{markedPrice}. Shop A gives a flat {singleDiscountPercent}% off; Shop B gives {firstDiscountPercent}% off followed by {secondDiscountPercent}% off. Which shop is cheaper, and by how many rupees?",
      "For an LED television marked at ₹{markedPrice}, compare a single discount of {singleDiscountPercent}% with successive discounts of {firstDiscountPercent}% and {secondDiscountPercent}%. Which is better for the buyer, and by what amount?"
    ],
    "hi": [
      "दो दुकानों पर ₹{markedPrice} अंकित मूल्य वाला एक टैबलेट बिकता है। दुकान A सीधे {singleDiscountPercent}% छूट देती है; दुकान B पहले {firstDiscountPercent}% और फिर {secondDiscountPercent}% छूट देती है। कौन-सी दुकान सस्ती है और कितने रुपये से?",
      "₹{markedPrice} अंकित मूल्य वाले एक एलईडी टीवी के लिए {singleDiscountPercent}% की एकल छूट की तुलना {firstDiscountPercent}% और {secondDiscountPercent}% की क्रमिक छूट से कीजिए। खरीदार के लिए कौन-सी बेहतर है और कितनी राशि से?"
    ],
    "pa": [
      "ਦੋ ਦੁਕਾਨਾਂ ਉੱਤੇ ₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲਾ ਇੱਕ ਟੈਬਲੇਟ ਵਿਕਦਾ ਹੈ। ਦੁਕਾਨ A ਸਿੱਧੀ {singleDiscountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ; ਦੁਕਾਨ B ਪਹਿਲਾਂ {firstDiscountPercent}% ਅਤੇ ਫਿਰ {secondDiscountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ। ਕਿਹੜੀ ਦੁਕਾਨ ਸਸਤੀ ਹੈ ਅਤੇ ਕਿੰਨੇ ਰੁਪਏ ਨਾਲ?",
      "₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਐੱਲਈਡੀ ਟੀਵੀ ਲਈ {singleDiscountPercent}% ਦੀ ਇੱਕਲੀ ਛੂਟ ਦੀ ਤੁਲਨਾ {firstDiscountPercent}% ਅਤੇ {secondDiscountPercent}% ਦੀ ਲਗਾਤਾਰ ਛੂਟ ਨਾਲ ਕਰੋ। ਖਰੀਦਦਾਰ ਲਈ ਕਿਹੜੀ ਬਿਹਤਰ ਹੈ ਅਤੇ ਕਿੰਨੀ ਰਕਮ ਨਾਲ?"
    ]
  },
  "PNL-QL-047": {
    "en": [
      "The cost of a trolley bag to a dealer is ₹{costPrice}. He marks it {markupPercent}% higher and sells it after a {discountPercent}% discount. What is his gain or loss percent?",
      "A travel bag costing ₹{costPrice} is marked up by {markupPercent}%. A discount of {discountPercent}% is then given on the marked price. Find the profit or loss percentage on the sale."
    ],
    "hi": [
      "एक विक्रेता के लिए एक ट्रॉली बैग की लागत ₹{costPrice} है। वह इसका मूल्य {markupPercent}% बढ़ाकर अंकित करता है और {discountPercent}% छूट देकर बेचता है। उसका लाभ या हानि प्रतिशत कितना है?",
      "₹{costPrice} लागत वाले एक ट्रैवल बैग पर {markupPercent}% बढ़ाकर मूल्य अंकित किया जाता है। फिर अंकित मूल्य पर {discountPercent}% छूट दी जाती है। इस बिक्री पर लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਵਿਕਰੇਤਾ ਲਈ ਇੱਕ ਟਰਾਲੀ ਬੈਗ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਉਹ ਇਸ ਦਾ ਮੁੱਲ {markupPercent}% ਵਧਾ ਕੇ ਲਿਖਦਾ ਹੈ ਅਤੇ {discountPercent}% ਛੂਟ ਦੇ ਕੇ ਵੇਚਦਾ ਹੈ। ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
      "₹{costPrice} ਲਾਗਤ ਵਾਲੇ ਇੱਕ ਟ੍ਰੈਵਲ ਬੈਗ ਉੱਤੇ {markupPercent}% ਵਧਾ ਕੇ ਮੁੱਲ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ। ਫਿਰ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ {discountPercent}% ਛੂਟ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਇਸ ਵਿਕਰੀ 'ਤੇ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-048": {
    "en": [
      "The cost price of a laptop bag is ₹{costPrice}. It is marked {markupPercent}% higher and then sold at {discountPercent}% discount. How many rupees does the seller gain or lose?",
      "A fitness band bought at ₹{costPrice} is priced {markupPercent}% above cost, and a {discountPercent}% discount is allowed on that price. Find the profit or loss amount."
    ],
    "hi": [
      "एक लैपटॉप बैग का क्रय मूल्य ₹{costPrice} है। उस पर {markupPercent}% अधिक मूल्य अंकित कर {discountPercent}% छूट पर बेचा जाता है। विक्रेता को कितने रुपये का लाभ या हानि होती है?",
      "₹{costPrice} में खरीदे गए एक फ़िटनेस बैंड का मूल्य लागत से {markupPercent}% अधिक रखा जाता है और उस पर {discountPercent}% छूट दी जाती है। लाभ या हानि की राशि ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਲੈਪਟਾਪ ਬੈਗ ਦਾ ਲਾਗਤ ਮੁੱਲ ₹{costPrice} ਹੈ। ਉਸ ਉੱਤੇ {markupPercent}% ਵੱਧ ਮੁੱਲ ਲਿਖ ਕੇ {discountPercent}% ਛੂਟ 'ਤੇ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ। ਵਿਕਰੇਤਾ ਨੂੰ ਕਿੰਨੇ ਰੁਪਏ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਹੁੰਦਾ ਹੈ?",
      "₹{costPrice} ਵਿੱਚ ਖਰੀਦੇ ਇੱਕ ਫ਼ਿਟਨੈੱਸ ਬੈਂਡ ਦਾ ਮੁੱਲ ਲਾਗਤ ਤੋਂ {markupPercent}% ਵੱਧ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਉਸ ਉੱਤੇ {discountPercent}% ਛੂਟ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-051": {
    "en": [
      "For every {paidUnits} shirts a customer buys, the shop gives {freeUnits} more free. What discount percentage does this offer amount to?",
      "A store runs a “{paidUnits} + {freeUnits} free” sale on identical articles. Express the offer as a single discount percentage."
    ],
    "hi": [
      "ग्राहक हर {paidUnits} शर्ट खरीदता है तो दुकान साथ में {freeUnits} शर्ट मुफ़्त देती है। यह प्रस्ताव कितने प्रतिशत छूट के बराबर है?",
      "एक स्टोर एक जैसी वस्तुओं पर “{paidUnits} के साथ {freeUnits} मुफ़्त” की सेल चलाता है। इस प्रस्ताव को एकल छूट प्रतिशत के रूप में लिखिए।"
    ],
    "pa": [
      "ਗਾਹਕ ਹਰ {paidUnits} ਕਮੀਜ਼ ਖਰੀਦਦਾ ਹੈ ਤਾਂ ਦੁਕਾਨ ਨਾਲ {freeUnits} ਕਮੀਜ਼ ਮੁਫ਼ਤ ਦਿੰਦੀ ਹੈ। ਇਹ ਪੇਸ਼ਕਸ਼ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਛੂਟ ਦੇ ਬਰਾਬਰ ਹੈ?",
      "ਇੱਕ ਸਟੋਰ ਇੱਕੋ ਜਿਹੀਆਂ ਵਸਤੂਆਂ ਉੱਤੇ “{paidUnits} ਦੇ ਨਾਲ {freeUnits} ਮੁਫ਼ਤ” ਦੀ ਸੇਲ ਲਾਉਂਦਾ ਹੈ। ਇਸ ਪੇਸ਼ਕਸ਼ ਨੂੰ ਇੱਕਲੀ ਛੂਟ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਲਿਖੋ।"
    ]
  },
  "PNL-QL-052": {
    "en": [
      "A shirt is marked at ₹{unitMarkedPrice}. If a customer buys {paidUnits} shirts, he gets {freeUnits} more free. How much does each shirt effectively cost him?",
      "Shirts with a marked price of ₹{unitMarkedPrice} each are sold under the offer “Buy {paidUnits}, get {freeUnits} free”. Find the effective price of one shirt."
    ],
    "hi": [
      "एक शर्ट का अंकित मूल्य ₹{unitMarkedPrice} है। ग्राहक {paidUnits} शर्ट खरीदता है और साथ में {freeUnits} शर्ट मुफ़्त पाता है। प्रत्येक शर्ट उसे प्रभावी रूप से कितने में पड़ती है?",
      "₹{unitMarkedPrice} प्रति शर्ट अंकित मूल्य वाली शर्टें “{paidUnits} खरीदें, {freeUnits} मुफ़्त पाएँ” के प्रस्ताव पर बिकती हैं। एक शर्ट का प्रभावी मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਕਮੀਜ਼ ਦਾ ਅੰਕਿਤ ਮੁੱਲ ₹{unitMarkedPrice} ਹੈ। ਗਾਹਕ {paidUnits} ਕਮੀਜ਼ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਨਾਲ {freeUnits} ਕਮੀਜ਼ ਮੁਫ਼ਤ ਪਾਉਂਦਾ ਹੈ। ਉਸ ਨੂੰ ਹਰ ਕਮੀਜ਼ ਪ੍ਰਭਾਵੀ ਤੌਰ 'ਤੇ ਕਿੰਨੇ ਦੀ ਪੈਂਦੀ ਹੈ?",
      "₹{unitMarkedPrice} ਪ੍ਰਤੀ ਕਮੀਜ਼ ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੀਆਂ ਕਮੀਜ਼ਾਂ “{paidUnits} ਖਰੀਦੋ, {freeUnits} ਮੁਫ਼ਤ ਲਵੋ” ਦੀ ਪੇਸ਼ਕਸ਼ 'ਤੇ ਵਿਕਦੀਆਂ ਹਨ। ਇੱਕ ਕਮੀਜ਼ ਦਾ ਪ੍ਰਭਾਵੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-053": {
    "en": [
      "The bill for an induction cooktop is ₹{billedPrice}. The shop credits ₹{cashbackAmount} back to the buyer's wallet. How much does the buyer effectively spend?",
      "A buyer is billed ₹{billedPrice} for a ceiling fan and gets ₹{cashbackAmount} cashback afterwards. Find the net amount he has paid."
    ],
    "hi": [
      "एक इंडक्शन कुकटॉप का बिल ₹{billedPrice} है। दुकान खरीदार के वॉलेट में ₹{cashbackAmount} वापस जमा करती है। खरीदार वास्तव में कितना खर्च करता है?",
      "एक खरीदार को एक सीलिंग फैन के लिए ₹{billedPrice} का बिल मिलता है और बाद में ₹{cashbackAmount} का कैशबैक मिलता है। उसने कुल कितनी राशि चुकाई?"
    ],
    "pa": [
      "ਇੱਕ ਇੰਡਕਸ਼ਨ ਕੁੱਕਟੌਪ ਦਾ ਬਿੱਲ ₹{billedPrice} ਹੈ। ਦੁਕਾਨ ਖਰੀਦਦਾਰ ਦੇ ਵਾਲਿਟ ਵਿੱਚ ₹{cashbackAmount} ਵਾਪਸ ਜਮ੍ਹਾਂ ਕਰਦੀ ਹੈ। ਖਰੀਦਦਾਰ ਅਸਲ ਵਿੱਚ ਕਿੰਨਾ ਖਰਚ ਕਰਦਾ ਹੈ?",
      "ਇੱਕ ਖਰੀਦਦਾਰ ਨੂੰ ਇੱਕ ਸੀਲਿੰਗ ਫੈਨ ਲਈ ₹{billedPrice} ਦਾ ਬਿੱਲ ਮਿਲਦਾ ਹੈ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ₹{cashbackAmount} ਦਾ ਕੈਸ਼ਬੈਕ ਮਿਲਦਾ ਹੈ। ਉਸ ਨੇ ਕੁੱਲ ਕਿੰਨੀ ਰਕਮ ਅਦਾ ਕੀਤੀ?"
    ]
  },
  "PNL-QL-054": {
    "en": [
      "The bill for a tablet is ₹{billedPrice}, and the bank returns {cashbackPercent}% of it as cashback. How much does the purchase finally cost?",
      "A card payment of ₹{billedPrice} for an LED television earns {cashbackPercent}% cashback. Find the net cost to the customer."
    ],
    "hi": [
      "एक टैबलेट का बिल ₹{billedPrice} है और बैंक उसका {cashbackPercent}% कैशबैक के रूप में लौटाता है। खरीद की अंतिम लागत कितनी है?",
      "एक एलईडी टीवी के लिए ₹{billedPrice} के कार्ड भुगतान पर {cashbackPercent}% कैशबैक मिलता है। ग्राहक की शुद्ध लागत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਟੈਬਲੇਟ ਦਾ ਬਿੱਲ ₹{billedPrice} ਹੈ ਅਤੇ ਬੈਂਕ ਉਸ ਦਾ {cashbackPercent}% ਕੈਸ਼ਬੈਕ ਵਜੋਂ ਮੋੜਦਾ ਹੈ। ਖਰੀਦ ਦੀ ਅੰਤਿਮ ਲਾਗਤ ਕਿੰਨੀ ਹੈ?",
      "ਇੱਕ ਐੱਲਈਡੀ ਟੀਵੀ ਲਈ ₹{billedPrice} ਦੇ ਕਾਰਡ ਭੁਗਤਾਨ 'ਤੇ {cashbackPercent}% ਕੈਸ਼ਬੈਕ ਮਿਲਦਾ ਹੈ। ਗਾਹਕ ਦੀ ਸ਼ੁੱਧ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-055": {
    "en": [
      "A shop gives {discountPercent}% off on a dining table marked at ₹{markedPrice}. A flat coupon of ₹{couponAmount} is then deducted from the bill. How much does the customer finally pay?",
      "On a computer table with a price tag of ₹{markedPrice}, a customer gets a {discountPercent}% discount and an extra ₹{couponAmount} coupon. Find the effective price he pays."
    ],
    "hi": [
      "एक दुकान ₹{markedPrice} अंकित मूल्य वाले एक डाइनिंग टेबल पर {discountPercent}% छूट देती है। फिर बिल में से ₹{couponAmount} का सीधा कूपन घटाया जाता है। ग्राहक अंत में कितना देता है?",
      "₹{markedPrice} के टैग वाले एक कंप्यूटर टेबल पर ग्राहक को {discountPercent}% छूट और ₹{couponAmount} का अतिरिक्त कूपन मिलता है। उसे प्रभावी रूप से कितना देना पड़ता है?"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨ ₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਡਾਈਨਿੰਗ ਟੇਬਲ ਉੱਤੇ {discountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ। ਫਿਰ ਬਿੱਲ ਵਿੱਚੋਂ ₹{couponAmount} ਦਾ ਸਿੱਧਾ ਕੂਪਨ ਘਟਾਇਆ ਜਾਂਦਾ ਹੈ। ਗਾਹਕ ਅੰਤ ਵਿੱਚ ਕਿੰਨਾ ਦਿੰਦਾ ਹੈ?",
      "₹{markedPrice} ਦੇ ਟੈਗ ਵਾਲੇ ਇੱਕ ਕੰਪਿਊਟਰ ਟੇਬਲ ਉੱਤੇ ਗਾਹਕ ਨੂੰ {discountPercent}% ਛੂਟ ਅਤੇ ₹{couponAmount} ਦਾ ਵਾਧੂ ਕੂਪਨ ਮਿਲਦਾ ਹੈ। ਉਸ ਨੂੰ ਪ੍ਰਭਾਵੀ ਤੌਰ 'ਤੇ ਕਿੰਨਾ ਦੇਣਾ ਪੈਂਦਾ ਹੈ?"
    ]
  },
  "PNL-QL-056": {
    "en": [
      "For a trolley bag priced at ₹{markedPrice}, one seller gives {discountPercent}% off and another gives ₹{cashbackAmount} cashback. Which is cheaper for the buyer, and by how many rupees?",
      "Compare {discountPercent}% off with ₹{cashbackAmount} cashback on a travel bag whose marked price is ₹{markedPrice}. Find the cheaper offer and the difference in effective cost."
    ],
    "hi": [
      "₹{markedPrice} मूल्य वाले एक ट्रॉली बैग के लिए एक विक्रेता {discountPercent}% छूट देता है और दूसरा ₹{cashbackAmount} कैशबैक देता है। खरीदार के लिए कौन-सा सस्ता है और कितने रुपये से?",
      "₹{markedPrice} अंकित मूल्य वाले एक ट्रैवल बैग पर {discountPercent}% छूट की तुलना ₹{cashbackAmount} कैशबैक से कीजिए। सस्ता प्रस्ताव और प्रभावी लागत का अंतर ज्ञात कीजिए।"
    ],
    "pa": [
      "₹{markedPrice} ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਟਰਾਲੀ ਬੈਗ ਲਈ ਇੱਕ ਵਿਕਰੇਤਾ {discountPercent}% ਛੂਟ ਦਿੰਦਾ ਹੈ ਅਤੇ ਦੂਜਾ ₹{cashbackAmount} ਕੈਸ਼ਬੈਕ ਦਿੰਦਾ ਹੈ। ਖਰੀਦਦਾਰ ਲਈ ਕਿਹੜਾ ਸਸਤਾ ਹੈ ਅਤੇ ਕਿੰਨੇ ਰੁਪਏ ਨਾਲ?",
      "₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਟ੍ਰੈਵਲ ਬੈਗ ਉੱਤੇ {discountPercent}% ਛੂਟ ਦੀ ਤੁਲਨਾ ₹{cashbackAmount} ਕੈਸ਼ਬੈਕ ਨਾਲ ਕਰੋ। ਸਸਤੀ ਪੇਸ਼ਕਸ਼ ਅਤੇ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-057": {
    "en": [
      "During a festival sale, a shop gives {firstDiscountPercent}%, then {secondDiscountPercent}%, then {thirdDiscountPercent}% off one after another on a woollen coat marked at ₹{markedPrice}. Find the price the customer pays.",
      "Successive discounts of {firstDiscountPercent}%, {secondDiscountPercent}% and {thirdDiscountPercent}% are allowed on a sweater whose tag price is ₹{markedPrice}. What is the selling price after all three discounts?"
    ],
    "hi": [
      "त्योहार की सेल में एक दुकान ₹{markedPrice} अंकित मूल्य वाले एक ऊनी कोट पर एक के बाद एक {firstDiscountPercent}%, {secondDiscountPercent}% और {thirdDiscountPercent}% की छूट देती है। ग्राहक द्वारा दिया गया मूल्य ज्ञात कीजिए।",
      "₹{markedPrice} टैग मूल्य वाले एक स्वेटर पर {firstDiscountPercent}%, {secondDiscountPercent}% और {thirdDiscountPercent}% की क्रमिक छूटें दी जाती हैं। तीनों छूटों के बाद विक्रय मूल्य कितना है?"
    ],
    "pa": [
      "ਤਿਉਹਾਰ ਦੀ ਸੇਲ ਵਿੱਚ ਇੱਕ ਦੁਕਾਨ ₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਊਨੀ ਕੋਟ ਉੱਤੇ ਇੱਕ ਤੋਂ ਬਾਅਦ ਇੱਕ {firstDiscountPercent}%, {secondDiscountPercent}% ਅਤੇ {thirdDiscountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ। ਗਾਹਕ ਵੱਲੋਂ ਦਿੱਤਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
      "₹{markedPrice} ਟੈਗ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਸਵੈਟਰ ਉੱਤੇ {firstDiscountPercent}%, {secondDiscountPercent}% ਅਤੇ {thirdDiscountPercent}% ਦੀਆਂ ਲਗਾਤਾਰ ਛੂਟਾਂ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਤਿੰਨੋਂ ਛੂਟਾਂ ਤੋਂ ਬਾਅਦ ਵਿਕਰੀ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    ]
  },
  "PNL-QL-058": {
    "en": [
      "A ₹{couponAmount} coupon is valid only if the bill is ₹{minimumSpend} or more. A customer's bill is ₹{billedPrice}. Is the coupon valid, and what does he effectively pay?",
      "A customer's bill is ₹{billedPrice}. The shop's ₹{couponAmount} coupon needs a minimum spend of ₹{minimumSpend}. Decide whether the coupon works and find the amount payable."
    ],
    "hi": [
      "₹{couponAmount} का कूपन तभी मान्य है जब बिल ₹{minimumSpend} या उससे अधिक हो। एक ग्राहक का बिल ₹{billedPrice} है। क्या कूपन मान्य है, और वह प्रभावी रूप से कितना देता है?",
      "एक ग्राहक का बिल ₹{billedPrice} है। दुकान के ₹{couponAmount} के कूपन के लिए कम से कम ₹{minimumSpend} की खरीद ज़रूरी है। तय कीजिए कि कूपन चलेगा या नहीं और देय राशि ज्ञात कीजिए।"
    ],
    "pa": [
      "₹{couponAmount} ਦਾ ਕੂਪਨ ਤਾਂ ਹੀ ਮਨਜ਼ੂਰ ਹੈ ਜੇ ਬਿੱਲ ₹{minimumSpend} ਜਾਂ ਵੱਧ ਹੋਵੇ। ਇੱਕ ਗਾਹਕ ਦਾ ਬਿੱਲ ₹{billedPrice} ਹੈ। ਕੀ ਕੂਪਨ ਮਨਜ਼ੂਰ ਹੈ, ਅਤੇ ਉਹ ਪ੍ਰਭਾਵੀ ਤੌਰ 'ਤੇ ਕਿੰਨਾ ਦਿੰਦਾ ਹੈ?",
      "ਇੱਕ ਗਾਹਕ ਦਾ ਬਿੱਲ ₹{billedPrice} ਹੈ। ਦੁਕਾਨ ਦੇ ₹{couponAmount} ਦੇ ਕੂਪਨ ਲਈ ਘੱਟੋ-ਘੱਟ ₹{minimumSpend} ਦੀ ਖਰੀਦ ਜ਼ਰੂਰੀ ਹੈ। ਤੈਅ ਕਰੋ ਕਿ ਕੂਪਨ ਚੱਲੇਗਾ ਜਾਂ ਨਹੀਂ ਅਤੇ ਦੇਣਯੋਗ ਰਕਮ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-059": {
    "en": [
      "A customer first gets {discountPercent}% off on a laptop bag marked at ₹{markedPrice}, and then {couponPercent}% off the reduced price using a coupon. How much does he finally pay?",
      "The tag on a fitness band reads ₹{markedPrice}. After {discountPercent}% off, a further {couponPercent}% coupon is used on the new price. Find the effective price."
    ],
    "hi": [
      "एक ग्राहक को ₹{markedPrice} अंकित मूल्य वाले एक लैपटॉप बैग पर पहले {discountPercent}% की छूट मिलती है, फिर कूपन से घटे हुए मूल्य पर {couponPercent}% और छूट मिलती है। वह अंत में कितना देता है?",
      "एक फ़िटनेस बैंड के टैग पर ₹{markedPrice} लिखा है। {discountPercent}% छूट के बाद नए मूल्य पर {couponPercent}% का और कूपन लगाया जाता है। प्रभावी मूल्य ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਗਾਹਕ ਨੂੰ ₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਲੈਪਟਾਪ ਬੈਗ ਉੱਤੇ ਪਹਿਲਾਂ {discountPercent}% ਛੂਟ ਮਿਲਦੀ ਹੈ, ਫਿਰ ਕੂਪਨ ਨਾਲ ਘਟੇ ਮੁੱਲ 'ਤੇ {couponPercent}% ਹੋਰ ਛੂਟ ਮਿਲਦੀ ਹੈ। ਉਹ ਅੰਤ ਵਿੱਚ ਕਿੰਨਾ ਦਿੰਦਾ ਹੈ?",
      "ਇੱਕ ਫ਼ਿਟਨੈੱਸ ਬੈਂਡ ਦੇ ਟੈਗ ਉੱਤੇ ₹{markedPrice} ਲਿਖਿਆ ਹੈ। {discountPercent}% ਛੂਟ ਤੋਂ ਬਾਅਦ ਨਵੇਂ ਮੁੱਲ 'ਤੇ {couponPercent}% ਦਾ ਹੋਰ ਕੂਪਨ ਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਪ੍ਰਭਾਵੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-060": {
    "en": [
      "A bank gives {cashbackPercent}% cashback on a bill of ₹{billedPrice} for a tablet, but never more than ₹{cashbackCap}. Find the cashback and the net cost.",
      "Paying ₹{billedPrice} for an LED television gives {cashbackPercent}% cashback, with the cashback capped at ₹{cashbackCap}. What is the cashback, and what does the buyer effectively pay?"
    ],
    "hi": [
      "एक बैंक एक टैबलेट के ₹{billedPrice} के बिल पर {cashbackPercent}% कैशबैक देता है, पर ₹{cashbackCap} से अधिक नहीं। कैशबैक और शुद्ध लागत ज्ञात कीजिए।",
      "एक एलईडी टीवी के लिए ₹{billedPrice} चुकाने पर {cashbackPercent}% कैशबैक मिलता है, जिसकी सीमा ₹{cashbackCap} है। कैशबैक कितना है और खरीदार प्रभावी रूप से कितना देता है?"
    ],
    "pa": [
      "ਇੱਕ ਬੈਂਕ ਇੱਕ ਟੈਬਲੇਟ ਦੇ ₹{billedPrice} ਦੇ ਬਿੱਲ 'ਤੇ {cashbackPercent}% ਕੈਸ਼ਬੈਕ ਦਿੰਦਾ ਹੈ, ਪਰ ₹{cashbackCap} ਤੋਂ ਵੱਧ ਨਹੀਂ। ਕੈਸ਼ਬੈਕ ਅਤੇ ਸ਼ੁੱਧ ਲਾਗਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਐੱਲਈਡੀ ਟੀਵੀ ਲਈ ₹{billedPrice} ਅਦਾ ਕਰਨ 'ਤੇ {cashbackPercent}% ਕੈਸ਼ਬੈਕ ਮਿਲਦਾ ਹੈ, ਜਿਸ ਦੀ ਸੀਮਾ ₹{cashbackCap} ਹੈ। ਕੈਸ਼ਬੈਕ ਕਿੰਨਾ ਹੈ ਅਤੇ ਖਰੀਦਦਾਰ ਪ੍ਰਭਾਵੀ ਤੌਰ 'ਤੇ ਕਿੰਨਾ ਦਿੰਦਾ ਹੈ?"
    ]
  },
  "PNL-QL-061": {
    "en": [
      "A shop allows {discountPercent}% off on a tablet marked at ₹{markedPrice}. A wallet app returns {cashbackPercent}% of the marked price as cashback, capped at ₹{cashbackCap}. What is the bill amount, the cashback and the net cost?",
      "For an LED television with a tag price of ₹{markedPrice}, the bill is made after {discountPercent}% off. Cashback of {cashbackPercent}% is given on the tag price, with a ceiling of ₹{cashbackCap}. Find the billed price, cashback and effective cost."
    ],
    "hi": [
      "एक दुकान ₹{markedPrice} अंकित मूल्य वाले एक टैबलेट पर {discountPercent}% छूट देती है। एक वॉलेट ऐप अंकित मूल्य का {cashbackPercent}% कैशबैक लौटाता है, जो ₹{cashbackCap} तक सीमित है। बिल राशि, कैशबैक और शुद्ध लागत क्या है?",
      "₹{markedPrice} टैग मूल्य वाले एक एलईडी टीवी का बिल {discountPercent}% छूट के बाद बनता है। टैग मूल्य पर {cashbackPercent}% कैशबैक मिलता है, जिसकी ऊपरी सीमा ₹{cashbackCap} है। बिल की राशि, कैशबैक और प्रभावी लागत ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਦੁਕਾਨ ₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਟੈਬਲੇਟ ਉੱਤੇ {discountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ। ਇੱਕ ਵਾਲਿਟ ਐਪ ਅੰਕਿਤ ਮੁੱਲ ਦਾ {cashbackPercent}% ਕੈਸ਼ਬੈਕ ਮੋੜਦੀ ਹੈ, ਜੋ ₹{cashbackCap} ਤੱਕ ਸੀਮਤ ਹੈ। ਬਿੱਲ ਦੀ ਰਕਮ, ਕੈਸ਼ਬੈਕ ਅਤੇ ਸ਼ੁੱਧ ਲਾਗਤ ਕੀ ਹੈ?",
      "₹{markedPrice} ਟੈਗ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਐੱਲਈਡੀ ਟੀਵੀ ਦਾ ਬਿੱਲ {discountPercent}% ਛੂਟ ਤੋਂ ਬਾਅਦ ਬਣਦਾ ਹੈ। ਟੈਗ ਮੁੱਲ 'ਤੇ {cashbackPercent}% ਕੈਸ਼ਬੈਕ ਮਿਲਦਾ ਹੈ, ਜਿਸ ਦੀ ਉਪਰਲੀ ਸੀਮਾ ₹{cashbackCap} ਹੈ। ਬਿੱਲ ਦੀ ਰਕਮ, ਕੈਸ਼ਬੈਕ ਅਤੇ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-062": {
    "en": [
      "The discount on an article is {fractionNumerator}/{fractionDenominator} of its marked price. Express the discount as a percentage.",
      "A customer saves {fractionNumerator}/{fractionDenominator} of the marked price on a purchase. What percentage discount is this?"
    ],
    "hi": [
      "एक वस्तु पर दी गई छूट उसके अंकित मूल्य की {fractionNumerator}/{fractionDenominator} है। छूट को प्रतिशत में व्यक्त कीजिए।",
      "एक ग्राहक किसी खरीद पर अंकित मूल्य का {fractionNumerator}/{fractionDenominator} भाग बचाता है। यह कितने प्रतिशत छूट है?"
    ],
    "pa": [
      "ਇੱਕ ਵਸਤੂ ਉੱਤੇ ਦਿੱਤੀ ਛੂਟ ਉਸ ਦੇ ਅੰਕਿਤ ਮੁੱਲ ਦੀ {fractionNumerator}/{fractionDenominator} ਹੈ। ਛੂਟ ਨੂੰ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਲਿਖੋ।",
      "ਇੱਕ ਗਾਹਕ ਕਿਸੇ ਖਰੀਦ ਉੱਤੇ ਅੰਕਿਤ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹਿੱਸਾ ਬਚਾਉਂਦਾ ਹੈ। ਇਹ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਛੂਟ ਹੈ?"
    ]
  },
  "PNL-QL-063": {
    "en": [
      "A customer pays {paidPart} parts of money for every {markedPart} parts of the marked price. Find the discount percentage.",
      "Paid price : marked price = {paidPart} : {markedPart} for an article. By what percentage was the marked price reduced?"
    ],
    "hi": [
      "एक ग्राहक अंकित मूल्य के हर {markedPart} भाग के बदले {paidPart} भाग राशि चुकाता है। छूट प्रतिशत ज्ञात कीजिए।",
      "एक वस्तु के लिए चुकाया गया मूल्य : अंकित मूल्य = {paidPart} : {markedPart} है। अंकित मूल्य में कितने प्रतिशत की कमी की गई?"
    ],
    "pa": [
      "ਇੱਕ ਗਾਹਕ ਅੰਕਿਤ ਮੁੱਲ ਦੇ ਹਰ {markedPart} ਹਿੱਸੇ ਬਦਲੇ {paidPart} ਹਿੱਸਾ ਰਕਮ ਅਦਾ ਕਰਦਾ ਹੈ। ਛੂਟ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।",
      "ਇੱਕ ਵਸਤੂ ਲਈ ਅਦਾ ਕੀਤਾ ਮੁੱਲ : ਅੰਕਿਤ ਮੁੱਲ = {paidPart} : {markedPart} ਹੈ। ਅੰਕਿਤ ਮੁੱਲ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦੀ ਕਮੀ ਕੀਤੀ ਗਈ?"
    ]
  },
  "PNL-QL-064": {
    "en": [
      "A customer's bill for an induction cooktop is ₹{billedPrice}. One shop offers {discountPercent}% off; another offers a ₹{couponAmount} coupon only on bills of at least ₹{minimumSpend}. Which offer gives the lower cost, and what is the difference?",
      "Shop A allows {discountPercent}% off a ₹{billedPrice} bill. Shop B gives ₹{couponAmount} off, but only if the bill is ₹{minimumSpend} or above. Find the better eligible offer and the difference in effective cost."
    ],
    "hi": [
      "एक ग्राहक का एक इंडक्शन कुकटॉप का बिल ₹{billedPrice} है। एक दुकान {discountPercent}% छूट देती है; दूसरी दुकान केवल कम से कम ₹{minimumSpend} के बिल पर ₹{couponAmount} का कूपन देती है। किस प्रस्ताव में लागत कम है और अंतर कितना है?",
      "दुकान A ₹{billedPrice} के बिल पर {discountPercent}% छूट देती है। दुकान B ₹{couponAmount} की छूट देती है, पर केवल तब जब बिल ₹{minimumSpend} या उससे अधिक हो। बेहतर पात्र प्रस्ताव और प्रभावी लागत का अंतर ज्ञात कीजिए।"
    ],
    "pa": [
      "ਇੱਕ ਗਾਹਕ ਦਾ ਇੱਕ ਇੰਡਕਸ਼ਨ ਕੁੱਕਟੌਪ ਦਾ ਬਿੱਲ ₹{billedPrice} ਹੈ। ਇੱਕ ਦੁਕਾਨ {discountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ; ਦੂਜੀ ਦੁਕਾਨ ਸਿਰਫ਼ ਘੱਟੋ-ਘੱਟ ₹{minimumSpend} ਦੇ ਬਿੱਲ ਉੱਤੇ ₹{couponAmount} ਦਾ ਕੂਪਨ ਦਿੰਦੀ ਹੈ। ਕਿਹੜੀ ਪੇਸ਼ਕਸ਼ ਵਿੱਚ ਲਾਗਤ ਘੱਟ ਹੈ ਅਤੇ ਅੰਤਰ ਕਿੰਨਾ ਹੈ?",
      "ਦੁਕਾਨ A ₹{billedPrice} ਦੇ ਬਿੱਲ 'ਤੇ {discountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ। ਦੁਕਾਨ B ₹{couponAmount} ਦੀ ਛੂਟ ਦਿੰਦੀ ਹੈ, ਪਰ ਸਿਰਫ਼ ਉਦੋਂ ਜਦੋਂ ਬਿੱਲ ₹{minimumSpend} ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਹੋਵੇ। ਬਿਹਤਰ ਯੋਗ ਪੇਸ਼ਕਸ਼ ਅਤੇ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    ]
  },
  "PNL-QL-069": {
    "en": [
      "On a dining table marked at ₹{markedPrice}, a customer can use a {discountPercent}% discount and a ₹{couponAmount} coupon in either order. Which order is cheaper, and by how much?",
      "A cart item is marked at ₹{markedPrice}. The buyer has a {discountPercent}% discount and a ₹{couponAmount} coupon, and can apply them in either order. Find the better order and the difference in the final price."
    ],
    "hi": [
      "₹{markedPrice} अंकित मूल्य वाले एक डाइनिंग टेबल पर ग्राहक {discountPercent}% छूट और ₹{couponAmount} का कूपन किसी भी क्रम में लगा सकता है। कौन-सा क्रम सस्ता है और कितने से?",
      "कार्ट की एक वस्तु पर ₹{markedPrice} अंकित है। खरीदार के पास {discountPercent}% छूट और ₹{couponAmount} का कूपन है, जिन्हें वह किसी भी क्रम में लगा सकता है। बेहतर क्रम और अंतिम मूल्य का अंतर ज्ञात कीजिए।"
    ],
    "pa": [
      "₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਡਾਈਨਿੰਗ ਟੇਬਲ ਉੱਤੇ ਗਾਹਕ {discountPercent}% ਛੂਟ ਅਤੇ ₹{couponAmount} ਦਾ ਕੂਪਨ ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ ਲਾ ਸਕਦਾ ਹੈ। ਕਿਹੜਾ ਕ੍ਰਮ ਸਸਤਾ ਹੈ ਅਤੇ ਕਿੰਨੇ ਨਾਲ?",
      "ਕਾਰਟ ਦੀ ਇੱਕ ਵਸਤੂ ਉੱਤੇ ₹{markedPrice} ਲਿਖਿਆ ਹੈ। ਖਰੀਦਦਾਰ ਕੋਲ {discountPercent}% ਛੂਟ ਅਤੇ ₹{couponAmount} ਦਾ ਕੂਪਨ ਹੈ, ਜੋ ਉਹ ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ ਲਾ ਸਕਦਾ ਹੈ। ਬਿਹਤਰ ਕ੍ਰਮ ਅਤੇ ਅੰਤਿਮ ਮੁੱਲ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    ]
  },
};

export function listPnlAuthoredStemVariantQlIds(): readonly string[] {
  return Object.keys(STEMS).sort();
}

export function hasPnlAuthoredStemVariants(qlId: string): boolean {
  return Boolean(STEMS[qlId]);
}

export function stemHash(value: string): number {
  let h = 2166136261;
  for (const character of value) {
    h ^= character.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function selectPnlAuthoredStem(input: Readonly<{
  qlId: string;
  seed: string;
  language: AuthoredStemLanguage;
  variables: Readonly<Record<string, unknown>>;
  canonicalStem: string;
}>): Readonly<{ stem: string; variant: number }> {
  const variants = STEMS[input.qlId]?.[input.language];
  if (!variants) return { stem: input.canonicalStem, variant: 0 };
  const variant = stemHash(input.seed + ":" + input.qlId + ":authored-stem") % 3;
  if (variant === 0) return { stem: input.canonicalStem, variant };
  const stem = variants[variant - 1]!.replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, (token, key: string) =>
    key in input.variables ? String(input.variables[key]) : token,
  );
  if (/\{[A-Za-z][A-Za-z0-9_]*\}/.test(stem)) {
    throw new Error(input.qlId + "/" + input.language + ": authored stem has unresolved variables.");
  }
  return { stem, variant };
}
