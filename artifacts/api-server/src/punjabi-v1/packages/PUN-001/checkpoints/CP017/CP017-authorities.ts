export interface SoundRow { readonly placePa: string; readonly letters: readonly [string, string, string, string, string] }
/** Column order: voiceless, voiceless aspirated, voiced, tone letter, nasal. */
export const SOUND_ROWS: readonly SoundRow[] = [
  { placePa: "ਕੰਠੀ", letters: ["ਕ", "ਖ", "ਗ", "ਘ", "ਙ"] },
  { placePa: "ਤਾਲਵੀ", letters: ["ਚ", "ਛ", "ਜ", "ਝ", "ਞ"] },
  { placePa: "ਉਲਟ-ਜੀਭੀ", letters: ["ਟ", "ਠ", "ਡ", "ਢ", "ਣ"] },
  { placePa: "ਦੰਤੀ", letters: ["ਤ", "ਥ", "ਦ", "ਧ", "ਨ"] },
  { placePa: "ਹੋਠੀ", letters: ["ਪ", "ਫ", "ਬ", "ਭ", "ਮ"] },
];
export const PLACE_NOTES: readonly string[] = [
  "ਜੀਭ ਦਾ ਪਿਛਲਾ ਹਿੱਸਾ ਕੰਠ ਵੱਲ ਉੱਠਦਾ ਹੈ", "ਜੀਭ ਤਾਲੂ ਨੂੰ ਛੂਹਦੀ ਹੈ", "ਜੀਭ ਦੀ ਨੋਕ ਪਿੱਛੇ ਨੂੰ ਮੁੜਦੀ ਹੈ",
  "ਜੀਭ ਉੱਪਰਲੇ ਦੰਦਾਂ ਨੂੰ ਛੂਹਦੀ ਹੈ", "ਦੋਵੇਂ ਹੋਠ ਆਪਸ ਵਿੱਚ ਜੁੜਦੇ ਹਨ",
];
/**
 * Column 3 (ਘ ਝ ਢ ਧ ਭ) carries tone in modern Punjabi, and scholars disagree on whether
 * to call it voiced aspirated. It is asked about only as the tone letters.
 */
export const SOUND_KINDS = [
  { id: "VOICELESS", column: 0, namePa: "ਅਘੋਸ਼ ਅਲਪ-ਪ੍ਰਾਣ", whyPa: "ਇਸ ਨੂੰ ਬੋਲਣ ਵੇਲੇ ਨਾਦ-ਤੰਦਾਂ ਨਹੀਂ ਕੰਬਦੀਆਂ ਅਤੇ ਹਵਾ ਘੱਟ ਨਿਕਲਦੀ ਹੈ" },
  { id: "ASPIRATED", column: 1, namePa: "ਅਘੋਸ਼ ਮਹਾਂ-ਪ੍ਰਾਣ", whyPa: "ਇਸ ਨੂੰ ਬੋਲਣ ਵੇਲੇ ਨਾਦ-ਤੰਦਾਂ ਨਹੀਂ ਕੰਬਦੀਆਂ ਅਤੇ ਹਵਾ ਜ਼ੋਰ ਨਾਲ ਨਿਕਲਦੀ ਹੈ" },
  { id: "VOICED", column: 2, namePa: "ਸਘੋਸ਼ ਅਲਪ-ਪ੍ਰਾਣ", whyPa: "ਇਸ ਨੂੰ ਬੋਲਣ ਵੇਲੇ ਨਾਦ-ਤੰਦਾਂ ਕੰਬਦੀਆਂ ਹਨ ਅਤੇ ਹਵਾ ਘੱਟ ਨਿਕਲਦੀ ਹੈ" },
  { id: "NASAL", column: 4, namePa: "ਨਾਸਿਕੀ", whyPa: "ਇਸ ਨੂੰ ਬੋਲਣ ਵੇਲੇ ਹਵਾ ਨੱਕ ਰਾਹੀਂ ਨਿਕਲਦੀ ਹੈ" },
] as const;

export const SHORT_VOWELS = ["ਅ", "ਇ", "ਉ"] as const;
export const LONG_VOWELS = ["ਆ", "ਈ", "ਊ", "ਏ", "ਐ", "ਓ", "ਔ"] as const;

