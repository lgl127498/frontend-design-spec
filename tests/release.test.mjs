import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, cp, writeFile, readFile, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkLocalEntry, projectRoot } from '../scripts/validate.mjs';

test('A clean source tree validates without a host install; copied, linked and modified installs are distinguished', async () => {
  const root = await mkdtemp(join(tmpdir(), 'design-release-entry-'));
  try {
    const source = join(root, 'skills/frontend-design-spec');
    await cp(join(projectRoot, 'skills/frontend-design-spec'), source, { recursive: true });
    assert.equal(await checkLocalEntry(root), 'not-installed');
    const entry = join(root, '.agents/skills/frontend-design-spec');
    await cp(source, entry, { recursive: true });
    assert.equal(await checkLocalEntry(root), 'identical-copy');
    await writeFile(join(entry, 'SKILL.md'), 'different');
    await assert.rejects(checkLocalEntry(root), /differs/);
    await rm(entry, { recursive: true });
    await symlink('../../skills/frontend-design-spec', entry);
    assert.equal(await checkLocalEntry(root), 'canonical-link');
    await rm(entry);
    await symlink('../../missing', entry);
    await assert.rejects(checkLocalEntry(root));
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('Release license and version agree with the standalone Skill', async () => {
  const read = file => readFile(join(projectRoot, file), 'utf8');
  const pkg = JSON.parse(await read('package.json'));
  const entry = await read('skills/frontend-design-spec/SKILL.md');
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.author, 'linguoliang');
  assert.match(entry, new RegExp('version: "' + pkg.version.replaceAll('.', '\\.') + '"'));
  assert.match(entry, /^license: MIT$/m);
  assert.equal(await read('LICENSE'), await read('skills/frontend-design-spec/LICENSE'));
});
