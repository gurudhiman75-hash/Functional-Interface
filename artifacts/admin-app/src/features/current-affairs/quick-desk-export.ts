// Builds the daily or monthly brief once, then writes it as printable HTML
// (saved as PDF by the browser), Word, or JSON.
import type { Language, RangeDay, StoryText } from './quick-desk-api';
import { TAGS, tagIndex, tagLabel } from './quick-desk-tags';

export type Layout = 'compact' | 'detailed' | 'practice';
export type BriefOptions = { title: string; subtitle: string; accent: string; language: Language; layout: Layout; groupByTag?: boolean };
export type ExportStory = RangeDay['stories'][number] & { date: string };
export type Block = { kind: 'cover' | 'subtitle' | 'day' | 'group' | 'heading' | 'text' | 'label' | 'bullet' | 'source' | 'pagebreak'; text: string };

// Paired emphasis is for the student web cards; do not print literal markup in a brief.
const plainFactText = (fact: string) => fact.replace(/(?<![\\*])\*\*([^*\n]+)\*\*(?!\*)/g, "$1");

const LABELS: Record<Language, { news: string; background: string; why: string; facts: string; revision: string; question: string; practice: string; answers: string; source: string }> = {
  en: { news: 'Why in news', background: 'Background', why: 'Why it matters', facts: 'Key facts', revision: 'Revision note', question: 'Question', practice: 'Practice questions', answers: 'Answers', source: 'Source' },
  hi: { news: 'चर्चा में क्यों', background: 'पृष्ठभूमि', why: 'यह क्यों महत्वपूर्ण है', facts: 'मुख्य तथ्य', revision: 'पुनरावृत्ति नोट', question: 'प्रश्न', practice: 'अभ्यास प्रश्न', answers: 'उत्तर', source: 'स्रोत' },
  pa: { news: 'ਚਰਚਾ ਵਿੱਚ ਕਿਉਂ', background: 'ਪਿਛੋਕੜ', why: 'ਇਹ ਕਿਉਂ ਮਹੱਤਵਪੂਰਨ ਹੈ', facts: 'ਮੁੱਖ ਤੱਥ', revision: 'ਦੁਹਰਾਈ ਨੋਟ', question: 'ਪ੍ਰਸ਼ਨ', practice: 'ਅਭਿਆਸ ਪ੍ਰਸ਼ਨ', answers: 'ਉੱਤਰ', source: 'ਸਰੋਤ' },
};

export const textFor = (story: ExportStory, language: Language): StoryText | null =>
  language === 'en' ? story : story.translations[language]?.title ? story.translations[language]! : null;

