import {icon,studioName} from './icons.mjs';
function wireModal(){
 const dialog=document.querySelector('dialog'),open=document.querySelector('#open'),form=document.querySelector('form');
 const field=form.querySelector('input'),error=document.querySelector('#error');
 const step=document.querySelector('#step'),review=document.querySelector('#review');
 const submit=form.querySelector('[type=submit]');
 function stage(second){
  step.hidden=second;review.hidden=!second;
  submit.textContent=second?'确认创建':'下一步';
  document.getElementById('back').hidden=!second;
  if(second)review.textContent='将使用「'+form.elements.template.value+'」创建项目。';
  (second?submit:form.elements.template).focus();
 }
 open.onclick=()=>{
  document.querySelector('output').textContent='';
  dialog.showModal();
  if(step)stage(false);
 };
 dialog.onclose=()=>open.focus();
 const cancel=()=>dialog.close();
 dialog.querySelectorAll('[type=button]').forEach(b=>b.onclick=cancel);
 if(step)document.querySelector('#back').onclick=()=>stage(false);
 if(field)field.oninput=()=>{error.hidden=true;field.removeAttribute('aria-invalid')};
 form.onsubmit=e=>{
  e.preventDefault();
  if(field&&(!field.value.trim()||(field.name==='remove'&&field.value.trim()!=='春季企划'))){
   error.hidden=false;field.setAttribute('aria-invalid','true');field.focus();return;
  }
  if(step&&review.hidden){stage(true);return}
  document.querySelector('output').textContent='演示结果 · '+(e.submitter.value||form.dataset.result)+(field?.name==='title'?'「'+field.value.trim()+'」':'');
  dialog.close();form.reset();
 };
 open.focus();open.click();
}
export function modal(v){
 const i=+v.code.slice(1)-1;
 const title=['归档这个项目？','删除「春季企划」？','新建项目','选择导出格式','春季企划','创建项目'][i];
 const mark=['archive','trash','new','export','folder','grid'][i];
 const actions=['确认归档','删除项目','创建项目','','知道了','下一步'];
 const result=['项目已归档','项目已删除','已创建','','已查看项目','已按模板创建'][i];
 const body=[
 '<p>「春季企划」会移入归档列表。已有文件会保留，之后可以随时恢复。</p>',
 '<p>此操作将清除 12 份文件，无法撤销。</p><label>输入「春季企划」确认<input name="remove" autocomplete="off" aria-describedby="error"></label><small hidden id="error" role="alert">项目名称不匹配，请重新输入。</small>',
 '<label>项目名称<input name="title" maxlength="40" placeholder="例如，夏日画册" aria-describedby="error"></label><small hidden id="error" role="alert">请输入项目名称。</small><label>可见范围<select><option>仅项目成员</option><option>整个工作室</option></select></label>',
 ['PDF · 适合分享','PNG · 适合预览','CSV · 适合分析'].map(s=>`<button class="format" type="submit" value="已选择 ${s}">${icon('file')}${s}${icon('right')}</button>`).join(''),
 '<p>'+studioName+' / 品牌设计</p><div class="row spread">负责人<b>设计一组</b></div><div class="row spread">项目状态<span class="pill">进行中</span></div><div class="row spread">交付进度<b>9 / 12</b></div><progress value="9" max="12" aria-label="交付进度"></progress>',
 '<label id="step">1 / 2　选择项目模板<select name="template"><option>品牌策划</option><option>内容制作</option></select></label><p id="review" hidden></p>'
 ][i];
 return {css:`
dialog{width:${v.parameters.width};--accent:var(--brand)}
form{padding:24px;gap:18px}label{font-weight:550}label input,label select{display:block;width:100%;margin-top:7px;font-weight:400}
footer{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:4px}
[hidden]{display:none!important}form .row:first-child{justify-content:space-between}
#review:before{display:block;content:"2 / 2　核对设置";color:var(--ink);margin-bottom:10px;font-weight:650}
.format{justify-content:start;min-height:44px;border-bottom:1px solid var(--line);gap:14px}
.format svg:last-child{margin-left:auto}
progress{width:100%;accent-color:var(--brand)}
output{color:var(--brand);overflow-wrap:anywhere}
${i===1?'dialog{--brand:#bc3029;--tint:#fff0ef}#error{color:#a11f18}':''}
${i===3?'dialog{margin:auto auto 0;border-radius:22px 22px 0 0}form{gap:8px;padding-bottom:calc(18px + env(safe-area-inset-bottom))}':''}
${i===4?'dialog{margin:0 0 0 auto;border-radius:20px 0 0 20px;height:100dvh;max-height:100dvh}':''}
@media(max-width:560px){form{padding:18px;gap:14px}}
`,html:`<main class="box stack"><p>${studioName} / 项目管理</p><div class="row spread"><h1>春季企划</h1><button class="btn primary" id="open">${['归档','删除','新建','导出','详情','使用模板'][i]}</button></div><output></output></main>
<dialog aria-labelledby="title"><form class="stack" data-result="${result}"><div class="row"><span class="glyph">${icon(mark)}</span><button type="button" aria-label="关闭" class="close">${icon('close')}</button></div><h2 id="title">${title}</h2>${body}
${i===3?'':`<footer>${i===4?'':'<button type="button" class="btn">取消</button>'}${i===5?'<button id="back" type="button" class="btn" hidden>上一步</button>':''}<button type="submit" class="btn primary">${actions[i]}</button></footer>`}</form></dialog>`,run:wireModal};
}
