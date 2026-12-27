import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {directions} from '../skills/frontend-design-spec/scripts/directions.mjs';
test('Portable directions preserve distinct documents, isolate user text and reject duplicates',async t=>{
 const dir=await mkdtemp(join(tmpdir(),'directions-'));
 t.after(()=>rm(dir,{recursive:true,force:true}));
 const cfg=join(dir,'items.json'),variants=[];
 const set=()=>writeFile(cfg,JSON.stringify({title:'<b>标题',variants}));
 for(const name of ['海','岛','<script>oops']){
  const file=variants.length+'.html';
  variants.push({name,file,note:'</span><b>oops'});
  await writeFile(join(dir,file),'<main>'+name+'</main>');
 }
 await set();
 const html=await directions(cfg);
 assert.doesNotMatch(html,/<b>标题|<script>oops|<b>oops/);
 assert.deepEqual([...html.matchAll(/;base64,([^"]+)/g)].map(m=>Buffer.from(m[1],'base64').toString()),variants.map(v=>'<main>'+v.name+'</main>'));
 variants[2].name='岛';await set();await assert.rejects(directions(cfg),/distinct/);
 variants[2].name='书';variants[2].file=variants[1].file;await set();await assert.rejects(directions(cfg),/duplicate/);
 variants.splice(1);await set();await assert.rejects(directions(cfg),/at least two/);
});
