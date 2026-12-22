import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import { hasPgkExtensionSeed } from '../artifacts/api-server/src/question-studio/pgk-extension-identity.ts';

// Exercise the review, prefetch and download gate without mounting React.
const source = readFileSync('artifacts/admin-app/src/features/question-studio/NativeLocaleReview.tsx', 'utf8');
const gate = source.slice(source.indexOf('function sourceLanguage('), source.indexOf('function nativeApprovalError('));
const verify = runInNewContext(stripTypeScriptTypes(gate.replaceAll('export function', 'function')) + '\nhasVerifiedNativeLocaleEngine');
const eligible = (payload, langs = ['en', 'hi', 'pa']) => verify({ payload }, langs);
function extension(key, cp) {
  const id = 'PGK-001-' + key;
  return { packageId: 'PGK-001', language: 'en', cpId: 'PGK-001-CP-' + cp,
    canonicalProblemId: id, questionId: id + '-EN', questionLanguageId: id + '-EN' };
}

test('saved GAP and matching questions can load translations without a QL or seed', () => {
  for (const q of [extension('GAP-298', '012'), extension('GAP-1337', '007'), extension('MTF-001', '004')]) {
    assert.ok(hasPgkExtensionSeed(q) && eligible(q));
    assert.ok(eligible({ ...q, selectedCpId: q.cpId }, ['en', 'pa']));
    assert.equal(eligible(q, ['en']), false);
    for (const change of [{ language: 'hi' }, { canonicalProblemId: q.questionId },
      { questionLanguageId: q.canonicalProblemId }, { cpId: undefined }, { selectedCpId: 'PGK-001-CP-002' }]) {
      const invalid = { ...q, ...change, seed: 'cannot-bypass-identity' };
      assert.equal(hasPgkExtensionSeed(invalid), false);
      assert.equal(eligible(invalid), false);
    }
  }
});

test('core Punjab GK still requires the matching source and QL', () => {
  for (const id of ['PGK-001-CP005-Q020', 'PGK-001-QL-175-R01']) {
    const q = { ...extension('GAP-298', '005'), questionId: id, questionLanguageId: id,
      canonicalProblemId: id, qlId: 'PGK-001-QL-031' };
    assert.ok(eligible(q));
    assert.equal(eligible({ ...q, qlId: undefined }), false);
  }
});
