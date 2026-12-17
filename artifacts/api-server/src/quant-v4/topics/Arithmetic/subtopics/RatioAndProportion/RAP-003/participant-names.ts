import type { Rap003Parameters } from "./types";

const names: Record<string, readonly [string, string]> = {
  Aman: ["अमन", "ਅਮਨ"], Bhavna: ["भावना", "ਭਾਵਨਾ"], Charu: ["चारु", "ਚਾਰੂ"],
  Ravi: ["रवि", "ਰਵੀ"], Sunita: ["सुनीता", "ਸੁਨੀਤਾ"], Karan: ["करण", "ਕਰਨ"],
  Meena: ["मीना", "ਮੀਨਾ"], Dev: ["देव", "ਦੇਵ"], Nisha: ["निशा", "ਨਿਸ਼ਾ"],
  Arjun: ["अर्जुन", "ਅਰਜੁਨ"], Kavita: ["कविता", "ਕਵਿਤਾ"], Rohan: ["रोहन", "ਰੋਹਨ"],
  Pooja: ["पूजा", "ਪੂਜਾ"], Vikas: ["विकास", "ਵਿਕਾਸ"], Neha: ["नेहा", "ਨੇਹਾ"],
  Sahil: ["साहिल", "ਸਾਹਿਲ"], Ritika: ["रितिका", "ਰਿਤਿਕਾ"], Mohit: ["मोहित", "ਮੋਹਿਤ"],
  Anita: ["अनीता", "ਅਨੀਤਾ"], Nitin: ["नितिन", "ਨਿਤਿਨ"], Seema: ["सीमा", "ਸੀਮਾ"],
  Gaurav: ["गौरव", "ਗੌਰਵ"], Priya: ["प्रिया", "ਪ੍ਰਿਆ"], Varun: ["वरुण", "ਵਰੁਣ"],
  Isha: ["ईशा", "ਈਸ਼ਾ"], Deepak: ["दीपक", "ਦੀਪਕ"], Renu: ["रेणु", "ਰੇਣੂ"],
  Suresh: ["सुरेश", "ਸੁਰੇਸ਼"], Lata: ["लता", "ਲਤਾ"], Manoj: ["मनोज", "ਮਨੋਜ"],
  Geeta: ["गीता", "ਗੀਤਾ"], Akash: ["आकाश", "ਆਕਾਸ਼"], Tanya: ["तान्या", "ਤਾਨਿਆ"],
  Harsh: ["हर्ष", "ਹਰਸ਼"], Komal: ["कोमल", "ਕੋਮਲ"], Vivek: ["विवेक", "ਵਿਵੇਕ"],
  Shreya: ["श्रेया", "ਸ਼੍ਰੇਆ"], Rahul: ["राहुल", "ਰਾਹੁਲ"], Maya: ["माया", "ਮਾਇਆ"],
  Anil: ["अनिल", "ਅਨਿਲ"], Preeti: ["प्रीति", "ਪ੍ਰੀਤੀ"], Tarun: ["तरुण", "ਤਰੁਣ"],
  Sonia: ["सोनिया", "ਸੋਨੀਆ"], Naveen: ["नवीन", "ਨਵੀਨ"], Rekha: ["रेखा", "ਰੇਖਾ"],
  Ajay: ["अजय", "ਅਜੈ"], Kirti: ["कीर्ति", "ਕੀਰਤੀ"], Mohan: ["मोहन", "ਮੋਹਨ"],
  Divya: ["दिव्या", "ਦਿਵਿਆ"],
};

// A/B/C in the template denote the people in the generated case. Other
// questions use those letters as algebraic quantities or as group labels.
export function participantLabelRenderer(p: Rap003Parameters) {
  const labels = new Map<string, string>();
  if (p.language !== "en") {
    for (const slot of ["A", "B", "C"]) {
      const raw = String(p.variables["person" + slot] ?? p.variables["object" + slot] ?? p.variables["candidate" + slot] ?? "");
      const translated = names[raw]?.[p.language === "hi" ? 0 : 1];
      if (translated) {
        labels.set(slot, translated);
        labels.set(raw, translated);
      } else if (p.variables["object" + slot] === raw && raw.endsWith(" " + slot)) {
        // The localized motion stem identifies an unnamed runner or vehicle by its letter.
        labels.set(raw, slot);
      }
    }
  }
  return (line: string) => {
    if (!labels.size) return line;
    // Keep names inside math in text mode. Preserve commands and unrelated identifiers.
    return line.split(/(\$\$[\s\S]*?\$\$)/g).map(part => {
      const inMath = part.startsWith("$$");
      return part.replace(/\\text\{([^{}]*)\}|\b(?:(?:Runner|Horse|Cyclist|Train|Car) [ABC]|[A-Za-z]+)\b/g, (token, argument?: string) => {
        if (argument !== undefined) {
          return "\\text{" + argument.replace(/\b(?:(?:Runner|Horse|Cyclist|Train|Car) [ABC]|[A-Za-z]+)\b/g, word => labels.get(word) ?? word) + "}";
        }
        const label = labels.get(token);
        return label && inMath && label.length > 1 ? `\\text{${label}}` : label ?? token;
      });
    }).join("");
  };
}
