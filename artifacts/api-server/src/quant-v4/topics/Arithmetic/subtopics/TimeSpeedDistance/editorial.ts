type Locale = "en" | "hi" | "pa";
type Words = [string, string, string];
// Each opening explains why the arithmetic below applies to this problem.
const lead: Record<number, Words> = {
  48: [
    "Both vehicles travel in the same direction. Each hour the faster one gains the difference between their speeds.",
    "दोनों एक ही दिशा में चल रहे हैं। हर घंटे तेज़ गाड़ी दोनों चालों के अंतर के बराबर दूरी अधिक तय करती है।",
    "ਦੋਵੇਂ ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਚੱਲ ਰਹੇ ਹਨ। ਹਰ ਘੰਟੇ ਤੇਜ਼ ਗੱਡੀ ਦੋਵਾਂ ਚਾਲਾਂ ਦੇ ਫ਼ਰਕ ਜਿੰਨੀ ਦੂਰੀ ਵੱਧ ਤੈਅ ਕਰਦੀ ਹੈ।",
  ],
  49: [
    "Both vehicles close the gap, so add their speeds before dividing the distance.",
    "दोनों गाड़ियाँ एक-दूसरे की ओर बढ़ती हैं। इसलिए दूरी को दोनों की चाल के योग से भाग दें।",
    "ਦੋਵੇਂ ਗੱਡੀਆਂ ਇੱਕ ਦੂਜੇ ਵੱਲ ਆ ਰਹੀਆਂ ਹਨ। ਇਸ ਲਈ ਦੂਰੀ ਨੂੰ ਦੋਵਾਂ ਦੀਆਂ ਚਾਲਾਂ ਦੇ ਜੋੜ ਨਾਲ ਭਾਗ ਦਿਓ।",
  ],
  50: [
    "By the time they meet, the two vehicles have covered the whole gap between them.",
    "मिलने तक दोनों गाड़ियाँ मिलकर शुरू की पूरी दूरी तय कर लेती हैं।",
    "ਮਿਲਣ ਤੱਕ ਦੋਵੇਂ ਗੱਡੀਆਂ ਰਲ ਕੇ ਸ਼ੁਰੂ ਦੀ ਸਾਰੀ ਦੂਰੀ ਤੈਅ ਕਰ ਲੈਂਦੀਆਂ ਹਨ।",
  ],
  51: [
    "Relative speed tells us how much the gap changes in one hour.",
    "सापेक्ष चाल बताती है कि एक घंटे में दोनों के बीच की दूरी कितनी बदलती है।",
    "ਸਾਪੇਖ ਚਾਲ ਦੱਸਦੀ ਹੈ ਕਿ ਇੱਕ ਘੰਟੇ ਵਿੱਚ ਦੋਵਾਂ ਵਿਚਲੀ ਦੂਰੀ ਕਿੰਨੀ ਬਦਲਦੀ ਹੈ।",
  ],
  52: [
    "First find how much ground the faster vehicle gains each hour. Subtract that from its speed.",
    "पहले देखें कि तेज़ गाड़ी हर घंटे कितनी दूरी अधिक तय करती है। इसे उसकी चाल से घटाएँ।",
    "ਪਹਿਲਾਂ ਵੇਖੋ ਕਿ ਤੇਜ਼ ਗੱਡੀ ਹਰ ਘੰਟੇ ਕਿੰਨੀ ਦੂਰੀ ਵੱਧ ਤੈਅ ਕਰਦੀ ਹੈ। ਇਸ ਨੂੰ ਉਸ ਦੀ ਚਾਲ ਵਿੱਚੋਂ ਘਟਾਓ।",
  ],
  53: [
    "The distance gained during the chase is exactly the distance the slower vehicle travelled alone.",
    "पीछा करते समय तेज़ गाड़ी जितनी दूरी अधिक तय करती है, उतनी ही दूरी धीमी गाड़ी पहले तय कर चुकी थी।",
    "ਪਿੱਛਾ ਕਰਦਿਆਂ ਤੇਜ਼ ਗੱਡੀ ਜਿੰਨੀ ਦੂਰੀ ਵੱਧ ਤੈਅ ਕਰਦੀ ਹੈ, ਓਨੀ ਹੀ ਦੂਰੀ ਹੌਲੀ ਗੱਡੀ ਪਹਿਲਾਂ ਤੈਅ ਕਰ ਚੁੱਕੀ ਸੀ।",
  ],
  54: [
    "The vehicles move apart, so both speeds increase the gap.",
    "दोनों गाड़ियाँ एक-दूसरे से दूर जा रही हैं। दूरी बढ़ने की दर दोनों चालों का योग है।",
    "ਦੋਵੇਂ ਗੱਡੀਆਂ ਇੱਕ ਦੂਜੇ ਤੋਂ ਦੂਰ ਜਾ ਰਹੀਆਂ ਹਨ। ਦੂਰੀ ਵਧਣ ਦੀ ਦਰ ਦੋਵਾਂ ਚਾਲਾਂ ਦਾ ਜੋੜ ਹੈ।",
  ],
  55: [
    "Both travel for the same time. Divide the route in the ratio of their speeds.",
    "दोनों बराबर समय तक चलते हैं। इसलिए पूरी दूरी को उनकी चालों के अनुपात में बाँटें।",
    "ਦੋਵੇਂ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਚੱਲਦੇ ਹਨ। ਇਸ ਲਈ ਕੁੱਲ ਦੂਰੀ ਨੂੰ ਉਨ੍ਹਾਂ ਦੀਆਂ ਚਾਲਾਂ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੋ।",
  ],
  56: [
    "They travel for the same time, so the distances to the meeting point give the speed ratio.",
    "दोनों बराबर समय तक चलते हैं, इसलिए मिलने तक तय की गई दूरियों का अनुपात ही चालों का अनुपात है।",
    "ਦੋਵੇਂ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਚੱਲਦੇ ਹਨ। ਇਸ ਲਈ ਮਿਲਣ ਤੱਕ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ ਹੀ ਚਾਲਾਂ ਦਾ ਅਨੁਪਾਤ ਹੈ।",
  ],
  57: [
    "The vehicle behind must match the speed of the one ahead and also close the initial gap.",
    "पीछे वाली गाड़ी को आगे वाली की चाल से इतना तेज़ चलना है कि शुरू की दूरी भी पूरी हो जाए।",
    "ਪਿੱਛੇ ਵਾਲੀ ਗੱਡੀ ਨੇ ਅੱਗੇ ਵਾਲੀ ਤੋਂ ਇੰਨੀ ਤੇਜ਼ ਚੱਲਣਾ ਹੈ ਕਿ ਸ਼ੁਰੂ ਦੀ ਦੂਰੀ ਵੀ ਪੂਰੀ ਹੋ ਜਾਵੇ।",
  ],
  84: [
    "To pass a fixed point completely, the train travels its own length.",
    "किसी खंभे को पूरी तरह पार करने के लिए ट्रेन को अपनी लंबाई जितनी दूरी तय करनी होती है।",
    "ਕਿਸੇ ਥਾਂ ਨੂੰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਪਾਰ ਕਰਨ ਲਈ ਰੇਲਗੱਡੀ ਆਪਣੀ ਲੰਬਾਈ ਜਿੰਨੀ ਦੂਰੀ ਤੈਅ ਕਰਦੀ ਹੈ।",
  ],
  85: [
    "When the engine reaches the far end, the rear still has one train length to go. Add the two lengths.",
    "इंजन दूसरे सिरे पर पहुँचने के बाद भी ट्रेन का पिछला सिरा एक ट्रेन की लंबाई पीछे होता है। इसलिए दोनों लंबाइयाँ जोड़ें।",
    "ਇੰਜਣ ਦੂਜੇ ਸਿਰੇ ’ਤੇ ਪਹੁੰਚਣ ਮਗਰੋਂ ਵੀ ਪਿਛਲਾ ਸਿਰਾ ਇੱਕ ਰੇਲਗੱਡੀ ਦੀ ਲੰਬਾਈ ਪਿੱਛੇ ਹੁੰਦਾ ਹੈ। ਇਸ ਲਈ ਦੋਵੇਂ ਲੰਬਾਈਆਂ ਜੋੜੋ।",
  ],
  86: [
    "From the moment the front passes the marker until the rear passes it, the train moves its own length.",
    "अगले सिरे से पिछले सिरे के गुज़रने तक ट्रेन अपनी लंबाई जितनी दूरी तय करती है।",
    "ਅਗਲੇ ਸਿਰੇ ਤੋਂ ਪਿਛਲੇ ਸਿਰੇ ਦੇ ਲੰਘਣ ਤੱਕ ਗੱਡੀ ਆਪਣੀ ਲੰਬਾਈ ਜਿੰਨੀ ਦੂਰੀ ਤੈਅ ਕਰਦੀ ਹੈ।",
  ],
  88: [
    "The train travels the length of the crossing plus its own length. Subtract the train length from the distance travelled.",
    "कुल दूरी में ट्रेन की लंबाई भी शामिल है। इसलिए तय की गई दूरी में से ट्रेन की लंबाई घटाएँ।",
    "ਕੁੱਲ ਦੂਰੀ ਵਿੱਚ ਗੱਡੀ ਦੀ ਲੰਬਾਈ ਵੀ ਸ਼ਾਮਲ ਹੈ। ਇਸ ਲਈ ਤੈਅ ਕੀਤੀ ਦੂਰੀ ਵਿੱਚੋਂ ਗੱਡੀ ਦੀ ਲੰਬਾਈ ਘਟਾਓ।",
  ],
  89: [
    "In both cases the train covers its own length. The extra time is just for the extra distance.",
    "दोनों बार ट्रेन अपनी लंबाई तय करती है। समय का अंतर केवल अतिरिक्त दूरी के कारण है।",
    "ਦੋਵੇਂ ਵਾਰ ਗੱਡੀ ਆਪਣੀ ਲੰਬਾਈ ਤੈਅ ਕਰਦੀ ਹੈ। ਸਮੇਂ ਦਾ ਫ਼ਰਕ ਸਿਰਫ਼ ਵਾਧੂ ਦੂਰੀ ਕਰਕੇ ਹੈ।",
  ],
  91: [
    "The same train crosses both structures. Its own length cancels when we subtract the distances.",
    "दोनों बार ट्रेन की लंबाई समान है। दूरियाँ घटाने पर केवल दोनों लंबाइयों का अंतर बचेगा।",
    "ਦੋਵੇਂ ਵਾਰ ਗੱਡੀ ਦੀ ਲੰਬਾਈ ਇੱਕੋ ਹੈ। ਦੂਰੀਆਂ ਘਟਾਉਣ ’ਤੇ ਸਿਰਫ਼ ਦੋਵਾਂ ਲੰਬਾਈਆਂ ਦਾ ਫ਼ਰਕ ਬਚੇਗਾ।",
  ],
  92: [
    "When the rear enters the tunnel, the front is already one train length inside. Only the remaining distance counts.",
    "जब पिछला सिरा सुरंग में प्रवेश करता है, तब तक इंजन ट्रेन की लंबाई जितना अंदर जा चुका होता है। केवल बची दूरी गिनें।",
    "ਜਦੋਂ ਪਿਛਲਾ ਸਿਰਾ ਸੁਰੰਗ ਵਿੱਚ ਵੜਦਾ ਹੈ ਤਾਂ ਇੰਜਣ ਗੱਡੀ ਦੀ ਲੰਬਾਈ ਜਿੰਨਾ ਅੰਦਰ ਜਾ ਚੁੱਕਾ ਹੁੰਦਾ ਹੈ। ਸਿਰਫ਼ ਬਾਕੀ ਦੂਰੀ ਗਿਣੋ।",
  ],
  94: [
    "Count the gaps between posts. If the starting post is counted, there is one fewer gap than posts.",
    "खंभों के बीच के अंतराल गिनें। पहला खंभा भी गिना है तो अंतरालों की संख्या खंभों से एक कम होगी।",
    "ਖੰਭਿਆਂ ਵਿਚਲੇ ਫ਼ਾਸਲੇ ਗਿਣੋ। ਜੇ ਸ਼ੁਰੂ ਵਾਲਾ ਖੰਭਾ ਵੀ ਗਿਣਿਆ ਹੈ ਤਾਂ ਫ਼ਾਸਲਿਆਂ ਦੀ ਗਿਣਤੀ ਖੰਭਿਆਂ ਤੋਂ ਇੱਕ ਘੱਟ ਹੋਵੇਗੀ।",
  ],
  95: [
    "Both trains must pass completely. Add their lengths and, since they approach each other, add their speeds.",
    "दोनों ट्रेनों को पूरी तरह पार करना है। उनकी लंबाइयाँ जोड़ें। वे आमने-सामने आ रही हैं, इसलिए चालें भी जोड़ें।",
    "ਦੋਵੇਂ ਗੱਡੀਆਂ ਨੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਲੰਘਣਾ ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਲੰਬਾਈਆਂ ਜੋੜੋ। ਉਹ ਆਹਮੋ-ਸਾਹਮਣੇ ਆ ਰਹੀਆਂ ਹਨ, ਇਸ ਲਈ ਚਾਲਾਂ ਵੀ ਜੋੜੋ।",
  ],
  96: [
    "To overtake completely, the faster train must gain both train lengths. It gains only the difference in speeds each second.",
    "पूरी तरह आगे निकलने के लिए तेज़ ट्रेन को दोनों लंबाइयों के योग जितनी बढ़त चाहिए। दोनों एक ही दिशा में चलती हैं, इसलिए चालें घटाएँ।",
    "ਪੂਰੀ ਤਰ੍ਹਾਂ ਅੱਗੇ ਲੰਘਣ ਲਈ ਤੇਜ਼ ਗੱਡੀ ਨੂੰ ਦੋਵਾਂ ਲੰਬਾਈਆਂ ਦੇ ਜੋੜ ਜਿੰਨੀ ਬੜ੍ਹਤ ਚਾਹੀਦੀ ਹੈ। ਇੱਕੋ ਦਿਸ਼ਾ ਹੋਣ ਕਰਕੇ ਚਾਲਾਂ ਘਟਾਓ।",
  ],
  102: [
    "Each train covers its own length plus the same bridge. Subtract the distances to remove the bridge length.",
    "दोनों दूरियों में एक ही पुल की लंबाई जुड़ी है। दूरियाँ घटाने पर ट्रेनों की लंबाइयों का अंतर मिलता है।",
    "ਦੋਵਾਂ ਦੂਰੀਆਂ ਵਿੱਚ ਇੱਕੋ ਪੁਲ ਦੀ ਲੰਬਾਈ ਜੁੜੀ ਹੈ। ਦੂਰੀਆਂ ਘਟਾਉਣ ਨਾਲ ਗੱਡੀਆਂ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਫ਼ਰਕ ਮਿਲਦਾ ਹੈ।",
  ],
  104: [
    "The current helps the boat downstream and slows it upstream. Add its speed in the first case and subtract it in the second.",
    "धारा की दिशा में नाव की चाल बढ़ती है और धारा के विरुद्ध घटती है। पहले मामले में धारा की चाल जोड़ें और दूसरे में घटाएँ।",
    "ਵਹਾਅ ਦੇ ਨਾਲ ਕਿਸ਼ਤੀ ਦੀ ਚਾਲ ਵਧਦੀ ਹੈ ਤੇ ਵਹਾਅ ਦੇ ਉਲਟ ਘਟਦੀ ਹੈ। ਪਹਿਲੇ ਮਾਮਲੇ ਵਿੱਚ ਵਹਾਅ ਦੀ ਚਾਲ ਜੋੜੋ ਤੇ ਦੂਜੇ ਵਿੱਚ ਘਟਾਓ।",
  ],
  105: [
    "The current adds as much speed downstream as it takes away upstream. Adding the two speeds cancels its effect.",
    "धारा एक ओर जितनी चाल बढ़ाती है, दूसरी ओर उतनी ही घटाती है। दोनों चालें जोड़ने पर धारा का असर हट जाता है।",
    "ਵਹਾਅ ਇੱਕ ਪਾਸੇ ਜਿੰਨੀ ਚਾਲ ਵਧਾਉਂਦਾ ਹੈ, ਦੂਜੇ ਪਾਸੇ ਓਨੀ ਹੀ ਘਟਾਉਂਦਾ ਹੈ। ਦੋਵੇਂ ਚਾਲਾਂ ਜੋੜਨ ਨਾਲ ਵਹਾਅ ਦਾ ਅਸਰ ਮੁੱਕ ਜਾਂਦਾ ਹੈ।",
  ],
  107: [
    "For the same distance, the slower trip takes longer. Reverse the time ratio to get the speed ratio.",
    "बराबर दूरी के लिए कम चाल पर अधिक समय लगता है। चालों का अनुपात पाने के लिए समय का अनुपात उलटें।",
    "ਬਰਾਬਰ ਦੂਰੀ ਲਈ ਘੱਟ ਚਾਲ ਨਾਲ ਵੱਧ ਸਮਾਂ ਲੱਗਦਾ ਹੈ। ਚਾਲਾਂ ਦਾ ਅਨੁਪਾਤ ਲੱਭਣ ਲਈ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ਉਲਟਾਓ।",
  ],
  109: [
    "Work out the time for each part as distance divided by speed. The two times must add up to the given total.",
    "हर भाग का समय निकालने के लिए दूरी को उस भाग की चाल से भाग दें। दोनों समयों का योग दिए गए कुल समय के बराबर है।",
    "ਹਰ ਹਿੱਸੇ ਦਾ ਸਮਾਂ ਕੱਢਣ ਲਈ ਦੂਰੀ ਨੂੰ ਉਸ ਹਿੱਸੇ ਦੀ ਚਾਲ ਨਾਲ ਭਾਗ ਦਿਓ। ਦੋਵੇਂ ਸਮੇਂ ਜੋੜ ਕੇ ਦਿੱਤਾ ਕੁੱਲ ਸਮਾਂ ਮਿਲਣਾ ਚਾਹੀਦਾ ਹੈ।",
  ],
  110: [
    "The boat travels for the same time each way. The current helps one way and works against it on the return, so the speed difference is twice the current speed.",
    "दोनों ओर समय बराबर है। धारा एक ओर चाल बढ़ाती है और दूसरी ओर घटाती है। इसलिए चालों का अंतर धारा की चाल का दोगुना है।",
    "ਦੋਵੇਂ ਪਾਸੇ ਸਮਾਂ ਬਰਾਬਰ ਹੈ। ਵਹਾਅ ਇੱਕ ਪਾਸੇ ਚਾਲ ਵਧਾਉਂਦਾ ਤੇ ਦੂਜੇ ਪਾਸੇ ਘਟਾਉਂਦਾ ਹੈ। ਇਸ ਲਈ ਚਾਲਾਂ ਦਾ ਫ਼ਰਕ ਵਹਾਅ ਦੀ ਚਾਲ ਤੋਂ ਦੁੱਗਣਾ ਹੈ।",
  ],
  111: [
    "One boat gains exactly the speed the other loses to the current. Add their still-water speeds to find how fast the gap closes.",
    "धारा एक नाव की चाल जितनी बढ़ाती है, दूसरी की उतनी ही घटाती है। इसलिए दोनों नावों की शांत जल की चालें जोड़ें।",
    "ਵਹਾਅ ਇੱਕ ਕਿਸ਼ਤੀ ਦੀ ਚਾਲ ਜਿੰਨੀ ਵਧਾਉਂਦਾ ਹੈ, ਦੂਜੀ ਦੀ ਓਨੀ ਹੀ ਘਟਾਉਂਦਾ ਹੈ। ਇਸ ਲਈ ਦੋਵਾਂ ਦੀਆਂ ਸ਼ਾਂਤ ਪਾਣੀ ਵਾਲੀਆਂ ਚਾਲਾਂ ਜੋੜੋ।",
  ],
  112: [
    "A floating object drifts with the water. Its speed relative to the bank equals the speed of the current.",
    "बहती हुई वस्तु पानी के साथ चलती है। किनारे से देखने पर उसकी चाल धारा की चाल के बराबर होती है।",
    "ਤੈਰਦੀ ਵਸਤੂ ਪਾਣੀ ਦੇ ਨਾਲ ਵਹਿੰਦੀ ਹੈ। ਕੰਢੇ ਤੋਂ ਦੇਖਿਆਂ ਇਸ ਦੀ ਚਾਲ ਵਹਾਅ ਦੀ ਚਾਲ ਦੇ ਬਰਾਬਰ ਹੁੰਦੀ ਹੈ।",
  ],
  116: [
    "Find how long each runner takes for the full race. The difference is the winning margin in seconds.",
    "पूरी दौड़ के लिए दोनों का समय अलग-अलग निकालें। दोनों समयों का अंतर ही जीत का अंतर है।",
    "ਪੂਰੀ ਦੌੜ ਲਈ ਦੋਵਾਂ ਦਾ ਸਮਾਂ ਵੱਖ-ਵੱਖ ਕੱਢੋ। ਦੋਵਾਂ ਸਮਿਆਂ ਦਾ ਫ਼ਰਕ ਹੀ ਜਿੱਤ ਦਾ ਫ਼ਰਕ ਹੈ।",
  ],
  119: [
    "For a tie, both runners must reach the finish together. First find the faster runner’s time.",
    "बराबरी के लिए दोनों को एक साथ दौड़ पूरी करनी होगी। पहले तेज़ धावक का समय निकालें।",
    "ਬਰਾਬਰੀ ਲਈ ਦੋਵਾਂ ਨੇ ਇੱਕੋ ਸਮੇਂ ਦੌੜ ਪੂਰੀ ਕਰਨੀ ਹੈ। ਪਹਿਲਾਂ ਤੇਜ਼ ਦੌੜਾਕ ਦਾ ਸਮਾਂ ਕੱਢੋ।",
  ],
  121: [
    "Compare how far each runner gets in the time the runner ahead finishes. Link the two comparisons through B.",
    "आगे वाले धावक के दौड़ पूरी करने तक पीछे वाला कितनी दूरी तय करता है, यह देखें। बीच वाले धावक की मदद से दोनों अनुपात जोड़ें।",
    "ਅੱਗੇ ਵਾਲੇ ਦੌੜਾਕ ਦੇ ਦੌੜ ਪੂਰੀ ਕਰਨ ਤੱਕ ਪਿੱਛੇ ਵਾਲਾ ਕਿੰਨੀ ਦੂਰੀ ਤੈਅ ਕਰਦਾ ਹੈ, ਇਹ ਵੇਖੋ। ਵਿਚਕਾਰਲੇ ਦੌੜਾਕ ਰਾਹੀਂ ਦੋਵੇਂ ਅਨੁਪਾਤ ਜੋੜੋ।",
  ],
  123: [
    "Use the time when the winner finishes. Count only the seconds the other runner actually runs.",
    "विजेता के दौड़ पूरी करने तक दूसरे धावक को दौड़ने के लिए वास्तव में कितना समय मिला, यह देखें।",
    "ਜੇਤੂ ਦੇ ਦੌੜ ਪੂਰੀ ਕਰਨ ਤੱਕ ਦੂਜੇ ਦੌੜਾਕ ਨੂੰ ਅਸਲ ਵਿੱਚ ਦੌੜਨ ਲਈ ਕਿੰਨਾ ਸਮਾਂ ਮਿਲਿਆ, ਇਹ ਵੇਖੋ।",
  ],
  125: [
    "Add the two rates when they act in the same direction. When they act in opposite directions, subtract the slower rate.",
    "एक ही दिशा में दोनों चालें जोड़ें। विपरीत दिशाओं में छोटी चाल को बड़ी चाल से घटाएँ।",
    "ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਦੋਵੇਂ ਚਾਲਾਂ ਜੋੜੋ। ਉਲਟ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਵੱਡੀ ਚਾਲ ਵਿੱਚੋਂ ਛੋਟੀ ਚਾਲ ਘਟਾਓ।",
  ],
  126: [
    "The difference between the steps walked and the number of stationary steps comes from the movement of the escalator.",
    "व्यक्ति के चले कदमों और रुकी सीढ़ी के कुल पायदानों में अंतर सीढ़ी की गति के कारण है।",
    "ਵਿਅਕਤੀ ਦੇ ਤੁਰੇ ਕਦਮਾਂ ਅਤੇ ਰੁਕੀ ਪੌੜੀ ਦੇ ਕੁੱਲ ਡੰਡਿਆਂ ਦਾ ਫ਼ਰਕ ਪੌੜੀ ਦੀ ਚਾਲ ਕਾਰਨ ਹੈ।",
  ],
  127: [
    "Treat the whole escalator as one unit. The fraction covered each second is the sum of the rates one way and their difference the other way.",
    "पूरी सीढ़ी को एक इकाई मानें। एक दिशा में दोनों चालें जुड़ती हैं और दूसरी में घटती हैं।",
    "ਪੂਰੀ ਪੌੜੀ ਨੂੰ ਇੱਕ ਇਕਾਈ ਮੰਨੋ। ਇੱਕ ਦਿਸ਼ਾ ਵਿੱਚ ਦੋਵੇਂ ਚਾਲਾਂ ਜੁੜਦੀਆਂ ਹਨ ਤੇ ਦੂਜੀ ਵਿੱਚ ਘਟਦੀਆਂ ਹਨ।",
  ],
  128: [
    "Work with the fraction of the walkway covered in one second. Walking and the moving walkway both contribute to it.",
    "देखें कि एक सेकंड में रास्ते का कितना भाग तय होता है। व्यक्ति और चलती पट्टी दोनों का योगदान जोड़ें।",
    "ਵੇਖੋ ਕਿ ਇੱਕ ਸਕਿੰਟ ਵਿੱਚ ਰਸਤੇ ਦਾ ਕਿੰਨਾ ਹਿੱਸਾ ਤੈਅ ਹੁੰਦਾ ਹੈ। ਵਿਅਕਤੀ ਤੇ ਚੱਲਦੀ ਪੱਟੀ ਦੋਵਾਂ ਦਾ ਹਿੱਸਾ ਜੋੜੋ।",
  ],
};
lead[87] = lead[86]!;
lead[90] = lead[89]!;
lead[93] = lead[92]!;
lead[106] = lead[104]!;

