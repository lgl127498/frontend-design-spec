import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {execFileSync,spawnSync} from 'node:child_process';
import motion from '../skills/frontend-design-spec/ui-library/motion-index.js';
import {fileURLToPath} from 'node:url';
const cli=fileURLToPath(new URL('../skills/frontend-design-spec/scripts/find-ui.mjs',import.meta.url));
const read=path=>readFile(new URL('../'+path,import.meta.url),'utf8');
test('Motion IDs, group sizes, prompts and exact lookup stay aligned',async()=>{
 assert.equal(motion.examples.length,36);
 assert.equal(new Set(motion.examples.map(v=>v.art)).size,36);
 for(const g of motion.groups){
  const query=motion.lookup(g+'动效');
  assert.ok(query.explicit);
  assert.equal(query.items.length,6);
  assert.ok(query.items.every(x=>x.group===g));
 }
 const index=await read('skills/frontend-design-spec/references/motion.md');
 for(const v of motion.examples){
  for(const term of [v.id.toLowerCase(),v.name]){
   const query=motion.lookup(term);
   assert.ok(query.explicit,term);
   assert.deepEqual(query.items,[v]);
  }
  assert.ok(index.includes(v.id+' '+v.name));
  const prompt=motion.prompt(v);
  assert.ok(prompt.includes(v.ms+'ms')&&prompt.includes(v.id)&&prompt.includes('减少动态效果'));
 }
});
test('Motion lookup handles unknown codes, multiple codes and standard gallery queries',()=>{
 const results=spawnSync(process.execPath,[cli,'FX12 FX24 FX99'],{encoding:'utf8'});
 assert.equal(results.status,1);
 const report=JSON.parse(results.stdout);
 assert.deepEqual(report.results.map(x=>x.id),['FX12','FX24']);
 assert.deepEqual(report.unknown,['FX99']);
 assert.match(execFileSync(process.execPath,[cli,'列表动效','--reply'],{encoding:'utf8'}),/FX26 · 滑动删除/);
 for(const term of ['按钮','M04','导航菜单','手机开关','弹窗','筛选','手风琴','侧边栏','按钮样式','表单校验']){
  assert.equal(motion.lookup(term).explicit,false,term);
 }
});
test('Motion offline viewer includes the exact source and no external scripts',async()=>{
 const html=await read('skills/frontend-design-spec/ui-library/motion.html');
 for(const name of ['base.js','extended.js','viewer.js','motion.css','motion-index.js']){
  const data=await read((name==='motion-index.js'?'skills/frontend-design-spec/ui-library/':'scripts/ui/motion/')+name);
  assert.ok(html.includes(data),'Run npm run motion:build after changing '+name);
 }
 assert.doesNotMatch(html,/<script[^>]*src=/);
});
test('Motion links use an FX ID only, including when the brief contains private text',()=>{
 const run=(...args)=>JSON.parse(execFileSync(process.execPath,[cli,'PRIVATE FX24','--caps=link',...args],{encoding:'utf8',env:{...process.env,FDS_GALLERY_BASE:undefined}}));
 assert.equal(run().url,'https://tomorrow-wksp.github.io/gallery/motion.html#FX24');
 assert.equal(run('--site=https://example.org/sub').url,'https://example.org/sub/gallery/motion.html#FX24');
 assert.equal(run('--offline').url,undefined);
});
