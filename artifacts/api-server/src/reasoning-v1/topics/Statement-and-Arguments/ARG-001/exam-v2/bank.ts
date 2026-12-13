import type { ArgV2Issue } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const ARG_V2_BANK: readonly ArgV2Issue[] = [
  /* ------------------------------------------------------------ */
  /* ARG-QL-001: relevance and materiality                         */
  /* ------------------------------------------------------------ */
  {
    id: "ARG2-QL001-GIRL-CYCLES",
    ql: "ARG-QL-001",
    difficulty: "EASY",
    issue: t(
      "Should girl students of government schools in villages be given free bicycles when they reach Class 9?",
      "क्या गाँवों के सरकारी विद्यालयों की छात्राओं को नौवीं कक्षा में पहुँचने पर मुफ़्त साइकिल दी जानी चाहिए?",
      "ਕੀ ਪਿੰਡਾਂ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਦੀਆਂ ਵਿਦਿਆਰਥਣਾਂ ਨੂੰ ਨੌਵੀਂ ਜਮਾਤ ਵਿੱਚ ਪਹੁੰਚਣ 'ਤੇ ਮੁਫ਼ਤ ਸਾਈਕਲ ਦਿੱਤੇ ਜਾਣੇ ਚਾਹੀਦੇ ਹਨ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Many girls stop studying after Class 8 because the nearest high school is several kilometres from their village.",
          "कई लड़कियाँ आठवीं के बाद पढ़ाई छोड़ देती हैं क्योंकि निकटतम उच्च विद्यालय उनके गाँव से कई किलोमीटर दूर होता है।",
          "ਕਈ ਕੁੜੀਆਂ ਅੱਠਵੀਂ ਤੋਂ ਬਾਅਦ ਪੜ੍ਹਾਈ ਛੱਡ ਦਿੰਦੀਆਂ ਹਨ ਕਿਉਂਕਿ ਸਭ ਤੋਂ ਨੇੜਲਾ ਹਾਈ ਸਕੂਲ ਉਨ੍ਹਾਂ ਦੇ ਪਿੰਡ ਤੋਂ ਕਈ ਕਿਲੋਮੀਟਰ ਦੂਰ ਹੁੰਦਾ ਹੈ।",
        ),
        why: t(
          "It names a real problem, girls leaving school because of the distance, and a bicycle directly helps to solve it.",
          "यह एक वास्तविक समस्या बताता है, दूरी के कारण लड़कियों का पढ़ाई छोड़ना, और साइकिल इसे सीधे हल करने में मदद करती है।",
          "ਇਹ ਇੱਕ ਅਸਲ ਸਮੱਸਿਆ ਦੱਸਦਾ ਹੈ, ਦੂਰੀ ਕਾਰਨ ਕੁੜੀਆਂ ਦਾ ਪੜ੍ਹਾਈ ਛੱਡਣਾ, ਅਤੇ ਸਾਈਕਲ ਇਸ ਨੂੰ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਹੱਲ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Girls riding new bicycles to school will look smart in their uniforms.",
          "नई साइकिल पर विद्यालय जाती छात्राएँ अपनी वर्दी में सुंदर दिखेंगी।",
          "ਨਵੇਂ ਸਾਈਕਲਾਂ 'ਤੇ ਸਕੂਲ ਜਾਂਦੀਆਂ ਵਿਦਿਆਰਥਣਾਂ ਆਪਣੀ ਵਰਦੀ ਵਿੱਚ ਸੋਹਣੀਆਂ ਲੱਗਣਗੀਆਂ।",
        ),
        why: t(
          "How the girls look is a trivial point; it says nothing about their studies or their daily travel.",
          "छात्राएँ कैसी दिखेंगी, यह एक मामूली बात है; इसका उनकी पढ़ाई या रोज़ के आने-जाने से कोई संबंध नहीं है।",
          "ਵਿਦਿਆਰਥਣਾਂ ਕਿਹੋ ਜਿਹੀਆਂ ਲੱਗਣਗੀਆਂ, ਇਹ ਇੱਕ ਮਾਮੂਲੀ ਗੱਲ ਹੈ; ਇਸ ਦਾ ਉਨ੍ਹਾਂ ਦੀ ਪੜ੍ਹਾਈ ਜਾਂ ਰੋਜ਼ ਦੇ ਆਉਣ-ਜਾਣ ਨਾਲ ਕੋਈ ਸਬੰਧ ਨਹੀਂ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Some girls may also use the bicycles to visit relatives during the holidays.",
          "कुछ छात्राएँ छुट्टियों में रिश्तेदारों के घर जाने के लिए भी साइकिल का प्रयोग कर सकती हैं।",
          "ਕੁਝ ਵਿਦਿਆਰਥਣਾਂ ਛੁੱਟੀਆਂ ਵਿੱਚ ਰਿਸ਼ਤੇਦਾਰਾਂ ਦੇ ਘਰ ਜਾਣ ਲਈ ਵੀ ਸਾਈਕਲ ਵਰਤ ਸਕਦੀਆਂ ਹਨ।",
        ),
        why: t(
          "Using the bicycle for an occasional family visit does no real harm, so it is no reason to drop the scheme.",
          "कभी-कभी साइकिल से रिश्तेदारों के घर जाना कोई वास्तविक हानि नहीं है, अतः यह योजना रोकने का कारण नहीं बनता।",
          "ਕਦੇ-ਕਦੇ ਸਾਈਕਲ 'ਤੇ ਰਿਸ਼ਤੇਦਾਰਾਂ ਦੇ ਘਰ ਜਾਣਾ ਕੋਈ ਅਸਲ ਨੁਕਸਾਨ ਨਹੀਂ, ਇਸ ਲਈ ਇਹ ਯੋਜਨਾ ਰੋਕਣ ਦਾ ਕਾਰਨ ਨਹੀਂ ਬਣਦਾ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Girls of earlier generations walked to school and never needed bicycles.",
          "पिछली पीढ़ियों की लड़कियाँ पैदल ही विद्यालय जाती थीं और उन्हें कभी साइकिल की आवश्यकता नहीं पड़ी।",
          "ਪਿਛਲੀਆਂ ਪੀੜ੍ਹੀਆਂ ਦੀਆਂ ਕੁੜੀਆਂ ਪੈਦਲ ਹੀ ਸਕੂਲ ਜਾਂਦੀਆਂ ਸਨ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਕਦੇ ਸਾਈਕਲ ਦੀ ਲੋੜ ਨਹੀਂ ਪਈ।",
        ),
        why: t(
          "What was done in the past is not a reason; it ignores the girls who leave school because of the distance.",
          "पहले क्या होता था, यह कोई तर्क नहीं है; यह उन लड़कियों की अनदेखी करता है जो दूरी के कारण पढ़ाई छोड़ देती हैं।",
          "ਪਹਿਲਾਂ ਕੀ ਹੁੰਦਾ ਸੀ, ਇਹ ਕੋਈ ਦਲੀਲ ਨਹੀਂ; ਇਹ ਉਨ੍ਹਾਂ ਕੁੜੀਆਂ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰਦਾ ਹੈ ਜੋ ਦੂਰੀ ਕਾਰਨ ਪੜ੍ਹਾਈ ਛੱਡ ਦਿੰਦੀਆਂ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL001-MIDDAY-MILK",
    ql: "ARG-QL-001",
    difficulty: "EASY",
    issue: t(
      "Should milk be added to the mid-day meal served in government primary schools?",
      "क्या सरकारी प्राथमिक विद्यालयों में दिए जाने वाले मध्याह्न भोजन में दूध भी शामिल किया जाना चाहिए?",
      "ਕੀ ਸਰਕਾਰੀ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਦਿੱਤੇ ਜਾਂਦੇ ਦੁਪਹਿਰ ਦੇ ਖਾਣੇ ਵਿੱਚ ਦੁੱਧ ਵੀ ਸ਼ਾਮਲ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Many children from poor families do not get enough protein and calcium from the food at home.",
          "गरीब परिवारों के कई बच्चों को घर के भोजन से पर्याप्त प्रोटीन और कैल्शियम नहीं मिल पाता।",
          "ਗ਼ਰੀਬ ਪਰਿਵਾਰਾਂ ਦੇ ਕਈ ਬੱਚਿਆਂ ਨੂੰ ਘਰ ਦੇ ਖਾਣੇ ਤੋਂ ਲੋੜੀਂਦਾ ਪ੍ਰੋਟੀਨ ਅਤੇ ਕੈਲਸ਼ੀਅਮ ਨਹੀਂ ਮਿਲਦਾ।",
        ),
        why: t(
          "It points to a real gap in the nutrition of poor children, which milk in the school meal directly helps to fill.",
          "यह गरीब बच्चों के पोषण में एक वास्तविक कमी बताता है, जिसे विद्यालय के भोजन में दूध सीधे पूरा करने में मदद करता है।",
          "ਇਹ ਗ਼ਰੀਬ ਬੱਚਿਆਂ ਦੇ ਪੋਸ਼ਣ ਵਿੱਚ ਇੱਕ ਅਸਲ ਘਾਟ ਦੱਸਦਾ ਹੈ, ਜਿਸ ਨੂੰ ਸਕੂਲ ਦੇ ਖਾਣੇ ਵਿੱਚ ਦੁੱਧ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਪੂਰਾ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Most children like the taste of sweet milk more than that of dal and rice.",
          "अधिकतर बच्चों को दाल-चावल से अधिक मीठे दूध का स्वाद पसंद होता है।",
          "ਬਹੁਤੇ ਬੱਚਿਆਂ ਨੂੰ ਦਾਲ-ਚੌਲਾਂ ਨਾਲੋਂ ਮਿੱਠੇ ਦੁੱਧ ਦਾ ਸੁਆਦ ਵੱਧ ਪਸੰਦ ਹੁੰਦਾ ਹੈ।",
        ),
        why: t(
          "Children's taste is not the purpose of the meal; the argument says nothing about their health.",
          "बच्चों की पसंद मध्याह्न भोजन का उद्देश्य नहीं है; यह तर्क उनके स्वास्थ्य के बारे में कुछ नहीं कहता।",
          "ਬੱਚਿਆਂ ਦੀ ਪਸੰਦ ਦੁਪਹਿਰ ਦੇ ਖਾਣੇ ਦਾ ਮਕਸਦ ਨਹੀਂ; ਇਹ ਦਲੀਲ ਉਨ੍ਹਾਂ ਦੀ ਸਿਹਤ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦੀ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Milk may turn sour if it is kept for too long on a hot summer day.",
          "गर्मी के दिनों में दूध देर तक रखा रहे तो खट्टा हो सकता है।",
          "ਗਰਮੀ ਦੇ ਦਿਨਾਂ ਵਿੱਚ ਦੁੱਧ ਦੇਰ ਤੱਕ ਪਿਆ ਰਹੇ ਤਾਂ ਖੱਟਾ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
        why: t(
          "This is a handling problem that proper storage or milk powder can solve; it is not a reason to deny children milk.",
          "यह रख-रखाव की समस्या है, जिसे ठीक भंडारण या दूध पाउडर से सुलझाया जा सकता है; यह बच्चों को दूध न देने का कारण नहीं है।",
          "ਇਹ ਸਾਂਭ-ਸੰਭਾਲ ਦੀ ਸਮੱਸਿਆ ਹੈ, ਜਿਸ ਨੂੰ ਠੀਕ ਭੰਡਾਰਨ ਜਾਂ ਦੁੱਧ ਪਾਊਡਰ ਨਾਲ ਹੱਲ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ; ਇਹ ਬੱਚਿਆਂ ਨੂੰ ਦੁੱਧ ਨਾ ਦੇਣ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Some children may spill milk on their books and clothes.",
          "कुछ बच्चे अपनी पुस्तकों और कपड़ों पर दूध गिरा सकते हैं।",
          "ਕੁਝ ਬੱਚੇ ਆਪਣੀਆਂ ਕਿਤਾਬਾਂ ਅਤੇ ਕੱਪੜਿਆਂ 'ਤੇ ਦੁੱਧ ਡੋਲ੍ਹ ਸਕਦੇ ਹਨ।",
        ),
        why: t(
          "Spilt milk is a trivial matter and carries no weight against the aim of better nutrition.",
          "दूध गिरना एक मामूली बात है, जो बेहतर पोषण के उद्देश्य के सामने कोई महत्व नहीं रखती।",
          "ਦੁੱਧ ਡੁੱਲ੍ਹਣਾ ਇੱਕ ਮਾਮੂਲੀ ਗੱਲ ਹੈ, ਜੋ ਬਿਹਤਰ ਪੋਸ਼ਣ ਦੇ ਮਕਸਦ ਸਾਹਮਣੇ ਕੋਈ ਅਹਿਮੀਅਤ ਨਹੀਂ ਰੱਖਦੀ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL001-PANCHAYAT-LIBRARY",
    ql: "ARG-QL-001",
    difficulty: "MEDIUM",
    issue: t(
      "Should every gram panchayat run a free library with newspapers and books?",
      "क्या प्रत्येक ग्राम पंचायत को समाचार-पत्रों और पुस्तकों वाला एक निःशुल्क पुस्तकालय चलाना चाहिए?",
      "ਕੀ ਹਰ ਗ੍ਰਾਮ ਪੰਚਾਇਤ ਨੂੰ ਅਖ਼ਬਾਰਾਂ ਅਤੇ ਕਿਤਾਬਾਂ ਵਾਲਾ ਇੱਕ ਮੁਫ਼ਤ ਪੁਸਤਕਾਲਾ ਚਲਾਉਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Village youth preparing for competitive exams often cannot afford to buy newspapers and books.",
          "प्रतियोगी परीक्षाओं की तैयारी करने वाले गाँव के युवा प्रायः समाचार-पत्र और पुस्तकें खरीदने में असमर्थ होते हैं।",
          "ਮੁਕਾਬਲੇ ਦੀਆਂ ਪ੍ਰੀਖਿਆਵਾਂ ਦੀ ਤਿਆਰੀ ਕਰਨ ਵਾਲੇ ਪਿੰਡਾਂ ਦੇ ਨੌਜਵਾਨ ਅਕਸਰ ਅਖ਼ਬਾਰ ਅਤੇ ਕਿਤਾਬਾਂ ਖ਼ਰੀਦਣ ਦੀ ਸਮਰੱਥਾ ਨਹੀਂ ਰੱਖਦੇ।",
        ),
        why: t(
          "It shows a real need of rural youth that a free library would meet directly.",
          "यह ग्रामीण युवाओं की एक वास्तविक आवश्यकता बताता है, जिसे निःशुल्क पुस्तकालय सीधे पूरा करेगा।",
          "ਇਹ ਪੇਂਡੂ ਨੌਜਵਾਨਾਂ ਦੀ ਇੱਕ ਅਸਲ ਲੋੜ ਦੱਸਦਾ ਹੈ, ਜਿਸ ਨੂੰ ਮੁਫ਼ਤ ਪੁਸਤਕਾਲਾ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਪੂਰਾ ਕਰੇਗਾ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Adults who learn to read late in life often forget it because they have nothing to read in the village.",
          "बड़ी उम्र में पढ़ना सीखने वाले लोग प्रायः इसे भूल जाते हैं क्योंकि गाँव में उनके पास पढ़ने को कुछ नहीं होता।",
          "ਵੱਡੀ ਉਮਰ ਵਿੱਚ ਪੜ੍ਹਨਾ ਸਿੱਖਣ ਵਾਲੇ ਲੋਕ ਅਕਸਰ ਇਸ ਨੂੰ ਭੁੱਲ ਜਾਂਦੇ ਹਨ ਕਿਉਂਕਿ ਪਿੰਡ ਵਿੱਚ ਉਨ੍ਹਾਂ ਕੋਲ ਪੜ੍ਹਨ ਲਈ ਕੁਝ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
        why: t(
          "Keeping newly literate adults in the habit of reading is an important gain, and a village library gives them the material.",
          "नव-साक्षर वयस्कों में पढ़ने की आदत बनाए रखना एक महत्वपूर्ण लाभ है, और गाँव का पुस्तकालय उन्हें पढ़ने की सामग्री देता है।",
          "ਨਵੇਂ ਪੜ੍ਹੇ-ਲਿਖੇ ਬਾਲਗਾਂ ਵਿੱਚ ਪੜ੍ਹਨ ਦੀ ਆਦਤ ਬਣਾਈ ਰੱਖਣਾ ਇੱਕ ਅਹਿਮ ਲਾਭ ਹੈ, ਅਤੇ ਪਿੰਡ ਦਾ ਪੁਸਤਕਾਲਾ ਉਨ੍ਹਾਂ ਨੂੰ ਪੜ੍ਹਨ ਦੀ ਸਮੱਗਰੀ ਦਿੰਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Young people today spend all their time on mobile phones and will never visit a library.",
          "आज के युवा अपना सारा समय मोबाइल फ़ोन पर बिताते हैं और कभी पुस्तकालय नहीं जाएँगे।",
          "ਅੱਜ ਦੇ ਨੌਜਵਾਨ ਆਪਣਾ ਸਾਰਾ ਸਮਾਂ ਮੋਬਾਈਲ ਫ਼ੋਨ 'ਤੇ ਬਿਤਾਉਂਦੇ ਹਨ ਅਤੇ ਕਦੇ ਪੁਸਤਕਾਲੇ ਨਹੀਂ ਜਾਣਗੇ।",
        ),
        why: t(
          "It is a sweeping claim about all young people with nothing to support it.",
          "यह सभी युवाओं के बारे में एक व्यापक दावा है, जिसका कोई आधार नहीं दिया गया।",
          "ਇਹ ਸਾਰੇ ਨੌਜਵਾਨਾਂ ਬਾਰੇ ਇੱਕ ਵੱਡਾ ਦਾਅਵਾ ਹੈ, ਜਿਸ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "The panchayat ghar would look crowded if a library were opened in it.",
          "पंचायत घर में पुस्तकालय खुलने से वह भीड़भाड़ वाला दिखेगा।",
          "ਪੰਚਾਇਤ ਘਰ ਵਿੱਚ ਪੁਸਤਕਾਲਾ ਖੁੱਲ੍ਹਣ ਨਾਲ ਉਹ ਭੀੜ-ਭੜੱਕੇ ਵਾਲਾ ਲੱਗੇਗਾ।",
        ),
        why: t(
          "How the building looks is a minor matter and has nothing to do with the benefit of a library.",
          "भवन कैसा दिखेगा, यह एक छोटी बात है और पुस्तकालय के लाभ से इसका कोई संबंध नहीं है।",
          "ਇਮਾਰਤ ਕਿਹੋ ਜਿਹੀ ਲੱਗੇਗੀ, ਇਹ ਇੱਕ ਛੋਟੀ ਗੱਲ ਹੈ ਅਤੇ ਪੁਸਤਕਾਲੇ ਦੇ ਲਾਭ ਨਾਲ ਇਸ ਦਾ ਕੋਈ ਸਬੰਧ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL001-GROUND-LIGHTS",
    ql: "ARG-QL-001",
    difficulty: "MEDIUM",
    issue: t(
      "Should powerful lights be installed at all district sports grounds so that players can practise in the evening?",
      "क्या सभी ज़िला खेल मैदानों में तेज़ रोशनी वाली बत्तियाँ लगाई जानी चाहिए ताकि खिलाड़ी शाम को भी अभ्यास कर सकें?",
      "ਕੀ ਸਾਰੇ ਜ਼ਿਲ੍ਹਾ ਖੇਡ ਮੈਦਾਨਾਂ ਵਿੱਚ ਤੇਜ਼ ਰੌਸ਼ਨੀ ਵਾਲੀਆਂ ਬੱਤੀਆਂ ਲਾਈਆਂ ਜਾਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ ਤਾਂ ਜੋ ਖਿਡਾਰੀ ਸ਼ਾਮ ਨੂੰ ਵੀ ਅਭਿਆਸ ਕਰ ਸਕਣ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Many young players study or work during the day and can practise only after sunset.",
          "कई युवा खिलाड़ी दिन में पढ़ते या काम करते हैं और केवल सूर्यास्त के बाद ही अभ्यास कर पाते हैं।",
          "ਕਈ ਨੌਜਵਾਨ ਖਿਡਾਰੀ ਦਿਨ ਵੇਲੇ ਪੜ੍ਹਦੇ ਜਾਂ ਕੰਮ ਕਰਦੇ ਹਨ ਅਤੇ ਸਿਰਫ਼ ਸੂਰਜ ਡੁੱਬਣ ਤੋਂ ਬਾਅਦ ਹੀ ਅਭਿਆਸ ਕਰ ਸਕਦੇ ਹਨ।",
        ),
        why: t(
          "It shows that lights would let many more players use the grounds, which is the very aim of the proposal.",
          "यह दिखाता है कि रोशनी से कहीं अधिक खिलाड़ी मैदानों का उपयोग कर सकेंगे, जो इस प्रस्ताव का मूल उद्देश्य है।",
          "ਇਹ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਰੌਸ਼ਨੀ ਨਾਲ ਕਿਤੇ ਵੱਧ ਖਿਡਾਰੀ ਮੈਦਾਨ ਵਰਤ ਸਕਣਗੇ, ਜੋ ਇਸ ਪ੍ਰਸਤਾਵ ਦਾ ਮੁੱਖ ਮਕਸਦ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Grounds lit up at night look beautiful from the main road.",
          "रात में जगमगाते मैदान मुख्य सड़क से बहुत सुंदर दिखते हैं।",
          "ਰਾਤ ਨੂੰ ਜਗਮਗਾਉਂਦੇ ਮੈਦਾਨ ਮੁੱਖ ਸੜਕ ਤੋਂ ਬਹੁਤ ਸੋਹਣੇ ਲੱਗਦੇ ਹਨ।",
        ),
        why: t(
          "Looking beautiful is not the purpose of a sports ground; the argument says nothing about players or practice.",
          "सुंदर दिखना खेल मैदान का उद्देश्य नहीं है; यह तर्क खिलाड़ियों या अभ्यास के बारे में कुछ नहीं कहता।",
          "ਸੋਹਣਾ ਲੱਗਣਾ ਖੇਡ ਮੈਦਾਨ ਦਾ ਮਕਸਦ ਨਹੀਂ; ਇਹ ਦਲੀਲ ਖਿਡਾਰੀਆਂ ਜਾਂ ਅਭਿਆਸ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦੀ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Players who practise in the evening may reach home a little late for dinner.",
          "शाम को अभ्यास करने वाले खिलाड़ी रात के भोजन के लिए थोड़ा देर से घर पहुँच सकते हैं।",
          "ਸ਼ਾਮ ਨੂੰ ਅਭਿਆਸ ਕਰਨ ਵਾਲੇ ਖਿਡਾਰੀ ਰਾਤ ਦੇ ਖਾਣੇ ਲਈ ਥੋੜ੍ਹਾ ਦੇਰ ਨਾਲ ਘਰ ਪਹੁੰਚ ਸਕਦੇ ਹਨ।",
        ),
        why: t(
          "Reaching home a little late is a trivial point and no reason to deny players more time to practise.",
          "थोड़ा देर से घर पहुँचना एक मामूली बात है और खिलाड़ियों को अभ्यास का अधिक समय न देने का कारण नहीं बनती।",
          "ਥੋੜ੍ਹਾ ਦੇਰ ਨਾਲ ਘਰ ਪਹੁੰਚਣਾ ਇੱਕ ਮਾਮੂਲੀ ਗੱਲ ਹੈ ਅਤੇ ਖਿਡਾਰੀਆਂ ਨੂੰ ਅਭਿਆਸ ਲਈ ਵੱਧ ਸਮਾਂ ਨਾ ਦੇਣ ਦਾ ਕਾਰਨ ਨਹੀਂ ਬਣਦੀ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "District-level matches are rarely shown on television, so the lights would be of little use.",
          "ज़िला स्तर के मुकाबले दूरदर्शन पर बहुत कम दिखाए जाते हैं, इसलिए इन बत्तियों का कोई विशेष लाभ नहीं होगा।",
          "ਜ਼ਿਲ੍ਹਾ ਪੱਧਰ ਦੇ ਮੁਕਾਬਲੇ ਦੂਰਦਰਸ਼ਨ 'ਤੇ ਬਹੁਤ ਘੱਟ ਦਿਖਾਏ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਬੱਤੀਆਂ ਦਾ ਕੋਈ ਖ਼ਾਸ ਲਾਭ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
        why: t(
          "The lights are meant for players' practice, not for showing matches on television, so the point misses the purpose.",
          "बत्तियाँ खिलाड़ियों के अभ्यास के लिए हैं, मुकाबले दिखाने के लिए नहीं; यह तर्क प्रस्ताव के उद्देश्य से हटकर है।",
          "ਬੱਤੀਆਂ ਖਿਡਾਰੀਆਂ ਦੇ ਅਭਿਆਸ ਲਈ ਹਨ, ਮੁਕਾਬਲੇ ਦਿਖਾਉਣ ਲਈ ਨਹੀਂ; ਇਹ ਦਲੀਲ ਪ੍ਰਸਤਾਵ ਦੇ ਮਕਸਦ ਤੋਂ ਹਟ ਕੇ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL001-BUS-CAMERAS",
    ql: "ARG-QL-001",
    difficulty: "MEDIUM",
    issue: t(
      "Should security cameras be installed in all city buses?",
      "क्या सभी शहरी बसों में निगरानी कैमरे लगाए जाने चाहिए?",
      "ਕੀ ਸਾਰੀਆਂ ਸ਼ਹਿਰੀ ਬੱਸਾਂ ਵਿੱਚ ਨਿਗਰਾਨੀ ਕੈਮਰੇ ਲਾਏ ਜਾਣੇ ਚਾਹੀਦੇ ਹਨ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Camera footage helps the police identify those who harass women or steal from passengers.",
          "कैमरों में दर्ज दृश्यों से पुलिस को महिलाओं से छेड़छाड़ करने वालों और यात्रियों का सामान चुराने वालों की पहचान करने में मदद मिलती है।",
          "ਕੈਮਰਿਆਂ ਵਿੱਚ ਦਰਜ ਦ੍ਰਿਸ਼ਾਂ ਨਾਲ ਪੁਲਿਸ ਨੂੰ ਔਰਤਾਂ ਨਾਲ ਛੇੜਛਾੜ ਕਰਨ ਵਾਲਿਆਂ ਅਤੇ ਯਾਤਰੀਆਂ ਦਾ ਸਮਾਨ ਚੋਰੀ ਕਰਨ ਵਾਲਿਆਂ ਦੀ ਪਛਾਣ ਕਰਨ ਵਿੱਚ ਮਦਦ ਮਿਲਦੀ ਹੈ।",
        ),
        why: t(
          "Passenger safety is an important concern, and the argument shows how the cameras serve it.",
          "यात्रियों की सुरक्षा एक महत्वपूर्ण विषय है, और यह तर्क बताता है कि कैमरे इसमें कैसे सहायक होंगे।",
          "ਯਾਤਰੀਆਂ ਦੀ ਸੁਰੱਖਿਆ ਇੱਕ ਅਹਿਮ ਮਸਲਾ ਹੈ, ਅਤੇ ਇਹ ਦਲੀਲ ਦੱਸਦੀ ਹੈ ਕਿ ਕੈਮਰੇ ਇਸ ਵਿੱਚ ਕਿਵੇਂ ਮਦਦਗਾਰ ਹੋਣਗੇ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "The footage can show whether a driver jumped a red light or drove rashly before an accident.",
          "दर्ज दृश्यों से पता चल सकता है कि दुर्घटना से पहले चालक ने लाल बत्ती तोड़ी थी या लापरवाही से बस चलाई थी।",
          "ਦਰਜ ਦ੍ਰਿਸ਼ਾਂ ਤੋਂ ਪਤਾ ਲੱਗ ਸਕਦਾ ਹੈ ਕਿ ਹਾਦਸੇ ਤੋਂ ਪਹਿਲਾਂ ਚਾਲਕ ਨੇ ਲਾਲ ਬੱਤੀ ਤੋੜੀ ਸੀ ਜਾਂ ਲਾਪਰਵਾਹੀ ਨਾਲ ਬੱਸ ਚਲਾਈ ਸੀ।",
        ),
        why: t(
          "Fixing responsibility for accidents matters for public safety, and the footage gives clear proof.",
          "दुर्घटनाओं की ज़िम्मेदारी तय करना जनता की सुरक्षा के लिए महत्वपूर्ण है, और दर्ज दृश्य इसका स्पष्ट प्रमाण देते हैं।",
          "ਹਾਦਸਿਆਂ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਤੈਅ ਕਰਨਾ ਲੋਕਾਂ ਦੀ ਸੁਰੱਖਿਆ ਲਈ ਅਹਿਮ ਹੈ, ਅਤੇ ਦਰਜ ਦ੍ਰਿਸ਼ ਇਸ ਦਾ ਸਾਫ਼ ਸਬੂਤ ਦਿੰਦੇ ਹਨ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Some conductors may feel uneasy while working in front of a camera.",
          "कुछ परिचालक कैमरे के सामने काम करते हुए असहज महसूस कर सकते हैं।",
          "ਬੱਸਾਂ ਦੇ ਕੁਝ ਕੰਡਕਟਰ ਕੈਮਰੇ ਸਾਹਮਣੇ ਕੰਮ ਕਰਦਿਆਂ ਬੇਚੈਨੀ ਮਹਿਸੂਸ ਕਰ ਸਕਦੇ ਹਨ।",
        ),
        why: t(
          "A little discomfort of some staff is a minor matter compared with the safety of thousands of passengers.",
          "कुछ कर्मचारियों की थोड़ी असहजता हज़ारों यात्रियों की सुरक्षा के सामने एक छोटी बात है।",
          "ਕੁਝ ਮੁਲਾਜ਼ਮਾਂ ਦੀ ਥੋੜ੍ਹੀ ਬੇਚੈਨੀ ਹਜ਼ਾਰਾਂ ਯਾਤਰੀਆਂ ਦੀ ਸੁਰੱਖਿਆ ਸਾਹਮਣੇ ਇੱਕ ਛੋਟੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Most passengers travel in city buses only for short distances.",
          "अधिकतर यात्री शहरी बसों में थोड़ी दूरी तक ही यात्रा करते हैं।",
          "ਬਹੁਤੇ ਯਾਤਰੀ ਸ਼ਹਿਰੀ ਬੱਸਾਂ ਵਿੱਚ ਥੋੜ੍ਹੀ ਦੂਰੀ ਤੱਕ ਹੀ ਸਫ਼ਰ ਕਰਦੇ ਹਨ।",
        ),
        why: t(
          "The length of the trip has no bearing on safety; crimes can happen on short trips too.",
          "यात्रा की लंबाई का सुरक्षा से कोई संबंध नहीं है; छोटी यात्रा में भी अपराध हो सकता है।",
          "ਸਫ਼ਰ ਦੀ ਲੰਬਾਈ ਦਾ ਸੁਰੱਖਿਆ ਨਾਲ ਕੋਈ ਸਬੰਧ ਨਹੀਂ; ਛੋਟੇ ਸਫ਼ਰ ਵਿੱਚ ਵੀ ਜੁਰਮ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL001-VILLAGE-HOMESTAYS",
    ql: "ARG-QL-001",
    difficulty: "HARD",
    issue: t(
      "Should the government give low-interest loans to village families to host tourists in their homes?",
      "क्या सरकार को गाँवों के परिवारों को अपने घरों में पर्यटकों को ठहराने के लिए कम ब्याज पर ऋण देना चाहिए?",
      "ਕੀ ਸਰਕਾਰ ਨੂੰ ਪਿੰਡਾਂ ਦੇ ਪਰਿਵਾਰਾਂ ਨੂੰ ਆਪਣੇ ਘਰਾਂ ਵਿੱਚ ਸੈਲਾਨੀਆਂ ਨੂੰ ਠਹਿਰਾਉਣ ਲਈ ਘੱਟ ਵਿਆਜ 'ਤੇ ਕਰਜ਼ਾ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Families would earn extra income at home without having to move to cities in search of work.",
          "परिवारों को काम की तलाश में शहर जाए बिना घर पर ही अतिरिक्त आय मिलेगी।",
          "ਪਰਿਵਾਰਾਂ ਨੂੰ ਕੰਮ ਦੀ ਭਾਲ ਵਿੱਚ ਸ਼ਹਿਰ ਜਾਣ ਤੋਂ ਬਿਨਾਂ ਘਰ ਬੈਠੇ ਵਾਧੂ ਆਮਦਨ ਹੋਵੇਗੀ।",
        ),
        why: t(
          "Extra income and less forced migration are important gains for village families, and the loans lead directly to them.",
          "अतिरिक्त आय और मजबूरी में होने वाले पलायन में कमी गाँव के परिवारों के लिए महत्वपूर्ण लाभ हैं, और ऋण सीधे इनसे जुड़ा है।",
          "ਵਾਧੂ ਆਮਦਨ ਅਤੇ ਮਜਬੂਰੀ ਵਿੱਚ ਹੁੰਦੇ ਪਰਵਾਸ ਵਿੱਚ ਕਮੀ ਪਿੰਡਾਂ ਦੇ ਪਰਿਵਾਰਾਂ ਲਈ ਅਹਿਮ ਲਾਭ ਹਨ, ਅਤੇ ਕਰਜ਼ਾ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਇਨ੍ਹਾਂ ਨਾਲ ਜੁੜਿਆ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Tourists who stay in villages are always more polite and respectful than those who stay in hotels.",
          "गाँवों में ठहरने वाले पर्यटक होटलों में ठहरने वालों से सदा अधिक विनम्र और आदर करने वाले होते हैं।",
          "ਪਿੰਡਾਂ ਵਿੱਚ ਠਹਿਰਨ ਵਾਲੇ ਸੈਲਾਨੀ ਹੋਟਲਾਂ ਵਿੱਚ ਠਹਿਰਨ ਵਾਲਿਆਂ ਨਾਲੋਂ ਹਮੇਸ਼ਾ ਵੱਧ ਨਿਮਰ ਅਤੇ ਆਦਰ ਕਰਨ ਵਾਲੇ ਹੁੰਦੇ ਹਨ।",
        ),
        why: t(
          "It is an unsupported general claim about tourists and says nothing about why the loans are needed.",
          "यह पर्यटकों के बारे में एक निराधार सामान्य दावा है और यह नहीं बताता कि ऋण की आवश्यकता क्यों है।",
          "ਇਹ ਸੈਲਾਨੀਆਂ ਬਾਰੇ ਇੱਕ ਬੇਬੁਨਿਆਦ ਆਮ ਦਾਅਵਾ ਹੈ ਅਤੇ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਕਰਜ਼ੇ ਦੀ ਲੋੜ ਕਿਉਂ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Many villages get few tourists, so families there may be unable to repay the loans.",
          "कई गाँवों में बहुत कम पर्यटक आते हैं, इसलिए वहाँ के परिवार ऋण चुकाने में असमर्थ हो सकते हैं।",
          "ਕਈ ਪਿੰਡਾਂ ਵਿੱਚ ਬਹੁਤ ਘੱਟ ਸੈਲਾਨੀ ਆਉਂਦੇ ਹਨ, ਇਸ ਲਈ ਉੱਥੋਂ ਦੇ ਪਰਿਵਾਰ ਕਰਜ਼ਾ ਮੋੜਨ ਤੋਂ ਅਸਮਰੱਥ ਹੋ ਸਕਦੇ ਹਨ।",
        ),
        why: t(
          "Debt that families cannot repay is a serious harm, and the lack of tourists in many villages makes it a real risk.",
          "ऐसा कर्ज़ जिसे परिवार चुका न सकें, एक गंभीर हानि है, और कई गाँवों में पर्यटकों की कमी इसे वास्तविक खतरा बनाती है।",
          "ਅਜਿਹਾ ਕਰਜ਼ਾ ਜਿਸ ਨੂੰ ਪਰਿਵਾਰ ਮੋੜ ਨਾ ਸਕਣ, ਇੱਕ ਗੰਭੀਰ ਨੁਕਸਾਨ ਹੈ, ਅਤੇ ਕਈ ਪਿੰਡਾਂ ਵਿੱਚ ਸੈਲਾਨੀਆਂ ਦੀ ਘਾਟ ਇਸ ਨੂੰ ਅਸਲ ਖ਼ਤਰਾ ਬਣਾਉਂਦੀ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Tourists from cities will spoil the simple way of life of the village.",
          "शहरों से आने वाले पर्यटक गाँव के सीधे-सादे जीवन को बिगाड़ देंगे।",
          "ਸ਼ਹਿਰਾਂ ਤੋਂ ਆਉਣ ਵਾਲੇ ਸੈਲਾਨੀ ਪਿੰਡ ਦੀ ਸਿੱਧੀ-ਸਾਦੀ ਜ਼ਿੰਦਗੀ ਨੂੰ ਵਿਗਾੜ ਦੇਣਗੇ।",
        ),
        why: t(
          "It assumes without any basis that all tourists are a bad influence; this is a stereotype, not a reason.",
          "यह बिना किसी आधार के मान लेता है कि सभी पर्यटक बुरा प्रभाव डालते हैं; यह एक पूर्वाग्रह है, तर्क नहीं।",
          "ਇਹ ਬਿਨਾਂ ਕਿਸੇ ਆਧਾਰ ਦੇ ਮੰਨ ਲੈਂਦਾ ਹੈ ਕਿ ਸਾਰੇ ਸੈਲਾਨੀ ਮਾੜਾ ਅਸਰ ਪਾਉਂਦੇ ਹਨ; ਇਹ ਇੱਕ ਪੱਖਪਾਤ ਹੈ, ਦਲੀਲ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL001-WEEKLY-MARKET",
    ql: "ARG-QL-001",
    difficulty: "HARD",
    issue: t(
      "Should the weekly market held on the main road of the town be shifted to an open ground at the edge of the town?",
      "क्या कस्बे की मुख्य सड़क पर लगने वाले साप्ताहिक बाज़ार को कस्बे के किनारे स्थित खुले मैदान में ले जाया जाना चाहिए?",
      "ਕੀ ਕਸਬੇ ਦੀ ਮੁੱਖ ਸੜਕ 'ਤੇ ਲੱਗਣ ਵਾਲੀ ਹਫ਼ਤਾਵਾਰੀ ਮੰਡੀ ਨੂੰ ਕਸਬੇ ਦੇ ਕਿਨਾਰੇ ਵਾਲੇ ਖੁੱਲ੍ਹੇ ਮੈਦਾਨ ਵਿੱਚ ਲਿਜਾਇਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "On market day the main road is blocked, and ambulances and school buses get stuck for hours.",
          "बाज़ार के दिन मुख्य सड़क जाम हो जाती है और एंबुलेंस तथा विद्यालय की बसें घंटों फँसी रहती हैं।",
          "ਮੰਡੀ ਵਾਲੇ ਦਿਨ ਮੁੱਖ ਸੜਕ ਜਾਮ ਹੋ ਜਾਂਦੀ ਹੈ ਅਤੇ ਐਂਬੂਲੈਂਸਾਂ ਤੇ ਸਕੂਲ ਬੱਸਾਂ ਘੰਟਿਆਂ ਤੱਕ ਫਸੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ।",
        ),
        why: t(
          "Ambulances and school buses stuck in traffic are a serious public problem that shifting the market directly solves.",
          "जाम में फँसी एंबुलेंस और विद्यालय की बसें एक गंभीर सार्वजनिक समस्या हैं, जिसे बाज़ार हटाने से सीधे हल किया जा सकता है।",
          "ਜਾਮ ਵਿੱਚ ਫਸੀਆਂ ਐਂਬੂਲੈਂਸਾਂ ਅਤੇ ਸਕੂਲ ਬੱਸਾਂ ਇੱਕ ਗੰਭੀਰ ਜਨਤਕ ਸਮੱਸਿਆ ਹਨ, ਜਿਸ ਨੂੰ ਮੰਡੀ ਹਟਾਉਣ ਨਾਲ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਹੱਲ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Several nearby towns have already moved their weekly markets away from the main road.",
          "आसपास के कई कस्बे अपने साप्ताहिक बाज़ार पहले ही मुख्य सड़क से हटा चुके हैं।",
          "ਨੇੜਲੇ ਕਈ ਕਸਬੇ ਆਪਣੀਆਂ ਹਫ਼ਤਾਵਾਰੀ ਮੰਡੀਆਂ ਪਹਿਲਾਂ ਹੀ ਮੁੱਖ ਸੜਕ ਤੋਂ ਹਟਾ ਚੁੱਕੇ ਹਨ।",
        ),
        why: t(
          "What other towns have done is not a reason by itself; it shows no benefit for this town.",
          "दूसरे कस्बों ने क्या किया, यह अपने आप में कोई तर्क नहीं है; इससे इस कस्बे का कोई लाभ सामने नहीं आता।",
          "ਦੂਜੇ ਕਸਬਿਆਂ ਨੇ ਕੀ ਕੀਤਾ, ਇਹ ਆਪਣੇ ਆਪ ਵਿੱਚ ਕੋਈ ਦਲੀਲ ਨਹੀਂ; ਇਸ ਨਾਲ ਇਸ ਕਸਬੇ ਦਾ ਕੋਈ ਲਾਭ ਸਾਹਮਣੇ ਨਹੀਂ ਆਉਂਦਾ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Elderly and poor buyers who walk to the market would have to go much farther or pay a fare.",
          "पैदल बाज़ार आने वाले बुज़ुर्ग और गरीब खरीदारों को बहुत दूर जाना पड़ेगा या किराया देना पड़ेगा।",
          "ਪੈਦਲ ਮੰਡੀ ਆਉਣ ਵਾਲੇ ਬਜ਼ੁਰਗ ਅਤੇ ਗ਼ਰੀਬ ਖ਼ਰੀਦਦਾਰਾਂ ਨੂੰ ਬਹੁਤ ਦੂਰ ਜਾਣਾ ਪਵੇਗਾ ਜਾਂ ਕਿਰਾਇਆ ਦੇਣਾ ਪਵੇਗਾ।",
        ),
        why: t(
          "It points to a real hardship for weaker buyers that follows directly from moving the market away.",
          "यह कमज़ोर खरीदारों की एक वास्तविक कठिनाई बताता है, जो बाज़ार को दूर ले जाने से सीधे पैदा होगी।",
          "ਇਹ ਕਮਜ਼ੋਰ ਖ਼ਰੀਦਦਾਰਾਂ ਦੀ ਇੱਕ ਅਸਲ ਔਖਿਆਈ ਦੱਸਦਾ ਹੈ, ਜੋ ਮੰਡੀ ਨੂੰ ਦੂਰ ਲਿਜਾਣ ਨਾਲ ਸਿੱਧੀ ਪੈਦਾ ਹੋਵੇਗੀ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Small vendors would lose the passers-by who buy from them on their way home.",
          "छोटे विक्रेता उन राहगीर ग्राहकों को खो देंगे जो घर लौटते समय उनसे सामान खरीदते हैं।",
          "ਛੋਟੇ ਵਿਕਰੇਤਾ ਉਨ੍ਹਾਂ ਰਾਹਗੀਰ ਗਾਹਕਾਂ ਨੂੰ ਗੁਆ ਲੈਣਗੇ ਜੋ ਘਰ ਮੁੜਦੇ ਸਮੇਂ ਉਨ੍ਹਾਂ ਤੋਂ ਸਮਾਨ ਖ਼ਰੀਦਦੇ ਹਨ।",
        ),
        why: t(
          "A fall in the income of small vendors is a serious consequence of the move that must be weighed.",
          "छोटे विक्रेताओं की आय में कमी इस बदलाव का एक गंभीर परिणाम है, जिस पर विचार करना आवश्यक है।",
          "ਛੋਟੇ ਵਿਕਰੇਤਾਵਾਂ ਦੀ ਆਮਦਨ ਵਿੱਚ ਕਮੀ ਇਸ ਬਦਲਾਅ ਦਾ ਇੱਕ ਗੰਭੀਰ ਨਤੀਜਾ ਹੈ, ਜਿਸ 'ਤੇ ਵਿਚਾਰ ਕਰਨਾ ਜ਼ਰੂਰੀ ਹੈ।",
        ),
      },
    ],
  },
  /* ------------------------------------------------------------ */
  /* ARG-QL-002: evidence and mechanism                            */
  /* ------------------------------------------------------------ */
  {
    id: "ARG2-QL002-STRAW-INCENTIVE",
    ql: "ARG-QL-002",
    difficulty: "EASY",
    issue: t(
      "Should farmers be paid a cash incentive per acre for not burning paddy straw?",
      "क्या धान की पराली न जलाने वाले किसानों को प्रति एकड़ नकद प्रोत्साहन राशि दी जानी चाहिए?",
      "ਕੀ ਝੋਨੇ ਦੀ ਪਰਾਲੀ ਨਾ ਸਾੜਨ ਵਾਲੇ ਕਿਸਾਨਾਂ ਨੂੰ ਪ੍ਰਤੀ ਏਕੜ ਹੱਲਾਸ਼ੇਰੀ ਵਜੋਂ ਨਕਦ ਰਾਸ਼ੀ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "Incentive schemes always change people's behaviour completely.",
          "प्रोत्साहन योजनाएँ लोगों का व्यवहार सदा पूरी तरह बदल देती हैं।",
          "ਹੱਲਾਸ਼ੇਰੀ ਵਾਲੀਆਂ ਯੋਜਨਾਵਾਂ ਹਮੇਸ਼ਾ ਲੋਕਾਂ ਦਾ ਵਤੀਰਾ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬਦਲ ਦਿੰਦੀਆਂ ਹਨ।",
        ),
        why: t(
          "It is a bare general claim; it does not explain how the payment would stop straw burning.",
          "यह बिना आधार का सामान्य दावा है; यह नहीं बताता कि यह राशि पराली जलाना कैसे रोकेगी।",
          "ਇਹ ਬਿਨਾਂ ਆਧਾਰ ਦਾ ਆਮ ਦਾਅਵਾ ਹੈ; ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਇਹ ਰਾਸ਼ੀ ਪਰਾਲੀ ਸਾੜਨਾ ਕਿਵੇਂ ਰੋਕੇਗੀ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Clearing straw by machine costs money, and the incentive would cover that cost, so farmers would not need to burn it.",
          "मशीन से पराली हटाने में खर्च आता है, और प्रोत्साहन राशि से यह खर्च पूरा हो जाएगा, जिससे किसानों को उसे जलाने की ज़रूरत नहीं रहेगी।",
          "ਮਸ਼ੀਨ ਨਾਲ ਪਰਾਲੀ ਸਾਂਭਣ 'ਤੇ ਖ਼ਰਚਾ ਆਉਂਦਾ ਹੈ, ਅਤੇ ਇਸ ਰਾਸ਼ੀ ਨਾਲ ਇਹ ਖ਼ਰਚਾ ਪੂਰਾ ਹੋ ਜਾਵੇਗਾ, ਜਿਸ ਨਾਲ ਕਿਸਾਨਾਂ ਨੂੰ ਇਸ ਨੂੰ ਸਾੜਨ ਦੀ ਲੋੜ ਨਹੀਂ ਰਹੇਗੀ।",
        ),
        why: t(
          "It names the real reason farmers burn straw, the cost of removing it, and shows how the payment takes that reason away.",
          "यह किसानों द्वारा पराली जलाने का वास्तविक कारण, उसे हटाने का खर्च, बताता है और दिखाता है कि यह राशि उस कारण को कैसे दूर करती है।",
          "ਇਹ ਕਿਸਾਨਾਂ ਵੱਲੋਂ ਪਰਾਲੀ ਸਾੜਨ ਦਾ ਅਸਲ ਕਾਰਨ, ਇਸ ਨੂੰ ਸਾਂਭਣ ਦਾ ਖ਼ਰਚਾ, ਦੱਸਦਾ ਹੈ ਅਤੇ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਇਹ ਰਾਸ਼ੀ ਉਸ ਕਾਰਨ ਨੂੰ ਕਿਵੇਂ ਦੂਰ ਕਰਦੀ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Paying farmers money for this will make them lazy.",
          "इसके लिए किसानों को पैसे देने से वे आलसी हो जाएँगे।",
          "ਇਸ ਲਈ ਕਿਸਾਨਾਂ ਨੂੰ ਪੈਸੇ ਦੇਣ ਨਾਲ ਉਹ ਆਲਸੀ ਹੋ ਜਾਣਗੇ।",
        ),
        why: t(
          "It is an unsupported assumption about farmers; no link is shown between the payment and laziness.",
          "यह किसानों के बारे में एक निराधार धारणा है; राशि और आलस्य के बीच कोई संबंध नहीं दिखाया गया।",
          "ਇਹ ਕਿਸਾਨਾਂ ਬਾਰੇ ਇੱਕ ਬੇਬੁਨਿਆਦ ਧਾਰਨਾ ਹੈ; ਰਾਸ਼ੀ ਅਤੇ ਆਲਸ ਵਿਚਕਾਰ ਕੋਈ ਸਬੰਧ ਨਹੀਂ ਦਿਖਾਇਆ ਗਿਆ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Some farmers may spend the incentive on things other than farming.",
          "कुछ किसान यह राशि खेती के अलावा दूसरे कामों पर खर्च कर सकते हैं।",
          "ਕੁਝ ਕਿਸਾਨ ਇਹ ਰਾਸ਼ੀ ਖੇਤੀ ਤੋਂ ਇਲਾਵਾ ਹੋਰ ਕੰਮਾਂ 'ਤੇ ਖ਼ਰਚ ਸਕਦੇ ਹਨ।",
        ),
        why: t(
          "The aim is to stop the burning, not to control how farmers spend the money, so this point misses the purpose.",
          "उद्देश्य पराली जलाना रोकना है, यह तय करना नहीं कि किसान पैसा कहाँ खर्च करें; अतः यह बात उद्देश्य से हटकर है।",
          "ਮਕਸਦ ਪਰਾਲੀ ਸਾੜਨਾ ਰੋਕਣਾ ਹੈ, ਇਹ ਤੈਅ ਕਰਨਾ ਨਹੀਂ ਕਿ ਕਿਸਾਨ ਪੈਸਾ ਕਿੱਥੇ ਖ਼ਰਚਣ; ਇਸ ਲਈ ਇਹ ਗੱਲ ਮਕਸਦ ਤੋਂ ਹਟ ਕੇ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL002-SCHOOL-JUNK-FOOD",
    ql: "ARG-QL-002",
    difficulty: "EASY",
    issue: t(
      "Should the sale of fried and sugary junk food be banned within 100 metres of schools?",
      "क्या विद्यालयों के 100 मीटर के दायरे में तले-भुने और अधिक चीनी वाले खाद्य पदार्थों की बिक्री पर प्रतिबंध लगाया जाना चाहिए?",
      "ਕੀ ਸਕੂਲਾਂ ਦੇ 100 ਮੀਟਰ ਦੇ ਘੇਰੇ ਵਿੱਚ ਤਲੀਆਂ ਹੋਈਆਂ ਅਤੇ ਵੱਧ ਖੰਡ ਵਾਲੀਆਂ ਖਾਣ ਵਾਲੀਆਂ ਚੀਜ਼ਾਂ ਦੀ ਵਿਕਰੀ 'ਤੇ ਪਾਬੰਦੀ ਲਗਾਈ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "When such snacks are sold at the school gate, children buy them daily, which leads to weight gain and poor health.",
          "जब ऐसी चीज़ें विद्यालय के द्वार पर बिकती हैं तो बच्चे उन्हें रोज़ खरीदकर खाते हैं, जिससे वज़न बढ़ता है और स्वास्थ्य बिगड़ता है।",
          "ਜਦੋਂ ਅਜਿਹੀਆਂ ਚੀਜ਼ਾਂ ਸਕੂਲ ਦੇ ਦਰਵਾਜ਼ੇ 'ਤੇ ਵਿਕਦੀਆਂ ਹਨ ਤਾਂ ਬੱਚੇ ਉਨ੍ਹਾਂ ਨੂੰ ਰੋਜ਼ ਖ਼ਰੀਦ ਕੇ ਖਾਂਦੇ ਹਨ, ਜਿਸ ਨਾਲ ਭਾਰ ਵਧਦਾ ਹੈ ਅਤੇ ਸਿਹਤ ਵਿਗੜਦੀ ਹੈ।",
        ),
        why: t(
          "It shows how easy access near the school leads to daily eating and harm to health, the very link the ban would break.",
          "यह दिखाता है कि विद्यालय के पास आसानी से मिलने के कारण बच्चे इन्हें रोज़ खाते हैं और स्वास्थ्य को हानि होती है; प्रतिबंध इसी कड़ी को तोड़ेगा।",
          "ਇਹ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਸਕੂਲ ਨੇੜੇ ਆਸਾਨੀ ਨਾਲ ਮਿਲਣ ਕਾਰਨ ਬੱਚੇ ਇਨ੍ਹਾਂ ਨੂੰ ਰੋਜ਼ ਖਾਂਦੇ ਹਨ ਅਤੇ ਸਿਹਤ ਦਾ ਨੁਕਸਾਨ ਹੁੰਦਾ ਹੈ; ਪਾਬੰਦੀ ਇਸੇ ਕੜੀ ਨੂੰ ਤੋੜੇਗੀ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "A survey found that toppers rarely eat junk food, so the ban will make every student a topper.",
          "एक सर्वेक्षण में पाया गया कि अव्वल आने वाले विद्यार्थी ऐसी चीज़ें कम खाते हैं, अतः इस प्रतिबंध से हर विद्यार्थी अव्वल आने लगेगा।",
          "ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ ਪਤਾ ਲੱਗਾ ਕਿ ਅੱਵਲ ਆਉਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀ ਅਜਿਹੀਆਂ ਚੀਜ਼ਾਂ ਘੱਟ ਖਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਇਸ ਪਾਬੰਦੀ ਨਾਲ ਹਰ ਵਿਦਿਆਰਥੀ ਅੱਵਲ ਆਉਣ ਲੱਗੇਗਾ।",
        ),
        why: t(
          "Two things found together do not prove that one causes the other, and the claim that every student will top is absurd.",
          "दो बातों का साथ-साथ पाया जाना यह सिद्ध नहीं करता कि एक दूसरी का कारण है, और हर विद्यार्थी के अव्वल आने का दावा बेतुका है।",
          "ਦੋ ਗੱਲਾਂ ਦਾ ਇਕੱਠੇ ਮਿਲਣਾ ਇਹ ਸਾਬਤ ਨਹੀਂ ਕਰਦਾ ਕਿ ਇੱਕ ਦੂਜੀ ਦਾ ਕਾਰਨ ਹੈ, ਅਤੇ ਹਰ ਵਿਦਿਆਰਥੀ ਦੇ ਅੱਵਲ ਆਉਣ ਦਾ ਦਾਅਵਾ ਬੇਤੁਕਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Such snacks have been sold outside schools for many years.",
          "ऐसी चीज़ें वर्षों से विद्यालयों के बाहर बिकती आ रही हैं।",
          "ਅਜਿਹੀਆਂ ਚੀਜ਼ਾਂ ਸਾਲਾਂ ਤੋਂ ਸਕੂਲਾਂ ਦੇ ਬਾਹਰ ਵਿਕਦੀਆਂ ਆ ਰਹੀਆਂ ਹਨ।",
        ),
        why: t(
          "That something has gone on for years is no reason to continue it when it harms children.",
          "किसी काम का वर्षों से चलते आना उसे जारी रखने का कारण नहीं है, जब उससे बच्चों को हानि होती हो।",
          "ਕਿਸੇ ਕੰਮ ਦਾ ਸਾਲਾਂ ਤੋਂ ਚੱਲਦੇ ਆਉਣਾ ਉਸ ਨੂੰ ਜਾਰੀ ਰੱਖਣ ਦਾ ਕਾਰਨ ਨਹੀਂ, ਜਦੋਂ ਉਸ ਨਾਲ ਬੱਚਿਆਂ ਨੂੰ ਨੁਕਸਾਨ ਹੁੰਦਾ ਹੋਵੇ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Children who cannot buy these snacks near school will stop eating anything during the day.",
          "जो बच्चे विद्यालय के पास ये चीज़ें नहीं खरीद पाएँगे, वे दिन भर कुछ भी खाना छोड़ देंगे।",
          "ਜਿਹੜੇ ਬੱਚੇ ਸਕੂਲ ਨੇੜੇ ਇਹ ਚੀਜ਼ਾਂ ਨਹੀਂ ਖ਼ਰੀਦ ਸਕਣਗੇ, ਉਹ ਦਿਨ ਭਰ ਕੁਝ ਵੀ ਖਾਣਾ ਛੱਡ ਦੇਣਗੇ।",
        ),
        why: t(
          "It is an exaggerated claim with no basis; children can still eat food from home or the school meal.",
          "यह एक अतिशयोक्तिपूर्ण दावा है जिसका कोई आधार नहीं; बच्चे घर का खाना या विद्यालय का भोजन खा सकते हैं।",
          "ਇਹ ਇੱਕ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤਾ ਦਾਅਵਾ ਹੈ ਜਿਸ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ; ਬੱਚੇ ਘਰ ਦਾ ਖਾਣਾ ਜਾਂ ਸਕੂਲ ਦਾ ਖਾਣਾ ਖਾ ਸਕਦੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL002-GENERIC-MEDICINES",
    ql: "ARG-QL-002",
    difficulty: "MEDIUM",
    issue: t(
      "Should doctors in government hospitals be required to write only the generic names of medicines instead of brand names?",
      "क्या सरकारी अस्पतालों के चिकित्सकों के लिए दवाओं के कंपनी वाले नामों के स्थान पर केवल उनके मूल रासायनिक नाम लिखना अनिवार्य किया जाना चाहिए?",
      "ਕੀ ਸਰਕਾਰੀ ਹਸਪਤਾਲਾਂ ਦੇ ਡਾਕਟਰਾਂ ਲਈ ਦਵਾਈਆਂ ਦੇ ਕੰਪਨੀ ਵਾਲੇ ਨਾਵਾਂ ਦੀ ਥਾਂ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਦੇ ਮੂਲ ਰਸਾਇਣਕ ਨਾਮ ਲਿਖਣਾ ਲਾਜ਼ਮੀ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "NO",
        strong: false,
        text: t(
          "Doctors have always written brand names, and patients are used to them.",
          "चिकित्सक सदा से कंपनी वाले नाम लिखते आए हैं और मरीज़ उनके आदी हैं।",
          "ਡਾਕਟਰ ਹਮੇਸ਼ਾ ਤੋਂ ਕੰਪਨੀ ਵਾਲੇ ਨਾਮ ਲਿਖਦੇ ਆਏ ਹਨ ਅਤੇ ਮਰੀਜ਼ ਇਨ੍ਹਾਂ ਦੇ ਆਦੀ ਹਨ।",
        ),
        why: t(
          "Habit is not a reason to keep a practice that costs poor patients more.",
          "आदत किसी ऐसी प्रथा को बनाए रखने का कारण नहीं है जिससे गरीब मरीज़ों का खर्च बढ़ता हो।",
          "ਆਦਤ ਕਿਸੇ ਅਜਿਹੀ ਰੀਤ ਨੂੰ ਜਾਰੀ ਰੱਖਣ ਦਾ ਕਾਰਨ ਨਹੀਂ ਜਿਸ ਨਾਲ ਗ਼ਰੀਬ ਮਰੀਜ਼ਾਂ ਦਾ ਖ਼ਰਚ ਵਧਦਾ ਹੋਵੇ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "The same medicine sold under its generic name usually costs far less, so poor patients would save a lot.",
          "वही दवा अपने मूल नाम से प्रायः बहुत सस्ती मिलती है, इसलिए गरीब मरीज़ों का काफ़ी पैसा बचेगा।",
          "ਉਹੀ ਦਵਾਈ ਆਪਣੇ ਮੂਲ ਨਾਮ ਨਾਲ ਅਕਸਰ ਬਹੁਤ ਸਸਤੀ ਮਿਲਦੀ ਹੈ, ਇਸ ਲਈ ਗ਼ਰੀਬ ਮਰੀਜ਼ਾਂ ਦਾ ਕਾਫ਼ੀ ਪੈਸਾ ਬਚੇਗਾ।",
        ),
        why: t(
          "It explains how the rule helps: patients can buy a cheaper form of the same medicine, a real saving for the poor.",
          "यह बताता है कि नियम कैसे मदद करेगा: मरीज़ उसी दवा का सस्ता रूप खरीद सकेंगे, जो गरीबों के लिए वास्तविक बचत है।",
          "ਇਹ ਦੱਸਦਾ ਹੈ ਕਿ ਨਿਯਮ ਕਿਵੇਂ ਮਦਦ ਕਰੇਗਾ: ਮਰੀਜ਼ ਉਸੇ ਦਵਾਈ ਦਾ ਸਸਤਾ ਰੂਪ ਖ਼ਰੀਦ ਸਕਣਗੇ, ਜੋ ਗ਼ਰੀਬਾਂ ਲਈ ਅਸਲ ਬੱਚਤ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "The chemist rather than the doctor would then choose the brand, and patients may be sold poor-quality medicine.",
          "तब दवा किस कंपनी की हो, यह चिकित्सक के बजाय दवा-विक्रेता तय करेगा, और मरीज़ों को घटिया दवा बेची जा सकती है।",
          "ਫਿਰ ਦਵਾਈ ਕਿਸ ਕੰਪਨੀ ਦੀ ਹੋਵੇ, ਇਹ ਡਾਕਟਰ ਦੀ ਥਾਂ ਦਵਾਈ ਵੇਚਣ ਵਾਲਾ ਤੈਅ ਕਰੇਗਾ, ਅਤੇ ਮਰੀਜ਼ਾਂ ਨੂੰ ਘਟੀਆ ਦਵਾਈ ਵੇਚੀ ਜਾ ਸਕਦੀ ਹੈ।",
        ),
        why: t(
          "It shows a real way the rule could harm patients' health, by passing the choice to someone who may sell inferior medicine.",
          "यह बताता है कि यह नियम किस वास्तविक तरीके से मरीज़ों के स्वास्थ्य को हानि पहुँचा सकता है, क्योंकि चुनाव ऐसे व्यक्ति के हाथ में चला जाएगा जो घटिया दवा बेच सकता है।",
          "ਇਹ ਦੱਸਦਾ ਹੈ ਕਿ ਇਹ ਨਿਯਮ ਕਿਸ ਅਸਲ ਢੰਗ ਨਾਲ ਮਰੀਜ਼ਾਂ ਦੀ ਸਿਹਤ ਦਾ ਨੁਕਸਾਨ ਕਰ ਸਕਦਾ ਹੈ, ਕਿਉਂਕਿ ਚੋਣ ਅਜਿਹੇ ਵਿਅਕਤੀ ਦੇ ਹੱਥ ਚਲੀ ਜਾਵੇਗੀ ਜੋ ਘਟੀਆ ਦਵਾਈ ਵੇਚ ਸਕਦਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Patients will start trusting doctors more as soon as the new rule comes into force.",
          "नया नियम लागू होते ही मरीज़ चिकित्सकों पर अधिक भरोसा करने लगेंगे।",
          "ਨਵਾਂ ਨਿਯਮ ਲਾਗੂ ਹੁੰਦਿਆਂ ਹੀ ਮਰੀਜ਼ ਡਾਕਟਰਾਂ 'ਤੇ ਵੱਧ ਭਰੋਸਾ ਕਰਨ ਲੱਗਣਗੇ।",
        ),
        why: t(
          "It is a bare claim; it does not explain why writing generic names would make patients trust doctors more.",
          "यह केवल एक दावा है; यह नहीं बताता कि मूल नाम लिखने से मरीज़ों का भरोसा क्यों बढ़ेगा।",
          "ਇਹ ਸਿਰਫ਼ ਇੱਕ ਦਾਅਵਾ ਹੈ; ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਮੂਲ ਨਾਮ ਲਿਖਣ ਨਾਲ ਮਰੀਜ਼ਾਂ ਦਾ ਭਰੋਸਾ ਕਿਉਂ ਵਧੇਗਾ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL002-ODD-EVEN-CARS",
    ql: "ARG-QL-002",
    difficulty: "MEDIUM",
    issue: t(
      "Should the odd-even rule for private cars be enforced in big cities on days of severe air pollution?",
      "क्या बड़े शहरों में गंभीर वायु प्रदूषण वाले दिनों में निजी कारों के लिए सम-विषम नियम लागू किया जाना चाहिए?",
      "ਕੀ ਵੱਡੇ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਗੰਭੀਰ ਹਵਾ ਪ੍ਰਦੂਸ਼ਣ ਵਾਲੇ ਦਿਨਾਂ ਵਿੱਚ ਨਿੱਜੀ ਕਾਰਾਂ ਲਈ ਜਿਸਤ-ਟਾਂਕ ਨਿਯਮ ਲਾਗੂ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "With about half the private cars off the road, vehicle smoke falls on the very days when the air is most harmful.",
          "लगभग आधी निजी कारें सड़क से हटने पर उन्हीं दिनों वाहनों का धुआँ घटेगा जब हवा सबसे अधिक हानिकारक होती है।",
          "ਲਗਭਗ ਅੱਧੀਆਂ ਨਿੱਜੀ ਕਾਰਾਂ ਸੜਕ ਤੋਂ ਹਟਣ ਨਾਲ ਉਨ੍ਹਾਂ ਹੀ ਦਿਨਾਂ ਵਿੱਚ ਵਾਹਨਾਂ ਦਾ ਧੂੰਆਂ ਘਟੇਗਾ ਜਦੋਂ ਹਵਾ ਸਭ ਤੋਂ ਵੱਧ ਨੁਕਸਾਨਦੇਹ ਹੁੰਦੀ ਹੈ।",
        ),
        why: t(
          "It gives a clear mechanism, fewer cars and so less smoke, at the time when the harm to health is greatest.",
          "यह स्पष्ट कड़ी बताता है, कम कारें और इसलिए कम धुआँ, ठीक उस समय जब स्वास्थ्य को सबसे अधिक हानि होती है।",
          "ਇਹ ਸਾਫ਼ ਕੜੀ ਦੱਸਦਾ ਹੈ, ਘੱਟ ਕਾਰਾਂ ਅਤੇ ਇਸ ਲਈ ਘੱਟ ਧੂੰਆਂ, ਠੀਕ ਉਸ ਸਮੇਂ ਜਦੋਂ ਸਿਹਤ ਦਾ ਸਭ ਤੋਂ ਵੱਧ ਨੁਕਸਾਨ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "The air in one city became cleaner on a day the rule was in force, which proves that the rule alone cleans the air.",
          "एक शहर में नियम लागू होने वाले दिन हवा साफ़ हुई, जो सिद्ध करता है कि केवल यही नियम हवा को साफ़ कर देता है।",
          "ਇੱਕ ਸ਼ਹਿਰ ਵਿੱਚ ਨਿਯਮ ਲਾਗੂ ਹੋਣ ਵਾਲੇ ਦਿਨ ਹਵਾ ਸਾਫ਼ ਹੋਈ, ਜੋ ਸਾਬਤ ਕਰਦਾ ਹੈ ਕਿ ਸਿਰਫ਼ ਇਹੀ ਨਿਯਮ ਹਵਾ ਨੂੰ ਸਾਫ਼ ਕਰ ਦਿੰਦਾ ਹੈ।",
        ),
        why: t(
          "One day's change may be due to wind or rain; a single coincidence does not prove that the rule alone caused it.",
          "एक दिन का बदलाव हवा या वर्षा के कारण भी हो सकता है; एक संयोग से यह सिद्ध नहीं होता कि केवल नियम ही इसका कारण था।",
          "ਇੱਕ ਦਿਨ ਦਾ ਬਦਲਾਅ ਹਵਾ ਜਾਂ ਮੀਂਹ ਕਾਰਨ ਵੀ ਹੋ ਸਕਦਾ ਹੈ; ਇੱਕ ਇਤਫ਼ਾਕ ਨਾਲ ਇਹ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ਸਿਰਫ਼ ਨਿਯਮ ਹੀ ਇਸ ਦਾ ਕਾਰਨ ਸੀ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "People always dislike any rule that restricts the use of their own cars.",
          "लोग अपनी कारों पर रोक लगाने वाले किसी भी नियम को सदा नापसंद करते हैं।",
          "ਲੋਕ ਆਪਣੀਆਂ ਕਾਰਾਂ 'ਤੇ ਰੋਕ ਲਾਉਣ ਵਾਲੇ ਕਿਸੇ ਵੀ ਨਿਯਮ ਨੂੰ ਹਮੇਸ਼ਾ ਨਾਪਸੰਦ ਕਰਦੇ ਹਨ।",
        ),
        why: t(
          "Whether people like a rule is not a reason against it; public health matters more than this dislike.",
          "लोगों को नियम पसंद है या नहीं, यह उसके विरुद्ध कोई तर्क नहीं; जन-स्वास्थ्य इस नापसंदगी से अधिक महत्वपूर्ण है।",
          "ਲੋਕਾਂ ਨੂੰ ਨਿਯਮ ਪਸੰਦ ਹੈ ਜਾਂ ਨਹੀਂ, ਇਹ ਉਸ ਦੇ ਵਿਰੁੱਧ ਕੋਈ ਦਲੀਲ ਨਹੀਂ; ਲੋਕਾਂ ਦੀ ਸਿਹਤ ਇਸ ਨਾਪਸੰਦਗੀ ਨਾਲੋਂ ਵੱਧ ਅਹਿਮ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Buses and metro trains in these cities are already crowded and cannot carry the extra passengers on those days.",
          "इन शहरों में बसें और मेट्रो रेलगाड़ियाँ पहले से ही भरी रहती हैं और उन दिनों अतिरिक्त यात्रियों को नहीं ले जा सकतीं।",
          "ਇਨ੍ਹਾਂ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਬੱਸਾਂ ਅਤੇ ਮੈਟਰੋ ਰੇਲਾਂ ਪਹਿਲਾਂ ਹੀ ਭਰੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ ਅਤੇ ਉਨ੍ਹਾਂ ਦਿਨਾਂ ਵਿੱਚ ਵਾਧੂ ਯਾਤਰੀਆਂ ਨੂੰ ਨਹੀਂ ਲਿਜਾ ਸਕਦੀਆਂ।",
        ),
        why: t(
          "It shows a real consequence: people kept off the road would have no proper way to reach work or hospitals.",
          "यह एक वास्तविक परिणाम बताता है: सड़क से हटाए गए लोगों के पास काम या अस्पताल पहुँचने का कोई उचित साधन नहीं होगा।",
          "ਇਹ ਇੱਕ ਅਸਲ ਨਤੀਜਾ ਦੱਸਦਾ ਹੈ: ਸੜਕ ਤੋਂ ਹਟਾਏ ਗਏ ਲੋਕਾਂ ਕੋਲ ਕੰਮ ਜਾਂ ਹਸਪਤਾਲ ਪਹੁੰਚਣ ਦਾ ਕੋਈ ਠੀਕ ਸਾਧਨ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL002-WAGES-TO-ACCOUNTS",
    ql: "ARG-QL-002",
    difficulty: "MEDIUM",
    issue: t(
      "Should wages under rural employment schemes be paid directly into workers' bank accounts instead of in cash?",
      "क्या ग्रामीण रोज़गार योजनाओं की मज़दूरी नकद देने के बजाय सीधे श्रमिकों के बैंक खातों में जमा की जानी चाहिए?",
      "ਕੀ ਪੇਂਡੂ ਰੁਜ਼ਗਾਰ ਯੋਜਨਾਵਾਂ ਦੀ ਮਜ਼ਦੂਰੀ ਨਕਦ ਦੇਣ ਦੀ ਥਾਂ ਸਿੱਧੀ ਮਜ਼ਦੂਰਾਂ ਦੇ ਬੈਂਕ ਖਾਤਿਆਂ ਵਿੱਚ ਪਾਈ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Direct payment leaves middlemen no chance to keep a part of the wages before they reach the workers.",
          "सीधे भुगतान से बिचौलियों को मज़दूरी का कोई हिस्सा श्रमिकों तक पहुँचने से पहले रख लेने का अवसर नहीं मिलेगा।",
          "ਸਿੱਧੀ ਅਦਾਇਗੀ ਨਾਲ ਵਿਚੋਲਿਆਂ ਨੂੰ ਮਜ਼ਦੂਰੀ ਦਾ ਕੋਈ ਹਿੱਸਾ ਮਜ਼ਦੂਰਾਂ ਤੱਕ ਪਹੁੰਚਣ ਤੋਂ ਪਹਿਲਾਂ ਰੱਖ ਲੈਣ ਦਾ ਮੌਕਾ ਨਹੀਂ ਮਿਲੇਗਾ।",
        ),
        why: t(
          "It shows how the change works: with no cash passing through other hands, the full wage reaches the worker.",
          "यह बताता है कि बदलाव कैसे काम करता है: नकदी दूसरे हाथों से न गुज़रने पर पूरी मज़दूरी श्रमिक तक पहुँचती है।",
          "ਇਹ ਦੱਸਦਾ ਹੈ ਕਿ ਬਦਲਾਅ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ: ਨਕਦੀ ਦੂਜੇ ਹੱਥਾਂ ਵਿੱਚੋਂ ਨਾ ਲੰਘਣ ਕਰਕੇ ਪੂਰੀ ਮਜ਼ਦੂਰੀ ਮਜ਼ਦੂਰ ਤੱਕ ਪਹੁੰਚਦੀ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Workers will waste all their money once it is lying in a bank account.",
          "खाते में पैसा पड़ा रहने पर श्रमिक अपना सारा पैसा उड़ा देंगे।",
          "ਖਾਤੇ ਵਿੱਚ ਪੈਸਾ ਪਿਆ ਹੋਣ 'ਤੇ ਮਜ਼ਦੂਰ ਆਪਣਾ ਸਾਰਾ ਪੈਸਾ ਉਡਾ ਦੇਣਗੇ।",
        ),
        why: t(
          "It is a baseless assumption about workers; there is no reason why money in a bank would be wasted more than cash.",
          "यह श्रमिकों के बारे में एक निराधार धारणा है; ऐसा कोई कारण नहीं कि बैंक का पैसा नकदी से अधिक बर्बाद होगा।",
          "ਇਹ ਮਜ਼ਦੂਰਾਂ ਬਾਰੇ ਇੱਕ ਬੇਬੁਨਿਆਦ ਧਾਰਨਾ ਹੈ; ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਕਿ ਬੈਂਕ ਵਾਲਾ ਪੈਸਾ ਨਕਦੀ ਨਾਲੋਂ ਵੱਧ ਬਰਬਾਦ ਹੋਵੇਗਾ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "The bank record of each payment makes it easy to check whether every worker was paid in full and on time.",
          "हर भुगतान का बैंक में दर्ज ब्योरा यह जाँचना आसान बनाता है कि प्रत्येक श्रमिक को पूरी मज़दूरी समय पर मिली या नहीं।",
          "ਹਰ ਅਦਾਇਗੀ ਦਾ ਬੈਂਕ ਵਿੱਚ ਦਰਜ ਵੇਰਵਾ ਇਹ ਜਾਂਚਣਾ ਆਸਾਨ ਬਣਾਉਂਦਾ ਹੈ ਕਿ ਹਰ ਮਜ਼ਦੂਰ ਨੂੰ ਪੂਰੀ ਮਜ਼ਦੂਰੀ ਸਮੇਂ ਸਿਰ ਮਿਲੀ ਜਾਂ ਨਹੀਂ।",
        ),
        why: t(
          "A clear record that lets payments be checked is an important gain in a public scheme.",
          "भुगतानों की जाँच संभव बनाने वाला स्पष्ट ब्योरा किसी सरकारी योजना में एक महत्वपूर्ण लाभ है।",
          "ਅਦਾਇਗੀਆਂ ਦੀ ਜਾਂਚ ਸੰਭਵ ਬਣਾਉਣ ਵਾਲਾ ਸਾਫ਼ ਵੇਰਵਾ ਕਿਸੇ ਸਰਕਾਰੀ ਯੋਜਨਾ ਵਿੱਚ ਇੱਕ ਅਹਿਮ ਲਾਭ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Many villages have no bank branch nearby, so workers may lose a day's wage just travelling to withdraw money.",
          "कई गाँवों के पास कोई बैंक शाखा नहीं है, इसलिए श्रमिकों को पैसे निकालने जाने में ही एक दिन की मज़दूरी गँवानी पड़ सकती है।",
          "ਕਈ ਪਿੰਡਾਂ ਨੇੜੇ ਕੋਈ ਬੈਂਕ ਸ਼ਾਖਾ ਨਹੀਂ, ਇਸ ਲਈ ਮਜ਼ਦੂਰਾਂ ਨੂੰ ਪੈਸੇ ਕਢਵਾਉਣ ਜਾਣ ਵਿੱਚ ਹੀ ਇੱਕ ਦਿਨ ਦੀ ਮਜ਼ਦੂਰੀ ਗੁਆਉਣੀ ਪੈ ਸਕਦੀ ਹੈ।",
        ),
        why: t(
          "It shows a real cost that the change would put on poor workers in villages without banks.",
          "यह एक वास्तविक नुकसान बताता है जो यह बदलाव बिना बैंक वाले गाँवों के गरीब श्रमिकों पर डालेगा।",
          "ਇਹ ਇੱਕ ਅਸਲ ਨੁਕਸਾਨ ਦੱਸਦਾ ਹੈ ਜੋ ਇਹ ਬਦਲਾਅ ਬਿਨਾਂ ਬੈਂਕ ਵਾਲੇ ਪਿੰਡਾਂ ਦੇ ਗ਼ਰੀਬ ਮਜ਼ਦੂਰਾਂ 'ਤੇ ਪਾਵੇਗਾ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL002-TEACHER-PAY-RESULTS",
    ql: "ARG-QL-002",
    difficulty: "HARD",
    issue: t(
      "Should the yearly pay increase of government school teachers be linked to their students' examination results?",
      "क्या सरकारी विद्यालयों के शिक्षकों की वार्षिक वेतन-वृद्धि को उनके विद्यार्थियों के परीक्षा परिणामों से जोड़ा जाना चाहिए?",
      "ਕੀ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਦੇ ਅਧਿਆਪਕਾਂ ਦੇ ਸਾਲਾਨਾ ਤਨਖ਼ਾਹ ਵਾਧੇ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਪ੍ਰੀਖਿਆ ਨਤੀਜਿਆਂ ਨਾਲ ਜੋੜਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "Schools that pay their teachers more have better results, so linking pay to results will raise results everywhere.",
          "जिन विद्यालयों में शिक्षकों को अधिक वेतन मिलता है उनके परिणाम बेहतर होते हैं, इसलिए वेतन को परिणाम से जोड़ने पर हर जगह परिणाम सुधर जाएँगे।",
          "ਜਿਨ੍ਹਾਂ ਸਕੂਲਾਂ ਵਿੱਚ ਅਧਿਆਪਕਾਂ ਨੂੰ ਵੱਧ ਤਨਖ਼ਾਹ ਮਿਲਦੀ ਹੈ ਉਨ੍ਹਾਂ ਦੇ ਨਤੀਜੇ ਬਿਹਤਰ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਤਨਖ਼ਾਹ ਨੂੰ ਨਤੀਜਿਆਂ ਨਾਲ ਜੋੜਨ 'ਤੇ ਹਰ ਥਾਂ ਨਤੀਜੇ ਸੁਧਰ ਜਾਣਗੇ।",
        ),
        why: t(
          "Higher pay and better results going together do not show that one causes the other; such schools may also have better facilities and students.",
          "अधिक वेतन और बेहतर परिणाम का साथ होना यह नहीं दिखाता कि एक दूसरे का कारण है; ऐसे विद्यालयों में सुविधाएँ और विद्यार्थी भी बेहतर हो सकते हैं।",
          "ਵੱਧ ਤਨਖ਼ਾਹ ਅਤੇ ਬਿਹਤਰ ਨਤੀਜਿਆਂ ਦਾ ਇਕੱਠੇ ਹੋਣਾ ਇਹ ਨਹੀਂ ਦਿਖਾਉਂਦਾ ਕਿ ਇੱਕ ਦੂਜੇ ਦਾ ਕਾਰਨ ਹੈ; ਅਜਿਹੇ ਸਕੂਲਾਂ ਵਿੱਚ ਸਹੂਲਤਾਂ ਅਤੇ ਵਿਦਿਆਰਥੀ ਵੀ ਬਿਹਤਰ ਹੋ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Teachers would have a direct reason to finish the syllabus on time and give extra help to weak students.",
          "शिक्षकों के पास पाठ्यक्रम समय पर पूरा करने और कमज़ोर विद्यार्थियों की अतिरिक्त सहायता करने का सीधा कारण होगा।",
          "ਅਧਿਆਪਕਾਂ ਕੋਲ ਪਾਠਕ੍ਰਮ ਸਮੇਂ ਸਿਰ ਪੂਰਾ ਕਰਨ ਅਤੇ ਕਮਜ਼ੋਰ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਵਾਧੂ ਮਦਦ ਕਰਨ ਦਾ ਸਿੱਧਾ ਕਾਰਨ ਹੋਵੇਗਾ।",
        ),
        why: t(
          "It explains how the link would work: a reward tied to results gives teachers a clear reason to put in more effort.",
          "यह बताता है कि यह जुड़ाव कैसे काम करेगा: परिणाम से जुड़ा लाभ शिक्षकों को अधिक मेहनत करने का स्पष्ट कारण देता है।",
          "ਇਹ ਦੱਸਦਾ ਹੈ ਕਿ ਇਹ ਜੋੜ ਕਿਵੇਂ ਕੰਮ ਕਰੇਗਾ: ਨਤੀਜਿਆਂ ਨਾਲ ਜੁੜਿਆ ਲਾਭ ਅਧਿਆਪਕਾਂ ਨੂੰ ਵੱਧ ਮਿਹਨਤ ਕਰਨ ਦਾ ਸਾਫ਼ ਕਾਰਨ ਦਿੰਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Results also depend on students' home conditions and attendance, which a teacher cannot control.",
          "परिणाम विद्यार्थियों की घरेलू परिस्थितियों और उपस्थिति पर भी निर्भर करते हैं, जिन पर शिक्षक का कोई नियंत्रण नहीं होता।",
          "ਨਤੀਜੇ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਘਰੇਲੂ ਹਾਲਾਤ ਅਤੇ ਹਾਜ਼ਰੀ 'ਤੇ ਵੀ ਨਿਰਭਰ ਕਰਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ 'ਤੇ ਅਧਿਆਪਕ ਦਾ ਕੋਈ ਵੱਸ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
        why: t(
          "It shows the link would be unfair: teachers in poor areas could lose pay for things they cannot change.",
          "यह दिखाता है कि यह व्यवस्था अनुचित होगी: गरीब क्षेत्रों के शिक्षक उन बातों के लिए वेतन खो सकते हैं जिन्हें वे बदल नहीं सकते।",
          "ਇਹ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਇਹ ਪ੍ਰਬੰਧ ਨਾਇਨਸਾਫ਼ੀ ਵਾਲਾ ਹੋਵੇਗਾ: ਗ਼ਰੀਬ ਇਲਾਕਿਆਂ ਦੇ ਅਧਿਆਪਕ ਉਨ੍ਹਾਂ ਗੱਲਾਂ ਲਈ ਤਨਖ਼ਾਹ ਗੁਆ ਸਕਦੇ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਉਹ ਬਦਲ ਨਹੀਂ ਸਕਦੇ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Every good teacher will resign the day this rule is announced.",
          "यह नियम घोषित होते ही हर अच्छा शिक्षक नौकरी छोड़ देगा।",
          "ਇਹ ਨਿਯਮ ਐਲਾਨੇ ਜਾਂਦਿਆਂ ਹੀ ਹਰ ਚੰਗਾ ਅਧਿਆਪਕ ਨੌਕਰੀ ਛੱਡ ਦੇਵੇਗਾ।",
        ),
        why: t(
          "It is an exaggerated prediction with no evidence behind it.",
          "यह बिना किसी प्रमाण के की गई अतिशयोक्तिपूर्ण भविष्यवाणी है।",
          "ਇਹ ਬਿਨਾਂ ਕਿਸੇ ਸਬੂਤ ਦੇ ਕੀਤੀ ਗਈ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਭਵਿੱਖਬਾਣੀ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL002-TRAFFIC-FINES",
    ql: "ARG-QL-002",
    difficulty: "HARD",
    issue: t(
      "Should fines for traffic offences be raised steeply?",
      "क्या यातायात नियम तोड़ने पर लगने वाले जुर्माने में भारी वृद्धि की जानी चाहिए?",
      "ਕੀ ਆਵਾਜਾਈ ਨਿਯਮ ਤੋੜਨ 'ਤੇ ਲੱਗਣ ਵਾਲੇ ਜੁਰਮਾਨੇ ਵਿੱਚ ਭਾਰੀ ਵਾਧਾ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "NO",
        strong: false,
        text: t(
          "Heavy fines will make people hate the traffic police.",
          "भारी जुर्माने से लोग यातायात पुलिस से घृणा करने लगेंगे।",
          "ਭਾਰੀ ਜੁਰਮਾਨਿਆਂ ਨਾਲ ਲੋਕ ਆਵਾਜਾਈ ਪੁਲਿਸ ਨਾਲ ਨਫ਼ਰਤ ਕਰਨ ਲੱਗਣਗੇ।",
        ),
        why: t(
          "It is an emotional claim; how people feel about the police is no reason to keep unsafe driving cheap.",
          "यह एक भावनात्मक दावा है; पुलिस के प्रति लोगों की भावना लापरवाही से वाहन चलाने को सस्ता बनाए रखने का कारण नहीं है।",
          "ਇਹ ਇੱਕ ਭਾਵਨਾਤਮਕ ਦਾਅਵਾ ਹੈ; ਪੁਲਿਸ ਪ੍ਰਤੀ ਲੋਕਾਂ ਦੀ ਭਾਵਨਾ ਲਾਪਰਵਾਹੀ ਨਾਲ ਵਾਹਨ ਚਲਾਉਣ ਨੂੰ ਸਸਤਾ ਰੱਖਣ ਦਾ ਕਾਰਨ ਨਹੀਂ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "A heavy fine makes breaking a rule costly, so fewer people will risk riding without a helmet or jumping a signal.",
          "भारी जुर्माना नियम तोड़ना महँगा बना देता है, इसलिए कम लोग बिना हेलमेट चलने या लाल बत्ती पार करने का जोखिम लेंगे।",
          "ਭਾਰੀ ਜੁਰਮਾਨਾ ਨਿਯਮ ਤੋੜਨਾ ਮਹਿੰਗਾ ਬਣਾ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਘੱਟ ਲੋਕ ਬਿਨਾਂ ਹੈਲਮੇਟ ਚੱਲਣ ਜਾਂ ਲਾਲ ਬੱਤੀ ਟੱਪਣ ਦਾ ਖ਼ਤਰਾ ਲੈਣਗੇ।",
        ),
        why: t(
          "It gives a clear mechanism: a higher cost of breaking rules discourages the unsafe acts that cause accidents.",
          "यह स्पष्ट कड़ी बताता है: नियम तोड़ने की अधिक कीमत उन असुरक्षित कामों को रोकती है जिनसे दुर्घटनाएँ होती हैं।",
          "ਇਹ ਸਾਫ਼ ਕੜੀ ਦੱਸਦਾ ਹੈ: ਨਿਯਮ ਤੋੜਨ ਦੀ ਵੱਧ ਕੀਮਤ ਉਨ੍ਹਾਂ ਅਸੁਰੱਖਿਅਤ ਕੰਮਾਂ ਨੂੰ ਰੋਕਦੀ ਹੈ ਜਿਨ੍ਹਾਂ ਨਾਲ ਹਾਦਸੇ ਹੁੰਦੇ ਹਨ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Road deaths fell in one state in the year its fines were raised, which proves that fines alone prevent accidents.",
          "एक राज्य में जिस वर्ष जुर्माना बढ़ाया गया उस वर्ष सड़क दुर्घटनाओं में मौतें घटीं, जो सिद्ध करता है कि केवल जुर्माना ही दुर्घटनाएँ रोकता है।",
          "ਇੱਕ ਰਾਜ ਵਿੱਚ ਜਿਸ ਸਾਲ ਜੁਰਮਾਨਾ ਵਧਾਇਆ ਗਿਆ ਉਸ ਸਾਲ ਸੜਕ ਹਾਦਸਿਆਂ ਵਿੱਚ ਮੌਤਾਂ ਘਟੀਆਂ, ਜੋ ਸਾਬਤ ਕਰਦਾ ਹੈ ਕਿ ਸਿਰਫ਼ ਜੁਰਮਾਨਾ ਹੀ ਹਾਦਸੇ ਰੋਕਦਾ ਹੈ।",
        ),
        why: t(
          "The fall may have other causes, such as better roads; one case in one year cannot prove that fines alone did it.",
          "इस कमी के दूसरे कारण भी हो सकते हैं, जैसे बेहतर सड़कें; एक वर्ष का एक उदाहरण यह सिद्ध नहीं करता कि यह केवल जुर्माने से हुआ।",
          "ਇਸ ਕਮੀ ਦੇ ਹੋਰ ਕਾਰਨ ਵੀ ਹੋ ਸਕਦੇ ਹਨ, ਜਿਵੇਂ ਬਿਹਤਰ ਸੜਕਾਂ; ਇੱਕ ਸਾਲ ਦੀ ਇੱਕ ਮਿਸਾਲ ਇਹ ਸਾਬਤ ਨਹੀਂ ਕਰਦੀ ਕਿ ਇਹ ਸਿਰਫ਼ ਜੁਰਮਾਨੇ ਕਾਰਨ ਹੋਇਆ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "People who drive carefully will also have to pay these heavy fines.",
          "सावधानी से वाहन चलाने वालों को भी ये भारी जुर्माने भरने पड़ेंगे।",
          "ਧਿਆਨ ਨਾਲ ਵਾਹਨ ਚਲਾਉਣ ਵਾਲਿਆਂ ਨੂੰ ਵੀ ਇਹ ਭਾਰੀ ਜੁਰਮਾਨੇ ਭਰਨੇ ਪੈਣਗੇ।",
        ),
        why: t(
          "It is a false assumption; fines are charged only from those who break the rules, not from careful drivers.",
          "यह एक गलत धारणा है; जुर्माना केवल नियम तोड़ने वालों से लिया जाता है, सावधानी से चलाने वालों से नहीं।",
          "ਇਹ ਇੱਕ ਗ਼ਲਤ ਧਾਰਨਾ ਹੈ; ਜੁਰਮਾਨਾ ਸਿਰਫ਼ ਨਿਯਮ ਤੋੜਨ ਵਾਲਿਆਂ ਤੋਂ ਲਿਆ ਜਾਂਦਾ ਹੈ, ਧਿਆਨ ਨਾਲ ਚਲਾਉਣ ਵਾਲਿਆਂ ਤੋਂ ਨਹੀਂ।",
        ),
      },
    ],
  },
  /* ------------------------------------------------------------ */
  /* ARG-QL-003: feasibility and implementation                    */
  /* ------------------------------------------------------------ */
  {
    id: "ARG2-QL003-STATION-WATER",
    ql: "ARG-QL-003",
    difficulty: "EASY",
    issue: t(
      "Should free purified drinking water be provided at every railway station?",
      "क्या प्रत्येक रेलवे स्टेशन पर निःशुल्क शुद्ध पेयजल उपलब्ध कराया जाना चाहिए?",
      "ਕੀ ਹਰ ਰੇਲਵੇ ਸਟੇਸ਼ਨ 'ਤੇ ਮੁਫ਼ਤ ਸਾਫ਼ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਮੁਹੱਈਆ ਕਰਵਾਇਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Poor passengers on long journeys cannot keep buying bottled water and often end up drinking unsafe water.",
          "लंबी यात्रा करने वाले गरीब यात्री बार-बार बोतलबंद पानी नहीं खरीद सकते और प्रायः असुरक्षित पानी पी लेते हैं।",
          "ਲੰਮਾ ਸਫ਼ਰ ਕਰਨ ਵਾਲੇ ਗ਼ਰੀਬ ਯਾਤਰੀ ਵਾਰ-ਵਾਰ ਬੋਤਲਬੰਦ ਪਾਣੀ ਨਹੀਂ ਖ਼ਰੀਦ ਸਕਦੇ ਅਤੇ ਅਕਸਰ ਅਸੁਰੱਖਿਅਤ ਪਾਣੀ ਪੀ ਲੈਂਦੇ ਹਨ।",
        ),
        why: t(
          "Safe water for poor travellers is a basic health need that the proposal directly meets.",
          "गरीब यात्रियों के लिए सुरक्षित पानी स्वास्थ्य की एक बुनियादी आवश्यकता है, जिसे यह प्रस्ताव सीधे पूरा करता है।",
          "ਗ਼ਰੀਬ ਯਾਤਰੀਆਂ ਲਈ ਸੁਰੱਖਿਅਤ ਪਾਣੀ ਸਿਹਤ ਦੀ ਇੱਕ ਬੁਨਿਆਦੀ ਲੋੜ ਹੈ, ਜਿਸ ਨੂੰ ਇਹ ਪ੍ਰਸਤਾਵ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਪੂਰਾ ਕਰਦਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Free water would make the railways the most popular department of the government.",
          "मुफ़्त पानी से रेलवे सरकार का सबसे लोकप्रिय विभाग बन जाएगा।",
          "ਮੁਫ਼ਤ ਪਾਣੀ ਨਾਲ ਰੇਲਵੇ ਸਰਕਾਰ ਦਾ ਸਭ ਤੋਂ ਹਰਮਨਪਿਆਰਾ ਮਹਿਕਮਾ ਬਣ ਜਾਵੇਗਾ।",
        ),
        why: t(
          "The popularity of a department is not a reason for a public service; the argument names no benefit to passengers.",
          "किसी विभाग की लोकप्रियता किसी जन-सुविधा का कारण नहीं हो सकती; यह तर्क यात्रियों का कोई लाभ नहीं बताता।",
          "ਕਿਸੇ ਮਹਿਕਮੇ ਦੀ ਹਰਮਨਪਿਆਰਤਾ ਕਿਸੇ ਜਨਤਕ ਸਹੂਲਤ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹੋ ਸਕਦੀ; ਇਹ ਦਲੀਲ ਯਾਤਰੀਆਂ ਦਾ ਕੋਈ ਲਾਭ ਨਹੀਂ ਦੱਸਦੀ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Some passengers may fill a few extra bottles to take home.",
          "कुछ यात्री घर ले जाने के लिए कुछ अतिरिक्त बोतलें भर सकते हैं।",
          "ਕੁਝ ਯਾਤਰੀ ਘਰ ਲਿਜਾਣ ਲਈ ਕੁਝ ਵਾਧੂ ਬੋਤਲਾਂ ਭਰ ਸਕਦੇ ਹਨ।",
        ),
        why: t(
          "A few extra bottles is a trivial loss and no reason to deny safe water to all passengers.",
          "कुछ अतिरिक्त बोतलें एक मामूली नुकसान है और सभी यात्रियों को सुरक्षित पानी न देने का कारण नहीं बनता।",
          "ਕੁਝ ਵਾਧੂ ਬੋਤਲਾਂ ਇੱਕ ਮਾਮੂਲੀ ਨੁਕਸਾਨ ਹੈ ਅਤੇ ਸਾਰੇ ਯਾਤਰੀਆਂ ਨੂੰ ਸੁਰੱਖਿਅਤ ਪਾਣੀ ਨਾ ਦੇਣ ਦਾ ਕਾਰਨ ਨਹੀਂ ਬਣਦਾ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "At some small stations it may be difficult to keep the water-purifying machines running.",
          "कुछ छोटे स्टेशनों पर पानी साफ़ करने वाली मशीनों को चालू रखना कठिन हो सकता है।",
          "ਕੁਝ ਛੋਟੇ ਸਟੇਸ਼ਨਾਂ 'ਤੇ ਪਾਣੀ ਸਾਫ਼ ਕਰਨ ਵਾਲੀਆਂ ਮਸ਼ੀਨਾਂ ਨੂੰ ਚਾਲੂ ਰੱਖਣਾ ਔਖਾ ਹੋ ਸਕਦਾ ਹੈ।",
        ),
        why: t(
          "A difficulty at a few stations can be handled with better upkeep; it is no reason to deny safe water to all passengers.",
          "कुछ स्टेशनों की कठिनाई बेहतर देखभाल से दूर की जा सकती है; यह सभी यात्रियों को साफ़ पानी न देने का कारण नहीं है।",
          "ਕੁਝ ਸਟੇਸ਼ਨਾਂ ਦੀ ਔਖ ਬਿਹਤਰ ਦੇਖਭਾਲ ਨਾਲ ਦੂਰ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ; ਇਹ ਸਾਰੇ ਮੁਸਾਫ਼ਰਾਂ ਨੂੰ ਸਾਫ਼ ਪਾਣੀ ਨਾ ਦੇਣ ਦਾ ਕਾਰਨ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL003-INTERNET-ONLY-APPLICATIONS",
    ql: "ARG-QL-003",
    difficulty: "EASY",
    issue: t(
      "Should paper applications in government offices be stopped, so that all applications are made only on the internet?",
      "क्या सरकारी कार्यालयों में कागज़ी आवेदन बंद करके सभी आवेदन केवल इंटरनेट के माध्यम से लिए जाने चाहिए?",
      "ਕੀ ਸਰਕਾਰੀ ਦਫ਼ਤਰਾਂ ਵਿੱਚ ਕਾਗ਼ਜ਼ੀ ਅਰਜ਼ੀਆਂ ਬੰਦ ਕਰਕੇ ਸਾਰੀਆਂ ਅਰਜ਼ੀਆਂ ਸਿਰਫ਼ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਲਈਆਂ ਜਾਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "Paper applications look old-fashioned in today's modern world.",
          "आज के आधुनिक युग में कागज़ी आवेदन पुराने ज़माने के लगते हैं।",
          "ਅੱਜ ਦੇ ਆਧੁਨਿਕ ਯੁੱਗ ਵਿੱਚ ਕਾਗ਼ਜ਼ੀ ਅਰਜ਼ੀਆਂ ਪੁਰਾਣੇ ਜ਼ਮਾਨੇ ਦੀਆਂ ਲੱਗਦੀਆਂ ਹਨ।",
        ),
        why: t(
          "How something looks is not a reason to change a public service; no real gain is named.",
          "कोई चीज़ कैसी लगती है, यह किसी जन-सेवा को बदलने का कारण नहीं; कोई वास्तविक लाभ नहीं बताया गया।",
          "ਕੋਈ ਚੀਜ਼ ਕਿਹੋ ਜਿਹੀ ਲੱਗਦੀ ਹੈ, ਇਹ ਕਿਸੇ ਜਨਤਕ ਸੇਵਾ ਨੂੰ ਬਦਲਣ ਦਾ ਕਾਰਨ ਨਹੀਂ; ਕੋਈ ਅਸਲ ਲਾਭ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "People would save the time and bus fare of repeated visits to offices just to submit or follow up an application.",
          "लोगों का केवल आवेदन जमा करने या उसकी स्थिति जानने के लिए कार्यालयों के बार-बार चक्कर लगाने का समय और किराया बचेगा।",
          "ਲੋਕਾਂ ਦਾ ਸਿਰਫ਼ ਅਰਜ਼ੀ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਜਾਂ ਉਸ ਦੀ ਸਥਿਤੀ ਜਾਣਨ ਲਈ ਦਫ਼ਤਰਾਂ ਦੇ ਵਾਰ-ਵਾਰ ਚੱਕਰ ਲਾਉਣ ਦਾ ਸਮਾਂ ਅਤੇ ਕਿਰਾਇਆ ਬਚੇਗਾ।",
        ),
        why: t(
          "Saving citizens' time and money is a real benefit that follows directly from applying on the internet.",
          "नागरिकों का समय और पैसा बचना एक वास्तविक लाभ है, जो इंटरनेट से आवेदन करने से सीधे मिलता है।",
          "ਨਾਗਰਿਕਾਂ ਦਾ ਸਮਾਂ ਅਤੇ ਪੈਸਾ ਬਚਣਾ ਇੱਕ ਅਸਲ ਲਾਭ ਹੈ, ਜੋ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਅਰਜ਼ੀ ਦੇਣ ਨਾਲ ਸਿੱਧਾ ਮਿਲਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Many elderly and rural people have no smartphone or internet and would be shut out of government services.",
          "बहुत से बुज़ुर्गों और ग्रामीणों के पास न तो इंटरनेट वाला मोबाइल फ़ोन है न इंटरनेट की सुविधा, और वे सरकारी सेवाओं से वंचित हो जाएँगे।",
          "ਬਹੁਤ ਸਾਰੇ ਬਜ਼ੁਰਗਾਂ ਅਤੇ ਪੇਂਡੂ ਲੋਕਾਂ ਕੋਲ ਨਾ ਤਾਂ ਇੰਟਰਨੈੱਟ ਵਾਲਾ ਮੋਬਾਈਲ ਫ਼ੋਨ ਹੈ ਨਾ ਇੰਟਰਨੈੱਟ ਦੀ ਸਹੂਲਤ, ਅਤੇ ਉਹ ਸਰਕਾਰੀ ਸੇਵਾਵਾਂ ਤੋਂ ਵਾਂਝੇ ਰਹਿ ਜਾਣਗੇ।",
        ),
        why: t(
          "Cutting people off from public services is a serious harm, and it follows directly from stopping paper applications.",
          "लोगों का सरकारी सेवाओं से वंचित होना एक गंभीर हानि है, जो कागज़ी आवेदन बंद करने से सीधे होगी।",
          "ਲੋਕਾਂ ਦਾ ਸਰਕਾਰੀ ਸੇਵਾਵਾਂ ਤੋਂ ਵਾਂਝੇ ਰਹਿਣਾ ਇੱਕ ਗੰਭੀਰ ਨੁਕਸਾਨ ਹੈ, ਜੋ ਕਾਗ਼ਜ਼ੀ ਅਰਜ਼ੀਆਂ ਬੰਦ ਕਰਨ ਨਾਲ ਸਿੱਧਾ ਹੋਵੇਗਾ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Government offices have accepted paper applications ever since independence.",
          "सरकारी कार्यालयों में स्वतंत्रता के समय से ही कागज़ी आवेदन लिए जाते रहे हैं।",
          "ਸਰਕਾਰੀ ਦਫ਼ਤਰਾਂ ਵਿੱਚ ਆਜ਼ਾਦੀ ਦੇ ਸਮੇਂ ਤੋਂ ਹੀ ਕਾਗ਼ਜ਼ੀ ਅਰਜ਼ੀਆਂ ਲਈਆਂ ਜਾਂਦੀਆਂ ਰਹੀਆਂ ਹਨ।",
        ),
        why: t(
          "A long-standing practice is not a reason in itself; the argument names no harm from the change.",
          "लंबे समय से चली आ रही प्रथा अपने आप में कोई तर्क नहीं; यह तर्क बदलाव से होने वाली कोई हानि नहीं बताता।",
          "ਲੰਮੇ ਸਮੇਂ ਤੋਂ ਚੱਲੀ ਆ ਰਹੀ ਰੀਤ ਆਪਣੇ ਆਪ ਵਿੱਚ ਕੋਈ ਦਲੀਲ ਨਹੀਂ; ਇਹ ਦਲੀਲ ਬਦਲਾਅ ਨਾਲ ਹੋਣ ਵਾਲਾ ਕੋਈ ਨੁਕਸਾਨ ਨਹੀਂ ਦੱਸਦੀ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL003-DISTRICT-METRO",
    ql: "ARG-QL-003",
    difficulty: "MEDIUM",
    issue: t(
      "Should a metro rail be built in every town that is a district headquarters?",
      "क्या ज़िला मुख्यालय वाले हर शहर में मेट्रो रेल बनाई जानी चाहिए?",
      "ਕੀ ਜ਼ਿਲ੍ਹਾ ਸਦਰ ਮੁਕਾਮ ਵਾਲੇ ਹਰ ਸ਼ਹਿਰ ਵਿੱਚ ਮੈਟਰੋ ਰੇਲ ਬਣਾਈ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "A metro would make every district town look like a big modern city.",
          "मेट्रो से हर ज़िला शहर किसी बड़े आधुनिक महानगर जैसा दिखेगा।",
          "ਮੈਟਰੋ ਨਾਲ ਹਰ ਜ਼ਿਲ੍ਹਾ ਸ਼ਹਿਰ ਕਿਸੇ ਵੱਡੇ ਆਧੁਨਿਕ ਮਹਾਂਨਗਰ ਵਰਗਾ ਲੱਗੇਗਾ।",
        ),
        why: t(
          "Looking like a big city is not a real need of the town's people; the argument names no benefit for travel.",
          "महानगर जैसा दिखना शहर के लोगों की कोई वास्तविक आवश्यकता नहीं; यह तर्क आने-जाने का कोई लाभ नहीं बताता।",
          "ਮਹਾਂਨਗਰ ਵਰਗਾ ਲੱਗਣਾ ਸ਼ਹਿਰ ਦੇ ਲੋਕਾਂ ਦੀ ਕੋਈ ਅਸਲ ਲੋੜ ਨਹੀਂ; ਇਹ ਦਲੀਲ ਆਉਣ-ਜਾਣ ਦਾ ਕੋਈ ਲਾਭ ਨਹੀਂ ਦੱਸਦੀ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Big cities that have a metro are rich, so every town that gets a metro will also become rich.",
          "मेट्रो वाले बड़े शहर समृद्ध हैं, इसलिए जिस भी शहर में मेट्रो बनेगी वह भी समृद्ध हो जाएगा।",
          "ਮੈਟਰੋ ਵਾਲੇ ਵੱਡੇ ਸ਼ਹਿਰ ਖ਼ੁਸ਼ਹਾਲ ਹਨ, ਇਸ ਲਈ ਜਿਸ ਵੀ ਸ਼ਹਿਰ ਵਿੱਚ ਮੈਟਰੋ ਬਣੇਗੀ ਉਹ ਵੀ ਖ਼ੁਸ਼ਹਾਲ ਹੋ ਜਾਵੇਗਾ।",
        ),
        why: t(
          "Big cities are rich for many reasons; the metro is more likely a result of their size than the cause of their wealth.",
          "बड़े शहर कई कारणों से समृद्ध हैं; मेट्रो उनकी समृद्धि का कारण होने के बजाय उनके बड़े आकार का परिणाम अधिक है।",
          "ਵੱਡੇ ਸ਼ਹਿਰ ਕਈ ਕਾਰਨਾਂ ਕਰਕੇ ਖ਼ੁਸ਼ਹਾਲ ਹਨ; ਮੈਟਰੋ ਉਨ੍ਹਾਂ ਦੀ ਖ਼ੁਸ਼ਹਾਲੀ ਦਾ ਕਾਰਨ ਹੋਣ ਦੀ ਥਾਂ ਉਨ੍ਹਾਂ ਦੇ ਵੱਡੇ ਆਕਾਰ ਦਾ ਨਤੀਜਾ ਵੱਧ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Most district towns do not have enough daily passengers to cover the huge cost of building and running a metro.",
          "अधिकतर ज़िला शहरों में इतने दैनिक यात्री नहीं हैं कि मेट्रो बनाने और चलाने का भारी खर्च निकल सके।",
          "ਬਹੁਤੇ ਜ਼ਿਲ੍ਹਾ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਇੰਨੇ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀ ਨਹੀਂ ਕਿ ਮੈਟਰੋ ਬਣਾਉਣ ਅਤੇ ਚਲਾਉਣ ਦਾ ਭਾਰੀ ਖ਼ਰਚਾ ਨਿਕਲ ਸਕੇ।",
        ),
        why: t(
          "A costly service that too few people would use is a serious waste of public money, so the point is sound.",
          "बहुत कम लोगों द्वारा उपयोग की जाने वाली महँगी सेवा सार्वजनिक धन की गंभीर बर्बादी है, अतः यह बात ठोस है।",
          "ਬਹੁਤ ਘੱਟ ਲੋਕਾਂ ਵੱਲੋਂ ਵਰਤੀ ਜਾਣ ਵਾਲੀ ਮਹਿੰਗੀ ਸੇਵਾ ਸਰਕਾਰੀ ਪੈਸੇ ਦੀ ਗੰਭੀਰ ਬਰਬਾਦੀ ਹੈ, ਇਸ ਲਈ ਇਹ ਗੱਲ ਠੋਸ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "The narrow roads and crowded old markets of small towns leave little space for metro pillars and stations.",
          "छोटे शहरों की तंग सड़कों और भीड़-भरे पुराने बाज़ारों में मेट्रो के खंभों और स्टेशनों के लिए बहुत कम जगह है।",
          "ਛੋਟੇ ਸ਼ਹਿਰਾਂ ਦੀਆਂ ਤੰਗ ਸੜਕਾਂ ਅਤੇ ਭੀੜ-ਭਰੇ ਪੁਰਾਣੇ ਬਾਜ਼ਾਰਾਂ ਵਿੱਚ ਮੈਟਰੋ ਦੇ ਖੰਭਿਆਂ ਅਤੇ ਸਟੇਸ਼ਨਾਂ ਲਈ ਬਹੁਤ ਘੱਟ ਥਾਂ ਹੈ।",
        ),
        why: t(
          "It points to a real physical hurdle that makes the plan hard to carry out in many towns.",
          "यह एक वास्तविक भौतिक बाधा बताता है, जिसके कारण कई शहरों में यह योजना लागू करना कठिन है।",
          "ਇਹ ਇੱਕ ਅਸਲ ਭੌਤਿਕ ਰੁਕਾਵਟ ਦੱਸਦਾ ਹੈ, ਜਿਸ ਕਾਰਨ ਕਈ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਇਹ ਯੋਜਨਾ ਲਾਗੂ ਕਰਨਾ ਔਖਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL003-DRIP-SUGARCANE",
    ql: "ARG-QL-003",
    difficulty: "MEDIUM",
    issue: t(
      "Should drip irrigation be made compulsory for all sugarcane farmers?",
      "क्या सभी गन्ना किसानों के लिए टपक सिंचाई अनिवार्य कर दी जानी चाहिए?",
      "ਕੀ ਸਾਰੇ ਗੰਨਾ ਕਾਸ਼ਤਕਾਰਾਂ ਲਈ ਤੁਪਕਾ ਸਿੰਚਾਈ ਲਾਜ਼ਮੀ ਕਰ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Drip irrigation uses far less water than flooding the fields, which would slow the fall of the groundwater level.",
          "टपक सिंचाई में खेतों में पानी भरने की तुलना में बहुत कम पानी लगता है, जिससे भूजल स्तर का गिरना धीमा होगा।",
          "ਤੁਪਕਾ ਸਿੰਚਾਈ ਵਿੱਚ ਖੇਤਾਂ ਵਿੱਚ ਪਾਣੀ ਭਰਨ ਨਾਲੋਂ ਬਹੁਤ ਘੱਟ ਪਾਣੀ ਲੱਗਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦਾ ਪੱਧਰ ਡਿੱਗਣਾ ਹੌਲੀ ਹੋਵੇਗਾ।",
        ),
        why: t(
          "Saving groundwater is an important public need, and the argument shows how drip irrigation achieves it.",
          "भूजल बचाना एक महत्वपूर्ण सार्वजनिक आवश्यकता है, और यह तर्क दिखाता है कि टपक सिंचाई से यह कैसे होगा।",
          "ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਬਚਾਉਣਾ ਇੱਕ ਅਹਿਮ ਜਨਤਕ ਲੋੜ ਹੈ, ਅਤੇ ਇਹ ਦਲੀਲ ਦਿਖਾਉਂਦੀ ਹੈ ਕਿ ਤੁਪਕਾ ਸਿੰਚਾਈ ਨਾਲ ਇਹ ਕਿਵੇਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Sugarcane has been grown by flooding the fields for generations.",
          "गन्ना पीढ़ियों से खेतों में पानी भरकर ही उगाया जाता रहा है।",
          "ਗੰਨਾ ਪੀੜ੍ਹੀਆਂ ਤੋਂ ਖੇਤਾਂ ਵਿੱਚ ਪਾਣੀ ਭਰ ਕੇ ਹੀ ਉਗਾਇਆ ਜਾਂਦਾ ਰਿਹਾ ਹੈ।",
        ),
        why: t(
          "Tradition alone is no reason to continue a method that wastes scarce water.",
          "केवल परंपरा किसी ऐसे तरीके को जारी रखने का कारण नहीं जो दुर्लभ पानी बर्बाद करता हो।",
          "ਸਿਰਫ਼ ਪਰੰਪਰਾ ਕਿਸੇ ਅਜਿਹੇ ਤਰੀਕੇ ਨੂੰ ਜਾਰੀ ਰੱਖਣ ਦਾ ਕਾਰਨ ਨਹੀਂ ਜੋ ਘਾਟ ਵਾਲਾ ਪਾਣੀ ਬਰਬਾਦ ਕਰਦਾ ਹੋਵੇ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Farmers who use modern methods earn more respect in the village.",
          "आधुनिक तरीके अपनाने वाले किसानों को गाँव में अधिक सम्मान मिलता है।",
          "ਆਧੁਨਿਕ ਤਰੀਕੇ ਅਪਣਾਉਣ ਵਾਲੇ ਕਿਸਾਨਾਂ ਨੂੰ ਪਿੰਡ ਵਿੱਚ ਵੱਧ ਮਾਣ-ਸਤਿਕਾਰ ਮਿਲਦਾ ਹੈ।",
        ),
        why: t(
          "Social respect is not a sound reason to force a method on every farmer; the argument says nothing about water or crops.",
          "सामाजिक सम्मान हर किसान पर कोई तरीका थोपने का ठोस कारण नहीं; यह तर्क पानी या फ़सल के बारे में कुछ नहीं कहता।",
          "ਸਮਾਜਿਕ ਮਾਣ ਹਰ ਕਿਸਾਨ 'ਤੇ ਕੋਈ ਤਰੀਕਾ ਥੋਪਣ ਦਾ ਠੋਸ ਕਾਰਨ ਨਹੀਂ; ਇਹ ਦਲੀਲ ਪਾਣੀ ਜਾਂ ਫ਼ਸਲ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦੀ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Small farmers cannot afford the high cost of laying drip pipes across their fields.",
          "छोटे किसान अपने खेतों में टपक सिंचाई की नलियाँ बिछाने का भारी खर्च नहीं उठा सकते।",
          "ਛੋਟੇ ਕਿਸਾਨ ਆਪਣੇ ਖੇਤਾਂ ਵਿੱਚ ਤੁਪਕਾ ਸਿੰਚਾਈ ਦੀਆਂ ਪਾਈਪਾਂ ਵਿਛਾਉਣ ਦਾ ਭਾਰੀ ਖ਼ਰਚਾ ਨਹੀਂ ਚੁੱਕ ਸਕਦੇ।",
        ),
        why: t(
          "A rule that most small farmers cannot afford to follow cannot work in practice and would burden them unfairly.",
          "जिस नियम का पालन अधिकतर छोटे किसान आर्थिक रूप से न कर सकें, वह व्यवहार में नहीं चल सकता और उन पर अनुचित बोझ डालेगा।",
          "ਜਿਸ ਨਿਯਮ ਦੀ ਪਾਲਣਾ ਬਹੁਤੇ ਛੋਟੇ ਕਿਸਾਨ ਮਾਲੀ ਤੌਰ 'ਤੇ ਨਾ ਕਰ ਸਕਣ, ਉਹ ਅਮਲ ਵਿੱਚ ਨਹੀਂ ਚੱਲ ਸਕਦਾ ਅਤੇ ਉਨ੍ਹਾਂ 'ਤੇ ਨਾਜਾਇਜ਼ ਬੋਝ ਪਾਵੇਗਾ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL003-VENDING-ZONES",
    ql: "ARG-QL-003",
    difficulty: "MEDIUM",
    issue: t(
      "Should all street vendors in a city be shifted to fixed vending zones?",
      "क्या शहर के सभी रेहड़ी-पटरी वालों को निर्धारित विक्रय क्षेत्रों में भेज दिया जाना चाहिए?",
      "ਕੀ ਸ਼ਹਿਰ ਦੇ ਸਾਰੇ ਰੇਹੜੀ-ਫੜ੍ਹੀ ਵਾਲਿਆਂ ਨੂੰ ਨਿਰਧਾਰਤ ਵਿਕਰੀ ਖੇਤਰਾਂ ਵਿੱਚ ਭੇਜ ਦਿੱਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Footpaths would be free for people on foot, who are now forced to walk on busy roads.",
          "फुटपाथ पैदल चलने वालों के लिए खाली हो जाएँगे, जिन्हें अभी व्यस्त सड़कों पर चलना पड़ता है।",
          "ਫੁੱਟਪਾਥ ਪੈਦਲ ਚੱਲਣ ਵਾਲਿਆਂ ਲਈ ਖ਼ਾਲੀ ਹੋ ਜਾਣਗੇ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਹੁਣ ਭੀੜ ਵਾਲੀਆਂ ਸੜਕਾਂ 'ਤੇ ਤੁਰਨਾ ਪੈਂਦਾ ਹੈ।",
        ),
        why: t(
          "The safety of people on foot is an important public concern that the move directly improves.",
          "पैदल चलने वालों की सुरक्षा एक महत्वपूर्ण सार्वजनिक विषय है, जिसमें यह कदम सीधे सुधार लाता है।",
          "ਪੈਦਲ ਚੱਲਣ ਵਾਲਿਆਂ ਦੀ ਸੁਰੱਖਿਆ ਇੱਕ ਅਹਿਮ ਜਨਤਕ ਮਸਲਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਇਹ ਕਦਮ ਸਿੱਧਾ ਸੁਧਾਰ ਲਿਆਉਂਦਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "In fixed zones, the city can easily provide vendors with water, toilets and waste bins.",
          "निर्धारित क्षेत्रों में नगर निगम विक्रेताओं को पानी, शौचालय और कूड़ेदान आसानी से उपलब्ध करा सकता है।",
          "ਨਿਰਧਾਰਤ ਖੇਤਰਾਂ ਵਿੱਚ ਨਗਰ ਨਿਗਮ ਵਿਕਰੇਤਾਵਾਂ ਨੂੰ ਪਾਣੀ, ਪਖ਼ਾਨੇ ਅਤੇ ਕੂੜੇਦਾਨ ਆਸਾਨੀ ਨਾਲ ਮੁਹੱਈਆ ਕਰਵਾ ਸਕਦਾ ਹੈ।",
        ),
        why: t(
          "Basic facilities for vendors and cleaner streets are real gains that become practical only in fixed places.",
          "विक्रेताओं के लिए बुनियादी सुविधाएँ और साफ़ सड़कें वास्तविक लाभ हैं, जो निर्धारित स्थानों पर ही व्यावहारिक रूप से संभव हैं।",
          "ਵਿਕਰੇਤਾਵਾਂ ਲਈ ਬੁਨਿਆਦੀ ਸਹੂਲਤਾਂ ਅਤੇ ਸਾਫ਼ ਗਲੀਆਂ ਅਸਲ ਲਾਭ ਹਨ, ਜੋ ਨਿਰਧਾਰਤ ਥਾਵਾਂ 'ਤੇ ਹੀ ਅਮਲੀ ਤੌਰ 'ਤੇ ਸੰਭਵ ਹਨ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Vendors depend on busy spots for customers, and zones set up away from such spots would ruin their sales.",
          "विक्रेता ग्राहकों के लिए भीड़-भाड़ वाली जगहों पर निर्भर रहते हैं, और ऐसी जगहों से दूर बने क्षेत्र उनकी बिक्री चौपट कर देंगे।",
          "ਵਿਕਰੇਤਾ ਗਾਹਕਾਂ ਲਈ ਭੀੜ ਵਾਲੀਆਂ ਥਾਵਾਂ 'ਤੇ ਨਿਰਭਰ ਰਹਿੰਦੇ ਹਨ, ਅਤੇ ਅਜਿਹੀਆਂ ਥਾਵਾਂ ਤੋਂ ਦੂਰ ਬਣੇ ਖੇਤਰ ਉਨ੍ਹਾਂ ਦੀ ਵਿਕਰੀ ਚੌਪਟ ਕਰ ਦੇਣਗੇ।",
        ),
        why: t(
          "Loss of livelihood for thousands of poor vendors is a serious practical consequence that the plan must answer.",
          "हज़ारों गरीब विक्रेताओं की आजीविका छिनना एक गंभीर व्यावहारिक परिणाम है, जिसका उत्तर योजना को देना होगा।",
          "ਹਜ਼ਾਰਾਂ ਗ਼ਰੀਬ ਵਿਕਰੇਤਾਵਾਂ ਦੀ ਰੋਜ਼ੀ-ਰੋਟੀ ਖੁੱਸਣਾ ਇੱਕ ਗੰਭੀਰ ਅਮਲੀ ਨਤੀਜਾ ਹੈ, ਜਿਸ ਦਾ ਜਵਾਬ ਯੋਜਨਾ ਨੂੰ ਦੇਣਾ ਪਵੇਗਾ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Street vendors are untidy people who will make any zone dirty within days.",
          "रेहड़ी-पटरी वाले गंदगी फैलाने वाले लोग होते हैं, जो किसी भी क्षेत्र को कुछ ही दिनों में गंदा कर देंगे।",
          "ਰੇਹੜੀ-ਫੜ੍ਹੀ ਵਾਲੇ ਗੰਦਗੀ ਫੈਲਾਉਣ ਵਾਲੇ ਲੋਕ ਹੁੰਦੇ ਹਨ, ਜੋ ਕਿਸੇ ਵੀ ਖੇਤਰ ਨੂੰ ਕੁਝ ਹੀ ਦਿਨਾਂ ਵਿੱਚ ਗੰਦਾ ਕਰ ਦੇਣਗੇ।",
        ),
        why: t(
          "It is a prejudice against a whole group of workers, not a reason based on facts.",
          "यह श्रमिकों के एक पूरे वर्ग के प्रति पूर्वाग्रह है, तथ्यों पर आधारित तर्क नहीं।",
          "ਇਹ ਮਿਹਨਤਕਸ਼ਾਂ ਦੇ ਇੱਕ ਪੂਰੇ ਵਰਗ ਪ੍ਰਤੀ ਪੱਖਪਾਤ ਹੈ, ਤੱਥਾਂ 'ਤੇ ਅਧਾਰਿਤ ਦਲੀਲ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL003-CASH-PAYMENT-LIMIT",
    ql: "ARG-QL-003",
    difficulty: "HARD",
    issue: t(
      "Should all cash payments above ten thousand rupees be banned?",
      "क्या दस हज़ार रुपये से अधिक के सभी नकद भुगतानों पर प्रतिबंध लगा दिया जाना चाहिए?",
      "ਕੀ ਦਸ ਹਜ਼ਾਰ ਰੁਪਏ ਤੋਂ ਵੱਧ ਦੇ ਸਾਰੇ ਨਕਦ ਭੁਗਤਾਨਾਂ 'ਤੇ ਪਾਬੰਦੀ ਲਗਾ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "NO",
        strong: true,
        text: t(
          "Many villages have no bank nearby and no steady internet, so people there would be left with no way to pay.",
          "कई गाँवों में न पास में बैंक है न नियमित इंटरनेट, इसलिए वहाँ के लोगों के पास भुगतान का कोई साधन नहीं बचेगा।",
          "ਕਈ ਪਿੰਡਾਂ ਵਿੱਚ ਨਾ ਨੇੜੇ ਬੈਂਕ ਹੈ ਨਾ ਨਿਯਮਤ ਇੰਟਰਨੈੱਟ, ਇਸ ਲਈ ਉੱਥੋਂ ਦੇ ਲੋਕਾਂ ਕੋਲ ਭੁਗਤਾਨ ਦਾ ਕੋਈ ਸਾਧਨ ਨਹੀਂ ਬਚੇਗਾ।",
        ),
        why: t(
          "A ban that leaves many people unable to make essential payments cannot be carried out fairly, so the point is serious.",
          "जो प्रतिबंध बहुत से लोगों को ज़रूरी भुगतान करने में असमर्थ बना दे, उसे न्यायपूर्वक लागू नहीं किया जा सकता; यह बात गंभीर है।",
          "ਜਿਹੜੀ ਪਾਬੰਦੀ ਬਹੁਤ ਸਾਰੇ ਲੋਕਾਂ ਨੂੰ ਜ਼ਰੂਰੀ ਭੁਗਤਾਨ ਕਰਨ ਤੋਂ ਅਸਮਰੱਥ ਬਣਾ ਦੇਵੇ, ਉਸ ਨੂੰ ਨਿਆਂ ਨਾਲ ਲਾਗੂ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ; ਇਹ ਗੱਲ ਗੰਭੀਰ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Payments made through banks leave a record, which makes it harder to hide income and avoid tax.",
          "बैंकों के माध्यम से किए गए भुगतान का ब्योरा दर्ज रहता है, जिससे आय छिपाना और कर से बचना कठिन हो जाता है।",
          "ਬੈਂਕਾਂ ਰਾਹੀਂ ਕੀਤੇ ਭੁਗਤਾਨ ਦਾ ਵੇਰਵਾ ਦਰਜ ਰਹਿੰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਆਮਦਨ ਲੁਕਾਉਣਾ ਅਤੇ ਟੈਕਸ ਤੋਂ ਬਚਣਾ ਔਖਾ ਹੋ ਜਾਂਦਾ ਹੈ।",
        ),
        why: t(
          "It shows how the ban works, through a record of payments, and honest payment of tax is an important public interest.",
          "यह बताता है कि प्रतिबंध कैसे काम करेगा, भुगतान के दर्ज ब्योरे के माध्यम से, और ईमानदारी से कर चुकाना एक महत्वपूर्ण सार्वजनिक हित है।",
          "ਇਹ ਦੱਸਦਾ ਹੈ ਕਿ ਪਾਬੰਦੀ ਕਿਵੇਂ ਕੰਮ ਕਰੇਗੀ, ਭੁਗਤਾਨ ਦੇ ਦਰਜ ਵੇਰਵੇ ਰਾਹੀਂ, ਅਤੇ ਈਮਾਨਦਾਰੀ ਨਾਲ ਟੈਕਸ ਭਰਨਾ ਇੱਕ ਅਹਿਮ ਜਨਤਕ ਹਿੱਤ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Paying by phone is the modern way, and the country must not lag behind the rest of the world.",
          "फ़ोन से भुगतान करना आधुनिक तरीका है, और देश को दुनिया से पीछे नहीं रहना चाहिए।",
          "ਫ਼ੋਨ ਰਾਹੀਂ ਭੁਗਤਾਨ ਕਰਨਾ ਆਧੁਨਿਕ ਤਰੀਕਾ ਹੈ, ਅਤੇ ਦੇਸ਼ ਨੂੰ ਦੁਨੀਆ ਤੋਂ ਪਿੱਛੇ ਨਹੀਂ ਰਹਿਣਾ ਚਾਹੀਦਾ।",
        ),
        why: t(
          "Following a trend or other countries is not a reason; it names no real benefit of the ban.",
          "किसी चलन या दूसरे देशों का अनुसरण करना कोई तर्क नहीं; यह प्रतिबंध का कोई वास्तविक लाभ नहीं बताता।",
          "ਕਿਸੇ ਰੁਝਾਨ ਜਾਂ ਦੂਜੇ ਦੇਸ਼ਾਂ ਦੀ ਨਕਲ ਕਰਨਾ ਕੋਈ ਦਲੀਲ ਨਹੀਂ; ਇਹ ਪਾਬੰਦੀ ਦਾ ਕੋਈ ਅਸਲ ਲਾਭ ਨਹੀਂ ਦੱਸਦੀ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Some people simply prefer cash because they have always used it.",
          "कुछ लोग नकदी को केवल इसलिए पसंद करते हैं क्योंकि वे सदा से उसी का उपयोग करते आए हैं।",
          "ਕੁਝ ਲੋਕ ਨਕਦੀ ਨੂੰ ਸਿਰਫ਼ ਇਸ ਲਈ ਪਸੰਦ ਕਰਦੇ ਹਨ ਕਿਉਂਕਿ ਉਹ ਹਮੇਸ਼ਾ ਤੋਂ ਇਸੇ ਦੀ ਵਰਤੋਂ ਕਰਦੇ ਆਏ ਹਨ।",
        ),
        why: t(
          "Personal habit is not a sound reason against a measure meant for the public good.",
          "व्यक्तिगत आदत जनहित के लिए उठाए गए कदम के विरुद्ध कोई ठोस तर्क नहीं है।",
          "ਨਿੱਜੀ ਆਦਤ ਲੋਕ-ਹਿੱਤ ਲਈ ਚੁੱਕੇ ਕਦਮ ਦੇ ਵਿਰੁੱਧ ਕੋਈ ਠੋਸ ਦਲੀਲ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL003-ELECTRIC-BUSES",
    ql: "ARG-QL-003",
    difficulty: "HARD",
    issue: t(
      "Should the state transport corporation replace all its diesel buses with electric buses within one year?",
      "क्या राज्य परिवहन निगम को अपनी सभी डीज़ल बसों को एक वर्ष के भीतर बिजली से चलने वाली बसों से बदल देना चाहिए?",
      "ਕੀ ਰਾਜ ਆਵਾਜਾਈ ਨਿਗਮ ਨੂੰ ਆਪਣੀਆਂ ਸਾਰੀਆਂ ਡੀਜ਼ਲ ਬੱਸਾਂ ਨੂੰ ਇੱਕ ਸਾਲ ਦੇ ਅੰਦਰ ਬਿਜਲੀ ਨਾਲ ਚੱਲਣ ਵਾਲੀਆਂ ਬੱਸਾਂ ਨਾਲ ਬਦਲ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Electric buses give out no smoke, so the air at crowded bus stands and on city roads would become cleaner.",
          "बिजली से चलने वाली बसें धुआँ नहीं छोड़तीं, इसलिए भीड़-भरे बस अड्डों और शहर की सड़कों की हवा साफ़ होगी।",
          "ਬਿਜਲੀ ਨਾਲ ਚੱਲਣ ਵਾਲੀਆਂ ਬੱਸਾਂ ਧੂੰਆਂ ਨਹੀਂ ਛੱਡਦੀਆਂ, ਇਸ ਲਈ ਭੀੜ-ਭਰੇ ਬੱਸ ਅੱਡਿਆਂ ਅਤੇ ਸ਼ਹਿਰ ਦੀਆਂ ਸੜਕਾਂ ਦੀ ਹਵਾ ਸਾਫ਼ ਹੋਵੇਗੀ।",
        ),
        why: t(
          "Cleaner air where many people gather is an important health benefit that follows directly from the change.",
          "जहाँ बहुत लोग इकट्ठा होते हैं वहाँ की साफ़ हवा स्वास्थ्य का एक महत्वपूर्ण लाभ है, जो इस बदलाव से सीधे मिलता है।",
          "ਜਿੱਥੇ ਬਹੁਤ ਲੋਕ ਇਕੱਠੇ ਹੁੰਦੇ ਹਨ ਉੱਥੋਂ ਦੀ ਸਾਫ਼ ਹਵਾ ਸਿਹਤ ਦਾ ਇੱਕ ਅਹਿਮ ਲਾਭ ਹੈ, ਜੋ ਇਸ ਬਦਲਾਅ ਨਾਲ ਸਿੱਧਾ ਮਿਲਦਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Electric buses are so quiet that passengers will be able to sleep better on long journeys.",
          "बिजली की बसें इतनी शांत होती हैं कि यात्री लंबी यात्राओं में बेहतर नींद ले सकेंगे।",
          "ਬਿਜਲੀ ਵਾਲੀਆਂ ਬੱਸਾਂ ਇੰਨੀਆਂ ਸ਼ਾਂਤ ਹੁੰਦੀਆਂ ਹਨ ਕਿ ਯਾਤਰੀ ਲੰਮੇ ਸਫ਼ਰ ਵਿੱਚ ਵਧੀਆ ਨੀਂਦ ਲੈ ਸਕਣਗੇ।",
        ),
        why: t(
          "Better sleep on a journey is a minor comfort, not a reason for replacing every bus within a year.",
          "यात्रा में अच्छी नींद एक छोटी सुविधा है, हर बस को एक वर्ष में बदलने का कारण नहीं।",
          "ਸਫ਼ਰ ਵਿੱਚ ਚੰਗੀ ਨੀਂਦ ਇੱਕ ਛੋਟੀ ਸਹੂਲਤ ਹੈ, ਹਰ ਬੱਸ ਨੂੰ ਇੱਕ ਸਾਲ ਵਿੱਚ ਬਦਲਣ ਦਾ ਕਾਰਨ ਨਹੀਂ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Some drivers will need a few days of training to drive the new buses.",
          "कुछ चालकों को नई बसें चलाने के लिए कुछ दिनों के प्रशिक्षण की आवश्यकता होगी।",
          "ਕੁਝ ਚਾਲਕਾਂ ਨੂੰ ਨਵੀਆਂ ਬੱਸਾਂ ਚਲਾਉਣ ਲਈ ਕੁਝ ਦਿਨਾਂ ਦੀ ਸਿਖਲਾਈ ਦੀ ਲੋੜ ਪਵੇਗੀ।",
        ),
        why: t(
          "A few days of training is a small, easily managed step, not a real obstacle to the plan.",
          "कुछ दिनों का प्रशिक्षण एक छोटा और आसानी से पूरा होने वाला कदम है, योजना की वास्तविक बाधा नहीं।",
          "ਕੁਝ ਦਿਨਾਂ ਦੀ ਸਿਖਲਾਈ ਇੱਕ ਛੋਟਾ ਅਤੇ ਆਸਾਨੀ ਨਾਲ ਪੂਰਾ ਹੋਣ ਵਾਲਾ ਕਦਮ ਹੈ, ਯੋਜਨਾ ਦੀ ਅਸਲ ਰੁਕਾਵਟ ਨਹੀਂ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Most routes have very few charging points, and these cannot be built across the whole state in a single year.",
          "अधिकतर मार्गों पर बसों में बिजली भरने के केंद्र बहुत कम हैं, और इन्हें एक ही वर्ष में पूरे राज्य में नहीं बनाया जा सकता।",
          "ਬਹੁਤੇ ਰਸਤਿਆਂ 'ਤੇ ਬੱਸਾਂ ਵਿੱਚ ਬਿਜਲੀ ਭਰਨ ਦੇ ਕੇਂਦਰ ਬਹੁਤ ਘੱਟ ਹਨ, ਅਤੇ ਇਨ੍ਹਾਂ ਨੂੰ ਇੱਕੋ ਸਾਲ ਵਿੱਚ ਪੂਰੇ ਰਾਜ ਵਿੱਚ ਨਹੀਂ ਬਣਾਇਆ ਜਾ ਸਕਦਾ।",
        ),
        why: t(
          "It shows that the one-year deadline cannot be met in practice, and buses that cannot be charged would leave passengers stranded.",
          "यह दिखाता है कि एक वर्ष की समय-सीमा व्यवहार में पूरी नहीं हो सकती, और बिजली भरे बिना बसें यात्रियों को बीच रास्ते छोड़ देंगी।",
          "ਇਹ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਇੱਕ ਸਾਲ ਦੀ ਸਮਾਂ-ਹੱਦ ਅਮਲ ਵਿੱਚ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕਦੀ, ਅਤੇ ਬਿਜਲੀ ਭਰੇ ਬਿਨਾਂ ਬੱਸਾਂ ਯਾਤਰੀਆਂ ਨੂੰ ਅੱਧ-ਵਿਚਕਾਰ ਛੱਡ ਦੇਣਗੀਆਂ।",
        ),
      },
    ],
  },
  /* ------------------------------------------------------------ */
  /* ARG-QL-004: scope and extremity                               */
  /* ------------------------------------------------------------ */
  {
    id: "ARG2-QL004-PHONES-IN-SCHOOL",
    ql: "ARG-QL-004",
    difficulty: "EASY",
    issue: t(
      "Should students be banned from bringing mobile phones to school?",
      "क्या विद्यार्थियों के विद्यालय में मोबाइल फ़ोन लाने पर प्रतिबंध लगाया जाना चाहिए?",
      "ਕੀ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਸਕੂਲ ਵਿੱਚ ਮੋਬਾਈਲ ਫ਼ੋਨ ਲਿਆਉਣ 'ਤੇ ਪਾਬੰਦੀ ਲਗਾਈ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Phones in the classroom distract students from lessons and are often used to cheat in tests.",
          "कक्षा में फ़ोन विद्यार्थियों का ध्यान पढ़ाई से हटाते हैं और प्रायः परीक्षाओं में नकल के लिए उपयोग किए जाते हैं।",
          "ਜਮਾਤ ਵਿੱਚ ਫ਼ੋਨ ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਧਿਆਨ ਪੜ੍ਹਾਈ ਤੋਂ ਹਟਾਉਂਦੇ ਹਨ ਅਤੇ ਅਕਸਰ ਪ੍ਰੀਖਿਆਵਾਂ ਵਿੱਚ ਨਕਲ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।",
        ),
        why: t(
          "Loss of attention in class and cheating are real harms to learning that the ban directly prevents.",
          "कक्षा में ध्यान भटकना और नकल पढ़ाई को होने वाली वास्तविक हानियाँ हैं, जिन्हें प्रतिबंध सीधे रोकता है।",
          "ਜਮਾਤ ਵਿੱਚ ਧਿਆਨ ਭਟਕਣਾ ਅਤੇ ਨਕਲ ਪੜ੍ਹਾਈ ਦੇ ਅਸਲ ਨੁਕਸਾਨ ਹਨ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਪਾਬੰਦੀ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਰੋਕਦੀ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Mobile phones are the cause of every problem among today's children.",
          "आज के बच्चों की हर समस्या की जड़ मोबाइल फ़ोन ही है।",
          "ਅੱਜ ਦੇ ਬੱਚਿਆਂ ਦੀ ਹਰ ਸਮੱਸਿਆ ਦੀ ਜੜ੍ਹ ਮੋਬਾਈਲ ਫ਼ੋਨ ਹੀ ਹੈ।",
        ),
        why: t(
          "Blaming every problem on one thing is a sweeping claim that cannot be true, and it gives no specific reason for the ban.",
          "हर समस्या का दोष एक ही चीज़ पर डालना एक व्यापक दावा है जो सही नहीं हो सकता, और यह प्रतिबंध का कोई ठोस कारण नहीं देता।",
          "ਹਰ ਸਮੱਸਿਆ ਦਾ ਦੋਸ਼ ਇੱਕੋ ਚੀਜ਼ 'ਤੇ ਪਾਉਣਾ ਇੱਕ ਵੱਡਾ ਦਾਅਵਾ ਹੈ ਜੋ ਸਹੀ ਨਹੀਂ ਹੋ ਸਕਦਾ, ਅਤੇ ਇਹ ਪਾਬੰਦੀ ਦਾ ਕੋਈ ਠੋਸ ਕਾਰਨ ਨਹੀਂ ਦਿੰਦਾ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Parents need to be able to reach their children in an emergency on the way to or from school.",
          "विद्यालय आते-जाते किसी आपात स्थिति में माता-पिता का अपने बच्चों से संपर्क कर पाना आवश्यक है।",
          "ਸਕੂਲ ਆਉਂਦੇ-ਜਾਂਦੇ ਕਿਸੇ ਸੰਕਟ ਵੇਲੇ ਮਾਪਿਆਂ ਦਾ ਆਪਣੇ ਬੱਚਿਆਂ ਨਾਲ ਸੰਪਰਕ ਕਰ ਸਕਣਾ ਜ਼ਰੂਰੀ ਹੈ।",
        ),
        why: t(
          "Parents can still reach their children through the school office, so the ban does not cut off contact in an emergency.",
          "माता-पिता विद्यालय के कार्यालय के माध्यम से बच्चों तक पहुँच सकते हैं, इसलिए प्रतिबंध से आपात स्थिति में संपर्क नहीं टूटता।",
          "ਮਾਪੇ ਸਕੂਲ ਦੇ ਦਫ਼ਤਰ ਰਾਹੀਂ ਬੱਚਿਆਂ ਤੱਕ ਪਹੁੰਚ ਸਕਦੇ ਹਨ, ਇਸ ਲਈ ਪਾਬੰਦੀ ਨਾਲ ਸੰਕਟ ਵੇਲੇ ਸੰਪਰਕ ਨਹੀਂ ਟੁੱਟਦਾ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Without phones, students will be completely cut off from the modern world.",
          "फ़ोन के बिना विद्यार्थी आधुनिक दुनिया से पूरी तरह कट जाएँगे।",
          "ਫ਼ੋਨ ਤੋਂ ਬਿਨਾਂ ਵਿਦਿਆਰਥੀ ਆਧੁਨਿਕ ਦੁਨੀਆ ਤੋਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਕੱਟੇ ਜਾਣਗੇ।",
        ),
        why: t(
          "The ban covers only the school day; saying students will be completely cut off is an exaggeration.",
          "प्रतिबंध केवल विद्यालय के समय के लिए है; विद्यार्थियों के पूरी तरह कट जाने की बात अतिशयोक्ति है।",
          "ਪਾਬੰਦੀ ਸਿਰਫ਼ ਸਕੂਲ ਦੇ ਸਮੇਂ ਲਈ ਹੈ; ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਕੱਟੇ ਜਾਣ ਦੀ ਗੱਲ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗਈ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL004-COACHING-BAN",
    ql: "ARG-QL-004",
    difficulty: "EASY",
    issue: t(
      "Should private coaching centres be banned?",
      "क्या निजी कोचिंग संस्थानों पर प्रतिबंध लगा दिया जाना चाहिए?",
      "ਕੀ ਨਿੱਜੀ ਕੋਚਿੰਗ ਕੇਂਦਰਾਂ 'ਤੇ ਪਾਬੰਦੀ ਲਗਾ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "Coaching centres are the root of every problem in our education system.",
          "हमारी शिक्षा व्यवस्था की हर समस्या की जड़ कोचिंग संस्थान ही हैं।",
          "ਸਾਡੇ ਸਿੱਖਿਆ ਪ੍ਰਬੰਧ ਦੀ ਹਰ ਸਮੱਸਿਆ ਦੀ ਜੜ੍ਹ ਕੋਚਿੰਗ ਕੇਂਦਰ ਹੀ ਹਨ।",
        ),
        why: t(
          "It is a sweeping claim; the problems of education have many causes, and no specific harm is named.",
          "यह एक व्यापक दावा है; शिक्षा की समस्याओं के कई कारण हैं, और कोई विशेष हानि नहीं बताई गई।",
          "ਇਹ ਇੱਕ ਵੱਡਾ ਦਾਅਵਾ ਹੈ; ਸਿੱਖਿਆ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ ਦੇ ਕਈ ਕਾਰਨ ਹਨ, ਅਤੇ ਕੋਈ ਖ਼ਾਸ ਨੁਕਸਾਨ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Many students depend on coaching for subjects that are poorly taught, or not taught at all, in their schools.",
          "बहुत से विद्यार्थी उन विषयों के लिए कोचिंग पर निर्भर हैं जो उनके विद्यालयों में ठीक से नहीं पढ़ाए जाते या पढ़ाए ही नहीं जाते।",
          "ਬਹੁਤ ਸਾਰੇ ਵਿਦਿਆਰਥੀ ਉਨ੍ਹਾਂ ਵਿਸ਼ਿਆਂ ਲਈ ਕੋਚਿੰਗ 'ਤੇ ਨਿਰਭਰ ਹਨ ਜੋ ਉਨ੍ਹਾਂ ਦੇ ਸਕੂਲਾਂ ਵਿੱਚ ਠੀਕ ਤਰ੍ਹਾਂ ਨਹੀਂ ਪੜ੍ਹਾਏ ਜਾਂਦੇ ਜਾਂ ਪੜ੍ਹਾਏ ਹੀ ਨਹੀਂ ਜਾਂਦੇ।",
        ),
        why: t(
          "A complete ban would take away real help that many students need, so the point is important.",
          "पूर्ण प्रतिबंध उस वास्तविक सहायता को छीन लेगा जिसकी बहुत से विद्यार्थियों को ज़रूरत है, इसलिए यह बात महत्वपूर्ण है।",
          "ਪੂਰੀ ਪਾਬੰਦੀ ਉਸ ਅਸਲ ਮਦਦ ਨੂੰ ਖੋਹ ਲਵੇਗੀ ਜਿਸ ਦੀ ਬਹੁਤ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਲੋੜ ਹੈ, ਇਸ ਲਈ ਇਹ ਗੱਲ ਅਹਿਮ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Once coaching centres close, every student will start studying seriously in school.",
          "कोचिंग संस्थान बंद होते ही हर विद्यार्थी विद्यालय में मन लगाकर पढ़ने लगेगा।",
          "ਕੋਚਿੰਗ ਕੇਂਦਰ ਬੰਦ ਹੁੰਦਿਆਂ ਹੀ ਹਰ ਵਿਦਿਆਰਥੀ ਸਕੂਲ ਵਿੱਚ ਮਨ ਲਾ ਕੇ ਪੜ੍ਹਨ ਲੱਗੇਗਾ।",
        ),
        why: t(
          "It is an extreme prediction with no basis; closing coaching centres does not by itself change every student's habits.",
          "यह बिना आधार की अतिवादी भविष्यवाणी है; कोचिंग बंद होने से अपने आप हर विद्यार्थी की आदतें नहीं बदल जातीं।",
          "ਇਹ ਬਿਨਾਂ ਆਧਾਰ ਦੀ ਹੱਦੋਂ ਵੱਧ ਭਵਿੱਖਬਾਣੀ ਹੈ; ਕੋਚਿੰਗ ਬੰਦ ਹੋਣ ਨਾਲ ਆਪਣੇ ਆਪ ਹਰ ਵਿਦਿਆਰਥੀ ਦੀਆਂ ਆਦਤਾਂ ਨਹੀਂ ਬਦਲ ਜਾਂਦੀਆਂ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Thousands of teachers and other staff who work in coaching centres would lose their jobs.",
          "कोचिंग संस्थानों में काम करने वाले हज़ारों शिक्षक और अन्य कर्मचारी बेरोज़गार हो जाएँगे।",
          "ਕੋਚਿੰਗ ਕੇਂਦਰਾਂ ਵਿੱਚ ਕੰਮ ਕਰਨ ਵਾਲੇ ਹਜ਼ਾਰਾਂ ਅਧਿਆਪਕ ਅਤੇ ਹੋਰ ਮੁਲਾਜ਼ਮ ਬੇਰੁਜ਼ਗਾਰ ਹੋ ਜਾਣਗੇ।",
        ),
        why: t(
          "Loss of livelihood for a large number of people is a serious consequence of a complete ban.",
          "बड़ी संख्या में लोगों की आजीविका छिनना पूर्ण प्रतिबंध का एक गंभीर परिणाम है।",
          "ਵੱਡੀ ਗਿਣਤੀ ਵਿੱਚ ਲੋਕਾਂ ਦੀ ਰੋਜ਼ੀ-ਰੋਟੀ ਖੁੱਸਣਾ ਪੂਰੀ ਪਾਬੰਦੀ ਦਾ ਇੱਕ ਗੰਭੀਰ ਨਤੀਜਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL004-HILL-GREEN-FEE",
    ql: "ARG-QL-004",
    difficulty: "MEDIUM",
    issue: t(
      "Should tourists be charged a small green fee to enter hill towns?",
      "क्या पहाड़ी शहरों में प्रवेश करने वाले पर्यटकों से एक छोटा पर्यावरण शुल्क लिया जाना चाहिए?",
      "ਕੀ ਪਹਾੜੀ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਦਾਖ਼ਲ ਹੋਣ ਵਾਲੇ ਸੈਲਾਨੀਆਂ ਤੋਂ ਇੱਕ ਛੋਟੀ ਵਾਤਾਵਰਣ ਫ਼ੀਸ ਲਈ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "The fee will put an end to all pollution in the hills for ever.",
          "इस शुल्क से पहाड़ों का सारा प्रदूषण सदा के लिए समाप्त हो जाएगा।",
          "ਇਸ ਫ਼ੀਸ ਨਾਲ ਪਹਾੜਾਂ ਦਾ ਸਾਰਾ ਪ੍ਰਦੂਸ਼ਣ ਹਮੇਸ਼ਾ ਲਈ ਖ਼ਤਮ ਹੋ ਜਾਵੇਗਾ।",
        ),
        why: t(
          "A small fee cannot end all pollution for ever; the claim goes far beyond what the measure can do.",
          "एक छोटा शुल्क सारा प्रदूषण सदा के लिए समाप्त नहीं कर सकता; यह दावा इस कदम की क्षमता से बहुत आगे है।",
          "ਇੱਕ ਛੋਟੀ ਫ਼ੀਸ ਸਾਰਾ ਪ੍ਰਦੂਸ਼ਣ ਹਮੇਸ਼ਾ ਲਈ ਖ਼ਤਮ ਨਹੀਂ ਕਰ ਸਕਦੀ; ਇਹ ਦਾਅਵਾ ਇਸ ਕਦਮ ਦੀ ਸਮਰੱਥਾ ਤੋਂ ਕਿਤੇ ਅੱਗੇ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "The money can pay for clearing the garbage that crowds of tourists leave behind in these towns.",
          "इस राशि से उस कूड़े को साफ़ करने का खर्च निकल सकता है जो पर्यटकों की भीड़ इन शहरों में छोड़ जाती है।",
          "ਇਸ ਰਕਮ ਨਾਲ ਉਸ ਕੂੜੇ ਨੂੰ ਸਾਫ਼ ਕਰਨ ਦਾ ਖ਼ਰਚਾ ਨਿਕਲ ਸਕਦਾ ਹੈ ਜੋ ਸੈਲਾਨੀਆਂ ਦੀ ਭੀੜ ਇਨ੍ਹਾਂ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਛੱਡ ਜਾਂਦੀ ਹੈ।",
        ),
        why: t(
          "It links the fee to a real cost that tourists create, so those who cause the problem help to pay for it.",
          "यह शुल्क को पर्यटकों द्वारा पैदा किए गए वास्तविक खर्च से जोड़ता है, ताकि समस्या पैदा करने वाले ही उसका खर्च उठाने में मदद करें।",
          "ਇਹ ਫ਼ੀਸ ਨੂੰ ਸੈਲਾਨੀਆਂ ਵੱਲੋਂ ਪੈਦਾ ਕੀਤੇ ਅਸਲ ਖ਼ਰਚੇ ਨਾਲ ਜੋੜਦਾ ਹੈ, ਤਾਂ ਜੋ ਸਮੱਸਿਆ ਪੈਦਾ ਕਰਨ ਵਾਲੇ ਹੀ ਉਸ ਦਾ ਖ਼ਰਚਾ ਚੁੱਕਣ ਵਿੱਚ ਮਦਦ ਕਰਨ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Tourists will stop visiting the hills altogether if they have to pay even a small fee.",
          "यदि थोड़ा-सा भी शुल्क देना पड़ा तो पर्यटक पहाड़ों पर आना पूरी तरह बंद कर देंगे।",
          "ਜੇ ਥੋੜ੍ਹੀ ਜਿਹੀ ਵੀ ਫ਼ੀਸ ਦੇਣੀ ਪਈ ਤਾਂ ਸੈਲਾਨੀ ਪਹਾੜਾਂ 'ਤੇ ਆਉਣਾ ਬਿਲਕੁਲ ਬੰਦ ਕਰ ਦੇਣਗੇ।",
        ),
        why: t(
          "It is an exaggeration; a small fee is unlikely to stop all tourists, and no basis is given for the claim.",
          "यह अतिशयोक्ति है; छोटे शुल्क से सभी पर्यटकों का आना बंद होना संभव नहीं लगता, और इस दावे का कोई आधार नहीं दिया गया।",
          "ਇਹ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ; ਛੋਟੀ ਫ਼ੀਸ ਨਾਲ ਸਾਰੇ ਸੈਲਾਨੀਆਂ ਦਾ ਆਉਣਾ ਬੰਦ ਹੋਣਾ ਸੰਭਵ ਨਹੀਂ ਲੱਗਦਾ, ਅਤੇ ਇਸ ਦਾਅਵੇ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Hill towns have never charged visitors an entry fee in the past.",
          "पहाड़ी शहरों में आने के लिए पहले कभी कोई शुल्क नहीं लिया गया।",
          "ਪਹਾੜੀ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਆਉਣ ਲਈ ਪਹਿਲਾਂ ਕਦੇ ਕੋਈ ਫ਼ੀਸ ਨਹੀਂ ਲਈ ਗਈ।",
        ),
        why: t(
          "What was done in the past is not a reason against a change that meets a present need.",
          "पहले क्या होता था, यह किसी ऐसे बदलाव के विरुद्ध तर्क नहीं जो वर्तमान आवश्यकता को पूरा करता हो।",
          "ਪਹਿਲਾਂ ਕੀ ਹੁੰਦਾ ਸੀ, ਇਹ ਕਿਸੇ ਅਜਿਹੇ ਬਦਲਾਅ ਦੇ ਵਿਰੁੱਧ ਦਲੀਲ ਨਹੀਂ ਜੋ ਮੌਜੂਦਾ ਲੋੜ ਨੂੰ ਪੂਰਾ ਕਰਦਾ ਹੋਵੇ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL004-WEDDING-MUSIC",
    ql: "ARG-QL-004",
    difficulty: "MEDIUM",
    issue: t(
      "Should loud music at marriage functions be banned after 10 pm?",
      "क्या विवाह समारोहों में रात 10 बजे के बाद तेज़ संगीत बजाने पर प्रतिबंध लगाया जाना चाहिए?",
      "ਕੀ ਵਿਆਹ ਸਮਾਗਮਾਂ ਵਿੱਚ ਰਾਤ 10 ਵਜੇ ਤੋਂ ਬਾਅਦ ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ਸੰਗੀਤ ਵਜਾਉਣ 'ਤੇ ਪਾਬੰਦੀ ਲਗਾਈ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "NO",
        strong: false,
        text: t(
          "A wedding happens once in a lifetime, so no rule should ever apply to it.",
          "विवाह जीवन में एक ही बार होता है, इसलिए उस पर कोई भी नियम कभी लागू नहीं होना चाहिए।",
          "ਵਿਆਹ ਜ਼ਿੰਦਗੀ ਵਿੱਚ ਇੱਕੋ ਵਾਰ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਉਸ 'ਤੇ ਕੋਈ ਵੀ ਨਿਯਮ ਕਦੇ ਲਾਗੂ ਨਹੀਂ ਹੋਣਾ ਚਾਹੀਦਾ।",
        ),
        why: t(
          "It is an emotional and extreme position; a special occasion does not give anyone the right to disturb others.",
          "यह एक भावनात्मक और अतिवादी विचार है; किसी विशेष अवसर से दूसरों को परेशान करने का अधिकार नहीं मिल जाता।",
          "ਇਹ ਇੱਕ ਭਾਵਨਾਤਮਕ ਅਤੇ ਹੱਦੋਂ ਵੱਧ ਵਿਚਾਰ ਹੈ; ਕਿਸੇ ਖ਼ਾਸ ਮੌਕੇ ਨਾਲ ਦੂਜਿਆਂ ਨੂੰ ਪਰੇਸ਼ਾਨ ਕਰਨ ਦਾ ਹੱਕ ਨਹੀਂ ਮਿਲ ਜਾਂਦਾ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Loud music late at night disturbs the sleep of students, patients and elderly people living nearby.",
          "देर रात का तेज़ संगीत आसपास रहने वाले विद्यार्थियों, रोगियों और बुज़ुर्गों की नींद में बाधा डालता है।",
          "ਦੇਰ ਰਾਤ ਦਾ ਉੱਚਾ ਸੰਗੀਤ ਆਲੇ-ਦੁਆਲੇ ਰਹਿਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ, ਮਰੀਜ਼ਾਂ ਅਤੇ ਬਜ਼ੁਰਗਾਂ ਦੀ ਨੀਂਦ ਖ਼ਰਾਬ ਕਰਦਾ ਹੈ।",
        ),
        why: t(
          "Disturbed sleep of many neighbours, including the sick, is a real harm that a time limit directly prevents.",
          "रोगियों सहित कई पड़ोसियों की नींद में बाधा एक वास्तविक हानि है, जिसे समय-सीमा सीधे रोकती है।",
          "ਮਰੀਜ਼ਾਂ ਸਮੇਤ ਕਈ ਗੁਆਂਢੀਆਂ ਦੀ ਨੀਂਦ ਖ਼ਰਾਬ ਹੋਣਾ ਇੱਕ ਅਸਲ ਨੁਕਸਾਨ ਹੈ, ਜਿਸ ਨੂੰ ਸਮਾਂ-ਹੱਦ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਰੋਕਦੀ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Every quarrel in a neighbourhood begins with loud wedding music.",
          "मोहल्ले का हर झगड़ा विवाह के तेज़ संगीत से ही शुरू होता है।",
          "ਮੁਹੱਲੇ ਦਾ ਹਰ ਝਗੜਾ ਵਿਆਹ ਦੇ ਉੱਚੇ ਸੰਗੀਤ ਤੋਂ ਹੀ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।",
        ),
        why: t(
          "It is a sweeping claim that cannot be true; quarrels have many causes.",
          "यह एक व्यापक दावा है जो सही नहीं हो सकता; झगड़ों के कई कारण होते हैं।",
          "ਇਹ ਇੱਕ ਵੱਡਾ ਦਾਅਵਾ ਹੈ ਜੋ ਸਹੀ ਨਹੀਂ ਹੋ ਸਕਦਾ; ਝਗੜਿਆਂ ਦੇ ਕਈ ਕਾਰਨ ਹੁੰਦੇ ਹਨ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Without loud music until late at night, weddings will lose all their joy.",
          "देर रात तक तेज़ संगीत के बिना विवाहों की सारी खुशी समाप्त हो जाएगी।",
          "ਦੇਰ ਰਾਤ ਤੱਕ ਉੱਚੇ ਸੰਗੀਤ ਤੋਂ ਬਿਨਾਂ ਵਿਆਹਾਂ ਦੀ ਸਾਰੀ ਖ਼ੁਸ਼ੀ ਖ਼ਤਮ ਹੋ ਜਾਵੇਗੀ।",
        ),
        why: t(
          "It overstates the case; the joy of a wedding does not depend only on loud music after 10 pm.",
          "यह बात को बढ़ा-चढ़ाकर कहता है; विवाह की खुशी केवल रात 10 बजे के बाद के तेज़ संगीत पर निर्भर नहीं करती।",
          "ਇਹ ਗੱਲ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿੰਦਾ ਹੈ; ਵਿਆਹ ਦੀ ਖ਼ੁਸ਼ੀ ਸਿਰਫ਼ ਰਾਤ 10 ਵਜੇ ਤੋਂ ਬਾਅਦ ਦੇ ਉੱਚੇ ਸੰਗੀਤ 'ਤੇ ਨਿਰਭਰ ਨਹੀਂ ਕਰਦੀ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL004-SCHOOL-YOGA",
    ql: "ARG-QL-004",
    difficulty: "MEDIUM",
    issue: t(
      "Should daily yoga be made compulsory for all students in schools?",
      "क्या विद्यालयों में सभी विद्यार्थियों के लिए प्रतिदिन योग अनिवार्य किया जाना चाहिए?",
      "ਕੀ ਸਕੂਲਾਂ ਵਿੱਚ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਰੋਜ਼ਾਨਾ ਯੋਗ ਲਾਜ਼ਮੀ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Regular yoga improves children's fitness and helps them cope with the stress of studies.",
          "नियमित योग से बच्चों का शरीर स्वस्थ रहता है और उन्हें पढ़ाई के तनाव से निपटने में मदद मिलती है।",
          "ਨਿਯਮਤ ਯੋਗ ਨਾਲ ਬੱਚਿਆਂ ਦਾ ਸਰੀਰ ਤੰਦਰੁਸਤ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਪੜ੍ਹਾਈ ਦੇ ਤਣਾਅ ਨਾਲ ਨਜਿੱਠਣ ਵਿੱਚ ਮਦਦ ਮਿਲਦੀ ਹੈ।",
        ),
        why: t(
          "Better physical and mental health of children is an important and realistic gain of daily practice.",
          "बच्चों का बेहतर शारीरिक और मानसिक स्वास्थ्य दैनिक अभ्यास का एक महत्वपूर्ण और वास्तविक लाभ है।",
          "ਬੱਚਿਆਂ ਦੀ ਬਿਹਤਰ ਸਰੀਰਕ ਅਤੇ ਮਾਨਸਿਕ ਸਿਹਤ ਰੋਜ਼ਾਨਾ ਅਭਿਆਸ ਦਾ ਇੱਕ ਅਹਿਮ ਅਤੇ ਅਸਲ ਲਾਭ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Yoga will cure every disease from which students suffer.",
          "योग से विद्यार्थियों के सभी रोग दूर हो जाएँगे।",
          "ਯੋਗ ਨਾਲ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਸਾਰੇ ਰੋਗ ਦੂਰ ਹੋ ਜਾਣਗੇ।",
        ),
        why: t(
          "Claiming that it cures every disease is an extreme statement that cannot be supported.",
          "हर रोग के ठीक हो जाने का दावा एक अतिवादी कथन है, जिसका समर्थन नहीं किया जा सकता।",
          "ਹਰ ਰੋਗ ਠੀਕ ਹੋ ਜਾਣ ਦਾ ਦਾਅਵਾ ਇੱਕ ਹੱਦੋਂ ਵੱਧ ਕਥਨ ਹੈ, ਜਿਸ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Children with certain illnesses or physical disabilities cannot safely do many yoga postures.",
          "कुछ रोगों या शारीरिक अक्षमता वाले बच्चे योग के कई आसन सुरक्षित रूप से नहीं कर सकते।",
          "ਕੁਝ ਰੋਗਾਂ ਜਾਂ ਸਰੀਰਕ ਅਸਮਰੱਥਾ ਵਾਲੇ ਬੱਚੇ ਯੋਗ ਦੇ ਕਈ ਆਸਣ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਨਹੀਂ ਕਰ ਸਕਦੇ।",
        ),
        why: t(
          "Such children can be excused or given simpler exercises; this is no reason against daily yoga for the other students.",
          "ऐसे बच्चों को छूट दी जा सकती है या सरल व्यायाम कराए जा सकते हैं; यह बाकी विद्यार्थियों के लिए दैनिक योग के विरुद्ध कोई कारण नहीं है।",
          "ਅਜਿਹੇ ਬੱਚਿਆਂ ਨੂੰ ਛੋਟ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ ਜਾਂ ਸੌਖੀਆਂ ਕਸਰਤਾਂ ਕਰਵਾਈਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ; ਇਹ ਬਾਕੀ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਰੋਜ਼ਾਨਾ ਯੋਗ ਦੇ ਵਿਰੁੱਧ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Students will have no time left for their studies if yoga is added to the school day.",
          "विद्यालय के समय में योग जुड़ जाने से विद्यार्थियों के पास पढ़ाई के लिए कोई समय नहीं बचेगा।",
          "ਸਕੂਲ ਦੇ ਸਮੇਂ ਵਿੱਚ ਯੋਗ ਜੁੜ ਜਾਣ ਨਾਲ ਵਿਦਿਆਰਥੀਆਂ ਕੋਲ ਪੜ੍ਹਾਈ ਲਈ ਕੋਈ ਸਮਾਂ ਨਹੀਂ ਬਚੇਗਾ।",
        ),
        why: t(
          "A short daily session cannot take away all study time; the claim is greatly exaggerated.",
          "प्रतिदिन का थोड़ा-सा अभ्यास पढ़ाई का सारा समय नहीं ले सकता; यह दावा बहुत बढ़ा-चढ़ाकर किया गया है।",
          "ਰੋਜ਼ਾਨਾ ਦਾ ਥੋੜ੍ਹਾ ਜਿਹਾ ਅਭਿਆਸ ਪੜ੍ਹਾਈ ਦਾ ਸਾਰਾ ਸਮਾਂ ਨਹੀਂ ਲੈ ਸਕਦਾ; ਇਹ ਦਾਅਵਾ ਬਹੁਤ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤਾ ਗਿਆ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL004-FREE-FARM-POWER",
    ql: "ARG-QL-004",
    difficulty: "HARD",
    issue: t(
      "Should electricity for tube wells be given free to all farmers?",
      "क्या सभी किसानों को नलकूपों के लिए मुफ़्त बिजली दी जानी चाहिए?",
      "ਕੀ ਸਾਰੇ ਕਿਸਾਨਾਂ ਨੂੰ ਟਿਊਬਵੈੱਲਾਂ ਲਈ ਮੁਫ਼ਤ ਬਿਜਲੀ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Small farmers with low incomes would get relief from the heavy cost of irrigation.",
          "कम आय वाले छोटे किसानों को सिंचाई के भारी खर्च से राहत मिलेगी।",
          "ਘੱਟ ਆਮਦਨ ਵਾਲੇ ਛੋਟੇ ਕਿਸਾਨਾਂ ਨੂੰ ਸਿੰਚਾਈ ਦੇ ਭਾਰੀ ਖ਼ਰਚੇ ਤੋਂ ਰਾਹਤ ਮਿਲੇਗੀ।",
        ),
        why: t(
          "Relief to poor farmers on an essential cost is a real and important benefit of the proposal.",
          "गरीब किसानों को एक ज़रूरी खर्च में राहत मिलना इस प्रस्ताव का वास्तविक और महत्वपूर्ण लाभ है।",
          "ਗ਼ਰੀਬ ਕਿਸਾਨਾਂ ਨੂੰ ਇੱਕ ਜ਼ਰੂਰੀ ਖ਼ਰਚੇ ਵਿੱਚ ਰਾਹਤ ਮਿਲਣਾ ਇਸ ਪ੍ਰਸਤਾਵ ਦਾ ਅਸਲ ਅਤੇ ਅਹਿਮ ਲਾਭ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "When power costs nothing, farmers have no reason to save water, and groundwater is pumped out faster.",
          "जब बिजली का कोई खर्च नहीं होता तो किसानों के पास पानी बचाने का कोई कारण नहीं रहता, और भूजल तेज़ी से निकाला जाता है।",
          "ਜਦੋਂ ਬਿਜਲੀ ਦਾ ਕੋਈ ਖ਼ਰਚਾ ਨਹੀਂ ਹੁੰਦਾ ਤਾਂ ਕਿਸਾਨਾਂ ਕੋਲ ਪਾਣੀ ਬਚਾਉਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਰਹਿੰਦਾ, ਅਤੇ ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਤੇਜ਼ੀ ਨਾਲ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ।",
        ),
        why: t(
          "It shows a real and serious side effect on groundwater, explained through a clear mechanism.",
          "यह भूजल पर एक वास्तविक और गंभीर दुष्प्रभाव बताता है, जिसे स्पष्ट कड़ी से समझाया गया है।",
          "ਇਹ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ 'ਤੇ ਇੱਕ ਅਸਲ ਅਤੇ ਗੰਭੀਰ ਮਾੜਾ ਅਸਰ ਦੱਸਦਾ ਹੈ, ਜਿਸ ਨੂੰ ਸਾਫ਼ ਕੜੀ ਨਾਲ ਸਮਝਾਇਆ ਗਿਆ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Free electricity will end all the problems of farmers in the country.",
          "मुफ़्त बिजली से देश के किसानों की सभी समस्याएँ समाप्त हो जाएँगी।",
          "ਮੁਫ਼ਤ ਬਿਜਲੀ ਨਾਲ ਦੇਸ਼ ਦੇ ਕਿਸਾਨਾਂ ਦੀਆਂ ਸਾਰੀਆਂ ਸਮੱਸਿਆਵਾਂ ਖ਼ਤਮ ਹੋ ਜਾਣਗੀਆਂ।",
        ),
        why: t(
          "Farmers face many problems such as crop prices, debt and weather; claiming that free power ends all of them is a sweeping overstatement.",
          "किसानों के सामने फ़सल के दाम, कर्ज़ और मौसम जैसी कई समस्याएँ हैं; मुफ़्त बिजली से सबके समाप्त होने का दावा एक व्यापक अतिशयोक्ति है।",
          "ਕਿਸਾਨਾਂ ਸਾਹਮਣੇ ਫ਼ਸਲ ਦੇ ਭਾਅ, ਕਰਜ਼ਾ ਅਤੇ ਮੌਸਮ ਵਰਗੀਆਂ ਕਈ ਸਮੱਸਿਆਵਾਂ ਹਨ; ਮੁਫ਼ਤ ਬਿਜਲੀ ਨਾਲ ਸਭ ਦੇ ਖ਼ਤਮ ਹੋਣ ਦਾ ਦਾਅਵਾ ਇੱਕ ਵੱਡੀ ਅਤਿਕਥਨੀ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Giving it free to all, including rich farmers with large holdings, uses up money that could help those in real need.",
          "बड़ी जोत वाले धनी किसानों सहित सभी को मुफ़्त बिजली देने से वह धन खर्च हो जाता है जो वास्तव में ज़रूरतमंदों की मदद कर सकता था।",
          "ਵੱਡੀ ਜ਼ਮੀਨ ਵਾਲੇ ਅਮੀਰ ਕਿਸਾਨਾਂ ਸਮੇਤ ਸਾਰਿਆਂ ਨੂੰ ਮੁਫ਼ਤ ਬਿਜਲੀ ਦੇਣ ਨਾਲ ਉਹ ਪੈਸਾ ਖ਼ਰਚ ਹੋ ਜਾਂਦਾ ਹੈ ਜੋ ਸੱਚਮੁੱਚ ਲੋੜਵੰਦਾਂ ਦੀ ਮਦਦ ਕਰ ਸਕਦਾ ਸੀ।",
        ),
        why: t(
          "The word 'all' covers rich farmers too; spending public money on those who do not need it is a sound objection.",
          "'सभी' शब्द में धनी किसान भी आते हैं; जिन्हें ज़रूरत नहीं उन पर सार्वजनिक धन खर्च करना एक ठोस आपत्ति है।",
          "'ਸਾਰੇ' ਸ਼ਬਦ ਵਿੱਚ ਅਮੀਰ ਕਿਸਾਨ ਵੀ ਆਉਂਦੇ ਹਨ; ਜਿਨ੍ਹਾਂ ਨੂੰ ਲੋੜ ਨਹੀਂ ਉਨ੍ਹਾਂ 'ਤੇ ਸਰਕਾਰੀ ਪੈਸਾ ਖ਼ਰਚਣਾ ਇੱਕ ਠੋਸ ਇਤਰਾਜ਼ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL004-BANKS-ALL-WEEK",
    ql: "ARG-QL-004",
    difficulty: "HARD",
    issue: t(
      "Should bank branches stay open on all seven days of the week?",
      "क्या बैंक शाखाएँ सप्ताह के सातों दिन खुली रहनी चाहिए?",
      "ਕੀ ਬੈਂਕ ਸ਼ਾਖਾਵਾਂ ਹਫ਼ਤੇ ਦੇ ਸੱਤੇ ਦਿਨ ਖੁੱਲ੍ਹੀਆਂ ਰਹਿਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ?",
    ),
    args: [
      {
        side: "NO",
        strong: false,
        text: t(
          "Bank employees will fall ill and quit if they have to work every single day.",
          "यदि बैंक कर्मचारियों को हर दिन काम करना पड़ा तो वे बीमार पड़कर नौकरी छोड़ देंगे।",
          "ਜੇ ਬੈਂਕ ਮੁਲਾਜ਼ਮਾਂ ਨੂੰ ਹਰ ਰੋਜ਼ ਕੰਮ ਕਰਨਾ ਪਿਆ ਤਾਂ ਉਹ ਬਿਮਾਰ ਹੋ ਕੇ ਨੌਕਰੀ ਛੱਡ ਦੇਣਗੇ।",
        ),
        why: t(
          "It wrongly assumes that the same staff must work all seven days; branches can open daily with staff working in turns.",
          "यह गलत मान लेता है कि वही कर्मचारी सातों दिन काम करेंगे; शाखाएँ बारी-बारी से काम करने वाले कर्मचारियों के साथ रोज़ खुल सकती हैं।",
          "ਇਹ ਗ਼ਲਤ ਮੰਨ ਲੈਂਦਾ ਹੈ ਕਿ ਉਹੀ ਮੁਲਾਜ਼ਮ ਸੱਤੇ ਦਿਨ ਕੰਮ ਕਰਨਗੇ; ਸ਼ਾਖਾਵਾਂ ਵਾਰੀ-ਵਾਰੀ ਕੰਮ ਕਰਨ ਵਾਲੇ ਮੁਲਾਜ਼ਮਾਂ ਨਾਲ ਰੋਜ਼ ਖੁੱਲ੍ਹ ਸਕਦੀਆਂ ਹਨ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Daily-wage workers and small shopkeepers could visit the bank on Sunday without losing a day's earnings.",
          "दिहाड़ी मज़दूर और छोटे दुकानदार एक दिन की कमाई गँवाए बिना रविवार को बैंक जा सकेंगे।",
          "ਦਿਹਾੜੀਦਾਰ ਮਜ਼ਦੂਰ ਅਤੇ ਛੋਟੇ ਦੁਕਾਨਦਾਰ ਇੱਕ ਦਿਨ ਦੀ ਕਮਾਈ ਗੁਆਏ ਬਿਨਾਂ ਐਤਵਾਰ ਨੂੰ ਬੈਂਕ ਜਾ ਸਕਣਗੇ।",
        ),
        why: t(
          "It names a real group that loses income when banks open only on working days, and the proposal directly helps them.",
          "यह उस वास्तविक वर्ग की बात करता है जिसकी कमाई बैंक केवल कामकाजी दिनों में खुलने से घटती है, और प्रस्ताव सीधे उनकी मदद करता है।",
          "ਇਹ ਉਸ ਅਸਲ ਵਰਗ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ ਜਿਸ ਦੀ ਕਮਾਈ ਬੈਂਕ ਸਿਰਫ਼ ਕੰਮਕਾਜੀ ਦਿਨਾਂ ਵਿੱਚ ਖੁੱਲ੍ਹਣ ਕਾਰਨ ਘਟਦੀ ਹੈ, ਅਤੇ ਪ੍ਰਸਤਾਵ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਉਨ੍ਹਾਂ ਦੀ ਮਦਦ ਕਰਦਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Opening on all days will make every customer fully satisfied with the bank.",
          "सभी दिन खुलने से हर ग्राहक बैंक से पूरी तरह संतुष्ट हो जाएगा।",
          "ਸਾਰੇ ਦਿਨ ਖੁੱਲ੍ਹਣ ਨਾਲ ਹਰ ਗਾਹਕ ਬੈਂਕ ਤੋਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੰਤੁਸ਼ਟ ਹੋ ਜਾਵੇਗਾ।",
        ),
        why: t(
          "Customer satisfaction depends on many things; the claim that every customer will be fully satisfied is sweeping and baseless.",
          "ग्राहकों की संतुष्टि कई बातों पर निर्भर करती है; हर ग्राहक के पूरी तरह संतुष्ट होने का दावा व्यापक और निराधार है।",
          "ਗਾਹਕਾਂ ਦੀ ਸੰਤੁਸ਼ਟੀ ਕਈ ਗੱਲਾਂ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ; ਹਰ ਗਾਹਕ ਦੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੰਤੁਸ਼ਟ ਹੋਣ ਦਾ ਦਾਅਵਾ ਵੱਡਾ ਅਤੇ ਬੇਬੁਨਿਆਦ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Nobody ever goes to a bank on a Sunday.",
          "रविवार को कोई भी व्यक्ति बैंक नहीं जाता।",
          "ਐਤਵਾਰ ਨੂੰ ਕੋਈ ਵੀ ਵਿਅਕਤੀ ਬੈਂਕ ਨਹੀਂ ਜਾਂਦਾ।",
        ),
        why: t(
          "Banks are closed on Sundays now, so no one can go; this does not show that no one would go if they were open.",
          "अभी रविवार को बैंक बंद रहते हैं, इसलिए कोई जा ही नहीं सकता; इससे यह सिद्ध नहीं होता कि खुलने पर भी कोई नहीं जाएगा।",
          "ਹੁਣ ਐਤਵਾਰ ਨੂੰ ਬੈਂਕ ਬੰਦ ਰਹਿੰਦੇ ਹਨ, ਇਸ ਲਈ ਕੋਈ ਜਾ ਹੀ ਨਹੀਂ ਸਕਦਾ; ਇਸ ਨਾਲ ਇਹ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ਖੁੱਲ੍ਹਣ 'ਤੇ ਵੀ ਕੋਈ ਨਹੀਂ ਜਾਵੇਗਾ।",
        ),
      },
    ],
  },
  /* ------------------------------------------------------------ */
  /* ARG-QL-005: fairness, rights and stakeholders                 */
  /* ------------------------------------------------------------ */
  {
    id: "ARG2-QL005-ACCESSIBLE-BUILDINGS",
    ql: "ARG-QL-005",
    difficulty: "EASY",
    issue: t(
      "Should ramps and lifts be made compulsory in all public buildings?",
      "क्या सभी सार्वजनिक भवनों में ढलानदार रास्ते और लिफ़्ट अनिवार्य किए जाने चाहिए?",
      "ਕੀ ਸਾਰੀਆਂ ਜਨਤਕ ਇਮਾਰਤਾਂ ਵਿੱਚ ਢਲਾਣ ਵਾਲੇ ਰਸਤੇ ਅਤੇ ਲਿਫ਼ਟਾਂ ਲਾਜ਼ਮੀ ਕੀਤੀਆਂ ਜਾਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "People in wheelchairs and many elderly people cannot use offices, hospitals and banks that have only stairs.",
          "पहिया-कुर्सी पर चलने वाले लोग और कई बुज़ुर्ग उन कार्यालयों, अस्पतालों और बैंकों का उपयोग नहीं कर पाते जहाँ केवल सीढ़ियाँ हैं।",
          "ਪਹੀਏ ਵਾਲੀ ਕੁਰਸੀ ਵਰਤਣ ਵਾਲੇ ਲੋਕ ਅਤੇ ਕਈ ਬਜ਼ੁਰਗ ਉਨ੍ਹਾਂ ਦਫ਼ਤਰਾਂ, ਹਸਪਤਾਲਾਂ ਅਤੇ ਬੈਂਕਾਂ ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਕਰ ਸਕਦੇ ਜਿੱਥੇ ਸਿਰਫ਼ ਪੌੜੀਆਂ ਹਨ।",
        ),
        why: t(
          "Equal access to public services is a right of every citizen, and the argument shows how stairs alone deny it.",
          "सार्वजनिक सेवाओं तक समान पहुँच हर नागरिक का अधिकार है, और यह तर्क दिखाता है कि केवल सीढ़ियाँ इस अधिकार को कैसे छीनती हैं।",
          "ਜਨਤਕ ਸੇਵਾਵਾਂ ਤੱਕ ਬਰਾਬਰ ਪਹੁੰਚ ਹਰ ਨਾਗਰਿਕ ਦਾ ਹੱਕ ਹੈ, ਅਤੇ ਇਹ ਦਲੀਲ ਦਿਖਾਉਂਦੀ ਹੈ ਕਿ ਸਿਰਫ਼ ਪੌੜੀਆਂ ਇਸ ਹੱਕ ਨੂੰ ਕਿਵੇਂ ਖੋਂਹਦੀਆਂ ਹਨ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Very few disabled people go out of their homes anyway.",
          "वैसे भी बहुत कम दिव्यांग लोग घर से बाहर निकलते हैं।",
          "ਉਂਝ ਵੀ ਬਹੁਤ ਘੱਟ ਦਿਵਿਆਂਗ ਲੋਕ ਘਰੋਂ ਬਾਹਰ ਨਿਕਲਦੇ ਹਨ।",
        ),
        why: t(
          "It is a prejudiced assumption; and if few go out, the lack of access may itself be one reason.",
          "यह एक पूर्वाग्रह भरी धारणा है; और यदि कम लोग बाहर निकलते हैं, तो पहुँच की कमी स्वयं इसका एक कारण हो सकती है।",
          "ਇਹ ਇੱਕ ਪੱਖਪਾਤ ਭਰੀ ਧਾਰਨਾ ਹੈ; ਅਤੇ ਜੇ ਘੱਟ ਲੋਕ ਬਾਹਰ ਨਿਕਲਦੇ ਹਨ, ਤਾਂ ਪਹੁੰਚ ਦੀ ਘਾਟ ਆਪਣੇ ਆਪ ਵਿੱਚ ਇਸ ਦਾ ਇੱਕ ਕਾਰਨ ਹੋ ਸਕਦੀ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Ramps and lifts also help pregnant women, patients and people carrying heavy loads.",
          "ढलानदार रास्ते और लिफ़्ट गर्भवती महिलाओं, रोगियों और भारी सामान उठाने वालों की भी मदद करते हैं।",
          "ਢਲਾਣ ਵਾਲੇ ਰਸਤੇ ਅਤੇ ਲਿਫ਼ਟਾਂ ਗਰਭਵਤੀ ਔਰਤਾਂ, ਮਰੀਜ਼ਾਂ ਅਤੇ ਭਾਰੀ ਸਮਾਨ ਚੁੱਕਣ ਵਾਲਿਆਂ ਦੀ ਵੀ ਮਦਦ ਕਰਦੀਆਂ ਹਨ।",
        ),
        why: t(
          "It shows that many groups of the public gain from the change, which makes it an important public benefit.",
          "यह दिखाता है कि जनता के कई वर्गों को इस बदलाव से लाभ होगा, जो इसे एक महत्वपूर्ण सार्वजनिक लाभ बनाता है।",
          "ਇਹ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਲੋਕਾਂ ਦੇ ਕਈ ਵਰਗਾਂ ਨੂੰ ਇਸ ਬਦਲਾਅ ਤੋਂ ਲਾਭ ਹੋਵੇਗਾ, ਜੋ ਇਸ ਨੂੰ ਇੱਕ ਅਹਿਮ ਜਨਤਕ ਲਾਭ ਬਣਾਉਂਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "A ramp would take up a little space at the entrance of each building.",
          "ढलानदार रास्ता हर भवन के प्रवेश-द्वार पर थोड़ी जगह घेर लेगा।",
          "ਢਲਾਣ ਵਾਲਾ ਰਸਤਾ ਹਰ ਇਮਾਰਤ ਦੇ ਮੁੱਖ ਦਰਵਾਜ਼ੇ 'ਤੇ ਥੋੜ੍ਹੀ ਥਾਂ ਘੇਰ ਲਵੇਗਾ।",
        ),
        why: t(
          "A little space at the entrance is a minor matter compared with the right of many people to enter the building.",
          "प्रवेश-द्वार पर थोड़ी जगह एक छोटी बात है, जबकि बहुत से लोगों का भवन में प्रवेश का अधिकार कहीं अधिक महत्वपूर्ण है।",
          "ਮੁੱਖ ਦਰਵਾਜ਼ੇ 'ਤੇ ਥੋੜ੍ਹੀ ਥਾਂ ਇੱਕ ਛੋਟੀ ਗੱਲ ਹੈ, ਜਦਕਿ ਬਹੁਤ ਸਾਰੇ ਲੋਕਾਂ ਦਾ ਇਮਾਰਤ ਵਿੱਚ ਦਾਖ਼ਲ ਹੋਣ ਦਾ ਹੱਕ ਕਿਤੇ ਵੱਧ ਅਹਿਮ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL005-SENIOR-BUS-TRAVEL",
    ql: "ARG-QL-005",
    difficulty: "EASY",
    issue: t(
      "Should senior citizens be allowed to travel free in state government buses?",
      "क्या वरिष्ठ नागरिकों को राज्य सरकार की बसों में मुफ़्त यात्रा की सुविधा दी जानी चाहिए?",
      "ਕੀ ਬਜ਼ੁਰਗ ਨਾਗਰਿਕਾਂ ਨੂੰ ਰਾਜ ਸਰਕਾਰ ਦੀਆਂ ਬੱਸਾਂ ਵਿੱਚ ਮੁਫ਼ਤ ਸਫ਼ਰ ਦੀ ਸਹੂਲਤ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "Old people deserve to get everything free simply because of their age.",
          "बुज़ुर्ग केवल अपनी आयु के कारण हर चीज़ मुफ़्त पाने के हक़दार हैं।",
          "ਬਜ਼ੁਰਗ ਸਿਰਫ਼ ਆਪਣੀ ਉਮਰ ਕਾਰਨ ਹਰ ਚੀਜ਼ ਮੁਫ਼ਤ ਲੈਣ ਦੇ ਹੱਕਦਾਰ ਹਨ।",
        ),
        why: t(
          "It is an emotional, sweeping claim; it does not explain why free bus travel in particular is needed.",
          "यह एक भावनात्मक और व्यापक दावा है; यह नहीं बताता कि विशेष रूप से मुफ़्त बस यात्रा की आवश्यकता क्यों है।",
          "ਇਹ ਇੱਕ ਭਾਵਨਾਤਮਕ ਅਤੇ ਵੱਡਾ ਦਾਅਵਾ ਹੈ; ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਖ਼ਾਸ ਤੌਰ 'ਤੇ ਮੁਫ਼ਤ ਬੱਸ ਸਫ਼ਰ ਦੀ ਲੋੜ ਕਿਉਂ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Many elderly people have no regular income, and bus fares stop them from going to hospitals and visiting family.",
          "बहुत से बुज़ुर्गों की कोई नियमित आय नहीं होती, और बस का किराया उन्हें अस्पताल जाने और परिवार से मिलने से रोकता है।",
          "ਬਹੁਤ ਸਾਰੇ ਬਜ਼ੁਰਗਾਂ ਦੀ ਕੋਈ ਨਿਯਮਤ ਆਮਦਨ ਨਹੀਂ ਹੁੰਦੀ, ਅਤੇ ਬੱਸ ਦਾ ਕਿਰਾਇਆ ਉਨ੍ਹਾਂ ਨੂੰ ਹਸਪਤਾਲ ਜਾਣ ਅਤੇ ਪਰਿਵਾਰ ਨੂੰ ਮਿਲਣ ਤੋਂ ਰੋਕਦਾ ਹੈ।",
        ),
        why: t(
          "It shows a real hardship of a vulnerable group, affecting even their medical care, which free travel directly removes.",
          "यह एक कमज़ोर वर्ग की वास्तविक कठिनाई बताता है, जिसका असर उनके इलाज तक पर पड़ता है, और मुफ़्त यात्रा इसे सीधे दूर करती है।",
          "ਇਹ ਇੱਕ ਕਮਜ਼ੋਰ ਵਰਗ ਦੀ ਅਸਲ ਔਖਿਆਈ ਦੱਸਦਾ ਹੈ, ਜਿਸ ਦਾ ਅਸਰ ਉਨ੍ਹਾਂ ਦੇ ਇਲਾਜ ਤੱਕ 'ਤੇ ਪੈਂਦਾ ਹੈ, ਅਤੇ ਮੁਫ਼ਤ ਸਫ਼ਰ ਇਸ ਨੂੰ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਦੂਰ ਕਰਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Old people should stay at home instead of travelling around.",
          "बुज़ुर्गों को इधर-उधर घूमने के बजाय घर पर ही रहना चाहिए।",
          "ਬਜ਼ੁਰਗਾਂ ਨੂੰ ਇੱਧਰ-ਉੱਧਰ ਘੁੰਮਣ ਦੀ ਥਾਂ ਘਰ ਹੀ ਰਹਿਣਾ ਚਾਹੀਦਾ ਹੈ।",
        ),
        why: t(
          "It is a prejudiced view that ignores the real needs of the elderly, such as going to hospital.",
          "यह एक पूर्वाग्रह भरा विचार है जो बुज़ुर्गों की वास्तविक ज़रूरतों, जैसे अस्पताल जाना, की अनदेखी करता है।",
          "ਇਹ ਇੱਕ ਪੱਖਪਾਤ ਭਰਿਆ ਵਿਚਾਰ ਹੈ ਜੋ ਬਜ਼ੁਰਗਾਂ ਦੀਆਂ ਅਸਲ ਲੋੜਾਂ, ਜਿਵੇਂ ਹਸਪਤਾਲ ਜਾਣਾ, ਨੂੰ ਅਣਡਿੱਠਾ ਕਰਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Young passengers who pay full fare will feel jealous of them.",
          "पूरा किराया देने वाले युवा यात्री उनसे ईर्ष्या करने लगेंगे।",
          "ਪੂਰਾ ਕਿਰਾਇਆ ਦੇਣ ਵਾਲੇ ਨੌਜਵਾਨ ਯਾਤਰੀ ਉਨ੍ਹਾਂ ਨਾਲ ਈਰਖਾ ਕਰਨ ਲੱਗਣਗੇ।",
        ),
        why: t(
          "Feelings of jealousy are not a sound reason to deny help to a group in need.",
          "ईर्ष्या की भावना किसी ज़रूरतमंद वर्ग को सहायता न देने का ठोस कारण नहीं है।",
          "ਈਰਖਾ ਦੀ ਭਾਵਨਾ ਕਿਸੇ ਲੋੜਵੰਦ ਵਰਗ ਨੂੰ ਮਦਦ ਨਾ ਦੇਣ ਦਾ ਠੋਸ ਕਾਰਨ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL005-SPORTS-JOBS",
    ql: "ARG-QL-005",
    difficulty: "MEDIUM",
    issue: t(
      "Should players who win medals at the state level be given government jobs on posts reserved for sportspersons?",
      "क्या राज्य स्तर पर पदक जीतने वाले खिलाड़ियों को खिलाड़ियों के लिए आरक्षित पदों पर सरकारी नौकरियाँ दी जानी चाहिए?",
      "ਕੀ ਰਾਜ ਪੱਧਰ 'ਤੇ ਤਗਮੇ ਜਿੱਤਣ ਵਾਲੇ ਖਿਡਾਰੀਆਂ ਨੂੰ ਖਿਡਾਰੀਆਂ ਲਈ ਰਾਖਵੀਆਂ ਅਸਾਮੀਆਂ 'ਤੇ ਸਰਕਾਰੀ ਨੌਕਰੀਆਂ ਦਿੱਤੀਆਂ ਜਾਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Players who spend their best years training often fall behind in studies and need the security of a job.",
          "अपने सबसे अच्छे वर्ष अभ्यास में लगाने वाले खिलाड़ी प्रायः पढ़ाई में पिछड़ जाते हैं और उन्हें नौकरी की सुरक्षा की आवश्यकता होती है।",
          "ਆਪਣੇ ਸਭ ਤੋਂ ਵਧੀਆ ਸਾਲ ਅਭਿਆਸ ਵਿੱਚ ਲਾਉਣ ਵਾਲੇ ਖਿਡਾਰੀ ਅਕਸਰ ਪੜ੍ਹਾਈ ਵਿੱਚ ਪਿੱਛੇ ਰਹਿ ਜਾਂਦੇ ਹਨ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਨੌਕਰੀ ਦੀ ਸੁਰੱਖਿਆ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ।",
        ),
        why: t(
          "It points to a fair need of players who gave up other chances to represent the state.",
          "यह उन खिलाड़ियों की उचित आवश्यकता बताता है जिन्होंने राज्य का प्रतिनिधित्व करने के लिए दूसरे अवसर छोड़ दिए।",
          "ਇਹ ਉਨ੍ਹਾਂ ਖਿਡਾਰੀਆਂ ਦੀ ਵਾਜਬ ਲੋੜ ਦੱਸਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਨੇ ਰਾਜ ਦੀ ਨੁਮਾਇੰਦਗੀ ਕਰਨ ਲਈ ਹੋਰ ਮੌਕੇ ਛੱਡ ਦਿੱਤੇ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Every post filled in this way is one post less for candidates who compete on merit in the regular examination.",
          "इस तरह भरा गया हर पद नियमित परीक्षा में योग्यता के आधार पर प्रतिस्पर्धा करने वाले उम्मीदवारों के लिए एक पद कम कर देता है।",
          "ਇਸ ਤਰ੍ਹਾਂ ਭਰੀ ਗਈ ਹਰ ਅਸਾਮੀ ਨਿਯਮਤ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਯੋਗਤਾ ਦੇ ਆਧਾਰ 'ਤੇ ਮੁਕਾਬਲਾ ਕਰਨ ਵਾਲੇ ਉਮੀਦਵਾਰਾਂ ਲਈ ਇੱਕ ਅਸਾਮੀ ਘਟਾ ਦਿੰਦੀ ਹੈ।",
        ),
        why: t(
          "Fairness to other job seekers is a real concern, so the point deserves weight even though it does not settle the issue alone.",
          "अन्य नौकरी चाहने वालों के प्रति न्याय एक वास्तविक चिंता है, इसलिए यह बात महत्व रखती है, भले ही अकेले इससे मुद्दा तय न हो।",
          "ਹੋਰ ਨੌਕਰੀ ਲੱਭਣ ਵਾਲਿਆਂ ਨਾਲ ਨਿਆਂ ਇੱਕ ਅਸਲ ਚਿੰਤਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਗੱਲ ਅਹਿਮੀਅਤ ਰੱਖਦੀ ਹੈ, ਭਾਵੇਂ ਇਕੱਲੀ ਇਸ ਨਾਲ ਮੁੱਦਾ ਤੈਅ ਨਾ ਹੋਵੇ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Assured jobs would encourage more young people, especially from poor families, to take up sport seriously.",
          "पक्की नौकरी का भरोसा अधिक युवाओं, विशेषकर गरीब परिवारों के युवाओं, को खेलों को गंभीरता से अपनाने के लिए प्रेरित करेगा।",
          "ਪੱਕੀ ਨੌਕਰੀ ਦਾ ਭਰੋਸਾ ਵੱਧ ਨੌਜਵਾਨਾਂ, ਖ਼ਾਸ ਕਰਕੇ ਗ਼ਰੀਬ ਪਰਿਵਾਰਾਂ ਦੇ ਨੌਜਵਾਨਾਂ, ਨੂੰ ਖੇਡਾਂ ਨੂੰ ਗੰਭੀਰਤਾ ਨਾਲ ਅਪਣਾਉਣ ਲਈ ਪ੍ਰੇਰਿਤ ਕਰੇਗਾ।",
        ),
        why: t(
          "It shows a clear public benefit: young people who fear an uncertain future would be more willing to choose sport.",
          "यह एक स्पष्ट सार्वजनिक लाभ बताता है: अनिश्चित भविष्य से डरने वाले युवा खेल चुनने के लिए अधिक तैयार होंगे।",
          "ਇਹ ਇੱਕ ਸਾਫ਼ ਜਨਤਕ ਲਾਭ ਦੱਸਦਾ ਹੈ: ਅਨਿਸ਼ਚਿਤ ਭਵਿੱਖ ਤੋਂ ਡਰਨ ਵਾਲੇ ਨੌਜਵਾਨ ਖੇਡ ਚੁਣਨ ਲਈ ਵੱਧ ਤਿਆਰ ਹੋਣਗੇ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Sportspersons are not clever enough to handle office work.",
          "खिलाड़ी कार्यालय का काम संभालने लायक बुद्धिमान नहीं होते।",
          "ਖਿਡਾਰੀ ਦਫ਼ਤਰ ਦਾ ਕੰਮ ਸੰਭਾਲਣ ਜੋਗੇ ਸਮਝਦਾਰ ਨਹੀਂ ਹੁੰਦੇ।",
        ),
        why: t(
          "It is a stereotype about a whole group, with no basis in fact.",
          "यह एक पूरे वर्ग के बारे में रूढ़िवादी धारणा है, जिसका कोई तथ्यात्मक आधार नहीं।",
          "ਇਹ ਇੱਕ ਪੂਰੇ ਵਰਗ ਬਾਰੇ ਘਿਸੀ-ਪਿਟੀ ਧਾਰਨਾ ਹੈ, ਜਿਸ ਦਾ ਕੋਈ ਤੱਥਾਂ ਵਾਲਾ ਆਧਾਰ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL005-MONUMENT-FEE",
    ql: "ARG-QL-005",
    difficulty: "MEDIUM",
    issue: t(
      "Should foreign tourists be charged a higher entry fee than Indian citizens at national monuments?",
      "क्या राष्ट्रीय स्मारकों पर विदेशी पर्यटकों से भारतीय नागरिकों की तुलना में अधिक प्रवेश शुल्क लिया जाना चाहिए?",
      "ਕੀ ਰਾਸ਼ਟਰੀ ਸਮਾਰਕਾਂ 'ਤੇ ਵਿਦੇਸ਼ੀ ਸੈਲਾਨੀਆਂ ਤੋਂ ਭਾਰਤੀ ਨਾਗਰਿਕਾਂ ਨਾਲੋਂ ਵੱਧ ਦਾਖ਼ਲਾ ਫ਼ੀਸ ਲਈ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Indian citizens already pay for the upkeep of these monuments through their taxes, so a lower fee for them is fair.",
          "भारतीय नागरिक इन स्मारकों के रख-रखाव का खर्च पहले से ही अपने करों के माध्यम से देते हैं, इसलिए उनके लिए कम शुल्क उचित है।",
          "ਭਾਰਤੀ ਨਾਗਰਿਕ ਇਨ੍ਹਾਂ ਸਮਾਰਕਾਂ ਦੀ ਸਾਂਭ-ਸੰਭਾਲ ਦਾ ਖ਼ਰਚਾ ਪਹਿਲਾਂ ਹੀ ਆਪਣੇ ਟੈਕਸਾਂ ਰਾਹੀਂ ਦਿੰਦੇ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਲਈ ਘੱਟ ਫ਼ੀਸ ਵਾਜਬ ਹੈ।",
        ),
        why: t(
          "It gives a fair principle for the difference: those who already pay through taxes should not pay the full cost again.",
          "यह अंतर के लिए एक उचित सिद्धांत देता है: जो करों के माध्यम से पहले ही भुगतान करते हैं, उनसे दोबारा पूरा खर्च नहीं लिया जाना चाहिए।",
          "ਇਹ ਫ਼ਰਕ ਲਈ ਇੱਕ ਵਾਜਬ ਸਿਧਾਂਤ ਦਿੰਦਾ ਹੈ: ਜੋ ਟੈਕਸਾਂ ਰਾਹੀਂ ਪਹਿਲਾਂ ਹੀ ਭੁਗਤਾਨ ਕਰਦੇ ਹਨ, ਉਨ੍ਹਾਂ ਤੋਂ ਦੁਬਾਰਾ ਪੂਰਾ ਖ਼ਰਚਾ ਨਹੀਂ ਲਿਆ ਜਾਣਾ ਚਾਹੀਦਾ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "All foreigners are rich and can pay any amount.",
          "सभी विदेशी अमीर होते हैं और कितनी भी राशि दे सकते हैं।",
          "ਸਾਰੇ ਵਿਦੇਸ਼ੀ ਅਮੀਰ ਹੁੰਦੇ ਹਨ ਅਤੇ ਕਿੰਨੀ ਵੀ ਰਕਮ ਦੇ ਸਕਦੇ ਹਨ।",
        ),
        why: t(
          "It is a stereotype; foreign visitors differ widely in what they can afford.",
          "यह एक रूढ़िवादी धारणा है; विदेशी पर्यटकों की भुगतान क्षमता में बहुत अंतर होता है।",
          "ਇਹ ਇੱਕ ਘਿਸੀ-ਪਿਟੀ ਧਾਰਨਾ ਹੈ; ਵਿਦੇਸ਼ੀ ਸੈਲਾਨੀਆਂ ਦੀ ਭੁਗਤਾਨ ਸਮਰੱਥਾ ਵਿੱਚ ਬਹੁਤ ਫ਼ਰਕ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Foreign tourists will feel insulted and will never visit India again.",
          "विदेशी पर्यटक अपमानित महसूस करेंगे और फिर कभी भारत नहीं आएँगे।",
          "ਵਿਦੇਸ਼ੀ ਸੈਲਾਨੀ ਬੇਇੱਜ਼ਤੀ ਮਹਿਸੂਸ ਕਰਨਗੇ ਅਤੇ ਫਿਰ ਕਦੇ ਭਾਰਤ ਨਹੀਂ ਆਉਣਗੇ।",
        ),
        why: t(
          "It is an emotional and extreme prediction; a difference in fees is unlikely to stop all foreign visitors.",
          "यह एक भावनात्मक और अतिवादी भविष्यवाणी है; शुल्क के अंतर से सभी विदेशी पर्यटकों का आना बंद होना संभव नहीं लगता।",
          "ਇਹ ਇੱਕ ਭਾਵਨਾਤਮਕ ਅਤੇ ਹੱਦੋਂ ਵੱਧ ਭਵਿੱਖਬਾਣੀ ਹੈ; ਫ਼ੀਸ ਦੇ ਫ਼ਰਕ ਨਾਲ ਸਾਰੇ ਵਿਦੇਸ਼ੀ ਸੈਲਾਨੀਆਂ ਦਾ ਆਉਣਾ ਬੰਦ ਹੋਣਾ ਸੰਭਵ ਨਹੀਂ ਲੱਗਦਾ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Monuments belong to all humanity, so nobody should pay any fee at all.",
          "स्मारक पूरी मानवता की धरोहर हैं, इसलिए किसी से भी कोई शुल्क नहीं लिया जाना चाहिए।",
          "ਸਮਾਰਕ ਸਾਰੀ ਮਨੁੱਖਤਾ ਦੀ ਵਿਰਾਸਤ ਹਨ, ਇਸ ਲਈ ਕਿਸੇ ਤੋਂ ਵੀ ਕੋਈ ਫ਼ੀਸ ਨਹੀਂ ਲਈ ਜਾਣੀ ਚਾਹੀਦੀ।",
        ),
        why: t(
          "It goes to an extreme and ignores that the upkeep of monuments costs money; it says nothing on whether different fees are fair.",
          "यह अति पर पहुँच जाता है और भूल जाता है कि स्मारकों के रख-रखाव में पैसा लगता है; यह अलग-अलग शुल्क के उचित होने पर कुछ नहीं कहता।",
          "ਇਹ ਹੱਦ ਪਾਰ ਕਰ ਜਾਂਦਾ ਹੈ ਅਤੇ ਭੁੱਲ ਜਾਂਦਾ ਹੈ ਕਿ ਸਮਾਰਕਾਂ ਦੀ ਸਾਂਭ-ਸੰਭਾਲ 'ਤੇ ਪੈਸਾ ਲੱਗਦਾ ਹੈ; ਇਹ ਵੱਖ-ਵੱਖ ਫ਼ੀਸਾਂ ਦੇ ਵਾਜਬ ਹੋਣ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL005-RATION-ANYWHERE",
    ql: "ARG-QL-005",
    difficulty: "MEDIUM",
    issue: t(
      "Should a ration card be usable at any ration shop in the country?",
      "क्या राशन कार्ड को देश की किसी भी राशन दुकान पर उपयोग करने की अनुमति दी जानी चाहिए?",
      "ਕੀ ਰਾਸ਼ਨ ਕਾਰਡ ਨੂੰ ਦੇਸ਼ ਦੀ ਕਿਸੇ ਵੀ ਰਾਸ਼ਨ ਦੀ ਦੁਕਾਨ 'ਤੇ ਵਰਤਣ ਦੀ ਇਜਾਜ਼ਤ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "NO",
        strong: false,
        text: t(
          "Workers should stay in their own states instead of moving elsewhere for work.",
          "श्रमिकों को काम के लिए बाहर जाने के बजाय अपने ही राज्य में रहना चाहिए।",
          "ਮਜ਼ਦੂਰਾਂ ਨੂੰ ਕੰਮ ਲਈ ਬਾਹਰ ਜਾਣ ਦੀ ਥਾਂ ਆਪਣੇ ਹੀ ਰਾਜ ਵਿੱਚ ਰਹਿਣਾ ਚਾਹੀਦਾ ਹੈ।",
        ),
        why: t(
          "It is a prejudiced view that ignores people's right to work anywhere in the country, and it says nothing about their food.",
          "यह एक पूर्वाग्रह भरा विचार है जो देश में कहीं भी काम करने के लोगों के अधिकार की अनदेखी करता है, और उनके भोजन के बारे में कुछ नहीं कहता।",
          "ਇਹ ਇੱਕ ਪੱਖਪਾਤ ਭਰਿਆ ਵਿਚਾਰ ਹੈ ਜੋ ਦੇਸ਼ ਵਿੱਚ ਕਿਤੇ ਵੀ ਕੰਮ ਕਰਨ ਦੇ ਲੋਕਾਂ ਦੇ ਹੱਕ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰਦਾ ਹੈ, ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਭੋਜਨ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Workers who move to other states for work would not lose the food grains they are entitled to.",
          "काम के लिए दूसरे राज्यों में जाने वाले श्रमिक अपने हक़ का अनाज नहीं खोएँगे।",
          "ਕੰਮ ਲਈ ਦੂਜੇ ਰਾਜਾਂ ਵਿੱਚ ਜਾਣ ਵਾਲੇ ਮਜ਼ਦੂਰ ਆਪਣੇ ਹੱਕ ਦਾ ਅਨਾਜ ਨਹੀਂ ਗੁਆਉਣਗੇ।",
        ),
        why: t(
          "It protects the right of poor migrant families to food, which is a serious public concern.",
          "यह गरीब प्रवासी परिवारों के भोजन के अधिकार की रक्षा करता है, जो एक गंभीर सार्वजनिक विषय है।",
          "ਇਹ ਗ਼ਰੀਬ ਪਰਵਾਸੀ ਪਰਿਵਾਰਾਂ ਦੇ ਭੋਜਨ ਦੇ ਹੱਕ ਦੀ ਰਾਖੀ ਕਰਦਾ ਹੈ, ਜੋ ਇੱਕ ਗੰਭੀਰ ਜਨਤਕ ਮਸਲਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Families could go to another shop if their local dealer cheats them or keeps the shop closed.",
          "यदि स्थानीय दुकानदार धोखा दे या दुकान बंद रखे तो परिवार किसी दूसरी दुकान पर जा सकेंगे।",
          "ਜੇ ਸਥਾਨਕ ਦੁਕਾਨਦਾਰ ਧੋਖਾ ਦੇਵੇ ਜਾਂ ਦੁਕਾਨ ਬੰਦ ਰੱਖੇ ਤਾਂ ਪਰਿਵਾਰ ਕਿਸੇ ਹੋਰ ਦੁਕਾਨ 'ਤੇ ਜਾ ਸਕਣਗੇ।",
        ),
        why: t(
          "Having a choice protects card holders from being cheated, a real gain for poor families.",
          "विकल्प मिलने से कार्डधारक धोखे से बचेंगे, जो गरीब परिवारों के लिए एक वास्तविक लाभ है।",
          "ਚੋਣ ਮਿਲਣ ਨਾਲ ਕਾਰਡ ਧਾਰਕ ਧੋਖੇ ਤੋਂ ਬਚਣਗੇ, ਜੋ ਗ਼ਰੀਬ ਪਰਿਵਾਰਾਂ ਲਈ ਇੱਕ ਅਸਲ ਲਾਭ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Ration shopkeepers do not like having to learn new rules.",
          "राशन दुकानदारों को नए नियम सीखना पसंद नहीं है।",
          "ਰਾਸ਼ਨ ਦੁਕਾਨਦਾਰਾਂ ਨੂੰ ਨਵੇਂ ਨਿਯਮ ਸਿੱਖਣਾ ਪਸੰਦ ਨਹੀਂ।",
        ),
        why: t(
          "The dislike of shopkeepers is a minor matter compared with the food needs of poor families.",
          "दुकानदारों की नापसंदगी गरीब परिवारों की भोजन की ज़रूरत के सामने एक छोटी बात है।",
          "ਦੁਕਾਨਦਾਰਾਂ ਦੀ ਨਾਪਸੰਦਗੀ ਗ਼ਰੀਬ ਪਰਿਵਾਰਾਂ ਦੀ ਭੋਜਨ ਦੀ ਲੋੜ ਸਾਹਮਣੇ ਇੱਕ ਛੋਟੀ ਗੱਲ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL005-WOMEN-FREE-BUS",
    ql: "ARG-QL-005",
    difficulty: "HARD",
    issue: t(
      "Should all women be allowed to travel free in city buses?",
      "क्या सभी महिलाओं को शहरी बसों में मुफ़्त यात्रा की सुविधा दी जानी चाहिए?",
      "ਕੀ ਸਾਰੀਆਂ ਔਰਤਾਂ ਨੂੰ ਸ਼ਹਿਰੀ ਬੱਸਾਂ ਵਿੱਚ ਮੁਫ਼ਤ ਸਫ਼ਰ ਦੀ ਸਹੂਲਤ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Many working women from poor families spend a large share of their small wages on daily bus fares.",
          "गरीब परिवारों की बहुत-सी कामकाजी महिलाएँ अपनी थोड़ी-सी मज़दूरी का बड़ा भाग रोज़ के बस किराए पर खर्च करती हैं।",
          "ਗ਼ਰੀਬ ਪਰਿਵਾਰਾਂ ਦੀਆਂ ਬਹੁਤ ਸਾਰੀਆਂ ਕੰਮਕਾਜੀ ਔਰਤਾਂ ਆਪਣੀ ਥੋੜ੍ਹੀ ਜਿਹੀ ਮਜ਼ਦੂਰੀ ਦਾ ਵੱਡਾ ਹਿੱਸਾ ਰੋਜ਼ ਦੇ ਬੱਸ ਕਿਰਾਏ 'ਤੇ ਖ਼ਰਚ ਕਰਦੀਆਂ ਹਨ।",
        ),
        why: t(
          "It shows a real burden on low-paid women that free travel directly removes, helping them to keep working.",
          "यह कम वेतन वाली महिलाओं पर एक वास्तविक बोझ दिखाता है, जिसे मुफ़्त यात्रा सीधे हटाती है और उन्हें काम जारी रखने में मदद करती है।",
          "ਇਹ ਘੱਟ ਤਨਖ਼ਾਹ ਵਾਲੀਆਂ ਔਰਤਾਂ 'ਤੇ ਇੱਕ ਅਸਲ ਬੋਝ ਦਿਖਾਉਂਦਾ ਹੈ, ਜਿਸ ਨੂੰ ਮੁਫ਼ਤ ਸਫ਼ਰ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਹਟਾਉਂਦਾ ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਕੰਮ ਜਾਰੀ ਰੱਖਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Men always have enough money, so only women need such help.",
          "पुरुषों के पास सदा पर्याप्त पैसा होता है, इसलिए केवल महिलाओं को ही ऐसी सहायता चाहिए।",
          "ਮਰਦਾਂ ਕੋਲ ਹਮੇਸ਼ਾ ਲੋੜੀਂਦਾ ਪੈਸਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਔਰਤਾਂ ਨੂੰ ਹੀ ਅਜਿਹੀ ਮਦਦ ਦੀ ਲੋੜ ਹੈ।",
        ),
        why: t(
          "It is a stereotype with no basis; many men are also poor, so it gives no sound reason.",
          "यह एक निराधार रूढ़िवादी धारणा है; बहुत से पुरुष भी गरीब हैं, इसलिए यह कोई ठोस कारण नहीं देता।",
          "ਇਹ ਇੱਕ ਬੇਬੁਨਿਆਦ ਘਿਸੀ-ਪਿਟੀ ਧਾਰਨਾ ਹੈ; ਬਹੁਤ ਸਾਰੇ ਮਰਦ ਵੀ ਗ਼ਰੀਬ ਹਨ, ਇਸ ਲਈ ਇਹ ਕੋਈ ਠੋਸ ਕਾਰਨ ਨਹੀਂ ਦਿੰਦਾ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Buses will fill up with women making needless trips just because travel is free.",
          "यात्रा मुफ़्त होने के कारण बसें बेवजह घूमने वाली महिलाओं से भर जाएँगी।",
          "ਸਫ਼ਰ ਮੁਫ਼ਤ ਹੋਣ ਕਾਰਨ ਬੱਸਾਂ ਬਿਨਾਂ ਵਜ੍ਹਾ ਘੁੰਮਣ ਵਾਲੀਆਂ ਔਰਤਾਂ ਨਾਲ ਭਰ ਜਾਣਗੀਆਂ।",
        ),
        why: t(
          "It is a prejudiced assumption about why women travel, with no evidence to support it.",
          "यह महिलाओं की यात्रा के कारणों के बारे में एक पूर्वाग्रह भरी धारणा है, जिसका कोई प्रमाण नहीं।",
          "ਇਹ ਔਰਤਾਂ ਦੇ ਸਫ਼ਰ ਦੇ ਕਾਰਨਾਂ ਬਾਰੇ ਇੱਕ ਪੱਖਪਾਤ ਭਰੀ ਧਾਰਨਾ ਹੈ, ਜਿਸ ਦਾ ਕੋਈ ਸਬੂਤ ਨਹੀਂ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Free travel for all women, including those who can easily pay, uses public money that could run more buses for everyone.",
          "सभी महिलाओं को, उन्हें भी जो आसानी से किराया दे सकती हैं, मुफ़्त यात्रा देने में वह सार्वजनिक धन खर्च होगा जिससे सबके लिए अधिक बसें चलाई जा सकती थीं।",
          "ਸਾਰੀਆਂ ਔਰਤਾਂ ਨੂੰ, ਉਨ੍ਹਾਂ ਨੂੰ ਵੀ ਜੋ ਆਸਾਨੀ ਨਾਲ ਕਿਰਾਇਆ ਦੇ ਸਕਦੀਆਂ ਹਨ, ਮੁਫ਼ਤ ਸਫ਼ਰ ਦੇਣ 'ਤੇ ਉਹ ਸਰਕਾਰੀ ਪੈਸਾ ਖ਼ਰਚ ਹੋਵੇਗਾ ਜਿਸ ਨਾਲ ਸਾਰਿਆਂ ਲਈ ਵੱਧ ਬੱਸਾਂ ਚਲਾਈਆਂ ਜਾ ਸਕਦੀਆਂ ਸਨ।",
        ),
        why: t(
          "It raises a fair point about using limited public money well, since the benefit also goes to those who do not need it.",
          "यह सीमित सार्वजनिक धन के सही उपयोग पर उचित प्रश्न उठाता है, क्योंकि लाभ उन्हें भी मिलेगा जिन्हें इसकी आवश्यकता नहीं।",
          "ਇਹ ਸੀਮਤ ਸਰਕਾਰੀ ਪੈਸੇ ਦੀ ਸਹੀ ਵਰਤੋਂ ਬਾਰੇ ਵਾਜਬ ਸਵਾਲ ਉਠਾਉਂਦਾ ਹੈ, ਕਿਉਂਕਿ ਲਾਭ ਉਨ੍ਹਾਂ ਨੂੰ ਵੀ ਮਿਲੇਗਾ ਜਿਨ੍ਹਾਂ ਨੂੰ ਇਸ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL005-PRIVATE-SCHOOL-SEATS",
    ql: "ARG-QL-005",
    difficulty: "HARD",
    issue: t(
      "Should private schools be required to admit children from poor families free of cost on one-fourth of their seats?",
      "क्या निजी विद्यालयों के लिए अपने एक-चौथाई स्थानों पर गरीब परिवारों के बच्चों को निःशुल्क प्रवेश देना अनिवार्य होना चाहिए?",
      "ਕੀ ਨਿੱਜੀ ਸਕੂਲਾਂ ਲਈ ਆਪਣੀਆਂ ਇੱਕ-ਚੌਥਾਈ ਥਾਵਾਂ 'ਤੇ ਗ਼ਰੀਬ ਪਰਿਵਾਰਾਂ ਦੇ ਬੱਚਿਆਂ ਨੂੰ ਮੁਫ਼ਤ ਦਾਖ਼ਲਾ ਦੇਣਾ ਲਾਜ਼ਮੀ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "Rich children will automatically become kind and humble once poor children sit beside them.",
          "गरीब बच्चों के साथ बैठते ही अमीर बच्चे अपने-आप दयालु और विनम्र बन जाएँगे।",
          "ਗ਼ਰੀਬ ਬੱਚਿਆਂ ਨਾਲ ਬੈਠਦਿਆਂ ਹੀ ਅਮੀਰ ਬੱਚੇ ਆਪਣੇ ਆਪ ਦਿਆਲੂ ਅਤੇ ਨਿਮਰ ਬਣ ਜਾਣਗੇ।",
        ),
        why: t(
          "It is an exaggerated claim; sitting together may help, but it cannot by itself change every child's nature.",
          "यह बढ़ा-चढ़ाकर किया गया दावा है; साथ बैठना मदद कर सकता है, पर अपने-आप हर बच्चे का स्वभाव नहीं बदल सकता।",
          "ਇਹ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤਾ ਦਾਅਵਾ ਹੈ; ਇਕੱਠੇ ਬੈਠਣਾ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ, ਪਰ ਆਪਣੇ ਆਪ ਹਰ ਬੱਚੇ ਦਾ ਸੁਭਾਅ ਨਹੀਂ ਬਦਲ ਸਕਦਾ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Poor children would get a chance at good schooling that their parents could never afford.",
          "गरीब बच्चों को अच्छी पढ़ाई का वह अवसर मिलेगा जिसका खर्च उनके माता-पिता कभी नहीं उठा सकते।",
          "ਗ਼ਰੀਬ ਬੱਚਿਆਂ ਨੂੰ ਚੰਗੀ ਪੜ੍ਹਾਈ ਦਾ ਉਹ ਮੌਕਾ ਮਿਲੇਗਾ ਜਿਸ ਦਾ ਖ਼ਰਚਾ ਉਨ੍ਹਾਂ ਦੇ ਮਾਪੇ ਕਦੇ ਨਹੀਂ ਚੁੱਕ ਸਕਦੇ।",
        ),
        why: t(
          "Equal opportunity in education for poor children is an important public interest that the rule directly serves.",
          "गरीब बच्चों के लिए शिक्षा में समान अवसर एक महत्वपूर्ण सार्वजनिक हित है, जिसे यह नियम सीधे पूरा करता है।",
          "ਗ਼ਰੀਬ ਬੱਚਿਆਂ ਲਈ ਸਿੱਖਿਆ ਵਿੱਚ ਬਰਾਬਰ ਮੌਕਾ ਇੱਕ ਅਹਿਮ ਜਨਤਕ ਹਿੱਤ ਹੈ, ਜਿਸ ਨੂੰ ਇਹ ਨਿਯਮ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਪੂਰਾ ਕਰਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Private schools run on fees, so unless the state repays the cost of the free seats, it falls on the school or on other parents.",
          "निजी विद्यालय शुल्क से चलते हैं, इसलिए यदि सरकार इन निःशुल्क स्थानों का खर्च नहीं लौटाती, तो वह विद्यालय या दूसरे अभिभावकों पर पड़ेगा।",
          "ਨਿੱਜੀ ਸਕੂਲ ਫ਼ੀਸਾਂ ਨਾਲ ਚੱਲਦੇ ਹਨ, ਇਸ ਲਈ ਜੇ ਸਰਕਾਰ ਇਨ੍ਹਾਂ ਮੁਫ਼ਤ ਥਾਵਾਂ ਦਾ ਖ਼ਰਚਾ ਵਾਪਸ ਨਹੀਂ ਕਰਦੀ, ਤਾਂ ਉਹ ਸਕੂਲ ਜਾਂ ਦੂਜੇ ਮਾਪਿਆਂ 'ਤੇ ਪਵੇਗਾ।",
        ),
        why: t(
          "It points to a real and fair concern about who bears the cost, which affects the schools and other families.",
          "यह एक वास्तविक और उचित चिंता बताता है कि खर्च कौन उठाएगा, जिसका असर विद्यालयों और दूसरे परिवारों पर पड़ता है।",
          "ਇਹ ਇੱਕ ਅਸਲ ਅਤੇ ਵਾਜਬ ਚਿੰਤਾ ਦੱਸਦਾ ਹੈ ਕਿ ਖ਼ਰਚਾ ਕੌਣ ਚੁੱਕੇਗਾ, ਜਿਸ ਦਾ ਅਸਰ ਸਕੂਲਾਂ ਅਤੇ ਦੂਜੇ ਪਰਿਵਾਰਾਂ 'ਤੇ ਪੈਂਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Children from poor homes will spoil the discipline of good schools.",
          "गरीब घरों के बच्चे अच्छे विद्यालयों का अनुशासन बिगाड़ देंगे।",
          "ਗ਼ਰੀਬ ਘਰਾਂ ਦੇ ਬੱਚੇ ਚੰਗੇ ਸਕੂਲਾਂ ਦਾ ਅਨੁਸ਼ਾਸਨ ਵਿਗਾੜ ਦੇਣਗੇ।",
        ),
        why: t(
          "It is a prejudice against poor children, with no basis in fact.",
          "यह गरीब बच्चों के प्रति एक पूर्वाग्रह है, जिसका कोई तथ्यात्मक आधार नहीं।",
          "ਇਹ ਗ਼ਰੀਬ ਬੱਚਿਆਂ ਪ੍ਰਤੀ ਇੱਕ ਪੱਖਪਾਤ ਹੈ, ਜਿਸ ਦਾ ਕੋਈ ਤੱਥਾਂ ਵਾਲਾ ਆਧਾਰ ਨਹੀਂ।",
        ),
      },
    ],
  },
  /* ------------------------------------------------------------ */
  /* ARG-QL-006: alternatives, side effects and false dilemmas     */
  /* ------------------------------------------------------------ */
  {
    id: "ARG2-QL006-HIGHWAY-TREES",
    ql: "ARG-QL-006",
    difficulty: "EASY",
    issue: t(
      "Should old trees along highways be cut down to widen the roads?",
      "क्या राजमार्गों को चौड़ा करने के लिए उनके किनारे लगे पुराने पेड़ काट दिए जाने चाहिए?",
      "ਕੀ ਸ਼ਾਹਰਾਹਾਂ ਨੂੰ ਚੌੜਾ ਕਰਨ ਲਈ ਉਨ੍ਹਾਂ ਦੇ ਕੰਢੇ ਲੱਗੇ ਪੁਰਾਣੇ ਦਰਖ਼ਤ ਕੱਟ ਦਿੱਤੇ ਜਾਣੇ ਚਾਹੀਦੇ ਹਨ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Narrow highways carrying heavy traffic see many accidents, and wider roads would save lives.",
          "भारी यातायात वाले संकरे राजमार्गों पर बहुत दुर्घटनाएँ होती हैं, और चौड़ी सड़कें जानें बचाएँगी।",
          "ਭਾਰੀ ਆਵਾਜਾਈ ਵਾਲੇ ਤੰਗ ਸ਼ਾਹਰਾਹਾਂ 'ਤੇ ਬਹੁਤ ਹਾਦਸੇ ਹੁੰਦੇ ਹਨ, ਅਤੇ ਚੌੜੀਆਂ ਸੜਕਾਂ ਜਾਨਾਂ ਬਚਾਉਣਗੀਆਂ।",
        ),
        why: t(
          "Road safety is a serious public concern, and widening the road directly addresses it.",
          "सड़क सुरक्षा एक गंभीर सार्वजनिक विषय है, और सड़क चौड़ी करना सीधे इसका समाधान करता है।",
          "ਸੜਕ ਸੁਰੱਖਿਆ ਇੱਕ ਗੰਭੀਰ ਜਨਤਕ ਮਸਲਾ ਹੈ, ਅਤੇ ਸੜਕ ਚੌੜੀ ਕਰਨਾ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਇਸ ਦਾ ਹੱਲ ਕਰਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "People have grown used to seeing these trees on their daily journeys.",
          "लोग रोज़ की यात्रा में इन पेड़ों को देखने के आदी हो चुके हैं।",
          "ਲੋਕ ਰੋਜ਼ ਦੇ ਸਫ਼ਰ ਵਿੱਚ ਇਨ੍ਹਾਂ ਦਰਖ਼ਤਾਂ ਨੂੰ ਦੇਖਣ ਦੇ ਆਦੀ ਹੋ ਚੁੱਕੇ ਹਨ।",
        ),
        why: t(
          "Habit alone is not a sound reason when public safety is at stake.",
          "जब सार्वजनिक सुरक्षा का प्रश्न हो, तब केवल आदत कोई ठोस कारण नहीं है।",
          "ਜਦੋਂ ਜਨਤਕ ਸੁਰੱਖਿਆ ਦਾ ਸਵਾਲ ਹੋਵੇ, ਤਦ ਸਿਰਫ਼ ਆਦਤ ਕੋਈ ਠੋਸ ਕਾਰਨ ਨਹੀਂ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Fallen leaves from old trees make the roadside look untidy.",
          "पुराने पेड़ों से गिरी पत्तियाँ सड़क के किनारे को गंदा दिखाती हैं।",
          "ਪੁਰਾਣੇ ਦਰਖ਼ਤਾਂ ਤੋਂ ਡਿੱਗੇ ਪੱਤੇ ਸੜਕ ਦੇ ਕੰਢੇ ਨੂੰ ਗੰਦਾ ਦਿਖਾਉਂਦੇ ਹਨ।",
        ),
        why: t(
          "Untidy leaves are a trivial matter and have nothing to do with the need to widen the road.",
          "पत्तियों से होने वाली गंदगी एक छोटी बात है और इसका सड़क चौड़ी करने की आवश्यकता से कोई संबंध नहीं।",
          "ਪੱਤਿਆਂ ਨਾਲ ਹੋਣ ਵਾਲੀ ਗੰਦਗੀ ਇੱਕ ਛੋਟੀ ਗੱਲ ਹੈ ਅਤੇ ਇਸ ਦਾ ਸੜਕ ਚੌੜੀ ਕਰਨ ਦੀ ਲੋੜ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "In many places the road can be widened on the side away from the trees, so cutting them is not needed.",
          "कई जगहों पर सड़क को पेड़ों से दूर वाली ओर चौड़ा किया जा सकता है, इसलिए उन्हें काटने की आवश्यकता नहीं है।",
          "ਕਈ ਥਾਵਾਂ 'ਤੇ ਸੜਕ ਨੂੰ ਦਰਖ਼ਤਾਂ ਤੋਂ ਦੂਰ ਵਾਲੇ ਪਾਸੇ ਚੌੜਾ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਨੂੰ ਕੱਟਣ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
        why: t(
          "It shows a practical alternative that gives the wider road without losing the trees, so the proposal is not the only way.",
          "यह एक व्यावहारिक विकल्प बताता है जिससे पेड़ खोए बिना सड़क चौड़ी हो सकती है, इसलिए यह प्रस्ताव ही एकमात्र रास्ता नहीं है।",
          "ਇਹ ਇੱਕ ਅਮਲੀ ਬਦਲ ਦੱਸਦਾ ਹੈ ਜਿਸ ਨਾਲ ਦਰਖ਼ਤ ਗੁਆਏ ਬਿਨਾਂ ਸੜਕ ਚੌੜੀ ਹੋ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਇਹ ਤਜਵੀਜ਼ ਹੀ ਇੱਕੋ-ਇੱਕ ਰਸਤਾ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL006-PADDY-BAN",
    ql: "ARG-QL-006",
    difficulty: "EASY",
    issue: t(
      "Should the growing of paddy be completely banned in Punjab to save groundwater?",
      "क्या भूजल बचाने के लिए पंजाब में धान की खेती पर पूरी तरह रोक लगा दी जानी चाहिए?",
      "ਕੀ ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਬਚਾਉਣ ਲਈ ਪੰਜਾਬ ਵਿੱਚ ਝੋਨੇ ਦੀ ਖੇਤੀ 'ਤੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਰੋਕ ਲਾ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "Rice is not the main food of the people of Punjab.",
          "चावल पंजाब के लोगों का मुख्य भोजन नहीं है।",
          "ਚੌਲ ਪੰਜਾਬ ਦੇ ਲੋਕਾਂ ਦਾ ਮੁੱਖ ਭੋਜਨ ਨਹੀਂ ਹਨ।",
        ),
        why: t(
          "Paddy is grown for the whole country and for farmers' income, so what Punjab eats is beside the point.",
          "धान पूरे देश के लिए और किसानों की आय के लिए उगाया जाता है, इसलिए पंजाब के लोग क्या खाते हैं, यह असंगत है।",
          "ਝੋਨਾ ਪੂਰੇ ਦੇਸ਼ ਲਈ ਅਤੇ ਕਿਸਾਨਾਂ ਦੀ ਆਮਦਨ ਲਈ ਉਗਾਇਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਪੰਜਾਬ ਦੇ ਲੋਕ ਕੀ ਖਾਂਦੇ ਹਨ, ਇਹ ਬੇਮਤਲਬ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Most farmers depend on the assured government purchase of paddy, which few other crops enjoy.",
          "अधिकतर किसान धान की पक्की सरकारी ख़रीद पर निर्भर हैं, जो बहुत कम दूसरी फ़सलों को मिलती है।",
          "ਬਹੁਤੇ ਕਿਸਾਨ ਝੋਨੇ ਦੀ ਪੱਕੀ ਸਰਕਾਰੀ ਖ਼ਰੀਦ 'ਤੇ ਨਿਰਭਰ ਹਨ, ਜੋ ਬਹੁਤ ਘੱਟ ਹੋਰ ਫ਼ਸਲਾਂ ਨੂੰ ਮਿਲਦੀ ਹੈ।",
        ),
        why: t(
          "A sudden ban would badly hurt farmers' income, a serious side effect when no assured market exists for other crops.",
          "अचानक रोक से किसानों की आय को भारी नुकसान होगा; जब दूसरी फ़सलों का पक्का बाज़ार न हो, तो यह एक गंभीर दुष्प्रभाव है।",
          "ਅਚਾਨਕ ਰੋਕ ਨਾਲ ਕਿਸਾਨਾਂ ਦੀ ਆਮਦਨ ਨੂੰ ਭਾਰੀ ਨੁਕਸਾਨ ਹੋਵੇਗਾ; ਜਦੋਂ ਹੋਰ ਫ਼ਸਲਾਂ ਦੀ ਪੱਕੀ ਮੰਡੀ ਨਾ ਹੋਵੇ, ਤਾਂ ਇਹ ਇੱਕ ਗੰਭੀਰ ਮਾੜਾ ਅਸਰ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Once paddy is banned, all the water problems of Punjab will be solved for ever.",
          "धान पर रोक लगते ही पंजाब की पानी की सारी समस्याएँ सदा के लिए हल हो जाएँगी।",
          "ਝੋਨੇ 'ਤੇ ਰੋਕ ਲੱਗਦਿਆਂ ਹੀ ਪੰਜਾਬ ਦੀਆਂ ਪਾਣੀ ਦੀਆਂ ਸਾਰੀਆਂ ਸਮੱਸਿਆਵਾਂ ਸਦਾ ਲਈ ਹੱਲ ਹੋ ਜਾਣਗੀਆਂ।",
        ),
        why: t(
          "It is an exaggerated claim; water problems have several causes and no single step can end them all.",
          "यह बढ़ा-चढ़ाकर किया गया दावा है; पानी की समस्याओं के कई कारण हैं और कोई एक कदम उन सबको समाप्त नहीं कर सकता।",
          "ਇਹ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤਾ ਦਾਅਵਾ ਹੈ; ਪਾਣੀ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ ਦੇ ਕਈ ਕਾਰਨ ਹਨ ਅਤੇ ਕੋਈ ਇੱਕ ਕਦਮ ਉਨ੍ਹਾਂ ਸਾਰੀਆਂ ਨੂੰ ਖ਼ਤਮ ਨਹੀਂ ਕਰ ਸਕਦਾ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Water use can be cut sharply by sowing paddy later and by direct seeding, without a complete ban.",
          "धान की बुआई देर से करके और सीधी बिजाई से, पूरी रोक लगाए बिना ही, पानी की खपत बहुत घटाई जा सकती है।",
          "ਝੋਨੇ ਦੀ ਲੁਆਈ ਦੇਰ ਨਾਲ ਕਰਕੇ ਅਤੇ ਸਿੱਧੀ ਬਿਜਾਈ ਨਾਲ, ਪੂਰੀ ਰੋਕ ਲਾਏ ਬਿਨਾਂ ਹੀ, ਪਾਣੀ ਦੀ ਖਪਤ ਬਹੁਤ ਘਟਾਈ ਜਾ ਸਕਦੀ ਹੈ।",
        ),
        why: t(
          "It shows a milder alternative that saves water without the harm of a total ban.",
          "यह एक नरम विकल्प बताता है जो पूरी रोक के नुकसान के बिना पानी बचाता है।",
          "ਇਹ ਇੱਕ ਨਰਮ ਬਦਲ ਦੱਸਦਾ ਹੈ ਜੋ ਪੂਰੀ ਰੋਕ ਦੇ ਨੁਕਸਾਨ ਤੋਂ ਬਿਨਾਂ ਪਾਣੀ ਬਚਾਉਂਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL006-SMALL-SCHOOLS",
    ql: "ARG-QL-006",
    difficulty: "MEDIUM",
    issue: t(
      "Should government schools with fewer than twenty students be merged with larger schools nearby?",
      "क्या बीस से कम विद्यार्थियों वाले सरकारी विद्यालयों को पास के बड़े विद्यालयों में मिला दिया जाना चाहिए?",
      "ਕੀ ਵੀਹ ਤੋਂ ਘੱਟ ਵਿਦਿਆਰਥੀਆਂ ਵਾਲੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਨੂੰ ਨੇੜਲੇ ਵੱਡੇ ਸਕੂਲਾਂ ਵਿੱਚ ਮਿਲਾ ਦਿੱਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "In such schools one teacher often teaches all classes together, while a larger school can give each class its own teacher.",
          "ऐसे विद्यालयों में प्रायः एक ही अध्यापक सभी कक्षाओं को एक साथ पढ़ाता है, जबकि बड़ा विद्यालय हर कक्षा को अलग अध्यापक दे सकता है।",
          "ਅਜਿਹੇ ਸਕੂਲਾਂ ਵਿੱਚ ਅਕਸਰ ਇੱਕੋ ਅਧਿਆਪਕ ਸਾਰੀਆਂ ਜਮਾਤਾਂ ਨੂੰ ਇਕੱਠਿਆਂ ਪੜ੍ਹਾਉਂਦਾ ਹੈ, ਜਦਕਿ ਵੱਡਾ ਸਕੂਲ ਹਰ ਜਮਾਤ ਨੂੰ ਵੱਖਰਾ ਅਧਿਆਪਕ ਦੇ ਸਕਦਾ ਹੈ।",
        ),
        why: t(
          "It shows how merging would directly improve the quality of teaching that children receive.",
          "यह दिखाता है कि विलय से बच्चों को मिलने वाली पढ़ाई की गुणवत्ता सीधे कैसे सुधरेगी।",
          "ਇਹ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਰਲੇਵੇਂ ਨਾਲ ਬੱਚਿਆਂ ਨੂੰ ਮਿਲਣ ਵਾਲੀ ਪੜ੍ਹਾਈ ਦਾ ਮਿਆਰ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਕਿਵੇਂ ਸੁਧਰੇਗਾ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Young children, especially girls, may stop going to school if they must walk several kilometres to the next village.",
          "यदि छोटे बच्चों, विशेषकर लड़कियों, को कई किलोमीटर चलकर अगले गाँव जाना पड़े तो वे विद्यालय जाना छोड़ सकते हैं।",
          "ਜੇ ਛੋਟੇ ਬੱਚਿਆਂ, ਖ਼ਾਸ ਕਰਕੇ ਕੁੜੀਆਂ, ਨੂੰ ਕਈ ਕਿਲੋਮੀਟਰ ਤੁਰ ਕੇ ਅਗਲੇ ਪਿੰਡ ਜਾਣਾ ਪਵੇ ਤਾਂ ਉਹ ਸਕੂਲ ਜਾਣਾ ਛੱਡ ਸਕਦੇ ਹਨ।",
        ),
        why: t(
          "It points to a serious side effect: some children could lose schooling altogether.",
          "यह एक गंभीर दुष्प्रभाव की ओर इशारा करता है: कुछ बच्चों की पढ़ाई पूरी तरह छूट सकती है।",
          "ਇਹ ਇੱਕ ਗੰਭੀਰ ਮਾੜੇ ਅਸਰ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ: ਕੁਝ ਬੱਚਿਆਂ ਦੀ ਪੜ੍ਹਾਈ ਪੂਰੀ ਤਰ੍ਹਾਂ ਛੁੱਟ ਸਕਦੀ ਹੈ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Either these small schools are closed or the state's whole education budget will run out.",
          "या तो ये छोटे विद्यालय बंद किए जाएँ, नहीं तो राज्य का पूरा शिक्षा बजट समाप्त हो जाएगा।",
          "ਜਾਂ ਤਾਂ ਇਹ ਛੋਟੇ ਸਕੂਲ ਬੰਦ ਕੀਤੇ ਜਾਣ, ਨਹੀਂ ਤਾਂ ਰਾਜ ਦਾ ਸਾਰਾ ਸਿੱਖਿਆ ਬਜਟ ਖ਼ਤਮ ਹੋ ਜਾਵੇਗਾ।",
        ),
        why: t(
          "It is a false choice between two extremes; small schools are only a part of the budget, and other savings are possible.",
          "यह दो अतियों के बीच एक झूठा चुनाव है; छोटे विद्यालय बजट का केवल एक भाग हैं, और दूसरी बचत भी संभव है।",
          "ਇਹ ਦੋ ਹੱਦਾਂ ਵਿਚਕਾਰ ਇੱਕ ਝੂਠੀ ਚੋਣ ਹੈ; ਛੋਟੇ ਸਕੂਲ ਬਜਟ ਦਾ ਸਿਰਫ਼ ਇੱਕ ਹਿੱਸਾ ਹਨ, ਅਤੇ ਹੋਰ ਬੱਚਤ ਵੀ ਸੰਭਵ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Villagers feel proud of having a school building in their own village.",
          "गाँव वालों को अपने गाँव में विद्यालय का भवन होने पर गर्व होता है।",
          "ਪਿੰਡ ਵਾਲਿਆਂ ਨੂੰ ਆਪਣੇ ਪਿੰਡ ਵਿੱਚ ਸਕੂਲ ਦੀ ਇਮਾਰਤ ਹੋਣ 'ਤੇ ਮਾਣ ਹੁੰਦਾ ਹੈ।",
        ),
        why: t(
          "Pride in a building is a feeling, not a reason based on the children's education.",
          "किसी भवन पर गर्व एक भावना है, बच्चों की पढ़ाई पर आधारित कारण नहीं।",
          "ਕਿਸੇ ਇਮਾਰਤ 'ਤੇ ਮਾਣ ਇੱਕ ਭਾਵਨਾ ਹੈ, ਬੱਚਿਆਂ ਦੀ ਪੜ੍ਹਾਈ 'ਤੇ ਆਧਾਰਿਤ ਕਾਰਨ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL006-LICENCE-AGE",
    ql: "ARG-QL-006",
    difficulty: "MEDIUM",
    issue: t(
      "Should the minimum age for getting a driving licence be raised from eighteen to twenty-one?",
      "क्या ड्राइविंग लाइसेंस पाने की न्यूनतम आयु अठारह से बढ़ाकर इक्कीस वर्ष कर दी जानी चाहिए?",
      "ਕੀ ਡਰਾਈਵਿੰਗ ਲਾਇਸੈਂਸ ਲੈਣ ਦੀ ਘੱਟੋ-ਘੱਟ ਉਮਰ ਅਠਾਰਾਂ ਤੋਂ ਵਧਾ ਕੇ ਇੱਕੀ ਸਾਲ ਕਰ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "Today's young people are all careless and cannot be trusted with anything.",
          "आज के सभी युवा लापरवाह हैं और उन पर किसी भी बात के लिए भरोसा नहीं किया जा सकता।",
          "ਅੱਜ ਦੇ ਸਾਰੇ ਨੌਜਵਾਨ ਲਾਪਰਵਾਹ ਹਨ ਅਤੇ ਉਨ੍ਹਾਂ 'ਤੇ ਕਿਸੇ ਵੀ ਗੱਲ ਲਈ ਭਰੋਸਾ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।",
        ),
        why: t(
          "It is a sweeping stereotype about a whole age group, not a reason backed by facts.",
          "यह एक पूरे आयु-वर्ग के बारे में व्यापक रूढ़िवादी धारणा है, तथ्यों पर आधारित कारण नहीं।",
          "ਇਹ ਇੱਕ ਪੂਰੇ ਉਮਰ-ਵਰਗ ਬਾਰੇ ਵੱਡੀ ਘਿਸੀ-ਪਿਟੀ ਧਾਰਨਾ ਹੈ, ਤੱਥਾਂ 'ਤੇ ਆਧਾਰਿਤ ਕਾਰਨ ਨਹੀਂ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Eighteen-year-olds will feel insulted if they are told to wait.",
          "यदि अठारह वर्ष के युवाओं से प्रतीक्षा करने को कहा गया तो वे अपमानित महसूस करेंगे।",
          "ਜੇ ਅਠਾਰਾਂ ਸਾਲ ਦੇ ਨੌਜਵਾਨਾਂ ਨੂੰ ਉਡੀਕ ਕਰਨ ਲਈ ਕਿਹਾ ਗਿਆ ਤਾਂ ਉਹ ਬੇਇੱਜ਼ਤੀ ਮਹਿਸੂਸ ਕਰਨਗੇ।",
        ),
        why: t(
          "Hurt feelings are not a sound reason when road safety is the question.",
          "जब प्रश्न सड़क सुरक्षा का हो, तब आहत भावनाएँ कोई ठोस कारण नहीं हैं।",
          "ਜਦੋਂ ਸਵਾਲ ਸੜਕ ਸੁਰੱਖਿਆ ਦਾ ਹੋਵੇ, ਤਦ ਦੁਖੀ ਭਾਵਨਾਵਾਂ ਕੋਈ ਠੋਸ ਕਾਰਨ ਨਹੀਂ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "People above twenty-one never cause road accidents.",
          "इक्कीस वर्ष से अधिक आयु के लोग कभी सड़क दुर्घटना नहीं करते।",
          "ਇੱਕੀ ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਦੇ ਲੋਕ ਕਦੇ ਸੜਕ ਹਾਦਸਾ ਨਹੀਂ ਕਰਦੇ।",
        ),
        why: t(
          "It is plainly false; drivers of every age cause accidents.",
          "यह स्पष्ट रूप से गलत है; हर आयु के चालक दुर्घटनाएँ करते हैं।",
          "ਇਹ ਸਾਫ਼ ਤੌਰ 'ਤੇ ਗ਼ਲਤ ਹੈ; ਹਰ ਉਮਰ ਦੇ ਚਾਲਕ ਹਾਦਸੇ ਕਰਦੇ ਹਨ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Stricter driving tests and proper training can make young drivers safer without keeping all of them off the road for three more years.",
          "कड़ी ड्राइविंग परीक्षा और उचित प्रशिक्षण से युवा चालकों को सुरक्षित बनाया जा सकता है, उन सबको तीन वर्ष और सड़क से दूर रखे बिना।",
          "ਸਖ਼ਤ ਡਰਾਈਵਿੰਗ ਪ੍ਰੀਖਿਆ ਅਤੇ ਸਹੀ ਸਿਖਲਾਈ ਨਾਲ ਨੌਜਵਾਨ ਚਾਲਕਾਂ ਨੂੰ ਸੁਰੱਖਿਅਤ ਬਣਾਇਆ ਜਾ ਸਕਦਾ ਹੈ, ਉਨ੍ਹਾਂ ਸਾਰਿਆਂ ਨੂੰ ਤਿੰਨ ਸਾਲ ਹੋਰ ਸੜਕ ਤੋਂ ਦੂਰ ਰੱਖੇ ਬਿਨਾਂ।",
        ),
        why: t(
          "It offers a better alternative that tackles unsafe driving itself, instead of stopping careful young drivers too.",
          "यह एक बेहतर विकल्प देता है जो असुरक्षित ड्राइविंग से ही निपटता है, बजाय सावधान युवा चालकों को भी रोकने के।",
          "ਇਹ ਇੱਕ ਬਿਹਤਰ ਬਦਲ ਦਿੰਦਾ ਹੈ ਜੋ ਅਸੁਰੱਖਿਅਤ ਡਰਾਈਵਿੰਗ ਨਾਲ ਹੀ ਨਜਿੱਠਦਾ ਹੈ, ਨਾ ਕਿ ਸਾਵਧਾਨ ਨੌਜਵਾਨ ਚਾਲਕਾਂ ਨੂੰ ਵੀ ਰੋਕਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL006-STRAY-CATTLE",
    ql: "ARG-QL-006",
    difficulty: "MEDIUM",
    issue: t(
      "Should all stray cattle on city roads be moved to government cattle shelters?",
      "क्या शहर की सड़कों पर घूमने वाले सभी आवारा पशुओं को सरकारी गौशालाओं में भेज दिया जाना चाहिए?",
      "ਕੀ ਸ਼ਹਿਰ ਦੀਆਂ ਸੜਕਾਂ 'ਤੇ ਘੁੰਮਣ ਵਾਲੇ ਸਾਰੇ ਅਵਾਰਾ ਪਸ਼ੂਆਂ ਨੂੰ ਸਰਕਾਰੀ ਗਊਸ਼ਾਲਾਵਾਂ ਵਿੱਚ ਭੇਜ ਦਿੱਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: true,
        text: t(
          "Cattle wandering on busy roads cause accidents, especially at night.",
          "व्यस्त सड़कों पर घूमते पशु दुर्घटनाओं का कारण बनते हैं, विशेषकर रात में।",
          "ਭੀੜ ਵਾਲੀਆਂ ਸੜਕਾਂ 'ਤੇ ਘੁੰਮਦੇ ਪਸ਼ੂ ਹਾਦਸਿਆਂ ਦਾ ਕਾਰਨ ਬਣਦੇ ਹਨ, ਖ਼ਾਸ ਕਰਕੇ ਰਾਤ ਨੂੰ।",
        ),
        why: t(
          "Road safety is a serious public concern that the move directly addresses.",
          "सड़क सुरक्षा एक गंभीर सार्वजनिक विषय है, जिसका यह कदम सीधे समाधान करता है।",
          "ਸੜਕ ਸੁਰੱਖਿਆ ਇੱਕ ਗੰਭੀਰ ਜਨਤਕ ਮਸਲਾ ਹੈ, ਜਿਸ ਦਾ ਇਹ ਕਦਮ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਹੱਲ ਕਰਦਾ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Most shelters are already overcrowded, and without more space and fodder many animals would fall sick or die there.",
          "अधिकतर गौशालाएँ पहले से ही भरी हुई हैं, और अधिक जगह और चारे के बिना वहाँ बहुत से पशु बीमार पड़ेंगे या मर जाएँगे।",
          "ਬਹੁਤੀਆਂ ਗਊਸ਼ਾਲਾਵਾਂ ਪਹਿਲਾਂ ਹੀ ਭਰੀਆਂ ਹੋਈਆਂ ਹਨ, ਅਤੇ ਵੱਧ ਥਾਂ ਅਤੇ ਚਾਰੇ ਤੋਂ ਬਿਨਾਂ ਉੱਥੇ ਬਹੁਤ ਸਾਰੇ ਪਸ਼ੂ ਬਿਮਾਰ ਹੋ ਜਾਣਗੇ ਜਾਂ ਮਰ ਜਾਣਗੇ।",
        ),
        why: t(
          "It points to a serious side effect for the animals themselves if the step is taken without preparation.",
          "यह बताता है कि बिना तैयारी के यह कदम उठाने पर स्वयं पशुओं के लिए गंभीर दुष्प्रभाव होगा।",
          "ਇਹ ਦੱਸਦਾ ਹੈ ਕਿ ਬਿਨਾਂ ਤਿਆਰੀ ਦੇ ਇਹ ਕਦਮ ਚੁੱਕਣ 'ਤੇ ਖ਼ੁਦ ਪਸ਼ੂਆਂ ਲਈ ਗੰਭੀਰ ਮਾੜਾ ਅਸਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Stray cattle on the streets eat plastic waste and often fall ill or die from it.",
          "सड़कों पर घूमते आवारा पशु प्लास्टिक का कचरा खा लेते हैं और प्रायः उससे बीमार होकर मर जाते हैं।",
          "ਸੜਕਾਂ 'ਤੇ ਘੁੰਮਦੇ ਅਵਾਰਾ ਪਸ਼ੂ ਪਲਾਸਟਿਕ ਦਾ ਕੂੜਾ ਖਾ ਲੈਂਦੇ ਹਨ ਅਤੇ ਅਕਸਰ ਉਸ ਨਾਲ ਬਿਮਾਰ ਹੋ ਕੇ ਮਰ ਜਾਂਦੇ ਹਨ।",
        ),
        why: t(
          "It shows that the move would also protect the welfare of the animals, a real and relevant gain.",
          "यह दिखाता है कि यह कदम पशुओं के कल्याण की भी रक्षा करेगा, जो एक वास्तविक और प्रासंगिक लाभ है।",
          "ਇਹ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਇਹ ਕਦਮ ਪਸ਼ੂਆਂ ਦੀ ਭਲਾਈ ਦੀ ਵੀ ਰਾਖੀ ਕਰੇਗਾ, ਜੋ ਇੱਕ ਅਸਲ ਅਤੇ ਢੁਕਵਾਂ ਲਾਭ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Cattle have always roamed the streets of Indian towns.",
          "भारतीय कस्बों की गलियों में पशु सदा से घूमते आए हैं।",
          "ਭਾਰਤੀ ਕਸਬਿਆਂ ਦੀਆਂ ਗਲੀਆਂ ਵਿੱਚ ਪਸ਼ੂ ਹਮੇਸ਼ਾ ਤੋਂ ਘੁੰਮਦੇ ਆਏ ਹਨ।",
        ),
        why: t(
          "That something has always happened does not make it right or safe; it is an appeal to tradition.",
          "किसी बात का सदा से होते आना उसे सही या सुरक्षित नहीं बनाता; यह केवल परंपरा की दुहाई है।",
          "ਕਿਸੇ ਗੱਲ ਦਾ ਹਮੇਸ਼ਾ ਤੋਂ ਹੁੰਦੇ ਆਉਣਾ ਉਸ ਨੂੰ ਸਹੀ ਜਾਂ ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਬਣਾਉਂਦਾ; ਇਹ ਸਿਰਫ਼ ਰਵਾਇਤ ਦੀ ਦੁਹਾਈ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL006-CONTRACT-HIRING",
    ql: "ARG-QL-006",
    difficulty: "HARD",
    issue: t(
      "Should government departments hire all new staff only on fixed-term contracts instead of permanent posts?",
      "क्या सरकारी विभागों को सभी नए कर्मचारियों की भर्ती स्थायी पदों के बजाय केवल निश्चित अवधि के अनुबंध पर करनी चाहिए?",
      "ਕੀ ਸਰਕਾਰੀ ਵਿਭਾਗਾਂ ਨੂੰ ਸਾਰੇ ਨਵੇਂ ਮੁਲਾਜ਼ਮਾਂ ਦੀ ਭਰਤੀ ਪੱਕੀਆਂ ਅਸਾਮੀਆਂ ਦੀ ਥਾਂ ਸਿਰਫ਼ ਨਿਸ਼ਚਿਤ ਮਿਆਦ ਦੇ ਠੇਕੇ 'ਤੇ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "YES",
        strong: false,
        text: t(
          "Private companies hire on contract, so government departments should do the same.",
          "निजी कंपनियाँ अनुबंध पर भर्ती करती हैं, इसलिए सरकारी विभागों को भी ऐसा ही करना चाहिए।",
          "ਨਿੱਜੀ ਕੰਪਨੀਆਂ ਠੇਕੇ 'ਤੇ ਭਰਤੀ ਕਰਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਸਰਕਾਰੀ ਵਿਭਾਗਾਂ ਨੂੰ ਵੀ ਅਜਿਹਾ ਹੀ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ।",
        ),
        why: t(
          "It is a weak comparison; government work such as policing or record keeping needs continuity that a private business may not.",
          "यह एक कमज़ोर तुलना है; पुलिस या अभिलेख रखने जैसे सरकारी कामों में निरंतरता चाहिए, जो किसी निजी व्यापार में ज़रूरी न हो।",
          "ਇਹ ਇੱਕ ਕਮਜ਼ੋਰ ਤੁਲਨਾ ਹੈ; ਪੁਲਿਸ ਜਾਂ ਦਸਤਾਵੇਜ਼ ਸਾਂਭਣ ਵਰਗੇ ਸਰਕਾਰੀ ਕੰਮਾਂ ਵਿੱਚ ਲਗਾਤਾਰਤਾ ਚਾਹੀਦੀ ਹੈ, ਜੋ ਕਿਸੇ ਨਿੱਜੀ ਕਾਰੋਬਾਰ ਵਿੱਚ ਜ਼ਰੂਰੀ ਨਾ ਹੋਵੇ।",
        ),
      },
      {
        side: "NO",
        strong: true,
        text: t(
          "Staff with no job security are easier to pressure into wrong decisions, and trained people may leave when their contracts end.",
          "जिन कर्मचारियों की नौकरी सुरक्षित नहीं, उन पर गलत निर्णयों के लिए दबाव डालना आसान होता है, और अनुबंध समाप्त होने पर प्रशिक्षित लोग छोड़ कर जा सकते हैं।",
          "ਜਿਨ੍ਹਾਂ ਮੁਲਾਜ਼ਮਾਂ ਦੀ ਨੌਕਰੀ ਸੁਰੱਖਿਅਤ ਨਹੀਂ, ਉਨ੍ਹਾਂ 'ਤੇ ਗ਼ਲਤ ਫ਼ੈਸਲਿਆਂ ਲਈ ਦਬਾਅ ਪਾਉਣਾ ਆਸਾਨ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਠੇਕਾ ਖ਼ਤਮ ਹੋਣ 'ਤੇ ਸਿਖਲਾਈ ਪ੍ਰਾਪਤ ਲੋਕ ਛੱਡ ਕੇ ਜਾ ਸਕਦੇ ਹਨ।",
        ),
        why: t(
          "It names real side effects on honest and steady public administration, which matter to every citizen.",
          "यह ईमानदार और स्थिर सार्वजनिक प्रशासन पर पड़ने वाले वास्तविक दुष्प्रभाव बताता है, जो हर नागरिक के लिए महत्वपूर्ण हैं।",
          "ਇਹ ਇਮਾਨਦਾਰ ਅਤੇ ਸਥਿਰ ਜਨਤਕ ਪ੍ਰਸ਼ਾਸਨ 'ਤੇ ਪੈਣ ਵਾਲੇ ਅਸਲ ਮਾੜੇ ਅਸਰ ਦੱਸਦਾ ਹੈ, ਜੋ ਹਰ ਨਾਗਰਿਕ ਲਈ ਅਹਿਮ ਹਨ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Contract hiring would cut the heavy pension burden that already takes a large share of many state budgets.",
          "अनुबंध पर भर्ती से पेंशन का वह भारी बोझ घटेगा जो पहले ही कई राज्यों के बजट का बड़ा भाग ले लेता है।",
          "ਠੇਕੇ 'ਤੇ ਭਰਤੀ ਨਾਲ ਪੈਨਸ਼ਨ ਦਾ ਉਹ ਭਾਰੀ ਬੋਝ ਘਟੇਗਾ ਜੋ ਪਹਿਲਾਂ ਹੀ ਕਈ ਰਾਜਾਂ ਦੇ ਬਜਟ ਦਾ ਵੱਡਾ ਹਿੱਸਾ ਲੈ ਲੈਂਦਾ ਹੈ।",
        ),
        why: t(
          "The cost to public funds is a relevant and important concern, and the proposal directly reduces it.",
          "सार्वजनिक धन पर पड़ने वाला खर्च एक प्रासंगिक और महत्वपूर्ण चिंता है, और यह प्रस्ताव उसे सीधे घटाता है।",
          "ਸਰਕਾਰੀ ਪੈਸੇ 'ਤੇ ਪੈਣ ਵਾਲਾ ਖ਼ਰਚਾ ਇੱਕ ਢੁਕਵੀਂ ਅਤੇ ਅਹਿਮ ਚਿੰਤਾ ਹੈ, ਅਤੇ ਇਹ ਤਜਵੀਜ਼ ਉਸ ਨੂੰ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਘਟਾਉਂਦੀ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "Government offices across the country would stop working altogether.",
          "देश भर के सरकारी कार्यालय पूरी तरह काम करना बंद कर देंगे।",
          "ਦੇਸ਼ ਭਰ ਦੇ ਸਰਕਾਰੀ ਦਫ਼ਤਰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਕੰਮ ਕਰਨਾ ਬੰਦ ਕਰ ਦੇਣਗੇ।",
        ),
        why: t(
          "It is an exaggerated prediction with no basis; offices can function with contract staff, even if less well.",
          "यह एक निराधार और बढ़ा-चढ़ाकर की गई भविष्यवाणी है; अनुबंध वाले कर्मचारियों से भी कार्यालय चल सकते हैं, भले कम अच्छी तरह।",
          "ਇਹ ਇੱਕ ਬੇਬੁਨਿਆਦ ਅਤੇ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤੀ ਭਵਿੱਖਬਾਣੀ ਹੈ; ਠੇਕੇ ਵਾਲੇ ਮੁਲਾਜ਼ਮਾਂ ਨਾਲ ਵੀ ਦਫ਼ਤਰ ਚੱਲ ਸਕਦੇ ਹਨ, ਭਾਵੇਂ ਘੱਟ ਚੰਗੀ ਤਰ੍ਹਾਂ।",
        ),
      },
    ],
  },
  {
    id: "ARG2-QL006-MONEY-GAMES",
    ql: "ARG-QL-006",
    difficulty: "HARD",
    issue: t(
      "Should all mobile phone games played for money be banned?",
      "क्या मोबाइल फ़ोन पर पैसे लगाकर खेले जाने वाले सभी खेलों पर रोक लगा दी जानी चाहिए?",
      "ਕੀ ਮੋਬਾਈਲ ਫ਼ੋਨ 'ਤੇ ਪੈਸੇ ਲਾ ਕੇ ਖੇਡੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਸਾਰੀਆਂ ਖੇਡਾਂ 'ਤੇ ਰੋਕ ਲਾ ਦਿੱਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ?",
    ),
    args: [
      {
        side: "NO",
        strong: true,
        text: t(
          "A ban would push players to illegal foreign sites where there are no limits and no way to get money back.",
          "रोक लगने से खिलाड़ी गैरकानूनी विदेशी मंचों पर चले जाएँगे, जहाँ न कोई सीमा है और न पैसा वापस पाने का कोई रास्ता।",
          "ਰੋਕ ਲੱਗਣ ਨਾਲ ਖਿਡਾਰੀ ਗ਼ੈਰ-ਕਾਨੂੰਨੀ ਵਿਦੇਸ਼ੀ ਮੰਚਾਂ ਵੱਲ ਚਲੇ ਜਾਣਗੇ, ਜਿੱਥੇ ਨਾ ਕੋਈ ਹੱਦ ਹੈ ਅਤੇ ਨਾ ਪੈਸਾ ਵਾਪਸ ਲੈਣ ਦਾ ਕੋਈ ਰਸਤਾ।",
        ),
        why: t(
          "It shows a serious side effect: the ban could leave players less protected than before.",
          "यह एक गंभीर दुष्प्रभाव दिखाता है: रोक के बाद खिलाड़ी पहले से भी कम सुरक्षित रह सकते हैं।",
          "ਇਹ ਇੱਕ ਗੰਭੀਰ ਮਾੜਾ ਅਸਰ ਦਿਖਾਉਂਦਾ ਹੈ: ਰੋਕ ਤੋਂ ਬਾਅਦ ਖਿਡਾਰੀ ਪਹਿਲਾਂ ਨਾਲੋਂ ਵੀ ਘੱਟ ਸੁਰੱਖਿਅਤ ਰਹਿ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        side: "YES",
        strong: true,
        text: t(
          "Many young people have lost their savings and fallen into debt by playing such games.",
          "ऐसे खेल खेलकर बहुत से युवा अपनी बचत गँवा चुके हैं और कर्ज़ में डूब गए हैं।",
          "ਅਜਿਹੀਆਂ ਖੇਡਾਂ ਖੇਡ ਕੇ ਬਹੁਤ ਸਾਰੇ ਨੌਜਵਾਨ ਆਪਣੀ ਬੱਚਤ ਗੁਆ ਚੁੱਕੇ ਹਨ ਅਤੇ ਕਰਜ਼ੇ ਵਿੱਚ ਡੁੱਬ ਗਏ ਹਨ।",
        ),
        why: t(
          "It points to real financial harm to many families, which the proposal aims to prevent.",
          "यह बहुत से परिवारों को होने वाली वास्तविक आर्थिक हानि बताता है, जिसे रोकना इस प्रस्ताव का उद्देश्य है।",
          "ਇਹ ਬਹੁਤ ਸਾਰੇ ਪਰਿਵਾਰਾਂ ਨੂੰ ਹੋਣ ਵਾਲਾ ਅਸਲ ਆਰਥਿਕ ਨੁਕਸਾਨ ਦੱਸਦਾ ਹੈ, ਜਿਸ ਨੂੰ ਰੋਕਣਾ ਇਸ ਤਜਵੀਜ਼ ਦਾ ਮਕਸਦ ਹੈ।",
        ),
      },
      {
        side: "NO",
        strong: false,
        text: t(
          "People who want to waste money will always find some way to do it.",
          "जो लोग पैसा बर्बाद करना चाहते हैं, वे कोई न कोई रास्ता ढूँढ ही लेंगे।",
          "ਜੋ ਲੋਕ ਪੈਸਾ ਬਰਬਾਦ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹਨ, ਉਹ ਕੋਈ ਨਾ ਕੋਈ ਰਸਤਾ ਲੱਭ ਹੀ ਲੈਣਗੇ।",
        ),
        why: t(
          "It is a vague, fatalistic claim; by that logic no harmful activity should ever be controlled.",
          "यह एक अस्पष्ट और निराशावादी दावा है; इस तर्क से तो किसी भी हानिकारक काम पर कभी नियंत्रण नहीं होना चाहिए।",
          "ਇਹ ਇੱਕ ਅਸਪਸ਼ਟ ਅਤੇ ਨਿਰਾਸ਼ਾਵਾਦੀ ਦਾਅਵਾ ਹੈ; ਇਸ ਤਰਕ ਨਾਲ ਤਾਂ ਕਿਸੇ ਵੀ ਨੁਕਸਾਨਦੇਹ ਕੰਮ 'ਤੇ ਕਦੇ ਕਾਬੂ ਨਹੀਂ ਹੋਣਾ ਚਾਹੀਦਾ।",
        ),
      },
      {
        side: "YES",
        strong: false,
        text: t(
          "Mobile phones are harmful in every way, so everything on them should be banned.",
          "मोबाइल फ़ोन हर तरह से हानिकारक हैं, इसलिए उन पर चलने वाली हर चीज़ पर रोक लगनी चाहिए।",
          "ਮੋਬਾਈਲ ਫ਼ੋਨ ਹਰ ਤਰ੍ਹਾਂ ਨੁਕਸਾਨਦੇਹ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ 'ਤੇ ਚੱਲਣ ਵਾਲੀ ਹਰ ਚੀਜ਼ 'ਤੇ ਰੋਕ ਲੱਗਣੀ ਚਾਹੀਦੀ ਹੈ।",
        ),
        why: t(
          "It is a sweeping claim that ignores the many useful things phones do, and it says nothing specific about money games.",
          "यह एक व्यापक दावा है जो फ़ोन के अनेक उपयोगी कामों की अनदेखी करता है, और पैसे वाले खेलों के बारे में कुछ विशेष नहीं कहता।",
          "ਇਹ ਇੱਕ ਵੱਡਾ ਦਾਅਵਾ ਹੈ ਜੋ ਫ਼ੋਨ ਦੇ ਅਨੇਕ ਲਾਭਦਾਇਕ ਕੰਮਾਂ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰਦਾ ਹੈ, ਅਤੇ ਪੈਸੇ ਵਾਲੀਆਂ ਖੇਡਾਂ ਬਾਰੇ ਕੁਝ ਖ਼ਾਸ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
    ],
  },
];
