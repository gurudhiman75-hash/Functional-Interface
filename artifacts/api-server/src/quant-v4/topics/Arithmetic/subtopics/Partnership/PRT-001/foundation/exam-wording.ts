import copy from "./exam-wording.json" with { type: "json" };

export function examWording(id: string, language: "en" | "hi" | "pa") {
  const entry = copy[id as keyof typeof copy];
  if (!entry) throw new Error(`Missing Partnership wording for ${id}`);
  return entry[language];
}
