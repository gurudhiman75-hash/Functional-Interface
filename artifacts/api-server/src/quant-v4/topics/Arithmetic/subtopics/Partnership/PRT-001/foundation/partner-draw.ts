import { PRT_001_PERSON_NAMES } from "./localized-names-v1";
import { createPrt001Random } from "./random";

type Draw = { seed: string; questionLanguageId: string; legacy?: boolean };

// Consume the original draw first so name selection cannot shift the numerical RNG.
// Studio slots share a shuffled roster. Each round pairs opposite ends of a
// rotating list, holding one player fixed (the round-robin tournament schedule).
export function drawPartners(input: Draw, original: string[]): string[] {
  if (input.legacy) return original;
  const slot = /:PRT-CP-00[1-8]:(\d+)(?::\d+)?:prt2$/.exec(input.seed);
  if (!slot) return createPrt001Random(input.seed + ":" + input.questionLanguageId + ":people").shuffle(PRT_001_PERSON_NAMES);
  const root = input.seed.slice(0, slot.index);
  const profile = /:(?:PRT-CP-00[1-8]|chapter-mix):[^:]+:slot:(\d+)$/.exec(root);
  const group = /:PRT-CP-00([1-8]):(Easy|Medium|Hard)$/.exec(root);
  const batch = root.slice(0, profile?.index ?? group?.index ?? root.length);
  // Chapter Mix ranks several candidates per checkpoint and difficulty.
  // Give each group a separate sequence even when its local counter restarts.
  const local = Number(slot[1]);
  let index = local;
  if (group) index = local * 24 + 8 * ["Easy", "Medium", "Hard"].indexOf(group[2]!) + Number(group[1]) - 1;
  if (profile) index = local * 500 + Number(profile[1]) - 1;
  const deck = createPrt001Random(batch + ":people").shuffle(PRT_001_PERSON_NAMES);
  const half = deck.length / 2;
  const fixed = deck.pop()!;
  const round = Math.floor(index / half) % deck.length;
  const order = [fixed, ...deck.slice(round), ...deck.slice(0, round)];
  const pair = index % half;
  const first = order[pair]!, second = order[order.length - 1 - pair]!;
  const others = createPrt001Random(input.seed + ":others").shuffle(order.filter(n => n !== first && n !== second));
  return [first, second, ...others];
}
