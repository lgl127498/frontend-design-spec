(()=>{
 const {items,groups}=window.galleryData;
 const {search,prompt}=window.UIIndex;
 const by=id=>document.getElementById(id);
 const icons={
  topbar:'M3 4h18v16H3z M3 9h18',bottom:'M3 4h18v16H3z M3 15h18 M8 15v5 M16 15v5',
  tabs:'M3 7h18v13H3z M4 4h6v3 M14 4h6v3',pager:'M7 8l-4 4 4 4 M17 8l4 4-4 4 M11 9h2v6',
  steps:'M3 12h18 M3 9v6 M12 9v6 M21 9v6',button:'M2 7h20v10H2z M8 12h8',
  input:'M2 6h20v12H2z M7 9v6',choice:'M3 4h18v16H3z M7 11l4 4 6-6',
  switch:'M8 6h8a6 6 0 1 1 0 12H8A6 6 0 1 1 8 6 M16 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4',
  calendar:'M3 6h18v15H3z M3 10h18 M8 3v5 M16 3v5 M8 15h2 M14 15h2',
  upload:'M12 16V3 M6 9l6-6 6 6 M3 15v6h18v-6',
  notice:'M4 17h16l-2-4V9a6 6 0 1 0-12 0v4z M10 21h4',
  empty:'M3 9l4-5h10l4 5v11H3z M3 11h6l1 3h4l1-3h6',
  loading:'M21 12a9 9 0 1 1-9-9 M17 4l2 2',card:'M3 4h18v16H3z M7 9h10 M7 14h6',
  chart:'M3 3v18h18 M7 16v-6 M12 16V5 M17 16v-4',
  timeline:'M6 4v16 M4 6h4 M4 12h4 M4 18h4 M12 6h8 M12 12h6 M12 18h8',
  all:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  sidebar:'M3 4h18v16H3z M10 4v16',modal:'M3 5h18v14H3z M7 10h10 M7 14h5',
  breadcrumb:'M2 8l4 4-4 4 M10 8l4 4-4 4 M18 8l4 4-4 4',
  accordion:'M3 5h18 M3 19h18 M3 9h18v6H3z',tooltip:'M3 4h18v12h-7l-4 5v-5H3z M8 10h8',
  table:'M3 4h18v16H3z M3 9h18 M3 14h18 M10 9v11',filter:'M3 4h18l-7 9v6l-4 2v-8z'
 };
 const categories=[{key:'all',name:'全部组件',description:'按需组合不同类型的组件，复制新建或修改指令。'},...groups];
 const selected=new Map();
 const favorites=new Map();
 function flagKey(kind,code){return 'fds.v1.'+kind+'.'+code}
 for(const kind of ['like','save']){
  const values=new Set();
  favorites.set(kind,values);
  try{
   for(const {code} of items)if(localStorage.getItem(flagKey(kind,code))==='1')values.add(code);
  }catch{} // Restricted storage still permits in-memory favorites.
 }
 const libraryLists=[['saved','我的收藏','save'],['liked','我的点赞','like']];
 for(const [key,name,kind] of libraryLists){
  categories.splice(1,0,{key,name,description:'仅保存在当前浏览器。',kind});
  icons[key]=kind==='like'?'M12 20L3 11C-2 5 7 0 12 6C17 0 26 5 21 11Z':'M5 3H19V21L12 16L5 21Z';
 }
 function updateTotals(){
  for(const [key,name,kind] of libraryLists){
   const n=favorites.get(kind).size;
   by('families').querySelector('[data-family='+key+'] small').textContent=n;
   menu.querySelector('[value='+key+']').textContent=name+' · '+n+' 款';
  }
 }
 function addReactions(host,v){
  const actions=document.createElement('div');
  actions.className='reactions';
  for(const [key,name,kind] of libraryLists){
   const button=document.createElement('button'),values=favorites.get(kind);
   const label=name.slice(2);
   button.className=kind;
   button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
   const paint=()=>{
    const active=values.has(v.code);
    pressed(button,active);
    button.title=active?'取消'+label:label;
    button.setAttribute('aria-label',button.title+' '+v.code);
   };
   button.onclick=()=>{
    const adding=!values.has(v.code);
    if(adding)values.add(v.code);else values.delete(v.code);
    let persisted=true;
    try{
     if(adding)localStorage.setItem(flagKey(kind,v.code),'1');
     else localStorage.removeItem(flagKey(kind,v.code));
    }catch{persisted=false}
    paint();updateTotals();
    window.studioStats?.event(adding?kind:'un'+kind,v.code);
    if(!adding&&category===key&&!query.value.trim())render();
    if(!persisted)by('actionStatus').textContent='浏览器限制了存储，本次修改仅在当前页面有效。';
   };
   paint();actions.append(button);
  }
  host.append(actions);
 }

 let category='sidebar',phone=false,mode='edit',single=null,live=false,dispose=null,comparing=false;
 let variants=[],pending=[],routeError='';
 const isWeb=['https:','http:'].includes(location.protocol);
 by('share').textContent=isWeb?'复制链接':'复制查询指令';
 const grid=by('grid'),query=by('query');
 const narrow=matchMedia('(max-width:680px)');
 let page=0,signature='',pageSize=2,anchor='';
 function paginate(){
  const key=variants.map(v=>v.code).join(',');
  if(key!==signature)page=0;
  signature=key;
  // Keep explicitly compared examples together, including on small screens.
  pageSize=comparing&&variants.length>0&&variants.length<=4?variants.length:(narrow.matches?1:2);
  if(anchor){
   page=Math.max(0,Math.floor(variants.findIndex(v=>v.code===anchor)/pageSize));
   anchor='';
  }
  const pages=Math.ceil(variants.length/pageSize);
  page=Math.max(0,Math.min(page,pages-1));
  by('pager').hidden=pages<=1;
  by('position').textContent=(page+1)+' / '+pages;
  by('prev').disabled=!page;by('next').disabled=page+1>=pages;
  by('results').scrollTop=0;
 }
 by('prev').onclick=()=>{page--;render()};
 by('next').onclick=()=>{page++;render()};
 narrow.addEventListener('change',()=>{
  if(!comparing){anchor=variants[page*pageSize]?.code;render()}
 });
 const subset=k=>{
  const kind=categories.find(g=>g.key===k)?.kind;
  if(kind)return items.filter(x=>favorites.get(kind).has(x.code));
  return k==='all'?items:items.filter(x=>x.component===k);
 };
 const pressed=(el,yes)=>el.setAttribute('aria-pressed',String(yes));
 const sections=[['浏览',['all','saved','liked']],...Object.entries(window.UIIndex.sections)];
 by('total').textContent=groups.length+' 类 · '+items.length+' 款';
 const menu=by('familyMenu');
 menu.add(new Option('搜索结果',''));menu.options[0].disabled=true;menu.options[0].hidden=true;
 menu.onchange=()=>{by('families').querySelector('[data-family="'+menu.value+'"]').click()};
 for(const [label,keys] of sections){
  const block=document.createElement('optgroup');block.label=label;menu.append(block);
  if(keys[0]!=='all'){
   const text=document.createElement('div');text.className='section-label';text.textContent=label;by('families').append(text);
  }
  for(const key of keys){
  const g=categories.find(x=>x.key===key);
  block.append(new Option(g.name+' · '+subset(key).length+' 款',key));
  const b=document.createElement('button');
  b.dataset.family=g.key;
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[g.key]+'"/></svg>'+g.name+'<small>'+subset(g.key).length+'</small>';
  b.onclick=()=>{query.value='';category=g.key;resetView();render()};
  by('families').append(b);
  }
 }
 function updateCards(){
  by('count').textContent=selected.size;
  for(const card of grid.querySelectorAll('article')){
   const yes=selected.get(card.dataset.component)?.id===card.id;
   card.classList.toggle('selected',yes);
   const pick=card.querySelector('.pick');
   pressed(pick,yes);pick.textContent=yes?'✓ 已选':'＋ 选用';
  }
 }
 function render(){
  const term=query.value.trim();
  const group=categories.find(g=>g.key===category);
  variants=routeError?[]:term?search(items,term):subset(category);
  paginate();
  if(dispose){dispose();dispose=null}
  by('manual').hidden=true;
  by('actionStatus').textContent='';
  const personal=!!group.kind&&!term;
  by('share').hidden=personal;
  by('share').disabled=personal||!variants.length||Boolean(window.UIIndex.resolveIds(items,term).unknown.length);
  by('live').disabled=!variants.length;
  pressed(by('desktop'),!phone);pressed(by('mobile'),phone);
  pressed(by('live'),live);pressed(by('still'),!live);
  updateTray();
  const ids=variants.map(v=>v.code);
  const state=new URLSearchParams();
  if(term&&ids.length)state.set(ids.length>1?'compare':'id',ids.join(','));
  else if(!term)state.set('family',category);
  if(phone)state.set('device','mobile');
  if(live)state.set('live','1');
  if(page&&!personal)state.set('at',variants[page*pageSize].code);
  if(!routeError&&(personal||variants.length)&&!window.UIIndex.resolveIds(items,term).unknown.length){
   const hash=(!page&&!phone&&!live&&!term&&(!location.search||isWeb))?category:state.toString().replaceAll('%2C',',');
   if(isWeb)history.replaceState(null,'',location.pathname+'#'+hash);
   else if(location.hash!=='#'+hash)history.replaceState(null,'','#'+hash);
  }
  menu.value=term?'':category;
  for(const b of by('families').querySelectorAll('button'))pressed(b,!term&&b.dataset.family===category);
  by('title').textContent=comparing?'样式对比':term&&variants.length===1?variants[0].name:term?'搜索结果':group.name;
  by('summary').textContent=variants.length?variants.length+' 款 · '+(term?'按匹配程度排列':phone&&group.mobile?group.mobile:group.description):'没有匹配的样件。试试「弹窗」「S02」或「左边菜单太占地方」。';
  if(personal&&!variants.length)by('summary').textContent='还没有记录。选一个分类，点爱心点赞或点书签收藏。';
  const kind=window.UIIndex.browseKind(term);
  if(kind==='overview')by('summary').textContent=groups.length+' 类 · '+variants.length+' 款';
  if(kind==='navigation')by('summary').textContent=variants.length+' 款 · 侧边栏、顶部导航和底部导航';
  const {unknown}=window.UIIndex.resolveIds(items,term);
  if(unknown.length)by('summary').textContent='未找到 '+unknown.join('、')+'。'+(variants.length?'以下只展示已匹配的编号。':'请检查编号。');
  if(routeError)by('summary').textContent=routeError;
  if(live&&variants.length&&!unknown.length)by('summary').textContent=variants.length+' 款 · 可直接操作，切换设备会重置样件。';
  const fx=by('fxResult');
  const result=MotionIndex.lookup(term||'按钮动效');
  const showFX=term?(result.explicit||(!variants.length&&result.matched)):category==='button';
  fx.hidden=!!routeError||!showFX||!result.items.length;
  const first=result.items[0];
  fx.href='motion.html'+(first?'#'+first.id:'');
  fx.textContent=result.items.length===1?'试用 '+first.id+' · '+first.name+' →':
    '试用 '+result.items.length+' 款'+(result.group||'交互')+'动效 →';
  const onlyMotion=!fx.hidden&&!variants.length;
  by('tools').hidden=onlyMotion;
  document.querySelector('.heading .switch').hidden=onlyMotion;
  if(onlyMotion)by('summary').textContent='交互动效 · 可重播、慢放和复制提示词';
  const comparison=term?null:group.comparison;
  by('comparison').hidden=phone||!comparison||Boolean(routeError);
  if(comparison)by('comparison').href=comparison;
  grid.replaceChildren();grid.classList.toggle('phone',phone);
  grid.hidden=live;by('interactive').hidden=!live;
  if(live){
   const visible=variants.slice(page*pageSize,(page+1)*pageSize);
   dispose=UICompare.mount(by('interactive'),visible,{phone,choose:show,viewport:by('results')});
   for(const [i,card] of [...by('interactive').children].entries()){
    addReactions(card.querySelector('.live-actions'),visible[i]);
    card.dataset.code=visible[i].code;
   }
   window.studioStats?.observe(by('interactive'),true);
   return;
  }
  for(const [index,v] of variants.entries()){
   const card=by('card').content.firstElementChild.cloneNode(true);
   const node=selector=>card.querySelector(selector);
   card.id=v.id;card.dataset.component=v.component;card.dataset.code=v.code;
   const img=node('img');
   card.hidden=Math.floor(index/pageSize)!==page;
   if(card.hidden)img.loading='lazy';
   node('.shot').setAttribute('aria-label','试用 '+v.code+' '+v.name);
   node('.shot').onclick=()=>{
    live=true;render();
    const card=by('interactive').children[index%pageSize];
    card.scrollIntoView({block:'nearest'});
    card.querySelector('button').focus({preventScroll:true});
   };
   img.width=phone?390:720;img.height=phone?660:462;
   img.alt=v.name+(phone?'手机':'桌面')+'实图';
   img.src=node('.image').href=phone?v.mobilePreview:v.preview;
   node('h2').textContent=v.name;
   if(!card.hidden)addReactions(node('.line'),v);
   node('code').textContent=v.code+' · '+v.id;
   node('.scene').textContent=v.scene;
   node('.cost').textContent='取舍　'+v.tradeoff;
   node('.behavior').textContent=v.behavior;
   node('.params').textContent=Object.entries(v.parameters).map(([k,val])=>k+' '+val).join(' · ');
   node('.narrow').textContent='手机　'+v.mobile;
   node('.source').href=v.source;
   node('.add').onclick=()=>toggle(v);
   node('.single').onclick=()=>show(v);
   node('.pick').onclick=()=>{
    if(selected.get(v.component)===v)selected.delete(v.component);
    else selected.set(v.component,v);
    updateCards();
   };
   grid.append(card);
  }
  updateCards();updateTray();
  window.studioStats?.observe(grid,false);
 }
 const choices=()=>single?[single]:[...selected.values()];
 function updatePrompt(){
  const list=choices();
  const content=prompt(list,mode);
  const brief=by('brief').value.trim();
  const prefix='$frontend-design-spec '+mode+' ';
  const command=list.length?prefix+(brief?brief+'。':'')+content.slice(prefix.length):'';
  by('prompt').value=PromptFormat.format(command,list);
  by('notice').textContent=list.length?'复制后粘贴给助手执行。每类只保留最后选中的一款。':'请先在卡片上选择要组合的样件。';
  by('copy').disabled=!list.length;
  by('clear').hidden=Boolean(single)||!list.length;
  for(const id of ['edit','full'])pressed(by(id),id===mode);
 }
 function show(one){
  single=one;
  by('picks').replaceChildren();
  for(const v of choices()){
   const row=document.createElement('div');row.className='chosen';
   row.textContent=v.name+' · '+v.id;
   if(!single){
    const remove=document.createElement('button');remove.textContent='移除';
    remove.onclick=()=>{selected.delete(v.component);show(null);updateCards();by('close').focus()};
    row.append(remove);
   }
   by('picks').append(row);
  }
  by('heading').textContent=single?'引用这一款':'已选组合';
  updatePrompt();
  if(!by('commands').open)by('commands').showModal();
 }
 by('basket').onclick=()=>show(null);
 by('close').onclick=()=>by('commands').close();
 by('clear').onclick=()=>{selected.clear();updateCards();by('commands').close()};
 PromptFormat.onChange(updatePrompt);
 by('brief').oninput=updatePrompt;
 for(const id of ['edit','full'])by(id).onclick=()=>{mode=id;updatePrompt()};
 by('copy').onclick=async()=>{
  const area=by('prompt'),code=single?.code;
  try{await navigator.clipboard.writeText(area.value);by('notice').textContent='指令已复制。';document.getElementById("starLink")&&by('notice').append(document.getElementById("starLink").content.cloneNode(true));window.studioStats?.event('copy',code)}
  catch{area.focus();area.select();by('notice').textContent='已选中指令，请手动复制。'}
 };
 for(const id of ['desktop','mobile'])by(id).onclick=()=>{
  phone=id==='mobile';
  pressed(by('desktop'),!phone);pressed(by('mobile'),phone);
  render();
 };
 function resetView(){
  live=false;comparing=false;routeError='';
 }
 function toggle(v){
  if(pending.includes(v))pending=pending.filter(x=>x!==v);
  else pending.push(v);
  if(comparing){
   if(pending.length<2){resetView();query.value=''}
   else query.value=pending.map(v=>v.code).join(' ');
   render();
  }else updateTray();
 }
 function updateTray(){
  by('tray').hidden=!pending.length;
  by('tags').replaceChildren();
  for(const v of pending){
   const button=document.createElement('button');
   button.textContent=v.code+' ×';
   button.setAttribute('aria-label','移除对比 '+v.name);
   button.onclick=()=>toggle(v);
   by('tags').append(button);
  }
  by('compare').hidden=comparing;
  by('compare').disabled=pending.length<2;
  by('compare').textContent=pending.length<2?'再选一款':'开始对比';
  by('clearCompare').textContent=comparing?'退出对比':'清空';
  for(const card of grid.children){
   const yes=pending.some(v=>v.id===card.id);
   const button=card.querySelector('.add');
   pressed(button,yes);button.textContent=yes?'已加入':'对比';
  }
 }
 by('clearCompare').onclick=()=>{
  pending=[];
  if(comparing){query.value='';resetView();render()}else updateTray();
 };
 by('compare').onclick=()=>{
  comparing=true;live=true;query.value=pending.map(x=>x.code).join(' ');render();
  by('live').focus({preventScroll:true});
 };
 by('still').onclick=()=>{live=false;render()};
 by('live').onclick=()=>{live=true;render()};
 by('share').onclick=async()=>{
  const codes=variants.map(v=>v.code);
  const state=new URLSearchParams();
  if(query.value.trim())state.set(codes.length===1?'id':'compare',codes.join(','));
  if(phone)state.set('device','mobile');
  if(live)state.set('live','1');
  if(page)state.set('at',variants[page*pageSize].code);
  const url=new URL(location.href);
  url.search=state.toString().replaceAll('%2C',',');
  url.hash=query.value.trim()?'':category;
  const label=query.value.trim()?codes.join(' '):category==='all'?'有哪些组件？':categories.find(g=>g.key===category).name;
  const value=isWeb?url.href:'$frontend-design-spec styles '+label+(phone?' 手机效果':'')+(live?' 提供交互预览':'');
  const status=by('actionStatus'),field=by('manual');
  try{await navigator.clipboard.writeText(value);status.textContent=isWeb?'链接已复制':'查询指令已复制，可粘贴给助手。'}
  catch{field.hidden=false;field.value=value;field.focus();field.select();status.textContent='请手动复制选中的内容。'}
 };
 query.oninput=()=>{
  resetView();
  if(/手机|移动端|小屏|\bmobile\b/i.test(query.value))phone=true;
  else if(/桌面|\bdesktop\b/i.test(query.value))phone=false;
  render();
 };
 by('example').onclick=()=>{query.value='左边菜单太占地方';query.oninput()};
 function route(){
  resetView();pending=[];query.value='';
  const hash=location.hash.slice(1);
  const state=new URLSearchParams(hash.includes('=')?hash:location.search);
  anchor=state.get('at');
  const group=state.get('family')||(!hash.includes('=')?hash:'');
  category=categories.find(g=>g.key===group)?.key||'sidebar';
  phone=state.get('device')==='mobile';
  const compare=state.has('compare')&&!group;
  const ids=group&&group!==category?group:group?null:state.get(compare?'compare':'id');
  if(state.has('device')&&!['desktop','mobile'].includes(state.get('device')))routeError='设备参数无效，请选择桌面或手机。';
  if(ids!==null){
   const codes=ids.split(',').map(x=>x.trim().toUpperCase());
   const matched=codes.map(code=>items.find(v=>[v.id,v.code,v.code.replace(/^([A-Z])0/,'$1')].includes(code)));
   if(matched.some(x=>!x)||new Set(matched).size!==codes.length||(!compare&&codes.length!==1)){
    routeError='链接中的编号无效或重复，请重新选择样件。';
   }else{
    category=matched[0].component;
    query.value=matched.map(x=>x.code).join(' ');
    comparing=matched.length>1;
    if(comparing)pending=matched;
   }
  }
  if(!routeError)live=state.get('live')==='1';
  render();
 }
 // The walkthrough operates on the same samples and commands as normal browsing.
 let step=0,previous=null;
 function endTour(restore=false){
  if(!previous)return;
  if(restore){
   ({category,phone,live,comparing,pending,routeError,page,signature}=previous);
   query.value=previous.term;
  }
  by('walk').hidden=true;
  previous=null;step=0;
  if(restore){render();by('tour').focus()}
 }
 function advance(){
  step++;
  if(step===1){
   previous={category,phone,live,comparing,pending,routeError,page,signature,term:query.value};
   by('walk').hidden=false;
   by('step').textContent='1/3  用名称或编号找样式，试试搜索「弹窗」。';
   by('advance').textContent='搜索弹窗';
   by('advance').focus();
  }else if(step===2){
   pending=[];query.value='弹窗';query.oninput();
   by('step').textContent='2/3  点击实图可直接试用。看看 M04 的手机效果。';
   by('advance').textContent='试用 M04';
  }else if(step===3){
   query.value='M04';phone=true;live=true;render();
   by('step').textContent='3/3  试用后复制指令给 AI。';
   by('advance').textContent='引用指令';
  }else{
   endTour();by('tour').focus();show(variants[0]);
  }
 }
 by('tour').onclick=()=>previous?endTour(true):advance();
 by('advance').onclick=advance;
 by('skip').onclick=()=>endTour(true);
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&previous&&!document.querySelector('dialog[open]'))endTour(true);
 });
 document.addEventListener('click',e=>{
  if(previous&&!e.target.closest('#walk,#tour'))endTour();
 },true);
 query.addEventListener('input',()=>endTour());
 menu.addEventListener('change',()=>endTour());
 window.addEventListener('hashchange',()=>{endTour();route()});
 route();
})();
