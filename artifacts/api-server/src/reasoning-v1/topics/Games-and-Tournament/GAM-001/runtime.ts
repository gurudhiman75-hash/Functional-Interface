import { createHash } from "node:crypto";

export const titles = ["League fixtures","Knockout rounds","Points and results","Standings"];
export const gamesRules = titles.flatMap((title,group) =>
  (["Easy","Medium","Hard"] as const).map((difficulty,i)=>({
    title, group, difficulty, rule:group*3+i, cpId:"GAM-CP-00"+(group+1),
    qlId:"GAM-QL-"+String(group*3+i+1).padStart(3,"0"),
  })));

type Spec = typeof gamesRules[number];
type Match = [string,string,boolean]; // winner first unless drawn
const teams = Array.from("ABCDE");
export function build(spec:Spec, seed:string, language:"en"|"hi"|"pa", size:number) {
  const t = (en:string,hi:string,pa:string)=>({en,hi,pa})[language];
  let state=createHash("sha256").update(spec.qlId+":"+seed).digest().readUInt32LE() || 1;
  function rand(n:number) {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
    return (state >>> 0)%n;
  }
  function shuffle<T>(items:T[]) {
    for(let i=items.length-1;i>0;i--){
      const j=rand(i+1);
      [items[i],items[j]]=[items[j]!,items[i]!];
    }
    return items;
  }
  const {rule,group}=spec;
  let stem="", answer="";
  let facts:Record<string,unknown>={};
  const steps:string[]=[];
  const choices=new Map<string,string>();
  const add=(value:number|string,label:string)=>{
    if(typeof value==="number" && (!Number.isInteger(value)||value<0)) return;
    if(!choices.has(String(value))) choices.set(String(value),label);
  };
  if(group===0){
    const pools=2+rand(15), n=4+rand(25), legs=1+rand(2);
    const matches=n*(n-1)*legs/2, total=pools*matches;
    const played=1+rand(total-1);
    const pair=t("Each pair of teams in the same group plays","हर ग्रुप में प्रत्येक जोड़ी आपस में","ਇੱਕੋ ਗਰੁੱਪ ਦੀਆਂ ਹਰ ਦੋ ਟੀਮਾਂ ਆਪਸ ਵਿੱਚ");
    const format=pair+" "+t(legs===1?"once.":"twice.",legs===1?"एक बार खेलती है।":"दो बार खेलती है।",legs===1?"ਇੱਕ ਵਾਰ ਖੇਡਦੀਆਂ ਹਨ।":"ਦੋ ਵਾਰ ਖੇਡਦੀਆਂ ਹਨ।");
    facts={pools,legs,...(rule===1?{total}:{n}),...(rule===2?{played}:{})};
    if(rule===1){
      stem=t(`A league has ${pools} equal groups. ${format} There are ${total} group matches in all. How many teams are in each group?`,
        `एक लीग के ${pools} ग्रुपों में टीमों की संख्या बराबर है। ${format} ग्रुप चरण में कुल ${total} मैच हैं। हर ग्रुप में कितनी टीमें हैं?`,
        `ਇੱਕ ਲੀਗ ਦੇ ${pools} ਗਰੁੱਪਾਂ ਵਿੱਚ ਟੀਮਾਂ ਦੀ ਗਿਣਤੀ ਇੱਕੋ ਜਿਹੀ ਹੈ। ${format} ਗਰੁੱਪ ਪੜਾਅ ਵਿੱਚ ਕੁੱਲ ${total} ਮੈਚ ਹਨ। ਹਰੇਕ ਗਰੁੱਪ ਵਿੱਚ ਕਿੰਨੀਆਂ ਟੀਮਾਂ ਹਨ?`);
      steps.push(t("Matches per group","हर ग्रुप के मैच","ਹਰੇਕ ਗਰੁੱਪ ਦੇ ਮੈਚ")+ ` = ${total} ÷ ${pools} = ${matches}.`,
        t("Count each match for both teams and divide by the games per pair.","हर मैच दोनों टीमों के लिए गिनें और हर जोड़ी के मैचों की संख्या से भाग दें।","ਹਰੇਕ ਮੈਚ ਦੋਵਾਂ ਟੀਮਾਂ ਲਈ ਗਿਣੋ ਤੇ ਹਰ ਜੋੜੀ ਦੇ ਮੈਚਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।"),
        `2 × ${matches} ÷ ${legs} = ${n*(n-1)} = ${n} × ${n-1}.`,
        t(`Each team has ${n-1} opponents, so there are ${n} teams.`,`हर टीम के ${n-1} प्रतिद्वंद्वी हैं, इसलिए ${n} टीमें हैं।`,`ਹਰ ਟੀਮ ਦੀਆਂ ${n-1} ਵਿਰੋਧੀ ਟੀਮਾਂ ਹਨ, ਇਸ ਲਈ ਕੁੱਲ ${n} ਟੀਮਾਂ ਹਨ।`));
      answer=String(n);
      add(n-1,"opponents"); add(n+1,"extra-team");
    } else {
      stem=t(`A league has ${pools} groups of ${n} teams each. ${format} `,`एक लीग में ${pools} ग्रुप हैं। हर ग्रुप में ${n} टीमें हैं। ${format} `,`ਇੱਕ ਲੀਗ ਵਿੱਚ ${pools} ਗਰੁੱਪ ਹਨ। ਹਰੇਕ ਵਿੱਚ ${n} ਟੀਮਾਂ ਹਨ। ${format} `)+
        (rule===0?t("How many matches are scheduled in the group stage?","ग्रुप चरण में कुल कितने मैच होंगे?","ਗਰੁੱਪ ਪੜਾਅ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਮੈਚ ਹੋਣਗੇ?"):
        t(`After ${played} group matches, how many group matches remain?`,`ग्रुप चरण के ${played} मैच हो चुके हैं। इस चरण में कितने मैच बाकी हैं?`,`ਗਰੁੱਪ ਪੜਾਅ ਦੇ ${played} ਮੈਚ ਹੋ ਚੁੱਕੇ ਹਨ। ਇਸ ਪੜਾਅ ਵਿੱਚ ਕਿੰਨੇ ਮੈਚ ਬਾਕੀ ਹਨ?`));
      steps.push(t("Each team plays every other team in its group. Divide by 2 because both teams count the same match.","हर टीम अपने ग्रुप की बाकी सभी टीमों से खेलती है। हर मैच दोनों टीमों में गिना जाता है, इसलिए 2 से भाग दें।","ਹਰ ਟੀਮ ਆਪਣੇ ਗਰੁੱਪ ਦੀਆਂ ਬਾਕੀ ਸਾਰੀਆਂ ਟੀਮਾਂ ਨਾਲ ਖੇਡਦੀ ਹੈ। ਹਰ ਮੈਚ ਦੋ ਵਾਰ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ 2 ਨਾਲ ਭਾਗ ਦਿਓ।"),
        `${n} × ${n-1} × ${legs} ÷ 2 = ${matches}.  ${pools} × ${matches} = ${total}.`);
      if(rule===2) steps.push(t("Matches left","बाकी मैच","ਬਾਕੀ ਮੈਚ")+` = ${total} − ${played} = ${total-played}.`);
      answer=String(rule===0?total:total-played);
      add(rule===0?matches:total,"missed-step"); add(2*total-(rule===0?0:played),"double-count");
      add(Number(answer)+pools,"one-extra-per-group");
    }
  } else if(group===1){
    const n=20+rand(600), left=2+rand(Math.min(n-2,24));
    const base=2**Math.floor(Math.log2(n));
    const count=2**Math.ceil(Math.log2(n))-n;
    facts={n,...(rule===4?{left}:{})};
    const intro=t(`In a knockout tournament with ${n} teams, each match eliminates one team. `,`एक नॉकआउट प्रतियोगिता में ${n} टीमें हैं। हर मैच में एक टीम बाहर होती है। `,`ਇੱਕ ਨਾਕਆਊਟ ਮੁਕਾਬਲੇ ਵਿੱਚ ${n} ਟੀਮਾਂ ਹਨ। ਹਰ ਮੈਚ ਵਿੱਚ ਇੱਕ ਟੀਮ ਬਾਹਰ ਹੁੰਦੀ ਹੈ। `);
    if(rule<5){
      const survivors=rule===3?1:left;
      stem=intro+(rule===3?t("How many matches decide the champion?","विजेता तय करने के लिए कितने मैच होंगे?","ਜੇਤੂ ਤੈਅ ਕਰਨ ਲਈ ਕਿੰਨੇ ਮੈਚ ਹੋਣਗੇ?"):
        t(`When ${left} teams are still in contention, how many matches have been played?`,`जब ${left} टीमें बची हैं, तब तक कितने मैच खेले जा चुके हैं?`,`ਜਦੋਂ ${left} ਟੀਮਾਂ ਬਚਦੀਆਂ ਹਨ ਤਾਂ ਕਿੰਨੇ ਮੈਚ ਖੇਡੇ ਜਾ ਚੁੱਕੇ ਹਨ?`));
      answer=String(n-survivors);
      steps.push(t("Count the eliminated teams. Each one accounts for exactly one match.","बाहर हुई टीमों को गिनें। हर टीम एक मैच हारकर बाहर हुई है।","ਬਾਹਰ ਹੋਈਆਂ ਟੀਮਾਂ ਗਿਣੋ। ਹਰ ਟੀਮ ਇੱਕ ਮੈਚ ਹਾਰ ਕੇ ਬਾਹਰ ਹੋਈ ਹੈ।"),`${n} − ${survivors} = ${answer}.`);
      add(n,"all-teams");add(rule===3?Math.floor(n/2):n-1,"wrong-stage");add(Number(answer)-1,"extra-survivor");
    } else {
      stem=intro+t("The bracket has the smallest power of two that can fit all teams. Each empty slot gives one first-round bye. How many teams get a bye?","ड्रॉ में स्थानों की संख्या 2 की वह सबसे छोटी घात है जिसमें सभी टीमें आ जाएँ। हर खाली स्थान से एक टीम को पहले दौर में बाई मिलती है। कितनी टीमों को बाई मिलेगी?","ਡਰਾਅ ਵਿੱਚ ਥਾਵਾਂ ਦੀ ਗਿਣਤੀ 2 ਦੀ ਸਭ ਤੋਂ ਛੋਟੀ ਉਹ ਘਾਤ ਹੈ ਜਿਸ ਵਿੱਚ ਸਾਰੀਆਂ ਟੀਮਾਂ ਆ ਸਕਣ। ਹਰ ਖਾਲੀ ਥਾਂ ਕਾਰਨ ਇੱਕ ਟੀਮ ਨੂੰ ਪਹਿਲੇ ਗੇੜ ਵਿੱਚ ਬਾਈ ਮਿਲਦੀ ਹੈ। ਕਿੰਨੀਆਂ ਟੀਮਾਂ ਨੂੰ ਬਾਈ ਮਿਲੇਗੀ?");
      answer=String(count);
      steps.push(t("Keep doubling the bracket size until every team fits.","सभी टीमों के लिए जगह बनने तक स्थानों की संख्या दोगुनी करते जाएँ।","ਜਦੋਂ ਤੱਕ ਸਾਰੀਆਂ ਟੀਮਾਂ ਲਈ ਥਾਂ ਨਾ ਬਣ ਜਾਵੇ, ਥਾਵਾਂ ਦੀ ਗਿਣਤੀ ਦੁੱਗਣੀ ਕਰਦੇ ਜਾਓ।"),
        `${(n+count)/2} < ${n} ≤ ${n+count}.`,t("Empty slots","खाली स्थान","ਖਾਲੀ ਥਾਵਾਂ")+` = ${n+count} − ${n} = ${count}.`);
      add((n-count)/2,"matches");add(n-count,"playing-teams");add(n-base,"lower-power");
    }
  } else if(group===2){
    const win=2+rand(4), w=1+rand(24), d=1+rand(16), lost=1+rand(12);
    const played=w+d+lost, points=win*w+d;
    const scoring=t(`A win earns ${win} points, a draw earns 1 and a loss earns 0. `,`जीत पर ${win} अंक, ड्रॉ पर 1 और हार पर 0 अंक मिलते हैं। `,`ਜਿੱਤ ਲਈ ${win} ਅੰਕ, ਡਰਾਅ ਲਈ 1 ਤੇ ਹਾਰ ਲਈ 0 ਅੰਕ ਮਿਲਦੇ ਹਨ। `);
    if(rule===6){
      facts={win,w,d};
      stem=scoring+t(`A team wins ${w} matches and draws ${d}. How many points does it earn?`,`एक टीम ने ${w} मैच जीते और ${d} मैच ड्रॉ रहे। उसे कुल कितने अंक मिले?`,`ਇੱਕ ਟੀਮ ਨੇ ${w} ਮੈਚ ਜਿੱਤੇ ਤੇ ${d} ਮੈਚ ਡਰਾਅ ਰਹੇ। ਉਸ ਨੂੰ ਕੁੱਲ ਕਿੰਨੇ ਅੰਕ ਮਿਲੇ?`);
      answer=String(points);
      steps.push(t("Find the points from wins, then add one for each draw.","पहले जीत के अंक निकालें। फिर हर ड्रॉ का एक अंक जोड़ें।","ਪਹਿਲਾਂ ਜਿੱਤਾਂ ਦੇ ਅੰਕ ਕੱਢੋ। ਫਿਰ ਹਰ ਡਰਾਅ ਦਾ ਇੱਕ ਅੰਕ ਜੋੜੋ।"),`${w} × ${win} = ${w*win}.  ${w*win} + ${d} = ${points}.`);
      add(w*win,"omit-draws");add(w+d,"match-count");add((w+d)*win,"all-wins");
    } else if(rule===7){
      facts={win,w,points};
      stem=scoring+t(`A team earns ${points} points with ${w} wins. How many matches did it draw?`,`एक टीम ने ${w} मैच जीते और कुल ${points} अंक पाए। उसके कितने मैच ड्रॉ रहे?`,`ਇੱਕ ਟੀਮ ਨੇ ${w} ਮੈਚ ਜਿੱਤੇ ਤੇ ਕੁੱਲ ${points} ਅੰਕ ਲਏ। ਉਸ ਦੇ ਕਿੰਨੇ ਮੈਚ ਡਰਾਅ ਰਹੇ?`);
      answer=String(d);
      steps.push(t("Remove the points from wins. Only draws contribute to the rest.","जीत के अंक घटाएँ। बाकी हर अंक एक ड्रॉ से मिला है।","ਜਿੱਤਾਂ ਦੇ ਅੰਕ ਘਟਾਓ। ਬਾਕੀ ਹਰ ਅੰਕ ਇੱਕ ਡਰਾਅ ਤੋਂ ਮਿਲਿਆ ਹੈ।"),`${points} − ${win} × ${w} = ${points} − ${win*w} = ${d}.`);
      add(w,"wins");add(points-w,"wins-not-points");add(Math.floor(points/win),"divide-total");
    } else {
      facts={win,played,lost,points};
      stem=scoring+t(`A team loses ${lost} of its ${played} matches and earns ${points} points. How many matches did it win?`,`एक टीम ने ${played} में से ${lost} मैच हारे और कुल ${points} अंक कमाए। उसने कितने मैच जीते?`,`ਇੱਕ ਟੀਮ ਨੇ ${played} ਵਿੱਚੋਂ ${lost} ਮੈਚ ਹਾਰੇ ਤੇ ਕੁੱਲ ${points} ਅੰਕ ਲਏ। ਉਸ ਨੇ ਕਿੰਨੇ ਮੈਚ ਜਿੱਤੇ?`);
      answer=String(w);
      steps.push(t("Treat every match except the losses as a draw for now.","पहले हार को छोड़कर बाकी सभी मैच ड्रॉ मानें।","ਪਹਿਲਾਂ ਹਾਰੇ ਮੈਚ ਛੱਡ ਕੇ ਬਾਕੀ ਸਾਰੇ ਮੈਚ ਡਰਾਅ ਮੰਨੋ।"),
        `${played} − ${lost} = ${w+d}.`,t("Each win adds extra points compared with a draw.","हर जीत में ड्रॉ से अधिक अंक मिलते हैं।","ਹਰ ਜਿੱਤ ਲਈ ਡਰਾਅ ਤੋਂ ਵੱਧ ਅੰਕ ਮਿਲਦੇ ਹਨ।"),
        `${win} − 1 = ${win-1}.  (${points} − ${w+d}) ÷ ${win-1} = ${w}.`);
      add(w+d,"unbeaten");add(d,"draws");add(Math.floor(points/win),"ignore-draws");
    }
  } else {
    // Each unordered pair occurs once. Resample ties instead of imposing a hidden tie-break.
    const score=(matches:Match[])=> {
      const table:Record<string,number>={A:0,B:0,C:0,D:0,E:0};
      for(const [a,b,draw] of matches) {
        table[a]=table[a]!+(draw?1:3);
        if(draw) table[b]=table[b]!+1;
      }
      return table;
    };
    for(let attempt=0;attempt<500 && !answer;attempt++){
      const matches:Match[]=[];
      teams.forEach((a,i)=>teams.slice(i+1).forEach(b=>{
        const outcome=rand(3);
        matches.push(outcome===0?[a,b,true]:outcome===1?[a,b,false]:[b,a,false]);
      }));
      const initial=score(matches);
      const index=rule===11?rand(matches.length):-1;
      const corrected=matches.slice();
      if(index>=0){
        const [a,b,draw]=matches[index]!;
        if(draw)continue;
        corrected[index]=[b,a,false];
      }
      const table=score(corrected);
      const order=teams.slice().sort((a,b)=>table[b]!-table[a]!);
      const rank=rule===10?1:0;
      const target=order[rank]!;
      if(teams.some(team=>team!==target && table[team]===table[target]))continue;
      if(rule===11 && initial[target]===Math.max(...Object.values(initial)))continue;
      answer=target;
      facts={matches,index};
      const results=matches.map(([a,b,draw])=>a+(draw?" = ":" > ")+b).join(", ");
      const intro=t("Five teams play each other once. A win earns 3 points, a draw 1 each and a loss 0. A > B means A beat B. A = B means a draw.",
        "पाँच टीमें एक-दूसरे से एक बार खेलती हैं। जीत पर 3, ड्रॉ पर दोनों को 1-1 और हार पर 0 अंक मिलते हैं। A > B का अर्थ है A ने B को हराया। A = B का अर्थ है ड्रॉ।",
        "ਪੰਜ ਟੀਮਾਂ ਇੱਕ ਦੂਜੇ ਨਾਲ ਇੱਕ ਵਾਰ ਖੇਡਦੀਆਂ ਹਨ। ਜਿੱਤ ਲਈ 3, ਡਰਾਅ ਲਈ ਦੋਵਾਂ ਨੂੰ 1-1 ਤੇ ਹਾਰ ਲਈ 0 ਅੰਕ ਮਿਲਦੇ ਹਨ। A > B ਦਾ ਅਰਥ ਹੈ ਕਿ A ਨੇ B ਨੂੰ ਹਰਾਇਆ। A = B ਦਾ ਅਰਥ ਹੈ ਡਰਾਅ।");
      let ask=rule===10?t("Which team finishes second?","कौन-सी टीम दूसरे स्थान पर है?","ਕਿਹੜੀ ਟੀਮ ਦੂਜੇ ਸਥਾਨ ’ਤੇ ਹੈ?"):t("Which team tops the table?","कौन-सी टीम पहले स्थान पर है?","ਕਿਹੜੀ ਟੀਮ ਪਹਿਲੇ ਸਥਾਨ ’ਤੇ ਹੈ?");
      if(index>=0){
        const [a,b]=matches[index]!;
        ask=t(`One result is reversed. In fact, ${b} beat ${a}. `,`एक नतीजा उलटा दर्ज हुआ है। वास्तव में ${b} ने ${a} को हराया। `,`ਇੱਕ ਨਤੀਜਾ ਉਲਟ ਦਰਜ ਹੋਇਆ ਹੈ। ਅਸਲ ਵਿੱਚ ${b} ਨੇ ${a} ਨੂੰ ਹਰਾਇਆ। `)+ask;
        steps.push(`${a}: ${initial[a]} − 3 = ${table[a]}.  ${b}: ${initial[b]} + 3 = ${table[b]}.`);
      }
      stem=[intro,results,ask].join("\n");
      steps.push(t("For each team, multiply wins by 3 and add draws.","हर टीम की जीत की संख्या को 3 से गुणा करें और ड्रॉ की संख्या जोड़ें।","ਹਰੇਕ ਟੀਮ ਦੀਆਂ ਜਿੱਤਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ 3 ਨਾਲ ਗੁਣਾ ਕਰੋ ਤੇ ਡਰਾਅ ਦੀ ਗਿਣਤੀ ਜੋੜੋ।"));
      for(const team of order){
        const wins=corrected.filter(([a,,draw])=>!draw&&a===team).length;
        const draws=corrected.filter(([a,b,draw])=>draw&&(team===a||team===b)).length;
        steps.push(`${team}: ${wins} × 3 + ${draws} = ${table[team]}`);
        if(team!==answer)add(team,"other-rank");
      }
      steps.push(t(`${target} finishes ${rank?"second":"first"} with ${table[target]} points.`,`${target} के ${table[target]} अंक हैं। यह टीम ${rank?"दूसरे":"पहले"} स्थान पर है।`,`${target} ਦੇ ${table[target]} ਅੰਕ ਹਨ। ਇਹ ਟੀਮ ${rank?"ਦੂਜੇ":"ਪਹਿਲੇ"} ਸਥਾਨ ’ਤੇ ਹੈ।`));
    }
    if(!answer)throw new Error("No unique tournament rank");
  }
  choices.delete(answer);
  if(group!==3){
    for(let i=1;choices.size<size-1;i++){
      add(Number(answer)+i,"overcount");
      add(Number(answer)-i,"undercount");
    }
  }
  const options=shuffle([...choices.keys()].slice(0,size-1).concat(answer));
  return {stem,options,correctIndex:options.indexOf(answer),answer,explanationSteps:steps,
    explanation:steps.join("\n"),structuredPrompt:{rule,...facts},
    errorLabels:options.map(option=>option===answer?"correct":choices.get(option)!)};
}
