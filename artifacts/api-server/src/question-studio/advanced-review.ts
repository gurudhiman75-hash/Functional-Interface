type Lang = "en" | "hi" | "pa";
type Translate = (en:string,hi:string,pa:string)=>string;
export function idea(id:number,t:Translate) {
  switch (id) {
  case 107: case 108: case 116: case 118: return t("Treat the required group as one item. Arrange the row, then count the orders inside the group.", "साथ रहने वालों को एक इकाई मानकर पंक्ति बनाएँ। फिर उनके आपसी क्रम भी गिनें।", "ਇਕੱਠੇ ਰਹਿਣ ਵਾਲਿਆਂ ਨੂੰ ਇੱਕ ਇਕਾਈ ਮੰਨ ਕੇ ਕਤਾਰ ਬਣਾਓ। ਫਿਰ ਉਨ੍ਹਾਂ ਦੇ ਆਪਸੀ ਕ੍ਰਮ ਵੀ ਗਿਣੋ।");
  case 109: case 110: case 117: return t("From all orders subtract those where the specified group stays together. Count that group as one item, then arrange its members.", "सभी क्रमों में से वे घटाएँ जिनमें पूरा समूह साथ है। समूह को एक इकाई मानें और उसके अंदर के क्रम भी गिनें।", "ਸਾਰੇ ਕ੍ਰਮਾਂ ਵਿੱਚੋਂ ਉਹ ਘਟਾਓ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਪੂਰਾ ਸਮੂਹ ਇਕੱਠਾ ਹੈ। ਸਮੂਹ ਨੂੰ ਇੱਕ ਇਕਾਈ ਮੰਨੋ ਤੇ ਅੰਦਰਲੇ ਕ੍ਰਮ ਵੀ ਗਿਣੋ।");
  case 111: case 112: case 113: case 114: return t("Keep each group together. Arrange the groups and the remaining individuals in a row. Each group can also change its own order.", "हर समूह को एक इकाई मानें। इन इकाइयों और बाकी सदस्यों की पंक्ति बनाएँ। हर समूह के अंदर के क्रमों से गुणा करें।", "ਹਰ ਸਮੂਹ ਨੂੰ ਇੱਕ ਇਕਾਈ ਮੰਨੋ। ਇਨ੍ਹਾਂ ਇਕਾਈਆਂ ਤੇ ਬਾਕੀ ਮੈਂਬਰਾਂ ਦੀ ਕਤਾਰ ਬਣਾਓ। ਹਰ ਸਮੂਹ ਦੇ ਅੰਦਰਲੇ ਕ੍ਰਮਾਂ ਨਾਲ ਗੁਣਾ ਕਰੋ।");
  case 115: case 119: case 120: case 121: case 124: return t("Keep each required group together. Subtract the orders in which the two units that must be apart touch in either order. Finally count the orders within each group.", "हर ज़रूरी समूह को साथ रखें। जिन दो इकाइयों को अलग रहना है, उनके दोनों तरह से पास आने वाले क्रम घटाएँ। फिर समूहों के अंदर के क्रम गिनें।", "ਹਰ ਲੋੜੀਂਦਾ ਸਮੂਹ ਇਕੱਠਾ ਰੱਖੋ। ਜਿਹੜੀਆਂ ਦੋ ਇਕਾਈਆਂ ਵੱਖ ਰਹਿਣੀਆਂ ਹਨ, ਉਨ੍ਹਾਂ ਦੇ ਦੋਵੇਂ ਤਰ੍ਹਾਂ ਨਾਲ-ਨਾਲ ਆਉਣ ਵਾਲੇ ਕ੍ਰਮ ਘਟਾਓ। ਫਿਰ ਸਮੂਹਾਂ ਦੇ ਅੰਦਰਲੇ ਕ੍ਰਮ ਗਿਣੋ।");
  case 122: return t("Keep the pair together throughout. Subtract the orders where all three other files are also together.", "जोड़ी को साथ रखें। वे क्रम घटाएँ जिनमें बाकी तीन तय फ़ाइलें भी साथ हैं।", "ਜੋੜੀ ਇਕੱਠੀ ਰੱਖੋ। ਉਹ ਕ੍ਰਮ ਘਟਾਓ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਬਾਕੀ ਤਿੰਨ ਖ਼ਾਸ ਫ਼ਾਈਲਾਂ ਵੀ ਇਕੱਠੀਆਂ ਹਨ।");
  case 123: return t("Only arrangements with both pairs together fail. Count each pair as a unit that can turn either way.", "केवल वे क्रम हटाने हैं जिनमें दोनों जोड़ियाँ साथ हैं। हर जोड़ी को एक इकाई मानें जिसके दो क्रम हैं।", "ਸਿਰਫ਼ ਉਹ ਕ੍ਰਮ ਹਟਾਓ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਦੋਵੇਂ ਜੋੜੀਆਂ ਇਕੱਠੀਆਂ ਹਨ। ਹਰ ਜੋੜੀ ਨੂੰ ਇੱਕ ਇਕਾਈ ਮੰਨੋ ਜਿਸ ਦੇ ਦੋ ਕ੍ਰਮ ਹਨ।");
  case 125: case 143: return t("Fill the specified places first. The remaining places can be filled in any order.", "तय स्थान पहले भरें। बाकी स्थान किसी भी क्रम में भर सकते हैं।", "ਤੈਅ ਥਾਵਾਂ ਪਹਿਲਾਂ ਭਰੋ। ਬਾਕੀ ਥਾਵਾਂ ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ ਭਰ ਸਕਦੇ ਹੋ।");
  case 126: case 127: return t("There are two ways to fill the required end seats. Arrange everyone else in the remaining seats.", "सिरों पर बैठने की शर्त दो तरीकों से पूरी होती है। बाकी लोगों को बची सीटों पर बैठाएँ।", "ਸਿਰਿਆਂ ਉੱਤੇ ਬੈਠਣ ਦੀ ਸ਼ਰਤ ਦੋ ਤਰੀਕਿਆਂ ਨਾਲ ਪੂਰੀ ਹੁੰਦੀ ਹੈ। ਬਾਕੀ ਲੋਕਾਂ ਨੂੰ ਬਚੀਆਂ ਸੀਟਾਂ ਉੱਤੇ ਬਿਠਾਓ।");
  case 128: return t("Choose any seat except the two ends for the specified person. Arrange the others freely.", "तय व्यक्ति के लिए दोनों सिरों को छोड़कर कोई सीट चुनें। बाकी लोगों को किसी भी क्रम में बैठाएँ।", "ਖ਼ਾਸ ਵਿਅਕਤੀ ਲਈ ਦੋਵੇਂ ਸਿਰੇ ਛੱਡ ਕੇ ਕੋਈ ਸੀਟ ਚੁਣੋ। ਬਾਕੀਆਂ ਨੂੰ ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ ਬਿਠਾਓ।");
  case 129: case 130: case 131: return t("All relative orders of the specified items occur equally often. Only one of those orders is allowed.", "तय वस्तुओं के सभी आपसी क्रम बराबर बार आते हैं। इनमें से केवल एक क्रम चाहिए।", "ਤੈਅ ਵਸਤੂਆਂ ਦੇ ਸਾਰੇ ਆਪਸੀ ਕ੍ਰਮ ਬਰਾਬਰ ਵਾਰ ਆਉਂਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਕ੍ਰਮ ਚਾਹੀਦਾ ਹੈ।");
  case 132: return t("Half the orders put A before B. Of these, half put C before D.", "आधे क्रमों में A पहले और B बाद में है। इनके भी आधे क्रमों में C पहले और D बाद में है।", "ਅੱਧੇ ਕ੍ਰਮਾਂ ਵਿੱਚ A ਪਹਿਲਾਂ ਤੇ B ਬਾਅਦ ਵਿੱਚ ਹੈ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਅੱਧੇ ਕ੍ਰਮਾਂ ਵਿੱਚ C ਪਹਿਲਾਂ ਤੇ D ਬਾਅਦ ਵਿੱਚ ਹੈ।");
  case 133: return t("Either group can start the row. Arrange the boys and girls separately in their alternating places.", "शुरुआत लड़के या लड़की से हो सकती है। बारी-बारी से बनी जगहों में लड़कों और लड़कियों के क्रम अलग-अलग गिनें।", "ਸ਼ੁਰੂਆਤ ਮੁੰਡੇ ਜਾਂ ਕੁੜੀ ਨਾਲ ਹੋ ਸਕਦੀ ਹੈ। ਵਾਰੀ-ਵਾਰੀ ਬਣੀਆਂ ਥਾਵਾਂ ਵਿੱਚ ਮੁੰਡਿਆਂ ਤੇ ਕੁੜੀਆਂ ਦੇ ਕ੍ਰਮ ਵੱਖਰੇ ਗਿਣੋ।");
  case 134: return t("There is one extra boy, so both ends must be occupied by boys. Arrange each group in its own places.", "एक लड़का अधिक है, इसलिए दोनों सिरों पर लड़के होंगे। लड़कों और लड़कियों को अपनी-अपनी जगहों पर सजाएँ।", "ਇੱਕ ਮੁੰਡਾ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਦੋਵੇਂ ਸਿਰਿਆਂ ਉੱਤੇ ਮੁੰਡੇ ਹੋਣਗੇ। ਦੋਵਾਂ ਦੇ ਕ੍ਰਮ ਵੱਖਰੇ ਗਿਣੋ।");
  case 135: return t("Starting with red fixes the colour of every place. Arrange the cards of each colour separately.", "लाल से शुरुआत करने पर हर स्थान का रंग तय है। दोनों रंगों के कार्ड अलग-अलग सजाएँ।", "ਲਾਲ ਨਾਲ ਸ਼ੁਰੂ ਕਰਨ ਉੱਤੇ ਹਰ ਥਾਂ ਦਾ ਰੰਗ ਤੈਅ ਹੈ। ਦੋਵਾਂ ਰੰਗਾਂ ਦੇ ਕਾਰਡ ਵੱਖਰੇ ਸਜਾਓ।");
  case 136: case 137: return t("Arrange the unrestricted people first. Use separate gaps for the others, including the spaces at both ends, then decide who goes in each gap.", "पहले उन लोगों को खड़ा करें जिन पर कोई रोक नहीं है। दोनों सिरों समेत खाली जगहें गिनें। बाकी लोगों के लिए अलग-अलग जगहें चुनकर उनका क्रम तय करें।", "ਪਹਿਲਾਂ ਉਨ੍ਹਾਂ ਲੋਕਾਂ ਨੂੰ ਖੜ੍ਹਾ ਕਰੋ ਜਿਨ੍ਹਾਂ ਉੱਤੇ ਕੋਈ ਰੋਕ ਨਹੀਂ। ਦੋਵੇਂ ਸਿਰੇ ਸਮੇਤ ਖਾਲੀ ਥਾਵਾਂ ਗਿਣੋ। ਬਾਕੀਆਂ ਲਈ ਵੱਖਰੀਆਂ ਥਾਵਾਂ ਚੁਣ ਕੇ ਉਨ੍ਹਾਂ ਦਾ ਕ੍ਰਮ ਤੈਅ ਕਰੋ।");
  case 138: case 139: case 142: case 145: return t("For each allowed distance, count the possible places on the left. Either person can be on the left. Arrange everyone else in the remaining places.", "हर मान्य दूरी के लिए बाईं ओर के संभावित स्थान गिनें। बाईं ओर दोनों में से कोई भी हो सकता है। बाकी जगहों पर अन्य लोगों का क्रम तय करें।", "ਹਰ ਮਨਜ਼ੂਰ ਦੂਰੀ ਲਈ ਖੱਬੇ ਪਾਸੇ ਦੀਆਂ ਸੰਭਵ ਥਾਵਾਂ ਗਿਣੋ। ਖੱਬੇ ਪਾਸੇ ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਹੋ ਸਕਦਾ ਹੈ। ਬਾਕੀਆਂ ਨੂੰ ਬਚੀਆਂ ਥਾਵਾਂ ਉੱਤੇ ਖੜ੍ਹਾ ਕਰੋ।");
  case 140: case 141: case 147: return t("Separate the odd and even places. Choose who goes in each set, assign their places, then fill the rest.", "विषम और सम स्थान अलग करें। तय करें कि कौन किस तरह के स्थान पर होगा। उनके स्थान भरकर बाकी का क्रम बनाएँ।", "ਟਾਂਕ ਅਤੇ ਜਿਸਤ ਥਾਵਾਂ ਵੱਖ ਕਰੋ। ਚੁਣੋ ਕਿ ਕੌਣ ਕਿਹੜੀਆਂ ਥਾਵਾਂ ਉੱਤੇ ਹੋਵੇਗਾ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਥਾਵਾਂ ਭਰ ਕੇ ਬਾਕੀਆਂ ਦਾ ਕ੍ਰਮ ਬਣਾਓ।");
  case 144: return t("Arrange the specified books among the reserved places and the others among the remaining places.", "तय किताबों को आरक्षित स्थानों पर और बाकी को बचे स्थानों पर सजाएँ।", "ਤੈਅ ਕਿਤਾਬਾਂ ਰਾਖਵੀਆਂ ਥਾਵਾਂ ਉੱਤੇ ਅਤੇ ਬਾਕੀ ਕਿਤਾਬਾਂ ਬਚੀਆਂ ਥਾਵਾਂ ਉੱਤੇ ਸਜਾਓ।");
  case 146: return t("Choosing A’s place fixes B’s place. Leave enough space to the right for B, then arrange the others.", "A का स्थान चुनते ही B का स्थान तय है। B के लिए दाईं ओर जगह छोड़ें और बाकी लोगों का क्रम गिनें।", "A ਦੀ ਥਾਂ ਚੁਣਦਿਆਂ ਹੀ B ਦੀ ਥਾਂ ਤੈਅ ਹੈ। B ਲਈ ਸੱਜੇ ਪਾਸੇ ਥਾਂ ਛੱਡੋ ਤੇ ਬਾਕੀਆਂ ਦਾ ਕ੍ਰਮ ਗਿਣੋ।");
  case 148: case 149: case 171: return t("Reserve the compulsory places. Fill only the remaining places from the other candidates.", "अनिवार्य सदस्यों को पहले रखें। बची सीटों के लिए बाकी उम्मीदवारों में से चुनें।", "ਲਾਜ਼ਮੀ ਮੈਂਬਰ ਪਹਿਲਾਂ ਰੱਖੋ। ਬਚੀਆਂ ਸੀਟਾਂ ਲਈ ਬਾਕੀ ਉਮੀਦਵਾਰਾਂ ਵਿੱਚੋਂ ਚੁਣੋ।");
  case 150: case 151: return t("Remove the excluded candidates. Choose the whole group from those still eligible.", "जिनका चयन नहीं हो सकता उन्हें हटा दें। पूरा समूह शेष लोगों में से चुनें।", "ਜਿਨ੍ਹਾਂ ਦੀ ਚੋਣ ਨਹੀਂ ਹੋ ਸਕਦੀ ਉਨ੍ਹਾਂ ਨੂੰ ਹਟਾਓ। ਪੂਰਾ ਸਮੂਹ ਬਾਕੀ ਲੋਕਾਂ ਵਿੱਚੋਂ ਚੁਣੋ।");
  case 152: return t("A already has a seat and B is excluded. Remove both names and fill the remaining seats.", "A की सीट तय है और B बाहर है। दोनों नाम हटाकर बाकी सीटें भरें।", "A ਦੀ ਸੀਟ ਤੈਅ ਹੈ ਤੇ B ਬਾਹਰ ਹੈ। ਦੋਵੇਂ ਨਾਂ ਹਟਾ ਕੇ ਬਾਕੀ ਸੀਟਾਂ ਭਰੋ।");
  case 153: case 154: case 160: case 168: case 172: return t("Find how many members are needed from each group. Every choice from one group can be combined with every choice from the next.", "हर वर्ग से ज़रूरी सदस्यों की संख्या तय करें। एक वर्ग का हर चयन दूसरे वर्ग के हर चयन के साथ हो सकता है, इसलिए गुणा करें।", "ਹਰ ਵਰਗ ਵਿੱਚੋਂ ਲੋੜੀਂਦੇ ਮੈਂਬਰਾਂ ਦੀ ਗਿਣਤੀ ਤੈਅ ਕਰੋ। ਇੱਕ ਵਰਗ ਦੀ ਹਰ ਚੋਣ ਦੂਜੇ ਵਰਗ ਦੀ ਹਰ ਚੋਣ ਨਾਲ ਹੋ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਗੁਣਾ ਕਰੋ।");
  case 155: return t("Women must take more than half the seats. For each possible number of women, fill the other seats with men and add the counts.", "महिलाओं की सीटें आधी से अधिक होनी चाहिए। महिलाओं की हर संभव संख्या के लिए बाकी सीटों पर पुरुष चुनें और सभी गिनतियाँ जोड़ें।", "ਔਰਤਾਂ ਦੀਆਂ ਸੀਟਾਂ ਅੱਧ ਤੋਂ ਵੱਧ ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ। ਔਰਤਾਂ ਦੀ ਹਰ ਸੰਭਵ ਗਿਣਤੀ ਲਈ ਬਾਕੀ ਸੀਟਾਂ ਉੱਤੇ ਮਰਦ ਚੁਣੋ ਅਤੇ ਗਿਣਤੀਆਂ ਜੋੜੋ।");
  case 156: case 157: case 167: case 173: case 174: case 175: case 176: return t("Take each permitted number from the first group in turn. Fill the remaining seats from the second group and add the separate counts.", "पहले वर्ग से जितने सदस्य ले सकते हैं, उनकी हर संभव संख्या के लिए बाकी सीटें दूसरे वर्ग से भरें। इन तरीकों को जोड़ें।", "ਪਹਿਲੇ ਵਰਗ ਵਿੱਚੋਂ ਮੈਂਬਰਾਂ ਦੀ ਹਰ ਮਨਜ਼ੂਰ ਗਿਣਤੀ ਲਈ ਬਾਕੀ ਸੀਟਾਂ ਦੂਜੇ ਵਰਗ ਵਿੱਚੋਂ ਭਰੋ। ਸਾਰੇ ਤਰੀਕੇ ਜੋੜੋ।");
  case 158: case 159: case 163: return t("Count all committees, then subtract those missing a required group.", "सभी समितियाँ गिनें। फिर वे घटाएँ जिनमें किसी ज़रूरी वर्ग का एक भी सदस्य नहीं है।", "ਸਾਰੀਆਂ ਕਮੇਟੀਆਂ ਗਿਣੋ। ਫਿਰ ਉਹ ਘਟਾਓ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਕਿਸੇ ਲੋੜੀਂਦੇ ਵਰਗ ਦਾ ਇੱਕ ਵੀ ਮੈਂਬਰ ਨਹੀਂ ਹੈ।");
  case 161: return t("Give every category at least one seat. For each possible split choose members from all three categories and add the results.", "हर वर्ग को कम-से-कम एक सीट दें। सीटों के हर बँटवारे के लिए तीनों वर्गों से सदस्य चुनें और नतीजे जोड़ें।", "ਹਰ ਵਰਗ ਨੂੰ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਸੀਟ ਦਿਓ। ਸੀਟਾਂ ਦੀ ਹਰ ਵੰਡ ਲਈ ਤਿੰਨਾਂ ਵਰਗਾਂ ਵਿੱਚੋਂ ਮੈਂਬਰ ਚੁਣੋ ਤੇ ਨਤੀਜੇ ਜੋੜੋ।");
  case 162: return t("Choose A or B. Fill the other seats without using either name again.", "A या B में से एक चुनें। दोनों नाम हटाकर बाकी सीटें भरें।", "A ਜਾਂ B ਵਿੱਚੋਂ ਇੱਕ ਚੁਣੋ। ਦੋਵੇਂ ਨਾਂ ਹਟਾ ਕੇ ਬਾਕੀ ਸੀਟਾਂ ਭਰੋ।");
  case 164: return t("Subtract committees containing both A and B from all committees.", "कुल समितियों में से A और B दोनों वाली समितियाँ घटाएँ।", "ਕੁੱਲ ਕਮੇਟੀਆਂ ਵਿੱਚੋਂ A ਤੇ B ਦੋਵਾਂ ਵਾਲੀਆਂ ਕਮੇਟੀਆਂ ਘਟਾਓ।");
  case 165: return t("Count committees containing both A and B, then add committees containing neither.", "पहले A और B दोनों वाली समितियाँ गिनें। फिर वे जोड़ें जिनमें दोनों में से कोई नहीं है।", "ਪਹਿਲਾਂ A ਤੇ B ਦੋਵਾਂ ਵਾਲੀਆਂ ਕਮੇਟੀਆਂ ਗਿਣੋ। ਫਿਰ ਉਹ ਜੋੜੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ ਹੈ।");
  case 166: return t("The only forbidden case is selecting B without A. Subtract it from the total.", "सिर्फ़ वह स्थिति गलत है जिसमें B चुना गया है और A नहीं। ऐसे चयन कुल में से घटाएँ।", "ਸਿਰਫ਼ ਉਹ ਚੋਣ ਗ਼ਲਤ ਹੈ ਜਿਸ ਵਿੱਚ B ਚੁਣਿਆ ਹੈ ਪਰ A ਨਹੀਂ। ਅਜਿਹੀਆਂ ਚੋਣਾਂ ਕੁੱਲ ਵਿੱਚੋਂ ਘਟਾਓ।");
  case 169: return t("The required woman fills one of the women’s seats. Choose the remaining women and then the men.", "तय महिला की सीट पहले गिनें। फिर शेष महिलाओं और पुरुषों का चयन करें।", "ਤੈਅ ਔਰਤ ਦੀ ਸੀਟ ਪਹਿਲਾਂ ਗਿਣੋ। ਫਿਰ ਬਾਕੀ ਔਰਤਾਂ ਤੇ ਮਰਦਾਂ ਦੀ ਚੋਣ ਕਰੋ।");
  case 170: return t("Exclude the unavailable man before choosing the men. Fill the remaining seats with women.", "अनुपलब्ध पुरुष को हटाकर पुरुषों का चयन करें। बाकी सीटों पर महिलाएँ चुनें।", "ਗ਼ੈਰਹਾਜ਼ਰ ਮਰਦ ਨੂੰ ਹਟਾ ਕੇ ਮਰਦ ਚੁਣੋ। ਬਾਕੀ ਸੀਟਾਂ ਉੱਤੇ ਔਰਤਾਂ ਚੁਣੋ।");
  case 177: case 178: case 199: case 201: return t("Fix one position as a reference so a rotation is counted only once. Arrange the rest freely.", "घुमाने पर वही क्रम मिलता है। इसलिए एक स्थान तय करके बाकी का क्रम गिनें।", "ਘੁਮਾਉਣ ਨਾਲ ਉਹੀ ਕ੍ਰਮ ਮਿਲਦਾ ਹੈ। ਇਸ ਲਈ ਇੱਕ ਥਾਂ ਤੈਅ ਕਰ ਕੇ ਬਾਕੀਆਂ ਦਾ ਕ੍ਰਮ ਗਿਣੋ।");
  case 179: case 181: case 182: case 183: case 200: return t("Treat each group sitting together as one unit. Fix one unit in the circle, arrange the others, then count the orders inside each group.", "साथ बैठने वाले हर समूह को एक इकाई मानें। घेरे में एक इकाई तय करके बाकी को बैठाएँ। हर समूह के अंदर के क्रम भी गिनें।", "ਇਕੱਠੇ ਬੈਠਣ ਵਾਲੇ ਹਰ ਸਮੂਹ ਨੂੰ ਇੱਕ ਇਕਾਈ ਮੰਨੋ। ਘੇਰੇ ਵਿੱਚ ਇੱਕ ਇਕਾਈ ਤੈਅ ਕਰ ਕੇ ਬਾਕੀਆਂ ਨੂੰ ਬਿਠਾਓ। ਹਰ ਸਮੂਹ ਦੇ ਅੰਦਰਲੇ ਕ੍ਰਮ ਵੀ ਗਿਣੋ।");
  case 180: case 204: return t("Subtract the seatings where the entire group sits together. For those seatings arrange the group as one unit and count its internal orders.", "कुल में से वे क्रम घटाएँ जिनमें पूरा समूह साथ है। ऐसे क्रम गिनने के लिए समूह को एक इकाई मानें और अंदर के क्रम भी गिनें।", "ਕੁੱਲ ਵਿੱਚੋਂ ਉਹ ਕ੍ਰਮ ਘਟਾਓ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਪੂਰਾ ਸਮੂਹ ਇਕੱਠਾ ਹੈ। ਅਜਿਹੇ ਕ੍ਰਮ ਗਿਣਨ ਲਈ ਸਮੂਹ ਨੂੰ ਇੱਕ ਇਕਾਈ ਮੰਨੋ ਤੇ ਅੰਦਰਲੇ ਕ੍ਰਮ ਵੀ ਗਿਣੋ।");
  case 184: case 205: return t("Count seatings with the first pair together and subtract those with both pairs together. If either pair can be the one together, double the difference.", "पहली जोड़ी साथ बैठने के तरीकों में से दोनों जोड़ियाँ साथ बैठने के तरीके घटाएँ। यदि कोई भी एक जोड़ी साथ हो सकती है तो अंतर को दोगुना करें।", "ਪਹਿਲੀ ਜੋੜੀ ਇਕੱਠੀ ਬੈਠਣ ਦੇ ਤਰੀਕਿਆਂ ਵਿੱਚੋਂ ਦੋਵੇਂ ਜੋੜੀਆਂ ਇਕੱਠੀਆਂ ਬੈਠਣ ਦੇ ਤਰੀਕੇ ਘਟਾਓ। ਜੇ ਕੋਈ ਵੀ ਇੱਕ ਜੋੜੀ ਇਕੱਠੀ ਹੋ ਸਕਦੀ ਹੈ ਤਾਂ ਅੰਤਰ ਦੁੱਗਣਾ ਕਰੋ।");
  case 185: return t("Keep both pairs intact. Remove seatings where the pairs touch, then allow either order within each pair.", "दोनों जोड़ियाँ बनाए रखें। उनके पास-पास बैठने वाले क्रम हटाएँ। हर जोड़ी के अंदर दोनों क्रम गिनें।", "ਦੋਵੇਂ ਜੋੜੀਆਂ ਬਣਾਈ ਰੱਖੋ। ਉਨ੍ਹਾਂ ਦੇ ਨਾਲ-ਨਾਲ ਬੈਠਣ ਵਾਲੇ ਕ੍ਰਮ ਹਟਾਓ। ਹਰ ਜੋੜੀ ਦੇ ਅੰਦਰ ਦੋਵੇਂ ਕ੍ਰਮ ਗਿਣੋ।");
  case 186: case 187: return t("Count each pair sitting together separately. Seatings with both pairs together occur twice, so correct the overlap once.", "हर जोड़ी के साथ बैठने के तरीके अलग गिनें। दोनों जोड़ियाँ साथ होने वाले क्रम दो बार गिने गए हैं। उनका हिसाब एक बार ठीक करें।", "ਹਰ ਜੋੜੀ ਦੇ ਇਕੱਠੇ ਬੈਠਣ ਦੇ ਤਰੀਕੇ ਵੱਖਰੇ ਗਿਣੋ। ਦੋਵੇਂ ਜੋੜੀਆਂ ਇਕੱਠੀਆਂ ਹੋਣ ਵਾਲੇ ਕ੍ਰਮ ਦੋ ਵਾਰ ਗਿਣੇ ਗਏ ਹਨ। ਉਨ੍ਹਾਂ ਦਾ ਹਿਸਾਬ ਇੱਕ ਵਾਰ ਠੀਕ ਕਰੋ।");
  case 188: return t("Fix A. Put B and C on either side in either order, then seat the others.", "A को तय जगह पर बैठाएँ। दोनों ओर B और C दो तरीकों से बैठ सकते हैं। अब बाकी को बैठाएँ।", "A ਨੂੰ ਤੈਅ ਥਾਂ ਉੱਤੇ ਬਿਠਾਓ। ਦੋਵੇਂ ਪਾਸੇ B ਤੇ C ਦੋ ਤਰੀਕਿਆਂ ਨਾਲ ਬੈਠ ਸਕਦੇ ਹਨ। ਹੁਣ ਬਾਕੀਆਂ ਨੂੰ ਬਿਠਾਓ।");
  case 189: case 190: case 191: return t("Once A is fixed, the condition determines B’s seat. Arrange the remaining people.", "A की जगह तय करने पर शर्त से B की सीट तय हो जाती है। बाकी लोगों को बैठाएँ।", "A ਦੀ ਥਾਂ ਤੈਅ ਕਰਨ ਉੱਤੇ ਸ਼ਰਤ ਤੋਂ B ਦੀ ਸੀਟ ਤੈਅ ਹੋ ਜਾਂਦੀ ਹੈ। ਬਾਕੀਆਂ ਨੂੰ ਬਿਠਾਓ।");
  case 192: case 193: return t("Fix A and count the allowed seats for B clockwise. Each gives the same number of orders for everyone else.", "A को बैठाकर घड़ी की दिशा में B की मान्य सीटें गिनें। हर सीट के लिए बाकी लोगों के उतने ही क्रम हैं।", "A ਨੂੰ ਬਿਠਾ ਕੇ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ B ਦੀਆਂ ਮਨਜ਼ੂਰ ਸੀਟਾਂ ਗਿਣੋ। ਹਰ ਸੀਟ ਲਈ ਬਾਕੀਆਂ ਦੇ ਉੱਨੇ ਹੀ ਕ੍ਰਮ ਹਨ।");
  case 194: case 195: return t("Fix A. Of the equally likely orders of the other named people, only one has the required clockwise order.", "A की जगह तय करें। बाकी नामित लोगों के सभी आपसी क्रम बराबर बार आते हैं। इनमें से केवल एक सही है।", "A ਦੀ ਥਾਂ ਤੈਅ ਕਰੋ। ਬਾਕੀ ਦਿੱਤੇ ਲੋਕਾਂ ਦੇ ਸਾਰੇ ਆਪਸੀ ਕ੍ਰਮ ਬਰਾਬਰ ਵਾਰ ਆਉਂਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਸਹੀ ਹੈ।");
  case 196: case 197: case 198: return t("Seat the unrestricted group in a circle first. Place the others in distinct gaps. A circle has one gap per seated person.", "पहले उस समूह को घेरे में बैठाएँ जिस पर रोक नहीं है। जितने लोग बैठे हैं उतने ही अंतराल हैं। बाकी लोगों को अलग-अलग अंतराल में बैठाएँ।", "ਪਹਿਲਾਂ ਉਸ ਸਮੂਹ ਨੂੰ ਘੇਰੇ ਵਿੱਚ ਬਿਠਾਓ ਜਿਸ ਉੱਤੇ ਰੋਕ ਨਹੀਂ। ਜਿੰਨੇ ਲੋਕ ਬੈਠੇ ਹਨ ਉੱਨੀਆਂ ਹੀ ਵਿੱਥਾਂ ਹਨ। ਬਾਕੀਆਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਵਿੱਥਾਂ ਵਿੱਚ ਬਿਠਾਓ।");
  case 202: case 208: return t("Fix one position to remove rotations. Reversing the order gives the same result, so divide by two.", "घुमाव की पुनरावृत्ति हटाने के लिए एक स्थान तय करें। उलटा क्रम भी वही है, इसलिए दो से भाग दें।", "ਘੁਮਾਏ ਹੋਏ ਕ੍ਰਮ ਇੱਕ ਵਾਰ ਗਿਣਨ ਲਈ ਇੱਕ ਥਾਂ ਤੈਅ ਕਰੋ। ਉਲਟਾ ਕ੍ਰਮ ਵੀ ਉਹੀ ਹੈ, ਇਸ ਲਈ ਦੋ ਨਾਲ ਭਾਗ ਦਿਓ।");
  case 203: return t("Keep the two beads together in either order. Arrange the units in a circle and divide by two for mirror images.", "दोनों मोतियों को दोनों संभव क्रमों में साथ रखें। इकाइयों का गोल क्रम गिनें और उलटे क्रम के लिए दो से भाग दें।", "ਦੋਵੇਂ ਮੋਤੀ ਦੋਵਾਂ ਸੰਭਵ ਕ੍ਰਮਾਂ ਵਿੱਚ ਇਕੱਠੇ ਰੱਖੋ। ਇਕਾਈਆਂ ਦਾ ਗੋਲ ਕ੍ਰਮ ਗਿਣੋ ਤੇ ਉਲਟੇ ਕ੍ਰਮ ਲਈ ਦੋ ਨਾਲ ਭਾਗ ਦਿਓ।");
  case 206: case 207: case 252: return t("Select the remaining items first. Fix one item in the circle and arrange the others. Divide by two only if turning the ring over gives the same design.", "पहले बची वस्तुएँ चुनें। घेरे में एक वस्तु तय करके बाकी को सजाएँ। केवल तभी दो से भाग दें जब पलटने पर डिज़ाइन वही माना जाए।", "ਪਹਿਲਾਂ ਬਾਕੀ ਵਸਤੂਆਂ ਚੁਣੋ। ਘੇਰੇ ਵਿੱਚ ਇੱਕ ਵਸਤੂ ਤੈਅ ਕਰ ਕੇ ਬਾਕੀ ਸਜਾਓ। ਸਿਰਫ਼ ਉਦੋਂ ਦੋ ਨਾਲ ਭਾਗ ਦਿਓ ਜਦੋਂ ਪਲਟਣ ਉੱਤੇ ਡਿਜ਼ਾਈਨ ਉਹੀ ਮੰਨਿਆ ਜਾਵੇ।");
  case 209: case 210: case 211: case 212: case 213: case 214: case 223: return t("Line everyone up and split the row into the required sizes. Ignore order within each group. Equal-sized groups can also swap if they have no names.", "सबको पंक्ति में रखकर तय आकार के समूह बनाएँ। समूह के अंदर का क्रम नहीं गिनते। समान आकार के बिना नाम वाले समूहों की अदला-बदली भी हटा दें।", "ਸਭ ਨੂੰ ਕਤਾਰ ਵਿੱਚ ਰੱਖ ਕੇ ਤੈਅ ਆਕਾਰ ਦੇ ਸਮੂਹ ਬਣਾਓ। ਸਮੂਹ ਦੇ ਅੰਦਰ ਦਾ ਕ੍ਰਮ ਨਹੀਂ ਗਿਣਦੇ। ਬਰਾਬਰ ਆਕਾਰ ਦੇ ਬਿਨਾਂ ਨਾਂ ਵਾਲੇ ਸਮੂਹਾਂ ਦੀ ਅਦਲਾ-ਬਦਲੀ ਵੀ ਹਟਾਓ।");
  case 215: case 216: case 217: case 218: return t("Count all divisions. Once the first person is placed, compare the free places in that group with all free places. This gives the fraction of divisions with the two together.", "सभी बँटवारे गिनें। पहले व्यक्ति को रखने के बाद उसके समूह की खाली सीटों को कुल खाली सीटों से भाग दें। इतने हिस्से में दोनों साथ होंगे।", "ਸਾਰੀਆਂ ਵੰਡਾਂ ਗਿਣੋ। ਪਹਿਲੇ ਵਿਅਕਤੀ ਨੂੰ ਰੱਖ ਕੇ ਉਸ ਦੇ ਸਮੂਹ ਦੀਆਂ ਖਾਲੀ ਸੀਟਾਂ ਨੂੰ ਕੁੱਲ ਖਾਲੀ ਸੀਟਾਂ ਨਾਲ ਭਾਗ ਦਿਓ। ਇੰਨੇ ਹਿੱਸੇ ਵਿੱਚ ਦੋਵੇਂ ਇਕੱਠੇ ਹੋਣਗੇ।");
  case 219: case 240: return t("Every document can go into any folder, regardless of where the others go. Multiply the number of choices once per document.", "हर दस्तावेज़ किसी भी फ़ोल्डर में जा सकता है। हर दस्तावेज़ के लिए विकल्पों की संख्या का गुणा करें।", "ਹਰ ਦਸਤਾਵੇਜ਼ ਕਿਸੇ ਵੀ ਫੋਲਡਰ ਵਿੱਚ ਜਾ ਸਕਦਾ ਹੈ। ਹਰ ਦਸਤਾਵੇਜ਼ ਲਈ ਚੋਣਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਗੁਣਾ ਕਰੋ।");
  case 220: case 221: case 222: case 225: return t("Count all assignments to the chosen destinations. Subtract those leaving one unused, add back those leaving two unused and continue alternating.", "पहले बाँटने के सभी तरीके गिनें। एक जगह खाली रखने के तरीके घटाएँ, दो खाली रखने के तरीके जोड़ें और इसी तरह आगे बढ़ें।", "ਪਹਿਲਾਂ ਵੰਡ ਦੇ ਸਾਰੇ ਤਰੀਕੇ ਗਿਣੋ। ਇੱਕ ਥਾਂ ਖਾਲੀ ਰੱਖਣ ਦੇ ਤਰੀਕੇ ਘਟਾਓ, ਦੋ ਖਾਲੀ ਰੱਖਣ ਦੇ ਤਰੀਕੇ ਜੋੜੋ ਤੇ ਇਸੇ ਤਰ੍ਹਾਂ ਅੱਗੇ ਵਧੋ।");
  case 224: return t("Choose the books for the first shelf. Each remaining book can go on any other shelf.", "पहली शेल्फ़ की किताबें चुनें। हर बची किताब किसी भी दूसरी शेल्फ़ पर जा सकती है।", "ਪਹਿਲੀ ਸ਼ੈਲਫ਼ ਦੀਆਂ ਕਿਤਾਬਾਂ ਚੁਣੋ। ਹਰੇਕ ਬਚੀ ਕਿਤਾਬ ਕਿਸੇ ਹੋਰ ਸ਼ੈਲਫ਼ ਉੱਤੇ ਰੱਖ ਸਕਦੇ ਹੋ।");
  case 226: case 227: case 228: return t("Add one item at a time. It can join any existing group or form a new group by itself. Each row below counts divisions into one group, two groups and so on.", "एक बार में एक सदस्य जोड़ें। वह किसी पुराने समूह में जा सकता है या अकेला नया समूह बना सकता है। हर पंक्ति में एक, दो और आगे के समूहों की गिनती है।", "ਇੱਕ ਵਾਰ ਵਿੱਚ ਇੱਕ ਮੈਂਬਰ ਜੋੜੋ। ਉਹ ਕਿਸੇ ਪੁਰਾਣੇ ਸਮੂਹ ਵਿੱਚ ਜਾ ਸਕਦਾ ਹੈ ਜਾਂ ਇਕੱਲਾ ਨਵਾਂ ਸਮੂਹ ਬਣਾ ਸਕਦਾ ਹੈ। ਹਰ ਕਤਾਰ ਵਿੱਚ ਇੱਕ, ਦੋ ਤੇ ਅੱਗੇ ਦੇ ਸਮੂਹਾਂ ਦੀ ਗਿਣਤੀ ਹੈ।");
  case 229: case 241: return t("Line up the identical balls and insert dividers between boxes. Consecutive dividers allow empty boxes. Choose the divider positions.", "एक जैसी वस्तुओं को पंक्ति में रखें। डिब्बों के हिस्से अलग करने के लिए विभाजक लगाएँ। दो विभाजक साथ हों तो बीच का डिब्बा खाली है। विभाजकों के स्थान चुनें।", "ਇੱਕੋ ਜਿਹੀਆਂ ਵਸਤੂਆਂ ਕਤਾਰ ਵਿੱਚ ਰੱਖੋ। ਡੱਬਿਆਂ ਦੇ ਹਿੱਸੇ ਵੱਖ ਕਰਨ ਲਈ ਨਿਸ਼ਾਨ ਲਾਓ। ਦੋ ਨਿਸ਼ਾਨ ਇਕੱਠੇ ਹੋਣ ਤਾਂ ਵਿਚਕਾਰਲਾ ਡੱਬਾ ਖਾਲੀ ਹੈ। ਨਿਸ਼ਾਨਾਂ ਦੀਆਂ ਥਾਵਾਂ ਚੁਣੋ।");
  case 230: case 231: return t("Choose which recipients get a share if needed. To keep every share positive, put dividers only in the gaps between consecutive items.", "ज़रूरत हो तो पहले पाने वालों को चुनें। हर हिस्से में कुछ रखने के लिए केवल दो वस्तुओं के बीच की खाली जगहों पर बाँटें।", "ਲੋੜ ਹੋਵੇ ਤਾਂ ਪਹਿਲਾਂ ਲੈਣ ਵਾਲੇ ਚੁਣੋ। ਹਰ ਹਿੱਸੇ ਵਿੱਚ ਕੁਝ ਰੱਖਣ ਲਈ ਸਿਰਫ਼ ਦੋ ਵਸਤੂਆਂ ਵਿਚਕਾਰਲੀਆਂ ਵਿੱਥਾਂ ਉੱਤੇ ਵੰਡੋ।");
  case 232: return t("Count all distributions allowing empty bags. Subtract the ones with a ball in every bag.", "खाली थैलों की अनुमति देकर सभी तरीके गिनें। वे तरीके घटाएँ जिनमें हर थैले में गेंद है।", "ਖਾਲੀ ਥੈਲਿਆਂ ਦੀ ਆਗਿਆ ਦੇ ਕੇ ਸਾਰੇ ਤਰੀਕੇ ਗਿਣੋ। ਉਹ ਤਰੀਕੇ ਘਟਾਓ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਹਰ ਥੈਲੇ ਵਿੱਚ ਗੇਂਦ ਹੈ।");
  case 233: case 234: case 235: return t("Give each person the required minimum first. Divide what remains freely, allowing a person to get nothing extra.", "पहले हर व्यक्ति को उसका तय न्यूनतम हिस्सा दें। बची वस्तुएँ बाँटें। किसी को अतिरिक्त वस्तु न भी मिले तो चलेगा।", "ਪਹਿਲਾਂ ਹਰ ਵਿਅਕਤੀ ਨੂੰ ਉਸ ਦਾ ਘੱਟੋ-ਘੱਟ ਹਿੱਸਾ ਦਿਓ। ਬਾਕੀ ਵਸਤੂਆਂ ਵੰਡੋ। ਕਿਸੇ ਨੂੰ ਵਾਧੂ ਵਸਤੂ ਨਾ ਵੀ ਮਿਲੇ ਤਾਂ ਚੱਲੇਗਾ।");
  case 236: case 262: case 263: case 264: return t("Try each permitted quantity in the first container. Count the ways to share the rest among the other containers within their capacities.", "पहले डिब्बे की हर संभव संख्या लें। बाकी वस्तुएँ दूसरे डिब्बों में बाँटें। केवल शर्त पूरी करने वाले बँटवारे गिनें।", "ਪਹਿਲੇ ਡੱਬੇ ਦੀ ਹਰ ਸੰਭਵ ਗਿਣਤੀ ਲਓ। ਬਾਕੀ ਵਸਤੂਆਂ ਹੋਰ ਡੱਬਿਆਂ ਵਿੱਚ ਵੰਡੋ। ਸਿਰਫ਼ ਸ਼ਰਤ ਪੂਰੀ ਕਰਨ ਵਾਲੀਆਂ ਵੰਡਾਂ ਗਿਣੋ।");
  case 237: case 238: return t("The boxes are identical. Write the non-empty shares from smallest to largest so that each division is counted once.", "डिब्बे एक जैसे हैं। भरे डिब्बों की संख्याएँ छोटे से बड़े क्रम में लिखें ताकि हर बँटवारा एक बार गिना जाए।", "ਡੱਬੇ ਇੱਕੋ ਜਿਹੇ ਹਨ। ਭਰੇ ਡੱਬਿਆਂ ਦੀਆਂ ਗਿਣਤੀਆਂ ਛੋਟੇ ਤੋਂ ਵੱਡੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ ਤਾਂ ਜੋ ਹਰ ਵੰਡ ਇੱਕ ਵਾਰ ਗਿਣੀ ਜਾਵੇ।");
  case 239: return t("Choose half the people. The rest form the other group. Each division is counted twice because either group could be chosen first.", "आधे लोग चुनें। बाकी लोग दूसरा समूह बनाते हैं। कोई भी समूह पहले चुन सकते हैं, इसलिए हर बँटवारा दो बार गिना गया है।", "ਅੱਧੇ ਲੋਕ ਚੁਣੋ। ਬਾਕੀ ਦੂਜਾ ਸਮੂਹ ਬਣਾਉਂਦੇ ਹਨ। ਕੋਈ ਵੀ ਸਮੂਹ ਪਹਿਲਾਂ ਚੁਣ ਸਕਦੇ ਹੋ, ਇਸ ਲਈ ਹਰ ਵੰਡ ਦੋ ਵਾਰ ਗਿਣੀ ਗਈ ਹੈ।");
  case 242: case 245: return t("Form the committee first. Any member can be chairperson and any remaining member can be secretary.", "पहले समिति चुनें। कोई भी सदस्य अध्यक्ष और बाकी में से कोई भी सचिव बन सकता है।", "ਪਹਿਲਾਂ ਕਮੇਟੀ ਚੁਣੋ। ਕੋਈ ਵੀ ਮੈਂਬਰ ਪ੍ਰਧਾਨ ਤੇ ਬਾਕੀਆਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਸਕੱਤਰ ਬਣ ਸਕਦਾ ਹੈ।");
  case 243: return t("Choose the committee. Pick the chairperson from the selected women and the secretary from all remaining members.", "समिति चुनें। चुनी हुई महिलाओं में से अध्यक्ष और बाकी सभी सदस्यों में से सचिव चुनें।", "ਕਮੇਟੀ ਚੁਣੋ। ਚੁਣੀਆਂ ਔਰਤਾਂ ਵਿੱਚੋਂ ਪ੍ਰਧਾਨ ਅਤੇ ਬਾਕੀ ਸਾਰੇ ਮੈਂਬਰਾਂ ਵਿੱਚੋਂ ਸਕੱਤਰ ਚੁਣੋ।");
  case 244: case 246: return t("Choose the women and men first. Fill each post from the eligible members, removing each person once appointed.", "पहले महिलाएँ और पुरुष चुनें। हर पद के लिए योग्य सदस्यों में से चुनें। जिसे पद मिल गया उसे दोबारा न चुनें।", "ਪਹਿਲਾਂ ਔਰਤਾਂ ਤੇ ਮਰਦ ਚੁਣੋ। ਹਰ ਅਹੁਦੇ ਲਈ ਯੋਗ ਮੈਂਬਰਾਂ ਵਿੱਚੋਂ ਚੁਣੋ। ਜਿਸ ਨੂੰ ਅਹੁਦਾ ਮਿਲ ਗਿਆ ਉਸ ਨੂੰ ਮੁੜ ਨਾ ਚੁਣੋ।");
  case 247: case 248: case 249: return t("Choose the group under the given condition. Each group can be arranged in every possible order.", "शर्त के अनुसार समूह चुनें। फिर चुने हुए सभी लोगों के पंक्ति में खड़े होने के क्रम गिनें।", "ਸ਼ਰਤ ਅਨੁਸਾਰ ਸਮੂਹ ਚੁਣੋ। ਫਿਰ ਚੁਣੇ ਹੋਏ ਸਾਰੇ ਲੋਕਾਂ ਦੇ ਕਤਾਰ ਵਿੱਚ ਖੜ੍ਹੇ ਹੋਣ ਦੇ ਕ੍ਰਮ ਗਿਣੋ।");
  case 250: return t("Choose women and men separately. Fix one member’s seat to avoid counting rotations twice, then arrange the rest.", "महिलाओं और पुरुषों को अलग-अलग चुनें। घुमाव से वही क्रम फिर न गिनें, इसलिए एक सीट तय करके बाकी लोगों को बैठाएँ।", "ਔਰਤਾਂ ਤੇ ਮਰਦ ਵੱਖਰੇ ਚੁਣੋ। ਘੁਮਾਉਣ ਨਾਲ ਉਹੀ ਕ੍ਰਮ ਮੁੜ ਨਾ ਗਿਣੀਏ, ਇਸ ਲਈ ਇੱਕ ਸੀਟ ਤੈਅ ਕਰ ਕੇ ਬਾਕੀਆਂ ਨੂੰ ਬਿਠਾਓ।");
  case 251: return t("Select the remaining members. Fix the compulsory pair together at the table in either order. Seat everyone else around them.", "बाकी सदस्य चुनें। तय जोड़ी को दोनों संभव क्रमों में साथ बैठाएँ। फिर बाकी सदस्यों को उनके आसपास बैठाएँ।", "ਬਾਕੀ ਮੈਂਬਰ ਚੁਣੋ। ਤੈਅ ਜੋੜੀ ਨੂੰ ਦੋਵਾਂ ਸੰਭਵ ਕ੍ਰਮਾਂ ਵਿੱਚ ਇਕੱਠੇ ਬਿਠਾਓ। ਫਿਰ ਬਾਕੀ ਮੈਂਬਰਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੁਆਲੇ ਬਿਠਾਓ।");
  case 258: case 259: case 260: case 261: return t("Choose the positions of the rightward moves. The remaining moves go up. For a route through a given point multiply the counts before and after that point.", "दाईं ओर जाने वाले कदमों की जगहें चुनें। बाकी कदम ऊपर जाते हैं। किसी बिंदु से होकर जाने के लिए उससे पहले और बाद के रास्तों की संख्या का गुणा करें।", "ਸੱਜੇ ਪਾਸੇ ਜਾਣ ਵਾਲੇ ਕਦਮਾਂ ਦੀਆਂ ਥਾਵਾਂ ਚੁਣੋ। ਬਾਕੀ ਕਦਮ ਉੱਪਰ ਜਾਂਦੇ ਹਨ। ਕਿਸੇ ਬਿੰਦੂ ਰਾਹੀਂ ਜਾਣ ਲਈ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਤੇ ਬਾਅਦ ਦੇ ਰਸਤਿਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਗੁਣਾ ਕਰੋ।");
  case 265: case 266: return t("Distribute each colour separately and multiply the counts. When all boxes must be used, subtract cases with an empty box and correct for overlaps.", "हर रंग को अलग बाँटकर दोनों गिनतियों का गुणा करें। यदि हर डिब्बा भरना है तो खाली डिब्बे वाले तरीके घटाएँ और दो बार घटे तरीके वापस जोड़ें।", "ਹਰ ਰੰਗ ਨੂੰ ਵੱਖਰਾ ਵੰਡ ਕੇ ਦੋਵਾਂ ਗਿਣਤੀਆਂ ਦਾ ਗੁਣਾ ਕਰੋ। ਜੇ ਹਰ ਡੱਬਾ ਭਰਨਾ ਹੈ ਤਾਂ ਖਾਲੀ ਡੱਬੇ ਵਾਲੇ ਤਰੀਕੇ ਘਟਾਓ ਤੇ ਦੋ ਵਾਰ ਘਟੇ ਤਰੀਕੇ ਮੁੜ ਜੋੜੋ।");
  case 267: case 268: case 269: return t("Form the teams first. In each team any one member can be captain. Multiply by the number of choices for each captain.", "पहले टीमें बनाएँ। हर टीम का कोई भी सदस्य कप्तान हो सकता है। हर टीम में कप्तान के विकल्पों की संख्या से गुणा करें।", "ਪਹਿਲਾਂ ਟੀਮਾਂ ਬਣਾਓ। ਹਰ ਟੀਮ ਦਾ ਕੋਈ ਵੀ ਮੈਂਬਰ ਕਪਤਾਨ ਹੋ ਸਕਦਾ ਹੈ। ਹਰ ਟੀਮ ਵਿੱਚ ਕਪਤਾਨ ਦੀਆਂ ਚੋਣਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ।");
  default: return "";
  }
}
const fact=(n:number):number=> n<=1?1:n*fact(n-1);
const choose=(n:number,k:number)=>k<0||k>n?0:fact(n)/fact(k)/fact(n-k);
const C=(n:number,k:number)=>"\\binom{"+n+"}{"+k+"}";
const M=(s:string)=>"\\("+s+"\\)";
const X=" \\times ";
const range=(lo:number,hi:number)=>Array.from({length:hi-lo+1},(_,j)=>lo+j);
const product=(xs:number[])=>xs.reduce((a,b)=>a*b,1);
const sum=(xs:number[])=>xs.reduce((a,b)=>a+b,0);
const nums=(s:string)=>(s.match(/\d+/g)??[]).map(Number);

