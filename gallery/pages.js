(()=>{
 const $=id=>document.getElementById(id);
 const {groups,resolve,describe}=PageKit;
 const preview=$('preview');
 const params=new URLSearchParams(location.search);
 const labels={page:'页面模板',style:'视觉风格',color:'配色',font:'字体搭配'};
 let state,mode='full',phone=params.get('device')==='mobile';
 try{state=resolve((params.get('ids')||'PG01').split(',').map(s=>s.toUpperCase()))}
 catch{state=resolve();$('message').textContent='链接中有无效或重复的方案编号，已显示默认方案。'}
 function choose(key,id){
  $('message').textContent='';$('manual').hidden=true;
  if(id===state[key])return;
  if(key==='page'){state=resolve([id]);render(true)}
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
  url.search='?ids='+codes()+(phone?'&device=mobile':'');url.hash='';
  return url.href;
 }
 const web=['https:','http:'].includes(location.protocol);
 function device(mobile){
  phone=mobile;preview.classList.toggle('phone',phone);
  $('wide').setAttribute('aria-pressed',!phone);$('phone').setAttribute('aria-pressed',phone);
  $('manual').hidden=true;
  if(web)history.replaceState(null,'',url());
 }
 function updateTheme(){preview.contentWindow.postMessage({type:'theme',value:PageTemplates.config(state)},'*')}
 preview.onload=updateTheme;
 window.addEventListener('message',e=>{
  if(e.source===preview.contentWindow&&e.data?.type==='resize'&&e.data.page===state.page&&Number.isFinite(e.data.height)){
   preview.style.height=Math.min(3200,Math.max(440,e.data.height+2))+'px';
  }
 });
 function render(changePage){
  for(const [key,group] of Object.entries(groups)){
   $('select-'+key).value=state[key];
   for(const id of Object.keys(group))$(id).setAttribute('aria-pressed',state[key]===id);
  }
  $('recipe').textContent=Object.values(state).join(' · ');
  $('name').textContent=groups.page[state.page].name+' · '+groups.style[state.style].name;
  $('note').textContent=groups.style[state.style].note;$('cost').textContent=groups.page[state.page].cost;
  if(changePage)preview.srcdoc=PageTemplates.html(state);else updateTheme();
  device(phone);
 }
 $('wide').onclick=()=>device(false);$('phone').onclick=()=>device(true);
 $('reset').onclick=()=>{state=resolve([state.page]);render(false);$('message').textContent='已恢复当前模板推荐搭配。'};
 $('export').onclick=()=>{
  const blob=new Blob([PageTemplates.html(state)],{type:'text/html;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=Object.values(state).join('-')+'.html';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  $('message').textContent='已请求下载独立 HTML，打开时使用初始演示数据。';
 };
 function setMode(m){
  mode=m;
  $('prompt').value=describe(state,mode);$('status').textContent='';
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
 $('share').onclick=()=>copy(web?url():Object.values(state).join(' '),$('manual'),$('message'),web?'已复制方案链接，演示数据不会分享。':'已复制编号，可粘贴给助手。');
 render(true);
})();
