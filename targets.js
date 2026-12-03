/* Provisional cumulative thresholds: player reports for 0.5.1.1, not verified facts.
 * Rank 2 arrival thresholds are unknown and deliberately omitted. */
(function(root){
'use strict';
const vendors = [
 ['Handshake','ハンドシェイク',5000,26000],
 ['Gunny','ガニー',5000,26000],
 ['Lab Rat','ラボラット',5000,26000],
 ['Artisan','アーチザン',3750,19500],
 ['Turncoat','ターンコート',3750,19500],
 ['Banshee','バンシー',3750,19500],
 ['Vulture','バルチャー',3750,19500]
].map(([id,ja,r3,r4])=>({id,ja,thresholds:{3:r3,4:r4}}));
function nextTarget(vendor,rank){
 if(![2,3].includes(Number(rank)))return null;
 return vendors.find(v=>v.id===vendor)?.thresholds[Number(rank)+1]??null;
}
root.GZW_TARGETS={vendors,nextTarget,version:'0.5.1.1',provisional:true};
if(typeof module!=='undefined')module.exports=root.GZW_TARGETS;
})(globalThis);
