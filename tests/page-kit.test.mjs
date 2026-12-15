import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import kit from '../skills/frontend-design-spec/ui-library/page-kit.js';
import templates from '../skills/frontend-design-spec/ui-library/page-templates.js';
import {pagePlan,isPageQuery,exportPage} from '../skills/frontend-design-spec/scripts/page-query.mjs';
import {catalog} from '../skills/frontend-design-spec/scripts/find-ui.mjs';

test('All 288 page combinations use the same tokens for preview and prompts',()=>{
 const combinations=Object.values(kit.groups).reduce((rows,g)=>rows.flatMap(r=>Object.keys(g).map(k=>[...r,k])),[[]]);
 assert.equal(combinations.length,288);
 for(const ids of combinations){
  const c=kit.resolve(ids);
  assert.deepEqual(Object.values(c),ids);
  const html=templates.html(c);
  assert.ok(html.includes(ids.join(' ')));
  assert.ok(!/https?:\/\//.test(html));
  const prompt=kit.describe(c,'edit');
  for(const value of [...ids,...templates.config(c).colors,...templates.config(c).fonts])assert.ok(prompt.includes(value),value);
  assert.match(prompt,/保留已有内容/);
  assert.match(kit.describe(c),/full/);
 }
 assert.throws(()=>kit.resolve(['PG01','PG02']));
 assert.throws(()=>kit.resolve(['__proto__']));
 assert.throws(()=>pagePlan('PG21'));
 assert.throws(()=>pagePlan('PG01 PG02 CL01 CL02'));
});
test('Body, muted text, accents and action labels have at least 4.5:1 contrast',()=>{
 function lum(hex){
  return hex.slice(1).match(/../g).reduce((sum,v,i)=>{
   const x=parseInt(v,16)/255;
   return sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
  },0);
 }
 for(const [,canvas,surface,ink,muted,accent,on] of Object.values(kit.groups.color)){
  for(const [a,b] of [[accent,on],...[canvas,surface].flatMap(bg=>[ink,muted,accent].map(fg=>[bg,fg]))]){
   assert.ok((Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05)>=4.5,a+' '+b);
  }
 }
});
test('Page queries preserve component ID space and only use matching real screenshots',async()=>{
 const {items}=await catalog();
 for(const v of items)for(const q of [v.code,v.id,v.family])assert.equal(isPageQuery(q),false,q);
 for(const q of ['页面模板有哪些？','配色方案','商品详情页','PG01','pg02 手机','字体搭配'])assert.ok(isPageQuery(q),q);
 for(const device of ['desktop','mobile']){
  const report=pagePlan('页面模板',{device});
  assert.equal(report.results.length,4);
  for(const {image} of report.results){
   const bytes=await readFile(join(report.base,image));
   assert.equal(bytes.readUInt32BE(16),device==='mobile'?390:960);
  }
 }
 assert.ok(isPageQuery('手机商品详情有哪些风格'));
 assert.equal(isPageQuery('商品详情页的按钮有哪些样式'),false);
 assert.deepEqual(pagePlan('手机商品详情有哪些风格').results.map(r=>r.config.page),Array(4).fill('PG03'));
 assert.equal(pagePlan('PG02 配色方案').results.length,6);
 assert.equal(pagePlan('PG02 CL01').results[0].image,undefined);
 assert.equal(pagePlan('PG01 PG03 CL02').results[1].config.color,'CL02');
 assert.throws(()=>pagePlan('PG01',{capabilities:['link'],site:'http://invalid.example'}));
});
test('CLI keeps custom text out of links and offers a standalone, write-once HTML',async()=>{
 const script=fileURLToPath(new URL('../skills/frontend-design-spec/scripts/find-ui.mjs',import.meta.url));
 const cli=(...args)=>execFileSync(process.execPath,[script,'PG03 CL02 手机 私有内容','--reply','--caps=link',...args],{encoding:'utf8',env:{...process.env,FDS_GALLERY_BASE:'https://example.org/sub'}});
 const result=cli('--mode=edit');
 assert.ok(result.includes('https://example.org/sub/gallery/pages.html?ids=PG03,VS03,CL02,TY02&device=mobile'));
 assert.match(result,/frontend-design-spec edit/);
 assert.doesNotMatch(result,/私有内容|page-shots/);
 assert.doesNotMatch(cli('--offline'),/https:|file:|ui-library/);
 const dir=await mkdtemp(join(tmpdir(),'page-kit-'));
 try{
  const path=join(dir,'selection.html');
  cli('--export='+path);
  assert.match(await readFile(path,'utf8'),/PG03 VS03 CL02 TY02/);
  await assert.rejects(exportPage(pagePlan('PG01'),path),/EEXIST/);
 }finally{await rm(dir,{recursive:true,force:true})}
});
