import type { Rap002Parameters } from "./types";

type Text = [string, string, string];

// Each introduction defines the quantity represented by each letter.
const settings: Record<string, Text> = {
  "RAP-QL-201": ["For the monthly sales of four branches,", "चार शाखाओं की मासिक बिक्री के अनुपात", "ਚਾਰ ਸ਼ਾਖਾਵਾਂ ਦੀ ਮਹੀਨਾਵਾਰ ਵਿਕਰੀ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-202": ["A fund is divided among four districts. The ratios of the amounts received are", "एक राशि चार ज़िलों में बाँटी गई। उन्हें मिली राशियों के अनुपात", "ਇੱਕ ਰਕਮ ਚਾਰ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਵੰਡੀ ਗਈ। ਉਨ੍ਹਾਂ ਨੂੰ ਮਿਲੀਆਂ ਰਕਮਾਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-203": ["For the quantities of wheat processed by four mills in a day,", "चार मिलों में एक दिन में पीसे गए गेहूँ की मात्राओं के अनुपात", "ਚਾਰ ਮਿੱਲਾਂ ਵਿੱਚ ਇੱਕ ਦਿਨ ਦੌਰਾਨ ਪੀਸੀ ਗਈ ਕਣਕ ਦੀਆਂ ਮਾਤਰਾਵਾਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-204": ["Four partners invest in a business. The ratios of their investments are", "चार साझेदारों ने एक व्यवसाय में पूँजी लगाई। उनके निवेश के अनुपात", "ਚਾਰ ਭਾਈਵਾਲਾਂ ਨੇ ਇੱਕ ਕਾਰੋਬਾਰ ਵਿੱਚ ਪੂੰਜੀ ਲਾਈ। ਉਨ੍ਹਾਂ ਵੱਲੋਂ ਲਾਈਆਂ ਰਕਮਾਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-205": ["Four factories make the same product. For their daily outputs,", "चार कारखानों में एक ही वस्तु बनती है। उनके दैनिक उत्पादन के अनुपात", "ਚਾਰ ਕਾਰਖਾਨਿਆਂ ਵਿੱਚ ਇੱਕੋ ਵਸਤੂ ਬਣਦੀ ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਰੋਜ਼ਾਨਾ ਉਤਪਾਦਨ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-206": ["B, C and D share a bonus. The ratios of their shares are", "B, C और D में बोनस बाँटा गया। उनके हिस्सों के अनुपात", "B, C ਅਤੇ D ਵਿੱਚ ਬੋਨਸ ਵੰਡਿਆ ਗਿਆ। ਉਨ੍ਹਾਂ ਦੇ ਹਿੱਸਿਆਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-207": ["For the monthly savings of A, B and C,", "A, B और C की मासिक बचत के अनुपात", "A, B ਅਤੇ C ਦੀ ਮਹੀਨਾਵਾਰ ਬੱਚਤ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-208": ["Several schools share a sports grant. The amounts received are in the ratios", "खेलों के लिए मिली राशि स्कूलों में बाँटी गई। स्कूलों को मिली राशियों के अनुपात", "ਖੇਡਾਂ ਲਈ ਮਿਲੀ ਰਕਮ ਸਕੂਲਾਂ ਵਿੱਚ ਵੰਡੀ ਗਈ। ਸਕੂਲਾਂ ਨੂੰ ਮਿਲੀਆਂ ਰਕਮਾਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-209": ["A, B and C divide a profit. The ratios of their shares are", "A, B और C में लाभ बाँटा गया। उनके हिस्सों के अनुपात", "A, B ਅਤੇ C ਵਿੱਚ ਮੁਨਾਫ਼ਾ ਵੰਡਿਆ ਗਿਆ। ਉਨ੍ਹਾਂ ਦੇ ਹਿੱਸਿਆਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-210": ["A, B and C contribute to a relief fund. The ratios of their contributions are", "A, B और C ने एक राहत कोष में दान दिया। उनकी दान राशियों के अनुपात", "A, B ਅਤੇ C ਨੇ ਇੱਕ ਰਾਹਤ ਫੰਡ ਵਿੱਚ ਦਾਨ ਦਿੱਤਾ। ਉਨ੍ਹਾਂ ਵੱਲੋਂ ਦਿੱਤੀਆਂ ਰਕਮਾਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-211": ["Three positive integers A, B and C have no common factor greater than 1. They satisfy", "A, B और C तीन धनात्मक पूर्णांक हैं। इनका महत्तम समापवर्तक 1 है। इनके अनुपात", "A, B ਅਤੇ C ਤਿੰਨ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਹਨ। ਇਨ੍ਹਾਂ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸਾਂਝਾ ਗੁਣਨਖੰਡ 1 ਹੈ। ਇਨ੍ਹਾਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-212": ["Four pumps run for an hour. For the volumes of water pumped,", "चार पंप एक घंटे तक चलते हैं। इस दौरान उनके द्वारा निकाले गए पानी की मात्राओं के अनुपात", "ਚਾਰ ਪੰਪ ਇੱਕ ਘੰਟਾ ਚੱਲਦੇ ਹਨ। ਇਸ ਸਮੇਂ ਦੌਰਾਨ ਉਨ੍ਹਾਂ ਵੱਲੋਂ ਕੱਢੇ ਗਏ ਪਾਣੀ ਦੀਆਂ ਮਾਤਰਾਵਾਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-213": ["Four positive numbers satisfy", "चार धनात्मक संख्याओं के अनुपात", "ਚਾਰ ਧਨਾਤਮਕ ਸੰਖਿਆਵਾਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-214": ["Four strips of cloth have lengths A, B, C and D. The ratios of their lengths are", "कपड़े की चार पट्टियों की लंबाइयों के अनुपात", "ਕੱਪੜੇ ਦੀਆਂ ਚਾਰ ਪੱਟੀਆਂ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-217": ["A recipe calls for three ingredients. The ingredients are weighed in the ratios", "एक व्यंजन में तीन चीज़ें मिलाई जाती हैं। उनके वज़न के अनुपात", "ਇੱਕ ਪਕਵਾਨ ਵਿੱਚ ਤਿੰਨ ਚੀਜ਼ਾਂ ਮਿਲਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਉਨ੍ਹਾਂ ਦੇ ਭਾਰ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-218": ["A school divides its pupils into four groups. For the numbers of pupils in these groups,", "एक विद्यालय में विद्यार्थियों को चार समूहों में बाँटा गया। इन समूहों में विद्यार्थियों की संख्या के अनुपात", "ਇੱਕ ਸਕੂਲ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਚਾਰ ਸਮੂਹਾਂ ਵਿੱਚ ਵੰਡਿਆ ਗਿਆ। ਇਨ੍ਹਾਂ ਸਮੂਹਾਂ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਦੇ ਅਨੁਪਾਤ"],
  "RAP-QL-219": ["For the monthly salaries of four employees,", "चार कर्मचारियों के मासिक वेतन के अनुपात", "ਚਾਰ ਕਰਮਚਾਰੀਆਂ ਦੀਆਂ ਮਹੀਨਾਵਾਰ ਤਨਖ਼ਾਹਾਂ ਦੇ ਅਨੁਪਾਤ"],
};

export function renderChainStem(p: Rap002Parameters) {
  const index = p.language === "en" ? 0 : p.language === "hi" ? 1 : 2;
  const t = (...words: Text) => words[index];
  const v = p.variables, id = p.questionLanguageId;
  const pair = String(v.targetPair ?? "");
  const missing = p.taskKind === "missingChainRatio";
  const relations = [];
  if (pair !== "BD") relations.push(`A:B = ${v.ratioA1}:${v.ratioB1}`);
  relations.push(`B:C = ${v.ratioB2}:${v.ratioC2}`);
  if (!missing && pair !== "AC") relations.push(`C:D = ${v.ratioC3}:${v.ratioD3}`);
  const facts = relations.slice(0, -1).join(", ") + t(" and ", " और ", " ਅਤੇ ") + relations.at(-1);
  const data = settings[id]![index] + " " + facts + t(".", " हैं।", " ਹਨ।");
  if (id === "RAP-QL-211") return data + t(" What is B in A:B:C?", " A:B:C में B का मान क्या है?", " A:B:C ਵਿੱਚ B ਦਾ ਮੁੱਲ ਕੀ ਹੈ?");
  const target = pair ? pair.split("").join(":") : "A:B:C:D";
  const ask = missing
    ? t("When A:B:C is written in the smallest possible whole numbers, what is the middle term B?",
        "A:B:C को सबसे छोटी पूर्ण संख्याओं में लिखने पर बीच का पद B क्या होगा?",
        "A:B:C ਨੂੰ ਸਭ ਤੋਂ ਛੋਟੀਆਂ ਪੂਰਨ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਲਿਖਣ ’ਤੇ ਵਿਚਕਾਰਲਾ ਪਦ B ਕੀ ਹੋਵੇਗਾ?")
    : t(`What is ${target} in its simplest form?`, `${target} का सरलतम रूप क्या है?`, `${target} ਦਾ ਸਰਲਤਮ ਰੂਪ ਕੀ ਹੈ?`);
  return `${data} ${ask}`;
}
