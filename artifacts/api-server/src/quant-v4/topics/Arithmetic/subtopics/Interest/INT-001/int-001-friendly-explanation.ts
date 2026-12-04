/**
 * Plain-language pass for Interest explanations (English, Hindi, Punjabi).
 *
 * The calculation lines coming out of the frozen generators are correct but read
 * like machine output: stiff labels ("Substitute the actual values"), jargon
 * ("calculated value", "factor", "amortize", q and B_k), and no sentence that says
 * what is going on. This pass only rewrites wording. It never touches a number, an
 * option or the answer, so saved seeds still replay to the same question.
 */
import { unwrapPlainMathTokens } from "./int-001-learner-text-polish";

export type FriendlyLanguage = "en" | "hi" | "pa";
type Rule = readonly [RegExp, string];

const FORMULA_ONLY = /^\s*\$\$[^$]+\$\$\s*$/u;
const FORMULA_LABEL: Record<FriendlyLanguage, RegExp> = {
  en: /^Formula:/u,
  hi: /^सूत्र:/u,
  pa: /^ਸੂਤਰ:/u,
};
const SKIP_LINE = /^(?:\$\$\\text\{Net interest percentage\}|Independent interval reconstruction|Use the weighted rate-time total|Convert the amount into \d+% \+ net interest|Add \d+% to the net interest percentage)/u;
const ANSWER_LABEL = /^(?:Answer|Final answer|उत्तर|अंतिम उत्तर|ਉੱਤਰ|ਅੰਤਿਮ ਜਵਾਬ)\s*:/iu;
const BARE_ANSWER_LABEL: Record<FriendlyLanguage, string> = { en: "Answer: ", hi: "उत्तर: ", pa: "ਉੱਤਰ: " };

/** One plain sentence that says what the working below is doing. */
const INTRO: Partial<Record<string, Record<FriendlyLanguage, string>>> = {
  "INT-CP-001": {
    en: "Simple interest stays the same every year, because it is always worked out on the original sum.",
    hi: "साधारण ब्याज हर वर्ष समान रहता है, क्योंकि यह हमेशा मूलधन पर ही निकाला जाता है।",
    pa: "ਸਧਾਰਣ ਵਿਆਜ ਹਰ ਸਾਲ ਇੱਕੋ ਜਿੰਨਾ ਰਹਿੰਦਾ ਹੈ, ਕਿਉਂਕਿ ਇਹ ਹਮੇਸ਼ਾ ਮੂਲਧਨ ਉੱਤੇ ਹੀ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ।",
  },
  "INT-CP-002": {
    en: "Simple interest is always on the original sum. Work out each part separately, then add or subtract.",
    hi: "साधारण ब्याज हमेशा मूलधन पर लगता है। हर हिस्से का ब्याज अलग-अलग निकालें, फिर जोड़ें या घटाएँ।",
    pa: "ਸਧਾਰਣ ਵਿਆਜ ਹਮੇਸ਼ਾ ਮੂਲਧਨ ਉੱਤੇ ਲੱਗਦਾ ਹੈ। ਹਰ ਹਿੱਸੇ ਦਾ ਵਿਆਜ ਵੱਖ-ਵੱਖ ਕੱਢੋ, ਫਿਰ ਜੋੜੋ ਜਾਂ ਘਟਾਓ।",
  },
  "INT-CP-004": {
    en: "In compound interest, each period's interest is added to the sum, so the next period earns interest on a bigger sum.",
    hi: "चक्रवृद्धि ब्याज में हर अवधि का ब्याज राशि में जुड़ जाता है, इसलिए अगली अवधि में ब्याज बड़ी राशि पर लगता है।",
    pa: "ਮਿਸ਼ਰਤ ਵਿਆਜ ਵਿੱਚ ਹਰ ਮਿਆਦ ਦਾ ਵਿਆਜ ਰਕਮ ਵਿੱਚ ਜੁੜ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਅਗਲੀ ਮਿਆਦ ਵਿੱਚ ਵਿਆਜ ਵੱਡੀ ਰਕਮ ਉੱਤੇ ਲੱਗਦਾ ਹੈ।",
  },
  "INT-CP-005": {
    en: "The percentage is different each year, so apply the years one after another: each year's result is the next year's starting value.",
    hi: "हर वर्ष प्रतिशत अलग है, इसलिए वर्षों को एक के बाद एक लें: हर वर्ष का परिणाम अगले वर्ष की शुरुआती राशि बन जाता है।",
    pa: "ਹਰ ਸਾਲ ਪ੍ਰਤੀਸ਼ਤ ਵੱਖਰੀ ਹੈ, ਇਸ ਲਈ ਸਾਲਾਂ ਨੂੰ ਇੱਕ ਤੋਂ ਬਾਅਦ ਇੱਕ ਲਓ: ਹਰ ਸਾਲ ਦਾ ਨਤੀਜਾ ਅਗਲੇ ਸਾਲ ਦੀ ਸ਼ੁਰੂਆਤੀ ਰਕਮ ਬਣ ਜਾਂਦਾ ਹੈ।",
  },
};

