import assert from "node:assert/strict";
import { localizeSentenceEndsInText as f } from "./localized-sentence-end";

assert.equal(f("ਦਿੱਤਾ ਹੈ: α ਅਤੇ β ਮੂਲ ਹਨ.", "pa"), "ਦਿੱਤਾ ਹੈ: α ਅਤੇ β ਮੂਲ ਹਨ।");
assert.equal(f("ਪਹਿਲੀ ਗੱਲ. ਦੂਜੀ ਗੱਲ.\nਤੀਜੀ ਗੱਲ.", "pa"), "ਪਹਿਲੀ ਗੱਲ। ਦੂਜੀ ਗੱਲ।\nਤੀਜੀ ਗੱਲ।");
assert.equal(f("ਕੀਮਤ ਰੁ. 500 ਹੈ", "pa"), "ਕੀਮਤ ਰੁ. 500 ਹੈ");
assert.equal(f("ਲੰਬਾਈ 3.5 ਮੀਟਰ ਹੈ", "pa"), "ਲੰਬਾਈ 3.5 ਮੀਟਰ ਹੈ");
assert.equal(f("ਫ਼ਰਕ = 10 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ.", "pa"), "ਫ਼ਰਕ = 10 ਪ्रਤੀਸ਼ਤ ਅੰਕ।".replace("ਪ्रਤੀਸ਼ਤ", "ਪ੍ਰਤੀਸ਼ਤ"));
assert.equal(f("यह उत्तर है.", "hi"), "यह उत्तर है।");
assert.equal(f("The answer is 5.", "pa"), "The answer is 5.");
assert.equal(f("ਹਾਂ.", "en"), "ਹਾਂ.");
assert.equal(f("x ਲਈ ਹੱਲ ਕਰੋ: 3(x - 1) = 2x - 11.", "pa"), "x ਲਈ ਹੱਲ ਕਰੋ: 3(x - 1) = 2x - 11।");
assert.equal(f("ਇੱਕ sheet ਹੈ 42 cm. ਇਸ ਦਾ ਖੇਤਰਫਲ?", "pa"), "ਇੱਕ sheet ਹੈ 42 cm। ਇਸ ਦਾ ਖੇਤਰਫਲ?");
assert.equal(f("1. ਪਹਿਲਾ ਕਥਨ ਸਹੀ ਹੈ", "pa"), "1. ਪਹਿਲਾ ਕਥਨ ਸਹੀ ਹੈ");
assert.equal(f("ਮੁੱਲ ਕੱਢੋ \\(7^{-3}\\).", "pa"), "ਮੁੱਲ ਕੱਢੋ \\(7^{-3}\\)।");
assert.equal(f("Find x = 11.", "pa"), "Find x = 11.");
assert.equal(f("मान 3.5 है और 2. यह", "hi"), "मान 3.5 है और 2. यह".replace("2. यह","2। यह"));
console.log("localized-sentence-end tests passed");
