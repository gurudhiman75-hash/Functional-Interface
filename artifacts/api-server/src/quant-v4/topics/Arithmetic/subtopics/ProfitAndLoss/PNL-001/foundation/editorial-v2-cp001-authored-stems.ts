/**
 * Authored canonical stems for CP-001 (hi/pa). Applied by the Wave 03
 * reconstruction so the committed editorial JSON stays reproducible.
 */
export const CP001_AUTHORED_NATIVE_STEMS = {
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
      "prompt": "ਉਸ ਨੂੰ ਕਿੰਨਾ ਲਾਭ ਹੁੰਦਾ ਹੈ?"
    },
    "PNL-QL-002": {
      "contextFamily": "furniture resale – study table",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਟੱਡੀ ਟੇਬਲ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਨੂੰ ਕਿੰਨੀ ਹਾਨੀ ਹੁੰਦੀ ਹੈ?"
    },
    "PNL-QL-003": {
      "contextFamily": "wheels resale – bicycle",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਾਈਕਲ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-004": {
      "contextFamily": "machine resale – water pump",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਵਾਟਰ ਪੰਪ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-005": {
      "contextFamily": "appliance resale – mixer grinder (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ।"
        }
      ],
      "prompt": "{profitPercent}% ਲਾਭ ਲਈ ਉਸ ਨੂੰ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-006": {
      "contextFamily": "machine resale – water pump (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਵਾਟਰ ਪੰਪ ₹{costPrice} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ।"
        }
      ],
      "prompt": "{lossPercent}% ਹਾਨੀ ਸਹਿ ਕੇ ਉਸ ਨੂੰ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਵੇਚਣਾ ਪਵੇਗਾ?"
    },
    "PNL-QL-007": {
      "contextFamily": "electronics resale – smartphone",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਮਾਰਟਫ਼ੋਨ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ {profitPercent}% ਲਾਭ ਕਮਾਉਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਇਸ ਦਾ ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-008": {
      "contextFamily": "furniture resale – study table (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਟੱਡੀ ਟੇਬਲ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ {lossPercent}% ਹਾਨੀ ਸਹਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਇਸ ਦਾ ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-009": {
      "contextFamily": "generic resale – article",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੂੰ ਇੱਕ ਵਸਤੂ 'ਤੇ ₹{profitAmount} ਦਾ ਲਾਭ ਹੁੰਦਾ ਹੈ, ਜੋ ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਦਾ {profitPercent}% ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-010": {
      "contextFamily": "machine resale – water pump (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੂੰ ਵਾਟਰ ਪੰਪ 'ਤੇ ₹{lossAmount} ਦੀ ਹਾਨੀ ਹੁੰਦੀ ਹੈ, ਜੋ ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਦਾ {lossPercent}% ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-011": {
      "contextFamily": "sports resale – cricket kit",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਕ੍ਰਿਕਟ ਕਿੱਟ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਇਸ ਨੂੰ ਵੇਚਣ 'ਤੇ ₹{profitAmount} ਦਾ ਲਾਭ ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-012": {
      "contextFamily": "appliance resale – mixer grinder (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਇਸ ਨੂੰ ਵੇਚਣ 'ਤੇ ₹{lossAmount} ਦੀ ਹਾਨੀ ਹੁੰਦੀ ਹੈ।"
        }
      ],
      "prompt": "ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-013": {
      "contextFamily": "electronics resale – smartphone (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਸਮਾਰਟਫ਼ੋਨ ਦਾ ਲਾਗਤ ਮੁੱਲ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ {costPart} : {sellingPart} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ।"
        }
      ],
      "prompt": "ਲਾਭ ਜਾਂ ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-014": {
      "contextFamily": "generic resale – article (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਵਸਤੂ {profitPercent}% ਲਾਭ 'ਤੇ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-015": {
      "contextFamily": "apparel resale – woollen jacket",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਊਨੀ ਜੈਕਟ {lossPercent}% ਹਾਨੀ 'ਤੇ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-016": {
      "contextFamily": "generic resale – article (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਸਤੂ ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਿਕਰੇਤਾ ਦਾ ਲਾਭ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {marginPercent}% ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-017": {
      "contextFamily": "generic resale – article (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੂੰ ਇੱਕ ਵਸਤੂ ਦੇ ਲਾਗਤ ਮੁੱਲ 'ਤੇ {profitPercent}% ਲਾਭ ਹੁੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਇਹ ਲਾਭ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?"
    },
    "PNL-QL-018": {
      "contextFamily": "electronics resale – smartphone (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦੀ ਸਮਾਰਟਫ਼ੋਨ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ।"
        }
      ],
      "prompt": "ਉਹ ਇਸ ਨੂੰ {profitPercent}% ਲਾਭ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਰੁਪਇਆਂ ਵਿੱਚ ਲਾਭ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-019": {
      "contextFamily": "appliance resale – mixer grinder (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦੀ ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ।"
        }
      ],
      "prompt": "ਉਹ ਇਸ ਨੂੰ {lossPercent}% ਹਾਨੀ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਰੁਪਇਆਂ ਵਿੱਚ ਹਾਨੀ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-020": {
      "contextFamily": "furniture resale – study table (3)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਡੀਲਰ ਦੀ ਸਟੱਡੀ ਟੇਬਲ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ।"
        }
      ],
      "prompt": "₹{profitAmount} ਦਾ ਲਾਭ ਕਮਾਉਣ ਲਈ ਉਸ ਨੂੰ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
    },
    "PNL-QL-021": {
      "contextFamily": "machine resale – water pump (4)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਡੀਲਰ ਦੀ ਵਾਟਰ ਪੰਪ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ।"
        }
      ],
      "prompt": "₹{lossAmount} ਦੀ ਹਾਨੀ ਸਹਿਣ ਲਈ ਉਸ ਨੂੰ ਇਸ ਨੂੰ ਕਿੰਨੇ ਵਿੱਚ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?"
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
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦਾ ਇੱਕ ਵਸਤੂ 'ਤੇ ਲਾਭ ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ।"
        }
      ],
      "prompt": "ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-025": {
      "contextFamily": "generic resale – article (6)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦਾ ਇੱਕ ਵਸਤੂ 'ਤੇ ਹਾਨੀ ਉਸ ਦੇ ਲਾਗਤ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ।"
        }
      ],
      "prompt": "ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-026": {
      "contextFamily": "generic resale – article (7)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦਾ ਇੱਕ ਵਸਤੂ 'ਤੇ ਲਾਭ ਉਸ ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-027": {
      "contextFamily": "generic resale – article (8)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਦਾ ਇੱਕ ਵਸਤੂ 'ਤੇ ਹਾਨੀ ਉਸ ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦਾ {fractionNumerator}/{fractionDenominator} ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-028": {
      "contextFamily": "generic resale – article (9)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਵਸਤੂ ਲਾਗਤ ਮੁੱਲ 'ਤੇ {profitPercent}% ਲਾਭ 'ਤੇ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਲਾਭ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਕਿਹੜਾ ਭਿੰਨ ਹੈ?"
    },
    "PNL-QL-029": {
      "contextFamily": "generic resale – article (10)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਵਸਤੂ ਲਾਗਤ ਮੁੱਲ 'ਤੇ {lossPercent}% ਹਾਨੀ 'ਤੇ ਵੇਚਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਹਾਨੀ ਵਿਕਰੀ ਮੁੱਲ ਦਾ ਕਿਹੜਾ ਭਿੰਨ ਹੈ?"
    },
    "PNL-QL-030": {
      "contextFamily": "appliance resale – mixer grinder (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਇਸ ਨੂੰ {firstRatePercent}% ਜਾਂ {secondRatePercent}% ਲਾਭ 'ਤੇ ਵੇਚਿਆ ਜਾ ਸਕਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਦੋਵਾਂ ਵਿਕਰੀ ਮੁੱਲਾਂ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-031": {
      "contextFamily": "machine resale – water pump (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਵਾਟਰ ਪੰਪ ਦੀ ਲਾਗਤ ₹{costPrice} ਹੈ। ਇੱਕ ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ਇਸ ਨੂੰ {profitPercent}% ਲਾਭ ਹੁੰਦਾ ਹੈ ਅਤੇ ਦੂਜੇ 'ਤੇ {lossPercent}% ਹਾਨੀ।"
        }
      ],
      "prompt": "ਦੋਵਾਂ ਵਿਕਰੀ ਮੁੱਲਾਂ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-032": {
      "contextFamily": "generic resale – article (11)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਵਸਤੂ ਦੇ {firstRatePercent}% ਲਾਭ ਅਤੇ {secondRatePercent}% ਲਾਭ 'ਤੇ ਵਿਕਰੀ ਮੁੱਲਾਂ ਵਿੱਚ ₹{sellingPriceDifference} ਦਾ ਅੰਤਰ ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-033": {
      "contextFamily": "wheels resale – bicycle (2)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਾਈਕਲ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ {firstRatePercent}% ਲਾਭ ਕਮਾਉਂਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਜੇ ਉਹ ਇਸ ਨੂੰ ₹{secondSellingPrice} ਵਿੱਚ ਵੇਚਦਾ, ਤਾਂ ਲਾਭ ਜਾਂ ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-034": {
      "contextFamily": "furniture resale – study table (5)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਸਟੱਡੀ ਟੇਬਲ ₹{firstSellingPrice} ਵਿੱਚ ਵੇਚ ਕੇ {firstRatePercent}% ਹਾਨੀ ਸਹਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਜੇ ਉਹ ਇਸ ਨੂੰ ₹{secondSellingPrice} ਵਿੱਚ ਵੇਚਦਾ, ਤਾਂ ਲਾਭ ਜਾਂ ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-035": {
      "contextFamily": "generic resale – article (12)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਇੱਕ ਦੁਕਾਨਦਾਰ ਇੱਕ ਵਸਤੂ ₹{costPrice} ਵਿੱਚ ਖਰੀਦ ਕੇ ₹{sellingPrice} ਵਿੱਚ ਵੇਚ ਦਿੰਦਾ ਹੈ।"
        }
      ],
      "prompt": "ਲਾਭ ਜਾਂ ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।"
    },
    "PNL-QL-036": {
      "contextFamily": "machine resale – water pump (6)",
      "blocks": [
        {
          "type": "paragraph",
          "content": "ਵਾਟਰ ਪੰਪ ਦੇ {firstRatePercent}% ਲਾਭ ਅਤੇ {secondRatePercent}% ਹਾਨੀ 'ਤੇ ਵਿਕਰੀ ਮੁੱਲਾਂ ਵਿੱਚ ₹{sellingPriceDifference} ਦਾ ਅੰਤਰ ਹੈ।"
        }
      ],
      "prompt": "ਲਾਗਤ ਮੁੱਲ ਪਤਾ ਕਰੋ।"
    }
  }
} as const;
