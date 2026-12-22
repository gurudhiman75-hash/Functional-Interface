import type { KnowledgeV1Difficulty } from "../types";
import { PGK_001_CP011_FACT_IDS, PGK_001_CP011_SOURCE_IDS } from "./pgk-001-cp011-facts";

export type Pgk001Cp011ReviewQuestion = Readonly<{
  questionId: string;
  qlId: string;
  qlName: string;
  difficulty: KnowledgeV1Difficulty;
  stem: string;
  options: readonly string[];
  correctIndex: number;
  canonicalAnswer: string;
  explanation: string;
  factIds: readonly string[];
  sourceIds: readonly string[];
  reviewOnly: true;
  runtimeRegistered: false;
}>;

export const PGK_001_CP011_QL_NAMES = Object.freeze({
  "PGK-001-QL-070": "Ghaznavids and Ghurids in Punjab",
  "PGK-001-QL-071": "Lahore and the Delhi Sultanate",
  "PGK-001-QL-072": "Lodi-Babur transition",
  "PGK-001-QL-073": "Akbar and Mughal Lahore",
  "PGK-001-QL-074": "Mughal monuments and Lahore",
  "PGK-001-QL-075": "Medieval use of the name Punjab",
  "PGK-001-QL-076": "Medieval Punjab chronology and synthesis",
} as const);

