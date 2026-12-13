import { generateDi002PermanentQuestion } from "./permanent-question-generator";
import type {
  Di002V2ExamProfile,
  Di002V2Question,
  Di002V2Stimulus,
  Di002V2TaskKind,
} from "./advanced-table-v2-types";
import { DI002_CONTEXTS, di002Cell, di002Refer } from "./names";

export type Di002LocalizationLocale = "hi-IN" | "pa-IN";

export const DI002_LOCALIZATION_REVIEW_ID = "DI-002-HI-PA-REVIEW-V1" as const;
export const DI002_LOCALIZATION_RELEASE_ID = "DI-002-HI-PA-FROZEN-V1" as const;

type NativeContext = Readonly<{
  hi: Readonly<{ title: string; rowHeader: string }>;
  pa: Readonly<{ title: string; rowHeader: string }>;
}>;

export const DI002_LOCALIZATION_CONTEXTS: Readonly<Record<string, NativeContext>> = Object.freeze(Object.fromEntries(
  DI002_CONTEXTS.map((context) => [context.id, {
    hi: { title: context.title.hi, rowHeader: context.rowHeader.hi },
    pa: { title: context.title.pa, rowHeader: context.rowHeader.pa },
  }]),
));

function isHindi(locale: Di002LocalizationLocale) {
  return locale === "hi-IN";
}

function lang(locale: Di002LocalizationLocale) {
  return isHindi(locale) ? "hi" as const : "pa" as const;
}

function context(stimulus: Di002V2Stimulus, locale: Di002LocalizationLocale) {
  const item = DI002_LOCALIZATION_CONTEXTS[stimulus.contextId];
  if (!item) throw new Error(`DI-002 localization missing context '${stimulus.contextId}'.`);
  return isHindi(locale) ? item.hi : item.pa;
}

function actualApplicants(stimulus: Di002V2Stimulus) {
  return stimulus.rows.map((row) => {
    const value=(row.selected*100)/row.selectionPercent;
    if (!Number.isSafeInteger(value)) throw new Error("DI-002 localized applicant reconstruction is not integer-safe.");
    return value;
  });
}

function surfaceIndex(question: Di002V2Question) {
  const n=Number(question.stemSurfaceId.replace(/^S/u,""));
  return Number.isInteger(n) && n>=1 && n<=3 ? n-1 : 0;
}

export function localizeDi002Stimulus(stimulus: Di002V2Stimulus, locale: Di002LocalizationLocale) {
  const c=context(stimulus,locale);
  return {
    ...stimulus,
    title:c.title,
    instruction:isHindi(locale)
      ? "तालिका को ध्यान से पढ़िए और नीचे दिए गए प्रश्नों के उत्तर दीजिए। आवेदक कॉलम में एक संख्या नहीं दी गई है; उसे उसी पंक्ति की चयनित संख्या और चयन प्रतिशत से निकाला जा सकता है।"
      : "ਸਾਰਣੀ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ। ਬਿਨੈਕਾਰ ਕਾਲਮ ਵਿੱਚ ਇੱਕ ਗਿਣਤੀ ਨਹੀਂ ਦਿੱਤੀ ਗਈ; ਉਸ ਨੂੰ ਉਸੇ ਕਤਾਰ ਦੀ ਚੁਣੀ ਗਿਣਤੀ ਅਤੇ ਚੋਣ ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਕੱਢਿਆ ਜਾ ਸਕਦਾ ਹੈ।",
    rowHeader:c.rowHeader,
    columns:[
      c.rowHeader,
      isHindi(locale) ? "आवेदक" : "ਬਿਨੈਕਾਰ",
      isHindi(locale) ? "चयनित" : "ਚੁਣੇ ਗਏ",
      isHindi(locale) ? "चयन %" : "ਚੋਣ %",
    ],
    rows:stimulus.rows.map((row)=>({...row,label:di002Cell(stimulus.contextId,row.label,lang(locale))})),
    unit:isHindi(locale) ? "अभ्यर्थी" : "ਉਮੀਦਵਾਰ",
  };
}

function rowName(stimulus: Di002V2Stimulus, locale: Di002LocalizationLocale, index:number) {
  return di002Refer(stimulus.contextId,stimulus.rows[index]!.label,lang(locale));
}

function cellName(stimulus: Di002V2Stimulus, locale: Di002LocalizationLocale, index:number) {
  return di002Cell(stimulus.contextId,stimulus.rows[index]!.label,lang(locale));
}

