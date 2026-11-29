import type { AlgReviewLocale } from "./multilingual-review-v1";

// Hand-written Hindi / Punjabi sentence rules for the Algebra explanation lines that used to fall through
// to the word-swapping draft (QL-007, 008, 011, 014, 024, 032, 037, 038, 039, 040).
// Math stays exactly as the English generator wrote it; only the sentence around it is native.
// {1}, {2}, ... are the captured groups of the English regex. Needs native-speaker review.

type Rule = readonly [RegExp, string, string];

const MATH_ONLY = (value: string) => !/[A-Za-z]{4,}/.test(value.replace(/\b(and|or)\b/g, ""));

function mathWords(value: string, locale: AlgReviewLocale): string {
  return value
    .replace(/\bQuantity (I{1,2})\b/g, locale === "hi-IN" ? "राशि $1" : "ਰਾਸ਼ੀ $1")
    .replace(/\band\b/g, locale === "hi-IN" ? "और" : "ਅਤੇ")
    .replace(/\bor\b/g, locale === "hi-IN" ? "या" : "ਜਾਂ");
}

const RULES: readonly Rule[] = [
  // ---- shared headings and generic math-only sentences
  [/^Why this method:$/, "यह विधि क्यों:", "ਇਹ ਵਿਧੀ ਕਿਉਂ:"],
  [/^We are given (.+)\.$/, "दिया है: {1}।", "ਦਿੱਤਾ ਹੈ: {1}।"],
  [/^Given: (.+)\.$/, "दिया है: {1}।", "ਦਿੱਤਾ ਹੈ: {1}।"],
  [/^Required: (.+)\.$/, "ज्ञात करना है: {1}।", "ਪਤਾ ਕਰਨਾ ਹੈ: {1}।"],

  // ---- QL-007 / QL-008 (x ± 1/x identities)
  [/^Square both sides: (.+)\.$/, "दोनों पक्षों का वर्ग करने पर: {1}।", "ਦੋਵੇਂ ਪਾਸਿਆਂ ਦਾ ਵਰਗ ਕਰਨ ਉੱਤੇ: {1}।"],
  [/^The left side becomes (.+)\.$/, "बायाँ पक्ष {1} हो जाता है।", "ਖੱਬਾ ਪਾਸਾ {1} ਹੋ ਜਾਂਦਾ ਹੈ।"],
  [/^Now subtract 2 from both sides to isolate (.+)\.$/, "अब {1} को अलग करने के लिए दोनों पक्षों से 2 घटाएँ।", "ਹੁਣ {1} ਨੂੰ ਵੱਖ ਕਰਨ ਲਈ ਦੋਵੇਂ ਪਾਸਿਆਂ ਤੋਂ 2 ਘਟਾਓ।"],
  [/^Add 2 to both sides to isolate (.+)\.$/, "{1} को अलग करने के लिए दोनों पक्षों में 2 जोड़ें।", "{1} ਨੂੰ ਵੱਖ ਕਰਨ ਲਈ ਦੋਵੇਂ ਪਾਸਿਆਂ ਵਿੱਚ 2 ਜੋੜੋ।"],
  [/^The standard cube identity converts the given (.+) value directly into (.+)\.$/, "मानक घन सर्वसमिका दिए गए {1} मान को सीधे {2} में बदल देती है।", "ਮਿਆਰੀ ਘਣ ਸਰਵਸਮਿਕਾ ਦਿੱਤੇ {1} ਮਾਨ ਨੂੰ ਸਿੱਧਾ {2} ਵਿੱਚ ਬਦਲ ਦਿੰਦੀ ਹੈ।"],
  [/^Substitute the given value into the identity: (.+)\.$/, "दिया गया मान सर्वसमिका में रखने पर: {1}।", "ਦਿੱਤਾ ਮਾਨ ਸਰਵਸਮਿਕਾ ਵਿੱਚ ਰੱਖਣ ਉੱਤੇ: {1}।"],
  [/^Evaluate the cube and product separately, then combine them: (.+)\.$/, "घन और गुणनफल का अलग-अलग मान निकालकर जोड़ें: {1}।", "ਘਣ ਅਤੇ ਗੁਣਨਫਲ ਦਾ ਵੱਖ-ਵੱਖ ਮਾਨ ਕੱਢ ਕੇ ਜੋੜੋ: {1}।"],
  [/^Cube the relation using (.+)\.$/, "संबंध का घन करने के लिए {1} का प्रयोग करें।", "ਸੰਬੰਧ ਦਾ ਘਣ ਕਰਨ ਲਈ {1} ਵਰਤੋ।"],
  [/^Move the last term to the other side: (.+)\.$/, "अंतिम पद को दूसरे पक्ष में ले जाने पर: {1}।", "ਆਖ਼ਰੀ ਪਦ ਨੂੰ ਦੂਜੇ ਪਾਸੇ ਲਿਜਾਣ ਉੱਤੇ: {1}।"],

  // ---- QL-011 (a + b + c identities)
  [/^Squaring (.+) connects the square-sum and pairwise-product terms that appear in the given information and the target\.$/, "{1} का वर्ग करने से दिए गए आँकड़ों और अभीष्ट राशि में आने वाले वर्ग-योग तथा युग्म-गुणनफल के पद जुड़ जाते हैं।", "{1} ਦਾ ਵਰਗ ਕਰਨ ਨਾਲ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਅਤੇ ਲੋੜੀਂਦੀ ਰਾਸ਼ੀ ਵਿੱਚ ਆਉਣ ਵਾਲੇ ਵਰਗ-ਜੋੜ ਅਤੇ ਜੋੜਾ-ਗੁਣਨਫਲ ਦੇ ਪਦ ਜੁੜ ਜਾਂਦੇ ਹਨ।"],
  [/^Substitute the known values into the identity and isolate the pairwise-product term: (.+)\.$/, "ज्ञात मान सर्वसमिका में रखकर युग्म-गुणनफल वाले पद को अलग करने पर: {1}।", "ਜਾਣੇ ਮਾਨ ਸਰਵਸਮਿਕਾ ਵਿੱਚ ਰੱਖ ਕੇ ਜੋੜਾ-ਗੁਣਨਫਲ ਵਾਲੇ ਪਦ ਨੂੰ ਵੱਖ ਕਰਨ ਉੱਤੇ: {1}।"],
  [/^Divide both sides by 2: (.+)\.$/, "दोनों पक्षों को 2 से भाग देने पर: {1}।", "ਦੋਵੇਂ ਪਾਸਿਆਂ ਨੂੰ 2 ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ: {1}।"],
  [/^Rearrange for the required expression: (.+)\.$/, "अभीष्ट व्यंजक के लिए पुनर्व्यवस्थित करने पर: {1}।", "ਲੋੜੀਂਦੇ ਵਿਅੰਜਕ ਲਈ ਮੁੜ-ਵਿਵਸਥਿਤ ਕਰਨ ਉੱਤੇ: {1}।"],
  [/^Substitute the given values: (.+)\.$/, "दिए गए मान रखने पर: {1}।", "ਦਿੱਤੇ ਮਾਨ ਰੱਖਣ ਉੱਤੇ: {1}।"],
  [/^Evaluate the square and product, then combine them: (.+)\.$/, "वर्ग और गुणनफल का मान निकालकर जोड़ें: {1}।", "ਵਰਗ ਅਤੇ ਗੁਣਨਫਲ ਦਾ ਮਾਨ ਕੱਢ ਕੇ ਜੋੜੋ: {1}।"],
  [/^Use the identity (.+)\.$/, "सर्वसमिका {1} का प्रयोग करें।", "ਸਰਵਸਮਿਕਾ {1} ਵਰਤੋ।"],
  [/^Here (.+), so the left side is (.+)\.$/, "यहाँ {1} है, इसलिए बायाँ पक्ष {2} है।", "ਇੱਥੇ {1} ਹੈ, ਇਸ ਲਈ ਖੱਬਾ ਪਾਸਾ {2} ਹੈ।"],
  [/^Substituting (.+) gives (.+)\.$/, "{1} रखने पर {2} मिलता है।", "{1} ਰੱਖਣ ਉੱਤੇ {2} ਮਿਲਦਾ ਹੈ।"],
  [/^Move (.+) to the other side: (.+)\.$/, "{1} को दूसरे पक्ष में ले जाने पर: {2}।", "{1} ਨੂੰ ਦੂਜੇ ਪਾਸੇ ਲਿਜਾਣ ਉੱਤੇ: {2}।"],
  [/^Dividing by 2 gives (.+)\.$/, "2 से भाग देने पर {1} मिलता है।", "2 ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ।"],
  [/^Expanding the three squared differences reduces the target to the known square-sum and pairwise-product sum\.$/, "तीन वर्ग-अंतरों का विस्तार करने पर अभीष्ट राशि ज्ञात वर्ग-योग और युग्म-गुणनफल के योग में बदल जाती है।", "ਤਿੰਨ ਵਰਗ-ਅੰਤਰਾਂ ਦਾ ਵਿਸਥਾਰ ਕਰਨ ਉੱਤੇ ਲੋੜੀਂਦੀ ਰਾਸ਼ੀ ਜਾਣੇ ਵਰਗ-ਜੋੜ ਅਤੇ ਜੋੜਾ-ਗੁਣਨਫਲ ਦੇ ਜੋੜ ਵਿੱਚ ਬਦਲ ਜਾਂਦੀ ਹੈ।"],
  [/^Expanding the three squares gives (.+)\.$/, "तीनों वर्गों का विस्तार करने पर {1} मिलता है।", "ਤਿੰਨਾਂ ਵਰਗਾਂ ਦਾ ਵਿਸਥਾਰ ਕਰਨ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ।"],
  [/^Substitute the given square-sum and pairwise-product sum: (.+)\.$/, "दिए गए वर्ग-योग और युग्म-गुणनफल के योग को रखने पर: {1}।", "ਦਿੱਤੇ ਵਰਗ-ਜੋੜ ਅਤੇ ਜੋੜਾ-ਗੁਣਨਫਲ ਦੇ ਜੋੜ ਨੂੰ ਰੱਖਣ ਉੱਤੇ: {1}।"],
  [/^Evaluate the bracket first and then multiply by 2: (.+)\.$/, "पहले कोष्ठक का मान निकालें, फिर 2 से गुणा करें: {1}।", "ਪਹਿਲਾਂ ਬਰੈਕਟ ਦਾ ਮਾਨ ਕੱਢੋ, ਫਿਰ 2 ਨਾਲ ਗੁਣਾ ਕਰੋ: {1}।"],

  // ---- QL-014 (factorisation)
  [/^Recognise (.+) as a difference of two squares: (.+)\.$/, "{1} को दो वर्गों के अंतर के रूप में पहचानें: {2}।", "{1} ਨੂੰ ਦੋ ਵਰਗਾਂ ਦੇ ਅੰਤਰ ਵਜੋਂ ਪਛਾਣੋ: {2}।"],
  [/^Taking (.+) gives (.+)\.$/, "{1} लेने पर {2} मिलता है।", "{1} ਲੈਣ ਉੱਤੇ {2} ਮਿਲਦਾ ਹੈ।"],
  [/^Multiplying the two conjugate factors cancels the middle terms and returns the original expression\.$/, "दोनों संयुग्मी गुणनखंडों को गुणा करने पर मध्य पद कट जाते हैं और मूल व्यंजक वापस मिल जाता है।", "ਦੋਵੇਂ ਸੰਯੁਕਤ ਗੁਣਨਖੰਡਾਂ ਨੂੰ ਗੁਣਾ ਕਰਨ ਉੱਤੇ ਵਿਚਕਾਰਲੇ ਪਦ ਕੱਟ ਜਾਂਦੇ ਹਨ ਅਤੇ ਮੂਲ ਵਿਅੰਜਕ ਵਾਪਸ ਮਿਲ ਜਾਂਦਾ ਹੈ।"],
  [/^The first term is (.+) and the last term is (.+)\.$/, "पहला पद {1} है और अंतिम पद {2} है।", "ਪਹਿਲਾ ਪਦ {1} ਹੈ ਅਤੇ ਆਖ਼ਰੀ ਪਦ {2} ਹੈ।"],
  [/^The middle term is (.+), which is minus (.+)\.$/, "मध्य पद {1} है, जो ऋणात्मक {2} के बराबर है।", "ਵਿਚਕਾਰਲਾ ਪਦ {1} ਹੈ, ਜੋ ਰਿਣਾਤਮਕ {2} ਦੇ ਬਰਾਬਰ ਹੈ।"],
  [/^The middle term is (.+), which is plus (.+)\.$/, "मध्य पद {1} है, जो धनात्मक {2} के बराबर है।", "ਵਿਚਕਾਰਲਾ ਪਦ {1} ਹੈ, ਜੋ ਧਨਾਤਮਕ {2} ਦੇ ਬਰਾਬਰ ਹੈ।"],
  [/^So the trinomial matches (.+)\.$/, "इसलिए त्रिपद {1} से मेल खाता है।", "ਇਸ ਲਈ ਤ੍ਰਿਪਦ {1} ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।"],
  [/^Therefore the factorised form is (.+)\.$/, "अतः गुणनखंड रूप {1} है।", "ਇਸ ਲਈ ਗੁਣਨਖੰਡ ਰੂਪ {1} ਹੈ।"],

  // ---- QL-024 (rational equations and domains)
  [/^The denominator cannot be zero\.$/, "हर शून्य नहीं हो सकता।", "ਹਰ ਸਿਫ਼ਰ ਨਹੀਂ ਹੋ ਸਕਦਾ।"],
  [/^Set (.+), which gives (.+)\.$/, "{1} रखने पर {2} मिलता है।", "{1} ਰੱਖਣ ਉੱਤੇ {2} ਮਿਲਦਾ ਹੈ।"],
  [/^Therefore (.+) is excluded from the domain\.$/, "अतः {1} प्रांत से बाहर है।", "ਇਸ ਲਈ {1} ਪ੍ਰਾਂਤ ਤੋਂ ਬਾਹਰ ਹੈ।"],
  [/^First protect the original domain, then clear the nonzero denominators so the remaining algebra can be solved safely\.$/, "पहले मूल प्रांत सुरक्षित रखें, फिर शून्येतर हर हटाएँ ताकि शेष बीजगणित सुरक्षित रूप से हल हो सके।", "ਪਹਿਲਾਂ ਮੂਲ ਪ੍ਰਾਂਤ ਸੁਰੱਖਿਅਤ ਰੱਖੋ, ਫਿਰ ਗ਼ੈਰ-ਸਿਫ਼ਰ ਹਰ ਹਟਾਓ ਤਾਂ ਜੋ ਬਾਕੀ ਬੀਜਗਣਿਤ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਹੱਲ ਹੋ ਸਕੇ।"],
  [/^First note (.+)\.$/, "पहले ध्यान दें: {1}।", "ਪਹਿਲਾਂ ਧਿਆਨ ਦਿਓ: {1}।"],
  [/^Multiply by the nonzero denominator (.+): (.+)\.$/, "शून्येतर हर {1} से गुणा करने पर: {2}।", "ਗ਼ੈਰ-ਸਿਫ਼ਰ ਹਰ {1} ਨਾਲ ਗੁਣਾ ਕਰਨ ਉੱਤੇ: {2}।"],
  [/^Collecting x-terms gives (.+), so (.+)\.$/, "x वाले पदों को एक ओर करने पर {1} मिलता है, अतः {2}।", "x ਵਾਲੇ ਪਦਾਂ ਨੂੰ ਇੱਕ ਪਾਸੇ ਕਰਨ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ {2}।"],
  [/^This value is not excluded and satisfies the original fraction equation\.$/, "यह मान वर्जित नहीं है और मूल भिन्न-समीकरण को संतुष्ट करता है।", "ਇਹ ਮਾਨ ਵਰਜਿਤ ਨਹੀਂ ਹੈ ਅਤੇ ਮੂਲ ਭਿੰਨ-ਸਮੀਕਰਨ ਨੂੰ ਸੰਤੁਸ਼ਟ ਕਰਦਾ ਹੈ।"],
  [/^The original denominators require (.+)\.$/, "मूल हरों के अनुसार {1} होना आवश्यक है।", "ਮੂਲ ਹਰਾਂ ਅਨੁਸਾਰ {1} ਹੋਣਾ ਲਾਜ਼ਮੀ ਹੈ।"],
  [/^Cross-multiplying gives (.+)\.$/, "तिरछा गुणा करने पर {1} मिलता है।", "ਤਿਰਛਾ ਗੁਣਾ ਕਰਨ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ।"],
  [/^Expanding and collecting x-terms gives (.+), so (.+)\.$/, "विस्तार करके x वाले पदों को एकत्र करने पर {1} मिलता है, अतः {2}।", "ਵਿਸਥਾਰ ਕਰ ਕੇ x ਵਾਲੇ ਪਦ ਇਕੱਠੇ ਕਰਨ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ {2}।"],
  [/^Direct substitution in the original equation confirms the value is valid\.$/, "मूल समीकरण में सीधे रखने पर पुष्टि होती है कि यह मान मान्य है।", "ਮੂਲ ਸਮੀਕਰਨ ਵਿੱਚ ਸਿੱਧਾ ਰੱਖਣ ਉੱਤੇ ਪੁਸ਼ਟੀ ਹੁੰਦੀ ਹੈ ਕਿ ਇਹ ਮਾਨ ਜਾਇਜ਼ ਹੈ।"],
  [/^From the original denominator, (.+) is not allowed\.$/, "मूल हर से {1} अनुमत नहीं है।", "ਮੂਲ ਹਰ ਤੋਂ {1} ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ।"],
  [/^The numerator factors as (.+), giving candidates (.+)\.$/, "अंश का गुणनखंड {1} है, जिससे संभावित मान {2} मिलते हैं।", "ਅੰਸ਼ ਦਾ ਗੁਣਨਖੰਡ {1} ਹੈ, ਜਿਸ ਤੋਂ ਸੰਭਾਵਿਤ ਮਾਨ {2} ਮਿਲਦੇ ਹਨ।"],
  [/^Reject (.+) because it makes the original denominator zero\.$/, "{1} को अस्वीकार करें, क्योंकि इससे मूल हर शून्य हो जाता है।", "{1} ਨੂੰ ਰੱਦ ਕਰੋ, ਕਿਉਂਕਿ ਇਸ ਨਾਲ ਮੂਲ ਹਰ ਸਿਫ਼ਰ ਹੋ ਜਾਂਦਾ ਹੈ।"],
  [/^Therefore the only valid solution is (.+)\.$/, "अतः एकमात्र मान्य हल {1} है।", "ਇਸ ਲਈ ਇੱਕੋ-ਇੱਕ ਜਾਇਜ਼ ਹੱਲ {1} ਹੈ।"],
  [/^The original denominator is (.+), so (.+) is excluded from the domain\.$/, "मूल हर {1} है, इसलिए {2} प्रांत से बाहर है।", "ਮੂਲ ਹਰ {1} ਹੈ, ਇਸ ਲਈ {2} ਪ੍ਰਾਂਤ ਤੋਂ ਬਾਹਰ ਹੈ।"],
  [/^Bringing the right side over and factoring gives (.+), so the only algebraic candidate is (.+)\.$/, "दाएँ पक्ष को इधर लाकर गुणनखंड करने पर {1} मिलता है, इसलिए एकमात्र बीजीय संभावित मान {2} है।", "ਸੱਜੇ ਪਾਸੇ ਨੂੰ ਇੱਧਰ ਲਿਆ ਕੇ ਗੁਣਨਖੰਡ ਕਰਨ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ ਇੱਕੋ-ਇੱਕ ਬੀਜਗਣਿਤਕ ਸੰਭਾਵਿਤ ਮਾਨ {2} ਹੈ।"],
  [/^But (.+) makes the original denominator 0, so that candidate must be rejected\.$/, "परंतु {1} से मूल हर 0 हो जाता है, इसलिए इस संभावित मान को अस्वीकार करना होगा।", "ਪਰ {1} ਨਾਲ ਮੂਲ ਹਰ 0 ਹੋ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਸ ਸੰਭਾਵਿਤ ਮਾਨ ਨੂੰ ਰੱਦ ਕਰਨਾ ਪਵੇਗਾ।"],
  [/^Therefore the equation has no solution\.$/, "अतः समीकरण का कोई हल नहीं है।", "ਇਸ ਲਈ ਸਮੀਕਰਨ ਦਾ ਕੋਈ ਹੱਲ ਨਹੀਂ ਹੈ।"],
  [/^The denominator first gives (.+)\.$/, "हर से पहले {1} मिलता है।", "ਹਰ ਤੋਂ ਪਹਿਲਾਂ {1} ਮਿਲਦਾ ਹੈ।"],
  [/^Move (.+) to the right: (.+)\.$/, "{1} को दाएँ पक्ष में ले जाने पर: {2}।", "{1} ਨੂੰ ਸੱਜੇ ਪਾਸੇ ਲਿਜਾਣ ਉੱਤੇ: {2}।"],
  [/^Invert both nonzero sides to get (.+), hence (.+)\.$/, "दोनों शून्येतर पक्षों का व्युत्क्रम लेने पर {1} मिलता है, अतः {2}।", "ਦੋਵੇਂ ਗ਼ੈਰ-ਸਿਫ਼ਰ ਪਾਸਿਆਂ ਦਾ ਉਲਟ ਲੈਣ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ {2}।"],
  [/^Since (.+) is not excluded, it is valid\.$/, "चूँकि {1} वर्जित नहीं है, यह मान्य है।", "ਕਿਉਂਕਿ {1} ਵਰਜਿਤ ਨਹੀਂ ਹੈ, ਇਹ ਜਾਇਜ਼ ਹੈ।"],
  [/^The left side is the same non-zero factor divided by itself, so it equals 1 whenever (.+)\.$/, "बायाँ पक्ष एक ही शून्येतर गुणनखंड को उसी से भाग देने पर बनता है, इसलिए जब भी {1}, वह 1 के बराबर है।", "ਖੱਬਾ ਪਾਸਾ ਇੱਕੋ ਗ਼ੈਰ-ਸਿਫ਼ਰ ਗੁਣਨਖੰਡ ਨੂੰ ਉਸੇ ਨਾਲ ਭਾਗ ਦੇਣ ਤੋਂ ਬਣਦਾ ਹੈ, ਇਸ ਲਈ ਜਦੋਂ ਵੀ {1}, ਉਹ 1 ਦੇ ਬਰਾਬਰ ਹੈ।"],
  [/^The right side also equals 1 whenever (.+)\.$/, "दायाँ पक्ष भी जब भी {1}, 1 के बराबर होता है।", "ਸੱਜਾ ਪਾਸਾ ਵੀ ਜਦੋਂ ਵੀ {1}, 1 ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ।"],
  [/^Thus both sides are equal for every real x in the original domain, but (.+) are excluded because a denominator becomes 0\.$/, "इस प्रकार मूल प्रांत के प्रत्येक वास्तविक x के लिए दोनों पक्ष बराबर हैं, परंतु {1} वर्जित हैं क्योंकि हर 0 हो जाता है।", "ਇਸ ਤਰ੍ਹਾਂ ਮੂਲ ਪ੍ਰਾਂਤ ਦੇ ਹਰ ਵਾਸਤਵਿਕ x ਲਈ ਦੋਵੇਂ ਪਾਸੇ ਬਰਾਬਰ ਹਨ, ਪਰ {1} ਵਰਜਿਤ ਹਨ ਕਿਉਂਕਿ ਹਰ 0 ਹੋ ਜਾਂਦਾ ਹੈ।"],
  [/^Therefore the solution set is all real x except (.+)\.$/, "अतः हल-समुच्चय {1} को छोड़कर सभी वास्तविक x है।", "ਇਸ ਲਈ ਹੱਲ-ਸਮੂਹ {1} ਨੂੰ ਛੱਡ ਕੇ ਸਾਰੇ ਵਾਸਤਵਿਕ x ਹੈ।"],
  [/^The denominator is (.+), and a rational expression is defined only when its denominator is non-zero\.$/, "हर {1} है, और परिमेय व्यंजक तभी परिभाषित होता है जब उसका हर शून्येतर हो।", "ਹਰ {1} ਹੈ, ਅਤੇ ਪਰਿਮੇਯ ਵਿਅੰਜਕ ਤਦ ਹੀ ਪਰਿਭਾਸ਼ਿਤ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਉਸ ਦਾ ਹਰ ਗ਼ੈਰ-ਸਿਫ਼ਰ ਹੋਵੇ।"],
  [/^Substitute (x = .+): the denominator becomes (.+)\.$/, "{1} रखने पर हर {2} हो जाता है।", "{1} ਰੱਖਣ ਉੱਤੇ ਹਰ {2} ਹੋ ਜਾਂਦਾ ਹੈ।"],
  [/^Because the denominator becomes 0, division is not defined at this value\.$/, "चूँकि हर 0 हो जाता है, इस मान पर भाग परिभाषित नहीं है।", "ਕਿਉਂਕਿ ਹਰ 0 ਹੋ ਜਾਂਦਾ ਹੈ, ਇਸ ਮਾਨ ਉੱਤੇ ਭਾਗ ਪਰਿਭਾਸ਼ਿਤ ਨਹੀਂ ਹੈ।"],
  [/^Because (.+) is non-zero, the denominator is valid and the expression has a defined value\.$/, "चूँकि {1} शून्येतर है, हर मान्य है और व्यंजक का मान परिभाषित है।", "ਕਿਉਂਕਿ {1} ਗ਼ੈਰ-ਸਿਫ਼ਰ ਹੈ, ਹਰ ਜਾਇਜ਼ ਹੈ ਅਤੇ ਵਿਅੰਜਕ ਦਾ ਮਾਨ ਪਰਿਭਾਸ਼ਿਤ ਹੈ।"],
  [/^Therefore the answer is No\.$/, "अतः उत्तर “नहीं” है।", "ਇਸ ਲਈ ਉੱਤਰ “ਨਹੀਂ” ਹੈ।"],
  [/^Therefore the answer is Yes\.$/, "अतः उत्तर “हाँ” है।", "ਇਸ ਲਈ ਉੱਤਰ “ਹਾਂ” ਹੈ।"],

  // ---- QL-032 (two quadratics, compare x and y)
  [/^Equation (I|II) gives (.+)\.$/, "समीकरण {1} से {2} मिलता है।", "ਸਮੀਕਰਨ {1} ਤੋਂ {2} ਮਿਲਦਾ ਹੈ।"],
  [/^The smallest possible x is (.+) and the largest possible y is (.+)\.$/, "x का सबसे छोटा संभव मान {1} है और y का सबसे बड़ा संभव मान {2} है।", "x ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਸੰਭਵ ਮਾਨ {1} ਹੈ ਅਤੇ y ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸੰਭਵ ਮਾਨ {2} ਹੈ।"],
  [/^The largest possible x is (.+) and the smallest possible y is (.+)\.$/, "x का सबसे बड़ा संभव मान {1} है और y का सबसे छोटा संभव मान {2} है।", "x ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸੰਭਵ ਮਾਨ {1} ਹੈ ਅਤੇ y ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਸੰਭਵ ਮਾਨ {2} ਹੈ।"],
  [/^Since the smallest x is still greater, (.+)\.$/, "चूँकि x का सबसे छोटा मान भी बड़ा है, {1}।", "ਕਿਉਂਕਿ x ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਮਾਨ ਵੀ ਵੱਡਾ ਹੈ, {1}।"],
  [/^Since the largest x is still smaller, (.+)\.$/, "चूँकि x का सबसे बड़ा मान भी छोटा है, {1}।", "ਕਿਉਂਕਿ x ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਮਾਨ ਵੀ ਛੋਟਾ ਹੈ, {1}।"],
  [/^They are equal at the boundary and x is otherwise larger, so (.+)\.$/, "सीमा पर दोनों बराबर हैं और अन्यथा x बड़ा है, इसलिए {1}।", "ਸੀਮਾ ਉੱਤੇ ਦੋਵੇਂ ਬਰਾਬਰ ਹਨ ਅਤੇ ਬਾਕੀ ਥਾਂ x ਵੱਡਾ ਹੈ, ਇਸ ਲਈ {1}।"],
  [/^They are equal at the boundary and x is otherwise smaller, so (.+)\.$/, "सीमा पर दोनों बराबर हैं और अन्यथा x छोटा है, इसलिए {1}।", "ਸੀਮਾ ਉੱਤੇ ਦੋਵੇਂ ਬਰਾਬਰ ਹਨ ਅਤੇ ਬਾਕੀ ਥਾਂ x ਛੋਟਾ ਹੈ, ਇਸ ਲਈ {1}।"],
  [/^Each quadratic has only one admissible value because its two roots coincide\.$/, "प्रत्येक द्विघात समीकरण का केवल एक स्वीकार्य मान है क्योंकि उसके दोनों मूल संपाती हैं।", "ਹਰ ਦੋ-ਘਾਤੀ ਸਮੀਕਰਨ ਦਾ ਸਿਰਫ਼ ਇੱਕ ਸਵੀਕਾਰਯੋਗ ਮਾਨ ਹੈ ਕਿਉਂਕਿ ਉਸ ਦੇ ਦੋਵੇਂ ਮੂਲ ਇੱਕੋ ਹਨ।"],
  [/^The only possible value of x is therefore the same as the only possible value of y\.$/, "इसलिए x का एकमात्र संभव मान y के एकमात्र संभव मान के बराबर है।", "ਇਸ ਲਈ x ਦਾ ਇੱਕੋ-ਇੱਕ ਸੰਭਵ ਮਾਨ y ਦੇ ਇੱਕੋ-ਇੱਕ ਸੰਭਵ ਮਾਨ ਦੇ ਬਰਾਬਰ ਹੈ।"],
  [/^One admissible pair gives (.+), while another gives (.+)\.$/, "एक स्वीकार्य युग्म से {1} मिलता है, जबकि दूसरे से {2} मिलता है।", "ਇੱਕ ਸਵੀਕਾਰਯੋਗ ਜੋੜੇ ਤੋਂ {1} ਮਿਲਦਾ ਹੈ, ਜਦਕਿ ਦੂਜੇ ਤੋਂ {2} ਮਿਲਦਾ ਹੈ।"],
  [/^Hence no single relation holds for all cases, so the relation cannot be established\.$/, "अतः सभी स्थितियों में कोई एक संबंध सत्य नहीं है, इसलिए संबंध स्थापित नहीं किया जा सकता।", "ਇਸ ਲਈ ਸਾਰੀਆਂ ਸਥਿਤੀਆਂ ਵਿੱਚ ਕੋਈ ਇੱਕ ਸੰਬੰਧ ਸਹੀ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਸੰਬੰਧ ਸਥਾਪਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।"],

  // ---- QL-037 / QL-038 (absolute value)
  [/^Absolute value is distance from zero, so the equation or inequality is converted into the corresponding distance branches or interval\.$/, "निरपेक्ष मान शून्य से दूरी है, इसलिए समीकरण या असमानता को संगत दूरी-शाखाओं या अंतराल में बदला जाता है।", "ਨਿਰਪੇਖ ਮਾਨ ਸਿਫ਼ਰ ਤੋਂ ਦੂਰੀ ਹੈ, ਇਸ ਲਈ ਸਮੀਕਰਨ ਜਾਂ ਅਸਮਾਨਤਾ ਨੂੰ ਸੰਬੰਧਿਤ ਦੂਰੀ-ਸ਼ਾਖ਼ਾਵਾਂ ਜਾਂ ਅੰਤਰਾਲ ਵਿੱਚ ਬਦਲਿਆ ਜਾਂਦਾ ਹੈ।"],
  [/^The expression inside the absolute value can be (.+) or (.+)\.$/, "निरपेक्ष मान के अंदर का व्यंजक {1} या {2} हो सकता है।", "ਨਿਰਪੇਖ ਮਾਨ ਦੇ ਅੰਦਰਲਾ ਵਿਅੰਜਕ {1} ਜਾਂ {2} ਹੋ ਸਕਦਾ ਹੈ।"],
  [/^Thus (.+?) gives (.+?), while (.+?) gives (.+)\.$/, "इस प्रकार {1} से {2} मिलता है, जबकि {3} से {4} मिलता है।", "ਇਸ ਤਰ੍ਹਾਂ {1} ਤੋਂ {2} ਮਿਲਦਾ ਹੈ, ਜਦਕਿ {3} ਤੋਂ {4} ਮਿਲਦਾ ਹੈ।"],
  [/^Use two branches\.$/, "दो शाखाओं का प्रयोग करें।", "ਦੋ ਸ਼ਾਖ਼ਾਵਾਂ ਵਰਤੋ।"],
  [/^From (.+), we get (.+), so (.+)\.$/, "{1} से हमें {2} मिलता है, अतः {3}।", "{1} ਤੋਂ ਸਾਨੂੰ {2} ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ {3}।"],
  [/^An absolute value is zero only when its inside expression is zero\.$/, "निरपेक्ष मान तभी शून्य होता है जब उसके अंदर का व्यंजक शून्य हो।", "ਨਿਰਪੇਖ ਮਾਨ ਤਦ ਹੀ ਸਿਫ਼ਰ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਉਸ ਦੇ ਅੰਦਰਲਾ ਵਿਅੰਜਕ ਸਿਫ਼ਰ ਹੋਵੇ।"],
  [/^So (.+), hence (.+)\.$/, "इसलिए {1}, अतः {2}।", "ਇਸ ਲਈ {1}, ਇਸ ਕਰਕੇ {2}।"],
  [/^The left side is (.+)\.$/, "बायाँ पक्ष {1} है।", "ਖੱਬਾ ਪਾਸਾ {1} ਹੈ।"],
  [/^An absolute value is always at least 0\.$/, "निरपेक्ष मान सदैव कम से कम 0 होता है।", "ਨਿਰਪੇਖ ਮਾਨ ਹਮੇਸ਼ਾ ਘੱਟੋ-ਘੱਟ 0 ਹੁੰਦਾ ਹੈ।"],
  [/^Here the right side is (.+), which is negative\.$/, "यहाँ दायाँ पक्ष {1} है, जो ऋणात्मक है।", "ਇੱਥੇ ਸੱਜਾ ਪਾਸਾ {1} ਹੈ, ਜੋ ਰਿਣਾਤਮਕ ਹੈ।"],
  [/^Even if (.+), the left side would be 0, not (.+); for every other x the absolute value is positive\.$/, "यदि {1} भी हो, तो बायाँ पक्ष 0 होगा, {2} नहीं; x के हर अन्य मान के लिए निरपेक्ष मान धनात्मक है।", "ਜੇ {1} ਵੀ ਹੋਵੇ, ਤਾਂ ਖੱਬਾ ਪਾਸਾ 0 ਹੋਵੇਗਾ, {2} ਨਹੀਂ; x ਦੇ ਹਰ ਹੋਰ ਮਾਨ ਲਈ ਨਿਰਪੇਖ ਮਾਨ ਧਨਾਤਮਕ ਹੈ।"],
  [/^Therefore the equation has no real solution\.$/, "अतः समीकरण का कोई वास्तविक हल नहीं है।", "ਇਸ ਲਈ ਸਮੀਕਰਨ ਦਾ ਕੋਈ ਵਾਸਤਵਿਕ ਹੱਲ ਨਹੀਂ ਹੈ।"],
  [/^The two absolute values are the distances from x to (.+) and (.+)\.$/, "दोनों निरपेक्ष मान x से {1} और {2} तक की दूरियाँ हैं।", "ਦੋਵੇਂ ਨਿਰਪੇਖ ਮਾਨ x ਤੋਂ {1} ਅਤੇ {2} ਤੱਕ ਦੀਆਂ ਦੂਰੀਆਂ ਹਨ।"],
  [/^An equally distant point lies at their midpoint: (.+)\.$/, "समान दूरी वाला बिंदु उनके मध्य-बिंदु पर होता है: {1}।", "ਬਰਾਬਰ ਦੂਰੀ ਵਾਲਾ ਬਿੰਦੂ ਉਨ੍ਹਾਂ ਦੇ ਮੱਧ-ਬਿੰਦੂ ਉੱਤੇ ਹੁੰਦਾ ਹੈ: {1}।"],
  [/^Being at most (.+) means the inside expression must stay between (.+) and (.+)\.$/, "{1} से अधिक न होने का अर्थ है कि अंदर का व्यंजक {2} और {3} के बीच रहे।", "{1} ਤੋਂ ਵੱਧ ਨਾ ਹੋਣ ਦਾ ਅਰਥ ਹੈ ਕਿ ਅੰਦਰਲਾ ਵਿਅੰਜਕ {2} ਅਤੇ {3} ਦੇ ਵਿਚਕਾਰ ਰਹੇ।"],
  [/^Being less than (.+) means the inside expression must stay between (.+) and (.+)\.$/, "{1} से कम होने का अर्थ है कि अंदर का व्यंजक {2} और {3} के बीच रहे।", "{1} ਤੋਂ ਘੱਟ ਹੋਣ ਦਾ ਅਰਥ ਹੈ ਕਿ ਅੰਦਰਲਾ ਵਿਅੰਜਕ {2} ਅਤੇ {3} ਦੇ ਵਿਚਕਾਰ ਰਹੇ।"],
  [/^Solve (.+)\.$/, "{1} को हल कीजिए।", "{1} ਨੂੰ ਹੱਲ ਕਰੋ।"],
  [/^Solving this compound inequality for x gives (.+)\.$/, "x के लिए इस संयुक्त असमानता को हल करने पर {1} मिलता है।", "x ਲਈ ਇਸ ਸੰਯੁਕਤ ਅਸਮਾਨਤਾ ਨੂੰ ਹੱਲ ਕਰਨ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ।"],
  [/^The absolute value is at least (.+) when the inside expression lies beyond either boundary: (.+)\.$/, "निरपेक्ष मान कम से कम {1} तब होता है जब अंदर का व्यंजक किसी भी सीमा के बाहर हो: {2}।", "ਨਿਰਪੇਖ ਮਾਨ ਘੱਟੋ-ਘੱਟ {1} ਤਦ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਅੰਦਰਲਾ ਵਿਅੰਜਕ ਕਿਸੇ ਵੀ ਸੀਮਾ ਤੋਂ ਬਾਹਰ ਹੋਵੇ: {2}।"],
  [/^The absolute value is greater than (.+) when the inside expression lies beyond either boundary: (.+)\.$/, "निरपेक्ष मान {1} से बड़ा तब होता है जब अंदर का व्यंजक किसी भी सीमा के बाहर हो: {2}।", "ਨਿਰਪੇਖ ਮਾਨ {1} ਤੋਂ ਵੱਡਾ ਤਦ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਅੰਦਰਲਾ ਵਿਅੰਜਕ ਕਿਸੇ ਵੀ ਸੀਮਾ ਤੋਂ ਬਾਹਰ ਹੋਵੇ: {2}।"],
  [/^Solving both linear branches and taking their union gives (.+)\.$/, "दोनों रैखिक शाखाओं को हल करके उनका संघ लेने पर {1} मिलता है।", "ਦੋਵੇਂ ਰੇਖਿਕ ਸ਼ਾਖ਼ਾਵਾਂ ਨੂੰ ਹੱਲ ਕਰ ਕੇ ਉਨ੍ਹਾਂ ਦਾ ਸੰਘ ਲੈਣ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ।"],
  [/^The expression is (.+), and every absolute value is non-negative\.$/, "व्यंजक {1} है, और प्रत्येक निरपेक्ष मान अऋणात्मक होता है।", "ਵਿਅੰਜਕ {1} ਹੈ, ਅਤੇ ਹਰ ਨਿਰਪੇਖ ਮਾਨ ਅਣ-ਰਿਣਾਤਮਕ ਹੁੰਦਾ ਹੈ।"],
  [/^The inside becomes 0 at (.+), so the absolute value is exactly 0 there\.$/, "{1} पर अंदर का व्यंजक 0 हो जाता है, इसलिए वहाँ निरपेक्ष मान ठीक 0 है।", "{1} ਉੱਤੇ ਅੰਦਰਲਾ ਵਿਅੰਜਕ 0 ਹੋ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਉੱਥੇ ਨਿਰਪੇਖ ਮਾਨ ਠੀਕ 0 ਹੈ।"],
  [/^Because the inequality allows equality \((.+)\), that value is included; at every other real x the absolute value is positive\.$/, "चूँकि असमानता में समता की अनुमति है ({1}), वह मान शामिल है; x के हर अन्य वास्तविक मान पर निरपेक्ष मान धनात्मक है।", "ਕਿਉਂਕਿ ਅਸਮਾਨਤਾ ਵਿੱਚ ਬਰਾਬਰੀ ਦੀ ਇਜਾਜ਼ਤ ਹੈ ({1}), ਉਹ ਮਾਨ ਸ਼ਾਮਲ ਹੈ; x ਦੇ ਹਰ ਹੋਰ ਵਾਸਤਵਿਕ ਮਾਨ ਉੱਤੇ ਨਿਰਪੇਖ ਮਾਨ ਧਨਾਤਮਕ ਹੈ।"],
  [/^Hence every real x satisfies the inequality, giving all real numbers\.$/, "अतः प्रत्येक वास्तविक x असमानता को संतुष्ट करता है, अर्थात् सभी वास्तविक संख्याएँ।", "ਇਸ ਲਈ ਹਰ ਵਾਸਤਵਿਕ x ਅਸਮਾਨਤਾ ਨੂੰ ਸੰਤੁਸ਼ਟ ਕਰਦਾ ਹੈ, ਯਾਨੀ ਸਾਰੀਆਂ ਵਾਸਤਵਿਕ ਸੰਖਿਆਵਾਂ।"],
  [/^For (.+), the absolute value must be non-zero\.$/, "{1} के लिए निरपेक्ष मान शून्येतर होना चाहिए।", "{1} ਲਈ ਨਿਰਪੇਖ ਮਾਨ ਗ਼ੈਰ-ਸਿਫ਼ਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।"],
  [/^It becomes 0 only when the inside expression is 0: (.+)\.$/, "यह केवल तभी 0 होता है जब अंदर का व्यंजक 0 हो: {1}।", "ਇਹ ਸਿਰਫ਼ ਤਦ ਹੀ 0 ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਅੰਦਰਲਾ ਵਿਅੰਜਕ 0 ਹੋਵੇ: {1}।"],
  [/^Solving this linear equation gives (.+)\.$/, "इस रैखिक समीकरण को हल करने पर {1} मिलता है।", "ਇਸ ਰੇਖਿਕ ਸਮੀਕਰਨ ਨੂੰ ਹੱਲ ਕਰਨ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ।"],
  [/^So every real value except (.+) satisfies the strict inequality\.$/, "इसलिए {1} को छोड़कर प्रत्येक वास्तविक मान कठोर असमानता को संतुष्ट करता है।", "ਇਸ ਲਈ {1} ਨੂੰ ਛੱਡ ਕੇ ਹਰ ਵਾਸਤਵਿਕ ਮਾਨ ਸਖ਼ਤ ਅਸਮਾਨਤਾ ਨੂੰ ਸੰਤੁਸ਼ਟ ਕਰਦਾ ਹੈ।"],
  [/^Therefore the solution is (.+)\.$/, "अतः हल {1} है।", "ਇਸ ਲਈ ਹੱਲ {1} ਹੈ।"],
  [/^First convert the absolute-value inequality into its bounded interval\.$/, "पहले निरपेक्ष-मान असमानता को उसके परिबद्ध अंतराल में बदलें।", "ਪਹਿਲਾਂ ਨਿਰਪੇਖ-ਮਾਨ ਅਸਮਾਨਤਾ ਨੂੰ ਉਸ ਦੇ ਸੀਮਤ ਅੰਤਰਾਲ ਵਿੱਚ ਬਦਲੋ।"],
  [/^This gives (.+)\.$/, "इससे {1} मिलता है।", "ਇਸ ਤੋਂ {1} ਮਿਲਦਾ ਹੈ।"],
  [/^Counting only the integers contained in that exact interval gives (.+)\.$/, "उस सटीक अंतराल में आने वाले पूर्णांकों को गिनने पर {1} मिलता है।", "ਉਸ ਸਟੀਕ ਅੰਤਰਾਲ ਵਿੱਚ ਆਉਣ ਵਾਲੇ ਪੂਰਨ-ਅੰਕਾਂ ਨੂੰ ਗਿਣਨ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ।"],

  // ---- QL-039 (quantity comparison)
  [/^Substitute (x = .+) in both quantities\.$/, "दोनों राशियों में {1} रखिए।", "ਦੋਵੇਂ ਰਾਸ਼ੀਆਂ ਵਿੱਚ {1} ਰੱਖੋ।"],
  [/^Quantity I becomes (.+) and Quantity II becomes (.+)\.$/, "राशि I का मान {1} और राशि II का मान {2} हो जाता है।", "ਰਾਸ਼ੀ I ਦਾ ਮਾਨ {1} ਅਤੇ ਰਾਸ਼ੀ II ਦਾ ਮਾਨ {2} ਹੋ ਜਾਂਦਾ ਹੈ।"],
  [/^Therefore Quantity (I|II) ([<>=]) Quantity (I|II)\.$/, "अतः राशि {1} {2} राशि {3}।", "ਇਸ ਲਈ ਰਾਸ਼ੀ {1} {2} ਰਾਸ਼ੀ {3}।"],
  [/^Check the extreme allowed values instead of testing only one pair\.$/, "केवल एक युग्म की जाँच करने के बजाय अनुमत चरम मानों की जाँच कीजिए।", "ਸਿਰਫ਼ ਇੱਕ ਜੋੜੇ ਦੀ ਜਾਂਚ ਕਰਨ ਦੀ ਥਾਂ ਮਨਜ਼ੂਰ ਅਤਿ ਮਾਨਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।"],
  [/^The smallest possible Quantity I is (.+), while the largest possible Quantity II is (.+)\.$/, "राशि I का सबसे छोटा संभव मान {1} है, जबकि राशि II का सबसे बड़ा संभव मान {2} है।", "ਰਾਸ਼ੀ I ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਸੰਭਵ ਮਾਨ {1} ਹੈ, ਜਦਕਿ ਰਾਸ਼ੀ II ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸੰਭਵ ਮਾਨ {2} ਹੈ।"],
  [/^The smallest possible Quantity II is (.+), while the largest possible Quantity I is (.+)\.$/, "राशि II का सबसे छोटा संभव मान {1} है, जबकि राशि I का सबसे बड़ा संभव मान {2} है।", "ਰਾਸ਼ੀ II ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਸੰਭਵ ਮਾਨ {1} ਹੈ, ਜਦਕਿ ਰਾਸ਼ੀ I ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸੰਭਵ ਮਾਨ {2} ਹੈ।"],
  [/^The largest possible Quantity II is (.+), while the smallest possible Quantity I is (.+)\.$/, "राशि II का सबसे बड़ा संभव मान {1} है, जबकि राशि I का सबसे छोटा संभव मान {2} है।", "ਰਾਸ਼ੀ II ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸੰਭਵ ਮਾਨ {1} ਹੈ, ਜਦਕਿ ਰਾਸ਼ੀ I ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਸੰਭਵ ਮਾਨ {2} ਹੈ।"],
  [/^The largest possible Quantity I is (.+), while the smallest possible Quantity II is (.+)\.$/, "राशि I का सबसे बड़ा संभव मान {1} है, जबकि राशि II का सबसे छोटा संभव मान {2} है।", "ਰਾਸ਼ੀ I ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸੰਭਵ ਮਾਨ {1} ਹੈ, ਜਦਕਿ ਰਾਸ਼ੀ II ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਸੰਭਵ ਮਾਨ {2} ਹੈ।"],
  [/^Since (.+), the same comparison holds for every admissible pairing\.$/, "चूँकि {1}, वही तुलना प्रत्येक स्वीकार्य युग्मन के लिए सत्य है।", "ਕਿਉਂਕਿ {1}, ਉਹੀ ਤੁਲਨਾ ਹਰ ਸਵੀਕਾਰਯੋਗ ਜੋੜ-ਮੇਲ ਲਈ ਸਹੀ ਹੈ।"],
  [/^Use two valid pairings to test whether one fixed relation always holds\.$/, "यह जाँचने के लिए कि क्या कोई एक निश्चित संबंध सदैव सत्य है, दो मान्य युग्मन लीजिए।", "ਇਹ ਜਾਂਚਣ ਲਈ ਕਿ ਕੀ ਕੋਈ ਇੱਕ ਨਿਸ਼ਚਿਤ ਸੰਬੰਧ ਹਮੇਸ਼ਾ ਸਹੀ ਹੈ, ਦੋ ਜਾਇਜ਼ ਜੋੜ-ਮੇਲ ਲਵੋ।"],
  [/^Taking Quantity I = (.+) and Quantity II = (.+) gives Quantity I ([<>=]) Quantity II\.$/, "राशि I = {1} और राशि II = {2} लेने पर राशि I {3} राशि II मिलता है।", "ਰਾਸ਼ੀ I = {1} ਅਤੇ ਰਾਸ਼ੀ II = {2} ਲੈਣ ਉੱਤੇ ਰਾਸ਼ੀ I {3} ਰਾਸ਼ੀ II ਮਿਲਦਾ ਹੈ।"],
  [/^Because different admissible cases give different relations, the relationship cannot be determined\.$/, "चूँकि भिन्न-भिन्न स्वीकार्य स्थितियाँ भिन्न संबंध देती हैं, संबंध निर्धारित नहीं किया जा सकता।", "ਕਿਉਂਕਿ ਵੱਖ-ਵੱਖ ਸਵੀਕਾਰਯੋਗ ਸਥਿਤੀਆਂ ਵੱਖ-ਵੱਖ ਸੰਬੰਧ ਦਿੰਦੀਆਂ ਹਨ, ਸੰਬੰਧ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।"],

  // ---- QL-040 (data sufficiency)
  [/^Statement (I|II) \((.+)\) gives (.+) after solving the linear equation\.$/, "कथन {1} ({2}) रैखिक समीकरण को हल करने पर {3} देता है।", "ਕਥਨ {1} ({2}) ਰੇਖਿਕ ਸਮੀਕਰਨ ਨੂੰ ਹੱਲ ਕਰਨ ਉੱਤੇ {3} ਦਿੰਦਾ ਹੈ।"],
  [/^Because the non-zero coefficient leaves only this single value of x, the statement is sufficient by itself\.$/, "चूँकि शून्येतर गुणांक के कारण x का केवल यही एक मान बचता है, यह कथन अकेले पर्याप्त है।", "ਕਿਉਂਕਿ ਗ਼ੈਰ-ਸਿਫ਼ਰ ਗੁਣਾਂਕ ਕਾਰਨ x ਦਾ ਸਿਰਫ਼ ਇਹੀ ਇੱਕ ਮਾਨ ਬਚਦਾ ਹੈ, ਇਹ ਕਥਨ ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ।"],
  [/^Statement (I|II) \((.+)\) is an inequality\.$/, "कथन {1} ({2}) एक असमानता है।", "ਕਥਨ {1} ({2}) ਇੱਕ ਅਸਮਾਨਤਾ ਹੈ।"],
  [/^It restricts x to one side of a boundary but still allows many possible x-values, so the statement does not determine one unique value of x\.$/, "यह x को सीमा के एक ओर सीमित करती है, फिर भी x के अनेक संभव मान रह जाते हैं, इसलिए यह कथन x का एक अद्वितीय मान निर्धारित नहीं करता।", "ਇਹ x ਨੂੰ ਸੀਮਾ ਦੇ ਇੱਕ ਪਾਸੇ ਤੱਕ ਸੀਮਤ ਕਰਦੀ ਹੈ, ਫਿਰ ਵੀ x ਦੇ ਕਈ ਸੰਭਵ ਮਾਨ ਰਹਿ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਇਹ ਕਥਨ x ਦਾ ਇੱਕ ਵਿਲੱਖਣ ਮਾਨ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕਰਦਾ।"],
  [/^Therefore, Statement (I|II) alone is sufficient\.$/, "अतः केवल कथन {1} पर्याप्त है।", "ਇਸ ਲਈ ਕੇਵਲ ਕਥਨ {1} ਕਾਫ਼ੀ ਹੈ।"],
  [/^Therefore, either statement alone is sufficient\.$/, "अतः कोई भी एक कथन अकेले पर्याप्त है।", "ਇਸ ਲਈ ਕੋਈ ਵੀ ਇੱਕ ਕਥਨ ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ।"],
  [/^Statement (I|II) \((.+)\) is one equation in x and y, so x is not fixed by Statement (I|II) alone\.$/, "कथन {1} ({2}) x और y में एक समीकरण है, इसलिए केवल कथन {3} से x निश्चित नहीं होता।", "ਕਥਨ {1} ({2}) x ਅਤੇ y ਵਿੱਚ ਇੱਕ ਸਮੀਕਰਨ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਕਥਨ {3} ਤੋਂ x ਨਿਸ਼ਚਿਤ ਨਹੀਂ ਹੁੰਦਾ।"],
  [/^Statement (I|II) \((.+)\) is also one equation in two unknowns, so Statement (I|II) alone is insufficient\.$/, "कथन {1} ({2}) भी दो अज्ञात राशियों में एक समीकरण है, इसलिए केवल कथन {3} पर्याप्त नहीं है।", "ਕਥਨ {1} ({2}) ਵੀ ਦੋ ਅਗਿਆਤ ਰਾਸ਼ੀਆਂ ਵਿੱਚ ਇੱਕ ਸਮੀਕਰਨ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਕਥਨ {3} ਕਾਫ਼ੀ ਨਹੀਂ ਹੈ।"],
  [/^Using both independent equations together gives (.+)\.$/, "दोनों स्वतंत्र समीकरणों को साथ लेने पर {1} मिलता है।", "ਦੋਵੇਂ ਸੁਤੰਤਰ ਸਮੀਕਰਨਾਂ ਨੂੰ ਇਕੱਠੇ ਲੈਣ ਉੱਤੇ {1} ਮਿਲਦਾ ਹੈ।"],
  [/^Thus x is uniquely determined only when both statements are used together\.$/, "इस प्रकार x तभी अद्वितीय रूप से निर्धारित होता है जब दोनों कथनों का साथ प्रयोग किया जाए।", "ਇਸ ਤਰ੍ਹਾਂ x ਤਦ ਹੀ ਵਿਲੱਖਣ ਰੂਪ ਵਿੱਚ ਨਿਰਧਾਰਤ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਦੋਵੇਂ ਕਥਨ ਇਕੱਠੇ ਵਰਤੇ ਜਾਣ।"],
  [/^Therefore both statements together are sufficient, but neither alone is sufficient\.$/, "अतः दोनों कथन मिलकर पर्याप्त हैं, पर कोई भी अकेला पर्याप्त नहीं है।", "ਇਸ ਲਈ ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ ਕਾਫ਼ੀ ਹਨ, ਪਰ ਕੋਈ ਵੀ ਇਕੱਲਾ ਕਾਫ਼ੀ ਨਹੀਂ ਹੈ।"],
  [/^Statement II is (.+), and every coefficient and the constant are (.+) times those in Statement I\.$/, "कथन II {1} है, और प्रत्येक गुणांक तथा अचर पद कथन I के संगत पदों का {2} गुना है।", "ਕਥਨ II {1} ਹੈ, ਅਤੇ ਹਰ ਗੁਣਾਂਕ ਅਤੇ ਸਥਿਰ ਪਦ ਕਥਨ I ਦੇ ਸੰਗਤ ਪਦਾਂ ਦਾ {2} ਗੁਣਾ ਹੈ।"],
  [/^Statement (I|II) is (.+)\.$/, "कथन {1} {2} है।", "ਕਥਨ {1} {2} ਹੈ।"],
  [/^So both statements represent the same line, not two independent equations\.$/, "इसलिए दोनों कथन एक ही रेखा को निरूपित करते हैं, दो स्वतंत्र समीकरणों को नहीं।", "ਇਸ ਲਈ ਦੋਵੇਂ ਕਥਨ ਇੱਕੋ ਰੇਖਾ ਨੂੰ ਦਰਸਾਉਂਦੇ ਹਨ, ਦੋ ਸੁਤੰਤਰ ਸਮੀਕਰਨਾਂ ਨੂੰ ਨਹੀਂ।"],
  [/^Infinitely many (.+) pairs remain possible, so x is not unique\.$/, "अनंत रूप से अनेक {1} युग्म संभव रहते हैं, इसलिए x अद्वितीय नहीं है।", "ਅਨੰਤ ਤੌਰ ਉੱਤੇ ਕਈ {1} ਜੋੜੇ ਸੰਭਵ ਰਹਿੰਦੇ ਹਨ, ਇਸ ਲਈ x ਵਿਲੱਖਣ ਨਹੀਂ ਹੈ।"],
  [/^Therefore, even both statements together are not sufficient\.$/, "अतः दोनों कथन मिलकर भी पर्याप्त नहीं हैं।", "ਇਸ ਲਈ ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ ਵੀ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ।"],
];

