/**
 * Events an exam brief should not silently drop. Matched on the headline alone, so it stays narrow:
 * a match is put first for picking and listed to the editor if it is not in the post.
 */
const MASS_CASUALTIES = 20;

const RULES: Array<[string, (title: string) => boolean]> = [
  ["disease outbreak", (t) => /\b(nipah|ebola|mpox|marburg|zika|bird flu|avian influenza|pandemic)\b/i.test(t)
    || /\boutbreak\b.*\b(cases|deaths|virus|disease)\b|\b(virus|disease)\b.*\boutbreak\b/i.test(t)],
  ["major disaster", (t) => {
    const quake = t.match(/\b(\d(?:\.\d)?)[- ]magnitude\b|\bmagnitude[- ](\d(?:\.\d)?)\b/i);
    if (quake && Number(quake[1] ?? quake[2]) >= 7) return true;
    const toll = t.match(/\btoll (?:rises|climbs|mounts|reaches|at|of)(?: to)? (\d+)\b|\b(\d+) (?:dead|killed|die)\b/i);
    return Boolean(toll) && Number(toll![1] ?? toll![2]) >= MASS_CASUALTIES;
  }],
  ["India and global groups", (t) => /\bUN Security Council\b.*\b(back|backs|adopts|votes?|extends|exit|drawdown|resolution)\b/i.test(t)
    || (/\b(BRICS|G20|G7|SCO|BIMSTEC|ASEAN|QUAD|SAARC|WTO|COP\d+)\b/.test(t)
      && /\b(chair|chairship|presidency|hosts?|joins?|member(?:ship)?|summit|declaration)\b/i.test(t))],
  ["inter-state water dispute", (t) => /\b(Cauvery|Mekedatu|Mahanadi|SYL|Sutlej[- ]Yamuna|Polavaram|Mullaperiyar|water dispute|water tribunal)\b/i.test(t)],
  ["Supreme Court ruling", (t) => /(:\s*SC$)|\b(Supreme Court|SC)\b.{0,40}\b(rules|ruled|holds|held|bans|strikes down|upholds|verdict|judgment)\b|\bconstitution bench\b/i.test(t)],
  ["national sports title", (t) => /\b(India|Indian|Men in Blue)\b/i.test(t)
    && /\b(wins?|won|clinch(?:es|ed)?|seals?|sealed|retains?|retained|lifts?|lifted)\b.{0,30}\b(title|cup|trophy|championship|series)\b/i.test(t)],
];

export function mustIncludeReason(title: string): string | null {
  return RULES.find(([, matches]) => matches(title))?.[0] ?? null;
}
