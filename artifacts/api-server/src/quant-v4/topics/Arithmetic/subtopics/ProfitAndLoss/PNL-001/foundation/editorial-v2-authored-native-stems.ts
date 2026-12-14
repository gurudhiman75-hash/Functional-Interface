/**
 * Hand-authored canonical stems (hi/pa) for rewritten chapters. Applied by the
 * Wave 03 reconstruction so the committed editorial JSON stays reproducible.
 */
export const AUTHORED_NATIVE_STEMS = {
  "hi": {
    "PNL-QL-001": {
      "contextFamily": "appliance resale – mixer grinder",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार मिक्सर ग्राइंडर ₹{costPrice} में खरीदकर ₹{sellingPrice} में बेच देता है।"
        }
      ],
      "prompt": "उसे कितना लाभ होता है?"
    },
    "PNL-QL-002": {
      "contextFamily": "furniture resale – study table",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार स्टडी टेबल ₹{costPrice} में खरीदकर ₹{sellingPrice} में बेच देता है।"
        }
      ],
      "prompt": "उसे कितनी हानि होती है?"
    },
    "PNL-QL-003": {
      "contextFamily": "wheels resale – bicycle",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार साइकिल ₹{costPrice} में खरीदकर ₹{sellingPrice} में बेच देता है।"
        }
      ],
      "prompt": "लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-004": {
      "contextFamily": "machine resale – water pump",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार वाटर पंप ₹{costPrice} में खरीदकर ₹{sellingPrice} में बेच देता है।"
        }
      ],
      "prompt": "हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-005": {
      "contextFamily": "appliance resale – mixer grinder (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार मिक्सर ग्राइंडर ₹{costPrice} में खरीदता है।"
        }
      ],
      "prompt": "{profitPercent}% लाभ के लिए उसे इसे कितने में बेचना चाहिए?"
    },
    "PNL-QL-006": {
      "contextFamily": "machine resale – water pump (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार वाटर पंप ₹{costPrice} में खरीदता है।"
        }
      ],
      "prompt": "{lossPercent}% हानि सहकर उसे इसे कितने में बेचना होगा?"
    },
    "PNL-QL-007": {
      "contextFamily": "electronics resale – smartphone",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार स्मार्टफोन ₹{sellingPrice} में बेचकर {profitPercent}% लाभ कमाता है।"
        }
      ],
      "prompt": "इसका क्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-008": {
      "contextFamily": "furniture resale – study table (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार स्टडी टेबल ₹{sellingPrice} में बेचकर {lossPercent}% हानि उठाता है।"
        }
      ],
      "prompt": "इसका क्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-009": {
      "contextFamily": "generic resale – article",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार को एक वस्तु पर ₹{profitAmount} का लाभ होता है, जो उसके क्रय मूल्य का {profitPercent}% है।"
        }
      ],
      "prompt": "क्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-010": {
      "contextFamily": "machine resale – water pump (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार को वाटर पंप पर ₹{lossAmount} की हानि होती है, जो उसके क्रय मूल्य का {lossPercent}% है।"
        }
      ],
      "prompt": "क्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-011": {
      "contextFamily": "sports resale – cricket kit",
      "blocks": [
        {
          "type": "paragraph",
          "content": "क्रिकेट किट की लागत ₹{costPrice} है। इसे बेचने पर ₹{profitAmount} का लाभ होता है।"
        }
      ],
      "prompt": "लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-012": {
      "contextFamily": "appliance resale – mixer grinder (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "मिक्सर ग्राइंडर की लागत ₹{costPrice} है। इसे बेचने पर ₹{lossAmount} की हानि होती है।"
        }
      ],
      "prompt": "हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-013": {
      "contextFamily": "electronics resale – smartphone (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "स्मार्टफोन का क्रय मूल्य और विक्रय मूल्य {costPart} : {sellingPart} के अनुपात में हैं।"
        }
      ],
      "prompt": "लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-014": {
      "contextFamily": "generic resale – article (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार एक वस्तु {profitPercent}% लाभ पर बेचता है।"
        }
      ],
      "prompt": "उसके क्रय मूल्य और विक्रय मूल्य का अनुपात ज्ञात कीजिए।"
    },
    "PNL-QL-015": {
      "contextFamily": "apparel resale – woollen jacket",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार ऊनी जैकेट {lossPercent}% हानि पर बेचता है।"
        }
      ],
      "prompt": "उसके क्रय मूल्य और विक्रय मूल्य का अनुपात ज्ञात कीजिए।"
    },
    "PNL-QL-016": {
      "contextFamily": "generic resale – article (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक वस्तु बेचने पर एक विक्रेता का लाभ विक्रय मूल्य का {marginPercent}% है।"
        }
      ],
      "prompt": "क्रय मूल्य पर लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-017": {
      "contextFamily": "generic resale – article (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार को एक वस्तु के क्रय मूल्य पर {profitPercent}% लाभ होता है।"
        }
      ],
      "prompt": "यह लाभ विक्रय मूल्य का कितना प्रतिशत है?"
    },
    "PNL-QL-018": {
      "contextFamily": "electronics resale – smartphone (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार की स्मार्टफोन की लागत ₹{costPrice} है।"
        }
      ],
      "prompt": "वह इसे {profitPercent}% लाभ पर बेचता है। रुपयों में लाभ ज्ञात कीजिए।"
    },
    "PNL-QL-019": {
      "contextFamily": "appliance resale – mixer grinder (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार की मिक्सर ग्राइंडर की लागत ₹{costPrice} है।"
        }
      ],
      "prompt": "वह इसे {lossPercent}% हानि पर बेचता है। रुपयों में हानि ज्ञात कीजिए।"
    },
    "PNL-QL-020": {
      "contextFamily": "furniture resale – study table (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक डीलर की स्टडी टेबल की लागत ₹{costPrice} है।"
        }
      ],
      "prompt": "₹{profitAmount} का लाभ कमाने के लिए उसे इसे कितने में बेचना चाहिए?"
    },
    "PNL-QL-021": {
      "contextFamily": "machine resale – water pump (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक डीलर की वाटर पंप की लागत ₹{costPrice} है।"
        }
      ],
      "prompt": "₹{lossAmount} की हानि सहने के लिए उसे इसे कितने में बेचना चाहिए?"
    },
    "PNL-QL-022": {
      "contextFamily": "gift resale – wrist watch",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार कलाई घड़ी ₹{sellingPrice} में बेचकर ₹{profitAmount} कमाता है।"
        }
      ],
      "prompt": "यह वस्तु उसे कितने में पड़ी थी?"
    },
    "PNL-QL-023": {
      "contextFamily": "furniture resale – study table (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार स्टडी टेबल ₹{sellingPrice} में बेचकर ₹{lossAmount} गँवाता है।"
        }
      ],
      "prompt": "यह वस्तु उसे कितने में पड़ी थी?"
    },
    "PNL-QL-024": {
      "contextFamily": "generic resale – article (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार का एक वस्तु पर लाभ उसके क्रय मूल्य का {fractionNumerator}/{fractionDenominator} है।"
        }
      ],
      "prompt": "लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-025": {
      "contextFamily": "generic resale – article (6)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार का एक वस्तु पर हानि उसके क्रय मूल्य का {fractionNumerator}/{fractionDenominator} है।"
        }
      ],
      "prompt": "हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-026": {
      "contextFamily": "generic resale – article (7)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार का एक वस्तु पर लाभ उसके विक्रय मूल्य का {fractionNumerator}/{fractionDenominator} है।"
        }
      ],
      "prompt": "क्रय मूल्य पर लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-027": {
      "contextFamily": "generic resale – article (8)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार का एक वस्तु पर हानि उसके विक्रय मूल्य का {fractionNumerator}/{fractionDenominator} है।"
        }
      ],
      "prompt": "क्रय मूल्य पर हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-028": {
      "contextFamily": "generic resale – article (9)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार एक वस्तु क्रय मूल्य पर {profitPercent}% लाभ पर बेचता है।"
        }
      ],
      "prompt": "लाभ विक्रय मूल्य का कौन-सा भिन्न है?"
    },
    "PNL-QL-029": {
      "contextFamily": "generic resale – article (10)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार एक वस्तु क्रय मूल्य पर {lossPercent}% हानि पर बेचता है।"
        }
      ],
      "prompt": "हानि विक्रय मूल्य का कौन-सा भिन्न है?"
    },
    "PNL-QL-030": {
      "contextFamily": "appliance resale – mixer grinder (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "मिक्सर ग्राइंडर की लागत ₹{costPrice} है। इसे {firstRatePercent}% या {secondRatePercent}% लाभ पर बेचा जा सकता है।"
        }
      ],
      "prompt": "दोनों विक्रय मूल्यों का अंतर ज्ञात कीजिए।"
    },
    "PNL-QL-031": {
      "contextFamily": "machine resale – water pump (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "वाटर पंप की लागत ₹{costPrice} है। एक विक्रय मूल्य पर इसे {profitPercent}% लाभ होता है और दूसरे पर {lossPercent}% हानि।"
        }
      ],
      "prompt": "दोनों विक्रय मूल्यों का अंतर ज्ञात कीजिए।"
    },
    "PNL-QL-032": {
      "contextFamily": "generic resale – article (11)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक वस्तु के {firstRatePercent}% लाभ और {secondRatePercent}% लाभ पर विक्रय मूल्यों में ₹{sellingPriceDifference} का अंतर है।"
        }
      ],
      "prompt": "क्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-033": {
      "contextFamily": "wheels resale – bicycle (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार साइकिल ₹{firstSellingPrice} में बेचकर {firstRatePercent}% लाभ कमाता है।"
        }
      ],
      "prompt": "यदि वह इसे ₹{secondSellingPrice} में बेचता, तो लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-034": {
      "contextFamily": "furniture resale – study table (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार स्टडी टेबल ₹{firstSellingPrice} में बेचकर {firstRatePercent}% हानि उठाता है।"
        }
      ],
      "prompt": "यदि वह इसे ₹{secondSellingPrice} में बेचता, तो लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-035": {
      "contextFamily": "generic resale – article (12)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार एक वस्तु ₹{costPrice} में खरीदकर ₹{sellingPrice} में बेच देता है।"
        }
      ],
      "prompt": "लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-036": {
      "contextFamily": "machine resale – water pump (6)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "वाटर पंप के {firstRatePercent}% लाभ और {secondRatePercent}% हानि पर विक्रय मूल्यों में ₹{sellingPriceDifference} का अंतर है।"
        },
        {
          "type": "equation",
          "latex": "S_1=C\\left(1+\\frac{{firstRatePercent}}{100}\\right),\\qquad S_2=C\\left(1-\\frac{{secondRatePercent}}{100}\\right)"
        }
      ],
      "prompt": "क्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-037": {
      "contextFamily": "apparel offer – blazer",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक ब्लेज़र पर ₹{markedPrice} का अंकित मूल्य लिखा है। दुकानदार उस पर {discountPercent}% छूट देकर बेचता है।"
        }
      ],
      "prompt": "विक्रय मूल्य कितना है?"
    },
    "PNL-QL-038": {
      "contextFamily": "accessory offer – backpack",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक बैकपैक पर ₹{markedPrice} का अंकित मूल्य लिखा है और उसे ₹{sellingPrice} में बेचा जाता है।"
        }
      ],
      "prompt": "छूट की दर कितनी है?"
    },
    "PNL-QL-039": {
      "contextFamily": "furniture offer – study table",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक स्टडी टेबल अंकित मूल्य पर {discountPercent}% छूट देने के बाद ₹{sellingPrice} में बेचा जाता है।"
        }
      ],
      "prompt": "अंकित मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-040": {
      "contextFamily": "appliance offer – mixer grinder",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक मिक्सर ग्राइंडर पर ₹{markedPrice} का अंकित मूल्य लिखा है। उस पर {firstDiscountPercent}% और {secondDiscountPercent}% की क्रमिक छूट दी जाती है।"
        }
      ],
      "prompt": "अंतिम विक्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-041": {
      "contextFamily": "generic offer – article",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकान {firstDiscountPercent}% और {secondDiscountPercent}% की दो क्रमिक छूटों की घोषणा करती है।"
        }
      ],
      "prompt": "इनके बराबर एकल छूट कितनी है?"
    },
    "PNL-QL-042": {
      "contextFamily": "books offer – set of reference books",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक संदर्भ-पुस्तक सेट पर ₹{markedPrice} का अंकित मूल्य लिखा है और उसे {discountPercent}% छूट पर बेचा जाता है।"
        }
      ],
      "prompt": "ग्राहक को कितने रुपये की छूट मिलती है?"
    },
    "PNL-QL-043": {
      "contextFamily": "appliance offer – mixer grinder (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{markedPrice} अंकित मूल्य वाले एक मिक्सर ग्राइंडर पर ₹{discountAmount} की छूट दी जाती है।"
        }
      ],
      "prompt": "छूट की दर कितनी है?"
    },
    "PNL-QL-044": {
      "contextFamily": "accessory offer – backpack (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक बैकपैक पर ₹{markedPrice} का अंकित मूल्य लिखा है। दुकानदार ₹{discountAmount} की छूट देता है।"
        }
      ],
      "prompt": "विक्रय मूल्य कितना है?"
    },
    "PNL-QL-045": {
      "contextFamily": "generic offer – article (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "दो क्रमिक छूटें मिलकर {equivalentDiscountPercent}% की एकल छूट के बराबर हैं। पहली छूट {knownDiscountPercent}% है।"
        }
      ],
      "prompt": "दूसरी छूट ज्ञात कीजिए।"
    },
    "PNL-QL-046": {
      "contextFamily": "electronics offer – smartphone",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक स्मार्टफोन पर ₹{markedPrice} का अंकित मूल्य लिखा है। एक दुकान {singleDiscountPercent}% छूट देती है और दूसरी दुकान {firstDiscountPercent}% तथा {secondDiscountPercent}% की क्रमिक छूट देती है।"
        }
      ],
      "prompt": "कौन-सा प्रस्ताव बेहतर है और कितना?"
    },
    "PNL-QL-047": {
      "contextFamily": "travel offer – travel suitcase",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार एक ट्रैवल सूटकेस ₹{costPrice} में खरीदकर लागत से {markupPercent}% अधिक मूल्य अंकित करता है और फिर {discountPercent}% छूट देता है।"
        }
      ],
      "prompt": "उसका लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-048": {
      "contextFamily": "accessory offer – backpack (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार एक बैकपैक ₹{costPrice} में खरीदकर लागत से {markupPercent}% अधिक मूल्य अंकित करता है और {discountPercent}% छूट देकर बेचता है।"
        }
      ],
      "prompt": "उसका लाभ या हानि रुपयों में ज्ञात कीजिए।"
    },
    "PNL-QL-049": {
      "contextFamily": "cooler offer – air cooler",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता को एक एयर कूलर ₹{costPrice} में पड़ता है और उस पर ₹{markedPrice} अंकित है।"
        }
      ],
      "prompt": "{targetRatePercent}% {targetDirection} के लिए उसे कितनी छूट देनी चाहिए?"
    },
    "PNL-QL-050": {
      "contextFamily": "generic offer – article (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक थोक व्यापारी शर्टों का एक कार्टन ₹{costPrice} में खरीदता है। {discountPercent}% छूट देने के बाद वह कुल {targetRatePercent}% {targetDirection} चाहता है।"
        }
      ],
      "prompt": "उसे कार्टन का मूल्य लागत से कितने प्रतिशत अधिक अंकित करना चाहिए?"
    },
    "PNL-QL-051": {
      "contextFamily": "apparel offer – blazer (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकान एक जैसी शर्टों पर “{paidUnits} खरीदें, {freeUnits} मुफ़्त पाएँ” का प्रस्ताव देती है।"
        }
      ],
      "prompt": "समतुल्य छूट प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-052": {
      "contextFamily": "apparel offer – blazer (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "हर शर्ट पर ₹{unitMarkedPrice} का अंकित मूल्य है। एक स्टोर “{paidUnits} खरीदें, {freeUnits} मुफ़्त पाएँ” का प्रस्ताव देता है।"
        }
      ],
      "prompt": "प्रति शर्ट प्रभावी मूल्य कितना है?"
    },
    "PNL-QL-053": {
      "contextFamily": "appliance offer – mixer grinder (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक ग्राहक एक मिक्सर ग्राइंडर के लिए ₹{billedPrice} देता है और बाद में उसे ₹{cashbackAmount} का कैशबैक मिलता है।"
        }
      ],
      "prompt": "खरीद की प्रभावी लागत कितनी है?"
    },
    "PNL-QL-054": {
      "contextFamily": "electronics offer – smartphone (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक ग्राहक एक स्मार्टफोन के लिए ₹{billedPrice} देता है और बिल की {cashbackPercent}% राशि कैशबैक के रूप में वापस पाता है।"
        }
      ],
      "prompt": "प्रभावी लागत कितनी है?"
    },
    "PNL-QL-055": {
      "contextFamily": "furniture offer – study table (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{markedPrice} अंकित मूल्य वाला एक स्टडी टेबल {discountPercent}% छूट पर बिकता है और ग्राहक छूट के बाद के मूल्य पर ₹{couponAmount} का कूपन भी लगाता है।"
        }
      ],
      "prompt": "प्रभावी मूल्य कितना है?"
    },
    "PNL-QL-056": {
      "contextFamily": "travel offer – travel suitcase (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक ट्रैवल सूटकेस पर ₹{markedPrice} का अंकित मूल्य लिखा है। दुकान A {discountPercent}% छूट देती है, जबकि दुकान B अंकित मूल्य पर ₹{cashbackAmount} का कैशबैक देती है।"
        }
      ],
      "prompt": "किस प्रस्ताव में प्रभावी लागत कम है और कितनी?"
    },
    "PNL-QL-057": {
      "contextFamily": "apparel offer – blazer (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{markedPrice} अंकित मूल्य वाले एक ब्लेज़र पर {firstDiscountPercent}%, {secondDiscountPercent}% और {thirdDiscountPercent}% की तीन क्रमिक छूटें दी जाती हैं।"
        }
      ],
      "prompt": "अंतिम विक्रय मूल्य कितना है?"
    },
    "PNL-QL-058": {
      "contextFamily": "electronics offer – smartphone (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक स्टोर कम से कम ₹{minimumSpend} के बिल पर ₹{couponAmount} का कूपन देता है।"
        }
      ],
      "prompt": "₹{billedPrice} के बिल पर क्या कूपन लागू होगा, और अंत में कितनी राशि देनी होगी?"
    },
    "PNL-QL-059": {
      "contextFamily": "accessory offer – backpack (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{markedPrice} अंकित मूल्य वाले एक बैकपैक पर {discountPercent}% छूट मिलती है और फिर छूट के बाद के मूल्य पर {couponPercent}% का कूपन लगता है।"
        }
      ],
      "prompt": "प्रभावी मूल्य कितना है?"
    },
    "PNL-QL-060": {
      "contextFamily": "electronics offer – smartphone (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक स्मार्टफोन के लिए ₹{billedPrice} के भुगतान पर {cashbackPercent}% कैशबैक मिलता है, जो अधिकतम ₹{cashbackCap} तक सीमित है।"
        }
      ],
      "prompt": "कितना कैशबैक मिलेगा और प्रभावी लागत कितनी होगी?"
    },
    "PNL-QL-061": {
      "contextFamily": "electronics offer – smartphone (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{markedPrice} अंकित मूल्य वाला एक स्मार्टफोन {discountPercent}% छूट पर बिकता है। फिर खरीदार को अंकित मूल्य पर {cashbackPercent}% कैशबैक मिलता है, अधिकतम ₹{cashbackCap} तक।"
        }
      ],
      "prompt": "बिल की राशि, कैशबैक और प्रभावी लागत ज्ञात कीजिए।"
    },
    "PNL-QL-062": {
      "contextFamily": "generic offer – article (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकान किसी वस्तु के अंकित मूल्य का {fractionNumerator}/{fractionDenominator} भाग घटा देती है।"
        }
      ],
      "prompt": "छूट प्रतिशत कितना है?"
    },
    "PNL-QL-063": {
      "contextFamily": "generic offer – article (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक वस्तु के चुकाए गए मूल्य और अंकित मूल्य का अनुपात {paidPart}:{markedPart} है।"
        }
      ],
      "prompt": "कितने प्रतिशत छूट दी गई?"
    },
    "PNL-QL-064": {
      "contextFamily": "appliance offer – mixer grinder (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक मिक्सर ग्राइंडर के ₹{billedPrice} के बिल पर दुकान A {discountPercent}% छूट देती है और दुकान B ₹{minimumSpend} या अधिक के बिल पर मान्य ₹{couponAmount} का कूपन देती है।"
        }
      ],
      "prompt": "पात्र प्रस्तावों में कौन-सा बेहतर है और कितना?"
    },
    "PNL-QL-065": {
      "contextFamily": "appliance offer – mixer grinder (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक मिक्सर ग्राइंडर का अंकित मूल्य ₹{markedPrice} है। तीन दुकानें इसे नीचे दी गई क्रमिक छूटों पर देती हैं।"
        },
        {
          "type": "table",
          "caption": "प्रस्ताव",
          "columns": [
            "प्रस्ताव",
            "पहली छूट",
            "दूसरी छूट"
          ],
          "rowSource": "offerTable"
        }
      ],
      "prompt": "प्रस्ताव {selectedOffer} के अनुसार विक्रय मूल्य कितना है?"
    },
    "PNL-QL-066": {
      "contextFamily": "travel offer – travel suitcase (3)",
      "blocks": [
        {
          "type": "caselet",
          "title": "सूटकेस की बिक्री",
          "paragraphSource": "caseletData"
        },
        {
          "type": "paragraph",
          "content": "एक खुदरा विक्रेता एक ट्रैवल सूटकेस ₹{costPrice} में खरीदता है। वह अंकित मूल्य लागत से {markupPercent}% अधिक रखता है और विज्ञापित {discountPercent}% छूट अंकित मूल्य पर देता है।"
        }
      ],
      "prompt": "उसका लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-067": {
      "contextFamily": "generic offer – article (6)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक स्टोर अपने सामान पर {firstDiscountPercent}% और {secondDiscountPercent}% की क्रमिक छूटों की घोषणा करता है।"
        },
        {
          "type": "statements",
          "lead": "इन दो कथनों को पढ़िए:",
          "statements": [
            "समतुल्य एकल छूट दोनों छूट-दरों का योग होती है।",
            "दूसरी छूट पहली छूट के बाद बचे मूल्य पर निकाली जाती है।"
          ]
        }
      ],
      "prompt": "समतुल्य छूट के बारे में कौन-सा कथन सही है?"
    },
    "PNL-QL-068": {
      "contextFamily": "generic offer – article (7)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक वस्तु का अंकित मूल्य और विक्रय मूल्य नीचे दिए गए रूप में हैं, जहाँ x रुपयों में एक धनात्मक संख्या है।"
        },
        {
          "type": "equation",
          "latex": "M={markedPriceExpression},\\qquad S={sellingPriceExpression}"
        }
      ],
      "prompt": "छूट प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-069": {
      "contextFamily": "furniture offer – study table (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक स्टडी टेबल पर ₹{markedPrice} का अंकित मूल्य लिखा है। {discountPercent}% की छूट और ₹{couponAmount} का सीधा कूपन उपलब्ध हैं।"
        }
      ],
      "prompt": "छूट-फिर-कूपन और कूपन-फिर-छूट की तुलना कीजिए और बेहतर क्रम तथा मूल्य का अंतर ज्ञात कीजिए।"
    },
    "PNL-QL-070": {
      "contextFamily": "cooler offer – air cooler (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता जानना चाहता है कि लक्ष्य लाभ या हानि पाने के लिए उसे एक एयर कूलर पर कितनी छूट देनी होगी।"
        },
        {
          "type": "data_sufficiency",
          "question": "क्या आवश्यक छूट निश्चित रूप से ज्ञात की जा सकती है?",
          "statements": [
            "{statementOne}",
            "{statementTwo}"
          ],
          "answerScheme": "STANDARD_TWO_STATEMENT"
        }
      ],
      "prompt": "चुनिए कि कोई एक कथन पर्याप्त है या दोनों कथन साथ लेने पड़ेंगे।"
    },
    "PNL-QL-071": {
      "contextFamily": "hi:PNL-CP-003:71:इन्वेंटरी प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक स्टेशनरी थोक विक्रेता नोटबुक के पैकेटों की दो खेपें खरीदता है और हर खेप को अलग भाव पर बेचता है। ब्योरा नीचे दिया है।"
        },
        {
          "type": "table",
          "caption": "हर खेप की खरीद और बिक्री",
          "columns": [
            "लॉट",
            "मात्रा और क्रय मूल्य",
            "बिक्री का ब्योरा"
          ],
          "rowSource": "lots"
        }
      ],
      "prompt": "उसका कुल लाभ या हानि प्रतिशत कितना है?"
    },
    "PNL-QL-072": {
      "contextFamily": "hi:PNL-CP-003:72:थोक माल",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक फल विक्रेता फलों के दो क्रेट ₹{commonSellingPrice} प्रति क्रेट की समान कीमत पर बेचता है। पहले क्रेट पर {firstRatePercent}% {firstDirection} और दूसरे पर {secondRatePercent}% {secondDirection} होता है।"
        }
      ],
      "prompt": "उसका कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-073": {
      "contextFamily": "hi:PNL-CP-003:73:स्टॉक निपटान",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक उपकरण विक्रेता ₹{commonCostPrice} प्रति मशीन की दर से दो छोटी मशीनें खरीदता है। पहली मशीन पर {firstRatePercent}% {firstDirection} और दूसरी पर {secondRatePercent}% {secondDirection} होता है।"
        }
      ],
      "prompt": "उसका कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-074": {
      "contextFamily": "hi:PNL-CP-003:74:क्षतिग्रस्त माल वसूली",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक खुदरा विक्रेता ₹{unitCostPrice} प्रति इकाई की दर से {totalQuantity} एक जैसी इकाइयाँ खरीदता है और माल का कुछ हिस्सा नीचे दी गई तालिका के अनुसार बेचता है।"
        },
        {
          "type": "table",
          "caption": "अब तक बिकी इकाइयाँ",
          "columns": [
            "समूह",
            "मात्रा और क्रय मूल्य",
            "बिक्री का ब्योरा"
          ],
          "rowSource": "soldGroups"
        },
        {
          "type": "paragraph",
          "content": "शेष {unsoldQuantity} इकाइयाँ ₹{unsoldRecoveryPerUnit} प्रति इकाई पर निकाल दी जाती हैं।"
        }
      ],
      "prompt": "पूरे माल पर उसका कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-075": {
      "contextFamily": "hi:PNL-CP-003:75:गोदाम स्टॉक",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक गृहसज्जा विक्रेता ₹{unitCostPrice} प्रति सेट की दर से {totalQuantity} सिरेमिक सेट खरीदता है। {damagedQuantity} सेट टूट जाते हैं और केवल ₹{damagedRecoveryPerUnit} प्रति सेट में बिक पाते हैं।"
        },
        {
          "type": "paragraph",
          "content": "वह पूरी खरीद पर कुल {targetRatePercent}% {targetDirection} चाहता है।"
        }
      ],
      "prompt": "हर सही सेट किस भाव पर बेचना चाहिए?"
    },
    "PNL-QL-076": {
      "contextFamily": "hi:PNL-CP-003:76:इन्वेंटरी प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक थोक विक्रेता ₹{unitCostPrice} प्रति इकाई की दर से {paidQuantity} इकाइयों का भुगतान करता है और व्यापार ऑफ़र में {freeQuantity} इकाइयाँ मुफ़्त पाता है।"
        },
        {
          "type": "paragraph",
          "content": "सभी इकाइयाँ ₹{unitSellingPrice} प्रति इकाई की दर से बेची जाती हैं।"
        }
      ],
      "prompt": "उसका कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-077": {
      "contextFamily": "hi:PNL-CP-003:77:थोक माल",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक पुस्तक वितरक अपना माल दो समूहों में बेचता है, जैसा नीचे दिखाया गया है।"
        },
        {
          "type": "table",
          "caption": "दो समूहों में बिका माल",
          "columns": [
            "समूह",
            "मात्रा और क्रय मूल्य",
            "बिक्री का ब्योरा"
          ],
          "rowSource": "groups"
        }
      ],
      "prompt": "उसका कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-078": {
      "contextFamily": "hi:PNL-CP-003:78:स्टॉक निपटान",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक डेयरी विक्रेता अपने माल का कुछ हिस्सा नीचे दिखाए अनुसार बेच चुका है।"
        },
        {
          "type": "table",
          "caption": "माल का बिका हुआ हिस्सा",
          "columns": [
            "समूह",
            "मात्रा और क्रय मूल्य",
            "बिक्री का ब्योरा"
          ],
          "rowSource": "knownGroups"
        },
        {
          "type": "paragraph",
          "content": "शेष {unknownQuantity} इकाइयों की लागत ₹{unknownUnitCostPrice} प्रति इकाई है और इन्हें कुछ प्रतिशत {unknownDirection} पर बेचना है।"
        }
      ],
      "prompt": "पूरे माल पर कुल {targetRatePercent}% {targetDirection} पाने के लिए शेष इकाइयाँ कितने प्रतिशत {unknownDirection} पर बेचनी होंगी?"
    },
    "PNL-QL-079": {
      "contextFamily": "hi:PNL-CP-003:79:क्षतिग्रस्त माल वसूली",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक पुर्ज़े विक्रेता ने अपने माल का कुछ हिस्सा नीचे दिखाए अनुसार बेचा है।"
        },
        {
          "type": "table",
          "caption": "बिका हुआ माल",
          "columns": [
            "समूह",
            "मात्रा और क्रय मूल्य",
            "बिक्री का ब्योरा"
          ],
          "rowSource": "fixedGroups"
        },
        {
          "type": "paragraph",
          "content": "वह ₹{unknownUnitCostPrice} प्रति इकाई की दर से कुछ और इकाइयाँ खरीदकर उन्हें {unknownRatePercent}% {unknownDirection} पर बेचता है।"
        }
      ],
      "prompt": "कुल {targetRatePercent}% {targetDirection} पाने के लिए उसे कितनी और इकाइयाँ खरीदकर बेचनी होंगी?"
    },
    "PNL-QL-080": {
      "contextFamily": "hi:PNL-CP-003:80:गोदाम स्टॉक",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार ₹{unitCostPrice} प्रति इकाई की दर से {totalQuantity} इकाइयाँ खरीदता है। वह माल का कुछ हिस्सा नीचे दिखाए अनुसार बेच चुका है।"
        },
        {
          "type": "table",
          "caption": "अब तक बिका माल",
          "columns": [
            "समूह",
            "मात्रा और क्रय मूल्य",
            "बिक्री का ब्योरा"
          ],
          "rowSource": "soldGroups"
        }
      ],
      "prompt": "पूरे माल पर कुल {targetRatePercent}% {targetDirection} पाने के लिए उसे शेष माल प्रति इकाई किस भाव पर बेचना चाहिए?"
    },
    "PNL-QL-081": {
      "contextFamily": "hi:PNL-CP-003:81:इन्वेंटरी प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक टाइल विक्रेता ₹{unitCostPrice} प्रति डिब्बा की दर से टाइलों के {totalQuantity} डिब्बे खरीदता है। वह माल का कुछ हिस्सा नीचे दिखाए अनुसार बेच चुका है।"
        },
        {
          "type": "table",
          "caption": "अब तक बिका माल",
          "columns": [
            "समूह",
            "मात्रा और क्रय मूल्य",
            "बिक्री का ब्योरा"
          ],
          "rowSource": "soldGroups"
        }
      ],
      "prompt": "कुल {targetRatePercent}% {targetDirection} पाने के लिए उसे शेष डिब्बे कितने प्रतिशत लाभ या हानि पर बेचने चाहिए?"
    },
    "PNL-QL-082": {
      "contextFamily": "hi:PNL-CP-003:82:थोक माल",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक फल व्यापारी ₹{unitCostPrice} प्रति क्रेट की दर से {totalQuantity} क्रेट फल खरीदता है। {goodQuantity} क्रेट ₹{goodUnitSellingPrice} प्रति क्रेट बिक जाते हैं और शेष {spoiledQuantity} क्रेट खराब हो जाते हैं।"
        },
        {
          "type": "paragraph",
          "content": "वह पूरी खरीद पर कुल {targetRatePercent}% {targetDirection} चाहता है।"
        }
      ],
      "prompt": "हर खराब क्रेट से उसे कितनी राशि वसूलनी होगी?"
    },
    "PNL-QL-083": {
      "contextFamily": "hi:PNL-CP-003:83:स्टॉक निपटान",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार दो वस्तुएँ समान विक्रय मूल्य पर बेचता है। एक पर उसे {ratePercent}% लाभ और दूसरी पर {ratePercent}% हानि होती है।"
        }
      ],
      "prompt": "उसकी कुल हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-084": {
      "contextFamily": "hi:PNL-CP-003:84:क्षतिग्रस्त माल वसूली",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी दो इलेक्ट्रॉनिक वस्तुएँ समान राशि में बेचता है। पहली पर उसे {knownRatePercent}% {knownDirection} होता है। दूसरी पर {unknownDirection} होना चाहिए, ताकि दोनों बिक्री मिलाकर कुल {targetRatePercent}% {targetDirection} हो।"
        }
      ],
      "prompt": "दूसरी वस्तु पर आवश्यक प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-085": {
      "contextFamily": "hi:PNL-CP-003:85:गोदाम स्टॉक",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी के पूरे माल का कुल क्रय मूल्य ₹{totalCostPrice} है।"
        }
      ],
      "prompt": "यदि वह पूरा माल {ratePercent}% {direction} पर बेचे, तो कुल विक्रय मूल्य कितना होगा?"
    },
    "PNL-QL-086": {
      "contextFamily": "hi:PNL-CP-003:86:इन्वेंटरी प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी अपना पूरा माल कुल ₹{totalSellingPrice} में बेचता है और उसे {ratePercent}% {direction} होता है।"
        }
      ],
      "prompt": "माल का कुल क्रय मूल्य कितना था?"
    },
    "PNL-QL-087": {
      "contextFamily": "hi:PNL-CP-003:87:थोक माल",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी के माल की कुल लागत ₹{totalCostPrice} है और उसे उस लागत का {recoveredFraction} भाग वसूल होता है।"
        }
      ],
      "prompt": "उसका कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-088": {
      "contextFamily": "hi:PNL-CP-003:88:स्टॉक निपटान",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार अपना माल समूहों में दर्ज करता है। हर समूह की मात्रा, प्रति इकाई क्रय मूल्य और बिक्री का ढंग नीचे दिया है।"
        },
        {
          "type": "table",
          "caption": "समूह के अनुसार माल",
          "columns": [
            "समूह",
            "मात्रा और क्रय मूल्य",
            "बिक्री का ब्योरा"
          ],
          "rowSource": "inventoryTable"
        }
      ],
      "prompt": "उसका कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-089": {
      "contextFamily": "hi:PNL-CP-003:89:क्षतिग्रस्त माल वसूली",
      "blocks": [
        {
          "type": "caselet",
          "title": "माल की निकासी",
          "paragraphSource": "caseletData"
        }
      ],
      "prompt": "व्यापारी का पूरे माल पर कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-090": {
      "contextFamily": "hi:PNL-CP-003:90:गोदाम स्टॉक",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार दो वस्तुएँ समान मूल्य पर बेचता है, एक पर {ratePercent}% लाभ और दूसरी पर {ratePercent}% हानि।"
        },
        {
          "type": "statements",
          "lead": "निम्नलिखित कथनों पर विचार कीजिए:",
          "statements": [
            "बराबर लाभ और हानि प्रतिशत एक-दूसरे को पूरी तरह रद्द कर देते हैं।",
            "दोनों वस्तुओं के क्रय मूल्य अलग-अलग होने के कारण कुल मिलाकर हानि होती है।"
          ]
        }
      ],
      "prompt": "कुल परिणाम के बारे में सही कथन चुनिए।"
    },
    "PNL-QL-091": {
      "contextFamily": "hi:PNL-CP-003:91:इन्वेंटरी प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी अपने माल का कुछ हिस्सा नीचे दिखाए अनुसार बेचता है।"
        },
        {
          "type": "table",
          "caption": "माल का बिका हुआ हिस्सा",
          "columns": [
            "समूह",
            "मात्रा और क्रय मूल्य",
            "बिक्री का ब्योरा"
          ],
          "rowSource": "knownGroups"
        },
        {
          "type": "paragraph",
          "content": "शेष {unknownQuantity} इकाइयों की लागत ₹{unknownUnitCostPrice} प्रति इकाई है और वे x% {unknownDirection} पर बिकती हैं।"
        },
        {
          "type": "equation",
          "latex": "C_2={unknownQuantity}\\times {unknownUnitCostPrice}"
        }
      ],
      "prompt": "यदि पूरे माल पर कुल {targetRatePercent}% {targetDirection} हो, तो x का मान ज्ञात कीजिए।"
    },
    "PNL-QL-092": {
      "contextFamily": "hi:PNL-CP-003:92:थोक माल",
      "blocks": [
        {
          "type": "paragraph",
          "content": "माल का एक हिस्सा पहले ही बेचा जा चुका है।"
        },
        {
          "type": "data_sufficiency",
          "question": "क्या दिए गए कथनों से पूरे माल पर कुल {targetRatePercent}% {targetDirection} के लिए शेष माल का प्रति इकाई विक्रय मूल्य निश्चित रूप से ज्ञात किया जा सकता है?",
          "statements": [
            "{statementOne}",
            "{statementTwo}"
          ],
          "answerScheme": "STANDARD_TWO_STATEMENT"
        }
      ],
      "prompt": "जाँचिए कि कौन-सा कथन अकेला, या दोनों कथन मिलकर पर्याप्त हैं।"
    },
    "PNL-QL-093": {
      "contextFamily": "hi:PNL-CP-003:93:स्टॉक निपटान",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक थोक व्यापारी माल की दो खेपें नीचे दिखाए अनुसार खरीदता और बेचता है।"
        },
        {
          "type": "table",
          "caption": "हर खेप की खरीद और बिक्री",
          "columns": [
            "लॉट",
            "मात्रा और क्रय मूल्य",
            "बिक्री का ब्योरा"
          ],
          "rowSource": "lots"
        }
      ],
      "prompt": "उसके कुल लाभ या हानि की राशि ज्ञात कीजिए।"
    },
    "PNL-QL-094": {
      "contextFamily": "hi:PNL-CP-003:94:क्षतिग्रस्त माल वसूली",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक खाद्य वितरक ₹{unitCostPrice} प्रति पैक की दर से {totalQuantity} नमकीन के पैक खरीदता है। {goodQuantity} पैक ₹{goodUnitSellingPrice} प्रति पैक बिक जाते हैं, पर {spoiledQuantity} पैक सामान्य रूप से नहीं बिक पाते।"
        }
      ],
      "prompt": "हानि से बचने के लिए उसे हर खराब पैक से कम से कम कितनी राशि वसूलनी होगी?"
    },
    "PNL-QL-095": {
      "contextFamily": "hi:PNL-CP-004:95:आपूर्ति श्रृंखला",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक कपड़ा थोक विक्रेता ₹{initialCostPrice} में कपड़े की एक खेप खरीदकर वितरक को {firstRatePercent}% {firstDirection} पर बेचता है। वितरक वही खेप खुदरा विक्रेता को {secondRatePercent}% {secondDirection} पर बेच देता है।"
        }
      ],
      "prompt": "खुदरा विक्रेता कितना मूल्य चुकाता है?"
    },
    "PNL-QL-096": {
      "contextFamily": "hi:PNL-CP-004:96:वितरक लेन-देन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक इलेक्ट्रॉनिक्स आयातक ₹{initialCostPrice} में सामान की एक खेप खरीदता है। वह उसे राष्ट्रीय वितरक को {firstRatePercent}% {firstDirection} पर बेचता है, वितरक शहर के थोक विक्रेता को {secondRatePercent}% {secondDirection} पर और थोक विक्रेता खुदरा विक्रेता को {thirdRatePercent}% {thirdDirection} पर बेचता है।"
        }
      ],
      "prompt": "खुदरा विक्रेता कितना मूल्य चुकाता है?"
    },
    "PNL-QL-097": {
      "contextFamily": "hi:PNL-CP-004:97:बहु-स्तरीय पुनर्विक्रय",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक प्रकाशक पुस्तकों की एक खेप वितरक को {firstRatePercent}% {firstDirection} पर बेचता है। वितरक उसे पुस्तक-विक्रेता को {secondRatePercent}% {secondDirection} पर बेचता है। पुस्तक-विक्रेता ₹{finalSellingPrice} चुकाता है।"
        }
      ],
      "prompt": "प्रकाशक की उस खेप पर मूल लागत कितनी थी?"
    },
    "PNL-QL-098": {
      "contextFamily": "hi:PNL-CP-004:98:व्यापारी श्रृंखला",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक पुरानी गाड़ी तीन क्रमिक बिक्रियों में हाथ बदलती है, जिनमें {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} और {thirdRatePercent}% {thirdDirection} होता है। अंतिम खरीदार ₹{finalSellingPrice} चुकाता है।"
        }
      ],
      "prompt": "पहले मालिक का मूल क्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-099": {
      "contextFamily": "hi:PNL-CP-004:99:कमीशन बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक कृषि उपकरण ₹{initialCostPrice} में खरीदा जाता है और फिर इन पुनर्विक्रय चरणों से गुज़रता है: {stages}।"
        }
      ],
      "prompt": "लेन-देन {afterStage} के तुरंत बाद उसका मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-100": {
      "contextFamily": "hi:PNL-CP-004:100:आपूर्ति श्रृंखला",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक फ़र्नीचर सेट कई बार बिकता है और उसके चरण ये हैं: {stages}।"
        }
      ],
      "prompt": "पहली खरीद से अंतिम बिक्री तक कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-101": {
      "contextFamily": "hi:PNL-CP-004:101:वितरक लेन-देन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "दवाइयों की एक खेप निर्माता, वितरक और स्टॉकिस्ट क्रमशः {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} और {thirdRatePercent}% {thirdDirection} पर बेचते हैं।"
        }
      ],
      "prompt": "निर्माता की मूल लागत की तुलना में कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-102": {
      "contextFamily": "hi:PNL-CP-004:102:बहु-स्तरीय पुनर्विक्रय",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक औद्योगिक पंप ₹{initialCostPrice} में खरीदा गया और अंत में ग्राहक को ₹{finalSellingPrice} में मिला। ज्ञात पुनर्विक्रय चरण: {knownStages}; छूटा हुआ चरण एक {missingDirection} है।"
        }
      ],
      "prompt": "छूटे चरण का लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-103": {
      "contextFamily": "hi:PNL-CP-004:103:व्यापारी श्रृंखला",
      "blocks": [
        {
          "type": "paragraph",
          "content": "टाइलों की एक खेप ₹{initialCostPrice} में खरीदी गई और अंत में ₹{finalSellingPrice} में बिकी। ज्ञात चरण: {knownStages}; छूटा हुआ चरण एक {missingDirection} है।"
        }
      ],
      "prompt": "छूटे चरण का हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-104": {
      "contextFamily": "hi:PNL-CP-004:104:कमीशन बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{initialCostPrice} लागत का खेल-सामान का एक बैच {stageCount} क्रमिक डीलरों से होकर गुज़रता है, और हर बार {ratePercent}% {direction} होता है।"
        }
      ],
      "prompt": "अंतिम विक्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-105": {
      "contextFamily": "hi:PNL-CP-004:105:आपूर्ति श्रृंखला",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{initialCostPrice} में खरीदी गई मोबाइल फ़ोनों की खेप इन लेन-देनों से गुज़रती है: {stages}।"
        }
      ],
      "prompt": "लेन-देन {selectedStage} में हुआ लाभ या हानि (रुपयों में) ज्ञात कीजिए।"
    },
    "PNL-QL-106": {
      "contextFamily": "hi:PNL-CP-004:106:वितरक लेन-देन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{initialCostPrice} में खरीदा गया अनाज का एक लॉट इन व्यापारिक चरणों से गुज़रता है: {stages}।"
        }
      ],
      "prompt": "किस लेन-देन में लाभ या हानि की राशि सबसे अधिक है?"
    },
    "PNL-QL-107": {
      "contextFamily": "hi:PNL-CP-004:107:बहु-स्तरीय पुनर्विक्रय",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक कार्यशाला पुराना जनरेटर ₹{purchasePrice} में खरीदती है और बेचने से पहले मरम्मत पर ₹{buyerExpense} खर्च करती है।"
        }
      ],
      "prompt": "प्रभावी लागत पर {ratePercent}% {direction} पाने के लिए उसे किस मूल्य पर बेचना चाहिए?"
    },
    "PNL-QL-108": {
      "contextFamily": "hi:PNL-CP-004:108:व्यापारी श्रृंखला",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक कला-विक्रेता एक पेंटिंग ₹{grossSellingPrice} में बेचता है। नीलामी घर बिक्री मूल्य का {commissionPercent}% कमीशन काट लेता है।"
        }
      ],
      "prompt": "विक्रेता को कितनी शुद्ध राशि मिलती है?"
    },
    "PNL-QL-109": {
      "contextFamily": "hi:PNL-CP-004:109:कमीशन बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक मकान-मालिक को दलाल द्वारा सकल विक्रय मूल्य का {commissionPercent}% कमीशन काटने के बाद ₹{requiredNetReceipt} मिलने चाहिए।"
        }
      ],
      "prompt": "उसे सकल विक्रय मूल्य कितना बताना चाहिए?"
    },
    "PNL-QL-110": {
      "contextFamily": "hi:PNL-CP-004:110:आपूर्ति श्रृंखला",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक मशीनरी व्यापारी एक मशीन ₹{purchasePrice} में खरीदता है, उसे बिक्री के लिए तैयार करने में ₹{buyerExpense} खर्च करता है और ₹{grossSellingPrice} में बेचता है। एजेंट सकल विक्रय मूल्य का {commissionPercent}% रख लेता है।"
        }
      ],
      "prompt": "व्यापारी का लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-111": {
      "contextFamily": "hi:PNL-CP-004:111:वितरक लेन-देन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{initialCostPrice} में खरीदा गया घरेलू उपकरणों का एक लॉट इन क्रमिक हस्तांतरणों से गुज़रता है: {stages}।"
        }
      ],
      "prompt": "हर व्यापारी को हुआ लाभ या हानि (रुपयों में) ज्ञात कीजिए।"
    },
    "PNL-QL-112": {
      "contextFamily": "hi:PNL-CP-004:112:बहु-स्तरीय पुनर्विक्रय",
      "blocks": [
        {
          "type": "paragraph",
          "content": "हस्तशिल्प की एक खेप इन चरणों में हाथ बदलती है: {stages}।"
        }
      ],
      "prompt": "कारीगर की मूल लागत से निर्यात खरीदार के अंतिम मूल्य की तुलना करके कुल लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-113": {
      "contextFamily": "hi:PNL-CP-004:113:व्यापारी श्रृंखला",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक लैपटॉप इन लाभ-हानि वाले चरणों में दोबारा बिकता है: {stages}। अंतिम ग्राहक ₹{finalSellingPrice} चुकाता है।"
        }
      ],
      "prompt": "पहले विक्रेता का मूल क्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-114": {
      "contextFamily": "hi:PNL-CP-004:114:कमीशन बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{initialCostPrice} में खरीदी गई निर्माण-सामग्री की एक खेप इन लेन-देनों से गुज़रती है: {stages}।"
        }
      ],
      "prompt": "लेन-देन {firstStageNumber} और लेन-देन {secondStageNumber} के बाद के मूल्यों का अंतर ज्ञात कीजिए।"
    },
    "PNL-QL-115": {
      "contextFamily": "hi:PNL-CP-004:115:आपूर्ति श्रृंखला",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक खुदरा खेप ₹{initialCostPrice} में खरीदी गई। उसके क्रमिक हस्तांतरण नीचे तालिका में दिए हैं।"
        },
        {
          "type": "table",
          "caption": "हस्तांतरण-सूची",
          "columns": [
            "हस्तांतरण",
            "लाभ/हानि की दर"
          ],
          "rowSource": "transactionTable"
        }
      ],
      "prompt": "तालिका के आधार पर अंतिम विक्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-116": {
      "contextFamily": "hi:PNL-CP-004:116:वितरक लेन-देन",
      "blocks": [
        {
          "type": "caselet",
          "title": "वितरण का केसलेट",
          "paragraphSource": "caseletData"
        },
        {
          "type": "paragraph",
          "content": "खेप की शुरुआत ₹{initialCostPrice} से होती है और चरण ये हैं: {stages}।"
        }
      ],
      "prompt": "लेन-देन {selectedStage} में हुआ लाभ या हानि (रुपयों में) ज्ञात कीजिए।"
    },
    "PNL-QL-117": {
      "contextFamily": "hi:PNL-CP-004:117:बहु-स्तरीय पुनर्विक्रय",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक उत्पाद इन चरणों में क्रमशः बेचा जाता है: {stages}।"
        },
        {
          "type": "statements",
          "lead": "पूरी श्रृंखला के बारे में निम्नलिखित निष्कर्षों पर विचार कीजिए:",
          "statements": [
            "कुल परिणाम निकालने के लिए चिह्न सहित प्रतिशतों को जोड़ा जा सकता है।",
            "संयुक्त गुणक की तुलना 1 से करनी होती है।",
            "अंतिम व्यापारी की दर अकेली कुल परिणाम तय करती है।"
          ]
        }
      ],
      "prompt": "सही कथन चुनिए।"
    },
    "PNL-QL-118": {
      "contextFamily": "hi:PNL-CP-004:118:व्यापारी श्रृंखला",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक खेप दो बार दोबारा बिकती है। शुरू में उसका मूल्य {initialPriceExpression} और अंत में {finalPriceExpression} है (x रुपयों की कोई धनात्मक संख्या है)। पहली बिक्री पर {knownStageExpression} होता है, और दूसरी बिक्री पर अज्ञात दर से {missingDirection} होता है।"
        },
        {
          "type": "equation",
          "latex": "P_f=P_0\\,m_{known}\\,m_{missing}"
        }
      ],
      "prompt": "छूटा हुआ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-119": {
      "contextFamily": "hi:PNL-CP-004:119:कमीशन बिक्री",
      "blocks": [
        {
          "type": "data_sufficiency",
          "question": "क्या क्रमिक पुनर्विक्रय से गुज़री वस्तु का मूल क्रय मूल्य निश्चित रूप से ज्ञात किया जा सकता है?",
          "statements": [
            "{statementOne}",
            "{statementTwo}"
          ],
          "answerScheme": "STANDARD_TWO_STATEMENT"
        }
      ],
      "prompt": "बताइए कि कोई एक कथन अकेला या दोनों कथन मिलकर पर्याप्त हैं।"
    },
    "PNL-QL-120": {
      "contextFamily": "hi:PNL-CP-004:120:आपूर्ति श्रृंखला",
      "blocks": [
        {
          "type": "caselet",
          "title": "एजेंट के माध्यम से पुनर्विक्रय",
          "paragraphs": [
            "एक व्यापारी एक विशेष मशीन ₹{purchasePrice} में खरीदता है और उसे बिक्री के लिए तैयार करने में ₹{buyerExpense} खर्च करता है।",
            "मशीन ₹{grossSellingPrice} में एक एजेंट के माध्यम से बिकती है, जो सकल मूल्य का {commissionPercent}% शुल्क लेता है।"
          ]
        }
      ],
      "prompt": "पूरे लेन-देन पर व्यापारी का लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-121": {
      "contextFamily": "hi:PNL-CP-005:121:खुदरा माप बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक अनाज व्यापारी कहता है कि वह गेहूँ लागत मूल्य पर बेचता है और {trueQuantity} किलो के ₹{costPricePerTrueQuantity} लेता है, पर उसके झूठे बाट से उस राशि में केवल {deliveredQuantity} किलो गेहूँ मिलता है।"
        }
      ],
      "prompt": "उसका वास्तविक लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-122": {
      "contextFamily": "hi:PNL-CP-005:122:कम तौल व्यापार",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार चावल ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो के भाव से खरीदता है। वह ग्राहक से {trueQuantity} किलो के नाम पर ₹{quotedSellingPricePerNominalQuantity} लेता है, पर वास्तव में केवल {deliveredQuantity} किलो देता है।"
        }
      ],
      "prompt": "उसका वास्तविक लाभ या हानि रुपयों में और प्रतिशत में ज्ञात कीजिए।"
    },
    "PNL-QL-123": {
      "contextFamily": "hi:PNL-CP-005:123:मात्रा-आधारित बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक फल विक्रेता केले ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो के भाव से खरीदता है और उन पर {declaredRatePercent}% {declaredDirection} का दावा करता है, पर जितने {trueQuantity} किलो का दाम लेता है उसके बदले केवल {deliveredQuantity} किलो देता है।"
        }
      ],
      "prompt": "उसका वास्तविक लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-124": {
      "contextFamily": "hi:PNL-CP-005:124:उपभोक्ता मूल्य प्रभाव",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दूध विक्रेता दूध ₹{costPricePerTrueQuantity} प्रति {trueQuantity} लीटर के भाव से खरीदता है। वह {declaredRatePercent}% {declaredDirection} बताता है, पर जितने {trueQuantity} लीटर का बिल बनाता है उसके बदले केवल {deliveredQuantity} लीटर नापकर देता है।"
        }
      ],
      "prompt": "उसका वास्तविक लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-125": {
      "contextFamily": "hi:PNL-CP-005:125:मंडी माप-तौल",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता खाद ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो के भाव से खरीदता है और हर बोरी का बिल ₹{quotedSellingPricePerNominalQuantity} बनाता है, जबकि बोरी में {trueQuantity} किलो होना चाहिए।"
        }
      ],
      "prompt": "वास्तविक {targetRatePercent}% {targetDirection} पाने के लिए हर बोरी में वास्तव में कितने किलो खाद होनी चाहिए?"
    },
    "PNL-QL-126": {
      "contextFamily": "hi:PNL-CP-005:126:खुदरा माप बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक हार्डवेयर दुकान पेंच ₹{costPricePerTrueQuantity} प्रति {trueQuantity} नग के भाव से खरीदती है। हर पैकेट {trueQuantity} नग का बताकर बेचा जाता है, पर उसमें केवल {deliveredQuantity} नग होते हैं।"
        }
      ],
      "prompt": "वास्तविक {targetRatePercent}% {targetDirection} पाने के लिए हर पैकेट किस मूल्य पर बेचना चाहिए?"
    },
    "PNL-QL-127": {
      "contextFamily": "hi:PNL-CP-005:127:कम तौल व्यापार",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक चीनी व्यापारी {nominalQuantity} किलो के ₹{purchasePricePerNominalQuantity} देता है, पर उसे वास्तव में {receivedQuantity} किलो मिलती है। फिर वह इसे {nominalQuantity} किलो के लॉट बनाकर ₹{sellingPricePerNominalQuantity} प्रति लॉट बेचता है, पर हर लॉट में केवल {deliveredQuantity} किलो देता है।"
        }
      ],
      "prompt": "उसका वास्तविक लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-128": {
      "contextFamily": "hi:PNL-CP-005:128:मात्रा-आधारित बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता {nominalQuantity} लीटर दूध के ₹{purchasePricePerNominalQuantity} देता है, पर उसे {receivedQuantity} लीटर मिलता है। वह इसे {nominalQuantity} लीटर के लॉट में ₹{sellingPricePerNominalQuantity} प्रति लॉट बेचता है, पर हर लॉट में केवल {deliveredQuantity} लीटर देता है।"
        }
      ],
      "prompt": "उसका वास्तविक लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-129": {
      "contextFamily": "hi:PNL-CP-005:129:उपभोक्ता मूल्य प्रभाव",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार आटा ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो के भाव से खरीदता है। वह उस पर लागत से {markupPercent}% अधिक मूल्य अंकित करता है और {discountPercent}% छूट देता है, पर जितने {trueQuantity} किलो का बिल बनाता है उसके बदले केवल {deliveredQuantity} किलो देता है।"
        }
      ],
      "prompt": "उसका वास्तविक लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-130": {
      "contextFamily": "hi:PNL-CP-005:130:मंडी माप-तौल",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता चीनी ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो के भाव से खरीदता है। वह जितने {trueQuantity} किलो का बिल बनाता है उसके बदले केवल {deliveredQuantity} किलो देता है और अंकित मूल्य पर {discountPercent}% छूट देता है।"
        }
      ],
      "prompt": "वास्तविक {targetRatePercent}% {targetDirection} पाने के लिए उसे चीनी पर लागत से कितने प्रतिशत अधिक मूल्य अंकित करना चाहिए?"
    },
    "PNL-QL-131": {
      "contextFamily": "hi:PNL-CP-005:131:खुदरा माप बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार चावल ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो के भाव से खरीदकर लागत से {markupPercent}% अधिक मूल्य अंकित करता है। वह जितने {trueQuantity} किलो का बिल बनाता है उसके बदले केवल {deliveredQuantity} किलो देता है।"
        }
      ],
      "prompt": "वास्तविक {targetRatePercent}% {targetDirection} पाने के लिए उसे अंकित मूल्य पर कितनी छूट देनी चाहिए?"
    },
    "PNL-QL-132": {
      "contextFamily": "hi:PNL-CP-005:132:कम तौल व्यापार",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक सीमेंट विक्रेता सीमेंट ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो के भाव से खरीदता है। वह भाव में {priceChangePercent}% ({priceDirection}) का बदलाव करता है और साथ ही बिल की तुलना में {shortQuantityPercent}% कम सीमेंट देता है।"
        }
      ],
      "prompt": "उसका वास्तविक लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-133": {
      "contextFamily": "hi:PNL-CP-005:133:मात्रा-आधारित बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता पशु-आहार ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो के भाव से खरीदता है। वह भाव में {priceChangePercent}% ({priceDirection}) का बदलाव करता है और बिल की तुलना में {shortQuantityPercent}% कम आहार देता है।"
        }
      ],
      "prompt": "उसका वास्तविक लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-134": {
      "contextFamily": "hi:PNL-CP-005:134:उपभोक्ता मूल्य प्रभाव",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक ग्राहक {trueQuantity} किलो चीनी का मूल्य देता है, पर उसे केवल {deliveredQuantity} किलो मिलती है।"
        }
      ],
      "prompt": "उसके द्वारा वास्तव में चुकाया गया प्रति किलो मूल्य उचित मूल्य से कितने प्रतिशत अधिक है?"
    },
    "PNL-QL-135": {
      "contextFamily": "hi:PNL-CP-005:135:मंडी माप-तौल",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता चावल बेचकर {declaredRatePercent}% {declaredDirection} घोषित करता है। वह {trueQuantity} किलो का बिल बनाता है, पर चाहता है कि उसका वास्तविक परिणाम {actualRatePercent}% {actualDirection} रहे।"
        }
      ],
      "prompt": "हर {trueQuantity} किलो के बिल पर उसे वास्तव में कितने किलो चावल देना चाहिए?"
    },
    "PNL-QL-136": {
      "contextFamily": "hi:PNL-CP-005:136:खुदरा माप बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता {trueQuantity} किलो गेहूँ का बिल बनाकर केवल {deliveredQuantity} किलो देता है और इस तरह वास्तविक {actualRatePercent}% {actualDirection} कमाता है।"
        }
      ],
      "prompt": "उसने अपनी मूल्य-सूची पर कितना लाभ या हानि प्रतिशत घोषित किया था?"
    },
    "PNL-QL-137": {
      "contextFamily": "hi:PNL-CP-005:137:कम तौल व्यापार",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता {trueQuantity} किलो चावल के ₹{quotedSellingPricePerNominalQuantity} लेता है, पर केवल {deliveredQuantity} किलो देता है। इस तरह उसे वास्तविक {actualRatePercent}% {actualDirection} होता है।"
        }
      ],
      "prompt": "उसका प्रति {trueQuantity} किलो वास्तविक क्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-138": {
      "contextFamily": "hi:PNL-CP-005:138:मात्रा-आधारित बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता {trueQuantity} किलो आटे के ₹{quotedSellingPricePerNominalQuantity} लेता है, पर केवल {deliveredQuantity} किलो देता है। इस बिक्री पर उसका वास्तविक {actualDirection} ₹{actualAmount} है।"
        }
      ],
      "prompt": "उसका प्रति {trueQuantity} किलो वास्तविक क्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-139": {
      "contextFamily": "hi:PNL-CP-005:139:उपभोक्ता मूल्य प्रभाव",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दाल व्यापारी एक लॉट के ₹{purchasePricePerNominalQuantity} देता है, पर उसे 1000 किलो की जगह {receivedQuantity} किलो मिलती है। वह 1000 किलो के हर लॉट को ₹{sellingPricePerNominalQuantity} में बेचता है।"
        }
      ],
      "prompt": "वास्तविक {targetRatePercent}% {targetDirection} पाने के लिए उसे हर लॉट में कितने किलो देने चाहिए?"
    },
    "PNL-QL-140": {
      "contextFamily": "hi:PNL-CP-005:140:मंडी माप-तौल",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक आटा व्यापारी एक खरीद-लॉट के ₹{purchasePricePerNominalQuantity} देता है, जो 1000 किलो का माना गया है। वह 1000 किलो के हर लॉट को ₹{sellingPricePerNominalQuantity} में बेचता है, पर हर लॉट में केवल {deliveredQuantity} किलो देता है।"
        }
      ],
      "prompt": "वास्तविक {targetRatePercent}% {targetDirection} पाने के लिए खरीद-लॉट में वास्तव में कितने किलो आटा होना चाहिए?"
    },
    "PNL-QL-141": {
      "contextFamily": "hi:PNL-CP-005:141:खुदरा माप बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक ग्राहक से {trueQuantity} किलो चीनी के ₹{quotedSellingPricePerNominalQuantity} लिए जाते हैं, पर उसे केवल {deliveredQuantity} किलो मिलती है।"
        }
      ],
      "prompt": "पूरे {trueQuantity} किलो के लिए उसे वास्तव में कितना मूल्य चुकाना पड़ता है?"
    },
    "PNL-QL-142": {
      "contextFamily": "hi:PNL-CP-005:142:कम तौल व्यापार",
      "blocks": [
        {
          "type": "caselet",
          "title": "दो दुकानदारों की योजनाएँ",
          "paragraphs": [
            "योजना A: {firstScheme}",
            "योजना B: {secondScheme}"
          ]
        }
      ],
      "prompt": "किस योजना में लाभ प्रतिशत अधिक है, और दोनों के लाभ प्रतिशत में कितने अंक का अंतर है?"
    },
    "PNL-QL-143": {
      "contextFamily": "hi:PNL-CP-005:143:मात्रा-आधारित बिक्री",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकान नमक के {trueQuantity} पैकेट ₹{costPricePerTrueQuantity} में खरीदती है। वह {trueQuantity} पैकेट के ₹{quotedSellingPricePerNominalQuantity} लेती है, पर केवल {deliveredQuantity} पैकेट देती है।"
        }
      ],
      "prompt": "उसका वास्तविक लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-144": {
      "contextFamily": "hi:PNL-CP-005:144:उपभोक्ता मूल्य प्रभाव",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक कपड़ा व्यापारी {trueQuantity} सेमी कपड़े का मूल्य लेता है, पर जिस छड़ को वह एक मीटर कहता है वह केवल {deliveredQuantity} सेमी लंबी है।"
        }
      ],
      "prompt": "छोटी छड़ से ग्राहक से कितने प्रतिशत अधिक वसूली होती है?"
    },
    "PNL-QL-145": {
      "contextFamily": "hi:PNL-CP-005:145:मंडी माप-तौल",
      "blocks": [
        {
          "type": "paragraph",
          "content": "दो दुकानदारों की बिक्री योजनाएँ तालिका में दी गई हैं।"
        },
        {
          "type": "table",
          "caption": "बिक्री योजनाएँ",
          "columns": [
            "योजना",
            "मूल्य की शर्त",
            "मात्रा की शर्त"
          ],
          "rowSource": "schemeTable"
        }
      ],
      "prompt": "अधिक लाभदायक योजना पहचानिए और दोनों के वास्तविक लाभ प्रतिशत का अंतर ज्ञात कीजिए।"
    },
    "PNL-QL-146": {
      "contextFamily": "hi:PNL-CP-005:146:खुदरा माप बिक्री",
      "blocks": [
        {
          "type": "caselet",
          "title": "खुदरा मूल्य-निर्धारण का केसलेट",
          "paragraphSource": "caseletData"
        },
        {
          "type": "paragraph",
          "content": "माल की लागत ₹{costPricePerTrueQuantity} प्रति {trueQuantity} किलो है, उस पर {markupPercent}% अधिक मूल्य अंकित है, {discountPercent}% छूट दी जाती है और जितने {trueQuantity} किलो का बिल बनता है उसके बदले केवल {deliveredQuantity} किलो दिया जाता है।"
        }
      ],
      "prompt": "वास्तविक लाभ प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-147": {
      "contextFamily": "hi:PNL-CP-005:147:कम तौल व्यापार",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता {trueQuantity} किलो का मूल्य लेता है, पर केवल {deliveredQuantity} किलो देता है।"
        },
        {
          "type": "statements",
          "lead": "निम्नलिखित कथनों पर विचार कीजिए:",
          "statements": [
            "प्रतिशत कमी हमेशा प्रतिशत अधिक वसूली के बराबर होती है।",
            "प्रभावी मूल्य-गुणक वास्तविक मात्रा को दी गई मात्रा से भाग देने पर मिलता है।",
            "अधिक वसूली उचित प्रति-इकाई मूल्य पर नहीं, बल्कि चुकाई गई राशि के आधार पर मापनी चाहिए।"
          ]
        }
      ],
      "prompt": "सही कथन चुनिए।"
    },
    "PNL-QL-148": {
      "contextFamily": "hi:PNL-CP-005:148:मात्रा-आधारित बिक्री",
      "blocks": [
        {
          "type": "data_sufficiency",
          "question": "{trueQuantity} किलो के बिल वाली बिक्री पर वास्तविक {targetRatePercent}% लाभ के लिए वास्तव में कितने किलो माल देना होगा, यह ज्ञात करना है।",
          "statements": [
            "{statementOne}",
            "{statementTwo}"
          ],
          "answerScheme": "STANDARD_TWO_STATEMENT"
        }
      ],
      "prompt": "बताइए कि कोई एक कथन अकेला या दोनों कथन मिलकर पर्याप्त हैं।"
    },
    "PNL-QL-149": {
      "contextFamily": "hi:PNL-CP-005:149:उपभोक्ता मूल्य प्रभाव",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक विक्रेता {trueQuantityExpression} किलो का मूल्य लेता है, {deliveredQuantityExpression} किलो देता है और वास्तविक {actualRatePercent}% लाभ कमाता है।"
        },
        {
          "type": "equation",
          "latex": "\\frac{S}{C_d}=1+\\frac{r_a}{100}"
        }
      ],
      "prompt": "घोषित लाभ या हानि प्रतिशत बीजीय रूप से ज्ञात कीजिए।"
    },
    "PNL-QL-150": {
      "contextFamily": "hi:PNL-CP-006:150:व्यवसाय लागत योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक कार्यशाला ₹{purchasePrice} में मशीन खरीदती है। वह मरम्मत पर ₹{repairExpense}, परिवहन पर ₹{transportExpense} और स्थापना पर ₹{installationExpense} खर्च करती है।"
        }
      ],
      "prompt": "मशीन की प्रभावी लागत ज्ञात कीजिए।"
    },
    "PNL-QL-151": {
      "contextFamily": "hi:PNL-CP-006:151:उत्पादन लागत",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक दुकानदार ₹{purchasePrice} में डिस्प्ले का सामान खरीदता है। लगवाने के आकस्मिक खर्च क्रय मूल्य के {overheadPercent}% हैं।"
        }
      ],
      "prompt": "प्रभावी लागत ज्ञात कीजिए।"
    },
    "PNL-QL-152": {
      "contextFamily": "hi:PNL-CP-006:152:लाभ-लक्ष्य योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक डीलर ₹{purchasePrice} में पुराना उपकरण खरीदता है और उसे बिक्री के लायक बनाने पर ₹{expenses} खर्च करता है।"
        }
      ],
      "prompt": "प्रभावी लागत पर {profitPercent}% लाभ पाने के लिए उसे किस मूल्य पर बेचा जाए?"
    },
    "PNL-QL-153": {
      "contextFamily": "hi:PNL-CP-006:153:ब्रेक-ईवन विश्लेषण",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी ₹{purchasePrice} में खराब उपकरण खरीदता है और उसे ठीक कराने पर ₹{expenses} खर्च करता है।"
        }
      ],
      "prompt": "यदि प्रभावी लागत पर {lossPercent}% हानि स्वीकार है, तो उसे किस मूल्य पर बेचा जाए?"
    },
    "PNL-QL-154": {
      "contextFamily": "hi:PNL-CP-006:154:लागत वसूली",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक पुरानी मेज ₹{purchasePrice} में खरीदी जाती है, उसकी मरम्मत पर ₹{expenses} और खर्च होते हैं और वह ₹{sellingPrice} में बिकती है।"
        }
      ],
      "prompt": "प्रभावी लागत पर लाभ या हानि प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-155": {
      "contextFamily": "hi:PNL-CP-006:155:निर्माण प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक डीलर ₹{purchasePrice} में पुराना जनरेटर खरीदता है और उसे ₹{sellingPrice} में बेचने की आशा रखता है।"
        }
      ],
      "prompt": "यदि प्रभावी लागत पर परिणाम फिर भी {targetRatePercent}% {targetDirection} रहना चाहिए, तो वह अधिकतम कितना अतिरिक्त खर्च कर सकता है?"
    },
    "PNL-QL-156": {
      "contextFamily": "hi:PNL-CP-006:156:व्यवसाय लागत योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक बेकरी {inputQuantity} इकाई उत्पादन के लिए सामग्री पर ₹{totalInputCost} खर्च करती है। तैयारी के दौरान {wastedQuantity} इकाइयाँ नष्ट हो जाती हैं।"
        }
      ],
      "prompt": "प्रति उपयोगी इकाई प्रभावी लागत ज्ञात कीजिए।"
    },
    "PNL-QL-157": {
      "contextFamily": "hi:PNL-CP-006:157:उत्पादन लागत",
      "blocks": [
        {
          "type": "paragraph",
          "content": "खाद्य-प्रसंस्करण के एक बैच की लागत ₹{totalInputCost} है और उसमें {inputQuantity} इकाइयाँ बनती हैं। {wastedQuantity} इकाइयाँ नष्ट होने के बाद बची उपयोगी इकाइयों को बेचकर कुल {targetRatePercent}% {targetDirection} होना चाहिए।"
        }
      ],
      "prompt": "प्रति उपयोगी इकाई विक्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-158": {
      "contextFamily": "hi:PNL-CP-006:158:लाभ-लक्ष्य योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक छोटे कारखाने की स्थिर लागत ₹{fixedCost} है। प्रति इकाई परिवर्ती लागत ₹{variableCostPerUnit} और प्रति इकाई विक्रय मूल्य ₹{sellingPricePerUnit} है।"
        }
      ],
      "prompt": "ब्रेक-ईवन के लिए न्यूनतम कितनी इकाइयाँ बेचनी होंगी?"
    },
    "PNL-QL-159": {
      "contextFamily": "hi:PNL-CP-006:159:ब्रेक-ईवन विश्लेषण",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक प्रिंटिंग प्रेस की स्थिर लागत ₹{fixedCost} है। हर पुस्तिका छापने की लागत ₹{variableCostPerUnit} है और वह ₹{sellingPricePerUnit} में बिकती है।"
        }
      ],
      "prompt": "कम-से-कम ₹{targetProfit} का लाभ कमाने के लिए कितनी पुस्तिकाएँ बेचनी होंगी?"
    },
    "PNL-QL-160": {
      "contextFamily": "hi:PNL-CP-006:160:लागत वसूली",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक कार्यशाला की स्थिर लागत ₹{fixedCost} और प्रति इकाई परिवर्ती लागत ₹{variableCostPerUnit} है। वह {quantity} इकाइयाँ बनाकर बेचने की योजना बनाती है।"
        }
      ],
      "prompt": "प्रति इकाई ब्रेक-ईवन विक्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-161": {
      "contextFamily": "hi:PNL-CP-006:161:निर्माण प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी ₹{firstCostPrice} की एक संपत्ति ₹{firstSellingPrice} में बेचकर हानि उठाता है। फिर वह दूसरी संपत्ति ₹{secondCostPrice} में खरीदता है।"
        }
      ],
      "prompt": "दूसरी संपत्ति किस मूल्य पर बेची जाए ताकि दोनों लेन-देन मिलाकर ब्रेक-ईवन हो जाए?"
    },
    "PNL-QL-162": {
      "contextFamily": "hi:PNL-CP-006:162:व्यवसाय लागत योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी एक वस्तु ₹{firstCostPrice} में खरीदकर ₹{firstSellingPrice} में बेचता है। फिर वह दूसरी वस्तु ₹{secondCostPrice} में खरीदता है।"
        }
      ],
      "prompt": "दोनों लेन-देन मिलाकर कुल {targetRatePercent}% {targetDirection} के लिए दूसरी वस्तु का विक्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-163": {
      "contextFamily": "hi:PNL-CP-006:163:उत्पादन लागत",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यावसायिक लेन-देन से कुल ₹{totalRecovery} प्राप्त होते हैं, जो प्रभावी लागत पर {ratePercent}% {direction} है।"
        }
      ],
      "prompt": "प्रभावी लागत ज्ञात कीजिए।"
    },
    "PNL-QL-164": {
      "contextFamily": "hi:PNL-CP-006:164:लाभ-लक्ष्य योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक सोलर इंस्टॉलर ₹{purchasePrice} में उपकरण खरीदता है। उसमें {flatExpenses} के निश्चित खर्च जुड़ते हैं और फिर {overheadBase} पर {overheadPercent}% ओवरहेड लगाया जाता है।"
        }
      ],
      "prompt": "प्रभावी लागत ज्ञात कीजिए।"
    },
    "PNL-QL-165": {
      "contextFamily": "hi:PNL-CP-006:165:ब्रेक-ईवन विश्लेषण",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{purchasePrice} में खरीदी गई एक संपत्ति की अंतिम प्रभावी लागत ₹{effectiveCost} है।"
        }
      ],
      "prompt": "लागत में शामिल कुल अतिरिक्त खर्च ज्ञात कीजिए।"
    },
    "PNL-QL-166": {
      "contextFamily": "hi:PNL-CP-006:166:लागत वसूली",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक गोदाम-इकाई ₹{purchasePrice} में खरीदी जाती है और उसमें {flatExpenses} के निश्चित खर्च जुड़ते हैं। {overheadBase} पर ओवरहेड लगाने के बाद प्रभावी लागत ₹{effectiveCost} हो जाती है।"
        }
      ],
      "prompt": "ओवरहेड प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-167": {
      "contextFamily": "hi:PNL-CP-006:167:निर्माण प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक कारखाना कच्चे माल पर ₹{rawMaterialCost} और श्रम पर ₹{labourCost} खर्च करता है। कारखाना ओवरहेड प्राइम कॉस्ट का {factoryOverheadPercent}% है, पैकेजिंग पर ₹{packagingCost} लगते हैं, कबाड़ ₹{scrapRecovery} में बिकता है और कुल उत्पादन {outputQuantity} इकाइयाँ है।"
        }
      ],
      "prompt": "शुद्ध उत्पादन लागत ज्ञात कीजिए।"
    },
    "PNL-QL-168": {
      "contextFamily": "hi:PNL-CP-006:168:व्यवसाय लागत योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक उत्पादन-चक्र में ₹{rawMaterialCost} की सामग्री और ₹{labourCost} का श्रम लगता है। कारखाना ओवरहेड प्राइम कॉस्ट का {factoryOverheadPercent}% है, पैकेजिंग पर ₹{packagingCost} लगते हैं, कबाड़ से ₹{scrapRecovery} मिलते हैं और {outputQuantity} उपयोगी इकाइयाँ बनती हैं।"
        }
      ],
      "prompt": "प्रति इकाई प्रभावी लागत ज्ञात कीजिए।"
    },
    "PNL-QL-169": {
      "contextFamily": "hi:PNL-CP-006:169:उत्पादन लागत",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{totalInputCost} की धातु में {inputQuantity} इकाइयाँ हैं। कटाई में {wastedQuantity} इकाइयाँ बेकार हो जाती हैं और यह कतरन ₹{scrapRecovery} में बिकती है।"
        }
      ],
      "prompt": "प्रति उपयोगी इकाई प्रभावी लागत ज्ञात कीजिए।"
    },
    "PNL-QL-170": {
      "contextFamily": "hi:PNL-CP-006:170:लाभ-लक्ष्य योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक बेकरी {breakEvenQuantity} बैच बेचने पर ब्रेक-ईवन पर पहुँचती है। प्रति बैच परिवर्ती लागत ₹{variableCostPerUnit} और प्रति बैच विक्रय मूल्य ₹{sellingPricePerUnit} है।"
        }
      ],
      "prompt": "बेकरी की स्थिर लागत ज्ञात कीजिए।"
    },
    "PNL-QL-171": {
      "contextFamily": "hi:PNL-CP-006:171:ब्रेक-ईवन विश्लेषण",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक सेवा-व्यवसाय की स्थिर लागत ₹{fixedCost} है और वह ₹{sellingPricePerUnit} प्रति सदस्यता के भाव से {breakEvenQuantity} सदस्यताएँ बेचने पर ब्रेक-ईवन पर पहुँचता है।"
        }
      ],
      "prompt": "प्रति सदस्यता परिवर्ती लागत ज्ञात कीजिए।"
    },
    "PNL-QL-172": {
      "contextFamily": "hi:PNL-CP-006:172:लागत वसूली",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक फ़र्नीचर निर्माता की स्थिर लागत ₹{fixedCost} और प्रति इकाई परिवर्ती लागत ₹{variableCostPerUnit} है। वह {quantity} इकाइयाँ बेचकर ₹{targetProfit} का लाभ कमाना चाहता है।"
        }
      ],
      "prompt": "प्रति इकाई विक्रय मूल्य कितना होना चाहिए?"
    },
    "PNL-QL-173": {
      "contextFamily": "hi:PNL-CP-006:173:निर्माण प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक खुदरा व्यवसाय की स्थिर लागत ₹{fixedCost} और योगदान-मार्जिन अनुपात {contributionMarginPercent}% है।"
        }
      ],
      "prompt": "उसका ब्रेक-ईवन राजस्व ज्ञात कीजिए।"
    },
    "PNL-QL-174": {
      "contextFamily": "hi:PNL-CP-006:174:व्यवसाय लागत योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यवसाय की स्थिर लागत ₹{fixedCost} और ब्रेक-ईवन राजस्व ₹{breakEvenRevenue} है।"
        }
      ],
      "prompt": "योगदान-मार्जिन अनुपात ज्ञात कीजिए।"
    },
    "PNL-QL-175": {
      "contextFamily": "hi:PNL-CP-006:175:उत्पादन लागत",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक कैफ़े अपने उत्पाद निश्चित बंडलों में बेचता है: {productMix}। उसकी कुल स्थिर लागत ₹{fixedCost} है।"
        }
      ],
      "prompt": "ब्रेक-ईवन के लिए कम-से-कम कितने पूरे बंडल बेचने होंगे?"
    },
    "PNL-QL-176": {
      "contextFamily": "hi:PNL-CP-006:176:लाभ-लक्ष्य योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यवसाय का वास्तविक राजस्व ₹{actualRevenue} और ब्रेक-ईवन राजस्व ₹{breakEvenRevenue} है।"
        }
      ],
      "prompt": "रुपयों में सुरक्षा-मार्जिन ज्ञात कीजिए।"
    },
    "PNL-QL-177": {
      "contextFamily": "hi:PNL-CP-006:177:ब्रेक-ईवन विश्लेषण",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यवसाय का वास्तविक राजस्व ₹{actualRevenue} और ब्रेक-ईवन राजस्व ₹{breakEvenRevenue} है।"
        }
      ],
      "prompt": "वास्तविक राजस्व के प्रतिशत के रूप में सुरक्षा-मार्जिन ज्ञात कीजिए।"
    },
    "PNL-QL-178": {
      "contextFamily": "hi:PNL-CP-006:178:लागत वसूली",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी कई वस्तुएँ बेचता है, जिनकी कुल प्रभावी लागत ₹{totalCost} है। अब तक की बिक्री से {priorRecoveries} वसूल हो चुके हैं।"
        }
      ],
      "prompt": "कुल परिणाम {targetRatePercent}% {targetDirection} रखने के लिए अंतिम वसूली कितनी होनी चाहिए?"
    },
    "PNL-QL-179": {
      "contextFamily": "hi:PNL-CP-006:179:निर्माण प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी की पूँजी का {lossPercent}% डूब जाता है।"
        }
      ],
      "prompt": "मूल पूँजी वापस पाने के लिए बची हुई पूँजी पर कितने प्रतिशत लाभ चाहिए?"
    },
    "PNL-QL-180": {
      "contextFamily": "hi:PNL-CP-006:180:व्यवसाय लागत योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक उत्पाद की प्रभावी लागत ₹{effectiveCost} है और वह ऑनलाइन ₹{grossSellingPrice} में बिकता है। मार्केटप्लेस सकल विक्रय मूल्य का {commissionPercent}% काट लेता है।"
        }
      ],
      "prompt": "लाभ या हानि की राशि और प्रतिशत ज्ञात कीजिए।"
    },
    "PNL-QL-181": {
      "contextFamily": "hi:PNL-CP-006:181:उत्पादन लागत",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक वस्तु की प्रभावी लागत ₹{effectiveCost} है। नीलामी प्लेटफ़ॉर्म सकल विक्रय मूल्य का {commissionPercent}% काट लेगा।"
        }
      ],
      "prompt": "प्रभावी लागत पर {targetRatePercent}% {targetDirection} के लिए सकल विक्रय मूल्य ज्ञात कीजिए।"
    },
    "PNL-QL-182": {
      "contextFamily": "hi:PNL-CP-006:182:लाभ-लक्ष्य योजना",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक उत्पादन प्रबंधक बैच की लागत नीचे तालिका में दर्ज करता है।"
        },
        {
          "type": "table",
          "caption": "उत्पादन लागत-पत्र",
          "columns": [
            "लागत मद",
            "राशि या दर",
            "गणना का आधार"
          ],
          "rowSource": "manufacturingTable"
        },
        {
          "type": "paragraph",
          "content": "बैच से {outputQuantity} इकाइयाँ बनती हैं और कबाड़ ₹{scrapRecovery} में बिकता है।"
        }
      ],
      "prompt": "प्रति इकाई प्रभावी लागत ज्ञात कीजिए।"
    },
    "PNL-QL-183": {
      "contextFamily": "hi:PNL-CP-006:183:ब्रेक-ईवन विश्लेषण",
      "blocks": [
        {
          "type": "caselet",
          "title": "उत्पाद-मिश्रण की योजना",
          "paragraphSource": "caseletData"
        },
        {
          "type": "paragraph",
          "content": "स्थिर लागत ₹{fixedCost} है और उत्पाद इस निश्चित मिश्रण में बिकते हैं: {productMix}।"
        }
      ],
      "prompt": "ब्रेक-ईवन के लिए कम-से-कम कितने पूरे बंडल चाहिए?"
    },
    "PNL-QL-184": {
      "contextFamily": "hi:PNL-CP-006:184:लागत वसूली",
      "blocks": [
        {
          "type": "paragraph",
          "content": "एक व्यापारी की पूँजी में {lossPercent}% की हानि होती है।"
        },
        {
          "type": "statements",
          "lead": "पूँजी की वसूली के बारे में निम्नलिखित कथनों पर विचार कीजिए:",
          "statements": [
            "वही प्रतिशत लाभ हमेशा मूल पूँजी वापस ला देता है।",
            "आवश्यक लाभ घटी हुई बची पूँजी पर मापा जाता है।",
            "आवश्यक वसूली प्रतिशत, हानि प्रतिशत को 100 से भाग देने पर मिलता है।"
          ]
        }
      ],
      "prompt": "सही कथन चुनिए।"
    },
    "PNL-QL-185": {
      "contextFamily": "hi:PNL-CP-006:185:निर्माण प्रबंधन",
      "blocks": [
        {
          "type": "paragraph",
          "content": "क्रय मूल्य {purchasePriceExpression}, निश्चित खर्च {flatExpenseExpression} तथा प्रभावी लागत {effectiveCostExpression} है (x रुपयों की कोई धनात्मक संख्या है)। ओवरहेड {overheadBase} पर लगाया जाता है।"
        },
        {
          "type": "equation",
          "latex": "E=C+F+rB"
        }
      ],
      "prompt": "ओवरहेड प्रतिशत बीजीय रूप से ज्ञात कीजिए।"
    },
    "PNL-QL-186": {
      "contextFamily": "hi:PNL-CP-006:186:व्यवसाय लागत योजना",
      "blocks": [
        {
          "type": "data_sufficiency",
          "question": "एक व्यवसाय की ब्रेक-ईवन मात्रा ज्ञात करनी है।",
          "statements": [
            "{statementOne}",
            "{statementTwo}"
          ],
          "answerScheme": "STANDARD_TWO_STATEMENT"
        }
      ],
      "prompt": "बताइए कि कोई एक कथन अकेला या दोनों कथन मिलकर पर्याप्त हैं।"
    }
  },
  "pa": {
    "PNL-QL-001": {
      "contextFamily": "appliance resale – mixer grinder",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਨੂੰ ਕਿੰਨਾ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ?"
    },
    "PNL-QL-002": {
      "contextFamily": "furniture resale – study table",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਟੱਡੀ ਟੇਬਲ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਨੂੰ ਕਿੰਨਾ ਘਾਟਾ ਹੁੰਦੀ ਹੈ?"
    },
    "PNL-QL-003": {
      "contextFamily": "wheels resale – bicycle",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਾਈਕਲ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-004": {
      "contextFamily": "machine resale – water pump",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਵਾਟਰ ਪੰਪ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-005": {
      "contextFamily": "appliance resale – mixer grinder (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ।"
        }
      ],
      "prompt": "{profitPercent}% ਮੁਨਾਫ਼ੇ ਲਈ ਉਸ ਨੂੰ ਇਹ ਕਿੰਨੇ ਵਿੱਚ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-006": {
      "contextFamily": "machine resale – water pump (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਵਾਟਰ ਪੰਪ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ।"
        }
      ],
      "prompt": "{lossPercent}% ਘਾਟਾ ਸਹਿ ਕੇ ਉਸ ਨੂੰ ਇਹ ਕਿੰਨੇ ਵਿੱਚ ਵੇਚਣਾ ਪਵੇਗਾ?"
    },
    "PNL-QL-007": {
      "contextFamily": "electronics resale – smartphone",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਮਾਰਟਫ਼ੋਨ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ {profitPercent}% ਮੁਨਾਫ਼ਾ ਕਮਾਉਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਇਸ ਦਾ ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-008": {
      "contextFamily": "furniture resale – study table (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਟੱਡੀ ਟੇਬਲ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ {lossPercent}% ਘਾਟਾ ਸਹਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਇਸ ਦਾ ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-009": {
      "contextFamily": "generic resale – article",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੂੰ ਇੱਕ ਵਸਤੂ 'ਤੇ ₹{profitAmount} ਦਾ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ, ਜੋ ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਦਾ {profitPercent}% ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-010": {
      "contextFamily": "machine resale – water pump (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੂੰ ਵਾਟਰ ਪੰਪ 'ਤੇ ₹{lossAmount} ਦਾ ਘਾਟਾ ਹੁੰਦਾ ਹੈ, ਜੋ ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਦਾ {lossPercent}% ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-011": {
      "contextFamily": "sports resale – cricket kit",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਕ੍ਰਿਕਟ ਕਿੱਟ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਇਸ ਨੂੰ ਵੇਚਣ 'ਤੇ ₹{profitAmount} ਦਾ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-012": {
      "contextFamily": "appliance resale – mixer grinder (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਇਸ ਨੂੰ ਵੇਚਣ 'ਤੇ ₹{lossAmount} ਦਾ ਘਾਟਾ ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-013": {
      "contextFamily": "electronics resale – smartphone (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਸਮਾਰਟਫ਼ੋਨ ਦਾ ਲਾਗਤ ਮੁੱਲ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ {costPart} : {sellingPart} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ।"
        }
      ],
      "prompt": "ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-014": {
      "contextFamily": "generic resale – article (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਵਸਤੂ {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-015": {
      "contextFamily": "apparel resale – woollen jacket",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਊਨੀ ਜੈਕਟ {lossPercent}% ਘਾਟੇ 'ਤੇ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-016": {
      "contextFamily": "generic resale – article (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਸਤੂ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਿਕਰੇਤਾ ਦਾ ਮੁਨਾਫ਼ਾ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {marginPercent}% ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-017": {
      "contextFamily": "generic resale – article (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੂੰ ਇੱਕ ਵਸਤੂ ਦੇ ਲਾਗਤ ਮੁੱਲ 'ਤੇ {profitPercent}% ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਇਹ ਮੁਨਾਫ਼ਾ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?"
    },
    "PNL-QL-018": {
      "contextFamily": "electronics resale – smartphone (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦੀ ਸਮਾਰਟਫ਼ੋਨ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ।"
        }
      ],
      "prompt": "ਉਹ ਇਸ ਨੂੰ {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਰੁਪਇਆਂ ਵਿੱਚ ਮੁਨਾਫ਼ਾ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-019": {
      "contextFamily": "appliance resale – mixer grinder (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦੀ ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ।"
        }
      ],
      "prompt": "ਉਹ ਇਸ ਨੂੰ {lossPercent}% ਘਾਟੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਰੁਪਇਆਂ ਵਿੱਚ ਘਾਟਾ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-020": {
      "contextFamily": "furniture resale – study table (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਡੀਲਰ ਦੀ ਸਟੱਡੀ ਟੇਬਲ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ।"
        }
      ],
      "prompt": "₹{profitAmount} ਦਾ ਮੁਨਾਫ਼ਾ ਕਮਾਉਣ ਲਈ ਉਸ ਨੂੰ ਇਹ ਕਿੰਨੇ ਵਿੱਚ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-021": {
      "contextFamily": "machine resale – water pump (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਡੀਲਰ ਦੀ ਵਾਟਰ ਪੰਪ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ।"
        }
      ],
      "prompt": "₹{lossAmount} ਦਾ ਘਾਟਾ ਸਹਿਣ ਲਈ ਉਸ ਨੂੰ ਇਹ ਕਿੰਨੇ ਵਿੱਚ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-022": {
      "contextFamily": "gift resale – wrist watch",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਗੁੱਟ ਘੜੀ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ ₹{profitAmount} ਕਮਾਉਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਇਹ ਵਸਤੂ ਉਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਪਈ ਸੀ?"
    },
    "PNL-QL-023": {
      "contextFamily": "furniture resale – study table (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਟੱਡੀ ਟੇਬਲ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ ₹{lossAmount} ਗੁਆਉਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਇਹ ਵਸਤੂ ਉਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਪਈ ਸੀ?"
    },
    "PNL-QL-024": {
      "contextFamily": "generic resale – article (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦਾ ਇੱਕ ਵਸਤੂ 'ਤੇ ਮੁਨਾਫ਼ਾ ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ।"
        }
      ],
      "prompt": "ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-025": {
      "contextFamily": "generic resale – article (6)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦਾ ਇੱਕ ਵਸਤੂ 'ਤੇ ਘਾਟਾ ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ।"
        }
      ],
      "prompt": "ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-026": {
      "contextFamily": "generic resale – article (7)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦਾ ਇੱਕ ਵਸਤੂ 'ਤੇ ਮੁਨਾਫ਼ਾ ਉਸ ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-027": {
      "contextFamily": "generic resale – article (8)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦਾ ਇੱਕ ਵਸਤੂ 'ਤੇ ਘਾਟਾ ਉਸ ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-028": {
      "contextFamily": "generic resale – article (9)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਵਸਤੂ ਲਾਗਤ ਮੁੱਲ 'ਤੇ {profitPercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਮੁਨਾਫ਼ਾ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਕਿਹੜਾ ਭਿੰਨ ਹੈ?"
    },
    "PNL-QL-029": {
      "contextFamily": "generic resale – article (10)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਵਸਤੂ ਲਾਗਤ ਮੁੱਲ 'ਤੇ {lossPercent}% ਘਾਟੇ 'ਤੇ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਘਾਟਾ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਕਿਹੜਾ ਭਿੰਨ ਹੈ?"
    },
    "PNL-QL-030": {
      "contextFamily": "appliance resale – mixer grinder (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਇਸ ਨੂੰ {firstRatePercent}% ਜਾਂ {secondRatePercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਿਆ ਜਾ ਸਕਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਦੋਵਾਂ ਵਿਕਰੀ ਮੁੱਲਾਂ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-031": {
      "contextFamily": "machine resale – water pump (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਵਾਟਰ ਪੰਪ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਇੱਕ ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ਇਸ ਨੂੰ {profitPercent}% ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ ਅਤੇ ਦੂਜੇ 'ਤੇ {lossPercent}% ਘਾਟਾ।"
        }
      ],
      "prompt": "ਦੋਵਾਂ ਵਿਕਰੀ ਮੁੱਲਾਂ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-032": {
      "contextFamily": "generic resale – article (11)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਸਤੂ ਦੇ {firstRatePercent}% ਮੁਨਾਫ਼ਾ ਅਤੇ {secondRatePercent}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵਿਕਰੀ ਮੁੱਲਾਂ ਵਿੱਚ ₹{sellingPriceDifference} ਦਾ ਅੰਤਰ ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-033": {
      "contextFamily": "wheels resale – bicycle (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਾਈਕਲ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ {firstRatePercent}% ਮੁਨਾਫ਼ਾ ਕਮਾਉਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਜੇ ਉਹ ਇਸ ਨੂੰ ₹{secondSellingPrice} ਵਿੱਚ ਵੇਚਦਾ, ਤਾਂ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-034": {
      "contextFamily": "furniture resale – study table (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਟੱਡੀ ਟੇਬਲ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ {firstRatePercent}% ਘਾਟਾ ਸਹਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਜੇ ਉਹ ਇਸ ਨੂੰ ₹{secondSellingPrice} ਵਿੱਚ ਵੇਚਦਾ, ਤਾਂ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-035": {
      "contextFamily": "generic resale – article (12)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਵਸਤੂ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-036": {
      "contextFamily": "machine resale – water pump (6)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਵਾਟਰ ਪੰਪ ਦੇ {firstRatePercent}% ਮੁਨਾਫ਼ਾ ਅਤੇ {secondRatePercent}% ਘਾਟੇ 'ਤੇ ਵਿਕਰੀ ਮੁੱਲਾਂ ਵਿੱਚ ₹{sellingPriceDifference} ਦਾ ਅੰਤਰ ਹੈ।"
        },
        {
          "type": "equation",
          "latex": "S_1=C\\left(1+\\frac{{firstRatePercent}}{100}\\right),\\qquad S_2=C\\left(1-\\frac{{secondRatePercent}}{100}\\right)"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-037": {
      "contextFamily": "apparel offer – blazer",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਬਲੇਜ਼ਰ ਉੱਤੇ ₹{markedPrice} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ਲਿਖਿਆ ਹੈ। ਦੁਕਾਨਦਾਰ ਉਸ ਉੱਤੇ {discountPercent}% ਛੂਟ ਦੇ ਕੇ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਵਿਕਰੀ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    },
    "PNL-QL-038": {
      "contextFamily": "accessory offer – backpack",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਬੈਕਪੈਕ ਉੱਤੇ ₹{markedPrice} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ਲਿਖਿਆ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਛੂਟ ਦੀ ਦਰ ਕਿੰਨੀ ਹੈ?"
    },
    "PNL-QL-039": {
      "contextFamily": "furniture offer – study table",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਸਟੱਡੀ ਟੇਬਲ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ {discountPercent}% ਛੂਟ ਦੇਣ ਤੋਂ ਬਾਅਦ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਅੰਕਿਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-040": {
      "contextFamily": "appliance offer – mixer grinder",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਉੱਤੇ ₹{markedPrice} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ਲਿਖਿਆ ਹੈ। ਉਸ ਉੱਤੇ {firstDiscountPercent}% ਅਤੇ {secondDiscountPercent}% ਦੀ ਲਗਾਤਾਰ ਛੂਟ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਅੰਤਿਮ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-041": {
      "contextFamily": "generic offer – article",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨ {firstDiscountPercent}% ਅਤੇ {secondDiscountPercent}% ਦੀਆਂ ਦੋ ਲਗਾਤਾਰ ਛੂਟਾਂ ਦਾ ਐਲਾਨ ਕਰਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਇਨ੍ਹਾਂ ਦੇ ਬਰਾਬਰ ਇੱਕਲੀ ਛੂਟ ਕਿੰਨੀ ਹੈ?"
    },
    "PNL-QL-042": {
      "contextFamily": "books offer – set of reference books",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਹਵਾਲਾ-ਕਿਤਾਬ ਸੈੱਟ ਉੱਤੇ ₹{markedPrice} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ਲਿਖਿਆ ਹੈ ਅਤੇ ਉਸ ਨੂੰ {discountPercent}% ਛੂਟ 'ਤੇ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਗਾਹਕ ਨੂੰ ਕਿੰਨੇ ਰੁਪਏ ਦੀ ਛੂਟ ਮਿਲਦੀ ਹੈ?"
    },
    "PNL-QL-043": {
      "contextFamily": "appliance offer – mixer grinder (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਉੱਤੇ ₹{discountAmount} ਦੀ ਛੂਟ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਛੂਟ ਦੀ ਦਰ ਕਿੰਨੀ ਹੈ?"
    },
    "PNL-QL-044": {
      "contextFamily": "accessory offer – backpack (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਬੈਕਪੈਕ ਉੱਤੇ ₹{markedPrice} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ਲਿਖਿਆ ਹੈ। ਦੁਕਾਨਦਾਰ ₹{discountAmount} ਦੀ ਛੂਟ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਵਿਕਰੀ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    },
    "PNL-QL-045": {
      "contextFamily": "generic offer – article (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਦੋ ਲਗਾਤਾਰ ਛੂਟਾਂ ਮਿਲ ਕੇ {equivalentDiscountPercent}% ਦੀ ਇੱਕਲੀ ਛੂਟ ਦੇ ਬਰਾਬਰ ਹਨ। ਪਹਿਲੀ ਛੂਟ {knownDiscountPercent}% ਹੈ।"
        }
      ],
      "prompt": "ਦੂਜੀ ਛੂਟ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-046": {
      "contextFamily": "electronics offer – smartphone",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਸਮਾਰਟਫ਼ੋਨ ਉੱਤੇ ₹{markedPrice} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ਲਿਖਿਆ ਹੈ। ਇੱਕ ਦੁਕਾਨ {singleDiscountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ ਅਤੇ ਦੂਜੀ ਦੁਕਾਨ {firstDiscountPercent}% ਤੇ {secondDiscountPercent}% ਦੀ ਲਗਾਤਾਰ ਛੂਟ ਦਿੰਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਕਿਹੜੀ ਪੇਸ਼ਕਸ਼ ਬਿਹਤਰ ਹੈ ਅਤੇ ਕਿੰਨੀ?"
    },
    "PNL-QL-047": {
      "contextFamily": "travel offer – travel suitcase",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਟ੍ਰੈਵਲ ਸੂਟਕੇਸ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ਲਾਗਤ ਤੋਂ {markupPercent}% ਵੱਧ ਮੁੱਲ ਲਿਖਦਾ ਹੈ ਅਤੇ ਫਿਰ {discountPercent}% ਛੂਟ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-048": {
      "contextFamily": "accessory offer – backpack (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਬੈਕਪੈਕ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ਲਾਗਤ ਤੋਂ {markupPercent}% ਵੱਧ ਮੁੱਲ ਲਿਖਦਾ ਹੈ ਅਤੇ {discountPercent}% ਛੂਟ ਦੇ ਕੇ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਰੁਪਿਆਂ ਵਿੱਚ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-049": {
      "contextFamily": "cooler offer – air cooler",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ ਨੂੰ ਇੱਕ ਏਅਰ ਕੂਲਰ ₹{costPrice} ਵਿੱਚ ਪੈਂਦਾ ਹੈ ਅਤੇ ਉਸ ਉੱਤੇ ₹{markedPrice} ਲਿਖਿਆ ਹੈ।"
        }
      ],
      "prompt": "{targetRatePercent}% {targetDirection} ਲਈ ਉਸ ਨੂੰ ਕਿੰਨੀ ਛੂਟ ਦੇਣੀ ਚਾਹੀਦੀ ਹੈ?"
    },
    "PNL-QL-050": {
      "contextFamily": "generic offer – article (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਥੋਕ ਵਪਾਰੀ ਕਮੀਜ਼ਾਂ ਦਾ ਇੱਕ ਕਾਰਟਨ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। {discountPercent}% ਛੂਟ ਦੇਣ ਤੋਂ ਬਾਅਦ ਉਹ ਕੁੱਲ {targetRatePercent}% {targetDirection} ਚਾਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਨੂੰ ਕਾਰਟਨ ਦਾ ਮੁੱਲ ਲਾਗਤ ਤੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਲਿਖਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-051": {
      "contextFamily": "apparel offer – blazer (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨ ਇੱਕੋ ਜਿਹੀਆਂ ਕਮੀਜ਼ਾਂ ਉੱਤੇ “{paidUnits} ਖਰੀਦੋ, {freeUnits} ਮੁਫ਼ਤ ਲਵੋ” ਦੀ ਪੇਸ਼ਕਸ਼ ਦਿੰਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਬਰਾਬਰ ਦਾ ਛੂਟ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-052": {
      "contextFamily": "apparel offer – blazer (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਹਰ ਕਮੀਜ਼ ਦਾ ਅੰਕਿਤ ਮੁੱਲ ₹{unitMarkedPrice} ਹੈ। ਇੱਕ ਸਟੋਰ “{paidUnits} ਖਰੀਦੋ, {freeUnits} ਮੁਫ਼ਤ ਲਵੋ” ਦੀ ਪੇਸ਼ਕਸ਼ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਤੀ ਕਮੀਜ਼ ਪ੍ਰਭਾਵੀ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    },
    "PNL-QL-053": {
      "contextFamily": "appliance offer – mixer grinder (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਗਾਹਕ ਇੱਕ ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਲਈ ₹{billedPrice} ਦਿੰਦਾ ਹੈ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਉਸ ਨੂੰ ₹{cashbackAmount} ਦਾ ਕੈਸ਼ਬੈਕ ਮਿਲਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਖਰੀਦ ਦੀ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਕਿੰਨੀ ਹੈ?"
    },
    "PNL-QL-054": {
      "contextFamily": "electronics offer – smartphone (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਗਾਹਕ ਇੱਕ ਸਮਾਰਟਫ਼ੋਨ ਲਈ ₹{billedPrice} ਦਿੰਦਾ ਹੈ ਅਤੇ ਬਿੱਲ ਦੀ {cashbackPercent}% ਰਕਮ ਕੈਸ਼ਬੈਕ ਵਜੋਂ ਵਾਪਸ ਲੈਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਕਿੰਨੀ ਹੈ?"
    },
    "PNL-QL-055": {
      "contextFamily": "furniture offer – study table (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲਾ ਇੱਕ ਸਟੱਡੀ ਟੇਬਲ {discountPercent}% ਛੂਟ 'ਤੇ ਵਿਕਦਾ ਹੈ ਅਤੇ ਗਾਹਕ ਛੂਟ ਤੋਂ ਬਾਅਦ ਦੇ ਮੁੱਲ 'ਤੇ ₹{couponAmount} ਦਾ ਕੂਪਨ ਵੀ ਲਾਉਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਭਾਵੀ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    },
    "PNL-QL-056": {
      "contextFamily": "travel offer – travel suitcase (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਟ੍ਰੈਵਲ ਸੂਟਕੇਸ ਉੱਤੇ ₹{markedPrice} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ਲਿਖਿਆ ਹੈ। ਦੁਕਾਨ A {discountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ, ਜਦਕਿ ਦੁਕਾਨ B ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ₹{cashbackAmount} ਦਾ ਕੈਸ਼ਬੈਕ ਦਿੰਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਕਿਸ ਪੇਸ਼ਕਸ਼ ਵਿੱਚ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਘੱਟ ਹੈ ਅਤੇ ਕਿੰਨੀ?"
    },
    "PNL-QL-057": {
      "contextFamily": "apparel offer – blazer (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਬਲੇਜ਼ਰ ਉੱਤੇ {firstDiscountPercent}%, {secondDiscountPercent}% ਅਤੇ {thirdDiscountPercent}% ਦੀਆਂ ਤਿੰਨ ਲਗਾਤਾਰ ਛੂਟਾਂ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।"
        }
      ],
      "prompt": "ਅੰਤਿਮ ਵਿਕਰੀ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    },
    "PNL-QL-058": {
      "contextFamily": "electronics offer – smartphone (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਸਟੋਰ ਘੱਟੋ-ਘੱਟ ₹{minimumSpend} ਦੇ ਬਿੱਲ ਉੱਤੇ ₹{couponAmount} ਦਾ ਕੂਪਨ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "₹{billedPrice} ਦੇ ਬਿੱਲ ਉੱਤੇ ਕੀ ਕੂਪਨ ਲਾਗੂ ਹੋਵੇਗਾ, ਅਤੇ ਅੰਤ ਵਿੱਚ ਕਿੰਨੀ ਰਕਮ ਦੇਣੀ ਪਵੇਗੀ?"
    },
    "PNL-QL-059": {
      "contextFamily": "accessory offer – backpack (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲੇ ਇੱਕ ਬੈਕਪੈਕ ਉੱਤੇ {discountPercent}% ਛੂਟ ਮਿਲਦੀ ਹੈ ਅਤੇ ਫਿਰ ਛੂਟ ਤੋਂ ਬਾਅਦ ਦੇ ਮੁੱਲ 'ਤੇ {couponPercent}% ਦਾ ਕੂਪਨ ਲੱਗਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਭਾਵੀ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    },
    "PNL-QL-060": {
      "contextFamily": "electronics offer – smartphone (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਸਮਾਰਟਫ਼ੋਨ ਲਈ ₹{billedPrice} ਦੇ ਭੁਗਤਾਨ 'ਤੇ {cashbackPercent}% ਕੈਸ਼ਬੈਕ ਮਿਲਦਾ ਹੈ, ਜੋ ਵੱਧ ਤੋਂ ਵੱਧ ₹{cashbackCap} ਤੱਕ ਸੀਮਤ ਹੈ।"
        }
      ],
      "prompt": "ਕਿੰਨਾ ਕੈਸ਼ਬੈਕ ਮਿਲੇਗਾ ਅਤੇ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਕਿੰਨੀ ਹੋਵੇਗੀ?"
    },
    "PNL-QL-061": {
      "contextFamily": "electronics offer – smartphone (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{markedPrice} ਅੰਕਿਤ ਮੁੱਲ ਵਾਲਾ ਇੱਕ ਸਮਾਰਟਫ਼ੋਨ {discountPercent}% ਛੂਟ 'ਤੇ ਵਿਕਦਾ ਹੈ। ਫਿਰ ਖਰੀਦਦਾਰ ਨੂੰ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ {cashbackPercent}% ਕੈਸ਼ਬੈਕ ਮਿਲਦਾ ਹੈ, ਵੱਧ ਤੋਂ ਵੱਧ ₹{cashbackCap} ਤੱਕ।"
        }
      ],
      "prompt": "ਬਿੱਲ ਦੀ ਰਕਮ, ਕੈਸ਼ਬੈਕ ਅਤੇ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-062": {
      "contextFamily": "generic offer – article (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨ ਕਿਸੇ ਵਸਤੂ ਦੇ ਅੰਕਿਤ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹਿੱਸਾ ਘਟਾ ਦਿੰਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਛੂਟ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?"
    },
    "PNL-QL-063": {
      "contextFamily": "generic offer – article (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਸਤੂ ਦੇ ਅਦਾ ਕੀਤੇ ਮੁੱਲ ਅਤੇ ਅੰਕਿਤ ਮੁੱਲ ਦਾ ਅਨੁਪਾਤ {paidPart}:{markedPart} ਹੈ।"
        }
      ],
      "prompt": "ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਛੂਟ ਦਿੱਤੀ ਗਈ?"
    },
    "PNL-QL-064": {
      "contextFamily": "appliance offer – mixer grinder (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਦੇ ₹{billedPrice} ਦੇ ਬਿੱਲ 'ਤੇ ਦੁਕਾਨ A {discountPercent}% ਛੂਟ ਦਿੰਦੀ ਹੈ ਅਤੇ ਦੁਕਾਨ B ₹{minimumSpend} ਜਾਂ ਵੱਧ ਦੇ ਬਿੱਲ ਉੱਤੇ ਮਨਜ਼ੂਰ ₹{couponAmount} ਦਾ ਕੂਪਨ ਦਿੰਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਯੋਗ ਪੇਸ਼ਕਸ਼ਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਬਿਹਤਰ ਹੈ ਅਤੇ ਕਿੰਨੀ?"
    },
    "PNL-QL-065": {
      "contextFamily": "appliance offer – mixer grinder (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਦਾ ਅੰਕਿਤ ਮੁੱਲ ₹{markedPrice} ਹੈ। ਤਿੰਨ ਦੁਕਾਨਾਂ ਇਸ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਲਗਾਤਾਰ ਛੂਟਾਂ 'ਤੇ ਦਿੰਦੀਆਂ ਹਨ।"
        },
        {
          "type": "table",
          "caption": "ਪੇਸ਼ਕਸ਼ਾਂ",
          "columns": [
            "ਪੇਸ਼ਕਸ਼",
            "ਪਹਿਲੀ ਛੂਟ",
            "ਦੂਜੀ ਛੂਟ"
          ],
          "rowSource": "offerTable"
        }
      ],
      "prompt": "ਪੇਸ਼ਕਸ਼ {selectedOffer} ਅਨੁਸਾਰ ਵਿਕਰੀ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"
    },
    "PNL-QL-066": {
      "contextFamily": "travel offer – travel suitcase (3)",
      "blocks": [
        {
          "type": "caselet",
          "title": "ਸੂਟਕੇਸ ਦੀ ਵਿਕਰੀ",
          "paragraphSource": "caseletData"
        },
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਪ੍ਰਚੂਨ ਵਿਕਰੇਤਾ ਇੱਕ ਟ੍ਰੈਵਲ ਸੂਟਕੇਸ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਅੰਕਿਤ ਮੁੱਲ ਲਾਗਤ ਤੋਂ {markupPercent}% ਵੱਧ ਰੱਖਦਾ ਹੈ ਅਤੇ ਇਸ਼ਤਿਹਾਰੀ {discountPercent}% ਛੂਟ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-067": {
      "contextFamily": "generic offer – article (6)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਸਟੋਰ ਆਪਣੇ ਸਮਾਨ ਉੱਤੇ {firstDiscountPercent}% ਅਤੇ {secondDiscountPercent}% ਦੀਆਂ ਲਗਾਤਾਰ ਛੂਟਾਂ ਦਾ ਐਲਾਨ ਕਰਦਾ ਹੈ।"
        },
        {
          "type": "statements",
          "lead": "ਇਹ ਦੋ ਕਥਨ ਪੜ੍ਹੋ:",
          "statements": [
            "ਬਰਾਬਰ ਦੀ ਇੱਕਲੀ ਛੂਟ ਦੋਵਾਂ ਛੂਟ-ਦਰਾਂ ਦਾ ਜੋੜ ਹੁੰਦੀ ਹੈ।",
            "ਦੂਜੀ ਛੂਟ ਪਹਿਲੀ ਛੂਟ ਤੋਂ ਬਾਅਦ ਬਚੇ ਮੁੱਲ 'ਤੇ ਕੱਢੀ ਜਾਂਦੀ ਹੈ।"
          ]
        }
      ],
      "prompt": "ਬਰਾਬਰ ਦੀ ਛੂਟ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?"
    },
    "PNL-QL-068": {
      "contextFamily": "generic offer – article (7)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਸਤੂ ਦਾ ਅੰਕਿਤ ਮੁੱਲ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ਹੇਠਾਂ ਦਿੱਤੇ ਰੂਪ ਵਿੱਚ ਹਨ, ਜਿੱਥੇ x ਰੁਪਿਆਂ ਵਿੱਚ ਇੱਕ ਧਨਾਤਮਕ ਸੰਖਿਆ ਹੈ।"
        },
        {
          "type": "equation",
          "latex": "M={markedPriceExpression},\\qquad S={sellingPriceExpression}"
        }
      ],
      "prompt": "ਛੂਟ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-069": {
      "contextFamily": "furniture offer – study table (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਸਟੱਡੀ ਟੇਬਲ ਉੱਤੇ ₹{markedPrice} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ਲਿਖਿਆ ਹੈ। {discountPercent}% ਦੀ ਛੂਟ ਅਤੇ ₹{couponAmount} ਦਾ ਸਿੱਧਾ ਕੂਪਨ ਉਪਲਬਧ ਹਨ।"
        }
      ],
      "prompt": "ਛੂਟ-ਫਿਰ-ਕੂਪਨ ਅਤੇ ਕੂਪਨ-ਫਿਰ-ਛੂਟ ਦੀ ਤੁਲਨਾ ਕਰੋ ਅਤੇ ਬਿਹਤਰ ਕ੍ਰਮ ਤੇ ਮੁੱਲ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-070": {
      "contextFamily": "cooler offer – air cooler (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ ਜਾਣਨਾ ਚਾਹੁੰਦਾ ਹੈ ਕਿ ਟੀਚਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਉਸ ਨੂੰ ਇੱਕ ਏਅਰ ਕੂਲਰ ਉੱਤੇ ਕਿੰਨੀ ਛੂਟ ਦੇਣੀ ਪਵੇਗੀ।"
        },
        {
          "type": "data_sufficiency",
          "question": "ਕੀ ਲੋੜੀਂਦੀ ਛੂਟ ਪੱਕੇ ਤੌਰ 'ਤੇ ਪਤਾ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ?",
          "statements": [
            "{statementOne}",
            "{statementTwo}"
          ],
          "answerScheme": "STANDARD_TWO_STATEMENT"
        }
      ],
      "prompt": "ਚੁਣੋ ਕਿ ਕੋਈ ਇੱਕ ਕਥਨ ਕਾਫ਼ੀ ਹੈ ਜਾਂ ਦੋਵੇਂ ਕਥਨ ਇਕੱਠੇ ਲੈਣੇ ਪੈਣਗੇ।"
    },
    "PNL-QL-071": {
      "contextFamily": "pa:PNL-CP-003:71:ਇਨਵੈਂਟਰੀ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਸਟੇਸ਼ਨਰੀ ਥੋਕ ਵਿਕਰੇਤਾ ਨੋਟਬੁੱਕ ਪੈਕਟਾਂ ਦੀਆਂ ਦੋ ਖੇਪਾਂ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਹਰ ਖੇਪ ਨੂੰ ਵੱਖਰੇ ਭਾਅ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਵੇਰਵਾ ਹੇਠਾਂ ਦਿੱਤਾ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਹਰ ਖੇਪ ਦੀ ਖਰੀਦ ਅਤੇ ਵਿਕਰੀ",
          "columns": [
            "ਲਾਟ",
            "ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ",
            "ਵਿਕਰੀ ਦਾ ਵੇਰਵਾ"
          ],
          "rowSource": "lots"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?"
    },
    "PNL-QL-072": {
      "contextFamily": "pa:PNL-CP-003:72:ਥੋਕ ਮਾਲ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਫਲ ਵਿਕਰੇਤਾ ਫਲਾਂ ਦੇ ਦੋ ਕਰੇਟ ₹{commonSellingPrice} ਪ੍ਰਤੀ ਕਰੇਟ ਦੇ ਇੱਕੋ ਮੁੱਲ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਪਹਿਲੇ ਕਰੇਟ 'ਤੇ {firstRatePercent}% {firstDirection} ਅਤੇ ਦੂਜੇ 'ਤੇ {secondRatePercent}% {secondDirection} ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-073": {
      "contextFamily": "pa:PNL-CP-003:73:ਸਟਾਕ ਨਿਪਟਾਰਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਉਪਕਰਣ ਵਿਕਰੇਤਾ ₹{commonCostPrice} ਪ੍ਰਤੀ ਮਸ਼ੀਨ ਦੇ ਹਿਸਾਬ ਨਾਲ ਦੋ ਛੋਟੀਆਂ ਮਸ਼ੀਨਾਂ ਖਰੀਦਦਾ ਹੈ। ਪਹਿਲੀ ਮਸ਼ੀਨ 'ਤੇ {firstRatePercent}% {firstDirection} ਅਤੇ ਦੂਜੀ 'ਤੇ {secondRatePercent}% {secondDirection} ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-074": {
      "contextFamily": "pa:PNL-CP-003:74:ਨੁਕਸਾਨੀ ਮਾਲ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਪਰਚੂਨ ਵਿਕਰੇਤਾ ₹{unitCostPrice} ਪ੍ਰਤੀ ਇਕਾਈ ਦੇ ਹਿਸਾਬ ਨਾਲ {totalQuantity} ਇੱਕੋ ਜਿਹੀਆਂ ਇਕਾਈਆਂ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਮਾਲ ਦਾ ਕੁਝ ਹਿੱਸਾ ਹੇਠਾਂ ਦਿੱਤੀ ਸਾਰਣੀ ਅਨੁਸਾਰ ਵੇਚਦਾ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਹੁਣ ਤੱਕ ਵਿਕੀਆਂ ਇਕਾਈਆਂ",
          "columns": [
            "ਸਮੂਹ",
            "ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ",
            "ਵਿਕਰੀ ਦਾ ਵੇਰਵਾ"
          ],
          "rowSource": "soldGroups"
        },
        {
          "type": "paragraph",
          "content": "ਬਾਕੀ {unsoldQuantity} ਇਕਾਈਆਂ ₹{unsoldRecoveryPerUnit} ਪ੍ਰਤੀ ਇਕਾਈ ਦੇ ਭਾਅ 'ਤੇ ਕੱਢ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।"
        }
      ],
      "prompt": "ਪੂਰੇ ਮਾਲ 'ਤੇ ਉਸ ਦਾ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-075": {
      "contextFamily": "pa:PNL-CP-003:75:ਗੋਦਾਮ ਸਟਾਕ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਘਰੇਲੂ ਸਜਾਵਟ ਵਿਕਰੇਤਾ ₹{unitCostPrice} ਪ੍ਰਤੀ ਸੈੱਟ ਦੇ ਹਿਸਾਬ ਨਾਲ {totalQuantity} ਸਿਰੈਮਿਕ ਸੈੱਟ ਖਰੀਦਦਾ ਹੈ। {damagedQuantity} ਸੈੱਟ ਟੁੱਟ ਜਾਂਦੇ ਹਨ ਅਤੇ ਸਿਰਫ਼ ₹{damagedRecoveryPerUnit} ਪ੍ਰਤੀ ਸੈੱਟ ਵਿੱਚ ਵਿਕਦੇ ਹਨ।"
        },
        {
          "type": "paragraph",
          "content": "ਉਹ ਪੂਰੀ ਖਰੀਦ 'ਤੇ ਕੁੱਲ {targetRatePercent}% {targetDirection} ਚਾਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਹਰ ਠੀਕ ਸੈੱਟ ਕਿਸ ਭਾਅ 'ਤੇ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-076": {
      "contextFamily": "pa:PNL-CP-003:76:ਇਨਵੈਂਟਰੀ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਥੋਕ ਵਿਕਰੇਤਾ ₹{unitCostPrice} ਪ੍ਰਤੀ ਇਕਾਈ ਦੇ ਹਿਸਾਬ ਨਾਲ {paidQuantity} ਇਕਾਈਆਂ ਦਾ ਭੁਗਤਾਨ ਕਰਦਾ ਹੈ ਅਤੇ ਵਪਾਰਕ ਪੇਸ਼ਕਸ਼ ਵਿੱਚ {freeQuantity} ਇਕਾਈਆਂ ਮੁਫ਼ਤ ਪਾਉਂਦਾ ਹੈ।"
        },
        {
          "type": "paragraph",
          "content": "ਸਾਰੀਆਂ ਇਕਾਈਆਂ ₹{unitSellingPrice} ਪ੍ਰਤੀ ਇਕਾਈ ਦੇ ਹਿਸਾਬ ਨਾਲ ਵੇਚੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-077": {
      "contextFamily": "pa:PNL-CP-003:77:ਥੋਕ ਮਾਲ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਕਿਤਾਬ ਵੰਡਕਾਰ ਆਪਣਾ ਮਾਲ ਦੋ ਸਮੂਹਾਂ ਵਿੱਚ ਵੇਚਦਾ ਹੈ, ਜਿਵੇਂ ਹੇਠਾਂ ਦਿਖਾਇਆ ਗਿਆ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਦੋ ਸਮੂਹਾਂ ਵਿੱਚ ਵਿਕਿਆ ਮਾਲ",
          "columns": [
            "ਸਮੂਹ",
            "ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ",
            "ਵਿਕਰੀ ਦਾ ਵੇਰਵਾ"
          ],
          "rowSource": "groups"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-078": {
      "contextFamily": "pa:PNL-CP-003:78:ਸਟਾਕ ਨਿਪਟਾਰਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਡੇਅਰੀ ਵਿਕਰੇਤਾ ਆਪਣੇ ਮਾਲ ਦਾ ਕੁਝ ਹਿੱਸਾ ਹੇਠਾਂ ਦਿਖਾਏ ਅਨੁਸਾਰ ਵੇਚ ਚੁੱਕਾ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਮਾਲ ਦਾ ਵਿਕਿਆ ਹੋਇਆ ਹਿੱਸਾ",
          "columns": [
            "ਸਮੂਹ",
            "ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ",
            "ਵਿਕਰੀ ਦਾ ਵੇਰਵਾ"
          ],
          "rowSource": "knownGroups"
        },
        {
          "type": "paragraph",
          "content": "ਬਾਕੀ {unknownQuantity} ਇਕਾਈਆਂ ਦੀ ਲਾਗਤ ₹{unknownUnitCostPrice} ਪ੍ਰਤੀ ਇਕਾਈ ਹੈ। ਇਨ੍ਹਾਂ ਨੂੰ ਇੰਝ ਵੇਚਣਾ ਹੈ ਕਿ ਇਨ੍ਹਾਂ 'ਤੇ ਕੁਝ ਪ੍ਰਤੀਸ਼ਤ {unknownDirection} ਹੋਵੇ।"
        }
      ],
      "prompt": "ਪੂਰੇ ਮਾਲ 'ਤੇ ਕੁੱਲ {targetRatePercent}% {targetDirection} ਪਾਉਣ ਲਈ ਬਾਕੀ ਇਕਾਈਆਂ 'ਤੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ {unknownDirection} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-079": {
      "contextFamily": "pa:PNL-CP-003:79:ਨੁਕਸਾਨੀ ਮਾਲ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਪੁਰਜ਼ੇ ਵਿਕਰੇਤਾ ਨੇ ਆਪਣੇ ਮਾਲ ਦਾ ਕੁਝ ਹਿੱਸਾ ਹੇਠਾਂ ਦਿਖਾਏ ਅਨੁਸਾਰ ਵੇਚਿਆ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਵਿਕਿਆ ਹੋਇਆ ਮਾਲ",
          "columns": [
            "ਸਮੂਹ",
            "ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ",
            "ਵਿਕਰੀ ਦਾ ਵੇਰਵਾ"
          ],
          "rowSource": "fixedGroups"
        },
        {
          "type": "paragraph",
          "content": "ਉਹ ₹{unknownUnitCostPrice} ਪ੍ਰਤੀ ਇਕਾਈ ਦੇ ਹਿਸਾਬ ਨਾਲ ਕੁਝ ਹੋਰ ਇਕਾਈਆਂ ਖਰੀਦਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ 'ਤੇ {unknownRatePercent}% {unknownDirection} ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਕੁੱਲ ਨਤੀਜਾ {targetRatePercent}% {targetDirection} ਹੋਣ ਲਈ ਉਸ ਨੂੰ ਕਿੰਨੀਆਂ ਹੋਰ ਇਕਾਈਆਂ ਖਰੀਦਣੀਆਂ ਪੈਣਗੀਆਂ?"
    },
    "PNL-QL-080": {
      "contextFamily": "pa:PNL-CP-003:80:ਗੋਦਾਮ ਸਟਾਕ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ₹{unitCostPrice} ਪ੍ਰਤੀ ਇਕਾਈ ਦੇ ਹਿਸਾਬ ਨਾਲ {totalQuantity} ਇਕਾਈਆਂ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਮਾਲ ਦਾ ਕੁਝ ਹਿੱਸਾ ਹੇਠਾਂ ਦਿਖਾਏ ਅਨੁਸਾਰ ਵੇਚ ਚੁੱਕਾ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਹੁਣ ਤੱਕ ਵਿਕਿਆ ਮਾਲ",
          "columns": [
            "ਸਮੂਹ",
            "ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ",
            "ਵਿਕਰੀ ਦਾ ਵੇਰਵਾ"
          ],
          "rowSource": "soldGroups"
        }
      ],
      "prompt": "ਪੂਰੇ ਮਾਲ 'ਤੇ ਕੁੱਲ ਨਤੀਜਾ {targetRatePercent}% {targetDirection} ਰੱਖਣ ਲਈ ਉਸ ਨੂੰ ਬਾਕੀ ਮਾਲ ਪ੍ਰਤੀ ਇਕਾਈ ਕਿਸ ਭਾਅ 'ਤੇ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-081": {
      "contextFamily": "pa:PNL-CP-003:81:ਇਨਵੈਂਟਰੀ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਟਾਈਲ ਵਿਕਰੇਤਾ ₹{unitCostPrice} ਪ੍ਰਤੀ ਡੱਬਾ ਦੇ ਹਿਸਾਬ ਨਾਲ ਟਾਈਲਾਂ ਦੇ {totalQuantity} ਡੱਬੇ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਮਾਲ ਦਾ ਕੁਝ ਹਿੱਸਾ ਹੇਠਾਂ ਦਿਖਾਏ ਅਨੁਸਾਰ ਵੇਚ ਚੁੱਕਾ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਹੁਣ ਤੱਕ ਵਿਕਿਆ ਮਾਲ",
          "columns": [
            "ਸਮੂਹ",
            "ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ",
            "ਵਿਕਰੀ ਦਾ ਵੇਰਵਾ"
          ],
          "rowSource": "soldGroups"
        }
      ],
      "prompt": "ਕੁੱਲ ਨਤੀਜਾ {targetRatePercent}% {targetDirection} ਰੱਖਣ ਲਈ ਉਸ ਨੂੰ ਬਾਕੀ ਡੱਬੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਮੁਨਾਫ਼ੇ ਜਾਂ ਘਾਟੇ 'ਤੇ ਵੇਚਣੇ ਚਾਹੀਦੇ ਹਨ?"
    },
    "PNL-QL-082": {
      "contextFamily": "pa:PNL-CP-003:82:ਥੋਕ ਮਾਲ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਫਲ ਵਪਾਰੀ ₹{unitCostPrice} ਪ੍ਰਤੀ ਕਰੇਟ ਦੇ ਹਿਸਾਬ ਨਾਲ {totalQuantity} ਕਰੇਟ ਫਲ ਖਰੀਦਦਾ ਹੈ। {goodQuantity} ਕਰੇਟ ₹{goodUnitSellingPrice} ਪ੍ਰਤੀ ਕਰੇਟ ਵਿਕ ਜਾਂਦੇ ਹਨ ਅਤੇ ਬਾਕੀ {spoiledQuantity} ਕਰੇਟ ਖਰਾਬ ਹੋ ਜਾਂਦੇ ਹਨ।"
        },
        {
          "type": "paragraph",
          "content": "ਉਹ ਪੂਰੀ ਖਰੀਦ 'ਤੇ ਕੁੱਲ {targetRatePercent}% {targetDirection} ਚਾਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਹਰ ਖਰਾਬ ਕਰੇਟ ਤੋਂ ਉਸ ਨੂੰ ਕਿੰਨੀ ਰਕਮ ਵਸੂਲਣੀ ਪਵੇਗੀ?"
    },
    "PNL-QL-083": {
      "contextFamily": "pa:PNL-CP-003:83:ਸਟਾਕ ਨਿਪਟਾਰਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦੋ ਵਸਤਾਂ ਇੱਕੋ ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਇੱਕ 'ਤੇ ਉਸ ਨੂੰ {ratePercent}% ਮੁਨਾਫ਼ਾ ਅਤੇ ਦੂਜੀ 'ਤੇ {ratePercent}% ਘਾਟਾ ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਕੁੱਲ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-084": {
      "contextFamily": "pa:PNL-CP-003:84:ਨੁਕਸਾਨੀ ਮਾਲ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ਦੋ ਇਲੈਕਟ੍ਰਾਨਿਕ ਵਸਤਾਂ ਇੱਕੋ ਰਕਮ ਵਿੱਚ ਵੇਚਦਾ ਹੈ। ਪਹਿਲੀ 'ਤੇ ਉਸ ਨੂੰ {knownRatePercent}% {knownDirection} ਹੁੰਦਾ ਹੈ। ਦੂਜੀ 'ਤੇ {unknownDirection} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਤਾਂ ਜੋ ਦੋਵੇਂ ਵਿਕਰੀਆਂ ਮਿਲਾ ਕੇ ਕੁੱਲ {targetRatePercent}% {targetDirection} ਹੋਵੇ।"
        }
      ],
      "prompt": "ਦੂਜੀ ਵਸਤ 'ਤੇ ਲੋੜੀਂਦਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-085": {
      "contextFamily": "pa:PNL-CP-003:85:ਗੋਦਾਮ ਸਟਾਕ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ਦੇ ਪੂਰੇ ਮਾਲ ਦਾ ਕੁੱਲ ਖਰੀਦ ਮੁੱਲ ₹{totalCostPrice} ਹੈ।"
        }
      ],
      "prompt": "ਜੇ ਪੂਰਾ ਮਾਲ ਵੇਚਣ 'ਤੇ ਉਸ ਨੂੰ {ratePercent}% {direction} ਹੋਵੇ, ਤਾਂ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਕਿੰਨਾ ਹੋਵੇਗਾ?"
    },
    "PNL-QL-086": {
      "contextFamily": "pa:PNL-CP-003:86:ਇਨਵੈਂਟਰੀ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ਆਪਣਾ ਪੂਰਾ ਮਾਲ ਕੁੱਲ ₹{totalSellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ {ratePercent}% {direction} ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਮਾਲ ਦਾ ਕੁੱਲ ਖਰੀਦ ਮੁੱਲ ਕਿੰਨਾ ਸੀ?"
    },
    "PNL-QL-087": {
      "contextFamily": "pa:PNL-CP-003:87:ਥੋਕ ਮਾਲ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ਦੇ ਮਾਲ ਦੀ ਕੁੱਲ ਲਾਗਤ ₹{totalCostPrice} ਹੈ ਅਤੇ ਉਸ ਨੂੰ ਉਸ ਲਾਗਤ ਦਾ {recoveredFraction} ਹਿੱਸਾ ਵਸੂਲ ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-088": {
      "contextFamily": "pa:PNL-CP-003:88:ਸਟਾਕ ਨਿਪਟਾਰਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਆਪਣਾ ਮਾਲ ਸਮੂਹਾਂ ਵਿੱਚ ਦਰਜ ਕਰਦਾ ਹੈ। ਹਰ ਸਮੂਹ ਦੀ ਮਾਤਰਾ, ਪ੍ਰਤੀ ਇਕਾਈ ਖਰੀਦ ਮੁੱਲ ਅਤੇ ਵਿਕਰੀ ਦਾ ਢੰਗ ਹੇਠਾਂ ਦਿੱਤਾ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਸਮੂਹ ਅਨੁਸਾਰ ਮਾਲ",
          "columns": [
            "ਸਮੂਹ",
            "ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ",
            "ਵਿਕਰੀ ਦਾ ਵੇਰਵਾ"
          ],
          "rowSource": "inventoryTable"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-089": {
      "contextFamily": "pa:PNL-CP-003:89:ਨੁਕਸਾਨੀ ਮਾਲ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "caselet",
          "title": "ਮਾਲ ਦੀ ਨਿਕਾਸੀ",
          "paragraphSource": "caseletData"
        }
      ],
      "prompt": "ਵਪਾਰੀ ਦਾ ਪੂਰੇ ਮਾਲ 'ਤੇ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-090": {
      "contextFamily": "pa:PNL-CP-003:90:ਗੋਦਾਮ ਸਟਾਕ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦੋ ਵਸਤਾਂ ਇੱਕੋ ਮੁੱਲ 'ਤੇ ਵੇਚਦਾ ਹੈ, ਇੱਕ 'ਤੇ {ratePercent}% ਮੁਨਾਫ਼ਾ ਅਤੇ ਦੂਜੀ 'ਤੇ {ratePercent}% ਘਾਟਾ।"
        },
        {
          "type": "statements",
          "lead": "ਹੇਠਾਂ ਦਿੱਤੇ ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ:",
          "statements": [
            "ਬਰਾਬਰ ਮੁਨਾਫ਼ਾ ਅਤੇ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਇੱਕ-ਦੂਜੇ ਨੂੰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਰੱਦ ਕਰ ਦਿੰਦੇ ਹਨ।",
            "ਦੋਵਾਂ ਵਸਤਾਂ ਦੇ ਖਰੀਦ ਮੁੱਲ ਵੱਖਰੇ ਹੋਣ ਕਾਰਨ ਕੁੱਲ ਮਿਲਾ ਕੇ ਘਾਟਾ ਹੁੰਦਾ ਹੈ।"
          ]
        }
      ],
      "prompt": "ਕੁੱਲ ਨਤੀਜੇ ਬਾਰੇ ਸਹੀ ਕਥਨ ਚੁਣੋ।"
    },
    "PNL-QL-091": {
      "contextFamily": "pa:PNL-CP-003:91:ਇਨਵੈਂਟਰੀ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ਆਪਣੇ ਮਾਲ ਦਾ ਕੁਝ ਹਿੱਸਾ ਹੇਠਾਂ ਦਿਖਾਏ ਅਨੁਸਾਰ ਵੇਚਦਾ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਮਾਲ ਦਾ ਵਿਕਿਆ ਹੋਇਆ ਹਿੱਸਾ",
          "columns": [
            "ਸਮੂਹ",
            "ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ",
            "ਵਿਕਰੀ ਦਾ ਵੇਰਵਾ"
          ],
          "rowSource": "knownGroups"
        },
        {
          "type": "paragraph",
          "content": "ਬਾਕੀ {unknownQuantity} ਇਕਾਈਆਂ ਦੀ ਲਾਗਤ ₹{unknownUnitCostPrice} ਪ੍ਰਤੀ ਇਕਾਈ ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ 'ਤੇ x% {unknownDirection} ਹੁੰਦਾ ਹੈ।"
        },
        {
          "type": "equation",
          "latex": "C_2={unknownQuantity}\\times {unknownUnitCostPrice}"
        }
      ],
      "prompt": "ਜੇ ਪੂਰੇ ਮਾਲ 'ਤੇ ਕੁੱਲ ਨਤੀਜਾ {targetRatePercent}% {targetDirection} ਹੋਵੇ, ਤਾਂ x ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-092": {
      "contextFamily": "pa:PNL-CP-003:92:ਥੋਕ ਮਾਲ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਮਾਲ ਦਾ ਇੱਕ ਹਿੱਸਾ ਪਹਿਲਾਂ ਹੀ ਵੇਚਿਆ ਜਾ ਚੁੱਕਾ ਹੈ।"
        },
        {
          "type": "data_sufficiency",
          "question": "ਕੀ ਦਿੱਤੇ ਕਥਨਾਂ ਤੋਂ ਪੂਰੇ ਮਾਲ 'ਤੇ ਕੁੱਲ ਨਤੀਜਾ {targetRatePercent}% {targetDirection} ਰੱਖਣ ਲਈ ਬਾਕੀ ਮਾਲ ਦਾ ਪ੍ਰਤੀ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ਪੱਕੇ ਤੌਰ 'ਤੇ ਕੱਢਿਆ ਜਾ ਸਕਦਾ ਹੈ?",
          "statements": [
            "{statementOne}",
            "{statementTwo}"
          ],
          "answerScheme": "STANDARD_TWO_STATEMENT"
        }
      ],
      "prompt": "ਜਾਂਚੋ ਕਿ ਕਿਹੜਾ ਕਥਨ ਇਕੱਲਾ, ਜਾਂ ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ ਕਾਫ਼ੀ ਹਨ।"
    },
    "PNL-QL-093": {
      "contextFamily": "pa:PNL-CP-003:93:ਸਟਾਕ ਨਿਪਟਾਰਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਥੋਕ ਵਪਾਰੀ ਮਾਲ ਦੀਆਂ ਦੋ ਖੇਪਾਂ ਹੇਠਾਂ ਦਿਖਾਏ ਅਨੁਸਾਰ ਖਰੀਦਦਾ ਅਤੇ ਵੇਚਦਾ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਹਰ ਖੇਪ ਦੀ ਖਰੀਦ ਅਤੇ ਵਿਕਰੀ",
          "columns": [
            "ਲਾਟ",
            "ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ",
            "ਵਿਕਰੀ ਦਾ ਵੇਰਵਾ"
          ],
          "rowSource": "lots"
        }
      ],
      "prompt": "ਉਸ ਦੇ ਕੁੱਲ ਮੁਨਾਫ਼ੇ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-094": {
      "contextFamily": "pa:PNL-CP-003:94:ਨੁਕਸਾਨੀ ਮਾਲ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਖਾਣ-ਪੀਣ ਵੰਡਕਾਰ ₹{unitCostPrice} ਪ੍ਰਤੀ ਪੈਕ ਦੇ ਹਿਸਾਬ ਨਾਲ {totalQuantity} ਨਮਕੀਨ ਦੇ ਪੈਕ ਖਰੀਦਦਾ ਹੈ। {goodQuantity} ਪੈਕ ₹{goodUnitSellingPrice} ਪ੍ਰਤੀ ਪੈਕ ਵਿਕ ਜਾਂਦੇ ਹਨ, ਪਰ {spoiledQuantity} ਪੈਕ ਆਮ ਤੌਰ 'ਤੇ ਨਹੀਂ ਵਿਕਦੇ।"
        }
      ],
      "prompt": "ਘਾਟੇ ਤੋਂ ਬਚਣ ਲਈ ਉਸ ਨੂੰ ਹਰ ਖਰਾਬ ਪੈਕ ਤੋਂ ਘੱਟੋ-ਘੱਟ ਕਿੰਨੀ ਰਕਮ ਵਸੂਲਣੀ ਪਵੇਗੀ?"
    },
    "PNL-QL-095": {
      "contextFamily": "pa:PNL-CP-004:95:ਸਪਲਾਈ ਲੜੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਕੱਪੜਾ ਥੋਕ ਵਿਕਰੇਤਾ ਕੱਪੜੇ ਦੀ ਇੱਕ ਖੇਪ ₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ਵਿਤਰਕ ਨੂੰ ਵੇਚਦਾ ਹੈ, ਇਸ ਵਿਕਰੀ 'ਤੇ {firstRatePercent}% {firstDirection} ਹੁੰਦਾ ਹੈ। ਵਿਤਰਕ ਇਹੀ ਖੇਪ ਪਰਚੂਨ ਵਿਕਰੇਤਾ ਨੂੰ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ 'ਤੇ {secondRatePercent}% {secondDirection} ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪਰਚੂਨ ਵਿਕਰੇਤਾ ਕਿੰਨਾ ਮੁੱਲ ਅਦਾ ਕਰਦਾ ਹੈ?"
    },
    "PNL-QL-096": {
      "contextFamily": "pa:PNL-CP-004:96:ਵੰਡਕਾਰ ਲੈਣ-ਦੇਣ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਇਲੈਕਟ੍ਰਾਨਿਕਸ ਆਯਾਤਕ ₹{initialCostPrice} ਵਿੱਚ ਸਾਮਾਨ ਦੀ ਇੱਕ ਖੇਪ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਇਸ ਨੂੰ ਰਾਸ਼ਟਰੀ ਵਿਤਰਕ ਨੂੰ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ 'ਤੇ {firstRatePercent}% {firstDirection} ਹੁੰਦਾ ਹੈ; ਵਿਤਰਕ ਇਸ ਨੂੰ ਸ਼ਹਿਰ ਦੇ ਥੋਕ ਵਿਕਰੇਤਾ ਨੂੰ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ 'ਤੇ {secondRatePercent}% {secondDirection} ਹੁੰਦਾ ਹੈ; ਥੋਕ ਵਿਕਰੇਤਾ ਇਸ ਨੂੰ ਪਰਚੂਨ ਵਿਕਰੇਤਾ ਨੂੰ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ 'ਤੇ {thirdRatePercent}% {thirdDirection} ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪਰਚੂਨ ਵਿਕਰੇਤਾ ਕਿੰਨਾ ਮੁੱਲ ਅਦਾ ਕਰਦਾ ਹੈ?"
    },
    "PNL-QL-097": {
      "contextFamily": "pa:PNL-CP-004:97:ਬਹੁ-ਪੜਾਅ ਮੁੜ-ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਪ੍ਰਕਾਸ਼ਕ ਕਿਤਾਬਾਂ ਦੀ ਇੱਕ ਖੇਪ ਵਿਤਰਕ ਨੂੰ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ 'ਤੇ {firstRatePercent}% {firstDirection} ਹੁੰਦਾ ਹੈ। ਵਿਤਰਕ ਇਹ ਖੇਪ ਕਿਤਾਬ-ਵਿਕਰੇਤਾ ਨੂੰ ਵੇਚਦਾ ਹੈ ਅਤੇ ਉਸ 'ਤੇ {secondRatePercent}% {secondDirection} ਹੁੰਦਾ ਹੈ। ਕਿਤਾਬ-ਵਿਕਰੇਤਾ ₹{finalSellingPrice} ਅਦਾ ਕਰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਕਾਸ਼ਕ ਦੀ ਉਸ ਖੇਪ 'ਤੇ ਮੂਲ ਲਾਗਤ ਕਿੰਨੀ ਸੀ?"
    },
    "PNL-QL-098": {
      "contextFamily": "pa:PNL-CP-004:98:ਵਪਾਰੀ ਲੜੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਪੁਰਾਣੀ ਗੱਡੀ ਤਿੰਨ ਲਗਾਤਾਰ ਵਿਕਰੀਆਂ ਵਿੱਚ ਹੱਥ ਬਦਲਦੀ ਹੈ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} ਅਤੇ {thirdRatePercent}% {thirdDirection} ਹੁੰਦਾ ਹੈ। ਆਖ਼ਰੀ ਖਰੀਦਦਾਰ ₹{finalSellingPrice} ਅਦਾ ਕਰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪਹਿਲੇ ਮਾਲਕ ਦਾ ਮੂਲ ਖਰੀਦ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-099": {
      "contextFamily": "pa:PNL-CP-004:99:ਕਮਿਸ਼ਨ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਖੇਤੀ ਉਪਕਰਣ ₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਫਿਰ ਇਨ੍ਹਾਂ ਮੁੜ-ਵਿਕਰੀ ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ: {stages}।"
        }
      ],
      "prompt": "ਲੈਣ-ਦੇਣ {afterStage} ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਇਸ ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-100": {
      "contextFamily": "pa:PNL-CP-004:100:ਸਪਲਾਈ ਲੜੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਫ਼ਰਨੀਚਰ ਸੈੱਟ ਕਈ ਵਾਰ ਵਿਕਦਾ ਹੈ ਅਤੇ ਉਸ ਦੇ ਪੜਾਅ ਇਹ ਹਨ: {stages}।"
        }
      ],
      "prompt": "ਪਹਿਲੀ ਖਰੀਦ ਤੋਂ ਅੰਤਿਮ ਵਿਕਰੀ ਤੱਕ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-101": {
      "contextFamily": "pa:PNL-CP-004:101:ਵੰਡਕਾਰ ਲੈਣ-ਦੇਣ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਦਵਾਈਆਂ ਦੀ ਇੱਕ ਖੇਪ ਨਿਰਮਾਤਾ, ਵਿਤਰਕ ਅਤੇ ਸਟਾਕਿਸਟ ਕ੍ਰਮਵਾਰ ਵੇਚਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ {firstRatePercent}% {firstDirection}, {secondRatePercent}% {secondDirection} ਅਤੇ {thirdRatePercent}% {thirdDirection} ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਨਿਰਮਾਤਾ ਦੀ ਮੂਲ ਲਾਗਤ ਦੇ ਮੁਕਾਬਲੇ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-102": {
      "contextFamily": "pa:PNL-CP-004:102:ਬਹੁ-ਪੜਾਅ ਮੁੜ-ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਉਦਯੋਗਿਕ ਪੰਪ ₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦਿਆ ਗਿਆ ਅਤੇ ਅੰਤ ਵਿੱਚ ਗਾਹਕ ਨੂੰ ₹{finalSellingPrice} ਵਿੱਚ ਮਿਲਿਆ। ਜਾਣੇ ਮੁੜ-ਵਿਕਰੀ ਪੜਾਅ: {knownStages}; ਛੁੱਟਿਆ ਹੋਇਆ ਪੜਾਅ ਇੱਕ {missingDirection} ਹੈ।"
        }
      ],
      "prompt": "ਛੁੱਟੇ ਪੜਾਅ ਦਾ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-103": {
      "contextFamily": "pa:PNL-CP-004:103:ਵਪਾਰੀ ਲੜੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਟਾਈਲਾਂ ਦੀ ਇੱਕ ਖੇਪ ₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦੀ ਗਈ ਅਤੇ ਅੰਤ ਵਿੱਚ ₹{finalSellingPrice} ਵਿੱਚ ਵਿਕੀ। ਜਾਣੇ ਪੜਾਅ: {knownStages}; ਛੁੱਟਿਆ ਹੋਇਆ ਪੜਾਅ ਇੱਕ {missingDirection} ਹੈ।"
        }
      ],
      "prompt": "ਛੁੱਟੇ ਪੜਾਅ ਦਾ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-104": {
      "contextFamily": "pa:PNL-CP-004:104:ਕਮਿਸ਼ਨ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{initialCostPrice} ਲਾਗਤ ਵਾਲਾ ਖੇਡ-ਸਾਮਾਨ ਦਾ ਇੱਕ ਬੈਚ {stageCount} ਲਗਾਤਾਰ ਡੀਲਰਾਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ, ਅਤੇ ਹਰ ਵਾਰ {ratePercent}% {direction} ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਅੰਤਿਮ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-105": {
      "contextFamily": "pa:PNL-CP-004:105:ਸਪਲਾਈ ਲੜੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦੀ ਮੋਬਾਈਲ ਫ਼ੋਨਾਂ ਦੀ ਖੇਪ ਇਨ੍ਹਾਂ ਲੈਣ-ਦੇਣਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ: {stages}।"
        }
      ],
      "prompt": "ਲੈਣ-ਦੇਣ {selectedStage} ਵਿੱਚ ਹੋਇਆ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ (ਰੁਪਇਆਂ ਵਿੱਚ) ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-106": {
      "contextFamily": "pa:PNL-CP-004:106:ਵੰਡਕਾਰ ਲੈਣ-ਦੇਣ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦੇ ਅਨਾਜ ਦਾ ਇੱਕ ਲਾਟ ਇਨ੍ਹਾਂ ਵਪਾਰਕ ਪੜਾਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ: {stages}।"
        }
      ],
      "prompt": "ਕਿਸ ਲੈਣ-ਦੇਣ ਵਿੱਚ ਮੁਨਾਫ਼ੇ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਸਭ ਤੋਂ ਵੱਧ ਹੈ?"
    },
    "PNL-QL-107": {
      "contextFamily": "pa:PNL-CP-004:107:ਬਹੁ-ਪੜਾਅ ਮੁੜ-ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਰਕਸ਼ਾਪ ਪੁਰਾਣਾ ਜਨਰੇਟਰ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਦੀ ਹੈ ਅਤੇ ਵੇਚਣ ਤੋਂ ਪਹਿਲਾਂ ਮੁਰੰਮਤ 'ਤੇ ₹{buyerExpense} ਖਰਚ ਕਰਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ ਨਤੀਜਾ {ratePercent}% {direction} ਰੱਖਣ ਲਈ ਇਸ ਨੂੰ ਕਿਸ ਮੁੱਲ 'ਤੇ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-108": {
      "contextFamily": "pa:PNL-CP-004:108:ਵਪਾਰੀ ਲੜੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਕਲਾ-ਵਿਕਰੇਤਾ ਇੱਕ ਪੇਂਟਿੰਗ ₹{grossSellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ। ਨਿਲਾਮੀ ਘਰ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {commissionPercent}% ਕਮਿਸ਼ਨ ਕੱਟ ਲੈਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਵਿਕਰੇਤਾ ਨੂੰ ਕਿੰਨੀ ਸ਼ੁੱਧ ਰਕਮ ਮਿਲਦੀ ਹੈ?"
    },
    "PNL-QL-109": {
      "contextFamily": "pa:PNL-CP-004:109:ਕਮਿਸ਼ਨ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਮਕਾਨ-ਮਾਲਕ ਨੂੰ ਦਲਾਲ ਵੱਲੋਂ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {commissionPercent}% ਕਮਿਸ਼ਨ ਕੱਟਣ ਤੋਂ ਬਾਅਦ ₹{requiredNetReceipt} ਮਿਲਣੇ ਚਾਹੀਦੇ ਹਨ।"
        }
      ],
      "prompt": "ਉਸ ਨੂੰ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਕਿੰਨਾ ਦੱਸਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-110": {
      "contextFamily": "pa:PNL-CP-004:110:ਸਪਲਾਈ ਲੜੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਮਸ਼ੀਨਰੀ ਵਪਾਰੀ ਇੱਕ ਮਸ਼ੀਨ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ, ਉਸ ਨੂੰ ਵਿਕਰੀ ਲਈ ਤਿਆਰ ਕਰਨ 'ਤੇ ₹{buyerExpense} ਖਰਚ ਕਰਦਾ ਹੈ ਅਤੇ ₹{grossSellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ। ਏਜੰਟ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {commissionPercent}% ਰੱਖ ਲੈਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਵਪਾਰੀ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-111": {
      "contextFamily": "pa:PNL-CP-004:111:ਵੰਡਕਾਰ ਲੈਣ-ਦੇਣ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦਿਆ ਘਰੇਲੂ ਉਪਕਰਣਾਂ ਦਾ ਇੱਕ ਲਾਟ ਇਨ੍ਹਾਂ ਲਗਾਤਾਰ ਤਬਾਦਲਿਆਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ: {stages}।"
        }
      ],
      "prompt": "ਹਰ ਵਪਾਰੀ ਨੂੰ ਹੋਇਆ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ (ਰੁਪਇਆਂ ਵਿੱਚ) ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-112": {
      "contextFamily": "pa:PNL-CP-004:112:ਬਹੁ-ਪੜਾਅ ਮੁੜ-ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਹੱਥ-ਕਲਾ ਦੀ ਇੱਕ ਖੇਪ ਇਨ੍ਹਾਂ ਪੜਾਵਾਂ ਵਿੱਚ ਹੱਥ ਬਦਲਦੀ ਹੈ: {stages}।"
        }
      ],
      "prompt": "ਕਾਰੀਗਰ ਦੀ ਮੂਲ ਲਾਗਤ ਨਾਲ ਨਿਰਯਾਤ ਖਰੀਦਦਾਰ ਦੇ ਅੰਤਿਮ ਮੁੱਲ ਦੀ ਤੁਲਨਾ ਕਰ ਕੇ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-113": {
      "contextFamily": "pa:PNL-CP-004:113:ਵਪਾਰੀ ਲੜੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਲੈਪਟਾਪ ਇਨ੍ਹਾਂ ਮੁਨਾਫ਼ੇ-ਘਾਟੇ ਵਾਲੇ ਪੜਾਵਾਂ ਵਿੱਚ ਮੁੜ ਵਿਕਦਾ ਹੈ: {stages}। ਆਖ਼ਰੀ ਗਾਹਕ ₹{finalSellingPrice} ਅਦਾ ਕਰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪਹਿਲੇ ਵਿਕਰੇਤਾ ਦਾ ਮੂਲ ਖਰੀਦ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-114": {
      "contextFamily": "pa:PNL-CP-004:114:ਕਮਿਸ਼ਨ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦੀ ਉਸਾਰੀ-ਸਮੱਗਰੀ ਦੀ ਇੱਕ ਖੇਪ ਇਨ੍ਹਾਂ ਲੈਣ-ਦੇਣਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ: {stages}।"
        }
      ],
      "prompt": "ਲੈਣ-ਦੇਣ {firstStageNumber} ਅਤੇ ਲੈਣ-ਦੇਣ {secondStageNumber} ਤੋਂ ਬਾਅਦ ਦੇ ਮੁੱਲਾਂ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-115": {
      "contextFamily": "pa:PNL-CP-004:115:ਸਪਲਾਈ ਲੜੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਪਰਚੂਨ ਖੇਪ ₹{initialCostPrice} ਵਿੱਚ ਖਰੀਦੀ ਗਈ। ਇਸ ਦੇ ਲਗਾਤਾਰ ਤਬਾਦਲੇ ਹੇਠਾਂ ਸਾਰਣੀ ਵਿੱਚ ਦਿੱਤੇ ਹਨ।"
        },
        {
          "type": "table",
          "caption": "ਤਬਾਦਲਿਆਂ ਦੀ ਸੂਚੀ",
          "columns": [
            "ਤਬਾਦਲਾ",
            "ਮੁਨਾਫ਼ਾ/ਘਾਟੇ ਦੀ ਦਰ"
          ],
          "rowSource": "transactionTable"
        }
      ],
      "prompt": "ਸਾਰਣੀ ਦੇ ਆਧਾਰ 'ਤੇ ਅੰਤਿਮ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-116": {
      "contextFamily": "pa:PNL-CP-004:116:ਵੰਡਕਾਰ ਲੈਣ-ਦੇਣ",
      "blocks": [
        {
          "type": "caselet",
          "title": "ਵੰਡ ਦਾ ਕੇਸਲੈਟ",
          "paragraphSource": "caseletData"
        },
        {
          "type": "paragraph",
          "content": "ਖੇਪ ਦੀ ਸ਼ੁਰੂਆਤ ₹{initialCostPrice} ਤੋਂ ਹੁੰਦੀ ਹੈ ਅਤੇ ਪੜਾਅ ਇਹ ਹਨ: {stages}।"
        }
      ],
      "prompt": "ਲੈਣ-ਦੇਣ {selectedStage} ਵਿੱਚ ਹੋਇਆ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ (ਰੁਪਇਆਂ ਵਿੱਚ) ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-117": {
      "contextFamily": "pa:PNL-CP-004:117:ਬਹੁ-ਪੜਾਅ ਮੁੜ-ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਉਤਪਾਦ ਇਨ੍ਹਾਂ ਪੜਾਵਾਂ ਵਿੱਚ ਕ੍ਰਮਵਾਰ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ: {stages}।"
        },
        {
          "type": "statements",
          "lead": "ਪੂਰੀ ਲੜੀ ਬਾਰੇ ਹੇਠਾਂ ਦਿੱਤੇ ਨਤੀਜਿਆਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ:",
          "statements": [
            "ਕੁੱਲ ਨਤੀਜਾ ਕੱਢਣ ਲਈ ਚਿੰਨ੍ਹ ਸਮੇਤ ਪ੍ਰਤੀਸ਼ਤਾਂ ਨੂੰ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ।",
            "ਸੰਯੁਕਤ ਗੁਣਕ ਦੀ ਤੁਲਨਾ 1 ਨਾਲ ਕਰਨੀ ਪੈਂਦੀ ਹੈ।",
            "ਆਖ਼ਰੀ ਵਪਾਰੀ ਦੀ ਦਰ ਇਕੱਲੀ ਕੁੱਲ ਨਤੀਜਾ ਤੈਅ ਕਰਦੀ ਹੈ।"
          ]
        }
      ],
      "prompt": "ਸਹੀ ਕਥਨ ਚੁਣੋ।"
    },
    "PNL-QL-118": {
      "contextFamily": "pa:PNL-CP-004:118:ਵਪਾਰੀ ਲੜੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਖੇਪ ਦੋ ਵਾਰ ਮੁੜ ਵਿਕਦੀ ਹੈ। ਸ਼ੁਰੂ ਵਿੱਚ ਉਸ ਦਾ ਮੁੱਲ {initialPriceExpression} ਅਤੇ ਅੰਤ ਵਿੱਚ {finalPriceExpression} ਹੈ (x ਰੁਪਇਆਂ ਦੀ ਕੋਈ ਧਨਾਤਮਕ ਸੰਖਿਆ ਹੈ)। ਪਹਿਲੀ ਵਿਕਰੀ 'ਤੇ {knownStageExpression} ਹੁੰਦਾ ਹੈ, ਅਤੇ ਦੂਜੀ ਵਿਕਰੀ 'ਤੇ ਅਣਜਾਣ ਦਰ ਨਾਲ {missingDirection} ਹੁੰਦਾ ਹੈ।"
        },
        {
          "type": "equation",
          "latex": "P_f=P_0\\,m_{known}\\,m_{missing}"
        }
      ],
      "prompt": "ਛੁੱਟਿਆ ਹੋਇਆ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-119": {
      "contextFamily": "pa:PNL-CP-004:119:ਕਮਿਸ਼ਨ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "data_sufficiency",
          "question": "ਕੀ ਲਗਾਤਾਰ ਮੁੜ-ਵਿਕਰੀ ਵਿੱਚੋਂ ਲੰਘੀ ਵਸਤ ਦਾ ਮੂਲ ਖਰੀਦ ਮੁੱਲ ਪੱਕੇ ਤੌਰ 'ਤੇ ਪਤਾ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ?",
          "statements": [
            "{statementOne}",
            "{statementTwo}"
          ],
          "answerScheme": "STANDARD_TWO_STATEMENT"
        }
      ],
      "prompt": "ਦੱਸੋ ਕਿ ਕੋਈ ਇੱਕ ਕਥਨ ਇਕੱਲਾ ਜਾਂ ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ ਕਾਫ਼ੀ ਹਨ।"
    },
    "PNL-QL-120": {
      "contextFamily": "pa:PNL-CP-004:120:ਸਪਲਾਈ ਲੜੀ",
      "blocks": [
        {
          "type": "caselet",
          "title": "ਏਜੰਟ ਰਾਹੀਂ ਮੁੜ-ਵਿਕਰੀ",
          "paragraphs": [
            "ਇੱਕ ਵਪਾਰੀ ਇੱਕ ਖ਼ਾਸ ਮਸ਼ੀਨ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ਵਿਕਰੀ ਲਈ ਤਿਆਰ ਕਰਨ 'ਤੇ ₹{buyerExpense} ਖਰਚ ਕਰਦਾ ਹੈ।",
            "ਮਸ਼ੀਨ ₹{grossSellingPrice} ਵਿੱਚ ਇੱਕ ਏਜੰਟ ਰਾਹੀਂ ਵਿਕਦੀ ਹੈ, ਜੋ ਕੁੱਲ ਮੁੱਲ ਦਾ {commissionPercent}% ਫ਼ੀਸ ਲੈਂਦਾ ਹੈ।"
          ]
        }
      ],
      "prompt": "ਪੂਰੇ ਲੈਣ-ਦੇਣ 'ਤੇ ਵਪਾਰੀ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-121": {
      "contextFamily": "pa:PNL-CP-005:121:ਰਿਟੇਲ ਮਾਪ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਅਨਾਜ ਵਪਾਰੀ ਕਹਿੰਦਾ ਹੈ ਕਿ ਉਹ ਕਣਕ ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਵੇਚਦਾ ਹੈ ਅਤੇ {trueQuantity} ਕਿਲੋ ਦੇ ₹{costPricePerTrueQuantity} ਲੈਂਦਾ ਹੈ, ਪਰ ਉਸ ਦੇ ਝੂਠੇ ਵੱਟੇ ਨਾਲ ਉਸ ਰਕਮ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਕਣਕ ਮਿਲਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-122": {
      "contextFamily": "pa:PNL-CP-005:122:ਘੱਟ ਤੋਲ ਵਪਾਰ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਚੌਲ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਦੇ ਭਾਅ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਗਾਹਕ ਤੋਂ {trueQuantity} ਕਿਲੋ ਦੇ ਨਾਮ 'ਤੇ ₹{quotedSellingPricePerNominalQuantity} ਲੈਂਦਾ ਹੈ, ਪਰ ਅਸਲ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਰੁਪਇਆਂ ਵਿੱਚ ਅਤੇ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-123": {
      "contextFamily": "pa:PNL-CP-005:123:ਮਾਤਰਾ-ਆਧਾਰਿਤ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਫਲ ਵਿਕਰੇਤਾ ਕੇਲੇ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਦੇ ਭਾਅ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ 'ਤੇ {declaredRatePercent}% {declaredDirection} ਦਾ ਦਾਅਵਾ ਕਰਦਾ ਹੈ, ਪਰ ਜਿੰਨੇ {trueQuantity} ਕਿਲੋ ਦਾ ਮੁੱਲ ਲੈਂਦਾ ਹੈ ਉਸ ਦੇ ਬਦਲੇ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-124": {
      "contextFamily": "pa:PNL-CP-005:124:ਖਪਤਕਾਰ ਕੀਮਤ ਪ੍ਰਭਾਵ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁੱਧ ਵਿਕਰੇਤਾ ਦੁੱਧ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਲੀਟਰ ਦੇ ਭਾਅ ਖਰੀਦਦਾ ਹੈ। ਉਹ {declaredRatePercent}% {declaredDirection} ਦੱਸਦਾ ਹੈ, ਪਰ ਜਿੰਨੇ {trueQuantity} ਲੀਟਰ ਦਾ ਬਿੱਲ ਬਣਾਉਂਦਾ ਹੈ ਉਸ ਦੇ ਬਦਲੇ ਸਿਰਫ਼ {deliveredQuantity} ਲੀਟਰ ਮਿਣ ਕੇ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-125": {
      "contextFamily": "pa:PNL-CP-005:125:ਮੰਡੀ ਮਾਪ-ਤੋਲ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ ਖਾਦ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਦੇ ਭਾਅ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਹਰ ਬੋਰੀ ਦਾ ਬਿੱਲ ₹{quotedSellingPricePerNominalQuantity} ਬਣਾਉਂਦਾ ਹੈ, ਜਦਕਿ ਬੋਰੀ ਵਿੱਚ {trueQuantity} ਕਿਲੋ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਅਸਲ {targetRatePercent}% {targetDirection} ਪਾਉਣ ਲਈ ਹਰ ਬੋਰੀ ਵਿੱਚ ਅਸਲ ਵਿੱਚ ਕਿੰਨੇ ਕਿਲੋ ਖਾਦ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ?"
    },
    "PNL-QL-126": {
      "contextFamily": "pa:PNL-CP-005:126:ਰਿਟੇਲ ਮਾਪ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਹਾਰਡਵੇਅਰ ਦੁਕਾਨ ਪੇਚ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਨਗ ਦੇ ਭਾਅ ਖਰੀਦਦੀ ਹੈ। ਹਰ ਪੈਕਟ {trueQuantity} ਨਗ ਦਾ ਦੱਸ ਕੇ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ, ਪਰ ਉਸ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਨਗ ਹੁੰਦੇ ਹਨ।"
        }
      ],
      "prompt": "ਅਸਲ {targetRatePercent}% {targetDirection} ਪਾਉਣ ਲਈ ਹਰ ਪੈਕਟ ਕਿਸ ਮੁੱਲ 'ਤੇ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-127": {
      "contextFamily": "pa:PNL-CP-005:127:ਘੱਟ ਤੋਲ ਵਪਾਰ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਖੰਡ ਵਪਾਰੀ {nominalQuantity} ਕਿਲੋ ਦੇ ₹{purchasePricePerNominalQuantity} ਦਿੰਦਾ ਹੈ, ਪਰ ਉਸ ਨੂੰ ਅਸਲ ਵਿੱਚ {receivedQuantity} ਕਿਲੋ ਮਿਲਦੀ ਹੈ। ਫਿਰ ਉਹ ਇਸ ਨੂੰ {nominalQuantity} ਕਿਲੋ ਦੇ ਲਾਟ ਬਣਾ ਕੇ ₹{sellingPricePerNominalQuantity} ਪ੍ਰਤੀ ਲਾਟ ਵੇਚਦਾ ਹੈ, ਪਰ ਹਰ ਲਾਟ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-128": {
      "contextFamily": "pa:PNL-CP-005:128:ਮਾਤਰਾ-ਆਧਾਰਿਤ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ {nominalQuantity} ਲੀਟਰ ਦੁੱਧ ਦੇ ₹{purchasePricePerNominalQuantity} ਦਿੰਦਾ ਹੈ, ਪਰ ਉਸ ਨੂੰ {receivedQuantity} ਲੀਟਰ ਮਿਲਦਾ ਹੈ। ਉਹ ਇਸ ਨੂੰ {nominalQuantity} ਲੀਟਰ ਦੇ ਲਾਟ ਵਿੱਚ ₹{sellingPricePerNominalQuantity} ਪ੍ਰਤੀ ਲਾਟ ਵੇਚਦਾ ਹੈ, ਪਰ ਹਰ ਲਾਟ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਲੀਟਰ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-129": {
      "contextFamily": "pa:PNL-CP-005:129:ਖਪਤਕਾਰ ਕੀਮਤ ਪ੍ਰਭਾਵ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਆਟਾ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਦੇ ਭਾਅ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਉਸ 'ਤੇ ਲਾਗਤ ਤੋਂ {markupPercent}% ਵੱਧ ਮੁੱਲ ਅੰਕਿਤ ਕਰਦਾ ਹੈ ਅਤੇ {discountPercent}% ਛੋਟ ਦਿੰਦਾ ਹੈ, ਪਰ ਜਿੰਨੇ {trueQuantity} ਕਿਲੋ ਦਾ ਬਿੱਲ ਬਣਾਉਂਦਾ ਹੈ ਉਸ ਦੇ ਬਦਲੇ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-130": {
      "contextFamily": "pa:PNL-CP-005:130:ਮੰਡੀ ਮਾਪ-ਤੋਲ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ ਖੰਡ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਦੇ ਭਾਅ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਜਿੰਨੇ {trueQuantity} ਕਿਲੋ ਦਾ ਬਿੱਲ ਬਣਾਉਂਦਾ ਹੈ ਉਸ ਦੇ ਬਦਲੇ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ ਅਤੇ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ {discountPercent}% ਛੋਟ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਅਸਲ {targetRatePercent}% {targetDirection} ਪਾਉਣ ਲਈ ਉਸ ਨੂੰ ਖੰਡ 'ਤੇ ਲਾਗਤ ਤੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਮੁੱਲ ਅੰਕਿਤ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-131": {
      "contextFamily": "pa:PNL-CP-005:131:ਰਿਟੇਲ ਮਾਪ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਚੌਲ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਦੇ ਭਾਅ ਖਰੀਦ ਕੇ ਲਾਗਤ ਤੋਂ {markupPercent}% ਵੱਧ ਮੁੱਲ ਅੰਕਿਤ ਕਰਦਾ ਹੈ। ਉਹ ਜਿੰਨੇ {trueQuantity} ਕਿਲੋ ਦਾ ਬਿੱਲ ਬਣਾਉਂਦਾ ਹੈ ਉਸ ਦੇ ਬਦਲੇ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਅਸਲ {targetRatePercent}% {targetDirection} ਪਾਉਣ ਲਈ ਉਸ ਨੂੰ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ਕਿੰਨੀ ਛੋਟ ਦੇਣੀ ਚਾਹੀਦੀ ਹੈ?"
    },
    "PNL-QL-132": {
      "contextFamily": "pa:PNL-CP-005:132:ਘੱਟ ਤੋਲ ਵਪਾਰ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਸੀਮਿੰਟ ਵਿਕਰੇਤਾ ਸੀਮਿੰਟ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਦੇ ਭਾਅ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਭਾਅ ਵਿੱਚ {priceChangePercent}% ({priceDirection}) ਦਾ ਬਦਲਾਅ ਕਰਦਾ ਹੈ ਅਤੇ ਨਾਲ ਹੀ ਬਿੱਲ ਨਾਲੋਂ {shortQuantityPercent}% ਘੱਟ ਸੀਮਿੰਟ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-133": {
      "contextFamily": "pa:PNL-CP-005:133:ਮਾਤਰਾ-ਆਧਾਰਿਤ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ ਪਸ਼ੂ-ਚਾਰਾ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਦੇ ਭਾਅ ਖਰੀਦਦਾ ਹੈ। ਉਹ ਭਾਅ ਵਿੱਚ {priceChangePercent}% ({priceDirection}) ਦਾ ਬਦਲਾਅ ਕਰਦਾ ਹੈ ਅਤੇ ਬਿੱਲ ਨਾਲੋਂ {shortQuantityPercent}% ਘੱਟ ਚਾਰਾ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-134": {
      "contextFamily": "pa:PNL-CP-005:134:ਖਪਤਕਾਰ ਕੀਮਤ ਪ੍ਰਭਾਵ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਗਾਹਕ {trueQuantity} ਕਿਲੋ ਖੰਡ ਦਾ ਮੁੱਲ ਦਿੰਦਾ ਹੈ, ਪਰ ਉਸ ਨੂੰ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਮਿਲਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਵੱਲੋਂ ਅਸਲ ਵਿੱਚ ਅਦਾ ਕੀਤਾ ਪ੍ਰਤੀ ਕਿਲੋ ਮੁੱਲ ਉਚਿਤ ਮੁੱਲ ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?"
    },
    "PNL-QL-135": {
      "contextFamily": "pa:PNL-CP-005:135:ਮੰਡੀ ਮਾਪ-ਤੋਲ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ ਚੌਲ ਵੇਚ ਕੇ {declaredRatePercent}% {declaredDirection} ਦੱਸਦਾ ਹੈ। ਉਹ {trueQuantity} ਕਿਲੋ ਦਾ ਬਿੱਲ ਬਣਾਉਂਦਾ ਹੈ, ਪਰ ਚਾਹੁੰਦਾ ਹੈ ਕਿ ਉਸ ਦਾ ਅਸਲ ਨਤੀਜਾ {actualRatePercent}% {actualDirection} ਰਹੇ।"
        }
      ],
      "prompt": "ਹਰ {trueQuantity} ਕਿਲੋ ਦੇ ਬਿੱਲ 'ਤੇ ਉਸ ਨੂੰ ਅਸਲ ਵਿੱਚ ਕਿੰਨੇ ਕਿਲੋ ਚੌਲ ਦੇਣੇ ਚਾਹੀਦੇ ਹਨ?"
    },
    "PNL-QL-136": {
      "contextFamily": "pa:PNL-CP-005:136:ਰਿਟੇਲ ਮਾਪ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ {trueQuantity} ਕਿਲੋ ਕਣਕ ਦਾ ਬਿੱਲ ਬਣਾ ਕੇ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ ਅਤੇ ਇਸ ਤਰ੍ਹਾਂ ਅਸਲ {actualRatePercent}% {actualDirection} ਕਮਾਉਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਨੇ ਆਪਣੀ ਮੁੱਲ-ਸੂਚੀ 'ਤੇ ਕਿੰਨਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਐਲਾਨਿਆ ਸੀ?"
    },
    "PNL-QL-137": {
      "contextFamily": "pa:PNL-CP-005:137:ਘੱਟ ਤੋਲ ਵਪਾਰ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ {trueQuantity} ਕਿਲੋ ਚੌਲ ਦੇ ₹{quotedSellingPricePerNominalQuantity} ਲੈਂਦਾ ਹੈ, ਪਰ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ। ਇਸ ਤਰ੍ਹਾਂ ਉਸ ਨੂੰ ਅਸਲ {actualRatePercent}% {actualDirection} ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਅਸਲ ਖਰੀਦ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-138": {
      "contextFamily": "pa:PNL-CP-005:138:ਮਾਤਰਾ-ਆਧਾਰਿਤ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ {trueQuantity} ਕਿਲੋ ਆਟੇ ਦੇ ₹{quotedSellingPricePerNominalQuantity} ਲੈਂਦਾ ਹੈ, ਪਰ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ। ਇਸ ਵਿਕਰੀ 'ਤੇ ਉਸ ਦਾ ਅਸਲ {actualDirection} ₹{actualAmount} ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਅਸਲ ਖਰੀਦ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-139": {
      "contextFamily": "pa:PNL-CP-005:139:ਖਪਤਕਾਰ ਕੀਮਤ ਪ੍ਰਭਾਵ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦਾਲ ਵਪਾਰੀ ਇੱਕ ਲਾਟ ਦੇ ₹{purchasePricePerNominalQuantity} ਦਿੰਦਾ ਹੈ, ਪਰ ਉਸ ਨੂੰ 1000 ਕਿਲੋ ਦੀ ਥਾਂ {receivedQuantity} ਕਿਲੋ ਮਿਲਦੀ ਹੈ। ਉਹ 1000 ਕਿਲੋ ਦੇ ਹਰ ਲਾਟ ਨੂੰ ₹{sellingPricePerNominalQuantity} ਵਿੱਚ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਅਸਲ {targetRatePercent}% {targetDirection} ਪਾਉਣ ਲਈ ਉਸ ਨੂੰ ਹਰ ਲਾਟ ਵਿੱਚ ਕਿੰਨੇ ਕਿਲੋ ਦੇਣੇ ਚਾਹੀਦੇ ਹਨ?"
    },
    "PNL-QL-140": {
      "contextFamily": "pa:PNL-CP-005:140:ਮੰਡੀ ਮਾਪ-ਤੋਲ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਆਟਾ ਵਪਾਰੀ ਇੱਕ ਖਰੀਦ-ਲਾਟ ਦੇ ₹{purchasePricePerNominalQuantity} ਦਿੰਦਾ ਹੈ, ਜੋ 1000 ਕਿਲੋ ਦਾ ਮੰਨਿਆ ਗਿਆ ਹੈ। ਉਹ 1000 ਕਿਲੋ ਦੇ ਹਰ ਲਾਟ ਨੂੰ ₹{sellingPricePerNominalQuantity} ਵਿੱਚ ਵੇਚਦਾ ਹੈ, ਪਰ ਹਰ ਲਾਟ ਵਿੱਚ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਅਸਲ {targetRatePercent}% {targetDirection} ਪਾਉਣ ਲਈ ਖਰੀਦ-ਲਾਟ ਵਿੱਚ ਅਸਲ ਵਿੱਚ ਕਿੰਨੇ ਕਿਲੋ ਆਟਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-141": {
      "contextFamily": "pa:PNL-CP-005:141:ਰਿਟੇਲ ਮਾਪ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਗਾਹਕ ਤੋਂ {trueQuantity} ਕਿਲੋ ਖੰਡ ਦੇ ₹{quotedSellingPricePerNominalQuantity} ਲਏ ਜਾਂਦੇ ਹਨ, ਪਰ ਉਸ ਨੂੰ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਮਿਲਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਪੂਰੇ {trueQuantity} ਕਿਲੋ ਲਈ ਉਸ ਨੂੰ ਅਸਲ ਵਿੱਚ ਕਿੰਨਾ ਮੁੱਲ ਅਦਾ ਕਰਨਾ ਪੈਂਦਾ ਹੈ?"
    },
    "PNL-QL-142": {
      "contextFamily": "pa:PNL-CP-005:142:ਘੱਟ ਤੋਲ ਵਪਾਰ",
      "blocks": [
        {
          "type": "caselet",
          "title": "ਦੋ ਦੁਕਾਨਦਾਰਾਂ ਦੀਆਂ ਯੋਜਨਾਵਾਂ",
          "paragraphs": [
            "ਯੋਜਨਾ A: {firstScheme}",
            "ਯੋਜਨਾ B: {secondScheme}"
          ]
        }
      ],
      "prompt": "ਕਿਹੜੀ ਯੋਜਨਾ ਵਿੱਚ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ, ਅਤੇ ਦੋਵਾਂ ਦੇ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਕਿੰਨੇ ਅੰਕਾਂ ਦਾ ਅੰਤਰ ਹੈ?"
    },
    "PNL-QL-143": {
      "contextFamily": "pa:PNL-CP-005:143:ਮਾਤਰਾ-ਆਧਾਰਿਤ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨ ਲੂਣ ਦੇ {trueQuantity} ਪੈਕਟ ₹{costPricePerTrueQuantity} ਵਿੱਚ ਖਰੀਦਦੀ ਹੈ। ਉਹ {trueQuantity} ਪੈਕਟਾਂ ਦੇ ₹{quotedSellingPricePerNominalQuantity} ਲੈਂਦੀ ਹੈ, ਪਰ ਸਿਰਫ਼ {deliveredQuantity} ਪੈਕਟ ਦਿੰਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦਾ ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-144": {
      "contextFamily": "pa:PNL-CP-005:144:ਖਪਤਕਾਰ ਕੀਮਤ ਪ੍ਰਭਾਵ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਕੱਪੜਾ ਵਪਾਰੀ {trueQuantity} ਸੈਂਟੀਮੀਟਰ ਕੱਪੜੇ ਦਾ ਮੁੱਲ ਲੈਂਦਾ ਹੈ, ਪਰ ਜਿਸ ਛੜੀ ਨੂੰ ਉਹ ਇੱਕ ਮੀਟਰ ਕਹਿੰਦਾ ਹੈ ਉਹ ਸਿਰਫ਼ {deliveredQuantity} ਸੈਂਟੀਮੀਟਰ ਲੰਬੀ ਹੈ।"
        }
      ],
      "prompt": "ਛੋਟੀ ਛੜੀ ਨਾਲ ਗਾਹਕ ਤੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਵਸੂਲੀ ਹੁੰਦੀ ਹੈ?"
    },
    "PNL-QL-145": {
      "contextFamily": "pa:PNL-CP-005:145:ਮੰਡੀ ਮਾਪ-ਤੋਲ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਦੋ ਦੁਕਾਨਦਾਰਾਂ ਦੀਆਂ ਵਿਕਰੀ ਯੋਜਨਾਵਾਂ ਸਾਰਣੀ ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਨ।"
        },
        {
          "type": "table",
          "caption": "ਵਿਕਰੀ ਯੋਜਨਾਵਾਂ",
          "columns": [
            "ਯੋਜਨਾ",
            "ਮੁੱਲ ਦੀ ਸ਼ਰਤ",
            "ਮਾਤਰਾ ਦੀ ਸ਼ਰਤ"
          ],
          "rowSource": "schemeTable"
        }
      ],
      "prompt": "ਵੱਧ ਮੁਨਾਫ਼ੇ ਵਾਲੀ ਯੋਜਨਾ ਪਛਾਣੋ ਅਤੇ ਦੋਵਾਂ ਦੇ ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-146": {
      "contextFamily": "pa:PNL-CP-005:146:ਰਿਟੇਲ ਮਾਪ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "caselet",
          "title": "ਪਰਚੂਨ ਮੁੱਲ-ਨਿਰਧਾਰਨ ਦਾ ਕੇਸਲੈਟ",
          "paragraphSource": "caseletData"
        },
        {
          "type": "paragraph",
          "content": "ਮਾਲ ਦੀ ਲਾਗਤ ₹{costPricePerTrueQuantity} ਪ੍ਰਤੀ {trueQuantity} ਕਿਲੋ ਹੈ, ਉਸ 'ਤੇ {markupPercent}% ਵੱਧ ਮੁੱਲ ਅੰਕਿਤ ਹੈ, {discountPercent}% ਛੋਟ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਜਿੰਨੇ {trueQuantity} ਕਿਲੋ ਦਾ ਬਿੱਲ ਬਣਦਾ ਹੈ ਉਸ ਦੇ ਬਦਲੇ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਅਸਲ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-147": {
      "contextFamily": "pa:PNL-CP-005:147:ਘੱਟ ਤੋਲ ਵਪਾਰ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ {trueQuantity} ਕਿਲੋ ਦਾ ਮੁੱਲ ਲੈਂਦਾ ਹੈ, ਪਰ ਸਿਰਫ਼ {deliveredQuantity} ਕਿਲੋ ਦਿੰਦਾ ਹੈ।"
        },
        {
          "type": "statements",
          "lead": "ਹੇਠਾਂ ਦਿੱਤੇ ਕਥਨਾਂ ਬਾਰੇ ਵਿਚਾਰ ਕਰੋ:",
          "statements": [
            "ਪ੍ਰਤੀਸ਼ਤ ਕਮੀ ਹਮੇਸ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਵਸੂਲੀ ਦੇ ਬਰਾਬਰ ਹੁੰਦੀ ਹੈ।",
            "ਪ੍ਰਭਾਵੀ ਮੁੱਲ-ਗੁਣਕ ਅਸਲ ਮਾਤਰਾ ਨੂੰ ਦਿੱਤੀ ਮਾਤਰਾ ਨਾਲ ਭਾਗ ਕਰਨ 'ਤੇ ਮਿਲਦਾ ਹੈ।",
            "ਵੱਧ ਵਸੂਲੀ ਉਚਿਤ ਪ੍ਰਤੀ-ਇਕਾਈ ਮੁੱਲ 'ਤੇ ਨਹੀਂ, ਸਗੋਂ ਅਦਾ ਕੀਤੀ ਰਕਮ ਦੇ ਆਧਾਰ 'ਤੇ ਮਾਪੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ।"
          ]
        }
      ],
      "prompt": "ਸਹੀ ਕਥਨ ਚੁਣੋ।"
    },
    "PNL-QL-148": {
      "contextFamily": "pa:PNL-CP-005:148:ਮਾਤਰਾ-ਆਧਾਰਿਤ ਵਿਕਰੀ",
      "blocks": [
        {
          "type": "data_sufficiency",
          "question": "{trueQuantity} ਕਿਲੋ ਦੇ ਬਿੱਲ ਵਾਲੀ ਵਿਕਰੀ 'ਤੇ ਅਸਲ {targetRatePercent}% ਮੁਨਾਫ਼ੇ ਲਈ ਅਸਲ ਵਿੱਚ ਕਿੰਨੇ ਕਿਲੋ ਮਾਲ ਦੇਣਾ ਪਵੇਗਾ, ਇਹ ਪਤਾ ਕਰਨਾ ਹੈ।",
          "statements": [
            "{statementOne}",
            "{statementTwo}"
          ],
          "answerScheme": "STANDARD_TWO_STATEMENT"
        }
      ],
      "prompt": "ਦੱਸੋ ਕਿ ਕੋਈ ਇੱਕ ਕਥਨ ਇਕੱਲਾ ਜਾਂ ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ ਕਾਫ਼ੀ ਹਨ।"
    },
    "PNL-QL-149": {
      "contextFamily": "pa:PNL-CP-005:149:ਖਪਤਕਾਰ ਕੀਮਤ ਪ੍ਰਭਾਵ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਿਕਰੇਤਾ {trueQuantityExpression} ਕਿਲੋ ਦਾ ਮੁੱਲ ਲੈਂਦਾ ਹੈ, {deliveredQuantityExpression} ਕਿਲੋ ਦਿੰਦਾ ਹੈ ਅਤੇ ਅਸਲ {actualRatePercent}% ਮੁਨਾਫ਼ਾ ਕਮਾਉਂਦਾ ਹੈ।"
        },
        {
          "type": "equation",
          "latex": "\\frac{S}{C_d}=1+\\frac{r_a}{100}"
        }
      ],
      "prompt": "ਐਲਾਨਿਆ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਬੀਜਗਣਿਤ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-150": {
      "contextFamily": "pa:PNL-CP-006:150:ਕਾਰੋਬਾਰੀ ਲਾਗਤ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਰਕਸ਼ਾਪ ₹{purchasePrice} ਵਿੱਚ ਮਸ਼ੀਨ ਖਰੀਦਦੀ ਹੈ। ਉਹ ਮੁਰੰਮਤ 'ਤੇ ₹{repairExpense}, ਢੋਆ-ਢੁਆਈ 'ਤੇ ₹{transportExpense} ਅਤੇ ਲਗਵਾਈ 'ਤੇ ₹{installationExpense} ਖਰਚ ਕਰਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਮਸ਼ੀਨ ਦੀ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-151": {
      "contextFamily": "pa:PNL-CP-006:151:ਉਤਪਾਦਨ ਲਾਗਤ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ₹{purchasePrice} ਵਿੱਚ ਡਿਸਪਲੇਅ ਦਾ ਸਾਮਾਨ ਖਰੀਦਦਾ ਹੈ। ਲਗਵਾਉਣ ਦੇ ਸਹਾਇਕ ਖਰਚ ਖਰੀਦ ਮੁੱਲ ਦੇ {overheadPercent}% ਹਨ।"
        }
      ],
      "prompt": "ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-152": {
      "contextFamily": "pa:PNL-CP-006:152:ਲਾਭ-ਟੀਚਾ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਡੀਲਰ ₹{purchasePrice} ਵਿੱਚ ਪੁਰਾਣਾ ਉਪਕਰਣ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ਵੇਚਣ ਯੋਗ ਬਣਾਉਣ 'ਤੇ ₹{expenses} ਖਰਚ ਕਰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {profitPercent}% ਮੁਨਾਫ਼ਾ ਪਾਉਣ ਲਈ ਉਸ ਨੂੰ ਕਿਸ ਮੁੱਲ 'ਤੇ ਵੇਚਿਆ ਜਾਵੇ?"
    },
    "PNL-QL-153": {
      "contextFamily": "pa:PNL-CP-006:153:ਬ੍ਰੇਕ-ਈਵਨ ਵਿਸ਼ਲੇਸ਼ਣ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ₹{purchasePrice} ਵਿੱਚ ਖਰਾਬ ਉਪਕਰਣ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ਠੀਕ ਕਰਵਾਉਣ 'ਤੇ ₹{expenses} ਖਰਚ ਕਰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਜੇ ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {lossPercent}% ਘਾਟਾ ਮਨਜ਼ੂਰ ਹੈ, ਤਾਂ ਉਸ ਨੂੰ ਕਿਸ ਮੁੱਲ 'ਤੇ ਵੇਚਿਆ ਜਾਵੇ?"
    },
    "PNL-QL-154": {
      "contextFamily": "pa:PNL-CP-006:154:ਲਾਗਤ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਪੁਰਾਣੀ ਮੇਜ਼ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦੀ ਜਾਂਦੀ ਹੈ, ਉਸ ਦੀ ਮੁਰੰਮਤ 'ਤੇ ₹{expenses} ਹੋਰ ਖਰਚ ਹੁੰਦੇ ਹਨ ਅਤੇ ਉਹ ₹{sellingPrice} ਵਿੱਚ ਵਿਕਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-155": {
      "contextFamily": "pa:PNL-CP-006:155:ਨਿਰਮਾਣ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਡੀਲਰ ₹{purchasePrice} ਵਿੱਚ ਪੁਰਾਣਾ ਜਨਰੇਟਰ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ₹{sellingPrice} ਵਿੱਚ ਵੇਚਣ ਦੀ ਆਸ ਰੱਖਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਜੇ ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ ਨਤੀਜਾ ਫਿਰ ਵੀ {targetRatePercent}% {targetDirection} ਰਹਿਣਾ ਚਾਹੀਦਾ ਹੈ, ਤਾਂ ਉਹ ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨਾ ਵਾਧੂ ਖਰਚ ਕਰ ਸਕਦਾ ਹੈ?"
    },
    "PNL-QL-156": {
      "contextFamily": "pa:PNL-CP-006:156:ਕਾਰੋਬਾਰੀ ਲਾਗਤ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਬੇਕਰੀ {inputQuantity} ਇਕਾਈਆਂ ਦੇ ਉਤਪਾਦਨ ਲਈ ਸਮੱਗਰੀ 'ਤੇ ₹{totalInputCost} ਖਰਚ ਕਰਦੀ ਹੈ। ਤਿਆਰੀ ਦੌਰਾਨ {wastedQuantity} ਇਕਾਈਆਂ ਖ਼ਰਾਬ ਹੋ ਜਾਂਦੀਆਂ ਹਨ।"
        }
      ],
      "prompt": "ਪ੍ਰਤੀ ਵਰਤਣਯੋਗ ਇਕਾਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-157": {
      "contextFamily": "pa:PNL-CP-006:157:ਉਤਪਾਦਨ ਲਾਗਤ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਖਾਧ-ਪ੍ਰੋਸੈਸਿੰਗ ਦੇ ਇੱਕ ਬੈਚ ਦੀ ਲਾਗਤ ₹{totalInputCost} ਹੈ ਅਤੇ ਉਸ ਵਿੱਚ {inputQuantity} ਇਕਾਈਆਂ ਬਣਦੀਆਂ ਹਨ। {wastedQuantity} ਇਕਾਈਆਂ ਖ਼ਰਾਬ ਹੋਣ ਤੋਂ ਬਾਅਦ ਬਚੀਆਂ ਵਰਤਣਯੋਗ ਇਕਾਈਆਂ ਨੂੰ ਵੇਚ ਕੇ ਕੁੱਲ {targetRatePercent}% {targetDirection} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਤੀ ਵਰਤਣਯੋਗ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-158": {
      "contextFamily": "pa:PNL-CP-006:158:ਲਾਭ-ਟੀਚਾ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਛੋਟੀ ਫੈਕਟਰੀ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ। ਪ੍ਰਤੀ ਇਕਾਈ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਅਤੇ ਪ੍ਰਤੀ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ₹{sellingPricePerUnit} ਹੈ।"
        }
      ],
      "prompt": "ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਘੱਟੋ-ਘੱਟ ਕਿੰਨੀਆਂ ਇਕਾਈਆਂ ਵੇਚਣੀਆਂ ਪੈਣਗੀਆਂ?"
    },
    "PNL-QL-159": {
      "contextFamily": "pa:PNL-CP-006:159:ਬ੍ਰੇਕ-ਈਵਨ ਵਿਸ਼ਲੇਸ਼ਣ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਪ੍ਰਿੰਟਿੰਗ ਪ੍ਰੈੱਸ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ। ਹਰ ਕਿਤਾਬਚਾ ਛਾਪਣ ਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਹੈ ਅਤੇ ਉਹ ₹{sellingPricePerUnit} ਵਿੱਚ ਵਿਕਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਘੱਟੋ-ਘੱਟ ₹{targetProfit} ਦਾ ਮੁਨਾਫ਼ਾ ਕਮਾਉਣ ਲਈ ਕਿੰਨੇ ਕਿਤਾਬਚੇ ਵੇਚਣੇ ਪੈਣਗੇ?"
    },
    "PNL-QL-160": {
      "contextFamily": "pa:PNL-CP-006:160:ਲਾਗਤ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਰਕਸ਼ਾਪ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਅਤੇ ਪ੍ਰਤੀ ਇਕਾਈ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਹੈ। ਉਹ {quantity} ਇਕਾਈਆਂ ਬਣਾ ਕੇ ਵੇਚਣ ਦੀ ਯੋਜਨਾ ਬਣਾਉਂਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਤੀ ਇਕਾਈ ਬ੍ਰੇਕ-ਈਵਨ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-161": {
      "contextFamily": "pa:PNL-CP-006:161:ਨਿਰਮਾਣ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ₹{firstCostPrice} ਦੀ ਇੱਕ ਸੰਪਤੀ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ ਘਾਟਾ ਝੱਲਦਾ ਹੈ। ਫਿਰ ਉਹ ਦੂਜੀ ਸੰਪਤੀ ₹{secondCostPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਦੂਜੀ ਸੰਪਤੀ ਕਿਸ ਮੁੱਲ 'ਤੇ ਵੇਚੀ ਜਾਵੇ ਤਾਂ ਜੋ ਦੋਵੇਂ ਲੈਣ-ਦੇਣ ਮਿਲਾ ਕੇ ਬ੍ਰੇਕ-ਈਵਨ ਹੋ ਜਾਵੇ?"
    },
    "PNL-QL-162": {
      "contextFamily": "pa:PNL-CP-006:162:ਕਾਰੋਬਾਰੀ ਲਾਗਤ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ਇੱਕ ਵਸਤੂ ₹{firstCostPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚਦਾ ਹੈ। ਫਿਰ ਉਹ ਦੂਜੀ ਵਸਤੂ ₹{secondCostPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਦੋਵੇਂ ਲੈਣ-ਦੇਣ ਮਿਲਾ ਕੇ ਕੁੱਲ {targetRatePercent}% {targetDirection} ਲਈ ਦੂਜੀ ਵਸਤੂ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-163": {
      "contextFamily": "pa:PNL-CP-006:163:ਉਤਪਾਦਨ ਲਾਗਤ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰਕ ਲੈਣ-ਦੇਣ ਤੋਂ ਕੁੱਲ ₹{totalRecovery} ਪ੍ਰਾਪਤ ਹੁੰਦੇ ਹਨ, ਜੋ ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {ratePercent}% {direction} ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-164": {
      "contextFamily": "pa:PNL-CP-006:164:ਲਾਭ-ਟੀਚਾ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਸੋਲਰ ਇੰਸਟਾਲਰ ₹{purchasePrice} ਵਿੱਚ ਉਪਕਰਣ ਖਰੀਦਦਾ ਹੈ। ਉਸ ਵਿੱਚ {flatExpenses} ਦੇ ਨਿਸ਼ਚਿਤ ਖਰਚ ਜੁੜਦੇ ਹਨ ਅਤੇ ਫਿਰ {overheadBase} 'ਤੇ {overheadPercent}% ਓਵਰਹੈੱਡ ਲਾਇਆ ਜਾਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-165": {
      "contextFamily": "pa:PNL-CP-006:165:ਬ੍ਰੇਕ-ਈਵਨ ਵਿਸ਼ਲੇਸ਼ਣ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{purchasePrice} ਵਿੱਚ ਖਰੀਦੀ ਗਈ ਇੱਕ ਸੰਪਤੀ ਦੀ ਅੰਤਿਮ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਵਿੱਚ ਸ਼ਾਮਲ ਕੁੱਲ ਵਾਧੂ ਖਰਚ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-166": {
      "contextFamily": "pa:PNL-CP-006:166:ਲਾਗਤ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਗੋਦਾਮ-ਇਕਾਈ ₹{purchasePrice} ਵਿੱਚ ਖਰੀਦੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਉਸ ਵਿੱਚ {flatExpenses} ਦੇ ਨਿਸ਼ਚਿਤ ਖਰਚ ਜੁੜਦੇ ਹਨ। {overheadBase} 'ਤੇ ਓਵਰਹੈੱਡ ਲਾਉਣ ਤੋਂ ਬਾਅਦ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} ਹੋ ਜਾਂਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਓਵਰਹੈੱਡ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-167": {
      "contextFamily": "pa:PNL-CP-006:167:ਨਿਰਮਾਣ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਫੈਕਟਰੀ ਕੱਚੇ ਮਾਲ 'ਤੇ ₹{rawMaterialCost} ਅਤੇ ਮਜ਼ਦੂਰੀ 'ਤੇ ₹{labourCost} ਖਰਚ ਕਰਦੀ ਹੈ। ਫੈਕਟਰੀ ਓਵਰਹੈੱਡ ਪ੍ਰਾਈਮ ਕਾਸਟ ਦਾ {factoryOverheadPercent}% ਹੈ, ਪੈਕਿੰਗ 'ਤੇ ₹{packagingCost} ਲੱਗਦੇ ਹਨ, ਸਕ੍ਰੈਪ ₹{scrapRecovery} ਵਿੱਚ ਵਿਕਦਾ ਹੈ ਅਤੇ ਕੁੱਲ ਉਤਪਾਦਨ {outputQuantity} ਇਕਾਈਆਂ ਹੈ।"
        }
      ],
      "prompt": "ਸ਼ੁੱਧ ਉਤਪਾਦਨ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-168": {
      "contextFamily": "pa:PNL-CP-006:168:ਕਾਰੋਬਾਰੀ ਲਾਗਤ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਉਤਪਾਦਨ-ਚੱਕਰ ਵਿੱਚ ₹{rawMaterialCost} ਦੀ ਸਮੱਗਰੀ ਅਤੇ ₹{labourCost} ਦੀ ਮਜ਼ਦੂਰੀ ਲੱਗਦੀ ਹੈ। ਫੈਕਟਰੀ ਓਵਰਹੈੱਡ ਪ੍ਰਾਈਮ ਕਾਸਟ ਦਾ {factoryOverheadPercent}% ਹੈ, ਪੈਕਿੰਗ 'ਤੇ ₹{packagingCost} ਲੱਗਦੇ ਹਨ, ਸਕ੍ਰੈਪ ਤੋਂ ₹{scrapRecovery} ਮਿਲਦੇ ਹਨ ਅਤੇ {outputQuantity} ਵਰਤਣਯੋਗ ਇਕਾਈਆਂ ਬਣਦੀਆਂ ਹਨ।"
        }
      ],
      "prompt": "ਪ੍ਰਤੀ ਇਕਾਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-169": {
      "contextFamily": "pa:PNL-CP-006:169:ਉਤਪਾਦਨ ਲਾਗਤ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "₹{totalInputCost} ਦੀ ਧਾਤ ਵਿੱਚ {inputQuantity} ਇਕਾਈਆਂ ਹਨ। ਕਟਾਈ ਵਿੱਚ {wastedQuantity} ਇਕਾਈਆਂ ਬੇਕਾਰ ਹੋ ਜਾਂਦੀਆਂ ਹਨ ਅਤੇ ਇਹ ਕਤਰਨ ₹{scrapRecovery} ਵਿੱਚ ਵਿਕਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਤੀ ਵਰਤਣਯੋਗ ਇਕਾਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-170": {
      "contextFamily": "pa:PNL-CP-006:170:ਲਾਭ-ਟੀਚਾ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਬੇਕਰੀ {breakEvenQuantity} ਬੈਚ ਵੇਚਣ 'ਤੇ ਬ੍ਰੇਕ-ਈਵਨ 'ਤੇ ਪਹੁੰਚਦੀ ਹੈ। ਪ੍ਰਤੀ ਬੈਚ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਅਤੇ ਪ੍ਰਤੀ ਬੈਚ ਵਿਕਰੀ ਮੁੱਲ ₹{sellingPricePerUnit} ਹੈ।"
        }
      ],
      "prompt": "ਬੇਕਰੀ ਦੀ ਸਥਿਰ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-171": {
      "contextFamily": "pa:PNL-CP-006:171:ਬ੍ਰੇਕ-ਈਵਨ ਵਿਸ਼ਲੇਸ਼ਣ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਸੇਵਾ-ਕਾਰੋਬਾਰ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ ਅਤੇ ਉਹ ₹{sellingPricePerUnit} ਪ੍ਰਤੀ ਮੈਂਬਰਸ਼ਿਪ ਦੇ ਭਾਅ ਨਾਲ {breakEvenQuantity} ਮੈਂਬਰਸ਼ਿਪਾਂ ਵੇਚਣ 'ਤੇ ਬ੍ਰੇਕ-ਈਵਨ 'ਤੇ ਪਹੁੰਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਤੀ ਮੈਂਬਰਸ਼ਿਪ ਬਦਲਦੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-172": {
      "contextFamily": "pa:PNL-CP-006:172:ਲਾਗਤ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਫਰਨੀਚਰ ਨਿਰਮਾਤਾ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਅਤੇ ਪ੍ਰਤੀ ਇਕਾਈ ਬਦਲਦੀ ਲਾਗਤ ₹{variableCostPerUnit} ਹੈ। ਉਹ {quantity} ਇਕਾਈਆਂ ਵੇਚ ਕੇ ₹{targetProfit} ਦਾ ਮੁਨਾਫ਼ਾ ਕਮਾਉਣਾ ਚਾਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਤੀ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ਕਿੰਨਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-173": {
      "contextFamily": "pa:PNL-CP-006:173:ਨਿਰਮਾਣ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਪਰਚੂਨ ਕਾਰੋਬਾਰ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਅਤੇ ਯੋਗਦਾਨ-ਮਾਰਜਿਨ ਅਨੁਪਾਤ {contributionMarginPercent}% ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦੀ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-174": {
      "contextFamily": "pa:PNL-CP-006:174:ਕਾਰੋਬਾਰੀ ਲਾਗਤ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਕਾਰੋਬਾਰ ਦੀ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਅਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ₹{breakEvenRevenue} ਹੈ।"
        }
      ],
      "prompt": "ਯੋਗਦਾਨ-ਮਾਰਜਿਨ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-175": {
      "contextFamily": "pa:PNL-CP-006:175:ਉਤਪਾਦਨ ਲਾਗਤ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਕੈਫ਼ੇ ਆਪਣੇ ਉਤਪਾਦ ਨਿਸ਼ਚਿਤ ਬੰਡਲਾਂ ਵਿੱਚ ਵੇਚਦਾ ਹੈ: {productMix}। ਉਸ ਦੀ ਕੁੱਲ ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ।"
        }
      ],
      "prompt": "ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਘੱਟੋ-ਘੱਟ ਕਿੰਨੇ ਪੂਰੇ ਬੰਡਲ ਵੇਚਣੇ ਪੈਣਗੇ?"
    },
    "PNL-QL-176": {
      "contextFamily": "pa:PNL-CP-006:176:ਲਾਭ-ਟੀਚਾ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਕਾਰੋਬਾਰ ਦੀ ਅਸਲ ਆਮਦਨ ₹{actualRevenue} ਅਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ₹{breakEvenRevenue} ਹੈ।"
        }
      ],
      "prompt": "ਰੁਪਇਆਂ ਵਿੱਚ ਸੁਰੱਖਿਆ-ਮਾਰਜਿਨ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-177": {
      "contextFamily": "pa:PNL-CP-006:177:ਬ੍ਰੇਕ-ਈਵਨ ਵਿਸ਼ਲੇਸ਼ਣ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਕਾਰੋਬਾਰ ਦੀ ਅਸਲ ਆਮਦਨ ₹{actualRevenue} ਅਤੇ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ₹{breakEvenRevenue} ਹੈ।"
        }
      ],
      "prompt": "ਅਸਲ ਆਮਦਨ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਸੁਰੱਖਿਆ-ਮਾਰਜਿਨ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-178": {
      "contextFamily": "pa:PNL-CP-006:178:ਲਾਗਤ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ਕਈ ਵਸਤਾਂ ਵੇਚਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਦੀ ਕੁੱਲ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{totalCost} ਹੈ। ਹੁਣ ਤੱਕ ਦੀ ਵਿਕਰੀ ਤੋਂ {priorRecoveries} ਵਸੂਲ ਹੋ ਚੁੱਕੇ ਹਨ।"
        }
      ],
      "prompt": "ਕੁੱਲ ਨਤੀਜਾ {targetRatePercent}% {targetDirection} ਰੱਖਣ ਲਈ ਅੰਤਿਮ ਵਸੂਲੀ ਕਿੰਨੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ?"
    },
    "PNL-QL-179": {
      "contextFamily": "pa:PNL-CP-006:179:ਨਿਰਮਾਣ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ਦੀ ਪੂੰਜੀ ਦਾ {lossPercent}% ਡੁੱਬ ਜਾਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਮੂਲ ਪੂੰਜੀ ਵਾਪਸ ਪਾਉਣ ਲਈ ਬਚੀ ਹੋਈ ਪੂੰਜੀ 'ਤੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਮੁਨਾਫ਼ੇ ਦੀ ਲੋੜ ਹੈ?"
    },
    "PNL-QL-180": {
      "contextFamily": "pa:PNL-CP-006:180:ਕਾਰੋਬਾਰੀ ਲਾਗਤ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਉਤਪਾਦ ਦੀ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} ਹੈ ਅਤੇ ਉਹ ਆਨਲਾਈਨ ₹{grossSellingPrice} ਵਿੱਚ ਵਿਕਦਾ ਹੈ। ਮਾਰਕੀਟਪਲੇਸ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {commissionPercent}% ਕੱਟ ਲੈਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਮੁਨਾਫ਼ੇ ਜਾਂ ਘਾਟੇ ਦੀ ਰਕਮ ਅਤੇ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-181": {
      "contextFamily": "pa:PNL-CP-006:181:ਉਤਪਾਦਨ ਲਾਗਤ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਸਤੂ ਦੀ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ₹{effectiveCost} ਹੈ। ਨਿਲਾਮੀ ਪਲੇਟਫ਼ਾਰਮ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {commissionPercent}% ਕੱਟ ਲਵੇਗਾ।"
        }
      ],
      "prompt": "ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ {targetRatePercent}% {targetDirection} ਲਈ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-182": {
      "contextFamily": "pa:PNL-CP-006:182:ਲਾਭ-ਟੀਚਾ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਉਤਪਾਦਨ ਪ੍ਰਬੰਧਕ ਬੈਚ ਦੀ ਲਾਗਤ ਹੇਠਾਂ ਸਾਰਣੀ ਵਿੱਚ ਦਰਜ ਕਰਦਾ ਹੈ।"
        },
        {
          "type": "table",
          "caption": "ਉਤਪਾਦਨ ਲਾਗਤ-ਪੱਤਰ",
          "columns": [
            "ਲਾਗਤ ਮੱਦ",
            "ਰਕਮ ਜਾਂ ਦਰ",
            "ਗਣਨਾ ਦਾ ਆਧਾਰ"
          ],
          "rowSource": "manufacturingTable"
        },
        {
          "type": "paragraph",
          "content": "ਬੈਚ ਤੋਂ {outputQuantity} ਇਕਾਈਆਂ ਬਣਦੀਆਂ ਹਨ ਅਤੇ ਸਕ੍ਰੈਪ ₹{scrapRecovery} ਵਿੱਚ ਵਿਕਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਪ੍ਰਤੀ ਇਕਾਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-183": {
      "contextFamily": "pa:PNL-CP-006:183:ਬ੍ਰੇਕ-ਈਵਨ ਵਿਸ਼ਲੇਸ਼ਣ",
      "blocks": [
        {
          "type": "caselet",
          "title": "ਉਤਪਾਦ-ਮਿਸ਼ਰਣ ਦੀ ਯੋਜਨਾ",
          "paragraphSource": "caseletData"
        },
        {
          "type": "paragraph",
          "content": "ਸਥਿਰ ਲਾਗਤ ₹{fixedCost} ਹੈ ਅਤੇ ਉਤਪਾਦ ਇਸ ਨਿਸ਼ਚਿਤ ਮਿਸ਼ਰਣ ਵਿੱਚ ਵਿਕਦੇ ਹਨ: {productMix}।"
        }
      ],
      "prompt": "ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਘੱਟੋ-ਘੱਟ ਕਿੰਨੇ ਪੂਰੇ ਬੰਡਲ ਚਾਹੀਦੇ ਹਨ?"
    },
    "PNL-QL-184": {
      "contextFamily": "pa:PNL-CP-006:184:ਲਾਗਤ ਵਸੂਲੀ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਪਾਰੀ ਦੀ ਪੂੰਜੀ ਵਿੱਚ {lossPercent}% ਘਾਟਾ ਪੈਂਦਾ ਹੈ।"
        },
        {
          "type": "statements",
          "lead": "ਪੂੰਜੀ ਦੀ ਵਸੂਲੀ ਬਾਰੇ ਹੇਠਾਂ ਦਿੱਤੇ ਕਥਨਾਂ 'ਤੇ ਵਿਚਾਰ ਕਰੋ:",
          "statements": [
            "ਉਹੀ ਪ੍ਰਤੀਸ਼ਤ ਮੁਨਾਫ਼ਾ ਹਮੇਸ਼ਾ ਮੂਲ ਪੂੰਜੀ ਵਾਪਸ ਲੈ ਆਉਂਦਾ ਹੈ।",
            "ਲੋੜੀਂਦਾ ਮੁਨਾਫ਼ਾ ਘਟੀ ਹੋਈ ਬਚੀ ਪੂੰਜੀ 'ਤੇ ਮਾਪਿਆ ਜਾਂਦਾ ਹੈ।",
            "ਲੋੜੀਂਦਾ ਵਸੂਲੀ ਪ੍ਰਤੀਸ਼ਤ, ਘਾਟੇ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਨੂੰ 100 ਨਾਲ ਭਾਗ ਕਰਨ 'ਤੇ ਮਿਲਦਾ ਹੈ।"
          ]
        }
      ],
      "prompt": "ਸਹੀ ਕਥਨ ਚੁਣੋ।"
    },
    "PNL-QL-185": {
      "contextFamily": "pa:PNL-CP-006:185:ਨਿਰਮਾਣ ਪ੍ਰਬੰਧਨ",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਖਰੀਦ ਮੁੱਲ {purchasePriceExpression}, ਨਿਸ਼ਚਿਤ ਖਰਚ {flatExpenseExpression}, ਜਦਕਿ ਪ੍ਰਭਾਵੀ ਲਾਗਤ {effectiveCostExpression} ਹੈ (x ਰੁਪਇਆਂ ਦੀ ਕੋਈ ਧਨਾਤਮਕ ਸੰਖਿਆ ਹੈ)। ਓਵਰਹੈੱਡ {overheadBase} 'ਤੇ ਲਾਇਆ ਜਾਂਦਾ ਹੈ।"
        },
        {
          "type": "equation",
          "latex": "E=C+F+rB"
        }
      ],
      "prompt": "ਓਵਰਹੈੱਡ ਪ੍ਰਤੀਸ਼ਤ ਬੀਜਗਣਿਤ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-186": {
      "contextFamily": "pa:PNL-CP-006:186:ਕਾਰੋਬਾਰੀ ਲਾਗਤ ਯੋਜਨਾ",
      "blocks": [
        {
          "type": "data_sufficiency",
          "question": "ਇੱਕ ਕਾਰੋਬਾਰ ਦੀ ਬ੍ਰੇਕ-ਈਵਨ ਮਾਤਰਾ ਪਤਾ ਕਰਨੀ ਹੈ।",
          "statements": [
            "{statementOne}",
            "{statementTwo}"
          ],
          "answerScheme": "STANDARD_TWO_STATEMENT"
        }
      ],
      "prompt": "ਦੱਸੋ ਕਿ ਕੋਈ ਇੱਕ ਕਥਨ ਇਕੱਲਾ ਜਾਂ ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ ਕਾਫ਼ੀ ਹਨ।"
    }
  }
} as const;
