import test from "node:test";
import assert from "node:assert/strict";
import { polishPctExplanationLines, polishPctOption, polishPctStem } from "./pct-learner-polish";
import { quantV4QuestionStudioAdapter as adapter } from "../../../../../question-studio/engines/quant-v4-adapter";

test("Rs. becomes ₹ and large numbers use Indian grouping", () => {
  assert.equal(polishPctStem("A man saves Rs. 125000 out of Rs. 5400 and 20000 units.", "en"), "A man saves ₹1,25,000 out of ₹5400 and 20,000 units.");
  assert.equal(polishPctOption("1250000", "en"), "12,50,000");
  assert.equal(polishPctOption("722.5", "en"), "722.5");
});

test("inside formulas the grouping comma does not add spacing, and Rs. becomes \\text{₹}", () => {
  const [line] = polishPctExplanationLines(["\\[\\Rightarrow 125000\\times\\frac{120}{100}\\rightarrowRs. 2000\\]"], "en");
  assert.equal(line, "\\[\\Rightarrow 1{,}25{,}000\\times\\frac{120}{100}\\rightarrow\\text{₹}2000\\]");
});

test("a stray '=' after \\Rightarrow is removed and bare words inside formulas get \\text{}", () => {
  const lines = polishPctExplanationLines(["\\[\\Rightarrow =54\\%\\]", "\\[\\Rightarrow boys=35\\%,\\ girls=20\\%\\]"], "en");
  assert.equal(lines[0], "\\[\\Rightarrow 54\\%\\]");
  assert.equal(lines[1], "\\[\\Rightarrow \\text{boys}=35\\%,\\ \\text{girls}=20\\%\\]");
});

test("a last line that only repeats the stated answer is dropped; a differently rounded one is kept", () => {
  const redundant = polishPctExplanationLines(["Therefore the percentage difference is 15%.", "\\[\\Rightarrow \\text{Difference}=15\\%\\]"], "en");
  assert.deepEqual(redundant, ["Therefore the percentage difference is 15%."]);
  const rounded = polishPctExplanationLines(["So the units after 2 periods is 722.5.", "\\[\\Rightarrow \\text{Final units}=722\\]"], "en");
  assert.equal(rounded.length, 2);
});

test("Hindi and Punjabi get native formula labels, names and place words", () => {
  const hi = polishPctExplanationLines(["\\[\\Rightarrow \\text{Final volume}=\\frac{10\\times100}{10}\\]", "\\[\\Rightarrow लड़के=100\\%-45\\%\\]"], "hi");
  assert.equal(hi[0], "\\[\\Rightarrow \\text{अंतिम मात्रा}=\\frac{10\\times100}{10}\\]");
  assert.equal(hi[1], "\\[\\Rightarrow \\text{लड़के}=100\\%-45\\%\\]");
  assert.equal(polishPctStem("Aman और Town A की तुलना करें।", "hi"), "अमन और नगर A की तुलना करें।");
  assert.equal(polishPctStem("Riya ਅਤੇ Route B", "pa"), "ਰੀਆ ਅਤੇ ਰੂਟ B");
});

test('"Find the remaining percentage for remaining" reads naturally in all three languages', () => {
  assert.equal(polishPctStem("25% on food. Find the remaining percentage for remaining.", "en"), "25% on food. Find the remaining percentage.");
  assert.equal(polishPctStem("शेष के लिए शेष प्रतिशत ज्ञात कीजिए।", "hi"), "शेष प्रतिशत ज्ञात कीजिए।");
});

