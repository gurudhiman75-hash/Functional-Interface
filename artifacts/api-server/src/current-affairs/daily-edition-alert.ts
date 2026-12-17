const copy = {
  en: {
    titles: ["One step closer to exam day 🎯", "Time for your daily brief ☕", "Give tomorrow a head start 🌱", "A little practice goes a long way 📚", "Ready for a study break? ☀️"],
    prompts: ["Start with one story.", "Pick a headline you want to remember.", "Find one fact worth revisiting.", "Read a story from a topic you enjoy."],
    edition: "Current affairs",
  },
  hi: {
    titles: ["परीक्षा की तैयारी में एक और कदम 🎯", "आज की खबरों के लिए थोड़ा वक्त? ☕", "कल की तैयारी आज से 🌱", "थोड़ा पढ़ें, रोज़ आगे बढ़ें 📚", "पढ़ाई के लिए कुछ पल निकालें ☀️"],
    prompts: ["शुरुआत एक खबर से करें।", "कोई ऐसी खबर चुनें जो आपको याद रहे।", "एक ऐसा तथ्य चुनें जिसे आप दोहराना चाहें।", "अपने पसंदीदा विषय की एक खबर पढ़ें।"],
    edition: "करंट अफेयर्स",
  },
  pa: {
    titles: ["ਪ੍ਰੀਖਿਆ ਦੀ ਤਿਆਰੀ ਵੱਲ ਇਕ ਹੋਰ ਕਦਮ 🎯", "ਅੱਜ ਦੀਆਂ ਖ਼ਬਰਾਂ ਲਈ ਥੋੜ੍ਹਾ ਸਮਾਂ ਹੈ? ☕", "ਭਲਕ ਦੀ ਤਿਆਰੀ ਅੱਜ ਤੋਂ 🌱", "ਰੋਜ਼ ਥੋੜ੍ਹਾ ਪੜ੍ਹੋ, ਅੱਗੇ ਵਧੋ 📚", "ਆਓ, ਪੜ੍ਹਾਈ ਲਈ ਕੁਝ ਪਲ ਕੱਢੀਏ ☀️"],
    prompts: ["ਇੱਕ ਖ਼ਬਰ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ।", "ਕੋਈ ਅਜਿਹੀ ਖ਼ਬਰ ਚੁਣੋ ਜੋ ਤੁਹਾਨੂੰ ਯਾਦ ਰਹੇ।", "ਇੱਕ ਅਜਿਹਾ ਤੱਥ ਚੁਣੋ ਜੋ ਤੁਸੀਂ ਦੁਹਰਾਉਣਾ ਚਾਹੋਗੇ।", "ਆਪਣੇ ਮਨਪਸੰਦ ਵਿਸ਼ੇ ਦੀ ਇੱਕ ਖ਼ਬਰ ਪੜ੍ਹੋ।"],
    edition: "ਕਰੰਟ ਅਫੇਅਰਜ਼",
  },
};

export function dailyEditionAlert(date: string, locale: string, displayName = "") {
  const language = locale.split(/[-_]/)[0]?.toLowerCase();
  const lang = language === "pa" || language === "hi" ? language : "en";
  const words = copy[lang];
  const day = Math.floor(Date.parse(date + "T00:00:00Z") / 86400000);
  const dateLabel = new Intl.DateTimeFormat(lang + "-IN", {
    day: "numeric", month: "long", timeZone: "UTC",
  }).format(new Date(day * 86400000));
  const name = displayName.trim().split(/\s+/)[0] ?? "";
  const personal = day % 3 === 0 && /^\p{L}[\p{L}\p{M}'’-]{0,23}$/u.test(name)
    && !/^(student|user)$/i.test(name) && !displayName.includes("@");
  const title = words.titles[day % words.titles.length]!;
  return {
    lang,
    title: personal ? name + ", " + (lang === "en" ? title[0]!.toLowerCase() + title.slice(1) : title) : title,
    body: dateLabel + " · " + words.edition + ". " + words.prompts[day % words.prompts.length]!,
  };
}
