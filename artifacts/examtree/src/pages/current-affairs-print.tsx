import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import { parseDay, parseQuiz } from "@/lib/current-affairs-day";

import { dateLabel, PDF_COPY, type CurrentAffairsPrint, type PdfLanguage } from "./current-affairs-pdf-model";
export type { CurrentAffairsPrint } from "./current-affairs-pdf-model";

const MONTH = /^[1-9]\d{3}-(?:0[1-9]|1[0-2])$/;
type MonthResponse = { month: string; language: string; editions: { id: string; date: string; bodyMarkdown: string | null; quizMarkdown?: string | null }[] };

export function MonthlyPdf({ selected, language, onDownload, busy }: { selected: string; language: PdfLanguage; onDownload: (pack: CurrentAffairsPrint) => void; busy: boolean }) {
  const copy = PDF_COPY[language];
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
      const editions = result.editions.map(({ id, date, bodyMarkdown, quizMarkdown }) => {
        const stories = parseDay(bodyMarkdown ?? "");
        if (!date.startsWith(month + "-") || stories.length === 0) throw new Error("Incomplete monthly edition");
        return { id, date, stories, questions: parseQuiz(quizMarkdown ?? "") };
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
        <button className="ca-primary" type="button" disabled={busy} onClick={() => onDownload({ kind: "monthly", period: month, editions: query.data })}>{copy.save}</button>
      </> : <p role="status">{copy.none}</p>)}
  </div>;
}
