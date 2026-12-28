import { CP002_AUTHORITIES } from "./CP002-authorities";
import { CP002_EXTENDED_CORE } from "./CP002-extended-core";
import { CP002_EXTENDED_HALVANT } from "./CP002-extended-halvant";
import { CP002_EXTENDED_VARG } from "./CP002-extended-varg";
import { CP002_EDITORIAL_VOWELS } from "./CP002-editorial-vowels";
import { CP002_EDITORIAL_MARKS } from "./CP002-editorial-marks";
import { CP002_EDITORIAL_LOAN_A } from "./CP002-editorial-loan-a";
import { CP002_EDITORIAL_LOAN_B } from "./CP002-editorial-loan-b";
import { CP002_EDITORIAL_CLUSTERS } from "./CP002-editorial-clusters";
import { hardenCP002Authority } from "./CP002-distractor-hardening";
import { hardenCP002LoanwordAuthority } from "./CP002-loanword-hardening";
import type { ExtendedSpellingCategory } from "./CP002-extended-types";

export type ActiveSpellingAuthority = {
  id: string;
  correct: string;
  incorrect: readonly [string, string, string];
  category: ExtendedSpellingCategory;
  explanationPa: string;
  contextPa?: string;
  provenance: "DONOR_CP002" | "DONOR_CP002_CURATED" | "EDITORIAL_CURATED";
  sourceStatus: "REVIEW_PENDING";
};

const RAW_CP002_ACTIVE_AUTHORITIES: readonly ActiveSpellingAuthority[] = [
  ...CP002_AUTHORITIES,
  ...CP002_EXTENDED_CORE,
  ...CP002_EXTENDED_VARG,
  ...CP002_EXTENDED_HALVANT,
  ...CP002_EDITORIAL_VOWELS,
  ...CP002_EDITORIAL_MARKS,
  ...CP002_EDITORIAL_LOAN_A,
  ...CP002_EDITORIAL_LOAN_B,
  ...CP002_EDITORIAL_CLUSTERS,
] as const;

