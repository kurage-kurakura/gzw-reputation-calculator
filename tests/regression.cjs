const fs=require('fs'),assert=require('assert');require('../data.js');const {calculate}=require('../calc.js');
const cases=JSON.parse(fs.readFileSync(__dirname+'/test-vectors.json','utf8'));let comparisons=0,simulations=0;
for(const c of cases){const p=GZW_DATA.products.find(p=>p.id===c.product),r=calculate(c.x,p);assert.equal(r.error,c.expected.error,c.tag);
 if(r.g)for(const [k,v]of Object.entries(c.expected.g)){assert.ok(Math.abs(r.g[k]-v)<=1e-9+Math.abs(v)*1e-12,`${c.product} ${c.tag} G${k}: ${r.g[k]} != ${v}`);comparisons++;}
 if(r.g&&c.tag!=='reputation boundary'){
  let cash=c.x.loot+c.x.cash+c.x.extra,n=0;
  // Independent buy-then-sell cash-flow simulation, without closed-form capacity.
  while(cash>=p.buy&&n<r.g[9]){cash-=p.buy;cash+=p.sell;n++;assert(n<1e6);}
  assert.equal(n,r.g[11]);assert.ok(Math.abs(cash-r.g[16])<1e-8);simulations++;
 }
}
const p=GZW_DATA.products[0],d=GZW_DATA.defaults,r=calculate(d,p);assert.equal(r.g[11],21);assert.equal(r.g[31],93);assert.equal(r.g[37],93);
assert.equal(calculate({...d,extra:93},p).g[11],22);assert.equal(calculate({...d,extra:92},p).g[11],21);
assert.equal(calculate({...d,cash:NaN},p).error,'input');assert.equal(calculate({...d,cash:Infinity},p).error,'input');assert.equal(calculate({...d,cash:1e20},p).error,'range');
assert.equal(calculate(d,{...p,buy:0}).error,'price');assert.equal(calculate(d,null).error,'product');
console.log(JSON.stringify({cases:cases.length,resultComparisons:comparisons,cashFlowSimulations:simulations,default:r.g},null,2));