export function buildBlocks(stories: ExportStory[], options: BriefOptions): Block[] {
  const label = LABELS[options.language];
  const blocks: Block[] = [{ kind: 'cover', text: options.title }, { kind: 'subtitle', text: options.subtitle }, { kind: 'pagebreak', text: '' }];
  const answers: string[] = [];
  // A day's questions are collected and printed after that day's stories.
  let dayQuestions: Block[] = [];
  const endDay = () => { if (dayQuestions.length) blocks.push({ kind: 'group', text: label.practice }, ...dayQuestions); dayQuestions = []; };
  let date = '';
  let group = '';
  let number = 0;
  let question = 0;
  // Within a day, stories are grouped by their first tag in the fixed order; untagged ones come last.
  const rank = (story: ExportStory) => { const index = tagIndex(story.categories?.[0]); return index < 0 ? TAGS.length : index; };
  const ordered = options.groupByTag ? [...stories].sort((a, b) => a.date.localeCompare(b.date) || rank(a) - rank(b)) : stories;
  for (const story of ordered) {
    const text = textFor(story, options.language);
    if (!text) continue;
    if (story.date !== date) {
      endDay();
      date = story.date;
      group = '';
      blocks.push({ kind: 'day', text: date });
    }
    if (options.groupByTag) {
      const name = rank(story) === TAGS.length ? (options.language === 'hi' ? 'अन्य' : options.language === 'pa' ? 'ਹੋਰ' : 'Other') : tagLabel(story.categories[0]!, options.language);
      if (name !== group) { group = name; blocks.push({ kind: 'group', text: name }); }
    }
    blocks.push({ kind: 'heading', text: `${++number}. ${text.title}` });
    if (text.note) {
      if (text.background) blocks.push({ kind: 'label', text: label.news });
      blocks.push({ kind: 'text', text: text.note });
    }
    if (options.layout !== 'compact') {
      if (text.keyFacts.length) blocks.push({ kind: 'label', text: label.facts }, ...text.keyFacts.map((fact): Block => ({ kind: 'bullet', text: plainFactText(fact) })));
      if (text.background) blocks.push({ kind: 'label', text: label.background }, { kind: 'text', text: text.background });
      if (text.why) blocks.push({ kind: 'label', text: label.why }, { kind: 'text', text: text.why });
      if (text.revision) blocks.push({ kind: 'label', text: label.revision }, { kind: 'text', text: text.revision });
    }
    if (options.layout === 'practice') {
      for (const mcq of text.mcqs) {
        dayQuestions.push({ kind: 'label', text: `${label.question} ${++question}` }, { kind: 'text', text: mcq.question },
          ...mcq.options.map((option, i): Block => ({ kind: 'text', text: `(${'ABCD'[i]}) ${option}` })));
        answers.push(`${question}. (${'ABCD'[mcq.answer]}) ${mcq.explanation}`.trim());
      }
    }
    if (story.url) blocks.push({ kind: 'source', text: `${label.source}: ${story.sourceName} — ${story.url}` });
  }
  endDay();
  if (answers.length) blocks.push({ kind: 'pagebreak', text: '' }, { kind: 'day', text: label.answers }, ...answers.map((text): Block => ({ kind: 'text', text })));
  return blocks;
}

