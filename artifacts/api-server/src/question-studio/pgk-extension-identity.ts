// Keep identity checks independent of the question corpus and engine registry.
export function pgkExtensionKind(id: string): "GAP" | "MTF" | null {
  if (/^PGK-001-MTF-\d{3}-(EN|HI|PA)$/.test(id)) return "MTF";
  if (/^PGK-001-GAP-(?:\d{3}|[1-9]\d{3,})-(EN|HI|PA)$/.test(id)) return "GAP";
  return null;
}

export function hasPgkExtensionSeed(payload: Record<string, unknown>): boolean {
  const id = payload.questionId;
  if (typeof id !== "string" || !id.endsWith("-EN") || !pgkExtensionKind(id)) return false;
  return payload.packageId === "PGK-001" && payload.language === "en" &&
    payload.questionLanguageId === id && payload.canonicalProblemId === id.slice(0, -3) &&
    typeof payload.cpId === "string" && /^PGK-001-CP-\d{3}$/.test(payload.cpId) &&
    (!payload.selectedCpId || payload.selectedCpId === payload.cpId);
}
