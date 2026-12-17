import notes from "./teacher-notes.json" with { type: "json" };
import copy from "./exam-wording.json" with { type: "json" };

const byTemplate = new Map(notes.flatMap(note => note.ids.map(id => [id, note] as const)));

export function teachingNote(id: string, language: "en" | "hi" | "pa") {
  const note = byTemplate.get(Number(id.slice(-3)));
  if (!note) throw new Error("Missing Partnership teaching note for " + id);
  return note[language];
}

export function examWording(id: string, language: "en" | "hi" | "pa", legacy = false) {
  const entry = copy[id as keyof typeof copy];
  if (!entry) throw new Error(`Missing Partnership wording for ${id}`);
  if (legacy) return entry[language];
  return { ...entry[language], reason: teachingNote(id, language) };
}
