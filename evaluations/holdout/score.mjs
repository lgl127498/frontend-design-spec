// Only the utterance reaches the matcher. Read labels after prediction.
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {catalog} from '../../skills/frontend-design-spec/scripts/find-ui.mjs';
import advice from '../../skills/frontend-design-spec/ui-library/recommend.js';
const data=await readFile(process.argv[2]);
const sha256=createHash('sha256').update(data).digest('hex');
if(sha256!=='1fa13b0fe607100bc66ed15e0490df9c52a2cec087ca9733e0f506755eef0ada'&&sha256!=='fe3a8ed9e160c15e20e7cfd16d03734b4473df0d3864f2ad687ea9eeee5eea52')throw Error('Unexpected dataset');
const {items}=await catalog();
const expected={SearchHotel:'澄清',LookupMusic:'澄清',ReserveRestaurant:'预约服务',SearchOnewayFlight:'澄清',GetRide:'澄清'};
const groups={},misses=[];
const input=JSON.parse(data);
const predictions=input.map(({turns})=>{
 try{return advice.recommend(turns[0].utterance,items).scenario}
 catch(e){if(!/主要操作|首要任务/.test(e.message))throw e;return '澄清'}
});
for(const [i,row] of input.entries()){
 const label=row.turns[0].frames[0].state.active_intent;
 if(!Object.hasOwn(expected,label))throw Error('Unmapped intent');
 const group=groups[label]??={count:0,correct:0};
 group.count++;
 if(predictions[i]===expected[label])group.correct++;
 else misses.push({id:row.dialogue_id,prediction:predictions[i]});
}
console.log(JSON.stringify({sha256,total:input.length,correct:input.length-misses.length,groups,misses},null,2));
