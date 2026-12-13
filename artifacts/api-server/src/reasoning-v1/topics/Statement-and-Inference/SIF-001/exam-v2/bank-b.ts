import type { SifV2Item } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const SIF_V2_BANK_B: readonly SifV2Item[] = [
  /* ------------------------------------------------------------ */
  /* SIF-CP007: negative and restrictive statements               */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP007-REFERENCE-BOOKS",
    cp: "SIF-CP007",
    difficulty: "EASY",
    statement: t(
      "Books in the reference section of the district library cannot be taken home by any reader; they can only be read inside the library.",
      "ज़िला पुस्तकालय के संदर्भ खंड की पुस्तकें कोई भी पाठक घर नहीं ले जा सकता; इन्हें केवल पुस्तकालय के अंदर ही पढ़ा जा सकता है।",
      "ਜ਼ਿਲ੍ਹਾ ਪੁਸਤਕਾਲੇ ਦੇ ਹਵਾਲਾ ਭਾਗ ਦੀਆਂ ਕਿਤਾਬਾਂ ਕੋਈ ਵੀ ਪਾਠਕ ਘਰ ਨਹੀਂ ਲਿਜਾ ਸਕਦਾ; ਇਹ ਸਿਰਫ਼ ਪੁਸਤਕਾਲੇ ਦੇ ਅੰਦਰ ਹੀ ਪੜ੍ਹੀਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ।",
    ),
    inferences: [
      {
        text: t(
          "No reader is allowed to take a reference book of the district library home.",
          "किसी भी पाठक को ज़िला पुस्तकालय की संदर्भ पुस्तक घर ले जाने की अनुमति नहीं है।",
          "ਕਿਸੇ ਵੀ ਪਾਠਕ ਨੂੰ ਜ਼ਿਲ੍ਹਾ ਪੁਸਤਕਾਲੇ ਦੀ ਹਵਾਲਾ ਕਿਤਾਬ ਘਰ ਲਿਜਾਣ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The statement says that no reader can take these books home; this is the same idea in other words.",
          "कथन में कहा गया है कि कोई भी पाठक ये पुस्तकें घर नहीं ले जा सकता; यह वही बात दूसरे शब्दों में है।",
          "ਕਥਨ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ ਕੋਈ ਵੀ ਪਾਠਕ ਇਹ ਕਿਤਾਬਾਂ ਘਰ ਨਹੀਂ ਲਿਜਾ ਸਕਦਾ; ਇਹ ਉਹੀ ਗੱਲ ਹੋਰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਹੈ।",
        ),
      },
      {
        text: t(
          "A reader who wants to use a reference book has to read it in the library itself.",
          "जो पाठक संदर्भ पुस्तक का उपयोग करना चाहता है, उसे वह पुस्तकालय में ही पढ़नी होगी।",
          "ਜਿਹੜਾ ਪਾਠਕ ਹਵਾਲਾ ਕਿਤਾਬ ਵਰਤਣੀ ਚਾਹੁੰਦਾ ਹੈ, ਉਸ ਨੂੰ ਉਹ ਪੁਸਤਕਾਲੇ ਵਿੱਚ ਹੀ ਪੜ੍ਹਨੀ ਪਵੇਗੀ।",
        ),
        follows: true,
        why: t(
          "The statement says these books 'can only be read inside the library'.",
          "कथन के अनुसार ये पुस्तकें 'केवल पुस्तकालय के अंदर ही' पढ़ी जा सकती हैं।",
          "ਕਥਨ ਅਨੁਸਾਰ ਇਹ ਕਿਤਾਬਾਂ 'ਸਿਰਫ਼ ਪੁਸਤਕਾਲੇ ਦੇ ਅੰਦਰ ਹੀ' ਪੜ੍ਹੀਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "No book of the district library can be taken home by a reader.",
          "ज़िला पुस्तकालय की कोई भी पुस्तक पाठक घर नहीं ले जा सकता।",
          "ਜ਼ਿਲ੍ਹਾ ਪੁਸਤਕਾਲੇ ਦੀ ਕੋਈ ਵੀ ਕਿਤਾਬ ਪਾਠਕ ਘਰ ਨਹੀਂ ਲਿਜਾ ਸਕਦਾ।",
        ),
        follows: false,
        why: t(
          "The rule is only for books of the reference section; nothing is said about the other books of the library.",
          "यह नियम केवल संदर्भ खंड की पुस्तकों के लिए है; पुस्तकालय की बाकी पुस्तकों के बारे में कुछ नहीं कहा गया है।",
          "ਇਹ ਨਿਯਮ ਸਿਰਫ਼ ਹਵਾਲਾ ਭਾਗ ਦੀਆਂ ਕਿਤਾਬਾਂ ਲਈ ਹੈ; ਪੁਸਤਕਾਲੇ ਦੀਆਂ ਬਾਕੀ ਕਿਤਾਬਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "Reference books are kept in the library because they are very costly.",
          "संदर्भ पुस्तकें पुस्तकालय में इसलिए रखी जाती हैं क्योंकि वे बहुत महँगी होती हैं।",
          "ਹਵਾਲਾ ਕਿਤਾਬਾਂ ਪੁਸਤਕਾਲੇ ਵਿੱਚ ਇਸ ਲਈ ਰੱਖੀਆਂ ਜਾਂਦੀਆਂ ਹਨ ਕਿਉਂਕਿ ਉਹ ਬਹੁਤ ਮਹਿੰਗੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement gives the rule but not the reason behind it; the cost of the books is our own guess.",
          "कथन में नियम बताया गया है, उसका कारण नहीं; पुस्तकों के महँगी होने की बात हमारा अपना अनुमान है।",
          "ਕਥਨ ਵਿੱਚ ਨਿਯਮ ਦੱਸਿਆ ਗਿਆ ਹੈ, ਉਸ ਦਾ ਕਾਰਨ ਨਹੀਂ; ਕਿਤਾਬਾਂ ਦੇ ਮਹਿੰਗੀਆਂ ਹੋਣ ਦੀ ਗੱਲ ਸਾਡਾ ਆਪਣਾ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP007-EXAM-ENTRY",
    cp: "SIF-CP007",
    difficulty: "MEDIUM",
    statement: t(
      "No candidate will be allowed to enter the examination hall after 9:45 a.m., and no candidate may leave the hall before 11 a.m.",
      "सुबह 9:45 बजे के बाद किसी भी परीक्षार्थी को परीक्षा कक्ष में प्रवेश नहीं दिया जाएगा, और कोई भी परीक्षार्थी सुबह 11 बजे से पहले कक्ष से बाहर नहीं जा सकेगा।",
      "ਸਵੇਰੇ 9:45 ਵਜੇ ਤੋਂ ਬਾਅਦ ਕਿਸੇ ਵੀ ਪ੍ਰੀਖਿਆਰਥੀ ਨੂੰ ਪ੍ਰੀਖਿਆ ਕਮਰੇ ਵਿੱਚ ਦਾਖ਼ਲ ਨਹੀਂ ਹੋਣ ਦਿੱਤਾ ਜਾਵੇਗਾ, ਅਤੇ ਕੋਈ ਵੀ ਪ੍ਰੀਖਿਆਰਥੀ ਸਵੇਰੇ 11 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ ਕਮਰੇ ਤੋਂ ਬਾਹਰ ਨਹੀਂ ਜਾ ਸਕੇਗਾ।",
    ),
    inferences: [
      {
        text: t(
          "A candidate who reaches the hall at 10 a.m. will not be allowed in.",
          "सुबह 10 बजे पहुँचने वाले परीक्षार्थी को कक्ष में प्रवेश नहीं मिलेगा।",
          "ਸਵੇਰੇ 10 ਵਜੇ ਪਹੁੰਚਣ ਵਾਲੇ ਪ੍ਰੀਖਿਆਰਥੀ ਨੂੰ ਕਮਰੇ ਵਿੱਚ ਦਾਖ਼ਲਾ ਨਹੀਂ ਮਿਲੇਗਾ।",
        ),
        follows: true,
        why: t(
          "10 a.m. is after 9:45 a.m., and the statement says no one may enter after 9:45 a.m.",
          "सुबह 10 बजे का समय 9:45 के बाद का है, और कथन के अनुसार 9:45 के बाद किसी को प्रवेश नहीं मिलेगा।",
          "ਸਵੇਰੇ 10 ਵਜੇ ਦਾ ਸਮਾਂ 9:45 ਤੋਂ ਬਾਅਦ ਦਾ ਹੈ, ਅਤੇ ਕਥਨ ਅਨੁਸਾਰ 9:45 ਤੋਂ ਬਾਅਦ ਕਿਸੇ ਨੂੰ ਦਾਖ਼ਲਾ ਨਹੀਂ ਮਿਲੇਗਾ।",
        ),
      },
      {
        text: t(
          "A candidate inside the hall cannot walk out at 10:30 a.m.",
          "कक्ष के अंदर बैठा परीक्षार्थी सुबह 10:30 बजे बाहर नहीं जा सकता।",
          "ਕਮਰੇ ਦੇ ਅੰਦਰ ਬੈਠਾ ਪ੍ਰੀਖਿਆਰਥੀ ਸਵੇਰੇ 10:30 ਵਜੇ ਬਾਹਰ ਨਹੀਂ ਜਾ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "No candidate may leave before 11 a.m., and 10:30 a.m. is before 11 a.m.",
          "11 बजे से पहले कोई भी परीक्षार्थी बाहर नहीं जा सकता, और 10:30 बजे का समय 11 बजे से पहले है।",
          "11 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਵੀ ਪ੍ਰੀਖਿਆਰਥੀ ਬਾਹਰ ਨਹੀਂ ਜਾ ਸਕਦਾ, ਅਤੇ 10:30 ਵਜੇ ਦਾ ਸਮਾਂ 11 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every candidate must stay in the hall until the examination is over.",
          "हर परीक्षार्थी को परीक्षा समाप्त होने तक कक्ष में ही रहना होगा।",
          "ਹਰ ਪ੍ਰੀਖਿਆਰਥੀ ਨੂੰ ਪ੍ਰੀਖਿਆ ਖ਼ਤਮ ਹੋਣ ਤੱਕ ਕਮਰੇ ਵਿੱਚ ਹੀ ਰਹਿਣਾ ਪਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The rule only stops candidates from leaving before 11 a.m.; it does not say when the examination ends or that they must stay till then.",
          "नियम केवल 11 बजे से पहले बाहर जाने पर रोक लगाता है; परीक्षा कब समाप्त होगी या तब तक रुकना ज़रूरी है, यह नहीं कहा गया।",
          "ਨਿਯਮ ਸਿਰਫ਼ 11 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ ਬਾਹਰ ਜਾਣ ਉੱਤੇ ਰੋਕ ਲਾਉਂਦਾ ਹੈ; ਪ੍ਰੀਖਿਆ ਕਦੋਂ ਖ਼ਤਮ ਹੋਵੇਗੀ ਜਾਂ ਉਦੋਂ ਤੱਕ ਰੁਕਣਾ ਜ਼ਰੂਰੀ ਹੈ, ਇਹ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "The examination starts at 9:45 a.m.",
          "परीक्षा सुबह 9:45 बजे शुरू होती है।",
          "ਪ੍ਰੀਖਿਆ ਸਵੇਰੇ 9:45 ਵਜੇ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "9:45 a.m. is the last time for entry; the statement does not give the starting time of the examination.",
          "9:45 बजे प्रवेश का अंतिम समय है; परीक्षा शुरू होने का समय कथन में नहीं दिया गया।",
          "9:45 ਵਜੇ ਦਾਖ਼ਲੇ ਦਾ ਆਖ਼ਰੀ ਸਮਾਂ ਹੈ; ਪ੍ਰੀਖਿਆ ਸ਼ੁਰੂ ਹੋਣ ਦਾ ਸਮਾਂ ਕਥਨ ਵਿੱਚ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP007-SWIMMING-POOL",
    cp: "SIF-CP007",
    difficulty: "MEDIUM",
    statement: t(
      "The municipal swimming pool remains closed on Mondays; on other days it is open to the public only from 6 a.m. to 9 a.m., and children below ten years may use it only with a parent.",
      "नगर निगम का तरणताल सोमवार को बंद रहता है; बाकी दिनों में यह जनता के लिए केवल सुबह 6 बजे से 9 बजे तक खुला रहता है, और दस वर्ष से कम आयु के बच्चे इसका उपयोग केवल माता या पिता के साथ ही कर सकते हैं।",
      "ਨਗਰ ਨਿਗਮ ਦਾ ਤੈਰਾਕੀ ਤਲਾਅ ਸੋਮਵਾਰ ਨੂੰ ਬੰਦ ਰਹਿੰਦਾ ਹੈ; ਬਾਕੀ ਦਿਨਾਂ ਵਿੱਚ ਇਹ ਲੋਕਾਂ ਲਈ ਸਿਰਫ਼ ਸਵੇਰੇ 6 ਵਜੇ ਤੋਂ 9 ਵਜੇ ਤੱਕ ਖੁੱਲ੍ਹਾ ਰਹਿੰਦਾ ਹੈ, ਅਤੇ ਦਸ ਸਾਲ ਤੋਂ ਘੱਟ ਉਮਰ ਦੇ ਬੱਚੇ ਇਸ ਦੀ ਵਰਤੋਂ ਸਿਰਫ਼ ਮਾਤਾ ਜਾਂ ਪਿਤਾ ਨਾਲ ਹੀ ਕਰ ਸਕਦੇ ਹਨ।",
    ),
    inferences: [
      {
        text: t(
          "A member of the public cannot use the pool at 11 a.m. on a Thursday.",
          "गुरुवार को सुबह 11 बजे कोई आम व्यक्ति तरणताल का उपयोग नहीं कर सकता।",
          "ਵੀਰਵਾਰ ਨੂੰ ਸਵੇਰੇ 11 ਵਜੇ ਕੋਈ ਆਮ ਵਿਅਕਤੀ ਤੈਰਾਕੀ ਤਲਾਅ ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਕਰ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "On days other than Monday the pool is open to the public 'only' from 6 to 9 a.m., and 11 a.m. is outside these hours.",
          "सोमवार के अलावा तरणताल जनता के लिए 'केवल' सुबह 6 से 9 बजे तक खुलता है, और 11 बजे इस समय से बाहर है।",
          "ਸੋਮਵਾਰ ਤੋਂ ਛੁੱਟ ਤਲਾਅ ਲੋਕਾਂ ਲਈ 'ਸਿਰਫ਼' ਸਵੇਰੇ 6 ਤੋਂ 9 ਵਜੇ ਤੱਕ ਖੁੱਲ੍ਹਦਾ ਹੈ, ਅਤੇ 11 ਵਜੇ ਇਸ ਸਮੇਂ ਤੋਂ ਬਾਹਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "The pool is open to the public on Saturday mornings.",
          "शनिवार की सुबह तरणताल जनता के लिए खुला रहता है।",
          "ਸ਼ਨਿੱਚਰਵਾਰ ਸਵੇਰੇ ਤੈਰਾਕੀ ਤਲਾਅ ਲੋਕਾਂ ਲਈ ਖੁੱਲ੍ਹਾ ਰਹਿੰਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The pool is closed only on Mondays; on every other day, Saturday included, it is open from 6 to 9 a.m.",
          "तरणताल केवल सोमवार को बंद रहता है; शनिवार समेत बाकी सभी दिन यह सुबह 6 से 9 बजे तक खुला रहता है।",
          "ਤਲਾਅ ਸਿਰਫ਼ ਸੋਮਵਾਰ ਨੂੰ ਬੰਦ ਰਹਿੰਦਾ ਹੈ; ਸ਼ਨਿੱਚਰਵਾਰ ਸਮੇਤ ਬਾਕੀ ਸਾਰੇ ਦਿਨ ਇਹ ਸਵੇਰੇ 6 ਤੋਂ 9 ਵਜੇ ਤੱਕ ਖੁੱਲ੍ਹਾ ਰਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Children below ten years are not allowed to use the pool at all.",
          "दस वर्ष से कम आयु के बच्चे तरणताल का उपयोग बिल्कुल नहीं कर सकते।",
          "ਦਸ ਸਾਲ ਤੋਂ ਘੱਟ ਉਮਰ ਦੇ ਬੱਚੇ ਤਲਾਅ ਦੀ ਵਰਤੋਂ ਬਿਲਕੁਲ ਨਹੀਂ ਕਰ ਸਕਦੇ।",
        ),
        follows: false,
        why: t(
          "Such children are allowed; the only restriction is that a parent must be with them.",
          "ऐसे बच्चों को अनुमति है; शर्त केवल इतनी है कि उनके साथ माता या पिता हों।",
          "ਅਜਿਹੇ ਬੱਚਿਆਂ ਨੂੰ ਇਜਾਜ਼ਤ ਹੈ; ਸ਼ਰਤ ਸਿਰਫ਼ ਇੰਨੀ ਹੈ ਕਿ ਉਨ੍ਹਾਂ ਨਾਲ ਮਾਤਾ ਜਾਂ ਪਿਤਾ ਹੋਣ।",
        ),
      },
      {
        text: t(
          "The pool is closed on Mondays for cleaning and repairs.",
          "तरणताल सोमवार को सफ़ाई और मरम्मत के लिए बंद रहता है।",
          "ਤਲਾਅ ਸੋਮਵਾਰ ਨੂੰ ਸਫ਼ਾਈ ਅਤੇ ਮੁਰੰਮਤ ਲਈ ਬੰਦ ਰਹਿੰਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement says the pool is closed on Mondays but gives no reason; cleaning is only a guess.",
          "कथन में सोमवार को बंद रहने की बात है, पर उसका कोई कारण नहीं दिया गया; सफ़ाई केवल एक अनुमान है।",
          "ਕਥਨ ਵਿੱਚ ਸੋਮਵਾਰ ਨੂੰ ਬੰਦ ਰਹਿਣ ਦੀ ਗੱਲ ਹੈ, ਪਰ ਉਸ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ; ਸਫ਼ਾਈ ਸਿਰਫ਼ ਇੱਕ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP007-BANK-LOCKER",
    cp: "SIF-CP007",
    difficulty: "HARD",
    statement: t(
      "At the Kharar branch of a cooperative bank, a locker will be given only to a customer who has a savings account at the branch, and the account must be at least one year old; senior citizens are exempt from the one-year rule. No customer can hold more than one locker.",
      "एक सहकारी बैंक की खरड़ शाखा में लॉकर केवल उसी ग्राहक को दिया जाएगा जिसका उस शाखा में बचत खाता हो, और वह खाता कम से कम एक वर्ष पुराना होना चाहिए; वरिष्ठ नागरिकों पर एक वर्ष वाला नियम लागू नहीं होता। कोई भी ग्राहक एक से अधिक लॉकर नहीं रख सकता।",
      "ਇੱਕ ਸਹਿਕਾਰੀ ਬੈਂਕ ਦੀ ਖਰੜ ਸ਼ਾਖਾ ਵਿੱਚ ਲਾਕਰ ਸਿਰਫ਼ ਉਸੇ ਗਾਹਕ ਨੂੰ ਦਿੱਤਾ ਜਾਵੇਗਾ ਜਿਸ ਦਾ ਉਸ ਸ਼ਾਖਾ ਵਿੱਚ ਬੱਚਤ ਖਾਤਾ ਹੋਵੇ, ਅਤੇ ਉਹ ਖਾਤਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਸਾਲ ਪੁਰਾਣਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ; ਬਜ਼ੁਰਗ ਨਾਗਰਿਕਾਂ ਉੱਤੇ ਇੱਕ ਸਾਲ ਵਾਲਾ ਨਿਯਮ ਲਾਗੂ ਨਹੀਂ ਹੁੰਦਾ। ਕੋਈ ਵੀ ਗਾਹਕ ਇੱਕ ਤੋਂ ਵੱਧ ਲਾਕਰ ਨਹੀਂ ਰੱਖ ਸਕਦਾ।",
    ),
    inferences: [
      {
        text: t(
          "A customer who is not a senior citizen and opened a savings account at the branch six months ago cannot get a locker there.",
          "जो ग्राहक वरिष्ठ नागरिक नहीं है और जिसने छह महीने पहले शाखा में बचत खाता खोला है, उसे वहाँ लॉकर नहीं मिल सकता।",
          "ਜਿਹੜਾ ਗਾਹਕ ਬਜ਼ੁਰਗ ਨਾਗਰਿਕ ਨਹੀਂ ਹੈ ਅਤੇ ਜਿਸ ਨੇ ਛੇ ਮਹੀਨੇ ਪਹਿਲਾਂ ਸ਼ਾਖਾ ਵਿੱਚ ਬੱਚਤ ਖਾਤਾ ਖੋਲ੍ਹਿਆ ਹੈ, ਉਸ ਨੂੰ ਉੱਥੇ ਲਾਕਰ ਨਹੀਂ ਮਿਲ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "The account must be at least one year old, and only senior citizens are freed from this rule.",
          "खाता कम से कम एक वर्ष पुराना होना चाहिए, और इस नियम से छूट केवल वरिष्ठ नागरिकों को है।",
          "ਖਾਤਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਸਾਲ ਪੁਰਾਣਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਅਤੇ ਇਸ ਨਿਯਮ ਤੋਂ ਛੋਟ ਸਿਰਫ਼ ਬਜ਼ੁਰਗ ਨਾਗਰਿਕਾਂ ਨੂੰ ਹੈ।",
        ),
      },
      {
        text: t(
          "A customer who already holds a locker at the branch cannot be given a second one.",
          "जिस ग्राहक के पास शाखा में पहले से एक लॉकर है, उसे दूसरा लॉकर नहीं दिया जा सकता।",
          "ਜਿਸ ਗਾਹਕ ਕੋਲ ਸ਼ਾਖਾ ਵਿੱਚ ਪਹਿਲਾਂ ਹੀ ਇੱਕ ਲਾਕਰ ਹੈ, ਉਸ ਨੂੰ ਦੂਜਾ ਲਾਕਰ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "The statement says no customer can hold more than one locker.",
          "कथन के अनुसार कोई भी ग्राहक एक से अधिक लॉकर नहीं रख सकता।",
          "ਕਥਨ ਅਨੁਸਾਰ ਕੋਈ ਵੀ ਗਾਹਕ ਇੱਕ ਤੋਂ ਵੱਧ ਲਾਕਰ ਨਹੀਂ ਰੱਖ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Every customer whose savings account at the branch is over a year old will get a locker.",
          "शाखा में एक वर्ष से पुराने बचत खाते वाले हर ग्राहक को लॉकर मिल जाएगा।",
          "ਸ਼ਾਖਾ ਵਿੱਚ ਇੱਕ ਸਾਲ ਤੋਂ ਪੁਰਾਣੇ ਬੱਚਤ ਖਾਤੇ ਵਾਲੇ ਹਰ ਗਾਹਕ ਨੂੰ ਲਾਕਰ ਮਿਲ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The words 'only to' make the old account a condition for a locker, not a promise of one; there may not be lockers for all.",
          "'केवल उसी को' शब्द पुराने खाते को लॉकर पाने की शर्त बनाते हैं, लॉकर मिलने का वचन नहीं; हो सकता है सबके लिए लॉकर उपलब्ध न हों।",
          "'ਸਿਰਫ਼ ਉਸੇ ਨੂੰ' ਸ਼ਬਦ ਪੁਰਾਣੇ ਖਾਤੇ ਨੂੰ ਲਾਕਰ ਲੈਣ ਦੀ ਸ਼ਰਤ ਬਣਾਉਂਦੇ ਹਨ, ਲਾਕਰ ਮਿਲਣ ਦਾ ਵਾਅਦਾ ਨਹੀਂ; ਹੋ ਸਕਦਾ ਹੈ ਸਾਰਿਆਂ ਲਈ ਲਾਕਰ ਉਪਲਬਧ ਨਾ ਹੋਣ।",
        ),
      },
      {
        text: t(
          "A senior citizen can get a locker at the branch without having a savings account there.",
          "वरिष्ठ नागरिक को शाखा में बचत खाता न होने पर भी वहाँ लॉकर मिल सकता है।",
          "ਬਜ਼ੁਰਗ ਨਾਗਰਿਕ ਨੂੰ ਸ਼ਾਖਾ ਵਿੱਚ ਬੱਚਤ ਖਾਤਾ ਨਾ ਹੋਣ ਦੇ ਬਾਵਜੂਦ ਉੱਥੇ ਲਾਕਰ ਮਿਲ ਸਕਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Senior citizens are exempt only from the one-year rule; they still need a savings account at the branch.",
          "वरिष्ठ नागरिकों को छूट केवल एक वर्ष वाले नियम से है; शाखा में बचत खाता उनके लिए भी ज़रूरी है।",
          "ਬਜ਼ੁਰਗ ਨਾਗਰਿਕਾਂ ਨੂੰ ਛੋਟ ਸਿਰਫ਼ ਇੱਕ ਸਾਲ ਵਾਲੇ ਨਿਯਮ ਤੋਂ ਹੈ; ਸ਼ਾਖਾ ਵਿੱਚ ਬੱਚਤ ਖਾਤਾ ਉਨ੍ਹਾਂ ਲਈ ਵੀ ਜ਼ਰੂਰੀ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP007-FLYOVER-TRAFFIC",
    cp: "SIF-CP007",
    difficulty: "HARD",
    statement: t(
      "Heavy goods vehicles will be allowed on the new flyover in Jalandhar only after its load test is completed; until then only cars and two-wheelers may use it, and no vehicle may stop on the flyover at any time.",
      "जालंधर में बने नए उपरिगामी पुल पर भारी मालवाहक वाहनों को उसका भार परीक्षण पूरा होने के बाद ही चलने दिया जाएगा; तब तक उस पर केवल कारें और दोपहिया वाहन चल सकेंगे, और किसी भी समय कोई वाहन पुल पर रुक नहीं सकेगा।",
      "ਜਲੰਧਰ ਵਿੱਚ ਬਣੇ ਨਵੇਂ ਉੱਪਰਲੇ ਪੁਲ ਉੱਤੇ ਭਾਰੀ ਮਾਲ-ਵਾਹਕ ਗੱਡੀਆਂ ਨੂੰ ਉਸ ਦੀ ਭਾਰ ਜਾਂਚ ਪੂਰੀ ਹੋਣ ਤੋਂ ਬਾਅਦ ਹੀ ਚੱਲਣ ਦਿੱਤਾ ਜਾਵੇਗਾ; ਉਦੋਂ ਤੱਕ ਉਸ ਉੱਤੇ ਸਿਰਫ਼ ਕਾਰਾਂ ਅਤੇ ਦੋਪਹੀਆ ਵਾਹਨ ਚੱਲ ਸਕਣਗੇ, ਅਤੇ ਕਿਸੇ ਵੀ ਸਮੇਂ ਕੋਈ ਵਾਹਨ ਪੁਲ ਉੱਤੇ ਰੁਕ ਨਹੀਂ ਸਕੇਗਾ।",
    ),
    inferences: [
      {
        text: t(
          "A truck cannot use the flyover before the load test is completed.",
          "भार परीक्षण पूरा होने से पहले कोई ट्रक उपरिगामी पुल पर नहीं चल सकता।",
          "ਭਾਰ ਜਾਂਚ ਪੂਰੀ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਟਰੱਕ ਪੁਲ ਉੱਤੇ ਨਹੀਂ ਚੱਲ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "Until the test is completed, only cars and two-wheelers may use the flyover, and a truck is neither.",
          "परीक्षण पूरा होने तक पुल पर केवल कारें और दोपहिया वाहन चल सकते हैं, और ट्रक इनमें से कोई नहीं है।",
          "ਜਾਂਚ ਪੂਰੀ ਹੋਣ ਤੱਕ ਪੁਲ ਉੱਤੇ ਸਿਰਫ਼ ਕਾਰਾਂ ਅਤੇ ਦੋਪਹੀਆ ਵਾਹਨ ਚੱਲ ਸਕਦੇ ਹਨ, ਅਤੇ ਟਰੱਕ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Before the load test, a car may run on the flyover but may not stop on it.",
          "भार परीक्षण से पहले कार उपरिगामी पुल पर चल तो सकती है, पर उस पर रुक नहीं सकती।",
          "ਭਾਰ ਜਾਂਚ ਤੋਂ ਪਹਿਲਾਂ ਕਾਰ ਪੁਲ ਉੱਤੇ ਚੱਲ ਤਾਂ ਸਕਦੀ ਹੈ, ਪਰ ਉਸ ਉੱਤੇ ਰੁਕ ਨਹੀਂ ਸਕਦੀ।",
        ),
        follows: true,
        why: t(
          "Cars are among the vehicles allowed before the test, and no vehicle may stop on the flyover at any time.",
          "परीक्षण से पहले जिन वाहनों को अनुमति है उनमें कारें शामिल हैं, और किसी भी समय कोई वाहन पुल पर रुक नहीं सकता।",
          "ਜਾਂਚ ਤੋਂ ਪਹਿਲਾਂ ਜਿਨ੍ਹਾਂ ਵਾਹਨਾਂ ਨੂੰ ਇਜਾਜ਼ਤ ਹੈ ਉਨ੍ਹਾਂ ਵਿੱਚ ਕਾਰਾਂ ਸ਼ਾਮਲ ਹਨ, ਅਤੇ ਕਿਸੇ ਵੀ ਸਮੇਂ ਕੋਈ ਵਾਹਨ ਪੁਲ ਉੱਤੇ ਰੁਕ ਨਹੀਂ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Heavy goods vehicles will start using the flyover as soon as the load test is completed.",
          "भार परीक्षण पूरा होते ही भारी मालवाहक वाहन उपरिगामी पुल पर चलने लगेंगे।",
          "ਭਾਰ ਜਾਂਚ ਪੂਰੀ ਹੁੰਦਿਆਂ ਹੀ ਭਾਰੀ ਮਾਲ-ਵਾਹਕ ਗੱਡੀਆਂ ਪੁਲ ਉੱਤੇ ਚੱਲਣ ਲੱਗ ਪੈਣਗੀਆਂ।",
        ),
        follows: false,
        why: t(
          "'Only after' means the test must come first; it does not promise that heavy vehicles will be allowed the moment the test ends, since the flyover may even fail it.",
          "'के बाद ही' का अर्थ है कि पहले परीक्षण ज़रूरी है; इससे यह पक्का नहीं होता कि परीक्षण खत्म होते ही भारी वाहनों को अनुमति मिल जाएगी, क्योंकि पुल परीक्षण में विफल भी हो सकता है।",
          "'ਤੋਂ ਬਾਅਦ ਹੀ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਪਹਿਲਾਂ ਜਾਂਚ ਜ਼ਰੂਰੀ ਹੈ; ਇਸ ਤੋਂ ਇਹ ਪੱਕਾ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ਜਾਂਚ ਖ਼ਤਮ ਹੁੰਦਿਆਂ ਹੀ ਭਾਰੀ ਵਾਹਨਾਂ ਨੂੰ ਇਜਾਜ਼ਤ ਮਿਲ ਜਾਵੇਗੀ, ਕਿਉਂਕਿ ਪੁਲ ਜਾਂਚ ਵਿੱਚ ਨਾਕਾਮ ਵੀ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Once the load test is over, cars will be allowed to stop on the flyover.",
          "भार परीक्षण पूरा होने के बाद कारों को उपरिगामी पुल पर रुकने की अनुमति मिल जाएगी।",
          "ਭਾਰ ਜਾਂਚ ਪੂਰੀ ਹੋਣ ਤੋਂ ਬਾਅਦ ਕਾਰਾਂ ਨੂੰ ਪੁਲ ਉੱਤੇ ਰੁਕਣ ਦੀ ਇਜਾਜ਼ਤ ਮਿਲ ਜਾਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The statement says no vehicle may stop on the flyover 'at any time', so this rule holds after the test too.",
          "कथन के अनुसार 'किसी भी समय' कोई वाहन पुल पर नहीं रुक सकता, इसलिए परीक्षण के बाद भी यही नियम रहेगा।",
          "ਕਥਨ ਅਨੁਸਾਰ 'ਕਿਸੇ ਵੀ ਸਮੇਂ' ਕੋਈ ਵਾਹਨ ਪੁਲ ਉੱਤੇ ਨਹੀਂ ਰੁਕ ਸਕਦਾ, ਇਸ ਲਈ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਵੀ ਇਹੀ ਨਿਯਮ ਰਹੇਗਾ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------ */
  /* SIF-CP008: multi-sentence context                            */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP008-EYE-CAMP",
    cp: "SIF-CP008",
    difficulty: "MEDIUM",
    statement: t(
      "A free eye check-up camp was held at the primary health centre in Nabha on Sunday. In all, 120 people were examined at the camp. Of them, 18 were advised to get cataract surgery at the district hospital.",
      "रविवार को नाभा के प्राथमिक स्वास्थ्य केंद्र में निःशुल्क नेत्र जाँच शिविर लगाया गया। शिविर में कुल 120 लोगों की आँखों की जाँच हुई। इनमें से 18 लोगों को ज़िला अस्पताल में मोतियाबिंद की शल्य चिकित्सा कराने की सलाह दी गई।",
      "ਐਤਵਾਰ ਨੂੰ ਨਾਭਾ ਦੇ ਮੁੱਢਲੇ ਸਿਹਤ ਕੇਂਦਰ ਵਿੱਚ ਅੱਖਾਂ ਦੀ ਮੁਫ਼ਤ ਜਾਂਚ ਦਾ ਕੈਂਪ ਲਗਾਇਆ ਗਿਆ। ਕੈਂਪ ਵਿੱਚ ਕੁੱਲ 120 ਲੋਕਾਂ ਦੀਆਂ ਅੱਖਾਂ ਦੀ ਜਾਂਚ ਹੋਈ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ 18 ਲੋਕਾਂ ਨੂੰ ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ ਵਿੱਚ ਚਿੱਟੇ ਮੋਤੀਏ ਦਾ ਅਪਰੇਸ਼ਨ ਕਰਵਾਉਣ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਗਈ।",
    ),
    inferences: [
      {
        text: t(
          "Most of the people examined at the camp were not advised cataract surgery.",
          "शिविर में जाँचे गए अधिकतर लोगों को मोतियाबिंद की शल्य चिकित्सा की सलाह नहीं दी गई।",
          "ਕੈਂਪ ਵਿੱਚ ਜਾਂਚੇ ਗਏ ਬਹੁਤੇ ਲੋਕਾਂ ਨੂੰ ਚਿੱਟੇ ਮੋਤੀਏ ਦੇ ਅਪਰੇਸ਼ਨ ਦੀ ਸਲਾਹ ਨਹੀਂ ਦਿੱਤੀ ਗਈ।",
        ),
        follows: true,
        why: t(
          "Only 18 of the 120 people examined were advised surgery, so the other 102 were not.",
          "जाँचे गए 120 लोगों में से केवल 18 को यह सलाह दी गई, यानी बाकी 102 को नहीं।",
          "ਜਾਂਚੇ ਗਏ 120 ਲੋਕਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ 18 ਨੂੰ ਇਹ ਸਲਾਹ ਦਿੱਤੀ ਗਈ, ਯਾਨੀ ਬਾਕੀ 102 ਨੂੰ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The people advised cataract surgery did not have to pay for their eye check-up.",
          "जिन लोगों को मोतियाबिंद की शल्य चिकित्सा की सलाह दी गई, उन्हें अपनी आँखों की जाँच के लिए कोई शुल्क नहीं देना पड़ा।",
          "ਜਿਨ੍ਹਾਂ ਲੋਕਾਂ ਨੂੰ ਚਿੱਟੇ ਮੋਤੀਏ ਦੇ ਅਪਰੇਸ਼ਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਗਈ, ਉਨ੍ਹਾਂ ਨੂੰ ਆਪਣੀਆਂ ਅੱਖਾਂ ਦੀ ਜਾਂਚ ਲਈ ਕੋਈ ਪੈਸਾ ਨਹੀਂ ਦੇਣਾ ਪਿਆ।",
        ),
        follows: true,
        why: t(
          "These 18 people were examined at the camp, and the first sentence says the camp was free.",
          "ये 18 लोग इसी शिविर में जाँचे गए थे, और पहले वाक्य के अनुसार शिविर निःशुल्क था।",
          "ਇਹ 18 ਲੋਕ ਇਸੇ ਕੈਂਪ ਵਿੱਚ ਜਾਂਚੇ ਗਏ ਸਨ, ਅਤੇ ਪਹਿਲੇ ਵਾਕ ਅਨੁਸਾਰ ਕੈਂਪ ਮੁਫ਼ਤ ਸੀ।",
        ),
      },
      {
        text: t(
          "The surgery for these 18 people will be done free of cost at the district hospital.",
          "इन 18 लोगों की मोतियाबिंद की शल्य चिकित्सा ज़िला अस्पताल में निःशुल्क होगी।",
          "ਇਨ੍ਹਾਂ 18 ਲੋਕਾਂ ਦਾ ਚਿੱਟੇ ਮੋਤੀਏ ਦਾ ਅਪਰੇਸ਼ਨ ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ ਵਿੱਚ ਮੁਫ਼ਤ ਹੋਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Only the check-up camp is said to be free; the statement says nothing about the cost of surgery at the hospital.",
          "कथन में केवल जाँच शिविर को निःशुल्क कहा गया है; अस्पताल में शल्य चिकित्सा के खर्च के बारे में कुछ नहीं कहा गया।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਜਾਂਚ ਕੈਂਪ ਨੂੰ ਮੁਫ਼ਤ ਕਿਹਾ ਗਿਆ ਹੈ; ਹਸਪਤਾਲ ਵਿੱਚ ਅਪਰੇਸ਼ਨ ਦੇ ਖ਼ਰਚੇ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "All 18 people advised surgery have agreed to have it done.",
          "सलाह पाने वाले सभी 18 लोग शल्य चिकित्सा कराने के लिए राज़ी हो गए हैं।",
          "ਸਲਾਹ ਪ੍ਰਾਪਤ ਕਰਨ ਵਾਲੇ ਸਾਰੇ 18 ਲੋਕ ਅਪਰੇਸ਼ਨ ਕਰਵਾਉਣ ਲਈ ਰਾਜ਼ੀ ਹੋ ਗਏ ਹਨ।",
        ),
        follows: false,
        why: t(
          "They were only advised to get surgery; whether they agreed cannot be known from the statement.",
          "उन्हें केवल सलाह दी गई थी; वे राज़ी हुए या नहीं, यह कथन से पता नहीं चलता।",
          "ਉਨ੍ਹਾਂ ਨੂੰ ਸਿਰਫ਼ ਸਲਾਹ ਦਿੱਤੀ ਗਈ ਸੀ; ਉਹ ਰਾਜ਼ੀ ਹੋਏ ਜਾਂ ਨਹੀਂ, ਇਹ ਕਥਨ ਤੋਂ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP008-MINIBUS-ROUTE",
    cp: "SIF-CP008",
    difficulty: "MEDIUM",
    statement: t(
      "The state transport department has started a minibus service between Moga and Baghapurana. The minibus makes four trips a day, one of them in the morning. On Sundays, the morning trip is cancelled.",
      "राज्य परिवहन विभाग ने मोगा और बाघापुराना के बीच छोटी बस सेवा शुरू की है। यह बस दिन में चार फेरे लगाती है, जिनमें से एक सुबह का होता है। रविवार को सुबह का फेरा रद्द रहता है।",
      "ਰਾਜ ਆਵਾਜਾਈ ਵਿਭਾਗ ਨੇ ਮੋਗਾ ਅਤੇ ਬਾਘਾਪੁਰਾਣਾ ਵਿਚਕਾਰ ਛੋਟੀ ਬੱਸ ਸੇਵਾ ਸ਼ੁਰੂ ਕੀਤੀ ਹੈ। ਇਹ ਬੱਸ ਦਿਨ ਵਿੱਚ ਚਾਰ ਗੇੜੇ ਲਾਉਂਦੀ ਹੈ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੱਕ ਸਵੇਰ ਦਾ ਹੁੰਦਾ ਹੈ। ਐਤਵਾਰ ਨੂੰ ਸਵੇਰ ਵਾਲਾ ਗੇੜਾ ਰੱਦ ਰਹਿੰਦਾ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "On Sundays, the minibus makes three trips between Moga and Baghapurana.",
          "रविवार को यह छोटी बस मोगा और बाघापुराना के बीच तीन फेरे लगाती है।",
          "ਐਤਵਾਰ ਨੂੰ ਇਹ ਛੋਟੀ ਬੱਸ ਮੋਗਾ ਅਤੇ ਬਾਘਾਪੁਰਾਣਾ ਵਿਚਕਾਰ ਤਿੰਨ ਗੇੜੇ ਲਾਉਂਦੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "It makes four trips a day, and on Sundays only the one morning trip is dropped, which leaves three.",
          "बस दिन में चार फेरे लगाती है और रविवार को केवल सुबह का एक फेरा रद्द होता है, इसलिए तीन फेरे बचते हैं।",
          "ਬੱਸ ਦਿਨ ਵਿੱਚ ਚਾਰ ਗੇੜੇ ਲਾਉਂਦੀ ਹੈ ਅਤੇ ਐਤਵਾਰ ਨੂੰ ਸਿਰਫ਼ ਸਵੇਰ ਦਾ ਇੱਕ ਗੇੜਾ ਰੱਦ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਤਿੰਨ ਗੇੜੇ ਬਚਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "On Mondays, there is a morning trip of the minibus between the two towns.",
          "सोमवार को दोनों कस्बों के बीच छोटी बस का सुबह का फेरा होता है।",
          "ਸੋਮਵਾਰ ਨੂੰ ਦੋਵਾਂ ਕਸਬਿਆਂ ਵਿਚਕਾਰ ਛੋਟੀ ਬੱਸ ਦਾ ਸਵੇਰ ਦਾ ਗੇੜਾ ਹੁੰਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "One of the four daily trips is in the morning, and it is cancelled only on Sundays.",
          "रोज़ के चार फेरों में से एक सुबह का है, और वह केवल रविवार को रद्द होता है।",
          "ਰੋਜ਼ਾਨਾ ਦੇ ਚਾਰ ਗੇੜਿਆਂ ਵਿੱਚੋਂ ਇੱਕ ਸਵੇਰ ਦਾ ਹੈ, ਅਤੇ ਉਹ ਸਿਰਫ਼ ਐਤਵਾਰ ਨੂੰ ਰੱਦ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The minibus is the only bus service between Moga and Baghapurana.",
          "मोगा और बाघापुराना के बीच यह छोटी बस ही एकमात्र बस सेवा है।",
          "ਮੋਗਾ ਅਤੇ ਬਾਘਾਪੁਰਾਣਾ ਵਿਚਕਾਰ ਇਹ ਛੋਟੀ ਬੱਸ ਹੀ ਇੱਕੋ-ਇੱਕ ਬੱਸ ਸੇਵਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement only tells us that this service has started; it says nothing about other buses on the route.",
          "कथन केवल इस सेवा के शुरू होने की बात करता है; इस मार्ग की दूसरी बसों के बारे में कुछ नहीं कहता।",
          "ਕਥਨ ਸਿਰਫ਼ ਇਸ ਸੇਵਾ ਦੇ ਸ਼ੁਰੂ ਹੋਣ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ; ਇਸ ਰਸਤੇ ਦੀਆਂ ਹੋਰ ਬੱਸਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "The morning trip is cancelled on Sundays because few people travel that day.",
          "रविवार को सुबह का फेरा इसलिए रद्द रहता है क्योंकि उस दिन कम लोग यात्रा करते हैं।",
          "ਐਤਵਾਰ ਨੂੰ ਸਵੇਰ ਦਾ ਗੇੜਾ ਇਸ ਲਈ ਰੱਦ ਰਹਿੰਦਾ ਹੈ ਕਿਉਂਕਿ ਉਸ ਦਿਨ ਘੱਟ ਲੋਕ ਸਫ਼ਰ ਕਰਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement gives no reason for cancelling the Sunday morning trip; fewer passengers is only a guess.",
          "कथन में रविवार का सुबह का फेरा रद्द करने का कोई कारण नहीं दिया गया; कम यात्री होना केवल अनुमान है।",
          "ਕਥਨ ਵਿੱਚ ਐਤਵਾਰ ਦਾ ਸਵੇਰ ਦਾ ਗੇੜਾ ਰੱਦ ਕਰਨ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ; ਘੱਟ ਸਵਾਰੀਆਂ ਹੋਣਾ ਸਿਰਫ਼ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP008-MILK-COOPERATIVE",
    cp: "SIF-CP008",
    difficulty: "HARD",
    statement: t(
      "The milk cooperative of Rampura collects milk only from its members. Last month it collected milk from 240 farmers. Gurpreet, a farmer of the village, sold milk to the cooperative last month. Harjit, another farmer of the village, has never been a member of the cooperative.",
      "रामपुरा की दुग्ध सहकारी समिति केवल अपने सदस्यों से ही दूध लेती है। पिछले महीने इसने 240 किसानों से दूध लिया। गाँव के किसान गुरप्रीत ने पिछले महीने समिति को दूध बेचा। गाँव के एक अन्य किसान हरजीत कभी इस समिति के सदस्य नहीं रहे।",
      "ਰਾਮਪੁਰਾ ਦੀ ਦੁੱਧ ਸਹਿਕਾਰੀ ਸਭਾ ਸਿਰਫ਼ ਆਪਣੇ ਸਦੱਸਾਂ ਤੋਂ ਹੀ ਦੁੱਧ ਲੈਂਦੀ ਹੈ। ਪਿਛਲੇ ਮਹੀਨੇ ਇਸ ਨੇ 240 ਕਿਸਾਨਾਂ ਤੋਂ ਦੁੱਧ ਲਿਆ। ਪਿੰਡ ਦੇ ਕਿਸਾਨ ਗੁਰਪ੍ਰੀਤ ਨੇ ਪਿਛਲੇ ਮਹੀਨੇ ਸਭਾ ਨੂੰ ਦੁੱਧ ਵੇਚਿਆ। ਪਿੰਡ ਦੇ ਇੱਕ ਹੋਰ ਕਿਸਾਨ ਹਰਜੀਤ ਕਦੇ ਇਸ ਸਭਾ ਦੇ ਸਦੱਸ ਨਹੀਂ ਰਹੇ।",
    ),
    inferences: [
      {
        text: t(
          "Gurpreet was a member of the Rampura milk cooperative last month.",
          "गुरप्रीत पिछले महीने रामपुरा दुग्ध सहकारी समिति के सदस्य थे।",
          "ਗੁਰਪ੍ਰੀਤ ਪਿਛਲੇ ਮਹੀਨੇ ਰਾਮਪੁਰਾ ਦੁੱਧ ਸਹਿਕਾਰੀ ਸਭਾ ਦੇ ਸਦੱਸ ਸਨ।",
        ),
        follows: true,
        why: t(
          "The cooperative takes milk only from members, and Gurpreet sold milk to it last month, so Gurpreet must have been a member.",
          "समिति केवल सदस्यों से दूध लेती है और गुरप्रीत ने पिछले महीने उसे दूध बेचा, इसलिए गुरप्रीत सदस्य ही रहे होंगे।",
          "ਸਭਾ ਸਿਰਫ਼ ਸਦੱਸਾਂ ਤੋਂ ਦੁੱਧ ਲੈਂਦੀ ਹੈ ਅਤੇ ਗੁਰਪ੍ਰੀਤ ਨੇ ਪਿਛਲੇ ਮਹੀਨੇ ਉਸ ਨੂੰ ਦੁੱਧ ਵੇਚਿਆ, ਇਸ ਲਈ ਗੁਰਪ੍ਰੀਤ ਸਦੱਸ ਹੀ ਰਹੇ ਹੋਣਗੇ।",
        ),
      },
      {
        text: t(
          "Harjit was not one of the 240 farmers who gave milk to the cooperative last month.",
          "पिछले महीने समिति को दूध देने वाले 240 किसानों में हरजीत शामिल नहीं थे।",
          "ਪਿਛਲੇ ਮਹੀਨੇ ਸਭਾ ਨੂੰ ਦੁੱਧ ਦੇਣ ਵਾਲੇ 240 ਕਿਸਾਨਾਂ ਵਿੱਚ ਹਰਜੀਤ ਸ਼ਾਮਲ ਨਹੀਂ ਸਨ।",
        ),
        follows: true,
        why: t(
          "Milk is taken only from members, and Harjit has never been a member, so Harjit cannot be among those 240.",
          "दूध केवल सदस्यों से लिया जाता है और हरजीत कभी सदस्य नहीं रहे, इसलिए वे उन 240 में नहीं हो सकते।",
          "ਦੁੱਧ ਸਿਰਫ਼ ਸਦੱਸਾਂ ਤੋਂ ਲਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਹਰਜੀਤ ਕਦੇ ਸਦੱਸ ਨਹੀਂ ਰਹੇ, ਇਸ ਲਈ ਉਹ ਉਨ੍ਹਾਂ 240 ਵਿੱਚ ਨਹੀਂ ਹੋ ਸਕਦੇ।",
        ),
      },
      {
        text: t(
          "The Rampura milk cooperative has exactly 240 members.",
          "रामपुरा दुग्ध सहकारी समिति के ठीक 240 सदस्य हैं।",
          "ਰਾਮਪੁਰਾ ਦੁੱਧ ਸਹਿਕਾਰੀ ਸਭਾ ਦੇ ਠੀਕ 240 ਸਦੱਸ ਹਨ।",
        ),
        follows: false,
        why: t(
          "240 farmers gave milk last month; there may be other members who gave no milk that month.",
          "पिछले महीने 240 किसानों ने दूध दिया; हो सकता है कुछ और सदस्य भी हों जिन्होंने उस महीने दूध नहीं दिया।",
          "ਪਿਛਲੇ ਮਹੀਨੇ 240 ਕਿਸਾਨਾਂ ਨੇ ਦੁੱਧ ਦਿੱਤਾ; ਹੋ ਸਕਦਾ ਹੈ ਕੁਝ ਹੋਰ ਸਦੱਸ ਵੀ ਹੋਣ ਜਿਨ੍ਹਾਂ ਨੇ ਉਸ ਮਹੀਨੇ ਦੁੱਧ ਨਹੀਂ ਦਿੱਤਾ।",
        ),
      },
      {
        text: t(
          "Harjit's milk goes to a private trader.",
          "हरजीत का दूध किसी निजी व्यापारी के पास जाता है।",
          "ਹਰਜੀਤ ਦਾ ਦੁੱਧ ਕਿਸੇ ਨਿੱਜੀ ਵਪਾਰੀ ਕੋਲ ਜਾਂਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "We only know that Harjit is not a member; whether Harjit sells milk at all, and to whom, is not known.",
          "हमें केवल इतना पता है कि हरजीत सदस्य नहीं रहे; वे दूध बेचते भी हैं या नहीं, और किसे, यह पता नहीं।",
          "ਸਾਨੂੰ ਸਿਰਫ਼ ਇੰਨਾ ਪਤਾ ਹੈ ਕਿ ਹਰਜੀਤ ਸਦੱਸ ਨਹੀਂ ਰਹੇ; ਉਹ ਦੁੱਧ ਵੇਚਦੇ ਵੀ ਹਨ ਜਾਂ ਨਹੀਂ, ਅਤੇ ਕਿਸ ਨੂੰ, ਇਹ ਪਤਾ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP008-BOARD-TOPPER",
    cp: "SIF-CP008",
    difficulty: "HARD",
    statement: t(
      "Every student of the government school in Dhuri passed the Class 10 examination this year. Simran, a student of this school, scored the highest marks in Sangrur district. Only two students of the district scored more than 95 per cent.",
      "इस वर्ष धूरी के सरकारी विद्यालय के सभी विद्यार्थियों ने दसवीं कक्षा की परीक्षा उत्तीर्ण की। इसी विद्यालय से सिमरन ने संगरूर ज़िले में सबसे अधिक अंक प्राप्त किए। ज़िले के केवल दो विद्यार्थियों ने 95 प्रतिशत से अधिक अंक प्राप्त किए।",
      "ਇਸ ਸਾਲ ਧੂਰੀ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲ ਦੇ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਦਸਵੀਂ ਜਮਾਤ ਦੀ ਪ੍ਰੀਖਿਆ ਉੱਤੀਰਨ ਕੀਤੀ। ਇਸੇ ਸਕੂਲ ਤੋਂ ਸਿਮਰਨ ਨੇ ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ। ਜ਼ਿਲ੍ਹੇ ਦੇ ਸਿਰਫ਼ ਦੋ ਵਿਦਿਆਰਥੀਆਂ ਨੇ 95 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ।",
    ),
    inferences: [
      {
        text: t(
          "Simran passed the Class 10 examination.",
          "सिमरन ने दसवीं कक्षा की परीक्षा उत्तीर्ण की।",
          "ਸਿਮਰਨ ਨੇ ਦਸਵੀਂ ਜਮਾਤ ਦੀ ਪ੍ਰੀਖਿਆ ਉੱਤੀਰਨ ਕੀਤੀ।",
        ),
        follows: true,
        why: t(
          "Every student of the Dhuri school passed, and Simran is a student of that school.",
          "धूरी के इस विद्यालय के सभी विद्यार्थी उत्तीर्ण हुए, और सिमरन इसी विद्यालय से हैं।",
          "ਧੂਰੀ ਦੇ ਇਸ ਸਕੂਲ ਦੇ ਸਾਰੇ ਵਿਦਿਆਰਥੀ ਉੱਤੀਰਨ ਹੋਏ, ਅਤੇ ਸਿਮਰਨ ਇਸੇ ਸਕੂਲ ਤੋਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Simran scored more than 95 per cent.",
          "सिमरन ने 95 प्रतिशत से अधिक अंक प्राप्त किए।",
          "ਸਿਮਰਨ ਨੇ 95 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ।",
        ),
        follows: true,
        why: t(
          "Two students of the district scored above 95 per cent, and Simran's marks were the highest in the district, so Simran's marks must be above 95 per cent too.",
          "ज़िले के दो विद्यार्थियों के अंक 95 प्रतिशत से अधिक थे, और सिमरन के अंक ज़िले में सबसे अधिक थे, इसलिए सिमरन के अंक भी 95 प्रतिशत से अधिक होंगे।",
          "ਜ਼ਿਲ੍ਹੇ ਦੇ ਦੋ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਅੰਕ 95 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵੱਧ ਸਨ, ਅਤੇ ਸਿਮਰਨ ਦੇ ਅੰਕ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਸਨ, ਇਸ ਲਈ ਸਿਮਰਨ ਦੇ ਅੰਕ ਵੀ 95 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵੱਧ ਹੋਣਗੇ।",
        ),
      },
      {
        text: t(
          "Every student of Sangrur district passed the Class 10 examination this year.",
          "इस वर्ष संगरूर ज़िले के सभी विद्यार्थियों ने दसवीं कक्षा की परीक्षा उत्तीर्ण की।",
          "ਇਸ ਸਾਲ ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਦਸਵੀਂ ਜਮਾਤ ਦੀ ਪ੍ਰੀਖਿਆ ਉੱਤੀਰਨ ਕੀਤੀ।",
        ),
        follows: false,
        why: t(
          "Only the students of the Dhuri school are said to have all passed; nothing is said about other schools of the district.",
          "सभी के उत्तीर्ण होने की बात केवल धूरी के विद्यालय के बारे में कही गई है; ज़िले के दूसरे विद्यालयों के बारे में कुछ नहीं कहा गया।",
          "ਸਾਰਿਆਂ ਦੇ ਉੱਤੀਰਨ ਹੋਣ ਦੀ ਗੱਲ ਸਿਰਫ਼ ਧੂਰੀ ਦੇ ਸਕੂਲ ਬਾਰੇ ਕਹੀ ਗਈ ਹੈ; ਜ਼ਿਲ੍ਹੇ ਦੇ ਹੋਰ ਸਕੂਲਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "Both students who scored above 95 per cent are from the Dhuri school.",
          "95 प्रतिशत से अधिक अंक पाने वाले दोनों विद्यार्थी धूरी के इसी विद्यालय से हैं।",
          "95 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵੱਧ ਅੰਕ ਲੈਣ ਵਾਲੇ ਦੋਵੇਂ ਵਿਦਿਆਰਥੀ ਧੂਰੀ ਦੇ ਇਸੇ ਸਕੂਲ ਤੋਂ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Simran is one of the two, but the school of the other student is not given.",
          "इन दोनों में से एक सिमरन हैं, पर दूसरे विद्यार्थी का विद्यालय नहीं बताया गया।",
          "ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਵਿੱਚੋਂ ਇੱਕ ਸਿਮਰਨ ਹਨ, ਪਰ ਦੂਜੇ ਵਿਦਿਆਰਥੀ ਦਾ ਸਕੂਲ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP008-WARD-WATER",
    cp: "SIF-CP008",
    difficulty: "HARD",
    statement: t(
      "The Kapurthala municipal corporation supplies water to Ward 7 on alternate days. Water was supplied to Ward 7 on Monday. On each supply day, water is supplied from 6 a.m. to 8 a.m.",
      "कपूरथला नगर निगम वार्ड 7 में एक दिन छोड़कर पानी की आपूर्ति करता है। सोमवार को वार्ड 7 में पानी की आपूर्ति हुई। आपूर्ति वाले हर दिन पानी सुबह 6 बजे से 8 बजे तक दिया जाता है।",
      "ਕਪੂਰਥਲਾ ਨਗਰ ਨਿਗਮ ਵਾਰਡ 7 ਨੂੰ ਇੱਕ ਦਿਨ ਛੱਡ ਕੇ ਪਾਣੀ ਦਿੰਦਾ ਹੈ। ਸੋਮਵਾਰ ਨੂੰ ਵਾਰਡ 7 ਨੂੰ ਪਾਣੀ ਦਿੱਤਾ ਗਿਆ। ਪਾਣੀ ਵਾਲੇ ਹਰ ਦਿਨ ਸਵੇਰੇ 6 ਵਜੇ ਤੋਂ 8 ਵਜੇ ਤੱਕ ਪਾਣੀ ਛੱਡਿਆ ਜਾਂਦਾ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "Ward 7 will not get its water supply on Tuesday.",
          "मंगलवार को वार्ड 7 में पानी की आपूर्ति नहीं होगी।",
          "ਮੰਗਲਵਾਰ ਨੂੰ ਵਾਰਡ 7 ਨੂੰ ਪਾਣੀ ਨਹੀਂ ਮਿਲੇਗਾ।",
        ),
        follows: true,
        why: t(
          "Water is supplied on alternate days, so the day after Monday's supply is a day without supply.",
          "पानी एक दिन छोड़कर आता है, इसलिए सोमवार की आपूर्ति के अगले दिन आपूर्ति नहीं होगी।",
          "ਪਾਣੀ ਇੱਕ ਦਿਨ ਛੱਡ ਕੇ ਆਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਸੋਮਵਾਰ ਤੋਂ ਅਗਲੇ ਦਿਨ ਪਾਣੀ ਨਹੀਂ ਆਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Ward 7 is due to get water on Friday between 6 a.m. and 8 a.m.",
          "वार्ड 7 में शुक्रवार को सुबह 6 से 8 बजे के बीच पानी आना तय है।",
          "ਵਾਰਡ 7 ਨੂੰ ਸ਼ੁੱਕਰਵਾਰ ਸਵੇਰੇ 6 ਤੋਂ 8 ਵਜੇ ਵਿਚਕਾਰ ਪਾਣੀ ਮਿਲਣਾ ਤੈਅ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Counting alternate days from Monday gives Wednesday and then Friday, and on each supply day water comes from 6 to 8 a.m.",
          "सोमवार से एक दिन छोड़कर गिनें तो बुधवार और फिर शुक्रवार आता है, और आपूर्ति वाले हर दिन पानी सुबह 6 से 8 बजे तक आता है।",
          "ਸੋਮਵਾਰ ਤੋਂ ਇੱਕ ਦਿਨ ਛੱਡ ਕੇ ਗਿਣੀਏ ਤਾਂ ਬੁੱਧਵਾਰ ਅਤੇ ਫਿਰ ਸ਼ੁੱਕਰਵਾਰ ਆਉਂਦਾ ਹੈ, ਅਤੇ ਪਾਣੀ ਵਾਲੇ ਹਰ ਦਿਨ ਪਾਣੀ ਸਵੇਰੇ 6 ਤੋਂ 8 ਵਜੇ ਤੱਕ ਆਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Ward 7 will get water on Saturday of the same week.",
          "उसी सप्ताह शनिवार को वार्ड 7 में पानी आएगा।",
          "ਉਸੇ ਹਫ਼ਤੇ ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਵਾਰਡ 7 ਨੂੰ ਪਾਣੀ ਮਿਲੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Alternate days from Monday are Wednesday, Friday and Sunday; Saturday falls between two supply days.",
          "सोमवार से एक दिन छोड़कर बुधवार, शुक्रवार और रविवार आते हैं; शनिवार दो आपूर्ति वाले दिनों के बीच पड़ता है।",
          "ਸੋਮਵਾਰ ਤੋਂ ਇੱਕ ਦਿਨ ਛੱਡ ਕੇ ਬੁੱਧਵਾਰ, ਸ਼ੁੱਕਰਵਾਰ ਅਤੇ ਐਤਵਾਰ ਆਉਂਦੇ ਹਨ; ਸ਼ਨਿੱਚਰਵਾਰ ਦੋ ਪਾਣੀ ਵਾਲੇ ਦਿਨਾਂ ਦੇ ਵਿਚਕਾਰ ਆਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "All wards of Kapurthala get water on alternate days.",
          "कपूरथला के सभी वार्डों में एक दिन छोड़कर पानी आता है।",
          "ਕਪੂਰਥਲਾ ਦੇ ਸਾਰੇ ਵਾਰਡਾਂ ਨੂੰ ਇੱਕ ਦਿਨ ਛੱਡ ਕੇ ਪਾਣੀ ਮਿਲਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement gives the supply schedule of Ward 7 only; other wards may follow a different schedule.",
          "कथन में केवल वार्ड 7 की आपूर्ति का क्रम बताया गया है; दूसरे वार्डों का क्रम अलग हो सकता है।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਵਾਰਡ 7 ਦੀ ਪਾਣੀ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ ਦੱਸੀ ਗਈ ਹੈ; ਹੋਰ ਵਾਰਡਾਂ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ ਵੱਖਰੀ ਹੋ ਸਕਦੀ ਹੈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------ */
  /* SIF-CP009: figures in prose                                  */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP009-COOKING-GAS",
    cp: "SIF-CP009",
    difficulty: "EASY",
    statement: t(
      "A survey of 400 households in Lehragaga tehsil found that 300 of them use LPG for cooking.",
      "लहरागागा तहसील के 400 परिवारों के एक सर्वेक्षण में पाया गया कि इनमें से 300 परिवार खाना पकाने के लिए रसोई गैस का उपयोग करते हैं।",
      "ਲਹਿਰਾਗਾਗਾ ਤਹਿਸੀਲ ਦੇ 400 ਪਰਿਵਾਰਾਂ ਦੇ ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ ਪਤਾ ਲੱਗਾ ਕਿ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ 300 ਪਰਿਵਾਰ ਖਾਣਾ ਬਣਾਉਣ ਲਈ ਰਸੋਈ ਗੈਸ ਵਰਤਦੇ ਹਨ।",
    ),
    inferences: [
      {
        text: t(
          "Three-fourths of the surveyed households use LPG for cooking.",
          "सर्वेक्षण में शामिल तीन-चौथाई परिवार खाना पकाने के लिए रसोई गैस का उपयोग करते हैं।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਸ਼ਾਮਲ ਤਿੰਨ-ਚੌਥਾਈ ਪਰਿਵਾਰ ਖਾਣਾ ਬਣਾਉਣ ਲਈ ਰਸੋਈ ਗੈਸ ਵਰਤਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "300 out of 400 is three-fourths.",
          "400 में से 300 का अर्थ तीन-चौथाई है।",
          "400 ਵਿੱਚੋਂ 300 ਦਾ ਅਰਥ ਤਿੰਨ-ਚੌਥਾਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "100 of the surveyed households do not use LPG for cooking.",
          "सर्वेक्षण में शामिल 100 परिवार खाना पकाने के लिए रसोई गैस का उपयोग नहीं करते।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਸ਼ਾਮਲ 100 ਪਰਿਵਾਰ ਖਾਣਾ ਬਣਾਉਣ ਲਈ ਰਸੋਈ ਗੈਸ ਨਹੀਂ ਵਰਤਦੇ।",
        ),
        follows: true,
        why: t(
          "Of the 400 households surveyed, 300 use LPG, which leaves 100 that do not.",
          "सर्वेक्षण के 400 परिवारों में से 300 रसोई गैस का उपयोग करते हैं, यानी बाकी 100 नहीं करते।",
          "ਸਰਵੇਖਣ ਦੇ 400 ਪਰਿਵਾਰਾਂ ਵਿੱਚੋਂ 300 ਰਸੋਈ ਗੈਸ ਵਰਤਦੇ ਹਨ, ਯਾਨੀ ਬਾਕੀ 100 ਨਹੀਂ ਵਰਤਦੇ।",
        ),
      },
      {
        text: t(
          "Three-fourths of all households in Lehragaga tehsil use LPG for cooking.",
          "लहरागागा तहसील के सभी परिवारों में से तीन-चौथाई खाना पकाने के लिए रसोई गैस का उपयोग करते हैं।",
          "ਲਹਿਰਾਗਾਗਾ ਤਹਿਸੀਲ ਦੇ ਸਾਰੇ ਪਰਿਵਾਰਾਂ ਵਿੱਚੋਂ ਤਿੰਨ-ਚੌਥਾਈ ਖਾਣਾ ਬਣਾਉਣ ਲਈ ਰਸੋਈ ਗੈਸ ਵਰਤਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The figure is for the 400 households surveyed, not for every household in the tehsil.",
          "यह आँकड़ा सर्वेक्षण के 400 परिवारों का है, तहसील के सभी परिवारों का नहीं।",
          "ਇਹ ਅੰਕੜਾ ਸਰਵੇਖਣ ਦੇ 400 ਪਰਿਵਾਰਾਂ ਦਾ ਹੈ, ਤਹਿਸੀਲ ਦੇ ਸਾਰੇ ਪਰਿਵਾਰਾਂ ਦਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The other 100 surveyed households cook on firewood.",
          "सर्वेक्षण के बाकी 100 परिवार लकड़ी पर खाना पकाते हैं।",
          "ਸਰਵੇਖਣ ਦੇ ਬਾਕੀ 100 ਪਰਿਵਾਰ ਲੱਕੜ ਉੱਤੇ ਖਾਣਾ ਬਣਾਉਂਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement does not say what fuel the remaining households use; it could be firewood, dung cakes or something else.",
          "बाकी परिवार किस ईंधन का उपयोग करते हैं, यह कथन में नहीं बताया गया; वह लकड़ी, उपले या कुछ और भी हो सकता है।",
          "ਬਾਕੀ ਪਰਿਵਾਰ ਕਿਹੜਾ ਬਾਲਣ ਵਰਤਦੇ ਹਨ, ਇਹ ਕਥਨ ਵਿੱਚ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ; ਉਹ ਲੱਕੜ, ਪਾਥੀਆਂ ਜਾਂ ਕੁਝ ਹੋਰ ਵੀ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP009-WHEAT-PURCHASE",
    cp: "SIF-CP009",
    difficulty: "MEDIUM",
    statement: t(
      "This year, government agencies bought 4.2 lakh tonnes of wheat in Bathinda district, against 3.5 lakh tonnes last year.",
      "इस वर्ष सरकारी खरीद संस्थाओं ने बठिंडा ज़िले में 4.2 लाख टन गेहूँ खरीदा, जबकि पिछले वर्ष 3.5 लाख टन गेहूँ खरीदा गया था।",
      "ਇਸ ਸਾਲ ਸਰਕਾਰੀ ਖ਼ਰੀਦ ਅਦਾਰਿਆਂ ਨੇ ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ 4.2 ਲੱਖ ਟਨ ਕਣਕ ਖ਼ਰੀਦੀ, ਜਦਕਿ ਪਿਛਲੇ ਸਾਲ 3.5 ਲੱਖ ਟਨ ਕਣਕ ਖ਼ਰੀਦੀ ਗਈ ਸੀ।",
    ),
    inferences: [
      {
        text: t(
          "Government agencies bought more wheat in Bathinda this year than last year.",
          "इस वर्ष सरकारी संस्थाओं ने बठिंडा में पिछले वर्ष से अधिक गेहूँ खरीदा।",
          "ਇਸ ਸਾਲ ਸਰਕਾਰੀ ਅਦਾਰਿਆਂ ਨੇ ਬਠਿੰਡਾ ਵਿੱਚ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ ਵੱਧ ਕਣਕ ਖ਼ਰੀਦੀ।",
        ),
        follows: true,
        why: t(
          "4.2 lakh tonnes this year is more than 3.5 lakh tonnes last year.",
          "इस वर्ष का 4.2 लाख टन पिछले वर्ष के 3.5 लाख टन से अधिक है।",
          "ਇਸ ਸਾਲ ਦਾ 4.2 ਲੱਖ ਟਨ ਪਿਛਲੇ ਸਾਲ ਦੇ 3.5 ਲੱਖ ਟਨ ਨਾਲੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "This year's government purchase of wheat in Bathinda was 70,000 tonnes more than last year's.",
          "बठिंडा में इस वर्ष गेहूँ की सरकारी खरीद पिछले वर्ष से 70,000 टन अधिक रही।",
          "ਬਠਿੰਡਾ ਵਿੱਚ ਇਸ ਸਾਲ ਕਣਕ ਦੀ ਸਰਕਾਰੀ ਖ਼ਰੀਦ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ 70,000 ਟਨ ਵੱਧ ਰਹੀ।",
        ),
        follows: true,
        why: t(
          "4.2 lakh minus 3.5 lakh is 0.7 lakh tonnes, that is 70,000 tonnes.",
          "4.2 लाख में से 3.5 लाख घटाने पर 0.7 लाख टन, यानी 70,000 टन आता है।",
          "4.2 ਲੱਖ ਵਿੱਚੋਂ 3.5 ਲੱਖ ਘਟਾਉਣ ਉੱਤੇ 0.7 ਲੱਖ ਟਨ, ਯਾਨੀ 70,000 ਟਨ ਬਣਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Wheat production in Bathinda district was higher this year than last year.",
          "बठिंडा ज़िले में इस वर्ष गेहूँ की पैदावार पिछले वर्ष से अधिक हुई।",
          "ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਇਸ ਸਾਲ ਕਣਕ ਦੀ ਪੈਦਾਵਾਰ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ ਵੱਧ ਹੋਈ।",
        ),
        follows: false,
        why: t(
          "The figures are for government purchase, not production; more may have been bought even if production did not rise.",
          "आँकड़े सरकारी खरीद के हैं, पैदावार के नहीं; पैदावार न बढ़ने पर भी खरीद अधिक हो सकती है।",
          "ਅੰਕੜੇ ਸਰਕਾਰੀ ਖ਼ਰੀਦ ਦੇ ਹਨ, ਪੈਦਾਵਾਰ ਦੇ ਨਹੀਂ; ਪੈਦਾਵਾਰ ਨਾ ਵਧਣ ਉੱਤੇ ਵੀ ਖ਼ਰੀਦ ਵੱਧ ਹੋ ਸਕਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Government purchase of wheat rose by 20 per cent across the whole state this year.",
          "इस वर्ष पूरे राज्य में गेहूँ की सरकारी खरीद 20 प्रतिशत बढ़ी।",
          "ਇਸ ਸਾਲ ਪੂਰੇ ਰਾਜ ਵਿੱਚ ਕਣਕ ਦੀ ਸਰਕਾਰੀ ਖ਼ਰੀਦ 20 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ।",
        ),
        follows: false,
        why: t(
          "The rise of 20 per cent is true for Bathinda alone; the statement gives no figures for the rest of the state.",
          "20 प्रतिशत की बढ़त केवल बठिंडा की है; राज्य के बाकी हिस्सों के आँकड़े कथन में नहीं हैं।",
          "20 ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਵਾਧਾ ਸਿਰਫ਼ ਬਠਿੰਡਾ ਦਾ ਹੈ; ਰਾਜ ਦੇ ਬਾਕੀ ਹਿੱਸਿਆਂ ਦੇ ਅੰਕੜੇ ਕਥਨ ਵਿੱਚ ਨਹੀਂ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP009-TAILORING-COURSE",
    cp: "SIF-CP009",
    difficulty: "MEDIUM",
    statement: t(
      "Of the 250 young people who joined a free tailoring course at the skill centre in Faridkot, 200 completed it, and 120 of those who completed it found paid work within three months.",
      "फरीदकोट के कौशल केंद्र में निःशुल्क सिलाई प्रशिक्षण में दाखिला लेने वाले 250 युवाओं में से 200 ने इसे पूरा किया, और पूरा करने वालों में से 120 को तीन महीने के अंदर रोज़गार मिल गया।",
      "ਫ਼ਰੀਦਕੋਟ ਦੇ ਹੁਨਰ ਕੇਂਦਰ ਵਿੱਚ ਮੁਫ਼ਤ ਸਿਲਾਈ ਸਿਖਲਾਈ ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ 250 ਨੌਜਵਾਨਾਂ ਵਿੱਚੋਂ 200 ਨੇ ਇਹ ਸਿਖਲਾਈ ਪੂਰੀ ਕੀਤੀ, ਅਤੇ ਪੂਰੀ ਕਰਨ ਵਾਲਿਆਂ ਵਿੱਚੋਂ 120 ਨੂੰ ਤਿੰਨ ਮਹੀਨਿਆਂ ਦੇ ਅੰਦਰ ਰੁਜ਼ਗਾਰ ਮਿਲ ਗਿਆ।",
    ),
    inferences: [
      {
        text: t(
          "Three out of every five people who completed the course found paid work within three months.",
          "प्रशिक्षण पूरा करने वाले हर पाँच में से तीन लोगों को तीन महीने के अंदर रोज़गार मिला।",
          "ਸਿਖਲਾਈ ਪੂਰੀ ਕਰਨ ਵਾਲੇ ਹਰ ਪੰਜ ਵਿੱਚੋਂ ਤਿੰਨ ਲੋਕਾਂ ਨੂੰ ਤਿੰਨ ਮਹੀਨਿਆਂ ਦੇ ਅੰਦਰ ਰੁਜ਼ਗਾਰ ਮਿਲਿਆ।",
        ),
        follows: true,
        why: t(
          "120 out of the 200 who completed the course is three-fifths, that is three out of every five.",
          "पूरा करने वाले 200 में से 120 का अर्थ तीन-पाँचवाँ भाग, यानी हर पाँच में से तीन है।",
          "ਪੂਰੀ ਕਰਨ ਵਾਲੇ 200 ਵਿੱਚੋਂ 120 ਦਾ ਅਰਥ ਤਿੰਨ-ਬਟਾ-ਪੰਜ, ਯਾਨੀ ਹਰ ਪੰਜ ਵਿੱਚੋਂ ਤਿੰਨ ਹੈ।",
        ),
      },
      {
        text: t(
          "One-fifth of those who joined the course did not complete it.",
          "प्रशिक्षण में दाखिला लेने वालों में से पाँचवें भाग ने इसे पूरा नहीं किया।",
          "ਸਿਖਲਾਈ ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲਿਆਂ ਵਿੱਚੋਂ ਪੰਜਵੇਂ ਹਿੱਸੇ ਨੇ ਇਹ ਪੂਰੀ ਨਹੀਂ ਕੀਤੀ।",
        ),
        follows: true,
        why: t(
          "50 of the 250 who joined did not complete it, and 50 is one-fifth of 250.",
          "दाखिला लेने वाले 250 में से 50 ने प्रशिक्षण पूरा नहीं किया, और 50 तो 250 का पाँचवाँ भाग है।",
          "ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ 250 ਵਿੱਚੋਂ 50 ਨੇ ਸਿਖਲਾਈ ਪੂਰੀ ਨਹੀਂ ਕੀਤੀ, ਅਤੇ 50 ਤਾਂ 250 ਦਾ ਪੰਜਵਾਂ ਹਿੱਸਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Three-fifths of all those who joined the course found paid work within three months.",
          "प्रशिक्षण में दाखिला लेने वाले सभी लोगों में से तीन-पाँचवें भाग को तीन महीने के अंदर रोज़गार मिला।",
          "ਸਿਖਲਾਈ ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਸਾਰੇ ਲੋਕਾਂ ਵਿੱਚੋਂ ਤਿੰਨ-ਬਟਾ-ਪੰਜ ਹਿੱਸੇ ਨੂੰ ਤਿੰਨ ਮਹੀਨਿਆਂ ਦੇ ਅੰਦਰ ਰੁਜ਼ਗਾਰ ਮਿਲਿਆ।",
        ),
        follows: false,
        why: t(
          "120 is three-fifths of the 200 who completed the course, not of the 250 who joined; and nothing is said about work for those who left midway.",
          "120 तो पूरा करने वाले 200 का तीन-पाँचवाँ भाग है, दाखिला लेने वाले 250 का नहीं; बीच में छोड़ने वालों के रोज़गार के बारे में कुछ नहीं कहा गया।",
          "120 ਤਾਂ ਪੂਰੀ ਕਰਨ ਵਾਲੇ 200 ਦਾ ਤਿੰਨ-ਬਟਾ-ਪੰਜ ਹਿੱਸਾ ਹੈ, ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ 250 ਦਾ ਨਹੀਂ; ਵਿਚਾਲੇ ਛੱਡਣ ਵਾਲਿਆਂ ਦੇ ਰੁਜ਼ਗਾਰ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "The 80 people who completed the course but found no paid work within three months lacked skill.",
          "प्रशिक्षण पूरा करने के बाद भी जिन 80 लोगों को तीन महीने में रोज़गार नहीं मिला, उनमें कौशल की कमी थी।",
          "ਸਿਖਲਾਈ ਪੂਰੀ ਕਰਨ ਤੋਂ ਬਾਅਦ ਵੀ ਜਿਨ੍ਹਾਂ 80 ਲੋਕਾਂ ਨੂੰ ਤਿੰਨ ਮਹੀਨਿਆਂ ਵਿੱਚ ਰੁਜ਼ਗਾਰ ਨਹੀਂ ਮਿਲਿਆ, ਉਨ੍ਹਾਂ ਵਿੱਚ ਹੁਨਰ ਦੀ ਘਾਟ ਸੀ।",
        ),
        follows: false,
        why: t(
          "The number 80 is correct, but the statement gives no reason why they did not find work.",
          "80 की संख्या सही है, पर उन्हें रोज़गार न मिलने का कोई कारण कथन में नहीं दिया गया।",
          "80 ਦੀ ਗਿਣਤੀ ਠੀਕ ਹੈ, ਪਰ ਉਨ੍ਹਾਂ ਨੂੰ ਰੁਜ਼ਗਾਰ ਨਾ ਮਿਲਣ ਦਾ ਕੋਈ ਕਾਰਨ ਕਥਨ ਵਿੱਚ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP009-ROAD-ACCIDENTS",
    cp: "SIF-CP009",
    difficulty: "HARD",
    statement: t(
      "Last year, 300 road accidents were recorded in Rajgarh and 200 in Devpur. Throughout that year, Rajgarh had twice as many registered vehicles as Devpur.",
      "पिछले वर्ष राजगढ़ में 300 और देवपुर में 200 सड़क दुर्घटनाएँ दर्ज की गईं। उस पूरे वर्ष राजगढ़ में पंजीकृत वाहनों की संख्या देवपुर से दोगुनी रही।",
      "ਪਿਛਲੇ ਸਾਲ ਰਾਜਗੜ੍ਹ ਵਿੱਚ 300 ਅਤੇ ਦੇਵਪੁਰ ਵਿੱਚ 200 ਸੜਕ ਹਾਦਸੇ ਦਰਜ ਕੀਤੇ ਗਏ। ਉਸ ਪੂਰੇ ਸਾਲ ਰਾਜਗੜ੍ਹ ਵਿੱਚ ਦਰਜ ਵਾਹਨਾਂ ਦੀ ਗਿਣਤੀ ਦੇਵਪੁਰ ਨਾਲੋਂ ਦੁੱਗਣੀ ਰਹੀ।",
    ),
    inferences: [
      {
        text: t(
          "Rajgarh recorded more road accidents than Devpur last year.",
          "पिछले वर्ष राजगढ़ में देवपुर से अधिक सड़क दुर्घटनाएँ दर्ज हुईं।",
          "ਪਿਛਲੇ ਸਾਲ ਰਾਜਗੜ੍ਹ ਵਿੱਚ ਦੇਵਪੁਰ ਨਾਲੋਂ ਵੱਧ ਸੜਕ ਹਾਦਸੇ ਦਰਜ ਹੋਏ।",
        ),
        follows: true,
        why: t(
          "300 accidents in Rajgarh is more than 200 in Devpur.",
          "राजगढ़ की 300 दुर्घटनाएँ देवपुर की 200 से अधिक हैं।",
          "ਰਾਜਗੜ੍ਹ ਦੇ 300 ਹਾਦਸੇ ਦੇਵਪੁਰ ਦੇ 200 ਨਾਲੋਂ ਵੱਧ ਹਨ।",
        ),
      },
      {
        text: t(
          "In proportion to its registered vehicles, Devpur recorded more road accidents than Rajgarh last year.",
          "पंजीकृत वाहनों के अनुपात में देखें तो पिछले वर्ष देवपुर में राजगढ़ से अधिक सड़क दुर्घटनाएँ दर्ज हुईं।",
          "ਦਰਜ ਵਾਹਨਾਂ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੇਖੀਏ ਤਾਂ ਪਿਛਲੇ ਸਾਲ ਦੇਵਪੁਰ ਵਿੱਚ ਰਾਜਗੜ੍ਹ ਨਾਲੋਂ ਵੱਧ ਸੜਕ ਹਾਦਸੇ ਦਰਜ ਹੋਏ।",
        ),
        follows: true,
        why: t(
          "Rajgarh has twice the vehicles but only one and a half times the accidents; with as many vehicles as Rajgarh, Devpur would have 400 accidents at its rate, more than Rajgarh's 300.",
          "राजगढ़ में वाहन दोगुने हैं पर दुर्घटनाएँ केवल डेढ़ गुनी हैं; अगर देवपुर में राजगढ़ जितने वाहन होते तो उसी दर से वहाँ 400 दुर्घटनाएँ होतीं, जो राजगढ़ की 300 से अधिक हैं।",
          "ਰਾਜਗੜ੍ਹ ਵਿੱਚ ਵਾਹਨ ਦੁੱਗਣੇ ਹਨ ਪਰ ਹਾਦਸੇ ਸਿਰਫ਼ ਡੇਢ ਗੁਣਾ ਹਨ; ਜੇ ਦੇਵਪੁਰ ਵਿੱਚ ਰਾਜਗੜ੍ਹ ਜਿੰਨੇ ਵਾਹਨ ਹੁੰਦੇ ਤਾਂ ਉਸੇ ਦਰ ਨਾਲ ਉੱਥੇ 400 ਹਾਦਸੇ ਹੁੰਦੇ, ਜੋ ਰਾਜਗੜ੍ਹ ਦੇ 300 ਨਾਲੋਂ ਵੱਧ ਹਨ।",
        ),
      },
      {
        text: t(
          "Roads in Rajgarh are more dangerous than roads in Devpur.",
          "राजगढ़ की सड़कें देवपुर की सड़कों से अधिक खतरनाक हैं।",
          "ਰਾਜਗੜ੍ਹ ਦੀਆਂ ਸੜਕਾਂ ਦੇਵਪੁਰ ਦੀਆਂ ਸੜਕਾਂ ਨਾਲੋਂ ਵੱਧ ਖ਼ਤਰਨਾਕ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Rajgarh has more accidents, but it also has many more vehicles; per vehicle, Devpur's figure is higher, so this cannot be concluded.",
          "राजगढ़ में दुर्घटनाएँ अधिक हैं, पर वहाँ वाहन भी बहुत अधिक हैं; प्रति वाहन के हिसाब से देवपुर का आँकड़ा अधिक है, इसलिए यह निष्कर्ष नहीं निकलता।",
          "ਰਾਜਗੜ੍ਹ ਵਿੱਚ ਹਾਦਸੇ ਵੱਧ ਹਨ, ਪਰ ਉੱਥੇ ਵਾਹਨ ਵੀ ਬਹੁਤ ਵੱਧ ਹਨ; ਪ੍ਰਤੀ ਵਾਹਨ ਦੇ ਹਿਸਾਬ ਨਾਲ ਦੇਵਪੁਰ ਦਾ ਅੰਕੜਾ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਇਹ ਨਤੀਜਾ ਨਹੀਂ ਨਿਕਲਦਾ।",
        ),
      },
      {
        text: t(
          "Rajgarh has a larger population than Devpur.",
          "राजगढ़ की जनसंख्या देवपुर से अधिक है।",
          "ਰਾਜਗੜ੍ਹ ਦੀ ਆਬਾਦੀ ਦੇਵਪੁਰ ਨਾਲੋਂ ਵੱਧ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Only the number of vehicles is compared; more vehicles does not prove that there are more people.",
          "केवल वाहनों की संख्या की तुलना की गई है; अधिक वाहन होने से अधिक लोग होना सिद्ध नहीं होता।",
          "ਸਿਰਫ਼ ਵਾਹਨਾਂ ਦੀ ਗਿਣਤੀ ਦੀ ਤੁਲਨਾ ਕੀਤੀ ਗਈ ਹੈ; ਵੱਧ ਵਾਹਨ ਹੋਣ ਨਾਲ ਵੱਧ ਲੋਕ ਹੋਣਾ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP009-GIRLS-ENROLMENT",
    cp: "SIF-CP009",
    difficulty: "HARD",
    statement: t(
      "This year, the number of girls enrolled in the government schools of Ghanaur rose from 2,000 to 2,400, while in the government schools of Sanaur it rose from 5,000 to 5,500.",
      "इस वर्ष घनौर के सरकारी विद्यालयों में दाखिल छात्राओं की संख्या 2,000 से बढ़कर 2,400 हो गई, जबकि सनौर के सरकारी विद्यालयों में यह 5,000 से बढ़कर 5,500 हो गई।",
      "ਇਸ ਸਾਲ ਘਨੌਰ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਦਾਖ਼ਲ ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ 2,000 ਤੋਂ ਵਧ ਕੇ 2,400 ਹੋ ਗਈ, ਜਦਕਿ ਸਨੌਰ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਇਹ 5,000 ਤੋਂ ਵਧ ਕੇ 5,500 ਹੋ ਗਈ।",
    ),
    inferences: [
      {
        text: t(
          "The rise in the number of girls enrolled was larger in Sanaur than in Ghanaur.",
          "छात्राओं की संख्या में बढ़ोतरी घनौर की तुलना में सनौर में अधिक रही।",
          "ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਵਾਧਾ ਘਨੌਰ ਦੇ ਮੁਕਾਬਲੇ ਸਨੌਰ ਵਿੱਚ ਵੱਧ ਰਿਹਾ।",
        ),
        follows: true,
        why: t(
          "The number rose by 500 in Sanaur and by 400 in Ghanaur.",
          "सनौर में संख्या 500 बढ़ी और घनौर में 400।",
          "ਸਨੌਰ ਵਿੱਚ ਗਿਣਤੀ 500 ਵਧੀ ਅਤੇ ਘਨੌਰ ਵਿੱਚ 400।",
        ),
      },
      {
        text: t(
          "In percentage terms, the enrolment of girls rose twice as fast in Ghanaur as in Sanaur.",
          "प्रतिशत के हिसाब से घनौर में छात्राओं का दाखिला सनौर की तुलना में दोगुनी दर से बढ़ा।",
          "ਪ੍ਰਤੀਸ਼ਤ ਦੇ ਹਿਸਾਬ ਨਾਲ ਘਨੌਰ ਵਿੱਚ ਕੁੜੀਆਂ ਦਾ ਦਾਖ਼ਲਾ ਸਨੌਰ ਦੇ ਮੁਕਾਬਲੇ ਦੁੱਗਣੀ ਦਰ ਨਾਲ ਵਧਿਆ।",
        ),
        follows: true,
        why: t(
          "A rise of 400 on 2,000 is 20 per cent, while a rise of 500 on 5,000 is 10 per cent.",
          "2,000 पर 400 की बढ़त 20 प्रतिशत है, जबकि 5,000 पर 500 की बढ़त 10 प्रतिशत है।",
          "2,000 ਉੱਤੇ 400 ਦਾ ਵਾਧਾ 20 ਪ੍ਰਤੀਸ਼ਤ ਹੈ, ਜਦਕਿ 5,000 ਉੱਤੇ 500 ਦਾ ਵਾਧਾ 10 ਪ੍ਰਤੀਸ਼ਤ ਹੈ।",
        ),
      },
      {
        text: t(
          "Fewer girls are out of school in Ghanaur than in Sanaur.",
          "घनौर में सनौर की तुलना में कम लड़कियाँ विद्यालय से बाहर हैं।",
          "ਘਨੌਰ ਵਿੱਚ ਸਨੌਰ ਦੇ ਮੁਕਾਬਲੇ ਘੱਟ ਕੁੜੀਆਂ ਸਕੂਲ ਤੋਂ ਬਾਹਰ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The figures are only for girls enrolled in government schools; nothing is known about girls in private schools or not in school at all.",
          "आँकड़े केवल सरकारी विद्यालयों में दाखिल छात्राओं के हैं; निजी विद्यालयों में पढ़ने वाली या विद्यालय न जाने वाली लड़कियों के बारे में कुछ पता नहीं।",
          "ਅੰਕੜੇ ਸਿਰਫ਼ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਦਾਖ਼ਲ ਕੁੜੀਆਂ ਦੇ ਹਨ; ਨਿੱਜੀ ਸਕੂਲਾਂ ਵਿੱਚ ਪੜ੍ਹਨ ਵਾਲੀਆਂ ਜਾਂ ਸਕੂਲ ਨਾ ਜਾਣ ਵਾਲੀਆਂ ਕੁੜੀਆਂ ਬਾਰੇ ਕੁਝ ਪਤਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "At this pace, Ghanaur will soon have more girls enrolled than Sanaur.",
          "इसी रफ़्तार से घनौर में जल्द ही सनौर से अधिक छात्राएँ दाखिल होंगी।",
          "ਇਸੇ ਰਫ਼ਤਾਰ ਨਾਲ ਘਨੌਰ ਵਿੱਚ ਛੇਤੀ ਹੀ ਸਨੌਰ ਨਾਲੋਂ ਵੱਧ ਕੁੜੀਆਂ ਦਾਖ਼ਲ ਹੋਣਗੀਆਂ।",
        ),
        follows: false,
        why: t(
          "The statement gives the change for one year only and cannot tell us about later years; besides, Ghanaur's total is still far below Sanaur's.",
          "कथन केवल एक वर्ष का बदलाव बताता है, आगे के वर्षों के बारे में नहीं; साथ ही घनौर की कुल संख्या अभी सनौर से बहुत कम है।",
          "ਕਥਨ ਸਿਰਫ਼ ਇੱਕ ਸਾਲ ਦੀ ਤਬਦੀਲੀ ਦੱਸਦਾ ਹੈ, ਅਗਲੇ ਸਾਲਾਂ ਬਾਰੇ ਨਹੀਂ; ਨਾਲ ਹੀ ਘਨੌਰ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਅਜੇ ਸਨੌਰ ਨਾਲੋਂ ਬਹੁਤ ਘੱਟ ਹੈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------ */
  /* SIF-CP010: conditions                                        */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP010-KABADDI-FINAL",
    cp: "SIF-CP010",
    difficulty: "EASY",
    statement: t(
      "If it rains on Saturday, the final of the village kabaddi tournament in Rurka Kalan will be played on Sunday.",
      "यदि शनिवार को बारिश हुई तो रुड़का कलां में गाँव की कबड्डी प्रतियोगिता का अंतिम मुकाबला रविवार को खेला जाएगा।",
      "ਜੇ ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਮੀਂਹ ਪਿਆ ਤਾਂ ਰੁੜਕਾ ਕਲਾਂ ਵਿੱਚ ਪਿੰਡ ਦੇ ਕਬੱਡੀ ਮੁਕਾਬਲਿਆਂ ਦਾ ਆਖ਼ਰੀ ਮੁਕਾਬਲਾ ਐਤਵਾਰ ਨੂੰ ਖੇਡਿਆ ਜਾਵੇਗਾ।",
    ),
    inferences: [
      {
        text: t(
          "Rain on Saturday will not lead to the kabaddi final being called off altogether.",
          "शनिवार को बारिश होने पर भी कबड्डी का अंतिम मुकाबला रद्द नहीं होगा।",
          "ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਮੀਂਹ ਪੈਣ ਉੱਤੇ ਵੀ ਕਬੱਡੀ ਦਾ ਆਖ਼ਰੀ ਮੁਕਾਬਲਾ ਰੱਦ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The statement says that in case of rain on Saturday the final will still be played, on Sunday.",
          "कथन के अनुसार शनिवार को बारिश होने पर भी अंतिम मुकाबला खेला जाएगा, पर रविवार को।",
          "ਕਥਨ ਅਨੁਸਾਰ ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਮੀਂਹ ਪੈਣ ਉੱਤੇ ਵੀ ਆਖ਼ਰੀ ਮੁਕਾਬਲਾ ਖੇਡਿਆ ਜਾਵੇਗਾ, ਪਰ ਐਤਵਾਰ ਨੂੰ।",
        ),
      },
      {
        text: t(
          "A rainy Saturday means that the kabaddi final will be played the next day.",
          "शनिवार को बारिश होने का अर्थ है कि कबड्डी का अंतिम मुकाबला अगले दिन खेला जाएगा।",
          "ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਮੀਂਹ ਪੈਣ ਦਾ ਅਰਥ ਹੈ ਕਿ ਕਬੱਡੀ ਦਾ ਆਖ਼ਰੀ ਮੁਕਾਬਲਾ ਅਗਲੇ ਦਿਨ ਖੇਡਿਆ ਜਾਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The day after Saturday is Sunday, and the statement says the final will be played on Sunday if it rains on Saturday.",
          "शनिवार का अगला दिन रविवार है, और कथन के अनुसार शनिवार को बारिश होने पर अंतिम मुकाबला रविवार को होगा।",
          "ਸ਼ਨਿੱਚਰਵਾਰ ਤੋਂ ਅਗਲਾ ਦਿਨ ਐਤਵਾਰ ਹੈ, ਅਤੇ ਕਥਨ ਅਨੁਸਾਰ ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਮੀਂਹ ਪੈਣ ਉੱਤੇ ਆਖ਼ਰੀ ਮੁਕਾਬਲਾ ਐਤਵਾਰ ਨੂੰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The kabaddi final will be played on Sunday.",
          "कबड्डी का अंतिम मुकाबला रविवार को खेला जाएगा।",
          "ਕਬੱਡੀ ਦਾ ਆਖ਼ਰੀ ਮੁਕਾਬਲਾ ਐਤਵਾਰ ਨੂੰ ਖੇਡਿਆ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The statement links a Sunday final to rain on Saturday, and it does not say that it will rain.",
          "कथन रविवार के मुकाबले को शनिवार की बारिश से जोड़ता है, और यह नहीं कहता कि बारिश होगी ही।",
          "ਕਥਨ ਐਤਵਾਰ ਦੇ ਮੁਕਾਬਲੇ ਨੂੰ ਸ਼ਨਿੱਚਰਵਾਰ ਦੇ ਮੀਂਹ ਨਾਲ ਜੋੜਦਾ ਹੈ, ਅਤੇ ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਮੀਂਹ ਪਵੇਗਾ ਹੀ।",
        ),
      },
      {
        text: t(
          "The kabaddi ground in Rurka Kalan has no cover against rain.",
          "रुड़का कलां के कबड्डी मैदान में बारिश से बचाव का कोई प्रबंध नहीं है।",
          "ਰੁੜਕਾ ਕਲਾਂ ਦੇ ਕਬੱਡੀ ਮੈਦਾਨ ਵਿੱਚ ਮੀਂਹ ਤੋਂ ਬਚਾਅ ਦਾ ਕੋਈ ਪ੍ਰਬੰਧ ਨਹੀਂ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement says what will happen if it rains, not why; the state of the ground is our own guess.",
          "कथन बताता है कि बारिश होने पर क्या होगा, यह नहीं कि क्यों; मैदान की हालत हमारा अपना अनुमान है।",
          "ਕਥਨ ਦੱਸਦਾ ਹੈ ਕਿ ਮੀਂਹ ਪੈਣ ਉੱਤੇ ਕੀ ਹੋਵੇਗਾ, ਇਹ ਨਹੀਂ ਕਿ ਕਿਉਂ; ਮੈਦਾਨ ਦੀ ਹਾਲਤ ਸਾਡਾ ਆਪਣਾ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP010-DRIP-SUBSIDY",
    cp: "SIF-CP010",
    difficulty: "MEDIUM",
    statement: t(
      "A farmer will get the state subsidy on drip irrigation only if the application is made before 31 March.",
      "किसी किसान को टपक सिंचाई पर राज्य सरकार का अनुदान तभी मिलेगा जब आवेदन 31 मार्च से पहले किया गया हो।",
      "ਕਿਸੇ ਕਿਸਾਨ ਨੂੰ ਤੁਪਕਾ ਸਿੰਚਾਈ ਉੱਤੇ ਰਾਜ ਸਰਕਾਰ ਦੀ ਮਾਲੀ ਸਹਾਇਤਾ ਤਾਂ ਹੀ ਮਿਲੇਗੀ ਜੇ ਅਰਜ਼ੀ 31 ਮਾਰਚ ਤੋਂ ਪਹਿਲਾਂ ਦਿੱਤੀ ਗਈ ਹੋਵੇ।",
    ),
    inferences: [
      {
        text: t(
          "A farmer who applies in April, after the deadline, will not get this subsidy.",
          "समय-सीमा निकल जाने के बाद अप्रैल में आवेदन करने वाले किसान को यह अनुदान नहीं मिलेगा।",
          "ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਲੰਘ ਜਾਣ ਤੋਂ ਬਾਅਦ ਅਪ੍ਰੈਲ ਵਿੱਚ ਅਰਜ਼ੀ ਦੇਣ ਵਾਲੇ ਕਿਸਾਨ ਨੂੰ ਇਹ ਮਾਲੀ ਸਹਾਇਤਾ ਨਹੀਂ ਮਿਲੇਗੀ।",
        ),
        follows: true,
        why: t(
          "Applying before 31 March is a must, and an April application comes after that date.",
          "31 मार्च से पहले आवेदन करना अनिवार्य शर्त है, और अप्रैल का आवेदन इस तारीख के बाद का है।",
          "31 ਮਾਰਚ ਤੋਂ ਪਹਿਲਾਂ ਅਰਜ਼ੀ ਦੇਣਾ ਲਾਜ਼ਮੀ ਸ਼ਰਤ ਹੈ, ਅਤੇ ਅਪ੍ਰੈਲ ਦੀ ਅਰਜ਼ੀ ਇਸ ਤਾਰੀਖ਼ ਤੋਂ ਬਾਅਦ ਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every farmer who receives this subsidy applied before 31 March.",
          "यह अनुदान पाने वाले हर किसान ने 31 मार्च से पहले आवेदन किया था।",
          "ਇਹ ਮਾਲੀ ਸਹਾਇਤਾ ਲੈਣ ਵਾਲੇ ਹਰ ਕਿਸਾਨ ਨੇ 31 ਮਾਰਚ ਤੋਂ ਪਹਿਲਾਂ ਅਰਜ਼ੀ ਦਿੱਤੀ ਸੀ।",
        ),
        follows: true,
        why: t(
          "'Only if' means no one gets the subsidy without applying before 31 March, so anyone who got it must have applied in time.",
          "'तभी ... जब' का अर्थ है कि 31 मार्च से पहले आवेदन किए बिना किसी को अनुदान नहीं मिलता, इसलिए जिसे मिला उसने समय पर आवेदन किया होगा।",
          "'ਤਾਂ ਹੀ ... ਜੇ' ਦਾ ਅਰਥ ਹੈ ਕਿ 31 ਮਾਰਚ ਤੋਂ ਪਹਿਲਾਂ ਅਰਜ਼ੀ ਦਿੱਤੇ ਬਿਨਾਂ ਕਿਸੇ ਨੂੰ ਸਹਾਇਤਾ ਨਹੀਂ ਮਿਲਦੀ, ਇਸ ਲਈ ਜਿਸ ਨੂੰ ਮਿਲੀ ਉਸ ਨੇ ਸਮੇਂ ਸਿਰ ਅਰਜ਼ੀ ਦਿੱਤੀ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Every farmer who applies before 31 March will get the subsidy.",
          "31 मार्च से पहले आवेदन करने वाले हर किसान को अनुदान मिल जाएगा।",
          "31 ਮਾਰਚ ਤੋਂ ਪਹਿਲਾਂ ਅਰਜ਼ੀ ਦੇਣ ਵਾਲੇ ਹਰ ਕਿਸਾਨ ਨੂੰ ਮਾਲੀ ਸਹਾਇਤਾ ਮਿਲ ਜਾਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "'Only if' makes applying on time a necessary condition, not a sufficient one; there may be other conditions too.",
          "'तभी ... जब' समय पर आवेदन को ज़रूरी शर्त बनाता है, पर्याप्त शर्त नहीं; दूसरी शर्तें भी हो सकती हैं।",
          "'ਤਾਂ ਹੀ ... ਜੇ' ਸਮੇਂ ਸਿਰ ਅਰਜ਼ੀ ਨੂੰ ਜ਼ਰੂਰੀ ਸ਼ਰਤ ਬਣਾਉਂਦਾ ਹੈ, ਕਾਫ਼ੀ ਸ਼ਰਤ ਨਹੀਂ; ਹੋਰ ਸ਼ਰਤਾਂ ਵੀ ਹੋ ਸਕਦੀਆਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Only small farmers can get the subsidy on drip irrigation.",
          "टपक सिंचाई पर अनुदान केवल छोटे किसानों को मिल सकता है।",
          "ਤੁਪਕਾ ਸਿੰਚਾਈ ਉੱਤੇ ਮਾਲੀ ਸਹਾਇਤਾ ਸਿਰਫ਼ ਛੋਟੇ ਕਿਸਾਨਾਂ ਨੂੰ ਮਿਲ ਸਕਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The only condition the statement gives is the date of application; it says nothing about the size of the farm.",
          "कथन में केवल आवेदन की तारीख वाली शर्त है; खेत के आकार के बारे में कुछ नहीं कहा गया।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਅਰਜ਼ੀ ਦੀ ਤਾਰੀਖ਼ ਵਾਲੀ ਸ਼ਰਤ ਹੈ; ਖੇਤ ਦੇ ਆਕਾਰ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP010-ELECTRICITY-BILL",
    cp: "SIF-CP010",
    difficulty: "MEDIUM",
    statement: t(
      "Unless the monthly electricity bill is paid by the 10th of the month, the power corporation will add a late fee of 50 rupees to it.",
      "यदि मासिक बिजली बिल महीने की 10 तारीख तक नहीं भरा गया, तो बिजली निगम उसमें 50 रुपये का विलंब शुल्क जोड़ देगा।",
      "ਜੇ ਮਹੀਨਾਵਾਰ ਬਿਜਲੀ ਬਿੱਲ ਮਹੀਨੇ ਦੀ 10 ਤਾਰੀਖ਼ ਤੱਕ ਨਾ ਭਰਿਆ ਗਿਆ, ਤਾਂ ਬਿਜਲੀ ਨਿਗਮ ਉਸ ਵਿੱਚ 50 ਰੁਪਏ ਦੇਰੀ ਖ਼ਰਚਾ ਜੋੜ ਦੇਵੇਗਾ।",
    ),
    inferences: [
      {
        text: t(
          "A consumer who pays the bill on the 15th of the month will have to pay a late fee of 50 rupees.",
          "महीने की 15 तारीख को बिल भरने वाले उपभोक्ता को 50 रुपये विलंब शुल्क देना होगा।",
          "ਮਹੀਨੇ ਦੀ 15 ਤਾਰੀਖ਼ ਨੂੰ ਬਿੱਲ ਭਰਨ ਵਾਲੇ ਖਪਤਕਾਰ ਨੂੰ 50 ਰੁਪਏ ਦੇਰੀ ਖ਼ਰਚਾ ਦੇਣਾ ਪਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "Such a bill was not paid by the 10th, so the late fee of 50 rupees is added to it.",
          "ऐसा बिल 10 तारीख तक नहीं भरा गया, इसलिए उसमें 50 रुपये का विलंब शुल्क जुड़ जाएगा।",
          "ਅਜਿਹਾ ਬਿੱਲ 10 ਤਾਰੀਖ਼ ਤੱਕ ਨਹੀਂ ਭਰਿਆ ਗਿਆ, ਇਸ ਲਈ ਉਸ ਵਿੱਚ 50 ਰੁਪਏ ਦੇਰੀ ਖ਼ਰਚਾ ਜੁੜ ਜਾਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "A consumer can avoid the late fee only by paying the bill by the 10th.",
          "उपभोक्ता विलंब शुल्क से केवल 10 तारीख तक बिल भरकर ही बच सकता है।",
          "ਖਪਤਕਾਰ ਦੇਰੀ ਖ਼ਰਚੇ ਤੋਂ ਸਿਰਫ਼ 10 ਤਾਰੀਖ਼ ਤੱਕ ਬਿੱਲ ਭਰ ਕੇ ਹੀ ਬਚ ਸਕਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "If the bill is not paid by the 10th, the fee is always added; so paying by the 10th is the only way to escape it.",
          "10 तारीख तक बिल न भरने पर शुल्क जुड़ ही जाता है; इसलिए उससे बचने का एकमात्र तरीका 10 तारीख तक बिल भरना है।",
          "10 ਤਾਰੀਖ਼ ਤੱਕ ਬਿੱਲ ਨਾ ਭਰਨ ਉੱਤੇ ਖ਼ਰਚਾ ਜੁੜ ਹੀ ਜਾਂਦਾ ਹੈ; ਇਸ ਲਈ ਉਸ ਤੋਂ ਬਚਣ ਦਾ ਇੱਕੋ ਤਰੀਕਾ 10 ਤਾਰੀਖ਼ ਤੱਕ ਬਿੱਲ ਭਰਨਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The power supply of a consumer who pays after the 10th will be cut.",
          "10 तारीख के बाद बिल भरने वाले उपभोक्ता की बिजली आपूर्ति काट दी जाएगी।",
          "10 ਤਾਰੀਖ਼ ਤੋਂ ਬਾਅਦ ਬਿੱਲ ਭਰਨ ਵਾਲੇ ਖਪਤਕਾਰ ਦੀ ਬਿਜਲੀ ਕੱਟ ਦਿੱਤੀ ਜਾਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The only result of late payment given in the statement is the late fee of 50 rupees.",
          "कथन में देर से भुगतान का एकमात्र परिणाम 50 रुपये का विलंब शुल्क बताया गया है।",
          "ਕਥਨ ਵਿੱਚ ਦੇਰ ਨਾਲ ਭੁਗਤਾਨ ਦਾ ਇੱਕੋ ਨਤੀਜਾ 50 ਰੁਪਏ ਦੇਰੀ ਖ਼ਰਚਾ ਦੱਸਿਆ ਗਿਆ ਹੈ।",
        ),
      },
      {
        text: t(
          "A consumer who pays the bill by the 5th gets a discount.",
          "5 तारीख तक बिल भरने वाले उपभोक्ता को छूट मिलती है।",
          "5 ਤਾਰੀਖ਼ ਤੱਕ ਬਿੱਲ ਭਰਨ ਵਾਲੇ ਖਪਤਕਾਰ ਨੂੰ ਛੋਟ ਮਿਲਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement speaks only of a fee for paying late; it says nothing about a discount for paying early.",
          "कथन केवल देर से भुगतान पर शुल्क की बात करता है; जल्दी भुगतान पर किसी छूट का कोई ज़िक्र नहीं है।",
          "ਕਥਨ ਸਿਰਫ਼ ਦੇਰ ਨਾਲ ਭੁਗਤਾਨ ਉੱਤੇ ਖ਼ਰਚੇ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ; ਛੇਤੀ ਭੁਗਤਾਨ ਉੱਤੇ ਕਿਸੇ ਛੋਟ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP010-HEAT-ALERT",
    cp: "SIF-CP010",
    difficulty: "HARD",
    statement: t(
      "Whenever the maximum temperature in Sri Ganganagar crosses 45 degrees Celsius, the district administration issues a heat alert, and whenever a heat alert is issued, work at government construction sites in the district stops from noon to 4 p.m.",
      "जब भी श्रीगंगानगर का अधिकतम तापमान 45 डिग्री सेल्सियस से ऊपर जाता है, ज़िला प्रशासन लू की चेतावनी जारी करता है, और जब भी लू की चेतावनी जारी होती है, ज़िले में सरकारी निर्माण स्थलों पर दोपहर 12 बजे से शाम 4 बजे तक काम बंद रहता है।",
      "ਜਦੋਂ ਵੀ ਸ੍ਰੀਗੰਗਾਨਗਰ ਦਾ ਵੱਧ ਤੋਂ ਵੱਧ ਤਾਪਮਾਨ 45 ਡਿਗਰੀ ਸੈਲਸੀਅਸ ਤੋਂ ਉੱਪਰ ਜਾਂਦਾ ਹੈ, ਜ਼ਿਲ੍ਹਾ ਪ੍ਰਸ਼ਾਸਨ ਲੂ ਦੀ ਚਿਤਾਵਨੀ ਜਾਰੀ ਕਰਦਾ ਹੈ, ਅਤੇ ਜਦੋਂ ਵੀ ਲੂ ਦੀ ਚਿਤਾਵਨੀ ਜਾਰੀ ਹੁੰਦੀ ਹੈ, ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਸਰਕਾਰੀ ਉਸਾਰੀ ਥਾਵਾਂ ਉੱਤੇ ਦੁਪਹਿਰ 12 ਵਜੇ ਤੋਂ ਸ਼ਾਮ 4 ਵਜੇ ਤੱਕ ਕੰਮ ਬੰਦ ਰਹਿੰਦਾ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "On a day when the maximum temperature in Sri Ganganagar crosses 45 degrees Celsius, work at government construction sites stops from noon to 4 p.m.",
          "जिस दिन श्रीगंगानगर का अधिकतम तापमान 45 डिग्री सेल्सियस से ऊपर जाता है, उस दिन सरकारी निर्माण स्थलों पर दोपहर 12 से शाम 4 बजे तक काम बंद रहता है।",
          "ਜਿਸ ਦਿਨ ਸ੍ਰੀਗੰਗਾਨਗਰ ਦਾ ਵੱਧ ਤੋਂ ਵੱਧ ਤਾਪਮਾਨ 45 ਡਿਗਰੀ ਸੈਲਸੀਅਸ ਤੋਂ ਉੱਪਰ ਜਾਂਦਾ ਹੈ, ਉਸ ਦਿਨ ਸਰਕਾਰੀ ਉਸਾਰੀ ਥਾਵਾਂ ਉੱਤੇ ਦੁਪਹਿਰ 12 ਤੋਂ ਸ਼ਾਮ 4 ਵਜੇ ਤੱਕ ਕੰਮ ਬੰਦ ਰਹਿੰਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Crossing 45 degrees always brings a heat alert, and a heat alert always stops this work, so the first leads to the last.",
          "45 डिग्री पार होने पर चेतावनी जारी होती ही है, और चेतावनी जारी होने पर यह काम बंद होता ही है; इसलिए पहली बात से आख़िरी बात निकलती है।",
          "45 ਡਿਗਰੀ ਪਾਰ ਹੋਣ ਉੱਤੇ ਚਿਤਾਵਨੀ ਜਾਰੀ ਹੁੰਦੀ ਹੀ ਹੈ, ਅਤੇ ਚਿਤਾਵਨੀ ਜਾਰੀ ਹੋਣ ਉੱਤੇ ਇਹ ਕੰਮ ਬੰਦ ਹੁੰਦਾ ਹੀ ਹੈ; ਇਸ ਲਈ ਪਹਿਲੀ ਗੱਲ ਤੋਂ ਆਖ਼ਰੀ ਗੱਲ ਨਿਕਲਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "If work at government construction sites went on at 2 p.m. on a day, no heat alert had been issued for that day.",
          "यदि किसी दिन दोपहर 2 बजे सरकारी निर्माण स्थलों पर काम चल रहा था, तो उस दिन लू की चेतावनी जारी नहीं हुई थी।",
          "ਜੇ ਕਿਸੇ ਦਿਨ ਦੁਪਹਿਰ 2 ਵਜੇ ਸਰਕਾਰੀ ਉਸਾਰੀ ਥਾਵਾਂ ਉੱਤੇ ਕੰਮ ਚੱਲ ਰਿਹਾ ਸੀ, ਤਾਂ ਉਸ ਦਿਨ ਲੂ ਦੀ ਚਿਤਾਵਨੀ ਜਾਰੀ ਨਹੀਂ ਹੋਈ ਸੀ।",
        ),
        follows: true,
        why: t(
          "Whenever an alert is issued, this work stops from noon to 4 p.m.; if work was going on at 2 p.m., there cannot have been an alert.",
          "चेतावनी जारी होने पर यह काम दोपहर 12 से 4 बजे तक बंद रहता ही है; यदि 2 बजे काम चल रहा था, तो चेतावनी जारी हुई ही नहीं होगी।",
          "ਚਿਤਾਵਨੀ ਜਾਰੀ ਹੋਣ ਉੱਤੇ ਇਹ ਕੰਮ ਦੁਪਹਿਰ 12 ਤੋਂ 4 ਵਜੇ ਤੱਕ ਬੰਦ ਰਹਿੰਦਾ ਹੀ ਹੈ; ਜੇ 2 ਵਜੇ ਕੰਮ ਚੱਲ ਰਿਹਾ ਸੀ, ਤਾਂ ਚਿਤਾਵਨੀ ਜਾਰੀ ਹੋਈ ਹੀ ਨਹੀਂ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "If work at government construction sites stopped from noon to 4 p.m. on a day, the temperature that day must have crossed 45 degrees Celsius.",
          "यदि किसी दिन सरकारी निर्माण स्थलों पर दोपहर 12 से 4 बजे तक काम बंद रहा, तो उस दिन तापमान अवश्य 45 डिग्री सेल्सियस से ऊपर गया होगा।",
          "ਜੇ ਕਿਸੇ ਦਿਨ ਸਰਕਾਰੀ ਉਸਾਰੀ ਥਾਵਾਂ ਉੱਤੇ ਦੁਪਹਿਰ 12 ਤੋਂ 4 ਵਜੇ ਤੱਕ ਕੰਮ ਬੰਦ ਰਿਹਾ, ਤਾਂ ਉਸ ਦਿਨ ਤਾਪਮਾਨ ਜ਼ਰੂਰ 45 ਡਿਗਰੀ ਸੈਲਸੀਅਸ ਤੋਂ ਉੱਪਰ ਗਿਆ ਹੋਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The rules run in one direction only; the work may stop, or an alert may be issued, for other reasons too.",
          "ये नियम केवल एक दिशा में चलते हैं; काम किसी और कारण से भी बंद हो सकता है, और चेतावनी भी किसी और कारण से जारी हो सकती है।",
          "ਇਹ ਨਿਯਮ ਸਿਰਫ਼ ਇੱਕ ਪਾਸੇ ਚੱਲਦੇ ਹਨ; ਕੰਮ ਕਿਸੇ ਹੋਰ ਕਾਰਨ ਕਰਕੇ ਵੀ ਬੰਦ ਹੋ ਸਕਦਾ ਹੈ, ਅਤੇ ਚਿਤਾਵਨੀ ਵੀ ਕਿਸੇ ਹੋਰ ਕਾਰਨ ਕਰਕੇ ਜਾਰੀ ਹੋ ਸਕਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "On a day when the maximum temperature is 44 degrees Celsius, no heat alert will be issued in the district.",
          "जिस दिन अधिकतम तापमान 44 डिग्री सेल्सियस हो, उस दिन ज़िले में लू की चेतावनी जारी नहीं होगी।",
          "ਜਿਸ ਦਿਨ ਵੱਧ ਤੋਂ ਵੱਧ ਤਾਪਮਾਨ 44 ਡਿਗਰੀ ਸੈਲਸੀਅਸ ਹੋਵੇ, ਉਸ ਦਿਨ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਲੂ ਦੀ ਚਿਤਾਵਨੀ ਜਾਰੀ ਨਹੀਂ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The statement says what happens above 45 degrees; it does not say that an alert is never issued at a lower temperature.",
          "कथन बताता है कि 45 डिग्री से ऊपर क्या होता है; यह नहीं कहता कि इससे कम तापमान पर चेतावनी कभी जारी नहीं होती।",
          "ਕਥਨ ਦੱਸਦਾ ਹੈ ਕਿ 45 ਡਿਗਰੀ ਤੋਂ ਉੱਪਰ ਕੀ ਹੁੰਦਾ ਹੈ; ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਇਸ ਤੋਂ ਘੱਟ ਤਾਪਮਾਨ ਉੱਤੇ ਚਿਤਾਵਨੀ ਕਦੇ ਜਾਰੀ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP010-STREET-VENDORS",
    cp: "SIF-CP010",
    difficulty: "HARD",
    statement: t(
      "Street vendors may set up stalls in the Sector 17 market of Chandigarh after 5 p.m., provided that they hold a valid vending certificate; no stall may stay in the market after 10 p.m.",
      "चंडीगढ़ के सेक्टर 17 बाज़ार में रेहड़ी-पटरी वाले शाम 5 बजे के बाद दुकान लगा सकते हैं, बशर्ते उनके पास वैध विक्रय प्रमाणपत्र हो; रात 10 बजे के बाद कोई भी दुकान बाज़ार में नहीं रह सकती।",
      "ਚੰਡੀਗੜ੍ਹ ਦੇ ਸੈਕਟਰ 17 ਬਾਜ਼ਾਰ ਵਿੱਚ ਰੇਹੜੀ-ਫੜ੍ਹੀ ਵਾਲੇ ਸ਼ਾਮ 5 ਵਜੇ ਤੋਂ ਬਾਅਦ ਆਪਣੀ ਫੜ੍ਹੀ ਲਾ ਸਕਦੇ ਹਨ, ਬਸ਼ਰਤੇ ਉਨ੍ਹਾਂ ਕੋਲ ਵੈਧ ਵਿਕਰੀ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਹੋਵੇ; ਰਾਤ 10 ਵਜੇ ਤੋਂ ਬਾਅਦ ਕੋਈ ਵੀ ਫੜ੍ਹੀ ਬਾਜ਼ਾਰ ਵਿੱਚ ਨਹੀਂ ਰਹਿ ਸਕਦੀ।",
    ),
    inferences: [
      {
        text: t(
          "A vendor without a valid vending certificate cannot set up a stall in the market at 7 p.m.",
          "वैध विक्रय प्रमाणपत्र के बिना कोई रेहड़ी-पटरी वाला शाम 7 बजे बाज़ार में दुकान नहीं लगा सकता।",
          "ਵੈਧ ਵਿਕਰੀ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਤੋਂ ਬਿਨਾਂ ਕੋਈ ਰੇਹੜੀ-ਫੜ੍ਹੀ ਵਾਲਾ ਸ਼ਾਮ 7 ਵਜੇ ਬਾਜ਼ਾਰ ਵਿੱਚ ਫੜ੍ਹੀ ਨਹੀਂ ਲਾ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "'Provided that' makes a valid certificate a must for setting up a stall after 5 p.m., and 7 p.m. is after 5 p.m.",
          "'बशर्ते' का अर्थ है कि शाम 5 बजे के बाद दुकान लगाने के लिए वैध प्रमाणपत्र ज़रूरी है, और 7 बजे का समय 5 बजे के बाद है।",
          "'ਬਸ਼ਰਤੇ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਸ਼ਾਮ 5 ਵਜੇ ਤੋਂ ਬਾਅਦ ਫੜ੍ਹੀ ਲਾਉਣ ਲਈ ਵੈਧ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਜ਼ਰੂਰੀ ਹੈ, ਅਤੇ 7 ਵਜੇ ਦਾ ਸਮਾਂ 5 ਵਜੇ ਤੋਂ ਬਾਅਦ ਹੈ।",
        ),
      },
      {
        text: t(
          "A vendor with a valid certificate who sets up a stall at 6 p.m. must remove it by 10 p.m.",
          "वैध प्रमाणपत्र वाले जिस विक्रेता ने शाम 6 बजे दुकान लगाई, उसे रात 10 बजे तक दुकान हटानी होगी।",
          "ਵੈਧ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਵਾਲੇ ਜਿਸ ਵਿਕਰੇਤਾ ਨੇ ਸ਼ਾਮ 6 ਵਜੇ ਫੜ੍ਹੀ ਲਾਈ, ਉਸ ਨੂੰ ਰਾਤ 10 ਵਜੇ ਤੱਕ ਫੜ੍ਹੀ ਹਟਾਉਣੀ ਪਵੇਗੀ।",
        ),
        follows: true,
        why: t(
          "No stall may stay in the market after 10 p.m., whether or not the vendor holds a certificate.",
          "रात 10 बजे के बाद कोई भी दुकान बाज़ार में नहीं रह सकती, चाहे विक्रेता के पास प्रमाणपत्र हो या न हो।",
          "ਰਾਤ 10 ਵਜੇ ਤੋਂ ਬਾਅਦ ਕੋਈ ਵੀ ਫੜ੍ਹੀ ਬਾਜ਼ਾਰ ਵਿੱਚ ਨਹੀਂ ਰਹਿ ਸਕਦੀ, ਭਾਵੇਂ ਵਿਕਰੇਤਾ ਕੋਲ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਹੋਵੇ ਜਾਂ ਨਾ।",
        ),
      },
      {
        text: t(
          "A vendor with a valid certificate may keep a stall in the market till midnight.",
          "वैध प्रमाणपत्र वाला विक्रेता आधी रात तक बाज़ार में दुकान रख सकता है।",
          "ਵੈਧ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਵਾਲਾ ਵਿਕਰੇਤਾ ਅੱਧੀ ਰਾਤ ਤੱਕ ਬਾਜ਼ਾਰ ਵਿੱਚ ਫੜ੍ਹੀ ਰੱਖ ਸਕਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The certificate allows a stall after 5 p.m., but the 10 p.m. limit applies to every stall.",
          "प्रमाणपत्र से शाम 5 बजे के बाद दुकान लगाने की अनुमति मिलती है, पर रात 10 बजे की सीमा हर दुकान पर लागू है।",
          "ਪ੍ਰਮਾਣ-ਪੱਤਰ ਨਾਲ ਸ਼ਾਮ 5 ਵਜੇ ਤੋਂ ਬਾਅਦ ਫੜ੍ਹੀ ਲਾਉਣ ਦੀ ਇਜਾਜ਼ਤ ਮਿਲਦੀ ਹੈ, ਪਰ ਰਾਤ 10 ਵਜੇ ਦੀ ਹੱਦ ਹਰ ਫੜ੍ਹੀ ਉੱਤੇ ਲਾਗੂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every vendor with a valid certificate sets up a stall in the Sector 17 market in the evening.",
          "वैध प्रमाणपत्र वाला हर विक्रेता शाम को सेक्टर 17 बाज़ार में दुकान लगाता है।",
          "ਵੈਧ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਵਾਲਾ ਹਰ ਵਿਕਰੇਤਾ ਸ਼ਾਮ ਨੂੰ ਸੈਕਟਰ 17 ਬਾਜ਼ਾਰ ਵਿੱਚ ਫੜ੍ਹੀ ਲਾਉਂਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The rule only allows such vendors to set up stalls; it does not say that all of them actually do.",
          "नियम ऐसे विक्रेताओं को केवल दुकान लगाने की अनुमति देता है; यह नहीं कहता कि वे सब सचमुच दुकान लगाते हैं।",
          "ਨਿਯਮ ਅਜਿਹੇ ਵਿਕਰੇਤਿਆਂ ਨੂੰ ਸਿਰਫ਼ ਫੜ੍ਹੀ ਲਾਉਣ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ; ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਉਹ ਸਾਰੇ ਸੱਚਮੁੱਚ ਫੜ੍ਹੀ ਲਾਉਂਦੇ ਹਨ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------ */
  /* SIF-CP011: multiple factors                                  */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP011-STATE-SCHOLARSHIP",
    cp: "SIF-CP011",
    difficulty: "MEDIUM",
    statement: t(
      "A state scholarship is given only to students who scored at least 80 per cent in Class 12 and whose family income is below 2.5 lakh rupees a year. Ravi scored 85 per cent in Class 12, and Ravi's family earns 3 lakh rupees a year. Meena scored 78 per cent in Class 12, and Meena's family earns 1.8 lakh rupees a year.",
      "राज्य छात्रवृत्ति केवल उन्हीं विद्यार्थियों को दी जाती है जिन्होंने बारहवीं कक्षा में कम से कम 80 प्रतिशत अंक प्राप्त किए हों और जिनके परिवार की वार्षिक आय 2.5 लाख रुपये से कम हो। रवि ने बारहवीं में 85 प्रतिशत अंक प्राप्त किए, और रवि के परिवार की वार्षिक आय 3 लाख रुपये है। मीना ने बारहवीं में 78 प्रतिशत अंक प्राप्त किए, और मीना के परिवार की वार्षिक आय 1.8 लाख रुपये है।",
      "ਰਾਜ ਵਜ਼ੀਫ਼ਾ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਨੇ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 80 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਲਏ ਹੋਣ ਅਤੇ ਜਿਨ੍ਹਾਂ ਦੇ ਪਰਿਵਾਰ ਦੀ ਸਾਲਾਨਾ ਆਮਦਨ 2.5 ਲੱਖ ਰੁਪਏ ਤੋਂ ਘੱਟ ਹੋਵੇ। ਰਵੀ ਨੇ ਬਾਰ੍ਹਵੀਂ ਵਿੱਚ 85 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਲਏ, ਅਤੇ ਰਵੀ ਦੇ ਪਰਿਵਾਰ ਦੀ ਸਾਲਾਨਾ ਆਮਦਨ 3 ਲੱਖ ਰੁਪਏ ਹੈ। ਮੀਨਾ ਨੇ ਬਾਰ੍ਹਵੀਂ ਵਿੱਚ 78 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਲਏ, ਅਤੇ ਮੀਨਾ ਦੇ ਪਰਿਵਾਰ ਦੀ ਸਾਲਾਨਾ ਆਮਦਨ 1.8 ਲੱਖ ਰੁਪਏ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "Ravi cannot get the state scholarship.",
          "रवि को राज्य छात्रवृत्ति नहीं मिल सकती।",
          "ਰਵੀ ਨੂੰ ਰਾਜ ਵਜ਼ੀਫ਼ਾ ਨਹੀਂ ਮਿਲ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "Ravi's marks are high enough, but the family income of 3 lakh rupees is not below 2.5 lakh rupees.",
          "रवि के अंक पर्याप्त हैं, पर परिवार की 3 लाख रुपये की आय 2.5 लाख रुपये से कम नहीं है।",
          "ਰਵੀ ਦੇ ਅੰਕ ਕਾਫ਼ੀ ਹਨ, ਪਰ ਪਰਿਵਾਰ ਦੀ 3 ਲੱਖ ਰੁਪਏ ਦੀ ਆਮਦਨ 2.5 ਲੱਖ ਰੁਪਏ ਤੋਂ ਘੱਟ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Meena does not qualify for the state scholarship.",
          "मीना राज्य छात्रवृत्ति के लिए योग्य नहीं है।",
          "ਮੀਨਾ ਰਾਜ ਵਜ਼ੀਫ਼ੇ ਲਈ ਯੋਗ ਨਹੀਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Meena's family income is low enough, but 78 per cent is less than the required 80 per cent.",
          "मीना के परिवार की आय शर्त के अनुसार कम है, पर 78 प्रतिशत अंक ज़रूरी 80 प्रतिशत से कम हैं।",
          "ਮੀਨਾ ਦੇ ਪਰਿਵਾਰ ਦੀ ਆਮਦਨ ਸ਼ਰਤ ਅਨੁਸਾਰ ਘੱਟ ਹੈ, ਪਰ 78 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਲੋੜੀਂਦੇ 80 ਪ੍ਰਤੀਸ਼ਤ ਨਾਲੋਂ ਘੱਟ ਹਨ।",
        ),
      },
      {
        text: t(
          "Ravi qualifies for the scholarship because Ravi scored more than 80 per cent.",
          "रवि छात्रवृत्ति के लिए योग्य है क्योंकि रवि ने 80 प्रतिशत से अधिक अंक प्राप्त किए।",
          "ਰਵੀ ਵਜ਼ੀਫ਼ੇ ਲਈ ਯੋਗ ਹੈ ਕਿਉਂਕਿ ਰਵੀ ਨੇ 80 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵੱਧ ਅੰਕ ਲਏ।",
        ),
        follows: false,
        why: t(
          "Both conditions must be met; good marks alone are not enough when the family income is 3 lakh rupees.",
          "दोनों शर्तें पूरी होनी चाहिए; परिवार की आय 3 लाख रुपये होने पर केवल अच्छे अंक काफ़ी नहीं हैं।",
          "ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ; ਪਰਿਵਾਰ ਦੀ ਆਮਦਨ 3 ਲੱਖ ਰੁਪਏ ਹੋਣ ਉੱਤੇ ਸਿਰਫ਼ ਚੰਗੇ ਅੰਕ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Any student whose family earns less than 2.5 lakh rupees a year will get the scholarship.",
          "जिस भी विद्यार्थी के परिवार की वार्षिक आय 2.5 लाख रुपये से कम है, उसे छात्रवृत्ति मिल जाएगी।",
          "ਜਿਸ ਵੀ ਵਿਦਿਆਰਥੀ ਦੇ ਪਰਿਵਾਰ ਦੀ ਸਾਲਾਨਾ ਆਮਦਨ 2.5 ਲੱਖ ਰੁਪਏ ਤੋਂ ਘੱਟ ਹੈ, ਉਸ ਨੂੰ ਵਜ਼ੀਫ਼ਾ ਮਿਲ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Low income is only one condition; the student must also have at least 80 per cent marks, as Meena's case shows.",
          "कम आय केवल एक शर्त है; विद्यार्थी के कम से कम 80 प्रतिशत अंक भी होने चाहिए, जैसा मीना के उदाहरण से स्पष्ट है।",
          "ਘੱਟ ਆਮਦਨ ਸਿਰਫ਼ ਇੱਕ ਸ਼ਰਤ ਹੈ; ਵਿਦਿਆਰਥੀ ਦੇ ਘੱਟੋ-ਘੱਟ 80 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਵੀ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ, ਜਿਵੇਂ ਮੀਨਾ ਦੀ ਮਿਸਾਲ ਤੋਂ ਸਾਫ਼ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP011-CROP-LOAN",
    cp: "SIF-CP011",
    difficulty: "MEDIUM",
    statement: t(
      "A cooperative bank gives crop loans at a lower rate of interest only to farmers who own not more than 5 acres of land and have fully repaid their previous loan. Jaspal owns 4 acres and has fully repaid the previous loan. Kuldeep owns 7 acres and has no loan pending.",
      "एक सहकारी बैंक कम ब्याज दर पर फसल ऋण केवल उन्हीं किसानों को देता है जिनके पास 5 एकड़ से अधिक भूमि न हो और जिन्होंने अपना पिछला ऋण पूरा चुका दिया हो। जसपाल के पास 4 एकड़ भूमि है और जसपाल ने पिछला ऋण पूरा चुका दिया है। कुलदीप के पास 7 एकड़ भूमि है और कोई ऋण बकाया नहीं है।",
      "ਇੱਕ ਸਹਿਕਾਰੀ ਬੈਂਕ ਘੱਟ ਵਿਆਜ ਦਰ ਉੱਤੇ ਫ਼ਸਲੀ ਕਰਜ਼ਾ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਕਿਸਾਨਾਂ ਨੂੰ ਦਿੰਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਕੋਲ 5 ਏਕੜ ਤੋਂ ਵੱਧ ਜ਼ਮੀਨ ਨਾ ਹੋਵੇ ਅਤੇ ਜਿਨ੍ਹਾਂ ਨੇ ਆਪਣਾ ਪਿਛਲਾ ਕਰਜ਼ਾ ਪੂਰਾ ਮੋੜ ਦਿੱਤਾ ਹੋਵੇ। ਜਸਪਾਲ ਕੋਲ 4 ਏਕੜ ਜ਼ਮੀਨ ਹੈ ਅਤੇ ਜਸਪਾਲ ਨੇ ਪਿਛਲਾ ਕਰਜ਼ਾ ਪੂਰਾ ਮੋੜ ਦਿੱਤਾ ਹੈ। ਕੁਲਦੀਪ ਕੋਲ 7 ਏਕੜ ਜ਼ਮੀਨ ਹੈ ਅਤੇ ਕੋਈ ਕਰਜ਼ਾ ਬਕਾਇਆ ਨਹੀਂ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "Kuldeep cannot get a crop loan from this bank at the lower rate of interest.",
          "कुलदीप को इस बैंक से कम ब्याज दर पर फसल ऋण नहीं मिल सकता।",
          "ਕੁਲਦੀਪ ਨੂੰ ਇਸ ਬੈਂਕ ਤੋਂ ਘੱਟ ਵਿਆਜ ਦਰ ਉੱਤੇ ਫ਼ਸਲੀ ਕਰਜ਼ਾ ਨਹੀਂ ਮਿਲ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "Kuldeep has no pending loan, but owns 7 acres, which is more than the limit of 5 acres.",
          "कुलदीप पर कोई ऋण बकाया नहीं है, पर उनके पास 7 एकड़ भूमि है, जो 5 एकड़ की सीमा से अधिक है।",
          "ਕੁਲਦੀਪ ਸਿਰ ਕੋਈ ਕਰਜ਼ਾ ਬਕਾਇਆ ਨਹੀਂ, ਪਰ ਉਨ੍ਹਾਂ ਕੋਲ 7 ਏਕੜ ਜ਼ਮੀਨ ਹੈ, ਜੋ 5 ਏਕੜ ਦੀ ਹੱਦ ਤੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "Jaspal meets both conditions for a crop loan at the lower rate.",
          "कम ब्याज दर वाले फसल ऋण की दोनों शर्तें जसपाल के मामले में पूरी होती हैं।",
          "ਘੱਟ ਵਿਆਜ ਦਰ ਵਾਲੇ ਫ਼ਸਲੀ ਕਰਜ਼ੇ ਦੀਆਂ ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਜਸਪਾਲ ਦੇ ਮਾਮਲੇ ਵਿੱਚ ਪੂਰੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।",
        ),
        follows: true,
        why: t(
          "Jaspal owns 4 acres, which is within the limit of 5 acres, and has fully repaid the previous loan.",
          "जसपाल के पास 4 एकड़ भूमि है, जो 5 एकड़ की सीमा के भीतर है, और पिछला ऋण पूरा चुकाया जा चुका है।",
          "ਜਸਪਾਲ ਕੋਲ 4 ਏਕੜ ਜ਼ਮੀਨ ਹੈ, ਜੋ 5 ਏਕੜ ਦੀ ਹੱਦ ਦੇ ਅੰਦਰ ਹੈ, ਅਤੇ ਪਿਛਲਾ ਕਰਜ਼ਾ ਪੂਰਾ ਮੋੜਿਆ ਜਾ ਚੁੱਕਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Kuldeep cannot get any crop loan from this bank.",
          "कुलदीप को इस बैंक से कोई भी फसल ऋण नहीं मिल सकता।",
          "ਕੁਲਦੀਪ ਨੂੰ ਇਸ ਬੈਂਕ ਤੋਂ ਕੋਈ ਵੀ ਫ਼ਸਲੀ ਕਰਜ਼ਾ ਨਹੀਂ ਮਿਲ ਸਕਦਾ।",
        ),
        follows: false,
        why: t(
          "The conditions are only for loans at the lower rate; the statement says nothing about loans at the normal rate.",
          "ये शर्तें केवल कम ब्याज दर वाले ऋण के लिए हैं; सामान्य दर वाले ऋण के बारे में कथन कुछ नहीं कहता।",
          "ਇਹ ਸ਼ਰਤਾਂ ਸਿਰਫ਼ ਘੱਟ ਵਿਆਜ ਦਰ ਵਾਲੇ ਕਰਜ਼ੇ ਲਈ ਹਨ; ਆਮ ਦਰ ਵਾਲੇ ਕਰਜ਼ੇ ਬਾਰੇ ਕਥਨ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "Jaspal has taken a crop loan at the lower rate this year.",
          "जसपाल ने इस वर्ष कम ब्याज दर पर फसल ऋण लिया है।",
          "ਜਸਪਾਲ ਨੇ ਇਸ ਸਾਲ ਘੱਟ ਵਿਆਜ ਦਰ ਉੱਤੇ ਫ਼ਸਲੀ ਕਰਜ਼ਾ ਲਿਆ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Meeting the conditions only makes Jaspal eligible; the statement does not say that Jaspal applied for or took such a loan.",
          "शर्तें पूरी होने का अर्थ केवल पात्रता है; कथन यह नहीं कहता कि जसपाल ने ऐसे ऋण के लिए आवेदन किया या ऋण लिया।",
          "ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹੋਣ ਦਾ ਅਰਥ ਸਿਰਫ਼ ਯੋਗਤਾ ਹੈ; ਕਥਨ ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਜਸਪਾਲ ਨੇ ਅਜਿਹੇ ਕਰਜ਼ੇ ਲਈ ਅਰਜ਼ੀ ਦਿੱਤੀ ਜਾਂ ਕਰਜ਼ਾ ਲਿਆ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP011-HOUSING-FLATS",
    cp: "SIF-CP011",
    difficulty: "HARD",
    statement: t(
      "Under a housing scheme of the Amritsar municipal corporation, a flat can be allotted only to an applicant who has lived in the city for at least five years, does not own a house anywhere, and has a family income below 3 lakh rupees a year. Nirmal has lived in Amritsar for eight years and owns no house. Sukhdev owns a house in a village, and Sukhdev's family income is 2 lakh rupees a year.",
      "अमृतसर नगर निगम की एक आवास योजना में आवास केवल उसी आवेदक को आवंटित किया जा सकता है जो कम से कम पाँच वर्ष से शहर में रह रहा हो, जिसके पास कहीं भी अपना घर न हो, और जिसके परिवार की वार्षिक आय 3 लाख रुपये से कम हो। निर्मल को अमृतसर में रहते हुए आठ वर्ष हो गए हैं और उनके पास अपना कोई घर नहीं है। सुखदेव का एक गाँव में अपना घर है, और सुखदेव के परिवार की वार्षिक आय 2 लाख रुपये है।",
      "ਅੰਮ੍ਰਿਤਸਰ ਨਗਰ ਨਿਗਮ ਦੀ ਇੱਕ ਰਿਹਾਇਸ਼ੀ ਯੋਜਨਾ ਵਿੱਚ ਮਕਾਨ ਸਿਰਫ਼ ਉਸੇ ਬਿਨੈਕਾਰ ਨੂੰ ਦਿੱਤਾ ਜਾ ਸਕਦਾ ਹੈ ਜੋ ਘੱਟੋ-ਘੱਟ ਪੰਜ ਸਾਲ ਤੋਂ ਸ਼ਹਿਰ ਵਿੱਚ ਰਹਿ ਰਿਹਾ ਹੋਵੇ, ਜਿਸ ਕੋਲ ਕਿਤੇ ਵੀ ਆਪਣਾ ਘਰ ਨਾ ਹੋਵੇ, ਅਤੇ ਜਿਸ ਦੇ ਪਰਿਵਾਰ ਦੀ ਸਾਲਾਨਾ ਆਮਦਨ 3 ਲੱਖ ਰੁਪਏ ਤੋਂ ਘੱਟ ਹੋਵੇ। ਨਿਰਮਲ ਨੂੰ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਰਹਿੰਦਿਆਂ ਅੱਠ ਸਾਲ ਹੋ ਗਏ ਹਨ ਅਤੇ ਉਨ੍ਹਾਂ ਕੋਲ ਆਪਣਾ ਕੋਈ ਘਰ ਨਹੀਂ ਹੈ। ਸੁਖਦੇਵ ਦਾ ਇੱਕ ਪਿੰਡ ਵਿੱਚ ਆਪਣਾ ਘਰ ਹੈ, ਅਤੇ ਸੁਖਦੇਵ ਦੇ ਪਰਿਵਾਰ ਦੀ ਸਾਲਾਨਾ ਆਮਦਨ 2 ਲੱਖ ਰੁਪਏ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "Sukhdev cannot be allotted a flat under this scheme.",
          "इस योजना में सुखदेव को आवास आवंटित नहीं किया जा सकता।",
          "ਇਸ ਯੋਜਨਾ ਵਿੱਚ ਸੁਖਦੇਵ ਨੂੰ ਮਕਾਨ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "Sukhdev's income is within the limit, but the scheme is only for those who own no house anywhere, and Sukhdev owns one in a village.",
          "सुखदेव की आय सीमा के भीतर है, पर योजना केवल उनके लिए है जिनका कहीं भी अपना घर न हो, और सुखदेव का एक गाँव में घर है।",
          "ਸੁਖਦੇਵ ਦੀ ਆਮਦਨ ਹੱਦ ਦੇ ਅੰਦਰ ਹੈ, ਪਰ ਯੋਜਨਾ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਲਈ ਹੈ ਜਿਨ੍ਹਾਂ ਦਾ ਕਿਤੇ ਵੀ ਆਪਣਾ ਘਰ ਨਾ ਹੋਵੇ, ਅਤੇ ਸੁਖਦੇਵ ਦਾ ਇੱਕ ਪਿੰਡ ਵਿੱਚ ਘਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "Nirmal meets both the residence condition and the no-house condition of the scheme.",
          "योजना की निवास वाली शर्त और घर न होने वाली शर्त, दोनों निर्मल के मामले में पूरी होती हैं।",
          "ਯੋਜਨਾ ਦੀ ਰਿਹਾਇਸ਼ ਵਾਲੀ ਸ਼ਰਤ ਅਤੇ ਘਰ ਨਾ ਹੋਣ ਵਾਲੀ ਸ਼ਰਤ, ਦੋਵੇਂ ਨਿਰਮਲ ਦੇ ਮਾਮਲੇ ਵਿੱਚ ਪੂਰੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।",
        ),
        follows: true,
        why: t(
          "Eight years in Amritsar is more than five years, and Nirmal owns no house.",
          "अमृतसर में आठ वर्ष पाँच वर्ष से अधिक हैं, और निर्मल के पास अपना कोई घर नहीं है।",
          "ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਅੱਠ ਸਾਲ ਪੰਜ ਸਾਲਾਂ ਤੋਂ ਵੱਧ ਹਨ, ਅਤੇ ਨਿਰਮਲ ਕੋਲ ਆਪਣਾ ਕੋਈ ਘਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Nirmal will be allotted a flat under the scheme.",
          "इस योजना में निर्मल को आवास आवंटित किया जाएगा।",
          "ਇਸ ਯੋਜਨਾ ਵਿੱਚ ਨਿਰਮਲ ਨੂੰ ਮਕਾਨ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Nirmal's family income is not known, so the third condition cannot be checked; and even meeting all conditions would not promise a flat.",
          "निर्मल के परिवार की आय का पता नहीं है, इसलिए तीसरी शर्त जाँची नहीं जा सकती; और सभी शर्तें पूरी होने पर भी आवास मिलना पक्का नहीं होता।",
          "ਨਿਰਮਲ ਦੇ ਪਰਿਵਾਰ ਦੀ ਆਮਦਨ ਦਾ ਪਤਾ ਨਹੀਂ, ਇਸ ਲਈ ਤੀਜੀ ਸ਼ਰਤ ਜਾਂਚੀ ਨਹੀਂ ਜਾ ਸਕਦੀ; ਅਤੇ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹੋਣ ਉੱਤੇ ਵੀ ਮਕਾਨ ਮਿਲਣਾ ਪੱਕਾ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
      },
      {
        text: t(
          "Living in Amritsar for five years would be enough to make Sukhdev eligible for a flat.",
          "अमृतसर में पाँच वर्ष रह लेना ही सुखदेव को आवास का पात्र बनाने के लिए काफ़ी होगा।",
          "ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਪੰਜ ਸਾਲ ਰਹਿ ਲੈਣਾ ਹੀ ਸੁਖਦੇਵ ਨੂੰ ਮਕਾਨ ਦਾ ਯੋਗ ਬਣਾਉਣ ਲਈ ਕਾਫ਼ੀ ਹੋਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Five years in the city meets only the residence condition; as long as Sukhdev owns the village house, the no-house condition is not met.",
          "शहर में पाँच वर्ष रहने से केवल निवास वाली शर्त पूरी होगी; जब तक गाँव में सुखदेव का अपना घर है, घर न होने वाली शर्त पूरी नहीं होती।",
          "ਸ਼ਹਿਰ ਵਿੱਚ ਪੰਜ ਸਾਲ ਰਹਿਣ ਨਾਲ ਸਿਰਫ਼ ਰਿਹਾਇਸ਼ ਵਾਲੀ ਸ਼ਰਤ ਪੂਰੀ ਹੋਵੇਗੀ; ਜਦੋਂ ਤੱਕ ਪਿੰਡ ਵਿੱਚ ਸੁਖਦੇਵ ਦਾ ਆਪਣਾ ਘਰ ਹੈ, ਘਰ ਨਾ ਹੋਣ ਵਾਲੀ ਸ਼ਰਤ ਪੂਰੀ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP011-PATWARI-ELIGIBILITY",
    cp: "SIF-CP011",
    difficulty: "HARD",
    statement: t(
      "For the post of patwari, a candidate must be a graduate, must have studied Punjabi up to Class 10, and must be between 18 and 37 years of age; for ex-servicemen, the upper age limit is 42 years. Amandeep, a graduate aged 40, is an ex-serviceman and studied Punjabi up to Class 10. Baljinder, a graduate aged 39, studied Punjabi up to Class 12 and is not an ex-serviceman.",
      "पटवारी के पद के लिए आवश्यक है कि अभ्यर्थी स्नातक हो, उसने दसवीं कक्षा तक पंजाबी पढ़ी हो और उसकी आयु 18 से 37 वर्ष के बीच हो; पूर्व सैनिकों के लिए ऊपरी आयु सीमा 42 वर्ष है। अमनदीप स्नातक हैं, उनकी आयु 40 वर्ष है, वे पूर्व सैनिक हैं और उन्होंने दसवीं तक पंजाबी पढ़ी है। बलजिंदर स्नातक हैं, उनकी आयु 39 वर्ष है, उन्होंने बारहवीं तक पंजाबी पढ़ी है और वे पूर्व सैनिक नहीं हैं।",
      "ਪਟਵਾਰੀ ਦੇ ਅਹੁਦੇ ਲਈ ਜ਼ਰੂਰੀ ਹੈ ਕਿ ਉਮੀਦਵਾਰ ਸਨਾਤਕ ਹੋਵੇ, ਉਸ ਨੇ ਦਸਵੀਂ ਜਮਾਤ ਤੱਕ ਪੰਜਾਬੀ ਪੜ੍ਹੀ ਹੋਵੇ ਅਤੇ ਉਸ ਦੀ ਉਮਰ 18 ਤੋਂ 37 ਸਾਲ ਦੇ ਵਿਚਕਾਰ ਹੋਵੇ; ਸਾਬਕਾ ਫ਼ੌਜੀਆਂ ਲਈ ਉਪਰਲੀ ਉਮਰ ਹੱਦ 42 ਸਾਲ ਹੈ। ਅਮਨਦੀਪ ਸਨਾਤਕ ਹਨ, ਉਨ੍ਹਾਂ ਦੀ ਉਮਰ 40 ਸਾਲ ਹੈ, ਉਹ ਸਾਬਕਾ ਫ਼ੌਜੀ ਹਨ ਅਤੇ ਉਨ੍ਹਾਂ ਨੇ ਦਸਵੀਂ ਤੱਕ ਪੰਜਾਬੀ ਪੜ੍ਹੀ ਹੈ। ਬਲਜਿੰਦਰ ਸਨਾਤਕ ਹਨ, ਉਨ੍ਹਾਂ ਦੀ ਉਮਰ 39 ਸਾਲ ਹੈ, ਉਨ੍ਹਾਂ ਨੇ ਬਾਰ੍ਹਵੀਂ ਤੱਕ ਪੰਜਾਬੀ ਪੜ੍ਹੀ ਹੈ ਅਤੇ ਉਹ ਸਾਬਕਾ ਫ਼ੌਜੀ ਨਹੀਂ ਹਨ।",
    ),
    inferences: [
      {
        text: t(
          "Baljinder is not eligible for the post of patwari.",
          "बलजिंदर पटवारी के पद के लिए पात्र नहीं हैं।",
          "ਬਲਜਿੰਦਰ ਪਟਵਾਰੀ ਦੇ ਅਹੁਦੇ ਲਈ ਯੋਗ ਨਹੀਂ ਹਨ।",
        ),
        follows: true,
        why: t(
          "Baljinder is not an ex-serviceman, so the upper age limit is 37 years, and Baljinder is 39.",
          "बलजिंदर पूर्व सैनिक नहीं हैं, इसलिए उनके लिए ऊपरी आयु सीमा 37 वर्ष है, जबकि उनकी आयु 39 वर्ष है।",
          "ਬਲਜਿੰਦਰ ਸਾਬਕਾ ਫ਼ੌਜੀ ਨਹੀਂ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਲਈ ਉਪਰਲੀ ਉਮਰ ਹੱਦ 37 ਸਾਲ ਹੈ, ਜਦਕਿ ਉਨ੍ਹਾਂ ਦੀ ਉਮਰ 39 ਸਾਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Amandeep meets all the conditions given for the post.",
          "पद के लिए दी गई सभी शर्तें अमनदीप के मामले में पूरी होती हैं।",
          "ਅਹੁਦੇ ਲਈ ਦਿੱਤੀਆਂ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਅਮਨਦੀਪ ਦੇ ਮਾਮਲੇ ਵਿੱਚ ਪੂਰੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।",
        ),
        follows: true,
        why: t(
          "Amandeep is a graduate, studied Punjabi up to Class 10, and at 40 is within the limit of 42 years allowed to ex-servicemen.",
          "अमनदीप स्नातक हैं, दसवीं तक पंजाबी पढ़ी है, और 40 वर्ष की आयु पूर्व सैनिकों की 42 वर्ष की सीमा के भीतर है।",
          "ਅਮਨਦੀਪ ਸਨਾਤਕ ਹਨ, ਦਸਵੀਂ ਤੱਕ ਪੰਜਾਬੀ ਪੜ੍ਹੀ ਹੈ, ਅਤੇ 40 ਸਾਲ ਦੀ ਉਮਰ ਸਾਬਕਾ ਫ਼ੌਜੀਆਂ ਦੀ 42 ਸਾਲ ਦੀ ਹੱਦ ਦੇ ਅੰਦਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "Amandeep will be selected as a patwari.",
          "अमनदीप का चयन पटवारी के पद पर हो जाएगा।",
          "ਅਮਨਦੀਪ ਦੀ ਚੋਣ ਪਟਵਾਰੀ ਦੇ ਅਹੁਦੇ ਲਈ ਹੋ ਜਾਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "Meeting the conditions only means that Amandeep can be considered; selection depends on things the statement does not give.",
          "शर्तें पूरी होने का अर्थ केवल इतना है कि अमनदीप पर विचार हो सकता है; चयन उन बातों पर निर्भर है जो कथन में नहीं दी गईं।",
          "ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹੋਣ ਦਾ ਅਰਥ ਸਿਰਫ਼ ਇੰਨਾ ਹੈ ਕਿ ਅਮਨਦੀਪ ਉੱਤੇ ਵਿਚਾਰ ਹੋ ਸਕਦਾ ਹੈ; ਚੋਣ ਉਨ੍ਹਾਂ ਗੱਲਾਂ ਉੱਤੇ ਨਿਰਭਰ ਹੈ ਜੋ ਕਥਨ ਵਿੱਚ ਨਹੀਂ ਦਿੱਤੀਆਂ ਗਈਆਂ।",
        ),
      },
      {
        text: t(
          "An ex-serviceman aged 30 who is not a graduate is eligible for the post.",
          "30 वर्ष का कोई पूर्व सैनिक, जो स्नातक नहीं है, इस पद के लिए पात्र है।",
          "30 ਸਾਲ ਦਾ ਕੋਈ ਸਾਬਕਾ ਫ਼ੌਜੀ, ਜੋ ਸਨਾਤਕ ਨਹੀਂ ਹੈ, ਇਸ ਅਹੁਦੇ ਲਈ ਯੋਗ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Ex-servicemen get relief only in the upper age limit; being a graduate is still a must for them.",
          "पूर्व सैनिकों को छूट केवल ऊपरी आयु सीमा में मिलती है; स्नातक होना उनके लिए भी अनिवार्य है।",
          "ਸਾਬਕਾ ਫ਼ੌਜੀਆਂ ਨੂੰ ਛੋਟ ਸਿਰਫ਼ ਉਪਰਲੀ ਉਮਰ ਹੱਦ ਵਿੱਚ ਮਿਲਦੀ ਹੈ; ਸਨਾਤਕ ਹੋਣਾ ਉਨ੍ਹਾਂ ਲਈ ਵੀ ਲਾਜ਼ਮੀ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP011-GRAM-SABHA",
    cp: "SIF-CP011",
    difficulty: "HARD",
    statement: t(
      "A gram sabha meeting is valid only if at least one-tenth of the village's voters attend, the sarpanch or a panch chairs it, and notice of it is given at least seven days in advance. The meeting held in Kalyan village on 2 October was attended by 150 of its 1,200 voters and was chaired by the sarpanch; notice of it was given three days earlier.",
      "ग्राम सभा की बैठक तभी वैध होती है जब गाँव के कम से कम दसवें भाग मतदाता उसमें उपस्थित हों, उसकी अध्यक्षता सरपंच या कोई पंच करे, और उसकी सूचना कम से कम सात दिन पहले दी गई हो। कल्याण गाँव में 2 अक्तूबर को हुई बैठक में 1,200 में से 150 मतदाता उपस्थित थे और उसकी अध्यक्षता सरपंच ने की; उसकी सूचना तीन दिन पहले दी गई थी।",
      "ਗ੍ਰਾਮ ਸਭਾ ਦੀ ਬੈਠਕ ਤਾਂ ਹੀ ਜਾਇਜ਼ ਹੁੰਦੀ ਹੈ ਜੇ ਪਿੰਡ ਦੇ ਘੱਟੋ-ਘੱਟ ਦਸਵੇਂ ਹਿੱਸੇ ਮਤਦਾਤਾ ਉਸ ਵਿੱਚ ਹਾਜ਼ਰ ਹੋਣ, ਉਸ ਦੀ ਪ੍ਰਧਾਨਗੀ ਸਰਪੰਚ ਜਾਂ ਕੋਈ ਪੰਚ ਕਰੇ, ਅਤੇ ਉਸ ਦੀ ਸੂਚਨਾ ਘੱਟੋ-ਘੱਟ ਸੱਤ ਦਿਨ ਪਹਿਲਾਂ ਦਿੱਤੀ ਗਈ ਹੋਵੇ। ਕਲਿਆਣ ਪਿੰਡ ਵਿੱਚ 2 ਅਕਤੂਬਰ ਨੂੰ ਹੋਈ ਬੈਠਕ ਵਿੱਚ 1,200 ਵਿੱਚੋਂ 150 ਮਤਦਾਤਾ ਹਾਜ਼ਰ ਸਨ ਅਤੇ ਉਸ ਦੀ ਪ੍ਰਧਾਨਗੀ ਸਰਪੰਚ ਨੇ ਕੀਤੀ; ਉਸ ਦੀ ਸੂਚਨਾ ਤਿੰਨ ਦਿਨ ਪਹਿਲਾਂ ਦਿੱਤੀ ਗਈ ਸੀ।",
    ),
    inferences: [
      {
        text: t(
          "The meeting held in Kalyan on 2 October was not a valid gram sabha meeting.",
          "कल्याण में 2 अक्तूबर को हुई बैठक ग्राम सभा की वैध बैठक नहीं थी।",
          "ਕਲਿਆਣ ਵਿੱਚ 2 ਅਕਤੂਬਰ ਨੂੰ ਹੋਈ ਬੈਠਕ ਗ੍ਰਾਮ ਸਭਾ ਦੀ ਜਾਇਜ਼ ਬੈਠਕ ਨਹੀਂ ਸੀ।",
        ),
        follows: true,
        why: t(
          "All three conditions are needed, and notice was given only three days in advance instead of at least seven.",
          "तीनों शर्तें ज़रूरी हैं, और सूचना कम से कम सात दिन के बजाय केवल तीन दिन पहले दी गई थी।",
          "ਤਿੰਨੇ ਸ਼ਰਤਾਂ ਜ਼ਰੂਰੀ ਹਨ, ਅਤੇ ਸੂਚਨਾ ਘੱਟੋ-ਘੱਟ ਸੱਤ ਦਿਨਾਂ ਦੀ ਥਾਂ ਸਿਰਫ਼ ਤਿੰਨ ਦਿਨ ਪਹਿਲਾਂ ਦਿੱਤੀ ਗਈ ਸੀ।",
        ),
      },
      {
        text: t(
          "The attendance at the 2 October meeting was enough to meet the attendance condition.",
          "2 अक्तूबर की बैठक में हुई उपस्थिति, उपस्थिति वाली शर्त पूरी करने के लिए पर्याप्त थी।",
          "2 ਅਕਤੂਬਰ ਦੀ ਬੈਠਕ ਵਿੱਚ ਹੋਈ ਹਾਜ਼ਰੀ, ਹਾਜ਼ਰੀ ਵਾਲੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਨ ਲਈ ਕਾਫ਼ੀ ਸੀ।",
        ),
        follows: true,
        why: t(
          "One-tenth of 1,200 voters is 120, and 150 voters attended.",
          "1,200 मतदाताओं का दसवाँ भाग 120 है, और बैठक में 150 मतदाता उपस्थित थे।",
          "1,200 ਮਤਦਾਤਿਆਂ ਦਾ ਦਸਵਾਂ ਹਿੱਸਾ 120 ਹੈ, ਅਤੇ ਬੈਠਕ ਵਿੱਚ 150 ਮਤਦਾਤਾ ਹਾਜ਼ਰ ਸਨ।",
        ),
      },
      {
        text: t(
          "The meeting was valid because more than one-tenth of the voters attended and the sarpanch chaired it.",
          "बैठक वैध थी क्योंकि दसवें भाग से अधिक मतदाता उपस्थित थे और अध्यक्षता सरपंच ने की थी।",
          "ਬੈਠਕ ਜਾਇਜ਼ ਸੀ ਕਿਉਂਕਿ ਦਸਵੇਂ ਹਿੱਸੇ ਤੋਂ ਵੱਧ ਮਤਦਾਤਾ ਹਾਜ਼ਰ ਸਨ ਅਤੇ ਪ੍ਰਧਾਨਗੀ ਸਰਪੰਚ ਨੇ ਕੀਤੀ ਸੀ।",
        ),
        follows: false,
        why: t(
          "These two conditions were met, but the meeting also needed seven days' notice, and only three days' notice was given.",
          "ये दो शर्तें पूरी हुईं, पर बैठक के लिए सात दिन पहले सूचना भी ज़रूरी थी, जबकि सूचना केवल तीन दिन पहले दी गई।",
          "ਇਹ ਦੋ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹੋਈਆਂ, ਪਰ ਬੈਠਕ ਲਈ ਸੱਤ ਦਿਨ ਪਹਿਲਾਂ ਸੂਚਨਾ ਵੀ ਜ਼ਰੂਰੀ ਸੀ, ਜਦਕਿ ਸੂਚਨਾ ਸਿਰਫ਼ ਤਿੰਨ ਦਿਨ ਪਹਿਲਾਂ ਦਿੱਤੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "Most voters of Kalyan village have no interest in the work of the gram sabha.",
          "कल्याण गाँव के अधिकतर मतदाताओं की ग्राम सभा के कामकाज में कोई रुचि नहीं है।",
          "ਕਲਿਆਣ ਪਿੰਡ ਦੇ ਬਹੁਤੇ ਮਤਦਾਤਿਆਂ ਦੀ ਗ੍ਰਾਮ ਸਭਾ ਦੇ ਕੰਮਕਾਜ ਵਿੱਚ ਕੋਈ ਦਿਲਚਸਪੀ ਨਹੀਂ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Most voters missed this one meeting, but the statement gives no reason; with only three days' notice, many may not even have known of it.",
          "इस एक बैठक में अधिकतर मतदाता नहीं आए, पर कथन में इसका कोई कारण नहीं दिया गया; केवल तीन दिन की सूचना के कारण बहुतों को इसका पता ही न चला हो, ऐसा भी हो सकता है।",
          "ਇਸ ਇੱਕ ਬੈਠਕ ਵਿੱਚ ਬਹੁਤੇ ਮਤਦਾਤਾ ਨਹੀਂ ਆਏ, ਪਰ ਕਥਨ ਵਿੱਚ ਇਸ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ; ਸਿਰਫ਼ ਤਿੰਨ ਦਿਨ ਦੀ ਸੂਚਨਾ ਕਾਰਨ ਬਹੁਤਿਆਂ ਨੂੰ ਇਸ ਦਾ ਪਤਾ ਹੀ ਨਾ ਲੱਗਾ ਹੋਵੇ, ਇਹ ਵੀ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------ */
  /* SIF-CP012: supported vs merely possible                      */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP012-YOGA-CENTRE",
    cp: "SIF-CP012",
    difficulty: "EASY",
    statement: t(
      "The number of members at the yoga centre run by the Phagwara municipal corporation has gone up every month since the centre opened in January.",
      "फगवाड़ा नगर निगम द्वारा चलाए जा रहे योग केंद्र के सदस्यों की संख्या जनवरी में केंद्र के खुलने के बाद से हर महीने बढ़ी है।",
      "ਫਗਵਾੜਾ ਨਗਰ ਨਿਗਮ ਵੱਲੋਂ ਚਲਾਏ ਜਾ ਰਹੇ ਯੋਗ ਕੇਂਦਰ ਦੇ ਸਦੱਸਾਂ ਦੀ ਗਿਣਤੀ ਜਨਵਰੀ ਵਿੱਚ ਕੇਂਦਰ ਦੇ ਖੁੱਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਹਰ ਮਹੀਨੇ ਵਧੀ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "The yoga centre had more members in February than in January.",
          "योग केंद्र में जनवरी की तुलना में फ़रवरी में अधिक सदस्य थे।",
          "ਯੋਗ ਕੇਂਦਰ ਵਿੱਚ ਜਨਵਰੀ ਦੇ ਮੁਕਾਬਲੇ ਫ਼ਰਵਰੀ ਵਿੱਚ ਵੱਧ ਸਦੱਸ ਸਨ।",
        ),
        follows: true,
        why: t(
          "The number has gone up every month since the centre opened in January, so February's number is higher than January's.",
          "जनवरी में केंद्र खुलने के बाद से संख्या हर महीने बढ़ी है, इसलिए फ़रवरी की संख्या जनवरी से अधिक है।",
          "ਜਨਵਰੀ ਵਿੱਚ ਕੇਂਦਰ ਖੁੱਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਗਿਣਤੀ ਹਰ ਮਹੀਨੇ ਵਧੀ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਵਰੀ ਦੀ ਗਿਣਤੀ ਜਨਵਰੀ ਨਾਲੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "The yoga centre in Phagwara opened in January.",
          "फगवाड़ा का योग केंद्र जनवरी में खुला।",
          "ਫਗਵਾੜਾ ਦਾ ਯੋਗ ਕੇਂਦਰ ਜਨਵਰੀ ਵਿੱਚ ਖੁੱਲ੍ਹਿਆ।",
        ),
        follows: true,
        why: t(
          "The statement says the centre opened in January; this is the same fact.",
          "कथन में कहा गया है कि केंद्र जनवरी में खुला; यह वही तथ्य है।",
          "ਕਥਨ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ ਕੇਂਦਰ ਜਨਵਰੀ ਵਿੱਚ ਖੁੱਲ੍ਹਿਆ; ਇਹ ਉਹੀ ਤੱਥ ਹੈ।",
        ),
      },
      {
        text: t(
          "People in Phagwara have become more careful about their health since January.",
          "जनवरी के बाद से फगवाड़ा के लोग अपने स्वास्थ्य के प्रति अधिक सजग हो गए हैं।",
          "ਜਨਵਰੀ ਤੋਂ ਬਾਅਦ ਫਗਵਾੜਾ ਦੇ ਲੋਕ ਆਪਣੀ ਸਿਹਤ ਪ੍ਰਤੀ ਵੱਧ ਸੁਚੇਤ ਹੋ ਗਏ ਹਨ।",
        ),
        follows: false,
        why: t(
          "This may be one possible reason for the rise, but the statement only gives the growing membership of one centre.",
          "यह बढ़ोतरी का एक संभावित कारण हो सकता है, पर कथन केवल एक केंद्र की बढ़ती सदस्य संख्या बताता है।",
          "ਇਹ ਵਾਧੇ ਦਾ ਇੱਕ ਸੰਭਾਵਿਤ ਕਾਰਨ ਹੋ ਸਕਦਾ ਹੈ, ਪਰ ਕਥਨ ਸਿਰਫ਼ ਇੱਕ ਕੇਂਦਰ ਦੀ ਵਧਦੀ ਸਦੱਸ ਗਿਣਤੀ ਦੱਸਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The yoga centre does not charge its members any fee.",
          "योग केंद्र अपने सदस्यों से कोई शुल्क नहीं लेता।",
          "ਯੋਗ ਕੇਂਦਰ ਆਪਣੇ ਸਦੱਸਾਂ ਤੋਂ ਕੋਈ ਪੈਸਾ ਨਹੀਂ ਲੈਂਦਾ।",
        ),
        follows: false,
        why: t(
          "A free centre might well attract many people, but the statement says nothing about fees.",
          "निःशुल्क केंद्र में बहुत लोग आ सकते हैं, पर कथन में शुल्क के बारे में कुछ नहीं कहा गया।",
          "ਮੁਫ਼ਤ ਕੇਂਦਰ ਵਿੱਚ ਬਹੁਤ ਲੋਕ ਆ ਸਕਦੇ ਹਨ, ਪਰ ਕਥਨ ਵਿੱਚ ਪੈਸਿਆਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP012-ONION-PRICES",
    cp: "SIF-CP012",
    difficulty: "MEDIUM",
    statement: t(
      "This week, the arrival of onions at the wholesale market in Lasalgaon fell to half of last week's, and the wholesale price of onions there rose by 30 per cent.",
      "इस सप्ताह लासलगाँव की थोक मंडी में प्याज़ की आवक पिछले सप्ताह की आधी रह गई, और वहाँ प्याज़ का थोक भाव 30 प्रतिशत बढ़ गया।",
      "ਇਸ ਹਫ਼ਤੇ ਲਾਸਲਗਾਓਂ ਦੀ ਥੋਕ ਮੰਡੀ ਵਿੱਚ ਪਿਆਜ਼ ਦੀ ਆਮਦ ਪਿਛਲੇ ਹਫ਼ਤੇ ਨਾਲੋਂ ਅੱਧੀ ਰਹਿ ਗਈ, ਅਤੇ ਉੱਥੇ ਪਿਆਜ਼ ਦਾ ਥੋਕ ਭਾਅ 30 ਪ੍ਰਤੀਸ਼ਤ ਵਧ ਗਿਆ।",
    ),
    inferences: [
      {
        text: t(
          "Fewer onions reached the Lasalgaon wholesale market this week than last week.",
          "इस सप्ताह लासलगाँव की थोक मंडी में पिछले सप्ताह से कम प्याज़ पहुँचा।",
          "ਇਸ ਹਫ਼ਤੇ ਲਾਸਲਗਾਓਂ ਦੀ ਥੋਕ ਮੰਡੀ ਵਿੱਚ ਪਿਛਲੇ ਹਫ਼ਤੇ ਨਾਲੋਂ ਘੱਟ ਪਿਆਜ਼ ਪਹੁੰਚਿਆ।",
        ),
        follows: true,
        why: t(
          "Arrivals fell to half of last week's, so fewer onions came in this week.",
          "आवक पिछले सप्ताह की आधी रह गई, यानी इस सप्ताह कम प्याज़ आया।",
          "ਆਮਦ ਪਿਛਲੇ ਹਫ਼ਤੇ ਨਾਲੋਂ ਅੱਧੀ ਰਹਿ ਗਈ, ਯਾਨੀ ਇਸ ਹਫ਼ਤੇ ਘੱਟ ਪਿਆਜ਼ ਆਇਆ।",
        ),
      },
      {
        text: t(
          "The wholesale price of onions in Lasalgaon was higher this week than last week.",
          "इस सप्ताह लासलगाँव में प्याज़ का थोक भाव पिछले सप्ताह से अधिक रहा।",
          "ਇਸ ਹਫ਼ਤੇ ਲਾਸਲਗਾਓਂ ਵਿੱਚ ਪਿਆਜ਼ ਦਾ ਥੋਕ ਭਾਅ ਪਿਛਲੇ ਹਫ਼ਤੇ ਨਾਲੋਂ ਵੱਧ ਰਿਹਾ।",
        ),
        follows: true,
        why: t(
          "The statement says the wholesale price there rose by 30 per cent this week.",
          "कथन के अनुसार वहाँ इस सप्ताह थोक भाव 30 प्रतिशत बढ़ा।",
          "ਕਥਨ ਅਨੁਸਾਰ ਉੱਥੇ ਇਸ ਹਫ਼ਤੇ ਥੋਕ ਭਾਅ 30 ਪ੍ਰਤੀਸ਼ਤ ਵਧਿਆ।",
        ),
      },
      {
        text: t(
          "The price of onions rose only because fewer onions reached the market.",
          "प्याज़ का भाव केवल इसलिए बढ़ा क्योंकि मंडी में कम प्याज़ पहुँचा।",
          "ਪਿਆਜ਼ ਦਾ ਭਾਅ ਸਿਰਫ਼ ਇਸ ਲਈ ਵਧਿਆ ਕਿਉਂਕਿ ਮੰਡੀ ਵਿੱਚ ਘੱਟ ਪਿਆਜ਼ ਪਹੁੰਚਿਆ।",
        ),
        follows: false,
        why: t(
          "Lower arrivals may well have pushed the price up, but the statement does not say this was the only reason, or a reason at all.",
          "कम आवक से भाव बढ़ा हो, यह संभव है, पर कथन यह नहीं कहता कि यही एकमात्र कारण था, या कारण था भी।",
          "ਘੱਟ ਆਮਦ ਨਾਲ ਭਾਅ ਵਧਿਆ ਹੋਵੇ, ਇਹ ਸੰਭਵ ਹੈ, ਪਰ ਕਥਨ ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਇਹੀ ਇੱਕੋ-ਇੱਕ ਕਾਰਨ ਸੀ, ਜਾਂ ਕਾਰਨ ਸੀ ਵੀ।",
        ),
      },
      {
        text: t(
          "Retail onion prices in the cities rose by 30 per cent this week.",
          "इस सप्ताह शहरों में प्याज़ के खुदरा दाम 30 प्रतिशत बढ़ गए।",
          "ਇਸ ਹਫ਼ਤੇ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਪਿਆਜ਼ ਦੇ ਪਰਚੂਨ ਭਾਅ 30 ਪ੍ਰਤੀਸ਼ਤ ਵਧ ਗਏ।",
        ),
        follows: false,
        why: t(
          "The rise of 30 per cent is for the wholesale price at Lasalgaon; retail prices in cities may have changed by a different amount.",
          "30 प्रतिशत की बढ़त लासलगाँव के थोक भाव की है; शहरों के खुदरा दाम अलग मात्रा में बदले हो सकते हैं।",
          "30 ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਵਾਧਾ ਲਾਸਲਗਾਓਂ ਦੇ ਥੋਕ ਭਾਅ ਦਾ ਹੈ; ਸ਼ਹਿਰਾਂ ਦੇ ਪਰਚੂਨ ਭਾਅ ਵੱਖਰੀ ਮਾਤਰਾ ਵਿੱਚ ਬਦਲੇ ਹੋ ਸਕਦੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP012-WASTE-SEGREGATION",
    cp: "SIF-CP012",
    difficulty: "MEDIUM",
    statement: t(
      "Six months after the Ludhiana municipal corporation began collecting wet and dry waste separately in Ward 12, the amount of waste sent from the ward to the dumping site had fallen by one-third.",
      "लुधियाना नगर निगम द्वारा वार्ड 12 में गीला और सूखा कचरा अलग-अलग इकट्ठा करना शुरू करने के छह महीने बाद, इस वार्ड से कूड़ा निपटान स्थल पर भेजे जाने वाले कचरे की मात्रा एक-तिहाई घट चुकी थी।",
      "ਲੁਧਿਆਣਾ ਨਗਰ ਨਿਗਮ ਵੱਲੋਂ ਵਾਰਡ 12 ਵਿੱਚ ਗਿੱਲਾ ਅਤੇ ਸੁੱਕਾ ਕੂੜਾ ਵੱਖ-ਵੱਖ ਇਕੱਠਾ ਕਰਨਾ ਸ਼ੁਰੂ ਕਰਨ ਦੇ ਛੇ ਮਹੀਨੇ ਬਾਅਦ, ਇਸ ਵਾਰਡ ਤੋਂ ਕੂੜਾ ਸੁੱਟਣ ਵਾਲੀ ਥਾਂ ਉੱਤੇ ਭੇਜੇ ਜਾਣ ਵਾਲੇ ਕੂੜੇ ਦੀ ਮਾਤਰਾ ਇੱਕ-ਤਿਹਾਈ ਘਟ ਚੁੱਕੀ ਸੀ।",
    ),
    inferences: [
      {
        text: t(
          "Six months after separate collection began, less waste was going from Ward 12 to the dumping site than before.",
          "अलग-अलग संग्रह शुरू होने के छह महीने बाद वार्ड 12 से कूड़ा निपटान स्थल पर पहले से कम कचरा जा रहा था।",
          "ਵੱਖ-ਵੱਖ ਇਕੱਠਾ ਕਰਨਾ ਸ਼ੁਰੂ ਹੋਣ ਦੇ ਛੇ ਮਹੀਨੇ ਬਾਅਦ ਵਾਰਡ 12 ਤੋਂ ਕੂੜਾ ਸੁੱਟਣ ਵਾਲੀ ਥਾਂ ਉੱਤੇ ਪਹਿਲਾਂ ਨਾਲੋਂ ਘੱਟ ਕੂੜਾ ਜਾ ਰਿਹਾ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The statement says the amount sent to the dumping site had fallen by one-third.",
          "कथन के अनुसार निपटान स्थल पर भेजे जाने वाले कचरे की मात्रा एक-तिहाई घट चुकी थी।",
          "ਕਥਨ ਅਨੁਸਾਰ ਕੂੜਾ ਸੁੱਟਣ ਵਾਲੀ ਥਾਂ ਉੱਤੇ ਭੇਜੇ ਜਾਣ ਵਾਲੇ ਕੂੜੇ ਦੀ ਮਾਤਰਾ ਇੱਕ-ਤਿਹਾਈ ਘਟ ਚੁੱਕੀ ਸੀ।",
        ),
      },
      {
        text: t(
          "Even after the fall, some waste from Ward 12 was still being sent to the dumping site.",
          "इस कमी के बाद भी वार्ड 12 से कुछ कचरा अब भी कूड़ा निपटान स्थल पर भेजा जा रहा था।",
          "ਇਸ ਕਮੀ ਤੋਂ ਬਾਅਦ ਵੀ ਵਾਰਡ 12 ਤੋਂ ਕੁਝ ਕੂੜਾ ਅਜੇ ਵੀ ਕੂੜਾ ਸੁੱਟਣ ਵਾਲੀ ਥਾਂ ਉੱਤੇ ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The amount fell by one-third, not to zero, so about two-thirds of it was still going there.",
          "मात्रा एक-तिहाई घटी, शून्य नहीं हुई, इसलिए लगभग दो-तिहाई कचरा अब भी वहाँ जा रहा था।",
          "ਮਾਤਰਾ ਇੱਕ-ਤਿਹਾਈ ਘਟੀ, ਸਿਫ਼ਰ ਨਹੀਂ ਹੋਈ, ਇਸ ਲਈ ਲਗਭਗ ਦੋ-ਤਿਹਾਈ ਕੂੜਾ ਅਜੇ ਵੀ ਉੱਥੇ ਜਾ ਰਿਹਾ ਸੀ।",
        ),
      },
      {
        text: t(
          "Residents of Ward 12 now produce less waste than before.",
          "वार्ड 12 के निवासी अब पहले से कम कचरा पैदा करते हैं।",
          "ਵਾਰਡ 12 ਦੇ ਵਸਨੀਕ ਹੁਣ ਪਹਿਲਾਂ ਨਾਲੋਂ ਘੱਟ ਕੂੜਾ ਪੈਦਾ ਕਰਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Less waste reaching the dumping site may simply mean that more of it is now turned into compost or used again; it does not show that people make less waste.",
          "निपटान स्थल पर कम कचरा पहुँचने का अर्थ यह भी हो सकता है कि अब अधिक कचरे से खाद बनाई जाती है या उसे दोबारा काम में लिया जाता है; इससे यह सिद्ध नहीं होता कि लोग कम कचरा पैदा करते हैं।",
          "ਕੂੜਾ ਸੁੱਟਣ ਵਾਲੀ ਥਾਂ ਉੱਤੇ ਘੱਟ ਕੂੜਾ ਪਹੁੰਚਣ ਦਾ ਅਰਥ ਇਹ ਵੀ ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਹੁਣ ਵੱਧ ਕੂੜੇ ਤੋਂ ਖਾਦ ਬਣਾਈ ਜਾਂਦੀ ਹੈ ਜਾਂ ਉਸ ਨੂੰ ਮੁੜ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ; ਇਸ ਤੋਂ ਇਹ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ਲੋਕ ਘੱਟ ਕੂੜਾ ਪੈਦਾ ਕਰਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Separate collection will cut the waste sent to the dumping site by one-third in every ward of Ludhiana.",
          "अलग-अलग संग्रह से लुधियाना के हर वार्ड में निपटान स्थल पर जाने वाला कचरा एक-तिहाई घट जाएगा।",
          "ਵੱਖ-ਵੱਖ ਇਕੱਠਾ ਕਰਨ ਨਾਲ ਲੁਧਿਆਣਾ ਦੇ ਹਰ ਵਾਰਡ ਵਿੱਚ ਕੂੜਾ ਸੁੱਟਣ ਵਾਲੀ ਥਾਂ ਉੱਤੇ ਜਾਣ ਵਾਲਾ ਕੂੜਾ ਇੱਕ-ਤਿਹਾਈ ਘਟ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The result is reported for Ward 12 alone; other wards may see a different result, or none.",
          "यह परिणाम केवल वार्ड 12 का है; दूसरे वार्डों में परिणाम अलग हो सकता है, या कोई परिणाम न भी हो।",
          "ਇਹ ਨਤੀਜਾ ਸਿਰਫ਼ ਵਾਰਡ 12 ਦਾ ਹੈ; ਹੋਰ ਵਾਰਡਾਂ ਵਿੱਚ ਨਤੀਜਾ ਵੱਖਰਾ ਹੋ ਸਕਦਾ ਹੈ, ਜਾਂ ਕੋਈ ਨਤੀਜਾ ਨਾ ਵੀ ਨਿਕਲੇ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP012-GROUNDWATER-FALL",
    cp: "SIF-CP012",
    difficulty: "HARD",
    statement: t(
      "In Sunam tehsil, the groundwater level fell by about one metre every year from 2015 to 2020. During the same period, the number of tube wells in the tehsil went up by 40 per cent. Paddy remained the main crop of the tehsil throughout these years.",
      "सुनाम तहसील में 2015 से 2020 तक भूजल स्तर हर वर्ष लगभग एक मीटर नीचे गया। इसी अवधि में तहसील में नलकूपों की संख्या 40 प्रतिशत बढ़ी। इन सभी वर्षों में धान ही तहसील की मुख्य फसल रहा।",
      "ਸੁਨਾਮ ਤਹਿਸੀਲ ਵਿੱਚ 2015 ਤੋਂ 2020 ਤੱਕ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦਾ ਪੱਧਰ ਹਰ ਸਾਲ ਲਗਭਗ ਇੱਕ ਮੀਟਰ ਹੇਠਾਂ ਗਿਆ। ਇਸੇ ਸਮੇਂ ਦੌਰਾਨ ਤਹਿਸੀਲ ਵਿੱਚ ਨਲਕੂਪਾਂ ਦੀ ਗਿਣਤੀ 40 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ। ਇਨ੍ਹਾਂ ਸਾਰੇ ਸਾਲਾਂ ਵਿੱਚ ਝੋਨਾ ਹੀ ਤਹਿਸੀਲ ਦੀ ਮੁੱਖ ਫ਼ਸਲ ਰਿਹਾ।",
    ),
    inferences: [
      {
        text: t(
          "The groundwater level in Sunam tehsil was lower in 2020 than in 2015.",
          "सुनाम तहसील में भूजल स्तर 2015 की तुलना में 2020 में नीचे था।",
          "ਸੁਨਾਮ ਤਹਿਸੀਲ ਵਿੱਚ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦਾ ਪੱਧਰ 2015 ਦੇ ਮੁਕਾਬਲੇ 2020 ਵਿੱਚ ਹੇਠਾਂ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The level fell every year from 2015 to 2020, so it was lower at the end of the period than at the start.",
          "स्तर 2015 से 2020 तक हर वर्ष गिरा, इसलिए अवधि के अंत में वह शुरुआत से नीचे था।",
          "ਪੱਧਰ 2015 ਤੋਂ 2020 ਤੱਕ ਹਰ ਸਾਲ ਡਿੱਗਿਆ, ਇਸ ਲਈ ਸਮੇਂ ਦੇ ਅੰਤ ਵਿੱਚ ਉਹ ਸ਼ੁਰੂਆਤ ਨਾਲੋਂ ਹੇਠਾਂ ਸੀ।",
        ),
      },
      {
        text: t(
          "There were more tube wells in Sunam tehsil in 2020 than in 2015.",
          "सुनाम तहसील में 2015 की तुलना में 2020 में अधिक नलकूप थे।",
          "ਸੁਨਾਮ ਤਹਿਸੀਲ ਵਿੱਚ 2015 ਦੇ ਮੁਕਾਬਲੇ 2020 ਵਿੱਚ ਵੱਧ ਨਲਕੂਪ ਸਨ।",
        ),
        follows: true,
        why: t(
          "The number of tube wells went up by 40 per cent over the same period.",
          "इसी अवधि में नलकूपों की संख्या 40 प्रतिशत बढ़ी।",
          "ਇਸੇ ਸਮੇਂ ਦੌਰਾਨ ਨਲਕੂਪਾਂ ਦੀ ਗਿਣਤੀ 40 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ।",
        ),
      },
      {
        text: t(
          "The rise in the number of tube wells was the sole cause of the falling groundwater level.",
          "भूजल स्तर गिरने का एकमात्र कारण नलकूपों की संख्या में बढ़ोतरी था।",
          "ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦਾ ਪੱਧਰ ਡਿੱਗਣ ਦਾ ਇੱਕੋ-ਇੱਕ ਕਾਰਨ ਨਲਕੂਪਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਵਾਧਾ ਸੀ।",
        ),
        follows: false,
        why: t(
          "The two changes happened together, so a link is possible, but the statement does not show that tube wells alone caused the fall; low rainfall or paddy growing may also play a part.",
          "दोनों बदलाव साथ-साथ हुए, इसलिए संबंध संभव है, पर कथन यह नहीं दिखाता कि गिरावट केवल नलकूपों से हुई; कम वर्षा या धान की खेती का भी हाथ हो सकता है।",
          "ਦੋਵੇਂ ਤਬਦੀਲੀਆਂ ਨਾਲ-ਨਾਲ ਹੋਈਆਂ, ਇਸ ਲਈ ਸਬੰਧ ਸੰਭਵ ਹੈ, ਪਰ ਕਥਨ ਇਹ ਨਹੀਂ ਦਿਖਾਉਂਦਾ ਕਿ ਗਿਰਾਵਟ ਸਿਰਫ਼ ਨਲਕੂਪਾਂ ਕਾਰਨ ਹੋਈ; ਘੱਟ ਮੀਂਹ ਜਾਂ ਝੋਨੇ ਦੀ ਖੇਤੀ ਦਾ ਵੀ ਹੱਥ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The area under paddy in Sunam tehsil grew between 2015 and 2020.",
          "2015 से 2020 के बीच सुनाम तहसील में धान का रकबा बढ़ा।",
          "2015 ਤੋਂ 2020 ਦੇ ਵਿਚਕਾਰ ਸੁਨਾਮ ਤਹਿਸੀਲ ਵਿੱਚ ਝੋਨੇ ਹੇਠ ਰਕਬਾ ਵਧਿਆ।",
        ),
        follows: false,
        why: t(
          "The statement says only that paddy remained the main crop, not that the area under it increased.",
          "कथन केवल इतना कहता है कि धान मुख्य फसल बना रहा, यह नहीं कि उसका रकबा बढ़ा।",
          "ਕਥਨ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਝੋਨਾ ਮੁੱਖ ਫ਼ਸਲ ਬਣਿਆ ਰਿਹਾ, ਇਹ ਨਹੀਂ ਕਿ ਉਸ ਹੇਠ ਰਕਬਾ ਵਧਿਆ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP012-POST-SAVINGS",
    cp: "SIF-CP012",
    difficulty: "HARD",
    statement: t(
      "Last year, the number of new savings accounts opened at post offices in Hoshiarpur district rose by 25 per cent over the year before. In the same year, the postal department held awareness camps on small savings in 40 villages of the district, but none in its towns.",
      "पिछले वर्ष होशियारपुर ज़िले के डाकघरों में खोले गए नए बचत खातों की संख्या उससे पहले वाले वर्ष की तुलना में 25 प्रतिशत बढ़ी। उसी वर्ष डाक विभाग ने ज़िले के 40 गाँवों में छोटी बचत पर जागरूकता शिविर लगाए, पर ज़िले के कस्बों में एक भी नहीं।",
      "ਪਿਛਲੇ ਸਾਲ ਹੁਸ਼ਿਆਰਪੁਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਡਾਕਘਰਾਂ ਵਿੱਚ ਖੋਲ੍ਹੇ ਗਏ ਨਵੇਂ ਬੱਚਤ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਵਾਲੇ ਸਾਲ ਦੇ ਮੁਕਾਬਲੇ 25 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ। ਉਸੇ ਸਾਲ ਡਾਕ ਵਿਭਾਗ ਨੇ ਜ਼ਿਲ੍ਹੇ ਦੇ 40 ਪਿੰਡਾਂ ਵਿੱਚ ਛੋਟੀ ਬੱਚਤ ਬਾਰੇ ਜਾਗਰੂਕਤਾ ਕੈਂਪ ਲਗਾਏ, ਪਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਸਬਿਆਂ ਵਿੱਚ ਇੱਕ ਵੀ ਨਹੀਂ।",
    ),
    inferences: [
      {
        text: t(
          "More new savings accounts were opened at Hoshiarpur's post offices last year than in the year before.",
          "पिछले वर्ष होशियारपुर के डाकघरों में उससे पहले वाले वर्ष से अधिक नए बचत खाते खुले।",
          "ਪਿਛਲੇ ਸਾਲ ਹੁਸ਼ਿਆਰਪੁਰ ਦੇ ਡਾਕਘਰਾਂ ਵਿੱਚ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਵਾਲੇ ਸਾਲ ਨਾਲੋਂ ਵੱਧ ਨਵੇਂ ਬੱਚਤ ਖਾਤੇ ਖੁੱਲ੍ਹੇ।",
        ),
        follows: true,
        why: t(
          "The number of new accounts rose by 25 per cent over the year before.",
          "नए खातों की संख्या उससे पहले वाले वर्ष की तुलना में 25 प्रतिशत बढ़ी।",
          "ਨਵੇਂ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਵਾਲੇ ਸਾਲ ਨਾਲੋਂ 25 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ।",
        ),
      },
      {
        text: t(
          "The postal department held no awareness camp on small savings in the towns of Hoshiarpur district last year.",
          "पिछले वर्ष डाक विभाग ने होशियारपुर ज़िले के कस्बों में छोटी बचत पर कोई जागरूकता शिविर नहीं लगाया।",
          "ਪਿਛਲੇ ਸਾਲ ਡਾਕ ਵਿਭਾਗ ਨੇ ਹੁਸ਼ਿਆਰਪੁਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਸਬਿਆਂ ਵਿੱਚ ਛੋਟੀ ਬੱਚਤ ਬਾਰੇ ਕੋਈ ਜਾਗਰੂਕਤਾ ਕੈਂਪ ਨਹੀਂ ਲਗਾਇਆ।",
        ),
        follows: true,
        why: t(
          "The statement says the camps were held in 40 villages and none in the towns of the district.",
          "कथन के अनुसार शिविर 40 गाँवों में लगे और ज़िले के कस्बों में एक भी नहीं।",
          "ਕਥਨ ਅਨੁਸਾਰ ਕੈਂਪ 40 ਪਿੰਡਾਂ ਵਿੱਚ ਲੱਗੇ ਅਤੇ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਸਬਿਆਂ ਵਿੱਚ ਇੱਕ ਵੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The awareness camps in the villages led to the rise in new savings accounts.",
          "गाँवों में लगे जागरूकता शिविरों के कारण नए बचत खातों में बढ़ोतरी हुई।",
          "ਪਿੰਡਾਂ ਵਿੱਚ ਲੱਗੇ ਜਾਗਰੂਕਤਾ ਕੈਂਪਾਂ ਕਾਰਨ ਨਵੇਂ ਬੱਚਤ ਖਾਤਿਆਂ ਵਿੱਚ ਵਾਧਾ ਹੋਇਆ।",
        ),
        follows: false,
        why: t(
          "The camps and the rise came in the same year, so a link is possible, but the statement does not show that the camps caused the rise.",
          "शिविर और बढ़ोतरी एक ही वर्ष में हुए, इसलिए संबंध संभव है, पर कथन यह नहीं दिखाता कि बढ़ोतरी शिविरों के कारण हुई।",
          "ਕੈਂਪ ਅਤੇ ਵਾਧਾ ਇੱਕੋ ਸਾਲ ਵਿੱਚ ਹੋਏ, ਇਸ ਲਈ ਸਬੰਧ ਸੰਭਵ ਹੈ, ਪਰ ਕਥਨ ਇਹ ਨਹੀਂ ਦਿਖਾਉਂਦਾ ਕਿ ਵਾਧਾ ਕੈਂਪਾਂ ਕਾਰਨ ਹੋਇਆ।",
        ),
      },
      {
        text: t(
          "Most of the new savings accounts last year were opened by people living in villages.",
          "पिछले वर्ष अधिकतर नए बचत खाते गाँवों में रहने वाले लोगों ने खोले।",
          "ਪਿਛਲੇ ਸਾਲ ਬਹੁਤੇ ਨਵੇਂ ਬੱਚਤ ਖਾਤੇ ਪਿੰਡਾਂ ਵਿੱਚ ਰਹਿਣ ਵਾਲੇ ਲੋਕਾਂ ਨੇ ਖੋਲ੍ਹੇ।",
        ),
        follows: false,
        why: t(
          "The statement does not say where the new account holders lived; with camps only in villages this seems possible, but nothing supports it.",
          "कथन यह नहीं बताता कि नए खाताधारक कहाँ रहते थे; शिविर केवल गाँवों में होने से यह संभव लगता है, पर इसका कोई आधार नहीं दिया गया।",
          "ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਨਵੇਂ ਖਾਤਾਧਾਰਕ ਕਿੱਥੇ ਰਹਿੰਦੇ ਸਨ; ਕੈਂਪ ਸਿਰਫ਼ ਪਿੰਡਾਂ ਵਿੱਚ ਹੋਣ ਕਾਰਨ ਇਹ ਸੰਭਵ ਲੱਗਦਾ ਹੈ, ਪਰ ਇਸ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।",
        ),
      },
    ],
  },
];
