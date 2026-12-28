export type MarkId = "DANDI" | "QUESTION" | "EXCLAMATION" | "COMMA" | "SEMICOLON" | "COLON"
  | "DASH" | "COLON_DASH" | "QUOTES" | "BRACKET" | "HYPHEN" | "APOSTROPHE" | "DOT";

export interface Mark { readonly id: MarkId; readonly symbol: string; readonly name: string }
export const MARKS: readonly Mark[] = [
  { id: "DANDI", symbol: "।", name: "ਡੰਡੀ" },
  { id: "QUESTION", symbol: "?", name: "ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ" },
  { id: "EXCLAMATION", symbol: "!", name: "ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ" },
  { id: "COMMA", symbol: ",", name: "ਕਾਮਾ" },
  { id: "SEMICOLON", symbol: ";", name: "ਬਿੰਦੀ-ਕਾਮਾ" },
  { id: "COLON", symbol: ":", name: "ਦੁਬਿੰਦੀ" },
  { id: "DASH", symbol: "—", name: "ਡੈਸ਼" },
  { id: "COLON_DASH", symbol: ":—", name: "ਦੁਬਿੰਦੀ-ਡੈਸ਼" },
  { id: "QUOTES", symbol: "“ ”", name: "ਪੁੱਠੇ ਕਾਮੇ" },
  { id: "BRACKET", symbol: "( )", name: "ਬਰੈਕਟ" },
  { id: "HYPHEN", symbol: "-", name: "ਜੋੜਨੀ" },
  { id: "APOSTROPHE", symbol: "’", name: "ਛੁੱਟ-ਮਰੋੜੀ" },
  { id: "DOT", symbol: ".", name: "ਬਿੰਦੀ" },
];

/** Marks whose jobs overlap. One is never a wrong option where the other is the answer. */
export const OVERLAPPING: readonly (readonly [MarkId, MarkId])[] = [
  ["COLON", "COLON_DASH"], ["COLON", "DASH"], ["COLON_DASH", "DASH"],
  ["BRACKET", "DASH"], ["COMMA", "DASH"], ["SEMICOLON", "DASH"],
];

export interface MarkUse { readonly id: string; readonly mark: MarkId; readonly usePa: string }
export const MARK_USES: readonly MarkUse[] = [
  { id: "CP016-USE-01", mark: "DANDI", usePa: "ਸਧਾਰਨ ਬਿਆਨੀਆ ਵਾਕ ਦੇ ਅੰਤ ਵਿੱਚ" },
  { id: "CP016-USE-02", mark: "QUESTION", usePa: "ਸਿੱਧਾ ਸਵਾਲ ਪੁੱਛਣ ਵਾਲੇ ਵਾਕ ਦੇ ਅੰਤ ਵਿੱਚ" },
  { id: "CP016-USE-03", mark: "EXCLAMATION", usePa: "ਖ਼ੁਸ਼ੀ, ਗ਼ਮੀ ਜਾਂ ਹੈਰਾਨੀ ਪ੍ਰਗਟ ਕਰਨ ਵਾਲੇ ਸ਼ਬਦ ਪਿੱਛੋਂ" },
  { id: "CP016-USE-04", mark: "COMMA", usePa: "ਵਾਕ ਵਿੱਚ ਇੱਕੋ ਕਿਸਮ ਦੇ ਕਈ ਸ਼ਬਦਾਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਕਰਨ ਲਈ" },
  { id: "CP016-USE-05", mark: "COMMA", usePa: "ਪੜ੍ਹਦਿਆਂ ਸਭ ਤੋਂ ਛੋਟਾ ਠਹਿਰਾਅ ਦੱਸਣ ਲਈ" },
  { id: "CP016-USE-06", mark: "SEMICOLON", usePa: "ਕਾਮੇ ਤੋਂ ਵੱਧ ਪਰ ਡੰਡੀ ਤੋਂ ਘੱਟ ਠਹਿਰਾਅ ਦੱਸਣ ਲਈ" },
  { id: "CP016-USE-07", mark: "COLON", usePa: "ਕਿਸੇ ਕਥਨ ਦੀ ਵਿਆਖਿਆ ਜਾਂ ਵੇਰਵਾ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ" },
  { id: "CP016-USE-08", mark: "COLON_DASH", usePa: "ਅਗਲੀ ਸਤਰ ਤੋਂ ਸੂਚੀ ਜਾਂ ਉਦਾਹਰਨਾਂ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ" },
  { id: "CP016-USE-09", mark: "DASH", usePa: "ਬੋਲਦਿਆਂ ਗੱਲ ਅਚਾਨਕ ਟੁੱਟਣ ਜਾਂ ਵਿਚਾਰ ਬਦਲਣ ਵੇਲੇ" },
  { id: "CP016-USE-10", mark: "QUOTES", usePa: "ਕਿਸੇ ਦੇ ਕਹੇ ਸ਼ਬਦ ਹੂ-ਬ-ਹੂ ਲਿਖਣ ਲਈ" },
  { id: "CP016-USE-11", mark: "BRACKET", usePa: "ਵਾਕ ਵਿਚਲੇ ਸ਼ਬਦ ਦਾ ਅਰਥ ਜਾਂ ਵਾਧੂ ਜਾਣਕਾਰੀ ਘੇਰ ਕੇ ਲਿਖਣ ਲਈ" },
  { id: "CP016-USE-12", mark: "HYPHEN", usePa: "ਸਮਾਸੀ ਸ਼ਬਦ ਦੇ ਹਿੱਸਿਆਂ ਨੂੰ ਜੋੜਨ ਲਈ" },
  { id: "CP016-USE-13", mark: "HYPHEN", usePa: "ਦੁਹਰਾਏ ਗਏ ਸ਼ਬਦਾਂ ਨੂੰ ਆਪਸ ਵਿੱਚ ਜੋੜਨ ਲਈ" },
  { id: "CP016-USE-14", mark: "APOSTROPHE", usePa: "ਸ਼ਬਦ ਵਿੱਚੋਂ ਛੱਡੇ ਗਏ ਅੱਖਰ ਦੀ ਥਾਂ ਦੱਸਣ ਲਈ" },
  { id: "CP016-USE-15", mark: "DOT", usePa: "ਸ਼ਬਦਾਂ ਦੇ ਸੰਖੇਪ ਰੂਪ ਪਿੱਛੋਂ" },
];

