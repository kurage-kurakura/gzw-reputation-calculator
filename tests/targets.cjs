const assert=require('node:assert/strict');
const {vendors,nextTarget}=require('../targets.js');
require('../data.js');const {calculate}=require('../calc.js');
assert.equal(vendors.length,7);
for(const v of vendors){
 const high=['Handshake','Gunny','Lab Rat'].includes(v.id);
 assert.equal(nextTarget(v.id,2),high?5000:3750);
 assert.equal(nextTarget(v.id,3),high?26000:19500);
 assert.equal(v.thresholds[2],undefined);
 assert.equal(nextTarget(v.id,1),null);
 assert.equal(nextTarget(v.id,4),null);
 for(const current of [0,2000,3750,19500])for(const tasks of [0,200,30000]){
 const x={...GZW_DATA.defaults,loot:0,current,tasks,target:nextTarget(v.id,2)};
 assert.equal(calculate(x,GZW_DATA.products[0]).g[8],Math.max(0,x.target-current-tasks));
 }
}
assert.equal(nextTarget('unknown',2),null);
console.log('7 vendors / 14 thresholds, no rank 2 inference, 84 shortfall cases: PASS');
