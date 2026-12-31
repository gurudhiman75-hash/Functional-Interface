// Render a complete quotation above the task. Comparisons and embedded quotes
// stay together. Single quotes around a complete example become sentence quotes.
export function separateInstruction(stem:string):string {
  if(stem.includes("\n"))return stem;
  const full=stem.match(/^“([^”]+[।?!])” (.+)$/u);
  if(full && !/^(?:—|ਵਿੱਚ |ਦਾ |ਦੀ |ਦੇ |ਨੂੰ |ਅਤੇ |ਤੇ |ਨਾਲ |ਤੋਂ |ਵਾਂਗ |ਜਾਂ |“)/u.test(full[2]!))
    return "“"+full[1]+"”\n"+full[2];
  const single=stem.match(/^‘([^’]+[।?!])’ (.+)$/u);
  if(single && /^(?:ਕਿਹੜ|ਇਸ |ਖ਼ਾਲੀ |ਸਹੀ |ਪੂਰਾ |ਅਖਾਣ |ਮੁਹਾਵਰੇ |‘)/u.test(single[2]!))
    return "“"+single[1]+"”\n"+single[2];
  return stem;
}
