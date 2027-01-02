import assert from "node:assert/strict";
import {test} from "node:test";
import {CP004_GENDER_PAIRS,CP004_NUMBER_PAIRS,CP004_TRANSFORM_SAFE_GENDER_PAIRS,generateCP004F01} from "./index";
import {wrongFeminines,wrongMasculines,wrongPlurals,wrongSingulars} from "./wrong-forms";

test("every CP004 word has three well-formed wrong forms that are not its answer",()=>{
  const check=(answer:string,source:string,forms:string[])=>{
    assert.equal(new Set(forms).size,3,source);
    for(const f of forms){
      assert(f!==answer.normalize("NFC")&&f!==source.normalize("NFC"),f);
      assert(!/[\u0A05-\u0A14\u0A3E-\u0A4C][\u0A3E-\u0A4C]/u.test(f),"stray vowel sign: "+f);
    }
  };
  for(const g of CP004_TRANSFORM_SAFE_GENDER_PAIRS){
    check(g.feminine,g.masculine,wrongFeminines(g));
    check(g.masculine,g.feminine,wrongMasculines(g));
  }
  for(const n of CP004_NUMBER_PAIRS){
    check(n.plural,n.singular,wrongPlurals(n));
    check(n.singular,n.plural,wrongSingulars(n));
  }
});
test("accepted variants are never offered as wrong",()=>{
  const plural=(s:string)=>wrongPlurals(CP004_NUMBER_PAIRS.find(n=>n.singular.normalize()===s.normalize())!);
  const feminine=(s:string)=>wrongFeminines(CP004_GENDER_PAIRS.find(n=>n.masculine.normalize()===s.normalize())!);
  assert(!plural("ਗਾਂ").includes("ਗਾਈਆਂ"));
  assert(!plural("ਉਂਗਲੀ").includes("ਉਂਗਲਾਂ"));
  assert(!feminine("ਖੱਤਰੀ").includes("ਖੱਤਰਾਣੀ"));
  assert(feminine("ਗੁਆਲਾ").every(f=>!/ਨ$/u.test(f)));
});
test("F01 tests endings of the word asked",()=>{
  const q=Array.from({length:128},(_,i)=>generateCP004F01(i+1,"Easy")).find(q=>q.stem.includes("‘ਸ਼ੇਰ’".normalize()))!;
  assert(q.options.every(o=>o.startsWith("ਸ਼ੇਰ".normalize())),q.options.join());
});
