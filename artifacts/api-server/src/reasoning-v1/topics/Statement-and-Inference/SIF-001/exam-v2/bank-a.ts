/**
 * Statement & Inference exam-v2 bank A: SIF-CP001 to SIF-CP006, five items each.
 * Answers are derived from the `follows` flags; `eitherPair` marks complementary pairs (CP002 only).
 */
import type { SifV2Item } from "../../../../shared/verbal-exam-v2/types.ts";

const t = (en: string, hi: string, pa: string) => ({ en, hi, pa });

export const SIF_V2_BANK_A: readonly SifV2Item[] = [
  /* ------------------------------------------------------------------ */
  /* SIF-CP001 direct fact                                              */
  /* ------------------------------------------------------------------ */
  {
    id: "SIF2-CP001-LIBRARY-HOURS",
    cp: "SIF-CP001",
    difficulty: "EASY",
    statement: t(
      "From next month, the district library in Patiala will stay open till 8 p.m. instead of 6 p.m.",
      "अगले महीने से पटियाला का ज़िला पुस्तकालय शाम 6 बजे के बजाय रात 8 बजे तक खुला रहेगा।",
      "ਅਗਲੇ ਮਹੀਨੇ ਤੋਂ ਪਟਿਆਲਾ ਦਾ ਜ਼ਿਲ੍ਹਾ ਪੁਸਤਕਾਲਾ ਸ਼ਾਮ 6 ਵਜੇ ਦੀ ਥਾਂ ਰਾਤ 8 ਵਜੇ ਤੱਕ ਖੁੱਲ੍ਹਾ ਰਹੇਗਾ।",
    ),
    inferences: [
      {
        text: t(
          "At present, the district library in Patiala closes at 6 p.m.",
          "इस समय पटियाला का ज़िला पुस्तकालय शाम 6 बजे बंद होता है।",
          "ਇਸ ਵੇਲੇ ਪਟਿਆਲਾ ਦਾ ਜ਼ਿਲ੍ਹਾ ਪੁਸਤਕਾਲਾ ਸ਼ਾਮ 6 ਵਜੇ ਬੰਦ ਹੁੰਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The words 'instead of 6 p.m.' tell us that the library now closes at 6 p.m.",
          "कथन में 'शाम 6 बजे के बजाय' लिखा है, जिससे पता चलता है कि अभी पुस्तकालय शाम 6 बजे बंद होता है।",
          "ਕਥਨ ਵਿੱਚ 'ਸ਼ਾਮ 6 ਵਜੇ ਦੀ ਥਾਂ' ਲਿਖਿਆ ਹੈ, ਜਿਸ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਹੁਣ ਪੁਸਤਕਾਲਾ ਸ਼ਾਮ 6 ਵਜੇ ਬੰਦ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "From next month, the library will close two hours later than it does now.",
          "अगले महीने से पुस्तकालय अभी की तुलना में दो घंटे देर से बंद होगा।",
          "ਅਗਲੇ ਮਹੀਨੇ ਤੋਂ ਪੁਸਤਕਾਲਾ ਹੁਣ ਨਾਲੋਂ ਦੋ ਘੰਟੇ ਦੇਰ ਨਾਲ ਬੰਦ ਹੋਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The closing time moves from 6 p.m. to 8 p.m., which is two hours later.",
          "बंद होने का समय शाम 6 बजे से बदलकर रात 8 बजे हो रहा है, यानी दो घंटे बाद।",
          "ਬੰਦ ਹੋਣ ਦਾ ਸਮਾਂ ਸ਼ਾਮ 6 ਵਜੇ ਤੋਂ ਬਦਲ ਕੇ ਰਾਤ 8 ਵਜੇ ਹੋ ਰਿਹਾ ਹੈ, ਭਾਵ ਦੋ ਘੰਟੇ ਬਾਅਦ।",
        ),
      },
      {
        text: t(
          "The library has been closing early because it is short of staff.",
          "कर्मचारियों की कमी के कारण पुस्तकालय जल्दी बंद होता रहा है।",
          "ਮੁਲਾਜ਼ਮਾਂ ਦੀ ਘਾਟ ਕਾਰਨ ਪੁਸਤਕਾਲਾ ਜਲਦੀ ਬੰਦ ਹੁੰਦਾ ਰਿਹਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement gives only the old and the new closing time; staff shortage is a reason added from outside.",
          "कथन में केवल पुराना और नया समय बताया गया है; कर्मचारियों की कमी वाला कारण बाहर से जोड़ा गया है।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਪੁਰਾਣਾ ਅਤੇ ਨਵਾਂ ਸਮਾਂ ਦੱਸਿਆ ਗਿਆ ਹੈ; ਮੁਲਾਜ਼ਮਾਂ ਦੀ ਘਾਟ ਵਾਲਾ ਕਾਰਨ ਬਾਹਰੋਂ ਜੋੜਿਆ ਗਿਆ ਹੈ।",
        ),
      },
      {
        text: t(
          "More readers will visit the library once the timings are extended.",
          "समय बढ़ने के बाद पुस्तकालय में अधिक पाठक आएँगे।",
          "ਸਮਾਂ ਵਧਣ ਤੋਂ ਬਾਅਦ ਪੁਸਤਕਾਲੇ ਵਿੱਚ ਵੱਧ ਪਾਠਕ ਆਉਣਗੇ।",
        ),
        follows: false,
        why: t(
          "This may happen, but the statement only announces the new timing and says nothing about the number of readers.",
          "ऐसा हो सकता है, पर कथन केवल नए समय की घोषणा करता है; पाठकों की संख्या के बारे में कुछ नहीं कहता।",
          "ਅਜਿਹਾ ਹੋ ਸਕਦਾ ਹੈ, ਪਰ ਕਥਨ ਸਿਰਫ਼ ਨਵੇਂ ਸਮੇਂ ਦਾ ਐਲਾਨ ਕਰਦਾ ਹੈ; ਪਾਠਕਾਂ ਦੀ ਗਿਣਤੀ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP001-WATER-SUPPLY",
    cp: "SIF-CP001",
    difficulty: "EASY",
    statement: t(
      "The Jalandhar Municipal Corporation has announced that water supply in Model Town will remain suspended on Saturday for repair of the main pipeline.",
      "जालंधर नगर निगम ने घोषणा की है कि मुख्य पाइपलाइन की मरम्मत के कारण शनिवार को मॉडल टाउन में पानी की आपूर्ति बंद रहेगी।",
      "ਜਲੰਧਰ ਨਗਰ ਨਿਗਮ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਮੁੱਖ ਪਾਈਪਲਾਈਨ ਦੀ ਮੁਰੰਮਤ ਕਾਰਨ ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਮਾਡਲ ਟਾਊਨ ਵਿੱਚ ਪਾਣੀ ਦੀ ਪੂਰਤੀ ਬੰਦ ਰਹੇਗੀ।",
    ),
    inferences: [
      {
        text: t(
          "On Saturday, the corporation will not supply water to Model Town.",
          "शनिवार को नगर निगम मॉडल टाउन में पानी की आपूर्ति नहीं करेगा।",
          "ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਨਗਰ ਨਿਗਮ ਮਾਡਲ ਟਾਊਨ ਵਿੱਚ ਪਾਣੀ ਦੀ ਪੂਰਤੀ ਨਹੀਂ ਕਰੇਗਾ।",
        ),
        follows: true,
        why: t(
          "'Will remain suspended on Saturday' means that no water will be supplied to Model Town that day.",
          "'शनिवार को आपूर्ति बंद रहेगी' का अर्थ है कि उस दिन मॉडल टाउन में पानी नहीं दिया जाएगा।",
          "'ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਪੂਰਤੀ ਬੰਦ ਰਹੇਗੀ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਉਸ ਦਿਨ ਮਾਡਲ ਟਾਊਨ ਵਿੱਚ ਪਾਣੀ ਨਹੀਂ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The corporation plans to repair the main pipeline on Saturday.",
          "नगर निगम शनिवार को मुख्य पाइपलाइन की मरम्मत करने वाला है।",
          "ਨਗਰ ਨਿਗਮ ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਮੁੱਖ ਪਾਈਪਲਾਈਨ ਦੀ ਮੁਰੰਮਤ ਕਰਨ ਜਾ ਰਿਹਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Supply is being stopped on Saturday 'for repair of the main pipeline', so the repair is planned for that day.",
          "आपूर्ति शनिवार को 'मुख्य पाइपलाइन की मरम्मत के कारण' बंद की जा रही है, इसलिए मरम्मत उसी दिन होनी है।",
          "ਪੂਰਤੀ ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ 'ਮੁੱਖ ਪਾਈਪਲਾਈਨ ਦੀ ਮੁਰੰਮਤ ਕਾਰਨ' ਬੰਦ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ, ਇਸ ਲਈ ਮੁਰੰਮਤ ਉਸੇ ਦਿਨ ਹੋਣੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Water supply will be stopped in every part of Jalandhar on Saturday.",
          "शनिवार को पूरे जालंधर शहर में पानी की आपूर्ति बंद रहेगी।",
          "ਸ਼ਨਿੱਚਰਵਾਰ ਨੂੰ ਪੂਰੇ ਜਲੰਧਰ ਸ਼ਹਿਰ ਵਿੱਚ ਪਾਣੀ ਦੀ ਪੂਰਤੀ ਬੰਦ ਰਹੇਗੀ।",
        ),
        follows: false,
        why: t(
          "The announcement is only about Model Town; it says nothing about other parts of the city.",
          "घोषणा केवल मॉडल टाउन के बारे में है; शहर के दूसरे हिस्सों के बारे में कुछ नहीं कहा गया।",
          "ਐਲਾਨ ਸਿਰਫ਼ ਮਾਡਲ ਟਾਊਨ ਬਾਰੇ ਹੈ; ਸ਼ਹਿਰ ਦੇ ਹੋਰ ਹਿੱਸਿਆਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "The main pipeline was damaged by heavy rain.",
          "मुख्य पाइपलाइन भारी बारिश से टूट गई थी।",
          "ਮੁੱਖ ਪਾਈਪਲਾਈਨ ਭਾਰੀ ਮੀਂਹ ਕਾਰਨ ਟੁੱਟ ਗਈ ਸੀ।",
        ),
        follows: false,
        why: t(
          "We only know that the pipeline will be repaired; what damaged it is not stated, so rain is a guess.",
          "हमें केवल इतना पता है कि पाइपलाइन की मरम्मत होगी; उसे किससे नुकसान हुआ, यह नहीं बताया गया, इसलिए बारिश केवल एक अनुमान है।",
          "ਸਾਨੂੰ ਸਿਰਫ਼ ਇੰਨਾ ਪਤਾ ਹੈ ਕਿ ਪਾਈਪਲਾਈਨ ਦੀ ਮੁਰੰਮਤ ਹੋਵੇਗੀ; ਉਸ ਨੂੰ ਨੁਕਸਾਨ ਕਿਸ ਕਾਰਨ ਹੋਇਆ, ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ, ਇਸ ਲਈ ਮੀਂਹ ਸਿਰਫ਼ ਇੱਕ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP001-MEASLES-CAMP",
    cp: "SIF-CP001",
    difficulty: "MEDIUM",
    statement: t(
      "At the annual health camp in Rohtak this year, 240 children were given the measles vaccine, which is three times the number vaccinated at last year's camp.",
      "इस वर्ष रोहतक के वार्षिक स्वास्थ्य शिविर में 240 बच्चों को खसरे का टीका लगाया गया, जो पिछले वर्ष के शिविर में टीका पाने वाले बच्चों की संख्या का तीन गुना है।",
      "ਇਸ ਸਾਲ ਰੋਹਤਕ ਦੇ ਸਾਲਾਨਾ ਸਿਹਤ ਕੈਂਪ ਵਿੱਚ 240 ਬੱਚਿਆਂ ਨੂੰ ਖ਼ਸਰੇ ਦਾ ਟੀਕਾ ਲਗਾਇਆ ਗਿਆ, ਜੋ ਪਿਛਲੇ ਸਾਲ ਦੇ ਕੈਂਪ ਵਿੱਚ ਟੀਕਾ ਲਗਵਾਉਣ ਵਾਲੇ ਬੱਚਿਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਤਿੰਨ ਗੁਣਾ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "At last year's camp, 80 children were given the measles vaccine.",
          "पिछले वर्ष के शिविर में 80 बच्चों को खसरे का टीका लगाया गया था।",
          "ਪਿਛਲੇ ਸਾਲ ਦੇ ਕੈਂਪ ਵਿੱਚ 80 ਬੱਚਿਆਂ ਨੂੰ ਖ਼ਸਰੇ ਦਾ ਟੀਕਾ ਲਗਾਇਆ ਗਿਆ ਸੀ।",
        ),
        follows: true,
        why: t(
          "240 is three times last year's number, so last year's number is 240 divided by 3, that is 80.",
          "240 पिछले वर्ष की संख्या का तीन गुना है, इसलिए पिछले वर्ष की संख्या 240 को 3 से भाग देने पर 80 आती है।",
          "240 ਪਿਛਲੇ ਸਾਲ ਦੀ ਗਿਣਤੀ ਦਾ ਤਿੰਨ ਗੁਣਾ ਹੈ, ਇਸ ਲਈ ਪਿਛਲੇ ਸਾਲ ਦੀ ਗਿਣਤੀ 240 ਨੂੰ 3 ਨਾਲ ਵੰਡਣ ਤੇ 80 ਬਣਦੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "This year's camp vaccinated 160 more children than last year's camp.",
          "इस वर्ष के शिविर में पिछले वर्ष के शिविर से 160 अधिक बच्चों को टीका लगाया गया।",
          "ਇਸ ਸਾਲ ਦੇ ਕੈਂਪ ਵਿੱਚ ਪਿਛਲੇ ਸਾਲ ਦੇ ਕੈਂਪ ਨਾਲੋਂ 160 ਵੱਧ ਬੱਚਿਆਂ ਨੂੰ ਟੀਕਾ ਲਗਾਇਆ ਗਿਆ।",
        ),
        follows: true,
        why: t(
          "Last year 80 children were vaccinated and this year 240, and 240 minus 80 is 160.",
          "पिछले वर्ष 80 और इस वर्ष 240 बच्चों को टीका लगा; 240 में से 80 घटाने पर 160 बचते हैं।",
          "ਪਿਛਲੇ ਸਾਲ 80 ਅਤੇ ਇਸ ਸਾਲ 240 ਬੱਚਿਆਂ ਨੂੰ ਟੀਕਾ ਲੱਗਿਆ; 240 ਵਿੱਚੋਂ 80 ਘਟਾਉਣ ਤੇ 160 ਬਚਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "All the children of Rohtak have now been vaccinated against measles.",
          "रोहतक के सभी बच्चों को अब खसरे का टीका लग चुका है।",
          "ਰੋਹਤਕ ਦੇ ਸਾਰੇ ਬੱਚਿਆਂ ਨੂੰ ਹੁਣ ਖ਼ਸਰੇ ਦਾ ਟੀਕਾ ਲੱਗ ਚੁੱਕਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement counts only the children vaccinated at one camp; it tells us nothing about all the children of Rohtak.",
          "कथन में केवल एक शिविर में टीका पाने वाले बच्चों की गिनती है; इससे रोहतक के सभी बच्चों के बारे में कुछ पता नहीं चलता।",
          "ਕਥਨ ਵਿੱਚ ਸਿਰਫ਼ ਇੱਕ ਕੈਂਪ ਵਿੱਚ ਟੀਕਾ ਲਗਵਾਉਣ ਵਾਲੇ ਬੱਚਿਆਂ ਦੀ ਗਿਣਤੀ ਹੈ; ਇਸ ਤੋਂ ਰੋਹਤਕ ਦੇ ਸਾਰੇ ਬੱਚਿਆਂ ਬਾਰੇ ਕੁਝ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ।",
        ),
      },
      {
        text: t(
          "Last year's camp was held for fewer days than this year's camp.",
          "पिछले वर्ष का शिविर इस वर्ष के शिविर से कम दिनों तक चला था।",
          "ਪਿਛਲੇ ਸਾਲ ਦਾ ਕੈਂਪ ਇਸ ਸਾਲ ਦੇ ਕੈਂਪ ਨਾਲੋਂ ਘੱਟ ਦਿਨ ਚੱਲਿਆ ਸੀ।",
        ),
        follows: false,
        why: t(
          "The statement compares only the number of children, not the length of the two camps; this is an added reason.",
          "कथन केवल बच्चों की संख्या की तुलना करता है, दोनों शिविरों की अवधि की नहीं; यह जोड़ा गया कारण है।",
          "ਕਥਨ ਸਿਰਫ਼ ਬੱਚਿਆਂ ਦੀ ਗਿਣਤੀ ਦੀ ਤੁਲਨਾ ਕਰਦਾ ਹੈ, ਦੋਵਾਂ ਕੈਂਪਾਂ ਦੀ ਮਿਆਦ ਦੀ ਨਹੀਂ; ਇਹ ਜੋੜਿਆ ਗਿਆ ਕਾਰਨ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP001-BUS-FARE",
    cp: "SIF-CP001",
    difficulty: "MEDIUM",
    statement: t(
      "The state transport department has raised the fare of ordinary buses on the Amritsar–Pathankot route from 100 rupees to 120 rupees, while the fare of air-conditioned buses on the route is unchanged.",
      "राज्य परिवहन विभाग ने अमृतसर–पठानकोट मार्ग पर साधारण बसों का किराया 100 रुपये से बढ़ाकर 120 रुपये कर दिया है, जबकि इसी मार्ग पर वातानुकूलित बसों का किराया पहले जितना ही है।",
      "ਰਾਜ ਆਵਾਜਾਈ ਵਿਭਾਗ ਨੇ ਅੰਮ੍ਰਿਤਸਰ–ਪਠਾਨਕੋਟ ਮਾਰਗ ਉੱਤੇ ਸਾਧਾਰਨ ਬੱਸਾਂ ਦਾ ਕਿਰਾਇਆ 100 ਰੁਪਏ ਤੋਂ ਵਧਾ ਕੇ 120 ਰੁਪਏ ਕਰ ਦਿੱਤਾ ਹੈ, ਜਦਕਿ ਇਸੇ ਮਾਰਗ ਉੱਤੇ ਵਾਤਾਨੁਕੂਲ ਬੱਸਾਂ ਦਾ ਕਿਰਾਇਆ ਪਹਿਲਾਂ ਜਿੰਨਾ ਹੀ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "The fare of ordinary buses on this route has gone up by one-fifth.",
          "इस मार्ग पर साधारण बसों का किराया पाँचवें भाग के बराबर बढ़ा है।",
          "ਇਸ ਮਾਰਗ ਉੱਤੇ ਸਾਧਾਰਨ ਬੱਸਾਂ ਦਾ ਕਿਰਾਇਆ ਪੰਜਵੇਂ ਹਿੱਸੇ ਜਿੰਨਾ ਵਧਿਆ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The fare rose by 20 rupees on 100 rupees, and 20 out of 100 is one-fifth.",
          "किराया 100 रुपये पर 20 रुपये बढ़ा है, और 100 में 20 पाँचवाँ भाग होता है।",
          "ਕਿਰਾਇਆ 100 ਰੁਪਏ ਉੱਤੇ 20 ਰੁਪਏ ਵਧਿਆ ਹੈ, ਅਤੇ 100 ਵਿੱਚੋਂ 20 ਪੰਜਵਾਂ ਹਿੱਸਾ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "A passenger taking an air-conditioned bus on this route will pay the same fare as before.",
          "इस मार्ग पर वातानुकूलित बस से यात्रा करने वाला यात्री पहले जितना ही किराया देगा।",
          "ਇਸ ਮਾਰਗ ਉੱਤੇ ਵਾਤਾਨੁਕੂਲ ਬੱਸ ਵਿੱਚ ਸਫ਼ਰ ਕਰਨ ਵਾਲਾ ਮੁਸਾਫ਼ਰ ਪਹਿਲਾਂ ਜਿੰਨਾ ਹੀ ਕਿਰਾਇਆ ਦੇਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The statement says the fare of air-conditioned buses on the route is unchanged.",
          "कथन में साफ़ कहा गया है कि इस मार्ग पर वातानुकूलित बसों का किराया नहीं बदला है।",
          "ਕਥਨ ਵਿੱਚ ਸਾਫ਼ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ ਇਸ ਮਾਰਗ ਉੱਤੇ ਵਾਤਾਨੁਕੂਲ ਬੱਸਾਂ ਦਾ ਕਿਰਾਇਆ ਨਹੀਂ ਬਦਲਿਆ।",
        ),
      },
      {
        text: t(
          "Ordinary buses on this route now charge more than air-conditioned buses.",
          "इस मार्ग पर अब साधारण बसों का किराया वातानुकूलित बसों से अधिक है।",
          "ਇਸ ਮਾਰਗ ਉੱਤੇ ਹੁਣ ਸਾਧਾਰਨ ਬੱਸਾਂ ਦਾ ਕਿਰਾਇਆ ਵਾਤਾਨੁਕੂਲ ਬੱਸਾਂ ਨਾਲੋਂ ਵੱਧ ਹੈ।",
        ),
        follows: false,
        why: t(
          "We know that the air-conditioned fare did not change, but we are not told how much it is, so the two fares cannot be compared.",
          "हमें पता है कि वातानुकूलित बस का किराया नहीं बदला, पर वह कितना है यह नहीं बताया गया, इसलिए दोनों किरायों की तुलना नहीं हो सकती।",
          "ਸਾਨੂੰ ਪਤਾ ਹੈ ਕਿ ਵਾਤਾਨੁਕੂਲ ਬੱਸ ਦਾ ਕਿਰਾਇਆ ਨਹੀਂ ਬਦਲਿਆ, ਪਰ ਉਹ ਕਿੰਨਾ ਹੈ ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ, ਇਸ ਲਈ ਦੋਵਾਂ ਕਿਰਾਇਆਂ ਦੀ ਤੁਲਨਾ ਨਹੀਂ ਹੋ ਸਕਦੀ।",
        ),
      },
      {
        text: t(
          "The fare was raised because the price of diesel has gone up.",
          "डीज़ल का दाम बढ़ने के कारण किराया बढ़ाया गया है।",
          "ਡੀਜ਼ਲ ਦਾ ਭਾਅ ਵਧਣ ਕਾਰਨ ਕਿਰਾਇਆ ਵਧਾਇਆ ਗਿਆ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement reports the new fare but gives no reason for the rise; diesel prices are an added guess.",
          "कथन नया किराया बताता है, पर बढ़ोतरी का कोई कारण नहीं देता; डीज़ल का दाम एक जोड़ा गया अनुमान है।",
          "ਕਥਨ ਨਵਾਂ ਕਿਰਾਇਆ ਦੱਸਦਾ ਹੈ, ਪਰ ਵਾਧੇ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦਿੰਦਾ; ਡੀਜ਼ਲ ਦਾ ਭਾਅ ਇੱਕ ਜੋੜਿਆ ਗਿਆ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP001-CROP-SURVEY",
    cp: "SIF-CP001",
    difficulty: "HARD",
    statement: t(
      "A survey of 400 farmers in Bathinda district found that this kharif season 300 of them sowed cotton, 60 sowed paddy and the rest sowed other crops.",
      "बठिंडा ज़िले के 400 किसानों के एक सर्वेक्षण में पाया गया कि इस खरीफ़ मौसम में उनमें से 300 ने कपास, 60 ने धान और बाकी ने अन्य फसलें बोईं।",
      "ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਦੇ 400 ਕਿਸਾਨਾਂ ਦੇ ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ ਪਤਾ ਲੱਗਿਆ ਕਿ ਇਸ ਸਾਉਣੀ ਦੇ ਮੌਸਮ ਵਿੱਚ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ 300 ਨੇ ਨਰਮਾ, 60 ਨੇ ਝੋਨਾ ਅਤੇ ਬਾਕੀਆਂ ਨੇ ਹੋਰ ਫ਼ਸਲਾਂ ਬੀਜੀਆਂ।",
    ),
    inferences: [
      {
        text: t(
          "Three-fourths of the surveyed farmers sowed cotton this kharif season.",
          "सर्वेक्षण में शामिल किसानों में से तीन-चौथाई ने इस खरीफ़ मौसम में कपास बोई।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸਾਨਾਂ ਵਿੱਚੋਂ ਤਿੰਨ-ਚੌਥਾਈ ਨੇ ਇਸ ਸਾਉਣੀ ਦੇ ਮੌਸਮ ਵਿੱਚ ਨਰਮਾ ਬੀਜਿਆ।",
        ),
        follows: true,
        why: t(
          "300 out of 400 farmers sowed cotton, and 300 out of 400 is three-fourths.",
          "400 में से 300 किसानों ने कपास बोई, और 400 में 300 तीन-चौथाई होता है।",
          "400 ਵਿੱਚੋਂ 300 ਕਿਸਾਨਾਂ ਨੇ ਨਰਮਾ ਬੀਜਿਆ, ਅਤੇ 400 ਵਿੱਚੋਂ 300 ਤਿੰਨ-ਚੌਥਾਈ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Forty of the surveyed farmers sowed crops other than cotton and paddy.",
          "सर्वेक्षण में शामिल चालीस किसानों ने कपास और धान के अलावा दूसरी फसलें बोईं।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਸ਼ਾਮਲ ਚਾਲੀ ਕਿਸਾਨਾਂ ਨੇ ਨਰਮੇ ਅਤੇ ਝੋਨੇ ਤੋਂ ਇਲਾਵਾ ਹੋਰ ਫ਼ਸਲਾਂ ਬੀਜੀਆਂ।",
        ),
        follows: true,
        why: t(
          "'The rest' means the farmers left after cotton and paddy: 400 minus 300 minus 60 leaves 40.",
          "'बाकी' का अर्थ है कपास और धान वालों के बाद बचे किसान: 400 में से 300 और 60 घटाने पर 40 बचते हैं।",
          "'ਬਾਕੀਆਂ' ਦਾ ਅਰਥ ਹੈ ਨਰਮੇ ਅਤੇ ਝੋਨੇ ਵਾਲਿਆਂ ਤੋਂ ਬਾਅਦ ਬਚੇ ਕਿਸਾਨ: 400 ਵਿੱਚੋਂ 300 ਅਤੇ 60 ਘਟਾਉਣ ਤੇ 40 ਬਚਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Cotton was sown on three-fourths of the farmland of Bathinda district this kharif season.",
          "इस खरीफ़ मौसम में बठिंडा ज़िले की तीन-चौथाई खेती योग्य भूमि पर कपास बोई गई।",
          "ਇਸ ਸਾਉਣੀ ਦੇ ਮੌਸਮ ਵਿੱਚ ਬਠਿੰਡਾ ਜ਼ਿਲ੍ਹੇ ਦੀ ਤਿੰਨ-ਚੌਥਾਈ ਵਾਹੀਯੋਗ ਜ਼ਮੀਨ ਉੱਤੇ ਨਰਮਾ ਬੀਜਿਆ ਗਿਆ।",
        ),
        follows: false,
        why: t(
          "The survey counts farmers, not land, and covers only 400 farmers, not the whole district.",
          "सर्वेक्षण किसानों की गिनती करता है, भूमि की नहीं, और उसमें केवल 400 किसान हैं, पूरा ज़िला नहीं।",
          "ਸਰਵੇਖਣ ਕਿਸਾਨਾਂ ਦੀ ਗਿਣਤੀ ਕਰਦਾ ਹੈ, ਜ਼ਮੀਨ ਦੀ ਨਹੀਂ, ਅਤੇ ਉਸ ਵਿੱਚ ਸਿਰਫ਼ 400 ਕਿਸਾਨ ਹਨ, ਪੂਰਾ ਜ਼ਿਲ੍ਹਾ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Fewer surveyed farmers sowed paddy than sowed crops other than cotton and paddy.",
          "सर्वेक्षण में धान बोने वाले किसान, कपास और धान के अलावा दूसरी फसलें बोने वाले किसानों से कम थे।",
          "ਸਰਵੇਖਣ ਵਿੱਚ ਝੋਨਾ ਬੀਜਣ ਵਾਲੇ ਕਿਸਾਨ, ਨਰਮੇ ਅਤੇ ਝੋਨੇ ਤੋਂ ਇਲਾਵਾ ਹੋਰ ਫ਼ਸਲਾਂ ਬੀਜਣ ਵਾਲੇ ਕਿਸਾਨਾਂ ਨਾਲੋਂ ਘੱਟ ਸਨ।",
        ),
        follows: false,
        why: t(
          "60 farmers sowed paddy and only 40 sowed other crops, so paddy farmers were more, not fewer.",
          "धान 60 किसानों ने बोया और दूसरी फसलें केवल 40 ने, इसलिए धान वाले किसान अधिक थे, कम नहीं।",
          "ਝੋਨਾ 60 ਕਿਸਾਨਾਂ ਨੇ ਬੀਜਿਆ ਅਤੇ ਹੋਰ ਫ਼ਸਲਾਂ ਸਿਰਫ਼ 40 ਨੇ, ਇਸ ਲਈ ਝੋਨੇ ਵਾਲੇ ਕਿਸਾਨ ਵੱਧ ਸਨ, ਘੱਟ ਨਹੀਂ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* SIF-CP002 dual evaluation, either/or                               */
  /* ------------------------------------------------------------------ */
  {
    id: "SIF2-CP002-SPORTS-MEET",
    cp: "SIF-CP002",
    difficulty: "EASY",
    statement: t(
      "The annual sports meet of the Government Senior Secondary School, Moga, will be held either on 14 November or on 21 November, depending on the weather.",
      "राजकीय वरिष्ठ माध्यमिक विद्यालय, मोगा की वार्षिक खेलकूद प्रतियोगिता मौसम के अनुसार या तो 14 नवंबर को होगी या 21 नवंबर को।",
      "ਸਰਕਾਰੀ ਸੀਨੀਅਰ ਸੈਕੰਡਰੀ ਸਕੂਲ, ਮੋਗਾ ਦਾ ਸਾਲਾਨਾ ਖੇਡ ਮੇਲਾ ਮੌਸਮ ਅਨੁਸਾਰ ਜਾਂ ਤਾਂ 14 ਨਵੰਬਰ ਨੂੰ ਹੋਵੇਗਾ ਜਾਂ 21 ਨਵੰਬਰ ਨੂੰ।",
    ),
    eitherPair: [0, 1],
    inferences: [
      {
        text: t(
          "The sports meet will be held on 14 November.",
          "खेलकूद प्रतियोगिता 14 नवंबर को होगी।",
          "ਖੇਡ ਮੇਲਾ 14 ਨਵੰਬਰ ਨੂੰ ਹੋਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The statement gives two possible dates and leaves the choice to the weather, so 14 November is not certain; if the meet is not held then, it will be held on 21 November.",
          "कथन में दो संभावित तिथियाँ हैं और चुनाव मौसम पर छोड़ा गया है, इसलिए 14 नवंबर निश्चित नहीं है; उस दिन न हुई तो प्रतियोगिता 21 नवंबर को होगी।",
          "ਕਥਨ ਵਿੱਚ ਦੋ ਸੰਭਾਵੀ ਤਰੀਕਾਂ ਹਨ ਅਤੇ ਚੋਣ ਮੌਸਮ ਉੱਤੇ ਛੱਡੀ ਗਈ ਹੈ, ਇਸ ਲਈ 14 ਨਵੰਬਰ ਪੱਕੀ ਨਹੀਂ ਹੈ; ਉਸ ਦਿਨ ਨਾ ਹੋਇਆ ਤਾਂ ਖੇਡ ਮੇਲਾ 21 ਨਵੰਬਰ ਨੂੰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The sports meet will be held on 21 November.",
          "खेलकूद प्रतियोगिता 21 नवंबर को होगी।",
          "ਖੇਡ ਮੇਲਾ 21 ਨਵੰਬਰ ਨੂੰ ਹੋਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "21 November is only one of the two dates named, so it is not certain; if the meet is not held on 21 November, it will be held on 14 November.",
          "21 नवंबर बताई गई दो तिथियों में से केवल एक है, इसलिए यह निश्चित नहीं है; 21 नवंबर को न हुई तो प्रतियोगिता 14 नवंबर को होगी।",
          "21 ਨਵੰਬਰ ਦੱਸੀਆਂ ਗਈਆਂ ਦੋ ਤਰੀਕਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਹੈ, ਇਸ ਲਈ ਇਹ ਪੱਕੀ ਨਹੀਂ; 21 ਨਵੰਬਰ ਨੂੰ ਨਾ ਹੋਇਆ ਤਾਂ ਖੇਡ ਮੇਲਾ 14 ਨਵੰਬਰ ਨੂੰ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The exact date of the sports meet has not yet been fixed.",
          "खेलकूद प्रतियोगिता की पक्की तिथि अभी तय नहीं हुई है।",
          "ਖੇਡ ਮੇਲੇ ਦੀ ਪੱਕੀ ਤਰੀਕ ਅਜੇ ਤੈਅ ਨਹੀਂ ਹੋਈ।",
        ),
        follows: true,
        why: t(
          "The meet will be held on one of two dates 'depending on the weather', so the final date is still open.",
          "प्रतियोगिता 'मौसम के अनुसार' दो में से किसी एक तिथि को होगी, इसलिए अंतिम तिथि अभी खुली है।",
          "ਖੇਡ ਮੇਲਾ 'ਮੌਸਮ ਅਨੁਸਾਰ' ਦੋ ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ਤਰੀਕ ਨੂੰ ਹੋਵੇਗਾ, ਇਸ ਲਈ ਆਖ਼ਰੀ ਤਰੀਕ ਅਜੇ ਖੁੱਲ੍ਹੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "If it rains, the sports meet will be held indoors.",
          "बारिश होने पर खेलकूद प्रतियोगिता भवन के अंदर कराई जाएगी।",
          "ਮੀਂਹ ਪੈਣ ਤੇ ਖੇਡ ਮੇਲਾ ਇਮਾਰਤ ਦੇ ਅੰਦਰ ਕਰਵਾਇਆ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The statement says the weather will decide the date, not that the meet will move indoors.",
          "कथन के अनुसार मौसम से तिथि तय होगी; प्रतियोगिता को अंदर ले जाने की कोई बात नहीं कही गई।",
          "ਕਥਨ ਅਨੁਸਾਰ ਮੌਸਮ ਨਾਲ ਤਰੀਕ ਤੈਅ ਹੋਵੇਗੀ; ਖੇਡ ਮੇਲੇ ਨੂੰ ਅੰਦਰ ਲਿਜਾਣ ਦੀ ਕੋਈ ਗੱਲ ਨਹੀਂ ਕਹੀ ਗਈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP002-BEAS-BRIDGE",
    cp: "SIF-CP002",
    difficulty: "MEDIUM",
    statement: t(
      "Engineers inspecting the old bridge on the Beas near Kapurthala will decide this week whether heavy vehicles can keep using it or whether it must be closed to them for repairs.",
      "कपूरथला के पास ब्यास नदी पर बने पुराने पुल की जाँच कर रहे अभियंता इस सप्ताह तय करेंगे कि भारी वाहन उस पर चलते रहेंगे या मरम्मत के लिए पुल को उनके लिए बंद करना होगा।",
      "ਕਪੂਰਥਲਾ ਨੇੜੇ ਬਿਆਸ ਦਰਿਆ ਉੱਤੇ ਬਣੇ ਪੁਰਾਣੇ ਪੁਲ ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਇੰਜੀਨੀਅਰ ਇਸ ਹਫ਼ਤੇ ਫ਼ੈਸਲਾ ਕਰਨਗੇ ਕਿ ਭਾਰੀ ਵਾਹਨ ਉਸ ਉੱਤੋਂ ਲੰਘਦੇ ਰਹਿਣਗੇ ਜਾਂ ਮੁਰੰਮਤ ਲਈ ਪੁਲ ਉਨ੍ਹਾਂ ਵਾਸਤੇ ਬੰਦ ਕਰਨਾ ਪਵੇਗਾ।",
    ),
    eitherPair: [0, 1],
    inferences: [
      {
        text: t(
          "Heavy vehicles will continue to use the bridge after the inspection.",
          "जाँच के बाद भी भारी वाहन इस पुल पर चलते रहेंगे।",
          "ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਵੀ ਭਾਰੀ ਵਾਹਨ ਇਸ ਪੁਲ ਉੱਤੋਂ ਲੰਘਦੇ ਰਹਿਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The engineers have not decided yet, so this is not certain; but if heavy vehicles are not allowed to continue, the bridge will be closed to them.",
          "अभियंताओं ने अभी फ़ैसला नहीं किया है, इसलिए यह निश्चित नहीं है; पर अगर भारी वाहनों को चलने नहीं दिया गया, तो पुल उनके लिए बंद होगा।",
          "ਇੰਜੀਨੀਅਰਾਂ ਨੇ ਅਜੇ ਫ਼ੈਸਲਾ ਨਹੀਂ ਕੀਤਾ, ਇਸ ਲਈ ਇਹ ਪੱਕਾ ਨਹੀਂ ਹੈ; ਪਰ ਜੇ ਭਾਰੀ ਵਾਹਨਾਂ ਨੂੰ ਲੰਘਣ ਨਾ ਦਿੱਤਾ ਗਿਆ, ਤਾਂ ਪੁਲ ਉਨ੍ਹਾਂ ਲਈ ਬੰਦ ਹੋਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The bridge will be closed to heavy vehicles for repairs.",
          "मरम्मत के लिए पुल भारी वाहनों के लिए बंद कर दिया जाएगा।",
          "ਮੁਰੰਮਤ ਲਈ ਪੁਲ ਭਾਰੀ ਵਾਹਨਾਂ ਵਾਸਤੇ ਬੰਦ ਕਰ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Closing is only one of the two outcomes the engineers will choose between; if the bridge is not closed, heavy vehicles will keep using it.",
          "बंद करना उन दो नतीजों में से केवल एक है जिनमें से अभियंता चुनेंगे; पुल बंद न हुआ तो भारी वाहन उस पर चलते रहेंगे।",
          "ਬੰਦ ਕਰਨਾ ਉਨ੍ਹਾਂ ਦੋ ਨਤੀਜਿਆਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਹੈ ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੰਜੀਨੀਅਰ ਚੋਣ ਕਰਨਗੇ; ਪੁਲ ਬੰਦ ਨਾ ਹੋਇਆ ਤਾਂ ਭਾਰੀ ਵਾਹਨ ਉਸ ਉੱਤੋਂ ਲੰਘਦੇ ਰਹਿਣਗੇ।",
        ),
      },
      {
        text: t(
          "At present, heavy vehicles are allowed on the bridge.",
          "इस समय भारी वाहनों को पुल पर चलने की अनुमति है।",
          "ਇਸ ਵੇਲੇ ਭਾਰੀ ਵਾਹਨਾਂ ਨੂੰ ਪੁਲ ਉੱਤੋਂ ਲੰਘਣ ਦੀ ਇਜਾਜ਼ਤ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The question is whether heavy vehicles can 'keep using' the bridge, which shows that they are using it now.",
          "प्रश्न यह है कि भारी वाहन पुल पर 'चलते रहेंगे' या नहीं, जिससे पता चलता है कि वे अभी उस पर चल रहे हैं।",
          "ਸਵਾਲ ਇਹ ਹੈ ਕਿ ਭਾਰੀ ਵਾਹਨ ਪੁਲ ਉੱਤੋਂ 'ਲੰਘਦੇ ਰਹਿਣਗੇ' ਜਾਂ ਨਹੀਂ, ਜਿਸ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਉਹ ਹੁਣ ਉਸ ਉੱਤੋਂ ਲੰਘ ਰਹੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "The bridge is unsafe even for cars and two-wheelers.",
          "यह पुल कारों और दोपहिया वाहनों के लिए भी सुरक्षित नहीं है।",
          "ਇਹ ਪੁਲ ਕਾਰਾਂ ਅਤੇ ਦੋਪਹੀਆ ਵਾਹਨਾਂ ਲਈ ਵੀ ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The decision is only about heavy vehicles; nothing in the statement says lighter vehicles are at risk.",
          "फ़ैसला केवल भारी वाहनों के बारे में है; कथन में हल्के वाहनों के लिए खतरे की कोई बात नहीं है।",
          "ਫ਼ੈਸਲਾ ਸਿਰਫ਼ ਭਾਰੀ ਵਾਹਨਾਂ ਬਾਰੇ ਹੈ; ਕਥਨ ਵਿੱਚ ਹਲਕੇ ਵਾਹਨਾਂ ਲਈ ਖ਼ਤਰੇ ਦੀ ਕੋਈ ਗੱਲ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP002-BOARD-RESULTS",
    cp: "SIF-CP002",
    difficulty: "HARD",
    statement: t(
      "The school education board has announced that if the evaluation of Class 12 answer sheets is completed by 10 May, the results will be declared on 15 May; otherwise, they will be declared in the first week of June. So far, evaluation has been completed in three of its five zones.",
      "विद्यालय शिक्षा बोर्ड ने घोषणा की है कि यदि कक्षा 12 की उत्तर-पुस्तिकाओं की जाँच 10 मई तक पूरी हो जाती है, तो परिणाम 15 मई को घोषित होगा; अन्यथा परिणाम जून के पहले सप्ताह में घोषित होगा। अब तक बोर्ड के पाँच में से तीन क्षेत्रों में जाँच पूरी हो चुकी है।",
      "ਸਕੂਲ ਸਿੱਖਿਆ ਬੋਰਡ ਨੇ ਐਲਾਨ ਕੀਤਾ ਹੈ ਕਿ ਜੇ ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦੀਆਂ ਉੱਤਰ-ਪੱਤਰੀਆਂ ਦੀ ਜਾਂਚ 10 ਮਈ ਤੱਕ ਪੂਰੀ ਹੋ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਨਤੀਜਾ 15 ਮਈ ਨੂੰ ਐਲਾਨਿਆ ਜਾਵੇਗਾ; ਨਹੀਂ ਤਾਂ ਨਤੀਜਾ ਜੂਨ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ ਐਲਾਨਿਆ ਜਾਵੇਗਾ। ਹੁਣ ਤੱਕ ਬੋਰਡ ਦੇ ਪੰਜ ਵਿੱਚੋਂ ਤਿੰਨ ਖੇਤਰਾਂ ਵਿੱਚ ਜਾਂਚ ਪੂਰੀ ਹੋ ਚੁੱਕੀ ਹੈ।",
    ),
    eitherPair: [0, 1],
    inferences: [
      {
        text: t(
          "The Class 12 results will be declared on 15 May.",
          "कक्षा 12 का परिणाम 15 मई को घोषित होगा।",
          "ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦਾ ਨਤੀਜਾ 15 ਮਈ ਨੂੰ ਐਲਾਨਿਆ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "15 May depends on evaluation finishing by 10 May, and two zones are still not done, so this is not certain; if it does not happen, the results will come in the first week of June.",
          "15 मई की तिथि 10 मई तक जाँच पूरी होने पर टिकी है और दो क्षेत्रों में जाँच अभी बाकी है, इसलिए यह निश्चित नहीं; ऐसा न हुआ तो परिणाम जून के पहले सप्ताह में आएगा।",
          "15 ਮਈ ਦੀ ਤਰੀਕ 10 ਮਈ ਤੱਕ ਜਾਂਚ ਪੂਰੀ ਹੋਣ ਉੱਤੇ ਟਿਕੀ ਹੈ ਅਤੇ ਦੋ ਖੇਤਰਾਂ ਵਿੱਚ ਜਾਂਚ ਅਜੇ ਬਾਕੀ ਹੈ, ਇਸ ਲਈ ਇਹ ਪੱਕਾ ਨਹੀਂ; ਅਜਿਹਾ ਨਾ ਹੋਇਆ ਤਾਂ ਨਤੀਜਾ ਜੂਨ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ ਆਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "The Class 12 results will be declared in the first week of June.",
          "कक्षा 12 का परिणाम जून के पहले सप्ताह में घोषित होगा।",
          "ਬਾਰ੍ਹਵੀਂ ਜਮਾਤ ਦਾ ਨਤੀਜਾ ਜੂਨ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ ਐਲਾਨਿਆ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "June applies only if evaluation is not completed by 10 May, which we cannot know yet; if it is completed in time, the results will come on 15 May.",
          "जून की तिथि तभी लागू होगी जब 10 मई तक जाँच पूरी न हो, और यह अभी पता नहीं; समय पर पूरी हुई तो परिणाम 15 मई को आएगा।",
          "ਜੂਨ ਦੀ ਤਰੀਕ ਤਦ ਹੀ ਲਾਗੂ ਹੋਵੇਗੀ ਜਦੋਂ 10 ਮਈ ਤੱਕ ਜਾਂਚ ਪੂਰੀ ਨਾ ਹੋਵੇ, ਅਤੇ ਇਹ ਅਜੇ ਪਤਾ ਨਹੀਂ; ਸਮੇਂ ਸਿਰ ਪੂਰੀ ਹੋਈ ਤਾਂ ਨਤੀਜਾ 15 ਮਈ ਨੂੰ ਆਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Evaluation of answer sheets has not yet been completed in two of the board's zones.",
          "बोर्ड के दो क्षेत्रों में उत्तर-पुस्तिकाओं की जाँच अभी पूरी नहीं हुई है।",
          "ਬੋਰਡ ਦੇ ਦੋ ਖੇਤਰਾਂ ਵਿੱਚ ਉੱਤਰ-ਪੱਤਰੀਆਂ ਦੀ ਜਾਂਚ ਅਜੇ ਪੂਰੀ ਨਹੀਂ ਹੋਈ।",
        ),
        follows: true,
        why: t(
          "Evaluation is complete in three of the five zones, so it is not yet complete in the other two.",
          "पाँच में से तीन क्षेत्रों में जाँच पूरी है, इसलिए बाकी दो क्षेत्रों में यह अभी पूरी नहीं हुई है।",
          "ਪੰਜ ਵਿੱਚੋਂ ਤਿੰਨ ਖੇਤਰਾਂ ਵਿੱਚ ਜਾਂਚ ਪੂਰੀ ਹੈ, ਇਸ ਲਈ ਬਾਕੀ ਦੋ ਖੇਤਰਾਂ ਵਿੱਚ ਇਹ ਅਜੇ ਪੂਰੀ ਨਹੀਂ ਹੋਈ।",
        ),
      },
      {
        text: t(
          "Since most zones have finished, evaluation in all five zones will be completed by 10 May.",
          "अधिकतर क्षेत्रों में काम पूरा हो चुका है, इसलिए पाँचों क्षेत्रों में जाँच 10 मई तक पूरी हो जाएगी।",
          "ਜ਼ਿਆਦਾਤਰ ਖੇਤਰਾਂ ਵਿੱਚ ਕੰਮ ਪੂਰਾ ਹੋ ਚੁੱਕਾ ਹੈ, ਇਸ ਲਈ ਪੰਜਾਂ ਖੇਤਰਾਂ ਵਿੱਚ ਜਾਂਚ 10 ਮਈ ਤੱਕ ਪੂਰੀ ਹੋ ਜਾਵੇਗੀ।",
        ),
        follows: false,
        why: t(
          "Progress in three zones tells us nothing sure about when the remaining two will finish.",
          "तीन क्षेत्रों का काम पूरा होने से यह पक्का पता नहीं चलता कि बाकी दो क्षेत्रों का काम कब पूरा होगा।",
          "ਤਿੰਨ ਖੇਤਰਾਂ ਦਾ ਕੰਮ ਪੂਰਾ ਹੋਣ ਨਾਲ ਇਹ ਪੱਕਾ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਬਾਕੀ ਦੋ ਖੇਤਰਾਂ ਦਾ ਕੰਮ ਕਦੋਂ ਪੂਰਾ ਹੋਵੇਗਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP002-SOLAR-PUMPS",
    cp: "SIF-CP002",
    difficulty: "EASY",
    statement: t(
      "Under a state scheme, farmers in Fazilka who install solar pumps will get 60 per cent of the cost of the pump as a subsidy.",
      "एक राज्य योजना के तहत फ़ाज़िल्का के जो किसान सौर पंप लगाएँगे, उन्हें पंप की लागत का 60 प्रतिशत अनुदान के रूप में मिलेगा।",
      "ਇੱਕ ਰਾਜ ਯੋਜਨਾ ਅਧੀਨ ਫ਼ਾਜ਼ਿਲਕਾ ਦੇ ਜਿਹੜੇ ਕਿਸਾਨ ਸੂਰਜੀ ਪੰਪ ਲਗਾਉਣਗੇ, ਉਨ੍ਹਾਂ ਨੂੰ ਪੰਪ ਦੀ ਲਾਗਤ ਦਾ 60 ਪ੍ਰਤੀਸ਼ਤ ਸਰਕਾਰੀ ਸਹਾਇਤਾ ਵਜੋਂ ਮਿਲੇਗਾ।",
    ),
    inferences: [
      {
        text: t(
          "A Fazilka farmer who installs a solar pump under the scheme will not have to bear the full cost of the pump.",
          "योजना के तहत सौर पंप लगाने वाले फ़ाज़िल्का के किसान को पंप की पूरी लागत स्वयं नहीं उठानी पड़ेगी।",
          "ਯੋਜਨਾ ਅਧੀਨ ਸੂਰਜੀ ਪੰਪ ਲਗਾਉਣ ਵਾਲੇ ਫ਼ਾਜ਼ਿਲਕਾ ਦੇ ਕਿਸਾਨ ਨੂੰ ਪੰਪ ਦੀ ਪੂਰੀ ਲਾਗਤ ਆਪ ਨਹੀਂ ਝੱਲਣੀ ਪਵੇਗੀ।",
        ),
        follows: true,
        why: t(
          "The farmer gets 60 per cent of the cost from the scheme, so the farmer does not pay the whole amount.",
          "किसान को लागत का 60 प्रतिशत योजना से मिलता है, इसलिए पूरी राशि उसे नहीं देनी पड़ती।",
          "ਕਿਸਾਨ ਨੂੰ ਲਾਗਤ ਦਾ 60 ਪ੍ਰਤੀਸ਼ਤ ਯੋਜਨਾ ਤੋਂ ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ ਪੂਰੀ ਰਕਮ ਉਸ ਨੂੰ ਨਹੀਂ ਦੇਣੀ ਪੈਂਦੀ।",
        ),
      },
      {
        text: t(
          "The help given under the scheme is more than half the cost of a solar pump.",
          "योजना के तहत मिलने वाली सहायता सौर पंप की लागत के आधे से अधिक है।",
          "ਯੋਜਨਾ ਅਧੀਨ ਮਿਲਣ ਵਾਲੀ ਸਹਾਇਤਾ ਸੂਰਜੀ ਪੰਪ ਦੀ ਲਾਗਤ ਦੇ ਅੱਧ ਤੋਂ ਵੱਧ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Half the cost is 50 per cent, and the scheme gives 60 per cent, which is more than half.",
          "आधी लागत 50 प्रतिशत होती है और योजना 60 प्रतिशत देती है, जो आधे से अधिक है।",
          "ਅੱਧੀ ਲਾਗਤ 50 ਪ੍ਰਤੀਸ਼ਤ ਹੁੰਦੀ ਹੈ ਅਤੇ ਯੋਜਨਾ 60 ਪ੍ਰਤੀਸ਼ਤ ਦਿੰਦੀ ਹੈ, ਜੋ ਅੱਧ ਤੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every farmer in Fazilka will install a solar pump under the scheme.",
          "फ़ाज़िल्का का हर किसान इस योजना के तहत सौर पंप लगाएगा।",
          "ਫ਼ਾਜ਼ਿਲਕਾ ਦਾ ਹਰ ਕਿਸਾਨ ਇਸ ਯੋਜਨਾ ਅਧੀਨ ਸੂਰਜੀ ਪੰਪ ਲਗਾਏਗਾ।",
        ),
        follows: false,
        why: t(
          "The scheme only says what farmers 'who install' pumps will get; it does not say how many farmers will install them.",
          "योजना केवल यह बताती है कि पंप 'लगाने वाले' किसानों को क्या मिलेगा; कितने किसान पंप लगाएँगे, यह नहीं बताती।",
          "ਯੋਜਨਾ ਸਿਰਫ਼ ਇਹ ਦੱਸਦੀ ਹੈ ਕਿ ਪੰਪ 'ਲਗਾਉਣ ਵਾਲੇ' ਕਿਸਾਨਾਂ ਨੂੰ ਕੀ ਮਿਲੇਗਾ; ਕਿੰਨੇ ਕਿਸਾਨ ਪੰਪ ਲਗਾਉਣਗੇ, ਇਹ ਨਹੀਂ ਦੱਸਦੀ।",
        ),
      },
      {
        text: t(
          "Solar pumps cost less to run than diesel pumps.",
          "सौर पंप चलाने का खर्च डीज़ल पंप से कम होता है।",
          "ਸੂਰਜੀ ਪੰਪ ਚਲਾਉਣ ਦਾ ਖ਼ਰਚਾ ਡੀਜ਼ਲ ਪੰਪ ਨਾਲੋਂ ਘੱਟ ਹੁੰਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement talks only about help with the price of the pump; running costs and diesel pumps are not part of it.",
          "कथन केवल पंप की कीमत में मदद की बात करता है; चलाने का खर्च और डीज़ल पंप उसमें शामिल नहीं हैं।",
          "ਕਥਨ ਸਿਰਫ਼ ਪੰਪ ਦੀ ਕੀਮਤ ਵਿੱਚ ਮਦਦ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ; ਚਲਾਉਣ ਦਾ ਖ਼ਰਚਾ ਅਤੇ ਡੀਜ਼ਲ ਪੰਪ ਉਸ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP002-METRO-FEEDER",
    cp: "SIF-CP002",
    difficulty: "MEDIUM",
    statement: t(
      "The metro rail corporation in Pune has started feeder bus services from three residential areas to the nearest metro stations on a trial basis for two months.",
      "पुणे के मेट्रो रेल निगम ने तीन आवासीय क्षेत्रों से निकटतम मेट्रो स्टेशनों तक संपर्क बस सेवाएँ दो महीने के लिए परीक्षण के तौर पर शुरू की हैं।",
      "ਪੁਣੇ ਦੇ ਮੈਟਰੋ ਰੇਲ ਨਿਗਮ ਨੇ ਤਿੰਨ ਰਿਹਾਇਸ਼ੀ ਇਲਾਕਿਆਂ ਤੋਂ ਨੇੜਲੇ ਮੈਟਰੋ ਸਟੇਸ਼ਨਾਂ ਤੱਕ ਸੰਪਰਕ ਬੱਸ ਸੇਵਾਵਾਂ ਦੋ ਮਹੀਨਿਆਂ ਲਈ ਪਰਖ ਵਜੋਂ ਸ਼ੁਰੂ ਕੀਤੀਆਂ ਹਨ।",
    ),
    inferences: [
      {
        text: t(
          "It is not yet certain that the feeder bus services will continue after two months.",
          "यह अभी निश्चित नहीं है कि संपर्क बस सेवाएँ दो महीने के बाद भी चलती रहेंगी।",
          "ਇਹ ਅਜੇ ਪੱਕਾ ਨਹੀਂ ਹੈ ਕਿ ਸੰਪਰਕ ਬੱਸ ਸੇਵਾਵਾਂ ਦੋ ਮਹੀਨਿਆਂ ਤੋਂ ਬਾਅਦ ਵੀ ਚੱਲਦੀਆਂ ਰਹਿਣਗੀਆਂ।",
        ),
        follows: true,
        why: t(
          "The services are running 'on a trial basis for two months', so what happens after that is still open.",
          "सेवाएँ 'दो महीने के लिए परीक्षण के तौर पर' चल रही हैं, इसलिए उसके बाद क्या होगा, यह अभी तय नहीं है।",
          "ਸੇਵਾਵਾਂ 'ਦੋ ਮਹੀਨਿਆਂ ਲਈ ਪਰਖ ਵਜੋਂ' ਚੱਲ ਰਹੀਆਂ ਹਨ, ਇਸ ਲਈ ਉਸ ਤੋਂ ਬਾਅਦ ਕੀ ਹੋਵੇਗਾ, ਇਹ ਅਜੇ ਤੈਅ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Buses now link three residential areas of Pune with metro stations.",
          "अब पुणे के तीन आवासीय क्षेत्र बसों के ज़रिए मेट्रो स्टेशनों से जुड़े हैं।",
          "ਹੁਣ ਪੁਣੇ ਦੇ ਤਿੰਨ ਰਿਹਾਇਸ਼ੀ ਇਲਾਕੇ ਬੱਸਾਂ ਰਾਹੀਂ ਮੈਟਰੋ ਸਟੇਸ਼ਨਾਂ ਨਾਲ ਜੁੜੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "The feeder buses run from three residential areas to the nearest metro stations, which is the same fact in other words.",
          "संपर्क बसें तीन आवासीय क्षेत्रों से निकटतम मेट्रो स्टेशनों तक चलती हैं; यही बात दूसरे शब्दों में कही गई है।",
          "ਸੰਪਰਕ ਬੱਸਾਂ ਤਿੰਨ ਰਿਹਾਇਸ਼ੀ ਇਲਾਕਿਆਂ ਤੋਂ ਨੇੜਲੇ ਮੈਟਰੋ ਸਟੇਸ਼ਨਾਂ ਤੱਕ ਚੱਲਦੀਆਂ ਹਨ; ਇਹੀ ਗੱਲ ਹੋਰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਕਹੀ ਗਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "The feeder bus services will be made permanent after the trial.",
          "परीक्षण के बाद संपर्क बस सेवाओं को स्थायी कर दिया जाएगा।",
          "ਪਰਖ ਤੋਂ ਬਾਅਦ ਸੰਪਰਕ ਬੱਸ ਸੇਵਾਵਾਂ ਨੂੰ ਪੱਕਾ ਕਰ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "A trial can end either way; the statement does not say what the corporation will decide after it.",
          "परीक्षण का नतीजा कुछ भी हो सकता है; कथन यह नहीं बताता कि निगम उसके बाद क्या फ़ैसला करेगा।",
          "ਪਰਖ ਦਾ ਨਤੀਜਾ ਕੁਝ ਵੀ ਹੋ ਸਕਦਾ ਹੈ; ਕਥਨ ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਨਿਗਮ ਉਸ ਤੋਂ ਬਾਅਦ ਕੀ ਫ਼ੈਸਲਾ ਕਰੇਗਾ।",
        ),
      },
      {
        text: t(
          "Residents of these areas had complained that the metro stations were too far away.",
          "इन क्षेत्रों के निवासियों ने शिकायत की थी कि मेट्रो स्टेशन बहुत दूर हैं।",
          "ਇਨ੍ਹਾਂ ਇਲਾਕਿਆਂ ਦੇ ਵਸਨੀਕਾਂ ਨੇ ਸ਼ਿਕਾਇਤ ਕੀਤੀ ਸੀ ਕਿ ਮੈਟਰੋ ਸਟੇਸ਼ਨ ਬਹੁਤ ਦੂਰ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement says the service was started, not that anyone asked for it; the complaint is an added story.",
          "कथन केवल यह बताता है कि सेवा शुरू हुई; किसी ने इसकी माँग की थी, यह नहीं कहा गया।",
          "ਕਥਨ ਸਿਰਫ਼ ਇਹ ਦੱਸਦਾ ਹੈ ਕਿ ਸੇਵਾ ਸ਼ੁਰੂ ਹੋਈ; ਕਿਸੇ ਨੇ ਇਸ ਦੀ ਮੰਗ ਕੀਤੀ ਸੀ, ਇਹ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* SIF-CP003 quantifiers                                              */
  /* ------------------------------------------------------------------ */
  {
    id: "SIF2-CP003-HOSTEL-MESS",
    cp: "SIF-CP003",
    difficulty: "EASY",
    statement: t(
      "All students living in the girls' hostel of Government College, Gurdaspur, must take their meals in the hostel mess.",
      "राजकीय महाविद्यालय, गुरदासपुर के कन्या छात्रावास में रहने वाली सभी छात्राओं को छात्रावास के भोजनालय में ही भोजन करना होगा।",
      "ਸਰਕਾਰੀ ਕਾਲਜ, ਗੁਰਦਾਸਪੁਰ ਦੇ ਕੁੜੀਆਂ ਦੇ ਛਾਤਰਾਵਾਸ ਵਿੱਚ ਰਹਿਣ ਵਾਲੀਆਂ ਸਾਰੀਆਂ ਵਿਦਿਆਰਥਣਾਂ ਨੂੰ ਛਾਤਰਾਵਾਸ ਦੇ ਭੋਜਨਾਲੇ ਵਿੱਚ ਹੀ ਖਾਣਾ ਖਾਣਾ ਪਵੇਗਾ।",
    ),
    inferences: [
      {
        text: t(
          "A student who lives in the girls' hostel of this college has to eat in the hostel mess.",
          "इस महाविद्यालय के कन्या छात्रावास में रहने वाली किसी भी छात्रा को छात्रावास के भोजनालय में भोजन करना होगा।",
          "ਇਸ ਕਾਲਜ ਦੇ ਕੁੜੀਆਂ ਦੇ ਛਾਤਰਾਵਾਸ ਵਿੱਚ ਰਹਿਣ ਵਾਲੀ ਕਿਸੇ ਵੀ ਵਿਦਿਆਰਥਣ ਨੂੰ ਛਾਤਰਾਵਾਸ ਦੇ ਭੋਜਨਾਲੇ ਵਿੱਚ ਖਾਣਾ ਖਾਣਾ ਪਵੇਗਾ।",
        ),
        follows: true,
        why: t(
          "The rule applies to 'all students' of the hostel, so it applies to each one of them.",
          "नियम छात्रावास की 'सभी छात्राओं' पर लागू है, इसलिए यह उनमें से हर एक पर लागू होता है।",
          "ਨਿਯਮ ਛਾਤਰਾਵਾਸ ਦੀਆਂ 'ਸਾਰੀਆਂ ਵਿਦਿਆਰਥਣਾਂ' ਉੱਤੇ ਲਾਗੂ ਹੈ, ਇਸ ਲਈ ਇਹ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਉੱਤੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "The girls' hostel of this college has a mess.",
          "इस महाविद्यालय के कन्या छात्रावास में एक भोजनालय है।",
          "ਇਸ ਕਾਲਜ ਦੇ ਕੁੜੀਆਂ ਦੇ ਛਾਤਰਾਵਾਸ ਵਿੱਚ ਇੱਕ ਭੋਜਨਾਲਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Students are told to eat in 'the hostel mess', so such a mess exists.",
          "छात्राओं को 'छात्रावास के भोजनालय' में भोजन करने को कहा गया है, इसलिए ऐसा भोजनालय मौजूद है।",
          "ਵਿਦਿਆਰਥਣਾਂ ਨੂੰ 'ਛਾਤਰਾਵਾਸ ਦੇ ਭੋਜਨਾਲੇ' ਵਿੱਚ ਖਾਣ ਲਈ ਕਿਹਾ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਅਜਿਹਾ ਭੋਜਨਾਲਾ ਮੌਜੂਦ ਹੈ।",
        ),
      },
      {
        text: t(
          "Everyone who eats in the hostel mess lives in the girls' hostel.",
          "छात्रावास के भोजनालय में भोजन करने वाला हर व्यक्ति कन्या छात्रावास में रहता है।",
          "ਛਾਤਰਾਵਾਸ ਦੇ ਭੋਜਨਾਲੇ ਵਿੱਚ ਖਾਣਾ ਖਾਣ ਵਾਲਾ ਹਰ ਵਿਅਕਤੀ ਕੁੜੀਆਂ ਦੇ ਛਾਤਰਾਵਾਸ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "'All hostel students eat in the mess' cannot be turned round; others may also eat there.",
          "'छात्रावास की सभी छात्राएँ भोजनालय में खाती हैं' को उलटा नहीं किया जा सकता; वहाँ दूसरे लोग भी खा सकते हैं।",
          "'ਛਾਤਰਾਵਾਸ ਦੀਆਂ ਸਾਰੀਆਂ ਵਿਦਿਆਰਥਣਾਂ ਭੋਜਨਾਲੇ ਵਿੱਚ ਖਾਂਦੀਆਂ ਹਨ' ਨੂੰ ਉਲਟਾਇਆ ਨਹੀਂ ਜਾ ਸਕਦਾ; ਉੱਥੇ ਹੋਰ ਲੋਕ ਵੀ ਖਾ ਸਕਦੇ ਹਨ।",
        ),
      },
      {
        text: t(
          "Most students of the college live in the girls' hostel.",
          "महाविद्यालय के अधिकतर विद्यार्थी कन्या छात्रावास में रहते हैं।",
          "ਕਾਲਜ ਦੇ ਜ਼ਿਆਦਾਤਰ ਵਿਦਿਆਰਥੀ ਕੁੜੀਆਂ ਦੇ ਛਾਤਰਾਵਾਸ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The rule covers hostel students only; it does not say what share of the college's students live there.",
          "नियम केवल छात्रावास की छात्राओं पर है; यह नहीं बताता कि महाविद्यालय के कितने विद्यार्थी वहाँ रहते हैं।",
          "ਨਿਯਮ ਸਿਰਫ਼ ਛਾਤਰਾਵਾਸ ਦੀਆਂ ਵਿਦਿਆਰਥਣਾਂ ਉੱਤੇ ਹੈ; ਇਹ ਨਹੀਂ ਦੱਸਦਾ ਕਿ ਕਾਲਜ ਦੇ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀ ਉੱਥੇ ਰਹਿੰਦੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP003-MOBILE-LINKING",
    cp: "SIF-CP003",
    difficulty: "MEDIUM",
    statement: t(
      "Most account holders of the district cooperative bank in Kapurthala have linked their accounts with their mobile numbers.",
      "कपूरथला के ज़िला सहकारी बैंक के अधिकांश खाताधारकों ने अपने खाते अपने मोबाइल नंबर से जोड़ लिए हैं।",
      "ਕਪੂਰਥਲਾ ਦੇ ਜ਼ਿਲ੍ਹਾ ਸਹਿਕਾਰੀ ਬੈਂਕ ਦੇ ਜ਼ਿਆਦਾਤਰ ਖਾਤਾਧਾਰਕਾਂ ਨੇ ਆਪਣੇ ਖਾਤੇ ਆਪਣੇ ਮੋਬਾਈਲ ਨੰਬਰ ਨਾਲ ਜੋੜ ਲਏ ਹਨ।",
    ),
    inferences: [
      {
        text: t(
          "More than half of the bank's account holders have linked their accounts with their mobile numbers.",
          "बैंक के आधे से अधिक खाताधारकों ने अपने खाते मोबाइल नंबर से जोड़ लिए हैं।",
          "ਬੈਂਕ ਦੇ ਅੱਧੇ ਤੋਂ ਵੱਧ ਖਾਤਾਧਾਰਕਾਂ ਨੇ ਆਪਣੇ ਖਾਤੇ ਮੋਬਾਈਲ ਨੰਬਰ ਨਾਲ ਜੋੜ ਲਏ ਹਨ।",
        ),
        follows: true,
        why: t(
          "'Most' means more than half.",
          "'अधिकांश' का अर्थ है आधे से अधिक।",
          "'ਜ਼ਿਆਦਾਤਰ' ਦਾ ਅਰਥ ਹੈ ਅੱਧੇ ਤੋਂ ਵੱਧ।",
        ),
      },
      {
        text: t(
          "Some account holders of the bank have linked their accounts with their mobile numbers.",
          "बैंक के कुछ खाताधारकों ने अपने खाते मोबाइल नंबर से जोड़े हैं।",
          "ਬੈਂਕ ਦੇ ਕੁਝ ਖਾਤਾਧਾਰਕਾਂ ਨੇ ਆਪਣੇ ਖਾਤੇ ਮੋਬਾਈਲ ਨੰਬਰ ਨਾਲ ਜੋੜੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "If most have done it, then at least some have done it.",
          "यदि अधिकांश ने ऐसा किया है, तो कम से कम कुछ ने तो किया ही है।",
          "ਜੇ ਜ਼ਿਆਦਾਤਰ ਨੇ ਅਜਿਹਾ ਕੀਤਾ ਹੈ, ਤਾਂ ਘੱਟੋ-ਘੱਟ ਕੁਝ ਨੇ ਤਾਂ ਕੀਤਾ ਹੀ ਹੈ।",
        ),
      },
      {
        text: t(
          "Every account holder of the bank has linked an account with a mobile number.",
          "बैंक के हर खाताधारक ने अपना खाता मोबाइल नंबर से जोड़ लिया है।",
          "ਬੈਂਕ ਦੇ ਹਰ ਖਾਤਾਧਾਰਕ ਨੇ ਆਪਣਾ ਖਾਤਾ ਮੋਬਾਈਲ ਨੰਬਰ ਨਾਲ ਜੋੜ ਲਿਆ ਹੈ।",
        ),
        follows: false,
        why: t(
          "'Most' is not the same as 'every'; the statement does not tell us that no one is left.",
          "'अधिकांश' का अर्थ 'हर एक' नहीं है; कथन से यह पता नहीं चलता कि कोई भी बाकी नहीं है।",
          "'ਜ਼ਿਆਦਾਤਰ' ਦਾ ਅਰਥ 'ਹਰ ਇੱਕ' ਨਹੀਂ ਹੈ; ਕਥਨ ਤੋਂ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਕੋਈ ਵੀ ਬਾਕੀ ਨਹੀਂ ਰਿਹਾ।",
        ),
      },
      {
        text: t(
          "Most account holders of the bank use their mobile phones for banking every day.",
          "बैंक के अधिकांश खाताधारक रोज़ मोबाइल से बैंक का काम करते हैं।",
          "ਬੈਂਕ ਦੇ ਜ਼ਿਆਦਾਤਰ ਖਾਤਾਧਾਰਕ ਰੋਜ਼ ਮੋਬਾਈਲ ਰਾਹੀਂ ਬੈਂਕ ਦਾ ਕੰਮ ਕਰਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Linking a mobile number to an account does not tell us how often anyone uses the phone for banking.",
          "खाते को मोबाइल नंबर से जोड़ने से यह पता नहीं चलता कि कोई कितनी बार मोबाइल से बैंक का काम करता है।",
          "ਖਾਤੇ ਨੂੰ ਮੋਬਾਈਲ ਨੰਬਰ ਨਾਲ ਜੋੜਨ ਤੋਂ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਕੋਈ ਕਿੰਨੀ ਵਾਰ ਮੋਬਾਈਲ ਰਾਹੀਂ ਬੈਂਕ ਦਾ ਕੰਮ ਕਰਦਾ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP003-EYE-DEPARTMENT",
    cp: "SIF-CP003",
    difficulty: "MEDIUM",
    statement: t(
      "In the eye department of the district hospital, Ludhiana, only patients above 60 years of age are treated free of cost.",
      "ज़िला अस्पताल, लुधियाना के नेत्र विभाग में केवल 60 वर्ष से अधिक आयु के रोगियों का ही निःशुल्क इलाज किया जाता है।",
      "ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ, ਲੁਧਿਆਣਾ ਦੇ ਅੱਖਾਂ ਦੇ ਵਿਭਾਗ ਵਿੱਚ ਸਿਰਫ਼ 60 ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਦੇ ਮਰੀਜ਼ਾਂ ਦਾ ਹੀ ਮੁਫ਼ਤ ਇਲਾਜ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "A 45-year-old patient is not treated free of cost in this eye department.",
          "इस नेत्र विभाग में 45 वर्ष के रोगी का इलाज निःशुल्क नहीं किया जाता।",
          "ਇਸ ਅੱਖਾਂ ਦੇ ਵਿਭਾਗ ਵਿੱਚ 45 ਸਾਲ ਦੇ ਮਰੀਜ਼ ਦਾ ਇਲਾਜ ਮੁਫ਼ਤ ਨਹੀਂ ਕੀਤਾ ਜਾਂਦਾ।",
        ),
        follows: true,
        why: t(
          "'Only' patients above 60 get free treatment, so a patient of 45 does not.",
          "निःशुल्क इलाज 'केवल' 60 वर्ष से ऊपर के रोगियों को मिलता है, इसलिए 45 वर्ष के रोगी को नहीं मिलता।",
          "ਮੁਫ਼ਤ ਇਲਾਜ 'ਸਿਰਫ਼' 60 ਸਾਲ ਤੋਂ ਉੱਪਰ ਦੇ ਮਰੀਜ਼ਾਂ ਨੂੰ ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ 45 ਸਾਲ ਦੇ ਮਰੀਜ਼ ਨੂੰ ਨਹੀਂ ਮਿਲਦਾ।",
        ),
      },
      {
        text: t(
          "In this eye department, free treatment depends on the patient's age.",
          "इस नेत्र विभाग में निःशुल्क इलाज रोगी की आयु पर निर्भर करता है।",
          "ਇਸ ਅੱਖਾਂ ਦੇ ਵਿਭਾਗ ਵਿੱਚ ਮੁਫ਼ਤ ਇਲਾਜ ਮਰੀਜ਼ ਦੀ ਉਮਰ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The word 'only' ties free treatment to an age limit, so whether a patient gets it depends on age.",
          "'केवल' शब्द निःशुल्क इलाज को आयु की एक सीमा से जोड़ता है, इसलिए किसी रोगी को यह मिलेगा या नहीं, यह उसकी आयु पर निर्भर है।",
          "'ਸਿਰਫ਼' ਸ਼ਬਦ ਮੁਫ਼ਤ ਇਲਾਜ ਨੂੰ ਉਮਰ ਦੀ ਇੱਕ ਹੱਦ ਨਾਲ ਜੋੜਦਾ ਹੈ, ਇਸ ਲਈ ਕਿਸੇ ਮਰੀਜ਼ ਨੂੰ ਇਹ ਮਿਲੇਗਾ ਜਾਂ ਨਹੀਂ, ਇਹ ਉਸ ਦੀ ਉਮਰ ਉੱਤੇ ਨਿਰਭਰ ਹੈ।",
        ),
      },
      {
        text: t(
          "Most patients who come to this eye department are above 60 years of age.",
          "इस नेत्र विभाग में आने वाले अधिकतर रोगी 60 वर्ष से अधिक आयु के हैं।",
          "ਇਸ ਅੱਖਾਂ ਦੇ ਵਿਭਾਗ ਵਿੱਚ ਆਉਣ ਵਾਲੇ ਜ਼ਿਆਦਾਤਰ ਮਰੀਜ਼ 60 ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਦੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement gives the rule for free treatment, not the ages of the patients who actually come.",
          "कथन निःशुल्क इलाज का नियम बताता है, वहाँ आने वाले रोगियों की आयु नहीं।",
          "ਕਥਨ ਮੁਫ਼ਤ ਇਲਾਜ ਦਾ ਨਿਯਮ ਦੱਸਦਾ ਹੈ, ਉੱਥੇ ਆਉਣ ਵਾਲੇ ਮਰੀਜ਼ਾਂ ਦੀ ਉਮਰ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "Patients above 60 are treated free of cost in every department of the district hospital, Ludhiana.",
          "ज़िला अस्पताल, लुधियाना के हर विभाग में 60 वर्ष से अधिक आयु के रोगियों का इलाज निःशुल्क होता है।",
          "ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ, ਲੁਧਿਆਣਾ ਦੇ ਹਰ ਵਿਭਾਗ ਵਿੱਚ 60 ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਦੇ ਮਰੀਜ਼ਾਂ ਦਾ ਇਲਾਜ ਮੁਫ਼ਤ ਹੁੰਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The rule is stated for the eye department alone; we cannot extend it to every department.",
          "नियम केवल नेत्र विभाग के लिए बताया गया है; इसे हर विभाग पर लागू नहीं किया जा सकता।",
          "ਨਿਯਮ ਸਿਰਫ਼ ਅੱਖਾਂ ਦੇ ਵਿਭਾਗ ਲਈ ਦੱਸਿਆ ਗਿਆ ਹੈ; ਇਸ ਨੂੰ ਹਰ ਵਿਭਾਗ ਉੱਤੇ ਲਾਗੂ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP003-FIRE-CERTIFICATE",
    cp: "SIF-CP003",
    difficulty: "EASY",
    statement: t(
      "None of the 40 shops in the new shopping complex at Karnal has been given a fire safety certificate so far.",
      "करनाल के नए बाज़ार परिसर की 40 दुकानों में से किसी को भी अब तक अग्नि सुरक्षा प्रमाणपत्र नहीं मिला है।",
      "ਕਰਨਾਲ ਦੇ ਨਵੇਂ ਬਾਜ਼ਾਰ ਪਰਿਸਰ ਦੀਆਂ 40 ਦੁਕਾਨਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਨੂੰ ਵੀ ਹੁਣ ਤੱਕ ਅੱਗ ਸੁਰੱਖਿਆ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਨਹੀਂ ਮਿਲਿਆ।",
    ),
    inferences: [
      {
        text: t(
          "Each of the 40 shops in the new complex is still without a fire safety certificate.",
          "नए परिसर की 40 दुकानों में से हर एक अभी तक अग्नि सुरक्षा प्रमाणपत्र के बिना है।",
          "ਨਵੇਂ ਪਰਿਸਰ ਦੀਆਂ 40 ਦੁਕਾਨਾਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਅਜੇ ਤੱਕ ਅੱਗ ਸੁਰੱਖਿਆ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਤੋਂ ਬਿਨਾਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "'None of the 40 shops' has a certificate means that every one of the 40 is without it.",
          "'40 दुकानों में से किसी को भी नहीं' का अर्थ है कि सभी 40 दुकानें प्रमाणपत्र के बिना हैं।",
          "'40 ਦੁਕਾਨਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਨੂੰ ਵੀ ਨਹੀਂ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਸਾਰੀਆਂ 40 ਦੁਕਾਨਾਂ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਤੋਂ ਬਿਨਾਂ ਹਨ।",
        ),
      },
      {
        text: t(
          "Some shops in the new complex do not have a fire safety certificate.",
          "नए परिसर की कुछ दुकानों के पास अग्नि सुरक्षा प्रमाणपत्र नहीं है।",
          "ਨਵੇਂ ਪਰਿਸਰ ਦੀਆਂ ਕੁਝ ਦੁਕਾਨਾਂ ਕੋਲ ਅੱਗ ਸੁਰੱਖਿਆ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਨਹੀਂ ਹੈ।",
        ),
        follows: true,
        why: t(
          "If none of the 40 shops has a certificate, then certainly some of them do not have one.",
          "जब 40 में से किसी भी दुकान के पास प्रमाणपत्र नहीं है, तो कुछ दुकानों के पास तो निश्चित रूप से नहीं है।",
          "ਜਦੋਂ 40 ਵਿੱਚੋਂ ਕਿਸੇ ਵੀ ਦੁਕਾਨ ਕੋਲ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਨਹੀਂ ਹੈ, ਤਾਂ ਕੁਝ ਦੁਕਾਨਾਂ ਕੋਲ ਤਾਂ ਯਕੀਨਨ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "A few shops in the new complex have received a fire safety certificate.",
          "नए परिसर की कुछ दुकानों को अग्नि सुरक्षा प्रमाणपत्र मिल गया है।",
          "ਨਵੇਂ ਪਰਿਸਰ ਦੀਆਂ ਕੁਝ ਦੁਕਾਨਾਂ ਨੂੰ ਅੱਗ ਸੁਰੱਖਿਆ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਮਿਲ ਗਿਆ ਹੈ।",
        ),
        follows: false,
        why: t(
          "This goes against the statement, which says that not even one shop has the certificate.",
          "यह कथन के उलट है, जिसमें कहा गया है कि एक भी दुकान के पास प्रमाणपत्र नहीं है।",
          "ਇਹ ਕਥਨ ਦੇ ਉਲਟ ਹੈ, ਜਿਸ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ ਇੱਕ ਵੀ ਦੁਕਾਨ ਕੋਲ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The shops in the new complex are unsafe in case of a fire.",
          "नए परिसर की दुकानें आग लगने की स्थिति में असुरक्षित हैं।",
          "ਨਵੇਂ ਪਰਿਸਰ ਦੀਆਂ ਦੁਕਾਨਾਂ ਅੱਗ ਲੱਗਣ ਦੀ ਹਾਲਤ ਵਿੱਚ ਅਸੁਰੱਖਿਅਤ ਹਨ।",
        ),
        follows: false,
        why: t(
          "Not having a certificate yet does not prove the shops are unsafe; the certificate may simply not have been issued so far.",
          "अभी प्रमाणपत्र न होने से यह सिद्ध नहीं होता कि दुकानें असुरक्षित हैं; हो सकता है प्रमाणपत्र अभी जारी ही न हुआ हो।",
          "ਅਜੇ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਨਾ ਹੋਣ ਨਾਲ ਇਹ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ਦੁਕਾਨਾਂ ਅਸੁਰੱਖਿਅਤ ਹਨ; ਹੋ ਸਕਦਾ ਹੈ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਅਜੇ ਜਾਰੀ ਹੀ ਨਾ ਹੋਇਆ ਹੋਵੇ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP003-SCHOLARSHIP",
    cp: "SIF-CP003",
    difficulty: "HARD",
    statement: t(
      "Every student of Mohali district who scored above 90 per cent in the Class 10 board examination will get a state scholarship this year. Some students who scored between 80 and 90 per cent will also get it under the sports category.",
      "मोहाली ज़िले के जिस भी विद्यार्थी ने कक्षा 10 की बोर्ड परीक्षा में 90 प्रतिशत से अधिक अंक पाए हैं, उसे इस वर्ष राज्य छात्रवृत्ति मिलेगी। 80 से 90 प्रतिशत के बीच अंक पाने वाले कुछ विद्यार्थियों को भी खेल वर्ग के अंतर्गत यह छात्रवृत्ति मिलेगी।",
      "ਮੋਹਾਲੀ ਜ਼ਿਲ੍ਹੇ ਦੇ ਜਿਸ ਵੀ ਵਿਦਿਆਰਥੀ ਨੇ ਦਸਵੀਂ ਜਮਾਤ ਦੀ ਬੋਰਡ ਪ੍ਰੀਖਿਆ ਵਿੱਚ 90 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵੱਧ ਅੰਕ ਲਏ ਹਨ, ਉਸ ਨੂੰ ਇਸ ਸਾਲ ਰਾਜ ਵਜ਼ੀਫ਼ਾ ਮਿਲੇਗਾ। 80 ਤੋਂ 90 ਪ੍ਰਤੀਸ਼ਤ ਦੇ ਵਿਚਕਾਰ ਅੰਕ ਲੈਣ ਵਾਲੇ ਕੁਝ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਵੀ ਖੇਡ ਵਰਗ ਅਧੀਨ ਇਹ ਵਜ਼ੀਫ਼ਾ ਮਿਲੇਗਾ।",
    ),
    inferences: [
      {
        text: t(
          "Not everyone in Mohali who gets the scholarship this year scored above 90 per cent.",
          "ऐसा नहीं है कि इस वर्ष मोहाली में छात्रवृत्ति पाने वाले हर विद्यार्थी के अंक 90 प्रतिशत से अधिक हों।",
          "ਅਜਿਹਾ ਨਹੀਂ ਹੈ ਕਿ ਇਸ ਸਾਲ ਮੋਹਾਲੀ ਵਿੱਚ ਵਜ਼ੀਫ਼ਾ ਲੈਣ ਵਾਲੇ ਹਰ ਵਿਦਿਆਰਥੀ ਦੇ ਅੰਕ 90 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵੱਧ ਹੋਣ।",
        ),
        follows: true,
        why: t(
          "Some students with marks between 80 and 90 per cent will also get it, so not every holder is above 90.",
          "80 से 90 प्रतिशत के बीच अंक वाले कुछ विद्यार्थियों को भी यह मिलेगी, इसलिए हर छात्रवृत्ति पाने वाला 90 से ऊपर नहीं है।",
          "80 ਤੋਂ 90 ਪ੍ਰਤੀਸ਼ਤ ਦੇ ਵਿਚਕਾਰ ਅੰਕਾਂ ਵਾਲੇ ਕੁਝ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਵੀ ਇਹ ਮਿਲੇਗਾ, ਇਸ ਲਈ ਹਰ ਵਜ਼ੀਫ਼ਾ ਲੈਣ ਵਾਲਾ 90 ਤੋਂ ਉੱਪਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "A Mohali student who scored 95 per cent in the Class 10 board examination will get the scholarship this year.",
          "कक्षा 10 की बोर्ड परीक्षा में 95 प्रतिशत अंक पाने वाले मोहाली के विद्यार्थी को इस वर्ष छात्रवृत्ति मिलेगी।",
          "ਦਸਵੀਂ ਜਮਾਤ ਦੀ ਬੋਰਡ ਪ੍ਰੀਖਿਆ ਵਿੱਚ 95 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਲੈਣ ਵਾਲੇ ਮੋਹਾਲੀ ਦੇ ਵਿਦਿਆਰਥੀ ਨੂੰ ਇਸ ਸਾਲ ਵਜ਼ੀਫ਼ਾ ਮਿਲੇਗਾ।",
        ),
        follows: true,
        why: t(
          "'Every student' above 90 per cent gets it, and 95 is above 90.",
          "90 प्रतिशत से ऊपर वाले 'हर विद्यार्थी' को यह मिलेगी, और 95, 90 से अधिक है।",
          "90 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਉੱਪਰ ਵਾਲੇ 'ਹਰ ਵਿਦਿਆਰਥੀ' ਨੂੰ ਇਹ ਮਿਲੇਗਾ, ਅਤੇ 95, 90 ਤੋਂ ਵੱਧ ਹੈ।",
        ),
      },
      {
        text: t(
          "A Mohali student who scored 85 per cent in the Class 10 board examination will get the scholarship this year.",
          "कक्षा 10 की बोर्ड परीक्षा में 85 प्रतिशत अंक पाने वाले मोहाली के विद्यार्थी को इस वर्ष छात्रवृत्ति मिलेगी।",
          "ਦਸਵੀਂ ਜਮਾਤ ਦੀ ਬੋਰਡ ਪ੍ਰੀਖਿਆ ਵਿੱਚ 85 ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਲੈਣ ਵਾਲੇ ਮੋਹਾਲੀ ਦੇ ਵਿਦਿਆਰਥੀ ਨੂੰ ਇਸ ਸਾਲ ਵਜ਼ੀਫ਼ਾ ਮਿਲੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Only 'some' students between 80 and 90 per cent will get it, so we cannot say that this student will.",
          "80 से 90 प्रतिशत वालों में से केवल 'कुछ' को यह मिलेगी, इसलिए यह नहीं कह सकते कि इस विद्यार्थी को मिलेगी।",
          "80 ਤੋਂ 90 ਪ੍ਰਤੀਸ਼ਤ ਵਾਲਿਆਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ 'ਕੁਝ' ਨੂੰ ਇਹ ਮਿਲੇਗਾ, ਇਸ ਲਈ ਇਹ ਨਹੀਂ ਕਹਿ ਸਕਦੇ ਕਿ ਇਸ ਵਿਦਿਆਰਥੀ ਨੂੰ ਮਿਲੇਗਾ।",
        ),
      },
      {
        text: t(
          "Most of this year's scholarship holders from Mohali scored above 90 per cent.",
          "इस वर्ष मोहाली के अधिकतर छात्रवृत्ति पाने वालों के अंक 90 प्रतिशत से अधिक हैं।",
          "ਇਸ ਸਾਲ ਮੋਹਾਲੀ ਦੇ ਜ਼ਿਆਦਾਤਰ ਵਜ਼ੀਫ਼ਾ ਲੈਣ ਵਾਲਿਆਂ ਦੇ ਅੰਕ 90 ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵੱਧ ਹਨ।",
        ),
        follows: false,
        why: t(
          "No numbers are given for either group, so we cannot tell which group is larger.",
          "किसी भी वर्ग के विद्यार्थियों की संख्या नहीं दी गई, इसलिए यह नहीं कहा जा सकता कि कौन-सा वर्ग बड़ा है।",
          "ਕਿਸੇ ਵੀ ਵਰਗ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਨਹੀਂ ਦਿੱਤੀ ਗਈ, ਇਸ ਲਈ ਇਹ ਨਹੀਂ ਕਿਹਾ ਜਾ ਸਕਦਾ ਕਿ ਕਿਹੜਾ ਵਰਗ ਵੱਡਾ ਹੈ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* SIF-CP004 comparison                                               */
  /* ------------------------------------------------------------------ */
  {
    id: "SIF2-CP004-MILK-PRICE",
    cp: "SIF-CP004",
    difficulty: "EASY",
    statement: t(
      "At the booths of the district milk cooperative in Sangrur, cow milk is sold at a lower price than buffalo milk.",
      "संगरूर के ज़िला दुग्ध सहकारी संघ के बिक्री केंद्रों पर गाय का दूध भैंस के दूध से कम दाम पर बिकता है।",
      "ਸੰਗਰੂਰ ਦੇ ਜ਼ਿਲ੍ਹਾ ਦੁੱਧ ਸਹਿਕਾਰੀ ਸੰਘ ਦੇ ਵਿਕਰੀ ਕੇਂਦਰਾਂ ਉੱਤੇ ਗਾਂ ਦਾ ਦੁੱਧ ਮੱਝ ਦੇ ਦੁੱਧ ਨਾਲੋਂ ਘੱਟ ਭਾਅ ਉੱਤੇ ਵਿਕਦਾ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "Buffalo milk costs more than cow milk at these booths.",
          "इन बिक्री केंद्रों पर भैंस का दूध गाय के दूध से महँगा है।",
          "ਇਨ੍ਹਾਂ ਵਿਕਰੀ ਕੇਂਦਰਾਂ ਉੱਤੇ ਮੱਝ ਦਾ ਦੁੱਧ ਗਾਂ ਦੇ ਦੁੱਧ ਨਾਲੋਂ ਮਹਿੰਗਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "If cow milk is cheaper than buffalo milk, then buffalo milk is costlier than cow milk; it is the same comparison turned round.",
          "यदि गाय का दूध भैंस के दूध से सस्ता है, तो भैंस का दूध गाय के दूध से महँगा है; यह वही तुलना उलटकर कही गई है।",
          "ਜੇ ਗਾਂ ਦਾ ਦੁੱਧ ਮੱਝ ਦੇ ਦੁੱਧ ਨਾਲੋਂ ਸਸਤਾ ਹੈ, ਤਾਂ ਮੱਝ ਦਾ ਦੁੱਧ ਗਾਂ ਦੇ ਦੁੱਧ ਨਾਲੋਂ ਮਹਿੰਗਾ ਹੈ; ਇਹ ਉਹੀ ਤੁਲਨਾ ਉਲਟਾ ਕੇ ਕਹੀ ਗਈ ਹੈ।",
        ),
      },
      {
        text: t(
          "Both cow milk and buffalo milk are sold at the cooperative's booths in Sangrur.",
          "संगरूर में सहकारी संघ के बिक्री केंद्रों पर गाय और भैंस, दोनों का दूध बिकता है।",
          "ਸੰਗਰੂਰ ਵਿੱਚ ਸਹਿਕਾਰੀ ਸੰਘ ਦੇ ਵਿਕਰੀ ਕੇਂਦਰਾਂ ਉੱਤੇ ਗਾਂ ਅਤੇ ਮੱਝ, ਦੋਵਾਂ ਦਾ ਦੁੱਧ ਵਿਕਦਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Their prices are compared at the same booths, so both kinds of milk are sold there.",
          "दोनों के दाम इन्हीं बिक्री केंद्रों पर तुलना करके बताए गए हैं, इसलिए दोनों तरह का दूध वहाँ बिकता है।",
          "ਦੋਵਾਂ ਦੇ ਭਾਅ ਇਨ੍ਹਾਂ ਹੀ ਵਿਕਰੀ ਕੇਂਦਰਾਂ ਉੱਤੇ ਤੁਲਨਾ ਕਰ ਕੇ ਦੱਸੇ ਗਏ ਹਨ, ਇਸ ਲਈ ਦੋਵੇਂ ਤਰ੍ਹਾਂ ਦਾ ਦੁੱਧ ਉੱਥੇ ਵਿਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "More cow milk than buffalo milk is sold at these booths.",
          "इन बिक्री केंद्रों पर भैंस के दूध की तुलना में गाय का दूध अधिक मात्रा में बिकता है।",
          "ਇਨ੍ਹਾਂ ਵਿਕਰੀ ਕੇਂਦਰਾਂ ਉੱਤੇ ਮੱਝ ਦੇ ਦੁੱਧ ਨਾਲੋਂ ਗਾਂ ਦਾ ਦੁੱਧ ਵੱਧ ਮਾਤਰਾ ਵਿੱਚ ਵਿਕਦਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement compares prices, not the quantity sold; a lower price does not tell us which sells more.",
          "कथन दामों की तुलना करता है, बिक्री की मात्रा की नहीं; कम दाम से यह पता नहीं चलता कि कौन-सा दूध अधिक बिकता है।",
          "ਕਥਨ ਭਾਅ ਦੀ ਤੁਲਨਾ ਕਰਦਾ ਹੈ, ਵਿਕਰੀ ਦੀ ਮਾਤਰਾ ਦੀ ਨਹੀਂ; ਘੱਟ ਭਾਅ ਤੋਂ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਕਿਹੜਾ ਦੁੱਧ ਵੱਧ ਵਿਕਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Buffalo milk is costlier than cow milk at every shop in Sangrur.",
          "संगरूर की हर दुकान पर भैंस का दूध गाय के दूध से महँगा है।",
          "ਸੰਗਰੂਰ ਦੀ ਹਰ ਦੁਕਾਨ ਉੱਤੇ ਮੱਝ ਦਾ ਦੁੱਧ ਗਾਂ ਦੇ ਦੁੱਧ ਨਾਲੋਂ ਮਹਿੰਗਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The comparison is only for the cooperative's booths; prices at other shops are not part of the statement.",
          "तुलना केवल सहकारी संघ के बिक्री केंद्रों की है; दूसरी दुकानों के दाम कथन में शामिल नहीं हैं।",
          "ਤੁਲਨਾ ਸਿਰਫ਼ ਸਹਿਕਾਰੀ ਸੰਘ ਦੇ ਵਿਕਰੀ ਕੇਂਦਰਾਂ ਦੀ ਹੈ; ਹੋਰ ਦੁਕਾਨਾਂ ਦੇ ਭਾਅ ਕਥਨ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP004-MONSOON-RAINFALL",
    cp: "SIF-CP004",
    difficulty: "MEDIUM",
    statement: t(
      "This monsoon, Hoshiarpur received more rainfall than Jalandhar, and Jalandhar received more rainfall than Ferozepur.",
      "इस मानसून में होशियारपुर में जालंधर से अधिक वर्षा हुई, और जालंधर में फ़िरोज़पुर से अधिक वर्षा हुई।",
      "ਇਸ ਬਰਸਾਤ ਵਿੱਚ ਹੁਸ਼ਿਆਰਪੁਰ ਵਿੱਚ ਜਲੰਧਰ ਨਾਲੋਂ ਵੱਧ ਮੀਂਹ ਪਿਆ, ਅਤੇ ਜਲੰਧਰ ਵਿੱਚ ਫ਼ਿਰੋਜ਼ਪੁਰ ਨਾਲੋਂ ਵੱਧ ਮੀਂਹ ਪਿਆ।",
    ),
    inferences: [
      {
        text: t(
          "Of these three districts, Ferozepur received the least rainfall this monsoon.",
          "इन तीनों ज़िलों में से इस मानसून में सबसे कम वर्षा फ़िरोज़पुर में हुई।",
          "ਇਨ੍ਹਾਂ ਤਿੰਨਾਂ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚੋਂ ਇਸ ਬਰਸਾਤ ਵਿੱਚ ਸਭ ਤੋਂ ਘੱਟ ਮੀਂਹ ਫ਼ਿਰੋਜ਼ਪੁਰ ਵਿੱਚ ਪਿਆ।",
        ),
        follows: true,
        why: t(
          "The order is Hoshiarpur, then Jalandhar, then Ferozepur, so Ferozepur is at the bottom of the three.",
          "क्रम है होशियारपुर, फिर जालंधर, फिर फ़िरोज़पुर; इसलिए तीनों में फ़िरोज़पुर सबसे नीचे है।",
          "ਕ੍ਰਮ ਹੈ ਹੁਸ਼ਿਆਰਪੁਰ, ਫਿਰ ਜਲੰਧਰ, ਫਿਰ ਫ਼ਿਰੋਜ਼ਪੁਰ; ਇਸ ਲਈ ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਫ਼ਿਰੋਜ਼ਪੁਰ ਸਭ ਤੋਂ ਹੇਠਾਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Hoshiarpur received more rainfall than Ferozepur this monsoon.",
          "इस मानसून में होशियारपुर में फ़िरोज़पुर से अधिक वर्षा हुई।",
          "ਇਸ ਬਰਸਾਤ ਵਿੱਚ ਹੁਸ਼ਿਆਰਪੁਰ ਵਿੱਚ ਫ਼ਿਰੋਜ਼ਪੁਰ ਨਾਲੋਂ ਵੱਧ ਮੀਂਹ ਪਿਆ।",
        ),
        follows: true,
        why: t(
          "Hoshiarpur had more than Jalandhar, and Jalandhar had more than Ferozepur, so Hoshiarpur had more than Ferozepur.",
          "होशियारपुर में जालंधर से अधिक और जालंधर में फ़िरोज़पुर से अधिक वर्षा हुई, इसलिए होशियारपुर में फ़िरोज़पुर से अधिक हुई।",
          "ਹੁਸ਼ਿਆਰਪੁਰ ਵਿੱਚ ਜਲੰਧਰ ਨਾਲੋਂ ਵੱਧ ਅਤੇ ਜਲੰਧਰ ਵਿੱਚ ਫ਼ਿਰੋਜ਼ਪੁਰ ਨਾਲੋਂ ਵੱਧ ਮੀਂਹ ਪਿਆ, ਇਸ ਲਈ ਹੁਸ਼ਿਆਰਪੁਰ ਵਿੱਚ ਫ਼ਿਰੋਜ਼ਪੁਰ ਨਾਲੋਂ ਵੱਧ ਪਿਆ।",
        ),
      },
      {
        text: t(
          "Hoshiarpur received the highest rainfall in Punjab this monsoon.",
          "इस मानसून में पंजाब में सबसे अधिक वर्षा होशियारपुर में हुई।",
          "ਇਸ ਬਰਸਾਤ ਵਿੱਚ ਪੰਜਾਬ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਮੀਂਹ ਹੁਸ਼ਿਆਰਪੁਰ ਵਿੱਚ ਪਿਆ।",
        ),
        follows: false,
        why: t(
          "Hoshiarpur is the highest only among the three districts named; the other districts of the state are not compared.",
          "होशियारपुर केवल बताए गए तीन ज़िलों में सबसे ऊपर है; राज्य के बाकी ज़िलों से तुलना नहीं की गई।",
          "ਹੁਸ਼ਿਆਰਪੁਰ ਸਿਰਫ਼ ਦੱਸੇ ਗਏ ਤਿੰਨ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਸਭ ਤੋਂ ਉੱਪਰ ਹੈ; ਰਾਜ ਦੇ ਬਾਕੀ ਜ਼ਿਲ੍ਹਿਆਂ ਨਾਲ ਤੁਲਨਾ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
        ),
      },
      {
        text: t(
          "Jalandhar received more than its normal rainfall this monsoon.",
          "इस मानसून में जालंधर में सामान्य से अधिक वर्षा हुई।",
          "ਇਸ ਬਰਸਾਤ ਵਿੱਚ ਜਲੰਧਰ ਵਿੱਚ ਆਮ ਨਾਲੋਂ ਵੱਧ ਮੀਂਹ ਪਿਆ।",
        ),
        follows: false,
        why: t(
          "Jalandhar is compared only with the other two districts, not with its own normal rainfall.",
          "जालंधर की तुलना केवल दूसरे दो ज़िलों से की गई है, उसकी अपनी सामान्य वर्षा से नहीं।",
          "ਜਲੰਧਰ ਦੀ ਤੁਲਨਾ ਸਿਰਫ਼ ਦੂਜੇ ਦੋ ਜ਼ਿਲ੍ਹਿਆਂ ਨਾਲ ਕੀਤੀ ਗਈ ਹੈ, ਉਸ ਦੇ ਆਪਣੇ ਆਮ ਮੀਂਹ ਨਾਲ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP004-TRAIN-PUNCTUALITY",
    cp: "SIF-CP004",
    difficulty: "MEDIUM",
    statement: t(
      "In October, the morning train from Chandigarh to Delhi reached on time on 25 days, while the evening train on the same route reached on time on 18 days.",
      "अक्टूबर में चंडीगढ़ से दिल्ली जाने वाली सुबह की रेलगाड़ी 25 दिन समय पर पहुँची, जबकि इसी मार्ग की शाम की रेलगाड़ी 18 दिन समय पर पहुँची।",
      "ਅਕਤੂਬਰ ਵਿੱਚ ਚੰਡੀਗੜ੍ਹ ਤੋਂ ਦਿੱਲੀ ਜਾਣ ਵਾਲੀ ਸਵੇਰ ਦੀ ਰੇਲਗੱਡੀ 25 ਦਿਨ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੀ, ਜਦਕਿ ਇਸੇ ਮਾਰਗ ਦੀ ਸ਼ਾਮ ਦੀ ਰੇਲਗੱਡੀ 18 ਦਿਨ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੀ।",
    ),
    inferences: [
      {
        text: t(
          "In October, the morning train reached on time on more days than the evening train.",
          "अक्टूबर में सुबह की रेलगाड़ी शाम की रेलगाड़ी से अधिक दिन समय पर पहुँची।",
          "ਅਕਤੂਬਰ ਵਿੱਚ ਸਵੇਰ ਦੀ ਰੇਲਗੱਡੀ ਸ਼ਾਮ ਦੀ ਰੇਲਗੱਡੀ ਨਾਲੋਂ ਵੱਧ ਦਿਨ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੀ।",
        ),
        follows: true,
        why: t(
          "25 days is more than 18 days.",
          "25 दिन, 18 दिन से अधिक हैं।",
          "25 ਦਿਨ, 18 ਦਿਨਾਂ ਨਾਲੋਂ ਵੱਧ ਹਨ।",
        ),
      },
      {
        text: t(
          "On some days in October, the evening train did not reach on time.",
          "अक्टूबर में शाम की रेलगाड़ी कुछ दिन समय पर नहीं पहुँची।",
          "ਅਕਤੂਬਰ ਵਿੱਚ ਸ਼ਾਮ ਦੀ ਰੇਲਗੱਡੀ ਕੁਝ ਦਿਨ ਸਮੇਂ ਸਿਰ ਨਹੀਂ ਪਹੁੰਚੀ।",
        ),
        follows: true,
        why: t(
          "October has 31 days, and the evening train was on time on only 18 of them, so on the other 13 it was not.",
          "अक्टूबर में 31 दिन होते हैं और शाम की रेलगाड़ी उनमें से केवल 18 दिन समय पर पहुँची, इसलिए बाकी 13 दिन वह समय पर नहीं थी।",
          "ਅਕਤੂਬਰ ਵਿੱਚ 31 ਦਿਨ ਹੁੰਦੇ ਹਨ ਅਤੇ ਸ਼ਾਮ ਦੀ ਰੇਲਗੱਡੀ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ 18 ਦਿਨ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੀ, ਇਸ ਲਈ ਬਾਕੀ 13 ਦਿਨ ਉਹ ਸਮੇਂ ਸਿਰ ਨਹੀਂ ਸੀ।",
        ),
      },
      {
        text: t(
          "The morning train carried more passengers than the evening train in October.",
          "अक्टूबर में सुबह की रेलगाड़ी में शाम की रेलगाड़ी से अधिक यात्रियों ने यात्रा की।",
          "ਅਕਤੂਬਰ ਵਿੱਚ ਸਵੇਰ ਦੀ ਰੇਲਗੱਡੀ ਵਿੱਚ ਸ਼ਾਮ ਦੀ ਰੇਲਗੱਡੀ ਨਾਲੋਂ ਵੱਧ ਮੁਸਾਫ਼ਰਾਂ ਨੇ ਸਫ਼ਰ ਕੀਤਾ।",
        ),
        follows: false,
        why: t(
          "The statement compares days on time, not the number of passengers.",
          "कथन समय पर पहुँचने के दिनों की तुलना करता है, यात्रियों की संख्या की नहीं।",
          "ਕਥਨ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚਣ ਦੇ ਦਿਨਾਂ ਦੀ ਤੁਲਨਾ ਕਰਦਾ ਹੈ, ਮੁਸਾਫ਼ਰਾਂ ਦੀ ਗਿਣਤੀ ਦੀ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The morning train covers the distance in less time than the evening train.",
          "सुबह की रेलगाड़ी यह दूरी शाम की रेलगाड़ी से कम समय में तय करती है।",
          "ਸਵੇਰ ਦੀ ਰੇਲਗੱਡੀ ਇਹ ਦੂਰੀ ਸ਼ਾਮ ਦੀ ਰੇਲਗੱਡੀ ਨਾਲੋਂ ਘੱਟ ਸਮੇਂ ਵਿੱਚ ਤੈਅ ਕਰਦੀ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Being on time means keeping to its own timetable; it says nothing about which train takes less time for the journey.",
          "समय पर पहुँचने का अर्थ है अपनी समय-सारणी के अनुसार चलना; इससे यह पता नहीं चलता कि कौन-सी रेलगाड़ी यात्रा में कम समय लेती है।",
          "ਸਮੇਂ ਸਿਰ ਪਹੁੰਚਣ ਦਾ ਅਰਥ ਹੈ ਆਪਣੀ ਸਮਾਂ-ਸਾਰਣੀ ਅਨੁਸਾਰ ਚੱਲਣਾ; ਇਸ ਤੋਂ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਕਿਹੜੀ ਰੇਲਗੱਡੀ ਸਫ਼ਰ ਵਿੱਚ ਘੱਟ ਸਮਾਂ ਲੈਂਦੀ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP004-SKILL-CENTRES",
    cp: "SIF-CP004",
    difficulty: "HARD",
    statement: t(
      "Under a skill training scheme, the centre at Nabha got certificates for 92 per cent of its 50 trainees, while the centre at Rajpura got certificates for 85 per cent of its 200 trainees.",
      "एक कौशल प्रशिक्षण योजना के तहत नाभा केंद्र के 50 प्रशिक्षुओं में से 92 प्रतिशत को प्रमाणपत्र मिले, जबकि राजपुरा केंद्र के 200 प्रशिक्षुओं में से 85 प्रतिशत को प्रमाणपत्र मिले।",
      "ਇੱਕ ਹੁਨਰ ਸਿਖਲਾਈ ਯੋਜਨਾ ਅਧੀਨ ਨਾਭਾ ਕੇਂਦਰ ਦੇ 50 ਸਿਖਿਆਰਥੀਆਂ ਵਿੱਚੋਂ 92 ਪ੍ਰਤੀਸ਼ਤ ਨੂੰ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਮਿਲੇ, ਜਦਕਿ ਰਾਜਪੁਰਾ ਕੇਂਦਰ ਦੇ 200 ਸਿਖਿਆਰਥੀਆਂ ਵਿੱਚੋਂ 85 ਪ੍ਰਤੀਸ਼ਤ ਨੂੰ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਮਿਲੇ।",
    ),
    inferences: [
      {
        text: t(
          "A larger share of trainees got certificates at Nabha than at Rajpura.",
          "राजपुरा की तुलना में नाभा में प्रशिक्षुओं के बड़े हिस्से को प्रमाणपत्र मिले।",
          "ਰਾਜਪੁਰਾ ਨਾਲੋਂ ਨਾਭਾ ਵਿੱਚ ਸਿਖਿਆਰਥੀਆਂ ਦੇ ਵੱਡੇ ਹਿੱਸੇ ਨੂੰ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਮਿਲੇ।",
        ),
        follows: true,
        why: t(
          "92 per cent at Nabha is a larger share than 85 per cent at Rajpura.",
          "नाभा का 92 प्रतिशत, राजपुरा के 85 प्रतिशत से बड़ा हिस्सा है।",
          "ਨਾਭਾ ਦਾ 92 ਪ੍ਰਤੀਸ਼ਤ, ਰਾਜਪੁਰਾ ਦੇ 85 ਪ੍ਰਤੀਸ਼ਤ ਨਾਲੋਂ ਵੱਡਾ ਹਿੱਸਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "More trainees got certificates at Rajpura than at Nabha.",
          "नाभा की तुलना में राजपुरा में अधिक प्रशिक्षुओं को प्रमाणपत्र मिले।",
          "ਨਾਭਾ ਨਾਲੋਂ ਰਾਜਪੁਰਾ ਵਿੱਚ ਵੱਧ ਸਿਖਿਆਰਥੀਆਂ ਨੂੰ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਮਿਲੇ।",
        ),
        follows: true,
        why: t(
          "85 per cent of 200 is 170, while 92 per cent of 50 is 46; Nabha had only 50 trainees in all.",
          "200 का 85 प्रतिशत 170 होता है, जबकि 50 का 92 प्रतिशत 46; नाभा में तो कुल 50 ही प्रशिक्षु थे।",
          "200 ਦਾ 85 ਪ੍ਰਤੀਸ਼ਤ 170 ਹੁੰਦਾ ਹੈ, ਜਦਕਿ 50 ਦਾ 92 ਪ੍ਰਤੀਸ਼ਤ 46; ਨਾਭਾ ਵਿੱਚ ਤਾਂ ਕੁੱਲ 50 ਹੀ ਸਿਖਿਆਰਥੀ ਸਨ।",
        ),
      },
      {
        text: t(
          "Fewer trainees went without a certificate at Rajpura than at Nabha.",
          "नाभा की तुलना में राजपुरा में कम प्रशिक्षु प्रमाणपत्र से वंचित रहे।",
          "ਨਾਭਾ ਨਾਲੋਂ ਰਾਜਪੁਰਾ ਵਿੱਚ ਘੱਟ ਸਿਖਿਆਰਥੀ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਤੋਂ ਵਾਂਝੇ ਰਹੇ।",
        ),
        follows: false,
        why: t(
          "At Rajpura 30 trainees (15 per cent of 200) got no certificate, but at Nabha only 4 (8 per cent of 50), so Rajpura had more, not fewer.",
          "राजपुरा में 30 प्रशिक्षुओं (200 का 15 प्रतिशत) को प्रमाणपत्र नहीं मिला, जबकि नाभा में केवल 4 (50 का 8 प्रतिशत) को; इसलिए राजपुरा में ऐसे प्रशिक्षु अधिक थे, कम नहीं।",
          "ਰਾਜਪੁਰਾ ਵਿੱਚ 30 ਸਿਖਿਆਰਥੀਆਂ (200 ਦਾ 15 ਪ੍ਰਤੀਸ਼ਤ) ਨੂੰ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਨਹੀਂ ਮਿਲਿਆ, ਜਦਕਿ ਨਾਭਾ ਵਿੱਚ ਸਿਰਫ਼ 4 (50 ਦਾ 8 ਪ੍ਰਤੀਸ਼ਤ) ਨੂੰ; ਇਸ ਲਈ ਰਾਜਪੁਰਾ ਵਿੱਚ ਅਜਿਹੇ ਸਿਖਿਆਰਥੀ ਵੱਧ ਸਨ, ਘੱਟ ਨਹੀਂ।",
        ),
      },
      {
        text: t(
          "The trainers at the Nabha centre are better than those at the Rajpura centre.",
          "नाभा केंद्र के प्रशिक्षक राजपुरा केंद्र के प्रशिक्षकों से बेहतर हैं।",
          "ਨਾਭਾ ਕੇਂਦਰ ਦੇ ਸਿਖਲਾਈ ਦੇਣ ਵਾਲੇ ਰਾਜਪੁਰਾ ਕੇਂਦਰ ਵਾਲਿਆਂ ਨਾਲੋਂ ਬਿਹਤਰ ਹਨ।",
        ),
        follows: false,
        why: t(
          "A higher share of certificates can have many reasons; the statement says nothing about the quality of the trainers.",
          "प्रमाणपत्रों का बड़ा हिस्सा कई कारणों से हो सकता है; कथन प्रशिक्षकों की योग्यता के बारे में कुछ नहीं कहता।",
          "ਪ੍ਰਮਾਣ-ਪੱਤਰਾਂ ਦਾ ਵੱਡਾ ਹਿੱਸਾ ਕਈ ਕਾਰਨਾਂ ਕਰਕੇ ਹੋ ਸਕਦਾ ਹੈ; ਕਥਨ ਸਿਖਲਾਈ ਦੇਣ ਵਾਲਿਆਂ ਦੀ ਯੋਗਤਾ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP004-POST-OFFICE-ACCOUNTS",
    cp: "SIF-CP004",
    difficulty: "HARD",
    statement: t(
      "This year, the number of savings accounts opened at the Sunam post office rose by 20 per cent over last year, and the number of recurring deposit accounts opened there rose by 10 per cent. Last year, three times as many savings accounts as recurring deposit accounts were opened there.",
      "इस वर्ष सुनाम डाकघर में खोले गए बचत खातों की संख्या पिछले वर्ष से 20 प्रतिशत बढ़ी, और वहाँ खोले गए आवर्ती जमा खातों की संख्या 10 प्रतिशत बढ़ी। पिछले वर्ष वहाँ आवर्ती जमा खातों से तीन गुना बचत खाते खोले गए थे।",
      "ਇਸ ਸਾਲ ਸੁਨਾਮ ਡਾਕਘਰ ਵਿੱਚ ਖੋਲ੍ਹੇ ਗਏ ਬੱਚਤ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ 20 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ, ਅਤੇ ਉੱਥੇ ਖੋਲ੍ਹੇ ਗਏ ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ 10 ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ। ਪਿਛਲੇ ਸਾਲ ਉੱਥੇ ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਖਾਤਿਆਂ ਨਾਲੋਂ ਤਿੰਨ ਗੁਣਾ ਬੱਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ ਗਏ ਸਨ।",
    ),
    inferences: [
      {
        text: t(
          "This year, more savings accounts than recurring deposit accounts were opened at the Sunam post office.",
          "इस वर्ष सुनाम डाकघर में आवर्ती जमा खातों से अधिक बचत खाते खोले गए।",
          "ਇਸ ਸਾਲ ਸੁਨਾਮ ਡਾਕਘਰ ਵਿੱਚ ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਖਾਤਿਆਂ ਨਾਲੋਂ ਵੱਧ ਬੱਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ ਗਏ।",
        ),
        follows: true,
        why: t(
          "Savings accounts were already three times as many last year and rose faster this year, so they are still more.",
          "पिछले वर्ष बचत खाते पहले ही तीन गुना थे और इस वर्ष वे अधिक तेज़ी से बढ़े, इसलिए वे अब भी अधिक हैं।",
          "ਪਿਛਲੇ ਸਾਲ ਬੱਚਤ ਖਾਤੇ ਪਹਿਲਾਂ ਹੀ ਤਿੰਨ ਗੁਣਾ ਸਨ ਅਤੇ ਇਸ ਸਾਲ ਉਹ ਹੋਰ ਤੇਜ਼ੀ ਨਾਲ ਵਧੇ, ਇਸ ਲਈ ਉਹ ਅਜੇ ਵੀ ਵੱਧ ਹਨ।",
        ),
      },
      {
        text: t(
          "The rise in the number of savings accounts opened was larger than the rise in the number of recurring deposit accounts opened.",
          "खोले गए बचत खातों की संख्या में हुई बढ़ोतरी, आवर्ती जमा खातों की संख्या में हुई बढ़ोतरी से अधिक थी।",
          "ਖੋਲ੍ਹੇ ਗਏ ਬੱਚਤ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਹੋਇਆ ਵਾਧਾ, ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਹੋਏ ਵਾਧੇ ਨਾਲੋਂ ਵੱਧ ਸੀ।",
        ),
        follows: true,
        why: t(
          "If last year had 100 recurring deposit and 300 savings accounts, this year's rise is 10 for recurring deposit but 60 for savings.",
          "यदि पिछले वर्ष 100 आवर्ती जमा और 300 बचत खाते मानें, तो इस वर्ष आवर्ती जमा में 10 की बढ़ोतरी हुई पर बचत में 60 की।",
          "ਜੇ ਪਿਛਲੇ ਸਾਲ 100 ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਅਤੇ 300 ਬੱਚਤ ਖਾਤੇ ਮੰਨੀਏ, ਤਾਂ ਇਸ ਸਾਲ ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਵਿੱਚ 10 ਦਾ ਵਾਧਾ ਹੋਇਆ ਪਰ ਬੱਚਤ ਵਿੱਚ 60 ਦਾ।",
        ),
      },
      {
        text: t(
          "This year, four times as many savings accounts as recurring deposit accounts were opened there.",
          "इस वर्ष वहाँ आवर्ती जमा खातों से चार गुना बचत खाते खोले गए।",
          "ਇਸ ਸਾਲ ਉੱਥੇ ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਖਾਤਿਆਂ ਨਾਲੋਂ ਚਾਰ ਗੁਣਾ ਬੱਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ ਗਏ।",
        ),
        follows: false,
        why: t(
          "Taking 100 and 300 for last year gives 110 and 360 this year, which is not even three and a half times, let alone four.",
          "पिछले वर्ष के लिए 100 और 300 मानें तो इस वर्ष 110 और 360 होते हैं, जो साढ़े तीन गुना भी नहीं है, चार गुना तो दूर।",
          "ਪਿਛਲੇ ਸਾਲ ਲਈ 100 ਅਤੇ 300 ਮੰਨੀਏ ਤਾਂ ਇਸ ਸਾਲ 110 ਅਤੇ 360 ਬਣਦੇ ਹਨ, ਜੋ ਸਾਢੇ ਤਿੰਨ ਗੁਣਾ ਵੀ ਨਹੀਂ, ਚਾਰ ਗੁਣਾ ਤਾਂ ਦੂਰ ਦੀ ਗੱਲ।",
        ),
      },
      {
        text: t(
          "More money was deposited in savings accounts than in recurring deposit accounts at the post office this year.",
          "इस वर्ष डाकघर में आवर्ती जमा खातों की तुलना में बचत खातों में अधिक धनराशि जमा हुई।",
          "ਇਸ ਸਾਲ ਡਾਕਘਰ ਵਿੱਚ ਆਵਰਤੀ ਜਮ੍ਹਾਂ ਖਾਤਿਆਂ ਨਾਲੋਂ ਬੱਚਤ ਖਾਤਿਆਂ ਵਿੱਚ ਵੱਧ ਰਕਮ ਜਮ੍ਹਾਂ ਹੋਈ।",
        ),
        follows: false,
        why: t(
          "The statement compares the number of accounts opened, not the amount of money deposited in them.",
          "कथन खोले गए खातों की संख्या की तुलना करता है, उनमें जमा हुई राशि की नहीं।",
          "ਕਥਨ ਖੋਲ੍ਹੇ ਗਏ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ ਦੀ ਤੁਲਨਾ ਕਰਦਾ ਹੈ, ਉਨ੍ਹਾਂ ਵਿੱਚ ਜਮ੍ਹਾਂ ਹੋਈ ਰਕਮ ਦੀ ਨਹੀਂ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* SIF-CP005 suggestive reason                                        */
  /* ------------------------------------------------------------------ */
  {
    id: "SIF2-CP005-FREE-MEDICINES",
    cp: "SIF-CP005",
    difficulty: "EASY",
    statement: t(
      "Since the government dispensary in Rampura Phul started giving free medicines, the number of patients visiting it every day has doubled.",
      "जब से रामपुरा फूल के सरकारी औषधालय में मुफ़्त दवाइयाँ मिलने लगी हैं, तब से वहाँ रोज़ आने वाले रोगियों की संख्या दोगुनी हो गई है।",
      "ਜਦੋਂ ਤੋਂ ਰਾਮਪੁਰਾ ਫੂਲ ਦੇ ਸਰਕਾਰੀ ਦਵਾਖ਼ਾਨੇ ਵਿੱਚ ਮੁਫ਼ਤ ਦਵਾਈਆਂ ਮਿਲਣ ਲੱਗੀਆਂ ਹਨ, ਉਦੋਂ ਤੋਂ ਉੱਥੇ ਰੋਜ਼ ਆਉਣ ਵਾਲੇ ਮਰੀਜ਼ਾਂ ਦੀ ਗਿਣਤੀ ਦੁੱਗਣੀ ਹੋ ਗਈ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "The free medicines may have drawn more patients to the dispensary.",
          "संभव है कि मुफ़्त दवाइयों के कारण औषधालय में अधिक रोगी आने लगे हों।",
          "ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਮੁਫ਼ਤ ਦਵਾਈਆਂ ਕਾਰਨ ਦਵਾਖ਼ਾਨੇ ਵਿੱਚ ਵੱਧ ਮਰੀਜ਼ ਆਉਣ ਲੱਗੇ ਹੋਣ।",
        ),
        follows: true,
        why: t(
          "The rise in patients came after free medicines began, so the statement clearly points to them as a likely reason; 'may have' does not claim more.",
          "रोगियों की संख्या मुफ़्त दवाइयाँ शुरू होने के बाद बढ़ी, इसलिए कथन उन्हें संभावित कारण के रूप में साफ़ दिखाता है; 'संभव है' इससे अधिक दावा नहीं करता।",
          "ਮਰੀਜ਼ਾਂ ਦੀ ਗਿਣਤੀ ਮੁਫ਼ਤ ਦਵਾਈਆਂ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਬਾਅਦ ਵਧੀ, ਇਸ ਲਈ ਕਥਨ ਉਨ੍ਹਾਂ ਨੂੰ ਸੰਭਾਵੀ ਕਾਰਨ ਵਜੋਂ ਸਾਫ਼ ਦਿਖਾਉਂਦਾ ਹੈ; 'ਹੋ ਸਕਦਾ ਹੈ' ਇਸ ਤੋਂ ਵੱਧ ਦਾਅਵਾ ਨਹੀਂ ਕਰਦਾ।",
        ),
      },
      {
        text: t(
          "The dispensary now gets twice as many patients a day as it did before free medicines began.",
          "मुफ़्त दवाइयाँ शुरू होने से पहले की तुलना में अब औषधालय में रोज़ दोगुने रोगी आते हैं।",
          "ਮੁਫ਼ਤ ਦਵਾਈਆਂ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਮੁਕਾਬਲੇ ਹੁਣ ਦਵਾਖ਼ਾਨੇ ਵਿੱਚ ਰੋਜ਼ ਦੁੱਗਣੇ ਮਰੀਜ਼ ਆਉਂਦੇ ਹਨ।",
        ),
        follows: true,
        why: t(
          "'Has doubled' means the daily number is now twice what it was before.",
          "'दोगुनी हो गई है' का अर्थ है कि रोज़ की संख्या अब पहले से दो गुना है।",
          "'ਦੁੱਗਣੀ ਹੋ ਗਈ ਹੈ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਰੋਜ਼ ਦੀ ਗਿਣਤੀ ਹੁਣ ਪਹਿਲਾਂ ਨਾਲੋਂ ਦੋ ਗੁਣਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Free medicines are the only reason why more patients now visit the dispensary.",
          "औषधालय में अब अधिक रोगियों के आने का एकमात्र कारण मुफ़्त दवाइयाँ हैं।",
          "ਦਵਾਖ਼ਾਨੇ ਵਿੱਚ ਹੁਣ ਵੱਧ ਮਰੀਜ਼ਾਂ ਦੇ ਆਉਣ ਦਾ ਇੱਕੋ-ਇੱਕ ਕਾਰਨ ਮੁਫ਼ਤ ਦਵਾਈਆਂ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The statement suggests a link but cannot rule out other reasons, such as a new doctor or more illness; 'only reason' claims too much.",
          "कथन एक संबंध की ओर इशारा करता है, पर दूसरे कारणों, जैसे नया चिकित्सक या बीमारी बढ़ना, को नकारता नहीं; 'एकमात्र कारण' बहुत बड़ा दावा है।",
          "ਕਥਨ ਇੱਕ ਸੰਬੰਧ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ, ਪਰ ਹੋਰ ਕਾਰਨਾਂ, ਜਿਵੇਂ ਨਵਾਂ ਡਾਕਟਰ ਜਾਂ ਬਿਮਾਰੀ ਵਧਣਾ, ਨੂੰ ਨਕਾਰਦਾ ਨਹੀਂ; 'ਇੱਕੋ-ਇੱਕ ਕਾਰਨ' ਬਹੁਤ ਵੱਡਾ ਦਾਅਵਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Patients in Rampura Phul have stopped going to private clinics.",
          "रामपुरा फूल के रोगियों ने निजी दवाखानों में जाना बंद कर दिया है।",
          "ਰਾਮਪੁਰਾ ਫੂਲ ਦੇ ਮਰੀਜ਼ਾਂ ਨੇ ਨਿੱਜੀ ਦਵਾਖ਼ਾਨਿਆਂ ਵਿੱਚ ਜਾਣਾ ਬੰਦ ਕਰ ਦਿੱਤਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "The statement is only about the government dispensary; nothing is said about private clinics.",
          "कथन केवल सरकारी औषधालय के बारे में है; निजी दवाखानों के बारे में कुछ नहीं कहा गया।",
          "ਕਥਨ ਸਿਰਫ਼ ਸਰਕਾਰੀ ਦਵਾਖ਼ਾਨੇ ਬਾਰੇ ਹੈ; ਨਿੱਜੀ ਦਵਾਖ਼ਾਨਿਆਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP005-TOMATO-PRICES",
    cp: "SIF-CP005",
    difficulty: "EASY",
    statement: t(
      "Tomato prices in the wholesale vegetable market of Sirsa doubled within a week after heavy rain damaged tomato crops in nearby villages.",
      "आसपास के गाँवों में भारी बारिश से टमाटर की फसल खराब होने के एक सप्ताह के भीतर सिरसा की थोक सब्ज़ी मंडी में टमाटर के दाम दोगुने हो गए।",
      "ਨੇੜਲੇ ਪਿੰਡਾਂ ਵਿੱਚ ਭਾਰੀ ਮੀਂਹ ਨਾਲ ਟਮਾਟਰ ਦੀ ਫ਼ਸਲ ਖ਼ਰਾਬ ਹੋਣ ਤੋਂ ਇੱਕ ਹਫ਼ਤੇ ਦੇ ਅੰਦਰ ਸਿਰਸਾ ਦੀ ਥੋਕ ਸਬਜ਼ੀ ਮੰਡੀ ਵਿੱਚ ਟਮਾਟਰ ਦੇ ਭਾਅ ਦੁੱਗਣੇ ਹੋ ਗਏ।",
    ),
    inferences: [
      {
        text: t(
          "Damage to tomato crops in nearby villages may have pushed up tomato prices in Sirsa.",
          "संभव है कि आसपास के गाँवों में टमाटर की फसल खराब होने से सिरसा में टमाटर के दाम बढ़े हों।",
          "ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਨੇੜਲੇ ਪਿੰਡਾਂ ਵਿੱਚ ਟਮਾਟਰ ਦੀ ਫ਼ਸਲ ਖ਼ਰਾਬ ਹੋਣ ਨਾਲ ਸਿਰਸਾ ਵਿੱਚ ਟਮਾਟਰ ਦੇ ਭਾਅ ਵਧੇ ਹੋਣ।",
        ),
        follows: true,
        why: t(
          "Prices doubled soon after the nearby tomato crop was damaged, so the statement clearly points to this as a likely reason.",
          "आसपास की टमाटर की फसल खराब होने के तुरंत बाद दाम दोगुने हुए, इसलिए कथन इसे संभावित कारण के रूप में साफ़ दिखाता है।",
          "ਨੇੜਲੀ ਟਮਾਟਰ ਦੀ ਫ਼ਸਲ ਖ਼ਰਾਬ ਹੋਣ ਤੋਂ ਛੇਤੀ ਬਾਅਦ ਭਾਅ ਦੁੱਗਣੇ ਹੋਏ, ਇਸ ਲਈ ਕਥਨ ਇਸ ਨੂੰ ਸੰਭਾਵੀ ਕਾਰਨ ਵਜੋਂ ਸਾਫ਼ ਦਿਖਾਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Within a week of the heavy rain, tomato prices in this market rose to twice their earlier level.",
          "भारी बारिश के एक सप्ताह के भीतर इस मंडी में टमाटर के दाम पहले के दो गुने हो गए।",
          "ਭਾਰੀ ਮੀਂਹ ਤੋਂ ਇੱਕ ਹਫ਼ਤੇ ਦੇ ਅੰਦਰ ਇਸ ਮੰਡੀ ਵਿੱਚ ਟਮਾਟਰ ਦੇ ਭਾਅ ਪਹਿਲਾਂ ਨਾਲੋਂ ਦੋ ਗੁਣਾ ਹੋ ਗਏ।",
        ),
        follows: true,
        why: t(
          "'Doubled within a week' after the rain means the price became two times what it was before.",
          "बारिश के बाद 'एक सप्ताह के भीतर दोगुने' का अर्थ है कि दाम पहले से दो गुना हो गए।",
          "ਮੀਂਹ ਤੋਂ ਬਾਅਦ 'ਇੱਕ ਹਫ਼ਤੇ ਦੇ ਅੰਦਰ ਦੁੱਗਣੇ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਭਾਅ ਪਹਿਲਾਂ ਨਾਲੋਂ ਦੋ ਗੁਣਾ ਹੋ ਗਏ।",
        ),
      },
      {
        text: t(
          "Traders in Sirsa raised tomato prices only to make extra profit.",
          "सिरसा के व्यापारियों ने केवल अधिक मुनाफ़ा कमाने के लिए टमाटर के दाम बढ़ाए।",
          "ਸਿਰਸਾ ਦੇ ਵਪਾਰੀਆਂ ਨੇ ਸਿਰਫ਼ ਵੱਧ ਮੁਨਾਫ਼ਾ ਕਮਾਉਣ ਲਈ ਟਮਾਟਰ ਦੇ ਭਾਅ ਵਧਾਏ।",
        ),
        follows: false,
        why: t(
          "The statement points to crop damage, not to traders' greed, and nothing in it supports 'only to make extra profit'.",
          "कथन फसल खराब होने की ओर इशारा करता है, व्यापारियों के लालच की ओर नहीं; 'केवल मुनाफ़े के लिए' का कथन में कोई आधार नहीं है।",
          "ਕਥਨ ਫ਼ਸਲ ਖ਼ਰਾਬ ਹੋਣ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ, ਵਪਾਰੀਆਂ ਦੇ ਲਾਲਚ ਵੱਲ ਨਹੀਂ; 'ਸਿਰਫ਼ ਮੁਨਾਫ਼ੇ ਲਈ' ਦਾ ਕਥਨ ਵਿੱਚ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "Tomato prices in Sirsa will come down within the next week.",
          "अगले एक सप्ताह में सिरसा में टमाटर के दाम कम हो जाएँगे।",
          "ਅਗਲੇ ਇੱਕ ਹਫ਼ਤੇ ਵਿੱਚ ਸਿਰਸਾ ਵਿੱਚ ਟਮਾਟਰ ਦੇ ਭਾਅ ਘਟ ਜਾਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The statement describes what has already happened; it gives no basis for saying when prices will fall.",
          "कथन केवल वह बताता है जो हो चुका है; दाम कब घटेंगे, इसका कोई आधार नहीं देता।",
          "ਕਥਨ ਸਿਰਫ਼ ਉਹ ਦੱਸਦਾ ਹੈ ਜੋ ਹੋ ਚੁੱਕਾ ਹੈ; ਭਾਅ ਕਦੋਂ ਘਟਣਗੇ, ਇਸ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਦਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP005-HOT-MEALS",
    cp: "SIF-CP005",
    difficulty: "MEDIUM",
    statement: t(
      "After hot cooked meals were introduced in the primary schools of Mansa block, attendance in these schools rose sharply, while in the neighbouring block, where no such meals were served, attendance stayed the same.",
      "मानसा विकास खंड के प्राथमिक विद्यालयों में गरम पका हुआ भोजन शुरू होने के बाद इन विद्यालयों में उपस्थिति तेज़ी से बढ़ी, जबकि पड़ोसी खंड में, जहाँ ऐसा भोजन नहीं दिया गया, उपस्थिति पहले जितनी ही रही।",
      "ਮਾਨਸਾ ਬਲਾਕ ਦੇ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਗਰਮ ਪੱਕਿਆ ਹੋਇਆ ਭੋਜਨ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਬਾਅਦ ਇਨ੍ਹਾਂ ਸਕੂਲਾਂ ਵਿੱਚ ਹਾਜ਼ਰੀ ਤੇਜ਼ੀ ਨਾਲ ਵਧੀ, ਜਦਕਿ ਗੁਆਂਢੀ ਬਲਾਕ ਵਿੱਚ, ਜਿੱਥੇ ਅਜਿਹਾ ਭੋਜਨ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ, ਹਾਜ਼ਰੀ ਪਹਿਲਾਂ ਜਿੰਨੀ ਹੀ ਰਹੀ।",
    ),
    inferences: [
      {
        text: t(
          "The hot cooked meals are likely to have contributed to the rise in attendance in Mansa block.",
          "मानसा खंड में उपस्थिति बढ़ने में गरम पके भोजन का योगदान होने की संभावना है।",
          "ਮਾਨਸਾ ਬਲਾਕ ਵਿੱਚ ਹਾਜ਼ਰੀ ਵਧਣ ਵਿੱਚ ਗਰਮ ਪੱਕੇ ਭੋਜਨ ਦਾ ਯੋਗਦਾਨ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Attendance rose where meals began and stayed the same nearby where they did not, which clearly points to the meals as a likely factor.",
          "जहाँ भोजन शुरू हुआ वहाँ उपस्थिति बढ़ी और पास में जहाँ नहीं हुआ वहाँ वैसी ही रही; यह भोजन को एक संभावित कारण के रूप में साफ़ दिखाता है।",
          "ਜਿੱਥੇ ਭੋਜਨ ਸ਼ੁਰੂ ਹੋਇਆ ਉੱਥੇ ਹਾਜ਼ਰੀ ਵਧੀ ਅਤੇ ਨੇੜੇ ਜਿੱਥੇ ਨਹੀਂ ਹੋਇਆ ਉੱਥੇ ਉਹੋ ਜਿਹੀ ਰਹੀ; ਇਹ ਭੋਜਨ ਨੂੰ ਇੱਕ ਸੰਭਾਵੀ ਕਾਰਨ ਵਜੋਂ ਸਾਫ਼ ਦਿਖਾਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Attendance in the primary schools of the neighbouring block did not rise during this time.",
          "इस दौरान पड़ोसी खंड के प्राथमिक विद्यालयों में उपस्थिति नहीं बढ़ी।",
          "ਇਸ ਦੌਰਾਨ ਗੁਆਂਢੀ ਬਲਾਕ ਦੇ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲਾਂ ਵਿੱਚ ਹਾਜ਼ਰੀ ਨਹੀਂ ਵਧੀ।",
        ),
        follows: true,
        why: t(
          "The statement says attendance in the neighbouring block 'stayed the same'.",
          "कथन में कहा गया है कि पड़ोसी खंड में उपस्थिति 'पहले जितनी ही रही'।",
          "ਕਥਨ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ ਗੁਆਂਢੀ ਬਲਾਕ ਵਿੱਚ ਹਾਜ਼ਰੀ 'ਪਹਿਲਾਂ ਜਿੰਨੀ ਹੀ ਰਹੀ'।",
        ),
      },
      {
        text: t(
          "Attendance in Mansa block rose only because of the hot cooked meals.",
          "मानसा खंड में उपस्थिति केवल गरम पके भोजन के कारण बढ़ी।",
          "ਮਾਨਸਾ ਬਲਾਕ ਵਿੱਚ ਹਾਜ਼ਰੀ ਸਿਰਫ਼ ਗਰਮ ਪੱਕੇ ਭੋਜਨ ਕਾਰਨ ਵਧੀ।",
        ),
        follows: false,
        why: t(
          "The comparison suggests the meals helped, but other changes in Mansa block cannot be ruled out, so 'only because' is too strong.",
          "तुलना से लगता है कि भोजन से मदद मिली, पर मानसा खंड में हुए दूसरे बदलावों को नकारा नहीं जा सकता, इसलिए 'केवल इसी कारण' बहुत बड़ा दावा है।",
          "ਤੁਲਨਾ ਤੋਂ ਲੱਗਦਾ ਹੈ ਕਿ ਭੋਜਨ ਨਾਲ ਮਦਦ ਮਿਲੀ, ਪਰ ਮਾਨਸਾ ਬਲਾਕ ਵਿੱਚ ਹੋਈਆਂ ਹੋਰ ਤਬਦੀਲੀਆਂ ਨੂੰ ਨਕਾਰਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ, ਇਸ ਲਈ 'ਸਿਰਫ਼ ਇਸੇ ਕਾਰਨ' ਬਹੁਤ ਵੱਡਾ ਦਾਅਵਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Children in the neighbouring block are not interested in studies.",
          "पड़ोसी खंड के बच्चों की पढ़ाई में रुचि नहीं है।",
          "ਗੁਆਂਢੀ ਬਲਾਕ ਦੇ ਬੱਚਿਆਂ ਦੀ ਪੜ੍ਹਾਈ ਵਿੱਚ ਦਿਲਚਸਪੀ ਨਹੀਂ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Attendance there simply did not change; the statement says nothing about the children's interest in studies.",
          "वहाँ उपस्थिति में केवल कोई बदलाव नहीं हुआ; कथन बच्चों की पढ़ाई में रुचि के बारे में कुछ नहीं कहता।",
          "ਉੱਥੇ ਹਾਜ਼ਰੀ ਵਿੱਚ ਬੱਸ ਕੋਈ ਤਬਦੀਲੀ ਨਹੀਂ ਹੋਈ; ਕਥਨ ਬੱਚਿਆਂ ਦੀ ਪੜ੍ਹਾਈ ਵਿੱਚ ਦਿਲਚਸਪੀ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਹਿੰਦਾ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP005-SPEED-CAMERAS",
    cp: "SIF-CP005",
    difficulty: "MEDIUM",
    statement: t(
      "In the six months after speed cameras were installed on the highway stretch near Ludhiana, road accidents on that stretch fell by nearly half, even though traffic on it increased.",
      "लुधियाना के पास राजमार्ग के एक हिस्से पर गति मापने वाले कैमरे लगने के बाद के छह महीनों में उस हिस्से पर सड़क दुर्घटनाएँ लगभग आधी रह गईं, जबकि वहाँ यातायात बढ़ गया।",
      "ਲੁਧਿਆਣਾ ਨੇੜੇ ਸ਼ਾਹਰਾਹ ਦੇ ਇੱਕ ਹਿੱਸੇ ਉੱਤੇ ਰਫ਼ਤਾਰ ਮਾਪਣ ਵਾਲੇ ਕੈਮਰੇ ਲੱਗਣ ਤੋਂ ਬਾਅਦ ਦੇ ਛੇ ਮਹੀਨਿਆਂ ਵਿੱਚ ਉਸ ਹਿੱਸੇ ਉੱਤੇ ਸੜਕ ਹਾਦਸੇ ਲਗਭਗ ਅੱਧੇ ਰਹਿ ਗਏ, ਭਾਵੇਂ ਉੱਥੇ ਆਵਾਜਾਈ ਵਧ ਗਈ।",
    ),
    inferences: [
      {
        text: t(
          "The speed cameras may have helped to reduce accidents on this stretch.",
          "संभव है कि गति मापने वाले कैमरों से इस हिस्से पर दुर्घटनाएँ कम करने में मदद मिली हो।",
          "ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਰਫ਼ਤਾਰ ਮਾਪਣ ਵਾਲੇ ਕੈਮਰਿਆਂ ਨਾਲ ਇਸ ਹਿੱਸੇ ਉੱਤੇ ਹਾਦਸੇ ਘਟਾਉਣ ਵਿੱਚ ਮਦਦ ਮਿਲੀ ਹੋਵੇ।",
        ),
        follows: true,
        why: t(
          "Accidents fell sharply soon after the cameras came, even with more traffic, so the statement clearly points to them as a likely factor.",
          "कैमरे लगने के कुछ ही समय बाद, यातायात बढ़ने पर भी, दुर्घटनाएँ बहुत घटीं; इसलिए कथन उन्हें एक संभावित कारण के रूप में साफ़ दिखाता है।",
          "ਕੈਮਰੇ ਲੱਗਣ ਤੋਂ ਛੇਤੀ ਬਾਅਦ, ਆਵਾਜਾਈ ਵਧਣ ਦੇ ਬਾਵਜੂਦ, ਹਾਦਸੇ ਬਹੁਤ ਘਟੇ; ਇਸ ਲਈ ਕਥਨ ਉਨ੍ਹਾਂ ਨੂੰ ਇੱਕ ਸੰਭਾਵੀ ਕਾਰਨ ਵਜੋਂ ਸਾਫ਼ ਦਿਖਾਉਂਦਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "This stretch had fewer accidents in these six months although more vehicles used it.",
          "इन छह महीनों में इस हिस्से पर अधिक वाहन चलने के बावजूद दुर्घटनाएँ कम हुईं।",
          "ਇਨ੍ਹਾਂ ਛੇ ਮਹੀਨਿਆਂ ਵਿੱਚ ਇਸ ਹਿੱਸੇ ਉੱਤੇ ਵੱਧ ਵਾਹਨ ਚੱਲਣ ਦੇ ਬਾਵਜੂਦ ਹਾਦਸੇ ਘੱਟ ਹੋਏ।",
        ),
        follows: true,
        why: t(
          "The statement says accidents 'fell by nearly half' while traffic 'increased'; this is the same fact in other words.",
          "कथन में कहा गया है कि दुर्घटनाएँ 'लगभग आधी रह गईं' और यातायात 'बढ़ गया'; यही बात दूसरे शब्दों में है।",
          "ਕਥਨ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ ਹਾਦਸੇ 'ਲਗਭਗ ਅੱਧੇ ਰਹਿ ਗਏ' ਅਤੇ ਆਵਾਜਾਈ 'ਵਧ ਗਈ'; ਇਹੀ ਗੱਲ ਹੋਰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਹੈ।",
        ),
      },
      {
        text: t(
          "Speed cameras will cut road accidents by half on every road where they are installed.",
          "जिस भी सड़क पर गति मापने वाले कैमरे लगेंगे, वहाँ दुर्घटनाएँ आधी रह जाएँगी।",
          "ਜਿਸ ਵੀ ਸੜਕ ਉੱਤੇ ਰਫ਼ਤਾਰ ਮਾਪਣ ਵਾਲੇ ਕੈਮਰੇ ਲੱਗਣਗੇ, ਉੱਥੇ ਹਾਦਸੇ ਅੱਧੇ ਰਹਿ ਜਾਣਗੇ।",
        ),
        follows: false,
        why: t(
          "The result is from one stretch over six months; it cannot be stretched into a sure rule for every road.",
          "यह नतीजा एक ही हिस्से और छह महीनों का है; इसे हर सड़क के लिए पक्का नियम नहीं बनाया जा सकता।",
          "ਇਹ ਨਤੀਜਾ ਇੱਕੋ ਹਿੱਸੇ ਅਤੇ ਛੇ ਮਹੀਨਿਆਂ ਦਾ ਹੈ; ਇਸ ਨੂੰ ਹਰ ਸੜਕ ਲਈ ਪੱਕਾ ਨਿਯਮ ਨਹੀਂ ਬਣਾਇਆ ਜਾ ਸਕਦਾ।",
        ),
      },
      {
        text: t(
          "Accidents fell because the road was widened during these six months.",
          "इन छह महीनों में सड़क चौड़ी किए जाने के कारण दुर्घटनाएँ कम हुईं।",
          "ਇਨ੍ਹਾਂ ਛੇ ਮਹੀਨਿਆਂ ਵਿੱਚ ਸੜਕ ਚੌੜੀ ਕੀਤੇ ਜਾਣ ਕਾਰਨ ਹਾਦਸੇ ਘਟੇ।",
        ),
        follows: false,
        why: t(
          "Road widening is not mentioned at all; the only change the statement points to is the speed cameras.",
          "सड़क चौड़ी करने की कोई बात कथन में नहीं है; कथन जिस बदलाव की ओर इशारा करता है, वह केवल कैमरे हैं।",
          "ਸੜਕ ਚੌੜੀ ਕਰਨ ਦੀ ਕੋਈ ਗੱਲ ਕਥਨ ਵਿੱਚ ਨਹੀਂ ਹੈ; ਕਥਨ ਜਿਸ ਤਬਦੀਲੀ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ, ਉਹ ਸਿਰਫ਼ ਕੈਮਰੇ ਹਨ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP005-WETLAND-BIRDS",
    cp: "SIF-CP005",
    difficulty: "HARD",
    statement: t(
      "The number of migratory birds seen at the wetland near Ropar this winter was the lowest in ten years. During the same season, water hyacinth spread over a large part of the wetland, and fishing near it increased.",
      "रोपड़ के पास की आर्द्रभूमि पर इस सर्दी में दिखे प्रवासी पक्षियों की संख्या दस वर्षों में सबसे कम रही। इसी मौसम में आर्द्रभूमि के बड़े हिस्से पर जलकुंभी फैल गई और उसके आसपास मछली पकड़ना बढ़ गया।",
      "ਰੋਪੜ ਨੇੜਲੇ ਛੰਭ ਵਿੱਚ ਇਸ ਸਰਦੀ ਦਿਸੇ ਪਰਵਾਸੀ ਪੰਛੀਆਂ ਦੀ ਗਿਣਤੀ ਦਸ ਸਾਲਾਂ ਵਿੱਚ ਸਭ ਤੋਂ ਘੱਟ ਰਹੀ। ਇਸੇ ਮੌਸਮ ਵਿੱਚ ਛੰਭ ਦੇ ਵੱਡੇ ਹਿੱਸੇ ਉੱਤੇ ਜਲਕੁੰਭੀ ਫੈਲ ਗਈ ਅਤੇ ਉਸ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਮੱਛੀਆਂ ਫੜਨਾ ਵਧ ਗਿਆ।",
    ),
    inferences: [
      {
        text: t(
          "The spread of water hyacinth may be one of the reasons why fewer migratory birds were seen this winter.",
          "संभव है कि इस सर्दी में कम प्रवासी पक्षी दिखने का एक कारण जलकुंभी का फैलना हो।",
          "ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਇਸ ਸਰਦੀ ਘੱਟ ਪਰਵਾਸੀ ਪੰਛੀ ਦਿਸਣ ਦਾ ਇੱਕ ਕਾਰਨ ਜਲਕੁੰਭੀ ਦਾ ਫੈਲਣਾ ਹੋਵੇ।",
        ),
        follows: true,
        why: t(
          "The statement places the spread of water hyacinth in the same season as the fall in birds, so it points to it as a possible factor; 'may be one of the reasons' claims no more.",
          "कथन जलकुंभी के फैलने और पक्षियों की कमी को एक ही मौसम में रखता है, इसलिए उसे एक संभावित कारण के रूप में दिखाता है; 'एक कारण हो सकता है' इससे अधिक दावा नहीं करता।",
          "ਕਥਨ ਜਲਕੁੰਭੀ ਦੇ ਫੈਲਣ ਅਤੇ ਪੰਛੀਆਂ ਦੀ ਘਾਟ ਨੂੰ ਇੱਕੋ ਮੌਸਮ ਵਿੱਚ ਰੱਖਦਾ ਹੈ, ਇਸ ਲਈ ਉਸ ਨੂੰ ਇੱਕ ਸੰਭਾਵੀ ਕਾਰਨ ਵਜੋਂ ਦਿਖਾਉਂਦਾ ਹੈ; 'ਇੱਕ ਕਾਰਨ ਹੋ ਸਕਦਾ ਹੈ' ਇਸ ਤੋਂ ਵੱਧ ਦਾਅਵਾ ਨਹੀਂ ਕਰਦਾ।",
        ),
      },
      {
        text: t(
          "Fewer migratory birds were seen at this wetland this winter than in any of the previous nine winters.",
          "इस सर्दी में इस आर्द्रभूमि पर पिछली नौ सर्दियों में से किसी भी सर्दी की तुलना में कम प्रवासी पक्षी दिखे।",
          "ਇਸ ਸਰਦੀ ਇਸ ਛੰਭ ਵਿੱਚ ਪਿਛਲੀਆਂ ਨੌਂ ਸਰਦੀਆਂ ਵਿੱਚੋਂ ਕਿਸੇ ਵੀ ਸਰਦੀ ਨਾਲੋਂ ਘੱਟ ਪਰਵਾਸੀ ਪੰਛੀ ਦਿਸੇ।",
        ),
        follows: true,
        why: t(
          "'The lowest in ten years' means this winter's count was below that of each of the other nine winters.",
          "'दस वर्षों में सबसे कम' का अर्थ है कि इस सर्दी की संख्या बाकी नौ सर्दियों में से हर एक से कम रही।",
          "'ਦਸ ਸਾਲਾਂ ਵਿੱਚ ਸਭ ਤੋਂ ਘੱਟ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਇਸ ਸਰਦੀ ਦੀ ਗਿਣਤੀ ਬਾਕੀ ਨੌਂ ਸਰਦੀਆਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਨਾਲੋਂ ਘੱਟ ਰਹੀ।",
        ),
      },
      {
        text: t(
          "Increased fishing is the main reason for the fall in the number of migratory birds.",
          "प्रवासी पक्षियों की संख्या घटने का मुख्य कारण मछली पकड़ने में हुई बढ़ोतरी है।",
          "ਪਰਵਾਸੀ ਪੰਛੀਆਂ ਦੀ ਗਿਣਤੀ ਘਟਣ ਦਾ ਮੁੱਖ ਕਾਰਨ ਮੱਛੀਆਂ ਫੜਨ ਵਿੱਚ ਹੋਇਆ ਵਾਧਾ ਹੈ।",
        ),
        follows: false,
        why: t(
          "Two changes are reported side by side, and nothing tells us which one mattered more; calling fishing the main reason goes beyond the statement.",
          "कथन में दो बदलाव साथ-साथ बताए गए हैं और यह नहीं बताया गया कि किसका असर अधिक है; मछली पकड़ने को मुख्य कारण कहना कथन से आगे जाना है।",
          "ਕਥਨ ਵਿੱਚ ਦੋ ਤਬਦੀਲੀਆਂ ਨਾਲ-ਨਾਲ ਦੱਸੀਆਂ ਗਈਆਂ ਹਨ ਅਤੇ ਇਹ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ ਕਿ ਕਿਸ ਦਾ ਅਸਰ ਵੱਧ ਹੈ; ਮੱਛੀਆਂ ਫੜਨ ਨੂੰ ਮੁੱਖ ਕਾਰਨ ਕਹਿਣਾ ਕਥਨ ਤੋਂ ਅੱਗੇ ਜਾਣਾ ਹੈ।",
        ),
      },
      {
        text: t(
          "Fewer migratory birds came to wetlands all over north India this winter.",
          "इस सर्दी में पूरे उत्तर भारत की आर्द्रभूमियों पर कम प्रवासी पक्षी आए।",
          "ਇਸ ਸਰਦੀ ਪੂਰੇ ਉੱਤਰੀ ਭਾਰਤ ਦੇ ਛੰਭਾਂ ਵਿੱਚ ਘੱਟ ਪਰਵਾਸੀ ਪੰਛੀ ਆਏ।",
        ),
        follows: false,
        why: t(
          "The count is for one wetland near Ropar; it tells us nothing about wetlands elsewhere.",
          "गिनती केवल रोपड़ के पास की एक आर्द्रभूमि की है; इससे दूसरी जगहों के बारे में कुछ पता नहीं चलता।",
          "ਗਿਣਤੀ ਸਿਰਫ਼ ਰੋਪੜ ਨੇੜਲੇ ਇੱਕ ਛੰਭ ਦੀ ਹੈ; ਇਸ ਤੋਂ ਹੋਰ ਥਾਵਾਂ ਬਾਰੇ ਕੁਝ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ।",
        ),
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* SIF-CP006 purpose                                                  */
  /* ------------------------------------------------------------------ */
  {
    id: "SIF2-CP006-STATION-RAMP",
    cp: "SIF-CP006",
    difficulty: "EASY",
    statement: t(
      "Railway officials at Kotkapura have built a ramp to platform 1 after passengers using wheelchairs found it hard to reach the platform.",
      "पहियेदार कुर्सी इस्तेमाल करने वाले यात्रियों को प्लेटफ़ॉर्म तक पहुँचने में कठिनाई होने के बाद कोटकपूरा के रेल अधिकारियों ने प्लेटफ़ॉर्म 1 तक ढलवाँ रास्ता बनाया है।",
      "ਪਹੀਆ-ਕੁਰਸੀ ਵਰਤਣ ਵਾਲੇ ਮੁਸਾਫ਼ਰਾਂ ਨੂੰ ਪਲੇਟਫ਼ਾਰਮ ਤੱਕ ਪਹੁੰਚਣ ਵਿੱਚ ਔਖ ਹੋਣ ਤੋਂ ਬਾਅਦ ਕੋਟਕਪੂਰਾ ਦੇ ਰੇਲ ਅਧਿਕਾਰੀਆਂ ਨੇ ਪਲੇਟਫ਼ਾਰਮ 1 ਤੱਕ ਢਲਾਣਦਾਰ ਰਸਤਾ ਬਣਾਇਆ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "The ramp is meant to help passengers using wheelchairs reach platform 1.",
          "ढलवाँ रास्ते का उद्देश्य पहियेदार कुर्सी वाले यात्रियों को प्लेटफ़ॉर्म 1 तक पहुँचने में मदद करना है।",
          "ਢਲਾਣਦਾਰ ਰਸਤੇ ਦਾ ਮਕਸਦ ਪਹੀਆ-ਕੁਰਸੀ ਵਾਲੇ ਮੁਸਾਫ਼ਰਾਂ ਨੂੰ ਪਲੇਟਫ਼ਾਰਮ 1 ਤੱਕ ਪਹੁੰਚਣ ਵਿੱਚ ਮਦਦ ਕਰਨਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The ramp was built after these passengers had trouble reaching the platform, so this need is clearly its purpose.",
          "ढलवाँ रास्ता इन यात्रियों को प्लेटफ़ॉर्म तक पहुँचने में हुई कठिनाई के बाद बना, इसलिए यही ज़रूरत साफ़ तौर पर इसका उद्देश्य है।",
          "ਢਲਾਣਦਾਰ ਰਸਤਾ ਇਨ੍ਹਾਂ ਮੁਸਾਫ਼ਰਾਂ ਨੂੰ ਪਲੇਟਫ਼ਾਰਮ ਤੱਕ ਪਹੁੰਚਣ ਵਿੱਚ ਹੋਈ ਔਖ ਤੋਂ ਬਾਅਦ ਬਣਿਆ, ਇਸ ਲਈ ਇਹੀ ਲੋੜ ਸਾਫ਼ ਤੌਰ ਤੇ ਇਸ ਦਾ ਮਕਸਦ ਹੈ।",
        ),
      },
      {
        text: t(
          "Before the ramp was built, passengers using wheelchairs had difficulty reaching platform 1.",
          "ढलवाँ रास्ता बनने से पहले पहियेदार कुर्सी वाले यात्रियों को प्लेटफ़ॉर्म 1 तक पहुँचने में कठिनाई होती थी।",
          "ਢਲਾਣਦਾਰ ਰਸਤਾ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਪਹੀਆ-ਕੁਰਸੀ ਵਾਲੇ ਮੁਸਾਫ਼ਰਾਂ ਨੂੰ ਪਲੇਟਫ਼ਾਰਮ 1 ਤੱਕ ਪਹੁੰਚਣ ਵਿੱਚ ਔਖ ਹੁੰਦੀ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The statement says these passengers 'found it hard to reach the platform' before the ramp was built.",
          "कथन में कहा गया है कि ढलवाँ रास्ता बनने से पहले इन यात्रियों को 'प्लेटफ़ॉर्म तक पहुँचने में कठिनाई' होती थी।",
          "ਕਥਨ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ ਢਲਾਣਦਾਰ ਰਸਤਾ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਇਨ੍ਹਾਂ ਮੁਸਾਫ਼ਰਾਂ ਨੂੰ 'ਪਲੇਟਫ਼ਾਰਮ ਤੱਕ ਪਹੁੰਚਣ ਵਿੱਚ ਔਖ' ਹੁੰਦੀ ਸੀ।",
        ),
      },
      {
        text: t(
          "All the platforms at Kotkapura station now have ramps.",
          "कोटकपूरा स्टेशन के सभी प्लेटफ़ॉर्मों पर अब ढलवाँ रास्ते हैं।",
          "ਕੋਟਕਪੂਰਾ ਸਟੇਸ਼ਨ ਦੇ ਸਾਰੇ ਪਲੇਟਫ਼ਾਰਮਾਂ ਉੱਤੇ ਹੁਣ ਢਲਾਣਦਾਰ ਰਸਤੇ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The ramp mentioned is only to platform 1; nothing is said about the other platforms.",
          "बताया गया ढलवाँ रास्ता केवल प्लेटफ़ॉर्म 1 तक है; बाकी प्लेटफ़ॉर्मों के बारे में कुछ नहीं कहा गया।",
          "ਦੱਸਿਆ ਗਿਆ ਢਲਾਣਦਾਰ ਰਸਤਾ ਸਿਰਫ਼ ਪਲੇਟਫ਼ਾਰਮ 1 ਤੱਕ ਹੈ; ਬਾਕੀ ਪਲੇਟਫ਼ਾਰਮਾਂ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਗਿਆ।",
        ),
      },
      {
        text: t(
          "The ramp was built because a court ordered the railways to build it.",
          "ढलवाँ रास्ता इसलिए बनाया गया क्योंकि अदालत ने रेल विभाग को ऐसा करने का आदेश दिया था।",
          "ਢਲਾਣਦਾਰ ਰਸਤਾ ਇਸ ਲਈ ਬਣਾਇਆ ਗਿਆ ਕਿਉਂਕਿ ਅਦਾਲਤ ਨੇ ਰੇਲ ਵਿਭਾਗ ਨੂੰ ਅਜਿਹਾ ਕਰਨ ਦਾ ਹੁਕਮ ਦਿੱਤਾ ਸੀ।",
        ),
        follows: false,
        why: t(
          "The statement links the ramp to the passengers' difficulty; a court order is a reason added from outside.",
          "कथन ढलवाँ रास्ते को यात्रियों की कठिनाई से जोड़ता है; अदालत का आदेश बाहर से जोड़ा गया कारण है।",
          "ਕਥਨ ਢਲਾਣਦਾਰ ਰਸਤੇ ਨੂੰ ਮੁਸਾਫ਼ਰਾਂ ਦੀ ਔਖ ਨਾਲ ਜੋੜਦਾ ਹੈ; ਅਦਾਲਤ ਦਾ ਹੁਕਮ ਬਾਹਰੋਂ ਜੋੜਿਆ ਗਿਆ ਕਾਰਨ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP006-NIGHT-SHELTERS",
    cp: "SIF-CP006",
    difficulty: "EASY",
    statement: t(
      "With the cold wave expected to continue, the Amritsar Municipal Corporation has opened four more night shelters for the homeless.",
      "शीतलहर जारी रहने की आशंका को देखते हुए अमृतसर नगर निगम ने बेघर लोगों के लिए चार और रैन बसेरे खोले हैं।",
      "ਸੀਤ ਲਹਿਰ ਜਾਰੀ ਰਹਿਣ ਦੇ ਖ਼ਦਸ਼ੇ ਨੂੰ ਦੇਖਦਿਆਂ ਅੰਮ੍ਰਿਤਸਰ ਨਗਰ ਨਿਗਮ ਨੇ ਬੇਘਰ ਲੋਕਾਂ ਲਈ ਚਾਰ ਹੋਰ ਰੈਣ ਬਸੇਰੇ ਖੋਲ੍ਹੇ ਹਨ।",
    ),
    inferences: [
      {
        text: t(
          "The new night shelters are meant to protect homeless people from the cold.",
          "नए रैन बसेरों का उद्देश्य बेघर लोगों को ठंड से बचाना है।",
          "ਨਵੇਂ ਰੈਣ ਬਸੇਰਿਆਂ ਦਾ ਮਕਸਦ ਬੇਘਰ ਲੋਕਾਂ ਨੂੰ ਠੰਢ ਤੋਂ ਬਚਾਉਣਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "The shelters were opened for the homeless because the cold wave is expected to continue, so protection from the cold is clearly the aim.",
          "रैन बसेरे बेघरों के लिए शीतलहर जारी रहने की आशंका के कारण खोले गए, इसलिए ठंड से बचाव ही साफ़ तौर पर उद्देश्य है।",
          "ਰੈਣ ਬਸੇਰੇ ਬੇਘਰਾਂ ਲਈ ਸੀਤ ਲਹਿਰ ਜਾਰੀ ਰਹਿਣ ਦੇ ਖ਼ਦਸ਼ੇ ਕਾਰਨ ਖੋਲ੍ਹੇ ਗਏ, ਇਸ ਲਈ ਠੰਢ ਤੋਂ ਬਚਾਅ ਹੀ ਸਾਫ਼ ਤੌਰ ਤੇ ਮਕਸਦ ਹੈ।",
        ),
      },
      {
        text: t(
          "Amritsar had at least one night shelter for the homeless before these four were opened.",
          "इन चार के खुलने से पहले भी अमृतसर में बेघरों के लिए कम से कम एक रैन बसेरा था।",
          "ਇਨ੍ਹਾਂ ਚਾਰਾਂ ਦੇ ਖੁੱਲ੍ਹਣ ਤੋਂ ਪਹਿਲਾਂ ਵੀ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਬੇਘਰਾਂ ਲਈ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਰੈਣ ਬਸੇਰਾ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The words 'four more' show that some night shelters already existed.",
          "'चार और' शब्द बताते हैं कि कुछ रैन बसेरे पहले से मौजूद थे।",
          "'ਚਾਰ ਹੋਰ' ਸ਼ਬਦ ਦੱਸਦੇ ਹਨ ਕਿ ਕੁਝ ਰੈਣ ਬਸੇਰੇ ਪਹਿਲਾਂ ਤੋਂ ਮੌਜੂਦ ਸਨ।",
        ),
      },
      {
        text: t(
          "No homeless person in Amritsar will be left without shelter this winter.",
          "इस सर्दी में अमृतसर का कोई भी बेघर व्यक्ति बिना आश्रय के नहीं रहेगा।",
          "ਇਸ ਸਰਦੀ ਅੰਮ੍ਰਿਤਸਰ ਦਾ ਕੋਈ ਵੀ ਬੇਘਰ ਵਿਅਕਤੀ ਬਿਨਾਂ ਆਸਰੇ ਦੇ ਨਹੀਂ ਰਹੇਗਾ।",
        ),
        follows: false,
        why: t(
          "Opening four more shelters does not tell us that there is room for every homeless person.",
          "चार और रैन बसेरे खुलने से यह पता नहीं चलता कि हर बेघर व्यक्ति के लिए जगह है।",
          "ਚਾਰ ਹੋਰ ਰੈਣ ਬਸੇਰੇ ਖੁੱਲ੍ਹਣ ਨਾਲ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਹਰ ਬੇਘਰ ਵਿਅਕਤੀ ਲਈ ਥਾਂ ਹੈ।",
        ),
      },
      {
        text: t(
          "The old night shelters in Amritsar had been closed down.",
          "अमृतसर के पुराने रैन बसेरे बंद कर दिए गए थे।",
          "ਅੰਮ੍ਰਿਤਸਰ ਦੇ ਪੁਰਾਣੇ ਰੈਣ ਬਸੇਰੇ ਬੰਦ ਕਰ ਦਿੱਤੇ ਗਏ ਸਨ।",
        ),
        follows: false,
        why: t(
          "'Four more' means shelters were added to the existing ones; nothing suggests the old ones were closed.",
          "'चार और' का अर्थ है कि मौजूदा रैन बसेरों में नए जोड़े गए; पुराने बंद होने का कोई संकेत नहीं है।",
          "'ਚਾਰ ਹੋਰ' ਦਾ ਅਰਥ ਹੈ ਕਿ ਮੌਜੂਦਾ ਰੈਣ ਬਸੇਰਿਆਂ ਵਿੱਚ ਨਵੇਂ ਜੋੜੇ ਗਏ; ਪੁਰਾਣੇ ਬੰਦ ਹੋਣ ਦਾ ਕੋਈ ਸੰਕੇਤ ਨਹੀਂ ਹੈ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP006-PEST-HELPLINE",
    cp: "SIF-CP006",
    difficulty: "MEDIUM",
    statement: t(
      "Many farmers in Muktsar complained that they had to travel to the block office to get advice on pest attacks. The agriculture department has now started a free telephone advice service in Punjabi for such advice.",
      "मुक्तसर के कई किसानों ने शिकायत की थी कि कीटों के हमले पर सलाह लेने के लिए उन्हें खंड कार्यालय तक जाना पड़ता है। अब कृषि विभाग ने ऐसी सलाह के लिए पंजाबी भाषा में निःशुल्क दूरभाष सलाह सेवा शुरू की है।",
      "ਮੁਕਤਸਰ ਦੇ ਕਈ ਕਿਸਾਨਾਂ ਨੇ ਸ਼ਿਕਾਇਤ ਕੀਤੀ ਸੀ ਕਿ ਕੀੜਿਆਂ ਦੇ ਹਮਲੇ ਬਾਰੇ ਸਲਾਹ ਲੈਣ ਲਈ ਉਨ੍ਹਾਂ ਨੂੰ ਬਲਾਕ ਦਫ਼ਤਰ ਤੱਕ ਜਾਣਾ ਪੈਂਦਾ ਹੈ। ਹੁਣ ਖੇਤੀਬਾੜੀ ਵਿਭਾਗ ਨੇ ਅਜਿਹੀ ਸਲਾਹ ਲਈ ਪੰਜਾਬੀ ਵਿੱਚ ਮੁਫ਼ਤ ਟੈਲੀਫ਼ੋਨ ਸਲਾਹ ਸੇਵਾ ਸ਼ੁਰੂ ਕੀਤੀ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "The telephone service is meant to let farmers get advice on pest attacks without going to the block office.",
          "दूरभाष सेवा का उद्देश्य यह है कि किसान खंड कार्यालय गए बिना कीटों के हमले पर सलाह ले सकें।",
          "ਟੈਲੀਫ਼ੋਨ ਸੇਵਾ ਦਾ ਮਕਸਦ ਇਹ ਹੈ ਕਿ ਕਿਸਾਨ ਬਲਾਕ ਦਫ਼ਤਰ ਗਏ ਬਿਨਾਂ ਕੀੜਿਆਂ ਦੇ ਹਮਲੇ ਬਾਰੇ ਸਲਾਹ ਲੈ ਸਕਣ।",
        ),
        follows: true,
        why: t(
          "The farmers' complaint was about travelling for advice, and the service gives the same advice on the phone, so this is clearly its purpose.",
          "किसानों की शिकायत सलाह के लिए आने-जाने की थी, और यह सेवा वही सलाह दूरभाष पर देती है; इसलिए साफ़ तौर पर यही इसका उद्देश्य है।",
          "ਕਿਸਾਨਾਂ ਦੀ ਸ਼ਿਕਾਇਤ ਸਲਾਹ ਲਈ ਆਉਣ-ਜਾਣ ਦੀ ਸੀ, ਅਤੇ ਇਹ ਸੇਵਾ ਉਹੀ ਸਲਾਹ ਟੈਲੀਫ਼ੋਨ ਉੱਤੇ ਦਿੰਦੀ ਹੈ; ਇਸ ਲਈ ਸਾਫ਼ ਤੌਰ ਤੇ ਇਹੀ ਇਸ ਦਾ ਮਕਸਦ ਹੈ।",
        ),
      },
      {
        text: t(
          "Before this service started, many farmers in Muktsar had to travel to the block office for advice on pest attacks.",
          "यह सेवा शुरू होने से पहले मुक्तसर के कई किसानों को कीटों के हमले पर सलाह के लिए खंड कार्यालय जाना पड़ता था।",
          "ਇਹ ਸੇਵਾ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਮੁਕਤਸਰ ਦੇ ਕਈ ਕਿਸਾਨਾਂ ਨੂੰ ਕੀੜਿਆਂ ਦੇ ਹਮਲੇ ਬਾਰੇ ਸਲਾਹ ਲਈ ਬਲਾਕ ਦਫ਼ਤਰ ਜਾਣਾ ਪੈਂਦਾ ਸੀ।",
        ),
        follows: true,
        why: t(
          "This is exactly what the farmers complained about before the service was started.",
          "सेवा शुरू होने से पहले किसानों ने ठीक यही शिकायत की थी।",
          "ਸੇਵਾ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸਾਨਾਂ ਨੇ ਠੀਕ ਇਹੀ ਸ਼ਿਕਾਇਤ ਕੀਤੀ ਸੀ।",
        ),
      },
      {
        text: t(
          "The block office will stop giving advice on pest attacks.",
          "खंड कार्यालय कीटों के हमले पर सलाह देना बंद कर देगा।",
          "ਬਲਾਕ ਦਫ਼ਤਰ ਕੀੜਿਆਂ ਦੇ ਹਮਲੇ ਬਾਰੇ ਸਲਾਹ ਦੇਣੀ ਬੰਦ ਕਰ ਦੇਵੇਗਾ।",
        ),
        follows: false,
        why: t(
          "A new service has been added; nothing says the block office will stop its own advice.",
          "एक नई सेवा जोड़ी गई है; कहीं नहीं कहा गया कि खंड कार्यालय अपनी सलाह देना बंद करेगा।",
          "ਇੱਕ ਨਵੀਂ ਸੇਵਾ ਜੋੜੀ ਗਈ ਹੈ; ਕਿਤੇ ਨਹੀਂ ਕਿਹਾ ਗਿਆ ਕਿ ਬਲਾਕ ਦਫ਼ਤਰ ਆਪਣੀ ਸਲਾਹ ਦੇਣੀ ਬੰਦ ਕਰੇਗਾ।",
        ),
      },
      {
        text: t(
          "The service was started because pest attacks have increased in Muktsar this year.",
          "यह सेवा इसलिए शुरू की गई क्योंकि इस वर्ष मुक्तसर में कीटों के हमले बढ़ गए हैं।",
          "ਇਹ ਸੇਵਾ ਇਸ ਲਈ ਸ਼ੁਰੂ ਕੀਤੀ ਗਈ ਕਿਉਂਕਿ ਇਸ ਸਾਲ ਮੁਕਤਸਰ ਵਿੱਚ ਕੀੜਿਆਂ ਦੇ ਹਮਲੇ ਵਧ ਗਏ ਹਨ।",
        ),
        follows: false,
        why: t(
          "The need shown in the statement is the trouble of travelling for advice, not a rise in pest attacks.",
          "कथन में दिखाई गई ज़रूरत सलाह के लिए आने-जाने की परेशानी है, कीटों के हमलों का बढ़ना नहीं।",
          "ਕਥਨ ਵਿੱਚ ਦਿਖਾਈ ਗਈ ਲੋੜ ਸਲਾਹ ਲਈ ਆਉਣ-ਜਾਣ ਦੀ ਪਰੇਸ਼ਾਨੀ ਹੈ, ਕੀੜਿਆਂ ਦੇ ਹਮਲਿਆਂ ਦਾ ਵਧਣਾ ਨਹੀਂ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP006-WITHDRAWAL-ALERTS",
    cp: "SIF-CP006",
    difficulty: "MEDIUM",
    statement: t(
      "A public sector bank has started sending a message to its customers' mobile phones every time money is withdrawn from their accounts, after several customers complained of withdrawals they had not made.",
      "कई ग्राहकों की इस शिकायत के बाद कि उनके खातों से ऐसी निकासी हुई जो उन्होंने नहीं की थी, सार्वजनिक क्षेत्र के एक बैंक ने खाते से हर बार पैसा निकलने पर ग्राहकों के मोबाइल पर संदेश भेजना शुरू कर दिया है।",
      "ਕਈ ਗਾਹਕਾਂ ਦੀ ਇਸ ਸ਼ਿਕਾਇਤ ਤੋਂ ਬਾਅਦ ਕਿ ਉਨ੍ਹਾਂ ਦੇ ਖਾਤਿਆਂ ਵਿੱਚੋਂ ਅਜਿਹੀ ਨਿਕਾਸੀ ਹੋਈ ਜੋ ਉਨ੍ਹਾਂ ਨੇ ਨਹੀਂ ਕੀਤੀ ਸੀ, ਜਨਤਕ ਖੇਤਰ ਦੇ ਇੱਕ ਬੈਂਕ ਨੇ ਖਾਤੇ ਵਿੱਚੋਂ ਹਰ ਵਾਰ ਪੈਸਾ ਨਿਕਲਣ ਤੇ ਗਾਹਕਾਂ ਦੇ ਮੋਬਾਈਲ ਉੱਤੇ ਸੁਨੇਹਾ ਭੇਜਣਾ ਸ਼ੁਰੂ ਕਰ ਦਿੱਤਾ ਹੈ।",
    ),
    inferences: [
      {
        text: t(
          "The messages are meant to let customers know quickly about any withdrawal from their accounts.",
          "संदेशों का उद्देश्य यह है कि ग्राहकों को अपने खाते से हुई किसी भी निकासी की जानकारी तुरंत मिल जाए।",
          "ਸੁਨੇਹਿਆਂ ਦਾ ਮਕਸਦ ਇਹ ਹੈ ਕਿ ਗਾਹਕਾਂ ਨੂੰ ਆਪਣੇ ਖਾਤੇ ਵਿੱਚੋਂ ਹੋਈ ਕਿਸੇ ਵੀ ਨਿਕਾਸੀ ਦਾ ਤੁਰੰਤ ਪਤਾ ਲੱਗ ਜਾਵੇ।",
        ),
        follows: true,
        why: t(
          "Customers had found withdrawals they did not make, and a message on every withdrawal tells them at once; that is clearly the aim.",
          "ग्राहकों के खाते से ऐसी निकासी हुई थी जो उन्होंने नहीं की, और हर निकासी पर संदेश उन्हें तुरंत बता देता है; साफ़ तौर पर यही उद्देश्य है।",
          "ਗਾਹਕਾਂ ਦੇ ਖਾਤੇ ਵਿੱਚੋਂ ਅਜਿਹੀ ਨਿਕਾਸੀ ਹੋਈ ਸੀ ਜੋ ਉਨ੍ਹਾਂ ਨੇ ਨਹੀਂ ਕੀਤੀ, ਅਤੇ ਹਰ ਨਿਕਾਸੀ ਉੱਤੇ ਸੁਨੇਹਾ ਉਨ੍ਹਾਂ ਨੂੰ ਤੁਰੰਤ ਦੱਸ ਦਿੰਦਾ ਹੈ; ਸਾਫ਼ ਤੌਰ ਤੇ ਇਹੀ ਮਕਸਦ ਹੈ।",
        ),
      },
      {
        text: t(
          "Some customers of the bank had reported withdrawals that they did not make.",
          "बैंक के कुछ ग्राहकों ने ऐसी निकासी की शिकायत की थी जो उन्होंने स्वयं नहीं की थी।",
          "ਬੈਂਕ ਦੇ ਕੁਝ ਗਾਹਕਾਂ ਨੇ ਅਜਿਹੀ ਨਿਕਾਸੀ ਦੀ ਸ਼ਿਕਾਇਤ ਕੀਤੀ ਸੀ ਜੋ ਉਨ੍ਹਾਂ ਨੇ ਆਪ ਨਹੀਂ ਕੀਤੀ ਸੀ।",
        ),
        follows: true,
        why: t(
          "The statement says 'several customers complained' of such withdrawals, so at least some did.",
          "कथन में कहा गया है कि 'कई ग्राहकों ने' ऐसी शिकायत की, इसलिए कम से कम कुछ ने तो की ही।",
          "ਕਥਨ ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ 'ਕਈ ਗਾਹਕਾਂ ਨੇ' ਅਜਿਹੀ ਸ਼ਿਕਾਇਤ ਕੀਤੀ, ਇਸ ਲਈ ਘੱਟੋ-ਘੱਟ ਕੁਝ ਨੇ ਤਾਂ ਕੀਤੀ ਹੀ।",
        ),
      },
      {
        text: t(
          "After this step, no customer of the bank will lose money through fraud.",
          "इस कदम के बाद बैंक का कोई भी ग्राहक धोखाधड़ी से पैसा नहीं गँवाएगा।",
          "ਇਸ ਕਦਮ ਤੋਂ ਬਾਅਦ ਬੈਂਕ ਦਾ ਕੋਈ ਵੀ ਗਾਹਕ ਧੋਖਾਧੜੀ ਰਾਹੀਂ ਪੈਸਾ ਨਹੀਂ ਗੁਆਏਗਾ।",
        ),
        follows: false,
        why: t(
          "A message only informs the customer after money is withdrawn; it cannot promise that no fraud will ever happen.",
          "संदेश तो पैसा निकलने के बाद केवल जानकारी देता है; इससे यह पक्का नहीं होता कि धोखाधड़ी कभी नहीं होगी।",
          "ਸੁਨੇਹਾ ਤਾਂ ਪੈਸਾ ਨਿਕਲਣ ਤੋਂ ਬਾਅਦ ਸਿਰਫ਼ ਜਾਣਕਾਰੀ ਦਿੰਦਾ ਹੈ; ਇਸ ਨਾਲ ਇਹ ਪੱਕਾ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ਧੋਖਾਧੜੀ ਕਦੇ ਨਹੀਂ ਹੋਵੇਗੀ।",
        ),
      },
      {
        text: t(
          "The bank started these messages to sell its new loan schemes to customers.",
          "बैंक ने अपनी नई ऋण योजनाएँ ग्राहकों तक पहुँचाने के लिए ये संदेश शुरू किए।",
          "ਬੈਂਕ ਨੇ ਆਪਣੀਆਂ ਨਵੀਆਂ ਕਰਜ਼ਾ ਯੋਜਨਾਵਾਂ ਗਾਹਕਾਂ ਤੱਕ ਪਹੁੰਚਾਉਣ ਲਈ ਇਹ ਸੁਨੇਹੇ ਸ਼ੁਰੂ ਕੀਤੇ।",
        ),
        follows: false,
        why: t(
          "The messages are sent on every withdrawal after complaints of wrong withdrawals; nothing links them to loan schemes.",
          "संदेश गलत निकासी की शिकायतों के बाद हर निकासी पर भेजे जाते हैं; इनका ऋण योजनाओं से कोई संबंध नहीं बताया गया।",
          "ਸੁਨੇਹੇ ਗ਼ਲਤ ਨਿਕਾਸੀ ਦੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਤੋਂ ਬਾਅਦ ਹਰ ਨਿਕਾਸੀ ਉੱਤੇ ਭੇਜੇ ਜਾਂਦੇ ਹਨ; ਇਨ੍ਹਾਂ ਦਾ ਕਰਜ਼ਾ ਯੋਜਨਾਵਾਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ ਦੱਸਿਆ ਗਿਆ।",
        ),
      },
    ],
  },
  {
    id: "SIF2-CP006-STRAW-MACHINES",
    cp: "SIF-CP006",
    difficulty: "HARD",
    statement: t(
      "Most small farmers in Barnala district burnt their paddy straw last year, saying they could not afford the machines needed to clear it. This year, the district administration has placed such machines with village cooperative societies, to be given to small farmers on low rent.",
      "बरनाला ज़िले के अधिकतर छोटे किसानों ने पिछले वर्ष यह कहते हुए धान की पराली जलाई थी कि वे उसे हटाने के लिए ज़रूरी मशीनों का ख़र्च नहीं उठा सकते। इस वर्ष ज़िला प्रशासन ने ऐसी मशीनें गाँवों की सहकारी समितियों के पास रखी हैं, जो छोटे किसानों को कम किराये पर दी जाएँगी।",
      "ਬਰਨਾਲਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਜ਼ਿਆਦਾਤਰ ਛੋਟੇ ਕਿਸਾਨਾਂ ਨੇ ਪਿਛਲੇ ਸਾਲ ਇਹ ਕਹਿੰਦਿਆਂ ਝੋਨੇ ਦੀ ਪਰਾਲੀ ਸਾੜੀ ਸੀ ਕਿ ਉਹ ਉਸ ਨੂੰ ਸਾਂਭਣ ਲਈ ਲੋੜੀਂਦੀਆਂ ਮਸ਼ੀਨਾਂ ਦਾ ਖ਼ਰਚਾ ਨਹੀਂ ਝੱਲ ਸਕਦੇ। ਇਸ ਸਾਲ ਜ਼ਿਲ੍ਹਾ ਪ੍ਰਸ਼ਾਸਨ ਨੇ ਅਜਿਹੀਆਂ ਮਸ਼ੀਨਾਂ ਪਿੰਡਾਂ ਦੀਆਂ ਸਹਿਕਾਰੀ ਸਭਾਵਾਂ ਕੋਲ ਰੱਖੀਆਂ ਹਨ, ਜੋ ਛੋਟੇ ਕਿਸਾਨਾਂ ਨੂੰ ਘੱਟ ਕਿਰਾਏ ਉੱਤੇ ਦਿੱਤੀਆਂ ਜਾਣਗੀਆਂ।",
    ),
    inferences: [
      {
        text: t(
          "Placing the machines with cooperative societies is meant to make them affordable for small farmers.",
          "मशीनें सहकारी समितियों के पास रखने का उद्देश्य उन्हें छोटे किसानों के लिए किफ़ायती बनाना है।",
          "ਮਸ਼ੀਨਾਂ ਸਹਿਕਾਰੀ ਸਭਾਵਾਂ ਕੋਲ ਰੱਖਣ ਦਾ ਮਕਸਦ ਉਨ੍ਹਾਂ ਨੂੰ ਛੋਟੇ ਕਿਸਾਨਾਂ ਦੀ ਪਹੁੰਚ ਵਿੱਚ ਲਿਆਉਣਾ ਹੈ।",
        ),
        follows: true,
        why: t(
          "Small farmers said they could not afford the machines, and the step offers them on low rent, so making them affordable is clearly the aim.",
          "छोटे किसानों ने कहा था कि वे मशीनों का ख़र्च नहीं उठा सकते, और यह कदम उन्हें कम किराये पर मशीनें देता है; इसलिए मशीनों को किफ़ायती बनाना ही साफ़ तौर पर उद्देश्य है।",
          "ਛੋਟੇ ਕਿਸਾਨਾਂ ਨੇ ਕਿਹਾ ਸੀ ਕਿ ਉਹ ਮਸ਼ੀਨਾਂ ਦਾ ਖ਼ਰਚਾ ਨਹੀਂ ਝੱਲ ਸਕਦੇ, ਅਤੇ ਇਹ ਕਦਮ ਉਨ੍ਹਾਂ ਨੂੰ ਘੱਟ ਕਿਰਾਏ ਉੱਤੇ ਮਸ਼ੀਨਾਂ ਦਿੰਦਾ ਹੈ; ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਨੂੰ ਕਿਸਾਨਾਂ ਦੀ ਪਹੁੰਚ ਵਿੱਚ ਲਿਆਉਣਾ ਹੀ ਸਾਫ਼ ਤੌਰ ਤੇ ਮਕਸਦ ਹੈ।",
        ),
      },
      {
        text: t(
          "The administration hopes that fewer small farmers will burn paddy straw this year.",
          "प्रशासन को उम्मीद है कि इस वर्ष कम छोटे किसान धान की पराली जलाएँगे।",
          "ਪ੍ਰਸ਼ਾਸਨ ਨੂੰ ਉਮੀਦ ਹੈ ਕਿ ਇਸ ਸਾਲ ਘੱਟ ਛੋਟੇ ਕਿਸਾਨ ਝੋਨੇ ਦੀ ਪਰਾਲੀ ਸਾੜਨਗੇ।",
        ),
        follows: true,
        why: t(
          "The farmers gave the cost of machines as their reason for burning straw, and the step removes that reason; so the hope behind it is less burning.",
          "किसानों ने पराली जलाने का कारण मशीनों की कीमत बताया था, और यह कदम उसी कारण को दूर करता है; इसलिए इसके पीछे कम पराली जलने की उम्मीद है।",
          "ਕਿਸਾਨਾਂ ਨੇ ਪਰਾਲੀ ਸਾੜਨ ਦਾ ਕਾਰਨ ਮਸ਼ੀਨਾਂ ਦੀ ਕੀਮਤ ਦੱਸਿਆ ਸੀ, ਅਤੇ ਇਹ ਕਦਮ ਉਸੇ ਕਾਰਨ ਨੂੰ ਦੂਰ ਕਰਦਾ ਹੈ; ਇਸ ਲਈ ਇਸ ਪਿੱਛੇ ਘੱਟ ਪਰਾਲੀ ਸੜਨ ਦੀ ਉਮੀਦ ਹੈ।",
        ),
      },
      {
        text: t(
          "No small farmer in Barnala district will burn paddy straw this year.",
          "इस वर्ष बरनाला ज़िले का कोई भी छोटा किसान धान की पराली नहीं जलाएगा।",
          "ਇਸ ਸਾਲ ਬਰਨਾਲਾ ਜ਼ਿਲ੍ਹੇ ਦਾ ਕੋਈ ਵੀ ਛੋਟਾ ਕਿਸਾਨ ਝੋਨੇ ਦੀ ਪਰਾਲੀ ਨਹੀਂ ਸਾੜੇਗਾ।",
        ),
        follows: false,
        why: t(
          "The step aims to reduce burning, but nothing guarantees that every small farmer will stop.",
          "यह कदम पराली जलाना कम करने के लिए है, पर इससे यह पक्का नहीं होता कि हर छोटा किसान रुक जाएगा।",
          "ਇਹ ਕਦਮ ਪਰਾਲੀ ਸਾੜਨਾ ਘਟਾਉਣ ਲਈ ਹੈ, ਪਰ ਇਸ ਨਾਲ ਇਹ ਪੱਕਾ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ਹਰ ਛੋਟਾ ਕਿਸਾਨ ਰੁਕ ਜਾਵੇਗਾ।",
        ),
      },
      {
        text: t(
          "Large farmers in Barnala district did not burn paddy straw last year.",
          "पिछले वर्ष बरनाला ज़िले के बड़े किसानों ने धान की पराली नहीं जलाई।",
          "ਪਿਛਲੇ ਸਾਲ ਬਰਨਾਲਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਵੱਡੇ ਕਿਸਾਨਾਂ ਨੇ ਝੋਨੇ ਦੀ ਪਰਾਲੀ ਨਹੀਂ ਸਾੜੀ।",
        ),
        follows: false,
        why: t(
          "The statement speaks only of small farmers; it tells us nothing about what large farmers did.",
          "कथन केवल छोटे किसानों की बात करता है; बड़े किसानों ने क्या किया, इसके बारे में कुछ नहीं बताता।",
          "ਕਥਨ ਸਿਰਫ਼ ਛੋਟੇ ਕਿਸਾਨਾਂ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ; ਵੱਡੇ ਕਿਸਾਨਾਂ ਨੇ ਕੀ ਕੀਤਾ, ਇਸ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਦੱਸਦਾ।",
        ),
      },
    ],
  },
];