export interface Term { readonly id: string; readonly termPa: string; readonly askPa: string; readonly meaningPa: string; readonly near?: readonly string[] }
/** askPa runs straight into “ਕੀ ਕਹਿੰਦੇ ਹਨ?”. near: terms whose meaning overlaps, so they are never set against each other. */
export const TERMS: readonly Term[] = [
  { id: "SVAR", termPa: "ਸਵਰ", askPa: "ਜਿਸ ਧੁਨੀ ਨੂੰ ਬੋਲਣ ਵੇਲੇ ਹਵਾ ਮੂੰਹ ਵਿੱਚੋਂ ਬੇਰੋਕ ਲੰਘੇ, ਉਸ ਨੂੰ", meaningPa: "ਜਿਸ ਧੁਨੀ ਨੂੰ ਬੋਲਣ ਵੇਲੇ ਹਵਾ ਮੂੰਹ ਵਿੱਚੋਂ ਬੇਰੋਕ ਲੰਘਦੀ ਹੈ", near: ["DHUNI"] },
  { id: "VIANJAN", termPa: "ਵਿਅੰਜਨ", askPa: "ਜਿਸ ਧੁਨੀ ਨੂੰ ਬੋਲਣ ਵੇਲੇ ਹਵਾ ਮੂੰਹ ਵਿੱਚ ਕਿਸੇ ਥਾਂ ਰੁਕੇ ਜਾਂ ਰਗੜ ਖਾਵੇ, ਉਸ ਨੂੰ", meaningPa: "ਜਿਸ ਧੁਨੀ ਨੂੰ ਬੋਲਣ ਵੇਲੇ ਹਵਾ ਮੂੰਹ ਵਿੱਚ ਕਿਸੇ ਥਾਂ ਰੁਕਦੀ ਜਾਂ ਰਗੜ ਖਾਂਦੀ ਹੈ", near: ["DHUNI"] },
  { id: "DHUNI", termPa: "ਧੁਨੀ", askPa: "ਬੋਲਣ ਵੇਲੇ ਉਚਾਰਨ ਅੰਗਾਂ ਨਾਲ ਪੈਦਾ ਹੋਈ ਆਵਾਜ਼ ਨੂੰ", meaningPa: "ਬੋਲਣ ਵੇਲੇ ਉਚਾਰਨ ਅੰਗਾਂ ਨਾਲ ਪੈਦਾ ਹੋਈ ਆਵਾਜ਼", near: ["NIRARTHAK"] },
  { id: "BHAVANSH", termPa: "ਭਾਵਾਂਸ਼", askPa: "ਭਾਸ਼ਾ ਦੀ ਛੋਟੀ ਤੋਂ ਛੋਟੀ ਅਰਥ ਵਾਲੀ ਇਕਾਈ ਨੂੰ", meaningPa: "ਭਾਸ਼ਾ ਦੀ ਛੋਟੀ ਤੋਂ ਛੋਟੀ ਅਰਥ ਵਾਲੀ ਇਕਾਈ", near: ["FREE", "BOUND", "SARTHAK"] },
  { id: "FREE", termPa: "ਸੁਤੰਤਰ ਭਾਵਾਂਸ਼", askPa: "ਜਿਹੜੇ ਭਾਵਾਂਸ਼ ਇਕੱਲੇ ਵੀ ਵਰਤੇ ਜਾ ਸਕਣ, ਉਹਨਾਂ ਨੂੰ", meaningPa: "ਅਰਥ ਵਾਲੀ ਛੋਟੀ ਇਕਾਈ, ਜੋ ਇਕੱਲੀ ਵੀ ਵਰਤੀ ਜਾ ਸਕਦੀ ਹੈ", near: ["SARTHAK"] },
  { id: "BOUND", termPa: "ਬੰਧੇਜੀ ਭਾਵਾਂਸ਼", askPa: "ਜਿਹੜੇ ਭਾਵਾਂਸ਼ ਇਕੱਲੇ ਨਾ ਵਰਤੇ ਜਾ ਸਕਣ, ਉਹਨਾਂ ਨੂੰ", meaningPa: "ਅਰਥ ਵਾਲੀ ਛੋਟੀ ਇਕਾਈ, ਜੋ ਇਕੱਲੀ ਨਹੀਂ ਵਰਤੀ ਜਾ ਸਕਦੀ" },
  { id: "VAK", termPa: "ਵਾਕ", askPa: "ਭਾਸ਼ਾ ਦੀ ਸਭ ਤੋਂ ਵੱਡੀ ਵਿਆਕਰਨਿਕ ਇਕਾਈ ਨੂੰ", meaningPa: "ਭਾਸ਼ਾ ਦੀ ਸਭ ਤੋਂ ਵੱਡੀ ਵਿਆਕਰਨਿਕ ਇਕਾਈ" },
  { id: "LIPI", termPa: "ਲਿਪੀ", askPa: "ਬੋਲੀ ਨੂੰ ਲਿਖਣ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਚਿੰਨ੍ਹਾਂ ਦੇ ਪ੍ਰਬੰਧ ਨੂੰ", meaningPa: "ਬੋਲੀ ਨੂੰ ਲਿਖਣ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਚਿੰਨ੍ਹਾਂ ਦਾ ਪ੍ਰਬੰਧ" },
  { id: "VIAKARAN", termPa: "ਵਿਆਕਰਨ", askPa: "ਜਿਨ੍ਹਾਂ ਨਿਯਮਾਂ ਤੋਂ ਭਾਸ਼ਾ ਦੀ ਸ਼ੁੱਧ ਵਰਤੋਂ ਦਾ ਗਿਆਨ ਮਿਲੇ, ਉਹਨਾਂ ਨੂੰ", meaningPa: "ਨਿਯਮ, ਜਿਨ੍ਹਾਂ ਤੋਂ ਭਾਸ਼ਾ ਦੀ ਸ਼ੁੱਧ ਵਰਤੋਂ ਦਾ ਗਿਆਨ ਮਿਲਦਾ ਹੈ" },
  { id: "UPBHASHA", termPa: "ਉਪਭਾਸ਼ਾ", askPa: "ਕਿਸੇ ਖ਼ਾਸ ਇਲਾਕੇ ਵਿੱਚ ਬੋਲੇ ਜਾਂਦੇ ਭਾਸ਼ਾ ਦੇ ਰੂਪ ਨੂੰ", meaningPa: "ਕਿਸੇ ਖ਼ਾਸ ਇਲਾਕੇ ਵਿੱਚ ਬੋਲਿਆ ਜਾਂਦਾ ਭਾਸ਼ਾ ਦਾ ਰੂਪ", near: ["MAT"] },
  { id: "TAKSALI", termPa: "ਟਕਸਾਲੀ ਭਾਸ਼ਾ", askPa: "ਪੁਸਤਕਾਂ, ਸਿੱਖਿਆ ਅਤੇ ਦਫ਼ਤਰਾਂ ਵਿੱਚ ਵਰਤੇ ਜਾਂਦੇ ਭਾਸ਼ਾ ਦੇ ਮਿਆਰੀ ਰੂਪ ਨੂੰ", meaningPa: "ਭਾਸ਼ਾ ਦਾ ਮਿਆਰੀ ਰੂਪ, ਜੋ ਪੁਸਤਕਾਂ, ਸਿੱਖਿਆ ਅਤੇ ਦਫ਼ਤਰਾਂ ਵਿੱਚ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ" },
  { id: "MAT", termPa: "ਮਾਤ ਭਾਸ਼ਾ", askPa: "ਬਚਪਨ ਵਿੱਚ ਆਪਣੇ ਪਰਿਵਾਰ ਤੋਂ ਸਿੱਖੀ ਭਾਸ਼ਾ ਨੂੰ", meaningPa: "ਭਾਸ਼ਾ, ਜੋ ਬੱਚਾ ਬਚਪਨ ਵਿੱਚ ਆਪਣੇ ਪਰਿਵਾਰ ਤੋਂ ਸਿੱਖਦਾ ਹੈ" },
  { id: "ANTAR", termPa: "ਅੰਤਰਰਾਸ਼ਟਰੀ ਭਾਸ਼ਾ", askPa: "ਵੱਖ-ਵੱਖ ਦੇਸ਼ਾਂ ਦੇ ਲੋਕਾਂ ਨੂੰ ਆਪਸ ਵਿੱਚ ਜੋੜਨ ਵਾਲੀ ਭਾਸ਼ਾ ਨੂੰ", meaningPa: "ਭਾਸ਼ਾ, ਜੋ ਵੱਖ-ਵੱਖ ਦੇਸ਼ਾਂ ਦੇ ਲੋਕਾਂ ਨੂੰ ਆਪਸ ਵਿੱਚ ਜੋੜਦੀ ਹੈ", near: ["PIDGIN"] },
  { id: "PIDGIN", termPa: "ਪਿਜਿਨ ਭਾਸ਼ਾ", askPa: "ਵੱਖਰੀਆਂ ਭਾਸ਼ਾਵਾਂ ਵਾਲੇ ਸਮੂਹਾਂ ਦੇ ਸੀਮਤ ਲੈਣ-ਦੇਣ ਲਈ ਵਿਕਸਿਤ ਹੋਈ ਸਰਲ ਸੰਪਰਕ ਭਾਸ਼ਾ ਨੂੰ", meaningPa: "ਵੱਖਰੀਆਂ ਭਾਸ਼ਾਵਾਂ ਵਾਲੇ ਸਮੂਹਾਂ ਦੇ ਸੀਮਤ ਲੈਣ-ਦੇਣ ਲਈ ਵਿਕਸਿਤ ਹੋਈ ਸਰਲ ਸੰਪਰਕ ਭਾਸ਼ਾ" },
  { id: "TATSAM", termPa: "ਤਤਸਮ ਸ਼ਬਦ", askPa: "ਸੰਸਕ੍ਰਿਤ ਤੋਂ ਮੂਲ ਰੂਪ ਬਦਲੇ ਬਿਨਾਂ ਲਏ ਗਏ ਸ਼ਬਦਾਂ ਨੂੰ", meaningPa: "ਸੰਸਕ੍ਰਿਤ ਤੋਂ ਮੂਲ ਰੂਪ ਬਦਲੇ ਬਿਨਾਂ ਲਏ ਗਏ ਸ਼ਬਦ" },
  { id: "TADBHAV", termPa: "ਤਦਭਵ ਸ਼ਬਦ", askPa: "ਸੰਸਕ੍ਰਿਤ ਦੇ ਸ਼ਬਦਾਂ ਤੋਂ ਸਮੇਂ ਨਾਲ ਬਦਲ ਕੇ ਬਣੇ ਸ਼ਬਦਾਂ ਨੂੰ", meaningPa: "ਸੰਸਕ੍ਰਿਤ ਦੇ ਸ਼ਬਦਾਂ ਤੋਂ ਸਮੇਂ ਨਾਲ ਬਦਲ ਕੇ ਬਣੇ ਸ਼ਬਦ" },
  { id: "SARTHAK", termPa: "ਸਾਰਥਕ ਸ਼ਬਦ", askPa: "ਜਿਨ੍ਹਾਂ ਸ਼ਬਦਾਂ ਦਾ ਕੋਈ ਅਰਥ ਨਿਕਲਦਾ ਹੋਵੇ, ਉਹਨਾਂ ਨੂੰ", meaningPa: "ਸ਼ਬਦ, ਜਿਨ੍ਹਾਂ ਦਾ ਕੋਈ ਅਰਥ ਨਿਕਲਦਾ ਹੋਵੇ", near: ["TATSAM", "TADBHAV"] },
  { id: "NIRARTHAK", termPa: "ਨਿਰਾਰਥਕ ਸ਼ਬਦ", askPa: "‘ਪਾਣੀ-ਧਾਣੀ’ ਵਿੱਚ ‘ਧਾਣੀ’ ਵਰਗੇ ਸ਼ਬਦਾਂ ਨੂੰ, ਜਿਨ੍ਹਾਂ ਦਾ ਆਪਣਾ ਕੋਈ ਅਰਥ ਨਹੀਂ ਹੁੰਦਾ,", meaningPa: "ਸ਼ਬਦ, ਜਿਨ੍ਹਾਂ ਦਾ ਆਪਣਾ ਕੋਈ ਅਰਥ ਨਾ ਹੋਵੇ, ਜਿਵੇਂ ‘ਪਾਣੀ-ਧਾਣੀ’ ਵਿੱਚ ‘ਧਾਣੀ’" },
  {"id": "PHONEME", "termPa": "ਧੁਨੀਗ੍ਰਾਮ", "askPa": "ਜਿਹੜੀ ਧੁਨੀ ਇਕਾਈ ਦੀ ਥਾਂ ਦੂਜੀ ਧੁਨੀ ਰੱਖਣ ਨਾਲ ਸ਼ਬਦ ਦਾ ਅਰਥ ਬਦਲ ਸਕਦਾ ਹੈ, ਉਸ ਨੂੰ", "meaningPa": "ਉਸੇ ਸਥਾਨ ਉੱਤੇ ਬਦਲਣ ਨਾਲ ਸ਼ਬਦ ਦਾ ਅਰਥ ਬਦਲ ਸਕਣ ਵਾਲੀ ਧੁਨੀ ਇਕਾਈ", "near": ["DHUNI", "SVAR", "VIANJAN"]},
  {"id": "CONTACT", "termPa": "ਸੰਪਰਕ ਭਾਸ਼ਾ", "askPa": "ਵੱਖਰੀਆਂ ਮਾਤ ਭਾਸ਼ਾਵਾਂ ਵਾਲੇ ਲੋਕਾਂ ਦੇ ਆਪਸੀ ਸੰਚਾਰ ਲਈ ਵਰਤੀ ਸਾਂਝੀ ਭਾਸ਼ਾ ਨੂੰ", "meaningPa": "ਵੱਖਰੀਆਂ ਮਾਤ ਭਾਸ਼ਾਵਾਂ ਵਾਲੇ ਲੋਕਾਂ ਦੇ ਆਪਸੀ ਸੰਚਾਰ ਲਈ ਵਰਤੀ ਸਾਂਝੀ ਭਾਸ਼ਾ", "near": ["ANTAR", "PIDGIN"]},
  {"id": "OFFICIAL", "termPa": "ਰਾਜ ਭਾਸ਼ਾ", "askPa": "ਰਾਜ ਦੇ ਸਰਕਾਰੀ ਕੰਮਕਾਜ ਲਈ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਭਾਸ਼ਾ ਨੂੰ", "meaningPa": "ਰਾਜ ਦੇ ਸਰਕਾਰੀ ਕੰਮਕਾਜ ਲਈ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਭਾਸ਼ਾ", "near": ["TAKSALI"]},
  {"id": "TONE", "termPa": "ਸੁਰ", "askPa": "ਜਦੋਂ ਆਵਾਜ਼ ਦੀ ਉਚਾਈ ਨਾਲ ਸ਼ਬਦਾਂ ਦੇ ਅਰਥ ਵੱਖ ਹੁੰਦੇ ਹਨ ਤਾਂ ਇਸ ਲੱਛਣ ਨੂੰ", "meaningPa": "ਆਵਾਜ਼ ਦੀ ਉਚਾਈ ਦਾ ਅਜਿਹਾ ਫ਼ਰਕ ਜੋ ਸ਼ਬਦਾਂ ਦੇ ਅਰਥ ਨਿਖੇੜ ਸਕੇ", "near": []},
  {"id": "STRESS", "termPa": "ਬਲ", "askPa": "ਸ਼ਬਦ ਦੇ ਕਿਸੇ ਉਚਾਰਖੰਡ ਉੱਤੇ ਦਿੱਤੇ ਵਾਧੂ ਜ਼ੋਰ ਨੂੰ", "meaningPa": "ਸ਼ਬਦ ਦੇ ਕਿਸੇ ਉਚਾਰਖੰਡ ਉੱਤੇ ਦਿੱਤਾ ਵਾਧੂ ਜ਼ੋਰ", "near": []},
  {"id": "NASALITY", "termPa": "ਨਾਸਿਕਤਾ", "askPa": "ਸਵਰ ਬੋਲਦਿਆਂ ਹਵਾ ਮੂੰਹ ਦੇ ਨਾਲ ਨੱਕ ਵਿੱਚੋਂ ਵੀ ਲੰਘੇ ਤਾਂ ਇਸ ਲੱਛਣ ਨੂੰ", "meaningPa": "ਸਵਰ ਬੋਲਣ ਵੇਲੇ ਹਵਾ ਮੂੰਹ ਦੇ ਨਾਲ ਨੱਕ ਰਾਹੀਂ ਵੀ ਲੰਘਣ ਦਾ ਲੱਛਣ", "near": []},
  {"id": "DOUBLE", "termPa": "ਦੁੱਤਤਾ", "askPa": "ਵਿਅੰਜਨ ਦੇ ਦੁੱਗਣੇ ਉਚਾਰਨ ਨੂੰ", "meaningPa": "ਵਿਅੰਜਨ ਦਾ ਦੁੱਗਣਾ ਉਚਾਰਨ", "near": []},
  {"id": "FRICTION", "termPa": "ਰਗੜਵਾਂ ਵਿਅੰਜਨ", "askPa": "ਤੰਗ ਰਸਤੇ ਵਿੱਚੋਂ ਹਵਾ ਰਗੜ ਨਾਲ ਲੰਘਣ ਸਦਕਾ ਬਣੇ ਵਿਅੰਜਨ ਨੂੰ", "meaningPa": "ਤੰਗ ਰਸਤੇ ਵਿੱਚੋਂ ਹਵਾ ਰਗੜ ਨਾਲ ਲੰਘਣ ਸਦਕਾ ਬਣਿਆ ਵਿਅੰਜਨ", "near": ["VIANJAN", "DHUNI"]},
  {"id": "STOP", "termPa": "ਡੱਕਵਾਂ ਵਿਅੰਜਨ", "askPa": "ਹਵਾ ਦਾ ਰਾਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ਰੋਕ ਕੇ ਫਿਰ ਅਚਾਨਕ ਖੋਲ੍ਹਣ ਨਾਲ ਬਣੇ ਵਿਅੰਜਨ ਨੂੰ", "meaningPa": "ਹਵਾ ਦਾ ਰਾਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ਰੋਕ ਕੇ ਫਿਰ ਅਚਾਨਕ ਖੋਲ੍ਹਣ ਨਾਲ ਬਣਿਆ ਵਿਅੰਜਨ", "near": ["VIANJAN", "DHUNI"]},
  {"id": "SYLLABLE", "termPa": "ਉਚਾਰਖੰਡ", "askPa": "ਸਵਰ ਦੁਆਲੇ ਇੱਕ ਇਕਾਈ ਵਜੋਂ ਉਚਾਰੇ ਜਾਂਦੇ ਸ਼ਬਦ ਦੇ ਹਿੱਸੇ ਨੂੰ", "meaningPa": "ਸਵਰ ਨੂੰ ਕੇਂਦਰ ਬਣਾ ਕੇ ਇੱਕ ਇਕਾਈ ਵਜੋਂ ਉਚਾਰਿਆ ਜਾਣ ਵਾਲਾ ਸ਼ਬਦ ਦਾ ਭਾਗ", "near": []},
];

