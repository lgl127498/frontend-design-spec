// Portable, offline comparison. No scripts or HTML from the inspected page.
import {readFile,writeFile} from 'node:fs/promises';
import {randomInt} from 'node:crypto';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const escape = s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
async function load(file) {
 const b=await readFile(file);
 if(b.length<33||b.subarray(0,16).toString('hex')!=='89504e470d0a1a0a0000000d49484452')throw Error('Expected PNG: '+file);
 return {w:b.readUInt32BE(16),h:b.readUInt32BE(20),url:'data:image/png;base64,'+b.toString('base64')};
}
export async function compare(input) {
 const {title,views,blind=false,proof=false}=JSON.parse(await readFile(input,'utf8'));
 if(!title||!Array.isArray(views)||!views.length)throw Error('Expected title and views');
 if(typeof blind!=='boolean')throw Error('Expected boolean blind');
 if(typeof proof!=='boolean')throw Error('Expected boolean proof');
 const proofControls=proof?`<nav aria-label="视觉校样"><button data-proof="small" aria-pressed="false">缩略</button><button data-proof="mono" aria-pressed="false">灰度</button></nav>`:'';
 const tabs=[], panels=[], originals=[];
 const names=blind?['A','B']:['原版','微调方案'];
 const ballot=blind?`<div class="ballot"><span>哪版看起来更自然？</span><nav aria-label="选择偏好"><button data-pick="A">选 A</button><button data-pick="B">选 B</button><button data-pick="tie">无偏好</button></nav><output aria-live="polite"></output><button id="next">下一组 →</button><button id="reveal">揭晓全部</button></div>`:'';

 const hasChanges=views.some(v=>v.changed);
 const changeSwitch=hasChanges?'<nav id="states" aria-label="画面状态"><button data-state="0" aria-pressed="true">初始</button><button data-state="1" aria-pressed="false">操作后</button></nav>':'';
 const hasDevices=views.some(v=>v.device);
 if(hasDevices&&views.some(v=>!v.device))throw Error('Specify a device for each view');
 const devices=[...new Set(views.map(v=>v.device))];
 const controls=hasDevices?'<nav aria-label="设备">'+devices.map((d,i)=>`<button aria-pressed="${!i}" data-device="${i}">${escape(d)}</button>`).join('')+'</nav>':'';
 for(const [i,v] of views.entries()){
  const [a,b]=await Promise.all([v.before,v.after].map(x=>load(resolve(dirname(input),x))));
  if(a.w!==b.w||a.h!==b.h)throw Error('Use matching viewport captures: '+v.label);
  tabs.push(`<button aria-pressed="${!i}" data-view="${i}" data-group="${devices.indexOf(v.device)}" ${v.device===devices[0]?'':'hidden'}>${escape(v.label)}</button>`);
  const original=blind?randomInt(2):0;
  originals.push(original);
  const pair=original?[b,a]:[a,b];
  const changed=[];
  if(hasChanges){
   if(!v.changed?.before||!v.changed.after)throw Error('Provide both changed captures in each view');
   for(const name of [v.changed.before,v.changed.after]){
    const img=await load(resolve(dirname(input),name));
    if(img.w!==a.w||img.h!==a.h)throw Error('Use matching viewport captures across states: '+v.label);
    changed.push(img);
   }
   if(original)changed.reverse();
  }
  panels.push(`<section ${i?'hidden':''}><div class="pair">${pair.map((x,j)=>`<figure><figcaption><span>${names[j]}</span> <small>${x.w} × ${x.h}</small></figcaption><img role="button" tabindex="0" aria-haspopup="dialog" title="查看原尺寸" width="${x.w}" height="${x.h}" alt="${escape(v.label)} ${names[j]}" style="--proof-width:${x.w/4}px" src="${x.url}"${hasChanges?' data-other="'+changed[j].url+'"':''}></figure>`).join('')}</div><p ${blind?'hidden':''}>${escape(v.note||'')}</p></section>`);
 }
 return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title>
<style>*{box-sizing:border-box}body{margin:0;padding:16px 3%;font:15px/1.6 system-ui;color:#22231f;background:#f3f3ef}header,nav,.pair,figcaption{display:flex;align-items:center;gap:12px;flex-wrap:wrap}header,figcaption{justify-content:space-between}h1{font-size:21px;margin:0}nav{gap:4px}button{border:0;font:inherit;cursor:pointer;color:inherit;padding:8px 12px;border-radius:7px;background:none}button[aria-pressed=true]{background:#252525;color:white}figure{margin:0;min-width:0}figcaption{padding:10px 0;font-weight:600}small{color:#605e58;font-weight:400}.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;max-width:1800px;margin:auto}img{width:auto;height:auto;display:block;max-width:100%;max-height:max(220px,calc(100svh - 230px));margin:auto;box-shadow:0 0 0 1px #dadad3}p{text-align:center;max-width:68ch;margin:16px auto}body[data-mode="1"] figure:last-child,body[data-mode="2"] figure:first-child{display:none}body:not([data-mode="0"]) .pair{grid-template-columns:1fr;max-width:1280px}@media(max-width:720px){.pair{grid-template-columns:1fr;gap:8px}header{gap:8px;position:sticky;top:0;background:#f3f3ef;padding:6px 0}button{font-size:14px;padding:8px}img{max-height:80svh}}.ballot{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;padding:8px 0;border-block:1px solid #deded8;margin-top:10px}.ballot nav{background:white;border-radius:7px}.ballot output{font-size:14px}#reveal{color:#235c55;text-decoration:underline}button:disabled{cursor:default}body:has(.ballot) img{max-height:max(240px,calc(100svh - 250px))}@media(max-width:720px){.ballot{gap:4px;font-size:14px}.ballot>span{width:100%;text-align:center}.ballot button{padding:6px 9px}body:has(.ballot) header{position:static}body:has(.ballot) img{max-height:max(240px,calc(100svh - 295px))}}.pair img{cursor:zoom-in}dialog{border:0;padding:0;color:inherit;max-width:96vw;max-height:96svh}dialog::backdrop{background:#181917bd}dialog form{position:sticky;top:0;left:0;background:#f3f3ef;text-align:right}body dialog#zoom img{max-width:none;max-height:none;cursor:zoom-out}body:has(dialog[open]){overflow:hidden}[hidden]{display:none!important}body.small .pair img{max-width:100%;width:var(--proof-width);max-height:32svh;object-fit:contain}body.mono .pair img,body.mono #zoom img{filter:grayscale(1)}</style>
<body data-mode="0"><header><h1>${escape(title)}</h1>${controls}<nav aria-label="场景">${tabs.join('')}</nav>${changeSwitch}${proofControls}<nav aria-label="显示方式"><button aria-pressed="true" data-mode="0">对照</button><button aria-pressed="false" data-mode="1">${names[0]}</button><button aria-pressed="false" data-mode="2">${names[1]}</button></nav></header>${ballot}<main>${panels.join('')}</main>
<dialog id="zoom" aria-label="原尺寸截图"><form method="dialog"><button>关闭 ×</button></form><img alt=""></dialog>
<script>let refresh=()=>{};
const zoom=document.querySelector('#zoom'), large=zoom.querySelector('img');
for(const img of document.querySelectorAll('.pair img')){
 img.onclick=()=>{large.src=img.src;large.alt=img.alt;zoom.showModal();zoom.scrollTo(0,0)};
 img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}};
}
large.onclick=()=>zoom.close();
document.querySelectorAll('header button').forEach(btn=>btn.onclick=()=>{
 if(btn.dataset.proof){
  btn.setAttribute('aria-pressed',String(document.body.classList.toggle(btn.dataset.proof)));
  return;
 }
 for(const b of btn.parentElement.children)b.setAttribute('aria-pressed',b===btn);
 if(btn.dataset.device!==undefined){
  const items=Array.from(document.querySelectorAll('[data-view]'));
  const old=items.find(b=>b.getAttribute('aria-pressed')==='true');
  for(const b of items)b.hidden=b.dataset.group!==btn.dataset.device;
  (items.find(b=>!b.hidden&&b.textContent===old.textContent)||items.find(b=>!b.hidden)).click();
 }
 else if(btn.dataset.view!==undefined)document.querySelectorAll('section').forEach((s,i)=>s.hidden=i!==Number(btn.dataset.view));
 else if(btn.dataset.state!==undefined){
  if((document.body.dataset.state||'0')!==btn.dataset.state){
   for(const img of document.querySelectorAll('.pair img[data-other]')){
    const next=img.dataset.other;
    img.dataset.other=img.getAttribute('src');
    img.src=next;
   }
   document.body.dataset.state=btn.dataset.state;
  }
 }
 else document.body.dataset.mode=btn.dataset.mode;
 refresh();window.scrollTo(0,0);
});
${blind?`
const panels=[...document.querySelectorAll('section')], tabs=[...document.querySelectorAll('[data-view]')];
const votes=new Map(), originals=${JSON.stringify(originals)};
const active=()=>panels.findIndex(s=>!s.hidden);
const picks=[...document.querySelectorAll('[data-pick]')], reveal=document.getElementById('reveal');
let revealed=false;
refresh=()=>{
 const i=active(),vote=votes.get(i);
 for(const b of picks)b.setAttribute('aria-pressed',String(b.dataset.pick===vote));
 document.querySelector('output').textContent=revealed?'已揭晓 · '+(vote==='tie'?'无偏好':vote?'已选 '+vote:'未选择'):votes.size+' / '+panels.length+' 已选';
};
for(const b of picks)b.onclick=()=>{votes.set(active(),b.dataset.pick);refresh()};
document.getElementById('next').onclick=()=>{
 const i=(active()+1)%panels.length;
 if(tabs[i].hidden)document.querySelector('[data-device="'+tabs[i].dataset.group+'"]').click();
 tabs[i].click();
};
reveal.onclick=()=>{
 revealed=true;
 panels.forEach((s,i)=>{
  s.querySelector('p').hidden=false;
  s.querySelectorAll('figcaption span').forEach((c,j)=>c.textContent+=j===originals[i]?' · 原版':' · 微调方案');
 });
 for(const b of picks)b.disabled=true;
 let baseline=0,trial=0,tied=0;
 for(const [i,v] of votes){
  if(v==='tie')tied++;
  else if(v==='AB'[originals[i]])baseline++;
  else trial++;
 }
 document.querySelector('.ballot>span').textContent='个人选择 · 原版 '+baseline+' / 微调 '+trial+' / 无偏好 '+tied+' / 未选 '+(panels.length-votes.size);
 reveal.hidden=true;
 refresh();
};
if(matchMedia('(max-width:720px)').matches)document.querySelector('button[data-mode="1"]').click();
refresh();`:''}</script></body></html>`;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const [input,out]=process.argv.slice(2);
 if(!input||!out)throw Error('Usage: node compare-ui.mjs views.json compare.html');
 await writeFile(out,await compare(input),{flag:'wx'});
}
