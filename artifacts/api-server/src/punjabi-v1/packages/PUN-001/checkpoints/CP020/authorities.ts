// Source codes and the classification convention are documented in README.md.
export const classes = ["ਤਤਸਮ", "ਤਦਭਵ", "ਦੇਸੀ", "ਵਿਦੇਸ਼ੀ"];
export const languages = ["ਫ਼ਾਰਸੀ", "ਅਰਬੀ", "ਅੰਗਰੇਜ਼ੀ", "ਪੁਰਤਗਾਲੀ"];
export const book = "https://upload.wikimedia.org/wikipedia/commons/c/c7/ਪੰਜਾਬੀ_ਭਾਸ਼ਾ_ਦਾ_ਵਿਆਕਰਣ.pdf#page=29";
const dictionary = "https://en.wiktionary.org/wiki/";
export type Fact = { id: string; word: string; kind: string; origin: string; ref: string; note: string };
function fact(word: string, group: number, origin: string, ref: string, note: string): Fact {
  return { id: "PUN-001-CP020-" + word, word, kind: classes[group]!, origin, ref, note };
}
const split = (s: string) => s.normalize("NFC").split(" ");
export const retained = split(
  "ਅਧਿਆਪਕ ਅਨੁਮਾਨ ਅਨੁਵਾਦ ਅਪਰਾਧ ਅਭਿਆਸ ਅਰਥ ਅਵਤਾਰ ਅਹਿੰਸਾ ਆਕਾਸ਼ ਆਦਰਸ਼ ਆਦੇਸ਼ ਇਤਿਹਾਸ ਉਪਵਾਸ ਉੱਤਰ ਕਮਲ ਕਲਾ ਕਵਿਤਾ ਕਾਲ ਕੇਸ਼ ਕ੍ਰੋਧ ਗਗਨ ਗਣਿਤ ਗਿਆਨ ਗੁਣ ਜੀਵਨ ਜਨਤਾ ਤਰਕ ਦਰਪਣ ਦਾਸੀ ਦਿਵਸ ਦਿਸ਼ਾ ਦੀਪ",
).map((w) =>
  fact(
    w,
    0,
    "ਸੰਸਕ੍ਰਿਤ",
    w === "ਦਾਸੀ"
      ? book
      : w === "ਇਤਿਹਾਸ"
        ? dictionary + "Category:Punjabi_terms_borrowed_from_Sanskrit"
        : dictionary + encodeURIComponent(w) + "#Punjabi",
    "‘" + w + "’ ਵਿੱਚ ਸੰਸਕ੍ਰਿਤ ਦਾ ਰੂਪ ਕਾਇਮ ਹੈ। ਇਸ ਲਈ ਇਹ ਤਤਸਮ ਸ਼ਬਦ ਹੈ।",
  ),
);
const pairs = split(
  "ਅਗਨੀ:ਅੱਗ ਅਕਸ਼ਿ:ਅੱਖ ਹਸਤ:ਹੱਥ ਦੰਤ:ਦੰਦ ਦੁਗਧ:ਦੁੱਧ ਕਰਣ:ਕੰਨ ਸਪਤ:ਸੱਤ ਅਸ਼ਟ:ਅੱਠ ਦਸ਼:ਦਸ ਪੰਚ:ਪੰਜ ਕਰਮ:ਕੰਮ ਰਾਤ੍ਰੀ:ਰਾਤ ਸਰਪ:ਸੱਪ ਮੁਖ:ਮੂੰਹ ਮਾਤਾ:ਮਾਂ ਸੂਰਯ:ਸੂਰਜ ਚੰਦਰ:ਚੰਨ ਮਯੂਰ:ਮੋਰ ਪਾਨੀਯ:ਪਾਣੀ ਅਦ੍ਯ:ਅੱਜ ਅਰਧ:ਅੱਧਾ ਸ਼ਤ:ਸੌ ਆਮ੍ਰ:ਅੰਬ ਮੇਘ:ਮੀਂਹ ਲਵਣ:ਲੂਣ ਤੈਲ:ਤੇਲ ਮਸਤਕ:ਮੱਥਾ ਜਿਹਵਾ:ਜੀਭ ਬਾਹੁ:ਬਾਂਹ ਪਿਤਾ:ਪਿਉ ਭਗਿਨੀ:ਭੈਣ ਦਧਿ:ਦਹੀਂ",
);
export const inherited = pairs.map((pair, i) => {
  const [root, w] = pair.split(":") as [string, string];
  return fact(
    w,
    1,
    root,
    i < 26 ? dictionary + encodeURIComponent(w) + "#Punjabi" : book,
    "ਸੰਸਕ੍ਰਿਤ ਦੇ ‘" + root + "’ ਤੋਂ ਸਮੇਂ ਨਾਲ ‘" + w + "’ ਬਣਿਆ। ਇਸ ਬਦਲੇ ਹੋਏ ਰੂਪ ਨੂੰ ਤਦਭਵ ਕਹਿੰਦੇ ਹਨ।",
  );
});
export const local = split("ਉਖਲੀ ਪੰਘਾ").map((w) =>
  fact(w, 2, "ਦੇਸੀ", book, "‘ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਵਿਆਕਰਣ’ ਵਿੱਚ ‘" + w + "’ ਨੂੰ ਦੇਸੀ ਸ਼ਬਦ ਦੀ ਮਿਸਾਲ ਵਜੋਂ ਦਿੱਤਾ ਗਿਆ ਹੈ।"),
);
const lists = [
  "ਆਸਮਾਨ ਸ਼ਾਗਿਰਦ ਸਰਦਾਰ ਸਰਦੀ ਸਲਵਾਰ ਸਵਾਰ ਸ਼ਾਹ ਸਿਪਾਹੀ ਸ਼ੀਸ਼ਾ ਸ਼ੇਰ ਖਰਬੂਜ਼ਾ ਗਰਮੀ ਗੁਨਾਹ ਜੰਗ ਜ਼ਮੀਨ ਦਰਜ਼ੀ ਦਰਿਆ ਦਸਖ਼ਤ ਨਮਾਜ਼ ਪਜਾਮਾ ਪੰਜਾਬ ਬਗੀਚਾ ਬਦਾਮ ਬਰਫ਼ ਬਾਗ਼ ਬਾਦਸ਼ਾਹ ਦਰਵਾਜ਼ਾ ਸ਼ਹਿਰ ਦਿਲ ਦੋਸਤ ਦੁਸ਼ਮਣ ਖ਼ੁਸ਼",
  "ਅਮੀਰ ਇਬਾਦਤ ਇਮਾਨ ਸਵਾਲ ਹਕੀਮ ਹਰਫ਼ ਹਵਾ ਹਾਕਮ ਹਿਸਾਬ ਹੁਕਮ ਕਲਮ ਕਿਤਾਬ ਕੁਰਸੀ ਜਵਾਬ ਜ਼ੁਕਾਮ ਤਸਵੀਰ ਤਬਲਾ ਨਜ਼ਮ ਫ਼ਸਲ ਫ਼ਕੀਰ ਮਕਾਨ ਵਕੀਲ ਵਜ਼ੀਫ਼ਾ ਵਜ਼ੀਰ ਵਕ਼ਤ ਦੁਨੀਆ ਮਦਦ ਇਨਸਾਨ ਮਿਹਨਤ ਸਬਰ ਅਤਲਸ ਮਸੀਤ",
  "ਸਕੂਲ ਕਾਰਡ ਕਾਲਜ ਜੱਜ ਟਿਕਟ ਡਾਕਟਰ ਫੀਸ ਬੁਰਸ਼ ਮਾਸਟਰ ਮੈਂਬਰ ਮੈਚ ਰਜਿਸਟਰ ਰੇਲ ਹਾਕੀ ਕੰਪਨੀ ਸਲੇਟ ਏਜੰਟ ਅਪੀਲ ਟਰੱਕ ਟੈਕਸੀ ਪੈਨਸਿਲ ਸਟੇਸ਼ਨ ਬੱਸ ਸਾਈਕਲ ਬੈਂਕ ਫ਼ਿਲਮ ਹੈਲਮਟ ਕ੍ਰਿਕਟ ਸਟੇਜ ਪਿਕਨਿਕ ਲਾਇਬ੍ਰੇਰੀ ਟੈਲੀਫ਼ੋਨ",
  "ਅਲਮਾਰੀ ਗਿਰਜਾ ਪਾਦਰੀ ਫੀਤਾ",
];
export const loans = lists.map((list, j) =>
  split(list).map((w, i) => {
    const lang = languages[j]!;
    const ref =
      w === "ਕਿਤਾਬ"
        ? dictionary + encodeURIComponent(w) + "#Punjabi"
        : j === 2 && i >= 18
          ? dictionary + "Category:Punjabi_terms_borrowed_from_English"
          : (j === 0 && i >= 26) || (j === 1 && i >= 24 && i < 30)
            ? dictionary + encodeURIComponent(w) + "#Punjabi"
            : book;
    return fact(
      w,
      3,
      lang,
      ref,
      w === "ਕਿਤਾਬ"
        ? "‘ਕਿਤਾਬ’ ਫ਼ਾਰਸੀ ਰਾਹੀਂ ਪੰਜਾਬੀ ਵਿੱਚ ਆਇਆ ਹੈ। ਇਸ ਦਾ ਮੂਲ ਅਰਬੀ ਹੈ, ਇਸ ਲਈ ਇਹ ਵਿਦੇਸ਼ੀ ਸ਼ਬਦ ਹੈ।"
        : j === 2
          ? "‘" + w + "’ ਪੰਜਾਬੀ ਵਿੱਚ ਅੰਗਰੇਜ਼ੀ ਰਾਹੀਂ ਆਇਆ ਹੈ। ਉਤਪਤੀ ਅਨੁਸਾਰ ਇਹ ਵਿਦੇਸ਼ੀ ਸ਼ਬਦ ਹੈ।"
          : "‘" + w + "’ " + lang + " ਮੂਲ ਦਾ ਸ਼ਬਦ ਹੈ। ਇਸ ਲਈ ਇਹ ਵਿਦੇਸ਼ੀ ਸ਼ਬਦਾਂ ਵਿੱਚ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ।",
    );
  }),
);
export const facts = [...retained, ...inherited, ...local, ...loans.flat()];
