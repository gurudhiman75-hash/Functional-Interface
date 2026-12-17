import { T, f, g, ln, sq, isInt, type ModeFn } from "./native-steps-core";
import { lengthsInCm } from "./stem-norm";

const vu = (u: string) => `\\text{${u}}^{3}`;
const au = (u: string) => `\\text{${u}}^{2}`;
const R2 = "\\sqrt{2}";
const R3 = "\\sqrt{3}";
const cbrt = (x: number) => Math.round(Math.cbrt(x) * 1e9) / 1e9;
const has = (stem: string, re: RegExp) => re.test(stem);

const askVol = T("volume", "आयतन", "ਆਇਤਨ");
const askSurf = T("total surface area", "कुल पृष्ठीय क्षेत्रफल", "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ");
const askLat = T("area of the four side faces", "चारों पार्श्व फलकों का क्षेत्रफल", "ਚਾਰੇ ਪਾਸੇ ਦੇ ਫਲਕਾਂ ਦਾ ਖੇਤਰਫਲ");
const askSide = T("side of the cube", "घन की भुजा", "ਘਣ ਦੀ ਭੁਜਾ");
const askH = T("height", "ऊँचाई", "ਉਚਾਈ");

export const CP007_MODES: Record<string, ModeFn> = {
  findCubeVolume: ([a], u) => ({
    given: [g("a", a, u.len)],
    asked: askVol,
    why: T(
      "A cube has equal length, breadth and height. Multiply the edge length by itself twice to get the volume, a × a × a.",
      "घन की लंबाई, चौड़ाई और ऊँचाई बराबर होती हैं। इसलिए उसका आयतन भुजा × भुजा × भुजा होता है।",
      "ਘਣ ਦੀ ਲੰਬਾਈ, ਚੌੜਾਈ ਅਤੇ ਉਚਾਈ ਬਰਾਬਰ ਹੁੰਦੀਆਂ ਹਨ। ਇਸ ਲਈ ਇਸ ਦਾ ਆਇਤਨ ਭੁਜਾ × ਭੁਜਾ × ਭੁਜਾ ਹੁੰਦਾ ਹੈ।",
    ),
    lines: [`V = a^{3} = ${f(a)} \\times ${f(a)} \\times ${f(a)} = ${f(a ** 3)}\\,${vu(u.len)}`],
    value: a ** 3,
  }),
  findCubeSurfaceArea: ([a], u, stem) => {
    const side = has(stem, /vertical|lateral|side faces/i);
    const k = side ? 4 : 6;
    return {
      given: [g("a", a, u.len)],
      asked: side ? askLat : askSurf,
      why: side
        ? T(
            "Only the four walls count, not the top and bottom. Each wall is a square of side a.",
            "सिर्फ़ चारों दीवारें गिननी हैं, ऊपर-नीचे की सतह नहीं। हर दीवार भुजा a का वर्ग है।",
            "ਸਿਰਫ਼ ਚਾਰੇ ਕੰਧਾਂ ਗਿਣਨੀਆਂ ਹਨ, ਉੱਪਰ-ਹੇਠਾਂ ਦੀ ਸਤ੍ਹਾ ਨਹੀਂ। ਹਰ ਕੰਧ ਭੁਜਾ a ਦਾ ਵਰਗ ਹੈ।",
          )
        : T(
            "A cube has 6 identical square faces, each of area a².",
            "घन के 6 एक जैसे वर्गाकार फलक होते हैं, हर एक का क्षेत्रफल a²।",
            "ਘਣ ਦੇ 6 ਇੱਕੋ ਜਿਹੇ ਵਰਗ ਫਲਕ ਹੁੰਦੇ ਹਨ, ਹਰ ਇੱਕ ਦਾ ਖੇਤਰਫਲ a²।",
          ),
      lines: [`${k}a^{2} = ${k} \\times ${f(a)}^{2} = ${k} \\times ${f(sq(a))} = ${f(k * sq(a))}\\,${au(u.len)}`],
      value: k * sq(a),
    };
  },
  findCubeSideFromVolume: (n, u) => {
    if (n.length >= 3) {
      const [l, b, h] = n as [number, number, number];
      const V = l * b * h;
      const a = cbrt(V);
      if (!isInt(a)) return null;
      return {
        given: [`${f(l)} \\times ${f(b)} \\times ${f(h)}\\,${ln(u.len)}`],
        asked: askSide,
        why: T(
          "Equal volume means the cube holds the same space. Find the cuboid's volume first, then take the cube root.",
          "आयतन बराबर है, इसलिए पहले घनाभ का आयतन निकालिए, फिर उसका घनमूल लीजिए।",
          "ਆਇਤਨ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਘਣਾਭ ਦਾ ਆਇਤਨ ਕੱਢੋ, ਫਿਰ ਉਸ ਦਾ ਘਣਮੂਲ ਲਓ।",
        ),
        lines: [`V = ${f(l)} \\times ${f(b)} \\times ${f(h)} = ${f(V)}`, `a = \\sqrt[3]{${f(V)}} = ${f(a)}\\,${ln(u.len)}`],
        value: a,
      };
    }
    const V = n[0]!;
    const a = cbrt(V);
    if (!isInt(a)) return null;
    return {
      given: [g("V", V, `${u.len}³`)],
      asked: askSide,
      why: T(
        "Volume = a × a × a, so the side is the number that multiplies by itself three times to give V.",
        "आयतन = a × a × a, इसलिए भुजा वह संख्या है जिसे तीन बार गुणा करने पर V मिले (घनमूल)।",
        "ਆਇਤਨ = a × a × a, ਇਸ ਲਈ ਭੁਜਾ ਉਹ ਸੰਖਿਆ ਹੈ ਜਿਸ ਨੂੰ ਤਿੰਨ ਵਾਰ ਗੁਣਾ ਕਰਨ ਨਾਲ V ਮਿਲੇ (ਘਣਮੂਲ)।",
      ),
      lines: [`a^{3} = ${f(V)} \\Rightarrow a = \\sqrt[3]{${f(V)}} = ${f(a)}\\,${ln(u.len)}`],
      value: a,
    };
  },
  findCubeDiagonal: ([a], u, stem) => {
    const face = has(stem, /face/i) && !has(stem, /space diagonal/i);
    const r = face ? R2 : R3;
    return {
      given: [g("a", a, u.len)],
      asked: face
        ? T("diagonal of a face", "एक फलक का विकर्ण", "ਇੱਕ ਫਲਕ ਦਾ ਵਿਕਰਣ")
        : T("space diagonal", "घन का अंतः विकर्ण", "ਘਣ ਦਾ ਅੰਦਰਲਾ ਵਿਕਰਣ"),
      why: face
        ? T(
            "A face is a square, so its diagonal is the hypotenuse of a right triangle with both sides a: a√2.",
            "फलक वर्ग है, इसलिए उसका विकर्ण दोनों भुजाएँ a वाले समकोण त्रिभुज का कर्ण है: a√2।",
            "ਫਲਕ ਵਰਗ ਹੈ, ਇਸ ਲਈ ਉਸ ਦਾ ਵਿਕਰਣ ਦੋਵੇਂ ਭੁਜਾਵਾਂ a ਵਾਲੇ ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਕਰਣ ਹੈ: a√2।",
          )
        : T(
            "The longest line inside a cube joins opposite corners. Use √(a² + a² + a²) = a√3.",
            "घन के भीतर सबसे लंबी रेखा आमने-सामने के कोनों को जोड़ती है। √(a² + a² + a²) = a√3।",
            "ਘਣ ਦੇ ਅੰਦਰ ਸਭ ਤੋਂ ਲੰਬੀ ਰੇਖਾ ਆਹਮੋ-ਸਾਹਮਣੇ ਦੇ ਕੋਨਿਆਂ ਨੂੰ ਜੋੜਦੀ ਹੈ। √(a² + a² + a²) = a√3।",
          ),
      lines: [`d = a${r} = ${f(a)}${r}\\,${ln(u.len)}`],
      value: a * Math.sqrt(face ? 2 : 3),
    };
  },
  findCubeSideFromDiagonal: ([k, r], u, stem) => {
    const face = has(stem, /face/i) && !has(stem, /space diagonal/i);
    if (r !== (face ? 2 : 3)) return null;
    const rt = face ? R2 : R3;
    return {
      given: [`d = ${f(k)}${rt}\\,${ln(u.len)}`],
      asked: askSide,
      why: face
        ? T(
            "A face diagonal is a√2. Compare it with the given value and the side can be read off.",
            "फलक का विकर्ण a√2 होता है। दिए गए मान से तुलना करने पर भुजा सीधे मिल जाती है।",
            "ਫਲਕ ਦਾ ਵਿਕਰਣ a√2 ਹੁੰਦਾ ਹੈ। ਦਿੱਤੇ ਮੁੱਲ ਨਾਲ ਤੁਲਨਾ ਕਰਨ ਨਾਲ ਭੁਜਾ ਸਿੱਧੀ ਮਿਲ ਜਾਂਦੀ ਹੈ।",
          )
        : T(
            "The space diagonal of a cube is a√3. Compare it with the given value and the side can be read off.",
            "घन का अंतः विकर्ण a√3 होता है। दिए गए मान से तुलना करने पर भुजा सीधे मिल जाती है।",
            "ਘਣ ਦਾ ਅੰਦਰਲਾ ਵਿਕਰਣ a√3 ਹੁੰਦਾ ਹੈ। ਦਿੱਤੇ ਮੁੱਲ ਨਾਲ ਤੁਲਨਾ ਕਰਨ ਨਾਲ ਭੁਜਾ ਸਿੱਧੀ ਮਿਲ ਜਾਂਦੀ ਹੈ।",
          ),
      lines: [`a${rt} = ${f(k)}${rt} \\Rightarrow a = ${f(k)}\\,${ln(u.len)}`],
      value: k,
    };
  },
  findCubeSideFromSurfaceEvidence: ([A], u, stem) => {
    if (has(stem, /more than/i)) {
      const a = Math.sqrt(A / 2);
      if (!isInt(a)) return null;
      return {
        given: [`6a^{2} - 4a^{2} = ${f(A)}\\,${au(u.len)}`],
        asked: askSide,
        why: T(
          "Total surface area is 6a² and the four walls are 4a². Their difference is just the top and bottom, 2a².",
          "कुल पृष्ठीय क्षेत्रफल 6a² है और चारों दीवारें 4a²। दोनों का अंतर सिर्फ़ ऊपर-नीचे की सतह, यानी 2a²।",
          "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ 6a² ਹੈ ਅਤੇ ਚਾਰੇ ਕੰਧਾਂ 4a²। ਦੋਵਾਂ ਦਾ ਫ਼ਰਕ ਸਿਰਫ਼ ਉੱਪਰ-ਹੇਠਾਂ ਦੀ ਸਤ੍ਹਾ, ਯਾਨੀ 2a²।",
        ),
        lines: [`6a^{2} - 4a^{2} = 2a^{2} = ${f(A)}`, `a^{2} = ${f(A / 2)} \\Rightarrow a = ${f(a)}\\,${ln(u.len)}`],
        value: a,
      };
    }
    const a = Math.sqrt(A / 6);
    if (!isInt(a)) return null;
    return {
      given: [g("S", A, `${u.len}²`)],
      asked: askSide,
      why: T(
        "Total surface area of a cube is 6a². Divide by 6 first, then take the square root.",
        "घन का कुल पृष्ठीय क्षेत्रफल 6a² होता है। पहले 6 से भाग दीजिए, फिर वर्गमूल लीजिए।",
        "ਘਣ ਦਾ ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ 6a² ਹੁੰਦਾ ਹੈ। ਪਹਿਲਾਂ 6 ਨਾਲ ਭਾਗ ਕਰੋ, ਫਿਰ ਵਰਗਮੂਲ ਲਓ।",
      ),
      lines: [`6a^{2} = ${f(A)} \\Rightarrow a^{2} = ${f(A / 6)}`, `a = \\sqrt{${f(A / 6)}} = ${f(a)}\\,${ln(u.len)}`],
      value: a,
    };
  },
  transformCubeSideSurfaceVolumeRatio: (n, _u, stem) => {
    if (has(stem, /multiplied/i)) {
      const k = n[0]!;
      return {
        given: [`\\text{§edge§} \\times ${f(k)}`],
        asked: T("how many times the volume becomes", "आयतन कितने गुना हो जाता है", "ਆਇਤਨ ਕਿੰਨੇ ਗੁਣਾ ਹੋ ਜਾਂਦਾ ਹੈ"),
        why: T(
          "Volume depends on the side three times (a × a × a), so the multiplier is cubed.",
          "आयतन भुजा पर तीन बार निर्भर है (a × a × a), इसलिए गुणक का घन लगता है।",
          "ਆਇਤਨ ਭੁਜਾ ਉੱਤੇ ਤਿੰਨ ਵਾਰ ਨਿਰਭਰ ਹੈ (a × a × a), ਇਸ ਲਈ ਗੁਣਕ ਦਾ ਘਣ ਲੱਗਦਾ ਹੈ।",
        ),
        lines: [`${f(k)}^{3} = ${f(k ** 3)}`],
        value: k ** 3,
      };
    }
    const [p, q] = n as [number, number];
    const fromArea = has(stem, /surface areas of two cubes/i);
    const fromVol = has(stem, /volumes of two cubes/i);
    const toSide = has(stem, /ratio of their side/i);
    const toVol = has(stem, /ratio of their volumes/i);
    const toArea = has(stem, /ratio of their total surface/i);
    let ratio: [number, number] | null = null;
    let lines: string[] = [];
    let why = T("", "", "");
    if (fromArea && toSide) {
      const a = Math.sqrt(p), b = Math.sqrt(q);
      if (!isInt(a) || !isInt(b)) return null;
      ratio = [a, b];
      lines = [`a_1^{2} : a_2^{2} = ${f(p)} : ${f(q)}`, `a_1 : a_2 = \\sqrt{${f(p)}} : \\sqrt{${f(q)}} = ${f(a)} : ${f(b)}`];
      why = T(
        "Surface area goes with the side squared, so the side ratio is the square root of the area ratio.",
        "पृष्ठीय क्षेत्रफल भुजा के वर्ग के अनुपात में होता है, इसलिए भुजाओं का अनुपात क्षेत्रफल-अनुपात का वर्गमूल है।",
        "ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਭੁਜਾ ਦੇ ਵਰਗ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਖੇਤਰਫਲ-ਅਨੁਪਾਤ ਦਾ ਵਰਗਮੂਲ ਹੈ।",
      );
    } else if (fromArea && toVol) {
      const a = Math.sqrt(p), b = Math.sqrt(q);
      if (!isInt(a) || !isInt(b)) return null;
      ratio = [a ** 3, b ** 3];
      lines = [`a_1 : a_2 = \\sqrt{${f(p)}} : \\sqrt{${f(q)}} = ${f(a)} : ${f(b)}`, `V_1 : V_2 = ${f(a)}^{3} : ${f(b)}^{3} = ${f(a ** 3)} : ${f(b ** 3)}`];
      why = T(
        "First get the side ratio from the areas (square root), then cube it for the volume ratio.",
        "पहले क्षेत्रफलों से भुजाओं का अनुपात निकालिए (वर्गमूल), फिर उसका घन लेकर आयतन-अनुपात पाइए।",
        "ਪਹਿਲਾਂ ਖੇਤਰਫਲਾਂ ਤੋਂ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਕੱਢੋ (ਵਰਗਮੂਲ), ਫਿਰ ਉਸ ਦਾ ਘਣ ਲੈ ਕੇ ਆਇਤਨ-ਅਨੁਪਾਤ ਪਾਓ।",
      );
    } else if (fromVol && toArea) {
      const a = cbrt(p), b = cbrt(q);
      if (!isInt(a) || !isInt(b)) return null;
      ratio = [a ** 2, b ** 2];
      lines = [`a_1 : a_2 = \\sqrt[3]{${f(p)}} : \\sqrt[3]{${f(q)}} = ${f(a)} : ${f(b)}`, `S_1 : S_2 = ${f(a)}^{2} : ${f(b)}^{2} = ${f(a ** 2)} : ${f(b ** 2)}`];
      why = T(
        "First get the side ratio from the volumes (cube root), then square it for the surface-area ratio.",
        "पहले आयतनों से भुजाओं का अनुपात निकालिए (घनमूल), फिर उसका वर्ग लेकर क्षेत्रफल-अनुपात पाइए।",
        "ਪਹਿਲਾਂ ਆਇਤਨਾਂ ਤੋਂ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਕੱਢੋ (ਘਣਮੂਲ), ਫਿਰ ਉਸ ਦਾ ਵਰਗ ਲੈ ਕੇ ਖੇਤਰਫਲ-ਅਨੁਪਾਤ ਪਾਓ।",
      );
    } else if (fromVol && toSide) {
      const a = cbrt(p), b = cbrt(q);
      if (!isInt(a) || !isInt(b)) return null;
      ratio = [a, b];
      lines = [`a_1^{3} : a_2^{3} = ${f(p)} : ${f(q)}`, `a_1 : a_2 = \\sqrt[3]{${f(p)}} : \\sqrt[3]{${f(q)}} = ${f(a)} : ${f(b)}`];
      why = T(
        "Volume goes with the side cubed, so the side ratio is the cube root of the volume ratio.",
        "आयतन भुजा के घन के अनुपात में होता है, इसलिए भुजाओं का अनुपात आयतन-अनुपात का घनमूल है।",
        "ਆਇਤਨ ਭੁਜਾ ਦੇ ਘਣ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਆਇਤਨ-ਅਨੁਪਾਤ ਦਾ ਘਣਮੂਲ ਹੈ।",
      );
    }
    if (!ratio) return null;
    return {
      given: [`${f(p)} : ${f(q)}`],
      asked: T("the required ratio", "माँगा गया अनुपात", "ਮੰਗਿਆ ਗਿਆ ਅਨੁਪਾਤ"),
      why,
      lines,
      value: ratio[0],
    };
  },
  findCuboidVolumeOrCapacity: (n, u, stem) => {
    if (has(stem, /litre/i)) {
      const V = n[0]!;
      return {
        given: [g("V", V, `${u.len}³`)],
        asked: T("capacity in litres", "लीटर में धारिता", "ਲੀਟਰ ਵਿੱਚ ਸਮਰੱਥਾ"),
        why: T(
          "1 litre = 1000 cm³, so divide the volume in cm³ by 1000.",
          "1 लीटर = 1000 cm³, इसलिए cm³ वाले आयतन को 1000 से भाग दीजिए।",
          "1 ਲੀਟਰ = 1000 cm³, ਇਸ ਲਈ cm³ ਵਾਲੇ ਆਇਤਨ ਨੂੰ 1000 ਨਾਲ ਭਾਗ ਕਰੋ।",
        ),
        lines: [`\\frac{${f(V)}}{1000} = ${f(V / 1000)}\\,\\text{§litre§}`],
        value: V / 1000,
      };
    }
    if (has(stem, /in cubic metres/i)) {
      const cm = lengthsInCm(stem);
      if (cm.length < 3) return null;
      const [l, b, h] = cm.map((x) => x / 100) as [number, number, number];
      return {
        given: [`${f(l)}\\,\\text{m},\\ ${f(b)}\\,\\text{m},\\ ${f(h)}\\,\\text{m}`],
        asked: T("volume in cubic metres", "घन मीटर में आयतन", "ਘਣ ਮੀਟਰ ਵਿੱਚ ਆਇਤਨ"),
        why: T(
          "The sides are in different units. Change everything to metres first (100 cm = 1 m), then multiply.",
          "भुजाएँ अलग-अलग इकाइयों में हैं। पहले सब कुछ मीटर में बदलिए (100 cm = 1 m), फिर गुणा कीजिए।",
          "ਭੁਜਾਵਾਂ ਵੱਖ-ਵੱਖ ਇਕਾਈਆਂ ਵਿੱਚ ਹਨ। ਪਹਿਲਾਂ ਸਭ ਕੁਝ ਮੀਟਰ ਵਿੱਚ ਬਦਲੋ (100 cm = 1 m), ਫਿਰ ਗੁਣਾ ਕਰੋ।",
        ),
        lines: [`V = ${f(l)} \\times ${f(b)} \\times ${f(h)} = ${f(l * b * h)}\\,${vu("m")}`],
        value: l * b * h,
      };
    }
    const [l, b, h] = n as [number, number, number];
    return {
      given: [g("l", l, u.len), g("b", b, u.len), g("h", h, u.len)],
      asked: askVol,
      why: T(
        "Volume of a cuboid is length × breadth × height.",
        "घनाभ का आयतन = लंबाई × चौड़ाई × ऊँचाई।",
        "ਘਣਾਭ ਦਾ ਆਇਤਨ = ਲੰਬਾਈ × ਚੌੜਾਈ × ਉਚਾਈ।",
      ),
      lines: [`V = ${f(l)} \\times ${f(b)} \\times ${f(h)} = ${f(l * b * h)}\\,${vu(u.len)}`],
      value: l * b * h,
    };
  },
  findCuboidDimensionFromVolume: ([V, l, b], u) => ({
    given: [g("V", V, `${u.len}³`), g("l", l, u.len), g("b", b, u.len)],
    asked: askH,
    why: T(
      "Volume = l × b × h, so the height is the volume divided by the base area (l × b).",
      "आयतन = l × b × h, इसलिए ऊँचाई = आयतन ÷ आधार का क्षेत्रफल (l × b)।",
      "ਆਇਤਨ = l × b × h, ਇਸ ਲਈ ਉਚਾਈ = ਆਇਤਨ ÷ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ (l × b)।",
    ),
    lines: [`h = \\frac{V}{l \\times b} = \\frac{${f(V)}}{${f(l)} \\times ${f(b)}} = ${f(V / (l * b))}\\,${ln(u.len)}`],
    value: V / (l * b),
  }),
  findCuboidSurfaceArea: ([l, b, h], u, stem) => {
    const side = has(stem, /vertical|lateral|side faces/i);
    const S = side ? 2 * h * (l + b) : 2 * (l * b + b * h + h * l);
    return {
      given: [g("l", l, u.len), g("b", b, u.len), g("h", h, u.len)],
      asked: side ? askLat : askSurf,
      why: side
        ? T(
            "The four walls together form a strip as long as the base perimeter 2(l + b) and as tall as h.",
            "चारों दीवारें मिलकर एक पट्टी बनाती हैं, जिसकी लंबाई आधार का परिमाप 2(l + b) और ऊँचाई h है।",
            "ਚਾਰੇ ਕੰਧਾਂ ਮਿਲ ਕੇ ਇੱਕ ਪੱਟੀ ਬਣਾਉਂਦੀਆਂ ਹਨ, ਜਿਸ ਦੀ ਲੰਬਾਈ ਅਧਾਰ ਦਾ ਪਰਿਮਾਪ 2(l + b) ਅਤੇ ਉਚਾਈ h ਹੈ।",
          )
        : T(
            "A cuboid has 3 pairs of equal faces: l×b, b×h and h×l. Add them and double.",
            "घनाभ के 3 जोड़े बराबर फलक होते हैं: l×b, b×h और h×l। इन्हें जोड़कर दुगुना कीजिए।",
            "ਘਣਾਭ ਦੇ 3 ਜੋੜੇ ਬਰਾਬਰ ਫਲਕ ਹੁੰਦੇ ਹਨ: l×b, b×h ਅਤੇ h×l। ਇਨ੍ਹਾਂ ਨੂੰ ਜੋੜ ਕੇ ਦੁੱਗਣਾ ਕਰੋ।",
          ),
      lines: side
        ? [`2h(l + b) = 2 \\times ${f(h)} \\times (${f(l)} + ${f(b)}) = ${f(S)}\\,${au(u.len)}`]
        : [`2(lb + bh + hl) = 2(${f(l * b)} + ${f(b * h)} + ${f(h * l)})`, `= 2 \\times ${f(l * b + b * h + h * l)} = ${f(S)}\\,${au(u.len)}`],
      value: S,
    };
  },
  findCuboidDimensionFromSurfaceArea: ([S, l, b], u, stem) => {
    const side = has(stem, /lateral|vertical|side faces/i);
    const h = side ? S / (2 * (l + b)) : (S / 2 - l * b) / (l + b);
    return {
      given: [g("S", S, `${u.len}²`), g("l", l, u.len), g("b", b, u.len)],
      asked: askH,
      why: side
        ? T(
            "Lateral area = 2h(l + b). Divide the area by 2(l + b) to get h.",
            "पार्श्व क्षेत्रफल = 2h(l + b)। क्षेत्रफल को 2(l + b) से भाग देने पर h मिलता है।",
            "ਪਾਸਿਆਂ ਦਾ ਖੇਤਰਫਲ = 2h(l + b)। ਖੇਤਰਫਲ ਨੂੰ 2(l + b) ਨਾਲ ਭਾਗ ਕਰਨ ਨਾਲ h ਮਿਲਦਾ ਹੈ।",
          )
        : T(
            "Total area = 2(lb + bh + hl). Half it, take away l×b, and what is left is h(l + b).",
            "कुल क्षेत्रफल = 2(lb + bh + hl)। उसका आधा लीजिए, l×b घटाइए, तो h(l + b) बचता है।",
            "ਕੁੱਲ ਖੇਤਰਫਲ = 2(lb + bh + hl)। ਉਸ ਦਾ ਅੱਧਾ ਲਓ, l×b ਘਟਾਓ, ਤਾਂ h(l + b) ਬਚਦਾ ਹੈ।",
          ),
      lines: side
        ? [`h = \\frac{S}{2(l + b)} = \\frac{${f(S)}}{2 \\times ${f(l + b)}} = ${f(h)}\\,${ln(u.len)}`]
        : [`\\frac{S}{2} - lb = ${f(S / 2)} - ${f(l * b)} = ${f(S / 2 - l * b)} = h(l + b)`, `h = \\frac{${f(S / 2 - l * b)}}{${f(l + b)}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    };
  },
  findCuboidFaceDiagonal: ([l, b], u) => {
    const d = Math.hypot(l, b);
    return {
      given: [g("l", l, u.len), g("b", b, u.len)],
      asked: T("diagonal of the face", "फलक का विकर्ण", "ਫਲਕ ਦਾ ਵਿਕਰਣ"),
      why: T(
        "The face is a rectangle, so its diagonal is the hypotenuse of a right triangle with sides l and b.",
        "फलक आयत है, इसलिए उसका विकर्ण भुजाएँ l और b वाले समकोण त्रिभुज का कर्ण है।",
        "ਫਲਕ ਆਇਤ ਹੈ, ਇਸ ਲਈ ਉਸ ਦਾ ਵਿਕਰਣ ਭੁਜਾਵਾਂ l ਅਤੇ b ਵਾਲੇ ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਕਰਣ ਹੈ।",
      ),
      lines: [`d = \\sqrt{l^{2} + b^{2}} = \\sqrt{${f(sq(l))} + ${f(sq(b))}} = \\sqrt{${f(sq(l) + sq(b))}} = ${f(d)}\\,${ln(u.len)}`],
      value: d,
    };
  },
  findCuboidDimensionFromFaceDiagonal: ([l, d], u) => {
    const b = Math.sqrt(sq(d) - sq(l));
    return {
      given: [g("l", l, u.len), g("d", d, u.len)],
      asked: T("breadth of the face", "फलक की चौड़ाई", "ਫਲਕ ਦੀ ਚੌੜਾਈ"),
      why: T(
        "The diagonal is the hypotenuse, so b² = d² − l².",
        "विकर्ण कर्ण है, इसलिए b² = d² − l²।",
        "ਵਿਕਰਣ ਕਰਣ ਹੈ, ਇਸ ਲਈ b² = d² − l²।",
      ),
      lines: [`b = \\sqrt{d^{2} - l^{2}} = \\sqrt{${f(sq(d))} - ${f(sq(l))}} = \\sqrt{${f(sq(d) - sq(l))}} = ${f(b)}\\,${ln(u.len)}`],
      value: b,
    };
  },
  findCuboidSpaceDiagonal: ([l, b, h], u) => {
    const s = sq(l) + sq(b) + sq(h);
    const d = Math.sqrt(s);
    return {
      given: [g("l", l, u.len), g("b", b, u.len), g("h", h, u.len)],
      asked: T("longest rod / space diagonal", "सबसे लंबी छड़ / अंतः विकर्ण", "ਸਭ ਤੋਂ ਲੰਬੀ ਡੰਡੀ / ਅੰਦਰਲਾ ਵਿਕਰਣ"),
      why: T(
        "The longest straight rod that fits runs from one corner to the opposite corner: √(l² + b² + h²).",
        "सबसे लंबी सीधी छड़ एक कोने से सामने वाले कोने तक जाती है: √(l² + b² + h²)।",
        "ਸਭ ਤੋਂ ਲੰਬੀ ਸਿੱਧੀ ਡੰਡੀ ਇੱਕ ਕੋਨੇ ਤੋਂ ਸਾਹਮਣੇ ਵਾਲੇ ਕੋਨੇ ਤੱਕ ਜਾਂਦੀ ਹੈ: √(l² + b² + h²)।",
      ),
      lines: [`d = \\sqrt{${f(sq(l))} + ${f(sq(b))} + ${f(sq(h))}} = \\sqrt{${f(s)}} = ${f(d)}\\,${ln(u.len)}`],
      value: d,
    };
  },
  findCuboidDimensionFromSpaceDiagonal: ([l, b, d], u) => {
    const s = sq(d) - sq(l) - sq(b);
    const h = Math.sqrt(s);
    return {
      given: [g("l", l, u.len), g("b", b, u.len), g("d", d, u.len)],
      asked: askH,
      why: T(
        "Space diagonal d² = l² + b² + h², so h² = d² − l² − b².",
        "अंतः विकर्ण d² = l² + b² + h², इसलिए h² = d² − l² − b²।",
        "ਅੰਦਰਲਾ ਵਿਕਰਣ d² = l² + b² + h², ਇਸ ਲਈ h² = d² − l² − b²।",
      ),
      lines: [`h = \\sqrt{${f(sq(d))} - ${f(sq(l))} - ${f(sq(b))}} = \\sqrt{${f(s)}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    };
  },
  findCuboidVolumeFromAdjacentFaceAreas: ([x, y, z], u) => {
    const V = Math.sqrt(x * y * z);
    return {
      given: [g("lb", x, `${u.len}²`), g("bh", y, `${u.len}²`), g("hl", z, `${u.len}²`)],
      asked: askVol,
      why: T(
        "Multiply the three face areas: (lb)(bh)(hl) = (l × b × h)². So the volume is the square root of the product.",
        "तीनों फलकों के क्षेत्रफल गुणा कीजिए: (lb)(bh)(hl) = (l × b × h)²। इसलिए आयतन इस गुणनफल का वर्गमूल है।",
        "ਤਿੰਨਾਂ ਫਲਕਾਂ ਦੇ ਖੇਤਰਫਲ ਗੁਣਾ ਕਰੋ: (lb)(bh)(hl) = (l × b × h)²। ਇਸ ਲਈ ਆਇਤਨ ਇਸ ਗੁਣਨਫਲ ਦਾ ਵਰਗਮੂਲ ਹੈ।",
      ),
      lines: [`V = \\sqrt{${f(x)} \\times ${f(y)} \\times ${f(z)}} = ${f(V)}\\,${vu(u.len)}`],
      value: V,
    };
  },
  findCuboidDimensionFromAdjacentFaceEvidence: (n, u, stem) => {
    if (has(stem, /in the ratio/i)) {
      const [p, q, r, V] = n as [number, number, number, number];
      const k = Math.cbrt((V * V) / (p * q * r));
      const areas = [p * k, q * k, r * k];
      const [lb, bh, hl] = areas as [number, number, number];
      const dims = [V / bh, V / hl, V / lb];
      const pick = has(stem, /shortest/i) ? Math.min(...dims) : has(stem, /longest|largest/i) ? Math.max(...dims) : NaN;
      if (!Number.isFinite(pick) || !isInt(pick)) return null;
      return {
        given: [`lb : bh : hl = ${f(p)} : ${f(q)} : ${f(r)}`, g("V", V, `${u.len}³`)],
        asked: T("the required side", "माँगी गई भुजा", "ਮੰਗੀ ਗਈ ਭੁਜਾ"),
        why: T(
          "Write the face areas as 10k, 5k, 7k. Their product is V², which gives k. Then each side is V divided by the area of the opposite face.",
          "फलकों के क्षेत्रफल कोई गुणज k लेकर अनुपात में लिखिए। उनका गुणनफल V² होता है, जिससे k मिलता है। फिर हर भुजा = V ÷ सामने वाले फलक का क्षेत्रफल।",
          "ਫਲਕਾਂ ਦੇ ਖੇਤਰਫਲ ਕੋਈ ਗੁਣਜ k ਲੈ ਕੇ ਅਨੁਪਾਤ ਵਿੱਚ ਲਿਖੋ। ਉਨ੍ਹਾਂ ਦਾ ਗੁਣਨਫਲ V² ਹੁੰਦਾ ਹੈ, ਜਿਸ ਤੋਂ k ਮਿਲਦਾ ਹੈ। ਫਿਰ ਹਰ ਭੁਜਾ = V ÷ ਸਾਹਮਣੇ ਵਾਲੇ ਫਲਕ ਦਾ ਖੇਤਰਫਲ।",
        ),
        lines: [
          `(${f(p)}k)(${f(q)}k)(${f(r)}k) = V^{2} \\Rightarrow k^{3} = ${f((V * V) / (p * q * r))} \\Rightarrow k = ${f(k)}`,
          `lb, bh, hl = ${f(lb)},\\ ${f(bh)},\\ ${f(hl)}`,
          `l = \\frac{V}{bh} = ${f(dims[0]!)},\\ b = \\frac{V}{hl} = ${f(dims[1]!)},\\ h = \\frac{V}{lb} = ${f(dims[2]!)}`,
        ],
        value: pick,
      };
    }
    const [lb, bh, hl] = n as [number, number, number];
    const want = /find its (length|breadth|height)/i.exec(stem)?.[1]?.toLowerCase();
    const sq2: Record<string, number> = { length: (lb * hl) / bh, breadth: (lb * bh) / hl, height: (bh * hl) / lb };
    if (!want || sq2[want] === undefined) return null;
    const v = Math.sqrt(sq2[want]!);
    const num: Record<string, string> = { length: `${f(lb)} \\times ${f(hl)}`, breadth: `${f(lb)} \\times ${f(bh)}`, height: `${f(bh)} \\times ${f(hl)}` };
    const den: Record<string, number> = { length: bh, breadth: hl, height: lb };
    return {
      given: [g("lb", lb, `${u.len}²`), g("bh", bh, `${u.len}²`), g("hl", hl, `${u.len}²`)],
      asked: T(`the ${want}`, want === "length" ? "लंबाई" : want === "breadth" ? "चौड़ाई" : "ऊँचाई", want === "length" ? "ਲੰਬਾਈ" : want === "breadth" ? "ਚੌੜਾਈ" : "ਉਚਾਈ"),
      why: T(
        "Multiply the two faces that share the wanted side and divide by the third face. The side squared is left, so take the square root.",
        "माँगी गई भुजा वाले दोनों फलकों का गुणा कीजिए और तीसरे फलक से भाग दीजिए। भुजा का वर्ग बचता है, इसलिए वर्गमूल लीजिए।",
        "ਮੰਗੀ ਗਈ ਭੁਜਾ ਵਾਲੇ ਦੋਵੇਂ ਫਲਕਾਂ ਦਾ ਗੁਣਾ ਕਰੋ ਅਤੇ ਤੀਜੇ ਫਲਕ ਨਾਲ ਭਾਗ ਕਰੋ। ਭੁਜਾ ਦਾ ਵਰਗ ਬਚਦਾ ਹੈ, ਇਸ ਲਈ ਵਰਗਮੂਲ ਲਓ।",
      ),
      lines: [`x^{2} = \\frac{${num[want]}}{${f(den[want]!)}} = ${f(sq2[want]!)} \\Rightarrow x = ${f(v)}\\,${ln(u.len)}`],
      value: v,
    };
  },
  findCuboidBaseSideFromAreaAndPerimeter: ([A, P], u) => {
    const s = P / 2;
    const disc = sq(s) - 4 * A;
    if (disc < 0) return null;
    const big = (s + Math.sqrt(disc)) / 2;
    const small = s - big;
    return {
      given: [g("A", A, `${u.len}²`), g("P", P, u.len)],
      asked: T("longer side of the base", "आधार की बड़ी भुजा", "ਅਧਾਰ ਦੀ ਵੱਡੀ ਭੁਜਾ"),
      why: T(
        "Half the perimeter is l + b, and the area is l × b. Look for two numbers with that sum and that product.",
        "परिमाप का आधा l + b है और क्षेत्रफल l × b। ऐसी दो संख्याएँ ढूँढिए जिनका जोड़ और गुणनफल यही हो।",
        "ਪਰਿਮਾਪ ਦਾ ਅੱਧਾ l + b ਹੈ ਅਤੇ ਖੇਤਰਫਲ l × b। ਅਜਿਹੀਆਂ ਦੋ ਸੰਖਿਆਵਾਂ ਲੱਭੋ ਜਿਨ੍ਹਾਂ ਦਾ ਜੋੜ ਅਤੇ ਗੁਣਨਫਲ ਇਹੀ ਹੋਵੇ।",
      ),
      lines: [`l + b = ${f(s)},\\quad lb = ${f(A)}`, `(l - b)^{2} = ${f(s)}^{2} - 4 \\times ${f(A)} = ${f(disc)} \\Rightarrow l - b = ${f(Math.sqrt(disc))}`, `l = \\frac{${f(s)} + ${f(Math.sqrt(disc))}}{2} = ${f(big)}\\,${ln(u.len)}\\ (b = ${f(small)})`],
      value: big,
    };
  },
  findCuboidDimensionFromVolumeAndDimensionRatio: ([V, h, p, q], u) => {
    const base = V / h;
    const t = Math.sqrt(base / (p * q));
    const l = p * t;
    return {
      given: [g("V", V, `${u.len}³`), g("h", h, u.len), `l : b = ${f(p)} : ${f(q)}`],
      asked: T("length", "लंबाई", "ਲੰਬਾਈ"),
      why: T(
        "Divide the volume by the height to get the base area. Write l and b as parts of the ratio and solve for one part.",
        "आयतन को ऊँचाई से भाग देकर आधार का क्षेत्रफल निकालिए। l और b को अनुपात के भाग मानकर एक भाग का मान निकालिए।",
        "ਆਇਤਨ ਨੂੰ ਉਚਾਈ ਨਾਲ ਭਾਗ ਕਰਕੇ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ ਕੱਢੋ। l ਅਤੇ b ਨੂੰ ਅਨੁਪਾਤ ਦੇ ਹਿੱਸੇ ਮੰਨ ਕੇ ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢੋ।",
      ),
      lines: [`lb = \\frac{V}{h} = \\frac{${f(V)}}{${f(h)}} = ${f(base)}`, `${f(p)}t \\times ${f(q)}t = ${f(base)} \\Rightarrow t^{2} = ${f(base / (p * q))} \\Rightarrow t = ${f(t)}`, `l = ${f(p)} \\times ${f(t)} = ${f(l)}\\,${ln(u.len)}`],
      value: l,
    };
  },
  findCuboidVolumePercentageChange: ([a, b], _u, stem) => {
    const dirs = [...stem.matchAll(/\b(increased|decreased)\b/g)].map((m) => (m[1] === "increased" ? 1 : -1));
    if (dirs.length < 2) return null;
    const fa = 1 + (dirs[0]! * a) / 100;
    const fb = 1 + (dirs[1]! * b) / 100;
    const pct = (fa * fb - 1) * 100;
    return {
      given: [`l: ${dirs[0]! > 0 ? "+" : "-"}${f(a)}\\%`, `b: ${dirs[1]! > 0 ? "+" : "-"}${f(b)}\\%`, `h: 0\\%`],
      asked: T("percentage change in volume", "आयतन में प्रतिशत परिवर्तन", "ਆਇਤਨ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਬਦਲਾਅ"),
      why: T(
        "Turn each change into a multiplying factor and multiply the factors. Height does not change, so its factor is 1.",
        "हर बदलाव को गुणक में बदलिए और गुणकों को गुणा कीजिए। ऊँचाई नहीं बदलती, इसलिए उसका गुणक 1 है।",
        "ਹਰ ਬਦਲਾਅ ਨੂੰ ਗੁਣਕ ਵਿੱਚ ਬਦਲੋ ਅਤੇ ਗੁਣਕਾਂ ਨੂੰ ਗੁਣਾ ਕਰੋ। ਉਚਾਈ ਨਹੀਂ ਬਦਲਦੀ, ਇਸ ਲਈ ਉਸ ਦਾ ਗੁਣਕ 1 ਹੈ।",
      ),
      lines: [`${f(fa)} \\times ${f(fb)} = ${f(fa * fb)}`, `${f(fa * fb)} - 1 = ${f(fa * fb - 1)} \\Rightarrow ${f(pct)}\\%`],
      value: pct,
    };
  },
  findNewCuboidDimensionForEqualVolume: ([l, b, h, l2, b2], u) => {
    const V = l * b * h;
    const h2 = V / (l2 * b2);
    return {
      given: [`${f(l)} \\times ${f(b)} \\times ${f(h)}\\,${ln(u.len)}`, `l' = ${f(l2)},\\ b' = ${f(b2)}`],
      asked: T("the new height", "नई ऊँचाई", "ਨਵੀਂ ਉਚਾਈ"),
      why: T(
        "Reshaping keeps the volume the same. Find the old volume, then divide by the new base area.",
        "आकार बदलने पर आयतन वही रहता है। पुराना आयतन निकालिए और उसे नए आधार के क्षेत्रफल से भाग दीजिए।",
        "ਆਕਾਰ ਬਦਲਣ ਨਾਲ ਆਇਤਨ ਉਹੀ ਰਹਿੰਦਾ ਹੈ। ਪੁਰਾਣਾ ਆਇਤਨ ਕੱਢੋ ਅਤੇ ਉਸ ਨੂੰ ਨਵੇਂ ਅਧਾਰ ਦੇ ਖੇਤਰਫਲ ਨਾਲ ਭਾਗ ਕਰੋ।",
      ),
      lines: [`V = ${f(l)} \\times ${f(b)} \\times ${f(h)} = ${f(V)}`, `h' = \\frac{${f(V)}}{${f(l2)} \\times ${f(b2)}} = ${f(h2)}\\,${ln(u.len)}`],
      value: h2,
    };
  },
  compareCubeAndCuboidVolumes: ([a, l, b, h], u) => {
    const v1 = a ** 3;
    const v2 = l * b * h;
    return {
      given: [g("a", a, u.len), `${f(l)} \\times ${f(b)} \\times ${f(h)}\\,${ln(u.len)}`],
      asked: T("difference of the two volumes", "दोनों आयतनों का अंतर", "ਦੋਵਾਂ ਆਇਤਨਾਂ ਦਾ ਫ਼ਰਕ"),
      why: T(
        "Find the volume of each solid separately, then subtract the smaller from the larger.",
        "दोनों ठोसों का आयतन अलग-अलग निकालिए, फिर बड़े में से छोटा घटाइए।",
        "ਦੋਵਾਂ ਠੋਸਾਂ ਦਾ ਆਇਤਨ ਵੱਖ-ਵੱਖ ਕੱਢੋ, ਫਿਰ ਵੱਡੇ ਵਿੱਚੋਂ ਛੋਟਾ ਘਟਾਓ।",
      ),
      lines: [`${f(a)}^{3} = ${f(v1)},\\quad ${f(l)} \\times ${f(b)} \\times ${f(h)} = ${f(v2)}`, `${f(Math.max(v1, v2))} - ${f(Math.min(v1, v2))} = ${f(Math.abs(v1 - v2))}\\,${vu(u.len)}`],
      value: Math.abs(v1 - v2),
    };
  },
  findCuboidTotalEdgeLength: ([l, b, h], u) => ({
    given: [g("l", l, u.len), g("b", b, u.len), g("h", h, u.len)],
    asked: T("total length of all edges", "सभी कोरों की कुल लंबाई", "ਸਾਰੀਆਂ ਕੋਰਾਂ ਦੀ ਕੁੱਲ ਲੰਬਾਈ"),
    why: T(
      "A cuboid has 12 edges: 4 of each length l, b and h.",
      "घनाभ में 12 कोरें होती हैं: l, b और h की 4-4 कोरें।",
      "ਘਣਾਭ ਵਿੱਚ 12 ਕੋਰਾਂ ਹੁੰਦੀਆਂ ਹਨ: l, b ਅਤੇ h ਦੀਆਂ 4-4 ਕੋਰਾਂ।",
    ),
    lines: [`4(l + b + h) = 4 \\times (${f(l)} + ${f(b)} + ${f(h)}) = ${f(4 * (l + b + h))}\\,${ln(u.len)}`],
    value: 4 * (l + b + h),
  }),
  findCubeSideFromTotalEdgeLength: ([E], u) => ({
    given: [g("E", E, u.len)],
    asked: askSide,
    why: T(
      "A cube has 12 equal edges, so the side is the total length divided by 12.",
      "घन की 12 कोरें बराबर होती हैं, इसलिए भुजा = कुल लंबाई ÷ 12।",
      "ਘਣ ਦੀਆਂ 12 ਕੋਰਾਂ ਬਰਾਬਰ ਹੁੰਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਭੁਜਾ = ਕੁੱਲ ਲੰਬਾਈ ÷ 12।",
    ),
    lines: [`a = \\frac{${f(E)}}{12} = ${f(E / 12)}\\,${ln(u.len)}`],
    value: E / 12,
  }),
  findCuboidPaintingCost: ([l, b, h, rate]) => {
    const S = 2 * (l * b + b * h + h * l);
    return {
      given: [g("l", l, "m"), g("b", b, "m"), g("h", h, "m"), `₹${f(rate)}\\ /\\ \\text{m}^{2}`],
      asked: T("total painting cost", "रंगाई का कुल खर्च", "ਰੰਗਾਈ ਦਾ ਕੁੱਲ ਖਰਚ"),
      why: T(
        "All six faces are painted, so first find the total surface area, then multiply by the rate.",
        "छहों फलकों पर रंग होना है, इसलिए पहले कुल पृष्ठीय क्षेत्रफल निकालिए, फिर दर से गुणा कीजिए।",
        "ਛੇਵੇਂ ਫਲਕਾਂ ਉੱਤੇ ਰੰਗ ਹੋਣਾ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਕੱਢੋ, ਫਿਰ ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      ),
      lines: [`S = 2(lb + bh + hl) = ${f(S)}\\,\\text{m}^{2}`, `\\text{§cost§} = ${f(S)} \\times ${f(rate)} = ₹${f(S * rate)}`],
      value: S * rate,
    };
  },
  findCuboidPaintingRateFromCost: ([cost, l, b, h]) => {
    const S = 2 * (l * b + b * h + h * l);
    return {
      given: [`₹${f(cost)}`, g("l", l, "m"), g("b", b, "m"), g("h", h, "m")],
      asked: T("painting rate per m²", "प्रति m² रंगाई की दर", "ਪ੍ਰਤੀ m² ਰੰਗਾਈ ਦੀ ਦਰ"),
      why: T(
        "Find the area painted (all six faces) and divide the total cost by it.",
        "रंगा जाने वाला क्षेत्रफल (छहों फलक) निकालिए और कुल खर्च को उससे भाग दीजिए।",
        "ਰੰਗਿਆ ਜਾਣ ਵਾਲਾ ਖੇਤਰਫਲ (ਛੇਵੇਂ ਫਲਕ) ਕੱਢੋ ਅਤੇ ਕੁੱਲ ਖਰਚ ਨੂੰ ਉਸ ਨਾਲ ਭਾਗ ਕਰੋ।",
      ),
      lines: [`S = 2(lb + bh + hl) = ${f(S)}\\,\\text{m}^{2}`, `\\text{§rate§} = \\frac{${f(cost)}}{${f(S)}} = ₹${f(cost / S)}\\,/\\,\\text{m}^{2}`],
      value: cost / S,
    };
  },
  findCuboidMaterialCostFromVolume: ([l, b, h, rate]) => ({
    given: [g("l", l, "m"), g("b", b, "m"), g("h", h, "m"), `₹${f(rate)}\\ /\\ \\text{m}^{3}`],
    asked: T("total material cost", "सामग्री का कुल खर्च", "ਸਮੱਗਰੀ ਦਾ ਕੁੱਲ ਖਰਚ"),
    why: T(
      "The block is solid, so cost depends on volume: volume × rate per cubic metre.",
      "ब्लॉक ठोस है, इसलिए खर्च आयतन पर निर्भर है: आयतन × प्रति घन मीटर दर।",
      "ਬਲਾਕ ਠੋਸ ਹੈ, ਇਸ ਲਈ ਖਰਚ ਆਇਤਨ ਉੱਤੇ ਨਿਰਭਰ ਹੈ: ਆਇਤਨ × ਪ੍ਰਤੀ ਘਣ ਮੀਟਰ ਦਰ।",
    ),
    lines: [`V = ${f(l)} \\times ${f(b)} \\times ${f(h)} = ${f(l * b * h)}\\,\\text{m}^{3}`, `\\text{§cost§} = ${f(l * b * h)} \\times ${f(rate)} = ₹${f(l * b * h * rate)}`],
    value: l * b * h * rate,
  }),
  findCuboidWireFrameCost: ([l, b, h, rate]) => ({
    given: [g("l", l, "m"), g("b", b, "m"), g("h", h, "m"), `₹${f(rate)}\\ /\\ \\text{m}`],
    asked: T("total cost of the wire", "तार का कुल खर्च", "ਤਾਰ ਦਾ ਕੁੱਲ ਖਰਚ"),
    why: T(
      "The wire runs along all 12 edges: 4(l + b + h). Multiply that length by the rate per metre.",
      "तार सभी 12 कोरों पर लगता है: 4(l + b + h)। इस लंबाई को प्रति मीटर दर से गुणा कीजिए।",
      "ਤਾਰ ਸਾਰੀਆਂ 12 ਕੋਰਾਂ ਉੱਤੇ ਲੱਗਦੀ ਹੈ: 4(l + b + h)। ਇਸ ਲੰਬਾਈ ਨੂੰ ਪ੍ਰਤੀ ਮੀਟਰ ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
    ),
    lines: [`4(l + b + h) = 4 \\times ${f(l + b + h)} = ${f(4 * (l + b + h))}\\,\\text{m}`, `\\text{§cost§} = ${f(4 * (l + b + h))} \\times ${f(rate)} = ₹${f(4 * (l + b + h) * rate)}`],
    value: 4 * (l + b + h) * rate,
  }),
  findCubeWireRateFromCost: ([a, cost]) => ({
    given: [g("a", a, "m"), `₹${f(cost)}`],
    asked: T("wire rate per metre", "प्रति मीटर तार की दर", "ਪ੍ਰਤੀ ਮੀਟਰ ਤਾਰ ਦੀ ਦਰ"),
    why: T(
      "A cube has 12 edges, so the wire is 12a long. Divide the cost by that length.",
      "घन की 12 कोरें होती हैं, इसलिए तार की लंबाई 12a है। खर्च को इस लंबाई से भाग दीजिए।",
      "ਘਣ ਦੀਆਂ 12 ਕੋਰਾਂ ਹੁੰਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਤਾਰ ਦੀ ਲੰਬਾਈ 12a ਹੈ। ਖਰਚ ਨੂੰ ਇਸ ਲੰਬਾਈ ਨਾਲ ਭਾਗ ਕਰੋ।",
    ),
    lines: [`12a = 12 \\times ${f(a)} = ${f(12 * a)}\\,\\text{m}`, `\\text{§rate§} = \\frac{${f(cost)}}{${f(12 * a)}} = ₹${f(cost / (12 * a))}\\,/\\,\\text{m}`],
    value: cost / (12 * a),
  }),
  findRightPrismVolume: (n, u, stem) => {
    if (has(stem, /hexagon/i)) {
      const [a, H] = n as [number, number];
      const base = (3 * Math.sqrt(3) / 2) * sq(a);
      return {
        given: [g("a", a, u.len), g("H", H, u.len)],
        asked: askVol,
        why: T(
          "Volume of a prism = base area × height. A regular hexagon is 6 equilateral triangles, so its area is (3√3/2)a².",
          "प्रिज़्म का आयतन = आधार का क्षेत्रफल × ऊँचाई। सम षट्भुज 6 समबाहु त्रिभुजों से बनता है, इसलिए उसका क्षेत्रफल (3√3/2)a² है।",
          "ਪ੍ਰਿਜ਼ਮ ਦਾ ਆਇਤਨ = ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ × ਉਚਾਈ। ਸਮ ਛੇ-ਭੁਜੀ 6 ਸਮਭੁਜ ਤਿਕੋਣਾਂ ਤੋਂ ਬਣਦੀ ਹੈ, ਇਸ ਲਈ ਉਸ ਦਾ ਖੇਤਰਫਲ (3√3/2)a² ਹੈ।",
        ),
        lines: [`A = \\frac{3${R3}}{2} \\times ${f(sq(a))} = ${f(1.5 * sq(a))}${R3}`, `V = ${f(1.5 * sq(a))}${R3} \\times ${f(H)} = ${f(1.5 * sq(a) * H)}${R3}\\,${vu(u.len)}`],
        value: base * H,
      };
    }
    if (has(stem, /trapez/i)) {
      const [p, q, d, L] = n as [number, number, number, number];
      const A = ((p + q) / 2) * d;
      return {
        given: [`${f(p)},\\ ${f(q)},\\ d = ${f(d)}`, g("L", L, u.len)],
        asked: askVol,
        why: T(
          "Find the area of the trapezium base, ½ × (sum of parallel sides) × distance between them, then multiply by the prism length.",
          "पहले समलंब आधार का क्षेत्रफल निकालिए, ½ × (समांतर भुजाओं का योग) × उनके बीच की दूरी, फिर प्रिज़्म की लंबाई से गुणा कीजिए।",
          "ਪਹਿਲਾਂ ਸਮਲੰਬ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ ਕੱਢੋ, ½ × (ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ ਦਾ ਜੋੜ) × ਉਨ੍ਹਾਂ ਵਿਚਕਾਰ ਦੂਰੀ, ਫਿਰ ਪ੍ਰਿਜ਼ਮ ਦੀ ਲੰਬਾਈ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
        ),
        lines: [`A = \\frac{1}{2}(${f(p)} + ${f(q)}) \\times ${f(d)} = ${f(A)}`, `V = ${f(A)} \\times ${f(L)} = ${f(A * L)}\\,${vu(u.len)}`],
        value: A * L,
      };
    }
    if (has(stem, /triang/i)) {
      const [b, h, L] = n as [number, number, number];
      const A = 0.5 * b * h;
      return {
        given: [g("b", b, u.len), g("h", h, u.len), g("L", L, u.len)],
        asked: askVol,
        why: T(
          "Find the area of the triangular base, ½ × base × height, then multiply by the prism length.",
          "पहले त्रिभुजाकार आधार का क्षेत्रफल निकालिए, ½ × आधार × ऊँचाई, फिर प्रिज़्म की लंबाई से गुणा कीजिए।",
          "ਪਹਿਲਾਂ ਤਿਕੋਣੇ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ ਕੱਢੋ, ½ × ਅਧਾਰ × ਉਚਾਈ, ਫਿਰ ਪ੍ਰਿਜ਼ਮ ਦੀ ਲੰਬਾਈ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
        ),
        lines: [`A = \\frac{1}{2} \\times ${f(b)} \\times ${f(h)} = ${f(A)}`, `V = ${f(A)} \\times ${f(L)} = ${f(A * L)}\\,${vu(u.len)}`],
        value: A * L,
      };
    }
    return null;
  },
  findPrismHeightFromVolumeAndBaseArea: ([V, A], u) => ({
    given: [g("V", V, `${u.len}³`), g("A", A, `${u.len}²`)],
    asked: askH,
    why: T("Volume = base area × height, so height = volume ÷ base area.", "आयतन = आधार का क्षेत्रफल × ऊँचाई, इसलिए ऊँचाई = आयतन ÷ आधार का क्षेत्रफल।", "ਆਇਤਨ = ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ × ਉਚਾਈ, ਇਸ ਲਈ ਉਚਾਈ = ਆਇਤਨ ÷ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ।"),
    lines: [`h = \\frac{V}{A} = \\frac{${f(V)}}{${f(A)}} = ${f(V / A)}\\,${ln(u.len)}`],
    value: V / A,
  }),
  findPrismBaseAreaFromVolume: ([V, h], u) => ({
    given: [g("V", V, `${u.len}³`), g("h", h, u.len)],
    asked: T("base area", "आधार का क्षेत्रफल", "ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ"),
    why: T("Volume = base area × height, so base area = volume ÷ height.", "आयतन = आधार का क्षेत्रफल × ऊँचाई, इसलिए आधार का क्षेत्रफल = आयतन ÷ ऊँचाई।", "ਆਇਤਨ = ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ × ਉਚਾਈ, ਇਸ ਲਈ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ = ਆਇਤਨ ÷ ਉਚਾਈ।"),
    lines: [`A = \\frac{V}{h} = \\frac{${f(V)}}{${f(h)}} = ${f(V / h)}\\,${au(u.len)}`],
    value: V / h,
  }),
  findPrismSurfaceArea: (n, u, stem) => {
    if (has(stem, /lateral/i) || n.length === 2) {
      const [P, h] = n as [number, number];
      return {
        given: [g("P", P, u.len), g("h", h, u.len)],
        asked: T("lateral surface area", "पार्श्व पृष्ठीय क्षेत्रफल", "ਪਾਸਿਆਂ ਦੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ"),
        why: T(
          "The side faces unroll into one rectangle: base perimeter × height.",
          "पार्श्व फलक खुलकर एक आयत बन जाते हैं: आधार का परिमाप × ऊँचाई।",
          "ਪਾਸਿਆਂ ਦੇ ਫਲਕ ਖੁੱਲ੍ਹ ਕੇ ਇੱਕ ਆਇਤ ਬਣ ਜਾਂਦੇ ਹਨ: ਅਧਾਰ ਦਾ ਪਰਿਮਾਪ × ਉਚਾਈ।",
        ),
        lines: [`S_{L} = P \\times h = ${f(P)} \\times ${f(h)} = ${f(P * h)}\\,${au(u.len)}`],
        value: P * h,
      };
    }
    const [A, P, h] = n as [number, number, number];
    return {
      given: [g("A", A, `${u.len}²`), g("P", P, u.len), g("h", h, u.len)],
      asked: askSurf,
      why: T(
        "Total surface area = two bases + the side faces = 2A + P × h.",
        "कुल पृष्ठीय क्षेत्रफल = दो आधार + पार्श्व फलक = 2A + P × h।",
        "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ = ਦੋ ਅਧਾਰ + ਪਾਸਿਆਂ ਦੇ ਫਲਕ = 2A + P × h।",
      ),
      lines: [`S = 2A + Ph = 2 \\times ${f(A)} + ${f(P)} \\times ${f(h)} = ${f(2 * A + P * h)}\\,${au(u.len)}`],
      value: 2 * A + P * h,
    };
  },
  findPrismHeightFromLateralSurfaceArea: ([S, P], u) => ({
    given: [g("S_{L}", S, `${u.len}²`), g("P", P, u.len)],
    asked: askH,
    why: T("Lateral area = base perimeter × height, so height = lateral area ÷ perimeter.", "पार्श्व क्षेत्रफल = आधार का परिमाप × ऊँचाई, इसलिए ऊँचाई = पार्श्व क्षेत्रफल ÷ परिमाप।", "ਪਾਸਿਆਂ ਦਾ ਖੇਤਰਫਲ = ਅਧਾਰ ਦਾ ਪਰਿਮਾਪ × ਉਚਾਈ, ਇਸ ਲਈ ਉਚਾਈ = ਪਾਸਿਆਂ ਦਾ ਖੇਤਰਫਲ ÷ ਪਰਿਮਾਪ।"),
    lines: [`h = \\frac{${f(S)}}{${f(P)}} = ${f(S / P)}\\,${ln(u.len)}`],
    value: S / P,
  }),
  findPrismBasePerimeterFromLateralSurfaceArea: ([S, h], u) => ({
    given: [g("S_{L}", S, `${u.len}²`), g("h", h, u.len)],
    asked: T("perimeter of the base", "आधार का परिमाप", "ਅਧਾਰ ਦਾ ਪਰਿਮਾਪ"),
    why: T("Lateral area = base perimeter × height, so perimeter = lateral area ÷ height.", "पार्श्व क्षेत्रफल = आधार का परिमाप × ऊँचाई, इसलिए परिमाप = पार्श्व क्षेत्रफल ÷ ऊँचाई।", "ਪਾਸਿਆਂ ਦਾ ਖੇਤਰਫਲ = ਅਧਾਰ ਦਾ ਪਰਿਮਾਪ × ਉਚਾਈ, ਇਸ ਲਈ ਪਰਿਮਾਪ = ਪਾਸਿਆਂ ਦਾ ਖੇਤਰਫਲ ÷ ਉਚਾਈ।"),
    lines: [`P = \\frac{${f(S)}}{${f(h)}} = ${f(S / h)}\\,${ln(u.len)}`],
    value: S / h,
  }),
  findPrismBaseAreaFromTotalSurfaceArea: ([S, P, h], u) => {
    const A = (S - P * h) / 2;
    return {
      given: [g("S", S, `${u.len}²`), g("P", P, u.len), g("h", h, u.len)],
      asked: T("area of one base", "एक आधार का क्षेत्रफल", "ਇੱਕ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ"),
      why: T(
        "Total area = 2A + Ph. Subtract the side faces (Ph), then halve what is left for the two bases.",
        "कुल क्षेत्रफल = 2A + Ph। पार्श्व फलक (Ph) घटाइए, फिर बचे हुए का आधा लीजिए (दो आधार हैं)।",
        "ਕੁੱਲ ਖੇਤਰਫਲ = 2A + Ph। ਪਾਸਿਆਂ ਦੇ ਫਲਕ (Ph) ਘਟਾਓ, ਫਿਰ ਬਚੇ ਹੋਏ ਦਾ ਅੱਧਾ ਲਓ (ਦੋ ਅਧਾਰ ਹਨ)।",
      ),
      lines: [`Ph = ${f(P)} \\times ${f(h)} = ${f(P * h)}`, `A = \\frac{${f(S)} - ${f(P * h)}}{2} = ${f(A)}\\,${au(u.len)}`],
      value: A,
    };
  },
  findPrismBasePerimeterFromTotalSurfaceArea: ([S, A, h], u) => {
    const P = (S - 2 * A) / h;
    return {
      given: [g("S", S, `${u.len}²`), g("A", A, `${u.len}²`), g("h", h, u.len)],
      asked: T("perimeter of the base", "आधार का परिमाप", "ਅਧਾਰ ਦਾ ਪਰਿਮਾਪ"),
      why: T(
        "Total area = 2A + Ph. Subtract the two bases (2A), then divide the rest by h.",
        "कुल क्षेत्रफल = 2A + Ph। दोनों आधार (2A) घटाइए, फिर बचे हुए को h से भाग दीजिए।",
        "ਕੁੱਲ ਖੇਤਰਫਲ = 2A + Ph। ਦੋਵੇਂ ਅਧਾਰ (2A) ਘਟਾਓ, ਫਿਰ ਬਚੇ ਹੋਏ ਨੂੰ h ਨਾਲ ਭਾਗ ਕਰੋ।",
      ),
      lines: [`Ph = ${f(S)} - 2 \\times ${f(A)} = ${f(S - 2 * A)}`, `P = \\frac{${f(S - 2 * A)}}{${f(h)}} = ${f(P)}\\,${ln(u.len)}`],
      value: P,
    };
  },
  findItemCountFromCuboidVolumeOrDimensions: (n, _u, stem) => {
    const cm = lengthsInCm(stem);
    if (cm.length === 6) {
      const [a, b, c, x, y, z] = cm as [number, number, number, number, number, number];
      const cnt = (x * y * z) / (a * b * c);
      return {
        given: [`\\text{§brick§} = ${f(a)} \\times ${f(b)} \\times ${f(c)}\\,\\text{cm}`, `\\text{§wall§} = ${f(x)} \\times ${f(y)} \\times ${f(z)}\\,\\text{cm}`],
        asked: T("number of bricks", "ईंटों की संख्या", "ਇੱਟਾਂ ਦੀ ਗਿਣਤੀ"),
        why: T(
          "Bring everything to the same unit (cm), then number of bricks = volume of wall ÷ volume of one brick.",
          "सब कुछ एक ही इकाई (cm) में लाइए, फिर ईंटों की संख्या = दीवार का आयतन ÷ एक ईंट का आयतन।",
          "ਸਭ ਕੁਝ ਇੱਕੋ ਇਕਾਈ (cm) ਵਿੱਚ ਲਿਆਓ, ਫਿਰ ਇੱਟਾਂ ਦੀ ਗਿਣਤੀ = ਕੰਧ ਦਾ ਆਇਤਨ ÷ ਇੱਕ ਇੱਟ ਦਾ ਆਇਤਨ।",
        ),
        lines: [`\\frac{${f(x)} \\times ${f(y)} \\times ${f(z)}}{${f(a)} \\times ${f(b)} \\times ${f(c)}} = ${f(cnt)}`],
        value: cnt,
      };
    }
    if (cm.length === 4) {
      const [L, B, H, s] = cm as [number, number, number, number];
      const cnt = (L * B * H) / (s * s * s);
      return {
        given: [`${f(L)} \\times ${f(B)} \\times ${f(H)}\\,\\text{cm}`, g("s", s, "cm")],
        asked: T("number of cubes", "घनों की संख्या", "ਘਣਾਂ ਦੀ ਗਿਣਤੀ"),
        why: T(
          "Cutting changes the shape, not the total volume. Number of cubes = volume of the block ÷ volume of one cube.",
          "काटने से आकार बदलता है, कुल आयतन नहीं। घनों की संख्या = ब्लॉक का आयतन ÷ एक घन का आयतन।",
          "ਕੱਟਣ ਨਾਲ ਆਕਾਰ ਬਦਲਦਾ ਹੈ, ਕੁੱਲ ਆਇਤਨ ਨਹੀਂ। ਘਣਾਂ ਦੀ ਗਿਣਤੀ = ਬਲਾਕ ਦਾ ਆਇਤਨ ÷ ਇੱਕ ਘਣ ਦਾ ਆਇਤਨ।",
        ),
        lines: [`\\frac{${f(L)} \\times ${f(B)} \\times ${f(H)}}{${f(s)}^{3}} = ${f(cnt)}`],
        value: cnt,
      };
    }
    void n;
    return null;
  },
  findUnusedVolumeAfterCuttingCubes: ([L, B, H, s], u) => {
    const x = Math.floor(L / s), y = Math.floor(B / s), z = Math.floor(H / s);
    const used = x * y * z * s ** 3;
    return {
      given: [`${f(L)} \\times ${f(B)} \\times ${f(H)}\\,${ln(u.len)}`, g("s", s, u.len)],
      asked: T("unused volume", "बेकार बचा आयतन", "ਬੇਕਾਰ ਬਚਿਆ ਆਇਤਨ"),
      why: T(
        "Only whole cubes fit along each edge, so count them edge by edge (ignore the leftover strip). Then subtract the cubes' volume from the block's.",
        "हर कोर पर सिर्फ़ पूरे घन ही समाते हैं, इसलिए हर कोर पर गिनिए (बची हुई पट्टी छोड़िए)। फिर ब्लॉक के आयतन में से घनों का आयतन घटाइए।",
        "ਹਰ ਕੋਰ ਉੱਤੇ ਸਿਰਫ਼ ਪੂਰੇ ਘਣ ਹੀ ਸਮਾਉਂਦੇ ਹਨ, ਇਸ ਲਈ ਹਰ ਕੋਰ ਉੱਤੇ ਗਿਣੋ (ਬਚੀ ਹੋਈ ਪੱਟੀ ਛੱਡੋ)। ਫਿਰ ਬਲਾਕ ਦੇ ਆਇਤਨ ਵਿੱਚੋਂ ਘਣਾਂ ਦਾ ਆਇਤਨ ਘਟਾਓ।",
      ),
      lines: [`\\lfloor ${f(L / s)} \\rfloor \\times \\lfloor ${f(B / s)} \\rfloor \\times \\lfloor ${f(H / s)} \\rfloor = ${x} \\times ${y} \\times ${z} = ${x * y * z}`, `${f(L * B * H)} - ${x * y * z} \\times ${f(s ** 3)} = ${f(L * B * H - used)}\\,${vu(u.len)}`],
      value: L * B * H - used,
    };
  },
  findWastePercentageAfterCubeCutting: ([L, B, H, s], u) => {
    const x = Math.floor(L / s), y = Math.floor(B / s), z = Math.floor(H / s);
    const total = L * B * H;
    const waste = total - x * y * z * s ** 3;
    const pct = (waste / total) * 100;
    return {
      given: [`${f(L)} \\times ${f(B)} \\times ${f(H)}\\,${ln(u.len)}`, g("s", s, u.len)],
      asked: T("percentage of volume wasted", "बेकार गए आयतन का प्रतिशत", "ਬੇਕਾਰ ਗਏ ਆਇਤਨ ਦੀ ਪ੍ਰਤੀਸ਼ਤ"),
      why: T(
        "Count whole cubes along each edge, find the wasted volume, and write it as a percentage of the block.",
        "हर कोर पर पूरे घन गिनिए, बेकार आयतन निकालिए और उसे ब्लॉक के प्रतिशत के रूप में लिखिए।",
        "ਹਰ ਕੋਰ ਉੱਤੇ ਪੂਰੇ ਘਣ ਗਿਣੋ, ਬੇਕਾਰ ਆਇਤਨ ਕੱਢੋ ਅਤੇ ਉਸ ਨੂੰ ਬਲਾਕ ਦੀ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਲਿਖੋ।",
      ),
      lines: [`${x} \\times ${y} \\times ${z} = ${x * y * z}\\ \\text{§cubes§}`, `\\text{§waste§} = ${f(total)} - ${f(x * y * z * s ** 3)} = ${f(waste)}`, `\\frac{${f(waste)}}{${f(total)}} \\times 100 \\approx ${f(Math.round(pct * 100) / 100)}\\%`],
      value: Math.round(pct * 100) / 100,
    };
  },
  findCuboidDimensionFromStackedCubes: ([N, s, p, q], u) => {
    const layers = N / (p * q);
    return {
      given: [`${f(N)}\\ \\text{§cubes§}`, g("s", s, u.len), `${f(p)} \\times ${f(q)}\\ \\text{§perlayer§}`],
      asked: T("height of the cuboid", "घनाभ की ऊँचाई", "ਘਣਾਭ ਦੀ ਉਚਾਈ"),
      why: T(
        "Find how many layers are stacked (total cubes ÷ cubes in one layer). Each layer is one cube-side tall.",
        "कितनी परतें लगी हैं यह निकालिए (कुल घन ÷ एक परत के घन)। हर परत की ऊँचाई एक घन की भुजा के बराबर है।",
        "ਕਿੰਨੀਆਂ ਪਰਤਾਂ ਲੱਗੀਆਂ ਹਨ ਇਹ ਕੱਢੋ (ਕੁੱਲ ਘਣ ÷ ਇੱਕ ਪਰਤ ਦੇ ਘਣ)। ਹਰ ਪਰਤ ਦੀ ਉਚਾਈ ਇੱਕ ਘਣ ਦੀ ਭੁਜਾ ਦੇ ਬਰਾਬਰ ਹੈ।",
      ),
      lines: [`\\text{§layers§} = \\frac{${f(N)}}{${f(p)} \\times ${f(q)}} = ${f(layers)}`, `h = ${f(layers)} \\times ${f(s)} = ${f(layers * s)}\\,${ln(u.len)}`],
      value: layers * s,
    };
  },
  findMaximumBlocksWithRotation: ([L, B, H, a, b, c], u) => {
    const perms: Array<[number, number, number]> = [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]];
    let best = 0;
    let bestP: [number, number, number] = [a, b, c];
    for (const p of perms) {
      const k = Math.floor(L / p[0]) * Math.floor(B / p[1]) * Math.floor(H / p[2]);
      if (k > best) { best = k; bestP = p; }
    }
    return {
      given: [`${f(L)} \\times ${f(B)} \\times ${f(H)}\\,${ln(u.len)}`, `${f(a)} \\times ${f(b)} \\times ${f(c)}\\,${ln(u.len)}`],
      asked: T("maximum number of blocks", "अधिकतम ब्लॉकों की संख्या", "ਵੱਧ ਤੋਂ ਵੱਧ ਬਲਾਕਾਂ ਦੀ ਗਿਣਤੀ"),
      why: T(
        "Blocks can be turned, so try the ways of lining up block sides with box sides. For each way count whole blocks along each edge and multiply; keep the best.",
        "ब्लॉक घुमाए जा सकते हैं, इसलिए ब्लॉक की भुजाओं को डिब्बे की भुजाओं से मिलाने के तरीके आज़माइए। हर तरीके में हर कोर पर पूरे ब्लॉक गिनकर गुणा कीजिए और सबसे अच्छा चुनिए।",
        "ਬਲਾਕ ਘੁਮਾਏ ਜਾ ਸਕਦੇ ਹਨ, ਇਸ ਲਈ ਬਲਾਕ ਦੀਆਂ ਭੁਜਾਵਾਂ ਨੂੰ ਡੱਬੇ ਦੀਆਂ ਭੁਜਾਵਾਂ ਨਾਲ ਮਿਲਾਉਣ ਦੇ ਤਰੀਕੇ ਅਜ਼ਮਾਓ। ਹਰ ਤਰੀਕੇ ਵਿੱਚ ਹਰ ਕੋਰ ਉੱਤੇ ਪੂਰੇ ਬਲਾਕ ਗਿਣ ਕੇ ਗੁਣਾ ਕਰੋ ਅਤੇ ਸਭ ਤੋਂ ਵਧੀਆ ਚੁਣੋ।",
      ),
      lines: [`\\lfloor \\frac{${f(L)}}{${f(bestP[0])}} \\rfloor \\times \\lfloor \\frac{${f(B)}}{${f(bestP[1])}} \\rfloor \\times \\lfloor \\frac{${f(H)}}{${f(bestP[2])}} \\rfloor = ${Math.floor(L / bestP[0])} \\times ${Math.floor(B / bestP[1])} \\times ${Math.floor(H / bestP[2])} = ${best}`],
      value: best,
    };
  },
  findGridPlaneCutCount: ([L, B, H, s], u) => {
    const x = L / s - 1, y = B / s - 1, z = H / s - 1;
    return {
      given: [`${f(L)} \\times ${f(B)} \\times ${f(H)}\\,${ln(u.len)}`, g("s", s, u.len)],
      asked: T("number of cuts", "कटों की संख्या", "ਕੱਟਾਂ ਦੀ ਗਿਣਤੀ"),
      why: T(
        "Along an edge divided into n equal parts you need n − 1 cuts. Do this for length, breadth and height and add.",
        "n बराबर भागों में बँटी कोर के लिए n − 1 कट चाहिए। लंबाई, चौड़ाई और ऊँचाई के लिए यह निकालकर जोड़िए।",
        "n ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡੀ ਕੋਰ ਲਈ n − 1 ਕੱਟ ਚਾਹੀਦੇ ਹਨ। ਲੰਬਾਈ, ਚੌੜਾਈ ਅਤੇ ਉਚਾਈ ਲਈ ਇਹ ਕੱਢ ਕੇ ਜੋੜੋ।",
      ),
      lines: [`(${f(L / s)} - 1) + (${f(B / s)} - 1) + (${f(H / s)} - 1) = ${f(x)} + ${f(y)} + ${f(z)} = ${f(x + y + z)}`],
      value: x + y + z,
    };
  },
};
