import assert from "node:assert/strict";
import { settings25 } from "./parts-scenes";

// Read the displayed clauses without access to generation flags or option order.
export function checkParts(id:string,index:number,stem:string){
 const [place,x,v,cmd,y,w,cmd2]=settings25[index]!;
 const [body,question]=stem.replace(/^ਕਥਨ — /,"").split("\n") as [string,string];
 const target=question.split(/[‘’]/u)[1];
 const recipient=(command:string)=>{
   assert([x+" "+cmd,y+" "+cmd2].includes(command));
   const prefix=body.split(" ਨੂੰ ਕਿਹਾ, “"+command+"।”");
   assert.equal(prefix.length,2);
   return prefix[0]!.split(" ").at(-1)!;
 };
 switch(id){
   case "F07":{
     const clause=body.split(" ਅਤੇ ").find(t=>t.includes(target!))!;
     assert(clause.includes(" ਤੇ "));
     const group=clause.split(" "+target)[0]!;
     return group.startsWith(place+" ")?group.slice(place.length+1):group;
   }
   case "F08":return recipient(target!);
   case "F09":{
     if(!target){
       assert(body.startsWith("ਅੱਜ ") && body.includes(place));
       const pronoun=body.split(" ")[1]!;
       assert(["ਮੈਂ","ਅਸੀਂ"].includes(pronoun));
       return pronoun;
     }
     if(target===x||target===y){
       const clause=body.split(" ਤੇ ").find(t=>t.startsWith(target+" "))!;
       const [name,...predicate]=clause.slice(target.length+1).split(" ");
       assert.equal(predicate.join(" ").replace(/।$/u,""),(target===x?v:w)+" ਰਹੀ ਹੈ");
       return name!;
     }
     assert(body.startsWith(place+" ")||body.startsWith("ਅੱਜ "+place+" "));
     const prefix=body.split(" "+target);
     assert.equal(prefix.length,2);
     return prefix[0]!.split(" ").at(-1)!;
   }
   case "F10":{
     const predicate=body.slice(0,-1).split(" ").slice(3).join(" ");
     assert(predicate.includes(place)&&predicate.endsWith("ਰਹੀਆਂ ਹਨ"));
     return predicate;
   }
   case "F11":{
     const sentence=body.slice(0,-1);
     const [main,sub]=sentence.startsWith("ਜਦੋਂ ")?sentence.slice("ਜਦੋਂ ".length).split(" ਤਾਂ ").reverse():sentence.split(" ਜਦੋਂ ");
     assert(sub!.endsWith(x+" "+v+" ਰਹੀ ਸੀ")&&main!.endsWith(y+" "+w+" ਰਹੀ ਸੀ"));
     return (question.startsWith("ਮੁੱਖ")?main:sub)!.replace(" "," / ");
   }
   case "F12":{
     const action=body.split("।").find(t=>t.includes(place+" "+y+" "+w+" ਰਹੀ ਹੈ"))!;
     return recipient(target!)+" / "+action.replace("”","").trim().split(" ")[0];
   }
   default:throw Error(id);
 }
}
