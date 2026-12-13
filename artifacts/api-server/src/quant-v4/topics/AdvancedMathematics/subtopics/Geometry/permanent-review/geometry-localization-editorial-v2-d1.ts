import type { GeometryPrototypeEditorialTemplateV2 } from "./geometry-localization-editorial-v2-types";

export const GEO_LOCALIZATION_EDITORIAL_TEMPLATES_V2_D1 = Object.freeze(
{
  "GEO-TMP-CP013-INTERSECTING-CHORDS-V1": {
      "question": {
        "sourceMasked": "Chords AB and CD intersect at P inside a circle. If PA = {{0}} cm, PB = {{1}} cm and PC = {{2}} cm, find PD.",
        "hi": "वृत्त के भीतर जीवाएँ AB और CD, P पर प्रतिच्छेद करती हैं। यदि PA = {{0}} cm, PB = {{1}} cm और PC = {{2}} cm हैं, तो PD ज्ञात कीजिए।",
        "pa": "ਵਰਤੁਲ ਦੇ ਅੰਦਰ ਜੀਵਾਵਾਂ AB ਅਤੇ CD, P ਉੱਤੇ ਇੱਕ-ਦੂਜੇ ਨੂੰ ਕੱਟਦੀਆਂ ਹਨ। ਜੇ PA = {{0}} cm, PB = {{1}} cm ਅਤੇ PC = {{2}} cm ਹਨ, ਤਾਂ PD ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "Pair the two parts of each chord. Multiply the lengths on AB and do the same on CD. The products are equal. PA × PB = PC × PD.",
          "hi": "हर जीवा के दोनों हिस्सों की लंबाइयाँ आपस में गुणा करें। दोनों जीवाओं के लिए गुणनफल बराबर है। PA × PB = PC × PD.",
          "pa": "ਹਰ ਜੀਵਾ ਦੇ ਦੋਵਾਂ ਹਿੱਸਿਆਂ ਦੀਆਂ ਲੰਬਾਈਆਂ ਆਪਸ ਵਿੱਚ ਗੁਣਾ ਕਰੋ। ਦੋਵਾਂ ਜੀਵਾਵਾਂ ਲਈ ਗੁਣਨਫਲ ਬਰਾਬਰ ਹੈ। PA × PB = PC × PD."
        },
        {
          "sourceMasked": "So {{0}} × {{1}} = {{2}} × PD, giving PD = {{3}}/{{4}} = {{5}} cm.",
          "hi": "अतः {{0}} × {{1}} = {{2}} × PD, जिससे PD = {{3}}/{{4}} = {{5}} cm।",
          "pa": "ਇਸ ਲਈ {{0}} × {{1}} = {{2}} × PD, ਜਿਸ ਤੋਂ PD = {{3}}/{{4}} = {{5}} cm।"
        }
      ]
    },
  "GEO-TMP-CP013-SECANT-SECANT-V1": {
      "question": {
        "sourceMasked": "From an external point P, two secants PAB and PCD meet the same circle, with A and C the nearer points. If PA = {{0}} cm, PB = {{1}} cm, and PC = {{2}} cm, find the whole secant PD.",
        "hi": "बाह्य बिंदु P से दो छेदक PAB और PCD एक ही वृत्त को काटते हैं; A और C निकट वाले बिंदु हैं। यदि PA = {{0}} cm, PB = {{1}} cm और PC = {{2}} cm हैं, तो पूरी छेदक PD ज्ञात कीजिए।",
        "pa": "ਬਾਹਰੀ ਬਿੰਦੂ P ਤੋਂ ਦੋ ਛੇਦਕ PAB ਅਤੇ PCD ਇੱਕੋ ਵਰਤੁਲ ਨੂੰ ਕੱਟਦੇ ਹਨ; A ਅਤੇ C ਨੇੜਲੇ ਬਿੰਦੂ ਹਨ। ਜੇ PA = {{0}} cm, PB = {{1}} cm ਅਤੇ PC = {{2}} cm ਹਨ, ਤਾਂ ਪੂਰੀ ਛੇਦਕ PD ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "PA and PC are the outside parts. PB and PD are the full lengths. Multiply each outside part by its full length.",
          "hi": "PA और PC बाहरी हिस्से हैं। PB और PD पूरी लंबाइयाँ हैं। हर बाहरी हिस्से को उसी की पूरी लंबाई से गुणा करें।",
          "pa": "PA ਤੇ PC ਬਾਹਰਲੇ ਹਿੱਸੇ ਹਨ। PB ਤੇ PD ਪੂਰੀਆਂ ਲੰਬਾਈਆਂ ਹਨ। ਹਰ ਬਾਹਰਲੇ ਹਿੱਸੇ ਨੂੰ ਉਸ ਦੀ ਪੂਰੀ ਲੰਬਾਈ ਨਾਲ ਗੁਣਾ ਕਰੋ।"
        },
        {
          "sourceMasked": "The products are equal. PA × PB = PC × PD. PD = ({{0}} × {{1}}) ÷ {{2}} = {{3}} cm.",
          "hi": "दोनों गुणनफल बराबर हैं। PA × PB = PC × PD. PD = ({{0}} × {{1}}) ÷ {{2}} = {{3}} cm.",
          "pa": "ਦੋਵੇਂ ਗੁਣਨਫਲ ਬਰਾਬਰ ਹਨ। PA × PB = PC × PD. PD = ({{0}} × {{1}}) ÷ {{2}} = {{3}} cm."
        }
      ]
    },
  "GEO-TMP-GAP-W12-CP013-REVERSE-UNKNOWN-EXTERNAL-SECANT-V1": {
      "question": {
        "sourceMasked": "Two secants are drawn from P outside a circle. The first has x cm outside and {{0}} cm inside the circle. The second has {{1}} cm outside and {{2}} cm inside. Find x.",
        "hi": "वृत्त के बाहर बिंदु P से दो छेदक खींचे गए हैं। पहले का बाहरी भाग x cm और अंदर का भाग {{0}} cm है। दूसरे का बाहरी भाग {{1}} cm और अंदर का भाग {{2}} cm है। x ज्ञात कीजिए।",
        "pa": "ਚੱਕਰ ਤੋਂ ਬਾਹਰ ਬਿੰਦੂ P ਤੋਂ ਦੋ ਛੇਦਕ ਖਿੱਚੇ ਗਏ ਹਨ। ਪਹਿਲੇ ਦਾ ਬਾਹਰਲਾ ਹਿੱਸਾ x cm ਤੇ ਅੰਦਰਲਾ ਹਿੱਸਾ {{0}} cm ਹੈ। ਦੂਜੇ ਦਾ ਬਾਹਰਲਾ ਹਿੱਸਾ {{1}} cm ਤੇ ਅੰਦਰਲਾ ਹਿੱਸਾ {{2}} cm ਹੈ। x ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "For the second secant, multiply the outside length by the full length. {{0}} × ({{1}} + {{2}}) = {{3}}.",
          "hi": "दूसरे छेदक के बाहरी भाग को पूरी लंबाई से गुणा करें। {{0}} × ({{1}} + {{2}}) = {{3}}.",
          "pa": "ਦੂਜੇ ਛੇਦਕ ਦੇ ਬਾਹਰਲੇ ਹਿੱਸੇ ਨੂੰ ਪੂਰੀ ਲੰਬਾਈ ਨਾਲ ਗੁਣਾ ਕਰੋ। {{0}} × ({{1}} + {{2}}) = {{3}}."
        },
        {
          "sourceMasked": "The first secant gives the same product. x(x + {{0}}) = {{1}} = {{2}} × {{3}}. x = {{4}} cm.",
          "hi": "पहले छेदक के लिए भी यही गुणनफल मिलेगा। x(x + {{0}}) = {{1}} = {{2}} × {{3}}. x = {{4}} cm.",
          "pa": "ਪਹਿਲੇ ਛੇਦਕ ਲਈ ਵੀ ਇਹੀ ਗੁਣਨਫਲ ਮਿਲੇਗਾ। x(x + {{0}}) = {{1}} = {{2}} × {{3}}. x = {{4}} cm."
        }
      ]
    },
  "GEO-TMP-CP013-TANGENT-SECANT-V1": {
      "question": {
        "sourceMasked": "From an external point P, PT is tangent to a circle at T and secant PAB meets the circle first at A and then at B. If PA = {{0}} cm and the whole secant PB = {{1}} cm, find PT.",
        "hi": "बाह्य बिंदु P से PT, T पर वृत्त की स्पर्शरेखा है और छेदक PAB वृत्त को पहले A तथा फिर B पर काटती है। यदि PA = {{0}} cm और पूरी छेदक PB = {{1}} cm है, तो PT ज्ञात कीजिए।",
        "pa": "ਬਾਹਰੀ ਬਿੰਦੂ P ਤੋਂ PT, T ਉੱਤੇ ਵਰਤੁਲ ਦੀ ਸਪਰਸ਼ ਰੇਖਾ ਹੈ ਅਤੇ ਛੇਦਕ PAB ਵਰਤੁਲ ਨੂੰ ਪਹਿਲਾਂ A ਅਤੇ ਫਿਰ B ਉੱਤੇ ਕੱਟਦੀ ਹੈ। ਜੇ PA = {{0}} cm ਅਤੇ ਪੂਰੀ ਛੇਦਕ PB = {{1}} cm ਹੈ, ਤਾਂ PT ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "For a tangent and a secant from the same external point, PT² = PA × PB, where PB is the whole secant.",
          "hi": "एक ही बाह्य बिंदु से स्पर्शरेखा और छेदक के लिए PT² = PA × PB, जहाँ PB पूरी छेदक है।",
          "pa": "ਇੱਕੋ ਬਾਹਰੀ ਬਿੰਦੂ ਤੋਂ ਸਪਰਸ਼ ਰੇਖਾ ਅਤੇ ਛੇਦਕ ਲਈ PT² = PA × PB, ਜਿੱਥੇ PB ਪੂਰੀ ਛੇਦਕ ਹੈ।"
        },
        {
          "sourceMasked": "Take the positive square root because PT is a length. PT = √({{0}} × {{1}}) = √{{2}} = {{3}} cm.",
          "hi": "PT एक लंबाई है, इसलिए धनात्मक वर्गमूल लें। PT = √({{0}} × {{1}}) = √{{2}} = {{3}} cm.",
          "pa": "PT ਇੱਕ ਲੰਬਾਈ ਹੈ, ਇਸ ਲਈ ਧਨਾਤਮਕ ਵਰਗਮੂਲ ਲਓ। PT = √({{0}} × {{1}}) = √{{2}} = {{3}} cm."
        }
      ]
    },
  "GEO-TMP-CP014-CHORD-PYTHAGORAS-V1": {
      "question": {
        "sourceMasked": "In a circle with centre O, AB is a chord. OM is perpendicular to AB at M. If OA = {{0}} cm and OM = {{1}} cm, find AB.",
        "hi": "केंद्र O वाले वृत्त में AB एक जीवा है। OM, M पर AB पर लंब है। यदि OA = {{0}} cm और OM = {{1}} cm हैं, तो AB ज्ञात कीजिए।",
        "pa": "ਕੇਂਦਰ O ਵਾਲੇ ਵਰਤੁਲ ਵਿੱਚ AB ਇੱਕ ਜੀਵਾ ਹੈ। OM, M ਉੱਤੇ AB ਉੱਤੇ ਲੰਬ ਹੈ। ਜੇ OA = {{0}} cm ਅਤੇ OM = {{1}} cm ਹਨ, ਤਾਂ AB ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "Because OM is perpendicular to chord AB from the centre, M bisects the chord. So AM = MB.",
          "hi": "केंद्र O से जीवा AB पर OM लंब है, इसलिए M जीवा को समद्विभाजित करता है। अतः AM = MB।",
          "pa": "ਕੇਂਦਰ O ਤੋਂ ਜੀਵਾ AB ਉੱਤੇ OM ਲੰਬ ਹੈ, ਇਸ ਲਈ M ਜੀਵਾ ਨੂੰ ਅੱਧਾ ਕਰਦਾ ਹੈ। ਇਸ ਲਈ AM = MB।"
        },
        {
          "sourceMasked": "OA is the hypotenuse of right triangle OMA. Subtract the square of OM to find AM². AM² = {{0}}² − {{1}}² = {{2}}. AM = √{{3}} = {{4}} cm.",
          "hi": "समकोण त्रिभुज OMA में OA कर्ण है। AM² निकालने के लिए OA² में से OM² घटाएँ। AM² = {{0}}² − {{1}}² = {{2}}. AM = √{{3}} = {{4}} cm.",
          "pa": "ਸਮਕੋਣ ਤਿਕੋਣ OMA ਵਿੱਚ OA ਕਰਨ ਹੈ। AM² ਕੱਢਣ ਲਈ OA² ਵਿੱਚੋਂ OM² ਘਟਾਓ। AM² = {{0}}² − {{1}}² = {{2}}. AM = √{{3}} = {{4}} cm."
        },
        {
          "sourceMasked": "Therefore AB = AM + MB = {{0}} + {{1}} = {{2}} cm.",
          "hi": "अतः AB = AM + MB = {{0}} + {{1}} = {{2}} cm।",
          "pa": "ਇਸ ਲਈ AB = AM + MB = {{0}} + {{1}} = {{2}} cm।"
        }
      ]
    },
  "GEO-TMP-CP014-CYCLIC-ISOSCELES-V1": {
      "question": {
        "sourceMasked": "ABCD is a cyclic quadrilateral. ∠DAB = {{0}}°. Also, in triangle BCD, BC = CD. Find ∠CBD.",
        "hi": "ABCD एक चक्रीय चतुर्भुज है। ∠DAB = {{0}}° है। साथ ही त्रिभुज BCD में BC = CD है। ∠CBD ज्ञात कीजिए।",
        "pa": "ABCD ਇੱਕ ਚੱਕਰੀ ਚਤੁਰਭੁਜ ਹੈ। ∠DAB = {{0}}° ਹੈ। ਨਾਲ ਹੀ ਤਿਕੋਣ BCD ਵਿੱਚ BC = CD ਹੈ। ∠CBD ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "Opposite angles of a cyclic quadrilateral add to {{0}}°, so ∠BCD = {{1}}° − {{2}}° = {{3}}°.",
          "hi": "चक्रीय चतुर्भुज के सम्मुख कोणों का योग {{0}}° होता है, इसलिए ∠BCD = {{1}}° − {{2}}° = {{3}}°।",
          "pa": "ਚੱਕਰੀ ਚਤੁਰਭੁਜ ਦੇ ਵਿਰੁੱਧ ਕੋਣਾਂ ਦਾ ਜੋੜ {{0}}° ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ∠BCD = {{1}}° − {{2}}° = {{3}}°।"
        },
        {
          "sourceMasked": "Because BC = CD, triangle BCD is isosceles and its base angles at B and D are equal.",
          "hi": "BC = CD होने के कारण त्रिभुज BCD समद्विबाहु है और B तथा D पर उसके आधार कोण बराबर हैं।",
          "pa": "BC = CD ਹੋਣ ਕਰਕੇ ਤਿਕੋਣ BCD ਸਮਦਵਿਭੁਜ ਹੈ ਅਤੇ B ਅਤੇ D ਉੱਤੇ ਉਸਦੇ ਆਧਾਰ ਕੋਣ ਬਰਾਬਰ ਹਨ।"
        },
        {
          "sourceMasked": "Subtract the angle at C and divide the rest equally. ∠CBD = ({{0}}° − {{1}}°) ÷ {{2}} = {{3}}°.",
          "hi": "C का कोण घटाकर बचे हुए कोण को दो बराबर भागों में बाँटें। ∠CBD = ({{0}}° − {{1}}°) ÷ {{2}} = {{3}}°.",
          "pa": "C ਦਾ ਕੋਣ ਘਟਾ ਕੇ ਬਾਕੀ ਨੂੰ ਦੋ ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡੋ। ∠CBD = ({{0}}° − {{1}}°) ÷ {{2}} = {{3}}°."
        }
      ]
    },
  "GEO-TMP-CP014-TANGENT-TRIANGLE-V1": {
      "question": {
        "sourceMasked": "PT touches a circle with centre O at T. If ∠TOP = {{0}}°, find ∠OPT.",
        "hi": "PT केंद्र O वाले वृत्त को T पर स्पर्श करती है। यदि ∠TOP = {{0}}° है, तो ∠OPT ज्ञात कीजिए।",
        "pa": "PT ਕੇਂਦਰ O ਵਾਲੇ ਚੱਕਰ ਨੂੰ T ਉੱਤੇ ਛੂੰਹਦੀ ਹੈ। ਜੇ ∠TOP = {{0}}° ਹੈ, ਤਾਂ ∠OPT ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "The radius OT is perpendicular to tangent PT at the point of contact, so ∠OTP = {{0}}°.",
          "hi": "स्पर्श बिंदु T पर त्रिज्या OT, स्पर्शरेखा PT पर लंब है, इसलिए ∠OTP = {{0}}°।",
          "pa": "ਸਪਰਸ਼ ਬਿੰਦੂ T ਉੱਤੇ ਤ੍ਰਿਜਿਆ OT, ਸਪਰਸ਼ ਰੇਖਾ PT ਉੱਤੇ ਲੰਬ ਹੈ, ਇਸ ਲਈ ∠OTP = {{0}}°।"
        },
        {
          "sourceMasked": "The angles of triangle OPT add to {{0}}°. Therefore ∠OPT = {{1}}° − {{2}}° − {{3}}° = {{4}}°.",
          "hi": "त्रिभुज OPT के कोणों का योग {{0}}° है। अतः ∠OPT = {{1}}° − {{2}}° − {{3}}° = {{4}}°।",
          "pa": "ਤਿਕੋਣ OPT ਦੇ ਕੋਣਾਂ ਦਾ ਜੋੜ {{0}}° ਹੈ। ਇਸ ਲਈ ∠OPT = {{1}}° − {{2}}° − {{3}}° = {{4}}°।"
        }
      ]
    },
  "GEO-TMP-CP014-BPT-BISECTOR-V1": {
      "question": {
        "sourceMasked": "In triangle ABC, E lies on AB and F lies on AC with EF ∥ BC. AE = {{0}} cm, EB = {{1}} cm and AF = {{2}} cm. AD bisects ∠A and meets BC at D. If BD = {{3}} cm, find DC.",
        "hi": "त्रिभुज ABC में E, AB पर और F, AC पर है तथा EF ∥ BC है। AE = {{0}} cm, EB = {{1}} cm और AF = {{2}} cm है। AD, ∠A का समद्विभाजक है और BC को D पर काटता है। यदि BD = {{3}} cm है, तो DC ज्ञात कीजिए।",
        "pa": "ਤਿਕੋਣ ABC ਵਿੱਚ E, AB ਉੱਤੇ ਅਤੇ F, AC ਉੱਤੇ ਹੈ ਅਤੇ EF ∥ BC ਹੈ। AE = {{0}} cm, EB = {{1}} cm ਅਤੇ AF = {{2}} cm ਹੈ। AD, ∠A ਦਾ ਸਮਦੋਭਾਜਕ ਹੈ ਅਤੇ BC ਨੂੰ D ਉੱਤੇ ਕੱਟਦਾ ਹੈ। ਜੇ BD = {{3}} cm ਹੈ, ਤਾਂ DC ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "Since EF ∥ BC, triangles AEF and ABC are similar. Match AE with AB and AF with AC. AB = {{0}} + {{1}} = {{2}} cm. AE/AB = AF/AC. {{3}}/{{4}} = {{5}}/AC. AC = {{6}} cm.",
          "hi": "EF ∥ BC है, इसलिए त्रिभुज AEF और ABC समरूप हैं। AE की तुलना AB से और AF की AC से करें। AB = {{0}} + {{1}} = {{2}} cm. AE/AB = AF/AC. {{3}}/{{4}} = {{5}}/AC. AC = {{6}} cm.",
          "pa": "EF ∥ BC ਹੈ, ਇਸ ਲਈ ਤਿਕੋਣ AEF ਤੇ ABC ਸਮਰੂਪ ਹਨ। AE ਦੀ ਤੁਲਨਾ AB ਨਾਲ ਤੇ AF ਦੀ AC ਨਾਲ ਕਰੋ। AB = {{0}} + {{1}} = {{2}} cm. AE/AB = AF/AC. {{3}}/{{4}} = {{5}}/AC. AC = {{6}} cm."
        },
        {
          "sourceMasked": "Now use the angle-bisector theorem on AD: BD/DC = AB/AC = {{0}}/{{1}} = {{2}}/{{3}}.",
          "hi": "अब AD पर कोण-समद्विभाजक प्रमेय लगाएँ: BD/DC = AB/AC = {{0}}/{{1}} = {{2}}/{{3}}।",
          "pa": "ਹੁਣ AD ਉੱਤੇ ਕੋਣ-ਸਮਦੋਭਾਜਕ ਪ੍ਰਮੇਯ ਲਗਾਓ: BD/DC = AB/AC = {{0}}/{{1}} = {{2}}/{{3}}।"
        },
        {
          "sourceMasked": "BD represents two parts, so each part is {{0}} ÷ {{1}} = {{2}} cm. DC = {{3}} × {{4}} = {{5}} cm.",
          "hi": "BD के दो हिस्से हैं, इसलिए एक हिस्सा {{0}} ÷ {{1}} = {{2}} cm है। DC = {{3}} × {{4}} = {{5}} cm.",
          "pa": "BD ਦੇ ਦੋ ਹਿੱਸੇ ਹਨ, ਇਸ ਲਈ ਇੱਕ ਹਿੱਸਾ {{0}} ÷ {{1}} = {{2}} cm ਹੈ। DC = {{3}} × {{4}} = {{5}} cm."
        }
      ]
    }
}
) as Readonly<Record<string, GeometryPrototypeEditorialTemplateV2>>;
