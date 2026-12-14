import {icon,action,sample,output} from './kit.mjs';
export function card(v){
 const n=+v.code.slice(1);
 const main=[
 `<div class="art"><span>VOL. 06</span><strong>Tide<br>Studies</strong></div><div class="row spread"><div><small>插画系列 / 06</small><h1>潮汐观察</h1></div>${action('♡ 收藏','go','btn')}</div>`,
 `<div class="row spread"><span class="pill">设计冲刺</span><small>12 月 21 日交付</small></div><h1>冬季视觉企划</h1><div class="row spread"><p>任务进度</p><b id="total">9 / 12</b></div><progress max="12" value="9" aria-label="任务进度"></progress><div class="row spread"><div class="people"><span>林</span><span>周</span><span>叶</span></div>${action('完成下一项')}</div>`,
 `<div class="row spread"><h1>交付作品</h1>${action('近 7 天 '+icon('down'),'go','btn')}</div><div><strong id="metric"></strong> 件</div><div id="bars"></div>`,
 `<div class="row"><span class="avatar">林</span><div><h1>林清</h1><p>视觉设计师</p></div></div><div class="wrap"><span class="pill">品牌</span><span class="pill">插画</span><span class="pill">排版</span></div><div id="detail" class="soft" hidden>设计组 · 负责品牌手册与画册<br>协作时段　10:00 – 17:00</div>${action('查看协作信息','go','btn')}`
 ][n-1];
 return sample(v,main+output,`
 .box{max-width:382px;border-radius:22px}
 .art{padding:20px;height:162px;display:grid;align-content:space-between;border-radius:14px;color:white;background:radial-gradient(ellipse at 86% 115%,#1f285c 0 38%,transparent 38.4%),radial-gradient(circle at 76% 28%,#ffcb7c 0 11%,transparent 11.5%),linear-gradient(140deg,#34327d,#6364e8 50%,#94dbe7)}
 .art strong{font:italic 700 40px/.92 Georgia,serif}.art span{letter-spacing:3px;font-size:11px}
 progress{width:100%;accent-color:var(--brand);height:12px}
 .people{display:flex}.people span,.avatar{border-radius:50%;background:#e5e3ff;color:#4a44b1;display:grid;place-items:center}
 .people span{width:34px;height:34px;border:2px solid white;margin-right:-6px;font-size:13px}
 .people span:nth-child(2){background:#ffdbbd;color:#9d431b}.people span:last-child{background:#d3f0f5;color:#215967}
 .avatar{width:56px;height:56px;font-size:24px}
 #metric{font-size:38px}#bars{display:flex;height:90px;gap:8px;align-items:end}
 #bars i{flex:1;background:#bbbaff;border-radius:6px 6px 0 0}#bars i:last-child{background:var(--brand)}
 [data-variant="4"] .pill{background:var(--soft);color:var(--muted)}
 `,function(){
 const $=id=>document.getElementById(id),b=$('go'),n=+document.querySelector('main').dataset.variant;
 let on=false,done=9;
 function render(){
  if(n===1){b.setAttribute('aria-pressed',on);b.textContent=on?'♥ 已收藏':'♡ 收藏'}
  if(n===2){$('total').textContent=done+' / 12';document.querySelector('progress').value=done;b.textContent=done===12?'重新演示':'完成下一项';$('result').textContent='剩余 '+(12-done)+' 项'}
  if(n===3){
   const values=on?[14,24,20,29,26,28]:[3,5,4,8,6,7,9];
   b.firstChild.textContent=on?'近 6 周 ':'近 7 天 ';
   $('metric').textContent=values.reduce((a,c)=>a+c,0);
   $('bars').replaceChildren(...values.map(v=>{const i=document.createElement('i');i.style.height=v/Math.max(...values)*100+'%';return i}));
   $('result').textContent=(on?'每周':'每日')+'交付 '+values.join('、')+' 件';
  }
  if(n===4){b.setAttribute('aria-expanded',on);b.setAttribute('aria-controls','detail');$('detail').hidden=!on;b.textContent=on?'收起信息':'查看协作信息'}
 }
 b.onclick=()=>{on=!on;done=done===12?9:done+1;render()};render();
 });
}

