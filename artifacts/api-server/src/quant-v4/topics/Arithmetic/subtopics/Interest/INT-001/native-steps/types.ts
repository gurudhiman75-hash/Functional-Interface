import type { Fr, Lang } from "./core";
import type { Answer, Kinds } from "./parse";

export type Ctx = Readonly<{ lang: Lang; qlId: string; stem: string; k: Kinds; frozen: Answer }>;
/** `answer` is the value the mode solved for; `lines` are the learner-facing steps. */
export type Out = Readonly<{ answer: Answer; lines: readonly string[] }>;
export type Mode = (c: Ctx) => Out | null;
export type Val = Fr;
