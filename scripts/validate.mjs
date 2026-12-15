import { readFile, readdir, access, realpath, lstat } from 'node:fs/promises';
import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

export const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export async function walk(root) {
  const files = [];
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (entry.isDirectory()) files.push(...await walk(resolve(root, entry.name)));
    else if (entry.isFile()) files.push(resolve(root, entry.name));
  }
  return files;
}

export async function checkLinks(file) {
  const content = await readFile(file, 'utf8');
  const markdown = [...content.matchAll(/\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)].map(match => match[1]);
  const html = [...content.matchAll(/(?:src|href)="([^"]+)"/g)].map(match => match[1]);
  const failures = [];
  for (const link of file.endsWith('.md') ? markdown : html) {
    if (/^(?:[a-z]+:|#|\{\{)/i.test(link)) continue;
    const target = resolve(dirname(file), decodeURIComponent(link.split(/[?#]/)[0]));
    try { await access(target); } catch { failures.push(link); }
  }
  return failures;
}

// A source checkout need not install the Skill into its own host. If an entry
// is present, accept the canonical link or a complete, identical file install.
export async function checkLocalEntry(root) {
  const source = resolve(root, 'skills/frontend-design-spec');
  const entry = resolve(root, '.agents/skills/frontend-design-spec');
  try { await lstat(entry); }
  catch (error) { if (error.code === 'ENOENT') return 'not-installed'; throw error; }
  if (await realpath(entry) === await realpath(source)) return 'canonical-link';
  async function contents(directory) {
    const result = [];
    for (const item of await readdir(directory, { withFileTypes: true })) {
      if (item.isSymbolicLink()) throw new Error('Copied Skill contains a symlink');
      if (item.isDirectory()) for (const child of await contents(resolve(directory, item.name))) result.push(item.name + '/' + child);
      else if (item.isFile()) result.push(item.name);
      else throw new Error('Unsupported Skill entry');
    }
    return result.sort();
  }
  const expected = await contents(source), actual = await contents(entry);
  if (JSON.stringify(expected) !== JSON.stringify(actual)) throw new Error('Local Skill file list differs from canonical source');
  for (const file of expected) {
    if (!(await readFile(resolve(source, file))).equals(await readFile(resolve(entry, file)))) throw new Error('Local Skill differs: ' + file);
  }
  return 'identical-copy';
}

export async function validate(root = projectRoot) {
  const directories = ['skills/frontend-design-spec', 'examples', 'docs', 'scripts', 'tests', 'evaluations'];
  const files = (await Promise.all(directories.map(dir => walk(resolve(root, dir))))).flat();
  for (const file of ['README.md', 'README.en.md', 'CONTRIBUTING.md', 'CHANGELOG.md', 'THIRD_PARTY_NOTICES.md']) files.push(resolve(root, file));
  const errors = [];
  let linksChecked = 0, syntaxChecked = 0;
  for (const file of files) {
    if (/\.(?:md|html)$/.test(file)) {
      const broken = await checkLinks(file); linksChecked++;
      for (const link of broken) errors.push(`${relative(root, file)}: missing ${link}`);
    }
    if (/\.(?:js|mjs)$/.test(file)) {
      const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' }); syntaxChecked++;
      if (result.status !== 0) errors.push(`${relative(root,file)}: ${result.stderr}`);
    }
  }
  const skill = resolve(root, 'skills/frontend-design-spec');
  const text = await readFile(resolve(skill, 'SKILL.md'), 'utf8');
  if (!text.startsWith('---\n') || !/^name: frontend-design-spec$/m.test(text) || !/^description: .+/m.test(text)) errors.push('Invalid skill identity');
  let localEntry;
  try { localEntry = await checkLocalEntry(root); }
  catch (error) { errors.push('Invalid local Skill entry: ' + error.message); }
  return { ok: errors.length === 0, linksChecked, syntaxChecked, localEntry, errors };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = await validate();
  console.log(JSON.stringify(result, null, 2));
  process.exitCode = result.ok ? 0 : 1;
}
