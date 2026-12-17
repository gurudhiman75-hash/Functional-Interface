import { sqlClient } from "../lib/db";
import { normalizeStories } from "./quick-desk-document";
import { articleHref } from "../shared/current-affairs-link";
import { languages, renderText, type StoryAlert, type Language } from "../shared/notification-copy";

function invalid(message: string): never {
  throw Object.assign(new Error(message), { statusCode: 400, code: "INVALID_STORY_NOTIFICATION" });
}

export async function publishedStories(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date) invalid("Choose a valid edition date.");
  const code = "CA-QUICK-" + date.replaceAll("-", "");
  const rows = await sqlClient`
    SELECT d.document, r.id::text AS id, r.language_code AS language, r.body_markdown AS markdown
    FROM content.current_affairs_desk_days d JOIN content.learning_resources r ON r.content_date=d.desk_date
    WHERE d.desk_date=${date}::date AND r.status='published' AND r.category='current_affairs'
      AND r.public_code IN (${code}, ${code + "-HI"}, ${code + "-PA"})
      AND (r.expires_at IS NULL OR r.expires_at > now())
  `;
  if (!rows.length) return [];
  const raw = rows[0]!.document;
  const document = typeof raw === "string" ? JSON.parse(raw) : raw;
  const resources = new Map(rows.map(row => [String(row.language), {
    id: String(row.id), titles: Array.from(String(row.markdown).matchAll(/^##[ \t]+(?:\d+\.[ \t]*)?(.+)$/gm), match => match[1]!.trim()),
  }]));
  return normalizeStories(document?.stories ?? []).flatMap(story => {
    const links = {} as Record<Language, string>;
    for (const language of languages) {
      const resource = resources.get(language);
      const title = language === "en" ? story.title : story.translations[language]?.title;
      if (!resource || !title || resource.titles.filter(item => item === title).length !== 1) return [];
      links[language] = "https://examtree.in" + articleHref(resource.id, title);
    }
    return [{ id: story.id, title: story.title, links }];
  });
}

export async function prepareStoryAlert(value: unknown): Promise<StoryAlert> {
  const input = value as Partial<StoryAlert> | null;
  if (!input || typeof input.date !== "string") invalid("Choose a published edition.");
  const stories = await publishedStories(input.date);
  const story = stories.find(item => item.id === input.storyId);
  if (!story) invalid("Choose a story published in English, Hindi and Punjabi.");
  const copy = {} as StoryAlert["copy"];
  for (const lang of languages) {
    const item = input.copy?.[lang];
    if (typeof item?.title !== "string" || typeof item.body !== "string" ||
        item.title.length > 120 || item.body.length > 500 ||
        renderText(item.title, "").length < 2 || renderText(item.body, "").length < 2) {
      invalid("Enter a title and message in each language that also work without a name.");
    }
    copy[lang] = { title: item.title.trim(), body: item.body.trim() };
  }
  return { date: input.date, storyId: story.id, links: story.links, copy };
}
