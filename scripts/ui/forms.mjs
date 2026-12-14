import {icon,sample,output,action} from './kit.mjs';

export function calendar(v){
 const n=+v.code.slice(1);
 return sample(v,`<div class="row spread"><h1>${['交付日期','统计区间','报表月份','统计范围'][n-1]}</h1>${n===4?'<small>基准日 2026-12-14</small>':''}</div>
 ${n===4?'':'<header class="row spread"><button id="prev" aria-label="上一期">‹</button><b id="month" aria-live="polite"></b><button id="next" aria-label="下一期">›</button></header>'}
 <section id="days" role="group" aria-label="日期选项"></section>${output}`,`
 .box{width:min(398px,100%);gap:8px;padding:18px}
 header button{font-size:25px;min-width:44px;line-height:1}
 #days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));row-gap:3px}
 #days small{text-align:center;padding-block:3px}
 #days button{font-size:14px;min-height:35px;padding:3px 0;font-variant-numeric:tabular-nums}
 #days button.inside{background:var(--tint);border-radius:0;color:var(--brand)}
 #days [aria-pressed=true]{background:var(--brand);color:white}
 [data-variant="3"] #days{grid-template-columns:repeat(3,1fr);gap:8px}
 [data-variant="4"] #days{grid-template-columns:1fr 1fr;gap:10px;padding:10px 0}
 [data-variant="3"] #days button,[data-variant="4"] #days button{border:1px solid var(--line);min-height:50px}
 output{margin-top:5px;background:var(--soft);padding:9px;border-radius:9px;text-align:center}
 @media(max-width:560px){.box{padding:14px}#days button{min-height:44px}#days{row-gap:2px}}
 `,function(){
 const $=id=>document.getElementById(id),n=+document.querySelector('main').dataset.variant,days=$('days');
 const fmt=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(a=>String(a).padStart(2,'0')).join('-');
 let year=2026,month=11,from=n===2?'2026-12-09':'2026-12-14',to=n===2?'2026-12-16':'',preset=0;
 function render(){
  days.replaceChildren();
  const add=(label,checked,click)=>{
   const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-pressed',checked);
   b.onclick=()=>{const i=[...days.children].indexOf(b);click();render();days.children[i]?.focus()};
   days.append(b);return b;
  };
  if(n===4){
   ['近 7 天','近 30 天','本月','上月'].forEach((label,i)=>add(label,i===preset,()=>preset=i));
   const ref=new Date(2026,11,14);
   const start=new Date(ref);
   if(preset<2)start.setDate(start.getDate()-(preset===0?6:29));
   else start.setDate(1);
   if(preset===3){start.setMonth(start.getMonth()-1);ref.setDate(0)}
   from=fmt(start);to=fmt(ref);
  }else if(n===3){
   $('month').textContent=year+' 年';
   for(let i=0;i<12;i++){
    const date=fmt(new Date(year,i,1));
    add((i+1)+' 月',date.slice(0,7)===from.slice(0,7),()=>from=date);
   }
  }else{
   $('month').textContent=year+' 年 '+(month+1)+' 月';
   for(const day of '一二三四五六日'){const el=document.createElement('small');el.textContent=day;days.append(el)}
   for(let i=1;i<=new Date(year,month+1,0).getDate();i++){
    const d=new Date(year,month,i),date=fmt(d);
    const b=add(i,date===from||date===to,()=>{
     if(n===1||to){from=date;to=''}
     else [from,to]=[from,date].sort();
    });
    if(i===1)b.style.gridColumnStart=(d.getDay()+6)%7+1;
    b.setAttribute('aria-label',date);
    if(date>from&&date<to)b.className='inside';
   }
  }
  $('result').textContent=n===3?from.slice(0,7):from+(to?' 至 '+to:n===2?' · 请选择结束日期':'');
 }
 if(n!==4)for(const key of ['prev','next'])$(key).onclick=()=>{
  const step=key==='next'?1:-1;
  if(n===3)year+=step;
  else{const d=new Date(year,month+step,1);year=d.getFullYear();month=d.getMonth()}
  render();
 };
 render();
 });
}