export type DialectId = "MAJHI" | "DOABI" | "MALWAI" | "PUADHI" | "POTHOHARI" | "MULTANI" | "DOGRI";
export interface Dialect { readonly id: DialectId; readonly namePa: string; readonly places: readonly string[] }
/**
 * Only places that sources agree on. Mixed areas such as ਪਟਿਆਲਾ, ਸੰਗਰੂਰ, ਲੁਧਿਆਣਾ
 * and ਫ਼ਤਿਹਗੜ੍ਹ ਸਾਹਿਬ are left out.
 */
export const DIALECTS: readonly Dialect[] = [
  { id: "MAJHI", namePa: "ਮਾਝੀ", places: ["ਅੰਮ੍ਰਿਤਸਰ", "ਤਰਨਤਾਰਨ", "ਗੁਰਦਾਸਪੁਰ"] },
  { id: "DOABI", namePa: "ਦੁਆਬੀ", places: ["ਜਲੰਧਰ", "ਹੁਸ਼ਿਆਰਪੁਰ", "ਕਪੂਰਥਲਾ", "ਨਵਾਂਸ਼ਹਿਰ"] },
  { id: "MALWAI", namePa: "ਮਲਵਈ", places: ["ਬਠਿੰਡਾ", "ਮਾਨਸਾ", "ਮੋਗਾ", "ਫ਼ਰੀਦਕੋਟ", "ਮੁਕਤਸਰ", "ਬਰਨਾਲਾ"] },
  { id: "PUADHI", namePa: "ਪੁਆਧੀ", places: ["ਰੋਪੜ", "ਰਾਜਪੁਰਾ", "ਖਰੜ"] },
  { id: "POTHOHARI", namePa: "ਪੋਠੋਹਾਰੀ", places: ["ਰਾਵਲਪਿੰਡੀ", "ਜਿਹਲਮ"] },
  { id: "MULTANI", namePa: "ਮੁਲਤਾਨੀ", places: ["ਮੁਲਤਾਨ"] },
  { id: "DOGRI", namePa: "ਡੋਗਰੀ", places: ["ਜੰਮੂ", "ਊਧਮਪੁਰ"] },
];

