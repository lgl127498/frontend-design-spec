import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { installSkill } from '../scripts/install-skill.mjs';

for(const client of ['codex','claude']) {
  test(client+' project layout installs a self-contained skill and safely repeats',async()=>{
    const project=await mkdtemp(resolve(tmpdir(),'frontend-spec-install-'));
    const result=await installSkill({client,project});
    assert.equal(result.status,'installed');
    const skill=await readFile(resolve(result.destination,'SKILL.md'),'utf8');
    assert.match(skill,/name: frontend-design-spec/);
    assert.ok((await readFile(resolve(result.destination,'references/review.md'),'utf8')).length>0);
    assert.equal((await installSkill({client,project})).status,'already-installed');
  });
}
test('installer refuses to overwrite a different existing skill',async()=>{
  const project=await mkdtemp(resolve(tmpdir(),'frontend-spec-preserve-'));
  const result=await installSkill({client:'codex',project});
  const target=resolve(result.destination,'SKILL.md');
  await writeFile(target,'User-owned custom skill\n');
  await assert.rejects(installSkill({client:'codex',project}),/preserved without overwrite/);
  assert.equal(await readFile(target,'utf8'),'User-owned custom skill\n');
});
