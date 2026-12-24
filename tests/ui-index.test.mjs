import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Script} from 'node:vm';
import {catalog,base,search,prompt,resolveIds} from '../skills/frontend-design-spec/scripts/find-ui.mjs';

const {groups,items}=await catalog();
const read=(path,encoding)=>readFile(new URL(path,base),encoding);

test('UI index and offline gallery include the same 100 references and 24 comparisons',async()=>{
  const snapshot=await read('catalog.js','utf8');
  assert.deepEqual(JSON.parse(snapshot.split('window.galleryData=')[1].trim().slice(0,-1)),{groups,items});
  assert.deepEqual(groups.map(g=>items.filter(v=>v.component===g.key).length),[8,6,4,5,3,3,2,4,4,4,4,4,5,4,4,4,4,4,4,4,4,4,4,4]);
  assert.equal(new Set(items.map(v=>v.id)).size,100);
  assert.equal(new Set(items.map(v=>v.code)).size,100);
  for(const g of groups){
    const png=await read(g.comparison);
    assert.equal(png.readUInt32BE(16),1160);
    assert.deepEqual(search(items,g.name),items.filter(x=>x.component===g.key));
  }
});
test('Every reference resolves to its own sample, prompt and two real PNG dimensions',async()=>{
  for(const v of items){
    assert.match(v.id,/^[A-Z]+-[A-Z]+-\d{3}$/);
    assert.deepEqual(search(items,v.id),[v]);
    assert.deepEqual(search(items,v.code),[v]);
    const source=await read(v.source,'utf8');
    const spec=await read(v.spec,'utf8');
    assert.ok(source.includes('data-ui="'+v.id+'"'));
    assert.ok(spec.includes(prompt([v],'edit')));
    const standalone=source.replace(/<link rel="icon" type="image\/svg\+xml" href="data:image\/svg\+xml;base64,[A-Za-z0-9+\/=]+">/,'');
    assert.doesNotMatch(standalone,/<(?:script|link|img|iframe)\b[^>]*(?:src|href)=|https?:\/\/|fetch\(/i);
    new Script(source.match(/<script>([\s\S]+?)<\/script>/)[1]);
    for(const [file,w,h] of [[v.preview,720,462],[v.mobilePreview,390,660]]){
      const buf=await read(file);
      assert.equal(buf.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
      assert.deepEqual([buf.readUInt32BE(16),buf.readUInt32BE(20)],[w,h]);
    }
  }
});
test('Alias, appearance, scene, problem and multi-ID routing',()=>{
  const codes=q=>search(items,q).map(v=>v.code);
  assert.equal(codes('侧边栏菜单有哪些样式').length,8);
  assert.equal(codes('sidebar').length,8);
  assert.deepEqual(codes('深色侧边栏'),['S08']);
  assert.deepEqual(codes('S2'),['S02']);
  assert.deepEqual(codes('左边的菜单太占地方'),['S02','S04']);
  assert.deepEqual(codes('医院管理系统'),['S02','S03']);
  assert.deepEqual(codes('手机弹窗'),['M04']);
  assert.deepEqual(codes('NAV-SIDEBAR-999'),[]);
  assert.deepEqual(resolveIds(items,'S02 NAV-SIDEBAR-999').unknown,['NAV-SIDEBAR-999']);
  assert.deepEqual(codes('未知样件'),[]);
  const chosen=search(items,'NAV-SIDEBAR-002 DATA-TABLE-003 FORM-FILTER-002');
  assert.equal(chosen.length,3);
  for(const mode of ['full','edit']){
    const text=prompt(chosen,mode);
    assert.ok(text.startsWith('$frontend-design-spec '+mode));
    assert.ok(chosen.every(v=>text.includes(v.id)));
  }
});
test('Composite example retains all three selected identities',async()=>{
  const html=await read('workspace.html','utf8');
  for(const v of search(items,'S02 D03 F02'))assert.ok(html.includes('data-ui="'+v.id+'"'));
  new Script(html.match(/<script>([\s\S]+?)<\/script>/)[1]);
});

test('The installed CLI works through a project skill symlink',async t=>{
  const {mkdtemp,symlink,rm}=await import('node:fs/promises');
  const {join}=await import('node:path');
  const {tmpdir}=await import('node:os');
  const {spawnSync}=await import('node:child_process');
  const dir=await mkdtemp(join(tmpdir(),'ui-lookup-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  await symlink(new URL('../',base),join(dir,'entry'),'dir');
  const cli=(name,...args)=>spawnSync(process.execPath,[join(dir,'entry/scripts',name+'.mjs'),...args],{encoding:'utf8'});
  const result=cli('find-ui','S02');
  assert.equal(result.status,0);
  assert.equal(JSON.parse(result.stdout).results[0].id,'NAV-SIDEBAR-002');
  const check=cli('check-delivery',dir);
  assert.equal(check.status,1);
  assert.equal(JSON.parse(check.stdout).errors.length,3);
});

test('LGL host icons, standalone favicons and sample branding stay in sync',async()=>{
  const svg=(await read('../assets/lgl.svg','utf8')).trim();
  const studio=await read('pages.html','utf8');
  assert.match(studio,/<title>Design Studio<\/title>/);
  assert.match(studio,/<div class="brand"><img[^>]+>Design Studio<\/div>/);
  assert.match(studio,/<meta property="og:title" content="Design Studio">/);
  assert.doesNotMatch(studio,/Tomorrow Wksp/);
  const host=await read('../agents/openai.yaml','utf8');
  assert.ok(host.includes('icon_large: "./assets/lgl.svg"'));
  assert.ok(host.includes('icon_small: "./assets/lgl.png"'));
  const png=await read('../assets/lgl.png');
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[400,400]);
  const encoded=Buffer.from(svg).toString('base64');
  const motion=await read('motion.html','utf8');
  assert.ok(motion.includes(svg));
  assert.ok(motion.includes('data:image/svg+xml;base64,'+encoded));
  for(const file of [...items.map(v=>v.source),'workspace.html']){
    const html=await read(file,'utf8');
    assert.ok(html.includes('data:image/svg+xml;base64,'+encoded),file);
    const gradients=[...html.matchAll(/<linearGradient id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(gradients).size,gradients.length,file);
    for(const [,ref] of html.matchAll(/fill="url\(#([^)]+)\)"/g))assert.ok(gradients.includes(ref),file);
    if(file==='workspace.html'||/\/(sidebar|modal|topbar|bottom|steps|notice)\//.test(file))assert.ok(html.includes('Tomorrow Wksp'),file);
  }
});

test('Broad menu questions show three navigation families, specific questions stay scoped',()=>{
  const navigation=items.filter(x=>['sidebar','topbar','bottom'].includes(x.component));
  for(const q of ['导航菜单有哪些样式？','导航菜单','请问导航栏有哪几种形式？','navigation menu']){
    assert.deepEqual(search(items,q),navigation);
  }
  for(const q of ['顶部导航菜单有哪些样式？','底部导航栏','横向菜单']){
    assert.deepEqual(search(items,q),items.filter(v=>v.component===(q.includes('底部')?'bottom':'topbar')));
  }
  assert.deepEqual(search(items,'有哪些组件？'),items);
  assert.deepEqual(search(items,'这个组件库里有哪些组件？'),items);
  assert.deepEqual(search(items,'手风琴菜单有哪些样式？'),items.filter(x=>x.component==='accordion'));
});

test('Catalog answers do not inherit an unrelated project in the working directory',async t=>{
  const {mkdtemp,mkdir,rm,writeFile}=await import('node:fs/promises');
  const {tmpdir}=await import('node:os');
  const {join}=await import('node:path');
  const {fileURLToPath}=await import('node:url');
  const {spawnSync}=await import('node:child_process');
  const cwd=await mkdtemp(join(tmpdir(),'ui-scope-'));
  t.after(()=>rm(cwd,{recursive:true,force:true}));
  const cli=fileURLToPath(new URL('../scripts/find-ui.mjs',base));
  function run(q){
    const result=spawnSync(process.execPath,[cli,q],{cwd,encoding:'utf8'});
    assert.equal(result.status,0,result.stderr);
    return JSON.parse(result.stdout);
  }
  const queries=['导航菜单有哪些样式？','有哪些组件？','S02'];
  const blank=queries.map(run);
  const example=join(cwd,'design-specs','demo-store');
  await mkdir(example,{recursive:true});
  await writeFile(join(example,'PREVIEW.html'),'<title>测试店铺</title><nav>本页默认使用 S0</nav>');
  const actual=queries.map(run);
  assert.deepEqual(actual,blank);
  const [nav,all,one]=actual;
  assert.equal(nav.results.length,16);
  assert.deepEqual([...new Set(nav.results.map(x=>x.component))],['sidebar','topbar','bottom']);
  assert.match(nav.coverage,/侧边栏/);
  assert.equal(all.groups.length,groups.length);
  assert.equal(all.total,items.length);
  assert.equal(one.results[0].id,'NAV-SIDEBAR-002');
});

test('Full names, component keys and device-specific family requests are unambiguous',()=>{
 for(const g of groups){
  const expected=items.filter(v=>v.component===g.key).map(v=>v.code);
  for(const q of [g.name,g.key,g.name+'有哪些样式？','手机'+g.name+'有哪些样式？'])assert.deepEqual(search(items,q).map(v=>v.code),expected,q);
 }
 for(const v of items)assert.equal(search(items,v.name)[0]?.id,v.id,v.name);
 for(const [q,codes] of [['多选',['R03','R04']],['折线图',['Q01']],['toast',['X01']],['骨架屏',['G01']],['日历',['Y01','Y02','Y03','Y04']],['顶部导航',['H01','H02','H03','H04']],['时间轴',['Z01','Z02','Z03','Z04']]]){
  assert.deepEqual(search(items,q).map(v=>v.code),codes,q);
 }
});
test('All 100 samples belong to one section and have direct, device-specific catalog links',async()=>{
 const {default:ui}=await import('../skills/frontend-design-spec/ui-library/search.js');
 const directory=await read('CATALOG.md','utf8');
 const keys=Object.values(ui.sections).flat();
 assert.deepEqual([...keys].sort(),groups.map(g=>g.key).sort());
 assert.deepEqual(Object.keys(ui.sections).map(q=>search(items,q).length),[32,27,21,20]);
 for(const v of items){
  for(const key of ['source','spec','preview','mobilePreview'])assert.ok(directory.includes(']('+v[key]+')'),v[key]);
  assert.ok(v.behavior&&v.tradeoff&&v.scene&&Object.keys(v.parameters).length,v.code);
 }
 for(const [term,code] of [['侧栏','S01'],['筛选','F01'],['checkbox','R03'],['图片上传','U02'],['选择日期范围','Y02'],['图标按钮','K03']])assert.equal(search(items,term)[0].code,code);
 assert.deepEqual(search(items,'时间选择器'),[]);
});
