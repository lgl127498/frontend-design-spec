// Sample pixels locally. Derive suggestions only, without retaining image content.
(function(){
 const $=id=>document.getElementById(id);
 let serial=0;
 const hex=rgb=>'#'+rgb.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
 const distance=(a,b)=>Math.max(...a.map((x,i)=>Math.abs(x-b[i])));
 function analyze({data,width,height}){
  const bins=new Map();
  let transitions=0,opaque=0;
  for(let y=0;y<height;y++){
   let previous;
   for(let x=0;x<width;x++){
    const i=(y*width+x)*4;
    if(data[i+3]<180)continue;
    const rgb=[data[i],data[i+1],data[i+2]];
    opaque++;
    if(previous&&distance(rgb,previous)>48)transitions++;
    previous=rgb;
    const id=rgb.map(c=>c>>4).join(',');
    if(!bins.has(id))bins.set(id,{n:0,values:[0,0,0]});
    const bin=bins.get(id);bin.n++;
    rgb.forEach((v,j)=>bin.values[j]+=v);
   }
  }
  if(opaque<100)throw Error('有效像素太少，请换一张有内容的页面截图。');
  const palette=[];
  for(const {n,values} of [...bins.values()].sort((a,b)=>b.n-a.n)){
   const rgb=values.map(v=>v/n);
   if(palette.every(p=>distance(p.rgb,rgb)>20))palette.push({rgb,n,color:hex(rgb),chroma:Math.max(...rgb)-Math.min(...rgb)});
   if(palette.length===10)break;
  }
  if(palette.length<2)throw Error('截图色彩过于单一，请换一张包含文字与控件的截图。');
  const base=palette[0],bg=base.color;
  const contrast=c=>PageKit.contrast(c,bg);
  const ink=[...palette].sort((a,b)=>contrast(b.color)-contrast(a.color))[0].color;
  const accent=[...palette].filter(p=>p.chroma>35&&p.n/opaque>.002&&contrast(p.color)>1.5).sort((a,b)=>b.chroma-a.chroma)[0];
  const density=transitions/opaque;
  const style=density>.09?'VS04':density<.025?'VS03':'VS01';
  const pick=c=>PageKit.contrast(c,'#ffffff')>=PageKit.contrast(c,'#111111')?'#ffffff':'#111111';
  const text=contrast(ink)>=4.5?ink:pick(bg);
  const surface=palette.slice(1).find(p=>p.chroma<24&&contrast(p.color)<1.45&&PageKit.contrast(p.color,text)>=4.5)?.color||bg;
  const mark=accent?.color||text;
  return {palette,style,density,colors:{bg,surface,ink:text,muted:text,accent:mark,on:pick(mark)},fallback:!accent||text!==ink};
 }
 function clear(){
  serial++;$('referenceFile').value='';$('referencePreview').hidden=true;
  $('sampleColors').replaceChildren();$('pickedRoles').replaceChildren();$('referenceInfo').textContent='';
 }
 $('clearReference').onclick=clear;
 $('referenceFile').onchange=async e=>{
  const file=e.target.files[0];clear();
  if(!file)return;
  const id=serial;
  let bitmap;
  try{
   if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10000000)throw Error('请选择不超过 10 MB 的 PNG、JPEG 或 WebP。');
   bitmap=await createImageBitmap(file);
   if(id!==serial)return;
   const canvas=document.createElement('canvas'),scale=Math.min(1,480/Math.max(bitmap.width,bitmap.height));
   canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
   const ctx=canvas.getContext('2d');
   ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
   const {palette,colors,style,density,fallback}=analyze(ctx.getImageData(0,0,canvas.width,canvas.height));
   const size=bitmap.width+' × '+bitmap.height;
   $('referenceInfo').textContent=size+' px · '+(bitmap.width>bitmap.height?'横向':'纵向')+'。横向颜色突变约 '+(density*100).toFixed(1)+'%，建议试 '+style+' '+PageKit.groups.style[style].name+'。'+(fallback?'部分颜色由对比度推算。':'')+'请核对各颜色用途。';
   for(const p of palette){
    const swatch=document.createElement('span');swatch.style.backgroundColor=p.color;
    swatch.style.color=PageKit.contrast(p.color,'#000000')>4.5?'black':'white';
    swatch.textContent=p.color;$('sampleColors').append(swatch);
   }
   for(const [key,value] of Object.entries(colors)){
    const label=document.createElement('label'),input=document.createElement('input');
    input.type='color';input.value=value;input.dataset.role=key;
    label.append(PageKit.roles[key],input);$('pickedRoles').append(label);
   }
   $('referencePreview').hidden=false;
  }catch(err){if(id===serial)$('referenceInfo').textContent=err instanceof DOMException?'无法读取图片，请更换文件。':err.message}
  finally{bitmap?.close()}
 };
 $('stageReference').onclick=()=>{
  const values=[...$('pickedRoles').querySelectorAll('input')].map(i=>'  --'+i.dataset.role+': '+i.value+';');
  $('projectStyle').open=true;$('themeSource').value=':root {\n'+values.join('\n')+'\n}';
  $('readTheme').click();$('applyTheme').focus();
 };
})();
