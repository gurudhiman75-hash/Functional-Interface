import rawAdditions from './exam-additions-v1.json';
import type { WorldGeographyQuestion } from './corpus';

/**
 * World Geography exam additions (29 Dec 2026): gaps found by comparing the corpus with 2026
 * SSC, railway and Punjab papers. Standard textbook facts written by the editor.
 */
export const WGE_EXAM_ADDITIONS_V1 = Object.freeze(rawAdditions as unknown as WorldGeographyQuestion[]);
