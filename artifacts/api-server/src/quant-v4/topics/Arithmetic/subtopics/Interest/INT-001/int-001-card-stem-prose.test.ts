import test from "node:test";
import assert from "node:assert/strict";
import { cardStemToProse } from "./int-001-card-stem-prose";
import { fixEnglishArticles } from "./int-001-learner-text-polish";
import { generateInt001ChapterAdminQuestionStudioBatch } from "./int-001-chapter-question-studio-admin-adapter-v1";

/** "Principal: ₹1,250; Annual rate: 8%;" or "Repayment ledger:" — a data card instead of a question. */
const CARD = /(?:^|[.।?]\s|\n)[^.।\n:;]{1,80}: [^;\n]+;|(?:^|\n)\d+: ₹|(?:^|\n)\?: ₹|ledger:|लेखा:|ਲੇਖਾ:|rate schedule is:/u;
const CARD_QLS = [
  "023", "024", "053", "054", "055", "056", "057", "058", "059", "060", "061", "062", "063", "064", "065",
  "069", "071", "075", "076", "078", "081", "082", "083", "084", "085", "097", "100", "101", "103", "104",
  "105", "106", "116", "117", "118", "119", "120", "121", "122", "123", "124",
].map((n) => `INT-QL-${n}`);

test("a card stem becomes one plain question with the same numbers", () => {
  assert.equal(
    cardStemToProse("Study the investment details.\n\nPrincipal: ₹3,072; Annual rate: 12.5%; Time: 2 years.\n\nFind the missing maturity amount.", "en", "INT-QL-053"),
    "Find the amount on ₹3,072 at 12.5% per annum for 2 years, compounded annually.",
  );
  assert.equal(
    cardStemToProse("ब्याज हर वर्ष चक्रवृद्धि होता है। वर्ष: 1; शेष राशि: ₹6,300; वार्षिक दर: 5%।\n\nएक वर्ष पहले की शेष राशि कितनी थी?", "hi", "INT-QL-062"),
    "1 वर्ष के अंत में शेष राशि ₹6,300 है। वार्षिक दर 5% है और ब्याज हर वर्ष मूलधन में जोड़ दिया जाता है। इससे एक वर्ष पहले की शेष राशि कितनी थी?",
  );
  assert.equal(
    cardStemToProse("ਵਾਪਸੀ ਲੇਖਾ: ਸ਼ੁਰੂਆਤੀ ₹2,100; ਦਰ 10% ਪ੍ਰਤੀ ਸਾਲ; ਪਹਿਲੀ ਅਦਾਇਗੀ ₹1,089; ਆਖਰੀ ਬਕਾਇਆ ₹0। ਆਖਰੀ ਸਮਾਇਕ ਅਦਾਇਗੀ ਪਤਾ ਕਰੋ।", "pa", "INT-QL-119"),
    "₹2,100 ਦਾ ਕਰਜ਼ਾ 10% ਪ੍ਰਤੀ ਸਾਲ ਤੇ ਹੈ ਅਤੇ ਹਰ ਸਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ਅਦਾਇਗੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਪਹਿਲੀ ਅਦਾਇਗੀ ₹1,089 ਦੀ ਹੈ ਅਤੇ ਇੱਕ ਆਖਰੀ ਅਦਾਇਗੀ ਨਾਲ ਕਰਜ਼ਾ ਪੂਰਾ ਚੁਕ ਜਾਂਦਾ ਹੈ। ਆਖਰੀ ਅਦਾਇਗੀ ਪਤਾ ਕਰੋ।",
  );
});

test("a stem that is not a card, or a question type without a rewrite, is left alone", () => {
  const prose = "₹3,200 is invested at 25% compound interest per annum. What will it amount to after 3 years?";
  assert.equal(cardStemToProse(prose, "en", "INT-QL-053"), prose);
  const card = "Principal: ₹1,000; Rate: 5%; Time: 2 years.";
  assert.equal(cardStemToProse(card, "en", "INT-QL-001"), card);
  assert.equal(cardStemToProse(card, "en"), card);
});

test("English articles agree with the noun that follows", () => {
  assert.equal(fixEnglishArticles("A investment of ₹100 and an balance of ₹50 on a outstanding loan."), "An investment of ₹100 and a balance of ₹50 on an outstanding loan.");
  assert.equal(fixEnglishArticles("A sum and an amount."), "A sum and an amount.");
});

test("no learner sees a data card in any language", async () => {
  for (const qlId of CARD_QLS) {
    for (const language of ["en", "hi", "pa"] as const) {
      for (let s = 1; s <= 24; s += 1) {
        const q = (await generateInt001ChapterAdminQuestionStudioBatch({ qlId, language, seed: `c${s}`, count: 1 })).questions[0] as any;
        assert.ok(!CARD.test(q.stem), `${qlId} ${language} c${s}: ${q.stem}`);
        assert.equal(q.options[q.correctIndex], q.answer);
      }
    }
  }
});
