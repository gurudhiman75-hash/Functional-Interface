/**
 * Cause & Effect exam-v2: renders the hand-authored banks into the question
 * forms used in banking, SSC and state papers.
 *
 * Forms:
 * - two statements, classic five options (cause/effect, independent causes,
 *   effects of independent causes, effects of a common cause)
 * - two statements, four options (SSC style)
 * - possible causes / effects of an event, as combinations or single choice
 * - best explanation of an observation and its facts
 * - immediate cause, order of events and missing link in a chain
 * - common cause of two events
 *
 * SSC and state papers print four options and banking papers five, so each
 * form comes in an SSC and a banking version.
 */

import {
  answerLine, comboOptions, fill, mapText, numbered, sentence, shuffleOptions, stemOf, t,
  VxSkip, type VxBuilt, type VxRng,
} from "../../../../shared/verbal-exam-v2/render-common.ts";
import type { VxChapter, VxForm, VxUnit } from "../../../../shared/verbal-exam-v2/runtime.ts";
import type {
  CaeV2BestExplanation, CaeV2Chain, CaeV2CommonCause, CaeV2CpId, CaeV2EventCandidates, CaeV2Pair, CaeV2Relation, VxText,
} from "../../../../shared/verbal-exam-v2/types.ts";
import { CAE_V2_EVENT_CANDIDATES, CAE_V2_PAIRS } from "./bank-a.ts";
import { CAE_V2_BEST_EXPLANATIONS, CAE_V2_CHAINS, CAE_V2_COMMON_CAUSES } from "./bank-b.ts";

export { CAE_V2_BEST_EXPLANATIONS, CAE_V2_CHAINS, CAE_V2_COMMON_CAUSES, CAE_V2_EVENT_CANDIDATES, CAE_V2_PAIRS };

export const CAE_V2_CP_IDS: readonly CaeV2CpId[] = [
  "CAE-CP-001", "CAE-CP-002", "CAE-CP-003", "CAE-CP-004", "CAE-CP-005", "CAE-CP-006", "CAE-CP-007", "CAE-CP-008", "CAE-CP-009",
];

export const CAE_V2_CP_TITLES: Readonly<Record<CaeV2CpId, string>> = {
  "CAE-CP-001": "Direct cause and effect between two statements",
  "CAE-CP-002": "Common cause, independent causes and independent effects",
  "CAE-CP-003": "Possible causes of an event",
  "CAE-CP-004": "Possible effects of a step or event",
  "CAE-CP-005": "Best explanation from the facts given",
  "CAE-CP-006": "Immediate and indirect causes",
  "CAE-CP-007": "Events that happen together or one after another",
  "CAE-CP-008": "Order of events in a chain",
  "CAE-CP-009": "Missing link and common cause",
};