type Row = readonly [KnowledgeV1Difficulty, string, readonly string[], string, string, readonly string[], readonly string[]];
const S = PGK_001_CP011_SOURCE_IDS;
const rows: readonly Row[] = [
  ["Easy", "Which city became a major Ghaznavid centre in Punjab?", ["Lahore", "Delhi", "Agra", "Jaipur"], "Lahore", "Lahore became a major centre of Ghaznavid power in Punjab after the decline of the Hindu Shahis.", ["ghaznavid-punjab-lahore"], [S.psebClass11Turks, S.lbsnaaMedievalIndia]],
  ["Easy", "Who captured Lahore in 1186 and ended Ghaznavid rule there?", ["Muhammad Ghori", "Qutb-ud-din Aibak", "Mahmud of Ghazni", "Babur"], "Muhammad Ghori", "Muhammad Ghori captured Lahore in 1186. His defeat of Khusrau Malik ended Ghaznavid rule there.", ["ghori-captured-lahore-1186"], [S.psebClass11Turks, S.lbsnaaMedievalIndia]],
  ["Easy", "Who was the last Ghaznavid ruler of Lahore?", ["Khusrau Malik", "Ibrahim Lodi", "Bahlul Lodi", "Balban"], "Khusrau Malik", "Khusrau Malik was the last Ghaznavid ruler at Lahore before its capture by Muhammad Ghori.", ["ghori-captured-lahore-1186"], [S.lbsnaaMedievalIndia]],
  ["Medium", "The capture of Lahore in 1186 marked the end of which dynasty's rule there?", ["Ghaznavid dynasty", "Lodi dynasty", "Mughal dynasty", "Khalji dynasty"], "Ghaznavid dynasty", "Muhammad Ghori's capture of Lahore in 1186 ended Ghaznavid rule in the city.", ["ghori-captured-lahore-1186"], [S.lbsnaaMedievalIndia]],
  ["Medium", "Which ruler-event pair is correctly matched?", ["Muhammad Ghori — Capture of Lahore in 1186", "Babur — Capture of Lahore in 1186", "Khusrau Malik — Foundation of the Lodi dynasty", "Aibak — First Battle of Panipat"], "Muhammad Ghori — Capture of Lahore in 1186", "Khusrau Malik was the last Ghaznavid ruler at Lahore. Muhammad Ghori took the city from him in 1186.", ["ghori-captured-lahore-1186"], [S.lbsnaaMedievalIndia]],
  ["Hard", "Which sequence is chronologically correct?", ["Ghaznavid Lahore → Muhammad Ghori captures Lahore → Aibak establishes independent rule", "Aibak establishes independent rule → Ghaznavid Lahore → Muhammad Ghori captures Lahore", "Muhammad Ghori captures Lahore → Ghaznavid Lahore → Babur", "Babur → Ghaznavid Lahore → Muhammad Ghori"], "Ghaznavid Lahore → Muhammad Ghori captures Lahore → Aibak establishes independent rule", "Ghaznavid power in Lahore preceded Muhammad Ghori's conquest in 1186; Aibak established independent rule in 1206.", ["ghaznavid-punjab-lahore", "ghori-captured-lahore-1186", "aibak-lahore-1206-1210"], [S.psebClass11Turks, S.lbsnaaMedievalIndia]],

  ["Easy", "Who established independent rule in 1206 after the death of Muhammad Ghori?", ["Qutb-ud-din Aibak", "Iltutmish", "Balban", "Alauddin Khalji"], "Qutb-ud-din Aibak", "After Muhammad Ghori died in 1206, Qutb-ud-din Aibak began to rule independently. This marks the start of the Delhi Sultanate.", ["aibak-lahore-1206-1210"], [S.psebClass11Turks]],
  ["Easy", "Qutb-ud-din Aibak died in which city?", ["Lahore", "Delhi", "Agra", "Multan"], "Lahore", "Aibak began ruling independently in 1206 and died in Lahore in 1210. The two dates are four years apart.", ["aibak-lahore-1206-1210"], [S.psebClass11Turks]],
  ["Easy", "While playing which sport did Qutb-ud-din Aibak suffer a fatal accident?", ["Chaugan (polo)", "Wrestling", "Archery", "Hunting with falcons"], "Chaugan (polo)", "Aibak died from injuries suffered in a chaugan, or polo, accident at Lahore.", ["aibak-lahore-1206-1210"], [S.psebClass11Turks]],
  ["Easy", "In which year did the Mongols sack Lahore?", ["1241", "1186", "1398", "1526"], "1241", "The Mongols sacked Lahore in 1241. Ghori's capture of the same city was an earlier event, in 1186.", ["mongol-sack-lahore-1241"], [S.psebClass11Turks, S.igncaLahore]],
  ["Medium", "Which event occurred first?", ["Aibak's death at Lahore", "Mongol sack of Lahore", "First Battle of Panipat", "Akbar's court at Lahore"], "Aibak's death at Lahore", "Aibak died in 1210; the Mongol sack came in 1241, Panipat in 1526 and Akbar's Lahore court began in 1584.", ["aibak-lahore-1206-1210", "mongol-sack-lahore-1241", "first-panipat-1526", "akbar-lahore-1584-1598"], [S.psebClass11Turks, S.psebClass12Mughals]],
  ["Hard", "Consider the following statements:\nI. Aibak established independent rule in 1192.\nII. Aibak died at Lahore in 1210.\nIII. Lahore was sacked by Mongols in 1241.\nWhich of the statements given above are correct?", ["I and II only", "I and III only", "I, II and III", "II and III only"], "II and III only", "Aibak began ruling independently in 1206 after Muhammad Ghori died. Aibak died at Lahore in 1210, and the Mongols sacked the city in 1241.", ["aibak-lahore-1206-1210", "mongol-sack-lahore-1241"], [S.psebClass11Turks, S.igncaLahore]],

  ["Easy", "Who founded the Lodi dynasty?", ["Bahlul Lodi", "Ibrahim Lodi", "Daulat Khan Lodi", "Sikandar Lodi"], "Bahlul Lodi", "Bahlul Lodi founded the dynasty. Ibrahim Lodi was its last ruler and lost to Babur at Panipat.", ["bahlul-lodi-founder"], [S.psebClass12Mughals]],
  ["Easy", "Who was defeated by Babur at the First Battle of Panipat?", ["Ibrahim Lodi", "Bahlul Lodi", "Daulat Khan Lodi", "Sher Shah Suri"], "Ibrahim Lodi", "Babur defeated Ibrahim Lodi at Panipat in 1526. That victory ended Lodi rule and marked the beginning of Mughal rule in northern India.", ["ibrahim-lodi-panipat-1526", "first-panipat-1526"], [S.psebClass12Mughals]],
  ["Easy", "In which year was the First Battle of Panipat fought?", ["1526", "1498", "1556", "1605"], "1526", "The First Battle of Panipat was fought in 1526 and established Babur's rule in north India.", ["first-panipat-1526"], [S.psebClass12Mughals]],
  ["Medium", "Daulat Khan Lodi held which position during the final years of Lodi rule?", ["Governor of Punjab", "Governor of Bengal", "Ruler of Mewar", "Governor of Gujarat"], "Governor of Punjab", "Daulat Khan Lodi was the governor of Punjab during the final Lodi phase.", ["daulat-khan-lodi-punjab"], [S.psebClass12Mughals]],
  ["Medium", "Which city did Babur capture during his campaigns before the First Battle of Panipat?", ["Lahore", "Jaipur", "Ujjain", "Patna"], "Lahore", "Babur took Lahore before he defeated Ibrahim Lodi at Panipat. The capture of Lahore was part of his advance through Punjab.", ["babur-lahore-before-panipat"], [S.psebClass12Mughals, S.lahoreGovHistory]],
  ["Hard", "Which sequence is correct?", ["Daulat Khan Lodi governs Punjab → Babur captures Lahore → Babur defeats Ibrahim Lodi", "Babur defeats Ibrahim Lodi → Daulat Khan governs Punjab → Babur captures Lahore", "Babur captures Lahore → Bahlul Lodi founds the dynasty → Panipat", "Panipat → Babur captures Lahore → Lodi dynasty begins"], "Daulat Khan Lodi governs Punjab → Babur captures Lahore → Babur defeats Ibrahim Lodi", "Daulat Khan Lodi governed Punjab in the late Lodi period; Babur captured Lahore before defeating Ibrahim Lodi at Panipat in 1526.", ["daulat-khan-lodi-punjab", "babur-lahore-before-panipat", "first-panipat-1526"], [S.psebClass12Mughals, S.lahoreGovHistory]],

  ["Easy", "Which Mughal emperor held his court at Lahore from 1584 to 1598?", ["Akbar", "Babur", "Jahangir", "Aurangzeb"], "Akbar", "Akbar held court at Lahore from 1584 to 1598. During this period the city served as a centre of imperial government.", ["akbar-lahore-1584-1598"], [S.lahoreGovHistory, S.igncaLahore]],
  ["Medium", "For about how long did Akbar hold his court at Lahore?", ["Fourteen years", "Four years", "Twenty-five years", "Forty years"], "Fourteen years", "Subtract the starting year from the ending year. From 1584 to 1598, Akbar's court was at Lahore for about 14 years.", ["akbar-lahore-1584-1598"], [S.lahoreGovHistory]],
  ["Medium", "Which fort was strengthened and rebuilt on a large scale under Akbar at Lahore?", ["Lahore Fort", "Gobindgarh Fort", "Qila Mubarak Bathinda", "Phillaur Fort"], "Lahore Fort", "Akbar strengthened Lahore Fort and the city's defences while his court was based there.", ["akbar-lahore-1584-1598"], [S.lahoreGovHistory, S.igncaLahore]],
  ["Medium", "Which major trading city of sixteenth-century Punjab also served as the seat of Akbar's court?", ["Lahore", "Amritsar", "Jalandhar", "Bathinda"], "Lahore", "Lahore was a major trading centre in sixteenth-century Punjab. Akbar also held his imperial court there.", ["lahore-sixteenth-century-centre"], [S.psebClass12Mughals]],
  ["Medium", "Which city was a major Islamic education centre of Punjab in the sixteenth century?", ["Lahore", "Patiala", "Amritsar", "Bathinda"], "Lahore", "In sixteenth-century Punjab, Lahore drew students of Islamic learning as well as merchants and members of the imperial court.", ["lahore-sixteenth-century-centre"], [S.psebClass12Mughals]],
  ["Hard", "Consider the following statements about Lahore under Akbar:\nI. Akbar held his court there from 1584 to 1598.\nII. Lahore Fort was strengthened during his stay.\nIII. Lahore was a major trade centre.\nWhich of the statements given above are correct?", ["I only", "I and II only", "II and III only", "I, II and III"], "I, II and III", "Akbar held court at Lahore from 1584 to 1598 and strengthened its fort. Trade also flourished there, so the city had political, military and commercial importance.", ["akbar-lahore-1584-1598", "lahore-sixteenth-century-centre"], [S.lahoreGovHistory, S.psebClass12Mughals]],

  ["Easy", "Where is Emperor Jahangir buried?", ["Shahdara, Lahore", "Agra Fort", "Fatehpur Sikri", "Delhi Ridge"], "Shahdara, Lahore", "Jahangir's tomb stands at Shahdara near Lahore. Nur Jahan's tomb is also in Shahdara, which helps place both monuments.", ["jahangir-tomb-shahdara"], [S.lahoreGovHistory]],
  ["Easy", "Where is the tomb of Nur Jahan?", ["Shahdara, Lahore", "Amritsar", "Sirhind", "Multan Fort"], "Shahdara, Lahore", "Nur Jahan was buried at Shahdara near Lahore. Jahangir's tomb is in the same area.", ["nur-jahan-tomb-shahdara"], [S.lahoreGovHistory]],
  ["Easy", "During whose reign were the Shalimar Gardens in Lahore built?", ["Shah Jahan", "Babur", "Humayun", "Bahlul Lodi"], "Shah Jahan", "Shah Jahan had the Shalimar Gardens laid out at Lahore. The city's Badshahi Mosque belongs to the later reign of Aurangzeb.", ["shalimar-gardens-shah-jahan"], [S.lahoreGovHistory]],
  ["Easy", "During whose reign was the Badshahi Mosque in Lahore built?", ["Aurangzeb", "Akbar", "Babur", "Ibrahim Lodi"], "Aurangzeb", "Aurangzeb commissioned the Badshahi Mosque at Lahore. Shah Jahan's contribution to the city included the Shalimar Gardens.", ["badshahi-mosque-aurangzeb"], [S.lahoreGovHistory]],
  ["Medium", "Which monument-ruler pair is correctly matched?", ["Shalimar Gardens, Lahore — Shah Jahan", "Badshahi Mosque — Babur", "Jahangir's tomb — Aurangzeb", "Nur Jahan's tomb — Bahlul Lodi"], "Shalimar Gardens, Lahore — Shah Jahan", "Lahore's Shalimar Gardens date to Shah Jahan's reign. His successor Aurangzeb later commissioned the Badshahi Mosque.", ["shalimar-gardens-shah-jahan"], [S.lahoreGovHistory]],
  ["Hard", "Which sequence follows the Mughal rulers in correct order?", ["Akbar → Jahangir → Shah Jahan → Aurangzeb", "Jahangir → Akbar → Aurangzeb → Shah Jahan", "Shah Jahan → Akbar → Jahangir → Aurangzeb", "Aurangzeb → Shah Jahan → Akbar → Jahangir"], "Akbar → Jahangir → Shah Jahan → Aurangzeb", "Jahangir succeeded Akbar and was followed by Shah Jahan. Aurangzeb came after Shah Jahan, placing him last among these four rulers.", ["akbar-lahore-1584-1598", "jahangir-tomb-shahdara", "shalimar-gardens-shah-jahan", "badshahi-mosque-aurangzeb"], [S.lahoreGovHistory]],

  ["Easy", "Which traveller's writings contain an early documented use of the word Punjab?", ["Ibn Battuta", "Megasthenes", "Fa-Hien", "Al-Biruni"], "Ibn Battuta", "The word Punjab appears in the writings of Ibn Battuta, who visited the region in the fourteenth century.", ["ibn-battuta-punjab-term"], [S.govtPunjabHistory]],
  ["Easy", "Ibn Battuta visited the Punjab region in which century?", ["14th century", "10th century", "16th century", "18th century"], "14th century", "Ibn Battuta travelled through the region in the fourteenth century, well before the sixteenth-century reign of Akbar.", ["ibn-battuta-punjab-term"], [S.govtPunjabHistory]],
  ["Medium", "Which work dated 1580 contains the name Punjab?", ["Tarikh-e-Sher Shah Suri", "Arthashastra", "Rajatarangini", "Indica"], "Tarikh-e-Sher Shah Suri", "The name Punjab appears in the Tarikh-e-Sher Shah Suri, dated to 1580. That places this written reference in the sixteenth century.", ["tarikh-sher-shah-punjab-term"], [S.govtPunjabHistory]],
  ["Medium", "Who wrote the Ain-i-Akbari?", ["Abul Fazl", "Badauni", "Ibn Battuta", "Amir Khusrau"], "Abul Fazl", "Abul Fazl wrote the Ain-i-Akbari. It describes how Akbar's empire was organised and administered.", ["ain-akbari-punjab-term"], [S.govtPunjabHistory]],
  ["Medium", "Which work uses Punjab while describing the Lahore and Multan region?", ["Ain-i-Akbari", "Indica", "Milindapanha", "Baburnama only"], "Ain-i-Akbari", "Ain-i-Akbari uses Punjab in describing territory connected with the Lahore and Multan provinces.", ["ain-akbari-punjab-term"], [S.govtPunjabHistory]],
  ["Hard", "Which sequence correctly orders these documentary references?", ["Ibn Battuta → Tarikh-e-Sher Shah Suri → Ain-i-Akbari", "Ain-i-Akbari → Ibn Battuta → Tarikh-e-Sher Shah Suri", "Tarikh-e-Sher Shah Suri → Ibn Battuta → Ain-i-Akbari", "Ain-i-Akbari → Tarikh-e-Sher Shah Suri → Ibn Battuta"], "Ibn Battuta → Tarikh-e-Sher Shah Suri → Ain-i-Akbari", "Ibn Battuta's account belongs to the fourteenth century. Both the Tarikh-e-Sher Shah Suri and the Ain-i-Akbari belong to the sixteenth, about two centuries later.", ["ibn-battuta-punjab-term", "tarikh-sher-shah-punjab-term", "ain-akbari-punjab-term"], [S.govtPunjabHistory]],

  ["Hard", "Which sequence places these events from the Ghurid conquest to Mughal rule in chronological order?", ["Ghori takes Lahore → Aibak begins independent rule → Mongols sack Lahore → First Battle of Panipat → Akbar holds court at Lahore", "Ghori takes Lahore → Mongols sack Lahore → Aibak begins independent rule → First Battle of Panipat → Akbar holds court at Lahore", "Aibak begins independent rule → Ghori takes Lahore → Mongols sack Lahore → First Battle of Panipat → Akbar holds court at Lahore", "Ghori takes Lahore → Aibak begins independent rule → First Battle of Panipat → Mongols sack Lahore → Akbar holds court at Lahore"], "Ghori takes Lahore → Aibak begins independent rule → Mongols sack Lahore → First Battle of Panipat → Akbar holds court at Lahore", "Ghori took Lahore in 1186, Aibak began independent rule in 1206 and the Mongols sacked Lahore in 1241. Babur won at Panipat in 1526, before Akbar moved his court to Lahore in 1584.", ["ghori-captured-lahore-1186", "aibak-lahore-1206-1210", "mongol-sack-lahore-1241", "first-panipat-1526", "akbar-lahore-1584-1598"], [S.psebClass11Turks, S.psebClass12Mughals, S.lahoreGovHistory]],
  ["Hard", "Which set correctly matches each historical figure to his role or achievement?", ["Khusrau Malik — last Ghaznavid at Lahore; Daulat Khan Lodi — governor of Punjab; Babur — victor at Panipat", "Khusrau Malik — governor of Punjab; Daulat Khan Lodi — last Ghaznavid at Lahore; Babur — victor at Panipat", "Khusrau Malik — victor at Panipat; Daulat Khan Lodi — governor of Punjab; Babur — last Ghaznavid at Lahore", "Khusrau Malik — governor of Punjab; Daulat Khan Lodi — victor at Panipat; Babur — last Ghaznavid at Lahore"], "Khusrau Malik — last Ghaznavid at Lahore; Daulat Khan Lodi — governor of Punjab; Babur — victor at Panipat", "Khusrau Malik was the last Ghaznavid ruler at Lahore. Daulat Khan Lodi governed Punjab, while Babur won the First Battle of Panipat.", ["ghori-captured-lahore-1186", "daulat-khan-lodi-punjab", "first-panipat-1526"], [S.lbsnaaMedievalIndia, S.psebClass12Mughals]],
  ["Hard", "Consider the following statements:\nI. Lahore was sacked by Mongols in 1241.\nII. Babur defeated Ibrahim Lodi in 1526.\nIII. Shah Jahan held his court at Lahore from 1584 to 1598.\nWhich of the statements given above are correct?", ["I, II and III", "I and III only", "II and III only", "I and II only"], "I and II only", "The Mongols sacked Lahore in 1241 and Babur defeated Ibrahim Lodi in 1526. Akbar held court at Lahore in the late sixteenth century, whereas Shah Jahan ruled later.", ["mongol-sack-lahore-1241", "first-panipat-1526", "akbar-lahore-1584-1598"], [S.igncaLahore, S.psebClass12Mughals, S.lahoreGovHistory]],
  ["Hard", "Which ruler-place relation is incorrectly matched?", ["Shah Jahan — Badshahi Mosque", "Akbar — Lahore Fort", "Jahangir — tomb at Shahdara", "Aurangzeb — Badshahi Mosque"], "Shah Jahan — Badshahi Mosque", "The Badshahi Mosque belongs to Aurangzeb's reign. Shah Jahan's Lahore legacy includes the Shalimar Gardens.", ["shalimar-gardens-shah-jahan", "badshahi-mosque-aurangzeb"], [S.lahoreGovHistory]],
  ["Hard", "Which statement correctly describes the location of Lahore in the geography of medieval Punjab?", ["Lahore belongs to historical Punjab but lies in present-day Pakistan", "Lahore is in present-day Indian Punjab", "Lahore is in present-day Haryana", "Lahore is outside the historical Punjab region"], "Lahore belongs to historical Punjab but lies in present-day Pakistan", "Lahore is central to medieval Punjab history, but it is located in present-day Pakistan.", ["akbar-lahore-1584-1598"], [S.lahoreGovHistory]],
  ["Hard", "Which sequence correctly pairs medieval Punjab phases with major events?", ["Ghurid — Lahore 1186; Sultanate — Mongol sack 1241; Mughal — Akbar's Lahore court", "Ghurid — Panipat 1526; Sultanate — Akbar's Lahore court; Mughal — Lahore 1186", "Ghaznavid — Badshahi Mosque; Lodi — Mongol sack; Mughal — Aibak's rule", "Sultanate — Ibn Battuta before Ghaznavids; Mughal — Ghori's conquest"], "Ghurid — Lahore 1186; Sultanate — Mongol sack 1241; Mughal — Akbar's Lahore court", "The Ghurids took Lahore in 1186. The Mongols sacked it in 1241 during the Delhi Sultanate. Much later, the Mughal emperor Akbar held court there.", ["ghori-captured-lahore-1186", "mongol-sack-lahore-1241", "akbar-lahore-1584-1598"], [S.psebClass11Turks, S.lahoreGovHistory]],
] as const;

