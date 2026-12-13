import type { Say, Worked } from "./exam-lessons";
export function applications(
  n: number,
  source: string,
  stem: string,
  answer: string,
  t: Say,
): Worked | undefined {
  const [a = "", b = ""] = Array.from(
    source.matchAll(/(\d+(?:\.\d+)?(?:√3(?:\/3)?)?) m\b/g),
    (m) => m[1]!,
  );
  const [u = "", v = u] = Array.from(source.matchAll(/\d+°/g), (m) => m[0]);
  const tan = (x: string) =>
    x === "30°" ? "(1/√3)" : x === "45°" ? "1" : "√3";
  const sine = u === "30°" ? "(1/2)" : u === "45°" ? "(1/√2)" : "(√3/2)";
  const work = (rule: string, ...lines: string[]) => ({ stem, rule, lines });
  const finish = (expr: string) => `${expr} = ${answer}`;
  const width = t(
    "Divide the vertical height by the tangent of the angle to get the horizontal distance.",
    "क्षैतिज दूरी के लिए ऊँचाई को कोण के tan से भाग दें।",
    "ਲੇਟਵੀਂ ਦੂਰੀ ਲਈ ਉਚਾਈ ਨੂੰ ਕੋਣ ਦੇ tan ਨਾਲ ਭਾਗ ਦਿਓ।",
  );
  const gap = t(
    "The vertical side is the difference between the two heights.",
    "यहाँ खड़ी भुजा दोनों ऊँचाइयों का अंतर है।",
    "ਇੱਥੇ ਖੜ੍ਹੀ ਭੁਜਾ ਦੋਹਾਂ ਉਚਾਈਆਂ ਦਾ ਫ਼ਰਕ ਹੈ।",
  );
  const drop = t(
    "The second top is lower. Subtract the drop from the first height.",
    "दूसरा सिरा नीचे है। पहली ऊँचाई में से दोनों का अंतर घटाएँ।",
    "ਦੂਜਾ ਸਿਰਾ ਹੇਠਾਂ ਹੈ। ਪਹਿਲੀ ਉਚਾਈ ਵਿੱਚੋਂ ਦੋਹਾਂ ਦਾ ਫ਼ਰਕ ਘਟਾਓ।",
  );
  const rise = t(
    "The angle gives the rise above the starting level. Add this rise to the starting height.",
    "कोण से शुरुआती स्तर के ऊपर की ऊँचाई मिलती है। इसे शुरुआती ऊँचाई में जोड़ें।",
    "ਕੋਣ ਤੋਂ ਪਹਿਲੇ ਪੱਧਰ ਤੋਂ ਉੱਪਰ ਦੀ ਉਚਾਈ ਮਿਲਦੀ ਹੈ। ਇਸ ਨੂੰ ਪਹਿਲੀ ਉਚਾਈ ਵਿੱਚ ਜੋੜੋ।",
  );
  if (n === 5)
    return work(
      t(
        "The angle is measured to the tip. Subtract the building height to get the length of the flagstaff.",
        "कोण डंडे के सिरे तक है। कुल ऊँचाई से इमारत की ऊँचाई घटाएँ।",
        "ਕੋਣ ਡੰਡੇ ਦੇ ਸਿਰੇ ਤੱਕ ਹੈ। ਕੁੱਲ ਉਚਾਈ ਵਿੱਚੋਂ ਇਮਾਰਤ ਦੀ ਉਚਾਈ ਘਟਾਓ।",
      ),
      `H = ${b} tan ${u} = ${b} × ${tan(u)}`,
      finish(`H − ${a}`),
    );
  if ((n >= 7 && n <= 11) || (n >= 92 && n <= 94))
    return work(
      n >= 92
        ? t(
            "The river width is the horizontal side. The angle at the opposite bank equals the angle of depression.",
            "नदी की चौड़ाई क्षैतिज भुजा है। दूसरे किनारे पर बना कोण अवनमन कोण के बराबर है।",
            "ਦਰਿਆ ਦੀ ਚੌੜਾਈ ਲੇਟਵੀਂ ਭੁਜਾ ਹੈ। ਦੂਜੇ ਕੰਢੇ ਉੱਤੇ ਬਣਿਆ ਕੋਣ ਨਿਵਾਣ ਕੋਣ ਦੇ ਬਰਾਬਰ ਹੈ।",
          )
        : width,
      `tan ${u} = ${a}/d`,
      finish(`d = ${a}/${tan(u)}`),
    );
  if (n >= 12 && n <= 14)
    return work(
      t(
        "Compare the height with the distance along the ground.",
        "ऊँचाई और जमीन पर दूरी का अनुपात लें।",
        "ਉਚਾਈ ਅਤੇ ਜ਼ਮੀਨ ਉੱਤੇ ਦੂਰੀ ਦਾ ਅਨੁਪਾਤ ਲਓ।",
      ),
      `tan θ = (${n === 13 ? a : b})/${n === 13 ? b : a} = ${tan(answer)}`,
      finish("θ"),
    );
  if ([15, 16, 17, 85].includes(n))
    return work(
      drop,
      `d = ${b} tan ${u} = ${b} × ${tan(u)}`,
      finish(`${a} − d`),
    );
  if (n === 22)
    stem = t(
      `A pole is ${a} m high. From a point ${b} m above level ground, the angle of depression of its top is ${u}. Find the horizontal distance to the pole.`,
      `एक खंभे की ऊँचाई ${a} m है। समतल जमीन से ${b} m ऊपर एक बिंदु से खंभे के सिरे का अवनमन कोण ${u} है। खंभे से इस बिंदु की क्षैतिज दूरी कितनी है?`,
      `ਇੱਕ ਖੰਭਾ ${a} m ਉੱਚਾ ਹੈ। ਪੱਧਰੀ ਜ਼ਮੀਨ ਤੋਂ ${b} m ਉੱਪਰ ਇੱਕ ਬਿੰਦੂ ਤੋਂ ਖੰਭੇ ਦੇ ਸਿਰੇ ਦਾ ਨਿਵਾਣ ਕੋਣ ${u} ਹੈ। ਇਸ ਬਿੰਦੂ ਤੋਂ ਖੰਭੇ ਦੀ ਲੇਟਵੀਂ ਦੂਰੀ ਕਿੰਨੀ ਹੈ?`,
    );
  if ([19, 20, 22, 76, 86, 87].includes(n)) {
    const [hi, lo] = [19, 20].includes(n) ? [a, b] : [b, a];
    return work(
      gap,
      `d tan ${u} = ${hi} − ${lo}`,
      finish(`d = (${hi} − ${lo})/${tan(u)}`),
    );
  }
  if ([23, 36, 47].includes(n))
    return work(
      t(
        "The sloping side is known. Multiply its length by the sine of the angle with the ground.",
        "तिरछी भुजा की लंबाई को जमीन के साथ बने कोण के sin से गुणा करें।",
        "ਤਿਰਛੀ ਭੁਜਾ ਦੀ ਲੰਬਾਈ ਨੂੰ ਜ਼ਮੀਨ ਨਾਲ ਬਣੇ ਕੋਣ ਦੇ sin ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      ),
      `h = ${a} sin ${u}`,
      finish(`h = ${a} × ${sine}`),
    );
  if ([24, 40, 41, 42, 44, 45].includes(n))
    return work(
      n === 44
        ? t(
            "The tree was as tall as the stump and the broken part put together.",
            "बचे हुए तने और टूटे हिस्से की लंबाइयाँ जोड़ें।",
            "ਬਚੇ ਹੋਏ ਤਣੇ ਅਤੇ ਟੁੱਟੇ ਹਿੱਸੇ ਦੀਆਂ ਲੰਬਾਈਆਂ ਜੋੜੋ।",
          )
        : t(
            "The sloping side is the hypotenuse. Divide the height by the sine of the angle.",
            "तिरछी भुजा कर्ण है। ऊँचाई को कोण के sin से भाग दें।",
            "ਤਿਰਛੀ ਭੁਜਾ ਕਰਣ ਹੈ। ਉਚਾਈ ਨੂੰ ਕੋਣ ਦੇ sin ਨਾਲ ਭਾਗ ਦਿਓ।",
          ),
      `L sin ${u} = ${a}`,
      finish(n === 44 ? `${a} + L = ${a} + ${a}/${sine}` : `L = ${a}/${sine}`),
    );
  if ([25, 26, 29].includes(n))
    return work(
      t(
        "The shadow is the base of the triangle. Multiply its length by the tangent of the sun’s angle.",
        "छाया त्रिभुज का आधार है। इसकी लंबाई को सूर्य के उन्नयन कोण के tan से गुणा करें।",
        "ਪਰਛਾਵਾਂ ਤਿਕੋਣ ਦਾ ਆਧਾਰ ਹੈ। ਇਸ ਦੀ ਲੰਬਾਈ ਨੂੰ ਸੂਰਜ ਦੇ ਉਚਾਣ ਕੋਣ ਦੇ tan ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      ),
      `h = ${a} tan ${u}`,
      finish(`h = ${a} × ${tan(u)}`),
    );
  if (n === 27)
    return work(
      t(
        "The shadow is longer at 30°. Write both lengths using the same height h.",
        "30° पर छाया लंबी है। दोनों छायाओं के लिए एक ही ऊँचाई h लें।",
        "30° ਉੱਤੇ ਪਰਛਾਵਾਂ ਲੰਮਾ ਹੈ। ਦੋਹਾਂ ਪਰਛਾਵਿਆਂ ਲਈ ਇੱਕੋ ਉਚਾਈ h ਲਓ।",
      ),
      `h√3 − h/√3 = ${a}`,
      `2h/√3 = ${a}`,
      finish(`h = ${a}√3/2`),
    );
  if (n === 28)
    return work(
      t(
        "At 30°, the shadow is √3 times the height h.",
        "30° पर छाया की लंबाई ऊँचाई h की √3 गुनी है।",
        "30° ਉੱਤੇ ਪਰਛਾਵੇਂ ਦੀ ਲੰਬਾਈ ਉਚਾਈ h ਤੋਂ √3 ਗੁਣਾ ਹੈ।",
      ),
      `h√3 − h = ${a}`,
      finish(`h = ${a}/(√3 − 1) = ${a}(√3 + 1)/2`),
    );
  if ([30, 31, 32, 43, 48].includes(n))
    return work(width, `d tan ${u} = ${a}`, finish(`d = ${a}/${tan(u)}`));
  if (n >= 33 && n <= 35)
    return work(
      t(
        "The pole stays the same height. First find its height from the old shadow.",
        "खंभे की ऊँचाई वही रहती है। पहले पुरानी छाया से ऊँचाई निकालें।",
        "ਖੰਭੇ ਦੀ ਉਚਾਈ ਉਹੀ ਰਹਿੰਦੀ ਹੈ। ਪਹਿਲਾਂ ਪੁਰਾਣੇ ਪਰਛਾਵੇਂ ਤੋਂ ਉਚਾਈ ਕੱਢੋ।",
      ),
      `h = ${a} tan ${u}`,
      finish(`h/tan ${v} = ${a} × ${tan(u)}/${tan(v)}`),
    );
  if ([38, 39, 46].includes(n))
    return work(
      t(
        "The distance along the ground is next to the angle. Use cosine.",
        "जमीन पर दूरी कोण से सटी भुजा है। इसलिए cos लें।",
        "ਜ਼ਮੀਨ ਉੱਤੇ ਦੂਰੀ ਕੋਣ ਨਾਲ ਲੱਗਦੀ ਭੁਜਾ ਹੈ। ਇਸ ਲਈ cos ਲਓ।",
      ),
      `d = ${a} cos ${u}`,
      finish(
        `d = ${a} × ${u === "60°" ? "(1/2)" : u === "45°" ? "(1/√2)" : "(√3/2)"}`,
      ),
    );
  if (n === 51 || n === 54)
    stem = t(
      `Two points on level ground are ${a} m apart, in line with the foot of a tower and on the same side of it. The angles of elevation of its top at the nearer and farther points are ${u} and ${v}, respectively. How far is the ${n === 51 ? "farther" : "nearer"} point from the foot of the tower?`,
      `एक मीनार के एक ही ओर दो बिंदु उसके आधार की सीध में ${a} m की दूरी पर हैं। पास और दूर के बिंदुओं से मीनार के शीर्ष के उन्नयन कोण क्रमशः ${u} और ${v} हैं। ${n === 51 ? "दूर" : "पास"} वाले बिंदु से मीनार के आधार की दूरी कितनी है?`,
      `ਇੱਕ ਮੀਨਾਰ ਦੇ ਇੱਕੋ ਪਾਸੇ ਦੋ ਬਿੰਦੂ ਇਸ ਦੇ ਪੈਰ ਦੀ ਸੇਧ ਵਿੱਚ ${a} m ਦੀ ਵਿੱਥ ਉੱਤੇ ਹਨ। ਨੇੜਲੇ ਅਤੇ ਦੂਰ ਵਾਲੇ ਬਿੰਦੂ ਤੋਂ ਮੀਨਾਰ ਦੀ ਚੋਟੀ ਦੇ ਉਚਾਣ ਕੋਣ ਕ੍ਰਮਵਾਰ ${u} ਅਤੇ ${v} ਹਨ। ${n === 51 ? "ਦੂਰ ਵਾਲੇ" : "ਨੇੜਲੇ"} ਬਿੰਦੂ ਤੋਂ ਮੀਨਾਰ ਦੇ ਪੈਰ ਦੀ ਦੂਰੀ ਕਿੰਨੀ ਹੈ?`,
    );
  if (n === 51 || n === 62)
    return work(
      t(
        "At 45° the distance equals the height h. At 30° it is h√3. Subtract the two distances.",
        "45° पर दूरी ऊँचाई h के बराबर है। 30° पर दूरी h√3 है। दोनों का अंतर लें।",
        "45° ਉੱਤੇ ਦੂਰੀ ਉਚਾਈ h ਦੇ ਬਰਾਬਰ ਹੈ। 30° ਉੱਤੇ ਦੂਰੀ h√3 ਹੈ। ਦੋਹਾਂ ਦਾ ਫ਼ਰਕ ਲਓ।",
      ),
      `h√3 − h = ${a}`,
      `h = ${a}/(√3 − 1) = ${a}(√3 + 1)/2`,
      finish(n === 51 ? `h + ${a}` : "h"),
    );
  if (n === 53)
    return work(
      t(
        "The distance stays fixed. The height triples because tan 60° is three times tan 30°.",
        "दूरी नहीं बदली। tan 60° का मान tan 30° से तीन गुना है, इसलिए ऊँचाई तीन गुनी हो गई।",
        "ਦੂਰੀ ਉਹੀ ਰਹੀ। tan 60° ਦਾ ਮੁੱਲ tan 30° ਤੋਂ ਤਿੰਨ ਗੁਣਾ ਹੈ, ਇਸ ਲਈ ਉਚਾਈ ਤਿੰਨ ਗੁਣੀ ਹੋ ਗਈ।",
      ),
      `3h − h = ${a}`,
      finish(`h = ${a}/2`),
    );
  if (n === 54)
    return work(
      t(
        "Call the nearer distance x. Both points give the same tower height.",
        "पास वाले बिंदु की दूरी x मानें। दोनों बिंदुओं से मीनार की ऊँचाई समान मिलेगी।",
        "ਨੇੜਲੇ ਬਿੰਦੂ ਦੀ ਦੂਰੀ x ਮੰਨੋ। ਦੋਹਾਂ ਬਿੰਦੂਆਂ ਤੋਂ ਮੀਨਾਰ ਦੀ ਉਚਾਈ ਇੱਕੋ ਮਿਲੇਗੀ।",
      ),
      `x tan 60° = (x + ${a}) tan 45°`,
      `x(√3 − 1) = ${a}`,
      finish(`x = ${a}(√3 + 1)/2`),
    );
  if ([59, 64, 68, 69, 70, 71, 72].includes(n)) {
    if (n === 70)
      stem = t(
        `Two towers stand on the same side of a point P, with their feet in line with P. From P, the angles of elevation of the tops of the ${a} m and ${b} m towers are ${u} and ${v}, respectively. How far apart are the towers?`,
        `दो मीनारें बिंदु P की एक ही ओर हैं और उनके आधार P की सीध में हैं। P से ${a} m और ${b} m ऊँची मीनारों के शीर्ष के उन्नयन कोण क्रमशः ${u} और ${v} हैं। मीनारों के बीच की दूरी कितनी है?`,
        `ਦੋ ਮੀਨਾਰਾਂ ਬਿੰਦੂ P ਦੇ ਇੱਕੋ ਪਾਸੇ ਹਨ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਪੈਰ P ਦੀ ਸੇਧ ਵਿੱਚ ਹਨ। P ਤੋਂ ${a} m ਅਤੇ ${b} m ਉੱਚੀਆਂ ਮੀਨਾਰਾਂ ਦੀਆਂ ਚੋਟੀਆਂ ਦੇ ਉਚਾਣ ਕੋਣ ਕ੍ਰਮਵਾਰ ${u} ਅਤੇ ${v} ਹਨ। ਮੀਨਾਰਾਂ ਵਿਚਕਾਰ ਕਿੰਨੀ ਦੂਰੀ ਹੈ?`,
      );
    const far =
      n === 70 || n === 71 ? `${b}/tan ${v}` : n === 69 ? a : `${a}√3`;
    const near = n === 70 || n === 71 || n === 72 ? a : `${a}/√3`;
    return work(
      t(
        "Both distances start at the same point. Subtract the shorter one.",
        "दोनों दूरियाँ एक ही बिंदु से मापी गई हैं। बड़ी दूरी में से छोटी दूरी घटाएँ।",
        "ਦੋਵੇਂ ਦੂਰੀਆਂ ਇੱਕੋ ਬਿੰਦੂ ਤੋਂ ਮਾਪੀਆਂ ਹਨ। ਵੱਡੀ ਦੂਰੀ ਵਿੱਚੋਂ ਛੋਟੀ ਘਟਾਓ।",
      ),
      n === 69 ? `h = ${a} tan 45° = ${a}` : "d = h/tan θ",
      `D = ${far}, d = ${near}`,
      finish(`D − d = ${far} − ${near}`),
    );
  }
  if (n === 78)
    stem = t(
      `Two points on a straight road are ${a} m apart. The foot of a tower lies between them. The angle of elevation of its top from each point is 45°. Find the height of the tower.`,
      `एक सीधी सड़क पर दो बिंदु ${a} m दूर हैं। एक मीनार का आधार उनके बीच है। दोनों बिंदुओं से मीनार के शीर्ष का उन्नयन कोण 45° है। मीनार की ऊँचाई कितनी है?`,
      `ਇੱਕ ਸਿੱਧੀ ਸੜਕ ਉੱਤੇ ਦੋ ਬਿੰਦੂ ${a} m ਦੂਰ ਹਨ। ਇੱਕ ਮੀਨਾਰ ਦਾ ਪੈਰ ਇਨ੍ਹਾਂ ਵਿਚਕਾਰ ਹੈ। ਦੋਹਾਂ ਬਿੰਦੂਆਂ ਤੋਂ ਮੀਨਾਰ ਦੀ ਚੋਟੀ ਦਾ ਉਚਾਣ ਕੋਣ 45° ਹੈ। ਮੀਨਾਰ ਦੀ ਉਚਾਈ ਕਿੰਨੀ ਹੈ?`,
    );
  if (n === 60 || n === 78)
    return work(
      t(
        "The tower or lighthouse lies between the two points. Add the distances on either side.",
        "दोनों बिंदु विपरीत ओर हैं। दोनों ओर की दूरियाँ जोड़ें।",
        "ਦੋਵੇਂ ਬਿੰਦੂ ਉਲਟ ਪਾਸਿਆਂ ਉੱਤੇ ਹਨ। ਦੋਹਾਂ ਪਾਸਿਆਂ ਦੀਆਂ ਦੂਰੀਆਂ ਜੋੜੋ।",
      ),
      `h/tan ${u} + h/tan ${v} = ${a}`,
      n === 60 ? `4h/√3 = ${a}` : `2h = ${a}`,
      finish(n === 60 ? `h = ${a}√3/4` : `h = ${a}/2`),
    );
  if (n === 63)
    return work(
      t(
        "Only the final angle is needed. Use the building height and 30°.",
        "अंतिम दूरी के लिए इमारत की ऊँचाई और 30° का कोण ही चाहिए।",
        "ਅਖੀਰਲੀ ਦੂਰੀ ਲਈ ਇਮਾਰਤ ਦੀ ਉਚਾਈ ਅਤੇ 30° ਦਾ ਕੋਣ ਹੀ ਚਾਹੀਦਾ ਹੈ।",
      ),
      finish(`d = ${a}/tan 30° = ${a}√3`),
    );
  if (n === 66) {
    const speed = Number(source.match(/(\d+) km/)?.[1]),
      seconds = Number(source.match(/(\d+) second/)?.[1]),
      d = (speed * seconds * 5) / 18;
    return work(
      t(
        "Convert the speed to metres per second. The car covers the difference between the two distances from the tower.",
        "चाल को मीटर प्रति सेकंड में बदलें। कार जितना चली, उतना ही मीनार से दूरी घटी।",
        "ਚਾਲ ਨੂੰ ਮੀਟਰ ਪ੍ਰਤੀ ਸਕਿੰਟ ਵਿੱਚ ਬਦਲੋ। ਕਾਰ ਜਿੰਨਾ ਚੱਲੀ, ਮੀਨਾਰ ਤੋਂ ਦੂਰੀ ਓਨੀ ਹੀ ਘਟੀ।",
      ),
      `d = ${speed} × 5/18 × ${seconds} = ${d} m`,
      `h√3 − h/√3 = ${d}`,
      finish(`h = ${d}√3/2`),
    );
  }
  if (n === 67)
    return work(
      t(
        "Use the 45° angle to find the height. Then use that height at B.",
        "पहले 45° से ऊँचाई निकालें। फिर इसी ऊँचाई का उपयोग B से दूरी निकालने में करें।",
        "ਪਹਿਲਾਂ 45° ਤੋਂ ਉਚਾਈ ਕੱਢੋ। ਫਿਰ ਇਸੇ ਉਚਾਈ ਤੋਂ B ਦੀ ਦੂਰੀ ਕੱਢੋ।",
      ),
      `h = ${a} tan 45° = ${a}`,
      finish(`d = ${a}/tan 30°`),
    );
  if ([73, 74, 77, 83, 84].includes(n))
    return work(
      rise,
      `h = ${b} tan ${u} = ${b} × ${tan(u)}`,
      finish(`${a} + h`),
    );
  if (n === 75)
    return work(
      t(
        "Subtract the rise above eye level from the full height.",
        "इमारत की ऊँचाई से आँख के स्तर से ऊपर का हिस्सा घटाएँ।",
        "ਇਮਾਰਤ ਦੀ ਉਚਾਈ ਵਿੱਚੋਂ ਅੱਖਾਂ ਦੇ ਪੱਧਰ ਤੋਂ ਉੱਪਰ ਦਾ ਹਿੱਸਾ ਘਟਾਓ।",
      ),
      finish(`${a} − ${b} tan ${u}`),
    );
  if ([88, 89, 91].includes(n))
    return work(
      t(
        "Look down to the foot of the tower first. This gives the horizontal distance d.",
        "पहले मीनार के आधार तक का अवनमन कोण लें। इससे क्षैतिज दूरी d मिलेगी।",
        "ਪਹਿਲਾਂ ਮੀਨਾਰ ਦੇ ਪੈਰ ਤੱਕ ਦਾ ਨਿਵਾਣ ਕੋਣ ਲਓ। ਇਸ ਤੋਂ ਲੇਟਵੀਂ ਦੂਰੀ d ਮਿਲੇਗੀ।",
      ),
      `d = ${a}/tan ${u} = ${a}/${tan(u)}`,
      finish(n === 89 ? "d" : `${a} + d tan ${v}`),
    );
  if (n === 90)
    return work(
      t(
        "The two triangles have the same base. The part above the roof is three times the part below it.",
        "दोनों त्रिभुजों का आधार एक है। छत से ऊपर का भाग नीचे के भाग से तीन गुना है।",
        "ਦੋਹਾਂ ਤਿਕੋਣਾਂ ਦਾ ਆਧਾਰ ਇੱਕੋ ਹੈ। ਛੱਤ ਤੋਂ ਉੱਪਰ ਦਾ ਹਿੱਸਾ ਹੇਠਲੇ ਹਿੱਸੇ ਤੋਂ ਤਿੰਨ ਗੁਣਾ ਹੈ।",
      ),
      "tan 60°/tan 30° = 3",
      `h + 3h = ${a}`,
      finish(`h = ${a}/4`),
    );
  if (n >= 95 && n <= 96)
    return work(
      t(
        "Subtract the roof height from the height of the mast tip. Both use the same distance d.",
        "डंडे के सिरे की ऊँचाई से छत की ऊँचाई घटाएँ। दोनों में दूरी d एक ही है।",
        "ਡੰਡੇ ਦੇ ਸਿਰੇ ਦੀ ਉਚਾਈ ਵਿੱਚੋਂ ਛੱਤ ਦੀ ਉਚਾਈ ਘਟਾਓ। ਦੋਹਾਂ ਲਈ ਦੂਰੀ d ਇੱਕੋ ਹੈ।",
      ),
      "h = d tan 60° − d tan 45° = d(√3 − 1)",
      finish(
        n === 95 ? `h = ${a}(√3 − 1)` : `d = ${a}/(√3 − 1) = ${a}(√3 + 1)/2`,
      ),
    );
}
