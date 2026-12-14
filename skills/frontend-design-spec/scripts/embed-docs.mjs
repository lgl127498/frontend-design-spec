import { existsSync, realpathSync } from 'node:fs';
// Offline reader snapshots for the Markdown subset used by this Skill.
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function inline(s){
  return escape(s)
    .replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(((?:PREVIEW\.html|DESIGN\.md|GUIDE\.md)(?:#[\w-]+)?)\)/g,'<a href="$2">$1</a>');
}
export function renderDoc(md){
  const out=[],lines=md.replace(/\r/g,'').split('\n');
  const cells=s=>s.trim().slice(1,-1).split('|').map(v=>inline(v.trim()));
  for(let i=0;i<lines.length;i++){
    const line=lines[i].trim();
    if(!line)continue;
    const h=line.match(/^(#{1,4})\s+(.+)/);
    if(h){const n=h[1].length;out.push('<h'+n+'>'+inline(h[2])+'</h'+n+'>');continue}
    if(line.startsWith('|')&&/^\s*\|\s*:?-{3}/.test(lines[i+1]||'')){
      out.push('<div class="scrolltable"><table><thead><tr><th>'+cells(line).join('</th><th>')+'</th></tr></thead><tbody>');
      i++;
      while(lines[i+1]?.trim().startsWith('|'))out.push('<tr><td>'+cells(lines[++i]).join('</td><td>')+'</td></tr>');
      out.push('</tbody></table></div>');continue;
    }
    if(line.startsWith('> ')){out.push('<blockquote>'+inline(line.slice(2))+'</blockquote>');continue}
    if(/^(- |\d+\. )/.test(line)){
      const tag=line.startsWith('- ')?'ul':'ol';
      const pattern=tag==='ul'?/^- /:/^\d+\. /;
      out.push('<'+tag+'>');
      do{out.push('<li>'+inline(lines[i].trim().replace(pattern,''))+'</li>');i++}while(pattern.test(lines[i]?.trim()||''));
      i--;out.push('</'+tag+'>');continue;
    }
    out.push('<p>'+inline(line)+'</p>');
  }
  return out.join('\n');
}
export function docBlock(guide,design){
  return '<!-- reader:start -->\n<template id="doc-guide">'+renderDoc(guide)+'</template>\n<template id="doc-design">'+renderDoc(design)+'</template>\n<!-- reader:end -->';
}
if(process.argv[1]&&existsSync(process.argv[1])&&realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
  const dir=resolve(process.argv[2]||'.');
  const [html,guide,design]=await Promise.all(['PREVIEW.html','GUIDE.md','DESIGN.md'].map(name=>readFile(resolve(dir,name),'utf8')));
  const region=/<!-- reader:start -->[\s\S]*?<!-- reader:end -->/g;
  if(html.match(region)?.length!==1)throw new Error('Expected exactly one reader:start / reader:end block');
  await writeFile(resolve(dir,'PREVIEW.html'),html.replace(region,()=>docBlock(guide,design)));
}
