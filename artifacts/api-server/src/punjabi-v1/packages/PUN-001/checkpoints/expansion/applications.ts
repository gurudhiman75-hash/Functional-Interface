import {formations,references} from "./formation";
// The slots below are fixed source IDs, independent of source array order.
// Each scenario occurs once in this reverse-application exercise.
import {CP010_AUTHORITIES} from "../CP010/CP010-authorities";
import {examples} from "../CP010/examples";
import {CP011_AUTHORITIES} from "../CP011/CP011-authorities";
import {situations} from "../CP011/situations";
import {CP012_AUTHORITIES} from "../CP012/CP012-authorities";
import {usage} from "../CP009/usage";
import type {PracticeRow} from "./practice";

type Source={id:string,term:string,meaning:string,situation:string,nearIds?:readonly string[]};
const pool:Source[]=[
 ...CP010_AUTHORITIES.map(a=>({id:a.id,term:a.wordPa,meaning:a.phrasePa,situation:examples[a.id]!})),
 ...CP011_AUTHORITIES.map(a=>({...a,term:a.idiomPa,meaning:a.meaningPa,situation:situations[a.id]!})),
 ...CP012_AUTHORITIES.map(a=>({...a,term:a.proverbPa,meaning:a.meaningPa,situation:a.situationPa})),
];
const sources=new Map(pool.map(a=>[a.id,a]));
export const links=new Map(references);
export const applications=new Map(formations);
function casesFor(key:string,kind:string,groups:string){
 const used=new Set<string>();
 const rows=groups.trim().split("\n").map((line,i):PracticeRow=>{
  const ids=line.split(" "),group=ids.map(id=>sources.get(id)!);
  const a=group[0]!;
  for(const x of group){
   if(used.has(x.id)||a.nearIds?.includes(x.id)||x.nearIds?.includes(a.id)||x.situation.includes(a.term))throw Error(line);
   used.add(x.id);
  }
  const id=key+"-USE-"+(i+1);
  links.set(id,ids);
  const opts=group.map(x=>x.situation.normalize()) as [string,string,string,string];
  return [id,`‘${a.term}’ ${kind} ਕਿਸ ਉਦਾਹਰਨ ਵਿੱਚ ਸਪਸ਼ਟ ਹੁੰਦਾ ਹੈ?`.normalize(),...opts,
    `‘${a.term}’ ਦਾ ਭਾਵ ਹੈ ‘${a.meaning}’।\n${a.situation}`.normalize()];
 });
 applications.set(key,rows);
}
casesFor("CP010-F09","ਸ਼ਬਦ ਦਾ ਅਰਥ",`
OW-R056 OW-R089 OW-R152 OW-R014
OW-R003 OW-R063 OW-R081 OW-R039
OW-R158 OW-R021 OW-R034 OW-R024
OW-R010 OW-R012 OW-R175 OW-R057
OW-R041 OW-R137 OW-R043 OW-R085
OW-R064 OW-R088 OW-R036 OW-R078
OW-R005 OW-R045 OW-R028 OW-R102
OW-R015 OW-R073 OW-R099 OW-R163
OW-R038 OW-R087 OW-R042 OW-R033
OW-R098 OW-R027 OW-R016 OW-R002
OW-R172 OW-R094 OW-R069 OW-R035
OW-R030 OW-R080 OW-R050 OW-R108
OW-R090 OW-R083 OW-R004 OW-R136
OW-R142 OW-R093 OW-R109 OW-R019
OW-R095 OW-R006 OW-R017 OW-R001
OW-R075 OW-R110 OW-R025 OW-R032
OW-R104 OW-R044 OW-R008 OW-R084
OW-R070 OW-R165 OW-R166 OW-R101
OW-R092 OW-R116 OW-R051 OW-R171
OW-R061 OW-R105 OW-R147 OW-R058
OW-R055 OW-R143 OW-R159 OW-R156
OW-R115 OW-R052 OW-R107 OW-R022
OW-R046 OW-R091 OW-R146 OW-R031
OW-R106 OW-R114 OW-R150 OW-R079
OW-R173 OW-R072 OW-R096 OW-R139
OW-R029 OW-R067 OW-R103 OW-R168
OW-R040 OW-R157 OW-R113 OW-R174
OW-R141 OW-R007 OW-R053 OW-R169
OW-R097 OW-R013 OW-R020 OW-R066
OW-R068 OW-R155 OW-R037 OW-R100
OW-R177 OW-R119 OW-R082 OW-R023
OW-R164 OW-R071 OW-R018 OW-R026
OW-R077 OW-R176 OW-R151 OW-R009
OW-R153 OW-R054 OW-R060 OW-R086
OW-R111 OW-R154 OW-R148 OW-R112
OW-R140 OW-R059 OW-R049 OW-R149
OW-R065 OW-R076 OW-R062 OW-R011
`);
casesFor("CP011-F09","ਮੁਹਾਵਰੇ ਦਾ ਭਾਵ",`
IDM-R158 IDM-R196 IDM-R038 IDM-R072
IDM-R100 IDM-R154 IDM-R003 IDM-R179
IDM-R133 IDM-R212 IDM-R049 IDM-R195
IDM-R001 IDM-R191 IDM-R184 IDM-R025
IDM-R037 IDM-R177 IDM-R138 IDM-R053
IDM-R065 IDM-R127 IDM-R203 IDM-R161
IDM-R206 IDM-R074 IDM-R024 IDM-R198
IDM-R210 IDM-R156 IDM-R035 IDM-R039
IDM-R132 IDM-R112 IDM-R047 IDM-R110
IDM-R085 IDM-R129 IDM-R089 IDM-R099
IDM-R084 IDM-R066 IDM-R214 IDM-R115
IDM-R063 IDM-R020 IDM-R109 IDM-R123
IDM-R176 IDM-R018 IDM-R012 IDM-R017
IDM-R151 IDM-R071 IDM-R192 IDM-R067
IDM-R081 IDM-R090 IDM-R007 IDM-R122
IDM-R126 IDM-R213 IDM-R164 IDM-R121
IDM-R082 IDM-R193 IDM-R015 IDM-R014
IDM-R201 IDM-R006 IDM-R202 IDM-R139
IDM-R155 IDM-R200 IDM-R046 IDM-R080
IDM-R091 IDM-R031 IDM-R068 IDM-R106
IDM-R180 IDM-R111 IDM-R188 IDM-R011
IDM-R058 IDM-R178 IDM-R098 IDM-R170
IDM-R088 IDM-R078 IDM-R076 IDM-R050
IDM-R016 IDM-R145 IDM-R117 IDM-R125
IDM-R045 IDM-R044 IDM-R194 IDM-R172
IDM-R165 IDM-R059 IDM-R187 IDM-R075
IDM-R130 IDM-R005 IDM-R185 IDM-R052
IDM-R028 IDM-R043 IDM-R183 IDM-R004
IDM-R148 IDM-R162 IDM-R116 IDM-R036
IDM-R103 IDM-R197 IDM-R189 IDM-R056
IDM-R086 IDM-R175 IDM-R077 IDM-R094
IDM-R033 IDM-R163 IDM-R061 IDM-R062
IDM-R174 IDM-R023 IDM-R199 IDM-R019
IDM-R026 IDM-R073 IDM-R207 IDM-R108
IDM-R190 IDM-R022 IDM-R153 IDM-R107
IDM-R182 IDM-R029 IDM-R054 IDM-R131
IDM-R209 IDM-R137 IDM-R079 IDM-R114
IDM-R204 IDM-R144 IDM-R021 IDM-R057
IDM-R141 IDM-R042 IDM-R069 IDM-R093
IDM-R159 IDM-R113 IDM-R102 IDM-R010
`);
casesFor("CP012-F09","ਅਖਾਣ ਦਾ ਭਾਵ",`
PRV-A097 PRV-A137 PRV-A083 PRV-A171
PRV-A085 PRV-A063 PRV-A027 PRV-A114
PRV-A086 PRV-A132 PRV-A014 PRV-A088
PRV-A025 PRV-A103 PRV-A024 PRV-A072
PRV-A034 PRV-A120 PRV-A141 PRV-A053
PRV-A179 PRV-A158 PRV-A172 PRV-A105
PRV-A058 PRV-A060 PRV-A160 PRV-A087
PRV-A059 PRV-A017 PRV-A003 PRV-A036
PRV-A147 PRV-A013 PRV-A052 PRV-A176
PRV-A019 PRV-A138 PRV-A107 PRV-A106
PRV-A163 PRV-A150 PRV-A064 PRV-A068
PRV-A136 PRV-A115 PRV-A144 PRV-A021
PRV-A079 PRV-A122 PRV-A037 PRV-A098
PRV-A165 PRV-A077 PRV-A159 PRV-A091
PRV-A056 PRV-A166 PRV-A032 PRV-A113
PRV-A164 PRV-A134 PRV-A028 PRV-A101
PRV-A151 PRV-A149 PRV-A112 PRV-A092
PRV-A065 PRV-A153 PRV-A040 PRV-A033
PRV-A127 PRV-A180 PRV-A162 PRV-A010
PRV-A048 PRV-A074 PRV-A015 PRV-A031
PRV-A061 PRV-A175 PRV-A135 PRV-A118
PRV-A177 PRV-A001 PRV-A148 PRV-A004
PRV-A095 PRV-A139 PRV-A057 PRV-A075
PRV-A042 PRV-A143 PRV-A102 PRV-A152
PRV-A055 PRV-A131 PRV-A007 PRV-A170
PRV-A155 PRV-A174 PRV-A045 PRV-A173
PRV-A029 PRV-A089 PRV-A026 PRV-A020
PRV-A011 PRV-A123 PRV-A094 PRV-A069
PRV-A067 PRV-A078 PRV-A050 PRV-A108
PRV-A099 PRV-A006 PRV-A012 PRV-A168
PRV-A157 PRV-A178 PRV-A016 PRV-A018
PRV-A130 PRV-A142 PRV-A022 PRV-A154
PRV-A005 PRV-A009 PRV-A090 PRV-A111
PRV-A146 PRV-A030 PRV-A116 PRV-A073
PRV-A109 PRV-A096 PRV-A145 PRV-A002
PRV-A051 PRV-A156 PRV-A049 PRV-A081
PRV-A043 PRV-A071 PRV-A084 PRV-A054
PRV-A140 PRV-A047 PRV-A133 PRV-A161
PRV-A038 PRV-A117 PRV-A169 PRV-A167
`);
// Identify two relations rather than supplying a single replacement word.
const synonyms=usage.filter(x=>x[0].startsWith("S"));
const antonyms=usage.filter(x=>x[0].startsWith("A"));
const pairs:PracticeRow[]=[];
const labels=["ਸਮਾਨਾਰਥਕ","ਵਿਰੋਧੀ"];
for(let i=0;i<7;i++){
 const j=i*4;
 for(const [a,b] of [[synonyms[j],synonyms[j+1]],[antonyms[j],synonyms[j+2]],[synonyms[j+3],antonyms[j+1]],[antonyms[j+2],antonyms[j+3]]] as const){
  if(!a||!b)throw Error("Missing CP009 relation");
  const id="CP009-REL-"+(pairs.length+1);
  links.set(id,[a[0],b[0]]);
  const order=[a,b].map(x=>labels[Number(x[0].startsWith("A"))]).join(" / ");
  const other=labels.flatMap(x=>labels.map(y=>x+" / "+y)).filter(x=>x!==order);
  const prompt=[a,b].map((x,k)=>`${k+1}. ${x[2]} — ${x[3]}`).join("\n");
  pairs.push([id,prompt+"\nਦੋਵਾਂ ਜੋੜਿਆਂ ਵਿੱਚ ਸ਼ਬਦਾਂ ਦਾ ਆਪਸੀ ਸੰਬੰਧ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।",order,other[0]!,other[1]!,other[2]!,
   [a,b].map(x=>`‘${x[2]}’ ਤੇ ‘${x[3]}’ ${labels[Number(x[0].startsWith("A"))]} ਸ਼ਬਦ ਹਨ। ${x[5].replace("*",x[2])} ${x[6]}`).join("\n").normalize()]);
 }
}
applications.set("CP009-F09",pairs);