export interface GapSentence {
  readonly id: string; readonly textPa: string; readonly mark: MarkId;
  readonly wrong: readonly [MarkId, MarkId, MarkId]; readonly whyPa: string;
}
const LIST = "ਇੱਕੋ ਕਿਸਮ ਦੇ ਸ਼ਬਦਾਂ ਦੀ ਲੜੀ ਵਿੱਚ ਕਾਮਾ ਲੱਗਦਾ ਹੈ।";
const FEEL = "ਭਾਵ ਪ੍ਰਗਟ ਕਰਨ ਵਾਲੇ ਸ਼ਬਦ ਪਿੱਛੋਂ ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ ਲੱਗਦਾ ਹੈ।";
const ASK = "ਵਾਕ ਸਿੱਧਾ ਸਵਾਲ ਪੁੱਛਦਾ ਹੈ, ਇਸ ਲਈ ਅੰਤ ਵਿੱਚ ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ ਲੱਗਦਾ ਹੈ।";
const TELL = "ਵਾਕ ਸਧਾਰਨ ਬਿਆਨ ਹੈ, ਇਸ ਲਈ ਅੰਤ ਵਿੱਚ ਡੰਡੀ ਲੱਗਦੀ ਹੈ।";
const INDIRECT = "ਵਾਕ ਵਿੱਚ ਸਵਾਲ ਸਿੱਧਾ ਨਹੀਂ ਪੁੱਛਿਆ ਗਿਆ, ਸਿਰਫ਼ ਉਸ ਬਾਰੇ ਦੱਸਿਆ ਹੈ। ਇਸ ਲਈ ਅੰਤ ਵਿੱਚ ਡੰਡੀ ਲੱਗਦੀ ਹੈ।";
const JOIN = "ਜੁੜਵੇਂ ਸ਼ਬਦਾਂ ਨੂੰ ਜੋੜਨੀ ਨਾਲ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ।";
const TWICE = "ਦੁਹਰਾਏ ਗਏ ਸ਼ਬਦਾਂ ਵਿਚਕਾਰ ਜੋੜਨੀ ਲੱਗਦੀ ਹੈ।";
const SHORT = "ਸੰਖੇਪ ਰੂਪ ਪਿੱਛੋਂ ਬਿੰਦੀ ਲੱਗਦੀ ਹੈ।";
const row = (n: number, textPa: string, mark: MarkId, wrong: readonly [MarkId, MarkId, MarkId], whyPa: string): GapSentence =>
  ({ id: `CP016-GAP-${String(n).padStart(2, "0")}`, textPa, mark, wrong, whyPa });
