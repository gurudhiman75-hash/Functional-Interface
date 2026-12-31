/**
 * Number words 0–100. Where Punjabi has more than one accepted spelling
 * (ਪੱਚੀ/ਪੰਝੀ, ਬਤਾਲੀ/ਬਿਆਲੀ, ਉਣਾਹਠ/ਉਨਾਹਠ), one form is used here and the
 * other is never offered as a wrong option.
 */
export const NUMBER_WORDS: readonly string[] = [
  "ਸਿਫ਼ਰ", "ਇੱਕ", "ਦੋ", "ਤਿੰਨ", "ਚਾਰ", "ਪੰਜ", "ਛੇ", "ਸੱਤ", "ਅੱਠ", "ਨੌਂ",
  "ਦਸ", "ਗਿਆਰਾਂ", "ਬਾਰਾਂ", "ਤੇਰਾਂ", "ਚੌਦਾਂ", "ਪੰਦਰਾਂ", "ਸੋਲਾਂ", "ਸਤਾਰਾਂ", "ਅਠਾਰਾਂ", "ਉੱਨੀ",
  "ਵੀਹ", "ਇੱਕੀ", "ਬਾਈ", "ਤੇਈ", "ਚੌਵੀ", "ਪੱਚੀ", "ਛੱਬੀ", "ਸਤਾਈ", "ਅਠਾਈ", "ਉਣੱਤੀ",
  "ਤੀਹ", "ਇਕੱਤੀ", "ਬੱਤੀ", "ਤੇਤੀ", "ਚੌਂਤੀ", "ਪੈਂਤੀ", "ਛੱਤੀ", "ਸੈਂਤੀ", "ਅਠੱਤੀ", "ਉਣਤਾਲੀ",
  "ਚਾਲੀ", "ਇਕਤਾਲੀ", "ਬਤਾਲੀ", "ਤਰਤਾਲੀ", "ਚੁਤਾਲੀ", "ਪੰਤਾਲੀ", "ਛਿਆਲੀ", "ਸੰਤਾਲੀ", "ਅਠਤਾਲੀ", "ਉਣੰਜਾ",
  "ਪੰਜਾਹ", "ਇਕਵੰਜਾ", "ਬਵੰਜਾ", "ਤਰਵੰਜਾ", "ਚੁਰੰਜਾ", "ਪਚਵੰਜਾ", "ਛਪੰਜਾ", "ਸਤਵੰਜਾ", "ਅਠਵੰਜਾ", "ਉਣਾਹਠ",
  "ਸੱਠ", "ਇਕਾਹਠ", "ਬਾਹਠ", "ਤਰੇਹਠ", "ਚੌਂਹਠ", "ਪੈਂਹਠ", "ਛਿਆਹਠ", "ਸਤਾਹਠ", "ਅਠਾਹਠ", "ਉਣ੍ਹੱਤਰ",
  "ਸੱਤਰ", "ਇਕਹੱਤਰ", "ਬਹੱਤਰ", "ਤਿਹੱਤਰ", "ਚੁਹੱਤਰ", "ਪੰਝੱਤਰ", "ਛਿਹੱਤਰ", "ਸਤੱਤਰ", "ਅਠੱਤਰ", "ਉਣਾਸੀ",
  "ਅੱਸੀ", "ਇਕਾਸੀ", "ਬਿਆਸੀ", "ਤਿਰਾਸੀ", "ਚੁਰਾਸੀ", "ਪਚਾਸੀ", "ਛਿਆਸੀ", "ਸਤਾਸੀ", "ਅਠਾਸੀ", "ਉਣਾਨਵੇਂ",
  "ਨੱਬੇ", "ਇਕਾਨਵੇਂ", "ਬਾਨਵੇਂ", "ਤਿਰਾਨਵੇਂ", "ਚੁਰਾਨਵੇਂ", "ਪਚਾਨਵੇਂ", "ਛਿਆਨਵੇਂ", "ਸਤਾਨਵੇਂ", "ਅਠਾਨਵੇਂ", "ਨੜਿਨਵੇਂ",
  "ਸੌ",
];

