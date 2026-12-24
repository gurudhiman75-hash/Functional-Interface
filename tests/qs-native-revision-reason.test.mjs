import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { runInNewContext } from 'node:vm';

const source = readFileSync('artifacts/admin-app/src/features/question-studio/NativeLocaleReview.tsx', 'utf8');
const start = source.indexOf('function revisionReason(');
const reasonFor = runInNewContext(stripTypeScriptTypes(source.slice(start, source.indexOf('function VariantCard('))) + '\nrevisionReason');

for (const [language, script] of [['hi', /\p{Script=Devanagari}/u], ['pa', /\p{Script=Gurmukhi}/u]]) {
  test(language + ' revisions start with a valid editable reason and preserve reviewer notes', () => {
    const reason = reasonFor(language, '');
    assert.match(reason, script);
    assert.ok(reason.trim().length >= 8 && reason.trim().length <= 2000);
    assert.equal(reasonFor(language, '   '), reason);
    assert.equal(reasonFor(language, 'Corrected the district name'), 'Corrected the district name');
  });
}
