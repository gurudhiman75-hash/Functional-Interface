import type { Di008V2ContextId } from "./arithmetic-v2-types";

export type SalesLang = "en" | "hi" | "pa";
export const SALES_LANGUAGES: readonly SalesLang[] = ["en", "hi", "pa"];

/** One item name in each language. Hindi and Punjabi names are chosen so they do not change form before की/ਦੀ/पर/ਉੱਤੇ. */
export type SalesItem = Readonly<Record<SalesLang, string>>;

export type SalesContext = Readonly<{
  id: Di008V2ContextId;
  title: Readonly<Record<SalesLang, (y1: number, y2: number) => string>>;
  items: readonly SalesItem[];
  sellingPrices: readonly number[];
  totalRevenues: readonly number[];
}>;

const it = (en: string, hi: string, pa: string): SalesItem => ({ en, hi, pa });

export const SALES_CONTEXTS: readonly SalesContext[] = [
  {
    id: "STATIONERY_WHOLESALE",
    title: {
      en: (a, b) => `Sales of five stationery items by a wholesaler in Ludhiana, ${a} and ${b}`,
      hi: (a, b) => `लुधियाना के एक थोक विक्रेता द्वारा ${a} और ${b} में पाँच स्टेशनरी वस्तुओं की बिक्री`,
      pa: (a, b) => `ਲੁਧਿਆਣੇ ਦੇ ਇੱਕ ਥੋਕ ਵਿਕਰੇਤਾ ਵੱਲੋਂ ${a} ਅਤੇ ${b} ਵਿੱਚ ਪੰਜ ਸਟੇਸ਼ਨਰੀ ਵਸਤਾਂ ਦੀ ਵਿਕਰੀ`,
    },
    items: [
      it("Notebooks", "नोटबुक", "ਨੋਟਬੁੱਕ"),
      it("Ball pens", "बॉल पेन", "ਬਾਲ ਪੈੱਨ"),
      it("Pencils", "पेंसिल", "ਪੈਨਸਿਲ"),
      it("Geometry boxes", "ज्यामिति बॉक्स", "ਜਿਓਮੈਟਰੀ ਬਾਕਸ"),
      it("Registers", "रजिस्टर", "ਰਜਿਸਟਰ"),
      it("Drawing books", "ड्रॉइंग कॉपी", "ਡਰਾਇੰਗ ਕਾਪੀ"),
      it("Colour pencil sets", "रंगीन पेंसिल सेट", "ਰੰਗਦਾਰ ਪੈਨਸਿਲ ਸੈੱਟ"),
      it("Staplers", "स्टेपलर", "ਸਟੇਪਲਰ"),
      it("File folders", "फ़ाइल फ़ोल्डर", "ਫਾਈਲ ਫੋਲਡਰ"),
      it("Glue sticks", "गोंद स्टिक", "ਗੂੰਦ ਸਟਿੱਕ"),
      it("Erasers", "रबर", "ਰਬੜ"),
      it("Sketch pen sets", "स्केच पेन सेट", "ਸਕੈੱਚ ਪੈੱਨ ਸੈੱਟ"),
      it("Envelope packs", "लिफ़ाफ़ा पैक", "ਲਿਫ਼ਾਫ਼ਾ ਪੈਕ"),
      it("Exam pads", "परीक्षा पैड", "ਪ੍ਰੀਖਿਆ ਪੈਡ"),
      it("Highlighters", "हाइलाइटर", "ਹਾਈਲਾਈਟਰ"),
      it("Chart paper packs", "चार्ट पेपर पैक", "ਚਾਰਟ ਪੇਪਰ ਪੈਕ"),
    ],
    sellingPrices: [24, 30, 36, 40, 45, 48, 50, 56, 60, 70, 72, 75, 80, 84, 90, 96, 100, 105, 108, 120],
    totalRevenues: [60000, 72000, 84000, 90000, 96000, 120000],
  },
  {
    id: "PACKAGED_FOODS",
    title: {
      en: (a, b) => `Sales of five grocery items at a store in Amritsar, ${a} and ${b}`,
      hi: (a, b) => `अमृतसर की एक दुकान पर ${a} और ${b} में पाँच किराना वस्तुओं की बिक्री`,
      pa: (a, b) => `ਅੰਮ੍ਰਿਤਸਰ ਦੀ ਇੱਕ ਦੁਕਾਨ ਉੱਤੇ ${a} ਅਤੇ ${b} ਵਿੱਚ ਪੰਜ ਕਰਿਆਨਾ ਵਸਤਾਂ ਦੀ ਵਿਕਰੀ`,
    },
    items: [
      it("Tea", "चाय", "ਚਾਹ"),
      it("Biscuits", "बिस्कुट", "ਬਿਸਕੁਟ"),
      it("Ghee", "घी", "ਘਿਓ"),
      it("Basmati rice", "बासमती चावल", "ਬਾਸਮਤੀ ਚੌਲ"),
      it("Pickle", "अचार", "ਅਚਾਰ"),
      it("Honey", "शहद", "ਸ਼ਹਿਦ"),
      it("Turmeric powder", "हल्दी पाउडर", "ਹਲਦੀ ਪਾਊਡਰ"),
      it("Jam", "जैम", "ਜੈਮ"),
      it("Almonds", "बादाम", "ਬਦਾਮ"),
      it("Gram flour", "बेसन", "ਵੇਸਣ"),
      it("Sugar", "चीनी", "ਖੰਡ"),
      it("Lentils", "दाल", "ਦਾਲ"),
      it("Noodles", "नूडल्स", "ਨੂਡਲਜ਼"),
      it("Namkeen", "नमकीन", "ਨਮਕੀਨ"),
      it("Milk powder", "दूध पाउडर", "ਦੁੱਧ ਪਾਊਡਰ"),
      it("Cornflakes", "कॉर्नफ़्लेक्स", "ਕੌਰਨਫਲੇਕਸ"),
    ],
    sellingPrices: [48, 60, 72, 80, 90, 96, 100, 120, 140, 150, 160, 180, 200, 210, 240, 250, 280, 300, 320, 360],
    totalRevenues: [120000, 144000, 168000, 180000, 240000],
  },
  {
    id: "SPORTS_GOODS",
    title: {
      en: (a, b) => `Sales of five sports goods at a shop in Jalandhar, ${a} and ${b}`,
      hi: (a, b) => `जालंधर की एक दुकान पर ${a} और ${b} में पाँच खेल वस्तुओं की बिक्री`,
      pa: (a, b) => `ਜਲੰਧਰ ਦੀ ਇੱਕ ਦੁਕਾਨ ਉੱਤੇ ${a} ਅਤੇ ${b} ਵਿੱਚ ਪੰਜ ਖੇਡ ਵਸਤਾਂ ਦੀ ਵਿਕਰੀ`,
    },
    items: [
      it("Cricket bats", "क्रिकेट बैट", "ਕ੍ਰਿਕਟ ਬੈਟ"),
      it("Footballs", "फ़ुटबॉल", "ਫੁੱਟਬਾਲ"),
      it("Hockey sticks", "हॉकी स्टिक", "ਹਾਕੀ ਸਟਿੱਕ"),
      it("Badminton rackets", "बैडमिंटन रैकेट", "ਬੈਡਮਿੰਟਨ ਰੈਕੇਟ"),
      it("Volleyballs", "वॉलीबॉल", "ਵਾਲੀਬਾਲ"),
      it("Cricket helmets", "क्रिकेट हेलमेट", "ਕ੍ਰਿਕਟ ਹੈਲਮੇਟ"),
      it("Yoga mats", "योग मैट", "ਯੋਗਾ ਮੈਟ"),
      it("Skipping ropes", "स्किपिंग रस्सी", "ਸਕਿੱਪਿੰਗ ਰੱਸੀ"),
      it("Carrom boards", "कैरम बोर्ड", "ਕੈਰਮ ਬੋਰਡ"),
      it("Chess sets", "शतरंज सेट", "ਸ਼ਤਰੰਜ ਸੈੱਟ"),
      it("Dumbbells", "डम्बल", "ਡੰਬਲ"),
      it("Basketballs", "बास्केटबॉल", "ਬਾਸਕਟਬਾਲ"),
      it("Table-tennis bats", "टेबल टेनिस बैट", "ਟੇਬਲ ਟੈਨਿਸ ਬੈਟ"),
      it("Kabaddi mats", "कबड्डी मैट", "ਕਬੱਡੀ ਮੈਟ"),
      it("Batting gloves", "बैटिंग ग्लव्स", "ਬੈਟਿੰਗ ਗਲਵਜ਼"),
      it("Shuttlecock tubes", "शटलकॉक ट्यूब", "ਸ਼ਟਲਕਾਕ ਟਿਊਬ"),
    ],
    sellingPrices: [240, 280, 300, 350, 360, 420, 450, 480, 540, 560, 600, 630, 700, 720, 750, 840, 900, 960, 1050, 1200],
    totalRevenues: [600000, 720000, 840000, 900000, 960000, 1200000],
  },
  {
    id: "ELECTRONIC_ACCESSORIES",
    title: {
      en: (a, b) => `Sales of five mobile and computer accessories at a shop in Patiala, ${a} and ${b}`,
      hi: (a, b) => `पटियाला की एक दुकान पर ${a} और ${b} में पाँच मोबाइल और कंप्यूटर उपकरणों की बिक्री`,
      pa: (a, b) => `ਪਟਿਆਲੇ ਦੀ ਇੱਕ ਦੁਕਾਨ ਉੱਤੇ ${a} ਅਤੇ ${b} ਵਿੱਚ ਪੰਜ ਮੋਬਾਈਲ ਅਤੇ ਕੰਪਿਊਟਰ ਉਪਕਰਨਾਂ ਦੀ ਵਿਕਰੀ`,
    },
    items: [
      it("Mobile chargers", "मोबाइल चार्जर", "ਮੋਬਾਈਲ ਚਾਰਜਰ"),
      it("Earphones", "ईयरफ़ोन", "ਈਅਰਫੋਨ"),
      it("Power banks", "पावर बैंक", "ਪਾਵਰ ਬੈਂਕ"),
      it("Phone covers", "फ़ोन कवर", "ਫੋਨ ਕਵਰ"),
      it("Screen guards", "स्क्रीन गार्ड", "ਸਕਰੀਨ ਗਾਰਡ"),
      it("Memory cards", "मेमोरी कार्ड", "ਮੈਮਰੀ ਕਾਰਡ"),
      it("Data cables", "डेटा केबल", "ਡਾਟਾ ਕੇਬਲ"),
      it("Bluetooth speakers", "ब्लूटूथ स्पीकर", "ਬਲੂਟੁੱਥ ਸਪੀਕਰ"),
      it("Computer mice", "कंप्यूटर माउस", "ਕੰਪਿਊਟਰ ਮਾਊਸ"),
      it("Keyboards", "कीबोर्ड", "ਕੀਬੋਰਡ"),
      it("Headphones", "हेडफ़ोन", "ਹੈੱਡਫੋਨ"),
      it("Pen drives", "पेन ड्राइव", "ਪੈੱਨ ਡਰਾਈਵ"),
      it("Webcams", "वेबकैम", "ਵੈੱਬਕੈਮ"),
      it("Smart watches", "स्मार्ट वॉच", "ਸਮਾਰਟ ਵਾਚ"),
      it("Selfie sticks", "सेल्फ़ी स्टिक", "ਸੈਲਫੀ ਸਟਿੱਕ"),
      it("Laptop bags", "लैपटॉप बैग", "ਲੈਪਟਾਪ ਬੈਗ"),
    ],
    sellingPrices: [150, 180, 200, 210, 240, 250, 280, 300, 350, 360, 400, 420, 450, 480, 500, 560, 600, 700, 720, 840],
    totalRevenues: [300000, 360000, 420000, 480000, 600000],
  },
  {
    id: "HOUSEHOLD_ITEMS",
    title: {
      en: (a, b) => `Sales of five household goods at a store in Bathinda, ${a} and ${b}`,
      hi: (a, b) => `बठिंडा के एक स्टोर पर ${a} और ${b} में पाँच घरेलू वस्तुओं की बिक्री`,
      pa: (a, b) => `ਬਠਿੰਡੇ ਦੇ ਇੱਕ ਸਟੋਰ ਉੱਤੇ ${a} ਅਤੇ ${b} ਵਿੱਚ ਪੰਜ ਘਰੇਲੂ ਵਸਤਾਂ ਦੀ ਵਿਕਰੀ`,
    },
    items: [
      it("Pressure cookers", "प्रेशर कुकर", "ਪ੍ਰੈਸ਼ਰ ਕੁੱਕਰ"),
      it("Electric kettles", "इलेक्ट्रिक केतली", "ਇਲੈਕਟ੍ਰਿਕ ਕੇਤਲੀ"),
      it("Steam irons", "स्टीम आयरन", "ਸਟੀਮ ਆਇਰਨ"),
      it("Wall clocks", "दीवार घड़ी", "ਕੰਧ ਘੜੀ"),
      it("Water bottles", "पानी की बोतल", "ਪਾਣੀ ਦੀ ਬੋਤਲ"),
      it("Lunch boxes", "टिफ़िन बॉक्स", "ਟਿਫ਼ਨ ਬਾਕਸ"),
      it("Table lamps", "टेबल लैंप", "ਟੇਬਲ ਲੈਂਪ"),
      it("Bedsheets", "चादर", "ਚਾਦਰ"),
      it("Dinner sets", "डिनर सेट", "ਡਿਨਰ ਸੈੱਟ"),
      it("Non-stick pans", "नॉन-स्टिक कड़ाही", "ਨਾਨ-ਸਟਿੱਕ ਕੜਾਹੀ"),
      it("Mixer jars", "मिक्सर जार", "ਮਿਕਸਰ ਜਾਰ"),
      it("Door mats", "पायदान", "ਪਾਏਦਾਨ"),
      it("Kitchen containers", "रसोई कंटेनर", "ਰਸੋਈ ਕੰਟੇਨਰ"),
      it("Buckets", "बाल्टी", "ਬਾਲਟੀ"),
      it("Cushion covers", "कुशन कवर", "ਕੁਸ਼ਨ ਕਵਰ"),
      it("Thermos flasks", "थर्मस फ़्लास्क", "ਥਰਮਸ ਫਲਾਸਕ"),
    ],
    sellingPrices: [120, 150, 160, 180, 200, 240, 250, 280, 300, 320, 350, 360, 400, 420, 450, 480, 500, 560, 600, 700],
    totalRevenues: [240000, 300000, 360000, 420000, 480000],
  },
  {
    id: "OFFICE_SUPPLIES",
    title: {
      en: (a, b) => `Sales of five office supplies by a firm in Mohali, ${a} and ${b}`,
      hi: (a, b) => `मोहाली की एक फ़र्म द्वारा ${a} और ${b} में पाँच दफ़्तरी वस्तुओं की बिक्री`,
      pa: (a, b) => `ਮੋਹਾਲੀ ਦੀ ਇੱਕ ਫ਼ਰਮ ਵੱਲੋਂ ${a} ਅਤੇ ${b} ਵਿੱਚ ਪੰਜ ਦਫ਼ਤਰੀ ਵਸਤਾਂ ਦੀ ਵਿਕਰੀ`,
    },
    items: [
      it("Printer paper reams", "प्रिंटर पेपर रिम", "ਪ੍ਰਿੰਟਰ ਪੇਪਰ ਰਿਮ"),
      it("Ink cartridges", "इंक कार्ट्रिज", "ਇੰਕ ਕਾਰਟ੍ਰਿਜ"),
      it("Desk calendars", "डेस्क कैलेंडर", "ਡੈਸਕ ਕੈਲੰਡਰ"),
      it("Stamp pads", "स्टैम्प पैड", "ਸਟੈਂਪ ਪੈਡ"),
      it("Pen stands", "पेन स्टैंड", "ਪੈੱਨ ਸਟੈਂਡ"),
      it("Box files", "बॉक्स फ़ाइल", "ਬਾਕਸ ਫਾਈਲ"),
      it("Card holders", "कार्ड होल्डर", "ਕਾਰਡ ਹੋਲਡਰ"),
      it("Whiteboards", "व्हाइटबोर्ड", "ਵ੍ਹਾਈਟਬੋਰਡ"),
      it("Packing tape rolls", "पैकिंग टेप रोल", "ਪੈਕਿੰਗ ਟੇਪ ਰੋਲ"),
      it("Punching machines", "पंचिंग मशीन", "ਪੰਚਿੰਗ ਮਸ਼ੀਨ"),
      it("Notice boards", "नोटिस बोर्ड", "ਨੋਟਿਸ ਬੋਰਡ"),
      it("File trays", "फ़ाइल ट्रे", "ਫਾਈਲ ਟਰੇ"),
      it("Receipt books", "रसीद बुक", "ਰਸੀਦ ਬੁੱਕ"),
      it("Letterhead pads", "लेटरहेड पैड", "ਲੈਟਰਹੈੱਡ ਪੈਡ"),
      it("Rubber stamps", "रबर स्टैम्प", "ਰਬੜ ਸਟੈਂਪ"),
      it("Calculators", "कैलकुलेटर", "ਕੈਲਕੁਲੇਟਰ"),
    ],
    sellingPrices: [60, 72, 75, 80, 90, 96, 100, 120, 140, 150, 160, 180, 200, 210, 240, 250, 280, 300, 350, 400],
    totalRevenues: [120000, 144000, 168000, 180000, 240000],
  },
];

