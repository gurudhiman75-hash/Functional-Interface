import { matchingLists } from '../../../shared/matching-lists';

export function QuestionStem({ text, className, lang, compact = false }: {
  text: string; className?: string; lang?: string; compact?: boolean;
}) {
  const lists = matchingLists(text);
  if (!lists) return <p lang={lang} className={compact ? className : `whitespace-pre-line ${className ?? ''}`}>{text}</p>;
  if (compact) return <p lang={lang} className={className}>{lists.instruction} · {lists.rows.map(row => row[0].text).join(', ')}</p>;
  return (
    <div className={className} lang={lang}>
      <p>{lists.instruction}</p>
      <table className="mt-3 w-full table-fixed border-collapse text-left font-normal leading-relaxed">
        <thead className="bg-muted">
          <tr>{lists.headings.map(title => <th key={title} scope="col" className="border px-2 py-1.5 font-semibold">{title}</th>)}</tr>
        </thead>
        <tbody>{lists.rows.map(row => (
          <tr key={row[0].label}>{row.map(cell => (
            <td key={cell.label} className="border p-2 align-top">
              <div className="flex gap-1.5"><strong>{cell.label}.</strong><span className="min-w-0 [overflow-wrap:anywhere]">{cell.text}</span></div>
            </td>
          ))}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}