// Family relationships are inferred from the speaker's viewpoint.
for(const [n,prompt,options] of [
 ["135","ਮੇਰੀ ਮਾਂ ਆਪਣੇ ਭਰਾ ਨੂੰ ਮਿਲਣ ਗਈ ਹੈ। ਮੈਂ ਮਾਂ ਦੇ ਭਰਾ ਨੂੰ ਕੀ ਆਖਾਂਗਾ?",["ਮਾਮਾ","ਚਾਚਾ","ਤਾਇਆ","ਨਾਨਾ"]],
 ["127","ਜਸਬੀਰ ਦੀ ਧੀ ਦਾ ਪੁੱਤਰ ਛੁੱਟੀਆਂ ਕੱਟਣ ਆਇਆ ਹੈ। ਉਹ ਜਸਬੀਰ ਦਾ ਕੀ ਲੱਗਦਾ ਹੈ?",["ਦੋਹਤਾ","ਪੋਤਾ","ਭਤੀਜਾ","ਭਾਣਜਾ"]],
 ["133","ਮੈਂ ਆਪਣੇ ਪਿਤਾ ਜੀ ਦੀ ਭੈਣ ਦੇ ਘਰ ਗਿਆ। ਮੈਂ ਕਿਸ ਦੇ ਘਰ ਗਿਆ ਸੀ?",["ਭੂਆ","ਮਾਸੀ","ਮਾਮੀ","ਚਾਚੀ"]],
] as const){
 const ref="OW-R"+n,entry=sources.get(ref)!,id="CP010-KIN-"+n;
 if(entry.term!==options[0])throw Error(id);
 links.set(id,[ref]);
 applications.get("CP010-F09")!.push([id,prompt,...options,`‘${entry.meaning}’ ਲਈ ਰਿਸ਼ਤੇ ਦਾ ਸ਼ਬਦ ‘${entry.term}’ ਹੈ।`]);
}

