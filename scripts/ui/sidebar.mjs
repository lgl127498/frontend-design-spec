import {icon,studioName,drawerBrand} from './icons.mjs';

function wireSidebar(){
 const nav=document.querySelector('nav'), drawer=document.querySelector('dialog');
 const media=matchMedia('(max-width:560px)');
 const open=document.querySelector('#open');
 const toggle=document.querySelector('#expand');
 const isDrawer=nav.dataset.code==='S04';
 function layout(){
  const small=media.matches||isDrawer;
  open.hidden=!small;
  if(!small && drawer.open)drawer.close();
  (small?drawer:document.querySelector('aside')).append(nav);
  document.querySelector('aside').hidden=small;
 }
 layout();
 media.addEventListener('change',layout);
 open.onclick=()=>drawer.showModal();
 drawer.querySelector('button').onclick=()=>drawer.close();
 drawer.onclick=e=>{if(e.target===drawer&&e.clientX>drawer.getBoundingClientRect().right)drawer.close()};
 drawer.onclose=()=>{if(!open.hidden)open.focus()};
 if(isDrawer||media.matches){open.focus();open.click()}
 if(toggle)toggle.onclick=()=>{
  const slim=nav.classList.toggle('slim');
  toggle.setAttribute('aria-expanded',String(!slim));
  toggle.setAttribute('aria-label',slim?'展开菜单':'收起菜单');
  toggle.querySelector('span').textContent=toggle.getAttribute('aria-label');
 };
 for(const group of nav.querySelectorAll('[aria-controls]')){
  group.onclick=()=>{
   const region=document.getElementById(group.getAttribute('aria-controls'));
   region.hidden=!region.hidden;
   group.setAttribute('aria-expanded',String(!region.hidden));
  };
 }
 const all=nav.querySelectorAll('[data-page]');
 for(const b of all)b.onclick=()=>{
  all.forEach(x=>x.removeAttribute('aria-current'));
  b.setAttribute('aria-current','page');
  document.querySelector('h1').textContent=b.getAttribute('aria-label');
  if(drawer.open)drawer.close();
 };
 const workspaces=nav.querySelectorAll('[data-space]');
 for(const tab of workspaces)tab.onclick=()=>{
  workspaces.forEach(x=>x.setAttribute('aria-pressed',String(x===tab)));
  for(const region of nav.querySelectorAll('section'))region.hidden=region.id!==tab.dataset.space;
  document.getElementById(tab.dataset.space).querySelector('button').click();
 };
}

