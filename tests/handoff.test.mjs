import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import kit from '../skills/frontend-design-spec/ui-library/page-kit.js';
import templates from '../skills/frontend-design-spec/ui-library/page-templates.js';
import handoff from '../skills/frontend-design-spec/ui-library/handoff.js';
import {pagePlan,exportBundle} from '../skills/frontend-design-spec/scripts/page-query.mjs';

test('Each scene and view generates the same three versioned files with safe user copy',()=>{
 for(const [key,options] of Object.entries(templates.variants)){
  for(const [variant,label] of Object.entries(options)){
   const scene=Object.hasOwn(templates.scenes,key)?key:'';
   const ids=Object.values(kit.resolve([scene?'PG01':key]));
   const files=handoff.create({ids,scene,variant,copy:{headline:'</script><img src=x onerror=alert(1)>'}});
   assert.deepEqual(Object.keys(files),['PREVIEW.html','DESIGN.md','GUIDE.md']);
   for(const s of Object.values(files)){
    assert.ok(s.includes('0.1.0')&&s.includes(label));
   }
   assert.ok(!files['PREVIEW.html'].includes('<img src=x'));
   assert.ok(files['GUIDE.md'].includes('$frontend-design-spec edit'));
  }
 }
});
test('ZIP is readable offline and never overwrites an existing handoff',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'handoff-'));
 try{
  const path=join(dir,'example.zip');
  const plan=pagePlan('PG02');
  await exportBundle(plan,path);
  assert.equal((await readFile(path)).readUInt32LE(0),0x04034b50);
  assert.match(execFileSync('unzip',['-p',path,'GUIDE.md'],{encoding:'utf8'}),/活动报名/);
  await assert.rejects(exportBundle(plan,path),/EEXIST/);
  await assert.rejects(exportBundle(pagePlan('PG02 PG03'),path),/一套/);
 }finally{await rm(dir,{recursive:true,force:true})}
});