// Context restores the original headword from its recorded relation.
for(const [ref,frame,why] of [
 ["S01","ਇਹ ਮਾਮਲਾ ਸੁਲਝਾਉਣ ਲਈ ਕੋਈ ___ ਤਰੀਕਾ ਲੱਭੋ।","ਮਸਲੇ ਲਈ ਸਹੀ ਤਰੀਕੇ ਦੀ ਲੋੜ ਹੈ।"],
 ["S02","ਔਖੇ ਵੇਲੇ ਕੀਤਾ ਤੁਹਾਡਾ ___ ਮੈਂ ਕਦੇ ਨਹੀਂ ਭੁੱਲਾਂਗਾ।","ਬੋਲਣ ਵਾਲਾ ਮਿਲੀ ਮਦਦ ਲਈ ਧੰਨਵਾਦੀ ਹੈ।"],
 ["S03","ਇਨਾਮ ਮਿਲਣ ਦੀ ਖ਼ਬਰ ਸੁਣ ਕੇ ਮਨ ਵਿੱਚ ਨਵੀਂ ___ ਜਾਗ ਪਈ।","ਖ਼ਬਰ ਸੁਣ ਕੇ ਮਨ ਵਿੱਚ ਅੱਗੇ ਵਧਣ ਦਾ ਚਾਅ ਪੈਦਾ ਹੋਇਆ।"],
 ["S04","ਤੁਸੀਂ ਨਕਸ਼ਾ ___ ਫੜਿਆ ਹੋਇਆ ਹੈ।","ਨਕਸ਼ੇ ਦਾ ਉੱਪਰਲਾ ਹਿੱਸਾ ਹੇਠਾਂ ਹੈ।"],
 ["S06","ਇਨ੍ਹਾਂ ਦੋਹਾਂ ਤਸਵੀਰਾਂ ਵਿੱਚ ਕੀ ___ ਹੈ?","ਤਸਵੀਰਾਂ ਵਿੱਚ ਫ਼ਰਕ ਲੱਭਣਾ ਹੈ।"],
 ["S08","ਕਵਿਤਾ ਦੀ ਆਖ਼ਰੀ ਸਤਰ ਦਾ ___ ਸਮਝਾਓ।","ਕਵਿਤਾ ਦਾ ਭਾਵ ਜਾਣਨਾ ਹੈ।"],
 ["A01","ਭੀੜ ਘਟੀ ਤਾਂ ਕਤਾਰ ਫਿਰ ___ ਵਧਣ ਲੱਗੀ।","ਕਤਾਰ ਮੰਜ਼ਿਲ ਵੱਲ ਵਧੀ ਹੈ।"],
 ["A03","ਸਵੇਰੇ ਛੇਤੀ ___ ਚੰਗੀ ਆਦਤ ਹੈ।","ਨੀਂਦ ਤੋਂ ਬਾਅਦ ਬਿਸਤਰਾ ਛੱਡਣ ਦੀ ਗੱਲ ਹੈ।"],
 ["A04","ਮੀਂਹ ਪੈਣ ਲੱਗਾ ਤਾਂ ਅਸੀਂ ਕਮਰੇ ਦੇ ___ ਚਲੇ ਗਏ।","ਅਸੀਂ ਛੱਤ ਹੇਠ ਪਨਾਹ ਲਈ।"],
 ["A05","ਪਤੰਗ ਹਵਾ ਵਿੱਚ ਹੋਰ ___ ਚੜ੍ਹ ਗਈ।","ਪਤੰਗ ਦੀ ਉਚਾਈ ਵਧੀ ਹੈ।"],
 ["A06","ਜਿੱਤ ਤੋਂ ਬਾਅਦ ਉਸ ਦੀ ਚਾਲ ਵਿੱਚ ___ ਆ ਗਈ।","ਚਾਲ ਵਿੱਚ ਹੰਕਾਰ ਝਲਕਣ ਲੱਗਾ।"],
 ["A07","ਯਾਤਰੀ ਨੇ ___ ਸਾਮਾਨ ਆਪ ਚੁੱਕਿਆ।","ਗੱਲ ਯਾਤਰੀ ਦੇ ਆਪਣੇ ਸਾਮਾਨ ਦੀ ਹੈ।"],
] as const){
 const [, ,w,target,alts]=usage.find(r=>r[0]===ref)!;
 const relation=ref.startsWith("S")?"ਸਮਾਨਾਰਥਕ":"ਵਿਰੋਧੀ";
 const id="CP009-GAP-"+ref;
 links.set(id,[ref]);
 const wrong=alts.filter(x=>x!==w);
 pairs.push([id,`“${frame}”\n‘${target}’ ਦਾ ${relation} ਸ਼ਬਦ ਚੁਣ ਕੇ ਵਾਕ ਪੂਰਾ ਕਰੋ।`.normalize(),w,wrong[0]!,wrong[1]!,wrong[2]!,
  `${why} ‘${w}’ ਅਤੇ ‘${target}’ ${relation} ਸ਼ਬਦ ਹਨ।`.normalize()]);
}
