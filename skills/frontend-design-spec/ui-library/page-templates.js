(function(PageKit){
 const css=`
 *{box-sizing:border-box}
 body{margin:0;background:var(--bg);color:var(--ink);font:15px/var(--lh) var(--body);padding:clamp(14px,3.5vw,38px)}
 .shell{max-width:1080px;margin:auto}
 h1,h2,p,figure{margin:0}h1,h2,.number,.brand,em{font-family:var(--title);font-style:normal;letter-spacing:-.035em}
 h1{font-size:var(--size);line-height:1.24;margin-bottom:8px}h2{font-size:18px}
 .brand{font-weight:750;font-size:18px;display:flex;align-items:center;gap:9px}
 .brand:before{content:"";background:var(--accent);width:20px;height:20px;border-radius:50% 50% 50% 0;transform:rotate(-35deg)}
 header,.row,.tabs,.choices{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:9px}
 header{padding-bottom:16px;border-bottom:1px solid var(--line);margin-bottom:calc(var(--gap) + 8px)}
 p,small,.muted{font-size:14px;color:var(--muted)}small{font-size:12px}small,em,.number{font-variant-numeric:tabular-nums}
 button,input,select{font:inherit;font-size:14px;min-height:44px;padding:7px 14px;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:min(12px,var(--r));cursor:pointer;max-width:100%}
 input{cursor:text;min-width:0}input::placeholder{color:var(--muted)}button{font-weight:600}
 button:hover{border-color:var(--accent)}button[aria-pressed=true]{color:var(--accent);border-color:var(--accent);background:var(--tint);box-shadow:inset 0 0 0 1px var(--accent)}
 :focus-visible{outline:3px solid var(--accent);outline-offset:3px}
 .tabs,.choices{justify-content:flex-start;gap:7px}.tabs button{padding-inline:12px}
 .primary{color:var(--on);background:var(--accent);border-color:var(--accent);width:100%;height:50px}
 .grid,.split,.board,.metrics{display:grid;gap:var(--gap);margin-top:var(--gap)}
 .grid{grid-template-columns:minmax(0,1.65fr) minmax(215px,1fr)}
 .metrics,.board{grid-template-columns:repeat(3,minmax(0,1fr))}
 .split{grid-template-columns:minmax(0,1.04fr) minmax(0,1fr);align-items:stretch}
 .box{background:var(--surface);padding:var(--gap);border:1px solid var(--line);border-radius:var(--r);min-width:0}
 [data-style=VS01] .box{box-shadow:0 7px 24px color-mix(in srgb,var(--ink) 5%,transparent);border-color:transparent}
 [data-style=VS02] .box{border:2px solid var(--ink);box-shadow:4px 4px var(--ink)}
 [data-style=VS02] .primary{font-size:17px}
 [data-style=VS03] .box{border:0;border-top:1px solid var(--muted);background:transparent;padding-inline:0}
 [data-style=VS03] header{border-bottom:3px double var(--ink)}
 [data-style=VS04] .box{border-width:1px}
 .number{display:block;font-size:clamp(24px,3.8vw,36px);font-weight:700;line-height:1.35;margin:6px 0}
 .kicker{color:var(--accent);font-size:12px;letter-spacing:1.2px;font-weight:700;margin-bottom:6px}
 .bars{height:188px;display:flex;align-items:end;gap:3%;margin:10px 0}
 .bar{flex:1;display:grid;align-content:end;gap:5px;text-align:center}
 .bar i{background:var(--tint);display:block;border-radius:min(8px,var(--r)) min(8px,var(--r)) 0 0;border-top:3px solid var(--accent)}
 .bar.peak i,.track b{background:var(--accent)}
 .source{margin-top:21px}.track{background:var(--tint);border-radius:10px;margin-top:6px}.track b{display:block;height:7px;border-radius:inherit}
 .poster{isolation:isolate;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;min-height:400px;padding:var(--gap);background:var(--accent);color:var(--on);border-radius:var(--r)}
 .poster h1{font-size:calc(var(--size) * 1.44);letter-spacing:-.075em}.poster b{font:700 12px var(--title);letter-spacing:2px}
 .poster svg{position:absolute;bottom:4%;right:-12%;height:74%;width:105%;z-index:-1}
 .stack{display:flex;flex-direction:column;gap:15px;justify-content:center}
 .stack h2{font-size:23px}.stack button.row{width:100%;text-align:left}.stack button.row span{font-size:13px}
 [role=status]{min-height:24px;font-size:14px;color:var(--muted)}
 .product{position:relative;border-radius:var(--r);background:var(--tint);display:grid;place-items:center;min-height:360px}
 .product svg{width:100%;max-height:408px}.product small{position:absolute;left:16px;bottom:14px;color:var(--ink)}
 .swatch{display:inline-block;width:15px;height:15px;border-radius:50%;margin-right:7px;vertical-align:-2px;border:1px solid #0003}
 .column{padding:12px;border-radius:var(--r);background:var(--tint);min-width:0}.column h2{font-size:16px;padding:4px 0 8px}
 .task{margin-top:12px}.task strong{display:block;margin:5px 0 12px;overflow-wrap:anywhere}.task .row{gap:5px}
 .task button{padding:5px 9px;font-size:13px}.count{font-size:13px;color:var(--accent)}
 .task .kicker{letter-spacing:.2px}.empty{padding:18px 0;text-align:center}.board{margin-bottom:14px}
 @media(max-width:740px){.board,.grid{grid-template-columns:1fr}.board .box{padding:12px}}
 @media(max-width:620px){.split,.metrics{grid-template-columns:1fr}header{margin-bottom:18px}.poster{min-height:210px}.poster h1{font-size:38px}.poster svg{height:95%;right:-18%}.product{min-height:210px}.product svg{height:220px}h1{font-size:min(29px,var(--size))}.metrics{gap:7px}.metrics .box{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:9px 12px}.number{font-size:23px}.metrics .number{margin:0}.bar small{font-size:10px}.bars{gap:2%}.tabs button{padding:6px 10px}.stack{gap:12px}.stack button.row{padding-inline:10px}header small{font-size:11px}.brand{font-size:16px}.choices button{padding-inline:10px}.box{padding:min(var(--gap),16px)}}
 `;
 function run(data){
  const get=id=>document.getElementById(id),box=get('body');
  const {page,brand,tag}=data;
  function theme(t){
   const [bg,surface,ink,muted,accent,on]=t.colors;
   const vars={bg,surface,ink,muted,accent,on,title:t.fonts[0],body:t.fonts[1],lh:t.fonts[2],r:t.radius+'px',size:t.title+'px',gap:t.gap+'px',line:'color-mix(in srgb,var(--ink) 17%,var(--surface))',tint:'color-mix(in srgb,var(--accent) 11%,var(--surface))'};
   for(const [k,v] of Object.entries(vars))document.body.style.setProperty('--'+k,v);
   document.body.dataset.style=t.style;
  }
  theme(data);
  get('brand').textContent=brand;
  get('tag').textContent=tag+' · 演示';
  if(parent!==window&&location.href==='about:srcdoc'){
   addEventListener('message',e=>{
    if(e.source===parent&&e.data?.type==='theme'&&e.data.value?.page===page)theme(e.data.value);
   });
   const resize=()=>parent.postMessage({type:'resize',page,height:Math.ceil(document.body.getBoundingClientRect().height)},'*');
   new ResizeObserver(resize).observe(document.body);
  }
  function button(label,id,chosen){return '<button id="'+id+'" aria-pressed="'+chosen+'">'+label+'</button>'}
  if(page==='PG01'){
   box.innerHTML='<div class="row"><div><h1>访问概览</h1><p id="range"></p></div><div class="tabs">'+button('近 7 天','week',true)+button('近 28 天','month',false)+'</div></div><div id="stats" aria-live="polite"></div>';
   function chart(month){
    const values=month?[4132,3527,4654,3988,5172,5700,6322]:[845,1210,937,1640,1332,2024,1760];
    const total=values.reduce((a,b)=>a+b,0),peak=Math.max(...values);
    const visitors=month?19436:6233,source=month?[42,36,22]:[52,29,19];
    get('week').setAttribute('aria-pressed',!month);
    get('month').setAttribute('aria-pressed',month);
    get('range').textContent=month?'06.01 – 06.28 · 每四天汇总':'06.22 – 06.28 · 每日汇总';
    get('stats').innerHTML='<div class="metrics">'+[['访问量',total.toLocaleString('en-US')],['独立访客',visitors.toLocaleString('en-US')],['人均访问',(total/visitors).toFixed(2)]].map(([k,v])=>'<div class="box"><p>'+k+'</p><b class="number">'+v+'</b></div>').join('')+'</div><div class="grid"><section class="box"><h2>访问趋势</h2><div class="bars">'+values.map((n,i)=>'<div class="bar '+(n===peak?'peak':'')+'"><small>'+n+'</small><i style="height:'+Math.round(n/peak*135)+'px"></i><small>'+(month?(i*4+1)+'–'+(i*4+4):22+i+'日')+'</small></div>').join('')+'</div></section><section class="box"><h2>流量来源</h2>'+source.map((n,i)=>'<div class="source"><div class="row"><span>'+['自然搜索','直接访问','外部推荐'][i]+'</span><b>'+n+'%</b></div><div class="track"><b style="width:'+n+'%"></b></div></div>').join('')+'</section></div>';
   }
   get('week').onclick=()=>chart(false);get('month').onclick=()=>chart(true);chart(false);
  }
  if(page==='PG02'){
   box.innerHTML='<div class="split"><section class="poster"><div><b>NIGHT FLIGHT / 08</b><h1>星轨现场</h1></div><svg viewBox="0 0 340 340" fill="none" stroke="currentColor" aria-hidden="true">'+Array.from({length:36},(_,i)=>'<ellipse cx="170" cy="170" rx="155" ry="58" transform="rotate('+i*4+' 170 170)" opacity=".65"/>').join('')+'</svg><strong>港口剧场 · B 厅</strong></section><section class="box stack"><div><div class="kicker">AUGUST / 20:00</div><h2>选择场次</h2></div>'+button('8 月 16 日 <span id="seats"></span>','day1',true)+button('8 月 17 日 <span>已满</span>','day2',false)+'<p id="result" role="status"></p><button class="primary" id="book"></button></section></div>';
   let waiting=false,booked=false;
   function show(){
    for(const id of ['day1','day2']){
     const b=get(id);b.className='row';b.disabled=booked;b.setAttribute('aria-pressed',waiting===(id==='day2'));
    }
    get('seats').textContent=booked&&!waiting?'余 5 位':'余 6 位';
    get('book').textContent=booked?(waiting?'撤回候补':'撤回报名'):(waiting?'加入候补':'确认报名');
    get('result').textContent=booked?(waiting?'候补第 4 位，尚未获得名额。':'报名成功，已保留 1 个名额。'):(waiting?'已有 3 人候补，加入后等待空位。':'每人限选一场，可随时撤回。');
   }
   get('day1').onclick=()=>{waiting=false;show()};get('day2').onclick=()=>{waiting=true;show()};get('book').onclick=()=>{booked=!booked;show()};show();
  }
  if(page==='PG03'){
   box.innerHTML='<div class="split"><figure class="product"><svg viewBox="0 0 400 420" role="img" aria-label="半球形阅读灯"><defs><linearGradient id="shine"><stop stop-color="#000" stop-opacity=".33"/><stop offset=".34" stop-color="#fff" stop-opacity=".25"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient><radialGradient id="shadow"><stop stop-opacity=".3"/><stop offset="1" stop-opacity="0"/></radialGradient></defs><ellipse cx="210" cy="345" rx="143" ry="26" fill="url(#shadow)"/><g id="lamp"><path id="base" d="M183 162h34l16 139q3 13 44 25v13q-77 20-154 0v-13q41-12 44-25z"/><use href="#base" fill="url(#shine)"/><ellipse cx="200" cy="195" rx="127" ry="20" fill="#ffe9a2"/><path id="shade" d="M70 196a130 130 0 0 1 260 0q-130 25-260 0"/><use href="#shade" fill="url(#shine)"/></g></svg><small>01 / 02 · 造型示意</small></figure><div class="stack box"><div><div class="kicker">NO. 08 / LIGHTING</div><h1>弧光阅读灯</h1><p>暖白光 · 三档调光 · 铝合金灯罩</p></div><strong id="price" class="number"></strong><div class="choices">'+button('<i class="swatch" style="background:#da5422"></i>日落橙','orange',true)+button('<i class="swatch" style="background:#354e70"></i>烟海蓝','blue',false)+'</div><p role="status" id="stock"></p><button id="bag" class="primary"></button></div></div>';
   const cart=new Set();
   function choose(id){
    const blue=id==='blue',added=cart.has(id);
    for(const key of ['orange','blue'])get(key).setAttribute('aria-pressed',key===id);
    get('lamp').setAttribute('fill',blue?'#354e70':'#da5422');
    box.querySelector('figure small').textContent=(blue?'02':'01')+' / 02 · 造型示意';
    get('price').textContent=blue?'¥ 429':'¥ 399';
    get('stock').textContent='库存 '+(blue?3:8)+' 件 · 购物袋 '+cart.size+' 件';
    get('bag').textContent=added?'从购物袋移除':'加入购物袋';
    get('bag').onclick=()=>{if(added)cart.delete(id);else cart.add(id);choose(id)};
   }
   for(const id of ['orange','blue'])get(id).onclick=()=>choose(id);choose('orange');
  }
  if(page==='PG04'){
   const tasks=[['首页插画','小禾',0],['整理用户访谈','阿宁',0],['校对移动端','蓝蓝',1],['交付图标','小禾',2]];
   box.innerHTML='<div class="row"><div><h1>发布计划</h1><p>设计迭代 · 第 8 周</p></div><input id="filter" type="search" placeholder="搜索任务或成员" aria-label="搜索任务或成员"></div><div class="board" id="board"></div><div class="row"><p role="status" id="summary"></p><button id="clear">清空搜索</button></div>';
   const columns=['待开始','进行中','已完成'];
   function render(moved){
    const q=get('filter').value.trim();
    const shown=tasks.filter(t=>t[0].includes(q)||t[1].includes(q));
    get('board').innerHTML=columns.map((title,col)=>{
     const list=shown.filter(t=>t[2]===col);
     return '<section class="column"><h2 class="row">'+title+'<span class="count">'+list.length+'</span></h2>'+(list.map(t=>{
      const i=tasks.indexOf(t);
      return '<div class="box task" id="task'+i+'"><div class="kicker">DS–0'+(i+1)+'</div><strong>'+t[0]+'</strong><p>'+t[1]+'</p><div class="row">'+(col?'<button data-i="'+i+'" data-shift="-1" aria-label="退回'+t[0]+'">退回</button>':'')+(col<2?'<button data-i="'+i+'" data-shift="1" aria-label="推进'+t[0]+'">推进 →</button>':'')+'</div></div>';
     }).join('')||'<p class="empty">暂无任务</p>')+'</section>';
    }).join('');
    get('summary').textContent=(moved!==undefined?tasks[moved][0]+'已移至'+columns[tasks[moved][2]]+' · ':'')+'显示 '+shown.length+' / '+tasks.length+' 项';
    if(moved!==undefined)get('task'+moved).querySelector('button').focus();
   }
   get('filter').oninput=()=>render();get('clear').onclick=()=>{get('filter').value='';render();get('filter').focus()};
   get('board').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=Number(b.dataset.i);tasks[i][2]+=Number(b.dataset.shift);render(i)};render();
  }
 }
 function config(state){
  const {pages,styles,colors,fonts}={pages:PageKit.groups.page,styles:PageKit.groups.style,colors:PageKit.groups.color,fonts:PageKit.groups.font};
  const {page,style,color,font}=state;
  return {page,style,...pages[page],...styles[style],colors:colors[color].slice(1),fonts:fonts[font].slice(1)};
 }
 function html(state){
  return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+PageKit.groups.page[state.page].name+' · '+Object.values(state).join(' ')+'</title><style>'+css+'</style></head><body><div class="shell"><header><div class="brand" id="brand"></div><small id="tag"></small></header><main id="body"></main></div><script>('+run.toString()+')('+JSON.stringify(config(state))+')<\/script></body></html>';
 }
 if(typeof module==='object'&&module.exports)module.exports={html,config};
 else window.PageTemplates={html,config};
})(typeof module==='object'&&module.exports?require('./page-kit.js'):window.PageKit);
