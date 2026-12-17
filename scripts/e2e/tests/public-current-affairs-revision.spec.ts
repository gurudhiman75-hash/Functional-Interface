import { expect, test, type Page } from "@playwright/test";

const editions = {
  en: { suffix: "", tab: "Quick revision", cta: "Take the daily quiz", title: "Budget headline", note: "What to remember", takeaway: "The allocation is **₹500 crore**.", question: "What was the allocation?", answer: "Answer" },
  hi: { suffix: "-HI", tab: "झटपट दोहराएँ", cta: "दैनिक क्विज़ दें", title: "बजट की खबर", note: "क्या याद रखें", takeaway: "आवंटन **₹500 करोड़** है।", question: "आवंटन कितना था?", answer: "उत्तर" },
  pa: { suffix: "-PA", tab: "ਝਟਪਟ ਦੁਹਰਾਈ", cta: "ਰੋਜ਼ਾਨਾ ਕੁਇਜ਼ ਦਿਓ", title: "ਬਜਟ ਦੀ ਖ਼ਬਰ", note: "ਕੀ ਯਾਦ ਰੱਖਣਾ ਹੈ", takeaway: "ਵੰਡ **₹500 ਕਰੋੜ** ਹੈ।", question: "ਵੰਡ ਕਿੰਨੀ ਸੀ?", answer: "ਉੱਤਰ" },
} as const;

async function mockEditions(page: Page, language: keyof typeof editions) {
  const entry = editions[language];
  const dates = ["2026-12-15", "2026-12-12", "2026-12-11"];
  const resources = dates.flatMap((date) =>
    (date === dates[2] ? [false] : [false, true]).map((quiz) => ({
      id: `${language}-${date}${quiz ? "-quiz" : ""}`,
      publicCode: `CA-QUICK-${date.replaceAll("-", "")}${entry.suffix}${quiz ? "-QUIZ" : ""}`,
      category: "current_affairs", languageCode: language, title: date, publishedAt: date, format: "article",
    })));
  await page.route(/\/api\/learning-resources(?:[/?]|$)/, (route) => {
    const url = new URL(route.request().url());
    const id = url.pathname.split("/").at(-1);
    if (id === "learning-resources") return route.fulfill({ json: { resources } });
    const resource = resources.find((item) => item.id === id);
    if (!resource) return route.fulfill({ status: 404, json: {} });
    const bodyMarkdown = id?.endsWith("-quiz")
      ? `**1.** ${entry.question} ${resource.title}\n\n- (A) 500\n- (B) 600\n- (C) 700\n- (D) 800\n\n**${entry.answer}:** (A) 500`
      : `## ${entry.title}\n\n${entry.title} ${resource.title}\n\n> **${entry.note}:** ${entry.takeaway}\n\n---\n\n## Legacy summary\n\nPublished summary.\n\n---\n\n## Legacy fact\n\n- First published fact.\n- Second published fact.\n\n---\n\n## Headline only`;
    return route.fulfill({ json: { resource: { ...resource, bodyMarkdown } } });
  });
}

for (const language of ["en", "hi", "pa"] as const) {
  test(`Quick Revision shows every headline and opens the selected day's ${language} quiz`, async ({ page }) => {
    const entry = editions[language];
    await page.setViewportSize({ width: 320, height: 740 });
    await mockEditions(page, language);
    await page.goto(`/daily-reader.html?lang=${language}&date=2026-12-12`);
    await page.getByLabel("Current affairs views").getByRole("button", { name: entry.tab, exact: true }).click();
    await expect(page).toHaveURL(/date=2026-12-12&tab=revision/);
    await page.reload();
    const revision = page.getByRole("main");
    await expect(revision.getByRole("heading", { name: entry.tab })).toBeVisible();
    await expect(revision.getByRole("listitem")).toHaveCount(4);
    await expect(revision.getByText(entry.takeaway.replaceAll("**", ""), { exact: true })).toBeVisible();
    await expect(revision.locator("strong").first()).toHaveText(entry.takeaway.split("**")[1]!);
    await expect(revision.getByText("Published summary.")).toBeVisible();
    await expect(revision.getByText("First published fact.")).toBeVisible();
    await expect(revision.getByText("Second published fact.")).toHaveCount(0);
    await expect(revision.getByRole("link", { name: entry.title, exact: true })).toHaveAttribute("href", new RegExp(`/current-affairs/article/${language}-2026-12-12/`));
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
    await revision.getByRole("button", { name: entry.cta }).last().click();
    await expect(page).toHaveURL(/date=2026-12-12&tab=quiz/);
    await expect(page.getByRole("heading", { name: "Daily quiz, 12 December" })).toBeFocused();
    await expect(page.getByRole("region", { name: "Question 1", exact: true })).toContainText(`${entry.question} 2026-12-12`);
    await expect(page.getByRole("main")).not.toContainText(`${entry.question} 2026-12-15`);
  });
}

test("Quick Revision does not offer a quiz for an edition without one", async ({ page }) => {
  await mockEditions(page, "en");
  await page.goto("/daily-reader.html?date=2026-12-11&tab=revision");
  await expect(page.getByRole("heading", { name: editions.en.title })).toBeVisible();
  await expect(page.getByRole("button", { name: editions.en.cta })).toHaveCount(0);
});
