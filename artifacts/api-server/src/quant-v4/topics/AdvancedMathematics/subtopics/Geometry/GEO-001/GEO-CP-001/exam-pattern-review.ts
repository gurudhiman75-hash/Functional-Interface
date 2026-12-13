// Additional CP001 review candidates. Existing permanent QL IDs are unchanged.
// These candidates have no production registration or historical freeze claim.
export type Cp001Locale = "en" | "hi" | "pa";
type Local = readonly [string, string, string];
type Case = { kind: string; stem: Local; explanation: Local; answer: number; wrong: number[]; equation: string };
const cases: Case[] = [];
for (const d of [10, 18, 24, 30, 40, 50]) {
  const x = (90-d)/2;
  cases.push({kind:"complement-difference",stem:[`Two complementary angles differ by ${d}°. Find the smaller angle.`,`दो पूरक कोणों का अंतर ${d}° है। छोटा कोण ज्ञात कीजिए।`,`ਦੋ ਪੂਰਕ ਕੋਣਾਂ ਦਾ ਅੰਤਰ ${d}° ਹੈ। ਛੋਟਾ ਕੋਣ ਪਤਾ ਕਰੋ।`],explanation:[`Their sum is 90°. Let the smaller angle be x°.\n2x + ${d} = 90\nx = (90 − ${d}) ÷ 2 = ${x}°.`,`दोनों कोणों का योग 90° है। छोटा कोण x° मान लें।\n2x + ${d} = 90\nx = (90 − ${d}) ÷ 2 = ${x}°।`,`ਦੋਵਾਂ ਕੋਣਾਂ ਦਾ ਜੋੜ 90° ਹੈ। ਛੋਟਾ ਕੋਣ x° ਮੰਨ ਲਓ।\n2x + ${d} = 90\nx = (90 − ${d}) ÷ 2 = ${x}°।`],answer:x,wrong:[90-x,90-d,45,d/2],equation:"2x+d=90"});
}
for (const [a,c] of [[1,2],[2,3],[3,7],[4,5],[5,7],[1,3]]) {
  const x=180*a/(a+c);
  cases.push({kind:"supplement-ratio",stem:[`Two supplementary angles are in the ratio ${a}:${c}. Find the smaller angle.`,`दो संपूरक कोणों का अनुपात ${a}:${c} है। छोटा कोण ज्ञात कीजिए।`,`ਦੋ ਸੰਪੂਰਕ ਕੋਣਾਂ ਦਾ ਅਨੁਪਾਤ ${a}:${c} ਹੈ। ਛੋਟਾ ਕੋਣ ਪਤਾ ਕਰੋ।`],explanation:[`Their sum is 180°. Total ratio parts = ${a} + ${c} = ${a+c}.\nSmaller angle = 180 × ${a} ÷ ${a+c} = ${x}°.`,`दोनों का योग 180° है। अनुपात के कुल भाग = ${a} + ${c} = ${a+c}।\nछोटा कोण = 180 × ${a} ÷ ${a+c} = ${x}°।`,`ਦੋਵਾਂ ਦਾ ਜੋੜ 180° ਹੈ। ਅਨੁਪਾਤ ਦੇ ਕੁੱਲ ਭਾਗ = ${a} + ${c} = ${a+c}।\nਛੋਟਾ ਕੋਣ = 180 × ${a} ÷ ${a+c} = ${x}°।`],answer:x,wrong:[180-x,x/2,90],equation:"(a+c)x=180a"});
}
for (const [m,d] of [[2,12],[2,18],[2,30],[3,10],[3,18],[4,15]]) {
  const x=(90-d)/(m+1);
  cases.push({kind:"complement-affine",stem:[`The complement of an angle is ${d}° more than ${m} times the angle. Find the angle.`,`किसी कोण का पूरक उस कोण के ${m} गुने से ${d}° अधिक है। कोण ज्ञात कीजिए।`,`ਕਿਸੇ ਕੋਣ ਦਾ ਪੂਰਕ ਉਸ ਕੋਣ ਦੇ ${m} ਗੁਣਾ ਤੋਂ ${d}° ਵੱਧ ਹੈ। ਕੋਣ ਪਤਾ ਕਰੋ।`],explanation:[`Let the angle be x°. Its complement is (90 − x)°.\n90 − x = ${m}x + ${d}\n${m+1}x = ${90-d}\nx = ${x}°.`,`कोण x° मान लें। उसका पूरक (90 − x)° है।\n90 − x = ${m}x + ${d}\n${m+1}x = ${90-d}\nx = ${x}°।`,`ਕੋਣ x° ਮੰਨ ਲਓ। ਇਸ ਦਾ ਪੂਰਕ (90 − x)° ਹੈ।\n90 − x = ${m}x + ${d}\n${m+1}x = ${90-d}\nx = ${x}°।`],answer:x,wrong:[90-x,90-d,45,d/2],equation:"90-x=mx+d"});
}
for(const d of [15,25,35,45,55,65]){
  const x=d;
  cases.push({kind:"supplement-complement-affine",stem:[`The supplement of an acute angle exceeds twice its complement by ${d}°. Find the angle.`,`एक न्यून कोण का संपूरक उसके पूरक के दुगुने से ${d}° अधिक है। कोण ज्ञात कीजिए।`,`ਇੱਕ ਨਿਊਨ ਕੋਣ ਦਾ ਸੰਪੂਰਕ ਉਸ ਦੇ ਪੂਰਕ ਦੇ ਦੁੱਗਣੇ ਤੋਂ ${d}° ਵੱਧ ਹੈ। ਕੋਣ ਪਤਾ ਕਰੋ।`],explanation:[`Let the angle be x°. Its supplement is (180 − x)° and complement is (90 − x)°.\n180 − x = 2(90 − x) + ${d}\n180 − x = 180 − 2x + ${d}\nx = ${x}°.`,`कोण x° मान लें। संपूरक (180 − x)° और पूरक (90 − x)° है।\n180 − x = 2(90 − x) + ${d}\n180 − x = 180 − 2x + ${d}\nx = ${x}°।`,`ਕੋਣ x° ਮੰਨ ਲਓ। ਸੰਪੂਰਕ (180 − x)° ਅਤੇ ਪੂਰਕ (90 − x)° ਹੈ।\n180 − x = 2(90 − x) + ${d}\n180 − x = 180 − 2x + ${d}\nx = ${x}°।`],answer:x,wrong:[90-x,180-x,90,x/2],equation:"180-x=2(90-x)+d"});
}
for(const [a,c] of [[5,2],[3,1],[4,1],[11,5],[13,4],[6,1]]){
  const x=90*a/(a-c);
  cases.push({kind:"derived-supplement",stem:[`The supplement and complement of an acute angle are in the ratio ${a}:${c}. Find its supplement.`,`एक न्यून कोण के संपूरक और पूरक का अनुपात ${a}:${c} है। उसका संपूरक ज्ञात कीजिए।`,`ਇੱਕ ਨਿਊਨ ਕੋਣ ਦੇ ਸੰਪੂਰਕ ਅਤੇ ਪੂਰਕ ਦਾ ਅਨੁਪਾਤ ${a}:${c} ਹੈ। ਉਸ ਦਾ ਸੰਪੂਰਕ ਪਤਾ ਕਰੋ।`],explanation:[`The supplement exceeds the complement by 90°.\nDifference in ratio parts = ${a} − ${c} = ${a-c}.\nSupplement = 90 × ${a} ÷ ${a-c} = ${x}°.`,`संपूरक और पूरक का अंतर 90° है।\nअनुपात के भागों का अंतर = ${a} − ${c} = ${a-c}।\nसंपूरक = 90 × ${a} ÷ ${a-c} = ${x}°।`,`ਸੰਪੂਰਕ ਅਤੇ ਪੂਰਕ ਦਾ ਅੰਤਰ 90° ਹੈ।\nਅਨੁਪਾਤ ਦੇ ਭਾਗਾਂ ਦਾ ਅੰਤਰ = ${a} − ${c} = ${a-c}।\nਸੰਪੂਰਕ = 90 × ${a} ÷ ${a-c} = ${x}°।`],answer:x,wrong:[180-x,x-90,90,x/2],equation:"(a-c)x=90a"});
}
export const CP001_REVIEW_CASE_COUNT = cases.length;
export function generateCp001ExamPatternReview(index:number, locale:Cp001Locale, rotation=0) {
  const c=cases[index];
  if (!c || !Number.isInteger(index)) throw new Error("Invalid CP001 review case");
  const l=({en:0,hi:1,pa:2} as const)[locale];
  if(l===undefined) throw new Error("Invalid CP001 locale");
  const values=[...new Set([c.answer,...c.wrong])].slice(0,4);
  if(values.some(v=>!Number.isFinite(v)||v<=0||v>=180)||values.length!==4||!Number.isInteger(c.answer)) throw new Error("Invalid CP001 numeric fixture: "+index);
  const options=values.map(v=>v+"°");
  const shift=((rotation%4)+4)%4;
  const ordered=options.slice(shift).concat(options.slice(0,shift));
  return {cpId:"GEO-CP-001",reviewId:"CP001-EXAM-"+(index+1),kind:c.kind,language:locale,stem:c.stem[l],explanation:c.explanation[l],options:ordered,correctIndex:(4-shift)%4,answer:c.answer+"°",equation:c.equation,reviewOnly:true as const};
}

