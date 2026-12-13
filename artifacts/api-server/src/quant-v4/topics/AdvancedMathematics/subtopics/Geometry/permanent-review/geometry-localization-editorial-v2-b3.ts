import type { GeometryPrototypeEditorialTemplateV2 } from "./geometry-localization-editorial-v2-types";

export const GEO_LOCALIZATION_EDITORIAL_TEMPLATES_V2_B3 = Object.freeze(
{
  "GEO-TMP-CP007-HYPOTENUSE-MEDIAN-V1": {
      "question": {
        "sourceMasked": "Triangle ABC is right-angled at A. M is the midpoint of hypotenuse BC, and BC = {{0}} cm. Find AM.",
        "hi": "त्रिभुज ABC, A पर समकोण है। M, कर्ण BC का मध्यबिंदु है और BC = {{0}} cm है। AM ज्ञात कीजिए।",
        "pa": "ਤਿਕੋਣ ABC, A ਉੱਤੇ ਸਮਕੋਣ ਹੈ। M, ਕਰਣ BC ਦਾ ਮੱਧਬਿੰਦੂ ਹੈ ਅਤੇ BC = {{0}} cm ਹੈ। AM ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "In a right triangle, the midpoint of the hypotenuse is equally distant from all three vertices.",
          "hi": "समकोण त्रिभुज में कर्ण का मध्यबिंदु तीनों शीर्षों से समान दूरी पर होता है।",
          "pa": "ਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ ਕਰਣ ਦਾ ਮੱਧਬਿੰਦੂ ਤਿੰਨਾਂ ਸਿਰਿਆਂ ਤੋਂ ਬਰਾਬਰ ਦੂਰੀ ਉੱਤੇ ਹੁੰਦਾ ਹੈ।"
        },
        {
          "sourceMasked": "M halves BC, so AM = BM = CM. AM = {{0}} ÷ {{1}} = {{2}} cm.",
          "hi": "M भुजा BC का मध्यबिंदु है, इसलिए AM = BM = CM। AM = {{0}} ÷ {{1}} = {{2}} cm.",
          "pa": "M ਭੁਜਾ BC ਦਾ ਮੱਧ ਬਿੰਦੂ ਹੈ, ਇਸ ਲਈ AM = BM = CM। AM = {{0}} ÷ {{1}} = {{2}} cm."
        }
      ]
    },
  "GEO-TMP-GAP-W11-CP007-RIGHT-CIRCUMCENTRE-MIDPOINT-V1": {
      "question": {
        "sourceMasked": "Triangle ABC is right-angled at A and M is the midpoint of hypotenuse BC. Which standard triangle centre is M?",
        "hi": "त्रिभुज ABC, A पर समकोण है और M, कर्ण BC का मध्यबिंदु है। M त्रिभुज का कौन-सा मानक केंद्र है?",
        "pa": "ਤਿਕੋਣ ABC, A ਉੱਤੇ ਸਮਕੋਣ ਹੈ ਅਤੇ M, ਕਰਣ BC ਦਾ ਮੱਧਬਿੰਦੂ ਹੈ। M ਤਿਕੋਣ ਦਾ ਕਿਹੜਾ ਮਿਆਰੀ ਕੇਂਦਰ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "The midpoint of the hypotenuse of a right triangle is equally distant from all three vertices.",
          "hi": "समकोण त्रिभुज में कर्ण का मध्यबिंदु तीनों शीर्षों से समान दूरी पर होता है।",
          "pa": "ਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ ਕਰਣ ਦਾ ਮੱਧਬਿੰਦੂ ਤਿੰਨਾਂ ਸਿਰਿਆਂ ਤੋਂ ਬਰਾਬਰ ਦੂਰੀ ਉੱਤੇ ਹੁੰਦਾ ਹੈ।"
        },
        {
          "sourceMasked": "A circle centred at that midpoint passes through all three vertices. This makes the midpoint the circumcentre.",
          "hi": "इस मध्यबिंदु को केंद्र मानकर खींचा गया वृत्त तीनों शीर्षों से गुज़रता है। इसलिए यही परिकेंद्र है।",
          "pa": "ਇਸ ਮੱਧ ਬਿੰਦੂ ਨੂੰ ਕੇਂਦਰ ਮੰਨ ਕੇ ਖਿੱਚਿਆ ਚੱਕਰ ਤਿੰਨਾਂ ਸਿਖਰਾਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ। ਇਸ ਲਈ ਇਹੀ ਪਰਿਕੇਂਦਰ ਹੈ।"
        }
      ]
    },
  "GEO-TMP-CP008-FOURTH-ANGLE-V1": {
      "question": {
        "sourceMasked": "In a convex quadrilateral ABCD, ∠A = {{0}}°, ∠B = {{1}}° and ∠C = {{2}}°. Find ∠D.",
        "hi": "उत्तल चतुर्भुज ABCD में ∠A = {{0}}°, ∠B = {{1}}° और ∠C = {{2}}° हैं। ∠D ज्ञात कीजिए।",
        "pa": "ਉੱਤਲ ਚਤੁਰਭੁਜ ABCD ਵਿੱਚ ∠A = {{0}}°, ∠B = {{1}}° ਅਤੇ ∠C = {{2}}° ਹਨ। ∠D ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "A diagonal splits the quadrilateral into two triangles. Their angles add up to {{0}} × {{1}}° = {{2}}°.",
          "hi": "एक विकर्ण चतुर्भुज को दो त्रिभुजों में बाँटता है। इसलिए कोणों का योग {{0}} × {{1}}° = {{2}}° है।",
          "pa": "ਇੱਕ ਵਿਕਰਣ ਚਤੁਰਭੁਜ ਨੂੰ ਦੋ ਤਿਕੋਣਾਂ ਵਿੱਚ ਵੰਡਦਾ ਹੈ। ਇਸ ਲਈ ਕੋਣਾਂ ਦਾ ਜੋੜ {{0}} × {{1}}° = {{2}}° ਹੈ।"
        },
        {
          "sourceMasked": "Therefore ∠D = {{0}}° − ({{1}}° + {{2}}° + {{3}}°) = {{4}}° − {{5}}° = {{6}}°.",
          "hi": "अतः ∠D = {{0}}° − ({{1}}° + {{2}}° + {{3}}°) = {{4}}° − {{5}}° = {{6}}°।",
          "pa": "ਇਸ ਲਈ ∠D = {{0}}° − ({{1}}° + {{2}}° + {{3}}°) = {{4}}° − {{5}}° = {{6}}°।"
        }
      ]
    },
  "GEO-TMP-CP008-PARALLELOGRAM-DIAGONAL-V1": {
      "question": {
        "sourceMasked": "ABCD is a parallelogram whose diagonals AC and BD intersect at O. If AC = {{0}} cm, find AO.",
        "hi": "ABCD एक समांतर चतुर्भुज है, जिसके विकर्ण AC और BD, O पर मिलते हैं। यदि AC = {{0}} cm है, तो AO ज्ञात कीजिए।",
        "pa": "ABCD ਇੱਕ ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਹੈ, ਜਿਸਦੇ ਵਿਕਰਣ AC ਅਤੇ BD, O ਉੱਤੇ ਮਿਲਦੇ ਹਨ। ਜੇ AC = {{0}} cm ਹੈ, ਤਾਂ AO ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "Each diagonal of a parallelogram cuts the other in half. So AO = OC.",
          "hi": "समांतर चतुर्भुज का हर विकर्ण दूसरे को दो बराबर भागों में बाँटता है। इसलिए AO = OC।",
          "pa": "ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਦਾ ਹਰ ਵਿਕਰਣ ਦੂਜੇ ਨੂੰ ਦੋ ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡਦਾ ਹੈ। ਇਸ ਲਈ AO = OC।"
        },
        {
          "sourceMasked": "Hence AO = AC/{{0}} = {{1}}/{{2}} = {{3}} cm.",
          "hi": "अतः AO = AC/{{0}} = {{1}}/{{2}} = {{3}} cm।",
          "pa": "ਇਸ ਲਈ AO = AC/{{0}} = {{1}}/{{2}} = {{3}} cm।"
        }
      ]
    },
  "GEO-TMP-CP008-RHOMBUS-DIAGONAL-ANGLE-V1": {
      "question": {
        "sourceMasked": "ABCD is a rhombus whose diagonals AC and BD intersect at O. Find ∠AOB.",
        "hi": "ABCD एक समचतुर्भुज है, जिसके विकर्ण AC और BD, O पर मिलते हैं। ∠AOB ज्ञात कीजिए।",
        "pa": "ABCD ਇੱਕ ਸਮਚਤੁਰਭੁਜ ਹੈ, ਜਿਸਦੇ ਵਿਕਰਣ AC ਅਤੇ BD, O ਉੱਤੇ ਮਿਲਦੇ ਹਨ। ∠AOB ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "The diagonals of a rhombus are perpendicular to each other.",
          "hi": "समचतुर्भुज के विकर्ण एक-दूसरे पर लंब होते हैं।",
          "pa": "ਸਮਚਤੁਰਭੁਜ ਦੇ ਵਿਕਰਣ ਇੱਕ-ਦੂਜੇ ਉੱਤੇ ਲੰਬ ਹੁੰਦੇ ਹਨ।"
        },
        {
          "sourceMasked": "OA and OB lie along the two diagonals, so ∠AOB = {{0}}°.",
          "hi": "OA और OB दोनों विकर्णों के हिस्से हैं। इसलिए ∠AOB = {{0}}°।",
          "pa": "OA ਤੇ OB ਦੋਵਾਂ ਵਿਕਰਣਾਂ ਦੇ ਹਿੱਸੇ ਹਨ। ਇਸ ਲਈ ∠AOB = {{0}}°।"
        }
      ]
    },
  "GEO-TMP-GAP-W11-CP008-PARALLELOGRAM-PROPERTY-RECOGNITION-V1": {
      "question": {
        "sourceMasked": "A general parallelogram is being described. Which statement must always be true?",
        "hi": "एक सामान्य समांतर चतुर्भुज का वर्णन किया जा रहा है। कौन-सा कथन हमेशा सत्य होगा?",
        "pa": "ਇੱਕ ਆਮ ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਦਾ ਵਰਣਨ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਹਮੇਸ਼ਾ ਸਹੀ ਹੋਵੇਗਾ?"
      },
      "explanations": [
        {
          "sourceMasked": "A parallelogram has both pairs of opposite sides parallel.",
          "hi": "समांतर चतुर्भुज में दोनों जोड़ी सम्मुख भुजाएँ समांतर होती हैं।",
          "pa": "ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਵਿੱਚ ਦੋਵੇਂ ਜੋੜੀਆਂ ਵਿਰੁੱਧ ਭੁਜਾਵਾਂ ਸਮਾਂਤਰ ਹੁੰਦੀਆਂ ਹਨ।"
        },
        {
          "sourceMasked": "Opposite sides are also equal. A parallelogram need not have right angles or perpendicular diagonals.",
          "hi": "सम्मुख भुजाएँ बराबर भी होती हैं। सभी कोण समकोण हों या विकर्ण परस्पर लंब हों, यह ज़रूरी नहीं है।",
          "pa": "ਸਾਹਮਣੇ ਵਾਲੀਆਂ ਭੁਜਾਵਾਂ ਬਰਾਬਰ ਵੀ ਹੁੰਦੀਆਂ ਹਨ। ਸਾਰੇ ਕੋਣ ਸਮਕੋਣ ਹੋਣ ਜਾਂ ਵਿਕਰਣ ਇੱਕ ਦੂਜੇ ਉੱਤੇ ਲੰਬ ਹੋਣ, ਇਹ ਜ਼ਰੂਰੀ ਨਹੀਂ।"
        }
      ]
    },
  "GEO-TMP-GAP-W11-CP008-SQUARE-STRONGER-SUBTYPE-V1": {
      "question": {
        "sourceMasked": "For square ABCD, what is always true when diagonals AC and BD meet?",
        "hi": "वर्ग ABCD में जब विकर्ण AC और BD मिलते हैं, तब कौन-सी बात हमेशा सत्य होती है?",
        "pa": "ਵਰਗ ABCD ਵਿੱਚ ਜਦੋਂ ਵਿਕਰਣ AC ਅਤੇ BD ਮਿਲਦੇ ਹਨ, ਤਾਂ ਕਿਹੜੀ ਗੱਲ ਹਮੇਸ਼ਾ ਸਹੀ ਹੁੰਦੀ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "As in a rectangle, the diagonals of a square are equal and bisect each other. As in a rhombus, they meet at right angles.",
          "hi": "आयत की तरह वर्ग के विकर्ण बराबर हैं और एक-दूसरे को दो बराबर भागों में बाँटते हैं। समचतुर्भुज की तरह ये समकोण पर मिलते हैं।",
          "pa": "ਆਇਤ ਵਾਂਗ ਵਰਗ ਦੇ ਵਿਕਰਣ ਬਰਾਬਰ ਹਨ ਤੇ ਇੱਕ ਦੂਜੇ ਨੂੰ ਦੋ ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡਦੇ ਹਨ। ਸਮਚਤੁਰਭੁਜ ਵਾਂਗ ਇਹ ਸਮਕੋਣ ਉੱਤੇ ਮਿਲਦੇ ਹਨ।"
        },
        {
          "sourceMasked": "Therefore its diagonals are equal, they bisect each other, and they meet at {{0}}°.",
          "hi": "इसलिए उसके विकर्ण बराबर होते हैं, एक-दूसरे को समद्विभाजित करते हैं और {{0}}° पर मिलते हैं।",
          "pa": "ਇਸ ਲਈ ਉਸਦੇ ਵਿਕਰਣ ਬਰਾਬਰ ਹੁੰਦੇ ਹਨ, ਇੱਕ-ਦੂਜੇ ਨੂੰ ਅੱਧਾ ਕਰਦੇ ਹਨ ਅਤੇ {{0}}° ਉੱਤੇ ਮਿਲਦੇ ਹਨ।"
        }
      ]
    }
}
) as Readonly<Record<string, GeometryPrototypeEditorialTemplateV2>>;
