import {idea} from "./advanced-review";
// Additional review-only states for counting problems with small original pools.
// Keep all three presentations linked to the same numerical model.
type Lang = "en" | "hi" | "pa";
type Copy = [string,string,string];
const fact=(n:number):number=>n<2?1:n*fact(n-1);
const choose=(n:number,k:number)=>k<0||k>n?0:fact(n)/fact(k)/fact(n-k);
const C=(n:number,k:number)=>"\\binom{"+n+"}{"+k+"}";
const X=" \\times ";
const M=(s:string)=>"\\("+s+"\\)";
const product=(a:number[])=>a.reduce((p,v)=>p*v,1);
const panels:Record<number,number[][]>={
  154:[[4,6,5],[6,7,6],[4,8,5],[6,8,7],[8,9,6]],
  155:[[5,6,5],[6,7,5],[5,7,6],[7,6,6],[6,8,4]],
  160:[[6,5,4,3,2,2],[5,4,3,2,2,1],[7,5,4,2,3,1],[6,4,5,2,2,2],[8,6,5,3,2,1]],
  161:[[5,4,4,3],[6,5,4,4],[4,5,3,4],[5,6,4,3],[6,4,5,3]],
  169:[[5,6,5,3],[6,7,6,3],[5,8,6,2],[6,8,5,4],[7,7,6,4]],
  170:[[6,7,6,3],[5,6,5,3],[5,8,6,2],[6,8,5,4],[7,8,6,4]],
  173:[[12,5,6,2],[10,4,5,2],[11,4,5,3],[13,6,6,4],[12,4,6,3]],
  174:[[12,5,6,2,3],[11,5,5,2,3],[12,6,5,1,3],[13,6,6,3,4],[10,4,5,1,2]],
  175:[[5,6,7,2,1],[6,6,7,3,2],[5,7,5,2,2],[7,8,6,3,2],[6,8,5,2,3]],
  176:[[5,6,7,1,3],[5,7,5,2,4],[6,8,5,2,3],[6,7,6,1,3],[7,8,6,3,5]],
  234:[[8,3,4],[9,4,3],[10,3,5],[12,4,5],[11,5,4]],
  235:[[10,4,4],[8,3,3],[12,4,3],[11,5,3],[13,4,5]],
  262:[[9,3,4,5],[6,2,3,4],[7,4,4,4],[8,3,5,6],[10,5,5,6]],
};
const copy:Record<number,Copy>={
  112: ["Of @a dancers, two form a duet and three others form a trio. In how many ways can the dancers line up if the members of each group must stand together?","@a नर्तकों में से दो की एक जोड़ी और तीन अन्य का एक समूह है। यदि हर समूह के सदस्य साथ खड़े हों, तो सभी नर्तक कितने तरीकों से एक पंक्ति में खड़े हो सकते हैं?","@a ਨੱਚਣ ਵਾਲਿਆਂ ਵਿੱਚੋਂ ਦੋ ਦੀ ਇੱਕ ਜੋੜੀ ਹੈ ਤੇ ਤਿੰਨ ਹੋਰਾਂ ਦਾ ਇੱਕ ਸਮੂਹ ਹੈ। ਜੇ ਹਰੇਕ ਸਮੂਹ ਦੇ ਮੈਂਬਰ ਇਕੱਠੇ ਖੜ੍ਹਨ ਤਾਂ ਸਾਰੇ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਖੜ੍ਹ ਸਕਦੇ ਹਨ?"],
  113: ["A photographer lines up @a people, including three married couples. How many arrangements keep each person next to their spouse?","@a लोगों में तीन विवाहित जोड़े हैं। फ़ोटो के लिए सभी एक पंक्ति में कितने तरीकों से खड़े हो सकते हैं यदि हर पति-पत्नी साथ खड़े हों?","@a ਲੋਕਾਂ ਵਿੱਚ ਤਿੰਨ ਵਿਆਹੇ ਜੋੜੇ ਹਨ। ਫ਼ੋਟੋ ਲਈ ਸਾਰੇ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਖੜ੍ਹ ਸਕਦੇ ਹਨ ਜੇ ਹਰ ਜੋੜੇ ਦੇ ਦੋਵੇਂ ਜੀਅ ਨਾਲ-ਨਾਲ ਖੜ੍ਹਨ?"],
  120: ["A row of @a performers includes a duet and a separate trio. Each group must stay together, with at least one other performer between the groups. How many rows are possible?","@a कलाकारों में दो का एक समूह और तीन अन्य का दूसरा समूह है। हर समूह के सदस्य साथ खड़े हों और दोनों समूहों के बीच कम-से-कम एक अन्य कलाकार हो। ऐसी कितनी पंक्तियाँ बन सकती हैं?","@a ਕਲਾਕਾਰਾਂ ਵਿੱਚ ਦੋ ਦਾ ਇੱਕ ਸਮੂਹ ਤੇ ਤਿੰਨ ਹੋਰਾਂ ਦਾ ਦੂਜਾ ਸਮੂਹ ਹੈ। ਹਰ ਸਮੂਹ ਦੇ ਮੈਂਬਰ ਇਕੱਠੇ ਖੜ੍ਹਨ ਤੇ ਦੋਵਾਂ ਸਮੂਹਾਂ ਵਿਚਕਾਰ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਹੋਰ ਕਲਾਕਾਰ ਹੋਵੇ। ਕਿੰਨੀਆਂ ਵੱਖਰੀਆਂ ਕਤਾਰਾਂ ਬਣ ਸਕਦੀਆਂ ਹਨ?"],
  122: ["Among @a different files, A and B must be side by side. Files C, D and E must not occupy three consecutive places in any order. How many shelf arrangements are possible?","@a अलग-अलग फ़ाइलों में A और B साथ रखनी हैं। C, D और E किसी भी क्रम में लगातार तीन स्थानों पर नहीं होनी चाहिए। सभी फ़ाइलों को शेल्फ़ पर कितने तरीकों से रख सकते हैं?","@a ਵੱਖ-ਵੱਖ ਫ਼ਾਈਲਾਂ ਵਿੱਚੋਂ A ਤੇ B ਇਕੱਠੀਆਂ ਰੱਖਣੀਆਂ ਹਨ। C, D ਤੇ E ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ ਲਗਾਤਾਰ ਤਿੰਨ ਥਾਵਾਂ ਉੱਤੇ ਨਹੀਂ ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ। ਸਾਰੀਆਂ ਫ਼ਾਈਲਾਂ ਸ਼ੈਲਫ਼ ਉੱਤੇ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਰੱਖ ਸਕਦੇ ਹੋ?"],
  133: ["A school choir has @a boys and @b girls. In how many ways can they stand in a row if boys and girls alternate?","स्कूल के गायन दल में @a लड़के और @b लड़कियाँ हैं। लड़के और लड़कियाँ बारी-बारी से एक पंक्ति में कितने तरीकों से खड़े हो सकते हैं?","ਸਕੂਲ ਦੀ ਗਾਇਨ ਟੋਲੀ ਵਿੱਚ @a ਮੁੰਡੇ ਤੇ @b ਕੁੜੀਆਂ ਹਨ। ਮੁੰਡੇ ਤੇ ਕੁੜੀਆਂ ਵਾਰੀ-ਵਾਰੀ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਖੜ੍ਹ ਸਕਦੇ ਹਨ?"],
  134: ["In how many ways can @a boys and @b girls line up so that no two boys and no two girls stand next to each other?","@a लड़के और @b लड़कियाँ एक पंक्ति में कितने तरीकों से खड़े हो सकते हैं यदि न दो लड़के साथ हों और न दो लड़कियाँ?","@a ਮੁੰਡੇ ਤੇ @b ਕੁੜੀਆਂ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਖੜ੍ਹ ਸਕਦੇ ਹਨ ਜੇ ਨਾ ਦੋ ਮੁੰਡੇ ਨਾਲ-ਨਾਲ ਹੋਣ ਤੇ ਨਾ ਦੋ ਕੁੜੀਆਂ?"],
  135: ["Each of @a red cards and @b blue cards bears a different number. How many rows alternate in colour and start with a red card?","@a लाल और @b नीले कार्डों पर अलग-अलग संख्याएँ लिखी हैं। पहले लाल कार्ड रखकर दोनों रंगों के कार्ड बारी-बारी से कितने तरीकों से रख सकते हैं?","@a ਲਾਲ ਤੇ @b ਨੀਲੇ ਕਾਰਡਾਂ ਉੱਤੇ ਵੱਖ-ਵੱਖ ਸੰਖਿਆਵਾਂ ਲਿਖੀਆਂ ਹਨ। ਪਹਿਲਾਂ ਲਾਲ ਕਾਰਡ ਰੱਖ ਕੇ ਦੋਵਾਂ ਰੰਗਾਂ ਦੇ ਕਾਰਡ ਵਾਰੀ-ਵਾਰੀ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਰੱਖ ਸਕਦੇ ਹੋ?"],
  143: ["There are @a different files. Files A, B and C must be placed in positions @b, @c and @d respectively from the left. How many orders are possible?","@a अलग-अलग फ़ाइलों में A, B और C को बाएँ से क्रमशः @b, @c और @d स्थान पर रखना है। सभी फ़ाइलें कितने क्रमों में रखी जा सकती हैं?","@a ਵੱਖ-ਵੱਖ ਫ਼ਾਈਲਾਂ ਵਿੱਚੋਂ A, B ਤੇ C ਨੂੰ ਖੱਬੇ ਪਾਸਿਓਂ ਕ੍ਰਮਵਾਰ @b, @c ਤੇ @d ਨੰਬਰ ਦੀਆਂ ਥਾਵਾਂ ਉੱਤੇ ਰੱਖਣਾ ਹੈ। ਸਾਰੀਆਂ ਫ਼ਾਈਲਾਂ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਰੱਖ ਸਕਦੇ ਹੋ?"],
  144: ["A shelf holds @a different books. Three history books must occupy positions @b, @c and @d from the left, in any order. How many arrangements are possible?","@a अलग-अलग पुस्तकों में इतिहास की तीन पुस्तकें हैं। इन्हें बाएँ से @b, @c और @d स्थान पर किसी भी क्रम में रखना है। सभी पुस्तकों को कितने तरीकों से रख सकते हैं?","@a ਵੱਖ-ਵੱਖ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਤਿੰਨ ਇਤਿਹਾਸ ਦੀਆਂ ਹਨ। ਇਨ੍ਹਾਂ ਨੂੰ ਖੱਬੇ ਪਾਸਿਓਂ @b, @c ਤੇ @d ਨੰਬਰ ਦੀਆਂ ਥਾਵਾਂ ਉੱਤੇ ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖਣਾ ਹੈ। ਸਾਰੀਆਂ ਕਿਤਾਬਾਂ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਰੱਖ ਸਕਦੇ ਹੋ?"],
  154: ["A school needs a committee of @a members from @b teachers and @c students. How many committees have equal numbers of teachers and students?","स्कूल में @a सदस्यों की समिति @b शिक्षकों और @c विद्यार्थियों में से बनानी है। शिक्षकों और विद्यार्थियों की संख्या बराबर हो तो कितनी समितियाँ बन सकती हैं?","ਸਕੂਲ ਵਿੱਚ @a ਮੈਂਬਰਾਂ ਦੀ ਕਮੇਟੀ @b ਅਧਿਆਪਕਾਂ ਤੇ @c ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ ਬਣਾਉਣੀ ਹੈ। ਜੇ ਅਧਿਆਪਕਾਂ ਤੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਬਰਾਬਰ ਹੋਵੇ ਤਾਂ ਕਿੰਨੀਆਂ ਕਮੇਟੀਆਂ ਬਣ ਸਕਦੀਆਂ ਹਨ?"],
  155: ["A panel of @a members is chosen from @b women and @c men. In how many panels do women outnumber men?","@b महिलाओं और @c पुरुषों में से @a सदस्यों की समिति बनानी है। कितनी समितियों में महिलाओं की संख्या पुरुषों से अधिक होगी?","@b ਔਰਤਾਂ ਤੇ @c ਮਰਦਾਂ ਵਿੱਚੋਂ @a ਮੈਂਬਰਾਂ ਦੀ ਕਮੇਟੀ ਬਣਾਉਣੀ ਹੈ। ਕਿੰਨੀਆਂ ਕਮੇਟੀਆਂ ਵਿੱਚ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਮਰਦਾਂ ਤੋਂ ਵੱਧ ਹੋਵੇਗੀ?"],
  160: ["A college has @a teachers, @b clerks and @c officers available for election duty. How many teams of @d teachers, @e clerks and @f officers can it form?","चुनाव ड्यूटी के लिए @a शिक्षक, @b लिपिक और @c अधिकारी उपलब्ध हैं। @d शिक्षकों, @e लिपिकों और @f अधिकारियों की कितनी अलग टीमें बनाई जा सकती हैं?","ਚੋਣ ਡਿਊਟੀ ਲਈ @a ਅਧਿਆਪਕ, @b ਕਲਰਕ ਤੇ @c ਅਧਿਕਾਰੀ ਉਪਲਬਧ ਹਨ। @d ਅਧਿਆਪਕਾਂ, @e ਕਲਰਕਾਂ ਤੇ @f ਅਧਿਕਾਰੀਆਂ ਦੀਆਂ ਕਿੰਨੀਆਂ ਵੱਖਰੀਆਂ ਟੀਮਾਂ ਬਣ ਸਕਦੀਆਂ ਹਨ?"],
  161: ["A college chooses @a representatives from @b teachers, @c clerks and @d officers. How many selections include at least one person from each group?","@b शिक्षकों, @c लिपिकों और @d अधिकारियों में से @a प्रतिनिधि चुनने हैं। यदि हर वर्ग से कम-से-कम एक प्रतिनिधि हो तो कितने तरीके हैं?","@b ਅਧਿਆਪਕਾਂ, @c ਕਲਰਕਾਂ ਤੇ @d ਅਧਿਕਾਰੀਆਂ ਵਿੱਚੋਂ @a ਨੁਮਾਇੰਦੇ ਚੁਣਨੇ ਹਨ। ਜੇ ਹਰ ਵਰਗ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਨੁਮਾਇੰਦਾ ਹੋਵੇ ਤਾਂ ਕਿੰਨੇ ਤਰੀਕੇ ਹਨ?"],
  169: ["A committee of @a is chosen from @b women and @c men. Meera must serve on it. How many committees include exactly @d women, counting Meera?","@b महिलाओं और @c पुरुषों में से @a सदस्यों की समिति बनानी है। मीरा को चुनना अनिवार्य है। मीरा समेत ठीक @d महिलाओं वाली कितनी समितियाँ बन सकती हैं?","@b ਔਰਤਾਂ ਤੇ @c ਮਰਦਾਂ ਵਿੱਚੋਂ @a ਮੈਂਬਰਾਂ ਦੀ ਕਮੇਟੀ ਬਣਾਉਣੀ ਹੈ। ਮੀਰਾ ਨੂੰ ਚੁਣਨਾ ਲਾਜ਼ਮੀ ਹੈ। ਮੀਰਾ ਸਮੇਤ ਠੀਕ @d ਔਰਤਾਂ ਵਾਲੀਆਂ ਕਿੰਨੀਆਂ ਕਮੇਟੀਆਂ ਬਣ ਸਕਦੀਆਂ ਹਨ?"],
  170: ["A panel of @a must be chosen from @b men and @c women. One of the men has withdrawn. How many panels can be formed with exactly @d men?","@b पुरुषों और @c महिलाओं में से @a सदस्यों की समिति बनानी है। एक पुरुष ने अपना नाम वापस ले लिया है। ठीक @d पुरुषों वाली कितनी समितियाँ बन सकती हैं?","@b ਮਰਦਾਂ ਤੇ @c ਔਰਤਾਂ ਵਿੱਚੋਂ @a ਮੈਂਬਰਾਂ ਦੀ ਕਮੇਟੀ ਬਣਾਉਣੀ ਹੈ। ਇੱਕ ਮਰਦ ਨੇ ਆਪਣਾ ਨਾਂ ਵਾਪਸ ਲੈ ਲਿਆ ਹੈ। ਠੀਕ @d ਮਰਦਾਂ ਵਾਲੀਆਂ ਕਿੰਨੀਆਂ ਕਮੇਟੀਆਂ ਬਣ ਸਕਦੀਆਂ ਹਨ?"],
  173: ["Of @a volunteers, @b are trained in first aid. How many teams of @c include at least @d trained volunteers?","@a स्वयंसेवकों में से @b ने प्राथमिक उपचार का प्रशिक्षण लिया है। @c सदस्यों की कितनी टीमों में कम-से-कम @d प्रशिक्षित स्वयंसेवक होंगे?","@a ਵਲੰਟੀਅਰਾਂ ਵਿੱਚੋਂ @b ਨੇ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਦੀ ਸਿਖਲਾਈ ਲਈ ਹੈ। @c ਮੈਂਬਰਾਂ ਦੀਆਂ ਕਿੰਨੀਆਂ ਟੀਮਾਂ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ @d ਸਿਖਲਾਈ ਪ੍ਰਾਪਤ ਵਲੰਟੀਅਰ ਹੋਣਗੇ?"],
  174: ["A cricket squad of @a players includes @b bowlers. How many groups of @c players for a practice session contain at least @d and at most @e bowlers?","क्रिकेट के @a खिलाड़ियों में @b गेंदबाज़ हैं। अभ्यास के लिए @c खिलाड़ियों के कितने समूहों में कम-से-कम @d और अधिक-से-अधिक @e गेंदबाज़ होंगे?","ਕ੍ਰਿਕਟ ਦੇ @a ਖਿਡਾਰੀਆਂ ਵਿੱਚੋਂ @b ਗੇਂਦਬਾਜ਼ ਹਨ। ਅਭਿਆਸ ਲਈ @c ਖਿਡਾਰੀਆਂ ਦੇ ਕਿੰਨੇ ਸਮੂਹਾਂ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ @d ਅਤੇ ਵੱਧ ਤੋਂ ਵੱਧ @e ਗੇਂਦਬਾਜ਼ ਹੋਣਗੇ?"],
  175: ["A delegation of @a is chosen from @b doctors and @c nurses. How many delegations have at least @d doctors and at least @e nurses?","@b डॉक्टरों और @c नर्सों में से @a लोगों का दल बनाना है। कम-से-कम @d डॉक्टर और कम-से-कम @e नर्सें रखने के कितने तरीके हैं?","@b ਡਾਕਟਰਾਂ ਤੇ @c ਨਰਸਾਂ ਵਿੱਚੋਂ @a ਜਣਿਆਂ ਦਾ ਦਲ ਬਣਾਉਣਾ ਹੈ। ਘੱਟੋ-ਘੱਟ @d ਡਾਕਟਰ ਤੇ ਘੱਟੋ-ਘੱਟ @e ਨਰਸਾਂ ਵਾਲੇ ਕਿੰਨੇ ਦਲ ਬਣ ਸਕਦੇ ਹਨ?"],
  176: ["A relay squad of @a runners is chosen from @b seniors and @c juniors. How many squads have at least @d and at most @e seniors?","@b सीनियर और @c जूनियर धावकों में से @a की टीम बनानी है। कितनी टीमों में कम-से-कम @d और अधिक-से-अधिक @e सीनियर धावक होंगे?","@b ਸੀਨੀਅਰ ਤੇ @c ਜੂਨੀਅਰ ਦੌੜਾਕਾਂ ਵਿੱਚੋਂ @a ਦੀ ਟੀਮ ਬਣਾਉਣੀ ਹੈ। ਕਿੰਨੀਆਂ ਟੀਮਾਂ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ @d ਅਤੇ ਵੱਧ ਤੋਂ ਵੱਧ @e ਸੀਨੀਅਰ ਦੌੜਾਕ ਹੋਣਗੇ?"],
  179: ["Among @a guests at a round table, Aman and Kiran must sit next to each other. How many seating arrangements are possible?","गोल मेज़ पर @a अतिथियों को बैठाना है। अमन और किरण साथ बैठें तो कितनी बैठक व्यवस्थाएँ संभव हैं?","ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ @a ਮਹਿਮਾਨ ਬਿਠਾਉਣੇ ਹਨ। ਜੇ ਅਮਨ ਤੇ ਕਿਰਨ ਨਾਲ-ਨਾਲ ਬੈਠਣ ਤਾਂ ਮਹਿਮਾਨਾਂ ਨੂੰ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਬਿਠਾ ਸਕਦੇ ਹੋ?"],
  180: ["In how many ways can @a friends sit around a round table if Ravi and Neha must not be neighbours?","@a मित्र गोल मेज़ के चारों ओर कितने तरीकों से बैठ सकते हैं यदि रवि और नेहा पास-पास न बैठें?","@a ਦੋਸਤ ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਬੈਠ ਸਕਦੇ ਹਨ ਜੇ ਰਵੀ ਤੇ ਨੇਹਾ ਨਾਲ-ਨਾਲ ਨਾ ਬੈਠਣ?"],
  189: ["There are @a people and as many equally spaced seats around a round table. In how many arrangements do A and B sit directly opposite each other?","गोल मेज़ के चारों ओर बराबर दूरी पर रखी कुर्सियों पर @a लोगों को बैठाना है। सभी कुर्सियाँ भरी जाएँ और A व B आमने-सामने बैठें तो कितने तरीके हैं?","ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ ਬਰਾਬਰ ਵਿੱਥ ਉੱਤੇ ਰੱਖੀਆਂ ਕੁਰਸੀਆਂ ਉੱਤੇ @a ਜਣਿਆਂ ਨੂੰ ਬਿਠਾਉਣਾ ਹੈ। ਜੇ ਸਾਰੀਆਂ ਕੁਰਸੀਆਂ ਭਰਨ ਤੇ A ਅਤੇ B ਆਹਮੋ-ਸਾਹਮਣੇ ਬੈਠਣ ਤਾਂ ਕਿੰਨੇ ਤਰੀਕੇ ਹਨ?"],
  194: ["Among @a friends seated around a round table are A, B and C. Starting at A and moving clockwise, B must be reached before C. How many arrangements are possible?","गोल मेज़ पर @a मित्रों में A, B और C भी हैं। A से घड़ी की दिशा में चलने पर B पहले और C बाद में आए। ऐसी कितनी व्यवस्थाएँ हैं?","ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ @a ਦੋਸਤਾਂ ਵਿੱਚ A, B ਤੇ C ਵੀ ਹਨ। A ਤੋਂ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਚੱਲਣ ਉੱਤੇ B ਪਹਿਲਾਂ ਤੇ C ਬਾਅਦ ਵਿੱਚ ਆਵੇ। ਅਜਿਹੇ ਕਿੰਨੇ ਕ੍ਰਮ ਹਨ?"],
  195: ["Of @a guests at a round table, A, B, C and D must appear in that clockwise order. Other guests may sit between them. How many arrangements are possible?","गोल मेज़ पर @a अतिथियों में A, B, C और D घड़ी की दिशा में इसी क्रम में बैठें। उनके बीच अन्य अतिथि बैठ सकते हैं। बैठने के कितने तरीके हैं?","ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ @a ਮਹਿਮਾਨਾਂ ਵਿੱਚ A, B, C ਤੇ D ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਬੈਠਣ। ਵਿਚਕਾਰ ਹੋਰ ਮਹਿਮਾਨ ਬੈਠ ਸਕਦੇ ਹਨ। ਬੈਠਣ ਦੇ ਕਿੰਨੇ ਤਰੀਕੇ ਹਨ?"],
  196: ["How many ways can @a teachers and @b students sit around a round table if teachers and students alternate?","@a शिक्षक और @b विद्यार्थी गोल मेज़ के चारों ओर बारी-बारी से कितने तरीकों से बैठ सकते हैं?","@a ਅਧਿਆਪਕ ਤੇ @b ਵਿਦਿਆਰਥੀ ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ ਵਾਰੀ-ਵਾਰੀ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਬੈਠ ਸਕਦੇ ਹਨ?"],
  234: ["In how many ways can @a identical coins be shared among @b children if Simran must receive at least @c coins and the others may receive none?","@a एक जैसे सिक्के सिमरन सहित @b बच्चों में बाँटने हैं। सिमरन को कम-से-कम @c सिक्के मिलें और बाकी को कोई सिक्का न भी मिले तो कितने तरीके हैं?","@a ਇੱਕੋ ਜਿਹੇ ਸਿੱਕੇ ਸਿਮਰਨ ਸਮੇਤ @b ਬੱਚਿਆਂ ਵਿੱਚ ਵੰਡਣੇ ਹਨ। ਸਿਮਰਨ ਨੂੰ ਘੱਟੋ-ਘੱਟ @c ਸਿੱਕੇ ਮਿਲਣ ਤੇ ਬਾਕੀਆਂ ਨੂੰ ਕੋਈ ਸਿੱਕਾ ਨਾ ਵੀ ਮਿਲੇ ਤਾਂ ਕਿੰਨੇ ਤਰੀਕੇ ਹਨ?"],
  235: ["A teacher distributes @a identical pencils among @b children. One particular child must get at least @c pencils and every other child at least one. How many distributions are possible?","@b बच्चों में @a एक जैसी पेंसिलें बाँटनी हैं। एक तय बच्चे को कम-से-कम @c पेंसिलें और हर दूसरे बच्चे को कम-से-कम एक पेंसिल मिले। कितने तरीके हैं?","@b ਬੱਚਿਆਂ ਵਿੱਚ @a ਇੱਕੋ ਜਿਹੀਆਂ ਪੈਨਸਿਲਾਂ ਵੰਡਣੀਆਂ ਹਨ। ਇੱਕ ਖ਼ਾਸ ਬੱਚੇ ਨੂੰ ਘੱਟੋ-ਘੱਟ @c ਪੈਨਸਿਲਾਂ ਅਤੇ ਬਾਕੀ ਹਰ ਬੱਚੇ ਨੂੰ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਪੈਨਸਿਲ ਮਿਲੇ। ਕਿੰਨੇ ਤਰੀਕੇ ਹਨ?"],
  262: ["Three boxes A, B and C hold at most @b, @c and @d balls respectively. In how many ways can @a identical balls be distributed among them if boxes may be left empty?","डिब्बों A, B और C में अधिक-से-अधिक क्रमशः @b, @c और @d गेंदें आ सकती हैं। @a एक जैसी गेंदें इन डिब्बों में कितने तरीकों से बाँट सकते हैं यदि डिब्बे खाली भी रह सकते हैं?","ਡੱਬਿਆਂ A, B ਤੇ C ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਕ੍ਰਮਵਾਰ @b, @c ਤੇ @d ਗੇਂਦਾਂ ਆ ਸਕਦੀਆਂ ਹਨ। @a ਇੱਕੋ ਜਿਹੀਆਂ ਗੇਂਦਾਂ ਇਨ੍ਹਾਂ ਡੱਬਿਆਂ ਵਿੱਚ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਵੰਡ ਸਕਦੇ ਹੋ ਜੇ ਡੱਬੇ ਖਾਲੀ ਵੀ ਰਹਿ ਸਕਦੇ ਹਨ?"],
};

