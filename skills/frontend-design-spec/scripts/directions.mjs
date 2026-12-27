// Bundle locally authored, self-contained HTML alternatives. No runtime server.
import {readFile,writeFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const esc=value=>String(value).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export async function directions(config){
  const {title,variants,version='0.1.0'}=JSON.parse(await readFile(config,'utf8'));
  if(typeof title!=='string'||!title.trim()||!Array.isArray(variants)||variants.length<2) throw Error('Expected title and at least two variants');
  if(!/^\d+\.\d+\.\d+$/.test(version))throw Error('Expected numeric version');
  const names=new Set(),pages=new Set(),tabs=[],notes=[],frames=[];
  for(const [i,v] of variants.entries()){
    if(!v||typeof v.name!=='string'||!v.name.trim()||names.has(v.name.trim())||!(/\.html?$/i.test(v.file)))throw Error('Expected distinct names and local HTML files');
    names.add(v.name.trim());
    const page=(await readFile(resolve(dirname(config),v.file),'utf8')).trim();
    if(!page||pages.has(page))throw Error('Empty or duplicate HTML');
    pages.add(page);
    const name=esc(v.name);
    tabs.push(`<button aria-pressed="${i===0}" aria-controls="v${i}">${name}</button>`);
    notes.push(`<span ${i?'hidden':''}>${esc(v.note||'')}</span>`);
    frames.push(`<iframe id="v${i}" title="${name}" sandbox="allow-scripts" referrerpolicy="no-referrer" ${i?'hidden':''} src="data:text/html;charset=utf-8;base64,${Buffer.from(page).toString('base64')}"></iframe>`);
  }
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="design-version" content="${version}"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<style>
*{box-sizing:border-box}body{margin:0;display:grid;grid-template-rows:auto 1fr;height:100vh;height:100dvh;min-height:360px;background:#eeeeeb;color:#202123;font:14px/1.5 system-ui,sans-serif}
header{display:flex;gap:10px 18px;align-items:center;flex-wrap:wrap;padding:10px 2vw;border-bottom:1px solid #dcdedc;background:white}
strong{font-size:16px;overflow-wrap:anywhere}nav{display:flex;gap:4px;flex-wrap:wrap}button{font:inherit;border:1px solid #dadbd6;border-radius:7px;background:white;color:inherit;padding:8px 12px;min-height:40px;cursor:pointer;overflow-wrap:anywhere}
button[aria-pressed=true]{color:white;background:#222527;border-color:#222527}button:focus-visible{outline:3px solid #2a6bce;outline-offset:1px}
aside{margin-left:auto;color:#565958;font-size:13px}div{max-width:100%;overflow-wrap:anywhere}
main{min-height:0}iframe{display:block;height:100%;width:100%;border:none;background:white;margin:auto}main.phone iframe{max-width:390px}
[hidden]{display:none!important}@media(max-width:520px){header{gap:6px;padding:8px 10px}strong{font-size:14px}button{padding:6px 9px}aside{font-size:12px}#size{display:none}div{width:100%;font-size:13px}}
</style></head><body><header><strong>${esc(title)}</strong><nav aria-label="设计方向">${tabs.join('')}</nav><div role="status">${notes.join('')}</div><aside>各版独立试用，刷新后重置</aside><button id="size" aria-pressed="false">手机宽度</button></header>
<main>${frames.join('')}</main><script>
const buttons=document.querySelectorAll('nav button'),frames=document.querySelectorAll('iframe'),notes=document.querySelectorAll('div span');
buttons.forEach((b,i)=>b.onclick=()=>buttons.forEach((x,j)=>{
 x.setAttribute('aria-pressed',String(i===j));frames[j].hidden=notes[j].hidden=i!==j;
}));
const size=document.getElementById('size');
size.onclick=()=>size.setAttribute('aria-pressed',String(document.querySelector('main').classList.toggle('phone')));
</script></body></html>`;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const [config,out]=process.argv.slice(2);
 if(!config||!out)throw Error('Usage: node directions.mjs variants.json PREVIEW.html');
 await writeFile(out,await directions(config),{flag:'wx'});
}