/** ਉੱਨੀ … ਉਣਾਨਵੇਂ: the group PSSSB papers test most often. */
export const NINES = [19, 29, 39, 49, 59, 69, 79, 89] as const;

export interface DesiMonth {
  readonly name: string;
  readonly from: string;
  readonly to: string;
}
/** Desi year order. Each month runs from mid-month to mid-month. */
export const DESI_MONTHS: readonly DesiMonth[] = [
  { name: "ਚੇਤ", from: "ਮਾਰਚ", to: "ਅਪਰੈਲ" },
  { name: "ਵੈਸਾਖ", from: "ਅਪਰੈਲ", to: "ਮਈ" },
  { name: "ਜੇਠ", from: "ਮਈ", to: "ਜੂਨ" },
  { name: "ਹਾੜ", from: "ਜੂਨ", to: "ਜੁਲਾਈ" },
  { name: "ਸਾਉਣ", from: "ਜੁਲਾਈ", to: "ਅਗਸਤ" },
  { name: "ਭਾਦੋਂ", from: "ਅਗਸਤ", to: "ਸਤੰਬਰ" },
  { name: "ਅੱਸੂ", from: "ਸਤੰਬਰ", to: "ਅਕਤੂਬਰ" },
  { name: "ਕੱਤਕ", from: "ਅਕਤੂਬਰ", to: "ਨਵੰਬਰ" },
  { name: "ਮੱਘਰ", from: "ਨਵੰਬਰ", to: "ਦਸੰਬਰ" },
  { name: "ਪੋਹ", from: "ਦਸੰਬਰ", to: "ਜਨਵਰੀ" },
  { name: "ਮਾਘ", from: "ਜਨਵਰੀ", to: "ਫ਼ਰਵਰੀ" },
  { name: "ਫੱਗਣ", from: "ਫ਼ਰਵਰੀ", to: "ਮਾਰਚ" },
];

export const ORDINALS = ["ਪਹਿਲਾ", "ਦੂਜਾ", "ਤੀਜਾ", "ਚੌਥਾ", "ਪੰਜਵਾਂ", "ਛੇਵਾਂ",
  "ਸੱਤਵਾਂ", "ਅੱਠਵਾਂ", "ਨੌਵਾਂ", "ਦਸਵਾਂ", "ਗਿਆਰ੍ਹਵਾਂ", "ਬਾਰ੍ਹਵਾਂ"] as const;

/** Six seasons in desi-year order, two months each. */
export const SEASONS = ["ਬਸੰਤ", "ਗਰਮੀ", "ਬਰਸਾਤ", "ਸਰਦ", "ਹੇਮੰਤ", "ਸ਼ਿਸ਼ਰ"] as const;

export interface SpellingAuthority {
  readonly id: string;
  readonly askPa: string;
  readonly correct: string;
  readonly incorrect: readonly [string, string, string];
}
/**
 * Only names whose spelling is settled. ਵੈਸਾਖ/ਵਿਸਾਖ, ਹਾੜ/ਹਾੜ੍ਹ, ਭਾਦੋਂ/ਭਾਦਰੋਂ,
 * ਅਪਰੈਲ/ਅਪ੍ਰੈਲ and the word for 59 are left out: more than one form is in use.
 * ਸ਼ਨੀਵਾਰ and ਸਾਵਣ are real words, so they are not used as wrong options.
 */
