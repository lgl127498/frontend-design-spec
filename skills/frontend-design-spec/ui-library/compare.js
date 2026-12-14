// The gallery and exported single-file previews use the same live view.
(function(root){
 function mount(host,items,{phone=false,choose}={}){
  host.className='live-grid'+(phone?' handset':'');
  host.replaceChildren();
  const resize=new ResizeObserver(entries=>{
   for(const {target,contentRect} of entries){
    const width=phone?390:720,height=phone?660:462;
    const scale=Math.min(1,contentRect.width/width);
    target.style.height=height*scale+'px';
    const frame=target.querySelector('iframe');
    frame.style.transform='scale('+scale+')';
   }
  });
  function el(tag,parent,cls,text){
   const node=document.createElement(tag);
   if(cls)node.className=cls;
   if(text)node.textContent=text;
   parent.append(node);
   return node;
  }
  for(const item of items){
   const card=el('article',host,'live-card');
   const line=el('div',card,'live-title');
   el('strong',line,'',item.code);
   el('h2',line,'',item.name);
   const reset=el('button',line,'','重置');
   reset.setAttribute('aria-label','重置 '+item.code);
   const stage=el('div',card,'live-frame');
   function open(){
    const frame=document.createElement('iframe');
    frame.setAttribute('sandbox','allow-scripts allow-forms');
    frame.title=item.code+' '+item.name;
    frame.width=phone?390:720;frame.height=phone?660:462;
    if(item.html)frame.srcdoc=item.html;
    else frame.src=item.source;
    stage.replaceChildren(frame);
    resize.unobserve(stage);resize.observe(stage);
   }
   reset.onclick=open;open();
   const info=el('div',card,'live-info');
   el('p',info,'',item.scene);
   el('p',info,'live-muted',phone?item.mobile:item.tradeoff);
   const actions=el('div',info,'live-actions');
   el('code',actions,'',item.id);
   const copy=el('button',actions,'',choose?'引用指令':'复制指令');
   if(choose)copy.onclick=()=>choose(item);
   else {
    const area=el('textarea',info);
    area.readOnly=true;area.hidden=true;area.rows=5;area.value=item.command;
    area.setAttribute('aria-label',item.code+' 修改指令');
    copy.onclick=async()=>{
     try{await navigator.clipboard.writeText(area.value);copy.textContent='已复制'}
     catch{area.hidden=false;area.focus();area.select();copy.textContent='请手动复制'}
    };
   }
  }
  return ()=>{resize.disconnect();host.replaceChildren()};
 }
 root.UICompare={mount};
})(globalThis);
