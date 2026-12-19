import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";

const lang = {
  en: { suffix: "", save: "Download PDF", find: "Find editions", daily: "Daily sample headline", older: "Earlier sample headline", dailyQ: "Question from the selected day?", monthlyQ: "Question from the requested month?", answer: "Answer", revision: "What to remember", recap: "A published revision fact.", key: "Correct published option", explanation: "Published explanation for the answer." },
  hi: { suffix: "-HI", save: "PDF डाउनलोड करें", find: "अंक खोजें", daily: "दैनिक नमूना खबर", older: "पुराने अंक का नमूना", dailyQ: "चुने गए दिन का प्रश्न?", monthlyQ: "चुने गए महीने का प्रश्न?", answer: "उत्तर", revision: "क्या याद रखें", recap: "प्रकाशित पुनरावृत्ति नोट।", key: "सही उत्तर", explanation: "प्रकाशित उत्तर की व्याख्या।" },
  pa: { suffix: "-PA", save: "PDF ਡਾਊਨਲੋਡ ਕਰੋ", find: "ਅੰਕ ਲੱਭੋ", daily: "ਰੋਜ਼ਾਨਾ ਨਮੂਨਾ ਖ਼ਬਰ", older: "ਪੁਰਾਣੇ ਅੰਕ ਦੀ ਨਮੂਨਾ ਖ਼ਬਰ", dailyQ: "ਚੁਣੇ ਗਏ ਦਿਨ ਦਾ ਸਵਾਲ?", monthlyQ: "ਚੁਣੇ ਗਏ ਮਹੀਨੇ ਦਾ ਸਵਾਲ?", answer: "ਉੱਤਰ", revision: "ਕੀ ਯਾਦ ਰੱਖਣਾ ਹੈ", recap: "ਪ੍ਰਕਾਸ਼ਿਤ ਦੁਹਰਾਈ ਨੋਟ।", key: "ਸਹੀ ਉੱਤਰ", explanation: "ਪ੍ਰਕਾਸ਼ਿਤ ਉੱਤਰ ਦੀ ਵਿਆਖਿਆ।" },
} as const;

async function mockContent(page: Page, language: keyof typeof lang, includeQuiz = true, extraStories = 0) {
  const labels = lang[language];
  const resource = { id: "fixture", publicCode: `CA-QUICK-20261216${labels.suffix}`, category: "current_affairs", languageCode: language, format: "article" };
  const quizResource = { ...resource, id: "quiz-fixture", publicCode: resource.publicCode + "-QUIZ" };
  const quiz = (question: string) => `**1.** ${question}\n\n- (A) 100\n- (B) ${labels.key}\n- (C) 300\n- (D) 400\n\n**${labels.answer}:** (B) ${labels.explanation}`;
  const story = (headline: string, picture = false) => `## ${headline}\n\n₹500 crore sample.\n\n${picture ? "![Routine photo](https://example.com/photo.jpg)\n\n" : ""}- Additional published context.\n\n> **${labels.revision}:** ${labels.recap}\n\n**Study tags:** [Economy](topic:economy_banking)`;
  const longEdition = Array.from({ length: extraStories }, (_, i) => {
    const paragraph = "ਇਹ ਲੰਮੇ ਅੰਕ ਦੀ ਜਾਂਚ ਲਈ ਛਪਿਆ ਵੇਰਵਾ ਹੈ। ਇਸ ਵਿੱਚ ਪਿਛੋਕੜ ਅਤੇ ਪ੍ਰੀਖਿਆ ਲਈ ਜ਼ਰੂਰੀ ਜਾਣਕਾਰੀ ਸ਼ਾਮਲ ਹੈ।";
    const facts = Array.from({ length: 6 }, (_, j) => `- ${i + 1}.${j + 1} ${paragraph} ${paragraph}`).join("\n");
    return story(`${labels.daily} ${i + 1}`) + "\n\n" + facts;
  }).join("\n\n---\n\n");
  await page.addInitScript(() => { window.print = () => { document.body.dataset.calledPrint = "true"; }; });
  await page.route("https://example.com/photo.jpg", (route) => route.abort());
  await page.route(/\/api\/learning-resources(?:[/?]|$)/, (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.endsWith("/monthly")) {
      const month = url.searchParams.get("month");
      return route.fulfill({ json: { month, language: url.searchParams.get("language"), editions: month === "2026-10" && url.searchParams.get("language") === language ? [
        { date: "2026-10-02", id: "older-fixture", bodyMarkdown: story(labels.older), quizMarkdown: includeQuiz ? quiz(labels.monthlyQ) : null },
        { date: "2026-10-31", id: "latest-fixture", bodyMarkdown: "## Another published date\n\nAn additional sample." },
      ] : [] } });
    }
    if (url.pathname.endsWith("/quiz-fixture")) return route.fulfill({ json: { resource: { ...quizResource, bodyMarkdown: quiz(labels.dailyQ) } } });
    if (url.pathname.endsWith("/fixture")) return route.fulfill({ json: { resource: { ...resource,
      bodyMarkdown: story(labels.daily, true) + "\n\n[Source: Example](https://example.com)\n\n---\n\n## Second daily headline\n\nSecond published fixture." + (longEdition ? "\n\n---\n\n" + longEdition : ""),
    } } });
    return route.fulfill({ json: { resources: includeQuiz ? [resource, quizResource] : [resource] } });
  });
}

