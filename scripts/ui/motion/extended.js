function mountExtra({make,button,bind,run}){
 const {art,ms}=item;
 const get=(sel,el=stage)=>el.querySelector(sel);
 const all=(sel,el=stage)=>[...el.querySelectorAll(sel)];
 const move=(el,values,time=ms,ease)=>animate(el,values.map(transform=>({transform})),time,ease);
 const fade=(el,from=0,to=1,time=ms)=>animate(el,[{opacity:from},{opacity:to}],time);
 const coords=el=>getComputedStyle(el).transform;
 const px=(axis,n)=>'translate'+axis+'('+n+'px)';
 const tx=n=>px('X',n),ty=n=>px('Y',n);
 const constrain=(v,min,max)=>Math.max(min,Math.min(v,max));
 const action=(text,cls='action')=>'<button class="'+cls+'">'+text+'</button>';
 const focus=el=>el.focus({preventScroll:true});
 const pressed=(el,on)=>el.setAttribute('aria-pressed',on);
 const expanded=(el,on)=>el.setAttribute('aria-expanded',on);
 const after=(a,fn)=>{if(!a)fn();else a.onfinish=()=>{if(run===epoch)fn()}};
 const dispose=fn=>{const prev=cleanup;cleanup=()=>{prev();fn()}};
 // Pointer capture keeps drags local. A cancelled gesture never commits a change.
 function drag(el,start,track,end){
  let origin=null;
  el.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||origin)return;
   origin=e;el.setPointerCapture(e.pointerId);start(e);
  };
  el.onpointermove=e=>{if(origin?.pointerId===e.pointerId)track(e.clientX-origin.clientX,e.clientY-origin.clientY)};
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
   if(origin?.pointerId!==e.pointerId)return;
   origin=null;end(e.type!=='pointerup');
  };
  el.addEventListener('keydown',e=>{if(origin&&e.key==='Escape'){origin=null;end(true)}});
 }
 function rearrange(box,order){
  const positions=new Map([...box.children].map(n=>[n,n.getBoundingClientRect().top]));
  const focused=document.activeElement;
  box.replaceChildren(...order);
  for(const el of order)move(el,[ty(positions.get(el)-el.getBoundingClientRect().top),'none']);
  if(order.includes(focused))focus(focused);
 }
 if(['magnet','ripple','shine'].includes(art)){
  const labels={magnet:'探索作品',ripple:'查看详情',shine:'预览主题'};
  const hit=button(art==='magnet'?'magnetHit':'pill mask','<span>'+labels[art]+'</span>'+icon('send'));
  let b=hit;
  if(art==='magnet'){
   hit.innerHTML='<span class="pill">'+hit.innerHTML+'</span>';
   b=hit.firstChild;
   hit.onpointermove=e=>{
    if(!timed())return;
    const r=hit.getBoundingClientRect();
    const x=constrain((e.clientX-r.left-r.width/2)*.2,-16,16);
    const y=constrain((e.clientY-r.top-r.height/2)*.2,-6,6);
    const prev=coords(b);b.style.transform=tx(x)+' '+ty(y);
    move(b,[prev,b.style.transform],100);
   };
   hit.onpointerleave=()=>{const prev=coords(b);b.style.transform='none';move(b,[prev,'scale(1.02)','none'])};
  }
  let count=0;
  bind(hit,e=>{
   report('已点按 '+(++count)+' 次');
   if(!timed())return;
   if(art==='magnet'){
    const r=hit.getBoundingClientRect();
    const side=e.detail&&e.clientX<r.x+r.width/2?-1:1;
    move(b,[coords(b),tx(side*14)+' translateY(-4px) scale(.93)',tx(-side*3),b.style.transform||'none']);return;
   }
   get('i',b)?.remove();
   const light=document.createElement('i');b.append(light);
   if(art==='shine'){
    light.style.cssText='inset:-10px auto -10px 0;width:55px;background:linear-gradient(90deg,transparent,#fff9,transparent)';
    after(animate(light,[{transform:'translateX(-150%) skewX(-22deg)',opacity:1},{transform:'translateX(385%) skewX(-22deg)',opacity:1}]),()=>light.remove());
   }else{
    const r=b.getBoundingClientRect(),x=e.detail?e.clientX-r.left:r.width/2,y=e.detail?e.clientY-r.top:r.height/2;
    const radius=Math.hypot(Math.max(x,r.width-x),Math.max(y,r.height-y));
    light.style.cssText='background:white;border-radius:50%;left:'+(x-radius)+'px;top:'+(y-radius)+'px;width:'+2*radius+'px;height:'+2*radius+'px';
    after(animate(light,[{transform:'scale(0)',opacity:.45},{transform:'scale(1)',opacity:0}]),()=>light.remove());
   }
  });
 }else if(art==='hold'){
  const box=make('div','hold','<button class="pill mask"><i class="meter"></i><span>按住确认</span></button>'+action('改用两次点击','quiet'));
  const [b,alt]=all('button',box),label=get('span',b),bar=get('i',b);
  let stop,held=false,armed=false,done=false;
  function cancel(){
   stop?.();held=false;armed=false;done=false;bar.style.width='0';label.textContent='按住确认';alt.textContent='改用两次点击';report('已取消');
  }
  function finish(){
   held=false;armed=false;done=true;bar.style.width='100%';label.textContent='已确认';alt.textContent='再试一次';report('模拟确认成功');
  }
  function start(demo){
   if(done||held)return;
   if(armed)cancel();
   held=true;label.textContent='按住不放';report('蓄力中');
   stop=frame(demo?duration(ms):ms,p=>{if(timed())bar.style.width=p*100+'%'},finish);
  }
  b.onpointerdown=e=>{if(e.isPrimary&&e.button===0){
   if(done)cancel();
   b.setPointerCapture(e.pointerId);start(false);
  }};
  b.onpointermove=e=>{
   if(!held)return;
   const r=b.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cancel();
  };
  const release=()=>{if(held)cancel()};
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=b.onblur=release;
  b.onkeydown=e=>{if(e.key===' '){e.preventDefault();if(!e.repeat){if(done)cancel();start(false)}}};
  b.onkeyup=e=>{if(e.key===' '){e.preventDefault();release()}};
  b.oncontextmenu=e=>e.preventDefault();
  stage.onkeydown=e=>{if(e.key==='Escape'&&(held||armed))cancel()};
  alt.onclick=()=>{
   if(done){cancel();report('等待操作');return}
   if(held)cancel();
   if(armed){finish();return}
   armed=true;alt.textContent='再次点击确认';report('再点确认或 Esc 取消');
  };
  b.onclick=e=>{if(!e.detail&&!held)alt.click()};
  alt.onblur=()=>{if(armed)cancel()};
  trigger={click:()=>start(true)};
  const blur=()=>{if(held||armed)cancel()};
  window.addEventListener('blur',blur);
  document.addEventListener('visibilitychange',blur);
  dispose(()=>{stop?.();window.removeEventListener('blur',blur);document.removeEventListener('visibilitychange',blur)});
 }else if(['tabs','spring','dock'].includes(art)){
  const dock=art==='dock';
  const names=dock?['发现','收藏','消息']:art==='tabs'?['精选','最新','关注']:['日视图','周视图','月视图'];
  const strip=make('div','tabstrip '+art,(dock?'':'<i></i>')+names.map((n,i)=>'<button>'+(dock?icon(['photo','heart','send'][i]):'')+'<span>'+n+'</span></button>').join(''));
  const buttons=all('button',strip);
  let current=0;
  function choose(n,play){
   buttons.forEach((b,i)=>{pressed(b,n===i);b.tabIndex=i===n?0:-1});
   if(dock&&play){
    if(current!==n)move(get('svg',buttons[current]),[ty(-10),ty(0)]);
    move(get('svg',buttons[n]),[ty(0),ty(-13),ty(-10)]);
    fade(get('span',buttons[n]),.3);
   }else if(!dock){
    const i=get('i',strip),from=coords(i);
    const dest='translateX('+(100*n)+'%)';i.style.transform=dest;
    if(play)move(i,art==='spring'?[from,dest+' '+tx(Math.sign(n-current)*6),dest]:[from,dest]);
   }
   current=n;if(play)report('已选'+names[n]);
  }
  buttons.forEach((b,i)=>{
   b.onclick=()=>choose(i,true);
   b.onkeydown=e=>{
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
    e.preventDefault();
    const n=e.key==='Home'?0:e.key==='End'?2:(i+(e.key==='ArrowRight'?1:2))%3;
    buttons[n].click();focus(buttons[n]);
   };
  });
  choose(0,false);trigger=buttons[1];
 }else if(art==='menu'){
  const wrap=make('div','menuBox','<button class="bars" aria-label="菜单"><i></i><i></i><i></i></button><div hidden>'+action('作品')+' '+action('关于','quiet')+'</div>');
  const b=get('.bars'),links=get('div',wrap);
  const lines=all('i',b);
  function paint(play){
   expanded(b,active);links.hidden=!active;
   lines.forEach((line,i)=>{
    const prev=coords(line),old=getComputedStyle(line).opacity;
    line.style.transform=active?'rotate('+(1-i)*45+'deg)':ty((i-1)*7);
    line.style.opacity=active&&i===1?0:1;
    if(play)animate(line,[{transform:prev,opacity:old},{transform:'none'},{transform:line.style.transform,opacity:line.style.opacity}]);
   });
   if(active)fade(links);
  }
  bind(b,()=>{active=!active;paint(true);report(active?'已展开':'已收起')});
  for(const el of all('button',links))el.onclick=()=>{b.click();focus(b);report('已选'+el.textContent)};
  wrap.onkeydown=e=>{if(e.key==='Escape'&&active){b.click();focus(b)}};
  paint(false);
 }else if(art==='rail'){
  const rail=make('div','sample rail','<div class="links"><button aria-label="切换侧栏">'+icon('railIcon')+'收起</button><button aria-label="相册">'+icon('photo')+'相册</button><button aria-label="收藏">'+icon('star')+'收藏</button></div><div class="sum"><b>相册</b><p></p></div>');
  const links=get('.links',rail),[b,a,c]=all('button',rail);
  for(const el of [b,a,c]){
   const span=document.createElement('span');
   span.append(el.lastChild);el.append(span);
  }
  expanded(b,true);pressed(a,true);pressed(c,false);
  bind(b,()=>{
   const from=getComputedStyle(links).width;
   active=!active;links.style.width=active?'48px':'114px';expanded(b,!active);
   for(const label of all('span',links)){
    label.style.opacity=active?0:1;fade(label,active?1:0,active?0:1);
   }
   animate(links,[{width:from},{width:links.style.width}]);
   b.firstChild.style.transform=active?'rotate(180deg)':'none';
   report(active?'图标模式':'图文模式');
  });
  for(const el of [a,c])el.onclick=()=>{get('b',rail).textContent=el.textContent;pressed(a,el===a);pressed(c,el===c);report(el.textContent)};
 }else if(item.group==='弹窗'){
  const wrap=make('div','backplate');
  const launch={expand:'<span class="art"></span><span>落日手记<small>查看作品 →</small></span>',sheet:'选择视图',blur:'打开预览',popover:'更多 ···',drawer:'筛选作品',dialog:'归档草稿'};
  if(['blur','drawer'].includes(art))wrap.innerHTML='<h3>全部作品 · 24</h3>';
  const b=button(art==='expand'?'cover':art==='popover'?'action pop':'action',launch[art]);
  wrap.append(b);b.setAttribute('aria-haspopup','dialog');expanded(b,false);
  let filter='全部',archived=false;
  bind(b,()=>{
   if(active)return;
   active=true;expanded(b,true);report('已打开');
   const scrim=make('div','scrim');
   const panel=document.createElement('div');scrim.append(panel);
   panel.className='panel '+(art==='expand'?'expanded':art);
   panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
   panel.setAttribute('aria-label',b.textContent);
   const actions=(a,c)=>'<div class="actions">'+action(a,'quiet')+action(c)+'</div>';
   const heading=text=>'<strong>'+text+'</strong><p>落日手记 · 插画合集</p>';
   panel.innerHTML={
    expand:'<div class="art"></div><div class="row"><strong>落日手记</strong>'+action('返回','quiet')+'</div>',
    sheet:'<div class="handle"></div>'+actions('关闭','网格视图'),
    blur:heading('收藏这组作品？')+actions('取消','收藏'),
    popover:action('加入精选','quiet')+action('标为已读','quiet'),
    drawer:'<strong>筛选作品</strong><div class="actions">'+action('全部','quiet')+action('插画','quiet')+'</div>'+actions('取消','应用'),
    dialog:heading(archived?'恢复草稿？':'归档草稿？')+actions('取消',archived?'恢复':'归档')
   }[art];
   const opts=all('button',panel);
   let pending=filter,closing=false;
   const entry={sheet:'translateY(105%)',drawer:'translateX(105%)',blur:'scale(.96)',dialog:'scale(.82)',popover:'scale(.86)',expand:'scale(.97)'}[art];
   const artThumb=get('.art',wrap);
   function fly(reverse){
    const dest=get('.art',panel);
    dest.getAnimations().forEach(a=>a.cancel());
    const a=artThumb.getBoundingClientRect(),z=dest.getBoundingClientRect();
    const path=['translate('+(a.x-z.x)+'px,'+(a.y-z.y)+'px) scale('+a.width/z.width+','+a.height/z.height+')','none'];
    dest.style.transformOrigin='0 0';
    if(reverse)path.reverse();
    move(dest,path);
    animate(get('.row',panel),reverse?[{opacity:1},{opacity:0}]:[{opacity:0},{opacity:0},{opacity:1}]);
    animate(panel,[{background:reverse?'white':'transparent'},{background:reverse?'transparent':'white'}]);
   }
   if(art==='popover'){
    const box=b.getBoundingClientRect(),r=scrim.getBoundingClientRect();
    panel.style.right=Math.max(6,r.right-box.right)+'px';
    panel.style.top=Math.min(r.height-panel.offsetHeight-3,box.bottom-r.top+3)+'px';
   }
   if(art==='expand'){wrap.style.visibility='hidden';fly(false)}
   else move(panel,art==='dialog'?[entry,'scale(1.04)','none']:[entry,'none']);
   fade(scrim);wrap.inert=true;
   if(art==='blur'){wrap.style.filter='blur(6px)';animate(wrap,[{filter:'blur(0px)'},{filter:'blur(6px)'}])}
   const inerted=[...document.querySelectorAll('header,#groups,aside,.step,.toolbar,footer,.controls,[data-surround]')];
   for(const el of inerted)el.inert=true;
   const outside=e=>{if(!stage.contains(e.target))close()};
   document.addEventListener('pointerdown',outside,true);
   const unlock=()=>{for(const el of inerted)el.inert=false;document.removeEventListener('pointerdown',outside,true)};
   cleanup=unlock;
   // Escape, backdrop and the close control use the same rollback path.
   function close(result){
    if(closing)return;closing=true;
    if(art==='blur'){wrap.style.filter='none';animate(wrap,[{filter:'blur(6px)'},{filter:'blur(0px)'}])}
    if(art==='expand')fly(true);
    else move(panel,[coords(panel),entry]);
    after(fade(scrim,1,0),()=>{
     unlock();active=false;wrap.inert=false;wrap.style.visibility='';expanded(b,false);
     scrim.remove();report(result||'已关闭');focus(b);
    });
   }
   if(art==='sheet'){
    let y=0;
    drag(get('.handle',panel),()=>{y=0;panel.getAnimations().forEach(a=>a.cancel())},(_,dy)=>{y=Math.max(0,dy);panel.style.transform=ty(y)},cancel=>{
     if(!cancel&&y>44)close();
     else{panel.style.transform='';move(panel,[ty(y),'none'])}
    });
   }
   function chooseFilter(val){pending=val;opts.slice(0,2).forEach(el=>pressed(el,el.textContent===pending))}
   if(art==='drawer')chooseFilter(filter);
   opts.forEach((el,i)=>el.onclick=()=>{
    if(closing)return;
    if(art==='drawer'&&i<2){chooseFilter(el.textContent);return}
    if(i===opts.length-1&&art==='drawer'){
     filter=pending;get('h3',wrap).textContent=filter+(filter==='全部'?'作品 · 24':'作品 · 8');close('已选'+filter);return;
    }
    if(art==='dialog'&&i===1){archived=!archived;b.textContent=archived?'恢复草稿':'归档草稿'}
    close(art==='popover'||i===1?'已选'+el.textContent:'已关闭');
   });
   scrim.onclick=e=>{if(e.target===scrim)close()};
   scrim.onkeydown=e=>{
    if(e.key==='Escape'){e.preventDefault();close()}
    if(e.key==='Tab'){e.preventDefault();focus(opts[(opts.indexOf(document.activeElement)+(e.shiftKey?-1:1)+opts.length)%opts.length])}
   };
   focus(opts[0]);
  });
 }else if(art==='sort'){
  const box=make('div','tasks');
  const rows=['调研','设计','交付'].map((label,i)=>{
   const row=document.createElement('button');row.className='grab';
   row.innerHTML='<small>⠿</small>'+label+'<small>拖动</small>';box.append(row);
   row.setAttribute('aria-label',label+'，上下键移动或点击置顶');
   return row;
  });
  const order=()=>[...box.children];
  function reorder(row,to){
   const list=order().filter(n=>n!==row);list.splice(to,0,row);
   rearrange(box,list);
   report(list.map(r=>r.childNodes[1].textContent).join(' · '));
  }
  for(const row of rows){
   let index,over,moved=false;
   drag(row,()=>{
    for(const el of rows)el.getAnimations().forEach(a=>a.cancel());
    index=over=order().indexOf(row);moved=false;row.classList.add('dragging');
   },(_,y)=>{
    if(Math.abs(y)>4)moved=true;
    row.style.transform=ty(constrain(y,-index*46,(2-index)*46));
    const next=constrain(index+Math.round(y/46),0,2);
    if(next===over)return;
    over=next;
    order().forEach((el,i)=>{
     if(el===row)return;
     const from=coords(el);
     el.style.transform=ty(i>index&&i<=over?-46:i<index&&i>=over?46:0);
     move(el,[from,el.style.transform],160);
    });
   },cancel=>{
    row.classList.remove('dragging');
    const list=order();
    const from=list.map(el=>el.getBoundingClientRect().top);
    list.forEach(el=>{el.getAnimations().forEach(a=>a.cancel());el.style.transform=''});
    if(!cancel&&moved)reorder(row,over);
    if(cancel||moved)list.forEach((el,i)=>{
     el.getAnimations().forEach(a=>a.cancel());
     move(el,[ty(from[i]-el.getBoundingClientRect().top),'none']);
    });
    if(cancel){moved=true;report('已取消排序')}
   });
   row.onclick=e=>{
    if(moved&&e.detail){moved=false;return}
    reorder(row,0);
   };
   row.onkeydown=e=>{
    if(!['ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();reorder(row,constrain(order().indexOf(row)+(e.key==='ArrowUp'?-1:1),0,2));
   };
  }
  trigger=rows[2];
 }else if(art==='stagger'||art==='sorter'){
  const stagger=art==='stagger';
  const box=make('div','tasks');
  const head=document.createElement('div');head.className='miniRow';
  head.innerHTML='<b>'+(stagger?'最新作品':'本周收藏')+'</b>'+action(stagger?'刷新':'降序','quiet');
  box.append(head);
  const rows=make('div','tasks','');rows.style.width='100%';box.append(rows);
  const list=['海边漫步','夕阳公路','远山来信'];
  const cards=list.map((name,i)=>{
   const row=document.createElement('div');row.className='task';
   row.dataset.value=[62,97,35][i];rows.append(row);
   row.innerHTML='<b>'+name+'</b><em>'+(stagger?'0'+(i+1):row.dataset.value)+'</em>';return row;
  });
  bind(get('button',box),()=>{
   active=!active;
   if(stagger){
    cards.forEach((el,i)=>{
     el.firstChild.textContent=active?['白昼漫游','林间晨雾','山谷回声'][i]:list[i];
     if(!timed())return;
     el.getAnimations().forEach(a=>a.cancel());
     el.animate([{opacity:0,transform:ty(14)},{opacity:1,transform:'none'}],{duration:duration(320),delay:duration(i*70),fill:'backwards',easing:'ease-out'});
    });
    report('已更新 3 项');
   }else{
    rearrange(rows,[...cards].sort((a,b)=>(a.dataset.value-b.dataset.value)*(active?-1:1)));
    trigger.textContent=active?'升序':'降序';report(active?'从高到低':'从低到高');
   }
  });
 }else if(art==='swipe'){
  const box=make('div','swipe',action('删除','remove')+action(icon('file')+'作品更新　·　今天　‹','front'));
  const [del,front]=all('button',box);
  let offset,moved;
  function set(open){
   const from=coords(front);
   active=open;expanded(front,active);del.disabled=!active;
   front.style.transform=tx(active?-76:0);
   move(front,[from,front.style.transform]);report(active?'可删除或收起':'已收起');
  }
  expanded(front,false);del.disabled=true;
  drag(front,()=>{moved=false;offset=active?-76:0;front.getAnimations().forEach(a=>a.cancel())},(x,y)=>{
   if(!moved&&(Math.abs(x)<5||Math.abs(y)>Math.abs(x)))return;
   moved=true;offset=constrain(x+(active?-76:0),-76,0);front.style.transform=tx(offset);
  },cancel=>{if(moved)set(cancel?active:offset<=-36);if(cancel)moved=true});
  bind(front,e=>{if(moved&&e.detail){moved=false;return}set(!active);if(!e.detail&&active)focus(del)});
  box.onkeydown=e=>{if(e.key==='Escape'){set(false);focus(front)}};
  del.onclick=()=>{
   box.hidden=true;
   const restore=button('restore',icon('undo')+'撤销删除');
   restore.onclick=()=>{mount();focus(trigger);report('已恢复')};
   focus(restore);report('模拟已删除');fade(restore);
  };
 }else if(art==='detail'){
  const box=make('div','sample detail',action('交付内容'+icon('railIcon'),'')+'<div>设计规格、修改指引与离线原型</div><small>项目说明</small>');
  const b=get('button',box),content=get('div',box),arrow=get('svg',box);
  content.style.height='0px';content.setAttribute('aria-hidden','true');expanded(b,false);
  bind(b,()=>{
   const h=content.getBoundingClientRect().height;
   active=!active;expanded(b,active);content.setAttribute('aria-hidden',!active);
   content.style.height=active?'auto':'0px';
   animate(content,[{height:h+'px'},{height:(active?content.scrollHeight:0)+'px'}]);
   arrow.style.transform=active?'rotate(90deg)':'rotate(-90deg)';
   move(arrow,[active?'rotate(-90deg)':'rotate(90deg)',arrow.style.transform]);
   report(active?'详情已展开':'已收起');
  });
  arrow.style.transform='rotate(-90deg)';
 }else if(art==='numbers'){
  const box=make('div','sample row','<div><small>本月访问 · 示例</small><div class="number">1,280</div></div>'+action('更新'));
  let value=1280,stop;
  const draw=n=>{value=Math.round(n);get('.number',box).textContent=value.toLocaleString('en-US')};
  bind(get('button',box),()=>{
   stop?.();active=!active;const start=value,end=active?3642:1280;
   const done=()=>{draw(end);report('访问 '+end+' 次')};
   if(timed())stop=frame(duration(ms),p=>draw(start+(end-start)*(1-(1-p)**3)),done);
   else done();
  });
  dispose(()=>stop?.());
 }else if(art==='success'){
  const b=button('badge',icon('check'),'模拟完成');
  bind(b,()=>{
   b.innerHTML='<svg viewBox="0 0 64 64" stroke-width="4" aria-hidden="true"><circle cx="32" cy="32" r="27" pathLength="1" transform="rotate(-90 32 32)"/><path d="M19 32l9 9 17-18" pathLength="1"/></svg>';
   all('circle,path',b).forEach((el,i)=>{
    el.style.strokeWidth=4;el.setAttribute('stroke-dasharray','1');
    if(timed())el.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:duration(i?260:360),delay:i?duration(360):0,fill:'backwards',easing:'ease-out'});
   });
   report('操作成功');
  });
 }else if(art==='error'){
  const box=make('div','sample code','<input aria-label="演示校验码" aria-describedby="status" inputmode="numeric" maxlength="4" value="2460">'+action('校验'));
  const field=get('input',box);
  field.oninput=()=>{field.removeAttribute('aria-invalid');report('等待校验')};
  field.onkeydown=e=>{if(e.key==='Enter')trigger.click()};
  bind(get('button',box),()=>{
   const ok=field.value==='2468';field.setAttribute('aria-invalid',!ok);
   field.getAnimations().forEach(a=>a.cancel());
   if(!ok){focus(field);field.select();move(field,[0,-7,6,-4,3,0].map(tx),ms,'linear')}
   report(ok?'校验通过':'请改为 2468');
  });
 }else{
  const parallax=art==='parallax';
  const scene=make(parallax?'div':'button','scene');
  // The same scene renders in the library and the homepage at any aspect ratio.
  const ridge=night=>{
   const [far,light,mid,near,bank,water,gleam]=night?
    ['#6b68a8','#9690cb','#454884','#312f68','#181e46','#686eb8','#c2cafa']:
    ['#d9766b','#ffb284','#b75560','#7d3853','#3d2544','#ee8b7b','#ffdda2'];
   const pine=(x,y,h)=>'<path fill="'+bank+'" transform="translate('+x+' '+y+') scale('+h/60+')" d="M0 -60l-8 21h4l-9 17h6l-11 22h36L7 -22h6L4 -39h4Z"/>';
   return '<svg class="scenery" viewBox="0 0 600 300" preserveAspectRatio="none">'+
    '<path fill="'+light+'" opacity=".48" d="M0 87l34 -2 32 -7 49 1 29 6 70 4H0M336 110l38 -4 30 1 42 -6 32 1 54 7z"/>'+
    '<path fill="'+far+'" d="M0 101l58 15 49 -29 18 4 51 -34 21 19 8 -2 44 36 19 -2 60 36 38 -16 39 8 71 -37 13 2 51 -35 60 34V300H0Z"/>'+
    '<path fill="'+light+'" d="M176 57l21 19 8 -2 44 36 -41 -16 -17 -4 4 10z M107 87l18 4 17 18zM540 66l-18 35 -42 20 9 -20z"/>'+
    '<path fill="'+mid+'" d="M0 104l48 24 45 -7 123 43 50 -15 92 26 104 -46 39 1 99 -48V300H0Z"/>'+
    '<path fill="'+near+'" d="M0 126l101 31 37 1 94 26 45 -6 87 12 117 -32 40 -3 79 -25v170H0Z"/>'+
    '<path fill="'+water+'" d="M226 190h254l-50 110H296z"/>'+
    '<path stroke="'+gleam+'" opacity=".85" stroke-width="2" d="M343 194h50m-65 4h42m-21 5h49m-84 4h41m-12 7h73m-87 7h44m4 5h51m-67 6h26"/>'+
    '<path fill="'+bank+'" d="M0 161Q100 182 144 181T292 211L405 234Q366 213 426 207L376 201Q484 166 600 151V300H0Z"/>'+
    Array.from({length:28},(_,i)=>pine(i*7,165+i*1.04,13+Math.sin(i*63)*8+(29-i)*.9)).join('')+
    Array.from({length:28},(_,i)=>pine(600-i*6,155+i*1.32,16+Math.cos(i*4)*9+(28-i)*1.1)).join('')+
    '<path d="M277 69q6 -2 10 3 2 -6 9 -7m12 -12q4 -1 7 3 2 -5 7 -5m-56 3q4 -1 6 2 2 -4 6 -4" stroke="'+bank+'" fill="none" stroke-width="2"/></svg>';
  };
  const landscape=night=>'<span aria-hidden="true" class="land '+(night?'night':'')+'"><span class="sun"></span>'+(art==='iris'?ridge(night):'<i></i><i></i><i></i>')+'<b><small>'+(night?'02　 /　 NIGHT':'01　 /　 DUSK')+'</small>'+(night?'星夜归途':'落日山谷')+'</b></span>';
  scene.innerHTML=landscape(false);
  if(parallax){
   const scroll=make('div','scroll',action(icon('down'),''));scene.append(scroll);
   const next=get('button',scroll);next.setAttribute('aria-label','切换滚动位置');
   const layers=all('.land i',scene);
   let stop;
   function renderLayers(){
    const t=scroll.scrollTop/(scroll.scrollHeight-scroll.clientHeight);
    layers.forEach((el,i)=>el.style.transform=ty(timed()?-t*[12,32,60][i]:0));
    next.firstChild.style.transform=t>.5?'rotate(180deg)':'none';
    get('b',scene).innerHTML=t>.5?'<small>02　 /　 TRAIL</small>前往山脊':'<small>01　 /　 DUSK</small>落日山谷';
    report(t>=.99?'已到山脊':t===0?'已回山谷':'滚动 '+Math.round(t*100)+'%');
   }
   scroll.onscroll=renderLayers;
   scroll.onwheel=scroll.onpointerdown=()=>stop?.();
   scroll.onkeydown=e=>{
    stop?.();
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();scroll.scrollTop+=e.key==='ArrowDown'?40:-40}
   };
   bind(next,()=>{
    stop?.();const start=scroll.scrollTop,max=scroll.scrollHeight-scroll.clientHeight,end=start>max/2?0:max;
    if(!timed())scroll.scrollTop=end;
    else stop=frame(duration(ms),t=>scroll.scrollTop=start+(end-start)*(1-Math.pow(1-t,3)));
   });
   dispose(()=>{stop?.();scroll.onscroll=null});
  }else{
   scene.setAttribute('aria-label','进入星夜归途');
   bind(scene,e=>{
    const old=scene.lastElementChild;
    scene.replaceChildren(old);old.getAnimations().forEach(a=>a.cancel());
    active=!active;scene.insertAdjacentHTML('beforeend',landscape(active));
    const next=scene.lastElementChild;
    scene.setAttribute('aria-label',active?'返回落日山谷':'进入星夜归途');
    report(active?'星夜归途':'落日山谷');
    let a;
    if(art==='iris'){
     const r=scene.getBoundingClientRect(),x=e.detail?e.clientX-r.x:r.width/2,y=e.detail?e.clientY-r.y:r.height/2;
     const d=Math.hypot(Math.max(x,r.width-x),Math.max(y,r.height-y));
     a=animate(next,[0,d].map(n=>({clipPath:'circle('+n+'px at '+x+'px '+y+'px)'})));
    }else if(art==='zoom'){
     animate(old,[{transform:'scale(1)',opacity:1},{transform:active?'scale(1.18)':'scale(.82)',opacity:0}]);
     a=animate(next,[{transform:active?'scale(.82)':'scale(1.18)',opacity:0},{transform:'scale(1)',opacity:1}]);
    }else if(art==='push'){
     const enter=active?next:old,leave=active?old:next;
     old.style.zIndex=active?'0':'1';next.style.zIndex=active?'1':'0';
     const roll=[{transform:'translateX(100%)'},{transform:'none'}];
     const depth=[{transform:'none',filter:'brightness(1)'},{transform:'translateX(-24%)',filter:'brightness(.65)'}];
     animate(leave,active?depth:depth.reverse());
     a=animate(enter,active?roll:roll.reverse());
    }else{
     const rot=d=>'perspective(900px) rotateY('+d+'deg)';
     const sign=active?1:-1;
     animate(old,[{transform:rot(0),opacity:1},{transform:rot(sign*90),opacity:1,offset:.5},{transform:rot(sign*90),opacity:0} ],ms,'linear');
     a=animate(next,[{transform:rot(-90*sign),opacity:0},{transform:rot(-90*sign),opacity:1,offset:.5},{transform:rot(0),opacity:1}],ms,'linear');
    }
    after(a,()=>old.remove());
   });
  }
 }
}