// Append-only Question Studio identities, separate from historical freeze evidence.
export const CP001_EXTENSION_QLS = Object.freeze([
  {qlId:"GEO-QL-076",kind:"complement-difference",label:"Complementary angles with a given difference",difficulty:"Medium"},
  {qlId:"GEO-QL-077",kind:"supplement-ratio",label:"Supplementary angles in a ratio",difficulty:"Medium"},
  {qlId:"GEO-QL-078",kind:"complement-affine",label:"Algebraic complement relationship",difficulty:"Medium"},
  {qlId:"GEO-QL-079",kind:"supplement-complement-affine",label:"Supplement and complement relationship with a difference",difficulty:"Medium"},
  {qlId:"GEO-QL-080",kind:"derived-supplement",label:"Find the supplement from a ratio",difficulty:"Medium"},
] as const);
export function generateCp001Extension(qlId:string,seed:string,locale:Cp001Locale) {
  const def=CP001_EXTENSION_QLS.find(q=>q.qlId===qlId);
  if(!def)throw new Error("Unknown CP001 extension "+qlId);
  let h=2166136261;for(const c of seed){h=Math.imul(h^c.charCodeAt(0),16777619);}
  const indexes=cases.map((c,i)=>c.kind===def.kind?i:-1).filter(i=>i>=0);
  const index=indexes[(h>>>0)%indexes.length]!;
  return {...generateCp001ExamPatternReview(index,locale,(h>>>16)%4),definition:def,caseIndex:index};
}