export function upload(v){
 const n=+v.code.slice(1),image=n<3;
 const title=['添加设计稿','作品封面','项目附件','合同文件'][n-1];
 const hint=['PNG、JPEG · 支持多选','PNG、JPEG · 单张图片','PDF、TXT · 支持多选','PDF · 单份文件'][n-1];
 return sample(v,`<div class="row spread"><h1>${title}</h1><small>仅本地预览</small></div>
 <div id="drop" class="row"><div id="art">${icon(image?'grid':'file')}</div>
 <div><b>${n===1?'拖放图片到此处':image?'选择封面图片':'添加附件'}</b><p>${hint} · 每个 ≤ 5 MB</p></div>
 ${action(n===1?'浏览文件':'选择文件')}</div>
 <input id="file" type="file" hidden accept="${image?'image/png,image/jpeg':n===3?'.pdf,.txt':'.pdf'}" ${n%2?'multiple':''}>
 <div id="files"></div>${output}`,`
 #drop{padding:18px;border:1px solid var(--line);border-radius:14px;flex-wrap:wrap}
 #drop p{font-size:13px;margin-top:4px}
 #art{display:grid;place-items:center;border-radius:12px;background:var(--tint);color:var(--brand);width:48px;height:48px}
 #art svg{width:25px;height:25px}
 [data-variant="1"] #drop{flex-direction:column;text-align:center;background:var(--soft);border:2px dashed #b8b3f9;gap:15px;padding:26px 10px}
 [data-variant="1"] #drop.hover{border-color:var(--brand);background:var(--tint)}
 [data-variant="1"] #art{transform:rotate(-8deg);background:white;width:64px;height:64px;box-shadow:0 6px 14px #26288e14}
 [data-variant="2"] #art{width:100%;height:138px;background:radial-gradient(circle at 68% 28%,#ffecc3 0 10%,transparent 10.5%),linear-gradient(150deg,#bde7ff 40%,#827af4 40% 56%,#483dcf 56%);color:white}
 #art img{width:100%;height:138px;object-fit:contain;background:#eff2fa;border-radius:12px}
 [data-variant="3"] #drop{background:var(--soft);border:0}
 [data-variant="4"] #drop{padding:0;border:none}#files:empty{display:none}
 .tile span{overflow-wrap:anywhere;flex:1}.tile button{color:var(--brand);flex:none}
 .tile small{display:block}#go{margin-inline-start:auto}
 [data-variant="1"] #go{margin:auto}
 @media(max-width:560px){#go{width:100%}}
 `,function(){
 const $=id=>document.getElementById(id),field=$('file'),n=+document.querySelector('main').dataset.variant;
 const queue=[],out=$('result'),art=$('art'),initial=art.innerHTML;
 let url;
 function display(){
  $('files').replaceChildren();
  if(url){URL.revokeObjectURL(url);url=null}
  if(n===2){
   if(queue.length){
    const img=new Image();img.alt='所选封面';url=URL.createObjectURL(queue[0]);img.src=url;
    img.onerror=()=>{out.textContent='图片无法解码，请重新选择';art.innerHTML=initial};
    art.replaceChildren(img);
   }else art.innerHTML=initial;
  }
  $('go').textContent=queue.length&&!field.multiple?'替换文件':n===1?'浏览文件':'选择文件';
  queue.forEach((file,i)=>{
   const row=document.createElement('div'),title=document.createElement('span'),size=document.createElement('small'),remove=document.createElement('button');
   row.className='tile';title.textContent=file.name;size.textContent=Math.ceil(file.size/1024)+' KB';title.append(size);
   remove.type='button';remove.textContent='移除';remove.setAttribute('aria-label','移除 '+file.name);
   remove.onclick=()=>{queue.splice(i,1);display();$('go').focus()};
   row.append(title,remove);$('files').append(row);
  });
  out.textContent=queue.length?'已选择 '+queue.length+' 个文件，未上传':'';
 }
 function add(files){
  const errors=[];
  for(const f of files){
   const ok=n<3?['image/png','image/jpeg'].includes(f.type):n===3?/\.(pdf|txt)$/i.test(f.name):/\.pdf$/i.test(f.name);
   if(!ok||!f.size||f.size>5242880){errors.push(f.name+' 格式或大小不符合要求');continue}
   if(field.multiple&&queue.some(x=>x.name===f.name&&x.size===f.size)){errors.push(f.name+' 已存在');continue}
   if(!field.multiple)queue.length=0;
   queue.push(f);
  }
  display();if(errors.length)out.textContent=errors.join('。');
 }
 $('go').onclick=()=>field.click();
 field.onchange=()=>{add(field.files);field.value=''};
 if(n===1){
  const drop=$('drop');
  drop.ondragover=e=>{e.preventDefault();drop.classList.add('hover')};
  drop.ondragleave=()=>drop.classList.remove('hover');
  drop.ondrop=e=>{e.preventDefault();drop.classList.remove('hover');add(e.dataTransfer.files)};
 }
 });
}
