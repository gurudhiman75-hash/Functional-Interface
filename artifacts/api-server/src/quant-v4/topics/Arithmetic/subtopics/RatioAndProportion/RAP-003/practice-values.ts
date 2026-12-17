import type { Rap003Variables } from "./types";

// A common scale alone leaves a ratio unchanged. Vary one independent
// quantity instead, constructing counts from whole groups.
export function practiceValues(id:number, i:number, v:Rap003Variables):Rap003Variables | undefined {
  const withValues=(patch:Rap003Variables)=>({...v,...patch});
  switch (id) {
    case 958: case 959: return withValues({savingsUnit:2000+500*i});
    case 962: return withValues({savePercentA:15+i});
    case 963: case 974: return withValues({expenditureUnit:5000+500*i});
    case 966: return withValues({costUnit:5000+500*i});
    case 967: return withValues({incomeValue:40000+2000*i});
    case 969: return withValues({incomeUnit:500+50*i,expenditureUnit:500});
    case 971: return withValues({expenseDifference:4000+1000*i});
    case 1006: case 1007: case 1017: case 1027:
      return withValues({targetPercent:Number(v.targetPercent)-6+i});
    case 1009: case 1010: case 1023:
      return withValues({averageA:Number(v.averageA)+i, averageB:Number(v.averageB)+i});
    case 1011: return withValues({averageA:25000+1000*i,averageB:35000+1000*i});
    case 1015: return withValues({ratioBComponent:2+i%4,ratioBOther:6-i%4,
      ratioCComponent:2+Math.floor(i/4),ratioCOther:4-Math.floor(i/4)});
    case 1019: return withValues({averageB:15+i});
    case 1022: return withValues({targetPercent:33+i});
    case 1024: return withValues({quantityA:15+3*i});
    case 1025: return withValues({averageA:74+i,combinedAverage:62+i});
    case 1106: case 1109: case 1113: {
      const divisor=4+i%3, rounds=2+Math.floor(i/3)%2;
      const initialVolume=divisor**rounds*(2+Math.floor(i/6));
      return withValues({initialVolume,removedVolume:initialVolume/divisor,replacementCount:rounds});
    }
    case 1110: {
      const rounds=2+i%3, kept=3**rounds;
      return withValues({initialVolume:80+4*i,removedVolume:20+i,finalRatioA:kept,finalRatioB:4**rounds-kept});
    }
    case 1115: case 1119: return withValues({initialPercent:Number(v.initialPercent)+i});
    case 1216: return withValues({commonUnit:7+i,totalValue:(7+i)*(30+10*(3+i))});
    case 1302: return withValues({speedRatioA:3+i,speedRatioB:4+i,timeRatioA:5,timeRatioB:3});
    case 1601: case 1602: return withValues({sideRatioA:2+i,sideRatioB:3+i});
    case 1603: case 1606: return withValues({areaRatioA:(2+i)**2,areaRatioB:(id===1603?3+i:5+i)**2});
    case 1307: case 1308: case 1317: case 1319: case 1320:
      return withValues({timeRatioA:Number(v.timeRatioA)+i});
    case 1309: case 1310: case 1318: return withValues({speedRatioB:Number(v.speedRatioA)+1+i});
    case 1311: return withValues({leadDistance:20+10*i});
    case 1312: return withValues({timeB:48+2*i});
    case 1313: return withValues({leadDistance:75+15*i});
    case 1314: return withValues({distance:90*(1+i%4)+45*Math.floor(i/4),speedA:40+Math.floor(i/4)*5,speedB:50-Math.floor(i/4)*5});
    case 1315: return withValues({lengthRatioB:6+i});
    case 1316: case 1323: return withValues({efficiencyRatioB:Number(v.efficiencyRatioB)+i});
    case 1321: return withValues({oldTime:6+i,speedRatioA:5+i%3,speedRatioB:6+i});
    case 1325: return withValues({leadDistance:100+25*i});
    case 1410: case 1411: case 1418: case 1419: case 1420: {
      const literate=4+i%6, women=2+i%4;
      return withValues({totalPopulation:2400*(1+i),maleLiterateRatio:literate,maleIlliterateRatio:10-literate,
        femaleLiterateRatio:women,femaleIlliterateRatio:6-women});
    }
    case 1516: case 1519: return withValues({candidateRatioA:Number(v.candidateRatioA)+i});
    case 1524: return withValues({totalValidVotes:450*(65+i)});
  }
}