export function sidebar(v){
 const n=Number(v.code.slice(1));
 const links=(labels,icons)=>labels.split(' ').map((name,i)=>`<button data-page aria-label="${name}" ${name==='项目总览'?'aria-current="page"':''}>${icon(icons.split(' ')[i])}<span>${name}</span></button>`).join('\n');
 const first=links('项目总览 任务清单 进度分析','grid file chart');
 const second=links('共享文件 团队成员','folder user');
 const group=(name,id,body)=>`<button class="group" aria-expanded="true" aria-controls="${id}">${name}${icon('down')}</button><div id="${id}">${body}</div>`;
 let list=first+second;
 if(n===2)list=`<button id="expand" aria-label="展开菜单" aria-expanded="false">${icon('rail')}<span>展开菜单</span></button>`+list;
 if(n===3)list=group('工作台','work',first)+group('协作','team',second);
 if(n===5)list=`<div class="spaces"><button aria-pressed="true" aria-label="项目" data-space="work">${icon('grid')}</button><button aria-pressed="false" aria-label="协作" data-space="team">${icon('user')}</button></div><section id="work"><strong>项目中心</strong>${first}</section><section id="team" hidden><strong>团队协作</strong>${second}</section>`;
 if(n===7)list=group('设计团队','root',group('春季企划','work',first)+second);
 const branding=`<div class="brand">${icon('logo')}<span>${studioName}</span></div>`;
 const params=v.parameters;
 return {css:`
:root{--side-width:${params.expanded||params.width};--rail:64px;--side-row:42px}
body{display:flex;padding:0;align-items:stretch;justify-content:start}
[hidden]{display:none!important}
aside{flex:none;position:relative;z-index:2;display:flex}
nav{color:var(--sidebar-text);background:var(--sidebar-bg);width:var(--side-width);padding:14px 10px;border-right:1px solid var(--line)}
nav button,.brand{display:flex;gap:12px;align-items:center;justify-content:start;width:100%;padding:0 12px;border-radius:9px;min-height:var(--side-row);margin-bottom:5px;text-align:left;position:relative;font-weight:500}
.brand{color:var(--ink);font-size:14px;letter-spacing:-.03em;gap:8px;padding-inline:6px;white-space:nowrap;min-height:46px;font-weight:700;margin-bottom:16px}
.brand .lgl,.drawer-brand .lgl{width:32px;height:32px}
.drawer-brand{font-size:14px;white-space:nowrap;display:flex;align-items:center;gap:10px}
[data-code=S08] .lgl{outline:1px solid #ffffff45;border-radius:8px}
nav button:hover,nav [aria-current],nav [aria-pressed=true]{color:var(--selected);background:var(--active)}
nav [aria-current]{font-weight:650}
nav .group{justify-content:space-between;font-size:13px;margin:8px 0 2px;min-height:34px}
.group svg{width:16px}.group[aria-expanded=false] svg{transform:rotate(-90deg)}
aside .slim{width:var(--rail);padding-inline:10px}
aside .slim :is(button,.brand){justify-content:center;padding:0}
aside .slim span{position:absolute;display:none;left:calc(100% + 12px);top:3px;white-space:nowrap;border-radius:7px;background:#14213a;color:white;font-size:14px;padding:6px 10px;box-shadow:var(--shadow)}
aside .slim button:is(:hover,:focus-visible) span{display:block}
#expand{margin-bottom:10px}
#expand[aria-expanded=true] svg{transform:rotate(180deg)}
nav[data-code=S05]{display:flex;gap:8px;padding:0 8px 0 0}
.spaces{background:#182338;padding:16px 6px;width:56px;color:#dfe9ff;flex:none}
.spaces button{justify-content:center;padding:0}
section{flex:1}section strong{display:block;padding:24px 12px}
aside [data-code=S06]{border:0;border-radius:22px;padding-block:10px;margin:18px 0 18px 14px;align-self:flex-start;box-shadow:0 6px 16px #2439581a}
#root,#root #work{padding-left:16px;border-left:1px solid var(--line)}
#root button{padding-inline:8px;gap:8px}
[data-code=S08]{--sidebar-bg:#182338;--sidebar-text:#dce5f7;--active:#594ce6;--selected:#fff;--ink:#fff;border:none}
dialog{margin:0;height:100dvh;width:min(248px,86vw);max-width:none;max-height:none;border-radius:0 18px 18px 0}
dialog nav{width:100%;border:none;min-height:calc(100% - 62px)}
dialog :is(.brand,#expand){display:none}
dialog .row{padding:10px 12px 4px 20px}
main{padding:26px;min-width:0;flex:1}
main .row{flex-wrap:wrap}main .box{padding:18px;margin-top:18px;width:100%;border:0}
main strong{font-size:28px;font-variant-numeric:tabular-nums}
main small{display:block;margin-bottom:4px}
.bars{height:94px;display:flex;gap:4%;align-items:end;margin-top:12px;background:repeating-linear-gradient(0deg,#ececf8 0 1px,transparent 1px 30px)}
.bars i{background:#c1c5ff;flex:1;border-radius:4px 4px 0 0}.bars i:last-child{background:var(--brand)}
@media(max-width:560px){main{padding:16px}nav button,nav .group{min-height:44px}main strong{font-size:22px}}
`,
 html:`<aside><nav data-code="${v.code}" class="${[2,6].includes(n)?'slim':''}" aria-label="工作区">${[5,6].includes(n)?'':branding}${list}</nav></aside>
<main><div class="row"><button id="open" aria-label="打开菜单" aria-haspopup="dialog" class="close">${icon('menu')}</button><h1>项目总览</h1></div>
<div class="box row spread"><div><small>本周任务</small><strong>128</strong></div><div><small>已完成</small><strong>96</strong></div><div><small>完成率</small><strong>75%</strong></div></div>
<div class="box"><b>近两周交付</b><div class="bars" role="img" aria-label="每日交付总体增长">${[26,38,21,45,52,44,67,54,76,69,84,96].map(h=>'<i style="height:'+h+'%"></i>').join('')}</div></div></main>
<dialog aria-label="工作区菜单"><div class="row spread">${drawerBrand}<button class="close" aria-label="关闭菜单">${icon('close')}</button></div></dialog>`,run:wireSidebar};
}
