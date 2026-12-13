import type { GeometryPrototypeEditorialTemplateV2 } from "./geometry-localization-editorial-v2-types";

export const GEO_LOCALIZATION_EDITORIAL_TEMPLATES_V2_D2 = Object.freeze(
{
  "GEO-TMP-GAP-W2-CP014-COMMON-TANGENT-SIMILARITY-V1": {
      "question": {
        "sourceMasked": "A common tangent from P touches two externally touching circles at D and C. The centres N and M are collinear with P, N lying between P and M. The larger circle has radius {{0}} cm and PC = {{1}} cm. What is the radius of the smaller circle?",
        "hi": "P से एक उभयनिष्ठ स्पर्शरेखा दो बाह्य रूप से स्पर्श करते वृत्तों को D और C पर छूती है। केंद्र N और M, P के साथ एक सीधी रेखा पर हैं और N, P तथा M के बीच है। बड़े वृत्त की त्रिज्या {{0}} cm है और PC = {{1}} cm है। छोटे वृत्त की त्रिज्या कितनी है?",
        "pa": "P ਤੋਂ ਇੱਕ ਸਾਂਝੀ ਸਪਰਸ਼ ਰੇਖਾ ਦੋ ਬਾਹਰੀ ਤੌਰ ਤੇ ਛੂਹਦੇ ਵਰਤੁਲਾਂ ਨੂੰ D ਅਤੇ C ਉੱਤੇ ਛੂਹਦੀ ਹੈ। ਕੇਂਦਰ N ਅਤੇ M, P ਨਾਲ ਇੱਕ ਸਿੱਧੀ ਰੇਖਾ ਉੱਤੇ ਹਨ ਅਤੇ N, P ਅਤੇ M ਦੇ ਵਿਚਕਾਰ ਹੈ। ਵੱਡੇ ਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ {{0}} cm ਹੈ ਅਤੇ PC = {{1}} cm ਹੈ। ਛੋਟੇ ਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ ਕਿੰਨੀ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "The radius to C is perpendicular to the tangent, so in the right triangle PCM, PM² = {{0}}² + {{1}}², which gives PM = {{2}} cm.",
          "hi": "C तक की त्रिज्या स्पर्शरेखा पर लंब है, इसलिए समकोण त्रिभुज PCM में PM² = {{0}}² + {{1}}², जिससे PM = {{2}} cm मिलता है।",
          "pa": "C ਤੱਕ ਦੀ ਤ੍ਰਿਜਿਆ ਸਪਰਸ਼ ਰੇਖਾ ਉੱਤੇ ਲੰਬ ਹੈ, ਇਸ ਲਈ ਸਮਕੋਣ ਤਿਕੋਣ PCM ਵਿੱਚ PM² = {{0}}² + {{1}}², ਜਿਸ ਤੋਂ PM = {{2}} cm ਮਿਲਦਾ ਹੈ।"
        },
        {
          "sourceMasked": "The small and large tangent triangles are similar because each has a right angle and they share the angle at P.",
          "hi": "छोटा और बड़ा स्पर्श-त्रिभुज समरूप हैं, क्योंकि दोनों में एक समकोण है और P पर बना कोण समान है।",
          "pa": "ਛੋਟਾ ਅਤੇ ਵੱਡਾ ਸਪਰਸ਼-ਤਿਕੋਣ ਸਮਰੂਪ ਹਨ, ਕਿਉਂਕਿ ਦੋਵੇਂ ਵਿੱਚ ਇੱਕ ਸਮਕੋਣ ਹੈ ਅਤੇ P ਉੱਤੇ ਬਣਿਆ ਕੋਣ ਇੱਕੋ ਹੈ।"
        },
        {
          "sourceMasked": "Let the smaller radius be r. The centres are {{0}} + r apart, so PN = {{1}} − ({{2}} + r) = {{3}} − r.",
          "hi": "मान लीजिए छोटे वृत्त की त्रिज्या r है। केंद्रों के बीच की दूरी {{0}} + r है, इसलिए PN = {{1}} − ({{2}} + r) = {{3}} − r।",
          "pa": "ਮੰਨ ਲਓ ਛੋਟੇ ਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ r ਹੈ। ਕੇਂਦਰਾਂ ਵਿਚਕਾਰ ਦੂਰੀ {{0}} + r ਹੈ, ਇਸ ਲਈ PN = {{1}} − ({{2}} + r) = {{3}} − r।"
        },
        {
          "sourceMasked": "Similar triangles give r/{{0}} = PN/{{1}}, so {{2}}r = {{3}}({{4}} − r). Then {{5}}r = {{6}}, so r = {{7}} cm.",
          "hi": "समरूप त्रिभुजों से r/{{0}} = PN/{{1}}, इसलिए {{2}}r = {{3}}({{4}} − r)। तब {{5}}r = {{6}}, अतः r = {{7}} cm।",
          "pa": "ਸਮਰੂਪ ਤਿਕੋਣਾਂ ਤੋਂ r/{{0}} = PN/{{1}}, ਇਸ ਲਈ {{2}}r = {{3}}({{4}} − r)। ਤਦ {{5}}r = {{6}}, ਇਸ ਲਈ r = {{7}} cm।"
        }
      ]
    },
  "GEO-TMP-GAP-W2-CP014-TANGENT-CENTRAL-INSCRIBED-V1": {
      "question": {
        "sourceMasked": "PA and PB are tangents from P to a circle, touching at A and B. A point C is taken on the major arc AB. If ∠APB is {{0}}°, what is ∠ACB?",
        "hi": "P से PA और PB वृत्त की स्पर्शरेखाएँ हैं, जो A और B पर छूती हैं। बिंदु C, बड़े चाप AB पर है। यदि ∠APB = {{0}}° है, तो ∠ACB कितना है?",
        "pa": "P ਤੋਂ PA ਅਤੇ PB ਵਰਤੁਲ ਦੀਆਂ ਸਪਰਸ਼ ਰੇਖਾਵਾਂ ਹਨ, ਜੋ A ਅਤੇ B ਉੱਤੇ ਛੂਹਦੀਆਂ ਹਨ। ਬਿੰਦੂ C, ਵੱਡੇ ਚਾਪ AB ਉੱਤੇ ਹੈ। ਜੇ ∠APB = {{0}}° ਹੈ, ਤਾਂ ∠ACB ਕਿੰਨਾ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "The radii to A and B are perpendicular to the tangents, so the central angle ∠AOB and ∠APB are supplementary.",
          "hi": "A और B तक की त्रिज्याएँ स्पर्शरेखाओं पर लंब हैं, इसलिए केंद्रीय कोण ∠AOB और ∠APB संपूरक हैं।",
          "pa": "A ਅਤੇ B ਤੱਕ ਦੀਆਂ ਤ੍ਰਿਜਿਆਵਾਂ ਸਪਰਸ਼ ਰੇਖਾਵਾਂ ਉੱਤੇ ਲੰਬ ਹਨ, ਇਸ ਲਈ ਕੇਂਦਰੀ ਕੋਣ ∠AOB ਅਤੇ ∠APB ਸੰਪੂਰਕ ਹਨ।"
        },
        {
          "sourceMasked": "Thus ∠AOB = {{0}}° − {{1}}° = {{2}}°.",
          "hi": "अतः ∠AOB = {{0}}° − {{1}}° = {{2}}°।",
          "pa": "ਇਸ ਲਈ ∠AOB = {{0}}° − {{1}}° = {{2}}°।"
        },
        {
          "sourceMasked": "An angle at the circumference subtended by chord AB is half the central angle on the same chord, so ∠ACB = {{0}}°.",
          "hi": "जीवा AB द्वारा परिधि पर बना कोण उसी जीवा के केंद्रीय कोण का आधा होता है, इसलिए ∠ACB = {{0}}°।",
          "pa": "ਜੀਵਾ AB ਵੱਲੋਂ ਪਰਿਧੀ ਉੱਤੇ ਬਣਿਆ ਕੋਣ ਉਸੇ ਜੀਵਾ ਦੇ ਕੇਂਦਰੀ ਕੋਣ ਦਾ ਅੱਧਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ∠ACB = {{0}}°।"
        }
      ]
    },
  "GEO-TMP-GAP-W5-CP014-PARALLELOGRAM-EXTENSION-MIDPOINT-V1": {
      "question": {
        "sourceMasked": "In parallelogram MNOP, side MN is produced to Q with MN = NQ. The line PQ intersects ON at R. Given ON = {{0}} cm, what is OR?",
        "hi": "समांतर चतुर्भुज MNOP में भुजा MN को Q तक बढ़ाया गया है और MN = NQ है। रेखा PQ, ON को R पर काटती है। यदि ON = {{0}} cm है, तो OR कितना है?",
        "pa": "ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ MNOP ਵਿੱਚ ਭੁਜਾ MN ਨੂੰ Q ਤੱਕ ਵਧਾਇਆ ਗਿਆ ਹੈ ਅਤੇ MN = NQ ਹੈ। ਰੇਖਾ PQ, ON ਨੂੰ R ਉੱਤੇ ਕੱਟਦੀ ਹੈ। ਜੇ ON = {{0}} cm ਹੈ, ਤਾਂ OR ਕਿੰਨਾ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "Since MNOP is a parallelogram, OP is parallel to MN and OP = MN. Given MN = NQ, we also have OP = NQ.",
          "hi": "MNOP समांतर चतुर्भुज है, इसलिए OP ∥ MN और OP = MN। MN = NQ दिया है, अतः OP = NQ भी है।",
          "pa": "MNOP ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਹੈ, ਇਸ ਲਈ OP ∥ MN ਅਤੇ OP = MN। MN = NQ ਦਿੱਤਾ ਹੈ, ਇਸ ਲਈ OP = NQ ਵੀ ਹੈ।"
        },
        {
          "sourceMasked": "Because OP is parallel to NQ, the two transversals through R give two equal angle pairs. Thus triangles POR and QNR are congruent by ASA.",
          "hi": "OP ∥ NQ होने से R से गुजरने वाली दो तिर्यक रेखाएँ दो बराबर कोण-युग्म देती हैं। इसलिए त्रिभुज POR और QNR, ASA से सर्वांगसम हैं।",
          "pa": "OP ∥ NQ ਹੋਣ ਕਰਕੇ R ਵਿੱਚੋਂ ਲੰਘਣ ਵਾਲੀਆਂ ਦੋ ਤਿਰਛੀਆਂ ਰੇਖਾਵਾਂ ਦੋ ਬਰਾਬਰ ਕੋਣ-ਜੋੜੇ ਦਿੰਦੀਆਂ ਹਨ। ਇਸ ਲਈ ਤਿਕੋਣ POR ਅਤੇ QNR, ASA ਨਾਲ ਸਰਵਾਂਗਸਮ ਹਨ।"
        },
        {
          "sourceMasked": "By corresponding parts of congruent triangles, OR = RN. Hence R is the midpoint of ON, so OR = {{0}}/{{1}} = {{2}} cm.",
          "hi": "सर्वांगसम त्रिभुजों के संगत भागों से OR = RN। अतः R, ON का मध्यबिंदु है और OR = {{0}}/{{1}} = {{2}} cm।",
          "pa": "ਸਰਵਾਂਗਸਮ ਤਿਕੋਣਾਂ ਦੇ ਸੰਗਤ ਭਾਗਾਂ ਤੋਂ OR = RN। ਇਸ ਲਈ R, ON ਦਾ ਮੱਧਬਿੰਦੂ ਹੈ ਅਤੇ OR = {{0}}/{{1}} = {{2}} cm।"
        }
      ]
    },
  "GEO-TMP-GAP-W5-CP014-EQUAL-PARALLEL-DIAGONAL-CPCT-V1": {
      "question": {
        "sourceMasked": "ABCD is a quadrilateral with AB parallel to CD and AB equal to CD. AC is a diagonal. If DA = {{0}} cm, what is BC?",
        "hi": "ABCD एक चतुर्भुज है जिसमें AB ∥ CD और AB = CD है। AC एक विकर्ण है। यदि DA = {{0}} cm है, तो BC कितना है?",
        "pa": "ABCD ਇੱਕ ਚਤੁਰਭੁਜ ਹੈ ਜਿਸ ਵਿੱਚ AB ∥ CD ਅਤੇ AB = CD ਹੈ। AC ਇੱਕ ਵਿਕਰਣ ਹੈ। ਜੇ DA = {{0}} cm ਹੈ, ਤਾਂ BC ਕਿੰਨਾ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "Since AB is parallel to CD, diagonal AC makes equal alternate interior angles: ∠BAC = ∠DCA.",
          "hi": "AB ∥ CD होने से विकर्ण AC के साथ एकांतर अंतः कोण बराबर हैं: ∠BAC = ∠DCA।",
          "pa": "AB ∥ CD ਹੋਣ ਕਰਕੇ ਵਿਕਰਣ AC ਨਾਲ ਇੱਕਾਂਤਰ ਅੰਦਰੂਨੀ ਕੋਣ ਬਰਾਬਰ ਹਨ: ∠BAC = ∠DCA।"
        },
        {
          "sourceMasked": "Now AB = CD, AC is common to both triangles, and the included angles are equal. Therefore triangles BAC and DCA are congruent by SAS.",
          "hi": "अब AB = CD, AC दोनों त्रिभुजों की सामान्य भुजा है और बीच के कोण बराबर हैं। इसलिए त्रिभुज BAC और DCA, SAS से सर्वांगसम हैं।",
          "pa": "ਹੁਣ AB = CD, AC ਦੋਵੇਂ ਤਿਕੋਣਾਂ ਦੀ ਸਾਂਝੀ ਭੁਜਾ ਹੈ ਅਤੇ ਵਿਚਕਾਰਲੇ ਕੋਣ ਬਰਾਬਰ ਹਨ। ਇਸ ਲਈ ਤਿਕੋਣ BAC ਅਤੇ DCA, SAS ਨਾਲ ਸਰਵਾਂਗਸਮ ਹਨ।"
        },
        {
          "sourceMasked": "So their corresponding sides BC and DA are equal. Since AD = {{0}} cm, BC = {{1}} cm.",
          "hi": "अतः उनकी संगत भुजाएँ BC और DA बराबर हैं। AD = {{0}} cm है, इसलिए BC = {{1}} cm।",
          "pa": "ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀਆਂ ਸੰਗਤ ਭੁਜਾਵਾਂ BC ਅਤੇ DA ਬਰਾਬਰ ਹਨ। AD = {{0}} cm ਹੈ, ਇਸ ਲਈ BC = {{1}} cm।"
        }
      ]
    }
}
) as Readonly<Record<string, GeometryPrototypeEditorialTemplateV2>>;
