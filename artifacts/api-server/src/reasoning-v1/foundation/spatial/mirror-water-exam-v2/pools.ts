// Natural content pools for string questions. Words are common English words
// of the kind SSC papers print in capitals; clusters mix letters and digits the
// way "alphanumeric combination" questions do.

export const MIRROR_WORDS = Object.freeze([
  "PLANET", "JOURNEY", "BRAKES", "FIGURE", "PACKET", "DESKTOP", "GRAPHIC", "BLANKET", "CRICKET", "FREEDOM",
  "KINGDOM", "PROGRESS", "SCHOLAR", "DRAGON", "BUCKET", "LIBRARY", "ZEBRA", "GARDEN", "PERFECT", "SKETCH",
  "NETWORK", "QUALITY", "PREDICT", "FRIENDS", "BRIDGE", "CAPTAIN", "SPRING", "PENCIL", "JACKET", "RECORD",
  "PLAYER", "SQUARE", "FLIGHT", "GOLDEN", "PRIZE", "CLERK", "SERVICE", "BANKER", "DEPOSIT", "CREDIT",
  "SCIENCE", "LEADER", "JUSTICE", "REPUBLIC", "PARLIAMENT", "DISTRICT", "SPEAKER", "FESTIVAL", "PUNJAB", "KERALA",
  "BENGAL", "GUJARAT", "SIKKIM", "BIHAR", "RAJPUR", "NAGPUR", "KANPUR", "DELHI", "SURAT", "PATNA",
]);

export const WATER_WORDS = Object.freeze([
  "PLANET", "JOURNEY", "FIGURE", "PACKET", "GRAPHIC", "FREEDOM", "KINGDOM", "PROGRESS", "SCHOLAR", "DRAGON",
  "LIBRARY", "ZEBRA", "GARDEN", "PERFECT", "NETWORK", "QUALITY", "FRIENDS", "CAPTAIN", "SPRING", "PENCIL",
  "JACKET", "PLAYER", "SQUARE", "FLIGHT", "GOLDEN", "PRIZE", "SERVICE", "BANKER", "DEPOSIT", "SCIENCE",
  "JUSTICE", "REPUBLIC", "DISTRICT", "FESTIVAL", "PUNJAB", "GUJARAT", "SIKKIM", "NAGPUR", "KANPUR", "SURAT",
  "PATNA", "TRUMPET", "MOUNTAIN", "TRAVEL", "WATER", "MARKET", "PRIMARY", "SUNRISE", "VILLAGE", "TALENT",
]);

export const CLUSTER_LETTERS = Object.freeze("ABCDEFGHJKLMNPQRSTUVWXYZ".split(""));
export const CLUSTER_DIGITS = Object.freeze("123456789".split(""));
export const NUMBER_DIGITS = Object.freeze("0123456789".split(""));
