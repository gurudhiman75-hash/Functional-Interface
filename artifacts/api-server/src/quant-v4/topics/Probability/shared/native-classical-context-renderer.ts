import { reverseStem } from "./classical-reverse";
import type { ProbabilityNativeLanguage } from "../multilingual-foundation";
import type { ProbabilityQuestion } from "./types";
import { rational, rationalText } from "./rational";

const num = (source: ProbabilityQuestion, key: string, fallback = 0): number => {
  const value = source.parameters[key];
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
};

const text = (source: ProbabilityQuestion, key: string, fallback = ""): string => {
  const value = source.parameters[key];
  return typeof value === "string" ? value : fallback;
};

const probabilityFraction = (source: ProbabilityQuestion): string => rationalText(rational(
  num(source, "probabilityNumerator"),
  num(source, "probabilityDenominator", 1),
));

function renderDirectProbabilityStem(
  source: ProbabilityQuestion,
  language: ProbabilityNativeLanguage,
): string | null {
  const total = num(source, "total");
  const favourable = num(source, "favourable");
  const scenario = text(source, "scenario");

  if (scenario === "DEFECTIVE_BULBS") {
    return language === "hi"
      ? `एक बैच में ${total} बल्ब हैं, जिनमें से ${favourable} खराब हैं। एक बल्ब यादृच्छिक रूप से चुना जाता है। उसके खराब होने की प्रायिकता क्या है?`
      : `ਇੱਕ ਬੈਚ ਵਿੱਚ ${total} ਬਲਬ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ${favourable} ਖਰਾਬ ਹਨ। ਇੱਕ ਬਲਬ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣਿਆ ਜਾਂਦਾ ਹੈ। ਉਸ ਦੇ ਖਰਾਬ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`;
  }
  if (scenario === "RED_BALLS") {
    return language === "hi"
      ? `एक बैग में ${total} गेंदें हैं, जिनमें से ${favourable} लाल हैं। एक गेंद यादृच्छिक रूप से निकाली जाती है। लाल गेंद निकलने की प्रायिकता क्या है?`
      : `ਇੱਕ ਬੈਗ ਵਿੱਚ ${total} ਗੇਂਦਾਂ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ${favourable} ਲਾਲ ਹਨ। ਇੱਕ ਗੇਂਦ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਕੱਢੀ ਜਾਂਦੀ ਹੈ। ਲਾਲ ਗੇਂਦ ਨਿਕਲਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`;
  }
  if (scenario === "MATHEMATICS_BOOKS") {
    return language === "hi"
      ? `एक शेल्फ पर ${total} किताबें हैं, जिनमें से ${favourable} गणित की किताबें हैं। एक किताब यादृच्छिक रूप से चुनी जाती है। गणित की किताब चुने जाने की प्रायिकता क्या है?`
      : `ਇੱਕ ਸ਼ੈਲਫ਼ ਉੱਤੇ ${total} ਕਿਤਾਬਾਂ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ${favourable} ਗਣਿਤ ਦੀਆਂ ਕਿਤਾਬਾਂ ਹਨ। ਇੱਕ ਕਿਤਾਬ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣੀ ਜਾਂਦੀ ਹੈ। ਗਣਿਤ ਦੀ ਕਿਤਾਬ ਚੁਣੇ ਜਾਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`;
  }
  return null;
}