function stem(question:Di002V2Question, stimulus:Di002V2Stimulus, locale:Di002LocalizationLocale) {
  const h=isHindi(locale), s=surfaceIndex(question), e=question.evidence;
  const r=(i:number)=>rowName(stimulus,locale,i);
  const apps=actualApplicants(stimulus), sel=stimulus.rows.map(row=>row.selected), total=sel.reduce((a,b)=>a+b,0);
  const lh=(exact:boolean)=>exact?"":"लगभग ", lp=(exact:boolean)=>exact?"":"ਲਗਭਗ ";
  const pick=(H:string[],P:string[])=>(h?H:P)[s]!;
  switch(question.kind) {
    case "SELECTED_DIFFERENCE": {
      const x=Number(e.firstIndex),y=Number(e.secondIndex);
      const [hi,lo]=sel[x]! >=sel[y]!?[x,y]:[y,x];
      return pick(
        [`${r(lo)} की तुलना में ${r(hi)} में कितने अधिक अभ्यर्थी चयनित हुए?`,`${r(hi)} में चयनित अभ्यर्थियों की संख्या, ${r(lo)} से कितनी अधिक है?`,`${r(x)} और ${r(y)} में चयनित अभ्यर्थियों की संख्या में कितना अंतर है?`],
        [`${r(lo)} ਦੇ ਮੁਕਾਬਲੇ ${r(hi)} ਵਿੱਚ ਕਿੰਨੇ ਵੱਧ ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ?`,`${r(hi)} ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ, ${r(lo)} ਨਾਲੋਂ ਕਿੰਨੀ ਵੱਧ ਹੈ?`,`${r(x)} ਅਤੇ ${r(y)} ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੈ?`]);
    }
    case "COMBINED_SELECTED": {
      const a=r(Number(e.firstIndex)),b=r(Number(e.secondIndex));
      return pick(
        [`${a} और ${b} में कुल मिलाकर कितने अभ्यर्थी चयनित हुए?`,`${a} और ${b} में चयनित अभ्यर्थियों की कुल संख्या कितनी है?`,`${a} और ${b} को साथ लेने पर कितने अभ्यर्थी चयनित हुए?`],
        [`${a} ਅਤੇ ${b} ਵਿੱਚ ਕੁੱਲ ਮਿਲਾ ਕੇ ਕਿੰਨੇ ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ?`,`${a} ਅਤੇ ${b} ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`,`${a} ਅਤੇ ${b} ਨੂੰ ਇਕੱਠੇ ਲੈਣ 'ਤੇ ਕਿੰਨੇ ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ?`]);
    }
    case "MISSING_APPLICANTS_FROM_RATE": {
      const i=Number(e.targetIndex), n=r(i), row=stimulus.rows[i]!;
      return pick(
        [`${n} में कितने अभ्यर्थियों ने आवेदन किया?`,`${n} में ${row.selected} अभ्यर्थी चयनित हुए, जो आवेदकों का ${row.selectionPercent}% है। वहाँ कितने अभ्यर्थियों ने आवेदन किया?`,`${n} के आवेदकों की छूटी हुई संख्या कितनी है?`],
        [`${n} ਵਿੱਚ ਕਿੰਨੇ ਉਮੀਦਵਾਰਾਂ ਨੇ ਅਰਜ਼ੀ ਦਿੱਤੀ?`,`${n} ਵਿੱਚ ${row.selected} ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ, ਜੋ ਬਿਨੈਕਾਰਾਂ ਦਾ ${row.selectionPercent}% ਹੈ। ਉੱਥੇ ਕਿੰਨੇ ਉਮੀਦਵਾਰਾਂ ਨੇ ਅਰਜ਼ੀ ਦਿੱਤੀ?`,`${n} ਦੇ ਬਿਨੈਕਾਰਾਂ ਦੀ ਛੁੱਟੀ ਹੋਈ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`]);
    }
    case "REJECTED_COUNT": {
      const n=r(Number(e.targetIndex));
      return pick(
        [`${n} के कितने आवेदक चयनित नहीं हुए?`,`${n} में आवेदन करने वाले कितने अभ्यर्थी चयनित नहीं हुए?`,`${n} के आवेदकों में से कितने चयनित नहीं हुए?`],
        [`${n} ਦੇ ਕਿੰਨੇ ਬਿਨੈਕਾਰ ਚੁਣੇ ਨਹੀਂ ਗਏ?`,`${n} ਵਿੱਚ ਅਰਜ਼ੀ ਦੇਣ ਵਾਲੇ ਕਿੰਨੇ ਉਮੀਦਵਾਰ ਚੁਣੇ ਨਹੀਂ ਗਏ?`,`${n} ਦੇ ਬਿਨੈਕਾਰਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਚੁਣੇ ਨਹੀਂ ਗਏ?`]);
    }
    case "SELECTED_SHARE_OF_TOTAL": {
      const i=Number(e.targetIndex), n=r(i), ex=(sel[i]!*100)%total===0;
      return pick(
        [`${n} में चयनित अभ्यर्थी, सभी चयनित अभ्यर्थियों का ${lh(ex)}कितना प्रतिशत हैं?`,`सभी चयनित अभ्यर्थियों में से ${lh(ex)}कितने प्रतिशत ${n} से थे?`,`कुल चयनित अभ्यर्थियों में ${n} का हिस्सा ${lh(ex)}कितने प्रतिशत है?`],
        [`${n} ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ, ਸਾਰੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦਾ ${lp(ex)}ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹਨ?`,`ਸਾਰੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਵਿੱਚੋਂ ${lp(ex)}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${n} ਤੋਂ ਸਨ?`,`ਕੁੱਲ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਵਿੱਚ ${n} ਦਾ ਹਿੱਸਾ ${lp(ex)}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`]);
    }
    case "COMBINED_REJECTED": {
      const a=r(Number(e.firstIndex)),b=r(Number(e.secondIndex));
      return pick(
        [`${a} और ${b} को मिलाकर कितने आवेदक चयनित नहीं हुए?`,`${a} और ${b} में चयनित न होने वाले अभ्यर्थियों की कुल संख्या कितनी है?`,`${a} और ${b} को साथ लेने पर कितने आवेदक चयनित नहीं हुए?`],
        [`${a} ਅਤੇ ${b} ਨੂੰ ਮਿਲਾ ਕੇ ਕਿੰਨੇ ਬਿਨੈਕਾਰ ਚੁਣੇ ਨਹੀਂ ਗਏ?`,`${a} ਅਤੇ ${b} ਵਿੱਚ ਨਾ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`,`${a} ਅਤੇ ${b} ਨੂੰ ਇਕੱਠੇ ਲੈਣ 'ਤੇ ਕਿੰਨੇ ਬਿਨੈਕਾਰ ਚੁਣੇ ਨਹੀਂ ਗਏ?`]);
    }
    case "APPLICANTS_RATIO": {
      const a=r(Number(e.firstIndex)),b=r(Number(e.secondIndex));
      return pick(
        [`${a} के आवेदकों और ${b} के आवेदकों का अनुपात क्या है?`,`${a} और ${b} के आवेदकों की संख्या, इसी क्रम में, किस अनुपात में है?`,`${a} के आवेदकों की संख्या का ${b} के आवेदकों की संख्या से अनुपात क्या है?`],
        [`${a} ਦੇ ਬਿਨੈਕਾਰਾਂ ਅਤੇ ${b} ਦੇ ਬਿਨੈਕਾਰਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,`${a} ਅਤੇ ${b} ਦੇ ਬਿਨੈਕਾਰਾਂ ਦੀ ਗਿਣਤੀ, ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ, ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ?`,`${a} ਦੇ ਬਿਨੈਕਾਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ${b} ਦੇ ਬਿਨੈਕਾਰਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`]);
    }
    case "AVERAGE_SELECTED_THREE_ROWS": {
      const a=r(Number(e.firstIndex)),b=r(Number(e.secondIndex)),c=r(Number(e.thirdIndex));
      return pick(
        [`${a}, ${b} और ${c} में चयनित अभ्यर्थियों की औसत संख्या कितनी है?`,`${a}, ${b} और ${c} में औसतन कितने अभ्यर्थी चयनित हुए?`,`${a}, ${b} और ${c} को लेने पर चयनित अभ्यर्थियों का औसत कितना है?`],
        [`${a}, ${b} ਅਤੇ ${c} ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਔਸਤ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`,`${a}, ${b} ਅਤੇ ${c} ਵਿੱਚ ਔਸਤਨ ਕਿੰਨੇ ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ?`,`${a}, ${b} ਅਤੇ ${c} ਨੂੰ ਲੈਣ 'ਤੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਔਸਤ ਕਿੰਨੀ ਹੈ?`]);
    }
    case "COMBINED_SELECTED_RATIO": {
      const a=r(Number(e.leftA)),b=r(Number(e.leftB)),c=r(Number(e.rightA)),d=r(Number(e.rightB));
      return pick(
        [`${a} और ${b} में मिलाकर चयनित अभ्यर्थियों का, ${c} और ${d} में मिलाकर चयनित अभ्यर्थियों से अनुपात क्या है?`,`${a} और ${b} के कुल चयनित, ${c} और ${d} के कुल चयनित से किस अनुपात में हैं?`,`${a} और ${b} से मिलाकर चयनित अभ्यर्थी, ${c} और ${d} से मिलाकर चयनित अभ्यर्थियों से किस अनुपात में हैं?`],
        [`${a} ਅਤੇ ${b} ਵਿੱਚ ਮਿਲਾ ਕੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦਾ, ${c} ਅਤੇ ${d} ਵਿੱਚ ਮਿਲਾ ਕੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,`${a} ਅਤੇ ${b} ਦੇ ਕੁੱਲ ਚੁਣੇ ਗਏ, ${c} ਅਤੇ ${d} ਦੇ ਕੁੱਲ ਚੁਣੇ ਗਏ ਨਾਲ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ?`,`${a} ਅਤੇ ${b} ਤੋਂ ਮਿਲਾ ਕੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ, ${c} ਅਤੇ ${d} ਤੋਂ ਮਿਲਾ ਕੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਨਾਲ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ?`]);
    }
    case "RELATIVE_SELECTED_PERCENT_EXCESS": {
      const L=Number(e.largerIndex),S=Number(e.smallerIndex),a=r(L),b=r(S),ex=((sel[L]!-sel[S]!)*100)%sel[S]! ===0;
      return pick(
        [`${a} में चयनित अभ्यर्थियों की संख्या, ${b} में चयनित संख्या से ${lh(ex)}कितने प्रतिशत अधिक है?`,`${a} में चयनित संख्या ${b} की चयनित संख्या से ${lh(ex)}कितने प्रतिशत अधिक है?`,`${b} की तुलना में ${a} में ${lh(ex)}कितने प्रतिशत अधिक अभ्यर्थी चयनित हुए?`],
        [`${a} ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ, ${b} ਵਿੱਚ ਚੁਣੀ ਗਿਣਤੀ ਨਾਲੋਂ ${lp(ex)}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`,`${a} ਵਿੱਚ ਚੁਣੀ ਗਿਣਤੀ ${b} ਦੀ ਚੁਣੀ ਗਿਣਤੀ ਨਾਲੋਂ ${lp(ex)}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`,`${b} ਦੇ ਮੁਕਾਬਲੇ ${a} ਵਿੱਚ ${lp(ex)}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ?`]);
    }
    case "COMBINED_SELECTION_RATE": {
      const x=Number(e.firstIndex),y=Number(e.secondIndex),a=r(x),b=r(y),ex=((sel[x]!+sel[y]!)*100)%(apps[x]!+apps[y]!)===0;
      return pick(
        [`${a} और ${b} को साथ लेने पर चयन दर ${lh(ex)}कितने प्रतिशत है?`,`${a} और ${b} के सभी आवेदकों में से ${lh(ex)}कितने प्रतिशत चयनित हुए?`,`${a} और ${b} का संयुक्त चयन प्रतिशत ${lh(ex)}कितना है?`],
        [`${a} ਅਤੇ ${b} ਨੂੰ ਇਕੱਠੇ ਲੈਣ 'ਤੇ ਚੋਣ ਦਰ ${lp(ex)}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,`${a} ਅਤੇ ${b} ਦੇ ਸਾਰੇ ਬਿਨੈਕਾਰਾਂ ਵਿੱਚੋਂ ${lp(ex)}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਚੁਣੇ ਗਏ?`,`${a} ਅਤੇ ${b} ਦਾ ਸਾਂਝਾ ਚੋਣ ਪ੍ਰਤੀਸ਼ਤ ${lp(ex)}ਕਿੰਨਾ ਹੈ?`]);
    }
    case "REJECTED_TO_SELECTED_RATIO": {
      const a=r(Number(e.firstIndex)),b=r(Number(e.secondIndex));
      return pick(
        [`${a} और ${b} को मिलाकर, चयनित न होने वाले और चयनित अभ्यर्थियों का अनुपात क्या है?`,`${a} और ${b} को एक साथ लेने पर, चयनित न होने वाले और चयनित अभ्यर्थी किस अनुपात में हैं?`,`${a} और ${b} में कुल मिलाकर अचयनित और चयनित अभ्यर्थियों का अनुपात क्या है?`],
        [`${a} ਅਤੇ ${b} ਨੂੰ ਮਿਲਾ ਕੇ, ਨਾ ਚੁਣੇ ਗਏ ਅਤੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,`${a} ਅਤੇ ${b} ਨੂੰ ਇਕੱਠੇ ਲੈਣ 'ਤੇ, ਨਾ ਚੁਣੇ ਗਏ ਅਤੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ?`,`${a} ਅਤੇ ${b} ਵਿੱਚ ਕੁੱਲ ਮਿਲਾ ਕੇ ਨਾ ਚੁਣੇ ਗਏ ਅਤੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`]);
    }
  }
}

function explanation(question:Di002V2Question, stimulus:Di002V2Stimulus, locale:Di002LocalizationLocale) {
  const h=isHindi(locale), apps=actualApplicants(stimulus), sel=stimulus.rows.map(r=>r.selected), rej=apps.map((v,i)=>v-sel[i]!);
  const r=(i:number)=>rowName(stimulus,locale,i), e=question.evidence;
  const pct=(n:number,d:number)=>Math.round(n*100/d);
  const rel=(n:number,d:number)=>(n*100)%d===0?"=":"≈";
  const t=(hi:string,pa:string)=>h?hi:pa;
  switch(question.kind) {
    case "SELECTED_DIFFERENCE": {
      const x=Number(e.firstIndex),y=Number(e.secondIndex),[a,b]=sel[x]! >=sel[y]!?[x,y]:[y,x],d=sel[a]!-sel[b]!;
      return {keyIdea:t("दोनों संख्याएँ चयनित कॉलम में हैं; बड़ी संख्या में से छोटी घटाइए।","ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਚੁਣੇ ਗਏ ਕਾਲਮ ਵਿੱਚ ਹਨ; ਵੱਡੀ ਗਿਣਤੀ ਵਿੱਚੋਂ ਛੋਟੀ ਘਟਾਓ।"),steps:[t(`चयनित: ${r(a)} ${sel[a]}, ${r(b)} ${sel[b]}।`,`ਚੁਣੇ ਗਏ: ${r(a)} ${sel[a]}, ${r(b)} ${sel[b]}।`),t(`अंतर = ${sel[a]} − ${sel[b]} = ${d}।`,`ਅੰਤਰ = ${sel[a]} − ${sel[b]} = ${d}।`)]};
    }
    case "COMBINED_SELECTED": {
      const a=Number(e.firstIndex),b=Number(e.secondIndex),n=sel[a]!+sel[b]!;
      return {keyIdea:t("दोनों संख्याएँ चयनित कॉलम में हैं; इन्हें जोड़िए।","ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਚੁਣੇ ਗਏ ਕਾਲਮ ਵਿੱਚ ਹਨ; ਇਨ੍ਹਾਂ ਨੂੰ ਜੋੜੋ।"),steps:[t(`चयनित: ${r(a)} ${sel[a]}, ${r(b)} ${sel[b]}।`,`ਚੁਣੇ ਗਏ: ${r(a)} ${sel[a]}, ${r(b)} ${sel[b]}।`),t(`कुल = ${sel[a]} + ${sel[b]} = ${n}।`,`ਕੁੱਲ = ${sel[a]} + ${sel[b]} = ${n}।`)]};
    }
    case "MISSING_APPLICANTS_FROM_RATE": {
      const i=Number(e.targetIndex), row=stimulus.rows[i]!;
      return {keyIdea:t("चयन प्रतिशत बताता है कि आवेदकों का कितना भाग चयनित हुआ, इसलिए चयनित संख्या से उल्टा चलकर आवेदक निकालिए।","ਚੋਣ ਪ੍ਰਤੀਸ਼ਤ ਦੱਸਦਾ ਹੈ ਕਿ ਬਿਨੈਕਾਰਾਂ ਦਾ ਕਿੰਨਾ ਹਿੱਸਾ ਚੁਣਿਆ ਗਿਆ, ਇਸ ਲਈ ਚੁਣੀ ਗਿਣਤੀ ਤੋਂ ਪਿੱਛੇ ਵੱਲ ਚੱਲ ਕੇ ਬਿਨੈਕਾਰ ਕੱਢੋ।"),steps:[t(`आवेदकों का ${row.selectionPercent}% = ${row.selected}।`,`ਬਿਨੈਕਾਰਾਂ ਦਾ ${row.selectionPercent}% = ${row.selected}।`),t(`आवेदक = ${row.selected} × 100 ÷ ${row.selectionPercent} = ${apps[i]}।`,`ਬਿਨੈਕਾਰ = ${row.selected} × 100 ÷ ${row.selectionPercent} = ${apps[i]}।`)],workingTable:{headers:t("चयनित|चयन %|आवेदक","ਚੁਣੇ ਗਏ|ਚੋਣ %|ਬਿਨੈਕਾਰ").split("|"),rows:[[String(row.selected),`${row.selectionPercent}%`,String(apps[i])]]}};
    }
    case "REJECTED_COUNT": {
      const i=Number(e.targetIndex);
      return {keyIdea:t("जिन्होंने आवेदन किया पर चयनित नहीं हुए: आवेदक − चयनित।","ਜਿਨ੍ਹਾਂ ਨੇ ਅਰਜ਼ੀ ਦਿੱਤੀ ਪਰ ਚੁਣੇ ਨਹੀਂ ਗਏ: ਬਿਨੈਕਾਰ − ਚੁਣੇ ਗਏ।"),steps:[t(`${r(i)}: आवेदक ${apps[i]}, चयनित ${sel[i]}।`,`${r(i)}: ਬਿਨੈਕਾਰ ${apps[i]}, ਚੁਣੇ ਗਏ ${sel[i]}।`),t(`चयनित नहीं = ${apps[i]} − ${sel[i]} = ${rej[i]}।`,`ਨਾ ਚੁਣੇ ਗਏ = ${apps[i]} − ${sel[i]} = ${rej[i]}।`)]};
    }
    case "SELECTED_SHARE_OF_TOTAL": {
      const i=Number(e.targetIndex),total=sel.reduce((a,b)=>a+b,0),p=pct(sel[i]!,total);
      return {keyIdea:t("यहाँ पूरा भाग तालिका के सभी चयनित अभ्यर्थी हैं, आवेदक नहीं। पहले चयनित कॉलम जोड़िए।","ਇੱਥੇ ਪੂਰਾ ਹਿੱਸਾ ਸਾਰਣੀ ਦੇ ਸਾਰੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ ਹਨ, ਬਿਨੈਕਾਰ ਨਹੀਂ। ਪਹਿਲਾਂ ਚੁਣੇ ਗਏ ਕਾਲਮ ਨੂੰ ਜੋੜੋ।"),steps:[t(`सभी चयनित = ${sel.join(" + ")} = ${total}।`,`ਸਾਰੇ ਚੁਣੇ ਗਏ = ${sel.join(" + ")} = ${total}।`),t(`हिस्सा = ${sel[i]} ÷ ${total} × 100 ${rel(sel[i]!,total)} ${p}%।`,`ਹਿੱਸਾ = ${sel[i]} ÷ ${total} × 100 ${rel(sel[i]!,total)} ${p}%।`)]};
    }
    case "COMBINED_REJECTED": {
      const a=Number(e.firstIndex),b=Number(e.secondIndex),n=rej[a]!+rej[b]!;
      return {keyIdea:t("हर जगह चयनित न होने वाले (आवेदक − चयनित) निकालिए, फिर दोनों को जोड़िए।","ਹਰ ਥਾਂ ਨਾ ਚੁਣੇ ਗਏ (ਬਿਨੈਕਾਰ − ਚੁਣੇ ਗਏ) ਕੱਢੋ, ਫਿਰ ਦੋਵੇਂ ਜੋੜੋ।"),steps:[`${r(a)}: ${apps[a]} − ${sel[a]} = ${rej[a]}।`,`${r(b)}: ${apps[b]} − ${sel[b]} = ${rej[b]}।`,t(`कुल चयनित नहीं = ${rej[a]} + ${rej[b]} = ${n}।`,`ਕੁੱਲ ਨਾ ਚੁਣੇ ਗਏ = ${rej[a]} + ${rej[b]} = ${n}।`)]};
    }
    case "APPLICANTS_RATIO": {
      const a=Number(e.firstIndex),b=Number(e.secondIndex);
      return {keyIdea:t("दोनों आवेदक संख्याएँ पूछे गए क्रम में लीजिए और साझा गुणनखंड काटिए।","ਦੋਵੇਂ ਬਿਨੈਕਾਰ ਗਿਣਤੀਆਂ ਪੁੱਛੇ ਗਏ ਕ੍ਰਮ ਵਿੱਚ ਲਓ ਅਤੇ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਕੱਟੋ।"),steps:[t(`आवेदक: ${r(a)} ${apps[a]}, ${r(b)} ${apps[b]}।`,`ਬਿਨੈਕਾਰ: ${r(a)} ${apps[a]}, ${r(b)} ${apps[b]}।`),`${apps[a]} : ${apps[b]} = ${question.answer}।`]};
    }
    case "AVERAGE_SELECTED_THREE_ROWS": {
      const a=Number(e.firstIndex),b=Number(e.secondIndex),c=Number(e.thirdIndex),n=sel[a]!+sel[b]!+sel[c]!;
      return {keyIdea:t("औसत = तीनों का योग ÷ 3।","ਔਸਤ = ਤਿੰਨਾਂ ਦਾ ਜੋੜ ÷ 3।"),steps:[t(`कुल चयनित = ${sel[a]} + ${sel[b]} + ${sel[c]} = ${n}।`,`ਕੁੱਲ ਚੁਣੇ ਗਏ = ${sel[a]} + ${sel[b]} + ${sel[c]} = ${n}।`),t(`औसत = ${n} ÷ 3 = ${question.answer}।`,`ਔਸਤ = ${n} ÷ 3 = ${question.answer}।`)]};
    }
    case "COMBINED_SELECTED_RATIO": {
      const a=Number(e.leftA),b=Number(e.leftB),c=Number(e.rightA),d=Number(e.rightB),x=sel[a]!+sel[b]!,y=sel[c]!+sel[d]!;
      return {keyIdea:t("पहले हर जोड़ी का योग निकालिए, फिर दोनों योगों की तुलना कीजिए।","ਪਹਿਲਾਂ ਹਰ ਜੋੜੀ ਦਾ ਜੋੜ ਕੱਢੋ, ਫਿਰ ਦੋਵੇਂ ਜੋੜਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।"),steps:[`${r(a)} + ${r(b)} = ${sel[a]} + ${sel[b]} = ${x}।`,`${r(c)} + ${r(d)} = ${sel[c]} + ${sel[d]} = ${y}।`,`${x} : ${y} = ${question.answer}।`],workingTable:{headers:t("जोड़ी|चयनित","ਜੋੜੀ|ਚੁਣੇ ਗਏ").split("|"),rows:[[`${cellName(stimulus,locale,a)} + ${cellName(stimulus,locale,b)}`,String(x)],[`${cellName(stimulus,locale,c)} + ${cellName(stimulus,locale,d)}`,String(y)]]}};
    }
    case "RELATIVE_SELECTED_PERCENT_EXCESS": {
      const a=Number(e.largerIndex),b=Number(e.smallerIndex),d=sel[a]!-sel[b]!,p=pct(d,sel[b]!);
      return {keyIdea:t("'से कितने प्रतिशत अधिक' में तुलना उसी संख्या से होती है जिससे तुलना की जा रही है, इसलिए छोटी संख्या आधार है।","'ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ' ਵਿੱਚ ਤੁਲਨਾ ਉਸੇ ਗਿਣਤੀ ਨਾਲ ਹੁੰਦੀ ਹੈ ਜਿਸ ਨਾਲ ਤੁਲਨਾ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ, ਇਸ ਲਈ ਛੋਟੀ ਗਿਣਤੀ ਆਧਾਰ ਹੈ।"),steps:[t(`अधिकता = ${sel[a]} − ${sel[b]} = ${d}।`,`ਵਾਧਾ = ${sel[a]} − ${sel[b]} = ${d}।`),t(`आधार = ${r(b)} के ${sel[b]}।`,`ਆਧਾਰ = ${r(b)} ਦੇ ${sel[b]}।`),t(`प्रतिशत अधिक = ${d} ÷ ${sel[b]} × 100 ${rel(d,sel[b]!)} ${p}%।`,`ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ = ${d} ÷ ${sel[b]} × 100 ${rel(d,sel[b]!)} ${p}%।`)]};
    }
    case "COMBINED_SELECTION_RATE": {
      const a=Number(e.firstIndex),b=Number(e.secondIndex),ss=sel[a]!+sel[b]!,aa=apps[a]!+apps[b]!,p=pct(ss,aa);
      return {keyIdea:t("चयनित संख्याएँ और आवेदक संख्याएँ अलग-अलग जोड़कर भाग दीजिए। दोनों दरों का औसत लेना गलत है, क्योंकि आवेदकों की संख्या अलग है।","ਚੁਣੀਆਂ ਗਿਣਤੀਆਂ ਅਤੇ ਬਿਨੈਕਾਰ ਗਿਣਤੀਆਂ ਵੱਖ-ਵੱਖ ਜੋੜ ਕੇ ਭਾਗ ਦਿਓ। ਦੋਵੇਂ ਦਰਾਂ ਦੀ ਔਸਤ ਲੈਣਾ ਗ਼ਲਤ ਹੈ, ਕਿਉਂਕਿ ਬਿਨੈਕਾਰਾਂ ਦੀ ਗਿਣਤੀ ਵੱਖਰੀ ਹੈ।"),steps:[t(`चयनित = ${sel[a]} + ${sel[b]} = ${ss}।`,`ਚੁਣੇ ਗਏ = ${sel[a]} + ${sel[b]} = ${ss}।`),t(`आवेदक = ${apps[a]} + ${apps[b]} = ${aa}।`,`ਬਿਨੈਕਾਰ = ${apps[a]} + ${apps[b]} = ${aa}।`),t(`चयन दर = ${ss} ÷ ${aa} × 100 ${rel(ss,aa)} ${p}%।`,`ਚੋਣ ਦਰ = ${ss} ÷ ${aa} × 100 ${rel(ss,aa)} ${p}%।`)],workingTable:{headers:t("साथ में|आवेदक|चयनित","ਇਕੱਠੇ|ਬਿਨੈਕਾਰ|ਚੁਣੇ ਗਏ").split("|"),rows:[[`${cellName(stimulus,locale,a)} + ${cellName(stimulus,locale,b)}`,String(aa),String(ss)]]}};
    }
    case "REJECTED_TO_SELECTED_RATIO": {
      const a=Number(e.firstIndex),b=Number(e.secondIndex),rr=rej[a]!+rej[b]!,ss=sel[a]!+sel[b]!;
      return {keyIdea:t("हर जगह चयनित नहीं = आवेदक − चयनित। तुलना से पहले दोनों ओर दोनों जगहों को जोड़िए।","ਹਰ ਥਾਂ ਨਾ ਚੁਣੇ ਗਏ = ਬਿਨੈਕਾਰ − ਚੁਣੇ ਗਏ। ਤੁਲਨਾ ਤੋਂ ਪਹਿਲਾਂ ਦੋਵੇਂ ਪਾਸੇ ਦੋਵੇਂ ਥਾਵਾਂ ਨੂੰ ਜੋੜੋ।"),steps:[t(`चयनित नहीं: ${r(a)} ${apps[a]} − ${sel[a]} = ${rej[a]}; ${r(b)} ${apps[b]} − ${sel[b]} = ${rej[b]}।`,`ਨਾ ਚੁਣੇ ਗਏ: ${r(a)} ${apps[a]} − ${sel[a]} = ${rej[a]}; ${r(b)} ${apps[b]} − ${sel[b]} = ${rej[b]}।`),t(`कुल चयनित नहीं = ${rej[a]} + ${rej[b]} = ${rr}; कुल चयनित = ${sel[a]} + ${sel[b]} = ${ss}।`,`ਕੁੱਲ ਨਾ ਚੁਣੇ ਗਏ = ${rej[a]} + ${rej[b]} = ${rr}; ਕੁੱਲ ਚੁਣੇ ਗਏ = ${sel[a]} + ${sel[b]} = ${ss}।`),`${rr} : ${ss} = ${question.answer}।`],workingTable:{headers:[context(stimulus,locale).rowHeader,...t("आवेदक|चयनित|चयनित नहीं","ਬਿਨੈਕਾਰ|ਚੁਣੇ ਗਏ|ਨਾ ਚੁਣੇ ਗਏ").split("|")],rows:[[cellName(stimulus,locale,a),String(apps[a]),String(sel[a]),String(rej[a])],[cellName(stimulus,locale,b),String(apps[b]),String(sel[b]),String(rej[b])]]}};
    }
  }
}

export function localizeDi002Question(source:ReturnType<typeof generateDi002PermanentQuestion>,locale:Di002LocalizationLocale) {
  return {
    packageId:"DI-002" as const,
    requestedSeed:source.requestedSeed,
    sourceSeed:source.sourceSeed,
    examProfile:source.examProfile,
    language:locale==="hi-IN" ? "hi" as const : "pa" as const,
    locale,
    localizationReviewId:DI002_LOCALIZATION_REVIEW_ID,
    localizationReleaseId:DI002_LOCALIZATION_RELEASE_ID,
    localizationStatus:"HI_PA_FROZEN" as const,
    sourceEnglishStatus:"ENGLISH_REVIEW_APPROVED" as const,
    stimulus:localizeDi002Stimulus(source.stimulus,locale),
    question:{
      ...source.question,
      stem:stem(source.question,source.stimulus,locale),
      explanation:explanation(source.question,source.stimulus,locale),
    },
    validation:source.validation,
    traceability:{
      ...source.traceability,
      reviewStatus:"MULTILINGUAL_FROZEN" as const,
      localizationStatus:"HI_PA_FROZEN" as const,
      questionStudioDiscoverable:true as const,
      questionBankStatus:"NOT_STORED" as const,
      questionBankWritable:false as const,
      testEligibility:"INELIGIBLE" as const,
      testEligible:false as const,
      mockTestEligible:false as const,
      publiclyPublishable:false as const,
      automaticStudentPublication:false as const,
      productionReleaseAuthorized:false as const,
    },
  };
}

export function generateDi002LocalizedReviewQuestion(input:{
  seed:string;
  examProfile:Di002V2ExamProfile;
  taskKind:Di002V2TaskKind;
  locale:Di002LocalizationLocale;
}) {
  return localizeDi002Question(generateDi002PermanentQuestion({seed:input.seed,examProfile:input.examProfile,taskKind:input.taskKind}),input.locale);
}
