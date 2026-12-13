/** The quant lanes of the Data Sufficiency studio. Lane ids match the legacy DSF-CP-017 lanes. */

import type { DsxLane, LaneRequest, Rng } from "../core.ts";
import { buildQuantCase, type QuantTemplate } from "./engine.ts";
import { agesTemplate, averageTemplate, boatTemplate, meetingTemplate, trainTemplate } from "./templates-motion-ages.ts";
import { cuboidTemplate, interestTemplate, mixtureTemplate, profitTemplate, rectangleTemplate, workTemplate } from "./templates-money-work.ts";
import {
  algebraThreeTemplate, algebraTwoTemplate, digitsTemplate, sharesTemplate, studentsTemplate, twoNumbersTemplate, votesTemplate,
} from "./templates-numbers.ts";

function quantLane(laneId: string, label: string, sourceChapter: string, families: readonly string[], templates: readonly QuantTemplate[]): DsxLane {
  return {
    laneId,
    label,
    domainFamily: "QUANT",
    sourceChapter,
    families,
    supportsThree: true,
    generate: (rng: Rng, request: LaneRequest) => buildQuantCase(laneId, templates, rng, request),
  };
}

export const QUANT_LANES: readonly DsxLane[] = [
  quantLane("DSF-QS-LEGACY-NUMBER-SYSTEM", "Number System", "NUM-001", ["NUM-TWO-DIGIT", "NUM-TWO-NUMBERS-LARGER", "NUM-TWO-NUMBERS-PRODUCT"], [digitsTemplate, twoNumbersTemplate]),
  quantLane("DSF-QS-LEGACY-RATIO", "Ratio & Proportion", "RAP-001", ["RATIO-SHARES"], [sharesTemplate]),
  quantLane("DSF-QS-LEGACY-PERCENTAGE", "Percentage", "PCT-001", ["PCT-STUDENTS-GIRLS", "PCT-STUDENTS-BOYS", "PCT-ELECTION"], [studentsTemplate, votesTemplate]),
  quantLane("DSF-QS-LEGACY-ALGEBRA", "Algebra", "ALG-002", ["ALG-LINEAR-TWO"], [algebraTwoTemplate]),
  quantLane("DSF-QS-AVERAGE", "Average", "AVG-001", ["AVERAGE-WEIGHT", "AVERAGE-MARKS"], [averageTemplate]),
  quantLane("DSF-QS-AGES", "Ages", "RAP-003", ["AGES-TWO-PEOPLE"], [agesTemplate]),
  quantLane("DSF-QS-PROFIT-LOSS-DISCOUNT", "Profit, Loss & Discount", "PNL-001", ["PNL-COST-PRICE", "PNL-SELLING-PRICE", "PNL-PROFIT-PERCENT"], [profitTemplate]),
  quantLane("DSF-QS-INTEREST", "Simple Interest", "INT-001", ["SI-PRINCIPAL", "SI-RATE", "SI-AMOUNT"], [interestTemplate]),
  quantLane("DSF-QS-TIME-WORK-PIPES", "Time & Work / Pipes & Cisterns", "TMW-001", ["WORK-ALONE", "WORK-TOGETHER", "PIPES-ALONE", "PIPES-TOGETHER"], [workTemplate]),
  quantLane("DSF-QS-TSD-TRAINS-BOATS", "Time, Speed & Distance / Trains / Boats", "TSD-001", ["TSD-TRAIN-LENGTH", "TSD-TRAIN-SPEED", "TSD-BOAT-STREAM", "TSD-BOAT-STILL", "TSD-MEETING"], [trainTemplate, boatTemplate, meetingTemplate]),
  quantLane("DSF-QS-MIXTURE-ALLIGATION", "Mixture & Alligation", "MAL-001", ["MIX-WATER", "MIX-MILK"], [mixtureTemplate]),
  quantLane("DSF-QS-MENSURATION", "Mensuration 2D & 3D", "MEN-001/MEN-002", ["MEN-RECT-AREA", "MEN-RECT-LENGTH", "MEN-CUBOID-VOLUME"], [rectangleTemplate, cuboidTemplate]),
  quantLane("DSF-QS-CORE-ENRICHMENT", "Ratio / Percentage / Number System mix", "RAP-001/PCT-001/NUM-001", ["NUM-TWO-NUMBERS-LARGER", "NUM-TWO-NUMBERS-PRODUCT", "RATIO-SHARES", "PCT-STUDENTS-GIRLS", "PCT-STUDENTS-BOYS", "PCT-ELECTION"], [twoNumbersTemplate, sharesTemplate, studentsTemplate, votesTemplate]),
  quantLane("DSF-QS-ALGEBRA-ENRICHMENT", "Algebra: three unknowns", "ALG", ["ALG-LINEAR-THREE"], [algebraThreeTemplate]),
];
