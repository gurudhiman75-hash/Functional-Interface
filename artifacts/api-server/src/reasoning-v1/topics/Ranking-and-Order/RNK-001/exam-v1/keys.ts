// RNK-001 exam layer v1: answer keys shared by all checkpoints.
// A key is a language-free description of an option, so the same option can be
// written in English, Hindi and Punjabi and checked against the frozen answer.
import { Frame } from "./frames";
import { cannotBeDetermined, nm, t, type Lang } from "./lang";

export type Key = string;

/** Read a frozen English option label (CP-001..003) as a key. */
export function keyFromLabel(label: string): Key {
  const s = label.trim();
  if (/^\d+$/.test(s)) return s;
  if (/^both are equally placed$/i.test(s)) return "EQUAL";
  if (/cannot be determined/i.test(s)) return "CBD";
  if (/proposed total is impossible/i.test(s)) return "IMPOSSIBLE";
  let m = /^([A-Z][a-z]+) is nearer the (front|left end|top)$/.exec(s);
  if (m) return `NEARER:${m[1]}`;
  m = /^([A-Z][a-z]+) and ([A-Z][a-z]+) can appear in either order$/.exec(s);
  if (m) return `EITHER:${m[1]}:${m[2]}`;
  m = /^([A-Z][a-z]+): (\d+); ([A-Z][a-z]+): (\d+)$/.exec(s);
  if (m) return `PAIR:${m[1]}=${m[2]};${m[3]}=${m[4]}`;
  if (/^[A-Z][a-z]+$/.test(s)) return `NAME:${s}`;
  throw new Error(`RNK exam layer: unknown option label "${label}"`);
}

/** Write a key in one language. */
export function renderKey(key: Key, lang: Lang, frame: Frame): string {
  if (/^\d+$/.test(key)) return key;
  if (key === "EQUAL") return t(lang, "Both are equally placed", "दोनों बराबर दूरी पर हैं", "ਦੋਵੇਂ ਬਰਾਬਰ ਦੂਰੀ 'ਤੇ ਹਨ");
  if (key === "CBD") return cannotBeDetermined(lang);
  if (key === "IMPOSSIBLE") return t(lang, "This total is not possible", "यह कुल संख्या संभव नहीं है", "ਇਹ ਕੁੱਲ ਗਿਣਤੀ ਸੰਭਵ ਨਹੀਂ ਹੈ");
  const [kind, rest] = [key.slice(0, key.indexOf(":")), key.slice(key.indexOf(":") + 1)];
  if (kind === "NAME") return nm(lang, rest);
  if (kind === "NEARER") return frame.nearerIs(rest, "START");
  if (kind === "EITHER") {
    const [a, b] = rest.split(":");
    return t(
      lang,
      `${nm(lang, a!)} and ${nm(lang, b!)} can be in either order`,
      `${nm(lang, a!)} और ${nm(lang, b!)} किसी भी क्रम में हो सकते हैं`,
      `${nm(lang, a!)} ਅਤੇ ${nm(lang, b!)} ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ ਹੋ ਸਕਦੇ ਹਨ`,
    );
  }
  if (kind === "PAIR") {
    return rest
      .split(";")
      .map((part) => {
        const [name, value] = part.split("=");
        return `${nm(lang, name!)}: ${value}`;
      })
      .join("; ");
  }
  throw new Error(`RNK exam layer: cannot write key ${key}`);
}