function renderReverseFavourableStem(
  source: ProbabilityQuestion,
  language: ProbabilityNativeLanguage,
): string | null {
  const total = num(source, "total");
  const probability = probabilityFraction(source);
  const context = text(source, "context").toLowerCase();

  if (context === "winning tickets") {
    return language === "hi"
      ? `एक बॉक्स में ${total} लॉटरी टिकट हैं। एक टिकट यादृच्छिक रूप से निकालने पर इनाम मिलने की प्रायिकता ${probability} है। कितने टिकटों पर इनाम है?`
      : `ਇੱਕ ਬਾਕਸ ਵਿੱਚ ${total} ਲਾਟਰੀ ਟਿਕਟਾਂ ਹਨ। ਇੱਕ ਟਿਕਟ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਕੱਢਣ ਉੱਤੇ ਇਨਾਮ ਮਿਲਣ ਦੀ ਸੰਭਾਵਨਾ ${probability} ਹੈ। ਕਿੰਨੀਆਂ ਟਿਕਟਾਂ ਉੱਤੇ ਇਨਾਮ ਹੈ?`;
  }
  if (/defective bulbs?/u.test(context)) {
    return language === "hi"
      ? `एक बैच में ${total} बल्ब हैं। एक बल्ब यादृच्छिक रूप से चुनने पर उसके खराब होने की प्रायिकता ${probability} है। कितने बल्ब खराब हैं?`
      : `ਇੱਕ ਬੈਚ ਵਿੱਚ ${total} ਬਲਬ ਹਨ। ਇੱਕ ਬਲਬ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣਨ ਉੱਤੇ ਉਸ ਦੇ ਖਰਾਬ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ${probability} ਹੈ। ਕਿੰਨੇ ਬਲਬ ਖਰਾਬ ਹਨ?`;
  }
  if (/qualified candidates?/u.test(context)) {
    return language === "hi"
      ? `एक परीक्षा में ${total} अभ्यर्थी शामिल हुए। इन अभ्यर्थियों में से यादृच्छिक रूप से चुने गए एक अभ्यर्थी के अगले चरण के लिए योग्य होने की प्रायिकता ${probability} है। कितने अभ्यर्थी अगले चरण के लिए योग्य हैं?`
      : `ਇੱਕ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ${total} ਉਮੀਦਵਾਰ ਬੈਠੇ। ਇਨ੍ਹਾਂ ਉਮੀਦਵਾਰਾਂ ਵਿੱਚੋਂ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣੇ ਗਏ ਇੱਕ ਉਮੀਦਵਾਰ ਦੇ ਅਗਲੇ ਗੇੜ ਲਈ ਯੋਗ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ${probability} ਹੈ। ਕਿੰਨੇ ਉਮੀਦਵਾਰ ਅਗਲੇ ਗੇੜ ਲਈ ਯੋਗ ਹਨ?`;
  }
  if (/female employees?/u.test(context)) {
    return language === "hi"
      ? `एक कंपनी में ${total} कर्मचारी हैं। एक कर्मचारी यादृच्छिक रूप से चुनने पर उसके महिला होने की प्रायिकता ${probability} है। कंपनी में महिला कर्मचारियों की संख्या कितनी है?`
      : `ਇੱਕ ਕੰਪਨੀ ਵਿੱਚ ${total} ਕਰਮਚਾਰੀ ਹਨ। ਇੱਕ ਕਰਮਚਾਰੀ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣਨ ਉੱਤੇ ਉਸ ਦੇ ਮਹਿਲਾ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ${probability} ਹੈ। ਕੰਪਨੀ ਵਿੱਚ ਮਹਿਲਾ ਕਰਮਚਾਰੀਆਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`;
  }
  return null;
}