export function advancedReview(id:number,lang:Lang,original:string,explanation:string,answer:string) {
  const t:Translate=(en,hi,pa)=>lang==="en"?en:lang==="hi"?hi:pa;
  const intro=idea(id,t);
  const shortcut=explanation.split("⚡")[1]?.split("⚠")[0];
  if (!intro || !shortcut) return null;
  // The audited shortcut carries the same symbolic equation across locales.
  // Avoid the separate rendered arithmetic text, which can concatenate factors.
  const formulas=Array.from(shortcut.matchAll(/\$+([^$]+)\$+/g),m=>m[1]);
  let equation=formulas[formulas.length-1];
  if (!equation) return null;
  const expected=nums(answer.replace(/,/g,""))[0];
  const values=nums(original);
  const [a,b,c,d,e,f,g,h]=values;
  const steps=[intro];
  if(id===163) steps[0]=t("Subtract the committees containing neither A nor B from the total.","सभी समितियों में से वे घटाएँ जिनमें न A है न B।","ਸਾਰੀਆਂ ਕਮੇਟੀਆਂ ਵਿੱਚੋਂ ਉਹ ਘਟਾਓ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਨਾ A ਹੈ ਨਾ B।");
  if(id===222) steps.push(t("Subtract the assignments using every laboratory from the total.","कुल तरीकों में से वे घटाएँ जिनमें हर प्रयोगशाला को नमूना मिलता है।","ਕੁੱਲ ਤਰੀਕਿਆਂ ਵਿੱਚੋਂ ਉਹ ਘਟਾਓ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਹਰ ਪ੍ਰਯੋਗਸ਼ਾਲਾ ਨੂੰ ਨਮੂਨਾ ਮਿਲਦਾ ਹੈ।"));
  if(id===216||id===218) steps.push(t("Subtract the divisions that keep the pair together.","दोनों को साथ रखने वाले तरीके कुल में से घटाएँ।","ਦੋਵਾਂ ਨੂੰ ਇਕੱਠੇ ਰੱਖਣ ਵਾਲੇ ਤਰੀਕੇ ਕੁੱਲ ਵਿੱਚੋਂ ਘਟਾਓ।"));
  if(id===118) steps.push(t("Try the allowed group sizes. A group of k books leaves the following number of units.","दिए गए मान जाँचें। k किताबों का समूह बनाने पर इकाइयों की संख्या होगी","ਦਿੱਤੇ ਮੁੱਲ ਜਾਂਚੋ। k ਕਿਤਾਬਾਂ ਦਾ ਸਮੂਹ ਬਣਾਉਣ ਨਾਲ ਇਕਾਈਆਂ ਦੀ ਗਿਣਤੀ ਹੋਵੇਗੀ"),M("8-k+1=9-k"));
  if(id===138) steps.push(M(a+" - "+b+" = "+(a-b)));
  const add=(s:string)=>steps.push(M(s));
  let computed:number|undefined;
  const total=(terms:number[])=>{ computed=sum(terms); equation=terms.join(" + ")+" = "+computed; };
  const split=(size:number,u:number,v:number,lo:number,hi:number)=>{
    const terms=range(Math.max(lo,size-v),Math.min(hi,size,u)).map(k=>{
      const x=choose(u,k)*choose(v,size-k);
      add(C(u,k)+X+C(v,size-k)+" = "+x);
      return x;
    });
    total(terms);
  };
  if (id===138||id===139||id===142||id===145||id===146) {
    const distances=id===139?range(b+1,a-1):id===145?range(1,b+1):[id===142?expected+1:b];
    const left=distances.map(k=>a-k);
    const orders=id===146?1:2;
    if(id===142) add(b+" \\div "+(a-2)+"! \\div 2 = "+left[0]+",\\quad d = "+a+" - "+left[0]+" - 1");
    else add((orders===2?"2("+left.join(" + ")+")":a+" - "+b)+" = "+orders*sum(left));
  }
  if(id===147){
    const odd=Math.ceil(a/2),even=a-odd;
    total(range(b,c).map(k=>{
      const count=choose(c,k)*choose(odd,k)*fact(k)*choose(even,c-k)*fact(c-k)*fact(a-c);
      add(C(c,k)+X+C(odd,k)+X+k+"!"+X+C(even,c-k)+X+(c-k)+"!"+X+(a-c)+"! = "+count);
      return count;
    }));
  }
  if(id===155) split(a,b,c,Math.floor(a/2)+1,a);
  if(id===156) split(a,b,c,d,a);
  if(id===157) split(a,b,c,0,d);
  if(id===161){
    const terms:number[]=[];
    for(let i=1;i<=b;i++) for(let j=1;j<=c;j++){
      const k=a-i-j;
      if(k<1||k>d)continue;
      const x=choose(b,i)*choose(c,j)*choose(d,k);
      add(C(b,i)+X+C(c,j)+X+C(d,k)+" = "+x);
      terms.push(x);
    }
    total(terms);
  }
  if(id===165){
    steps.length=1;
    add(C(b-2,a-2)+" + "+C(b-2,a));
    total([choose(b-2,a-2),choose(b-2,a)]);
  }
  if(id===167) split(c,b,a-b,0,d);
  if(id===173||id===174) split(c,b,a-b,d,id===173?c:e);
  if(id===175||id===176) split(a,b,c,d,id===175?a-e:e);
  if(id===171) equation+="\\quad\\Rightarrow n = "+(expected-1)+" + 1 = "+expected;
  if(id===172) {add(d+" \\div "+C(b,a-c)+" = "+choose(expected,c)); equation+="\\quad\\Rightarrow a = "+expected;}
  if(id===199||id===200) equation+="\\quad\\Rightarrow n = "+expected;
  if(id===180||id===204) {
    const k=id===180?2:b;
    add((a-1)+"! = "+fact(a-1)+",\\quad "+(a-k)+"!"+X+k+"! = "+fact(a-k)*fact(k));
  }
  if([184,186,187,205].includes(id)) {
    add("2"+X+(a-2)+"! = "+2*fact(a-2)+",\\quad 4"+X+(a-3)+"! = "+4*fact(a-3));
  }
  if(id===185) add((a-3)+"! = "+fact(a-3)+",\\quad 2"+X+(a-4)+"! = "+2*fact(a-4));
  if(id>=215&&id<=218) {
    const all=fact(a)/fact(c)**b/(id>=217?fact(b):1);
    const together=all*(c-1)/(a-1);
    add("\\frac{"+a+"!}{("+c+"!)^{"+b+"}"+(id>=217?X+b+"!":"")+"} = "+all);
    if(id%2===0) add(all+X+"\\frac{"+(c-1)+"}{"+(a-1)+"} = "+together);
    computed=id%2===0?all-together:together;
  }
  if([220,221,222,225].includes(id)){
    const boxes=id===221?c:id===225?b-1:b, items=id===225?a-d:a;
    const pieces=range(0,boxes-1).map(j=>choose(boxes,j)*(boxes-j)**items);
    const used=sum(pieces.map((x,j)=>j%2?-x:x));
    if(id===221) steps.unshift(t("Choose the cabinets to use.","उपयोग की जाने वाली अलमारियाँ चुनें।","ਵਰਤੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਅਲਮਾਰੀਆਂ ਚੁਣੋ।"),M(C(b,c)+" = "+choose(b,c)));
    if(id===225) steps.unshift(t("Choose the applications for the first desk.","पहली मेज़ के आवेदन चुनें।","ਪਹਿਲੇ ਮੇਜ਼ ਦੀਆਂ ਅਰਜ਼ੀਆਂ ਚੁਣੋ।"),M(C(a,d)+" = "+choose(a,d)));
    const expansion=pieces.map((_,j)=>(!j?"":j%2?" - ":" + ")+(j?C(boxes,j)+X:"")+(boxes-j)+"^{"+items+"}").join("")+" = "+used;
    if(id!==220)add(expansion);
    computed=id===222?b**a-used:id===221?choose(b,c)*used:id===225?choose(a,d)*used:used;
    equation=id===220?expansion:(id===222?b+"^{"+a+"} - ":String(id===221?choose(b,c):choose(a,d))+X)+used+" = "+computed;
  }
  if(id>=226&&id<=228) {
    let row=[1];
    for(let n=1;n<=a;n++){
      row=[0,...range(1,Math.min(n,b??a)).map(k=>row[k-1]+k*(row[k]??0))];
      add(n+"\\longrightarrow "+row.slice(1).join(",\\;"));
    }
    if(id===226){computed=row[b];equation="S("+a+","+b+") = "+computed;}
    else total(row.slice(1));
  }
  if(id===233||id===234||id===235) add(a+" - "+(id===233?b+X+c:id===234?c:c+" - "+(b-1))+" = "+(a-(id===233?b*c:id===234?c:c+b-1)));
  if(id===236||id===262||id===263||id===264){
    const min=id===263?[b,c,d]:Array(id===236?b:3).fill(0);
    const max=id===263?[e,f,g]:id===236?Array(b).fill(c):[b,c,d];
    const parts:number[]=[];
    const visit=(i:number,left:number,den:number):number=>{
      if(i===max.length)return left===0?(id===264?fact(a)/den:1):0;
      return sum(range(min[i],Math.min(max[i],left)).map(x=>visit(i+1,left-x,den*fact(x))));
    };
    if(id===264) steps.push(t("For each split, choose which parcels go into each box.","हर बँटवारे के लिए चुनें कि कौन से पार्सल किस डिब्बे में जाएँगे।","ਹਰ ਵੰਡ ਲਈ ਚੁਣੋ ਕਿ ਕਿਹੜੇ ਪਾਰਸਲ ਕਿਹੜੇ ਡੱਬੇ ਵਿੱਚ ਜਾਣਗੇ।"),M(a+"!/(x!y!z!)"));
    for(const x of range(min[0],max[0])){
      const n=visit(1,a-x,fact(x));
      if(n){parts.push(n);add("x_1="+x+"\\quad\\Rightarrow\\quad "+n);}
    }
    total(parts);
  }
  if(id===237||id===238){
    const partitions=(n:number,k:number,lo:number):string[]=>{
      if(k===1)return n>=lo?[String(n)]:[];
      return range(lo,Math.floor(n/k)).flatMap(x=>partitions(n-x,k-1,x).map(rest=>x+"+"+rest));
    };
    const counts=range(id===237?b:1,b).map(k=>{
      const ps=partitions(a,k,1);
      steps.push(ps.map(M).join(", "));
      return ps.length;
    });
    total(counts);
    if(id===237) equation="p_{"+b+"}("+a+") = "+counts[0];
  }
  if(id>=242&&id<=246){
    const pairs=Array.from(equation.matchAll(/\\binom\{(\d+)\}\{(\d+)\}/g),m=>[Number(m[1]),Number(m[2])]);
    if(pairs.length!==(id===245?1:2))return null;
    const w=pairs[0][1],m=pairs[1]?.[1]??0,size=id===245?w+1:w+m;
    const roles=id===243?[w,size-1]:id===244?[w,m]:id===246?[w,w-1,m]:[size,size-1];
    const factors=[...pairs.map(([n,k])=>choose(n,k)),...roles];
    add(pairs.map(([n,k])=>C(n,k)).join(X)+X+roles.join(X));
    computed=product(factors);
    equation=factors.join(X)+" = "+computed;
  }
  if(id===260)steps.push(t("Subtract paths through the forbidden point from the total.","कुल रास्तों में से दिए बिंदु से गुज़रने वाले रास्ते घटाएँ।","ਕੁੱਲ ਰਸਤਿਆਂ ਵਿੱਚੋਂ ਦਿੱਤੇ ਬਿੰਦੂ ਰਾਹੀਂ ਜਾਣ ਵਾਲੇ ਰਸਤੇ ਘਟਾਓ।"));
  if(id===261){
    const path=(x:number,y:number)=>C(x+y,x);
    const through=(x:number,y:number)=>choose(x+y,x)*choose(c+d-x-y,c-x);
    const both=choose(e+f,e)*choose(g+h-e-f,g-e)*choose(c+d-g-h,c-g);
    add(path(e,f)+X+path(c-e,d-f)+" = "+through(e,f));
    add(path(g,h)+X+path(c-g,d-h)+" = "+through(g,h));
    steps.push(t("Paths through both points were counted twice. Subtract them once.","दोनों बिंदुओं से गुज़रने वाले रास्ते दो बार गिने गए। उन्हें एक बार घटाएँ।","ਦੋਵਾਂ ਬਿੰਦੂਆਂ ਰਾਹੀਂ ਜਾਣ ਵਾਲੇ ਰਸਤੇ ਦੋ ਵਾਰ ਗਿਣੇ ਗਏ। ਉਨ੍ਹਾਂ ਨੂੰ ਇੱਕ ਵਾਰ ਘਟਾਓ।"));
    add(path(e,f)+X+path(g-e,h-f)+X+path(c-g,d-h)+" = "+both);
    computed=through(e,f)+through(g,h)-both;
    equation=through(e,f)+" + "+through(g,h)+" - "+both+" = "+computed;
  }
  if(id===266) {
    const parts=range(0,c-1).map(j=>choose(c,j)*choose(a+c-j-1,c-j-1)*choose(b+c-j-1,c-j-1));
    add(C(a+c-1,c-1)+X+C(b+c-1,c-1)+" = "+parts[0]);
    for(let j=1;j<c;j++) add(C(c,j)+X+C(a+c-j-1,c-j-1)+X+C(b+c-j-1,c-j-1)+" = "+parts[j]);
    computed=sum(parts.map((x,j)=>j%2?-x:x));
    equation=parts.map((x,j)=>(!j?"":j%2?" - ":" + ")+x).join("")+" = "+computed;
  }
  if(computed!==undefined&&computed!==expected)return null;
  if(nums(equation).at(-1)!==expected)return null;
  add(equation);
  let stem=lang==="en"?original.replace(/\b1 people\b/g,"1 person").replace("must stand at either end","must sit at either end").replace("must not sit next to each other","must not be next to each other").replace("The others may receive none?","The others may receive none."):original;
  if(id===141) stem=t(
    `A row of ${a} people includes ${c} designated people. How many arrangements have exactly ${b} of these people in odd-numbered positions?`,
    `${a} व्यक्तियों की पंक्ति में ${c} व्यक्ति चुने गए हैं। पंक्ति कितने तरीकों से बन सकती है यदि चुने गए व्यक्तियों में से ठीक ${b} ${b===1?"व्यक्ति विषम स्थान पर हो":"व्यक्ति विषम स्थानों पर हों"}?`,
    `${a} ਵਿਅਕਤੀਆਂ ਦੀ ਕਤਾਰ ਵਿੱਚ ${c} ਵਿਅਕਤੀ ਚੁਣੇ ਗਏ ਹਨ। ਕਤਾਰ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਬਣ ਸਕਦੀ ਹੈ ਜੇ ਚੁਣੇ ਗਏ ਵਿਅਕਤੀਆਂ ਵਿੱਚੋਂ ਠੀਕ ${b} ${b===1?"ਵਿਅਕਤੀ ਟਾਂਕ ਥਾਂ ਉੱਤੇ ਹੋਵੇ":"ਵਿਅਕਤੀ ਟਾਂਕ ਥਾਵਾਂ ਉੱਤੇ ਹੋਣ"}?`);
  if(id===244&&lang==="en") stem=`A committee of ${a} women and ${b} men is to be chosen from ${c} women and ${d} men. The committee must have a female chairperson and a male secretary. In how many ways can the committee and its officers be chosen?`;
  if(id===234&&lang==="en") stem=`There are ${a} identical coins and ${b} people. One specified person must receive at least ${c} coins. The others may receive none. How many distributions are possible?`;
  if(id===163&&lang==="en") stem=`A and B are among ${b} candidates. How many committees of ${a} members include at least one of them?`;
  return {stem,text:stem,explanation:steps.join("\n\n")};
}