function qlIdFor(index: number) {
  return `PGK-001-QL-${String(70 + Math.floor(index / 6)).padStart(3, "0")}` as keyof typeof PGK_001_CP011_QL_NAMES;
}

export const PGK_001_CP011_REVIEW_BATCH_V1: readonly Pgk001Cp011ReviewQuestion[] = Object.freeze(rows.map((row, index) => {
  const [difficulty, stem, options, canonicalAnswer, explanation, factIds, sourceIds] = row;
  const correctIndex = options.indexOf(canonicalAnswer);
  if (correctIndex < 0) throw new Error(`CP011 row ${index + 1} is missing its canonical answer`);
  const qlId = qlIdFor(index);
  return Object.freeze({
    questionId: `PGK-001-CP011-Q${String(index + 1).padStart(3, "0")}`,
    qlId,
    qlName: PGK_001_CP011_QL_NAMES[qlId],
    difficulty,
    stem,
    options: Object.freeze([...options]),
    correctIndex,
    canonicalAnswer,
    explanation,
    factIds: Object.freeze([...factIds]),
    sourceIds: Object.freeze([...sourceIds]),
    reviewOnly: true as const,
    runtimeRegistered: false as const,
  });
}));

export function auditPgk001Cp011ReviewBatchV1() {
  const issues: string[] = [];
  const validFactIds = new Set(PGK_001_CP011_FACT_IDS);
  const stems = new Set<string>();
  const qlCounts = new Map<string, number>();
  const bannedLearnerTerms = [
    "associated with", "linked with", "known for", "closely related to",
    "government of punjab", "pseb", "ignca", "report", "website", "source",
    "the correct answer is", "the correct option", "the other options",
    "this question tests", "review batch", "generator", "identify it",
  ];
  for (const question of PGK_001_CP011_REVIEW_BATCH_V1) {
    const stem = question.stem.trim().toLowerCase().replace(/\s+/g, " ");
    const learner = `${question.stem}\n${question.explanation}`.toLowerCase();
    if (stems.has(stem)) issues.push(`${question.questionId}: duplicate stem`);
    stems.add(stem);
    qlCounts.set(question.qlId, (qlCounts.get(question.qlId) ?? 0) + 1);
    if (question.options.length !== 4) issues.push(`${question.questionId}: expected four options`);
    if (new Set(question.options).size !== 4) issues.push(`${question.questionId}: options are not unique`);
    if (question.options[question.correctIndex] !== question.canonicalAnswer) issues.push(`${question.questionId}: answer/index mismatch`);
    if (!question.explanation.trim()) issues.push(`${question.questionId}: missing explanation`);
    if (!question.reviewOnly || question.runtimeRegistered) issues.push(`${question.questionId}: lifecycle guard broken`);
    for (const factId of question.factIds) if (!validFactIds.has(factId)) issues.push(`${question.questionId}: unknown fact ${factId}`);
    for (const banned of bannedLearnerTerms) if (learner.includes(banned)) issues.push(`${question.questionId}: learner leakage: ${banned}`);
  }
  for (const qlId of Object.keys(PGK_001_CP011_QL_NAMES)) if (qlCounts.get(qlId) !== 6) issues.push(`${qlId}: expected six questions`);
  return Object.freeze({ valid: issues.length === 0, issues: Object.freeze(issues), questionCount: PGK_001_CP011_REVIEW_BATCH_V1.length });
}