/** ▢ marks the empty place. Wrong marks are chosen row by row so that none of them could also fit. */
export const GAP_SENTENCES: readonly GapSentence[] = [
  row(1, "ਵਾਹ ▢ ਕਿੰਨਾ ਸੋਹਣਾ ਨਜ਼ਾਰਾ ਹੈ", "EXCLAMATION", ["QUESTION", "HYPHEN", "COLON"], FEEL),
  row(2, "ਹਾਏ ▢ ਮੇਰਾ ਬਟੂਆ ਗੁੰਮ ਹੋ ਗਿਆ", "EXCLAMATION", ["QUESTION", "HYPHEN", "SEMICOLON"], FEEL),
  row(3, "ਸ਼ਾਬਾਸ਼ ▢ ਤੂੰ ਬਹੁਤ ਵਧੀਆ ਕੰਮ ਕੀਤਾ", "EXCLAMATION", ["QUESTION", "COLON", "HYPHEN"], FEEL),
  row(4, "ਉਫ਼ ▢ ਕਿੰਨੀ ਗਰਮੀ ਪੈ ਰਹੀ ਹੈ", "EXCLAMATION", ["HYPHEN", "QUESTION", "SEMICOLON"], FEEL),
  row(5, "ਤੁਸੀਂ ਸ਼ਹਿਰ ਕਦੋਂ ਜਾਓਗੇ ▢", "QUESTION", ["DANDI", "SEMICOLON", "COMMA"], ASK),
  row(6, "ਇਹ ਕਿਤਾਬ ਕਿਸ ਦੀ ਹੈ ▢", "QUESTION", ["DANDI", "COLON", "COMMA"], ASK),
  row(7, "ਮੇਲਾ ਕਿੱਥੇ ਲੱਗਦਾ ਹੈ ▢", "QUESTION", ["DANDI", "COMMA", "SEMICOLON"], ASK),
  row(8, "ਕੱਲ੍ਹ ਤੁਹਾਡੇ ਘਰ ਕੌਣ ਆਇਆ ਸੀ ▢", "QUESTION", ["DANDI", "COLON", "SEMICOLON"], ASK),
  row(9, "ਸੂਰਜ ਪੂਰਬ ਵਿੱਚੋਂ ਚੜ੍ਹਦਾ ਹੈ ▢", "DANDI", ["QUESTION", "COMMA", "COLON"], TELL),
  row(10, "ਬੱਚੇ ਮੈਦਾਨ ਵਿੱਚ ਖੇਡ ਰਹੇ ਹਨ ▢", "DANDI", ["QUESTION", "SEMICOLON", "COMMA"], TELL),
  row(11, "ਉਸ ਨੇ ਪੁੱਛਿਆ ਕਿ ਗੱਡੀ ਕਦੋਂ ਆਵੇਗੀ ▢", "DANDI", ["QUESTION", "EXCLAMATION", "COMMA"], INDIRECT),
  row(12, "ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ ਕਿ ਉਹ ਕਿੱਥੇ ਰਹਿੰਦਾ ਹੈ ▢", "DANDI", ["QUESTION", "EXCLAMATION", "COLON"], INDIRECT),
  row(13, "ਮੈਂ ਬਜ਼ਾਰੋਂ ਸੇਬ ▢ ਕੇਲੇ ਅਤੇ ਅੰਬ ਲਿਆਂਦੇ", "COMMA", ["COLON", "HYPHEN", "SEMICOLON"], LIST),
  row(14, "ਰਾਮ ▢ ਸ਼ਾਮ ਅਤੇ ਮੋਹਨ ਪੱਕੇ ਮਿੱਤਰ ਹਨ", "COMMA", ["HYPHEN", "COLON", "DANDI"], LIST),
  row(15, "ਸਤਲੁਜ ▢ ਬਿਆਸ ਅਤੇ ਰਾਵੀ ਪੰਜਾਬ ਦੇ ਦਰਿਆ ਹਨ", "COMMA", ["COLON", "SEMICOLON", "DANDI"], LIST),
  row(16, "ਕਣਕ ▢ ਝੋਨਾ ਅਤੇ ਮੱਕੀ ਅਨਾਜ ਵਾਲੀਆਂ ਫ਼ਸਲਾਂ ਹਨ", "COMMA", ["COLON", "HYPHEN", "QUESTION"], LIST),
  row(17, "ਜ਼ਿੰਦਗੀ ਵਿੱਚ ਸੁਖ ▢ ਦੁੱਖ ਆਉਂਦੇ ਰਹਿੰਦੇ ਹਨ", "HYPHEN", ["COLON", "SEMICOLON", "DANDI"], JOIN),
  row(18, "ਸਾਨੂੰ ਮਾਤਾ ▢ ਪਿਤਾ ਦਾ ਆਦਰ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ", "HYPHEN", ["COLON", "SEMICOLON", "EXCLAMATION"], JOIN),
  row(19, "ਉਹ ਦਿਨ ▢ ਰਾਤ ਮਿਹਨਤ ਕਰਦਾ ਹੈ", "HYPHEN", ["COLON", "DANDI", "SEMICOLON"], JOIN),
  row(20, "ਬੱਚਿਆਂ ਨੂੰ ਦੋ ▢ ਦੋ ਲੱਡੂ ਮਿਲੇ", "HYPHEN", ["COLON", "SEMICOLON", "DANDI"], TWICE),
  row(21, "ਉਹ ਹੌਲੀ ▢ ਹੌਲੀ ਤੁਰ ਰਿਹਾ ਸੀ", "HYPHEN", ["COLON", "SEMICOLON", "DANDI"], TWICE),
  row(22, "ਡਾ ▢ ਹਰਜੀਤ ਸਿੰਘ ਹਸਪਤਾਲ ਪਹੁੰਚ ਗਏ ਹਨ", "DOT", ["COMMA", "SEMICOLON", "HYPHEN"], SHORT),
  row(23, "ਪ੍ਰੋ ▢ ਗੁਰਮੀਤ ਕੌਰ ਪੰਜਾਬੀ ਪੜ੍ਹਾਉਂਦੇ ਹਨ", "DOT", ["COMMA", "SEMICOLON", "HYPHEN"], SHORT),
  row(24, "ਕਿਤਾਬ ਮੇਜ਼ ▢ਤੇ ਪਈ ਹੈ", "APOSTROPHE", ["COMMA", "HYPHEN", "DOT"], "ਇੱਥੇ ‘ਉੱਤੇ’ ਦਾ ਛੋਟਾ ਰੂਪ ਹੈ। ਛੱਡੇ ਗਏ ਅੱਖਰ ਦੀ ਥਾਂ ਛੁੱਟ-ਮਰੋੜੀ ਲੱਗਦੀ ਹੈ।"),
  row(25, "ਦੁੱਧ ਗਲਾਸ ▢ਚ ਪਾ ਦਿਓ", "APOSTROPHE", ["COMMA", "HYPHEN", "DOT"], "ਇੱਥੇ ‘ਵਿੱਚ’ ਦਾ ਛੋਟਾ ਰੂਪ ਹੈ। ਛੱਡੇ ਗਏ ਅੱਖਰ ਦੀ ਥਾਂ ਛੁੱਟ-ਮਰੋੜੀ ਲੱਗਦੀ ਹੈ।"),
];