export function chart(v){
 const n=+v.code.slice(1);
 return sample(v,`<header class="row spread"><h1>${['交付趋势','交付与目标','作品构成','作品排名'][n-1]}</h1><select aria-label="统计年份" id="year"><option>2026</option><option>2025</option></select></header>
 <div class="row spread">${output}<small>${n<3?'上半年':'全年'} · 件</small></div>
 <div id="plot" aria-hidden="true"></div><details><summary>查看数据</summary><table></table></details>`,`
 .box{max-width:560px;gap:10px;padding:18px}#plot svg{max-height:196px}
 #plot{--one:#5042e2;--two:#1b92ad;--three:#f49c64;--four:#aba7f9}
 #plot svg{display:block;width:100%;height:auto;overflow:visible}
 #plot svg text{fill:#374368;font-size:14px}
 .legend{display:flex;align-items:center;gap:6px;color:var(--muted);font-size:13px}
 .dot{width:10px;height:10px;border-radius:3px;display:inline-block;flex:none}
 .ring{height:166px;width:166px;border-radius:50%;display:grid;place-items:center;margin:auto}
 .ring b{border-radius:50%;width:112px;height:112px;display:grid;place-items:center;background:white;font-size:30px}
 .split{display:grid;grid-template-columns:1fr 1.2fr;gap:18px;align-items:center}
 .list{display:grid;gap:14px}
 .list b{margin-left:auto;color:var(--ink)}
 .rank{display:grid;grid-template-columns:48px 1fr 32px;gap:10px;align-items:center}
 .track{background:var(--soft);border-radius:5px;height:24px}
 .track i{display:block;height:100%;border-radius:5px}
 table{width:100%;text-align:left;border-collapse:collapse;font-size:14px}
 td,th{padding:6px 0;border-bottom:1px solid var(--line)}
 @media(max-width:480px){.split{grid-template-columns:1fr}#plot svg text{font-size:17px}.legend{font-size:14px}}
 `,function(){
 const $=id=>document.getElementById(id),plot=$('plot'),n=+document.querySelector('main').dataset.variant;
 const colors=['var(--one)','var(--two)','var(--three)','var(--four)'];
 const legend=(i,name)=>'<div class="legend"><i class="dot" style="background:'+colors[i]+'"></i>'+name+'</div>';
 function draw(){
  const old=$('year').value==='2025';
  const data=n<3?(old?[9,14,11,16,14,18]:[12,18,16,24,20,28]):(old?[34,38,18,10]:[42,26,18,14]);
  const targets=[12,16,20,20,24,24],total=data.reduce((a,b)=>a+b,0);
  const rows=data.map((value,i)=>({value,label:n<3?(i+1)+'月':['品牌','插画','网页','包装'][i],color:colors[i]}));
  $('result').textContent=$('year').value+' 年 · 合计 '+total+' 件';
  if(n<3){
   const points=data.map((v,i)=>[46+63*i,166-v*5]);
   const grid=[0,10,20,30].map(v=>'<path stroke="#e1e5f3" d="M24 '+(166-v*5)+'h370"/><text x="0" y="'+(171-v*5)+'">'+v+'</text>').join('');
   let content=n===1?'<polyline fill="none" stroke="var(--one)" stroke-width="3" points="'+points.join(' ')+'"/>':'';
   points.forEach(([x,y],i)=>{
    content+='<text text-anchor="middle" x="'+x+'" y="191">'+rows[i].label+'</text>';
    content+=n===1?'<circle cx="'+x+'" cy="'+y+'" r="5" fill="white" stroke="var(--one)" stroke-width="3"/>':
     '<rect rx="3" x="'+(x-18)+'" y="'+y+'" width="16" height="'+(166-y)+'" fill="var(--one)"/><rect rx="3" x="'+(x+2)+'" y="'+(166-targets[i]*5)+'" width="16" height="'+targets[i]*5+'" fill="var(--three)"/>';
   });
   plot.innerHTML='<svg viewBox="0 0 400 202">'+grid+content+'</svg>'+(n===2?'<div class="row">'+legend(0,'交付')+legend(2,'目标')+'</div>':'');
  }else if(n===3){
   let angle=0;
   const stops=rows.map(r=>r.color+' '+angle+'% '+(angle+=r.value/total*100)+'%');
   plot.innerHTML='<div class="split"><div class="ring" style="background:conic-gradient('+stops.join(',')+')"><b>'+total+'</b></div><div class="list">'+rows.map((r,i)=>legend(i,r.label+'<b>'+r.value+' 件 · '+Math.round(r.value/total*100)+'%</b>')).join('')+'</div></div>';
  }else{
   rows.sort((a,b)=>b.value-a.value);
   plot.innerHTML='<div class="list">'+rows.map(r=>'<div class="rank">'+r.label+'<div class="track"><i style="background:'+r.color+';width:'+r.value/rows[0].value*100+'%"></i></div><b>'+r.value+'</b></div>').join('')+'</div>';
  }
  document.querySelector('table').innerHTML='<tr><th>'+(n<3?'月份':'类型')+'</th><th>作品数</th>'+(n===2?'<th>目标</th>':n===3?'<th>占比</th>':'')+'</tr>'+rows.map((r,i)=>'<tr><th scope="row">'+r.label+'</th><td>'+r.value+'</td>'+(n===2?'<td>'+targets[i]+'</td>':n===3?'<td>'+Math.round(r.value/total*100)+'%</td>':'')+'</tr>').join('');
 }
 $('year').onchange=draw;draw();
 });
}

