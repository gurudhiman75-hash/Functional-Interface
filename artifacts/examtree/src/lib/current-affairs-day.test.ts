import assert from 'node:assert/strict';

import { parseDay, parseQuiz, quickDay } from './current-affairs-day';

assert.deepEqual(quickDay('CA-QUICK-20261203'), { date: '2026-12-03', quiz: false });
assert.deepEqual(quickDay('CA-QUICK-20261203-HI-QUIZ'), { date: '2026-12-03', quiz: true });
assert.equal(quickDay('CA-OTHER-1'), null);

const plain = `## 1. RBI releases report

The RBI released the report for 2025-26.

**Key facts**

- Covers April 2025 to March 2026
- Issued under Press Release 2026-2027/1626

**Topics:** [Economy & Banking](topic:economy_banking) · [National](topic:national)

**Study tags:** Banking Awareness

[Source: RBI](https://www.rbi.org.in/x)

---

## 2. Structured story

**Why in news:** Something happened.

**Key facts**

- One fact

**Background:** Earlier context.

**Why it matters:** Exam relevance.

> **Revision note:** Remember this.`;
const days = parseDay(plain);
assert.equal(days.length, 2);
assert.equal(days[0]!.title, 'RBI releases report');
assert.equal(days[0]!.summary, 'The RBI released the report for 2025-26.');
assert.deepEqual(days[0]!.points, ['Covers April 2025 to March 2026', 'Issued under Press Release 2026-2027/1626']);
assert.deepEqual(days[0]!.topics, ['economy_banking', 'national']);
assert.equal(days[0]!.topicLabels.national, 'National');
assert.deepEqual(days[0]!.source, { name: 'RBI', url: 'https://www.rbi.org.in/x' });
assert.equal(days[0]!.more.length, 0);
assert.equal(days[1]!.summary, 'Something happened.');
assert.deepEqual(days[1]!.more.map((item) => item.label), ['Background', 'Why it matters', 'Revision note']);
assert.equal(days[1]!.more[2]!.text, 'Remember this.');

const old = `## 1. Old article

Summary text.

**Key facts**

- A fact

**Practice questions 1.** Which one?

- (A) a
- (B) b
- (C) c
- (D) d

**Answer:** (B) because`;
const oldDay = parseDay(old);
assert.deepEqual(oldDay[0]!.points, ['A fact'], 'inline questions of older articles are left out');
assert.equal(oldDay[0]!.more.length, 0);

const hindi = parseDay('## 1. शीर्षक\n\nसार।\n\n**मुख्य तथ्य**\n\n- तथ्य\n\n**विषय टैग:** बैंकिंग');
assert.equal(hindi[0]!.summary, 'सार।');
assert.equal(hindi[0]!.more.length, 0);

const quiz = parseQuiz(`**1.** Which period?

- (A) 2024
- (B) 2025
- (C) 2026
- (D) 2027

**Answer:** (B) The report says so.

*RBI releases report*

---

**2.** Second?

- (A) a
- (B) b
- (C) c
- (D) d

**Answer:** (D) Because.

*Other story*`);
assert.equal(quiz.length, 2);
assert.deepEqual(quiz[0], { number: 1, question: 'Which period?', options: ['2024', '2025', '2026', '2027'], answer: 1, explanation: 'The report says so.', from: 'RBI releases report' });
assert.equal(quiz[1]!.answer, 3);
assert.deepEqual(parseQuiz(''), []);
const pictured = parseDay(`## 1. With a picture

![The new bridge](https://res.cloudinary.com/x/a%20b.jpg "Photo: PIB")

Summary text.

---

## 2. No credit

![](https://example.org/b.png)

Another summary.`);
assert.deepEqual(pictured[0]!.image, { url: 'https://res.cloudinary.com/x/a%20b.jpg', caption: 'The new bridge', credit: 'Photo: PIB' });
assert.equal(pictured[0]!.summary, 'Summary text.');
assert.deepEqual(pictured[1]!.image, { url: 'https://example.org/b.png', caption: '', credit: '' });
assert.equal(parseDay('## 1. Plain\n\nText.')[0]!.image, null);
console.log('current affairs day parsing: ok');

const boxed = parseDay(`## 1. RBI cuts rate

> **Quick facts:** Reserve Bank of India
> Headquarters: Mumbai
> Governor: Someone Name

**Why in news:** The RBI cut the rate.

**Key facts**

- Repo at 5.25%
`);
assert.deepEqual(boxed[0]!.profile, { name: 'Reserve Bank of India', rows: [{ label: 'Headquarters', value: 'Mumbai' }, { label: 'Governor', value: 'Someone Name' }] });
assert.equal(boxed[0]!.summary, 'The RBI cut the rate.');
assert.deepEqual(boxed[0]!.points, ['Repo at 5.25%']);
assert.equal(parseDay('## 1. X\n\n> **Quick facts:** भारत\n> राजधानी: नई दिल्ली')[0]!.profile!.rows[0]!.value, 'नई दिल्ली');
