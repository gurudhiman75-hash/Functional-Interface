import assert from "node:assert/strict";
import {
  PGK_001_SYLLABUS_GAP_CONCEPTS_V1,
  generatePgkSyllabusGapReviewV1,
} from "./localization-v1/pgk-syllabus-gap-extension-v1";

const locales = ["en", "hi", "pa"] as const;
const all = locales.map((l) => generatePgkSyllabusGapReviewV1(l));

assert.equal(PGK_001_SYLLABUS_GAP_CONCEPTS_V1.length, 1337);
for (const rows of all) assert.equal(rows.length, 1337);

const ids = new Set<string>();
for (const rows of all) {
  for (const q of rows) {
    assert.ok(!ids.has(q.questionId), `duplicate ${q.questionId}`);
    ids.add(q.questionId);
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4, `${q.questionId} duplicate options`);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
    assert.ok(q.stem.trim().length > 10 && q.explanation.trim().length > 10);
    assert.equal(q.reviewOnly, false);
    assert.equal(q.runtimeRegistered, true);
    if (q.locale !== "en") {
      assert.ok(!/[A-Za-z]/.test(`${q.stem} ${q.options.join(" ")} ${q.explanation}`), `${q.questionId} Latin leakage`);
    }
    if (q.locale === "pa") {
      const t = `${q.stem} ${q.explanation}`;
      assert.ok(!/ਬਿਆਨ|ਤੌਰ ਤੇ|ਹੇਠਾਂ ਦਿੱਤ/.test(t), `${q.questionId} Punjabi standard`);
      assert.ok(!/[\u0A3C]\u0A3C/.test(t), `${q.questionId} double nukta`);
      assert.ok(/[\u0A3E-\u0A4D]/.test(q.stem) && /\u0964$/.test(q.explanation.trim()), `${q.questionId} danda`);
    }
    if (q.locale === "hi") assert.ok(/\u0964$/.test(q.explanation.trim()), `${q.questionId} danda`);
  }
}

// The customs batch spans all one hundred consecutive IDs in every language.
for (const rows of all) {
  const batch = rows.slice(63, 163);
  assert.equal(new Set(batch.map(q => q.stem)).size, 100);
  assert.equal(batch.filter(q => q.cpId === "PGK-001-CP-024").length, 45);
  for (const [i, q] of batch.entries()) {
    assert.equal(q.questionId, `PGK-001-GAP-${String(i + 64).padStart(3, "0")}-${q.locale.toUpperCase()}`);
  }
}

for (const rows of all) {
  const additions = rows.slice(163, 177);
  assert.equal(additions.length, 14);
  for (const [i, q] of additions.entries()) {
    assert.equal(q.questionId, `PGK-001-GAP-${164+i}-${q.locale.toUpperCase()}`);
    assert.equal(q.cpId, i < 6 ? "PGK-001-CP-011" : "PGK-001-CP-012");
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
  }
}

