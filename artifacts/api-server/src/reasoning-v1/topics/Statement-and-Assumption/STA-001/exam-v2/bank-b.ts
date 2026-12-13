/** Statement & Assumption exam-v2 bank B: STA-QL-004 (predictions, plans, cause-effect), STA-QL-005 (advertisements, appeals), STA-QL-006 (surveys, comparisons, evidence). */
import type { StaV2Item } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const STA_V2_BANK_B: readonly StaV2Item[] = [
  /* ------------------------------------------------------------------ */
  /* STA-QL-004 Predictions, plans and cause-effect claims              */
  /* ------------------------------------------------------------------ */
  {
    id: "STA2-QL004-FLYOVER-JAMS",
    ql: "STA-QL-004",
    difficulty: "EASY",
    statement: t(
      "The traffic police chief of Ludhiana said, “The new flyover at Bharat Nagar Chowk will reduce traffic jams on Ferozepur Road.”",
      "लुधियाना के यातायात पुलिस प्रमुख ने कहा, “भारत नगर चौक पर बना नया फ्लाईओवर फ़िरोज़पुर रोड पर लगने वाले जाम को कम करेगा।”",
      "ਲੁਧਿਆਣਾ ਦੇ ਆਵਾਜਾਈ ਪੁਲਿਸ ਮੁਖੀ ਨੇ ਕਿਹਾ, “ਭਾਰਤ ਨਗਰ ਚੌਕ ਉੱਤੇ ਬਣਿਆ ਨਵਾਂ ਫਲਾਈਓਵਰ ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ ਉੱਤੇ ਲੱਗਣ ਵਾਲੇ ਜਾਮ ਨੂੰ ਘਟਾਏਗਾ।”",
    ),
    assumptions: [
      {
        text: t(
          "Traffic jams on Ferozepur Road are a problem at present.",
          "इस समय फ़िरोज़पुर रोड पर जाम की समस्या है।",
          "ਇਸ ਵੇਲੇ ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ ਉੱਤੇ ਜਾਮ ਦੀ ਸਮੱਸਿਆ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If there were no jams on Ferozepur Road, there would be nothing for the flyover to reduce.",
          "यदि फ़िरोज़पुर रोड पर जाम लगता ही न हो, तो फ्लाईओवर से उसे कम करने की बात बेकार होगी।",
          "ਜੇ ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ ਉੱਤੇ ਜਾਮ ਲੱਗਦਾ ਹੀ ਨਾ ਹੋਵੇ, ਤਾਂ ਫਲਾਈਓਵਰ ਨਾਲ ਉਸ ਨੂੰ ਘਟਾਉਣ ਦੀ ਗੱਲ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "A flyover at a busy crossing can help vehicles move more smoothly.",
          "व्यस्त चौक पर बना फ्लाईओवर वाहनों को आसानी से निकलने में मदद कर सकता है।",
          "ਭੀੜ ਵਾਲੇ ਚੌਕ ਉੱਤੇ ਬਣਿਆ ਫਲਾਈਓਵਰ ਵਾਹਨਾਂ ਨੂੰ ਸੌਖਿਆਂ ਲੰਘਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The chief expects fewer jams because of the flyover; if a flyover could not ease traffic, this claim would make no sense.",
          "प्रमुख फ्लाईओवर के कारण जाम कम होने की आशा करते हैं; यदि फ्लाईओवर यातायात को आसान न कर सके, तो यह दावा बेमतलब होगा।",
          "ਮੁਖੀ ਫਲਾਈਓਵਰ ਕਾਰਨ ਜਾਮ ਘਟਣ ਦੀ ਆਸ ਕਰਦੇ ਹਨ; ਜੇ ਫਲਾਈਓਵਰ ਆਵਾਜਾਈ ਨੂੰ ਸੌਖਾ ਨਾ ਕਰ ਸਕੇ, ਤਾਂ ਇਹ ਦਾਅਵਾ ਬੇਮਤਲਬ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "After the flyover opens, there will be no traffic jams anywhere in Ludhiana.",
          "फ्लाईओवर खुलने के बाद लुधियाना में कहीं भी जाम नहीं लगेगा।",
          "ਫਲਾਈਓਵਰ ਖੁੱਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਲੁਧਿਆਣਾ ਵਿੱਚ ਕਿਤੇ ਵੀ ਜਾਮ ਨਹੀਂ ਲੱਗੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The chief only says that jams on Ferozepur Road will reduce; no jams anywhere in the city is an extreme claim that is not needed.",
          "प्रमुख केवल इतना कहते हैं कि फ़िरोज़पुर रोड पर जाम कम होगा; पूरे शहर में कहीं जाम न लगना एक बढ़ा-चढ़ाकर किया गया दावा है, जिसकी ज़रूरत नहीं।",
          "ਮੁਖੀ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦੇ ਹਨ ਕਿ ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ ਉੱਤੇ ਜਾਮ ਘਟੇਗਾ; ਪੂਰੇ ਸ਼ਹਿਰ ਵਿੱਚ ਕਿਤੇ ਵੀ ਜਾਮ ਨਾ ਲੱਗਣਾ ਇੱਕ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤਾ ਦਾਅਵਾ ਹੈ, ਜਿਸ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The flyover was completed at a lower cost than planned.",
          "फ्लाईओवर तय लागत से कम खर्च में बनकर तैयार हुआ।",
          "ਫਲਾਈਓਵਰ ਮਿੱਥੀ ਲਾਗਤ ਨਾਲੋਂ ਘੱਟ ਖ਼ਰਚੇ ਵਿੱਚ ਬਣ ਕੇ ਤਿਆਰ ਹੋਇਆ।",
        ),
        implicit: false,
        why: t(
          "The cost of building the flyover has nothing to do with whether it will reduce jams.",
          "फ्लाईओवर बनाने की लागत का इस बात से कोई संबंध नहीं कि वह जाम कम करेगा या नहीं।",
          "ਫਲਾਈਓਵਰ ਬਣਾਉਣ ਦੀ ਲਾਗਤ ਦਾ ਇਸ ਗੱਲ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ ਕਿ ਉਹ ਜਾਮ ਘਟਾਏਗਾ ਜਾਂ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL004-SWEET-SHOP-OFFER",
    ql: "STA-QL-004",
    difficulty: "EASY",
    statement: t(
      "The owner of a sweet shop in Bathinda says, “Our sales will double this Diwali because we are giving a discount of 10 per cent on all sweets.”",
      "बठिंडा में मिठाई की एक दुकान के मालिक कहते हैं, “इस दीवाली हमारी बिक्री दोगुनी हो जाएगी, क्योंकि हम सभी मिठाइयों पर 10 प्रतिशत छूट दे रहे हैं।”",
      "ਬਠਿੰਡਾ ਵਿੱਚ ਮਠਿਆਈ ਦੀ ਇੱਕ ਦੁਕਾਨ ਦੇ ਮਾਲਕ ਕਹਿੰਦੇ ਹਨ, “ਇਸ ਦੀਵਾਲੀ ਸਾਡੀ ਵਿਕਰੀ ਦੁੱਗਣੀ ਹੋ ਜਾਵੇਗੀ, ਕਿਉਂਕਿ ਅਸੀਂ ਸਾਰੀਆਂ ਮਠਿਆਈਆਂ ਉੱਤੇ 10 ਪ੍ਰਤੀਸ਼ਤ ਛੋਟ ਦੇ ਰਹੇ ਹਾਂ।”",
    ),
    assumptions: [
      {
        text: t(
          "Customers are attracted by a discount on sweets.",
          "ग्राहक मिठाइयों पर मिलने वाली छूट से आकर्षित होते हैं।",
          "ਗਾਹਕ ਮਠਿਆਈਆਂ ਉੱਤੇ ਮਿਲਣ ਵਾਲੀ ਛੋਟ ਵੱਲ ਖਿੱਚੇ ਜਾਂਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If a discount did not attract buyers, the owner could not expect it to double the sales.",
          "यदि छूट से ग्राहक आकर्षित न हों, तो मालिक उससे बिक्री दोगुनी होने की आशा नहीं कर सकते।",
          "ਜੇ ਛੋਟ ਨਾਲ ਗਾਹਕ ਨਾ ਖਿੱਚੇ ਜਾਣ, ਤਾਂ ਮਾਲਕ ਉਸ ਤੋਂ ਵਿਕਰੀ ਦੁੱਗਣੀ ਹੋਣ ਦੀ ਆਸ ਨਹੀਂ ਕਰ ਸਕਦੇ।",
        ),
      },
      {
        text: t(
          "Customers will come to know about the discount offer.",
          "ग्राहकों को छूट की इस पेशकश के बारे में पता चलेगा।",
          "ਗਾਹਕਾਂ ਨੂੰ ਛੋਟ ਦੀ ਇਸ ਪੇਸ਼ਕਸ਼ ਬਾਰੇ ਪਤਾ ਲੱਗੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "If no customer learnt of the offer, it could not bring in any extra sales.",
          "यदि किसी ग्राहक को इस पेशकश का पता ही न चले, तो इससे बिक्री बिल्कुल नहीं बढ़ सकती।",
          "ਜੇ ਕਿਸੇ ਗਾਹਕ ਨੂੰ ਇਸ ਪੇਸ਼ਕਸ਼ ਦਾ ਪਤਾ ਹੀ ਨਾ ਲੱਗੇ, ਤਾਂ ਇਸ ਨਾਲ ਵਿਕਰੀ ਬਿਲਕੁਲ ਨਹੀਂ ਵਧ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "Other sweet shops in Bathinda are not giving any discount this Diwali.",
          "बठिंडा की दूसरी मिठाई की दुकानें इस दीवाली कोई छूट नहीं दे रही हैं।",
          "ਬਠਿੰਡਾ ਦੀਆਂ ਹੋਰ ਮਠਿਆਈ ਦੀਆਂ ਦੁਕਾਨਾਂ ਇਸ ਦੀਵਾਲੀ ਕੋਈ ਛੋਟ ਨਹੀਂ ਦੇ ਰਹੀਆਂ।",
        ),
        implicit: false,
        why: t(
          "The owner talks only about this shop's own offer; nothing about other shops is said or needed.",
          "मालिक केवल अपनी दुकान की पेशकश की बात करते हैं; दूसरी दुकानों के बारे में न कुछ कहा गया है, न उसकी ज़रूरत है।",
          "ਮਾਲਕ ਸਿਰਫ਼ ਆਪਣੀ ਦੁਕਾਨ ਦੀ ਪੇਸ਼ਕਸ਼ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ; ਹੋਰ ਦੁਕਾਨਾਂ ਬਾਰੇ ਨਾ ਕੁਝ ਕਿਹਾ ਗਿਆ ਹੈ, ਨਾ ਉਸ ਦੀ ਲੋੜ ਹੈ।",
        ),
      },
      {
        text: t(
          "The shop will earn a bigger profit this Diwali than it did last year.",
          "इस दीवाली दुकान को पिछले साल से अधिक मुनाफ़ा होगा।",
          "ਇਸ ਦੀਵਾਲੀ ਦੁਕਾਨ ਨੂੰ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ ਵੱਧ ਮੁਨਾਫ਼ਾ ਹੋਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The claim is about the amount of sales, not profit; a discount may even lower the profit on each sale.",
          "दावा बिक्री की मात्रा के बारे में है, मुनाफ़े के बारे में नहीं; छूट के कारण हर बिक्री पर मुनाफ़ा घट भी सकता है।",
          "ਦਾਅਵਾ ਵਿਕਰੀ ਦੀ ਮਾਤਰਾ ਬਾਰੇ ਹੈ, ਮੁਨਾਫ਼ੇ ਬਾਰੇ ਨਹੀਂ; ਛੋਟ ਕਾਰਨ ਹਰ ਵਿਕਰੀ ਉੱਤੇ ਮੁਨਾਫ਼ਾ ਘਟ ਵੀ ਸਕਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL004-COOLER-DENGUE",
    ql: "STA-QL-004",
    difficulty: "EASY",
    statement: t(
      "A notice of the Mohali Municipal Corporation reads: “Residents who clean their coolers every week will help stop the spread of dengue in the city.”",
      "मोहाली नगर निगम की सूचना में लिखा है: “जो निवासी हर सप्ताह अपने कूलर साफ़ करेंगे, वे शहर में डेंगू को फैलने से रोकने में मदद करेंगे।”",
      "ਮੋਹਾਲੀ ਨਗਰ ਨਿਗਮ ਦੀ ਸੂਚਨਾ ਵਿੱਚ ਲਿਖਿਆ ਹੈ: “ਜਿਹੜੇ ਵਸਨੀਕ ਹਰ ਹਫ਼ਤੇ ਆਪਣੇ ਕੂਲਰ ਸਾਫ਼ ਕਰਨਗੇ, ਉਹ ਸ਼ਹਿਰ ਵਿੱਚ ਡੇਂਗੂ ਨੂੰ ਫੈਲਣ ਤੋਂ ਰੋਕਣ ਵਿੱਚ ਮਦਦ ਕਰਨਗੇ।”",
    ),
    assumptions: [
      {
        text: t(
          "Cleaning coolers regularly can reduce the breeding of the mosquitoes that spread dengue.",
          "कूलरों की नियमित सफ़ाई से डेंगू फैलाने वाले मच्छरों का पनपना कम हो सकता है।",
          "ਕੂਲਰਾਂ ਦੀ ਨਿਯਮਤ ਸਫ਼ਾਈ ਨਾਲ ਡੇਂਗੂ ਫੈਲਾਉਣ ਵਾਲੇ ਮੱਛਰਾਂ ਦਾ ਪੈਦਾ ਹੋਣਾ ਘਟ ਸਕਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If cleaning coolers did nothing to stop these mosquitoes, the advice in the notice would be useless.",
          "यदि कूलर साफ़ करने से इन मच्छरों पर कोई असर न पड़े, तो सूचना में दी गई सलाह बेकार होगी।",
          "ਜੇ ਕੂਲਰ ਸਾਫ਼ ਕਰਨ ਨਾਲ ਇਨ੍ਹਾਂ ਮੱਛਰਾਂ ਉੱਤੇ ਕੋਈ ਅਸਰ ਨਾ ਪਵੇ, ਤਾਂ ਸੂਚਨਾ ਵਿੱਚ ਦਿੱਤੀ ਸਲਾਹ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Coolers are the only places where dengue mosquitoes breed.",
          "डेंगू के मच्छर केवल कूलरों में ही पनपते हैं।",
          "ਡੇਂਗੂ ਦੇ ਮੱਛਰ ਸਿਰਫ਼ ਕੂਲਰਾਂ ਵਿੱਚ ਹੀ ਪੈਦਾ ਹੁੰਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The notice says that cleaning coolers will help, not that coolers are the only breeding places; the word 'only' makes it extreme.",
          "सूचना कहती है कि कूलर साफ़ करने से मदद मिलेगी, यह नहीं कि मच्छर केवल कूलरों में पनपते हैं; 'केवल' शब्द इसे बढ़ा-चढ़ाकर कहता है।",
          "ਸੂਚਨਾ ਕਹਿੰਦੀ ਹੈ ਕਿ ਕੂਲਰ ਸਾਫ਼ ਕਰਨ ਨਾਲ ਮਦਦ ਮਿਲੇਗੀ, ਇਹ ਨਹੀਂ ਕਿ ਮੱਛਰ ਸਿਰਫ਼ ਕੂਲਰਾਂ ਵਿੱਚ ਪੈਦਾ ਹੁੰਦੇ ਹਨ; 'ਸਿਰਫ਼' ਸ਼ਬਦ ਇਸ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every house in Mohali has a cooler.",
          "मोहाली के हर घर में कूलर है।",
          "ਮੋਹਾਲੀ ਦੇ ਹਰ ਘਰ ਵਿੱਚ ਕੂਲਰ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The notice speaks to residents who have coolers; it does not need every house to have one.",
          "सूचना उन निवासियों से कही गई है जिनके पास कूलर हैं; इसके लिए हर घर में कूलर होना ज़रूरी नहीं।",
          "ਸੂਚਨਾ ਉਨ੍ਹਾਂ ਵਸਨੀਕਾਂ ਨੂੰ ਕਹੀ ਗਈ ਹੈ ਜਿਨ੍ਹਾਂ ਕੋਲ ਕੂਲਰ ਹਨ; ਇਸ ਲਈ ਹਰ ਘਰ ਵਿੱਚ ਕੂਲਰ ਹੋਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Dengue cases in Mohali were higher last year than this year.",
          "मोहाली में पिछले साल डेंगू के मामले इस साल से अधिक थे।",
          "ਮੋਹਾਲੀ ਵਿੱਚ ਪਿਛਲੇ ਸਾਲ ਡੇਂਗੂ ਦੇ ਮਾਮਲੇ ਇਸ ਸਾਲ ਨਾਲੋਂ ਵੱਧ ਸਨ।",
        ),
        implicit: false,
        why: t(
          "The notice says nothing about past years; this comparison is not needed for the advice.",
          "सूचना में पिछले वर्षों के बारे में कुछ नहीं कहा गया; सलाह के लिए इस तुलना की ज़रूरत नहीं।",
          "ਸੂਚਨਾ ਵਿੱਚ ਪਿਛਲੇ ਸਾਲਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ; ਸਲਾਹ ਲਈ ਇਸ ਤੁਲਨਾ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL004-SANGRUR-RESULT-PLAN",
    ql: "STA-QL-004",
    difficulty: "MEDIUM",
    statement: t(
      "To raise the Class 10 pass percentage of government schools in Sangrur district from 70 to 85 this year, the district education officer has ordered extra classes in mathematics and science for two hours every day after school.",
      "संगरूर ज़िले के सरकारी स्कूलों का दसवीं कक्षा का परिणाम इस वर्ष 70 से बढ़ाकर 85 प्रतिशत करने के लिए ज़िला शिक्षा अधिकारी ने स्कूल के बाद रोज़ दो घंटे गणित और विज्ञान की अतिरिक्त कक्षाएँ लगाने का आदेश दिया है।",
      "ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਸਰਕਾਰੀ ਸਕੂਲਾਂ ਦਾ ਦਸਵੀਂ ਜਮਾਤ ਦਾ ਨਤੀਜਾ ਇਸ ਸਾਲ 70 ਤੋਂ ਵਧਾ ਕੇ 85 ਪ੍ਰਤੀਸ਼ਤ ਕਰਨ ਲਈ ਜ਼ਿਲ੍ਹਾ ਸਿੱਖਿਆ ਅਫ਼ਸਰ ਨੇ ਸਕੂਲ ਤੋਂ ਬਾਅਦ ਰੋਜ਼ ਦੋ ਘੰਟੇ ਗਣਿਤ ਅਤੇ ਵਿਗਿਆਨ ਦੀਆਂ ਵਾਧੂ ਜਮਾਤਾਂ ਲਗਾਉਣ ਦਾ ਹੁਕਮ ਦਿੱਤਾ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "Extra classes in mathematics and science can help more students pass Class 10.",
          "गणित और विज्ञान की अतिरिक्त कक्षाएँ अधिक विद्यार्थियों को दसवीं पास करने में मदद कर सकती हैं।",
          "ਗਣਿਤ ਅਤੇ ਵਿਗਿਆਨ ਦੀਆਂ ਵਾਧੂ ਜਮਾਤਾਂ ਵੱਧ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਦਸਵੀਂ ਪਾਸ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦੀਆਂ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The officer expects the extra classes to raise the result; if they could not help, ordering them would be pointless.",
          "अधिकारी को आशा है कि अतिरिक्त कक्षाओं से परिणाम सुधरेगा; यदि उनसे मदद न मिले, तो उनका आदेश देना बेकार होगा।",
          "ਅਫ਼ਸਰ ਨੂੰ ਆਸ ਹੈ ਕਿ ਵਾਧੂ ਜਮਾਤਾਂ ਨਾਲ ਨਤੀਜਾ ਸੁਧਰੇਗਾ; ਜੇ ਉਨ੍ਹਾਂ ਨਾਲ ਮਦਦ ਨਾ ਮਿਲੇ, ਤਾਂ ਉਨ੍ਹਾਂ ਦਾ ਹੁਕਮ ਦੇਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Students will be able to stay back in school for the extra classes.",
          "विद्यार्थी अतिरिक्त कक्षाओं के लिए स्कूल में रुक सकेंगे।",
          "ਵਿਦਿਆਰਥੀ ਵਾਧੂ ਜਮਾਤਾਂ ਲਈ ਸਕੂਲ ਵਿੱਚ ਰੁਕ ਸਕਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "The plan works only if students attend; if they could not stay after school, the extra classes would be of no use.",
          "योजना तभी चलेगी जब विद्यार्थी कक्षाओं में आएँ; यदि वे स्कूल के बाद रुक न सकें, तो अतिरिक्त कक्षाएँ किसी काम की नहीं होंगी।",
          "ਯੋਜਨਾ ਤਾਂ ਹੀ ਚੱਲੇਗੀ ਜੇ ਵਿਦਿਆਰਥੀ ਜਮਾਤਾਂ ਵਿੱਚ ਆਉਣ; ਜੇ ਉਹ ਸਕੂਲ ਤੋਂ ਬਾਅਦ ਰੁਕ ਨਾ ਸਕਣ, ਤਾਂ ਵਾਧੂ ਜਮਾਤਾਂ ਕਿਸੇ ਕੰਮ ਦੀਆਂ ਨਹੀਂ ਹੋਣਗੀਆਂ।",
        ),
      },
      {
        text: t(
          "Students fail Class 10 only in mathematics and science.",
          "विद्यार्थी दसवीं में केवल गणित और विज्ञान में ही फ़ेल होते हैं।",
          "ਵਿਦਿਆਰਥੀ ਦਸਵੀਂ ਵਿੱਚ ਸਿਰਫ਼ ਗਣਿਤ ਅਤੇ ਵਿਗਿਆਨ ਵਿੱਚ ਹੀ ਫ਼ੇਲ੍ਹ ਹੁੰਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The plan picks these two subjects, but that does not mean students never fail in other subjects; the word 'only' makes it extreme.",
          "योजना में ये दो विषय चुने गए हैं, पर इसका अर्थ यह नहीं कि विद्यार्थी दूसरे विषयों में कभी फ़ेल नहीं होते; 'केवल' शब्द इसे बढ़ा-चढ़ाकर कहता है।",
          "ਯੋਜਨਾ ਵਿੱਚ ਇਹ ਦੋ ਵਿਸ਼ੇ ਚੁਣੇ ਗਏ ਹਨ, ਪਰ ਇਸ ਦਾ ਅਰਥ ਇਹ ਨਹੀਂ ਕਿ ਵਿਦਿਆਰਥੀ ਹੋਰ ਵਿਸ਼ਿਆਂ ਵਿੱਚ ਕਦੇ ਫ਼ੇਲ੍ਹ ਨਹੀਂ ਹੁੰਦੇ; 'ਸਿਰਫ਼' ਸ਼ਬਦ ਇਸ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The pass percentage will certainly reach 85 this year.",
          "इस वर्ष परिणाम निश्चित रूप से 85 प्रतिशत तक पहुँच जाएगा।",
          "ਇਸ ਸਾਲ ਨਤੀਜਾ ਯਕੀਨੀ ਤੌਰ ਉੱਤੇ 85 ਪ੍ਰਤੀਸ਼ਤ ਤੱਕ ਪਹੁੰਚ ਜਾਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "85 is only the target the officer is aiming at; making a plan does not require being sure that the target will be met.",
          "85 केवल वह लक्ष्य है जिसे अधिकारी पाना चाहते हैं; योजना बनाने के लिए यह पक्का मानना ज़रूरी नहीं कि लक्ष्य पूरा हो ही जाएगा।",
          "85 ਸਿਰਫ਼ ਉਹ ਟੀਚਾ ਹੈ ਜਿਸ ਨੂੰ ਅਫ਼ਸਰ ਹਾਸਲ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹਨ; ਯੋਜਨਾ ਬਣਾਉਣ ਲਈ ਇਹ ਪੱਕਾ ਮੰਨਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ ਕਿ ਟੀਚਾ ਪੂਰਾ ਹੋ ਹੀ ਜਾਵੇਗਾ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL004-PHAGWARA-BUSES",
    ql: "STA-QL-004",
    difficulty: "MEDIUM",
    statement: t(
      "A transport official said, “If we increase the number of buses between Jalandhar and Phagwara from 20 to 35 a day, the crowding in buses on this route will come down.”",
      "परिवहन विभाग के एक अधिकारी ने कहा, “यदि हम जालंधर और फगवाड़ा के बीच बसों की संख्या 20 से बढ़ाकर 35 प्रतिदिन कर दें, तो इस मार्ग की बसों में भीड़ कम हो जाएगी।”",
      "ਟਰਾਂਸਪੋਰਟ ਵਿਭਾਗ ਦੇ ਇੱਕ ਅਫ਼ਸਰ ਨੇ ਕਿਹਾ, “ਜੇ ਅਸੀਂ ਜਲੰਧਰ ਅਤੇ ਫਗਵਾੜਾ ਵਿਚਕਾਰ ਬੱਸਾਂ ਦੀ ਗਿਣਤੀ 20 ਤੋਂ ਵਧਾ ਕੇ 35 ਰੋਜ਼ਾਨਾ ਕਰ ਦੇਈਏ, ਤਾਂ ਇਸ ਰਸਤੇ ਦੀਆਂ ਬੱਸਾਂ ਵਿੱਚ ਭੀੜ ਘਟ ਜਾਵੇਗੀ।”",
    ),
    assumptions: [
      {
        text: t(
          "Buses on the Jalandhar–Phagwara route are crowded at present.",
          "इस समय जालंधर–फगवाड़ा मार्ग की बसों में भीड़ रहती है।",
          "ਇਸ ਵੇਲੇ ਜਲੰਧਰ–ਫਗਵਾੜਾ ਰਸਤੇ ਦੀਆਂ ਬੱਸਾਂ ਵਿੱਚ ਭੀੜ ਰਹਿੰਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The official talks of bringing the crowding down; this makes sense only if the buses are crowded now.",
          "अधिकारी भीड़ कम करने की बात करते हैं; इसका अर्थ तभी बनता है जब अभी बसों में भीड़ हो।",
          "ਅਫ਼ਸਰ ਭੀੜ ਘਟਾਉਣ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ; ਇਸ ਦਾ ਅਰਥ ਤਾਂ ਹੀ ਬਣਦਾ ਹੈ ਜੇ ਹੁਣ ਬੱਸਾਂ ਵਿੱਚ ਭੀੜ ਹੋਵੇ।",
        ),
      },
      {
        text: t(
          "Passengers will travel in the extra buses as well.",
          "यात्री अतिरिक्त बसों में भी सफ़र करेंगे।",
          "ਮੁਸਾਫ਼ਰ ਵਾਧੂ ਬੱਸਾਂ ਵਿੱਚ ਵੀ ਸਫ਼ਰ ਕਰਨਗੇ।",
        ),
        implicit: true,
        why: t(
          "If passengers did not use the 15 new buses, the old buses would stay just as crowded.",
          "यदि यात्री 15 नई बसों में न चढ़ें, तो पुरानी बसों में पहले जितनी ही भीड़ बनी रहेगी।",
          "ਜੇ ਮੁਸਾਫ਼ਰ 15 ਨਵੀਆਂ ਬੱਸਾਂ ਵਿੱਚ ਨਾ ਚੜ੍ਹਨ, ਤਾਂ ਪੁਰਾਣੀਆਂ ਬੱਸਾਂ ਵਿੱਚ ਪਹਿਲਾਂ ਜਿੰਨੀ ਹੀ ਭੀੜ ਬਣੀ ਰਹੇਗੀ।",
        ),
      },
      {
        text: t(
          "Fares on this route will have to be raised to pay for the new buses.",
          "नई बसों का खर्च निकालने के लिए इस मार्ग का किराया बढ़ाना पड़ेगा।",
          "ਨਵੀਆਂ ਬੱਸਾਂ ਦਾ ਖ਼ਰਚਾ ਕੱਢਣ ਲਈ ਇਸ ਰਸਤੇ ਦਾ ਕਿਰਾਇਆ ਵਧਾਉਣਾ ਪਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The official says nothing about fares; the cost of the buses is not needed for the claim about crowding.",
          "अधिकारी किराये के बारे में कुछ नहीं कहते; भीड़ वाले दावे के लिए बसों के खर्च की बात ज़रूरी नहीं।",
          "ਅਫ਼ਸਰ ਕਿਰਾਏ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦੇ; ਭੀੜ ਵਾਲੇ ਦਾਅਵੇ ਲਈ ਬੱਸਾਂ ਦੇ ਖ਼ਰਚੇ ਦੀ ਗੱਲ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Private buses on this route always carry more passengers than they should.",
          "इस मार्ग पर निजी बसें हमेशा क्षमता से अधिक यात्री ले जाती हैं।",
          "ਇਸ ਰਸਤੇ ਉੱਤੇ ਨਿੱਜੀ ਬੱਸਾਂ ਹਮੇਸ਼ਾ ਸਮਰੱਥਾ ਤੋਂ ਵੱਧ ਮੁਸਾਫ਼ਰ ਲੈ ਕੇ ਜਾਂਦੀਆਂ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The statement does not talk about private buses at all, and the word 'always' makes it extreme.",
          "कथन में निजी बसों की कोई बात ही नहीं है, और 'हमेशा' शब्द इसे बढ़ा-चढ़ाकर कहता है।",
          "ਕਥਨ ਵਿੱਚ ਨਿੱਜੀ ਬੱਸਾਂ ਦੀ ਕੋਈ ਗੱਲ ਹੀ ਨਹੀਂ ਹੈ, ਅਤੇ 'ਹਮੇਸ਼ਾ' ਸ਼ਬਦ ਇਸ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL004-PATIALA-TREES",
    ql: "STA-QL-004",
    difficulty: "MEDIUM",
    statement: t(
      "The environment officer of Patiala says, “If we plant 10,000 trees along the roads of the city this monsoon, Patiala will be noticeably cooler in summer within five years.”",
      "पटियाला के पर्यावरण अधिकारी कहते हैं, “यदि हम इस बरसात में शहर की सड़कों के किनारे 10,000 पेड़ लगाएँ, तो पाँच वर्ष के भीतर गर्मियों में पटियाला साफ़ तौर पर ठंडा महसूस होगा।”",
      "ਪਟਿਆਲਾ ਦੇ ਵਾਤਾਵਰਨ ਅਫ਼ਸਰ ਕਹਿੰਦੇ ਹਨ, “ਜੇ ਅਸੀਂ ਇਸ ਬਰਸਾਤ ਵਿੱਚ ਸ਼ਹਿਰ ਦੀਆਂ ਸੜਕਾਂ ਦੇ ਕੰਢੇ 10,000 ਰੁੱਖ ਲਗਾਈਏ, ਤਾਂ ਪੰਜ ਸਾਲਾਂ ਦੇ ਅੰਦਰ ਗਰਮੀਆਂ ਵਿੱਚ ਪਟਿਆਲਾ ਸਾਫ਼ ਤੌਰ ਉੱਤੇ ਠੰਢਾ ਮਹਿਸੂਸ ਹੋਵੇਗਾ।”",
    ),
    assumptions: [
      {
        text: t(
          "Many of the trees planted this monsoon will survive and grow over the next five years.",
          "इस बरसात में लगाए गए पेड़ों में से बहुत-से अगले पाँच वर्षों में बचे रहेंगे और बड़े होंगे।",
          "ਇਸ ਬਰਸਾਤ ਵਿੱਚ ਲਗਾਏ ਰੁੱਖਾਂ ਵਿੱਚੋਂ ਬਹੁਤ ਸਾਰੇ ਅਗਲੇ ਪੰਜ ਸਾਲਾਂ ਵਿੱਚ ਬਚੇ ਰਹਿਣਗੇ ਅਤੇ ਵੱਡੇ ਹੋਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "Trees that die soon after planting cannot cool the city; the officer's claim depends on the trees growing.",
          "जो पेड़ लगने के कुछ समय बाद ही सूख जाएँ, वे शहर को ठंडा नहीं कर सकते; अधिकारी का दावा पेड़ों के बढ़ने पर टिका है।",
          "ਜਿਹੜੇ ਰੁੱਖ ਲੱਗਣ ਤੋਂ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਹੀ ਸੁੱਕ ਜਾਣ, ਉਹ ਸ਼ਹਿਰ ਨੂੰ ਠੰਢਾ ਨਹੀਂ ਕਰ ਸਕਦੇ; ਅਫ਼ਸਰ ਦਾ ਦਾਅਵਾ ਰੁੱਖਾਂ ਦੇ ਵਧਣ ਉੱਤੇ ਟਿਕਿਆ ਹੈ।",
        ),
      },
      {
        text: t(
          "Trees along roads can bring down the heat around them.",
          "सड़कों के किनारे लगे पेड़ आसपास की गर्मी कम कर सकते हैं।",
          "ਸੜਕਾਂ ਦੇ ਕੰਢੇ ਲੱਗੇ ਰੁੱਖ ਆਲੇ-ਦੁਆਲੇ ਦੀ ਗਰਮੀ ਘਟਾ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If trees did not reduce heat, planting them could not make the city cooler.",
          "यदि पेड़ गर्मी कम न करते, तो उन्हें लगाने से शहर ठंडा नहीं हो सकता।",
          "ਜੇ ਰੁੱਖ ਗਰਮੀ ਨਾ ਘਟਾਉਂਦੇ, ਤਾਂ ਉਨ੍ਹਾਂ ਨੂੰ ਲਗਾਉਣ ਨਾਲ ਸ਼ਹਿਰ ਠੰਢਾ ਨਹੀਂ ਹੋ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Patiala is the hottest city in Punjab in summer.",
          "गर्मियों में पटियाला पंजाब का सबसे गर्म शहर होता है।",
          "ਗਰਮੀਆਂ ਵਿੱਚ ਪਟਿਆਲਾ ਪੰਜਾਬ ਦਾ ਸਭ ਤੋਂ ਗਰਮ ਸ਼ਹਿਰ ਹੁੰਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The officer does not compare Patiala with other cities; such a comparison is not needed.",
          "अधिकारी पटियाला की तुलना दूसरे शहरों से नहीं करते; ऐसी तुलना की ज़रूरत नहीं।",
          "ਅਫ਼ਸਰ ਪਟਿਆਲਾ ਦੀ ਤੁਲਨਾ ਹੋਰ ਸ਼ਹਿਰਾਂ ਨਾਲ ਨਹੀਂ ਕਰਦੇ; ਅਜਿਹੀ ਤੁਲਨਾ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Planting trees is the only way to make a city cooler.",
          "पेड़ लगाना ही किसी शहर को ठंडा करने का एकमात्र तरीका है।",
          "ਰੁੱਖ ਲਗਾਉਣਾ ਹੀ ਕਿਸੇ ਸ਼ਹਿਰ ਨੂੰ ਠੰਢਾ ਕਰਨ ਦਾ ਇੱਕੋ-ਇੱਕ ਤਰੀਕਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The officer suggests one way; nothing shows that it is the only way, and the word 'only' makes it extreme.",
          "अधिकारी एक तरीका सुझाते हैं; इससे यह नहीं दिखता कि यही एकमात्र तरीका है, और 'एकमात्र' शब्द इसे बढ़ा-चढ़ाकर कहता है।",
          "ਅਫ਼ਸਰ ਇੱਕ ਤਰੀਕਾ ਸੁਝਾਉਂਦੇ ਹਨ; ਇਸ ਤੋਂ ਇਹ ਨਹੀਂ ਦਿਸਦਾ ਕਿ ਇਹੀ ਇੱਕੋ-ਇੱਕ ਤਰੀਕਾ ਹੈ, ਅਤੇ 'ਇੱਕੋ-ਇੱਕ' ਸ਼ਬਦ ਇਸ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL004-MILL-NIGHT-SHIFT",
    ql: "STA-QL-004",
    difficulty: "MEDIUM",
    statement: t(
      "The manager of a textile mill in Ludhiana says, “By starting a second shift from 10 p.m. to 6 a.m., we will produce 40,000 metres of cloth a day instead of 25,000 metres.”",
      "लुधियाना की एक कपड़ा मिल के प्रबंधक कहते हैं, “रात 10 बजे से सुबह 6 बजे तक दूसरी पाली शुरू करके हम रोज़ 25,000 मीटर के बजाय 40,000 मीटर कपड़ा बनाएँगे।”",
      "ਲੁਧਿਆਣਾ ਦੀ ਇੱਕ ਕੱਪੜਾ ਮਿੱਲ ਦੇ ਪ੍ਰਬੰਧਕ ਕਹਿੰਦੇ ਹਨ, “ਰਾਤ 10 ਵਜੇ ਤੋਂ ਸਵੇਰੇ 6 ਵਜੇ ਤੱਕ ਦੂਜੀ ਸ਼ਿਫ਼ਟ ਸ਼ੁਰੂ ਕਰ ਕੇ ਅਸੀਂ ਰੋਜ਼ 25,000 ਮੀਟਰ ਦੀ ਥਾਂ 40,000 ਮੀਟਰ ਕੱਪੜਾ ਬਣਾਵਾਂਗੇ।”",
    ),
    assumptions: [
      {
        text: t(
          "The mill will be able to find workers for the night shift.",
          "मिल को रात की पाली के लिए कामगार मिल सकेंगे।",
          "ਮਿੱਲ ਨੂੰ ਰਾਤ ਦੀ ਸ਼ਿਫ਼ਟ ਲਈ ਕਾਮੇ ਮਿਲ ਸਕਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "Without workers a second shift cannot run, so the higher output the manager expects would be impossible.",
          "कामगारों के बिना दूसरी पाली चल ही नहीं सकती, इसलिए प्रबंधक जिस अधिक उत्पादन की आशा कर रहे हैं, वह असंभव होगा।",
          "ਕਾਮਿਆਂ ਤੋਂ ਬਿਨਾਂ ਦੂਜੀ ਸ਼ਿਫ਼ਟ ਚੱਲ ਹੀ ਨਹੀਂ ਸਕਦੀ, ਇਸ ਲਈ ਪ੍ਰਬੰਧਕ ਜਿਸ ਵੱਧ ਉਤਪਾਦਨ ਦੀ ਆਸ ਕਰ ਰਹੇ ਹਨ, ਉਹ ਅਸੰਭਵ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Workers in the night shift will be paid more than workers in the day shift.",
          "रात की पाली के कामगारों को दिन की पाली के कामगारों से अधिक वेतन मिलेगा।",
          "ਰਾਤ ਦੀ ਸ਼ਿਫ਼ਟ ਦੇ ਕਾਮਿਆਂ ਨੂੰ ਦਿਨ ਦੀ ਸ਼ਿਫ਼ਟ ਦੇ ਕਾਮਿਆਂ ਨਾਲੋਂ ਵੱਧ ਤਨਖ਼ਾਹ ਮਿਲੇਗੀ।",
        ),
        implicit: false,
        why: t(
          "Wages are a cost; the plan to raise output does not depend on how much the night workers are paid.",
          "वेतन एक खर्च है; उत्पादन बढ़ाने की योजना इस पर निर्भर नहीं कि रात के कामगारों को कितना वेतन मिलेगा।",
          "ਤਨਖ਼ਾਹ ਇੱਕ ਖ਼ਰਚਾ ਹੈ; ਉਤਪਾਦਨ ਵਧਾਉਣ ਦੀ ਯੋਜਨਾ ਇਸ ਉੱਤੇ ਨਿਰਭਰ ਨਹੀਂ ਕਿ ਰਾਤ ਦੇ ਕਾਮਿਆਂ ਨੂੰ ਕਿੰਨੀ ਤਨਖ਼ਾਹ ਮਿਲੇਗੀ।",
        ),
      },
      {
        text: t(
          "The mill will close its day shift once the night shift begins.",
          "रात की पाली शुरू होते ही मिल दिन की पाली बंद कर देगी।",
          "ਰਾਤ ਦੀ ਸ਼ਿਫ਼ਟ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹੀ ਮਿੱਲ ਦਿਨ ਦੀ ਸ਼ਿਫ਼ਟ ਬੰਦ ਕਰ ਦੇਵੇਗੀ।",
        ),
        implicit: false,
        why: t(
          "The manager speaks of a 'second' shift added to the present one, so this goes against the statement.",
          "प्रबंधक मौजूदा पाली के साथ जोड़ी जाने वाली 'दूसरी' पाली की बात करते हैं, इसलिए यह कथन के उलट है।",
          "ਪ੍ਰਬੰਧਕ ਮੌਜੂਦਾ ਸ਼ਿਫ਼ਟ ਦੇ ਨਾਲ ਜੋੜੀ ਜਾਣ ਵਾਲੀ 'ਦੂਜੀ' ਸ਼ਿਫ਼ਟ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ਇਹ ਕਥਨ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "Cloth made at night will be of better quality than cloth made during the day.",
          "रात में बना कपड़ा दिन में बने कपड़े से बेहतर गुणवत्ता का होगा।",
          "ਰਾਤ ਨੂੰ ਬਣਿਆ ਕੱਪੜਾ ਦਿਨ ਵਿੱਚ ਬਣੇ ਕੱਪੜੇ ਨਾਲੋਂ ਵਧੀਆ ਗੁਣਵੱਤਾ ਦਾ ਹੋਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The plan is about the quantity of cloth, not its quality; this comparison is not needed.",
          "योजना कपड़े की मात्रा के बारे में है, उसकी गुणवत्ता के बारे में नहीं; इस तुलना की ज़रूरत नहीं।",
          "ਯੋਜਨਾ ਕੱਪੜੇ ਦੀ ਮਾਤਰਾ ਬਾਰੇ ਹੈ, ਉਸ ਦੀ ਗੁਣਵੱਤਾ ਬਾਰੇ ਨਹੀਂ; ਇਸ ਤੁਲਨਾ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL004-FARIDKOT-IRON-TABLETS",
    ql: "STA-QL-004",
    difficulty: "HARD",
    statement: t(
      "The Punjab health department said, “In the two years since free iron tablets were first given to schoolgirls in Faridkot district, the number of girls with anaemia there has fallen by half. The scheme will now be started in all districts of the state.”",
      "पंजाब स्वास्थ्य विभाग ने कहा, “फ़रीदकोट ज़िले में स्कूली लड़कियों को मुफ़्त आयरन की गोलियाँ देने के बाद दो वर्षों में वहाँ खून की कमी वाली लड़कियों की संख्या आधी रह गई है। अब यह योजना राज्य के सभी ज़िलों में शुरू की जाएगी।”",
      "ਪੰਜਾਬ ਸਿਹਤ ਵਿਭਾਗ ਨੇ ਕਿਹਾ, “ਫ਼ਰੀਦਕੋਟ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਸਕੂਲੀ ਕੁੜੀਆਂ ਨੂੰ ਮੁਫ਼ਤ ਆਇਰਨ ਦੀਆਂ ਗੋਲੀਆਂ ਦੇਣ ਤੋਂ ਬਾਅਦ ਦੋ ਸਾਲਾਂ ਵਿੱਚ ਉੱਥੇ ਖ਼ੂਨ ਦੀ ਘਾਟ ਵਾਲੀਆਂ ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ ਅੱਧੀ ਰਹਿ ਗਈ ਹੈ। ਹੁਣ ਇਹ ਯੋਜਨਾ ਰਾਜ ਦੇ ਸਾਰੇ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਸ਼ੁਰੂ ਕੀਤੀ ਜਾਵੇਗੀ।”",
    ),
    assumptions: [
      {
        text: t(
          "The fall in anaemia among girls in Faridkot was mainly due to the iron tablets.",
          "फ़रीदकोट की लड़कियों में खून की कमी का घटना मुख्य रूप से आयरन की गोलियों के कारण हुआ।",
          "ਫ਼ਰੀਦਕੋਟ ਦੀਆਂ ਕੁੜੀਆਂ ਵਿੱਚ ਖ਼ੂਨ ਦੀ ਘਾਟ ਦਾ ਘਟਣਾ ਮੁੱਖ ਤੌਰ ਉੱਤੇ ਆਇਰਨ ਦੀਆਂ ਗੋਲੀਆਂ ਕਾਰਨ ਹੋਇਆ।",
        ),
        implicit: true,
        why: t(
          "If the fall had come from some other cause, the Faridkot result would give no reason to spread the tablet scheme.",
          "यदि यह कमी किसी और कारण से आई होती, तो फ़रीदकोट का परिणाम गोलियों की योजना फैलाने का कोई कारण नहीं बनता।",
          "ਜੇ ਇਹ ਕਮੀ ਕਿਸੇ ਹੋਰ ਕਾਰਨ ਆਈ ਹੁੰਦੀ, ਤਾਂ ਫ਼ਰੀਦਕੋਟ ਦਾ ਨਤੀਜਾ ਗੋਲੀਆਂ ਵਾਲੀ ਯੋਜਨਾ ਫੈਲਾਉਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਾ ਬਣਦਾ।",
        ),
      },
      {
        text: t(
          "The scheme can give similar results in the other districts of Punjab.",
          "यह योजना पंजाब के दूसरे ज़िलों में भी ऐसे ही परिणाम दे सकती है।",
          "ਇਹ ਯੋਜਨਾ ਪੰਜਾਬ ਦੇ ਹੋਰ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਵੀ ਅਜਿਹੇ ਹੀ ਨਤੀਜੇ ਦੇ ਸਕਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The department starts the scheme everywhere expecting it to work; if it could not work elsewhere, doing so would be pointless.",
          "विभाग हर जगह यह योजना इस आशा से शुरू कर रहा है कि वह काम करेगी; यदि वह दूसरी जगह काम न कर सके, तो ऐसा करना बेकार होगा।",
          "ਵਿਭਾਗ ਹਰ ਥਾਂ ਇਹ ਯੋਜਨਾ ਇਸ ਆਸ ਨਾਲ ਸ਼ੁਰੂ ਕਰ ਰਿਹਾ ਹੈ ਕਿ ਉਹ ਕੰਮ ਕਰੇਗੀ; ਜੇ ਉਹ ਹੋਰ ਥਾਵਾਂ ਉੱਤੇ ਕੰਮ ਨਾ ਕਰ ਸਕੇ, ਤਾਂ ਅਜਿਹਾ ਕਰਨਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Anaemia has been completely wiped out among schoolgirls in Faridkot.",
          "फ़रीदकोट की स्कूली लड़कियों में खून की कमी पूरी तरह खत्म हो गई है।",
          "ਫ਼ਰੀਦਕੋਟ ਦੀਆਂ ਸਕੂਲੀ ਕੁੜੀਆਂ ਵਿੱਚ ਖ਼ੂਨ ਦੀ ਘਾਟ ਪੂਰੀ ਤਰ੍ਹਾਂ ਖ਼ਤਮ ਹੋ ਗਈ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The statement says the number has fallen by half, not that anaemia has ended, so this goes against the statement.",
          "कथन कहता है कि संख्या आधी रह गई है, यह नहीं कि खून की कमी खत्म हो गई; इसलिए यह कथन के उलट है।",
          "ਕਥਨ ਕਹਿੰਦਾ ਹੈ ਕਿ ਗਿਣਤੀ ਅੱਧੀ ਰਹਿ ਗਈ ਹੈ, ਇਹ ਨਹੀਂ ਕਿ ਖ਼ੂਨ ਦੀ ਘਾਟ ਖ਼ਤਮ ਹੋ ਗਈ; ਇਸ ਲਈ ਇਹ ਕਥਨ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
      {
        text: t(
          "Schoolgirls in the other districts are already getting free iron tablets regularly.",
          "दूसरे ज़िलों की स्कूली लड़कियों को पहले से ही नियमित रूप से मुफ़्त आयरन की गोलियाँ मिल रही हैं।",
          "ਹੋਰ ਜ਼ਿਲ੍ਹਿਆਂ ਦੀਆਂ ਸਕੂਲੀ ਕੁੜੀਆਂ ਨੂੰ ਪਹਿਲਾਂ ਤੋਂ ਹੀ ਨਿਯਮਤ ਤੌਰ ਉੱਤੇ ਮੁਫ਼ਤ ਆਇਰਨ ਦੀਆਂ ਗੋਲੀਆਂ ਮਿਲ ਰਹੀਆਂ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "If girls elsewhere already got the tablets, there would be no need to start the scheme there; so this goes against the decision.",
          "यदि दूसरी जगहों की लड़कियों को पहले से गोलियाँ मिल रही होतीं, तो वहाँ योजना शुरू करने की ज़रूरत ही न होती; इसलिए यह निर्णय के उलट है।",
          "ਜੇ ਹੋਰ ਥਾਵਾਂ ਦੀਆਂ ਕੁੜੀਆਂ ਨੂੰ ਪਹਿਲਾਂ ਤੋਂ ਗੋਲੀਆਂ ਮਿਲ ਰਹੀਆਂ ਹੁੰਦੀਆਂ, ਤਾਂ ਉੱਥੇ ਯੋਜਨਾ ਸ਼ੁਰੂ ਕਰਨ ਦੀ ਲੋੜ ਹੀ ਨਾ ਹੁੰਦੀ; ਇਸ ਲਈ ਇਹ ਫ਼ੈਸਲੇ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL004-KOTLI-MILK-CENTRE",
    ql: "STA-QL-004",
    difficulty: "HARD",
    statement: t(
      "The sarpanch of Kotli village says, “Our dairy farmers now sell their milk to middlemen at 30 rupees a litre. By opening a milk collection centre in the village, we will raise their income.”",
      "कोटली गाँव के सरपंच कहते हैं, “हमारे पशुपालक किसान अभी अपना दूध 30 रुपये लीटर के भाव से बिचौलियों को बेचते हैं। गाँव में दूध संग्रह केंद्र खोलकर हम उनकी आमदनी बढ़ाएँगे।”",
      "ਕੋਟਲੀ ਪਿੰਡ ਦੇ ਸਰਪੰਚ ਕਹਿੰਦੇ ਹਨ, “ਸਾਡੇ ਪਸ਼ੂ ਪਾਲਕ ਕਿਸਾਨ ਹੁਣ ਆਪਣਾ ਦੁੱਧ 30 ਰੁਪਏ ਲੀਟਰ ਦੇ ਭਾਅ ਵਿਚੋਲਿਆਂ ਨੂੰ ਵੇਚਦੇ ਹਨ। ਪਿੰਡ ਵਿੱਚ ਦੁੱਧ ਇਕੱਠਾ ਕਰਨ ਦਾ ਕੇਂਦਰ ਖੋਲ੍ਹ ਕੇ ਅਸੀਂ ਉਨ੍ਹਾਂ ਦੀ ਆਮਦਨ ਵਧਾਵਾਂਗੇ।”",
    ),
    assumptions: [
      {
        text: t(
          "The collection centre will give farmers a better deal for their milk than the middlemen do.",
          "संग्रह केंद्र किसानों को उनके दूध का बिचौलियों से बेहतर सौदा देगा।",
          "ਇਕੱਠਾ ਕਰਨ ਦਾ ਕੇਂਦਰ ਕਿਸਾਨਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਦੁੱਧ ਦਾ ਵਿਚੋਲਿਆਂ ਨਾਲੋਂ ਵਧੀਆ ਸੌਦਾ ਦੇਵੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "If the centre gave nothing more than the middlemen, selling milk there would not raise the farmers' income.",
          "यदि केंद्र बिचौलियों से अधिक कुछ न दे, तो वहाँ दूध बेचने से किसानों की आमदनी नहीं बढ़ेगी।",
          "ਜੇ ਕੇਂਦਰ ਵਿਚੋਲਿਆਂ ਨਾਲੋਂ ਵੱਧ ਕੁਝ ਨਾ ਦੇਵੇ, ਤਾਂ ਉੱਥੇ ਦੁੱਧ ਵੇਚਣ ਨਾਲ ਕਿਸਾਨਾਂ ਦੀ ਆਮਦਨ ਨਹੀਂ ਵਧੇਗੀ।",
        ),
      },
      {
        text: t(
          "Farmers will sell their milk at the new centre.",
          "किसान अपना दूध नए केंद्र पर बेचेंगे।",
          "ਕਿਸਾਨ ਆਪਣਾ ਦੁੱਧ ਨਵੇਂ ਕੇਂਦਰ ਉੱਤੇ ਵੇਚਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "If the farmers kept selling to the middlemen, the new centre could not change their income at all.",
          "यदि किसान बिचौलियों को ही दूध बेचते रहें, तो नया केंद्र उनकी आमदनी में कोई बदलाव नहीं ला सकता।",
          "ਜੇ ਕਿਸਾਨ ਵਿਚੋਲਿਆਂ ਨੂੰ ਹੀ ਦੁੱਧ ਵੇਚਦੇ ਰਹਿਣ, ਤਾਂ ਨਵਾਂ ਕੇਂਦਰ ਉਨ੍ਹਾਂ ਦੀ ਆਮਦਨ ਵਿੱਚ ਕੋਈ ਬਦਲਾਅ ਨਹੀਂ ਲਿਆ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "The dairy farmers of the village now sell their milk to middlemen.",
          "गाँव के पशुपालक किसान अभी अपना दूध बिचौलियों को बेचते हैं।",
          "ਪਿੰਡ ਦੇ ਪਸ਼ੂ ਪਾਲਕ ਕਿਸਾਨ ਹੁਣ ਆਪਣਾ ਦੁੱਧ ਵਿਚੋਲਿਆਂ ਨੂੰ ਵੇਚਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The sarpanch says this in so many words; a fact that is already stated is not an assumption.",
          "सरपंच यह बात साफ़ शब्दों में कहते हैं; जो बात पहले से कही गई हो, वह पूर्वधारणा नहीं होती।",
          "ਸਰਪੰਚ ਇਹ ਗੱਲ ਸਾਫ਼ ਸ਼ਬਦਾਂ ਵਿੱਚ ਕਹਿੰਦੇ ਹਨ; ਜਿਹੜੀ ਗੱਲ ਪਹਿਲਾਂ ਹੀ ਕਹੀ ਗਈ ਹੋਵੇ, ਉਹ ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Middlemen will stop coming to the village after the centre opens.",
          "केंद्र खुलने के बाद बिचौलिये गाँव में आना बंद कर देंगे।",
          "ਕੇਂਦਰ ਖੁੱਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਵਿਚੋਲੇ ਪਿੰਡ ਵਿੱਚ ਆਉਣਾ ਬੰਦ ਕਰ ਦੇਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "This is a possible result of the plan, not something the sarpanch must take for granted for the plan to work.",
          "यह योजना का एक संभावित परिणाम है, ऐसी बात नहीं जिसे योजना चलाने के लिए सरपंच को पहले से मानना पड़े।",
          "ਇਹ ਯੋਜਨਾ ਦਾ ਇੱਕ ਸੰਭਾਵੀ ਨਤੀਜਾ ਹੈ, ਅਜਿਹੀ ਗੱਲ ਨਹੀਂ ਜਿਸ ਨੂੰ ਯੋਜਨਾ ਚਲਾਉਣ ਲਈ ਸਰਪੰਚ ਨੂੰ ਪਹਿਲਾਂ ਤੋਂ ਮੰਨਣਾ ਪਵੇ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* STA-QL-005 Advertisements and appeals                              */
  /* ------------------------------------------------------------------ */
  {
    id: "STA2-QL005-SPOKEN-ENGLISH-AD",
    ql: "STA-QL-005",
    difficulty: "EASY",
    statement: t(
      "“Learn to speak English fluently in just 60 days at Saraswati Academy, Jalandhar. Weekend batches are also available.” – an advertisement.",
      "“सरस्वती अकादमी, जालंधर में केवल 60 दिनों में धाराप्रवाह अंग्रेज़ी बोलना सीखें। शनिवार-रविवार की कक्षाएँ भी उपलब्ध हैं।” – एक विज्ञापन।",
      "“ਸਰਸਵਤੀ ਅਕਾਦਮੀ, ਜਲੰਧਰ ਵਿੱਚ ਸਿਰਫ਼ 60 ਦਿਨਾਂ ਵਿੱਚ ਫ਼ਰਾਟੇਦਾਰ ਅੰਗਰੇਜ਼ੀ ਬੋਲਣਾ ਸਿੱਖੋ। ਸ਼ਨਿੱਚਰਵਾਰ-ਐਤਵਾਰ ਦੀਆਂ ਜਮਾਤਾਂ ਵੀ ਉਪਲਬਧ ਹਨ।” – ਇੱਕ ਇਸ਼ਤਿਹਾਰ।",
    ),
    assumptions: [
      {
        text: t(
          "Many people want to learn to speak English.",
          "बहुत-से लोग अंग्रेज़ी बोलना सीखना चाहते हैं।",
          "ਬਹੁਤ ਸਾਰੇ ਲੋਕ ਅੰਗਰੇਜ਼ੀ ਬੋਲਣਾ ਸਿੱਖਣਾ ਚਾਹੁੰਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If nobody wanted to speak English, an advertisement for such classes would be pointless.",
          "यदि कोई अंग्रेज़ी बोलना सीखना ही न चाहे, तो ऐसी कक्षाओं का विज्ञापन बेकार होगा।",
          "ਜੇ ਕੋਈ ਅੰਗਰੇਜ਼ੀ ਬੋਲਣਾ ਸਿੱਖਣਾ ਹੀ ਨਾ ਚਾਹੇ, ਤਾਂ ਅਜਿਹੀਆਂ ਜਮਾਤਾਂ ਦਾ ਇਸ਼ਤਿਹਾਰ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "It is possible to learn to speak English fluently in 60 days.",
          "60 दिनों में धाराप्रवाह अंग्रेज़ी बोलना सीखना संभव है।",
          "60 ਦਿਨਾਂ ਵਿੱਚ ਫ਼ਰਾਟੇਦਾਰ ਅੰਗਰੇਜ਼ੀ ਬੋਲਣਾ ਸਿੱਖਣਾ ਸੰਭਵ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The academy promises this result; if it could not be done in 60 days, the promise would make no sense.",
          "अकादमी यही परिणाम देने का वादा करती है; यदि 60 दिनों में ऐसा हो ही न सके, तो यह वादा बेमतलब होगा।",
          "ਅਕਾਦਮੀ ਇਹੀ ਨਤੀਜਾ ਦੇਣ ਦਾ ਵਾਅਦਾ ਕਰਦੀ ਹੈ; ਜੇ 60 ਦਿਨਾਂ ਵਿੱਚ ਅਜਿਹਾ ਹੋ ਹੀ ਨਾ ਸਕੇ, ਤਾਂ ਇਹ ਵਾਅਦਾ ਬੇਮਤਲਬ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Saraswati Academy is the only place in Jalandhar where spoken English is taught.",
          "जालंधर में केवल सरस्वती अकादमी में ही अंग्रेज़ी बोलना सिखाया जाता है।",
          "ਜਲੰਧਰ ਵਿੱਚ ਸਿਰਫ਼ ਸਰਸਵਤੀ ਅਕਾਦਮੀ ਵਿੱਚ ਹੀ ਅੰਗਰੇਜ਼ੀ ਬੋਲਣਾ ਸਿਖਾਇਆ ਜਾਂਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The advertisement does not compare the academy with any other; the word 'only' makes this extreme.",
          "विज्ञापन अकादमी की तुलना किसी दूसरे संस्थान से नहीं करता; 'केवल' शब्द इसे बढ़ा-चढ़ाकर कहता है।",
          "ਇਸ਼ਤਿਹਾਰ ਅਕਾਦਮੀ ਦੀ ਤੁਲਨਾ ਕਿਸੇ ਹੋਰ ਸੰਸਥਾ ਨਾਲ ਨਹੀਂ ਕਰਦਾ; 'ਸਿਰਫ਼' ਸ਼ਬਦ ਇਸ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Other institutes in Jalandhar teach English badly.",
          "जालंधर के दूसरे संस्थान अंग्रेज़ी ठीक से नहीं पढ़ाते।",
          "ਜਲੰਧਰ ਦੀਆਂ ਹੋਰ ਸੰਸਥਾਵਾਂ ਅੰਗਰੇਜ਼ੀ ਠੀਕ ਤਰ੍ਹਾਂ ਨਹੀਂ ਪੜ੍ਹਾਉਂਦੀਆਂ।",
        ),
        implicit: false,
        why: t(
          "Nothing in the advertisement speaks about other institutes; running down others is not needed for its claim.",
          "विज्ञापन में दूसरे संस्थानों के बारे में कुछ नहीं कहा गया; अपने दावे के लिए उसे दूसरों को बुरा बताने की ज़रूरत नहीं।",
          "ਇਸ਼ਤਿਹਾਰ ਵਿੱਚ ਹੋਰ ਸੰਸਥਾਵਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ; ਆਪਣੇ ਦਾਅਵੇ ਲਈ ਉਸ ਨੂੰ ਦੂਜਿਆਂ ਨੂੰ ਮਾੜਾ ਦੱਸਣ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL005-WOOLLENS-APPEAL",
    ql: "STA-QL-005",
    difficulty: "EASY",
    statement: t(
      "“Donate your old woollen clothes at our collection centres this winter and help the poor of Amritsar stay warm.” – an appeal by a voluntary organisation.",
      "“इस सर्दी अपने पुराने ऊनी कपड़े हमारे संग्रह केंद्रों पर दान करें और अमृतसर के गरीबों को गर्म रहने में मदद करें।” – एक स्वयंसेवी संस्था की अपील।",
      "“ਇਸ ਸਰਦੀ ਆਪਣੇ ਪੁਰਾਣੇ ਊਨੀ ਕੱਪੜੇ ਸਾਡੇ ਇਕੱਠ ਕੇਂਦਰਾਂ ਉੱਤੇ ਦਾਨ ਕਰੋ ਅਤੇ ਅੰਮ੍ਰਿਤਸਰ ਦੇ ਗ਼ਰੀਬਾਂ ਨੂੰ ਨਿੱਘੇ ਰਹਿਣ ਵਿੱਚ ਮਦਦ ਕਰੋ।” – ਇੱਕ ਸਵੈ-ਸੇਵੀ ਸੰਸਥਾ ਦੀ ਅਪੀਲ।",
    ),
    assumptions: [
      {
        text: t(
          "Some people have old woollen clothes that they can give away.",
          "कुछ लोगों के पास ऐसे पुराने ऊनी कपड़े हैं जिन्हें वे दे सकते हैं।",
          "ਕੁਝ ਲੋਕਾਂ ਕੋਲ ਅਜਿਹੇ ਪੁਰਾਣੇ ਊਨੀ ਕੱਪੜੇ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਉਹ ਦੇ ਸਕਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If no one had spare woollen clothes, asking people to donate them would be useless.",
          "यदि किसी के पास फ़ालतू ऊनी कपड़े ही न हों, तो उन्हें दान करने की अपील बेकार होगी।",
          "ਜੇ ਕਿਸੇ ਕੋਲ ਵਾਧੂ ਊਨੀ ਕੱਪੜੇ ਹੀ ਨਾ ਹੋਣ, ਤਾਂ ਉਨ੍ਹਾਂ ਨੂੰ ਦਾਨ ਕਰਨ ਦੀ ਅਪੀਲ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "There are poor people in Amritsar who need warm clothes in winter.",
          "अमृतसर में ऐसे गरीब लोग हैं जिन्हें सर्दी में गर्म कपड़ों की ज़रूरत है।",
          "ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਅਜਿਹੇ ਗ਼ਰੀਬ ਲੋਕ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਸਰਦੀ ਵਿੱਚ ਗਰਮ ਕੱਪੜਿਆਂ ਦੀ ਲੋੜ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The appeal is made to help the poor stay warm; it would be pointless if no one needed warm clothes.",
          "अपील गरीबों को गर्म रखने के लिए की गई है; यदि किसी को गर्म कपड़ों की ज़रूरत ही न हो, तो यह बेकार होगी।",
          "ਅਪੀਲ ਗ਼ਰੀਬਾਂ ਨੂੰ ਨਿੱਘਾ ਰੱਖਣ ਲਈ ਕੀਤੀ ਗਈ ਹੈ; ਜੇ ਕਿਸੇ ਨੂੰ ਗਰਮ ਕੱਪੜਿਆਂ ਦੀ ਲੋੜ ਹੀ ਨਾ ਹੋਵੇ, ਤਾਂ ਇਹ ਬੇਕਾਰ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "Everyone in Amritsar will donate clothes after reading the appeal.",
          "अपील पढ़ने के बाद अमृतसर का हर व्यक्ति कपड़े दान करेगा।",
          "ਅਪੀਲ ਪੜ੍ਹਨ ਤੋਂ ਬਾਅਦ ਅੰਮ੍ਰਿਤਸਰ ਦਾ ਹਰ ਵਿਅਕਤੀ ਕੱਪੜੇ ਦਾਨ ਕਰੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "An appeal hopes for some response; it does not need every person in the city to donate.",
          "अपील कुछ लोगों के आगे आने की आशा करती है; इसके लिए शहर के हर व्यक्ति का दान करना ज़रूरी नहीं।",
          "ਅਪੀਲ ਕੁਝ ਲੋਕਾਂ ਦੇ ਅੱਗੇ ਆਉਣ ਦੀ ਆਸ ਕਰਦੀ ਹੈ; ਇਸ ਲਈ ਸ਼ਹਿਰ ਦੇ ਹਰ ਵਿਅਕਤੀ ਦਾ ਦਾਨ ਕਰਨਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The government has done nothing to help the poor in winter.",
          "सरकार ने सर्दी में गरीबों की मदद के लिए कुछ नहीं किया है।",
          "ਸਰਕਾਰ ਨੇ ਸਰਦੀ ਵਿੱਚ ਗ਼ਰੀਬਾਂ ਦੀ ਮਦਦ ਲਈ ਕੁਝ ਨਹੀਂ ਕੀਤਾ।",
        ),
        implicit: false,
        why: t(
          "The appeal does not blame anyone; this is an opinion the appeal does not need.",
          "अपील किसी को दोष नहीं देती; यह एक राय है जिसकी अपील को ज़रूरत नहीं।",
          "ਅਪੀਲ ਕਿਸੇ ਨੂੰ ਦੋਸ਼ ਨਹੀਂ ਦਿੰਦੀ; ਇਹ ਇੱਕ ਰਾਏ ਹੈ ਜਿਸ ਦੀ ਅਪੀਲ ਨੂੰ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL005-SEAT-BELT-CAMPAIGN",
    ql: "STA-QL-005",
    difficulty: "EASY",
    statement: t(
      "“Wear your seat belt every time you drive; it can save your life in an accident.” – a campaign of the State Transport Department.",
      "“गाड़ी चलाते समय हर बार सीट बेल्ट लगाएँ; दुर्घटना में यह आपकी जान बचा सकती है।” – राज्य परिवहन विभाग का अभियान।",
      "“ਗੱਡੀ ਚਲਾਉਂਦੇ ਸਮੇਂ ਹਰ ਵਾਰ ਸੀਟ ਬੈਲਟ ਲਗਾਓ; ਹਾਦਸੇ ਵਿੱਚ ਇਹ ਤੁਹਾਡੀ ਜਾਨ ਬਚਾ ਸਕਦੀ ਹੈ।” – ਰਾਜ ਟਰਾਂਸਪੋਰਟ ਵਿਭਾਗ ਦੀ ਮੁਹਿੰਮ।",
    ),
    assumptions: [
      {
        text: t(
          "Wearing a seat belt can reduce injuries in a road accident.",
          "सीट बेल्ट लगाने से सड़क दुर्घटना में चोट कम हो सकती है।",
          "ਸੀਟ ਬੈਲਟ ਲਗਾਉਣ ਨਾਲ ਸੜਕ ਹਾਦਸੇ ਵਿੱਚ ਸੱਟ ਘਟ ਸਕਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If a seat belt gave no protection, the campaign's message that it can save a life would make no sense.",
          "यदि सीट बेल्ट से कोई बचाव न हो, तो अभियान का यह संदेश कि वह जान बचा सकती है, बेमतलब होगा।",
          "ਜੇ ਸੀਟ ਬੈਲਟ ਨਾਲ ਕੋਈ ਬਚਾਅ ਨਾ ਹੋਵੇ, ਤਾਂ ਮੁਹਿੰਮ ਦਾ ਇਹ ਸੁਨੇਹਾ ਕਿ ਉਹ ਜਾਨ ਬਚਾ ਸਕਦੀ ਹੈ, ਬੇਮਤਲਬ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Wearing a seat belt is the only way to stay safe on the road.",
          "सीट बेल्ट लगाना ही सड़क पर सुरक्षित रहने का एकमात्र तरीका है।",
          "ਸੀਟ ਬੈਲਟ ਲਗਾਉਣਾ ਹੀ ਸੜਕ ਉੱਤੇ ਸੁਰੱਖਿਅਤ ਰਹਿਣ ਦਾ ਇੱਕੋ-ਇੱਕ ਤਰੀਕਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The campaign says a seat belt can save a life, not that nothing else keeps people safe; the word 'only' makes it extreme.",
          "अभियान कहता है कि सीट बेल्ट जान बचा सकती है, यह नहीं कि सुरक्षा का कोई और तरीका नहीं; 'एकमात्र' शब्द इसे बढ़ा-चढ़ाकर कहता है।",
          "ਮੁਹਿੰਮ ਕਹਿੰਦੀ ਹੈ ਕਿ ਸੀਟ ਬੈਲਟ ਜਾਨ ਬਚਾ ਸਕਦੀ ਹੈ, ਇਹ ਨਹੀਂ ਕਿ ਸੁਰੱਖਿਆ ਦਾ ਹੋਰ ਕੋਈ ਤਰੀਕਾ ਨਹੀਂ; 'ਇੱਕੋ-ਇੱਕ' ਸ਼ਬਦ ਇਸ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "At present, not a single driver in the state wears a seat belt.",
          "इस समय राज्य में एक भी चालक सीट बेल्ट नहीं लगाता।",
          "ਇਸ ਵੇਲੇ ਰਾਜ ਵਿੱਚ ਇੱਕ ਵੀ ਚਾਲਕ ਸੀਟ ਬੈਲਟ ਨਹੀਂ ਲਗਾਉਂਦਾ।",
        ),
        implicit: false,
        why: t(
          "The campaign reminds drivers to wear belts; it does not need that nobody wears one now, which is an extreme claim.",
          "अभियान चालकों को बेल्ट लगाने की याद दिलाता है; इसके लिए यह मानना ज़रूरी नहीं कि अभी कोई भी बेल्ट नहीं लगाता, यह बढ़ा-चढ़ाकर कही गई बात है।",
          "ਮੁਹਿੰਮ ਚਾਲਕਾਂ ਨੂੰ ਬੈਲਟ ਲਗਾਉਣ ਦੀ ਯਾਦ ਦਿਵਾਉਂਦੀ ਹੈ; ਇਸ ਲਈ ਇਹ ਮੰਨਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ ਕਿ ਹੁਣ ਕੋਈ ਵੀ ਬੈਲਟ ਨਹੀਂ ਲਗਾਉਂਦਾ, ਇਹ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "Most road accidents in the state happen at night.",
          "राज्य में ज़्यादातर सड़क दुर्घटनाएँ रात में होती हैं।",
          "ਰਾਜ ਵਿੱਚ ਜ਼ਿਆਦਾਤਰ ਸੜਕ ਹਾਦਸੇ ਰਾਤ ਨੂੰ ਹੁੰਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The time of accidents is not mentioned and has nothing to do with the advice to wear a belt.",
          "दुर्घटनाओं के समय का कोई ज़िक्र नहीं है, और बेल्ट लगाने की सलाह से इसका कोई संबंध नहीं।",
          "ਹਾਦਸਿਆਂ ਦੇ ਸਮੇਂ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ, ਅਤੇ ਬੈਲਟ ਲਗਾਉਣ ਦੀ ਸਲਾਹ ਨਾਲ ਇਸ ਦਾ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL005-SCHOOL-BAG-OFFER",
    ql: "STA-QL-005",
    difficulty: "MEDIUM",
    statement: t(
      "“Buy one school bag and get another one free at Mehta Bag House, Bathinda, till 15 June.” – an advertisement.",
      "“मेहता बैग हाउस, बठिंडा में 15 जून तक एक स्कूल बैग खरीदें और दूसरा मुफ़्त पाएँ।” – एक विज्ञापन।",
      "“ਮਹਿਤਾ ਬੈਗ ਹਾਊਸ, ਬਠਿੰਡਾ ਵਿੱਚ 15 ਜੂਨ ਤੱਕ ਇੱਕ ਸਕੂਲ ਬੈਗ ਖ਼ਰੀਦੋ ਅਤੇ ਦੂਜਾ ਮੁਫ਼ਤ ਪਾਓ।” – ਇੱਕ ਇਸ਼ਤਿਹਾਰ।",
    ),
    assumptions: [
      {
        text: t(
          "Buyers are attracted by the offer of a free bag.",
          "खरीदार मुफ़्त बैग की पेशकश से आकर्षित होते हैं।",
          "ਖ਼ਰੀਦਦਾਰ ਮੁਫ਼ਤ ਬੈਗ ਦੀ ਪੇਸ਼ਕਸ਼ ਵੱਲ ਖਿੱਚੇ ਜਾਂਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The shop uses the free bag to draw customers; if such offers attracted nobody, the advertisement would be pointless.",
          "दुकान मुफ़्त बैग के ज़रिए ग्राहक खींचना चाहती है; यदि ऐसी पेशकश से कोई आकर्षित न हो, तो विज्ञापन बेकार होगा।",
          "ਦੁਕਾਨ ਮੁਫ਼ਤ ਬੈਗ ਰਾਹੀਂ ਗਾਹਕ ਖਿੱਚਣਾ ਚਾਹੁੰਦੀ ਹੈ; ਜੇ ਅਜਿਹੀ ਪੇਸ਼ਕਸ਼ ਨਾਲ ਕੋਈ ਨਾ ਖਿੱਚਿਆ ਜਾਵੇ, ਤਾਂ ਇਸ਼ਤਿਹਾਰ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Some people who see the advertisement will visit the shop.",
          "विज्ञापन देखने वाले कुछ लोग दुकान पर आएँगे।",
          "ਇਸ਼ਤਿਹਾਰ ਵੇਖਣ ਵਾਲੇ ਕੁਝ ਲੋਕ ਦੁਕਾਨ ਉੱਤੇ ਆਉਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "An advertisement is given in the hope that readers will act on it; otherwise spending on it would be pointless.",
          "विज्ञापन इसी आशा से दिया जाता है कि लोग उसे देखकर कुछ करेंगे; वरना उस पर खर्च करना बेकार होगा।",
          "ਇਸ਼ਤਿਹਾਰ ਇਸੇ ਆਸ ਨਾਲ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ ਕਿ ਲੋਕ ਉਸ ਨੂੰ ਵੇਖ ਕੇ ਕੁਝ ਕਰਨਗੇ; ਨਹੀਂ ਤਾਂ ਉਸ ਉੱਤੇ ਖ਼ਰਚ ਕਰਨਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Mehta Bag House sells the best school bags in Bathinda.",
          "मेहता बैग हाउस बठिंडा में सबसे अच्छे स्कूल बैग बेचता है।",
          "ਮਹਿਤਾ ਬੈਗ ਹਾਊਸ ਬਠਿੰਡਾ ਵਿੱਚ ਸਭ ਤੋਂ ਵਧੀਆ ਸਕੂਲ ਬੈਗ ਵੇਚਦਾ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The advertisement only offers a free bag; it does not need its bags to be the best in the city.",
          "विज्ञापन केवल मुफ़्त बैग की पेशकश करता है; इसके लिए उसके बैग शहर में सबसे अच्छे होना ज़रूरी नहीं।",
          "ਇਸ਼ਤਿਹਾਰ ਸਿਰਫ਼ ਮੁਫ਼ਤ ਬੈਗ ਦੀ ਪੇਸ਼ਕਸ਼ ਕਰਦਾ ਹੈ; ਇਸ ਲਈ ਉਸ ਦੇ ਬੈਗ ਸ਼ਹਿਰ ਵਿੱਚ ਸਭ ਤੋਂ ਵਧੀਆ ਹੋਣੇ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The shop is in loss and wants to clear its old stock.",
          "दुकान घाटे में है और अपना पुराना माल निकालना चाहती है।",
          "ਦੁਕਾਨ ਘਾਟੇ ਵਿੱਚ ਹੈ ਅਤੇ ਆਪਣਾ ਪੁਰਾਣਾ ਮਾਲ ਕੱਢਣਾ ਚਾਹੁੰਦੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "No reason for the offer is given; a loss or old stock is only a guess added from outside.",
          "पेशकश का कोई कारण नहीं बताया गया; घाटा या पुराना माल केवल बाहर से जोड़ा गया अनुमान है।",
          "ਪੇਸ਼ਕਸ਼ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ; ਘਾਟਾ ਜਾਂ ਪੁਰਾਣਾ ਮਾਲ ਸਿਰਫ਼ ਬਾਹਰੋਂ ਜੋੜਿਆ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL005-TAP-WATER-CAMPAIGN",
    ql: "STA-QL-005",
    difficulty: "MEDIUM",
    statement: t(
      "“Every drop counts: close the tap while brushing your teeth and save up to 10 litres of water a day.” – a campaign of the Punjab Water Supply Department.",
      "“हर बूँद कीमती है: दाँत साफ़ करते समय नल बंद रखें और रोज़ 10 लीटर तक पानी बचाएँ।” – पंजाब जल आपूर्ति विभाग का अभियान।",
      "“ਹਰ ਬੂੰਦ ਕੀਮਤੀ ਹੈ: ਦੰਦ ਸਾਫ਼ ਕਰਦੇ ਸਮੇਂ ਟੂਟੀ ਬੰਦ ਰੱਖੋ ਅਤੇ ਰੋਜ਼ 10 ਲੀਟਰ ਤੱਕ ਪਾਣੀ ਬਚਾਓ।” – ਪੰਜਾਬ ਜਲ ਪੂਰਤੀ ਵਿਭਾਗ ਦੀ ਮੁਹਿੰਮ।",
    ),
    assumptions: [
      {
        text: t(
          "Many people keep the tap running while brushing their teeth.",
          "बहुत-से लोग दाँत साफ़ करते समय नल खुला छोड़ देते हैं।",
          "ਬਹੁਤ ਸਾਰੇ ਲੋਕ ਦੰਦ ਸਾਫ਼ ਕਰਦੇ ਸਮੇਂ ਟੂਟੀ ਖੁੱਲ੍ਹੀ ਛੱਡ ਦਿੰਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If nobody left the tap running, asking people to close it would be pointless.",
          "यदि कोई भी नल खुला न छोड़ता हो, तो उसे बंद रखने को कहना बेकार होगा।",
          "ਜੇ ਕੋਈ ਵੀ ਟੂਟੀ ਖੁੱਲ੍ਹੀ ਨਾ ਛੱਡਦਾ ਹੋਵੇ, ਤਾਂ ਉਸ ਨੂੰ ਬੰਦ ਰੱਖਣ ਲਈ ਕਹਿਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Closing the tap while brushing can save a good amount of water.",
          "दाँत साफ़ करते समय नल बंद रखने से काफ़ी पानी बच सकता है।",
          "ਦੰਦ ਸਾਫ਼ ਕਰਦੇ ਸਮੇਂ ਟੂਟੀ ਬੰਦ ਰੱਖਣ ਨਾਲ ਕਾਫ਼ੀ ਪਾਣੀ ਬਚ ਸਕਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "If closing the tap saved no water, the campaign's advice and its figure of 10 litres would make no sense.",
          "यदि नल बंद रखने से पानी न बचता, तो अभियान की सलाह और 10 लीटर का आँकड़ा बेमतलब होते।",
          "ਜੇ ਟੂਟੀ ਬੰਦ ਰੱਖਣ ਨਾਲ ਪਾਣੀ ਨਾ ਬਚਦਾ, ਤਾਂ ਮੁਹਿੰਮ ਦੀ ਸਲਾਹ ਅਤੇ 10 ਲੀਟਰ ਦਾ ਅੰਕੜਾ ਬੇਮਤਲਬ ਹੁੰਦੇ।",
        ),
      },
      {
        text: t(
          "Every person who closes the tap will save exactly 10 litres of water a day.",
          "नल बंद रखने वाला हर व्यक्ति रोज़ ठीक 10 लीटर पानी बचाएगा।",
          "ਟੂਟੀ ਬੰਦ ਰੱਖਣ ਵਾਲਾ ਹਰ ਵਿਅਕਤੀ ਰੋਜ਼ ਠੀਕ 10 ਲੀਟਰ ਪਾਣੀ ਬਚਾਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The campaign says 'up to' 10 litres, which is the most that can be saved, not an exact amount for everyone.",
          "अभियान में '10 लीटर तक' कहा गया है, यानी इतना अधिक से अधिक बच सकता है; यह हर व्यक्ति के लिए ठीक-ठीक मात्रा नहीं है।",
          "ਮੁਹਿੰਮ ਵਿੱਚ '10 ਲੀਟਰ ਤੱਕ' ਕਿਹਾ ਗਿਆ ਹੈ, ਭਾਵ ਇੰਨਾ ਵੱਧ ਤੋਂ ਵੱਧ ਬਚ ਸਕਦਾ ਹੈ; ਇਹ ਹਰ ਵਿਅਕਤੀ ਲਈ ਠੀਕ-ਠੀਕ ਮਾਤਰਾ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Punjab will run out of water completely within ten years.",
          "दस वर्षों के भीतर पंजाब में पानी पूरी तरह खत्म हो जाएगा।",
          "ਦਸ ਸਾਲਾਂ ਦੇ ਅੰਦਰ ਪੰਜਾਬ ਵਿੱਚ ਪਾਣੀ ਪੂਰੀ ਤਰ੍ਹਾਂ ਖ਼ਤਮ ਹੋ ਜਾਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The campaign gives no such warning; this extreme prediction is not needed to ask people to save water.",
          "अभियान ऐसी कोई चेतावनी नहीं देता; पानी बचाने को कहने के लिए इस बढ़ा-चढ़ाकर की गई भविष्यवाणी की ज़रूरत नहीं।",
          "ਮੁਹਿੰਮ ਅਜਿਹੀ ਕੋਈ ਚੇਤਾਵਨੀ ਨਹੀਂ ਦਿੰਦੀ; ਪਾਣੀ ਬਚਾਉਣ ਲਈ ਕਹਿਣ ਵਾਸਤੇ ਇਸ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤੀ ਭਵਿੱਖਬਾਣੀ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL005-HEALTH-COVER-AD",
    ql: "STA-QL-005",
    difficulty: "MEDIUM",
    statement: t(
      "“Get health cover of 5 lakh rupees for your whole family for just 20 rupees a day. Ask at your nearest Kisan Sahakari Bank branch.” – an advertisement.",
      "“सिर्फ़ 20 रुपये रोज़ में अपने पूरे परिवार के लिए 5 लाख रुपये का स्वास्थ्य बीमा पाएँ। अपनी नज़दीकी किसान सहकारी बैंक शाखा में पूछें।” – एक विज्ञापन।",
      "“ਸਿਰਫ਼ 20 ਰੁਪਏ ਰੋਜ਼ ਵਿੱਚ ਆਪਣੇ ਪੂਰੇ ਪਰਿਵਾਰ ਲਈ 5 ਲੱਖ ਰੁਪਏ ਦਾ ਸਿਹਤ ਬੀਮਾ ਲਓ। ਆਪਣੀ ਨੇੜਲੀ ਕਿਸਾਨ ਸਹਿਕਾਰੀ ਬੈਂਕ ਸ਼ਾਖਾ ਵਿੱਚ ਪੁੱਛੋ।” – ਇੱਕ ਇਸ਼ਤਿਹਾਰ।",
    ),
    assumptions: [
      {
        text: t(
          "Families want protection from the high cost of medical treatment.",
          "परिवार इलाज के भारी खर्च से सुरक्षा चाहते हैं।",
          "ਪਰਿਵਾਰ ਇਲਾਜ ਦੇ ਭਾਰੀ ਖ਼ਰਚੇ ਤੋਂ ਸੁਰੱਖਿਆ ਚਾਹੁੰਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If families did not worry about treatment costs, health cover would not interest them and the advertisement would be useless.",
          "यदि परिवारों को इलाज के खर्च की चिंता न हो, तो स्वास्थ्य बीमा में उनकी रुचि नहीं होगी और विज्ञापन बेकार होगा।",
          "ਜੇ ਪਰਿਵਾਰਾਂ ਨੂੰ ਇਲਾਜ ਦੇ ਖ਼ਰਚੇ ਦੀ ਚਿੰਤਾ ਨਾ ਹੋਵੇ, ਤਾਂ ਸਿਹਤ ਬੀਮੇ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੀ ਦਿਲਚਸਪੀ ਨਹੀਂ ਹੋਵੇਗੀ ਅਤੇ ਇਸ਼ਤਿਹਾਰ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Families who take the cover will get their treatment costs paid up to 5 lakh rupees when needed.",
          "बीमा लेने वाले परिवारों को ज़रूरत पड़ने पर 5 लाख रुपये तक के इलाज का खर्च मिलेगा।",
          "ਬੀਮਾ ਲੈਣ ਵਾਲੇ ਪਰਿਵਾਰਾਂ ਨੂੰ ਲੋੜ ਪੈਣ ਉੱਤੇ 5 ਲੱਖ ਰੁਪਏ ਤੱਕ ਦੇ ਇਲਾਜ ਦਾ ਖ਼ਰਚਾ ਮਿਲੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "The advertisement promises cover of 5 lakh rupees; if this money could not be paid, the promise would make no sense.",
          "विज्ञापन 5 लाख रुपये के बीमे का वादा करता है; यदि यह राशि मिल ही न सके, तो यह वादा बेमतलब होगा।",
          "ਇਸ਼ਤਿਹਾਰ 5 ਲੱਖ ਰੁਪਏ ਦੇ ਬੀਮੇ ਦਾ ਵਾਅਦਾ ਕਰਦਾ ਹੈ; ਜੇ ਇਹ ਰਕਮ ਮਿਲ ਹੀ ਨਾ ਸਕੇ, ਤਾਂ ਇਹ ਵਾਅਦਾ ਬੇਮਤਲਬ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Hospital charges in Punjab are the highest in India.",
          "पंजाब में अस्पतालों का खर्च पूरे भारत में सबसे अधिक है।",
          "ਪੰਜਾਬ ਵਿੱਚ ਹਸਪਤਾਲਾਂ ਦਾ ਖ਼ਰਚਾ ਪੂਰੇ ਭਾਰਤ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਵੱਧ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The advertisement makes no comparison with other states; this extreme claim is not needed.",
          "विज्ञापन दूसरे राज्यों से कोई तुलना नहीं करता; इस बढ़ा-चढ़ाकर किए गए दावे की ज़रूरत नहीं।",
          "ਇਸ਼ਤਿਹਾਰ ਹੋਰ ਰਾਜਾਂ ਨਾਲ ਕੋਈ ਤੁਲਨਾ ਨਹੀਂ ਕਰਦਾ; ਇਸ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕੀਤੇ ਦਾਅਵੇ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Every family that takes the cover will need hospital treatment this year.",
          "बीमा लेने वाले हर परिवार को इस वर्ष अस्पताल में इलाज की ज़रूरत पड़ेगी।",
          "ਬੀਮਾ ਲੈਣ ਵਾਲੇ ਹਰ ਪਰਿਵਾਰ ਨੂੰ ਇਸ ਸਾਲ ਹਸਪਤਾਲ ਵਿੱਚ ਇਲਾਜ ਦੀ ਲੋੜ ਪਵੇਗੀ।",
        ),
        implicit: false,
        why: t(
          "Health cover is meant for a possible need; the advertisement does not assume that every family will fall ill.",
          "स्वास्थ्य बीमा किसी संभावित ज़रूरत के लिए होता है; विज्ञापन यह नहीं मानता कि हर परिवार बीमार पड़ेगा।",
          "ਸਿਹਤ ਬੀਮਾ ਕਿਸੇ ਸੰਭਾਵੀ ਲੋੜ ਲਈ ਹੁੰਦਾ ਹੈ; ਇਸ਼ਤਿਹਾਰ ਇਹ ਨਹੀਂ ਮੰਨਦਾ ਕਿ ਹਰ ਪਰਿਵਾਰ ਬਿਮਾਰ ਹੋਵੇਗਾ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL005-BLOOD-CAMP-APPEAL",
    ql: "STA-QL-005",
    difficulty: "MEDIUM",
    statement: t(
      "“Donate blood at the camp in Government College, Hoshiarpur, this Sunday; one unit of your blood can save up to three lives.” – an appeal by the district blood bank.",
      "“इस रविवार सरकारी कॉलेज, होशियारपुर में लगे शिविर में रक्तदान करें; आपके खून की एक यूनिट तीन जानें तक बचा सकती है।” – ज़िला ब्लड बैंक की अपील।",
      "“ਇਸ ਐਤਵਾਰ ਸਰਕਾਰੀ ਕਾਲਜ, ਹੁਸ਼ਿਆਰਪੁਰ ਵਿੱਚ ਲੱਗੇ ਕੈਂਪ ਵਿੱਚ ਖ਼ੂਨਦਾਨ ਕਰੋ; ਤੁਹਾਡੇ ਖ਼ੂਨ ਦੀ ਇੱਕ ਯੂਨਿਟ ਤਿੰਨ ਜਾਨਾਂ ਤੱਕ ਬਚਾ ਸਕਦੀ ਹੈ।” – ਜ਼ਿਲ੍ਹਾ ਬਲੱਡ ਬੈਂਕ ਦੀ ਅਪੀਲ।",
    ),
    assumptions: [
      {
        text: t(
          "Some healthy people will come forward to donate blood if they are asked.",
          "कहने पर कुछ स्वस्थ लोग रक्तदान के लिए आगे आएँगे।",
          "ਕਹਿਣ ਉੱਤੇ ਕੁਝ ਤੰਦਰੁਸਤ ਲੋਕ ਖ਼ੂਨਦਾਨ ਲਈ ਅੱਗੇ ਆਉਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "An appeal is made only because people are expected to respond; if no one came forward, the camp would be pointless.",
          "अपील इसी आशा से की जाती है कि लोग आगे आएँगे; यदि कोई न आए, तो शिविर लगाना बेकार होगा।",
          "ਅਪੀਲ ਇਸੇ ਆਸ ਨਾਲ ਕੀਤੀ ਜਾਂਦੀ ਹੈ ਕਿ ਲੋਕ ਅੱਗੇ ਆਉਣਗੇ; ਜੇ ਕੋਈ ਨਾ ਆਵੇ, ਤਾਂ ਕੈਂਪ ਲਗਾਉਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The blood collected at the camp will reach patients who need it.",
          "शिविर में इकट्ठा किया गया खून ज़रूरतमंद मरीज़ों तक पहुँचेगा।",
          "ਕੈਂਪ ਵਿੱਚ ਇਕੱਠਾ ਕੀਤਾ ਖ਼ੂਨ ਲੋੜਵੰਦ ਮਰੀਜ਼ਾਂ ਤੱਕ ਪਹੁੰਚੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "The appeal says the blood can save lives; this makes sense only if it is given to patients in need.",
          "अपील कहती है कि यह खून जानें बचा सकता है; यह बात तभी ठीक है जब खून ज़रूरतमंद मरीज़ों को मिले।",
          "ਅਪੀਲ ਕਹਿੰਦੀ ਹੈ ਕਿ ਇਹ ਖ਼ੂਨ ਜਾਨਾਂ ਬਚਾ ਸਕਦਾ ਹੈ; ਇਹ ਗੱਲ ਤਾਂ ਹੀ ਠੀਕ ਹੈ ਜੇ ਖ਼ੂਨ ਲੋੜਵੰਦ ਮਰੀਜ਼ਾਂ ਨੂੰ ਮਿਲੇ।",
        ),
      },
      {
        text: t(
          "Hoshiarpur has fewer blood donors than any other district of Punjab.",
          "होशियारपुर में पंजाब के किसी भी दूसरे ज़िले से कम रक्तदाता हैं।",
          "ਹੁਸ਼ਿਆਰਪੁਰ ਵਿੱਚ ਪੰਜਾਬ ਦੇ ਕਿਸੇ ਵੀ ਹੋਰ ਜ਼ਿਲ੍ਹੇ ਨਾਲੋਂ ਘੱਟ ਖ਼ੂਨਦਾਨੀ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The appeal does not compare districts at all; this comparison is not needed.",
          "अपील ज़िलों की कोई तुलना नहीं करती; इस तुलना की ज़रूरत नहीं।",
          "ਅਪੀਲ ਜ਼ਿਲ੍ਹਿਆਂ ਦੀ ਕੋਈ ਤੁਲਨਾ ਨਹੀਂ ਕਰਦੀ; ਇਸ ਤੁਲਨਾ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Only students of Government College may donate blood at this camp.",
          "इस शिविर में केवल सरकारी कॉलेज के विद्यार्थी ही रक्तदान कर सकते हैं।",
          "ਇਸ ਕੈਂਪ ਵਿੱਚ ਸਿਰਫ਼ ਸਰਕਾਰੀ ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀ ਹੀ ਖ਼ੂਨਦਾਨ ਕਰ ਸਕਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The camp is only held at the college; the appeal does not limit donors to its students.",
          "शिविर केवल कॉलेज में लगाया गया है; अपील रक्तदाताओं को कॉलेज के विद्यार्थियों तक सीमित नहीं करती।",
          "ਕੈਂਪ ਸਿਰਫ਼ ਕਾਲਜ ਵਿੱਚ ਲਗਾਇਆ ਗਿਆ ਹੈ; ਅਪੀਲ ਖ਼ੂਨਦਾਨੀਆਂ ਨੂੰ ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਤੱਕ ਸੀਮਤ ਨਹੀਂ ਕਰਦੀ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL005-PRESSURE-COOKER-AD",
    ql: "STA-QL-005",
    difficulty: "HARD",
    statement: t(
      "“Kaveri pressure cookers cook rice in just 8 minutes and save gas. Trusted in Punjab's kitchens for 25 years.” – an advertisement.",
      "“कावेरी प्रेशर कुकर सिर्फ़ 8 मिनट में चावल पकाते हैं और गैस बचाते हैं। 25 वर्षों से पंजाब की रसोइयों का भरोसा।” – एक विज्ञापन।",
      "“ਕਾਵੇਰੀ ਪ੍ਰੈਸ਼ਰ ਕੁੱਕਰ ਸਿਰਫ਼ 8 ਮਿੰਟਾਂ ਵਿੱਚ ਚੌਲ ਪਕਾਉਂਦੇ ਹਨ ਅਤੇ ਗੈਸ ਬਚਾਉਂਦੇ ਹਨ। 25 ਸਾਲਾਂ ਤੋਂ ਪੰਜਾਬ ਦੀਆਂ ਰਸੋਈਆਂ ਦਾ ਭਰੋਸਾ।” – ਇੱਕ ਇਸ਼ਤਿਹਾਰ।",
    ),
    assumptions: [
      {
        text: t(
          "People want to save time and gas while cooking.",
          "लोग खाना पकाते समय समय और गैस बचाना चाहते हैं।",
          "ਲੋਕ ਖਾਣਾ ਪਕਾਉਂਦੇ ਸਮੇਂ ਸਮਾਂ ਅਤੇ ਗੈਸ ਬਚਾਉਣਾ ਚਾਹੁੰਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The advertisement sells the cooker on speed and saving gas; this works only if buyers value these things.",
          "विज्ञापन कुकर को जल्दी पकाने और गैस बचाने के नाम पर बेचता है; यह तभी असर करेगा जब खरीदार इन बातों को महत्त्व दें।",
          "ਇਸ਼ਤਿਹਾਰ ਕੁੱਕਰ ਨੂੰ ਛੇਤੀ ਪਕਾਉਣ ਅਤੇ ਗੈਸ ਬਚਾਉਣ ਦੇ ਨਾਂ ਉੱਤੇ ਵੇਚਦਾ ਹੈ; ਇਹ ਤਾਂ ਹੀ ਅਸਰ ਕਰੇਗਾ ਜੇ ਖ਼ਰੀਦਦਾਰ ਇਨ੍ਹਾਂ ਗੱਲਾਂ ਨੂੰ ਅਹਿਮੀਅਤ ਦੇਣ।",
        ),
      },
      {
        text: t(
          "A Kaveri cooker can really cook rice in about 8 minutes.",
          "कावेरी कुकर सचमुच लगभग 8 मिनट में चावल पका सकता है।",
          "ਕਾਵੇਰੀ ਕੁੱਕਰ ਸੱਚਮੁੱਚ ਲਗਭਗ 8 ਮਿੰਟਾਂ ਵਿੱਚ ਚੌਲ ਪਕਾ ਸਕਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The advertiser promises 8 minutes; if the cooker could not do this, the promise would make no sense.",
          "विज्ञापन देने वाला 8 मिनट का वादा करता है; यदि कुकर ऐसा न कर सके, तो यह वादा बेमतलब होगा।",
          "ਇਸ਼ਤਿਹਾਰ ਦੇਣ ਵਾਲਾ 8 ਮਿੰਟਾਂ ਦਾ ਵਾਅਦਾ ਕਰਦਾ ਹੈ; ਜੇ ਕੁੱਕਰ ਅਜਿਹਾ ਨਾ ਕਰ ਸਕੇ, ਤਾਂ ਇਹ ਵਾਅਦਾ ਬੇਮਤਲਬ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Kaveri cookers have been used in Punjab's kitchens for many years.",
          "कावेरी कुकर कई वर्षों से पंजाब की रसोइयों में इस्तेमाल हो रहे हैं।",
          "ਕਾਵੇਰੀ ਕੁੱਕਰ ਕਈ ਸਾਲਾਂ ਤੋਂ ਪੰਜਾਬ ਦੀਆਂ ਰਸੋਈਆਂ ਵਿੱਚ ਵਰਤੇ ਜਾ ਰਹੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The advertisement already says this with 'trusted for 25 years'; a fact that is stated is not an assumption.",
          "विज्ञापन '25 वर्षों से भरोसा' कहकर यह बात पहले ही कह देता है; जो बात कही जा चुकी हो, वह पूर्वधारणा नहीं होती।",
          "ਇਸ਼ਤਿਹਾਰ '25 ਸਾਲਾਂ ਤੋਂ ਭਰੋਸਾ' ਕਹਿ ਕੇ ਇਹ ਗੱਲ ਪਹਿਲਾਂ ਹੀ ਕਹਿ ਦਿੰਦਾ ਹੈ; ਜਿਹੜੀ ਗੱਲ ਕਹੀ ਜਾ ਚੁੱਕੀ ਹੋਵੇ, ਉਹ ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Pressure cookers of other companies waste a lot of gas.",
          "दूसरी कंपनियों के प्रेशर कुकर बहुत गैस बर्बाद करते हैं।",
          "ਹੋਰ ਕੰਪਨੀਆਂ ਦੇ ਪ੍ਰੈਸ਼ਰ ਕੁੱਕਰ ਬਹੁਤ ਗੈਸ ਬਰਬਾਦ ਕਰਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The advertisement does not talk about other companies; calling their cookers wasteful is not needed for its claim.",
          "विज्ञापन दूसरी कंपनियों की बात नहीं करता; अपने दावे के लिए उनके कुकरों को खराब बताने की ज़रूरत नहीं।",
          "ਇਸ਼ਤਿਹਾਰ ਹੋਰ ਕੰਪਨੀਆਂ ਦੀ ਗੱਲ ਨਹੀਂ ਕਰਦਾ; ਆਪਣੇ ਦਾਅਵੇ ਲਈ ਉਨ੍ਹਾਂ ਦੇ ਕੁੱਕਰਾਂ ਨੂੰ ਮਾੜਾ ਦੱਸਣ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL005-PROPERTY-TAX-REBATE",
    ql: "STA-QL-005",
    difficulty: "HARD",
    statement: t(
      "“Pay your property tax by 31 July and get a rebate of 10 per cent. For this purpose, ward offices will also stay open on Sundays in July.” – a notice of the Pathankot Municipal Corporation.",
      "“31 जुलाई तक अपना संपत्ति कर जमा करें और 10 प्रतिशत छूट पाएँ। इसके लिए जुलाई में वार्ड कार्यालय रविवार को भी खुले रहेंगे।” – पठानकोट नगर निगम की सूचना।",
      "“31 ਜੁਲਾਈ ਤੱਕ ਆਪਣਾ ਜਾਇਦਾਦ ਟੈਕਸ ਜਮ੍ਹਾਂ ਕਰਵਾਓ ਅਤੇ 10 ਪ੍ਰਤੀਸ਼ਤ ਛੋਟ ਲਓ। ਇਸ ਲਈ ਜੁਲਾਈ ਵਿੱਚ ਵਾਰਡ ਦਫ਼ਤਰ ਐਤਵਾਰ ਨੂੰ ਵੀ ਖੁੱਲ੍ਹੇ ਰਹਿਣਗੇ।” – ਪਠਾਨਕੋਟ ਨਗਰ ਨਿਗਮ ਦੀ ਸੂਚਨਾ।",
    ),
    assumptions: [
      {
        text: t(
          "A rebate will encourage people to pay their tax by the last date.",
          "छूट मिलने से लोग अंतिम तारीख तक कर जमा करने के लिए प्रेरित होंगे।",
          "ਛੋਟ ਮਿਲਣ ਨਾਲ ਲੋਕ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਤੱਕ ਟੈਕਸ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਲਈ ਪ੍ਰੇਰਿਤ ਹੋਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "The rebate is offered to get payment in time; if it encouraged nobody, offering it would be pointless.",
          "छूट इसलिए दी जा रही है कि कर समय पर जमा हो; यदि इससे कोई प्रेरित न हो, तो छूट देना बेकार होगा।",
          "ਛੋਟ ਇਸ ਲਈ ਦਿੱਤੀ ਜਾ ਰਹੀ ਹੈ ਕਿ ਟੈਕਸ ਸਮੇਂ ਸਿਰ ਜਮ੍ਹਾਂ ਹੋਵੇ; ਜੇ ਇਸ ਨਾਲ ਕੋਈ ਪ੍ਰੇਰਿਤ ਨਾ ਹੋਵੇ, ਤਾਂ ਛੋਟ ਦੇਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Property owners will come to know of the rebate through this notice.",
          "संपत्ति मालिकों को इस सूचना से छूट के बारे में पता चलेगा।",
          "ਜਾਇਦਾਦ ਮਾਲਕਾਂ ਨੂੰ ਇਸ ਸੂਚਨਾ ਤੋਂ ਛੋਟ ਬਾਰੇ ਪਤਾ ਲੱਗੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "If no owner learnt of the rebate from the notice, the rebate could not lead anyone to pay in time.",
          "यदि सूचना से किसी मालिक को छूट का पता ही न चले, तो छूट किसी को समय पर कर देने के लिए प्रेरित नहीं कर सकती।",
          "ਜੇ ਸੂਚਨਾ ਤੋਂ ਕਿਸੇ ਮਾਲਕ ਨੂੰ ਛੋਟ ਦਾ ਪਤਾ ਹੀ ਨਾ ਲੱਗੇ, ਤਾਂ ਛੋਟ ਕਿਸੇ ਨੂੰ ਸਮੇਂ ਸਿਰ ਟੈਕਸ ਦੇਣ ਲਈ ਪ੍ਰੇਰਿਤ ਨਹੀਂ ਕਰ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "People who pay after 31 July will have to pay a fine.",
          "31 जुलाई के बाद कर जमा करने वालों को जुर्माना देना पड़ेगा।",
          "31 ਜੁਲਾਈ ਤੋਂ ਬਾਅਦ ਟੈਕਸ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਵਾਲਿਆਂ ਨੂੰ ਜੁਰਮਾਨਾ ਦੇਣਾ ਪਵੇਗਾ।",
        ),
        implicit: false,
        why: t(
          "The notice only says that those who pay in time get a rebate; it says nothing about a fine for late payers.",
          "सूचना केवल इतना कहती है कि समय पर कर देने वालों को छूट मिलेगी; देर से देने वालों पर जुर्माने की कोई बात नहीं है।",
          "ਸੂਚਨਾ ਸਿਰਫ਼ ਇੰਨਾ ਕਹਿੰਦੀ ਹੈ ਕਿ ਸਮੇਂ ਸਿਰ ਟੈਕਸ ਦੇਣ ਵਾਲਿਆਂ ਨੂੰ ਛੋਟ ਮਿਲੇਗੀ; ਦੇਰ ਨਾਲ ਦੇਣ ਵਾਲਿਆਂ ਉੱਤੇ ਜੁਰਮਾਨੇ ਦੀ ਕੋਈ ਗੱਲ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Ward offices will remain closed on working days in July.",
          "जुलाई में कामकाजी दिनों में वार्ड कार्यालय बंद रहेंगे।",
          "ਜੁਲਾਈ ਵਿੱਚ ਕੰਮ ਵਾਲੇ ਦਿਨਾਂ ਵਿੱਚ ਵਾਰਡ ਦਫ਼ਤਰ ਬੰਦ ਰਹਿਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "The words 'also stay open on Sundays' show that the offices open on Sundays as well as on working days, so this goes against the notice.",
          "'रविवार को भी खुले रहेंगे' से पता चलता है कि कार्यालय कामकाजी दिनों के साथ-साथ रविवार को भी खुलेंगे; इसलिए यह सूचना के उलट है।",
          "'ਐਤਵਾਰ ਨੂੰ ਵੀ ਖੁੱਲ੍ਹੇ ਰਹਿਣਗੇ' ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਦਫ਼ਤਰ ਕੰਮ ਵਾਲੇ ਦਿਨਾਂ ਦੇ ਨਾਲ-ਨਾਲ ਐਤਵਾਰ ਨੂੰ ਵੀ ਖੁੱਲ੍ਹਣਗੇ; ਇਸ ਲਈ ਇਹ ਸੂਚਨਾ ਦੇ ਉਲਟ ਹੈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* STA-QL-006 Surveys, comparisons and evidence                       */
  /* ------------------------------------------------------------------ */
  {
    id: "STA2-QL006-MOGA-MATHS-AVERAGE",
    ql: "STA-QL-006",
    difficulty: "EASY",
    statement: t(
      "Class 12 students of Khalsa School, Moga, scored an average of 82 marks in mathematics this year, so the principal says that the new way of teaching mathematics is working.",
      "खालसा स्कूल, मोगा के बारहवीं कक्षा के विद्यार्थियों ने इस वर्ष गणित में औसतन 82 अंक पाए, इसलिए प्रधानाचार्य कहते हैं कि गणित पढ़ाने का नया तरीका कारगर है।",
      "ਖ਼ਾਲਸਾ ਸਕੂਲ, ਮੋਗਾ ਦੇ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਇਸ ਸਾਲ ਗਣਿਤ ਵਿੱਚ ਔਸਤਨ 82 ਅੰਕ ਲਏ, ਇਸ ਲਈ ਪ੍ਰਿੰਸੀਪਲ ਕਹਿੰਦੇ ਹਨ ਕਿ ਗਣਿਤ ਪੜ੍ਹਾਉਣ ਦਾ ਨਵਾਂ ਤਰੀਕਾ ਕਾਰਗਰ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "Marks in mathematics show how well the students have learnt the subject.",
          "गणित के अंक बताते हैं कि विद्यार्थियों ने विषय कितनी अच्छी तरह सीखा है।",
          "ਗਣਿਤ ਦੇ ਅੰਕ ਦੱਸਦੇ ਹਨ ਕਿ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਵਿਸ਼ਾ ਕਿੰਨੀ ਚੰਗੀ ਤਰ੍ਹਾਂ ਸਿੱਖਿਆ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The principal judges the teaching only by marks; if marks did not reflect learning, they could not show that the new way works.",
          "प्रधानाचार्य पढ़ाई को केवल अंकों से परखते हैं; यदि अंक सीखने को न दर्शाते, तो उनसे नया तरीका कारगर साबित नहीं हो सकता।",
          "ਪ੍ਰਿੰਸੀਪਲ ਪੜ੍ਹਾਈ ਨੂੰ ਸਿਰਫ਼ ਅੰਕਾਂ ਨਾਲ ਪਰਖਦੇ ਹਨ; ਜੇ ਅੰਕ ਸਿੱਖਣ ਨੂੰ ਨਾ ਦਰਸਾਉਂਦੇ, ਤਾਂ ਉਨ੍ਹਾਂ ਨਾਲ ਨਵਾਂ ਤਰੀਕਾ ਕਾਰਗਰ ਸਾਬਤ ਨਹੀਂ ਹੋ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Every student of Class 12 scored more than 80 marks in mathematics.",
          "बारहवीं कक्षा के हर विद्यार्थी ने गणित में 80 से अधिक अंक पाए।",
          "ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੇ ਹਰ ਵਿਦਿਆਰਥੀ ਨੇ ਗਣਿਤ ਵਿੱਚ 80 ਤੋਂ ਵੱਧ ਅੰਕ ਲਏ।",
        ),
        implicit: false,
        why: t(
          "An average of 82 can include some low scores too; 'every student' is an extreme claim that is not needed.",
          "82 के औसत में कुछ कम अंक भी शामिल हो सकते हैं; 'हर विद्यार्थी' वाली बात बढ़ा-चढ़ाकर कही गई है और इसकी ज़रूरत नहीं।",
          "82 ਦੀ ਔਸਤ ਵਿੱਚ ਕੁਝ ਘੱਟ ਅੰਕ ਵੀ ਸ਼ਾਮਲ ਹੋ ਸਕਦੇ ਹਨ; 'ਹਰ ਵਿਦਿਆਰਥੀ' ਵਾਲੀ ਗੱਲ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗਈ ਹੈ ਅਤੇ ਇਸ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Khalsa School is the best school in Moga.",
          "खालसा स्कूल मोगा का सबसे अच्छा स्कूल है।",
          "ਖ਼ਾਲਸਾ ਸਕੂਲ ਮੋਗਾ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਸਕੂਲ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The principal does not compare the school with others; the word 'best' makes this extreme.",
          "प्रधानाचार्य स्कूल की तुलना दूसरे स्कूलों से नहीं करते; 'सबसे अच्छा' शब्द इसे बढ़ा-चढ़ाकर कहता है।",
          "ਪ੍ਰਿੰਸੀਪਲ ਸਕੂਲ ਦੀ ਤੁਲਨਾ ਹੋਰ ਸਕੂਲਾਂ ਨਾਲ ਨਹੀਂ ਕਰਦੇ; 'ਸਭ ਤੋਂ ਵਧੀਆ' ਸ਼ਬਦ ਇਸ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The new way of teaching was designed by teachers from outside Punjab.",
          "पढ़ाने का नया तरीका पंजाब से बाहर के शिक्षकों ने बनाया था।",
          "ਪੜ੍ਹਾਉਣ ਦਾ ਨਵਾਂ ਤਰੀਕਾ ਪੰਜਾਬ ਤੋਂ ਬਾਹਰਲੇ ਅਧਿਆਪਕਾਂ ਨੇ ਬਣਾਇਆ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "Who made the new way is not mentioned and does not matter to the principal's claim.",
          "नया तरीका किसने बनाया, इसका कोई ज़िक्र नहीं है और प्रधानाचार्य के दावे के लिए इसका कोई महत्त्व नहीं।",
          "ਨਵਾਂ ਤਰੀਕਾ ਕਿਸ ਨੇ ਬਣਾਇਆ, ਇਸ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਿੰਸੀਪਲ ਦੇ ਦਾਅਵੇ ਲਈ ਇਸ ਦੀ ਕੋਈ ਅਹਿਮੀਅਤ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL006-BATHINDA-WEATHER-SURVEY",
    ql: "STA-QL-006",
    difficulty: "EASY",
    statement: t(
      "In a survey of 500 farmers in Bathinda district, 70 per cent said they want weather information on their mobile phones. So the agriculture department will send daily weather messages to the farmers of the district.",
      "बठिंडा ज़िले के 500 किसानों के एक सर्वेक्षण में 70 प्रतिशत ने कहा कि वे अपने मोबाइल फ़ोन पर मौसम की जानकारी चाहते हैं। इसलिए कृषि विभाग ज़िले के किसानों को रोज़ मौसम के संदेश भेजेगा।",
      "ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਦੇ 500 ਕਿਸਾਨਾਂ ਦੇ ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ 70 ਪ੍ਰਤੀਸ਼ਤ ਨੇ ਕਿਹਾ ਕਿ ਉਹ ਆਪਣੇ ਮੋਬਾਈਲ ਫ਼ੋਨ ਉੱਤੇ ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਚਾਹੁੰਦੇ ਹਨ। ਇਸ ਲਈ ਖੇਤੀਬਾੜੀ ਵਿਭਾਗ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸਾਨਾਂ ਨੂੰ ਰੋਜ਼ ਮੌਸਮ ਦੇ ਸੁਨੇਹੇ ਭੇਜੇਗਾ।",
    ),
    assumptions: [
      {
        text: t(
          "The views of the 500 farmers surveyed reflect what farmers in the district want.",
          "सर्वेक्षण में शामिल 500 किसानों की राय ज़िले के किसानों की इच्छा को दर्शाती है।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਸ਼ਾਮਲ 500 ਕਿਸਾਨਾਂ ਦੀ ਰਾਏ ਜ਼ਿਲ੍ਹੇ ਦੇ ਕਿਸਾਨਾਂ ਦੀ ਇੱਛਾ ਨੂੰ ਦਰਸਾਉਂਦੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The department acts for the whole district on the basis of this survey; if the 500 farmers were not a fair sample, the decision would have no basis.",
          "विभाग इसी सर्वेक्षण के आधार पर पूरे ज़िले के लिए कदम उठा रहा है; यदि ये 500 किसान सही नमूना न हों, तो निर्णय का कोई आधार नहीं रहेगा।",
          "ਵਿਭਾਗ ਇਸੇ ਸਰਵੇਖਣ ਦੇ ਆਧਾਰ ਉੱਤੇ ਪੂਰੇ ਜ਼ਿਲ੍ਹੇ ਲਈ ਕਦਮ ਚੁੱਕ ਰਿਹਾ ਹੈ; ਜੇ ਇਹ 500 ਕਿਸਾਨ ਸਹੀ ਨਮੂਨਾ ਨਾ ਹੋਣ, ਤਾਂ ਫ਼ੈਸਲੇ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਰਹੇਗਾ।",
        ),
      },
      {
        text: t(
          "Farmers will be able to read and understand the weather messages.",
          "किसान मौसम के संदेशों को पढ़ और समझ सकेंगे।",
          "ਕਿਸਾਨ ਮੌਸਮ ਦੇ ਸੁਨੇਹਿਆਂ ਨੂੰ ਪੜ੍ਹ ਅਤੇ ਸਮਝ ਸਕਣਗੇ।",
        ),
        implicit: true,
        why: t(
          "If farmers could not understand the messages, sending them every day would be useless.",
          "यदि किसान संदेश समझ ही न सकें, तो उन्हें रोज़ भेजना बेकार होगा।",
          "ਜੇ ਕਿਸਾਨ ਸੁਨੇਹੇ ਸਮਝ ਹੀ ਨਾ ਸਕਣ, ਤਾਂ ਉਨ੍ਹਾਂ ਨੂੰ ਰੋਜ਼ ਭੇਜਣਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Every farmer in Bathinda district owns a mobile phone.",
          "बठिंडा ज़िले के हर किसान के पास मोबाइल फ़ोन है।",
          "ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਹਰ ਕਿਸਾਨ ਕੋਲ ਮੋਬਾਈਲ ਫ਼ੋਨ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The messages can help those who have phones; the plan does not need every single farmer to own one.",
          "संदेश उन किसानों के काम आएँगे जिनके पास फ़ोन है; योजना के लिए हर किसान के पास फ़ोन होना ज़रूरी नहीं।",
          "ਸੁਨੇਹੇ ਉਨ੍ਹਾਂ ਕਿਸਾਨਾਂ ਦੇ ਕੰਮ ਆਉਣਗੇ ਜਿਨ੍ਹਾਂ ਕੋਲ ਫ਼ੋਨ ਹੈ; ਯੋਜਨਾ ਲਈ ਹਰ ਕਿਸਾਨ ਕੋਲ ਫ਼ੋਨ ਹੋਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The survey was carried out by a private company.",
          "यह सर्वेक्षण एक निजी कंपनी ने किया था।",
          "ਇਹ ਸਰਵੇਖਣ ਇੱਕ ਨਿੱਜੀ ਕੰਪਨੀ ਨੇ ਕੀਤਾ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "Who did the survey is not stated and is not needed for the department's decision.",
          "सर्वेक्षण किसने किया, यह नहीं बताया गया और विभाग के निर्णय के लिए इसकी ज़रूरत नहीं।",
          "ਸਰਵੇਖਣ ਕਿਸ ਨੇ ਕੀਤਾ, ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ ਅਤੇ ਵਿਭਾਗ ਦੇ ਫ਼ੈਸਲੇ ਲਈ ਇਸ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL006-GUEST-HOUSE-RATING",
    ql: "STA-QL-006",
    difficulty: "EASY",
    statement: t(
      "Virasat Guest House in Anandpur Sahib received an average rating of 9 out of 10 in the tourism department's feedback forms, so the department has put it on its list of recommended places to stay.",
      "पर्यटन विभाग के राय-पत्रों में आनंदपुर साहिब के विरासत गेस्ट हाउस को 10 में से औसतन 9 अंक मिले, इसलिए विभाग ने उसे ठहरने की सुझाई गई जगहों की सूची में रखा है।",
      "ਸੈਰ-ਸਪਾਟਾ ਵਿਭਾਗ ਦੇ ਰਾਏ-ਪੱਤਰਾਂ ਵਿੱਚ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਦੇ ਵਿਰਾਸਤ ਗੈਸਟ ਹਾਊਸ ਨੂੰ 10 ਵਿੱਚੋਂ ਔਸਤਨ 9 ਅੰਕ ਮਿਲੇ, ਇਸ ਲਈ ਵਿਭਾਗ ਨੇ ਉਸ ਨੂੰ ਠਹਿਰਨ ਲਈ ਸੁਝਾਈਆਂ ਥਾਵਾਂ ਦੀ ਸੂਚੀ ਵਿੱਚ ਰੱਖਿਆ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "Guests' ratings give a fair picture of how good a guest house is.",
          "मेहमानों के दिए अंक सही-सही बताते हैं कि कोई गेस्ट हाउस कितना अच्छा है।",
          "ਮਹਿਮਾਨਾਂ ਦੇ ਦਿੱਤੇ ਅੰਕ ਸਹੀ-ਸਹੀ ਦੱਸਦੇ ਹਨ ਕਿ ਕੋਈ ਗੈਸਟ ਹਾਊਸ ਕਿੰਨਾ ਚੰਗਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The department chose the guest house because of its ratings; if ratings said nothing about quality, the choice would make no sense.",
          "विभाग ने गेस्ट हाउस को उसके अंकों के कारण चुना; यदि अंक गुणवत्ता के बारे में कुछ न बताते, तो यह चुनाव बेमतलब होता।",
          "ਵਿਭਾਗ ਨੇ ਗੈਸਟ ਹਾਊਸ ਨੂੰ ਉਸ ਦੇ ਅੰਕਾਂ ਕਾਰਨ ਚੁਣਿਆ; ਜੇ ਅੰਕ ਗੁਣਵੱਤਾ ਬਾਰੇ ਕੁਝ ਨਾ ਦੱਸਦੇ, ਤਾਂ ਇਹ ਚੋਣ ਬੇਮਤਲਬ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Virasat Guest House is the cheapest place to stay in Anandpur Sahib.",
          "विरासत गेस्ट हाउस आनंदपुर साहिब में ठहरने की सबसे सस्ती जगह है।",
          "ਵਿਰਾਸਤ ਗੈਸਟ ਹਾਊਸ ਅਨੰਦਪੁਰ ਸਾਹਿਬ ਵਿੱਚ ਠਹਿਰਨ ਦੀ ਸਭ ਤੋਂ ਸਸਤੀ ਥਾਂ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Price is not mentioned at all; the choice is based only on the ratings.",
          "किराये का कोई ज़िक्र ही नहीं है; चुनाव केवल अंकों के आधार पर हुआ है।",
          "ਕਿਰਾਏ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਹੀ ਨਹੀਂ ਹੈ; ਚੋਣ ਸਿਰਫ਼ ਅੰਕਾਂ ਦੇ ਆਧਾਰ ਉੱਤੇ ਹੋਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every guest gave the guest house 9 out of 10.",
          "हर मेहमान ने गेस्ट हाउस को 10 में से 9 अंक दिए।",
          "ਹਰ ਮਹਿਮਾਨ ਨੇ ਗੈਸਟ ਹਾਊਸ ਨੂੰ 10 ਵਿੱਚੋਂ 9 ਅੰਕ ਦਿੱਤੇ।",
        ),
        implicit: false,
        why: t(
          "9 is the average, so some guests may have given more and some less; 'every guest' is not needed.",
          "9 औसत है, इसलिए कुछ मेहमानों ने अधिक और कुछ ने कम अंक दिए होंगे; 'हर मेहमान' वाली बात ज़रूरी नहीं।",
          "9 ਔਸਤ ਹੈ, ਇਸ ਲਈ ਕੁਝ ਮਹਿਮਾਨਾਂ ਨੇ ਵੱਧ ਅਤੇ ਕੁਝ ਨੇ ਘੱਟ ਅੰਕ ਦਿੱਤੇ ਹੋ ਸਕਦੇ ਹਨ; 'ਹਰ ਮਹਿਮਾਨ' ਵਾਲੀ ਗੱਲ ਜ਼ਰੂਰੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The department's list has only guest houses and no hotels.",
          "विभाग की सूची में केवल गेस्ट हाउस हैं, कोई होटल नहीं।",
          "ਵਿਭਾਗ ਦੀ ਸੂਚੀ ਵਿੱਚ ਸਿਰਫ਼ ਗੈਸਟ ਹਾਊਸ ਹਨ, ਕੋਈ ਹੋਟਲ ਨਹੀਂ।",
        ),
        implicit: false,
        why: t(
          "What else is on the list is not mentioned and does not matter here; the word 'only' makes it extreme.",
          "सूची में और क्या है, इसका कोई ज़िक्र नहीं और यहाँ इसका कोई महत्त्व नहीं; 'केवल' शब्द इसे बढ़ा-चढ़ाकर कहता है।",
          "ਸੂਚੀ ਵਿੱਚ ਹੋਰ ਕੀ ਹੈ, ਇਸ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਅਤੇ ਇੱਥੇ ਇਸ ਦੀ ਕੋਈ ਅਹਿਮੀਅਤ ਨਹੀਂ; 'ਸਿਰਫ਼' ਸ਼ਬਦ ਇਸ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL006-JALANDHAR-CYCLE-SCHEME",
    ql: "STA-QL-006",
    difficulty: "MEDIUM",
    statement: t(
      "The Jalandhar Municipal Corporation plans to start a public bicycle scheme like the one in Chandigarh, because that scheme cut short car trips in Chandigarh by 15 per cent.",
      "जालंधर नगर निगम चंडीगढ़ जैसी सार्वजनिक साइकिल योजना शुरू करने की तैयारी में है, क्योंकि उस योजना से चंडीगढ़ में कार की छोटी यात्राएँ 15 प्रतिशत कम हो गईं।",
      "ਜਲੰਧਰ ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ ਵਰਗੀ ਜਨਤਕ ਸਾਈਕਲ ਯੋਜਨਾ ਸ਼ੁਰੂ ਕਰਨ ਦੀ ਤਿਆਰੀ ਵਿੱਚ ਹੈ, ਕਿਉਂਕਿ ਉਸ ਯੋਜਨਾ ਨਾਲ ਚੰਡੀਗੜ੍ਹ ਵਿੱਚ ਕਾਰ ਦੇ ਛੋਟੇ ਸਫ਼ਰ 15 ਪ੍ਰਤੀਸ਼ਤ ਘਟ ਗਏ।",
    ),
    assumptions: [
      {
        text: t(
          "Conditions in Jalandhar are similar enough to those in Chandigarh for the scheme to work there too.",
          "जालंधर के हालात चंडीगढ़ से इतने मिलते-जुलते हैं कि यह योजना वहाँ भी काम कर सके।",
          "ਜਲੰਧਰ ਦੇ ਹਾਲਾਤ ਚੰਡੀਗੜ੍ਹ ਨਾਲ ਇੰਨੇ ਮਿਲਦੇ-ਜੁਲਦੇ ਹਨ ਕਿ ਇਹ ਯੋਜਨਾ ਉੱਥੇ ਵੀ ਕੰਮ ਕਰ ਸਕੇ।",
        ),
        implicit: true,
        why: t(
          "The corporation copies the scheme because of Chandigarh's result; if the two cities were too different, that result would tell it nothing.",
          "निगम चंडीगढ़ के परिणाम को देखकर योजना अपना रहा है; यदि दोनों शहर बहुत अलग होते, तो उस परिणाम से कुछ पता नहीं चलता।",
          "ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ ਦੇ ਨਤੀਜੇ ਨੂੰ ਵੇਖ ਕੇ ਯੋਜਨਾ ਅਪਣਾ ਰਿਹਾ ਹੈ; ਜੇ ਦੋਵੇਂ ਸ਼ਹਿਰ ਬਹੁਤ ਵੱਖਰੇ ਹੁੰਦੇ, ਤਾਂ ਉਸ ਨਤੀਜੇ ਤੋਂ ਕੁਝ ਪਤਾ ਨਾ ਲੱਗਦਾ।",
        ),
      },
      {
        text: t(
          "The 15 per cent fall in car trips reported from Chandigarh is correct.",
          "चंडीगढ़ से बताई गई कार यात्राओं में 15 प्रतिशत की कमी सही है।",
          "ਚੰਡੀਗੜ੍ਹ ਤੋਂ ਦੱਸੀ ਗਈ ਕਾਰ ਦੇ ਸਫ਼ਰਾਂ ਵਿੱਚ 15 ਪ੍ਰਤੀਸ਼ਤ ਦੀ ਕਮੀ ਸਹੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The plan rests on this figure; if the figure were wrong, there would be no reason to copy the scheme.",
          "योजना इसी आँकड़े पर टिकी है; यदि आँकड़ा गलत हो, तो योजना अपनाने का कोई कारण नहीं रहेगा।",
          "ਯੋਜਨਾ ਇਸੇ ਅੰਕੜੇ ਉੱਤੇ ਟਿਕੀ ਹੈ; ਜੇ ਅੰਕੜਾ ਗ਼ਲਤ ਹੋਵੇ, ਤਾਂ ਯੋਜਨਾ ਅਪਣਾਉਣ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਰਹੇਗਾ।",
        ),
      },
      {
        text: t(
          "Chandigarh is a cleaner city than Jalandhar.",
          "चंडीगढ़ जालंधर से अधिक साफ़ शहर है।",
          "ਚੰਡੀਗੜ੍ਹ ਜਲੰਧਰ ਨਾਲੋਂ ਵੱਧ ਸਾਫ਼ ਸ਼ਹਿਰ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "The corporation looks only at the effect of the scheme, not at how clean the two cities are.",
          "निगम केवल योजना के असर को देख रहा है, दोनों शहरों की सफ़ाई को नहीं।",
          "ਨਿਗਮ ਸਿਰਫ਼ ਯੋਜਨਾ ਦੇ ਅਸਰ ਨੂੰ ਵੇਖ ਰਿਹਾ ਹੈ, ਦੋਵਾਂ ਸ਼ਹਿਰਾਂ ਦੀ ਸਫ਼ਾਈ ਨੂੰ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Short car trips in Jalandhar will fall by exactly 15 per cent.",
          "जालंधर में कार की छोटी यात्राएँ ठीक 15 प्रतिशत ही कम होंगी।",
          "ਜਲੰਧਰ ਵਿੱਚ ਕਾਰ ਦੇ ਛੋਟੇ ਸਫ਼ਰ ਠੀਕ 15 ਪ੍ਰਤੀਸ਼ਤ ਹੀ ਘਟਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "The corporation hopes for a similar effect, but it need not expect the very same figure; 'exactly' is too strong.",
          "निगम मिलते-जुलते असर की आशा करता है, पर उसे ठीक वही आँकड़ा मानने की ज़रूरत नहीं; 'ठीक' शब्द बहुत कड़ा है।",
          "ਨਿਗਮ ਮਿਲਦੇ-ਜੁਲਦੇ ਅਸਰ ਦੀ ਆਸ ਕਰਦਾ ਹੈ, ਪਰ ਉਸ ਨੂੰ ਠੀਕ ਉਹੀ ਅੰਕੜਾ ਮੰਨਣ ਦੀ ਲੋੜ ਨਹੀਂ; 'ਠੀਕ' ਸ਼ਬਦ ਬਹੁਤ ਸਖ਼ਤ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL006-BARNALA-ACADEMY-RESULTS",
    ql: "STA-QL-006",
    difficulty: "MEDIUM",
    statement: t(
      "The district welfare office has chosen Prerna Academy, Barnala, to coach 200 students from poor families for the Punjab Police constable exam, because more than 100 of its students have cleared this exam in each of the last five years.",
      "ज़िला कल्याण कार्यालय ने गरीब परिवारों के 200 विद्यार्थियों को पंजाब पुलिस सिपाही भर्ती परीक्षा की तैयारी कराने के लिए प्रेरणा अकादमी, बरनाला को चुना है, क्योंकि पिछले पाँच वर्षों में हर वर्ष उसके 100 से अधिक विद्यार्थियों ने यह परीक्षा पास की है।",
      "ਜ਼ਿਲ੍ਹਾ ਭਲਾਈ ਦਫ਼ਤਰ ਨੇ ਗ਼ਰੀਬ ਪਰਿਵਾਰਾਂ ਦੇ 200 ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਪੰਜਾਬ ਪੁਲਿਸ ਸਿਪਾਹੀ ਭਰਤੀ ਪ੍ਰੀਖਿਆ ਦੀ ਤਿਆਰੀ ਕਰਵਾਉਣ ਲਈ ਪ੍ਰੇਰਨਾ ਅਕਾਦਮੀ, ਬਰਨਾਲਾ ਨੂੰ ਚੁਣਿਆ ਹੈ, ਕਿਉਂਕਿ ਪਿਛਲੇ ਪੰਜ ਸਾਲਾਂ ਵਿੱਚ ਹਰ ਸਾਲ ਉਸ ਦੇ 100 ਤੋਂ ਵੱਧ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਇਹ ਪ੍ਰੀਖਿਆ ਪਾਸ ਕੀਤੀ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "The past results of an academy show how good its coaching is.",
          "किसी अकादमी के पिछले परिणाम बताते हैं कि उसकी पढ़ाई कितनी अच्छी है।",
          "ਕਿਸੇ ਅਕਾਦਮੀ ਦੇ ਪਿਛਲੇ ਨਤੀਜੇ ਦੱਸਦੇ ਹਨ ਕਿ ਉਸ ਦੀ ਪੜ੍ਹਾਈ ਕਿੰਨੀ ਚੰਗੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The office chose the academy only for its past results; if results said nothing about the coaching, the choice would make no sense.",
          "कार्यालय ने अकादमी को केवल उसके पिछले परिणामों के कारण चुना; यदि परिणाम पढ़ाई के बारे में कुछ न बताते, तो यह चुनाव बेमतलब होता।",
          "ਦਫ਼ਤਰ ਨੇ ਅਕਾਦਮੀ ਨੂੰ ਸਿਰਫ਼ ਉਸ ਦੇ ਪਿਛਲੇ ਨਤੀਜਿਆਂ ਕਾਰਨ ਚੁਣਿਆ; ਜੇ ਨਤੀਜੇ ਪੜ੍ਹਾਈ ਬਾਰੇ ਕੁਝ ਨਾ ਦੱਸਦੇ, ਤਾਂ ਇਹ ਚੋਣ ਬੇਮਤਲਬ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "All 200 students coached at the academy will clear the exam.",
          "अकादमी में तैयारी करने वाले सभी 200 विद्यार्थी परीक्षा पास कर लेंगे।",
          "ਅਕਾਦਮੀ ਵਿੱਚ ਤਿਆਰੀ ਕਰਨ ਵਾਲੇ ਸਾਰੇ 200 ਵਿਦਿਆਰਥੀ ਪ੍ਰੀਖਿਆ ਪਾਸ ਕਰ ਲੈਣਗੇ।",
        ),
        implicit: false,
        why: t(
          "Good past results make success more likely, not certain for everyone; 'all 200' is an extreme claim.",
          "अच्छे पिछले परिणाम सफलता की संभावना बढ़ाते हैं, हर किसी के लिए उसे पक्का नहीं करते; 'सभी 200' बढ़ा-चढ़ाकर कही गई बात है।",
          "ਚੰਗੇ ਪਿਛਲੇ ਨਤੀਜੇ ਸਫ਼ਲਤਾ ਦੀ ਸੰਭਾਵਨਾ ਵਧਾਉਂਦੇ ਹਨ, ਹਰ ਕਿਸੇ ਲਈ ਉਸ ਨੂੰ ਪੱਕਾ ਨਹੀਂ ਕਰਦੇ; 'ਸਾਰੇ 200' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "More than 100 students of Prerna Academy cleared the exam last year.",
          "पिछले वर्ष प्रेरणा अकादमी के 100 से अधिक विद्यार्थियों ने परीक्षा पास की।",
          "ਪਿਛਲੇ ਸਾਲ ਪ੍ਰੇਰਨਾ ਅਕਾਦਮੀ ਦੇ 100 ਤੋਂ ਵੱਧ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਪ੍ਰੀਖਿਆ ਪਾਸ ਕੀਤੀ।",
        ),
        implicit: false,
        why: t(
          "Last year is one of the last five years, so this is already stated; a stated fact is not an assumption.",
          "पिछला वर्ष भी पिछले पाँच वर्षों में शामिल है, इसलिए यह बात कथन में पहले से कही गई है; कही गई बात पूर्वधारणा नहीं होती।",
          "ਪਿਛਲਾ ਸਾਲ ਵੀ ਪਿਛਲੇ ਪੰਜ ਸਾਲਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹੈ, ਇਸ ਲਈ ਇਹ ਗੱਲ ਕਥਨ ਵਿੱਚ ਪਹਿਲਾਂ ਹੀ ਕਹੀ ਗਈ ਹੈ; ਕਹੀ ਗਈ ਗੱਲ ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Prerna Academy charges the lowest fees in Barnala.",
          "प्रेरणा अकादमी बरनाला में सबसे कम फ़ीस लेती है।",
          "ਪ੍ਰੇਰਨਾ ਅਕਾਦਮੀ ਬਰਨਾਲਾ ਵਿੱਚ ਸਭ ਤੋਂ ਘੱਟ ਫ਼ੀਸ ਲੈਂਦੀ ਹੈ।",
        ),
        implicit: false,
        why: t(
          "Fees are not mentioned; the office chose the academy because of its results.",
          "फ़ीस का कोई ज़िक्र नहीं है; कार्यालय ने अकादमी को उसके परिणामों के कारण चुना है।",
          "ਫ਼ੀਸ ਦਾ ਕੋਈ ਜ਼ਿਕਰ ਨਹੀਂ ਹੈ; ਦਫ਼ਤਰ ਨੇ ਅਕਾਦਮੀ ਨੂੰ ਉਸ ਦੇ ਨਤੀਜਿਆਂ ਕਾਰਨ ਚੁਣਿਆ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL006-RUPNAGAR-BUS-PASS-STUDY",
    ql: "STA-QL-006",
    difficulty: "MEDIUM",
    statement: t(
      "A study of college students in Rupnagar found that bus fares take up 30 per cent of their monthly spending. On this basis, a students' union has asked the state government to give free bus passes to college students all over Punjab.",
      "रूपनगर के कॉलेज विद्यार्थियों पर हुए एक अध्ययन में पाया गया कि उनके मासिक खर्च का 30 प्रतिशत बस किराये में जाता है। इसी आधार पर एक छात्र संघ ने राज्य सरकार से पूरे पंजाब के कॉलेज विद्यार्थियों को मुफ़्त बस पास देने की माँग की है।",
      "ਰੂਪਨਗਰ ਦੇ ਕਾਲਜ ਵਿਦਿਆਰਥੀਆਂ ਉੱਤੇ ਹੋਏ ਇੱਕ ਅਧਿਐਨ ਵਿੱਚ ਪਤਾ ਲੱਗਿਆ ਕਿ ਉਨ੍ਹਾਂ ਦੇ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚੇ ਦਾ 30 ਪ੍ਰਤੀਸ਼ਤ ਬੱਸ ਕਿਰਾਏ ਵਿੱਚ ਜਾਂਦਾ ਹੈ। ਇਸੇ ਆਧਾਰ ਉੱਤੇ ਇੱਕ ਵਿਦਿਆਰਥੀ ਜਥੇਬੰਦੀ ਨੇ ਰਾਜ ਸਰਕਾਰ ਤੋਂ ਪੂਰੇ ਪੰਜਾਬ ਦੇ ਕਾਲਜ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਮੁਫ਼ਤ ਬੱਸ ਪਾਸ ਦੇਣ ਦੀ ਮੰਗ ਕੀਤੀ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "What the study found in Rupnagar holds broadly for college students in other parts of Punjab too.",
          "रूपनगर के अध्ययन का नतीजा मोटे तौर पर पंजाब के दूसरे हिस्सों के कॉलेज विद्यार्थियों पर भी लागू होता है।",
          "ਰੂਪਨਗਰ ਦੇ ਅਧਿਐਨ ਦਾ ਨਤੀਜਾ ਮੋਟੇ ਤੌਰ ਉੱਤੇ ਪੰਜਾਬ ਦੇ ਹੋਰ ਹਿੱਸਿਆਂ ਦੇ ਕਾਲਜ ਵਿਦਿਆਰਥੀਆਂ ਉੱਤੇ ਵੀ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The union asks for passes in all of Punjab on the basis of one town's study; this makes sense only if students elsewhere face similar costs.",
          "संघ एक शहर के अध्ययन के आधार पर पूरे पंजाब के लिए पास माँग रहा है; यह तभी ठीक है जब दूसरी जगहों के विद्यार्थियों का खर्च भी ऐसा ही हो।",
          "ਜਥੇਬੰਦੀ ਇੱਕ ਸ਼ਹਿਰ ਦੇ ਅਧਿਐਨ ਦੇ ਆਧਾਰ ਉੱਤੇ ਪੂਰੇ ਪੰਜਾਬ ਲਈ ਪਾਸ ਮੰਗ ਰਹੀ ਹੈ; ਇਹ ਤਾਂ ਹੀ ਠੀਕ ਹੈ ਜੇ ਹੋਰ ਥਾਵਾਂ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਖ਼ਰਚਾ ਵੀ ਅਜਿਹਾ ਹੀ ਹੋਵੇ।",
        ),
      },
      {
        text: t(
          "Free bus passes would reduce the money that students spend each month.",
          "मुफ़्त बस पास से विद्यार्थियों का मासिक खर्च कम होगा।",
          "ਮੁਫ਼ਤ ਬੱਸ ਪਾਸ ਨਾਲ ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚਾ ਘਟੇਗਾ।",
        ),
        implicit: true,
        why: t(
          "If free passes did not cut students' spending, asking for them on the basis of this study would be pointless.",
          "यदि मुफ़्त पास से विद्यार्थियों का खर्च न घटे, तो इस अध्ययन के आधार पर उनकी माँग करना बेकार होगा।",
          "ਜੇ ਮੁਫ਼ਤ ਪਾਸ ਨਾਲ ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਖ਼ਰਚਾ ਨਾ ਘਟੇ, ਤਾਂ ਇਸ ਅਧਿਐਨ ਦੇ ਆਧਾਰ ਉੱਤੇ ਉਨ੍ਹਾਂ ਦੀ ਮੰਗ ਕਰਨਾ ਬੇਕਾਰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Students in Rupnagar spend more on bus fares than students anywhere else in Punjab.",
          "रूपनगर के विद्यार्थी पंजाब में किसी भी दूसरी जगह के विद्यार्थियों से अधिक बस किराया खर्च करते हैं।",
          "ਰੂਪਨਗਰ ਦੇ ਵਿਦਿਆਰਥੀ ਪੰਜਾਬ ਵਿੱਚ ਕਿਸੇ ਵੀ ਹੋਰ ਥਾਂ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨਾਲੋਂ ਵੱਧ ਬੱਸ ਕਿਰਾਇਆ ਖ਼ਰਚਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The study does not compare places; such a claim would even weaken the union's demand for the whole of Punjab.",
          "अध्ययन जगहों की तुलना नहीं करता; ऐसी बात तो पूरे पंजाब के लिए की गई माँग को कमज़ोर कर देगी।",
          "ਅਧਿਐਨ ਥਾਵਾਂ ਦੀ ਤੁਲਨਾ ਨਹੀਂ ਕਰਦਾ; ਅਜਿਹੀ ਗੱਲ ਤਾਂ ਪੂਰੇ ਪੰਜਾਬ ਲਈ ਕੀਤੀ ਮੰਗ ਨੂੰ ਕਮਜ਼ੋਰ ਕਰ ਦੇਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "The study was carried out by teachers of a government college.",
          "यह अध्ययन एक सरकारी कॉलेज के शिक्षकों ने किया था।",
          "ਇਹ ਅਧਿਐਨ ਇੱਕ ਸਰਕਾਰੀ ਕਾਲਜ ਦੇ ਅਧਿਆਪਕਾਂ ਨੇ ਕੀਤਾ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "Who did the study is not stated and is not needed for the union's demand.",
          "अध्ययन किसने किया, यह नहीं बताया गया और संघ की माँग के लिए इसकी ज़रूरत नहीं।",
          "ਅਧਿਐਨ ਕਿਸ ਨੇ ਕੀਤਾ, ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ ਅਤੇ ਜਥੇਬੰਦੀ ਦੀ ਮੰਗ ਲਈ ਇਸ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL006-PHONE-SURVEY-ELECTION",
    ql: "STA-QL-006",
    difficulty: "MEDIUM",
    statement: t(
      "In a telephone survey of 1,000 voters across Punjab, 60 per cent named drinking water as their biggest problem. From this, a news channel concluded that drinking water will be the main issue in the coming elections.",
      "पूरे पंजाब के 1,000 मतदाताओं के टेलीफ़ोन सर्वेक्षण में 60 प्रतिशत ने पीने के पानी को अपनी सबसे बड़ी समस्या बताया। इससे एक समाचार चैनल ने निष्कर्ष निकाला कि आने वाले चुनावों में पीने का पानी मुख्य मुद्दा होगा।",
      "ਪੂਰੇ ਪੰਜਾਬ ਦੇ 1,000 ਵੋਟਰਾਂ ਦੇ ਟੈਲੀਫ਼ੋਨ ਸਰਵੇਖਣ ਵਿੱਚ 60 ਪ੍ਰਤੀਸ਼ਤ ਨੇ ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਨੂੰ ਆਪਣੀ ਸਭ ਤੋਂ ਵੱਡੀ ਸਮੱਸਿਆ ਦੱਸਿਆ। ਇਸ ਤੋਂ ਇੱਕ ਖ਼ਬਰ ਚੈਨਲ ਨੇ ਸਿੱਟਾ ਕੱਢਿਆ ਕਿ ਆਉਣ ਵਾਲੀਆਂ ਚੋਣਾਂ ਵਿੱਚ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਮੁੱਖ ਮੁੱਦਾ ਹੋਵੇਗਾ।",
    ),
    assumptions: [
      {
        text: t(
          "The voters in the survey gave their real opinions.",
          "सर्वेक्षण में मतदाताओं ने अपनी सच्ची राय दी।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਵੋਟਰਾਂ ਨੇ ਆਪਣੀ ਸੱਚੀ ਰਾਏ ਦਿੱਤੀ।",
        ),
        implicit: true,
        why: t(
          "If the answers did not show what voters really think, the channel could not draw any conclusion from them.",
          "यदि जवाब मतदाताओं की असली सोच न दिखाते, तो चैनल उनसे कोई निष्कर्ष नहीं निकाल सकता था।",
          "ਜੇ ਜਵਾਬ ਵੋਟਰਾਂ ਦੀ ਅਸਲ ਸੋਚ ਨਾ ਦਿਖਾਉਂਦੇ, ਤਾਂ ਚੈਨਲ ਉਨ੍ਹਾਂ ਤੋਂ ਕੋਈ ਸਿੱਟਾ ਨਹੀਂ ਕੱਢ ਸਕਦਾ ਸੀ।",
        ),
      },
      {
        text: t(
          "The 1,000 voters surveyed are a fair sample of the voters of Punjab.",
          "सर्वेक्षण में शामिल 1,000 मतदाता पंजाब के मतदाताओं का सही नमूना हैं।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਸ਼ਾਮਲ 1,000 ਵੋਟਰ ਪੰਜਾਬ ਦੇ ਵੋਟਰਾਂ ਦਾ ਸਹੀ ਨਮੂਨਾ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The channel speaks about the whole state from 1,000 answers; this works only if those voters stand for the rest.",
          "चैनल 1,000 जवाबों के आधार पर पूरे राज्य की बात करता है; यह तभी ठीक है जब ये मतदाता बाकी मतदाताओं जैसे हों।",
          "ਚੈਨਲ 1,000 ਜਵਾਬਾਂ ਦੇ ਆਧਾਰ ਉੱਤੇ ਪੂਰੇ ਰਾਜ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ; ਇਹ ਤਾਂ ਹੀ ਠੀਕ ਹੈ ਜੇ ਇਹ ਵੋਟਰ ਬਾਕੀ ਵੋਟਰਾਂ ਵਰਗੇ ਹੋਣ।",
        ),
      },
      {
        text: t(
          "In every district of Punjab, 60 per cent of voters think drinking water is the biggest problem.",
          "पंजाब के हर ज़िले में 60 प्रतिशत मतदाता पीने के पानी को सबसे बड़ी समस्या मानते हैं।",
          "ਪੰਜਾਬ ਦੇ ਹਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ 60 ਪ੍ਰਤੀਸ਼ਤ ਵੋਟਰ ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਨੂੰ ਸਭ ਤੋਂ ਵੱਡੀ ਸਮੱਸਿਆ ਮੰਨਦੇ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "60 per cent is the figure for the whole sample; the survey says nothing about each district, and 'every' makes it extreme.",
          "60 प्रतिशत पूरे नमूने का आँकड़ा है; सर्वेक्षण हर ज़िले के बारे में कुछ नहीं कहता, और 'हर' शब्द इसे बढ़ा-चढ़ाकर कहता है।",
          "60 ਪ੍ਰਤੀਸ਼ਤ ਪੂਰੇ ਨਮੂਨੇ ਦਾ ਅੰਕੜਾ ਹੈ; ਸਰਵੇਖਣ ਹਰ ਜ਼ਿਲ੍ਹੇ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ, ਅਤੇ 'ਹਰ' ਸ਼ਬਦ ਇਸ ਨੂੰ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹਿੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The survey was paid for by a political party.",
          "इस सर्वेक्षण का खर्च एक राजनीतिक दल ने उठाया था।",
          "ਇਸ ਸਰਵੇਖਣ ਦਾ ਖ਼ਰਚਾ ਇੱਕ ਸਿਆਸੀ ਪਾਰਟੀ ਨੇ ਚੁੱਕਿਆ ਸੀ।",
        ),
        implicit: false,
        why: t(
          "Who paid for the survey is not stated and is not needed for the channel's conclusion.",
          "सर्वेक्षण का खर्च किसने उठाया, यह नहीं बताया गया और चैनल के निष्कर्ष के लिए इसकी ज़रूरत नहीं।",
          "ਸਰਵੇਖਣ ਦਾ ਖ਼ਰਚਾ ਕਿਸ ਨੇ ਚੁੱਕਿਆ, ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ ਅਤੇ ਚੈਨਲ ਦੇ ਸਿੱਟੇ ਲਈ ਇਸ ਦੀ ਲੋੜ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL006-FEROZEPUR-HEART-HOSPITALS",
    ql: "STA-QL-006",
    difficulty: "HARD",
    statement: t(
      "Last year, Jeevan Jyoti Hospital in Ferozepur had 12 deaths out of 400 heart operations, while Sanjivani Hospital in the same city had 6 deaths out of 400. A health magazine therefore advised heart patients in Ferozepur to choose Sanjivani Hospital.",
      "पिछले वर्ष फ़िरोज़पुर के जीवन ज्योति अस्पताल में 400 दिल के ऑपरेशनों में 12 मौतें हुईं, जबकि उसी शहर के संजीवनी अस्पताल में 400 में से 6 मौतें हुईं। इसलिए एक स्वास्थ्य पत्रिका ने फ़िरोज़पुर के दिल के मरीज़ों को संजीवनी अस्पताल चुनने की सलाह दी।",
      "ਪਿਛਲੇ ਸਾਲ ਫ਼ਿਰੋਜ਼ਪੁਰ ਦੇ ਜੀਵਨ ਜੋਤੀ ਹਸਪਤਾਲ ਵਿੱਚ ਦਿਲ ਦੇ 400 ਅਪਰੇਸ਼ਨਾਂ ਵਿੱਚ 12 ਮੌਤਾਂ ਹੋਈਆਂ, ਜਦਕਿ ਉਸੇ ਸ਼ਹਿਰ ਦੇ ਸੰਜੀਵਨੀ ਹਸਪਤਾਲ ਵਿੱਚ 400 ਵਿੱਚੋਂ 6 ਮੌਤਾਂ ਹੋਈਆਂ। ਇਸ ਲਈ ਇੱਕ ਸਿਹਤ ਰਸਾਲੇ ਨੇ ਫ਼ਿਰੋਜ਼ਪੁਰ ਦੇ ਦਿਲ ਦੇ ਮਰੀਜ਼ਾਂ ਨੂੰ ਸੰਜੀਵਨੀ ਹਸਪਤਾਲ ਚੁਣਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ।",
    ),
    assumptions: [
      {
        text: t(
          "The patients operated on in the two hospitals were about equally serious cases.",
          "दोनों अस्पतालों में जिन मरीज़ों के ऑपरेशन हुए, उनकी बीमारी लगभग एक जैसी गंभीर थी।",
          "ਦੋਵਾਂ ਹਸਪਤਾਲਾਂ ਵਿੱਚ ਜਿਨ੍ਹਾਂ ਮਰੀਜ਼ਾਂ ਦੇ ਅਪਰੇਸ਼ਨ ਹੋਏ, ਉਨ੍ਹਾਂ ਦੀ ਬਿਮਾਰੀ ਲਗਭਗ ਇੱਕੋ ਜਿਹੀ ਗੰਭੀਰ ਸੀ।",
        ),
        implicit: true,
        why: t(
          "If one hospital took far more serious cases, its higher number of deaths would say nothing about its care, and the advice would have no basis.",
          "यदि एक अस्पताल में कहीं अधिक गंभीर मरीज़ आते, तो वहाँ की अधिक मौतें उसके इलाज के बारे में कुछ नहीं बतातीं और सलाह का कोई आधार न रहता।",
          "ਜੇ ਇੱਕ ਹਸਪਤਾਲ ਵਿੱਚ ਕਿਤੇ ਵੱਧ ਗੰਭੀਰ ਮਰੀਜ਼ ਆਉਂਦੇ, ਤਾਂ ਉੱਥੋਂ ਦੀਆਂ ਵੱਧ ਮੌਤਾਂ ਉਸ ਦੇ ਇਲਾਜ ਬਾਰੇ ਕੁਝ ਨਾ ਦੱਸਦੀਆਂ ਅਤੇ ਸਲਾਹ ਦਾ ਕੋਈ ਆਧਾਰ ਨਾ ਰਹਿੰਦਾ।",
        ),
      },
      {
        text: t(
          "Deaths after heart operations are a fair measure of a hospital's heart care.",
          "दिल के ऑपरेशन के बाद होने वाली मौतें किसी अस्पताल के दिल के इलाज को परखने का सही पैमाना हैं।",
          "ਦਿਲ ਦੇ ਅਪਰੇਸ਼ਨ ਤੋਂ ਬਾਅਦ ਹੋਣ ਵਾਲੀਆਂ ਮੌਤਾਂ ਕਿਸੇ ਹਸਪਤਾਲ ਦੇ ਦਿਲ ਦੇ ਇਲਾਜ ਨੂੰ ਪਰਖਣ ਦਾ ਸਹੀ ਪੈਮਾਨਾ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "The magazine judges the hospitals only by these deaths; if they did not reflect the quality of care, the advice would make no sense.",
          "पत्रिका अस्पतालों को केवल इन मौतों से परखती है; यदि ये इलाज की गुणवत्ता न दर्शातीं, तो सलाह बेमतलब होती।",
          "ਰਸਾਲਾ ਹਸਪਤਾਲਾਂ ਨੂੰ ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ਮੌਤਾਂ ਨਾਲ ਪਰਖਦਾ ਹੈ; ਜੇ ਇਹ ਇਲਾਜ ਦੀ ਗੁਣਵੱਤਾ ਨਾ ਦਰਸਾਉਂਦੀਆਂ, ਤਾਂ ਸਲਾਹ ਬੇਮਤਲਬ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Sanjivani Hospital had fewer deaths after heart operations than Jeevan Jyoti Hospital last year.",
          "पिछले वर्ष संजीवनी अस्पताल में दिल के ऑपरेशनों के बाद जीवन ज्योति अस्पताल से कम मौतें हुईं।",
          "ਪਿਛਲੇ ਸਾਲ ਸੰਜੀਵਨੀ ਹਸਪਤਾਲ ਵਿੱਚ ਦਿਲ ਦੇ ਅਪਰੇਸ਼ਨਾਂ ਤੋਂ ਬਾਅਦ ਜੀਵਨ ਜੋਤੀ ਹਸਪਤਾਲ ਨਾਲੋਂ ਘੱਟ ਮੌਤਾਂ ਹੋਈਆਂ।",
        ),
        implicit: false,
        why: t(
          "This is given in the statement itself, 6 deaths against 12; a stated fact is not an assumption.",
          "यह बात कथन में ही दी गई है, 12 के मुकाबले 6 मौतें; कही गई बात पूर्वधारणा नहीं होती।",
          "ਇਹ ਗੱਲ ਕਥਨ ਵਿੱਚ ਹੀ ਦਿੱਤੀ ਗਈ ਹੈ, 12 ਦੇ ਮੁਕਾਬਲੇ 6 ਮੌਤਾਂ; ਕਹੀ ਗਈ ਗੱਲ ਪੂਰਵ-ਧਾਰਨਾ ਨਹੀਂ ਹੁੰਦੀ।",
        ),
      },
      {
        text: t(
          "Sanjivani Hospital has more heart specialists than Jeevan Jyoti Hospital.",
          "संजीवनी अस्पताल में जीवन ज्योति अस्पताल से अधिक दिल के विशेषज्ञ डॉक्टर हैं।",
          "ਸੰਜੀਵਨੀ ਹਸਪਤਾਲ ਵਿੱਚ ਜੀਵਨ ਜੋਤੀ ਹਸਪਤਾਲ ਨਾਲੋਂ ਵੱਧ ਦਿਲ ਦੇ ਮਾਹਰ ਡਾਕਟਰ ਹਨ।",
        ),
        implicit: false,
        why: t(
          "The advice rests only on the death figures; the number of doctors is neither mentioned nor needed.",
          "सलाह केवल मौतों के आँकड़ों पर टिकी है; डॉक्टरों की संख्या का न ज़िक्र है, न उसकी ज़रूरत है।",
          "ਸਲਾਹ ਸਿਰਫ਼ ਮੌਤਾਂ ਦੇ ਅੰਕੜਿਆਂ ਉੱਤੇ ਟਿਕੀ ਹੈ; ਡਾਕਟਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਨਾ ਜ਼ਿਕਰ ਹੈ, ਨਾ ਉਸ ਦੀ ਲੋੜ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "STA2-QL006-KAPURTHALA-POWER-COMPLAINTS",
    ql: "STA-QL-006",
    difficulty: "HARD",
    statement: t(
      "The number of complaints received at the electricity office in Kapurthala fell from 900 in January to 300 in March. So the officer in charge says that the power supply in the town has improved.",
      "कपूरथला के बिजली कार्यालय में मिलने वाली शिकायतें जनवरी में 900 से घटकर मार्च में 300 रह गईं। इसलिए प्रभारी अधिकारी कहते हैं कि शहर में बिजली की आपूर्ति सुधर गई है।",
      "ਕਪੂਰਥਲਾ ਦੇ ਬਿਜਲੀ ਦਫ਼ਤਰ ਵਿੱਚ ਮਿਲਣ ਵਾਲੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਜਨਵਰੀ ਵਿੱਚ 900 ਤੋਂ ਘਟ ਕੇ ਮਾਰਚ ਵਿੱਚ 300 ਰਹਿ ਗਈਆਂ। ਇਸ ਲਈ ਇੰਚਾਰਜ ਅਫ਼ਸਰ ਕਹਿੰਦੇ ਹਨ ਕਿ ਸ਼ਹਿਰ ਵਿੱਚ ਬਿਜਲੀ ਦੀ ਪੂਰਤੀ ਸੁਧਰ ਗਈ ਹੈ।",
    ),
    assumptions: [
      {
        text: t(
          "People who face power problems still report them to the office.",
          "जिन लोगों को बिजली की परेशानी होती है, वे अब भी कार्यालय में उसकी शिकायत करते हैं।",
          "ਜਿਨ੍ਹਾਂ ਲੋਕਾਂ ਨੂੰ ਬਿਜਲੀ ਦੀ ਪਰੇਸ਼ਾਨੀ ਹੁੰਦੀ ਹੈ, ਉਹ ਹੁਣ ਵੀ ਦਫ਼ਤਰ ਵਿੱਚ ਉਸ ਦੀ ਸ਼ਿਕਾਇਤ ਕਰਦੇ ਹਨ।",
        ),
        implicit: true,
        why: t(
          "If people had simply stopped complaining, fewer complaints would not show that the supply is better.",
          "यदि लोगों ने बस शिकायत करना ही छोड़ दिया हो, तो कम शिकायतों से यह साबित नहीं होता कि आपूर्ति सुधरी है।",
          "ਜੇ ਲੋਕਾਂ ਨੇ ਬਸ ਸ਼ਿਕਾਇਤ ਕਰਨੀ ਹੀ ਛੱਡ ਦਿੱਤੀ ਹੋਵੇ, ਤਾਂ ਘੱਟ ਸ਼ਿਕਾਇਤਾਂ ਤੋਂ ਇਹ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ਪੂਰਤੀ ਸੁਧਰੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "The office's count of complaints for both months is correct.",
          "कार्यालय में दोनों महीनों की शिकायतों की गिनती सही है।",
          "ਦਫ਼ਤਰ ਵਿੱਚ ਦੋਵਾਂ ਮਹੀਨਿਆਂ ਦੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਦੀ ਗਿਣਤੀ ਸਹੀ ਹੈ।",
        ),
        implicit: true,
        why: t(
          "The officer's claim rests on these two figures; if they were wrong, the claim would have no basis.",
          "अधिकारी का दावा इन्हीं दो आँकड़ों पर टिका है; यदि ये गलत हों, तो दावे का कोई आधार नहीं रहेगा।",
          "ਅਫ਼ਸਰ ਦਾ ਦਾਅਵਾ ਇਨ੍ਹਾਂ ਦੋ ਅੰਕੜਿਆਂ ਉੱਤੇ ਟਿਕਿਆ ਹੈ; ਜੇ ਇਹ ਗ਼ਲਤ ਹੋਣ, ਤਾਂ ਦਾਅਵੇ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਰਹੇਗਾ।",
        ),
      },
      {
        text: t(
          "There was not a single power cut in Kapurthala in March.",
          "मार्च में कपूरथला में एक बार भी बिजली नहीं गई।",
          "ਮਾਰਚ ਵਿੱਚ ਕਪੂਰਥਲਾ ਵਿੱਚ ਇੱਕ ਵਾਰ ਵੀ ਬਿਜਲੀ ਨਹੀਂ ਗਈ।",
        ),
        implicit: false,
        why: t(
          "The officer claims only that the supply has improved, not that cuts stopped completely; 'not a single cut' is an extreme claim.",
          "अधिकारी केवल आपूर्ति सुधरने का दावा करते हैं, यह नहीं कि बिजली जाना पूरी तरह बंद हो गया; 'एक बार भी नहीं' बढ़ा-चढ़ाकर कही गई बात है।",
          "ਅਫ਼ਸਰ ਸਿਰਫ਼ ਪੂਰਤੀ ਸੁਧਰਨ ਦਾ ਦਾਅਵਾ ਕਰਦੇ ਹਨ, ਇਹ ਨਹੀਂ ਕਿ ਬਿਜਲੀ ਜਾਣੀ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੰਦ ਹੋ ਗਈ; 'ਇੱਕ ਵਾਰ ਵੀ ਨਹੀਂ' ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਕਹੀ ਗੱਲ ਹੈ।",
        ),
      },
      {
        text: t(
          "The supply improved because new power lines were laid in the town.",
          "आपूर्ति इसलिए सुधरी क्योंकि शहर में बिजली की नई लाइनें बिछाई गईं।",
          "ਪੂਰਤੀ ਇਸ ਲਈ ਸੁਧਰੀ ਕਿਉਂਕਿ ਸ਼ਹਿਰ ਵਿੱਚ ਬਿਜਲੀ ਦੀਆਂ ਨਵੀਆਂ ਤਾਰਾਂ ਵਿਛਾਈਆਂ ਗਈਆਂ।",
        ),
        implicit: false,
        why: t(
          "No reason for the improvement is given; new power lines are a cause added from outside.",
          "सुधार का कोई कारण नहीं बताया गया; नई लाइनें बाहर से जोड़ा गया कारण है।",
          "ਸੁਧਾਰ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ; ਨਵੀਆਂ ਤਾਰਾਂ ਬਾਹਰੋਂ ਜੋੜਿਆ ਗਿਆ ਕਾਰਨ ਹੈ।",
        ),
      },
    ],
  },
];