const RULES: Record<FriendlyLanguage, readonly Rule[]> = {
  en: [
    // Stiff step labels.
    [/^Write the known values:\s*/u, "Given: "],
    [/^Use the formula:\s*/u, "Formula: "],
    [/^Substitute the actual values:\s*/u, "Put in the numbers: "],
    [/^Complete the arithmetic:\s*/u, "Calculate: "],
    // Instalment and balance jargon (CP-008).
    [/^Each payment is made after that period's interest is added, so the same payment must amortize the balance through the end-of-period recurrence\.?$/u,
      "Each year, interest is added first and then the instalment is paid."],
    [/^The periodic rate is ([\d.]+)%, so \$q=1\+r=[^$]*?=([\d.]+)\$\.?$/u,
      "Each year $1% interest is added, so ₹1 owed becomes ₹$2."],
    [/^With periodic rate ([\d.]+)%, \$q=1\+r=([\d.]+)\$\.?$/u,
      "At $1% a year, ₹1 becomes ₹$2 after one year."],
    [/^For end-of-period payments, \$B_k=B_\{k-1\}q-X\$\. Setting the balance after payment (\d+) equal to zero gives \$X=[^$]*\$\.?$/u,
      "After payment $1 the balance must be exactly zero. This gives: instalment = loan × (growth over all years) ÷ (sum of the yearly growths)."],
    [/^Here \$q\^n=([\d.]+)\$ and \$1\+q\+\\cdots\+q\^\{n-1\}=([\d.]+)\$\.\s*/u,
      "Here the loan grows to $1 times over all the years, and the yearly growths add up to $2. "],
    [/^For an end-of-period equal-payment schedule, \$P=X\(1\+q\+\\cdots\+q\^\{n-1\}\)\/q\^n\$\.?$/u,
      "The opening balance equals what all the payments are worth today (a payment made later is worth less today)."],
    [/^The geometric sum is ([\d.]+) and \$q\^n=([\d.]+)\$\.\s*/u,
      "The yearly growths add up to $1, and the sum grows to $2 times over all the years. "],
    [/^With one common rate, factor R from the ledger and divide by the weighted sum of principal × time\.?$/u,
      "With one common rate, R = (total interest × 100) ÷ (sum of principal × time for all the parts)."],
    [/linked by one fixed factor/u, "linked by one fixed relation"],
    [/The factor is (.+)$/u, "The bracket works out to $1"],
    [/^The recurrence is \$B_k=B_\{k-1\}\(1\+r\)-X\$, with \$r=([^$]*)\$ and payment (.+)$/u,
      "Each year the balance becomes (old balance) × (1 + r) − payment, with r = $1 and payment $2"],
    [/^Using \$B_k=B_\{k-1\}\(1\+r\)-X\$ for those regular payments leaves/u,
      "Adding each year's interest and subtracting each regular payment leaves"],
    [/^The correct recurrence is \$B_k=\(B_\{k-1\}-X\)\(1\+r\)\$, not the end-of-period recurrence\.?$/u,
      "Here the payment comes first and interest is added afterwards: new balance = (old balance − payment) × (1 + r)."],
    [/^Solving \$B_n=0\$ gives \$X=Pq\^\{n-1\}\/\(1\+q\+\\cdots\+q\^\{n-1\}\)\$, where \$q=([\d.]+)\$ and the geometric sum is ([\d.]+)\.?\s*/u,
      "Making the last balance zero gives: payment = loan × (growth until the last payment) ÷ (sum of the yearly growths). Here ₹1 grows to ₹$1 each year and the yearly growths add up to $2. "],
    [/^The rate is an inverse variable\. Use the exact repayment recurrence and find the periodic rate that makes the final balance exactly zero\.?$/u,
      "The rate is not given. Find the yearly rate at which the balance becomes exactly zero after the last payment."],
    [/^For a trial rate \$r\$, the balance follows \$B_k=B_\{k-1\}\(1\+r\)-X\$\.?$/u,
      "Try a rate r: each year the balance becomes (old balance) × (1 + r) − payment."],
    [/^With \$q=1\+r=([\d.]+)\$, the recurrence is \$F_k=F_\{k-1\}q\+D\$\.?$/u,
      "Each year ₹1 becomes ₹$1, so each year the fund becomes (old fund) × $1 + deposit."],
    [/^One final period of interest is then added: multiply by \$q=1\+r=([\d.]+)\$\.?$/u,
      "One last period of interest is then added: multiply by $1 (that is, 1 + r)."],
    // "Factor" wording for growth of ₹1 (CP-007, CP-009, CP-010).
    [/\b(Scheme [AB]) calculated value:\s*/gu, "$1: ₹1 grows to "],
    [/\b(Scheme [AB]) factor is\s*/gu, "$1: ₹1 grows to "],
    [/\bhas factor\b/gu, "makes ₹1 grow to"],
    [/\bthe target factor\b/gu, "the required value"],
    [/the inverse ratio of the overall growth factors/gu, "the opposite of the ratio in which ₹1 grows under the two schemes"],
    [/calculated value per period = ([^;]+)/u, "Every period, ₹1 grows to ₹$1"],
    [/calculated value = ([^;.]+)/u, "each year ₹1 grows to ₹$1"],
    [/\bcalculated value\b/gu, "value"],
    // Compound-interest wording (CP-004).
    [/rate per compounding period/gu, "rate for one period"],
    [/number of compounding periods/gu, "number of periods"],
    [/\bTail interest\b/gu, "Interest for the last months"],
  ],
  hi: [
    [/^दिए गए मान लिखें:\s*/u, "दिया है: "],
    [/^सूत्र लिखें:\s*/u, "सूत्र: "],
    [/^सूत्र में वास्तविक मान रखें:\s*/u, "मान रखने पर: "],
    [/^गणना को चरणों में पूरा करें:\s*/u, "हल करने पर: "],
    [/^गणना:\s*(?=\$P[=_])/u, "दिया है: "],
    [/^गणना:\s*/u, ""],
    // CP-008
    [/^हर किस्त उस अवधि का ब्याज जुड़ने के बाद दी जाती है।.*$/u, "हर वर्ष पहले ब्याज जुड़ता है, फिर किस्त दी जाती है।"],
    [/^आवधिक दर ([\d.]+)% है, इसलिए \$q=1\+r=[^$]*?=([\d.]+)\$।?$/u,
      "हर वर्ष $1% ब्याज जुड़ता है, इसलिए ₹1 बढ़कर ₹$2 हो जाता है।"],
    [/^अवधि-अंत भुगतान के लिए \$B_k=.*$/u,
      "अंतिम किस्त के बाद बकाया ठीक शून्य होना चाहिए। इससे: किस्त = ऋण × (पूरी अवधि में ₹1 की बढ़त) ÷ (हर वर्ष की बढ़त का योग)।"],
    [/^यहाँ \$q\^n=([\d.]+)\$ और \$1\+q\+\\cdots\+q\^\{n-1\}=([\d.]+)\$।\s*/u,
      "यहाँ पूरी अवधि में ₹1 बढ़कर ₹$1 हो जाता है और हर वर्ष की बढ़त का योग $2 है। "],
    [/^आवधिक दर ([\d.]+)% होने पर \$q=1\+r=([\d.]+)\$।?$/u, "हर वर्ष $1% ब्याज पर ₹1 बढ़कर ₹$2 हो जाता है।"],
    [/^बराबर अवधि-अंत भुगतान के लिए \$P=X\(1\+q\+\\cdots\+q\^\{n-1\}\)\/q\^n\$।?$/u,
      "शुरुआती राशि = सभी भुगतानों का आज का मूल्य (बाद में मिलने वाला भुगतान आज कम मूल्य का होता है)।"],
    [/^ज्यामितीय योग और \$q\^n=([\d.]+)\$ रखने पर/u, "हर वर्ष की बढ़त का योग और पूरी अवधि की बढ़त $1 रखने पर"],
    [/पुनरावृत्ति \$B_k=B_\{k-1\}\(1\+r\)-X\$ है, जहाँ/u, "हर वर्ष बकाया = (पुराना बकाया) × (1 + r) − भुगतान होता है, जहाँ"],
    [/इन नियमित भुगतानों के लिए \$B_k=B_\{k-1\}\(1\+r\)-X\$ लगाने पर/u, "हर वर्ष ब्याज जोड़कर और नियमित भुगतान घटाने पर"],
    [/^सही पुनरावृत्ति \$B_k=\(B_\{k-1\}-X\)\(1\+r\)\$ है, न कि अवधि-अंत भुगतान वाली पुनरावृत्ति।$/u,
      "सही संबंध: नया बकाया = (पुराना बकाया − भुगतान) × (1 + r), क्योंकि भुगतान पहले होता है।"],
    [/^\$B_n=0\$ हल करने पर \$X=Pq\^\{n-1\}\/\(1\+q\+\\cdots\+q\^\{n-1\}\)\$ मिलता है, जहाँ \$q=([\d.]+)\$।?/u,
      "अंतिम बकाया शून्य रखने पर: भुगतान = ऋण × (अंतिम भुगतान तक की बढ़त) ÷ (हर वर्ष की बढ़त का योग)। यहाँ ₹1 हर वर्ष बढ़कर ₹$1 हो जाता है।"],
    [/\$q=1\+r=([\d.]+)\$ से गुणा करते हैं/u, "$1 से गुणा करते हैं"],
    [/इस नियमित भुगतान के लिए \$B_k=B_\{k-1\}\(1\+r\)-X\$ लगाने पर/u, "ब्याज जोड़कर और नियमित भुगतान घटाने पर"],
    [/^किसी परीक्षण दर \$r\$ पर बकाया \$B_k=B_\{k-1\}\(1\+r\)-X\$ से बदलता है।$/u,
      "कोई दर r मानकर चलें: हर वर्ष बकाया = (पुराना बकाया) × (1 + r) − भुगतान।"],
    [/^\$q=1\+r=([\d.]+)\$ के साथ पुनरावृत्ति \$F_k=F_\{k-1\}q\+D\$ है।$/u,
      "हर वर्ष ₹1 बढ़कर ₹$1 हो जाता है, इसलिए हर वर्ष कोष = (पुराना कोष) × $1 + जमा राशि।"],
    // ₹1 growth wording
    [/(योजना [AB]) का प्रति ₹1 अंतिम राशि (.+?) है।/gu, "$1 में ₹1 बढ़कर $2 हो जाता है।"],
    [/1 वर्ष बाद प्रति ₹1 की राशि (.+?) है।/u, "1 वर्ष बाद ₹1 बढ़कर $1 हो जाता है।"],
    [/प्रति अवधि प्रति ₹1 अंतिम राशि = (.+)/u, "हर अवधि में ₹1 बढ़कर ₹$1 हो जाता है"],
    [/प्रति ₹1 अंतिम राशि/gu, "₹1 की अंतिम राशि"],
    [/लक्ष्य राशि/gu, "कुल राशि"],
    [/अवधि-अंत/gu, "अवधि के अंत में"],
    [/आवधिक दर/gu, "प्रति अवधि दर"],
  ],
  pa: [
    [/^ਦਿੱਤੇ ਮੁੱਲ ਲਿਖੋ:\s*/u, "ਦਿੱਤਾ ਹੈ: "],
    [/^ਸੂਤਰ ਲਿਖੋ:\s*/u, "ਸੂਤਰ: "],
    [/^ਸੂਤਰ ਵਿੱਚ ਅਸਲ ਮੁੱਲ ਰੱਖੋ:\s*/u, "ਮੁੱਲ ਰੱਖਣ ਤੇ: "],
    [/^ਗਣਨਾ ਕਦਮਾਂ ਵਿੱਚ ਪੂਰੀ ਕਰੋ:\s*/u, "ਹੱਲ ਕਰਨ ਤੇ: "],
    [/^ਗਣਨਾ:\s*(?=\$P[=_])/u, "ਦਿੱਤਾ ਹੈ: "],
    [/^ਗਣਨਾ:\s*/u, ""],
    // CP-008
    [/^ਹਰ ਕਿਸ਼ਤ ਉਸ ਮਿਆਦ ਦਾ ਵਿਆਜ ਜੁੜਨ ਤੋਂ ਬਾਅਦ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।.*$/u, "ਹਰ ਸਾਲ ਪਹਿਲਾਂ ਵਿਆਜ ਜੁੜਦਾ ਹੈ, ਫਿਰ ਕਿਸ਼ਤ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।"],
    [/^ਮਿਆਦੀ ਦਰ ([\d.]+)% ਹੈ, ਇਸ ਲਈ \$q=1\+r=[^$]*?=([\d.]+)\$।?$/u,
      "ਹਰ ਸਾਲ $1% ਵਿਆਜ ਜੁੜਦਾ ਹੈ, ਇਸ ਲਈ ₹1 ਵਧ ਕੇ ₹$2 ਹੋ ਜਾਂਦਾ ਹੈ।"],
    [/^ਮਿਆਦ-ਅੰਤ ਅਦਾਇਗੀ ਲਈ \$B_k=.*$/u,
      "ਆਖਰੀ ਕਿਸ਼ਤ ਤੋਂ ਬਾਅਦ ਬਕਾਇਆ ਠੀਕ ਸਿਫ਼ਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ਇਸ ਤੋਂ: ਕਿਸ਼ਤ = ਕਰਜ਼ਾ × (ਪੂਰੀ ਮਿਆਦ ਵਿੱਚ ₹1 ਦਾ ਵਾਧਾ) ÷ (ਹਰ ਸਾਲ ਦੇ ਵਾਧੇ ਦਾ ਜੋੜ)।"],
    [/^ਇੱਥੇ \$q\^n=([\d.]+)\$ ਅਤੇ \$1\+q\+\\cdots\+q\^\{n-1\}=([\d.]+)\$।\s*/u,
      "ਇੱਥੇ ਪੂਰੀ ਮਿਆਦ ਵਿੱਚ ₹1 ਵਧ ਕੇ ₹$1 ਹੋ ਜਾਂਦਾ ਹੈ ਅਤੇ ਹਰ ਸਾਲ ਦੇ ਵਾਧੇ ਦਾ ਜੋੜ $2 ਹੈ। "],
    [/^ਮਿਆਦੀ ਦਰ ([\d.]+)% ਹੋਣ ਤੇ \$q=1\+r=([\d.]+)\$।?$/u, "ਹਰ ਸਾਲ $1% ਵਿਆਜ ਤੇ ₹1 ਵਧ ਕੇ ₹$2 ਹੋ ਜਾਂਦਾ ਹੈ।"],
    [/^ਬਰਾਬਰ ਮਿਆਦ-ਅੰਤ ਅਦਾਇਗੀਆਂ ਲਈ \$P=X\(1\+q\+\\cdots\+q\^\{n-1\}\)\/q\^n\$।?$/u,
      "ਸ਼ੁਰੂਆਤੀ ਰਕਮ = ਸਾਰੀਆਂ ਅਦਾਇਗੀਆਂ ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ (ਬਾਅਦ ਵਿੱਚ ਮਿਲਣ ਵਾਲੀ ਅਦਾਇਗੀ ਅੱਜ ਘੱਟ ਮੁੱਲ ਦੀ ਹੁੰਦੀ ਹੈ)।"],
    [/^ਜਿਆਮਿਤੀ ਜੋੜ ਅਤੇ \$q\^n=([\d.]+)\$ ਰੱਖਣ ਤੇ/u, "ਹਰ ਸਾਲ ਦੇ ਵਾਧੇ ਦਾ ਜੋੜ ਅਤੇ ਪੂਰੀ ਮਿਆਦ ਦਾ ਵਾਧਾ $1 ਰੱਖਣ ਤੇ"],
    [/ਪੁਨਰਾਵਰਤੀ \$B_k=B_\{k-1\}\(1\+r\)-X\$ ਹੈ, ਜਿੱਥੇ/u, "ਹਰ ਸਾਲ ਬਕਾਇਆ = (ਪੁਰਾਣਾ ਬਕਾਇਆ) × (1 + r) − ਅਦਾਇਗੀ ਹੁੰਦਾ ਹੈ, ਜਿੱਥੇ"],
    [/ਇਨ੍ਹਾਂ ਨਿਯਮਿਤ ਅਦਾਇਗੀਆਂ ਲਈ \$B_k=B_\{k-1\}\(1\+r\)-X\$ ਲਗਾਉਣ ਤੇ/u, "ਹਰ ਸਾਲ ਵਿਆਜ ਜੋੜ ਕੇ ਅਤੇ ਨਿਯਮਿਤ ਅਦਾਇਗੀ ਘਟਾਉਣ ਤੇ"],
    [/^ਸਹੀ ਪੁਨਰਾਵਰਤੀ \$B_k=\(B_\{k-1\}-X\)\(1\+r\)\$ ਹੈ, ਨਾ ਕਿ ਮਿਆਦ-ਅੰਤ ਅਦਾਇਗੀ ਵਾਲੀ ਪੁਨਰਾਵਰਤੀ।$/u,
      "ਸਹੀ ਸੰਬੰਧ: ਨਵਾਂ ਬਕਾਇਆ = (ਪੁਰਾਣਾ ਬਕਾਇਆ − ਅਦਾਇਗੀ) × (1 + r), ਕਿਉਂਕਿ ਅਦਾਇਗੀ ਪਹਿਲਾਂ ਹੁੰਦੀ ਹੈ।"],
    [/^\$B_n=0\$ ਹੱਲ ਕਰਨ ਤੇ \$X=Pq\^\{n-1\}\/\(1\+q\+\\cdots\+q\^\{n-1\}\)\$ ਮਿਲਦਾ ਹੈ, ਜਿੱਥੇ \$q=([\d.]+)\$।?/u,
      "ਆਖਰੀ ਬਕਾਇਆ ਸਿਫ਼ਰ ਰੱਖਣ ਤੇ: ਅਦਾਇਗੀ = ਕਰਜ਼ਾ × (ਆਖਰੀ ਅਦਾਇਗੀ ਤੱਕ ਦਾ ਵਾਧਾ) ÷ (ਹਰ ਸਾਲ ਦੇ ਵਾਧੇ ਦਾ ਜੋੜ)। ਇੱਥੇ ₹1 ਹਰ ਸਾਲ ਵਧ ਕੇ ₹$1 ਹੋ ਜਾਂਦਾ ਹੈ।"],
    [/ਕੁੱਲ ਪ੍ਰਤੀ ₹1 ਵਿਆਜ/u, "₹1 ਉੱਤੇ ਕੁੱਲ ਵਿਆਜ"],
    [/ਦਿੱਤੇ ਸਾਲ ਦਾ ਪ੍ਰਤੀ-ਰੁਪਇਆ ਪ੍ਰਤੀ ₹1 ਵਿਆਜ/u, "ਦਿੱਤੇ ਸਾਲ ਵਿੱਚ ₹1 ਉੱਤੇ ਵਿਆਜ"],
    [/\$q=1\+r=([\d.]+)\$ ਨਾਲ ਗੁਣਾ ਕਰਦੇ ਹਾਂ/u, "$1 ਨਾਲ ਗੁਣਾ ਕਰਦੇ ਹਾਂ"],
    [/ਇਸ ਨਿਯਮਿਤ ਅਦਾਇਗੀ ਲਈ \$B_k=B_\{k-1\}\(1\+r\)-X\$ ਲਗਾਉਣ ਤੇ/u, "ਵਿਆਜ ਜੋੜ ਕੇ ਅਤੇ ਨਿਯਮਿਤ ਅਦਾਇਗੀ ਘਟਾਉਣ ਤੇ"],
    [/^ਕਿਸੇ ਪਰਖ ਦਰ \$r\$ ਤੇ ਬਕਾਇਆ \$B_k=B_\{k-1\}\(1\+r\)-X\$ ਨਾਲ ਬਦਲਦਾ ਹੈ।$/u,
      "ਕੋਈ ਦਰ r ਮੰਨ ਕੇ ਚੱਲੋ: ਹਰ ਸਾਲ ਬਕਾਇਆ = (ਪੁਰਾਣਾ ਬਕਾਇਆ) × (1 + r) − ਅਦਾਇਗੀ।"],
    [/^\$q=1\+r=([\d.]+)\$ ਨਾਲ ਪੁਨਰਾਵਰਤੀ \$F_k=F_\{k-1\}q\+D\$ ਹੈ।$/u,
      "ਹਰ ਸਾਲ ₹1 ਵਧ ਕੇ ₹$1 ਹੋ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਸਾਲ ਫੰਡ = (ਪੁਰਾਣਾ ਫੰਡ) × $1 + ਜਮ੍ਹਾਂ ਰਕਮ।"],
    // ₹1 growth wording
    [/(ਯੋਜਨਾ [AB]) ਦਾ ਪ੍ਰਤੀ ₹1 ਅੰਤਿਮ ਰਕਮ (.+?) ਹੈ।/gu, "$1 ਵਿੱਚ ₹1 ਵਧ ਕੇ $2 ਹੋ ਜਾਂਦਾ ਹੈ।"],
    [/1 ਸਾਲ ਬਾਅਦ ਪ੍ਰਤੀ ₹1 ਰਕਮ (.+?) ਹੈ।/u, "1 ਸਾਲ ਬਾਅਦ ₹1 ਵਧ ਕੇ $1 ਹੋ ਜਾਂਦਾ ਹੈ।"],
    [/ਹਰ ਮਿਆਦ ਦਾ ਪ੍ਰਤੀ ₹1 ਅੰਤਿਮ ਰਕਮ = (.+)/u, "ਹਰ ਮਿਆਦ ਵਿੱਚ ₹1 ਵਧ ਕੇ ₹$1 ਹੋ ਜਾਂਦਾ ਹੈ"],
    [/ਪ੍ਰਤੀ ₹1 ਅੰਤਿਮ ਰਕਮ/gu, "₹1 ਦੀ ਅੰਤਿਮ ਰਕਮ"],
    [/ਨਿਸ਼ਾਨਾ ਰਕਮ/gu, "ਕੁੱਲ ਰਕਮ"],
    [/ਮਿਆਦ-ਅੰਤ/gu, "ਮਿਆਦ ਦੇ ਅੰਤ ਤੇ"],
    [/ਮਿਆਦੀ ਦਰ/gu, "ਪ੍ਰਤੀ ਮਿਆਦ ਦਰ"],
  ],
};

