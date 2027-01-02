import assert from "node:assert/strict";
import test from "node:test";
import {CP002_ACTIVE_AUTHORITIES} from "./CP002-authority-pool";
import {examMistakeWords} from "./CP002-exam-mistakes";

test("every exam-mistake row matches one active word", () => {
  const active=new Set(CP002_ACTIVE_AUTHORITIES.map(t=>t.correct));
  assert.equal(new Set(examMistakeWords).size,examMistakeWords.length);
  assert.deepEqual(examMistakeWords.filter(word=>!active.has(word)),[]);
});

test("mistakes nobody makes do not come back", () => {
  const wrong=new Map(CP002_ACTIVE_AUTHORITIES.map(t=>[t.correct,t.incorrect as readonly string[]]));
  for(const [word,odd] of [["ਪੜਤਾਲ","ਪੜਟਾਲ"],["ਨਿਚੋੜ","ਮਿਚੋੜ"],["ਭਾਰਤੀ","ਭਾਲਤੀ"]] as const)
    assert.ok(!wrong.get(word.normalize("NFC"))!.includes(odd.normalize("NFC")),word);
});
