import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  Bookmark,
  BookOpen,
  CalendarDays,
  Check,
  FileText,
  Newspaper,
  Search,
  Target,
} from "lucide-react";
import {
  getLearningResources,
  learningResourceHref,
  formatLearningResourceDate,
  type LearningResourceSummary,
} from "@/lib/learning-resources";
import "./current-affairs.css";

const storageKey = "examtree-current-affairs-saved-v1";
function loadSaved(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(value)
      ? value.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}
function dateKey(item: LearningResourceSummary) {
  return (item.contentDate || item.publishedAt).slice(0, 10);
}

export default function CurrentAffairsPage() {
  const [tab, setTab] = useState("daily");
  const [language, setLanguage] = useState("en");
  const [date, setDate] = useState("");
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState("all");
  const [saved, setSaved] = useState(loadSaved);
  const [saveError, setSaveError] = useState(false);
  const feed = useQuery({
    queryKey: ["current-affairs", language],
    queryFn: () =>
      getLearningResources({
        category: "current_affairs",
        language,
        limit: 100,
      }),
    staleTime: 60_000,
    retry: 1,
  });
  const items = useMemo(
    () =>
      [...(feed.data?.resources ?? [])].sort((a, b) =>
        dateKey(b).localeCompare(dateKey(a)),
      ),
    [feed.data],
  );
  const scopes = useMemo(
    () => [
      ...new Map(
        items.flatMap((item) =>
          item.exams.map((exam) => [exam.id, exam.name] as const),
        ),
      ).entries(),
    ],
    [items],
  );
  const selectedDate = date || (items[0] ? dateKey(items[0]) : "");
  const visible = items.filter(
    (item) =>
      (tab !== "saved" || saved.includes(item.id)) &&
      (tab !== "daily" || dateKey(item) === selectedDate) &&
      (scope === "all" || item.exams.some((exam) => exam.id === scope)) &&
      `${item.title} ${item.summary ?? ""}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const groups = new Map<string, LearningResourceSummary[]>();
  visible.forEach((item) => {
    const key = tab === "monthly" ? dateKey(item).slice(0, 7) : "stories";
    groups.set(key, [...(groups.get(key) ?? []), item]);
  });
  function toggleSaved(id: string) {
    const next = saved.includes(id)
      ? saved.filter((value) => value !== id)
      : [...saved, id];
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSaved(next);
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }
  function card(item: LearningResourceSummary, featured: boolean) {
    const isSaved = saved.includes(item.id);
    return (
      <article
        key={item.id}
        className={`ca-story ${featured ? "ca-featured" : ""}`}
      >
        <div className="ca-story-copy">
          <div className="ca-meta">
            <span className="ca-badge">
              {item.isGeneral
                ? "General awareness"
                : item.exams[0]?.name || "Current affairs"}
            </span>
            <span>{item.format === "pdf" ? "PDF" : "Article"}</span>
          </div>
          <h3>
            <Link href={learningResourceHref(item)}>{item.title}</Link>
          </h3>
          <p>
            {item.summary ||
              "Open this briefing for the complete published material."}
          </p>
          <div className="ca-story-footer">
            <span>
              <CalendarDays size={15} aria-hidden="true" />
              {formatLearningResourceDate(item)}
            </span>
            <Link
              className="ca-primary ca-read"
              href={learningResourceHref(item)}
            >
              {item.format === "pdf" && !item.hasInlineContent
                ? "Open resource"
                : "Read summary"}
            </Link>
            <button
              className="ca-save"
              onClick={() => toggleSaved(item.id)}
              aria-label={`${isSaved ? "Unsave" : "Save"} ${item.title}`}
              aria-pressed={isSaved}
            >
              <Bookmark size={20} fill={isSaved ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
        {featured && (
          <div className="ca-feature-art" aria-hidden="true">
            <Newspaper size={62} strokeWidth={1.2} />
            <span>THE DAILY BRIEF</span>
          </div>
        )}
      </article>
    );
  }
  return (
    <div className="ca-page">
      <div className="ca-container">
        <header className="ca-header">
          <div>
            <h1>Current Affairs</h1>
            <p>Read. Revise. Practise.</p>
          </div>
          <div
            className="ca-language"
            role="group"
            aria-label="Content language"
          >
            {[
              ["en", "English"],
              ["hi", "Hindi"],
              ["pa", "Punjabi"],
            ].map(([code, label]) => (
              <button
                key={code}
                aria-pressed={language === code}
                className={language === code ? "is-active" : ""}
                onClick={() => {
                  setLanguage(code);
                  setDate("");
                  setScope("all");
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </header>
        <nav className="ca-tabs" aria-label="Current affairs views">
          {[
            ["daily", "Daily updates"],
            ["monthly", "Monthly revision"],
            ["saved", "Saved"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-current={tab === id ? "page" : undefined}
              className={tab === id ? "is-active" : ""}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="ca-tools">
          <label className="ca-date">
            <CalendarDays size={19} />
            <span className="sr-only">Briefing date</span>
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => {
                setDate(event.target.value);
                setTab("daily");
              }}
            />
          </label>
          <label className="ca-search">
            <Search size={18} />
            <span className="sr-only">Search current affairs</span>
            <input
              type="search"
              placeholder="Search current affairs"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
        <div className="ca-filters" role="group" aria-label="Exam coverage">
          <button
            aria-pressed={scope === "all"}
            className={scope === "all" ? "is-active" : ""}
            onClick={() => setScope("all")}
          >
            All exams
          </button>
          {scopes.map(([id, name]) => (
            <button
              key={id}
              aria-pressed={scope === id}
              className={scope === id ? "is-active" : ""}
              onClick={() => setScope(id)}
            >
              {name}
            </button>
          ))}
        </div>
        {saveError && (
          <p role="alert">
            Could not save this story. Check your browser storage settings and
            try again.
          </p>
        )}
        <div className="ca-layout">
          <main className="ca-feed">
            <div className="ca-section-heading">
              <h2>
                {tab === "monthly"
                  ? "Monthly revision"
                  : tab === "saved"
                    ? "Saved stories"
                    : "Daily briefing"}
              </h2>
              <span>
                {visible.length}{" "}
                {visible.length === 1 ? "briefing" : "briefings"}
              </span>
            </div>
            {feed.isLoading ? (
              <div
                role="status"
                aria-label="Loading current affairs"
                className="ca-grid"
              >
                {[0, 1, 2].map((i) => (
                  <div key={i} className="skeleton-shimmer ca-skeleton" />
                ))}
              </div>
            ) : feed.isError ? (
              <div className="ca-empty" role="alert">
                <Newspaper />
                <h3>Current affairs could not be loaded</h3>
                <p>Please try again to see the latest published briefings.</p>
                <button className="ca-primary" onClick={() => feed.refetch()}>
                  Try again
                </button>
              </div>
            ) : visible.length ? (
              [...groups].map(([key, list]) => (
                <section key={key}>
                  {tab === "monthly" && (
                    <h3 className="ca-month">
                      {new Intl.DateTimeFormat("en-IN", {
                        month: "long",
                        year: "numeric",
                        timeZone: "UTC",
                      }).format(new Date(`${key}-01T12:00:00Z`))}
                    </h3>
                  )}
                  <div className="ca-grid">
                    {list.map((item, index) => card(item, index === 0))}
                  </div>
                </section>
              ))
            ) : (
              <div className="ca-empty">
                <BookOpen />
                <h3>
                  {tab === "saved"
                    ? "Your revision collection starts here"
                    : "No briefings found"}
                </h3>
                <p>
                  {tab === "saved"
                    ? "Bookmark stories to return to them during revision. Saved stories stay in this browser."
                    : "Try another date, language or exam filter. New briefings appear here when published."}
                </p>
                <button
                  className="ca-primary"
                  onClick={() => {
                    setQuery("");
                    setDate("");
                    setScope("all");
                    setTab("daily");
                  }}
                >
                  Show latest briefing
                </button>
              </div>
            )}
          </main>
          <aside className="ca-sidebar">
            <section className="ca-quiz">
              <Target size={25} />
              <h2>Turn your reading into practice</h2>
              <p>Build confidence with published ExamTree tests.</p>
              <Link href="/mock-tests" className="ca-white-button">
                Browse practice tests
              </Link>
            </section>
            <section className="ca-panel">
              <h2>Your revision collection</h2>
              <div className="ca-collection">
                <Bookmark size={22} />
                <strong>
                  {items.filter((item) => saved.includes(item.id)).length}
                </strong>
                <span>saved in this language</span>
              </div>
              <p>Keep useful briefings close for your next revision session.</p>
              <button
                className="ca-text-button"
                onClick={() => setTab("saved")}
              >
                View saved stories
              </button>
              <small>Saved on this browser</small>
            </section>
            <section className="ca-panel">
              <h2>Quick revision</h2>
              <button
                className="ca-quick"
                onClick={() => {
                  setTab("monthly");
                  setQuery("");
                  setScope("all");
                }}
              >
                <CalendarDays size={19} /> Browse by month
              </button>
              <button
                className="ca-quick"
                onClick={() => {
                  setTab("saved");
                  setQuery("");
                  setScope("all");
                }}
              >
                <Bookmark size={19} /> Saved stories
              </button>
              <Link className="ca-quick" href="/resources/notes">
                <FileText size={19} /> Study notes
              </Link>
            </section>
            <p className="ca-footnote">
              <Check size={17} /> Published ExamTree material for focused
              preparation.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
