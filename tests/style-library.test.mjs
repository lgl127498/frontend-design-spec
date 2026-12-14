import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('Every built-in option has a distinct offline PNG matching its preview dimensions', async () => {
  const html = await readFile(new URL('../skills/frontend-design-spec/assets/style-library.html', import.meta.url), 'utf8');
  const ids = Array.from(html.matchAll(/^\s*\['([SAL]\d+)',/gm), m => m[1]);
  const captures = JSON.parse(html.match(/const captures=(\{[\s\S]*?\});/)[1]);
  assert.equal(ids.length, 11);
  assert.deepEqual(Object.keys(captures).sort(), ids.sort());
  assert.equal(new Set(Object.values(captures)).size, ids.length);
  for (const [id, uri] of Object.entries(captures)) {
    assert.ok(uri.startsWith('data:image/png;base64,'), id);
    const png = Buffer.from(uri.split(',')[1], 'base64');
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', id);
    const sizes = {S: [610,410], A: [1440,785], L: [740,324]};
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], sizes[id[0]], id);
  }
});
