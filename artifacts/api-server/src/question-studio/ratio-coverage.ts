import { getQuestionLanguageIds as getRap001QuestionLanguageIds } from "../quant-v4/topics/Arithmetic/subtopics/RatioAndProportion/RAP-001/library";
import { RAP004_CP_IDS, RAP004_CP_QLS } from "../quant-v4/topics/Arithmetic/subtopics/RatioAndProportion/RAP-004/rap004-generator";
import { RAP_001_CP_IDS } from "../quant-v4/topics/Arithmetic/subtopics/RatioAndProportion/RAP-001/types";
import { getRap002QuestionLanguageIds } from "../quant-v4/topics/Arithmetic/subtopics/RatioAndProportion/RAP-002/library";
import { RAP_002_CP_IDS } from "../quant-v4/topics/Arithmetic/subtopics/RatioAndProportion/RAP-002/types";
import { getRap003ActiveCanonicalProblemIds, getRap003QuestionLanguageIds } from "../quant-v4/topics/Arithmetic/subtopics/RatioAndProportion/RAP-003/library";

// Append new applications in release order, keeping all previous slot indices stable.
const appended = ["RAP4-QL-020", "RAP4-QL-019", "RAP4-QL-021",
  "RAP4-QL-022", "RAP4-QL-023", "RAP4-QL-024", "RAP4-QL-025", "RAP4-QL-026"];
const additions = new Set(appended);
const packages = [
  { packageId: "RAP-001", groups: RAP_001_CP_IDS.map(cp => [cp, getRap001QuestionLanguageIds(cp, "en")] as const) },
  { packageId: "RAP-002", groups: RAP_002_CP_IDS.map(cp => [cp, getRap002QuestionLanguageIds(cp)] as const) },
  { packageId: "RAP-003", groups: getRap003ActiveCanonicalProblemIds().map(cp => [cp, getRap003QuestionLanguageIds(cp)] as const) },
  { packageId: "RAP-004", groups: RAP004_CP_IDS.map(cp => [cp, RAP004_CP_QLS[cp]] as const) },
] as const;

// QL labels overlap across packages. Keep the owner through selection and replay.
export const ratioDeck = packages.flatMap(({packageId,groups}) =>
  [...groups].flatMap(([cpId,ids]) => {
    const originalSize = [...ids].filter(id => !additions.has(id)).length;
    return [...ids].map((qlId,i) => ({
      packageId, cpId, qlId, coverageId: packageId + "/" + qlId,
      position: additions.has(qlId) ? 1 + appended.indexOf(qlId) : i / originalSize,
    }));
  })
).sort((a,b)=>a.position-b.position);

export function ratioWindow(start:number,count:number) {
  if(!Number.isSafeInteger(start) || start<0 || !Number.isInteger(count) || count<0 || count>50)
    throw new Error("Invalid ratio coverage window");
  const total=ratioDeck.length, end=start+count;
  return {
    slots:Array.from({length:count},(_,i)=>ratioDeck[(start+i)%total]!),
    progress:{start,end,total,covered:end?(end-1)%total+1:0,cycle:Math.max(1,Math.ceil(end/total))}
  };
}

/** Use the actual slot to count cycles even when a batch straddles a rollover.
 * Unversioned saved requests must keep the exact former seed. */
export function ratioDrawSeed(seed: string, slot: typeof ratioDeck[number]) {
  const key = seed + ":" + slot.packageId + ":" + slot.qlId;
  const cursor = seed.match(/:rap-v4:cursor-(\d+)$/);
  if (!cursor) return key;
  const index = ratioDeck.indexOf(slot);
  if (index < 0) throw new Error("Unknown Ratio coverage slot");
  const cycle = Math.ceil((Number(cursor[1]) - index) / ratioDeck.length);
  return key + ":" + ((cycle + Number(slot.qlId.split("-").at(-1))) % 12);
}
