import assert from 'node:assert/strict';
import test from 'node:test';
import { matchingLists } from '../artifacts/shared/matching-lists.ts';
import { generatePgkMatchFollowingReviewV1 } from '../artifacts/api-server/src/knowledge-v1/punjab-gk/localization-v1/pgk-match-following-extension-v1.ts';

for (const lang of ['en', 'hi', 'pa']) {
  test(lang + ' matching tables preserve both authored lists, including flattened saved questions', () => {
    const questions = generatePgkMatchFollowingReviewV1(lang);
    assert.equal(questions.length, 24);
    for (const q of questions) {
      for (const stem of [q.stem, q.stem.replace(/\s+/g, ' ')]) {
        const table = matchingLists(stem);
        assert.ok(table, q.questionId);
        assert.equal(table.instruction, q.stem.split('\n')[0]);
        assert.deepEqual(table.rows.map(row => row[0].text), q.listI);
        assert.deepEqual(table.rows.map(row => row[1].text), q.listII);
        assert.deepEqual(table.rows.map(row => row.map(cell => cell.label)),
          [['A','1'], ['B','2'], ['C','3'], ['D','4']]);
      }
    }
  });
}
test('ordinary questions and incomplete lists retain their original rendering', () => {
  const q = generatePgkMatchFollowingReviewV1('en')[0];
  for (const text of ['Which statement is true?', q.stem.replace('B. ', 'A. '),
    q.stem.replace('List II\n', ''), q.stem.split('4. ')[0], q.stem + '\n5. Extra']) {
    assert.equal(matchingLists(text), null);
  }
});
