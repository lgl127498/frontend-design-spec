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
