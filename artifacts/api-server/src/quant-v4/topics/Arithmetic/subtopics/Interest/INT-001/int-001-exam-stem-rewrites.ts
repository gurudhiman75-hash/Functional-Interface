/**
 * Exam-paper wording for Interest stems that the frozen generators phrase like
 * instruction cards ("Apply the following rates successively:", "Find only the
 * interest earned, not the final amount."), get a Hindi or Punjabi gender wrong,
 * or leave the unknown rate as a bare "?".
 *
 * Presentation only, like the rest of the learner-text polish: no number, option
 * or answer changes, so saved seeds replay to the same question. Rules are keyed
 * by QL id so a phrase that reads well in one question type is never touched in
 * another. A rule that does not match leaves the stem as it was.
 */
import type { InterestPolishLanguage } from "./int-001-learner-text-polish";

type Rule = readonly [RegExp, string];
type PerLanguage = Readonly<Partial<Record<InterestPolishLanguage, readonly Rule[]>>>;

/** The unknown rate in a list of rates: "8%, ?, 10%" reads "8%, x%, 10%". */
const UNKNOWN_RATE: Rule = [/(^|[\s,])\?(?=[,.\s।])/u, "$1x%"];

/** मूल्य and ਮੁੱਲ are masculine: "मूल्य कितनी होगी" is a slip for "मूल्य कितना होगा". */
const GENDER: PerLanguage = {
  hi: [[/मूल्य कितनी होगी/gu, "मूल्य कितना होगा"]],
  pa: [[/ਮੁੱਲ ਕਿੰਨੀ ਹੋਵੇਗੀ/gu, "ਮੁੱਲ ਕਿੰਨਾ ਹੋਵੇਗਾ"]],
};

const BY_QL: Readonly<Record<string, PerLanguage>> = {
  // Final value after a different rise each year.
  "INT-QL-086": {
    en: [
      [/Apply the following annual appreciation rates successively:/u, "Its value rises by"],
      [/Apply the following annual compound-interest rates successively:/u, "The rates of interest, compounded annually, are"],
      [/Apply the following annual growth rates successively:/u, "It grows by"],
    ],
  },
  // Compound interest only.
  "INT-QL-087": {
    en: [[/Find only the interest earned, not the final amount\./u, "Find the compound interest earned."]],
    hi: [[/केवल अर्जित ब्याज ज्ञात कीजिए, अंतिम राशि नहीं।/u, "कुल चक्रवृद्धि ब्याज ज्ञात कीजिए।"]],
    pa: [[/ਕੇਵਲ ਕਮਾਇਆ ਵਿਆਜ ਪਤਾ ਕਰੋ, ਅੰਤਿਮ ਰਕਮ ਨਹੀਂ।/u, "ਕੁੱਲ ਮਿਸ਼ਰਤ ਵਿਆਜ ਪਤਾ ਕਰੋ।"]],
  },
  // Original value from the final one: "एक संपत्ति का मूल्य पर … लागू करने के बाद मान" puts the noun in the wrong place.
  "INT-QL-088": {
    hi: [
      [/^एक संपत्ति का मूल्य पर (.+?) लागू करने के बाद मान /u, "$1 लागू होने के बाद एक संपत्ति का मूल्य "],
      [/परिवर्तन से पहले का प्रारंभिक मूल्य/u, "प्रारंभिक मूल्य"],
    ],
    pa: [
      [/^ਇੱਕ ਸੰਪਤੀ ਦਾ ਮੁੱਲ ['’]ਤੇ (.+?) ਲਾਗੂ ਕਰਨ ਤੋਂ ਬਾਅਦ ਮੁੱਲ /u, "$1 ਲਾਗੂ ਹੋਣ ਤੋਂ ਬਾਅਦ ਇੱਕ ਸੰਪਤੀ ਦਾ ਮੁੱਲ "],
      [/ਬਦਲਾਅ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਸ਼ੁਰੂਆਤੀ ਮੁੱਲ/u, "ਸ਼ੁਰੂਆਤੀ ਮੁੱਲ"],
    ],
  },
  "INT-QL-089": { en: [UNKNOWN_RATE], hi: [UNKNOWN_RATE], pa: [UNKNOWN_RATE] },
  // Whole years until a value first crosses a level.
  "INT-QL-093": {
    en: [
      [/In which first complete year will its value be at most (₹[\d,]+)\?/u, "After how many complete years will its value first be $1 or less?"],
      [/Find the first complete year in which it reaches or exceeds ([\d,]+)\.?$/u, "After how many complete years will it first reach $1 or more?"],
    ],
    hi: [[/पहली बार किस पूरे वर्ष में (मूल्य|जनसंख्या) /u, "कितने पूरे वर्षों बाद $1 पहली बार "]],
    pa: [[/ਪਹਿਲੀ ਵਾਰ ਕਿਹੜੇ ਪੂਰੇ ਸਾਲ ਵਿੱਚ (ਮੁੱਲ|ਆਬਾਦੀ) /u, "ਕਿੰਨੇ ਪੂਰੇ ਸਾਲਾਂ ਬਾਅਦ $1 ਪਹਿਲੀ ਵਾਰ "]],
  },
  // Borrow at simple interest, lend at compound interest: plain exam wording in place of "interest-method spread".
  "INT-QL-134": {
    en: [
      [/^A trader finances an investment by borrowing P at ([\d.]+%) simple interest\. The same P earns compound interest at ([\d.]+%), compounded (annually|half-yearly)\. Over (\d+ years?), the interest-method spread produces a gain of (₹[\d,.]+)\. Find P\.$/u,
        "A trader borrows a sum at $1 p.a. simple interest and invests it at $2 p.a. compound interest, compounded $3. After $4, the trader gains $5. Find the sum."],
      [/^The same principal is borrowed at ([\d.]+%) simple interest and invested at a nominal ([\d.]+%) compound rate compounded (annually|half-yearly)\. After (\d+ years?), the difference between the lending maturity amount and the borrowing amount is (₹[\d,.]+)\. Determine the principal\.$/u,
        "A sum is borrowed at $1 p.a. simple interest and invested at $2 p.a. compound interest, compounded $3. After $4, the amount received is $5 more than the amount owed. Find the sum."],
    ],
  },
};

export function rewriteExamStem(stem: string, language: InterestPolishLanguage, qlId?: string): string {
  const rules = [...(GENDER[language] ?? []), ...((qlId && BY_QL[qlId]?.[language]) || [])];
  return rules.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), stem);
}
