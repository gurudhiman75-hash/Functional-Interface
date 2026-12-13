import type { GeometryPrototypeEditorialTemplateV2 } from "./geometry-localization-editorial-v2-types";

export const GEO_LOCALIZATION_EDITORIAL_TEMPLATES_V2_A2 = Object.freeze(
{
  "GEO-TMP-GAP-W9-CP003-TRIANGLE-INEQUALITY-INTEGER-COUNT-V1": {
      "question": {
        "sourceMasked": "A triangle has two sides of lengths {{0}} cm and {{1}} cm. How many positive integer lengths can its third side have?",
        "hi": "एक त्रिभुज की दो भुजाओं की लंबाइयाँ {{0}} cm और {{1}} cm हैं। तीसरी भुजा के लिए कितने धनात्मक पूर्णांक मान संभव हैं?",
        "pa": "ਇੱਕ ਤਿਕੋਣ ਦੀਆਂ ਦੋ ਭੁਜਾਵਾਂ ਦੀਆਂ ਲੰਬਾਈਆਂ {{0}} cm ਅਤੇ {{1}} cm ਹਨ। ਤੀਜੀ ਭੁਜਾ ਲਈ ਕਿੰਨੇ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਮਾਨ ਸੰਭਵ ਹਨ?"
      },
      "explanations": [
        {
          "sourceMasked": "The third side must be greater than the difference, {{0}} − {{1}} = {{2}}, and less than the sum, {{3}} + {{4}} = {{5}}.",
          "hi": "तीसरी भुजा दोनों भुजाओं के अंतर {{0}} − {{1}} = {{2}} से बड़ी और उनके योग {{3}} + {{4}} = {{5}} से छोटी होगी।",
          "pa": "ਤੀਜੀ ਭੁਜਾ ਦੋਵਾਂ ਭੁਜਾਵਾਂ ਦੇ ਫ਼ਰਕ {{0}} − {{1}} = {{2}} ਤੋਂ ਵੱਡੀ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਜੋੜ {{3}} + {{4}} = {{5}} ਤੋਂ ਛੋਟੀ ਹੋਵੇਗੀ।"
        },
        {
          "sourceMasked": "The first possible integer is {{0}} and the last is {{1}}. Count both ends. {{2}} − {{3}} + {{4}} = {{5}} possible lengths.",
          "hi": "सबसे छोटा पूर्णांक {{0}} है और सबसे बड़ा {{1}}। दोनों को गिनने पर कुल {{2}} − {{3}} + {{4}} = {{5}} मान मिलते हैं।",
          "pa": "ਸਭ ਤੋਂ ਛੋਟਾ ਪੂਰਨ ਅੰਕ {{0}} ਹੈ ਤੇ ਸਭ ਤੋਂ ਵੱਡਾ {{1}}। ਦੋਵਾਂ ਨੂੰ ਗਿਣ ਕੇ ਕੁੱਲ {{2}} − {{3}} + {{4}} = {{5}} ਮੁੱਲ ਮਿਲਦੇ ਹਨ।"
        }
      ]
    },
  "GEO-TMP-GAP-W9-CP003-TRIANGLE-INEQUALITY-CLAIM-V1": {
      "question": {
        "sourceMasked": "Which statement about the sides of a triangle is always true?",
        "hi": "त्रिभुज की भुजाओं के बारे में कौन सा कथन हमेशा सही है?",
        "pa": "ਤਿਕੋਣ ਦੀਆਂ ਭੁਜਾਵਾਂ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਹਮੇਸ਼ਾ ਸਹੀ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "Imagine joining two sticks at opposite ends of a third stick. If their lengths add up to exactly the third length, they can meet only in a straight line. If the sum is smaller, they cannot meet.",
          "hi": "एक डंडी के दोनों सिरों पर एक-एक डंडी लगाएँ। अगर इन दोनों की कुल लंबाई पहली डंडी के बराबर है, तो वे केवल एक सीध में मिलेंगी। लंबाई कम हुई तो वे मिल ही नहीं पाएँगी।",
          "pa": "ਇੱਕ ਡੰਡੀ ਦੇ ਦੋਵਾਂ ਸਿਰਿਆਂ ’ਤੇ ਇੱਕ-ਇੱਕ ਡੰਡੀ ਲਾਓ। ਜੇ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਦੀ ਕੁੱਲ ਲੰਬਾਈ ਪਹਿਲੀ ਡੰਡੀ ਦੇ ਬਰਾਬਰ ਹੋਵੇ ਤਾਂ ਇਹ ਸਿਰਫ਼ ਇੱਕ ਸਿੱਧੀ ਲਾਈਨ ਵਿੱਚ ਮਿਲਣਗੀਆਂ। ਲੰਬਾਈ ਘੱਟ ਹੋਵੇ ਤਾਂ ਇਹ ਮਿਲ ਹੀ ਨਹੀਂ ਸਕਦੀਆਂ।"
        },
        {
          "sourceMasked": "Therefore the sum of any two sides is always greater than the remaining side.",
          "hi": "इसलिए किसी भी दो भुजाओं का योग हमेशा तीसरी भुजा से बड़ा होता है।",
          "pa": "ਇਸ ਲਈ ਕਿਸੇ ਵੀ ਦੋ ਭੁਜਾਵਾਂ ਦਾ ਜੋੜ ਹਮੇਸ਼ਾ ਤੀਜੀ ਭੁਜਾ ਤੋਂ ਵੱਡਾ ਹੁੰਦਾ ਹੈ।"
        }
      ]
    },
  "GEO-TMP-GAP-W13-CP003-SIDE-ANGLE-ORDERING-V1": {
      "question": {
        "sourceMasked": "In triangle ABC, ∠C is greater than ∠A. Which comparison of their opposite sides must be true?",
        "hi": "त्रिभुज ABC में ∠C, ∠A से बड़ा है। इनके सामने वाली भुजाओं में कौन-सी तुलना अवश्य सही होगी?",
        "pa": "ਤਿਕੋਣ ABC ਵਿੱਚ ∠C, ∠A ਤੋਂ ਵੱਡਾ ਹੈ। ਇਨ੍ਹਾਂ ਦੇ ਸਾਹਮਣੇ ਵਾਲੀਆਂ ਭੁਜਾਵਾਂ ਵਿੱਚ ਕਿਹੜੀ ਤੁਲਨਾ ਲਾਜ਼ਮੀ ਤੌਰ ਤੇ ਸਹੀ ਹੋਵੇਗੀ?"
      },
      "explanations": [
        {
          "sourceMasked": "In any triangle, the greater angle lies opposite the greater side.",
          "hi": "किसी भी त्रिभुज में बड़ा कोण बड़ी भुजा के सामने होता है।",
          "pa": "ਕਿਸੇ ਵੀ ਤਿਕੋਣ ਵਿੱਚ ਵੱਡਾ ਕੋਣ ਵੱਡੀ ਭੁਜਾ ਦੇ ਸਾਹਮਣੇ ਹੁੰਦਾ ਹੈ।"
        },
        {
          "sourceMasked": "AB is opposite ∠C and BC is opposite ∠A. Since ∠C > ∠A, AB > BC.",
          "hi": "∠C के सामने AB और ∠A के सामने BC है। चूँकि ∠C > ∠A, इसलिए AB > BC।",
          "pa": "∠C ਦੇ ਸਾਹਮਣੇ AB ਅਤੇ ∠A ਦੇ ਸਾਹਮਣੇ BC ਹੈ। ਕਿਉਂਕਿ ∠C > ∠A, ਇਸ ਲਈ AB > BC।"
        }
      ]
    },
  "GEO-TMP-CP004-RHS-CRITERION-V1": {
      "question": {
        "sourceMasked": "In triangles ABC and PQR, ∠A and ∠P are right angles. If BC = QR and AB = PQ, which congruence rule applies directly?",
        "hi": "त्रिभुज ABC और PQR में ∠A और ∠P समकोण हैं। यदि BC = QR और AB = PQ है, तो सर्वांगसमता का कौन सा नियम सीधे लागू होगा?",
        "pa": "ਤਿਕੋਣਾਂ ABC ਅਤੇ PQR ਵਿੱਚ ∠A ਅਤੇ ∠P ਸਮਕੋਣ ਹਨ। ਜੇ BC = QR ਅਤੇ AB = PQ ਹੈ, ਤਾਂ ਸਰਵਾਂਗਸਮਤਾ ਦਾ ਕਿਹੜਾ ਨਿਯਮ ਸਿੱਧਾ ਲਾਗੂ ਹੁੰਦਾ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "Look opposite the right angles at A and P. The hypotenuses are BC and QR, and BC = QR.",
          "hi": "A और P पर बने समकोणों के सामने की भुजाएँ BC और QR कर्ण हैं। दिया है कि BC = QR।",
          "pa": "A ਅਤੇ P ’ਤੇ ਬਣੇ ਸਮਕੋਣਾਂ ਦੇ ਸਾਹਮਣੇ ਵਾਲੀਆਂ ਭੁਜਾਵਾਂ BC ਅਤੇ QR ਕਰਣ ਹਨ। ਸਾਨੂੰ ਦਿੱਤਾ ਹੈ ਕਿ BC = QR।"
        },
        {
          "sourceMasked": "We also know AB = PQ. A right angle, an equal hypotenuse and one equal side give RHS.",
          "hi": "AB = PQ भी दिया है। दोनों त्रिभुजों में समकोण, बराबर कर्ण और एक बराबर भुजा है। इसलिए RHS लागू होता है।",
          "pa": "AB = PQ ਵੀ ਦਿੱਤਾ ਹੈ। ਦੋਵੇਂ ਤਿਕੋਣਾਂ ਵਿੱਚ ਸਮਕੋਣ, ਬਰਾਬਰ ਕਰਣ ਤੇ ਇੱਕ ਬਰਾਬਰ ਭੁਜਾ ਹੈ। ਇਸ ਲਈ RHS ਲਾਗੂ ਹੁੰਦਾ ਹੈ।"
        }
      ]
    },
  "GEO-TMP-GAP-W10-CP004-SAS-CRITERION-V1": {
      "question": {
        "sourceMasked": "In quadrilateral ABCD, AB ∥ CD and AB = CD. With AC drawn, which rule directly proves △ABC ≅ △CDA?",
        "hi": "चतुर्भुज ABCD में AB ∥ CD और AB = CD है। विकर्ण AC खींचने पर किस नियम से सीधे △ABC ≅ △CDA सिद्ध होता है?",
        "pa": "ਚਤੁਰਭੁਜ ABCD ਵਿੱਚ AB ∥ CD ਅਤੇ AB = CD ਹੈ। ਵਿਕਰਣ AC ਖਿੱਚਣ ’ਤੇ ਕਿਹੜੇ ਨਿਯਮ ਨਾਲ ਸਿੱਧੇ ਤੌਰ ’ਤੇ △ABC ≅ △CDA ਸਾਬਤ ਹੁੰਦਾ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "AC cuts the parallel sides AB and CD. The alternate interior angles are equal, so ∠BAC = ∠DCA.",
          "hi": "AC समांतर भुजाओं AB और CD को काटता है। एकांतर अंतः कोण बराबर हैं, इसलिए ∠BAC = ∠DCA।",
          "pa": "AC ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ AB ਅਤੇ CD ਨੂੰ ਕੱਟਦਾ ਹੈ। ਇੱਕਾਂਤਰ ਅੰਦਰੂਨੀ ਕੋਣ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ ∠BAC = ∠DCA।"
        },
        {
          "sourceMasked": "AB = CD and both triangles share AC. The equal angles lie between these sides, so SAS applies.",
          "hi": "AB = CD है और AC दोनों त्रिभुजों की साझी भुजा है। बराबर कोण इन्हीं भुजाओं के बीच हैं, इसलिए SAS लागू होता है।",
          "pa": "AB = CD ਹੈ ਤੇ AC ਦੋਵਾਂ ਤਿਕੋਣਾਂ ਦੀ ਸਾਂਝੀ ਭੁਜਾ ਹੈ। ਬਰਾਬਰ ਕੋਣ ਇਨ੍ਹਾਂ ਭੁਜਾਵਾਂ ਦੇ ਵਿਚਕਾਰ ਹਨ, ਇਸ ਲਈ SAS ਲਾਗੂ ਹੁੰਦਾ ਹੈ।"
        }
      ]
    },
  "GEO-TMP-CP004-CPCT-CORRESPONDENCE-V1": {
      "question": {
        "sourceMasked": "In triangles ABC and PQR, AB = PQ, AC = PR and BC = QR. Which angle in triangle PQR corresponds to ∠C?",
        "hi": "त्रिभुज ABC और PQR में AB = PQ, AC = PR और BC = QR है। त्रिभुज PQR का कौन सा कोण ∠C के संगत है?",
        "pa": "ਤਿਕੋਣਾਂ ABC ਅਤੇ PQR ਵਿੱਚ AB = PQ, AC = PR ਅਤੇ BC = QR ਹੈ। ਤਿਕੋਣ PQR ਦਾ ਕਿਹੜਾ ਕੋਣ ∠C ਦੇ ਸੰਗਤ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "All three pairs of sides are equal, so the triangles are congruent by SSS.",
          "hi": "तीनों संगत भुजाएँ बराबर हैं, इसलिए SSS से दोनों त्रिभुज सर्वांगसम हैं।",
          "pa": "ਤਿੰਨੇ ਸੰਗਤ ਭੁਜਾਵਾਂ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ SSS ਅਨੁਸਾਰ ਦੋਵੇਂ ਤਿਕੋਣ ਸਰਵਾਂਗਸਮ ਹਨ।"
        },
        {
          "sourceMasked": "AC and BC meet at C. Their matching sides PR and QR meet at R. So ∠C corresponds to ∠R.",
          "hi": "AC और BC बिंदु C पर मिलती हैं। इनकी संगत भुजाएँ PR और QR बिंदु R पर मिलती हैं। इसलिए ∠C का संगत कोण ∠R है।",
          "pa": "AC ਅਤੇ BC ਬਿੰਦੂ C ’ਤੇ ਮਿਲਦੀਆਂ ਹਨ। ਇਨ੍ਹਾਂ ਦੀਆਂ ਸੰਗਤ ਭੁਜਾਵਾਂ PR ਅਤੇ QR ਬਿੰਦੂ R ’ਤੇ ਮਿਲਦੀਆਂ ਹਨ। ਇਸ ਲਈ ∠C ਦਾ ਸੰਗਤ ਕੋਣ ∠R ਹੈ।"
        }
      ]
    },
  "GEO-TMP-GAP-W10-CP004-INVALID-CONGRUENCE-CRITERION-V1": {
      "question": {
        "sourceMasked": "Which of the following is not a general rule for triangle congruence?",
        "hi": "इनमें से कौन सा त्रिभुजों की सर्वांगसमता का सामान्य नियम नहीं है?",
        "pa": "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਤਿਕੋਣਾਂ ਦੀ ਸਰਵਾਂਗਸਮਤਾ ਦਾ ਆਮ ਨਿਯਮ ਨਹੀਂ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "In SSA, two sides and an angle are given. The angle is opposite one of those sides.",
          "hi": "SSA में दो भुजाएँ और उनमें से एक के सामने का कोण दिया होता है।",
          "pa": "SSA ਵਿੱਚ ਦੋ ਭੁਜਾਵਾਂ ਅਤੇ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੱਕ ਦੇ ਸਾਹਮਣੇ ਵਾਲਾ ਕੋਣ ਦਿੱਤਾ ਹੁੰਦਾ ਹੈ।"
        },
        {
          "sourceMasked": "Sometimes two different triangles fit those measurements. So SSA alone does not always prove congruence.",
          "hi": "कभी-कभी इन्हीं मापों से दो अलग-अलग त्रिभुज बन सकते हैं। इसलिए केवल SSA से हमेशा सर्वांगसमता सिद्ध नहीं होती।",
          "pa": "ਕਈ ਵਾਰ ਇੱਕੋ ਮਾਪਾਂ ਨਾਲ ਦੋ ਵੱਖਰੇ ਤਿਕੋਣ ਬਣ ਸਕਦੇ ਹਨ। ਇਸ ਲਈ ਸਿਰਫ਼ SSA ਨਾਲ ਹਮੇਸ਼ਾ ਸਰਵਾਂਗਸਮਤਾ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦੀ।"
        }
      ]
    },
  "GEO-TMP-GAP-W10-CP004-CONGRUENCE-EVIDENCE-SUFFICIENCY-V1": {
      "question": {
        "sourceMasked": "In triangles ABC and PQR, AB = PQ = {{0}} cm and BC = QR = {{1}} cm. Each triangle has perimeter {{2}} cm. Can these facts prove congruence?",
        "hi": "त्रिभुज ABC और PQR में AB = PQ = {{0}} cm और BC = QR = {{1}} cm है। हर त्रिभुज का परिमाप {{2}} cm है। क्या इन तथ्यों से सर्वांगसमता सिद्ध होती है?",
        "pa": "ਤਿਕੋਣਾਂ ABC ਅਤੇ PQR ਵਿੱਚ AB = PQ = {{0}} cm ਅਤੇ BC = QR = {{1}} cm ਹੈ। ਹਰ ਤਿਕੋਣ ਦਾ ਘੇਰਾ {{2}} cm ਹੈ। ਕੀ ਇਸ ਜਾਣਕਾਰੀ ਨਾਲ ਸਰਵਾਂਗਸਮਤਾ ਸਾਬਤ ਹੁੰਦੀ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "Subtract the two known lengths from each perimeter. AC = PR = {{0}} − {{1}} − {{2}} = {{3}} cm.",
          "hi": "हर त्रिभुज के परिमाप से दोनों दी गई भुजाओं की लंबाइयाँ घटाएँ। AC = PR = {{0}} − {{1}} − {{2}} = {{3}} cm।",
          "pa": "ਹਰ ਤਿਕੋਣ ਦੇ ਘੇਰੇ ਵਿੱਚੋਂ ਦੋਵੇਂ ਦਿੱਤੀਆਂ ਭੁਜਾਵਾਂ ਦੀਆਂ ਲੰਬਾਈਆਂ ਘਟਾਓ। AC = PR = {{0}} − {{1}} − {{2}} = {{3}} cm।"
        },
        {
          "sourceMasked": "Now AB = PQ, BC = QR and AC = PR. All three pairs match, so the triangles are congruent by SSS.",
          "hi": "अब AB = PQ, BC = QR और AC = PR है। तीनों संगत भुजाएँ बराबर हैं, इसलिए SSS से दोनों त्रिभुज सर्वांगसम हैं।",
          "pa": "ਹੁਣ AB = PQ, BC = QR ਅਤੇ AC = PR ਹੈ। ਤਿੰਨੇ ਸੰਗਤ ਭੁਜਾਵਾਂ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ SSS ਅਨੁਸਾਰ ਦੋਵੇਂ ਤਿਕੋਣ ਸਰਵਾਂਗਸਮ ਹਨ।"
        }
      ]
    }
}
) as Readonly<Record<string, GeometryPrototypeEditorialTemplateV2>>;
