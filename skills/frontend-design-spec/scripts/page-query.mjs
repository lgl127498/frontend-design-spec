import {fileURLToPath} from 'node:url';
import {writeFile} from 'node:fs/promises';
import kit from '../ui-library/page-kit.js';
import templates from '../ui-library/page-templates.js';

const base=new URL('../ui-library/',import.meta.url);
const ids=/(?:^|[^a-z0-9])((?:pg|vs|cl|ty)\d+)(?![a-z0-9])/gi;
const topics=[
 ['page',/页面模板|整页方案|页面方案|page templates?/i],
 ['style',/页面风格|视觉风格|page styles?/i],
 ['color',/配色方案|配色有哪些|^配色$|色板|color palettes?/i],
 ['font',/字体搭配|字体组合|字体有哪些|font pairings?/i]
];
const names=Object.values(kit.groups).flatMap(g=>Object.entries(g).map(([id,v])=>[id,v.name||v[0]]));
function codes(query){
 const explicit=Array.from(query.matchAll(ids),m=>m[1].toUpperCase());
 const named=names.filter(([,name])=>query.includes(name)).map(([id])=>id);
 return [...new Set([...explicit,...named])];
}
function pageTopic(query){
 const topic=topics.find(([,rx])=>rx.test(query))?.[0];
 if(topic)return topic;
 const stripped=query.replace(/^(?:styles|看看|查看|对比|比较|请问|展示|手机端?|移动端|桌面端?|\s)+/gi,'')
  .replace(/(?:页|的|手机端?|移动端|桌面端?|效果|预览|有哪些|有哪几种|样式|风格|配色|字体|[？?]|\s)+$/g,'');
 const hit=names.find(([,name])=>stripped===name);
 if(!hit)return;
 if(hit[0].startsWith('PG')&&query.includes('配色'))return 'color';
 if(hit[0].startsWith('PG')&&query.includes('字体'))return 'font';
 if(hit[0].startsWith('PG')&&/哪些|哪几种|风格|样式/.test(query))return 'style';
 return 'selected';
}
export function isPageQuery(query){
 return !!Array.from(query.matchAll(ids)).length||!!pageTopic(query);
}

export function pagePlan(query,{device='desktop',site,mode='full',capabilities=[]}={}){
 const selected=codes(query);
 const keys=Object.keys(kit.groups);
 const byKey=keys.map(k=>selected.filter(id=>Object.hasOwn(kit.groups[k],id)));
 for(const id of selected)kit.resolve([id]);
 const multiple=byKey.filter(group=>group.length>1);
 if(multiple.length>1)throw Error('请一次只对比一个维度，其他维度各选一项。');
 const topic=pageTopic(query)||(query.includes('配色')?'color':query.includes('字体')?'font':/哪些风格|哪些样式/.test(query)?'style':'selected');
 const browse=topic!=='selected'&&!byKey[keys.indexOf(topic)].length;
 const options=multiple[0]||(selected.length&&!browse?[null]:Object.keys(kit.groups[topic]||kit.groups.page));
 const shared=byKey.filter(group=>group.length===1).flat();
 const phone=device==='mobile',caps=new Set(capabilities);
 for(const cap of caps)if(!['inline','attachment','local','link','text','html'].includes(cap))throw Error('Unknown capability '+cap);
 let root;
 if(site&&caps.has('link')){
  root=new URL(site);
  if(root.protocol!=='https:'||root.username||root.password||root.search||root.hash)throw Error('Use an HTTPS site root without credentials, query or hash');
  if(!root.pathname.endsWith('/'))root.pathname+='/';
 }
 const results=options.map(id=>{
  const config=kit.resolve(id?[...shared,id]:shared);
  const {page,style,color,font}=config;
  const values=Object.values(config);
  const info=kit.groups.page[page];
  const recommended=values.join()===Object.values(kit.resolve([page])).join();
  return {config,title:values.map(v=>v+' '+names.find(([code])=>code===v)[1]).join(' · '),
   detail:info.cost+' '+kit.groups.style[style].note,
   palette:kit.groups.color[color].slice(1),type:kit.groups.font[font].slice(1),
   prompt:kit.describe(config,mode),
   image:recommended?'page-shots/'+page+(phone?'-mobile':'')+'.png':undefined,
   url:root?new URL('gallery/pages.html?ids='+values.join(',')+(phone?'&device=mobile':''),root).href:undefined};
 });
 return {device,base:fileURLToPath(base),studio:'pages.html',results};
}

export function pageReply(report,caps){
 const out=['整页方案 · '+(report.device==='mobile'?'手机':'自适应')+' · 内置演示'];
 for(const r of report.results){
  out.push('**'+r.title+'**');
  if(r.image&&caps.includes('local')&&caps.includes('inline'))out.push('!['+r.title+']('+encodeURI(report.base+r.image)+')');
  out.push(r.detail+(r.url?' [试用这套方案]('+r.url+')':''));
  if(!r.image&&!r.url)out.push('此搭配需在工作室按编号预览。');
 }
 if(caps.includes('local'))out.push('[打开 Design Studio]('+encodeURI(report.base+report.studio)+')，按上方名称依次选择。');
 out.push(report.results.length===1?report.results[0].prompt:'可替换编号继续，例如 `$frontend-design-spec full '+Object.values(report.results[0].config).join(' ')+'，按我的需求设计页面`。');
 return out.join('\n\n');
}

export async function exportPage(report,path){
 if(report.results.length!==1||!path.endsWith('.html'))throw Error('请选择一套方案并提供 .html 文件路径');
 await writeFile(path,templates.html(report.results[0].config,report.scene,{},report.view,report.flow),{flag:'wx'});
}

export async function exportBundle(report,path){
 if(report.results.length!==1||!path.endsWith('.zip'))throw Error('请选择一套方案并提供 .zip 文件路径');
 const {default:handoff}=await import('../ui-library/handoff.js');
 const files=handoff.create({ids:Object.values(report.results[0].config),scene:report.scene,flow:report.flow,variant:report.view,phone:report.device==='mobile'});
 await writeFile(path,new Uint8Array(await handoff.archive(files).arrayBuffer()),{flag:'wx'});
}
