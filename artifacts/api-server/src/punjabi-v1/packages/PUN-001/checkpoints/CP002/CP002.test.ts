import assert from "node:assert/strict";
import { CP002_ACTIVE_AUTHORITIES, CP002_CONTEXT_AUTHORITIES, getCP002CategoryCounts } from "./CP002-authority-pool";
import { CP002_KNOWN_VALID_DISTRACTOR_QUARANTINE } from "./CP002-distractor-hardening";
import { CP002_LOANWORD_VARIANT_QUARANTINE } from "./CP002-loanword-hardening";
import { CP002_FAMILIES, getCP002BreadthReport } from "./generator";

const canonicalForms = new Set(CP002_ACTIVE_AUTHORITIES.map((x) => x.correct));
const authorityIds = new Set<string>();
const disallowedDistractors = new Set([
  ...CP002_KNOWN_VALID_DISTRACTOR_QUARANTINE,
  ...CP002_LOANWORD_VARIANT_QUARANTINE,
]);

assert.equal(CP002_ACTIVE_AUTHORITIES.length, 375, "CP002 active review corpus must contain exactly 375 authorities");
assert.equal(canonicalForms.size, CP002_ACTIVE_AUTHORITIES.length, "canonical spelling forms must be unique");
assert.equal(CP002_CONTEXT_AUTHORITIES.length, 252, "contextual families must expose all 45 original + 207 editorial contextual authorities");

for (const authority of CP002_ACTIVE_AUTHORITIES) {
  assert(!authorityIds.has(authority.id), `${authority.id}: duplicate forward-port authority id`);
  authorityIds.add(authority.id);
  assert.equal(authority.correct, authority.correct.normalize("NFC"), `${authority.id}: canonical form must be NFC`);
  assert.equal(new Set(authority.incorrect).size, 3, `${authority.id}: incorrect variants must be unique`);
  assert(!authority.incorrect.includes(authority.correct as never), `${authority.id}: canonical form leaked into incorrect variants`);
  for (const wrong of authority.incorrect) {
    assert.equal(wrong, wrong.normalize("NFC"), `${authority.id}: non-NFC incorrect variant`);
    assert(!canonicalForms.has(wrong), `${authority.id}: incorrect variant '${wrong}' is canonical elsewhere in CP002`);
    assert(
      !disallowedDistractors.has(wrong),
      `${authority.id}: valid or orthographically contested Punjabi form '${wrong}' cannot be labelled a generic spelling error`,
    );
  }
  assert(["DONOR_CP002", "DONOR_CP002_CURATED", "EDITORIAL_CURATED"].includes(authority.provenance));
  assert.equal(authority.sourceStatus, "REVIEW_PENDING");
}

for (const authority of CP002_CONTEXT_AUTHORITIES) {
  assert(authority.contextPa?.includes(authority.correct), `${authority.id}: context must contain canonical form`);
}

const categoryCounts = getCP002CategoryCounts();
assert.equal(Object.keys(categoryCounts).length, 8, "CP002 must cover eight active orthographic categories");
for (const [category, count] of Object.entries(categoryCounts)) {
  assert(count >= 30, `${category}: category is too shallow (${count})`);
}

const sampleSizes: Record<string, number> = {
  F01: 375,
  F02: 756,
  F03: 252,
  F04: 1000,
  F05: 1000,
  F06: 2000,
  F07: 1000,
};
const seenFingerprints = new Set<string>();

for (const family of CP002_FAMILIES) {
  for (const difficulty of family.targetDifficulties) {
    const local = new Set<string>();
    const sampleSize = sampleSizes[family.familyId] ?? 100;
    for (let seed = 1; seed <= sampleSize; seed++) {
      const q = family.generate(seed, difficulty);
      assert.equal(q.options.length, 4, `${q.id}: must have exactly four options`);
      assert.equal(new Set(q.options).size, 4, `${q.id}: duplicate options`);
      assert(q.correctIndex >= 0 && q.correctIndex < 4);
      assert.equal(q.metadata.lifecycle, "REVIEW_ONLY");
      assert.equal(q.metadata.subtype, family.subtype);
      assert(q.metadata.authorityIds.length >= 1);
      assert(!q.explanation.includes("ਬਾਕੀ ਵਿਕਲਪ"), `${q.id}: option-analysis filler leaked`);
      assert(!q.stem.includes("ਟਕਸਾਲੀ"), `${q.id}: unnecessary formal stem wording`);
      assert(!q.stem.includes("ਪ੍ਰਮਾਣਿਤ"), `${q.id}: unnecessary formal stem wording`);
      assert(!/^FINGERPRINT-/.test(q.metadata.fingerprint), `${q.id}: seed-only fake fingerprint`);
      assert(!local.has(q.metadata.fingerprint), `${q.id}: duplicate semantic fingerprint inside ${family.familyId}`);
      local.add(q.metadata.fingerprint);
      assert(!seenFingerprints.has(q.metadata.fingerprint), `${q.id}: cross-family duplicate semantic fingerprint`);
      seenFingerprints.add(q.metadata.fingerprint);
    }
    assert.equal(local.size, sampleSize, `${family.familyId}: sample must be semantically unique`);
  }
}

const easy = CP002_FAMILIES.find((x) => x.familyId === "F01")!.generate(7, "Easy");
const hard = CP002_FAMILIES.find((x) => x.familyId === "F04")!.generate(7, "Hard");
assert(hard.metadata.authorityIds.length > easy.metadata.authorityIds.length, "Hard must require broader semantic operation than Easy");