test("live questions for every checkpoint: no Rs., no stray labels, no broken maths, answer still an option", async () => {
  const info = console.info; console.info = () => {};
  try {
    const cards = adapter.listPackages().filter((p) => /^PCT-00[1-7]$/.test(p.packageId));
    for (const card of cards) for (const cp of card.cpIds) for (const language of ["en", "hi", "pa"] as const) {
      const result: any = await adapter.generate({ packageId: card.packageId, canonicalProblemId: cp, count: 6, examProfile: "SSC_CGL_TIER_I", seed: `PCT-POLISH:${cp}`, language } as any);
      for (const q of result.questions) {
        const lines: string[] = q.packageExplanation?.lines ?? [];
        const all = [q.stem ?? q.text, ...lines].join("\n");
        assert.ok(!/Rs\./u.test(all), `${cp}/${language}: Rs. left`);
        assert.ok(!/\\Rightarrow\s*=/u.test(all), `${cp}/${language}: stray =`);
        assert.ok(!/(?<![\d.{}])\d{5,}(?!\d)/u.test((q.stem ?? q.text).replace(/\\text\{[^}]*\}/gu, "")), `${cp}/${language}: ungrouped stem number`);
        if (language !== "en") {
          assert.ok(!/[A-Za-z]{3,}/u.test((q.stem ?? q.text).replace(/\\[A-Za-z]+/gu, "")), `${cp}/${language}: Latin word in stem: ${q.stem}`);
          assert.ok(!/\\text\{[^}]*[A-Za-z]{2,}/u.test(lines.join("\n")), `${cp}/${language}: English formula label`);
        }
        assert.equal(q.options[q.correctIndex].replaceAll("$", ""), q.canonicalAnswer.display.replaceAll("$", ""));
      }
    }
  } finally { console.info = info; }
});

test("floating-point noise is rounded away", () => {
  assert.equal(polishPctStem("यदि 5560.000000000002 किलोग्राम पानी उड़ जाए, चीनी 75% हो जाती है।", "hi"), "यदि 5,560 किलोग्राम पानी उड़ जाए, चीनी 75% हो जाती है।".replace("5,560", "5560"));
  assert.equal(polishPctStem("66.66% sugar", "en"), "66.66% sugar");
});

test("Hindi and Punjabi stems use oblique plurals and feminine agreement", () => {
  assert.equal(polishPctStem("कुल 6000 लोग में से 35% पुरुष हैं। बच्चे की संख्या ज्ञात कीजिए।", "hi"), "कुल 6000 लोगों में से 35% पुरुष हैं। बच्चों की संख्या ज्ञात कीजिए।");
  assert.equal(polishPctStem("यदि 20% की वृद्धि के बाद जनसंख्या 9200 हो जाता है, तो नया जनसंख्या ज्ञात कीजिए।", "hi"), "यदि 20% की वृद्धि के बाद जनसंख्या 9200 हो जाती है, तो नई जनसंख्या ज्ञात कीजिए।");
  assert.equal(polishPctStem("एक छात्र का वेतन और छात्र की संख्या।", "hi"), "एक छात्र का वेतन और छात्रों की संख्या।");
  assert.equal(polishPctStem("ਜੇ ਆਮਦਨ ₹48,000 ਹੋ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਨਵਾਂ ਮਾਸਿਕ ਤਨਖ਼ਾਹ ਪਤਾ ਕਰੋ। ਲੜਕੇ ਦਾ ਪ੍ਰਤੀਸ਼ਤ।", "pa"), "ਜੇ ਆਮਦਨ ₹48,000 ਹੋ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਨਵੀਂ ਮਾਸਿਕ ਤਨਖ਼ਾਹ ਪਤਾ ਕਰੋ। ਲੜਕਿਆਂ ਦਾ ਪ੍ਰਤੀਸ਼ਤ।");
  assert.deepEqual(polishPctExplanationLines(["मूल जनसंख्या 8000 था।"], "hi"), ["मूल जनसंख्या 8000 थी।"]);
});

test("fixed English answer phrases and repeated label words are cleaned in Hindi and Punjabi", () => {
  assert.equal(polishPctOption("Cannot be determined", "hi"), "निर्धारित नहीं किया जा सकता");
  assert.equal(polishPctOption("Both are equal", "pa"), "ਦੋਵੇਂ ਬਰਾਬਰ ਹਨ");
  assert.equal(polishPctOption("None of these", "hi"), "इनमें से कोई नहीं");
  assert.equal(polishPctOption("Cannot be determined", "en"), "Cannot be determined");
  assert.equal(polishPctStem("यदि उत्पादन उत्पादन बैच का 30% 240 है", "hi"), "यदि उत्पादन बैच का 30% 240 है");
});
