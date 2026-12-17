import { T, renderSteps, type Lang, type Spec } from "./native-steps-core";

// These two variants have no numerical radius. Check the complete ratio
// by cross multiplication before using the new working.
export function symbolicRecast(stem: string, answer: string, shown: string, lang: Lang) {
  const ratio = /^A solid sphere of radius r is melted and recast into a cylinder whose radius is (\d*)r\. If the cylinder height is h, find h\s*:\s*r\.$/.exec(stem);
  const count = /^N identical solid spheres each have radius r\. They are melted to form a cylinder of radius (\d+)r and height (\d+)r\. Find N\.$/.exec(stem);
  if (!ratio && !count) return null;
  const m = Number((ratio ?? count)![1] || 1);
  const R = m === 1 ? "r" : m + "r";
  const height = count ? count[2] + "r" : "h";
  const given = ["r", "R = " + R, "h = " + height].slice(0,count ? 3 : 2);
  let question, spec: Spec;
  if (ratio) {
    const key = /^(\d+)\s*:\s*(\d+)$/.exec(answer.trim());
    const den = 3*m*m;
    if (!key || !Number(key[2]) || Number(key[1])*den !== 4*Number(key[2])) return null;
    question = T(stem,
      `r त्रिज्या के एक ठोस गोले को पिघलाकर ${R} त्रिज्या का बेलन बनाया गया। यदि बेलन की ऊँचाई h है, तो h : r ज्ञात कीजिए।`,
      `r ਅਰਧ-ਵਿਆਸ ਵਾਲੇ ਇੱਕ ਠੋਸ ਗੋਲੇ ਨੂੰ ਪਿਘਲਾ ਕੇ ${R} ਅਰਧ-ਵਿਆਸ ਵਾਲਾ ਬੇਲਣ ਬਣਾਇਆ ਗਿਆ। ਜੇ ਬੇਲਣ ਦੀ ਉਚਾਈ h ਹੈ ਤਾਂ h : r ਪਤਾ ਕਰੋ।`);
    spec = { given, value:4/den, asked:T("the ratio h : r","अनुपात h : r","ਅਨੁਪਾਤ h : r"),
      why:T("Melting changes the shape but keeps the volume the same. Equate the two volumes, then divide both sides by πr³ to get h/r.",
        "आकार बदलता है लेकिन आयतन वही रहता है। गोले और बेलन के आयतन बराबर लिखें। फिर दोनों पक्षों को πr³ से भाग दें ताकि h/r मिले।",
        "ਆਕਾਰ ਬਦਲਦਾ ਹੈ ਪਰ ਆਇਤਨ ਓਨਾ ਹੀ ਰਹਿੰਦਾ ਹੈ। ਗੋਲੇ ਤੇ ਬੇਲਣ ਦੇ ਆਇਤਨ ਬਰਾਬਰ ਲਿਖੋ। ਫਿਰ h/r ਕੱਢਣ ਲਈ ਦੋਵੇਂ ਪਾਸੇ πr³ ਨਾਲ ਭਾਗ ਦਿਓ।"),
      lines:[`\\frac{4}{3}\\pi r^{3}=\\pi (${R})^{2}h`,`\\frac{4}{3}=${m===1?"":m*m}\\frac{h}{r}`,
        `\\frac{h}{r}=\\frac{4}{${den}}`,`h:r=${key[1]}:${key[2]}`] };
  } else {
    const k=Number(count![2]), factor=m*m*k;
    if (!/^\d+$/.test(answer.trim()) || 4*Number(answer)!==3*factor) return null;
    question=T(stem,
      `N एक जैसे ठोस गोलों में से हर एक की त्रिज्या r है। इन्हें पिघलाकर ${R} त्रिज्या और ${height} ऊँचाई का बेलन बनाया गया। गोलों की संख्या N ज्ञात कीजिए।`,
      `N ਇੱਕੋ ਜਿਹੇ ਠੋਸ ਗੋਲਿਆਂ ਵਿੱਚੋਂ ਹਰੇਕ ਦਾ ਅਰਧ-ਵਿਆਸ r ਹੈ। ਇਨ੍ਹਾਂ ਨੂੰ ਪਿਘਲਾ ਕੇ ${R} ਅਰਧ-ਵਿਆਸ ਅਤੇ ${height} ਉਚਾਈ ਵਾਲਾ ਬੇਲਣ ਬਣਾਇਆ ਗਿਆ। ਗੋਲਿਆਂ ਦੀ ਗਿਣਤੀ N ਪਤਾ ਕਰੋ।`);
    spec={given,value:Number(answer),asked:T("number of spheres","गोलों की संख्या","ਗੋਲਿਆਂ ਦੀ ਗਿਣਤੀ"),
      why:T("The cylinder contains all the metal from the spheres. Divide its volume by the volume of one sphere to find how many were used.",
        "सभी गोलों की धातु से बेलन बना है। गोलों की संख्या के लिए बेलन के आयतन को एक गोले के आयतन से भाग दें।",
        "ਸਾਰੇ ਗੋਲਿਆਂ ਦੀ ਧਾਤ ਤੋਂ ਬੇਲਣ ਬਣਿਆ ਹੈ। ਗੋਲਿਆਂ ਦੀ ਗਿਣਤੀ ਕੱਢਣ ਲਈ ਬੇਲਣ ਦੇ ਆਇਤਨ ਨੂੰ ਇੱਕ ਗੋਲੇ ਦੇ ਆਇਤਨ ਨਾਲ ਭਾਗ ਦਿਓ।"),
      lines:[`V=\\pi (${R})^{2}(${height})=${factor}\\pi r^{3}`,`V_1=\\frac{4}{3}\\pi r^{3}`,
        `N=\\frac{V}{V_1}=${factor}\\times\\frac{3}{4}=${answer}`]};
  }
  return {stem:lang==="en"?null:question[lang],steps:renderSteps(spec,lang,shown)};
}