const alternate:Record<number,Copy>={
  112: ["A shelf has @a distinct books, including a two-volume novel and a three-volume history. How many orders keep the volumes of each work together, in any internal order?", "@a अलग पुस्तकों में एक उपन्यास के दो और इतिहास के तीन खंड हैं। हर कृति के सभी खंड साथ रहें और उनका आपसी क्रम कोई भी हो तो कितने क्रम संभव हैं?", "@a ਵੱਖਰੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚ ਇੱਕ ਨਾਵਲ ਦੇ ਦੋ ਤੇ ਇਤਿਹਾਸ ਦੇ ਤਿੰਨ ਭਾਗ ਹਨ। ਹਰ ਰਚਨਾ ਦੇ ਭਾਗ ਇਕੱਠੇ ਰਹਿਣ ਤੇ ਆਪਸੀ ਕ੍ਰਮ ਕੋਈ ਵੀ ਹੋਵੇ ਤਾਂ ਕਿੰਨੇ ਕ੍ਰਮ ਬਣਦੇ ਹਨ?"],
  113: ["A shelf holds @a different books, including three works of two volumes each. In how many orders are both volumes of every work adjacent?", "@a अलग पुस्तकों में तीन कृतियों के दो-दो खंड हैं। हर कृति के दोनों खंड साथ रखकर सभी पुस्तकें कितने तरीकों से सजा सकते हैं?", "@a ਵੱਖਰੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚ ਤਿੰਨ ਰਚਨਾਵਾਂ ਦੇ ਦੋ-ਦੋ ਭਾਗ ਹਨ। ਹਰ ਰਚਨਾ ਦੇ ਦੋਵੇਂ ਭਾਗ ਇਕੱਠੇ ਰੱਖ ਕੇ ਕਿਤਾਬਾਂ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਸਜਾ ਸਕਦੇ ਹੋ?"],
  120: ["Of @a different books, two are on music and three on art. Each subject must stay together, with at least one other book between the two groups. How many shelf orders are possible?", "@a अलग पुस्तकों में दो संगीत की और तीन कला की हैं। दोनों विषयों की पुस्तकें अपने-अपने समूह में साथ रहें और समूहों के बीच कम-से-कम एक अन्य पुस्तक हो। कितने क्रम संभव हैं?", "@a ਵੱਖਰੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚ ਦੋ ਸੰਗੀਤ ਦੀਆਂ ਤੇ ਤਿੰਨ ਕਲਾ ਦੀਆਂ ਹਨ। ਹਰ ਵਿਸ਼ੇ ਦੀਆਂ ਕਿਤਾਬਾਂ ਇਕੱਠੀਆਂ ਰਹਿਣ ਤੇ ਦੋਵਾਂ ਸਮੂਹਾਂ ਵਿਚਕਾਰ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਹੋਰ ਕਿਤਾਬ ਹੋਵੇ। ਕਿੰਨੇ ਕ੍ਰਮ ਬਣਦੇ ਹਨ?"],
  122: ["A clerk orders @a files. A and B must be consecutive but at least one other file must separate some of C, D and E. How many orders are possible?", "@a फ़ाइलों में A और B को साथ रखना है। C, D और E में से दो साथ हो सकती हैं पर तीनों लगातार नहीं हो सकतीं। कितने क्रम संभव हैं?", "@a ਫ਼ਾਈਲਾਂ ਵਿੱਚ A ਤੇ B ਇਕੱਠੀਆਂ ਰੱਖਣੀਆਂ ਹਨ। C, D ਤੇ E ਵਿੱਚੋਂ ਦੋ ਇਕੱਠੀਆਂ ਹੋ ਸਕਦੀਆਂ ਹਨ ਪਰ ਤਿੰਨੋਂ ਲਗਾਤਾਰ ਨਹੀਂ। ਕਿੰਨੇ ਕ੍ਰਮ ਬਣਦੇ ਹਨ?"],
  133: ["There are @a boys and @b girls in a relay. How many running orders alternate between boys and girls?", "रिले दौड़ में @a लड़के और @b लड़कियाँ हैं। लड़के और लड़कियाँ बारी-बारी से दौड़ें तो दौड़ने के कितने क्रम हैं?", "ਰਿਲੇਅ ਦੌੜ ਵਿੱਚ @a ਮੁੰਡੇ ਤੇ @b ਕੁੜੀਆਂ ਹਨ। ਜੇ ਮੁੰਡੇ ਤੇ ਕੁੜੀਆਂ ਵਾਰੀ-ਵਾਰੀ ਦੌੜਨ ਤਾਂ ਦੌੜਨ ਦੇ ਕਿੰਨੇ ਕ੍ਰਮ ਹਨ?"],
  134: ["A recital features @a boys and @b girls. How many orders of performance alternate between boys and girls?", "समारोह में @a लड़के और @b लड़कियाँ बारी-बारी से अपनी प्रस्तुति देंगे। प्रस्तुतियों के कितने क्रम हो सकते हैं?", "ਸਮਾਗਮ ਵਿੱਚ @a ਮੁੰਡੇ ਤੇ @b ਕੁੜੀਆਂ ਵਾਰੀ-ਵਾਰੀ ਪੇਸ਼ਕਾਰੀ ਦੇਣਗੇ। ਪੇਸ਼ਕਾਰੀਆਂ ਦੇ ਕਿੰਨੇ ਕ੍ਰਮ ਹੋ ਸਕਦੇ ਹਨ?"],
  135: ["A dealer stacks @a distinct red cards and @b distinct blue cards. How many stacks alternate colours with red on top?", "@a अलग लाल और @b अलग नीले कार्ड एक के ऊपर एक रखे हैं। सबसे ऊपर लाल कार्ड हो और रंग बारी-बारी से बदलें तो कितने क्रम हैं?", "@a ਵੱਖਰੇ ਲਾਲ ਤੇ @b ਵੱਖਰੇ ਨੀਲੇ ਕਾਰਡ ਇੱਕ ਦੂਜੇ ਉੱਤੇ ਰੱਖਣੇ ਹਨ। ਸਿਖਰ ਉੱਤੇ ਲਾਲ ਕਾਰਡ ਹੋਵੇ ਤੇ ਰੰਗ ਵਾਰੀ-ਵਾਰੀ ਬਦਲਣ ਤਾਂ ਕਿੰਨੇ ਕ੍ਰਮ ਹਨ?"],
  179: ["How many ways can @a students form a circle if the captain and vice-captain must stand together?", "@a विद्यार्थी घेरा बनाकर कितने तरीकों से खड़े हो सकते हैं यदि कप्तान और उपकप्तान साथ खड़े हों?", "@a ਵਿਦਿਆਰਥੀ ਘੇਰਾ ਬਣਾ ਕੇ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਖੜ੍ਹ ਸਕਦੇ ਹਨ ਜੇ ਕਪਤਾਨ ਤੇ ਉਪਕਪਤਾਨ ਨਾਲ-ਨਾਲ ਖੜ੍ਹਨ?"],
  180: ["A circular display holds @a different photographs. In how many arrangements are two specified photographs separated from each other, with neither next to the other?", "@a अलग तस्वीरों को घेरे में कितने तरीकों से लगा सकते हैं यदि दो तय तस्वीरें पास-पास न हों?", "@a ਵੱਖਰੀਆਂ ਤਸਵੀਰਾਂ ਘੇਰੇ ਵਿੱਚ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਲਾ ਸਕਦੇ ਹੋ ਜੇ ਦੋ ਖ਼ਾਸ ਤਸਵੀਰਾਂ ਨਾਲ-ਨਾਲ ਨਾ ਹੋਣ?"],
  189: ["A circular display has @a equally spaced positions for @a different flags. In how many arrangements do flags A and B face each other across the centre?", "@a अलग झंडों को घेरे में बराबर दूरी पर बनी @a जगहों पर लगाना है। A और B आमने-सामने हों तो कितने क्रम हैं?", "@a ਵੱਖਰੇ ਝੰਡੇ ਘੇਰੇ ਵਿੱਚ ਬਰਾਬਰ ਵਿੱਥ ਦੀਆਂ @a ਥਾਵਾਂ ਉੱਤੇ ਲਾਉਣੇ ਹਨ। A ਤੇ B ਆਹਮੋ-ਸਾਹਮਣੇ ਹੋਣ ਤਾਂ ਕਿੰਨੇ ਕ੍ਰਮ ਹਨ?"],
  194: ["How many circular seating plans for @a delegates put A, B and C in this clockwise order, allowing others between them?", "@a प्रतिनिधियों को गोल मेज़ पर कितने तरीकों से बैठाएँ कि A, B और C घड़ी की दिशा में इसी क्रम में हों? बीच में दूसरे प्रतिनिधि बैठ सकते हैं।", "@a ਨੁਮਾਇੰਦਿਆਂ ਨੂੰ ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਬਿਠਾਈਏ ਕਿ A, B ਤੇ C ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਹੋਣ? ਵਿਚਕਾਰ ਹੋਰ ਵੀ ਬੈਠ ਸਕਦੇ ਹਨ।"],
  195: ["A circular seating plan has @a delegates. Moving clockwise from A, one must encounter B before C and C before D. How many plans are possible?", "@a प्रतिनिधि गोल मेज़ पर बैठते हैं। A से घड़ी की दिशा में चलने पर B से पहले C नहीं आना चाहिए और C से पहले D नहीं आना चाहिए। बैठने के कितने तरीके हैं?", "@a ਨੁਮਾਇੰਦੇ ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ ਬੈਠਦੇ ਹਨ। A ਤੋਂ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਚੱਲਣ ਉੱਤੇ ਪਹਿਲਾਂ B, ਫਿਰ C ਤੇ ਫਿਰ D ਆਵੇ। ਬੈਠਣ ਦੇ ਕਿੰਨੇ ਤਰੀਕੇ ਹਨ?"],
  196: ["In how many ways can @a doctors and @b nurses sit around a round table if each doctor sits between two nurses?", "@a डॉक्टर और @b नर्सें गोल मेज़ पर कितने तरीकों से बैठ सकते हैं यदि हर डॉक्टर के दोनों ओर नर्सें हों?", "@a ਡਾਕਟਰ ਤੇ @b ਨਰਸਾਂ ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਬੈਠ ਸਕਦੇ ਹਨ ਜੇ ਹਰ ਡਾਕਟਰ ਦੇ ਦੋਵੇਂ ਪਾਸੇ ਨਰਸਾਂ ਹੋਣ?"],
};
export function variedReview(id:number,lang:Lang,index:number,correctIndex:number,offset=0) {
  if (!copy[id]) return null;
  const pick=(en:string,hi:string,pa:string)=>lang==="hi"?hi:lang==="pa"?pa:en;
  const k=index%5;
  const n=id===189?4+2*k:id===133||id===135||id===196?2+k:id===134?3+k:
    id===112||id===122||id===113?6+k:id===120||id===143||id===144?7+k:5+k;
  let values=panels[id]?.[k] ?? (id===143?[n,2,4,6]:id===144?[n,1,4,7]:[n,id===134?n-1:n]);
  const second=offset>=5;
  if(second && panels[id]){
    values=[...values];
    if(id===262) values[3]+=2;
    else if(id===234||id===235) values[0]+=7;
    else if(id===160||id===173||id===174) values[0]+=5;
    else values[1]+=6;
  }
  if(second && id===143)values=[n,1,3,5];
  if(second && id===144)values=[n,2,4,6];
  const [a,b,c,d,e,f]=values;
  let stem=pick(...(second && alternate[id] ? alternate[id] : copy[id])).replace(/@([a-f])/g,(_,key:string)=>String(values[key.charCodeAt(0)-97]));
  if(id>=179&&id<=196) stem+=" "+pick("Rotations count as the same arrangement.","घुमाने पर मिलने वाली व्यवस्था को वही मानें।","ਘੁਮਾਉਣ ਨਾਲ ਬਣੇ ਕ੍ਰਮ ਨੂੰ ਉਹੀ ਮੰਨੋ।");
  const steps=[idea(id,pick)];
  if(second&&id===112)steps[0]=pick("Keep the volumes of each work together. Count the orders of the works and the other books, then the orders within each work.","हर कृति के खंड साथ रखें। पहले कृतियों और बाकी पुस्तकों के क्रम गिनें, फिर हर कृति के खंडों के क्रम गिनें।","ਹਰ ਰਚਨਾ ਦੇ ਭਾਗ ਇਕੱਠੇ ਰੱਖੋ। ਪਹਿਲਾਂ ਰਚਨਾਵਾਂ ਤੇ ਬਾਕੀ ਕਿਤਾਬਾਂ ਦੇ ਕ੍ਰਮ ਗਿਣੋ, ਫਿਰ ਹਰੇਕ ਰਚਨਾ ਦੇ ਭਾਗਾਂ ਦੇ ਕ੍ਰਮ ਗਿਣੋ।");
  const wrong:number[]=[];
  let answer=0;
  const show=(formula:string,value:number,...distractors:number[])=>{
    answer=value;
    steps.push(M(formula+" = "+value));
    wrong.push(...distractors);
  };
  const cases=(parts:number[])=>{
    const total=parts.reduce((p,x)=>p+x,0);
    show(parts.join(" + "),total,...parts.map(x=>total-x),...parts);
  };
  const groups=(sizes:number[],wanted:number[])=>{
    const counts=sizes.map((size,i)=>choose(size,wanted[i]));
    steps.push(M(sizes.map((size,i)=>C(size,wanted[i])).join(X)+" = "+counts.join(X)+" = "+product(counts)));
    return product(counts);
  };
  if(id===112||id===113||id===120){
    const units=a-3, internal=id===113?8:12;
    const all=fact(units), touching=2*fact(units-1);
    steps.push(M(a+" - 3 = "+units));
    const outside=id===120?"("+units+"! - 2"+X+(units-1)+"!)":units+"!";
    show(outside+X+(id===113?"2!"+X+"2!"+X+"2!":"2!"+X+"3!"),(all-(id===120?touching:0))*internal,all,all*internal,all*2,all*6,all*4);
  } else if(id===122){
    const pair=fact(a-1)*2, both=fact(a-3)*12;
    steps.push(M((a-1)+"!"+X+"2! = "+pair),M((a-3)+"!"+X+"2!"+X+"3! = "+both));
    show(pair+" - "+both,pair-both,pair,both,fact(a-1),pair-both/2);
  } else if(id>=133&&id<=135||id===196){
    const x=id===196?a-1:a,m=id===133?2:1;
    show((m===2?"2"+X:"")+x+"!"+X+b+"!",m*fact(x)*fact(b),fact(a)*fact(b),2*fact(a)*fact(b),fact(a+b),fact(a),fact(b),fact(a+b-1));
  } else if(id===143||id===144){
    const free=fact(a-3);
    show((id===144?"3!"+X:"")+(a-3)+"!",free*(id===144?6:1),free,6*free,fact(a-2),fact(a-1),2*free);
  } else if(id===154||id===160||id===169||id===170){
    const sizes=id===160?[a,b,c]:[b-(id===154?0:1),c];
    const picks=id===160?[d,e,f]:id===154?[a/2,a/2]:[d-(id===169?1:0),a-d];
    answer=groups(sizes,picks);
    wrong.push(choose(sizes.reduce((p,x)=>p+x),picks.reduce((p,x)=>p+x)),choose(sizes[0]+1,picks[0])*choose(c,picks[1]),choose(sizes[0],picks[0]),choose(c,picks[1]));
  } else if(id===161){
    const parts:number[]=[];
    for(let x=1;x<=b;x++) for(let y=1;y<=c;y++){
      const z=a-x-y;
      if(z>=1&&z<=d)parts.push(groups([b,c,d],[x,y,z]));
    }
    wrong.push(choose(b+c+d,a));
    cases(parts);
  } else if([155,173,174,175,176].includes(id)){
    const special=id===173||id===174;
    const size=special?c:a, others=special?a-b:c;
    const lo=id===155?Math.floor(a/2)+1:d;
    const hi=id===174||id===176?e:id===175?size-e:Math.min(b,size);
    const parts:number[]=[];
    for(let x=lo;x<=hi;x++) parts.push(groups([b,others],[x,size-x]));
    wrong.push(choose(b+others,size));
    cases(parts);
  } else if(id===179||id===180){
    const paired=2*fact(a-2),all=fact(a-1);
    if(id===180)steps.push(M("2"+X+(a-2)+"! = "+paired));
    show(id===179?"2"+X+(a-2)+"!":(a-1)+"! - "+paired,id===179?paired:all-paired,all,paired,fact(a-2),all-paired,2*all);
  } else if(id===189){
    show((a-2)+"!",fact(a-2),fact(a-1),2*fact(a-2),fact(a-3),fact(a));
  } else if(id===194||id===195){
    const r=id===194?2:3;
    show((a-1)+"! \\div "+r+"!",fact(a-1)/fact(r),fact(a-1),fact(a-r),fact(a-2),fact(a-1)/fact(r+1),fact(a-1)/2);
  } else if(id===234||id===235){
    const left=a-c-(id===235?b-1:0);
    steps.push(M(a+" - "+c+(id===235?" - "+(b-1):"")+" = "+left));
    show(C(left+b-1,b-1),choose(left+b-1,b-1),choose(a+b-1,b-1),choose(left+b,b-1),choose(left+b-2,b-1),choose(a-1,b-1));
  } else if(id===262){
    const parts:number[]=[];
    for(let x=0;x<=b;x++){
      const lo=Math.max(0,a-x-d),hi=Math.min(c,a-x);
      if(hi<lo)continue;
      const count=hi-lo+1;
      steps.push(M("A="+x+",\\quad "+lo+" \\le B \\le "+hi+"\\quad\\Rightarrow "+count));
      parts.push(count);
    }
    wrong.push(choose(a+2,2),choose(a-1,2));
    cases(parts);
  }
  const options=[...new Set([...(index%2 ? [answer*2] : [answer/2]),...wrong,answer*2,answer/2,answer+1,answer-1,answer+2])]
    .filter(x=>Number.isInteger(x)&&x>0&&x!==answer&&x<=5000000).slice(0,3);
  if(!answer||options.length!==3)throw Error("Invalid PNC variant "+id);
  options.splice(correctIndex,0,answer);
  return {stem,text:stem,options:options.map(String),answer:String(answer),answerText:String(answer),explanation:steps.join("\n\n")};
}
