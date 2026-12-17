import type { Rap002Parameters } from "./types";

export function applicationStem(p: Rap002Parameters) {
  const v = p.variables;
  const id = Number(p.questionLanguageId.slice(-3));
  const t = (en: string, hi: string, pa: string) => p.language === "en" ? en : p.language === "hi" ? hi : pa;
  const r = `${v.ratioA}:${v.ratioB}`, time = `${v.timeRatioA}:${v.timeRatioB}`;
  const chain = `A:B = ${v.ratioA1}:${v.ratioB1}${t(" and ", " और ", " ਅਤੇ ")}B:C = ${v.ratioB2}:${v.ratioC2}`;
  if (p.canonicalProblemId === "RAP-CP-010" && ["nestedPartition", "conditionalDistribution", "weightedNestedPartition"].includes(p.taskKind)) {
    const branch = v.branchPart, target = v.targetSubPart, sub = `${v.subRatioC}:${v.subRatioD}`;
    if (p.taskKind === "weightedNestedPartition") return t(
      `A factory sends ${v.totalValue} boxes to warehouses A and B in the ratio ${r}. At ${branch}, the numbers of boxes of types C and D are in the ratio ${sub}. A box of type C weighs ${v.weightC} kg and one of type D weighs ${v.weightD} kg. What is the total weight of the boxes at ${branch} in kilograms?`,
      `एक कारखाने ने ${v.totalValue} डिब्बे गोदामों A और B में ${r} के अनुपात में भेजे। गोदाम ${branch} में C और D प्रकार के डिब्बों की संख्या का अनुपात ${sub} है। C का हर डिब्बा ${v.weightC} किलो और D का हर डिब्बा ${v.weightD} किलो का है। गोदाम ${branch} के सभी डिब्बों का कुल वज़न कितने किलो है?`,
      `ਇੱਕ ਕਾਰਖਾਨੇ ਨੇ ${v.totalValue} ਡੱਬੇ ਗੋਦਾਮਾਂ A ਅਤੇ B ਵਿੱਚ ${r} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਭੇਜੇ। ਗੋਦਾਮ ${branch} ਵਿੱਚ C ਅਤੇ D ਕਿਸਮ ਦੇ ਡੱਬਿਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${sub} ਹੈ। C ਦਾ ਹਰੇਕ ਡੱਬਾ ${v.weightC} ਕਿਲੋ ਅਤੇ D ਦਾ ਹਰੇਕ ਡੱਬਾ ${v.weightD} ਕਿਲੋ ਦਾ ਹੈ। ਗੋਦਾਮ ${branch} ਦੇ ਸਾਰੇ ਡੱਬਿਆਂ ਦਾ ਕੁੱਲ ਭਾਰ ਕਿੰਨੇ ਕਿਲੋ ਹੈ?`);
    const condition = id === 503 || id === 504
      ? t(`If ${branch} receives ${id === 503 ? "more than" : "at least"} ₹${v.thresholdValue}, it`,
          `यदि ${branch} को ${id === 503 ? "₹" + v.thresholdValue + " से अधिक" : "कम से कम ₹" + v.thresholdValue} मिलते हैं, तो वह`,
          `ਜੇ ${branch} ਨੂੰ ${id === 503 ? "₹" + v.thresholdValue + " ਤੋਂ ਵੱਧ" : "ਘੱਟੋ-ਘੱਟ ₹" + v.thresholdValue} ਮਿਲਦੇ ਹਨ, ਤਾਂ ਉਹ`)
      : String(branch);
    if (id === 509 || id === 512) return t(
      `A school distributes ${v.totalValue} books between groups A and B in the ratio ${r}. Group ${branch} divides its books into two lots, Part C and Part D, in the ratio ${sub}. How many books go to Part ${target}?`,
      `एक स्कूल ने ${v.totalValue} पुस्तकें समूह A और B में ${r} के अनुपात में बाँटीं। समूह ${branch} ने अपनी पुस्तकें टीम C और D में ${sub} के अनुपात में बाँटीं। टीम ${target} को कितनी पुस्तकें मिलीं?`,
      `ਇੱਕ ਸਕੂਲ ਨੇ ${v.totalValue} ਕਿਤਾਬਾਂ ਗਰੁੱਪ A ਅਤੇ B ਵਿੱਚ ${r} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀਆਂ। ਗਰੁੱਪ ${branch} ਨੇ ਆਪਣੀਆਂ ਕਿਤਾਬਾਂ ਟੀਮ C ਅਤੇ D ਵਿੱਚ ${sub} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀਆਂ। ਟੀਮ ${target} ਨੂੰ ਕਿੰਨੀਆਂ ਕਿਤਾਬਾਂ ਮਿਲੀਆਂ?`);
    return t(
      `Two clubs A and B share a grant of ₹${v.totalValue} in the ratio ${r}. ${condition} divides its entire share between teams C and D in the ratio ${sub}. How much does team ${target} receive?`,
      `दो क्लबों A और B में ₹${v.totalValue} की राशि ${r} के अनुपात में बाँटी गई। ${condition} अपना पूरा हिस्सा टीम C और D में ${sub} के अनुपात में बाँटता है। टीम ${target} को कितने रुपये मिलते हैं?`,
      `ਦੋ ਕਲੱਬਾਂ A ਅਤੇ B ਵਿੱਚ ₹${v.totalValue} ਦੀ ਰਕਮ ${r} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀ ਗਈ। ${condition} ਆਪਣਾ ਪੂਰਾ ਹਿੱਸਾ ਟੀਮ C ਅਤੇ D ਵਿੱਚ ${sub} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਦਾ ਹੈ। ਟੀਮ ${target} ਨੂੰ ਕਿੰਨੇ ਰੁਪਏ ਮਿਲਦੇ ਹਨ?`);
  }
  if (id === 601 || id === 609) {
    const [given, target, days] = id === 601 ? ["A","B",v.valueA] : ["B","A",v.valueB];
    return t(`Teams A and B have workers in the ratio ${r}. Each worker does the same amount of work per day. Team ${given} finishes a job in ${days} days. How many days would team ${target} need for the same job?`,
      `टीम A और B में मज़दूरों की संख्या का अनुपात ${r} है। हर मज़दूर रोज़ बराबर काम करता है। टीम ${given} एक काम ${days} दिनों में करती है। टीम ${target} यही काम कितने दिनों में करेगी?`,
      `ਟੀਮ A ਅਤੇ B ਵਿੱਚ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${r} ਹੈ। ਹਰ ਮਜ਼ਦੂਰ ਰੋਜ਼ ਬਰਾਬਰ ਕੰਮ ਕਰਦਾ ਹੈ। ਟੀਮ ${given} ਇੱਕ ਕੰਮ ${days} ਦਿਨਾਂ ਵਿੱਚ ਕਰਦੀ ਹੈ। ਟੀਮ ${target} ਇਹੀ ਕੰਮ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਕਰੇਗੀ?`);
  }
  if (id === 602) return t(`The numbers of workers in three teams satisfy ${chain}. All workers are equally productive. If team A finishes a job in ${v.valueA} days, how many days would team C need?`,
    `तीन टीमों में मज़दूरों की संख्या के अनुपात ${chain} हैं। सभी मज़दूर रोज़ बराबर काम करते हैं। टीम A एक काम ${v.valueA} दिनों में करती है। टीम C यही काम कितने दिनों में करेगी?`,
    `ਤਿੰਨ ਟੀਮਾਂ ਵਿੱਚ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਦੇ ਅਨੁਪਾਤ ${chain} ਹਨ। ਸਾਰੇ ਮਜ਼ਦੂਰ ਰੋਜ਼ ਬਰਾਬਰ ਕੰਮ ਕਰਦੇ ਹਨ। ਟੀਮ A ਇੱਕ ਕੰਮ ${v.valueA} ਦਿਨਾਂ ਵਿੱਚ ਕਰਦੀ ਹੈ। ਟੀਮ C ਇਹੀ ਕੰਮ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਕਰੇਗੀ?`);
  if (id === 603 || id === 604) {
    const ratios = id === 603 ? `A:B = ${r}` : chain;
    const [given, target, hours] = id === 603 ? ["A","B",v.valueA] : ["C","A",v.valueC];
    return t(`Cargo ships travel at constant speeds with ${ratios}. Ship ${given} covers a route in ${hours} hours. How many hours would ship ${target} take on the same route?`,
      `मालवाहक जहाज़ों की चाल के लिए ${ratios} है। जहाज़ ${given} एक दूरी ${hours} घंटे में तय करता है। जहाज़ ${target} वही दूरी कितने घंटे में तय करेगा?`,
      `ਮਾਲ ਢੋਣ ਵਾਲੇ ਜਹਾਜ਼ਾਂ ਦੀ ਚਾਲ ਲਈ ${ratios} ਹੈ। ਜਹਾਜ਼ ${given} ਇੱਕ ਦੂਰੀ ${hours} ਘੰਟਿਆਂ ਵਿੱਚ ਤੈਅ ਕਰਦਾ ਹੈ। ਜਹਾਜ਼ ${target} ਉਹੀ ਦੂਰੀ ਕਿੰਨੇ ਘੰਟਿਆਂ ਵਿੱਚ ਤੈਅ ਕਰੇਗਾ?`);
  }
  if (id === 605) return t(`Machines A and B produce parts at hourly rates in the ratio ${r}. Their running times are in the ratio ${time}. What is the ratio of the numbers of parts produced by A and B?`,
    `मशीन A और B एक घंटे में ${r} के अनुपात में पुर्ज़े बनाती हैं। उनके चलने के समय का अनुपात ${time} है। उनके बनाए कुल पुर्ज़ों की संख्या का अनुपात क्या है?`,
    `ਮਸ਼ੀਨਾਂ A ਅਤੇ B ਇੱਕ ਘੰਟੇ ਵਿੱਚ ${r} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਪੁਰਜ਼ੇ ਬਣਾਉਂਦੀਆਂ ਹਨ। ਉਨ੍ਹਾਂ ਦੇ ਚੱਲਣ ਦੇ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ${time} ਹੈ। ਉਨ੍ਹਾਂ ਵੱਲੋਂ ਬਣਾਏ ਕੁੱਲ ਪੁਰਜ਼ਿਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  if (id === 606 || id === 619) {
    const who = id === 606 ? t("Cyclists","साइकिल सवारों","ਸਾਈਕਲ ਸਵਾਰਾਂ") : t("Buses","बसों","ਬੱਸਾਂ");
    return t(`${who} A and B travel at speeds in the ratio ${r} for times in the ratio ${time}. What is the ratio of the distances they cover?`,
      `दो ${who} A और B की चाल का अनुपात ${r} और यात्रा के समय का अनुपात ${time} है। उनकी तय की गई दूरियों का अनुपात क्या है?`,
      `ਦੋ ${who} A ਅਤੇ B ਦੀ ਚਾਲ ਦਾ ਅਨੁਪਾਤ ${r} ਅਤੇ ਸਫ਼ਰ ਦੇ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ${time} ਹੈ। ਉਨ੍ਹਾਂ ਵੱਲੋਂ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  }
  if (id === 612) return t(`Two factories A and B have identical machines in the ratio ${r}. Factory A fills an order in ${v.valueA} hours. How many hours would B need for the same order?`,
    `कारखानों A और B में एक जैसी मशीनों की संख्या का अनुपात ${r} है। A एक ऑर्डर ${v.valueA} घंटे में पूरा करता है। B वही ऑर्डर कितने घंटे में पूरा करेगा?`,
    `ਕਾਰਖਾਨਿਆਂ A ਅਤੇ B ਵਿੱਚ ਇੱਕੋ ਜਿਹੀਆਂ ਮਸ਼ੀਨਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${r} ਹੈ। A ਇੱਕ ਆਰਡਰ ${v.valueA} ਘੰਟਿਆਂ ਵਿੱਚ ਪੂਰਾ ਕਰਦਾ ਹੈ। B ਉਹੀ ਆਰਡਰ ਕਿੰਨੇ ਘੰਟਿਆਂ ਵਿੱਚ ਪੂਰਾ ਕਰੇਗਾ?`);
  if (id === 614) return t(`A crew of ${v.initialWorkers} workers can pack an order in ${v.originalDays} days. After ${v.daysWorked} days, ${v.addedWorkers} equally productive workers join them. How many more days will packing take?`,
    `${v.initialWorkers} मज़दूर एक ऑर्डर की पैकिंग ${v.originalDays} दिनों में कर सकते हैं। ${v.daysWorked} दिन बाद उतनी ही क्षमता वाले ${v.addedWorkers} मज़दूर और आ गए। बची हुई पैकिंग में कितने दिन और लगेंगे?`,
    `${v.initialWorkers} ਮਜ਼ਦੂਰ ਇੱਕ ਆਰਡਰ ਦੀ ਪੈਕਿੰਗ ${v.originalDays} ਦਿਨਾਂ ਵਿੱਚ ਕਰ ਸਕਦੇ ਹਨ। ${v.daysWorked} ਦਿਨਾਂ ਮਗਰੋਂ ਬਰਾਬਰ ਸਮਰੱਥਾ ਵਾਲੇ ${v.addedWorkers} ਹੋਰ ਮਜ਼ਦੂਰ ਆ ਗਏ। ਬਾਕੀ ਪੈਕਿੰਗ ਲਈ ਕਿੰਨੇ ਦਿਨ ਹੋਰ ਲੱਗਣਗੇ?`);
  if (id === 610) return t(
    `Teams A and B have workers in the ratio ${r}. All workers pack the same number of boxes per hour. What is the ratio of the times A and B take to pack equal numbers of boxes?`,
    `टीम A और B में मज़दूरों की संख्या का अनुपात ${r} है। हर मज़दूर एक घंटे में बराबर डिब्बे पैक करता है। बराबर संख्या में डिब्बे पैक करने में A और B को लगने वाले समय का अनुपात क्या है?`,
    `ਟੀਮ A ਅਤੇ B ਵਿੱਚ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${r} ਹੈ। ਹਰ ਮਜ਼ਦੂਰ ਇੱਕ ਘੰਟੇ ਵਿੱਚ ਬਰਾਬਰ ਗਿਣਤੀ ਵਿੱਚ ਡੱਬੇ ਪੈਕ ਕਰਦਾ ਹੈ। ਇੱਕੋ ਜਿੰਨੇ ਡੱਬੇ ਪੈਕ ਕਰਨ ਲਈ A ਅਤੇ B ਨੂੰ ਲੱਗਣ ਵਾਲੇ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  if ([615,622,623,630].includes(id)) {
    const workers = `${v.workerRatioA}:${v.workerRatioB}`, hours = `${v.hoursRatioA}:${v.hoursRatioB}`;
    const output = `${v.outputRatioA}:${v.outputRatioB}`, rates = `${v.efficiencyRatioA}:${v.efficiencyRatioB}`;
    const machines = `${v.machineRatioA}:${v.machineRatioB}`, days = `${v.daysRatioA}:${v.daysRatioB}`;
    if (id === 615) return t(
      `Teams A and B have workers in the ratio ${workers}. The hours worked per worker are in the ratio ${hours}, and the units made per worker per hour are in the ratio ${rates}. What is the ratio of the teams’ total outputs?`,
      `टीम A और B में मज़दूरों की संख्या का अनुपात ${workers} है। प्रति मज़दूर काम के घंटों का अनुपात ${hours} और एक मज़दूर के प्रति घंटे उत्पादन का अनुपात ${rates} है। दोनों टीमों के कुल उत्पादन का अनुपात क्या है?`,
      `ਟੀਮ A ਅਤੇ B ਵਿੱਚ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${workers} ਹੈ। ਪ੍ਰਤੀ ਮਜ਼ਦੂਰ ਕੰਮ ਦੇ ਘੰਟਿਆਂ ਦਾ ਅਨੁਪਾਤ ${hours} ਅਤੇ ਇੱਕ ਮਜ਼ਦੂਰ ਦੇ ਪ੍ਰਤੀ ਘੰਟਾ ਉਤਪਾਦਨ ਦਾ ਅਨੁਪਾਤ ${rates} ਹੈ। ਦੋਵਾਂ ਟੀਮਾਂ ਦੇ ਕੁੱਲ ਉਤਪਾਦਨ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    if (id === 622) return t(
      `Teams A and B complete identical orders. Their worker counts are in the ratio ${workers} and the days taken are in the ratio ${days}. What is the ratio of their daily outputs per worker?`,
      `टीम A और B बराबर काम करती हैं। मज़दूरों की संख्या का अनुपात ${workers} और काम पूरा करने में लगे दिनों का अनुपात ${days} है। दोनों टीमों में एक मज़दूर के रोज़ के काम का अनुपात क्या है?`,
      `ਟੀਮ A ਅਤੇ B ਬਰਾਬਰ ਕੰਮ ਕਰਦੀਆਂ ਹਨ। ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${workers} ਅਤੇ ਕੰਮ ਪੂਰਾ ਕਰਨ ਲਈ ਲੱਗੇ ਦਿਨਾਂ ਦਾ ਅਨੁਪਾਤ ${days} ਹੈ। ਦੋਵਾਂ ਟੀਮਾਂ ਦੇ ਇੱਕ-ਇੱਕ ਮਜ਼ਦੂਰ ਵੱਲੋਂ ਇੱਕ ਦਿਨ ਵਿੱਚ ਕੀਤੇ ਕੰਮ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    if (id === 623) return t(
      `Factories A and B have machines in the ratio ${machines}. The running hours per machine are in the ratio ${hours} and the total outputs are in the ratio ${output}. What is the ratio of the hourly outputs per machine?`,
      `कारखानों A और B में मशीनों की संख्या का अनुपात ${machines} है। प्रति मशीन काम के घंटों का अनुपात ${hours} और कुल उत्पादन का अनुपात ${output} है। एक मशीन के प्रति घंटे उत्पादन का अनुपात क्या है?`,
      `ਕਾਰਖਾਨਿਆਂ A ਅਤੇ B ਵਿੱਚ ਮਸ਼ੀਨਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${machines} ਹੈ। ਪ੍ਰਤੀ ਮਸ਼ੀਨ ਕੰਮ ਦੇ ਘੰਟਿਆਂ ਦਾ ਅਨੁਪਾਤ ${hours} ਅਤੇ ਕੁੱਲ ਉਤਪਾਦਨ ਦਾ ਅਨੁਪਾਤ ${output} ਹੈ। ਇੱਕ ਮਸ਼ੀਨ ਦੇ ਪ੍ਰਤੀ ਘੰਟਾ ਉਤਪਾਦਨ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    return t(
      `Teams A and B pack boxes in the ratio ${output}. Their worker counts are in the ratio ${workers} and hours per worker in the ratio ${hours}. A worker in team A packs ${v.efficiencyPartA} boxes per hour. How many boxes does a worker in B pack per hour?`,
      `टीम A और B ने ${output} के अनुपात में डिब्बे पैक किए। मज़दूरों की संख्या का अनुपात ${workers} और प्रति मज़दूर काम के घंटों का अनुपात ${hours} था। A का एक मज़दूर प्रति घंटे ${v.efficiencyPartA} डिब्बे पैक करता है। B का एक मज़दूर प्रति घंटे कितने डिब्बे पैक करता है?`,
      `ਟੀਮ A ਅਤੇ B ਨੇ ${output} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਡੱਬੇ ਪੈਕ ਕੀਤੇ। ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${workers} ਅਤੇ ਪ੍ਰਤੀ ਮਜ਼ਦੂਰ ਕੰਮ ਦੇ ਘੰਟਿਆਂ ਦਾ ਅਨੁਪਾਤ ${hours} ਸੀ। A ਦਾ ਇੱਕ ਮਜ਼ਦੂਰ ਇੱਕ ਘੰਟੇ ਵਿੱਚ ${v.efficiencyPartA} ਡੱਬੇ ਪੈਕ ਕਰਦਾ ਹੈ। B ਦਾ ਇੱਕ ਮਜ਼ਦੂਰ ਇੱਕ ਘੰਟੇ ਵਿੱਚ ਕਿੰਨੇ ਡੱਬੇ ਪੈਕ ਕਰਦਾ ਹੈ?`);
  }
  if (id === 611 || id === 616) {
    const workers = `${v.workerRatioA}:${v.workerRatioB}`, rates = `${v.efficiencyRatioA}:${v.efficiencyRatioB}`;
    if (id===611) return t(
      `Teams A and B must each pack the same number of boxes. The numbers of workers in A and B are in the ratio ${workers}. One worker from each team packs boxes per day in the ratio ${rates}. What is the ratio of the days taken by A and B?`,
      `टीम A और B को बराबर संख्या में डिब्बे पैक करने हैं। दोनों टीमों में मज़दूरों की संख्या का अनुपात ${workers} है। दोनों टीमों के एक-एक मज़दूर रोज़ ${rates} के अनुपात में डिब्बे पैक करते हैं। काम पूरा करने में दोनों टीमों को लगने वाले दिनों का अनुपात क्या है?`,
      `ਟੀਮ A ਅਤੇ B ਨੇ ਬਰਾਬਰ ਗਿਣਤੀ ਵਿੱਚ ਡੱਬੇ ਪੈਕ ਕਰਨੇ ਹਨ। ਦੋਵਾਂ ਟੀਮਾਂ ਵਿੱਚ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${workers} ਹੈ। ਦੋਵਾਂ ਟੀਮਾਂ ਦੇ ਇੱਕ-ਇੱਕ ਮਜ਼ਦੂਰ ਰੋਜ਼ ${rates} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਡੱਬੇ ਪੈਕ ਕਰਦੇ ਹਨ। ਕੰਮ ਪੂਰਾ ਕਰਨ ਲਈ ਦੋਵਾਂ ਟੀਮਾਂ ਨੂੰ ਲੱਗਣ ਵਾਲੇ ਦਿਨਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    return t(`Teams A and B have workers in the ratio ${workers}. Output per worker per hour is in the ratio ${rates}. What is the ratio of the times the teams need to produce the same quantity?`,
      `टीम A और B में मज़दूरों की संख्या का अनुपात ${workers} है। प्रति मज़दूर प्रति घंटे उत्पादन का अनुपात ${rates} है। बराबर उत्पादन के लिए दोनों टीमों को लगने वाले समय का अनुपात क्या है?`,
      `ਟੀਮ A ਅਤੇ B ਵਿੱਚ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${workers} ਹੈ। ਦੋਵਾਂ ਟੀਮਾਂ ਦੇ ਇੱਕ-ਇੱਕ ਮਜ਼ਦੂਰ ਵੱਲੋਂ ਇੱਕ ਘੰਟੇ ਵਿੱਚ ਕੀਤੇ ਕੰਮ ਦਾ ਅਨੁਪਾਤ ${rates} ਹੈ। ਬਰਾਬਰ ਕੰਮ ਕਰਨ ਲਈ ਦੋਵਾਂ ਟੀਮਾਂ ਨੂੰ ਲੱਗਣ ਵਾਲੇ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  }
  if (id === 624) return t(
    `${v.menA} workers can finish a job in ${v.daysA} days. How many days would ${v.menB} workers take if each worked at the same rate?`,
    `${v.menA} मज़दूर एक काम ${v.daysA} दिनों में पूरा करते हैं। अगर सभी मज़दूर एक ही गति से काम करें तो ${v.menB} मज़दूर वही काम कितने दिनों में पूरा करेंगे?`,
    `${v.menA} ਮਜ਼ਦੂਰ ਇੱਕ ਕੰਮ ${v.daysA} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰਦੇ ਹਨ। ਜੇ ਸਾਰੇ ਮਜ਼ਦੂਰ ਇੱਕੋ ਰਫ਼ਤਾਰ ਨਾਲ ਕੰਮ ਕਰਨ ਤਾਂ ${v.menB} ਮਜ਼ਦੂਰ ਉਹੀ ਕੰਮ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰਨਗੇ?`);
  if (id === 629) return t(`Teams A and B complete identical jobs. Their worker counts are in the ratio ${v.workerRatioA}:${v.workerRatioB} and the days taken are in the ratio ${v.daysRatioA}:${v.daysRatioB}. Which team does more work per worker per day?`,
    `टीम A और B बराबर काम करती हैं। मज़दूरों की संख्या का अनुपात ${v.workerRatioA}:${v.workerRatioB} और दिनों का अनुपात ${v.daysRatioA}:${v.daysRatioB} है। किस टीम में एक मज़दूर रोज़ अधिक काम करता है?`,
    `ਟੀਮ A ਅਤੇ B ਬਰਾਬਰ ਕੰਮ ਕਰਦੀਆਂ ਹਨ। ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${v.workerRatioA}:${v.workerRatioB} ਅਤੇ ਦਿਨਾਂ ਦਾ ਅਨੁਪਾਤ ${v.daysRatioA}:${v.daysRatioB} ਹੈ। ਕਿਸ ਟੀਮ ਦਾ ਇੱਕ ਮਜ਼ਦੂਰ ਰੋਜ਼ ਵੱਧ ਕੰਮ ਕਰਦਾ ਹੈ?`);
  if (p.canonicalProblemId === "RAP-CP-012") {
    const label = (key: string) => p.language === "en" ? String(v["person" + key] ?? key) : key;
    const [a,b,c,d] = ["A","B","C","D"].map(label);
    if (v.equivalentA !== undefined) return t(`Are ${r} and ${v.equivalentA}:${v.equivalentB} equivalent ratios?`,
      `क्या ${r} और ${v.equivalentA}:${v.equivalentB} समतुल्य अनुपात हैं?`, `ਕੀ ${r} ਅਤੇ ${v.equivalentA}:${v.equivalentB} ਸਮਤੁੱਲ ਅਨੁਪਾਤ ਹਨ?`);
    const facts = [`${a}:${b} = ${v.ratioA1}:${v.ratioB1}`, `${b}:${c} = ${v.ratioB2}:${v.ratioC2}`];
    if (v.ratioC3 !== undefined) facts.push(`${c}:${d} = ${v.ratioC3}:${v.ratioD3}`);
    const data = facts.slice(0,-1).join(", ") + t(" and ", " और ", " ਅਤੇ ") + facts.at(-1) + t(". ", " हैं। ", " ਹਨ। ");
    if (p.taskKind === "chainOrdering") return data + t("Which option lists the quantities from greatest to least?", "कौन-सा विकल्प राशियों को घटते क्रम में दिखाता है?", "ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਮਾਤਰਾਵਾਂ ਵੱਡੀ ਤੋਂ ਛੋਟੀ ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਹਨ?");
    if (p.taskKind === "chainInequality") {
      const [x,y] = v.comparisonPair === "BD" ? [b,d] : [a,c];
      return data + t(`Which is greater, ${x} or ${y}?`, `${x} और ${y} में से कौन बड़ा है?`, `${x} ਅਤੇ ${y} ਵਿੱਚੋਂ ਕਿਹੜਾ ਵੱਡਾ ਹੈ?`);
    }
    const pair = `${v.endpointA}:${v.endpointC}`;
    return data + t(`Is ${a}:${c} equivalent to ${pair}?`, `क्या A:C का अनुपात ${pair} के समतुल्य है?`, `ਕੀ A:C ਦਾ ਅਨੁਪਾਤ ${pair} ਦੇ ਸਮਤੁੱਲ ਹੈ?`);
  }
  return undefined;
}
