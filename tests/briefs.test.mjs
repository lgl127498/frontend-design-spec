import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import advice from '../skills/frontend-design-spec/ui-library/recommend.js';
import {catalog} from '../skills/frontend-design-spec/scripts/find-ui.mjs';
const data=await readFile(new URL('../evaluations/briefs/cases.json',import.meta.url));
const cases=JSON.parse(data);
const {items}=await catalog();
const plan=q=>advice.recommend(q,items);
test('Fixed routing set covers scenario, device and clarification',()=>{
 assert.equal(createHash('sha256').update(data).digest('hex'),'2146b292d7d182b073cb0fff49ba4947e8223bd9818c00ab833a7c504f345386');
 for(const [q,expected,device] of cases){
  if(!device){assert.throws(()=>plan(q),/主要操作|首要任务/);continue}
  const r=plan(q);
  assert.equal(r.scenario,expected,q);
  assert.equal(r.device,device,q);
 }
});
test('Brief fields retain actors, objects, actions, constraints, periods and exclusions',()=>{
 const results=cases.map(([q],i)=>i<4?plan(q).intent:null);
 assert.deepEqual(results.slice(0,4).map(r=>r.profile),['court','rates','shoes','books']);
 assert.deepEqual(results[0].constraints,['连续两段','显示总价']);
 assert.equal(results[1].user,'运营团队');
 assert.equal(results[1].period,'近30天');
 assert.equal(results[1].metric,'退款率');
 assert.equal(results[1].subject,'门店');
 assert.ok(results[2].actions.includes('订阅到货'));
 assert.ok(results[3].actions.includes('续借'));
 const partial=plan('手机预约球场，不要显示总价').intent;
 assert.ok(!partial.constraints.includes('显示总价'));
 assert.ok(partial.exclusions.includes('显示总价'));
});

import kit from '../skills/frontend-design-spec/ui-library/page-kit.js';
import templates from '../skills/frontend-design-spec/ui-library/page-templates.js';
test('Design values remain consistent across CSS, all presets and manual overrides',()=>{
 for(const color of Object.keys(kit.groups.color)){
  const state=kit.resolve([color]),custom={title:41,bodySize:16,radius:12,gap:18};
  const {tokens}=templates.config(state,'',{},'',{},custom);
  for(const [k,v] of Object.entries(tokens))assert.ok(kit.css(state,custom).includes('--'+k+': '+v+';'));
  assert.equal(tokens.r,'12px');
  assert.equal(tokens.focus,tokens.accent);
  assert.equal(tokens['target-size'],'44px');
 }
 assert.throws(()=>kit.overrides({radius:100}));
 assert.throws(()=>kit.overrides({gap:'12px'}));
});