// Math-only sentences that need no fixed frame: "Therefore x = 3 or 7.", "Hence x = y.", "Thus (x - 1/x)³ = ...".
const GENERIC: readonly Rule[] = [
  [/^Therefore (.+)\.$/, "अतः {1}।", "ਇਸ ਲਈ {1}।"],
  [/^Hence (.+)\.$/, "अतः {1}।", "ਇਸ ਲਈ {1}।"],
  [/^Thus (.+)\.$/, "इस प्रकार {1}।", "ਇਸ ਤਰ੍ਹਾਂ {1}।"],
  [/^Use (.+)\.$/, "प्रयोग करें: {1}।", "ਵਰਤੋ: {1}।"],
  [/^Here (.+), so (.+)\.$/, "यहाँ {1}, इसलिए {2}।", "ਇੱਥੇ {1}, ਇਸ ਲਈ {2}।"],
];

function fill(template: string, groups: string[], locale: AlgReviewLocale): string {
  return template.replace(/\{(\d)\}/g, (_, n) => mathWords(groups[Number(n)] ?? "", locale));
}

function translateSentence(sentence: string, locale: AlgReviewLocale): string | null {
  const hi = locale === "hi-IN";
  for (const [rx, hiText, paText] of RULES) {
    const m = sentence.match(rx);
    if (m) return fill(hi ? hiText : paText, m as unknown as string[], locale);
  }
  for (const [rx, hiText, paText] of GENERIC) {
    const m = sentence.match(rx);
    if (m && m.slice(1).every(MATH_ONLY)) return fill(hi ? hiText : paText, m as unknown as string[], locale);
  }
  return null;
}

/** Translates every sentence of an English explanation line that has a rule; other sentences are left untouched. */
export function localizeAlgExplanationLineV5(text: string, locale: AlgReviewLocale): string {
  return text
    .split(/(?<=[.:?])\s+(?=[A-Z])/)
    .map((sentence) => translateSentence(sentence, locale) ?? sentence)
    .join(" ");
}
