import {readFile} from 'node:fs/promises';
import {catalog} from '../../skills/frontend-design-spec/scripts/find-ui.mjs';
import advice from '../../skills/frontend-design-spec/ui-library/recommend.js';
const cases=JSON.parse(await readFile(new URL('cases.json',import.meta.url)));
const {items}=await catalog();
const rows=cases.map(([brief,expected,device],index)=>{
 let actual,screen;
 try{const plan=advice.recommend(brief,items);actual=plan.scenario;screen=plan.device}
 catch(err){if(!/主要操作|首要任务/.test(err.message))throw err;actual='澄清'}
 return {id:index+1,expected,actual,pass:actual===expected&&(!device||device===screen)};
});
console.log(JSON.stringify({total:rows.length,passed:rows.filter(x=>x.pass).length,failed:rows.filter(x=>!x.pass)},null,2));
