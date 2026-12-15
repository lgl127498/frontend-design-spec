import templates from '../ui-library/page-templates.js';
import advice from '../ui-library/recommend.js';
import {pagePlan} from './page-query.mjs';

export function suggestion(query,items,options={}){
 const brief=query.replace(/^\s*(?:recommend\b|推荐方案[，,：: ]*|需求推荐[，,：: ]*)/i,'').trim();
 const plan=advice.recommend(brief,items,options);
 const report=pagePlan(Object.values(plan.config).join(' '),{...options,device:plan.device});
 const sample=report.results[0];
 report.flow=templates.layoutFor(plan.intent);
 report.scene=templates.sceneKey(plan);
 report.view=plan.components.find(v=>Object.hasOwn(templates.variants[report.scene||plan.config.page],v.code))?.code;
 if(report.view){
  delete sample.image;
  if(sample.url)sample.url+='&view='+report.view;
 }
 if(report.scene){
  delete sample.image;
  if(sample.url){const url=new URL(sample.url);url.searchParams.set('scene',report.scene);sample.url=url.href.replaceAll('%2C',',')}
 }
 const flowCode=templates.route(report.scene,report.flow);
 if(sample.url&&flowCode)sample.url+='&flow='+flowCode;
 sample.prompt=advice.prompt(plan,plan.config,options.mode);
 const components=plan.components.map(c=>({...c,url:sample.url?new URL('./?id='+c.code+'&live=1'+(plan.device==='mobile'?'&device=mobile':''),sample.url).href:undefined}));
 return {...report,advice:{...plan,components,choices:advice.explain(plan)}};
}
export function suggestionReply(report,caps){
 const {advice:a,results:[sample]}=report;
 const out=['**'+a.scenario+' · '+(a.device==='mobile'?'手机优先':'自适应')+'**',advice.summary(a.intent),a.layout];
 if(sample.image&&caps.includes('inline')&&caps.includes('local'))out.push('![内置模板效果]('+encodeURI(report.base+sample.image)+')');
 const title=report.scene?'场景交互演示':'内置模板演示';
 out.push(title+'。组件样件可单独查看。'+(sample.url?' [预览搭配]('+sample.url+')':caps.includes('local')?' [工作室]('+encodeURI(report.base+report.studio)+')，按名称依次选择。':''));
 out.push(a.choices.map(c=>'- **'+c.id+' '+c.name+'**　'+c.reason).join('\n'));
 if(a.components.length)out.push(a.components.map(c=>{
  const url=c.url||(caps.includes('local')?encodeURI(report.base+c.source):null);
  const name=c.code+' '+c.name;
  return '- '+(url?'['+name+']('+url+')':name)+'　'+c.reason+'。'+c.tradeoff+'。';
 }).join('\n'));
 out.push('验收时，'+a.guard,'可复制指令\n\n'+sample.prompt.split('\n').map(s=>'    '+s).join('\n'));
 return out.join('\n\n');
}
