import {isPageQuery,pagePlan,pageReply,exportPage,exportBundle} from './page-query.mjs';
import { existsSync, realpathSync } from 'node:fs';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {deliveryPlan,reply} from './display.mjs';
import ui from '../ui-library/search.js';

export const base=new URL('../ui-library/',import.meta.url);
const json=async url=>JSON.parse(await readFile(url,'utf8'));
export async function catalog(){
 const {groups}=await json(new URL('index.json',base));
 const items=[];
 for(const g of groups){
  const folder=g.variants.slice(0,g.variants.lastIndexOf('/')+1);
  for(const v of await json(new URL(g.variants,base))){
   const asset={...v,component:g.key,family:g.name,comparison:g.comparison,mobile:g.mobile,aliases:[g.name,...g.aliases]};
   for(const k of ['preview','mobilePreview','source','spec'])asset[k]=folder+v[k];
   items.push(asset);
  }
 }
 return {groups,items};
}
export const {search,prompt,resolveIds,browseKind}=ui;
if(process.argv[1]&&existsSync(process.argv[1])&&realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);
 const option=name=>args.find(x=>x.startsWith('--'+name+'='))?.slice(name.length+3);
 const query=args.filter(x=>!x.startsWith('--')).join(' ');
 const device=option('device')||(/手机|移动端|小屏|\bmobile\b/i.test(query)?'mobile':'desktop');
 if(!['mobile','desktop'].includes(device))throw Error('Invalid device');
 const capabilities=option('caps')?.split(',')||(args.includes('--reply')?['text']:[]);
 const site=option('site')??process.env.FDS_GALLERY_BASE??(capabilities.includes('link')?'https://lgl127498.github.io/frontend-design-spec/':undefined);
 if(args.includes('--recommend')||/^(recommend\b|推荐方案|需求推荐)/i.test(query)){
  try{
   const {suggestion,suggestionReply}=await import('./recommend.mjs');
   const {items}=await catalog();
   const report=suggestion(query,items,{device:option('device'),capabilities,mode:option('mode'),site:args.includes('--offline')?undefined:site});
   if(option('bundle'))await exportBundle(report,option('bundle'));
   if(option('export'))await exportPage(report,option('export'));
   console.log(args.includes('--reply')?suggestionReply(report,capabilities):JSON.stringify(report,null,2));
  }catch(e){console.error(e.message);process.exitCode=1}
 }else if(isPageQuery(query)){
  try{
   const report=pagePlan(query,{device,capabilities,mode:option('mode'),site:args.includes('--offline')?undefined:site});
   if(option('bundle'))await exportBundle(report,option('bundle'));
   if(option('export'))await exportPage(report,option('export'));
   console.log(args.includes('--reply')?pageReply(report,capabilities):JSON.stringify(report,null,2));
  }catch(e){console.error(e.message);process.exitCode=1}
 }else{
  const {groups,items}=await catalog();
  const results=search(items,query);
  const {unknown}=resolveIds(items,query);
  const kind=browseKind(query);
  const report={base:fileURLToPath(base),unknown,results:results.map(({aliases,...v})=>v)};
  if(query)report.display=deliveryPlan({items,results,overview:kind==='overview',phone:device==='mobile',
   sheets:await json(new URL('sheets.json',base)),capabilities,publicBase:args.includes('--offline')?undefined:site,live:args.includes('--live')});
  if(kind==='overview'){
   report.groups=Object.entries(ui.sections).flatMap(([section,keys])=>keys.map(key=>({
    key,section,name:groups.find(g=>g.key===key).name,count:items.filter(x=>x.component===key).length
   })));
   report.total=items.length;
   report.gallery='library.html';
   report.results=[];
  }
  if(kind==='navigation')report.coverage='图鉴包含侧边栏、顶部导航和底部导航。';
  if(query&&args.includes('--reply')){
   console.log(reply(report));
  }else console.log(JSON.stringify(query?report:groups,null,2));
  if(!results.length||unknown.length)process.exitCode=1;
 }
}
