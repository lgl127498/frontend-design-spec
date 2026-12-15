import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { installSkill } from '../scripts/install-skill.mjs';
import { pathToFileURL } from 'node:url';
import { docBlock } from '../skills/frontend-design-spec/scripts/embed-docs.mjs';
import { checkDelivery } from '../skills/frontend-design-spec/scripts/check-delivery.mjs';

test('Reader escapes markup, retains library navigation and detects stale embedded guidance', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'reader-'));
  t.after(() => rm(dir, {recursive:true,force:true}));
  const design = '# Design 1.0.0';
  const guide = '# Guide 1.0.0\n[Navigation](PREVIEW.html#sidebar)\n<script>bad()</script>';
  const block = docBlock(guide,design);
  assert.ok(!block.includes('<script>'));
  assert.ok(block.includes('href="PREVIEW.html#sidebar"'));
  await writeFile(join(dir,'DESIGN.md'),design);
  await writeFile(join(dir,'GUIDE.md'),guide);
  await writeFile(join(dir,'PREVIEW.html'),'<meta name="design-version" content="1.0.0">'+block);
  assert.equal((await checkDelivery(dir)).ok,true);
  await writeFile(join(dir,'GUIDE.md'),guide+'\nNew choices');
  assert.equal((await checkDelivery(dir)).ok,false);
});

test('Installed checker catches a stale guide, a mismatched theme, missing files, dependencies and broken JS', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'design-kit-'));
  t.after(() => rm(dir, {recursive: true, force: true}));
  const {destination} = await installSkill({client: 'codex', project: dir});
  const {checkDelivery} = await import(pathToFileURL(join(destination, 'scripts/check-delivery.mjs')));
  const write = (name, text) => writeFile(join(dir, name), text);
  await write('DESIGN.md', 'Version 1.0.0\n| `--accent` | `#183456` | Main |');
  await write('GUIDE.md', 'Version 1.0.0\n[Open](PREVIEW.html)');
  assert.equal((await checkDelivery(dir)).ok, false);
  const page = '<meta name="design-version" content="1.0.0"><style>:root{--accent:#183456}</style><script>throw Error("must not execute")</script>';
  await write('PREVIEW.html', page);
  const good = await checkDelivery(dir);
  assert.equal(good.ok, true);
  assert.equal(good.parameters, 1);
  assert.equal(good.scripts, 1);
  await write('GUIDE.md', 'Version 1.0.01');
  assert.equal((await checkDelivery(dir)).ok,false);
  await write('GUIDE.md', 'Version 1.0.0');
  for (const broken of [page.replace('#183456','#abcdef'),page+'<script src="https://invalid.example/app.js"></script>',page+'<script>let = ;</script>']) {
    await write('PREVIEW.html',broken);
    assert.equal((await checkDelivery(dir)).ok,false);
  }
});

test('Public example has a synchronized offline reader, working version and captured options', async()=>{
  const dir=new URL('../examples/04-live-set/',import.meta.url);
  const {fileURLToPath}=await import('node:url');
  const result=await checkDelivery(fileURLToPath(dir));
  assert.ok(result.ok,result.errors.join('\n'));
  assert.equal(result.parameters,5);
  assert.equal(result.scripts,1);
  const html=await readFile(new URL('PREVIEW.html',dir),'utf8');
  assert.equal((html.match(/data:image\/png;base64,iVBOR/g)||[]).length,2);
});
