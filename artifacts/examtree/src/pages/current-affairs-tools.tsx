import { MonthlyPdf, type CurrentAffairsPrint } from "./current-affairs-print";
import { useState, useRef } from "react";
import { useQueries } from "@tanstack/react-query";
import { Archive, BookOpen, CalendarDays, ChevronRight, FileText, X } from "lucide-react";
import { getLearningResource } from "@/lib/learning-resources";
import { parseDay } from "@/lib/current-affairs-day";
import { studentStoryDetails } from "@/lib/current-affairs-story-format";

type Edition = { date: string; id: string };
type Props = {
  editions: Edition[];
  selected: string;
  count: number;
  quizState: string;
  revisionLabel: string;
  readable: boolean;
  onQuiz: () => void;
  onRevision: () => void;
  onDailyDownload: () => void;
  downloadReady: boolean;
  language: "en" | "hi" | "pa";
  onMonthlyDownload: (pack: CurrentAffairsPrint) => void;
  onDate: (date: string) => void;
};

function format(date: string, monthOnly = false) {
  return new Date(date + "T12:00:00Z").toLocaleDateString("en-IN", {
    day: monthOnly ? undefined : "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

function Roundup({ editions, selected, onDate }: Pick<Props, "editions" | "selected" | "onDate">) {
  const end = Date.parse(selected);
  const week = editions.filter(({date}) => Date.parse(date) <= end && Date.parse(date) > end - 7 * 86400000);
  const results = useQueries({queries: week.map(({id}) => ({
    queryKey: ["current-affairs-day", id],
    queryFn: () => getLearningResource(id),
    staleTime: 60000,
    retry: 1,
  }))});
  return <>
    <p>Published stories from the seven days ending {format(selected)}.</p>
    {!week.length && <p>No editions available for this week.</p>}
    {week.map(({date}, index) => {
      const result = results[index]!;
      const stories = parseDay(result.data?.bodyMarkdown ?? "");
      return <section key={date}>
        <button type="button" className="ca-link" onClick={() => onDate(date)}>{format(date)} →</button>
        {result.isLoading ? <p>Loading…</p> : result.isError ?
          <button type="button" onClick={() => void result.refetch()}>Retry this edition</button> :
          stories.length ? stories.map((story, i) => <p key={i}><strong>{story.title}</strong><br />
            {studentStoryDetails(story.more).revision || story.summary || story.points[0]}
          </p>) : <p>No stories in this edition.</p>}
      </section>;
    })}
  </>;
}

export function StudyTools(props: Props) {
  const { count, editions, readable, selected } = props;
  const [panel, setPanel] = useState<"Weekly roundup" | "Monthly archive" | "Monthly PDF" | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  function open(title: NonNullable<typeof panel>) {
    setPanel(title);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  function choose(date: string) {
    dialog.current?.close();
    props.onDate(date);
  }
  return <aside className="ca-rail" aria-label="Quiz and study tools">
    <section className="ca-quiz-panel">
      <div className="ca-quiz-copy">
        <div className="ca-paper" aria-hidden="true"><i>✓</i><i>✓</i><i>✓</i><b /></div>
        <div><h2>Daily quiz</h2>
          <p>{count ? "Test yourself on this edition." : props.quizState}</p>
          {count > 0 && <strong>{count} {count === 1 ? "question" : "questions"} · {Math.ceil(count / 2)} min</strong>}
        </div>
      </div>
      {count > 0 && <button type="button" className="ca-primary" onClick={props.onQuiz}>Start quiz →</button>}
    </section>
    <section className="ca-tools">
      <h2>Study tools</h2>
      <button type="button" disabled={!readable} onClick={props.onRevision}><BookOpen />{props.revisionLabel}<ChevronRight /></button>
      <button type="button" disabled={!readable || !props.downloadReady} onClick={props.onDailyDownload}><FileText />Daily PDF<ChevronRight /></button>
      <button type="button" disabled={!selected} onClick={() => open("Weekly roundup")}><CalendarDays />Weekly roundup<ChevronRight /></button>
      <button type="button" disabled={!editions.length} onClick={() => open("Monthly archive")}><Archive />Monthly archive<ChevronRight /></button>
      <button type="button" onClick={() => open("Monthly PDF")}><FileText />Monthly PDF<ChevronRight /></button>
    </section>
    <dialog className="ca-library" ref={dialog} aria-label={panel ?? "Study tools"} onClose={() => setPanel(null)}>
      <header><h2>{panel}</h2><button type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X /></button></header>
      {panel === "Monthly PDF" && <MonthlyPdf selected={selected} language={props.language} busy={!props.downloadReady} onDownload={(pack) => {
        dialog.current?.close();
        props.onMonthlyDownload(pack);
      }} />}
      {panel === "Weekly roundup" && <Roundup editions={editions} selected={selected} onDate={choose} />}
      {panel === "Monthly archive" && editions.map(({date}, index) => <div key={date}>
        {date.slice(0,7) !== editions[index-1]?.date.slice(0,7) && <h3>{format(date,true)}</h3>}
        <button type="button" className="ca-chip" onClick={() => choose(date)}>{format(date)} <ChevronRight size={16} /></button>
      </div>)}
    </dialog>
  </aside>;
}
