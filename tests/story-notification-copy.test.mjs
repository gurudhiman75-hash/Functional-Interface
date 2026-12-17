import assert from "node:assert/strict";
import test from "node:test";
import { emptyAlert, renderText, storyMessage } from "../artifacts/api-server/src/shared/notification-copy.ts";

test("missing names leave readable copy", () => {
  for (const name of ["", "Student", "user", "admin@example.org"]) {
    assert.equal(renderText("{firstName}, which state announced it?", name), "which state announced it?");
    assert.equal(renderText("Read today’s story, {firstName}!", name), "Read today’s story!");
  }
  assert.equal(renderText("{firstName}, ਅੱਜ ਦੀ ਖ਼ਬਰ ਪੜ੍ਹੋ।", "ਗੁਰੂ ਸਿੰਘ"), "ਗੁਰੂ, ਅੱਜ ਦੀ ਖ਼ਬਰ ਪੜ੍ਹੋ।");
});

test("copy and story link follow the same language for each device", () => {
  const alert = emptyAlert("2026-12-17");
  alert.links = { en:"/en/story", hi:"/hi/story", pa:"/pa/story" };
  for (const lang of ["en","hi","pa"]) {
    alert.copy[lang] = {title:"{firstName}, " + lang, body:"Open " + lang};
  }
  for (const [locale,lang] of [["hi-IN","hi"],["pa_IN","pa"],["en","en"],["fr","en"]]) {
    assert.deepEqual(storyMessage(alert,locale,"Guru Dhiman"), {
      title:"Guru, " + lang, body:"Open " + lang, destinationType:"url", destinationValue:alert.links[lang],
    });
  }
});