export function salesContext(id: Di008V2ContextId): SalesContext {
  const context = SALES_CONTEXTS.find((item) => item.id === id);
  if (!context) throw new Error(`Unknown DI-008 context ${id}.`);
  return context;
}

export function itemName(context: SalesContext, english: string, lang: SalesLang): string {
  const item = context.items.find((entry) => entry.en === english);
  if (!item) throw new Error(`Unknown DI-008 item ${english}.`);
  return item[lang];
}

export function joinNames(lang: SalesLang, names: readonly string[]): string {
  const and = lang === "en" ? " and " : lang === "hi" ? " और " : " ਅਤੇ ";
  if (names.length <= 1) return names[0] ?? "";
  return names.slice(0, -1).join(", ") + and + names[names.length - 1];
}

export function tableWords(lang: SalesLang, y1: number, y2: number) {
  if (lang === "hi") {
    return {
      rowHeader: "वस्तु",
      unitsPrevious: `${y1} में बिकी इकाइयाँ`,
      unitsCurrent: `${y2} में बिकी इकाइयाँ`,
      costPerUnit: "प्रति इकाई क्रय मूल्य (₹)",
      sellingPricePerUnit: "प्रति इकाई विक्रय मूल्य (₹)",
      instruction: `तालिका का अध्ययन कीजिए और आगे दिए प्रश्नों के उत्तर दीजिए। क्रय मूल्य और विक्रय मूल्य एक इकाई के हैं और ${y2} की बिक्री पर लागू होते हैं।`,
    };
  }
  if (lang === "pa") {
    return {
      rowHeader: "ਵਸਤ",
      unitsPrevious: `${y1} ਵਿੱਚ ਵਿਕੀਆਂ ਇਕਾਈਆਂ`,
      unitsCurrent: `${y2} ਵਿੱਚ ਵਿਕੀਆਂ ਇਕਾਈਆਂ`,
      costPerUnit: "ਪ੍ਰਤੀ ਇਕਾਈ ਖ਼ਰੀਦ ਮੁੱਲ (₹)",
      sellingPricePerUnit: "ਪ੍ਰਤੀ ਇਕਾਈ ਵੇਚ ਮੁੱਲ (₹)",
      instruction: `ਸਾਰਣੀ ਦਾ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਅੱਗੇ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ। ਖ਼ਰੀਦ ਮੁੱਲ ਅਤੇ ਵੇਚ ਮੁੱਲ ਇੱਕ ਇਕਾਈ ਦੇ ਹਨ ਅਤੇ ${y2} ਦੀ ਵਿਕਰੀ ਉੱਤੇ ਲਾਗੂ ਹੁੰਦੇ ਹਨ।`,
    };
  }
  return {
    rowHeader: "Item",
    unitsPrevious: `Units sold in ${y1}`,
    unitsCurrent: `Units sold in ${y2}`,
    costPerUnit: "Cost price per unit (₹)",
    sellingPricePerUnit: "Selling price per unit (₹)",
    instruction: `Study the table and answer the questions that follow. The cost price and selling price are for one unit and apply to the sales of ${y2}.`,
  };
}
