type NativeLocale = "hi" | "pa";

export type GroupedApprovalItem = {
  itemId: string;
  expectedVersion: number;
  expectedStatus: "unreviewed" | "approved";
  languages: NativeLocale[];
};

const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function parseGroupedApprovalItems(input: unknown): GroupedApprovalItem[] | null {
  if (!Array.isArray(input) || input.length < 1 || input.length > 10) return null;
  const items: GroupedApprovalItem[] = [];
  const seen = new Set<string>();
  for (const item of input) {
    if (!item || typeof item !== "object" ||
      typeof item.itemId !== "string" || !idPattern.test(item.itemId) ||
      seen.has(item.itemId.toLowerCase()) ||
      !Number.isSafeInteger(item.expectedVersion) || item.expectedVersion < 1 ||
      (item.expectedStatus !== "unreviewed" && item.expectedStatus !== "approved") ||
      !Array.isArray(item.languages) || !item.languages.length || item.languages.length > 2 ||
      new Set(item.languages).size !== item.languages.length ||
      !item.languages.every((lang: unknown) => lang === "hi" || lang === "pa")) return null;
    seen.add(item.itemId.toLowerCase());
    items.push({
      itemId: item.itemId, expectedVersion: item.expectedVersion,
      expectedStatus: item.expectedStatus, languages: item.languages,
    });
  }
  return items;
}

export function assertGroupedSourceState(
  currentStatus: unknown, runStatus: unknown, expectedStatus: GroupedApprovalItem["expectedStatus"],
): string | null {
  if (runStatus !== "review" && runStatus !== "partially_approved" && runStatus !== "approved") {
    return "NATIVE_APPROVE_RUN_NOT_IN_REVIEW";
  }
  return currentStatus === expectedStatus ? null : "NATIVE_APPROVE_SOURCE_STATUS_CHANGED";
}

export function matchesGroupedApprovalLanguages(
  selected: readonly NativeLocale[], requested: unknown, supported: readonly string[],
): boolean {
  const all = ["hi", "pa"].filter(language =>
    supported.includes(language) && (!Array.isArray(requested) || requested.includes(language)));
  return all.length > 0 && selected.length === all.length &&
    all.every(language => selected.some(locale => locale === language));
}
