/* Statement & Conclusion exam-v2 bank B: STC-QL-004 possibility and certainty words, STC-QL-005 comparisons and rankings, STC-QL-006 time order and trends. */
import type { StcV2Item } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const STC_V2_BANK_B: readonly StcV2Item[] = [
  /* ------------------------------------------------------------------ */
  /* STC-QL-004 possibility and certainty words                         */
  /* ------------------------------------------------------------------ */
  {
    id: "STC2-QL004-RAIN-ALERT",
    ql: "STC-QL-004",
    difficulty: "EASY",
    statement: t(
      "Weather alert for Punjab: heavy rain is likely in Ludhiana and Moga districts during the next 48 hours.",
      "पंजाब के लिए मौसम चेतावनी: अगले 48 घंटों में लुधियाना और मोगा ज़िलों में भारी बारिश होने की संभावना है।",
      "ਪੰਜਾਬ ਲਈ ਮੌਸਮ ਚੇਤਾਵਨੀ: ਅਗਲੇ 48 ਘੰਟਿਆਂ ਵਿੱਚ ਲੁਧਿਆਣਾ ਅਤੇ ਮੋਗਾ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਭਾਰੀ ਮੀਂਹ ਪੈਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "Moga district may get heavy rain during the next 48 hours.",
          "अगले 48 घंटों में मोगा ज़िले में भारी बारिश हो सकती है।",
          "ਅਗਲੇ 48 ਘੰਟਿਆਂ ਵਿੱਚ ਮੋਗਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਭਾਰੀ ਮੀਂਹ ਪੈ ਸਕਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The alert says heavy rain is 'likely' in Moga, so it is right to say it may rain there; this is not stronger than the alert.",
          "चेतावनी में मोगा में भारी बारिश की 'संभावना' बताई गई है, इसलिए यह कहना सही है कि वहाँ बारिश हो सकती है; यह चेतावनी से अधिक पक्की बात नहीं है।",
          "ਚੇਤਾਵਨੀ ਵਿੱਚ ਮੋਗਾ ਵਿੱਚ ਭਾਰੀ ਮੀਂਹ ਦੀ 'ਸੰਭਾਵਨਾ' ਦੱਸੀ ਗਈ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਹਿਣਾ ਸਹੀ ਹੈ ਕਿ ਉੱਥੇ ਮੀਂਹ ਪੈ ਸਕਦਾ ਹੈ; ਇਹ ਚੇਤਾਵਨੀ ਨਾਲੋਂ ਵੱਧ ਪੱਕੀ ਗੱਲ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Heavy rain will certainly fall in Ludhiana during the next 48 hours.",
          "अगले 48 घंटों में लुधियाना में भारी बारिश निश्चित रूप से होगी।",
          "ਅਗਲੇ 48 ਘੰਟਿਆਂ ਵਿੱਚ ਲੁਧਿਆਣਾ ਵਿੱਚ ਭਾਰੀ ਮੀਂਹ ਜ਼ਰੂਰ ਪਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The alert only says heavy rain is 'likely'; it does not say that it will certainly happen.",
          "चेतावनी में केवल भारी बारिश की 'संभावना' बताई गई है; यह नहीं कहा गया कि बारिश निश्चित रूप से होगी।",
          "ਚੇਤਾਵਨੀ ਵਿੱਚ ਸਿਰਫ਼ ਭਾਰੀ ਮੀਂਹ ਦੀ 'ਸੰਭਾਵਨਾ' ਦੱਸੀ ਗਈ ਹੈ; ਇਹ ਨਹੀਂ ਕਿਹਾ ਗਿਆ ਕਿ ਮੀਂਹ ਜ਼ਰੂਰ ਪਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Ludhiana is one of the districts where heavy rain is expected in the next two days.",
          "लुधियाना उन ज़िलों में से एक है जहाँ अगले दो दिनों में भारी बारिश की उम्मीद है।",
          "ਲੁਧਿਆਣਾ ਉਨ੍ਹਾਂ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ ਜਿੱਥੇ ਅਗਲੇ ਦੋ ਦਿਨਾਂ ਵਿੱਚ ਭਾਰੀ ਮੀਂਹ ਦੀ ਉਮੀਦ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The alert names Ludhiana, and 48 hours is two days, so heavy rain is expected there in that time.",
          "चेतावनी में लुधियाना का नाम है और 48 घंटे यानी दो दिन, इसलिए इस समय में वहाँ भारी बारिश की उम्मीद है।",
          "ਚੇਤਾਵਨੀ ਵਿੱਚ ਲੁਧਿਆਣਾ ਦਾ ਨਾਂ ਹੈ ਅਤੇ 48 ਘੰਟੇ ਭਾਵ ਦੋ ਦਿਨ, ਇਸ ਲਈ ਇਸ ਸਮੇਂ ਵਿੱਚ ਉੱਥੇ ਭਾਰੀ ਮੀਂਹ ਦੀ ਉਮੀਦ ਹੈ।",
        ),
      },
      {
        text: t(
          "Schools in Ludhiana and Moga will stay closed for the next two days.",
          "लुधियाना और मोगा में अगले दो दिन स्कूल बंद रहेंगे।",
          "ਲੁਧਿਆਣਾ ਅਤੇ ਮੋਗਾ ਵਿੱਚ ਅਗਲੇ ਦੋ ਦਿਨ ਸਕੂਲ ਬੰਦ ਰਹਿਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The alert is only about rain; closing schools is a step it does not mention.",
          "चेतावनी केवल बारिश के बारे में है; स्कूल बंद करने की बात उसमें नहीं है।",
          "ਚੇਤਾਵਨੀ ਸਿਰਫ਼ ਮੀਂਹ ਬਾਰੇ ਹੈ; ਸਕੂਲ ਬੰਦ ਕਰਨ ਦੀ ਗੱਲ ਉਸ ਵਿੱਚ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL004-DOCTOR-DOSE",
    ql: "STC-QL-004",
    difficulty: "EASY",
    statement: t(
      "Dr. Kavita Sharma of the Civil Hospital, Bathinda, told patients that skipping the morning dose of blood pressure medicine might make them feel dizzy during the day.",
      "बठिंडा के सिविल अस्पताल की डॉ. कविता शर्मा ने अपने मरीज़ों से कहा कि रक्तचाप की दवा की सुबह की खुराक छोड़ने से उन्हें दिन में चक्कर आ सकते हैं।",
      "ਬਠਿੰਡਾ ਦੇ ਸਿਵਲ ਹਸਪਤਾਲ ਦੀ ਡਾ. ਕਵਿਤਾ ਸ਼ਰਮਾ ਨੇ ਆਪਣੇ ਮਰੀਜ਼ਾਂ ਨੂੰ ਕਿਹਾ ਕਿ ਖ਼ੂਨ ਦੇ ਦਬਾਅ ਦੀ ਦਵਾਈ ਦੀ ਸਵੇਰ ਵਾਲੀ ਖ਼ੁਰਾਕ ਛੱਡਣ ਨਾਲ ਉਨ੍ਹਾਂ ਨੂੰ ਦਿਨ ਵੇਲੇ ਚੱਕਰ ਆ ਸਕਦੇ ਹਨ।",
    ),
    conclusions: [
      {
        text: t(
          "According to Dr. Sharma, a patient who skips the morning dose may feel dizzy during the day.",
          "डॉ. शर्मा के अनुसार, सुबह की खुराक छोड़ने वाले मरीज़ को दिन में चक्कर आ सकते हैं।",
          "ਡਾ. ਸ਼ਰਮਾ ਅਨੁਸਾਰ, ਸਵੇਰ ਵਾਲੀ ਖ਼ੁਰਾਕ ਛੱਡਣ ਵਾਲੇ ਮਰੀਜ਼ ਨੂੰ ਦਿਨ ਵੇਲੇ ਚੱਕਰ ਆ ਸਕਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "This repeats the doctor's words with the same strength; the doctor too spoke only of a chance of dizziness.",
          "यह निष्कर्ष डॉक्टर की बात को उसी ताकत के साथ दोहराता है; उन्होंने भी केवल चक्कर आने की संभावना बताई थी।",
          "ਇਹ ਸਿੱਟਾ ਡਾਕਟਰ ਦੀ ਗੱਲ ਨੂੰ ਉਸੇ ਤਾਕਤ ਨਾਲ ਦੁਹਰਾਉਂਦਾ ਹੈ; ਉਨ੍ਹਾਂ ਨੇ ਵੀ ਸਿਰਫ਼ ਚੱਕਰ ਆਉਣ ਦੀ ਸੰਭਾਵਨਾ ਦੱਸੀ ਸੀ।",
        ),
      },
      {
        text: t(
          "Every patient who skips the morning dose will surely feel dizzy.",
          "सुबह की खुराक छोड़ने वाले हर मरीज़ को निश्चित रूप से चक्कर आएँगे।",
          "ਸਵੇਰ ਵਾਲੀ ਖ਼ੁਰਾਕ ਛੱਡਣ ਵਾਲੇ ਹਰ ਮਰੀਜ਼ ਨੂੰ ਜ਼ਰੂਰ ਚੱਕਰ ਆਉਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The doctor said dizziness 'might' happen; the words 'every patient' and 'surely' make it much stronger than the doctor's words.",
          "डॉक्टर ने कहा था कि चक्कर 'आ सकते हैं'; 'हर मरीज़' और 'निश्चित रूप से' कहकर बात को बहुत बढ़ा दिया गया है।",
          "ਡਾਕਟਰ ਨੇ ਕਿਹਾ ਸੀ ਕਿ ਚੱਕਰ 'ਆ ਸਕਦੇ ਹਨ'; 'ਹਰ ਮਰੀਜ਼' ਅਤੇ 'ਜ਼ਰੂਰ' ਕਹਿ ਕੇ ਗੱਲ ਨੂੰ ਬਹੁਤ ਵਧਾ ਦਿੱਤਾ ਗਿਆ ਹੈ।",
        ),
      },
      {
        text: t(
          "A patient who takes the morning dose will never feel dizzy.",
          "सुबह की खुराक लेने वाले मरीज़ को कभी चक्कर नहीं आएँगे।",
          "ਸਵੇਰ ਵਾਲੀ ਖ਼ੁਰਾਕ ਲੈਣ ਵਾਲੇ ਮਰੀਜ਼ ਨੂੰ ਕਦੇ ਚੱਕਰ ਨਹੀਂ ਆਉਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The doctor spoke only about skipping the dose and did not say that taking it removes every chance of dizziness.",
          "डॉक्टर ने केवल खुराक छोड़ने की बात की थी; उन्होंने यह नहीं कहा कि खुराक लेने से चक्कर आने की कोई संभावना नहीं रहती।",
          "ਡਾਕਟਰ ਨੇ ਸਿਰਫ਼ ਖ਼ੁਰਾਕ ਛੱਡਣ ਦੀ ਗੱਲ ਕੀਤੀ ਸੀ; ਉਨ੍ਹਾਂ ਨੇ ਇਹ ਨਹੀਂ ਕਿਹਾ ਕਿ ਖ਼ੁਰਾਕ ਲੈਣ ਨਾਲ ਚੱਕਰ ਆਉਣ ਦੀ ਕੋਈ ਸੰਭਾਵਨਾ ਨਹੀਂ ਰਹਿੰਦੀ।",
        ),
      },
      {
        text: t(
          "The Civil Hospital in Bathinda has run short of blood pressure medicine.",
          "बठिंडा के सिविल अस्पताल में रक्तचाप की दवा की कमी हो गई है।",
          "ਬਠਿੰਡਾ ਦੇ ਸਿਵਲ ਹਸਪਤਾਲ ਵਿੱਚ ਖ਼ੂਨ ਦੇ ਦਬਾਅ ਦੀ ਦਵਾਈ ਦੀ ਘਾਟ ਹੋ ਗਈ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement is about the doctor's advice; nothing is said about the hospital's stock of medicine.",
          "कथन डॉक्टर की सलाह के बारे में है; अस्पताल में दवा के भंडार के बारे में कुछ नहीं कहा गया।",
          "ਕਥਨ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਬਾਰੇ ਹੈ; ਹਸਪਤਾਲ ਵਿੱਚ ਦਵਾਈ ਦੇ ਭੰਡਾਰ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL004-BOARD-RESULT",
    ql: "STC-QL-004",
    difficulty: "EASY",
    statement: t(
      "The Class 12 results of the Punjab School Education Board are expected to be declared in the second week of May.",
      "पंजाब स्कूल शिक्षा बोर्ड के बारहवीं कक्षा के परिणाम मई के दूसरे सप्ताह में घोषित होने की उम्मीद है।",
      "ਪੰਜਾਬ ਸਕੂਲ ਸਿੱਖਿਆ ਬੋਰਡ ਦੇ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੇ ਨਤੀਜੇ ਮਈ ਦੇ ਦੂਜੇ ਹਫ਼ਤੇ ਐਲਾਨੇ ਜਾਣ ਦੀ ਉਮੀਦ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "The Class 12 results may be declared in the second week of May.",
          "बारहवीं कक्षा के परिणाम मई के दूसरे सप्ताह में घोषित हो सकते हैं।",
          "ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੇ ਨਤੀਜੇ ਮਈ ਦੇ ਦੂਜੇ ਹਫ਼ਤੇ ਐਲਾਨੇ ਜਾ ਸਕਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "The results are 'expected' in that week, so saying they 'may' come then is not stronger than the statement.",
          "परिणाम उस सप्ताह में आने की 'उम्मीद' है, इसलिए यह कहना कि वे तब आ सकते हैं, कथन से अधिक पक्की बात नहीं है।",
          "ਨਤੀਜੇ ਉਸ ਹਫ਼ਤੇ ਆਉਣ ਦੀ 'ਉਮੀਦ' ਹੈ, ਇਸ ਲਈ ਇਹ ਕਹਿਣਾ ਕਿ ਉਹ ਉਦੋਂ ਆ ਸਕਦੇ ਹਨ, ਕਥਨ ਨਾਲੋਂ ਵੱਧ ਪੱਕੀ ਗੱਲ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The Class 12 results will definitely be declared in the second week of May.",
          "बारहवीं कक्षा के परिणाम निश्चित रूप से मई के दूसरे सप्ताह में घोषित होंगे।",
          "ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੇ ਨਤੀਜੇ ਯਕੀਨੀ ਤੌਰ ਤੇ ਮਈ ਦੇ ਦੂਜੇ ਹਫ਼ਤੇ ਐਲਾਨੇ ਜਾਣਗੇ।",
        ),
        follows: false,
        why: t(
          "'Expected' gives only a likely time; 'definitely' turns it into a fixed time.",
          "'उम्मीद है' केवल संभावित समय बताता है; 'निश्चित रूप से' उसे पक्का समय बना देता है।",
          "'ਉਮੀਦ ਹੈ' ਸਿਰਫ਼ ਸੰਭਾਵਿਤ ਸਮਾਂ ਦੱਸਦਾ ਹੈ; 'ਯਕੀਨੀ ਤੌਰ ਤੇ' ਉਸ ਨੂੰ ਪੱਕਾ ਸਮਾਂ ਬਣਾ ਦਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The Class 12 results cannot be declared in the first week of May.",
          "बारहवीं कक्षा के परिणाम मई के पहले सप्ताह में घोषित नहीं हो सकते।",
          "ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੇ ਨਤੀਜੇ ਮਈ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ ਐਲਾਨੇ ਨਹੀਂ ਜਾ ਸਕਦੇ।",
        ),
        follows: false,
        why: t(
          "The statement gives only the expected week; it does not say that an earlier date is impossible.",
          "कथन केवल संभावित सप्ताह बताता है; यह नहीं कहता कि उससे पहले परिणाम आना असंभव है।",
          "ਕਥਨ ਸਿਰਫ਼ ਸੰਭਾਵਿਤ ਹਫ਼ਤਾ ਦੱਸਦਾ ਹੈ; ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਨਤੀਜੇ ਆਉਣਾ ਅਸੰਭਵ ਹੈ।",
        ),
      },
      {
        text: t(
          "The Class 12 results have not been declared yet.",
          "बारहवीं कक्षा के परिणाम अभी घोषित नहीं हुए हैं।",
          "ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੇ ਨਤੀਜੇ ਅਜੇ ਐਲਾਨੇ ਨਹੀਂ ਗਏ ਹਨ।",
        ),
        follows: true,
        why: t(
          "The results are still 'expected to be declared', so they have not come out so far.",
          "परिणामों के 'घोषित होने की उम्मीद' है, यानी वे अभी तक नहीं आए हैं।",
          "ਨਤੀਜਿਆਂ ਦੇ 'ਐਲਾਨੇ ਜਾਣ ਦੀ ਉਮੀਦ' ਹੈ, ਭਾਵ ਉਹ ਅਜੇ ਤੱਕ ਨਹੀਂ ਆਏ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL004-SUGAR-MILL",
    ql: "STC-QL-004",
    difficulty: "MEDIUM",
    statement: t(
      "At the cooperative sugar mill in Phagwara, crushing is sure to begin by 15 November, but the mill's new second unit is unlikely to start before December.",
      "फगवाड़ा की सहकारी चीनी मिल में पेराई 15 नवंबर तक निश्चित रूप से शुरू हो जाएगी, लेकिन मिल की नई दूसरी इकाई के दिसंबर से पहले शुरू होने की संभावना नहीं है।",
      "ਫਗਵਾੜਾ ਦੀ ਸਹਿਕਾਰੀ ਖੰਡ ਮਿੱਲ ਵਿੱਚ ਪਿੜਾਈ 15 ਨਵੰਬਰ ਤੱਕ ਜ਼ਰੂਰ ਸ਼ੁਰੂ ਹੋ ਜਾਵੇਗੀ, ਪਰ ਮਿੱਲ ਦੀ ਨਵੀਂ ਦੂਜੀ ਇਕਾਈ ਦੇ ਦਸੰਬਰ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਨਹੀਂ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "Crushing at the Phagwara sugar mill will begin by 15 November.",
          "फगवाड़ा की चीनी मिल में पेराई 15 नवंबर तक शुरू हो जाएगी।",
          "ਫਗਵਾੜਾ ਦੀ ਖੰਡ ਮਿੱਲ ਵਿੱਚ ਪਿੜਾਈ 15 ਨਵੰਬਰ ਤੱਕ ਸ਼ੁਰੂ ਹੋ ਜਾਵੇਗੀ।",
        ),
        follows: true,
        why: t(
          "'Sure to begin' is a certainty, so 'will begin' keeps exactly the same strength.",
          "'निश्चित रूप से शुरू हो जाएगी' पक्की बात है, इसलिए 'शुरू हो जाएगी' उसी ताकत की बात है।",
          "'ਜ਼ਰੂਰ ਸ਼ੁਰੂ ਹੋ ਜਾਵੇਗੀ' ਪੱਕੀ ਗੱਲ ਹੈ, ਇਸ ਲਈ 'ਸ਼ੁਰੂ ਹੋ ਜਾਵੇਗੀ' ਉਸੇ ਤਾਕਤ ਦੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "The mill's second unit may not start before December.",
          "हो सकता है कि मिल की दूसरी इकाई दिसंबर से पहले शुरू न हो।",
          "ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਮਿੱਲ ਦੀ ਦੂਜੀ ਇਕਾਈ ਦਸੰਬਰ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਨਾ ਹੋਵੇ।",
        ),
        follows: true,
        why: t(
          "The second unit is 'unlikely' to start before December, so it may well not start; this is a weaker claim than the statement.",
          "दूसरी इकाई के दिसंबर से पहले शुरू होने की 'संभावना नहीं' है, इसलिए हो सकता है कि वह शुरू न हो; यह कथन से हल्की बात है।",
          "ਦੂਜੀ ਇਕਾਈ ਦੇ ਦਸੰਬਰ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਹੋਣ ਦੀ 'ਸੰਭਾਵਨਾ ਨਹੀਂ' ਹੈ, ਇਸ ਲਈ ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਉਹ ਸ਼ੁਰੂ ਨਾ ਹੋਵੇ; ਇਹ ਕਥਨ ਨਾਲੋਂ ਹਲਕੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "The mill's second unit will certainly not start before December.",
          "मिल की दूसरी इकाई दिसंबर से पहले निश्चित रूप से शुरू नहीं होगी।",
          "ਮਿੱਲ ਦੀ ਦੂਜੀ ਇਕਾਈ ਦਸੰਬਰ ਤੋਂ ਪਹਿਲਾਂ ਯਕੀਨੀ ਤੌਰ ਤੇ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "'Unlikely' still leaves a small chance; 'certainly not' removes that chance, so it says more than the statement.",
          "'संभावना नहीं' में थोड़ी गुंजाइश बाकी रहती है; 'निश्चित रूप से नहीं' वह गुंजाइश खत्म कर देता है, इसलिए यह कथन से अधिक कहता है।",
          "'ਸੰਭਾਵਨਾ ਨਹੀਂ' ਵਿੱਚ ਥੋੜ੍ਹੀ ਗੁੰਜਾਇਸ਼ ਬਾਕੀ ਰਹਿੰਦੀ ਹੈ; 'ਯਕੀਨੀ ਤੌਰ ਤੇ ਨਹੀਂ' ਉਹ ਗੁੰਜਾਇਸ਼ ਖ਼ਤਮ ਕਰ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਥਨ ਨਾਲੋਂ ਵੱਧ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Both units of the mill will start crushing on the same day.",
          "मिल की दोनों इकाइयाँ एक ही दिन पेराई शुरू करेंगी।",
          "ਮਿੱਲ ਦੀਆਂ ਦੋਵੇਂ ਇਕਾਈਆਂ ਇੱਕੋ ਦਿਨ ਪਿੜਾਈ ਸ਼ੁਰੂ ਕਰਨਗੀਆਂ।",
        ),
        follows: false,
        why: t(
          "The statement gives no common starting day; it even says the second unit is unlikely to start before December.",
          "कथन में दोनों के लिए एक ही दिन नहीं बताया गया; उल्टे दूसरी इकाई के दिसंबर से पहले शुरू होने की संभावना नहीं बताई गई है।",
          "ਕਥਨ ਵਿੱਚ ਦੋਵਾਂ ਲਈ ਇੱਕੋ ਦਿਨ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ; ਉਲਟਾ ਦੂਜੀ ਇਕਾਈ ਦੇ ਦਸੰਬਰ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਨਹੀਂ ਦੱਸੀ ਗਈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL004-TRAIN-DELAY",
    ql: "STC-QL-004",
    difficulty: "MEDIUM",
    statement: t(
      "Notice at Ludhiana railway station: because of track work near Rajpura, the Amritsar to New Delhi Shatabdi Express might run up to two hours late on Monday.",
      "लुधियाना रेलवे स्टेशन पर सूचना: राजपुरा के पास पटरी पर काम चलने के कारण अमृतसर से नई दिल्ली जाने वाली शताब्दी एक्सप्रेस सोमवार को दो घंटे तक देर से चल सकती है।",
      "ਲੁਧਿਆਣਾ ਰੇਲਵੇ ਸਟੇਸ਼ਨ ਤੇ ਸੂਚਨਾ: ਰਾਜਪੁਰਾ ਨੇੜੇ ਪਟੜੀ ਤੇ ਕੰਮ ਚੱਲਣ ਕਾਰਨ ਅੰਮ੍ਰਿਤਸਰ ਤੋਂ ਨਵੀਂ ਦਿੱਲੀ ਜਾਣ ਵਾਲੀ ਸ਼ਤਾਬਦੀ ਐਕਸਪ੍ਰੈੱਸ ਸੋਮਵਾਰ ਨੂੰ ਦੋ ਘੰਟੇ ਤੱਕ ਦੇਰੀ ਨਾਲ ਚੱਲ ਸਕਦੀ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "The Shatabdi Express may run late on Monday.",
          "शताब्दी एक्सप्रेस सोमवार को देर से चल सकती है।",
          "ਸ਼ਤਾਬਦੀ ਐਕਸਪ੍ਰੈੱਸ ਸੋਮਵਾਰ ਨੂੰ ਦੇਰੀ ਨਾਲ ਚੱਲ ਸਕਦੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The notice says the train 'might' be late, and this conclusion keeps the same strength.",
          "सूचना कहती है कि गाड़ी देर से 'चल सकती है', और यह निष्कर्ष उसी ताकत की बात कहता है।",
          "ਸੂਚਨਾ ਕਹਿੰਦੀ ਹੈ ਕਿ ਗੱਡੀ ਦੇਰੀ ਨਾਲ 'ਚੱਲ ਸਕਦੀ ਹੈ', ਅਤੇ ਇਹ ਸਿੱਟਾ ਉਸੇ ਤਾਕਤ ਦੀ ਗੱਲ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The notice links the possible delay to track work near Rajpura.",
          "सूचना में संभावित देरी का कारण राजपुरा के पास पटरी का काम बताया गया है।",
          "ਸੂਚਨਾ ਵਿੱਚ ਸੰਭਾਵਿਤ ਦੇਰੀ ਦਾ ਕਾਰਨ ਰਾਜਪੁਰਾ ਨੇੜੇ ਪਟੜੀ ਦਾ ਕੰਮ ਦੱਸਿਆ ਗਿਆ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The notice itself says 'because of track work near Rajpura', so this only reports what it says.",
          "सूचना में ही 'राजपुरा के पास पटरी पर काम चलने के कारण' लिखा है, इसलिए यह केवल उसी बात को बताता है।",
          "ਸੂਚਨਾ ਵਿੱਚ ਹੀ 'ਰਾਜਪੁਰਾ ਨੇੜੇ ਪਟੜੀ ਤੇ ਕੰਮ ਚੱਲਣ ਕਾਰਨ' ਲਿਖਿਆ ਹੈ, ਇਸ ਲਈ ਇਹ ਸਿਰਫ਼ ਉਸੇ ਗੱਲ ਨੂੰ ਦੱਸਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The Shatabdi Express will reach New Delhi exactly two hours late on Monday.",
          "शताब्दी एक्सप्रेस सोमवार को ठीक दो घंटे देर से नई दिल्ली पहुँचेगी।",
          "ਸ਼ਤਾਬਦੀ ਐਕਸਪ੍ਰੈੱਸ ਸੋਮਵਾਰ ਨੂੰ ਠੀਕ ਦੋ ਘੰਟੇ ਦੇਰੀ ਨਾਲ ਨਵੀਂ ਦਿੱਲੀ ਪਹੁੰਚੇਗੀ।",
        ),
        follows: false,
        why: t(
          "'Might run up to two hours late' gives only a chance and an upper limit, not a fixed delay of two hours.",
          "'दो घंटे तक देर से चल सकती है' केवल संभावना और अधिकतम सीमा बताता है, पक्की दो घंटे की देरी नहीं।",
          "'ਦੋ ਘੰਟੇ ਤੱਕ ਦੇਰੀ ਨਾਲ ਚੱਲ ਸਕਦੀ ਹੈ' ਸਿਰਫ਼ ਸੰਭਾਵਨਾ ਅਤੇ ਵੱਧ ਤੋਂ ਵੱਧ ਹੱਦ ਦੱਸਦਾ ਹੈ, ਪੱਕੀ ਦੋ ਘੰਟੇ ਦੀ ਦੇਰੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The Shatabdi Express cannot run on time on Monday.",
          "शताब्दी एक्सप्रेस सोमवार को समय पर नहीं चल सकती।",
          "ਸ਼ਤਾਬਦੀ ਐਕਸਪ੍ਰੈੱਸ ਸੋਮਵਾਰ ਨੂੰ ਸਮੇਂ ਸਿਰ ਨਹੀਂ ਚੱਲ ਸਕਦੀ।",
        ),
        follows: false,
        why: t(
          "A delay is only possible; the notice does not say that the train running on time is impossible.",
          "देरी केवल संभव है; सूचना यह नहीं कहती कि गाड़ी का समय पर चलना असंभव है।",
          "ਦੇਰੀ ਸਿਰਫ਼ ਸੰਭਵ ਹੈ; ਸੂਚਨਾ ਇਹ ਨਹੀਂ ਕਹਿੰਦੀ ਕਿ ਗੱਡੀ ਦਾ ਸਮੇਂ ਸਿਰ ਚੱਲਣਾ ਅਸੰਭਵ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL004-FAIR-PARKING",
    ql: "STC-QL-004",
    difficulty: "MEDIUM",
    statement: t(
      "Notice for the Hola Mohalla fair at Anandpur Sahib: vehicles cannot enter the main fair area, and parking near the main gate is unlikely to be available after 9 a.m.",
      "आनंदपुर साहिब के होला मोहल्ला मेले के लिए सूचना: वाहन मुख्य मेला क्षेत्र में प्रवेश नहीं कर सकते, और सुबह 9 बजे के बाद मुख्य द्वार के पास वाहन खड़ा करने की जगह मिलने की संभावना नहीं है।",
      "ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਦੇ ਹੋਲਾ ਮਹੱਲਾ ਮੇਲੇ ਲਈ ਸੂਚਨਾ: ਵਾਹਨ ਮੁੱਖ ਮੇਲਾ ਖੇਤਰ ਵਿੱਚ ਦਾਖ਼ਲ ਨਹੀਂ ਹੋ ਸਕਦੇ, ਅਤੇ ਸਵੇਰੇ 9 ਵਜੇ ਤੋਂ ਬਾਅਦ ਮੁੱਖ ਦਰਵਾਜ਼ੇ ਨੇੜੇ ਵਾਹਨ ਖੜ੍ਹਾ ਕਰਨ ਦੀ ਥਾਂ ਮਿਲਣ ਦੀ ਸੰਭਾਵਨਾ ਨਹੀਂ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "Vehicles will not be allowed into the main fair area.",
          "वाहनों को मुख्य मेला क्षेत्र में जाने नहीं दिया जाएगा।",
          "ਵਾਹਨਾਂ ਨੂੰ ਮੁੱਖ ਮੇਲਾ ਖੇਤਰ ਵਿੱਚ ਜਾਣ ਨਹੀਂ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "'Vehicles cannot enter' is a clear ban, so vehicles will not be let into the main area.",
          "'वाहन प्रवेश नहीं कर सकते' साफ़ रोक है, इसलिए वाहनों को मुख्य क्षेत्र में जाने नहीं दिया जाएगा।",
          "'ਵਾਹਨ ਦਾਖ਼ਲ ਨਹੀਂ ਹੋ ਸਕਦੇ' ਸਾਫ਼ ਪਾਬੰਦੀ ਹੈ, ਇਸ ਲਈ ਵਾਹਨਾਂ ਨੂੰ ਮੁੱਖ ਖੇਤਰ ਵਿੱਚ ਜਾਣ ਨਹੀਂ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "A visitor who arrives after 9 a.m. may not find parking near the main gate.",
          "सुबह 9 बजे के बाद आने वाले व्यक्ति को शायद मुख्य द्वार के पास वाहन खड़ा करने की जगह न मिले।",
          "ਸਵੇਰੇ 9 ਵਜੇ ਤੋਂ ਬਾਅਦ ਆਉਣ ਵਾਲੇ ਵਿਅਕਤੀ ਨੂੰ ਸ਼ਾਇਦ ਮੁੱਖ ਦਰਵਾਜ਼ੇ ਨੇੜੇ ਵਾਹਨ ਖੜ੍ਹਾ ਕਰਨ ਦੀ ਥਾਂ ਨਾ ਮਿਲੇ।",
        ),
        follows: true,
        why: t(
          "Parking after 9 a.m. is 'unlikely', so a late visitor may not get it; this is weaker than the notice, not stronger.",
          "9 बजे के बाद जगह मिलने की 'संभावना नहीं' है, इसलिए देर से आने वाले को शायद जगह न मिले; यह सूचना से हल्की बात है, अधिक नहीं।",
          "9 ਵਜੇ ਤੋਂ ਬਾਅਦ ਥਾਂ ਮਿਲਣ ਦੀ 'ਸੰਭਾਵਨਾ ਨਹੀਂ' ਹੈ, ਇਸ ਲਈ ਦੇਰ ਨਾਲ ਆਉਣ ਵਾਲੇ ਨੂੰ ਸ਼ਾਇਦ ਥਾਂ ਨਾ ਮਿਲੇ; ਇਹ ਸੂਚਨਾ ਨਾਲੋਂ ਹਲਕੀ ਗੱਲ ਹੈ, ਵੱਧ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Parking near the main gate is sure to be available before 9 a.m.",
          "सुबह 9 बजे से पहले मुख्य द्वार के पास वाहन खड़ा करने की जगह ज़रूर मिलेगी।",
          "ਸਵੇਰੇ 9 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ ਮੁੱਖ ਦਰਵਾਜ਼ੇ ਨੇੜੇ ਵਾਹਨ ਖੜ੍ਹਾ ਕਰਨ ਦੀ ਥਾਂ ਜ਼ਰੂਰ ਮਿਲੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The notice speaks only about the time after 9 a.m.; it makes no promise about parking before 9 a.m.",
          "सूचना केवल 9 बजे के बाद की बात करती है; 9 बजे से पहले जगह मिलने का कोई वादा नहीं करती।",
          "ਸੂਚਨਾ ਸਿਰਫ਼ 9 ਵਜੇ ਤੋਂ ਬਾਅਦ ਦੀ ਗੱਲ ਕਰਦੀ ਹੈ; 9 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ ਥਾਂ ਮਿਲਣ ਦਾ ਕੋਈ ਵਾਅਦਾ ਨਹੀਂ ਕਰਦੀ।",
        ),
      },
      {
        text: t(
          "After 9 a.m., parking will not be available anywhere in Anandpur Sahib.",
          "सुबह 9 बजे के बाद आनंदपुर साहिब में कहीं भी वाहन खड़ा करने की जगह नहीं मिलेगी।",
          "ਸਵੇਰੇ 9 ਵਜੇ ਤੋਂ ਬਾਅਦ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਵਿੱਚ ਕਿਤੇ ਵੀ ਵਾਹਨ ਖੜ੍ਹਾ ਕਰਨ ਦੀ ਥਾਂ ਨਹੀਂ ਮਿਲੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The notice talks only about the main gate and says 'unlikely'; it does not say that no parking will be found anywhere.",
          "सूचना केवल मुख्य द्वार की बात करती है और 'संभावना नहीं' कहती है; यह नहीं कहती कि कहीं भी जगह नहीं मिलेगी।",
          "ਸੂਚਨਾ ਸਿਰਫ਼ ਮੁੱਖ ਦਰਵਾਜ਼ੇ ਦੀ ਗੱਲ ਕਰਦੀ ਹੈ ਅਤੇ 'ਸੰਭਾਵਨਾ ਨਹੀਂ' ਕਹਿੰਦੀ ਹੈ; ਇਹ ਨਹੀਂ ਕਹਿੰਦੀ ਕਿ ਕਿਤੇ ਵੀ ਥਾਂ ਨਹੀਂ ਮਿਲੇਗੀ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL004-PADDY-ARRIVALS",
    ql: "STC-QL-004",
    difficulty: "MEDIUM",
    statement: t(
      "Paddy arrivals at the Khanna grain market are expected to cross 5 lakh tonnes this season, though rain could delay purchases in the first week.",
      "इस बार खन्ना अनाज मंडी में धान की आवक 5 लाख टन से अधिक होने की उम्मीद है, हालाँकि बारिश के कारण पहले सप्ताह में खरीद में देरी हो सकती है।",
      "ਇਸ ਵਾਰ ਖੰਨਾ ਅਨਾਜ ਮੰਡੀ ਵਿੱਚ ਝੋਨੇ ਦੀ ਆਮਦ 5 ਲੱਖ ਟਨ ਤੋਂ ਵੱਧ ਹੋਣ ਦੀ ਉਮੀਦ ਹੈ, ਭਾਵੇਂ ਮੀਂਹ ਕਾਰਨ ਪਹਿਲੇ ਹਫ਼ਤੇ ਖ਼ਰੀਦ ਵਿੱਚ ਦੇਰੀ ਹੋ ਸਕਦੀ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "Paddy arrivals at Khanna are likely to be more than 5 lakh tonnes this season.",
          "इस बार खन्ना में धान की आवक 5 लाख टन से अधिक रहने की संभावना है।",
          "ਇਸ ਵਾਰ ਖੰਨਾ ਵਿੱਚ ਝੋਨੇ ਦੀ ਆਮਦ 5 ਲੱਖ ਟਨ ਤੋਂ ਵੱਧ ਰਹਿਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "'Expected to cross' and 'likely to be more than' carry the same strength, so this simply restates the estimate.",
          "'अधिक होने की उम्मीद' और 'अधिक रहने की संभावना' बराबर ताकत की बातें हैं, इसलिए यह अनुमान को ही दोहराता है।",
          "'ਵੱਧ ਹੋਣ ਦੀ ਉਮੀਦ' ਅਤੇ 'ਵੱਧ ਰਹਿਣ ਦੀ ਸੰਭਾਵਨਾ' ਬਰਾਬਰ ਤਾਕਤ ਦੀਆਂ ਗੱਲਾਂ ਹਨ, ਇਸ ਲਈ ਇਹ ਅਨੁਮਾਨ ਨੂੰ ਹੀ ਦੁਹਰਾਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Purchases at Khanna might get delayed by rain in the first week.",
          "पहले सप्ताह में बारिश के कारण खन्ना में खरीद देर से हो सकती है।",
          "ਪਹਿਲੇ ਹਫ਼ਤੇ ਮੀਂਹ ਕਾਰਨ ਖੰਨਾ ਵਿੱਚ ਖ਼ਰੀਦ ਪਛੜ ਸਕਦੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The statement says rain 'could delay' purchases, and this conclusion also keeps it only as a possibility.",
          "कथन कहता है कि बारिश से खरीद में 'देरी हो सकती है', और यह निष्कर्ष भी इसे केवल संभावना ही रखता है।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਮੀਂਹ ਨਾਲ ਖ਼ਰੀਦ ਵਿੱਚ 'ਦੇਰੀ ਹੋ ਸਕਦੀ ਹੈ', ਅਤੇ ਇਹ ਸਿੱਟਾ ਵੀ ਇਸ ਨੂੰ ਸਿਰਫ਼ ਸੰਭਾਵਨਾ ਹੀ ਰੱਖਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Purchases at Khanna will be delayed in the first week because it is sure to rain.",
          "पहले सप्ताह में खन्ना में खरीद में देरी होगी, क्योंकि बारिश होना तय है।",
          "ਪਹਿਲੇ ਹਫ਼ਤੇ ਖੰਨਾ ਵਿੱਚ ਖ਼ਰੀਦ ਵਿੱਚ ਦੇਰੀ ਹੋਵੇਗੀ, ਕਿਉਂਕਿ ਮੀਂਹ ਪੈਣਾ ਤੈਅ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement says only that rain 'could' delay purchases; it does not say that the rain or the delay is certain.",
          "कथन केवल इतना कहता है कि बारिश से देरी 'हो सकती है'; बारिश या देरी को तय नहीं बताता।",
          "ਕਥਨ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਮੀਂਹ ਨਾਲ ਦੇਰੀ 'ਹੋ ਸਕਦੀ ਹੈ'; ਮੀਂਹ ਜਾਂ ਦੇਰੀ ਨੂੰ ਤੈਅ ਨਹੀਂ ਦੱਸਦਾ।",
        ),
      },
      {
        text: t(
          "Paddy arrivals at Khanna cannot stay below 5 lakh tonnes this season.",
          "इस बार खन्ना में धान की आवक 5 लाख टन से कम नहीं रह सकती।",
          "ਇਸ ਵਾਰ ਖੰਨਾ ਵਿੱਚ ਝੋਨੇ ਦੀ ਆਮਦ 5 ਲੱਖ ਟਨ ਤੋਂ ਘੱਟ ਨਹੀਂ ਰਹਿ ਸਕਦੀ।",
        ),
        follows: false,
        why: t(
          "An 'expected' figure can still be missed; the statement does not make arrivals below 5 lakh tonnes impossible.",
          "'उम्मीद' वाला आँकड़ा पूरा न हो, ऐसा भी हो सकता है; कथन 5 लाख टन से कम आवक को असंभव नहीं बताता।",
          "'ਉਮੀਦ' ਵਾਲਾ ਅੰਕੜਾ ਪੂਰਾ ਨਾ ਹੋਵੇ, ਅਜਿਹਾ ਵੀ ਹੋ ਸਕਦਾ ਹੈ; ਕਥਨ 5 ਲੱਖ ਟਨ ਤੋਂ ਘੱਟ ਆਮਦ ਨੂੰ ਅਸੰਭਵ ਨਹੀਂ ਦੱਸਦਾ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL004-BOWLER-FITNESS",
    ql: "STC-QL-004",
    difficulty: "HARD",
    statement: t(
      "Medical update from the Punjab Ranji Trophy team: fast bowler Gagandeep Brar is unlikely to play the first match, could be fit for the second match, and will definitely miss this week's training camp.",
      "पंजाब रणजी ट्रॉफी टीम की स्वास्थ्य जानकारी: तेज़ गेंदबाज़ गगनदीप बराड़ के पहला मुकाबला खेलने की संभावना नहीं है, दूसरे मुकाबले तक वे पूरी तरह स्वस्थ हो सकते हैं, और इस सप्ताह के प्रशिक्षण शिविर में वे निश्चित रूप से शामिल नहीं होंगे।",
      "ਪੰਜਾਬ ਰਣਜੀ ਟਰਾਫ਼ੀ ਟੀਮ ਦੀ ਸਿਹਤ ਜਾਣਕਾਰੀ: ਤੇਜ਼ ਗੇਂਦਬਾਜ਼ ਗਗਨਦੀਪ ਬਰਾੜ ਦੇ ਪਹਿਲਾ ਮੁਕਾਬਲਾ ਖੇਡਣ ਦੀ ਸੰਭਾਵਨਾ ਨਹੀਂ ਹੈ, ਦੂਜੇ ਮੁਕਾਬਲੇ ਤੱਕ ਉਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ਤੰਦਰੁਸਤ ਹੋ ਸਕਦੇ ਹਨ, ਅਤੇ ਇਸ ਹਫ਼ਤੇ ਦੇ ਸਿਖਲਾਈ ਕੈਂਪ ਵਿੱਚ ਉਹ ਯਕੀਨੀ ਤੌਰ ਤੇ ਸ਼ਾਮਲ ਨਹੀਂ ਹੋਣਗੇ।",
    ),
    conclusions: [
      {
        text: t(
          "Gagandeep Brar may not play the first match.",
          "हो सकता है कि गगनदीप बराड़ पहला मुकाबला न खेलें।",
          "ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਗਗਨਦੀਪ ਬਰਾੜ ਪਹਿਲਾ ਮੁਕਾਬਲਾ ਨਾ ਖੇਡਣ।",
        ),
        follows: true,
        why: t(
          "The bowler is 'unlikely' to play the first match, so 'may not play' is a weaker and safe claim.",
          "उनके पहला मुकाबला खेलने की 'संभावना नहीं' है, इसलिए 'हो सकता है न खेलें' कहना हल्की और सुरक्षित बात है।",
          "ਉਨ੍ਹਾਂ ਦੇ ਪਹਿਲਾ ਮੁਕਾਬਲਾ ਖੇਡਣ ਦੀ 'ਸੰਭਾਵਨਾ ਨਹੀਂ' ਹੈ, ਇਸ ਲਈ 'ਹੋ ਸਕਦਾ ਹੈ ਨਾ ਖੇਡਣ' ਕਹਿਣਾ ਹਲਕੀ ਅਤੇ ਸੁਰੱਖਿਅਤ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Gagandeep Brar will play the second match.",
          "गगनदीप बराड़ दूसरा मुकाबला खेलेंगे।",
          "ਗਗਨਦੀਪ ਬਰਾੜ ਦੂਜਾ ਮੁਕਾਬਲਾ ਖੇਡਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The update says only that the bowler 'could be fit' for the second match; possibly being fit is not the same as surely playing.",
          "जानकारी केवल इतना कहती है कि वे दूसरे मुकाबले तक 'स्वस्थ हो सकते हैं'; शायद स्वस्थ होना पक्का खेलना नहीं है।",
          "ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦੀ ਹੈ ਕਿ ਉਹ ਦੂਜੇ ਮੁਕਾਬਲੇ ਤੱਕ 'ਤੰਦਰੁਸਤ ਹੋ ਸਕਦੇ ਹਨ'; ਸ਼ਾਇਦ ਤੰਦਰੁਸਤ ਹੋਣਾ ਪੱਕਾ ਖੇਡਣਾ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Gagandeep Brar will not attend this week's training camp.",
          "गगनदीप बराड़ इस सप्ताह के प्रशिक्षण शिविर में शामिल नहीं होंगे।",
          "ਗਗਨਦੀਪ ਬਰਾੜ ਇਸ ਹਫ਼ਤੇ ਦੇ ਸਿਖਲਾਈ ਕੈਂਪ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਹੋਣਗੇ।",
        ),
        follows: true,
        why: t(
          "The update says the bowler will 'definitely miss' the camp, so this keeps the same certainty.",
          "जानकारी में साफ़ लिखा है कि वे शिविर में 'निश्चित रूप से शामिल नहीं होंगे', इसलिए यह उसी पक्की बात को दोहराता है।",
          "ਜਾਣਕਾਰੀ ਵਿੱਚ ਸਾਫ਼ ਲਿਖਿਆ ਹੈ ਕਿ ਉਹ ਕੈਂਪ ਵਿੱਚ 'ਯਕੀਨੀ ਤੌਰ ਤੇ ਸ਼ਾਮਲ ਨਹੀਂ ਹੋਣਗੇ', ਇਸ ਲਈ ਇਹ ਉਸੇ ਪੱਕੀ ਗੱਲ ਨੂੰ ਦੁਹਰਾਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Gagandeep Brar cannot become fit before the second match.",
          "गगनदीप बराड़ दूसरे मुकाबले से पहले स्वस्थ नहीं हो सकते।",
          "ਗਗਨਦੀਪ ਬਰਾੜ ਦੂਜੇ ਮੁਕਾਬਲੇ ਤੋਂ ਪਹਿਲਾਂ ਤੰਦਰੁਸਤ ਨਹੀਂ ਹੋ ਸਕਦੇ।",
        ),
        follows: false,
        why: t(
          "The update says the bowler 'could be fit' for the second match, so recovery before it is possible; 'cannot' goes against this.",
          "जानकारी कहती है कि वे दूसरे मुकाबले तक 'स्वस्थ हो सकते हैं', यानी उससे पहले ठीक होना संभव है; 'नहीं हो सकते' इसके उलट है।",
          "ਜਾਣਕਾਰੀ ਕਹਿੰਦੀ ਹੈ ਕਿ ਉਹ ਦੂਜੇ ਮੁਕਾਬਲੇ ਤੱਕ 'ਤੰਦਰੁਸਤ ਹੋ ਸਕਦੇ ਹਨ', ਭਾਵ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਠੀਕ ਹੋਣਾ ਸੰਭਵ ਹੈ; 'ਨਹੀਂ ਹੋ ਸਕਦੇ' ਇਸ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL004-MONSOON-OUTLOOK",
    ql: "STC-QL-004",
    difficulty: "HARD",
    statement: t(
      "Monsoon outlook for Punjab: July rainfall is expected to be about 10 per cent below normal, a dry spell of a week or more cannot be ruled out, and paddy transplanting in the Malwa region might be delayed.",
      "पंजाब के लिए मानसून अनुमान: जुलाई में बारिश सामान्य से लगभग 10 प्रतिशत कम रहने की उम्मीद है, एक सप्ताह या उससे अधिक के सूखे दौर से इनकार नहीं किया जा सकता, और मालवा क्षेत्र में धान की रोपाई में देरी हो सकती है।",
      "ਪੰਜਾਬ ਲਈ ਮਾਨਸੂਨ ਅਨੁਮਾਨ: ਜੁਲਾਈ ਵਿੱਚ ਮੀਂਹ ਆਮ ਨਾਲੋਂ ਲਗਭਗ 10 ਪ੍ਰਤੀਸ਼ਤ ਘੱਟ ਰਹਿਣ ਦੀ ਉਮੀਦ ਹੈ, ਇੱਕ ਹਫ਼ਤੇ ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਦੇ ਸੋਕੇ ਵਾਲੇ ਦੌਰ ਤੋਂ ਇਨਕਾਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ, ਅਤੇ ਮਾਲਵਾ ਖੇਤਰ ਵਿੱਚ ਝੋਨੇ ਦੀ ਲੁਆਈ ਵਿੱਚ ਦੇਰੀ ਹੋ ਸਕਦੀ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "Punjab is likely to get less rain than normal this July.",
          "इस जुलाई में पंजाब में सामान्य से कम बारिश होने की संभावना है।",
          "ਇਸ ਜੁਲਾਈ ਵਿੱਚ ਪੰਜਾਬ ਵਿੱਚ ਆਮ ਨਾਲੋਂ ਘੱਟ ਮੀਂਹ ਪੈਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Rain 'expected to be about 10 per cent below normal' means that less than normal rain is likely.",
          "बारिश के 'सामान्य से लगभग 10 प्रतिशत कम रहने की उम्मीद' का अर्थ है कि सामान्य से कम बारिश की संभावना है।",
          "ਮੀਂਹ ਦੇ 'ਆਮ ਨਾਲੋਂ ਲਗਭਗ 10 ਪ੍ਰਤੀਸ਼ਤ ਘੱਟ ਰਹਿਣ ਦੀ ਉਮੀਦ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਆਮ ਨਾਲੋਂ ਘੱਟ ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "In this monsoon, Punjab may face a dry spell of a week or more.",
          "इस मानसून में पंजाब को एक सप्ताह या उससे अधिक के सूखे दौर का सामना करना पड़ सकता है।",
          "ਇਸ ਮਾਨਸੂਨ ਵਿੱਚ ਪੰਜਾਬ ਨੂੰ ਇੱਕ ਹਫ਼ਤੇ ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਦੇ ਸੋਕੇ ਵਾਲੇ ਦੌਰ ਦਾ ਸਾਹਮਣਾ ਕਰਨਾ ਪੈ ਸਕਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "'Cannot be ruled out' means the dry spell is possible, and 'may face' says exactly that much.",
          "'इनकार नहीं किया जा सकता' का अर्थ है कि सूखा दौर संभव है, और 'सामना करना पड़ सकता है' उतनी ही बात कहता है।",
          "'ਇਨਕਾਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਸੋਕੇ ਵਾਲਾ ਦੌਰ ਸੰਭਵ ਹੈ, ਅਤੇ 'ਸਾਹਮਣਾ ਕਰਨਾ ਪੈ ਸਕਦਾ ਹੈ' ਓਨੀ ਹੀ ਗੱਲ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Punjab will certainly face a dry spell of a week or more this monsoon.",
          "इस मानसून में पंजाब में एक सप्ताह या उससे अधिक का सूखा दौर निश्चित रूप से आएगा।",
          "ਇਸ ਮਾਨਸੂਨ ਵਿੱਚ ਪੰਜਾਬ ਵਿੱਚ ਇੱਕ ਹਫ਼ਤੇ ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਦਾ ਸੋਕੇ ਵਾਲਾ ਦੌਰ ਯਕੀਨੀ ਤੌਰ ਤੇ ਆਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "'Cannot be ruled out' only means it is possible; the word 'cannot' here does not make the dry spell certain.",
          "'इनकार नहीं किया जा सकता' केवल संभावना बताता है; यहाँ 'नहीं' शब्द सूखे दौर को पक्का नहीं बनाता।",
          "'ਇਨਕਾਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ' ਸਿਰਫ਼ ਸੰਭਾਵਨਾ ਦੱਸਦਾ ਹੈ; ਇੱਥੇ 'ਨਹੀਂ' ਸ਼ਬਦ ਸੋਕੇ ਵਾਲੇ ਦੌਰ ਨੂੰ ਪੱਕਾ ਨਹੀਂ ਬਣਾਉਂਦਾ।",
        ),
      },
      {
        text: t(
          "Paddy transplanting will be delayed in every region of Punjab.",
          "पंजाब के हर क्षेत्र में धान की रोपाई में देरी होगी।",
          "ਪੰਜਾਬ ਦੇ ਹਰ ਖੇਤਰ ਵਿੱਚ ਝੋਨੇ ਦੀ ਲੁਆਈ ਵਿੱਚ ਦੇਰੀ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The outlook says a delay 'might' happen and only in the Malwa region; this makes it certain and spreads it to every region.",
          "अनुमान कहता है कि देरी 'हो सकती है' और वह भी केवल मालवा क्षेत्र में; यह निष्कर्ष उसे पक्का बनाकर हर क्षेत्र पर लागू कर देता है।",
          "ਅਨੁਮਾਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਦੇਰੀ 'ਹੋ ਸਕਦੀ ਹੈ' ਅਤੇ ਉਹ ਵੀ ਸਿਰਫ਼ ਮਾਲਵਾ ਖੇਤਰ ਵਿੱਚ; ਇਹ ਸਿੱਟਾ ਉਸ ਨੂੰ ਪੱਕਾ ਬਣਾ ਕੇ ਹਰ ਖੇਤਰ ਤੇ ਲਾਗੂ ਕਰ ਦਿੰਦਾ ਹੈ।",
        ),
      },
    ],
  },
  /* ------------------------------------------------------------------ */
  /* STC-QL-005 comparisons and rankings                                */
  /* ------------------------------------------------------------------ */
  {
    id: "STC2-QL005-VEGETABLE-PRICES",
    ql: "STC-QL-005",
    difficulty: "EASY",
    statement: t(
      "In the Ludhiana vegetable market today, tomatoes are selling at 40 rupees a kilogram, which is more than the price of onions but less than the price of peas.",
      "आज लुधियाना की सब्ज़ी मंडी में टमाटर 40 रुपये प्रति किलोग्राम बिक रहे हैं, जो प्याज़ के भाव से अधिक लेकिन मटर के भाव से कम है।",
      "ਅੱਜ ਲੁਧਿਆਣਾ ਦੀ ਸਬਜ਼ੀ ਮੰਡੀ ਵਿੱਚ ਟਮਾਟਰ 40 ਰੁਪਏ ਪ੍ਰਤੀ ਕਿਲੋਗ੍ਰਾਮ ਵਿਕ ਰਹੇ ਹਨ, ਜੋ ਪਿਆਜ਼ ਦੇ ਭਾਅ ਨਾਲੋਂ ਵੱਧ ਪਰ ਮਟਰ ਦੇ ਭਾਅ ਨਾਲੋਂ ਘੱਟ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "Peas are costlier than onions in the market today.",
          "आज मंडी में मटर प्याज़ से महँगे हैं।",
          "ਅੱਜ ਮੰਡੀ ਵਿੱਚ ਮਟਰ ਪਿਆਜ਼ ਨਾਲੋਂ ਮਹਿੰਗੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "Peas cost more than tomatoes, and tomatoes cost more than onions, so peas cost more than onions.",
          "मटर टमाटर से महँगे हैं और टमाटर प्याज़ से महँगे हैं, इसलिए मटर प्याज़ से महँगे हैं।",
          "ਮਟਰ ਟਮਾਟਰਾਂ ਨਾਲੋਂ ਮਹਿੰਗੇ ਹਨ ਅਤੇ ਟਮਾਟਰ ਪਿਆਜ਼ ਨਾਲੋਂ ਮਹਿੰਗੇ ਹਨ, ਇਸ ਲਈ ਮਟਰ ਪਿਆਜ਼ ਨਾਲੋਂ ਮਹਿੰਗੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Onions are selling for less than 40 rupees a kilogram today.",
          "आज प्याज़ 40 रुपये प्रति किलोग्राम से कम में बिक रहा है।",
          "ਅੱਜ ਪਿਆਜ਼ 40 ਰੁਪਏ ਪ੍ਰਤੀ ਕਿਲੋਗ੍ਰਾਮ ਤੋਂ ਘੱਟ ਵਿੱਚ ਵਿਕ ਰਿਹਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The tomato price of 40 rupees is more than the onion price, so onions cost less than 40 rupees.",
          "टमाटर का 40 रुपये का भाव प्याज़ के भाव से अधिक है, इसलिए प्याज़ 40 रुपये से सस्ता है।",
          "ਟਮਾਟਰ ਦਾ 40 ਰੁਪਏ ਦਾ ਭਾਅ ਪਿਆਜ਼ ਦੇ ਭਾਅ ਨਾਲੋਂ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਪਿਆਜ਼ 40 ਰੁਪਏ ਨਾਲੋਂ ਸਸਤਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Peas are the costliest vegetable in the Ludhiana market today.",
          "आज लुधियाना मंडी में मटर सबसे महँगी सब्ज़ी है।",
          "ਅੱਜ ਲੁਧਿਆਣਾ ਮੰਡੀ ਵਿੱਚ ਮਟਰ ਸਭ ਤੋਂ ਮਹਿੰਗੀ ਸਬਜ਼ੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Only three vegetables are compared; other vegetables in the market may cost even more than peas.",
          "केवल तीन सब्ज़ियों की तुलना की गई है; मंडी में दूसरी सब्ज़ियाँ मटर से भी महँगी हो सकती हैं।",
          "ਸਿਰਫ਼ ਤਿੰਨ ਸਬਜ਼ੀਆਂ ਦੀ ਤੁਲਨਾ ਕੀਤੀ ਗਈ ਹੈ; ਮੰਡੀ ਵਿੱਚ ਹੋਰ ਸਬਜ਼ੀਆਂ ਮਟਰ ਨਾਲੋਂ ਵੀ ਮਹਿੰਗੀਆਂ ਹੋ ਸਕਦੀਆਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Tomatoes are costlier today than they were last week.",
          "टमाटर पिछले सप्ताह की तुलना में आज महँगे हैं।",
          "ਟਮਾਟਰ ਪਿਛਲੇ ਹਫ਼ਤੇ ਨਾਲੋਂ ਅੱਜ ਮਹਿੰਗੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement gives only today's prices; it says nothing about last week.",
          "कथन में केवल आज के भाव दिए गए हैं; पिछले सप्ताह के बारे में कुछ नहीं कहा गया।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਅੱਜ ਦੇ ਭਾਅ ਦਿੱਤੇ ਗਏ ਹਨ; ਪਿਛਲੇ ਹਫ਼ਤੇ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL005-QUIZ-RANKS",
    ql: "STC-QL-005",
    difficulty: "EASY",
    statement: t(
      "In the district-level quiz contest at Hoshiarpur, Simran was ranked third and Aman was ranked fifth among 40 participants.",
      "होशियारपुर की ज़िला स्तरीय प्रश्नोत्तरी प्रतियोगिता में 40 प्रतिभागियों में सिमरन को तीसरा और अमन को पाँचवाँ स्थान मिला।",
      "ਹੁਸ਼ਿਆਰਪੁਰ ਦੇ ਜ਼ਿਲ੍ਹਾ ਪੱਧਰੀ ਪ੍ਰਸ਼ਨੋਤਰੀ ਮੁਕਾਬਲੇ ਵਿੱਚ 40 ਭਾਗੀਦਾਰਾਂ ਵਿੱਚੋਂ ਸਿਮਰਨ ਨੂੰ ਤੀਜਾ ਅਤੇ ਅਮਨ ਨੂੰ ਪੰਜਵਾਂ ਸਥਾਨ ਮਿਲਿਆ।",
    ),
    conclusions: [
      {
        text: t(
          "Simran was ranked above Aman in the contest.",
          "प्रतियोगिता में सिमरन का स्थान अमन से ऊपर था।",
          "ਮੁਕਾਬਲੇ ਵਿੱਚ ਸਿਮਰਨ ਦਾ ਸਥਾਨ ਅਮਨ ਤੋਂ ਉੱਪਰ ਸੀ।",
        ),
        follows: true,
        why: t(
          "Third place comes before fifth place, so Simran's rank was above Aman's.",
          "तीसरा स्थान पाँचवें स्थान से पहले आता है, इसलिए सिमरन का स्थान अमन से ऊपर था।",
          "ਤੀਜਾ ਸਥਾਨ ਪੰਜਵੇਂ ਸਥਾਨ ਤੋਂ ਪਹਿਲਾਂ ਆਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਸਿਮਰਨ ਦਾ ਸਥਾਨ ਅਮਨ ਤੋਂ ਉੱਪਰ ਸੀ।",
        ),
      },
      {
        text: t(
          "Exactly one participant was ranked between Simran and Aman.",
          "सिमरन और अमन के बीच ठीक एक प्रतिभागी का स्थान था।",
          "ਸਿਮਰਨ ਅਤੇ ਅਮਨ ਦੇ ਵਿਚਕਾਰ ਠੀਕ ਇੱਕ ਭਾਗੀਦਾਰ ਦਾ ਸਥਾਨ ਸੀ।",
        ),
        follows: true,
        why: t(
          "Between third and fifth there is only the fourth place, so one participant comes between them.",
          "तीसरे और पाँचवें स्थान के बीच केवल चौथा स्थान है, इसलिए उनके बीच एक प्रतिभागी है।",
          "ਤੀਜੇ ਅਤੇ ਪੰਜਵੇਂ ਸਥਾਨ ਦੇ ਵਿਚਕਾਰ ਸਿਰਫ਼ ਚੌਥਾ ਸਥਾਨ ਹੈ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ਇੱਕ ਭਾਗੀਦਾਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "Aman's rank was fifth from the bottom.",
          "नीचे से अमन का स्थान पाँचवाँ था।",
          "ਹੇਠਾਂ ਤੋਂ ਅਮਨ ਦਾ ਸਥਾਨ ਪੰਜਵਾਂ ਸੀ।",
        ),
        follows: false,
        why: t(
          "Aman's rank was fifth from the top; among 40 participants that is 36th from the bottom, not fifth.",
          "अमन का स्थान ऊपर से पाँचवाँ था; 40 प्रतिभागियों में यह नीचे से 36वाँ होता है, पाँचवाँ नहीं।",
          "ਅਮਨ ਦਾ ਸਥਾਨ ਉੱਪਰੋਂ ਪੰਜਵਾਂ ਸੀ; 40 ਭਾਗੀਦਾਰਾਂ ਵਿੱਚ ਇਹ ਹੇਠਾਂ ਤੋਂ 36ਵਾਂ ਬਣਦਾ ਹੈ, ਪੰਜਵਾਂ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Simran won a prize in the quiz contest.",
          "सिमरन को प्रश्नोत्तरी प्रतियोगिता में पुरस्कार मिला।",
          "ਸਿਮਰਨ ਨੂੰ ਪ੍ਰਸ਼ਨੋਤਰੀ ਮੁਕਾਬਲੇ ਵਿੱਚ ਇਨਾਮ ਮਿਲਿਆ।",
        ),
        follows: false,
        why: t(
          "Only the ranks are given; the statement does not say whether third place got any prize.",
          "केवल स्थान बताए गए हैं; कथन यह नहीं बताता कि तीसरे स्थान को कोई पुरस्कार मिला या नहीं।",
          "ਸਿਰਫ਼ ਸਥਾਨ ਦੱਸੇ ਗਏ ਹਨ; ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਤੀਜੇ ਸਥਾਨ ਨੂੰ ਕੋਈ ਇਨਾਮ ਮਿਲਿਆ ਜਾਂ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL005-SPRINT-RACE",
    ql: "STC-QL-005",
    difficulty: "EASY",
    statement: t(
      "In the 100-metre race at the inter-college athletics meet in Patiala, Manpreet finished the race before Kuldeep, and Harman also finished before Kuldeep.",
      "पटियाला की अंतर-महाविद्यालय खेल प्रतियोगिता की 100 मीटर दौड़ में मनप्रीत ने कुलदीप से पहले दौड़ पूरी की, और हरमन ने भी कुलदीप से पहले दौड़ पूरी की।",
      "ਪਟਿਆਲਾ ਦੇ ਅੰਤਰ-ਕਾਲਜ ਖੇਡ ਮੁਕਾਬਲੇ ਦੀ 100 ਮੀਟਰ ਦੌੜ ਵਿੱਚ ਮਨਪ੍ਰੀਤ ਨੇ ਕੁਲਦੀਪ ਤੋਂ ਪਹਿਲਾਂ ਦੌੜ ਪੂਰੀ ਕੀਤੀ, ਅਤੇ ਹਰਮਨ ਨੇ ਵੀ ਕੁਲਦੀਪ ਤੋਂ ਪਹਿਲਾਂ ਦੌੜ ਪੂਰੀ ਕੀਤੀ।",
    ),
    conclusions: [
      {
        text: t(
          "Of these three runners, Kuldeep finished the race last.",
          "इन तीन धावकों में कुलदीप ने सबसे बाद में दौड़ पूरी की।",
          "ਇਨ੍ਹਾਂ ਤਿੰਨ ਦੌੜਾਕਾਂ ਵਿੱਚੋਂ ਕੁਲਦੀਪ ਨੇ ਸਭ ਤੋਂ ਬਾਅਦ ਵਿੱਚ ਦੌੜ ਪੂਰੀ ਕੀਤੀ।",
        ),
        follows: true,
        why: t(
          "Both Manpreet and Harman finished before Kuldeep, so among these three Kuldeep's place was the last.",
          "मनप्रीत और हरमन दोनों ने कुलदीप से पहले दौड़ पूरी की, इसलिए इन तीनों में कुलदीप का स्थान सबसे पीछे था।",
          "ਮਨਪ੍ਰੀਤ ਅਤੇ ਹਰਮਨ ਦੋਵਾਂ ਨੇ ਕੁਲਦੀਪ ਤੋਂ ਪਹਿਲਾਂ ਦੌੜ ਪੂਰੀ ਕੀਤੀ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਤਿੰਨਾਂ ਵਿੱਚ ਕੁਲਦੀਪ ਦਾ ਸਥਾਨ ਸਭ ਤੋਂ ਪਿੱਛੇ ਸੀ।",
        ),
      },
      {
        text: t(
          "Manpreet finished the race before Harman.",
          "मनप्रीत ने हरमन से पहले दौड़ पूरी की।",
          "ਮਨਪ੍ਰੀਤ ਨੇ ਹਰਮਨ ਤੋਂ ਪਹਿਲਾਂ ਦੌੜ ਪੂਰੀ ਕੀਤੀ।",
        ),
        follows: false,
        why: t(
          "Each of them is compared only with Kuldeep; Manpreet and Harman are never compared with each other.",
          "दोनों की तुलना केवल कुलदीप से की गई है; मनप्रीत और हरमन की आपस में तुलना नहीं की गई।",
          "ਦੋਵਾਂ ਦੀ ਤੁਲਨਾ ਸਿਰਫ਼ ਕੁਲਦੀਪ ਨਾਲ ਕੀਤੀ ਗਈ ਹੈ; ਮਨਪ੍ਰੀਤ ਅਤੇ ਹਰਮਨ ਦੀ ਆਪਸ ਵਿੱਚ ਤੁਲਨਾ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "Kuldeep finished last among all the runners in the race.",
          "दौड़ के सभी धावकों में कुलदीप का स्थान सबसे आखिरी था।",
          "ਦੌੜ ਦੇ ਸਾਰੇ ਦੌੜਾਕਾਂ ਵਿੱਚੋਂ ਕੁਲਦੀਪ ਦਾ ਸਥਾਨ ਸਭ ਤੋਂ ਆਖ਼ਰੀ ਸੀ।",
        ),
        follows: false,
        why: t(
          "The race may have had other runners too; we know only that two runners finished before Kuldeep.",
          "दौड़ में दूसरे धावक भी हो सकते हैं; हमें केवल इतना पता है कि दो धावकों ने कुलदीप से पहले दौड़ पूरी की।",
          "ਦੌੜ ਵਿੱਚ ਹੋਰ ਦੌੜਾਕ ਵੀ ਹੋ ਸਕਦੇ ਹਨ; ਸਾਨੂੰ ਸਿਰਫ਼ ਇੰਨਾ ਪਤਾ ਹੈ ਕਿ ਦੋ ਦੌੜਾਕਾਂ ਨੇ ਕੁਲਦੀਪ ਤੋਂ ਪਹਿਲਾਂ ਦੌੜ ਪੂਰੀ ਕੀਤੀ।",
        ),
      },
      {
        text: t(
          "Kuldeep finished the race before Harman.",
          "कुलदीप ने हरमन से पहले दौड़ पूरी की।",
          "ਕੁਲਦੀਪ ਨੇ ਹਰਮਨ ਤੋਂ ਪਹਿਲਾਂ ਦੌੜ ਪੂਰੀ ਕੀਤੀ।",
        ),
        follows: false,
        why: t(
          "This reverses the statement, which says that Harman finished before Kuldeep.",
          "यह कथन को उलट देता है; कथन के अनुसार हरमन ने कुलदीप से पहले दौड़ पूरी की।",
          "ਇਹ ਕਥਨ ਨੂੰ ਉਲਟਾ ਦਿੰਦਾ ਹੈ; ਕਥਨ ਅਨੁਸਾਰ ਹਰਮਨ ਨੇ ਕੁਲਦੀਪ ਤੋਂ ਪਹਿਲਾਂ ਦੌੜ ਪੂਰੀ ਕੀਤੀ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL005-MATHS-MARKS",
    ql: "STC-QL-005",
    difficulty: "MEDIUM",
    statement: t(
      "In the half-yearly Mathematics test, Neha scored 72 marks, which was 8 more than Ritika and 6 fewer than Jaspreet.",
      "अर्धवार्षिक गणित परीक्षा में नेहा ने 72 अंक प्राप्त किए, जो रितिका से 8 अधिक और जसप्रीत से 6 कम थे।",
      "ਛਿਮਾਹੀ ਗਣਿਤ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਨੇਹਾ ਨੇ 72 ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ, ਜੋ ਰਿਤਿਕਾ ਨਾਲੋਂ 8 ਵੱਧ ਅਤੇ ਜਸਪ੍ਰੀਤ ਨਾਲੋਂ 6 ਘੱਟ ਸਨ।",
    ),
    conclusions: [
      {
        text: t(
          "Jaspreet scored 78 marks in the Mathematics test.",
          "गणित परीक्षा में जसप्रीत ने 78 अंक प्राप्त किए।",
          "ਗਣਿਤ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਜਸਪ੍ਰੀਤ ਨੇ 78 ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ।",
        ),
        follows: true,
        why: t(
          "Neha's 72 is 6 fewer than Jaspreet's marks, so Jaspreet scored 72 plus 6, that is 78.",
          "नेहा के 72 अंक जसप्रीत से 6 कम हैं, इसलिए जसप्रीत के अंक 72 और 6 मिलाकर 78 हैं।",
          "ਨੇਹਾ ਦੇ 72 ਅੰਕ ਜਸਪ੍ਰੀਤ ਨਾਲੋਂ 6 ਘੱਟ ਹਨ, ਇਸ ਲਈ ਜਸਪ੍ਰੀਤ ਦੇ ਅੰਕ 72 ਅਤੇ 6 ਮਿਲਾ ਕੇ 78 ਹਨ।",
        ),
      },
      {
        text: t(
          "Ritika scored 64 marks in the Mathematics test.",
          "गणित परीक्षा में रितिका ने 64 अंक प्राप्त किए।",
          "ਗਣਿਤ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਰਿਤਿਕਾ ਨੇ 64 ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ।",
        ),
        follows: true,
        why: t(
          "Neha's 72 is 8 more than Ritika's marks, so Ritika scored 72 minus 8, that is 64.",
          "नेहा के 72 अंक रितिका से 8 अधिक हैं, इसलिए रितिका के अंक 72 में से 8 घटाकर 64 हैं।",
          "ਨੇਹਾ ਦੇ 72 ਅੰਕ ਰਿਤਿਕਾ ਨਾਲੋਂ 8 ਵੱਧ ਹਨ, ਇਸ ਲਈ ਰਿਤਿਕਾ ਦੇ ਅੰਕ 72 ਵਿੱਚੋਂ 8 ਘਟਾ ਕੇ 64 ਹਨ।",
        ),
      },
      {
        text: t(
          "In Mathematics, Jaspreet scored 14 marks more than Ritika.",
          "गणित में जसप्रीत ने रितिका से 14 अंक अधिक प्राप्त किए।",
          "ਗਣਿਤ ਵਿੱਚ ਜਸਪ੍ਰੀਤ ਨੇ ਰਿਤਿਕਾ ਨਾਲੋਂ 14 ਅੰਕ ਵੱਧ ਪ੍ਰਾਪਤ ਕੀਤੇ।",
        ),
        follows: true,
        why: t(
          "Jaspreet scored 78 and Ritika 64, and 78 minus 64 is 14.",
          "जसप्रीत के 78 और रितिका के 64 अंक हैं, और 78 में से 64 घटाने पर 14 बचते हैं।",
          "ਜਸਪ੍ਰੀਤ ਦੇ 78 ਅਤੇ ਰਿਤਿਕਾ ਦੇ 64 ਅੰਕ ਹਨ, ਅਤੇ 78 ਵਿੱਚੋਂ 64 ਘਟਾਉਣ ਤੇ 14 ਬਚਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Ritika scored the lowest marks of all the students who took the test.",
          "परीक्षा देने वाले सभी विद्यार्थियों में सबसे कम अंक रितिका के थे।",
          "ਪ੍ਰੀਖਿਆ ਦੇਣ ਵਾਲੇ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਘੱਟ ਅੰਕ ਰਿਤਿਕਾ ਦੇ ਸਨ।",
        ),
        follows: false,
        why: t(
          "Only three students are compared; other students who took the test may have scored less than Ritika.",
          "केवल तीन विद्यार्थियों की तुलना की गई है; परीक्षा देने वाले दूसरे विद्यार्थियों के अंक रितिका से कम हो सकते हैं।",
          "ਸਿਰਫ਼ ਤਿੰਨ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਤੁਲਨਾ ਕੀਤੀ ਗਈ ਹੈ; ਪ੍ਰੀਖਿਆ ਦੇਣ ਵਾਲੇ ਹੋਰ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਅੰਕ ਰਿਤਿਕਾ ਨਾਲੋਂ ਘੱਟ ਹੋ ਸਕਦੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL005-MUSTARD-OIL",
    ql: "STC-QL-005",
    difficulty: "MEDIUM",
    statement: t(
      "A consumer group in Jalandhar found that a 5-litre tin of mustard oil costs 50 rupees less at the cooperative store than at a big shop on Mall Road, and the big shop charges 30 rupees more than a grocery shop in Model Town.",
      "जालंधर के एक उपभोक्ता समूह ने पाया कि सरसों के तेल का 5 लीटर का डिब्बा सहकारी भंडार में माल रोड की एक बड़ी दुकान से 50 रुपये सस्ता मिलता है, और वह बड़ी दुकान मॉडल टाउन की एक किराने की दुकान से 30 रुपये अधिक लेती है।",
      "ਜਲੰਧਰ ਦੇ ਇੱਕ ਖਪਤਕਾਰ ਸਮੂਹ ਨੇ ਪਾਇਆ ਕਿ ਸਰ੍ਹੋਂ ਦੇ ਤੇਲ ਦਾ 5 ਲੀਟਰ ਦਾ ਡੱਬਾ ਸਹਿਕਾਰੀ ਭੰਡਾਰ ਵਿੱਚ ਮਾਲ ਰੋਡ ਦੀ ਇੱਕ ਵੱਡੀ ਦੁਕਾਨ ਨਾਲੋਂ 50 ਰੁਪਏ ਸਸਤਾ ਮਿਲਦਾ ਹੈ, ਅਤੇ ਉਹ ਵੱਡੀ ਦੁਕਾਨ ਮਾਡਲ ਟਾਊਨ ਦੀ ਇੱਕ ਕਰਿਆਨੇ ਦੀ ਦੁਕਾਨ ਨਾਲੋਂ 30 ਰੁਪਏ ਵੱਧ ਲੈਂਦੀ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "The tin costs 20 rupees less at the cooperative store than at the Model Town grocery shop.",
          "यह डिब्बा सहकारी भंडार में मॉडल टाउन की किराने की दुकान से 20 रुपये सस्ता है।",
          "ਇਹ ਡੱਬਾ ਸਹਿਕਾਰੀ ਭੰਡਾਰ ਵਿੱਚ ਮਾਡਲ ਟਾਊਨ ਦੀ ਕਰਿਆਨੇ ਦੀ ਦੁਕਾਨ ਨਾਲੋਂ 20 ਰੁਪਏ ਸਸਤਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The cooperative store is 50 rupees cheaper than the big shop, and the grocery shop is 30 rupees cheaper than it; 50 minus 30 is 20.",
          "सहकारी भंडार बड़ी दुकान से 50 रुपये सस्ता है और किराने की दुकान उससे 30 रुपये सस्ती है; 50 में से 30 घटाने पर 20 बचते हैं।",
          "ਸਹਿਕਾਰੀ ਭੰਡਾਰ ਵੱਡੀ ਦੁਕਾਨ ਨਾਲੋਂ 50 ਰੁਪਏ ਸਸਤਾ ਹੈ ਅਤੇ ਕਰਿਆਨੇ ਦੀ ਦੁਕਾਨ ਉਸ ਨਾਲੋਂ 30 ਰੁਪਏ ਸਸਤੀ ਹੈ; 50 ਵਿੱਚੋਂ 30 ਘਟਾਉਣ ਤੇ 20 ਬਚਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Of these three shops, the big shop on Mall Road charges the most for the tin.",
          "इन तीन दुकानों में माल रोड की बड़ी दुकान इस डिब्बे के सबसे अधिक पैसे लेती है।",
          "ਇਨ੍ਹਾਂ ਤਿੰਨ ਦੁਕਾਨਾਂ ਵਿੱਚੋਂ ਮਾਲ ਰੋਡ ਦੀ ਵੱਡੀ ਦੁਕਾਨ ਇਸ ਡੱਬੇ ਦੇ ਸਭ ਤੋਂ ਵੱਧ ਪੈਸੇ ਲੈਂਦੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Both the other shops charge less than the big shop, so it is the costliest of the three.",
          "बाकी दोनों दुकानें बड़ी दुकान से कम पैसे लेती हैं, इसलिए तीनों में वही सबसे महँगी है।",
          "ਬਾਕੀ ਦੋਵੇਂ ਦੁਕਾਨਾਂ ਵੱਡੀ ਦੁਕਾਨ ਨਾਲੋਂ ਘੱਟ ਪੈਸੇ ਲੈਂਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਉਹੀ ਸਭ ਤੋਂ ਮਹਿੰਗੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "The Model Town grocery shop is the cheapest of the three shops.",
          "तीनों दुकानों में मॉडल टाउन की किराने की दुकान सबसे सस्ती है।",
          "ਤਿੰਨਾਂ ਦੁਕਾਨਾਂ ਵਿੱਚੋਂ ਮਾਡਲ ਟਾਊਨ ਦੀ ਕਰਿਆਨੇ ਦੀ ਦੁਕਾਨ ਸਭ ਤੋਂ ਸਸਤੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The cooperative store sells the tin 20 rupees cheaper than the grocery shop, so the grocery shop is not the cheapest.",
          "सहकारी भंडार यह डिब्बा किराने की दुकान से 20 रुपये सस्ता बेचता है, इसलिए किराने की दुकान सबसे सस्ती नहीं है।",
          "ਸਹਿਕਾਰੀ ਭੰਡਾਰ ਇਹ ਡੱਬਾ ਕਰਿਆਨੇ ਦੀ ਦੁਕਾਨ ਨਾਲੋਂ 20 ਰੁਪਏ ਸਸਤਾ ਵੇਚਦਾ ਹੈ, ਇਸ ਲਈ ਕਰਿਆਨੇ ਦੀ ਦੁਕਾਨ ਸਭ ਤੋਂ ਸਸਤੀ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The cooperative store sells mustard oil at the lowest price in Jalandhar.",
          "सहकारी भंडार जालंधर में सबसे कम दाम पर सरसों का तेल बेचता है।",
          "ਸਹਿਕਾਰੀ ਭੰਡਾਰ ਜਲੰਧਰ ਵਿੱਚ ਸਭ ਤੋਂ ਘੱਟ ਕੀਮਤ ਤੇ ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ ਵੇਚਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Only three shops are compared; other shops in Jalandhar may sell it even cheaper.",
          "केवल तीन दुकानों की तुलना की गई है; जालंधर की दूसरी दुकानें इसे और भी सस्ता बेच सकती हैं।",
          "ਸਿਰਫ਼ ਤਿੰਨ ਦੁਕਾਨਾਂ ਦੀ ਤੁਲਨਾ ਕੀਤੀ ਗਈ ਹੈ; ਜਲੰਧਰ ਦੀਆਂ ਹੋਰ ਦੁਕਾਨਾਂ ਇਸ ਨੂੰ ਹੋਰ ਵੀ ਸਸਤਾ ਵੇਚ ਸਕਦੀਆਂ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL005-BUILDING-HEIGHTS",
    ql: "STC-QL-005",
    difficulty: "MEDIUM",
    statement: t(
      "Near the bus stand in Bathinda, the bank building is taller than the post office, and the hotel is also taller than the post office but shorter than the hospital.",
      "बठिंडा के बस अड्डे के पास बैंक का भवन डाकघर से ऊँचा है, और होटल भी डाकघर से ऊँचा है लेकिन अस्पताल से नीचा है।",
      "ਬਠਿੰਡਾ ਦੇ ਬੱਸ ਅੱਡੇ ਨੇੜੇ ਬੈਂਕ ਦੀ ਇਮਾਰਤ ਡਾਕਘਰ ਨਾਲੋਂ ਉੱਚੀ ਹੈ, ਅਤੇ ਹੋਟਲ ਵੀ ਡਾਕਘਰ ਨਾਲੋਂ ਉੱਚਾ ਹੈ ਪਰ ਹਸਪਤਾਲ ਨਾਲੋਂ ਨੀਵਾਂ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "The hospital is taller than the post office.",
          "अस्पताल डाकघर से ऊँचा है।",
          "ਹਸਪਤਾਲ ਡਾਕਘਰ ਨਾਲੋਂ ਉੱਚਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The hospital is taller than the hotel, and the hotel is taller than the post office.",
          "अस्पताल होटल से ऊँचा है और होटल डाकघर से ऊँचा है।",
          "ਹਸਪਤਾਲ ਹੋਟਲ ਨਾਲੋਂ ਉੱਚਾ ਹੈ ਅਤੇ ਹੋਟਲ ਡਾਕਘਰ ਨਾਲੋਂ ਉੱਚਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The bank building is taller than the hotel.",
          "बैंक का भवन होटल से ऊँचा है।",
          "ਬੈਂਕ ਦੀ ਇਮਾਰਤ ਹੋਟਲ ਨਾਲੋਂ ਉੱਚੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The bank building and the hotel are each compared only with the post office, never with each other.",
          "बैंक के भवन और होटल की तुलना केवल डाकघर से की गई है, आपस में नहीं।",
          "ਬੈਂਕ ਦੀ ਇਮਾਰਤ ਅਤੇ ਹੋਟਲ ਦੀ ਤੁਲਨਾ ਸਿਰਫ਼ ਡਾਕਘਰ ਨਾਲ ਕੀਤੀ ਗਈ ਹੈ, ਆਪਸ ਵਿੱਚ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The post office is shorter than both the bank building and the hotel.",
          "डाकघर बैंक के भवन और होटल दोनों से नीचा है।",
          "ਡਾਕਘਰ ਬੈਂਕ ਦੀ ਇਮਾਰਤ ਅਤੇ ਹੋਟਲ ਦੋਵਾਂ ਨਾਲੋਂ ਨੀਵਾਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The statement says that the bank building and the hotel are each taller than the post office.",
          "कथन कहता है कि बैंक का भवन और होटल दोनों ही डाकघर से ऊँचे हैं।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਬੈਂਕ ਦੀ ਇਮਾਰਤ ਅਤੇ ਹੋਟਲ ਦੋਵੇਂ ਹੀ ਡਾਕਘਰ ਨਾਲੋਂ ਉੱਚੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "The hospital is the tallest of these four buildings.",
          "इन चार भवनों में अस्पताल सबसे ऊँचा है।",
          "ਇਨ੍ਹਾਂ ਚਾਰ ਇਮਾਰਤਾਂ ਵਿੱਚੋਂ ਹਸਪਤਾਲ ਸਭ ਤੋਂ ਉੱਚਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The hospital is compared with the hotel but not with the bank building, so the bank building could be taller than the hospital.",
          "अस्पताल की तुलना होटल से की गई है, बैंक के भवन से नहीं, इसलिए बैंक का भवन अस्पताल से ऊँचा भी हो सकता है।",
          "ਹਸਪਤਾਲ ਦੀ ਤੁਲਨਾ ਹੋਟਲ ਨਾਲ ਕੀਤੀ ਗਈ ਹੈ, ਬੈਂਕ ਦੀ ਇਮਾਰਤ ਨਾਲ ਨਹੀਂ, ਇਸ ਲਈ ਬੈਂਕ ਦੀ ਇਮਾਰਤ ਹਸਪਤਾਲ ਨਾਲੋਂ ਉੱਚੀ ਵੀ ਹੋ ਸਕਦੀ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL005-CRICKET-RUNS",
    ql: "STC-QL-005",
    difficulty: "MEDIUM",
    statement: t(
      "In the final of the inter-district cricket tournament, Amritsar scored 210 runs, which was 15 runs fewer than Jalandhar. In its semi-final, Patiala had scored 230 runs but still lost.",
      "अंतर-ज़िला क्रिकेट प्रतियोगिता के फ़ाइनल में अमृतसर ने 210 रन बनाए, जो जालंधर से 15 रन कम थे। अपने सेमीफ़ाइनल में पटियाला ने 230 रन बनाए थे, फिर भी वह हार गया था।",
      "ਅੰਤਰ-ਜ਼ਿਲ੍ਹਾ ਕ੍ਰਿਕਟ ਮੁਕਾਬਲੇ ਦੇ ਫ਼ਾਈਨਲ ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਨੇ 210 ਦੌੜਾਂ ਬਣਾਈਆਂ, ਜੋ ਜਲੰਧਰ ਨਾਲੋਂ 15 ਦੌੜਾਂ ਘੱਟ ਸਨ। ਆਪਣੇ ਸੈਮੀਫ਼ਾਈਨਲ ਵਿੱਚ ਪਟਿਆਲਾ ਨੇ 230 ਦੌੜਾਂ ਬਣਾਈਆਂ ਸਨ, ਫਿਰ ਵੀ ਉਹ ਹਾਰ ਗਿਆ ਸੀ।",
    ),
    conclusions: [
      {
        text: t(
          "Jalandhar scored 225 runs in the final.",
          "फ़ाइनल में जालंधर ने 225 रन बनाए।",
          "ਫ਼ਾਈਨਲ ਵਿੱਚ ਜਲੰਧਰ ਨੇ 225 ਦੌੜਾਂ ਬਣਾਈਆਂ।",
        ),
        follows: true,
        why: t(
          "Amritsar's 210 was 15 runs fewer than Jalandhar's score, and 210 plus 15 is 225.",
          "अमृतसर के 210 रन जालंधर से 15 कम थे, और 210 में 15 जोड़ने पर 225 होते हैं।",
          "ਅੰਮ੍ਰਿਤਸਰ ਦੀਆਂ 210 ਦੌੜਾਂ ਜਲੰਧਰ ਨਾਲੋਂ 15 ਘੱਟ ਸਨ, ਅਤੇ 210 ਵਿੱਚ 15 ਜੋੜਨ ਤੇ 225 ਬਣਦੀਆਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Patiala's score in its semi-final was higher than Jalandhar's score in the final.",
          "सेमीफ़ाइनल में पटियाला का स्कोर फ़ाइनल में जालंधर के स्कोर से अधिक था।",
          "ਸੈਮੀਫ਼ਾਈਨਲ ਵਿੱਚ ਪਟਿਆਲਾ ਦਾ ਸਕੋਰ ਫ਼ਾਈਨਲ ਵਿੱਚ ਜਲੰਧਰ ਦੇ ਸਕੋਰ ਨਾਲੋਂ ਵੱਧ ਸੀ।",
        ),
        follows: true,
        why: t(
          "Patiala scored 230 runs and Jalandhar 225 runs, so Patiala's score was higher.",
          "पटियाला ने 230 और जालंधर ने 225 रन बनाए, इसलिए पटियाला का स्कोर अधिक था।",
          "ਪਟਿਆਲਾ ਨੇ 230 ਅਤੇ ਜਲੰਧਰ ਨੇ 225 ਦੌੜਾਂ ਬਣਾਈਆਂ, ਇਸ ਲਈ ਪਟਿਆਲਾ ਦਾ ਸਕੋਰ ਵੱਧ ਸੀ।",
        ),
      },
      {
        text: t(
          "Patiala is a stronger team than Jalandhar.",
          "पटियाला जालंधर से अधिक मज़बूत टीम है।",
          "ਪਟਿਆਲਾ ਜਲੰਧਰ ਨਾਲੋਂ ਵੱਧ ਮਜ਼ਬੂਤ ਟੀਮ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Runs scored in two different matches do not show which team is stronger; Patiala even lost its match.",
          "दो अलग-अलग मुकाबलों के रनों से यह पता नहीं चलता कि कौन सी टीम अधिक मज़बूत है; पटियाला तो अपना मुकाबला हार भी गया था।",
          "ਦੋ ਵੱਖ-ਵੱਖ ਮੁਕਾਬਲਿਆਂ ਦੀਆਂ ਦੌੜਾਂ ਤੋਂ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਕਿਹੜੀ ਟੀਮ ਵੱਧ ਮਜ਼ਬੂਤ ਹੈ; ਪਟਿਆਲਾ ਤਾਂ ਆਪਣਾ ਮੁਕਾਬਲਾ ਹਾਰ ਵੀ ਗਿਆ ਸੀ।",
        ),
      },
      {
        text: t(
          "Amritsar's 210 runs was the lowest score of the whole tournament.",
          "अमृतसर के 210 रन पूरी प्रतियोगिता का सबसे कम स्कोर था।",
          "ਅੰਮ੍ਰਿਤਸਰ ਦੀਆਂ 210 ਦੌੜਾਂ ਪੂਰੇ ਮੁਕਾਬਲੇ ਦਾ ਸਭ ਤੋਂ ਘੱਟ ਸਕੋਰ ਸੀ।",
        ),
        follows: false,
        why: t(
          "Only three scores are given; other matches of the tournament may have had lower scores.",
          "केवल तीन स्कोर बताए गए हैं; प्रतियोगिता के दूसरे मुकाबलों में इससे कम स्कोर भी बने हो सकते हैं।",
          "ਸਿਰਫ਼ ਤਿੰਨ ਸਕੋਰ ਦੱਸੇ ਗਏ ਹਨ; ਮੁਕਾਬਲੇ ਦੇ ਹੋਰ ਮੈਚਾਂ ਵਿੱਚ ਇਸ ਤੋਂ ਘੱਟ ਸਕੋਰ ਵੀ ਬਣੇ ਹੋ ਸਕਦੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL005-CLASS-RANK",
    ql: "STC-QL-005",
    difficulty: "HARD",
    statement: t(
      "In a class of 45 students, Gurleen is 12th from the top. Rohan is 8 places below Gurleen, and Tania's rank is exactly midway between those of Gurleen and Rohan.",
      "45 विद्यार्थियों की एक कक्षा में गुरलीन का स्थान ऊपर से 12वाँ है। रोहन का स्थान गुरलीन से 8 स्थान नीचे है, और तान्या का स्थान गुरलीन और रोहन के स्थानों के ठीक बीच में है।",
      "45 ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਇੱਕ ਜਮਾਤ ਵਿੱਚ ਗੁਰਲੀਨ ਦਾ ਸਥਾਨ ਉੱਪਰੋਂ 12ਵਾਂ ਹੈ। ਰੋਹਨ ਦਾ ਸਥਾਨ ਗੁਰਲੀਨ ਤੋਂ 8 ਸਥਾਨ ਹੇਠਾਂ ਹੈ, ਅਤੇ ਤਾਨੀਆ ਦਾ ਸਥਾਨ ਗੁਰਲੀਨ ਅਤੇ ਰੋਹਨ ਦੇ ਸਥਾਨਾਂ ਦੇ ਠੀਕ ਵਿਚਕਾਰ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "Rohan is 26th from the bottom of the class.",
          "कक्षा में रोहन का स्थान नीचे से 26वाँ है।",
          "ਜਮਾਤ ਵਿੱਚ ਰੋਹਨ ਦਾ ਸਥਾਨ ਹੇਠਾਂ ਤੋਂ 26ਵਾਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Rohan is 12 plus 8, that is 20th from the top; in a class of 45, this is 45 minus 20 plus 1, that is 26th from the bottom.",
          "रोहन ऊपर से 12 और 8, यानी 20वें स्थान पर है; 45 की कक्षा में यह नीचे से 45 में से 20 घटाकर 1 जोड़ने पर 26वाँ स्थान है।",
          "ਰੋਹਨ ਉੱਪਰੋਂ 12 ਅਤੇ 8, ਭਾਵ 20ਵੇਂ ਸਥਾਨ ਤੇ ਹੈ; 45 ਦੀ ਜਮਾਤ ਵਿੱਚ ਇਹ ਹੇਠਾਂ ਤੋਂ 45 ਵਿੱਚੋਂ 20 ਘਟਾ ਕੇ 1 ਜੋੜਨ ਤੇ 26ਵਾਂ ਸਥਾਨ ਹੈ।",
        ),
      },
      {
        text: t(
          "Tania is 16th from the top of the class.",
          "कक्षा में तान्या का स्थान ऊपर से 16वाँ है।",
          "ਜਮਾਤ ਵਿੱਚ ਤਾਨੀਆ ਦਾ ਸਥਾਨ ਉੱਪਰੋਂ 16ਵਾਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Gurleen is 12th and Rohan 20th from the top, and exactly midway between 12th and 20th is 16th.",
          "गुरलीन ऊपर से 12वें और रोहन 20वें स्थान पर हैं, और 12वें तथा 20वें के ठीक बीच 16वाँ स्थान है।",
          "ਗੁਰਲੀਨ ਉੱਪਰੋਂ 12ਵੇਂ ਅਤੇ ਰੋਹਨ 20ਵੇਂ ਸਥਾਨ ਤੇ ਹਨ, ਅਤੇ 12ਵੇਂ ਤੇ 20ਵੇਂ ਦੇ ਠੀਕ ਵਿਚਕਾਰ 16ਵਾਂ ਸਥਾਨ ਹੈ।",
        ),
      },
      {
        text: t(
          "Eight students are ranked between Gurleen and Rohan.",
          "गुरलीन और रोहन के बीच आठ विद्यार्थियों के स्थान हैं।",
          "ਗੁਰਲੀਨ ਅਤੇ ਰੋਹਨ ਦੇ ਵਿਚਕਾਰ ਅੱਠ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਸਥਾਨ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Between 12th and 20th come the places 13th to 19th, which is seven students, not eight.",
          "12वें और 20वें स्थान के बीच 13वें से 19वें तक के स्थान आते हैं, यानी सात विद्यार्थी, आठ नहीं।",
          "12ਵੇਂ ਅਤੇ 20ਵੇਂ ਸਥਾਨ ਦੇ ਵਿਚਕਾਰ 13ਵੇਂ ਤੋਂ 19ਵੇਂ ਤੱਕ ਦੇ ਸਥਾਨ ਆਉਂਦੇ ਹਨ, ਭਾਵ ਸੱਤ ਵਿਦਿਆਰਥੀ, ਅੱਠ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Tania is ranked above Gurleen in the class.",
          "कक्षा में तान्या का स्थान गुरलीन से ऊपर है।",
          "ਜਮਾਤ ਵਿੱਚ ਤਾਨੀਆ ਦਾ ਸਥਾਨ ਗੁਰਲੀਨ ਤੋਂ ਉੱਪਰ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Tania is 16th and Gurleen is 12th from the top, so Gurleen is ranked above Tania.",
          "तान्या ऊपर से 16वें और गुरलीन 12वें स्थान पर हैं, इसलिए गुरलीन का स्थान तान्या से ऊपर है।",
          "ਤਾਨੀਆ ਉੱਪਰੋਂ 16ਵੇਂ ਅਤੇ ਗੁਰਲੀਨ 12ਵੇਂ ਸਥਾਨ ਤੇ ਹਨ, ਇਸ ਲਈ ਗੁਰਲੀਨ ਦਾ ਸਥਾਨ ਤਾਨੀਆ ਤੋਂ ਉੱਪਰ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL005-BANK-ACCOUNTS",
    ql: "STC-QL-005",
    difficulty: "HARD",
    statement: t(
      "March figures from four bank branches in Sangrur show that the State Bank branch opened more new savings accounts than the Punjab National Bank branch, which opened more than the cooperative bank. The cooperative bank opened more than the Gramin Bank branch, which opened 120 accounts.",
      "संगरूर की चार बैंक शाखाओं के मार्च के आँकड़े बताते हैं कि स्टेट बैंक की शाखा ने पंजाब नेशनल बैंक की शाखा से अधिक नए बचत खाते खोले, और पंजाब नेशनल बैंक की शाखा ने सहकारी बैंक से अधिक। सहकारी बैंक ने ग्रामीण बैंक की शाखा से अधिक खाते खोले, जिसने 120 खाते खोले।",
      "ਸੰਗਰੂਰ ਦੀਆਂ ਚਾਰ ਬੈਂਕ ਸ਼ਾਖਾਵਾਂ ਦੇ ਮਾਰਚ ਦੇ ਅੰਕੜੇ ਦੱਸਦੇ ਹਨ ਕਿ ਸਟੇਟ ਬੈਂਕ ਦੀ ਸ਼ਾਖਾ ਨੇ ਪੰਜਾਬ ਨੈਸ਼ਨਲ ਬੈਂਕ ਦੀ ਸ਼ਾਖਾ ਨਾਲੋਂ ਵੱਧ ਨਵੇਂ ਬਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ, ਅਤੇ ਪੰਜਾਬ ਨੈਸ਼ਨਲ ਬੈਂਕ ਦੀ ਸ਼ਾਖਾ ਨੇ ਸਹਿਕਾਰੀ ਬੈਂਕ ਨਾਲੋਂ ਵੱਧ। ਸਹਿਕਾਰੀ ਬੈਂਕ ਨੇ ਗ੍ਰਾਮੀਣ ਬੈਂਕ ਦੀ ਸ਼ਾਖਾ ਨਾਲੋਂ ਵੱਧ ਖਾਤੇ ਖੋਲ੍ਹੇ, ਜਿਸ ਨੇ 120 ਖਾਤੇ ਖੋਲ੍ਹੇ।",
    ),
    conclusions: [
      {
        text: t(
          "Among these four branches, the State Bank branch opened the most new savings accounts in March.",
          "इन चार शाखाओं में मार्च में सबसे अधिक नए बचत खाते स्टेट बैंक की शाखा ने खोले।",
          "ਇਨ੍ਹਾਂ ਚਾਰ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚੋਂ ਮਾਰਚ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਨਵੇਂ ਬਚਤ ਖਾਤੇ ਸਟੇਟ ਬੈਂਕ ਦੀ ਸ਼ਾਖਾ ਨੇ ਖੋਲ੍ਹੇ।",
        ),
        follows: true,
        why: t(
          "The chain runs State Bank, then Punjab National Bank, then the cooperative bank, then the Gramin Bank, so the State Bank branch is at the top of these four.",
          "क्रम है स्टेट बैंक, फिर पंजाब नेशनल बैंक, फिर सहकारी बैंक, फिर ग्रामीण बैंक, इसलिए इन चारों में स्टेट बैंक की शाखा सबसे ऊपर है।",
          "ਕ੍ਰਮ ਹੈ ਸਟੇਟ ਬੈਂਕ, ਫਿਰ ਪੰਜਾਬ ਨੈਸ਼ਨਲ ਬੈਂਕ, ਫਿਰ ਸਹਿਕਾਰੀ ਬੈਂਕ, ਫਿਰ ਗ੍ਰਾਮੀਣ ਬੈਂਕ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਚਾਰਾਂ ਵਿੱਚੋਂ ਸਟੇਟ ਬੈਂਕ ਦੀ ਸ਼ਾਖਾ ਸਭ ਤੋਂ ਉੱਪਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "The cooperative bank opened more than 120 new savings accounts in March.",
          "सहकारी बैंक ने मार्च में 120 से अधिक नए बचत खाते खोले।",
          "ਸਹਿਕਾਰੀ ਬੈਂਕ ਨੇ ਮਾਰਚ ਵਿੱਚ 120 ਤੋਂ ਵੱਧ ਨਵੇਂ ਬਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ।",
        ),
        follows: true,
        why: t(
          "The cooperative bank opened more accounts than the Gramin Bank branch, which opened 120.",
          "सहकारी बैंक ने ग्रामीण बैंक की शाखा से अधिक खाते खोले, और ग्रामीण बैंक ने 120 खाते खोले थे।",
          "ਸਹਿਕਾਰੀ ਬੈਂਕ ਨੇ ਗ੍ਰਾਮੀਣ ਬੈਂਕ ਦੀ ਸ਼ਾਖਾ ਨਾਲੋਂ ਵੱਧ ਖਾਤੇ ਖੋਲ੍ਹੇ, ਅਤੇ ਗ੍ਰਾਮੀਣ ਬੈਂਕ ਨੇ 120 ਖਾਤੇ ਖੋਲ੍ਹੇ ਸਨ।",
        ),
      },
      {
        text: t(
          "The State Bank branch opened more new savings accounts than any other bank branch in Sangrur in March.",
          "मार्च में स्टेट बैंक की शाखा ने संगरूर की किसी भी दूसरी बैंक शाखा से अधिक नए बचत खाते खोले।",
          "ਮਾਰਚ ਵਿੱਚ ਸਟੇਟ ਬੈਂਕ ਦੀ ਸ਼ਾਖਾ ਨੇ ਸੰਗਰੂਰ ਦੀ ਕਿਸੇ ਵੀ ਹੋਰ ਬੈਂਕ ਸ਼ਾਖਾ ਨਾਲੋਂ ਵੱਧ ਨਵੇਂ ਬਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ।",
        ),
        follows: false,
        why: t(
          "The figures cover only four branches; Sangrur may have other branches that opened even more accounts.",
          "आँकड़े केवल चार शाखाओं के हैं; संगरूर में दूसरी शाखाएँ भी हो सकती हैं जिन्होंने और अधिक खाते खोले हों।",
          "ਅੰਕੜੇ ਸਿਰਫ਼ ਚਾਰ ਸ਼ਾਖਾਵਾਂ ਦੇ ਹਨ; ਸੰਗਰੂਰ ਵਿੱਚ ਹੋਰ ਸ਼ਾਖਾਵਾਂ ਵੀ ਹੋ ਸਕਦੀਆਂ ਹਨ ਜਿਨ੍ਹਾਂ ਨੇ ਹੋਰ ਵੱਧ ਖਾਤੇ ਖੋਲ੍ਹੇ ਹੋਣ।",
        ),
      },
      {
        text: t(
          "The Punjab National Bank branch opened twice as many accounts as the Gramin Bank branch.",
          "पंजाब नेशनल बैंक की शाखा ने ग्रामीण बैंक की शाखा से दोगुने खाते खोले।",
          "ਪੰਜਾਬ ਨੈਸ਼ਨਲ ਬੈਂਕ ਦੀ ਸ਼ਾਖਾ ਨੇ ਗ੍ਰਾਮੀਣ ਬੈਂਕ ਦੀ ਸ਼ਾਖਾ ਨਾਲੋਂ ਦੁੱਗਣੇ ਖਾਤੇ ਖੋਲ੍ਹੇ।",
        ),
        follows: false,
        why: t(
          "We know only that it opened more accounts; the statement gives no figure for it, so 'twice as many' cannot be worked out.",
          "हमें केवल इतना पता है कि उसने अधिक खाते खोले; उसकी संख्या नहीं दी गई, इसलिए 'दोगुने' की बात नहीं निकाली जा सकती।",
          "ਸਾਨੂੰ ਸਿਰਫ਼ ਇੰਨਾ ਪਤਾ ਹੈ ਕਿ ਉਸ ਨੇ ਵੱਧ ਖਾਤੇ ਖੋਲ੍ਹੇ; ਉਸ ਦੀ ਗਿਣਤੀ ਨਹੀਂ ਦਿੱਤੀ ਗਈ, ਇਸ ਲਈ 'ਦੁੱਗਣੇ' ਵਾਲੀ ਗੱਲ ਨਹੀਂ ਕੱਢੀ ਜਾ ਸਕਦੀ।",
        ),
      },
    ],
  },
  /* ------------------------------------------------------------------ */
  /* STC-QL-006 time order and trends                                   */
  /* ------------------------------------------------------------------ */
  {
    id: "STC2-QL006-SUTLEJ-BRIDGE",
    ql: "STC-QL-006",
    difficulty: "EASY",
    statement: t(
      "The new bridge over the Sutlej near Phillaur was opened to traffic in June, two months after the old bridge was closed for repairs.",
      "फिल्लौर के पास सतलुज पर बना नया पुल जून में यातायात के लिए खोला गया; यह पुराने पुल के मरम्मत के लिए बंद होने के दो महीने बाद हुआ।",
      "ਫਿਲੌਰ ਨੇੜੇ ਸਤਲੁਜ ਉੱਤੇ ਬਣਿਆ ਨਵਾਂ ਪੁਲ ਜੂਨ ਵਿੱਚ ਆਵਾਜਾਈ ਲਈ ਖੋਲ੍ਹਿਆ ਗਿਆ; ਇਹ ਪੁਰਾਣੇ ਪੁਲ ਦੇ ਮੁਰੰਮਤ ਲਈ ਬੰਦ ਹੋਣ ਤੋਂ ਦੋ ਮਹੀਨੇ ਬਾਅਦ ਹੋਇਆ।",
    ),
    conclusions: [
      {
        text: t(
          "The old bridge was closed for repairs in April.",
          "पुराना पुल अप्रैल में मरम्मत के लिए बंद किया गया था।",
          "ਪੁਰਾਣਾ ਪੁਲ ਅਪ੍ਰੈਲ ਵਿੱਚ ਮੁਰੰਮਤ ਲਈ ਬੰਦ ਕੀਤਾ ਗਿਆ ਸੀ।",
        ),
        follows: true,
        why: t(
          "June is two months after April, so the old bridge was closed in April.",
          "जून, अप्रैल के दो महीने बाद आता है, इसलिए पुराना पुल अप्रैल में बंद हुआ था।",
          "ਜੂਨ, ਅਪ੍ਰੈਲ ਤੋਂ ਦੋ ਮਹੀਨੇ ਬਾਅਦ ਆਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਪੁਰਾਣਾ ਪੁਲ ਅਪ੍ਰੈਲ ਵਿੱਚ ਬੰਦ ਹੋਇਆ ਸੀ।",
        ),
      },
      {
        text: t(
          "The old bridge was closed before the new bridge was opened.",
          "नया पुल खुलने से पहले पुराना पुल बंद किया गया था।",
          "ਨਵਾਂ ਪੁਲ ਖੁੱਲ੍ਹਣ ਤੋਂ ਪਹਿਲਾਂ ਪੁਰਾਣਾ ਪੁਲ ਬੰਦ ਕੀਤਾ ਗਿਆ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The new bridge opened 'two months after' the old one was closed, so the closing came first.",
          "नया पुल पुराने पुल के बंद होने के 'दो महीने बाद' खुला, इसलिए बंद होना पहले हुआ।",
          "ਨਵਾਂ ਪੁਲ ਪੁਰਾਣੇ ਪੁਲ ਦੇ ਬੰਦ ਹੋਣ ਤੋਂ 'ਦੋ ਮਹੀਨੇ ਬਾਅਦ' ਖੁੱਲ੍ਹਿਆ, ਇਸ ਲਈ ਬੰਦ ਹੋਣਾ ਪਹਿਲਾਂ ਹੋਇਆ।",
        ),
      },
      {
        text: t(
          "The new bridge was built in just two months.",
          "नया पुल केवल दो महीने में बनाया गया।",
          "ਨਵਾਂ ਪੁਲ ਸਿਰਫ਼ ਦੋ ਮਹੀਨਿਆਂ ਵਿੱਚ ਬਣਾਇਆ ਗਿਆ।",
        ),
        follows: false,
        why: t(
          "The two months is the gap between the closing of the old bridge and the opening of the new one, not the time taken to build it.",
          "दो महीने पुराने पुल के बंद होने और नए पुल के खुलने के बीच का समय है, नया पुल बनाने में लगा समय नहीं।",
          "ਦੋ ਮਹੀਨੇ ਪੁਰਾਣੇ ਪੁਲ ਦੇ ਬੰਦ ਹੋਣ ਅਤੇ ਨਵੇਂ ਪੁਲ ਦੇ ਖੁੱਲ੍ਹਣ ਵਿਚਕਾਰ ਦਾ ਸਮਾਂ ਹੈ, ਨਵਾਂ ਪੁਲ ਬਣਾਉਣ ਵਿੱਚ ਲੱਗਿਆ ਸਮਾਂ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The old bridge will be opened to traffic again in August.",
          "पुराना पुल अगस्त में फिर से यातायात के लिए खोला जाएगा।",
          "ਪੁਰਾਣਾ ਪੁਲ ਅਗਸਤ ਵਿੱਚ ਮੁੜ ਆਵਾਜਾਈ ਲਈ ਖੋਲ੍ਹਿਆ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The statement says nothing about when, or whether, the old bridge will reopen.",
          "कथन में यह नहीं बताया गया कि पुराना पुल फिर से कब खुलेगा, या खुलेगा भी या नहीं।",
          "ਕਥਨ ਵਿੱਚ ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ ਕਿ ਪੁਰਾਣਾ ਪੁਲ ਮੁੜ ਕਦੋਂ ਖੁੱਲ੍ਹੇਗਾ, ਜਾਂ ਖੁੱਲ੍ਹੇਗਾ ਵੀ ਜਾਂ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL006-SCHOOL-ENROLMENT",
    ql: "STC-QL-006",
    difficulty: "EASY",
    statement: t(
      "The number of students in the Government Senior Secondary School, Nabha, rose from 300 in 2021 to 360 in 2022 and to 420 in 2023.",
      "सरकारी सीनियर सेकेंडरी स्कूल, नाभा में विद्यार्थियों की संख्या 2021 में 300 से बढ़कर 2022 में 360 और 2023 में 420 हो गई।",
      "ਸਰਕਾਰੀ ਸੀਨੀਅਰ ਸੈਕੰਡਰੀ ਸਕੂਲ, ਨਾਭਾ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ 2021 ਵਿੱਚ 300 ਤੋਂ ਵਧ ਕੇ 2022 ਵਿੱਚ 360 ਅਤੇ 2023 ਵਿੱਚ 420 ਹੋ ਗਈ।",
    ),
    conclusions: [
      {
        text: t(
          "The number of students at the school went up by 60 in each of these two years.",
          "इन दो वर्षों में हर वर्ष स्कूल के विद्यार्थियों की संख्या 60 बढ़ी।",
          "ਇਨ੍ਹਾਂ ਦੋ ਸਾਲਾਂ ਵਿੱਚ ਹਰ ਸਾਲ ਸਕੂਲ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ 60 ਵਧੀ।",
        ),
        follows: true,
        why: t(
          "From 300 to 360 is a rise of 60, and from 360 to 420 is again a rise of 60.",
          "300 से 360 तक 60 की बढ़त है, और 360 से 420 तक फिर 60 की बढ़त है।",
          "300 ਤੋਂ 360 ਤੱਕ 60 ਦਾ ਵਾਧਾ ਹੈ, ਅਤੇ 360 ਤੋਂ 420 ਤੱਕ ਫਿਰ 60 ਦਾ ਵਾਧਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The school had 120 more students in 2023 than in 2021.",
          "2023 में स्कूल में 2021 की तुलना में 120 विद्यार्थी अधिक थे।",
          "2023 ਵਿੱਚ ਸਕੂਲ ਵਿੱਚ 2021 ਨਾਲੋਂ 120 ਵਿਦਿਆਰਥੀ ਵੱਧ ਸਨ।",
        ),
        follows: true,
        why: t(
          "There were 420 students in 2023 and 300 in 2021, and 420 minus 300 is 120.",
          "2023 में 420 और 2021 में 300 विद्यार्थी थे, और 420 में से 300 घटाने पर 120 बचते हैं।",
          "2023 ਵਿੱਚ 420 ਅਤੇ 2021 ਵਿੱਚ 300 ਵਿਦਿਆਰਥੀ ਸਨ, ਅਤੇ 420 ਵਿੱਚੋਂ 300 ਘਟਾਉਣ ਤੇ 120 ਬਚਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "The school will have 480 students in 2024.",
          "2024 में स्कूल में 480 विद्यार्थी होंगे।",
          "2024 ਵਿੱਚ ਸਕੂਲ ਵਿੱਚ 480 ਵਿਦਿਆਰਥੀ ਹੋਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The figures stop at 2023; expecting the same rise in 2024 is only a guess about the future.",
          "आँकड़े 2023 तक ही हैं; 2024 में भी उतनी ही बढ़त मानना भविष्य के बारे में केवल अनुमान है।",
          "ਅੰਕੜੇ 2023 ਤੱਕ ਹੀ ਹਨ; 2024 ਵਿੱਚ ਵੀ ਓਨਾ ਹੀ ਵਾਧਾ ਮੰਨਣਾ ਭਵਿੱਖ ਬਾਰੇ ਸਿਰਫ਼ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The number of students rose because the school got a new building.",
          "विद्यार्थियों की संख्या इसलिए बढ़ी क्योंकि स्कूल को नया भवन मिला।",
          "ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਇਸ ਲਈ ਵਧੀ ਕਿਉਂਕਿ ਸਕੂਲ ਨੂੰ ਨਵੀਂ ਇਮਾਰਤ ਮਿਲੀ।",
        ),
        follows: false,
        why: t(
          "The statement gives only the numbers; no reason for the rise is mentioned.",
          "कथन में केवल संख्याएँ दी गई हैं; बढ़त का कोई कारण नहीं बताया गया।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਗਿਣਤੀਆਂ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ; ਵਾਧੇ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL006-TRAFFIC-LIGHTS",
    ql: "STC-QL-006",
    difficulty: "EASY",
    statement: t(
      "Traffic lights were installed at the Bus Stand chowk in Moga in March, and in the two months after that, the chowk saw fewer accidents than in the two months before.",
      "मोगा के बस अड्डा चौक पर मार्च में यातायात बत्तियाँ लगाई गईं, और उसके बाद के दो महीनों में वहाँ उससे पहले के दो महीनों की तुलना में कम दुर्घटनाएँ हुईं।",
      "ਮੋਗਾ ਦੇ ਬੱਸ ਅੱਡਾ ਚੌਕ ਤੇ ਮਾਰਚ ਵਿੱਚ ਆਵਾਜਾਈ ਬੱਤੀਆਂ ਲਗਾਈਆਂ ਗਈਆਂ, ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਦੇ ਦੋ ਮਹੀਨਿਆਂ ਵਿੱਚ ਉੱਥੇ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਦੋ ਮਹੀਨਿਆਂ ਨਾਲੋਂ ਘੱਟ ਹਾਦਸੇ ਹੋਏ।",
    ),
    conclusions: [
      {
        text: t(
          "The drop in accidents at the chowk was seen after the traffic lights were installed.",
          "चौक पर दुर्घटनाओं में कमी यातायात बत्तियाँ लगने के बाद देखी गई।",
          "ਚੌਕ ਤੇ ਹਾਦਸਿਆਂ ਵਿੱਚ ਕਮੀ ਆਵਾਜਾਈ ਬੱਤੀਆਂ ਲੱਗਣ ਤੋਂ ਬਾਅਦ ਵੇਖੀ ਗਈ।",
        ),
        follows: true,
        why: t(
          "The fewer accidents were in 'the two months after' the lights were put up, so the drop came after the lights.",
          "कम दुर्घटनाएँ बत्तियाँ लगने के 'बाद के दो महीनों' में हुईं, इसलिए कमी बत्तियाँ लगने के बाद आई।",
          "ਘੱਟ ਹਾਦਸੇ ਬੱਤੀਆਂ ਲੱਗਣ ਤੋਂ 'ਬਾਅਦ ਦੇ ਦੋ ਮਹੀਨਿਆਂ' ਵਿੱਚ ਹੋਏ, ਇਸ ਲਈ ਕਮੀ ਬੱਤੀਆਂ ਲੱਗਣ ਤੋਂ ਬਾਅਦ ਆਈ।",
        ),
      },
      {
        text: t(
          "The traffic lights caused the drop in accidents at the chowk.",
          "चौक पर दुर्घटनाओं में कमी यातायात बत्तियों के कारण आई।",
          "ਚੌਕ ਤੇ ਹਾਦਸਿਆਂ ਵਿੱਚ ਕਮੀ ਆਵਾਜਾਈ ਬੱਤੀਆਂ ਕਾਰਨ ਆਈ।",
        ),
        follows: false,
        why: t(
          "The statement only tells us which came first; one event coming after another does not prove that it was caused by it.",
          "कथन केवल यह बताता है कि पहले क्या हुआ; किसी घटना के बाद दूसरी घटना होने से यह सिद्ध नहीं होता कि पहली उसका कारण थी।",
          "ਕਥਨ ਸਿਰਫ਼ ਇਹ ਦੱਸਦਾ ਹੈ ਕਿ ਪਹਿਲਾਂ ਕੀ ਹੋਇਆ; ਕਿਸੇ ਘਟਨਾ ਤੋਂ ਬਾਅਦ ਦੂਜੀ ਘਟਨਾ ਹੋਣ ਨਾਲ ਇਹ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ਪਹਿਲੀ ਉਸ ਦਾ ਕਾਰਨ ਸੀ।",
        ),
      },
      {
        text: t(
          "Accidents at the chowk will keep falling next year as well.",
          "अगले वर्ष भी चौक पर दुर्घटनाएँ घटती रहेंगी।",
          "ਅਗਲੇ ਸਾਲ ਵੀ ਚੌਕ ਤੇ ਹਾਦਸੇ ਘਟਦੇ ਰਹਿਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The statement covers only a few months; it says nothing about next year.",
          "कथन केवल कुछ महीनों की बात करता है; अगले वर्ष के बारे में कुछ नहीं कहता।",
          "ਕਥਨ ਸਿਰਫ਼ ਕੁਝ ਮਹੀਨਿਆਂ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ; ਅਗਲੇ ਸਾਲ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "There was not a single accident at the chowk after the traffic lights were installed.",
          "यातायात बत्तियाँ लगने के बाद चौक पर एक भी दुर्घटना नहीं हुई।",
          "ਆਵਾਜਾਈ ਬੱਤੀਆਂ ਲੱਗਣ ਤੋਂ ਬਾਅਦ ਚੌਕ ਤੇ ਇੱਕ ਵੀ ਹਾਦਸਾ ਨਹੀਂ ਹੋਇਆ।",
        ),
        follows: false,
        why: t(
          "'Fewer accidents' means the number went down, not that it became zero.",
          "'कम दुर्घटनाएँ' का अर्थ है संख्या घटी, यह नहीं कि वह शून्य हो गई।",
          "'ਘੱਟ ਹਾਦਸੇ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਗਿਣਤੀ ਘਟੀ, ਇਹ ਨਹੀਂ ਕਿ ਉਹ ਸਿਫ਼ਰ ਹੋ ਗਈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL006-ROADWAYS-BUS",
    ql: "STC-QL-006",
    difficulty: "MEDIUM",
    statement: t(
      "Since April 2023, the Punjab Roadways bus from Barnala to Chandigarh has been leaving at 6 a.m. instead of 7 a.m., and this timing will stay till March next year.",
      "अप्रैल 2023 से पंजाब रोडवेज़ की बरनाला से चंडीगढ़ जाने वाली बस सुबह 7 बजे के बजाय 6 बजे चल रही है, और यह समय अगले वर्ष मार्च तक रहेगा।",
      "ਅਪ੍ਰੈਲ 2023 ਤੋਂ ਪੰਜਾਬ ਰੋਡਵੇਜ਼ ਦੀ ਬਰਨਾਲਾ ਤੋਂ ਚੰਡੀਗੜ੍ਹ ਜਾਣ ਵਾਲੀ ਬੱਸ ਸਵੇਰੇ 7 ਵਜੇ ਦੀ ਥਾਂ 6 ਵਜੇ ਚੱਲ ਰਹੀ ਹੈ, ਅਤੇ ਇਹ ਸਮਾਂ ਅਗਲੇ ਸਾਲ ਮਾਰਚ ਤੱਕ ਰਹੇਗਾ।",
    ),
    conclusions: [
      {
        text: t(
          "Earlier, the bus used to leave Barnala at 7 a.m.",
          "पहले यह बस बरनाला से सुबह 7 बजे चलती थी।",
          "ਪਹਿਲਾਂ ਇਹ ਬੱਸ ਬਰਨਾਲਾ ਤੋਂ ਸਵੇਰੇ 7 ਵਜੇ ਚੱਲਦੀ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The bus now leaves at 6 a.m. 'instead of 7 a.m.', so before the change it left at 7 a.m.",
          "बस अब '7 बजे के बजाय' 6 बजे चलती है, इसलिए बदलाव से पहले वह 7 बजे चलती थी।",
          "ਬੱਸ ਹੁਣ '7 ਵਜੇ ਦੀ ਥਾਂ' 6 ਵਜੇ ਚੱਲਦੀ ਹੈ, ਇਸ ਲਈ ਬਦਲਾਅ ਤੋਂ ਪਹਿਲਾਂ ਉਹ 7 ਵਜੇ ਚੱਲਦੀ ਸੀ।",
        ),
      },
      {
        text: t(
          "In February next year, the bus will still leave Barnala at 6 a.m.",
          "अगले वर्ष फ़रवरी में भी यह बस बरनाला से सुबह 6 बजे ही चलेगी।",
          "ਅਗਲੇ ਸਾਲ ਫ਼ਰਵਰੀ ਵਿੱਚ ਵੀ ਇਹ ਬੱਸ ਬਰਨਾਲਾ ਤੋਂ ਸਵੇਰੇ 6 ਵਜੇ ਹੀ ਚੱਲੇਗੀ।",
        ),
        follows: true,
        why: t(
          "The 6 a.m. timing stays 'till March next year', and February comes before March.",
          "6 बजे का समय 'अगले वर्ष मार्च तक' रहेगा, और फ़रवरी मार्च से पहले आता है।",
          "6 ਵਜੇ ਦਾ ਸਮਾਂ 'ਅਗਲੇ ਸਾਲ ਮਾਰਚ ਤੱਕ' ਰਹੇਗਾ, ਅਤੇ ਫ਼ਰਵਰੀ ਮਾਰਚ ਤੋਂ ਪਹਿਲਾਂ ਆਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "From April next year, the bus will leave at 7 a.m. again.",
          "अगले वर्ष अप्रैल से यह बस फिर से सुबह 7 बजे चलेगी।",
          "ਅਗਲੇ ਸਾਲ ਅਪ੍ਰੈਲ ਤੋਂ ਇਹ ਬੱਸ ਫਿਰ ਸਵੇਰੇ 7 ਵਜੇ ਚੱਲੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The statement gives the timing only till March next year; what happens after that is not stated.",
          "कथन केवल अगले वर्ष मार्च तक का समय बताता है; उसके बाद क्या होगा, यह नहीं बताया गया।",
          "ਕਥਨ ਸਿਰਫ਼ ਅਗਲੇ ਸਾਲ ਮਾਰਚ ਤੱਕ ਦਾ ਸਮਾਂ ਦੱਸਦਾ ਹੈ; ਉਸ ਤੋਂ ਬਾਅਦ ਕੀ ਹੋਵੇਗਾ, ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "Since April 2023, the bus has been reaching Chandigarh an hour earlier than before.",
          "अप्रैल 2023 से यह बस पहले की तुलना में एक घंटा पहले चंडीगढ़ पहुँच रही है।",
          "ਅਪ੍ਰੈਲ 2023 ਤੋਂ ਇਹ ਬੱਸ ਪਹਿਲਾਂ ਨਾਲੋਂ ਇੱਕ ਘੰਟਾ ਪਹਿਲਾਂ ਚੰਡੀਗੜ੍ਹ ਪਹੁੰਚ ਰਹੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Only the starting time has changed; the statement says nothing about when the bus reaches Chandigarh.",
          "केवल चलने का समय बदला है; कथन यह नहीं बताता कि बस चंडीगढ़ कब पहुँचती है।",
          "ਸਿਰਫ਼ ਚੱਲਣ ਦਾ ਸਮਾਂ ਬਦਲਿਆ ਹੈ; ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਬੱਸ ਚੰਡੀਗੜ੍ਹ ਕਦੋਂ ਪਹੁੰਚਦੀ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL006-POTATO-PRICES",
    ql: "STC-QL-006",
    difficulty: "MEDIUM",
    statement: t(
      "In the Jalandhar mandi, the price of potatoes rose every week in January, but fell steadily from the first week of February till the end of March.",
      "जालंधर मंडी में आलू का भाव जनवरी में हर सप्ताह बढ़ा, लेकिन फ़रवरी के पहले सप्ताह से मार्च के अंत तक लगातार घटता रहा।",
      "ਜਲੰਧਰ ਮੰਡੀ ਵਿੱਚ ਆਲੂ ਦਾ ਭਾਅ ਜਨਵਰੀ ਵਿੱਚ ਹਰ ਹਫ਼ਤੇ ਵਧਿਆ, ਪਰ ਫ਼ਰਵਰੀ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ ਤੋਂ ਮਾਰਚ ਦੇ ਅੰਤ ਤੱਕ ਲਗਾਤਾਰ ਘਟਦਾ ਰਿਹਾ।",
    ),
    conclusions: [
      {
        text: t(
          "In the Jalandhar mandi, the price of potatoes fell during March.",
          "जालंधर मंडी में मार्च के दौरान आलू का भाव घटा।",
          "ਜਲੰਧਰ ਮੰਡੀ ਵਿੱਚ ਮਾਰਚ ਦੌਰਾਨ ਆਲੂ ਦਾ ਭਾਅ ਘਟਿਆ।",
        ),
        follows: true,
        why: t(
          "The price fell steadily from early February 'till the end of March', which includes the whole of March.",
          "भाव फ़रवरी के शुरू से 'मार्च के अंत तक' लगातार घटा, जिसमें पूरा मार्च आ जाता है।",
          "ਭਾਅ ਫ਼ਰਵਰੀ ਦੇ ਸ਼ੁਰੂ ਤੋਂ 'ਮਾਰਚ ਦੇ ਅੰਤ ਤੱਕ' ਲਗਾਤਾਰ ਘਟਿਆ, ਜਿਸ ਵਿੱਚ ਪੂਰਾ ਮਾਰਚ ਆ ਜਾਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The price of potatoes was higher at the end of January than at its start.",
          "जनवरी के अंत में आलू का भाव जनवरी की शुरुआत से अधिक था।",
          "ਜਨਵਰੀ ਦੇ ਅੰਤ ਵਿੱਚ ਆਲੂ ਦਾ ਭਾਅ ਜਨਵਰੀ ਦੇ ਸ਼ੁਰੂ ਨਾਲੋਂ ਵੱਧ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The price rose every week in January, so it ended the month higher than it began.",
          "भाव जनवरी में हर सप्ताह बढ़ा, इसलिए महीने के अंत में वह शुरुआत से अधिक था।",
          "ਭਾਅ ਜਨਵਰੀ ਵਿੱਚ ਹਰ ਹਫ਼ਤੇ ਵਧਿਆ, ਇਸ ਲਈ ਮਹੀਨੇ ਦੇ ਅੰਤ ਵਿੱਚ ਉਹ ਸ਼ੁਰੂ ਨਾਲੋਂ ਵੱਧ ਸੀ।",
        ),
      },
      {
        text: t(
          "The price of potatoes kept rising throughout the first three months of the year.",
          "साल के पहले तीन महीनों में आलू का भाव लगातार बढ़ता रहा।",
          "ਸਾਲ ਦੇ ਪਹਿਲੇ ਤਿੰਨ ਮਹੀਨਿਆਂ ਵਿੱਚ ਆਲੂ ਦਾ ਭਾਅ ਲਗਾਤਾਰ ਵਧਦਾ ਰਿਹਾ।",
        ),
        follows: false,
        why: t(
          "The price rose only in January; in February and March it fell.",
          "भाव केवल जनवरी में बढ़ा; फ़रवरी और मार्च में वह घटा।",
          "ਭਾਅ ਸਿਰਫ਼ ਜਨਵਰੀ ਵਿੱਚ ਵਧਿਆ; ਫ਼ਰਵਰੀ ਅਤੇ ਮਾਰਚ ਵਿੱਚ ਉਹ ਘਟਿਆ।",
        ),
      },
      {
        text: t(
          "The price of potatoes at the end of March was lower than at the start of January.",
          "मार्च के अंत में आलू का भाव जनवरी की शुरुआत से कम था।",
          "ਮਾਰਚ ਦੇ ਅੰਤ ਵਿੱਚ ਆਲੂ ਦਾ ਭਾਅ ਜਨਵਰੀ ਦੇ ਸ਼ੁਰੂ ਨਾਲੋਂ ਘੱਟ ਸੀ।",
        ),
        follows: false,
        why: t(
          "We are not told how much the price rose or fell, so these two points in time cannot be compared.",
          "यह नहीं बताया गया कि भाव कितना बढ़ा या कितना घटा, इसलिए इन दो समयों के भाव की तुलना नहीं की जा सकती।",
          "ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ ਕਿ ਭਾਅ ਕਿੰਨਾ ਵਧਿਆ ਜਾਂ ਕਿੰਨਾ ਘਟਿਆ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਦੋ ਸਮਿਆਂ ਦੇ ਭਾਅ ਦੀ ਤੁਲਨਾ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL006-PANCHAYAT-MEETING",
    ql: "STC-QL-006",
    difficulty: "MEDIUM",
    statement: t(
      "At the gram panchayat meeting in Kotla village, the sarpanch read out the budget after the attendance was taken, and the members voted on the new tubewell only after the budget had been read.",
      "कोटला गाँव की ग्राम पंचायत बैठक में हाज़िरी लेने के बाद सरपंच ने बजट पढ़कर सुनाया, और बजट पढ़े जाने के बाद ही सदस्यों ने नए नलकूप पर मतदान किया।",
      "ਕੋਟਲਾ ਪਿੰਡ ਦੀ ਗ੍ਰਾਮ ਪੰਚਾਇਤ ਦੀ ਬੈਠਕ ਵਿੱਚ ਹਾਜ਼ਰੀ ਲੈਣ ਤੋਂ ਬਾਅਦ ਸਰਪੰਚ ਨੇ ਬਜਟ ਪੜ੍ਹ ਕੇ ਸੁਣਾਇਆ, ਅਤੇ ਬਜਟ ਪੜ੍ਹੇ ਜਾਣ ਤੋਂ ਬਾਅਦ ਹੀ ਮੈਂਬਰਾਂ ਨੇ ਨਵੇਂ ਟਿਊਬਵੈੱਲ ਤੇ ਵੋਟਾਂ ਪਾਈਆਂ।",
    ),
    conclusions: [
      {
        text: t(
          "The attendance was taken before the vote on the new tubewell.",
          "नए नलकूप पर मतदान से पहले हाज़िरी ली गई थी।",
          "ਨਵੇਂ ਟਿਊਬਵੈੱਲ ਤੇ ਵੋਟਾਂ ਪੈਣ ਤੋਂ ਪਹਿਲਾਂ ਹਾਜ਼ਰੀ ਲਈ ਗਈ ਸੀ।",
        ),
        follows: true,
        why: t(
          "Attendance came before the budget, and the budget came before the vote, so attendance came before the vote.",
          "हाज़िरी बजट से पहले हुई और बजट मतदान से पहले, इसलिए हाज़िरी मतदान से पहले हुई।",
          "ਹਾਜ਼ਰੀ ਬਜਟ ਤੋਂ ਪਹਿਲਾਂ ਹੋਈ ਅਤੇ ਬਜਟ ਵੋਟਾਂ ਤੋਂ ਪਹਿਲਾਂ, ਇਸ ਲਈ ਹਾਜ਼ਰੀ ਵੋਟਾਂ ਤੋਂ ਪਹਿਲਾਂ ਹੋਈ।",
        ),
      },
      {
        text: t(
          "The budget was read out between the taking of attendance and the vote on the tubewell.",
          "बजट हाज़िरी लेने और नलकूप पर मतदान के बीच पढ़ा गया।",
          "ਬਜਟ ਹਾਜ਼ਰੀ ਲੈਣ ਅਤੇ ਟਿਊਬਵੈੱਲ ਤੇ ਵੋਟਾਂ ਪੈਣ ਦੇ ਵਿਚਕਾਰ ਪੜ੍ਹਿਆ ਗਿਆ।",
        ),
        follows: true,
        why: t(
          "The budget was read 'after the attendance' and the vote came 'only after the budget', so the budget came in between.",
          "बजट 'हाज़िरी के बाद' पढ़ा गया और मतदान 'बजट के बाद ही' हुआ, इसलिए बजट इन दोनों के बीच आया।",
          "ਬਜਟ 'ਹਾਜ਼ਰੀ ਤੋਂ ਬਾਅਦ' ਪੜ੍ਹਿਆ ਗਿਆ ਅਤੇ ਵੋਟਾਂ 'ਬਜਟ ਤੋਂ ਬਾਅਦ ਹੀ' ਪਈਆਂ, ਇਸ ਲਈ ਬਜਟ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਦੇ ਵਿਚਕਾਰ ਆਇਆ।",
        ),
      },
      {
        text: t(
          "The budget was read out before the attendance was taken.",
          "हाज़िरी लेने से पहले बजट पढ़कर सुनाया गया।",
          "ਹਾਜ਼ਰੀ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਬਜਟ ਪੜ੍ਹ ਕੇ ਸੁਣਾਇਆ ਗਿਆ।",
        ),
        follows: false,
        why: t(
          "This reverses the order; the statement says the budget was read after the attendance was taken.",
          "यह क्रम को उलट देता है; कथन के अनुसार बजट हाज़िरी लेने के बाद पढ़ा गया।",
          "ਇਹ ਕ੍ਰਮ ਨੂੰ ਉਲਟਾ ਦਿੰਦਾ ਹੈ; ਕਥਨ ਅਨੁਸਾਰ ਬਜਟ ਹਾਜ਼ਰੀ ਲੈਣ ਤੋਂ ਬਾਅਦ ਪੜ੍ਹਿਆ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "The members approved the new tubewell at the meeting.",
          "बैठक में सदस्यों ने नए नलकूप को मंज़ूरी दे दी।",
          "ਬੈਠਕ ਵਿੱਚ ਮੈਂਬਰਾਂ ਨੇ ਨਵੇਂ ਟਿਊਬਵੈੱਲ ਨੂੰ ਮਨਜ਼ੂਰੀ ਦੇ ਦਿੱਤੀ।",
        ),
        follows: false,
        why: t(
          "The statement says that a vote was held, not what its result was.",
          "कथन केवल इतना बताता है कि मतदान हुआ, यह नहीं कि उसका परिणाम क्या रहा।",
          "ਕਥਨ ਸਿਰਫ਼ ਇੰਨਾ ਦੱਸਦਾ ਹੈ ਕਿ ਵੋਟਾਂ ਪਈਆਂ, ਇਹ ਨਹੀਂ ਕਿ ਉਨ੍ਹਾਂ ਦਾ ਨਤੀਜਾ ਕੀ ਰਿਹਾ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL006-AIRPORT-PASSENGERS",
    ql: "STC-QL-006",
    difficulty: "MEDIUM",
    statement: t(
      "Daily passengers at Ludhiana airport fell from 1,200 in 2019 to 400 in 2021, and have risen every year since then, reaching 1,000 in 2024.",
      "लुधियाना हवाई अड्डे पर रोज़ाना यात्रियों की संख्या 2019 में 1,200 से घटकर 2021 में 400 रह गई, और तब से हर वर्ष बढ़ते हुए 2024 में 1,000 तक पहुँच गई है।",
      "ਲੁਧਿਆਣਾ ਹਵਾਈ ਅੱਡੇ ਤੇ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀਆਂ ਦੀ ਗਿਣਤੀ 2019 ਵਿੱਚ 1,200 ਤੋਂ ਘਟ ਕੇ 2021 ਵਿੱਚ 400 ਰਹਿ ਗਈ, ਅਤੇ ਉਦੋਂ ਤੋਂ ਹਰ ਸਾਲ ਵਧਦੀ ਹੋਈ 2024 ਵਿੱਚ 1,000 ਤੱਕ ਪਹੁੰਚ ਗਈ ਹੈ।",
    ),
    conclusions: [
      {
        text: t(
          "The airport had fewer daily passengers in 2024 than in 2019.",
          "2024 में हवाई अड्डे पर रोज़ाना यात्री 2019 से कम थे।",
          "2024 ਵਿੱਚ ਹਵਾਈ ਅੱਡੇ ਤੇ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀ 2019 ਨਾਲੋਂ ਘੱਟ ਸਨ।",
        ),
        follows: true,
        why: t(
          "The figure was 1,000 in 2024 and 1,200 in 2019, so 2024 was lower even after the recovery.",
          "2024 में संख्या 1,000 और 2019 में 1,200 थी, इसलिए बढ़त के बाद भी 2024 की संख्या कम है।",
          "2024 ਵਿੱਚ ਗਿਣਤੀ 1,000 ਅਤੇ 2019 ਵਿੱਚ 1,200 ਸੀ, ਇਸ ਲਈ ਵਾਧੇ ਤੋਂ ਬਾਅਦ ਵੀ 2024 ਦੀ ਗਿਣਤੀ ਘੱਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "There were more daily passengers at the airport in 2023 than in 2022.",
          "2023 में हवाई अड्डे पर रोज़ाना यात्री 2022 से अधिक थे।",
          "2023 ਵਿੱਚ ਹਵਾਈ ਅੱਡੇ ਤੇ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀ 2022 ਨਾਲੋਂ ਵੱਧ ਸਨ।",
        ),
        follows: true,
        why: t(
          "The number has 'risen every year since' 2021, so 2023 was higher than 2022.",
          "संख्या 2021 के बाद से 'हर वर्ष बढ़ी' है, इसलिए 2023 की संख्या 2022 से अधिक थी।",
          "ਗਿਣਤੀ 2021 ਤੋਂ ਬਾਅਦ 'ਹਰ ਸਾਲ ਵਧੀ' ਹੈ, ਇਸ ਲਈ 2023 ਦੀ ਗਿਣਤੀ 2022 ਨਾਲੋਂ ਵੱਧ ਸੀ।",
        ),
      },
      {
        text: t(
          "Daily passengers at the airport will cross 1,200 in 2025.",
          "2025 में हवाई अड्डे पर रोज़ाना यात्रियों की संख्या 1,200 से अधिक हो जाएगी।",
          "2025 ਵਿੱਚ ਹਵਾਈ ਅੱਡੇ ਤੇ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀਆਂ ਦੀ ਗਿਣਤੀ 1,200 ਤੋਂ ਵੱਧ ਹੋ ਜਾਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The figures stop at 2024; the statement says nothing about 2025.",
          "आँकड़े 2024 तक ही हैं; कथन 2025 के बारे में कुछ नहीं कहता।",
          "ਅੰਕੜੇ 2024 ਤੱਕ ਹੀ ਹਨ; ਕਥਨ 2025 ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "Daily passengers at the airport fell in each year from 2019 to 2021.",
          "2019 से 2021 तक हर वर्ष हवाई अड्डे पर रोज़ाना यात्रियों की संख्या घटी।",
          "2019 ਤੋਂ 2021 ਤੱਕ ਹਰ ਸਾਲ ਹਵਾਈ ਅੱਡੇ ਤੇ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀਆਂ ਦੀ ਗਿਣਤੀ ਘਟੀ।",
        ),
        follows: false,
        why: t(
          "Only the figures for 2019 and 2021 are given; the figure for 2020 is not, so a fall in each year is not certain.",
          "केवल 2019 और 2021 के आँकड़े दिए गए हैं, 2020 का नहीं, इसलिए हर वर्ष घटना पक्का नहीं है।",
          "ਸਿਰਫ਼ 2019 ਅਤੇ 2021 ਦੇ ਅੰਕੜੇ ਦਿੱਤੇ ਗਏ ਹਨ, 2020 ਦਾ ਨਹੀਂ, ਇਸ ਲਈ ਹਰ ਸਾਲ ਘਟਣਾ ਪੱਕਾ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL006-SCOOTER-SALES",
    ql: "STC-QL-006",
    difficulty: "HARD",
    statement: t(
      "From January to June, the monthly sale of electric scooters at a shop in Mohali rose every month except in April, when it fell. In June, 90 scooters were sold, which was double the number sold in January.",
      "जनवरी से जून तक मोहाली की एक दुकान पर बिजली से चलने वाले स्कूटरों की मासिक बिक्री हर महीने बढ़ी, सिवाय अप्रैल के, जब वह घटी। जून में 90 स्कूटर बिके, जो जनवरी में बिके स्कूटरों के दोगुने थे।",
      "ਜਨਵਰੀ ਤੋਂ ਜੂਨ ਤੱਕ ਮੋਹਾਲੀ ਦੀ ਇੱਕ ਦੁਕਾਨ ਤੇ ਬਿਜਲੀ ਨਾਲ ਚੱਲਣ ਵਾਲੇ ਸਕੂਟਰਾਂ ਦੀ ਮਹੀਨਾਵਾਰ ਵਿਕਰੀ ਹਰ ਮਹੀਨੇ ਵਧੀ, ਸਿਵਾਏ ਅਪ੍ਰੈਲ ਦੇ, ਜਦੋਂ ਉਹ ਘਟੀ। ਜੂਨ ਵਿੱਚ 90 ਸਕੂਟਰ ਵਿਕੇ, ਜੋ ਜਨਵਰੀ ਵਿੱਚ ਵਿਕੇ ਸਕੂਟਰਾਂ ਦੇ ਦੁੱਗਣੇ ਸਨ।",
    ),
    conclusions: [
      {
        text: t(
          "The shop sold 45 electric scooters in January.",
          "दुकान ने जनवरी में बिजली से चलने वाले 45 स्कूटर बेचे।",
          "ਦੁਕਾਨ ਨੇ ਜਨਵਰੀ ਵਿੱਚ ਬਿਜਲੀ ਨਾਲ ਚੱਲਣ ਵਾਲੇ 45 ਸਕੂਟਰ ਵੇਚੇ।",
        ),
        follows: true,
        why: t(
          "June's 90 was double January's sale, so January's sale was 90 divided by 2, that is 45.",
          "जून के 90 स्कूटर जनवरी के दोगुने थे, इसलिए जनवरी में 90 को 2 से भाग देने पर 45 स्कूटर बिके।",
          "ਜੂਨ ਦੇ 90 ਸਕੂਟਰ ਜਨਵਰੀ ਦੇ ਦੁੱਗਣੇ ਸਨ, ਇਸ ਲਈ ਜਨਵਰੀ ਵਿੱਚ 90 ਨੂੰ 2 ਨਾਲ ਵੰਡਣ ਤੇ 45 ਸਕੂਟਰ ਵਿਕੇ।",
        ),
      },
      {
        text: t(
          "More scooters were sold at the shop in May than in April.",
          "दुकान पर अप्रैल की तुलना में मई में अधिक स्कूटर बिके।",
          "ਦੁਕਾਨ ਤੇ ਅਪ੍ਰੈਲ ਨਾਲੋਂ ਮਈ ਵਿੱਚ ਵੱਧ ਸਕੂਟਰ ਵਿਕੇ।",
        ),
        follows: true,
        why: t(
          "Sales rose every month except April, so in May they rose again over April.",
          "अप्रैल को छोड़कर बिक्री हर महीने बढ़ी, इसलिए मई में बिक्री अप्रैल से फिर बढ़ी।",
          "ਅਪ੍ਰੈਲ ਨੂੰ ਛੱਡ ਕੇ ਵਿਕਰੀ ਹਰ ਮਹੀਨੇ ਵਧੀ, ਇਸ ਲਈ ਮਈ ਵਿੱਚ ਵਿਕਰੀ ਅਪ੍ਰੈਲ ਨਾਲੋਂ ਫਿਰ ਵਧੀ।",
        ),
      },
      {
        text: t(
          "Fewer scooters were sold at the shop in April than in February.",
          "दुकान पर फ़रवरी की तुलना में अप्रैल में कम स्कूटर बिके।",
          "ਦੁਕਾਨ ਤੇ ਫ਼ਰਵਰੀ ਨਾਲੋਂ ਅਪ੍ਰੈਲ ਵਿੱਚ ਘੱਟ ਸਕੂਟਰ ਵਿਕੇ।",
        ),
        follows: false,
        why: t(
          "April's sale fell below March's, and February's was also below March's; how April compares with February is not known.",
          "अप्रैल की बिक्री मार्च से कम रही, और फ़रवरी की बिक्री भी मार्च से कम थी; अप्रैल और फ़रवरी की आपस में तुलना पता नहीं है।",
          "ਅਪ੍ਰੈਲ ਦੀ ਵਿਕਰੀ ਮਾਰਚ ਨਾਲੋਂ ਘੱਟ ਰਹੀ, ਅਤੇ ਫ਼ਰਵਰੀ ਦੀ ਵਿਕਰੀ ਵੀ ਮਾਰਚ ਨਾਲੋਂ ਘੱਟ ਸੀ; ਅਪ੍ਰੈਲ ਅਤੇ ਫ਼ਰਵਰੀ ਦੀ ਆਪਸ ਵਿੱਚ ਤੁਲਨਾ ਪਤਾ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The shop will sell more than 90 scooters in July.",
          "दुकान जुलाई में 90 से अधिक स्कूटर बेचेगी।",
          "ਦੁਕਾਨ ਜੁਲਾਈ ਵਿੱਚ 90 ਤੋਂ ਵੱਧ ਸਕੂਟਰ ਵੇਚੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The statement covers only January to June; July's sale is beyond what it tells us.",
          "कथन केवल जनवरी से जून तक की बात करता है; जुलाई की बिक्री उसके दायरे से बाहर है।",
          "ਕਥਨ ਸਿਰਫ਼ ਜਨਵਰੀ ਤੋਂ ਜੂਨ ਤੱਕ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ; ਜੁਲਾਈ ਦੀ ਵਿਕਰੀ ਉਸ ਦੇ ਘੇਰੇ ਤੋਂ ਬਾਹਰ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL006-STUBBLE-CASES",
    ql: "STC-QL-006",
    difficulty: "HARD",
    statement: t(
      "Stubble-burning cases in Patiala district fell from 4,000 in 2022 to 2,500 in 2023. Free baling machines were given to 50 villages in October 2023. However, from 1 January to 31 October, the cases in 2023 were more than in the same period of 2022.",
      "पटियाला ज़िले में पराली जलाने के मामले 2022 में 4,000 से घटकर 2023 में 2,500 रह गए। अक्टूबर 2023 में 50 गाँवों को मुफ़्त बेलर मशीनें दी गईं। फिर भी 1 जनवरी से 31 अक्टूबर तक 2023 में मामले 2022 की इसी अवधि से अधिक थे।",
      "ਪਟਿਆਲਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਪਰਾਲੀ ਸਾੜਨ ਦੇ ਮਾਮਲੇ 2022 ਵਿੱਚ 4,000 ਤੋਂ ਘਟ ਕੇ 2023 ਵਿੱਚ 2,500 ਰਹਿ ਗਏ। ਅਕਤੂਬਰ 2023 ਵਿੱਚ 50 ਪਿੰਡਾਂ ਨੂੰ ਮੁਫ਼ਤ ਬੇਲਰ ਮਸ਼ੀਨਾਂ ਦਿੱਤੀਆਂ ਗਈਆਂ। ਫਿਰ ਵੀ 1 ਜਨਵਰੀ ਤੋਂ 31 ਅਕਤੂਬਰ ਤੱਕ 2023 ਵਿੱਚ ਮਾਮਲੇ 2022 ਦੇ ਇਸੇ ਸਮੇਂ ਨਾਲੋਂ ਵੱਧ ਸਨ।",
    ),
    conclusions: [
      {
        text: t(
          "Patiala district had 1,500 fewer stubble-burning cases in 2023 than in 2022.",
          "पटियाला ज़िले में 2023 में पराली जलाने के मामले 2022 से 1,500 कम थे।",
          "ਪਟਿਆਲਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ 2023 ਵਿੱਚ ਪਰਾਲੀ ਸਾੜਨ ਦੇ ਮਾਮਲੇ 2022 ਨਾਲੋਂ 1,500 ਘੱਟ ਸਨ।",
        ),
        follows: true,
        why: t(
          "The cases fell from 4,000 to 2,500, and 4,000 minus 2,500 is 1,500.",
          "मामले 4,000 से घटकर 2,500 हुए, और 4,000 में से 2,500 घटाने पर 1,500 बचते हैं।",
          "ਮਾਮਲੇ 4,000 ਤੋਂ ਘਟ ਕੇ 2,500 ਹੋਏ, ਅਤੇ 4,000 ਵਿੱਚੋਂ 2,500 ਘਟਾਉਣ ਤੇ 1,500 ਬਚਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "From November to December, the district had fewer cases in 2023 than in the same months of 2022.",
          "नवंबर से दिसंबर तक ज़िले में 2023 में 2022 के इन्हीं महीनों से कम मामले थे।",
          "ਨਵੰਬਰ ਤੋਂ ਦਸੰਬਰ ਤੱਕ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ 2023 ਵਿੱਚ 2022 ਦੇ ਇਨ੍ਹਾਂ ਹੀ ਮਹੀਨਿਆਂ ਨਾਲੋਂ ਘੱਟ ਮਾਮਲੇ ਸਨ।",
        ),
        follows: true,
        why: t(
          "2023 had more cases than 2022 up to 31 October but fewer for the whole year, so its last two months must have had fewer cases than those of 2022.",
          "31 अक्टूबर तक 2023 में 2022 से अधिक मामले थे, पर पूरे वर्ष में कम, इसलिए 2023 के आखिरी दो महीनों में 2022 के उन महीनों से कम मामले रहे होंगे।",
          "31 ਅਕਤੂਬਰ ਤੱਕ 2023 ਵਿੱਚ 2022 ਨਾਲੋਂ ਵੱਧ ਮਾਮਲੇ ਸਨ, ਪਰ ਪੂਰੇ ਸਾਲ ਵਿੱਚ ਘੱਟ, ਇਸ ਲਈ 2023 ਦੇ ਆਖ਼ਰੀ ਦੋ ਮਹੀਨਿਆਂ ਵਿੱਚ 2022 ਦੇ ਉਨ੍ਹਾਂ ਮਹੀਨਿਆਂ ਨਾਲੋਂ ਘੱਟ ਮਾਮਲੇ ਰਹੇ ਹੋਣਗੇ।",
        ),
      },
      {
        text: t(
          "The free baling machines caused the fall in stubble-burning cases in 2023.",
          "2023 में पराली जलाने के मामलों में कमी मुफ़्त बेलर मशीनों के कारण आई।",
          "2023 ਵਿੱਚ ਪਰਾਲੀ ਸਾੜਨ ਦੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਕਮੀ ਮੁਫ਼ਤ ਬੇਲਰ ਮਸ਼ੀਨਾਂ ਕਾਰਨ ਆਈ।",
        ),
        follows: false,
        why: t(
          "The statement only places the two events in time; it does not say that the machines caused the fall.",
          "कथन केवल दोनों घटनाओं का समय बताता है; यह नहीं कहता कि कमी मशीनों के कारण आई।",
          "ਕਥਨ ਸਿਰਫ਼ ਦੋਵਾਂ ਘਟਨਾਵਾਂ ਦਾ ਸਮਾਂ ਦੱਸਦਾ ਹੈ; ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਕਮੀ ਮਸ਼ੀਨਾਂ ਕਾਰਨ ਆਈ।",
        ),
      },
      {
        text: t(
          "In every month of 2023, the district had fewer cases than in the same month of 2022.",
          "2023 के हर महीने में ज़िले में 2022 के उसी महीने से कम मामले थे।",
          "2023 ਦੇ ਹਰ ਮਹੀਨੇ ਵਿੱਚ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ 2022 ਦੇ ਉਸੇ ਮਹੀਨੇ ਨਾਲੋਂ ਘੱਟ ਮਾਮਲੇ ਸਨ।",
        ),
        follows: false,
        why: t(
          "Up to 31 October, 2023 had more cases than 2022, so at least one month of 2023 had more cases, not fewer.",
          "31 अक्टूबर तक 2023 में 2022 से अधिक मामले थे, इसलिए 2023 के कम से कम एक महीने में मामले अधिक थे, कम नहीं।",
          "31 ਅਕਤੂਬਰ ਤੱਕ 2023 ਵਿੱਚ 2022 ਨਾਲੋਂ ਵੱਧ ਮਾਮਲੇ ਸਨ, ਇਸ ਲਈ 2023 ਦੇ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਮਹੀਨੇ ਵਿੱਚ ਮਾਮਲੇ ਵੱਧ ਸਨ, ਘੱਟ ਨਹੀਂ।",
        ),
      },
    ],
  },
];