// The same alternatives appear outside sentence context in F01, F05 and
// F06. Keep independent words, competing spellings and doubled marks out.
const reviewedChoices = new Map<string, ActiveSpellingAuthority["incorrect"]>([
  ["ਕਵੀ", ["ਕੱਵੀ","ਕਵੀਂ","ਕਵਈ"]],
  ["ਹੱਥ", ["ਹਥ","ਹੱਠ","ਹੱਥਿ"]],
  ["ਗਾਂ", ["ਗੰ","ਗਾੰ","ਗਾਂਈ"]],
  ["ਮਾਣ", ["ਮਾਣਿ","ਮਾਂਣ","ਮਾਂਨ"]],
  ["ਬਾਣੀ", ["ਬਾਣਿ","ਬਾਂਣੀ","ਬਾਂਨੀ"]],
  ["ਦਾਣਾ", ["ਦਾਣਾਹ","ਦਾਂਣਾ","ਦਾਂਨਾ"]],
  ["ਖਾਣਾ", ["ਖਾਣਹਾ","ਖਾਂਣਾ","ਖਾਂਨਾ"]],
  ["ਠਾਣੇਦਾਰ", ["ਠਾਣੇਦੜ","ਠਾਣੀਦਾਰ","ਠਾਣੇਦਾਰਿ"]],
  ["ਕਣਕ", ["ਕਣਕਿ","ਕੰਣਕ","ਕਣੱਕ"]],
  ["ਧੁੱਪ", ["ਥੁੱਪ","ਧੁਪ","ਧੂੱਪ"]],
  ["ਕੱਲ੍ਹ", ["ਕਲ੍ਹ","ਕੱਲ੍ਹਿ","ਕੱਲਹ"]],
  ["ਸੱਤ", ["ਸ਼ੱਤ","ਸੱਤਿ","ਸਤ੍ਤ"]],
  ["ਕਾਗ਼ਜ਼", ["ਕਾਗ਼ਿਜ਼","ਕਾਗ਼ੱਜ਼","ਕਾਗ਼ਜ਼ਿ"]],
  ["ਸਰਕਾਰੀ", ["ਸਰਕਾਰਿ","ਸਰਕਾੜੀ","ਸਰੱਕਾਰੀ"]],
  ["ਤਿਆਰੀ", ["ਤਿਆਰਿ","ਤਯਾਰੀ","ਤਿਆੜੀ"]],
  ["ਲਾਪਰਵਾਹੀ", ["ਲਾਪਰਵਾਹਿ","ਲਾਪੜਵਾਹੀ","ਲਾਪਰਵਹੀ"]],
  ["ਪੂਰਾ", ["ਪੁੱਰਾ","ਪੂੜ੍ਹਾ","ਪੂਰ੍ਹਾ"]],
  ["ਗੁਰੂ", ["ਗੁੱਰੂ","ਗੁਰ੍ਹੂ","ਗੂਰੂ"]],
  ["ਤਾਰੀਖ਼", ["ਤਾਰਿਖ਼","ਤਾਰੀੱਖ਼","ਤਾਰੀਖ਼ਿ"]],
  ["ਖ਼ੁਸ਼ੀ", ["ਖ਼ੂਸ਼ੀ","ਖ਼ੁਸੀ","ਖ਼ੁਸ਼ਈ"]],
  ["ਕਿਰਤ", ["ਕਿਰਿਤ","ਕਿੜਤ","ਕਿਰੱਤ"]],
  ["ਪ੍ਰਕਾਸ਼", ["ਪ੍ਰੱਕਾਸ਼","ਪ੍ਰਕਾਸ","ਪ੍ਰਕਾਛ"]],
  ["ਪ੍ਰਸ਼ਨ", ["ਪ੍ਰਸ਼ਣ","ਪ੍ਰਸਨ","ਪਰਸਨ"]],
  ["ਪ੍ਰੇਮ", ["ਪ੍ਰੇਮਿ","ਪ੍ਰੈਮ","ਪ੍ਰੇਮ੍ਹ"]],
  ["ਪ੍ਰਧਾਨ", ["ਪ੍ਰਧਾਣ","ਪ੍ਰਥਾਨ","ਪਰਥਾਨ"]],
  ["ਗ੍ਰੰਥ", ["ਗ੍ਰਂਥ","ਗ੍ਰਿੰਥ","ਗਰਿੰਥ"]],
  ["ਗ੍ਰਹਿ", ["ਗ੍ਰਹੀ","ਗ੍ਰੈਹਿ","ਗ੍ਰਹਿੰ"]],
  ["ਪ੍ਰਤੀਕ", ["ਪ੍ਰਤੀਖ","ਪ੍ਰਤਿਕ","ਪਰਤਿਕ"]],
  ["ਪ੍ਰਸੰਗ", ["ਪ੍ਰਸੰਗਿ","ਪ੍ਰਸਂਗ","ਪਰਸਂਗ"]],
  ["ਪ੍ਰਭਾਵ", ["ਪ੍ਰਭਾਵਿ","ਪ੍ਰਭਾਊਵ","ਪ੍ਰੱਭਾਵ"]],
  ["ਪ੍ਰਾਪਤ", ["ਪ੍ਰਾਪੱਤ","ਪ੍ਰਾਪਿਤ","ਪਰਾਪਿਤ"]],
  ["ਪ੍ਰਵੇਸ਼", ["ਪ੍ਰਵੈਸ਼","ਪ੍ਰਵੇਸ","ਪਰਵੇਸ"]],
  ["ਪ੍ਰਬੰਧ", ["ਪ੍ਰਬੰਧਿ","ਪ੍ਰਬਂਧ","ਪਰਬਂਧ"]],
  ["ਪ੍ਰਗਟ", ["ਪ੍ਰੱਗਟ","ਪ੍ਰਗੱਟ","ਪ੍ਰਗਟ੍ਹ"]],
  ["ਪ੍ਰਤੱਖ", ["ਪ੍ਰਤਖ਼","ਪ੍ਰਤਖ","ਪਰਤਖ"]],
]);
export const CP002_ACTIVE_AUTHORITIES: readonly ActiveSpellingAuthority[] =
  RAW_CP002_ACTIVE_AUTHORITIES
    .map((authority) => hardenCP002Authority(authority))
    .map((authority) => hardenCP002LoanwordAuthority(authority))
    .map(authority => ({ ...authority, incorrect: reviewedChoices.get(authority.correct) ?? authority.incorrect }));

export const CP002_CONTEXT_AUTHORITIES: readonly ActiveSpellingAuthority[] =
  CP002_ACTIVE_AUTHORITIES.filter((authority): authority is ActiveSpellingAuthority & { contextPa: string } =>
    typeof authority.contextPa === "string" && authority.contextPa.includes(authority.correct),
  );

export function getCP002CategoryCounts(): Readonly<Record<string, number>> {
  const counts: Record<string, number> = {};
  for (const authority of CP002_ACTIVE_AUTHORITIES) {
    counts[authority.category] = (counts[authority.category] ?? 0) + 1;
  }
  return counts;
}
