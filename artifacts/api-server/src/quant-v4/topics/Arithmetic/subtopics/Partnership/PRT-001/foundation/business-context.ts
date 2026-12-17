import { createPrt001Random } from "./random";
import type { Prt001Language } from "./types";

// Use only with "started a business", where the trade is incidental to the maths.
export const businesses = [
  ["bookshop", "किताबों", "ਕਿਤਾਬਾਂ"],
  ["bakery", "बेकरी के सामान", "ਬੇਕਰੀ ਦੇ ਸਾਮਾਨ"],
  ["dairy business", "दूध", "ਦੁੱਧ"],
  ["furniture business", "फ़र्नीचर", "ਫ਼ਰਨੀਚਰ"],
  ["stationery shop", "स्टेशनरी", "ਸਟੇਸ਼ਨਰੀ"],
  ["grocery shop", "किराने", "ਕਰਿਆਨੇ"],
  ["clothing shop", "कपड़ों", "ਕੱਪੜਿਆਂ"],
  ["printing business", "छपाई", "ਛਪਾਈ"],
  ["transport business", "ढुलाई", "ਢੋਆ-ਢੁਆਈ"],
  ["grain trading business", "अनाज", "ਅਨਾਜ"],
  ["footwear shop", "जूते-चप्पलों", "ਜੁੱਤੀਆਂ"],
  ["sports goods shop", "खेल के सामान", "ਖੇਡਾਂ ਦੇ ਸਾਮਾਨ"],
  ["hardware shop", "हार्डवेयर", "ਹਾਰਡਵੇਅਰ"],
  ["fruit shop", "फलों", "ਫਲਾਂ"],
  ["bicycle shop", "साइकिलों", "ਸਾਈਕਲਾਂ"],
  ["mobile phone shop", "मोबाइल फ़ोन", "ਮੋਬਾਈਲ ਫ਼ੋਨਾਂ"],
  ["toy shop", "खिलौनों", "ਖਿਡੌਣਿਆਂ"],
  ["spice business", "मसालों", "ਮਸਾਲਿਆਂ"],
  ["sweet shop", "मिठाइयों", "ਮਠਿਆਈਆਂ"],
  ["seed business", "बीजों", "ਬੀਜਾਂ"],
  ["tailoring business", "सिलाई", "ਸਿਲਾਈ"],
  ["flour mill", "आटा पीसने", "ਆਟਾ ਪੀਸਣ"],
  ["plant nursery", "पौधों", "ਬੂਟਿਆਂ"],
  ["paint shop", "पेंट", "ਪੇਂਟ"],
] as const;

export function businessStem(stem: string, variants: string[], language: Prt001Language, seed: string) {
  const starts = ["started a business", "कारोबार शुरू किया", "ਕਾਰੋਬਾਰ ਸ਼ੁਰੂ ਕੀਤਾ"];
  if (!variants.every((s, i) => s.includes(starts[i]!))) return stem;
  const [en, hi, pa] = createPrt001Random(seed + ":trade").pick(businesses);
  if (language === "en") return stem.replace("started a business", "started a " + en);
  if (language === "hi") return stem.replace("कारोबार शुरू किया", hi + " का कारोबार शुरू किया");
  return stem.replace("ਕਾਰੋਬਾਰ ਸ਼ੁਰੂ ਕੀਤਾ", pa + " ਦਾ ਕਾਰੋਬਾਰ ਸ਼ੁਰੂ ਕੀਤਾ");
}
