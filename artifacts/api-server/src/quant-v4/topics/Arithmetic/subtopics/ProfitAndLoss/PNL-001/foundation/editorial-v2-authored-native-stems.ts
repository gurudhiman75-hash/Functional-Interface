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
    }
  }
} as const;
