// Order is significant: each family uses the first, second and third runner
// in the same roles in all language versions of the race.
export const raceParticipants = {
  en: [
    ["A", "B", "C"], ["P", "Q", "R"], ["Arun", "Bharat", "Chetan"],
    ["Ravi", "Sahil", "Vikas"], ["Karan", "Mohan", "Nitin"], ["Rohit", "Deepak", "Sumit"],
  ],
  hi: [
    ["ए", "बी", "सी"], ["पी", "क्यू", "आर"], ["अरुण", "भरत", "चेतन"],
    ["रवि", "साहिल", "विकास"], ["करण", "मोहन", "नितिन"], ["रोहित", "दीपक", "सुमित"],
  ],
  pa: [
    ["ਏ", "ਬੀ", "ਸੀ"], ["ਪੀ", "ਕਿਊ", "ਆਰ"], ["ਅਰੁਣ", "ਭਰਤ", "ਚੇਤਨ"],
    ["ਰਵੀ", "ਸਾਹਿਲ", "ਵਿਕਾਸ"], ["ਕਰਨ", "ਮੋਹਨ", "ਨਿਤਿਨ"], ["ਰੋਹਿਤ", "ਦੀਪਕ", "ਸੁਮਿਤ"],
  ],
} as const;