export interface PunctuatedSentence {
  readonly id: string; readonly correct: string;
  readonly wrong: readonly [string, string, string]; readonly whyPa: string;
}
export const PUNCTUATED_SENTENCES: readonly PunctuatedSentence[] = [
  ["ਵਾਹ! ਤੁਸੀਂ ਤਾਂ ਕਮਾਲ ਹੀ ਕਰ ਦਿੱਤੀ।", ["ਵਾਹ? ਤੁਸੀਂ ਤਾਂ ਕਮਾਲ ਹੀ ਕਰ ਦਿੱਤੀ।", "ਵਾਹ ਤੁਸੀਂ ਤਾਂ! ਕਮਾਲ ਹੀ ਕਰ ਦਿੱਤੀ।", "ਵਾਹ: ਤੁਸੀਂ ਤਾਂ ਕਮਾਲ ਹੀ ਕਰ ਦਿੱਤੀ?"], "‘ਵਾਹ’ ਖ਼ੁਸ਼ੀ ਦਾ ਸ਼ਬਦ ਹੈ, ਇਸ ਲਈ ਉਸ ਪਿੱਛੋਂ ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ ਲੱਗਦਾ ਹੈ।"],
  ["ਹੈਂ! ਇਹ ਕੀ ਹੋ ਗਿਆ?", ["ਹੈਂ? ਇਹ ਕੀ ਹੋ ਗਿਆ।", "ਹੈਂ ਇਹ! ਕੀ ਹੋ ਗਿਆ।", "ਹੈਂ; ਇਹ ਕੀ, ਹੋ ਗਿਆ।"], "‘ਹੈਂ’ ਪਿੱਛੋਂ ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ ਅਤੇ ਸਵਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ ਲੱਗਦਾ ਹੈ।"],
  ["ਅਧਿਆਪਕ ਨੇ ਕਿਹਾ, “ਰੋਜ਼ ਅਭਿਆਸ ਕਰੋ।”", ["ਅਧਿਆਪਕ ਨੇ “ਕਿਹਾ, ਰੋਜ਼ ਅਭਿਆਸ ਕਰੋ।”", "“ਅਧਿਆਪਕ ਨੇ ਕਿਹਾ,” ਰੋਜ਼ ਅਭਿਆਸ ਕਰੋ।", "ਅਧਿਆਪਕ ਨੇ ਕਿਹਾ? “ਰੋਜ਼ ਅਭਿਆਸ” ਕਰੋ।"], "ਸਿਰਫ਼ ਅਧਿਆਪਕ ਦੇ ਕਹੇ ਸ਼ਬਦ ਪੁੱਠੇ ਕਾਮਿਆਂ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।"],
  ["ਮਾਂ ਨੇ ਪੁੱਛਿਆ, “ਤੂੰ ਰੋਟੀ ਖਾ ਲਈ ਹੈ?”", ["ਮਾਂ ਨੇ ਪੁੱਛਿਆ? “ਤੂੰ ਰੋਟੀ ਖਾ ਲਈ ਹੈ।”", "“ਮਾਂ ਨੇ ਪੁੱਛਿਆ,” ਤੂੰ ਰੋਟੀ ਖਾ ਲਈ ਹੈ।", "ਮਾਂ ਨੇ “ਪੁੱਛਿਆ ਤੂੰ” ਰੋਟੀ ਖਾ ਲਈ ਹੈ!"], "ਮਾਂ ਦਾ ਸਵਾਲ ਪੁੱਠੇ ਕਾਮਿਆਂ ਵਿੱਚ ਹੈ ਅਤੇ ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ ਉਸੇ ਸਵਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ਲੱਗਦਾ ਹੈ।"],
  ["ਮੈਂ ਕਾਪੀ, ਕਿਤਾਬ ਅਤੇ ਪੈੱਨ ਖ਼ਰੀਦਿਆ।", ["ਮੈਂ, ਕਾਪੀ ਕਿਤਾਬ ਅਤੇ, ਪੈੱਨ ਖ਼ਰੀਦਿਆ।", "ਮੈਂ ਕਾਪੀ; ਕਿਤਾਬ: ਅਤੇ ਪੈੱਨ ਖ਼ਰੀਦਿਆ।", "ਮੈਂ ਕਾਪੀ, ਕਿਤਾਬ ਅਤੇ ਪੈੱਨ ਖ਼ਰੀਦਿਆ?"], "ਚੀਜ਼ਾਂ ਦੀ ਲੜੀ ਵਿੱਚ ਕਾਮਾ ਅਤੇ ਬਿਆਨ ਦੇ ਅੰਤ ਵਿੱਚ ਡੰਡੀ ਲੱਗਦੀ ਹੈ।"],
  ["ਉਸ ਨੇ ਪੁੱਛਿਆ ਕਿ ਬੱਸ ਕਦੋਂ ਚੱਲੇਗੀ।", ["ਉਸ ਨੇ ਪੁੱਛਿਆ ਕਿ ਬੱਸ ਕਦੋਂ ਚੱਲੇਗੀ?", "ਉਸ ਨੇ ਪੁੱਛਿਆ? ਕਿ ਬੱਸ ਕਦੋਂ ਚੱਲੇਗੀ।", "ਉਸ ਨੇ ਪੁੱਛਿਆ ਕਿ, ਬੱਸ ਕਦੋਂ ਚੱਲੇਗੀ!"], "‘ਕਿ’ ਨਾਲ ਸਵਾਲ ਅਸਿੱਧਾ ਹੋ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਅੰਤ ਵਿੱਚ ਡੰਡੀ ਲੱਗਦੀ ਹੈ।"],
  ["ਬੱਚਿਓ, ਧਿਆਨ ਨਾਲ ਸੁਣੋ।", ["ਬੱਚਿਓ ਧਿਆਨ, ਨਾਲ ਸੁਣੋ।", "ਬੱਚਿਓ? ਧਿਆਨ ਨਾਲ ਸੁਣੋ।", "ਬੱਚਿਓ, ਧਿਆਨ ਨਾਲ ਸੁਣੋ?"], "ਜਿਸ ਨੂੰ ਬੁਲਾਇਆ ਜਾਵੇ, ਉਸ ਸ਼ਬਦ ਪਿੱਛੋਂ ਕਾਮਾ ਲੱਗਦਾ ਹੈ।"],
  ["ਮਾਤਾ-ਪਿਤਾ ਘਰ ਵਿੱਚ ਹਨ।", ["ਮਾਤਾ: ਪਿਤਾ ਘਰ ਵਿੱਚ ਹਨ।", "ਮਾਤਾ ਪਿਤਾ-ਘਰ ਵਿੱਚ ਹਨ।", "ਮਾਤਾ-ਪਿਤਾ ਘਰ ਵਿੱਚ, ਹਨ?"], "‘ਮਾਤਾ-ਪਿਤਾ’ ਜੁੜਵਾਂ ਸ਼ਬਦ ਹੈ, ਇਸ ਲਈ ਵਿਚਕਾਰ ਜੋੜਨੀ ਲੱਗਦੀ ਹੈ।"],
  ["ਘਰ-ਘਰ ਦੀਵੇ ਜਗ ਰਹੇ ਹਨ।", ["ਘਰ: ਘਰ ਦੀਵੇ ਜਗ ਰਹੇ ਹਨ।", "ਘਰ ਘਰ-ਦੀਵੇ ਜਗ ਰਹੇ ਹਨ।", "ਘਰ? ਘਰ ਦੀਵੇ ਜਗ ਰਹੇ ਹਨ।"], "ਦੁਹਰਾਏ ਗਏ ਸ਼ਬਦ ‘ਘਰ-ਘਰ’ ਵਿਚਕਾਰ ਜੋੜਨੀ ਲੱਗਦੀ ਹੈ।"],
  ["ਉਹ ਛੱਤ ’ਤੇ ਖੜ੍ਹਾ ਹੈ।", ["ਉਹ ਛੱਤ ਤੇ’ ਖੜ੍ਹਾ ਹੈ।", "ਉਹ ਛੱਤ-ਤੇ ਖੜ੍ਹਾ ਹੈ।", "ਉਹ ਛੱਤ, ਤੇ ਖੜ੍ਹਾ ਹੈ।"], "‘ਉੱਤੇ’ ਦਾ ਪਹਿਲਾ ਹਿੱਸਾ ਛੱਡਿਆ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਛੁੱਟ-ਮਰੋੜੀ ‘ਤੇ’ ਤੋਂ ਪਹਿਲਾਂ ਲੱਗਦੀ ਹੈ।"],
  ["ਕੀ ਤੁਸੀਂ ਕੱਲ੍ਹ ਸਕੂਲ ਜਾਓਗੇ?", ["ਕੀ? ਤੁਸੀਂ ਕੱਲ੍ਹ ਸਕੂਲ ਜਾਓਗੇ।", "ਕੀ ਤੁਸੀਂ ਕੱਲ੍ਹ ਸਕੂਲ ਜਾਓਗੇ।", "ਕੀ, ਤੁਸੀਂ ਕੱਲ੍ਹ ਸਕੂਲ; ਜਾਓਗੇ।"], "ਪੂਰਾ ਵਾਕ ਸਵਾਲ ਹੈ, ਇਸ ਲਈ ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ ਅੰਤ ਵਿੱਚ ਲੱਗਦਾ ਹੈ।"],
  ["ਡਾ. ਅਮਰਜੀਤ ਸਿੰਘ ਛੁੱਟੀ ’ਤੇ ਹਨ।", ["ਡਾ, ਅਮਰਜੀਤ ਸਿੰਘ ਛੁੱਟੀ ’ਤੇ ਹਨ।", "ਡਾ. ਅਮਰਜੀਤ ਸਿੰਘ ਛੁੱਟੀ ਤੇ’ ਹਨ।", "ਡਾ; ਅਮਰਜੀਤ ਸਿੰਘ ਛੁੱਟੀ-ਤੇ ਹਨ।"], "ਸੰਖੇਪ ਰੂਪ ‘ਡਾ.’ ਨਾਲ ਬਿੰਦੀ ਅਤੇ ‘’ਤੇ’ ਤੋਂ ਪਹਿਲਾਂ ਛੁੱਟ-ਮਰੋੜੀ ਲੱਗਦੀ ਹੈ।"],
  ["“ਮੈਂ ਕੱਲ੍ਹ ਆਵਾਂਗਾ,” ਉਸ ਨੇ ਕਿਹਾ।", ["ਮੈਂ ਕੱਲ੍ਹ ਆਵਾਂਗਾ, “ਉਸ ਨੇ ਕਿਹਾ।”", "“ਮੈਂ ਕੱਲ੍ਹ ਆਵਾਂਗਾ, ਉਸ ਨੇ ਕਿਹਾ।”", "“ਮੈਂ ਕੱਲ੍ਹ” ਆਵਾਂਗਾ, ਉਸ ਨੇ ਕਿਹਾ?"], "ਕਹੇ ਹੋਏ ਸ਼ਬਦ ‘ਮੈਂ ਕੱਲ੍ਹ ਆਵਾਂਗਾ’ ਹੀ ਪੁੱਠੇ ਕਾਮਿਆਂ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।"],
  ["ਅਫ਼ਸੋਸ! ਅਸੀਂ ਮੈਚ ਹਾਰ ਗਏ।", ["ਅਫ਼ਸੋਸ? ਅਸੀਂ ਮੈਚ ਹਾਰ ਗਏ।", "ਅਫ਼ਸੋਸ ਅਸੀਂ! ਮੈਚ ਹਾਰ ਗਏ।", "ਅਫ਼ਸੋਸ-ਅਸੀਂ ਮੈਚ, ਹਾਰ ਗਏ?"], "‘ਅਫ਼ਸੋਸ’ ਗ਼ਮੀ ਦਾ ਸ਼ਬਦ ਹੈ, ਇਸ ਲਈ ਉਸ ਪਿੱਛੋਂ ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ ਲੱਗਦਾ ਹੈ।"],
  ["ਨਹੀਂ, ਮੈਂ ਅੱਜ ਨਹੀਂ ਆ ਸਕਦਾ।", ["ਨਹੀਂ ਮੈਂ, ਅੱਜ ਨਹੀਂ ਆ ਸਕਦਾ।", "ਨਹੀਂ? ਮੈਂ ਅੱਜ ਨਹੀਂ ਆ ਸਕਦਾ।", "ਨਹੀਂ-ਮੈਂ ਅੱਜ, ਨਹੀਂ ਆ ਸਕਦਾ।"], "ਜਵਾਬ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਆਏ ‘ਨਹੀਂ’ ਪਿੱਛੋਂ ਕਾਮਾ ਲੱਗਦਾ ਹੈ।"],
  ["ਪੰਜਾਬੀ ਦੀਆਂ ਦੋ ਲਿਪੀਆਂ ਹਨ: ਗੁਰਮੁਖੀ ਅਤੇ ਸ਼ਾਹਮੁਖੀ।", ["ਪੰਜਾਬੀ ਦੀਆਂ: ਦੋ ਲਿਪੀਆਂ ਹਨ ਗੁਰਮੁਖੀ ਅਤੇ ਸ਼ਾਹਮੁਖੀ।", "ਪੰਜਾਬੀ ਦੀਆਂ ਦੋ ਲਿਪੀਆਂ ਹਨ? ਗੁਰਮੁਖੀ ਅਤੇ ਸ਼ਾਹਮੁਖੀ।", "ਪੰਜਾਬੀ ਦੀਆਂ ਦੋ ਲਿਪੀਆਂ ਹਨ ਗੁਰਮੁਖੀ: ਅਤੇ ਸ਼ਾਹਮੁਖੀ।"], "ਵੇਰਵਾ ‘ਗੁਰਮੁਖੀ ਅਤੇ ਸ਼ਾਹਮੁਖੀ’ ਹੈ। ਵੇਰਵੇ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਦੁਬਿੰਦੀ ਲੱਗਦੀ ਹੈ।"],
].map(([correct, wrong, whyPa], i) => ({
  id: `CP016-SEN-${String(i + 1).padStart(2, "0")}`, correct, wrong, whyPa,
}) as PunctuatedSentence);

