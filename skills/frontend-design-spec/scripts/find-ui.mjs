import {isPageQuery,pagePlan,pageReply,exportPage,exportBundle} from './page-query.mjs';
import { existsSync, realpathSync } from 'node:fs';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {deliveryPlan,reply} from './display.mjs';
import motion from '../ui-library/motion-index.js';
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
 }else if(motion.lookup(query).explicit){
  const {items,unknown}=motion.lookup(query);
  const results=items.map(v=>({...v,code:v.id,prompt:motion.prompt(v)}));
  const gallery=fileURLToPath(new URL('motion.html',base));
  const report={kind:'motion',gallery,total:results.length,unknown,results};
  if(!args.includes('--offline')&&site){
   const root=new URL(option('site')??process.env.FDS_GALLERY_BASE??'https://tomorrow-wksp.github.io/');
   if(root.protocol!=='https:'||root.username||root.password||root.search||root.hash)throw Error('Use an HTTPS site root without credentials, query or hash');
   if(!root.pathname.endsWith('/'))root.pathname+='/';
   report.url=new URL('gallery/motion.html'+(results.length?'#'+results[0].id:''),root).href;
  }
  if(args.includes('--reply')){
   const lines=results.map(v=>v.id+' · '+v.name+'（'+v.group+'，'+v.ms+'ms） '+v.hint);
   if(unknown.length)lines.unshift('未找到 '+unknown.join('、'));
   if(results.length)lines.unshift(report.url?'[在线试用 '+results[0].id+']('+report.url+')':'打开 [交互动效库]('+gallery+')，按名称或编号搜索。');
   if(results.length===1)lines.push('',results[0].prompt);
   console.log(lines.join('\n'));
  }else console.log(JSON.stringify(report,null,2));
  if(!items.length||unknown.length)process.exitCode=1;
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
