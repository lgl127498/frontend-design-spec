// Export a fresh, isolated render of the same template. No network or screen permission.
(()=>{
 const $=id=>document.getElementById(id);
 const modal=$('artDialog'),status=$('artStatus'),save=$('saveArt'),image=$('artPreview');
 let data,revision=0;
 function raster(state,s,width){
  return new Promise((resolve,reject)=>{
   const frame=document.createElement('iframe');
   frame.setAttribute('sandbox','allow-scripts');
   frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;
   frame.style.cssText='position:fixed;left:-5000px;top:0;width:'+width+'px;height:600px;visibility:hidden;border:0';
   const cleanup=()=>{
    clearTimeout(timer);window.removeEventListener('message',receive);frame.remove();
   };
   const timer=setTimeout(()=>{cleanup();reject(Error('render timeout'))},6000);
   async function receive(event){
    if(event.source!==frame.contentWindow||event.data?.type!=='artwork')return;
    cleanup();
    try{
     const {height,xml}=event.data;
     if(!Number.isInteger(height)||height<1||height>5000)throw Error('render height');
     const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'" width="'+2*width+'" height="'+2*height+'"><foreignObject width="100%" height="100%">'+xml+'</foreignObject></svg>';
     const img=new Image();
     img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
     await img.decode();
     resolve(img);
    }catch(e){reject(e)}
   }
   window.addEventListener('message',receive);
   // Run only in this isolated copy, never in the user's working preview or HTML downloads.
   const capture=`<script>
    document.fonts.ready.then(()=>{
     const clone=document.documentElement.cloneNode(true);
     clone.querySelectorAll('script').forEach(el=>el.remove());
     const xml=new XMLSerializer().serializeToString(clone);
     parent.postMessage({type:'artwork',height:Math.ceil(document.body.getBoundingClientRect().height),xml},'*');
    });
   <\/script>`;
   frame.srcdoc=PageTemplates.html(state,s.scene,s.copy,s.variant,s.flow,s.custom).replace('</body>',capture+'</body>');
   document.body.append(frame);
  });
 }
 function canvas(w,h){
  const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;
  return sheet.getContext('2d');
 }
 function card(s,state,img){
  const ctx=canvas(1080,1440);
  const {style,color,font}=state,g=PageKit.groups,t=PageKit.tokens(state,s.custom);
  const name=PageTemplates.scenes[s.scene]?.[0]||g.page[state.page].name;
  const gradient=ctx.createLinearGradient(0,0,1080,1440);
  gradient.addColorStop(0,'#14162f');gradient.addColorStop(1,'#363078');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1440);
  function text(str,x,y,size,fill='#fff',weight=600){
   ctx.fillStyle=fill;ctx.font=weight+' '+size+'px system-ui, sans-serif';ctx.fillText(str,x,y,950);
  }
  text('Design Studio   /   Tomorrow Wksp',60,83,34,'#c7c4ff');
  text(name+'  /  '+g.style[style].name,60,182,62);
  text(Object.values(state).join('   ·   '),60,248,30,'#d6d4ff',500);
  const w=s.phone?620:960,x=(1080-w)/2,y=310;
  const h=Math.min(810,Math.ceil(w*img.height/img.width));
  ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,22);ctx.clip();
  ctx.fillStyle=t.bg;ctx.fillRect(x,y,w,h);
  ctx.drawImage(img,x,y,w,w*img.height/img.width);ctx.restore();
  if(h<635){
   text(g.style[style].note,60,y+h+112,34,'#eeeefd',500);
   text(s.phone?'手机预览 · 390px':'桌面预览 · 1280px',60,y+h+174,29,'#cbc9f5',500);
  }
  const line=1205;
  text(g.color[color][0]+'  /  '+g.font[font][0]+'  /  '+PageTemplates.variants[s.scene||state.page][s.variant],60,line,35);
  text('标题 '+t.size+'     间距 '+t.gap+'     圆角 '+t.r,60,line+62,30,'#d6d4ff',500);
  Object.keys(PageKit.roles).forEach((k,i)=>{
   ctx.fillStyle=t[k];ctx.beginPath();ctx.arc(812+i*36,line+51,14,0,Math.PI*2);ctx.fill();
  });
  text('页面节选  ·  模拟数据',60,1374,26,'#d6d4ff');
  ctx.textAlign='right';text('github.com/lgl127498/frontend-design-spec',1020,1374,24,'#d6d4ff');
  return ctx.canvas;
 }
 async function refresh(){
  const id=++revision;
  save.disabled=true;image.hidden=true;image.removeAttribute('src');
  status.textContent='正在本机渲染…';
  const s={...data,copy:$('artCopy').checked?data.copy:{}};
  const state=PageKit.resolve(s.ids);
  try{
   const width=s.phone?390:1280;
   const img=await raster(state,s,width);
   if(id!==revision)return;
   const raw=$('artMode').value==='page';
   let sheet;
   if(raw){
    const ctx=canvas(img.width,img.height);
    ctx.drawImage(img,0,0,ctx.canvas.width,ctx.canvas.height);sheet=ctx.canvas;
   }else sheet=card(s,state,img);
   image.src=sheet.toDataURL('image/png');image.hidden=false;
   save.disabled=false;save.dataset.name=(s.scene||state.page)+'-'+state.style+(raw?'-page':'-card')+'.png';
   status.textContent=sheet.width+' × '+sheet.height+' px · '+($('artCopy').checked?'含自定义文案，分享前请核对':'使用内置文案');
  }catch{
   if(id===revision)status.textContent='当前浏览器无法生成图片。请换用桌面版 Chrome，或导出 HTML 后截图。';
  }
 }
 $('artMode').onchange=$('artCopy').onchange=refresh;
 save.onclick=()=>{
  const a=document.createElement('a');a.href=image.src;a.download=save.dataset.name;a.click();
 };
 $('closeArt').onclick=()=>modal.close();
 modal.onclose=()=>{revision++;data=null;image.removeAttribute('src')};
 window.showArtwork=s=>{
  data=s;$('artCopy').checked=false;$('artMode').value='card';
  modal.showModal();modal.scrollTop=0;refresh();
 };
})();
