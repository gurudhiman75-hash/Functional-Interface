import type { CurrentAffairsPrint, PdfLanguage } from "./current-affairs-pdf-model";

export async function saveCurrentAffairsPdf(pack: CurrentAffairsPrint, language: PdfLanguage) {
  const worker = new Worker(new URL("./current-affairs-pdf.worker.tsx", import.meta.url), { type: "module" });
  try {
    const blob = await new Promise<Blob>((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error("PDF generation took too long")), 120_000);
      const fail = () => { window.clearTimeout(timeout); reject(new Error("PDF generation failed")); };
      worker.onmessage = ({ data }: MessageEvent<{ blob?: Blob }>) => {
        window.clearTimeout(timeout);
        if (data.blob instanceof Blob && data.blob.size > 0) resolve(data.blob);
        else fail();
      };
      worker.onerror = fail;
      worker.onmessageerror = fail;
      worker.postMessage({ pack, language });
    });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = `ExamTree-Current-Affairs-${pack.kind}-${pack.period}-${language}.pdf`;
    document.body.appendChild(link);
    try { link.click(); }
    finally {
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(href), 60_000);
    }
  } finally {
    worker.terminate();
  }
}
