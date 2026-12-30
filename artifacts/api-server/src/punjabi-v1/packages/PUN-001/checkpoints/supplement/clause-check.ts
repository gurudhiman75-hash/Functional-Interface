import assert from "node:assert/strict";

// Derive the answer from displayed material without generation seeds or source IDs.
export function checkClause(id:string,stem:string){
 const sentences=Array.from(stem.matchAll(/“([^”]+)।”/gu),m=>m[1]!);
 const terms=Array.from(stem.matchAll(/‘([^’]+)’/gu),m=>m[1]!);
 const links:Record<string,string>={"ਜੇ":"ਸ਼ਰਤ","ਤਾਂ ਜੋ":"ਮਕਸਦ","ਜਿੱਥੇ":"ਥਾਂ","ਜਿਵੇਂ":"ਢੰਗ","ਭਾਵੇਂ":"ਰੁਕਾਵਟ ਦੇ ਬਾਵਜੂਦ ਕੰਮ ਹੋਣਾ"};
 const s=sentences[0]!;
 if(id==="F13")return sentences.map(x=>{
   if(x.startsWith("ਜਿੱਥੇ "))return "ਥਾਂ";
   if(x.includes("ਜਦੋਂ ")&&!/(ਸਵੇਰ|ਸ਼ਾਮ|ਮਹੀਨਾ|ਪਲ|ਰਾਤ|ਦਿਨ|ਮੌਸਮ|ਸਾਲ).*ਜਦੋਂ/u.test(x))return "ਸਮਾਂ";
   return "ਨਾਂਵ ਦੀ ਪਛਾਣ";
 }).join(" / ");
 if(id==="F07"||id==="F06"){
   if(id==="F07")assert(terms.length===2 && terms[0]===terms[1]);
   assert(s.includes("____ "));
   if(!s.startsWith("____ "))return "ਤਾਂ ਜੋ";
   const answer=s.split(", ")[1]!;
   if(answer.startsWith("ਫਿਰ ਵੀ "))return "ਭਾਵੇਂ";
   if(answer.startsWith("ਉੱਥੇ "))return "ਜਿੱਥੇ";
   if(answer.startsWith("ਉਸੇ ਤਰ੍ਹਾਂ "))return "ਜਿਵੇਂ";
   assert(answer.startsWith("ਤਾਂ "));
   return "ਜੇ";
 }
 if(id==="F08"){
   const odd=sentences.filter(x=>/ (ਕਿ|ਜਿਸ|ਜਿਨ੍ਹਾਂ|ਜੋ|ਜਿੱਥੇ) /u.test(x.replace(" ਤਾਂ ਜੋ "," "))||/ਉਹ ਦਿਨ.* ਜਦੋਂ /u.test(x));
   assert.equal(odd.length,1,stem);
   assert(sentences.some(x=>x.includes(" ਕਿਉਂਕਿ ")||x.includes("ਜਦੋਂ ")));
   return "ਵਾਕ "+(sentences.indexOf(odd[0]!)+1);
 }
 const roles=sentences.map(x=>{
   const marker=x.includes(" ਤਾਂ ਜੋ ")?"ਤਾਂ ਜੋ":x.split(" ")[0]!;
   assert(links[marker],x);
   return links[marker]!;
 });
 switch(id){
   case "F04":assert(s.includes(terms[0]!));return roles[0]!;
   case "F05":assert.equal(roles.filter(r=>r===terms[0]).length,1);return "ਵਾਕ "+(roles.indexOf(terms[0]!)+1);
   case "F09":return s.includes(" ਤਾਂ ਜੋ ")?s.split(" ਤਾਂ ਜੋ ")[0]!:s.slice(s.search(/ (ਤਾਂ |ਉੱਥੇ |ਉਸੇ ਤਰ੍ਹਾਂ |ਫਿਰ ਵੀ )/u)+1);
   case "F10":return roles.join(" / ");
   case "F11":return String(roles.filter(x=>x===terms[0]).length);
   case "F12":return roles[0]===terms[0]?(roles[1]===terms[1]?"ਦੋਵੇਂ ਸਹੀ":"ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ"):(roles[1]===terms[1]?"ਕੇਵਲ ਦੂਜਾ ਸਹੀ":"ਦੋਵੇਂ ਗ਼ਲਤ");
   default:throw Error(id);
 }
}
