import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import { articleHref } from "@/lib/current-affairs-link";
import { parseDay, type DayStory } from "@/lib/current-affairs-day";
import { factHighlights, studentStoryDetails } from "@/lib/current-affairs-story-format";
import { StoryCard } from "./current-affairs-story-card";

type Language = "en" | "hi" | "pa";
type Edition = { date: string; id?: string; stories: DayStory[] };
export type CurrentAffairsPrint = { kind: "daily" | "monthly"; period: string; editions: Edition[] };
const MONTH = /^[1-9]\d{3}-(?:0[1-9]|1[0-2])$/;
const COPY = {
  en: { daily: "Daily Current Affairs", monthly: "Monthly Current Affairs", published: "Published editions", source: "Source", noSummary: "No published takeaway for this headline.", month: "Month (YYYY-MM)", load: "Find editions", loading: "Loading published editions…", none: "No editions were published for this month and language.", error: "Could not prepare this month. Try again.", save: "Print / Save as PDF", hint: "Choose Save as PDF in the print dialog. This is a text-only revision pack; it does not include the quizzes." },
  hi: { daily: "दैनिक करेंट अफेयर्स", monthly: "मासिक करेंट अफेयर्स", published: "प्रकाशित अंक", source: "स्रोत", noSummary: "इस खबर का प्रकाशित सार उपलब्ध नहीं है।", month: "महीना (YYYY-MM)", load: "अंक खोजें", loading: "प्रकाशित अंक लोड हो रहे हैं…", none: "इस महीने और भाषा में कोई अंक प्रकाशित नहीं हुआ।", error: "इस महीने का संकलन तैयार नहीं हो सका। फिर कोशिश करें।", save: "प्रिंट / PDF में सहेजें", hint: "प्रिंट विंडो में PDF में सहेजें चुनें। इस संकलन में सिर्फ़ पाठ है, क्विज़ नहीं।" },
  pa: { daily: "ਰੋਜ਼ਾਨਾ ਕਰੰਟ ਅਫੇਅਰਜ਼", monthly: "ਮਹੀਨਾਵਾਰ ਕਰੰਟ ਅਫੇਅਰਜ਼", published: "ਪ੍ਰਕਾਸ਼ਿਤ ਅੰਕ", source: "ਸਰੋਤ", noSummary: "ਇਸ ਖ਼ਬਰ ਦਾ ਪ੍ਰਕਾਸ਼ਿਤ ਸਾਰ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।", month: "ਮਹੀਨਾ (YYYY-MM)", load: "ਅੰਕ ਲੱਭੋ", loading: "ਪ੍ਰਕਾਸ਼ਿਤ ਅੰਕ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…", none: "ਇਸ ਮਹੀਨੇ ਅਤੇ ਭਾਸ਼ਾ ਵਿੱਚ ਕੋਈ ਅੰਕ ਪ੍ਰਕਾਸ਼ਿਤ ਨਹੀਂ ਹੋਇਆ।", error: "ਇਸ ਮਹੀਨੇ ਦਾ ਸੰਗ੍ਰਹਿ ਤਿਆਰ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", save: "ਪ੍ਰਿੰਟ / PDF ਵਜੋਂ ਸੰਭਾਲੋ", hint: "ਪ੍ਰਿੰਟ ਵਿੰਡੋ ਵਿੱਚ PDF ਵਜੋਂ ਸੰਭਾਲੋ ਚੁਣੋ। ਇਸ ਦੁਹਰਾਈ ਸੰਗ੍ਰਹਿ ਵਿੱਚ ਸਿਰਫ਼ ਲਿਖਤ ਹੈ, ਕੁਇਜ਼ ਨਹੀਂ।" },
} as const;

const PUNJABI_MONTHS = ["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ", "ਜੂਨ", "ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ", "ਦਸੰਬਰ"] as const;

