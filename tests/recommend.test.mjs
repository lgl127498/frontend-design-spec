import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {access} from 'node:fs/promises';
import {catalog,base} from '../skills/frontend-design-spec/scripts/find-ui.mjs';
import advice from '../skills/frontend-design-spec/ui-library/recommend.js';
import {suggestion,suggestionReply} from '../skills/frontend-design-spec/scripts/recommend.mjs';

const {items}=await catalog();
const match=q=>advice.recommend(q,items);
const cases=[
 ['销售分析，区域营收排名，蓝色数字对齐','数据分析','PG01','Q04'],
 ['活动报名，满员后可加入候补','活动报名','PG02','R02'],
 ['手机电商商品详情，库存跟随尺码','商品选购','PG03','K04'],
 ['Give the team a task board to track progress','任务协作','PG04','O02'],
 ['桌面订单管理后台，搜索并批量处理','记录管理','PG01','D03'],
 ['瑜伽课预约小程序，先选日期','预约服务','PG02','Y01'],
 ['黑白摄影作品集','作品展示','PG03','O01'],
 ['长文阅读，显示章节目录','内容阅读','PG03','C04'],
 ['产品官网落地页，突出注册','品牌落地页','PG03','K01']
];
test('Nine scenarios resolve to existing components and usable prompts',async()=>{
 for(const [q,label,page,component] of cases){
  const result=match(q);
  assert.equal(result.scenario,label,q);
  assert.equal(result.config.page,page);
  assert.equal(result.reference,cases.findIndex(c=>c[0]===q)>=4);
  assert.ok(result.components.some(v=>v.code===component));
  const prompt=advice.prompt(result);
  assert.ok(prompt.includes(q)&&prompt.includes(result.layout));
  assert.ok(!/星轨现场|弧光阅读灯|选择桌灯颜色|选择音乐会/.test(prompt));
  assert.ok(advice.explain(result).every(v=>v.reason&&v.id&&v.name));
  for(const v of result.components){
   assert.ok(prompt.includes(v.code)&&v.tradeoff&&v.reason);
   await access(new URL(v.source,base));
  }
 }
});
test('Device, visual constraints and explicit overrides are kept separate from business intent',()=>{
 assert.deepEqual(match('手机上预约瑜伽课，暖色卡片').config,{page:'PG02',style:'VS01',color:'CL03',font:'TY01'});
 assert.match(match('瑜伽课预约，先选日期和时段').layout,/^日期/);
 assert.equal(match('预约时段的小程序').device,'mobile');
 assert.ok(match('手机查看订单列表，筛选状态').components.some(c=>c.code==='V03'));
 assert.ok(match('桌面数据看板，增加侧边栏，筛选分析占比和明细').components.some(c=>c.code==='Q03'));
 assert.equal(match('不要深色的活动报名').config.color,'CL01');
 assert.equal(match('A featured product detail page').config.color,'CL03');
 assert.equal(match('深色商品详情，CL02，等宽数字').config.color,'CL02');
 assert.equal(match('黑白作品集，使用无衬线').config.font,'TY01');
 assert.equal(match('PG01 手机预约，使用 CL06').scenario,'预约服务');
 const pinned=match('订单管理后台，使用 S02 和 DATA-CHART-001，不要弹窗');
 assert.deepEqual(pinned.components.map(c=>c.code),['S02','Q01','F02','D01']);
 assert.ok(!match('活动报名，不要 K05').components.some(c=>c.code==='K05'));
});
test('Ambiguous intent, unknown IDs and contradictions produce actionable errors',()=>{
 for(const [q,rx] of [['来点好看的',/主要操作/],['数据看板和任务看板',/首要任务/],['PG77',/编号/],['PG01 CL02 CL05',/选择/],['PG01 CL04 不要深色',/冲突/],['PG01 S02 不要侧边栏',/排除/],['',/描述/],['a'.repeat(601),/600/]])assert.throws(()=>match(q),rx,q);
});
test('Edited themes update reasons and prompts, with no original text in shared URLs',()=>{
 const q='手机预约课程 私人标记42';
 const report=suggestion(q,items,{site:'https://example.org/demo',capabilities:['link'],mode:'edit'});
 const sample=report.results[0];
 assert.match(sample.prompt,/^\$frontend-design-spec edit/);
 assert.ok(sample.prompt.includes(q));
 assert.equal(sample.url,'https://example.org/demo/gallery/pages.html?ids=PG02,VS01,CL02,TY01&device=mobile&scene=booking');
 assert.ok(report.advice.components.every(c=>c.url==='https://example.org/demo/gallery/?id='+c.code+'&live=1&device=mobile'));
 assert.doesNotMatch(suggestionReply(report,['text']).split('可复制指令')[0],/私人标记/);
 const state={...report.advice.config,color:'CL06'};
 assert.ok(advice.explain(report.advice,state)[2].reason.includes('手动'));
 assert.ok(advice.prompt(report.advice,state).includes('CL06'));
});
test('CLI handles recommend and offline mode without changing a component query',()=>{
 const script=fileURLToPath(new URL('../skills/frontend-design-spec/scripts/find-ui.mjs',import.meta.url));
 const run=(...args)=>execFileSync(process.execPath,[script,...args],{encoding:'utf8'});
 const reply=run('recommend 手机预约课程','--reply','--caps=link','--offline');
 assert.doesNotMatch(reply,/https?:|file:|ui-library/);
 assert.ok(reply.includes('Y01'));
 assert.equal(JSON.parse(run('做个任务看板','--recommend')).advice.config.page,'PG04');
 assert.equal(JSON.parse(run('M04')).results[0].code,'M04');
});
