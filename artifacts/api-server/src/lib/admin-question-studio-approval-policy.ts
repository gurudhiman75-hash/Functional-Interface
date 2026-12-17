export type GeneratedItemApprovalMode = "question_bank" | "review_only";

export type GeneratedItemApprovalDisposition = Readonly<{
  mode: GeneratedItemApprovalMode;
  reason: string | null;
}>;

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function asText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

// Applies to existing review runs as well as new bank-only candidates.
export function isPunjabiBankPackage(value: unknown): boolean {
  const payload = asRecord(value);
  return [payload, asRecord(payload.generationContext)].some(
    source => asText(source.packageId).toUpperCase() === "PUN-001",
  );
}

export function supportsBankHandoffSource(value: unknown): boolean {
  const payload = asRecord(value);
  const language = asText(payload.language || payload.languageCode || "en");
  return isPunjabiBankPackage(payload) ? language === "pa" : language === "en";
}

/**
 * Review-only approval is intentionally narrow. Both lifecycle flags must be
 * explicitly present so incomplete or legacy payloads continue through the
 * established Question Bank conversion and eligibility checks.
 */
export function getGeneratedItemApprovalDisposition(
  value: unknown,
  options: { manualApproval?: boolean } = {},
): GeneratedItemApprovalDisposition {
  // Explicit, authenticated administrator approval supersedes chapter-level
  // storage locks. Ordinary callers still see the original chapter disposition.
  if (options.manualApproval) {
    return Object.freeze({ mode: "question_bank" as const, reason: null });
  }
  const payload = asRecord(value);
  const generationContext = asRecord(payload.generationContext);
  if (isPunjabiBankPackage(payload)) {
    return Object.freeze({ mode: "review_only" as const, reason: "Punjabi questions require manual approval" });
  }
  const questionBankStatus = asText(
    payload.questionBankStatus ?? generationContext.questionBankStatus,
  ).toUpperCase();
  const questionBankWritable =
    payload.questionBankWritable ?? generationContext.questionBankWritable;

  if (questionBankStatus === "NOT_STORED" || questionBankWritable === false) {
    return Object.freeze({
      mode: "review_only" as const,
      reason: "Question Bank storage is disabled for this generated item",
    });
  }

  if (questionBankWritable !== true) {
    return Object.freeze({
      mode: "review_only" as const,
      reason: "Question Bank lifecycle authority is missing; approval remains review-only",
    });
  }

  return Object.freeze({
    mode: "question_bank" as const,
    reason: null,
  });
}
