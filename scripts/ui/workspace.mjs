// One reference composition with shared data, rather than separate iframe demos.
import {sidebar} from './sidebar.mjs';
import {table,filter} from './data.mjs';
import {icon,drawerBrand,favicon} from './icons.mjs';

function connect(){
 const by=id=>document.getElementById(id);
 const form=document.querySelector('form'),q=form.elements.q,status=form.querySelector('select');
 const body=document.querySelector('tbody'),rows=Array.from(body.rows),all=by('all');
 const visible=()=>rows.filter(r=>!r.hidden);
 function update(){
  const active=visible(),checked=active.filter(r=>r.querySelector('input').checked);
  all.disabled=!active.length;
  all.indeterminate=checked.length>0&&checked.length<active.length;
  all.checked=!!active.length&&checked.length===active.length;
  by('picked').textContent='已选 '+checked.length+' / '+active.length;
  by('empty').hidden=!!active.length;
  by('total').textContent=active.length;
  by('amount').textContent='¥'+active.reduce((s,r)=>s+Number(r.dataset.value),0).toLocaleString('en-US');
  by('done').textContent=active.filter(r=>r.cells[4].textContent==='已完成').length;
 }
 function apply(){
  const term=q.value.trim().toLowerCase();
  rows.forEach(r=>{
   r.hidden=!r.cells[1].textContent.toLowerCase().includes(term)||Boolean(status.value&&r.cells[4].textContent!==status.value);
   if(r.hidden)r.querySelector('input').checked=false;
  });
  by('applied').textContent=(term||'全部项目')+' · '+(status.value||'全部状态');
  update();
 }
 form.onsubmit=e=>{e.preventDefault();apply()};
 form.querySelector('[type=button]').onclick=()=>{form.reset();apply();q.focus()};
 all.onchange=()=>{visible().forEach(r=>r.querySelector('input').checked=all.checked);update()};
 body.onchange=update;
 apply();
 const media=matchMedia('(max-width:560px)'),drawer=document.querySelector('dialog'),nav=document.querySelector('nav');
 const open=by('open'),toggle=by('expand');
 function layout(){
  if(!media.matches&&drawer.open)drawer.close();
  open.hidden=!media.matches;
  (media.matches?drawer:document.querySelector('aside')).append(nav);
 }
 layout();media.addEventListener('change',layout);
 open.onclick=()=>{drawer.showModal()};
 by('close').onclick=()=>drawer.close();
 toggle.onclick=()=>{
  const slim=nav.classList.toggle('slim');
  toggle.setAttribute('aria-expanded',String(!slim));
  toggle.setAttribute('aria-label',slim?'展开菜单':'收起菜单');
  toggle.querySelector('span').textContent=toggle.getAttribute('aria-label');
 };
 nav.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{
  nav.querySelectorAll('[aria-current]').forEach(x=>x.removeAttribute('aria-current'));
  b.setAttribute('aria-current','location');
  if(drawer.open)drawer.close();
  by(b.dataset.go).focus();by(b.dataset.go).scrollIntoView({block:'start'});
 });
}
export function workspace(items,css){
 const get=code=>items.find(v=>v.code===code);
 const s=get('S02'),d=get('D03'),f=get('F02');
 const rail=sidebar(s),list=table(d),filters=filter(f);
 const form=filters.html.match(/<form>[\s\S]*?<\/form>/)[0];
 const region=list.html.match(/<div role="region"[\s\S]*?<\/div>/)[0];
 const nav=rail.html.split('<button data-page')[0].replace('<nav ','<nav data-ui="'+s.id+'" ');
 return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">${favicon}<title>项目工作台 · 组合样件</title>
<style>
${css}
${rail.css}
${list.css}
${filters.css.replace('input{flex:1;width:140px}','form input{flex:1;width:140px;height:44px}')}
:root{--radius:14px;--bg:#f6f7ff}
main{max-width:1160px;margin-inline:auto;padding:36px;align-self:flex-start}
h1{font-size:26px}h2{font-size:18px}
main .box{border:1px solid var(--line);padding:20px}
#stats strong{font-size:clamp(20px,3vw,30px)}
#stats{display:grid;grid-template-columns:1fr 1fr 1fr}
#stats>div+div{border-left:1px solid var(--line);padding-left:24px}
#applied{overflow-wrap:anywhere;margin-top:10px}#picked{color:var(--brand)}
main #records{padding:0} #records input{width:17px;flex:none} #records th:first-child{width:56px}
@media(max-width:560px){#filters input{flex-basis:100%;width:100%}#records th:first-child{width:32px}}
#empty{padding:20px;text-align:center}
[tabindex]{scroll-margin-top:18px}
footer{margin:20px 0;color:var(--muted);font-size:13px;overflow-wrap:anywhere}
@media(max-width:720px){main{padding:16px}main .box{padding:14px}#stats{gap:12px;grid-template-columns:1fr 1.5fr 1fr}#stats>div+div{padding-left:6px}h1{font-size:20px}main #stats strong{font-size:18px}#stats small{font-size:12px}}
@media(max-width:360px){#stats{grid-template-columns:1fr 1fr}#stats>div:last-child{padding-left:0;border:none}}
</style></head><body>
${nav}${[['stats','项目概览','grid'],['filters','筛选项目','search'],['records','项目明细','file']].map(([id,label,ic],i)=>`<button data-go="${id}" aria-label="${label}" ${i?'':'aria-current="location"'}>${icon(ic)}<span>${label}</span></button>`).join('')}</nav></aside>
<main><div class="row spread"><div class="row"><button aria-label="打开菜单" id="open" class="close">${icon('menu')}</button><h1>项目工作台</h1></div><span class="pill">演示数据</span></div>
<div id="stats" tabindex="-1" class="box"><div><small>项目数</small><strong id="total"></strong></div><div><small>项目总额</small><strong id="amount"></strong></div><div><small>已完成</small><strong id="done"></strong></div></div>
<div class="box" data-ui="${f.id}" id="filters" tabindex="-1">${form}<p id="applied" role="status"></p></div>
<div class="box" id="records" data-ui="${d.id}" tabindex="-1"><header class="row spread"><h2>项目明细</h2><output id="picked"></output></header>${region}<p id="empty" hidden>没有匹配的项目，请重置筛选条件。</p></div>
<footer>${s.id}　/　${f.id}　/　${d.id}<br>仅选择当前可见行。筛选会移除隐藏行的勾选。</footer></main>
<dialog aria-label="工作区菜单"><div class="row spread">${drawerBrand}<button id="close" aria-label="关闭菜单">${icon('close')}</button></div></dialog>
<script>
(${list.run.toString()})();
(${connect.toString()})();
</script></body></html>`;
}
