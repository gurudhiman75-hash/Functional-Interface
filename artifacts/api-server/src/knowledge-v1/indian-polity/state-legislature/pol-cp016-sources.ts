import { POL_107TH_AMENDMENT_SOURCE } from "../pol-107th-amendment-source";
export const POL_CP016_SOURCES = Object.freeze({
  amendment107: POL_107TH_AMENDMENT_SOURCE,
  constitution2026: {
    sourceId: "LEGISLATIVE-DEPT-CONSTITUTION-2026",
    title: "The Constitution of India — as on 1 May 2026",
    publisher: "Legislative Department, Ministry of Law and Justice, Government of India",
    url: "https://www.legislative.gov.in/static/uploads/2025/07/88cca69e868e50b217f855be2fb8bdba.pdf",
    scope: "Articles 168–212; related constitutional provisions",
  },
});

export type PolCp016SourceId = keyof typeof POL_CP016_SOURCES;
