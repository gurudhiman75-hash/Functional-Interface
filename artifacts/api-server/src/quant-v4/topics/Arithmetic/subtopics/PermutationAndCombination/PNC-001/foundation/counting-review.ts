import {reviewStem} from "./pnc-stem-review";
import type { Pnc001QuestionPackage } from "./types";
import type { PncLang } from "./native-steps-v1";

type Copy = [string, string, string];

// Each row is keyed by QL, with the same slots in English, Hindi and Punjabi.
const pairs: Record<number, Copy> = {
  1: ["shirt designs|trouser designs|outfits", "कमीज़ों के डिज़ाइन|पतलूनों के डिज़ाइन|पहनावे", "ਕਮੀਜ਼ਾਂ ਦੇ ਡਿਜ਼ਾਈਨ|ਪਤਲੂਨਾਂ ਦੇ ਡਿਜ਼ਾਈਨ|ਪਹਿਰਾਵੇ"],
  2: ["starters|main courses|meals", "स्टार्टर|मुख्य व्यंजन|भोजन के विकल्प", "ਸਟਾਰਟਰ|ਮੁੱਖ ਪਕਵਾਨ|ਖਾਣੇ ਦੇ ਵਿਕਲਪ"],
  3: ["roads from A to B|roads from B to C|routes from A to C via B", "A से B तक की सड़कें|B से C तक की सड़कें|A से B होकर C तक के रास्ते", "A ਤੋਂ B ਤੱਕ ਸੜਕਾਂ|B ਤੋਂ C ਤੱਕ ਸੜਕਾਂ|A ਤੋਂ B ਰਾਹੀਂ C ਤੱਕ ਦੇ ਰਸਤੇ"],
  4: ["pen colours|notebook designs|pen and notebook sets", "पेन के रंग|कॉपी के डिज़ाइन|पेन और कॉपी के सेट", "ਪੈੱਨ ਦੇ ਰੰਗ|ਕਾਪੀ ਦੇ ਡਿਜ਼ਾਈਨ|ਪੈੱਨ ਅਤੇ ਕਾਪੀ ਦੇ ਸੈੱਟ"],
  5: ["shirt patterns|tie designs|uniforms", "कमीज़ के पैटर्न|टाई के डिज़ाइन|वर्दी के संयोजन", "ਕਮੀਜ਼ ਦੇ ਨਮੂਨੇ|ਟਾਈ ਦੇ ਡਿਜ਼ਾਈਨ|ਵਰਦੀ ਦੇ ਸੁਮੇਲ"],
  6: ["phone models|case designs|phone and case combinations", "फ़ोन के मॉडल|कवर के डिज़ाइन|फ़ोन और कवर के जोड़े", "ਫ਼ੋਨ ਦੇ ਮਾਡਲ|ਕਵਰ ਦੇ ਡਿਜ਼ਾਈਨ|ਫ਼ੋਨ ਅਤੇ ਕਵਰ ਦੇ ਜੋੜੇ"],
  7: ["border designs|seal designs|certificate layouts", "बॉर्डर के डिज़ाइन|मुहर के डिज़ाइन|प्रमाणपत्र के प्रारूप", "ਹਾਸ਼ੀਏ ਦੇ ਡਿਜ਼ਾਈਨ|ਮੋਹਰ ਦੇ ਡਿਜ਼ਾਈਨ|ਸਰਟੀਫਿਕੇਟ ਦੇ ਨਮੂਨੇ"],
  8: ["elective subjects|school clubs|subject and club combinations", "वैकल्पिक विषय|स्कूल क्लब|विषय और क्लब के जोड़े", "ਚੋਣਵੇਂ ਵਿਸ਼ੇ|ਸਕੂਲ ਕਲੱਬ|ਵਿਸ਼ੇ ਅਤੇ ਕਲੱਬ ਦੇ ਜੋੜੇ"],
};

