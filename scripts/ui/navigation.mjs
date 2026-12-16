import {icon,action,sample,output,records,tiles} from './kit.mjs';

import {studioName} from './icons.mjs';

function navigate(){
 const buttons=[...document.querySelectorAll('[data-page]')];
 const more=document.querySelector('#more'),panel=document.querySelector('#panel');
 const heading=document.querySelector('h1');
 function close(){if(panel){panel.hidden=true;more.setAttribute('aria-expanded','false')}}
 function activate(b){
  buttons.forEach(el=>el.removeAttribute('aria-current'));b.setAttribute('aria-current','page');
  heading.textContent=b.dataset.page;
  document.querySelector('#desc').textContent=['灵感收集与近期作品','正在协作的设计任务','已收藏的设计素材','个人资料与偏好'][buttons.indexOf(b)];
  if(panel){close();more.classList.toggle('current',panel.contains(b));if(panel.contains(b))more.focus()}
 }
 buttons.forEach(b=>b.onclick=()=>activate(b));
 if(more){
  more.onclick=()=>{panel.hidden=!panel.hidden;more.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)panel.querySelector('button').focus()};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();more.focus()}});
  document.addEventListener('click',e=>{if(!e.target.closest('.more'))close()});
  document.addEventListener('focusin',e=>{if(!e.target.closest('.more'))close()});
 }
 const range=document.querySelectorAll('[data-scope]');
 range.forEach((b,i)=>b.onclick=()=>{
  range.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  document.querySelector('#collection').textContent=['全部作品','团队共享','我的草稿'][i];
  document.querySelector('#work').textContent=['海岸线 · 夏日画册','山间 · 品牌手册','风的形状 · 初稿'][i];
 });
 const create=document.querySelector('#create');
 if(create){
  const dlg=document.querySelector('dialog');
  create.onclick=()=>dlg.showModal();
  dlg.onclose=()=>{if(dlg.returnValue==='new')document.querySelector('#work').textContent='未命名作品 · 新草稿';dlg.returnValue='';create.focus()};
 }
}
function navigation(v){
 const bottom=v.component==='bottom',n=+v.code.slice(1);
 const links=['首页','项目','收藏','我的'].map((name,i)=>`<button data-page="${name}" aria-label="${name}" ${i?'':'aria-current="page"'}>${bottom?icon(['home','grid','folder','user'][i]):''}<span>${name}</span></button>`);
 if(bottom&&n===3)links.splice(2,0,action(icon('new')+'<span class="sr">新建作品</span>','create','primary'));
 if(!bottom&&n===4)links.splice(2,2,`<div class="more"><button id="more" aria-expanded="true" aria-controls="panel">更多 ${icon('down')}</button><div id="panel">${links.slice(2).join('')}</div></div>`);
 const brand=`<strong class="brand">${icon('logo')}${studioName}</strong>`;
 const scope=!bottom&&n===3?'<div class="wrap scopes">'+['全部','团队','草稿'].map((x,i)=>`<button data-scope aria-pressed="${!i}">${x}</button>`).join('')+'</div>':'';
 const nav=`<nav aria-label="主导航" class="${bottom?'bottom':'top'} n${n}">${bottom?'':brand}<div class="links">${links.join('')}</div></nav>`;
 return sample(v,`${bottom?brand:nav}${scope}<section class="stack"><div class="row spread"><h1 aria-live="polite">首页</h1><small id="desc">灵感收集与近期作品</small></div>
 <div class="art"><span id="collection">全部作品</span><b id="work">海岸线 · 夏日画册</b></div>
 <div class="row spread"><b>最近编辑</b><small>今天 14:30</small></div></section>
 ${bottom?nav:''}${bottom&&n===3?'<dialog><form method="dialog" class="stack"><h2>新建作品</h2><div class="row"><button value="cancel">取消</button><button class="btn primary" value="new">创建草稿</button></div></form></dialog>':''}`,`
 body{padding:0;place-items:start center;background:var(--soft)}
 .box{width:100%;border:0;border-radius:0;padding:0;background:none;gap:0}
 nav,.links,.brand{display:flex;align-items:center}.brand{gap:9px;font-size:17px;white-space:nowrap}.brand svg{width:30px;height:30px}
 .box>.brand{padding:18px 6% 0}
 .top{padding:12px 5%;background:white;justify-content:space-between;flex-wrap:wrap;gap:8px;border-bottom:1px solid var(--line)}
 .top .links{gap:6px}.top .links>button{min-width:48px}.links button{color:var(--muted)}
 .links [aria-current],.links .current{color:var(--brand);background:var(--tint)}
 .top.n1 [aria-current]{background:none;border-radius:0;box-shadow:inset 0 -3px var(--brand)}
 .top.n2 .links{background:var(--soft);border-radius:32px;padding:4px}
 .top.n2 button{border-radius:24px;padding:6px 14px}
 .top.n2 [aria-current]{background:var(--brand);color:white}
 .top.n3{background:#202347;color:white}.top.n3 button{color:#ced1ff}.top.n3 [aria-current]{color:white;background:#5348e1}
 .scopes{background:white;padding:4px 5%}.scopes button{padding:6px 16px}
 .more{position:relative}#panel{position:absolute;z-index:1;top:48px;right:0;background:white;padding:6px;box-shadow:0 8px 25px #15244824;width:164px;border:1px solid var(--line);border-radius:14px}
 #panel button{width:100%;justify-content:start}
 section{padding:24px 6% 24px}.box:has(.bottom) section{padding-bottom:110px}.art{display:grid;align-content:end;gap:8px;border-radius:20px;height:168px;padding:20px;color:white;background:radial-gradient(ellipse at 89% 102%,#30378f 0 33%,transparent 33.5%),radial-gradient(circle at 75% 42%,#ffde9c 0 10%,transparent 10.4%),linear-gradient(128deg,#35308c 8%,#756df2 54%,#ff9981)}
 .art b{font-size:22px}.art span{font-size:13px}
 .bottom{position:fixed;inset:auto 0 0;background:white;box-shadow:0 -1px 0 var(--line);padding:8px 8px calc(8px + env(safe-area-inset-bottom))}
 .bottom .links{width:100%;justify-content:space-around}
 .bottom button{font-size:13px;gap:2px;flex-direction:column;min-width:46px}.bottom svg{width:22px;height:22px}
 .bottom.n1 [aria-current]{background:none;box-shadow:0 -3px var(--brand);border-radius:0}
 .bottom.n2{margin:0 auto 16px;bottom:env(safe-area-inset-bottom);width:min(90%,480px);background:#1e2242;border-radius:28px;box-shadow:0 12px 24px #22245630}
 .bottom.n2 button{color:#ccd1ec}.bottom.n2 [aria-current]{color:white;background:#564cda;border-radius:22px}
 #create{border-radius:50%;width:52px;height:52px;color:white;transform:translateY(-12px);box-shadow:0 0 0 6px white,0 6px 20px #4443d14d}
 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
 .bottom.n4 button{flex-direction:row;padding:0 14px;gap:6px;height:48px;border-radius:26px}
 .bottom.n4 button:not([aria-current]) span{display:none}
 dialog{padding:22px}
 @media(max-width:540px){.top .links{width:100%;justify-content:space-between;gap:0}.top.n2 button{padding:6px 10px}.art{height:200px}section{padding-top:20px}}
 `,navigate);
}

