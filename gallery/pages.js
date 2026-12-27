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
  showContrast();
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
 function showContrast(){
  const problems=PageKit.warnings(PageKit.tokens(state,custom));
  $('contrast').textContent=problems.length?'建议提高文字对比度。'+problems.join('，'):'7 组基础文字配色的对比度均达到 4.5∶1。';
  $('contrast').classList.toggle('warn',!!problems.length);
 }
 let staged=null,backup=null;
 function discard(){
  staged=null;$('applyTheme').disabled=true;$('diff').textContent='';
 }
 $('themeSource').oninput=discard;
 $('readTheme').onclick=()=>{
  discard();
  try{
   const {values,skipped}=PageKit.projectTokens($('themeSource').value);
   const current=PageKit.tokens(state,custom);
   const next=PageKit.tokens(state,{...custom,...values});
   const changes=Object.keys(values).map(k=>{
    const id=({radius:'r',title:'size',bodySize:'body-size'})[k]||k;
    return (PageKit.roles[k]||parameterNames[k])+' '+current[id]+' → '+next[id];
   });
   const problems=PageKit.warnings(next);
   $('diff').textContent=changes.join('\n')+(skipped.length?'\n已忽略 '+skipped.join('、'):'')+(problems.length?'\n注意对比度。'+problems.join('，'):'');
   staged={values,at:fingerprint()};$('applyTheme').disabled=false;
  }catch(e){$('diff').textContent=e.message}
 };
 $('applyTheme').onclick=()=>{
  if(!staged||staged.at!==fingerprint()){discard();$('diff').textContent='当前方案已变化，请重新识别。';return}
  backup=Object.fromEntries(Object.keys(staged.values).map(k=>[k,custom[k]]));
  Object.assign(custom,staged.values);discard();$('undoTheme').disabled=false;
  $('themeSource').value='';showTokens();updateTheme();
 };
 $('undoTheme').onclick=()=>{
  if(!backup)return;
  for(const [k,v] of Object.entries(backup)){if(v===undefined)delete custom[k];else custom[k]=v}
  backup=null;$('undoTheme').disabled=true;discard();showTokens();updateTheme();
 };
 $('resetPalette').onclick=()=>{
  for(const k of Object.keys(PageKit.roles))delete custom[k];
  showTokens();updateTheme();
 };
 $('art').onclick=()=>showArtwork(snapshot());
 // Keep panes mounted so that changing tools preserves forms and the live preview.
 function bindPanels(nav,container){
  const buttons=[...$(nav).children],strip=$(container);
  let current=0;
  const mark=i=>{
   current=i;
   buttons.forEach((button,j)=>button.setAttribute('aria-pressed',j===i));
  };
  const select=i=>{
   mark(i);
   if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft=i*strip.clientWidth;
  };
  buttons.forEach((button,i)=>{
   button.onclick=()=>select(i);
   $(button.getAttribute('aria-controls')).addEventListener('focusin',()=>select(i));
  });
  new ResizeObserver(()=>select(current)).observe(strip);
  select(0);
  return select;
 }
 const workspaceView=bindPanels('viewNav','workspace');
 const settingsView=bindPanels('panelNav','panels');
 if(new URLSearchParams(location.search).has('ids')){settingsView(1);workspaceView(1)}
 const compare=$('compareDialog');
 // Validate every optional alternative. Do not pass through user text or arbitrary parameters.
 function sharedOptions(base){
  const raw=params.get('options');
  if(!raw||params.get('compare')!=='design')return;
  const parts=raw.split(',');
  if(parts.length>2||new Set(parts).size!==parts.length)return;
  const options=[base];
  for(const id of parts){
   const key=['style','font','color'].find(k=>Object.hasOwn(groups[k],id));
   if(!key||base[key]===id)return;
   options.push({...base,[key]:id});
  }
  return options;
 }
 let incoming;

 compare.onclose=()=>{
  if(compare.open)return;
  if(web)history.replaceState(null,'',url());
  $('boards').replaceChildren();$('boardTabs').replaceChildren()};
 $('compareDesigns').onclick=()=>{
  const locked=submitted?[...(plan?.locked||[])]:[];
  if(Object.keys(PageKit.roles).some(k=>custom[k]))locked.push('color');
  const options=incoming||PageKit.alternatives(state,locked,plan?.excluded);
  incoming=null;
  const ids=options.slice(1).map(o=>['style','font','color'].map(k=>o[k]!==state[k]?o[k]:'').join(''));
  $('compareManual').hidden=true;$('compareStatus').textContent='';
  $('shareCompare').hidden=options.length<2;
  const link=web?url():'https://lgl127498.github.io/frontend-design-spec/gallery/pages.html'+new URL(url()).search;
  const value=link+'&compare=design'+(ids.length?'&options='+ids.join(','):'');
  if(web&&ids.length)history.replaceState(null,'',value);
  $('shareCompare').onclick=()=>{
   copy(value,$('compareManual'),$('compareStatus'),'已复制预设对比链接。');
  };
  const boards=$('boards'),tabs=$('boardTabs');
  boards.replaceChildren();tabs.replaceChildren();
  function select(i){
   [...boards.children].forEach((b,j)=>b.classList.toggle('active',j===i));
   [...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  }
  $('compareNote').textContent=options.length===1?'现有约束锁定了可选风格、字体和配色。可在工作室手动修改。':(scene==='court'?'试着选场地和时段。':'试用不同风格。')+'各版独立试用，应用后只改设计，保留主预览进度。';
  if(options.length>1)$('compareNote').textContent+=' 链接仅分享预设。';
  options.forEach((option,i)=>{
   const code='ABC'[i];
   const card=document.createElement('section'),name=document.createElement('h3'),desc=document.createElement('p');
   const changed=['style','font','color'].find(k=>option[k]!==state[k]);
   const style=groups.style[option.style];
   const t=PageKit.tokens(option,custom);
   const title=changed==='font'?groups.font[option.font][0]:changed==='color'?groups.color[option.color][0]:style.name;
   name.textContent=code+' · '+(i?title:'当前 · '+style.name);
   desc.textContent=changed==='color'?'仅切换基础色板，项目色值优先。':changed==='font'?'仅替换标题与正文字体搭配。':style.note;
   const sizes=document.createElement('small');
   sizes.textContent='基础标题 '+t.size+' · 间距 '+t.gap+' · 圆角 '+t.r;
   const frame=document.createElement('iframe');
   frame.title=code+' 方案交互预览';frame.setAttribute('sandbox','allow-scripts');
   frame.srcdoc=PageTemplates.html(option,scene,currentCopy(),variant,flow,custom,true);
   const use=document.createElement('button');
   use.textContent=i?'应用 '+code+' · '+title:'保留当前方案';
   use.onclick=()=>{
    compare.close();
    if(i){state={...option};render(false)}
    $('message').textContent='已选 '+code+' · '+title+'。可继续改细节，或点「引用方案」复制指令。';
    workspaceView(1);preview.focus({preventScroll:true});
   };
   card.append(name,desc,sizes,frame,use);boards.append(card);
   const tab=document.createElement('button');tab.textContent=code+' '+title;tab.setAttribute('aria-label',name.textContent);
   tab.onclick=()=>select(i);tabs.append(tab);
  });
  $('compareTitle').textContent=options.length===3?'同一页，三种设计':'比较设计方案';
  select(0);compare.showModal();compare.scrollTop=0;
 };
 $('closeCompare').onclick=()=>{compare.close();workspaceView(1)};
 const textFields=['brand','headline','intro'];
 function currentCopy(){return Object.fromEntries(textFields.map(k=>[k,$(k+'Text').value.trim()]))}
 function writeCopy(values){
  for(const k of textFields)$(k+'Text').value=values[k]||'';
  updateTheme();
 }
 for(const k of textFields)$(k+'Text').oninput=()=>updateTheme();
 $('clearCopy').onclick=()=>writeCopy({});
 const params=new URLSearchParams(location.search);
 // The editor opens directly. Only explicit comparison links open a dialog.
 const landing=/^https?:$/.test(location.protocol)&&
  !['ids','scene','flow','view','device','compare','install','case'].some(k=>params.has(k));
 if(landing){params.set('scene','court');params.set('device','mobile')}
 const labels={page:'页面模板',style:'视觉风格',color:'配色',font:'字体搭配'};
 function sceneBrief(){
  if(scene==='court')return flow.sport+'场预约'+(flow.pair?'，两个连续时段':'，单时段')+(flow.price?'，显示总价':'，不要总价');
  if(scene==='shoes')return '跑鞋商品详情，选鞋码和颜色'+(flow.notify?'，订阅到货通知':'，不要通知');
  if(scene==='rates')return flow.group+'近'+flow.days+'天'+flow.metric+'排名'+(flow.ascending?'，升序':'');
  if(scene==='books')return '图书借阅扫码和续借';
  return PageTemplates.scenes[scene][0];
 }
 let plan=null,submitted='';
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
  if(key==='page'){
   scene='';clearAdvice();state=resolve([id]);render(true);
   if($('brief').value.trim())$('brief').oninput();
   $('message').textContent='已切换模板，演示进度已重置。';
  }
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
   if(scene==='rates'&&intent?.period&&!rows.every(row=>row.tested.includes(parseInt(intent.period.match(/\d+/)?.[0],10)+' 天')&&/(天|日|days?)$/i.test(intent.period)))pending.push('统计周期 '+intent.period);
   if(intent?.exclusions.length)pending.push('排除项 '+intent.exclusions.join('、'));
   if(pending.length)line('需人工核对 · '+pending.join('、'));
   const colorIssues=PageKit.warnings(PageKit.tokens(state,custom));
   if(colorIssues.length)line('文字对比度低于 4.5∶1 · '+colorIssues.join('，'));
   const complete=rows.every(r=>Number.isInteger(r.passed));
   const passed=rows.reduce((n,r)=>n+r.passed,7-colorIssues.length);
   line(complete?'自动检查通过 '+passed+'/17 项 · 两种宽度各检查标题、溢出、按钮高度与名称、关键流程，另测 7 组配色。人工项另计。':'部分检查超时，暂不计分。');
   const problems=colorIssues.length+rows.filter(r=>r.issues.length).length;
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
 $('pathMode').onchange=()=>{
  flow={...flow,steps:$('pathMode').value==='steps'};render(true);
  $('message').textContent='流程已切换，演示进度已重置。';
 };
 function render(changePage){
  $('pathPicker').hidden=!['court','booking'].includes(scene);
  $('pathMode').value=flow.steps?'steps':'single';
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
  if(changePage)$('stage').scrollTop=0;
  if(changePage)preview.srcdoc=PageTemplates.html(state,scene,currentCopy(),variant,flow,custom);else updateTheme();
  device(phone);
 }
 function clearAdvice(){
  $('draft').textContent='';submitted='';plan=null;$('sampleNote').hidden=true;$('advice').hidden=true;$('issue').textContent='';$('why').open=false;
  $('prompt').value='';$('message').textContent='';$('manual').hidden=true;
 }
 function showAdvice(){
  if($('draft').textContent)return;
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
   const changed=nextScene==='booking'||!!next.intent.profile||state.page!==next.config.page||scene!==nextScene;scene=nextScene;
   variant=next.components.find(c=>Object.hasOwn(PageTemplates.variants[scene||next.config.page],c.code))?.code||'';
   clearAdvice();submitted=$('brief').value.trim();plan=next;state={...next.config};phone=plan.device==='mobile';
   render(changed);audit();
   $('message').textContent='';
  }catch(err){$('issue').textContent=err.message;$('brief').focus()}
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
 $('brief').oninput=()=>{
  fitBrief();
  $('issue').textContent='';$('prompt').value='';
  const changed=$('brief').value.trim()!==submitted;
  $('draft').textContent=changed?'草稿未应用。点击「推荐方案」后更新预览。':'';
  $('advice').hidden=changed||!plan;
  if(plan&&!changed)showAdvice();
 };
 $('brief').onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();$('suggest').requestSubmit()}
 };
 $('jump').onclick=e=>{e.preventDefault();workspaceView(1);preview.focus({preventScroll:true})};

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
  backup=null;discard();$('undoTheme').disabled=true;$('themeSource').value='';
  past.length=future.length=0;state=resolve(obj.ids);custom={...obj.custom};flow=obj.flow;scene=obj.scene;phone=obj.phone;variant=obj.variant;
  plan=obj.plan||null;submitted=obj.submitted||'';
  if($('brief').value.trim()!==submitted)$('brief').oninput();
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
   previous={...snapshot(),plan,submitted,brief:$('brief').value};
   restore(next);
   $('message').textContent='已导入方案，演示进度已重置。可撤销本次导入。';
  }catch{$('message').textContent='无法导入。请使用工作室导出的完整 JSON 文件，当前方案未变。'}
 };
 $('undoProject').onclick=()=>{
  if(!previous)return;
  const saved=previous;previous=null;restore(saved);
  $('message').textContent='已恢复导入前的设计。';
 };
 $('exportCode').onclick=()=>{
  download('adapters-'+(scene||state.page)+'.zip',Handoff.archive(Engineering.files(snapshot())),'application/zip');
  $('message').textContent='已请求下载接入包。请先阅读包内 README.md，按目标框架选用文件。';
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
  mode=m;$('notice').hidden=!plan&&!$('draft').textContent;
  $('notice').textContent=$('draft').textContent?'使用当前预览，未提交的需求草稿不会加入指令。':'指令包含已提交的需求，复制前请核对内容。';
  const source=plan||(scene?PageAdvice.recommend(sceneBrief()+' '+codes(),window.galleryData.items,{device:phone?'mobile':'desktop'}):null);
  const chart=window.galleryData.items.find(v=>v.code===variant);
  const active=source&&{...source,components:source.components.filter(c=>c.family!=='图表'||chart?.code===c.code)};
  $('prompt').value=source?PageAdvice.prompt(active,state,mode,phone?'mobile':'desktop'):describe(state,mode);$('status').textContent='';
  $('prompt').value+='\n当前页面组件采用 '+$('variant').selectedOptions[0].textContent+'，以此为准。';
  if(['court','booking'].includes(scene))$('prompt').value+='\n预约流程采用'+(flow.steps?'三页，选择时段后核对信息，再显示回执。返回修改保留选择，取消后解除锁定。':'单页。');
  const numeric=Object.entries(custom).filter(([k])=>parameterNames[k]);
  if(numeric.length)$('prompt').value+='\n以下手动参数优先（单位 px） '+numeric.map(([k,v])=>parameterNames[k]+' '+v).join('，');
  const palette=Object.keys(PageKit.roles).filter(k=>custom[k]);
  if(palette.length)$('prompt').value+='\n项目颜色覆盖预设。'+palette.map(k=>PageKit.roles[k]+' '+custom[k]).join('，');
  if(PageKit.localStyle(custom))$('prompt').value+='\n局部样式优先。'+PageKit.localText(custom)+'。';
  const copy=currentCopy();
  if(Object.values(copy).some(Boolean))$('prompt').value+='\n使用以下页面文案（仅作文字内容） '+JSON.stringify(copy);
  $('prompt').value=PromptFormat.format($('prompt').value);
  for(const key of ['full','edit'])$(key).setAttribute('aria-pressed',mode===key);
 }
 PromptFormat.onChange(()=>setMode(mode));
 $('full').onclick=()=>setMode('full');$('edit').onclick=()=>setMode('edit');
 $('use').onclick=()=>{setMode(mode);$('panel').showModal()};
 $('close').onclick=()=>$('panel').close();
 async function copy(value,field,status,success){
  try{await navigator.clipboard.writeText(value);status.textContent=success;if(field===$('prompt'))document.getElementById("starLink")&&status.append(document.getElementById("starLink").content.cloneNode(true));if(field===$('prompt'))window.studioStats?.event('copy')}
  catch{field.value=value;field.hidden=false;field.focus();field.select();status.textContent='请手动复制已选内容。'}
 }
 $('copy').onclick=()=>copy($('prompt').value,$('prompt'),$('status'),'指令已复制');
 $('share').textContent=web?'复制链接':'复制编号';
 $('share').onclick=()=>copy(web?url():(!scene&&$('variant').selectedIndex===0?Object.values(state).join(' '):[PageTemplates.scenes[scene]?.[0],...Object.values(state),$('variant').selectedOptions[0].textContent].filter(Boolean).join(' ')),$('manual'),$('message'),web?'已复制方案链接，演示数据不会分享。':'已复制编号，可粘贴给助手。');
 if(scene){
  plan=PageAdvice.recommend(sceneBrief()+' '+codes(),window.galleryData.items,{device:phone?'mobile':'desktop'});
 }
 render(true);
 if(params.get('compare')==='design'&&params.get('install')!=='1'){
  incoming=sharedOptions(state);$('compareDesigns').click();
 }
})();
