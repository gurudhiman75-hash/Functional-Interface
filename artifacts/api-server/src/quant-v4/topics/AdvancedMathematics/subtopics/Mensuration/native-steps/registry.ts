import type { ModeFn } from "./native-steps-core";
import { CP001_MODES } from "./modes-cp001";
import { CP002_MODES } from "./modes-cp002";
import { CP003_MODES } from "./modes-cp003";
import { CP004_MODES } from "./modes-cp004";
import { CP005_MODES } from "./modes-cp005";
import { CP006_MODES } from "./modes-cp006";

export const NATIVE_MODES: Readonly<Record<string, ModeFn>> = Object.freeze({ ...CP001_MODES, ...CP002_MODES, ...CP003_MODES, ...CP004_MODES, ...CP005_MODES, ...CP006_MODES });
