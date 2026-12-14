import {icon,action,sample,output,records,tiles} from './kit.mjs';
export function button(v){
 const n=+v.code.slice(1);
 const ui=[
 action('取消','cancel','btn')+action('保存更改'),
 action(icon('export')+'导出 PDF')+action(icon('down')+'<span>其他格式</span>','more','primary')+'<div id="menu"><button>PNG 图片</button><button>CSV 表格</button></div>',
 ['收藏','固定','归档'].map((x,i)=>`<button aria-pressed="${i===0}">${icon(['folder','file','archive'][i])}${x}</button>`).join(''),
 action('确认发布'+icon('right')),
 action('保存到云端'+icon('export'))
 ][n-1];
 return sample(v,`<div class="row"><span class="glyph">${icon('file')}</span><div><h1>夏日画册</h1><p>设计初稿 · 12 页</p></div></div><div class="line"></div><div class="actions">${ui}</div>${output}`,`
 .box{max-width:430px}.actions{display:flex;gap:10px;justify-content:end;flex-wrap:wrap;position:relative}
 [data-variant="2"]{margin-bottom:100px}
 [data-variant="2"] .actions{gap:1px}
 [data-variant="2"] #go{border-radius:12px 0 0 12px}
 #more{border-radius:0 12px 12px 0;width:44px}#more span{position:absolute;clip-path:inset(50%);width:1px}
 #menu{position:absolute;top:52px;right:0;width:152px;display:grid;background:white;padding:6px;border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow)}
 [data-variant="3"] .actions{justify-content:start;gap:5px}
 [aria-pressed]{flex:1;border:1px solid var(--line);padding-inline:4px;gap:4px}
 [data-variant="4"] button{width:100%;border-radius:24px;justify-content:space-between;padding-inline:20px}
 [aria-busy=true]:before{content:"";width:14px;height:14px;border:2px solid white;border-top-color:transparent;border-radius:50%;animation:turn .7s linear infinite}
 @keyframes turn{to{transform:rotate(360deg)}}
 `,function(){
 const $=id=>document.getElementById(id),go=$('go'),out=$('result');
 if($('cancel')){
  $('cancel').onclick=()=>out.textContent='已取消更改';
  go.onclick=()=>out.textContent='已保存更改';
 }else if($('more')){
  const b=$('more'),menu=$('menu');
  b.setAttribute('aria-controls','menu');
  function toggle(open){menu.hidden=!open;b.setAttribute('aria-expanded',open)}
  toggle(true);
  b.onclick=()=>toggle(menu.hidden);
  document.onkeydown=e=>{if(e.key==='Escape'&&!menu.hidden){toggle(false);b.focus()}};
  document.onclick=e=>{if(!e.target.closest('.actions'))toggle(false)};
  for(const btn of [go,...menu.children])btn.onclick=()=>{
   out.textContent='已选择 '+btn.textContent.replace('导出 ','');toggle(false);if(btn!==go)b.focus();
  };
 }else if(!go){
  document.querySelectorAll('[aria-pressed]').forEach(b=>b.onclick=()=>{
   const yes=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',yes);out.textContent=(yes?'已':'已取消')+b.textContent;
  });
 }else if(document.querySelector('main').dataset.variant==='4'){
  let published=false;
  go.onclick=()=>{published=!published;go.textContent=published?'撤回发布':'确认发布';out.textContent=published?'作品已发布':'作品已撤回'};
 }else{
  let retry=false;
  go.onclick=()=>{
   go.disabled=true;go.setAttribute('aria-busy','true');go.textContent='保存中';out.textContent='正在保存…';
   setTimeout(()=>{
    out.textContent=retry?'示例已保存':'保存失败，内容仍保留在本页';
    go.textContent=retry?'再次演示':'重试';retry=!retry;go.disabled=false;go.setAttribute('aria-busy','false');go.focus();
   },800);
  };
 }
 });
}
export function input(v){
 const n=+v.code.slice(1);
 const content=[
 `<label for="field">搜索项目</label><div class="search row">${icon('search')}<input id="field" value="画册" autocomplete="off">${action(icon('close')+'<span>清空</span>','clear','')}</div><section>${tiles(records.slice(0,3))}</section>`,
 '<div class="floating"><input id="field" type="email" placeholder=" " value="design@example.org" required><label for="field">联系邮箱</label></div>',
 '<label for="field">项目预算</label><div class="money row"><b>¥</b><input id="field" inputmode="decimal" value="3200.00" required><small>元</small></div>',
 '<label for="field" class="row spread">项目简介<small id="count"></small></label><textarea id="field" rows="4" maxlength="80" required>用夏日的海浪和光影，记录这座城市。</textarea>'
 ][n-1];
 return sample(v,`<form novalidate class="stack">${content}${output}${n!==1?action('保存'):''}</form>`,`
 .box{max-width:440px}label{font-size:17px;font-weight:600}
 .search,.money{border:1px solid #b4b1fa;padding:0 12px;box-shadow:0 0 0 3px var(--tint);border-radius:12px}
 .search,.money,form{min-width:0}.row input:not([type=checkbox]){width:0;border:none;flex:1;padding-inline:0}
 .row input:focus-visible{outline:none}
 .row:focus-within{outline:2px solid var(--brand)}
 #clear{padding:0;color:var(--muted);width:44px}#clear span{position:absolute;clip-path:inset(50%)}
 .money b{font-size:22px}.money input{font-size:22px;font-variant-numeric:tabular-nums}
 .floating{position:relative;margin-top:8px}
 .floating input:not([type=checkbox]){height:58px;width:100%;border-color:var(--brand)}
 .floating label{position:absolute;left:12px;top:16px;font-size:16px;font-weight:500;padding:0 5px;background:white;color:var(--muted)}
 .floating input:focus+label,.floating input:not(:placeholder-shown)+label{top:-11px;color:var(--brand);font-size:14px}
 textarea{font:inherit;font-size:16px;padding:12px;resize:vertical;max-width:100%;width:100%;border:1px solid var(--line);border-radius:12px;color:inherit}
 #result.error{color:#b92244}
 #go{justify-self:end;min-width:86px}
 `,function(){
 const field=document.querySelector('#field'),out=document.querySelector('output'),n=document.querySelector('main').dataset.variant;
 field.setAttribute('aria-describedby','result');
 function update(){
  field.removeAttribute('aria-invalid');out.className='';out.textContent='';
  if(n==='1'){
   const rows=document.querySelectorAll('.tile');
   let count=0;
   rows.forEach(r=>{r.hidden=!r.querySelector('b').textContent.includes(field.value.trim());if(!r.hidden)count++});
   out.textContent=count?'找到 '+count+' 个项目':'没有匹配项目，请修改关键词';
  }
  if(n==='4')document.querySelector('#count').textContent=field.value.length+' / 80';
 }
 update();field.oninput=update;
 if(n==='1')document.querySelector('#clear').onclick=e=>{e.preventDefault();field.value='';update();field.focus()};
 document.querySelector('form').onsubmit=e=>{
  e.preventDefault();if(n==='1')return;
  const valid=field.value.trim()&&field.validity.valid&&(n!=='3'||/^\d+(?:\.\d{1,2})?$/.test(field.value));
  if(!valid){
   out.className='error';out.textContent={2:'请输入有效邮箱地址',3:'请输入非负金额，最多两位小数',4:'请填写项目简介'}[n];field.setAttribute('aria-invalid','true');field.focus();
  }else{out.textContent='已保存'+(n==='3'?' · ¥'+Number(field.value).toFixed(2):'');field.removeAttribute('aria-invalid');out.className=''}
 };
 });
}
export function choice(v){
 const n=+v.code.slice(1);
 const options=[['林清','周晨','叶澄','陈言'],['仅自己','团队成员','获得链接的人'],['查看文件','修改内容','导出文件'],['插画','字体','品牌','网页','包装','摄影']][n-1];
 const names=['项目负责人','谁可以查看','成员权限','擅长领域'];
 const rows=options.map((x,i)=>[
  `<button type="button" role="option" tabindex="-1" id="opt${i}" aria-selected="${i===0}"><span class="glyph">${x[0]}</span>${x}</button>`,
  `<label><input name="scope" type="radio" value="${x}" ${i===1?'checked':''}><span>${x}<small>${['适合个人草稿','工作区成员可访问','适合外部评审'][i]}</small></span></label>`,
  `<label><input type="checkbox" value="${x}" ${i<2?'checked':''}>${x}</label>`,
  `<button aria-pressed="${i===0||i===2}">${x}</button>`
 ][n-1]).join('');
 return sample(v,`<h1 id="label">${names[n-1]}</h1>${n===1?'<input id="search" role="combobox" aria-controls="list" aria-expanded="true" aria-autocomplete="list" aria-labelledby="label" placeholder="搜索姓名" autocomplete="off">':''}
 ${n===3?'<label class="all"><input type="checkbox" id="all">全部权限</label>':''}
 <div id="list" aria-labelledby="label" role="${['listbox','radiogroup','group','group'][n-1]}">${rows}</div>
 <div class="row spread">${output}${n===4?action('清空','clear',''):''}</div>`,`
 .box{max-width:430px}
 #list{display:grid;gap:6px}
 [role=listbox]{padding:6px;border:1px solid var(--line);border-radius:12px}
 [role=option]{justify-content:start;padding:4px 10px}
 [role=option] .glyph{width:30px;height:30px;border-radius:50%;color:#2e608c;background:#d8edff}
 [role=option][aria-selected=true]:after{content:'✓';margin-left:auto;color:var(--brand)}
 [role=option].active{background:var(--tint)}
 label{display:flex;align-items:center;gap:12px;min-height:46px;cursor:pointer}
 label input[type]{width:19px;height:19px;min-height:0;flex:none;padding:0}
 label small{display:block}
 [role=radiogroup] label{border:1px solid var(--line);border-radius:12px;padding:10px}
 [role=radiogroup] label:has(:checked){border-color:var(--brand);background:var(--tint)}
 .all{border-bottom:1px solid var(--line);font-weight:600}
 [data-variant="4"] #list{display:flex;flex-wrap:wrap;gap:10px}
 [data-variant="4"] #list button{padding:8px 18px;border:1px solid var(--line);border-radius:24px}
 [data-variant="4"] #list [aria-pressed=true]{background:var(--brand);color:white}
 `,function(){
 const $=id=>document.getElementById(id),out=$('result'),list=$('list'),search=$('search');
 if(search){
  const options=[...list.children];let selected=options[0],current=0;
  const available=()=>options.filter(o=>!o.hidden);
  function display(open){
   list.hidden=!open;search.setAttribute('aria-expanded',open);
   const active=available()[current];
   options.forEach(o=>o.classList.toggle('active',o===active));
   if(active&&open)search.setAttribute('aria-activedescendant',active.id);else search.removeAttribute('aria-activedescendant');
   out.textContent=!active&&open?'没有匹配成员':'已选 '+selected.lastChild.textContent;
  }
  function reset(){search.value='';options.forEach(o=>o.hidden=false);current=options.indexOf(selected);display(false)}
  function choose(o){
   if(!o)return;
   selected=o;options.forEach(x=>x.setAttribute('aria-selected',x===o));search.focus();reset();
  }
  search.onclick=()=>display(true);
  search.oninput=()=>{for(const o of options)o.hidden=!o.lastChild.textContent.includes(search.value.trim());current=0;display(true)};
  search.onkeydown=e=>{
   const count=available().length;
   if(e.key==='Escape')reset();
   if(e.key==='Enter'){e.preventDefault();if(list.hidden)display(true);else choose(available()[current])}
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(count&&!list.hidden)current=(current+(e.key==='ArrowDown'?1:-1)+count)%count;display(true)}
  };
  options.forEach(o=>{o.onmousedown=e=>e.preventDefault();o.onclick=()=>choose(o)});
  document.addEventListener('click',e=>{if(!list.contains(e.target)&&e.target!==search)reset()});
  search.onblur=e=>{if(!list.contains(e.relatedTarget))reset()};
  display(true);return;
 }
 const inputs=[...list.querySelectorAll('input')],buttons=[...list.querySelectorAll('button')];
 function update(){
  const values=[...inputs.filter(i=>i.checked).map(i=>i.value),...buttons.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.textContent)];
  if($('all')){$('all').checked=values.length===inputs.length;$('all').indeterminate=values.length>0&&!$('all').checked}
  out.textContent=values.length?'已选 '+values.length+' 项 · '+values.join('、'):'尚未选择';
 }
 list.onchange=update;
 if($('all'))$('all').onchange=()=>{inputs.forEach(i=>i.checked=$('all').checked);update()};
 buttons.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');update()});
 if($('clear'))$('clear').onclick=()=>{buttons.forEach(b=>b.setAttribute('aria-pressed','false'));update()};
 update();
 });
}
export function switches(v){
 const n=+v.code.slice(1);
 const labels=[['项目更新','评论提醒','每周摘要'],['允许通知','成员邀请','交付提醒'],['公开作品'],['保存到云端']][n-1];
 return sample(v,`<h1>${n<3?'通知设置':'作品设置'}</h1><div>${labels.map((x,i)=>`<div class="row spread"><label for="s${i}">${x}</label><button id="s${i}" role="switch" aria-checked="${n===4?false:i!==2}" aria-label="${x}"></button></div>`).join('')}</div>${output}`,`
 .box{max-width:420px}.row{padding:6px 0}.row+.row{border-top:1px solid var(--line)}
 label{flex:1;cursor:pointer;padding-block:10px}
 [role=switch]{position:relative;width:44px;padding:0;background:transparent}
 [role=switch]:before{position:absolute;inset:9px 0;content:"";background:#818ba8;border-radius:20px}
 [aria-checked=true]:before{background:var(--brand)}
 [role=switch]:after{position:absolute;left:3px;top:12px;width:20px;height:20px;border-radius:50%;background:white;box-shadow:0 1px 3px #15214550;content:""}
 [aria-checked=true]:after{left:calc(100% - 23px)}
 [data-variant="2"] .row:not(:first-child){padding-left:20px;font-size:14px}
 [data-variant="3"] button{width:68px}
 [data-variant="3"] button:before{content:"关闭";padding-right:6px;text-align:right;color:white;font-size:13px;line-height:26px}
 [data-variant="3"] [aria-checked=true]:before{content:"开启";text-align:left;padding-left:6px}
 `,function(){
 const n=+document.querySelector('main').dataset.variant,out=document.querySelector('output');
 const switches=[...document.querySelectorAll('button')];
 const yes=b=>b.getAttribute('aria-checked')==='true';
 let retry=false;
 function update(){
  if(n===2)switches.slice(1).forEach(b=>b.disabled=!yes(switches[0]));
  const count=switches.filter(b=>yes(b)&&!b.disabled).length;
  out.textContent=n===2&&!yes(switches[0])?'通知已暂停，保留原有偏好':n<3?'已开启 '+(n===2?count-1:count)+' 项通知':yes(switches[0])?'已开启':'已关闭';
 }
 switches.forEach(b=>b.onclick=()=>{
  const before=yes(b);b.setAttribute('aria-checked',!before);
  if(n!==4)return update();
  b.disabled=true;out.textContent='正在保存…';
  setTimeout(()=>{
   b.disabled=false;
   if(!retry){b.setAttribute('aria-checked',before);out.textContent='保存失败，已恢复原值。再次切换可重试。'}
   else update();
   retry=true;b.focus();
  },700);
 });
 update();
 });
}
