(function(root){
  'use strict';
  // Direct translation of 計算機. G numbers are original cell addresses.
  function calculate(x,p,buyCoefficient=0.002,sellCoefficient=0.006){
    const vals=['rank','loot','cash','extra','current','target','tasks'].map(k=>x[k]);
    if(vals.some(v=>typeof v!=='number'||!Number.isFinite(v))||vals.slice(1).some(v=>v<0)||![1,2,3].includes(x.rank)) return {error:'input'};
    if(!p) return {error:'product'};
    if(p.rank>x.rank) return {error:'rank'};
    const P=p.buy,S=p.sell,D=P-S,R=P*buyCoefficient+S*sellCoefficient;
    if(!(P>S&&S>=0&&R>0&&sellCoefficient>0)) return {error:'price'};
    const g={};
    g[6]=x.loot*sellCoefficient;
    g[7]=x.loot+x.cash+x.extra;
    g[8]=Math.max(0,x.target-x.current-x.tasks-g[6]);
    g[9]=Math.ceil(g[8]/R);
    g[10]=g[7]<P?0:1+Math.floor((g[7]-P)/D);
    g[11]=Math.min(g[9],g[10]);
    g[13]=g[11]*P;g[14]=g[11]*S;g[15]=g[13]-g[14];g[16]=g[7]-g[15];
    g[18]=g[11]*R;g[19]=g[6];g[20]=x.tasks;g[21]=g[18]+g[19]+g[20];g[22]=x.current+g[21];
    g[23]=Math.max(0,x.target-g[22]);g[24]=Math.max(0,g[22]-x.target);
    g[28]=g[9]*D;g[29]=Math.max(0,g[28]-g[7]);g[30]=g[9]===0?0:g[28]+S;
    g[31]=Math.max(0,Math.ceil(g[30]-g[7]));
    g[34]=Math.floor(g[7]/D);g[35]=g[34]===0?0:Math.max(0,g[34]*D+S-g[7]);
    g[36]=Math.min(g[9],g[34]);g[37]=g[36]===0?0:Math.max(0,g[36]*D+S-g[7]);
    g[40]=Math.ceil(Math.max(0,x.target-x.current-x.tasks)/sellCoefficient);
    g[41]=Math.ceil(Math.max(0,x.target-x.current-x.tasks)/R);g[42]=g[41]*D;g[43]=g[41]===0?0:g[42]+S;
    if(Object.values(g).some(v=>!Number.isFinite(v)||Math.abs(v)>Number.MAX_SAFE_INTEGER))return {error:'range'};
    return {g,P,S,D,R};
  }
  root.GZW_CALC={calculate};
  if(typeof module!=='undefined')module.exports=root.GZW_CALC;
})(globalThis);
