import {icon} from './icons.mjs';
function wireTip(){
 const b=document.querySelector('[aria-describedby]'),tip=document.querySelector('[role=tooltip]');
 const show=()=>{tip.hidden=false};
 const hide=()=>{tip.hidden=true};
 b.onfocus=show;
 b.onblur=hide;
 b.onmouseenter=show;
 document.querySelector('.anchor').onmouseleave=()=>{if(document.activeElement!==b)hide()};
 b.onclick=show;
 document.onkeydown=e=>{if(e.key==='Escape')hide()};
 document.addEventListener('pointerdown',e=>{if(!b.contains(e.target))hide()});
 show();
}
export function tooltip(v){
 const n=+v.code.slice(1);
 const [label,note]=[['归档','移入归档列表'],['命名规则','例如「春季企划」，同一空间内的名称不能重复。'],['统计口径','统计最近 7 天已交付的任务，按任务编号去重。']][n-1];
 const tip=`<span class="anchor"><button class="close" aria-label="${label}" aria-describedby="note">${icon(n===1?'archive':'info')}</button><span role="tooltip" id="note">${note}</span></span>`;
 const content=[`<div class="row spread"><h2>春季企划</h2>${tip}</div><p>项目文件　·　12 份文档</p>`,`<div class="row spread"><label for="title"><b>项目名称</b></label>${tip}</div><input maxlength="40" id="title" placeholder="输入名称"><small>最多 40 个字符</small>`,`<div class="row spread"><b>已交付任务</b>${tip}</div><div class="row"><strong>128</strong><span class="pill">较上周 +12%</span></div>`][n-1];
 return {css:`.box{max-width:392px}.anchor{position:relative}.anchor button{color:var(--brand);background:var(--tint)}
#note{position:absolute;right:-5px;bottom:calc(100% + 10px);background:${n===1?'#182338':'var(--paper)'};color:${n===1?'#fff':'var(--ink)'};font-size:14px;width:${v.parameters.width};padding:12px 14px;border-radius:10px;box-shadow:0 4px 22px #1c2d4d20}
#note:after{content:"";position:absolute;right:19px;bottom:-5px;width:12px;height:12px;background:inherit;transform:rotate(45deg)}
#note:before{content:"";position:absolute;bottom:-12px;height:12px;width:100%;left:0}
strong{font-size:36px}body{padding-top:120px}`,html:`<main class="box stack">${content}</main>`,run:wireTip};
}
const rows=[['春季企划','设计一组',2680,'已完成'],['视觉品牌','设计二组',4160,'进行中'],['夏日画册','内容组',1950,'已完成'],['城市物语','设计一组',3620,'进行中'],['海岸来信','内容组',1270,'待开始']];
function wireTable(){
 const head=document.querySelector('[aria-sort]'),body=document.querySelector('tbody');
 head.querySelector('button').onclick=()=>{
  const asc=head.getAttribute('aria-sort')!=='ascending';
  head.setAttribute('aria-sort',asc?'ascending':'descending');
  head.querySelector('span').textContent=asc?'↑':'↓';
  body.append(...Array.from(body.rows).sort((a,b)=>(a.dataset.value-b.dataset.value)*(asc?1:-1)));
 };
 const all=document.querySelector('#all');
 if(!all)return;
 const items=[...body.querySelectorAll('input')];
 function count(){
  const n=items.filter(b=>b.checked).length;
  document.querySelector('output').textContent='已选 '+n+' / '+items.length;
  all.indeterminate=n>0&&n<items.length;all.checked=n===items.length;
 }
 all.onchange=()=>{items.forEach(b=>b.checked=all.checked);count()};
 body.onchange=count;count();
}
export function table(v){
 const bulk=v.code==='D03';
 const content=rows.map(([name,team,sum,status],i)=>`<tr data-value="${sum}">${bulk?`<td><label><input type="checkbox" aria-label="选择${name}" ${i<2?'checked':''}></label></td>`:''}<td>${name}</td><td>${team}</td><td class="money">¥${sum.toLocaleString('en-US')}.00</td><td><span class="pill ${i%2||i===4?'wait':''}">${status}</span></td></tr>`).join('\n');
 return {css:`:root{--row:${v.parameters.row}}
.box{padding:0;overflow:hidden} @media(max-width:560px){th,td{font-size:13px} .box table :is(th,td){padding-inline:7px}.pill{padding-inline:6px}}header{padding:20px}output{color:var(--brand)}
div[role]{overflow:auto}table{border-collapse:collapse;width:100%;white-space:nowrap;text-align:left;font-size:14px}
th,td{padding:0 12px;border-top:1px solid var(--line);height:var(--row)}
th{background:#f3f6fa;color:var(--muted);font-weight:550;height:44px}td:first-child,th:first-child{padding-left:20px}
.money{text-align:right;font-variant-numeric:tabular-nums}
input{accent-color:var(--brand);width:17px;height:17px}label{display:grid;place-items:center;min-height:44px;cursor:pointer}
tr:has(:checked){background:var(--tint)}
${v.code==='D02'?'tbody tr:nth-child(even){background:#f6f8fc}':''}
`,html:`<main class="box"><header class="row spread"><h1>项目明细</h1>${bulk?'<output></output>':'<small>共 5 项</small>'}</header>
<div role="region" aria-label="项目明细" tabindex="0"><table><thead><tr>${bulk?'<th><label><input id="all" type="checkbox" aria-label="全选本页"></label></th>':''}<th>项目名称</th><th>所属团队</th><th class="money" aria-sort="none"><button>项目金额<span aria-hidden="true">↕</span></button></th><th>项目状态</th></tr></thead><tbody>${content}</tbody></table></div></main>`,run:wireTable};
}
function wireFilter(){
 const form=document.querySelector('form'),q=form.elements.q,status=form.querySelector('select');
 const rows=document.querySelectorAll('li'),summary=document.querySelector('output');
 function apply(){
  const search=q.value.trim().toLowerCase();
  let n=0;
  for(const r of rows){
   r.hidden=!r.dataset.name.toLowerCase().includes(search)||Boolean(status?.value&&r.dataset.status!==status.value);
   if(!r.hidden)n++;
  }
  summary.textContent=(n?'找到 '+n+' 个项目':'没有匹配项目，请清空筛选')+(search?' · '+search:'')+(status?.value?' · '+status.value:'');
 }
 form.onsubmit=e=>{e.preventDefault();apply()};
 if(!status)q.oninput=apply;
 form.querySelector('[type=button]').onclick=()=>{form.reset();apply();q.focus()};
 apply();
}
export function filter(v){
 const combo=v.code==='F02';
 return {css:`form{display:flex;gap:8px;flex-wrap:wrap}
input{flex:1;width:140px}ul{padding:0;margin:0}
li{border-top:1px solid var(--line);min-height:52px}
@media(min-width:561px){.box{gap:10px;padding:16px}li{min-height:48px}}
[hidden]{display:none!important}output{color:var(--muted);overflow-wrap:anywhere}
@media(max-width:560px){form input{flex-basis:100%}select{flex:1}.btn,select{padding-inline:9px}}
`,html:`<main class="box stack"><h1>项目库</h1><form><input name="q" type="search" aria-label="项目名称" placeholder="搜索项目名称" maxlength="50">${combo?'<select aria-label="项目状态"><option value="">全部状态</option><option>进行中</option><option>已完成</option><option>待开始</option></select><button class="btn primary">查询</button>':''}<button type="button" class="btn">${combo?'重置':'清空'}</button></form><output></output><ul>${rows.map(([name,,,status])=>`<li class="row spread" data-name="${name}" data-status="${status}"><b>${name}</b><span class="pill ${status==='已完成'?'':'wait'}">${status}</span></li>`).join('')}</ul></main>`,run:wireFilter};
}
