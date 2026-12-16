import { formatNumber as f, mathJaxBlock } from "./math";
import type { Pct007Parameters, Pct007SolverResult } from "./types";

// Each statement names the base for the calculation immediately below it.
export function workedSolution(p: Pct007Parameters, solver: Pct007SolverResult): string[] | undefined {
  const lines: string[] = [];
  const v = (key: string) => Number(p.variables[key]);
  const e = (key: string) => Number(solver.evidence[key]);
  const step = (en: string, hi: string, pa: string, formula: string) =>
    lines.push(p.language === "hi" ? hi : p.language === "pa" ? pa : en, mathJaxBlock(formula));
  const part = (base: number, rate: number, result: number) =>
    String.raw`${f(base)}\times\frac{${f(rate)}}{100}=${f(result)}`;
  const whole = (amount: number, rate: number, result: number) =>
    String.raw`${f(amount)}\times\frac{100}{${f(rate)}}=${f(result)}`;
  const mode = p.solveMode;
  const r = v("percentageRate");
  const amount = v("value1");
  const total = v("totalValue");
  switch (mode) {
    case "findSavingsFromSpendRate":
    case "findCaseletSavings":
    case "findExpenditureFromSavingsRate": {
      const saving = mode !== "findExpenditureFromSavingsRate";
      const income = v("baseValue");
      const result = e(saving ? "savings" : "expenditure");
      step(saving ? `After spending ${r}% of the income, the rest is saved.` : `After saving ${r}% of the income, the rest is spent.`,
        saving ? `आय का ${r}% खर्च करने के बाद बचा हिस्सा ही बचत है।` : `आय का ${r}% बचाने के बाद बाकी राशि खर्च होती है।`,
        saving ? `ਆਮਦਨ ਦਾ ${r}% ਖਰਚਣ ਤੋਂ ਬਾਅਦ ਬਾਕੀ ਹਿੱਸਾ ਬੱਚਤ ਹੈ।` : `ਆਮਦਨ ਦਾ ${r}% ਬਚਾਉਣ ਤੋਂ ਬਾਅਦ ਬਾਕੀ ਰਕਮ ਖਰਚ ਹੁੰਦੀ ਹੈ।`,
        String.raw`100\%-${r}\%=${100-r}\%`);
      step(`Taking ${100-r}% of ₹${f(income)} gives ${saving ? "savings" : "expenses"} of ₹${f(result)}.`,
        `₹${f(income)} का ${100-r}% निकालने पर ${saving ? "बचत" : "खर्च"} ₹${f(result)} है।`,
        `₹${f(income)} ਦਾ ${100-r}% ਕੱਢਣ ਉੱਤੇ ${saving ? "ਬੱਚਤ" : "ਖਰਚਾ"} ₹${f(result)} ਹੈ।`,
        part(income,100-r,result));
      break;
    }
    case "findIncomeFromSavingsAmount":
    case "findIncomeFromExpenditureAmount":
    case "findExpenditureFromSavingsAmount": {
      const spent = mode === "findIncomeFromExpenditureAmount";
      step(`The ${spent ? "expense" : "saving"} of ₹${f(amount)} represents ${r}% of the income. Divide by ${r} to get one percent.`,
        `₹${f(amount)} की ${spent ? "खर्च की राशि" : "बचत"} आय का ${r}% है। एक प्रतिशत के लिए ${r} से भाग दें।`,
        `₹${f(amount)} ਦੀ ${spent ? "ਖਰਚੀ ਰਕਮ" : "ਬੱਚਤ"} ਆਮਦਨ ਦਾ ${r}% ਹੈ। ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਲਈ ${r} ਨਾਲ ਭਾਗ ਦਿਓ।`,
        String.raw`1\%\longrightarrow\frac{${f(amount)}}{${r}}`);
      step("The full income corresponds to 100%.", "कुल आय के लिए 100% का मान निकालें।", "ਕੁੱਲ ਆਮਦਨ ਲਈ 100% ਦਾ ਮਾਨ ਕੱਢੋ।", whole(amount,r,e("income")));
      if (mode === "findExpenditureFromSavingsAmount") {
        step("Subtract the savings from the income to find the expenditure.", "आय से बचत घटाने पर खर्च मिलता है।", "ਆਮਦਨ ਵਿੱਚੋਂ ਬੱਚਤ ਘਟਾ ਕੇ ਖਰਚਾ ਮਿਲਦਾ ਹੈ।",
          `${f(e("income"))}-${f(amount)}=${f(e("expenditure"))}`);
      }
      break;
    }
    case "findPassMarksFromTotalMarks":
    case "findMarksFromTotalMarks": {
      const passing = mode === "findPassMarksFromTotalMarks";
      const rate = passing ? v("passRate") : r;
      const marks = v("totalMarks");
      step(`The maximum of ${f(marks)} marks represents 100%. Divide by 100 to find one percent.`,
        `कुल ${f(marks)} अंक 100% हैं। एक प्रतिशत के लिए 100 से भाग दें।`,
        `ਕੁੱਲ ${f(marks)} ਅੰਕ 100% ਹਨ। ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਲਈ 100 ਨਾਲ ਭਾਗ ਦਿਓ।`,
        String.raw`1\%\longrightarrow\frac{${f(marks)}}{100}=${f(marks/100)}`);
      step(passing ? `The minimum passing score is ${rate}% of ${f(marks)}.` : `A score of ${rate}% is worth ${rate} times that many marks.`,
        passing ? `उत्तीर्ण होने के लिए ${f(marks)} अंकों का ${rate}% चाहिए।` : `प्राप्त अंकों के लिए एक प्रतिशत के मान को ${rate} से गुणा करें।`,
        passing ? `ਪਾਸ ਹੋਣ ਲਈ ${f(marks)} ਅੰਕਾਂ ਦਾ ${rate}% ਚਾਹੀਦਾ ਹੈ।` : `ਪ੍ਰਾਪਤ ਅੰਕਾਂ ਲਈ ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਦੇ ਮਾਨ ਨੂੰ ${rate} ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
        part(marks,rate,e(passing ? "passMarks" : "marksObtained")));
      break;
    }
    case "findTotalFromMarksPercent":
    case "findTotalVotersFromVotesPolled": {
      const votes = mode === "findTotalVotersFromVotesPolled";
      const given = votes ? amount : v("marksObtained");
      const rate = votes ? v("turnoutRate") : r;
      step(votes ? `The ${f(given)} votes cast represent ${rate}% of registered voters.` : `The score of ${f(given)} marks represents ${rate}% of the maximum.`,
        votes ? `${f(given)} मत कुल पंजीकृत मतदाताओं के ${rate}% के बराबर हैं।` : `${f(given)} अंक कुल अंकों का ${rate}% हैं।`,
        votes ? `${f(given)} ਵੋਟਾਂ ਕੁੱਲ ਦਰਜ ਵੋਟਰਾਂ ਦੇ ${rate}% ਦੇ ਬਰਾਬਰ ਹਨ।` : `${f(given)} ਅੰਕ ਕੁੱਲ ਅੰਕਾਂ ਦਾ ${rate}% ਹਨ।`,
        String.raw`${rate}\%\longrightarrow ${f(given)}`);
      step(`Divide ${f(given)} by ${rate} for one percent, then multiply by 100 for the total.`,
        `एक प्रतिशत के लिए ${f(given)} को ${rate} से भाग दें। कुल संख्या के लिए 100 से गुणा करें।`,
        `ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਲਈ ${f(given)} ਨੂੰ ${rate} ਨਾਲ ਭਾਗ ਦਿਓ। ਕੁੱਲ ਗਿਣਤੀ ਲਈ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
        whole(given,rate,e(votes ? "totalVoters" : "totalMarks")));
      break;
    }
    case "findTotalFromFailMargin":
    case "findTotalFromPassMargin": {
      const pass = v("passRate");
      const gap = Math.abs(pass-r);
      step(`The score of ${r}% and the pass mark of ${pass}% are measured against the same total. Their gap is ${gap} percentage points.`,
        `प्राप्त अंक ${r}% हैं और उत्तीर्ण होने के लिए ${pass}% चाहिए। दोनों का आधार एक ही है, इसलिए इनका अंतर निकालें।`,
        `ਪ੍ਰਾਪਤ ਅੰਕ ${r}% ਹਨ ਅਤੇ ਪਾਸ ਹੋਣ ਲਈ ${pass}% ਚਾਹੀਦੇ ਹਨ। ਦੋਵਾਂ ਦਾ ਆਧਾਰ ਇੱਕੋ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਕ ਕੱਢੋ।`,
        `${Math.max(r,pass)}-${Math.min(r,pass)}=${gap}`);
      step(`The gap of ${f(amount)} marks is ${gap}% of the maximum marks. Scale it to 100%.`,
        `${f(amount)} अंकों का अंतर कुल अंकों का ${gap}% है। इसी से 100% का मान निकालें।`,
        `${f(amount)} ਅੰਕਾਂ ਦਾ ਫ਼ਰਕ ਕੁੱਲ ਅੰਕਾਂ ਦਾ ${gap}% ਹੈ। ਇਸ ਤੋਂ 100% ਦਾ ਮਾਨ ਕੱਢੋ।`,
        whole(amount,gap,e("totalMarks")));
      break;
    }
    case "findVotesPolledFromTurnout":
    case "findValidVotesFromInvalidRate":
    case "findCandidateVotesFromValidVotes":
    case "findCaseletCandidateVotes":
    case "findWinningMarginFromVoteShare": {
      const turnout = v("turnoutRate");
      const votes = e("votesPolled");
      const valid = e("validVotes");
      const invalid = v("invalidRate");
      if (mode === "findVotesPolledFromTurnout") {
        step("The registered voters form the full group. Find how many voters one percent represents.",
          "सभी पंजीकृत मतदाताओं को 100% मानकर एक प्रतिशत की संख्या निकालें।",
          "ਸਾਰੇ ਦਰਜ ਵੋਟਰਾਂ ਨੂੰ 100% ਮੰਨ ਕੇ ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਦੀ ਗਿਣਤੀ ਕੱਢੋ।", String.raw`1\%\longrightarrow\frac{${f(v("totalVoters"))}}{100}`);
      }
      step(`Of ${f(v("totalVoters"))} registered voters, ${turnout}% voted.`,`${f(v("totalVoters"))} पंजीकृत मतदाताओं में से ${turnout}% ने वोट दिया।`,`${f(v("totalVoters"))} ਦਰਜ ਵੋਟਰਾਂ ਵਿੱਚੋਂ ${turnout}% ਨੇ ਵੋਟ ਪਾਈ।`,
        part(v("totalVoters"),turnout,votes));
      if (mode === "findVotesPolledFromTurnout") break;
      step(`Of the ${f(votes)} votes cast, ${invalid}% were invalid. Count only the remaining ${100-invalid}%.`,
        `डाले गए ${f(votes)} मतों में से ${invalid}% अवैध हैं। शेष ${100-invalid}% मत वैध हैं।`,
        `ਪਈਆਂ ${f(votes)} ਵੋਟਾਂ ਵਿੱਚੋਂ ${invalid}% ਰੱਦ ਹੋਈਆਂ। ਬਾਕੀ ${100-invalid}% ਵੋਟਾਂ ਜਾਇਜ਼ ਹਨ।`,
        part(votes,100-invalid,valid));
      if (mode === "findWinningMarginFromVoteShare") {
        const gap = Math.abs(v("rate1")-v("rate2"));
        step(`The two shares differ by ${gap} percentage points. Apply this gap to the valid votes.`,
          `दोनों उम्मीदवारों के हिस्सों में ${gap} प्रतिशत अंकों का अंतर है। वैध मतों का ${gap}% निकालें।`,
          `ਦੋਵਾਂ ਉਮੀਦਵਾਰਾਂ ਦੇ ਹਿੱਸਿਆਂ ਵਿੱਚ ${gap} ਪ੍ਰਤੀਸ਼ਤ ਅੰਕਾਂ ਦਾ ਫ਼ਰਕ ਹੈ। ਜਾਇਜ਼ ਵੋਟਾਂ ਦਾ ${gap}% ਕੱਢੋ।`,
          String.raw`${f(valid)}\times\frac{${v("rate1")}-${v("rate2")}}{100}=${f(e("margin"))}`);
      } else if (mode !== "findValidVotesFromInvalidRate") {
        step(`The candidate received ${v("candidateRate")}% of these ${f(valid)} valid votes.`,
          `उम्मीदवार को इन ${f(valid)} वैध मतों के ${v("candidateRate")}% मिले।`,
          `ਉਮੀਦਵਾਰ ਨੂੰ ਇਨ੍ਹਾਂ ${f(valid)} ਜਾਇਜ਼ ਵੋਟਾਂ ਵਿੱਚੋਂ ${v("candidateRate")}% ਮਿਲੀਆਂ।`,part(valid,v("candidateRate"),e("candidateVotes")));
      }
      break;
    }
    case "findCaseletFinalBill":
    case "findCaseletRemainingGoodUnits": {
      if (mode === "findCaseletFinalBill") {
        step("Deduct the discount from the original price.", "मूल कीमत में से छूट घटाएँ।", "ਮੁੱਢਲੀ ਕੀਮਤ ਵਿੱਚੋਂ ਛੋਟ ਘਟਾਓ।", part(v("baseValue"),100-v("rate1"),e("afterDiscount")));
        step(`Tax applies to the discounted price of ₹${f(e("afterDiscount"))}.`,`कर छूट के बाद बची कीमत ₹${f(e("afterDiscount"))} पर लगेगा।`,`ਟੈਕਸ ਛੋਟ ਤੋਂ ਬਾਅਦ ਦੀ ਕੀਮਤ ₹${f(e("afterDiscount"))} ਉੱਤੇ ਲੱਗੇਗਾ।`,part(e("afterDiscount"),100+v("rate2"),e("finalBill")));
      } else {
        step(`Excluding the ${r}% defective units leaves ${100-r}% in good condition.`,`${r}% खराब इकाइयाँ हटाने पर ${100-r}% सही बचती हैं।`,`${r}% ਖ਼ਰਾਬ ਇਕਾਈਆਂ ਹਟਾਉਣ ਤੋਂ ਬਾਅਦ ${100-r}% ਠੀਕ ਬਚਦੀਆਂ ਹਨ।`,part(total,100-r,e("goodUnits")));
        step("Only good units were sold. Apply the unsold share to this smaller stock.", "बिक्री केवल सही इकाइयों की हुई। इन्हीं में से बिना बिका हिस्सा निकालें।", "ਸਿਰਫ਼ ਠੀਕ ਇਕਾਈਆਂ ਵੇਚੀਆਂ ਗਈਆਂ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਅਣਵਿਕਿਆ ਹਿੱਸਾ ਕੱਢੋ।",part(e("goodUnits"),100-v("rate1"),e("remainingGoodUnits")));
      }
      break;
    }
    default: return undefined;
  }
  return lines;
}
