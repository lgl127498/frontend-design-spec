const nav=document.querySelector('nav');
const buttons=[];

const groupIcon=['M4 4l5 16 3-7 7-3Z M13 13l6 6','M4 6h16M4 12h10M4 18h16','M2 4h20v16H2zM2 9h20','M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13','M12 2a10 10 0 1 1-.01 0M7 12l3 3 7-7','M3 4h12v16H3zM19 5v14M8 12h14m-3-3 3 3-3 3'];
const ofGroup=g=>examples.filter(v=>v.group===g);
const memory=new Map();
for(const [idx,g] of groups.entries()){
 const b=document.createElement('button');
 icons[g]=groupIcon[idx];
 b.innerHTML=icon(g)+g;
 b.onclick=()=>select(memory.get(g)||ofGroup(g)[0]);
 $('groups').append(b);
}
for(const v of examples){
 const row=document.createElement('button');
 row.style.setProperty('--tone',v.tone);
 row.innerHTML=icon(icons[v.art]?v.art:v.group)+v.name+'<small>'+v.id+'</small>';
 row.onclick=()=>select(v);
 buttons.push(row);nav.append(row);
}
function select(v){
 if(!v)return;
 item=v;memory.set(v.group,v);
 if($('sheet').open)$('sheet').close();
 if($('finder').open)$('finder').close();
 const list=ofGroup(item.group);
 $('group').textContent=item.group==='转场'?'页面转场':item.group+'动效';
 $('amount').textContent=(list.indexOf(v)+1)+' / '+list.length;
 for(const [i,b] of [...$('groups').children].entries())b.setAttribute('aria-pressed',groups[i]===item.group);
 $('choose').replaceChildren(...list.map(opt=>new Option(opt.id+'　'+opt.name,opt.id)));
 $('choose').value=item.id;
 buttons.forEach((el,n)=>{
  el.hidden=examples[n].group!==item.group;
  if(item===examples[n])el.setAttribute('aria-current','true');else el.removeAttribute('aria-current');
 });
 $('title').textContent=item.name;
 $('id').textContent=item.id;
 $('params').textContent=item.ms+' ms · '+item.param;
 $('usage').textContent=item.use;
 try{history.replaceState(null,'','#'+item.id)}catch{}
 mount();
}
function route(){
 const code=location.hash.slice(1).toUpperCase();
 const match=examples.find(v=>v.id===code);
 select(match||examples[0]);
 if(code&&!match)report('未找到编号，已显示首款');
}
addEventListener('hashchange',route);
$('choose').onchange=e=>select(examples.find(v=>v.id===e.target.value));
function step(delta){
 const list=ofGroup(item.group);
 select(list[(list.indexOf(item)+delta+list.length)%list.length]);
}
$('prev').onclick=()=>step(-1);
$('next').onclick=()=>step(1);
$('replay').onclick=()=>{mount();trigger.click()};
function results(){
 const q=$('keyword').value.trim().toLowerCase();
 const {items,matched,group,unknown}=lookup(q);
 const partial=examples.filter(v=>[v.name,v.alias,v.group,v.id].some(s=>s.toLowerCase().includes(q)));
 const recognized=matched||group||/^(动效|交互动效|动画|motion)$/.test(q)||(!unknown.length&&/^fx[0-9]/.test(q));
 const found=partial.length?partial:(recognized?items:[]);
 $('hits').replaceChildren();
 if(!found.length){$('hits').textContent='没有匹配的动效。试试「磁吸」或「FX09」。';return}
 for(const v of found){
  const b=document.createElement('button');
  b.innerHTML='<small>'+v.id+'</small>'+v.name+'<small>'+v.group+'</small>';
  b.onclick=()=>{$('finder').close();select(v)};
  $('hits').append(b);
 }
 $('hits').scrollTop=0;
}
$('keyword').oninput=results;
$('keyword').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('hits').querySelector('button')?.click()}};
$('search').onclick=()=>{$('keyword').value='';results();$('finder').showModal();$('keyword').focus()};
$('dismiss').onclick=()=>$('finder').close();
function modes(){
 $('plain').setAttribute('aria-pressed',!motion);
 $('animated').setAttribute('aria-pressed',motion);
 $('animated').disabled=reduce.matches;
 $('slow').disabled=!timed();
 $('slow').setAttribute('aria-pressed',slow);
}
$('slow').onclick=()=>{slow=!slow;modes();$('replay').click()};
$('plain').onclick=()=>{motion=false;slow=false;modes();$('replay').click()};
$('animated').onclick=()=>{motion=true;modes();$('replay').click()};
reduce.addEventListener('change',()=>{motion=!reduce.matches;slow=false;modes();mount()});
$('prompt').onclick=()=>{
 $('caption').textContent=item.id+' · '+item.name;
 $('text').value=motionPrompt(item);
 $('msg').textContent='可编辑后复制给 AI';
 $('sheet').showModal();
};
$('close').onclick=()=>$('sheet').close();
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('text').value);$('msg').textContent='已复制';window.studioStats?.event('copy',item.id)}
 catch{$('text').focus();$('text').select();$('msg').textContent='已选中，请手动复制'}
};
modes();route();
