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
console.log("localized-sentence-end tests passed");
