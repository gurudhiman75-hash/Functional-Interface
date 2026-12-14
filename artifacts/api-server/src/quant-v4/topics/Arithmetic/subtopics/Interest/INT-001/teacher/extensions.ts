import { cash as m, math as f, pct, round, type Lesson } from "./lesson";
export function extensions(c: Lesson) {
  const { id, k, p, r, y, ask, years, hash } = c;
  const P = m(p),
    R = pct(r),
    Y = years(y);
  switch (id) {
    case 134: {
      const s = r === 12 ? 8 : r,
        profit = (p * (21 - 2 * s)) / 100;
      return ask(
        `A trader borrows money at ${s}% simple interest per annum and invests it at 10% per annum compounded annually. The net gain after two years is ${m(profit)}. Find the sum borrowed.|एक व्यापारी ${s}% वार्षिक साधारण ब्याज पर उधार लेकर 10% सालाना चक्रवृद्धि ब्याज पर निवेश करता है। दो साल बाद ${m(profit)} का शुद्ध लाभ होता है। कितनी राशि उधार ली थी?|ਇੱਕ ਵਪਾਰੀ ${s}% ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਉੱਤੇ ਉਧਾਰ ਲੈ ਕੇ 10% ਸਾਲਾਨਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਉੱਤੇ ਰਕਮ ਲਾਉਂਦਾ ਹੈ। ਦੋ ਸਾਲਾਂ ਬਾਅਦ ${m(profit)} ਦਾ ਸ਼ੁੱਧ ਲਾਭ ਹੋਇਆ। ਕਿੰਨੀ ਰਕਮ ਉਧਾਰ ਲਈ ਸੀ?`,
        p,
        `On ₹100, the investment grows to ₹121 while the borrower owes ₹${100 + 2 * s}.|₹100 का निवेश ₹121 हो जाता है और उधार के लिए ₹${100 + 2 * s} लौटाने हैं।|₹100 ਦਾ ਨਿਵੇਸ਼ ₹121 ਬਣ ਜਾਂਦਾ ਹੈ ਤੇ ਉਧਾਰ ਦੇ ₹${100 + 2 * s} ਮੋੜਨੇ ਹਨ।`,
        [
          `₹121 − ₹${100 + 2 * s} = ₹${21 - 2 * s}`,
          f(`${profit} × 100 ÷ ${21 - 2 * s} = ${p}`),
        ],
      );
    }
    case 135: {
      const n = y + 4,
        z = (hash[4]! % 2) + 2;
      return ask(
        `A sum doubles in ${years(n)} at a fixed annual compound rate. How long will it take to become ${2 ** z} times the original sum?|एक निश्चित चक्रवृद्धि दर पर राशि ${years(n)} में दोगुनी होती है। मूलधन की ${2 ** z} गुनी होने में कुल कितना समय लगेगा?|ਇੱਕ ਨਿਸ਼ਚਿਤ ਚੱਕਰਵੱਧੀ ਦਰ ਨਾਲ ਰਕਮ ${years(n)} ਵਿੱਚ ਦੁੱਗਣੀ ਹੁੰਦੀ ਹੈ। ਮੁੱਢਲੀ ਰਕਮ ਤੋਂ ${2 ** z} ਗੁਣਾ ਹੋਣ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗੇਗਾ?`,
        n * z,
        `Every ${years(n)}, the whole balance doubles again.|हर ${years(n)} बाद पूरी राशि फिर दोगुनी होती है।|ਹਰ ${years(n)} ਬਾਅਦ ਸਾਰੀ ਰਕਮ ਫਿਰ ਦੁੱਗਣੀ ਹੁੰਦੀ ਹੈ।`,
        [
          Array.from({ length: z + 1 }, (_, j) => 2 ** j).join(" → "),
          `${z} × ${years(n)} = ${years(n * z)}`,
        ],
        years,
        [n, n * (z + 1), n * (z + 2)],
      );
    }
    case 136: {
      const g = 1 + r / 100,
        n = y === 4 ? 2 : y,
        v = round(g ** n * 1e6) / 1e6;
      return ask(
        `A deposit becomes ${v} times its original value in ${years(n)} with annual compounding. What is the annual rate?|सालाना चक्रवृद्धि ब्याज से ${years(n)} में राशि मूलधन की ${v} गुनी हो जाती है। वार्षिक दर कितनी है?|ਸਾਲਾਨਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਨਾਲ ${years(n)} ਵਿੱਚ ਰਕਮ ਮੁੱਢਲੀ ਰਕਮ ਦੀ ${v} ਗੁਣਾ ਹੋ ਜਾਂਦੀ ਹੈ। ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਹੈ?`,
        r,
        `₹1 becomes ₹${v} in ${years(n)}. Find the factor repeated ${n} times.|₹1 की राशि ${years(n)} में ₹${v} हुई। वह संख्या खोजें जिससे ${n} बार गुणा किया गया।|₹1 ਦੀ ਰਕਮ ${years(n)} ਵਿੱਚ ₹${v} ਬਣੀ। ਉਹ ਸੰਖਿਆ ਲੱਭੋ ਜਿਸ ਨਾਲ ${n} ਵਾਰ ਗੁਣਾ ਹੋਇਆ।`,
        [f(`${g}^{${n}} = ${v}`), f(`(${g}−1) × 100 = ${r}%`)],
        pct,
      );
    }
    case 139:
      return ask(
        `A principal X earns simple interest Y in ${Y} at ${R} per annum. Y alone is then invested at the same rate for the same time and earns interest Z. Which relation is correct?|मूलधन X पर ${R} वार्षिक दर से ${Y} में साधारण ब्याज Y मिलता है। अब केवल Y को उसी दर और अवधि के लिए लगाने पर ब्याज Z मिलता है। कौन सा संबंध सही है?|ਮੂਲ ਰਕਮ X ਉੱਤੇ ${R} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${Y} ਵਿੱਚ ਸਧਾਰਨ ਵਿਆਜ Y ਮਿਲਦਾ ਹੈ। ਹੁਣ ਸਿਰਫ਼ Y ਨੂੰ ਉਸੇ ਦਰ ਅਤੇ ਸਮੇਂ ਲਈ ਲਾਉਣ ਉੱਤੇ ਵਿਆਜ Z ਮਿਲਦਾ ਹੈ। ਕਿਹੜਾ ਸਬੰਧ ਸਹੀ ਹੈ?`,
        "$Y^2=XZ$",
        `Both investments earn ${r * y}% of their own starting sums.|दोनों बार ब्याज अपनी शुरुआती राशि का ${r * y}% है।|ਦੋਵੇਂ ਵਾਰ ਵਿਆਜ ਆਪਣੀ ਸ਼ੁਰੂਆਤੀ ਰਕਮ ਦਾ ${r * y}% ਹੈ।`,
        [f(`Y ÷ X = Z ÷ Y = ${r * y} ÷ 100`), f("Y × Y = X × Z")],
        m,
        ["$X^2=YZ$", "$Z^2=XY$", "$X+Z=2Y$"],
      );
    case 140: {
      const a = (p * r * y) / 100;
      return ask(
        `${P} earns simple interest at ${R} per annum for ${Y}. Only the interest is reinvested on the same terms. How much interest does this second deposit earn?|${P} पर ${Y} तक ${R} वार्षिक साधारण ब्याज मिलता है। केवल ब्याज को उसी दर और अवधि के लिए फिर जमा किया जाता है। दूसरी जमा पर कितना ब्याज मिलेगा?|${P} ਉੱਤੇ ${Y} ਲਈ ${R} ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਸਿਰਫ਼ ਵਿਆਜ ਨੂੰ ਉਸੇ ਦਰ ਅਤੇ ਸਮੇਂ ਲਈ ਦੁਬਾਰਾ ਜਮ੍ਹਾਂ ਕਰਵਾਇਆ ਜਾਂਦਾ ਹੈ। ਦੂਜੀ ਰਕਮ ਉੱਤੇ ਕਿੰਨਾ ਵਿਆਜ ਮਿਲੇਗਾ?`,
        (a * r * y) / 100,
        "The first interest alone becomes the new principal.|पहली बार मिला ब्याज ही नया मूलधन है।|ਪਹਿਲੀ ਵਾਰ ਮਿਲਿਆ ਵਿਆਜ ਹੀ ਨਵੀਂ ਮੂਲ ਰਕਮ ਹੈ।",
        [
          f(`${p} × ${r * y} ÷ 100 = ${a}`),
          f(`${a} × ${r * y} ÷ 100 = ${round((a * r * y) / 100)}`),
        ],
      );
    }
    case 141: {
      const n = k + 3,
        z = y + 1;
      return ask(
        `At simple interest, a sum doubles in ${years(n)}. In how many years from the start will it become ${z} times the principal?|साधारण ब्याज पर राशि ${years(n)} में दोगुनी हो जाती है। शुरू से कितने साल बाद यह मूलधन की ${z} गुनी होगी?|ਸਧਾਰਨ ਵਿਆਜ ਨਾਲ ਰਕਮ ${years(n)} ਵਿੱਚ ਦੁੱਗਣੀ ਹੋ ਜਾਂਦੀ ਹੈ। ਸ਼ੁਰੂ ਤੋਂ ਕਿੰਨੇ ਸਾਲਾਂ ਬਾਅਦ ਇਹ ਮੁੱਢਲੀ ਰਕਮ ਦੀ ${z} ਗੁਣਾ ਹੋਵੇਗੀ?`,
        n * y,
        `Each ${years(n)} adds one original principal as interest. One part of the target is already there.|हर ${years(n)} में मूलधन जितना ब्याज जुड़ता है। एक हिस्सा शुरू से ही मौजूद है।|ਹਰ ${years(n)} ਵਿੱਚ ਮੂਲ ਰਕਮ ਜਿੰਨਾ ਵਿਆਜ ਜੁੜਦਾ ਹੈ। ਇੱਕ ਹਿੱਸਾ ਸ਼ੁਰੂ ਤੋਂ ਹੀ ਮੌਜੂਦ ਹੈ।`,
        [`${z} − 1 = ${y}`, `${y} × ${years(n)} = ${years(n * y)}`],
        years,
        [n * z, n, n * (z + 1)],
      );
    }
    case 142: {
      const a = (p * r * r) / 100;
      return ask(
        `The simple interest on ${P} is ${m(a)}. The number of years equals the annual rate expressed as a percentage. Find the rate.|${P} पर साधारण ब्याज ${m(a)} है। वर्षों की संख्या और वार्षिक ब्याज दर का प्रतिशत बराबर हैं। दर कितनी है?|${P} ਉੱਤੇ ਸਧਾਰਨ ਵਿਆਜ ${m(a)} ਹੈ। ਸਾਲਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਸਾਲਾਨਾ ਦਰ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਬਰਾਬਰ ਹਨ। ਦਰ ਕਿੰਨੀ ਹੈ?`,
        r,
        "Let the rate be x% and the time x years. Their product is x squared.|दर x% और समय x साल मानें। दोनों का गुणनफल x² होगा।|ਦਰ x% ਅਤੇ ਸਮਾਂ x ਸਾਲ ਮੰਨੋ। ਦੋਵਾਂ ਦਾ ਗੁਣਨਫਲ x² ਹੋਵੇਗਾ।",
        [f(`x^2 = ${a} × 100 ÷ ${p} = ${r * r}`), `x = ${r} → ${R}`],
        pct,
      );
    }
    case 143: {
      const total = (p * (300 + 3 * r)) / 100;
      return ask(
        `A debt of ${m(total)} is due in three years. What equal payment at each year-end will settle it if payments earn ${R} simple interest per annum?|तीन साल बाद ${m(total)} चुकाने हैं। हर साल के अंत में कितनी बराबर किस्त दें यदि किस्तों पर ${R} वार्षिक साधारण ब्याज मिलता है?|ਤਿੰਨ ਸਾਲਾਂ ਬਾਅਦ ${m(total)} ਮੋੜਨੇ ਹਨ। ਹਰ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਕਿੰਨੀ ਬਰਾਬਰ ਕਿਸ਼ਤ ਦੇਈਏ ਜੇ ਕਿਸ਼ਤਾਂ ਉੱਤੇ ${R} ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਦਾ ਹੈ?`,
        p,
        "By the due date, the first payment earns two years of interest and the second earns one. The third earns none. Try ₹100 per payment.|पहली किस्त पर दो साल और दूसरी पर एक साल का ब्याज मिलेगा। तीसरी पर कोई ब्याज नहीं मिलेगा। हर किस्त ₹100 मानें।|ਪਹਿਲੀ ਕਿਸ਼ਤ ਉੱਤੇ ਦੋ ਸਾਲ ਤੇ ਦੂਜੀ ਉੱਤੇ ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ ਮਿਲੇਗਾ। ਤੀਜੀ ਉੱਤੇ ਕੋਈ ਵਿਆਜ ਨਹੀਂ ਮਿਲੇਗਾ। ਹਰ ਕਿਸ਼ਤ ₹100 ਮੰਨੋ।",
        [
          `₹${100 + 2 * r} + ₹${100 + r} + ₹100 = ₹${300 + 3 * r}`,
          f(`${total} × 100 ÷ ${300 + 3 * r} = ${p}`),
        ],
      );
    }
    case 144: {
      const a = (p * r) / 100 + p;
      return ask(
        `Tara is 14 and Aman is 13. Divide ${m(p + a)} between them at ${R} per annum compounded annually so that each receives the same amount on turning 20. What is Tara’s share today?|तारा की उम्र 14 साल और अमन की 13 साल है। ${m(p + a)} को ${R} सालाना चक्रवृद्धि ब्याज पर इस तरह बाँटें कि दोनों को 20 साल का होने पर बराबर राशि मिले। तारा का आज का हिस्सा कितना है?|ਤਾਰਾ ਦੀ ਉਮਰ 14 ਸਾਲ ਤੇ ਅਮਨ ਦੀ 13 ਸਾਲ ਹੈ। ${m(p + a)} ਨੂੰ ${R} ਸਾਲਾਨਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਉੱਤੇ ਇਸ ਤਰ੍ਹਾਂ ਵੰਡੋ ਕਿ ਦੋਵਾਂ ਨੂੰ 20 ਸਾਲ ਦੇ ਹੋਣ ਉੱਤੇ ਬਰਾਬਰ ਰਕਮ ਮਿਲੇ। ਅੱਜ ਤਾਰਾ ਦਾ ਹਿੱਸਾ ਕਿੰਨਾ ਹੈ?`,
        a,
        `Aman’s share grows for one extra year. For each ₹100 Aman gets now, Tara needs ₹${100 + r} today.|अमन के हिस्से को एक साल अधिक मिलेगा। इसलिए आज अमन के हर ₹100 के लिए तारा को ₹${100 + r} चाहिए।|ਅਮਨ ਦੇ ਹਿੱਸੇ ਨੂੰ ਇੱਕ ਸਾਲ ਵੱਧ ਮਿਲੇਗਾ। ਇਸ ਲਈ ਅੱਜ ਅਮਨ ਦੇ ਹਰ ₹100 ਪਿੱਛੇ ਤਾਰਾ ਨੂੰ ₹${100 + r} ਚਾਹੀਦੇ ਹਨ।`,
        [
          `${100 + r} + 100 = ${200 + r}`,
          f(`${p + a} × ${100 + r} ÷ ${200 + r} = ${a}`),
        ],
        m,
        [p, (p + a) / 2, a + (p * r) / 100],
      );
    }
    case 146: {
      const a = 156 * k,
        b = 143 * k,
        d = 132 * k;
      return ask(
        `Divide ${m(a + b + d)} into three parts so that at 10% simple interest per annum they amount to equal sums after 1, 2 and 3 years respectively. Find the first part.|${m(a + b + d)} को तीन भागों में इस तरह बाँटें कि 10% वार्षिक साधारण ब्याज पर क्रमशः 1, 2 और 3 साल बाद तीनों राशियाँ बराबर हों। पहला भाग कितना है?|${m(a + b + d)} ਨੂੰ ਤਿੰਨ ਹਿੱਸਿਆਂ ਵਿੱਚ ਇਸ ਤਰ੍ਹਾਂ ਵੰਡੋ ਕਿ 10% ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਨਾਲ ਕ੍ਰਮਵਾਰ 1, 2 ਅਤੇ 3 ਸਾਲ ਬਾਅਦ ਤਿੰਨੋਂ ਰਕਮਾਂ ਬਰਾਬਰ ਹੋਣ। ਪਹਿਲਾ ਹਿੱਸਾ ਕਿੰਨਾ ਹੈ?`,
        a,
        "₹100 becomes ₹110, ₹120 or ₹130. For equal final amounts, the starting sums must be in the inverse ratio.|₹100 से क्रमशः ₹110, ₹120 और ₹130 बनते हैं। अंतिम राशि बराबर रखने के लिए शुरुआती हिस्से उलटे अनुपात में होंगे।|₹100 ਤੋਂ ਕ੍ਰਮਵਾਰ ₹110, ₹120 ਤੇ ₹130 ਬਣਦੇ ਹਨ। ਅੰਤਿਮ ਰਕਮ ਬਰਾਬਰ ਰੱਖਣ ਲਈ ਸ਼ੁਰੂਆਤੀ ਹਿੱਸੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੋਣਗੇ।",
        [
          "$\\frac{1}{11}:\\frac{1}{12}:\\frac{1}{13}=156:143:132$",
          f(`${a + b + d} × 156 ÷ 431 = ${a}`),
        ],
        m,
        [b, d, (a + b + d) / 3],
      );
    }
    default:
      throw Error("Unknown Interest template " + id);
  }
}
