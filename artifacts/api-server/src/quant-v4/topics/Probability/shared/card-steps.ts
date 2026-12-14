import { PROBABILITY_NATIVE_TERMS as terms } from "../native-language-primitives";
import { cardCounts } from "./card-deck";
import { rational, rationalText } from "./rational";

export function cardLesson(p: Readonly<Record<string, unknown>>, language: "en" | "hi" | "pa") {
  const t = (en: string, hi: string, pa: string) => (language === "hi" ? hi : language === "pa" ? pa : en);
  const names: Record<string, string> = {
    "5": t("five", "पंजा", "ਪੰਜਾ"),
    "6": t("six", "छक्का", "ਛਿੱਕਾ"),
    "7": t("seven", "सत्ता", "ਸੱਤਾ"),
    "9": t("nine", "नहला", "ਨਹਿਲਾ"),
    hearts: t("heart", "हार्ट", terms.HEART.pa),
    diamonds: t("diamond", "डायमंड", terms.DIAMOND.pa),
    clubs: t("club", "क्लब", terms.CLUB.pa),
    spades: t("spade", "स्पेड", terms.SPADE.pa),
    ace: t("ace", "इक्का", terms.ACE.pa),
    jack: t("jack", "गुलाम", terms.JACK.pa),
    queen: t("queen", "बेगम", terms.QUEEN.pa),
    king: t("king", "बादशाह", terms.KING.pa),
    red: t("red", "लाल", "ਲਾਲ"),
    black: t("black", "काले", "ਕਾਲੇ"),
  };
  const r = names[String(p.rank)] ?? String(p.rank),
    s = names[String(p.suit)]!,
    c = names[String(p.colour)]!;
  const ar = (r === "ace" ? "an " : "a ") + r;
  const ranks: Record<string, string> = {
    "5": t("fives", "पंजे", "ਪੰਜੇ"),
    "6": t("sixes", "छक्के", "ਛਿੱਕੇ"),
    "7": t("sevens", "सत्ते", "ਸੱਤੇ"),
    "9": t("nines", "नहले", "ਨਹਿਲੇ"),
    ace: t("aces", "इक्के", "ਯੱਕੇ"),
    jack: t("jacks", "गुलाम", terms.JACK.pa),
    queen: t("queens", "बेगमें", "ਬੇਗਮਾਂ"),
    king: t("kings", "बादशाह", terms.KING.pa),
  };
  const rs = ranks[String(p.rank)] ?? r + "s";
  const pair =
    p.colour === "red"
      ? t("hearts and diamonds", "हार्ट और डायमंड", "ਪਾਨ ਅਤੇ ਇੱਟ")
      : t("clubs and spades", "क्लब और स्पेड", "ਚਿੜੀ ਅਤੇ ਹੁਕਮ");
  const specific = t(
    r + " of " + s + "s",
    s + (p.rank === "queen" ? " की " : " का ") + r,
    s + (p.rank === "queen" ? " ਦੀ " : " ਦਾ ") + r,
  );
  const faceList = t("a jack, a queen and a king", "गुलाम, बेगम और बादशाह", "ਗੁਲਾਮ, ਬੇਗਮ ਅਤੇ ਬਾਦਸ਼ਾਹ");
  const end = t(".", "।", "।");
  const [n] = cardCounts(p),
    fraction = rationalText(rational(n, 52));
  const probability =
    t(
      "Each card is equally likely, so the probability is ",
      "हर पत्ते के निकलने की संभावना बराबर है। इसलिए प्रायिकता = ",
      "ਹਰ ਪੱਤੇ ਦੇ ਨਿਕਲਣ ਦੀ ਸੰਭਾਵਨਾ ਬਰਾਬਰ ਹੈ। ਇਸ ਲਈ ਸੰਭਾਵਨਾ = ",
    ) +
    n +
    "/52" +
    (fraction === n + "/52" ? "" : " = " + fraction);
  const suits = t(
    "The deck has 4 suits. Each suit has the same number of cards",
    "ताश की गड्डी में 4 निशान हैं — स्पेड, क्लब, हार्ट और डायमंड। हर निशान के पत्तों की संख्या बराबर है",
    "ਤਾਸ਼ ਦੇ ਪੱਤੇ 4 ਕਿਸਮਾਂ ਦੇ ਹੁੰਦੇ ਹਨ — ਹੁਕਮ, ਚਿੜੀ, ਪਾਨ ਅਤੇ ਇੱਟ। ਹਰ ਕਿਸਮ ਦੇ ਪੱਤਿਆਂ ਦੀ ਗਿਣਤੀ ਬਰਾਬਰ ਹੈ",
  );
  const perSuit = t("Each suit has ", "हर निशान के पत्ते = ", "ਹਰ ਕਿਸਮ ਦੇ ਪੱਤੇ = ") + "52 ÷ 4 = 13" + t(" cards", "", "");
  const colours = t(
    `The 2 ${c} suits are ${pair}`,
    `ताश की गड्डी में ${c} रंग के 2 निशान हैं — ${pair}`,
    `ਤਾਸ਼ ਦੀ ਗੁੱਟੀ ਵਿੱਚ ${c} ਰੰਗ ਦੇ ਪੱਤੇ 2 ਕਿਸਮਾਂ ਦੇ ਹੁੰਦੇ ਹਨ — ${pair}`,
  );
  const rankCount = t(
    `There are 4 ${rs}, one in each suit`,
    `हर निशान ${p.rank === "queen" ? "की" : "का"} एक ${r} है। कुल ${rs} = 4`,
    `ਹਰ ਕਿਸਮ ${p.rank === "queen" ? "ਦੀ" : "ਦਾ"} ਇੱਕ ${r} ਹੈ। ਕੁੱਲ ${rs} = 4`,
  );
  function draw(event: string, ...steps: string[]) {
    const stem = t(
      `One card is drawn at random from a standard deck of 52 cards. What is the probability that ${event}?`,
      `52 पत्तों की एक सामान्य गड्डी से बिना देखे एक पत्ता निकाला जाता है। क्या प्रायिकता है कि ${event}?`,
      `${terms.WELL_SHUFFLED_DECK.pa} ਵਿੱਚੋਂ ਇੱਕ ਪੱਤਾ ਬਿਨਾਂ ਦੇਖੇ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ। ਕੀ ਸੰਭਾਵਨਾ ਹੈ ਕਿ ${event}?`,
    );
    return { stem, event, lines: [...steps, probability].map((x) => x + end) };
  }
  switch (p.cardCase) {
    case "rank":
      return draw(
        t("it is " + ar, "वह " + r + " हो", "ਉਹ " + r + " ਹੋਵੇ"),
        t(`Look for ${ar} in each suit. Divide the number of ${rs} by the total number of cards`, `हर निशान के पत्तों में ${r} गिनें। इस गिनती को कुल पत्तों की संख्या से भाग दें`, `ਹਰ ਕਿਸਮ ਦੇ ਪੱਤਿਆਂ ਵਿੱਚੋਂ ${r} ਗਿਣੋ। ਇਸ ਗਿਣਤੀ ਨੂੰ ਕੁੱਲ ਪੱਤਿਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ`),
        rankCount,
      );
    case "suit":
      return draw(t("it is a " + s, "वह " + s + " का हो", "ਉਹ " + s + " ਦਾ ਹੋਵੇ"), suits, perSuit);
    case "colour":
      return draw(
        t("it is " + c, "वह " + c + " रंग का हो", "ਉਹ " + c + " ਰੰਗ ਦਾ ਹੋਵੇ"),
        colours + t(". Add the cards in these suits to find the total for this colour", "। इस रंग के सभी पत्ते गिनने के लिए इन दोनों की गिनती जोड़ें", "। ਇਸ ਰੰਗ ਦੇ ਸਾਰੇ ਪੱਤੇ ਗਿਣਨ ਲਈ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਕਿਸਮਾਂ ਦੀ ਗਿਣਤੀ ਜੋੜੋ"),
        t(
          "Each has 13 cards, so the two suits together have 13 + 13 = 26 cards",
          "हर निशान के 13 पत्ते हैं। दोनों में कुल पत्ते = 13 + 13 = 26",
          "ਹਰ ਕਿਸਮ ਦੇ 13 ਪੱਤੇ ਹਨ। ਦੋਵਾਂ ਵਿੱਚ ਕੁੱਲ ਪੱਤੇ = 13 + 13 = 26",
        ),
      );
    case "namedFaces":
    case "faces":
      return draw(
        p.cardCase === "faces"
          ? t("it is a face card", "वह चित्र वाला पत्ता हो", "ਉਹ ਤਸਵੀਰ ਵਾਲਾ ਪੱਤਾ ਹੋਵੇ")
          : t("it is a jack, a queen or a king", "वह गुलाम, बेगम या बादशाह हो", "ਉਹ ਗੁਲਾਮ, ਬੇਗਮ ਜਾਂ ਬਾਦਸ਼ਾਹ ਹੋਵੇ"),
        t(
          "Each suit has 3 face cards, " + faceList,
          "हर निशान के 3 चित्र वाले पत्ते हैं — " + faceList,
          "ਹਰ ਕਿਸਮ ਦੇ 3 ਤਸਵੀਰ ਵਾਲੇ ਪੱਤੇ ਹਨ — " + faceList,
        ) + t(". Multiply this count by the number of suits", "। इस गिनती को निशानों की संख्या से गुणा करें", "। ਇਸ ਗਿਣਤੀ ਨੂੰ ਪੱਤਿਆਂ ਦੀਆਂ ਕਿਸਮਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ"),
        t(
          "There are 4 suits, so the deck has 4 × 3 = 12 face cards",
          "4 निशानों के कुल चित्र वाले पत्ते = 4 × 3 = 12",
          "4 ਕਿਸਮਾਂ ਦੇ ਕੁੱਲ ਤਸਵੀਰ ਵਾਲੇ ਪੱਤੇ = 4 × 3 = 12",
        ),
      );
    case "outside":
      return draw(
        t("it is not a " + s, "वह " + s + " का न हो", "ਉਹ " + s + " ਦਾ ਨਾ ਹੋਵੇ"),
        suits,
        perSuit,
        t(
          `Leave out all the ${s}s. That leaves 52 - 13 = 39 cards`,
          `${s} के सभी पत्ते हटा दें। बचे हुए पत्ते = 52 - 13 = 39`,
          `${s} ਦੇ ਸਾਰੇ ਪੱਤੇ ਹਟਾ ਦਿਓ। ਬਾਕੀ ਪੱਤੇ = 52 - 13 = 39`,
        ),
      );
    case "exact":
      return draw(
        t("it is the " + specific, "वह " + specific + " हो", "ਉਹ " + specific + " ਹੋਵੇ"),
        t(
          `There are 4 ${rs} in the deck. Keep only the one that belongs to the suit asked for`,
          `गड्डी में 4 ${rs} हैं। इनमें से केवल पूछे गए निशान वाला पत्ता गिनें`,
          `ਗੁੱਟੀ ਵਿੱਚ 4 ${rs} ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਪੁੱਛੀ ਗਈ ਕਿਸਮ ਵਾਲਾ ਪੱਤਾ ਗਿਣੋ`,
        ),
        t(
          `Only 1 of them is a ${s}. It is the ${specific}`,
          `इनमें से सिर्फ 1 पत्ता ${s} का है। वह है ${specific}`,
          `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ 1 ਪੱਤਾ ${s} ਦਾ ਹੈ। ਉਹ ਹੈ ${specific}`,
        ),
      );
    case "colourRank":
      return draw(
        t("it is a " + c + " " + r, "वह " + c + " रंग का " + r + " हो", "ਉਹ " + c + " ਰੰਗ ਦਾ " + r + " ਹੋਵੇ"),
        colours + t(`. Count only the ${rs} in these suits`, `। सिर्फ़ इन दोनों निशानों के ${rs} गिनें`, `। ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਕਿਸਮਾਂ ਦੇ ${rs} ਗਿਣੋ`),
        rankCount,
        t(
          `We need only the ${rs} in those two suits. Each has one, so we have 1 + 1 = 2 cards`,
          `हमें सिर्फ इन दोनों निशानों के ${rs} चाहिए। दोनों में एक-एक है, इसलिए कुल पत्ते = 1 + 1 = 2`,
          `ਸਾਨੂੰ ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਕਿਸਮਾਂ ਦੇ ${rs} ਚਾਹੀਦੇ ਹਨ। ਦੋਵਾਂ ਵਿੱਚ ਇੱਕ-ਇੱਕ ਹੈ, ਇਸ ਲਈ ਕੁੱਲ ਪੱਤੇ = 1 + 1 = 2`,
        ),
      );
    case "numbered":
      return draw(
        t(
          `it is a ${c} card numbered from 2 to 10`,
          `वह ${c} रंग का हो और उस पर 2 से 10 तक की कोई संख्या हो`,
          `ਉਹ ${c} ਰੰਗ ਦਾ ਹੋਵੇ ਅਤੇ ਉਸ ਉੱਤੇ 2 ਤੋਂ 10 ਤੱਕ ਕੋਈ ਸੰਖਿਆ ਲਿਖੀ ਹੋਵੇ`,
        ),
        colours + t(". Count only the numbered cards in these suits", "। सिर्फ़ इन दोनों निशानों के संख्या वाले पत्ते गिनें", "। ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਕਿਸਮਾਂ ਦੇ ਅੰਕਾਂ ਵਾਲੇ ਪੱਤੇ ਗਿਣੋ"),
        t(
          "Count both 2 and 10. Each suit has 10 - 2 + 1 = 9 such cards",
          "2 और 10 दोनों गिनें। हर निशान के ऐसे पत्ते = 10 - 2 + 1 = 9",
          "2 ਅਤੇ 10 ਦੋਵੇਂ ਗਿਣੋ। ਹਰ ਕਿਸਮ ਦੇ ਅਜਿਹੇ ਪੱਤੇ = 10 - 2 + 1 = 9",
        ),
        t(
          "Together the two suits give us 2 × 9 = 18 cards",
          "दोनों निशानों के ऐसे पत्ते = 2 × 9 = 18",
          "ਦੋਵਾਂ ਕਿਸਮਾਂ ਦੇ ਅਜਿਹੇ ਪੱਤੇ = 2 × 9 = 18",
        ),
      );
    case "remainingFaces":
      return draw(
        t(
          `it is a face card but neither ${ar} nor a ${s}`,
          `वह चित्र वाला पत्ता हो, लेकिन न तो ${r} हो और न ही ${s} का हो`,
          `ਉਹ ਤਸਵੀਰ ਵਾਲਾ ਪੱਤਾ ਹੋਵੇ ਪਰ ਨਾ ਤਾਂ ${r} ਹੋਵੇ ਤੇ ਨਾ ਹੀ ${s} ਦਾ ਹੋਵੇ`,
        ),
        t(
          `Leave out all the ${s}s first. We can then count the face cards in each of the other suits`,
          `पहले ${s} के सभी पत्ते हटा दें। अब बाकी निशानों के पत्तों में से चित्र वाले पत्ते गिनें`,
          `ਪਹਿਲਾਂ ${s} ਦੇ ਸਾਰੇ ਪੱਤੇ ਹਟਾ ਦਿਓ। ਹੁਣ ਬਾਕੀ ਕਿਸਮਾਂ ਦੇ ਪੱਤਿਆਂ ਵਿੱਚੋਂ ਤਸਵੀਰ ਵਾਲੇ ਪੱਤੇ ਗਿਣੋ`,
        ),
        t("That leaves 4 - 1 = 3 suits", "बाकी निशान = 4 - 1 = 3", "ਬਾਕੀ ਕਿਸਮਾਂ = 4 - 1 = 3"),
        t(
          `Each has ${faceList}. Leave out the ${r} to get 3 - 1 = 2 face cards per suit`,
          `हर निशान के पत्तों में ${faceList} हैं। ${r} हटाने पर बचे चित्र वाले पत्ते = 3 - 1 = 2`,
          `ਹਰ ਕਿਸਮ ਦੇ ਪੱਤਿਆਂ ਵਿੱਚ ${faceList} ਹਨ। ${r} ਹਟਾਉਣ ਮਗਰੋਂ ਬਚੇ ਤਸਵੀਰ ਵਾਲੇ ਪੱਤੇ = 3 - 1 = 2`,
        ),
        t("In all we have ", "कुल पत्ते = ", "ਕੁੱਲ ਪੱਤੇ = ") + "3 × 2 = 6" + t(" cards", "", ""),
      );
    case "either":
    case "onlyOne":
    case "neither": {
      const groups = t(
        `Count the 4 ${rs} and the 13 ${s}s`,
        `पहले 4 ${rs} और ${s} के 13 पत्ते गिनें`,
        `ਪਹਿਲਾਂ 4 ${rs} ਅਤੇ ${s} ਦੇ 13 ਪੱਤੇ ਗਿਣੋ`,
      ) + (p.cardCase === "onlyOne"
        ? t(". Leave out the card that belongs to both groups", "। जो पत्ता दोनों में है उसे हटा दें", "। ਜਿਹੜਾ ਪੱਤਾ ਦੋਵਾਂ ਵਿੱਚ ਹੈ ਉਸ ਨੂੰ ਹਟਾ ਦਿਓ")
        : p.cardCase === "neither"
        ? t(". We need the cards left after removing both groups", "। दोनों समूह हटाने के बाद बचे पत्ते गिनें", "। ਦੋਵੇਂ ਗਰੁੱਪ ਹਟਾਉਣ ਤੋਂ ਬਾਅਦ ਬਚੇ ਪੱਤੇ ਗਿਣੋ")
        : t(". Count the card that belongs to both groups only once", "। जो पत्ता दोनों में है उसे एक ही बार गिनें", "। ਜਿਹੜਾ ਪੱਤਾ ਦੋਵਾਂ ਵਿੱਚ ਹੈ ਉਸ ਨੂੰ ਇੱਕੋ ਵਾਰ ਗਿਣੋ"));
      const twice = t(
        `The ${specific} is in both groups, so we counted it twice`,
        `${specific} दोनों में है, इसलिए हमने इसे दो बार गिना`,
        `${specific} ਦੋਵਾਂ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਅਸੀਂ ਇਸ ਨੂੰ ਦੋ ਵਾਰ ਗਿਣਿਆ`,
      );
      const once = t(
        "Count that card just once. That gives us 4 + 13 - 1 = 16 cards",
        "इस पत्ते को एक बार ही गिनना है। कुल पत्ते = 4 + 13 - 1 = 16",
        "ਇਸ ਪੱਤੇ ਨੂੰ ਇੱਕ ਵਾਰ ਹੀ ਗਿਣਨਾ ਹੈ। ਕੁੱਲ ਪੱਤੇ = 4 + 13 - 1 = 16",
      );
      if (p.cardCase === "neither")
        return draw(
          t(
            `it is neither ${ar} nor a ${s}`,
            `वह न तो ${r} हो और न ही ${s} का हो`,
            `ਉਹ ਨਾ ਤਾਂ ${r} ਹੋਵੇ ਤੇ ਨਾ ਹੀ ${s} ਦਾ ਹੋਵੇ`,
          ),
          groups,
          twice,
          once,
          t(
            "Now leave out all those cards. We have 52 - 16 = 36 cards left",
            `अब ये सभी पत्ते हटा दें। बचे हुए पत्ते = 52 - 16 = 36`,
            `ਹੁਣ ਇਹ ਸਾਰੇ ਪੱਤੇ ਹਟਾ ਦਿਓ। ਬਾਕੀ ਪੱਤੇ = 52 - 16 = 36`,
          ),
        );
      const either = t(`it is ${ar} or a ${s}`, `वह ${r} हो या ${s} का हो`, `ਉਹ ${r} ਹੋਵੇ ਜਾਂ ${s} ਦਾ ਹੋਵੇ`);
      if (p.cardCase === "either") return draw(either, groups, twice, once);
      return draw(
        either + t(", but not both", ", लेकिन दोनों नहीं", ", ਪਰ ਦੋਵੇਂ ਨਹੀਂ"),
        groups,
        twice,
        t(
          `Leave out the ${specific} from both groups. This leaves 4 - 1 = 3 ${rs} and 13 - 1 = 12 ${s}s`,
          `दोनों जगह से ${specific} हटाएँ। अब 4 - 1 = 3 ${rs} और ${s} के 13 - 1 = 12 पत्ते बचे`,
          `ਦੋਵਾਂ ਥਾਵਾਂ ਤੋਂ ${specific} ਹਟਾਓ। ਹੁਣ 4 - 1 = 3 ${rs} ਅਤੇ ${s} ਦੇ 13 - 1 = 12 ਪੱਤੇ ਬਚੇ`,
        ),
        t("That leaves 3 + 12 = 15 cards", "बचे हुए पत्ते = 3 + 12 = 15", "ਬਾਕੀ ਪੱਤੇ = 3 + 12 = 15"),
      );
    }
    case "countRank":
    case "countSuit":
    case "countFaces": {
      const [a, b] = fraction.split("/"),
        part = 52 / Number(b);
      const [event, items] =
        p.cardCase === "countRank"
          ? [t(ar, r, r), rs]
          : p.cardCase === "countSuit"
            ? [t("a " + s, s + " का पत्ता", s + " ਦਾ ਪੱਤਾ"), t(s + "s", s + " के पत्ते", s + " ਦੇ ਪੱਤੇ")]
            : [
                t("a face card", "चित्र वाला पत्ता", terms.FACE_CARD.pa),
                t("face cards", "चित्र वाले पत्ते", "ਤਸਵੀਰ ਵਾਲੇ ਪੱਤੇ"),
              ];
      const stem = t(
        `A card is drawn at random from a standard deck of 52 cards. The probability of drawing ${event} is ${fraction}. How many ${items} are in the deck?`,
        `52 पत्तों की गड्डी से बिना देखे एक पत्ता निकाला जाता है। ${event} निकलने की प्रायिकता ${fraction} है। गड्डी में ${p.cardCase === "countRank" && p.rank === "queen" ? "कितनी" : "कितने"} ${items} हैं?`,
        `${terms.WELL_SHUFFLED_DECK.pa} ਵਿੱਚੋਂ ਬਿਨਾਂ ਦੇਖੇ ਇੱਕ ਪੱਤਾ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ। ${event} ਨਿਕਲਣ ਦੀ ਸੰਭਾਵਨਾ ${fraction} ਹੈ। ਗੁੱਟੀ ਵਿੱਚ ${p.cardCase === "countRank" && p.rank === "queen" ? "ਕਿੰਨੀਆਂ" : "ਕਿੰਨੇ"} ${items} ਹਨ?`,
      );
      const lines = [
        t(
          `The probability tells us what fraction of the deck we need. Split the deck into ${b} equal groups`,
          `प्रायिकता बताती है कि गड्डी का कितना हिस्सा चाहिए। गड्डी को ${b} बराबर हिस्सों में बाँटें`,
          `ਸੰਭਾਵਨਾ ਦੱਸਦੀ ਹੈ ਕਿ ਗੁੱਟੀ ਦਾ ਕਿੰਨਾ ਹਿੱਸਾ ਚਾਹੀਦਾ ਹੈ। ਗੁੱਟੀ ਨੂੰ ${b} ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡੋ`,
        ),
        t("Cards in each group = ", "हर हिस्से में पत्ते = ", "ਹਰ ਹਿੱਸੇ ਵਿੱਚ ਪੱਤੇ = ") + `52 ÷ ${b} = ${part}`,
        a === "1"
          ? t(
              `The fraction ${fraction} means we need one group. So there are ${n} ${items} in the deck`,
              `${fraction} का मतलब है एक हिस्सा। इसलिए गड्डी में ${n} ${items} हैं`,
              `${fraction} ਦਾ ਮਤਲਬ ਹੈ ਇੱਕ ਹਿੱਸਾ। ਇਸ ਲਈ ਗੁੱਟੀ ਵਿੱਚ ${n} ${items} ਹਨ`,
            )
          : t(
              "The fraction 3/13 means we need three of those groups. Each group has 4 cards, so the number of face cards is 3 × 4 = 12",
              "3/13 का मतलब है तीन हिस्से। हर हिस्से में 4 पत्ते हैं, इसलिए चित्र वाले पत्ते = 3 × 4 = 12",
              "3/13 ਦਾ ਮਤਲਬ ਹੈ ਤਿੰਨ ਹਿੱਸੇ। ਹਰ ਹਿੱਸੇ ਵਿੱਚ 4 ਪੱਤੇ ਹਨ, ਇਸ ਲਈ ਤਸਵੀਰ ਵਾਲੇ ਪੱਤੇ = 3 × 4 = 12",
            ),
      ];
      return { stem, event, lines: lines.map((x) => x + end) };
    }
    default:
      throw new Error("Unknown card problem");
  }
}