export function timeline(v){
 const n=+v.code.slice(1);
 const entries=['林清创建画册','周晨补充封面','叶澄提交评审'];
 const rows=entries.map((name,i)=>`<div class="entry"><time>${['09:30','11:20','14:00'][i]}</time><b>${name}</b></div>`);
 const content=[
 rows.join(''),
 ['需求确认','视觉设计','交付验收'].map((label,i)=>`<div class="entry"><b>${label}</b><small></small></div>`).join(''),
 ['调整封面构图','新增内页插图','创建初稿'].map((x,i)=>`<details><summary>v1.${2-i}　${x}</summary><p>${['调整标题位置与留白，强化层级。','补充三张海岸主题插图。','建立版面网格与文字样式。'][i]}</p></details>`).join(''),
 '<details open><summary>今天 · 2 条</summary>'+rows.slice(1).reverse().join('')+'</details><details><summary>昨天 · 1 条</summary>'+rows[0]+'</details>'
 ];
 return sample(v,`<div class="row spread"><h1>${['项目动态','交付阶段','版本记录','协作日志'][n-1]}</h1>${n<3?action(n===1?'倒序查看':'推进阶段','go','btn'):icon('clock')}</div><section>${content[n-1]}</section>${output}`,`
 .box{max-width:448px}
 .entry{display:flex;align-items:center;gap:14px;min-height:58px;border-left:2px solid var(--line);margin-left:9px;position:relative;padding:6px 0 6px 22px}
 .entry:before{content:'';position:absolute;left:-7px;top:calc(50% - 6px);height:12px;width:12px;background:var(--brand);border-radius:50%;box-shadow:0 0 0 4px var(--tint)}
 time{color:var(--muted);font-size:14px;font-variant-numeric:tabular-nums}
 .entry small{margin-left:auto}.future:before{background:#aeb4cc;box-shadow:none}
 [aria-current=step] small{background:var(--tint);color:var(--brand);padding:5px 10px;border-radius:12px}
 details{padding:6px 12px;border-radius:12px;background:var(--soft)}
 details+details{margin-top:8px}summary{min-height:44px;line-height:28px;font-weight:600}
 details p{padding:2px 0 14px}
 `,function(){
 const button=document.querySelector('#go'),section=document.querySelector('section'),out=document.querySelector('output');
 if(!button)return;
 if(document.querySelector('time')){
  let reversed=false;
  button.onclick=()=>{section.replaceChildren(...[...section.children].reverse());reversed=!reversed;button.textContent=reversed?'正序查看':'倒序查看'};
 }else{
  let current=1;
  function update(){
   [...section.children].forEach((el,i)=>{
    el.querySelector('small').textContent=i<current?'已完成':i===current?'当前':'未开始';
    el.classList.toggle('future',i>current);
    if(i===current)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');
   });
   out.textContent='已完成 '+current+' / 3 个阶段';button.textContent=current===3?'重新演示':'推进阶段';
  }
  update();button.onclick=()=>{current=(current+1)%4;update()};
 }
 });
}