/** \frac{198375}{2} -> 99187.5 : a computed amount should look like an amount. */
function simpleFractionsToDecimals(line: string): string {
  return line.replace(/\\frac\{(\d{4,})\}\{(\d{1,2})\}/gu, (match, n: string, d: string) => {
    const value = Number(n) / Number(d);
    return Number.isFinite(value) && Math.abs(value * 100 - Math.round(value * 100)) < 1e-9 ? String(value) : match;
  });
}

function rewriteLine(line: string, language: FriendlyLanguage): string {
  let out = simpleFractionsToDecimals(unwrapPlainMathTokens(line));
  for (const [pattern, replacement] of RULES[language]) out = out.replace(pattern, replacement);
  return out.trim();
}

export function friendlyInterestExplanation(
  lines: readonly string[],
  context: Readonly<{ checkpointId: string; language: FriendlyLanguage; answer: string }>,
): readonly string[] {
  const { checkpointId, language } = context;
  const answer = context.answer.trim();
  let out = lines.map((line) => rewriteLine(line, language)).filter((line) => line.length > 0);
  if (!out.length) return lines;

  // A heading formula that is repeated as "Formula: ..." a moment later is noise.
  if (FORMULA_ONLY.test(out[0]!) && out.slice(1).some((line) => FORMULA_LABEL[language].test(line))) {
    out = out.slice(1);
  }
  // Side-calculations and cross-checks that a learner does not need to reach the answer.
  out = out.filter((line) => !SKIP_LINE.test(line));

  // Dropping a shortcut line must not drop the only line that states the answer.
  if (answer && !out.some((line) => line.includes(answer))) out = [...out, `${BARE_ANSWER_LABEL[language]}${answer}`];

  const last = out[out.length - 1]!;
  const before = out.length > 1 ? out[out.length - 2]! : "";
  if (answer && last === answer && before.includes(answer)) {
    out = out.slice(0, -1);
  } else if (answer && last === answer) {
    out = [...out.slice(0, -1), `${BARE_ANSWER_LABEL[language]}${answer}`];
  } else if (answer && out.length > 1 && ANSWER_LABEL.test(last) && before.includes(answer)) {
    out = out.slice(0, -1);
  }

  // Say in one plain sentence what the working is doing, but only when the
  // explanation would otherwise open straight with numbers.
  const intro = INTRO[checkpointId]?.[language];
  if (intro && /[0-9०-९੦-੯]/u.test(out[0]!)) out = [intro, ...out];
  return Object.freeze(out);
}
