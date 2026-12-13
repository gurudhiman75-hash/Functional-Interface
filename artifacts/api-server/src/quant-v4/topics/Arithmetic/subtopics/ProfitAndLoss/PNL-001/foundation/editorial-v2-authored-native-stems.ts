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
    }
  }
} as const;