async function savePdf(page: Page, click: () => Promise<void>, filename: string, sample = filename) {
  const [download] = await Promise.all([page.waitForEvent("download", { timeout: 20_000 }), click()]);
  expect(download.suggestedFilename()).toBe(filename);
  expect(await download.failure()).toBeNull();
  const bytes = await readFile((await download.path())!);
  expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
  expect(bytes.length).toBeGreaterThan(1000);
  expect(bytes.includes(Buffer.from("/Subtype /Image"))).toBe(false);
  await expect(page.locator("body")).not.toHaveAttribute("data-called-print", "true");
  if (process.env.CA_PDF_SAMPLE_DIR) await download.saveAs(`${process.env.CA_PDF_SAMPLE_DIR}/${sample}`);
  return bytes;
}

for (const locale of ["en", "hi", "pa"] as const) {
  test(`directly downloads daily and earlier monthly PDFs in ${locale}`, async ({ page }) => {
    const labels = lang[locale];
    await page.setViewportSize({ width: 390, height: 844 });
    await mockContent(page, locale);
    await page.goto(`/daily-reader.html?lang=${locale}&date=2026-12-16`);
    await expect(page.getByText(labels.daily, { exact: true }).first()).toBeVisible();
    await savePdf(page, () => page.getByRole("button", { name: "Daily PDF", exact: true }).click(), `ExamTree-Current-Affairs-daily-2026-12-16-${locale}.pdf`);
    await page.getByRole("button", { name: "Monthly PDF", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.locator('input[type="month"]').fill("2026-10");
    await dialog.getByRole("button", { name: labels.find }).click();
    await savePdf(page, () => dialog.getByRole("button", { name: labels.save }).click(), `ExamTree-Current-Affairs-monthly-2026-10-${locale}.pdf`);
    await expect(page).toHaveURL(/daily-reader\.html/);
  });
}

test("does not offer a monthly download for an empty month", async ({ page }) => {
  await mockContent(page, "en");
  await page.goto("/daily-reader.html?date=2026-12-16");
  await page.getByRole("button", { name: "Monthly PDF", exact: true }).click();
  await expect(page.getByRole("dialog").getByRole("status")).toContainText("No editions were published for this month and language.");
  await expect(page.getByRole("dialog").getByRole("button", { name: lang.en.save })).toHaveCount(0);
});

test("can download a day without a published quiz", async ({ page }) => {
  await mockContent(page, "en", false);
  await page.goto("/daily-reader.html?date=2026-12-16");
  await savePdf(page, () => page.getByRole("button", { name: "Daily PDF", exact: true }).click(), "ExamTree-Current-Affairs-daily-2026-12-16-en.pdf", "ExamTree-no-quiz-sample.pdf");
});

test("downloads a long Punjabi edition across many PDF pages", async ({ page }) => {
  await mockContent(page, "pa", false, 32);
  await page.goto("/daily-reader.html?lang=pa&date=2026-12-16");
  await expect(page.getByText(`${lang.pa.daily} 32`, { exact: true }).first()).toBeVisible();
  const bytes = await savePdf(page, () => page.getByRole("button", { name: "Daily PDF", exact: true }).click(),
    "ExamTree-Current-Affairs-daily-2026-12-16-pa.pdf", "ExamTree-long-punjabi-sample.pdf");
  expect(bytes.toString("latin1").match(/\/Type \/Page\b/g)?.length ?? 0).toBeGreaterThanOrEqual(10);
});