export interface ShortForm { readonly id: string; readonly textPa: string; readonly full: string; readonly short: string }
/** “{}” is where the full or the short form goes. */
export const SHORT_FORMS: readonly ShortForm[] = [
  ["ਕਿਤਾਬ ਮੇਜ਼ {} ਪਈ ਹੈ।", "ਉੱਤੇ", "ਤੇ"], ["ਪੰਛੀ ਰੁੱਖ {} ਬੈਠਾ ਹੈ।", "ਉੱਤੇ", "ਤੇ"], ["ਉਹ ਘੋੜੇ {} ਚੜ੍ਹਿਆ।", "ਉੱਤੇ", "ਤੇ"], ["ਕੰਧ {} ਤਸਵੀਰ ਲੱਗੀ ਹੈ।", "ਉੱਤੇ", "ਤੇ"],
  ["ਪਾਣੀ ਘੜੇ {} ਹੈ।", "ਵਿੱਚ", "ਚ"], ["ਬੱਚੇ ਕਮਰੇ {} ਖੇਡਦੇ ਹਨ।", "ਵਿੱਚ", "ਚ"], ["ਪੈਸੇ ਜੇਬ {} ਰੱਖ ਲਓ।", "ਵਿੱਚ", "ਚ"], ["ਮੱਛੀਆਂ ਦਰਿਆ {} ਤੈਰਦੀਆਂ ਹਨ।", "ਵਿੱਚ", "ਚ"],
  ["ਉਹ ਕਮਰੇ {} ਬਾਹਰ ਆਇਆ।", "ਵਿੱਚੋਂ", "ਚੋਂ"], ["ਬਾਲਟੀ {} ਪਾਣੀ ਕੱਢੋ।", "ਵਿੱਚੋਂ", "ਚੋਂ"], ["ਇਹਨਾਂ {} ਇੱਕ ਚੁਣ ਲਓ।", "ਵਿੱਚੋਂ", "ਚੋਂ"], ["ਖੇਤ {} ਘਾਹ ਵੱਢੋ।", "ਵਿੱਚੋਂ", "ਚੋਂ"],
].map(([textPa, full, short], i) => ({ id: `CP016-SHT-${String(i + 1).padStart(2, "0")}`, textPa: textPa!, full: full!, short: short! }));