test('Scoped edits use fixed selectors and reject injected CSS',()=>{
 const s=kit.resolve(),raw={heading:'center',control:'pill',masthead:'bold'};
 const css=kit.css(s,raw);
 assert.ok(css.includes('.shell h1 { text-align:center; }'));
 assert.ok(css.includes(templates.config(s,'',{},'',{},raw).localCss));
 assert.throws(()=>kit.css(s,{heading:'constructor'}));
 assert.throws(()=>kit.css(s,{control:'pill; background:url(test)'}));
 assert.throws(()=>kit.overrides({masthead:['bold']}));
});
test('Fresh brief set is frozen and includes constraints beyond routing',async()=>{
 const raw=await readFile(new URL('../evaluations/transfer/cases.json',import.meta.url));
 assert.equal(createHash('sha256').update(raw).digest('hex'),'ad889e9ab36b006606a050291bc64cf6fef0413c84e5a529b91d96a33a46c365');
 const inputs=JSON.parse(raw);
 for(const [q,scenario,device] of inputs){
  if(!device){assert.throws(()=>plan(q),/主要操作|首要任务/);continue}
  const r=plan(q);
  assert.equal(r.scenario,scenario);
  assert.equal(r.device,device);
 }
 const rules=i=>templates.layoutFor(plan(inputs[i][0]).intent);
 assert.equal(rules(1).price,false);
 assert.equal(rules(3).sport,'网球');
 assert.equal(rules(3).price,false);
 assert.equal(rules(3).pair,true);
 const r=rules(2);
 assert.deepEqual([r.group,r.days,r.ascending],['渠道',14,true]);
 const restored=templates.unroute('rates',templates.route('rates',r));
 for(const k of ['group','days','ascending','metric'])assert.equal(restored[k],r[k]);
 const court=templates.unroute('court',templates.route('court',rules(3)));
 for(const k of ['sport','price','pair'])assert.equal(court[k],rules(3)[k]);
});
test('Theme parser accepts only supported constants, CSS export preserves actual colors',()=>{
 const {values,skipped}=kit.projectTokens(':root { --primary:#005544; --on-primary:#FFFFFF; --gap:18px; --extra:url(x); }');
 assert.deepEqual(values,{accent:'#005544',on:'#ffffff',gap:18});
 assert.deepEqual(skipped,['extra']);
 const s=kit.resolve();
 assert.match(kit.css(s,values),/--accent: #005544/);
 assert.equal(templates.config(s,'',{},'',{},values).colors[4],'#005544');
 assert.deepEqual(kit.projectTokens(kit.css(s,values)).values.accent,'#005544');
 for(const css of ['--gap:100px','--ink:url(x)','--ink:#ffffff;--text:#000000;'])assert.throws(()=>kit.projectTokens(css));
 assert.throws(()=>kit.overrides({accent:'url(x)'}));
 assert.equal(kit.contrast('#000000','#ffffff'),21);
 assert.ok(kit.warnings(kit.tokens(s,{accent:'#ffffff'})).length);
 for(const c in kit.groups.color)assert.deepEqual(kit.warnings(kit.tokens(kit.resolve([c]))),[]);
});
test('Alternatives keep locked properties, explicit exclusions and the same task',()=>{
 const a=plan('瑜伽课预约，蓝色，不要海报');
 const results=kit.alternatives(a.config,a.locked,a.excluded);
 assert.equal(results.length,3);
 for(const opt of results){
  assert.equal(opt.page,a.config.page);
  assert.equal(opt.color,'CL02');
  assert.notEqual(opt.style,'VS02');
  assert.ok(Object.keys(opt).filter(k=>opt[k]!==a.config[k]).length<=1);
 }
 assert.equal(kit.alternatives(a.config,['style','color','font']).length,1);
});
test('A table reservation keeps capacity manual and flight bookings need clarification',()=>{
 const dining=plan('Reserve a table at a restaurant for three people');
 assert.equal(dining.scenario,'预约服务');
 assert.ok(dining.intent.constraints.includes('用餐人数'));
 assert.throws(()=>plan('A one way flight reservation'),/主要操作/);
});

test('New styles work with exclusions, the comparison view and handoff CSS',()=>{
 for(const [style,word] of Object.entries({VS05:'点阵',VS06:'柔光',VS07:'票根',VS08:'色带'})){
  const a=plan('球场预约，'+word+'，不要深色');
  assert.equal(a.config.style,style);
  assert.equal(kit.alternatives(a.config).length,3);
  assert.ok(templates.html(a.config,'court').includes('[data-style='+style+']'));
  assert.notEqual(a.config.color,'CL04');
 }
});
test('Multi-step reservations survive scene URLs without exposing user data',()=>{
 for(const q of ['分步预约网球场，不要总价','分步预约瑜伽课']){
  const a=plan(q),scene=templates.sceneKey(a),flow=templates.layoutFor(a.intent);
  assert.equal(flow.steps,true);
  const encoded=templates.route(scene,flow);
  assert.match(encoded,/^steps(-1-0-0)?$/);
  assert.equal(templates.unroute(scene,encoded).steps,true);
  assert.equal(templates.unroute(scene,'steps-untrusted').steps,false);
 }
});

import engineering from '../skills/frontend-design-spec/ui-library/engineering.js';
test('Framework packages carry only the preview model and selected theme',async()=>{
 for(const scene of ['',...Object.keys(templates.scenes)]){
  const raw={scene,ids:['PG02','VS08'],brief:'private words',copy:{headline:'</script><b>hello'},custom:{accent:'#135397',gap:23}};
  const pack=engineering.files(raw);
  assert.doesNotMatch(JSON.stringify(pack),/private words/);
  assert.doesNotMatch(pack['design.mjs'],/<\/script>/);
  assert.match(pack['theme.css'],/--color-fds-accent: #135397/);
  assert.match(pack['tailwind.preset.cjs'],/"fds": "23px"/);
  assert.equal(Object.keys(pack).length,scene==='court'?10:7);
  if(scene==='court'){
   const slots=await import('data:text/javascript,'+encodeURIComponent(pack['slots.mjs']));
   assert.deepEqual(slots.selectSlot([0],2,[]).value,[0]);
   assert.deepEqual(slots.selectSlot([1],0,[]).value,[0,1]);
   assert.deepEqual(slots.selectSlot([],3,[3]).value,[]);
   assert.match(slots.summary([0,1],70),/140/);
  }
 }
});
