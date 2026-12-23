import { matchingLists } from "../../../shared/matching-lists";
import { QuestionRichText } from "@/components/QuestionRichText";

function splitPassage(
  content: string | number | null | undefined,
) {
  const text =
    typeof content === "string"
      ? content
      : content == null
        ? ""
        : String(content);
  const passageMatch = text.match(
    /([\s\S]*?Passage:\s*)([\s\S]*?)(\n\n(?:What|Which|Choose|Identify|Arrange)\b[\s\S]*)/i,
  );

  if (!passageMatch) {
    return null;
  }

  return {
    intro: passageMatch[1].trim(),
    passage: passageMatch[2].trim(),
    question: passageMatch[3].trim(),
  };
}

export function EnglishQuestionLayout({
  content,
  lang,
  className,
}: {
  content: string | number | null | undefined;
  lang?: string;
  className?: string;
}) {
  const lists = typeof content === "string" ? matchingLists(content) : null;
  if (lists) return (
    <div className={className} lang={lang}>
      <p>{lists.instruction}</p>
      <table className="mt-3 w-full table-fixed border-collapse text-left font-normal leading-relaxed">
        <thead className="bg-slate-100">
          <tr>{lists.headings.map(title => <th key={title} scope="col" className="border border-slate-300 px-2 py-1.5 font-semibold">{title}</th>)}</tr>
        </thead>
        <tbody>{lists.rows.map(row => (
          <tr key={row[0].label}>{row.map(cell => (
            <td key={cell.label} className="border border-slate-300 p-2 align-top">
              <div className="flex gap-1.5"><strong>{cell.label}.</strong><span className="min-w-0 [overflow-wrap:anywhere]">{cell.text}</span></div>
            </td>
          ))}</tr>
        ))}</tbody>
      </table>
    </div>
  );
  const split = splitPassage(content);

  if (!split) {
    return (
      <QuestionRichText
        content={content}
        lang={lang}
        className={className}
      />
    );
  }

  return (
    <div
      className={[
        "grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="max-h-80 overflow-y-auto rounded-lg border border-slate-200 bg-slate-50/80 p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          Passage
        </p>
        {split.intro ? (
          <QuestionRichText
            content={split.intro.replace(
              /Passage:\s*$/i,
              "",
            )}
            lang={lang}
            className="mb-2 text-sm text-slate-600"
          />
        ) : null}
        <QuestionRichText
          content={split.passage}
          lang={lang}
          className="text-sm leading-7 text-slate-800"
        />
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          Question
        </p>
        <QuestionRichText
          content={split.question}
          lang={lang}
          className="text-sm leading-7 text-slate-800"
        />
      </div>
    </div>
  );
}

export default EnglishQuestionLayout;
