import type { ModeFn } from "./native-steps-core";
import { CP001_MODES } from "./modes-cp001";
import { CP002_MODES } from "./modes-cp002";
import { CP003_MODES } from "./modes-cp003";
import { CP004_MODES } from "./modes-cp004";
import { CP005_MODES } from "./modes-cp005";
import { CP006_MODES } from "./modes-cp006";
import { CP007_MODES } from "./modes-cp007";
import { CP009_MODES } from "./modes-cp009";
import { CP010_MODES } from "./modes-cp010";
import { CP011_MODES } from "./modes-cp011";
import { CP011B_MODES } from "./modes-cp011b";
import { CP012_MODES } from "./modes-cp012";
import { CP013_MODES } from "./modes-cp013";
import { CP008_MODES } from "./modes-cp008";

export const NATIVE_MODES: Readonly<Record<string, ModeFn>> = Object.freeze({ ...CP001_MODES, ...CP002_MODES, ...CP003_MODES, ...CP004_MODES, ...CP005_MODES, ...CP006_MODES, ...CP007_MODES, ...CP008_MODES, ...CP009_MODES, ...CP010_MODES, ...CP011_MODES, ...CP011B_MODES, ...CP012_MODES, ...CP013_MODES });

import type { StemFn } from "./stem-core";
import { CP001_STEMS } from "./stems-cp001";
import { CP002_STEMS } from "./stems-cp002";
import { CP003_STEMS } from "./stems-cp003";
import { CP004_STEMS } from "./stems-cp004";
import { CP005_STEMS } from "./stems-cp005";
import { CP006_STEMS } from "./stems-cp006";
import { CP007_STEMS } from "./stems-cp007";
import { CP008_STEMS } from "./stems-cp008";
import { CP009_STEM_BY_PATTERN } from "./stems-cp009";
import { CP010_STEMS } from "./stems-cp010";
import { CP011_STEMS } from "./stems-cp011";
import { CP012_STEMS } from "./stems-cp012";
import { CP013_STEMS } from "./stems-cp013";

export const NATIVE_STEMS: Readonly<Record<string, StemFn>> = Object.freeze({ ...CP001_STEMS, ...CP002_STEMS, ...CP003_STEMS, ...CP004_STEMS, ...CP005_STEMS, ...CP006_STEMS, ...CP007_STEMS, ...CP008_STEMS, ...CP009_STEM_BY_PATTERN, ...CP010_STEMS, ...CP011_STEMS, ...CP012_STEMS, ...CP013_STEMS });
