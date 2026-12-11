import type { ModeFn } from "./native-steps-core";
import { CP001_MODES } from "./modes-cp001";
import { CP002_MODES } from "./modes-cp002";

export const NATIVE_MODES: Readonly<Record<string, ModeFn>> = Object.freeze({ ...CP001_MODES, ...CP002_MODES });
