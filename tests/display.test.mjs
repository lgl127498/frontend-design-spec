import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {catalog,base,search,browseKind} from '../skills/frontend-design-spec/scripts/find-ui.mjs';
import {deliveryPlan} from '../skills/frontend-design-spec/scripts/display.mjs';
import {preview} from '../skills/frontend-design-spec/scripts/export-preview.mjs';
import {buildSite} from '../scripts/ui/site.mjs';
import {walk,checkLinks} from '../scripts/validate.mjs';

const {items,groups}=await catalog();
const sheets=JSON.parse(await readFile(new URL('sheets.json',base),'utf8'));
const plan=(query,options={})=>deliveryPlan({items,results:search(items,query),sheets,overview:browseKind(query)==='overview',capabilities:[],...options});
test('Desktop and phone sheets cover every ID and combine only byte-identical images',async()=>{
 for(const group of groups){
  const family=items.filter(v=>v.component===group.key);
  for(const device of ['desktop','mobile']){
   const pages=sheets[group.key][device];
   const codes=pages.flatMap(x=>x.cards.flat()).sort();
   assert.deepEqual(codes,family.map(v=>v.code).sort());
   for(const page of pages){
    const image=await readFile(new URL(page.image,base));
    assert.equal(image.readUInt32BE(16),900);
    assert.ok(page.cards.length<=4);
    for(const ids of page.cards){
     const images=await Promise.all(ids.map(id=>readFile(new URL(family.find(v=>v.code===id)[device==='mobile'?'mobilePreview':'preview'],base))));
     assert.ok(images.every(img=>img.equals(images[0])));
    }
   }
  }
 }
});
test('Explicit host capabilities preserve the requested device and never fabricate URLs',()=>{
 for(const [caps,mode] of [['inline,attachment,link','inline'],['text,attachment,html','attachment'],['html,local','html'],['local','local'],['link','text'],['text','text']]){
  const answer=plan('S02 S04',{capabilities:caps.split(','),phone:true});
  assert.equal(answer.mode,mode);
  assert.equal(answer.images.length,1);
  assert.deepEqual(answer.images[0].cards,[['S02','S04']]);
  assert.deepEqual(answer.previewArgs,['S02','S04','--mobile']);
  assert.equal(answer.url,undefined);
 }
 assert.equal(plan('侧边栏').mode,'auto');
 assert.deepEqual(plan('导航菜单有哪些样式？').images,[...sheets.sidebar.desktop,...sheets.topbar.desktop,...sheets.bottom.desktop].map(({image,cards})=>({path:image,cards})));
 assert.equal(plan('顶部导航菜单').mode,'auto');
 assert.deepEqual(plan('有哪些组件？').images,[]);
 assert.equal(plan('侧边栏').images.length,2);
 assert.equal(plan('S02').images[0].path,items[1].preview);
});
test('Static links preserve subpaths and order, exclude private text, and reject untrusted schemes',()=>{
 const opts={publicBase:'https://example.org/tools/v5',capabilities:['link']};
 const sample=plan('我的私密资料 S04 S02',opts);
 assert.equal(sample.mode,'link');
 assert.equal(sample.url,'https://example.org/tools/v5/gallery/?compare=S04,S02');
 assert.equal(plan('S02',{...opts,phone:true}).url,'https://example.org/tools/v5/gallery/?id=S02&device=mobile');
 assert.equal(plan('侧边栏',opts).url,'https://example.org/tools/v5/gallery/#sidebar');
 assert.equal(plan('有哪些组件？',opts).url,'https://example.org/tools/v5/gallery/#all');
 for(const publicBase of ['file:///tmp/','https://user:pw@example.org','https://example.org/?token=1','javascript:alert(1)'])assert.throws(()=>plan('S02',{publicBase}));
});
test('CLI recognizes natural device queries, copied commands and invalid IDs',()=>{
 const ask=(q,status=0)=>{
  const run=spawnSync(process.execPath,[fileURLToPath(new URL('../scripts/find-ui.mjs',base)),q,'--caps=inline,html'],{encoding:'utf8'});
  assert.equal(run.status,status,run.stderr);
  return JSON.parse(run.stdout);
 };
 for(const q of ['手机端有哪些侧边栏样式？','$frontend-design-spec styles 侧边栏 手机效果 提供交互预览','手机侧边栏']){
  const r=ask(q);
  assert.equal(r.results.length,8);
  assert.equal(r.display.device,'mobile');
  assert.equal(r.display.images[0].path,sheets.sidebar.mobile[0].image);
 }
 assert.deepEqual(ask('对比 S02 和 S04 的手机效果').display.images[0].cards,[['S02','S04']]);
 assert.equal(ask('有哪些组件？ 手机效果').total,100);
 assert.deepEqual(ask('S02 S99',1).unknown,['S99']);
});
test('Single HTML exports contain isolated canonical samples, PNG fallback and no remote dependencies',async()=>{
 const html=await preview(['S02','S04','S02'],true);
 assert.match(html,/render\(true\)/);
 assert.equal((html.match(/data:image\/png;base64/g)||[]).length,2);
 assert.equal((html.match(/<\/script>/g)||[]).length,1);
 assert.ok(html.includes("setAttribute('sandbox','allow-scripts allow-forms')"));
 assert.doesNotMatch(html,/https?:\/\/|file:\/\/|<script src|<link rel="stylesheet"/);
 await assert.rejects(preview(['S02','S99']));
 await assert.rejects(preview([]));
});
test('Site contains only the public gallery, cover and selected self-contained demo',async t=>{
 const folder=await mkdtemp(join(tmpdir(),'ui-site-'));
 t.after(()=>rm(folder,{recursive:true,force:true}));
 await buildSite(folder);
 const files=await walk(folder);
 assert.ok((await readFile(join(folder,'demo/PREVIEW.html'))).equals(await readFile(new URL('../examples/04-live-set/PREVIEW.html',import.meta.url))));
 assert.match(await readFile(join(folder,'gallery/index.html'),'utf8'),/href="\.\.\/demo\/PREVIEW\.html"/);
 for(const f of files){
  assert.doesNotMatch(f,/patient-radar|\.md$|\.mjs$|design-specs|evaluations/);
  if(f.endsWith('.html'))assert.deepEqual(await checkLinks(f),[]);
 }
 for(const v of items){
  const name=join(folder,'images',v.component,v.code);
  for(const [path,source] of [[name+'.png',v.preview],[name+'-mobile.png',v.mobilePreview]]){
   assert.ok((await readFile(path)).equals(await readFile(new URL(source,base))));
  }
 }
});
test('Reply formats keep paths local and leave real attachment actions to the host',()=>{
 const cli=(...args)=>{
  const run=spawnSync(process.execPath,[fileURLToPath(new URL('../scripts/find-ui.mjs',base)),'--reply',...args],{encoding:'utf8'});
  assert.equal(run.status,0,run.stderr);
  return run.stdout;
 };
 for(const channel of ['text','attachment','html','link']){
  const result=cli('S02','--caps='+channel,'--site=https://example.org/gallery-demo/');
  assert.doesNotMatch(result,/ui-library\/|file:\/\/|已附上|已发送|!\[/);
  assert.match(result,/NAV-SIDEBAR-002/);
  assert.equal(result.includes('https://'),channel==='link');
 }
 const inline=cli('导航菜单有哪些样式？','--caps=inline,local');
 assert.equal((inline.match(/!\[/g)||[]).length,4);
 assert.match(inline,/chat-desktop-2.png/);
 assert.match(inline,/library.html\)/);
 const compare=cli('对比 M04 和 M05 的手机效果','--caps=inline,local');
 assert.doesNotMatch(compare,/library\.html[?#]/);
 assert.match(compare,/M04 M05/);
 assert.doesNotMatch(cli('S02'),/!\[|ui-library\//);
});

test('Public gallery links are opt-in, preserve mobile order and respect offline mode',()=>{
 const run=(...args)=>{
  const result=spawnSync(process.execPath,[fileURLToPath(new URL('../scripts/find-ui.mjs',base)),...args],{encoding:'utf8',env:{...process.env,FDS_GALLERY_BASE:undefined}});
  assert.equal(result.status,0,result.stderr);
  return JSON.parse(result.stdout).display;
 };
 const query='私人需求 M04 M05 手机';
 const site='https://lgl127498.github.io/frontend-design-spec/gallery/';
 assert.equal(run(query,'--caps=link','--live').url,site+'?compare=M04,M05&device=mobile&live=1');
 assert.equal(run('弹窗','--caps=link','--live').url,site+'?live=1#modal');
 assert.equal(run(query,'--caps=local').url,undefined);
 assert.equal(run(query,'--caps=link','--site=https://example.org','--offline').url,undefined);
});
