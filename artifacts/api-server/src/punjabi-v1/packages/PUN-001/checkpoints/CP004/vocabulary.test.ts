import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import {test} from "node:test";
import {CP004_GENDER_PAIRS as gender,CP004_NUMBER_PAIRS as number,CP004_FAMILIES,getCP004BreadthReport} from "./index";
import {GENDER_WORDS,PEOPLE,ENDINGS} from "../CP018/CP018-authorities";
import {extraGender,extraNumber} from "./vocabulary";

const join=(a:string,b:string)=>[a,b].join(" — ").normalize();
const genderKeys=new Set(gender.map(g=>join(g.masculine,g.feminine)));
const numberKeys=new Set(number.map(n=>join(n.singular,n.plural)));

test("CP004 vocabulary keys and CP018 overlap",()=>{
  const external=new Set([...GENDER_WORDS,...PEOPLE].map(g=>join(g.m,g.f)));
  for(const e of ENDINGS) for(const [a,b] of e.pairs) external.add(join(a,b));
  const overlap=[...genderKeys].filter(k=>external.has(k));
  console.log("existing overlap",overlap.length,overlap);
  for(const g of extraGender) assert(!external.has(join(g.masculine,g.feminine)));
  for(const n of extraNumber) assert(!PEOPLE.some(g=>join(g.f,g.fPlural)===join(n.singular,n.plural)));
  for(const list of [gender.map(g=>g.masculine),gender.map(g=>g.feminine),number.map(n=>n.singular),number.map(n=>n.plural)])
    assert.equal(new Set(list.map(x=>x.normalize())).size,list.length);
});

test("CP004 direct and paired answers across F01–F06",()=>{
  const limits=getCP004BreadthReport().capacities;
  for(const f of CP004_FAMILIES.slice(0,6)){
    const id=f.familyId as keyof typeof limits;
    for(let seed=1;seed<=limits[id];seed++){
      const q=f.generate(seed,f.targetDifficulties[0]!);
      const answer=q.options[q.correctIndex]!;
      const target=q.stem.match(/‘([^’]+)’/u)?.[1];
      const matches=q.options.filter(o=>{
        switch(id){
          case "F01":return genderKeys.has(join(target!,o))||genderKeys.has(join(o,target!));
          case "F02":return genderKeys.has(o);
          case "F03":return !genderKeys.has(o);
          case "F04":return numberKeys.has(join(target!,o));
          case "F05":return numberKeys.has(join(o,target!));
          case "F06":return numberKeys.has(o);
          default:throw Error(id);
        }
      });
      assert.deepEqual(matches,[answer],q.stem);
    }
  }
});

test("all added number pairs have reference evidence for both forms",()=>{
  const rows=(file:string)=>readFileSync(new URL(file,import.meta.url),"utf8")
    .trimEnd().split("\n").slice(1).map(line=>line.split("\t"));
  const evidence=new Map(rows("vocabulary.tsv").map(r=>[r[0],r] as const));
  const missing:string[]=[];
  for(const {singular,plural} of extraNumber){
    const row=evidence.get(singular);
    assert(row && row[1]===plural && row[3] && row[3]!=="-",singular);
    if(row[4]==="-") missing.push(plural);
  }
  const sources=rows("plural-sources.tsv");
  assert.equal(sources.length,71);
  assert.deepEqual(sources.map(r=>r[0]).sort(),missing.sort());
  for(const [,url] of sources) assert.equal(new URL(url!).protocol,"https:");
});
