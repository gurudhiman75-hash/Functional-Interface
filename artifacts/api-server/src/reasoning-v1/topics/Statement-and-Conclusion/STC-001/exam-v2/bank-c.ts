/** Statement & Conclusion exam-v2 bank C: STC-QL-007 official decisions, STC-QL-008 either-or outcomes (eitherPair), STC-QL-009 banking passages. */
import type { StcV2Item, StcV2Passage } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const STC_V2_BANK_C: readonly StcV2Item[] = [
  /* ------------------------------------------------------------------ */
  /* STC-QL-007 official decisions, notices and announcements          */
  /* ------------------------------------------------------------------ */
  {
    id: "STC2-QL007-PUNJABI-SUBJECT",
    ql: "STC-QL-007",
    difficulty: "EASY",
    statement: t(
      "The Punjab government has decided to make Punjabi a compulsory subject up to Class 10 in all schools of the state from the next academic session.",
      "पंजाब सरकार ने निर्णय लिया है कि अगले शैक्षणिक सत्र से राज्य के सभी स्कूलों में कक्षा 10 तक पंजाबी अनिवार्य विषय होगी।",
      "ਪੰਜਾਬ ਸਰਕਾਰ ਨੇ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ ਕਿ ਅਗਲੇ ਵਿੱਦਿਅਕ ਸੈਸ਼ਨ ਤੋਂ ਰਾਜ ਦੇ ਸਾਰੇ ਸਕੂਲਾਂ ਵਿੱਚ ਦਸਵੀਂ ਜਮਾਤ ਤੱਕ ਪੰਜਾਬੀ ਲਾਜ਼ਮੀ ਵਿਸ਼ਾ ਹੋਵੇਗੀ।",
    ),
    conclusions: [
      {
        text: t(
          "From the next academic session, Class 9 students in the schools of Punjab will have to study Punjabi.",
          "अगले शैक्षणिक सत्र से पंजाब के स्कूलों में कक्षा 9 के विद्यार्थियों को पंजाबी पढ़नी होगी।",
          "ਅਗਲੇ ਵਿੱਦਿਅਕ ਸੈਸ਼ਨ ਤੋਂ ਪੰਜਾਬ ਦੇ ਸਕੂਲਾਂ ਵਿੱਚ ਨੌਵੀਂ ਜਮਾਤ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਪੰਜਾਬੀ ਪੜ੍ਹਨੀ ਪਵੇਗੀ।",
        ),
        follows: true,
        why: t(
          "Punjabi will be compulsory 'up to Class 10' in all schools, and Class 9 comes within that range.",
          "सभी स्कूलों में 'कक्षा 10 तक' पंजाबी अनिवार्य होगी, और कक्षा 9 इसी में आती है।",
          "ਸਾਰੇ ਸਕੂਲਾਂ ਵਿੱਚ 'ਦਸਵੀਂ ਜਮਾਤ ਤੱਕ' ਪੰਜਾਬੀ ਲਾਜ਼ਮੀ ਹੋਵੇਗੀ, ਅਤੇ ਨੌਵੀਂ ਜਮਾਤ ਇਸੇ ਵਿੱਚ ਆਉਂਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "The decision about Punjabi will apply to the private schools of Punjab as well.",
          "पंजाबी से जुड़ा यह निर्णय पंजाब के निजी स्कूलों पर भी लागू होगा।",
          "ਪੰਜਾਬੀ ਬਾਰੇ ਇਹ ਫ਼ੈਸਲਾ ਪੰਜਾਬ ਦੇ ਨਿੱਜੀ ਸਕੂਲਾਂ ਉੱਤੇ ਵੀ ਲਾਗੂ ਹੋਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The decision covers 'all schools of the state', so private schools are included.",
          "निर्णय 'राज्य के सभी स्कूलों' के लिए है, इसलिए निजी स्कूल भी इसमें शामिल हैं।",
          "ਫ਼ੈਸਲਾ 'ਰਾਜ ਦੇ ਸਾਰੇ ਸਕੂਲਾਂ' ਲਈ ਹੈ, ਇਸ ਲਈ ਨਿੱਜੀ ਸਕੂਲ ਵੀ ਇਸ ਵਿੱਚ ਸ਼ਾਮਲ ਹਨ।",
        ),
      },
      {
        text: t(
          "Students of Classes 11 and 12 will not be allowed to study Punjabi.",
          "कक्षा 11 और 12 के विद्यार्थियों को पंजाबी पढ़ने की अनुमति नहीं होगी।",
          "ਗਿਆਰ੍ਹਵੀਂ ਅਤੇ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਪੰਜਾਬੀ ਪੜ੍ਹਨ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The decision only makes Punjabi compulsory up to Class 10; it does not stop older students from choosing it.",
          "निर्णय केवल कक्षा 10 तक पंजाबी को अनिवार्य बनाता है; बड़ी कक्षाओं के विद्यार्थियों को इसे चुनने से नहीं रोकता।",
          "ਫ਼ੈਸਲਾ ਸਿਰਫ਼ ਦਸਵੀਂ ਜਮਾਤ ਤੱਕ ਪੰਜਾਬੀ ਨੂੰ ਲਾਜ਼ਮੀ ਬਣਾਉਂਦਾ ਹੈ; ਵੱਡੀਆਂ ਜਮਾਤਾਂ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਇਹ ਚੁਣਨ ਤੋਂ ਨਹੀਂ ਰੋਕਦਾ।",
        ),
      },
      {
        text: t(
          "Most school students in Punjab cannot read Punjabi.",
          "पंजाब के अधिकतर स्कूली विद्यार्थी पंजाबी नहीं पढ़ पाते।",
          "ਪੰਜਾਬ ਦੇ ਬਹੁਤੇ ਸਕੂਲੀ ਵਿਦਿਆਰਥੀ ਪੰਜਾਬੀ ਨਹੀਂ ਪੜ੍ਹ ਸਕਦੇ।",
        ),
        follows: false,
        why: t(
          "The statement gives only the decision, not any fact about how well students read Punjabi.",
          "कथन में केवल निर्णय बताया गया है; विद्यार्थियों के पंजाबी पढ़ पाने के बारे में कोई तथ्य नहीं दिया गया।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਫ਼ੈਸਲਾ ਦੱਸਿਆ ਗਿਆ ਹੈ; ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਪੰਜਾਬੀ ਪੜ੍ਹ ਸਕਣ ਬਾਰੇ ਕੋਈ ਤੱਥ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL007-REPO-RATE",
    ql: "STC-QL-007",
    difficulty: "EASY",
    statement: t(
      "The Reserve Bank of India has announced that the repo rate will remain unchanged at 6.5 per cent.",
      "भारतीय रिज़र्व बैंक ने घोषणा की है कि रेपो दर बिना किसी बदलाव के 6.5 प्रतिशत पर बनी रहेगी।",
      "ਭਾਰਤੀ ਰਿਜ਼ਰਵ ਬੈਂਕ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਰੈਪੋ ਦਰ ਬਿਨਾਂ ਕਿਸੇ ਬਦਲਾਅ ਦੇ 6.5 ਪ੍ਰਤੀਸ਼ਤ ਉੱਤੇ ਬਣੀ ਰਹੇਗੀ।",
    ),
    conclusions: [
      {
        text: t(
          "After the announcement, the repo rate stands at 6.5 per cent.",
          "घोषणा के बाद रेपो दर 6.5 प्रतिशत है।",
          "ਐਲਾਨ ਤੋਂ ਬਾਅਦ ਰੈਪੋ ਦਰ 6.5 ਪ੍ਰਤੀਸ਼ਤ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The rate 'will remain unchanged at 6.5 per cent', so it is 6.5 per cent after the announcement.",
          "दर 'बिना किसी बदलाव के 6.5 प्रतिशत पर बनी रहेगी', इसलिए घोषणा के बाद यह 6.5 प्रतिशत है।",
          "ਦਰ 'ਬਿਨਾਂ ਕਿਸੇ ਬਦਲਾਅ ਦੇ 6.5 ਪ੍ਰਤੀਸ਼ਤ ਉੱਤੇ ਬਣੀ ਰਹੇਗੀ', ਇਸ ਲਈ ਐਲਾਨ ਤੋਂ ਬਾਅਦ ਇਹ 6.5 ਪ੍ਰਤੀਸ਼ਤ ਹੈ।",
        ),
      },
      {
        text: t(
          "The repo rate was 6.5 per cent before the announcement as well.",
          "घोषणा से पहले भी रेपो दर 6.5 प्रतिशत थी।",
          "ਐਲਾਨ ਤੋਂ ਪਹਿਲਾਂ ਵੀ ਰੈਪੋ ਦਰ 6.5 ਪ੍ਰਤੀਸ਼ਤ ਸੀ।",
        ),
        follows: true,
        why: t(
          "'Unchanged' means the rate stays where it was, so it was already 6.5 per cent.",
          "'बिना बदलाव' का अर्थ है कि दर पहले जितनी ही रहेगी, इसलिए यह पहले भी 6.5 प्रतिशत थी।",
          "'ਬਿਨਾਂ ਬਦਲਾਅ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਦਰ ਪਹਿਲਾਂ ਜਿੰਨੀ ਹੀ ਰਹੇਗੀ, ਇਸ ਲਈ ਇਹ ਪਹਿਲਾਂ ਵੀ 6.5 ਪ੍ਰਤੀਸ਼ਤ ਸੀ।",
        ),
      },
      {
        text: t(
          "Banks will now reduce the interest rates on home loans.",
          "अब बैंक गृह ऋण पर ब्याज दरें घटाएँगे।",
          "ਹੁਣ ਬੈਂਕ ਘਰ ਕਰਜ਼ਿਆਂ ਉੱਤੇ ਵਿਆਜ ਦਰਾਂ ਘਟਾਉਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The statement says nothing about home loans, and an unchanged repo rate gives no ground to expect lower loan rates.",
          "कथन में गृह ऋण की कोई बात नहीं है, और रेपो दर न बदलने से ऋण की दरें घटने का कोई आधार नहीं बनता।",
          "ਕਥਨ ਵਿੱਚ ਘਰ ਕਰਜ਼ਿਆਂ ਦੀ ਕੋਈ ਗੱਲ ਨਹੀਂ, ਅਤੇ ਰੈਪੋ ਦਰ ਨਾ ਬਦਲਣ ਨਾਲ ਕਰਜ਼ੇ ਦੀਆਂ ਦਰਾਂ ਘਟਣ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਬਣਦਾ।",
        ),
      },
      {
        text: t(
          "The repo rate will never be changed in future.",
          "भविष्य में रेपो दर कभी नहीं बदली जाएगी।",
          "ਭਵਿੱਖ ਵਿੱਚ ਰੈਪੋ ਦਰ ਕਦੇ ਨਹੀਂ ਬਦਲੀ ਜਾਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The announcement is about keeping the rate unchanged now; 'never' goes far beyond it.",
          "घोषणा अभी दर न बदलने के बारे में है; 'कभी नहीं' कहना उससे बहुत आगे की बात है।",
          "ਐਲਾਨ ਹੁਣ ਦਰ ਨਾ ਬਦਲਣ ਬਾਰੇ ਹੈ; 'ਕਦੇ ਨਹੀਂ' ਕਹਿਣਾ ਉਸ ਤੋਂ ਬਹੁਤ ਅੱਗੇ ਦੀ ਗੱਲ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL007-GARBAGE-FINE",
    ql: "STC-QL-007",
    difficulty: "EASY",
    statement: t(
      "The Ludhiana Municipal Corporation has decided to fine shopkeepers 500 rupees each time they are found throwing garbage on the road.",
      "लुधियाना नगर निगम ने निर्णय लिया है कि सड़क पर कूड़ा फेंकते पाए जाने पर दुकानदारों पर हर बार 500 रुपये का जुर्माना लगाया जाएगा।",
      "ਲੁਧਿਆਣਾ ਨਗਰ ਨਿਗਮ ਨੇ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ ਕਿ ਸੜਕ ਉੱਤੇ ਕੂੜਾ ਸੁੱਟਦੇ ਫੜੇ ਜਾਣ ਤੇ ਦੁਕਾਨਦਾਰਾਂ ਨੂੰ ਹਰ ਵਾਰ 500 ਰੁਪਏ ਜੁਰਮਾਨਾ ਕੀਤਾ ਜਾਵੇਗਾ।",
    ),
    conclusions: [
      {
        text: t(
          "A shopkeeper found throwing garbage on the road twice will be fined 1,000 rupees in all.",
          "सड़क पर दो बार कूड़ा फेंकते पाए गए दुकानदार पर कुल 1,000 रुपये का जुर्माना लगेगा।",
          "ਸੜਕ ਉੱਤੇ ਦੋ ਵਾਰ ਕੂੜਾ ਸੁੱਟਦੇ ਫੜੇ ਗਏ ਦੁਕਾਨਦਾਰ ਨੂੰ ਕੁੱਲ 1,000 ਰੁਪਏ ਜੁਰਮਾਨਾ ਹੋਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The fine is 500 rupees 'each time', so two times means 500 plus 500, that is 1,000 rupees.",
          "जुर्माना 'हर बार' 500 रुपये है, इसलिए दो बार पर 500 और 500 मिलाकर 1,000 रुपये होंगे।",
          "ਜੁਰਮਾਨਾ 'ਹਰ ਵਾਰ' 500 ਰੁਪਏ ਹੈ, ਇਸ ਲਈ ਦੋ ਵਾਰ ਲਈ 500 ਅਤੇ 500 ਮਿਲਾ ਕੇ 1,000 ਰੁਪਏ ਬਣਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Households found throwing garbage on the road will also be fined 500 rupees.",
          "सड़क पर कूड़ा फेंकते पाए गए घरों के लोगों पर भी 500 रुपये का जुर्माना लगेगा।",
          "ਸੜਕ ਉੱਤੇ ਕੂੜਾ ਸੁੱਟਦੇ ਫੜੇ ਗਏ ਘਰਾਂ ਦੇ ਲੋਕਾਂ ਨੂੰ ਵੀ 500 ਰੁਪਏ ਜੁਰਮਾਨਾ ਹੋਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The decision names only shopkeepers; it says nothing about households.",
          "निर्णय में केवल दुकानदारों का नाम है; घरों के लोगों के बारे में कुछ नहीं कहा गया।",
          "ਫ਼ੈਸਲੇ ਵਿੱਚ ਸਿਰਫ਼ ਦੁਕਾਨਦਾਰਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ; ਘਰਾਂ ਦੇ ਲੋਕਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "The roads of Ludhiana will become clean after this decision.",
          "इस निर्णय के बाद लुधियाना की सड़कें साफ़ हो जाएँगी।",
          "ਇਸ ਫ਼ੈਸਲੇ ਤੋਂ ਬਾਅਦ ਲੁਧਿਆਣੇ ਦੀਆਂ ਸੜਕਾਂ ਸਾਫ਼ ਹੋ ਜਾਣਗੀਆਂ।",
        ),
        follows: false,
        why: t(
          "This is only a hoped-for result; the statement announces the fine, not what it will achieve.",
          "यह केवल अपेक्षित परिणाम है; कथन में जुर्माने की घोषणा है, उसके असर की नहीं।",
          "ਇਹ ਸਿਰਫ਼ ਉਮੀਦ ਕੀਤਾ ਨਤੀਜਾ ਹੈ; ਕਥਨ ਵਿੱਚ ਜੁਰਮਾਨੇ ਦਾ ਐਲਾਨ ਹੈ, ਉਸ ਦੇ ਅਸਰ ਦਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Shopkeepers are the main cause of garbage on the roads of Ludhiana.",
          "लुधियाना की सड़कों पर कूड़े का मुख्य कारण दुकानदार हैं।",
          "ਲੁਧਿਆਣੇ ਦੀਆਂ ਸੜਕਾਂ ਉੱਤੇ ਕੂੜੇ ਦਾ ਮੁੱਖ ਕਾਰਨ ਦੁਕਾਨਦਾਰ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement does not say who throws most of the garbage; it only fixes a fine for shopkeepers.",
          "कथन यह नहीं बताता कि सबसे अधिक कूड़ा कौन फेंकता है; वह केवल दुकानदारों पर जुर्माना तय करता है।",
          "ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਸਭ ਤੋਂ ਵੱਧ ਕੂੜਾ ਕੌਣ ਸੁੱਟਦਾ ਹੈ; ਉਹ ਸਿਰਫ਼ ਦੁਕਾਨਦਾਰਾਂ ਲਈ ਜੁਰਮਾਨਾ ਤੈਅ ਕਰਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL007-TRAIN-COACHES",
    ql: "STC-QL-007",
    difficulty: "MEDIUM",
    statement: t(
      "The Railway Board has announced that from 1 April, the Amritsar-Mumbai Paschim Express will run with 4 general coaches instead of 2, and its sleeper coaches will be cut from 10 to 8.",
      "रेलवे बोर्ड ने घोषणा की है कि 1 अप्रैल से अमृतसर-मुंबई पश्चिम एक्सप्रेस में 2 के बजाय 4 सामान्य डिब्बे होंगे और इसके शयनयान डिब्बे 10 से घटाकर 8 कर दिए जाएँगे।",
      "ਰੇਲਵੇ ਬੋਰਡ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ 1 ਅਪ੍ਰੈਲ ਤੋਂ ਅੰਮ੍ਰਿਤਸਰ-ਮੁੰਬਈ ਪੱਛਮ ਐਕਸਪ੍ਰੈੱਸ ਵਿੱਚ 2 ਦੀ ਥਾਂ 4 ਆਮ ਡੱਬੇ ਹੋਣਗੇ ਅਤੇ ਇਸ ਦੇ ਸਲੀਪਰ ਡੱਬੇ 10 ਤੋਂ ਘਟਾ ਕੇ 8 ਕਰ ਦਿੱਤੇ ਜਾਣਗੇ।",
    ),
    conclusions: [
      {
        text: t(
          "From 1 April, the train will have twice as many general coaches as it has now.",
          "1 अप्रैल से इस गाड़ी में अभी की तुलना में दोगुने सामान्य डिब्बे होंगे।",
          "1 ਅਪ੍ਰੈਲ ਤੋਂ ਇਸ ਗੱਡੀ ਵਿੱਚ ਹੁਣ ਨਾਲੋਂ ਦੁੱਗਣੇ ਆਮ ਡੱਬੇ ਹੋਣਗੇ।",
        ),
        follows: true,
        why: t(
          "General coaches go up from 2 to 4, and 4 is twice 2.",
          "सामान्य डिब्बे 2 से बढ़कर 4 हो रहे हैं, और 4 संख्या 2 की दोगुनी है।",
          "ਆਮ ਡੱਬੇ 2 ਤੋਂ ਵਧ ਕੇ 4 ਹੋ ਰਹੇ ਹਨ, ਅਤੇ 4 ਗਿਣਤੀ 2 ਦੀ ਦੁੱਗਣੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "The general and sleeper coaches of the train together will be the same in number as before.",
          "गाड़ी के सामान्य और शयनयान डिब्बों की कुल संख्या पहले जितनी ही रहेगी।",
          "ਗੱਡੀ ਦੇ ਆਮ ਅਤੇ ਸਲੀਪਰ ਡੱਬਿਆਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਪਹਿਲਾਂ ਜਿੰਨੀ ਹੀ ਰਹੇਗੀ।",
        ),
        follows: true,
        why: t(
          "Now there are 2 plus 10, that is 12 such coaches; after 1 April there will be 4 plus 8, which is also 12.",
          "अभी 2 और 10 मिलाकर 12 ऐसे डिब्बे हैं; 1 अप्रैल के बाद 4 और 8 मिलाकर भी 12 ही होंगे।",
          "ਹੁਣ 2 ਅਤੇ 10 ਮਿਲਾ ਕੇ 12 ਅਜਿਹੇ ਡੱਬੇ ਹਨ; 1 ਅਪ੍ਰੈਲ ਤੋਂ ਬਾਅਦ 4 ਅਤੇ 8 ਮਿਲਾ ਕੇ ਵੀ 12 ਹੀ ਹੋਣਗੇ।",
        ),
      },
      {
        text: t(
          "Fewer passengers travel in the sleeper coaches of this train than in its general coaches.",
          "इस गाड़ी के शयनयान डिब्बों में सामान्य डिब्बों की तुलना में कम यात्री सफ़र करते हैं।",
          "ਇਸ ਗੱਡੀ ਦੇ ਸਲੀਪਰ ਡੱਬਿਆਂ ਵਿੱਚ ਆਮ ਡੱਬਿਆਂ ਨਾਲੋਂ ਘੱਟ ਯਾਤਰੀ ਸਫ਼ਰ ਕਰਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement gives only the number of coaches, not the number of passengers, so this comparison has no support.",
          "कथन में केवल डिब्बों की संख्या है, यात्रियों की नहीं, इसलिए इस तुलना का कोई आधार नहीं है।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਡੱਬਿਆਂ ਦੀ ਗਿਣਤੀ ਹੈ, ਯਾਤਰੀਆਂ ਦੀ ਨਹੀਂ, ਇਸ ਲਈ ਇਸ ਤੁਲਨਾ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Other trains on the Amritsar-Mumbai route will also get more general coaches from 1 April.",
          "1 अप्रैल से अमृतसर-मुंबई मार्ग की दूसरी गाड़ियों में भी सामान्य डिब्बे बढ़ाए जाएँगे।",
          "1 ਅਪ੍ਰੈਲ ਤੋਂ ਅੰਮ੍ਰਿਤਸਰ-ਮੁੰਬਈ ਰਸਤੇ ਦੀਆਂ ਹੋਰ ਗੱਡੀਆਂ ਵਿੱਚ ਵੀ ਆਮ ਡੱਬੇ ਵਧਾਏ ਜਾਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The announcement is only about the Paschim Express; other trains are not mentioned.",
          "घोषणा केवल पश्चिम एक्सप्रेस के बारे में है; दूसरी गाड़ियों का कोई उल्लेख नहीं है।",
          "ਐਲਾਨ ਸਿਰਫ਼ ਪੱਛਮ ਐਕਸਪ੍ਰੈੱਸ ਬਾਰੇ ਹੈ; ਹੋਰ ਗੱਡੀਆਂ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL007-ATTENDANCE-RULE",
    ql: "STC-QL-007",
    difficulty: "MEDIUM",
    statement: t(
      "Panjab University has decided that students with less than 75 per cent attendance in a semester will not be allowed to sit in that semester's examination.",
      "पंजाब विश्वविद्यालय ने निर्णय लिया है कि किसी सेमेस्टर में 75 प्रतिशत से कम उपस्थिति वाले विद्यार्थियों को उस सेमेस्टर की परीक्षा में बैठने नहीं दिया जाएगा।",
      "ਪੰਜਾਬ ਯੂਨੀਵਰਸਿਟੀ ਨੇ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ ਕਿ ਕਿਸੇ ਸਮੈਸਟਰ ਵਿੱਚ 75 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਘੱਟ ਹਾਜ਼ਰੀ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਉਸ ਸਮੈਸਟਰ ਦੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠਣ ਨਹੀਂ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
    ),
    conclusions: [
      {
        text: t(
          "A student with 70 per cent attendance in a semester will not be allowed to sit in that semester's examination.",
          "किसी सेमेस्टर में 70 प्रतिशत उपस्थिति वाले विद्यार्थी को उस सेमेस्टर की परीक्षा में बैठने नहीं दिया जाएगा।",
          "ਕਿਸੇ ਸਮੈਸਟਰ ਵਿੱਚ 70 ਪ੍ਰਤੀਸ਼ਤ ਹਾਜ਼ਰੀ ਵਾਲੇ ਵਿਦਿਆਰਥੀ ਨੂੰ ਉਸ ਸਮੈਸਟਰ ਦੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠਣ ਨਹੀਂ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "70 per cent is less than 75 per cent, so the rule keeps this student out of the examination.",
          "70 प्रतिशत, 75 प्रतिशत से कम है, इसलिए नियम के अनुसार यह विद्यार्थी परीक्षा में नहीं बैठ सकेगा।",
          "70 ਪ੍ਰਤੀਸ਼ਤ, 75 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਘੱਟ ਹੈ, ਇਸ ਲਈ ਨਿਯਮ ਅਨੁਸਾਰ ਇਹ ਵਿਦਿਆਰਥੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਨਹੀਂ ਬੈਠ ਸਕੇਗਾ।",
        ),
      },
      {
        text: t(
          "To sit in a semester's examination, a student needs at least 75 per cent attendance in that semester.",
          "किसी सेमेस्टर की परीक्षा में बैठने के लिए विद्यार्थी की उस सेमेस्टर में कम से कम 75 प्रतिशत उपस्थिति होनी चाहिए।",
          "ਕਿਸੇ ਸਮੈਸਟਰ ਦੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠਣ ਲਈ ਵਿਦਿਆਰਥੀ ਦੀ ਉਸ ਸਮੈਸਟਰ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 75 ਪ੍ਰਤੀਸ਼ਤ ਹਾਜ਼ਰੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Anyone below 75 per cent is kept out, so a student who sits in the examination must have 75 per cent or more.",
          "75 प्रतिशत से कम वाले को परीक्षा से बाहर रखा जाएगा, इसलिए परीक्षा में बैठने वाले की उपस्थिति 75 प्रतिशत या उससे अधिक होनी ही चाहिए।",
          "75 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਘੱਟ ਵਾਲੇ ਨੂੰ ਪ੍ਰੀਖਿਆ ਤੋਂ ਬਾਹਰ ਰੱਖਿਆ ਜਾਵੇਗਾ, ਇਸ ਲਈ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠਣ ਵਾਲੇ ਦੀ ਹਾਜ਼ਰੀ 75 ਪ੍ਰਤੀਸ਼ਤ ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਹੋਣੀ ਹੀ ਚਾਹੀਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Students with less than 75 per cent attendance will be expelled from the university.",
          "75 प्रतिशत से कम उपस्थिति वाले विद्यार्थियों को विश्वविद्यालय से निकाल दिया जाएगा।",
          "75 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਘੱਟ ਹਾਜ਼ਰੀ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਯੂਨੀਵਰਸਿਟੀ ਵਿੱਚੋਂ ਕੱਢ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The rule only keeps such students out of that semester's examination; it does not say they will be expelled.",
          "नियम ऐसे विद्यार्थियों को केवल उस सेमेस्टर की परीक्षा से रोकता है; उन्हें निकालने की बात नहीं कहता।",
          "ਨਿਯਮ ਅਜਿਹੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਸਿਰਫ਼ ਉਸ ਸਮੈਸਟਰ ਦੀ ਪ੍ਰੀਖਿਆ ਤੋਂ ਰੋਕਦਾ ਹੈ; ਉਨ੍ਹਾਂ ਨੂੰ ਕੱਢਣ ਦੀ ਗੱਲ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "Attendance in Panjab University has been low in the last few semesters.",
          "पिछले कुछ सेमेस्टरों में पंजाब विश्वविद्यालय में उपस्थिति कम रही है।",
          "ਪਿਛਲੇ ਕੁਝ ਸਮੈਸਟਰਾਂ ਵਿੱਚ ਪੰਜਾਬ ਯੂਨੀਵਰਸਿਟੀ ਵਿੱਚ ਹਾਜ਼ਰੀ ਘੱਟ ਰਹੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement gives the new rule, not the reason for it; low attendance in the past is only a guess.",
          "कथन में नया नियम है, उसका कारण नहीं; पहले उपस्थिति कम रहना केवल अनुमान है।",
          "ਕਥਨ ਵਿੱਚ ਨਵਾਂ ਨਿਯਮ ਹੈ, ਉਸ ਦਾ ਕਾਰਨ ਨਹੀਂ; ਪਹਿਲਾਂ ਹਾਜ਼ਰੀ ਘੱਟ ਰਹਿਣਾ ਸਿਰਫ਼ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL007-FOG-CLOSURE",
    ql: "STC-QL-007",
    difficulty: "MEDIUM",
    statement: t(
      "The Deputy Commissioner of Bathinda has ordered that all government and private schools in the district will remain closed from 15 December to 17 December because of dense fog.",
      "बठिंडा के उपायुक्त ने आदेश दिया है कि घने कोहरे के कारण ज़िले के सभी सरकारी और निजी स्कूल 15 दिसंबर से 17 दिसंबर तक बंद रहेंगे।",
      "ਬਠਿੰਡਾ ਦੇ ਡਿਪਟੀ ਕਮਿਸ਼ਨਰ ਨੇ ਹੁਕਮ ਦਿੱਤਾ ਹੈ ਕਿ ਸੰਘਣੀ ਧੁੰਦ ਕਾਰਨ ਜ਼ਿਲ੍ਹੇ ਦੇ ਸਾਰੇ ਸਰਕਾਰੀ ਅਤੇ ਨਿੱਜੀ ਸਕੂਲ 15 ਦਸੰਬਰ ਤੋਂ 17 ਦਸੰਬਰ ਤੱਕ ਬੰਦ ਰਹਿਣਗੇ।",
    ),
    conclusions: [
      {
        text: t(
          "Private schools in Bathinda district will be closed on 16 December.",
          "बठिंडा ज़िले के निजी स्कूल 16 दिसंबर को बंद रहेंगे।",
          "ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਨਿੱਜੀ ਸਕੂਲ 16 ਦਸੰਬਰ ਨੂੰ ਬੰਦ ਰਹਿਣਗੇ।",
        ),
        follows: true,
        why: t(
          "The order covers private schools too, and 16 December falls between 15 and 17 December.",
          "आदेश निजी स्कूलों पर भी लागू है, और 16 दिसंबर, 15 और 17 दिसंबर के बीच आता है।",
          "ਹੁਕਮ ਨਿੱਜੀ ਸਕੂਲਾਂ ਉੱਤੇ ਵੀ ਲਾਗੂ ਹੈ, ਅਤੇ 16 ਦਸੰਬਰ, 15 ਅਤੇ 17 ਦਸੰਬਰ ਦੇ ਵਿਚਕਾਰ ਆਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Under this order, schools in Bathinda district will stay closed for three days.",
          "इस आदेश के अनुसार बठिंडा ज़िले के स्कूल तीन दिन बंद रहेंगे।",
          "ਇਸ ਹੁਕਮ ਅਨੁਸਾਰ ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਸਕੂਲ ਤਿੰਨ ਦਿਨ ਬੰਦ ਰਹਿਣਗੇ।",
        ),
        follows: true,
        why: t(
          "From 15 to 17 December, both days included, makes three days: 15, 16 and 17 December.",
          "15 से 17 दिसंबर तक, दोनों दिन मिलाकर, तीन दिन बनते हैं: 15, 16 और 17 दिसंबर।",
          "15 ਤੋਂ 17 ਦਸੰਬਰ ਤੱਕ, ਦੋਵੇਂ ਦਿਨ ਮਿਲਾ ਕੇ, ਤਿੰਨ ਦਿਨ ਬਣਦੇ ਹਨ: 15, 16 ਅਤੇ 17 ਦਸੰਬਰ।",
        ),
      },
      {
        text: t(
          "Government offices in Bathinda district will also remain closed from 15 to 17 December.",
          "बठिंडा ज़िले के सरकारी दफ़्तर भी 15 से 17 दिसंबर तक बंद रहेंगे।",
          "ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਸਰਕਾਰੀ ਦਫ਼ਤਰ ਵੀ 15 ਤੋਂ 17 ਦਸੰਬਰ ਤੱਕ ਬੰਦ ਰਹਿਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The order is only about schools; offices are not mentioned.",
          "आदेश केवल स्कूलों के बारे में है; दफ़्तरों का कोई उल्लेख नहीं है।",
          "ਹੁਕਮ ਸਿਰਫ਼ ਸਕੂਲਾਂ ਬਾਰੇ ਹੈ; ਦਫ਼ਤਰਾਂ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "School examinations that were fixed for these three days have been postponed.",
          "इन तीन दिनों के लिए तय स्कूली परीक्षाएँ स्थगित कर दी गई हैं।",
          "ਇਨ੍ਹਾਂ ਤਿੰਨ ਦਿਨਾਂ ਲਈ ਤੈਅ ਸਕੂਲੀ ਪ੍ਰੀਖਿਆਵਾਂ ਮੁਲਤਵੀ ਕਰ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The order does not mention any examinations; we do not even know that any were fixed for these days.",
          "आदेश में किसी परीक्षा का उल्लेख नहीं है; यह भी पता नहीं कि इन दिनों कोई परीक्षा तय थी।",
          "ਹੁਕਮ ਵਿੱਚ ਕਿਸੇ ਪ੍ਰੀਖਿਆ ਦਾ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ; ਇਹ ਵੀ ਪਤਾ ਨਹੀਂ ਕਿ ਇਨ੍ਹਾਂ ਦਿਨਾਂ ਵਿੱਚ ਕੋਈ ਪ੍ਰੀਖਿਆ ਤੈਅ ਸੀ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL007-ATM-CHARGE",
    ql: "STC-QL-007",
    difficulty: "MEDIUM",
    statement: t(
      "A public sector bank has announced that from 1 January, its customers will have to pay 20 rupees for every cash withdrawal at its ATMs beyond the first five withdrawals in a month.",
      "एक सरकारी बैंक ने घोषणा की है कि 1 जनवरी से उसके ग्राहकों को उसके एटीएम से एक महीने में पहली पाँच निकासियों के बाद हर नकद निकासी पर 20 रुपये देने होंगे।",
      "ਇੱਕ ਸਰਕਾਰੀ ਬੈਂਕ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ 1 ਜਨਵਰੀ ਤੋਂ ਉਸ ਦੇ ਗਾਹਕਾਂ ਨੂੰ ਉਸ ਦੇ ਏਟੀਐੱਮ ਤੋਂ ਇੱਕ ਮਹੀਨੇ ਵਿੱਚ ਪਹਿਲੀਆਂ ਪੰਜ ਨਿਕਾਸੀਆਂ ਤੋਂ ਬਾਅਦ ਹਰ ਨਕਦ ਨਿਕਾਸੀ ਲਈ 20 ਰੁਪਏ ਦੇਣੇ ਪੈਣਗੇ।",
    ),
    conclusions: [
      {
        text: t(
          "From 1 January, a customer making 7 cash withdrawals a month at the bank's ATMs will pay 40 rupees as this charge.",
          "1 जनवरी से जो ग्राहक एक महीने में बैंक के एटीएम से 7 बार नकद निकालेगा, उसे इस शुल्क के रूप में 40 रुपये देने होंगे।",
          "1 ਜਨਵਰੀ ਤੋਂ ਜੋ ਗਾਹਕ ਇੱਕ ਮਹੀਨੇ ਵਿੱਚ ਬੈਂਕ ਦੇ ਏਟੀਐੱਮ ਤੋਂ 7 ਵਾਰ ਨਕਦ ਕਢਵਾਏਗਾ, ਉਸ ਨੂੰ ਇਸ ਖ਼ਰਚੇ ਵਜੋਂ 40 ਰੁਪਏ ਦੇਣੇ ਪੈਣਗੇ।",
        ),
        follows: true,
        why: t(
          "Only the 6th and 7th withdrawals come after the first five, and 2 times 20 rupees is 40 rupees.",
          "पहली पाँच के बाद केवल छठी और सातवीं निकासी आती हैं, और 2 गुणा 20 रुपये 40 रुपये होते हैं।",
          "ਪਹਿਲੀਆਂ ਪੰਜ ਤੋਂ ਬਾਅਦ ਸਿਰਫ਼ ਛੇਵੀਂ ਅਤੇ ਸੱਤਵੀਂ ਨਿਕਾਸੀ ਆਉਂਦੀਆਂ ਹਨ, ਅਤੇ 2 ਗੁਣਾ 20 ਰੁਪਏ 40 ਰੁਪਏ ਬਣਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Under the new rule, a customer making only 4 cash withdrawals a month at the bank's ATMs will not pay this charge.",
          "नए नियम के अनुसार जो ग्राहक एक महीने में बैंक के एटीएम से केवल 4 बार नकद निकालेगा, उसे यह शुल्क नहीं देना होगा।",
          "ਨਵੇਂ ਨਿਯਮ ਅਨੁਸਾਰ ਜੋ ਗਾਹਕ ਇੱਕ ਮਹੀਨੇ ਵਿੱਚ ਬੈਂਕ ਦੇ ਏਟੀਐੱਮ ਤੋਂ ਸਿਰਫ਼ 4 ਵਾਰ ਨਕਦ ਕਢਵਾਏਗਾ, ਉਸ ਨੂੰ ਇਹ ਖ਼ਰਚਾ ਨਹੀਂ ਦੇਣਾ ਪਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The charge starts only after the first five withdrawals, and 4 withdrawals do not go beyond five.",
          "शुल्क पहली पाँच निकासियों के बाद ही शुरू होता है, और 4 निकासियाँ पाँच से आगे नहीं जातीं।",
          "ਖ਼ਰਚਾ ਪਹਿਲੀਆਂ ਪੰਜ ਨਿਕਾਸੀਆਂ ਤੋਂ ਬਾਅਦ ਹੀ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ, ਅਤੇ 4 ਨਿਕਾਸੀਆਂ ਪੰਜ ਤੋਂ ਅੱਗੇ ਨਹੀਂ ਜਾਂਦੀਆਂ।",
        ),
      },
      {
        text: t(
          "Customers of other banks will also pay 20 rupees for every withdrawal at this bank's ATMs.",
          "दूसरे बैंकों के ग्राहक भी इस बैंक के एटीएम से हर निकासी पर 20 रुपये देंगे।",
          "ਹੋਰ ਬੈਂਕਾਂ ਦੇ ਗਾਹਕ ਵੀ ਇਸ ਬੈਂਕ ਦੇ ਏਟੀਐੱਮ ਤੋਂ ਹਰ ਨਿਕਾਸੀ ਲਈ 20 ਰੁਪਏ ਦੇਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The announcement is about the bank's own customers only; customers of other banks are not mentioned.",
          "घोषणा केवल इस बैंक के अपने ग्राहकों के बारे में है; दूसरे बैंकों के ग्राहकों का उल्लेख नहीं है।",
          "ਐਲਾਨ ਸਿਰਫ਼ ਇਸ ਬੈਂਕ ਦੇ ਆਪਣੇ ਗਾਹਕਾਂ ਬਾਰੇ ਹੈ; ਹੋਰ ਬੈਂਕਾਂ ਦੇ ਗਾਹਕਾਂ ਦਾ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Customers of the bank will now withdraw cash from its ATMs less often.",
          "अब बैंक के ग्राहक उसके एटीएम से कम बार नकद निकालेंगे।",
          "ਹੁਣ ਬੈਂਕ ਦੇ ਗਾਹਕ ਉਸ ਦੇ ਏਟੀਐੱਮ ਤੋਂ ਘੱਟ ਵਾਰ ਨਕਦ ਕਢਵਾਉਣਗੇ।",
        ),
        follows: false,
        why: t(
          "How customers will react is not stated; the statement only gives the new charge.",
          "ग्राहक क्या करेंगे, यह नहीं बताया गया; कथन में केवल नया शुल्क बताया गया है।",
          "ਗਾਹਕ ਕੀ ਕਰਨਗੇ, ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ; ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਨਵਾਂ ਖ਼ਰਚਾ ਦੱਸਿਆ ਗਿਆ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL007-WHEAT-MSP",
    ql: "STC-QL-007",
    difficulty: "HARD",
    statement: t(
      "The Union government has decided that the minimum support price of wheat for the coming season will be 2,400 rupees per quintal, which is 150 rupees more than last season. Procurement will begin on 15 March in Madhya Pradesh and on 1 April in Punjab and Haryana.",
      "केंद्र सरकार ने निर्णय लिया है कि आगामी सत्र के लिए गेहूँ का न्यूनतम समर्थन मूल्य 2,400 रुपये प्रति क्विंटल होगा, जो पिछले सत्र से 150 रुपये अधिक है। खरीद मध्य प्रदेश में 15 मार्च से और पंजाब तथा हरियाणा में 1 अप्रैल से शुरू होगी।",
      "ਕੇਂਦਰ ਸਰਕਾਰ ਨੇ ਫ਼ੈਸਲਾ ਕੀਤਾ ਹੈ ਕਿ ਆਉਣ ਵਾਲੇ ਸੀਜ਼ਨ ਲਈ ਕਣਕ ਦਾ ਘੱਟੋ-ਘੱਟ ਸਮਰਥਨ ਮੁੱਲ 2,400 ਰੁਪਏ ਪ੍ਰਤੀ ਕੁਇੰਟਲ ਹੋਵੇਗਾ, ਜੋ ਪਿਛਲੇ ਸੀਜ਼ਨ ਨਾਲੋਂ 150 ਰੁਪਏ ਵੱਧ ਹੈ। ਖ਼ਰੀਦ ਮੱਧ ਪ੍ਰਦੇਸ਼ ਵਿੱਚ 15 ਮਾਰਚ ਤੋਂ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣੇ ਵਿੱਚ 1 ਅਪ੍ਰੈਲ ਤੋਂ ਸ਼ੁਰੂ ਹੋਵੇਗੀ।",
    ),
    conclusions: [
      {
        text: t(
          "The minimum support price of wheat last season was 2,250 rupees per quintal.",
          "पिछले सत्र में गेहूँ का न्यूनतम समर्थन मूल्य 2,250 रुपये प्रति क्विंटल था।",
          "ਪਿਛਲੇ ਸੀਜ਼ਨ ਵਿੱਚ ਕਣਕ ਦਾ ਘੱਟੋ-ਘੱਟ ਸਮਰਥਨ ਮੁੱਲ 2,250 ਰੁਪਏ ਪ੍ਰਤੀ ਕੁਇੰਟਲ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The new price of 2,400 rupees is 150 rupees more than last season's, so last season's price was 2,400 minus 150, that is 2,250 rupees.",
          "नया मूल्य 2,400 रुपये पिछले सत्र से 150 रुपये अधिक है, इसलिए पिछला मूल्य 2,400 में से 150 घटाकर 2,250 रुपये था।",
          "ਨਵਾਂ ਮੁੱਲ 2,400 ਰੁਪਏ ਪਿਛਲੇ ਸੀਜ਼ਨ ਨਾਲੋਂ 150 ਰੁਪਏ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਪਿਛਲਾ ਮੁੱਲ 2,400 ਵਿੱਚੋਂ 150 ਘਟਾ ਕੇ 2,250 ਰੁਪਏ ਸੀ।",
        ),
      },
      {
        text: t(
          "Wheat procurement will begin earlier in Madhya Pradesh than in Haryana.",
          "गेहूँ की खरीद हरियाणा की तुलना में मध्य प्रदेश में पहले शुरू होगी।",
          "ਕਣਕ ਦੀ ਖ਼ਰੀਦ ਹਰਿਆਣੇ ਨਾਲੋਂ ਮੱਧ ਪ੍ਰਦੇਸ਼ ਵਿੱਚ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਹੋਵੇਗੀ।",
        ),
        follows: true,
        why: t(
          "Procurement starts on 15 March in Madhya Pradesh and on 1 April in Haryana, and 15 March comes first.",
          "मध्य प्रदेश में खरीद 15 मार्च से और हरियाणा में 1 अप्रैल से शुरू होगी, और 15 मार्च पहले आता है।",
          "ਮੱਧ ਪ੍ਰਦੇਸ਼ ਵਿੱਚ ਖ਼ਰੀਦ 15 ਮਾਰਚ ਤੋਂ ਅਤੇ ਹਰਿਆਣੇ ਵਿੱਚ 1 ਅਪ੍ਰੈਲ ਤੋਂ ਸ਼ੁਰੂ ਹੋਵੇਗੀ, ਅਤੇ 15 ਮਾਰਚ ਪਹਿਲਾਂ ਆਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Procurement in Punjab will begin exactly 15 days after it begins in Madhya Pradesh.",
          "पंजाब में खरीद मध्य प्रदेश से ठीक 15 दिन बाद शुरू होगी।",
          "ਪੰਜਾਬ ਵਿੱਚ ਖ਼ਰੀਦ ਮੱਧ ਪ੍ਰਦੇਸ਼ ਨਾਲੋਂ ਠੀਕ 15 ਦਿਨ ਬਾਅਦ ਸ਼ੁਰੂ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "March has 31 days, so from 15 March to 1 April is 17 days, not 15.",
          "मार्च में 31 दिन होते हैं, इसलिए 15 मार्च से 1 अप्रैल तक 17 दिन होते हैं, 15 नहीं।",
          "ਮਾਰਚ ਵਿੱਚ 31 ਦਿਨ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ 15 ਮਾਰਚ ਤੋਂ 1 ਅਪ੍ਰੈਲ ਤੱਕ 17 ਦਿਨ ਬਣਦੇ ਹਨ, 15 ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Every wheat farmer in Punjab will get 2,400 rupees per quintal for all the wheat sold this season.",
          "पंजाब के हर गेहूँ किसान को इस सत्र में बेचे गए पूरे गेहूँ पर 2,400 रुपये प्रति क्विंटल मिलेंगे।",
          "ਪੰਜਾਬ ਵਿੱਚ ਕਣਕ ਉਗਾਉਣ ਵਾਲੇ ਹਰ ਕਿਸਾਨ ਨੂੰ ਇਸ ਸੀਜ਼ਨ ਵਿੱਚ ਵੇਚੀ ਗਈ ਸਾਰੀ ਕਣਕ ਲਈ 2,400 ਰੁਪਏ ਪ੍ਰਤੀ ਕੁਇੰਟਲ ਮਿਲਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The statement fixes the support price, but it does not say that every farmer will sell all the wheat at that price.",
          "कथन केवल समर्थन मूल्य तय करता है; यह नहीं कहता कि हर किसान सारा गेहूँ इसी मूल्य पर बेच पाएगा।",
          "ਕਥਨ ਸਿਰਫ਼ ਸਮਰਥਨ ਮੁੱਲ ਤੈਅ ਕਰਦਾ ਹੈ; ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਹਰ ਕਿਸਾਨ ਸਾਰੀ ਕਣਕ ਇਸੇ ਮੁੱਲ ਉੱਤੇ ਵੇਚ ਸਕੇਗਾ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL007-FREE-BUS-TRAVEL",
    ql: "STC-QL-007",
    difficulty: "HARD",
    statement: t(
      "The Punjab Transport Department has announced that women, and students below 18 years of age, can travel free in government buses within the state, but only on showing a valid identity card. The facility will not apply to private buses or to air-conditioned government buses.",
      "पंजाब परिवहन विभाग ने घोषणा की है कि महिलाएँ और 18 वर्ष से कम आयु के विद्यार्थी राज्य के भीतर सरकारी बसों में मुफ़्त यात्रा कर सकते हैं, पर केवल वैध पहचान पत्र दिखाने पर। यह सुविधा निजी बसों और वातानुकूलित सरकारी बसों पर लागू नहीं होगी।",
      "ਪੰਜਾਬ ਟਰਾਂਸਪੋਰਟ ਵਿਭਾਗ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਔਰਤਾਂ ਅਤੇ 18 ਸਾਲ ਤੋਂ ਘੱਟ ਉਮਰ ਦੇ ਵਿਦਿਆਰਥੀ ਰਾਜ ਦੇ ਅੰਦਰ ਸਰਕਾਰੀ ਬੱਸਾਂ ਵਿੱਚ ਮੁਫ਼ਤ ਸਫ਼ਰ ਕਰ ਸਕਦੇ ਹਨ, ਪਰ ਸਿਰਫ਼ ਜਾਇਜ਼ ਪਛਾਣ ਪੱਤਰ ਵਿਖਾਉਣ ਤੇ। ਇਹ ਸਹੂਲਤ ਨਿੱਜੀ ਬੱਸਾਂ ਅਤੇ ਏਸੀ ਸਰਕਾਰੀ ਬੱਸਾਂ ਉੱਤੇ ਲਾਗੂ ਨਹੀਂ ਹੋਵੇਗੀ।",
    ),
    conclusions: [
      {
        text: t(
          "On showing a valid identity card, a woman can travel free in a non-air-conditioned government bus from Patiala to Amritsar.",
          "वैध पहचान पत्र दिखाने पर कोई महिला पटियाला से अमृतसर तक गैर-वातानुकूलित सरकारी बस में मुफ़्त यात्रा कर सकती है।",
          "ਜਾਇਜ਼ ਪਛਾਣ ਪੱਤਰ ਵਿਖਾਉਣ ਤੇ ਕੋਈ ਔਰਤ ਪਟਿਆਲਾ ਤੋਂ ਅੰਮ੍ਰਿਤਸਰ ਤੱਕ ਗ਼ੈਰ-ਏਸੀ ਸਰਕਾਰੀ ਬੱਸ ਵਿੱਚ ਮੁਫ਼ਤ ਸਫ਼ਰ ਕਰ ਸਕਦੀ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Patiala to Amritsar is travel within Punjab, the bus is a government bus without air-conditioning, and the card is shown, so every condition is met.",
          "पटियाला से अमृतसर की यात्रा राज्य के भीतर है, बस सरकारी और गैर-वातानुकूलित है, और पहचान पत्र दिखाया गया है, इसलिए सारी शर्तें पूरी होती हैं।",
          "ਪਟਿਆਲਾ ਤੋਂ ਅੰਮ੍ਰਿਤਸਰ ਦਾ ਸਫ਼ਰ ਰਾਜ ਦੇ ਅੰਦਰ ਹੈ, ਬੱਸ ਸਰਕਾਰੀ ਅਤੇ ਗ਼ੈਰ-ਏਸੀ ਹੈ, ਅਤੇ ਪਛਾਣ ਪੱਤਰ ਵਿਖਾਇਆ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "A woman who does not show a valid identity card cannot get free travel under this facility.",
          "वैध पहचान पत्र न दिखाने वाली महिला को इस सुविधा के तहत मुफ़्त यात्रा नहीं मिल सकती।",
          "ਜਾਇਜ਼ ਪਛਾਣ ਪੱਤਰ ਨਾ ਵਿਖਾਉਣ ਵਾਲੀ ਔਰਤ ਨੂੰ ਇਸ ਸਹੂਲਤ ਅਧੀਨ ਮੁਫ਼ਤ ਸਫ਼ਰ ਨਹੀਂ ਮਿਲ ਸਕਦਾ।",
        ),
        follows: true,
        why: t(
          "Free travel is allowed 'only on showing a valid identity card', so without showing it the facility is not available.",
          "मुफ़्त यात्रा 'केवल वैध पहचान पत्र दिखाने पर' है, इसलिए पहचान पत्र दिखाए बिना यह सुविधा नहीं मिलेगी।",
          "ਮੁਫ਼ਤ ਸਫ਼ਰ 'ਸਿਰਫ਼ ਜਾਇਜ਼ ਪਛਾਣ ਪੱਤਰ ਵਿਖਾਉਣ ਤੇ' ਹੈ, ਇਸ ਲਈ ਪਛਾਣ ਪੱਤਰ ਵਿਖਾਏ ਬਿਨਾਂ ਇਹ ਸਹੂਲਤ ਨਹੀਂ ਮਿਲੇਗੀ।",
        ),
      },
      {
        text: t(
          "A 16-year-old student showing a valid identity card can travel free in an air-conditioned government bus.",
          "वैध पहचान पत्र दिखाने वाला 16 वर्ष का विद्यार्थी वातानुकूलित सरकारी बस में मुफ़्त यात्रा कर सकता है।",
          "ਜਾਇਜ਼ ਪਛਾਣ ਪੱਤਰ ਵਿਖਾਉਣ ਵਾਲਾ 16 ਸਾਲ ਦਾ ਵਿਦਿਆਰਥੀ ਏਸੀ ਸਰਕਾਰੀ ਬੱਸ ਵਿੱਚ ਮੁਫ਼ਤ ਸਫ਼ਰ ਕਰ ਸਕਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The student qualifies by age, but the facility 'will not apply' to air-conditioned government buses.",
          "विद्यार्थी आयु के हिसाब से पात्र है, पर यह सुविधा वातानुकूलित सरकारी बसों पर 'लागू नहीं होगी'।",
          "ਵਿਦਿਆਰਥੀ ਉਮਰ ਪੱਖੋਂ ਯੋਗ ਹੈ, ਪਰ ਇਹ ਸਹੂਲਤ ਏਸੀ ਸਰਕਾਰੀ ਬੱਸਾਂ ਉੱਤੇ 'ਲਾਗੂ ਨਹੀਂ ਹੋਵੇਗੀ'।",
        ),
      },
      {
        text: t(
          "Senior citizens can also travel free in government buses within Punjab.",
          "वरिष्ठ नागरिक भी पंजाब के भीतर सरकारी बसों में मुफ़्त यात्रा कर सकते हैं।",
          "ਬਜ਼ੁਰਗ ਨਾਗਰਿਕ ਵੀ ਪੰਜਾਬ ਦੇ ਅੰਦਰ ਸਰਕਾਰੀ ਬੱਸਾਂ ਵਿੱਚ ਮੁਫ਼ਤ ਸਫ਼ਰ ਕਰ ਸਕਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The announcement names only women and students below 18; senior citizens are not mentioned.",
          "घोषणा में केवल महिलाओं और 18 वर्ष से कम आयु के विद्यार्थियों का नाम है; वरिष्ठ नागरिकों का उल्लेख नहीं है।",
          "ਐਲਾਨ ਵਿੱਚ ਸਿਰਫ਼ ਔਰਤਾਂ ਅਤੇ 18 ਸਾਲ ਤੋਂ ਘੱਟ ਉਮਰ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਜ਼ਿਕਰ ਹੈ; ਬਜ਼ੁਰਗ ਨਾਗਰਿਕਾਂ ਦਾ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* STC-QL-008 either-or outcomes (every item has eitherPair)          */
  /* ------------------------------------------------------------------ */
  {
    id: "STC2-QL008-RECHECK-MARKS",
    ql: "STC-QL-008",
    difficulty: "EASY",
    statement: t(
      "Simran, a Class 12 student, has applied for re-evaluation of the Chemistry paper. The Punjab School Education Board has announced that on re-evaluation, marks are either raised or left unchanged, but never lowered.",
      "कक्षा 12 के विद्यार्थी सिमरन ने रसायन विज्ञान के प्रश्नपत्र के पुनर्मूल्यांकन के लिए आवेदन किया है। पंजाब स्कूल शिक्षा बोर्ड ने घोषणा की है कि पुनर्मूल्यांकन में अंक या तो बढ़ाए जाते हैं या पहले जितने ही रहते हैं, पर कभी घटाए नहीं जाते।",
      "ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੇ ਵਿਦਿਆਰਥੀ ਸਿਮਰਨ ਨੇ ਰਸਾਇਣ ਵਿਗਿਆਨ ਦੇ ਪਰਚੇ ਦੇ ਮੁੜ-ਮੁਲਾਂਕਣ ਲਈ ਅਰਜ਼ੀ ਦਿੱਤੀ ਹੈ। ਪੰਜਾਬ ਸਕੂਲ ਸਿੱਖਿਆ ਬੋਰਡ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਮੁੜ-ਮੁਲਾਂਕਣ ਵਿੱਚ ਅੰਕ ਜਾਂ ਤਾਂ ਵਧਾਏ ਜਾਂਦੇ ਹਨ ਜਾਂ ਪਹਿਲਾਂ ਜਿੰਨੇ ਹੀ ਰਹਿੰਦੇ ਹਨ, ਪਰ ਕਦੇ ਘਟਾਏ ਨਹੀਂ ਜਾਂਦੇ।",
    ),
    eitherPair: [0, 1],
    conclusions: [
      {
        text: t(
          "Simran's Chemistry marks will go up after re-evaluation.",
          "पुनर्मूल्यांकन के बाद सिमरन के रसायन विज्ञान के अंक बढ़ जाएँगे।",
          "ਮੁੜ-ਮੁਲਾਂਕਣ ਤੋਂ ਬਾਅਦ ਸਿਮਰਨ ਦੇ ਰਸਾਇਣ ਵਿਗਿਆਨ ਦੇ ਅੰਕ ਵਧ ਜਾਣਗੇ।",
        ),
        follows: false,
        why: t(
          "Marks are either raised or left unchanged, and the statement does not say which will happen in Simran's case.",
          "अंक या तो बढ़ते हैं या पहले जितने रहते हैं, और कथन यह नहीं बताता कि सिमरन के मामले में इनमें से क्या होगा।",
          "ਅੰਕ ਜਾਂ ਤਾਂ ਵਧਦੇ ਹਨ ਜਾਂ ਪਹਿਲਾਂ ਜਿੰਨੇ ਰਹਿੰਦੇ ਹਨ, ਅਤੇ ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਸਿਮਰਨ ਦੇ ਮਾਮਲੇ ਵਿੱਚ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੀ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Simran's Chemistry marks will stay the same after re-evaluation.",
          "पुनर्मूल्यांकन के बाद सिमरन के रसायन विज्ञान के अंक पहले जितने ही रहेंगे।",
          "ਮੁੜ-ਮੁਲਾਂਕਣ ਤੋਂ ਬਾਅਦ ਸਿਮਰਨ ਦੇ ਰਸਾਇਣ ਵਿਗਿਆਨ ਦੇ ਅੰਕ ਪਹਿਲਾਂ ਜਿੰਨੇ ਹੀ ਰਹਿਣਗੇ।",
        ),
        follows: false,
        why: t(
          "This is only one of the two possible outcomes; if the marks do not stay the same, they will be raised.",
          "यह दो संभावित परिणामों में से केवल एक है; अंक पहले जितने न रहे तो बढ़ेंगे।",
          "ਇਹ ਦੋ ਸੰਭਾਵੀ ਨਤੀਜਿਆਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਹੈ; ਅੰਕ ਪਹਿਲਾਂ ਜਿੰਨੇ ਨਾ ਰਹੇ ਤਾਂ ਵਧਣਗੇ।",
        ),
      },
      {
        text: t(
          "Simran's Chemistry marks will not be lowered after re-evaluation.",
          "पुनर्मूल्यांकन के बाद सिमरन के रसायन विज्ञान के अंक घटाए नहीं जाएँगे।",
          "ਮੁੜ-ਮੁਲਾਂਕਣ ਤੋਂ ਬਾਅਦ ਸਿਮਰਨ ਦੇ ਰਸਾਇਣ ਵਿਗਿਆਨ ਦੇ ਅੰਕ ਘਟਾਏ ਨਹੀਂ ਜਾਣਗੇ।",
        ),
        follows: true,
        why: t(
          "The board says marks are 'never lowered' on re-evaluation, and this applies to Simran's paper too.",
          "बोर्ड के अनुसार पुनर्मूल्यांकन में अंक 'कभी घटाए नहीं जाते', और यह सिमरन के प्रश्नपत्र पर भी लागू है।",
          "ਬੋਰਡ ਅਨੁਸਾਰ ਮੁੜ-ਮੁਲਾਂਕਣ ਵਿੱਚ ਅੰਕ 'ਕਦੇ ਘਟਾਏ ਨਹੀਂ ਜਾਂਦੇ', ਅਤੇ ਇਹ ਸਿਮਰਨ ਦੇ ਪਰਚੇ ਉੱਤੇ ਵੀ ਲਾਗੂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Simran has failed the Chemistry paper.",
          "सिमरन रसायन विज्ञान के प्रश्नपत्र में अनुत्तीर्ण है।",
          "ਸਿਮਰਨ ਰਸਾਇਣ ਵਿਗਿਆਨ ਦੇ ਪਰਚੇ ਵਿੱਚੋਂ ਫ਼ੇਲ੍ਹ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Applying for re-evaluation does not show that the student failed; the statement gives no marks at all.",
          "पुनर्मूल्यांकन के लिए आवेदन करने से यह पता नहीं चलता कि विद्यार्थी अनुत्तीर्ण है; कथन में अंक दिए ही नहीं गए।",
          "ਮੁੜ-ਮੁਲਾਂਕਣ ਲਈ ਅਰਜ਼ੀ ਦੇਣ ਤੋਂ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਵਿਦਿਆਰਥੀ ਫ਼ੇਲ੍ਹ ਹੈ; ਕਥਨ ਵਿੱਚ ਅੰਕ ਦਿੱਤੇ ਹੀ ਨਹੀਂ ਗਏ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL008-KABADDI-FINAL",
    ql: "STC-QL-008",
    difficulty: "EASY",
    statement: t(
      "Khalsa College and Government College will play the final of the inter-college kabaddi tournament at Sangrur on Sunday. Under the tournament rules, no match can end in a draw.",
      "रविवार को संगरूर में अंतर-महाविद्यालय कबड्डी प्रतियोगिता का अंतिम मुकाबला खालसा कॉलेज और सरकारी कॉलेज के बीच खेला जाएगा। प्रतियोगिता के नियमों के अनुसार कोई भी मुकाबला बराबरी पर समाप्त नहीं हो सकता।",
      "ਐਤਵਾਰ ਨੂੰ ਸੰਗਰੂਰ ਵਿੱਚ ਅੰਤਰ-ਕਾਲਜ ਕਬੱਡੀ ਟੂਰਨਾਮੈਂਟ ਦਾ ਫ਼ਾਈਨਲ ਮੁਕਾਬਲਾ ਖ਼ਾਲਸਾ ਕਾਲਜ ਅਤੇ ਸਰਕਾਰੀ ਕਾਲਜ ਵਿਚਕਾਰ ਖੇਡਿਆ ਜਾਵੇਗਾ। ਟੂਰਨਾਮੈਂਟ ਦੇ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਕੋਈ ਵੀ ਮੁਕਾਬਲਾ ਬਰਾਬਰੀ ਉੱਤੇ ਖ਼ਤਮ ਨਹੀਂ ਹੋ ਸਕਦਾ।",
    ),
    eitherPair: [0, 1],
    conclusions: [
      {
        text: t(
          "Khalsa College will win the kabaddi final.",
          "कबड्डी का अंतिम मुकाबला खालसा कॉलेज जीतेगा।",
          "ਕਬੱਡੀ ਦਾ ਫ਼ਾਈਨਲ ਮੁਕਾਬਲਾ ਖ਼ਾਲਸਾ ਕਾਲਜ ਜਿੱਤੇਗਾ।",
        ),
        follows: false,
        why: t(
          "One of the two colleges must win because a draw is not allowed, but the statement does not say which one.",
          "बराबरी की अनुमति नहीं है, इसलिए दोनों में से एक कॉलेज जीतेगा, पर कथन यह नहीं बताता कि कौन-सा।",
          "ਬਰਾਬਰੀ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਦੋਵਾਂ ਵਿੱਚੋਂ ਇੱਕ ਕਾਲਜ ਜਿੱਤੇਗਾ, ਪਰ ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਕਿਹੜਾ।",
        ),
      },
      {
        text: t(
          "Government College will win the kabaddi final.",
          "कबड्डी का अंतिम मुकाबला सरकारी कॉलेज जीतेगा।",
          "ਕਬੱਡੀ ਦਾ ਫ਼ਾਈਨਲ ਮੁਕਾਬਲਾ ਸਰਕਾਰੀ ਕਾਲਜ ਜਿੱਤੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The statement gives no hint about which team is stronger; if Government College does not win, Khalsa College will.",
          "कथन में यह कोई संकेत नहीं है कि कौन-सी टीम मज़बूत है; सरकारी कॉलेज न जीता तो खालसा कॉलेज जीतेगा।",
          "ਕਥਨ ਵਿੱਚ ਇਹ ਕੋਈ ਇਸ਼ਾਰਾ ਨਹੀਂ ਕਿ ਕਿਹੜੀ ਟੀਮ ਤਕੜੀ ਹੈ; ਸਰਕਾਰੀ ਕਾਲਜ ਨਾ ਜਿੱਤਿਆ ਤਾਂ ਖ਼ਾਲਸਾ ਕਾਲਜ ਜਿੱਤੇਗਾ।",
        ),
      },
      {
        text: t(
          "The kabaddi final at Sangrur will not end in a draw.",
          "संगरूर में होने वाला कबड्डी का अंतिम मुकाबला बराबरी पर समाप्त नहीं होगा।",
          "ਸੰਗਰੂਰ ਵਿੱਚ ਹੋਣ ਵਾਲਾ ਕਬੱਡੀ ਦਾ ਫ਼ਾਈਨਲ ਮੁਕਾਬਲਾ ਬਰਾਬਰੀ ਉੱਤੇ ਖ਼ਤਮ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The rules say no match 'can end in a draw', and the final is a match of this tournament.",
          "नियमों के अनुसार कोई भी मुकाबला 'बराबरी पर समाप्त नहीं हो सकता', और अंतिम मुकाबला भी इसी प्रतियोगिता का है।",
          "ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਕੋਈ ਵੀ ਮੁਕਾਬਲਾ 'ਬਰਾਬਰੀ ਉੱਤੇ ਖ਼ਤਮ ਨਹੀਂ ਹੋ ਸਕਦਾ', ਅਤੇ ਫ਼ਾਈਨਲ ਵੀ ਇਸੇ ਟੂਰਨਾਮੈਂਟ ਦਾ ਮੁਕਾਬਲਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Khalsa College won this tournament last year.",
          "पिछले वर्ष यह प्रतियोगिता खालसा कॉलेज ने जीती थी।",
          "ਪਿਛਲੇ ਸਾਲ ਇਹ ਟੂਰਨਾਮੈਂਟ ਖ਼ਾਲਸਾ ਕਾਲਜ ਨੇ ਜਿੱਤਿਆ ਸੀ।",
        ),
        follows: false,
        why: t(
          "The statement is about this year's final only; it says nothing about last year's winner.",
          "कथन केवल इस वर्ष के अंतिम मुकाबले के बारे में है; पिछले वर्ष के विजेता के बारे में कुछ नहीं कहता।",
          "ਕਥਨ ਸਿਰਫ਼ ਇਸ ਸਾਲ ਦੇ ਫ਼ਾਈਨਲ ਬਾਰੇ ਹੈ; ਪਿਛਲੇ ਸਾਲ ਦੇ ਜੇਤੂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL008-TRACTOR-LOAN",
    ql: "STC-QL-008",
    difficulty: "MEDIUM",
    statement: t(
      "Harjit Singh's application for a tractor loan of 6 lakh rupees at a cooperative bank in Kapurthala will be decided next week. This bank either sanctions the full amount asked for or rejects the application; it never sanctions only a part of it.",
      "कपूरथला के एक सहकारी बैंक में 6 लाख रुपये के ट्रैक्टर ऋण के लिए हरजीत सिंह के आवेदन पर अगले सप्ताह निर्णय होगा। यह बैंक या तो माँगी गई पूरी राशि स्वीकृत करता है या आवेदन अस्वीकार कर देता है; वह कभी उसका केवल एक हिस्सा स्वीकृत नहीं करता।",
      "ਕਪੂਰਥਲਾ ਦੇ ਇੱਕ ਸਹਿਕਾਰੀ ਬੈਂਕ ਵਿੱਚ 6 ਲੱਖ ਰੁਪਏ ਦੇ ਟਰੈਕਟਰ ਕਰਜ਼ੇ ਲਈ ਹਰਜੀਤ ਸਿੰਘ ਦੀ ਅਰਜ਼ੀ ਉੱਤੇ ਅਗਲੇ ਹਫ਼ਤੇ ਫ਼ੈਸਲਾ ਹੋਵੇਗਾ। ਇਹ ਬੈਂਕ ਜਾਂ ਤਾਂ ਮੰਗੀ ਗਈ ਪੂਰੀ ਰਕਮ ਮਨਜ਼ੂਰ ਕਰਦਾ ਹੈ ਜਾਂ ਅਰਜ਼ੀ ਰੱਦ ਕਰ ਦਿੰਦਾ ਹੈ; ਉਹ ਕਦੇ ਵੀ ਉਸ ਦਾ ਸਿਰਫ਼ ਕੁਝ ਹਿੱਸਾ ਮਨਜ਼ੂਰ ਨਹੀਂ ਕਰਦਾ।",
    ),
    eitherPair: [0, 1],
    conclusions: [
      {
        text: t(
          "The bank will sanction the full loan of 6 lakh rupees to Harjit Singh.",
          "बैंक हरजीत सिंह को 6 लाख रुपये का पूरा ऋण स्वीकृत करेगा।",
          "ਬੈਂਕ ਹਰਜੀਤ ਸਿੰਘ ਨੂੰ 6 ਲੱਖ ਰੁਪਏ ਦਾ ਪੂਰਾ ਕਰਜ਼ਾ ਮਨਜ਼ੂਰ ਕਰੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The application will be either sanctioned in full or rejected, and the statement does not tell us which.",
          "आवेदन या तो पूरा स्वीकृत होगा या अस्वीकार होगा, और कथन यह नहीं बताता कि इनमें से क्या होगा।",
          "ਅਰਜ਼ੀ ਜਾਂ ਤਾਂ ਪੂਰੀ ਮਨਜ਼ੂਰ ਹੋਵੇਗੀ ਜਾਂ ਰੱਦ ਹੋਵੇਗੀ, ਅਤੇ ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੀ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The bank will reject Harjit Singh's loan application.",
          "बैंक हरजीत सिंह का ऋण आवेदन अस्वीकार कर देगा।",
          "ਬੈਂਕ ਹਰਜੀਤ ਸਿੰਘ ਦੀ ਕਰਜ਼ੇ ਦੀ ਅਰਜ਼ੀ ਰੱਦ ਕਰ ਦੇਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Rejection is only one of the two possible decisions; if the application is not rejected, the full amount will be sanctioned.",
          "अस्वीकार होना दो संभावित निर्णयों में से केवल एक है; आवेदन अस्वीकार न हुआ तो पूरी राशि स्वीकृत होगी।",
          "ਰੱਦ ਹੋਣਾ ਦੋ ਸੰਭਾਵੀ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਹੈ; ਅਰਜ਼ੀ ਰੱਦ ਨਾ ਹੋਈ ਤਾਂ ਪੂਰੀ ਰਕਮ ਮਨਜ਼ੂਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "On this application, Harjit Singh will not be sanctioned a loan of only 3 lakh rupees.",
          "इस आवेदन पर हरजीत सिंह को केवल 3 लाख रुपये का ऋण स्वीकृत नहीं होगा।",
          "ਇਸ ਅਰਜ਼ੀ ਉੱਤੇ ਹਰਜੀਤ ਸਿੰਘ ਨੂੰ ਸਿਰਫ਼ 3 ਲੱਖ ਰੁਪਏ ਦਾ ਕਰਜ਼ਾ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The bank never sanctions only a part of the amount, so half of it, 3 lakh rupees, cannot be sanctioned.",
          "बैंक कभी राशि का केवल एक हिस्सा स्वीकृत नहीं करता, इसलिए उसका आधा, यानी 3 लाख रुपये, स्वीकृत नहीं हो सकता।",
          "ਬੈਂਕ ਕਦੇ ਵੀ ਰਕਮ ਦਾ ਸਿਰਫ਼ ਕੁਝ ਹਿੱਸਾ ਮਨਜ਼ੂਰ ਨਹੀਂ ਕਰਦਾ, ਇਸ ਲਈ ਉਸ ਦਾ ਅੱਧਾ, ਭਾਵ 3 ਲੱਖ ਰੁਪਏ, ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੋ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "The bank has already taken its decision on Harjit Singh's application.",
          "बैंक हरजीत सिंह के आवेदन पर अपना निर्णय ले चुका है।",
          "ਬੈਂਕ ਹਰਜੀਤ ਸਿੰਘ ਦੀ ਅਰਜ਼ੀ ਉੱਤੇ ਆਪਣਾ ਫ਼ੈਸਲਾ ਲੈ ਚੁੱਕਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The application 'will be decided next week', so the decision has not been taken yet.",
          "आवेदन पर 'अगले सप्ताह निर्णय होगा', इसलिए निर्णय अभी लिया नहीं गया है।",
          "ਅਰਜ਼ੀ ਉੱਤੇ 'ਅਗਲੇ ਹਫ਼ਤੇ ਫ਼ੈਸਲਾ ਹੋਵੇਗਾ', ਇਸ ਲਈ ਫ਼ੈਸਲਾ ਅਜੇ ਲਿਆ ਨਹੀਂ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL008-TYPING-TEST",
    ql: "STC-QL-008",
    difficulty: "MEDIUM",
    statement: t(
      "Meena took the typing test held by the Staff Selection Commission last week. The Commission has announced that the result of every candidate in this test will be shown only as 'qualified' or 'not qualified', without any marks.",
      "मीना ने पिछले सप्ताह कर्मचारी चयन आयोग की टंकण परीक्षा दी है। आयोग ने घोषणा की है कि इस परीक्षा में हर उम्मीदवार का परिणाम बिना किसी अंक के केवल 'योग्य' या 'अयोग्य' के रूप में दिखाया जाएगा।",
      "ਮੀਨਾ ਨੇ ਪਿਛਲੇ ਹਫ਼ਤੇ ਕਰਮਚਾਰੀ ਚੋਣ ਕਮਿਸ਼ਨ ਦੀ ਟਾਈਪਿੰਗ ਪ੍ਰੀਖਿਆ ਦਿੱਤੀ ਹੈ। ਕਮਿਸ਼ਨ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਇਸ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਹਰ ਉਮੀਦਵਾਰ ਦਾ ਨਤੀਜਾ ਬਿਨਾਂ ਕਿਸੇ ਅੰਕ ਦੇ ਸਿਰਫ਼ 'ਯੋਗ' ਜਾਂ 'ਅਯੋਗ' ਵਜੋਂ ਵਿਖਾਇਆ ਜਾਵੇਗਾ।",
    ),
    eitherPair: [0, 1],
    conclusions: [
      {
        text: t(
          "Meena will be declared 'qualified' in the typing test.",
          "टंकण परीक्षा में मीना को 'योग्य' घोषित किया जाएगा।",
          "ਟਾਈਪਿੰਗ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਮੀਨਾ ਨੂੰ 'ਯੋਗ' ਐਲਾਨਿਆ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Every result is either 'qualified' or 'not qualified', but the statement gives no clue about how Meena did.",
          "हर परिणाम या तो 'योग्य' होगा या 'अयोग्य', पर कथन से यह पता नहीं चलता कि मीना की परीक्षा कैसी रही।",
          "ਹਰ ਨਤੀਜਾ ਜਾਂ ਤਾਂ 'ਯੋਗ' ਹੋਵੇਗਾ ਜਾਂ 'ਅਯੋਗ', ਪਰ ਕਥਨ ਤੋਂ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਮੀਨਾ ਦੀ ਪ੍ਰੀਖਿਆ ਕਿਹੋ ਜਿਹੀ ਰਹੀ।",
        ),
      },
      {
        text: t(
          "Meena will be declared 'not qualified' in the typing test.",
          "टंकण परीक्षा में मीना को 'अयोग्य' घोषित किया जाएगा।",
          "ਟਾਈਪਿੰਗ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਮੀਨਾ ਨੂੰ 'ਅਯੋਗ' ਐਲਾਨਿਆ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "This is only one of the two possible results; if Meena is not declared 'not qualified', the result will be 'qualified'.",
          "यह दो संभावित परिणामों में से केवल एक है; यदि मीना को 'अयोग्य' घोषित नहीं किया गया तो परिणाम 'योग्य' होगा।",
          "ਇਹ ਦੋ ਸੰਭਾਵੀ ਨਤੀਜਿਆਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਹੈ; ਜੇ ਮੀਨਾ ਨੂੰ 'ਅਯੋਗ' ਨਾ ਐਲਾਨਿਆ ਗਿਆ ਤਾਂ ਨਤੀਜਾ 'ਯੋਗ' ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Meena's result in the typing test will not show any marks.",
          "टंकण परीक्षा में मीना के परिणाम में कोई अंक नहीं दिखाए जाएँगे।",
          "ਟਾਈਪਿੰਗ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਮੀਨਾ ਦੇ ਨਤੀਜੇ ਵਿੱਚ ਕੋਈ ਅੰਕ ਨਹੀਂ ਵਿਖਾਏ ਜਾਣਗੇ।",
        ),
        follows: true,
        why: t(
          "The Commission says every result will be shown 'without any marks', and Meena is one of the candidates.",
          "आयोग के अनुसार हर परिणाम 'बिना किसी अंक के' दिखाया जाएगा, और मीना भी एक उम्मीदवार है।",
          "ਕਮਿਸ਼ਨ ਅਨੁਸਾਰ ਹਰ ਨਤੀਜਾ 'ਬਿਨਾਂ ਕਿਸੇ ਅੰਕ ਦੇ' ਵਿਖਾਇਆ ਜਾਵੇਗਾ, ਅਤੇ ਮੀਨਾ ਵੀ ਇੱਕ ਉਮੀਦਵਾਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "Meena typed faster than most other candidates in the test.",
          "मीना ने परीक्षा में अधिकतर दूसरे उम्मीदवारों से तेज़ टंकण किया।",
          "ਮੀਨਾ ਨੇ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬਹੁਤੇ ਹੋਰ ਉਮੀਦਵਾਰਾਂ ਨਾਲੋਂ ਤੇਜ਼ ਟਾਈਪ ਕੀਤਾ।",
        ),
        follows: false,
        why: t(
          "The statement gives no information about anyone's typing speed.",
          "कथन में किसी की टंकण गति के बारे में कोई जानकारी नहीं है।",
          "ਕਥਨ ਵਿੱਚ ਕਿਸੇ ਦੀ ਟਾਈਪਿੰਗ ਦੀ ਰਫ਼ਤਾਰ ਬਾਰੇ ਕੋਈ ਜਾਣਕਾਰੀ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL008-PADDY-SOWING",
    ql: "STC-QL-008",
    difficulty: "MEDIUM",
    statement: t(
      "The Punjab Agriculture Department has announced that paddy transplanting in the state this year will begin either on 1 June or on 15 June. The final date will be announced next week after a review of the water situation.",
      "पंजाब कृषि विभाग ने घोषणा की है कि इस वर्ष राज्य में धान की रोपाई या तो 1 जून से शुरू होगी या 15 जून से। अंतिम तिथि पानी की स्थिति की समीक्षा के बाद अगले सप्ताह घोषित की जाएगी।",
      "ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਵਿਭਾਗ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਇਸ ਸਾਲ ਰਾਜ ਵਿੱਚ ਝੋਨੇ ਦੀ ਲੁਆਈ ਜਾਂ ਤਾਂ 1 ਜੂਨ ਤੋਂ ਸ਼ੁਰੂ ਹੋਵੇਗੀ ਜਾਂ 15 ਜੂਨ ਤੋਂ। ਆਖ਼ਰੀ ਤਰੀਕ ਪਾਣੀ ਦੀ ਸਥਿਤੀ ਦੀ ਸਮੀਖਿਆ ਤੋਂ ਬਾਅਦ ਅਗਲੇ ਹਫ਼ਤੇ ਐਲਾਨੀ ਜਾਵੇਗੀ।",
    ),
    eitherPair: [0, 1],
    conclusions: [
      {
        text: t(
          "Paddy transplanting in Punjab will begin on 1 June this year.",
          "इस वर्ष पंजाब में धान की रोपाई 1 जून से शुरू होगी।",
          "ਇਸ ਸਾਲ ਪੰਜਾਬ ਵਿੱਚ ਝੋਨੇ ਦੀ ਲੁਆਈ 1 ਜੂਨ ਤੋਂ ਸ਼ੁਰੂ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The department has named two possible dates and will choose one next week, so 1 June is not certain; if it is not 1 June, it will be 15 June.",
          "विभाग ने दो संभावित तिथियाँ बताई हैं और अगले सप्ताह एक चुनेगा, इसलिए 1 जून निश्चित नहीं है; 1 जून न हुई तो 15 जून होगी।",
          "ਵਿਭਾਗ ਨੇ ਦੋ ਸੰਭਾਵੀ ਤਰੀਕਾਂ ਦੱਸੀਆਂ ਹਨ ਅਤੇ ਅਗਲੇ ਹਫ਼ਤੇ ਇੱਕ ਚੁਣੇਗਾ, ਇਸ ਲਈ 1 ਜੂਨ ਪੱਕੀ ਨਹੀਂ ਹੈ; 1 ਜੂਨ ਨਾ ਹੋਈ ਤਾਂ 15 ਜੂਨ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Paddy transplanting in Punjab will begin on 15 June this year.",
          "इस वर्ष पंजाब में धान की रोपाई 15 जून से शुरू होगी।",
          "ਇਸ ਸਾਲ ਪੰਜਾਬ ਵਿੱਚ ਝੋਨੇ ਦੀ ਲੁਆਈ 15 ਜੂਨ ਤੋਂ ਸ਼ੁਰੂ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "15 June is only one of the two dates named; the choice depends on next week's review, which the statement does not report.",
          "15 जून बताई गई दो तिथियों में से केवल एक है; चुनाव अगले सप्ताह की समीक्षा पर निर्भर है, जिसका नतीजा कथन में नहीं है।",
          "15 ਜੂਨ ਦੱਸੀਆਂ ਗਈਆਂ ਦੋ ਤਰੀਕਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਹੈ; ਚੋਣ ਅਗਲੇ ਹਫ਼ਤੇ ਦੀ ਸਮੀਖਿਆ ਉੱਤੇ ਨਿਰਭਰ ਹੈ, ਜਿਸ ਦਾ ਨਤੀਜਾ ਕਥਨ ਵਿੱਚ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Paddy transplanting in Punjab will not begin before 1 June this year.",
          "इस वर्ष पंजाब में धान की रोपाई 1 जून से पहले शुरू नहीं होगी।",
          "ਇਸ ਸਾਲ ਪੰਜਾਬ ਵਿੱਚ ਝੋਨੇ ਦੀ ਲੁਆਈ 1 ਜੂਨ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋਵੇਗੀ।",
        ),
        follows: true,
        why: t(
          "Both possible dates, 1 June and 15 June, are on or after 1 June, so transplanting cannot start earlier.",
          "दोनों संभावित तिथियाँ, 1 जून और 15 जून, 1 जून या उसके बाद की हैं, इसलिए रोपाई इससे पहले शुरू नहीं हो सकती।",
          "ਦੋਵੇਂ ਸੰਭਾਵੀ ਤਰੀਕਾਂ, 1 ਜੂਨ ਅਤੇ 15 ਜੂਨ, 1 ਜੂਨ ਜਾਂ ਉਸ ਤੋਂ ਬਾਅਦ ਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਲੁਆਈ ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "The final date for paddy transplanting this year has not yet been announced.",
          "इस वर्ष धान की रोपाई की अंतिम तिथि अभी घोषित नहीं हुई है।",
          "ਇਸ ਸਾਲ ਝੋਨੇ ਦੀ ਲੁਆਈ ਦੀ ਆਖ਼ਰੀ ਤਰੀਕ ਅਜੇ ਐਲਾਨੀ ਨਹੀਂ ਗਈ।",
        ),
        follows: true,
        why: t(
          "The final date 'will be announced next week', so it has not been announced yet.",
          "अंतिम तिथि 'अगले सप्ताह घोषित की जाएगी', इसलिए यह अभी घोषित नहीं हुई है।",
          "ਆਖ਼ਰੀ ਤਰੀਕ 'ਅਗਲੇ ਹਫ਼ਤੇ ਐਲਾਨੀ ਜਾਵੇਗੀ', ਇਸ ਲਈ ਇਹ ਅਜੇ ਐਲਾਨੀ ਨਹੀਂ ਗਈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL008-LAND-DISPUTE",
    ql: "STC-QL-008",
    difficulty: "MEDIUM",
    statement: t(
      "The civil court in Ferozepur will give its verdict on 20 March in the land dispute between Gurmeet and Balwinder. The land cannot be divided, so the court must decide in favour of one of the two.",
      "फ़िरोज़पुर की दीवानी अदालत गुरमीत और बलविंदर के बीच ज़मीन के विवाद में 20 मार्च को अपना फ़ैसला सुनाएगी। ज़मीन का बँटवारा नहीं हो सकता, इसलिए अदालत को दोनों में से किसी एक के पक्ष में फ़ैसला देना होगा।",
      "ਫ਼ਿਰੋਜ਼ਪੁਰ ਦੀ ਦੀਵਾਨੀ ਅਦਾਲਤ ਗੁਰਮੀਤ ਅਤੇ ਬਲਵਿੰਦਰ ਵਿਚਕਾਰ ਜ਼ਮੀਨ ਦੇ ਝਗੜੇ ਵਿੱਚ 20 ਮਾਰਚ ਨੂੰ ਆਪਣਾ ਫ਼ੈਸਲਾ ਸੁਣਾਏਗੀ। ਜ਼ਮੀਨ ਵੰਡੀ ਨਹੀਂ ਜਾ ਸਕਦੀ, ਇਸ ਲਈ ਅਦਾਲਤ ਨੂੰ ਦੋਵਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ਦੇ ਹੱਕ ਵਿੱਚ ਫ਼ੈਸਲਾ ਦੇਣਾ ਪਵੇਗਾ।",
    ),
    eitherPair: [0, 1],
    conclusions: [
      {
        text: t(
          "The court will decide the land dispute in favour of Gurmeet.",
          "अदालत ज़मीन के विवाद का फ़ैसला गुरमीत के पक्ष में देगी।",
          "ਅਦਾਲਤ ਜ਼ਮੀਨ ਦੇ ਝਗੜੇ ਦਾ ਫ਼ੈਸਲਾ ਗੁਰਮੀਤ ਦੇ ਹੱਕ ਵਿੱਚ ਦੇਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The verdict must go to one of the two, but the statement does not say whose side is stronger or how the court will decide.",
          "फ़ैसला दोनों में से किसी एक के पक्ष में ही जाएगा, पर कथन यह नहीं बताता कि किसका पक्ष मज़बूत है या अदालत क्या तय करेगी।",
          "ਫ਼ੈਸਲਾ ਦੋਵਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ਦੇ ਹੱਕ ਵਿੱਚ ਹੀ ਜਾਵੇਗਾ, ਪਰ ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਕਿਸ ਦਾ ਪੱਖ ਮਜ਼ਬੂਤ ਹੈ ਜਾਂ ਅਦਾਲਤ ਕੀ ਤੈਅ ਕਰੇਗੀ।",
        ),
      },
      {
        text: t(
          "The court will decide the land dispute in favour of Balwinder.",
          "अदालत ज़मीन के विवाद का फ़ैसला बलविंदर के पक्ष में देगी।",
          "ਅਦਾਲਤ ਜ਼ਮੀਨ ਦੇ ਝਗੜੇ ਦਾ ਫ਼ੈਸਲਾ ਬਲਵਿੰਦਰ ਦੇ ਹੱਕ ਵਿੱਚ ਦੇਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "This is only one of the two possible verdicts; if the court does not decide for Balwinder, it will decide for Gurmeet.",
          "यह दो संभावित फ़ैसलों में से केवल एक है; अदालत ने बलविंदर के पक्ष में फ़ैसला न दिया तो गुरमीत के पक्ष में देगी।",
          "ਇਹ ਦੋ ਸੰਭਾਵੀ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਹੈ; ਅਦਾਲਤ ਨੇ ਬਲਵਿੰਦਰ ਦੇ ਹੱਕ ਵਿੱਚ ਫ਼ੈਸਲਾ ਨਾ ਦਿੱਤਾ ਤਾਂ ਗੁਰਮੀਤ ਦੇ ਹੱਕ ਵਿੱਚ ਦੇਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "The court will not order the land to be divided between Gurmeet and Balwinder.",
          "अदालत ज़मीन को गुरमीत और बलविंदर के बीच बाँटने का आदेश नहीं देगी।",
          "ਅਦਾਲਤ ਜ਼ਮੀਨ ਨੂੰ ਗੁਰਮੀਤ ਅਤੇ ਬਲਵਿੰਦਰ ਵਿਚਕਾਰ ਵੰਡਣ ਦਾ ਹੁਕਮ ਨਹੀਂ ਦੇਵੇਗੀ।",
        ),
        follows: true,
        why: t(
          "The statement says 'the land cannot be divided' and the court must decide for one of the two, so a division is ruled out.",
          "कथन कहता है कि 'ज़मीन का बँटवारा नहीं हो सकता' और अदालत को एक के पक्ष में फ़ैसला देना है, इसलिए बँटवारे का आदेश नहीं होगा।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ 'ਜ਼ਮੀਨ ਵੰਡੀ ਨਹੀਂ ਜਾ ਸਕਦੀ' ਅਤੇ ਅਦਾਲਤ ਨੇ ਇੱਕ ਦੇ ਹੱਕ ਵਿੱਚ ਫ਼ੈਸਲਾ ਦੇਣਾ ਹੈ, ਇਸ ਲਈ ਵੰਡ ਦਾ ਹੁਕਮ ਨਹੀਂ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Gurmeet was the one who filed the case against Balwinder.",
          "मुकदमा गुरमीत ने बलविंदर के विरुद्ध दायर किया था।",
          "ਮੁਕੱਦਮਾ ਗੁਰਮੀਤ ਨੇ ਬਲਵਿੰਦਰ ਵਿਰੁੱਧ ਦਾਇਰ ਕੀਤਾ ਸੀ।",
        ),
        follows: false,
        why: t(
          "The statement says only that there is a dispute between the two; it does not say who went to court first.",
          "कथन केवल इतना कहता है कि दोनों के बीच विवाद है; यह नहीं बताता कि पहले अदालत कौन गया।",
          "ਕਥਨ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਦੋਵਾਂ ਵਿਚਕਾਰ ਝਗੜਾ ਹੈ; ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਪਹਿਲਾਂ ਅਦਾਲਤ ਵਿੱਚ ਕੌਣ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL008-BUS-FARE",
    ql: "STC-QL-008",
    difficulty: "HARD",
    statement: t(
      "Punjab Roadways has announced that from 1 May, its bus fares will go up either by 10 paise per kilometre or by 15 paise per kilometre. Which of the two increases applies will depend on the price of diesel at the end of April.",
      "पंजाब रोडवेज़ ने घोषणा की है कि 1 मई से उसकी बसों का किराया या तो 10 पैसे प्रति किलोमीटर बढ़ेगा या 15 पैसे प्रति किलोमीटर। इन दोनों में से कौन-सी बढ़ोतरी लागू होगी, यह अप्रैल के अंत में डीज़ल के दाम पर निर्भर करेगा।",
      "ਪੰਜਾਬ ਰੋਡਵੇਜ਼ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ 1 ਮਈ ਤੋਂ ਉਸ ਦੀਆਂ ਬੱਸਾਂ ਦਾ ਕਿਰਾਇਆ ਜਾਂ ਤਾਂ 10 ਪੈਸੇ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਵਧੇਗਾ ਜਾਂ 15 ਪੈਸੇ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ। ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਾਧਾ ਲਾਗੂ ਹੋਵੇਗਾ, ਇਹ ਅਪ੍ਰੈਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਡੀਜ਼ਲ ਦੀ ਕੀਮਤ ਉੱਤੇ ਨਿਰਭਰ ਕਰੇਗਾ।",
    ),
    eitherPair: [0, 1],
    conclusions: [
      {
        text: t(
          "From 1 May, Punjab Roadways fares will go up by 10 paise per kilometre.",
          "1 मई से पंजाब रोडवेज़ का किराया 10 पैसे प्रति किलोमीटर बढ़ेगा।",
          "1 ਮਈ ਤੋਂ ਪੰਜਾਬ ਰੋਡਵੇਜ਼ ਦਾ ਕਿਰਾਇਆ 10 ਪੈਸੇ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਵਧੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The rise will be either 10 paise or 15 paise, depending on the diesel price at the end of April, which the statement does not give.",
          "बढ़ोतरी 10 पैसे या 15 पैसे होगी, जो अप्रैल के अंत के डीज़ल दाम पर निर्भर है, और वह दाम कथन में नहीं दिया गया।",
          "ਵਾਧਾ 10 ਪੈਸੇ ਜਾਂ 15 ਪੈਸੇ ਹੋਵੇਗਾ, ਜੋ ਅਪ੍ਰੈਲ ਦੇ ਅਖ਼ੀਰ ਦੀ ਡੀਜ਼ਲ ਦੀ ਕੀਮਤ ਉੱਤੇ ਨਿਰਭਰ ਹੈ, ਅਤੇ ਉਹ ਕੀਮਤ ਕਥਨ ਵਿੱਚ ਨਹੀਂ ਦਿੱਤੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "From 1 May, Punjab Roadways fares will go up by 15 paise per kilometre.",
          "1 मई से पंजाब रोडवेज़ का किराया 15 पैसे प्रति किलोमीटर बढ़ेगा।",
          "1 ਮਈ ਤੋਂ ਪੰਜਾਬ ਰੋਡਵੇਜ਼ ਦਾ ਕਿਰਾਇਆ 15 ਪੈਸੇ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਵਧੇਗਾ।",
        ),
        follows: false,
        why: t(
          "15 paise is only one of the two possible increases; if it is not 15 paise, the rise will be 10 paise.",
          "15 पैसे दो संभावित बढ़ोतरियों में से केवल एक है; 15 पैसे न हुई तो बढ़ोतरी 10 पैसे होगी।",
          "15 ਪੈਸੇ ਦੋ ਸੰਭਾਵੀ ਵਾਧਿਆਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਹੈ; 15 ਪੈਸੇ ਨਾ ਹੋਇਆ ਤਾਂ ਵਾਧਾ 10 ਪੈਸੇ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "From 1 May, the Punjab Roadways fare for a 100-kilometre journey will go up by at least 10 rupees.",
          "1 मई से पंजाब रोडवेज़ में 100 किलोमीटर की यात्रा का किराया कम से कम 10 रुपये बढ़ेगा।",
          "1 ਮਈ ਤੋਂ ਪੰਜਾਬ ਰੋਡਵੇਜ਼ ਵਿੱਚ 100 ਕਿਲੋਮੀਟਰ ਦੇ ਸਫ਼ਰ ਦਾ ਕਿਰਾਇਆ ਘੱਟੋ-ਘੱਟ 10 ਰੁਪਏ ਵਧੇਗਾ।",
        ),
        follows: true,
        why: t(
          "At 10 paise per kilometre, 100 kilometres means 1,000 paise, that is 10 rupees; the other choice gives 15 rupees, so the rise is at least 10 rupees.",
          "10 पैसे प्रति किलोमीटर से 100 किलोमीटर पर 1,000 पैसे यानी 10 रुपये बनते हैं; दूसरी स्थिति में 15 रुपये, इसलिए बढ़ोतरी कम से कम 10 रुपये है।",
          "10 ਪੈਸੇ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਨਾਲ 100 ਕਿਲੋਮੀਟਰ ਉੱਤੇ 1,000 ਪੈਸੇ ਭਾਵ 10 ਰੁਪਏ ਬਣਦੇ ਹਨ; ਦੂਜੀ ਹਾਲਤ ਵਿੱਚ 15 ਰੁਪਏ, ਇਸ ਲਈ ਵਾਧਾ ਘੱਟੋ-ਘੱਟ 10 ਰੁਪਏ ਹੈ।",
        ),
      },
      {
        text: t(
          "The price of diesel will rise by the end of April.",
          "अप्रैल के अंत तक डीज़ल का दाम बढ़ जाएगा।",
          "ਅਪ੍ਰੈਲ ਦੇ ਅਖ਼ੀਰ ਤੱਕ ਡੀਜ਼ਲ ਦੀ ਕੀਮਤ ਵਧ ਜਾਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The statement says the choice of increase depends on the diesel price, not that the diesel price will go up.",
          "कथन के अनुसार बढ़ोतरी का चुनाव डीज़ल के दाम पर निर्भर है; यह नहीं कहा गया कि डीज़ल का दाम बढ़ेगा।",
          "ਕਥਨ ਅਨੁਸਾਰ ਵਾਧੇ ਦੀ ਚੋਣ ਡੀਜ਼ਲ ਦੀ ਕੀਮਤ ਉੱਤੇ ਨਿਰਭਰ ਹੈ; ਇਹ ਨਹੀਂ ਕਿਹਾ ਗਿਆ ਕਿ ਡੀਜ਼ਲ ਦੀ ਕੀਮਤ ਵਧੇਗੀ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL008-BRANCH-MANAGER",
    ql: "STC-QL-008",
    difficulty: "HARD",
    statement: t(
      "Anil and Jaspreet are the only two candidates left for the post of branch manager at a bank in Hoshiarpur, and exactly one of them will be selected. The one with the higher interview score will get the post; if the scores are equal, the one with more years of service will be chosen, and Jaspreet has more years of service than Anil.",
      "होशियारपुर के एक बैंक में शाखा प्रबंधक के पद के लिए अब केवल दो उम्मीदवार, अनिल और जसप्रीत, बचे हैं, और इनमें से ठीक एक का चयन होगा। जिसके साक्षात्कार के अंक अधिक होंगे, उसे पद मिलेगा; अंक बराबर होने पर अधिक वर्षों की सेवा वाले को चुना जाएगा, और जसप्रीत की सेवा अनिल से अधिक वर्षों की है।",
      "ਹੁਸ਼ਿਆਰਪੁਰ ਦੇ ਇੱਕ ਬੈਂਕ ਵਿੱਚ ਸ਼ਾਖਾ ਪ੍ਰਬੰਧਕ ਦੇ ਅਹੁਦੇ ਲਈ ਹੁਣ ਸਿਰਫ਼ ਦੋ ਉਮੀਦਵਾਰ, ਅਨਿਲ ਅਤੇ ਜਸਪ੍ਰੀਤ, ਬਚੇ ਹਨ, ਅਤੇ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਠੀਕ ਇੱਕ ਦੀ ਚੋਣ ਹੋਵੇਗੀ। ਜਿਸ ਦੇ ਇੰਟਰਵਿਊ ਵਿੱਚ ਅੰਕ ਵੱਧ ਹੋਣਗੇ, ਉਸ ਨੂੰ ਅਹੁਦਾ ਮਿਲੇਗਾ; ਅੰਕ ਬਰਾਬਰ ਹੋਣ ਤੇ ਵੱਧ ਸਾਲਾਂ ਦੀ ਨੌਕਰੀ ਵਾਲੇ ਨੂੰ ਚੁਣਿਆ ਜਾਵੇਗਾ, ਅਤੇ ਜਸਪ੍ਰੀਤ ਦੀ ਨੌਕਰੀ ਅਨਿਲ ਨਾਲੋਂ ਵੱਧ ਸਾਲਾਂ ਦੀ ਹੈ।",
    ),
    eitherPair: [0, 1],
    conclusions: [
      {
        text: t(
          "Anil will be selected as the branch manager.",
          "अनिल का चयन शाखा प्रबंधक के रूप में होगा।",
          "ਅਨਿਲ ਦੀ ਚੋਣ ਸ਼ਾਖਾ ਪ੍ਰਬੰਧਕ ਵਜੋਂ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "One of the two will surely be selected, but the interview scores are not given, so we cannot say it will be Anil.",
          "दोनों में से एक का चयन निश्चित है, पर साक्षात्कार के अंक नहीं दिए गए, इसलिए यह नहीं कहा जा सकता कि चयन अनिल का ही होगा।",
          "ਦੋਵਾਂ ਵਿੱਚੋਂ ਇੱਕ ਦੀ ਚੋਣ ਪੱਕੀ ਹੈ, ਪਰ ਇੰਟਰਵਿਊ ਦੇ ਅੰਕ ਨਹੀਂ ਦਿੱਤੇ ਗਏ, ਇਸ ਲਈ ਇਹ ਨਹੀਂ ਕਿਹਾ ਜਾ ਸਕਦਾ ਕਿ ਚੋਣ ਅਨਿਲ ਦੀ ਹੀ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Jaspreet will be selected as the branch manager.",
          "जसप्रीत का चयन शाखा प्रबंधक के रूप में होगा।",
          "ਜਸਪ੍ਰੀਤ ਦੀ ਚੋਣ ਸ਼ਾਖਾ ਪ੍ਰਬੰਧਕ ਵਜੋਂ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "Jaspreet gets the post with a higher or equal score, but Anil can still win with a higher score; the statement does not say which will happen.",
          "अंक अधिक या बराबर होने पर जसप्रीत को पद मिलेगा, पर अधिक अंक आने पर अनिल को भी पद मिल सकता है; कथन यह नहीं बताता कि क्या होगा।",
          "ਅੰਕ ਵੱਧ ਜਾਂ ਬਰਾਬਰ ਹੋਣ ਤੇ ਜਸਪ੍ਰੀਤ ਨੂੰ ਅਹੁਦਾ ਮਿਲੇਗਾ, ਪਰ ਵੱਧ ਅੰਕ ਆਉਣ ਤੇ ਅਨਿਲ ਨੂੰ ਵੀ ਅਹੁਦਾ ਮਿਲ ਸਕਦਾ ਹੈ; ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਕੀ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "If Anil and Jaspreet get equal interview scores, Anil will not be selected.",
          "यदि अनिल और जसप्रीत के साक्षात्कार के अंक बराबर रहे, तो अनिल का चयन नहीं होगा।",
          "ਜੇ ਅਨਿਲ ਅਤੇ ਜਸਪ੍ਰੀਤ ਦੇ ਇੰਟਰਵਿਊ ਦੇ ਅੰਕ ਬਰਾਬਰ ਰਹੇ, ਤਾਂ ਅਨਿਲ ਦੀ ਚੋਣ ਨਹੀਂ ਹੋਵੇਗੀ।",
        ),
        follows: true,
        why: t(
          "With equal scores, the post goes to the one with more years of service, and that is Jaspreet.",
          "अंक बराबर होने पर पद अधिक वर्षों की सेवा वाले को मिलेगा, और वह जसप्रीत है।",
          "ਅੰਕ ਬਰਾਬਰ ਹੋਣ ਤੇ ਅਹੁਦਾ ਵੱਧ ਸਾਲਾਂ ਦੀ ਨੌਕਰੀ ਵਾਲੇ ਨੂੰ ਮਿਲੇਗਾ, ਅਤੇ ਉਹ ਜਸਪ੍ਰੀਤ ਹੈ।",
        ),
      },
      {
        text: t(
          "Jaspreet will be selected even if Anil gets a higher interview score.",
          "अनिल के साक्षात्कार में अधिक अंक आने पर भी जसप्रीत का ही चयन होगा।",
          "ਅਨਿਲ ਦੇ ਇੰਟਰਵਿਊ ਵਿੱਚ ਵੱਧ ਅੰਕ ਆਉਣ ਤੇ ਵੀ ਜਸਪ੍ਰੀਤ ਦੀ ਹੀ ਚੋਣ ਹੋਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The higher interview score decides the post first; years of service matter only when the scores are equal.",
          "पद पहले साक्षात्कार के अधिक अंकों से तय होता है; सेवा के वर्ष तभी देखे जाते हैं जब अंक बराबर हों।",
          "ਅਹੁਦਾ ਪਹਿਲਾਂ ਇੰਟਰਵਿਊ ਦੇ ਵੱਧ ਅੰਕਾਂ ਨਾਲ ਤੈਅ ਹੁੰਦਾ ਹੈ; ਨੌਕਰੀ ਦੇ ਸਾਲ ਤਾਂ ਹੀ ਵੇਖੇ ਜਾਂਦੇ ਹਨ ਜਦੋਂ ਅੰਕ ਬਰਾਬਰ ਹੋਣ।",
        ),
      },
    ],
  },
];

export const STC_V2_PASSAGES: readonly StcV2Passage[] = [
  /* ------------------------------------------------------------------ */
  /* STC-QL-009 banking passages (one choice follows)                   */
  /* ------------------------------------------------------------------ */
  {
    id: "STC2-QL009-RURAL-WOMEN-ACCOUNTS",
    ql: "STC-QL-009",
    difficulty: "EASY",
    passage: t(
      "Over the last ten years, the number of bank accounts held by women in rural India has risen sharply. A large part of this rise came from zero-balance accounts opened under government schemes. However, nearly one-third of these zero-balance accounts saw no transaction in the past year. Bank officials say that many women still depend on male family members to visit a branch. Banking correspondents who visit villages are now being trained to help women use their accounts.",
      "पिछले दस वर्षों में ग्रामीण भारत में महिलाओं के बैंक खातों की संख्या तेज़ी से बढ़ी है। इस बढ़ोतरी का बड़ा हिस्सा सरकारी योजनाओं के तहत खोले गए शून्य शेष वाले खातों से आया। फिर भी, इन शून्य शेष वाले खातों में से लगभग एक-तिहाई में पिछले वर्ष कोई लेन-देन नहीं हुआ। बैंक अधिकारियों का कहना है कि कई महिलाएँ आज भी शाखा तक जाने के लिए परिवार के पुरुष सदस्यों पर निर्भर हैं। गाँवों में जाने वाले बैंक मित्रों को अब महिलाओं को उनके खाते चलाने में मदद करने का प्रशिक्षण दिया जा रहा है।",
      "ਪਿਛਲੇ ਦਸ ਸਾਲਾਂ ਵਿੱਚ ਪੇਂਡੂ ਭਾਰਤ ਵਿੱਚ ਔਰਤਾਂ ਦੇ ਬੈਂਕ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀ ਹੈ। ਇਸ ਵਾਧੇ ਦਾ ਵੱਡਾ ਹਿੱਸਾ ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਅਧੀਨ ਖੋਲ੍ਹੇ ਗਏ ਸਿਫ਼ਰ ਬਕਾਏ ਵਾਲੇ ਖਾਤਿਆਂ ਤੋਂ ਆਇਆ। ਫਿਰ ਵੀ, ਇਨ੍ਹਾਂ ਸਿਫ਼ਰ ਬਕਾਏ ਵਾਲੇ ਖਾਤਿਆਂ ਵਿੱਚੋਂ ਲਗਭਗ ਇੱਕ-ਤਿਹਾਈ ਵਿੱਚ ਪਿਛਲੇ ਸਾਲ ਕੋਈ ਲੈਣ-ਦੇਣ ਨਹੀਂ ਹੋਇਆ। ਬੈਂਕ ਅਧਿਕਾਰੀਆਂ ਦਾ ਕਹਿਣਾ ਹੈ ਕਿ ਕਈ ਔਰਤਾਂ ਅੱਜ ਵੀ ਸ਼ਾਖਾ ਤੱਕ ਜਾਣ ਲਈ ਪਰਿਵਾਰ ਦੇ ਮਰਦ ਮੈਂਬਰਾਂ ਉੱਤੇ ਨਿਰਭਰ ਹਨ। ਪਿੰਡਾਂ ਵਿੱਚ ਜਾਣ ਵਾਲੇ ਬੈਂਕ ਮਿੱਤਰਾਂ ਨੂੰ ਹੁਣ ਔਰਤਾਂ ਦੀ ਉਨ੍ਹਾਂ ਦੇ ਖਾਤੇ ਚਲਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰਨ ਦੀ ਸਿਖਲਾਈ ਦਿੱਤੀ ਜਾ ਰਹੀ ਹੈ।",
    ),
    choices: [
      {
        text: t(
          "Some of the zero-balance accounts opened under government schemes were not used for any transaction in the past year.",
          "सरकारी योजनाओं के तहत खोले गए कुछ शून्य शेष वाले खातों में पिछले वर्ष कोई लेन-देन नहीं हुआ।",
          "ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਅਧੀਨ ਖੋਲ੍ਹੇ ਗਏ ਕੁਝ ਸਿਫ਼ਰ ਬਕਾਏ ਵਾਲੇ ਖਾਤਿਆਂ ਵਿੱਚ ਪਿਛਲੇ ਸਾਲ ਕੋਈ ਲੈਣ-ਦੇਣ ਨਹੀਂ ਹੋਇਆ।",
        ),
        follows: true,
        why: t(
          "The passage says nearly one-third of these accounts saw no transaction in the past year, so some of them were not used at all.",
          "गद्यांश के अनुसार इनमें से लगभग एक-तिहाई खातों में पिछले वर्ष कोई लेन-देन नहीं हुआ, इसलिए कुछ खातों का बिल्कुल उपयोग नहीं हुआ।",
          "ਪੈਰੇ ਅਨੁਸਾਰ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਲਗਭਗ ਇੱਕ-ਤਿਹਾਈ ਖਾਤਿਆਂ ਵਿੱਚ ਪਿਛਲੇ ਸਾਲ ਕੋਈ ਲੈਣ-ਦੇਣ ਨਹੀਂ ਹੋਇਆ, ਇਸ ਲਈ ਕੁਝ ਖਾਤੇ ਬਿਲਕੁਲ ਵਰਤੇ ਨਹੀਂ ਗਏ।",
        ),
      },
      {
        text: t(
          "Most women in rural India now have a bank account of their own.",
          "ग्रामीण भारत की अधिकतर महिलाओं के पास अब अपना बैंक खाता है।",
          "ਪੇਂਡੂ ਭਾਰਤ ਦੀਆਂ ਬਹੁਤੀਆਂ ਔਰਤਾਂ ਕੋਲ ਹੁਣ ਆਪਣਾ ਬੈਂਕ ਖਾਤਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The passage says the number of such accounts rose sharply, not that most rural women now have one.",
          "गद्यांश कहता है कि ऐसे खातों की संख्या तेज़ी से बढ़ी, यह नहीं कि अधिकतर ग्रामीण महिलाओं के पास अब खाता है।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਅਜਿਹੇ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀ, ਇਹ ਨਹੀਂ ਕਿ ਬਹੁਤੀਆਂ ਪੇਂਡੂ ਔਰਤਾਂ ਕੋਲ ਹੁਣ ਖਾਤਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Zero-balance accounts are the only kind of bank account that rural women hold.",
          "शून्य शेष वाले खाते ही ग्रामीण महिलाओं के एकमात्र प्रकार के बैंक खाते हैं।",
          "ਸਿਫ਼ਰ ਬਕਾਏ ਵਾਲੇ ਖਾਤੇ ਹੀ ਪੇਂਡੂ ਔਰਤਾਂ ਦੇ ਇੱਕੋ-ਇੱਕ ਕਿਸਮ ਦੇ ਬੈਂਕ ਖਾਤੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The passage says 'a large part' of the rise came from these accounts, not all of it; 'only' goes too far.",
          "गद्यांश के अनुसार बढ़ोतरी का 'बड़ा हिस्सा' इन खातों से आया, पूरा नहीं; 'एकमात्र' कहना बहुत आगे की बात है।",
          "ਪੈਰੇ ਅਨੁਸਾਰ ਵਾਧੇ ਦਾ 'ਵੱਡਾ ਹਿੱਸਾ' ਇਨ੍ਹਾਂ ਖਾਤਿਆਂ ਤੋਂ ਆਇਆ, ਸਾਰਾ ਨਹੀਂ; 'ਇੱਕੋ-ਇੱਕ' ਕਹਿਣਾ ਬਹੁਤ ਅੱਗੇ ਦੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Rural women do not use their accounts because they do not trust banks.",
          "ग्रामीण महिलाएँ अपने खातों का उपयोग इसलिए नहीं करतीं क्योंकि उन्हें बैंकों पर भरोसा नहीं है।",
          "ਪੇਂਡੂ ਔਰਤਾਂ ਆਪਣੇ ਖਾਤੇ ਇਸ ਲਈ ਨਹੀਂ ਵਰਤਦੀਆਂ ਕਿਉਂਕਿ ਉਨ੍ਹਾਂ ਨੂੰ ਬੈਂਕਾਂ ਉੱਤੇ ਭਰੋਸਾ ਨਹੀਂ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The passage mentions dependence on male family members as a difficulty; distrust of banks is never mentioned.",
          "गद्यांश में परिवार के पुरुष सदस्यों पर निर्भरता को कठिनाई बताया गया है; बैंकों पर भरोसा न होने की बात कहीं नहीं है।",
          "ਪੈਰੇ ਵਿੱਚ ਪਰਿਵਾਰ ਦੇ ਮਰਦ ਮੈਂਬਰਾਂ ਉੱਤੇ ਨਿਰਭਰਤਾ ਨੂੰ ਮੁਸ਼ਕਲ ਦੱਸਿਆ ਗਿਆ ਹੈ; ਬੈਂਕਾਂ ਉੱਤੇ ਭਰੋਸਾ ਨਾ ਹੋਣ ਦੀ ਗੱਲ ਕਿਤੇ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The training of banking correspondents will make all these accounts active within a year.",
          "बैंक मित्रों के प्रशिक्षण से एक वर्ष के भीतर ये सभी खाते चालू हो जाएँगे।",
          "ਬੈਂਕ ਮਿੱਤਰਾਂ ਦੀ ਸਿਖਲਾਈ ਨਾਲ ਇੱਕ ਸਾਲ ਦੇ ਅੰਦਰ ਇਹ ਸਾਰੇ ਖਾਤੇ ਚਾਲੂ ਹੋ ਜਾਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The training is only being given now; the passage says nothing about its result, and 'all' and 'within a year' are added.",
          "प्रशिक्षण अभी दिया जा रहा है; गद्यांश उसके परिणाम के बारे में कुछ नहीं कहता, और 'सभी' तथा 'एक वर्ष के भीतर' जोड़े गए हैं।",
          "ਸਿਖਲਾਈ ਹੁਣ ਦਿੱਤੀ ਜਾ ਰਹੀ ਹੈ; ਪੈਰਾ ਉਸ ਦੇ ਨਤੀਜੇ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ, ਅਤੇ 'ਸਾਰੇ' ਤੇ 'ਇੱਕ ਸਾਲ ਦੇ ਅੰਦਰ' ਜੋੜੇ ਗਏ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL009-FARM-FIRES",
    ql: "STC-QL-009",
    difficulty: "EASY",
    passage: t(
      "Every October and November, smoke from burning paddy straw in Punjab and Haryana adds to air pollution in north India. The Punjab government gives machines on subsidy to farmers and cooperative societies so that straw can be managed without burning it. This year, 10,000 farm fires were reported in Punjab by the end of November, compared with 36,000 in the same period last year. Experts say that favourable weather and an early harvest also helped.",
      "हर वर्ष अक्टूबर और नवंबर में पंजाब और हरियाणा में धान की पराली जलाने से उठने वाला धुआँ उत्तर भारत के वायु प्रदूषण को बढ़ाता है। पंजाब सरकार किसानों और सहकारी समितियों को अनुदान पर मशीनें देती है ताकि पराली को जलाए बिना संभाला जा सके। इस वर्ष नवंबर के अंत तक पंजाब में खेतों में आग की 10,000 घटनाएँ दर्ज हुईं, जबकि पिछले वर्ष इसी अवधि में 36,000 घटनाएँ दर्ज हुई थीं। विशेषज्ञों का कहना है कि अनुकूल मौसम और जल्दी कटाई से भी मदद मिली।",
      "ਹਰ ਸਾਲ ਅਕਤੂਬਰ ਅਤੇ ਨਵੰਬਰ ਵਿੱਚ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣੇ ਵਿੱਚ ਝੋਨੇ ਦੀ ਪਰਾਲੀ ਸਾੜਨ ਨਾਲ ਉੱਠਣ ਵਾਲਾ ਧੂੰਆਂ ਉੱਤਰੀ ਭਾਰਤ ਦੇ ਹਵਾ ਪ੍ਰਦੂਸ਼ਣ ਨੂੰ ਵਧਾਉਂਦਾ ਹੈ। ਪੰਜਾਬ ਸਰਕਾਰ ਕਿਸਾਨਾਂ ਅਤੇ ਸਹਿਕਾਰੀ ਸਭਾਵਾਂ ਨੂੰ ਸਬਸਿਡੀ ਉੱਤੇ ਮਸ਼ੀਨਾਂ ਦਿੰਦੀ ਹੈ ਤਾਂ ਜੋ ਪਰਾਲੀ ਨੂੰ ਸਾੜੇ ਬਿਨਾਂ ਸੰਭਾਲਿਆ ਜਾ ਸਕੇ। ਇਸ ਸਾਲ ਨਵੰਬਰ ਦੇ ਅਖ਼ੀਰ ਤੱਕ ਪੰਜਾਬ ਵਿੱਚ ਖੇਤਾਂ ਵਿੱਚ ਅੱਗ ਲਾਉਣ ਦੀਆਂ 10,000 ਘਟਨਾਵਾਂ ਦਰਜ ਹੋਈਆਂ, ਜਦਕਿ ਪਿਛਲੇ ਸਾਲ ਇਸੇ ਸਮੇਂ ਦੌਰਾਨ 36,000 ਘਟਨਾਵਾਂ ਦਰਜ ਹੋਈਆਂ ਸਨ। ਮਾਹਿਰਾਂ ਦਾ ਕਹਿਣਾ ਹੈ ਕਿ ਅਨੁਕੂਲ ਮੌਸਮ ਅਤੇ ਛੇਤੀ ਵਾਢੀ ਨੇ ਵੀ ਮਦਦ ਕੀਤੀ।",
    ),
    choices: [
      {
        text: t(
          "Fewer farm fires were reported in Punjab by the end of November this year than in the same period last year.",
          "इस वर्ष नवंबर के अंत तक पंजाब में खेतों में आग की घटनाएँ पिछले वर्ष की इसी अवधि से कम दर्ज हुईं।",
          "ਇਸ ਸਾਲ ਨਵੰਬਰ ਦੇ ਅਖ਼ੀਰ ਤੱਕ ਪੰਜਾਬ ਵਿੱਚ ਖੇਤਾਂ ਵਿੱਚ ਅੱਗ ਲਾਉਣ ਦੀਆਂ ਘਟਨਾਵਾਂ ਪਿਛਲੇ ਸਾਲ ਦੇ ਇਸੇ ਸਮੇਂ ਨਾਲੋਂ ਘੱਟ ਦਰਜ ਹੋਈਆਂ।",
        ),
        follows: true,
        why: t(
          "The passage gives 10,000 fires this year against 36,000 in the same period last year, and 10,000 is fewer.",
          "गद्यांश में इस वर्ष 10,000 और पिछले वर्ष इसी अवधि में 36,000 घटनाएँ बताई गई हैं, और 10,000 कम है।",
          "ਪੈਰੇ ਵਿੱਚ ਇਸ ਸਾਲ 10,000 ਅਤੇ ਪਿਛਲੇ ਸਾਲ ਇਸੇ ਸਮੇਂ 36,000 ਘਟਨਾਵਾਂ ਦੱਸੀਆਂ ਗਈਆਂ ਹਨ, ਅਤੇ 10,000 ਘੱਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "Subsidised machines alone brought down the number of farm fires in Punjab this year.",
          "इस वर्ष पंजाब में खेतों में आग की घटनाएँ केवल अनुदान वाली मशीनों के कारण घटीं।",
          "ਇਸ ਸਾਲ ਪੰਜਾਬ ਵਿੱਚ ਖੇਤਾਂ ਵਿੱਚ ਅੱਗ ਦੀਆਂ ਘਟਨਾਵਾਂ ਸਿਰਫ਼ ਸਬਸਿਡੀ ਵਾਲੀਆਂ ਮਸ਼ੀਨਾਂ ਕਾਰਨ ਘਟੀਆਂ।",
        ),
        follows: false,
        why: t(
          "Experts say weather and an early harvest also helped, so the machines alone cannot be given the credit.",
          "विशेषज्ञों के अनुसार मौसम और जल्दी कटाई से भी मदद मिली, इसलिए इसका श्रेय केवल मशीनों को नहीं दिया जा सकता।",
          "ਮਾਹਿਰਾਂ ਅਨੁਸਾਰ ਮੌਸਮ ਅਤੇ ਛੇਤੀ ਵਾਢੀ ਨੇ ਵੀ ਮਦਦ ਕੀਤੀ, ਇਸ ਲਈ ਇਸ ਦਾ ਸਿਹਰਾ ਸਿਰਫ਼ ਮਸ਼ੀਨਾਂ ਨੂੰ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Farmers in Haryana did not burn any paddy straw this year.",
          "इस वर्ष हरियाणा के किसानों ने बिल्कुल भी पराली नहीं जलाई।",
          "ਇਸ ਸਾਲ ਹਰਿਆਣੇ ਦੇ ਕਿਸਾਨਾਂ ਨੇ ਬਿਲਕੁਲ ਵੀ ਪਰਾਲੀ ਨਹੀਂ ਸਾੜੀ।",
        ),
        follows: false,
        why: t(
          "This year's figures are given only for Punjab; the passage says nothing about Haryana this year.",
          "इस वर्ष के आँकड़े केवल पंजाब के दिए गए हैं; इस वर्ष हरियाणा के बारे में गद्यांश कुछ नहीं कहता।",
          "ਇਸ ਸਾਲ ਦੇ ਅੰਕੜੇ ਸਿਰਫ਼ ਪੰਜਾਬ ਦੇ ਦਿੱਤੇ ਗਏ ਹਨ; ਇਸ ਸਾਲ ਹਰਿਆਣੇ ਬਾਰੇ ਪੈਰਾ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "Air pollution in north India was lower this year than last year.",
          "इस वर्ष उत्तर भारत में वायु प्रदूषण पिछले वर्ष से कम रहा।",
          "ਇਸ ਸਾਲ ਉੱਤਰੀ ਭਾਰਤ ਵਿੱਚ ਹਵਾ ਪ੍ਰਦੂਸ਼ਣ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ ਘੱਟ ਰਿਹਾ।",
        ),
        follows: false,
        why: t(
          "The passage counts farm fires; it gives no measure of air pollution for either year.",
          "गद्यांश में खेतों की आग की गिनती है; किसी भी वर्ष के वायु प्रदूषण का कोई माप नहीं दिया गया।",
          "ਪੈਰੇ ਵਿੱਚ ਖੇਤਾਂ ਦੀ ਅੱਗ ਦੀ ਗਿਣਤੀ ਹੈ; ਕਿਸੇ ਵੀ ਸਾਲ ਦੇ ਹਵਾ ਪ੍ਰਦੂਸ਼ਣ ਦਾ ਕੋਈ ਮਾਪ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "Farm fires reported in Punjab this year were less than one-fourth of last year's number.",
          "इस वर्ष पंजाब में दर्ज खेतों की आग की घटनाएँ पिछले वर्ष की संख्या के एक-चौथाई से भी कम थीं।",
          "ਇਸ ਸਾਲ ਪੰਜਾਬ ਵਿੱਚ ਦਰਜ ਖੇਤਾਂ ਦੀ ਅੱਗ ਦੀਆਂ ਘਟਨਾਵਾਂ ਪਿਛਲੇ ਸਾਲ ਦੀ ਗਿਣਤੀ ਦੇ ਇੱਕ-ਚੌਥਾਈ ਤੋਂ ਵੀ ਘੱਟ ਸਨ।",
        ),
        follows: false,
        why: t(
          "One-fourth of 36,000 is 9,000, and 10,000 is more than 9,000, so the figure is not below one-fourth.",
          "36,000 का एक-चौथाई 9,000 है, और 10,000 इससे अधिक है, इसलिए यह संख्या एक-चौथाई से कम नहीं है।",
          "36,000 ਦਾ ਇੱਕ-ਚੌਥਾਈ 9,000 ਹੈ, ਅਤੇ 10,000 ਇਸ ਤੋਂ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਇਹ ਗਿਣਤੀ ਇੱਕ-ਚੌਥਾਈ ਤੋਂ ਘੱਟ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL009-PHONE-PAYMENTS",
    ql: "STC-QL-009",
    difficulty: "MEDIUM",
    passage: t(
      "Payments made through mobile phones have grown rapidly in the small towns of India. Shopkeepers in towns such as Moga and Sirsa now receive more than half of their daily sales through such payments. Banks, however, report that complaints about money sent to the wrong account and about fraud calls have also gone up. The Reserve Bank of India has asked banks to settle such complaints within 30 days. Under its rules, a customer who reports a fraud within three days and was not at fault in any way will not lose any money.",
      "भारत के छोटे शहरों में मोबाइल फ़ोन से किए जाने वाले भुगतान तेज़ी से बढ़े हैं। मोगा और सिरसा जैसे शहरों के दुकानदार अब अपनी रोज़ की बिक्री का आधे से अधिक हिस्सा ऐसे भुगतानों से पाते हैं। लेकिन बैंक बताते हैं कि गलत खाते में पैसे जाने और धोखाधड़ी वाली फ़ोन कॉल की शिकायतें भी बढ़ी हैं। भारतीय रिज़र्व बैंक ने बैंकों से ऐसी शिकायतें 30 दिनों के भीतर निपटाने को कहा है। उसके नियमों के अनुसार जो ग्राहक तीन दिन के भीतर धोखाधड़ी की सूचना देता है और जिसकी किसी तरह की गलती नहीं है, उसका कोई पैसा नहीं डूबेगा।",
      "ਭਾਰਤ ਦੇ ਛੋਟੇ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਮੋਬਾਈਲ ਫ਼ੋਨ ਰਾਹੀਂ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਭੁਗਤਾਨ ਤੇਜ਼ੀ ਨਾਲ ਵਧੇ ਹਨ। ਮੋਗਾ ਅਤੇ ਸਿਰਸਾ ਵਰਗੇ ਸ਼ਹਿਰਾਂ ਦੇ ਦੁਕਾਨਦਾਰ ਹੁਣ ਆਪਣੀ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਦਾ ਅੱਧੇ ਤੋਂ ਵੱਧ ਹਿੱਸਾ ਅਜਿਹੇ ਭੁਗਤਾਨਾਂ ਰਾਹੀਂ ਹਾਸਲ ਕਰਦੇ ਹਨ। ਪਰ ਬੈਂਕ ਦੱਸਦੇ ਹਨ ਕਿ ਗ਼ਲਤ ਖਾਤੇ ਵਿੱਚ ਪੈਸੇ ਜਾਣ ਅਤੇ ਧੋਖੇ ਵਾਲੀਆਂ ਫ਼ੋਨ ਕਾਲਾਂ ਦੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਵੀ ਵਧੀਆਂ ਹਨ। ਭਾਰਤੀ ਰਿਜ਼ਰਵ ਬੈਂਕ ਨੇ ਬੈਂਕਾਂ ਨੂੰ ਅਜਿਹੀਆਂ ਸ਼ਿਕਾਇਤਾਂ 30 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਨਿਪਟਾਉਣ ਲਈ ਕਿਹਾ ਹੈ। ਉਸ ਦੇ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਜੋ ਗਾਹਕ ਤਿੰਨ ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਧੋਖੇ ਦੀ ਸੂਚਨਾ ਦਿੰਦਾ ਹੈ ਅਤੇ ਜਿਸ ਦੀ ਕਿਸੇ ਵੀ ਤਰ੍ਹਾਂ ਦੀ ਗ਼ਲਤੀ ਨਹੀਂ ਹੈ, ਉਸ ਦਾ ਕੋਈ ਪੈਸਾ ਨਹੀਂ ਡੁੱਬੇਗਾ।",
    ),
    choices: [
      {
        text: t(
          "A customer who reports a fraud on the second day and was not at fault will not lose any money.",
          "जो ग्राहक दूसरे दिन धोखाधड़ी की सूचना देता है और जिसकी कोई गलती नहीं है, उसका कोई पैसा नहीं डूबेगा।",
          "ਜੋ ਗਾਹਕ ਦੂਜੇ ਦਿਨ ਧੋਖੇ ਦੀ ਸੂਚਨਾ ਦਿੰਦਾ ਹੈ ਅਤੇ ਜਿਸ ਦੀ ਕੋਈ ਗ਼ਲਤੀ ਨਹੀਂ ਹੈ, ਉਸ ਦਾ ਕੋਈ ਪੈਸਾ ਨਹੀਂ ਡੁੱਬੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The second day is within three days, and the customer was not at fault, so both conditions of the rule are met.",
          "दूसरा दिन तीन दिनों के भीतर है और ग्राहक की कोई गलती नहीं है, इसलिए नियम की दोनों शर्तें पूरी होती हैं।",
          "ਦੂਜਾ ਦਿਨ ਤਿੰਨ ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਹੈ ਅਤੇ ਗਾਹਕ ਦੀ ਕੋਈ ਗ਼ਲਤੀ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਨਿਯਮ ਦੀਆਂ ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Mobile phone payments have completely replaced cash in the small towns of India.",
          "भारत के छोटे शहरों में मोबाइल फ़ोन से भुगतान ने नकदी की जगह पूरी तरह ले ली है।",
          "ਭਾਰਤ ਦੇ ਛੋਟੇ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਮੋਬਾਈਲ ਫ਼ੋਨ ਰਾਹੀਂ ਭੁਗਤਾਨ ਨੇ ਨਕਦੀ ਦੀ ਥਾਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਲੈ ਲਈ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The passage says only that such payments have grown and make up more than half of some shopkeepers' sales; 'completely' goes much further.",
          "गद्यांश केवल इतना कहता है कि ऐसे भुगतान बढ़े हैं और कुछ दुकानदारों की आधी से अधिक बिक्री इनसे होती है; 'पूरी तरह' कहना बहुत आगे की बात है।",
          "ਪੈਰਾ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਅਜਿਹੇ ਭੁਗਤਾਨ ਵਧੇ ਹਨ ਅਤੇ ਕੁਝ ਦੁਕਾਨਦਾਰਾਂ ਦੀ ਅੱਧੀ ਤੋਂ ਵੱਧ ਵਿਕਰੀ ਇਨ੍ਹਾਂ ਰਾਹੀਂ ਹੁੰਦੀ ਹੈ; 'ਪੂਰੀ ਤਰ੍ਹਾਂ' ਕਹਿਣਾ ਬਹੁਤ ਅੱਗੇ ਦੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every complaint about money sent to the wrong account is now settled within 30 days.",
          "गलत खाते में पैसे जाने की हर शिकायत अब 30 दिनों के भीतर निपटा दी जाती है।",
          "ਗ਼ਲਤ ਖਾਤੇ ਵਿੱਚ ਪੈਸੇ ਜਾਣ ਦੀ ਹਰ ਸ਼ਿਕਾਇਤ ਹੁਣ 30 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਨਿਪਟਾ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The Reserve Bank has only asked banks to do this; the passage does not say that every complaint is actually settled in time.",
          "रिज़र्व बैंक ने बैंकों से केवल ऐसा करने को कहा है; गद्यांश यह नहीं कहता कि हर शिकायत सच में समय पर निपट जाती है।",
          "ਰਿਜ਼ਰਵ ਬੈਂਕ ਨੇ ਬੈਂਕਾਂ ਨੂੰ ਸਿਰਫ਼ ਅਜਿਹਾ ਕਰਨ ਲਈ ਕਿਹਾ ਹੈ; ਪੈਰਾ ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਹਰ ਸ਼ਿਕਾਇਤ ਸੱਚਮੁੱਚ ਸਮੇਂ ਸਿਰ ਨਿਪਟ ਜਾਂਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Fraud calls have increased because shopkeepers accept payments through mobile phones.",
          "धोखाधड़ी वाली कॉल इसलिए बढ़ी हैं क्योंकि दुकानदार मोबाइल फ़ोन से भुगतान लेते हैं।",
          "ਧੋਖੇ ਵਾਲੀਆਂ ਕਾਲਾਂ ਇਸ ਲਈ ਵਧੀਆਂ ਹਨ ਕਿਉਂਕਿ ਦੁਕਾਨਦਾਰ ਮੋਬਾਈਲ ਫ਼ੋਨ ਰਾਹੀਂ ਭੁਗਤਾਨ ਲੈਂਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The passage reports both facts side by side but does not say that one causes the other.",
          "गद्यांश दोनों बातें साथ-साथ बताता है, पर यह नहीं कहता कि एक बात दूसरी का कारण है।",
          "ਪੈਰਾ ਦੋਵੇਂ ਗੱਲਾਂ ਨਾਲ-ਨਾਲ ਦੱਸਦਾ ਹੈ, ਪਰ ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਇੱਕ ਗੱਲ ਦੂਜੀ ਦਾ ਕਾਰਨ ਹੈ।",
        ),
      },
      {
        text: t(
          "A customer who reports a fraud on the fifth day will lose all the money.",
          "जो ग्राहक पाँचवें दिन धोखाधड़ी की सूचना देगा, उसका सारा पैसा डूब जाएगा।",
          "ਜੋ ਗਾਹਕ ਪੰਜਵੇਂ ਦਿਨ ਧੋਖੇ ਦੀ ਸੂਚਨਾ ਦੇਵੇਗਾ, ਉਸ ਦਾ ਸਾਰਾ ਪੈਸਾ ਡੁੱਬ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The rule only promises safety to those who report within three days; it does not say what happens to a later report.",
          "नियम केवल तीन दिन के भीतर सूचना देने वालों को सुरक्षा का भरोसा देता है; देर से सूचना देने पर क्या होगा, यह नहीं बताता।",
          "ਨਿਯਮ ਸਿਰਫ਼ ਤਿੰਨ ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਸੂਚਨਾ ਦੇਣ ਵਾਲਿਆਂ ਨੂੰ ਸੁਰੱਖਿਆ ਦਾ ਭਰੋਸਾ ਦਿੰਦਾ ਹੈ; ਦੇਰ ਨਾਲ ਸੂਚਨਾ ਦੇਣ ਤੇ ਕੀ ਹੋਵੇਗਾ, ਇਹ ਨਹੀਂ ਦੱਸਦਾ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL009-HEALTH-DRIVE",
    ql: "STC-QL-009",
    difficulty: "MEDIUM",
    passage: t(
      "The state health department ran a 30-day drive in Fazilka district to test people above 30 years of age for high blood pressure and diabetes. Of the 50,000 people tested, 9,000 were found to have high blood pressure and 6,000 were found to have diabetes. Everyone found with either condition was given free medicines for one month at the nearest health and wellness centre. The department plans to hold a similar drive in two other districts next year.",
      "राज्य के स्वास्थ्य विभाग ने फ़ाज़िल्का ज़िले में 30 वर्ष से अधिक आयु के लोगों की उच्च रक्तचाप और मधुमेह की जाँच के लिए 30 दिन का अभियान चलाया। जाँचे गए 50,000 लोगों में से 9,000 को उच्च रक्तचाप और 6,000 को मधुमेह पाया गया। इन दोनों में से किसी भी रोग वाले हर व्यक्ति को निकटतम स्वास्थ्य एवं आरोग्य केंद्र पर एक महीने की मुफ़्त दवाइयाँ दी गईं। विभाग अगले वर्ष दो अन्य ज़िलों में ऐसा ही अभियान चलाने की योजना बना रहा है।",
      "ਰਾਜ ਦੇ ਸਿਹਤ ਵਿਭਾਗ ਨੇ ਫ਼ਾਜ਼ਿਲਕਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ 30 ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਦੇ ਲੋਕਾਂ ਦੀ ਉੱਚ ਖ਼ੂਨ ਦਬਾਅ ਅਤੇ ਸ਼ੱਕਰ ਰੋਗ ਦੀ ਜਾਂਚ ਲਈ 30 ਦਿਨਾਂ ਦੀ ਮੁਹਿੰਮ ਚਲਾਈ। ਜਾਂਚੇ ਗਏ 50,000 ਲੋਕਾਂ ਵਿੱਚੋਂ 9,000 ਨੂੰ ਉੱਚ ਖ਼ੂਨ ਦਬਾਅ ਅਤੇ 6,000 ਨੂੰ ਸ਼ੱਕਰ ਰੋਗ ਪਾਇਆ ਗਿਆ। ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਵੀ ਰੋਗ ਵਾਲੇ ਹਰ ਵਿਅਕਤੀ ਨੂੰ ਸਭ ਤੋਂ ਨੇੜਲੇ ਸਿਹਤ ਅਤੇ ਤੰਦਰੁਸਤੀ ਕੇਂਦਰ ਉੱਤੇ ਇੱਕ ਮਹੀਨੇ ਦੀਆਂ ਮੁਫ਼ਤ ਦਵਾਈਆਂ ਦਿੱਤੀਆਂ ਗਈਆਂ। ਵਿਭਾਗ ਅਗਲੇ ਸਾਲ ਦੋ ਹੋਰ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਅਜਿਹੀ ਹੀ ਮੁਹਿੰਮ ਚਲਾਉਣ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਿਹਾ ਹੈ।",
    ),
    choices: [
      {
        text: t(
          "Among the people tested in the drive, more were found to have high blood pressure than diabetes.",
          "अभियान में जाँचे गए लोगों में मधुमेह की तुलना में उच्च रक्तचाप वाले अधिक पाए गए।",
          "ਮੁਹਿੰਮ ਵਿੱਚ ਜਾਂਚੇ ਗਏ ਲੋਕਾਂ ਵਿੱਚ ਸ਼ੱਕਰ ਰੋਗ ਨਾਲੋਂ ਉੱਚ ਖ਼ੂਨ ਦਬਾਅ ਵਾਲੇ ਵੱਧ ਪਾਏ ਗਏ।",
        ),
        follows: true,
        why: t(
          "9,000 people had high blood pressure and 6,000 had diabetes, and 9,000 is more than 6,000.",
          "9,000 लोगों को उच्च रक्तचाप और 6,000 को मधुमेह पाया गया, और 9,000 संख्या 6,000 से अधिक है।",
          "9,000 ਲੋਕਾਂ ਨੂੰ ਉੱਚ ਖ਼ੂਨ ਦਬਾਅ ਅਤੇ 6,000 ਨੂੰ ਸ਼ੱਕਰ ਰੋਗ ਪਾਇਆ ਗਿਆ, ਅਤੇ 9,000 ਗਿਣਤੀ 6,000 ਤੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "In all, 15,000 of the people tested had at least one of the two conditions.",
          "जाँचे गए लोगों में से कुल 15,000 को दोनों में से कम से कम एक रोग था।",
          "ਜਾਂਚੇ ਗਏ ਲੋਕਾਂ ਵਿੱਚੋਂ ਕੁੱਲ 15,000 ਨੂੰ ਦੋਵਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਰੋਗ ਸੀ।",
        ),
        follows: false,
        why: t(
          "Some people may have had both conditions and would be counted in both figures, so 9,000 and 6,000 cannot simply be added.",
          "कुछ लोगों को दोनों रोग हो सकते हैं और वे दोनों संख्याओं में गिने गए होंगे, इसलिए 9,000 और 6,000 को सीधे नहीं जोड़ा जा सकता।",
          "ਕੁਝ ਲੋਕਾਂ ਨੂੰ ਦੋਵੇਂ ਰੋਗ ਹੋ ਸਕਦੇ ਹਨ ਅਤੇ ਉਹ ਦੋਵਾਂ ਗਿਣਤੀਆਂ ਵਿੱਚ ਗਿਣੇ ਗਏ ਹੋਣਗੇ, ਇਸ ਲਈ 9,000 ਅਤੇ 6,000 ਨੂੰ ਸਿੱਧਾ ਜੋੜਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Most people above 30 years of age in Fazilka district have high blood pressure.",
          "फ़ाज़िल्का ज़िले में 30 वर्ष से अधिक आयु के अधिकतर लोगों को उच्च रक्तचाप है।",
          "ਫ਼ਾਜ਼ਿਲਕਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ 30 ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਦੇ ਬਹੁਤੇ ਲੋਕਾਂ ਨੂੰ ਉੱਚ ਖ਼ੂਨ ਦਬਾਅ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Only 9,000 of the 50,000 people tested had high blood pressure, which is far from most.",
          "जाँचे गए 50,000 लोगों में से केवल 9,000 को उच्च रक्तचाप था, जो अधिकतर से बहुत कम है।",
          "ਜਾਂਚੇ ਗਏ 50,000 ਲੋਕਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ 9,000 ਨੂੰ ਉੱਚ ਖ਼ੂਨ ਦਬਾਅ ਸੀ, ਜੋ ਬਹੁਤਿਆਂ ਤੋਂ ਬਹੁਤ ਘੱਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "People found with diabetes will get free medicines for as long as they need them.",
          "मधुमेह वाले लोगों को जब तक ज़रूरत होगी तब तक मुफ़्त दवाइयाँ मिलती रहेंगी।",
          "ਸ਼ੱਕਰ ਰੋਗ ਵਾਲੇ ਲੋਕਾਂ ਨੂੰ ਜਦੋਂ ਤੱਕ ਲੋੜ ਹੋਵੇਗੀ ਤਦ ਤੱਕ ਮੁਫ਼ਤ ਦਵਾਈਆਂ ਮਿਲਦੀਆਂ ਰਹਿਣਗੀਆਂ।",
        ),
        follows: false,
        why: t(
          "The passage says free medicines were given 'for one month' only.",
          "गद्यांश के अनुसार मुफ़्त दवाइयाँ केवल 'एक महीने' की दी गईं।",
          "ਪੈਰੇ ਅਨੁਸਾਰ ਮੁਫ਼ਤ ਦਵਾਈਆਂ ਸਿਰਫ਼ 'ਇੱਕ ਮਹੀਨੇ' ਦੀਆਂ ਦਿੱਤੀਆਂ ਗਈਆਂ।",
        ),
      },
      {
        text: t(
          "A similar drive will be held in Fazilka district again next year.",
          "अगले वर्ष फ़ाज़िल्का ज़िले में फिर से ऐसा ही अभियान चलाया जाएगा।",
          "ਅਗਲੇ ਸਾਲ ਫ਼ਾਜ਼ਿਲਕਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਫਿਰ ਅਜਿਹੀ ਹੀ ਮੁਹਿੰਮ ਚਲਾਈ ਜਾਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "Next year's plan is for 'two other districts', not for Fazilka.",
          "अगले वर्ष की योजना 'दो अन्य ज़िलों' के लिए है, फ़ाज़िल्का के लिए नहीं।",
          "ਅਗਲੇ ਸਾਲ ਦੀ ਯੋਜਨਾ 'ਦੋ ਹੋਰ ਜ਼ਿਲ੍ਹਿਆਂ' ਲਈ ਹੈ, ਫ਼ਾਜ਼ਿਲਕਾ ਲਈ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL009-SCHOOL-ENROLMENT",
    ql: "STC-QL-009",
    difficulty: "MEDIUM",
    passage: t(
      "In the government primary schools of the state, the number of children enrolled in Class 1 fell from 3.2 lakh in 2022 to 2.8 lakh in 2024. During the same period, Class 1 enrolment in the private schools of the state went up. Education officials believe that many parents now prefer English-medium schools. To win children back, the government has started English-medium sections this year in 500 of its 12,000 primary schools.",
      "राज्य के सरकारी प्राथमिक स्कूलों में कक्षा 1 में दाखिल बच्चों की संख्या 2022 में 3.2 लाख से घटकर 2024 में 2.8 लाख रह गई। इसी अवधि में राज्य के निजी स्कूलों में कक्षा 1 के दाखिले बढ़े। शिक्षा अधिकारियों का मानना है कि अब बहुत से माता-पिता अंग्रेज़ी माध्यम के स्कूल पसंद करते हैं। बच्चों को वापस लाने के लिए सरकार ने इस वर्ष अपने 12,000 प्राथमिक स्कूलों में से 500 में अंग्रेज़ी माध्यम के वर्ग शुरू किए हैं।",
      "ਰਾਜ ਦੇ ਸਰਕਾਰੀ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਪਹਿਲੀ ਜਮਾਤ ਵਿੱਚ ਦਾਖ਼ਲ ਬੱਚਿਆਂ ਦੀ ਗਿਣਤੀ 2022 ਵਿੱਚ 3.2 ਲੱਖ ਤੋਂ ਘਟ ਕੇ 2024 ਵਿੱਚ 2.8 ਲੱਖ ਰਹਿ ਗਈ। ਇਸੇ ਸਮੇਂ ਦੌਰਾਨ ਰਾਜ ਦੇ ਨਿੱਜੀ ਸਕੂਲਾਂ ਵਿੱਚ ਪਹਿਲੀ ਜਮਾਤ ਦੇ ਦਾਖ਼ਲੇ ਵਧੇ। ਸਿੱਖਿਆ ਅਧਿਕਾਰੀਆਂ ਦਾ ਮੰਨਣਾ ਹੈ ਕਿ ਹੁਣ ਬਹੁਤ ਸਾਰੇ ਮਾਪੇ ਅੰਗਰੇਜ਼ੀ ਮਾਧਿਅਮ ਵਾਲੇ ਸਕੂਲ ਪਸੰਦ ਕਰਦੇ ਹਨ। ਬੱਚਿਆਂ ਨੂੰ ਵਾਪਸ ਲਿਆਉਣ ਲਈ ਸਰਕਾਰ ਨੇ ਇਸ ਸਾਲ ਆਪਣੇ 12,000 ਪ੍ਰਾਇਮਰੀ ਸਕੂਲਾਂ ਵਿੱਚੋਂ 500 ਵਿੱਚ ਅੰਗਰੇਜ਼ੀ ਮਾਧਿਅਮ ਦੇ ਵਰਗ ਸ਼ੁਰੂ ਕੀਤੇ ਹਨ।",
    ),
    choices: [
      {
        text: t(
          "Class 1 enrolment in the government primary schools of the state fell by 40,000 between 2022 and 2024.",
          "2022 से 2024 के बीच राज्य के सरकारी प्राथमिक स्कूलों में कक्षा 1 के दाखिले 40,000 घटे।",
          "2022 ਤੋਂ 2024 ਵਿਚਕਾਰ ਰਾਜ ਦੇ ਸਰਕਾਰੀ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਪਹਿਲੀ ਜਮਾਤ ਦੇ ਦਾਖ਼ਲੇ 40,000 ਘਟੇ।",
        ),
        follows: true,
        why: t(
          "3.2 lakh minus 2.8 lakh is 0.4 lakh, which is 40,000.",
          "3.2 लाख में से 2.8 लाख घटाने पर 0.4 लाख बचते हैं, जो 40,000 के बराबर है।",
          "3.2 ਲੱਖ ਵਿੱਚੋਂ 2.8 ਲੱਖ ਘਟਾਉਣ ਤੇ 0.4 ਲੱਖ ਬਚਦੇ ਹਨ, ਜੋ 40,000 ਦੇ ਬਰਾਬਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "The children who left government schools joined private schools in the state.",
          "सरकारी स्कूल छोड़ने वाले बच्चे राज्य के निजी स्कूलों में दाखिल हुए।",
          "ਸਰਕਾਰੀ ਸਕੂਲ ਛੱਡਣ ਵਾਲੇ ਬੱਚੇ ਰਾਜ ਦੇ ਨਿੱਜੀ ਸਕੂਲਾਂ ਵਿੱਚ ਦਾਖ਼ਲ ਹੋਏ।",
        ),
        follows: false,
        why: t(
          "The passage gives two separate trends; it does not say that the same children moved from one kind of school to the other.",
          "गद्यांश दो अलग-अलग रुझान बताता है; यह नहीं कहता कि वही बच्चे एक तरह के स्कूल से दूसरे में गए।",
          "ਪੈਰਾ ਦੋ ਵੱਖ-ਵੱਖ ਰੁਝਾਨ ਦੱਸਦਾ ਹੈ; ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਉਹੀ ਬੱਚੇ ਇੱਕ ਕਿਸਮ ਦੇ ਸਕੂਲ ਤੋਂ ਦੂਜੇ ਵਿੱਚ ਗਏ।",
        ),
      },
      {
        text: t(
          "All government primary schools in the state now have English-medium sections.",
          "राज्य के सभी सरकारी प्राथमिक स्कूलों में अब अंग्रेज़ी माध्यम के वर्ग हैं।",
          "ਰਾਜ ਦੇ ਸਾਰੇ ਸਰਕਾਰੀ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਹੁਣ ਅੰਗਰੇਜ਼ੀ ਮਾਧਿਅਮ ਦੇ ਵਰਗ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Such sections have been started in only 500 of the 12,000 government primary schools.",
          "ऐसे वर्ग 12,000 सरकारी प्राथमिक स्कूलों में से केवल 500 में शुरू हुए हैं।",
          "ਅਜਿਹੇ ਵਰਗ 12,000 ਸਰਕਾਰੀ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ 500 ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਏ ਹਨ।",
        ),
      },
      {
        text: t(
          "Parents prefer private schools because private schools give a better education.",
          "माता-पिता निजी स्कूल इसलिए पसंद करते हैं क्योंकि वहाँ बेहतर शिक्षा मिलती है।",
          "ਮਾਪੇ ਨਿੱਜੀ ਸਕੂਲ ਇਸ ਲਈ ਪਸੰਦ ਕਰਦੇ ਹਨ ਕਿਉਂਕਿ ਉੱਥੇ ਵਧੀਆ ਸਿੱਖਿਆ ਮਿਲਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The passage reports only the officials' view about English medium; it says nothing about the quality of education.",
          "गद्यांश केवल अंग्रेज़ी माध्यम के बारे में अधिकारियों की राय बताता है; शिक्षा की गुणवत्ता के बारे में कुछ नहीं कहता।",
          "ਪੈਰਾ ਸਿਰਫ਼ ਅੰਗਰੇਜ਼ੀ ਮਾਧਿਅਮ ਬਾਰੇ ਅਧਿਕਾਰੀਆਂ ਦੀ ਰਾਇ ਦੱਸਦਾ ਹੈ; ਸਿੱਖਿਆ ਦੇ ਮਿਆਰ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "Class 1 enrolment in government schools will rise next year because of the new sections.",
          "नए वर्गों के कारण अगले वर्ष सरकारी स्कूलों में कक्षा 1 के दाखिले बढ़ेंगे।",
          "ਨਵੇਂ ਵਰਗਾਂ ਕਾਰਨ ਅਗਲੇ ਸਾਲ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਪਹਿਲੀ ਜਮਾਤ ਦੇ ਦਾਖ਼ਲੇ ਵਧਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The sections were started to win children back, but the passage does not say that enrolment will actually rise.",
          "वर्ग बच्चों को वापस लाने के लिए शुरू किए गए, पर गद्यांश यह नहीं कहता कि दाखिले सच में बढ़ेंगे।",
          "ਵਰਗ ਬੱਚਿਆਂ ਨੂੰ ਵਾਪਸ ਲਿਆਉਣ ਲਈ ਸ਼ੁਰੂ ਕੀਤੇ ਗਏ, ਪਰ ਪੈਰਾ ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਦਾਖ਼ਲੇ ਸੱਚਮੁੱਚ ਵਧਣਗੇ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL009-SMALL-BUSINESS-CREDIT",
    ql: "STC-QL-009",
    difficulty: "HARD",
    passage: t(
      "Small businesses in India often find it hard to get bank loans because they cannot offer property as security. Under a government guarantee scheme, banks can lend up to 5 crore rupees to such businesses without asking for security, and the scheme covers most of the loss if a loan is not repaid. In the last financial year, the amount lent under the scheme rose by 40 per cent. Yet most of these loans went to businesses that already had a loan from the same bank. First-time borrowers still find it difficult to get credit.",
      "भारत में छोटे व्यवसायों को अक्सर बैंक ऋण पाने में कठिनाई होती है, क्योंकि वे ज़मानत के रूप में संपत्ति नहीं दे पाते। एक सरकारी गारंटी योजना के तहत बैंक ऐसे व्यवसायों को बिना ज़मानत माँगे 5 करोड़ रुपये तक का ऋण दे सकते हैं, और ऋण न लौटाए जाने पर योजना नुकसान के अधिकांश हिस्से की भरपाई करती है। पिछले वित्त वर्ष में इस योजना के तहत दी गई ऋण राशि 40 प्रतिशत बढ़ी। फिर भी इनमें से अधिकतर ऋण उन व्यवसायों को मिले जिनका उसी बैंक से पहले से ऋण चल रहा था। पहली बार ऋण लेने वालों को अब भी ऋण पाने में कठिनाई होती है।",
      "ਭਾਰਤ ਵਿੱਚ ਛੋਟੇ ਕਾਰੋਬਾਰਾਂ ਨੂੰ ਅਕਸਰ ਬੈਂਕ ਕਰਜ਼ਾ ਲੈਣ ਵਿੱਚ ਮੁਸ਼ਕਲ ਆਉਂਦੀ ਹੈ, ਕਿਉਂਕਿ ਉਹ ਜ਼ਮਾਨਤ ਵਜੋਂ ਜਾਇਦਾਦ ਨਹੀਂ ਦੇ ਸਕਦੇ। ਇੱਕ ਸਰਕਾਰੀ ਗਾਰੰਟੀ ਯੋਜਨਾ ਅਧੀਨ ਬੈਂਕ ਅਜਿਹੇ ਕਾਰੋਬਾਰਾਂ ਨੂੰ ਬਿਨਾਂ ਜ਼ਮਾਨਤ ਮੰਗੇ 5 ਕਰੋੜ ਰੁਪਏ ਤੱਕ ਦਾ ਕਰਜ਼ਾ ਦੇ ਸਕਦੇ ਹਨ, ਅਤੇ ਕਰਜ਼ਾ ਨਾ ਮੋੜੇ ਜਾਣ ਤੇ ਯੋਜਨਾ ਨੁਕਸਾਨ ਦੇ ਬਹੁਤੇ ਹਿੱਸੇ ਦੀ ਭਰਪਾਈ ਕਰਦੀ ਹੈ। ਪਿਛਲੇ ਵਿੱਤੀ ਸਾਲ ਵਿੱਚ ਇਸ ਯੋਜਨਾ ਅਧੀਨ ਦਿੱਤੀ ਗਈ ਕਰਜ਼ੇ ਦੀ ਰਕਮ 40 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ। ਫਿਰ ਵੀ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਬਹੁਤੇ ਕਰਜ਼ੇ ਉਨ੍ਹਾਂ ਕਾਰੋਬਾਰਾਂ ਨੂੰ ਮਿਲੇ ਜਿਨ੍ਹਾਂ ਦਾ ਉਸੇ ਬੈਂਕ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਕਰਜ਼ਾ ਚੱਲ ਰਿਹਾ ਸੀ। ਪਹਿਲੀ ਵਾਰ ਕਰਜ਼ਾ ਲੈਣ ਵਾਲਿਆਂ ਨੂੰ ਅਜੇ ਵੀ ਕਰਜ਼ਾ ਮਿਲਣ ਵਿੱਚ ਮੁਸ਼ਕਲ ਆਉਂਦੀ ਹੈ।",
    ),
    choices: [
      {
        text: t(
          "Under the scheme, a bank can lend 3 crore rupees to a small business without asking for security.",
          "योजना के तहत कोई बैंक किसी छोटे व्यवसाय को बिना ज़मानत माँगे 3 करोड़ रुपये का ऋण दे सकता है।",
          "ਯੋਜਨਾ ਅਧੀਨ ਕੋਈ ਬੈਂਕ ਕਿਸੇ ਛੋਟੇ ਕਾਰੋਬਾਰ ਨੂੰ ਬਿਨਾਂ ਜ਼ਮਾਨਤ ਮੰਗੇ 3 ਕਰੋੜ ਰੁਪਏ ਦਾ ਕਰਜ਼ਾ ਦੇ ਸਕਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The scheme allows loans 'up to 5 crore rupees' without security, and 3 crore rupees is within that limit.",
          "योजना बिना ज़मानत '5 करोड़ रुपये तक' के ऋण की अनुमति देती है, और 3 करोड़ रुपये इसी सीमा के भीतर है।",
          "ਯੋਜਨਾ ਬਿਨਾਂ ਜ਼ਮਾਨਤ '5 ਕਰੋੜ ਰੁਪਏ ਤੱਕ' ਦੇ ਕਰਜ਼ੇ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦੀ ਹੈ, ਅਤੇ 3 ਕਰੋੜ ਰੁਪਏ ਇਸੇ ਹੱਦ ਦੇ ਅੰਦਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "Banks suffer no loss at all when a loan given under the scheme is not repaid.",
          "योजना के तहत दिया गया ऋण न लौटाए जाने पर बैंकों को कोई भी नुकसान नहीं होता।",
          "ਯੋਜਨਾ ਅਧੀਨ ਦਿੱਤਾ ਕਰਜ਼ਾ ਨਾ ਮੋੜੇ ਜਾਣ ਤੇ ਬੈਂਕਾਂ ਨੂੰ ਕੋਈ ਵੀ ਨੁਕਸਾਨ ਨਹੀਂ ਹੁੰਦਾ।",
        ),
        follows: false,
        why: t(
          "The scheme covers 'most of the loss', which means part of the loss still falls on the bank.",
          "योजना 'नुकसान के अधिकांश हिस्से' की भरपाई करती है, यानी नुकसान का कुछ हिस्सा फिर भी बैंक पर पड़ता है।",
          "ਯੋਜਨਾ 'ਨੁਕਸਾਨ ਦੇ ਬਹੁਤੇ ਹਿੱਸੇ' ਦੀ ਭਰਪਾਈ ਕਰਦੀ ਹੈ, ਭਾਵ ਨੁਕਸਾਨ ਦਾ ਕੁਝ ਹਿੱਸਾ ਫਿਰ ਵੀ ਬੈਂਕ ਉੱਤੇ ਪੈਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Not a single first-time borrower got a loan under the scheme in the last financial year.",
          "पिछले वित्त वर्ष में पहली बार ऋण लेने वाले किसी भी व्यक्ति को योजना के तहत ऋण नहीं मिला।",
          "ਪਿਛਲੇ ਵਿੱਤੀ ਸਾਲ ਵਿੱਚ ਪਹਿਲੀ ਵਾਰ ਕਰਜ਼ਾ ਲੈਣ ਵਾਲੇ ਕਿਸੇ ਨੂੰ ਵੀ ਯੋਜਨਾ ਅਧੀਨ ਕਰਜ਼ਾ ਨਹੀਂ ਮਿਲਿਆ।",
        ),
        follows: false,
        why: t(
          "'Most' of the loans went to existing borrowers, which leaves room for some first-time borrowers to have got loans.",
          "'अधिकतर' ऋण पुराने कर्ज़दारों को मिले, इसलिए कुछ ऋण पहली बार लेने वालों को भी मिले हो सकते हैं।",
          "'ਬਹੁਤੇ' ਕਰਜ਼ੇ ਪੁਰਾਣੇ ਕਰਜ਼ਦਾਰਾਂ ਨੂੰ ਮਿਲੇ, ਇਸ ਲਈ ਕੁਝ ਕਰਜ਼ੇ ਪਹਿਲੀ ਵਾਰ ਲੈਣ ਵਾਲਿਆਂ ਨੂੰ ਵੀ ਮਿਲੇ ਹੋ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Loans under the scheme made up 40 per cent of all bank loans to small businesses last year.",
          "पिछले वर्ष छोटे व्यवसायों को दिए गए सभी बैंक ऋणों में से 40 प्रतिशत इस योजना के तहत थे।",
          "ਪਿਛਲੇ ਸਾਲ ਛੋਟੇ ਕਾਰੋਬਾਰਾਂ ਨੂੰ ਦਿੱਤੇ ਗਏ ਸਾਰੇ ਬੈਂਕ ਕਰਜ਼ਿਆਂ ਵਿੱਚੋਂ 40 ਪ੍ਰਤੀਸ਼ਤ ਇਸ ਯੋਜਨਾ ਅਧੀਨ ਸਨ।",
        ),
        follows: false,
        why: t(
          "The 40 per cent figure is the rise in the amount lent under the scheme, not its share of all loans.",
          "40 प्रतिशत का आँकड़ा योजना के तहत दी गई राशि में बढ़ोतरी है, सभी ऋणों में उसका हिस्सा नहीं।",
          "40 ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਅੰਕੜਾ ਯੋਜਨਾ ਅਧੀਨ ਦਿੱਤੀ ਰਕਮ ਵਿੱਚ ਵਾਧਾ ਹੈ, ਸਾਰੇ ਕਰਜ਼ਿਆਂ ਵਿੱਚ ਉਸ ਦਾ ਹਿੱਸਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The scheme has solved the problem of credit for small businesses.",
          "इस योजना ने छोटे व्यवसायों के लिए ऋण की समस्या हल कर दी है।",
          "ਇਸ ਯੋਜਨਾ ਨੇ ਛੋਟੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਕਰਜ਼ੇ ਦੀ ਸਮੱਸਿਆ ਹੱਲ ਕਰ ਦਿੱਤੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The passage says first-time borrowers still find it difficult to get credit, so the problem has not been solved.",
          "गद्यांश कहता है कि पहली बार ऋण लेने वालों को अब भी कठिनाई होती है, इसलिए समस्या हल नहीं हुई है।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਪਹਿਲੀ ਵਾਰ ਕਰਜ਼ਾ ਲੈਣ ਵਾਲਿਆਂ ਨੂੰ ਅਜੇ ਵੀ ਮੁਸ਼ਕਲ ਆਉਂਦੀ ਹੈ, ਇਸ ਲਈ ਸਮੱਸਿਆ ਹੱਲ ਨਹੀਂ ਹੋਈ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL009-GROUNDWATER",
    ql: "STC-QL-009",
    difficulty: "HARD",
    passage: t(
      "Punjab draws much more groundwater each year than rain and rivers put back into the ground. In 2023, 117 of the state's 153 blocks were declared over-exploited, which means that water there was being drawn faster than it was being recharged. Paddy, a crop that needs a large amount of water, is grown on about 31 lakh hectares in the state. The government offers 7,000 rupees per acre to farmers who shift from paddy to other crops, but only a small area has shifted so far. Experts warn that if the present rate of drawing continues, several blocks may run out of usable groundwater within twenty years.",
      "पंजाब हर वर्ष जितना भूजल निकालता है, वर्षा और नदियाँ उससे कहीं कम पानी ज़मीन में वापस पहुँचाती हैं। 2023 में राज्य के 153 विकास खंडों में से 117 को अति-दोहित घोषित किया गया, जिसका अर्थ है कि वहाँ पानी जितनी तेज़ी से भर रहा था, उससे अधिक तेज़ी से निकाला जा रहा था। धान, जिसे बहुत अधिक पानी चाहिए, राज्य में लगभग 31 लाख हेक्टेयर में उगाया जाता है। सरकार धान छोड़कर दूसरी फ़सलें अपनाने वाले किसानों को 7,000 रुपये प्रति एकड़ देती है, पर अब तक बहुत कम क्षेत्र ही दूसरी फ़सलों की ओर गया है। विशेषज्ञ चेतावनी देते हैं कि यदि पानी निकालने की वर्तमान दर जारी रही, तो बीस वर्षों के भीतर कई विकास खंडों में उपयोग लायक भूजल समाप्त हो सकता है।",
      "ਪੰਜਾਬ ਹਰ ਸਾਲ ਜਿੰਨਾ ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਕੱਢਦਾ ਹੈ, ਮੀਂਹ ਅਤੇ ਦਰਿਆ ਉਸ ਨਾਲੋਂ ਕਿਤੇ ਘੱਟ ਪਾਣੀ ਧਰਤੀ ਵਿੱਚ ਵਾਪਸ ਪਹੁੰਚਾਉਂਦੇ ਹਨ। 2023 ਵਿੱਚ ਰਾਜ ਦੇ 153 ਬਲਾਕਾਂ ਵਿੱਚੋਂ 117 ਨੂੰ ਹੱਦੋਂ ਵੱਧ ਸ਼ੋਸ਼ਿਤ ਐਲਾਨਿਆ ਗਿਆ, ਜਿਸ ਦਾ ਅਰਥ ਹੈ ਕਿ ਉੱਥੇ ਪਾਣੀ ਜਿੰਨੀ ਤੇਜ਼ੀ ਨਾਲ ਭਰ ਰਿਹਾ ਸੀ, ਉਸ ਨਾਲੋਂ ਵੱਧ ਤੇਜ਼ੀ ਨਾਲ ਕੱਢਿਆ ਜਾ ਰਿਹਾ ਸੀ। ਝੋਨਾ, ਜਿਸ ਨੂੰ ਬਹੁਤ ਜ਼ਿਆਦਾ ਪਾਣੀ ਚਾਹੀਦਾ ਹੈ, ਰਾਜ ਵਿੱਚ ਲਗਭਗ 31 ਲੱਖ ਹੈਕਟੇਅਰ ਵਿੱਚ ਉਗਾਇਆ ਜਾਂਦਾ ਹੈ। ਸਰਕਾਰ ਝੋਨਾ ਛੱਡ ਕੇ ਹੋਰ ਫ਼ਸਲਾਂ ਅਪਣਾਉਣ ਵਾਲੇ ਕਿਸਾਨਾਂ ਨੂੰ 7,000 ਰੁਪਏ ਪ੍ਰਤੀ ਏਕੜ ਦਿੰਦੀ ਹੈ, ਪਰ ਹੁਣ ਤੱਕ ਬਹੁਤ ਘੱਟ ਰਕਬਾ ਹੀ ਹੋਰ ਫ਼ਸਲਾਂ ਵੱਲ ਗਿਆ ਹੈ। ਮਾਹਿਰ ਚਿਤਾਵਨੀ ਦਿੰਦੇ ਹਨ ਕਿ ਜੇ ਪਾਣੀ ਕੱਢਣ ਦੀ ਮੌਜੂਦਾ ਦਰ ਜਾਰੀ ਰਹੀ, ਤਾਂ ਵੀਹ ਸਾਲਾਂ ਦੇ ਅੰਦਰ ਕਈ ਬਲਾਕਾਂ ਵਿੱਚ ਵਰਤੋਂ ਯੋਗ ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਖ਼ਤਮ ਹੋ ਸਕਦਾ ਹੈ।",
    ),
    choices: [
      {
        text: t(
          "In 2023, more than two-thirds of Punjab's blocks were declared over-exploited.",
          "2023 में पंजाब के दो-तिहाई से अधिक विकास खंड अति-दोहित घोषित किए गए।",
          "2023 ਵਿੱਚ ਪੰਜਾਬ ਦੇ ਦੋ-ਤਿਹਾਈ ਤੋਂ ਵੱਧ ਬਲਾਕ ਹੱਦੋਂ ਵੱਧ ਸ਼ੋਸ਼ਿਤ ਐਲਾਨੇ ਗਏ।",
        ),
        follows: true,
        why: t(
          "Two-thirds of 153 is 102, and 117 blocks is more than 102.",
          "153 का दो-तिहाई 102 है, और 117 विकास खंड 102 से अधिक हैं।",
          "153 ਦਾ ਦੋ-ਤਿਹਾਈ 102 ਹੈ, ਅਤੇ 117 ਬਲਾਕ 102 ਤੋਂ ਵੱਧ ਹਨ।",
        ),
      },
      {
        text: t(
          "In 2023, the remaining 36 blocks of Punjab had no groundwater problem at all.",
          "2023 में पंजाब के बाकी 36 विकास खंडों में भूजल की कोई समस्या नहीं थी।",
          "2023 ਵਿੱਚ ਪੰਜਾਬ ਦੇ ਬਾਕੀ 36 ਬਲਾਕਾਂ ਵਿੱਚ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦੀ ਕੋਈ ਸਮੱਸਿਆ ਨਹੀਂ ਸੀ।",
        ),
        follows: false,
        why: t(
          "153 minus 117 leaves 36 blocks that were not declared over-exploited, but the passage does not say they had no problem at all.",
          "153 में से 117 घटाने पर 36 विकास खंड बचते हैं जो अति-दोहित घोषित नहीं हुए, पर गद्यांश यह नहीं कहता कि वहाँ कोई समस्या ही नहीं थी।",
          "153 ਵਿੱਚੋਂ 117 ਘਟਾਉਣ ਤੇ 36 ਬਲਾਕ ਬਚਦੇ ਹਨ ਜੋ ਹੱਦੋਂ ਵੱਧ ਸ਼ੋਸ਼ਿਤ ਨਹੀਂ ਐਲਾਨੇ ਗਏ, ਪਰ ਪੈਰਾ ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਉੱਥੇ ਕੋਈ ਸਮੱਸਿਆ ਹੀ ਨਹੀਂ ਸੀ।",
        ),
      },
      {
        text: t(
          "Several blocks of Punjab will run out of usable groundwater within twenty years.",
          "बीस वर्षों के भीतर पंजाब के कई विकास खंडों में उपयोग लायक भूजल समाप्त हो जाएगा।",
          "ਵੀਹ ਸਾਲਾਂ ਦੇ ਅੰਦਰ ਪੰਜਾਬ ਦੇ ਕਈ ਬਲਾਕਾਂ ਵਿੱਚ ਵਰਤੋਂ ਯੋਗ ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਖ਼ਤਮ ਹੋ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Experts say this 'may' happen, and only 'if the present rate continues'; the passage does not say it will surely happen.",
          "विशेषज्ञ कहते हैं कि ऐसा 'हो सकता है', और वह भी 'यदि वर्तमान दर जारी रही'; गद्यांश यह नहीं कहता कि ऐसा निश्चित रूप से होगा।",
          "ਮਾਹਿਰ ਕਹਿੰਦੇ ਹਨ ਕਿ ਅਜਿਹਾ 'ਹੋ ਸਕਦਾ ਹੈ', ਅਤੇ ਉਹ ਵੀ 'ਜੇ ਮੌਜੂਦਾ ਦਰ ਜਾਰੀ ਰਹੀ'; ਪੈਰਾ ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਅਜਿਹਾ ਪੱਕਾ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Farmers who shift from paddy to other crops get 7,000 rupees per hectare.",
          "धान छोड़कर दूसरी फ़सलें अपनाने वाले किसानों को 7,000 रुपये प्रति हेक्टेयर मिलते हैं।",
          "ਝੋਨਾ ਛੱਡ ਕੇ ਹੋਰ ਫ਼ਸਲਾਂ ਅਪਣਾਉਣ ਵਾਲੇ ਕਿਸਾਨਾਂ ਨੂੰ 7,000 ਰੁਪਏ ਪ੍ਰਤੀ ਹੈਕਟੇਅਰ ਮਿਲਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The passage gives the amount as 7,000 rupees 'per acre', not per hectare.",
          "गद्यांश में राशि 7,000 रुपये 'प्रति एकड़' बताई गई है, प्रति हेक्टेयर नहीं।",
          "ਪੈਰੇ ਵਿੱਚ ਰਕਮ 7,000 ਰੁਪਏ 'ਪ੍ਰਤੀ ਏਕੜ' ਦੱਸੀ ਗਈ ਹੈ, ਪ੍ਰਤੀ ਹੈਕਟੇਅਰ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Most farmers have not shifted from paddy because the amount offered is too low.",
          "अधिकतर किसानों ने धान इसलिए नहीं छोड़ा क्योंकि दी जाने वाली राशि बहुत कम है।",
          "ਬਹੁਤੇ ਕਿਸਾਨਾਂ ਨੇ ਝੋਨਾ ਇਸ ਲਈ ਨਹੀਂ ਛੱਡਿਆ ਕਿਉਂਕਿ ਦਿੱਤੀ ਜਾਣ ਵਾਲੀ ਰਕਮ ਬਹੁਤ ਘੱਟ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The passage says only that a small area has shifted so far; it gives no reason for it.",
          "गद्यांश केवल इतना कहता है कि अब तक कम क्षेत्र ही दूसरी फ़सलों की ओर गया है; इसका कोई कारण नहीं बताता।",
          "ਪੈਰਾ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਹੁਣ ਤੱਕ ਥੋੜ੍ਹਾ ਰਕਬਾ ਹੀ ਹੋਰ ਫ਼ਸਲਾਂ ਵੱਲ ਗਿਆ ਹੈ; ਇਸ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਦਾ।",
        ),
      },
    ],
  },
  {
    id: "STC2-QL009-CITY-BUSES",
    ql: "STC-QL-009",
    difficulty: "HARD",
    passage: t(
      "Ludhiana's city bus service had 120 buses in 2019, but only 45 of them are on the road today because the rest need repairs. As a result, most commuters depend on auto-rickshaws and their own two-wheelers. The municipal corporation has approved the purchase of 100 electric buses, of which the Union government will pay for 60 and the corporation for the rest. The first 25 of these buses are expected to arrive by March, but no date has been fixed for the others. Officials admit that charging depots for the buses have not yet been built.",
      "लुधियाना की शहरी बस सेवा के पास 2019 में 120 बसें थीं, पर आज उनमें से केवल 45 ही सड़क पर हैं क्योंकि बाकी बसों को मरम्मत की ज़रूरत है। इसी कारण अधिकतर यात्री ऑटो-रिक्शा और अपने दोपहिया वाहनों पर निर्भर हैं। नगर निगम ने बिजली से चलने वाली 100 बसें खरीदने को मंज़ूरी दी है, जिनमें से 60 का खर्च केंद्र सरकार उठाएगी और बाकी का नगर निगम। इनमें से पहली 25 बसें मार्च तक आने की उम्मीद है, पर बाकी बसों के लिए कोई तिथि तय नहीं हुई है। अधिकारी मानते हैं कि इन बसों के लिए चार्जिंग डिपो अभी तक नहीं बने हैं।",
      "ਲੁਧਿਆਣੇ ਦੀ ਸ਼ਹਿਰੀ ਬੱਸ ਸੇਵਾ ਕੋਲ 2019 ਵਿੱਚ 120 ਬੱਸਾਂ ਸਨ, ਪਰ ਅੱਜ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ 45 ਹੀ ਸੜਕ ਉੱਤੇ ਹਨ ਕਿਉਂਕਿ ਬਾਕੀ ਬੱਸਾਂ ਨੂੰ ਮੁਰੰਮਤ ਦੀ ਲੋੜ ਹੈ। ਇਸੇ ਕਾਰਨ ਬਹੁਤੇ ਯਾਤਰੀ ਆਟੋ-ਰਿਕਸ਼ਿਆਂ ਅਤੇ ਆਪਣੇ ਦੋਪਹੀਆ ਵਾਹਨਾਂ ਉੱਤੇ ਨਿਰਭਰ ਹਨ। ਨਗਰ ਨਿਗਮ ਨੇ ਬਿਜਲੀ ਨਾਲ ਚੱਲਣ ਵਾਲੀਆਂ 100 ਬੱਸਾਂ ਖ਼ਰੀਦਣ ਨੂੰ ਮਨਜ਼ੂਰੀ ਦਿੱਤੀ ਹੈ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ 60 ਦਾ ਖ਼ਰਚਾ ਕੇਂਦਰ ਸਰਕਾਰ ਚੁੱਕੇਗੀ ਅਤੇ ਬਾਕੀ ਦਾ ਨਗਰ ਨਿਗਮ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਪਹਿਲੀਆਂ 25 ਬੱਸਾਂ ਮਾਰਚ ਤੱਕ ਆਉਣ ਦੀ ਉਮੀਦ ਹੈ, ਪਰ ਬਾਕੀ ਬੱਸਾਂ ਲਈ ਕੋਈ ਤਰੀਕ ਤੈਅ ਨਹੀਂ ਹੋਈ। ਅਧਿਕਾਰੀ ਮੰਨਦੇ ਹਨ ਕਿ ਇਨ੍ਹਾਂ ਬੱਸਾਂ ਲਈ ਚਾਰਜਿੰਗ ਡਿਪੋ ਅਜੇ ਤੱਕ ਨਹੀਂ ਬਣੇ।",
    ),
    choices: [
      {
        text: t(
          "The municipal corporation will pay for 40 of the 100 electric buses.",
          "नगर निगम 100 बिजली बसों में से 40 का खर्च उठाएगा।",
          "ਨਗਰ ਨਿਗਮ 100 ਬਿਜਲਈ ਬੱਸਾਂ ਵਿੱਚੋਂ 40 ਦਾ ਖ਼ਰਚਾ ਚੁੱਕੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The Union government pays for 60 and the corporation 'for the rest', and 100 minus 60 is 40.",
          "60 बसों का खर्च केंद्र सरकार और 'बाकी का' नगर निगम उठाएगा, और 100 में से 60 घटाने पर 40 बचते हैं।",
          "60 ਬੱਸਾਂ ਦਾ ਖ਼ਰਚਾ ਕੇਂਦਰ ਸਰਕਾਰ ਅਤੇ 'ਬਾਕੀ ਦਾ' ਨਗਰ ਨਿਗਮ ਚੁੱਕੇਗਾ, ਅਤੇ 100 ਵਿੱਚੋਂ 60 ਘਟਾਉਣ ਤੇ 40 ਬਚਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Ludhiana will have 70 city buses on the road by March.",
          "मार्च तक लुधियाना में 70 शहरी बसें सड़क पर होंगी।",
          "ਮਾਰਚ ਤੱਕ ਲੁਧਿਆਣੇ ਵਿੱਚ 70 ਸ਼ਹਿਰੀ ਬੱਸਾਂ ਸੜਕ ਉੱਤੇ ਹੋਣਗੀਆਂ।",
        ),
        follows: false,
        why: t(
          "45 plus 25 is 70, but the 25 buses are only 'expected' by March, and the passage does not say the 45 old buses will stay on the road.",
          "45 और 25 मिलाकर 70 होते हैं, पर 25 बसें मार्च तक केवल 'आने की उम्मीद' है, और यह भी नहीं कहा गया कि 45 पुरानी बसें सड़क पर बनी रहेंगी।",
          "45 ਅਤੇ 25 ਮਿਲਾ ਕੇ 70 ਬਣਦੇ ਹਨ, ਪਰ 25 ਬੱਸਾਂ ਮਾਰਚ ਤੱਕ ਸਿਰਫ਼ 'ਆਉਣ ਦੀ ਉਮੀਦ' ਹੈ, ਅਤੇ ਇਹ ਵੀ ਨਹੀਂ ਕਿਹਾ ਗਿਆ ਕਿ 45 ਪੁਰਾਣੀਆਂ ਬੱਸਾਂ ਸੜਕ ਉੱਤੇ ਬਣੀਆਂ ਰਹਿਣਗੀਆਂ।",
        ),
      },
      {
        text: t(
          "The 75 buses that need repairs will never return to the road.",
          "जिन 75 बसों को मरम्मत की ज़रूरत है, वे कभी सड़क पर वापस नहीं आएँगी।",
          "ਜਿਨ੍ਹਾਂ 75 ਬੱਸਾਂ ਨੂੰ ਮੁਰੰਮਤ ਦੀ ਲੋੜ ਹੈ, ਉਹ ਕਦੇ ਸੜਕ ਉੱਤੇ ਵਾਪਸ ਨਹੀਂ ਆਉਣਗੀਆਂ।",
        ),
        follows: false,
        why: t(
          "The passage says these buses need repairs, not that they can never be repaired; 'never' is added.",
          "गद्यांश कहता है कि इन बसों को मरम्मत की ज़रूरत है, यह नहीं कि उनकी मरम्मत कभी नहीं हो सकती; 'कभी नहीं' जोड़ा गया है।",
          "ਪੈਰਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਇਨ੍ਹਾਂ ਬੱਸਾਂ ਨੂੰ ਮੁਰੰਮਤ ਦੀ ਲੋੜ ਹੈ, ਇਹ ਨਹੀਂ ਕਿ ਉਨ੍ਹਾਂ ਦੀ ਮੁਰੰਮਤ ਕਦੇ ਨਹੀਂ ਹੋ ਸਕਦੀ; 'ਕਦੇ ਨਹੀਂ' ਜੋੜਿਆ ਗਿਆ ਹੈ।",
        ),
      },
      {
        text: t(
          "Charging depots for the electric buses are now being built in Ludhiana.",
          "लुधियाना में बिजली बसों के लिए चार्जिंग डिपो अभी बनाए जा रहे हैं।",
          "ਲੁਧਿਆਣੇ ਵਿੱਚ ਬਿਜਲਈ ਬੱਸਾਂ ਲਈ ਚਾਰਜਿੰਗ ਡਿਪੋ ਹੁਣ ਬਣਾਏ ਜਾ ਰਹੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The passage says only that the depots 'have not yet been built'; it does not say that work on them has started.",
          "गद्यांश केवल इतना कहता है कि डिपो 'अभी तक नहीं बने हैं'; यह नहीं कहता कि उनका काम शुरू हो गया है।",
          "ਪੈਰਾ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦਾ ਹੈ ਕਿ ਡਿਪੋ 'ਅਜੇ ਤੱਕ ਨਹੀਂ ਬਣੇ'; ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ਉਨ੍ਹਾਂ ਦਾ ਕੰਮ ਸ਼ੁਰੂ ਹੋ ਗਿਆ ਹੈ।",
        ),
      },
      {
        text: t(
          "Most commuters use auto-rickshaws because auto-rickshaws are cheaper than buses.",
          "अधिकतर यात्री ऑटो-रिक्शा का उपयोग इसलिए करते हैं क्योंकि वह बसों से सस्ता है।",
          "ਬਹੁਤੇ ਯਾਤਰੀ ਆਟੋ-ਰਿਕਸ਼ਾ ਇਸ ਲਈ ਵਰਤਦੇ ਹਨ ਕਿਉਂਕਿ ਉਹ ਬੱਸਾਂ ਨਾਲੋਂ ਸਸਤਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The passage links this to the shortage of buses on the road; fares are never mentioned.",
          "गद्यांश इसे सड़क पर बसों की कमी से जोड़ता है; किराए का कहीं उल्लेख नहीं है।",
          "ਪੈਰਾ ਇਸ ਨੂੰ ਸੜਕ ਉੱਤੇ ਬੱਸਾਂ ਦੀ ਘਾਟ ਨਾਲ ਜੋੜਦਾ ਹੈ; ਕਿਰਾਏ ਦਾ ਕਿਤੇ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
];