export interface DialectFact { readonly id: string; readonly dialect: DialectId; readonly askPa: string; readonly notePa: string; readonly avoid?: readonly DialectId[] }
/** avoid: dialects that share the feature to some degree, so they are not offered as wrong. */
export const DIALECT_FACTS: readonly DialectFact[] = [
  { id: "CP017-DF-01", dialect: "MAJHI", askPa: "ਪੰਜਾਬੀ ਦੇ ਟਕਸਾਲੀ ਰੂਪ ਦਾ ਆਧਾਰ ਮੰਨੀ ਜਾਂਦੀ ਉਪਭਾਸ਼ਾ", notePa: "ਟਕਸਾਲੀ ਪੰਜਾਬੀ ਦਾ ਆਧਾਰ ਮਾਝੀ ਹੈ।" },
  { id: "CP017-DF-02", dialect: "MAJHI", askPa: "ਬਿਆਸ ਅਤੇ ਰਾਵੀ ਦਰਿਆਵਾਂ ਦੇ ਵਿਚਕਾਰਲੇ ਇਲਾਕੇ ਦੀ ਉਪਭਾਸ਼ਾ", notePa: "ਬਿਆਸ ਤੇ ਰਾਵੀ ਦੇ ਵਿਚਕਾਰ ਮਾਝਾ ਹੈ। ਇੱਥੇ ਮਾਝੀ ਬੋਲੀ ਜਾਂਦੀ ਹੈ।" },
  { id: "CP017-DF-03", dialect: "MAJHI", askPa: "ਰਵਾਇਤੀ ਵਰਣਨ ਅਨੁਸਾਰ ਪੰਜੇ ਨਾਸਿਕੀ ਵਿਅੰਜਨ ਙ, ਞ, ਣ, ਨ ਅਤੇ ਮ ਵਾਲੀ ਉਪਭਾਸ਼ਾ", notePa: "ਮਾਝੀ ਵਿੱਚ ਰਵਾਇਤੀ ਵਰਣਨ ਅਨੁਸਾਰ ਪੰਜੇ ਨਾਸਿਕੀ ਵਿਅੰਜਨ ਮਿਲਦੇ ਹਨ।", avoid: ["POTHOHARI", "MULTANI", "DOGRI"] },
  { id: "CP017-DF-04", dialect: "DOABI", askPa: "ਬਿਆਸ ਅਤੇ ਸਤਲੁਜ ਦਰਿਆਵਾਂ ਦੇ ਵਿਚਕਾਰਲੇ ਇਲਾਕੇ ਦੀ ਉਪਭਾਸ਼ਾ", notePa: "ਦੋ ਦਰਿਆਵਾਂ ਵਿਚਕਾਰਲੀ ਧਰਤੀ ਨੂੰ ਦੁਆਬਾ ਕਹਿੰਦੇ ਹਨ। ਇੱਥੋਂ ਦੀ ਬੋਲੀ ਦੁਆਬੀ ਹੈ।" },
  { id: "CP017-DF-05", dialect: "DOABI", askPa: "ਹੁਸ਼ਿਆਰਪੁਰ ਵੱਲ ‘ਸੀਗਾ’ ਅਤੇ ‘ਸੀਗੀ’ ਵਰਗੇ ਕਿਰਿਆ ਰੂਪਾਂ ਵਾਲੀ ਉਪਭਾਸ਼ਾ", notePa: "ਹੁਸ਼ਿਆਰਪੁਰ ਦੁਆਬੇ ਵਿੱਚ ਹੈ। ਇੱਥੇ ਭੂਤ ਕਾਲ ਲਈ ‘ਸੀਗਾ’ ਤੇ ‘ਸੀਗੀ’ ਵਰਗੇ ਰੂਪ ਵੀ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।" },
  { id: "CP017-DF-06", dialect: "DOABI", askPa: "ਜਲੰਧਰ ਦੇ ਖੇਤਰ ਵਿੱਚ ‘ਵੱਛਾ’ ਨੂੰ ‘ਬੱਛਾ’ ਬੋਲਣ ਵਾਂਗ ਸ਼ਬਦ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ‘ਵ’ ਦੀ ਥਾਂ ‘ਬ’ ਵਰਤਣ ਵਾਲੀ ਉਪਭਾਸ਼ਾ", notePa: "ਦੁਆਬੀ ਵਿੱਚ ਸ਼ਬਦ ਦੇ ਸ਼ੁਰੂ ਦਾ ‘ਵ’ ਅਕਸਰ ‘ਬ’ ਬੋਲਿਆ ਜਾਂਦਾ ਹੈ।", avoid: ["MALWAI", "PUADHI", "DOGRI"] },
  { id: "CP017-DF-07", dialect: "MALWAI", askPa: "ਬਠਿੰਡੇ ਦੇ ਖੇਤਰ ਵਿੱਚ ‘ਤੀਵੀਂ’ ਨੂੰ ‘ਤੀਮੀਂ’ ਬੋਲਣ ਵਾਂਗ ‘ਵ’ ਦੀ ਥਾਂ ‘ਮ’ ਵਰਤਣ ਵਾਲੀ ਉਪਭਾਸ਼ਾ", notePa: "ਮਲਵਈ ਵਿੱਚ ਕਈ ਸ਼ਬਦਾਂ ਵਿੱਚ ‘ਵ’ ਦੀ ਥਾਂ ‘ਮ’ ਬੋਲਿਆ ਜਾਂਦਾ ਹੈ।" },
  { id: "CP017-DF-08", dialect: "PUADHI", askPa: "ਰੋਪੜ ਵੱਲ ‘ਸਾਨੂੰ’ ਲਈ ‘ਹਮਾਨੂੰ’ ਵਰਤਣ ਵਾਲੀ ਉਪਭਾਸ਼ਾ", notePa: "ਪੁਆਧੀ ਦੇ ਕੁਝ ਖੇਤਰਾਂ ਵਿੱਚ ‘ਸਾਨੂੰ’ ਦੀ ਥਾਂ ‘ਹਮਾਨੂੰ’ ਸੁਣਨ ਨੂੰ ਮਿਲਦਾ ਹੈ।" },
  { id: "CP017-DF-09", dialect: "PUADHI", askPa: "ਪੰਜਾਬ ਦੇ ਪੂਰਬੀ ਖੇਤਰ ਵਿੱਚ ‘ਹੁਣ’ ਲਈ ‘ਇਬ’ ਵਰਤਣ ਵਾਲੀ ਉਪਭਾਸ਼ਾ", notePa: "ਪੁਆਧ ਦੇ ਕੁਝ ਇਲਾਕਿਆਂ ਵਿੱਚ ‘ਇਬ’ ਦਾ ਅਰਥ ‘ਹੁਣ’ ਹੈ।", avoid: ["MALWAI"] },
  { id: "CP017-DF-10", dialect: "PUADHI", askPa: "ਪੰਜਾਬ ਦੇ ਪੂਰਬੀ ਪਾਸੇ, ਘੱਗਰ ਦਰਿਆ ਵੱਲ ਬੋਲੀ ਜਾਂਦੀ ਉਪਭਾਸ਼ਾ", notePa: "ਪੁਆਧੀ ਪੰਜਾਬ ਦੇ ਪੂਰਬੀ ਪਾਸੇ, ਸਤਲੁਜ ਤੇ ਘੱਗਰ ਦੇ ਵਿਚਕਾਰ ਬੋਲੀ ਜਾਂਦੀ ਹੈ।", avoid: ["MALWAI"] },
];