for (const rows of all) {
  const batch = rows.slice(177, 237);
  assert.equal(batch.length, 60);
  for (const [i, q] of batch.entries()) {
    assert.equal(q.questionId, "PGK-001-GAP-" + (178 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, i < 52 ? "PGK-001-CP-012" : "PGK-001-CP-011");
    assert.equal(rows.filter(r => r.stem === q.stem).length, 1);
  }
}
assert.deepEqual(all.map(rows => rows[10].options[rows[10].correctIndex]),
  ["Abyat-e-Bahu", "अबयात-ए-बाहू", "ਅਬਿਆਤ-ਏ-ਬਾਹੂ"]);

// Five consecutive entries per Sikh Guru, beginning with Guru Nanak.
for (const rows of all) {
  const batch = rows.slice(237, 287);
  assert.equal(batch.length, 50);
  for (const [i, q] of batch.entries()) {
    assert.equal(q.questionId, "PGK-001-GAP-" + (238 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, "PGK-001-CP-012");
    assert.equal(q.topic, "gurus");
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
  }
}

for (const rows of all) {
  const batch = rows.slice(287, 307);
  assert.equal(batch.length, 20);
  for (const [i, q] of batch.entries()) {
    assert.equal(q.questionId, "PGK-001-GAP-" + (288 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, "PGK-001-CP-012");
    assert.equal(q.topic, "gurus");
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
  }
}

// Historical sources, sites and events.
for (const rows of all) {
  const history = rows.slice(307, 367);
  assert.equal(history.length, 60);
  for (const [i, q] of history.entries()) {
    const id = 308 + i;
    const cp = [315,316,317,318,319,342,343,355,362,363].includes(id) ? "013" : id >= 364 ? "022" : "012";
    assert.equal(q.questionId, "PGK-001-GAP-" + id + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, "PGK-001-CP-" + cp);
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
  }
}

// Six questions per Guru in CP-012.
for (const rows of all) {
  const batch = rows.slice(367, 427);
  assert.equal(batch.length, 60);
  const positions = [0, 0, 0, 0];
  for (const [i, q] of batch.entries()) {
    assert.equal(q.questionId, "PGK-001-GAP-" + (368 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, "PGK-001-CP-012");
    assert.equal(q.topic, "gurus");
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
    positions[q.correctIndex]++;
  }
  assert.deepEqual(positions, [15, 15, 15, 15]);
}

// Guru Gobind Singh event coverage.
for (const rows of all) {
  const batch = rows.slice(427, 467);
  assert.equal(batch.length, 40);
  const positions = [0, 0, 0, 0];
  for (const [i, q] of batch.entries()) {
    assert.equal(q.questionId, "PGK-001-GAP-" + (428 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, "PGK-001-CP-012");
    assert.equal(q.topic, "gurus");
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
    positions[q.correctIndex]++;
  }
  assert.deepEqual(positions, [10, 10, 10, 10]);
}

// First nine Gurus, grouped by event.
for (const rows of all) {
  const batch = rows.slice(467, 507);
  assert.equal(batch.length, 40);
  const positions = [0, 0, 0, 0];
  for (const [i, q] of batch.entries()) {
    assert.equal(q.questionId, "PGK-001-GAP-" + (468 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, "PGK-001-CP-012");
    assert.equal(q.topic, "gurus");
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
    const text = [q.stem, ...q.options, q.explanation].join(" ");
    if (q.locale === "hi") assert.doesNotMatch(text, /[\u0A00-\u0A7F]/u, q.questionId);
    if (q.locale === "pa") assert.doesNotMatch(text, /[\u0900-\u0963\u0966-\u097F]/u, q.questionId);
    positions[q.correctIndex]++;
  }
  assert.deepEqual(positions, [10, 10, 10, 10]);
}

// Banda Singh Bahadur, the Misls and the Sikh Empire.
for (const rows of all) {
  const batch = rows.slice(507, 575);
  assert.equal(batch.length, 68);
  const positions = [0, 0, 0, 0];
  for (const [i, q] of batch.entries()) {
    assert.equal(q.questionId, "PGK-001-GAP-" + (508 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, i < 15 ? "PGK-001-CP-013" : i < 38 ? "PGK-001-CP-014" : "PGK-001-CP-015");
    assert.equal(q.topic, i < 15 ? "banda" : i < 38 ? "sikhHistory" : "sikhEmpire");
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
    const text = [q.stem, ...q.options, q.explanation].join(" ");
    if (q.locale === "hi") assert.doesNotMatch(text, /[\u0A00-\u0A7F]/u, q.questionId);
    if (q.locale === "pa") assert.doesNotMatch(text, /[\u0900-\u0963\u0966-\u097F]/u, q.questionId);
    positions[q.correctIndex]++;
  }
  assert.deepEqual(positions, [17, 17, 17, 17]);
}

// Punjab, 1839–1947. Verify each topic boundary and the full translated batch.
for (const rows of all) {
  const batch = rows.slice(575, 639);
  assert.equal(batch.length, 64);
  const positions = [0, 0, 0, 0];
  const ranges = [
    [6, "sikhEmpire", "015"],
    [24, "angloSikhWars", "016"],
    [30, "britishPunjab", "017"],
    [62, "movements", "017"],
    [64, "partition", "018"],
  ] as const;
  for (const [i, q] of batch.entries()) {
    const [, topic, cp] = ranges.find(([end]) => i < end)!;
    assert.equal(q.questionId, "PGK-001-GAP-" + (576 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, "PGK-001-CP-" + cp);
    assert.equal(q.topic, topic);
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
    const text = [q.stem, ...q.options, q.explanation].join(" ");
    if (q.locale === "hi") assert.doesNotMatch(text, /[\u0A00-\u0A7F]/u, q.questionId);
    if (q.locale === "pa") assert.doesNotMatch(text, /[\u0900-\u0963\u0966-\u097F]/u, q.questionId);
    positions[q.correctIndex]++;
  }
  assert.deepEqual(positions, [16, 16, 16, 16]);
}

// Post-Partition history, including the 1966 reorganisation.
for (const rows of all) {
  const batch = rows.slice(639, 679);
  assert.equal(batch.length, 40);
  const positions = [0, 0, 0, 0];
  const ranges = [
    [5, "partition", "018"],
    [11, "pepsu", "018"],
    [16, "chandigarh", "018"],
    [23, "punjabiSuba", "018"],
    [33, "reorganisation", "018"],
    [40, "postIndependence", "018"],
  ] as const;
  for (const [i, q] of batch.entries()) {
    const [, topic, cp] = ranges.find(([end]) => i < end)!;
    assert.equal(q.questionId, "PGK-001-GAP-" + (640 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, "PGK-001-CP-" + cp);
    assert.equal(q.topic, topic);
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
    const text = [q.stem, ...q.options, q.explanation].join(" ");
    if (q.locale === "hi") assert.doesNotMatch(text, /[\u0A00-\u0A7F]/u, q.questionId);
    if (q.locale === "pa") assert.doesNotMatch(text, /[\u0900-\u0963\u0966-\u097F]/u, q.questionId);
    positions[q.correctIndex]++;
  }
  assert.deepEqual(positions, [10, 10, 10, 10]);
}

// Modern Punjab, district administration and agriculture.
for (const rows of all) {
  const batch = rows.slice(679, 727);
  assert.equal(batch.length, 48);
  const positions = [0, 0, 0, 0];
  const ranges = [
    [12, "chiefMinisters", "019"],
    [18, "governors", "019"],
    [30, "politicalHistory", "018"],
    [36, "districtHistory", "002"],
    [48, "greenRevolution", "008"],
  ] as const;
  for (const [i, q] of batch.entries()) {
    const [, topic, cp] = ranges.find(([end]) => i < end)!;
    assert.equal(q.questionId, "PGK-001-GAP-" + (680 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, "PGK-001-CP-" + cp);
    assert.equal(q.topic, topic);
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
    const text = [q.stem, ...q.options, q.explanation].join(" ");
    if (q.locale === "hi") assert.doesNotMatch(text, /[\u0A00-\u0A7F]/u, q.questionId);
    if (q.locale === "pa") assert.doesNotMatch(text, /[\u0900-\u0963\u0966-\u097F]/u, q.questionId);
    positions[q.correctIndex]++;
  }
  assert.deepEqual(positions, [12, 12, 12, 12]);
}

// Ancient and medieval Punjab. Check every new ID and topic in all locales.
for (const rows of all) {
  const batch = rows.slice(727, 839);
  assert.equal(batch.length, 112);
  const positions = [0, 0, 0, 0];
  const ranges = [
    [16, "earlyArchaeology", "010"],
    [25, "vedicPunjab", "010"],
    [35, "taxilaAndAlexander", "010"],
    [44, "mauryanAndIndoGreek", "010"],
    [57, "ancientDynasties", "010"],
    [65, "shahisAndGhurids", "011"],
    [77, "sultanateFrontier", "011"],
    [83, "sufiCentres", "011"],
    [92, "mughalTransition", "011"],
    [100, "imperialRoutes", "011"],
    [107, "mughalPunjab", "011"],
    [112, "lateMughalPunjab", "011"],
  ] as const;
  for (const [i, q] of batch.entries()) {
    const [, topic, cp] = ranges.find(([end]) => i < end)!;
    assert.equal(q.questionId, "PGK-001-GAP-" + (728 + i) + "-" + q.locale.toUpperCase());
    assert.equal(q.cpId, "PGK-001-CP-" + cp);
    assert.equal(q.topic, topic);
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
    const text = [q.stem, ...q.options, q.explanation].join(" ");
    if (q.locale === "hi") assert.doesNotMatch(text, /[\u0A00-\u0A7F]/u, q.questionId);
    if (q.locale === "pa") assert.doesNotMatch(text, /[\u0900-\u0963\u0966-\u097F]/u, q.questionId);
    positions[q.correctIndex]++;
  }
  assert.deepEqual(positions, [28, 28, 28, 28]);
}


// Sufi traditions and saints, GAP-840 to GAP-887.
for (const rows of all) {
  const batch = rows.slice(839, 887);
  assert.equal(batch.length, 48);
  const keys = [0, 0, 0, 0];
  for (const [i, q] of batch.entries()) {
    assert.equal(q.questionId, `PGK-001-GAP-${840 + i}-${q.locale.toUpperCase()}`);
    assert.equal(q.topic, i < 35 ? "sufiCentres" : "sufi");
    assert.equal(q.cpId, i < 35 ? "PGK-001-CP-011" : "PGK-001-CP-022");
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
    keys[q.correctIndex]++;
  }
  assert.deepEqual(keys, [12, 12, 12, 12]);
}


// Four Sufi orders, GAP-888 to GAP-935. Earlier Punjabi spellings are canonical too.
for (const rows of all) {
  const batch = rows.slice(887, 935);
  assert.equal(batch.length, 48);
  const keys = [0, 0, 0, 0];
  for (const [i, q] of batch.entries()) {
    assert.equal(q.questionId, `PGK-001-GAP-${888 + i}-${q.locale.toUpperCase()}`);
    assert.equal(q.topic, "sufiCentres");
    assert.equal(q.cpId, "PGK-001-CP-011");
    assert.equal(rows.filter(row => row.stem === q.stem).length, 1);
    keys[q.correctIndex]++;
  }
  assert.deepEqual(keys, [12, 12, 12, 12]);
}
for (const q of all[2]) {
  const text = [q.stem, ...q.options, q.explanation].join(" ");
  assert.doesNotMatch(text, /ਸੁਹਰਵਰਦੀ|ਸੁਹਰਾਵਾਦੀ/u, q.questionId);
}
assert.match(all[2][861].options.join(" "), /ਸ਼ਹਾਬੁੱਦੀਨ ਉਮਰ ਸੁਹਰਾਵਰਦੀ/u);

// Check the new ranges independently of the topic-to-checkpoint map.
for (const rows of all) {
  const added = rows.slice(935, 1225);
  assert.deepEqual(added.map(q => q.cpId), [
    ...Array(28).fill("PGK-001-CP-023"), ...Array(4).fill("PGK-001-CP-003"),
    ...Array(6).fill("PGK-001-CP-007"), ...Array(10).fill("PGK-001-CP-022"),
    ...Array(10).fill("PGK-001-CP-023"), ...Array(5).fill("PGK-001-CP-008"),
    ...Array(15).fill("PGK-001-CP-023"), ...Array(5).fill("PGK-001-CP-022"),
    ...Array(5).fill("PGK-001-CP-026"),
    ...Array(23).fill("PGK-001-CP-026"), ...Array(9).fill("PGK-001-CP-023"),
    ...Array(8).fill("PGK-001-CP-022"),
    ...Array(4).fill("PGK-001-CP-004"), ...Array(6).fill("PGK-001-CP-005"),
    ...Array(4).fill("PGK-001-CP-003"), ...Array(16).fill("PGK-001-CP-023"),
    ...Array(6).fill("PGK-001-CP-022"),
    ...Array(10).fill("PGK-001-CP-023"), ...Array(3).fill("PGK-001-CP-024"),
    ...Array(3).fill("PGK-001-CP-021"), ...Array(5).fill("PGK-001-CP-022"),
    ...Array(11).fill("PGK-001-CP-023"), ...Array(3).fill("PGK-001-CP-008"),
    ...Array(3).fill("PGK-001-CP-003"), ...Array(3).fill("PGK-001-CP-005"),
    ...Array(6).fill("PGK-001-CP-007"), ...Array(3).fill("PGK-001-CP-006"),
    ...Array(5).fill("PGK-001-CP-024"), ...Array(3).fill("PGK-001-CP-023"), ...Array(3).fill("PGK-001-CP-022"),
    ...Array(15).fill("PGK-001-CP-009"), ...Array(11).fill("PGK-001-CP-022"),
    ...Array(5).fill("PGK-001-CP-026"), ...Array(28).fill("PGK-001-CP-023"), ...Array(6).fill("PGK-001-CP-009"),
  ]);
  added.forEach((q, i) => assert.equal(q.questionId, `PGK-001-GAP-${936 + i}-${q.locale.toUpperCase()}`));
}

for (const rows of all) {
  const latest = rows.slice(1023, 1063);
  assert.equal(latest.length, 40);
  assert.equal(new Set(latest.map(q => q.stem)).size, 40);
  assert.deepEqual([0, 1, 2, 3].map(k => latest.filter(q => q.correctIndex === k).length), [10, 10, 10, 10]);
}

for (const rows of all) {
  const batch = rows.slice(1063, 1099);
  assert.equal(new Set(batch.map(q => q.stem)).size, 36);
  assert.deepEqual([0, 1, 2, 3].map(k => batch.filter(q => q.correctIndex === k).length), [9, 9, 9, 9]);
}

for (const rows of all) {
  const batch = rows.slice(1120, 1225);
  assert.deepEqual(batch.map(q => q.topic), [
    ...Array(3).fill("folkObjects"), ...Array(3).fill("kinship"),
    ...Array(3).fill("folkInstruments"), ...Array(2).fill("traditionalFood"),
    ...Array(3).fill("farmVocabulary"), ...Array(3).fill("soils"), ...Array(3).fill("irrigation"),
    ...Array(3).fill("forests"), ...Array(3).fill("wildlifeSanctuaries"), ...Array(3).fill("climate"),
    ...Array(3).fill("monuments"), ...Array(2).fill("traditionalArchitecture"),
    ...Array(3).fill("folkTheatre"), ...Array(3).fill("literaryAwards"),
    ...Array(7).fill("industries"), ...Array(8).fill("cooperatives"), ...Array(11).fill("press"),
    ...Array(5).fill("cityNames"), ...Array(8).fill("ornaments"),
    ...Array(8).fill("folkSingers"), ...Array(12).fill("punjabiCinema"), ...Array(6).fill("cooperatives"),
  ]);
  const previous = new Set(rows.slice(0, 1120).map(q => q.stem));
  for (const q of batch) {
    assert.ok(!previous.has(q.stem), q.questionId);
    previous.add(q.stem);
  }
}

// Syllabus audit additions. Verify checkpoint routing independently of the topic map.
for (const rows of all) {
  const cps = [
    ...Array(8).fill(11), ...Array(7).fill(17), ...Array(4).fill(21),
    ...Array(4).fill(22), ...Array(5).fill(8), ...Array(5).fill(25),
    5, 5, 9, 9, 26, 26,
    10, 15, 15, 16, 18, 18, 18, 23,
    2, 3, 4, 5, 6, 8, 9, 11, 16, 17, 18, 19, 19, 21, 23, 23, 24, 24, 25, 6,
    ...Array(4).fill(22), ...Array(4).fill(24), ...Array(4).fill(8),
    11, 11, 11, 11, 11, 11, 16, 17, 17, 19, 19, 20, 20, 21, 21, 21, 22, 23, 23, 25, 25, 25, 25, 26, 26, 10, 12, 15, 14, 11, 26, 9, 7,
  ];
  const seen = new Set(rows.slice(0, 1225).map(q => q.stem.trim().toLowerCase()));
  const added = rows.slice(1225);
  assert.equal(added.length, cps.length);
  added.forEach((q, i) => {
    assert.equal(q.questionId, `PGK-001-GAP-${1226 + i}-${q.locale.toUpperCase()}`);
    assert.equal(q.cpId, `PGK-001-CP-${String(cps[i]).padStart(3, "0")}`);
    const stem = q.stem.trim().toLowerCase();
    assert.ok(!seen.has(stem), q.questionId);
    seen.add(stem);
  });
}

// Cross-locale parity.
for (let i = 0; i < 1337; i += 1) {
  const [e, h, p] = [all[0][i], all[1][i], all[2][i]];
  assert.equal(h.correctIndex, e.correctIndex);
  assert.equal(p.correctIndex, e.correctIndex);
  assert.equal(h.difficulty, e.difficulty);
  assert.equal(p.difficulty, e.difficulty);
  const digits = (s: string) => (s.match(/\d+(?:,\d{3})*/g) ?? []).join("|");
  assert.equal(digits(`${h.stem} ${h.options.join(" ")}`), digits(`${e.stem} ${e.options.join(" ")}`), `${e.questionId} digits hi`);
  assert.equal(digits(`${p.stem} ${p.options.join(" ")}`), digits(`${e.stem} ${e.options.join(" ")}`), `${e.questionId} digits pa`);
}

// Correct-answer position is spread, not stuck on one slot.
const pos = [0, 0, 0, 0];
for (const q of all[0]) pos[q.correctIndex] += 1;
assert.ok(Math.max(...pos) - Math.min(...pos) <= 1, `answer position skew ${pos.join(",")}`);

console.log("PGK-001 syllabus gap extension: 1337 concepts x 3 locales OK", pos.join(","));
