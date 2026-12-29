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
  "ਅਗਨਿ:ਅੱਗ ਅਕਸ਼ਿ:ਅੱਖ ਹਸਤ:ਹੱਥ ਦੰਤ:ਦੰਦ ਦੁਗਧ:ਦੁੱਧ ਕਰਣ:ਕੰਨ ਸਪਤ:ਸੱਤ ਅਸ਼ਟ:ਅੱਠ ਦਸ਼:ਦਸ ਪੰਚ:ਪੰਜ ਕਰਮ:ਕੰਮ ਰਾਤ੍ਰਿ:ਰਾਤ ਸਰਪ:ਸੱਪ ਮੁਖ:ਮੂੰਹ ਮਾਤਾ:ਮਾਂ ਸੂਰਯ:ਸੂਰਜ ਚੰਦਰ:ਚੰਨ ਮਯੂਰ:ਮੋਰ ਪਾਨੀਯ:ਪਾਣੀ ਅਦ੍ਯ:ਅੱਜ ਅਰਧ:ਅੱਧਾ ਸ਼ਤ:ਸੌ ਆਮ੍ਰ:ਅੰਬ ਮੇਘ:ਮੀਂਹ ਲਵਣ:ਲੂਣ ਤੈਲ:ਤੇਲ ਮਸਤਕ:ਮੱਥਾ ਜਿਹਵਾ:ਜੀਭ ਬਾਹੁ:ਬਾਂਹ ਪਿਤਾ:ਪਿਉ ਭਗਿਨੀ:ਭੈਣ ਦਧਿ:ਦਹੀਂ",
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
  "ਆਸਮਾਨ ਸ਼ਾਗਿਰਦ ਸਰਦਾਰ ਸਰਦੀ ਸਲਵਾਰ ਸਵਾਰ ਸ਼ਾਹ ਸਿਪਾਹੀ ਸ਼ੀਸ਼ਾ ਸ਼ੇਰ ਖਰਬੂਜ਼ਾ ਗਰਮੀ ਗੁਨਾਹ ਜੰਗ ਜ਼ਮੀਨ ਦਰਜ਼ੀ ਦਰਿਆ ਨਗਾਰਾ ਨਮਾਜ਼ ਪਜਾਮਾ ਪੰਜਾਬ ਬਗੀਚਾ ਬਦਾਮ ਬਰਫ਼ ਬਾਗ਼ ਬਾਦਸ਼ਾਹ ਦਰਵਾਜ਼ਾ ਸ਼ਹਿਰ ਦਿਲ ਦੋਸਤ ਦਰਗਾਹ ਖ਼ੁਸ਼",
  "ਅਮੀਰ ਇਬਾਦਤ ਇਮਾਨ ਸਵਾਲ ਹਕੀਮ ਹਰਫ਼ ਹਵਾ ਹਾਕਮ ਹਿਸਾਬ ਹੁਕਮ ਕਲਮ ਕਿਤਾਬ ਕੁਰਸੀ ਜਵਾਬ ਜ਼ੁਕਾਮ ਤਸਵੀਰ ਤਬਲਾ ਕਮੀਜ਼ ਫ਼ਸਲ ਫ਼ਕੀਰ ਮਕਾਨ ਵਕੀਲ ਵਜ਼ੀਫ਼ਾ ਵਜ਼ੀਰ ਵਕ਼ਤ ਦੁਨੀਆ ਮਦਦ ਇਨਸਾਨ ਮਿਹਨਤ ਸਬਰ ਅਤਲਸ ਮਸੀਤ",
  "ਸਕੂਲ ਕਾਰਡ ਕਾਲਜ ਜੱਜ ਟਿਕਟ ਡਾਕਟਰ ਫੀਸ ਬੁਰਸ਼ ਮਾਸਟਰ ਮੈਂਬਰ ਮੈਚ ਰਜਿਸਟਰ ਰੇਲ ਹਾਕੀ ਕੰਪਨੀ ਸਲੇਟ ਏਜੰਟ ਅਪੀਲ ਟਰੱਕ ਟੈਕਸੀ ਪੈਨਸਿਲ ਸਟੇਸ਼ਨ ਬੱਸ ਸਾਈਕਲ ਬੈਂਕ ਫ਼ਿਲਮ ਹੈਲਮਟ ਕ੍ਰਿਕਟ ਸਟੇਜ ਪਿਕਨਿਕ ਲਾਇਬ੍ਰੇਰੀ ਟੈਲੀਫ਼ੋਨ",
  "ਅਲਮਾਰੀ ਗਿਰਜਾ ਪਾਦਰੀ ਫੀਤਾ",
];
export const loans = lists.map((list, j) =>
  split(list).map((w, i) => {
    const lang = languages[j]!;
    const ref =
      w === "ਦਰਗਾਹ" ? book : w === "ਕਿਤਾਬ"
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
import { corpus, sources, textbookLists, rootPairs } from "./references";
export const indexed = corpus.flatMap(([group, page, words]) =>
  split(words).map((w) => {
    const ref = page === "entry" ? dictionary + encodeURIComponent(w) + "#Punjabi" : sources[page];
    const q = "‘" + w + "’ ";
    if (w === "ਜਨਵਰੀ" || w === "ਫ਼ਰਵਰੀ")
      return fact(w, 3, "ਅੰਗਰੇਜ਼ੀ", dictionary + encodeURIComponent(w) + "#Punjabi",
        q + "ਦਾ ਨਾਂ ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਹਿੰਦੀ ਰਾਹੀਂ ਪੰਜਾਬੀ ਵਿੱਚ ਆਇਆ। ਇਸ ਵੰਡ ਵਿੱਚ ਇਸ ਨੂੰ ਅੰਗਰੇਜ਼ੀ ਮੂਲ ਦਾ ਵਿਦੇਸ਼ੀ ਸ਼ਬਦ ਮੰਨਿਆ ਹੈ।");
    if (w === "ਦਸੰਬਰ" || w === "ਜੂਨ")
      return fact(w, 3, "ਅੰਗਰੇਜ਼ੀ", dictionary + encodeURIComponent(w) + "#Punjabi",
        q + "ਮਹੀਨੇ ਦਾ ਨਾਂ ਹੈ। ਪੰਜਾਬੀ ਨੇ ਇਹ ਨਾਂ ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਲਿਆ ਹੈ, ਇਸ ਲਈ ਇਹ ਵਿਦੇਸ਼ੀ ਸ਼ਬਦ ਹੈ।");
    if (group === "S") return fact(w, 0, "ਸੰਸਕ੍ਰਿਤ", ref, q + "ਸੰਸਕ੍ਰਿਤ ਤੋਂ ਮੂਲ ਰੂਪ ਵਿੱਚ ਲਿਆ ਗਿਆ ਹੈ। ਇਸ ਲਈ ਇਹ ਤਤਸਮ ਹੈ।");
    if (group === "T")
      return fact(
        w,
        1,
        "ਸੰਸਕ੍ਰਿਤ",
        ref,
        q + "ਸੰਸਕ੍ਰਿਤ ਤੋਂ ਵਿਕਸਿਤ ਹੋ ਕੇ ਪੰਜਾਬੀ ਵਿੱਚ ਆਇਆ ਹੈ। ਬਦਲੇ ਹੋਏ ਇਸ ਰੂਪ ਨੂੰ ਤਦਭਵ ਕਹਿੰਦੇ ਹਨ।",
      );
    const lang = group === "A" ? "ਅਰਬੀ" : group === "P" ? "ਫ਼ਾਰਸੀ" : "ਅੰਗਰੇਜ਼ੀ";
    const why =
      group === "A"
        ? "ਦਾ ਮੂਲ ਅਰਬੀ ਹੈ।"
        : group === "P"
          ? "ਪੰਜਾਬੀ ਵਿੱਚ ਫ਼ਾਰਸੀ ਤੋਂ ਆਇਆ ਹੈ।"
          : "ਪੰਜਾਬੀ ਵਿੱਚ ਅੰਗਰੇਜ਼ੀ ਰਾਹੀਂ ਆਇਆ ਹੈ।";
    return fact(w, 3, lang, ref, q + why + " ਇਸ ਲਈ ਇਹ ਵਿਦੇਸ਼ੀ ਸ਼ਬਦ ਹੈ।");
  }),
);
export const attributed = textbookLists.flatMap(([page, label, words]) =>
  split(words).map((w) => {
    const title = page === "book" ? "ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਵਿਆਕਰਣ" : "ਪੰਜਾਬੀ ਪਹਿਲਾ ਭਾਗ";
    return {
      ...fact(
        w,
        label === "ਦੇਸੀ" ? 2 : 3,
        label,
        sources[page],
        "‘" + title + "’ ਵਿੱਚ ‘" + w + "’ ਨੂੰ " + label + " ਸ਼ਬਦਾਂ ਦੀ ਸੂਚੀ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਹੈ।",
      ),
      title,
    };
  }),
);
export const morePairs = split(rootPairs).map((pair) => {
  const [w, root] = pair.split(":") as [string, string];
  const a = indexed.find((x) => x.word === w)!;
  if (w === "ਤਾਰਾ" || w === "ਊਠ") {
    return {
      ...a,
      origin: root,
      ref: book.replace("#page=29", "#page=30"),
      note: "‘ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਵਿਆਕਰਣ’ ਦੀ ਸਾਰਣੀ ਵਿੱਚ ‘" + root + "’ ਦੇ ਸਾਹਮਣੇ ਪੰਜਾਬੀ ਰੂਪ ‘" + w + "’ ਦਿੱਤਾ ਹੈ।",
    };
  }
  return {
    ...a,
    origin: root,
    ref: a.ref === book && (w === "ਕਾਂ" || w === "ਚਿੜੀ") ? book : dictionary + encodeURIComponent(w) + "#Punjabi",
    note: "‘" + w + "’ ਦਾ ਸੰਸਕ੍ਰਿਤ ਮੂਲ ‘" + root + "’ ਹੈ। ਸਮੇਂ ਨਾਲ ਰੂਪ ਬਦਲਣ ਕਰਕੇ ‘" + w + "’ ਤਦਭਵ ਹੈ।",
  };
});
export const facts = [...retained, ...inherited, ...local, ...loans.flat(), ...indexed, ...attributed];
