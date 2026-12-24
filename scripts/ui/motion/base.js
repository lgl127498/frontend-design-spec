
'use strict';
const $=id=>document.getElementById(id);
const icons={
 magnet:'M4 4h5v10a3 3 0 0 0 6 0V4h5v10a8 8 0 0 1-16 0zM4 9h5m6 0h5',
 ripple:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1',
 shine:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM19 3v4m-2-2h4',
 hold:'M6 9a7 7 0 0 1 14 1v4M3 15v-4m4 7v-7a5 5 0 0 1 10 0v7M10 21l1-10a1 1 0 0 1 2 0v4m0 3v3',
 tabs:'M3 6h18M3 12h4m3 0h4m3 0h4M3 17h5',
 menu:'M3 5h18M3 12h18M3 19h18',
 spring:'M3 6h18v12H3zM10 6v12',
 dock:'M3 4h18v16H3zM3 14h18M11 17h2',
 rail:'M3 4h18v16H3zM9 4v16M13 12h4',
 expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5M9 9h6v6H9z',
 sheet:'M3 9h18v12H3zM9 13h6m-6-8h6',
 blur:'M12 2q-7 8-7 13a7 7 0 1 0 14 0Q19 10 12 2zM9 15l3 3',
 popover:'M3 4h18v12H10l-4 4v-4H3zM8 10h8',
 drawer:'M3 4h18v16H3zM13 4v16m4-8h1',
 dialog:'M3 5h18v14H3zM7 10h10m-5 5h5',
 sort:'M5 5h9M5 11h6M5 17h5M17 7v13m-3-3 3 3 3-3',
 stagger:'M3 6h9M7 12h9M11 18h9',
 swipe:'M8 6h12v12H8M2 12h13m-9-4-4 4 4 4',
 sorter:'M7 4v16m-4-4 4 4 4-4M17 20V4m-4 4 4-4 4 4',
 detail:'M4 5h16M4 19h16m-12-9 4 4 4-4',
 numbers:'M10 3L6 21M18 3l-4 18M4 9h17M3 15h17',
 success:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7',
 error:'M12 2L2 21h20zM12 9v5m0 3v.2',
 zoom:'M9 3H3v6M3 3l7 7m5 11h6v-6m0 6-7-7',
 iris:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 14a4 4 0 1 1 8 0 4 4 0 1 1-8 0',
 parallax:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
 push:'M4 4h16v16H4zM15 12H2m8-5 5 5-5 5',
 flip:'M3 5l9-2v18l-9-2zM15 5h6v14h-6',
 railIcon:'M14 6l-6 6 6 6',
 undo:'M9 4L3 10l6 6M3 10h11a7 7 0 0 1 7 7v2',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 trash:'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3M10 10v7m4-7v7',
 moon:'M21 14a9 9 0 0 1-11-11A9 9 0 1 0 21 14Z',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19',
 plus:'M4 12h16M12 4v16',file:'M5 2h9l5 5v15H5ZM14 2v6h5M8 12h8m-8 4h5',
 photo:'M3 3H21V21H3ZM3 17l5-5 3 3 4-5 6 7M8 7h1v1H8Z',
 heart:'M12 21C8 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-6 10-10 13Z',
 toggle:'M7 5h10a7 7 0 1 1 0 14H7A7 7 0 1 1 7 5Zm10 4a3 3 0 1 0 0 6 3 3 0 1 0 0-6',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',check:'M4 12l5 5L20 6',off:'M6 6l12 12M6 18L18 6',
 send:'M2 10 22 2l-8 20-3-9Zm9 3L22 2'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
const {examples,groups,lookup,prompt:motionPrompt}=MotionIndex;
const stage=$('stage'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let item,slow=false,motion=!reduce.matches,active=false,epoch=0,trigger,cleanup=()=>{};
const timed=()=>motion&&!reduce.matches;
const duration=ms=>ms*(slow?2:1);
const report=s=>$('status').textContent=s;
function animate(el,frames,ms=item.ms,easing='cubic-bezier(.2,.75,.2,1)'){
 if(!timed()||!el.animate)return;
 el.getAnimations().forEach(a=>a.cancel());
 return el.animate(frames,{duration:duration(ms),easing});
}
function frame(ms,draw,done=()=>{}){
 let start,raf;
 const tick=t=>{
  start??=t;
  const p=Math.min((t-start)/ms,1);
  draw(p);
  if(p<1)raf=requestAnimationFrame(tick);else done();
 };
 raf=requestAnimationFrame(tick);
 return ()=>cancelAnimationFrame(raf);
}
function mount(){
 cleanup();cleanup=()=>{};active=false;trigger=null;stage.onkeydown=null;
 const run=++epoch;
 const art=item.art;
 stage.className='';stage.dataset.id=item.id;
 stage.style.cssText='--wash:'+item.wash+';--tone:'+item.tone;
 stage.innerHTML='<span id="hint">'+item.hint+'</span>';
 report(reduce.matches?'系统已减少动态效果':'等待操作');
 const make=(tag,cls,html='')=>{
  const el=document.createElement(tag);el.className=cls;el.innerHTML=html;stage.append(el);return el;
 };
 const button=(cls,html,label)=>{
  const el=make('button',cls,html);
  if(label)el.setAttribute('aria-label',label);
  return el;
 };
 const bind=(el,fn)=>{trigger=el;el.onclick=fn};
 if(+item.id.slice(2)>8){mountExtra({make,button,bind,run});return}
 if(art==='trash'){
  const file=make('div','file',icon('file')+'<div><b>设计草稿.pdf</b><small>示例文件 · 2.4 MB</small></div><button aria-label="删除草稿">'+icon('trash')+'</button>');
  bind(file.querySelector('button'),()=>{
   const w=file.offsetWidth,h=file.offsetHeight;
   const undo=button('restore',icon('undo')+'撤销删除');
   undo.disabled=true;undo.style.position='absolute';undo.style.opacity='0';undo.style.pointerEvents='none';
   undo.onclick=()=>{mount();trigger.focus({preventScroll:true});report('已恢复')};
   const finish=()=>{
    file.remove();undo.disabled=false;undo.style.cssText='';if(document.activeElement===document.body)undo.focus({preventScroll:true});report('已移除');
   };
   if(!timed()){finish();return}
   report('正在移除');trigger.disabled=true;
   const canvas=make('canvas','');const ctx=canvas.getContext('2d');
   const W=stage.clientWidth,H=stage.clientHeight;
   canvas.width=W*2;canvas.height=H*2;ctx.scale(2,2);
   const points=Array.from({length:120},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);
   cleanup=frame(duration(item.ms),p=>{
    file.style.clipPath='inset(0 0 0 '+Math.min(100,p*180)+'%)';
    ctx.clearRect(0,0,W,H);
    for(const [x,y,v,f] of points){
     const k=(p-x*.55)/.45;
     if(k<0||k>1)continue;
     ctx.fillStyle=['#eb7555','#fff','#354062','#ffac76'][Math.floor(f*4)];
     ctx.globalAlpha=1-k;
     const size=3+5*v;
     ctx.fillRect((W-w)/2+x*w+k*(24+v*92),(H-h)/2+y*h-k*(16+62*f)+12*k*k,size,size);
    }
   },()=>{canvas.remove();finish()});
  });
 }else if(art==='moon'){
  const sky=make('div','sky');
  const b=button('theme',icon('moon'),'深色模式');
  b.setAttribute('aria-pressed','false');
  bind(b,e=>{
   const rect=stage.getBoundingClientRect();
   const x=e.detail?e.clientX-rect.left:rect.width/2,y=e.detail?e.clientY-rect.top:rect.height/2;
   const radius=Math.ceil(Math.hypot(Math.max(x,rect.width-x),Math.max(y,rect.height-y)));
   active=!active;b.setAttribute('aria-pressed',active);
   stage.classList.toggle('dark',active);
   stage.style.setProperty('--wash',active?item.wash:'#171b35');
   sky.style.background=active?'#171b35':item.wash;
   b.innerHTML=icon(active?'sun':'moon');
   animate(sky,[0,radius].map(r=>({clipPath:'circle('+r+'px at '+x+'px '+y+'px)'})));
   animate(b.firstChild,[{transform:'rotate(-90deg) scale(.5)'},{transform:'none'}]);
   report(active?'深色模式':'浅色模式');
  });
 }else if(art==='plus'){
  const wrap=make('div','liquid','<svg id="goo" aria-hidden="true"><defs><filter id="melt" x="-30%" y="-60%" width="160%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="8"/><feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 24 -10"/></filter></defs></svg><div class="blobs"><i></i><i></i><i></i></div><div class="faces">'+['photo','file','plus'].map((k,i)=>'<button aria-label="'+['图片','文档','快捷操作'][i]+'">'+icon(k)+'</button>').join('')+'</div>');
  const [left,right,b]=wrap.querySelectorAll('button');
  // Keep the trigger first in the keyboard traversal.
  b.parentElement.prepend(b);
  b.style.cssText='width:74px;height:74px;z-index:3';
  right.style.cssText='width:60px;height:60px';
  const paint=play=>{
   b.setAttribute('aria-expanded',active);
   const d=Math.min(94,(wrap.clientWidth-64)/2);
   [left,right].forEach((el,i)=>{
    const dx='translateX('+(i?d:-d)+'px)';
    el.disabled=!active;el.style.opacity=Number(active);
    for(const part of [wrap.querySelectorAll('i')[i],el]){
     const from=getComputedStyle(part).transform;
     part.style.transform=active?dx:'none';
     if(play)animate(part,[{transform:from},{transform:part.style.transform}],item.ms,'cubic-bezier(.42,0,.28,1)');
    }
   });
   const from=getComputedStyle(b.firstChild).transform;
   b.firstChild.style.transform=active?'rotate(45deg)':'none';
   if(play)animate(b.firstChild,[{transform:from},{transform:b.firstChild.style.transform}]);
  };
  bind(b,()=>{active=!active;paint(true);report(active?'请选择操作':'已收起')});
  wrap.onkeydown=e=>{if(e.key==='Escape'&&active){b.click();b.focus()}};
  [left,right].forEach(el=>el.onclick=()=>{b.click();b.focus();report('已选'+el.getAttribute('aria-label'))});
  paint(false);
 }else if(art==='toggle'){
  const b=button('toggle','<i>'+icon('off')+'</i>','通知');
  b.setAttribute('role','switch');b.setAttribute('aria-checked','false');
  const knob=b.firstChild;knob.style.transform='translateX(7px)';
  bind(b,()=>{
   const from=getComputedStyle(knob).transform,colour=getComputedStyle(b).backgroundColor;
   active=!active;b.setAttribute('aria-checked',active);b.style.backgroundColor=active?item.tone:'#a1aabe';
   knob.innerHTML=icon(active?'check':'off');knob.style.color=active?item.tone:'#6f7795';
   knob.style.transform='translateX('+(active?71:7)+'px)';
   animate(knob,[{transform:from},{transform:'translateX('+(active?75:3)+'px)',offset:.72},{transform:knob.style.transform}]);
   animate(b,[{backgroundColor:colour},{backgroundColor:b.style.backgroundColor}]);
   report(active?'通知已开':'通知已关');
  });
 }else if(art==='star'||art==='heart'){
  const star=art==='star';
  const b=button(star?'pill':'heart',icon(art)+(star?'收藏':''),star?'收藏':'喜欢');
  b.setAttribute('aria-pressed','false');
  bind(b,()=>{
   active=!active;b.setAttribute('aria-pressed',active);report(active?(star?'已收藏':'已喜欢'):'已取消');
   if(star){
    b.lastChild.textContent=active?'已收藏':'收藏';
    b.firstChild.style.fill=active?'currentColor':'none';
    animate(b,['scale(1)','scale(1.12,.84)','scale(.92,1.12)','scale(1.04,.96)','scale(.99,1.02)','scale(1)'].map(transform=>({transform})),item.ms,'linear');
   }else{
    stage.querySelectorAll('.ray').forEach(n=>n.remove());
    animate(b.firstChild,[1,.68,active?1.22:1.04,1].map(k=>({transform:'scale('+k+')'})),340);
    if(active&&timed()&&b.animate)for(let i=0;i<12;i++){
     const ray=make('i','ray');
     ray.style.cssText='position:absolute;width:4px;height:13px;border-radius:6px;background:'+(i%2?'#ff9542':item.tone);
     const a=ray.animate([30,60,72].map((r,j)=>({transform:'rotate('+i*30+'deg) translateY(-'+r+'px) scaleY('+(j===2?.1:1)+')',opacity:j===2?0:1})),{duration:duration(item.ms),easing:'ease-out'});
     a.onfinish=()=>ray.remove();
    }
   }
  });
 }else{
  const send=art==='send';
  const b=button('pill',icon(art)+(send?'发送消息':'下载文件'));
  bind(b,()=>{
   if(b.getAttribute('aria-busy')==='true')return;
   b.setAttribute('aria-busy','true');b.setAttribute('aria-disabled','true');
   b.innerHTML=send?icon('send')+'发送中':'<i class="meter"></i><span>下载中</span>';
   report('模拟处理中');
   if(send){
    b.firstChild.style.opacity=timed()?'0':'1';
    animate(b.firstChild,[{transform:'none',opacity:1},{transform:'translate(-6px,6px)',opacity:1,offset:.28},{transform:'translate(62px,-76px)',opacity:0}],600,'ease-in');
   }
   const wait=item.ms-220;
   cleanup=frame(timed()?duration(wait):wait,p=>{
    if(!send&&timed()){
     b.firstChild.style.width=p*100+'%';b.lastChild.textContent=Math.floor(p*100)+'%';
    }
   },()=>{
    if(run!==epoch)return;
    b.innerHTML=icon('check')+(send?'已发送':'下载完成');
    b.setAttribute('aria-busy','false');b.removeAttribute('aria-disabled');
    const path=b.querySelector('path');path.style.strokeDasharray='28';
    animate(path,[{strokeDashoffset:28},{strokeDashoffset:0}],220);
    report('模拟成功 · 可再试');
   });
  });
 }
}