export const topbar=navigation,bottom=navigation;
export function tabs(v){
 const n=+v.code.slice(1);
 const labels=['进行中','待审核','已交付'];
 const rows=[records.slice(0,3),records.slice(3,5),records.slice(5,6)];
 return sample(v,`<h1>我的项目</h1><div class="layout"><div role="tablist" aria-label="项目状态">${labels.map((label,i)=>`<button role="tab" id="tab${i}" aria-controls="view${i}" aria-selected="${!i}" tabindex="${i?-1:0}">${label}${n===3?'<span>'+rows[i].length+'</span>':''}</button>`).join('')}</div>
 <div class="panels">${rows.map((group,i)=>`<section role="tabpanel" id="view${i}" aria-labelledby="tab${i}" tabindex="0" ${i?'hidden':''}>${tiles(group)}</section>`).join('')}</div></div>`,`
 .layout{display:grid;gap:16px;min-height:246px;align-content:start}
 [role=tablist]{display:flex;gap:6px;border-bottom:1px solid var(--line)}
 [role=tab]{flex:1;padding:8px 4px;color:var(--muted);gap:4px;white-space:nowrap}
 [role=tab][aria-selected=true]{color:var(--brand);font-weight:700}
 [data-variant="1"] [aria-selected=true]{border-radius:0;box-shadow:inset 0 -3px var(--brand)}
 [data-variant="2"] [role=tablist]{padding:4px;background:#eef0fa;border-radius:12px}
 [data-variant="2"] [aria-selected=true]{background:white;box-shadow:0 2px 5px #16244213}
 [data-variant="3"] [role=tablist]{border:none}
 [data-variant="3"] button{border-radius:22px;background:var(--soft);font-size:14px}
 [data-variant="3"] [aria-selected=true]{background:var(--brand);color:white}
 [role=tab] span{font-size:12px;background:#8189c325;padding:1px 5px;border-radius:10px}
 [data-variant="4"] [role=tablist]{border:none}
 [data-variant="4"] [aria-selected=true]{background:var(--tint)}
 @media(min-width:561px){[data-variant="4"] .layout{grid-template-columns:120px 1fr}
 [data-variant="4"] [role=tablist]{flex-direction:column;align-self:start}}
 `,function(){
 const list=document.querySelector('[role=tablist]'),tabs=[...list.children];
 const media=matchMedia('(min-width:561px)');
 const orient=()=>list.setAttribute('aria-orientation',media.matches&&document.querySelector('main').dataset.variant==='4'?'vertical':'horizontal');
 orient();media.onchange=orient;
 function select(b){
  tabs.forEach(t=>{const yes=t===b;t.tabIndex=yes?0:-1;t.setAttribute('aria-selected',yes);document.getElementById(t.getAttribute('aria-controls')).hidden=!yes});
  b.focus();
 }
 tabs.forEach((b,i)=>{
  b.onclick=()=>select(b);
  b.onkeydown=e=>{
   const dir=list.getAttribute('aria-orientation')==='vertical'?['ArrowUp','ArrowDown']:['ArrowLeft','ArrowRight'];
   const keys={[dir[0]]:(i+2)%3,[dir[1]]:(i+1)%3,Home:0,End:2};
   if(Object.hasOwn(keys,e.key)){e.preventDefault();select(tabs[keys[e.key]])}
  };
 });
 });
}
export function pager(v){
 const n=+v.code.slice(1);
 const nav=[
  `<button id="prev" aria-label="上一页">‹</button>${[1,2,3,4,5].map(i=>`<button data-page="${i}">${i}</button>`).join('')}<button id="next" aria-label="下一页">›</button>`,
  '<button class="btn" id="prev">上一页</button><b id="page"></b><button class="btn" id="next">下一页</button>',
  '<form><label>前往 <input aria-label="目标页" type="number" value="2" min="1" max="5" required> / 5 页</label><button class="btn primary">跳转</button></form>',
  action('加载更多','next','btn')
 ][n-1];
 return sample(v,`<header class="row spread"><h1>设计档案</h1>${output}</header><div id="rows" data-items="${records.join(',')}"></div><nav aria-label="档案分页">${nav}</nav>`,`
 nav,form{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap}nav button{min-width:32px}
 [aria-current=page]{background:var(--brand);color:white}
 [data-variant="2"] nav{justify-content:space-between}
 [data-variant="4"] #next{width:100%;color:var(--brand)}
 input{width:70px}
 @media(max-width:360px){nav{gap:3px}}
 `,function(){
 const $=id=>document.getElementById(id),items=$('rows').dataset.items.split(',');
 const more=document.querySelector('main').dataset.variant==='4';
 let page=1;
 function show(target){
  page=Math.max(1,Math.min(5,target));
  const start=more?0:(page-1)*3;
  $('rows').replaceChildren(...items.slice(start,page*3).map((text,i)=>{
   const row=document.createElement('div');row.className='tile';
   row.innerHTML='<span class="glyph">'+String(i+start+1).padStart(2,'0')+'</span><b>'+text+'</b>';return row;
  }));
  $('result').textContent=(start+1)+' – '+page*3+' / 15';
  document.querySelectorAll('[data-page]').forEach(b=>{if(Number(b.dataset.page)===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  if($('prev'))$('prev').disabled=page===1;
  if($('next')){$('next').disabled=page===5;if(more)$('next').textContent=page===5?'已全部加载':'加载更多'}
  if($('page'))$('page').textContent=page+' / 5';
 }
 show(1);
 if($('prev'))$('prev').onclick=()=>show(page-1);
 if($('next'))$('next').onclick=()=>show(page+1);
 const form=document.querySelector('form');
 if(form)form.onsubmit=e=>{e.preventDefault();show(form.querySelector('input').valueAsNumber)};
 document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>show(+b.dataset.page));
 });
}

export function steps(v){
 const n=+v.code.slice(1);
 return sample(v,`<h1>创建工作区</h1>
 <div class="flow"><nav aria-label="创建进度">${n===3?'<span id="step"></span><progress max="3"></progress>':['基本信息','邀请成员','确认创建'].map((x,i)=>`<button data-step="${i}"><b>${i+1}</b>${x}</button>`).join('')}</nav>
 <section class="soft stack"><h2 id="title" aria-live="polite"></h2><p id="info" data-studio="${studioName}"></p></section></div>
 <footer class="row spread">${action('上一步','prev','btn')}${action('下一步','next')}</footer>`,`
 .flow{display:grid;gap:18px}nav{display:flex;align-items:center;justify-content:space-between;gap:6px}
 nav button{position:relative;font-size:14px;flex:1;flex-direction:column;white-space:nowrap;padding:5px}
 nav b{display:grid;place-items:center;background:#eaeef9;color:var(--muted);border-radius:50%;width:28px;height:28px}
 nav [aria-current],nav .done{color:var(--brand)}
 nav [aria-current] b,nav .done b{background:var(--brand);color:white}
 [data-variant="1"] nav button+button:before{position:absolute;top:18px;right:72%;width:60%;height:2px;background:#c6c9ee;content:""}
 [data-variant="2"] .flow{grid-template-columns:128px 1fr}
 [data-variant="2"] nav{flex-direction:column;align-items:stretch}
 [data-variant="2"] nav button{flex-direction:row;justify-content:start}
 [data-variant="3"] nav{flex-direction:column;align-items:start;font-weight:600;color:var(--brand)}
 progress{width:100%;height:8px;accent-color:var(--brand)}
 [data-variant="4"] button[data-step]{background:var(--soft);border-radius:10px}
 [data-variant="4"] nav [aria-current]{background:var(--tint);box-shadow:inset 0 0 0 1px var(--brand)}
 @media(max-width:420px){[data-variant="2"] .flow{grid-template-columns:1fr}}
 `,function(){
 const $=id=>document.getElementById(id);
 let pos=1;
 function show(i){
  pos=i;
  $('title').textContent=['基本信息','邀请成员','确认创建','工作区已创建'][i];
  $('info').textContent=['名称　'+$('info').dataset.studio,'已选择设计组的 3 名成员',$('info').dataset.studio+' · 3 名成员','现在可以开始协作了'][i];
  $('next').textContent=['下一步','下一步','确认创建','重新演示'][i];
  $('prev').disabled=!i||i===3;
  document.querySelectorAll('[data-step]').forEach((b,j)=>{
   b.disabled=j>i||i===3;b.classList.toggle('done',j<i);
   b.querySelector('b').textContent=j<i?'✓':j+1;
   if(i===j)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
   b.onclick=()=>show(j);
  });
  if($('step')){$('step').textContent='第 '+Math.min(3,i+1)+' / 3 步';document.querySelector('progress').value=Math.min(3,i+1)}
 }
 $('prev').onclick=()=>show(pos-1);$('next').onclick=()=>show((pos+1)%4);show(pos);
 });
}
