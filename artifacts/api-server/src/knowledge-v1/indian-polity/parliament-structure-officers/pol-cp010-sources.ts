import { POL_107TH_AMENDMENT_SOURCE } from "../pol-107th-amendment-source";
export type PolCp010Source = {
  sourceId: string;
  sourceType: "official";
  title: string;
  url: string;
  notes: string;
};

export const POL_CP010_SOURCES_V1: readonly PolCp010Source[] = Object.freeze([
  POL_107TH_AMENDMENT_SOURCE,
  {
    sourceId: "LEGISLATIVE-DEPT-CONSTITUTION-2025",
    sourceType: "official",
    title: "The Constitution of India — Legislative Department (as on 11 November 2025)",
    url: "https://www.legislative.gov.in/static/uploads/2025/07/359f70a69695affb9d72f8393102bd2e.pdf",
    notes: "Primary constitutional text for Articles 79–98 covering Parliament structure, membership basics, sessions, presidential addresses and officers of Parliament.",
  },
]);
