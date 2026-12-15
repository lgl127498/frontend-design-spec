(()=>{
 const $=id=>document.getElementById(id);
 const {groups,resolve,describe}=PageKit;
 const preview=$('preview');
 let custom={};
 const parameterNames={radius:'面板圆角',gap:'布局间距',title:'基础标题',bodySize:'基础字号'};
 const past=[],future=[];
 function applyLocal(change,stack){
  const [key,value]=change;
  stack.push([key,custom[key]]);
  if(stack.length>50)stack.shift();
  if(value)custom[key]=value;else delete custom[key];
  showTokens();updateTheme();
 }
 for(const [k,[label,choices]] of Object.entries(PageKit.localOptions)){
  const field=document.createElement('label'),select=document.createElement('select');
  select.id='local-'+k;
  select.add(new Option('跟随风格',''));
  for(const [id,[text]] of Object.entries(choices))select.add(new Option(text,id));
  select.onchange=()=>{future.length=0;applyLocal([k,select.value],past)};
  field.append(label,select);$('localFields').append(field);
 }
 $('undoLocal').onclick=()=>{if(past.length)applyLocal(past.pop(),future)};
 $('redoLocal').onclick=()=>{if(future.length)applyLocal(future.pop(),past)};
 function showTokens(){
  $('undoLocal').disabled=!past.length;$('redoLocal').disabled=!future.length;
  for(const k of Object.keys(PageKit.localOptions))$('local-'+k).value=custom[k]||'';
  const values=PageKit.tokens(state,custom);
  $('tokens').replaceChildren();
  for(const [key,name] of Object.entries({bg:'背景',surface:'表面',ink:'正文',muted:'辅助',accent:'强调',on:'强调底文字'})){
   const token=document.createElement('span'),chip=document.createElement('i');
   chip.style.background=values[key];token.append(chip,name+' '+values[key]);$('tokens').append(token);
  }
  for(const k of Object.keys(PageKit.limits)){
   const value=custom[k]??groups.style[state.style][k]??15;
   $('param-'+k).value=value;
   $('value-'+k).textContent=value+'px';
  }
 }
 for(const [key,[min,max]] of Object.entries(PageKit.limits)){
  const label=document.createElement('label');
  label.innerHTML=parameterNames[key]+' <output id="value-'+key+'"></output><input id="param-'+key+'" type="range" min="'+min+'" max="'+max+'">';
  $('parameters').append(label);
  $('param-'+key).oninput=e=>{custom[key]=+e.target.value;showTokens();updateTheme()};
 }
 $('resetTokens').onclick=()=>{for(const k of Object.keys(PageKit.limits))delete custom[k];showTokens();updateTheme()};
 $('saveCss').onclick=()=>download('design-tokens.css',PageKit.css(state,custom),'text/css;charset=utf-8');
 const textFields=['brand','headline','intro'];
 function currentCopy(){return Object.fromEntries(textFields.map(k=>[k,$(k+'Text').value.trim()]))}
 function writeCopy(values){
  for(const k of textFields)$(k+'Text').value=values[k]||'';
  updateTheme();
 }
 for(const k of textFields)$(k+'Text').oninput=()=>updateTheme();
 $('clearCopy').onclick=()=>writeCopy({});
 const params=new URLSearchParams(location.search);
 const labels={page:'页面模板',style:'视觉风格',color:'配色',font:'字体搭配'};
 function sceneBrief(){
  if(scene==='court')return flow.sport+'场预约'+(flow.pair?'，两个连续时段':'，单时段')+(flow.price?'，显示总价':'，不要总价');
  if(scene==='shoes')return '跑鞋商品详情，选鞋码和颜色'+(flow.notify?'，订阅到货通知':'，不要通知');
  if(scene==='rates')return flow.group+'近'+flow.days+'天'+flow.metric+'排名';
  if(scene==='books')return '图书借阅扫码和续借';
  return PageTemplates.scenes[scene][0];
 }
 let plan=null;
 let flow=PageTemplates.flow();
 let variant=params.get('view')||'';
 function setOptions(){
  const variants=PageTemplates.variants[scene||state.page];
  $('variant').replaceChildren(...Object.entries(variants).map(([id,label])=>new Option(label,id)));
  if(!Object.hasOwn(variants,variant))variant=Object.keys(variants)[0];
  $('variant').value=variant;
 }
 $('variant').onchange=()=>{
  variant=$('variant').value;updateTheme();device(phone);
 };
 let scene=Object.hasOwn(PageTemplates.scenes,params.get('scene'))?params.get('scene'):'';
 let state,mode='full',phone=params.get('device')==='mobile';
 flow=PageTemplates.unroute(scene,params.get('flow'));
 const sceneDefaults={court:'PG02,VS01,CL02,TY01',rates:'PG01',shoes:'PG03',books:'PG04,VS01,CL02,TY01',booking:'PG02,VS01,CL02,TY01',work:'PG03,VS03,CL06,TY02',records:'PG01,VS04,CL02,TY03',read:'PG03',brand:'PG03,VS01,CL01,TY01'};
 try{state=resolve((params.get('ids')||sceneDefaults[scene]||'PG01').split(',').map(s=>s.toUpperCase()))}
 catch{state=resolve();$('message').textContent='链接中有无效或重复的方案编号，已显示默认方案。'}
 function choose(key,id){
  $('message').textContent='';$('manual').hidden=true;
  if(id===state[key]&&!(key==='page'&&scene))return;
  if(key==='page'){scene='';clearAdvice();state=resolve([id]);render(true)}
  else{state[key]=id;render(false)}
 }
 for(const [key,group] of Object.entries(groups)){
  const div=document.createElement('div');div.className='group';
  div.innerHTML='<h2>'+labels[key]+'</h2><select aria-label="'+labels[key]+'" id="select-'+key+'"></select><div class="options" role="group" aria-label="'+labels[key]+'"></div>';
  const select=div.querySelector('select');select.onchange=()=>choose(key,select.value);
  for(const [id,value] of Object.entries(group)){
   const name=value.name||value[0],btn=document.createElement('button');
   select.add(new Option(name,id));
   btn.textContent=name;btn.id=id;btn.title=id+' '+name;
   btn.onclick=()=>choose(key,id);
   if(key==='color'){const swatch=document.createElement('i');swatch.style.background=value[5];btn.prepend(swatch)}
   if(key==='font'){const sample=document.createElement('b');sample.textContent='Aa 08';sample.style.fontFamily=value[1];btn.append(sample)}
   div.querySelector('.options').append(btn);
  }
  $('controls').append(div);
 }
 const codes=()=>Object.values(state).join(',');
 function url(){
  const url=new URL(location.href);
  url.search='?ids='+codes()+(scene?'&scene='+scene:'')+(phone?'&device=mobile':'')+($('variant').selectedIndex>0?'&view='+variant:'');url.hash='';
  const code=PageTemplates.route(scene,flow);
  if(code)url.search+='&flow='+code;
  return url.href;
 }
 const web=['https:','http:'].includes(location.protocol);
 function device(mobile){
  phone=mobile;preview.classList.toggle('phone',phone);
  $('wide').setAttribute('aria-pressed',!phone);$('phone').setAttribute('aria-pressed',phone);
  $('manual').hidden=true;
  if(plan){
   const device=phone?'mobile':'desktop';
   if(plan.device!==device)plan=PageAdvice.recommend(plan.brief,window.galleryData.items,{device});
   showAdvice();
  }
  invalidate();
  if(web)history.replaceState(null,'',url());
 }
 let revision=0,checked='';
 function fingerprint(){return JSON.stringify([snapshot(),plan?.intent])}
 function invalidate(){
  if(!checked||checked===fingerprint())return;
  checked='';revision++;$('runAudit').disabled=false;
  $('auditReport').replaceChildren();$('auditState').textContent='方案已变化，请重新检查';
 }
 async function audit(){
  const id=++revision;
  checked=fingerprint();$('runAudit').disabled=true;
  $('auditReport').replaceChildren();$('auditState').textContent='正在检查…';
  const line=text=>{const li=document.createElement('li');li.textContent=text;$('auditReport').append(li)};
  try{
   const html=PageTemplates.html(state,scene,currentCopy(),variant,flow,custom);
   const rows=await StudioAudit(html,scene||state.page,PageTemplates.flow(flow));
   if(id!==revision)return;
   const tested=rows[0].tested.filter(k=>rows[1].tested.includes(k));
   const intent=plan?.intent;
   const pending=intent?[...intent.actions,...intent.constraints].filter(k=>!tested.includes(k)):[];
   for(const r of rows)line(r.width+'px · '+(r.issues.length?r.issues.join('，'):'无横向溢出，按钮高度与名称检查通过'));
   line('两端均已验证的操作与条件 · '+(tested.join('、')||'暂无'));
   if(intent?.exclusions.length)pending.push('排除项 '+intent.exclusions.join('、'));
   if(pending.length)line('需人工核对 · '+pending.join('、'));
   const problems=rows.filter(r=>r.issues.length).length;
   $('auditState').textContent=problems?'发现问题，展开查看':pending.length?'样例通过，另有待核对项':'两种宽度的样例检查通过';
  }catch{
   if(id===revision)$('auditState').textContent='检查未完成，请重试';
  }finally{if(id===revision)$('runAudit').disabled=false}
 }
 $('runAudit').onclick=audit;
 function updateTheme(){invalidate();preview.contentWindow.postMessage({type:'theme',value:PageTemplates.config(state,scene,currentCopy(),variant,flow,custom)},'*')}
 preview.onload=updateTheme;
 window.addEventListener('message',e=>{
  if(e.source===preview.contentWindow&&e.data?.type==='resize'&&e.data.page===state.page&&Number.isFinite(e.data.height)){
   preview.style.height=Math.min(3200,Math.max(440,e.data.height+2))+'px';
  }
 });
 function render(changePage){
  setOptions();showTokens();
  for(const [key,group] of Object.entries(groups)){
   $('select-'+key).value=state[key];
   for(const id of Object.keys(group))$(id).setAttribute('aria-pressed',state[key]===id);
  }
  $('recipe').textContent=Object.values(state).join(' · ');
  $('sampleNote').hidden=!plan&&!scene;
  $('sampleNote').textContent=(PageTemplates.scenes[scene]?.[0]||groups.page[state.page].name)+' · 模拟数据。编号链接可单独试用，部分组件仅供参考。';
  $('name').textContent=(PageTemplates.scenes[scene]?.[0]||groups.page[state.page].name)+' · '+groups.style[state.style].name;
  $('note').textContent=groups.style[state.style].note;$('cost').textContent=scene?(plan?.guard||'切换模板可返回基础演示。'):groups.page[state.page].cost;
  if(changePage)preview.srcdoc=PageTemplates.html(state,scene,currentCopy(),variant,flow,custom);else updateTheme();
  device(phone);
 }
 function clearAdvice(){
  plan=null;$('sampleNote').hidden=true;$('advice').hidden=true;$('issue').textContent='';$('why').open=false;
  $('prompt').value='';$('message').textContent='';$('manual').hidden=true;
 }
 function showAdvice(){
  $('advice').hidden=false;
  $('scenario').textContent=plan.scenario+' · 交互预览';
  $('intent').textContent=PageAdvice.summary(plan.intent);
  $('structure').textContent=plan.layout;
  $('parts').replaceChildren();
  const chart=window.galleryData.items.find(v=>v.code===variant);
  const parts=plan.components.map(v=>v.family==='图表'&&chart?{...chart,reason:'按预览中当前选择的图表展示'}:v);
  for(const v of parts){
   const a=document.createElement('a');
   a.href=web?$('gallery').href+'?id='+v.code+'&live=1'+(phone?'&device=mobile':''):v.source;
   a.textContent=v.code+' '+v.name+' ↗';a.target='_blank';a.rel='noopener';a.title=v.reason;
   $('parts').append(a);
  }
  $('rationale').replaceChildren();
  for(const v of [...PageAdvice.explain(plan,state),...parts]){
   const line=document.createElement('p');
   const name=document.createElement('strong');
   name.textContent=(v.id||v.code)+' '+v.name;
   line.append(name,document.createTextNode(v.reason+(v.tradeoff?'。'+v.tradeoff+'。':'')));
   $('rationale').append(line);
  }
  $('guard').textContent=plan.guard;
 }
 $('suggest').onsubmit=e=>{
  e.preventDefault();
  try{
   const next=PageAdvice.recommend($('brief').value,window.galleryData.items);
   const nextScene=PageTemplates.sceneKey(next);
   flow=PageTemplates.layoutFor(next.intent);
   const changed=!!next.intent.profile||state.page!==next.config.page||scene!==nextScene;scene=nextScene;
   variant=next.components.find(c=>Object.hasOwn(PageTemplates.variants[scene||next.config.page],c.code))?.code||'';
   clearAdvice();plan=next;state={...next.config};phone=plan.device==='mobile';
   render(changed);audit();
   $('message').textContent='';
  }catch(err){leavePlan();$('issue').textContent=err.message;$('brief').focus()}
 };
 function fitBrief(){
  $('brief').style.height='auto';
  $('brief').style.height=Math.min(136,$('brief').scrollHeight+2)+'px';
 }
 function leavePlan(){
  clearAdvice();
  if(scene){scene='';render(true)}
  invalidate();
 }
 $('brief').oninput=()=>{leavePlan();fitBrief()};
 $('brief').onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();$('suggest').requestSubmit()}
 };
 $('jump').onclick=e=>{e.preventDefault();preview.focus({preventScroll:true});$('stage').scrollIntoView()};

 for(const btn of document.querySelectorAll('[data-brief]'))btn.onclick=()=>{
  $('brief').value=btn.dataset.brief;fitBrief();$('suggest').requestSubmit();
 };
 $('dismiss').onclick=()=>{leavePlan();$('brief').value='';fitBrief();$('brief').focus()};
 $('wide').onclick=()=>device(false);$('phone').onclick=()=>device(true);
 $('reset').onclick=()=>{variant=plan?.components.find(c=>Object.hasOwn(PageTemplates.variants[scene||state.page],c.code))?.code||'';state=plan?{...plan.config}:resolve([state.page]);render(false);$('message').textContent='已恢复推荐搭配。'};
 function download(name,value,type){
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([value],{type}));
  link.download=name;link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
 }
 function snapshot(){
  return {format:'frontend-design-spec/1',ids:Object.values(state),scene,variant,phone,flow,custom:{...custom},copy:currentCopy()};
 }
 function parseProject(raw){
  const obj=JSON.parse(raw);
  if(!obj||obj.format!=='frontend-design-spec/1'||!Array.isArray(obj.ids)||obj.ids.length!==4||
   !obj.ids.every(id=>typeof id==='string')||typeof obj.phone!=='boolean'||typeof obj.scene!=='string'||
   obj.scene&&!Object.hasOwn(PageTemplates.scenes,obj.scene))throw Error();
  const next=resolve(obj.ids);
  if(typeof obj.variant!=='string'||!Object.hasOwn(PageTemplates.variants[obj.scene||next.page],obj.variant))throw Error();
  const copy={};
  for(const k of textFields){
   const v=obj.copy[k];
   if(typeof v!=='string'||v.length>$(k+'Text').maxLength)throw Error();
   copy[k]=v;
  }
  return {ids:Object.values(next),custom:PageKit.overrides(obj.custom),flow:PageTemplates.flow(obj.flow),scene:obj.scene,variant:obj.variant,phone:obj.phone,copy};
 }
 let previous=null;
 function restore(obj){
  clearAdvice();
  $('brief').value=obj.brief||'';fitBrief();
  past.length=future.length=0;state=resolve(obj.ids);custom={...obj.custom};flow=obj.flow;scene=obj.scene;phone=obj.phone;variant=obj.variant;
  plan=obj.plan||null;
  for(const k of textFields)$(k+'Text').value=obj.copy[k];
  render(true);
  $('undoProject').disabled=!previous;
 }
 $('saveProject').onclick=()=>{
  download('design-'+(scene||state.page)+'.json',JSON.stringify(snapshot(),null,2),'application/json');
  $('message').textContent='已请求下载方案文件。请用“导入方案”继续编辑。';
 };
 $('openProject').onclick=()=>$('projectFile').click();
 $('projectFile').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';
  if(!file)return;
  try{
   if(file.size>32768)throw Error();
   const next=parseProject(await file.text());
   previous={...snapshot(),plan,brief:$('brief').value};
   restore(next);
   $('message').textContent='已导入方案，演示进度已重置。可撤销本次导入。';
  }catch{$('message').textContent='无法导入。请使用工作室导出的完整 JSON 文件，当前方案未变。'}
 };
 $('undoProject').onclick=()=>{
  if(!previous)return;
  const saved=previous;previous=null;restore(saved);
  $('message').textContent='已恢复导入前的设计。';
 };
 $('bundle').onclick=()=>{
  download('design-'+(scene||state.page)+'.zip',Handoff.archive(Handoff.create(snapshot())),'application/zip');
  $('message').textContent='解压后打开 PREVIEW.html，底部可比较组件、阅读修改指引和设计规格。';
 };
 $('export').onclick=()=>{
  download((scene?scene+'-':'')+Object.values(state).join('-')+'.html',PageTemplates.html(state,scene,currentCopy(),variant,flow,custom),'text/html;charset=utf-8');
  $('message').textContent='已请求下载独立 HTML，打开时使用初始演示数据。';
 };
 function setMode(m){
  mode=m;$('notice').hidden=!plan;
  const source=plan||(scene?PageAdvice.recommend(sceneBrief()+' '+codes(),window.galleryData.items,{device:phone?'mobile':'desktop'}):null);
  const chart=window.galleryData.items.find(v=>v.code===variant);
  const active=source&&{...source,components:source.components.filter(c=>c.family!=='图表'||chart?.code===c.code)};
  $('prompt').value=source?PageAdvice.prompt(active,state,mode,phone?'mobile':'desktop'):describe(state,mode);$('status').textContent='';
  $('prompt').value+='\n当前页面组件采用 '+$('variant').selectedOptions[0].textContent+'，以此为准。';
  const numeric=Object.entries(custom).filter(([k])=>parameterNames[k]);
  if(numeric.length)$('prompt').value+='\n以下手动参数优先（单位 px） '+numeric.map(([k,v])=>parameterNames[k]+' '+v).join('，');
  if(PageKit.localStyle(custom))$('prompt').value+='\n局部样式优先。'+PageKit.localText(custom)+'。';
  const copy=currentCopy();
  if(Object.values(copy).some(Boolean))$('prompt').value+='\n使用以下页面文案（仅作文字内容） '+JSON.stringify(copy);
  for(const key of ['full','edit'])$(key).setAttribute('aria-pressed',mode===key);
 }
 $('full').onclick=()=>setMode('full');$('edit').onclick=()=>setMode('edit');
 $('use').onclick=()=>{setMode(mode);$('panel').showModal()};
 $('close').onclick=()=>$('panel').close();
 async function copy(value,field,status,success){
  try{await navigator.clipboard.writeText(value);status.textContent=success}
  catch{field.value=value;field.hidden=false;field.focus();field.select();status.textContent='请手动复制已选内容。'}
 }
 $('copy').onclick=()=>copy($('prompt').value,$('prompt'),$('status'),'指令已复制');
 $('share').textContent=web?'复制链接':'复制编号';
 $('share').onclick=()=>copy(web?url():(!scene&&$('variant').selectedIndex===0?Object.values(state).join(' '):[PageTemplates.scenes[scene]?.[0],...Object.values(state),$('variant').selectedOptions[0].textContent].filter(Boolean).join(' ')),$('manual'),$('message'),web?'已复制方案链接，演示数据不会分享。':'已复制编号，可粘贴给助手。');
 if(scene){
  plan=PageAdvice.recommend(sceneBrief()+' '+codes(),window.galleryData.items,{device:phone?'mobile':'desktop'});
 }
 render(true);
})();
