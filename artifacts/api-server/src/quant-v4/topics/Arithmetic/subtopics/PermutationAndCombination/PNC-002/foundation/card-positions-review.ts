// Only replace the presentation when the independent count matches the selected option.
export function reviewCardPositions(ql: string, lang: "en" | "hi" | "pa", original: string, answer: string) {
  if (!/^PNC-QL-25[3-7]$/.test(ql)) return null;
  const id = Number(ql.slice(-3));
  const [n, fixed = 0] = (original.match(/\d+/g) ?? []).map(Number);
  if (!Number.isInteger(n) || n < 3 || n > 10 || fixed > n - 2 || (id === 254) !== (fixed > 0)) return null;
  const t = (en: string, hi: string, pa: string) => lang === "en" ? en : lang === "hi" ? hi : pa;
  const math = (s: string) => "\\(" + s + "\\)";
  const fact = (k: number): number => k < 2 ? 1 : k * fact(k-1);
  const all = fact(n), one = fact(n-1), both = fact(n-2);
  const start = t(`${n} numbered cards are placed in a row in any order. `, `अंक लिखे हुए ${n} अलग-अलग कार्डों को किसी भी क्रम में एक पंक्ति में रखा जाता है। `, `ਅੰਕ ਲਿਖੇ ਹੋਏ ${n} ਵੱਖ-ਵੱਖ ਕਾਰਡਾਂ ਨੂੰ ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ। `);
  const lines: string[] = [];
  let question: string, value: number;
  if (id === 256 || id === 257) {
    const exactlyOne = id === 256;
    question = exactlyOne
      ? t("In how many arrangements does exactly one of two specified cards stay in its original place?", "कितने क्रमों में दो तय कार्डों में से ठीक एक अपनी पुरानी जगह पर रहेगा?", "ਕਿੰਨੇ ਕ੍ਰਮਾਂ ਵਿੱਚ ਦੋ ਖ਼ਾਸ ਕਾਰਡਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਆਪਣੀ ਪਹਿਲੀ ਥਾਂ ਉੱਤੇ ਰਹੇਗਾ?")
      : t("In how many arrangements does neither of two specified cards stay in its original place?", "कितने क्रमों में दो तय कार्डों में से कोई भी अपनी पुरानी जगह पर नहीं रहेगा?", "ਕਿੰਨੇ ਕ੍ਰਮਾਂ ਵਿੱਚ ਦੋ ਖ਼ਾਸ ਕਾਰਡਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਆਪਣੀ ਪਹਿਲੀ ਥਾਂ ਉੱਤੇ ਨਹੀਂ ਰਹੇਗਾ?");
    lines.push(t("Keeping a particular card in place leaves", "एक तय कार्ड को उसकी जगह रखने पर बाकी कार्डों के क्रम", "ਇੱਕ ਖ਼ਾਸ ਕਾਰਡ ਨੂੰ ਉਸ ਦੀ ਥਾਂ ਰੱਖਣ ਨਾਲ ਬਾਕੀ ਕਾਰਡਾਂ ਦੇ ਕ੍ਰਮ") + " " + math(`${n-1}! = ${one}`),
      t("Keeping both in place leaves", "दोनों को उनकी जगह रखने पर शेष क्रम", "ਦੋਵਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੀ ਥਾਂ ਰੱਖਣ ਨਾਲ ਬਾਕੀ ਕ੍ਰਮ") + " " + math(`${n-2}! = ${both}`));
    value = exactlyOne ? 2*(one-both) : all-2*one+both;
    lines.push(exactlyOne
      ? t("Exclude the arrangements where both stay. Either card can be the one that stays.", "दोनों के अपनी जगह रहने वाले क्रम हटाएँ। अपनी जगह रहने वाला कार्ड दोनों में से कोई भी हो सकता है।", "ਦੋਵਾਂ ਦੇ ਆਪਣੀ ਥਾਂ ਰਹਿਣ ਵਾਲੇ ਕ੍ਰਮ ਹਟਾਓ। ਆਪਣੀ ਥਾਂ ਰਹਿਣ ਵਾਲਾ ਕਾਰਡ ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਹੋ ਸਕਦਾ ਹੈ।")
      : t("From all arrangements subtract those keeping either card in place. Add back those keeping both, since they were subtracted twice.", "कुल क्रमों में से पहले कार्ड और दूसरे कार्ड के अपनी जगह रहने वाले क्रम घटाएँ। दोनों के अपनी जगह रहने वाले क्रम दो बार घटे हैं, इसलिए उन्हें एक बार वापस जोड़ें।", "ਕੁੱਲ ਕ੍ਰਮਾਂ ਵਿੱਚੋਂ ਪਹਿਲੇ ਤੇ ਦੂਜੇ ਕਾਰਡ ਦੇ ਆਪਣੀ ਥਾਂ ਰਹਿਣ ਵਾਲੇ ਕ੍ਰਮ ਘਟਾਓ। ਦੋਵਾਂ ਦੇ ਆਪਣੀ ਥਾਂ ਰਹਿਣ ਵਾਲੇ ਕ੍ਰਮ ਦੋ ਵਾਰ ਘਟੇ ਹਨ, ਇਸ ਲਈ ਉਹ ਇੱਕ ਵਾਰ ਮੁੜ ਜੋੜੋ।"),
      math((exactlyOne ? `2 \\times (${one} - ${both})` : `${n}! - 2 \\times ${one} + ${both}`) + " = " + value));
  } else {
    const m = n - fixed;
    question = id === 253
      ? t("In how many arrangements does every card change places?", "कितने क्रमों में हर कार्ड की जगह बदल जाएगी?", "ਕਿੰਨੇ ਕ੍ਰਮਾਂ ਵਿੱਚ ਹਰ ਕਾਰਡ ਦੀ ਥਾਂ ਬਦਲ ਜਾਵੇਗੀ?")
      : id === 254
        ? t(`In how many arrangements do exactly ${fixed} cards stay in their original places?`, `कितने क्रमों में ठीक ${fixed} कार्ड अपनी पुरानी जगह पर रहेंगे?`, `ਕਿੰਨੇ ਕ੍ਰਮਾਂ ਵਿੱਚ ਠੀਕ ${fixed} ਕਾਰਡ ਆਪਣੀ ਪਹਿਲੀ ਥਾਂ ਉੱਤੇ ਰਹਿਣਗੇ?`)
        : t("In how many arrangements does at least one card stay in its original place?", "कितने क्रमों में कम-से-कम एक कार्ड अपनी पुरानी जगह पर रहेगा?", "ਕਿੰਨੇ ਕ੍ਰਮਾਂ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਕਾਰਡ ਆਪਣੀ ਪਹਿਲੀ ਥਾਂ ਉੱਤੇ ਰਹੇਗਾ?");
    const ways = all / fact(fixed) / fact(m);
    if (fixed) lines.push(t("Choose the cards that stay.", "अपनी जगह रहने वाले कार्ड चुनें।", "ਆਪਣੀ ਥਾਂ ਰਹਿਣ ਵਾਲੇ ਕਾਰਡ ਚੁਣੋ।") + " " + math(`\\binom{${n}}{${fixed}} = ${ways}`));
    lines.push(t(`Count arrangements where all ${m} cards must move. Subtract those keeping one specified card in place, add back overlaps for pairs, then alternate signs for larger groups.`,
      `अब उन क्रमों को गिनें जिनमें सभी ${m} कार्ड जगह बदलें। कुल में से एक कार्ड अपनी जगह रहने वाले क्रम घटाएँ। दो कार्ड अपनी जगह रहने पर एक ही क्रम दो बार घटता है। इसलिए जोड़ियों के लिए जोड़ें, फिर तीन के लिए घटाएँ और इसी तरह आगे बढ़ें।`,
      `ਹੁਣ ਉਹ ਕ੍ਰਮ ਗਿਣੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਸਾਰੇ ${m} ਕਾਰਡ ਥਾਂ ਬਦਲਣ। ਕੁੱਲ ਵਿੱਚੋਂ ਇੱਕ ਕਾਰਡ ਆਪਣੀ ਥਾਂ ਰਹਿਣ ਵਾਲੇ ਕ੍ਰਮ ਘਟਾਓ। ਦੋ ਕਾਰਡ ਆਪਣੀ ਥਾਂ ਰਹਿਣ ਨਾਲ ਇੱਕੋ ਕ੍ਰਮ ਦੋ ਵਾਰ ਘਟਦਾ ਹੈ। ਇਸ ਲਈ ਜੋੜੀਆਂ ਲਈ ਜੋੜੋ, ਫਿਰ ਤਿੰਨਾਂ ਲਈ ਘਟਾਓ ਤੇ ਇਸੇ ਤਰ੍ਹਾਂ ਅੱਗੇ ਵਧੋ।`));
    const terms = Array.from({length:m+1}, (_,k) => fact(m)/fact(k));
    const moved = terms.reduce((sum,x,k) => sum + (k%2 ? -x : x),0);
    lines.push(t("For k cards kept in place, choose them and arrange the rest.", "पहले k कार्ड चुनें जो अपनी जगह रहें, फिर बाकी को सजाएँ।", "ਪਹਿਲਾਂ k ਕਾਰਡ ਚੁਣੋ ਜੋ ਆਪਣੀ ਥਾਂ ਰਹਿਣ, ਫਿਰ ਬਾਕੀਆਂ ਦਾ ਕ੍ਰਮ ਬਣਾਓ।") + " " + math(`\\binom{${m}}{k}(${m}-k)! = \\frac{${m}!}{k!}`),
      math(terms.map((x,k) => (k===0 ? "" : k%2 ? " - " : " + ") + x).join("") + " = " + moved));
    value = id === 255 ? all - moved : ways * moved;
    if (fixed) lines.push(math(`${ways} \\times ${moved} = ${value}`));
    if (id === 255) lines.push(t("Subtract these from all arrangements.", "इन क्रमों को सभी क्रमों में से घटाएँ।", "ਇਹ ਕ੍ਰਮ ਕੁੱਲ ਕ੍ਰਮਾਂ ਵਿੱਚੋਂ ਘਟਾਓ।"), math(`${n}! - ${moved} = ${all} - ${moved} = ${value}`));
  }
  if (Number(answer.replaceAll(",", "").match(/\d+/)?.[0]) !== value) return null;
  const stem = start + question;
  return {stem, text: stem, explanation: lines.join("\n\n")};
}
