import assert from "node:assert/strict";
import { polishTsdExplanationLines as p } from "./tsd-explanation-polish";

assert.deepEqual(
  p(["📌 Main Rule: Use time.", "A = 5 km.", "Answer: 5.", "Count meetings.", "Answer: 5."], "en", "5"),
  ["Use time.", "A = 5 km.", "Count meetings.", "Answer: 5."],
);
assert.deepEqual(p(["Relative speed = 48 + 36 = 84 km/h.", "84 km/h"], "en", "84 km/h"), ["Relative speed = 48 + 36 = 84 km/h."]);
assert.deepEqual(p(["समय: t = 2.5, 7.5 h.", "PQ = 90×2 = 180 km."], "hi", "180 km"), ["समय: t = 2.5, 7.5 घंटे।", "PQ = 90×2 = 180 km।"]);
assert.deepEqual(p(["ਕਦਮ।"], "pa", "7 km"), ["ਕਦਮ।", "ਉੱਤਰ: 7 km।"]);
console.log("tsd-explanation-polish ok");
