import type { Say, Worked } from "./exam-lessons";
type Form = Worked & { key: string; choices: [string, string, string, string] };

// Keep the established QL and option position. Select the same form for every language.
export function paperForm(
  id: string,
  seed: string,
  source: string,
  t: Say,
): Form | undefined {
  let hash = 2166136261;
  for (const ch of id + ":" + seed)
    hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619) >>> 0;
  if (hash % 4 !== 0) return;
  const ask = (condition: string, target: string) =>
    t(
      `If ${condition}, find ${target}.`,
      `यदि ${condition} है, तो ${target} ज्ञात कीजिए।`,
      `ਜੇ ${condition} ਹੈ ਤਾਂ ${target} ਪਤਾ ਕਰੋ।`,
    );
  switch (id) {
    case "TRG-001-QL-078":
      return {
        key: "identify-error",
        stem: t(
          "Which of the following is NOT an identity for acute angles θ?",
          "न्यून कोण θ के लिए निम्न में से कौन-सी सर्वसमिका नहीं है?",
          "ਨਿਊਨ ਕੋਣ θ ਲਈ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਸਮੀਕਰਨ ਹਮੇਸ਼ਾ ਸਹੀ ਨਹੀਂ ਹੁੰਦੀ?",
        ),
        rule: t(
          "Start with the square of secant. Subtract 1 from both sides and check the sign.",
          "sec के वर्ग वाले सूत्र में दोनों तरफ से 1 घटाएँ। घटाने का क्रम देखें।",
          "sec ਦੇ ਵਰਗ ਵਾਲੇ ਫ਼ਾਰਮੂਲੇ ਵਿੱਚ ਦੋਹਾਂ ਪਾਸਿਆਂ ਤੋਂ 1 ਘਟਾਓ। ਘਟਾਉਣ ਦਾ ਕ੍ਰਮ ਵੇਖੋ।",
        ),
        lines: ["sec²θ = 1 + tan²θ", "tan²θ = sec²θ − 1", "1 − sec²θ = −tan²θ"],
        choices: [
          "tan²θ = 1 − sec²θ",
          "sin²θ = 1 − cos²θ",
          "cot²θ = cosec²θ − 1",
          "sec²θ = 1 + tan²θ",
        ],
      };
    case "TRG-001-QL-086": {
      const small = hash % 8 === 0;
      return {
        key: "ratio-product",
        stem: ask(`cos θ = ${small ? "√3/2" : "1/2"}`, "tan²θ cos²θ"),
        rule: t(
          "Multiply tangent by cosine first. This leaves just sine.",
          "पहले tan और cos का गुणा करें। इससे केवल sin बचेगा।",
          "ਪਹਿਲਾਂ tan ਅਤੇ cos ਨੂੰ ਗੁਣਾ ਕਰੋ। ਇਸ ਨਾਲ ਸਿਰਫ਼ sin ਬਚੇਗਾ।",
        ),
        lines: [
          "tan θ cos θ = sin θ",
          "tan²θ cos²θ = 1 − cos²θ",
          small ? "1 − 3/4 = 1/4" : "1 − 1/4 = 3/4",
        ],
        choices: small
          ? ["1/4", "3/4", "1/2", "1"]
          : ["3/4", "1/4", "1/2", "1"],
      };
    }
    case "TRG-001-QL-120": {
      const sixty = hash % 8 === 0;
      const sum = sixty ? 60 : 45;
      return {
        key: "sum-difference-angles",
        stem: ask(
          `0° < A − B < A + B < 90°, tan(A + B) = ${sixty ? "√3" : "1"}, tan(A − B) = 1/√3`,
          "B",
        ),
        rule: t(
          "Both angles are acute. Find their measures and subtract to cancel A.",
          "दोनों कोण न्यून हैं। इनके मान निकालें और घटाएँ ताकि A कट जाए।",
          "ਦੋਵੇਂ ਕੋਣ ਨਿਊਨ ਹਨ। ਇਨ੍ਹਾਂ ਦੇ ਮੁੱਲ ਕੱਢ ਕੇ ਘਟਾਓ ਤਾਂ ਜੋ A ਕੱਟਿਆ ਜਾਵੇ।",
        ),
        lines: [
          `A + B = ${sum}°, A − B = 30°`,
          `2B = ${sum}° − 30° = ${sum - 30}°`,
          `B = ${(sum - 30) / 2}°`,
        ],
        choices: sixty
          ? ["15°", "30°", "45°", "60°"]
          : ["7.5°", "15°", "30°", "37.5°"],
      };
    }
    case "TRG-001-QL-103":
      return {
        key: "secant-parameter",
        stem: t(
          "For an acute angle θ, sec θ + tan θ = p. Which ratio equals (p² + 1)/(p² − 1)?",
          "न्यून कोण θ के लिए sec θ + tan θ = p है। (p² + 1)/(p² − 1) किस अनुपात के बराबर है?",
          "ਨਿਊਨ ਕੋਣ θ ਲਈ sec θ + tan θ = p ਹੈ। (p² + 1)/(p² − 1) ਕਿਹੜੇ ਅਨੁਪਾਤ ਦੇ ਬਰਾਬਰ ਹੈ?",
        ),
        rule: t(
          "Multiply by sec θ − tan θ to get 1. Now add and subtract the two equations.",
          "sec θ − tan θ से गुणा करने पर 1 मिलता है। अब दोनों समीकरणों को जोड़ें और घटाएँ।",
          "sec θ − tan θ ਨਾਲ ਗੁਣਾ ਕਰਨ ’ਤੇ 1 ਮਿਲਦਾ ਹੈ। ਹੁਣ ਦੋਵੇਂ ਸਮੀਕਰਨ ਜੋੜੋ ਤੇ ਘਟਾਓ।",
        ),
        lines: [
          "sec θ − tan θ = 1/p",
          "2p sec θ = p² + 1, 2p tan θ = p² − 1",
          "(p² + 1)/(p² − 1) = sec θ/tan θ = cosec θ",
        ],
        choices: ["cosec θ", "sin θ", "sec θ", "cot θ"],
      };
    case "TRG-001-QL-112":
      return {
        key: "sum-of-cubes",
        stem: ask("sin θ + cos θ = 7/5", "sin³θ + cos³θ"),
        rule: t(
          "Square the sum first to find the product. Then factor the sum of the cubes.",
          "पहले योग का वर्ग लेकर गुणनफल निकालें। फिर घनों के योग के गुणनखंड करें।",
          "ਪਹਿਲਾਂ ਜੋੜ ਦਾ ਵਰਗ ਕਰ ਕੇ ਗੁਣਨਫਲ ਕੱਢੋ। ਫਿਰ ਘਣਾਂ ਦੇ ਜੋੜ ਦੇ ਗੁਣਨਖੰਡ ਕਰੋ।",
        ),
        lines: [
          "1 + 2 sin θ cos θ = 49/25 ⇒ sin θ cos θ = 12/25",
          "sin³θ + cos³θ = (sin θ + cos θ)(1 − sin θ cos θ)",
          "7/5 × (1 − 12/25) = 91/125",
        ],
        choices: ["91/125", "13/25", "84/125", "7/25"],
      };
    case "TRG-001-QL-118": {
      const k = hash % 8 === 0 ? 2 : 5;
      return {
        key: "complementary-equations",
        stem: t(
          `A and B are acute angles and ${k}B < 90°. If tan A = cot B and cos A = sin(90° − ${k}B), find A.`,
          `A और B न्यून कोण हैं और ${k}B < 90° है। यदि tan A = cot B और cos A = sin(90° − ${k}B) हैं, तो A ज्ञात कीजिए।`,
          `A ਅਤੇ B ਨਿਊਨ ਕੋਣ ਹਨ ਅਤੇ ${k}B < 90° ਹੈ। ਜੇ tan A = cot B ਅਤੇ cos A = sin(90° − ${k}B) ਹਨ ਤਾਂ A ਪਤਾ ਕਰੋ।`,
        ),
        rule: t(
          "Write cot B as tan(90° − B). The first equation now gives the sum of the angles.",
          "cot B की जगह tan(90° − B) लिखें। पहले समीकरण से दोनों कोणों का योग मिलेगा।",
          "cot B ਦੀ ਥਾਂ tan(90° − B) ਲਿਖੋ। ਪਹਿਲੇ ਸਮੀਕਰਨ ਤੋਂ ਦੋਹਾਂ ਕੋਣਾਂ ਦਾ ਜੋੜ ਮਿਲੇਗਾ।",
        ),
        lines: [
          "A + B = 90°",
          `cos A = cos ${k}B ⇒ A = ${k}B`,
          `${k + 1}B = 90° ⇒ B = ${90 / (k + 1)}°`,
          `A = ${(90 * k) / (k + 1)}°`,
        ],
        choices:
          k === 2 ? ["60°", "30°", "45°", "75°"] : ["75°", "15°", "45°", "60°"],
      };
    }
    case "TRG-001-QL-138": {
      const [a, b, c] =
        hash % 8 === 0 ? ([3, 4, 5] as const) : ([5, 12, 13] as const);
      return {
        key: "equality-at-maximum",
        stem: ask(`${a} sin θ + ${b} cos θ = ${c}`, "sin θ"),
        rule: t(
          "The first square already equals the whole sum. The second square must be zero.",
          "पहला वर्ग ही पूरे योग के बराबर है। इसलिए दूसरा वर्ग शून्य होगा।",
          "ਪਹਿਲਾ ਵਰਗ ਹੀ ਪੂਰੇ ਜੋੜ ਦੇ ਬਰਾਬਰ ਹੈ। ਇਸ ਲਈ ਦੂਜਾ ਵਰਗ ਸਿਫ਼ਰ ਹੋਵੇਗਾ।",
        ),
        lines: [
          `(${a} sin θ + ${b} cos θ)² + (${b} sin θ − ${a} cos θ)² = ${c}²`,
          `${b} sin θ = ${a} cos θ`,
          `${a} sin θ + (${b}²/${a}) sin θ = ${c} ⇒ sin θ = ${a}/${c}`,
        ],
        choices: [`${a}/${c}`, `${b}/${c}`, `${a}/${b}`, "1/2"],
      };
    }
    case "TRG-001-QL-139": {
      const max = hash % 8 === 0;
      const expr = "sin⁴θ + cos⁴θ";
      return {
        key: "fourth-power-bounds",
        stem: t(
          `For real θ, what is the ${max ? "greatest" : "least"} value of ${expr}?`,
          `वास्तविक θ के लिए ${expr} का ${max ? "अधिकतम" : "न्यूनतम"} मान क्या है?`,
          `ਅਸਲ θ ਲਈ ${expr} ਦਾ ${max ? "ਵੱਧ ਤੋਂ ਵੱਧ" : "ਘੱਟ ਤੋਂ ਘੱਟ"} ਮੁੱਲ ਕਿੰਨਾ ਹੈ?`,
        ),
        rule: t(
          "Write the expression using sin²2θ. Its value lies between 0 and 1.",
          "व्यंजक को sin²2θ के रूप में लिखें। sin²2θ का मान 0 से 1 के बीच है।",
          "ਪ੍ਰਗਟਾਵੇ ਨੂੰ sin²2θ ਦੀ ਮਦਦ ਨਾਲ ਲਿਖੋ। sin²2θ ਦਾ ਮੁੱਲ 0 ਤੋਂ 1 ਵਿਚਕਾਰ ਹੈ।",
        ),
        lines: [
          `${expr} = 1 − 2 sin²θ cos²θ = 1 − (1/2) sin²2θ`,
          max ? "θ = 0° ⇒ 1 − 0 = 1" : "θ = 45° ⇒ 1 − 1/2 = 1/2",
        ],
        choices: max ? ["1", "1/2", "2", "3/4"] : ["1/2", "0", "1/4", "1"],
      };
    }
    case "TRG-002-QL-066": {
      const seconds = Number(source.match(/(\d+) seconds?/)?.[1]);
      if (!seconds || !source.includes("36 km/h")) return;
      return {
        key: "remaining-time",
        stem: t(
          `A car travels straight towards a tower at a constant speed of 36 km/h. The angle of elevation of the top changes from 30° to 60° in ${seconds} seconds. How many more seconds will the car take to reach the tower?`,
          `एक कार 36 km/h की चाल से सीधे एक मीनार की ओर चलती है। ${seconds} सेकंड में मीनार के शीर्ष का उन्नयन कोण 30° से 60° हो जाता है। इसी चाल से मीनार तक पहुँचने में कितने सेकंड और लगेंगे?`,
          `ਇੱਕ ਕਾਰ 36 km/h ਦੀ ਚਾਲ ਨਾਲ ਸਿੱਧੀ ਇੱਕ ਮੀਨਾਰ ਵੱਲ ਜਾ ਰਹੀ ਹੈ। ${seconds} ਸਕਿੰਟਾਂ ਵਿੱਚ ਮੀਨਾਰ ਦੀ ਚੋਟੀ ਦਾ ਉਚਾਣ ਕੋਣ 30° ਤੋਂ 60° ਹੋ ਜਾਂਦਾ ਹੈ। ਇਸੇ ਚਾਲ ਨਾਲ ਮੀਨਾਰ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਹੋਰ ਕਿੰਨੇ ਸਕਿੰਟ ਲੱਗਣਗੇ?`,
        ),
        rule: t(
          "Let x be the distance left. At 30° the car was three times as far away. At constant speed, half the distance takes half the time.",
          "बची दूरी x मानें। 30° पर दूरी 3x थी। कार 2x चल चुकी है। उसी चाल से x के लिए आधा समय लगेगा।",
          "ਬਾਕੀ ਦੂਰੀ x ਮੰਨੋ। 30° ਉੱਤੇ ਦੂਰੀ 3x ਸੀ। ਕਾਰ 2x ਚੱਲ ਚੁੱਕੀ ਹੈ। ਉਸੇ ਚਾਲ ਨਾਲ x ਲਈ ਅੱਧਾ ਸਮਾਂ ਲੱਗੇਗਾ।",
        ),
        lines: [
          "h = x tan 60° = x√3",
          "h/tan 30° = 3x",
          "3x − x = 2x",
          `t = ${seconds}/2 = ${seconds / 2} s`,
        ],
        choices: [seconds / 2, seconds, seconds * 1.5, seconds * 2].map((x) =>
          String(x),
        ) as Form["choices"],
      };
    }
  }
}
export function formChoices(form: Form, index: number) {
  return form.choices.map((_, i) => form.choices[(i - index + 4) % 4]!);
}
