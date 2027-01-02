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

test("every wrong form keeps the letters of the correct word", () => {
  // Drop haha, vowel and nasal signs, then treat letters learners confuse as the same.
  const pairs=["ਨਣ","ਬਭਵ","ਦਧ","ਗਘ","ਜਝਯ","ਡਢ","ਕਖ","ਤਥ","ਟਠ","ਚਛ","ਪਫ","ਰੜ","ਉਊ","ਇਈ","ਅਆ"];
  const shape=(s:string)=>[...s.normalize("NFD").replace(/੍?ਹ/gu,"").replace(/\p{M}/gu,"")]
    .map(c=>pairs.find(p=>p.includes(c))?.[0]??c).join("");
  const far=CP002_ACTIVE_AUTHORITIES.flatMap(t=>t.incorrect.filter(x=>shape(x)!==shape(t.correct)).map(x=>t.correct+"/"+x));
  assert.deepEqual(far,[]);
});
