// Display only. Keep the published markdown and the saved-story shape unchanged.
const SECTION_LABELS = {
  background: new Set(["background", "पृष्ठभूमि", "ਪਿਛੋਕੜ"]),
  why: new Set(["why it matters", "यह क्यों महत्वपूर्ण है", "ਇਹ ਕਿਉਂ ਮਹੱਤਵਪੂਰਨ ਹੈ"]),
  revision: new Set(["revision note", "what to remember", "पुनरावृत्ति नोट", "क्या याद रखें", "ਦੁਹਰਾਈ ਨੋਟ", "ਕੀ ਯਾਦ ਰੱਖਣਾ ਹੈ"]),
};

export function storySectionKind(label: string) {
  const normalized = label.normalize("NFC").trim().toLowerCase();
  for (const kind of ["background", "why", "revision"] as const) {
    if (SECTION_LABELS[kind].has(normalized)) return kind;
  }
  return "other";
}

export function studentStoryDetails(sections: readonly { label: string; text: string }[]) {
  let revision = "";
  const background: { label: string; text: string }[] = [];
  for (const item of sections) {
    const text = item.text.trim();
    if (!text) continue;
    const kind = storySectionKind(item.label);
    if (kind === "why") continue;
    if (kind === "revision") {
      if (!revision) revision = text;
    } else {
      background.push({ label: item.label, text });
    }
  }
  return { revision, background };
}

const NUMBER = String.raw`[\p{Nd}]+(?:[.,][\p{Nd}]+)*`;
const SCALE = "(?:crore|lakh|million|billion|trillion|करोड़|लाख|मिलियन|अरब|ਕਰੋੜ|ਲੱਖ|ਮਿਲੀਅਨ|ਅਰਬ)";
const MONTH = "(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?|जनवरी|फ़रवरी|फरवरी|मार्च|अप्रैल|मई|जून|जुलाई|अगस्त|सितंबर|अक्टूबर|नवंबर|दिसंबर|ਜਨਵਰੀ|ਫ਼ਰਵਰੀ|ਫਰਵਰੀ|ਮਾਰਚ|ਅਪ੍ਰੈਲ|ਮਈ|ਜੂਨ|ਜੁਲਾਈ|ਅਗਸਤ|ਸਤੰਬਰ|ਅਕਤੂਬਰ|ਨਵੰਬਰ|ਦਸੰਬਰ)";
const FACT = new RegExp(String.raw`(?<![\p{L}\p{M}\p{Nd}])(?:[+−-]?${NUMBER}\s*(?:%|प्रतिशत|ਫ਼ੀਸਦੀ|ਫੀਸਦੀ)|(?:₹|\$|€|£|USD\s+|INR\s+)\s*${NUMBER}(?:\s+${SCALE})?|\p{Nd}{1,2}\s+${MONTH}(?:\s+\p{Nd}{4})?|\p{Nd}{4}[–-]\p{Nd}{2,4})(?![\p{L}\p{M}\p{Nd}])`, "giu");

type Highlight = { text: string; bold: boolean };

/** Recognition, not rewriting: explicit emphasis wins; old bullets get at most two clear numeric highlights. */
export function factHighlights(text: string, auto = true): Highlight[] {
  const explicit = [...text.matchAll(/(?<![\\*])\*\*([^*\n]+)\*\*(?!\*)/g)].filter((match) => match[1]!.trim());
  const matches = explicit.length || !auto ? explicit : [...text.matchAll(FACT)].slice(0, 2);
  const parts: Highlight[] = [];
  let offset = 0;
  for (const match of matches) {
    const index = match.index!;
    if (offset < index) parts.push({ text: text.slice(offset, index), bold: false });
    parts.push({ text: explicit.length ? match[1]! : match[0], bold: true });
    offset = index + match[0].length;
  }
  if (offset < text.length) parts.push({ text: text.slice(offset), bold: false });
  return parts;
}