function dateLabel(date: string, language: Language, monthOnly = false) {
  // Some browser ICU builds emit placeholders such as “M10” for pa-IN.
  if (language === "pa") {
    const [year, month, day] = date.split("-");
    return [monthOnly ? "" : Number(day), PUNJABI_MONTHS[Number(month) - 1], year].filter(Boolean).join(" ");
  }
  return new Date(`${monthOnly ? date + "-01" : date}T12:00:00Z`).toLocaleDateString(`${language}-IN`, {
    day: monthOnly ? undefined : "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

type MonthResponse = { month: string; language: string; editions: { id: string; date: string; bodyMarkdown: string | null }[] };

export function MonthlyPdf({ selected, language, onPrint }: { selected: string; language: Language; onPrint: (pack: CurrentAffairsPrint) => void }) {
  const copy = COPY[language];
  const initial = selected.slice(0, 7);
  const [input, setInput] = useState(initial);
  const [month, setMonth] = useState(initial);
  const query = useQuery({
    queryKey: ["current-affairs-pdf-month", language, month],
    enabled: MONTH.test(month),
    queryFn: async () => {
      const params = new URLSearchParams({ month, language });
      const result = await apiRequest<MonthResponse>(`/learning-resources/current-affairs/monthly?${params}`);
      if (result.month !== month || result.language !== language || !Array.isArray(result.editions)) {
        throw new Error("Wrong month or language returned");
      }
      const editions = result.editions.map(({ id, date, bodyMarkdown }) => {
        const stories = parseDay(bodyMarkdown ?? "");
        if (!date.startsWith(month + "-") || stories.length === 0) throw new Error("Incomplete monthly edition");
        return { id, date, stories };
      });
      return editions;
    },
    staleTime: 60_000,
    retry: 1,
  });
  return <div lang={language} className="ca-pdf-builder">
    <p>{copy.hint}</p>
    <form onSubmit={(event) => { event.preventDefault(); if (MONTH.test(input)) setMonth(input); }}>
      <label>{copy.month}<input type="month" value={input} onChange={(event) => setInput(event.target.value)} placeholder="YYYY-MM" pattern="[1-9][0-9]{3}-(0[1-9]|1[0-2])" required /></label>
      <button className="ca-chip" type="submit" disabled={!MONTH.test(input)}>{copy.load}</button>
    </form>
    {MONTH.test(month) && input === month && (query.isPending ? <p role="status">{copy.loading}</p> :
      query.isError ? <button className="ca-chip" type="button" onClick={() => void query.refetch()}>{copy.error}</button> :
      query.data?.length ? <>
        <p role="status">{dateLabel(month, language, true)} · {copy.published}: {query.data.length}</p>
        <button className="ca-primary" type="button" onClick={() => onPrint({ kind: "monthly", period: month, editions: query.data })}>{copy.save}</button>
      </> : <p role="status">{copy.none}</p>)}
  </div>;
}

export function PrintEdition({ pack, language }: { pack: CurrentAffairsPrint; language: Language }) {
  const copy = COPY[language];
  const monthly = pack.kind === "monthly";
  return <main className="ca-print-edition" lang={language} data-testid="current-affairs-print">
    <header className="ca-print-cover">
      <p className="ca-print-brand">ExamTree</p>
      <h1>{copy[pack.kind]}</h1>
      <p>{dateLabel(pack.period, language, monthly)}</p>
      {monthly && <p>{copy.published}: {pack.editions.length}</p>}
    </header>
    {monthly && <nav aria-label={copy.published} className="ca-print-index">
      <ol>{pack.editions.map(({ date, stories }) => <li key={date}><a href={`#ca-print-${date}`}>{dateLabel(date, language)}</a> · {stories.length}</li>)}</ol>
    </nav>}
    {pack.editions.map(({ date, id, stories }) => <section key={date} id={`ca-print-${date}`} className="ca-print-day">
      {monthly && <h2>{id ? <a href={articleHref(id)}>{dateLabel(date, language)}</a> : dateLabel(date, language)}</h2>}
      {stories.map((story, index) => {
        if (!monthly) return <div key={index} className="ca-print-full-story">
          <StoryCard story={{ ...story, image: null }} date={date} language={language} saved={false} />
          {story.source && <p className="ca-print-source"><a href={story.source.url}>{copy.source}: {story.source.name}</a></p>}
        </div>;
        const takeaway = studentStoryDetails(story.more).revision || story.summary.trim() || story.points.find((point) => point.trim());
        return <article key={index} className="ca-print-takeaway">
          <h3>{story.title}</h3>
          <p>{takeaway ? factHighlights(takeaway).map((part, i) => part.bold ? <strong key={i}>{part.text}</strong> : part.text) : copy.noSummary}</p>
        </article>;
      })}
    </section>)}
  </main>;
}
