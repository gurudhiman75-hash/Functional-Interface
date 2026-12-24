import assert from "node:assert/strict";

import { mustIncludeReason } from "./must-include";

const expected: Array<[string, string]> = [
  ["WHO reports 7 Nipah cases, 5 deaths in Telangana", "disease outbreak"],
  ["Asansol mine blast toll rises to 42 as 6 more bodies recovered; Centre forms probe panel", "major disaster"],
  ["7.2 magnitude earthquake strikes off eastern Hokkaido, Japan", "major disaster"],
  ["India hands over BRICS chairship to China", "India and global groups"],
  ["UN Security Council backs phased UNIFIL exit from Lebanon", "India and global groups"],
  ["PMK, Congress condemn Centre's nod for Mekedatu dam studies", "inter-state water dispute"],
  ["Fleeting relationships can’t create marital obligations, right to maintenance: SC", "Supreme Court ruling"],
  ["Supreme Court bans construction in Ganga's 100-year floodplain zone", "Supreme Court ruling"],
  ["U-19 Women’s Asia Cup: India colts beat Sri Lanka by 65 runs to win title", "national sports title"],
  ["India vs. Sri Lanka third ODI: Gill and Kohli deliver as Men in Blue clinch series with ease", "national sports title"],
  ["Harmanpreet’s purple patch continues as India crush South Africa, seal series", "national sports title"],
];
for (const [title, reason] of expected) assert.equal(mustIncludeReason(title), reason, title);

for (const title of [
  "Two killed, five injured in separate accidents in Shimla",
  "Six killed, 30 injured in Nagaur bus crash",
  "Supreme Court refuses bail to 1993 Mumbai blast case convict serving life term",
  "BJP chief lays out blueprint to expand party reach, win polls",
  "Ludhiana traffic police step up anti-road rage drive",
  "Sangrur’s Sehnoor shatters 400-metre meet record with 55.09secs for gold",
  "Congress discusses names for 40 Punjab assembly seats, first list likely next week",
]) assert.equal(mustIncludeReason(title), null, title);

console.log("must-include tests passed");