const breadth = getCP002BreadthReport();
assert.equal(breadth.authorityCount, 375);
assert.equal(breadth.contextualAuthorityCount, 252);
assert.equal(breadth.categoryCount, 8);
assert(breadth.capacities.F06 > 9_700_000_000, "four-word detection must exploit the 375-authority combinatorial corpus");
assert(breadth.totalSemanticCapacity > 9_730_000_000, "CP002 semantic capacity must exceed 9.73 billion content combinations");
assert.equal(breadth.quarantinedDonorCategory, "TATSAM_TADBHAV");

console.log(`CP002 forward-port semantic gates passed: ${seenFingerprints.size} generated proof questions`);
console.log(JSON.stringify(breadth, null, 2));

// Review every spelling source once as the tested F06 error, including late
// words that a direct 32-bit seed cannot reach in the first quartet position.
import { spellingDrawSeed } from "./generator";
import { addedFamilies, extraLimits } from "../expansion";
const unsafeAlternatives = new Set(["ਗਾ","ਮਾਨ","ਬਾਨੀ","ਕਲ","ਸਤ","ਕਾਗਜ਼","ਥਾਣੇਦਾਰ","ਧੂਪ","ਕੀਰਤ","ਖਾਨਾ"]);
const detection = CP002_FAMILIES.find(f=>f.familyId==="F06")!;
for (const [i,source] of CP002_ACTIVE_AUTHORITIES.entries()) {
  for (const wrong of source.incorrect) {
    assert(!unsafeAlternatives.has(wrong), source.id+" ambiguous alternative");
    assert.doesNotMatch(wrong, /[ਾਿੀੁੂੇੈੋੌ]{2}|਼਼/u);
  }
  const seed = spellingDrawSeed("F06",1,i);
  const q = detection.generate(seed,"Medium");
  const slot = Math.floor(((seed-1)%12)/3);
  assert.equal(q.metadata.authorityIds[slot],source.id);
  assert.equal(q.options[q.correctIndex],source.incorrect[(seed-1)%3]);
  assert.deepEqual(q.options.filter(x=>!canonicalForms.has(x)),[q.options[q.correctIndex]]);
  assert.ok(q.explanation.includes(source.correct));
}
const extra = addedFamilies("CP002")[0]!;
const extraCount = extraLimits.get("PUN-001-CP002-F08")!;
assert.equal(extraCount,375-252);
const covered = new Set(CP002_CONTEXT_AUTHORITIES.map(row=>row.id));
for (let seed=1;seed<=extraCount;seed++) {
  const q = extra.generate(seed,"Medium");
  const id = q.metadata.authorityIds[1]!;
  const source = CP002_ACTIVE_AUTHORITIES.find(row=>row.id===id)!;
  assert(!covered.has(id));
  covered.add(id);
  assert.equal(q.options[q.correctIndex],source.correct);
  assert.ok(q.explanation.startsWith(q.stem.split("“")[1]!.split("”")[0]!.replace("___",source.correct)));
}
assert.deepEqual(covered,authorityIds);

// Test keys independently of the generated explanation. Spread large paired
// and quartet families over their full rank range instead of just the first words.
const sources = new Map(CP002_ACTIVE_AUTHORITIES.map(row => [row.id,row]));
let checked = 0;
const positions = [0,0,0,0];
for (const family of [...CP002_FAMILIES, extra]) {
  const id = family.familyId;
  const size = id === "F08" ? extraCount : breadth.capacities[id as keyof typeof breadth.capacities];
  const count = Math.min(10000,size);
  for (let i=0;i<count;i++) {
    const seed = 1 + Math.floor(i*(size-1)/(count-1));
    const q = family.generate(seed,family.targetDifficulties[0]!);
    const key = q.options[q.correctIndex]!;
    const a = sources.get(q.metadata.authorityIds[0]!)!;
    const b = sources.get(q.metadata.authorityIds[1]!)!;
    assert.equal(new Set(q.options).size,4);
    assert.doesNotMatch([q.stem,...q.options,q.explanation].join(" "),/undefined|NaN|‘’|[ਾਿੀੁੂੇੈੋੌ]{2}|਼਼/u);
    switch(id) {
      case "F01": case "F02": case "F03": assert.equal(key,a.correct); break;
      case "F04": assert.equal(key,a.contextPa+" "+b.contextPa); break;
      case "F05": assert.equal(key,a.correct+" — "+b.correct); break;
      case "F06": assert.deepEqual(q.options.filter(word=>!canonicalForms.has(word)),[key]); break;
      case "F07": {
        const lines = q.stem.split("\n");
        const first = lines[0] === "1. "+a.contextPa;
        const second = lines[1] === "2. "+b.contextPa;
        assert.equal(key,first
          ? (second ? "ਦੋਵੇਂ ਵਾਕ ਸ਼ੁੱਧ ਹਨ।" : "ਕੇਵਲ ਵਾਕ 1 ਸ਼ੁੱਧ ਹੈ।")
          : (second ? "ਕੇਵਲ ਵਾਕ 2 ਸ਼ੁੱਧ ਹੈ।" : "ਦੋਵੇਂ ਵਾਕ ਅਸ਼ੁੱਧ ਹਨ।"));
        break;
      }
      case "F08": assert.equal(key,b.correct); break;
      default: assert.fail("Missing spelling check for "+id);
    }
    positions[q.correctIndex] = positions[q.correctIndex]! + 1;
    checked++;
  }
}
console.log({checked,positions});