export function reviewTsd(
  id: number,
  l: Locale,
  stem: string,
  lines: string[],
  raw: unknown,
) {
  const t = (...s: Words) => s[l === "en" ? 0 : l === "hi" ? 1 : 2];
  const p = (raw ?? {}) as Record<string, any>;
  const num = (key: string) =>
    Number(p[key]?.numerator) / Number(p[key]?.denominator);
  const dist = num("raceDistance");
  if (l === "en") {
    stem = stem
      .replace(/\b1 seconds\b/g, "1 second")
      .replace(/\b1 steps\b/g, "1 step")
      .replace(
        /^(During a timed journey|During a controlled road trial|In a timed journey|In a timed run), (a|an) /i,
        (_, prefix, word) => (word === "an" ? "An " : "A "),
      )
      .replace(/a taxi on a scheduled trip/gi, (s) => s[0] + " taxi")
      .replace(/a car on a highway trip/gi, (s) => s[0] + " car")
      .replace(/a school bus on its usual route/gi, (s) => s[0] + " bus")
      .replace(/a delivery van on a fixed route/gi, (s) => s[0] + " van")
      .replace("the identical distance", "the same distance")
      .replace("At a checkpoint instant, a slower vehicle", "A slower vehicle")
      .replace(
        "A tracking log records two same-direction vehicles moving",
        "Two vehicles travel in the same direction",
      )
      .replace("From an initial checkpoint separation of", "Starting")
      .replace(
        /^Starting ([\d.]+ km), two vehicles/,
        "Starting $1 apart, two vehicles",
      )
      .replace("must erase a lead of", "must make up a lead of")
      .replace("after time zero", "after the start")
      .replace(
        "Karan:Mohan in speed is",
        "The speeds of Karan and Mohan are in the ratio",
      )
      .replace(
        /(\w+):(\w+) in speed is/g,
        "The speeds of $1 and $2 are in the ratio",
      )
      .replace("How many metres start can", "How many metres of head start can")
      .replace("a time start of", "a head start of")
      .replace(
        "Find the winning time in",
        "Find the difference in finishing times in",
      )
      .replace("a 800 m race", "an 800 m race")
      .replace("a 80 m race", "an 80 m race")
      .replace("a 800 m", "an 800 m")

      .replace("The requested", "The");
    if (id >= 58 && id <= 70) {
      const split = stem.indexOf(". ");
      const rest = stem.slice(split + 2);
      if (
        split > 0 &&
        !/\d/.test(stem.slice(0, split)) &&
        /\bP\b/.test(rest) &&
        /\bQ\b/.test(rest) &&
        !/^They\b/.test(rest)
      )
        stem = rest;
      stem = stem.replace(
        /Their post-meeting times are (.+?) for (.+?) and (.+?) for (.+?)\. /,
        "After they meet, $2 takes $1 to reach Q and $4 takes $3 to reach P. ",
      );
    }
    if (id === 18)
      stem = stem.replace(
        /A logistics route takes (.+?) for (.+?) on its reference run\. At (.+?), what time is needed for a (.+?) assignment\?/,
        "A van covers $2 in $1. How long will it take to cover $4 at $3?",
      );
    if (id === 125)
      stem = stem.replace(
        /a (\d+) steps moving surface/,
        "an escalator with $1 steps",
      );
    if (id === 123)
      stem = stem.replace(
        /Find (\w+)'s margin\.|By how much does (\w+) win\?/g,
        (_, a, b) => `By how many metres does ${a ?? b} win?`,
      );
  }
  if (l === "hi")
    stem = stem
      .replaceAll("2वीं", "दूसरी")
      .replaceAll("3वीं", "तीसरी")
      .replaceAll("अनुप्रवाह", "धारा की दिशा में")
      .replaceAll("ऊर्ध्वप्रवाह", "धारा के विरुद्ध");
  if (l === "pa")
    stem = stem.replaceAll("2ਵੀਂ", "ਦੂਜੀ").replaceAll("3ਵੀਂ", "ਤੀਜੀ");
  // A ratio alone cannot determine a time in seconds or a length from a time gap.
  if (
    (id === 116 ||
      (id === 118 && p.mode === "TIME_LEAD") ||
      (id === 119 && p.mode === "TIME_DELAY")) &&
    /ratio|अनुपात|ਅਨੁਪਾਤ|\d\s*:\s*\d/i.test(stem)
  ) {
    const a = num(id === 119 ? "fasterSpeed" : "winnerSpeed"),
      b = num(id === 119 ? "slowerSpeed" : "loserSpeed");
    if (a > b && b > 0) {
      const intro = t(
        `A and B run at ${a} m/s and ${b} m/s respectively. `,
        `A और B की चाल क्रमशः ${a} और ${b} मीटर/सेकंड है। `,
        `A ਅਤੇ B ਦੀ ਚਾਲ ਕ੍ਰਮਵਾਰ ${a} ਅਤੇ ${b} ਮੀਟਰ/ਸਕਿੰਟ ਹੈ। `,
      );
      stem =
        intro +
        (id === 116
          ? t(
              `In a ${dist} m race, how many seconds before B does A finish?`,
              `${dist} मीटर की दौड़ में A, B से कितने सेकंड पहले दौड़ पूरी करेगा?`,
              `${dist} ਮੀਟਰ ਦੀ ਦੌੜ ਵਿੱਚ A, B ਤੋਂ ਕਿੰਨੇ ਸਕਿੰਟ ਪਹਿਲਾਂ ਦੌੜ ਪੂਰੀ ਕਰੇਗਾ?`,
            )
          : id === 118
            ? t(
                `A finishes ${num("timeLead")} seconds before B. How long is the race?`,
                `A, B से ${num("timeLead")} सेकंड पहले दौड़ पूरी करता है। दौड़ कितने मीटर की है?`,
                `A, B ਤੋਂ ${num("timeLead")} ਸਕਿੰਟ ਪਹਿਲਾਂ ਦੌੜ ਪੂਰੀ ਕਰਦਾ ਹੈ। ਦੌੜ ਕਿੰਨੇ ਮੀਟਰ ਦੀ ਹੈ?`,
              )
            : t(
                `In a ${dist} m race, how many seconds before A should B start so that they finish together?`,
                `${dist} मीटर की दौड़ में दोनों एक साथ पहुँचें, इसके लिए B को A से कितने सेकंड पहले दौड़ना शुरू करना चाहिए?`,
                `${dist} ਮੀਟਰ ਦੀ ਦੌੜ ਵਿੱਚ ਦੋਵੇਂ ਇਕੱਠੇ ਪਹੁੰਚਣ ਲਈ B ਨੂੰ A ਤੋਂ ਕਿੰਨੇ ਸਕਿੰਟ ਪਹਿਲਾਂ ਦੌੜ ਸ਼ੁਰੂ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ?`,
              ));
    }
  }
  if (id === 105 && lines.length > 1)
    lines = [
      t(
        "The current increases the downstream speed and reduces the upstream speed by the same amount. Half the sum gives the boat’s speed in still water, and half the difference gives the current speed.",
        "धारा जितनी चाल बढ़ाती है, उलटी दिशा में उतनी ही घटाती है। दोनों चालों के योग का आधा नाव की शांत जल में चाल है और अंतर का आधा धारा की चाल है।",
        "ਵਹਾਅ ਜਿੰਨੀ ਚਾਲ ਵਧਾਉਂਦਾ ਹੈ, ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ ਓਨੀ ਹੀ ਘਟਾਉਂਦਾ ਹੈ। ਚਾਲਾਂ ਦੇ ਜੋੜ ਦਾ ਅੱਧ ਸ਼ਾਂਤ ਪਾਣੀ ਵਿੱਚ ਕਿਸ਼ਤੀ ਦੀ ਚਾਲ ਹੈ ਅਤੇ ਫ਼ਰਕ ਦਾ ਅੱਧ ਵਹਾਅ ਦੀ ਚਾਲ ਹੈ।",
      ),
      ...lines.slice(1),
    ];
  else if (
    lead[id] &&
    lines.length > 1 &&
    (id === 109 || !/[=]|^\d+\s*[÷×]/.test(lines[0]!)) &&
    lines.slice(1).some((s) => /\d/.test(s))
  )
    lines = [t(...lead[id]!), ...lines.slice(1)];
  if (l === "en") {
    lines = lines
      .map((s) => s.replace(/\b1 seconds\b/g, "1 second"))
      .filter(
        (s) =>
          !/^(Match the units, then|Check which unit|Use the exact conversion factor|Convert the (distance|time) once|Divide the total time by the time needed for 1 km|Completed time \+ remaining|In partial-route questions|Use the relative-speed rule|Same direction →|Pursuit time →|Head start ÷ catch-up|Relative distance = relative speed|First find the old speed|Apply only the declared)/.test(
            s,
          ),
      );
    if (id <= 7 || id === 22) {
      const merged: string[] = [];
      for (const s of lines) {
        if (/^=/.test(s) && merged.length) merged[merged.length - 1] += " " + s;
        else if (
          !/^Answer = /.test(s) ||
          !merged.some((z) => z.includes(s.slice(9).replace(/\.$/, "")))
        )
          merged.push(s);
      }
      lines = merged;
      if (
        id <= 3 &&
        lines.length > 1 &&
        lines
          .slice(1)
          .some((s) =>
            s
              .toLowerCase()
              .startsWith(lines[0]!.toLowerCase().replace(/\.$/, "")),
          )
      )
        lines.shift();
    }
    if (id === 17 || id === 18)
      lines = lines
        .filter((s) => !/^Speed on the first trip/.test(s))
        .map((s) => s.replace(", not the first speed, so", ", so"));
  }
  return { stem, lines };
}
