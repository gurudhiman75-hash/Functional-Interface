import { type CurrentAffairsPrint } from "./current-affairs-print";
import { StudyTools } from "./current-affairs-tools";
import { articleHref } from "@/lib/current-affairs-link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Bookmark, CalendarDays, Check, FileText, Link2, Newspaper, RotateCcw, SkipForward, X } from "lucide-react";
import {
  formatLearningResourceDate,
  getLearningResource,
  getLearningResources,
  learningResourceHref,
  type LearningResourceSummary,
} from "@/lib/learning-resources";
import { parseDay, parseQuiz, quickDay, type DayStory, type QuizQuestion } from "@/lib/current-affairs-day";
import { factHighlights, studentStoryDetails } from "@/lib/current-affairs-story-format";
import { StoryCard, StoryNav, StoryPreview, StoryWithArrow } from "./current-affairs-story-card";
import "./current-affairs.css";

const LANGUAGES = [
  ["en", "English"],
  ["hi", "हिन्दी"],
  ["pa", "ਪੰਜਾਬੀ"],
] as const;
type Tab = "stories" | "revision" | "quiz" | "saved";
const TABS: [Tab, string][] = [["stories", "Stories"], ["revision", "Quick revision"], ["quiz", "Daily quiz"], ["saved", "Saved"]];
const REVISION_COPY = {
  en: { title: "Quick revision", quiz: "Take the daily quiz", intro: "One takeaway per headline from this edition.", empty: "No headlines for this day", unavailable: "A short takeaway isn’t available for this headline.", back: "Back to stories" },
  hi: { title: "झटपट दोहराएँ", quiz: "दैनिक क्विज़ दें", intro: "इस अंक की हर खबर की एक ज़रूरी बात।", empty: "इस दिन की कोई खबर नहीं है", unavailable: "इस खबर का संक्षिप्त सार उपलब्ध नहीं है।", back: "खबरों पर लौटें" },
  pa: { title: "ਝਟਪਟ ਦੁਹਰਾਈ", quiz: "ਰੋਜ਼ਾਨਾ ਕੁਇਜ਼ ਦਿਓ", intro: "ਇਸ ਅੰਕ ਦੀ ਹਰ ਖ਼ਬਰ ਦੀ ਇੱਕ ਜ਼ਰੂਰੀ ਗੱਲ।", empty: "ਇਸ ਦਿਨ ਦੀ ਕੋਈ ਖ਼ਬਰ ਨਹੀਂ ਹੈ", unavailable: "ਇਸ ਖ਼ਬਰ ਦਾ ਛੋਟਾ ਸਾਰ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।", back: "ਖ਼ਬਰਾਂ ਵੱਲ ਵਾਪਸ" },
} as const;

const savedKey = "examtree-current-affairs-saved-v2";
type SavedStory = { id: string; date: string; language: string; story: DayStory };
function loadSaved(): SavedStory[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(savedKey) ?? "[]");
    return Array.isArray(value)
      ? value.filter((item): item is SavedStory => Boolean(item) && typeof item.id === "string" && typeof item.date === "string"
        && typeof item.language === "string" && typeof item.story?.title === "string" && Array.isArray(item.story.points))
      : [];
  } catch {
    return [];
  }
}