export interface ScriptFact { readonly id: string; readonly askPa: string; readonly correct: string; readonly wrong: readonly [string, string, string]; readonly notePa: string }
export const SCRIPT_FACTS: readonly ScriptFact[] = [
  { id: "CP017-SF-01", askPa: "ਗੁਰਮੁਖੀ ਲਿਪੀ ਕਿਹੜੇ ਲਿਪੀ-ਪਰਿਵਾਰ ਵਿੱਚੋਂ ਹੈ?", correct: "ਬ੍ਰਹਮੀ", wrong: ["ਰੋਮਨ", "ਫ਼ਾਰਸੀ", "ਚੀਨੀ"], notePa: "ਗੁਰਮੁਖੀ ਬ੍ਰਹਮੀ ਲਿਪੀ ਦੇ ਪਰਿਵਾਰ ਵਿੱਚੋਂ ਹੈ।" },
  { id: "CP017-SF-02", askPa: "ਪਾਕਿਸਤਾਨੀ ਪੰਜਾਬ ਵਿੱਚ ਪੰਜਾਬੀ ਕਿਹੜੀ ਲਿਪੀ ਵਿੱਚ ਲਿਖੀ ਜਾਂਦੀ ਹੈ?", correct: "ਸ਼ਾਹਮੁਖੀ", wrong: ["ਗੁਰਮੁਖੀ", "ਦੇਵਨਾਗਰੀ", "ਰੋਮਨ"], notePa: "ਪਾਕਿਸਤਾਨੀ ਪੰਜਾਬ ਵਿੱਚ ਪੰਜਾਬੀ ਸ਼ਾਹਮੁਖੀ ਲਿਪੀ ਵਿੱਚ ਲਿਖੀ ਜਾਂਦੀ ਹੈ।" },
  { id: "CP017-SF-03", askPa: "ਭਾਰਤੀ ਪੰਜਾਬ ਵਿੱਚ ਪੰਜਾਬੀ ਕਿਹੜੀ ਲਿਪੀ ਵਿੱਚ ਲਿਖੀ ਜਾਂਦੀ ਹੈ?", correct: "ਗੁਰਮੁਖੀ", wrong: ["ਸ਼ਾਹਮੁਖੀ", "ਦੇਵਨਾਗਰੀ", "ਰੋਮਨ"], notePa: "ਭਾਰਤੀ ਪੰਜਾਬ ਵਿੱਚ ਪੰਜਾਬੀ ਗੁਰਮੁਖੀ ਲਿਪੀ ਵਿੱਚ ਲਿਖੀ ਜਾਂਦੀ ਹੈ।" },
  { id: "CP017-SF-04", askPa: "ਪੰਜਾਬੀ ਵਿੱਚ ਸਵਰ ਧੁਨੀਆਂ ਕਿੰਨੀਆਂ ਹਨ?", correct: "ਦਸ", wrong: ["ਤਿੰਨ", "ਪੰਜ", "ਪੈਂਤੀ"], notePa: "ਪੰਜਾਬੀ ਵਿੱਚ ਦਸ ਸਵਰ ਹਨ: ਅ, ਆ, ਇ, ਈ, ਉ, ਊ, ਏ, ਐ, ਓ ਅਤੇ ਔ।" },
  { id: "CP017-SF-05", askPa: "ਪੰਜਾਬੀ ਦੀਆਂ ਸੁਰਾਂ ਦੇ ਤਿੰਨ ਰਵਾਇਤੀ ਭੇਦ ਕਿਹੜੇ ਹਨ?", correct: "ਨੀਵੀਂ, ਪੱਧਰੀ, ਉੱਚੀ", wrong: ["ਲਘੂ, ਦੀਰਘ, ਦੁੱਤ","ਦੰਤੀ, ਤਾਲਵੀ, ਹੋਠੀ","ਸਵਰ, ਵਿਅੰਜਨ, ਲਗ"], notePa: "ਸੁਰ ਦਾ ਸੰਬੰਧ ਆਵਾਜ਼ ਦੀ ਉਚਾਈ ਨਾਲ ਹੈ। ਪੱਧਰੀ ਸੁਰ ਨੂੰ ਸਾਵੀਂ ਸੁਰ ਵੀ ਕਹਿੰਦੇ ਹਨ।" },
  { id: "CP017-SF-06", askPa: "‘ਘੋੜਾ’ ਅਤੇ ‘ਕੋੜਾ’ ਦੇ ਰਵਾਇਤੀ ਉਚਾਰਨ ਵਿੱਚ ਸੁਰਾਂ ਦਾ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?", correct: "ਨੀਵੀਂ ਅਤੇ ਪੱਧਰੀ", wrong: ["ਪੱਧਰੀ ਅਤੇ ਨੀਵੀਂ","ਉੱਚੀ ਅਤੇ ਨੀਵੀਂ","ਪੱਧਰੀ ਅਤੇ ਉੱਚੀ"], notePa: "‘ਘੋੜਾ’ ਨੀਵੀਂ ਸੁਰ ਨਾਲ ਅਤੇ ‘ਕੋੜਾ’ ਪੱਧਰੀ ਸੁਰ ਨਾਲ ਉਚਾਰਿਆ ਜਾਂਦਾ ਹੈ।" },
  { id: "CP017-SF-07", askPa: "‘ਕੋੜਾ’ ਅਤੇ ‘ਕੋਹੜਾ’ ਦੀ ਮਿਸਾਲ ਵਿੱਚ ਕਿਹੜੇ ਸ਼ਬਦ ਦੀ ਸੁਰ ਉੱਚੀ ਹੈ?", correct: "ਕੋਹੜਾ", wrong: ["ਕੋੜਾ","ਦੋਵਾਂ ਦੀ","ਕਿਸੇ ਦੀ ਵੀ ਨਹੀਂ"], notePa: "ਇਸ ਰਵਾਇਤੀ ਮਿਸਾਲ ਵਿੱਚ ‘ਕੋੜਾ’ ਦੀ ਸੁਰ ਪੱਧਰੀ ਤੇ ‘ਕੋਹੜਾ’ ਦੀ ਸੁਰ ਉੱਚੀ ਹੈ।" },
  { id: "CP017-SF-08", askPa: "ਸੁਰ, ਨਾਸਿਕਤਾ ਅਤੇ ਦਬਾਅ ਨੂੰ ਕਿਹੜੀਆਂ ਧੁਨੀਆਂ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?", correct: "ਅਖੰਡੀ ਧੁਨੀਆਂ", wrong: ["ਖੰਡੀ ਧੁਨੀਆਂ", "ਦੰਤੀ ਧੁਨੀਆਂ", "ਤਾਲਵੀ ਧੁਨੀਆਂ"], notePa: "ਇਹਨਾਂ ਨੂੰ ਸਵਰਾਂ ਤੇ ਵਿਅੰਜਨਾਂ ਵਾਂਗ ਵੱਖ ਕਰ ਕੇ ਨਹੀਂ ਬੋਲਿਆ ਜਾ ਸਕਦਾ, ਇਸ ਲਈ ਇਹ ਅਖੰਡੀ ਧੁਨੀਆਂ ਹਨ।" },
  { id: "CP017-SF-09", askPa: "ਸਵਰਾਂ ਅਤੇ ਵਿਅੰਜਨਾਂ ਨੂੰ ਕਿਹੜੀਆਂ ਧੁਨੀਆਂ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?", correct: "ਖੰਡੀ ਧੁਨੀਆਂ", wrong: ["ਅਖੰਡੀ ਧੁਨੀਆਂ", "ਨਾਸਿਕੀ ਧੁਨੀਆਂ", "ਤਾਲਵੀ ਧੁਨੀਆਂ"], notePa: "ਸਵਰ ਅਤੇ ਵਿਅੰਜਨ ਵੱਖ-ਵੱਖ ਬੋਲੇ ਜਾ ਸਕਦੇ ਹਨ, ਇਸ ਲਈ ਇਹ ਖੰਡੀ ਧੁਨੀਆਂ ਹਨ।" },
  { id: "CP017-SF-10", askPa: "ਕਿਹੜੇ ਅੱਖਰ ਪੰਜਾਬੀ ਵਿੱਚ ਸੁਰ ਪ੍ਰਗਟ ਕਰਦੇ ਹਨ?", correct: "ਘ, ਝ, ਢ, ਧ, ਭ", wrong: ["ਕ, ਚ, ਟ, ਤ, ਪ", "ਗ, ਜ, ਡ, ਦ, ਬ", "ਖ, ਛ, ਠ, ਥ, ਫ"], notePa: "ਘ, ਝ, ਢ, ਧ ਅਤੇ ਭ ਵਾਲੇ ਸ਼ਬਦ ਸੁਰ ਨਾਲ ਬੋਲੇ ਜਾਂਦੇ ਹਨ, ਜਿਵੇਂ ‘ਘੋੜਾ’।" },
];
export const CP017_AUTHORITY_COUNT = 25 + 10 + TERMS.length + DIALECTS.reduce((n, d) => n + d.places.length, 0)
  + DIALECT_FACTS.length + SCRIPT_FACTS.length;
