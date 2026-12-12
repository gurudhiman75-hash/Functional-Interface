import { MODES_CP001 } from "./modes-cp001";
import { MODES_CP002 } from "./modes-cp002";
import type { Mode } from "./types";

/** QL id -> native explanation mode. A QL with no entry keeps its existing steps. */
export const NATIVE_MODES: Readonly<Record<string, Mode>> = Object.freeze({
  ...MODES_CP001,
  ...MODES_CP002,
});
