import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { validate } from '../scripts/validate.mjs';

const require = createRequire(import.meta.url);
const orders = require('../examples/02-orders/orders.js');

test('Skill references, local entry and example resource paths resolve; scripts parse', async () => {
  const result = await validate();
  assert.equal(result.ok, true, result.errors.join('\n'));
});
test('Search is case-insensitive and intersects with status', () => {
  assert.equal(orders.filter(' LIN ', '').length, 4);
  const filtered = orders.filter('lin', '已发货');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].status, '已发货');
  assert.equal(orders.filter('ORD-1001', '')[0].buyer, 'Lin');
});
test('Paging clamps stale page after a filter and has a defined empty state', () => {
  assert.equal(orders.paginate(orders.orders, 3).items.length, 4);
  const result = orders.paginate(orders.filter('ORD-1001',''), 3);
  assert.equal(result.page, 1); assert.equal(result.pages, 1); assert.equal(result.items.length, 1);
  assert.deepEqual(orders.paginate([], 99), {items:[],page:1,pages:1});
});

test('Blind evaluation retains the original input, frozen skills and unedited outputs', async () => {
  const base = new URL('../evaluations/2026-12-11-upload/', import.meta.url);
  const manifest = JSON.parse(await readFile(new URL('manifest.json',base), 'utf8'));
  const artifacts = {
    'input.md':'input_sha256',
    'baseline-skill/SKILL.md':'baseline_skill_entry_sha256',
    'candidate-skill/SKILL.md':'candidate_skill_entry_sha256',
    'baseline-output.md':'baseline_output_sha256',
    'retest-output.md':'candidate_output_sha256',
    'final-skill/SKILL.md':'final_skill_entry_sha256',
    'final-output.md':'final_output_sha256',
    'rubric.md':'rubric_sha256',
    'reviewed-skill/SKILL.md':'reviewed_skill_entry_sha256',
    'reviewed-output.md':'reviewed_output_sha256'
  };
  for (const [file,key] of Object.entries(artifacts)) {
    const bytes = await readFile(new URL(file,base));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),manifest[key],file+' changed after evaluation');
  }
  assert.deepEqual(await readFile(new URL('anonymous-comparison/A.md',base)),await readFile(new URL('retest-output.md',base)));
  assert.deepEqual(await readFile(new URL('anonymous-comparison/B.md',base)),await readFile(new URL('baseline-output.md',base)));
});
