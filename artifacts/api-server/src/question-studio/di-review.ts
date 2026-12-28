import { renderDiGroupedBarSvg } from "../quant-v4/topics/DataInterpretation/visuals/grouped-bar-svg";
import { renderDiPieSvg } from "../quant-v4/topics/DataInterpretation/visuals/pie-svg";
import type { Di003V2Stimulus } from "../quant-v4/topics/DataInterpretation/DI-003/grouped-bar-v2-types";
import type { Di005V2Stimulus } from "../quant-v4/topics/DataInterpretation/DI-005/pie-v2-types";
import type { Di001V2Stimulus } from "../quant-v4/topics/DataInterpretation/DI-001/table-v2-types";
import type { Di002V2Stimulus } from "../quant-v4/topics/DataInterpretation/DI-002/advanced-table-v2-types";
import type { Di007V2Stimulus } from "../quant-v4/topics/DataInterpretation/DI-007/missing-v2-types";
import type { Di008V2Stimulus } from "../quant-v4/topics/DataInterpretation/DI-008/arithmetic-v2-types";
import type { Di008AdvancedStimulus } from "../quant-v4/topics/DataInterpretation/DI-008/advanced-arithmetic-types";
import type { Di012Stimulus, Di012Cell } from "../quant-v4/topics/DataInterpretation/DI-012/types";

type Stimulus = Di003V2Stimulus | Di005V2Stimulus | Di001V2Stimulus | Di002V2Stimulus |
  Di007V2Stimulus | Di008V2Stimulus | Di008AdvancedStimulus | Di012Stimulus |
  { kind: "CASELET" | "ADVANCED_CASELET"; title: string; instruction: string; learnerText: string };

function presentation(s: Stimulus) {
  switch (s.kind) {
    case "GROUPED_BAR":
      return { stimulusSvgs: [renderDiGroupedBarSvg({
        title: s.title, yAxisLabel: s.yAxisLabel, points: s.points,
        seriesALabel: s.series[0].label, seriesBLabel: s.series[1].label,
      })] };
    case "PIE":
      return { stimulusSvgs: [renderDiPieSvg(s)] };
    case "TABLE":
      return { headers: s.columns, rows: s.rows.map(r => "centre" in r
        ? [r.centre, r.applicants, r.selected]
        : [r.label, r.applicants, r.selected, r.selectionPercent]) };
    case "MISSING_TABLE":
      return { headers: [s.rowLabel, s.seriesALabel, s.seriesBLabel],
        rows: s.points.map(p => [p.label, p.seriesA, p.displaySeriesB]),
        note: s.aggregateCondition.learnerText };
    case "ARITHMETIC_TABLE": {
      const c = s.columnLabels;
      return { headers: [s.rowLabel, c?.unitsPrevious ?? String(s.years?.previous ?? "Previous units"),
        c?.unitsCurrent ?? String(s.years?.current ?? "Current units"),
        c?.costPerUnit ?? "Cost per unit (₹)", c?.sellingPricePerUnit ?? "Selling price per unit (₹)"],
        rows: s.rows.map(r => [r.label, r.unitsPrevious, r.unitsCurrent, r.costPerUnit, r.sellingPricePerUnit]) };
    }
    case "ADVANCED_ARITHMETIC_DI":
      return { headers: [s.rowHeader ?? "", s.columnA, s.columnB, ...(s.columnC ? [s.columnC] : [])],
        rows: s.rows.map(r => [r.label, r.a, r.b, ...(s.columnC ? [r.c] : [])]), note: s.note };
    case "ADVANCED_MISSING_VARIABLE_TABLE": {
      const cell = (v: Di012Cell) => typeof v === "number" ? v : s.unknownSymbols[v];
      return { headers: [s.categoryHeader, s.columnA, s.columnB],
        rows: s.rows.map(r => [r.label, cell(r.a), cell(r.b)]),
        note: [s.conditionHeader, s.condition].filter(Boolean).join(": ") };
    }
    case "CASELET":
    case "ADVANCED_CASELET":
      return { passage: s.learnerText };
  }
}

// Project only learner-facing values. Never forward underlying missing cells or solution metadata.
export function attachDiReview(payload: Record<string, unknown>) {
  const s = payload.diSource as Stimulus | undefined;
  delete payload.diSource;
  if (!/^DI-\d{3}$/.test(String(payload.packageId ?? payload.patternId))) return;
  const instruction = typeof s?.instruction === "string" ? s.instruction : "";
  const figures = Array.isArray(payload.stimulusSvgs) && payload.stimulusSvgs.some(Boolean);
  payload.diReview = { instruction, unavailable: !figures };
  if (!s || figures) return;
  try {
    const view = presentation(s);
    if (!view) return;
    if ("stimulusSvgs" in view && view.stimulusSvgs) {
      payload.stimulusSvgs = view.stimulusSvgs;
      payload.diReview = { instruction };
    } else {
      payload.diReview = { instruction, title: s.title, ...view };
    }
  } catch {
    // One incomplete historical item must not prevent the rest of the queue from loading.
  }
}