const W = {
  pairInstruction: t(
    "Below are given two statements, I and II. These statements may be independent causes, or effects of independent causes, or effects of a common cause. One of the statements may also be the effect of the other. Read both statements and decide which of the answer choices correctly shows the relationship between them.",
    "नीचे दो कथन I और II दिए गए हैं। ये कथन स्वतंत्र कारण हो सकते हैं, या स्वतंत्र कारणों के प्रभाव हो सकते हैं, या किसी सामान्य कारण के प्रभाव हो सकते हैं। यह भी हो सकता है कि एक कथन दूसरे कथन का प्रभाव हो। दोनों कथनों को पढ़िए और तय कीजिए कि कौन-सा उत्तर विकल्प इन दोनों के बीच के संबंध को सही ढंग से दर्शाता है।",
    "ਹੇਠਾਂ ਦੋ ਕਥਨ I ਅਤੇ II ਦਿੱਤੇ ਗਏ ਹਨ। ਇਹ ਕਥਨ ਸੁਤੰਤਰ ਕਾਰਨ ਹੋ ਸਕਦੇ ਹਨ, ਜਾਂ ਸੁਤੰਤਰ ਕਾਰਨਾਂ ਦੇ ਪ੍ਰਭਾਵ ਹੋ ਸਕਦੇ ਹਨ, ਜਾਂ ਕਿਸੇ ਸਾਂਝੇ ਕਾਰਨ ਦੇ ਪ੍ਰਭਾਵ ਹੋ ਸਕਦੇ ਹਨ। ਇਹ ਵੀ ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਇੱਕ ਕਥਨ ਦੂਜੇ ਕਥਨ ਦਾ ਪ੍ਰਭਾਵ ਹੋਵੇ। ਦੋਵੇਂ ਕਥਨ ਪੜ੍ਹੋ ਅਤੇ ਦੱਸੋ ਕਿ ਕਿਹੜਾ ਉੱਤਰ-ਵਿਕਲਪ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਵਿਚਕਾਰ ਸਬੰਧ ਨੂੰ ਸਹੀ ਦਰਸਾਉਂਦਾ ਹੈ।",
  ),
  pairInstructionFour: t(
    "Below are given two statements, I and II. Read both statements and decide which of the answer choices correctly shows the relationship between them.",
    "नीचे दो कथन I और II दिए गए हैं। दोनों कथनों को पढ़िए और तय कीजिए कि कौन-सा उत्तर विकल्प इन दोनों के बीच के संबंध को सही ढंग से दर्शाता है।",
    "ਹੇਠਾਂ ਦੋ ਕਥਨ I ਅਤੇ II ਦਿੱਤੇ ਗਏ ਹਨ। ਦੋਵੇਂ ਕਥਨ ਪੜ੍ਹੋ ਅਤੇ ਦੱਸੋ ਕਿ ਕਿਹੜਾ ਉੱਤਰ-ਵਿਕਲਪ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਵਿਚਕਾਰ ਸਬੰਧ ਨੂੰ ਸਹੀ ਦਰਸਾਉਂਦਾ ਹੈ।",
  ),
  statements: t("Statements:", "कथन:", "ਕਥਨ:"),
  iCause: t("Statement I is the cause and statement II is its effect", "कथन I कारण है और कथन II उसका प्रभाव है", "ਕਥਨ I ਕਾਰਨ ਹੈ ਅਤੇ ਕਥਨ II ਉਸ ਦਾ ਪ੍ਰਭਾਵ ਹੈ"),
  iiCause: t("Statement II is the cause and statement I is its effect", "कथन II कारण है और कथन I उसका प्रभाव है", "ਕਥਨ II ਕਾਰਨ ਹੈ ਅਤੇ ਕਥਨ I ਉਸ ਦਾ ਪ੍ਰਭਾਵ ਹੈ"),
  indCauses: t("Both statements I and II are independent causes", "दोनों कथन I और II स्वतंत्र कारण हैं", "ਦੋਵੇਂ ਕਥਨ I ਅਤੇ II ਸੁਤੰਤਰ ਕਾਰਨ ਹਨ"),
  indEffects: t("Both statements I and II are effects of independent causes", "दोनों कथन I और II स्वतंत्र कारणों के प्रभाव हैं", "ਦੋਵੇਂ ਕਥਨ I ਅਤੇ II ਸੁਤੰਤਰ ਕਾਰਨਾਂ ਦੇ ਪ੍ਰਭਾਵ ਹਨ"),
  common: t("Both statements I and II are effects of some common cause", "दोनों कथन I और II किसी सामान्य कारण के प्रभाव हैं", "ਦੋਵੇਂ ਕਥਨ I ਅਤੇ II ਕਿਸੇ ਸਾਂਝੇ ਕਾਰਨ ਦੇ ਪ੍ਰਭਾਵ ਹਨ"),
  unrelated: t("Statements I and II are not linked with each other", "कथन I और II का एक-दूसरे से कोई संबंध नहीं है", "ਕਥਨ I ਅਤੇ II ਦਾ ਇੱਕ-ਦੂਜੇ ਨਾਲ ਕੋਈ ਸਬੰਧ ਨਹੀਂ ਹੈ"),
  ruleCause: t(
    "So statement {0} describes the cause and statement {1} describes its effect.",
    "इसलिए कथन {0} कारण बताता है और कथन {1} उसका प्रभाव बताता है।",
    "ਇਸ ਲਈ ਕਥਨ {0} ਕਾਰਨ ਦੱਸਦਾ ਹੈ ਅਤੇ ਕਥਨ {1} ਉਸ ਦਾ ਪ੍ਰਭਾਵ ਦੱਸਦਾ ਹੈ।",
  ),
  ruleCommon: t(
    "So neither statement causes the other; both are effects of one common cause.",
    "इसलिए कोई भी कथन दूसरे का कारण नहीं है; दोनों एक ही सामान्य कारण के प्रभाव हैं।",
    "ਇਸ ਲਈ ਕੋਈ ਵੀ ਕਥਨ ਦੂਜੇ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹੈ; ਦੋਵੇਂ ਇੱਕੋ ਸਾਂਝੇ ਕਾਰਨ ਦੇ ਪ੍ਰਭਾਵ ਹਨ।",
  ),
  ruleIndEffects: t(
    "So both statements describe results, each with its own separate cause, and neither causes the other.",
    "इसलिए दोनों कथन परिणाम बताते हैं, जिनके अपने-अपने अलग कारण हैं, और कोई भी दूसरे का कारण नहीं है।",
    "ਇਸ ਲਈ ਦੋਵੇਂ ਕਥਨ ਨਤੀਜੇ ਦੱਸਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਦੇ ਆਪਣੇ-ਆਪਣੇ ਵੱਖਰੇ ਕਾਰਨ ਹਨ, ਅਤੇ ਕੋਈ ਵੀ ਦੂਜੇ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹੈ।",
  ),
  ruleIndCauses: t(
    "So both statements describe separate decisions or events that will each lead to their own results; neither is the effect of the other.",
    "इसलिए दोनों कथन अलग-अलग निर्णय या घटनाएँ बताते हैं, जिनमें से हर एक के अपने परिणाम होंगे; कोई भी दूसरे का प्रभाव नहीं है।",
    "ਇਸ ਲਈ ਦੋਵੇਂ ਕਥਨ ਵੱਖ-ਵੱਖ ਫ਼ੈਸਲੇ ਜਾਂ ਘਟਨਾਵਾਂ ਦੱਸਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਦੇ ਆਪਣੇ ਨਤੀਜੇ ਹੋਣਗੇ; ਕੋਈ ਵੀ ਦੂਜੇ ਦਾ ਪ੍ਰਭਾਵ ਨਹੀਂ ਹੈ।",
  ),
  readInfo: t(
    "Read the information given below and answer the question that follows.",
    "नीचे दी गई जानकारी पढ़िए और उसके बाद दिए गए प्रश्न का उत्तर दीजिए।",
    "ਹੇਠਾਂ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਪੜ੍ਹੋ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦਿਓ।",
  ),
  event: t("Event:", "घटना:", "ਘਟਨਾ:"),
  events: t("Events:", "घटनाएँ:", "ਘਟਨਾਵਾਂ:"),
  candidatesInstruction: t(
    "Below is an event followed by three statements numbered I, II and III.",
    "नीचे एक घटना और उसके बाद तीन कथन I, II और III दिए गए हैं।",
    "ਹੇਠਾਂ ਇੱਕ ਘਟਨਾ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਤਿੰਨ ਕਥਨ I, II ਅਤੇ III ਦਿੱਤੇ ਗਏ ਹਨ।",
  ),
  qCauses: t(
    "Which of the statements can be possible causes of the event?",
    "कौन-से कथन इस घटना के संभावित कारण हो सकते हैं?",
    "ਕਿਹੜੇ ਕਥਨ ਇਸ ਘਟਨਾ ਦੇ ਸੰਭਾਵੀ ਕਾਰਨ ਹੋ ਸਕਦੇ ਹਨ?",
  ),
  qEffects: t(
    "Which of the statements can be possible effects of the event?",
    "कौन-से कथन इस घटना के संभावित प्रभाव हो सकते हैं?",
    "ਕਿਹੜੇ ਕਥਨ ਇਸ ਘਟਨਾ ਦੇ ਸੰਭਾਵੀ ਪ੍ਰਭਾਵ ਹੋ ਸਕਦੇ ਹਨ?",
  ),
  qCauseCan: t(
    "Which of the following can be a possible cause of the event?",
    "निम्नलिखित में से कौन-सा इस घटना का संभावित कारण हो सकता है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਇਸ ਘਟਨਾ ਦਾ ਸੰਭਾਵੀ ਕਾਰਨ ਹੋ ਸਕਦਾ ਹੈ?",
  ),
  qCauseNot: t(
    "Which of the following can NOT be a possible cause of the event?",
    "निम्नलिखित में से कौन-सा इस घटना का संभावित कारण नहीं हो सकता?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਇਸ ਘਟਨਾ ਦਾ ਸੰਭਾਵੀ ਕਾਰਨ ਨਹੀਂ ਹੋ ਸਕਦਾ?",
  ),
  qEffectCan: t(
    "Which of the following can be a possible effect of the event?",
    "निम्नलिखित में से कौन-सा इस घटना का संभावित प्रभाव हो सकता है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਇਸ ਘਟਨਾ ਦਾ ਸੰਭਾਵੀ ਪ੍ਰਭਾਵ ਹੋ ਸਕਦਾ ਹੈ?",
  ),
  qEffectNot: t(
    "Which of the following can NOT be a possible effect of the event?",
    "निम्नलिखित में से कौन-सा इस घटना का संभावित प्रभाव नहीं हो सकता?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਇਸ ਘਟਨਾ ਦਾ ਸੰਭਾਵੀ ਪ੍ਰਭਾਵ ਨਹੀਂ ਹੋ ਸਕਦਾ?",
  ),
  none: t("None of these", "इनमें से कोई नहीं", "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ"),
  allCauses: t("All of these can be possible causes", "ये सभी संभावित कारण हो सकते हैं", "ਇਹ ਸਾਰੇ ਸੰਭਾਵੀ ਕਾਰਨ ਹੋ ਸਕਦੇ ਹਨ"),
  allEffects: t("All of these can be possible effects", "ये सभी संभावित प्रभाव हो सकते हैं", "ਇਹ ਸਾਰੇ ਸੰਭਾਵੀ ਪ੍ਰਭਾਵ ਹੋ ਸਕਦੇ ਹਨ"),
  labelCause: t("Statement {0} can be a possible cause. {1}", "कथन {0} संभावित कारण हो सकता है। {1}", "ਕਥਨ {0} ਸੰਭਾਵੀ ਕਾਰਨ ਹੋ ਸਕਦਾ ਹੈ। {1}"),
  labelNotCause: t("Statement {0} cannot be a possible cause. {1}", "कथन {0} संभावित कारण नहीं हो सकता। {1}", "ਕਥਨ {0} ਸੰਭਾਵੀ ਕਾਰਨ ਨਹੀਂ ਹੋ ਸਕਦਾ। {1}"),
  labelEffect: t("Statement {0} can be a possible effect. {1}", "कथन {0} संभावित प्रभाव हो सकता है। {1}", "ਕਥਨ {0} ਸੰਭਾਵੀ ਪ੍ਰਭਾਵ ਹੋ ਸਕਦਾ ਹੈ। {1}"),
  labelNotEffect: t("Statement {0} cannot be a possible effect. {1}", "कथन {0} संभावित प्रभाव नहीं हो सकता। {1}", "ਕਥਨ {0} ਸੰਭਾਵੀ ਪ੍ਰਭਾਵ ਨਹੀਂ ਹੋ ਸਕਦਾ। {1}"),
  quotedCause: t("“{0}” can be a possible cause. {1}", "“{0}” संभावित कारण हो सकता है। {1}", "“{0}” ਸੰਭਾਵੀ ਕਾਰਨ ਹੋ ਸਕਦਾ ਹੈ। {1}"),
  quotedNotCause: t("“{0}” cannot be a possible cause. {1}", "“{0}” संभावित कारण नहीं हो सकता। {1}", "“{0}” ਸੰਭਾਵੀ ਕਾਰਨ ਨਹੀਂ ਹੋ ਸਕਦਾ। {1}"),
  quotedEffect: t("“{0}” can be a possible effect. {1}", "“{0}” संभावित प्रभाव हो सकता है। {1}", "“{0}” ਸੰਭਾਵੀ ਪ੍ਰਭਾਵ ਹੋ ਸਕਦਾ ਹੈ। {1}"),
  quotedNotEffect: t("“{0}” cannot be a possible effect. {1}", "“{0}” संभावित प्रभाव नहीं हो सकता। {1}", "“{0}” ਸੰਭਾਵੀ ਪ੍ਰਭਾਵ ਨਹੀਂ ਹੋ ਸਕਦਾ। {1}"),
  qBest: t(
    "Which of the following best explains the situation described above?",
    "निम्नलिखित में से कौन-सा ऊपर बताई गई स्थिति की सबसे अच्छी व्याख्या करता है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਉੱਪਰ ਦੱਸੀ ਸਥਿਤੀ ਦੀ ਸਭ ਤੋਂ ਵਧੀਆ ਵਿਆਖਿਆ ਕਰਦਾ ਹੈ?",
  ),
  quotedBest: t("“{0}” fits all the facts. {1}", "“{0}” सभी तथ्यों से मेल खाता है। {1}", "“{0}” ਸਾਰੇ ਤੱਥਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ। {1}"),
  quotedNotBest: t("“{0}” does not fit the facts. {1}", "“{0}” तथ्यों से मेल नहीं खाता। {1}", "“{0}” ਤੱਥਾਂ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ। {1}"),
  qImmediate: t(
    "Which of the following is the most likely immediate cause of the event?",
    "निम्नलिखित में से कौन-सा इस घटना का सबसे संभावित तात्कालिक कारण है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਇਸ ਘਟਨਾ ਦਾ ਸਭ ਤੋਂ ਸੰਭਾਵੀ ਤੁਰੰਤ ਕਾਰਨ ਹੈ?",
  ),
  chainIs: t("The events are linked in this order:", "घटनाएँ इस क्रम में जुड़ी हैं:", "ਘਟਨਾਵਾਂ ਇਸ ਕ੍ਰਮ ਵਿੱਚ ਜੁੜੀਆਂ ਹਨ:"),
  immediateLine: t(
    "“{0}” comes just before the event and leads to it directly, so it is the immediate cause.",
    "“{0}” घटना से ठीक पहले होता है और सीधे उस तक ले जाता है, इसलिए यही तात्कालिक कारण है।",
    "“{0}” ਘਟਨਾ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਵਾਪਰਦਾ ਹੈ ਅਤੇ ਸਿੱਧਾ ਉਸ ਤੱਕ ਲੈ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਹੀ ਤੁਰੰਤ ਕਾਰਨ ਹੈ।",
  ),
  indirectLine: t(
    "“{0}” is an earlier link in the chain, so it is only an indirect cause.",
    "“{0}” इस शृंखला की पहले की कड़ी है, इसलिए यह केवल अप्रत्यक्ष कारण है।",
    "“{0}” ਇਸ ਲੜੀ ਦੀ ਪਹਿਲਾਂ ਵਾਲੀ ਕੜੀ ਹੈ, ਇਸ ਲਈ ਇਹ ਸਿਰਫ਼ ਅਸਿੱਧਾ ਕਾਰਨ ਹੈ।",
  ),
  alreadyLine: t(
    "“{0}” is already in the chain as event {1}, so it cannot fill the gap.",
    "“{0}” शृंखला में पहले से घटना {1} के रूप में मौजूद है, इसलिए यह रिक्त स्थान नहीं भर सकती।",
    "“{0}” ਲੜੀ ਵਿੱਚ ਪਹਿਲਾਂ ਹੀ ਘਟਨਾ {1} ਵਜੋਂ ਮੌਜੂਦ ਹੈ, ਇਸ ਲਈ ਇਹ ਖ਼ਾਲੀ ਥਾਂ ਨਹੀਂ ਭਰ ਸਕਦੀ।",
  ),
  offLine: t("“{0}” is not part of this chain of events.", "“{0}” इस घटना-शृंखला का हिस्सा नहीं है।", "“{0}” ਇਸ ਘਟਨਾ-ਲੜੀ ਦਾ ਹਿੱਸਾ ਨਹੀਂ ਹੈ।"),
  orderInstruction: t(
    "The events below are linked as causes and effects, but they are given in jumbled order. Choose the order in which they took place.",
    "नीचे दी गई घटनाएँ कारण और प्रभाव के रूप में जुड़ी हैं, पर उलटे-पुलटे क्रम में दी गई हैं। वह क्रम चुनिए जिसमें वे घटीं।",
    "ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਘਟਨਾਵਾਂ ਕਾਰਨ ਅਤੇ ਪ੍ਰਭਾਵ ਵਜੋਂ ਜੁੜੀਆਂ ਹਨ, ਪਰ ਉਲਟ-ਪੁਲਟ ਕ੍ਰਮ ਵਿੱਚ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ। ਉਹ ਕ੍ਰਮ ਚੁਣੋ ਜਿਸ ਵਿੱਚ ਇਹ ਵਾਪਰੀਆਂ।",
  ),
  orderLine: t(
    "Each event leads to the next one in the list above, so the order is {0}.",
    "ऊपर की सूची में हर घटना अगली घटना तक ले जाती है, इसलिए क्रम {0} है।",
    "ਉੱਪਰਲੀ ਸੂਚੀ ਵਿੱਚ ਹਰ ਘਟਨਾ ਅਗਲੀ ਘਟਨਾ ਤੱਕ ਲੈ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਕ੍ਰਮ {0} ਹੈ।",
  ),
  missingInstruction: t(
    "The events below form a chain in which each event leads to the next, but one event is missing and marked with a question mark.",
    "नीचे दी गई घटनाएँ एक शृंखला बनाती हैं जिसमें हर घटना अगली घटना तक ले जाती है, पर एक घटना छूटी हुई है और उसकी जगह प्रश्नचिह्न लगा है।",
    "ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਘਟਨਾਵਾਂ ਇੱਕ ਲੜੀ ਬਣਾਉਂਦੀਆਂ ਹਨ ਜਿਸ ਵਿੱਚ ਹਰ ਘਟਨਾ ਅਗਲੀ ਘਟਨਾ ਤੱਕ ਲੈ ਜਾਂਦੀ ਹੈ, ਪਰ ਇੱਕ ਘਟਨਾ ਛੁੱਟੀ ਹੋਈ ਹੈ ਅਤੇ ਉਸ ਦੀ ਥਾਂ ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ ਲੱਗਾ ਹੈ।",
  ),
  qMissing: t(
    "Which of the following events fills the gap?",
    "निम्नलिखित में से कौन-सी घटना रिक्त स्थान को भरती है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਘਟਨਾ ਖ਼ਾਲੀ ਥਾਂ ਭਰਦੀ ਹੈ?",
  ),
  missingLine: t(
    "“{0}” is the missing link: it follows from “{1}” and leads to “{2}”.",
    "“{0}” छूटी हुई कड़ी है: यह “{1}” से निकलती है और “{2}” तक ले जाती है।",
    "“{0}” ਛੁੱਟੀ ਹੋਈ ਕੜੀ ਹੈ: ਇਹ “{1}” ਤੋਂ ਨਿਕਲਦੀ ਹੈ ਅਤੇ “{2}” ਤੱਕ ਲੈ ਜਾਂਦੀ ਹੈ।",
  ),
  twoEvents: t("Two events are given below.", "नीचे दो घटनाएँ दी गई हैं।", "ਹੇਠਾਂ ਦੋ ਘਟਨਾਵਾਂ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ।"),
  qCommon: t(
    "Which of the following is the most likely common cause of both events?",
    "निम्नलिखित में से कौन-सा दोनों घटनाओं का सबसे संभावित सामान्य कारण है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਦੋਹਾਂ ਘਟਨਾਵਾਂ ਦਾ ਸਭ ਤੋਂ ਸੰਭਾਵੀ ਸਾਂਝਾ ਕਾਰਨ ਹੈ?",
  ),
  commonOthers: t(
    "Each of the other choices could explain at most one of the two events, not both.",
    "बाकी विकल्पों में से हर एक दोनों में से अधिक से अधिक एक घटना की व्याख्या कर सकता है, दोनों की नहीं।",
    "ਬਾਕੀ ਵਿਕਲਪਾਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਦੋਹਾਂ ਵਿੱਚੋਂ ਵੱਧ ਤੋਂ ਵੱਧ ਇੱਕ ਘਟਨਾ ਦੀ ਵਿਆਖਿਆ ਕਰ ਸਕਦਾ ਹੈ, ਦੋਹਾਂ ਦੀ ਨਹੀਂ।",
  ),
};

