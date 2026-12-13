import type { CaeV2BestExplanation, CaeV2Chain, CaeV2CommonCause } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

/* ------------------------------------------------------------------ */
/* CAE-CP-005: competing explanations (best explanation)              */
/* ------------------------------------------------------------------ */

export const CAE_V2_BEST_EXPLANATIONS: readonly CaeV2BestExplanation[] = [
  {
    id: "CAE2-CP005-ONION-MANDI",
    cp: "CAE-CP-005",
    difficulty: "MEDIUM",
    observation: t(
      "The wholesale price of onions in the Nashik mandi nearly doubled within one week.",
      "नासिक की थोक मंडी में एक ही सप्ताह में प्याज़ का भाव लगभग दोगुना हो गया।",
      "ਨਾਸਿਕ ਦੀ ਥੋਕ ਮੰਡੀ ਵਿੱਚ ਇੱਕੋ ਹਫ਼ਤੇ ਵਿੱਚ ਪਿਆਜ਼ ਦਾ ਭਾਅ ਲਗਭਗ ਦੁੱਗਣਾ ਹੋ ਗਿਆ।",
    ),
    facts: t(
      "Heavy rain lashed the onion-growing villages around Nashik the week before, and onion arrivals at the mandi then fell to half. Potato and tomato prices in the same mandi stayed steady, and the number of traders buying there was the same as before.",
      "उससे पहले वाले सप्ताह में नासिक के आसपास प्याज़ उगाने वाले गाँवों में भारी वर्षा हुई, और उसके बाद मंडी में प्याज़ की आवक आधी रह गई। उसी मंडी में आलू और टमाटर के भाव स्थिर रहे, और वहाँ खरीदारी करने वाले व्यापारियों की संख्या पहले जितनी ही रही।",
      "ਉਸ ਤੋਂ ਪਹਿਲੇ ਹਫ਼ਤੇ ਨਾਸਿਕ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਪਿਆਜ਼ ਉਗਾਉਣ ਵਾਲੇ ਪਿੰਡਾਂ ਵਿੱਚ ਭਾਰੀ ਮੀਂਹ ਪਿਆ, ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਮੰਡੀ ਵਿੱਚ ਪਿਆਜ਼ ਦੀ ਆਮਦ ਅੱਧੀ ਰਹਿ ਗਈ। ਉਸੇ ਮੰਡੀ ਵਿੱਚ ਆਲੂ ਅਤੇ ਟਮਾਟਰ ਦੇ ਭਾਅ ਟਿਕੇ ਰਹੇ, ਅਤੇ ਉੱਥੇ ਖ਼ਰੀਦ ਕਰਨ ਵਾਲੇ ਵਪਾਰੀਆਂ ਦੀ ਗਿਣਤੀ ਪਹਿਲਾਂ ਜਿੰਨੀ ਹੀ ਰਹੀ।",
    ),
    options: [
      {
        text: t(
          "Rain damage to the onion crop cut the quantity of onions reaching the mandi.",
          "वर्षा से प्याज़ की फ़सल को हुए नुकसान के कारण मंडी में पहुँचने वाले प्याज़ की मात्रा घट गई।",
          "ਮੀਂਹ ਨਾਲ ਪਿਆਜ਼ ਦੀ ਫ਼ਸਲ ਦੇ ਨੁਕਸਾਨ ਕਾਰਨ ਮੰਡੀ ਵਿੱਚ ਪਹੁੰਚਣ ਵਾਲੇ ਪਿਆਜ਼ ਦੀ ਮਾਤਰਾ ਘਟ ਗਈ।",
        ),
        best: true,
        why: t(
          "Arrivals fell to half right after the rain in the onion villages, and only the onion price jumped; less supply with the same number of buyers pushes the price up.",
          "प्याज़ वाले गाँवों में वर्षा के ठीक बाद आवक आधी हो गई और केवल प्याज़ का भाव उछला; खरीदार उतने ही रहें और माल कम आए तो भाव बढ़ता है।",
          "ਪਿਆਜ਼ ਵਾਲੇ ਪਿੰਡਾਂ ਵਿੱਚ ਮੀਂਹ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਆਮਦ ਅੱਧੀ ਹੋ ਗਈ ਅਤੇ ਸਿਰਫ਼ ਪਿਆਜ਼ ਦਾ ਭਾਅ ਚੜ੍ਹਿਆ; ਖ਼ਰੀਦਦਾਰ ਓਨੇ ਹੀ ਰਹਿਣ ਅਤੇ ਮਾਲ ਘੱਟ ਆਵੇ ਤਾਂ ਭਾਅ ਵਧਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "A rise in diesel prices made it costlier to bring all vegetables to the mandi.",
          "डीज़ल के दाम बढ़ने से सभी सब्ज़ियों को मंडी तक लाना महँगा हो गया।",
          "ਡੀਜ਼ਲ ਦੇ ਭਾਅ ਵਧਣ ਨਾਲ ਸਾਰੀਆਂ ਸਬਜ਼ੀਆਂ ਨੂੰ ਮੰਡੀ ਤੱਕ ਲਿਆਉਣਾ ਮਹਿੰਗਾ ਹੋ ਗਿਆ।",
        ),
        best: false,
        why: t(
          "Costlier transport would have raised potato and tomato prices too, but they stayed steady.",
          "ढुलाई महँगी होती तो आलू और टमाटर के भाव भी बढ़ते, पर वे स्थिर रहे।",
          "ਢੋਆ-ਢੁਆਈ ਮਹਿੰਗੀ ਹੁੰਦੀ ਤਾਂ ਆਲੂ ਅਤੇ ਟਮਾਟਰ ਦੇ ਭਾਅ ਵੀ ਵਧਦੇ, ਪਰ ਉਹ ਟਿਕੇ ਰਹੇ।",
        ),
      },
      {
        text: t(
          "Many more traders came to the mandi to buy onions for the festival season.",
          "त्योहारों के मौसम के लिए प्याज़ खरीदने बहुत अधिक व्यापारी मंडी में आए।",
          "ਤਿਉਹਾਰਾਂ ਦੇ ਮੌਸਮ ਲਈ ਪਿਆਜ਼ ਖ਼ਰੀਦਣ ਬਹੁਤ ਜ਼ਿਆਦਾ ਵਪਾਰੀ ਮੰਡੀ ਵਿੱਚ ਆਏ।",
        ),
        best: false,
        why: t(
          "The number of traders buying in the mandi stayed the same as before, so demand did not jump.",
          "मंडी में खरीदारी करने वाले व्यापारियों की संख्या पहले जितनी ही रही, इसलिए माँग नहीं उछली।",
          "ਮੰਡੀ ਵਿੱਚ ਖ਼ਰੀਦ ਕਰਨ ਵਾਲੇ ਵਪਾਰੀਆਂ ਦੀ ਗਿਣਤੀ ਪਹਿਲਾਂ ਜਿੰਨੀ ਹੀ ਰਹੀ, ਇਸ ਲਈ ਮੰਗ ਨਹੀਂ ਵਧੀ।",
        ),
      },
      {
        text: t(
          "Farmers brought a record onion crop to the mandi this season.",
          "इस मौसम में किसान अब तक की सबसे अधिक मात्रा में प्याज़ मंडी में लाए।",
          "ਇਸ ਮੌਸਮ ਵਿੱਚ ਕਿਸਾਨ ਹੁਣ ਤੱਕ ਦੀ ਸਭ ਤੋਂ ਵੱਧ ਮਾਤਰਾ ਵਿੱਚ ਪਿਆਜ਼ ਮੰਡੀ ਵਿੱਚ ਲਿਆਏ।",
        ),
        best: false,
        why: t(
          "Onion arrivals fell to half, not up; a bigger supply would also have lowered the price, not raised it.",
          "प्याज़ की आवक बढ़ी नहीं, आधी रह गई; और अधिक माल आने से भाव घटता, बढ़ता नहीं।",
          "ਪਿਆਜ਼ ਦੀ ਆਮਦ ਵਧੀ ਨਹੀਂ, ਅੱਧੀ ਰਹਿ ਗਈ; ਨਾਲੇ ਵੱਧ ਮਾਲ ਆਉਣ ਨਾਲ ਭਾਅ ਘਟਦਾ, ਵਧਦਾ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP005-BANK-QUEUE",
    cp: "CAE-CP-005",
    difficulty: "MEDIUM",
    observation: t(
      "On Monday morning, the queue at the cash counter of a bank branch in Hisar was three times as long as usual.",
      "सोमवार सुबह हिसार की एक बैंक शाखा की नकदी खिड़की पर कतार सामान्य से तीन गुना लंबी थी।",
      "ਸੋਮਵਾਰ ਸਵੇਰੇ ਹਿਸਾਰ ਦੀ ਇੱਕ ਬੈਂਕ ਸ਼ਾਖਾ ਦੀ ਨਕਦੀ ਵਾਲੀ ਖਿੜਕੀ ਅੱਗੇ ਕਤਾਰ ਆਮ ਨਾਲੋਂ ਤਿੰਨ ਗੁਣਾ ਲੰਮੀ ਸੀ।",
    ),
    facts: t(
      "The branch's only ATM stopped working on Saturday night and was repaired on Monday afternoon; both cashiers were at work on Monday. Queues at the other branches of the same bank in Hisar were normal that day.",
      "शाखा का एकमात्र एटीएम शनिवार रात बंद हो गया था और सोमवार दोपहर को ठीक हुआ; सोमवार को दोनों खजांची काम पर मौजूद थे। उस दिन हिसार में उसी बैंक की अन्य शाखाओं में कतारें सामान्य थीं।",
      "ਸ਼ਾਖਾ ਦਾ ਇੱਕੋ-ਇੱਕ ਏਟੀਐਮ ਸ਼ਨੀਵਾਰ ਰਾਤ ਬੰਦ ਹੋ ਗਿਆ ਸੀ ਅਤੇ ਸੋਮਵਾਰ ਦੁਪਹਿਰ ਨੂੰ ਠੀਕ ਹੋਇਆ; ਸੋਮਵਾਰ ਨੂੰ ਦੋਵੇਂ ਖ਼ਜ਼ਾਨਚੀ ਕੰਮ 'ਤੇ ਹਾਜ਼ਰ ਸਨ। ਉਸ ਦਿਨ ਹਿਸਾਰ ਵਿੱਚ ਉਸੇ ਬੈਂਕ ਦੀਆਂ ਹੋਰ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਕਤਾਰਾਂ ਆਮ ਵਰਗੀਆਂ ਸਨ।",
    ),
    options: [
      {
        text: t(
          "Customers who usually draw cash from the branch ATM had to come to the counter instead.",
          "जो ग्राहक आमतौर पर शाखा के एटीएम से पैसे निकालते थे, उन्हें नकदी खिड़की पर आना पड़ा।",
          "ਜਿਹੜੇ ਗਾਹਕ ਆਮ ਤੌਰ 'ਤੇ ਸ਼ਾਖਾ ਦੇ ਏਟੀਐਮ ਤੋਂ ਪੈਸੇ ਕਢਵਾਉਂਦੇ ਸਨ, ਉਨ੍ਹਾਂ ਨੂੰ ਨਕਦੀ ਵਾਲੀ ਖਿੜਕੀ 'ਤੇ ਆਉਣਾ ਪਿਆ।",
        ),
        best: true,
        why: t(
          "The ATM was out of order through Monday morning and only at this branch, which fits a long queue at this one counter while the staff were all present.",
          "एटीएम सोमवार की पूरी सुबह बंद था और केवल इसी शाखा में, जो सभी कर्मचारी मौजूद होने पर भी केवल इसी खिड़की पर लंबी कतार से मेल खाता है।",
          "ਏਟੀਐਮ ਸੋਮਵਾਰ ਦੀ ਪੂਰੀ ਸਵੇਰ ਬੰਦ ਸੀ ਅਤੇ ਸਿਰਫ਼ ਇਸੇ ਸ਼ਾਖਾ ਵਿੱਚ, ਜੋ ਪੂਰਾ ਅਮਲਾ ਹੋਣ ਦੇ ਬਾਵਜੂਦ ਸਿਰਫ਼ ਇਸੇ ਖਿੜਕੀ ਅੱਗੇ ਲੰਮੀ ਕਤਾਰ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "One of the branch's two cashiers was on leave that day.",
          "उस दिन शाखा के दो खजांचियों में से एक छुट्टी पर था।",
          "ਉਸ ਦਿਨ ਸ਼ਾਖਾ ਦੇ ਦੋ ਖ਼ਜ਼ਾਨਚੀਆਂ ਵਿੱਚੋਂ ਇੱਕ ਛੁੱਟੀ 'ਤੇ ਸੀ।",
        ),
        best: false,
        why: t(
          "Both cashiers were at work on Monday, so a short-staffed counter cannot be the reason.",
          "सोमवार को दोनों खजांची काम पर मौजूद थे, इसलिए कर्मचारियों की कमी कारण नहीं हो सकती।",
          "ਸੋਮਵਾਰ ਨੂੰ ਦੋਵੇਂ ਖ਼ਜ਼ਾਨਚੀ ਕੰਮ 'ਤੇ ਹਾਜ਼ਰ ਸਨ, ਇਸ ਲਈ ਮੁਲਾਜ਼ਮਾਂ ਦੀ ਘਾਟ ਕਾਰਨ ਨਹੀਂ ਹੋ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "The bank's services were down at all its branches in Hisar on Monday morning.",
          "सोमवार सुबह हिसार में बैंक की सभी शाखाओं में कामकाज ठप था।",
          "ਸੋਮਵਾਰ ਸਵੇਰੇ ਹਿਸਾਰ ਵਿੱਚ ਬੈਂਕ ਦੀਆਂ ਸਾਰੀਆਂ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਕੰਮਕਾਜ ਠੱਪ ਸੀ।",
        ),
        best: false,
        why: t(
          "A fault at all branches would have caused long queues everywhere, but the other branches in Hisar had normal queues.",
          "सभी शाखाओं में खराबी होती तो हर जगह लंबी कतारें लगतीं, पर हिसार की अन्य शाखाओं में कतारें सामान्य थीं।",
          "ਸਾਰੀਆਂ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਖ਼ਰਾਬੀ ਹੁੰਦੀ ਤਾਂ ਹਰ ਥਾਂ ਲੰਮੀਆਂ ਕਤਾਰਾਂ ਲੱਗਦੀਆਂ, ਪਰ ਹਿਸਾਰ ਦੀਆਂ ਹੋਰ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਕਤਾਰਾਂ ਆਮ ਵਰਗੀਆਂ ਸਨ।",
        ),
      },
      {
        text: t(
          "A new deposit scheme launched at the branch on Monday afternoon drew a crowd.",
          "सोमवार दोपहर शाखा में शुरू हुई एक नई जमा योजना के लिए भीड़ उमड़ पड़ी।",
          "ਸੋਮਵਾਰ ਦੁਪਹਿਰ ਸ਼ਾਖਾ ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਈ ਇੱਕ ਨਵੀਂ ਜਮ੍ਹਾਂ ਯੋਜਨਾ ਲਈ ਭੀੜ ਇਕੱਠੀ ਹੋ ਗਈ।",
        ),
        best: false,
        why: t(
          "The long queue was seen in the morning, before an afternoon launch could draw anyone.",
          "लंबी कतार सुबह ही दिखी थी, जबकि योजना दोपहर में शुरू हुई; बाद की घटना पहले की कतार का कारण नहीं हो सकती।",
          "ਲੰਮੀ ਕਤਾਰ ਸਵੇਰੇ ਹੀ ਦਿਸੀ ਸੀ, ਜਦਕਿ ਯੋਜਨਾ ਦੁਪਹਿਰ ਨੂੰ ਸ਼ੁਰੂ ਹੋਈ; ਬਾਅਦ ਵਾਲੀ ਘਟਨਾ ਪਹਿਲਾਂ ਵਾਲੀ ਕਤਾਰ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹੋ ਸਕਦੀ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP005-CITY-BUS-ROUTE",
    cp: "CAE-CP-005",
    difficulty: "MEDIUM",
    observation: t(
      "All this week, buses on Route 12 of the Jaipur city bus service have reached their last stop 30 to 40 minutes late.",
      "इस पूरे सप्ताह जयपुर नगर बस सेवा के मार्ग संख्या 12 की बसें अपने अंतिम पड़ाव पर 30 से 40 मिनट देर से पहुँच रही हैं।",
      "ਇਸ ਪੂਰੇ ਹਫ਼ਤੇ ਜੈਪੁਰ ਸ਼ਹਿਰੀ ਬੱਸ ਸੇਵਾ ਦੇ ਮਾਰਗ ਨੰਬਰ 12 ਦੀਆਂ ਬੱਸਾਂ ਆਪਣੇ ਆਖ਼ਰੀ ਅੱਡੇ 'ਤੇ 30 ਤੋਂ 40 ਮਿੰਟ ਦੇਰ ਨਾਲ ਪਹੁੰਚ ਰਹੀਆਂ ਹਨ।",
    ),
    facts: t(
      "On Monday, digging for a new water pipeline began on Tonk Road, which no other city bus route uses. Buses on the other routes, which start from the same depot and share the same drivers, are running on time.",
      "सोमवार को टोंक रोड पर नई पेयजल पाइपलाइन के लिए खुदाई शुरू हुई, और इस सड़क से नगर बस का कोई दूसरा मार्ग नहीं गुज़रता। उसी डिपो से चलने वाली और उन्हीं चालकों द्वारा चलाई जाने वाली दूसरे मार्गों की बसें समय पर चल रही हैं।",
      "ਸੋਮਵਾਰ ਨੂੰ ਟੋਂਕ ਰੋਡ 'ਤੇ ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦੀ ਨਵੀਂ ਪਾਈਪਲਾਈਨ ਲਈ ਪੁਟਾਈ ਸ਼ੁਰੂ ਹੋਈ, ਅਤੇ ਇਸ ਸੜਕ ਤੋਂ ਸ਼ਹਿਰੀ ਬੱਸ ਦਾ ਕੋਈ ਹੋਰ ਮਾਰਗ ਨਹੀਂ ਲੰਘਦਾ। ਉਸੇ ਡਿਪੂ ਤੋਂ ਚੱਲਣ ਵਾਲੀਆਂ ਅਤੇ ਉਨ੍ਹਾਂ ਹੀ ਚਾਲਕਾਂ ਵੱਲੋਂ ਚਲਾਈਆਂ ਜਾਂਦੀਆਂ ਹੋਰ ਮਾਰਗਾਂ ਦੀਆਂ ਬੱਸਾਂ ਸਮੇਂ ਸਿਰ ਚੱਲ ਰਹੀਆਂ ਹਨ।",
    ),
    options: [
      {
        text: t(
          "The digging on Tonk Road has slowed the traffic that Route 12 buses must pass through.",
          "टोंक रोड पर खुदाई से वहाँ का यातायात धीमा हो गया है, और मार्ग 12 की बसों को उसी सड़क से गुज़रना पड़ता है।",
          "ਟੋਂਕ ਰੋਡ 'ਤੇ ਪੁਟਾਈ ਨਾਲ ਉੱਥੋਂ ਦੀ ਆਵਾਜਾਈ ਹੌਲੀ ਹੋ ਗਈ ਹੈ, ਅਤੇ ਮਾਰਗ 12 ਦੀਆਂ ਬੱਸਾਂ ਨੂੰ ਉਸੇ ਸੜਕ ਤੋਂ ਲੰਘਣਾ ਪੈਂਦਾ ਹੈ।",
        ),
        best: true,
        why: t(
          "The digging began on Monday, when the delays began, and on a road that only Route 12 uses, which is why only this route is late.",
          "खुदाई सोमवार को शुरू हुई, जब देरी शुरू हुई, और ऐसी सड़क पर जिससे केवल मार्ग 12 गुज़रता है; इसीलिए केवल यही मार्ग देर से चल रहा है।",
          "ਪੁਟਾਈ ਸੋਮਵਾਰ ਨੂੰ ਸ਼ੁਰੂ ਹੋਈ, ਜਦੋਂ ਦੇਰੀ ਸ਼ੁਰੂ ਹੋਈ, ਅਤੇ ਅਜਿਹੀ ਸੜਕ 'ਤੇ ਜਿੱਥੋਂ ਸਿਰਫ਼ ਮਾਰਗ 12 ਲੰਘਦਾ ਹੈ; ਇਸੇ ਲਈ ਸਿਰਫ਼ ਇਹੀ ਮਾਰਗ ਪਛੜ ਰਿਹਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The depot has run short of diesel this week.",
          "इस सप्ताह डिपो में डीज़ल की कमी हो गई है।",
          "ਇਸ ਹਫ਼ਤੇ ਡਿਪੂ ਵਿੱਚ ਡੀਜ਼ਲ ਦੀ ਘਾਟ ਹੋ ਗਈ ਹੈ।",
        ),
        best: false,
        why: t(
          "A diesel shortage at the depot would delay buses on every route from it, but the other routes are on time.",
          "डिपो में डीज़ल की कमी होती तो वहाँ से चलने वाले हर मार्ग की बसें देर से चलतीं, पर दूसरे मार्ग समय पर हैं।",
          "ਡਿਪੂ ਵਿੱਚ ਡੀਜ਼ਲ ਦੀ ਘਾਟ ਹੁੰਦੀ ਤਾਂ ਉੱਥੋਂ ਚੱਲਣ ਵਾਲੇ ਹਰ ਮਾਰਗ ਦੀਆਂ ਬੱਸਾਂ ਪਛੜਦੀਆਂ, ਪਰ ਹੋਰ ਮਾਰਗ ਸਮੇਂ ਸਿਰ ਹਨ।",
        ),
      },
      {
        text: t(
          "Many drivers of the depot are on leave this week.",
          "इस सप्ताह डिपो के कई चालक छुट्टी पर हैं।",
          "ਇਸ ਹਫ਼ਤੇ ਡਿਪੂ ਦੇ ਕਈ ਚਾਲਕ ਛੁੱਟੀ 'ਤੇ ਹਨ।",
        ),
        best: false,
        why: t(
          "All routes share the same drivers, and the other routes are running on time, so a lack of drivers is not the reason.",
          "सभी मार्गों के चालक एक ही हैं और दूसरे मार्ग समय पर चल रहे हैं, इसलिए चालकों की कमी कारण नहीं है।",
          "ਸਾਰੇ ਮਾਰਗਾਂ ਦੇ ਚਾਲਕ ਇੱਕੋ ਹਨ ਅਤੇ ਹੋਰ ਮਾਰਗ ਸਮੇਂ ਸਿਰ ਚੱਲ ਰਹੇ ਹਨ, ਇਸ ਲਈ ਚਾਲਕਾਂ ਦੀ ਘਾਟ ਕਾਰਨ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Heavy rain flooded several roads of the city last month.",
          "पिछले महीने भारी वर्षा से शहर की कई सड़कों पर पानी भर गया था।",
          "ਪਿਛਲੇ ਮਹੀਨੇ ਭਾਰੀ ਮੀਂਹ ਨਾਲ ਸ਼ਹਿਰ ਦੀਆਂ ਕਈ ਸੜਕਾਂ 'ਤੇ ਪਾਣੀ ਭਰ ਗਿਆ ਸੀ।",
        ),
        best: false,
        why: t(
          "The rain was last month, but the delays began only this week, and they hit one route, not buses across the city.",
          "वर्षा पिछले महीने हुई थी, जबकि देरी इसी सप्ताह शुरू हुई, और वह भी एक ही मार्ग पर, पूरे शहर की बसों में नहीं।",
          "ਮੀਂਹ ਪਿਛਲੇ ਮਹੀਨੇ ਪਿਆ ਸੀ, ਜਦਕਿ ਦੇਰੀ ਇਸੇ ਹਫ਼ਤੇ ਸ਼ੁਰੂ ਹੋਈ, ਉਹ ਵੀ ਇੱਕੋ ਮਾਰਗ 'ਤੇ, ਪੂਰੇ ਸ਼ਹਿਰ ਦੀਆਂ ਬੱਸਾਂ ਵਿੱਚ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP005-PADDY-YELLOWING",
    cp: "CAE-CP-005",
    difficulty: "HARD",
    observation: t(
      "In the last week of July, paddy plants in about a third of the fields of village Kotli turned yellow.",
      "जुलाई के अंतिम सप्ताह में कोटली गाँव के लगभग एक-तिहाई खेतों में धान के पौधे पीले पड़ गए।",
      "ਜੁਲਾਈ ਦੇ ਆਖ਼ਰੀ ਹਫ਼ਤੇ ਕੋਟਲੀ ਪਿੰਡ ਦੇ ਲਗਭਗ ਇੱਕ-ਤਿਹਾਈ ਖੇਤਾਂ ਵਿੱਚ ਝੋਨੇ ਦੇ ਬੂਟੇ ਪੀਲੇ ਪੈ ਗਏ।",
    ),
    facts: t(
      "All the yellow fields are watered from one small canal channel, into which a new dyeing unit began draining its waste in early July. Fields in the same village watered by tube wells, sown with the same seed and given the same fertiliser, are still green.",
      "पीले पड़े सभी खेतों की सिंचाई नहर की एक ही छोटी शाखा से होती है, जिसमें जुलाई के आरंभ से एक नया रंगाई कारखाना अपना गंदा पानी छोड़ने लगा है। उसी गाँव के नलकूपों से सींचे जाने वाले खेत, जिनमें वही बीज बोया गया और वही खाद डाली गई, अब भी हरे हैं।",
      "ਸਾਰੇ ਪੀਲੇ ਖੇਤਾਂ ਨੂੰ ਇੱਕੋ ਸੂਏ ਤੋਂ ਪਾਣੀ ਲੱਗਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਜੁਲਾਈ ਦੇ ਸ਼ੁਰੂ ਤੋਂ ਇੱਕ ਨਵਾਂ ਰੰਗਾਈ ਕਾਰਖਾਨਾ ਆਪਣਾ ਗੰਦਾ ਪਾਣੀ ਛੱਡਣ ਲੱਗਾ ਹੈ। ਉਸੇ ਪਿੰਡ ਦੇ ਨਲਕੂਪਾਂ ਨਾਲ ਸਿੰਜੇ ਜਾਂਦੇ ਖੇਤ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਉਹੀ ਬੀਜ ਬੀਜਿਆ ਗਿਆ ਅਤੇ ਉਹੀ ਖਾਦ ਪਾਈ ਗਈ, ਅਜੇ ਵੀ ਹਰੇ ਹਨ।",
    ),
    options: [
      {
        text: t(
          "Polluted water from the new dyeing unit reached the fields through the canal channel.",
          "नए रंगाई कारखाने का दूषित पानी नहर की शाखा से होकर खेतों तक पहुँच गया।",
          "ਨਵੇਂ ਰੰਗਾਈ ਕਾਰਖਾਨੇ ਦਾ ਗੰਦਾ ਪਾਣੀ ਸੂਏ ਰਾਹੀਂ ਖੇਤਾਂ ਤੱਕ ਪਹੁੰਚ ਗਿਆ।",
        ),
        best: true,
        why: t(
          "Only the fields on that channel turned yellow, the trouble came after the unit began draining waste into it, and fields with the same seed and fertiliser on other water stayed green.",
          "केवल उसी शाखा वाले खेत पीले पड़े, यह कारखाने के गंदा पानी छोड़ने के बाद हुआ, और वही बीज व खाद वाले पर दूसरे पानी से सींचे गए खेत हरे रहे।",
          "ਸਿਰਫ਼ ਉਸੇ ਸੂਏ ਵਾਲੇ ਖੇਤ ਪੀਲੇ ਪਏ, ਇਹ ਕਾਰਖਾਨੇ ਦੇ ਗੰਦਾ ਪਾਣੀ ਛੱਡਣ ਤੋਂ ਬਾਅਦ ਹੋਇਆ, ਅਤੇ ਉਹੀ ਬੀਜ ਤੇ ਖਾਦ ਵਾਲੇ ਪਰ ਹੋਰ ਪਾਣੀ ਨਾਲ ਸਿੰਜੇ ਖੇਤ ਹਰੇ ਰਹੇ।",
        ),
      },
      {
        text: t(
          "The paddy seed sold in the village this year was of poor quality.",
          "इस वर्ष गाँव में बिका धान का बीज घटिया था।",
          "ਇਸ ਸਾਲ ਪਿੰਡ ਵਿੱਚ ਵਿਕਿਆ ਝੋਨੇ ਦਾ ਬੀਜ ਘਟੀਆ ਸੀ।",
        ),
        best: false,
        why: t(
          "Fields sown with the same seed but watered by tube wells are still green, so the seed is not the reason.",
          "उसी बीज वाले पर नलकूप से सींचे गए खेत अब भी हरे हैं, इसलिए बीज कारण नहीं है।",
          "ਉਸੇ ਬੀਜ ਵਾਲੇ ਪਰ ਨਲਕੂਪ ਨਾਲ ਸਿੰਜੇ ਖੇਤ ਅਜੇ ਵੀ ਹਰੇ ਹਨ, ਇਸ ਲਈ ਬੀਜ ਕਾਰਨ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Farmers did not put enough fertiliser in their fields this July.",
          "इस जुलाई किसानों ने अपने खेतों में पर्याप्त खाद नहीं डाली।",
          "ਇਸ ਜੁਲਾਈ ਕਿਸਾਨਾਂ ਨੇ ਆਪਣੇ ਖੇਤਾਂ ਵਿੱਚ ਲੋੜੀਂਦੀ ਖਾਦ ਨਹੀਂ ਪਾਈ।",
        ),
        best: false,
        why: t(
          "The green fields got the same fertiliser as the yellow ones, so fertiliser cannot explain why only some fields turned yellow.",
          "हरे खेतों में भी वही खाद डाली गई थी, इसलिए खाद से यह नहीं समझाया जा सकता कि केवल कुछ खेत ही पीले क्यों पड़े।",
          "ਹਰੇ ਖੇਤਾਂ ਵਿੱਚ ਵੀ ਉਹੀ ਖਾਦ ਪਾਈ ਗਈ ਸੀ, ਇਸ ਲਈ ਖਾਦ ਨਾਲ ਇਹ ਨਹੀਂ ਸਮਝਾਇਆ ਜਾ ਸਕਦਾ ਕਿ ਸਿਰਫ਼ ਕੁਝ ਖੇਤ ਹੀ ਪੀਲੇ ਕਿਉਂ ਪਏ।",
        ),
      },
      {
        text: t(
          "A pest attack spread through all the paddy of the area in July.",
          "जुलाई में क्षेत्र के सारे धान में कीटों का प्रकोप फैल गया।",
          "ਜੁਲਾਈ ਵਿੱਚ ਇਲਾਕੇ ਦੇ ਸਾਰੇ ਝੋਨੇ ਵਿੱਚ ਕੀੜਿਆਂ ਦਾ ਹਮਲਾ ਫੈਲ ਗਿਆ।",
        ),
        best: false,
        why: t(
          "An attack on all the paddy of the area would not spare the tube-well fields of the same village, yet those fields are still green.",
          "पूरे क्षेत्र के धान पर प्रकोप होता तो उसी गाँव के नलकूप वाले खेत भी नहीं बचते, जबकि वे अब भी हरे हैं।",
          "ਪੂਰੇ ਇਲਾਕੇ ਦੇ ਝੋਨੇ 'ਤੇ ਹਮਲਾ ਹੁੰਦਾ ਤਾਂ ਉਸੇ ਪਿੰਡ ਦੇ ਨਲਕੂਪ ਵਾਲੇ ਖੇਤ ਵੀ ਨਾ ਬਚਦੇ, ਜਦਕਿ ਉਹ ਅਜੇ ਵੀ ਹਰੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP005-DIARRHOEA-WARDS",
    cp: "CAE-CP-005",
    difficulty: "HARD",
    observation: t(
      "In the first week of August, the district hospital in Sangrur treated more than 120 patients for diarrhoea, against about 15 in a usual week.",
      "अगस्त के पहले सप्ताह में संगरूर के ज़िला अस्पताल में दस्त के 120 से अधिक रोगियों का इलाज हुआ, जबकि सामान्य सप्ताह में लगभग 15 रोगी आते हैं।",
      "ਅਗਸਤ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ ਸੰਗਰੂਰ ਦੇ ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ ਵਿੱਚ ਦਸਤਾਂ ਦੇ 120 ਤੋਂ ਵੱਧ ਮਰੀਜ਼ਾਂ ਦਾ ਇਲਾਜ ਹੋਇਆ, ਜਦਕਿ ਆਮ ਹਫ਼ਤੇ ਵਿੱਚ ਲਗਭਗ 15 ਮਰੀਜ਼ ਆਉਂਦੇ ਹਨ।",
    ),
    facts: t(
      "Nearly all the patients live in Wards 9 and 10, which get water from one overhead tank whose supply pipe runs beside a leaking drain; homes in these wards that boil their drinking water have had no cases. The rest of the town had the same hot and humid weather but saw no rise in cases.",
      "लगभग सभी रोगी वार्ड 9 और 10 के रहने वाले हैं, जिन्हें एक ही ऊँची टंकी से पानी मिलता है और उस टंकी की पाइप एक रिसते हुए गंदे नाले के साथ-साथ जाती है; इन वार्डों के जिन घरों में पीने का पानी उबालकर पिया जाता है, वहाँ कोई रोगी नहीं मिला। शहर के बाकी हिस्सों में भी वैसा ही गर्म और उमस भरा मौसम था, पर वहाँ रोगी नहीं बढ़े।",
      "ਲਗਭਗ ਸਾਰੇ ਮਰੀਜ਼ ਵਾਰਡ 9 ਅਤੇ 10 ਦੇ ਰਹਿਣ ਵਾਲੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਇੱਕੋ ਉੱਚੀ ਟੈਂਕੀ ਤੋਂ ਪਾਣੀ ਮਿਲਦਾ ਹੈ ਅਤੇ ਉਸ ਟੈਂਕੀ ਦੀ ਪਾਈਪ ਇੱਕ ਰਿਸਦੇ ਗੰਦੇ ਨਾਲੇ ਦੇ ਨਾਲ-ਨਾਲ ਜਾਂਦੀ ਹੈ; ਇਨ੍ਹਾਂ ਵਾਰਡਾਂ ਦੇ ਜਿਨ੍ਹਾਂ ਘਰਾਂ ਵਿੱਚ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਉਬਾਲ ਕੇ ਪੀਤਾ ਜਾਂਦਾ ਹੈ, ਉੱਥੇ ਕੋਈ ਮਰੀਜ਼ ਨਹੀਂ ਮਿਲਿਆ। ਸ਼ਹਿਰ ਦੇ ਬਾਕੀ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੀ ਉਹੋ ਜਿਹਾ ਗਰਮ ਅਤੇ ਹੁੰਮਸ ਭਰਿਆ ਮੌਸਮ ਸੀ, ਪਰ ਉੱਥੇ ਮਰੀਜ਼ ਨਹੀਂ ਵਧੇ।",
    ),
    options: [
      {
        text: t(
          "Dirty water from the leaking drain got into the pipe that supplies the two wards.",
          "रिसते नाले का गंदा पानी उस पाइप में मिल गया जिससे इन दोनों वार्डों को पानी जाता है।",
          "ਰਿਸਦੇ ਨਾਲੇ ਦਾ ਗੰਦਾ ਪਾਣੀ ਉਸ ਪਾਈਪ ਵਿੱਚ ਰਲ ਗਿਆ ਜਿਸ ਰਾਹੀਂ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਵਾਰਡਾਂ ਨੂੰ ਪਾਣੀ ਜਾਂਦਾ ਹੈ।",
        ),
        best: true,
        why: t(
          "The cases are confined to the wards fed by that pipe, and boiling the water kept people safe, which points to germs in the piped water.",
          "रोगी केवल उसी पाइप से पानी पाने वाले वार्डों में हैं, और पानी उबालने वाले बचे रहे; इससे पता चलता है कि रोग पाइप के पानी से फैला।",
          "ਮਰੀਜ਼ ਸਿਰਫ਼ ਉਸੇ ਪਾਈਪ ਤੋਂ ਪਾਣੀ ਲੈਣ ਵਾਲੇ ਵਾਰਡਾਂ ਵਿੱਚ ਹਨ, ਅਤੇ ਪਾਣੀ ਉਬਾਲਣ ਵਾਲੇ ਬਚੇ ਰਹੇ; ਇਸ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਰੋਗ ਪਾਈਪ ਦੇ ਪਾਣੀ ਤੋਂ ਫੈਲਿਆ।",
        ),
      },
      {
        text: t(
          "Hot and humid weather made food go bad quickly all over the town.",
          "गर्म और उमस भरे मौसम के कारण पूरे शहर में भोजन जल्दी खराब होने लगा।",
          "ਗਰਮ ਅਤੇ ਹੁੰਮਸ ਭਰੇ ਮੌਸਮ ਕਾਰਨ ਪੂਰੇ ਸ਼ਹਿਰ ਵਿੱਚ ਖਾਣਾ ਛੇਤੀ ਖ਼ਰਾਬ ਹੋਣ ਲੱਗਾ।",
        ),
        best: false,
        why: t(
          "The rest of the town had the same weather but no rise in cases, so the weather cannot explain an outbreak in just two wards.",
          "शहर के बाकी हिस्सों में भी वैसा ही मौसम था पर रोगी नहीं बढ़े, इसलिए मौसम से केवल दो वार्डों में फैले रोग की व्याख्या नहीं होती।",
          "ਸ਼ਹਿਰ ਦੇ ਬਾਕੀ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੀ ਉਹੋ ਜਿਹਾ ਮੌਸਮ ਸੀ ਪਰ ਮਰੀਜ਼ ਨਹੀਂ ਵਧੇ, ਇਸ ਲਈ ਮੌਸਮ ਨਾਲ ਸਿਰਫ਼ ਦੋ ਵਾਰਡਾਂ ਵਿੱਚ ਫੈਲੇ ਰੋਗ ਦੀ ਵਿਆਖਿਆ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Stale sweets sold at a fair in the town made many people ill.",
          "शहर के एक मेले में बिकी बासी मिठाइयों से बहुत से लोग बीमार हो गए।",
          "ਸ਼ਹਿਰ ਦੇ ਇੱਕ ਮੇਲੇ ਵਿੱਚ ਵਿਕੀਆਂ ਬੇਹੀਆਂ ਮਠਿਆਈਆਂ ਨਾਲ ਬਹੁਤ ਸਾਰੇ ਲੋਕ ਬਿਮਾਰ ਹੋ ਗਏ।",
        ),
        best: false,
        why: t(
          "Bad sweets would make people ill whether or not they boiled their water, and in any part of the town; but the cases came from two wards only and not from homes that boil water.",
          "खराब मिठाई खाने वाले पानी उबालें या न उबालें, बीमार पड़ते और शहर के किसी भी हिस्से में; पर रोगी केवल दो वार्डों से आए और पानी उबालने वाले घरों से नहीं आए।",
          "ਖ਼ਰਾਬ ਮਠਿਆਈ ਖਾਣ ਵਾਲੇ ਪਾਣੀ ਉਬਾਲਣ ਜਾਂ ਨਾ ਉਬਾਲਣ, ਬਿਮਾਰ ਹੁੰਦੇ ਅਤੇ ਸ਼ਹਿਰ ਦੇ ਕਿਸੇ ਵੀ ਹਿੱਸੇ ਵਿੱਚ; ਪਰ ਮਰੀਜ਼ ਸਿਰਫ਼ ਦੋ ਵਾਰਡਾਂ ਤੋਂ ਆਏ ਅਤੇ ਪਾਣੀ ਉਬਾਲਣ ਵਾਲੇ ਘਰਾਂ ਤੋਂ ਨਹੀਂ ਆਏ।",
        ),
      },
      {
        text: t(
          "The town's main waterworks sent unclean water to every ward.",
          "शहर के मुख्य जलघर से हर वार्ड में अशुद्ध पानी पहुँचा।",
          "ਸ਼ਹਿਰ ਦੇ ਮੁੱਖ ਜਲ-ਘਰ ਤੋਂ ਹਰ ਵਾਰਡ ਵਿੱਚ ਗੰਦਾ ਪਾਣੀ ਪਹੁੰਚਿਆ।",
        ),
        best: false,
        why: t(
          "If every ward got unclean water, cases would have risen all over the town, but the rest of the town saw no rise.",
          "यदि हर वार्ड में अशुद्ध पानी पहुँचता तो पूरे शहर में रोगी बढ़ते, पर बाकी शहर में रोगी नहीं बढ़े।",
          "ਜੇ ਹਰ ਵਾਰਡ ਵਿੱਚ ਗੰਦਾ ਪਾਣੀ ਪਹੁੰਚਦਾ ਤਾਂ ਪੂਰੇ ਸ਼ਹਿਰ ਵਿੱਚ ਮਰੀਜ਼ ਵਧਦੇ, ਪਰ ਬਾਕੀ ਸ਼ਹਿਰ ਵਿੱਚ ਮਰੀਜ਼ ਨਹੀਂ ਵਧੇ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP005-EVENING-POWER-CUTS",
    cp: "CAE-CP-005",
    difficulty: "HARD",
    observation: t(
      "Since the start of June, the power supply in Shastri Nagar, Jalandhar, has been cutting off almost every evening between 7 and 11 p.m.",
      "जून की शुरुआत से जालंधर के शास्त्री नगर में लगभग हर शाम 7 से 11 बजे के बीच बिजली बार-बार गुल हो रही है।",
      "ਜੂਨ ਦੇ ਸ਼ੁਰੂ ਤੋਂ ਜਲੰਧਰ ਦੇ ਸ਼ਾਸਤਰੀ ਨਗਰ ਵਿੱਚ ਲਗਭਗ ਹਰ ਸ਼ਾਮ 7 ਤੋਂ 11 ਵਜੇ ਦੇ ਵਿਚਕਾਰ ਬਿਜਲੀ ਵਾਰ-ਵਾਰ ਗੁੱਲ ਹੋ ਰਹੀ ਹੈ।",
    ),
    facts: t(
      "The whole area is fed by a single transformer, to which 60 new houses were connected in May. Neighbouring areas on the same main line from the substation, each with its own transformer, have steady supply, and the cuts hit every street of Shastri Nagar alike.",
      "पूरे क्षेत्र को एक ही ट्रांसफार्मर से बिजली मिलती है, जिससे मई में 60 नए घर जोड़े गए। बिजली उपकेंद्र से आने वाली उसी मुख्य लाइन पर बसे पड़ोसी क्षेत्रों में, जिनके अपने-अपने ट्रांसफार्मर हैं, बिजली ठीक रहती है, और शास्त्री नगर की हर गली में बिजली एक समान जाती है।",
      "ਪੂਰੇ ਇਲਾਕੇ ਨੂੰ ਇੱਕੋ ਟਰਾਂਸਫਾਰਮਰ ਤੋਂ ਬਿਜਲੀ ਮਿਲਦੀ ਹੈ, ਜਿਸ ਨਾਲ ਮਈ ਵਿੱਚ 60 ਨਵੇਂ ਘਰ ਜੋੜੇ ਗਏ। ਬਿਜਲੀ ਉਪ-ਕੇਂਦਰ ਤੋਂ ਆਉਂਦੀ ਉਸੇ ਮੁੱਖ ਲਾਈਨ 'ਤੇ ਵਸੇ ਗੁਆਂਢੀ ਇਲਾਕਿਆਂ ਵਿੱਚ, ਜਿਨ੍ਹਾਂ ਦੇ ਆਪਣੇ-ਆਪਣੇ ਟਰਾਂਸਫਾਰਮਰ ਹਨ, ਬਿਜਲੀ ਠੀਕ ਰਹਿੰਦੀ ਹੈ, ਅਤੇ ਸ਼ਾਸਤਰੀ ਨਗਰ ਦੀ ਹਰ ਗਲੀ ਵਿੱਚ ਬਿਜਲੀ ਇੱਕੋ ਜਿਹੀ ਜਾਂਦੀ ਹੈ।",
    ),
    options: [
      {
        text: t(
          "The extra evening load of the 60 new houses is overloading the area's single transformer.",
          "60 नए घरों का शाम का अतिरिक्त भार क्षेत्र के एकमात्र ट्रांसफार्मर पर क्षमता से अधिक बोझ डाल रहा है।",
          "60 ਨਵੇਂ ਘਰਾਂ ਦਾ ਸ਼ਾਮ ਵੇਲੇ ਦਾ ਵਾਧੂ ਭਾਰ ਇਲਾਕੇ ਦੇ ਇੱਕੋ-ਇੱਕ ਟਰਾਂਸਫਾਰਮਰ 'ਤੇ ਸਮਰੱਥਾ ਤੋਂ ਵੱਧ ਬੋਝ ਪਾ ਰਿਹਾ ਹੈ।",
        ),
        best: true,
        why: t(
          "The cuts began right after the new houses were added, they come in the evening when use is highest, and they hit the whole area this one transformer feeds but not the neighbours.",
          "कटौती नए घर जुड़ने के ठीक बाद शुरू हुई, यह शाम को होती है जब खपत सबसे अधिक होती है, और यह उस पूरे क्षेत्र में होती है जिसे यह एक ट्रांसफार्मर बिजली देता है, पड़ोस में नहीं।",
          "ਕਟੌਤੀ ਨਵੇਂ ਘਰ ਜੁੜਨ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਸ਼ੁਰੂ ਹੋਈ, ਇਹ ਸ਼ਾਮ ਨੂੰ ਹੁੰਦੀ ਹੈ ਜਦੋਂ ਖਪਤ ਸਭ ਤੋਂ ਵੱਧ ਹੁੰਦੀ ਹੈ, ਅਤੇ ਇਹ ਉਸ ਪੂਰੇ ਇਲਾਕੇ ਵਿੱਚ ਹੁੰਦੀ ਹੈ ਜਿਸ ਨੂੰ ਇਹ ਇੱਕ ਟਰਾਂਸਫਾਰਮਰ ਬਿਜਲੀ ਦਿੰਦਾ ਹੈ, ਗੁਆਂਢ ਵਿੱਚ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The main line from the substation has a fault.",
          "बिजली उपकेंद्र से आने वाली मुख्य लाइन में खराबी है।",
          "ਬਿਜਲੀ ਉਪ-ਕੇਂਦਰ ਤੋਂ ਆਉਂਦੀ ਮੁੱਖ ਲਾਈਨ ਵਿੱਚ ਖ਼ਰਾਬੀ ਹੈ।",
        ),
        best: false,
        why: t(
          "Neighbouring areas on the same main line have steady supply, so the fault cannot be in that line.",
          "उसी मुख्य लाइन पर बसे पड़ोसी क्षेत्रों में बिजली ठीक रहती है, इसलिए खराबी उस लाइन में नहीं हो सकती।",
          "ਉਸੇ ਮੁੱਖ ਲਾਈਨ 'ਤੇ ਵਸੇ ਗੁਆਂਢੀ ਇਲਾਕਿਆਂ ਵਿੱਚ ਬਿਜਲੀ ਠੀਕ ਰਹਿੰਦੀ ਹੈ, ਇਸ ਲਈ ਖ਼ਰਾਬੀ ਉਸ ਲਾਈਨ ਵਿੱਚ ਨਹੀਂ ਹੋ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "The power company is cutting supply across the city every evening to save power.",
          "बिजली कंपनी बिजली बचाने के लिए हर शाम पूरे शहर में आपूर्ति काट रही है।",
          "ਬਿਜਲੀ ਕੰਪਨੀ ਬਿਜਲੀ ਬਚਾਉਣ ਲਈ ਹਰ ਸ਼ਾਮ ਪੂਰੇ ਸ਼ਹਿਰ ਦੀ ਬਿਜਲੀ ਕੱਟ ਰਹੀ ਹੈ।",
        ),
        best: false,
        why: t(
          "A city-wide evening cut would reach the neighbouring areas too, but they have steady supply.",
          "पूरे शहर में शाम की कटौती होती तो पड़ोसी क्षेत्रों में भी बिजली जाती, पर वहाँ बिजली ठीक रहती है।",
          "ਪੂਰੇ ਸ਼ਹਿਰ ਵਿੱਚ ਸ਼ਾਮ ਦੀ ਕਟੌਤੀ ਹੁੰਦੀ ਤਾਂ ਗੁਆਂਢੀ ਇਲਾਕਿਆਂ ਵਿੱਚ ਵੀ ਬਿਜਲੀ ਜਾਂਦੀ, ਪਰ ਉੱਥੇ ਬਿਜਲੀ ਠੀਕ ਰਹਿੰਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Faulty wiring in one house of the area is causing short circuits.",
          "क्षेत्र के एक घर की खराब तारों से शॉर्ट सर्किट हो रहा है।",
          "ਇਲਾਕੇ ਦੇ ਇੱਕ ਘਰ ਦੀਆਂ ਖ਼ਰਾਬ ਤਾਰਾਂ ਕਾਰਨ ਸ਼ਾਰਟ ਸਰਕਟ ਹੋ ਰਿਹਾ ਹੈ।",
        ),
        best: false,
        why: t(
          "A fault in one house is too small a cause; it would not cut power to every street of the area every evening.",
          "एक घर की खराबी बहुत छोटा कारण है; उससे हर शाम पूरे क्षेत्र की हर गली की बिजली नहीं जाती।",
          "ਇੱਕ ਘਰ ਦੀ ਖ਼ਰਾਬੀ ਬਹੁਤ ਛੋਟਾ ਕਾਰਨ ਹੈ; ਉਸ ਨਾਲ ਹਰ ਸ਼ਾਮ ਪੂਰੇ ਇਲਾਕੇ ਦੀ ਹਰ ਗਲੀ ਦੀ ਬਿਜਲੀ ਨਹੀਂ ਜਾਂਦੀ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP005-TRAIN-DELAYS",
    cp: "CAE-CP-005",
    difficulty: "HARD",
    observation: t(
      "For the past ten days, passenger trains between Ludhiana and Jalandhar have been reaching 40 to 60 minutes late.",
      "पिछले दस दिनों से लुधियाना और जालंधर के बीच यात्री गाड़ियाँ 40 से 60 मिनट देर से पहुँच रही हैं।",
      "ਪਿਛਲੇ ਦਸ ਦਿਨਾਂ ਤੋਂ ਲੁਧਿਆਣਾ ਅਤੇ ਜਲੰਧਰ ਵਿਚਕਾਰ ਸਵਾਰੀ ਗੱਡੀਆਂ 40 ਤੋਂ 60 ਮਿੰਟ ਦੇਰ ਨਾਲ ਪਹੁੰਚ ਰਹੀਆਂ ਹਨ।",
    ),
    facts: t(
      "Ten days ago, track renewal work began on a 12-kilometre stretch near Phagwara on this route, where trains must slow to 20 kilometres an hour. Trains on the Ludhiana–Ferozepur line, run by the same railway division with the same staff, are on time, and the weather has been clear throughout.",
      "दस दिन पहले इसी मार्ग पर फगवाड़ा के पास 12 किलोमीटर लंबे हिस्से में पटरी बदलने का काम शुरू हुआ, जहाँ गाड़ियों को 20 किलोमीटर प्रति घंटा की गति से चलना पड़ता है। उसी रेल मंडल और उन्हीं कर्मचारियों द्वारा चलाई जाने वाली लुधियाना–फ़िरोज़पुर लाइन की गाड़ियाँ समय पर हैं, और पूरे समय मौसम साफ़ रहा है।",
      "ਦਸ ਦਿਨ ਪਹਿਲਾਂ ਇਸੇ ਰਸਤੇ 'ਤੇ ਫਗਵਾੜਾ ਨੇੜੇ 12 ਕਿਲੋਮੀਟਰ ਲੰਮੇ ਹਿੱਸੇ ਵਿੱਚ ਪਟੜੀ ਬਦਲਣ ਦਾ ਕੰਮ ਸ਼ੁਰੂ ਹੋਇਆ, ਜਿੱਥੇ ਗੱਡੀਆਂ ਨੂੰ 20 ਕਿਲੋਮੀਟਰ ਪ੍ਰਤੀ ਘੰਟਾ ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ ਚੱਲਣਾ ਪੈਂਦਾ ਹੈ। ਉਸੇ ਰੇਲ ਮੰਡਲ ਅਤੇ ਉਸੇ ਅਮਲੇ ਵੱਲੋਂ ਚਲਾਈ ਜਾਂਦੀ ਲੁਧਿਆਣਾ–ਫ਼ਿਰੋਜ਼ਪੁਰ ਲਾਈਨ ਦੀਆਂ ਗੱਡੀਆਂ ਸਮੇਂ ਸਿਰ ਹਨ, ਅਤੇ ਸਾਰਾ ਸਮਾਂ ਮੌਸਮ ਸਾਫ਼ ਰਿਹਾ ਹੈ।",
    ),
    options: [
      {
        text: t(
          "The speed limit at the track work site is slowing every train on the route.",
          "पटरी के काम वाली जगह पर लगी गति-सीमा इस मार्ग की हर गाड़ी को धीमा कर रही है।",
          "ਪਟੜੀ ਦੇ ਕੰਮ ਵਾਲੀ ਥਾਂ 'ਤੇ ਲੱਗੀ ਰਫ਼ਤਾਰ ਦੀ ਹੱਦ ਇਸ ਰਸਤੇ ਦੀ ਹਰ ਗੱਡੀ ਨੂੰ ਹੌਲੀ ਕਰ ਰਹੀ ਹੈ।",
        ),
        best: true,
        why: t(
          "The delays started when the work started, they are on the route that passes the work site, and trains elsewhere in the same division with the same staff are on time.",
          "देरी उसी दिन से है जिस दिन काम शुरू हुआ, यह उसी मार्ग पर है जो काम वाली जगह से गुज़रता है, और उसी मंडल व उन्हीं कर्मचारियों वाली दूसरी गाड़ियाँ समय पर हैं।",
          "ਦੇਰੀ ਉਸੇ ਦਿਨ ਤੋਂ ਹੈ ਜਿਸ ਦਿਨ ਕੰਮ ਸ਼ੁਰੂ ਹੋਇਆ, ਇਹ ਉਸੇ ਰਸਤੇ 'ਤੇ ਹੈ ਜੋ ਕੰਮ ਵਾਲੀ ਥਾਂ ਤੋਂ ਲੰਘਦਾ ਹੈ, ਅਤੇ ਉਸੇ ਮੰਡਲ ਤੇ ਉਸੇ ਅਮਲੇ ਵਾਲੀਆਂ ਹੋਰ ਗੱਡੀਆਂ ਸਮੇਂ ਸਿਰ ਹਨ।",
        ),
      },
      {
        text: t(
          "Dense fog is forcing drivers to run slowly on the route.",
          "घने कोहरे के कारण चालकों को इस मार्ग पर धीरे चलना पड़ रहा है।",
          "ਸੰਘਣੀ ਧੁੰਦ ਕਾਰਨ ਚਾਲਕਾਂ ਨੂੰ ਇਸ ਰਸਤੇ 'ਤੇ ਹੌਲੀ ਚੱਲਣਾ ਪੈ ਰਿਹਾ ਹੈ।",
        ),
        best: false,
        why: t(
          "The weather has been clear throughout these ten days, so there was no fog to slow the trains.",
          "इन दस दिनों में मौसम पूरे समय साफ़ रहा, इसलिए गाड़ियों को धीमा करने वाला कोहरा था ही नहीं।",
          "ਇਨ੍ਹਾਂ ਦਸ ਦਿਨਾਂ ਵਿੱਚ ਮੌਸਮ ਸਾਰਾ ਸਮਾਂ ਸਾਫ਼ ਰਿਹਾ, ਇਸ ਲਈ ਗੱਡੀਆਂ ਨੂੰ ਹੌਲੀ ਕਰਨ ਵਾਲੀ ਧੁੰਦ ਸੀ ਹੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "A shortage of staff in the railway division is holding trains at stations.",
          "रेल मंडल में कर्मचारियों की कमी के कारण गाड़ियाँ स्टेशनों पर रुकी रह जाती हैं।",
          "ਰੇਲ ਮੰਡਲ ਵਿੱਚ ਅਮਲੇ ਦੀ ਘਾਟ ਕਾਰਨ ਗੱਡੀਆਂ ਸਟੇਸ਼ਨਾਂ 'ਤੇ ਰੁਕੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ।",
        ),
        best: false,
        why: t(
          "The Ludhiana–Ferozepur trains run with the same division and the same staff and are on time, so staff shortage is not the reason.",
          "लुधियाना–फ़िरोज़पुर की गाड़ियाँ उसी मंडल और उन्हीं कर्मचारियों से चलती हैं और समय पर हैं, इसलिए कर्मचारियों की कमी कारण नहीं है।",
          "ਲੁਧਿਆਣਾ–ਫ਼ਿਰੋਜ਼ਪੁਰ ਦੀਆਂ ਗੱਡੀਆਂ ਉਸੇ ਮੰਡਲ ਅਤੇ ਉਸੇ ਅਮਲੇ ਨਾਲ ਚੱਲਦੀਆਂ ਹਨ ਅਤੇ ਸਮੇਂ ਸਿਰ ਹਨ, ਇਸ ਲਈ ਅਮਲੇ ਦੀ ਘਾਟ ਕਾਰਨ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "A signal failure at Ludhiana station held up trains one morning.",
          "एक सुबह लुधियाना स्टेशन पर सिग्नल खराब होने से गाड़ियाँ रुकी रहीं।",
          "ਇੱਕ ਸਵੇਰ ਲੁਧਿਆਣਾ ਸਟੇਸ਼ਨ 'ਤੇ ਸਿਗਨਲ ਖ਼ਰਾਬ ਹੋਣ ਕਾਰਨ ਗੱਡੀਆਂ ਰੁਕੀਆਂ ਰਹੀਆਂ।",
        ),
        best: false,
        why: t(
          "One morning's failure is too short-lived to explain delays every day for ten days.",
          "एक सुबह की खराबी से दस दिनों तक रोज़ होने वाली देरी की व्याख्या नहीं हो सकती।",
          "ਇੱਕ ਸਵੇਰ ਦੀ ਖ਼ਰਾਬੀ ਨਾਲ ਦਸ ਦਿਨਾਂ ਤੱਕ ਰੋਜ਼ ਹੋਣ ਵਾਲੀ ਦੇਰੀ ਦੀ ਵਿਆਖਿਆ ਨਹੀਂ ਹੋ ਸਕਦੀ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP005-HIGHWAY-DIVIDER-CUT",
    cp: "CAE-CP-005",
    difficulty: "HARD",
    observation: t(
      "Since March, 14 accidents have taken place on a 2-kilometre stretch of the national highway near Rajpura, against two in the same months last year.",
      "मार्च से राजपुरा के पास राष्ट्रीय राजमार्ग के 2 किलोमीटर लंबे हिस्से पर 14 दुर्घटनाएँ हो चुकी हैं, जबकि पिछले वर्ष इन्हीं महीनों में दो हुई थीं।",
      "ਮਾਰਚ ਤੋਂ ਰਾਜਪੁਰਾ ਨੇੜੇ ਕੌਮੀ ਮਾਰਗ ਦੇ 2 ਕਿਲੋਮੀਟਰ ਲੰਮੇ ਹਿੱਸੇ 'ਤੇ 14 ਹਾਦਸੇ ਹੋ ਚੁੱਕੇ ਹਨ, ਜਦਕਿ ਪਿਛਲੇ ਸਾਲ ਇਨ੍ਹਾਂ ਹੀ ਮਹੀਨਿਆਂ ਵਿੱਚ ਦੋ ਹੋਏ ਸਨ।",
    ),
    facts: t(
      "In February, a new gap was cut in the road divider on this stretch for vehicles from a new housing colony, and 11 of the 14 accidents took place at that gap. The road was relaid in January, the number of vehicles using it is the same as last year, and most of the accidents happened in daylight.",
      "फ़रवरी में एक नई आवासीय बस्ती के वाहनों के लिए इस हिस्से पर सड़क के बीच की विभाजक पट्टी में एक नया खुला रास्ता बनाया गया, और 14 में से 11 दुर्घटनाएँ उसी रास्ते पर हुईं। जनवरी में सड़क नई बनाई गई थी, उस पर चलने वाले वाहनों की संख्या पिछले वर्ष जितनी ही है, और अधिकतर दुर्घटनाएँ दिन के उजाले में हुईं।",
      "ਫ਼ਰਵਰੀ ਵਿੱਚ ਇੱਕ ਨਵੀਂ ਰਿਹਾਇਸ਼ੀ ਬਸਤੀ ਦੇ ਵਾਹਨਾਂ ਲਈ ਇਸ ਹਿੱਸੇ 'ਤੇ ਸੜਕ ਦੀ ਵਿਚਕਾਰਲੀ ਵੰਡ-ਪੱਟੀ ਵਿੱਚ ਇੱਕ ਨਵਾਂ ਲਾਂਘਾ ਬਣਾਇਆ ਗਿਆ, ਅਤੇ 14 ਵਿੱਚੋਂ 11 ਹਾਦਸੇ ਉਸੇ ਲਾਂਘੇ 'ਤੇ ਹੋਏ। ਜਨਵਰੀ ਵਿੱਚ ਸੜਕ ਨਵੀਂ ਬਣਾਈ ਗਈ ਸੀ, ਉਸ 'ਤੇ ਚੱਲਣ ਵਾਲੇ ਵਾਹਨਾਂ ਦੀ ਗਿਣਤੀ ਪਿਛਲੇ ਸਾਲ ਜਿੰਨੀ ਹੀ ਹੈ, ਅਤੇ ਜ਼ਿਆਦਾਤਰ ਹਾਦਸੇ ਦਿਨ ਦੇ ਚਾਨਣ ਵਿੱਚ ਹੋਏ।",
    ),
    options: [
      {
        text: t(
          "Vehicles crossing through the new gap in the divider are being hit by fast-moving traffic.",
          "विभाजक पट्टी के नए खुले रास्ते से सड़क पार करने वाले वाहन तेज़ रफ़्तार यातायात की चपेट में आ रहे हैं।",
          "ਵੰਡ-ਪੱਟੀ ਦੇ ਨਵੇਂ ਲਾਂਘੇ ਰਾਹੀਂ ਸੜਕ ਪਾਰ ਕਰਨ ਵਾਲੇ ਵਾਹਨ ਤੇਜ਼ ਰਫ਼ਤਾਰ ਆਵਾਜਾਈ ਦੀ ਲਪੇਟ ਵਿੱਚ ਆ ਰਹੇ ਹਨ।",
        ),
        best: true,
        why: t(
          "The rise began just after the gap was made in February, and 11 of the 14 accidents happened right at that gap.",
          "दुर्घटनाएँ फ़रवरी में यह रास्ता बनने के ठीक बाद बढ़ीं, और 14 में से 11 दुर्घटनाएँ ठीक उसी रास्ते पर हुईं।",
          "ਹਾਦਸੇ ਫ਼ਰਵਰੀ ਵਿੱਚ ਇਹ ਲਾਂਘਾ ਬਣਨ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਵਧੇ, ਅਤੇ 14 ਵਿੱਚੋਂ 11 ਹਾਦਸੇ ਠੀਕ ਉਸੇ ਲਾਂਘੇ 'ਤੇ ਹੋਏ।",
        ),
      },
      {
        text: t(
          "Potholes on the road are making drivers lose control.",
          "सड़क के गड्ढों के कारण चालकों का वाहन पर नियंत्रण छूट रहा है।",
          "ਸੜਕ ਦੇ ਟੋਇਆਂ ਕਾਰਨ ਚਾਲਕਾਂ ਦਾ ਵਾਹਨ ਤੋਂ ਕਾਬੂ ਛੁੱਟ ਰਿਹਾ ਹੈ।",
        ),
        best: false,
        why: t(
          "The road was relaid in January, just before the accidents rose, so potholes are not a likely reason.",
          "सड़क जनवरी में, यानी दुर्घटनाएँ बढ़ने से ठीक पहले, नई बनाई गई थी, इसलिए गड्ढे होने की संभावना नहीं है।",
          "ਸੜਕ ਜਨਵਰੀ ਵਿੱਚ, ਭਾਵ ਹਾਦਸੇ ਵਧਣ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ, ਨਵੀਂ ਬਣਾਈ ਗਈ ਸੀ, ਇਸ ਲਈ ਟੋਏ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Many more trucks have started using the highway this year.",
          "इस वर्ष बहुत अधिक ट्रक इस राजमार्ग पर चलने लगे हैं।",
          "ਇਸ ਸਾਲ ਬਹੁਤ ਜ਼ਿਆਦਾ ਟਰੱਕ ਇਸ ਮਾਰਗ 'ਤੇ ਚੱਲਣ ਲੱਗੇ ਹਨ।",
        ),
        best: false,
        why: t(
          "The number of vehicles on the road is the same as last year, so heavier traffic cannot explain the rise.",
          "सड़क पर वाहनों की संख्या पिछले वर्ष जितनी ही है, इसलिए यातायात बढ़ने से इस वृद्धि की व्याख्या नहीं होती।",
          "ਸੜਕ 'ਤੇ ਵਾਹਨਾਂ ਦੀ ਗਿਣਤੀ ਪਿਛਲੇ ਸਾਲ ਜਿੰਨੀ ਹੀ ਹੈ, ਇਸ ਲਈ ਆਵਾਜਾਈ ਵਧਣ ਨਾਲ ਇਸ ਵਾਧੇ ਦੀ ਵਿਆਖਿਆ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Broken street lights leave the stretch dark at night.",
          "सड़क की बत्तियाँ टूटी होने से रात में यह हिस्सा अँधेरे में रहता है।",
          "ਸੜਕ ਦੀਆਂ ਬੱਤੀਆਂ ਟੁੱਟੀਆਂ ਹੋਣ ਕਾਰਨ ਰਾਤ ਨੂੰ ਇਹ ਹਿੱਸਾ ਹਨੇਰੇ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ।",
        ),
        best: false,
        why: t(
          "Most of the accidents happened in daylight, when street lights make no difference.",
          "अधिकतर दुर्घटनाएँ दिन के उजाले में हुईं, जब सड़क की बत्तियों से कोई अंतर नहीं पड़ता।",
          "ਜ਼ਿਆਦਾਤਰ ਹਾਦਸੇ ਦਿਨ ਦੇ ਚਾਨਣ ਵਿੱਚ ਹੋਏ, ਜਦੋਂ ਸੜਕ ਦੀਆਂ ਬੱਤੀਆਂ ਨਾਲ ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ ਪੈਂਦਾ।",
        ),
      },
    ],
  },
  {
    id: "CAE2-CP005-SCHOOL-ATTENDANCE",
    cp: "CAE-CP-005",
    difficulty: "HARD",
    observation: t(
      "In September, average daily attendance at the government senior secondary school in Rampura fell from 90 per cent to 62 per cent.",
      "सितंबर में रामपुरा के राजकीय वरिष्ठ माध्यमिक विद्यालय में औसत दैनिक उपस्थिति 90 प्रतिशत से घटकर 62 प्रतिशत रह गई।",
      "ਸਤੰਬਰ ਵਿੱਚ ਰਾਮਪੁਰਾ ਦੇ ਸਰਕਾਰੀ ਸੀਨੀਅਰ ਸੈਕੰਡਰੀ ਸਕੂਲ ਵਿੱਚ ਔਸਤ ਰੋਜ਼ਾਨਾ ਹਾਜ਼ਰੀ 90 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਘਟ ਕੇ 62 ਪ੍ਰਤੀਸ਼ਤ ਰਹਿ ਗਈ।",
    ),
    facts: t(
      "Most of the absent students come from Dhani Kalan, a hamlet across the river whose low bridge has been under water since the first week of September. Students from the three other villages served by the school are coming as usual, and the local health centre has seen no rise in fever cases.",
      "अनुपस्थित विद्यार्थियों में से अधिकतर नदी पार की बस्ती ढाणी कलां के हैं, जिसका नीचा पुल सितंबर के पहले सप्ताह से पानी में डूबा है। विद्यालय में पढ़ने वाले बाकी तीन गाँवों के विद्यार्थी हमेशा की तरह आ रहे हैं, और स्थानीय स्वास्थ्य केंद्र में बुखार के मामले नहीं बढ़े हैं।",
      "ਗ਼ੈਰਹਾਜ਼ਰ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ ਬਹੁਤੇ ਦਰਿਆ ਪਾਰ ਦੀ ਬਸਤੀ ਢਾਣੀ ਕਲਾਂ ਦੇ ਹਨ, ਜਿਸ ਦਾ ਨੀਵਾਂ ਪੁਲ ਸਤੰਬਰ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ ਤੋਂ ਪਾਣੀ ਵਿੱਚ ਡੁੱਬਿਆ ਹੋਇਆ ਹੈ। ਸਕੂਲ ਵਿੱਚ ਪੜ੍ਹਨ ਵਾਲੇ ਬਾਕੀ ਤਿੰਨ ਪਿੰਡਾਂ ਦੇ ਵਿਦਿਆਰਥੀ ਪਹਿਲਾਂ ਵਾਂਗ ਆ ਰਹੇ ਹਨ, ਅਤੇ ਸਥਾਨਕ ਸਿਹਤ ਕੇਂਦਰ ਵਿੱਚ ਬੁਖ਼ਾਰ ਦੇ ਮਾਮਲੇ ਨਹੀਂ ਵਧੇ।",
    ),
    options: [
      {
        text: t(
          "Children from Dhani Kalan cannot reach the school because their bridge is under water.",
          "ढाणी कलां के बच्चे विद्यालय नहीं पहुँच पा रहे, क्योंकि उनका पुल पानी में डूबा है।",
          "ਢਾਣੀ ਕਲਾਂ ਦੇ ਬੱਚੇ ਸਕੂਲ ਨਹੀਂ ਪਹੁੰਚ ਸਕ ਰਹੇ, ਕਿਉਂਕਿ ਉਨ੍ਹਾਂ ਦਾ ਪੁਲ ਪਾਣੀ ਵਿੱਚ ਡੁੱਬਿਆ ਹੋਇਆ ਹੈ।",
        ),
        best: true,
        why: t(
          "The fall began when the bridge went under water, most absentees are from the hamlet beyond it, and children from the other villages are coming as usual.",
          "उपस्थिति तभी घटी जब पुल डूबा, अधिकतर अनुपस्थित बच्चे उसी पार वाली बस्ती के हैं, और दूसरे गाँवों के बच्चे पहले की तरह आ रहे हैं।",
          "ਹਾਜ਼ਰੀ ਉਦੋਂ ਹੀ ਘਟੀ ਜਦੋਂ ਪੁਲ ਡੁੱਬਿਆ, ਬਹੁਤੇ ਗ਼ੈਰਹਾਜ਼ਰ ਬੱਚੇ ਉਸੇ ਪਾਰ ਵਾਲੀ ਬਸਤੀ ਦੇ ਹਨ, ਅਤੇ ਹੋਰ ਪਿੰਡਾਂ ਦੇ ਬੱਚੇ ਪਹਿਲਾਂ ਵਾਂਗ ਆ ਰਹੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "An outbreak of fever has kept many children at home.",
          "बुखार फैलने से बहुत से बच्चे घर पर रह गए हैं।",
          "ਬੁਖ਼ਾਰ ਫੈਲਣ ਕਾਰਨ ਬਹੁਤ ਸਾਰੇ ਬੱਚੇ ਘਰ ਰਹਿ ਗਏ ਹਨ।",
        ),
        best: false,
        why: t(
          "The local health centre has seen no rise in fever cases, so there is no sign of an outbreak.",
          "स्थानीय स्वास्थ्य केंद्र में बुखार के मामले नहीं बढ़े, इसलिए बुखार फैलने का कोई संकेत नहीं है।",
          "ਸਥਾਨਕ ਸਿਹਤ ਕੇਂਦਰ ਵਿੱਚ ਬੁਖ਼ਾਰ ਦੇ ਮਾਮਲੇ ਨਹੀਂ ਵਧੇ, ਇਸ ਲਈ ਬੁਖ਼ਾਰ ਫੈਲਣ ਦਾ ਕੋਈ ਸੰਕੇਤ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "New school timings from September do not suit most students.",
          "सितंबर से विद्यालय का नया समय अधिकतर विद्यार्थियों के अनुकूल नहीं है।",
          "ਸਤੰਬਰ ਤੋਂ ਸਕੂਲ ਦਾ ਨਵਾਂ ਸਮਾਂ ਬਹੁਤੇ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਅਨੁਕੂਲ ਨਹੀਂ ਹੈ।",
        ),
        best: false,
        why: t(
          "New timings would keep away children from every village, but those from the other three villages are coming as usual.",
          "नया समय होता तो हर गाँव के बच्चे कम आते, पर बाकी तीन गाँवों के बच्चे पहले की तरह आ रहे हैं।",
          "ਨਵਾਂ ਸਮਾਂ ਹੁੰਦਾ ਤਾਂ ਹਰ ਪਿੰਡ ਦੇ ਬੱਚੇ ਘੱਟ ਆਉਂਦੇ, ਪਰ ਬਾਕੀ ਤਿੰਨ ਪਿੰਡਾਂ ਦੇ ਬੱਚੇ ਪਹਿਲਾਂ ਵਾਂਗ ਆ ਰਹੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "A wedding in Dhani Kalan kept some of its children away for two days.",
          "ढाणी कलां में एक विवाह के कारण वहाँ के कुछ बच्चे दो दिन विद्यालय नहीं आए।",
          "ਢਾਣੀ ਕਲਾਂ ਵਿੱਚ ਇੱਕ ਵਿਆਹ ਕਾਰਨ ਉੱਥੋਂ ਦੇ ਕੁਝ ਬੱਚੇ ਦੋ ਦਿਨ ਸਕੂਲ ਨਹੀਂ ਆਏ।",
        ),
        best: false,
        why: t(
          "Two days' absence of some children is too small to pull the average for the whole month down so far.",
          "कुछ बच्चों की दो दिन की अनुपस्थिति से पूरे महीने का औसत इतना नीचे नहीं आ सकता।",
          "ਕੁਝ ਬੱਚਿਆਂ ਦੀ ਦੋ ਦਿਨਾਂ ਦੀ ਗ਼ੈਰਹਾਜ਼ਰੀ ਨਾਲ ਪੂਰੇ ਮਹੀਨੇ ਦੀ ਔਸਤ ਇੰਨੀ ਹੇਠਾਂ ਨਹੀਂ ਆ ਸਕਦੀ।",
        ),
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* CAE-CP-006 / 008 / 009: causal chains                              */
/* ------------------------------------------------------------------ */

export const CAE_V2_CHAINS: readonly CaeV2Chain[] = [
  /* CAE-CP-006: immediate vs remote cause */
  {
    id: "CAE2-CP006-HILL-ROAD-LANDSLIDE",
    cp: "CAE-CP-006",
    difficulty: "EASY",
    steps: [
      t(
        "A landslide blocked the only road to a hill town in Chamba district.",
        "चंबा ज़िले के एक पहाड़ी कस्बे की एकमात्र सड़क भूस्खलन से बंद हो गई।",
        "ਚੰਬਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਇੱਕ ਪਹਾੜੀ ਕਸਬੇ ਦੀ ਇੱਕੋ-ਇੱਕ ਸੜਕ ਢਿੱਗਾਂ ਡਿੱਗਣ ਨਾਲ ਬੰਦ ਹੋ ਗਈ।",
      ),
      t(
        "Trucks carrying food grains could not reach the town for a week.",
        "अनाज ले जाने वाले ट्रक एक सप्ताह तक कस्बे तक नहीं पहुँच सके।",
        "ਅਨਾਜ ਲਿਜਾਣ ਵਾਲੇ ਟਰੱਕ ਇੱਕ ਹਫ਼ਤੇ ਤੱਕ ਕਸਬੇ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚ ਸਕੇ।",
      ),
      t(
        "Shops in the town ran short of flour and rice.",
        "कस्बे की दुकानों में आटे और चावल की कमी हो गई।",
        "ਕਸਬੇ ਦੀਆਂ ਦੁਕਾਨਾਂ ਵਿੱਚ ਆਟੇ ਅਤੇ ਚੌਲਾਂ ਦੀ ਘਾਟ ਹੋ ਗਈ।",
      ),
      t(
        "The price of flour and rice in the town went up.",
        "कस्बे में आटे और चावल के दाम बढ़ गए।",
        "ਕਸਬੇ ਵਿੱਚ ਆਟੇ ਅਤੇ ਚੌਲਾਂ ਦੇ ਭਾਅ ਵਧ ਗਏ।",
      ),
    ],
    offPath: [
      t(
        "The town council repaired the street lights in the main bazaar.",
        "नगर परिषद ने मुख्य बाज़ार की सड़क-बत्तियों की मरम्मत करवाई।",
        "ਨਗਰ ਕੌਂਸਲ ਨੇ ਮੁੱਖ ਬਾਜ਼ਾਰ ਦੀਆਂ ਸੜਕ-ਬੱਤੀਆਂ ਦੀ ਮੁਰੰਮਤ ਕਰਵਾਈ।",
      ),
      t(
        "Apple growers near the town began picking their fruit.",
        "कस्बे के पास के सेब उत्पादकों ने फल तोड़ना शुरू किया।",
        "ਕਸਬੇ ਨੇੜਲੇ ਸੇਬ ਉਤਪਾਦਕਾਂ ਨੇ ਫਲ ਤੋੜਨਾ ਸ਼ੁਰੂ ਕੀਤਾ।",
      ),
    ],
  },
  {
    id: "CAE2-CP006-VILLAGE-POND-OVERFLOW",
    cp: "CAE-CP-006",
    difficulty: "EASY",
    steps: [
      t(
        "The village pond overflowed after three days of heavy rain.",
        "तीन दिन की भारी वर्षा के बाद गाँव का तालाब उफन गया।",
        "ਤਿੰਨ ਦਿਨਾਂ ਦੇ ਭਾਰੀ ਮੀਂਹ ਤੋਂ ਬਾਅਦ ਪਿੰਡ ਦਾ ਛੱਪੜ ਉੱਛਲ ਗਿਆ।",
      ),
      t(
        "Pond water flowed into the low-lying lanes of the village.",
        "तालाब का पानी गाँव की निचली गलियों में बहने लगा।",
        "ਛੱਪੜ ਦਾ ਪਾਣੀ ਪਿੰਡ ਦੀਆਂ ਨੀਵੀਆਂ ਗਲੀਆਂ ਵਿੱਚ ਵਗਣ ਲੱਗਾ।",
      ),
      t(
        "Water entered the houses in those lanes.",
        "उन गलियों के घरों में पानी घुस गया।",
        "ਉਨ੍ਹਾਂ ਗਲੀਆਂ ਦੇ ਘਰਾਂ ਵਿੱਚ ਪਾਣੀ ਵੜ ਗਿਆ।",
      ),
      t(
        "Families from those houses spent the night in the panchayat building.",
        "उन घरों के परिवारों ने रात पंचायत भवन में बिताई।",
        "ਉਨ੍ਹਾਂ ਘਰਾਂ ਦੇ ਪਰਿਵਾਰਾਂ ਨੇ ਰਾਤ ਪੰਚਾਇਤ ਘਰ ਵਿੱਚ ਕੱਟੀ।",
      ),
    ],
    offPath: [
      t(
        "The panchayat had planted neem trees around the pond last year.",
        "पंचायत ने पिछले वर्ष तालाब के चारों ओर नीम के पेड़ लगाए थे।",
        "ਪੰਚਾਇਤ ਨੇ ਪਿਛਲੇ ਸਾਲ ਛੱਪੜ ਦੇ ਦੁਆਲੇ ਨਿੰਮ ਦੇ ਰੁੱਖ ਲਾਏ ਸਨ।",
      ),
      t(
        "Paddy in the higher fields of the village grew well.",
        "गाँव के ऊँचे खेतों में धान की फ़सल अच्छी हुई।",
        "ਪਿੰਡ ਦੇ ਉੱਚੇ ਖੇਤਾਂ ਵਿੱਚ ਝੋਨੇ ਦੀ ਫ਼ਸਲ ਚੰਗੀ ਹੋਈ।",
      ),
    ],
  },
  {
    id: "CAE2-CP006-CATTLE-DISEASE-MILK",
    cp: "CAE-CP-006",
    difficulty: "MEDIUM",
    steps: [
      t(
        "A contagious disease spread among cattle in the villages around Karnal.",
        "करनाल के आसपास के गाँवों में पशुओं के बीच एक छूत का रोग फैल गया।",
        "ਕਰਨਾਲ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਪਿੰਡਾਂ ਵਿੱਚ ਪਸ਼ੂਆਂ ਵਿੱਚ ਇੱਕ ਛੂਤ ਦਾ ਰੋਗ ਫੈਲ ਗਿਆ।",
      ),
      t(
        "Many cows fell ill and gave much less milk.",
        "बहुत सी गायें बीमार पड़ गईं और बहुत कम दूध देने लगीं।",
        "ਬਹੁਤ ਸਾਰੀਆਂ ਗਾਵਾਂ ਬਿਮਾਰ ਹੋ ਗਈਆਂ ਅਤੇ ਬਹੁਤ ਘੱਟ ਦੁੱਧ ਦੇਣ ਲੱਗੀਆਂ।",
      ),
      t(
        "The village dairy cooperatives collected far less milk than usual.",
        "गाँवों की दुग्ध सहकारी समितियों में सामान्य से बहुत कम दूध इकट्ठा हुआ।",
        "ਪਿੰਡਾਂ ਦੀਆਂ ਦੁੱਧ ਸਹਿਕਾਰੀ ਸਭਾਵਾਂ ਵਿੱਚ ਆਮ ਨਾਲੋਂ ਬਹੁਤ ਘੱਟ ਦੁੱਧ ਇਕੱਠਾ ਹੋਇਆ।",
      ),
      t(
        "The district milk plant could not meet the orders from city shops.",
        "ज़िले का दुग्ध संयंत्र शहर की दुकानों की माँग पूरी नहीं कर सका।",
        "ਜ਼ਿਲ੍ਹੇ ਦਾ ਦੁੱਧ ਕਾਰਖਾਨਾ ਸ਼ਹਿਰ ਦੀਆਂ ਦੁਕਾਨਾਂ ਦੀ ਮੰਗ ਪੂਰੀ ਨਹੀਂ ਕਰ ਸਕਿਆ।",
      ),
      t(
        "Packets of milk ran short in Karnal city shops.",
        "करनाल शहर की दुकानों में दूध के पैकेटों की कमी हो गई।",
        "ਕਰਨਾਲ ਸ਼ਹਿਰ ਦੀਆਂ ਦੁਕਾਨਾਂ ਵਿੱਚ ਦੁੱਧ ਦੇ ਪੈਕਟਾਂ ਦੀ ਘਾਟ ਹੋ ਗਈ।",
      ),
    ],
    offPath: [
      t(
        "Farmers around Karnal sowed their wheat in November.",
        "करनाल के आसपास के किसानों ने नवंबर में गेहूँ की बुवाई की।",
        "ਕਰਨਾਲ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਕਿਸਾਨਾਂ ਨੇ ਨਵੰਬਰ ਵਿੱਚ ਕਣਕ ਦੀ ਬਿਜਾਈ ਕੀਤੀ।",
      ),
      t(
        "The district held its annual cattle fair last spring.",
        "ज़िले में पिछले वसंत में वार्षिक पशु मेला लगा था।",
        "ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਪਿਛਲੀ ਬਸੰਤ ਵਿੱਚ ਸਾਲਾਨਾ ਪਸ਼ੂ ਮੇਲਾ ਲੱਗਾ ਸੀ।",
      ),
    ],
  },
  {
    id: "CAE2-CP006-SUGAR-MILL-CLOSURE",
    cp: "CAE-CP-006",
    difficulty: "MEDIUM",
    steps: [
      t(
        "The only sugar mill in the district shut down after heavy losses.",
        "भारी घाटे के बाद ज़िले की एकमात्र चीनी मिल बंद हो गई।",
        "ਭਾਰੀ ਘਾਟੇ ਤੋਂ ਬਾਅਦ ਜ਼ਿਲ੍ਹੇ ਦੀ ਇੱਕੋ-ਇੱਕ ਖੰਡ ਮਿੱਲ ਬੰਦ ਹੋ ਗਈ।",
      ),
      t(
        "Sugarcane farmers had no nearby mill to sell their crop to.",
        "गन्ना किसानों के पास अपनी फ़सल बेचने के लिए पास में कोई मिल नहीं रही।",
        "ਗੰਨਾ ਕਿਸਾਨਾਂ ਕੋਲ ਆਪਣੀ ਫ਼ਸਲ ਵੇਚਣ ਲਈ ਨੇੜੇ ਕੋਈ ਮਿੱਲ ਨਾ ਰਹੀ।",
      ),
      t(
        "Farmers had to sell their cane to a distant mill at a lower price.",
        "किसानों को अपना गन्ना दूर की एक मिल को कम दाम पर बेचना पड़ा।",
        "ਕਿਸਾਨਾਂ ਨੂੰ ਆਪਣਾ ਗੰਨਾ ਦੂਰ ਦੀ ਇੱਕ ਮਿੱਲ ਨੂੰ ਘੱਟ ਭਾਅ 'ਤੇ ਵੇਚਣਾ ਪਿਆ।",
      ),
      t(
        "Farmers' earnings from cane fell sharply that year.",
        "उस वर्ष गन्ने से किसानों की कमाई बहुत घट गई।",
        "ਉਸ ਸਾਲ ਗੰਨੇ ਤੋਂ ਕਿਸਾਨਾਂ ਦੀ ਕਮਾਈ ਬਹੁਤ ਘਟ ਗਈ।",
      ),
      t(
        "Many farmers could not repay their crop loans on time.",
        "बहुत से किसान अपने फ़सली ऋण समय पर नहीं चुका सके।",
        "ਬਹੁਤ ਸਾਰੇ ਕਿਸਾਨ ਆਪਣੇ ਫ਼ਸਲੀ ਕਰਜ਼ੇ ਸਮੇਂ ਸਿਰ ਨਹੀਂ ਮੋੜ ਸਕੇ।",
      ),
    ],
    offPath: [
      t(
        "A bank opened a new branch in the district town.",
        "एक बैंक ने ज़िला मुख्यालय में नई शाखा खोली।",
        "ਇੱਕ ਬੈਂਕ ਨੇ ਜ਼ਿਲ੍ਹਾ ਸਦਰ ਮੁਕਾਮ ਵਿੱਚ ਨਵੀਂ ਸ਼ਾਖਾ ਖੋਲ੍ਹੀ।",
      ),
      t(
        "Farmers in the next district harvested a good wheat crop.",
        "पड़ोसी ज़िले के किसानों ने गेहूँ की अच्छी फ़सल काटी।",
        "ਗੁਆਂਢੀ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸਾਨਾਂ ਨੇ ਕਣਕ ਦੀ ਚੰਗੀ ਫ਼ਸਲ ਵੱਢੀ।",
      ),
    ],
  },
  {
    id: "CAE2-CP006-DRAINS-DENGUE",
    cp: "CAE-CP-006",
    difficulty: "HARD",
    steps: [
      t(
        "The municipal corporation did not clean the city's storm drains before the monsoon.",
        "नगर निगम ने मानसून से पहले शहर के बरसाती नालों की सफ़ाई नहीं कराई।",
        "ਨਗਰ ਨਿਗਮ ਨੇ ਮੌਨਸੂਨ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ਹਿਰ ਦੇ ਬਰਸਾਤੀ ਨਾਲਿਆਂ ਦੀ ਸਫ਼ਾਈ ਨਹੀਂ ਕਰਵਾਈ।",
      ),
      t(
        "Silt and plastic stayed in the drains and choked them.",
        "गाद और प्लास्टिक नालों में पड़े रहे और उन्होंने नालों को जाम कर दिया।",
        "ਗਾਰ ਅਤੇ ਪਲਾਸਟਿਕ ਨਾਲਿਆਂ ਵਿੱਚ ਪਏ ਰਹੇ ਅਤੇ ਉਨ੍ਹਾਂ ਨੇ ਨਾਲੇ ਬੰਦ ਕਰ ਦਿੱਤੇ।",
      ),
      t(
        "Rainwater could not flow out, and low-lying colonies were flooded.",
        "वर्षा का पानी बाहर नहीं निकल सका और निचली बस्तियों में पानी भर गया।",
        "ਮੀਂਹ ਦਾ ਪਾਣੀ ਬਾਹਰ ਨਹੀਂ ਨਿਕਲ ਸਕਿਆ ਅਤੇ ਨੀਵੀਆਂ ਬਸਤੀਆਂ ਵਿੱਚ ਪਾਣੀ ਭਰ ਗਿਆ।",
      ),
      t(
        "Water stood in these colonies for more than a week.",
        "इन बस्तियों में एक सप्ताह से अधिक समय तक पानी खड़ा रहा।",
        "ਇਨ੍ਹਾਂ ਬਸਤੀਆਂ ਵਿੱਚ ਇੱਕ ਹਫ਼ਤੇ ਤੋਂ ਵੱਧ ਸਮੇਂ ਤੱਕ ਪਾਣੀ ਖੜ੍ਹਾ ਰਿਹਾ।",
      ),
      t(
        "Mosquitoes bred in the stagnant water and dengue cases rose.",
        "रुके हुए पानी में मच्छर पनपे और डेंगू के मामले बढ़ गए।",
        "ਖੜ੍ਹੇ ਪਾਣੀ ਵਿੱਚ ਮੱਛਰ ਪਲੇ ਅਤੇ ਡੇਂਗੂ ਦੇ ਮਾਮਲੇ ਵਧ ਗਏ।",
      ),
    ],
    offPath: [
      t(
        "The corporation bought new garbage vans in August.",
        "निगम ने अगस्त में कूड़ा उठाने वाली नई गाड़ियाँ खरीदीं।",
        "ਨਿਗਮ ਨੇ ਅਗਸਤ ਵਿੱਚ ਕੂੜਾ ਚੁੱਕਣ ਵਾਲੀਆਂ ਨਵੀਆਂ ਗੱਡੀਆਂ ਖ਼ਰੀਦੀਆਂ।",
      ),
      t(
        "The city's main hospital opened a new children's ward.",
        "शहर के मुख्य अस्पताल में बच्चों का एक नया वार्ड खुला।",
        "ਸ਼ਹਿਰ ਦੇ ਮੁੱਖ ਹਸਪਤਾਲ ਵਿੱਚ ਬੱਚਿਆਂ ਦਾ ਇੱਕ ਨਵਾਂ ਵਾਰਡ ਖੁੱਲ੍ਹਿਆ।",
      ),
    ],
  },
  {
    id: "CAE2-CP006-EXAM-PAPER-LEAK",
    cp: "CAE-CP-006",
    difficulty: "HARD",
    steps: [
      t(
        "The question paper of a state clerk recruitment exam was leaked a day before the exam.",
        "राज्य की लिपिक भर्ती परीक्षा का प्रश्नपत्र परीक्षा से एक दिन पहले बाहर आ गया।",
        "ਰਾਜ ਦੀ ਕਲਰਕ ਭਰਤੀ ਪ੍ਰੀਖਿਆ ਦਾ ਪ੍ਰਸ਼ਨ-ਪੱਤਰ ਪ੍ਰੀਖਿਆ ਤੋਂ ਇੱਕ ਦਿਨ ਪਹਿਲਾਂ ਬਾਹਰ ਆ ਗਿਆ।",
      ),
      t(
        "The exam board cancelled the exam.",
        "परीक्षा बोर्ड ने परीक्षा रद्द कर दी।",
        "ਪ੍ਰੀਖਿਆ ਬੋਰਡ ਨੇ ਪ੍ਰੀਖਿਆ ਰੱਦ ਕਰ ਦਿੱਤੀ।",
      ),
      t(
        "The board fixed a new exam date three months later.",
        "बोर्ड ने तीन महीने बाद की नई परीक्षा तिथि तय की।",
        "ਬੋਰਡ ਨੇ ਤਿੰਨ ਮਹੀਨੇ ਬਾਅਦ ਦੀ ਨਵੀਂ ਪ੍ਰੀਖਿਆ ਮਿਤੀ ਤੈਅ ਕੀਤੀ।",
      ),
      t(
        "The selection and joining of the new clerks were delayed by three months.",
        "नए लिपिकों का चयन और कार्यभार ग्रहण तीन महीने पिछड़ गया।",
        "ਨਵੇਂ ਕਲਰਕਾਂ ਦੀ ਚੋਣ ਅਤੇ ਅਹੁਦਾ ਸੰਭਾਲਣਾ ਤਿੰਨ ਮਹੀਨੇ ਪਛੜ ਗਿਆ।",
      ),
      t(
        "Clerk posts in government offices stayed vacant for longer.",
        "सरकारी दफ़्तरों में लिपिकों के पद और अधिक समय तक खाली रहे।",
        "ਸਰਕਾਰੀ ਦਫ਼ਤਰਾਂ ਵਿੱਚ ਕਲਰਕਾਂ ਦੀਆਂ ਅਸਾਮੀਆਂ ਹੋਰ ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਖ਼ਾਲੀ ਰਹੀਆਂ।",
      ),
    ],
    offPath: [
      t(
        "Admit cards for the exam had been issued a week earlier.",
        "परीक्षा के प्रवेश पत्र एक सप्ताह पहले जारी किए गए थे।",
        "ਪ੍ਰੀਖਿਆ ਦੇ ਦਾਖ਼ਲਾ ਪੱਤਰ ਇੱਕ ਹਫ਼ਤਾ ਪਹਿਲਾਂ ਜਾਰੀ ਕੀਤੇ ਗਏ ਸਨ।",
      ),
      t(
        "The exam board moved its office to a new building.",
        "परीक्षा बोर्ड ने अपना कार्यालय एक नए भवन में स्थानांतरित किया।",
        "ਪ੍ਰੀਖਿਆ ਬੋਰਡ ਨੇ ਆਪਣਾ ਦਫ਼ਤਰ ਇੱਕ ਨਵੀਂ ਇਮਾਰਤ ਵਿੱਚ ਬਦਲ ਲਿਆ।",
      ),
    ],
  },

  /* CAE-CP-008: arranging events in causal order */
  {
    id: "CAE2-CP008-LIGHTNING-SIGNALS",
    cp: "CAE-CP-008",
    difficulty: "EASY",
    steps: [
      t(
        "Lightning struck the signal cabin at a small railway station.",
        "एक छोटे रेलवे स्टेशन के सिग्नल कक्ष पर बिजली गिरी।",
        "ਇੱਕ ਛੋਟੇ ਰੇਲਵੇ ਸਟੇਸ਼ਨ ਦੇ ਸਿਗਨਲ ਕਮਰੇ 'ਤੇ ਅਸਮਾਨੀ ਬਿਜਲੀ ਡਿੱਗੀ।",
      ),
      t(
        "The signals on that section stopped working.",
        "उस खंड के सिग्नलों ने काम करना बंद कर दिया।",
        "ਉਸ ਹਿੱਸੇ ਦੇ ਸਿਗਨਲਾਂ ਨੇ ਕੰਮ ਕਰਨਾ ਬੰਦ ਕਰ ਦਿੱਤਾ।",
      ),
      t(
        "Trains on the section had to run slowly on hand signals.",
        "उस खंड पर गाड़ियों को हाथ के संकेतों पर धीरे-धीरे चलाना पड़ा।",
        "ਉਸ ਹਿੱਸੇ 'ਤੇ ਗੱਡੀਆਂ ਨੂੰ ਹੱਥ ਦੇ ਇਸ਼ਾਰਿਆਂ 'ਤੇ ਹੌਲੀ-ਹੌਲੀ ਚਲਾਉਣਾ ਪਿਆ।",
      ),
      t(
        "Trains on the route reached their destinations late.",
        "उस मार्ग की गाड़ियाँ अपने गंतव्य पर देर से पहुँचीं।",
        "ਉਸ ਰਸਤੇ ਦੀਆਂ ਗੱਡੀਆਂ ਆਪਣੀ ਮੰਜ਼ਿਲ 'ਤੇ ਦੇਰ ਨਾਲ ਪਹੁੰਚੀਆਂ।",
      ),
    ],
    offPath: [
      t(
        "The station's waiting room was painted a week earlier.",
        "स्टेशन के प्रतीक्षालय की एक सप्ताह पहले पुताई हुई थी।",
        "ਸਟੇਸ਼ਨ ਦੇ ਉਡੀਕ ਘਰ ਨੂੰ ਇੱਕ ਹਫ਼ਤਾ ਪਹਿਲਾਂ ਰੰਗ ਕੀਤਾ ਗਿਆ ਸੀ।",
      ),
      t(
        "Ticket sales at the station rose during the festival.",
        "त्योहार के दिनों में स्टेशन पर टिकटों की बिक्री बढ़ी।",
        "ਤਿਉਹਾਰ ਦੇ ਦਿਨਾਂ ਵਿੱਚ ਸਟੇਸ਼ਨ 'ਤੇ ਟਿਕਟਾਂ ਦੀ ਵਿਕਰੀ ਵਧੀ।",
      ),
    ],
  },
  {
    id: "CAE2-CP008-GAS-PLANT-STRIKE",
    cp: "CAE-CP-008",
    difficulty: "EASY",
    steps: [
      t(
        "Workers at the district's cooking gas bottling plant went on a week-long strike.",
        "ज़िले के रसोई गैस भराई संयंत्र के कर्मचारी एक सप्ताह की हड़ताल पर चले गए।",
        "ਜ਼ਿਲ੍ਹੇ ਦੇ ਰਸੋਈ ਗੈਸ ਭਰਾਈ ਕਾਰਖਾਨੇ ਦੇ ਕਾਮੇ ਇੱਕ ਹਫ਼ਤੇ ਦੀ ਹੜਤਾਲ 'ਤੇ ਚਲੇ ਗਏ।",
      ),
      t(
        "No gas cylinders were filled at the plant that week.",
        "उस सप्ताह संयंत्र में गैस का एक भी सिलेंडर नहीं भरा गया।",
        "ਉਸ ਹਫ਼ਤੇ ਕਾਰਖਾਨੇ ਵਿੱਚ ਗੈਸ ਦਾ ਇੱਕ ਵੀ ਸਿਲੰਡਰ ਨਹੀਂ ਭਰਿਆ ਗਿਆ।",
      ),
      t(
        "Gas agencies in the district ran out of filled cylinders.",
        "ज़िले की गैस एजेंसियों के पास भरे हुए सिलेंडर खत्म हो गए।",
        "ਜ਼ਿਲ੍ਹੇ ਦੀਆਂ ਗੈਸ ਏਜੰਸੀਆਂ ਕੋਲ ਭਰੇ ਹੋਏ ਸਿਲੰਡਰ ਮੁੱਕ ਗਏ।",
      ),
      t(
        "Many families had to cook on wood-fired stoves for some days.",
        "बहुत से परिवारों को कुछ दिन लकड़ी के चूल्हे पर खाना पकाना पड़ा।",
        "ਬਹੁਤ ਸਾਰੇ ਪਰਿਵਾਰਾਂ ਨੂੰ ਕੁਝ ਦਿਨ ਲੱਕੜ ਦੇ ਚੁੱਲ੍ਹੇ 'ਤੇ ਖਾਣਾ ਪਕਾਉਣਾ ਪਿਆ।",
      ),
    ],
    offPath: [
      t(
        "The plant had passed a safety check a month earlier.",
        "संयंत्र एक महीने पहले सुरक्षा जाँच में खरा उतरा था।",
        "ਕਾਰਖਾਨਾ ਇੱਕ ਮਹੀਨਾ ਪਹਿਲਾਂ ਸੁਰੱਖਿਆ ਜਾਂਚ ਵਿੱਚ ਖਰਾ ਉਤਰਿਆ ਸੀ।",
      ),
      t(
        "A new gas agency had opened in the district town in March.",
        "मार्च में ज़िला मुख्यालय में एक नई गैस एजेंसी खुली थी।",
        "ਮਾਰਚ ਵਿੱਚ ਜ਼ਿਲ੍ਹਾ ਸਦਰ ਮੁਕਾਮ ਵਿੱਚ ਇੱਕ ਨਵੀਂ ਗੈਸ ਏਜੰਸੀ ਖੁੱਲ੍ਹੀ ਸੀ।",
      ),
    ],
  },
  {
    id: "CAE2-CP008-LOCUST-BAJRA",
    cp: "CAE-CP-008",
    difficulty: "MEDIUM",
    steps: [
      t(
        "A large swarm of locusts settled on the fields around Barmer.",
        "बाड़मेर के आसपास के खेतों पर टिड्डियों का एक बड़ा दल आ बैठा।",
        "ਬਾੜਮੇਰ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਖੇਤਾਂ ਵਿੱਚ ਟਿੱਡੀਆਂ ਦਾ ਇੱਕ ਵੱਡਾ ਦਲ ਆ ਬੈਠਾ।",
      ),
      t(
        "The locusts ate the leaves of the standing bajra crop.",
        "टिड्डियाँ खड़ी बाजरे की फ़सल की पत्तियाँ चट कर गईं।",
        "ਟਿੱਡੀਆਂ ਖੜ੍ਹੀ ਬਾਜਰੇ ਦੀ ਫ਼ਸਲ ਦੇ ਪੱਤੇ ਚੱਟ ਕਰ ਗਈਆਂ।",
      ),
      t(
        "The bajra harvest in the area was very poor.",
        "क्षेत्र में बाजरे की पैदावार बहुत कम हुई।",
        "ਇਲਾਕੇ ਵਿੱਚ ਬਾਜਰੇ ਦਾ ਝਾੜ ਬਹੁਤ ਘੱਟ ਹੋਇਆ।",
      ),
      t(
        "Very little bajra reached the Barmer mandi.",
        "बाड़मेर मंडी में बहुत कम बाजरा पहुँचा।",
        "ਬਾੜਮੇਰ ਮੰਡੀ ਵਿੱਚ ਬਹੁਤ ਘੱਟ ਬਾਜਰਾ ਪਹੁੰਚਿਆ।",
      ),
      t(
        "The price of bajra in the mandi rose sharply.",
        "मंडी में बाजरे का भाव तेज़ी से चढ़ गया।",
        "ਮੰਡੀ ਵਿੱਚ ਬਾਜਰੇ ਦਾ ਭਾਅ ਤੇਜ਼ੀ ਨਾਲ ਚੜ੍ਹ ਗਿਆ।",
      ),
    ],
    offPath: [
      t(
        "The agriculture department held a farmers' fair in Jodhpur.",
        "कृषि विभाग ने जोधपुर में किसान मेला लगाया।",
        "ਖੇਤੀਬਾੜੀ ਵਿਭਾਗ ਨੇ ਜੋਧਪੁਰ ਵਿੱਚ ਕਿਸਾਨ ਮੇਲਾ ਲਗਾਇਆ।",
      ),
      t(
        "Herders near Barmer sold goats at the weekly cattle market.",
        "बाड़मेर के पास के पशुपालकों ने साप्ताहिक पशु हाट में बकरियाँ बेचीं।",
        "ਬਾੜਮੇਰ ਨੇੜਲੇ ਪਸ਼ੂ ਪਾਲਕਾਂ ਨੇ ਹਫ਼ਤਾਵਾਰੀ ਪਸ਼ੂ ਮੰਡੀ ਵਿੱਚ ਬੱਕਰੀਆਂ ਵੇਚੀਆਂ।",
      ),
    ],
  },
  {
    id: "CAE2-CP008-VACCINE-STORE",
    cp: "CAE-CP-008",
    difficulty: "MEDIUM",
    steps: [
      t(
        "The machine that keeps vaccines cold at a primary health centre broke down.",
        "एक प्राथमिक स्वास्थ्य केंद्र में टीकों को ठंडा रखने वाला यंत्र खराब हो गया।",
        "ਇੱਕ ਮੁੱਢਲੇ ਸਿਹਤ ਕੇਂਦਰ ਵਿੱਚ ਟੀਕਿਆਂ ਨੂੰ ਠੰਢਾ ਰੱਖਣ ਵਾਲਾ ਯੰਤਰ ਖ਼ਰਾਬ ਹੋ ਗਿਆ।",
      ),
      t(
        "The vaccines stored in it became unfit for use.",
        "उसमें रखे टीके इस्तेमाल के योग्य नहीं रहे।",
        "ਉਸ ਵਿੱਚ ਰੱਖੇ ਟੀਕੇ ਵਰਤਣ ਯੋਗ ਨਹੀਂ ਰਹੇ।",
      ),
      t(
        "The centre had to cancel its weekly vaccination day.",
        "केंद्र को अपना साप्ताहिक टीकाकरण दिवस रद्द करना पड़ा।",
        "ਕੇਂਦਰ ਨੂੰ ਆਪਣਾ ਹਫ਼ਤਾਵਾਰੀ ਟੀਕਾਕਰਨ ਦਿਵਸ ਰੱਦ ਕਰਨਾ ਪਿਆ।",
      ),
      t(
        "Many children missed the vaccine dose due that week.",
        "बहुत से बच्चों की उस सप्ताह लगने वाली टीके की खुराक छूट गई।",
        "ਬਹੁਤ ਸਾਰੇ ਬੱਚਿਆਂ ਦੀ ਉਸ ਹਫ਼ਤੇ ਲੱਗਣ ਵਾਲੀ ਟੀਕੇ ਦੀ ਖ਼ੁਰਾਕ ਖੁੰਝ ਗਈ।",
      ),
      t(
        "Health workers went from house to house to bring those children to a special vaccination day.",
        "स्वास्थ्य कार्यकर्ता घर-घर जाकर उन बच्चों को एक विशेष टीकाकरण दिवस पर लाए।",
        "ਸਿਹਤ ਕਾਮੇ ਘਰ-ਘਰ ਜਾ ਕੇ ਉਨ੍ਹਾਂ ਬੱਚਿਆਂ ਨੂੰ ਇੱਕ ਵਿਸ਼ੇਸ਼ ਟੀਕਾਕਰਨ ਦਿਵਸ 'ਤੇ ਲਿਆਏ।",
      ),
    ],
    offPath: [
      t(
        "The centre's boundary wall was repaired last year.",
        "केंद्र की चारदीवारी की पिछले वर्ष मरम्मत हुई थी।",
        "ਕੇਂਦਰ ਦੀ ਚਾਰਦੀਵਾਰੀ ਦੀ ਪਿਛਲੇ ਸਾਲ ਮੁਰੰਮਤ ਹੋਈ ਸੀ।",
      ),
      t(
        "A new doctor joined the centre last month.",
        "पिछले महीने केंद्र में एक नए चिकित्सक ने कार्यभार सँभाला।",
        "ਪਿਛਲੇ ਮਹੀਨੇ ਕੇਂਦਰ ਵਿੱਚ ਇੱਕ ਨਵੇਂ ਡਾਕਟਰ ਨੇ ਅਹੁਦਾ ਸੰਭਾਲਿਆ।",
      ),
    ],
  },
  {
    id: "CAE2-CP008-HOME-LOAN-RATES",
    cp: "CAE-CP-008",
    difficulty: "HARD",
    steps: [
      t(
        "Banks in the city raised their interest rates on home loans.",
        "शहर के बैंकों ने गृह ऋण पर अपनी ब्याज दरें बढ़ा दीं।",
        "ਸ਼ਹਿਰ ਦੇ ਬੈਂਕਾਂ ਨੇ ਘਰ ਕਰਜ਼ੇ 'ਤੇ ਆਪਣੀਆਂ ਵਿਆਜ ਦਰਾਂ ਵਧਾ ਦਿੱਤੀਆਂ।",
      ),
      t(
        "Monthly instalments on new home loans became higher.",
        "नए गृह ऋणों की मासिक किस्तें बढ़ गईं।",
        "ਨਵੇਂ ਘਰ ਕਰਜ਼ਿਆਂ ਦੀਆਂ ਮਹੀਨਾਵਾਰ ਕਿਸ਼ਤਾਂ ਵਧ ਗਈਆਂ।",
      ),
      t(
        "Fewer families applied for home loans.",
        "कम परिवारों ने गृह ऋण के लिए आवेदन किया।",
        "ਘੱਟ ਪਰਿਵਾਰਾਂ ਨੇ ਘਰ ਕਰਜ਼ੇ ਲਈ ਅਰਜ਼ੀ ਦਿੱਤੀ।",
      ),
      t(
        "Sales of new houses in the city slowed down.",
        "शहर में नए मकानों की बिक्री धीमी पड़ गई।",
        "ਸ਼ਹਿਰ ਵਿੱਚ ਨਵੇਂ ਮਕਾਨਾਂ ਦੀ ਵਿਕਰੀ ਮੱਠੀ ਪੈ ਗਈ।",
      ),
      t(
        "Builders put off starting new housing projects.",
        "भवन निर्माताओं ने नई आवासीय परियोजनाएँ शुरू करना टाल दिया।",
        "ਮਕਾਨ ਉਸਾਰਨ ਵਾਲਿਆਂ ਨੇ ਨਵੀਆਂ ਰਿਹਾਇਸ਼ੀ ਯੋਜਨਾਵਾਂ ਸ਼ੁਰੂ ਕਰਨੀਆਂ ਟਾਲ ਦਿੱਤੀਆਂ।",
      ),
    ],
    offPath: [
      t(
        "The banks opened new branches in the city's suburbs.",
        "बैंकों ने शहर के बाहरी इलाकों में नई शाखाएँ खोलीं।",
        "ਬੈਂਕਾਂ ਨੇ ਸ਼ਹਿਰ ਦੇ ਬਾਹਰੀ ਇਲਾਕਿਆਂ ਵਿੱਚ ਨਵੀਆਂ ਸ਼ਾਖਾਵਾਂ ਖੋਲ੍ਹੀਆਂ।",
      ),
      t(
        "The city corporation revised its water charges.",
        "नगर निगम ने पानी के शुल्क में संशोधन किया।",
        "ਨਗਰ ਨਿਗਮ ਨੇ ਪਾਣੀ ਦੇ ਖ਼ਰਚਿਆਂ ਵਿੱਚ ਸੋਧ ਕੀਤੀ।",
      ),
    ],
  },
  {
    id: "CAE2-CP008-COAL-BRIDGE-POWER",
    cp: "CAE-CP-008",
    difficulty: "HARD",
    steps: [
      t(
        "Floods washed away a railway bridge on the coal route to a thermal power plant.",
        "बाढ़ ने एक ताप बिजलीघर तक कोयला ले जाने वाले मार्ग का रेल पुल बहा दिया।",
        "ਹੜ੍ਹ ਨੇ ਇੱਕ ਤਾਪ ਬਿਜਲੀ ਘਰ ਤੱਕ ਕੋਲਾ ਲਿਜਾਣ ਵਾਲੇ ਰਸਤੇ ਦਾ ਰੇਲ ਪੁਲ ਰੋੜ੍ਹ ਦਿੱਤਾ।",
      ),
      t(
        "Trains carrying coal could not reach the plant.",
        "कोयला ले जाने वाली मालगाड़ियाँ बिजलीघर तक नहीं पहुँच सकीं।",
        "ਕੋਲਾ ਲਿਜਾਣ ਵਾਲੀਆਂ ਮਾਲ ਗੱਡੀਆਂ ਬਿਜਲੀ ਘਰ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚ ਸਕੀਆਂ।",
      ),
      t(
        "The plant's coal stock ran out and two of its units shut down.",
        "बिजलीघर का कोयला भंडार खत्म हो गया और उसकी दो इकाइयाँ बंद हो गईं।",
        "ਬਿਜਲੀ ਘਰ ਦਾ ਕੋਲਾ ਭੰਡਾਰ ਮੁੱਕ ਗਿਆ ਅਤੇ ਉਸ ਦੀਆਂ ਦੋ ਇਕਾਈਆਂ ਬੰਦ ਹੋ ਗਈਆਂ।",
      ),
      t(
        "The state's power supply fell short of demand.",
        "राज्य में बिजली की आपूर्ति माँग से कम पड़ गई।",
        "ਰਾਜ ਵਿੱਚ ਬਿਜਲੀ ਦੀ ਪੂਰਤੀ ਮੰਗ ਨਾਲੋਂ ਘੱਟ ਪੈ ਗਈ।",
      ),
      t(
        "The power company announced four-hour cuts in rural areas.",
        "बिजली कंपनी ने ग्रामीण क्षेत्रों में चार घंटे की कटौती की घोषणा की।",
        "ਬਿਜਲੀ ਕੰਪਨੀ ਨੇ ਪੇਂਡੂ ਇਲਾਕਿਆਂ ਵਿੱਚ ਚਾਰ ਘੰਟੇ ਦੇ ਕੱਟਾਂ ਦਾ ਐਲਾਨ ਕੀਤਾ।",
      ),
    ],
    offPath: [
      t(
        "The plant's chimney had been made taller last year to cut pollution.",
        "प्रदूषण घटाने के लिए पिछले वर्ष बिजलीघर की चिमनी ऊँची की गई थी।",
        "ਪ੍ਰਦੂਸ਼ਣ ਘਟਾਉਣ ਲਈ ਪਿਛਲੇ ਸਾਲ ਬਿਜਲੀ ਘਰ ਦੀ ਚਿਮਨੀ ਉੱਚੀ ਕੀਤੀ ਗਈ ਸੀ।",
      ),
      t(
        "The power company started a drive to recover unpaid bills.",
        "बिजली कंपनी ने बकाया बिलों की वसूली का अभियान शुरू किया।",
        "ਬਿਜਲੀ ਕੰਪਨੀ ਨੇ ਬਕਾਇਆ ਬਿੱਲਾਂ ਦੀ ਵਸੂਲੀ ਦੀ ਮੁਹਿੰਮ ਸ਼ੁਰੂ ਕੀਤੀ।",
      ),
    ],
  },

  /* CAE-CP-009: missing link in a chain */
  {
    id: "CAE2-CP009-PIPELINE-BURST",
    cp: "CAE-CP-009",
    difficulty: "EASY",
    steps: [
      t(
        "A main water pipeline burst near the pumping station in Bhopal.",
        "भोपाल में पंप घर के पास पानी की एक मुख्य पाइपलाइन फट गई।",
        "ਭੋਪਾਲ ਵਿੱਚ ਪੰਪ ਘਰ ਨੇੜੇ ਪਾਣੀ ਦੀ ਇੱਕ ਮੁੱਖ ਪਾਈਪਲਾਈਨ ਫਟ ਗਈ।",
      ),
      t(
        "Water supply to the eastern wards was stopped for repairs.",
        "मरम्मत के लिए पूर्वी वार्डों की जल आपूर्ति रोक दी गई।",
        "ਮੁਰੰਮਤ ਲਈ ਪੂਰਬੀ ਵਾਰਡਾਂ ਨੂੰ ਪਾਣੀ ਦੀ ਪੂਰਤੀ ਰੋਕ ਦਿੱਤੀ ਗਈ।",
      ),
      t(
        "Residents of the eastern wards bought water from private tankers.",
        "पूर्वी वार्डों के निवासियों ने निजी टैंकरों से पानी खरीदा।",
        "ਪੂਰਬੀ ਵਾਰਡਾਂ ਦੇ ਵਸਨੀਕਾਂ ਨੇ ਨਿੱਜੀ ਟੈਂਕਰਾਂ ਤੋਂ ਪਾਣੀ ਖ਼ਰੀਦਿਆ।",
      ),
      t(
        "Private tanker owners raised their rates.",
        "निजी टैंकर मालिकों ने अपने दाम बढ़ा दिए।",
        "ਨਿੱਜੀ ਟੈਂਕਰ ਮਾਲਕਾਂ ਨੇ ਆਪਣੇ ਭਾਅ ਵਧਾ ਦਿੱਤੇ।",
      ),
    ],
    offPath: [
      t(
        "The corporation fitted new water meters in the western wards.",
        "निगम ने पश्चिमी वार्डों में पानी के नए मीटर लगाए।",
        "ਨਿਗਮ ਨੇ ਪੱਛਮੀ ਵਾਰਡਾਂ ਵਿੱਚ ਪਾਣੀ ਦੇ ਨਵੇਂ ਮੀਟਰ ਲਗਾਏ।",
      ),
      t(
        "The water board had raised water charges last year.",
        "जल बोर्ड ने पिछले वर्ष पानी के शुल्क बढ़ाए थे।",
        "ਜਲ ਬੋਰਡ ਨੇ ਪਿਛਲੇ ਸਾਲ ਪਾਣੀ ਦੇ ਖ਼ਰਚੇ ਵਧਾਏ ਸਨ।",
      ),
    ],
  },
  {
    id: "CAE2-CP009-MIDDAY-MEAL",
    cp: "CAE-CP-009",
    difficulty: "EASY",
    steps: [
      t(
        "The cook who makes the midday meal at the village school fell ill.",
        "गाँव के विद्यालय में मध्याह्न भोजन बनाने वाला रसोइया बीमार पड़ गया।",
        "ਪਿੰਡ ਦੇ ਸਕੂਲ ਵਿੱਚ ਦੁਪਹਿਰ ਦਾ ਖਾਣਾ ਬਣਾਉਣ ਵਾਲਾ ਰਸੋਈਆ ਬਿਮਾਰ ਹੋ ਗਿਆ।",
      ),
      t(
        "No midday meal was cooked at the school on Monday.",
        "सोमवार को विद्यालय में मध्याह्न भोजन नहीं बना।",
        "ਸੋਮਵਾਰ ਨੂੰ ਸਕੂਲ ਵਿੱਚ ਦੁਪਹਿਰ ਦਾ ਖਾਣਾ ਨਹੀਂ ਬਣਿਆ।",
      ),
      t(
        "Many children went home at lunch time to eat.",
        "बहुत से बच्चे भोजन के समय खाना खाने घर चले गए।",
        "ਬਹੁਤ ਸਾਰੇ ਬੱਚੇ ਖਾਣੇ ਦੇ ਸਮੇਂ ਖਾਣਾ ਖਾਣ ਘਰ ਚਲੇ ਗਏ।",
      ),
      t(
        "Very few children were present in the afternoon classes on Monday.",
        "सोमवार को दोपहर बाद की कक्षाओं में बहुत कम बच्चे उपस्थित थे।",
        "ਸੋਮਵਾਰ ਨੂੰ ਦੁਪਹਿਰ ਤੋਂ ਬਾਅਦ ਦੀਆਂ ਜਮਾਤਾਂ ਵਿੱਚ ਬਹੁਤ ਘੱਟ ਬੱਚੇ ਹਾਜ਼ਰ ਸਨ।",
      ),
    ],
    offPath: [
      t(
        "The school library received a set of new books.",
        "विद्यालय के पुस्तकालय को नई पुस्तकें मिलीं।",
        "ਸਕੂਲ ਦੇ ਪੁਸਤਕਾਲੇ ਨੂੰ ਨਵੀਆਂ ਕਿਤਾਬਾਂ ਮਿਲੀਆਂ।",
      ),
      t(
        "The panchayat repaired the school's boundary wall.",
        "पंचायत ने विद्यालय की चारदीवारी की मरम्मत कराई।",
        "ਪੰਚਾਇਤ ਨੇ ਸਕੂਲ ਦੀ ਚਾਰਦੀਵਾਰੀ ਦੀ ਮੁਰੰਮਤ ਕਰਵਾਈ।",
      ),
    ],
  },
  {
    id: "CAE2-CP009-RIVER-FISH-KILL",
    cp: "CAE-CP-009",
    difficulty: "MEDIUM",
    steps: [
      t(
        "A factory released untreated waste into the river.",
        "एक कारखाने ने बिना साफ़ किया कचरा नदी में छोड़ दिया।",
        "ਇੱਕ ਕਾਰਖਾਨੇ ਨੇ ਬਿਨਾਂ ਸਾਫ਼ ਕੀਤਾ ਗੰਦ ਦਰਿਆ ਵਿੱਚ ਛੱਡ ਦਿੱਤਾ।",
      ),
      t(
        "The oxygen in the river water fell sharply.",
        "नदी के पानी में ऑक्सीजन बहुत घट गई।",
        "ਦਰਿਆ ਦੇ ਪਾਣੀ ਵਿੱਚ ਆਕਸੀਜਨ ਬਹੁਤ ਘਟ ਗਈ।",
      ),
      t(
        "Thousands of fish in the river died.",
        "नदी की हज़ारों मछलियाँ मर गईं।",
        "ਦਰਿਆ ਦੀਆਂ ਹਜ਼ਾਰਾਂ ਮੱਛੀਆਂ ਮਰ ਗਈਆਂ।",
      ),
      t(
        "Fishermen of the riverside villages had no catch for weeks.",
        "नदी किनारे के गाँवों के मछुआरों के हाथ कई सप्ताह तक कुछ नहीं लगा।",
        "ਦਰਿਆ ਕੰਢੇ ਦੇ ਪਿੰਡਾਂ ਦੇ ਮਛੇਰਿਆਂ ਦੇ ਹੱਥ ਕਈ ਹਫ਼ਤੇ ਕੁਝ ਨਹੀਂ ਲੱਗਾ।",
      ),
      t(
        "Many fishermen's families borrowed money from moneylenders.",
        "बहुत से मछुआरा परिवारों ने साहूकारों से उधार लिया।",
        "ਬਹੁਤ ਸਾਰੇ ਮਛੇਰੇ ਪਰਿਵਾਰਾਂ ਨੇ ਸ਼ਾਹੂਕਾਰਾਂ ਤੋਂ ਉਧਾਰ ਲਿਆ।",
      ),
    ],
    offPath: [
      t(
        "A new bridge over the river was opened to traffic.",
        "नदी पर बना एक नया पुल यातायात के लिए खोला गया।",
        "ਦਰਿਆ 'ਤੇ ਬਣਿਆ ਇੱਕ ਨਵਾਂ ਪੁਲ ਆਵਾਜਾਈ ਲਈ ਖੋਲ੍ਹਿਆ ਗਿਆ।",
      ),
      t(
        "The fisheries department held a training camp for fishermen last year.",
        "मत्स्य विभाग ने पिछले वर्ष मछुआरों के लिए एक प्रशिक्षण शिविर लगाया था।",
        "ਮੱਛੀ ਪਾਲਣ ਵਿਭਾਗ ਨੇ ਪਿਛਲੇ ਸਾਲ ਮਛੇਰਿਆਂ ਲਈ ਇੱਕ ਸਿਖਲਾਈ ਸ਼ਿਵਿਰ ਲਾਇਆ ਸੀ।",
      ),
    ],
  },
  {
    id: "CAE2-CP009-FLYOVER-WORK",
    cp: "CAE-CP-009",
    difficulty: "MEDIUM",
    steps: [
      t(
        "Work began on a new flyover at the busiest crossing in Ludhiana.",
        "लुधियाना के सबसे व्यस्त चौराहे पर एक नए उपरिगामी पुल का काम शुरू हुआ।",
        "ਲੁਧਿਆਣਾ ਦੇ ਸਭ ਤੋਂ ਭੀੜ ਵਾਲੇ ਚੌਕ 'ਤੇ ਇੱਕ ਨਵੇਂ ਉੱਪਰਲੇ ਪੁਲ ਦਾ ਕੰਮ ਸ਼ੁਰੂ ਹੋਇਆ।",
      ),
      t(
        "Half of the main road was fenced off for the work.",
        "काम के लिए मुख्य सड़क का आधा हिस्सा घेरकर बंद कर दिया गया।",
        "ਕੰਮ ਲਈ ਮੁੱਖ ਸੜਕ ਦਾ ਅੱਧਾ ਹਿੱਸਾ ਘੇਰ ਕੇ ਬੰਦ ਕਰ ਦਿੱਤਾ ਗਿਆ।",
      ),
      t(
        "Traffic on the road had to move in a single lane.",
        "सड़क पर यातायात को एक ही कतार में चलना पड़ा।",
        "ਸੜਕ 'ਤੇ ਆਵਾਜਾਈ ਨੂੰ ਇੱਕੋ ਕਤਾਰ ਵਿੱਚ ਚੱਲਣਾ ਪਿਆ।",
      ),
      t(
        "Long traffic jams formed on the road every evening.",
        "हर शाम सड़क पर लंबे जाम लगने लगे।",
        "ਹਰ ਸ਼ਾਮ ਸੜਕ 'ਤੇ ਲੰਮੇ ਜਾਮ ਲੱਗਣ ਲੱਗੇ।",
      ),
      t(
        "Fewer shoppers came to the market along that road.",
        "उस सड़क के किनारे वाले बाज़ार में कम खरीदार आने लगे।",
        "ਉਸ ਸੜਕ ਕੰਢੇ ਵਾਲੇ ਬਾਜ਼ਾਰ ਵਿੱਚ ਘੱਟ ਗਾਹਕ ਆਉਣ ਲੱਗੇ।",
      ),
    ],
    offPath: [
      t(
        "The traffic police ran a helmet awareness drive in the city.",
        "यातायात पुलिस ने शहर में हेलमेट जागरूकता अभियान चलाया।",
        "ਆਵਾਜਾਈ ਪੁਲਿਸ ਨੇ ਸ਼ਹਿਰ ਵਿੱਚ ਹੈਲਮਟ ਜਾਗਰੂਕਤਾ ਮੁਹਿੰਮ ਚਲਾਈ।",
      ),
      t(
        "The corporation repaired the street lights in the market.",
        "निगम ने बाज़ार की सड़क-बत्तियों की मरम्मत कराई।",
        "ਨਿਗਮ ਨੇ ਬਾਜ਼ਾਰ ਦੀਆਂ ਸੜਕ-ਬੱਤੀਆਂ ਦੀ ਮੁਰੰਮਤ ਕਰਵਾਈ।",
      ),
    ],
  },
  {
    id: "CAE2-CP009-COTTON-BOLLWORM",
    cp: "CAE-CP-009",
    difficulty: "HARD",
    steps: [
      t(
        "Pink bollworm attacked the cotton crop across Bathinda district.",
        "बठिंडा ज़िले भर में कपास की फ़सल पर गुलाबी सुंडी का हमला हुआ।",
        "ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਭਰ ਵਿੱਚ ਨਰਮੇ ਦੀ ਫ਼ਸਲ 'ਤੇ ਗੁਲਾਬੀ ਸੁੰਡੀ ਦਾ ਹਮਲਾ ਹੋਇਆ।",
      ),
      t(
        "Cotton output in the district fell sharply.",
        "ज़िले में कपास की उपज बहुत घट गई।",
        "ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਨਰਮੇ ਦੀ ਪੈਦਾਵਾਰ ਬਹੁਤ ਘਟ ਗਈ।",
      ),
      t(
        "The cotton ginning factories of the district got far less raw cotton.",
        "ज़िले के कपास ओटाई कारखानों को बहुत कम कच्ची कपास मिली।",
        "ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਪਾਹ ਵੇਲਣ ਵਾਲੇ ਕਾਰਖਾਨਿਆਂ ਨੂੰ ਬਹੁਤ ਘੱਟ ਕੱਚੀ ਕਪਾਹ ਮਿਲੀ।",
      ),
      t(
        "Several ginning factories stopped work for the season.",
        "कई ओटाई कारखानों ने उस मौसम के लिए काम बंद कर दिया।",
        "ਕਈ ਵੇਲਣ ਵਾਲੇ ਕਾਰਖਾਨਿਆਂ ਨੇ ਉਸ ਮੌਸਮ ਲਈ ਕੰਮ ਬੰਦ ਕਰ ਦਿੱਤਾ।",
      ),
      t(
        "Daily-wage workers at these factories lost their work.",
        "इन कारखानों के दिहाड़ी मज़दूरों का काम छिन गया।",
        "ਇਨ੍ਹਾਂ ਕਾਰਖਾਨਿਆਂ ਦੇ ਦਿਹਾੜੀਦਾਰ ਮਜ਼ਦੂਰਾਂ ਦਾ ਕੰਮ ਖੁੱਸ ਗਿਆ।",
      ),
    ],
    offPath: [
      t(
        "Farmers in the district sowed more mustard in the winter.",
        "ज़िले के किसानों ने सर्दियों में अधिक सरसों बोई।",
        "ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸਾਨਾਂ ਨੇ ਸਿਆਲ ਵਿੱਚ ਵੱਧ ਸਰ੍ਹੋਂ ਬੀਜੀ।",
      ),
      t(
        "A new cotton research station opened in the district.",
        "ज़िले में एक नया कपास अनुसंधान केंद्र खुला।",
        "ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਇੱਕ ਨਵਾਂ ਨਰਮਾ ਖੋਜ ਕੇਂਦਰ ਖੁੱਲ੍ਹਿਆ।",
      ),
    ],
  },
  {
    id: "CAE2-CP009-CYCLONE-COAST",
    cp: "CAE-CP-009",
    difficulty: "HARD",
    steps: [
      t(
        "A cyclone with very strong winds hit the coast of Odisha.",
        "बहुत तेज़ हवाओं वाला एक चक्रवात ओडिशा के तट से टकराया।",
        "ਬਹੁਤ ਤੇਜ਼ ਹਵਾਵਾਂ ਵਾਲਾ ਇੱਕ ਚੱਕਰਵਾਤ ਓਡੀਸ਼ਾ ਦੇ ਤੱਟ ਨਾਲ ਟਕਰਾਇਆ।",
      ),
      t(
        "Electric poles and wires in the coastal towns were broken.",
        "तटीय कस्बों में बिजली के खंभे और तार टूट गए।",
        "ਤੱਟੀ ਕਸਬਿਆਂ ਵਿੱਚ ਬਿਜਲੀ ਦੇ ਖੰਭੇ ਅਤੇ ਤਾਰਾਂ ਟੁੱਟ ਗਈਆਂ।",
      ),
      t(
        "The coastal towns had no electricity for several days.",
        "तटीय कस्बों में कई दिन तक बिजली नहीं रही।",
        "ਤੱਟੀ ਕਸਬਿਆਂ ਵਿੱਚ ਕਈ ਦਿਨ ਬਿਜਲੀ ਨਹੀਂ ਰਹੀ।",
      ),
      t(
        "The towns' water pumps could not run.",
        "कस्बों के पानी के पंप नहीं चल सके।",
        "ਕਸਬਿਆਂ ਦੇ ਪਾਣੀ ਵਾਲੇ ਪੰਪ ਨਹੀਂ ਚੱਲ ਸਕੇ।",
      ),
      t(
        "Relief workers handed out packets of drinking water to residents.",
        "राहतकर्मियों ने निवासियों को पीने के पानी के पैकेट बाँटे।",
        "ਰਾਹਤ ਕਾਮਿਆਂ ਨੇ ਵਸਨੀਕਾਂ ਨੂੰ ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦੇ ਪੈਕਟ ਵੰਡੇ।",
      ),
    ],
    offPath: [
      t(
        "Fishermen had been warned not to go out to sea.",
        "मछुआरों को समुद्र में न जाने की चेतावनी दी गई थी।",
        "ਮਛੇਰਿਆਂ ਨੂੰ ਸਮੁੰਦਰ ਵਿੱਚ ਨਾ ਜਾਣ ਦੀ ਚਿਤਾਵਨੀ ਦਿੱਤੀ ਗਈ ਸੀ।",
      ),
      t(
        "Schools in the towns were used as shelters for families.",
        "कस्बों के विद्यालयों को परिवारों के लिए आश्रय-स्थल बनाया गया।",
        "ਕਸਬਿਆਂ ਦੇ ਸਕੂਲਾਂ ਨੂੰ ਪਰਿਵਾਰਾਂ ਲਈ ਆਸਰਾ-ਘਰ ਬਣਾਇਆ ਗਿਆ।",
      ),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* CAE-CP-009: one event that explains both observations              */
/* ------------------------------------------------------------------ */

export const CAE_V2_COMMON_CAUSES: readonly CaeV2CommonCause[] = [
  {
    id: "CAE2-CP009-CC-AMRITSAR-FOG",
    cp: "CAE-CP-009",
    difficulty: "EASY",
    effects: [
      t(
        "Many flights at Amritsar airport were delayed on Tuesday morning.",
        "मंगलवार सुबह अमृतसर हवाई अड्डे पर कई उड़ानें देर से चलीं।",
        "ਮੰਗਲਵਾਰ ਸਵੇਰੇ ਅੰਮ੍ਰਿਤਸਰ ਹਵਾਈ ਅੱਡੇ 'ਤੇ ਕਈ ਉਡਾਣਾਂ ਦੇਰ ਨਾਲ ਚੱਲੀਆਂ।",
      ),
      t(
        "Several trains coming into Amritsar ran hours late on Tuesday morning.",
        "मंगलवार सुबह अमृतसर आने वाली कई रेलगाड़ियाँ घंटों देर से चलीं।",
        "ਮੰਗਲਵਾਰ ਸਵੇਰੇ ਅੰਮ੍ਰਿਤਸਰ ਆਉਣ ਵਾਲੀਆਂ ਕਈ ਰੇਲ ਗੱਡੀਆਂ ਘੰਟਿਆਂ ਬੱਧੀ ਦੇਰ ਨਾਲ ਚੱਲੀਆਂ।",
      ),
    ],
    cause: t(
      "Dense fog covered Amritsar and the nearby areas on Tuesday morning.",
      "मंगलवार सुबह अमृतसर और आसपास के क्षेत्रों पर घना कोहरा छाया रहा।",
      "ਮੰਗਲਵਾਰ ਸਵੇਰੇ ਅੰਮ੍ਰਿਤਸਰ ਅਤੇ ਨੇੜਲੇ ਇਲਾਕਿਆਂ 'ਤੇ ਸੰਘਣੀ ਧੁੰਦ ਛਾਈ ਰਹੀ।",
    ),
    wrongCauses: [
      t(
        "Ground staff at Amritsar airport went on strike on Tuesday.",
        "मंगलवार को अमृतसर हवाई अड्डे के ज़मीनी कर्मचारी हड़ताल पर चले गए।",
        "ਮੰਗਲਵਾਰ ਨੂੰ ਅੰਮ੍ਰਿਤਸਰ ਹਵਾਈ ਅੱਡੇ ਦੇ ਜ਼ਮੀਨੀ ਮੁਲਾਜ਼ਮ ਹੜਤਾਲ 'ਤੇ ਚਲੇ ਗਏ।",
      ),
      t(
        "A signal fault occurred on the track just outside Amritsar station.",
        "अमृतसर स्टेशन के ठीक बाहर पटरी पर सिग्नल में खराबी आ गई।",
        "ਅੰਮ੍ਰਿਤਸਰ ਸਟੇਸ਼ਨ ਤੋਂ ਠੀਕ ਬਾਹਰ ਪਟੜੀ 'ਤੇ ਸਿਗਨਲ ਵਿੱਚ ਖ਼ਰਾਬੀ ਆ ਗਈ।",
      ),
      t(
        "Air fares on flights from Amritsar were raised last week.",
        "पिछले सप्ताह अमृतसर से जाने वाली उड़ानों का किराया बढ़ाया गया।",
        "ਪਿਛਲੇ ਹਫ਼ਤੇ ਅੰਮ੍ਰਿਤਸਰ ਤੋਂ ਜਾਣ ਵਾਲੀਆਂ ਉਡਾਣਾਂ ਦਾ ਕਿਰਾਇਆ ਵਧਾਇਆ ਗਿਆ।",
      ),
    ],
    why: t(
      "Dense fog cuts how far pilots and train drivers can see, so flights were held back and trains had to run slowly; neither delay caused the other.",
      "घने कोहरे में पायलटों और रेल चालकों को दूर तक दिखाई नहीं देता, इसलिए उड़ानें रोकनी पड़ीं और गाड़ियों को धीरे चलाना पड़ा; इनमें से एक देरी दूसरी का कारण नहीं है।",
      "ਸੰਘਣੀ ਧੁੰਦ ਵਿੱਚ ਪਾਇਲਟਾਂ ਅਤੇ ਰੇਲ ਚਾਲਕਾਂ ਨੂੰ ਦੂਰ ਤੱਕ ਨਹੀਂ ਦਿਸਦਾ, ਇਸ ਲਈ ਉਡਾਣਾਂ ਰੋਕਣੀਆਂ ਪਈਆਂ ਅਤੇ ਗੱਡੀਆਂ ਨੂੰ ਹੌਲੀ ਚਲਾਉਣਾ ਪਿਆ; ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੱਕ ਦੇਰੀ ਦੂਜੀ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹੈ।",
    ),
  },
  {
    id: "CAE2-CP009-CC-JODHPUR-HEATWAVE",
    cp: "CAE-CP-009",
    difficulty: "EASY",
    effects: [
      t(
        "Sales of earthen water pots rose sharply in the markets of Jodhpur.",
        "जोधपुर के बाज़ारों में मिट्टी के मटकों की बिक्री तेज़ी से बढ़ी।",
        "ਜੋਧਪੁਰ ਦੇ ਬਾਜ਼ਾਰਾਂ ਵਿੱਚ ਮਿੱਟੀ ਦੇ ਘੜਿਆਂ ਦੀ ਵਿਕਰੀ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀ।",
      ),
      t(
        "Hospitals in Jodhpur treated many more patients for heatstroke.",
        "जोधपुर के अस्पतालों में लू लगने के बहुत अधिक रोगियों का इलाज हुआ।",
        "ਜੋਧਪੁਰ ਦੇ ਹਸਪਤਾਲਾਂ ਵਿੱਚ ਲੂ ਲੱਗਣ ਦੇ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮਰੀਜ਼ਾਂ ਦਾ ਇਲਾਜ ਹੋਇਆ।",
      ),
    ],
    cause: t(
      "The temperature in Jodhpur stayed above 46 degrees Celsius for a week.",
      "जोधपुर का तापमान एक सप्ताह तक 46 डिग्री सेल्सियस से ऊपर बना रहा।",
      "ਜੋਧਪੁਰ ਦਾ ਤਾਪਮਾਨ ਇੱਕ ਹਫ਼ਤੇ ਤੱਕ 46 ਡਿਗਰੀ ਸੈਲਸੀਅਸ ਤੋਂ ਉੱਪਰ ਬਣਿਆ ਰਿਹਾ।",
    ),
    wrongCauses: [
      t(
        "Potters in Jodhpur cut the prices of their pots.",
        "जोधपुर के कुम्हारों ने अपने मटकों के दाम घटा दिए।",
        "ਜੋਧਪੁਰ ਦੇ ਘੁਮਿਆਰਾਂ ਨੇ ਆਪਣੇ ਘੜਿਆਂ ਦੇ ਭਾਅ ਘਟਾ ਦਿੱਤੇ।",
      ),
      t(
        "A new government hospital opened in Jodhpur.",
        "जोधपुर में एक नया सरकारी अस्पताल खुला।",
        "ਜੋਧਪੁਰ ਵਿੱਚ ਇੱਕ ਨਵਾਂ ਸਰਕਾਰੀ ਹਸਪਤਾਲ ਖੁੱਲ੍ਹਿਆ।",
      ),
      t(
        "A new bus stand was opened on the edge of Jodhpur.",
        "जोधपुर के बाहरी हिस्से में एक नया बस अड्डा खोला गया।",
        "ਜੋਧਪੁਰ ਦੇ ਬਾਹਰਲੇ ਹਿੱਸੇ ਵਿੱਚ ਇੱਕ ਨਵਾਂ ਬੱਸ ਅੱਡਾ ਖੋਲ੍ਹਿਆ ਗਿਆ।",
      ),
    ],
    why: t(
      "A week of extreme heat made people buy earthen pots to keep drinking water cool, and the same heat made many people ill with heatstroke; buying pots did not cause heatstroke, nor the other way round.",
      "एक सप्ताह की भीषण गर्मी में लोगों ने पीने का पानी ठंडा रखने के लिए मटके खरीदे, और उसी गर्मी से बहुत से लोग लू के शिकार हुए; मटके खरीदने से लू नहीं लगी, और न ही लू से मटके बिके।",
      "ਇੱਕ ਹਫ਼ਤੇ ਦੀ ਕਹਿਰ ਦੀ ਗਰਮੀ ਵਿੱਚ ਲੋਕਾਂ ਨੇ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਠੰਢਾ ਰੱਖਣ ਲਈ ਘੜੇ ਖ਼ਰੀਦੇ, ਅਤੇ ਉਸੇ ਗਰਮੀ ਨਾਲ ਬਹੁਤ ਸਾਰੇ ਲੋਕਾਂ ਨੂੰ ਲੂ ਲੱਗੀ; ਘੜੇ ਖ਼ਰੀਦਣ ਨਾਲ ਲੂ ਨਹੀਂ ਲੱਗੀ, ਅਤੇ ਨਾ ਹੀ ਲੂ ਕਾਰਨ ਘੜੇ ਵਿਕੇ।",
    ),
  },
  {
    id: "CAE2-CP009-CC-NEW-METRO-LINE",
    cp: "CAE-CP-009",
    difficulty: "MEDIUM",
    effects: [
      t(
        "The number of passengers on city buses along Pune's main road fell by a third.",
        "पुणे की मुख्य सड़क पर चलने वाली नगर बसों में यात्रियों की संख्या एक-तिहाई घट गई।",
        "ਪੁਣੇ ਦੀ ਮੁੱਖ ਸੜਕ 'ਤੇ ਚੱਲਣ ਵਾਲੀਆਂ ਸ਼ਹਿਰੀ ਬੱਸਾਂ ਵਿੱਚ ਸਵਾਰੀਆਂ ਦੀ ਗਿਣਤੀ ਇੱਕ-ਤਿਹਾਈ ਘਟ ਗਈ।",
      ),
      t(
        "Rents of flats along Pune's main road went up.",
        "पुणे की मुख्य सड़क के आसपास के मकानों के किराए बढ़ गए।",
        "ਪੁਣੇ ਦੀ ਮੁੱਖ ਸੜਕ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਮਕਾਨਾਂ ਦੇ ਕਿਰਾਏ ਵਧ ਗਏ।",
      ),
    ],
    cause: t(
      "A new metro rail line opened along Pune's main road.",
      "पुणे की मुख्य सड़क के साथ-साथ एक नई मेट्रो रेल लाइन शुरू हुई।",
      "ਪੁਣੇ ਦੀ ਮੁੱਖ ਸੜਕ ਦੇ ਨਾਲ-ਨਾਲ ਇੱਕ ਨਵੀਂ ਮੈਟਰੋ ਰੇਲ ਲਾਈਨ ਸ਼ੁਰੂ ਹੋਈ।",
    ),
    wrongCauses: [
      t(
        "City bus fares in Pune were raised.",
        "पुणे में नगर बसों का किराया बढ़ा दिया गया।",
        "ਪੁਣੇ ਵਿੱਚ ਸ਼ਹਿਰੀ ਬੱਸਾਂ ਦਾ ਕਿਰਾਇਆ ਵਧਾ ਦਿੱਤਾ ਗਿਆ।",
      ),
      t(
        "A large new office complex opened near the main road, bringing many new jobs.",
        "मुख्य सड़क के पास एक बड़ा नया कार्यालय परिसर खुला, जिससे बहुत सी नई नौकरियाँ आईं।",
        "ਮੁੱਖ ਸੜਕ ਨੇੜੇ ਦਫ਼ਤਰਾਂ ਦੀ ਇੱਕ ਵੱਡੀ ਨਵੀਂ ਇਮਾਰਤ ਖੁੱਲ੍ਹੀ, ਜਿਸ ਨਾਲ ਬਹੁਤ ਸਾਰੀਆਂ ਨਵੀਆਂ ਨੌਕਰੀਆਂ ਆਈਆਂ।",
      ),
      t(
        "Petrol prices in the city fell.",
        "शहर में पेट्रोल के दाम घट गए।",
        "ਸ਼ਹਿਰ ਵਿੱਚ ਪੈਟਰੋਲ ਦੇ ਭਾਅ ਘਟ ਗਏ।",
      ),
    ],
    why: t(
      "The new metro line drew bus riders on the same road to a faster service, and it made homes near its stations more sought after, so rents there rose; fewer bus riders did not push up rents, and higher rents did not empty the buses.",
      "नई मेट्रो लाइन ने उसी सड़क के बस यात्रियों को तेज़ सेवा की ओर खींच लिया, और उसके स्टेशनों के पास के मकानों की माँग बढ़ा दी, जिससे वहाँ किराए बढ़े; बस यात्री घटने से किराए नहीं बढ़े, और किराए बढ़ने से बसें खाली नहीं हुईं।",
      "ਨਵੀਂ ਮੈਟਰੋ ਲਾਈਨ ਨੇ ਉਸੇ ਸੜਕ ਦੀਆਂ ਬੱਸ ਸਵਾਰੀਆਂ ਨੂੰ ਤੇਜ਼ ਸੇਵਾ ਵੱਲ ਖਿੱਚ ਲਿਆ, ਅਤੇ ਉਸ ਦੇ ਸਟੇਸ਼ਨਾਂ ਨੇੜਲੇ ਮਕਾਨਾਂ ਦੀ ਮੰਗ ਵਧਾ ਦਿੱਤੀ, ਜਿਸ ਨਾਲ ਉੱਥੇ ਕਿਰਾਏ ਵਧੇ; ਬੱਸ ਸਵਾਰੀਆਂ ਘਟਣ ਨਾਲ ਕਿਰਾਏ ਨਹੀਂ ਵਧੇ, ਅਤੇ ਕਿਰਾਏ ਵਧਣ ਨਾਲ ਬੱਸਾਂ ਖ਼ਾਲੀ ਨਹੀਂ ਹੋਈਆਂ।",
    ),
  },
  {
    id: "CAE2-CP009-CC-TEACHERS-STRIKE",
    cp: "CAE-CP-009",
    difficulty: "MEDIUM",
    effects: [
      t(
        "Classes were not held in government schools across the state for a month.",
        "राज्य भर के सरकारी विद्यालयों में एक महीने तक कक्षाएँ नहीं लगीं।",
        "ਰਾਜ ਭਰ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਇੱਕ ਮਹੀਨੇ ਤੱਕ ਜਮਾਤਾਂ ਨਹੀਂ ਲੱਗੀਆਂ।",
      ),
      t(
        "The checking of the state board's exam answer sheets was delayed by three weeks.",
        "राज्य बोर्ड की परीक्षा की उत्तर पुस्तिकाओं की जाँच तीन सप्ताह पिछड़ गई।",
        "ਰਾਜ ਬੋਰਡ ਦੀ ਪ੍ਰੀਖਿਆ ਦੀਆਂ ਉੱਤਰ ਪੱਤਰੀਆਂ ਦੀ ਜਾਂਚ ਤਿੰਨ ਹਫ਼ਤੇ ਪਛੜ ਗਈ।",
      ),
    ],
    cause: t(
      "Government school teachers across the state went on a month-long strike.",
      "राज्य भर के सरकारी विद्यालयों के शिक्षक एक महीने की हड़ताल पर चले गए।",
      "ਰਾਜ ਭਰ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਦੇ ਅਧਿਆਪਕ ਇੱਕ ਮਹੀਨੇ ਦੀ ਹੜਤਾਲ 'ਤੇ ਚਲੇ ਗਏ।",
    ),
    wrongCauses: [
      t(
        "A heatwave made the state close its schools early for the summer.",
        "लू के कारण राज्य ने गर्मी की छुट्टियाँ जल्दी करके विद्यालय बंद कर दिए।",
        "ਲੂ ਕਾਰਨ ਰਾਜ ਨੇ ਗਰਮੀ ਦੀਆਂ ਛੁੱਟੀਆਂ ਛੇਤੀ ਕਰ ਕੇ ਸਕੂਲ ਬੰਦ ਕਰ ਦਿੱਤੇ।",
      ),
      t(
        "The board appointed fewer outside examiners this year.",
        "इस वर्ष बोर्ड ने कम बाहरी परीक्षक नियुक्त किए।",
        "ਇਸ ਸਾਲ ਬੋਰਡ ਨੇ ਘੱਟ ਬਾਹਰੀ ਪਰੀਖਿਅਕ ਨਿਯੁਕਤ ਕੀਤੇ।",
      ),
      t(
        "The board released new textbooks for the next session.",
        "बोर्ड ने अगले सत्र के लिए नई पाठ्यपुस्तकें जारी कीं।",
        "ਬੋਰਡ ਨੇ ਅਗਲੇ ਵਿੱਦਿਅਕ ਸਾਲ ਲਈ ਨਵੀਆਂ ਪਾਠ-ਪੁਸਤਕਾਂ ਜਾਰੀ ਕੀਤੀਆਂ।",
      ),
    ],
    why: t(
      "Government school teachers both take classes and check board answer sheets, so their strike stopped the classes and held up the checking; the missed classes did not delay the checking, and the late checking did not stop the classes.",
      "सरकारी विद्यालयों के शिक्षक कक्षाएँ भी लेते हैं और बोर्ड की उत्तर पुस्तिकाएँ भी जाँचते हैं, इसलिए उनकी हड़ताल से कक्षाएँ रुकीं और जाँच पिछड़ी; कक्षाएँ न लगने से जाँच नहीं पिछड़ी, और जाँच पिछड़ने से कक्षाएँ नहीं रुकीं।",
      "ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਦੇ ਅਧਿਆਪਕ ਜਮਾਤਾਂ ਵੀ ਲੈਂਦੇ ਹਨ ਅਤੇ ਬੋਰਡ ਦੀਆਂ ਉੱਤਰ ਪੱਤਰੀਆਂ ਵੀ ਜਾਂਚਦੇ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀ ਹੜਤਾਲ ਨਾਲ ਜਮਾਤਾਂ ਰੁਕੀਆਂ ਅਤੇ ਜਾਂਚ ਪਛੜੀ; ਜਮਾਤਾਂ ਨਾ ਲੱਗਣ ਨਾਲ ਜਾਂਚ ਨਹੀਂ ਪਛੜੀ, ਅਤੇ ਜਾਂਚ ਪਛੜਨ ਨਾਲ ਜਮਾਤਾਂ ਨਹੀਂ ਰੁਕੀਆਂ।",
    ),
  },
  {
    id: "CAE2-CP009-CC-SUBSTATION-FIRE",
    cp: "CAE-CP-009",
    difficulty: "MEDIUM",
    effects: [
      t(
        "The traffic lights at every crossing in Kanpur went dark on Sunday afternoon.",
        "रविवार दोपहर कानपुर के हर चौराहे की यातायात बत्तियाँ बुझ गईं।",
        "ਐਤਵਾਰ ਦੁਪਹਿਰ ਕਾਨਪੁਰ ਦੇ ਹਰ ਚੌਕ ਦੀਆਂ ਆਵਾਜਾਈ ਬੱਤੀਆਂ ਬੁਝ ਗਈਆਂ।",
      ),
      t(
        "Residents of tall apartment blocks in Kanpur got no tap water on Sunday afternoon.",
        "रविवार दोपहर कानपुर की बहुमंज़िला इमारतों के निवासियों के नलों में पानी नहीं आया।",
        "ਐਤਵਾਰ ਦੁਪਹਿਰ ਕਾਨਪੁਰ ਦੀਆਂ ਬਹੁ-ਮੰਜ਼ਿਲਾ ਇਮਾਰਤਾਂ ਦੇ ਵਸਨੀਕਾਂ ਦੀਆਂ ਟੂਟੀਆਂ ਵਿੱਚ ਪਾਣੀ ਨਹੀਂ ਆਇਆ।",
      ),
    ],
    cause: t(
      "A fire at the city's main power substation cut electricity across Kanpur on Sunday afternoon.",
      "रविवार दोपहर शहर के मुख्य बिजली उपकेंद्र में आग लगने से पूरे कानपुर की बिजली चली गई।",
      "ਐਤਵਾਰ ਦੁਪਹਿਰ ਸ਼ਹਿਰ ਦੇ ਮੁੱਖ ਬਿਜਲੀ ਉਪ-ਕੇਂਦਰ ਵਿੱਚ ਅੱਗ ਲੱਗਣ ਨਾਲ ਪੂਰੇ ਕਾਨਪੁਰ ਦੀ ਬਿਜਲੀ ਚਲੀ ਗਈ।",
    ),
    wrongCauses: [
      t(
        "A short circuit damaged the traffic light at one crossing.",
        "एक चौराहे की यातायात बत्ती शॉर्ट सर्किट से खराब हो गई।",
        "ਇੱਕ ਚੌਕ ਦੀ ਆਵਾਜਾਈ ਬੱਤੀ ਸ਼ਾਰਟ ਸਰਕਟ ਨਾਲ ਖ਼ਰਾਬ ਹੋ ਗਈ।",
      ),
      t(
        "The water works stopped supply for a day to repair a pipeline.",
        "जलकल विभाग ने पाइपलाइन की मरम्मत के लिए एक दिन आपूर्ति रोक दी।",
        "ਜਲ ਵਿਭਾਗ ਨੇ ਪਾਈਪਲਾਈਨ ਦੀ ਮੁਰੰਮਤ ਲਈ ਇੱਕ ਦਿਨ ਪਾਣੀ ਦੀ ਪੂਰਤੀ ਰੋਕ ਦਿੱਤੀ।",
      ),
      t(
        "Petrol pumps in the city were shut for a dealers' strike.",
        "विक्रेताओं की हड़ताल के कारण शहर के पेट्रोल पंप बंद रहे।",
        "ਵਿਕਰੇਤਾਵਾਂ ਦੀ ਹੜਤਾਲ ਕਾਰਨ ਸ਼ਹਿਰ ਦੇ ਪੈਟਰੋਲ ਪੰਪ ਬੰਦ ਰਹੇ।",
      ),
    ],
    why: t(
      "With the main substation down, traffic lights across the city lost power, and the electric pumps that lift water to the upper floors of tall buildings stopped; the dark signals did not cut the water, nor the other way round.",
      "मुख्य उपकेंद्र बंद होने से पूरे शहर की यातायात बत्तियों की बिजली चली गई, और ऊँची इमारतों की ऊपरी मंज़िलों तक पानी चढ़ाने वाले बिजली के पंप रुक गए; बत्तियाँ बुझने से पानी नहीं रुका, और न ही पानी रुकने से बत्तियाँ बुझीं।",
      "ਮੁੱਖ ਉਪ-ਕੇਂਦਰ ਬੰਦ ਹੋਣ ਨਾਲ ਪੂਰੇ ਸ਼ਹਿਰ ਦੀਆਂ ਆਵਾਜਾਈ ਬੱਤੀਆਂ ਦੀ ਬਿਜਲੀ ਚਲੀ ਗਈ, ਅਤੇ ਉੱਚੀਆਂ ਇਮਾਰਤਾਂ ਦੀਆਂ ਉੱਪਰਲੀਆਂ ਮੰਜ਼ਿਲਾਂ ਤੱਕ ਪਾਣੀ ਚੜ੍ਹਾਉਣ ਵਾਲੇ ਬਿਜਲੀ ਦੇ ਪੰਪ ਰੁਕ ਗਏ; ਬੱਤੀਆਂ ਬੁਝਣ ਨਾਲ ਪਾਣੀ ਨਹੀਂ ਰੁਕਿਆ, ਅਤੇ ਨਾ ਹੀ ਪਾਣੀ ਰੁਕਣ ਨਾਲ ਬੱਤੀਆਂ ਬੁਝੀਆਂ।",
    ),
  },
  {
    id: "CAE2-CP009-CC-WHEAT-INCOME",
    cp: "CAE-CP-009",
    difficulty: "HARD",
    effects: [
      t(
        "Tractor sales in Sirsa district this April were double those of last April.",
        "इस अप्रैल सिरसा ज़िले में ट्रैक्टरों की बिक्री पिछले अप्रैल की दोगुनी रही।",
        "ਇਸ ਅਪ੍ਰੈਲ ਸਿਰਸਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਟਰੈਕਟਰਾਂ ਦੀ ਵਿਕਰੀ ਪਿਛਲੇ ਅਪ੍ਰੈਲ ਨਾਲੋਂ ਦੁੱਗਣੀ ਰਹੀ।",
      ),
      t(
        "Jewellers in the towns of Sirsa district had their busiest April in years.",
        "सिरसा ज़िले के कस्बों के सुनारों के लिए यह अप्रैल बरसों में सबसे व्यस्त रहा।",
        "ਸਿਰਸਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਸਬਿਆਂ ਦੇ ਸੁਨਿਆਰਿਆਂ ਲਈ ਇਹ ਅਪ੍ਰੈਲ ਸਾਲਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਰੁੱਝਿਆ ਰਿਹਾ।",
      ),
    ],
    cause: t(
      "Farmers in Sirsa district sold a bumper wheat crop at good prices in April.",
      "अप्रैल में सिरसा ज़िले के किसानों ने गेहूँ की भरपूर फ़सल अच्छे दामों पर बेची।",
      "ਅਪ੍ਰੈਲ ਵਿੱਚ ਸਿਰਸਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸਾਨਾਂ ਨੇ ਕਣਕ ਦੀ ਭਰਪੂਰ ਫ਼ਸਲ ਚੰਗੇ ਭਾਅ 'ਤੇ ਵੇਚੀ।",
    ),
    wrongCauses: [
      t(
        "Banks cut the interest rate on tractor loans in April.",
        "अप्रैल में बैंकों ने ट्रैक्टर ऋण की ब्याज दर घटा दी।",
        "ਅਪ੍ਰੈਲ ਵਿੱਚ ਬੈਂਕਾਂ ਨੇ ਟਰੈਕਟਰ ਕਰਜ਼ੇ ਦੀ ਵਿਆਜ ਦਰ ਘਟਾ ਦਿੱਤੀ।",
      ),
      t(
        "A large new jewellery showroom opened in Sirsa town in April.",
        "अप्रैल में सिरसा शहर में गहनों की एक बड़ी नई दुकान खुली।",
        "ਅਪ੍ਰੈਲ ਵਿੱਚ ਸਿਰਸਾ ਸ਼ਹਿਰ ਵਿੱਚ ਗਹਿਣਿਆਂ ਦੀ ਇੱਕ ਵੱਡੀ ਨਵੀਂ ਦੁਕਾਨ ਖੁੱਲ੍ਹੀ।",
      ),
      t(
        "Diesel became costlier across the state in April.",
        "अप्रैल में पूरे राज्य में डीज़ल महँगा हो गया।",
        "ਅਪ੍ਰੈਲ ਵਿੱਚ ਪੂਰੇ ਰਾਜ ਵਿੱਚ ਡੀਜ਼ਲ ਮਹਿੰਗਾ ਹੋ ਗਿਆ।",
      ),
    ],
    why: t(
      "A bumper wheat crop sold at good prices put a large sum of money in farmers' hands in April, which they spent both on new tractors and on gold jewellery; tractor buying did not drive jewellery sales, nor the other way round.",
      "अच्छे दामों पर बिकी भरपूर गेहूँ की फ़सल से अप्रैल में किसानों के हाथ में बहुत पैसा आया, जिसे उन्होंने नए ट्रैक्टरों पर भी खर्च किया और सोने के गहनों पर भी; ट्रैक्टरों की खरीद से गहने नहीं बिके, और न ही गहनों की बिक्री से ट्रैक्टर बिके।",
      "ਚੰਗੇ ਭਾਅ 'ਤੇ ਵਿਕੀ ਕਣਕ ਦੀ ਭਰਪੂਰ ਫ਼ਸਲ ਨਾਲ ਅਪ੍ਰੈਲ ਵਿੱਚ ਕਿਸਾਨਾਂ ਦੇ ਹੱਥ ਬਹੁਤ ਪੈਸਾ ਆਇਆ, ਜੋ ਉਨ੍ਹਾਂ ਨੇ ਨਵੇਂ ਟਰੈਕਟਰਾਂ 'ਤੇ ਵੀ ਖ਼ਰਚਿਆ ਅਤੇ ਸੋਨੇ ਦੇ ਗਹਿਣਿਆਂ 'ਤੇ ਵੀ; ਟਰੈਕਟਰਾਂ ਦੀ ਖ਼ਰੀਦ ਨਾਲ ਗਹਿਣੇ ਨਹੀਂ ਵਿਕੇ, ਅਤੇ ਨਾ ਹੀ ਗਹਿਣਿਆਂ ਦੀ ਵਿਕਰੀ ਨਾਲ ਟਰੈਕਟਰ ਵਿਕੇ।",
    ),
  },
  {
    id: "CAE2-CP009-CC-CHENNAI-SHOWERS",
    cp: "CAE-CP-009",
    difficulty: "HARD",
    effects: [
      t(
        "Household electricity bills in Chennai were lower this May than last May.",
        "इस मई चेन्नई में घरों के बिजली बिल पिछली मई से कम आए।",
        "ਇਸ ਮਈ ਚੇਨਈ ਵਿੱਚ ਘਰਾਂ ਦੇ ਬਿਜਲੀ ਬਿੱਲ ਪਿਛਲੀ ਮਈ ਨਾਲੋਂ ਘੱਟ ਆਏ।",
      ),
      t(
        "The lakes that supply water to Chennai held more water this May than last May.",
        "चेन्नई को पानी देने वाली झीलों में इस मई पिछली मई से अधिक पानी था।",
        "ਚੇਨਈ ਨੂੰ ਪਾਣੀ ਦੇਣ ਵਾਲੀਆਂ ਝੀਲਾਂ ਵਿੱਚ ਇਸ ਮਈ ਪਿਛਲੀ ਮਈ ਨਾਲੋਂ ਵੱਧ ਪਾਣੀ ਸੀ।",
      ),
    ],
    cause: t(
      "Chennai and its surrounding area had frequent heavy showers all through May this year.",
      "इस वर्ष पूरे मई महीने चेन्नई और उसके आसपास के क्षेत्र में बार-बार तेज़ बौछारें पड़ीं।",
      "ਇਸ ਸਾਲ ਪੂਰਾ ਮਈ ਮਹੀਨਾ ਚੇਨਈ ਅਤੇ ਉਸ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਇਲਾਕੇ ਵਿੱਚ ਵਾਰ-ਵਾਰ ਤੇਜ਼ ਬੁਛਾੜਾਂ ਪਈਆਂ।",
    ),
    wrongCauses: [
      t(
        "The power company cut the rate per unit for households from April.",
        "बिजली कंपनी ने अप्रैल से घरों के लिए प्रति यूनिट दर घटा दी।",
        "ਬਿਜਲੀ ਕੰਪਨੀ ਨੇ ਅਪ੍ਰੈਲ ਤੋਂ ਘਰਾਂ ਲਈ ਪ੍ਰਤੀ ਯੂਨਿਟ ਦਰ ਘਟਾ ਦਿੱਤੀ।",
      ),
      t(
        "A new plant that turns sea water into drinking water began supplying the city in May.",
        "समुद्री पानी को पीने योग्य बनाने वाले एक नए संयंत्र ने मई से शहर को पानी देना शुरू किया।",
        "ਸਮੁੰਦਰੀ ਪਾਣੀ ਨੂੰ ਪੀਣ ਯੋਗ ਬਣਾਉਣ ਵਾਲੇ ਇੱਕ ਨਵੇਂ ਕਾਰਖਾਨੇ ਨੇ ਮਈ ਤੋਂ ਸ਼ਹਿਰ ਨੂੰ ਪਾਣੀ ਦੇਣਾ ਸ਼ੁਰੂ ਕੀਤਾ।",
      ),
      t(
        "Many houses in the city put solar panels on their roofs.",
        "शहर के बहुत से घरों ने अपनी छतों पर सौर पैनल लगवाए।",
        "ਸ਼ਹਿਰ ਦੇ ਬਹੁਤ ਸਾਰੇ ਘਰਾਂ ਨੇ ਆਪਣੀਆਂ ਛੱਤਾਂ 'ਤੇ ਸੂਰਜੀ ਪੈਨਲ ਲਗਵਾਏ।",
      ),
    ],
    why: t(
      "Frequent showers kept the days cooler, so homes used less power for cooling and bills fell; the same rain flowed into the lakes and raised their level. Lower bills did not fill the lakes, and fuller lakes did not lower the bills.",
      "बार-बार की बौछारों से दिन ठंडे रहे, इसलिए घरों में ठंडक के लिए कम बिजली लगी और बिल घटे; उसी वर्षा का पानी झीलों में पहुँचा और उनका जलस्तर बढ़ा। बिल घटने से झीलें नहीं भरीं, और झीलें भरने से बिल नहीं घटे।",
      "ਵਾਰ-ਵਾਰ ਦੀਆਂ ਬੁਛਾੜਾਂ ਨਾਲ ਦਿਨ ਠੰਢੇ ਰਹੇ, ਇਸ ਲਈ ਘਰਾਂ ਵਿੱਚ ਠੰਢਕ ਲਈ ਘੱਟ ਬਿਜਲੀ ਲੱਗੀ ਅਤੇ ਬਿੱਲ ਘਟੇ; ਉਸੇ ਮੀਂਹ ਦਾ ਪਾਣੀ ਝੀਲਾਂ ਵਿੱਚ ਪਹੁੰਚਿਆ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਪਾਣੀ ਦਾ ਪੱਧਰ ਵਧਿਆ। ਬਿੱਲ ਘਟਣ ਨਾਲ ਝੀਲਾਂ ਨਹੀਂ ਭਰੀਆਂ, ਅਤੇ ਝੀਲਾਂ ਭਰਨ ਨਾਲ ਬਿੱਲ ਨਹੀਂ ਘਟੇ।",
    ),
  },
];
