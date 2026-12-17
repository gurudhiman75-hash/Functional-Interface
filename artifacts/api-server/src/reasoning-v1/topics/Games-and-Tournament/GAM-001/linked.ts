import { createHash } from "node:crypto";

const teams = ["A","B","C","D","E"];
type Match = [string,number,number,string];
const kinds = ["win-value","deduction","bonus","goal-difference","goals-scored","head-to-head"] as const;
export const linkedRules = kinds.map((kind,i)=>({
  kind, qlId:"GAM-QL-0"+(13+i), cpId:i<3?"GAM-CP-005":"GAM-CP-006",
  difficulty:(["Easy","Medium","Hard"] as const)[i%3]!,
}));

function score(matches: Match[], team: string) {
  let wins=0, draws=0, goals=0, against=0, big=0;
  for (const [a,x,y,b] of matches) {
    if(team!==a && team!==b) continue;
    const diff=team===a?x-y:y-x;
    goals+=team===a?x:y;
    against+=team===a?y:x;
    if(diff===0)draws++;
    if(diff>0)wins++;
    if(diff>=2)big++;
  }
  return {team,wins,draws,goals,against,big,gd:goals-against,base:3*wins+draws};
}

export function buildSet(spec:typeof linkedRules[number], seed:string, language:"en"|"hi"|"pa", size:number) {
  const t=(en:string,hi:string,pa:string)=>({en,hi,pa})[language];
  let state=createHash("sha256").update(spec.qlId+":"+seed).digest().readUInt32LE() || 1;
  function rand(n:number) {
    state^=state<<13; state^=state>>>17; state^=state<<5;
    return (state>>>0)%n;
  }
  function shuffle<T>(items:T[]){
    for(let i=items.length-1;i>0;i--){
      const j=rand(i+1);
      [items[i],items[j]]=[items[j]!,items[i]!];
    }
    return items;
  }
  const {kind}=spec;
  for(let attempt=0;attempt<3000;attempt++){
    const matches:Match[]=[];
    teams.forEach((a,i)=>teams.slice(i+1).forEach(b=>matches.push([a,rand(5),rand(5),b])));
    const stats=teams.map(team=>score(matches,team)).sort((a,b)=>b.base-a.base);
    const penalised=stats[0]!.team;
    const win=kind==="win-value"?2:3;
    const ranking=stats.map(row=>{
      const adjust=kind==="deduction" && row.team===penalised ? -3 : kind==="bonus"?row.big:0;
      return {...row,adjust,points:win*row.wins+row.draws+adjust};
    }).sort((a,b)=>b.points-a.points);
    const [first,second,third]=[ranking[0]!,ranking[1]!,ranking[2]!];
    let winner=first;
    let condition="", reason="";
    if(spec.cpId==="GAM-CP-005"){
      if(first.points===second.points)continue;
      if(kind==="win-value"){
        if(!ranking.some(s=>s.draws>0))continue;
      } else {
        if(kind==="deduction"){
          if(stats[0]!.base===stats[1]!.base || first.team===penalised)continue;
          condition=t(`Team ${penalised} loses 3 points as a penalty.`,`टीम ${penalised} के 3 अंक दंड के रूप में काटे गए।`,`ਟੀਮ ${penalised} ਦੇ ਜੁਰਮਾਨੇ ਵਜੋਂ 3 ਅੰਕ ਕੱਟੇ ਗਏ।`);
        } else {
          if(first.base>Math.max(...ranking.slice(1).map(r=>r.base)))continue;
          condition=t("Each win by at least two goals earns one extra point.","कम से कम दो गोल के अंतर से हर जीत पर एक अतिरिक्त अंक मिलता है।","ਘੱਟੋ-ਘੱਟ ਦੋ ਗੋਲਾਂ ਦੇ ਫ਼ਰਕ ਨਾਲ ਹਰ ਜਿੱਤ ਲਈ ਇੱਕ ਵਾਧੂ ਅੰਕ ਮਿਲਦਾ ਹੈ।");
        }
      }
    } else {
      if(first.points!==second.points || second.points===third.points)continue;
      const a=first.team,b=second.team;
      if(kind==="head-to-head"){
        const match=matches.find(([l,,,r])=>l===a&&r===b || l===b&&r===a)!;
        const [l,x,y,r]=match;
        if(x===y)continue;
        winner=(x>y?l:r)===a?first:second;
        condition=t("If two teams tie for first, the winner of their match ranks higher.","पहले स्थान पर बराबर अंक होने पर आपसी मैच जीतने वाली टीम आगे रहेगी।","ਪਹਿਲੇ ਸਥਾਨ ਲਈ ਅੰਕ ਬਰਾਬਰ ਹੋਣ ’ਤੇ ਆਪਸੀ ਮੈਚ ਜਿੱਤਣ ਵਾਲੀ ਟੀਮ ਅੱਗੇ ਰਹੇਗੀ।");
        reason=t("Their match","आपसी मैच","ਆਪਸੀ ਮੈਚ")+` — ${l} ${x}–${y} ${r}.`;
      } else {
        const byGoals=kind==="goals-scored";
        if(byGoals ? first.gd!==second.gd || first.goals===second.goals : first.gd===second.gd)continue;
        winner=(byGoals?first.goals>second.goals:first.gd>second.gd)?first:second;
        condition=t("On equal points, higher goal difference (goals scored minus goals conceded) wins.","अंक बराबर हों तो अधिक गोल अंतर (किए गए गोल − खाए गए गोल) वाली टीम आगे रहेगी।","ਅੰਕ ਬਰਾਬਰ ਹੋਣ ’ਤੇ ਵੱਧ ਗੋਲ ਅੰਤਰ (ਕੀਤੇ ਗੋਲ − ਖਾਧੇ ਗੋਲ) ਵਾਲੀ ਟੀਮ ਅੱਗੇ ਰਹੇਗੀ।");
        if(byGoals)condition+=" "+t("If still tied, more goals scored wins.","फिर भी बराबरी हो तो अधिक गोल करने वाली टीम आगे रहेगी।","ਫਿਰ ਵੀ ਬਰਾਬਰੀ ਹੋਵੇ ਤਾਂ ਵੱਧ ਗੋਲ ਕਰਨ ਵਾਲੀ ਟੀਮ ਅੱਗੇ ਰਹੇਗੀ।");
        reason=t("Goal difference","गोल अंतर","ਗੋਲ ਅੰਤਰ")+"\n"+[first,second].map(row=>`${row.team}: ${row.goals} − ${row.against} = ${row.gd}`).join("\n");
        if(byGoals)reason+="\n"+t("Goals scored","किए गए गोल","ਕੀਤੇ ਗੋਲ")+` — ${a}: ${first.goals}, ${b}: ${second.goals}.`;
      }
      reason=t(`${a} and ${b} are tied on ${first.points} points.`,`${a} और ${b} दोनों के ${first.points} अंक हैं।`,`${a} ਅਤੇ ${b} ਦੋਵਾਂ ਦੇ ${first.points} ਅੰਕ ਹਨ।`)+"\n"+reason;
    }
    const table=matches.map(([l,x,y,r])=>`${l} ${x}–${y} ${r}`);
    const setupText=[t(`Each team plays every other team once. A win earns ${win} points, a draw 1 and a loss 0.`,`हर टीम बाकी सभी टीमों से एक बार खेलती है। जीत पर ${win} अंक, ड्रॉ पर 1 और हार पर 0 अंक मिलते हैं।`,`ਹਰ ਟੀਮ ਬਾਕੀ ਸਾਰੀਆਂ ਟੀਮਾਂ ਨਾਲ ਇੱਕ ਵਾਰ ਖੇਡਦੀ ਹੈ। ਜਿੱਤ ਲਈ ${win} ਅੰਕ, ਡਰਾਅ ਲਈ 1 ਤੇ ਹਾਰ ਲਈ 0 ਅੰਕ ਮਿਲਦੇ ਹਨ।`),
      condition,table.slice(0,5).join(", "),table.slice(5).join(", ")].filter(Boolean).join("\n");
    const formula=t("Multiply wins by the points per win and add draws.","जीत की संख्या को प्रति जीत मिलने वाले अंकों से गुणा करें और ड्रॉ की संख्या जोड़ें।","ਜਿੱਤਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਹਰ ਜਿੱਤ ਲਈ ਮਿਲਦੇ ਅੰਕਾਂ ਨਾਲ ਗੁਣਾ ਕਰੋ ਤੇ ਡਰਾਅ ਦੀ ਗਿਣਤੀ ਜੋੜੋ।");
    const calc=(r:typeof first)=>`${r.team}: ${r.wins} × ${win} + ${r.draws}${r.adjust>0?" + "+r.adjust:r.adjust<0?" − 3":""} = ${r.points}`;
    const chosen=kind==="deduction"?ranking.find(r=>r.team===penalised)!:ranking[rand(5)]!;
    const others=ranking.filter(r=>r.team!==chosen.team);
    const other=others[rand(others.length)]!;
    const details=(team:string)=>matches.filter(([a,,,b])=>a===team || b===team)
      .map(([a,x,y])=>a===team?[x,y] as const:[y,x] as const);
    const scores=details(chosen.team);
    const scoreText=scores.map(([x,y])=>x+"–"+y).join(", ");
    const goalTerms=details(other.team).map(([x])=>x);
    const facts={kind,matches,penalised:kind==="deduction"?penalised:null,win};
    function child(childStem:string,correct:string|number,steps:string[],candidates:(string|number)[]){
      const answer=String(correct);
      const wrong=[...new Set(candidates.map(String))].filter(x=>x!==answer);
      const options=shuffle([...wrong.slice(0,size-1),answer]);
      const stem=setupText+"\n\n"+childStem;
      const explanationSteps=steps.filter(Boolean);
      return {stem,setupText,childStem,questionOnlyStem:childStem,displayStem:stem,options,
        correctIndex:options.indexOf(answer),answer,explanationSteps,explanation:explanationSteps.join("\n"),
        structuredPrompt:facts,errorLabels:options.map(o=>o===answer?"correct":typeof correct==="string"?"other-team":"miscount")};
    }
    function alternatives(n:number){
      return shuffle([n-3,n-2,n-1,n+1,n+2,n+3,n+4].filter(v=>v>=0));
    }
    return [
      child(t("Which team finishes first?","कौन-सी टीम पहले स्थान पर है?","ਕਿਹੜੀ ਟੀਮ ਪਹਿਲੇ ਸਥਾਨ ’ਤੇ ਹੈ?"),winner.team,
        [formula,condition,...ranking.map(calc),reason,t("First place","पहला स्थान","ਪਹਿਲਾ ਸਥਾਨ")+" — "+winner.team],shuffle([...teams])),
      child(t(`How many points does ${chosen.team} finish with?`,`टीम ${chosen.team} को अंत में कितने अंक मिले?`,`ਟੀਮ ${chosen.team} ਨੂੰ ਅੰਤ ਵਿੱਚ ਕਿੰਨੇ ਅੰਕ ਮਿਲੇ?`),chosen.points,
        [t("Scores with this team listed first","इस टीम के गोल पहले लिखें","ਇਸ ਟੀਮ ਦੇ ਗੋਲ ਪਹਿਲਾਂ ਲਿਖੋ")+" — "+scoreText,
         formula,chosen.adjust?condition:"",calc(chosen)],alternatives(chosen.points)),
      child(t(`How many goals did ${other.team} score in all?`,`टीम ${other.team} ने कुल कितने गोल किए?`,`ਟੀਮ ${other.team} ਨੇ ਕੁੱਲ ਕਿੰਨੇ ਗੋਲ ਕੀਤੇ?`),other.goals,
        [t(`Add only the goals scored by ${other.team} in its four matches.`,`चारों मैचों में केवल ${other.team} के किए गोल जोड़ें।`,`ਚਾਰੇ ਮੈਚਾਂ ਵਿੱਚ ਸਿਰਫ਼ ${other.team} ਦੇ ਕੀਤੇ ਗੋਲ ਜੋੜੋ।`),goalTerms.join(" + ")+" = "+other.goals],alternatives(other.goals)),
    ];
  }
  throw new Error("No decisive standings found");
}
