import { expect, test, type Page } from "@playwright/test";

const lang = {
  en: { dateSuffix: "", title: "Daily Current Affairs", month: "Monthly Current Affairs", find: "Find editions", save: "Print / Save as PDF", daily: "Daily sample headline", monthly: "Earlier sample headline" },
  hi: { dateSuffix: "-HI", title: "दैनिक करेंट अफेयर्स", month: "मासिक करेंट अफेयर्स", find: "अंक खोजें", save: "प्रिंट / PDF में सहेजें", daily: "दैनिक नमूना खबर", monthly: "पुराने अंक का नमूना" },
  pa: { dateSuffix: "-PA", title: "ਰੋਜ਼ਾਨਾ ਕਰੰਟ ਅਫੇਅਰਜ਼", month: "ਮਹੀਨਾਵਾਰ ਕਰੰਟ ਅਫੇਅਰਜ਼", find: "ਅੰਕ ਲੱਭੋ", save: "ਪ੍ਰਿੰਟ / PDF ਵਜੋਂ ਸੰਭਾਲੋ", daily: "ਰੋਜ਼ਾਨਾ ਨਮੂਨਾ ਖ਼ਬਰ", monthly: "ਪੁਰਾਣੇ ਅੰਕ ਦੀ ਨਮੂਨਾ ਖ਼ਬਰ" },
} as const;

async function mockContent(page: Page, locale: keyof typeof lang) {
  const labels = lang[locale];
  const resource = { id: "fixture", publicCode: `CA-QUICK-20261216${labels.dateSuffix}`, category: "current_affairs", languageCode: locale, format: "article" };
  await page.addInitScript(() => { window.print = () => {}; });
  await page.route(/\/api\/learning-resources(?:[/?]|$)/, (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.endsWith("/current-affairs/monthly")) {
      const month = url.searchParams.get("month");
      const language = url.searchParams.get("language");
      return route.fulfill({ json: { month, language, editions: month === "2026-10" && language === locale ? [
        { date: "2026-10-02", id: "older-fixture", bodyMarkdown: `## ${labels.monthly}\n\n₹500 crore sample.\n\n- Extra bullet for the full story only.` },
        { date: "2026-10-31", id: "latest-fixture", bodyMarkdown: "## Another published date\n\nAn additional sample." },
      ] : [] } });
    }
    if (url.pathname.endsWith("/fixture")) return route.fulfill({ json: { resource: { ...resource, bodyMarkdown:
      `## ${labels.daily}\n\nA published fixture.\n\n- An exam fact with **₹500 crore**.\n\n[Source: Example](https://example.com)\n\n---\n\n## Second daily headline\n\nSecond published fixture.` } } });
    return route.fulfill({ json: { resources: [resource] } });
  });
}

for (const locale of ["en", "hi", "pa"] as const) {
  test(`prints the complete daily edition and an older monthly pack in ${locale}`, async ({ page }) => {
    const labels = lang[locale];
    await page.setViewportSize({ width: 390, height: 844 });
    await mockContent(page, locale);
    await page.goto(`/daily-reader.html?lang=${locale}&date=2026-12-16`);
    await page.getByRole("button", { name: "Daily PDF", exact: true }).click();
    await page.emulateMedia({ media: "print" });
    const pdf = page.getByTestId("current-affairs-print");
    await expect(pdf.getByRole("heading", { name: labels.title, exact: true })).toBeVisible();
    await expect(pdf.getByRole("heading", { name: labels.daily })).toBeVisible();
    await expect(pdf.getByRole("heading", { name: "Second daily headline" })).toBeVisible();
    await expect(pdf.getByRole("link", { name: /Example/ })).toHaveAttribute("href", "https://example.com");
    await expect(page.getByRole("button", { name: "Daily PDF", exact: true })).toHaveCount(0);
    if (process.env.CA_PDF_SAMPLE_DIR) await page.pdf({ path: `${process.env.CA_PDF_SAMPLE_DIR}/daily-${locale}.pdf`, preferCSSPageSize: true });
    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));

    await page.emulateMedia({ media: "screen" });
    await page.getByRole("button", { name: "Monthly PDF", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.locator('input[type="month"]').fill("2026-10");
    await dialog.getByRole("button", { name: labels.find }).click();
    await dialog.getByRole("button", { name: labels.save }).click();
    await page.emulateMedia({ media: "print" });
    await expect(pdf.getByRole("heading", { name: labels.month, exact: true })).toBeVisible();
    await expect(pdf.getByRole("heading", { name: labels.monthly })).toBeVisible();
    if (locale === "pa") await expect(pdf.getByRole("heading", { name: "2 ਅਕਤੂਬਰ 2026" })).toBeVisible();
    await expect(pdf.getByRole("heading", { name: "Another published date" })).toBeVisible();
    await expect(pdf.getByText("Extra bullet for the full story only.")).toHaveCount(0);
    await expect(pdf.getByRole("heading", { name: labels.daily })).toHaveCount(0);
    if (process.env.CA_PDF_SAMPLE_DIR) await page.pdf({ path: `${process.env.CA_PDF_SAMPLE_DIR}/monthly-${locale}.pdf`, preferCSSPageSize: true });
  });
}

test("monthly PDF is not offered for a month with no published editions", async ({ page }) => {
  await mockContent(page, "en");
  await page.goto("/daily-reader.html?date=2026-12-16");
  await page.getByRole("button", { name: "Monthly PDF", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("No editions were published for this month and language.");
  await expect(page.getByRole("button", { name: lang.en.save })).toHaveCount(0);
});
