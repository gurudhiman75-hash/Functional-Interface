import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getQuestionStudioReviewPage,
  getQuestionStudioNativeEditorial,
  getQuestionStudioNativeReviewLocalizations,
} from "./api";
import { hasVerifiedNativeLocaleEngine } from "./NativeLocaleReview";
import { exportReview, guidance } from "./review-exchange";

type Props = {
  ids: string[];
  selected?: string[];
  languages: ReadonlyMap<string, string[]>;
  disabled: boolean;
  label?: string;
};
export function DownloadReviewBatch({
  ids,
  selected,
  languages,
  disabled,
  label,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [instructions, setInstructions] = useState(guidance);
  const [multi, setMulti] = useState(true);
  const [busy, setBusy] = useState(""),
    [error, setError] = useState("");
  const [result, setResult] =
    useState<Awaited<ReturnType<typeof exportReview>>>();
  const [done, setDone] = useState(false);
  function save(pack: NonNullable<typeof result>) {
    const url = URL.createObjectURL(
      new Blob([pack.data], { type: "application/json;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download =
      "ExamTree-Review-" + ids[0].slice(0, 8) + "-" + pack.count + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    setDone(true);
  }
  async function prepare() {
    setError("");
    setBusy("Loading the review queue…");
    try {
      const pack = await exportReview(
        ids,
        selected,
        {
          page: getQuestionStudioReviewPage,
          preview: getQuestionStudioNativeReviewLocalizations,
          editorial:
            import.meta.env.VITE_QUESTION_STUDIO_NATIVE_EDITORIAL_ENABLED ===
            "true"
              ? getQuestionStudioNativeEditorial
              : undefined,
          supports: (item) =>
            hasVerifiedNativeLocaleEngine(
              item,
              languages.get(String(item.payload?.packageId)) ?? [],
            ),
        },
        multi,
        instructions,
        (n, total) =>
          setBusy("Preparing " + n + " of " + total + " questions…"),
      );
      setResult(pack);
      if (!pack.warnings.length) save(pack);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not download this batch.",
      );
    } finally {
      setBusy("");
    }
  }
  return (
    <>
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={disabled || !ids.length || !!busy}
        onClick={() => {
          setDone(false);
          setResult(undefined);
          setError("");
          dialog.current?.showModal();
        }}
      >
        <Download className="mr-1.5 size-4" />
        {label ?? "Download batch"}
      </Button>
      <dialog
        aria-label="Download questions for AI editing"
        className="m-auto w-[min(94vw,38rem)] max-h-[90vh] overflow-auto rounded-xl border bg-background p-6 text-left text-sm text-foreground shadow-xl backdrop:bg-black/40"
        ref={dialog}
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
        onClose={() => setResult(undefined)}
      >
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Download for AI editing</h2>
          <p className="text-muted-foreground">
            {selected
              ? selected.length + " checked questions"
              : ids.length === 1
                ? "Entire batch, including questions hidden by filters"
                : "All " +
                  ids.length +
                  " runs in this batch, across all pages"}{" "}
            · JSON
          </p>
          {!result ? (
            <>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={multi}
                  disabled={!!busy}
                  onChange={(e) => setMulti(e.target.checked)}
                />
                Include available Hindi and Punjabi versions
              </label>
              <label className="block font-medium">
                Instructions for the AI
                <textarea
                  className="mt-2 block w-full rounded-md border bg-background p-3 text-sm font-normal leading-6"
                  rows={9}
                  disabled={!!busy}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
              </label>
              <p className="text-xs text-muted-foreground">
                Save any edits first. Only the file is downloaded. It contains
                question text, answer keys and reference IDs. Nothing is sent to
                an AI automatically.
              </p>
            </>
          ) : (
            <>
              <p role="status" className="font-medium">
                {done ? "Download started" : "Ready to download"} ·{" "}
                {result.count} questions · {result.rows} language rows
              </p>
              {!!result.warnings.length && (
                <div className="rounded-lg bg-amber-50 p-3 text-amber-950">
                  <p>
                    {result.omitted} questions omitted ·{" "}
                    {result.warnings.length} warnings
                  </p>
                  <ul className="max-h-32 overflow-auto text-xs">
                    {result.warnings.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}
              <p>
                Give this file to the AI and ask it to follow the included
                instructions and return the complete JSON. Import the edited
                file into the{" "}
                <Link
                  className="font-medium underline"
                  to="/content/question-uploads?review=1"
                >
                  Upload Queue
                </Link>{" "}
                and choose the taxonomy. Original questions remain unchanged.
              </p>
            </>
          )}
          {error && (
            <p role="alert" className="text-destructive">
              {error}
            </p>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={!!busy}
              onClick={() => dialog.current?.close()}
            >
              Close
            </Button>
            {result ? (
              <Button type="button" onClick={() => save(result)}>
                {done ? "Download again" : "Download available questions"}
              </Button>
            ) : (
              <Button
                type="button"
                disabled={!!busy || !instructions.trim()}
                onClick={() => void prepare()}
              >
                {busy && <Loader2 className="mr-2 size-4 animate-spin" />}
                {busy || "Download JSON"}
              </Button>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
