import { cp, lstat, mkdir, mkdtemp, readFile, readdir, rm, utimes, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSite } from './ui/site.mjs';
import { checkLinks } from './validate.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
if (!/^\d+\.\d+\.\d+$/.test(pkg.version)) throw new Error('Expected a stable numeric version');
const prefix = `frontend-design-spec-v${pkg.version}`;
const output = join(root, 'dist');
const allowlist = ['README.md', 'README.en.md', 'LICENSE', 'THIRD_PARTY_NOTICES.md', 'CONTRIBUTING.md', 'CHANGELOG.md', 'package.json', '.gitignore', '.github', 'skills', 'docs', 'scripts', 'tests', 'examples', 'evaluations'];
const fixedTime = new Date('2026-01-01T00:00:00Z');
const scratch = await mkdtemp(join(tmpdir(), 'design-release-'));
const generated = [];

function run(command, args, cwd, input) {
  const result = spawnSync(command, args, { cwd, input, encoding: 'utf8', env: { ...process.env, TZ: 'UTC' }, maxBuffer: 16 * 1024 * 1024 });
  if (result.error || result.status !== 0) throw new Error(`${command} failed: ${result.error?.message || result.stderr || result.stdout}`);
  return result.stdout;
}
async function files(directory) {
  const result = [];
  for (const item of await readdir(directory, { withFileTypes: true })) {
    if (/^(?:\.git|\.agents|\.claude|\.codex|node_modules|dist|__MACOSX|\.DS_Store|\.env(?:\..*)?)$/.test(item.name) || /\.(?:log|pem|key)$/.test(item.name)) throw new Error('Excluded release entry: ' + item.name);
    const path = join(directory, item.name);
    if (item.isDirectory()) result.push(...await files(path));
    else if (item.isFile()) result.push(path);
    else throw new Error('Release entries must be regular files: ' + path);
  }
  return result.sort();
}
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

try {
  await mkdir(output, { recursive: true });
  const sourceName = `frontend-design-spec-${pkg.version}`;
  const source = join(scratch, 'source', sourceName);
  await mkdir(source, { recursive: true });
  for (const item of allowlist) {
    const path = join(root, item);
    if ((await lstat(path)).isSymbolicLink()) throw new Error('Allowlisted root cannot be a symlink: ' + item);
    await cp(path, join(source, item), { recursive: true });
  }
  const skillName = 'frontend-design-spec';
  const skill = join(scratch, 'skill', skillName);
  await cp(join(source, 'skills', skillName), skill, { recursive: true });
  // Validate the exact staged tree, rather than depending on the live checkout.
  run(process.execPath, ['scripts/validate.mjs'], source);
  const testFiles = (await readdir(join(source, 'tests'))).filter(name => name.endsWith('.test.mjs')).sort().map(name => 'tests/' + name);
  run(process.execPath, ['--test', ...testFiles], source);
  const siteName='site';
  const site=join(scratch,'gallery',siteName);
  await buildSite(site);
  const artifacts = [];
  for (const [kind, directory, name] of [['skill', skill, skillName], ['source', source, sourceName], ['site',site,siteName]]) {
    const paths = await files(directory);
    const manifest = [];
    for (const path of paths) {
      await utimes(path, fixedTime, fixedTime);
      manifest.push({ path: relative(directory, path).split('\\').join('/'), sha256: sha(await readFile(path)) });
    }
    const archiveName = `${prefix}-${kind}.zip`;
    const archive = join(scratch, archiveName);
    const archivePaths = manifest.map(item => name + '/' + item.path);
    run('zip', ['-X', '-q', archive, '-@'], dirname(directory), archivePaths.join('\n') + '\n');
    const extraction = join(scratch, 'extracted-' + kind);
    await mkdir(extraction);
    run('unzip', ['-q', archive, '-d', extraction], scratch);
    const restored = join(extraction, name);
    const restoredFiles = await files(restored);
    if (restoredFiles.length !== manifest.length) throw new Error('Extracted file count differs');
    for (const item of manifest) if (sha(await readFile(join(restored, item.path))) !== item.sha256) throw new Error('Extracted bytes differ: ' + item.path);
    if (kind === 'site') {
      for (const path of restoredFiles.filter(file=>file.endsWith('.html'))) {
        const broken=await checkLinks(path);
        if (broken.length) throw new Error('Site has missing resources: '+broken.join(', '));
      }
    }
    if (kind === 'skill') {
      for (const path of restoredFiles.filter(file => file.endsWith('.md'))) {
        const broken = await checkLinks(path);
        if (broken.length) throw new Error('Standalone Skill has missing resources: ' + broken.join(', '));
      }
    }
    if (kind === 'source') {
      run(process.execPath, ['scripts/validate.mjs'], restored);
      run(process.execPath, ['--test', ...testFiles], restored);
      for (const client of ['codex', 'claude']) {
        const project = join(scratch, 'install-' + client);
        await mkdir(project);
        const args = ['scripts/install-skill.mjs', '--client', client, '--project', project];
        const first = JSON.parse(run(process.execPath, args, restored));
        const repeat = JSON.parse(run(process.execPath, args, restored));
        if (first.status !== 'installed' || repeat.status !== 'already-installed') throw new Error('Clean install failed: ' + client);
      }
    }
    artifacts.push({ kind, filename: archiveName, bytes: (await readFile(archive)).length, sha256: sha(await readFile(archive)), files: manifest });
    generated.push(archiveName);
    await cp(archive, join(output, archiveName));
  }
  const checksumName = `${prefix}-SHA256SUMS.txt`;
  await writeFile(join(output, checksumName), artifacts.map(a => `${a.sha256}  ${a.filename}`).join('\n') + '\n');
  const manifestName = `${prefix}-manifest.json`;
  await writeFile(join(output, manifestName), JSON.stringify({ version: pkg.version, license: pkg.license, author: pkg.author, checks: ['static-site-links', 'staged-source-validation', 'staged-source-tests', 'extracted-byte-identity', 'standalone-skill-resource-links', 'extracted-source-validation', 'extracted-source-tests', 'clean-install-codex-and-claude', 'repeat-install-codex-and-claude'], artifacts }, null, 2) + '\n');
  console.log(JSON.stringify({ version: pkg.version, output, generated: [...generated, checksumName, manifestName], artifacts: artifacts.map(({files, ...item}) => ({ ...item, fileCount: files.length })) }, null, 2));
} finally { await rm(scratch, { recursive: true, force: true }); }
