import type { GeometryPrototypeEditorialTemplateV2 } from "./geometry-localization-editorial-v2-types";

export const GEO_LOCALIZATION_EDITORIAL_TEMPLATES_V2_B1 = Object.freeze(
{
  "GEO-TMP-CP005-AA-CORRESPONDENCE-V1": {
      "question": {
        "sourceMasked": "In triangles ABC and PQR, ∠A = ∠P and ∠B = ∠Q. Which vertex of PQR corresponds to C?",
        "hi": "त्रिभुज ABC और PQR में ∠A = ∠P और ∠B = ∠Q है। त्रिभुज PQR का कौन सा शीर्ष C के संगत है?",
        "pa": "ਤਿਕੋਣਾਂ ABC ਅਤੇ PQR ਵਿੱਚ ∠A = ∠P ਅਤੇ ∠B = ∠Q ਹੈ। ਤਿਕੋਣ PQR ਦਾ ਕਿਹੜਾ ਸਿਖਰ C ਦੇ ਸੰਗਤ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "Two pairs of angles are equal, so the triangles are similar by AA.",
          "hi": "दोनों त्रिभुजों के दो-दो कोण बराबर हैं, इसलिए AA से ये समरूप हैं।",
          "pa": "ਦੋਵਾਂ ਤਿਕੋਣਾਂ ਦੇ ਦੋ-ਦੋ ਕੋਣ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ AA ਅਨੁਸਾਰ ਇਹ ਸਮਰੂਪ ਹਨ।"
        },
        {
          "sourceMasked": "A matches P and B matches Q. That leaves R for C.",
          "hi": "A के संगत P और B के संगत Q है। अब C के लिए केवल R बचता है।",
          "pa": "A ਦੇ ਸੰਗਤ P ਅਤੇ B ਦੇ ਸੰਗਤ Q ਹੈ। ਹੁਣ C ਲਈ ਸਿਰਫ਼ R ਬਚਦਾ ਹੈ।"
        }
      ]
    },
  "GEO-TMP-GAP-W10-CP005-SSS-SIMILARITY-V1": {
      "question": {
        "sourceMasked": "Triangle ABC has sides {{0}}, {{1}}, {{2}} cm. Triangle PQR has corresponding sides {{3}}, {{4}}, {{5}} cm. Which similarity criterion is established directly by these data?",
        "hi": "त्रिभुज ABC की भुजाएँ {{0}}, {{1}}, {{2}} cm हैं। त्रिभुज PQR की संगत भुजाएँ {{3}}, {{4}}, {{5}} cm हैं। इन आँकड़ों से सीधे कौन-सी समरूपता कसौटी स्थापित होती है?",
        "pa": "ਤਿਕੋਣ ABC ਦੀਆਂ ਭੁਜਾਵਾਂ {{0}}, {{1}}, {{2}} cm ਹਨ। ਤਿਕੋਣ PQR ਦੀਆਂ ਸੰਗਤ ਭੁਜਾਵਾਂ {{3}}, {{4}}, {{5}} cm ਹਨ। ਇਨ੍ਹਾਂ ਅੰਕੜਿਆਂ ਨਾਲ ਸਿੱਧੇ ਕਿਹੜੀ ਸਮਰੂਪਤਾ ਕਸੌਟੀ ਸਥਾਪਿਤ ਹੁੰਦੀ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "Compare the sides in order. {{0}}/{{1}} = {{2}}/{{3}} = {{4}}/{{5}}.",
          "hi": "भुजाओं को दिए गए क्रम में मिलाएँ। {{0}}/{{1}} = {{2}}/{{3}} = {{4}}/{{5}}।",
          "pa": "ਭੁਜਾਵਾਂ ਨੂੰ ਦਿੱਤੇ ਕ੍ਰਮ ਵਿੱਚ ਮਿਲਾਓ। {{0}}/{{1}} = {{2}}/{{3}} = {{4}}/{{5}}।"
        },
        {
          "sourceMasked": "All three ratios are equal, so the triangles are similar by SSS.",
          "hi": "तीनों अनुपात बराबर हैं, इसलिए SSS से दोनों त्रिभुज समरूप हैं।",
          "pa": "ਤਿੰਨੇ ਅਨੁਪਾਤ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ SSS ਅਨੁਸਾਰ ਦੋਵੇਂ ਤਿਕੋਣ ਸਮਰੂਪ ਹਨ।"
        }
      ]
    },
  "GEO-TMP-CP005-MISSING-SIDE-V1": {
      "question": {
        "sourceMasked": "In triangles ABC and PQR, ∠A = ∠P and ∠B = ∠Q. If AB = {{0}} cm, PQ = {{1}} cm and AC = {{2}} cm, find PR.",
        "hi": "त्रिभुज ABC और PQR में ∠A = ∠P तथा ∠B = ∠Q है। यदि AB = {{0}} cm, PQ = {{1}} cm और AC = {{2}} cm है, तो PR ज्ञात कीजिए।",
        "pa": "ਤਿਕੋਣ ABC ਅਤੇ PQR ਵਿੱਚ ∠A = ∠P ਅਤੇ ∠B = ∠Q ਹੈ। ਜੇ AB = {{0}} cm, PQ = {{1}} cm ਅਤੇ AC = {{2}} cm ਹੈ, ਤਾਂ PR ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "The triangles are similar by AA. AB corresponds to PQ, and AC corresponds to PR.",
          "hi": "AA से दोनों त्रिभुज समरूप हैं। AB के संगत PQ और AC के संगत PR है।",
          "pa": "AA ਅਨੁਸਾਰ ਦੋਵੇਂ ਤਿਕੋਣ ਸਮਰੂਪ ਹਨ। AB ਦੇ ਸੰਗਤ PQ ਅਤੇ AC ਦੇ ਸੰਗਤ PR ਹੈ।"
        },
        {
          "sourceMasked": "Use the same ratio for both pairs. PR/AC = PQ/AB = {{0}}/{{1}} = {{2}}/{{3}}. So PR = {{4}} × {{5}}/{{6}} = {{7}} cm.",
          "hi": "दोनों जोड़ों का अनुपात बराबर है। PR/AC = PQ/AB = {{0}}/{{1}} = {{2}}/{{3}}। इसलिए PR = {{4}} × {{5}}/{{6}} = {{7}} cm।",
          "pa": "ਦੋਵਾਂ ਜੋੜਿਆਂ ਦਾ ਅਨੁਪਾਤ ਬਰਾਬਰ ਹੈ। PR/AC = PQ/AB = {{0}}/{{1}} = {{2}}/{{3}}। ਇਸ ਲਈ PR = {{4}} × {{5}}/{{6}} = {{7}} cm।"
        }
      ]
    },
  "GEO-TMP-GAP-W4-CP005-PERIMETER-TO-SIDE-V1": {
      "question": {
        "sourceMasked": "The perimeters of similar triangles ABC and PQR are {{0}} cm and {{1}} cm. AB corresponds to PQ and AB = {{2}} cm. What is PQ?",
        "hi": "समरूप त्रिभुज ABC और PQR के परिमाप क्रमशः {{0}} cm और {{1}} cm हैं। AB का संगत PQ है और AB = {{2}} cm है। PQ कितना है?",
        "pa": "ਸਮਰੂਪ ਤਿਕੋਣ ABC ਅਤੇ PQR ਦੇ ਘੇਰੇ ਕ੍ਰਮਵਾਰ {{0}} cm ਅਤੇ {{1}} cm ਹਨ। AB ਦੇ ਸੰਗਤ PQ ਹੈ ਅਤੇ AB = {{2}} cm ਹੈ। PQ ਕਿੰਨਾ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "The perimeter ratio of PQR to ABC is {{0}}/{{1}} = {{2}}/{{3}}.",
          "hi": "PQR और ABC के परिमापों का अनुपात {{0}}/{{1}} = {{2}}/{{3}} है।",
          "pa": "PQR ਅਤੇ ABC ਦੇ ਘੇਰਿਆਂ ਦਾ ਅਨੁਪਾਤ {{0}}/{{1}} = {{2}}/{{3}} ਹੈ।"
        },
        {
          "sourceMasked": "In similar triangles, corresponding sides have this same ratio. So PQ/AB = {{0}}/{{1}}.",
          "hi": "समरूप त्रिभुजों की संगत भुजाओं का अनुपात भी यही है। इसलिए PQ/AB = {{0}}/{{1}}।",
          "pa": "ਸਮਰੂਪ ਤਿਕੋਣਾਂ ਦੀਆਂ ਸੰਗਤ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਵੀ ਇਹੀ ਹੈ। ਇਸ ਲਈ PQ/AB = {{0}}/{{1}}।"
        },
        {
          "sourceMasked": "PQ = {{0}} × {{1}}/{{2}} = {{3}} cm.",
          "hi": "PQ = {{0}} × {{1}}/{{2}} = {{3}} cm।",
          "pa": "PQ = {{0}} × {{1}}/{{2}} = {{3}} cm।"
        }
      ]
    },
  "GEO-TMP-GAP-W4-CP005-SIDE-TO-PERIMETER-V1": {
      "question": {
        "sourceMasked": "ABC ∼ PQR with AB corresponding to PQ. If AB = {{0}} cm, while PQ = {{1}} cm, QR = {{2}} cm and PR = {{3}} cm, what is the perimeter of ABC?",
        "hi": "ABC ∼ PQR है और AB का संगत PQ है। यदि AB = {{0}} cm, जबकि PQ = {{1}} cm, QR = {{2}} cm और PR = {{3}} cm है, तो ABC का परिमाप कितना है?",
        "pa": "ABC ∼ PQR ਹੈ ਅਤੇ AB ਦੇ ਸੰਗਤ PQ ਹੈ। ਜੇ AB = {{0}} cm, ਜਦਕਿ PQ = {{1}} cm, QR = {{2}} cm ਅਤੇ PR = {{3}} cm ਹੈ, ਤਾਂ ABC ਦਾ ਘੇਰਾ ਕਿੰਨਾ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "PQR has perimeter {{0}} + {{1}} + {{2}} = {{3}} cm.",
          "hi": "PQR का परिमाप = {{0}} + {{1}} + {{2}} = {{3}} cm।",
          "pa": "PQR ਦਾ ਘੇਰਾ = {{0}} + {{1}} + {{2}} = {{3}} cm।"
        },
        {
          "sourceMasked": "Use the sides in the same order as the perimeters. AB/PQ = {{0}}/{{1}} = {{2}}/{{3}}.",
          "hi": "जिस क्रम में परिमापों की तुलना करनी है, उसी क्रम में भुजाएँ लें। AB/PQ = {{0}}/{{1}} = {{2}}/{{3}}।",
          "pa": "ਜਿਸ ਕ੍ਰਮ ਵਿੱਚ ਘੇਰਿਆਂ ਦੀ ਤੁਲਨਾ ਕਰਨੀ ਹੈ, ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਭੁਜਾਵਾਂ ਲਓ। AB/PQ = {{0}}/{{1}} = {{2}}/{{3}}।"
        },
        {
          "sourceMasked": "The perimeters have the same ratio. The perimeter of ABC is {{0}} × {{1}}/{{2}} = {{3}} cm.",
          "hi": "परिमापों का अनुपात भी यही है। ABC का परिमाप = {{0}} × {{1}}/{{2}} = {{3}} cm।",
          "pa": "ਘੇਰਿਆਂ ਦਾ ਅਨੁਪਾਤ ਵੀ ਇਹੀ ਹੈ। ABC ਦਾ ਘੇਰਾ = {{0}} × {{1}}/{{2}} = {{3}} cm।"
        }
      ]
    },
  "GEO-TMP-GAP-W10-CP005-AREA-RATIO-TO-SIDE-RATIO-V1": {
      "question": {
        "sourceMasked": "The areas of two similar triangles are in the ratio {{0}}:{{1}}. Find the ratio of their corresponding sides in the same order.",
        "hi": "दो समरूप त्रिभुजों के क्षेत्रफलों का अनुपात {{0}}:{{1}} है। उसी क्रम में उनकी संगत भुजाओं का अनुपात ज्ञात कीजिए।",
        "pa": "ਦੋ ਸਮਰੂਪ ਤਿਕੋਣਾਂ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ {{0}}:{{1}} ਹੈ। ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੀਆਂ ਸੰਗਤ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "The area ratio is the square of the side ratio. To get back to lengths, take the square root of each term.",
          "hi": "क्षेत्रफलों का अनुपात भुजाओं के अनुपात का वर्ग है। इसलिए भुजाओं का अनुपात निकालने के लिए दोनों संख्याओं का वर्गमूल लें।",
          "pa": "ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ਭੁਜਾਵਾਂ ਦੇ ਅਨੁਪਾਤ ਦਾ ਵਰਗ ਹੈ। ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਕੱਢਣ ਲਈ ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਵਰਗਮੂਲ ਲਓ।"
        },
        {
          "sourceMasked": "So the side ratio is √{{0}}:√{{1}} = {{2}}:{{3}}.",
          "hi": "इसलिए भुजा अनुपात √{{0}}:√{{1}} = {{2}}:{{3}} है।",
          "pa": "ਇਸ ਲਈ ਭੁਜਾ ਅਨੁਪਾਤ √{{0}}:√{{1}} = {{2}}:{{3}} ਹੈ।"
        }
      ]
    },
  "GEO-TMP-CP005-BPT-DIRECT-V1": {
      "question": {
        "sourceMasked": "In triangle ABC, D lies on AB and E lies on AC, with DE parallel to BC. If AD = {{0}} cm, DB = {{1}} cm and AE = {{2}} cm, find EC.",
        "hi": "त्रिभुज ABC में D, AB पर और E, AC पर है तथा DE ∥ BC है। यदि AD = {{0}} cm, DB = {{1}} cm और AE = {{2}} cm है, तो EC ज्ञात कीजिए।",
        "pa": "ਤਿਕੋਣ ABC ਵਿੱਚ D, AB ਉੱਤੇ ਅਤੇ E, AC ਉੱਤੇ ਹੈ ਅਤੇ DE ∥ BC ਹੈ। ਜੇ AD = {{0}} cm, DB = {{1}} cm ਅਤੇ AE = {{2}} cm ਹੈ, ਤਾਂ EC ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "DE ∥ BC, so DE divides AB and AC in the same ratio. Hence AD/DB = AE/EC.",
          "hi": "DE ∥ BC है, इसलिए DE दोनों भुजाओं AB और AC को एक ही अनुपात में बाँटती है। अतः AD/DB = AE/EC।",
          "pa": "DE ∥ BC ਹੈ, ਇਸ ਲਈ DE ਦੋਵਾਂ ਭੁਜਾਵਾਂ AB ਅਤੇ AC ਨੂੰ ਇੱਕੋ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਦੀ ਹੈ। ਇਸ ਲਈ AD/DB = AE/EC।"
        },
        {
          "sourceMasked": "{{0}}/{{1}} = {{2}}/EC. Multiply across to get {{3}} × EC = {{4}}. So EC = {{5}} ÷ {{6}} = {{7}} cm.",
          "hi": "{{0}}/{{1}} = {{2}}/EC। तिरछा गुणा करने पर {{3}} × EC = {{4}}। इसलिए EC = {{5}} ÷ {{6}} = {{7}} cm।",
          "pa": "{{0}}/{{1}} = {{2}}/EC। ਤਿਰਛਾ ਗੁਣਾ ਕਰਨ ’ਤੇ {{3}} × EC = {{4}}। ਇਸ ਲਈ EC = {{5}} ÷ {{6}} = {{7}} cm।"
        }
      ]
    },
  "GEO-TMP-CP006-CENTROID-2TO1-V1": {
      "question": {
        "sourceMasked": "In triangle ABC, AM is a median of length {{0}} cm and G is the centroid on AM. Find AG.",
        "hi": "त्रिभुज ABC में AM की लंबाई {{0}} cm की माध्यिका है और G, AM पर स्थित केन्द्रक है। AG ज्ञात कीजिए।",
        "pa": "ਤਿਕੋਣ ABC ਵਿੱਚ AM ਦੀ ਲੰਬਾਈ {{0}} cm ਵਾਲੀ ਮੱਧਿਕਾ ਹੈ ਅਤੇ G, AM ਉੱਤੇ ਸਥਿਤ ਕੇਂਦਰਕ ਹੈ। AG ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "G divides AM in the ratio AG : GM = {{0}} : {{1}}. The longer part starts at A.",
          "hi": "G माध्यिका AM को AG : GM = {{0}} : {{1}} में बाँटता है। बड़ा हिस्सा A की ओर है।",
          "pa": "G ਮੱਧਿਕਾ AM ਨੂੰ AG : GM = {{0}} : {{1}} ਵਿੱਚ ਵੰਡਦਾ ਹੈ। ਵੱਡਾ ਹਿੱਸਾ A ਵੱਲ ਹੈ।"
        },
        {
          "sourceMasked": "There are {{0}} + {{1}} = {{2}} equal parts. AG takes {{3}}. AG = {{4}} ÷ {{5}} × {{6}} = {{7}} cm.",
          "hi": "कुल {{0}} + {{1}} = {{2}} भागों में से AG के {{3}} भाग हैं। AG = {{4}} ÷ {{5}} × {{6}} = {{7}} cm.",
          "pa": "ਕੁੱਲ {{0}} + {{1}} = {{2}} ਹਿੱਸਿਆਂ ਵਿੱਚੋਂ AG ਦੇ {{3}} ਹਿੱਸੇ ਹਨ। AG = {{4}} ÷ {{5}} × {{6}} = {{7}} cm."
        }
      ]
    },
  "GEO-TMP-GAP-W6-CP006-CENTROID-INVERSE-MEDIAN-V1": {
      "question": {
        "sourceMasked": "In ΔABC, D is the midpoint of BC and G is the centroid on median AD. Given GD = {{0}} cm, what is AD?",
        "hi": "△ABC में D, BC का मध्यबिंदु है और G, माध्यिका AD पर स्थित केन्द्रक है। यदि GD = {{0}} cm है, तो AD कितना है?",
        "pa": "△ABC ਵਿੱਚ D, BC ਦਾ ਮੱਧਬਿੰਦੂ ਹੈ ਅਤੇ G, ਮੱਧਿਕਾ AD ਉੱਤੇ ਸਥਿਤ ਕੇਂਦਰਕ ਹੈ। ਜੇ GD = {{0}} cm ਹੈ, ਤਾਂ AD ਕਿੰਨਾ ਹੈ?"
      },
      "explanations": [
        {
          "sourceMasked": "AG : GD = {{0}} : {{1}}. Of the {{2}} equal parts of AD, GD covers {{3}}.",
          "hi": "AG : GD = {{0}} : {{1}}। AD के कुल {{2}} बराबर भागों में से GD का हिस्सा {{3}} है।",
          "pa": "AG : GD = {{0}} : {{1}}। AD ਦੇ ਕੁੱਲ {{2}} ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚੋਂ GD ਦਾ ਹਿੱਸਾ {{3}} ਹੈ।"
        },
        {
          "sourceMasked": "Therefore AD = {{0}} × GD = {{1}} × {{2}} = {{3}} cm.",
          "hi": "अतः AD = {{0}} × GD = {{1}} × {{2}} = {{3}} cm।",
          "pa": "ਇਸ ਲਈ AD = {{0}} × GD = {{1}} × {{2}} = {{3}} cm।"
        }
      ]
    },
  "GEO-TMP-CP006-ANGLE-BISECTOR-RATIO-V1": {
      "question": {
        "sourceMasked": "In triangle ABC, D lies on BC and AD bisects ∠A. If AB = {{0}} cm, AC = {{1}} cm and BD = {{2}} cm, find DC.",
        "hi": "त्रिभुज ABC में D, BC पर है और AD, ∠A का समद्विभाजक है। यदि AB = {{0}} cm, AC = {{1}} cm और BD = {{2}} cm है, तो DC ज्ञात कीजिए।",
        "pa": "ਤਿਕੋਣ ABC ਵਿੱਚ D, BC ਉੱਤੇ ਹੈ ਅਤੇ AD, ∠A ਦਾ ਸਮਦੋਭਾਜਕ ਹੈ। ਜੇ AB = {{0}} cm, AC = {{1}} cm ਅਤੇ BD = {{2}} cm ਹੈ, ਤਾਂ DC ਪਤਾ ਕਰੋ।"
      },
      "explanations": [
        {
          "sourceMasked": "AD halves ∠A, so it divides BC in the ratio of the adjacent sides. BD/DC = AB/AC.",
          "hi": "AD कोण A को दो बराबर भागों में बाँटती है। इसलिए BC दोनों पास वाली भुजाओं के अनुपात में बँटती है। BD/DC = AB/AC.",
          "pa": "AD ਕੋਣ A ਨੂੰ ਦੋ ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡਦੀ ਹੈ। ਇਸ ਲਈ BC ਨਾਲ ਲੱਗਦੀਆਂ ਭੁਜਾਵਾਂ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀ ਜਾਂਦੀ ਹੈ। BD/DC = AB/AC."
        },
        {
          "sourceMasked": "Substitute the given lengths. {{0}}/DC = {{1}}/{{2}} = {{3}}/{{4}}. {{5}} × DC = {{6}} × {{7}} = {{8}}. DC = {{9}} ÷ {{10}} = {{11}} cm.",
          "hi": "दिए गए माप रखें। {{0}}/DC = {{1}}/{{2}} = {{3}}/{{4}}. {{5}} × DC = {{6}} × {{7}} = {{8}}. DC = {{9}} ÷ {{10}} = {{11}} cm.",
          "pa": "ਦਿੱਤੇ ਮਾਪ ਰੱਖੋ। {{0}}/DC = {{1}}/{{2}} = {{3}}/{{4}}. {{5}} × DC = {{6}} × {{7}} = {{8}}. DC = {{9}} ÷ {{10}} = {{11}} cm."
        }
      ]
    }
}
) as Readonly<Record<string, GeometryPrototypeEditorialTemplateV2>>;
