import { MODES_CP001 } from "./modes-cp001";
import { MODES_CP002 } from "./modes-cp002";
import { MODES_CP004 } from "./modes-cp004";
import { MODES_CP005 } from "./modes-cp005";
import { MODES_CP006 } from "./modes-cp006";
import { MODES_CP007 } from "./modes-cp007";
import { MODES_CP008 } from "./modes-cp008";
import { MODES_CP009, MODES_CP010 } from "./modes-cp009";
import type { Mode } from "./types";

/** QL id -> native explanation mode. A QL with no entry keeps its existing steps. */
export const NATIVE_MODES: Readonly<Record<string, Mode>> = Object.freeze({
  ...MODES_CP001,
  ...MODES_CP002,
  ...MODES_CP004,
  ...MODES_CP005,
  ...MODES_CP006,
  ...MODES_CP007,
  ...MODES_CP008,
  ...MODES_CP009,
  ...MODES_CP010,
});