const escapeXml = (value: string) => value
  // Control characters are not allowed in XML.
  .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const safeAccent = (value: string) => (/^#[0-9a-f]{6}$/i.test(value) ? value : '#0f766e');

export function briefHtml(blocks: Block[], options: BriefOptions) {
  const tags: Record<Block['kind'], string> = { cover: 'h1', subtitle: 'p', day: 'h2', group: 'h3', heading: 'h4', text: 'p', label: 'h5', bullet: 'li', source: 'p', pagebreak: 'div' };
  const body = blocks.map((block) => `<${tags[block.kind]} class="${block.kind}">${escapeXml(block.text)}</${tags[block.kind]}>`).join('\n');
  const accent = safeAccent(options.accent);
  return `<!doctype html><html lang="${options.language}"><head><meta charset="utf-8"><title>${escapeXml(options.title)}</title><style>
@page{margin:18mm}body{font-family:system-ui,"Noto Sans","Noto Sans Devanagari","Noto Sans Gurmukhi","Nirmala UI",sans-serif;color:#17202a;line-height:1.55;font-size:11pt}
.cover{margin:70mm 0 4mm;padding-left:6mm;border-left:3mm solid ${accent};font-size:30pt;line-height:1.2}.subtitle{padding-left:9mm;font-size:13pt;color:#52606d}
.pagebreak{break-after:page}.day{color:${accent};border-bottom:1px solid ${accent};font-size:15pt}.heading{font-size:12.5pt;margin:14px 0 4px;break-after:avoid}
.group{color:#17202a;font-size:12.5pt;margin:16px 0 2px;border-left:3px solid ${accent};padding-left:8px;break-after:avoid}.label{color:${accent};font-size:10pt;margin:8px 0 2px;break-after:avoid}.bullet{margin-left:18px}p{margin:3px 0}.source{font-size:8.5pt;color:#6b7280;overflow-wrap:anywhere}
</style></head><body>
${body}
</body></html>`;
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (data: Uint8Array) => {
  let crc = 0xffffffff;
  for (const byte of data) crc = CRC_TABLE[(crc ^ byte) & 255]! ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
};

/** An uncompressed ZIP archive, which is all a .docx container needs. */
function zip(files: [string, string][]): Uint8Array {
  const encoder = new TextEncoder();
  const body: Uint8Array[] = [];
  const directory: Uint8Array[] = [];
  let offset = 0;
  for (const [name, content] of files) {
    const nameBytes = encoder.encode(name);
    const data = encoder.encode(content);
    const crc = crc32(data);
    const local = new Uint8Array(30 + nameBytes.length);
    const l = new DataView(local.buffer);
    l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint16(6, 0x0800, true); l.setUint16(12, 0x21, true);
    l.setUint32(14, crc, true); l.setUint32(18, data.length, true); l.setUint32(22, data.length, true); l.setUint16(26, nameBytes.length, true);
    local.set(nameBytes, 30);
    const central = new Uint8Array(46 + nameBytes.length);
    const c = new DataView(central.buffer);
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(14, 0x21, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nameBytes.length, true);
    c.setUint32(42, offset, true);
    central.set(nameBytes, 46);
    body.push(local, data);
    directory.push(central);
    offset += local.length + data.length;
  }
  const size = directory.reduce((sum, entry) => sum + entry.length, 0);
  const end = new Uint8Array(22);
  const e = new DataView(end.buffer);
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
  e.setUint32(12, size, true); e.setUint32(16, offset, true);
  const parts = [...body, ...directory, end];
  const result = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  parts.reduce((position, part) => { result.set(part, position); return position + part.length; }, 0);
  return result;
}

export function briefDocx(blocks: Block[], options: BriefOptions): Uint8Array {
  const accent = safeAccent(options.accent).slice(1);
  // id, name, half-point size, colour, bold, space before
  const styles: [Block['kind'], string, number, string, boolean, number][] = [
    ['cover', 'Title', 56, accent, true, 3600], ['subtitle', 'Subtitle', 26, '52606D', false, 120],
    ['day', 'heading 1', 30, accent, true, 240], ['group', 'Group', 26, accent, true, 220], ['heading', 'heading 2', 25, '17202A', true, 200],
    ['text', 'Body Text', 22, '17202A', false, 40], ['label', 'heading 3', 20, accent, true, 100],
    ['bullet', 'List Bullet', 22, '17202A', false, 20], ['source', 'Source', 16, '6B7280', false, 60],
  ];
  const font = '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Nirmala UI"/>';
  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${styles.map(([id, name, size, color, bold, before]) =>
    `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:pPr><w:spacing w:before="${before}" w:after="60"/>${id === 'bullet' ? '<w:ind w:left="567" w:hanging="283"/>' : ''}</w:pPr><w:rPr>${font}${bold ? '<w:b/><w:bCs/>' : ''}<w:color w:val="${color}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/></w:rPr></w:style>`).join('')}</w:styles>`;
  const paragraphs = blocks.map((block) => block.kind === 'pagebreak'
    ? '<w:p><w:r><w:br w:type="page"/></w:r></w:p>'
    : `<w:p><w:pPr><w:pStyle w:val="${block.kind}"/></w:pPr><w:r><w:t xml:space="preserve">${block.kind === 'bullet' ? '• ' : ''}${escapeXml(block.text)}</w:t></w:r></w:p>`).join('');
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paragraphs}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  return zip([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>'],
    ['_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="word/document.xml"/></Relationships>`],
    ['word/_rels/document.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${rel}/styles" Target="styles.xml"/></Relationships>`],
    ['word/styles.xml', stylesXml],
    ['word/document.xml', documentXml],
  ]);
}

export const briefJson = (stories: ExportStory[], options: BriefOptions) =>
  JSON.stringify({ title: options.title, subtitle: options.subtitle, stories }, null, 2);
