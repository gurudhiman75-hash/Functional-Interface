export const languages = ["en", "hi", "pa"] as const;
export type Language = typeof languages[number];
export type Copy = { title: string; body: string };
export type StoryAlert = {
  date: string;
  storyId: string;
  copy: Record<Language, Copy>;
  links?: Record<Language, string>;
};

export function emptyAlert(date: string): StoryAlert {
  return { date, storyId: "", copy: {
    en: { title: "", body: "" }, hi: { title: "", body: "" }, pa: { title: "", body: "" },
  } };
}

export function firstName(displayName: string) {
  const word = displayName.trim().split(/\s+/)[0] ?? "";
  return /^\p{L}[\p{L}\p{M}'’-]{0,23}$/u.test(word) && !/^(student|user)$/i.test(word) && !displayName.includes("@") ? word : "";
}

export function renderText(template: string, displayName: string) {
  const name = firstName(displayName);
  if (name) return template.split("{firstName}").join(name).trim();
  return template.replace(/[,，][ \t]*\{firstName\}(?=[.!?।]|$)/gu, "")
    .replace(/\{firstName\}[ \t]*[,，:!–—-]?[ \t]*/gu, "")
    .replace(/\s+([,.!?।])/gu, "$1").replace(/[ \t]{2,}/g, " ").trim();
}

export function storyMessage(alert: StoryAlert, locale: string, displayName: string) {
  const code = locale.toLowerCase().split(/[-_]/)[0];
  const language = code === "hi" || code === "pa" ? code : "en";
  const copy = alert.copy[language];
  return {
    title: renderText(copy.title, displayName), body: renderText(copy.body, displayName),
    destinationType: "url", destinationValue: alert.links?.[language] ?? "",
  };
}