function renderReverseTotalStem(
  source: ProbabilityQuestion,
  language: ProbabilityNativeLanguage,
): string | null {
  const favourable = num(source, "favourable");
  const probability = probabilityFraction(source);
  const context = text(source, "context").toLowerCase();

  if (context === "winning tickets") {
    return language === "hi"
      ? `एक बॉक्स में रखे लॉटरी टिकटों में से ${favourable} पर इनाम है। एक टिकट यादृच्छिक रूप से निकालने पर इनाम मिलने की प्रायिकता ${probability} है। बॉक्स में कुल कितने टिकट हैं?`
      : `ਇੱਕ ਬਾਕਸ ਵਿੱਚ ਪਈਆਂ ਲਾਟਰੀ ਟਿਕਟਾਂ ਵਿੱਚੋਂ ${favourable} ਉੱਤੇ ਇਨਾਮ ਹੈ। ਇੱਕ ਟਿਕਟ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਕੱਢਣ ਉੱਤੇ ਇਨਾਮ ਮਿਲਣ ਦੀ ਸੰਭਾਵਨਾ ${probability} ਹੈ। ਬਾਕਸ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੀਆਂ ਟਿਕਟਾਂ ਹਨ?`;
  }
  if (/red balls?/u.test(context)) {
    return language === "hi"
      ? `एक बैग में ${favourable} लाल गेंदें हैं। यदि यादृच्छिक रूप से निकाली गई गेंद के लाल होने की प्रायिकता ${probability} है, तो बैग में कुल कितनी गेंदें हैं?`
      : `ਇੱਕ ਬੈਗ ਵਿੱਚ ${favourable} ਲਾਲ ਗੇਂਦਾਂ ਹਨ। ਜੇ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਕੱਢੀ ਗਈ ਗੇਂਦ ਦੇ ਲਾਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ${probability} ਹੈ, ਤਾਂ ਬੈਗ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੀਆਂ ਗੇਂਦਾਂ ਹਨ?`;
  }
  if (/approved loan applications?/u.test(context)) {
    return language === "hi"
      ? `एक बैंक ने पिछले महीने मिले ऋण आवेदनों में से ${favourable} मंजूर किए। उस महीने मिले आवेदनों में से बिना देखे चुने गए आवेदन के मंजूर होने की प्रायिकता ${probability} है। बैंक को कुल कितने आवेदन मिले थे?`
      : `ਇੱਕ ਬੈਂਕ ਨੇ ਪਿਛਲੇ ਮਹੀਨੇ ਮਿਲੀਆਂ ਕਰਜ਼ੇ ਦੀਆਂ ਅਰਜ਼ੀਆਂ ਵਿੱਚੋਂ ${favourable} ਮਨਜ਼ੂਰ ਕੀਤੀਆਂ। ਉਸ ਮਹੀਨੇ ਮਿਲੀਆਂ ਅਰਜ਼ੀਆਂ ਵਿੱਚੋਂ ਬਿਨਾਂ ਦੇਖੇ ਚੁਣੀ ਅਰਜ਼ੀ ਦੇ ਮਨਜ਼ੂਰ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ${probability} ਹੈ। ਬੈਂਕ ਨੂੰ ਕੁੱਲ ਕਿੰਨੀਆਂ ਅਰਜ਼ੀਆਂ ਮਿਲੀਆਂ ਸਨ?`;
  }
  if (/successful candidates?/u.test(context)) {
    return language === "hi"
      ? `एक परीक्षा में ${favourable} अभ्यर्थी उत्तीर्ण हुए। परीक्षा देने वालों में से एक अभ्यर्थी यादृच्छिक रूप से चुना जाता है। यदि उसके उत्तीर्ण होने की प्रायिकता ${probability} है, तो परीक्षा में कुल कितने अभ्यर्थी शामिल हुए थे?`
      : `ਇੱਕ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ${favourable} ਉਮੀਦਵਾਰ ਪਾਸ ਹੋਏ। ਪ੍ਰੀਖਿਆ ਦੇਣ ਵਾਲਿਆਂ ਵਿੱਚੋਂ ਇੱਕ ਉਮੀਦਵਾਰ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣਿਆ ਜਾਂਦਾ ਹੈ। ਜੇ ਉਸ ਦੇ ਪਾਸ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ${probability} ਹੈ, ਤਾਂ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਉਮੀਦਵਾਰ ਸ਼ਾਮਲ ਹੋਏ ਸਨ?`;
  }
  return null;
}

export function renderNativeClassicalContextStem(
  source: ProbabilityQuestion,
  language: ProbabilityNativeLanguage,
  current: string,
): string {
  if (source.solveMode === "findMissingEventCountFromProbability") return reverseStem(source.parameters, language);
  let rendered: string | null = null;
  if (source.solveMode === "findDirectProbability") rendered = renderDirectProbabilityStem(source, language);
  else if (source.solveMode === "findFavourableOutcomeCount") rendered = renderReverseFavourableStem(source, language);
  else if (source.solveMode === "findTotalOutcomeCount") rendered = renderReverseTotalStem(source, language);
  return rendered ?? current;
}
