import { access, cp, lstat, mkdir, readFile, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = resolve(dirname(fileURLToPath(import.meta.url)), '../skills/frontend-design-spec');
const locations = { codex: '.agents/skills', claude: '.claude/skills' };

async function entries(directory) {
  const result = [];
  for (const item of await readdir(directory, {withFileTypes:true})) {
    if (item.isSymbolicLink()) throw new Error('Skill package must contain regular files, not symlinks');
    if (item.isDirectory()) {
      for (const child of await entries(resolve(directory,item.name))) result.push(item.name+'/'+child);
    } else if (item.isFile()) result.push(item.name);
  }
  return result.sort();
}

async function identical(destination) {
  const expected = await entries(source);
  const actual = await entries(destination);
  if (JSON.stringify(expected)!==JSON.stringify(actual)) return false;
  for (const file of expected) {
    if (!(await readFile(resolve(source,file))).equals(await readFile(resolve(destination,file)))) return false;
  }
  return true;
}

export async function installSkill({client,project}) {
  if (!Object.hasOwn(locations,client)) throw new Error('Use --client codex or --client claude');
  if (!project) throw new Error('A project path is required');
  const root = resolve(project);
  if (!(await lstat(root)).isDirectory()) throw new Error('Project must be an existing directory');
  const destination = resolve(root,locations[client],'frontend-design-spec');
  let exists = false;
  try { await lstat(destination); exists=true; } catch (error) { if(error.code!=='ENOENT') throw error; }
  if(exists) {
    if(await identical(destination)) return {status:'already-installed',client,destination};
    throw new Error('Existing skill differs; preserved without overwrite: '+destination);
  }
  await access(resolve(source,'SKILL.md'));
  await mkdir(dirname(destination),{recursive:true});
  await cp(source,destination,{recursive:true,force:false,errorOnExist:true});
  return {status:'installed',client,destination};
}

if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try {
    const args=process.argv.slice(2);
    if(args.length!==4 || args[0]!=='--client' || args[2]!=='--project') throw new Error('Usage: node scripts/install-skill.mjs --client codex|claude --project /path/to/project');
    console.log(JSON.stringify(await installSkill({client:args[1],project:args[3]}),null,2));
  } catch(error) { console.error(error.message); process.exitCode=1; }
}