export const SPELLINGS: readonly SpellingAuthority[] = [
  { id: "CP015-SPL-MON", askPa: "ਐਤਵਾਰ ਤੋਂ ਅਗਲੇ ਦਿਨ ਦੇ ਨਾਂ ਦਾ", correct: "ਸੋਮਵਾਰ", incorrect: ["ਸੌਮਵਾਰ", "ਸੋਮਬਾਰ", "ਸ਼ੋਮਵਾਰ"] },
  { id: "CP015-SPL-TUE", askPa: "ਸੋਮਵਾਰ ਤੋਂ ਅਗਲੇ ਦਿਨ ਦੇ ਨਾਂ ਦਾ", correct: "ਮੰਗਲਵਾਰ", incorrect: ["ਮੰਗਲਬਾਰ", "ਮੱਗਲਵਾਰ", "ਮੰਗਲਵਰ"] },
  { id: "CP015-SPL-WED", askPa: "ਮੰਗਲਵਾਰ ਤੋਂ ਅਗਲੇ ਦਿਨ ਦੇ ਨਾਂ ਦਾ", correct: "ਬੁੱਧਵਾਰ", incorrect: ["ਬੁੱਧਵਰ", "ਬੁੱਧਬਾਰ", "ਬੁੱਦਵਾਰ"] },
  { id: "CP015-SPL-THU", askPa: "ਬੁੱਧਵਾਰ ਤੋਂ ਅਗਲੇ ਦਿਨ ਦੇ ਨਾਂ ਦਾ", correct: "ਵੀਰਵਾਰ", incorrect: ["ਵੀਰਵਰ", "ਵੀਰਬਾਰ", "ਬੀਰਬਾਰ"] },
  { id: "CP015-SPL-FRI", askPa: "ਵੀਰਵਾਰ ਤੋਂ ਅਗਲੇ ਦਿਨ ਦੇ ਨਾਂ ਦਾ", correct: "ਸ਼ੁੱਕਰਵਾਰ", incorrect: ["ਸ਼ੁੱਕਰਵਰ", "ਸ਼ੁੱਕਰਵਾੜ", "ਸ਼ੁੱਕਰਬਾਰ"] },
  { id: "CP015-SPL-SAT", askPa: "ਸ਼ੁੱਕਰਵਾਰ ਤੋਂ ਅਗਲੇ ਦਿਨ ਦੇ ਨਾਂ ਦਾ", correct: "ਸ਼ਨਿੱਚਰਵਾਰ", incorrect: ["ਸ਼ਨਿੱਚਰਵਰ", "ਸ਼ਨਿੱਚਰਬਾਰ", "ਸਨਿਚਰਬਾਰ"] },
  { id: "CP015-SPL-SUN", askPa: "ਸੋਮਵਾਰ ਤੋਂ ਪਹਿਲੇ ਦਿਨ ਦੇ ਨਾਂ ਦਾ", correct: "ਐਤਵਾਰ", incorrect: ["ਐਤਵਰ", "ਐਤਬਾਰ", "ਐਂਤਵਾਰ"] },
  { id: "CP015-SPL-JAN", askPa: "ਅੰਗਰੇਜ਼ੀ ਸਾਲ ਦੇ ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਜਨਵਰੀ", incorrect: ["ਜਨਬਰੀ", "ਜੈਨਵਰੀ", "ਜਨਵਰਿ"] },
  { id: "CP015-SPL-FEB", askPa: "ਜਨਵਰੀ ਤੋਂ ਅਗਲੇ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਫ਼ਰਵਰੀ", incorrect: ["ਫ਼ਰਬਰੀ", "ਫ਼ਰਵਰਿ", "ਫ਼ੱਰਵਰੀ"] },
  { id: "CP015-SPL-MAR", askPa: "ਫ਼ਰਵਰੀ ਤੋਂ ਅਗਲੇ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਮਾਰਚ", incorrect: ["ਮਾਰੱਚ", "ਮਾਰਿਚ", "ਮਰਾਚ"] },
  { id: "CP015-SPL-MAY", askPa: "ਜੂਨ ਤੋਂ ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਮਈ", incorrect: ["ਮਇ", "ਮੇਈ", "ਮਈਂ"] },
  { id: "CP015-SPL-JUN", askPa: "ਮਈ ਤੋਂ ਅਗਲੇ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਜੂਨ", incorrect: ["ਜੁਨ", "ਜੂੰਨ", "ਜੌਨ"] },
  { id: "CP015-SPL-JUL", askPa: "ਜੂਨ ਤੋਂ ਅਗਲੇ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਜੁਲਾਈ", incorrect: ["ਜੂਲਾਈ", "ਜੁਲਾਇ", "ਜੁਲਈ"] },
  { id: "CP015-SPL-AUG", askPa: "ਜੁਲਾਈ ਤੋਂ ਅਗਲੇ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਅਗਸਤ", incorrect: ["ਅਗਸਤਿ", "ਅੱਗਸਤ", "ਅਗਸੱਤ"] },
  { id: "CP015-SPL-SEP", askPa: "ਅਗਸਤ ਤੋਂ ਅਗਲੇ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਸਤੰਬਰ", incorrect: ["ਸਤੰਬਰਿ", "ਸਤੰਵਰ", "ਸੀਤੰਬਰ"] },
  { id: "CP015-SPL-OCT", askPa: "ਸਤੰਬਰ ਤੋਂ ਅਗਲੇ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਅਕਤੂਬਰ", incorrect: ["ਅਕਤੁਬਰ", "ਅੱਕਤੂਬਰ", "ਅਕਤੂਵਰ"] },
  { id: "CP015-SPL-NOV", askPa: "ਅਕਤੂਬਰ ਤੋਂ ਅਗਲੇ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਨਵੰਬਰ", incorrect: ["ਨਬੰਵਰ", "ਨਵੰਵਰ", "ਨੱਵਬਰ"] },
  { id: "CP015-SPL-DEC", askPa: "ਅੰਗਰੇਜ਼ੀ ਸਾਲ ਦੇ ਆਖ਼ਰੀ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਦਸੰਬਰ", incorrect: ["ਦਸੰਬਰਿ", "ਦਸੰਵਰ", "ਦੀਸੰਬਰ"] },
  { id: "CP015-SPL-N19", askPa: "ਅੰਕ 19 ਨੂੰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਲਿਖਣ ਦਾ", correct: "ਉੱਨੀ", incorrect: ["ਉੱਨੀਅ", "ਉਨ੍ਹੀ", "ਉੱਨਿ"] },
  { id: "CP015-SPL-N50", askPa: "ਅੰਕ 50 ਨੂੰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਲਿਖਣ ਦਾ", correct: "ਪੰਜਾਹ", incorrect: ["ਪਜਾਹ", "ਪੰਜਾ", "ਪੰਜਾਅ"] },
  { id: "CP015-SPL-N95", askPa: "ਅੰਕ 95 ਨੂੰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਲਿਖਣ ਦਾ", correct: "ਪਚਾਨਵੇਂ", incorrect: ["ਪਚੱਨਵੇਂ", "ਪਚ੍ਹਾਨਵੇ", "ਪਚੱਨ੍ਹਵੇਂ"] },
  { id: "CP015-SPL-SAU", askPa: "ਅੱਧ ਜੁਲਾਈ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੇ ਦੇਸੀ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਸਾਉਣ", incorrect: ["ਸਾਊਨ", "ਸਾਉਨ", "ਸਾਊਣ"] },
  { id: "CP015-SPL-ASU", askPa: "ਅੱਧ ਸਤੰਬਰ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੇ ਦੇਸੀ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਅੱਸੂ", incorrect: ["ਅੱਸੂਅ", "ਅੱਸੁ", "ਆਸੂ"] },
  { id: "CP015-SPL-KAT", askPa: "ਅੱਧ ਅਕਤੂਬਰ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੇ ਦੇਸੀ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਕੱਤਕ", incorrect: ["ਕੱਤਕਿ", "ਕੱਤੱਕ", "ਕੱਤਖ"] },
  { id: "CP015-SPL-MAG", askPa: "ਅੱਧ ਨਵੰਬਰ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੇ ਦੇਸੀ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਮੱਘਰ", incorrect: ["ਮੱਘਰਿ", "ਮੱਗਰ", "ਮੰਘਰ"] },
  { id: "CP015-SPL-PHA", askPa: "ਅੱਧ ਫ਼ਰਵਰੀ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੇ ਦੇਸੀ ਮਹੀਨੇ ਦੇ ਨਾਂ ਦਾ", correct: "ਫੱਗਣ", incorrect: ["ਫੱਗਣਿ", "ਫੱਘਨ", "ਫੱਘਣ"] },
];

export const CP015_AUTHORITY_COUNT = NUMBER_WORDS.length + 60 + DESI_MONTHS.length + SEASONS.length + SPELLINGS.length
  + 52 + ORDINALS.length + 12 + 12 + 10 + 4 + 7 + 3 + 2;
