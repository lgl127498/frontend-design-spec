import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

test('Fresh simple-task CLI artifacts retain source bytes and disclose display normalization',async()=>{
  const base=new URL('../evaluations/2026-12-14-font-size/',import.meta.url);
  const manifest=JSON.parse(await readFile(new URL('manifest.json',base),'utf8'));
  const expected={
    'input.md':'inputSha256',
    'reader.css':'styleSha256',
    'raw-output.txt':'rawOutputSha256',
    'skill-snapshot/SKILL.md':'skillEntrySha256'
  };
  for(const [file,key] of Object.entries(expected)) {
    const bytes=await readFile(new URL(file,base));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),manifest[key],file);
  }
  const raw=await readFile(new URL('raw-output.txt',base),'utf8');
  assert.equal(Array.from(raw).length,manifest.rawOutputCharacters);
  const normalized=raw.replaceAll('/private/tmp/frontend-design-simple.IXMBww/input.md','input.md').replaceAll('/private/tmp/frontend-design-simple.IXMBww/reader.css:1','reader.css');
  assert.equal((await readFile(new URL('output.md',base),'utf8')).trimEnd(),normalized.trimEnd());
});
