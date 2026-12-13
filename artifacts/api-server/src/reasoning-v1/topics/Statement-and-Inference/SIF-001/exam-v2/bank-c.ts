/**
 * Statement & Inference exam-v2, bank C.
 * - SIF_V2_BANK_C: items for SIF-CP013 to SIF-CP017 (five per CP).
 * - SIF_V2_PASSAGES: banking-style passage inference sets (five graded claims each).
 * Hand-written in English, Hindi and Punjabi. Answers are derived from the flags.
 */
import type { SifV2Item, SifV2Passage } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const SIF_V2_BANK_C: readonly SifV2Item[] = [
  /* ------------------------------------------------------------ */
  /* SIF-CP013: sample vs whole; one place/time vs everywhere      */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP013-PUNE-COMMUTERS",
    cp: "SIF-CP013",
    difficulty: "EASY",
    statement: t(
      "In a survey of 500 passengers at Pune railway station, 320 said that they travel by train to their workplace every day.",
      "पुणे रेलवे स्टेशन पर 500 यात्रियों के सर्वेक्षण में 320 ने कहा कि वे प्रतिदिन रेलगाड़ी से अपने कार्यस्थल जाते हैं।",
      "ਪੁਣੇ ਰੇਲਵੇ ਸਟੇਸ਼ਨ 'ਤੇ 500 ਯਾਤਰੀਆਂ ਦੇ ਸਰਵੇਖਣ ਵਿੱਚ 320 ਨੇ ਕਿਹਾ ਕਿ ਉਹ ਹਰ ਰੋਜ਼ ਰੇਲਗੱਡੀ ਰਾਹੀਂ ਆਪਣੇ ਕੰਮ ਵਾਲੀ ਥਾਂ ਜਾਂਦੇ ਹਨ।",
    ),
    inferences: [
      {
        text: t(
          "More than half of the passengers surveyed said that they go to work by train every day.",
          "सर्वेक्षण में शामिल आधे से अधिक यात्रियों ने कहा कि वे प्रतिदिन रेलगाड़ी से काम पर जाते हैं।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਸ਼ਾਮਲ ਅੱਧੇ ਤੋਂ ਵੱਧ ਯਾਤਰੀਆਂ ਨੇ ਕਿਹਾ ਕਿ ਉਹ ਹਰ ਰੋਜ਼ ਰੇਲਗੱਡੀ ਰਾਹੀਂ ਕੰਮ 'ਤੇ ਜਾਂਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "Half of 500 is 250, and 320 passengers said they go to work by train daily, which is more than 250.",
          "500 का आधा 250 है, और 320 यात्रियों ने प्रतिदिन रेलगाड़ी से काम पर जाने की बात कही, जो 250 से अधिक है।",
          "500 ਦਾ ਅੱਧਾ 250 ਹੈ, ਅਤੇ 320 ਯਾਤਰੀਆਂ ਨੇ ਹਰ ਰੋਜ਼ ਰੇਲਗੱਡੀ ਰਾਹੀਂ ਕੰਮ 'ਤੇ ਜਾਣ ਦੀ ਗੱਲ ਕਹੀ, ਜੋ 250 ਤੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "Some passengers at Pune railway station say that they travel to their workplace by train every day.",
          "पुणे रेलवे स्टेशन के कुछ यात्री कहते हैं कि वे प्रतिदिन रेलगाड़ी से अपने कार्यस्थल जाते हैं।",
          "ਪੁਣੇ ਰੇਲਵੇ ਸਟੇਸ਼ਨ ਦੇ ਕੁਝ ਯਾਤਰੀ ਕਹਿੰਦੇ ਹਨ ਕਿ ਉਹ ਹਰ ਰੋਜ਼ ਰੇਲਗੱਡੀ ਰਾਹੀਂ ਆਪਣੇ ਕੰਮ ਵਾਲੀ ਥਾਂ ਜਾਂਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "320 passengers at the station said they do so, and 'some' needs only at least one such passenger.",
          "स्टेशन पर 320 यात्रियों ने ऐसा कहा है, और 'कुछ' के लिए कम से कम एक ऐसा यात्री होना ही पर्याप्त है।",
          "ਸਟੇਸ਼ਨ 'ਤੇ 320 ਯਾਤਰੀਆਂ ਨੇ ਅਜਿਹਾ ਕਿਹਾ ਹੈ, ਅਤੇ 'ਕੁਝ' ਲਈ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਅਜਿਹਾ ਯਾਤਰੀ ਹੋਣਾ ਹੀ ਕਾਫ਼ੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Most people in Pune travel to work by train every day.",
          "पुणे के अधिकतर लोग प्रतिदिन रेलगाड़ी से काम पर जाते हैं।",
          "ਪੁਣੇ ਦੇ ਜ਼ਿਆਦਾਤਰ ਲੋਕ ਹਰ ਰੋਜ਼ ਰੇਲਗੱਡੀ ਰਾਹੀਂ ਕੰਮ 'ਤੇ ਜਾਂਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Only 500 passengers at one railway station were asked; their answers cannot tell us about most people of the whole city.",
          "केवल एक रेलवे स्टेशन के 500 यात्रियों से पूछा गया था; उनके उत्तरों से पूरे शहर के अधिकतर लोगों के बारे में कुछ नहीं कहा जा सकता।",
          "ਸਿਰਫ਼ ਇੱਕ ਰੇਲਵੇ ਸਟੇਸ਼ਨ ਦੇ 500 ਯਾਤਰੀਆਂ ਤੋਂ ਪੁੱਛਿਆ ਗਿਆ ਸੀ; ਉਨ੍ਹਾਂ ਦੇ ਜਵਾਬਾਂ ਤੋਂ ਪੂਰੇ ਸ਼ਹਿਰ ਦੇ ਜ਼ਿਆਦਾਤਰ ਲੋਕਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਜਾ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Passengers at Pune station prefer the train because it is cheaper than the bus.",
          "पुणे स्टेशन के यात्री रेलगाड़ी को इसलिए पसंद करते हैं क्योंकि वह बस से सस्ती है।",
          "ਪੁਣੇ ਸਟੇਸ਼ਨ ਦੇ ਯਾਤਰੀ ਰੇਲਗੱਡੀ ਨੂੰ ਇਸ ਲਈ ਪਸੰਦ ਕਰਦੇ ਹਨ ਕਿਉਂਕਿ ਉਹ ਬੱਸ ਨਾਲੋਂ ਸਸਤੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement gives no reason for choosing the train and says nothing about bus fares.",
          "कथन रेलगाड़ी चुनने का कोई कारण नहीं बताता और बस के किराये के बारे में कुछ नहीं कहता।",
          "ਕਥਨ ਰੇਲਗੱਡੀ ਚੁਣਨ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਦਾ ਅਤੇ ਬੱਸ ਦੇ ਕਿਰਾਏ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP013-ANAEMIA-CAMP",
    cp: "SIF-CP013",
    difficulty: "MEDIUM",
    statement: t(
      "At a health camp held in three villages of Sangrur district last month, 60 of the 150 women who were tested were found to have anaemia.",
      "पिछले महीने संगरूर जिले के तीन गाँवों में लगे स्वास्थ्य शिविर में जाँची गई 150 महिलाओं में से 60 में खून की कमी पाई गई।",
      "ਪਿਛਲੇ ਮਹੀਨੇ ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਤਿੰਨ ਪਿੰਡਾਂ ਵਿੱਚ ਲੱਗੇ ਸਿਹਤ ਕੈਂਪ ਵਿੱਚ ਜਾਂਚੀਆਂ ਗਈਆਂ 150 ਔਰਤਾਂ ਵਿੱਚੋਂ 60 ਵਿੱਚ ਖ਼ੂਨ ਦੀ ਕਮੀ ਪਾਈ ਗਈ।",
    ),
    inferences: [
      {
        text: t(
          "Two-fifths of the women tested at the camp were found to have anaemia.",
          "शिविर में जाँची गई महिलाओं में से दो-पाँचवें भाग में खून की कमी पाई गई।",
          "ਕੈਂਪ ਵਿੱਚ ਜਾਂਚੀਆਂ ਗਈਆਂ ਔਰਤਾਂ ਵਿੱਚੋਂ ਦੋ-ਪੰਜਵੇਂ ਹਿੱਸੇ ਵਿੱਚ ਖ਼ੂਨ ਦੀ ਕਮੀ ਪਾਈ ਗਈ।",
        ),
        follows: true,
        why: t(
          "60 out of 150 is the same as 2 out of 5, that is, two-fifths of the women tested.",
          "150 में से 60 का अर्थ है 5 में से 2, अर्थात जाँची गई महिलाओं का दो-पाँचवाँ भाग।",
          "150 ਵਿੱਚੋਂ 60 ਦਾ ਅਰਥ ਹੈ 5 ਵਿੱਚੋਂ 2, ਭਾਵ ਜਾਂਚੀਆਂ ਗਈਆਂ ਔਰਤਾਂ ਦਾ ਦੋ-ਪੰਜਵਾਂ ਹਿੱਸਾ।",
        ),
      },
      {
        text: t(
          "There are women with anaemia in Sangrur district.",
          "संगरूर जिले में खून की कमी वाली महिलाएँ हैं।",
          "ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਖ਼ੂਨ ਦੀ ਕਮੀ ਵਾਲੀਆਂ ਔਰਤਾਂ ਹਨ।",
        ),
        follows: true,
        why: t(
          "The 60 women found anaemic were tested in villages of Sangrur district, so the district has at least these women with anaemia.",
          "जिन 60 महिलाओं में खून की कमी मिली, उनकी जाँच संगरूर जिले के गाँवों में हुई थी, इसलिए जिले में कम से कम ये महिलाएँ ऐसी हैं।",
          "ਜਿਨ੍ਹਾਂ 60 ਔਰਤਾਂ ਵਿੱਚ ਖ਼ੂਨ ਦੀ ਕਮੀ ਮਿਲੀ, ਉਨ੍ਹਾਂ ਦੀ ਜਾਂਚ ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਪਿੰਡਾਂ ਵਿੱਚ ਹੋਈ ਸੀ, ਇਸ ਲਈ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇਹ ਔਰਤਾਂ ਅਜਿਹੀਆਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Two-fifths of all the women in Sangrur district have anaemia.",
          "संगरूर जिले की सभी महिलाओं में से दो-पाँचवें भाग में खून की कमी है।",
          "ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹੇ ਦੀਆਂ ਸਾਰੀਆਂ ਔਰਤਾਂ ਵਿੱਚੋਂ ਦੋ-ਪੰਜਵੇਂ ਹਿੱਸੇ ਵਿੱਚ ਖ਼ੂਨ ਦੀ ਕਮੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Only 150 women from three villages were tested; this small group cannot give the share for the whole district.",
          "केवल तीन गाँवों की 150 महिलाओं की जाँच हुई; इतने छोटे समूह से पूरे जिले का अनुपात नहीं निकाला जा सकता।",
          "ਸਿਰਫ਼ ਤਿੰਨ ਪਿੰਡਾਂ ਦੀਆਂ 150 ਔਰਤਾਂ ਦੀ ਜਾਂਚ ਹੋਈ; ਇੰਨੇ ਛੋਟੇ ਸਮੂਹ ਤੋਂ ਪੂਰੇ ਜ਼ਿਲ੍ਹੇ ਦਾ ਅਨੁਪਾਤ ਨਹੀਂ ਕੱਢਿਆ ਜਾ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Anaemia is more common in these three villages than in other parts of Punjab.",
          "इन तीन गाँवों में खून की कमी पंजाब के अन्य भागों की तुलना में अधिक पाई जाती है।",
          "ਇਨ੍ਹਾਂ ਤਿੰਨ ਪਿੰਡਾਂ ਵਿੱਚ ਖ਼ੂਨ ਦੀ ਕਮੀ ਪੰਜਾਬ ਦੇ ਹੋਰ ਹਿੱਸਿਆਂ ਨਾਲੋਂ ਵੱਧ ਪਾਈ ਜਾਂਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement has figures for these three villages only, so no comparison with other places can be made.",
          "कथन में केवल इन तीन गाँवों के आँकड़े हैं, इसलिए किसी अन्य स्थान से तुलना नहीं की जा सकती।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ਤਿੰਨ ਪਿੰਡਾਂ ਦੇ ਅੰਕੜੇ ਹਨ, ਇਸ ਲਈ ਕਿਸੇ ਹੋਰ ਥਾਂ ਨਾਲ ਤੁਲਨਾ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP013-SWEET-SHOPS",
    cp: "SIF-CP013",
    difficulty: "MEDIUM",
    statement: t(
      "On the day food safety officials checked the main bazaar of Ambala, 18 of the 60 sweet shops there were found selling sweets past their use-by date.",
      "जिस दिन खाद्य सुरक्षा अधिकारियों ने अंबाला के मुख्य बाज़ार की जाँच की, उस दिन वहाँ की 60 मिठाई की दुकानों में से 18 पर उपयोग की अंतिम तिथि निकल चुकी मिठाइयाँ बिकती पाई गईं।",
      "ਜਿਸ ਦਿਨ ਖ਼ੁਰਾਕ ਸੁਰੱਖਿਆ ਅਧਿਕਾਰੀਆਂ ਨੇ ਅੰਬਾਲਾ ਦੇ ਮੁੱਖ ਬਾਜ਼ਾਰ ਦੀ ਜਾਂਚ ਕੀਤੀ, ਉਸ ਦਿਨ ਉੱਥੋਂ ਦੀਆਂ 60 ਮਠਿਆਈ ਦੀਆਂ ਦੁਕਾਨਾਂ ਵਿੱਚੋਂ 18 'ਤੇ ਵਰਤੋਂ ਦੀ ਆਖ਼ਰੀ ਮਿਤੀ ਲੰਘ ਚੁੱਕੀਆਂ ਮਠਿਆਈਆਂ ਵਿਕਦੀਆਂ ਮਿਲੀਆਂ।",
    ),
    inferences: [
      {
        text: t(
          "On the day of the check, three out of every ten sweet shops in the main bazaar were found selling such sweets.",
          "जाँच वाले दिन मुख्य बाज़ार की हर दस मिठाई की दुकानों में से तीन पर ऐसी मिठाइयाँ बिकती पाई गईं।",
          "ਜਾਂਚ ਵਾਲੇ ਦਿਨ ਮੁੱਖ ਬਾਜ਼ਾਰ ਦੀਆਂ ਹਰ ਦਸ ਮਠਿਆਈ ਦੀਆਂ ਦੁਕਾਨਾਂ ਵਿੱਚੋਂ ਤਿੰਨ 'ਤੇ ਅਜਿਹੀਆਂ ਮਠਿਆਈਆਂ ਵਿਕਦੀਆਂ ਮਿਲੀਆਂ।",
        ),
        follows: true,
        why: t(
          "18 out of 60 is the same as 3 out of 10, and this is said about the main bazaar on the day of the check.",
          "60 में से 18 का अर्थ है 10 में से 3, और यह बात जाँच वाले दिन मुख्य बाज़ार के बारे में ही कही गई है।",
          "60 ਵਿੱਚੋਂ 18 ਦਾ ਅਰਥ ਹੈ 10 ਵਿੱਚੋਂ 3, ਅਤੇ ਇਹ ਗੱਲ ਜਾਂਚ ਵਾਲੇ ਦਿਨ ਮੁੱਖ ਬਾਜ਼ਾਰ ਬਾਰੇ ਹੀ ਕਹੀ ਗਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "On the day of the check, some sweet shops in Ambala were selling sweets past their use-by date.",
          "जाँच वाले दिन अंबाला की कुछ मिठाई की दुकानों पर उपयोग की अंतिम तिथि निकल चुकी मिठाइयाँ बिक रही थीं।",
          "ਜਾਂਚ ਵਾਲੇ ਦਿਨ ਅੰਬਾਲਾ ਦੀਆਂ ਕੁਝ ਮਠਿਆਈ ਦੀਆਂ ਦੁਕਾਨਾਂ 'ਤੇ ਵਰਤੋਂ ਦੀ ਆਖ਼ਰੀ ਮਿਤੀ ਲੰਘ ਚੁੱਕੀਆਂ ਮਠਿਆਈਆਂ ਵਿਕ ਰਹੀਆਂ ਸਨ।",
        ),
        follows: true,
        why: t(
          "The 18 shops found at fault are in Ambala's main bazaar, so at least some shops in Ambala were doing this on that day.",
          "जिन 18 दुकानों में गड़बड़ी मिली, वे अंबाला के मुख्य बाज़ार में हैं, इसलिए उस दिन अंबाला की कम से कम कुछ दुकानें ऐसा कर रही थीं।",
          "ਜਿਨ੍ਹਾਂ 18 ਦੁਕਾਨਾਂ ਵਿੱਚ ਗੜਬੜ ਮਿਲੀ, ਉਹ ਅੰਬਾਲਾ ਦੇ ਮੁੱਖ ਬਾਜ਼ਾਰ ਵਿੱਚ ਹਨ, ਇਸ ਲਈ ਉਸ ਦਿਨ ਅੰਬਾਲਾ ਦੀਆਂ ਘੱਟੋ-ਘੱਟ ਕੁਝ ਦੁਕਾਨਾਂ ਅਜਿਹਾ ਕਰ ਰਹੀਆਂ ਸਨ।",
        ),
      },
      {
        text: t(
          "Three out of every ten sweet shops across Ambala sell sweets past their use-by date.",
          "पूरे अंबाला में हर दस मिठाई की दुकानों में से तीन उपयोग की अंतिम तिथि निकल चुकी मिठाइयाँ बेचती हैं।",
          "ਪੂਰੇ ਅੰਬਾਲਾ ਵਿੱਚ ਹਰ ਦਸ ਮਠਿਆਈ ਦੀਆਂ ਦੁਕਾਨਾਂ ਵਿੱਚੋਂ ਤਿੰਨ ਵਰਤੋਂ ਦੀ ਆਖ਼ਰੀ ਮਿਤੀ ਲੰਘ ਚੁੱਕੀਆਂ ਮਠਿਆਈਆਂ ਵੇਚਦੀਆਂ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Only the shops of the main bazaar were checked; the share for the whole city is not known.",
          "केवल मुख्य बाज़ार की दुकानों की जाँच हुई थी; पूरे शहर का अनुपात ज्ञात नहीं है।",
          "ਸਿਰਫ਼ ਮੁੱਖ ਬਾਜ਼ਾਰ ਦੀਆਂ ਦੁਕਾਨਾਂ ਦੀ ਜਾਂਚ ਹੋਈ ਸੀ; ਪੂਰੇ ਸ਼ਹਿਰ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The 18 shops found at fault sell sweets past their use-by date every day.",
          "जिन 18 दुकानों में गड़बड़ी मिली, वे हर दिन उपयोग की अंतिम तिथि निकल चुकी मिठाइयाँ बेचती हैं।",
          "ਜਿਨ੍ਹਾਂ 18 ਦੁਕਾਨਾਂ ਵਿੱਚ ਗੜਬੜ ਮਿਲੀ, ਉਹ ਹਰ ਰੋਜ਼ ਵਰਤੋਂ ਦੀ ਆਖ਼ਰੀ ਮਿਤੀ ਲੰਘ ਚੁੱਕੀਆਂ ਮਠਿਆਈਆਂ ਵੇਚਦੀਆਂ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The finding is about the day of the check only; it tells us nothing about other days.",
          "यह बात केवल जाँच वाले दिन की है; इससे अन्य दिनों के बारे में कुछ पता नहीं चलता।",
          "ਇਹ ਗੱਲ ਸਿਰਫ਼ ਜਾਂਚ ਵਾਲੇ ਦਿਨ ਦੀ ਹੈ; ਇਸ ਤੋਂ ਹੋਰ ਦਿਨਾਂ ਬਾਰੇ ਕੁਝ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP013-LIBRARY-CLASS",
    cp: "SIF-CP013",
    difficulty: "HARD",
    statement: t(
      "A study of 1,200 Class 10 students from 40 government schools in Haryana found that students who had one class a week in the school library scored, on average, 8 marks more in Hindi than students who did not. All 40 schools were in villages. The study was done in a single school year.",
      "हरियाणा के 40 सरकारी विद्यालयों के कक्षा 10 के 1,200 विद्यार्थियों पर किए गए एक अध्ययन में पाया गया कि जिन विद्यार्थियों की सप्ताह में एक कक्षा विद्यालय के पुस्तकालय में लगती थी, उन्होंने हिंदी में उन विद्यार्थियों की तुलना में औसतन 8 अंक अधिक प्राप्त किए जिनकी ऐसी कक्षा नहीं लगती थी। सभी 40 विद्यालय गाँवों में थे। यह अध्ययन एक ही शैक्षिक सत्र में किया गया।",
      "ਹਰਿਆਣਾ ਦੇ 40 ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਦੇ ਦਸਵੀਂ ਜਮਾਤ ਦੇ 1,200 ਵਿਦਿਆਰਥੀਆਂ ਉੱਤੇ ਕੀਤੇ ਇੱਕ ਅਧਿਐਨ ਵਿੱਚ ਪਤਾ ਲੱਗਾ ਕਿ ਜਿਨ੍ਹਾਂ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ਜਮਾਤ ਸਕੂਲ ਦੇ ਪੁਸਤਕਾਲੇ ਵਿੱਚ ਲੱਗਦੀ ਸੀ, ਉਨ੍ਹਾਂ ਨੇ ਹਿੰਦੀ ਵਿੱਚ ਉਨ੍ਹਾਂ ਵਿਦਿਆਰਥੀਆਂ ਨਾਲੋਂ ਔਸਤਨ 8 ਅੰਕ ਵੱਧ ਲਏ ਜਿਨ੍ਹਾਂ ਦੀ ਅਜਿਹੀ ਜਮਾਤ ਨਹੀਂ ਲੱਗਦੀ ਸੀ। ਸਾਰੇ 40 ਸਕੂਲ ਪਿੰਡਾਂ ਵਿੱਚ ਸਨ। ਇਹ ਅਧਿਐਨ ਇੱਕੋ ਵਿੱਦਿਅਕ ਸਾਲ ਵਿੱਚ ਕੀਤਾ ਗਿਆ।",
    ),
    inferences: [
      {
        text: t(
          "Among the students studied, those with a weekly library class had a higher average score in Hindi.",
          "अध्ययन में शामिल विद्यार्थियों में, साप्ताहिक पुस्तकालय कक्षा वाले विद्यार्थियों का हिंदी में औसत अंक अधिक था।",
          "ਅਧਿਐਨ ਵਿੱਚ ਸ਼ਾਮਲ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ, ਹਫ਼ਤਾਵਾਰੀ ਪੁਸਤਕਾਲਾ ਜਮਾਤ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਹਿੰਦੀ ਵਿੱਚ ਔਸਤ ਅੰਕ ਵੱਧ ਸਨ।",
        ),
        follows: true,
        why: t(
          "The study found that these students scored 8 marks more on average, which is a higher average score.",
          "अध्ययन में पाया गया कि इन विद्यार्थियों ने औसतन 8 अंक अधिक प्राप्त किए, अर्थात उनका औसत अधिक था।",
          "ਅਧਿਐਨ ਵਿੱਚ ਪਤਾ ਲੱਗਾ ਕਿ ਇਨ੍ਹਾਂ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਔਸਤਨ 8 ਅੰਕ ਵੱਧ ਲਏ, ਭਾਵ ਉਨ੍ਹਾਂ ਦਾ ਔਸਤ ਵੱਧ ਸੀ।",
        ),
      },
      {
        text: t(
          "No school from a town or a city was part of the study.",
          "किसी कस्बे या शहर का कोई विद्यालय इस अध्ययन में शामिल नहीं था।",
          "ਕਿਸੇ ਕਸਬੇ ਜਾਂ ਸ਼ਹਿਰ ਦਾ ਕੋਈ ਸਕੂਲ ਇਸ ਅਧਿਐਨ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The statement says that all 40 schools in the study were in villages.",
          "कथन कहता है कि अध्ययन के सभी 40 विद्यालय गाँवों में थे।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਅਧਿਐਨ ਦੇ ਸਾਰੇ 40 ਸਕੂਲ ਪਿੰਡਾਂ ਵਿੱਚ ਸਨ।",
        ),
      },
      {
        text: t(
          "Every student who had a weekly library class scored more in Hindi than every student who did not.",
          "साप्ताहिक पुस्तकालय कक्षा वाले हर विद्यार्थी ने हिंदी में ऐसी कक्षा न होने वाले हर विद्यार्थी से अधिक अंक प्राप्त किए।",
          "ਹਫ਼ਤਾਵਾਰੀ ਪੁਸਤਕਾਲਾ ਜਮਾਤ ਵਾਲੇ ਹਰ ਵਿਦਿਆਰਥੀ ਨੇ ਹਿੰਦੀ ਵਿੱਚ ਅਜਿਹੀ ਜਮਾਤ ਨਾ ਹੋਣ ਵਾਲੇ ਹਰ ਵਿਦਿਆਰਥੀ ਨਾਲੋਂ ਵੱਧ ਅੰਕ ਲਏ।",
        ),
        follows: false,
        why: t(
          "The statement speaks of an average; an average 8 marks higher does not mean that each such student scored higher than every other student.",
          "कथन औसत की बात करता है; औसत 8 अंक अधिक होने का अर्थ यह नहीं कि ऐसे हर विद्यार्थी ने हर दूसरे विद्यार्थी से अधिक अंक पाए।",
          "ਕਥਨ ਔਸਤ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ; ਔਸਤ 8 ਅੰਕ ਵੱਧ ਹੋਣ ਦਾ ਅਰਥ ਇਹ ਨਹੀਂ ਕਿ ਅਜਿਹੇ ਹਰ ਵਿਦਿਆਰਥੀ ਨੇ ਹਰ ਦੂਜੇ ਵਿਦਿਆਰਥੀ ਨਾਲੋਂ ਵੱਧ ਅੰਕ ਲਏ।",
        ),
      },
      {
        text: t(
          "Students in the city schools of Haryana would also gain about 8 marks in Hindi from a weekly library class.",
          "हरियाणा के शहरी विद्यालयों के विद्यार्थियों को भी साप्ताहिक पुस्तकालय कक्षा से हिंदी में लगभग 8 अंकों का लाभ होगा।",
          "ਹਰਿਆਣਾ ਦੇ ਸ਼ਹਿਰੀ ਸਕੂਲਾਂ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਵੀ ਹਫ਼ਤਾਵਾਰੀ ਪੁਸਤਕਾਲਾ ਜਮਾਤ ਨਾਲ ਹਿੰਦੀ ਵਿੱਚ ਲਗਭਗ 8 ਅੰਕਾਂ ਦਾ ਲਾਭ ਹੋਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Only village schools were studied, so the result cannot be stretched to city schools.",
          "केवल गाँवों के विद्यालयों का अध्ययन हुआ था, इसलिए इस परिणाम को शहरी विद्यालयों पर लागू नहीं किया जा सकता।",
          "ਸਿਰਫ਼ ਪਿੰਡਾਂ ਦੇ ਸਕੂਲਾਂ ਦਾ ਅਧਿਐਨ ਹੋਇਆ ਸੀ, ਇਸ ਲਈ ਇਸ ਨਤੀਜੇ ਨੂੰ ਸ਼ਹਿਰੀ ਸਕੂਲਾਂ 'ਤੇ ਲਾਗੂ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP013-STUBBLE-SATELLITE",
    cp: "SIF-CP013",
    difficulty: "HARD",
    statement: t(
      "Satellite checks made on the same dates in both years showed 310 cases of stubble burning in Bathinda district in 2025, against 520 in 2024. In neighbouring Mansa district, the cases on those dates rose from 280 in 2024 to 300 in 2025.",
      "दोनों वर्षों में समान तिथियों पर की गई उपग्रह जाँच में बठिंडा जिले में पराली जलाने के 2024 में 520 मामलों की तुलना में 2025 में 310 मामले दिखे। पड़ोसी मानसा जिले में उन्हीं तिथियों पर मामले 2024 में 280 से बढ़कर 2025 में 300 हो गए।",
      "ਦੋਵਾਂ ਸਾਲਾਂ ਵਿੱਚ ਇੱਕੋ ਮਿਤੀਆਂ 'ਤੇ ਕੀਤੀ ਉਪਗ੍ਰਹਿ ਜਾਂਚ ਵਿੱਚ ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਪਰਾਲੀ ਸਾੜਨ ਦੇ 2024 ਵਿੱਚ 520 ਮਾਮਲਿਆਂ ਦੇ ਮੁਕਾਬਲੇ 2025 ਵਿੱਚ 310 ਮਾਮਲੇ ਦਿਸੇ। ਗੁਆਂਢੀ ਮਾਨਸਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਉਨ੍ਹਾਂ ਹੀ ਮਿਤੀਆਂ 'ਤੇ ਮਾਮਲੇ 2024 ਵਿੱਚ 280 ਤੋਂ ਵਧ ਕੇ 2025 ਵਿੱਚ 300 ਹੋ ਗਏ।",
    ),
    inferences: [
      {
        text: t(
          "On the dates checked in 2025, Bathinda had more cases of stubble burning than Mansa.",
          "2025 में जाँच की गई तिथियों पर बठिंडा में मानसा से अधिक पराली जलाने के मामले थे।",
          "2025 ਵਿੱਚ ਜਾਂਚ ਕੀਤੀਆਂ ਮਿਤੀਆਂ 'ਤੇ ਬਠਿੰਡਾ ਵਿੱਚ ਮਾਨਸਾ ਨਾਲੋਂ ਵੱਧ ਪਰਾਲੀ ਸਾੜਨ ਦੇ ਮਾਮਲੇ ਸਨ।",
        ),
        follows: true,
        why: t(
          "In 2025, Bathinda had 310 cases and Mansa had 300, and 310 is more than 300.",
          "2025 में बठिंडा में 310 और मानसा में 300 मामले थे, और 310 संख्या 300 से अधिक है।",
          "2025 ਵਿੱਚ ਬਠਿੰਡਾ ਵਿੱਚ 310 ਅਤੇ ਮਾਨਸਾ ਵਿੱਚ 300 ਮਾਮਲੇ ਸਨ, ਅਤੇ 310 ਦੀ ਗਿਣਤੀ 300 ਤੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "On the dates checked, the two districts together had fewer cases in 2025 than in 2024.",
          "जाँच की गई तिथियों पर दोनों जिलों में मिलाकर 2025 में 2024 से कम मामले थे।",
          "ਜਾਂਚ ਕੀਤੀਆਂ ਮਿਤੀਆਂ 'ਤੇ ਦੋਵਾਂ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਮਿਲਾ ਕੇ 2025 ਵਿੱਚ 2024 ਨਾਲੋਂ ਘੱਟ ਮਾਮਲੇ ਸਨ।",
        ),
        follows: true,
        why: t(
          "Together the two districts had 520 + 280 = 800 cases in 2024 and 310 + 300 = 610 cases in 2025.",
          "दोनों जिलों में मिलाकर 2024 में 520 + 280 = 800 और 2025 में 310 + 300 = 610 मामले थे।",
          "ਦੋਵਾਂ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਮਿਲਾ ਕੇ 2024 ਵਿੱਚ 520 + 280 = 800 ਅਤੇ 2025 ਵਿੱਚ 310 + 300 = 610 ਮਾਮਲੇ ਸਨ।",
        ),
      },
      {
        text: t(
          "Stubble burning fell in every district of Punjab in 2025.",
          "2025 में पंजाब के हर जिले में पराली जलाने की घटनाएँ घटीं।",
          "2025 ਵਿੱਚ ਪੰਜਾਬ ਦੇ ਹਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਪਰਾਲੀ ਸਾੜਨ ਦੀਆਂ ਘਟਨਾਵਾਂ ਘਟੀਆਂ।",
        ),
        follows: false,
        why: t(
          "Only two districts are described, and in one of them, Mansa, the cases actually rose.",
          "कथन में केवल दो जिलों का वर्णन है, और उनमें से एक, मानसा, में तो मामले बढ़े हैं।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਦੋ ਜ਼ਿਲ੍ਹਿਆਂ ਦਾ ਵੇਰਵਾ ਹੈ, ਅਤੇ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੱਕ, ਮਾਨਸਾ, ਵਿੱਚ ਤਾਂ ਮਾਮਲੇ ਵਧੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Bathinda will have fewer than 310 cases of stubble burning in 2026.",
          "2026 में बठिंडा में पराली जलाने के 310 से कम मामले होंगे।",
          "2026 ਵਿੱਚ ਬਠਿੰਡਾ ਵਿੱਚ ਪਰਾਲੀ ਸਾੜਨ ਦੇ 310 ਤੋਂ ਘੱਟ ਮਾਮਲੇ ਹੋਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The figures cover only 2024 and 2025; a fall in one year does not tell us what will happen the next year.",
          "आँकड़े केवल 2024 और 2025 के हैं; एक वर्ष की कमी से यह पता नहीं चलता कि अगले वर्ष क्या होगा।",
          "ਅੰਕੜੇ ਸਿਰਫ਼ 2024 ਅਤੇ 2025 ਦੇ ਹਨ; ਇੱਕ ਸਾਲ ਦੀ ਕਮੀ ਤੋਂ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਅਗਲੇ ਸਾਲ ਕੀ ਹੋਵੇਗਾ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------ */
  /* SIF-CP014: time order; sequence does not prove cause          */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP014-STREET-LIGHTS",
    cp: "SIF-CP014",
    difficulty: "EASY",
    statement: t(
      "The municipal corporation finished repairing the street lights of Sector 22 a week before the festival season began.",
      "नगर निगम ने त्योहारों का मौसम शुरू होने से एक सप्ताह पहले सेक्टर 22 की सड़क की बत्तियों की मरम्मत पूरी कर ली।",
      "ਨਗਰ ਨਿਗਮ ਨੇ ਤਿਉਹਾਰਾਂ ਦਾ ਮੌਸਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਇੱਕ ਹਫ਼ਤਾ ਪਹਿਲਾਂ ਸੈਕਟਰ 22 ਦੀਆਂ ਸੜਕੀ ਬੱਤੀਆਂ ਦੀ ਮੁਰੰਮਤ ਪੂਰੀ ਕਰ ਲਈ।",
    ),
    inferences: [
      {
        text: t(
          "The repair of the street lights of Sector 22 was over before the festival season started.",
          "सेक्टर 22 की सड़क की बत्तियों की मरम्मत त्योहारों का मौसम शुरू होने से पहले पूरी हो गई थी।",
          "ਸੈਕਟਰ 22 ਦੀਆਂ ਸੜਕੀ ਬੱਤੀਆਂ ਦੀ ਮੁਰੰਮਤ ਤਿਉਹਾਰਾਂ ਦਾ ਮੌਸਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਪੂਰੀ ਹੋ ਗਈ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The statement says the repair was finished a week before the festival season began.",
          "कथन कहता है कि मरम्मत त्योहारों का मौसम शुरू होने से एक सप्ताह पहले पूरी हो गई थी।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਮੁਰੰਮਤ ਤਿਉਹਾਰਾਂ ਦਾ ਮੌਸਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਇੱਕ ਹਫ਼ਤਾ ਪਹਿਲਾਂ ਪੂਰੀ ਹੋ ਗਈ ਸੀ।",
        ),
      },
      {
        text: t(
          "The municipal corporation carried out repair work on street lights in Sector 22.",
          "नगर निगम ने सेक्टर 22 में सड़क की बत्तियों की मरम्मत का काम किया।",
          "ਨਗਰ ਨਿਗਮ ਨੇ ਸੈਕਟਰ 22 ਵਿੱਚ ਸੜਕੀ ਬੱਤੀਆਂ ਦੀ ਮੁਰੰਮਤ ਦਾ ਕੰਮ ਕੀਤਾ।",
        ),
        follows: true,
        why: t(
          "This only restates the statement: the corporation repaired the street lights of Sector 22.",
          "यह कथन को ही दूसरे शब्दों में कहता है: निगम ने सेक्टर 22 की सड़क की बत्तियों की मरम्मत की।",
          "ਇਹ ਕਥਨ ਨੂੰ ਹੀ ਹੋਰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਕਹਿੰਦਾ ਹੈ: ਨਿਗਮ ਨੇ ਸੈਕਟਰ 22 ਦੀਆਂ ਸੜਕੀ ਬੱਤੀਆਂ ਦੀ ਮੁਰੰਮਤ ਕੀਤੀ।",
        ),
      },
      {
        text: t(
          "The repair work was finished after the festival season had begun.",
          "मरम्मत का काम त्योहारों का मौसम शुरू होने के बाद पूरा हुआ।",
          "ਮੁਰੰਮਤ ਦਾ ਕੰਮ ਤਿਉਹਾਰਾਂ ਦਾ ਮੌਸਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਬਾਅਦ ਪੂਰਾ ਹੋਇਆ।",
        ),
        follows: false,
        why: t(
          "This reverses the order given in the statement, where the repair was finished a week before the season began.",
          "यह कथन में दिए गए क्रम को उलट देता है; कथन के अनुसार मरम्मत मौसम शुरू होने से एक सप्ताह पहले पूरी हुई।",
          "ਇਹ ਕਥਨ ਵਿੱਚ ਦਿੱਤੇ ਕ੍ਰਮ ਨੂੰ ਉਲਟ ਦਿੰਦਾ ਹੈ; ਕਥਨ ਅਨੁਸਾਰ ਮੁਰੰਮਤ ਮੌਸਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਇੱਕ ਹਫ਼ਤਾ ਪਹਿਲਾਂ ਪੂਰੀ ਹੋਈ।",
        ),
      },
      {
        text: t(
          "The street lights of other sectors were also repaired before the festival season.",
          "अन्य सेक्टरों की सड़क की बत्तियों की मरम्मत भी त्योहारों के मौसम से पहले हुई।",
          "ਹੋਰ ਸੈਕਟਰਾਂ ਦੀਆਂ ਸੜਕੀ ਬੱਤੀਆਂ ਦੀ ਮੁਰੰਮਤ ਵੀ ਤਿਉਹਾਰਾਂ ਦੇ ਮੌਸਮ ਤੋਂ ਪਹਿਲਾਂ ਹੋਈ।",
        ),
        follows: false,
        why: t(
          "The statement speaks only of Sector 22; we know nothing about other sectors.",
          "कथन केवल सेक्टर 22 की बात करता है; अन्य सेक्टरों के बारे में हमें कुछ पता नहीं।",
          "ਕਥਨ ਸਿਰਫ਼ ਸੈਕਟਰ 22 ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ; ਹੋਰ ਸੈਕਟਰਾਂ ਬਾਰੇ ਸਾਨੂੰ ਕੁਝ ਪਤਾ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP014-RAMPURA-SATURDAY",
    cp: "SIF-CP014",
    difficulty: "MEDIUM",
    statement: t(
      "The bank branch in Rampura began opening on Saturdays in January, and from January to March it opened 40 more new savings accounts than it had from October to December.",
      "रामपुरा की बैंक शाखा जनवरी से शनिवार को भी खुलने लगी, और जनवरी से मार्च के बीच उसने अक्टूबर से दिसंबर की तुलना में 40 अधिक नए बचत खाते खोले।",
      "ਰਾਮਪੁਰਾ ਦੀ ਬੈਂਕ ਸ਼ਾਖਾ ਜਨਵਰੀ ਤੋਂ ਸ਼ਨੀਵਾਰ ਨੂੰ ਵੀ ਖੁੱਲ੍ਹਣ ਲੱਗੀ, ਅਤੇ ਜਨਵਰੀ ਤੋਂ ਮਾਰਚ ਦੌਰਾਨ ਉਸ ਨੇ ਅਕਤੂਬਰ ਤੋਂ ਦਸੰਬਰ ਦੇ ਮੁਕਾਬਲੇ 40 ਵੱਧ ਨਵੇਂ ਬੱਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ।",
    ),
    inferences: [
      {
        text: t(
          "The branch opened more new savings accounts from January to March than from October to December.",
          "शाखा ने अक्टूबर से दिसंबर की तुलना में जनवरी से मार्च के बीच अधिक नए बचत खाते खोले।",
          "ਸ਼ਾਖਾ ਨੇ ਅਕਤੂਬਰ ਤੋਂ ਦਸੰਬਰ ਦੇ ਮੁਕਾਬਲੇ ਜਨਵਰੀ ਤੋਂ ਮਾਰਚ ਦੌਰਾਨ ਵੱਧ ਨਵੇਂ ਬੱਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ।",
        ),
        follows: true,
        why: t(
          "The statement says the branch opened 40 more new savings accounts in January to March.",
          "कथन कहता है कि शाखा ने जनवरी से मार्च के बीच 40 अधिक नए बचत खाते खोले।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਸ਼ਾਖਾ ਨੇ ਜਨਵਰੀ ਤੋਂ ਮਾਰਚ ਦੌਰਾਨ 40 ਵੱਧ ਨਵੇਂ ਬੱਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ।",
        ),
      },
      {
        text: t(
          "Before January, the branch did not open on Saturdays.",
          "जनवरी से पहले शाखा शनिवार को नहीं खुलती थी।",
          "ਜਨਵਰੀ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ਾਖਾ ਸ਼ਨੀਵਾਰ ਨੂੰ ਨਹੀਂ ਖੁੱਲ੍ਹਦੀ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The branch 'began' opening on Saturdays in January, which means it was not doing so earlier.",
          "शाखा जनवरी से शनिवार को खुलने 'लगी', जिसका अर्थ है कि पहले वह ऐसा नहीं करती थी।",
          "ਸ਼ਾਖਾ ਜਨਵਰੀ ਤੋਂ ਸ਼ਨੀਵਾਰ ਨੂੰ ਖੁੱਲ੍ਹਣ 'ਲੱਗੀ', ਜਿਸ ਦਾ ਅਰਥ ਹੈ ਕਿ ਪਹਿਲਾਂ ਉਹ ਅਜਿਹਾ ਨਹੀਂ ਕਰਦੀ ਸੀ।",
        ),
      },
      {
        text: t(
          "Opening on Saturdays was the reason for the rise in new savings accounts.",
          "शनिवार को शाखा खुलना ही नए बचत खातों में वृद्धि का कारण था।",
          "ਸ਼ਨੀਵਾਰ ਨੂੰ ਸ਼ਾਖਾ ਖੁੱਲ੍ਹਣਾ ਹੀ ਨਵੇਂ ਬੱਚਤ ਖਾਤਿਆਂ ਵਿੱਚ ਵਾਧੇ ਦਾ ਕਾਰਨ ਸੀ।",
        ),
        follows: false,
        why: t(
          "One event came before the other, but the statement does not say that the first caused the second; there may be other reasons.",
          "एक घटना दूसरी से पहले हुई, पर कथन यह नहीं कहता कि पहली के कारण दूसरी हुई; दूसरे कारण भी हो सकते हैं।",
          "ਇੱਕ ਘਟਨਾ ਦੂਜੀ ਤੋਂ ਪਹਿਲਾਂ ਹੋਈ, ਪਰ ਕਥਨ ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਪਹਿਲੀ ਕਾਰਨ ਦੂਜੀ ਹੋਈ; ਹੋਰ ਕਾਰਨ ਵੀ ਹੋ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "The branch opened 40 new savings accounts from January to March.",
          "शाखा ने जनवरी से मार्च के बीच 40 नए बचत खाते खोले।",
          "ਸ਼ਾਖਾ ਨੇ ਜਨਵਰੀ ਤੋਂ ਮਾਰਚ ਦੌਰਾਨ 40 ਨਵੇਂ ਬੱਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ।",
        ),
        follows: false,
        why: t(
          "The figure 40 is the increase over October to December, not the total number of accounts opened from January to March.",
          "40 की संख्या अक्टूबर से दिसंबर की तुलना में हुई बढ़ोतरी है, जनवरी से मार्च में खुले कुल खातों की संख्या नहीं।",
          "40 ਦੀ ਗਿਣਤੀ ਅਕਤੂਬਰ ਤੋਂ ਦਸੰਬਰ ਦੇ ਮੁਕਾਬਲੇ ਹੋਇਆ ਵਾਧਾ ਹੈ, ਜਨਵਰੀ ਤੋਂ ਮਾਰਚ ਵਿੱਚ ਖੁੱਲ੍ਹੇ ਕੁੱਲ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP014-ROHTAK-QUEUE",
    cp: "SIF-CP014",
    difficulty: "MEDIUM",
    statement: t(
      "Two weeks after the district hospital in Rohtak started a separate queue for senior citizens, the average waiting time at the registration window of its outpatient department fell from 50 minutes to 30 minutes.",
      "रोहतक के जिला अस्पताल में वरिष्ठ नागरिकों के लिए अलग कतार शुरू होने के दो सप्ताह बाद उसके बाह्य रोगी विभाग की पर्ची खिड़की पर औसत प्रतीक्षा समय 50 मिनट से घटकर 30 मिनट रह गया।",
      "ਰੋਹਤਕ ਦੇ ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ ਵਿੱਚ ਬਜ਼ੁਰਗ ਨਾਗਰਿਕਾਂ ਲਈ ਵੱਖਰੀ ਕਤਾਰ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਦੋ ਹਫ਼ਤੇ ਬਾਅਦ ਉਸ ਦੇ ਬਾਹਰੀ ਮਰੀਜ਼ ਵਿਭਾਗ ਦੀ ਪਰਚੀ ਖਿੜਕੀ 'ਤੇ ਔਸਤ ਉਡੀਕ ਸਮਾਂ 50 ਮਿੰਟ ਤੋਂ ਘਟ ਕੇ 30 ਮਿੰਟ ਰਹਿ ਗਿਆ।",
    ),
    inferences: [
      {
        text: t(
          "The separate queue for senior citizens was started before the waiting time came down to 30 minutes.",
          "प्रतीक्षा समय 30 मिनट होने से पहले ही वरिष्ठ नागरिकों के लिए अलग कतार शुरू हो चुकी थी।",
          "ਉਡੀਕ ਸਮਾਂ 30 ਮਿੰਟ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਬਜ਼ੁਰਗ ਨਾਗਰਿਕਾਂ ਲਈ ਵੱਖਰੀ ਕਤਾਰ ਸ਼ੁਰੂ ਹੋ ਚੁੱਕੀ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The fall in waiting time was seen two weeks after the separate queue was started, so the queue came first.",
          "प्रतीक्षा समय में कमी अलग कतार शुरू होने के दो सप्ताह बाद देखी गई, इसलिए कतार पहले शुरू हुई।",
          "ਉਡੀਕ ਸਮੇਂ ਵਿੱਚ ਕਮੀ ਵੱਖਰੀ ਕਤਾਰ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਦੋ ਹਫ਼ਤੇ ਬਾਅਦ ਵੇਖੀ ਗਈ, ਇਸ ਲਈ ਕਤਾਰ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਹੋਈ।",
        ),
      },
      {
        text: t(
          "The average waiting time at the registration window came down by 20 minutes.",
          "पर्ची खिड़की पर औसत प्रतीक्षा समय 20 मिनट कम हो गया।",
          "ਪਰਚੀ ਖਿੜਕੀ 'ਤੇ ਔਸਤ ਉਡੀਕ ਸਮਾਂ 20 ਮਿੰਟ ਘਟ ਗਿਆ।",
        ),
        follows: true,
        why: t(
          "The average fell from 50 minutes to 30 minutes, and 50 minus 30 is 20.",
          "औसत समय 50 मिनट से घटकर 30 मिनट हुआ, और 50 में से 30 घटाने पर 20 बचता है।",
          "ਔਸਤ ਸਮਾਂ 50 ਮਿੰਟ ਤੋਂ ਘਟ ਕੇ 30 ਮਿੰਟ ਹੋਇਆ, ਅਤੇ 50 ਵਿੱਚੋਂ 30 ਘਟਾਉਣ 'ਤੇ 20 ਬਚਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The separate queue alone brought down the waiting time at the window.",
          "खिड़की पर प्रतीक्षा समय केवल अलग कतार के कारण ही घटा।",
          "ਖਿੜਕੀ 'ਤੇ ਉਡੀਕ ਸਮਾਂ ਸਿਰਫ਼ ਵੱਖਰੀ ਕਤਾਰ ਕਾਰਨ ਹੀ ਘਟਿਆ।",
        ),
        follows: false,
        why: t(
          "The statement only gives the order of the two events; it does not say what caused the fall, let alone that one step alone caused it.",
          "कथन केवल दोनों घटनाओं का क्रम बताता है; वह यह नहीं बताता कि कमी किस कारण हुई, और यह तो बिल्कुल नहीं कि केवल एक कदम से हुई।",
          "ਕਥਨ ਸਿਰਫ਼ ਦੋਵਾਂ ਘਟਨਾਵਾਂ ਦਾ ਕ੍ਰਮ ਦੱਸਦਾ ਹੈ; ਉਹ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਕਮੀ ਕਿਸ ਕਾਰਨ ਹੋਈ, ਅਤੇ ਇਹ ਤਾਂ ਬਿਲਕੁਲ ਨਹੀਂ ਕਿ ਸਿਰਫ਼ ਇੱਕ ਕਦਮ ਨਾਲ ਹੋਈ।",
        ),
      },
      {
        text: t(
          "Senior citizens now wait less than 30 minutes on average at the window.",
          "वरिष्ठ नागरिकों को अब खिड़की पर औसतन 30 मिनट से कम प्रतीक्षा करनी पड़ती है।",
          "ਬਜ਼ੁਰਗ ਨਾਗਰਿਕਾਂ ਨੂੰ ਹੁਣ ਖਿੜਕੀ 'ਤੇ ਔਸਤਨ 30 ਮਿੰਟ ਤੋਂ ਘੱਟ ਉਡੀਕ ਕਰਨੀ ਪੈਂਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The 30 minutes is the average for everyone at the window; the statement gives no separate figure for senior citizens.",
          "30 मिनट खिड़की पर आने वाले सभी लोगों का औसत है; कथन वरिष्ठ नागरिकों के लिए अलग आँकड़ा नहीं देता।",
          "30 ਮਿੰਟ ਖਿੜਕੀ 'ਤੇ ਆਉਣ ਵਾਲੇ ਸਾਰੇ ਲੋਕਾਂ ਦਾ ਔਸਤ ਹੈ; ਕਥਨ ਬਜ਼ੁਰਗ ਨਾਗਰਿਕਾਂ ਲਈ ਵੱਖਰਾ ਅੰਕੜਾ ਨਹੀਂ ਦਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP014-PATIALA-FARES",
    cp: "SIF-CP014",
    difficulty: "HARD",
    statement: t(
      "The state transport department raised bus fares on 1 June. On 15 June, two private operators started new bus services between Patiala and Sangrur. The number of people travelling daily by government buses between these two cities, which was 9,000 in May, fell to 7,500 in July.",
      "राज्य परिवहन विभाग ने 1 जून को बस किराया बढ़ाया। 15 जून को दो निजी बस संचालकों ने पटियाला और संगरूर के बीच नई बस सेवाएँ शुरू कीं। इन दोनों शहरों के बीच सरकारी बसों से प्रतिदिन यात्रा करने वालों की संख्या, जो मई में 9,000 थी, जुलाई में घटकर 7,500 रह गई।",
      "ਰਾਜ ਆਵਾਜਾਈ ਵਿਭਾਗ ਨੇ 1 ਜੂਨ ਨੂੰ ਬੱਸ ਕਿਰਾਇਆ ਵਧਾਇਆ। 15 ਜੂਨ ਨੂੰ ਦੋ ਨਿੱਜੀ ਬੱਸ ਸੰਚਾਲਕਾਂ ਨੇ ਪਟਿਆਲਾ ਅਤੇ ਸੰਗਰੂਰ ਵਿਚਕਾਰ ਨਵੀਆਂ ਬੱਸ ਸੇਵਾਵਾਂ ਸ਼ੁਰੂ ਕੀਤੀਆਂ। ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਸ਼ਹਿਰਾਂ ਵਿਚਕਾਰ ਸਰਕਾਰੀ ਬੱਸਾਂ ਰਾਹੀਂ ਰੋਜ਼ਾਨਾ ਸਫ਼ਰ ਕਰਨ ਵਾਲਿਆਂ ਦੀ ਗਿਣਤੀ, ਜੋ ਮਈ ਵਿੱਚ 9,000 ਸੀ, ਜੁਲਾਈ ਵਿੱਚ ਘਟ ਕੇ 7,500 ਰਹਿ ਗਈ।",
    ),
    inferences: [
      {
        text: t(
          "The fare rise came before the private bus services between Patiala and Sangrur started.",
          "किराया बढ़ने की घटना पटियाला और संगरूर के बीच निजी बस सेवाएँ शुरू होने से पहले हुई।",
          "ਕਿਰਾਇਆ ਵਧਣ ਦੀ ਘਟਨਾ ਪਟਿਆਲਾ ਅਤੇ ਸੰਗਰੂਰ ਵਿਚਕਾਰ ਨਿੱਜੀ ਬੱਸ ਸੇਵਾਵਾਂ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਹੋਈ।",
        ),
        follows: true,
        why: t(
          "Fares were raised on 1 June and the private services started on 15 June.",
          "किराया 1 जून को बढ़ा और निजी सेवाएँ 15 जून को शुरू हुईं।",
          "ਕਿਰਾਇਆ 1 ਜੂਨ ਨੂੰ ਵਧਿਆ ਅਤੇ ਨਿੱਜੀ ਸੇਵਾਵਾਂ 15 ਜੂਨ ਨੂੰ ਸ਼ੁਰੂ ਹੋਈਆਂ।",
        ),
      },
      {
        text: t(
          "In July, government buses between the two cities carried 1,500 fewer passengers a day than in May.",
          "जुलाई में दोनों शहरों के बीच सरकारी बसों में मई की तुलना में प्रतिदिन 1,500 कम यात्री गए।",
          "ਜੁਲਾਈ ਵਿੱਚ ਦੋਵਾਂ ਸ਼ਹਿਰਾਂ ਵਿਚਕਾਰ ਸਰਕਾਰੀ ਬੱਸਾਂ ਵਿੱਚ ਮਈ ਦੇ ਮੁਕਾਬਲੇ ਰੋਜ਼ਾਨਾ 1,500 ਘੱਟ ਯਾਤਰੀ ਗਏ।",
        ),
        follows: true,
        why: t(
          "The daily number fell from 9,000 in May to 7,500 in July, a drop of 1,500.",
          "प्रतिदिन की संख्या मई के 9,000 से घटकर जुलाई में 7,500 हुई, यानी 1,500 की कमी।",
          "ਰੋਜ਼ਾਨਾ ਗਿਣਤੀ ਮਈ ਦੇ 9,000 ਤੋਂ ਘਟ ਕੇ ਜੁਲਾਈ ਵਿੱਚ 7,500 ਹੋਈ, ਭਾਵ 1,500 ਦੀ ਕਮੀ।",
        ),
      },
      {
        text: t(
          "The fall in passengers on government buses was caused only by the fare rise.",
          "सरकारी बसों में यात्रियों की कमी केवल किराया बढ़ने के कारण हुई।",
          "ਸਰਕਾਰੀ ਬੱਸਾਂ ਵਿੱਚ ਯਾਤਰੀਆਂ ਦੀ ਕਮੀ ਸਿਰਫ਼ ਕਿਰਾਇਆ ਵਧਣ ਕਾਰਨ ਹੋਈ।",
        ),
        follows: false,
        why: t(
          "Both the fare rise and the new private services came before the fall; the statement does not say which of them, if either, caused it.",
          "किराया बढ़ना और नई निजी सेवाएँ, दोनों ही कमी से पहले हुए; कथन यह नहीं बताता कि इनमें से किसके कारण, या किसी के कारण भी, कमी हुई।",
          "ਕਿਰਾਇਆ ਵਧਣਾ ਅਤੇ ਨਵੀਆਂ ਨਿੱਜੀ ਸੇਵਾਵਾਂ, ਦੋਵੇਂ ਹੀ ਕਮੀ ਤੋਂ ਪਹਿਲਾਂ ਹੋਏ; ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸ ਕਾਰਨ, ਜਾਂ ਕਿਸੇ ਕਾਰਨ ਵੀ, ਕਮੀ ਹੋਈ।",
        ),
      },
      {
        text: t(
          "The private operators started their services because the government had raised bus fares.",
          "निजी संचालकों ने अपनी सेवाएँ इसलिए शुरू कीं क्योंकि सरकार ने बस किराया बढ़ा दिया था।",
          "ਨਿੱਜੀ ਸੰਚਾਲਕਾਂ ਨੇ ਆਪਣੀਆਂ ਸੇਵਾਵਾਂ ਇਸ ਲਈ ਸ਼ੁਰੂ ਕੀਤੀਆਂ ਕਿਉਂਕਿ ਸਰਕਾਰ ਨੇ ਬੱਸ ਕਿਰਾਇਆ ਵਧਾ ਦਿੱਤਾ ਸੀ।",
        ),
        follows: false,
        why: t(
          "The fare rise came first, but coming first does not make it the reason; the statement gives no reason for the private services.",
          "किराया पहले बढ़ा, पर पहले होने से वह कारण नहीं बन जाता; कथन निजी सेवाओं का कोई कारण नहीं बताता।",
          "ਕਿਰਾਇਆ ਪਹਿਲਾਂ ਵਧਿਆ, ਪਰ ਪਹਿਲਾਂ ਹੋਣ ਨਾਲ ਉਹ ਕਾਰਨ ਨਹੀਂ ਬਣ ਜਾਂਦਾ; ਕਥਨ ਨਿੱਜੀ ਸੇਵਾਵਾਂ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP014-OFFICE-POSTINGS",
    cp: "SIF-CP014",
    difficulty: "HARD",
    statement: t(
      "Arjun was appointed to the district statistics office in 2019. Pooja was appointed to the same office two years after Arjun and one year before Harpreet. Harpreet was promoted in 2024, one year before Pooja.",
      "अर्जुन की नियुक्ति 2019 में जिला सांख्यिकी कार्यालय में हुई। पूजा की नियुक्ति उसी कार्यालय में अर्जुन से दो वर्ष बाद और हरप्रीत से एक वर्ष पहले हुई। हरप्रीत की पदोन्नति 2024 में हुई, जो पूजा की पदोन्नति से एक वर्ष पहले थी।",
      "ਅਰਜੁਨ ਦੀ ਨਿਯੁਕਤੀ 2019 ਵਿੱਚ ਜ਼ਿਲ੍ਹਾ ਅੰਕੜਾ ਦਫ਼ਤਰ ਵਿੱਚ ਹੋਈ। ਪੂਜਾ ਦੀ ਨਿਯੁਕਤੀ ਉਸੇ ਦਫ਼ਤਰ ਵਿੱਚ ਅਰਜੁਨ ਤੋਂ ਦੋ ਸਾਲ ਬਾਅਦ ਅਤੇ ਹਰਪ੍ਰੀਤ ਤੋਂ ਇੱਕ ਸਾਲ ਪਹਿਲਾਂ ਹੋਈ। ਹਰਪ੍ਰੀਤ ਦੀ ਤਰੱਕੀ 2024 ਵਿੱਚ ਹੋਈ, ਜੋ ਪੂਜਾ ਦੀ ਤਰੱਕੀ ਤੋਂ ਇੱਕ ਸਾਲ ਪਹਿਲਾਂ ਸੀ।",
    ),
    inferences: [
      {
        text: t(
          "Harpreet was appointed to the office in 2022.",
          "हरप्रीत की नियुक्ति कार्यालय में 2022 में हुई।",
          "ਹਰਪ੍ਰੀਤ ਦੀ ਨਿਯੁਕਤੀ ਦਫ਼ਤਰ ਵਿੱਚ 2022 ਵਿੱਚ ਹੋਈ।",
        ),
        follows: true,
        why: t(
          "Pooja was appointed two years after 2019, that is in 2021, and Harpreet one year after Pooja, that is in 2022.",
          "पूजा की नियुक्ति 2019 के दो वर्ष बाद यानी 2021 में हुई, और हरप्रीत की पूजा से एक वर्ष बाद यानी 2022 में।",
          "ਪੂਜਾ ਦੀ ਨਿਯੁਕਤੀ 2019 ਤੋਂ ਦੋ ਸਾਲ ਬਾਅਦ ਭਾਵ 2021 ਵਿੱਚ ਹੋਈ, ਅਤੇ ਹਰਪ੍ਰੀਤ ਦੀ ਪੂਜਾ ਤੋਂ ਇੱਕ ਸਾਲ ਬਾਅਦ ਭਾਵ 2022 ਵਿੱਚ।",
        ),
      },
      {
        text: t(
          "Pooja was promoted four years after being appointed to the office.",
          "पूजा की पदोन्नति कार्यालय में नियुक्ति के चार वर्ष बाद हुई।",
          "ਪੂਜਾ ਦੀ ਤਰੱਕੀ ਦਫ਼ਤਰ ਵਿੱਚ ਨਿਯੁਕਤੀ ਤੋਂ ਚਾਰ ਸਾਲ ਬਾਅਦ ਹੋਈ।",
        ),
        follows: true,
        why: t(
          "Pooja was appointed in 2021 and promoted one year after Harpreet's 2024 promotion, that is in 2025, which is four years later.",
          "पूजा की नियुक्ति 2021 में हुई और पदोन्नति हरप्रीत की 2024 की पदोन्नति के एक वर्ष बाद यानी 2025 में, जो चार वर्ष बाद है।",
          "ਪੂਜਾ ਦੀ ਨਿਯੁਕਤੀ 2021 ਵਿੱਚ ਹੋਈ ਅਤੇ ਤਰੱਕੀ ਹਰਪ੍ਰੀਤ ਦੀ 2024 ਦੀ ਤਰੱਕੀ ਤੋਂ ਇੱਕ ਸਾਲ ਬਾਅਦ ਭਾਵ 2025 ਵਿੱਚ, ਜੋ ਚਾਰ ਸਾਲ ਬਾਅਦ ਹੈ।",
        ),
      },
      {
        text: t(
          "Pooja was promoted before Harpreet.",
          "पूजा की पदोन्नति हरप्रीत से पहले हुई।",
          "ਪੂਜਾ ਦੀ ਤਰੱਕੀ ਹਰਪ੍ਰੀਤ ਤੋਂ ਪਹਿਲਾਂ ਹੋਈ।",
        ),
        follows: false,
        why: t(
          "Harpreet's promotion came one year before Pooja's, so this reverses the order, even though Pooja joined first.",
          "हरप्रीत की पदोन्नति पूजा से एक वर्ष पहले हुई, इसलिए यह क्रम उलटा है, भले ही पूजा पहले नियुक्त हुई थी।",
          "ਹਰਪ੍ਰੀਤ ਦੀ ਤਰੱਕੀ ਪੂਜਾ ਤੋਂ ਇੱਕ ਸਾਲ ਪਹਿਲਾਂ ਹੋਈ, ਇਸ ਲਈ ਇਹ ਕ੍ਰਮ ਉਲਟਾ ਹੈ, ਭਾਵੇਂ ਪੂਜਾ ਦੀ ਨਿਯੁਕਤੀ ਪਹਿਲਾਂ ਹੋਈ ਸੀ।",
        ),
      },
      {
        text: t(
          "Arjun was promoted before both Pooja and Harpreet.",
          "अर्जुन की पदोन्नति पूजा और हरप्रीत दोनों से पहले हुई।",
          "ਅਰਜੁਨ ਦੀ ਤਰੱਕੀ ਪੂਜਾ ਅਤੇ ਹਰਪ੍ਰੀਤ ਦੋਵਾਂ ਤੋਂ ਪਹਿਲਾਂ ਹੋਈ।",
        ),
        follows: false,
        why: t(
          "Nothing is said about Arjun's promotion; being appointed earlier does not mean being promoted earlier, as the case of Pooja and Harpreet shows.",
          "अर्जुन की पदोन्नति के बारे में कुछ नहीं कहा गया; पहले नियुक्ति होने का अर्थ पहले पदोन्नति नहीं है, जैसा पूजा और हरप्रीत के उदाहरण से दिखता है।",
          "ਅਰਜੁਨ ਦੀ ਤਰੱਕੀ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ; ਪਹਿਲਾਂ ਨਿਯੁਕਤੀ ਹੋਣ ਦਾ ਅਰਥ ਪਹਿਲਾਂ ਤਰੱਕੀ ਨਹੀਂ ਹੈ, ਜਿਵੇਂ ਪੂਜਾ ਅਤੇ ਹਰਪ੍ਰੀਤ ਦੀ ਮਿਸਾਲ ਤੋਂ ਦਿਸਦਾ ਹੈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------ */
  /* SIF-CP015: stated positions and attitudes                     */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP015-BOARD-EXAMS",
    cp: "SIF-CP015",
    difficulty: "EASY",
    statement: t(
      "The state school education board has turned down a demand by some student groups to postpone the Class 12 examinations.",
      "राज्य विद्यालय शिक्षा बोर्ड ने कुछ छात्र संगठनों की कक्षा 12 की परीक्षाएँ स्थगित करने की माँग ठुकरा दी है।",
      "ਰਾਜ ਸਕੂਲ ਸਿੱਖਿਆ ਬੋਰਡ ਨੇ ਕੁਝ ਵਿਦਿਆਰਥੀ ਜਥੇਬੰਦੀਆਂ ਦੀ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੀਆਂ ਪ੍ਰੀਖਿਆਵਾਂ ਮੁਲਤਵੀ ਕਰਨ ਦੀ ਮੰਗ ਠੁਕਰਾ ਦਿੱਤੀ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "Some student groups wanted the Class 12 examinations to be put off.",
          "कुछ छात्र संगठन चाहते थे कि कक्षा 12 की परीक्षाएँ टाल दी जाएँ।",
          "ਕੁਝ ਵਿਦਿਆਰਥੀ ਜਥੇਬੰਦੀਆਂ ਚਾਹੁੰਦੀਆਂ ਸਨ ਕਿ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੀਆਂ ਪ੍ਰੀਖਿਆਵਾਂ ਟਾਲ ਦਿੱਤੀਆਂ ਜਾਣ।",
        ),
        follows: true,
        why: t(
          "The statement speaks of a demand by some student groups to postpone the examinations.",
          "कथन में कुछ छात्र संगठनों की परीक्षाएँ स्थगित करने की माँग की बात है।",
          "ਕਥਨ ਵਿੱਚ ਕੁਝ ਵਿਦਿਆਰਥੀ ਜਥੇਬੰਦੀਆਂ ਦੀ ਪ੍ਰੀਖਿਆਵਾਂ ਮੁਲਤਵੀ ਕਰਨ ਦੀ ਮੰਗ ਦੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "The board is not in favour of postponing the Class 12 examinations.",
          "बोर्ड कक्षा 12 की परीक्षाएँ स्थगित करने के पक्ष में नहीं है।",
          "ਬੋਰਡ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੀਆਂ ਪ੍ਰੀਖਿਆਵਾਂ ਮੁਲਤਵੀ ਕਰਨ ਦੇ ਹੱਕ ਵਿੱਚ ਨਹੀਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The board 'turned down' the demand, which shows that it does not agree to the postponement.",
          "बोर्ड ने माँग 'ठुकरा' दी, जिससे पता चलता है कि वह परीक्षाएँ स्थगित करने से सहमत नहीं है।",
          "ਬੋਰਡ ਨੇ ਮੰਗ 'ਠੁਕਰਾ' ਦਿੱਤੀ, ਜਿਸ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਉਹ ਪ੍ਰੀਖਿਆਵਾਂ ਮੁਲਤਵੀ ਕਰਨ ਨਾਲ ਸਹਿਮਤ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "All students want the Class 12 examinations to be postponed.",
          "सभी विद्यार्थी चाहते हैं कि कक्षा 12 की परीक्षाएँ स्थगित हों।",
          "ਸਾਰੇ ਵਿਦਿਆਰਥੀ ਚਾਹੁੰਦੇ ਹਨ ਕਿ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੀਆਂ ਪ੍ਰੀਖਿਆਵਾਂ ਮੁਲਤਵੀ ਹੋਣ।",
        ),
        follows: false,
        why: t(
          "The demand came from 'some' student groups; we cannot say what all students want.",
          "माँग 'कुछ' छात्र संगठनों ने की थी; इससे सभी विद्यार्थियों की इच्छा के बारे में नहीं कहा जा सकता।",
          "ਮੰਗ 'ਕੁਝ' ਵਿਦਿਆਰਥੀ ਜਥੇਬੰਦੀਆਂ ਨੇ ਕੀਤੀ ਸੀ; ਇਸ ਤੋਂ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਇੱਛਾ ਬਾਰੇ ਨਹੀਂ ਕਿਹਾ ਜਾ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "The board has announced new dates for the Class 12 examinations.",
          "बोर्ड ने कक्षा 12 की परीक्षाओं की नई तिथियाँ घोषित की हैं।",
          "ਬੋਰਡ ਨੇ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੀਆਂ ਪ੍ਰੀਖਿਆਵਾਂ ਦੀਆਂ ਨਵੀਆਂ ਮਿਤੀਆਂ ਐਲਾਨੀਆਂ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The board refused to postpone the examinations, so nothing suggests that new dates were announced.",
          "बोर्ड ने परीक्षाएँ स्थगित करने से मना किया, इसलिए नई तिथियाँ घोषित होने का कोई आधार नहीं है।",
          "ਬੋਰਡ ਨੇ ਪ੍ਰੀਖਿਆਵਾਂ ਮੁਲਤਵੀ ਕਰਨ ਤੋਂ ਨਾਂਹ ਕੀਤੀ, ਇਸ ਲਈ ਨਵੀਆਂ ਮਿਤੀਆਂ ਐਲਾਨਣ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP015-EVENING-COURT",
    cp: "SIF-CP015",
    difficulty: "MEDIUM",
    statement: t(
      "The Amritsar district bar association supports the plan to set up an evening court in the city, but wants it to start only after more judges are appointed.",
      "अमृतसर जिला अधिवक्ता संघ शहर में सांध्यकालीन न्यायालय स्थापित करने की योजना का समर्थन करता है, किंतु चाहता है कि यह न्यायालय अधिक न्यायाधीशों की नियुक्ति के बाद ही शुरू हो।",
      "ਅੰਮ੍ਰਿਤਸਰ ਜ਼ਿਲ੍ਹਾ ਵਕੀਲ ਸੰਘ ਸ਼ਹਿਰ ਵਿੱਚ ਸ਼ਾਮ ਦੀ ਅਦਾਲਤ ਬਣਾਉਣ ਦੀ ਯੋਜਨਾ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ, ਪਰ ਚਾਹੁੰਦਾ ਹੈ ਕਿ ਇਹ ਅਦਾਲਤ ਹੋਰ ਨਿਆਂਧੀਸ਼ਾਂ ਦੀ ਨਿਯੁਕਤੀ ਤੋਂ ਬਾਅਦ ਹੀ ਸ਼ੁਰੂ ਹੋਵੇ।",
    ),
    inferences: [
      {
        text: t(
          "The bar association is not opposed to having an evening court in Amritsar.",
          "अधिवक्ता संघ अमृतसर में सांध्यकालीन न्यायालय के विरोध में नहीं है।",
          "ਵਕੀਲ ਸੰਘ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਸ਼ਾਮ ਦੀ ਅਦਾਲਤ ਦੇ ਵਿਰੋਧ ਵਿੱਚ ਨਹੀਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The statement says the association 'supports' the plan, so it is not against it.",
          "कथन कहता है कि संघ योजना का 'समर्थन' करता है, इसलिए वह इसके विरोध में नहीं है।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਸੰਘ ਯੋਜਨਾ ਦਾ 'ਸਮਰਥਨ' ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਉਹ ਇਸ ਦੇ ਵਿਰੋਧ ਵਿੱਚ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The bar association wants more judges to be appointed before the evening court begins.",
          "अधिवक्ता संघ चाहता है कि सांध्यकालीन न्यायालय शुरू होने से पहले अधिक न्यायाधीश नियुक्त किए जाएँ।",
          "ਵਕੀਲ ਸੰਘ ਚਾਹੁੰਦਾ ਹੈ ਕਿ ਸ਼ਾਮ ਦੀ ਅਦਾਲਤ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਹੋਰ ਨਿਆਂਧੀਸ਼ ਨਿਯੁਕਤ ਕੀਤੇ ਜਾਣ।",
        ),
        follows: true,
        why: t(
          "It wants the court to start 'only after' more judges are appointed, which puts the appointments first.",
          "संघ चाहता है कि न्यायालय अधिक न्यायाधीशों की नियुक्ति के 'बाद ही' शुरू हो, यानी नियुक्तियाँ पहले हों।",
          "ਸੰਘ ਚਾਹੁੰਦਾ ਹੈ ਕਿ ਅਦਾਲਤ ਹੋਰ ਨਿਆਂਧੀਸ਼ਾਂ ਦੀ ਨਿਯੁਕਤੀ ਤੋਂ 'ਬਾਅਦ ਹੀ' ਸ਼ੁਰੂ ਹੋਵੇ, ਭਾਵ ਨਿਯੁਕਤੀਆਂ ਪਹਿਲਾਂ ਹੋਣ।",
        ),
      },
      {
        text: t(
          "The bar association wants the evening court to start at once.",
          "अधिवक्ता संघ चाहता है कि सांध्यकालीन न्यायालय तुरंत शुरू हो।",
          "ਵਕੀਲ ਸੰਘ ਚਾਹੁੰਦਾ ਹੈ ਕਿ ਸ਼ਾਮ ਦੀ ਅਦਾਲਤ ਤੁਰੰਤ ਸ਼ੁਰੂ ਹੋਵੇ।",
        ),
        follows: false,
        why: t(
          "The association has asked that the court wait until more judges are appointed, not that it start at once.",
          "संघ ने कहा है कि न्यायालय अधिक न्यायाधीशों की नियुक्ति तक प्रतीक्षा करे, न कि तुरंत शुरू हो।",
          "ਸੰਘ ਨੇ ਕਿਹਾ ਹੈ ਕਿ ਅਦਾਲਤ ਹੋਰ ਨਿਆਂਧੀਸ਼ਾਂ ਦੀ ਨਿਯੁਕਤੀ ਤੱਕ ਉਡੀਕ ਕਰੇ, ਨਾ ਕਿ ਤੁਰੰਤ ਸ਼ੁਰੂ ਹੋਵੇ।",
        ),
      },
      {
        text: t(
          "The bar association supports the plan because it will clear pending cases faster.",
          "अधिवक्ता संघ इस योजना का समर्थन इसलिए करता है क्योंकि इससे लंबित मामले जल्दी निपटेंगे।",
          "ਵਕੀਲ ਸੰਘ ਇਸ ਯੋਜਨਾ ਦਾ ਸਮਰਥਨ ਇਸ ਲਈ ਕਰਦਾ ਹੈ ਕਿਉਂਕਿ ਇਸ ਨਾਲ ਲਟਕਦੇ ਮਾਮਲੇ ਜਲਦੀ ਨਿਪਟਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The statement tells us that the association supports the plan, but gives no reason for its support.",
          "कथन बताता है कि संघ योजना का समर्थन करता है, पर समर्थन का कोई कारण नहीं बताता।",
          "ਕਥਨ ਦੱਸਦਾ ਹੈ ਕਿ ਸੰਘ ਯੋਜਨਾ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ, ਪਰ ਸਮਰਥਨ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP015-KARNAL-MARKET",
    cp: "SIF-CP015",
    difficulty: "MEDIUM",
    statement: t(
      "The traders' union of Karnal's main market has said that it will neither support nor oppose the proposal to make the market a walking-only area until it has seen the parking plan.",
      "करनाल के मुख्य बाज़ार के व्यापारी संघ ने कहा है कि जब तक वह वाहन खड़े करने की योजना नहीं देख लेता, तब तक वह बाज़ार को केवल पैदल चलने वालों का क्षेत्र बनाने के प्रस्ताव का न समर्थन करेगा, न विरोध।",
      "ਕਰਨਾਲ ਦੇ ਮੁੱਖ ਬਾਜ਼ਾਰ ਦੀ ਵਪਾਰੀ ਸਭਾ ਨੇ ਕਿਹਾ ਹੈ ਕਿ ਜਦੋਂ ਤੱਕ ਉਹ ਵਾਹਨ ਖੜ੍ਹੇ ਕਰਨ ਦੀ ਯੋਜਨਾ ਨਹੀਂ ਵੇਖ ਲੈਂਦੀ, ਤਦ ਤੱਕ ਉਹ ਬਾਜ਼ਾਰ ਨੂੰ ਸਿਰਫ਼ ਪੈਦਲ ਚੱਲਣ ਵਾਲਿਆਂ ਲਈ ਖੇਤਰ ਬਣਾਉਣ ਦੇ ਪ੍ਰਸਤਾਵ ਦਾ ਨਾ ਸਮਰਥਨ ਕਰੇਗੀ, ਨਾ ਵਿਰੋਧ।",
    ),
    inferences: [
      {
        text: t(
          "The union has not yet taken a side on the walking-only proposal.",
          "व्यापारी संघ ने अभी तक केवल पैदल क्षेत्र वाले प्रस्ताव पर कोई पक्ष नहीं लिया है।",
          "ਵਪਾਰੀ ਸਭਾ ਨੇ ਅਜੇ ਤੱਕ ਸਿਰਫ਼ ਪੈਦਲ ਖੇਤਰ ਵਾਲੇ ਪ੍ਰਸਤਾਵ 'ਤੇ ਕੋਈ ਪੱਖ ਨਹੀਂ ਲਿਆ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The union says it will 'neither support nor oppose' the proposal for now, so it has not taken a side.",
          "संघ कहता है कि वह अभी प्रस्ताव का 'न समर्थन करेगा, न विरोध', इसलिए उसने कोई पक्ष नहीं लिया है।",
          "ਸਭਾ ਕਹਿੰਦੀ ਹੈ ਕਿ ਉਹ ਅਜੇ ਪ੍ਰਸਤਾਵ ਦਾ 'ਨਾ ਸਮਰਥਨ ਕਰੇਗੀ, ਨਾ ਵਿਰੋਧ', ਇਸ ਲਈ ਉਸ ਨੇ ਕੋਈ ਪੱਖ ਨਹੀਂ ਲਿਆ ਹੈ।",
        ),
      },
      {
        text: t(
          "The union wants to see the parking plan before it takes a stand.",
          "व्यापारी संघ अपना पक्ष तय करने से पहले वाहन खड़े करने की योजना देखना चाहता है।",
          "ਵਪਾਰੀ ਸਭਾ ਆਪਣਾ ਪੱਖ ਤੈਅ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਵਾਹਨ ਖੜ੍ਹੇ ਕਰਨ ਦੀ ਯੋਜਨਾ ਵੇਖਣਾ ਚਾਹੁੰਦੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Its position will wait 'until it has seen the parking plan', so seeing the plan comes first.",
          "संघ का पक्ष 'जब तक वह योजना नहीं देख लेता' तब तक रुका रहेगा, इसलिए योजना देखना पहले है।",
          "ਸਭਾ ਦਾ ਪੱਖ 'ਜਦੋਂ ਤੱਕ ਉਹ ਯੋਜਨਾ ਨਹੀਂ ਵੇਖ ਲੈਂਦੀ' ਤਦ ਤੱਕ ਰੁਕਿਆ ਰਹੇਗਾ, ਇਸ ਲਈ ਯੋਜਨਾ ਵੇਖਣਾ ਪਹਿਲਾਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The union is against making the main market a walking-only area.",
          "व्यापारी संघ मुख्य बाज़ार को केवल पैदल चलने वालों का क्षेत्र बनाने के विरुद्ध है।",
          "ਵਪਾਰੀ ਸਭਾ ਮੁੱਖ ਬਾਜ਼ਾਰ ਨੂੰ ਸਿਰਫ਼ ਪੈਦਲ ਚੱਲਣ ਵਾਲਿਆਂ ਲਈ ਖੇਤਰ ਬਣਾਉਣ ਦੇ ਵਿਰੁੱਧ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The union has clearly said it will not oppose the proposal for now; holding back judgement is not the same as opposing.",
          "संघ ने साफ़ कहा है कि वह अभी प्रस्ताव का विरोध नहीं करेगा; निर्णय रोककर रखना विरोध करना नहीं है।",
          "ਸਭਾ ਨੇ ਸਾਫ਼ ਕਿਹਾ ਹੈ ਕਿ ਉਹ ਅਜੇ ਪ੍ਰਸਤਾਵ ਦਾ ਵਿਰੋਧ ਨਹੀਂ ਕਰੇਗੀ; ਫ਼ੈਸਲਾ ਰੋਕ ਕੇ ਰੱਖਣਾ ਵਿਰੋਧ ਕਰਨਾ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The union has already been shown the parking plan.",
          "व्यापारी संघ को वाहन खड़े करने की योजना पहले ही दिखाई जा चुकी है।",
          "ਵਪਾਰੀ ਸਭਾ ਨੂੰ ਵਾਹਨ ਖੜ੍ਹੇ ਕਰਨ ਦੀ ਯੋਜਨਾ ਪਹਿਲਾਂ ਹੀ ਵਿਖਾਈ ਜਾ ਚੁੱਕੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The words 'until it has seen the parking plan' show that the union has not seen the plan yet.",
          "'जब तक वह योजना नहीं देख लेता' शब्दों से पता चलता है कि संघ ने अभी योजना नहीं देखी है।",
          "'ਜਦੋਂ ਤੱਕ ਉਹ ਯੋਜਨਾ ਨਹੀਂ ਵੇਖ ਲੈਂਦੀ' ਸ਼ਬਦਾਂ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਸਭਾ ਨੇ ਅਜੇ ਯੋਜਨਾ ਨਹੀਂ ਵੇਖੀ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP015-SCHOOL-MERGER",
    cp: "SIF-CP015",
    difficulty: "HARD",
    statement: t(
      "At a meeting on the proposal to merge two small primary schools in Kotkapura, the education department supported the merger, the parents' committee of one of the schools opposed it, and the teachers' association said it would decide after a survey of how far the children would have to walk.",
      "कोटकपूरा के दो छोटे प्राथमिक विद्यालयों को मिलाने के प्रस्ताव पर हुई बैठक में शिक्षा विभाग ने विलय का समर्थन किया, एक विद्यालय की अभिभावक समिति ने इसका विरोध किया, और शिक्षक संघ ने कहा कि बच्चों को कितनी दूर पैदल चलना पड़ेगा, इसका सर्वेक्षण होने के बाद वह निर्णय लेगा।",
      "ਕੋਟਕਪੂਰਾ ਦੇ ਦੋ ਛੋਟੇ ਮੁੱਢਲੇ ਸਕੂਲਾਂ ਨੂੰ ਮਿਲਾਉਣ ਦੇ ਪ੍ਰਸਤਾਵ 'ਤੇ ਹੋਈ ਬੈਠਕ ਵਿੱਚ ਸਿੱਖਿਆ ਵਿਭਾਗ ਨੇ ਰਲੇਵੇਂ ਦਾ ਸਮਰਥਨ ਕੀਤਾ, ਇੱਕ ਸਕੂਲ ਦੀ ਮਾਪਿਆਂ ਦੀ ਸਭਾ ਨੇ ਇਸ ਦਾ ਵਿਰੋਧ ਕੀਤਾ, ਅਤੇ ਅਧਿਆਪਕ ਸੰਘ ਨੇ ਕਿਹਾ ਕਿ ਬੱਚਿਆਂ ਨੂੰ ਕਿੰਨੀ ਦੂਰ ਪੈਦਲ ਤੁਰਨਾ ਪਵੇਗਾ, ਇਸ ਦਾ ਸਰਵੇਖਣ ਹੋਣ ਤੋਂ ਬਾਅਦ ਉਹ ਫ਼ੈਸਲਾ ਕਰੇਗਾ।",
    ),
    inferences: [
      {
        text: t(
          "Not every group at the meeting supported the merger.",
          "बैठक में शामिल हर समूह ने विलय का समर्थन नहीं किया।",
          "ਬੈਠਕ ਵਿੱਚ ਸ਼ਾਮਲ ਹਰ ਸਮੂਹ ਨੇ ਰਲੇਵੇਂ ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕੀਤਾ।",
        ),
        follows: true,
        why: t(
          "The parents' committee of one school opposed the merger, so at least one group did not support it.",
          "एक विद्यालय की अभिभावक समिति ने विलय का विरोध किया, इसलिए कम से कम एक समूह ने समर्थन नहीं किया।",
          "ਇੱਕ ਸਕੂਲ ਦੀ ਮਾਪਿਆਂ ਦੀ ਸਭਾ ਨੇ ਰਲੇਵੇਂ ਦਾ ਵਿਰੋਧ ਕੀਤਾ, ਇਸ ਲਈ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਸਮੂਹ ਨੇ ਸਮਰਥਨ ਨਹੀਂ ਕੀਤਾ।",
        ),
      },
      {
        text: t(
          "The teachers' association has not yet given its decision on the merger.",
          "शिक्षक संघ ने अभी तक विलय पर अपना निर्णय नहीं दिया है।",
          "ਅਧਿਆਪਕ ਸੰਘ ਨੇ ਅਜੇ ਤੱਕ ਰਲੇਵੇਂ ਬਾਰੇ ਆਪਣਾ ਫ਼ੈਸਲਾ ਨਹੀਂ ਦਿੱਤਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The association said it would decide after the survey, so its decision is still to come.",
          "संघ ने कहा कि वह सर्वेक्षण के बाद निर्णय लेगा, इसलिए उसका निर्णय अभी आना बाकी है।",
          "ਸੰਘ ਨੇ ਕਿਹਾ ਕਿ ਉਹ ਸਰਵੇਖਣ ਤੋਂ ਬਾਅਦ ਫ਼ੈਸਲਾ ਕਰੇਗਾ, ਇਸ ਲਈ ਉਸ ਦਾ ਫ਼ੈਸਲਾ ਅਜੇ ਆਉਣਾ ਬਾਕੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "The parents' committees of both schools opposed the merger.",
          "दोनों विद्यालयों की अभिभावक समितियों ने विलय का विरोध किया।",
          "ਦੋਵਾਂ ਸਕੂਲਾਂ ਦੀਆਂ ਮਾਪਿਆਂ ਦੀਆਂ ਸਭਾਵਾਂ ਨੇ ਰਲੇਵੇਂ ਦਾ ਵਿਰੋਧ ਕੀਤਾ।",
        ),
        follows: false,
        why: t(
          "Only the parents' committee of 'one of the schools' is said to have opposed it; the other committee's view is not known.",
          "केवल 'एक विद्यालय' की अभिभावक समिति के विरोध की बात कही गई है; दूसरी समिति का मत ज्ञात नहीं है।",
          "ਸਿਰਫ਼ 'ਇੱਕ ਸਕੂਲ' ਦੀ ਮਾਪਿਆਂ ਦੀ ਸਭਾ ਦੇ ਵਿਰੋਧ ਦੀ ਗੱਲ ਕਹੀ ਗਈ ਹੈ; ਦੂਜੀ ਸਭਾ ਦੀ ਰਾਇ ਪਤਾ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The teachers' association will oppose the merger if the survey finds that children must walk long distances.",
          "यदि सर्वेक्षण में पाया गया कि बच्चों को लंबी दूरी पैदल चलनी पड़ेगी, तो शिक्षक संघ विलय का विरोध करेगा।",
          "ਜੇ ਸਰਵੇਖਣ ਵਿੱਚ ਪਤਾ ਲੱਗਾ ਕਿ ਬੱਚਿਆਂ ਨੂੰ ਲੰਮੀ ਦੂਰੀ ਪੈਦਲ ਤੁਰਨਾ ਪਵੇਗਾ, ਤਾਂ ਅਧਿਆਪਕ ਸੰਘ ਰਲੇਵੇਂ ਦਾ ਵਿਰੋਧ ਕਰੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The association only said it would decide after the survey; it did not say what it would decide for any result.",
          "संघ ने केवल इतना कहा कि वह सर्वेक्षण के बाद निर्णय लेगा; उसने यह नहीं बताया कि किस परिणाम पर क्या निर्णय होगा।",
          "ਸੰਘ ਨੇ ਸਿਰਫ਼ ਇੰਨਾ ਕਿਹਾ ਕਿ ਉਹ ਸਰਵੇਖਣ ਤੋਂ ਬਾਅਦ ਫ਼ੈਸਲਾ ਕਰੇਗਾ; ਉਸ ਨੇ ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਕਿ ਕਿਸ ਨਤੀਜੇ 'ਤੇ ਕੀ ਫ਼ੈਸਲਾ ਹੋਵੇਗਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP015-GARBAGE-FINE",
    cp: "SIF-CP015",
    difficulty: "HARD",
    statement: t(
      "The state pollution control board welcomed the city's ban on burning garbage but said that the fine of 500 rupees was too low to stop offenders. The municipal commissioner said that the fine would be reviewed after six months. A residents' welfare forum said that it backed the ban and also wanted a higher fine.",
      "राज्य प्रदूषण नियंत्रण बोर्ड ने शहर में कचरा जलाने पर लगी रोक का स्वागत किया, लेकिन कहा कि 500 रुपये का जुर्माना नियम तोड़ने वालों को रोकने के लिए बहुत कम है। नगर आयुक्त ने कहा कि छह महीने बाद जुर्माने की समीक्षा की जाएगी। एक निवासी कल्याण मंच ने कहा कि वह रोक का समर्थन करता है और अधिक जुर्माना भी चाहता है।",
      "ਰਾਜ ਪ੍ਰਦੂਸ਼ਣ ਰੋਕਥਾਮ ਬੋਰਡ ਨੇ ਸ਼ਹਿਰ ਵਿੱਚ ਕੂੜਾ ਸਾੜਨ 'ਤੇ ਲੱਗੀ ਪਾਬੰਦੀ ਦਾ ਸਵਾਗਤ ਕੀਤਾ, ਪਰ ਕਿਹਾ ਕਿ 500 ਰੁਪਏ ਦਾ ਜੁਰਮਾਨਾ ਨਿਯਮ ਤੋੜਨ ਵਾਲਿਆਂ ਨੂੰ ਰੋਕਣ ਲਈ ਬਹੁਤ ਘੱਟ ਹੈ। ਨਗਰ ਨਿਗਮ ਕਮਿਸ਼ਨਰ ਨੇ ਕਿਹਾ ਕਿ ਛੇ ਮਹੀਨਿਆਂ ਬਾਅਦ ਜੁਰਮਾਨੇ ਦੀ ਸਮੀਖਿਆ ਕੀਤੀ ਜਾਵੇਗੀ। ਇੱਕ ਵਸਨੀਕ ਭਲਾਈ ਮੰਚ ਨੇ ਕਿਹਾ ਕਿ ਉਹ ਪਾਬੰਦੀ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ ਅਤੇ ਵੱਧ ਜੁਰਮਾਨਾ ਵੀ ਚਾਹੁੰਦਾ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "Both the pollution control board and the residents' forum are in favour of the ban on burning garbage.",
          "प्रदूषण नियंत्रण बोर्ड और निवासी मंच, दोनों कचरा जलाने पर रोक के पक्ष में हैं।",
          "ਪ੍ਰਦੂਸ਼ਣ ਰੋਕਥਾਮ ਬੋਰਡ ਅਤੇ ਵਸਨੀਕ ਮੰਚ, ਦੋਵੇਂ ਕੂੜਾ ਸਾੜਨ 'ਤੇ ਪਾਬੰਦੀ ਦੇ ਹੱਕ ਵਿੱਚ ਹਨ।",
        ),
        follows: true,
        why: t(
          "The board 'welcomed' the ban and the forum said it 'backed' the ban, so both favour it.",
          "बोर्ड ने रोक का 'स्वागत' किया और मंच ने रोक का 'समर्थन' किया, इसलिए दोनों इसके पक्ष में हैं।",
          "ਬੋਰਡ ਨੇ ਪਾਬੰਦੀ ਦਾ 'ਸਵਾਗਤ' ਕੀਤਾ ਅਤੇ ਮੰਚ ਨੇ ਪਾਬੰਦੀ ਦਾ 'ਸਮਰਥਨ' ਕੀਤਾ, ਇਸ ਲਈ ਦੋਵੇਂ ਇਸ ਦੇ ਹੱਕ ਵਿੱਚ ਹਨ।",
        ),
      },
      {
        text: t(
          "The pollution control board thinks that the present fine is not enough to stop people from burning garbage.",
          "प्रदूषण नियंत्रण बोर्ड का मानना है कि मौजूदा जुर्माना लोगों को कचरा जलाने से रोकने के लिए पर्याप्त नहीं है।",
          "ਪ੍ਰਦੂਸ਼ਣ ਰੋਕਥਾਮ ਬੋਰਡ ਦਾ ਮੰਨਣਾ ਹੈ ਕਿ ਮੌਜੂਦਾ ਜੁਰਮਾਨਾ ਲੋਕਾਂ ਨੂੰ ਕੂੜਾ ਸਾੜਨ ਤੋਂ ਰੋਕਣ ਲਈ ਕਾਫ਼ੀ ਨਹੀਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The board said the fine of 500 rupees was 'too low to stop offenders', which is the same idea in other words.",
          "बोर्ड ने कहा कि 500 रुपये का जुर्माना नियम तोड़ने वालों को रोकने के लिए 'बहुत कम' है; यही बात दूसरे शब्दों में कही गई है।",
          "ਬੋਰਡ ਨੇ ਕਿਹਾ ਕਿ 500 ਰੁਪਏ ਦਾ ਜੁਰਮਾਨਾ ਨਿਯਮ ਤੋੜਨ ਵਾਲਿਆਂ ਨੂੰ ਰੋਕਣ ਲਈ 'ਬਹੁਤ ਘੱਟ' ਹੈ; ਇਹੀ ਗੱਲ ਹੋਰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਕਹੀ ਗਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "The municipal commissioner has agreed to raise the fine.",
          "नगर आयुक्त ने जुर्माना बढ़ाने पर सहमति दे दी है।",
          "ਨਗਰ ਨਿਗਮ ਕਮਿਸ਼ਨਰ ਨੇ ਜੁਰਮਾਨਾ ਵਧਾਉਣ ਲਈ ਸਹਿਮਤੀ ਦੇ ਦਿੱਤੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The commissioner only said that the fine would be reviewed; a review may or may not lead to a higher fine.",
          "आयुक्त ने केवल इतना कहा कि जुर्माने की समीक्षा होगी; समीक्षा के बाद जुर्माना बढ़ भी सकता है और नहीं भी।",
          "ਕਮਿਸ਼ਨਰ ਨੇ ਸਿਰਫ਼ ਇੰਨਾ ਕਿਹਾ ਕਿ ਜੁਰਮਾਨੇ ਦੀ ਸਮੀਖਿਆ ਹੋਵੇਗੀ; ਸਮੀਖਿਆ ਤੋਂ ਬਾਅਦ ਜੁਰਮਾਨਾ ਵਧ ਵੀ ਸਕਦਾ ਹੈ ਅਤੇ ਨਹੀਂ ਵੀ।",
        ),
      },
      {
        text: t(
          "Every group and official mentioned in the statement wants the fine to be raised.",
          "कथन में बताए गए सभी संगठन और अधिकारी चाहते हैं कि जुर्माना बढ़ाया जाए।",
          "ਕਥਨ ਵਿੱਚ ਦੱਸੀਆਂ ਸਾਰੀਆਂ ਸੰਸਥਾਵਾਂ ਅਤੇ ਅਧਿਕਾਰੀ ਚਾਹੁੰਦੇ ਹਨ ਕਿ ਜੁਰਮਾਨਾ ਵਧਾਇਆ ਜਾਵੇ।",
        ),
        follows: false,
        why: t(
          "The board and the forum want a higher fine, but the commissioner has not taken that position and has only promised a review.",
          "बोर्ड और मंच अधिक जुर्माना चाहते हैं, पर आयुक्त ने ऐसा पक्ष नहीं लिया है और केवल समीक्षा की बात कही है।",
          "ਬੋਰਡ ਅਤੇ ਮੰਚ ਵੱਧ ਜੁਰਮਾਨਾ ਚਾਹੁੰਦੇ ਹਨ, ਪਰ ਕਮਿਸ਼ਨਰ ਨੇ ਅਜਿਹਾ ਪੱਖ ਨਹੀਂ ਲਿਆ ਹੈ ਅਤੇ ਸਿਰਫ਼ ਸਮੀਖਿਆ ਦੀ ਗੱਲ ਕਹੀ ਹੈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------ */
  /* SIF-CP016: advanced paragraph with figures, conditions, gaps  */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP016-KHARAR-MILK",
    cp: "SIF-CP016",
    difficulty: "MEDIUM",
    statement: t(
      "The cooperative milk society of Kharar collected 18,000 litres of milk a day in October, up from 15,000 litres a day in September. It pays its members within ten days of each collection. Members who supply more than 50 litres a day get an extra 50 paise per litre.",
      "खरड़ की सहकारी दुग्ध समिति ने अक्टूबर में प्रतिदिन 18,000 लीटर दूध एकत्र किया, जबकि सितंबर में यह मात्रा 15,000 लीटर प्रतिदिन थी। समिति हर बार दूध एकत्र करने के दस दिन के भीतर अपने सदस्यों को भुगतान करती है। प्रतिदिन 50 लीटर से अधिक दूध देने वाले सदस्यों को प्रति लीटर 50 पैसे अतिरिक्त मिलते हैं।",
      "ਖਰੜ ਦੀ ਸਹਿਕਾਰੀ ਦੁੱਧ ਸਭਾ ਨੇ ਅਕਤੂਬਰ ਵਿੱਚ ਰੋਜ਼ਾਨਾ 18,000 ਲੀਟਰ ਦੁੱਧ ਇਕੱਠਾ ਕੀਤਾ, ਜਦਕਿ ਸਤੰਬਰ ਵਿੱਚ ਇਹ ਮਾਤਰਾ 15,000 ਲੀਟਰ ਰੋਜ਼ਾਨਾ ਸੀ। ਸਭਾ ਹਰ ਵਾਰ ਦੁੱਧ ਇਕੱਠਾ ਕਰਨ ਦੇ ਦਸ ਦਿਨਾਂ ਅੰਦਰ ਆਪਣੇ ਸਦੱਸਾਂ ਨੂੰ ਭੁਗਤਾਨ ਕਰਦੀ ਹੈ। ਰੋਜ਼ਾਨਾ 50 ਲੀਟਰ ਤੋਂ ਵੱਧ ਦੁੱਧ ਦੇਣ ਵਾਲੇ ਸਦੱਸਾਂ ਨੂੰ ਪ੍ਰਤੀ ਲੀਟਰ 50 ਪੈਸੇ ਵਾਧੂ ਮਿਲਦੇ ਹਨ।",
    ),
    inferences: [
      {
        text: t(
          "The society's daily milk collection was 3,000 litres higher in October than in September.",
          "अक्टूबर में समिति का दैनिक दूध संग्रह सितंबर से 3,000 लीटर अधिक था।",
          "ਅਕਤੂਬਰ ਵਿੱਚ ਸਭਾ ਦਾ ਰੋਜ਼ਾਨਾ ਦੁੱਧ ਇਕੱਠ ਸਤੰਬਰ ਨਾਲੋਂ 3,000 ਲੀਟਰ ਵੱਧ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The daily collection went from 15,000 litres to 18,000 litres, a rise of 3,000 litres.",
          "दैनिक संग्रह 15,000 लीटर से बढ़कर 18,000 लीटर हुआ, यानी 3,000 लीटर की बढ़ोतरी।",
          "ਰੋਜ਼ਾਨਾ ਇਕੱਠ 15,000 ਲੀਟਰ ਤੋਂ ਵਧ ਕੇ 18,000 ਲੀਟਰ ਹੋਇਆ, ਭਾਵ 3,000 ਲੀਟਰ ਦਾ ਵਾਧਾ।",
        ),
      },
      {
        text: t(
          "A member who supplies 60 litres a day gets an extra 50 paise for each litre.",
          "प्रतिदिन 60 लीटर दूध देने वाले सदस्य को हर लीटर पर 50 पैसे अतिरिक्त मिलते हैं।",
          "ਰੋਜ਼ਾਨਾ 60 ਲੀਟਰ ਦੁੱਧ ਦੇਣ ਵਾਲੇ ਸਦੱਸ ਨੂੰ ਹਰ ਲੀਟਰ 'ਤੇ 50 ਪੈਸੇ ਵਾਧੂ ਮਿਲਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "60 litres is more than 50 litres a day, so the rule for the extra 50 paise per litre applies.",
          "60 लीटर प्रतिदिन 50 लीटर से अधिक है, इसलिए प्रति लीटर 50 पैसे अतिरिक्त वाला नियम लागू होता है।",
          "60 ਲੀਟਰ ਰੋਜ਼ਾਨਾ 50 ਲੀਟਰ ਤੋਂ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਪ੍ਰਤੀ ਲੀਟਰ 50 ਪੈਸੇ ਵਾਧੂ ਵਾਲਾ ਨਿਯਮ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The society had more members in October than in September.",
          "अक्टूबर में समिति के सदस्य सितंबर से अधिक थे।",
          "ਅਕਤੂਬਰ ਵਿੱਚ ਸਭਾ ਦੇ ਸਦੱਸ ਸਤੰਬਰ ਨਾਲੋਂ ਵੱਧ ਸਨ।",
        ),
        follows: false,
        why: t(
          "More milk could have come from the same members supplying more; the number of members is not given for either month.",
          "अधिक दूध उन्हीं सदस्यों के अधिक दूध देने से भी आ सकता है; किसी भी महीने के सदस्यों की संख्या नहीं दी गई है।",
          "ਵੱਧ ਦੁੱਧ ਉਨ੍ਹਾਂ ਹੀ ਸਦੱਸਾਂ ਵੱਲੋਂ ਵੱਧ ਦੁੱਧ ਦੇਣ ਨਾਲ ਵੀ ਆ ਸਕਦਾ ਹੈ; ਕਿਸੇ ਵੀ ਮਹੀਨੇ ਦੇ ਸਦੱਸਾਂ ਦੀ ਗਿਣਤੀ ਨਹੀਂ ਦਿੱਤੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "Members are always paid within five days of a collection.",
          "सदस्यों को हमेशा दूध एकत्र होने के पाँच दिन के भीतर भुगतान मिल जाता है।",
          "ਸਦੱਸਾਂ ਨੂੰ ਹਮੇਸ਼ਾ ਦੁੱਧ ਇਕੱਠਾ ਹੋਣ ਦੇ ਪੰਜ ਦਿਨਾਂ ਅੰਦਰ ਭੁਗਤਾਨ ਮਿਲ ਜਾਂਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The society pays 'within ten days'; payment could come on the eighth or tenth day, so five days is not assured.",
          "समिति 'दस दिन के भीतर' भुगतान करती है; भुगतान आठवें या दसवें दिन भी हो सकता है, इसलिए पाँच दिन निश्चित नहीं है।",
          "ਸਭਾ 'ਦਸ ਦਿਨਾਂ ਅੰਦਰ' ਭੁਗਤਾਨ ਕਰਦੀ ਹੈ; ਭੁਗਤਾਨ ਅੱਠਵੇਂ ਜਾਂ ਦਸਵੇਂ ਦਿਨ ਵੀ ਹੋ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਪੰਜ ਦਿਨ ਪੱਕੇ ਨਹੀਂ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP016-FEROZEPUR-TRAINS",
    cp: "SIF-CP016",
    difficulty: "MEDIUM",
    statement: t(
      "Of the 120 passenger trains that ran on the Ludhiana–Ferozepur line in November, 96 reached their destination on time. A train is counted as late only if it arrives more than 15 minutes after its scheduled time. The railways plan to lay a second track on this line next year.",
      "नवंबर में लुधियाना–फिरोज़पुर रेलमार्ग पर चली 120 सवारी गाड़ियों में से 96 अपने गंतव्य पर समय पर पहुँचीं। किसी गाड़ी को तभी देर से पहुँची माना जाता है जब वह निर्धारित समय से 15 मिनट से अधिक देर से पहुँचे। रेल विभाग अगले वर्ष इस रेलमार्ग पर दूसरी पटरी बिछाने की योजना बना रहा है।",
      "ਨਵੰਬਰ ਵਿੱਚ ਲੁਧਿਆਣਾ–ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੇਲ ਮਾਰਗ 'ਤੇ ਚੱਲੀਆਂ 120 ਸਵਾਰੀ ਗੱਡੀਆਂ ਵਿੱਚੋਂ 96 ਆਪਣੀ ਮੰਜ਼ਿਲ 'ਤੇ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੀਆਂ। ਕਿਸੇ ਗੱਡੀ ਨੂੰ ਤਦ ਹੀ ਦੇਰੀ ਨਾਲ ਪਹੁੰਚੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ ਜਦੋਂ ਉਹ ਨਿਰਧਾਰਤ ਸਮੇਂ ਤੋਂ 15 ਮਿੰਟ ਤੋਂ ਵੱਧ ਦੇਰ ਨਾਲ ਪਹੁੰਚੇ। ਰੇਲ ਵਿਭਾਗ ਅਗਲੇ ਸਾਲ ਇਸ ਰੇਲ ਮਾਰਗ 'ਤੇ ਦੂਜੀ ਪਟੜੀ ਵਿਛਾਉਣ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਿਹਾ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "Four-fifths of the passenger trains on the line reached on time in November.",
          "नवंबर में इस रेलमार्ग की चार-पाँचवीं सवारी गाड़ियाँ समय पर पहुँचीं।",
          "ਨਵੰਬਰ ਵਿੱਚ ਇਸ ਰੇਲ ਮਾਰਗ ਦੀਆਂ ਚਾਰ-ਪੰਜਵੇਂ ਹਿੱਸੇ ਸਵਾਰੀ ਗੱਡੀਆਂ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੀਆਂ।",
        ),
        follows: true,
        why: t(
          "96 out of 120 is the same as 4 out of 5, that is, four-fifths.",
          "120 में से 96 का अर्थ है 5 में से 4, यानी चार-पाँचवाँ भाग।",
          "120 ਵਿੱਚੋਂ 96 ਦਾ ਅਰਥ ਹੈ 5 ਵਿੱਚੋਂ 4, ਭਾਵ ਚਾਰ-ਪੰਜਵਾਂ ਹਿੱਸਾ।",
        ),
      },
      {
        text: t(
          "A train that arrived 10 minutes after its scheduled time was counted as on time.",
          "निर्धारित समय से 10 मिनट बाद पहुँचने वाली गाड़ी को समय पर पहुँची माना गया।",
          "ਨਿਰਧਾਰਤ ਸਮੇਂ ਤੋਂ 10 ਮਿੰਟ ਬਾਅਦ ਪਹੁੰਚਣ ਵਾਲੀ ਗੱਡੀ ਨੂੰ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੀ ਮੰਨਿਆ ਗਿਆ।",
        ),
        follows: true,
        why: t(
          "A train is late 'only if' it is more than 15 minutes behind time; 10 minutes is within this limit.",
          "गाड़ी को 'तभी' देर से माना जाता है जब वह 15 मिनट से अधिक देर से पहुँचे; 10 मिनट इस सीमा के भीतर है।",
          "ਗੱਡੀ ਨੂੰ 'ਤਦ ਹੀ' ਦੇਰੀ ਨਾਲ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ ਜਦੋਂ ਉਹ 15 ਮਿੰਟ ਤੋਂ ਵੱਧ ਦੇਰ ਨਾਲ ਪਹੁੰਚੇ; 10 ਮਿੰਟ ਇਸ ਹੱਦ ਦੇ ਅੰਦਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "Once the second track is laid, every train on the line will run on time.",
          "दूसरी पटरी बिछ जाने के बाद इस रेलमार्ग की हर गाड़ी समय पर चलेगी।",
          "ਦੂਜੀ ਪਟੜੀ ਵਿਛ ਜਾਣ ਤੋਂ ਬਾਅਦ ਇਸ ਰੇਲ ਮਾਰਗ ਦੀ ਹਰ ਗੱਡੀ ਸਮੇਂ ਸਿਰ ਚੱਲੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The statement only says that a second track is planned; it says nothing about what it will do to train timings.",
          "कथन केवल इतना बताता है कि दूसरी पटरी की योजना है; उससे गाड़ियों के समय पर क्या असर होगा, यह नहीं बताता।",
          "ਕਥਨ ਸਿਰਫ਼ ਇੰਨਾ ਦੱਸਦਾ ਹੈ ਕਿ ਦੂਜੀ ਪਟੜੀ ਦੀ ਯੋਜਨਾ ਹੈ; ਉਸ ਨਾਲ ਗੱਡੀਆਂ ਦੇ ਸਮੇਂ 'ਤੇ ਕੀ ਅਸਰ ਪਵੇਗਾ, ਇਹ ਨਹੀਂ ਦੱਸਦਾ।",
        ),
      },
      {
        text: t(
          "24 trains on the line arrived more than half an hour late in November.",
          "नवंबर में इस रेलमार्ग की 24 गाड़ियाँ आधे घंटे से अधिक देर से पहुँचीं।",
          "ਨਵੰਬਰ ਵਿੱਚ ਇਸ ਰੇਲ ਮਾਰਗ ਦੀਆਂ 24 ਗੱਡੀਆਂ ਅੱਧੇ ਘੰਟੇ ਤੋਂ ਵੱਧ ਦੇਰ ਨਾਲ ਪਹੁੰਚੀਆਂ।",
        ),
        follows: false,
        why: t(
          "We only know that 24 trains were more than 15 minutes late; how late each one was is not known.",
          "हमें केवल इतना पता है कि 24 गाड़ियाँ 15 मिनट से अधिक देर से पहुँचीं; हर गाड़ी कितनी देर से पहुँची, यह ज्ञात नहीं है।",
          "ਸਾਨੂੰ ਸਿਰਫ਼ ਇੰਨਾ ਪਤਾ ਹੈ ਕਿ 24 ਗੱਡੀਆਂ 15 ਮਿੰਟ ਤੋਂ ਵੱਧ ਦੇਰ ਨਾਲ ਪਹੁੰਚੀਆਂ; ਹਰ ਗੱਡੀ ਕਿੰਨੀ ਦੇਰ ਨਾਲ ਪਹੁੰਚੀ, ਇਹ ਪਤਾ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP016-HAILSTORM-CLAIMS",
    cp: "SIF-CP016",
    difficulty: "HARD",
    statement: t(
      "After the March hailstorm, 2,400 farmers in Moga district applied for crop insurance claims. A claim is paid only if the field survey records a crop loss of at least 33 per cent. Surveys have been completed for 1,800 of these farmers, and 1,350 of them have been found eligible. Payments to the eligible farmers have begun.",
      "मार्च में हुई ओलावृष्टि के बाद मोगा जिले के 2,400 किसानों ने फसल बीमा दावे के लिए आवेदन किया। दावे का भुगतान तभी होता है जब खेत के सर्वेक्षण में कम से कम 33 प्रतिशत फसल का नुकसान दर्ज हो। इनमें से 1,800 किसानों के सर्वेक्षण पूरे हो चुके हैं, और उनमें से 1,350 पात्र पाए गए हैं। पात्र किसानों को भुगतान शुरू हो गया है।",
      "ਮਾਰਚ ਵਿੱਚ ਹੋਈ ਗੜੇਮਾਰੀ ਤੋਂ ਬਾਅਦ ਮੋਗਾ ਜ਼ਿਲ੍ਹੇ ਦੇ 2,400 ਕਿਸਾਨਾਂ ਨੇ ਫ਼ਸਲ ਬੀਮਾ ਦਾਅਵੇ ਲਈ ਅਰਜ਼ੀ ਦਿੱਤੀ। ਦਾਅਵੇ ਦਾ ਭੁਗਤਾਨ ਤਦ ਹੀ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਖੇਤ ਦੇ ਸਰਵੇਖਣ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 33 ਪ੍ਰਤੀਸ਼ਤ ਫ਼ਸਲ ਦਾ ਨੁਕਸਾਨ ਦਰਜ ਹੋਵੇ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ 1,800 ਕਿਸਾਨਾਂ ਦੇ ਸਰਵੇਖਣ ਪੂਰੇ ਹੋ ਚੁੱਕੇ ਹਨ, ਅਤੇ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ 1,350 ਯੋਗ ਪਾਏ ਗਏ ਹਨ। ਯੋਗ ਕਿਸਾਨਾਂ ਨੂੰ ਭੁਗਤਾਨ ਸ਼ੁਰੂ ਹੋ ਗਿਆ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "The surveys of 600 of the applicants are yet to be completed.",
          "600 आवेदकों के सर्वेक्षण अभी पूरे होने बाकी हैं।",
          "600 ਬਿਨੈਕਾਰਾਂ ਦੇ ਸਰਵੇਖਣ ਅਜੇ ਪੂਰੇ ਹੋਣੇ ਬਾਕੀ ਹਨ।",
        ),
        follows: true,
        why: t(
          "2,400 farmers applied and surveys are complete for 1,800 of them, which leaves 600.",
          "2,400 किसानों ने आवेदन किया और 1,800 के सर्वेक्षण पूरे हुए हैं, यानी 600 बाकी हैं।",
          "2,400 ਕਿਸਾਨਾਂ ਨੇ ਅਰਜ਼ੀ ਦਿੱਤੀ ਅਤੇ 1,800 ਦੇ ਸਰਵੇਖਣ ਪੂਰੇ ਹੋਏ ਹਨ, ਭਾਵ 600 ਬਾਕੀ ਹਨ।",
        ),
      },
      {
        text: t(
          "At least 1,350 of the applicants had a recorded crop loss of 33 per cent or more.",
          "कम से कम 1,350 आवेदकों का दर्ज फसल नुकसान 33 प्रतिशत या उससे अधिक था।",
          "ਘੱਟੋ-ਘੱਟ 1,350 ਬਿਨੈਕਾਰਾਂ ਦਾ ਦਰਜ ਫ਼ਸਲੀ ਨੁਕਸਾਨ 33 ਪ੍ਰਤੀਸ਼ਤ ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਸੀ।",
        ),
        follows: true,
        why: t(
          "1,350 farmers were found eligible and are being paid, and a claim is paid 'only if' a loss of at least 33 per cent is recorded.",
          "1,350 किसान पात्र पाए गए और उन्हें भुगतान हो रहा है, और भुगतान 'तभी' होता है जब कम से कम 33 प्रतिशत नुकसान दर्ज हो।",
          "1,350 ਕਿਸਾਨ ਯੋਗ ਪਾਏ ਗਏ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਭੁਗਤਾਨ ਹੋ ਰਿਹਾ ਹੈ, ਅਤੇ ਭੁਗਤਾਨ 'ਤਦ ਹੀ' ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਘੱਟੋ-ਘੱਟ 33 ਪ੍ਰਤੀਸ਼ਤ ਨੁਕਸਾਨ ਦਰਜ ਹੋਵੇ।",
        ),
      },
      {
        text: t(
          "Every surveyed farmer whose recorded loss was 33 per cent or more has been found eligible.",
          "जिस भी सर्वेक्षित किसान का दर्ज नुकसान 33 प्रतिशत या उससे अधिक था, वह पात्र पाया गया है।",
          "ਜਿਸ ਵੀ ਸਰਵੇਖਣ ਹੋਏ ਕਿਸਾਨ ਦਾ ਦਰਜ ਨੁਕਸਾਨ 33 ਪ੍ਰਤੀਸ਼ਤ ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਸੀ, ਉਹ ਯੋਗ ਪਾਇਆ ਗਿਆ ਹੈ।",
        ),
        follows: false,
        why: t(
          "'Only if' makes a loss of 33 per cent a necessary condition, not a guarantee; a farmer with such a loss may still fail some other requirement.",
          "'तभी' से 33 प्रतिशत नुकसान एक आवश्यक शर्त बनता है, गारंटी नहीं; ऐसे नुकसान वाला किसान किसी अन्य शर्त पर अपात्र भी हो सकता है।",
          "'ਤਦ ਹੀ' ਨਾਲ 33 ਪ੍ਰਤੀਸ਼ਤ ਨੁਕਸਾਨ ਇੱਕ ਜ਼ਰੂਰੀ ਸ਼ਰਤ ਬਣਦਾ ਹੈ, ਗਾਰੰਟੀ ਨਹੀਂ; ਅਜਿਹੇ ਨੁਕਸਾਨ ਵਾਲਾ ਕਿਸਾਨ ਕਿਸੇ ਹੋਰ ਸ਼ਰਤ ਕਾਰਨ ਅਯੋਗ ਵੀ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every eligible farmer has already received the full claim amount.",
          "हर पात्र किसान को दावे की पूरी राशि मिल चुकी है।",
          "ਹਰ ਯੋਗ ਕਿਸਾਨ ਨੂੰ ਦਾਅਵੇ ਦੀ ਪੂਰੀ ਰਕਮ ਮਿਲ ਚੁੱਕੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement says only that payments 'have begun'; that does not mean every eligible farmer has been paid in full.",
          "कथन केवल इतना कहता है कि भुगतान 'शुरू हो गया है'; इसका अर्थ यह नहीं कि हर पात्र किसान को पूरी राशि मिल गई।",
          "ਕਥਨ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਭੁਗਤਾਨ 'ਸ਼ੁਰੂ ਹੋ ਗਿਆ ਹੈ'; ਇਸ ਦਾ ਅਰਥ ਇਹ ਨਹੀਂ ਕਿ ਹਰ ਯੋਗ ਕਿਸਾਨ ਨੂੰ ਪੂਰੀ ਰਕਮ ਮਿਲ ਗਈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP016-EYE-DRIVE",
    cp: "SIF-CP016",
    difficulty: "HARD",
    statement: t(
      "The government hospital in Hoshiarpur began a free eye check-up drive for people above 60 years of age on 1 August. By 30 September, 2,100 people had been checked, and 700 of them were advised cataract surgery. The surgery is free only for people enrolled in the state health scheme. The hospital can perform at most 20 cataract surgeries a day.",
      "होशियारपुर के सरकारी अस्पताल ने 1 अगस्त को 60 वर्ष से अधिक आयु के लोगों के लिए निःशुल्क नेत्र जाँच अभियान शुरू किया। 30 सितंबर तक 2,100 लोगों की जाँच हुई, और उनमें से 700 को मोतियाबिंद की शल्य चिकित्सा की सलाह दी गई। यह शल्य चिकित्सा केवल राज्य स्वास्थ्य योजना में पंजीकृत लोगों के लिए निःशुल्क है। अस्पताल एक दिन में अधिक से अधिक 20 मोतियाबिंद शल्य चिकित्साएँ कर सकता है।",
      "ਹੁਸ਼ਿਆਰਪੁਰ ਦੇ ਸਰਕਾਰੀ ਹਸਪਤਾਲ ਨੇ 1 ਅਗਸਤ ਨੂੰ 60 ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਦੇ ਲੋਕਾਂ ਲਈ ਮੁਫ਼ਤ ਅੱਖਾਂ ਦੀ ਜਾਂਚ ਮੁਹਿੰਮ ਸ਼ੁਰੂ ਕੀਤੀ। 30 ਸਤੰਬਰ ਤੱਕ 2,100 ਲੋਕਾਂ ਦੀ ਜਾਂਚ ਹੋਈ, ਅਤੇ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ 700 ਨੂੰ ਮੋਤੀਆਬਿੰਦ ਦੇ ਅਪਰੇਸ਼ਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਗਈ। ਇਹ ਅਪਰੇਸ਼ਨ ਸਿਰਫ਼ ਰਾਜ ਸਿਹਤ ਯੋਜਨਾ ਵਿੱਚ ਦਰਜ ਲੋਕਾਂ ਲਈ ਮੁਫ਼ਤ ਹੈ। ਹਸਪਤਾਲ ਇੱਕ ਦਿਨ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ 20 ਮੋਤੀਆਬਿੰਦ ਅਪਰੇਸ਼ਨ ਕਰ ਸਕਦਾ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "One-third of the people checked by 30 September were advised cataract surgery.",
          "30 सितंबर तक जाँचे गए लोगों में से एक-तिहाई को मोतियाबिंद की शल्य चिकित्सा की सलाह दी गई।",
          "30 ਸਤੰਬਰ ਤੱਕ ਜਾਂਚੇ ਗਏ ਲੋਕਾਂ ਵਿੱਚੋਂ ਇੱਕ-ਤਿਹਾਈ ਨੂੰ ਮੋਤੀਆਬਿੰਦ ਦੇ ਅਪਰੇਸ਼ਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਗਈ।",
        ),
        follows: true,
        why: t(
          "700 out of 2,100 is the same as 1 out of 3.",
          "2,100 में से 700 का अर्थ है 3 में से 1।",
          "2,100 ਵਿੱਚੋਂ 700 ਦਾ ਅਰਥ ਹੈ 3 ਵਿੱਚੋਂ 1।",
        ),
      },
      {
        text: t(
          "The hospital cannot complete cataract surgery for all 700 advised people within 30 days.",
          "अस्पताल सलाह पाए सभी 700 लोगों की मोतियाबिंद शल्य चिकित्सा 30 दिनों के भीतर पूरी नहीं कर सकता।",
          "ਹਸਪਤਾਲ ਸਲਾਹ ਲੈਣ ਵਾਲੇ ਸਾਰੇ 700 ਲੋਕਾਂ ਦੇ ਮੋਤੀਆਬਿੰਦ ਅਪਰੇਸ਼ਨ 30 ਦਿਨਾਂ ਅੰਦਰ ਪੂਰੇ ਨਹੀਂ ਕਰ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "At most 20 surgeries a day means at most 600 in 30 days, which is fewer than 700.",
          "एक दिन में अधिक से अधिक 20 का अर्थ है 30 दिनों में अधिक से अधिक 600, जो 700 से कम है।",
          "ਇੱਕ ਦਿਨ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ 20 ਦਾ ਅਰਥ ਹੈ 30 ਦਿਨਾਂ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ 600, ਜੋ 700 ਤੋਂ ਘੱਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "All 700 people who were advised surgery will get it free of cost.",
          "शल्य चिकित्सा की सलाह पाए सभी 700 लोगों को यह निःशुल्क मिलेगी।",
          "ਅਪਰੇਸ਼ਨ ਦੀ ਸਲਾਹ ਲੈਣ ਵਾਲੇ ਸਾਰੇ 700 ਲੋਕਾਂ ਨੂੰ ਇਹ ਮੁਫ਼ਤ ਮਿਲੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The surgery is free 'only' for people enrolled in the state health scheme, and we do not know how many of the 700 are enrolled.",
          "शल्य चिकित्सा 'केवल' राज्य स्वास्थ्य योजना में पंजीकृत लोगों के लिए निःशुल्क है, और यह ज्ञात नहीं कि 700 में से कितने पंजीकृत हैं।",
          "ਅਪਰੇਸ਼ਨ 'ਸਿਰਫ਼' ਰਾਜ ਸਿਹਤ ਯੋਜਨਾ ਵਿੱਚ ਦਰਜ ਲੋਕਾਂ ਲਈ ਮੁਫ਼ਤ ਹੈ, ਅਤੇ ਇਹ ਪਤਾ ਨਹੀਂ ਕਿ 700 ਵਿੱਚੋਂ ਕਿੰਨੇ ਦਰਜ ਹਨ।",
        ),
      },
      {
        text: t(
          "Most people above 60 years of age in Hoshiarpur need cataract surgery.",
          "होशियारपुर में 60 वर्ष से अधिक आयु के अधिकतर लोगों को मोतियाबिंद की शल्य चिकित्सा की आवश्यकता है।",
          "ਹੁਸ਼ਿਆਰਪੁਰ ਵਿੱਚ 60 ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਦੇ ਜ਼ਿਆਦਾਤਰ ਲੋਕਾਂ ਨੂੰ ਮੋਤੀਆਬਿੰਦ ਦੇ ਅਪਰੇਸ਼ਨ ਦੀ ਲੋੜ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Only those who came for the check-up are counted, and even among them only one-third were advised surgery.",
          "केवल जाँच के लिए आए लोगों की गिनती हुई है, और उनमें भी केवल एक-तिहाई को शल्य चिकित्सा की सलाह मिली।",
          "ਸਿਰਫ਼ ਜਾਂਚ ਲਈ ਆਏ ਲੋਕਾਂ ਦੀ ਗਿਣਤੀ ਹੋਈ ਹੈ, ਅਤੇ ਉਨ੍ਹਾਂ ਵਿੱਚ ਵੀ ਸਿਰਫ਼ ਇੱਕ-ਤਿਹਾਈ ਨੂੰ ਅਪਰੇਸ਼ਨ ਦੀ ਸਲਾਹ ਮਿਲੀ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP016-MERIT-SCHOLARSHIP",
    cp: "SIF-CP016",
    difficulty: "HARD",
    statement: t(
      "The state's merit scholarship is given to Class 11 students who scored at least 85 per cent marks in Class 10 and whose family income is below 2.5 lakh rupees a year. This year 5,200 students applied, and 3,900 of them met the marks condition. The checking of income certificates is still going on.",
      "राज्य की योग्यता छात्रवृत्ति कक्षा 11 के उन विद्यार्थियों को दी जाती है जिन्होंने कक्षा 10 में कम से कम 85 प्रतिशत अंक प्राप्त किए हों और जिनकी पारिवारिक आय 2.5 लाख रुपये वार्षिक से कम हो। इस वर्ष 5,200 विद्यार्थियों ने आवेदन किया, और उनमें से 3,900 अंकों की शर्त पूरी करते थे। आय प्रमाणपत्रों की जाँच अभी चल रही है।",
      "ਰਾਜ ਦਾ ਯੋਗਤਾ ਵਜ਼ੀਫ਼ਾ ਗਿਆਰ੍ਹਵੀਂ ਜਮਾਤ ਦੇ ਉਨ੍ਹਾਂ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਨੇ ਦਸਵੀਂ ਜਮਾਤ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 85 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਲਏ ਹੋਣ ਅਤੇ ਜਿਨ੍ਹਾਂ ਦੀ ਪਰਿਵਾਰਕ ਆਮਦਨ 2.5 ਲੱਖ ਰੁਪਏ ਸਾਲਾਨਾ ਤੋਂ ਘੱਟ ਹੋਵੇ। ਇਸ ਸਾਲ 5,200 ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਅਰਜ਼ੀ ਦਿੱਤੀ, ਅਤੇ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ 3,900 ਅੰਕਾਂ ਦੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦੇ ਸਨ। ਆਮਦਨ ਪ੍ਰਮਾਣ-ਪੱਤਰਾਂ ਦੀ ਜਾਂਚ ਅਜੇ ਚੱਲ ਰਹੀ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "A student who scored 90 per cent in Class 10 but whose family earns 3 lakh rupees a year cannot get the scholarship.",
          "कक्षा 10 में 90 प्रतिशत अंक पाने वाला विद्यार्थी, जिसकी पारिवारिक आय 3 लाख रुपये वार्षिक है, यह छात्रवृत्ति नहीं पा सकता।",
          "ਦਸਵੀਂ ਜਮਾਤ ਵਿੱਚ 90 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਲੈਣ ਵਾਲਾ ਵਿਦਿਆਰਥੀ, ਜਿਸ ਦੀ ਪਰਿਵਾਰਕ ਆਮਦਨ 3 ਲੱਖ ਰੁਪਏ ਸਾਲਾਨਾ ਹੈ, ਇਹ ਵਜ਼ੀਫ਼ਾ ਨਹੀਂ ਲੈ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "Both conditions must be met; this student meets the marks condition but not the income condition of below 2.5 lakh rupees.",
          "दोनों शर्तें पूरी होनी चाहिए; यह विद्यार्थी अंकों की शर्त पूरी करता है, पर 2.5 लाख रुपये से कम आय की शर्त नहीं।",
          "ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ; ਇਹ ਵਿਦਿਆਰਥੀ ਅੰਕਾਂ ਦੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦਾ ਹੈ, ਪਰ 2.5 ਲੱਖ ਰੁਪਏ ਤੋਂ ਘੱਟ ਆਮਦਨ ਦੀ ਸ਼ਰਤ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "At least 1,300 of this year's applicants are not eligible for the scholarship.",
          "इस वर्ष के आवेदकों में से कम से कम 1,300 इस छात्रवृत्ति के पात्र नहीं हैं।",
          "ਇਸ ਸਾਲ ਦੇ ਬਿਨੈਕਾਰਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ 1,300 ਇਸ ਵਜ਼ੀਫ਼ੇ ਦੇ ਯੋਗ ਨਹੀਂ ਹਨ।",
        ),
        follows: true,
        why: t(
          "5,200 applied and only 3,900 met the marks condition, so 1,300 fail that condition; others may still fail the income test.",
          "5,200 ने आवेदन किया और केवल 3,900 अंकों की शर्त पूरी करते थे, इसलिए 1,300 यह शर्त पूरी नहीं करते; कुछ और आय की शर्त पर भी रह सकते हैं।",
          "5,200 ਨੇ ਅਰਜ਼ੀ ਦਿੱਤੀ ਅਤੇ ਸਿਰਫ਼ 3,900 ਅੰਕਾਂ ਦੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦੇ ਸਨ, ਇਸ ਲਈ 1,300 ਇਹ ਸ਼ਰਤ ਪੂਰੀ ਨਹੀਂ ਕਰਦੇ; ਕੁਝ ਹੋਰ ਆਮਦਨ ਦੀ ਸ਼ਰਤ 'ਤੇ ਵੀ ਰਹਿ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "All 3,900 applicants who met the marks condition will get the scholarship.",
          "अंकों की शर्त पूरी करने वाले सभी 3,900 आवेदकों को छात्रवृत्ति मिलेगी।",
          "ਅੰਕਾਂ ਦੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਨ ਵਾਲੇ ਸਾਰੇ 3,900 ਬਿਨੈਕਾਰਾਂ ਨੂੰ ਵਜ਼ੀਫ਼ਾ ਮਿਲੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Good marks are only one of the two conditions; the income of these applicants is still being checked.",
          "अच्छे अंक दो शर्तों में से केवल एक हैं; इन आवेदकों की आय की जाँच अभी चल रही है।",
          "ਚੰਗੇ ਅੰਕ ਦੋ ਸ਼ਰਤਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਹਨ; ਇਨ੍ਹਾਂ ਬਿਨੈਕਾਰਾਂ ਦੀ ਆਮਦਨ ਦੀ ਜਾਂਚ ਅਜੇ ਚੱਲ ਰਹੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "More than 3,000 of this year's applicants meet both conditions.",
          "इस वर्ष के 3,000 से अधिक आवेदक दोनों शर्तें पूरी करते हैं।",
          "ਇਸ ਸਾਲ ਦੇ 3,000 ਤੋਂ ਵੱਧ ਬਿਨੈਕਾਰ ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "We know only that 3,900 meet the marks condition; until the income check is over, the number meeting both could be anything up to 3,900.",
          "हमें केवल इतना पता है कि 3,900 अंकों की शर्त पूरी करते हैं; आय की जाँच पूरी होने तक दोनों शर्तें पूरी करने वालों की संख्या 3,900 तक कुछ भी हो सकती है।",
          "ਸਾਨੂੰ ਸਿਰਫ਼ ਇੰਨਾ ਪਤਾ ਹੈ ਕਿ 3,900 ਅੰਕਾਂ ਦੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦੇ ਹਨ; ਆਮਦਨ ਦੀ ਜਾਂਚ ਪੂਰੀ ਹੋਣ ਤੱਕ ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਨ ਵਾਲਿਆਂ ਦੀ ਗਿਣਤੀ 3,900 ਤੱਕ ਕੁਝ ਵੀ ਹੋ ਸਕਦੀ ਹੈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------ */
  /* SIF-CP017: mixed                                              */
  /* ------------------------------------------------------------ */
  {
    id: "SIF2-CP017-BRICK-KILN",
    cp: "SIF-CP017",
    difficulty: "EASY",
    statement: t(
      "The gram panchayat of Bhadaur has decided that no new brick kiln will be set up within 500 metres of the village school.",
      "भदौड़ की ग्राम पंचायत ने निर्णय लिया है कि गाँव के विद्यालय से 500 मीटर के भीतर कोई नया ईंट-भट्ठा नहीं लगाया जाएगा।",
      "ਭਦੌੜ ਦੀ ਗ੍ਰਾਮ ਪੰਚਾਇਤ ਨੇ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ ਕਿ ਪਿੰਡ ਦੇ ਸਕੂਲ ਤੋਂ 500 ਮੀਟਰ ਦੇ ਅੰਦਰ ਕੋਈ ਨਵਾਂ ਇੱਟਾਂ ਦਾ ਭੱਠਾ ਨਹੀਂ ਲਗਾਇਆ ਜਾਵੇਗਾ।",
    ),
    inferences: [
      {
        text: t(
          "Under this decision, a new brick kiln cannot be set up 300 metres from the village school.",
          "इस निर्णय के अनुसार गाँव के विद्यालय से 300 मीटर की दूरी पर नया ईंट-भट्ठा नहीं लगाया जा सकता।",
          "ਇਸ ਫ਼ੈਸਲੇ ਅਨੁਸਾਰ ਪਿੰਡ ਦੇ ਸਕੂਲ ਤੋਂ 300 ਮੀਟਰ ਦੀ ਦੂਰੀ 'ਤੇ ਨਵਾਂ ਇੱਟਾਂ ਦਾ ਭੱਠਾ ਨਹੀਂ ਲਗਾਇਆ ਜਾ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "300 metres is within 500 metres of the school, where no new kiln is allowed.",
          "300 मीटर विद्यालय से 500 मीटर के भीतर है, जहाँ कोई नया भट्ठा नहीं लग सकता।",
          "300 ਮੀਟਰ ਸਕੂਲ ਤੋਂ 500 ਮੀਟਰ ਦੇ ਅੰਦਰ ਹੈ, ਜਿੱਥੇ ਕੋਈ ਨਵਾਂ ਭੱਠਾ ਨਹੀਂ ਲੱਗ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "The panchayat has put a limit on where new brick kilns may be set up.",
          "पंचायत ने इस पर रोक लगाई है कि नए ईंट-भट्ठे कहाँ लगाए जा सकते हैं।",
          "ਪੰਚਾਇਤ ਨੇ ਇਸ ਉੱਤੇ ਰੋਕ ਲਾਈ ਹੈ ਕਿ ਨਵੇਂ ਇੱਟਾਂ ਦੇ ਭੱਠੇ ਕਿੱਥੇ ਲਗਾਏ ਜਾ ਸਕਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "Banning new kilns within 500 metres of the school is a limit on where they may be set up.",
          "विद्यालय से 500 मीटर के भीतर नए भट्ठों पर रोक लगाना, उनके स्थान पर लगाई गई सीमा ही है।",
          "ਸਕੂਲ ਤੋਂ 500 ਮੀਟਰ ਦੇ ਅੰਦਰ ਨਵੇਂ ਭੱਠਿਆਂ 'ਤੇ ਰੋਕ ਲਾਉਣਾ, ਉਨ੍ਹਾਂ ਦੀ ਥਾਂ 'ਤੇ ਲਾਈ ਗਈ ਹੱਦ ਹੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Brick kilns already working within 500 metres of the school will be shut down.",
          "विद्यालय से 500 मीटर के भीतर पहले से चल रहे ईंट-भट्ठे बंद कर दिए जाएँगे।",
          "ਸਕੂਲ ਤੋਂ 500 ਮੀਟਰ ਦੇ ਅੰਦਰ ਪਹਿਲਾਂ ਤੋਂ ਚੱਲ ਰਹੇ ਇੱਟਾਂ ਦੇ ਭੱਠੇ ਬੰਦ ਕਰ ਦਿੱਤੇ ਜਾਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The decision is about 'new' kilns only; it says nothing about kilns that are already working.",
          "निर्णय केवल 'नए' भट्ठों के बारे में है; पहले से चल रहे भट्ठों के बारे में यह कुछ नहीं कहता।",
          "ਫ਼ੈਸਲਾ ਸਿਰਫ਼ 'ਨਵੇਂ' ਭੱਠਿਆਂ ਬਾਰੇ ਹੈ; ਪਹਿਲਾਂ ਤੋਂ ਚੱਲ ਰਹੇ ਭੱਠਿਆਂ ਬਾਰੇ ਇਹ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "A new brick kiln may be set up anywhere more than 500 metres from the school.",
          "विद्यालय से 500 मीटर से अधिक दूर कहीं भी नया ईंट-भट्ठा लगाया जा सकता है।",
          "ਸਕੂਲ ਤੋਂ 500 ਮੀਟਰ ਤੋਂ ਵੱਧ ਦੂਰ ਕਿਤੇ ਵੀ ਨਵਾਂ ਇੱਟਾਂ ਦਾ ਭੱਠਾ ਲਗਾਇਆ ਜਾ ਸਕਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The decision only forbids kilns near the school; it does not give permission for every place farther away, where other rules may apply.",
          "निर्णय केवल विद्यालय के पास भट्ठों पर रोक लगाता है; यह दूर के हर स्थान के लिए अनुमति नहीं देता, जहाँ अन्य नियम लागू हो सकते हैं।",
          "ਫ਼ੈਸਲਾ ਸਿਰਫ਼ ਸਕੂਲ ਨੇੜੇ ਭੱਠਿਆਂ 'ਤੇ ਰੋਕ ਲਾਉਂਦਾ ਹੈ; ਇਹ ਦੂਰ ਦੀ ਹਰ ਥਾਂ ਲਈ ਇਜਾਜ਼ਤ ਨਹੀਂ ਦਿੰਦਾ, ਜਿੱਥੇ ਹੋਰ ਨਿਯਮ ਲਾਗੂ ਹੋ ਸਕਦੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP017-KHANNA-BILLS",
    cp: "SIF-CP017",
    difficulty: "MEDIUM",
    statement: t(
      "Most of the 60 shopkeepers in the old grain market of Khanna now give a printed bill for every sale, but a few still give only handwritten slips.",
      "खन्ना की पुरानी अनाज मंडी के 60 दुकानदारों में से अधिकतर अब हर बिक्री पर छपा हुआ बिल देते हैं, लेकिन कुछ अब भी केवल हाथ से लिखी पर्ची देते हैं।",
      "ਖੰਨਾ ਦੀ ਪੁਰਾਣੀ ਅਨਾਜ ਮੰਡੀ ਦੇ 60 ਦੁਕਾਨਦਾਰਾਂ ਵਿੱਚੋਂ ਬਹੁਤੇ ਹੁਣ ਹਰ ਵਿਕਰੀ 'ਤੇ ਛਪਿਆ ਹੋਇਆ ਬਿੱਲ ਦਿੰਦੇ ਹਨ, ਪਰ ਕੁਝ ਅਜੇ ਵੀ ਸਿਰਫ਼ ਹੱਥ ਨਾਲ ਲਿਖੀ ਪਰਚੀ ਦਿੰਦੇ ਹਨ।",
    ),
    inferences: [
      {
        text: t(
          "More than 30 shopkeepers in the old grain market give a printed bill for every sale.",
          "पुरानी अनाज मंडी के 30 से अधिक दुकानदार हर बिक्री पर छपा हुआ बिल देते हैं।",
          "ਪੁਰਾਣੀ ਅਨਾਜ ਮੰਡੀ ਦੇ 30 ਤੋਂ ਵੱਧ ਦੁਕਾਨਦਾਰ ਹਰ ਵਿਕਰੀ 'ਤੇ ਛਪਿਆ ਹੋਇਆ ਬਿੱਲ ਦਿੰਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "'Most' means more than half, and half of 60 is 30.",
          "'अधिकतर' का अर्थ है आधे से अधिक, और 60 का आधा 30 है।",
          "'ਬਹੁਤੇ' ਦਾ ਅਰਥ ਹੈ ਅੱਧੇ ਤੋਂ ਵੱਧ, ਅਤੇ 60 ਦਾ ਅੱਧਾ 30 ਹੈ।",
        ),
      },
      {
        text: t(
          "At least one shopkeeper in the old grain market does not give a printed bill.",
          "पुरानी अनाज मंडी का कम से कम एक दुकानदार छपा हुआ बिल नहीं देता।",
          "ਪੁਰਾਣੀ ਅਨਾਜ ਮੰਡੀ ਦਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਦੁਕਾਨਦਾਰ ਛਪਿਆ ਹੋਇਆ ਬਿੱਲ ਨਹੀਂ ਦਿੰਦਾ।",
        ),
        follows: true,
        why: t(
          "A few shopkeepers still give 'only' handwritten slips, so they do not give printed bills.",
          "कुछ दुकानदार अब भी 'केवल' हाथ से लिखी पर्ची देते हैं, इसलिए वे छपा हुआ बिल नहीं देते।",
          "ਕੁਝ ਦੁਕਾਨਦਾਰ ਅਜੇ ਵੀ 'ਸਿਰਫ਼' ਹੱਥ ਨਾਲ ਲਿਖੀ ਪਰਚੀ ਦਿੰਦੇ ਹਨ, ਇਸ ਲਈ ਉਹ ਛਪਿਆ ਹੋਇਆ ਬਿੱਲ ਨਹੀਂ ਦਿੰਦੇ।",
        ),
      },
      {
        text: t(
          "Shopkeepers who give only handwritten slips will lose their customers.",
          "केवल हाथ से लिखी पर्ची देने वाले दुकानदारों के ग्राहक छूट जाएँगे।",
          "ਸਿਰਫ਼ ਹੱਥ ਨਾਲ ਲਿਖੀ ਪਰਚੀ ਦੇਣ ਵਾਲੇ ਦੁਕਾਨਦਾਰਾਂ ਦੇ ਗਾਹਕ ਟੁੱਟ ਜਾਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The statement says nothing about customers or what will happen to these shops in future.",
          "कथन ग्राहकों के बारे में या इन दुकानों के भविष्य के बारे में कुछ नहीं कहता।",
          "ਕਥਨ ਗਾਹਕਾਂ ਬਾਰੇ ਜਾਂ ਇਨ੍ਹਾਂ ਦੁਕਾਨਾਂ ਦੇ ਭਵਿੱਖ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "Most shopkeepers in Khanna give a printed bill for every sale.",
          "खन्ना के अधिकतर दुकानदार हर बिक्री पर छपा हुआ बिल देते हैं।",
          "ਖੰਨਾ ਦੇ ਬਹੁਤੇ ਦੁਕਾਨਦਾਰ ਹਰ ਵਿਕਰੀ 'ਤੇ ਛਪਿਆ ਹੋਇਆ ਬਿੱਲ ਦਿੰਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement is about the 60 shopkeepers of one market only, not about all the shopkeepers of Khanna.",
          "कथन केवल एक मंडी के 60 दुकानदारों के बारे में है, पूरे खन्ना के दुकानदारों के बारे में नहीं।",
          "ਕਥਨ ਸਿਰਫ਼ ਇੱਕ ਮੰਡੀ ਦੇ 60 ਦੁਕਾਨਦਾਰਾਂ ਬਾਰੇ ਹੈ, ਪੂਰੇ ਖੰਨਾ ਦੇ ਦੁਕਾਨਦਾਰਾਂ ਬਾਰੇ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP017-BANK-PRELIMS",
    cp: "SIF-CP017",
    difficulty: "MEDIUM",
    statement: t(
      "In a bank recruitment preliminary test, Simran scored more marks than Ravi but fewer than Meena. Every candidate who scored 70 or more was selected for the main test, and no one else was. Ravi was selected.",
      "बैंक भर्ती की प्रारंभिक परीक्षा में सिमरन को रवि से अधिक, पर मीना से कम अंक मिले। 70 या उससे अधिक अंक पाने वाले हर अभ्यर्थी को मुख्य परीक्षा के लिए चुना गया, और किसी अन्य को नहीं। रवि को चुना गया।",
      "ਬੈਂਕ ਭਰਤੀ ਦੀ ਮੁੱਢਲੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਸਿਮਰਨ ਨੂੰ ਰਵੀ ਨਾਲੋਂ ਵੱਧ, ਪਰ ਮੀਨਾ ਨਾਲੋਂ ਘੱਟ ਅੰਕ ਮਿਲੇ। 70 ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਅੰਕ ਲੈਣ ਵਾਲੇ ਹਰ ਉਮੀਦਵਾਰ ਨੂੰ ਮੁੱਖ ਪ੍ਰੀਖਿਆ ਲਈ ਚੁਣਿਆ ਗਿਆ, ਅਤੇ ਹੋਰ ਕਿਸੇ ਨੂੰ ਨਹੀਂ। ਰਵੀ ਨੂੰ ਚੁਣਿਆ ਗਿਆ।",
    ),
    inferences: [
      {
        text: t(
          "Meena scored more marks than Ravi.",
          "मीना को रवि से अधिक अंक मिले।",
          "ਮੀਨਾ ਨੂੰ ਰਵੀ ਨਾਲੋਂ ਵੱਧ ਅੰਕ ਮਿਲੇ।",
        ),
        follows: true,
        why: t(
          "Meena scored more than Simran, and Simran scored more than Ravi, so Meena scored more than Ravi.",
          "मीना को सिमरन से अधिक और सिमरन को रवि से अधिक अंक मिले, इसलिए मीना के अंक रवि से अधिक हैं।",
          "ਮੀਨਾ ਨੂੰ ਸਿਮਰਨ ਨਾਲੋਂ ਵੱਧ ਅਤੇ ਸਿਮਰਨ ਨੂੰ ਰਵੀ ਨਾਲੋਂ ਵੱਧ ਅੰਕ ਮਿਲੇ, ਇਸ ਲਈ ਮੀਨਾ ਦੇ ਅੰਕ ਰਵੀ ਨਾਲੋਂ ਵੱਧ ਹਨ।",
        ),
      },
      {
        text: t(
          "Simran was selected for the main test.",
          "सिमरन को मुख्य परीक्षा के लिए चुना गया।",
          "ਸਿਮਰਨ ਨੂੰ ਮੁੱਖ ਪ੍ਰੀਖਿਆ ਲਈ ਚੁਣਿਆ ਗਿਆ।",
        ),
        follows: true,
        why: t(
          "Ravi was selected, so Ravi scored at least 70; Simran scored more than Ravi, and everyone with 70 or more was selected.",
          "रवि को चुना गया, इसलिए रवि के कम से कम 70 अंक थे; सिमरन के अंक रवि से अधिक थे, और 70 या उससे अधिक अंक वाले हर अभ्यर्थी को चुना गया।",
          "ਰਵੀ ਨੂੰ ਚੁਣਿਆ ਗਿਆ, ਇਸ ਲਈ ਰਵੀ ਦੇ ਘੱਟੋ-ਘੱਟ 70 ਅੰਕ ਸਨ; ਸਿਮਰਨ ਦੇ ਅੰਕ ਰਵੀ ਨਾਲੋਂ ਵੱਧ ਸਨ, ਅਤੇ 70 ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਅੰਕਾਂ ਵਾਲੇ ਹਰ ਉਮੀਦਵਾਰ ਨੂੰ ਚੁਣਿਆ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "Meena scored the highest marks among all the candidates in the test.",
          "परीक्षा के सभी अभ्यर्थियों में मीना को सबसे अधिक अंक मिले।",
          "ਪ੍ਰੀਖਿਆ ਦੇ ਸਾਰੇ ਉਮੀਦਵਾਰਾਂ ਵਿੱਚੋਂ ਮੀਨਾ ਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਅੰਕ ਮਿਲੇ।",
        ),
        follows: false,
        why: t(
          "Meena is the highest of these three only; the marks of the other candidates are not known.",
          "मीना केवल इन तीनों में सबसे आगे है; बाकी अभ्यर्थियों के अंक ज्ञात नहीं हैं।",
          "ਮੀਨਾ ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਅੱਗੇ ਹੈ; ਬਾਕੀ ਉਮੀਦਵਾਰਾਂ ਦੇ ਅੰਕ ਪਤਾ ਨਹੀਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Ravi scored exactly 70 marks.",
          "रवि को ठीक 70 अंक मिले।",
          "ਰਵੀ ਨੂੰ ਠੀਕ 70 ਅੰਕ ਮਿਲੇ।",
        ),
        follows: false,
        why: t(
          "Being selected means Ravi scored 70 'or more'; the exact score is not known.",
          "चुने जाने का अर्थ है कि रवि के 70 'या उससे अधिक' अंक थे; ठीक-ठीक अंक ज्ञात नहीं हैं।",
          "ਚੁਣੇ ਜਾਣ ਦਾ ਅਰਥ ਹੈ ਕਿ ਰਵੀ ਦੇ 70 'ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ' ਅੰਕ ਸਨ; ਠੀਕ-ਠੀਕ ਅੰਕ ਪਤਾ ਨਹੀਂ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP017-KANPUR-DRUMS",
    cp: "SIF-CP017",
    difficulty: "HARD",
    statement: t(
      "A survey of 800 households in two wards of Kanpur found that 560 of them store drinking water in plastic drums. Among these 560 households, those that cleaned their drums at least once a week reported fewer cases of diarrhoea than those that did not. The municipal corporation will give free cleaning tablets, but only to households in these two wards.",
      "कानपुर के दो वार्डों के 800 परिवारों के सर्वेक्षण में पाया गया कि उनमें से 560 पीने का पानी प्लास्टिक के ड्रमों में रखते हैं। इन 560 परिवारों में से जो परिवार सप्ताह में कम से कम एक बार अपने ड्रम साफ़ करते थे, उन्होंने ऐसा न करने वालों की तुलना में दस्त के कम मामले बताए। नगर निगम सफ़ाई की निःशुल्क गोलियाँ देगा, लेकिन केवल इन्हीं दो वार्डों के परिवारों को।",
      "ਕਾਨਪੁਰ ਦੇ ਦੋ ਵਾਰਡਾਂ ਦੇ 800 ਪਰਿਵਾਰਾਂ ਦੇ ਸਰਵੇਖਣ ਵਿੱਚ ਪਤਾ ਲੱਗਾ ਕਿ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ 560 ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਪਲਾਸਟਿਕ ਦੇ ਡਰੰਮਾਂ ਵਿੱਚ ਰੱਖਦੇ ਹਨ। ਇਨ੍ਹਾਂ 560 ਪਰਿਵਾਰਾਂ ਵਿੱਚੋਂ ਜਿਹੜੇ ਹਫ਼ਤੇ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਵਾਰ ਆਪਣੇ ਡਰੰਮ ਸਾਫ਼ ਕਰਦੇ ਸਨ, ਉਨ੍ਹਾਂ ਨੇ ਅਜਿਹਾ ਨਾ ਕਰਨ ਵਾਲਿਆਂ ਨਾਲੋਂ ਦਸਤ ਦੇ ਘੱਟ ਮਾਮਲੇ ਦੱਸੇ। ਨਗਰ ਨਿਗਮ ਸਫ਼ਾਈ ਲਈ ਮੁਫ਼ਤ ਗੋਲੀਆਂ ਦੇਵੇਗਾ, ਪਰ ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ਦੋ ਵਾਰਡਾਂ ਦੇ ਪਰਿਵਾਰਾਂ ਨੂੰ।",
    ),
    inferences: [
      {
        text: t(
          "Seven-tenths of the households surveyed store drinking water in plastic drums.",
          "सर्वेक्षण में शामिल परिवारों में से सात-दसवाँ भाग पीने का पानी प्लास्टिक के ड्रमों में रखता है।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਸ਼ਾਮਲ ਪਰਿਵਾਰਾਂ ਵਿੱਚੋਂ ਸੱਤ-ਦਸਵਾਂ ਹਿੱਸਾ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਪਲਾਸਟਿਕ ਦੇ ਡਰੰਮਾਂ ਵਿੱਚ ਰੱਖਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "560 out of 800 is the same as 7 out of 10.",
          "800 में से 560 का अर्थ है 10 में से 7।",
          "800 ਵਿੱਚੋਂ 560 ਦਾ ਅਰਥ ਹੈ 10 ਵਿੱਚੋਂ 7।",
        ),
      },
      {
        text: t(
          "A household in any other ward of Kanpur will not get the free tablets under this plan.",
          "इस योजना में कानपुर के किसी अन्य वार्ड के परिवार को निःशुल्क गोलियाँ नहीं मिलेंगी।",
          "ਇਸ ਯੋਜਨਾ ਹੇਠ ਕਾਨਪੁਰ ਦੇ ਕਿਸੇ ਹੋਰ ਵਾਰਡ ਦੇ ਪਰਿਵਾਰ ਨੂੰ ਮੁਫ਼ਤ ਗੋਲੀਆਂ ਨਹੀਂ ਮਿਲਣਗੀਆਂ।",
        ),
        follows: true,
        why: t(
          "The tablets will be given 'only' to households in the two surveyed wards.",
          "गोलियाँ 'केवल' सर्वेक्षण वाले दो वार्डों के परिवारों को दी जाएँगी।",
          "ਗੋਲੀਆਂ 'ਸਿਰਫ਼' ਸਰਵੇਖਣ ਵਾਲੇ ਦੋ ਵਾਰਡਾਂ ਦੇ ਪਰਿਵਾਰਾਂ ਨੂੰ ਦਿੱਤੀਆਂ ਜਾਣਗੀਆਂ।",
        ),
      },
      {
        text: t(
          "Cleaning the drums once a week prevents diarrhoea in every household.",
          "सप्ताह में एक बार ड्रम साफ़ करने से हर परिवार में दस्त की रोकथाम हो जाती है।",
          "ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ਵਾਰ ਡਰੰਮ ਸਾਫ਼ ਕਰਨ ਨਾਲ ਹਰ ਪਰਿਵਾਰ ਵਿੱਚ ਦਸਤ ਦੀ ਰੋਕਥਾਮ ਹੋ ਜਾਂਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The survey found 'fewer' cases among such households, not none, and a link found in a survey does not prove a sure cause.",
          "सर्वेक्षण में ऐसे परिवारों में 'कम' मामले मिले, शून्य नहीं; और सर्वेक्षण में दिखा संबंध पक्का कारण सिद्ध नहीं करता।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਅਜਿਹੇ ਪਰਿਵਾਰਾਂ ਵਿੱਚ 'ਘੱਟ' ਮਾਮਲੇ ਮਿਲੇ, ਸਿਫ਼ਰ ਨਹੀਂ; ਅਤੇ ਸਰਵੇਖਣ ਵਿੱਚ ਦਿਸਿਆ ਸੰਬੰਧ ਪੱਕਾ ਕਾਰਨ ਸਾਬਤ ਨਹੀਂ ਕਰਦਾ।",
        ),
      },
      {
        text: t(
          "Most households in Kanpur store drinking water in plastic drums.",
          "कानपुर के अधिकतर परिवार पीने का पानी प्लास्टिक के ड्रमों में रखते हैं।",
          "ਕਾਨਪੁਰ ਦੇ ਜ਼ਿਆਦਾਤਰ ਪਰਿਵਾਰ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਪਲਾਸਟਿਕ ਦੇ ਡਰੰਮਾਂ ਵਿੱਚ ਰੱਖਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Only households in two wards were surveyed; the result cannot be applied to the whole city.",
          "केवल दो वार्डों के परिवारों का सर्वेक्षण हुआ; इस परिणाम को पूरे शहर पर लागू नहीं किया जा सकता।",
          "ਸਿਰਫ਼ ਦੋ ਵਾਰਡਾਂ ਦੇ ਪਰਿਵਾਰਾਂ ਦਾ ਸਰਵੇਖਣ ਹੋਇਆ; ਇਸ ਨਤੀਜੇ ਨੂੰ ਪੂਰੇ ਸ਼ਹਿਰ 'ਤੇ ਲਾਗੂ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP017-FREE-POWER",
    cp: "SIF-CP017",
    difficulty: "HARD",
    statement: t(
      "The state power corporation has announced that from 1 July, homes using up to 300 units of electricity a month will get it free, provided the home's electricity account was linked to the owner's identity card by 30 June. By 30 June, 72 per cent of household electricity accounts in Faridkot had been linked. A farmers' group welcomed the scheme, while a shopkeepers' association demanded that small shops also be covered.",
      "राज्य विद्युत निगम ने घोषणा की है कि 1 जुलाई से जिन घरों में महीने में 300 यूनिट तक बिजली खर्च होगी, उन्हें बिजली मुफ़्त मिलेगी, बशर्ते घर का बिजली खाता 30 जून तक मालिक के पहचान पत्र से जुड़ गया हो। 30 जून तक फरीदकोट के 72 प्रतिशत घरेलू बिजली खाते जुड़ चुके थे। एक किसान संगठन ने योजना का स्वागत किया, जबकि एक दुकानदार संघ ने माँग की कि छोटी दुकानों को भी इसमें शामिल किया जाए।",
      "ਰਾਜ ਬਿਜਲੀ ਨਿਗਮ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ 1 ਜੁਲਾਈ ਤੋਂ ਜਿਨ੍ਹਾਂ ਘਰਾਂ ਵਿੱਚ ਮਹੀਨੇ ਵਿੱਚ 300 ਯੂਨਿਟ ਤੱਕ ਬਿਜਲੀ ਖ਼ਰਚ ਹੋਵੇਗੀ, ਉਨ੍ਹਾਂ ਨੂੰ ਬਿਜਲੀ ਮੁਫ਼ਤ ਮਿਲੇਗੀ, ਬਸ਼ਰਤੇ ਘਰ ਦਾ ਬਿਜਲੀ ਖਾਤਾ 30 ਜੂਨ ਤੱਕ ਮਾਲਕ ਦੇ ਪਛਾਣ ਪੱਤਰ ਨਾਲ ਜੁੜ ਗਿਆ ਹੋਵੇ। 30 ਜੂਨ ਤੱਕ ਫ਼ਰੀਦਕੋਟ ਦੇ 72 ਪ੍ਰਤੀਸ਼ਤ ਘਰੇਲੂ ਬਿਜਲੀ ਖਾਤੇ ਜੁੜ ਚੁੱਕੇ ਸਨ। ਇੱਕ ਕਿਸਾਨ ਜਥੇਬੰਦੀ ਨੇ ਯੋਜਨਾ ਦਾ ਸਵਾਗਤ ਕੀਤਾ, ਜਦਕਿ ਇੱਕ ਦੁਕਾਨਦਾਰ ਸੰਘ ਨੇ ਮੰਗ ਕੀਤੀ ਕਿ ਛੋਟੀਆਂ ਦੁਕਾਨਾਂ ਨੂੰ ਵੀ ਇਸ ਵਿੱਚ ਸ਼ਾਮਲ ਕੀਤਾ ਜਾਵੇ।",
    ),
    inferences: [
      {
        text: t(
          "More than a quarter of the household electricity accounts in Faridkot cannot get free electricity under this scheme from 1 July.",
          "फरीदकोट के एक-चौथाई से अधिक घरेलू बिजली खाते 1 जुलाई से इस योजना में मुफ़्त बिजली नहीं पा सकते।",
          "ਫ਼ਰੀਦਕੋਟ ਦੇ ਇੱਕ-ਚੌਥਾਈ ਤੋਂ ਵੱਧ ਘਰੇਲੂ ਬਿਜਲੀ ਖਾਤੇ 1 ਜੁਲਾਈ ਤੋਂ ਇਸ ਯੋਜਨਾ ਹੇਠ ਮੁਫ਼ਤ ਬਿਜਲੀ ਨਹੀਂ ਲੈ ਸਕਦੇ।",
        ),
        follows: true,
        why: t(
          "28 per cent of the accounts were not linked by 30 June, and linking by that date is required; 28 per cent is more than a quarter.",
          "28 प्रतिशत खाते 30 जून तक नहीं जुड़े थे, और उस तिथि तक जुड़ना ज़रूरी शर्त है; 28 प्रतिशत एक-चौथाई से अधिक है।",
          "28 ਪ੍ਰਤੀਸ਼ਤ ਖਾਤੇ 30 ਜੂਨ ਤੱਕ ਨਹੀਂ ਜੁੜੇ ਸਨ, ਅਤੇ ਉਸ ਮਿਤੀ ਤੱਕ ਜੁੜਨਾ ਜ਼ਰੂਰੀ ਸ਼ਰਤ ਹੈ; 28 ਪ੍ਰਤੀਸ਼ਤ ਇੱਕ-ਚੌਥਾਈ ਤੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "The shopkeepers' association wants small shops to be included in the scheme.",
          "दुकानदार संघ चाहता है कि छोटी दुकानों को योजना में शामिल किया जाए।",
          "ਦੁਕਾਨਦਾਰ ਸੰਘ ਚਾਹੁੰਦਾ ਹੈ ਕਿ ਛੋਟੀਆਂ ਦੁਕਾਨਾਂ ਨੂੰ ਯੋਜਨਾ ਵਿੱਚ ਸ਼ਾਮਲ ਕੀਤਾ ਜਾਵੇ।",
        ),
        follows: true,
        why: t(
          "The association 'demanded' that small shops also be covered, which is the same as wanting them included.",
          "संघ ने 'माँग' की कि छोटी दुकानें भी शामिल हों, जिसका अर्थ यही है कि वह उन्हें शामिल कराना चाहता है।",
          "ਸੰਘ ਨੇ 'ਮੰਗ' ਕੀਤੀ ਕਿ ਛੋਟੀਆਂ ਦੁਕਾਨਾਂ ਵੀ ਸ਼ਾਮਲ ਹੋਣ, ਜਿਸ ਦਾ ਅਰਥ ਇਹੀ ਹੈ ਕਿ ਉਹ ਉਨ੍ਹਾਂ ਨੂੰ ਸ਼ਾਮਲ ਕਰਵਾਉਣਾ ਚਾਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "72 per cent of the household electricity accounts in Faridkot will get free electricity in July.",
          "फरीदकोट के 72 प्रतिशत घरेलू बिजली खातों को जुलाई में मुफ़्त बिजली मिलेगी।",
          "ਫ਼ਰੀਦਕੋਟ ਦੇ 72 ਪ੍ਰਤੀਸ਼ਤ ਘਰੇਲੂ ਬਿਜਲੀ ਖਾਤਿਆਂ ਨੂੰ ਜੁਲਾਈ ਵਿੱਚ ਮੁਫ਼ਤ ਬਿਜਲੀ ਮਿਲੇਗੀ।",
        ),
        follows: false,
        why: t(
          "Linking is only one condition; a linked home must also use no more than 300 units, and we do not know how many do.",
          "खाता जुड़ना केवल एक शर्त है; जुड़े हुए घर का खर्च भी 300 यूनिट तक होना चाहिए, और यह ज्ञात नहीं कि ऐसे कितने घर हैं।",
          "ਖਾਤਾ ਜੁੜਨਾ ਸਿਰਫ਼ ਇੱਕ ਸ਼ਰਤ ਹੈ; ਜੁੜੇ ਹੋਏ ਘਰ ਦਾ ਖ਼ਰਚ ਵੀ 300 ਯੂਨਿਟ ਤੱਕ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਅਤੇ ਇਹ ਪਤਾ ਨਹੀਂ ਕਿ ਅਜਿਹੇ ਕਿੰਨੇ ਘਰ ਹਨ।",
        ),
      },
      {
        text: t(
          "The farmers' group is against including small shops in the scheme.",
          "किसान संगठन छोटी दुकानों को योजना में शामिल करने के विरुद्ध है।",
          "ਕਿਸਾਨ ਜਥੇਬੰਦੀ ਛੋਟੀਆਂ ਦੁਕਾਨਾਂ ਨੂੰ ਯੋਜਨਾ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰਨ ਦੇ ਵਿਰੁੱਧ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The farmers' group only welcomed the scheme; nothing is said about its view on small shops.",
          "किसान संगठन ने केवल योजना का स्वागत किया; छोटी दुकानों पर उसकी राय के बारे में कुछ नहीं कहा गया।",
          "ਕਿਸਾਨ ਜਥੇਬੰਦੀ ਨੇ ਸਿਰਫ਼ ਯੋਜਨਾ ਦਾ ਸਵਾਗਤ ਕੀਤਾ; ਛੋਟੀਆਂ ਦੁਕਾਨਾਂ ਬਾਰੇ ਉਸ ਦੀ ਰਾਇ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
    ],
  },
];

export const SIF_V2_PASSAGES: readonly SifV2Passage[] = [
  {
    id: "SIF2-PSG-RURAL-BANK",
    cp: "SIF-CP016",
    difficulty: "MEDIUM",
    passage: t(
      "Last financial year, a regional rural bank in Punjab opened 25 new branches, all in villages that had no other bank within 5 kilometres. Its deposits grew by 14 per cent, while its loans to small farmers grew by 22 per cent. The share of its loans not repaid on time fell from 8 per cent to 6 per cent. Bank officials said that the new branches had drawn many first-time account holders, especially women. The bank now plans to attach a local banking agent to each new branch, who will visit nearby hamlets twice a week.",
      "पिछले वित्त वर्ष में पंजाब के एक क्षेत्रीय ग्रामीण बैंक ने 25 नई शाखाएँ खोलीं, और ये सभी ऐसे गाँवों में थीं जहाँ 5 किलोमीटर के भीतर कोई दूसरा बैंक नहीं था। बैंक की जमा राशि 14 प्रतिशत बढ़ी, जबकि छोटे किसानों को दिए गए उसके ऋण 22 प्रतिशत बढ़े। समय पर न चुकाए गए ऋणों का हिस्सा 8 प्रतिशत से घटकर 6 प्रतिशत रह गया। बैंक अधिकारियों ने कहा कि नई शाखाओं में पहली बार खाता खुलवाने वाले बहुत से लोग आए, विशेषकर महिलाएँ। अब बैंक हर नई शाखा के साथ एक स्थानीय बैंक मित्र जोड़ने की योजना बना रहा है, जिसका काम सप्ताह में दो बार आसपास की छोटी बस्तियों का दौरा करना होगा।",
      "ਪਿਛਲੇ ਵਿੱਤੀ ਸਾਲ ਵਿੱਚ ਪੰਜਾਬ ਦੇ ਇੱਕ ਖੇਤਰੀ ਪੇਂਡੂ ਬੈਂਕ ਨੇ 25 ਨਵੀਆਂ ਸ਼ਾਖਾਵਾਂ ਖੋਲ੍ਹੀਆਂ, ਅਤੇ ਇਹ ਸਾਰੀਆਂ ਅਜਿਹੇ ਪਿੰਡਾਂ ਵਿੱਚ ਸਨ ਜਿੱਥੇ 5 ਕਿਲੋਮੀਟਰ ਦੇ ਅੰਦਰ ਕੋਈ ਹੋਰ ਬੈਂਕ ਨਹੀਂ ਸੀ। ਬੈਂਕ ਦੀ ਜਮ੍ਹਾਂ ਰਾਸ਼ੀ 14 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ, ਜਦਕਿ ਛੋਟੇ ਕਿਸਾਨਾਂ ਨੂੰ ਦਿੱਤੇ ਉਸ ਦੇ ਕਰਜ਼ੇ 22 ਪ੍ਰਤੀਸ਼ਤ ਵਧੇ। ਸਮੇਂ ਸਿਰ ਨਾ ਮੋੜੇ ਗਏ ਕਰਜ਼ਿਆਂ ਦਾ ਹਿੱਸਾ 8 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਘਟ ਕੇ 6 ਪ੍ਰਤੀਸ਼ਤ ਰਹਿ ਗਿਆ। ਬੈਂਕ ਅਧਿਕਾਰੀਆਂ ਨੇ ਕਿਹਾ ਕਿ ਨਵੀਆਂ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਪਹਿਲੀ ਵਾਰ ਖਾਤਾ ਖੁਲ੍ਹਵਾਉਣ ਵਾਲੇ ਬਹੁਤ ਸਾਰੇ ਲੋਕ ਆਏ, ਖ਼ਾਸ ਕਰਕੇ ਔਰਤਾਂ। ਹੁਣ ਬੈਂਕ ਹਰ ਨਵੀਂ ਸ਼ਾਖਾ ਨਾਲ ਇੱਕ ਸਥਾਨਕ ਬੈਂਕ ਮਿੱਤਰ ਜੋੜਨ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਿਹਾ ਹੈ, ਜਿਸ ਦਾ ਕੰਮ ਹਫ਼ਤੇ ਵਿੱਚ ਦੋ ਵਾਰ ਨੇੜਲੀਆਂ ਢਾਣੀਆਂ ਦਾ ਦੌਰਾ ਕਰਨਾ ਹੋਵੇਗਾ।",
    ),
    claims: [
      {
        text: t(
          "Last year, the bank's loans to small farmers grew faster than its deposits.",
          "पिछले वर्ष बैंक के छोटे किसानों को दिए गए ऋण उसकी जमा राशि से अधिक तेज़ी से बढ़े।",
          "ਪਿਛਲੇ ਸਾਲ ਬੈਂਕ ਦੇ ਛੋਟੇ ਕਿਸਾਨਾਂ ਨੂੰ ਦਿੱਤੇ ਕਰਜ਼ੇ ਉਸ ਦੀ ਜਮ੍ਹਾਂ ਰਾਸ਼ੀ ਨਾਲੋਂ ਵੱਧ ਤੇਜ਼ੀ ਨਾਲ ਵਧੇ।",
        ),
        grade: "DEFINITELY_TRUE",
        why: t(
          "Loans to small farmers grew by 22 per cent and deposits by 14 per cent, as the passage states.",
          "गद्यांश के अनुसार छोटे किसानों के ऋण 22 प्रतिशत और जमा राशि 14 प्रतिशत बढ़ी।",
          "ਪੈਰੇ ਅਨੁਸਾਰ ਛੋਟੇ ਕਿਸਾਨਾਂ ਦੇ ਕਰਜ਼ੇ 22 ਪ੍ਰਤੀਸ਼ਤ ਅਤੇ ਜਮ੍ਹਾਂ ਰਾਸ਼ੀ 14 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ।",
        ),
      },
      {
        text: t(
          "People in hamlets near the new branches will find it easier to use banking services once the agents start their visits.",
          "बैंक मित्रों के आने-जाने के बाद नई शाखाओं के पास की छोटी बस्तियों के लोगों के लिए बैंक सेवाएँ लेना आसान हो जाएगा।",
          "ਬੈਂਕ ਮਿੱਤਰਾਂ ਦੇ ਗੇੜੇ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਬਾਅਦ ਨਵੀਆਂ ਸ਼ਾਖਾਵਾਂ ਨੇੜਲੀਆਂ ਢਾਣੀਆਂ ਦੇ ਲੋਕਾਂ ਲਈ ਬੈਂਕ ਸੇਵਾਵਾਂ ਲੈਣਾ ਸੌਖਾ ਹੋ ਜਾਵੇਗਾ।",
        ),
        grade: "PROBABLY_TRUE",
        why: t(
          "Agents visiting the hamlets twice a week will bring banking closer to these people, so this is likely, though the passage does not say it.",
          "बैंक मित्र सप्ताह में दो बार बस्तियों में जाएँगे, जिससे बैंक सेवा लोगों के पास पहुँचेगी; गद्यांश ऐसा कहता नहीं, पर यह संभावित है।",
          "ਬੈਂਕ ਮਿੱਤਰ ਹਫ਼ਤੇ ਵਿੱਚ ਦੋ ਵਾਰ ਢਾਣੀਆਂ ਵਿੱਚ ਜਾਣਗੇ, ਜਿਸ ਨਾਲ ਬੈਂਕ ਸੇਵਾ ਲੋਕਾਂ ਦੇ ਨੇੜੇ ਪਹੁੰਚੇਗੀ; ਪੈਰਾ ਅਜਿਹਾ ਕਹਿੰਦਾ ਨਹੀਂ, ਪਰ ਇਹ ਸੰਭਾਵਿਤ ਹੈ।",
        ),
      },
      {
        text: t(
          "The bank opened more new branches last year than any other bank in Punjab.",
          "पिछले वर्ष इस बैंक ने पंजाब के किसी भी अन्य बैंक से अधिक नई शाखाएँ खोलीं।",
          "ਪਿਛਲੇ ਸਾਲ ਇਸ ਬੈਂਕ ਨੇ ਪੰਜਾਬ ਦੇ ਕਿਸੇ ਵੀ ਹੋਰ ਬੈਂਕ ਨਾਲੋਂ ਵੱਧ ਨਵੀਆਂ ਸ਼ਾਖਾਵਾਂ ਖੋਲ੍ਹੀਆਂ।",
        ),
        grade: "DATA_INADEQUATE",
        why: t(
          "The passage describes only this one bank, so there is no basis to compare it with other banks.",
          "गद्यांश केवल इसी एक बैंक का वर्णन करता है, इसलिए अन्य बैंकों से तुलना का कोई आधार नहीं है।",
          "ਪੈਰਾ ਸਿਰਫ਼ ਇਸੇ ਇੱਕ ਬੈਂਕ ਦਾ ਵੇਰਵਾ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਹੋਰ ਬੈਂਕਾਂ ਨਾਲ ਤੁਲਨਾ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Most of the first-time account holders at the new branches were men.",
          "नई शाखाओं में पहली बार खाता खुलवाने वालों में अधिकतर पुरुष थे।",
          "ਨਵੀਆਂ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਪਹਿਲੀ ਵਾਰ ਖਾਤਾ ਖੁਲ੍ਹਵਾਉਣ ਵਾਲਿਆਂ ਵਿੱਚੋਂ ਜ਼ਿਆਦਾਤਰ ਮਰਦ ਸਨ।",
        ),
        grade: "PROBABLY_FALSE",
        why: t(
          "Officials said the new account holders were 'especially women', which makes a majority of men unlikely, though exact numbers are not given.",
          "अधिकारियों ने कहा कि नए खाताधारकों में 'विशेषकर महिलाएँ' थीं, इसलिए पुरुषों का बहुमत होना असंभावित है, यद्यपि ठीक संख्या नहीं दी गई।",
          "ਅਧਿਕਾਰੀਆਂ ਨੇ ਕਿਹਾ ਕਿ ਨਵੇਂ ਖਾਤਾਧਾਰਕਾਂ ਵਿੱਚ 'ਖ਼ਾਸ ਕਰਕੇ ਔਰਤਾਂ' ਸਨ, ਇਸ ਲਈ ਮਰਦਾਂ ਦੀ ਬਹੁਗਿਣਤੀ ਹੋਣਾ ਅਸੰਭਾਵਿਤ ਹੈ, ਭਾਵੇਂ ਠੀਕ ਗਿਣਤੀ ਨਹੀਂ ਦਿੱਤੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "Some of the 25 new branches were opened in towns that already had other banks close by.",
          "25 नई शाखाओं में से कुछ ऐसे कस्बों में खोली गईं जहाँ पास में पहले से दूसरे बैंक थे।",
          "25 ਨਵੀਆਂ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚੋਂ ਕੁਝ ਅਜਿਹੇ ਕਸਬਿਆਂ ਵਿੱਚ ਖੋਲ੍ਹੀਆਂ ਗਈਆਂ ਜਿੱਥੇ ਨੇੜੇ ਪਹਿਲਾਂ ਤੋਂ ਹੋਰ ਬੈਂਕ ਸਨ।",
        ),
        grade: "DEFINITELY_FALSE",
        why: t(
          "The passage says all 25 branches are in villages with no other bank within 5 kilometres.",
          "गद्यांश कहता है कि सभी 25 शाखाएँ ऐसे गाँवों में हैं जहाँ 5 किलोमीटर के भीतर कोई दूसरा बैंक नहीं है।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਸਾਰੀਆਂ 25 ਸ਼ਾਖਾਵਾਂ ਅਜਿਹੇ ਪਿੰਡਾਂ ਵਿੱਚ ਹਨ ਜਿੱਥੇ 5 ਕਿਲੋਮੀਟਰ ਦੇ ਅੰਦਰ ਕੋਈ ਹੋਰ ਬੈਂਕ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-PSG-DIRECT-SEEDING",
    cp: "SIF-CP016",
    difficulty: "HARD",
    passage: t(
      "To save groundwater, the state government offered farmers 1,500 rupees per acre to sow paddy by direct seeding instead of transplanting. Direct seeding uses about one-fifth less water, but weeds must be controlled within the first three weeks. In the first year, farmers registered 1.2 lakh acres under the scheme against a target of 5 lakh acres. Field officers found that where weeds were controlled in time, direct-seeded fields gave nearly the same yield as transplanted fields. Several farmers who gave up the method said they could not get weedicide in time.",
      "भूजल बचाने के लिए राज्य सरकार ने किसानों को धान की रोपाई के स्थान पर सीधी बिजाई करने पर प्रति एकड़ 1,500 रुपये देने की पेशकश की। सीधी बिजाई में लगभग पाँचवाँ भाग कम पानी लगता है, लेकिन पहले तीन सप्ताह के भीतर खरपतवार पर नियंत्रण करना ज़रूरी होता है। पहले वर्ष में किसानों ने 5 लाख एकड़ के लक्ष्य के मुकाबले इस योजना में 1.2 लाख एकड़ का पंजीकरण कराया। क्षेत्र अधिकारियों ने पाया कि जहाँ खरपतवार पर समय से नियंत्रण किया गया, वहाँ सीधी बिजाई वाले खेतों में रोपाई वाले खेतों के लगभग बराबर उपज हुई। यह तरीका छोड़ने वाले कई किसानों ने कहा कि उन्हें समय पर खरपतवारनाशी नहीं मिल पाया।",
      "ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਬਚਾਉਣ ਲਈ ਰਾਜ ਸਰਕਾਰ ਨੇ ਕਿਸਾਨਾਂ ਨੂੰ ਝੋਨੇ ਦੀ ਲੁਆਈ ਦੀ ਥਾਂ ਸਿੱਧੀ ਬਿਜਾਈ ਕਰਨ 'ਤੇ ਪ੍ਰਤੀ ਏਕੜ 1,500 ਰੁਪਏ ਦੇਣ ਦੀ ਪੇਸ਼ਕਸ਼ ਕੀਤੀ। ਸਿੱਧੀ ਬਿਜਾਈ ਵਿੱਚ ਲਗਭਗ ਪੰਜਵਾਂ ਹਿੱਸਾ ਘੱਟ ਪਾਣੀ ਲੱਗਦਾ ਹੈ, ਪਰ ਪਹਿਲੇ ਤਿੰਨ ਹਫ਼ਤਿਆਂ ਅੰਦਰ ਨਦੀਨਾਂ 'ਤੇ ਕਾਬੂ ਪਾਉਣਾ ਜ਼ਰੂਰੀ ਹੁੰਦਾ ਹੈ। ਪਹਿਲੇ ਸਾਲ ਕਿਸਾਨਾਂ ਨੇ 5 ਲੱਖ ਏਕੜ ਦੇ ਟੀਚੇ ਦੇ ਮੁਕਾਬਲੇ ਇਸ ਯੋਜਨਾ ਹੇਠ 1.2 ਲੱਖ ਏਕੜ ਦਰਜ ਕਰਵਾਏ। ਖੇਤ ਅਧਿਕਾਰੀਆਂ ਨੇ ਵੇਖਿਆ ਕਿ ਜਿੱਥੇ ਨਦੀਨਾਂ 'ਤੇ ਸਮੇਂ ਸਿਰ ਕਾਬੂ ਪਾਇਆ ਗਿਆ, ਉੱਥੇ ਸਿੱਧੀ ਬਿਜਾਈ ਵਾਲੇ ਖੇਤਾਂ ਦਾ ਝਾੜ ਲੁਆਈ ਵਾਲੇ ਖੇਤਾਂ ਦੇ ਲਗਭਗ ਬਰਾਬਰ ਰਿਹਾ। ਇਹ ਤਰੀਕਾ ਛੱਡਣ ਵਾਲੇ ਕਈ ਕਿਸਾਨਾਂ ਨੇ ਕਿਹਾ ਕਿ ਉਨ੍ਹਾਂ ਨੂੰ ਸਮੇਂ ਸਿਰ ਨਦੀਨਨਾਸ਼ਕ ਨਹੀਂ ਮਿਲ ਸਕਿਆ।",
    ),
    claims: [
      {
        text: t(
          "Less than a quarter of the target area was registered under the scheme in the first year.",
          "पहले वर्ष में योजना के तहत लक्ष्य क्षेत्र के एक-चौथाई से कम का पंजीकरण हुआ।",
          "ਪਹਿਲੇ ਸਾਲ ਯੋਜਨਾ ਹੇਠ ਟੀਚੇ ਵਾਲੇ ਰਕਬੇ ਦੇ ਇੱਕ-ਚੌਥਾਈ ਤੋਂ ਘੱਟ ਦਾ ਇੰਦਰਾਜ ਹੋਇਆ।",
        ),
        grade: "DEFINITELY_TRUE",
        why: t(
          "A quarter of 5 lakh acres is 1.25 lakh acres, and only 1.2 lakh acres were registered.",
          "5 लाख एकड़ का एक-चौथाई 1.25 लाख एकड़ है, और केवल 1.2 लाख एकड़ का पंजीकरण हुआ।",
          "5 ਲੱਖ ਏਕੜ ਦਾ ਇੱਕ-ਚੌਥਾਈ 1.25 ਲੱਖ ਏਕੜ ਹੈ, ਅਤੇ ਸਿਰਫ਼ 1.2 ਲੱਖ ਏਕੜ ਦਰਜ ਹੋਏ।",
        ),
      },
      {
        text: t(
          "A timely supply of weedicide would help more farmers stay with direct seeding.",
          "खरपतवारनाशी की समय पर आपूर्ति से अधिक किसान सीधी बिजाई जारी रख पाएँगे।",
          "ਨਦੀਨਨਾਸ਼ਕ ਦੀ ਸਮੇਂ ਸਿਰ ਪੂਰਤੀ ਨਾਲ ਵੱਧ ਕਿਸਾਨ ਸਿੱਧੀ ਬਿਜਾਈ ਜਾਰੀ ਰੱਖ ਸਕਣਗੇ।",
        ),
        grade: "PROBABLY_TRUE",
        why: t(
          "Farmers who gave up the method blamed late weedicide, so a timely supply would likely keep more of them; the passage does not state this outright.",
          "तरीका छोड़ने वाले किसानों ने देर से मिली खरपतवारनाशी को कारण बताया, इसलिए समय पर आपूर्ति से अधिक किसानों के टिके रहने की संभावना है; गद्यांश यह सीधे नहीं कहता।",
          "ਤਰੀਕਾ ਛੱਡਣ ਵਾਲੇ ਕਿਸਾਨਾਂ ਨੇ ਦੇਰ ਨਾਲ ਮਿਲੇ ਨਦੀਨਨਾਸ਼ਕ ਨੂੰ ਕਾਰਨ ਦੱਸਿਆ, ਇਸ ਲਈ ਸਮੇਂ ਸਿਰ ਪੂਰਤੀ ਨਾਲ ਵੱਧ ਕਿਸਾਨਾਂ ਦੇ ਟਿਕੇ ਰਹਿਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ; ਪੈਰਾ ਇਹ ਸਿੱਧਾ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "Most of the farmers who registered in the first year own less than five acres of land.",
          "पहले वर्ष पंजीकरण कराने वाले अधिकतर किसानों के पास पाँच एकड़ से कम ज़मीन है।",
          "ਪਹਿਲੇ ਸਾਲ ਇੰਦਰਾਜ ਕਰਵਾਉਣ ਵਾਲੇ ਜ਼ਿਆਦਾਤਰ ਕਿਸਾਨਾਂ ਕੋਲ ਪੰਜ ਏਕੜ ਤੋਂ ਘੱਟ ਜ਼ਮੀਨ ਹੈ।",
        ),
        grade: "DATA_INADEQUATE",
        why: t(
          "The passage says nothing about the size of the farmers' land holdings.",
          "गद्यांश किसानों की जोत के आकार के बारे में कुछ नहीं कहता।",
          "ਪੈਰਾ ਕਿਸਾਨਾਂ ਦੀ ਜ਼ਮੀਨ ਦੇ ਆਕਾਰ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "The scheme will reach its target of 5 lakh acres in its second year without any change in the way it is run.",
          "योजना के संचालन में बिना किसी बदलाव के यह अपने दूसरे वर्ष में 5 लाख एकड़ का लक्ष्य पा लेगी।",
          "ਯੋਜਨਾ ਦੇ ਚਲਾਉਣ ਦੇ ਢੰਗ ਵਿੱਚ ਬਿਨਾਂ ਕਿਸੇ ਬਦਲਾਅ ਦੇ ਇਹ ਆਪਣੇ ਦੂਜੇ ਸਾਲ ਵਿੱਚ 5 ਲੱਖ ਏਕੜ ਦਾ ਟੀਚਾ ਹਾਸਲ ਕਰ ਲਵੇਗੀ।",
        ),
        grade: "PROBABLY_FALSE",
        why: t(
          "The first year reached less than a quarter of the target and some farmers dropped out, so reaching the full target next year with no change is unlikely.",
          "पहले वर्ष लक्ष्य के एक-चौथाई से भी कम हासिल हुआ और कुछ किसानों ने तरीका छोड़ दिया, इसलिए बिना बदलाव के अगले वर्ष पूरा लक्ष्य पाना असंभावित है।",
          "ਪਹਿਲੇ ਸਾਲ ਟੀਚੇ ਦਾ ਇੱਕ-ਚੌਥਾਈ ਵੀ ਹਾਸਲ ਨਹੀਂ ਹੋਇਆ ਅਤੇ ਕੁਝ ਕਿਸਾਨਾਂ ਨੇ ਤਰੀਕਾ ਛੱਡ ਦਿੱਤਾ, ਇਸ ਲਈ ਬਿਨਾਂ ਬਦਲਾਅ ਦੇ ਅਗਲੇ ਸਾਲ ਪੂਰਾ ਟੀਚਾ ਹਾਸਲ ਕਰਨਾ ਅਸੰਭਾਵਿਤ ਹੈ।",
        ),
      },
      {
        text: t(
          "Direct-seeded fields gave much lower yields than transplanted fields even when weeds were controlled in time.",
          "खरपतवार पर समय से नियंत्रण होने पर भी सीधी बिजाई वाले खेतों में रोपाई वाले खेतों से बहुत कम उपज हुई।",
          "ਨਦੀਨਾਂ 'ਤੇ ਸਮੇਂ ਸਿਰ ਕਾਬੂ ਹੋਣ 'ਤੇ ਵੀ ਸਿੱਧੀ ਬਿਜਾਈ ਵਾਲੇ ਖੇਤਾਂ ਦਾ ਝਾੜ ਲੁਆਈ ਵਾਲੇ ਖੇਤਾਂ ਨਾਲੋਂ ਬਹੁਤ ਘੱਟ ਰਿਹਾ।",
        ),
        grade: "DEFINITELY_FALSE",
        why: t(
          "Field officers found nearly the same yield where weeds were controlled in time, which contradicts this.",
          "क्षेत्र अधिकारियों ने पाया कि खरपतवार पर समय से नियंत्रण होने पर उपज लगभग बराबर रही, जो इस बात के विपरीत है।",
          "ਖੇਤ ਅਧਿਕਾਰੀਆਂ ਨੇ ਵੇਖਿਆ ਕਿ ਨਦੀਨਾਂ 'ਤੇ ਸਮੇਂ ਸਿਰ ਕਾਬੂ ਹੋਣ 'ਤੇ ਝਾੜ ਲਗਭਗ ਬਰਾਬਰ ਰਿਹਾ, ਜੋ ਇਸ ਗੱਲ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-PSG-CITY-PONDS",
    cp: "SIF-CP016",
    difficulty: "MEDIUM",
    passage: t(
      "Over the past three years, the municipal corporation of a city in Madhya Pradesh has revived 12 of its 30 old ponds by removing silt and stopping drain water from flowing into them. In the revived ponds, the summer water level has stayed about two metres higher than before. Wells within 500 metres of these ponds have also gone dry for fewer days each summer. Residents' groups have helped by keeping watch against garbage dumping near the ponds. Work on the remaining ponds will begin after the corporation receives money under a state scheme.",
      "पिछले तीन वर्षों में मध्य प्रदेश के एक शहर के नगर निगम ने अपने 30 पुराने तालाबों में से 12 को गाद निकालकर और उनमें नालों का पानी गिरना रोककर पुनर्जीवित किया है। इन पुनर्जीवित तालाबों में गर्मियों का जल-स्तर पहले की तुलना में लगभग दो मीटर ऊँचा बना रहा है। इन तालाबों से 500 मीटर के भीतर के कुएँ भी हर गर्मी में पहले से कम दिनों तक सूखे रहे हैं। निवासियों के समूहों ने तालाबों के पास कचरा फेंकने पर नज़र रखकर सहायता की है। बाकी तालाबों का काम निगम को एक राज्य योजना के तहत धन मिलने के बाद शुरू होगा।",
      "ਪਿਛਲੇ ਤਿੰਨ ਸਾਲਾਂ ਵਿੱਚ ਮੱਧ ਪ੍ਰਦੇਸ਼ ਦੇ ਇੱਕ ਸ਼ਹਿਰ ਦੇ ਨਗਰ ਨਿਗਮ ਨੇ ਆਪਣੇ 30 ਪੁਰਾਣੇ ਤਲਾਬਾਂ ਵਿੱਚੋਂ 12 ਨੂੰ ਗਾਦ ਕੱਢ ਕੇ ਅਤੇ ਉਨ੍ਹਾਂ ਵਿੱਚ ਨਾਲਿਆਂ ਦਾ ਪਾਣੀ ਪੈਣਾ ਰੋਕ ਕੇ ਮੁੜ ਸੁਰਜੀਤ ਕੀਤਾ ਹੈ। ਇਨ੍ਹਾਂ ਸੁਰਜੀਤ ਕੀਤੇ ਤਲਾਬਾਂ ਵਿੱਚ ਗਰਮੀਆਂ ਦਾ ਪਾਣੀ ਦਾ ਪੱਧਰ ਪਹਿਲਾਂ ਨਾਲੋਂ ਲਗਭਗ ਦੋ ਮੀਟਰ ਉੱਚਾ ਰਿਹਾ ਹੈ। ਇਨ੍ਹਾਂ ਤਲਾਬਾਂ ਤੋਂ 500 ਮੀਟਰ ਦੇ ਅੰਦਰਲੇ ਖੂਹ ਵੀ ਹਰ ਗਰਮੀ ਵਿੱਚ ਪਹਿਲਾਂ ਨਾਲੋਂ ਘੱਟ ਦਿਨ ਸੁੱਕੇ ਰਹੇ ਹਨ। ਵਸਨੀਕਾਂ ਦੇ ਸਮੂਹਾਂ ਨੇ ਤਲਾਬਾਂ ਨੇੜੇ ਕੂੜਾ ਸੁੱਟਣ 'ਤੇ ਨਜ਼ਰ ਰੱਖ ਕੇ ਮਦਦ ਕੀਤੀ ਹੈ। ਬਾਕੀ ਤਲਾਬਾਂ ਦਾ ਕੰਮ ਨਿਗਮ ਨੂੰ ਇੱਕ ਰਾਜ ਯੋਜਨਾ ਹੇਠ ਰਾਸ਼ੀ ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਸ਼ੁਰੂ ਹੋਵੇਗਾ।",
    ),
    claims: [
      {
        text: t(
          "Fewer than half of the city's old ponds have been revived so far.",
          "अब तक शहर के आधे से कम पुराने तालाब पुनर्जीवित हुए हैं।",
          "ਹੁਣ ਤੱਕ ਸ਼ਹਿਰ ਦੇ ਅੱਧੇ ਤੋਂ ਘੱਟ ਪੁਰਾਣੇ ਤਲਾਬ ਸੁਰਜੀਤ ਹੋਏ ਹਨ।",
        ),
        grade: "DEFINITELY_TRUE",
        why: t(
          "12 of the 30 old ponds have been revived, and half of 30 is 15.",
          "30 पुराने तालाबों में से 12 पुनर्जीवित हुए हैं, और 30 का आधा 15 है।",
          "30 ਪੁਰਾਣੇ ਤਲਾਬਾਂ ਵਿੱਚੋਂ 12 ਸੁਰਜੀਤ ਹੋਏ ਹਨ, ਅਤੇ 30 ਦਾ ਅੱਧਾ 15 ਹੈ।",
        ),
      },
      {
        text: t(
          "The groundwater level near the revived ponds has improved.",
          "पुनर्जीवित तालाबों के आसपास भूजल स्तर में सुधार हुआ है।",
          "ਸੁਰਜੀਤ ਕੀਤੇ ਤਲਾਬਾਂ ਦੇ ਆਸ-ਪਾਸ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦੇ ਪੱਧਰ ਵਿੱਚ ਸੁਧਾਰ ਹੋਇਆ ਹੈ।",
        ),
        grade: "PROBABLY_TRUE",
        why: t(
          "Nearby wells now go dry for fewer days, which points to better groundwater, though the passage does not measure it directly.",
          "पास के कुएँ अब कम दिनों तक सूखे रहते हैं, जो भूजल में सुधार की ओर संकेत करता है, यद्यपि गद्यांश इसे सीधे नहीं मापता।",
          "ਨੇੜਲੇ ਖੂਹ ਹੁਣ ਘੱਟ ਦਿਨ ਸੁੱਕੇ ਰਹਿੰਦੇ ਹਨ, ਜੋ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਵਿੱਚ ਸੁਧਾਰ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ, ਭਾਵੇਂ ਪੈਰਾ ਇਸ ਨੂੰ ਸਿੱਧਾ ਨਹੀਂ ਮਾਪਦਾ।",
        ),
      },
      {
        text: t(
          "Reviving the 12 ponds cost more than the corporation had planned.",
          "12 तालाबों को पुनर्जीवित करने में निगम के अनुमान से अधिक खर्च हुआ।",
          "12 ਤਲਾਬਾਂ ਨੂੰ ਸੁਰਜੀਤ ਕਰਨ ਵਿੱਚ ਨਿਗਮ ਦੇ ਅੰਦਾਜ਼ੇ ਨਾਲੋਂ ਵੱਧ ਖ਼ਰਚ ਹੋਇਆ।",
        ),
        grade: "DATA_INADEQUATE",
        why: t(
          "The passage gives no figures for the cost of the work or for what was planned.",
          "गद्यांश में काम की लागत या अनुमानित खर्च का कोई आँकड़ा नहीं है।",
          "ਪੈਰੇ ਵਿੱਚ ਕੰਮ ਦੀ ਲਾਗਤ ਜਾਂ ਅੰਦਾਜ਼ਨ ਖ਼ਰਚ ਦਾ ਕੋਈ ਅੰਕੜਾ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Reviving the remaining ponds will make no difference to water levels around them.",
          "बाकी तालाबों को पुनर्जीवित करने से उनके आसपास के जल-स्तर पर कोई अंतर नहीं पड़ेगा।",
          "ਬਾਕੀ ਤਲਾਬਾਂ ਨੂੰ ਸੁਰਜੀਤ ਕਰਨ ਨਾਲ ਉਨ੍ਹਾਂ ਦੇ ਆਸ-ਪਾਸ ਪਾਣੀ ਦੇ ਪੱਧਰ 'ਤੇ ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ ਪਵੇਗਾ।",
        ),
        grade: "PROBABLY_FALSE",
        why: t(
          "The ponds already revived show higher water levels and fewer dry days in wells, so no effect at all from the rest is unlikely.",
          "पहले से पुनर्जीवित तालाबों में जल-स्तर ऊँचा रहा और कुएँ कम दिन सूखे, इसलिए बाकी तालाबों का कोई असर न होना असंभावित है।",
          "ਪਹਿਲਾਂ ਸੁਰਜੀਤ ਕੀਤੇ ਤਲਾਬਾਂ ਵਿੱਚ ਪਾਣੀ ਦਾ ਪੱਧਰ ਉੱਚਾ ਰਿਹਾ ਅਤੇ ਖੂਹ ਘੱਟ ਦਿਨ ਸੁੱਕੇ, ਇਸ ਲਈ ਬਾਕੀ ਤਲਾਬਾਂ ਦਾ ਕੋਈ ਅਸਰ ਨਾ ਹੋਣਾ ਅਸੰਭਾਵਿਤ ਹੈ।",
        ),
      },
      {
        text: t(
          "Drain water still flows into the revived ponds.",
          "पुनर्जीवित तालाबों में अब भी नालों का पानी गिरता है।",
          "ਸੁਰਜੀਤ ਕੀਤੇ ਤਲਾਬਾਂ ਵਿੱਚ ਅਜੇ ਵੀ ਨਾਲਿਆਂ ਦਾ ਪਾਣੀ ਪੈਂਦਾ ਹੈ।",
        ),
        grade: "DEFINITELY_FALSE",
        why: t(
          "The ponds were revived partly by stopping drain water from flowing into them, which contradicts this.",
          "तालाबों को पुनर्जीवित करने में उनमें नालों का पानी गिरना रोका गया था, जो इस बात के विपरीत है।",
          "ਤਲਾਬਾਂ ਨੂੰ ਸੁਰਜੀਤ ਕਰਨ ਵੇਲੇ ਉਨ੍ਹਾਂ ਵਿੱਚ ਨਾਲਿਆਂ ਦਾ ਪਾਣੀ ਪੈਣਾ ਰੋਕਿਆ ਗਿਆ ਸੀ, ਜੋ ਇਸ ਗੱਲ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-PSG-HOSPITAL-BIRTHS",
    cp: "SIF-CP017",
    difficulty: "HARD",
    passage: t(
      "Three years ago, a district in Rajasthan began paying 1,400 rupees to every woman who gives birth in a government hospital. Since then, the share of births taking place in hospitals has risen from 62 per cent to 81 per cent. In the same period, the district added 20 maternity beds and posted a woman doctor at each of its six community health centres. The money is paid into the mother's bank account within a week of her leaving hospital. Health officials say that most births that still take place at home are in villages more than 30 kilometres from a health centre.",
      "तीन वर्ष पहले राजस्थान के एक जिले ने सरकारी अस्पताल में प्रसव कराने वाली हर महिला को 1,400 रुपये देने शुरू किए। तब से अस्पतालों में होने वाले प्रसवों का हिस्सा 62 प्रतिशत से बढ़कर 81 प्रतिशत हो गया है। इसी अवधि में जिले ने प्रसूति के लिए 20 बिस्तर बढ़ाए और अपने छह सामुदायिक स्वास्थ्य केंद्रों में से प्रत्येक पर एक महिला चिकित्सक तैनात की। यह राशि माँ के अस्पताल से छुट्टी पाने के एक सप्ताह के भीतर उसके बैंक खाते में भेजी जाती है। स्वास्थ्य अधिकारियों का कहना है कि अब भी घर पर होने वाले अधिकतर प्रसव उन गाँवों में होते हैं जो किसी स्वास्थ्य केंद्र से 30 किलोमीटर से अधिक दूर हैं।",
      "ਤਿੰਨ ਸਾਲ ਪਹਿਲਾਂ ਰਾਜਸਥਾਨ ਦੇ ਇੱਕ ਜ਼ਿਲ੍ਹੇ ਨੇ ਸਰਕਾਰੀ ਹਸਪਤਾਲ ਵਿੱਚ ਜਣੇਪਾ ਕਰਵਾਉਣ ਵਾਲੀ ਹਰ ਔਰਤ ਨੂੰ 1,400 ਰੁਪਏ ਦੇਣੇ ਸ਼ੁਰੂ ਕੀਤੇ। ਉਦੋਂ ਤੋਂ ਹਸਪਤਾਲਾਂ ਵਿੱਚ ਹੋਣ ਵਾਲੇ ਜਣੇਪਿਆਂ ਦਾ ਹਿੱਸਾ 62 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵਧ ਕੇ 81 ਪ੍ਰਤੀਸ਼ਤ ਹੋ ਗਿਆ ਹੈ। ਇਸੇ ਸਮੇਂ ਦੌਰਾਨ ਜ਼ਿਲ੍ਹੇ ਨੇ ਜਣੇਪੇ ਲਈ 20 ਬਿਸਤਰੇ ਵਧਾਏ ਅਤੇ ਆਪਣੇ ਛੇ ਸਮੁਦਾਇਕ ਸਿਹਤ ਕੇਂਦਰਾਂ ਵਿੱਚੋਂ ਹਰੇਕ 'ਤੇ ਇੱਕ ਮਹਿਲਾ ਡਾਕਟਰ ਤਾਇਨਾਤ ਕੀਤੀ। ਇਹ ਰਾਸ਼ੀ ਮਾਂ ਨੂੰ ਹਸਪਤਾਲ ਤੋਂ ਛੁੱਟੀ ਮਿਲਣ ਦੇ ਇੱਕ ਹਫ਼ਤੇ ਅੰਦਰ ਉਸ ਦੇ ਬੈਂਕ ਖਾਤੇ ਵਿੱਚ ਭੇਜੀ ਜਾਂਦੀ ਹੈ। ਸਿਹਤ ਅਧਿਕਾਰੀਆਂ ਦਾ ਕਹਿਣਾ ਹੈ ਕਿ ਅਜੇ ਵੀ ਘਰ ਵਿੱਚ ਹੋਣ ਵਾਲੇ ਜ਼ਿਆਦਾਤਰ ਜਣੇਪੇ ਉਨ੍ਹਾਂ ਪਿੰਡਾਂ ਵਿੱਚ ਹੁੰਦੇ ਹਨ ਜੋ ਕਿਸੇ ਸਿਹਤ ਕੇਂਦਰ ਤੋਂ 30 ਕਿਲੋਮੀਟਰ ਤੋਂ ਵੱਧ ਦੂਰ ਹਨ।",
    ),
    claims: [
      {
        text: t(
          "More than three-quarters of the births in the district now take place in hospitals.",
          "जिले में अब तीन-चौथाई से अधिक प्रसव अस्पतालों में होते हैं।",
          "ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਹੁਣ ਤਿੰਨ-ਚੌਥਾਈ ਤੋਂ ਵੱਧ ਜਣੇਪੇ ਹਸਪਤਾਲਾਂ ਵਿੱਚ ਹੁੰਦੇ ਹਨ।",
        ),
        grade: "DEFINITELY_TRUE",
        why: t(
          "The share of hospital births is now 81 per cent, and three-quarters is 75 per cent.",
          "अस्पताल में प्रसवों का हिस्सा अब 81 प्रतिशत है, और तीन-चौथाई 75 प्रतिशत होता है।",
          "ਹਸਪਤਾਲ ਵਿੱਚ ਜਣੇਪਿਆਂ ਦਾ ਹਿੱਸਾ ਹੁਣ 81 ਪ੍ਰਤੀਸ਼ਤ ਹੈ, ਅਤੇ ਤਿੰਨ-ਚੌਥਾਈ 75 ਪ੍ਰਤੀਸ਼ਤ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Women in villages close to a health centre are more likely to give birth in a hospital than women in villages far from one.",
          "स्वास्थ्य केंद्र के पास के गाँवों की महिलाओं का अस्पताल में प्रसव कराने की संभावना दूर के गाँवों की महिलाओं से अधिक है।",
          "ਸਿਹਤ ਕੇਂਦਰ ਦੇ ਨੇੜਲੇ ਪਿੰਡਾਂ ਦੀਆਂ ਔਰਤਾਂ ਦੀ ਹਸਪਤਾਲ ਵਿੱਚ ਜਣੇਪਾ ਕਰਵਾਉਣ ਦੀ ਸੰਭਾਵਨਾ ਦੂਰ ਦੇ ਪਿੰਡਾਂ ਦੀਆਂ ਔਰਤਾਂ ਨਾਲੋਂ ਵੱਧ ਹੈ।",
        ),
        grade: "PROBABLY_TRUE",
        why: t(
          "Officials say most home births now happen in villages far from a health centre, which suggests this, though no village-wise figures are given.",
          "अधिकारियों के अनुसार घर पर होने वाले अधिकतर प्रसव दूर के गाँवों में होते हैं, जो इसकी ओर संकेत करता है, यद्यपि गाँव-वार आँकड़े नहीं दिए गए।",
          "ਅਧਿਕਾਰੀਆਂ ਅਨੁਸਾਰ ਘਰ ਵਿੱਚ ਹੋਣ ਵਾਲੇ ਜ਼ਿਆਦਾਤਰ ਜਣੇਪੇ ਦੂਰ ਦੇ ਪਿੰਡਾਂ ਵਿੱਚ ਹੁੰਦੇ ਹਨ, ਜੋ ਇਸ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ, ਭਾਵੇਂ ਪਿੰਡ-ਵਾਰ ਅੰਕੜੇ ਨਹੀਂ ਦਿੱਤੇ ਗਏ।",
        ),
      },
      {
        text: t(
          "Most mothers who received the money already had a bank account before the scheme began.",
          "राशि पाने वाली अधिकतर माताओं का बैंक खाता योजना शुरू होने से पहले से था।",
          "ਰਾਸ਼ੀ ਲੈਣ ਵਾਲੀਆਂ ਜ਼ਿਆਦਾਤਰ ਮਾਵਾਂ ਦਾ ਬੈਂਕ ਖਾਤਾ ਯੋਜਨਾ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਸੀ।",
        ),
        grade: "DATA_INADEQUATE",
        why: t(
          "The passage says the money goes into the mother's bank account but says nothing about when those accounts were opened.",
          "गद्यांश बताता है कि राशि माँ के बैंक खाते में जाती है, पर यह नहीं बताता कि वे खाते कब खुले थे।",
          "ਪੈਰਾ ਦੱਸਦਾ ਹੈ ਕਿ ਰਾਸ਼ੀ ਮਾਂ ਦੇ ਬੈਂਕ ਖਾਤੇ ਵਿੱਚ ਜਾਂਦੀ ਹੈ, ਪਰ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਉਹ ਖਾਤੇ ਕਦੋਂ ਖੁੱਲ੍ਹੇ ਸਨ।",
        ),
      },
      {
        text: t(
          "The cash payment alone explains the rise in hospital births in the district.",
          "जिले में अस्पताल में प्रसवों की वृद्धि का एकमात्र कारण नकद राशि है।",
          "ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਹਸਪਤਾਲ ਵਿੱਚ ਜਣੇਪਿਆਂ ਦੇ ਵਾਧੇ ਦਾ ਇੱਕੋ-ਇੱਕ ਕਾਰਨ ਨਕਦ ਰਾਸ਼ੀ ਹੈ।",
        ),
        grade: "PROBABLY_FALSE",
        why: t(
          "In the same period the district also added beds and posted women doctors, so it is unlikely that the payment alone explains the rise.",
          "इसी अवधि में जिले ने बिस्तर भी बढ़ाए और महिला चिकित्सक भी तैनात कीं, इसलिए केवल राशि से वृद्धि होना असंभावित है।",
          "ਇਸੇ ਸਮੇਂ ਦੌਰਾਨ ਜ਼ਿਲ੍ਹੇ ਨੇ ਬਿਸਤਰੇ ਵੀ ਵਧਾਏ ਅਤੇ ਮਹਿਲਾ ਡਾਕਟਰ ਵੀ ਤਾਇਨਾਤ ਕੀਤੀਆਂ, ਇਸ ਲਈ ਸਿਰਫ਼ ਰਾਸ਼ੀ ਨਾਲ ਵਾਧਾ ਹੋਣਾ ਅਸੰਭਾਵਿਤ ਹੈ।",
        ),
      },
      {
        text: t(
          "Mothers are given the money in cash at the hospital.",
          "माताओं को यह राशि अस्पताल में नकद दी जाती है।",
          "ਮਾਵਾਂ ਨੂੰ ਇਹ ਰਾਸ਼ੀ ਹਸਪਤਾਲ ਵਿੱਚ ਨਕਦ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।",
        ),
        grade: "DEFINITELY_FALSE",
        why: t(
          "The passage says the money is paid into the mother's bank account within a week of her leaving hospital.",
          "गद्यांश कहता है कि राशि अस्पताल से छुट्टी के एक सप्ताह के भीतर माँ के बैंक खाते में भेजी जाती है।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਰਾਸ਼ੀ ਹਸਪਤਾਲ ਤੋਂ ਛੁੱਟੀ ਦੇ ਇੱਕ ਹਫ਼ਤੇ ਅੰਦਰ ਮਾਂ ਦੇ ਬੈਂਕ ਖਾਤੇ ਵਿੱਚ ਭੇਜੀ ਜਾਂਦੀ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-PSG-SCHOOL-BREAKFAST",
    cp: "SIF-CP016",
    difficulty: "HARD",
    passage: t(
      "Last July, a state began serving breakfast in 1,000 government primary schools in its four poorest districts. By December, average daily attendance in these schools had risen from 71 per cent to 84 per cent. Over the same months, attendance in the state's other government primary schools changed very little. The breakfast costs 9 rupees per child per day, and money for it has been approved only until next March. Teachers in these schools say that children are more alert in the morning classes.",
      "पिछले जुलाई में एक राज्य ने अपने चार सबसे गरीब जिलों के 1,000 सरकारी प्राथमिक विद्यालयों में नाश्ता देना शुरू किया। दिसंबर तक इन विद्यालयों में औसत दैनिक उपस्थिति 71 प्रतिशत से बढ़कर 84 प्रतिशत हो गई। इन्हीं महीनों में राज्य के अन्य सरकारी प्राथमिक विद्यालयों की उपस्थिति में बहुत कम बदलाव हुआ। नाश्ते पर प्रति बच्चा प्रतिदिन 9 रुपये खर्च होते हैं, और इसके लिए धन केवल अगले मार्च तक स्वीकृत हुआ है। इन विद्यालयों के शिक्षकों का कहना है कि बच्चे सुबह की कक्षाओं में अधिक चुस्त रहते हैं।",
      "ਪਿਛਲੇ ਜੁਲਾਈ ਵਿੱਚ ਇੱਕ ਰਾਜ ਨੇ ਆਪਣੇ ਚਾਰ ਸਭ ਤੋਂ ਗ਼ਰੀਬ ਜ਼ਿਲ੍ਹਿਆਂ ਦੇ 1,000 ਸਰਕਾਰੀ ਮੁੱਢਲੇ ਸਕੂਲਾਂ ਵਿੱਚ ਨਾਸ਼ਤਾ ਦੇਣਾ ਸ਼ੁਰੂ ਕੀਤਾ। ਦਸੰਬਰ ਤੱਕ ਇਨ੍ਹਾਂ ਸਕੂਲਾਂ ਵਿੱਚ ਔਸਤ ਰੋਜ਼ਾਨਾ ਹਾਜ਼ਰੀ 71 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵਧ ਕੇ 84 ਪ੍ਰਤੀਸ਼ਤ ਹੋ ਗਈ। ਇਨ੍ਹਾਂ ਹੀ ਮਹੀਨਿਆਂ ਵਿੱਚ ਰਾਜ ਦੇ ਬਾਕੀ ਸਰਕਾਰੀ ਮੁੱਢਲੇ ਸਕੂਲਾਂ ਦੀ ਹਾਜ਼ਰੀ ਵਿੱਚ ਬਹੁਤ ਘੱਟ ਬਦਲਾਅ ਆਇਆ। ਨਾਸ਼ਤੇ 'ਤੇ ਪ੍ਰਤੀ ਬੱਚਾ ਰੋਜ਼ਾਨਾ 9 ਰੁਪਏ ਖ਼ਰਚ ਹੁੰਦੇ ਹਨ, ਅਤੇ ਇਸ ਲਈ ਰਾਸ਼ੀ ਸਿਰਫ਼ ਅਗਲੇ ਮਾਰਚ ਤੱਕ ਮਨਜ਼ੂਰ ਹੋਈ ਹੈ। ਇਨ੍ਹਾਂ ਸਕੂਲਾਂ ਦੇ ਅਧਿਆਪਕਾਂ ਦਾ ਕਹਿਣਾ ਹੈ ਕਿ ਬੱਚੇ ਸਵੇਰ ਦੀਆਂ ਜਮਾਤਾਂ ਵਿੱਚ ਵਧੇਰੇ ਚੁਸਤ ਰਹਿੰਦੇ ਹਨ।",
    ),
    claims: [
      {
        text: t(
          "Under the scheme, giving breakfast to one child on 20 school days costs 180 rupees.",
          "योजना के अनुसार एक बच्चे को 20 स्कूली दिनों तक नाश्ता देने पर 180 रुपये खर्च होते हैं।",
          "ਯੋਜਨਾ ਅਨੁਸਾਰ ਇੱਕ ਬੱਚੇ ਨੂੰ 20 ਸਕੂਲੀ ਦਿਨਾਂ ਤੱਕ ਨਾਸ਼ਤਾ ਦੇਣ 'ਤੇ 180 ਰੁਪਏ ਖ਼ਰਚ ਹੁੰਦੇ ਹਨ।",
        ),
        grade: "DEFINITELY_TRUE",
        why: t(
          "The breakfast costs 9 rupees per child per day, and 9 times 20 is 180.",
          "नाश्ते पर प्रति बच्चा प्रतिदिन 9 रुपये खर्च होते हैं, और 9 का 20 गुना 180 है।",
          "ਨਾਸ਼ਤੇ 'ਤੇ ਪ੍ਰਤੀ ਬੱਚਾ ਰੋਜ਼ਾਨਾ 9 ਰੁਪਏ ਖ਼ਰਚ ਹੁੰਦੇ ਹਨ, ਅਤੇ 9 ਦਾ 20 ਗੁਣਾ 180 ਹੈ।",
        ),
      },
      {
        text: t(
          "The breakfast helped to raise attendance in the schools where it was served.",
          "नाश्ते से उन विद्यालयों में उपस्थिति बढ़ाने में मदद मिली जहाँ यह दिया गया।",
          "ਨਾਸ਼ਤੇ ਨਾਲ ਉਨ੍ਹਾਂ ਸਕੂਲਾਂ ਵਿੱਚ ਹਾਜ਼ਰੀ ਵਧਾਉਣ ਵਿੱਚ ਮਦਦ ਮਿਲੀ ਜਿੱਥੇ ਇਹ ਦਿੱਤਾ ਗਿਆ।",
        ),
        grade: "PROBABLY_TRUE",
        why: t(
          "Attendance rose sharply only in the breakfast schools while other schools changed very little, so the breakfast very likely helped, though the passage does not say so.",
          "उपस्थिति केवल नाश्ते वाले विद्यालयों में तेज़ी से बढ़ी, जबकि अन्य विद्यालयों में बहुत कम बदलाव हुआ; इसलिए नाश्ते से मदद मिलना बहुत संभावित है, यद्यपि गद्यांश ऐसा नहीं कहता।",
          "ਹਾਜ਼ਰੀ ਸਿਰਫ਼ ਨਾਸ਼ਤੇ ਵਾਲੇ ਸਕੂਲਾਂ ਵਿੱਚ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀ, ਜਦਕਿ ਬਾਕੀ ਸਕੂਲਾਂ ਵਿੱਚ ਬਹੁਤ ਘੱਟ ਬਦਲਾਅ ਆਇਆ; ਇਸ ਲਈ ਨਾਸ਼ਤੇ ਨਾਲ ਮਦਦ ਮਿਲਣਾ ਬਹੁਤ ਸੰਭਾਵਿਤ ਹੈ, ਭਾਵੇਂ ਪੈਰਾ ਅਜਿਹਾ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "The breakfast in these schools is cooked by women's self-help groups.",
          "इन विद्यालयों में नाश्ता महिला स्वयं सहायता समूह पकाते हैं।",
          "ਇਨ੍ਹਾਂ ਸਕੂਲਾਂ ਵਿੱਚ ਨਾਸ਼ਤਾ ਔਰਤਾਂ ਦੇ ਸਵੈ-ਸਹਾਇਤਾ ਸਮੂਹ ਪਕਾਉਂਦੇ ਹਨ।",
        ),
        grade: "DATA_INADEQUATE",
        why: t(
          "The passage does not say who cooks the breakfast.",
          "गद्यांश यह नहीं बताता कि नाश्ता कौन पकाता है।",
          "ਪੈਰਾ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਨਾਸ਼ਤਾ ਕੌਣ ਪਕਾਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Attendance in the breakfast schools would have reached 84 per cent by December even without the breakfast.",
          "नाश्ते के बिना भी नाश्ते वाले विद्यालयों में दिसंबर तक उपस्थिति 84 प्रतिशत तक पहुँच जाती।",
          "ਨਾਸ਼ਤੇ ਤੋਂ ਬਿਨਾਂ ਵੀ ਨਾਸ਼ਤੇ ਵਾਲੇ ਸਕੂਲਾਂ ਵਿੱਚ ਦਸੰਬਰ ਤੱਕ ਹਾਜ਼ਰੀ 84 ਪ੍ਰਤੀਸ਼ਤ ਤੱਕ ਪਹੁੰਚ ਜਾਂਦੀ।",
        ),
        grade: "PROBABLY_FALSE",
        why: t(
          "Schools without breakfast saw very little change over the same months, so such a rise without the breakfast is unlikely, though it cannot be ruled out.",
          "नाश्ते के बिना वाले विद्यालयों में इन्हीं महीनों में बहुत कम बदलाव हुआ, इसलिए नाश्ते के बिना ऐसी वृद्धि असंभावित है, यद्यपि इसे पूरी तरह नकारा नहीं जा सकता।",
          "ਨਾਸ਼ਤੇ ਤੋਂ ਬਿਨਾਂ ਵਾਲੇ ਸਕੂਲਾਂ ਵਿੱਚ ਇਨ੍ਹਾਂ ਹੀ ਮਹੀਨਿਆਂ ਵਿੱਚ ਬਹੁਤ ਘੱਟ ਬਦਲਾਅ ਆਇਆ, ਇਸ ਲਈ ਨਾਸ਼ਤੇ ਤੋਂ ਬਿਨਾਂ ਅਜਿਹਾ ਵਾਧਾ ਅਸੰਭਾਵਿਤ ਹੈ, ਭਾਵੇਂ ਇਸ ਨੂੰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਨਕਾਰਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Attendance in the state's other government primary schools also rose sharply over the same months.",
          "इन्हीं महीनों में राज्य के अन्य सरकारी प्राथमिक विद्यालयों की उपस्थिति भी तेज़ी से बढ़ी।",
          "ਇਨ੍ਹਾਂ ਹੀ ਮਹੀਨਿਆਂ ਵਿੱਚ ਰਾਜ ਦੇ ਬਾਕੀ ਸਰਕਾਰੀ ਮੁੱਢਲੇ ਸਕੂਲਾਂ ਦੀ ਹਾਜ਼ਰੀ ਵੀ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀ।",
        ),
        grade: "DEFINITELY_FALSE",
        why: t(
          "The passage says attendance in the other schools changed very little.",
          "गद्यांश कहता है कि अन्य विद्यालयों की उपस्थिति में बहुत कम बदलाव हुआ।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਬਾਕੀ ਸਕੂਲਾਂ ਦੀ ਹਾਜ਼ਰੀ ਵਿੱਚ ਬਹੁਤ ਘੱਟ ਬਦਲਾਅ ਆਇਆ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-PSG-ROOFTOP-SOLAR",
    cp: "SIF-CP017",
    difficulty: "MEDIUM",
    passage: t(
      "Last year, a district administration put solar panels on the roofs of 150 government buildings. The panels now meet about 60 per cent of the daytime electricity needs of these buildings. The electricity bills of these buildings have fallen by nearly half. The panels must be cleaned every two weeks to work well, and this work has been given to local women's self-help groups. The district will cover 200 more buildings next year if the state approves the money.",
      "पिछले वर्ष एक जिला प्रशासन ने 150 सरकारी भवनों की छतों पर सौर पैनल लगवाए। अब ये पैनल इन भवनों की दिन की बिजली की लगभग 60 प्रतिशत ज़रूरत पूरी करते हैं। इन भवनों के बिजली बिल लगभग आधे रह गए हैं। अच्छी तरह काम करने के लिए पैनलों को हर दो सप्ताह में साफ़ करना पड़ता है, और यह काम स्थानीय महिला स्वयं सहायता समूहों को सौंपा गया है। यदि राज्य धन स्वीकृत करता है, तो जिला अगले वर्ष 200 और भवनों पर पैनल लगाएगा।",
      "ਪਿਛਲੇ ਸਾਲ ਇੱਕ ਜ਼ਿਲ੍ਹਾ ਪ੍ਰਸ਼ਾਸਨ ਨੇ 150 ਸਰਕਾਰੀ ਇਮਾਰਤਾਂ ਦੀਆਂ ਛੱਤਾਂ 'ਤੇ ਸੂਰਜੀ ਪੈਨਲ ਲਗਵਾਏ। ਹੁਣ ਇਹ ਪੈਨਲ ਇਨ੍ਹਾਂ ਇਮਾਰਤਾਂ ਦੀ ਦਿਨ ਵੇਲੇ ਦੀ ਬਿਜਲੀ ਦੀ ਲਗਭਗ 60 ਪ੍ਰਤੀਸ਼ਤ ਲੋੜ ਪੂਰੀ ਕਰਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਇਮਾਰਤਾਂ ਦੇ ਬਿਜਲੀ ਦੇ ਬਿੱਲ ਲਗਭਗ ਅੱਧੇ ਰਹਿ ਗਏ ਹਨ। ਚੰਗੀ ਤਰ੍ਹਾਂ ਕੰਮ ਕਰਨ ਲਈ ਪੈਨਲਾਂ ਨੂੰ ਹਰ ਦੋ ਹਫ਼ਤਿਆਂ ਬਾਅਦ ਸਾਫ਼ ਕਰਨਾ ਪੈਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਕੰਮ ਸਥਾਨਕ ਔਰਤਾਂ ਦੇ ਸਵੈ-ਸਹਾਇਤਾ ਸਮੂਹਾਂ ਨੂੰ ਸੌਂਪਿਆ ਗਿਆ ਹੈ। ਜੇ ਰਾਜ ਰਾਸ਼ੀ ਮਨਜ਼ੂਰ ਕਰਦਾ ਹੈ, ਤਾਂ ਜ਼ਿਲ੍ਹਾ ਅਗਲੇ ਸਾਲ 200 ਹੋਰ ਇਮਾਰਤਾਂ 'ਤੇ ਪੈਨਲ ਲਗਾਏਗਾ।",
    ),
    claims: [
      {
        text: t(
          "Part of the daytime electricity used in these buildings still comes from sources other than the solar panels.",
          "इन भवनों में दिन में उपयोग होने वाली बिजली का कुछ भाग अब भी सौर पैनलों के अलावा अन्य स्रोतों से आता है।",
          "ਇਨ੍ਹਾਂ ਇਮਾਰਤਾਂ ਵਿੱਚ ਦਿਨ ਵੇਲੇ ਵਰਤੀ ਜਾਂਦੀ ਬਿਜਲੀ ਦਾ ਕੁਝ ਹਿੱਸਾ ਅਜੇ ਵੀ ਸੂਰਜੀ ਪੈਨਲਾਂ ਤੋਂ ਇਲਾਵਾ ਹੋਰ ਸਰੋਤਾਂ ਤੋਂ ਆਉਂਦਾ ਹੈ।",
        ),
        grade: "DEFINITELY_TRUE",
        why: t(
          "The panels meet only about 60 per cent of the daytime need, so the rest must come from elsewhere.",
          "पैनल दिन की ज़रूरत का केवल लगभग 60 प्रतिशत पूरा करते हैं, इसलिए बाकी बिजली कहीं और से आनी ही है।",
          "ਪੈਨਲ ਦਿਨ ਦੀ ਲੋੜ ਦਾ ਸਿਰਫ਼ ਲਗਭਗ 60 ਪ੍ਰਤੀਸ਼ਤ ਪੂਰਾ ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ਬਾਕੀ ਬਿਜਲੀ ਕਿਤੋਂ ਹੋਰ ਆਉਣੀ ਹੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "The district's spending on electricity for government buildings will fall further if 200 more buildings get panels.",
          "यदि 200 और भवनों पर पैनल लगते हैं, तो सरकारी भवनों की बिजली पर जिले का खर्च और घटेगा।",
          "ਜੇ 200 ਹੋਰ ਇਮਾਰਤਾਂ 'ਤੇ ਪੈਨਲ ਲੱਗਦੇ ਹਨ, ਤਾਂ ਸਰਕਾਰੀ ਇਮਾਰਤਾਂ ਦੀ ਬਿਜਲੀ 'ਤੇ ਜ਼ਿਲ੍ਹੇ ਦਾ ਖ਼ਰਚ ਹੋਰ ਘਟੇਗਾ।",
        ),
        grade: "PROBABLY_TRUE",
        why: t(
          "The first 150 buildings saw their bills fall by nearly half, so a similar saving on more buildings is likely, though not stated.",
          "पहले 150 भवनों के बिल लगभग आधे रह गए, इसलिए और भवनों पर भी ऐसी बचत होने की संभावना है, यद्यपि यह कहा नहीं गया।",
          "ਪਹਿਲੀਆਂ 150 ਇਮਾਰਤਾਂ ਦੇ ਬਿੱਲ ਲਗਭਗ ਅੱਧੇ ਰਹਿ ਗਏ, ਇਸ ਲਈ ਹੋਰ ਇਮਾਰਤਾਂ 'ਤੇ ਵੀ ਅਜਿਹੀ ਬੱਚਤ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ, ਭਾਵੇਂ ਇਹ ਕਿਹਾ ਨਹੀਂ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "The panels on each building cost less than one lakh rupees.",
          "हर भवन पर लगे पैनलों की लागत एक लाख रुपये से कम थी।",
          "ਹਰ ਇਮਾਰਤ 'ਤੇ ਲੱਗੇ ਪੈਨਲਾਂ ਦੀ ਲਾਗਤ ਇੱਕ ਲੱਖ ਰੁਪਏ ਤੋਂ ਘੱਟ ਸੀ।",
        ),
        grade: "DATA_INADEQUATE",
        why: t(
          "The passage gives no cost for the panels.",
          "गद्यांश में पैनलों की लागत नहीं बताई गई है।",
          "ਪੈਰੇ ਵਿੱਚ ਪੈਨਲਾਂ ਦੀ ਲਾਗਤ ਨਹੀਂ ਦੱਸੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "The 200 more buildings will get panels next year even if the state does not approve the money.",
          "राज्य के धन स्वीकृत न करने पर भी अगले वर्ष 200 और भवनों पर पैनल लग जाएँगे।",
          "ਰਾਜ ਵੱਲੋਂ ਰਾਸ਼ੀ ਮਨਜ਼ੂਰ ਨਾ ਕਰਨ 'ਤੇ ਵੀ ਅਗਲੇ ਸਾਲ 200 ਹੋਰ ਇਮਾਰਤਾਂ 'ਤੇ ਪੈਨਲ ਲੱਗ ਜਾਣਗੇ।",
        ),
        grade: "PROBABLY_FALSE",
        why: t(
          "The district's plan depends on the state approving the money, so going ahead without it is unlikely, though another source of money is not ruled out.",
          "जिले की योजना राज्य से धन की स्वीकृति पर टिकी है, इसलिए उसके बिना काम होना असंभावित है, यद्यपि धन के किसी अन्य स्रोत की संभावना नकारी नहीं गई।",
          "ਜ਼ਿਲ੍ਹੇ ਦੀ ਯੋਜਨਾ ਰਾਜ ਵੱਲੋਂ ਰਾਸ਼ੀ ਦੀ ਮਨਜ਼ੂਰੀ 'ਤੇ ਟਿਕੀ ਹੈ, ਇਸ ਲਈ ਉਸ ਤੋਂ ਬਿਨਾਂ ਕੰਮ ਹੋਣਾ ਅਸੰਭਾਵਿਤ ਹੈ, ਭਾਵੇਂ ਰਾਸ਼ੀ ਦੇ ਕਿਸੇ ਹੋਰ ਸਰੋਤ ਦੀ ਸੰਭਾਵਨਾ ਨਕਾਰੀ ਨਹੀਂ ਗਈ।",
        ),
      },
      {
        text: t(
          "The panels supply all the electricity these buildings use during the day.",
          "पैनल इन भवनों में दिन में उपयोग होने वाली सारी बिजली देते हैं।",
          "ਪੈਨਲ ਇਨ੍ਹਾਂ ਇਮਾਰਤਾਂ ਵਿੱਚ ਦਿਨ ਵੇਲੇ ਵਰਤੀ ਜਾਂਦੀ ਸਾਰੀ ਬਿਜਲੀ ਦਿੰਦੇ ਹਨ।",
        ),
        grade: "DEFINITELY_FALSE",
        why: t(
          "The passage says the panels meet only about 60 per cent of the daytime need.",
          "गद्यांश कहता है कि पैनल दिन की ज़रूरत का केवल लगभग 60 प्रतिशत पूरा करते हैं।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਪੈਨਲ ਦਿਨ ਦੀ ਲੋੜ ਦਾ ਸਿਰਫ਼ ਲਗਭਗ 60 ਪ੍ਰਤੀਸ਼ਤ ਪੂਰਾ ਕਰਦੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-PSG-ELECTRIC-BUSES",
    cp: "SIF-CP016",
    difficulty: "MEDIUM",
    passage: t(
      "In January, a city in Gujarat added 100 electric buses to its public bus fleet of 400 diesel buses. The new buses run on the city's five busiest routes. Between January and June, the number of people using city buses each day rose from 2.1 lakh to 2.5 lakh. Fares on electric and diesel buses are the same. The city plans to replace all its diesel buses with electric ones by 2030.",
      "जनवरी में गुजरात के एक शहर ने 400 डीज़ल बसों वाले अपने सार्वजनिक बस बेड़े में बिजली से चलने वाली 100 बसें जोड़ीं। नई बसें शहर के पाँच सबसे व्यस्त मार्गों पर चलती हैं। जनवरी से जून के बीच शहर की बसों में प्रतिदिन यात्रा करने वालों की संख्या 2.1 लाख से बढ़कर 2.5 लाख हो गई। बिजली और डीज़ल, दोनों तरह की बसों में किराया एक समान है। शहर की योजना 2030 तक अपनी सभी डीज़ल बसों के स्थान पर बिजली वाली बसें लाने की है।",
      "ਜਨਵਰੀ ਵਿੱਚ ਗੁਜਰਾਤ ਦੇ ਇੱਕ ਸ਼ਹਿਰ ਨੇ 400 ਡੀਜ਼ਲ ਬੱਸਾਂ ਵਾਲੇ ਆਪਣੇ ਜਨਤਕ ਬੱਸ ਬੇੜੇ ਵਿੱਚ ਬਿਜਲੀ ਨਾਲ ਚੱਲਣ ਵਾਲੀਆਂ 100 ਬੱਸਾਂ ਜੋੜੀਆਂ। ਨਵੀਆਂ ਬੱਸਾਂ ਸ਼ਹਿਰ ਦੇ ਪੰਜ ਸਭ ਤੋਂ ਵੱਧ ਭੀੜ ਵਾਲੇ ਮਾਰਗਾਂ 'ਤੇ ਚੱਲਦੀਆਂ ਹਨ। ਜਨਵਰੀ ਤੋਂ ਜੂਨ ਦੌਰਾਨ ਸ਼ਹਿਰੀ ਬੱਸਾਂ ਵਿੱਚ ਰੋਜ਼ਾਨਾ ਸਫ਼ਰ ਕਰਨ ਵਾਲਿਆਂ ਦੀ ਗਿਣਤੀ 2.1 ਲੱਖ ਤੋਂ ਵਧ ਕੇ 2.5 ਲੱਖ ਹੋ ਗਈ। ਬਿਜਲੀ ਅਤੇ ਡੀਜ਼ਲ, ਦੋਵਾਂ ਤਰ੍ਹਾਂ ਦੀਆਂ ਬੱਸਾਂ ਵਿੱਚ ਕਿਰਾਇਆ ਇੱਕੋ ਜਿਹਾ ਹੈ। ਸ਼ਹਿਰ ਦੀ ਯੋਜਨਾ 2030 ਤੱਕ ਆਪਣੀਆਂ ਸਾਰੀਆਂ ਡੀਜ਼ਲ ਬੱਸਾਂ ਦੀ ਥਾਂ ਬਿਜਲੀ ਵਾਲੀਆਂ ਬੱਸਾਂ ਲਿਆਉਣ ਦੀ ਹੈ।",
    ),
    claims: [
      {
        text: t(
          "After the new buses were added, electric buses made up one-fifth of the city's bus fleet.",
          "नई बसें जुड़ने के बाद शहर के बस बेड़े का पाँचवाँ भाग बिजली वाली बसें थीं।",
          "ਨਵੀਆਂ ਬੱਸਾਂ ਜੁੜਨ ਤੋਂ ਬਾਅਦ ਸ਼ਹਿਰ ਦੇ ਬੱਸ ਬੇੜੇ ਦਾ ਪੰਜਵਾਂ ਹਿੱਸਾ ਬਿਜਲੀ ਵਾਲੀਆਂ ਬੱਸਾਂ ਸਨ।",
        ),
        grade: "DEFINITELY_TRUE",
        why: t(
          "100 electric buses were added to 400 diesel buses, making 500, and 100 out of 500 is one-fifth.",
          "400 डीज़ल बसों में 100 बिजली वाली बसें जुड़ीं, कुल 500 हुईं, और 500 में से 100 पाँचवाँ भाग है।",
          "400 ਡੀਜ਼ਲ ਬੱਸਾਂ ਵਿੱਚ 100 ਬਿਜਲੀ ਵਾਲੀਆਂ ਬੱਸਾਂ ਜੁੜੀਆਂ, ਕੁੱਲ 500 ਹੋਈਆਂ, ਅਤੇ 500 ਵਿੱਚੋਂ 100 ਪੰਜਵਾਂ ਹਿੱਸਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Buses on the five busiest routes now come more often than they did before January.",
          "पाँच सबसे व्यस्त मार्गों पर अब जनवरी से पहले की तुलना में बसें अधिक जल्दी-जल्दी आती हैं।",
          "ਪੰਜ ਸਭ ਤੋਂ ਵੱਧ ਭੀੜ ਵਾਲੇ ਮਾਰਗਾਂ 'ਤੇ ਹੁਣ ਜਨਵਰੀ ਤੋਂ ਪਹਿਲਾਂ ਨਾਲੋਂ ਬੱਸਾਂ ਵੱਧ ਛੇਤੀ-ਛੇਤੀ ਆਉਂਦੀਆਂ ਹਨ।",
        ),
        grade: "PROBABLY_TRUE",
        why: t(
          "100 extra buses were added to the fleet and they run on these five routes, so more frequent service there is likely, though not stated.",
          "बेड़े में 100 अतिरिक्त बसें जुड़ीं और वे इन्हीं पाँच मार्गों पर चलती हैं, इसलिए वहाँ बसें अधिक बार आने की संभावना है, यद्यपि यह कहा नहीं गया।",
          "ਬੇੜੇ ਵਿੱਚ 100 ਵਾਧੂ ਬੱਸਾਂ ਜੁੜੀਆਂ ਅਤੇ ਉਹ ਇਨ੍ਹਾਂ ਹੀ ਪੰਜ ਮਾਰਗਾਂ 'ਤੇ ਚੱਲਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਉੱਥੇ ਬੱਸਾਂ ਵੱਧ ਵਾਰ ਆਉਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ, ਭਾਵੇਂ ਇਹ ਕਿਹਾ ਨਹੀਂ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "Most of the people who started using city buses after January are college students.",
          "जनवरी के बाद शहर की बसों से यात्रा शुरू करने वालों में अधिकतर महाविद्यालय के विद्यार्थी हैं।",
          "ਜਨਵਰੀ ਤੋਂ ਬਾਅਦ ਸ਼ਹਿਰੀ ਬੱਸਾਂ ਵਿੱਚ ਸਫ਼ਰ ਸ਼ੁਰੂ ਕਰਨ ਵਾਲਿਆਂ ਵਿੱਚੋਂ ਜ਼ਿਆਦਾਤਰ ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀ ਹਨ।",
        ),
        grade: "DATA_INADEQUATE",
        why: t(
          "The passage gives the total number of daily passengers but says nothing about who the new passengers are.",
          "गद्यांश दैनिक यात्रियों की कुल संख्या बताता है, पर नए यात्री कौन हैं, इस बारे में कुछ नहीं कहता।",
          "ਪੈਰਾ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀਆਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਦੱਸਦਾ ਹੈ, ਪਰ ਨਵੇਂ ਯਾਤਰੀ ਕੌਣ ਹਨ, ਇਸ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "The city will still be running diesel buses on most of its routes in 2031.",
          "2031 में भी शहर अपने अधिकतर मार्गों पर डीज़ल बसें चला रहा होगा।",
          "2031 ਵਿੱਚ ਵੀ ਸ਼ਹਿਰ ਆਪਣੇ ਜ਼ਿਆਦਾਤਰ ਮਾਰਗਾਂ 'ਤੇ ਡੀਜ਼ਲ ਬੱਸਾਂ ਚਲਾ ਰਿਹਾ ਹੋਵੇਗਾ।",
        ),
        grade: "PROBABLY_FALSE",
        why: t(
          "The city plans to replace all diesel buses by 2030, so diesel buses on most routes in 2031 is unlikely, though plans can slip.",
          "शहर की योजना 2030 तक सभी डीज़ल बसें बदलने की है, इसलिए 2031 में अधिकतर मार्गों पर डीज़ल बसें होना असंभावित है, यद्यपि योजनाओं में देरी हो सकती है।",
          "ਸ਼ਹਿਰ ਦੀ ਯੋਜਨਾ 2030 ਤੱਕ ਸਾਰੀਆਂ ਡੀਜ਼ਲ ਬੱਸਾਂ ਬਦਲਣ ਦੀ ਹੈ, ਇਸ ਲਈ 2031 ਵਿੱਚ ਜ਼ਿਆਦਾਤਰ ਮਾਰਗਾਂ 'ਤੇ ਡੀਜ਼ਲ ਬੱਸਾਂ ਹੋਣਾ ਅਸੰਭਾਵਿਤ ਹੈ, ਭਾਵੇਂ ਯੋਜਨਾਵਾਂ ਵਿੱਚ ਦੇਰੀ ਹੋ ਸਕਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Passengers pay a higher fare on electric buses than on diesel buses.",
          "यात्रियों को डीज़ल बसों की तुलना में बिजली वाली बसों में अधिक किराया देना पड़ता है।",
          "ਯਾਤਰੀਆਂ ਨੂੰ ਡੀਜ਼ਲ ਬੱਸਾਂ ਨਾਲੋਂ ਬਿਜਲੀ ਵਾਲੀਆਂ ਬੱਸਾਂ ਵਿੱਚ ਵੱਧ ਕਿਰਾਇਆ ਦੇਣਾ ਪੈਂਦਾ ਹੈ।",
        ),
        grade: "DEFINITELY_FALSE",
        why: t(
          "The passage says fares on electric and diesel buses are the same.",
          "गद्यांश कहता है कि बिजली और डीज़ल बसों में किराया एक समान है।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਬਿਜਲੀ ਅਤੇ ਡੀਜ਼ਲ ਬੱਸਾਂ ਵਿੱਚ ਕਿਰਾਇਆ ਇੱਕੋ ਜਿਹਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-PSG-BICYCLE-EXPORTS",
    cp: "SIF-CP017",
    difficulty: "HARD",
    passage: t(
      "Bicycle parts makers in a Punjab town exported goods worth 1,200 crore rupees last year, 15 per cent more than in the year before. In the same period, the price of steel, their main raw material, rose by 10 per cent. Units with fewer than 20 workers make up 70 per cent of the units in the town but earned only one-third of its export income. Many of these small units said they could not accept large foreign orders because they lacked working capital. The state government has announced a low-interest loan scheme for such units from next April.",
      "पंजाब के एक कस्बे के साइकिल पुर्ज़े बनाने वालों ने पिछले वर्ष 1,200 करोड़ रुपये का माल निर्यात किया, जो उससे पहले के वर्ष से 15 प्रतिशत अधिक था। इसी अवधि में उनके मुख्य कच्चे माल, इस्पात, की कीमत 10 प्रतिशत बढ़ी। कस्बे की इकाइयों में 70 प्रतिशत ऐसी हैं जिनमें 20 से कम कामगार हैं, लेकिन कस्बे की निर्यात आय का केवल एक-तिहाई भाग उन्हें मिला। इनमें से कई छोटी इकाइयों ने कहा कि कार्यशील पूँजी की कमी के कारण वे बड़े विदेशी सौदे नहीं ले सकीं। राज्य सरकार ने ऐसी इकाइयों के लिए अगले अप्रैल से कम ब्याज वाली ऋण योजना की घोषणा की है।",
      "ਪੰਜਾਬ ਦੇ ਇੱਕ ਕਸਬੇ ਦੇ ਸਾਈਕਲ ਪੁਰਜ਼ੇ ਬਣਾਉਣ ਵਾਲਿਆਂ ਨੇ ਪਿਛਲੇ ਸਾਲ 1,200 ਕਰੋੜ ਰੁਪਏ ਦਾ ਮਾਲ ਨਿਰਯਾਤ ਕੀਤਾ, ਜੋ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਸਾਲ ਨਾਲੋਂ 15 ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ। ਇਸੇ ਸਮੇਂ ਦੌਰਾਨ ਉਨ੍ਹਾਂ ਦੇ ਮੁੱਖ ਕੱਚੇ ਮਾਲ, ਫ਼ੌਲਾਦ, ਦੀ ਕੀਮਤ 10 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ। ਕਸਬੇ ਦੀਆਂ ਇਕਾਈਆਂ ਵਿੱਚੋਂ 70 ਪ੍ਰਤੀਸ਼ਤ ਅਜਿਹੀਆਂ ਹਨ ਜਿਨ੍ਹਾਂ ਵਿੱਚ 20 ਤੋਂ ਘੱਟ ਕਾਮੇ ਹਨ, ਪਰ ਕਸਬੇ ਦੀ ਨਿਰਯਾਤ ਆਮਦਨ ਦਾ ਸਿਰਫ਼ ਇੱਕ-ਤਿਹਾਈ ਹਿੱਸਾ ਉਨ੍ਹਾਂ ਨੂੰ ਮਿਲਿਆ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਈ ਛੋਟੀਆਂ ਇਕਾਈਆਂ ਨੇ ਕਿਹਾ ਕਿ ਕਾਰਜਸ਼ੀਲ ਪੂੰਜੀ ਦੀ ਘਾਟ ਕਾਰਨ ਉਹ ਵੱਡੇ ਵਿਦੇਸ਼ੀ ਸੌਦੇ ਨਹੀਂ ਲੈ ਸਕੀਆਂ। ਰਾਜ ਸਰਕਾਰ ਨੇ ਅਜਿਹੀਆਂ ਇਕਾਈਆਂ ਲਈ ਅਗਲੇ ਅਪ੍ਰੈਲ ਤੋਂ ਘੱਟ ਵਿਆਜ ਵਾਲੀ ਕਰਜ਼ਾ ਯੋਜਨਾ ਦਾ ਐਲਾਨ ਕੀਤਾ ਹੈ।",
    ),
    claims: [
      {
        text: t(
          "Units with 20 or more workers earned two-thirds of the town's export income last year.",
          "पिछले वर्ष कस्बे की निर्यात आय का दो-तिहाई भाग 20 या अधिक कामगारों वाली इकाइयों को मिला।",
          "ਪਿਛਲੇ ਸਾਲ ਕਸਬੇ ਦੀ ਨਿਰਯਾਤ ਆਮਦਨ ਦਾ ਦੋ-ਤਿਹਾਈ ਹਿੱਸਾ 20 ਜਾਂ ਵੱਧ ਕਾਮਿਆਂ ਵਾਲੀਆਂ ਇਕਾਈਆਂ ਨੂੰ ਮਿਲਿਆ।",
        ),
        grade: "DEFINITELY_TRUE",
        why: t(
          "Units with fewer than 20 workers earned one-third, so all the other units, those with 20 or more workers, earned the remaining two-thirds.",
          "20 से कम कामगारों वाली इकाइयों को एक-तिहाई मिला, इसलिए बाकी सभी इकाइयों, यानी 20 या अधिक कामगारों वाली इकाइयों को शेष दो-तिहाई मिला।",
          "20 ਤੋਂ ਘੱਟ ਕਾਮਿਆਂ ਵਾਲੀਆਂ ਇਕਾਈਆਂ ਨੂੰ ਇੱਕ-ਤਿਹਾਈ ਮਿਲਿਆ, ਇਸ ਲਈ ਬਾਕੀ ਸਾਰੀਆਂ ਇਕਾਈਆਂ, ਭਾਵ 20 ਜਾਂ ਵੱਧ ਕਾਮਿਆਂ ਵਾਲੀਆਂ ਇਕਾਈਆਂ ਨੂੰ ਬਾਕੀ ਦੋ-ਤਿਹਾਈ ਮਿਲਿਆ।",
        ),
      },
      {
        text: t(
          "Easier access to working capital would help the small units take on more export orders.",
          "कार्यशील पूँजी आसानी से मिलने पर छोटी इकाइयाँ अधिक निर्यात सौदे ले पाएँगी।",
          "ਕਾਰਜਸ਼ੀਲ ਪੂੰਜੀ ਸੌਖੀ ਮਿਲਣ ਨਾਲ ਛੋਟੀਆਂ ਇਕਾਈਆਂ ਵੱਧ ਨਿਰਯਾਤ ਸੌਦੇ ਲੈ ਸਕਣਗੀਆਂ।",
        ),
        grade: "PROBABLY_TRUE",
        why: t(
          "Many small units said a lack of working capital kept them from large orders, so easier capital is likely to help, though it is not certain.",
          "कई छोटी इकाइयों ने कहा कि कार्यशील पूँजी की कमी से वे बड़े सौदे नहीं ले सकीं, इसलिए पूँजी आसानी से मिलने पर मदद मिलना संभावित है, यद्यपि निश्चित नहीं।",
          "ਕਈ ਛੋਟੀਆਂ ਇਕਾਈਆਂ ਨੇ ਕਿਹਾ ਕਿ ਕਾਰਜਸ਼ੀਲ ਪੂੰਜੀ ਦੀ ਘਾਟ ਕਾਰਨ ਉਹ ਵੱਡੇ ਸੌਦੇ ਨਹੀਂ ਲੈ ਸਕੀਆਂ, ਇਸ ਲਈ ਪੂੰਜੀ ਸੌਖੀ ਮਿਲਣ ਨਾਲ ਮਦਦ ਮਿਲਣਾ ਸੰਭਾਵਿਤ ਹੈ, ਭਾਵੇਂ ਪੱਕਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The number of workers in the town's bicycle parts units rose last year.",
          "पिछले वर्ष कस्बे की साइकिल पुर्ज़ा इकाइयों में कामगारों की संख्या बढ़ी।",
          "ਪਿਛਲੇ ਸਾਲ ਕਸਬੇ ਦੀਆਂ ਸਾਈਕਲ ਪੁਰਜ਼ਾ ਇਕਾਈਆਂ ਵਿੱਚ ਕਾਮਿਆਂ ਦੀ ਗਿਣਤੀ ਵਧੀ।",
        ),
        grade: "DATA_INADEQUATE",
        why: t(
          "The passage gives no figures on the number of workers in any year, so there is nothing to judge a change by.",
          "गद्यांश में किसी भी वर्ष के कामगारों की संख्या नहीं दी गई, इसलिए बदलाव आँकने का कोई आधार नहीं है।",
          "ਪੈਰੇ ਵਿੱਚ ਕਿਸੇ ਵੀ ਸਾਲ ਦੇ ਕਾਮਿਆਂ ਦੀ ਗਿਣਤੀ ਨਹੀਂ ਦਿੱਤੀ ਗਈ, ਇਸ ਲਈ ਬਦਲਾਅ ਪਰਖਣ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Most of the small units in the town regularly accept large foreign orders.",
          "कस्बे की अधिकतर छोटी इकाइयाँ नियमित रूप से बड़े विदेशी सौदे लेती हैं।",
          "ਕਸਬੇ ਦੀਆਂ ਜ਼ਿਆਦਾਤਰ ਛੋਟੀਆਂ ਇਕਾਈਆਂ ਨਿਯਮਿਤ ਤੌਰ 'ਤੇ ਵੱਡੇ ਵਿਦੇਸ਼ੀ ਸੌਦੇ ਲੈਂਦੀਆਂ ਹਨ।",
        ),
        grade: "PROBABLY_FALSE",
        why: t(
          "Many small units said they could not take large orders, and together they earned only one-third of the income, so this is unlikely, though 'many' does not mean 'most'.",
          "कई छोटी इकाइयों ने कहा कि वे बड़े सौदे नहीं ले सकीं, और मिलकर उन्हें आय का केवल एक-तिहाई मिला, इसलिए यह असंभावित है, यद्यपि 'कई' का अर्थ 'अधिकतर' नहीं है।",
          "ਕਈ ਛੋਟੀਆਂ ਇਕਾਈਆਂ ਨੇ ਕਿਹਾ ਕਿ ਉਹ ਵੱਡੇ ਸੌਦੇ ਨਹੀਂ ਲੈ ਸਕੀਆਂ, ਅਤੇ ਮਿਲ ਕੇ ਉਨ੍ਹਾਂ ਨੂੰ ਆਮਦਨ ਦਾ ਸਿਰਫ਼ ਇੱਕ-ਤਿਹਾਈ ਮਿਲਿਆ, ਇਸ ਲਈ ਇਹ ਅਸੰਭਾਵਿਤ ਹੈ, ਭਾਵੇਂ 'ਕਈ' ਦਾ ਅਰਥ 'ਜ਼ਿਆਦਾਤਰ' ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The town's export income from bicycle parts fell last year because steel became costlier.",
          "इस्पात महँगा होने के कारण पिछले वर्ष कस्बे की साइकिल पुर्ज़ों से निर्यात आय घट गई।",
          "ਫ਼ੌਲਾਦ ਮਹਿੰਗਾ ਹੋਣ ਕਾਰਨ ਪਿਛਲੇ ਸਾਲ ਕਸਬੇ ਦੀ ਸਾਈਕਲ ਪੁਰਜ਼ਿਆਂ ਤੋਂ ਨਿਰਯਾਤ ਆਮਦਨ ਘਟ ਗਈ।",
        ),
        grade: "DEFINITELY_FALSE",
        why: t(
          "The passage says exports were 15 per cent higher than in the year before, so the export income did not fall.",
          "गद्यांश कहता है कि निर्यात पिछले वर्ष से 15 प्रतिशत अधिक था, इसलिए निर्यात आय घटी नहीं।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਨਿਰਯਾਤ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ 15 ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ, ਇਸ ਲਈ ਨਿਰਯਾਤ ਆਮਦਨ ਘਟੀ ਨਹੀਂ।",
        ),
      },
    ],
  },
];
