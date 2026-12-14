import type { Rap002Parameters } from "./types";

export function transformationStem(p: Rap002Parameters) {
  const v = p.variables;
  const t = (en: string, hi: string, pa: string) => p.language === "en" ? en : p.language === "hi" ? hi : pa;
  const total = v.originalTotal ?? v.totalValue;
  const start = `${v.ratioA}:${v.ratioB}`, end = `${v.finalRatioA}:${v.finalRatioB}`;
  const { valueAddA: a, valueAddB: b, valueRemoveA: x, valueRemoveB: y, transferValue: m } = v;
  const now = t("What is the new ratio A:B?", "अब A और B का अनुपात क्या है?", "ਹੁਣ A ਅਤੇ B ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?");
  const originally = t("What was the original ratio A:B?", "शुरू में A और B का अनुपात क्या था?", "ਸ਼ੁਰੂ ਵਿੱਚ A ਅਤੇ B ਦਾ ਅਨੁਪਾਤ ਕੀ ਸੀ?");
  switch (p.questionLanguageId) {
    case "RAP-QL-401": return t(
      `Two libraries A and B have ${total} books in the ratio ${start}. A receives ${a} new books and B receives ${b}. What is the new ratio of books in A to books in B?`,
      `दो पुस्तकालयों A और B में कुल ${total} पुस्तकें हैं। उनकी संख्या का अनुपात ${start} है। A को ${a} और B को ${b} नई पुस्तकें मिलीं। अब दोनों में पुस्तकों की संख्या का अनुपात क्या है?`,
      `ਦੋ ਲਾਇਬ੍ਰੇਰੀਆਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ${total} ਕਿਤਾਬਾਂ ਹਨ। ਇਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${start} ਹੈ। A ਨੂੰ ${a} ਅਤੇ B ਨੂੰ ${b} ਨਵੀਆਂ ਕਿਤਾਬਾਂ ਮਿਲੀਆਂ। ਹੁਣ ਦੋਵਾਂ ਵਿੱਚ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    case "RAP-QL-402": return t(
      `Tanks A and B contain ${total} litres of water in the ratio ${start}. A receives ${a} litres of water and ${y} litres are drained from B. ${now}`,
      `टंकियों A और B में कुल ${total} लीटर पानी ${start} के अनुपात में है। A में ${a} लीटर पानी और डाला गया और B से ${y} लीटर निकाल लिया गया। ${now}`,
      `ਟੈਂਕੀਆਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ${total} ਲੀਟਰ ਪਾਣੀ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ। A ਵਿੱਚ ${a} ਲੀਟਰ ਪਾਣੀ ਹੋਰ ਪਾਇਆ ਗਿਆ ਅਤੇ B ਵਿੱਚੋਂ ${y} ਲੀਟਰ ਕੱਢ ਲਿਆ ਗਿਆ। ${now}`);
    case "RAP-QL-403": return t(
      `Two warehouses A and B hold ${total} sacks of rice in the ratio ${start}. If ${m} sacks are moved from B to A, what is the new ratio A:B?`,
      `दो गोदामों A और B में चावल की कुल ${total} बोरियाँ ${start} के अनुपात में रखी हैं। B से ${m} बोरियाँ A में भेज दी गईं। अब बोरियों की संख्या का अनुपात A:B क्या है?`,
      `ਦੋ ਗੋਦਾਮਾਂ A ਅਤੇ B ਵਿੱਚ ਚੌਲਾਂ ਦੀਆਂ ਕੁੱਲ ${total} ਬੋਰੀਆਂ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਰੱਖੀਆਂ ਹਨ। B ਵਿੱਚੋਂ ${m} ਬੋਰੀਆਂ A ਵਿੱਚ ਭੇਜ ਦਿੱਤੀਆਂ ਗਈਆਂ। ਹੁਣ ਬੋਰੀਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-404": return t(
      `A and B divide ₹${total} in the ratio ${start}. A then gives B ₹${m}. What is the ratio of their remaining balances, A:B?`,
      `A और B में ₹${total} की राशि ${start} के अनुपात में बाँटी गई। फिर A ने B को ₹${m} दिए। अब उनके पास मौजूद राशियों का अनुपात A:B क्या है?`,
      `A ਅਤੇ B ਵਿੱਚ ₹${total} ਦੀ ਰਕਮ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀ ਗਈ। ਫਿਰ A ਨੇ B ਨੂੰ ₹${m} ਦਿੱਤੇ। ਹੁਣ ਉਨ੍ਹਾਂ ਕੋਲ ਮੌਜੂਦ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-405": return t(
      `Two boxes A and B initially contained ${total} pencils in all. After ${a} pencils were added to A, the ratio A:B became ${end}. ${originally}`,
      `दो डिब्बों A और B में शुरू में कुल ${total} पेंसिलें थीं। A में ${a} पेंसिलें और रखने पर पेंसिलों की संख्या का अनुपात A:B = ${end} हो गया। ${originally}`,
      `ਦੋ ਡੱਬਿਆਂ A ਅਤੇ B ਵਿੱਚ ਸ਼ੁਰੂ ਵਿੱਚ ਕੁੱਲ ${total} ਪੈਨਸਿਲਾਂ ਸਨ। A ਵਿੱਚ ${a} ਪੈਨਸਿਲਾਂ ਹੋਰ ਰੱਖਣ ਨਾਲ ਪੈਨਸਿਲਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ A:B = ${end} ਹੋ ਗਿਆ। ${originally}`);
    case "RAP-QL-406": return t(
      `Two teams A and B have ${total} members in all. After ${m} members move from A to B, the ratio of team sizes is ${end}. What was the ratio A:B before the move?`,
      `दो टीमों A और B में कुल ${total} सदस्य हैं। A के ${m} सदस्य B में चले गए तो सदस्यों की संख्या का अनुपात A:B = ${end} हो गया। पहले यह अनुपात क्या था?`,
      `ਦੋ ਟੀਮਾਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ${total} ਮੈਂਬਰ ਹਨ। A ਦੇ ${m} ਮੈਂਬਰ B ਵਿੱਚ ਚਲੇ ਗਏ ਤਾਂ ਮੈਂਬਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ A:B = ${end} ਹੋ ਗਿਆ। ਪਹਿਲਾਂ ਇਹ ਅਨੁਪਾਤ ਕੀ ਸੀ?`);
    case "RAP-QL-410": return t(
      `A and B have savings totalling ₹${total} in the ratio ${start}. Each saves another ₹${v.commonAdd}. What is the new ratio of their savings?`,
      `A और B की कुल बचत ₹${total} है। उनकी बचत का अनुपात ${start} है। दोनों ने अलग-अलग ₹${v.commonAdd} और बचाए। अब उनकी बचत का अनुपात क्या है?`,
      `A ਅਤੇ B ਦੀ ਕੁੱਲ ਬੱਚਤ ₹${total} ਹੈ। ਉਨ੍ਹਾਂ ਦੀ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ ${start} ਹੈ। ਦੋਵਾਂ ਨੇ ਆਪੋ-ਆਪਣੀ ਬੱਚਤ ਵਿੱਚ ₹${v.commonAdd} ਹੋਰ ਜੋੜੇ। ਹੁਣ ਉਨ੍ਹਾਂ ਦੀ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    case "RAP-QL-411": return t(
      `Two rolls of fabric A and B have a combined length of ${total} metres. Their lengths are in the ratio ${start}. After ${v.commonRemove} metres are cut from each roll, what is the ratio of the remaining lengths?`,
      `कपड़े के दो थानों A और B की कुल लंबाई ${total} मीटर है। उनकी लंबाइयों का अनुपात ${start} है। हर थान से ${v.commonRemove} मीटर कपड़ा काटने पर बची हुई लंबाइयों का अनुपात क्या होगा?`,
      `ਕੱਪੜੇ ਦੇ ਦੋ ਥਾਨਾਂ A ਅਤੇ B ਦੀ ਕੁੱਲ ਲੰਬਾਈ ${total} ਮੀਟਰ ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ${start} ਹੈ। ਹਰੇਕ ਥਾਨ ਵਿੱਚੋਂ ${v.commonRemove} ਮੀਟਰ ਕੱਪੜਾ ਕੱਟਣ ਮਗਰੋਂ ਬਚੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੋਵੇਗਾ?`);
    case "RAP-QL-412": return t(
      `Two nurseries A and B have ${total} saplings in the ratio ${start}. Only A receives another ${a} saplings. What is the new ratio of saplings in A to those in B?`,
      `दो नर्सरियों A और B में कुल ${total} पौधे ${start} के अनुपात में हैं। केवल A में ${a} और पौधे आए। अब पौधों की संख्या का अनुपात A:B क्या है?`,
      `ਦੋ ਨਰਸਰੀਆਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ${total} ਬੂਟੇ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। ਸਿਰਫ਼ A ਵਿੱਚ ${a} ਬੂਟੇ ਹੋਰ ਆਏ। ਹੁਣ ਬੂਟਿਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-413": return t(
      `A shop has ${total} notebooks of brands A and B in the ratio ${start}. It sells ${y} notebooks of brand B and none of brand A. What is the ratio A:B in the remaining stock?`,
      `एक दुकान में A और B ब्रांड की कुल ${total} कॉपियाँ ${start} के अनुपात में हैं। केवल B ब्रांड की ${y} कॉपियाँ बिकीं। बची हुई कॉपियों का अनुपात A:B क्या है?`,
      `ਇੱਕ ਦੁਕਾਨ ਵਿੱਚ A ਅਤੇ B ਬ੍ਰਾਂਡ ਦੀਆਂ ਕੁੱਲ ${total} ਕਾਪੀਆਂ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। ਸਿਰਫ਼ B ਬ੍ਰਾਂਡ ਦੀਆਂ ${y} ਕਾਪੀਆਂ ਵਿਕੀਆਂ। ਬਚੀਆਂ ਕਾਪੀਆਂ ਦਾ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-414": return t(
      `Vessels A and B contain ${total} litres of milk in the ratio ${start}. Someone pours ${m} litres from A into B. What is the new ratio of milk in A to milk in B?`,
      `दो बर्तनों A और B में कुल ${total} लीटर दूध ${start} के अनुपात में है। A से ${m} लीटर दूध निकालकर B में डाल दिया गया। अब दूध की मात्रा का अनुपात A:B क्या है?`,
      `ਦੋ ਭਾਂਡਿਆਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ${total} ਲੀਟਰ ਦੁੱਧ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ। A ਵਿੱਚੋਂ ${m} ਲੀਟਰ ਦੁੱਧ ਕੱਢ ਕੇ B ਵਿੱਚ ਪਾ ਦਿੱਤਾ ਗਿਆ। ਹੁਣ ਦੁੱਧ ਦੀ ਮਾਤਰਾ ਦਾ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-415": return t(
      `A company has ${total} employees across branches A and B in the ratio ${start}. It transfers ${m} employees from B to A. What is the new staff ratio A:B?`,
      `एक कंपनी की शाखाओं A और B में कुल ${total} कर्मचारी ${start} के अनुपात में हैं। B से ${m} कर्मचारियों का तबादला A में हुआ। अब कर्मचारियों की संख्या का अनुपात A:B क्या है?`,
      `ਇੱਕ ਕੰਪਨੀ ਦੀਆਂ ਸ਼ਾਖਾਵਾਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ${total} ਕਰਮਚਾਰੀ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। B ਤੋਂ ${m} ਕਰਮਚਾਰੀਆਂ ਦੀ ਬਦਲੀ A ਵਿੱਚ ਹੋ ਗਈ। ਹੁਣ ਕਰਮਚਾਰੀਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-416": return t(
      `Accounts A and B held ₹${total} in all. A deposit of ₹${a} into A changed the ratio of the balances to ${end}. What was the ratio A:B before the deposit?`,
      `खातों A और B में कुल ₹${total} थे। खाते A में ₹${a} जमा करने पर दोनों खातों की राशियों का अनुपात ${end} हो गया। जमा करने से पहले अनुपात A:B क्या था?`,
      `ਖਾਤਿਆਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ₹${total} ਸਨ। ਖਾਤੇ A ਵਿੱਚ ₹${a} ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਨਾਲ ਦੋਵਾਂ ਖਾਤਿਆਂ ਦੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ${end} ਹੋ ਗਿਆ। ਰਕਮ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਅਨੁਪਾਤ A:B ਕੀ ਸੀ?`);
    case "RAP-QL-417": return t(
      `Two shelves A and B held ${total} books altogether. After ${y} books were removed from B, the ratio A:B became ${end}. ${originally}`,
      `दो अलमारियों A और B में कुल ${total} पुस्तकें थीं। B से ${y} पुस्तकें निकालने पर पुस्तकों की संख्या का अनुपात A:B = ${end} हो गया। ${originally}`,
      `ਦੋ ਅਲਮਾਰੀਆਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ${total} ਕਿਤਾਬਾਂ ਸਨ। B ਵਿੱਚੋਂ ${y} ਕਿਤਾਬਾਂ ਕੱਢਣ ਨਾਲ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ A:B = ${end} ਹੋ ਗਿਆ। ${originally}`);
    case "RAP-QL-418": return t(
      `Tanks A and B hold a total of ${total} litres of water. After ${m} litres flow from A into B, the ratio A:B is ${end}. ${originally}`,
      `टंकियों A और B में कुल ${total} लीटर पानी है। A से ${m} लीटर पानी B में डालने पर पानी की मात्रा का अनुपात A:B = ${end} हो गया। ${originally}`,
      `ਟੈਂਕੀਆਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ${total} ਲੀਟਰ ਪਾਣੀ ਹੈ। A ਵਿੱਚੋਂ ${m} ਲੀਟਰ ਪਾਣੀ B ਵਿੱਚ ਪਾਉਣ ਨਾਲ ਪਾਣੀ ਦੀ ਮਾਤਰਾ ਦਾ ਅਨੁਪਾਤ A:B = ${end} ਹੋ ਗਿਆ। ${originally}`);
    case "RAP-QL-419": return t(
      `Two courses A and B have ${total} students in the ratio ${start}. First ${a} new students enrol in A. Then ${y} students withdraw from B. What is the final enrolment ratio A:B?`,
      `दो पाठ्यक्रमों A और B में कुल ${total} विद्यार्थी ${start} के अनुपात में हैं। पहले A में ${a} नए विद्यार्थियों ने प्रवेश लिया। फिर B के ${y} विद्यार्थियों ने पढ़ाई छोड़ दी। अब विद्यार्थियों की संख्या का अनुपात A:B क्या है?`,
      `ਦੋ ਕੋਰਸਾਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ${total} ਵਿਦਿਆਰਥੀ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। ਪਹਿਲਾਂ A ਵਿੱਚ ${a} ਨਵੇਂ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਦਾਖ਼ਲਾ ਲਿਆ। ਫਿਰ B ਦੇ ${y} ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਕੋਰਸ ਛੱਡ ਦਿੱਤਾ। ਹੁਣ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-420": return t(
      `Two orchards A and B have ${total} fruit trees in the ratio ${start}. Workers plant ${a} more trees in A and ${b} more in B. What is the new ratio of trees in A to trees in B?`,
      `दो बागों A और B में कुल ${total} फलदार पेड़ ${start} के अनुपात में हैं। A में ${a} और B में ${b} नए पेड़ लगाए गए। अब पेड़ों की संख्या का अनुपात A:B क्या है?`,
      `ਦੋ ਬਾਗਾਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ${total} ਫਲਦਾਰ ਰੁੱਖ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। A ਵਿੱਚ ${a} ਅਤੇ B ਵਿੱਚ ${b} ਨਵੇਂ ਰੁੱਖ ਲਾਏ ਗਏ। ਹੁਣ ਰੁੱਖਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-421": return t(
      `A dealer has ${total} bags of wheat in two stores A and B in the ratio ${start}. The dealer sells ${x} bags from A and ${y} from B. What is the ratio A:B of the remaining bags?`,
      `एक व्यापारी के गोदामों A और B में गेहूँ की कुल ${total} बोरियाँ ${start} के अनुपात में हैं। उसने A से ${x} और B से ${y} बोरियाँ बेच दीं। बची हुई बोरियों का अनुपात A:B क्या है?`,
      `ਇੱਕ ਵਪਾਰੀ ਦੇ ਗੋਦਾਮਾਂ A ਅਤੇ B ਵਿੱਚ ਕਣਕ ਦੀਆਂ ਕੁੱਲ ${total} ਬੋਰੀਆਂ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। ਉਸ ਨੇ A ਵਿੱਚੋਂ ${x} ਅਤੇ B ਵਿੱਚੋਂ ${y} ਬੋਰੀਆਂ ਵੇਚ ਦਿੱਤੀਆਂ। ਬਚੀਆਂ ਬੋਰੀਆਂ ਦਾ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-422": return t(
      `A and B have ₹${total} between them in the ratio ${start}. Each receives the same bonus, changing the ratio to ${end}. How much does each receive?`,
      `A और B के पास कुल ₹${total} हैं। उनकी राशियों का अनुपात ${start} है। दोनों को बराबर बोनस मिलने पर यह अनुपात ${end} हो गया। प्रत्येक को कितने रुपये का बोनस मिला?`,
      `A ਅਤੇ B ਕੋਲ ਕੁੱਲ ₹${total} ਹਨ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ${start} ਹੈ। ਦੋਵਾਂ ਨੂੰ ਬਰਾਬਰ ਬੋਨਸ ਮਿਲਣ ਨਾਲ ਇਹ ਅਨੁਪਾਤ ${end} ਹੋ ਗਿਆ। ਹਰੇਕ ਨੂੰ ਕਿੰਨੇ ਰੁਪਏ ਬੋਨਸ ਮਿਲਿਆ?`);
    case "RAP-QL-423": return t(
      `Two accounts A and B hold ₹${total} in the ratio ${start}. A transfer from A to B changes the ratio to ${end}. How much was transferred?`,
      `खातों A और B में कुल ₹${total} हैं। दोनों खातों की राशियों का अनुपात ${start} है। A से B में कुछ रुपये भेजने पर यह अनुपात ${end} हो गया। कितने रुपये भेजे गए?`,
      `ਖਾਤਿਆਂ A ਅਤੇ B ਵਿੱਚ ਕੁੱਲ ₹${total} ਹਨ। ਦੋਵਾਂ ਖਾਤਿਆਂ ਦੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ${start} ਹੈ। A ਵਿੱਚੋਂ ਕੁਝ ਰੁਪਏ B ਵਿੱਚ ਭੇਜਣ ਨਾਲ ਇਹ ਅਨੁਪਾਤ ${end} ਹੋ ਗਿਆ। ਕਿੰਨੇ ਰੁਪਏ ਭੇਜੇ ਗਏ?`);
    case "RAP-QL-424": return t(
      `A school has ${total} students. The ratio of boys to girls is ${start}. If ${b} more girls join and the number of boys stays the same, what is the new ratio of boys to girls?`,
      `एक विद्यालय में कुल ${total} विद्यार्थी हैं। लड़कों और लड़कियों की संख्या का अनुपात ${start} है। लड़कों की संख्या वही रहती है और ${b} नई लड़कियाँ प्रवेश लेती हैं। अब लड़कों और लड़कियों की संख्या का अनुपात क्या है?`,
      `ਇੱਕ ਸਕੂਲ ਵਿੱਚ ਕੁੱਲ ${total} ਵਿਦਿਆਰਥੀ ਹਨ। ਮੁੰਡਿਆਂ ਅਤੇ ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${start} ਹੈ। ਮੁੰਡਿਆਂ ਦੀ ਗਿਣਤੀ ਉਹੀ ਰਹਿੰਦੀ ਹੈ ਅਤੇ ${b} ਹੋਰ ਕੁੜੀਆਂ ਦਾਖ਼ਲਾ ਲੈਂਦੀਆਂ ਹਨ। ਹੁਣ ਮੁੰਡਿਆਂ ਅਤੇ ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    case "RAP-QL-425": return t(
      `A shop has ${total} pens of types A and B in the ratio ${start}. It sells ${y} pens, all of type B. What is the ratio A:B of the pens left?`,
      `एक दुकान में A और B प्रकार के कुल ${total} पेन ${start} के अनुपात में हैं। बिके हुए सभी ${y} पेन B प्रकार के थे। बचे हुए पेन का अनुपात A:B क्या है?`,
      `ਇੱਕ ਦੁਕਾਨ ਵਿੱਚ A ਅਤੇ B ਕਿਸਮ ਦੇ ਕੁੱਲ ${total} ਪੈੱਨ ${start} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। ਵਿਕੇ ਹੋਏ ਸਾਰੇ ${y} ਪੈੱਨ B ਕਿਸਮ ਦੇ ਸਨ। ਬਚੇ ਹੋਏ ਪੈੱਨਾਂ ਦਾ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-426": return t(
      `Two clubs A and B have ${total} supporters in the ratio ${start}. If ${m} supporters switch from B to A, what is the new ratio of supporters of A to supporters of B?`,
      `दो क्लबों A और B के कुल ${total} समर्थक हैं। उनकी संख्या का अनुपात ${start} है। B के ${m} समर्थक अब A का समर्थन करने लगे। समर्थकों की संख्या का नया अनुपात A:B क्या है?`,
      `ਦੋ ਕਲੱਬਾਂ A ਅਤੇ B ਦੇ ਕੁੱਲ ${total} ਸਮਰਥਕ ਹਨ। ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${start} ਹੈ। B ਦੇ ${m} ਸਮਰਥਕ ਹੁਣ A ਦਾ ਸਮਰਥਨ ਕਰਨ ਲੱਗ ਪਏ। ਸਮਰਥਕਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਨਵਾਂ ਅਨੁਪਾਤ A:B ਕੀ ਹੈ?`);
    case "RAP-QL-427": return t(
      `Two clubs A and B have ${total} supporters in all. After ${m} supporters switched from B to A, the ratio A:B became ${end}. What was the ratio of supporters before the switch?`,
      `दो क्लबों A और B के कुल ${total} समर्थक हैं। B के ${m} समर्थक जब A का समर्थन करने लगे तो समर्थकों की संख्या का अनुपात A:B = ${end} हो गया। इससे पहले यह अनुपात क्या था?`,
      `ਦੋ ਕਲੱਬਾਂ A ਅਤੇ B ਦੇ ਕੁੱਲ ${total} ਸਮਰਥਕ ਹਨ। ਜਦੋਂ B ਦੇ ${m} ਸਮਰਥਕ A ਦਾ ਸਮਰਥਨ ਕਰਨ ਲੱਗ ਪਏ ਤਾਂ ਸਮਰਥਕਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ A:B = ${end} ਹੋ ਗਿਆ। ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਇਹ ਅਨੁਪਾਤ ਕੀ ਸੀ?`);
    case "RAP-QL-428": return t(
      `A and B have ₹${total} in the ratio ${start}. A spends ₹${x} and B earns ₹${b}. What is the ratio of the amounts they now have?`,
      `A और B के पास कुल ₹${total} हैं। उनकी राशियों का अनुपात ${start} है। A ने ₹${x} खर्च किए और B ने ₹${b} कमाए। अब उनकी राशियों का अनुपात क्या है?`,
      `A ਅਤੇ B ਕੋਲ ਕੁੱਲ ₹${total} ਹਨ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ${start} ਹੈ। A ਨੇ ₹${x} ਖ਼ਰਚੇ ਅਤੇ B ਨੇ ₹${b} ਕਮਾਏ। ਹੁਣ ਉਨ੍ਹਾਂ ਦੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    case "RAP-QL-429": return t(
      `After ₹${a} is deposited into account A, its balance is ₹${v.finalValueA}. The balances in A and B are now in the ratio ${end}. Account B was unchanged. How much did the two accounts hold together before the deposit?`,
      `खाते A में ₹${a} जमा करने के बाद उसमें ₹${v.finalValueA} हो गए। अब खातों A और B की राशियों का अनुपात ${end} है। खाते B की राशि नहीं बदली। जमा करने से पहले दोनों खातों में कुल कितने रुपये थे?`,
      `ਖਾਤੇ A ਵਿੱਚ ₹${a} ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਮਗਰੋਂ ਇਸ ਵਿੱਚ ₹${v.finalValueA} ਹੋ ਗਏ। ਹੁਣ ਖਾਤਿਆਂ A ਅਤੇ B ਦੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ${end} ਹੈ। ਖਾਤੇ B ਦੀ ਰਕਮ ਨਹੀਂ ਬਦਲੀ। ਰਕਮ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਦੋਵਾਂ ਖਾਤਿਆਂ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਰੁਪਏ ਸਨ?`);
    default: return undefined;
  }
}
