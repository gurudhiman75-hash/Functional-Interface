// Preferred Hindi and Punjabi wording for terms that come up daily. Sent to the outside AI so
// the same word is used every day. Edit freely: a native reader's corrections belong here.
export const GLOSSARY: Array<{ en: string; hi: string; pa: string }> = [
  { en: 'repo rate', hi: 'रेपो दर', pa: 'ਰੈਪੋ ਦਰ' },
  { en: 'reverse repo rate', hi: 'रिवर्स रेपो दर', pa: 'ਰਿਵਰਸ ਰੈਪੋ ਦਰ' },
  { en: 'Bank Rate', hi: 'बैंक दर', pa: 'ਬੈਂਕ ਦਰ' },
  { en: 'Cash Reserve Ratio (CRR)', hi: 'नकद आरक्षित अनुपात (सीआरआर)', pa: 'ਨਕਦ ਰਿਜ਼ਰਵ ਅਨੁਪਾਤ (ਸੀਆਰਆਰ)' },
  { en: 'Statutory Liquidity Ratio (SLR)', hi: 'वैधानिक तरलता अनुपात (एसएलआर)', pa: 'ਸਟੈਚੂਟਰੀ ਲਿਕੁਇਡਿਟੀ ਅਨੁਪਾਤ (ਐਸਐਲਆਰ)' },
  { en: 'inflation', hi: 'मुद्रास्फीति', pa: 'ਮਹਿੰਗਾਈ' },
  { en: 'GDP', hi: 'सकल घरेलू उत्पाद (जीडीपी)', pa: 'ਕੁੱਲ ਘਰੇਲੂ ਉਤਪਾਦ (ਜੀਡੀਪੀ)' },
  { en: 'redemption (of a bond)', hi: 'मोचन', pa: 'ਰੀਡੈਂਪਸ਼ਨ (ਬਾਂਡ ਦੀ ਮਿਆਦ ਪੂਰੀ ਹੋਣ ਤੇ ਭੁਗਤਾਨ)' },
  { en: 'Sovereign Gold Bond', hi: 'सॉवरेन गोल्ड बॉन्ड', pa: 'ਸਾਵਰੇਨ ਗੋਲਡ ਬਾਂਡ' },
  { en: 'Cabinet', hi: 'मंत्रिमंडल', pa: 'ਮੰਤਰੀ ਮੰਡਲ' },
  { en: 'Bill', hi: 'विधेयक', pa: 'ਬਿੱਲ' },
  { en: 'ordinance', hi: 'अध्यादेश', pa: 'ਆਰਡੀਨੈਂਸ' },
  { en: 'Supreme Court', hi: 'उच्चतम न्यायालय', pa: 'ਸੁਪਰੀਮ ਕੋਰਟ' },
  { en: 'High Court', hi: 'उच्च न्यायालय', pa: 'ਹਾਈ ਕੋਰਟ' },
  { en: 'Lok Sabha / Rajya Sabha', hi: 'लोकसभा / राज्यसभा', pa: 'ਲੋਕ ਸਭਾ / ਰਾਜ ਸਭਾ' },
  { en: 'delimitation', hi: 'परिसीमन', pa: 'ਹੱਦਬੰਦੀ' },
  { en: "women's reservation", hi: 'महिला आरक्षण', pa: 'ਮਹਿਲਾ ਰਿਜ਼ਰਵੇਸ਼ਨ' },
  { en: 'MoU', hi: 'समझौता ज्ञापन', pa: 'ਸਮਝੌਤਾ ਪੱਤਰ (ਐਮਓਯੂ)' },
  { en: 'bilateral', hi: 'द्विपक्षीय', pa: 'ਦੁਵੱਲਾ' },
  { en: 'summit', hi: 'शिखर सम्मेलन', pa: 'ਸਿਖਰ ਸੰਮੇਲਨ' },
  { en: 'sailing (the sport)', hi: 'नौकायन', pa: 'ਬਾਦਬਾਨੀ ਕਿਸ਼ਤੀ ਮੁਕਾਬਲਾ (ਸੇਲਿੰਗ)' },
  { en: 'election', hi: 'चुनाव', pa: 'ਚੋਣ' },
  { en: 'scheme', hi: 'योजना', pa: 'ਯੋਜਨਾ' },
  { en: 'award', hi: 'पुरस्कार', pa: 'ਪੁਰਸਕਾਰ' },
];

export const glossaryLines = () => GLOSSARY.map((entry) => `${entry.en} = ${entry.hi} (Hindi) = ${entry.pa} (Punjabi)`).join('\n');
