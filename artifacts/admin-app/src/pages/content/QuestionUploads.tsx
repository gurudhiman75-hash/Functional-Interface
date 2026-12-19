import { useState, useEffect, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Download, UploadCloud } from "lucide-react";
import { adminRequest } from "@/lib/admin-request";
import { useAdminPermissions } from "@/integrations/AdminPermissionContext";
import { labels, keys, parseFile, exportCsv, type Row } from "./upload-file";
import { getQuestionStudioReviewPage } from "@/features/question-studio/api";
import { readReview } from "@/features/question-studio/review-exchange";
import "./uploads.css";

type Path = {
  subject: string;
  chapter: string;
  topic: string;
  subjectName: string;
  chapterName: string;
  topicName: string;
};
type Status = "invalid" | "duplicate" | "approved" | "ready";
type Item = {
  id: string;
  rowNo: number;
  groupId: string;
  data: Row;
  issues: string[];
  duplicate: string | null;
  review: string | null;
  status: Status;
  questionId: string | null;
};
type Batch = {
  id: string;
  filename: string;
  total: number;
  approved: number;
  createdAt: string;
};
type Detail = {
  id: string;
  revision: number;
  items: Item[];
  approved?: number;
};
const api = "/admin/question-uploads";
const states = {
  all: "All rows",
  ready: "Ready",
  invalid: "Needs fixes",
  duplicate: "Duplicates",
  approved: "Approved",
};
const languages = [
  ["en", "English"],
  ["hi", "Hindi"],
  ["pa", "Punjabi"],
];
const difficulties = ["Easy", "Medium", "Hard"].map((x) => [x, x]);
const templates = [
  new URL("./questions.xlsx", import.meta.url).href,
  new URL("./multilingual.xlsx", import.meta.url).href,
];
function Field({ name, children }: { name: string; children: ReactNode }) {
  return (
    <label className="grid gap-1 text-xs font-medium">
      {name}
      {children}
    </label>
  );
}
function Fields({
  paths,
  value,
  onChange,
  bulk = false,
  editing = false,
}: {
  paths: Path[];
  value: Partial<Row>;
  onChange: (v: Partial<Row>) => void;
  bulk?: boolean;
  editing?: boolean;
}) {
  const subset = paths.filter((p) => p.subject === value.subject);
  const chapters = subset.some((p) => p.chapter);
  function select(
    k: keyof Row,
    list: string[][],
    placeholder: string,
    reset: Partial<Row> = {},
  ) {
    const choices = new Map(list.map(([a, b]) => [a, b] as const));
    const current = value[k] || "";
    return (
      <Field name={labels[k]} key={k}>
        <select
          value={current}
          onChange={(e) =>
            onChange({ ...value, ...reset, [k]: e.target.value })
          }
        >
          <option value="">{placeholder}</option>
          {current && !choices.has(current) && (
            <option value={current}>{current} (check)</option>
          )}
          {[...choices].map(([id, title]) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>
      </Field>
    );
  }
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {select(
        "subject",
        paths.map((p) => [p.subject, p.subjectName]),
        "Choose subject",
        { chapter: "", topic: "" },
      )}
      {select(
        "chapter",
        subset.filter((p) => p.chapter).map((p) => [p.chapter, p.chapterName]),
        chapters ? "Direct topics / choose chapter" : "No chapter",
        { topic: "" },
      )}
      {select(
        "topic",
        subset
          .filter((p) => p.chapter === (value.chapter || ""))
          .map((p) => [p.topic, p.topicName]),
        "Choose topic",
      )}
      {select(
        "language",
        languages,
        bulk
          ? "No change"
          : editing
            ? "Choose language"
            : "Multilingual / from file",
      )}
      {select("difficulty", difficulties, bulk ? "No change" : "Medium")}
      {!bulk && !editing && (
        <Field name="Source (optional)">
          <input
            value={value.source || ""}
            onChange={(e) => onChange({ ...value, source: e.target.value })}
          />
        </Field>
      )}
    </div>
  );
}
function report(items: Item[]) {
  const url = URL.createObjectURL(
    new Blob(
      [
        exportCsv([
          ["Row", "Issues", ...Object.values(labels)],
          ...items
            .filter((i) => ["invalid", "duplicate"].includes(i.status))
            .map((i) => [
              String(i.rowNo),
              [
                ...i.issues,
                i.duplicate ? "Possible duplicate of " + i.duplicate : "",
              ]
                .filter(Boolean)
                .join(" • ") || "Check linked reference",
              ...keys.map((k) => i.data[k]),
            ]),
        ]),
      ],
      { type: "text/csv;charset=utf-8" },
    ),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "question-upload-errors.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function QuestionUploads() {
  const [params] = useSearchParams();
  const { hasPermission } = useAdminPermissions(),
    canEdit = hasPermission("content.questions.update"),
    canApprove = hasPermission("content.questions.approve"),
    canDelete = hasPermission("content.questions.delete");
  const [catalog, setCatalog] = useState<{ paths: Path[]; batches: Batch[] }>({
    paths: [],
    batches: [],
  });
  const [batch, setBatch] = useState<Detail>(),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [note, setNote] = useState("");
  const [file, setFile] = useState<File>(),
    [defaults, setDefaults] = useState<Partial<Row>>({
      language: "en",
      difficulty: "Medium",
    }),
    [show, setShow] = useState(false);
  const [selected, setSelected] = useState<string[]>([]),
    [edit, setEdit] = useState<Item>(),
    [bulk, setBulk] = useState<Partial<Row>>({}),
    [bulkOpen, setBulkOpen] = useState(false);
  const [filter, setFilter] = useState<keyof typeof states>("all"),
    [query, setQuery] = useState(""),
    [page, setPage] = useState(0);
  const items = batch?.items ?? [],
    ready = items.filter((i) => i.status === "ready"),
    paths = catalog.paths;
  const visible = items.filter(
    (i) =>
      (filter === "all" || filter === i.status) &&
      [i.data.question, i.data.ref, i.data.language, String(i.rowNo)]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const slice = visible.slice(page * 40, page * 40 + 40);
  const pending = visible.filter((i) => i.status !== "approved");
  const chosen = items.filter((i) => selected.includes(i.id));
  async function run(job: () => Promise<void>) {
    setBusy(true);
    setError("");
    setNote("");
    try {
      await job();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed");
    } finally {
      setBusy(false);
    }
  }
  function focus(d?: Detail) {
    setBatch(d);
    setSelected([]);
    setEdit(undefined);
    setBulk({});
    setBulkOpen(false);
    setPage(0);
    setQuery("");
    setFilter("all");
  }
  async function load(id?: string) {
    const c = await adminRequest<typeof catalog>(api);
    setCatalog(c);
    const target = id || c.batches[0]?.id;
    focus(target ? await adminRequest<Detail>(api + "/" + target) : undefined);
    setShow(!target || (!id && params.get("review") === "1"));
  }
  useEffect(() => {
    void run(() => load());
  }, []);
  function upload() {
    void run(async () => {
      if (!file) throw Error("Select a file");
      const review = /\.json$/i.test(file.name);
      if (review && file.size > 8 * 1024 * 1024)
        throw Error("Choose a JSON file up to 8 MB.");
      const rows = review
        ? await readReview(await file.text(), getQuestionStudioReviewPage)
        : await parseFile(file);
      const body = JSON.stringify({ filename: file.name, defaults, rows });
      if (new Blob([body]).size > 24000000)
        throw Error("Split the workbook into smaller files");
      const d = await adminRequest<Detail>(api, { method: "POST", body });
      focus(d);
      setShow(false);
      setFile(undefined);
      const flagged = review
        ? d.items.filter((i) => i.data.reference.startsWith("AI review ·"))
            .length
        : 0;
      setNote(
        "Imported " +
          d.items.length +
          " rows for review." +
          (flagged
            ? " " + flagged + " AI notes need attention under Needs fixes."
            : ""),
      );
      setCatalog(await adminRequest<typeof catalog>(api));
    });
  }
  function action(name: string, targets: Item[], patch?: Partial<Row>) {
    if (!batch) return;
    const groups = new Set(targets.map((i) => i.groupId));
    const affected =
      name === "approve" ? ready.filter((i) => groups.has(i.groupId)) : targets;
    if (
      name === "delete" &&
      !window.confirm(
        "Delete " + affected.length + " selected rows from the queue?",
      )
    )
      return;
    if (
      name === "approve" &&
      !window.confirm(
        "Approve " +
          affected.length +
          " rows, including linked languages, into the Question Bank?",
      )
    )
      return;
    void run(async () => {
      const d = await adminRequest<Detail>(api + "/" + batch.id + "/" + name, {
        method: "POST",
        body: JSON.stringify({
          revision: batch.revision,
          ids: affected.map((i) => i.id),
          patch,
        }),
      });
      focus(d);
      setCatalog({
        ...catalog,
        batches: catalog.batches.map((b) =>
          b.id === d.id
            ? {
                ...b,
                total: d.items.length,
                approved: d.items.filter((i) => i.status === "approved").length,
              }
            : b,
        ),
      });
      setNote(
        name === "approve"
          ? d.approved +
              " questions added to the bank. Remaining rows were rechecked."
          : "Queue updated and revalidated.",
      );
    });
  }
  return (
    <main className="qupload space-y-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            className="text-xs text-muted-foreground"
            to="/content/questions/generate"
          >
            Question Studio /
          </Link>
          <h1 className="text-2xl font-semibold">Upload Queue</h1>
        </div>
        {canEdit && (
          <button
            disabled={busy}
            className="primary"
            onClick={() => setShow(!show)}
          >
            <UploadCloud size={17} />
            {show ? "Close upload" : "Upload questions"}
          </button>
        )}
      </header>
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">
          {error}
        </p>
      )}
      <div role="status" className="text-sm">
        {busy ? "Working…" : note}
      </div>
      <fieldset disabled={busy} className="min-w-0 space-y-4">
        {show && canEdit && (
          <section className="space-y-4">
            <div className="flex flex-wrap justify-between gap-2">
              <h2>New batch</h2>
              <div className="flex flex-wrap gap-4">
                {templates.map((url, i) => (
                  <a
                    key={url}
                    href={url}
                    download={i ? "multilingual.xlsx" : "questions.xlsx"}
                  >
                    <Download size={15} />
                    {i ? "Multilingual template" : "Simple template"}
                  </a>
                ))}
              </div>
            </div>
            {file && /\.json$/i.test(file.name) && (
              <div role="status" className="rounded-lg border p-3">
                Select the taxonomy for this batch. Languages come from the
                file. AI review notes appear under Reference and hold approval
                until you supply a checked explanation. Originals stay in
                Question Studio.
              </div>
            )}
            <Fields paths={paths} value={defaults} onChange={setDefaults} />
            <p>
              File values override these defaults. For translations, use the
              same Reference ID and option order with a different language on
              each row.
            </p>
            <div className="rounded-xl border border-dashed bg-muted/30 p-5">
              <input
                type="file"
                accept=".xlsx,.csv,.json"
                onChange={(e) => setFile(e.target.files?.[0])}
              />
              <p>
                Review JSON, UTF-8 CSV or XLSX · First worksheet · 2,000 rows ·
                8 MB. Paste formulas as values. Use HTTPS links for images.
              </p>
            </div>
            <button className="primary" disabled={!file} onClick={upload}>
              Import for review
            </button>
          </section>
        )}
        {!catalog.batches.length && !busy && (
          <section>No batches yet. Download a template to begin.</section>
        )}
        {batch && (
          <>
            <div className="flex flex-wrap gap-2">
              <select
                className="min-w-0 flex-1"
                aria-label="Upload batch"
                value={batch.id}
                onChange={(e) => void run(() => load(e.target.value))}
              >
                {catalog.batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.filename} · {new Date(b.createdAt).toLocaleString()} ·{" "}
                    {b.approved}/{b.total} approved
                  </option>
                ))}
              </select>
              <button onClick={() => void run(() => load(batch.id))}>
                Refresh
              </button>
              <button onClick={() => report(items)}>
                <Download size={15} />
                Error report
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {(Object.keys(states) as (keyof typeof states)[]).map((k) => (
                <button
                  key={k}
                  className="stat"
                  aria-pressed={filter === k}
                  onClick={() => {
                    setFilter(k);
                    setPage(0);
                    setSelected([]);
                  }}
                >
                  {states[k]}
                  <b>
                    {k === "all"
                      ? items.length
                      : items.filter((i) => i.status === k).length}
                  </b>
                </button>
              ))}
            </div>
            {edit && (
              <section className="space-y-3">
                <h2>
                  Row {edit.rowNo} · {states[edit.status]}
                </h2>
                <Fields
                  paths={paths}
                  value={edit.data}
                  onChange={(v) =>
                    setEdit({ ...edit, data: { ...edit.data, ...v } })
                  }
                  editing
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  {keys
                    .filter(
                      (k) =>
                        ![
                          "subject",
                          "chapter",
                          "topic",
                          "language",
                          "difficulty",
                        ].includes(k),
                    )
                    .map((k) => (
                      <Field key={k} name={labels[k]}>
                        <textarea
                          rows={["question", "explanation"].includes(k) ? 4 : 1}
                          value={edit.data[k]}
                          onChange={(e) =>
                            setEdit({
                              ...edit,
                              data: { ...edit.data, [k]: e.target.value },
                            })
                          }
                        />
                      </Field>
                    ))}
                </div>
                <button
                  className="primary"
                  onClick={() => action("edit", [edit], edit.data)}
                >
                  Save & recheck
                </button>{" "}
                <button onClick={() => setEdit(undefined)}>Cancel</button>
              </section>
            )}
            <section className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <input
                  className="min-w-0 flex-1"
                  aria-label="Find rows"
                  placeholder="Find question, reference or row"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(0);
                    setSelected([]);
                  }}
                />
                {canApprove && (
                  <button
                    className="primary"
                    disabled={!ready.length}
                    onClick={() => action("approve", ready)}
                  >
                    Approve all ready ({ready.length})
                  </button>
                )}
              </div>
              {!!chosen.length && (
                <div className="flex flex-wrap items-center gap-2">
                  {chosen.length} selected
                  {canEdit && (
                    <button onClick={() => setBulkOpen(!bulkOpen)}>
                      Bulk edit
                    </button>
                  )}
                  {canApprove && (
                    <button
                      disabled={chosen.some((i) => i.status !== "ready")}
                      onClick={() => action("approve", chosen)}
                    >
                      Approve selected
                    </button>
                  )}
                  {canDelete && (
                    <button
                      className="text-red-600"
                      onClick={() => action("delete", chosen)}
                    >
                      Delete selected
                    </button>
                  )}
                  <button onClick={() => setSelected([])}>Clear</button>
                </div>
              )}
              {bulkOpen && !!chosen.length && (
                <>
                  <Fields paths={paths} value={bulk} onChange={setBulk} bulk />
                  <button
                    disabled={!bulk.topic && !bulk.difficulty && !bulk.language}
                    onClick={() =>
                      action("edit", chosen, {
                        ...(bulk.topic
                          ? {
                              subject: bulk.subject,
                              chapter: bulk.chapter || "",
                              topic: bulk.topic,
                            }
                          : {}),
                        ...(bulk.difficulty
                          ? { difficulty: bulk.difficulty }
                          : {}),
                        ...(bulk.language ? { language: bulk.language } : {}),
                      })
                    }
                  >
                    Apply changes
                  </button>
                </>
              )}
              <div className="overflow-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr>
                      <th>
                        <input
                          type="checkbox"
                          aria-label="Select all filtered pending rows"
                          checked={
                            !!pending.length &&
                            pending.length === selected.length
                          }
                          onChange={(e) =>
                            setSelected(
                              e.target.checked ? pending.map((i) => i.id) : [],
                            )
                          }
                        />
                      </th>
                      <th>Row</th>
                      <th>Question</th>
                      <th>Review</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {slice.map((i) => (
                      <tr key={i.id}>
                        <td>
                          <input
                            type="checkbox"
                            disabled={i.status === "approved"}
                            aria-label={"Select row " + i.rowNo}
                            checked={selected.includes(i.id)}
                            onChange={(e) =>
                              setSelected(
                                e.target.checked
                                  ? [...selected, i.id]
                                  : selected.filter((id) => id !== i.id),
                              )
                            }
                          />
                        </td>
                        <td>{i.rowNo}</td>
                        <td className="min-w-64">
                          <p>
                            {i.data.language.toUpperCase()} ·{" "}
                            {paths.find((p) => p.topic === i.data.topic)
                              ?.topicName ||
                              i.data.topic ||
                              "No topic"}{" "}
                            · {i.data.difficulty}{" "}
                            {i.data.ref && " · #" + i.data.ref}
                          </p>
                          <details>
                            <summary className="cursor-pointer font-medium">
                              {i.data.question || "Missing question"}
                            </summary>
                            {(["a", "b", "c", "d"] as const).map((k) => (
                              <div
                                key={k}
                                className={
                                  i.data.answer === k.toUpperCase()
                                    ? "font-bold"
                                    : ""
                                }
                              >
                                {k.toUpperCase()}. {i.data[k]}
                              </div>
                            ))}
                            <div className="mt-2 whitespace-pre-wrap">
                              {i.data.explanation}
                            </div>
                            {keys.slice(13).map(
                              (k) =>
                                i.data[k] && (
                                  <p key={k}>
                                    {labels[k]} · {i.data[k]}
                                  </p>
                                ),
                            )}
                          </details>
                        </td>
                        <td className="min-w-40">
                          <span className={"badge " + i.status}>
                            {states[i.status]}
                          </span>
                          {i.data.reference?.startsWith("AI review ·") && (
                            <p className="font-semibold">
                              {
                                i.data.reference.split(
                                  "\nProposed explanation",
                                )[0]
                              }
                            </p>
                          )}
                          {i.issues.map((t) => (
                            <p key={t}>{t}</p>
                          ))}
                          {i.duplicate && (
                            <p>
                              {i.review === i.duplicate
                                ? "Reviewed"
                                : "Matches"}{" "}
                              · {i.duplicate}
                            </p>
                          )}
                          {i.status === "duplicate" && !i.duplicate && (
                            <p>Check linked language</p>
                          )}
                        </td>
                        <td>
                          <div className="flex flex-wrap gap-1">
                            {i.questionId ? (
                              <Link to={"/content/questions/" + i.questionId}>
                                View in bank
                              </Link>
                            ) : (
                              <>
                                {canEdit && (
                                  <button
                                    onClick={() => {
                                      setEdit(i);
                                      document
                                        .querySelector(".qupload")
                                        ?.scrollIntoView();
                                    }}
                                  >
                                    Edit
                                  </button>
                                )}
                                {canEdit &&
                                  i.duplicate &&
                                  i.review !== i.duplicate && (
                                    <button onClick={() => action("keep", [i])}>
                                      Keep both
                                    </button>
                                  )}
                                {canApprove && i.status === "ready" && (
                                  <button
                                    onClick={() => action("approve", [i])}
                                  >
                                    Approve
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!slice.length && <p>No matching rows.</p>}
              <div className="flex items-center justify-end gap-3">
                <button disabled={!page} onClick={() => setPage(page - 1)}>
                  Previous
                </button>
                {page + 1} / {Math.max(1, Math.ceil(visible.length / 40))}
                <button
                  disabled={(page + 1) * 40 >= visible.length}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </button>
              </div>
            </section>
          </>
        )}
      </fieldset>
    </main>
  );
}