const productReasons: Record<number, Copy> = {
  1: ["Each shirt goes with all @b trouser designs.", "हर कमीज़ के साथ पतलून के सभी @b डिज़ाइन चुने जा सकते हैं।", "ਹਰ ਕਮੀਜ਼ ਨਾਲ ਪਤਲੂਨ ਦੇ ਸਾਰੇ @b ਡਿਜ਼ਾਈਨ ਚੁਣੇ ਜਾ ਸਕਦੇ ਹਨ।"],
  2: ["For each starter the diner still has @b main courses to choose from.", "हर स्टार्टर के साथ मुख्य व्यंजन के @b विकल्प हैं।", "ਹਰ ਸਟਾਰਟਰ ਨਾਲ ਮੁੱਖ ਪਕਵਾਨ ਲਈ @b ਚੋਣਾਂ ਹਨ।"],
  3: ["Whichever road you take to B, there are @b ways to continue to C.", "B तक किसी भी सड़क से पहुँचें, वहाँ से C जाने के @b रास्ते हैं।", "B ਤੱਕ ਕਿਸੇ ਵੀ ਸੜਕ ਰਾਹੀਂ ਪਹੁੰਚੋ, ਉੱਥੋਂ C ਜਾਣ ਦੇ @b ਰਸਤੇ ਹਨ।"],
  4: ["Each pen colour gives @b different sets, one for each notebook design.", "पेन के हर रंग के साथ कॉपी बदलकर @b अलग सेट बनते हैं।", "ਪੈੱਨ ਦੇ ਹਰ ਰੰਗ ਨਾਲ ਕਾਪੀ ਦਾ ਡਿਜ਼ਾਈਨ ਬਦਲ ਕੇ @b ਸੈੱਟ ਬਣਦੇ ਹਨ।"],
  5: ["Keep the shirt pattern fixed. Changing the tie gives @b uniforms for that pattern.", "कमीज़ का पैटर्न वही रखकर टाई बदलें तो @b वर्दियाँ बनती हैं।", "ਕਮੀਜ਼ ਦਾ ਨਮੂਨਾ ਉਹੀ ਰੱਖ ਕੇ ਟਾਈ ਬਦਲਣ ਨਾਲ @b ਵਰਦੀਆਂ ਬਣਦੀਆਂ ਹਨ।"],
  6: ["The same @b case designs are available for each of the @a models.", "सभी @a मॉडलों में से हर एक के लिए कवर के @b डिज़ाइन हैं।", "ਸਾਰੇ @a ਮਾਡਲਾਂ ਵਿੱਚੋਂ ਹਰੇਕ ਲਈ ਕਵਰ ਦੇ @b ਡਿਜ਼ਾਈਨ ਹਨ।"],
  7: ["A single border can be paired with @b seals. Count these layouts for every border.", "एक बॉर्डर पर @b अलग मुहरें लग सकती हैं। हर बॉर्डर के लिए इतने ही प्रारूप बनेंगे।", "ਇੱਕ ਹਾਸ਼ੀਏ ਨਾਲ @b ਵੱਖਰੀਆਂ ਮੋਹਰਾਂ ਲੱਗ ਸਕਦੀਆਂ ਹਨ। ਹਰ ਹਾਸ਼ੀਏ ਲਈ ਇੰਨੇ ਹੀ ਨਮੂਨੇ ਬਣਨਗੇ।"],
  8: ["Choosing a subject leaves all @b clubs open to the student.", "कोई भी विषय चुनने पर सभी @b क्लबों में से एक चुन सकते हैं।", "ਕੋਈ ਵੀ ਵਿਸ਼ਾ ਚੁਣਨ ਮਗਰੋਂ ਸਾਰੇ @b ਕਲੱਬਾਂ ਵਿੱਚੋਂ ਇੱਕ ਚੁਣ ਸਕਦੇ ਹੋ।"],
  9: ["Each starter goes with @b main courses. For every such pair there are @c desserts.", "हर स्टार्टर के साथ @b मुख्य व्यंजन हैं। हर जोड़ी के साथ @c मिठाइयों में से एक चुन सकते हैं।", "ਹਰ ਸਟਾਰਟਰ ਨਾਲ @b ਮੁੱਖ ਪਕਵਾਨ ਹਨ। ਹਰ ਜੋੜੀ ਨਾਲ @c ਮਿਠਾਈਆਂ ਵਿੱਚੋਂ ਇੱਕ ਚੁਣ ਸਕਦੇ ਹੋ।"],
  10: ["For each device there are @b plans, each with @c delivery times.", "हर उपकरण के लिए @b योजनाएँ हैं और हर योजना के लिए डिलीवरी के @c समय हैं।", "ਹਰ ਉਪਕਰਨ ਲਈ @b ਯੋਜਨਾਵਾਂ ਹਨ ਅਤੇ ਹਰ ਯੋਜਨਾ ਲਈ ਡਿਲਿਵਰੀ ਦੇ @c ਸਮੇਂ ਹਨ।"],
  11: ["Each train connects to @b buses. Each bus in turn connects to @c taxis.", "हर ट्रेन से उतरकर @b बसों में से कोई भी ले सकते हैं। हर बस के बाद @c टैक्सियाँ उपलब्ध हैं।", "ਹਰ ਰੇਲਗੱਡੀ ਤੋਂ ਉੱਤਰ ਕੇ @b ਬੱਸਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਲੈ ਸਕਦੇ ਹੋ। ਹਰ ਬੱਸ ਮਗਰੋਂ @c ਟੈਕਸੀਆਂ ਮਿਲਦੀਆਂ ਹਨ।"],
  12: ["For each colour, every size is available with all @c number styles.", "हर रंग में हर साइज़ के लिए अंक लिखने की सभी @c शैलियाँ उपलब्ध हैं।", "ਹਰ ਰੰਗ ਵਿੱਚ ਹਰ ਮਾਪ ਲਈ ਅੰਕ ਲਿਖਣ ਦੇ ਸਾਰੇ @c ਢੰਗ ਉਪਲਬਧ ਹਨ।"],
  13: ["Each module has @b possible instructors. Each instructor offers @c test slots.", "हर पाठ्यक्रम के लिए @b प्रशिक्षक हैं। हर प्रशिक्षक परीक्षा के @c समय देता है।", "ਹਰ ਕੋਰਸ ਲਈ @b ਸਿਖਲਾਈਕਾਰ ਹਨ। ਹਰ ਸਿਖਲਾਈਕਾਰ ਪ੍ਰੀਖਿਆ ਲਈ @c ਸਮੇਂ ਦਿੰਦਾ ਹੈ।"],
  14: ["For any service, each of the @b centres offers @c appointment times.", "हर सेवा के लिए सभी @b केंद्रों में से हर केंद्र पर @c समय उपलब्ध हैं।", "ਹਰ ਸੇਵਾ ਲਈ ਸਾਰੇ @b ਕੇਂਦਰਾਂ ਵਿੱਚੋਂ ਹਰ ਕੇਂਦਰ ਉੱਤੇ @c ਸਮੇਂ ਉਪਲਬਧ ਹਨ।"],
};
const alternatives: Record<number, Copy> = {
  15: ["A passenger can take any of @a bus routes or @b rail routes. How many routes are available?|Each route uses just one mode of transport, so count both lists once.", "यात्रा के लिए बस के @a और रेल के @b मार्ग हैं। यात्री कितने मार्गों में से एक चुन सकता है?|बस और रेल के मार्ग अलग हैं। दोनों की गिनती जोड़ें।", "ਸਫ਼ਰ ਲਈ ਬੱਸ ਦੇ @a ਅਤੇ ਰੇਲ ਦੇ @b ਰਸਤੇ ਹਨ। ਯਾਤਰੀ ਕਿੰਨੇ ਰਸਤਿਆਂ ਵਿੱਚੋਂ ਇੱਕ ਚੁਣ ਸਕਦਾ ਹੈ?|ਬੱਸ ਅਤੇ ਰੇਲ ਦੇ ਰਸਤੇ ਵੱਖਰੇ ਹਨ। ਦੋਵਾਂ ਦੀ ਗਿਣਤੀ ਜੋੜੋ।"],
  16: ["A shelf holds @a history books and @b science books, all different. In how many ways can a reader pick one book?|Each book is a separate choice, whichever subject it covers.", "एक शेल्फ़ पर इतिहास की @a और विज्ञान की @b अलग-अलग पुस्तकें हैं। एक पुस्तक कितने तरीकों से चुनी जा सकती है?|हर पुस्तक एक विकल्प है। दोनों विषयों की पुस्तकें जोड़ें।", "ਇੱਕ ਸ਼ੈਲਫ਼ ਉੱਤੇ ਇਤਿਹਾਸ ਦੀਆਂ @a ਅਤੇ ਵਿਗਿਆਨ ਦੀਆਂ @b ਵੱਖ-ਵੱਖ ਕਿਤਾਬਾਂ ਹਨ। ਇੱਕ ਕਿਤਾਬ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਚੁਣੀ ਜਾ ਸਕਦੀ ਹੈ?|ਹਰ ਕਿਤਾਬ ਇੱਕ ਚੋਣ ਹੈ। ਦੋਵਾਂ ਵਿਸ਼ਿਆਂ ਦੀਆਂ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ ਜੋੜੋ।"],
  17: ["A school offers @a indoor events and @b outdoor events. How many choices does a student entering just one event have?|An entry is for a single event, so each indoor or outdoor event counts once.", "स्कूल में @a प्रतियोगिताएँ हॉल में और @b मैदान में होती हैं। केवल एक प्रतियोगिता में भाग लेने के लिए कितने विकल्प हैं?|हर प्रतियोगिता अलग है। हॉल और मैदान की प्रतियोगिताओं की संख्या जोड़ें।", "ਸਕੂਲ ਵਿੱਚ @a ਮੁਕਾਬਲੇ ਹਾਲ ਵਿੱਚ ਅਤੇ @b ਮੈਦਾਨ ਵਿੱਚ ਹੁੰਦੇ ਹਨ। ਸਿਰਫ਼ ਇੱਕ ਮੁਕਾਬਲੇ ਵਿੱਚ ਹਿੱਸਾ ਲੈਣ ਲਈ ਕਿੰਨੀਆਂ ਚੋਣਾਂ ਹਨ?|ਹਰ ਮੁਕਾਬਲਾ ਵੱਖਰਾ ਹੈ। ਹਾਲ ਅਤੇ ਮੈਦਾਨ ਦੇ ਮੁਕਾਬਲਿਆਂ ਦੀ ਗਿਣਤੀ ਜੋੜੋ।"],
  18: ["An applicant must book one interview. There are @a morning slots and @b afternoon slots. How many time slots are available?|No morning slot is an afternoon slot, so add the two counts.", "साक्षात्कार के लिए सुबह के @a और दोपहर के @b समय उपलब्ध हैं। आवेदक कितने अलग-अलग समयों में से एक चुन सकता है?|सुबह और दोपहर के समय अलग हैं। दोनों की संख्या जोड़ें।", "ਇੰਟਰਵਿਊ ਲਈ ਸਵੇਰ ਦੇ @a ਅਤੇ ਦੁਪਹਿਰ ਦੇ @b ਸਮੇਂ ਉਪਲਬਧ ਹਨ। ਬਿਨੈਕਾਰ ਕਿੰਨੇ ਵੱਖ-ਵੱਖ ਸਮਿਆਂ ਵਿੱਚੋਂ ਇੱਕ ਚੁਣ ਸਕਦਾ ਹੈ?|ਸਵੇਰ ਅਤੇ ਦੁਪਹਿਰ ਦੇ ਸਮੇਂ ਵੱਖਰੇ ਹਨ। ਦੋਵਾਂ ਦੀ ਗਿਣਤੀ ਜੋੜੋ।"],
  19: ["A mobile operator offers @a prepaid plans and @b postpaid plans. In how many ways can a customer choose one plan?|Each plan is either prepaid or postpaid, so the two lists do not overlap.", "एक मोबाइल कंपनी के @a प्रीपेड और @b पोस्टपेड प्लान हैं। ग्राहक एक प्लान कितने तरीकों से चुन सकता है?|हर प्लान केवल एक सूची में है। दोनों सूचियों के प्लान जोड़ें।", "ਇੱਕ ਮੋਬਾਈਲ ਕੰਪਨੀ ਦੇ @a ਪ੍ਰੀਪੇਡ ਅਤੇ @b ਪੋਸਟਪੇਡ ਪਲਾਨ ਹਨ। ਗਾਹਕ ਇੱਕ ਪਲਾਨ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਚੁਣ ਸਕਦਾ ਹੈ?|ਹਰ ਪਲਾਨ ਸਿਰਫ਼ ਇੱਕ ਸੂਚੀ ਵਿੱਚ ਹੈ। ਦੋਵਾਂ ਸੂਚੀਆਂ ਦੇ ਪਲਾਨਾਂ ਦੀ ਗਿਣਤੀ ਜੋੜੋ।"],
  20: ["A test has @a questions in Section A and @b in Section B. A candidate must answer just one question from either section. How many choices are there?|Each question in B adds one more choice to those in A.", "खंड A में @a और खंड B में @b प्रश्न हैं। दोनों खंडों में से कुल एक प्रश्न हल करना है। कितने विकल्प हैं?|खंड A के विकल्पों में खंड B का हर प्रश्न एक और विकल्प जोड़ता है।", "ਭਾਗ A ਵਿੱਚ @a ਅਤੇ ਭਾਗ B ਵਿੱਚ @b ਪ੍ਰਸ਼ਨ ਹਨ। ਦੋਵਾਂ ਭਾਗਾਂ ਵਿੱਚੋਂ ਕੁੱਲ ਇੱਕ ਪ੍ਰਸ਼ਨ ਹੱਲ ਕਰਨਾ ਹੈ। ਕਿੰਨੀਆਂ ਚੋਣਾਂ ਹਨ?|ਭਾਗ B ਦਾ ਹਰੇਕ ਪ੍ਰਸ਼ਨ ਭਾਗ A ਦੀਆਂ ਚੋਣਾਂ ਵਿੱਚ ਇੱਕ ਹੋਰ ਚੋਣ ਜੋੜਦਾ ਹੈ।"],
  21: ["A student may apply for just one grant. There are @a academic, @b sports and @c cultural grants. How many choices are there?|Each grant belongs to one category. Count all three categories.", "विद्यार्थी केवल एक अनुदान के लिए आवेदन कर सकता है। शिक्षा के @a, खेल के @b और संस्कृति के @c अनुदान हैं। कितने विकल्प हैं?|हर अनुदान एक ही श्रेणी में है। तीनों की संख्या जोड़ें।", "ਵਿਦਿਆਰਥੀ ਸਿਰਫ਼ ਇੱਕ ਵਜ਼ੀਫ਼ੇ ਲਈ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ। ਪੜ੍ਹਾਈ ਲਈ @a, ਖੇਡਾਂ ਲਈ @b ਅਤੇ ਸੱਭਿਆਚਾਰਕ ਸਰਗਰਮੀਆਂ ਲਈ @c ਵਜ਼ੀਫ਼ੇ ਹਨ। ਕਿੰਨੀਆਂ ਚੋਣਾਂ ਹਨ?|ਹਰੇਕ ਵਜ਼ੀਫ਼ਾ ਇੱਕੋ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਹੈ। ਤਿੰਨਾਂ ਦੀ ਗਿਣਤੀ ਜੋੜੋ।"],
  22: ["Two cities are connected by @a direct buses, @b direct trains and @c direct flights daily. How many ways are there to make a direct trip on a given day?|Each departure completes the trip by itself, so add the daily departures.", "दो शहरों के बीच रोज़ @a सीधी बसें, @b सीधी ट्रेनें और @c सीधी उड़ानें हैं। एक दिन में सीधी यात्रा के कितने विकल्प हैं?|हर सेवा से पूरी यात्रा हो जाती है। इसलिए तीनों सेवाओं की संख्या जोड़ें।", "ਦੋ ਸ਼ਹਿਰਾਂ ਵਿਚਕਾਰ ਰੋਜ਼ @a ਸਿੱਧੀਆਂ ਬੱਸਾਂ, @b ਸਿੱਧੀਆਂ ਰੇਲਗੱਡੀਆਂ ਅਤੇ @c ਸਿੱਧੀਆਂ ਉਡਾਣਾਂ ਹਨ। ਇੱਕ ਦਿਨ ਵਿੱਚ ਸਿੱਧੇ ਸਫ਼ਰ ਲਈ ਕਿੰਨੀਆਂ ਚੋਣਾਂ ਹਨ?|ਹਰ ਸੇਵਾ ਨਾਲ ਸਫ਼ਰ ਪੂਰਾ ਹੋ ਜਾਂਦਾ ਹੈ। ਇਸ ਲਈ ਤਿੰਨਾਂ ਦੀ ਗਿਣਤੀ ਜੋੜੋ।"],
  23: ["A student must pick one project topic from @a in science, @b in commerce and @c in the humanities. How many topics are available in all?|Every topic in any of the three subjects is a valid choice.", "प्रोजेक्ट के लिए विज्ञान में @a, वाणिज्य में @b और मानविकी में @c विषय दिए गए हैं। एक विषय चुनने के कितने तरीके हैं?|तीनों सूचियों में से कोई भी एक विषय चुन सकते हैं।", "ਪ੍ਰੋਜੈਕਟ ਲਈ ਵਿਗਿਆਨ ਦੇ @a, ਵਣਜ ਦੇ @b ਅਤੇ ਮਨੁੱਖੀ ਵਿਗਿਆਨ ਦੇ @c ਵਿਸ਼ੇ ਦਿੱਤੇ ਹਨ। ਇੱਕ ਵਿਸ਼ਾ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਚੁਣ ਸਕਦੇ ਹੋ?|ਤਿੰਨਾਂ ਸੂਚੀਆਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਇੱਕ ਵਿਸ਼ਾ ਚੁਣ ਸਕਦੇ ਹੋ।"],
  24: ["A conference runs @a technical workshops, @b management workshops and @c communication workshops at the same time. How many choices does a delegate attending one workshop have?|All workshops run at once. Each is a separate option for the delegate.", "सम्मेलन में एक ही समय पर तकनीक की @a, प्रबंधन की @b और संचार की @c कार्यशालाएँ हैं। एक कार्यशाला चुनने के कितने विकल्प हैं?|सभी कार्यशालाएँ एक ही समय पर हैं। हर कार्यशाला एक अलग विकल्प है।", "ਸੰਮੇਲਨ ਵਿੱਚ ਇੱਕੋ ਸਮੇਂ ਤਕਨੀਕ ਦੀਆਂ @a, ਪ੍ਰਬੰਧਨ ਦੀਆਂ @b ਅਤੇ ਸੰਚਾਰ ਦੀਆਂ @c ਵਰਕਸ਼ਾਪਾਂ ਹਨ। ਇੱਕ ਵਰਕਸ਼ਾਪ ਚੁਣਨ ਲਈ ਕਿੰਨੀਆਂ ਚੋਣਾਂ ਹਨ?|ਸਾਰੀਆਂ ਵਰਕਸ਼ਾਪਾਂ ਇੱਕੋ ਸਮੇਂ ਹਨ। ਹਰ ਵਰਕਸ਼ਾਪ ਇੱਕ ਵੱਖਰੀ ਚੋਣ ਹੈ।"],
};
// Two mutually exclusive cases, each with its own pair of choices.
const cases: Record<number, Copy> = {
  25: ["route|via X|via Y|roads to the town|roads onward", "यात्रा मार्ग|X से होकर|Y से होकर|शहर तक सड़कें|आगे की सड़कें", "ਸਫ਼ਰ ਦਾ ਰਸਤਾ|X ਰਾਹੀਂ|Y ਰਾਹੀਂ|ਸ਼ਹਿਰ ਤੱਕ ਸੜਕਾਂ|ਅੱਗੇ ਦੀਆਂ ਸੜਕਾਂ"],
  26: ["meal|vegetarian|non-vegetarian|main dishes|side dishes", "भोजन|शाकाहारी|मांसाहारी|मुख्य व्यंजन|साथ के व्यंजन", "ਖਾਣਾ|ਸ਼ਾਕਾਹਾਰੀ|ਮਾਸਾਹਾਰੀ|ਮੁੱਖ ਪਕਵਾਨ|ਨਾਲ ਦੇ ਪਕਵਾਨ"],
  27: ["kit|cricket|football|shirts|caps", "किट|क्रिकेट|फ़ुटबॉल|कमीज़ें|टोपियाँ", "ਕਿੱਟ|ਕ੍ਰਿਕਟ|ਫੁੱਟਬਾਲ|ਕਮੀਜ਼ਾਂ|ਟੋਪੀਆਂ"],
  28: ["project|science|commerce|topics|mentors", "प्रोजेक्ट|विज्ञान|वाणिज्य|विषय|मार्गदर्शक", "ਪ੍ਰੋਜੈਕਟ|ਵਿਗਿਆਨ|ਵਣਜ|ਵਿਸ਼ੇ|ਮਾਰਗਦਰਸ਼ਕ"],
  29: ["package|standard|premium|plans|optional services", "पैकेज|सामान्य|प्रीमियम|प्लान|अतिरिक्त सेवाएँ", "ਪੈਕੇਜ|ਆਮ|ਪ੍ਰੀਮੀਅਮ|ਪਲਾਨ|ਵਾਧੂ ਸੇਵਾਵਾਂ"],
  30: ["crossing|bridge|tunnel|entry roads|exit roads", "मार्ग|पुल|सुरंग|प्रवेश मार्ग|निकास मार्ग", "ਰਸਤਾ|ਪੁਲ|ਸੁਰੰਗ|ਦਾਖ਼ਲੇ ਦੇ ਰਸਤੇ|ਬਾਹਰ ਜਾਣ ਦੇ ਰਸਤੇ"],
  31: ["interview appointment|morning|evening|rooms|time slots", "साक्षात्कार|सुबह|शाम|कमरे|समय", "ਇੰਟਰਵਿਊ|ਸਵੇਰ|ਸ਼ਾਮ|ਕਮਰੇ|ਸਮੇਂ"],
  32: ["purchase|basic model|pro model|colours|warranty plans", "खरीद|साधारण मॉडल|प्रो मॉडल|रंग|वारंटी योजनाएँ", "ਖ਼ਰੀਦ|ਸਧਾਰਨ ਮਾਡਲ|ਪ੍ਰੋ ਮਾਡਲ|ਰੰਗ|ਵਾਰੰਟੀ ਯੋਜਨਾਵਾਂ"],
  33: ["test paper|exam A|exam B|question sets|languages", "प्रश्नपत्र|परीक्षा A|परीक्षा B|प्रश्न सेट|भाषाएँ", "ਪ੍ਰਸ਼ਨ ਪੱਤਰ|ਪ੍ਰੀਖਿਆ A|ਪ੍ਰੀਖਿਆ B|ਪ੍ਰਸ਼ਨ ਸੈੱਟ|ਭਾਸ਼ਾਵਾਂ"],
  34: ["delivery route|northern depot|southern depot|incoming routes|outgoing routes", "वितरण मार्ग|उत्तरी केंद्र|दक्षिणी केंद्र|आने के मार्ग|जाने के मार्ग", "ਸਪਲਾਈ ਦਾ ਰਸਤਾ|ਉੱਤਰੀ ਕੇਂਦਰ|ਦੱਖਣੀ ਕੇਂਦਰ|ਆਉਣ ਦੇ ਰਸਤੇ|ਜਾਣ ਦੇ ਰਸਤੇ"],
};
const restricted: Record<number, Copy> = {
  35: ["shirts|trousers|outfits", "कमीज़ें|पतलूनें|पहनावे", "ਕਮੀਜ਼ਾਂ|ਪਤਲੂਨਾਂ|ਪਹਿਰਾਵੇ"],
  36: ["trains to a junction|connecting buses|journeys", "जंक्शन तक ट्रेनें|आगे की बसें|यात्रा के विकल्प", "ਜੰਕਸ਼ਨ ਤੱਕ ਰੇਲਗੱਡੀਆਂ|ਅੱਗੇ ਦੀਆਂ ਬੱਸਾਂ|ਸਫ਼ਰ ਦੇ ਵਿਕਲਪ"],
  37: ["main dishes|drinks|meals", "मुख्य व्यंजन|पेय|भोजन के विकल्प", "ਮੁੱਖ ਪਕਵਾਨ|ਪੀਣ ਵਾਲੇ ਪਦਾਰਥ|ਖਾਣੇ ਦੇ ਵਿਕਲਪ"],
  38: ["phone models|cases|bundles", "फ़ोन मॉडल|कवर|पैकेज", "ਫ਼ੋਨ ਮਾਡਲ|ਕਵਰ|ਪੈਕੇਜ"],
  39: ["courses|time slots|booking options", "पाठ्यक्रम|समय|पंजीकरण के विकल्प", "ਕੋਰਸ|ਸਮੇਂ|ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਦੇ ਵਿਕਲਪ"],
  40: ["emblems|ribbons|badges", "प्रतीक|रिबन|बैज", "ਚਿੰਨ੍ਹ|ਰਿਬਨ|ਬੈਜ"],
  41: ["services|appointment times|booking options", "सेवाएँ|समय|बुकिंग के विकल्प", "ਸੇਵਾਵਾਂ|ਸਮੇਂ|ਬੁਕਿੰਗ ਦੇ ਵਿਕਲਪ"],
  42: ["training modules|test slots|training schedules", "प्रशिक्षण मॉड्यूल|परीक्षा के समय|प्रशिक्षण कार्यक्रम", "ਸਿਖਲਾਈ ਮਾਡਿਊਲ|ਪ੍ਰੀਖਿਆ ਦੇ ਸਮੇਂ|ਸਿਖਲਾਈ ਪ੍ਰੋਗਰਾਮ"],
};
const inverse: Record<number, Copy> = {
  43: ["shirts|trousers|outfits", "कमीज़ों|पतलूनों|पहनावे", "ਕਮੀਜ਼ਾਂ|ਪਤਲੂਨਾਂ|ਪਹਿਰਾਵੇ"],
  44: ["starters|main courses|meals", "स्टार्टर|मुख्य व्यंजनों|भोजन के विकल्प", "ਸਟਾਰਟਰਾਂ|ਮੁੱਖ ਪਕਵਾਨਾਂ|ਖਾਣੇ ਦੇ ਵਿਕਲਪ"],
  45: ["roads from A to B|roads from B to C|routes from A to C via B", "A से B तक की सड़कों|B से C तक की सड़कों|A से B होकर C तक के मार्ग", "A ਤੋਂ B ਤੱਕ ਦੀਆਂ ਸੜਕਾਂ|B ਤੋਂ C ਤੱਕ ਦੀਆਂ ਸੜਕਾਂ|A ਤੋਂ B ਰਾਹੀਂ C ਤੱਕ ਦੇ ਰਸਤੇ"],
  46: ["emblems|ribbons|badges", "प्रतीकों|रिबन|बैज", "ਚਿੰਨ੍ਹਾਂ|ਰਿਬਨਾਂ|ਬੈਜ"],
  47: ["subjects|time slots|timetable choices", "विषयों|समय के विकल्पों|समय-सारणी के विकल्प", "ਵਿਸ਼ਿਆਂ|ਸਮਿਆਂ|ਸਮਾਂ-ਸਾਰਣੀ ਦੇ ਵਿਕਲਪ"],
  48: ["plans|add-ons|packages", "प्लान|अतिरिक्त सेवाओं|पैकेज", "ਪਲਾਨਾਂ|ਵਾਧੂ ਸੇਵਾਵਾਂ|ਪੈਕੇਜ"],
};
export function countingReview(q: Pnc001QuestionPackage, lang: PncLang, original: string) {
  const id = Number(q.questionLanguageId.slice(-3));
  const e = q.solver.evidence;
  const pick = (copy: Copy) => copy[lang === "en" ? 0 : lang === "hi" ? 1 : 2];
  const math = (x: string) => "\\(" + x + "\\)";
  const times = " \\times ";
  const result = (stem: string, reason: string, work: string, answer: number) =>
    String(answer) === q.answer.replace(/,/g, "") ? {stem, text: stem, explanation: reason + "\n\n" + math(work + " = " + answer)} : null;

  if (id <= 24 && e.stageCounts) {
    const [a,b,c] = e.stageCounts;
    const fill = (s: string) => s.replaceAll("@a", String(a)).replaceAll("@b", String(b)).replaceAll("@c", String(c));
    if (alternatives[id]) {
      const [stem, reason] = fill(pick(alternatives[id])).split("|");
      return result(stem, reason, e.stageCounts.join(" + "), e.stageCounts.reduce((x,y) => x+y, 0));
    }
    let stem = original;
    if (pairs[id]) {
      const [x,y,z] = pick(pairs[id]).split("|");
      if (lang !== "en" || id === 1 || id === 8) stem = pick([
        `There are ${a} ${x} and ${b} ${y}. How many different ${z} can be formed by choosing one of each?`,
        `${x} और ${y} क्रमशः ${a} और ${b} हैं। दोनों में से एक-एक चुनकर कितने अलग ${z} बन सकते हैं?`,
        `${x} ਅਤੇ ${y} ਕ੍ਰਮਵਾਰ ${a} ਅਤੇ ${b} ਹਨ। ਦੋਵਾਂ ਵਿੱਚੋਂ ਇੱਕ-ਇੱਕ ਚੁਣ ਕੇ ਕਿੰਨੇ ਵੱਖਰੇ ${z} ਬਣ ਸਕਦੇ ਹਨ?`,
      ]);
      if (id === 3) stem = pick([original, `A से B तक ${a} सड़कें हैं और B से C तक ${b}। B होकर A से C तक जाने के कितने रास्ते हैं?`, `A ਤੋਂ B ਤੱਕ ${a} ਸੜਕਾਂ ਹਨ ਅਤੇ B ਤੋਂ C ਤੱਕ ${b}। A ਤੋਂ B ਰਾਹੀਂ C ਤੱਕ ਜਾਣ ਦੇ ਕਿੰਨੇ ਰਸਤੇ ਹਨ?`]);
      if (id === 1) stem = pick([stem, `एक दुकान में कमीज़ के ${a} और पतलून के ${b} डिज़ाइन हैं। एक कमीज़ और एक पतलून कितने अलग तरीकों से चुन सकते हैं?`, `ਇੱਕ ਦੁਕਾਨ ਵਿੱਚ ਕਮੀਜ਼ ਦੇ ${a} ਅਤੇ ਪਤਲੂਨ ਦੇ ${b} ਡਿਜ਼ਾਈਨ ਹਨ। ਇੱਕ ਕਮੀਜ਼ ਅਤੇ ਇੱਕ ਪਤਲੂਨ ਕਿੰਨੇ ਵੱਖਰੇ ਤਰੀਕਿਆਂ ਨਾਲ ਚੁਣ ਸਕਦੇ ਹੋ?`]);
    }
    if (id === 10 && lang === "en") stem = `An online store offers ${a} devices. Each is available with any of ${b} protection plans and any of ${c} delivery slots. In how many ways can a customer order one device with a plan and a delivery slot?`;
    if (id === 14 && lang === "en") stem = `Each of ${a} services is offered at all ${b} centres. Every centre has ${c} appointment times for each service. How many different bookings can a customer choose from?`;
    if (id === 11) stem = pick([`A journey involves a train, a bus and a taxi, in that order. Each of ${a} trains connects to all ${b} buses, and each bus connects to all ${c} taxis. How many journeys are possible?`, `${a} ट्रेनों में से हर ट्रेन के बाद ${b} बसों में से कोई भी ले सकते हैं। हर बस के बाद ${c} टैक्सियाँ उपलब्ध हैं। ट्रेन, बस और फिर टैक्सी से यात्रा कितने तरीकों से हो सकती है?`, `${a} ਰੇਲਗੱਡੀਆਂ ਵਿੱਚੋਂ ਹਰੇਕ ਤੋਂ ਬਾਅਦ ${b} ਬੱਸਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਲੈ ਸਕਦੇ ਹੋ। ਹਰ ਬੱਸ ਮਗਰੋਂ ${c} ਟੈਕਸੀਆਂ ਮਿਲਦੀਆਂ ਹਨ। ਰੇਲਗੱਡੀ, ਬੱਸ ਤੇ ਫਿਰ ਟੈਕਸੀ ਰਾਹੀਂ ਸਫ਼ਰ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਹੋ ਸਕਦਾ ਹੈ?`]);
    return result(reviewStem(id,lang,e.stageCounts,stem), fill(pick(productReasons[id])), e.stageCounts.join(times), e.stageCounts.reduce((x,y) => x*y, 1));
  }

  if (cases[id] && e.caseCounts) {
    const [[a,b],[c,d]] = e.caseCounts.map(t => t.factors);
    const [,x,y] = pick(cases[id]).split("|");
    const stem = reviewStem(id,lang,[a,b,c,d],original);
    const line = (name: string, m: number, n: number) => name[0].toUpperCase() + name.slice(1) + " — " + math(m + times + n + " = " + m*n);
    const reason = [line(x,a,b),line(y,c,d),pick(["Each choice belongs to just one group. Add the two counts.", "हर जोड़ा एक ही समूह में है। दोनों गिनतियाँ जोड़ें।", "ਹਰ ਜੋੜਾ ਇੱਕੋ ਸਮੂਹ ਵਿੱਚ ਹੈ। ਦੋਵਾਂ ਦੀ ਗਿਣਤੀ ਜੋੜੋ।"])].join("\n\n");
    return result(stem, reason, a*b + " + " + c*d, a*b+c*d);
  }
  if (restricted[id] && e.stageCounts && e.invalidCount !== undefined) {
    const [a,b] = e.stageCounts, k = e.invalidCount;
    const [x,y] = pick(restricted[id]).split("|");
    const stem = reviewStem(id,lang,[a,b,k],original);
    const reason = pick([`Pairing the ${x} with the ${y} gives`, `${x} और ${y} के कुल जोड़े`, `${x} ਅਤੇ ${y} ਦੇ ਕੁੱਲ ਜੋੜੇ`]) + " " + math(a + times + b + " = " + a*b) + "\n\n" +
      pick(["Subtract only the unavailable pairs.", "इनमें से केवल अमान्य जोड़े घटाएँ।", "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਉਹ ਜੋੜੇ ਘਟਾਓ ਜੋ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹਨ।"]);
    if (id === 36) return result(pick([
      `${a} trains arrive at a junction served by ${b} onward buses. Of all possible train and bus connections, ${k} ${k === 1 ? "is" : "are"} too short to make. How many connections can a traveller use?`,
      `एक जंक्शन पर ${a} ट्रेनें आती हैं और वहाँ से आगे ${b} बसें जाती हैं। ट्रेन और बस के सभी जोड़ों में से ${k} में बस पकड़ने का समय नहीं मिलता। यात्रा के कितने विकल्प बचते हैं?`,
      `ਇੱਕ ਜੰਕਸ਼ਨ ਉੱਤੇ ${a} ਰੇਲਗੱਡੀਆਂ ਆਉਂਦੀਆਂ ਹਨ ਅਤੇ ਉੱਥੋਂ ਅੱਗੇ ${b} ਬੱਸਾਂ ਜਾਂਦੀਆਂ ਹਨ। ਰੇਲਗੱਡੀ ਅਤੇ ਬੱਸ ਦੇ ਸਾਰੇ ਜੋੜਿਆਂ ਵਿੱਚੋਂ ${k} ਵਿੱਚ ਬੱਸ ਫੜਨ ਦਾ ਸਮਾਂ ਨਹੀਂ ਮਿਲਦਾ। ਸਫ਼ਰ ਲਈ ਕਿੰਨੀਆਂ ਚੋਣਾਂ ਬਚਦੀਆਂ ਹਨ?`
    ]), reason, a*b + " - " + k, a*b-k);
    return result(stem, reason, a*b + " - " + k, a*b-k);
  }
  if (inverse[id] && e.totalChoices && e.knownChoices) {
    const a = e.totalChoices, b = e.knownChoices;
    const [x,y,z] = pick(inverse[id]).split("|");
    const stem = reviewStem(id,lang,[a,b],original);
    const reason = pick([`Each of the ${b} ${x} gives the same number of ${z}. Divide the total by ${b} to find the number of ${y}.`, `सभी ${b} ${x} के लिए बराबर विकल्प हैं। इसलिए ${y} की संख्या निकालने के लिए कुल को ${b} से भाग दें।`, `ਸਾਰੇ ${b} ${x} ਲਈ ਬਰਾਬਰ ਚੋਣਾਂ ਹਨ। ਇਸ ਲਈ ${y} ਦੀ ਗਿਣਤੀ ਕੱਢਣ ਲਈ ਕੁੱਲ ਨੂੰ ${b} ਨਾਲ ਭਾਗ ਦਿਓ।`]);
    if (id === 45) return result(pick([original, `A से B तक ${b} सड़कें हैं। इनमें से हर सड़क B से C तक की हर सड़क से जुड़ती है। यदि B होकर A से C जाने के कुल ${a} रास्ते हैं, तो B से C तक कितनी सड़कें हैं?`, `A ਤੋਂ B ਤੱਕ ${b} ਸੜਕਾਂ ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਹਰੇਕ ਸੜਕ B ਤੋਂ C ਤੱਕ ਦੀ ਹਰ ਸੜਕ ਨਾਲ ਜੁੜਦੀ ਹੈ। ਜੇ A ਤੋਂ B ਰਾਹੀਂ C ਜਾਣ ਦੇ ਕੁੱਲ ${a} ਰਸਤੇ ਹਨ ਤਾਂ B ਤੋਂ C ਤੱਕ ਕਿੰਨੀਆਂ ਸੜਕਾਂ ਹਨ?`]), pick(["Each road to B has the same number of onward routes.", "B तक की हर सड़क से आगे जाने के बराबर विकल्प हैं।", "B ਤੱਕ ਦੀ ਹਰ ਸੜਕ ਤੋਂ ਅੱਗੇ ਜਾਣ ਲਈ ਬਰਾਬਰ ਚੋਣਾਂ ਹਨ।"]), a + " \\div " + b, a/b);
    return result(stem, reason, a + " \\div " + b, a/b);
  }
  return null;
}

export function alignCountingStem(ql: string, lang: PncLang, stem: string) {
  if (lang === "en") {
    if (ql === "PNC-QL-105" || ql === "PNC-QL-106") return stem.replace("what is", "counting from position 1, what is").replace("What is", "Counting from position 1, what is");
    return stem.replace(/\s+\.$/, ".");
  }
  switch (ql) {
    case "PNC-QL-085": return stem.replace("शून्य", "0").replace("ਸਿਫ਼ਰ", "0");
    case "PNC-QL-091": return stem.replace("चार-अंकीय", "4-अंकीय").replace("ਚਾਰ-ਅੰਕੀ", "4-ਅੰਕੀ");
    case "PNC-QL-094": return stem.replace("चार चिह्नों", "4 चिह्नों").replace("ਚਾਰ ਚਿੰਨ੍ਹਾਂ", "4 ਚਿੰਨ੍ਹਾਂ");
    default: return stem;
  }
}