/** Compounds and repeated words that take a ਜੋੜਨੀ, and plain word groups that do not. */
export const HYPHENATED: readonly string[] = [
  "ਖਰਾ ਖੋਟਾ", "ਸੁਖ ਦੁੱਖ", "ਮਾਤਾ ਪਿਤਾ", "ਦਿਨ ਰਾਤ", "ਭੈਣ ਭਰਾ", "ਦੋ ਦੋ", "ਘਰ ਘਰ", "ਹੌਲੀ ਹੌਲੀ",
  "ਰੋਟੀ ਪਾਣੀ", "ਚਾਹ ਪਾਣੀ", "ਲੈਣ ਦੇਣ", "ਆਉਣਾ ਜਾਣਾ", "ਧੁੱਪ ਛਾਂ", "ਨਫ਼ਾ ਨੁਕਸਾਨ", "ਛੋਟਾ ਵੱਡਾ", "ਕਦੇ ਕਦੇ",
  "ਹੱਸਦਾ ਹੱਸਦਾ", "ਹਾਰ ਜਿੱਤ", "ਅਮੀਰ ਗ਼ਰੀਬ", "ਪਿੰਡ ਪਿੰਡ",
];
export const NOT_HYPHENATED: readonly string[] = [
  "ਮੇਰਾ ਘਰ", "ਲਾਲ ਕਿਤਾਬ", "ਉੱਚੀ ਕੰਧ", "ਠੰਢਾ ਪਾਣੀ", "ਮਿੱਠਾ ਅੰਬ", "ਤੁਹਾਡਾ ਪਿੰਡ",
  "ਪੁਰਾਣਾ ਖੂਹ", "ਸੋਹਣਾ ਫੁੱਲ", "ਤੇਜ਼ ਹਵਾ", "ਨਵੀਂ ਕਮੀਜ਼", "ਕਾਲਾ ਘੋੜਾ", "ਸਾਡਾ ਸਕੂਲ",
];
export const CP016_AUTHORITY_COUNT = MARKS.length + MARK_USES.length + GAP_SENTENCES.length
  + PUNCTUATED_SENTENCES.length + SHORT_FORMS.length + HYPHENATED.length;