export const CAE_V2_FORMS: readonly VxForm[] = [
  { id: "CAE_PAIR_FIVE", title: "Two statements, classic five options (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "CAE_PAIR_FOUR", title: "Two statements, four options (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "CAE_CANDIDATES_COMBO_SSC", title: "Possible causes or effects, four combination answers (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "CAE_CANDIDATES_COMBO_BANK", title: "Possible causes or effects, five combination answers (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "CAE_CANDIDATES_WHICH_SSC", title: "Which can (or cannot) be a possible cause or effect (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "CAE_CANDIDATES_WHICH_BANK", title: "Which can (or cannot) be a possible cause or effect (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "CAE_BEST_SSC", title: "Best explanation of a situation (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "CAE_BEST_BANK", title: "Best explanation of a situation (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "CAE_IMMEDIATE_SSC", title: "Immediate cause of an event (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "CAE_IMMEDIATE_BANK", title: "Immediate cause of an event (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "CAE_ORDER_SSC", title: "Order of events in a cause and effect chain (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "CAE_ORDER_BANK", title: "Order of events in a cause and effect chain (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "CAE_MISSING_SSC", title: "Missing link in a chain of events (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "CAE_MISSING_BANK", title: "Missing link in a chain of events (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "CAE_COMMON_SSC", title: "Common cause of two events (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "CAE_COMMON_BANK", title: "Common cause of two events (banking papers)", profiles: ["BANKING"], optionCount: 5 },
];

const formOf = (base: string, banking: boolean) => `${base}_${banking ? "BANK" : "SSC"}`;

const titleOf = (id: string) => CAE_V2_FORMS.find((form) => form.id === id)!.title;

function stripEnd(value: VxText): VxText {
  return mapText(value, (text) => text.trim().replace(/[.।]$/u, ""));
}

const label = (value: string) => t(value, value, value);

/* --------------------------------------------------------------- pairs */

function flipRelation(relation: CaeV2Relation): CaeV2Relation {
  return relation === "I_CAUSE_II" ? "II_CAUSE_I" : relation === "II_CAUSE_I" ? "I_CAUSE_II" : relation;
}

function renderPair(pair: CaeV2Pair, rng: VxRng, five: boolean): VxBuilt {
  const flip = rng.next() < 0.5;
  const [first, second] = flip ? [pair.second, pair.first] : [pair.first, pair.second];
  const relation = flip ? flipRelation(pair.relation) : pair.relation;
  // The four-option set never pairs "independent" answers with "not linked",
  // because two statements with independent causes are also not linked.
  const options = five
    ? [W.iCause, W.iiCause, W.indCauses, W.indEffects, W.common]
    : relation === "INDEPENDENT_CAUSES"
      ? [W.iCause, W.iiCause, W.indCauses, W.common]
      : relation === "INDEPENDENT_EFFECTS"
        ? [W.iCause, W.iiCause, W.indEffects, W.common]
        : [W.iCause, W.iiCause, W.common, W.unrelated];
  const answer = {
    I_CAUSE_II: W.iCause,
    II_CAUSE_I: W.iiCause,
    INDEPENDENT_CAUSES: W.indCauses,
    INDEPENDENT_EFFECTS: W.indEffects,
    COMMON_CAUSE: W.common,
  }[relation];
  const rule = relation === "I_CAUSE_II"
    ? fill(W.ruleCause, label("I"), label("II"))
    : relation === "II_CAUSE_I"
      ? fill(W.ruleCause, label("II"), label("I"))
      : relation === "COMMON_CAUSE" ? W.ruleCommon
        : relation === "INDEPENDENT_EFFECTS" ? W.ruleIndEffects : W.ruleIndCauses;
  return {
    sourceId: pair.id,
    cp: pair.cp,
    difficulty: pair.difficulty,
    form: five ? "CAE_PAIR_FIVE" : "CAE_PAIR_FOUR",
    formTitle: titleOf(five ? "CAE_PAIR_FIVE" : "CAE_PAIR_FOUR"),
    stem: stemOf([five ? W.pairInstruction : W.pairInstructionFour, [W.statements, ...numbered([first, second])]]),
    options,
    correct: options.indexOf(answer),
    explanation: [sentence(pair.why), rule, answerLine(answer)],
  };
}

/* ---------------------------------------------------------- candidates */

function renderCandidatesCombo(entry: CaeV2EventCandidates, rng: VxRng, banking: boolean): VxBuilt {
  const skip = rng.int(4);
  const chosen = rng.shuffle([0, 1, 2, 3].filter((index) => index !== skip));
  const mask = chosen.reduce((acc, index, position) => (entry.candidates[index]!.fits ? acc | (1 << position) : acc), 0);
  const { options, correct } = comboOptions(rng, mask, 3, banking ? 5 : 4);
  const cause = entry.mode === "CAUSE";
  const lines = chosen.map((index, position) => {
    const candidate = entry.candidates[index]!;
    const template = cause
      ? (candidate.fits ? W.labelCause : W.labelNotCause)
      : (candidate.fits ? W.labelEffect : W.labelNotEffect);
    return fill(template, label(["I", "II", "III"][position]!), candidate.why);
  });
  return {
    sourceId: entry.id,
    cp: entry.cp,
    difficulty: entry.difficulty,
    form: formOf("CAE_CANDIDATES_COMBO", banking),
    formTitle: titleOf(formOf("CAE_CANDIDATES_COMBO", banking)),
    stem: stemOf([
      W.candidatesInstruction,
      [W.event, entry.event],
      numbered(chosen.map((index) => entry.candidates[index]!.text)),
      cause ? W.qCauses : W.qEffects,
    ]),
    options,
    correct,
    explanation: [...lines, answerLine(options[correct]!)],
  };
}

/** Banking papers print four statements and a fifth closing option, so the other kind needs three statements. */
function whichReadings(entry: CaeV2EventCandidates, banking: boolean) {
  const fits = [0, 1, 2, 3].filter((index) => entry.candidates[index]!.fits);
  const misses = [0, 1, 2, 3].filter((index) => !entry.candidates[index]!.fits);
  const others = banking ? 3 : 2;
  return { fits, misses, canAsk: fits.length >= 1 && misses.length >= others, notAsk: misses.length >= 1 && fits.length >= others };
}

function renderCandidatesWhich(entry: CaeV2EventCandidates, rng: VxRng, banking: boolean): VxBuilt {
  const { fits, misses, canAsk, notAsk } = whichReadings(entry, banking);
  if (!canAsk && !notAsk) throw new VxSkip("no single-answer reading");
  const askCan = canAsk && (!notAsk || rng.next() < 0.5);
  const cause = entry.mode === "CAUSE";
  const answer = rng.pick(askCan ? fits : misses);
  const rest = rng.shuffle(askCan ? misses : fits).slice(0, 3);
  const shown = [answer, ...rest];
  const shuffled = shuffleOptions(rng, shown.map((index) => stripEnd(entry.candidates[index]!.text)), 0);
  const filler = askCan ? W.none : cause ? W.allCauses : W.allEffects;
  const options = shown.length < 4 || banking ? [...shuffled.options, filler] : shuffled.options;
  const question = cause ? (askCan ? W.qCauseCan : W.qCauseNot) : (askCan ? W.qEffectCan : W.qEffectNot);
  const lines = rng.shuffle(shown).map((index) => {
    const candidate = entry.candidates[index]!;
    const template = cause
      ? (candidate.fits ? W.quotedCause : W.quotedNotCause)
      : (candidate.fits ? W.quotedEffect : W.quotedNotEffect);
    return fill(template, stripEnd(candidate.text), candidate.why);
  });
  return {
    sourceId: entry.id,
    cp: entry.cp,
    difficulty: entry.difficulty,
    form: formOf("CAE_CANDIDATES_WHICH", banking),
    formTitle: titleOf(formOf("CAE_CANDIDATES_WHICH", banking)),
    stem: stemOf([W.readInfo, [W.event, entry.event], question]),
    options,
    correct: shuffled.correct,
    explanation: [...lines, answerLine(options[shuffled.correct]!)],
  };
}

/* ---------------------------------------------------------------- best */

function renderBest(entry: CaeV2BestExplanation, rng: VxRng, banking: boolean): VxBuilt {
  const best = entry.options.findIndex((option) => option.best);
  if (best < 0 || entry.options.filter((option) => option.best).length !== 1) throw new Error(`${entry.id} must have exactly one best option`);
  const shuffled = shuffleOptions(rng, entry.options.map((option) => stripEnd(option.text)), best);
  const lines = [entry.options[best]!, ...entry.options.filter((_, index) => index !== best)].map((option) =>
    fill(option.best ? W.quotedBest : W.quotedNotBest, stripEnd(option.text), option.why));
  return {
    sourceId: entry.id,
    cp: entry.cp,
    difficulty: entry.difficulty,
    form: formOf("CAE_BEST", banking),
    formTitle: titleOf(formOf("CAE_BEST", banking)),
    stem: stemOf([W.readInfo, entry.observation, entry.facts, W.qBest]),
    options: banking ? [...shuffled.options, W.none] : shuffled.options,
    correct: shuffled.correct,
    explanation: [...lines, answerLine(shuffled.options[shuffled.correct]!)],
  };
}

/* -------------------------------------------------------------- chains */

function chainLines(chain: CaeV2Chain): VxText[] {
  return [W.chainIs, ...numbered(chain.steps, chain.steps.map((_, index) => String(index + 1)))];
}

function renderImmediate(chain: CaeV2Chain, rng: VxRng, banking: boolean): VxBuilt {
  const n = chain.steps.length;
  if (n < 4) throw new VxSkip("chain too short");
  const event = chain.steps[n - 1]!;
  const immediate = chain.steps[n - 2]!;
  const earlier = rng.shuffle(chain.steps.slice(0, n - 2)).slice(0, 2);
  const offs = rng.shuffle(chain.offPath).slice(0, banking ? 2 : 1);
  const shown = [immediate, ...earlier, ...offs];
  if (shown.length !== (banking ? 5 : 4)) throw new VxSkip("not enough options");
  const shuffled = shuffleOptions(rng, shown.map(stripEnd), 0);
  return {
    sourceId: chain.id,
    cp: chain.cp,
    difficulty: chain.difficulty,
    form: formOf("CAE_IMMEDIATE", banking),
    formTitle: titleOf(formOf("CAE_IMMEDIATE", banking)),
    stem: stemOf([W.readInfo, [W.event, event], W.qImmediate]),
    options: shuffled.options,
    correct: shuffled.correct,
    explanation: [
      ...chainLines(chain),
      fill(W.immediateLine, stripEnd(immediate)),
      ...earlier.map((step) => fill(W.indirectLine, stripEnd(step))),
      ...offs.map((step) => fill(W.offLine, stripEnd(step))),
      answerLine(shuffled.options[shuffled.correct]!),
    ],
  };
}

function sequenceLabel(sequence: readonly number[]): VxText {
  return label(sequence.join(", "));
}

function renderOrder(chain: CaeV2Chain, rng: VxRng, banking: boolean): VxBuilt {
  const n = chain.steps.length;
  // printed[k] is the chain index of the event printed as number k + 1.
  let printed = rng.shuffle(chain.steps.map((_, index) => index));
  if (printed.every((value, index) => value === index)) printed = [...printed.slice(1), printed[0]!];
  const numberOf = (chainIndex: number) => printed.indexOf(chainIndex) + 1;
  const correctSequence = chain.steps.map((_, chainIndex) => numberOf(chainIndex));
  const key = (sequence: readonly number[]) => sequence.join(",");
  const seen = new Set([key(correctSequence)]);
  const distractors: number[][] = [];
  const wanted = banking ? 4 : 3;
  const tryAdd = (sequence: number[]) => {
    if (distractors.length < wanted && !seen.has(key(sequence))) {
      seen.add(key(sequence));
      distractors.push(sequence);
    }
  };
  for (const position of rng.shuffle(Array.from({ length: n - 1 }, (_, index) => index))) {
    const swapped = [...correctSequence];
    [swapped[position], swapped[position + 1]] = [swapped[position + 1]!, swapped[position]!];
    tryAdd(swapped);
  }
  tryAdd([...correctSequence].reverse());
  while (distractors.length < wanted) tryAdd(rng.shuffle(correctSequence));
  const all = [correctSequence, ...distractors];
  const shuffled = shuffleOptions(rng, all.map(sequenceLabel), 0);
  return {
    sourceId: chain.id,
    cp: chain.cp,
    difficulty: chain.difficulty,
    form: formOf("CAE_ORDER", banking),
    formTitle: titleOf(formOf("CAE_ORDER", banking)),
    stem: stemOf([W.orderInstruction, [W.events, ...numbered(printed.map((index) => chain.steps[index]!), printed.map((_, k) => String(k + 1)))]]),
    options: shuffled.options,
    correct: shuffled.correct,
    explanation: [
      ...numbered(chain.steps, correctSequence.map(String)),
      fill(W.orderLine, sequenceLabel(correctSequence)),
      answerLine(shuffled.options[shuffled.correct]!),
    ],
  };
}

function renderMissing(chain: CaeV2Chain, rng: VxRng, banking: boolean): VxBuilt {
  const n = chain.steps.length;
  const gap = 1 + rng.int(n - 2);
  const missing = chain.steps[gap]!;
  // Banking papers add a fifth option: an event already printed next to the gap.
  const printedNeighbour = banking ? [rng.pick([gap - 1, gap + 1])] : [];
  const shown = [missing, ...chain.offPath, ...printedNeighbour.map((index) => chain.steps[index]!)];
  const shuffled = shuffleOptions(rng, shown.map(stripEnd), 0);
  const options = [...shuffled.options, W.none];
  const printed = chain.steps.map((step, index) => (index === gap ? label("?") : step));
  return {
    sourceId: chain.id,
    cp: chain.cp,
    difficulty: chain.difficulty,
    form: formOf("CAE_MISSING", banking),
    formTitle: titleOf(formOf("CAE_MISSING", banking)),
    stem: stemOf([W.missingInstruction, numbered(printed, printed.map((_, index) => String(index + 1))), W.qMissing]),
    options,
    correct: shuffled.correct,
    explanation: [
      fill(W.missingLine, stripEnd(missing), stripEnd(chain.steps[gap - 1]!), stripEnd(chain.steps[gap + 1]!)),
      ...chain.offPath.map((step) => fill(W.offLine, stripEnd(step))),
      ...printedNeighbour.map((index) => fill(W.alreadyLine, stripEnd(chain.steps[index]!), label(String(index + 1)))),
      answerLine(options[shuffled.correct]!),
    ],
  };
}

/* -------------------------------------------------------------- common */

function renderCommon(entry: CaeV2CommonCause, rng: VxRng, banking: boolean): VxBuilt {
  const shown = [entry.cause, ...entry.wrongCauses.slice(0, 3)];
  const shuffled = shuffleOptions(rng, shown.map(stripEnd), 0);
  return {
    sourceId: entry.id,
    cp: entry.cp,
    difficulty: entry.difficulty,
    form: formOf("CAE_COMMON", banking),
    formTitle: titleOf(formOf("CAE_COMMON", banking)),
    stem: stemOf([W.twoEvents, [W.events, ...numbered(entry.effects)], W.qCommon]),
    options: banking ? [...shuffled.options, W.none] : shuffled.options,
    correct: shuffled.correct,
    explanation: [sentence(entry.why), W.commonOthers, answerLine(shuffled.options[shuffled.correct]!)],
  };
}

/* ------------------------------------------------------------- chapter */

type Entry =
  | { kind: "pair"; value: CaeV2Pair }
  | { kind: "candidates"; value: CaeV2EventCandidates }
  | { kind: "best"; value: CaeV2BestExplanation }
  | { kind: "chain"; value: CaeV2Chain }
  | { kind: "common"; value: CaeV2CommonCause };

const entries = new Map<string, Entry>();
const units: VxUnit[] = [];

for (const pair of CAE_V2_PAIRS) {
  entries.set(pair.id, { kind: "pair", value: pair });
  units.push({ id: pair.id, cp: pair.cp, difficulty: pair.difficulty, forms: ["CAE_PAIR_FIVE", "CAE_PAIR_FOUR"] });
}
for (const entry of CAE_V2_EVENT_CANDIDATES) {
  entries.set(entry.id, { kind: "candidates", value: entry });
  const which = [false, true]
    .filter((banking) => { const reading = whichReadings(entry, banking); return reading.canAsk || reading.notAsk; })
    .map((banking) => formOf("CAE_CANDIDATES_WHICH", banking));
  units.push({ id: entry.id, cp: entry.cp, difficulty: entry.difficulty, forms: ["CAE_CANDIDATES_COMBO_SSC", "CAE_CANDIDATES_COMBO_BANK", ...which] });
}
for (const entry of CAE_V2_BEST_EXPLANATIONS) {
  entries.set(entry.id, { kind: "best", value: entry });
  units.push({ id: entry.id, cp: entry.cp, difficulty: entry.difficulty, forms: ["CAE_BEST_SSC", "CAE_BEST_BANK"] });
}
for (const chain of CAE_V2_CHAINS) {
  entries.set(chain.id, { kind: "chain", value: chain });
  const bases = chain.cp === "CAE-CP-009" ? ["CAE_MISSING"] : chain.cp === "CAE-CP-008" ? ["CAE_ORDER", "CAE_IMMEDIATE"] : ["CAE_IMMEDIATE", "CAE_ORDER"];
  const forms = bases.flatMap((base) => [formOf(base, false), formOf(base, true)]);
  units.push({ id: chain.id, cp: chain.cp, difficulty: chain.difficulty, forms });
}
for (const entry of CAE_V2_COMMON_CAUSES) {
  entries.set(entry.id, { kind: "common", value: entry });
  units.push({ id: entry.id, cp: entry.cp, difficulty: entry.difficulty, forms: ["CAE_COMMON_SSC", "CAE_COMMON_BANK"] });
}

export const CAE_V2_CHAPTER: VxChapter = {
  chapterId: "CAE-001",
  cpIds: CAE_V2_CP_IDS,
  forms: CAE_V2_FORMS,
  units,
  render(unitId, formId, rng) {
    const entry = entries.get(unitId);
    if (!entry) throw new Error(`Unknown CAE-001 bank entry ${unitId}`);
    const banking = formId.endsWith("_BANK");
    const base = formId.replace(/_(SSC|BANK)$/u, "");
    switch (formId === "CAE_PAIR_FIVE" || formId === "CAE_PAIR_FOUR" ? formId : base) {
      case "CAE_PAIR_FIVE": if (entry.kind === "pair") return renderPair(entry.value, rng, true); break;
      case "CAE_PAIR_FOUR": if (entry.kind === "pair") return renderPair(entry.value, rng, false); break;
      case "CAE_CANDIDATES_COMBO": if (entry.kind === "candidates") return renderCandidatesCombo(entry.value, rng, banking); break;
      case "CAE_CANDIDATES_WHICH": if (entry.kind === "candidates") return renderCandidatesWhich(entry.value, rng, banking); break;
      case "CAE_BEST": if (entry.kind === "best") return renderBest(entry.value, rng, banking); break;
      case "CAE_IMMEDIATE": if (entry.kind === "chain") return renderImmediate(entry.value, rng, banking); break;
      case "CAE_ORDER": if (entry.kind === "chain") return renderOrder(entry.value, rng, banking); break;
      case "CAE_MISSING": if (entry.kind === "chain") return renderMissing(entry.value, rng, banking); break;
      case "CAE_COMMON": if (entry.kind === "common") return renderCommon(entry.value, rng, banking); break;
      default: break;
    }
    throw new VxSkip(`form ${formId} does not apply to ${unitId}`);
  },
};
