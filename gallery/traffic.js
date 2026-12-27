// This file is included only in the hosted build, before any URL normalization.
(()=>{
 const {hostname,protocol,pathname,search}=location;
 const root=hostname==='tomorrow-wksp.github.io'?'/':hostname==='lgl127498.github.io'?'/frontend-design-spec/':'';
 if(!root||protocol!=='https:'||!pathname.startsWith(root)||window.top!==window.self)return;
 if(document.documentElement.dataset.redirect)return;
 const page={'':'home','index.html':'home','gallery/motion.html':'motion','gallery/':'gallery','gallery/index.html':'gallery','gallery/pages.html':'studio',
  'gallery/directions-bean.html':'directions-bean','gallery/directions-post.html':'directions-post','gallery/directions-tide.html':'directions-tide',
  'gallery/cases.html':'cases','gallery/workspace.html':'workspace'}[pathname.slice(root.length)];
 const account=document.currentScript.dataset.account;
 if(!page||!/^[a-z0-9][a-z0-9-]{0,60}$/.test(account))return;
 const key='fds.analytics.off';
 const blocked=()=>navigator.doNotTrack==='1'||navigator.globalPrivacyControl===true||navigator.webdriver;
 const params=new URLSearchParams(search);
 try{
  if(params.get('stats')==='off')localStorage.setItem(key,'1');
  if(blocked()||localStorage.getItem(key))return;
 }catch{return}
 // Never forward a URL, query string, page title or an arbitrary referral domain.
 const channels={github:'github.com',xiaohongshu:'xiaohongshu.com',juejin:'juejin.cn',csdn:'csdn.net'};
 function source(){
  const tag=(params.get('utm_source')||'').toLowerCase();
  if(Object.hasOwn(channels,tag))return tag;
  if(tag==='xhs')return 'xiaohongshu';
  if(!document.referrer)return '';
  try{
   const host=new URL(document.referrer).hostname;
   if(host===hostname)return '';
   return Object.keys(channels).find(k=>host===channels[k]||host.endsWith('.'+channels[k]))||'other';
  }catch{return ''}
 }
 const channel=source();
 function send(path,event){
  try{
   if(blocked()||localStorage.getItem(key))return;
   const data=new URLSearchParams({p:path,e:event?'1':'0',rnd:String(Math.random())});
   if(channel){
    data.set('q','utm_source='+channel);
    if(Object.hasOwn(channels,channel))data.set('r','https://'+channels[channel]+'/');
   }
   fetch('https://'+account+'.goatcounter.com/count?'+data,{
    mode:'no-cors',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',keepalive:true
   }).catch(()=>{});
  }catch{} // Storage denial, content blockers and connectivity cannot affect editing.
 }
 const actions=new Set(['view','try','like','unlike','save','unsave','copy','installCopy','install','release','github']);
 function event(kind,code){
  if(!actions.has(kind))return;
  const fx=typeof code==='string'&&/^FX[0-9]{2}$/.test(code)&&window.MotionIndex?.examples.some(v=>v.id===code);
  if(fx&&!['try','copy'].includes(kind))return;
  if(code!==undefined&&!fx&&(!/^[A-Z][0-9]{2}$/.test(code)||!window.galleryData?.items.some(v=>v.code===code)))return;
  if(code===undefined&&!['install','installCopy','copy','release','github'].includes(kind))return;
  send(kind+'/'+(code||page),true);
 }
 function direction(n){
  if(page.startsWith('directions-')&&[1,2,3].includes(n))send('switch/'+page+'/'+n,true);
 }
 if(page==='home'||page==='motion'){
  const record=e=>{
   if(!e.isTrusted||!e.target.closest('#stage,#again,#replay'))return;
   if(e.type==='keydown'&&!['Enter',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
   const code=document.getElementById('stage')?.dataset.id;
   if(code&&!seen.has('try'+code)){event('try',code);seen.add('try'+code)}
  };
  for(const name of ['pointerdown','keydown','click'])document.addEventListener(name,record,true);
 }
 const seen=new Set(),timers=new Map();
 let observer,host,live;
 function observe(container,interactive){
  host=container;live=interactive;
  observer?.disconnect();
  timers.forEach(clearTimeout);timers.clear();
  if(!window.IntersectionObserver||document.hidden)return;
  observer=new IntersectionObserver(entries=>{
   for(const {target,intersectionRatio} of entries){
    clearTimeout(timers.get(target));
    const code=target.dataset.code;
    if(intersectionRatio<0.5||!code)continue;
    timers.set(target,setTimeout(()=>{
     if(document.hidden||!target.isConnected||target.hidden||target.clientHeight<24)return;
     if(!interactive&&!target.querySelector('img')?.naturalWidth)return;
     for(const action of (interactive?['view','try']:['view'])){
      if(!seen.has(action+code)){event(action,code);seen.add(action+code)}
     }
    },800));
   }
  },{threshold:0.5});
  for(const card of host.querySelectorAll('article[data-code]:not([hidden])')){
   const target=card.querySelector(interactive?'.live-frame':'.shot');
   if(target){target.dataset.code=card.dataset.code;observer.observe(target)}
  }
 }
 let counted=false;
 function visible(){
  if(!document.hidden&&!counted){counted=true;send('/'+page,false)}
  if(host)observe(host,live);
 }
 document.addEventListener('visibilitychange',visible);
 document.addEventListener('click',e=>{
  const el=e.target.closest('a,button');
  if(!el||!e.isTrusted)return;
  if(el.id==='installSkill'||el.hasAttribute('data-install'))event('install');
  if(el.href==='https://github.com/lgl127498/frontend-design-spec/releases')event('release');
  if(el.href==='https://github.com/lgl127498/frontend-design-spec'){
   if(el.hasAttribute('data-after-copy'))send('github/'+page+'/after-copy',true);
   else event('github');
  }
  if(el.href==='https://skills.sh/lgl127498/frontend-design-spec/frontend-design-spec')send('skills/'+page,true);
 },true);
 window.studioStats={event,observe,direction};
 window.addEventListener('DOMContentLoaded',()=>{if(!document.body.classList.contains('loading'))visible()},{once:true});
})();