const dayFormat = (date: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { ...options, timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
const storyId = (language: string, date: string, title: string) => `${language}:${date}:${title}`;

function initial() {
  const params = new URLSearchParams(window.location.search);
  const language = LANGUAGES.some(([code]) => code === params.get("lang")) ? params.get("lang")! : "en";
  const tab = TABS.some(([id]) => id === params.get("tab")) ? (params.get("tab") as Tab) : "stories";
  const date = /^\d{4}-\d{2}-\d{2}$/.test(params.get("date") ?? "") ? params.get("date")! : "";
  return { language, tab, date };
}

const SKIPPED = -1;

/** One question at a time: answer, see why straight away, then move on. A review closes the set. */
function Quiz({ questions, onStories }: { questions: QuizQuestion[]; onStories: () => void }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const region = useRef<HTMLElement>(null);
  const last = useRef({ index: 0, finished: false });
  const total = questions.length;
  const item = questions[Math.min(index, total - 1)]!;
  const choice = answers[index];
  const revealed = choice !== undefined;
  const score = questions.reduce((count, question, i) => count + (answers[i] === question.answer ? 1 : 0), 0);
  const stateOf = (i: number) => answers[i] === undefined ? (i === index && !finished ? "current" : "todo") : answers[i] === SKIPPED ? "skipped" : answers[i] === questions[i]!.answer ? "right" : "wrong";

  useEffect(() => {
    // Move focus to the new question or the results, but never on first render.
    if (last.current.index !== index || last.current.finished !== finished) region.current?.focus({ preventScroll: true });
    last.current = { index, finished };
  }, [index, finished]);

  const progress = (
    <div className="ca-progress" aria-hidden="true">{questions.map((_, i) => <i key={i} className={`is-${stateOf(i)}`} />)}</div>
  );
  const answer = (value: number) => setAnswers((current) => ({ ...current, [index]: value }));
  function restart() { setAnswers({}); setIndex(0); setFinished(false); }

  if (finished) {
    return (
      <div className="ca-quiz">
        {progress}
        <section className="ca-results" aria-label="Quiz results" tabIndex={-1} ref={region}>
          <h3>{score} of {total} correct</h3>
          <p>Review each question, then reread the stories if needed. No score is kept.</p>
          <ol className="ca-review">
            {questions.map((question, i) => {
              const state = stateOf(i);
              return (
                <li key={question.number} className={`is-${state}`}>
                  <span className="ca-review-mark" aria-hidden="true">{state === "right" ? <Check size={16} /> : state === "wrong" ? <X size={16} /> : <SkipForward size={14} />}</span>
                  <div>
                    <p>{question.question}</p>
                    <small><span className="sr-only">{state === "right" ? "Correct. " : state === "wrong" ? "Incorrect. " : "Skipped. "}</span>Answer: {"ABCD"[question.answer]}. {question.options[question.answer]}</small>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="ca-results-actions">
            <button type="button" className="ca-primary" onClick={restart}><RotateCcw size={16} aria-hidden="true" /> Try again</button>
            <button type="button" className="ca-chip" onClick={onStories}>Back to stories</button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="ca-quiz">
      {progress}
      <section key={index} className="ca-question" aria-label={`Question ${item.number}`} tabIndex={-1} ref={region}>
        <p className="ca-q-count">Question {index + 1} of {total}</p>
        {item.from ? <p className="ca-q-from">From: {item.from}</p> : null}
        <p className="ca-q">{item.question}</p>
        <div className="ca-options" role="group" aria-label={`Options for question ${item.number}`}>
          {item.options.map((option, i) => {
            const right = revealed && i === item.answer;
            const wrong = choice === i && i !== item.answer;
            return (
              <button key={i} type="button" aria-pressed={choice === i} disabled={revealed}
                className={`ca-option${right ? " is-right" : ""}${wrong ? " is-wrong" : ""}`} onClick={() => answer(i)}>
                <b>{"ABCD"[i]}</b><span>{option}</span>{right && <Check size={18} aria-label="Correct answer" />}{wrong && <X size={18} aria-label="Your answer" />}
              </button>
            );
          })}
        </div>
        {revealed ? (
          <>
            <p className={`ca-explain ${choice === item.answer ? "is-right" : choice === SKIPPED ? "is-skipped" : "is-wrong"}`} role="status">
              <strong>{choice === item.answer ? "That’s right." : choice === SKIPPED ? "Skipped." : "Not quite."} Answer: {"ABCD"[item.answer]}.</strong> {item.explanation}
            </p>
            <button type="button" className="ca-primary ca-next" onClick={() => index + 1 >= total ? setFinished(true) : setIndex(index + 1)}>
              {index + 1 >= total ? "See results" : "Next question"} <ArrowRight size={16} aria-hidden="true" />
            </button>
          </>
        ) : (
          <button type="button" className="ca-link" onClick={() => answer(SKIPPED)}>Not sure? Skip</button>
        )}
      </section>
    </div>
  );
}

export default function CurrentAffairsPage({ publicReader = false }: { publicReader?: boolean } = {}) {
  const start = useMemo(initial, []);
  const [download, setDownload] = useState<"idle" | "working" | "failed">("idle");
  const inProgress = useRef(false);

  async function downloadPack(pack: CurrentAffairsPrint) {
    if (inProgress.current) return;
    inProgress.current = true;
    setDownload("working");
    try {
      const { saveCurrentAffairsPdf } = await import("./current-affairs-pdf-download");
      await saveCurrentAffairsPdf(pack, locale);
      setDownload("idle");
    } catch {
      setDownload("failed");
    } finally {
      inProgress.current = false;
    }
  }

  function downloadEdition() {
    if (selected && stories.length && !quiz.isLoading) void downloadPack({ kind: "daily", period: selected, editions: [{ date: selected, stories, questions }], practiceUnavailable: quiz.isError });
  }

  const [language, setLanguage] = useState(start.language);
  const [date, setDate] = useState(start.date);
  const [tab, setTab] = useState<Tab>(start.tab);
  const [topic, setTopic] = useState("all");
  const [saved, setSaved] = useState(loadSaved);
  const [notice, setNotice] = useState("");
  const [openTitle, setOpenTitle] = useState<string | null>(null);
  const listScroll = useRef(0);
  const quizHeading = useRef<HTMLHeadingElement>(null);
  const focusQuiz = useRef(false);
  const locale = language === "hi" || language === "pa" ? language : "en";
  const revisionCopy = REVISION_COPY[locale];

  function takeQuiz() {
    focusQuiz.current = true;
    setTab("quiz");
  }

  useEffect(() => {
    if (tab === "quiz" && focusQuiz.current) {
      focusQuiz.current = false;
      window.scrollTo({ top: 0 });
      quizHeading.current?.focus({ preventScroll: true });
    }
  }, [tab]);

  const feed = useQuery({
    queryKey: ["current-affairs", language],
    queryFn: () => getLearningResources({ category: "current_affairs", language, limit: 100 }),
    staleTime: 60_000,
    retry: 1,
  });
  const { days, earlier } = useMemo(() => {
    const byDay = new Map<string, { article?: LearningResourceSummary; quiz?: LearningResourceSummary }>();
    const other: LearningResourceSummary[] = [];
    for (const item of feed.data?.resources ?? []) {
      if (item.category !== "current_affairs") continue;
      const parsed = quickDay(item.publicCode);
      if (!parsed) { other.push(item); continue; }
      byDay.set(parsed.date, { ...byDay.get(parsed.date), [parsed.quiz ? "quiz" : "article"]: item });
    }
    return { days: [...byDay.entries()].sort((a, b) => b[0].localeCompare(a[0])), earlier: other };
  }, [feed.data]);
  const available = days.map(([key]) => key);
  const selected = date && available.includes(date) ? date : available[0] ?? "";
  const current = days.find(([key]) => key === selected)?.[1];

  const article = useQuery({
    queryKey: ["current-affairs-day", current?.article?.id],
    queryFn: () => getLearningResource(current!.article!.id),
    enabled: Boolean(current?.article),
    staleTime: 60_000,
    retry: 1,
  });
  const quiz = useQuery({
    queryKey: ["current-affairs-quiz", current?.quiz?.id],
    queryFn: () => getLearningResource(current!.quiz!.id),
    enabled: Boolean(current?.quiz),
    staleTime: 60_000,
    retry: 1,
  });
  const stories = useMemo(() => parseDay(article.data?.bodyMarkdown ?? ""), [article.data]);
  const questions = useMemo(() => parseQuiz(quiz.data?.bodyMarkdown ?? ""), [quiz.data]);
  const topics = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    for (const story of stories) for (const key of story.topics) counts.set(key, { label: story.topicLabels[key] ?? key, count: (counts.get(key)?.count ?? 0) + 1 });
    return [...counts.entries()];
  }, [stories]);
  const shownStories = topic === "all" ? stories : stories.filter((story) => story.topics.includes(topic));

  useEffect(() => { setTopic("all"); setOpenTitle(null); }, [selected, language]);
  useEffect(() => { setOpenTitle(null); }, [tab]);
  const openStoryItem = openTitle ? stories.find((story) => story.title === openTitle) : undefined;
  function openStory(title: string) { listScroll.current = window.scrollY; setOpenTitle(title); window.scrollTo({ top: 0 }); }
  const openIndex = openStoryItem ? shownStories.findIndex((story) => story.title === openStoryItem.title) : -1;
  const navTo = (story?: DayStory) => story && { title: story.title, onOpen: () => { setOpenTitle(story.title); window.scrollTo({ top: 0 }); } };
  function closeStory() { setOpenTitle(null); window.setTimeout(() => window.scrollTo({ top: listScroll.current }), 0); }
  useEffect(() => {
    const params = new URLSearchParams();
    if (language !== "en") params.set("lang", language);
    if (selected && (publicReader || selected !== available[0])) params.set("date", selected);
    if (tab !== "stories") params.set("tab", tab);
    const query = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
  }, [language, selected, tab, available, publicReader]);

  function toggleSaved(story: DayStory) {
    const id = storyId(language, selected, story.title);
    const next = saved.some((item) => item.id === id) ? saved.filter((item) => item.id !== id) : [{ id, date: selected, language, story }, ...saved];
    try {
      localStorage.setItem(savedKey, JSON.stringify(next));
      setSaved(next);
      setNotice("");
    } catch {
      setNotice("Could not save this story. Check your browser storage settings and try again.");
    }
  }
  async function share() {
    const params = new URLSearchParams({ date: selected });
    if (language !== "en") params.set("lang", language);
    const url = `${window.location.origin}/current-affairs?${params.toString()}`;
    const title = `Current Affairs, ${dayFormat(selected, { day: "numeric", month: "long", year: "numeric" })}`;
    try {
      if (navigator.share) { await navigator.share({ title, url }); return; }
      await navigator.clipboard.writeText(url);
      setNotice("Link copied.");
    } catch {
      // A cancelled share sheet is not an error.
    }
  }

  const loading = feed.isLoading || (Boolean(current?.article) && article.isLoading);
  const savedHere = saved.filter((item) => item.language === language);
  const revisionQuiz = selected && !feed.isError && !quiz.isError && questions.length > 0 ? (
    <button type="button" className="ca-primary ca-revision-quiz" onClick={takeQuiz}>
      {revisionCopy.quiz} <span aria-hidden="true">→</span>
    </button>
  ) : null;

  return (
    <div className="ca-page">
      <div className="ca-workspace">
      <div className="ca-container">
        <header className="ca-header">
          <div>
            <h1>Current Affairs</h1>
            <p>Read the day&rsquo;s news in minutes. Revise with the quiz.</p>
          </div>
          <div className="ca-language" role="group" aria-label="Content language">
            {LANGUAGES.map(([code, label]) => (
              <button key={code} type="button" aria-pressed={language === code} className={language === code ? "is-active" : ""}
                onClick={() => { setLanguage(code); setDate(""); }}>{label}</button>
            ))}
          </div>
        </header>

        {available.length > 0 && (
          <nav className="ca-dates" aria-label="Choose a day">
            <div className="ca-date-strip">
              {available.slice(0, 14).map((key, index) => (
                <button key={key} type="button" aria-pressed={selected === key} className={selected === key ? "is-active" : ""} onClick={() => setDate(key)}>
                  <small>{index === 0 ? "Latest" : dayFormat(key, { weekday: "short" })}</small>
                  <b>{dayFormat(key, { day: "numeric", month: "short" })}</b>
                </button>
              ))}
            </div>
            {available.length > 0 && (
              <label className="ca-jump"><CalendarDays size={18} aria-hidden="true" /><span className="sr-only">Jump to a day</span>
                <select value={selected} onChange={(event) => setDate(event.target.value)}>
                  {available.map((key) => <option key={key} value={key}>{dayFormat(key, { day: "numeric", month: "long", year: "numeric" })}</option>)}
                </select>
              </label>
            )}
          </nav>
        )}

        <nav className="ca-tabs" aria-label="Current affairs views">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" className={tab === id ? "is-active" : ""} aria-current={tab === id ? "page" : undefined} lang={id === "revision" ? locale : undefined} onClick={() => setTab(id)}>
              {id === "revision" ? revisionCopy.title : label}{id === "quiz" && questions.length > 0 ? ` (${questions.length})` : ""}{id === "saved" && savedHere.length > 0 ? ` (${savedHere.length})` : ""}
            </button>
          ))}
        </nav>

        {notice && <p className="ca-notice" role="status">{notice}</p>}

        {tab === "stories" && openStoryItem && (
          <main className="ca-main ca-detail">
            <button type="button" className="ca-back" onClick={closeStory}><ArrowLeft size={18} aria-hidden="true" /> {revisionCopy.back}</button>
            <StoryWithArrow language={language} next={navTo(shownStories[openIndex + 1])}>
              <StoryCard key={openStoryItem.title} story={openStoryItem} date={selected} language={language}
                saved={saved.some((item) => item.id === storyId(language, selected, openStoryItem.title))} onSave={() => toggleSaved(openStoryItem)} />
            </StoryWithArrow>
            <StoryNav language={language} position={openIndex + 1} total={shownStories.length}
              previous={navTo(shownStories[openIndex - 1])} next={navTo(shownStories[openIndex + 1])}
              quiz={questions.length > 0 ? { onOpen: takeQuiz } : undefined} />
          </main>
        )}

        {tab === "stories" && !openStoryItem && (
          <main className="ca-main">
            {selected && (
              <div className="ca-day-head">
                <h2>{dayFormat(selected, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</h2>
                <div className="ca-day-actions">
                  <button type="button" className="ca-chip" onClick={() => void share()}><Link2 size={15} aria-hidden="true" /> Share</button>
                  <button type="button" className="ca-chip" disabled={!stories.length || quiz.isLoading || download === "working"} onClick={downloadEdition}><FileText size={15} aria-hidden="true" /> Download PDF</button>
                </div>
              </div>
            )}
            {!loading && !feed.isError && selected && quiz.data && questions.length > 0 && (
              <button type="button" className="ca-quiz-row" onClick={takeQuiz}>
                <span className="ca-quiz-row-icon" aria-hidden="true">?</span>
                <span className="ca-quiz-row-text"><b>Today&rsquo;s quiz</b><small>{questions.length} {questions.length === 1 ? "question" : "questions"} · {Math.ceil(questions.length / 2)} min</small></span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            )}
            {topics.length > 1 && (
              <div className="ca-topic-chips" role="group" aria-label="Filter by topic">
                <button type="button" data-topic="all" aria-pressed={topic === "all"} className={topic === "all" ? "is-active" : ""} onClick={() => setTopic("all")}>All ({stories.length})</button>
                {topics.map(([key, info]) => (
                  <button key={key} type="button" data-topic={key} aria-pressed={topic === key} className={topic === key ? "is-active" : ""} onClick={() => setTopic(key)}>{info.label} ({info.count})</button>
                ))}
              </div>
            )}
            {loading ? (
              <div className="ca-list" role="status" aria-label="Loading current affairs">{[0, 1, 2].map((i) => <div key={i} className="skeleton-shimmer ca-skeleton" />)}</div>
            ) : feed.isError || article.isError ? (
              <div className="ca-empty" role="alert">
                <Newspaper aria-hidden="true" />
                <h3>Current affairs could not be loaded</h3>
                <p>Please try again to see the latest published stories.</p>
                <button type="button" className="ca-primary" onClick={() => { void feed.refetch(); void article.refetch(); }}>Try again</button>
              </div>
            ) : shownStories.length > 0 ? (
              <div className="ca-list">
                {shownStories.map((story) => (
                  <StoryPreview key={story.title} href={publicReader && current?.article ? articleHref(current.article.id, story.title) : undefined} story={story} date={selected} language={language}
                    saved={saved.some((item) => item.id === storyId(language, selected, story.title))} onSave={() => toggleSaved(story)} onOpen={() => openStory(story.title)} />
                ))}
              </div>
            ) : (
              <div className="ca-empty">
                <FileText aria-hidden="true" />
                <h3>{available.length ? "No stories for this topic" : "No stories published yet"}</h3>
                <p>{available.length ? "Choose another topic or day." : "New stories appear here as soon as they are published."}</p>
                {topic !== "all" && <button type="button" className="ca-primary" onClick={() => setTopic("all")}>Show all stories</button>}
              </div>
            )}
            {!loading && !feed.isError && selected && quiz.data && questions.length > 0 && (
              <button type="button" className="ca-quiz-cta" onClick={() => { setTab("quiz"); window.scrollTo({ top: 0 }); }}>
                <span><b>Daily quiz</b> {questions.length} {questions.length === 1 ? "question" : "questions"} on these stories</span><span aria-hidden="true">Start &rarr;</span>
              </button>
            )}
            {earlier.length > 0 && (
              <section className="ca-earlier" aria-label="Earlier briefings">
                <h2>Earlier briefings</h2>
                <ul>
                  {earlier.map((item) => (
                    <li key={item.id}>{publicReader ? <a href={articleHref(item.id)}><span>{item.title}</span><small>{formatLearningResourceDate(item)}</small></a> : <Link href={learningResourceHref(item)} data-testid={`open-learning-resource-${item.id}`}><span>{item.title}</span><small>{formatLearningResourceDate(item)}</small></Link>}</li>
                  ))}
                </ul>
              </section>
            )}
          </main>
        )}

        {tab === "revision" && (
          <main className="ca-main" lang={locale}>
            <div className="ca-revision-head">
              {selected && <time dateTime={selected}>{dayFormat(selected, { day: "numeric", month: "long", year: "numeric" })}</time>}
              <h2>{revisionCopy.title}</h2>
              <p>{revisionCopy.intro}</p>
            </div>
            {revisionQuiz}
            {loading ? (
              <div className="ca-list" role="status" aria-label="Loading current affairs"><div className="skeleton-shimmer ca-skeleton" /></div>
            ) : feed.isError || article.isError ? (
              <div className="ca-empty" role="alert">
                <Newspaper aria-hidden="true" />
                <h3>Current affairs could not be loaded</h3>
                <button type="button" className="ca-primary" onClick={() => { void feed.refetch(); if (current?.article) void article.refetch(); }}>Try again</button>
              </div>
            ) : stories.length ? (
              <ol className="ca-revision-list">
                {stories.map((story, index) => {
                  const takeaway = studentStoryDetails(story.more).revision || story.summary.trim() || story.points.find((point) => point.trim());
                  return (
                    <li key={`${index}:${story.title}`}>
                      <h3>{publicReader && current?.article ? <a href={articleHref(current.article.id, story.title)}>{story.title}</a> : story.title}</h3>
                      <p>{takeaway ? factHighlights(takeaway).map((part, i) => part.bold ? <strong key={i}>{part.text}</strong> : part.text) : revisionCopy.unavailable}</p>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <div className="ca-empty"><FileText aria-hidden="true" /><h3>{revisionCopy.empty}</h3></div>
            )}
            {stories.length > 1 && !loading && !article.isError && revisionQuiz}
          </main>
        )}

        {tab === "quiz" && (
          <main className="ca-main">
            {selected && <div className="ca-day-head"><h2 ref={quizHeading} tabIndex={-1}>Daily quiz, {dayFormat(selected, { day: "numeric", month: "long" })}</h2></div>}
            {quiz.isLoading ? (
              <div className="ca-list" role="status" aria-label="Loading quiz"><div className="skeleton-shimmer ca-skeleton" /></div>
            ) : questions.length > 0 ? (
              <Quiz key={`${language}-${selected}`} questions={questions} onStories={() => { setTab("stories"); window.scrollTo({ top: 0 }); }} />
            ) : (
              <div className="ca-empty">
                <FileText aria-hidden="true" />
                <h3>No quiz for this day</h3>
                <p>The quiz appears here when questions are published with the day&rsquo;s stories.</p>
              </div>
            )}
          </main>
        )}

        {tab === "saved" && (
          <main className="ca-main">
            <div className="ca-day-head"><h2>Saved stories</h2></div>
            {savedHere.length > 0 ? (
              <div className="ca-list">
                {savedHere.map((item) => (
                  <div key={item.id}>
                    <p className="ca-saved-date">{dayFormat(item.date, { day: "numeric", month: "long", year: "numeric" })}</p>
                    <StoryCard story={item.story} date={item.date} language={item.language} saved
                      onSave={() => {
                        const next = saved.filter((entry) => entry.id !== item.id);
                        try { localStorage.setItem(savedKey, JSON.stringify(next)); setSaved(next); } catch { setNotice("Could not update saved stories."); }
                      }} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="ca-empty">
                <Bookmark aria-hidden="true" />
                <h3>Your revision list starts here</h3>
                <p>Tap Save on any story to keep it for revision. Saved stories stay in this browser.</p>
                <button type="button" className="ca-primary" onClick={() => setTab("stories")}>Read today&rsquo;s stories</button>
              </div>
            )}
          </main>
        )}

        <p className="ca-footnote"><Check size={16} aria-hidden="true" /> Published ExamTree material for focused preparation. Always confirm important facts with the official source.</p>
      </div>
      <StudyTools
        editions={days.flatMap(([key, entry]) => entry.article ? [{date:key, id:entry.article.id}] : [])}
        selected={selected} revisionLabel={revisionCopy.title}
        readable={stories.length > 0} downloadReady={!quiz.isLoading && download !== "working"} onDailyDownload={downloadEdition} language={locale} onMonthlyDownload={downloadPack}
        onRevision={() => { setTab("revision"); window.scrollTo({top:0}); }}
        onDate={(key) => { setDate(key); setTab("stories"); setTopic("all"); window.scrollTo({top:0}); }}
      />
      </div>
      {download !== "idle" && <p className="ca-pdf-status" role={download === "failed" ? "alert" : "status"}>
        {download === "working"
          ? ({ en: "Preparing your PDF…", hi: "PDF तैयार हो रहा है…", pa: "PDF ਤਿਆਰ ਹੋ ਰਹੀ ਹੈ…" })[locale]
          : ({ en: "Could not download the PDF. Try again.", hi: "PDF डाउनलोड नहीं हो सका। फिर कोशिश करें।", pa: "PDF ਡਾਊਨਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ। ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।" })[locale]}
      </p>}
    </div>
  );
}
