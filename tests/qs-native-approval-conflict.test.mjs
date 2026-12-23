import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { runInNewContext } from 'node:vm';

const source = readFileSync('artifacts/admin-app/src/features/question-studio/NativeLocaleReview.tsx','utf8');
const actions = stripTypeScriptTypes(source.slice(source.indexOf('  async function refreshEditorial()'),
  source.indexOf('  const readyForHandoff')));
class AdminApiError extends Error {
  status = 409;
  code = 'NATIVE_APPROVE_REVISION_CHANGED';
}
const current = { itemId: 'item', version: 1, locales: [{ language: 'pa', revision: 3, status: 'draft' }] };

function panel(read, error = new AdminApiError()) {
  const calls = [];
  const state = {
    reportRead: () => {}, AdminApiError, item: { id: 'item', currentVersionNumber: 1, status: 'approved' },
    drafts: [{ language: 'pa', revision: 2, status: 'draft' }],
    snapshot: { variants: [{ language: 'pa', status: 'verified' }] },
    supportedLanguages: ['en','pa'], editorialReady: true, editingLanguage: null,
    reloadRequired: false, saving: false, nativeApprovalError: e => e.code,
    setDrafts: rows => { state.drafts = rows; },
    setSaving: value => { state.saving = value; },
    setReloadRequired: value => { state.reloadRequired = value; },
    setActionError: message => { state.message = message; },
    getQuestionStudioNativeEditorial: async () => { calls.push('read'); return read(); },
    approveQuestionStudioNativeLanguages: async (_, input) => {
      calls.push(input.revisions.pa);
      throw error;
    },
  };
  const render = () => runInNewContext('(()=>{' + actions +
    '\nreturn { approveRemainingLanguages, decide, reloadAfterConflict, allReadyForApproval };})()', state);
  return { state, calls, render };
}

test('409 reloads saved drafts without retrying approval and the next explicit click uses the new revision', async () => {
  const { state, calls, render } = panel(() => current);
  await render().approveRemainingLanguages();
  assert.deepEqual(calls, [2,'read']);
  assert.equal(state.drafts, current.locales);
  assert.match(state.message, /Review the updated/);
  await render().approveRemainingLanguages();
  assert.deepEqual(calls, [2,'read',3,'read']);
});

test('single language conflict ignores a different version and blocks approval until a successful read', async () => {
  let result = { ...current, version: 2 };
  const { state, calls, render } = panel(() => result);
  await assert.rejects(render().decide('pa','approved','Reviewed',2), AdminApiError);
  assert.equal(state.drafts[0].revision, 2);
  assert.equal(render().allReadyForApproval, false);
  result = current;
  await render().reloadAfterConflict();
  assert.equal(render().allReadyForApproval, true);
  assert.deepEqual(calls, [2,'read','read']);
});

test('approval respects active edits, quality blocks and already approved translations', async () => {
  const error = new AdminApiError();
  error.code = 'NATIVE_APPROVE_QUALITY_BLOCKED';
  const { state, calls, render } = panel(() => current, error);
  state.editingLanguage = 'pa';
  await render().approveRemainingLanguages();
  assert.deepEqual(calls, []);
  state.editingLanguage = null;
  await render().approveRemainingLanguages();
  assert.deepEqual(calls, [2]);
  assert.equal(state.message, error.code);
  state.drafts[0].status = 'approved';
  assert.equal(render().allReadyForApproval, false);
});
