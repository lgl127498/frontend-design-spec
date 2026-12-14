import {icon} from './icons.mjs';
function wireCrumb(){
 const nav=document.querySelector('nav'), title=document.querySelector('h1');
 const trigger=nav.querySelector('[aria-controls]'), menu=document.querySelector('#options');
 function toggle(show){
  if(!menu)return;
  menu.hidden=!show;
  trigger.setAttribute('aria-expanded',String(show));
 }
 if(trigger){
  trigger.onclick=()=>toggle(menu.hidden);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){toggle(false);trigger.focus()}});
  document.addEventListener('click',e=>{if(!trigger.contains(e.target)&&!menu.contains(e.target))toggle(false)});
 }
 const ancestors=[...nav.querySelectorAll('[data-level][data-to]')];
 nav.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>{
  if(b.hasAttribute('data-sibling')){
   trigger.querySelector('span').textContent=title.textContent=b.dataset.to;
   toggle(false);trigger.focus();return;
  }
  const level=Number(b.dataset.level);
  toggle(false);
  const separator=nav.querySelector('.separator').cloneNode(true);
  nav.replaceChildren();
  for(const button of ancestors){
   if(Number(button.dataset.level)<level)nav.append(button,separator.cloneNode(true));
  }
  const current=document.createElement('b');
  current.setAttribute('aria-current','page');
  current.textContent=title.textContent=b.dataset.to;
  nav.append(current);title.focus();
  document.querySelector('#reset').hidden=false;
 });
 document.querySelector('#reset').onclick=()=>location.reload();
}
export function breadcrumb(v){
 const n=+v.code.slice(1), names=['工作台','项目空间','品牌设计','春季企划'];
 const unit=(s,i)=>`<button data-to="${s}" data-level="${i}">${n===2?icon(i?'folder':'home'):''}${s}</button>`;
 const sep=i=>`<span class="separator" data-level="${i}" aria-hidden="true">${n===1?'/':icon('right')}</span>`;
 const more=`<div class="more" data-level="1"><button class="trigger" aria-label="查看隐藏层级" aria-controls="options" aria-expanded="false">•••</button><div id="options" hidden>${unit(names[1],1)}${unit(names[2],2)}</div></div>`;
 const last=n===4?`<div class="more" data-level="3"><button class="trigger" aria-controls="options" aria-expanded="false" aria-current="page"><span>春季企划</span>${icon('down')}</button><div id="options" hidden>${['春季企划','夏日画册','秋季企划'].map(s=>`<button data-sibling data-to="${s}">${s}</button>`).join('')}</div></div>`:'<b data-level="3" aria-current="page">春季企划</b>';
 return {css:`
[hidden]{display:none!important}nav{display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px;color:var(--muted);font-size:15px}
nav svg{width:16px}nav button{border-radius:6px;gap:6px}nav b{color:var(--ink)}
.separator{display:inline-flex;color:#8594ad}.separator svg{width:14px}
.more{position:relative}.trigger{background:var(--tint);color:var(--brand);padding:0 12px}
#options{position:absolute;z-index:1;background:white;box-shadow:0 8px 25px #15245024;border-radius:12px;border:1px solid var(--line);min-width:116px;padding:6px;top:calc(100% + 5px);right:0}
#options button{width:100%}
.box{min-height:262px}header{margin-top:18px;padding-top:20px;border-top:1px solid var(--line)}
h1{margin-bottom:16px}.file{padding:14px;background:#f7f9fd;border-radius:12px}
@media(max-width:560px){.box{min-height:370px}nav{position:relative;font-size:14px}.more{position:static}#options{left:0;right:auto}}
`,html:`<main class="box"><nav aria-label="当前位置">${unit(names[0],0)}${sep(1)}${n===3?more:unit(names[1],1)+sep(2)+unit(names[2],2)}${sep(3)}${last}</nav>
<header><div class="row spread"><h1 tabindex="-1">春季企划</h1><button id="reset" class="btn" hidden>返回示例</button></div>
<div class="file row"><span class="glyph">${icon('folder')}</span><div><b>共享文件</b><p>12 份文档</p></div></div></header></main>`,run:wireCrumb};
}

function wireAccordion(){
 const toggles=document.querySelectorAll('[aria-controls]');
 function set(button,expanded){
  button.setAttribute('aria-expanded',String(expanded));
  document.getElementById(button.getAttribute('aria-controls')).hidden=!expanded;
 }
 for(const b of toggles)b.onclick=()=>{
  const show=b.getAttribute('aria-expanded')!=='true';
  if(document.querySelector('[data-single]'))toggles.forEach(x=>set(x,false));
  set(b,show);
 };
}
export function accordion(v){
 const n=+v.code.slice(1);
 const data=[['邀请项目成员','在「成员」中选择邀请，填写同事的邮箱或复制邀请链接。','团队成员'],['设置访问权限','打开权限设置，选择可查看或可编辑，保存后生效。','仅查看'],['管理更新通知','进入通知设置，选择实时提醒或每日摘要。','每日摘要']];
 function item([label,text,summary],i,child=false){
  const open=i===0||n===2&&i===1||i===3;
  const inner=n===4&&i===0?item(['通过链接邀请',text],3,true)+item(['通过邮件邀请','输入邮箱后，选择要分配的角色。'],4,true):text;
  return `<div class="item"><h3><button aria-expanded="${open}" aria-controls="a${i}">${n===3?'<em>0'+(i+1)+'</em>':''}${label}${n===5?'<small>'+summary+'</small>':''}${icon('down')}</button></h3><div class="answer" id="a${i}" ${open?'':'hidden'}>${inner}</div></div>`;
 }
 return {css:`
.box{max-width:560px}.item{border-bottom:1px solid var(--line)}
h1{margin-bottom:12px}h3{font-size:16px}h3 button{width:100%;justify-content:start;text-align:left;font-weight:600;min-height:52px;padding:6px 0}
button svg{margin-left:auto}button[aria-expanded=true]{color:var(--brand)}button[aria-expanded=true] svg{transform:rotate(180deg)}
button small{margin-left:auto;font-weight:500;background:var(--tint);padding:3px 8px;border-radius:6px}
button small+svg{margin-left:2px}
.answer{font-size:15px;color:var(--muted);padding-bottom:16px}
em{font:600 14px ui-monospace,monospace;background:var(--tint);color:var(--brand);padding:6px;border-radius:8px;margin-right:4px}
.item .item{padding-left:16px;border:0;border-left:2px solid var(--line)}
.item .item button{font-size:15px}
${n===2?'.box{background:transparent;padding:0;border:none;box-shadow:none}.item{padding:0 16px;margin-top:10px;background:white;border-radius:14px;border:1px solid var(--line)}':''}
`,html:`<main class="box" ${n===1?'data-single':''}><h1>${n===3?'快速开始':n===5?'协作设置':'团队协作指南'}</h1>${data.map((d,i)=>item(d,i)).join('\n')}</main>`,run:wireAccordion};
}
