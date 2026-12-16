(function(PageKit){
 const css=`
 *{box-sizing:border-box}[hidden]{display:none!important}
 body{margin:0;background:var(--bg);color:var(--ink);font:var(--body-size)/var(--lh) var(--body);padding:clamp(14px,3.5vw,38px)}
 .shell{max-width:1080px;margin:auto}
 h1,h2,p,figure{margin:0}h1,h2,.number,.brand,em{font-family:var(--title);font-style:normal;letter-spacing:-.035em}
 h1{font-size:var(--size);line-height:1.24;margin-bottom:8px}h2{font-size:18px}
 .brand{font-weight:750;font-size:18px;display:flex;align-items:center;gap:9px}
 .brand:before{content:"";background:var(--accent);width:20px;height:20px;border-radius:50% 50% 50% 0;transform:rotate(-35deg)}
 header,.row,.tabs,.choices{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:9px}
 header{padding-bottom:16px;border-bottom:1px solid var(--line);margin-bottom:calc(var(--gap) + 8px)}
 p,small,.muted{font-size:calc(var(--body-size) - 1px);color:var(--muted)}small{font-size:12px}small,em,.number{font-variant-numeric:tabular-nums}
 button,input,select{font:inherit;font-size:14px;min-height:var(--target-size);padding:7px 14px;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:min(12px,var(--r));cursor:pointer;max-width:100%}
 input{cursor:text;min-width:0}input::placeholder{color:var(--muted)}button{font-weight:600}
 button:hover{border-color:var(--accent)}button[aria-pressed=true]{color:var(--selected);border-color:var(--accent);background:var(--tint);box-shadow:inset 0 0 0 1px var(--accent)}
 :focus-visible{outline:3px solid var(--focus);outline-offset:3px}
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
 [data-style=VS05]{background-image:radial-gradient(var(--line) .85px,transparent 1px);background-size:14px 14px}
 [data-style=VS05] header{border-block:1px solid var(--ink);padding:12px 0}
 [data-style=VS05] .box{border-color:var(--muted);box-shadow:inset 4px 0 var(--accent)}
 [data-style=VS05] .brand:before{border-radius:0;transform:none;background:linear-gradient(90deg,var(--accent) 45%,transparent 45% 55%,var(--accent) 55%);clip-path:polygon(0 0,100% 0,100% 45%,0 45%,0 55%,100% 55%,100% 100%,0 100%)}
 [data-style=VS06]{background-image:radial-gradient(ellipse at 80% 0%,var(--tint),transparent 60%),radial-gradient(ellipse at 0% 70%,var(--surface),transparent 60%)}
 [data-style=VS06] .box{border-color:var(--surface);box-shadow:0 16px 40px -18px color-mix(in srgb,var(--accent) 28%,transparent),0 3px 12px #16174008}
 [data-style=VS06] .primary{box-shadow:0 8px 18px -8px var(--accent)}
 [data-style=VS06] .brand:before{border-radius:50%;box-shadow:4px 2px 0 var(--tint)}
 [data-style=VS07] header{border-bottom:2px dashed var(--muted)}
 [data-style=VS07] .box{border:1px dashed var(--muted);background:radial-gradient(circle at 0 50%,var(--bg) 7px,transparent 8px),radial-gradient(circle at 100% 50%,var(--bg) 7px,transparent 8px),var(--surface)}
 [data-style=VS07] .brand:before{width:28px;border-radius:0;transform:none;background:repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 4px,var(--ink) 4px 5px,transparent 5px 8px)}
 [data-style=VS08] header{padding:16px;background:var(--accent);color:var(--on);border-radius:var(--r)}
 [data-style=VS08] header small{color:inherit}
 [data-style=VS08] .brand:before{background:var(--on);border-radius:3px;transform:none}
 [data-style=VS08] .box{border-top:5px solid var(--accent)}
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
 .brand,h1,#customIntro{overflow-wrap:anywhere;min-width:0;max-width:100%}#customIntro{white-space:pre-wrap;margin:4px 0 12px}.poster #customIntro{color:inherit;background:var(--accent)}.poster h1{overflow-wrap:anywhere}
 .dates{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}.dates button{padding:6px 0}.stack,.split>*{min-width:0}button:disabled{color:var(--disabled);background:var(--surface);border-color:var(--line);cursor:default}
 #orders{margin:18px 0;gap:8px}#orders label{display:flex;align-items:center;gap:10px}#orders input{accent-color:var(--accent);width:19px;margin:0}
 .print{display:block;border-radius:var(--r);min-height:156px;background:radial-gradient(circle at 68% 41%,var(--on) 0 9%,transparent 9.5%),linear-gradient(149deg,transparent 54%,var(--accent) 54.2%),linear-gradient(32deg,var(--muted) 40%,var(--tint) 40.2%)}
 .p1{background:radial-gradient(circle at 30% 40%,var(--surface) 0 8%,transparent 8.5%),linear-gradient(175deg,var(--tint) 50%,var(--muted) 50.3%,var(--ink) 100%)}
 .p2,.hero{background:repeating-radial-gradient(ellipse at 0% 100%,var(--accent) 0 8%,var(--tint) 8.5% 13%,var(--ink) 13.5% 15%)}
 .p3{transform:scaleX(-1)}.art{text-align:left}.art .row{margin-top:10px}.works{margin-bottom:14px}summary{cursor:pointer;padding:16px 0}
 .rank{display:grid;grid-template-columns:45px 1fr 44px;gap:8px;align-items:center;margin:8px 0;font-size:13px}.rank i{display:block;background:var(--accent);height:10px;border-radius:4px}
 .donut{display:grid;place-items:center;width:min(100%,190px);aspect-ratio:1;border-radius:50%;margin:12px auto}.donut strong{display:grid;place-content:center;text-align:center;width:70%;height:70%;border-radius:50%;background:var(--surface)}
 [data-variant=radio] :is(#slots,.choices){display:grid;grid-template-columns:1fr;gap:2px}
 [data-variant=radio] :is(#slots button,.choices button,#day1,#day2){display:flex;align-items:center;justify-content:flex-start;gap:9px;border:0;border-bottom:1px solid var(--line);border-radius:0;box-shadow:none;text-align:left;background:transparent}
 [data-variant=radio] :is(#slots button,.choices button,#day1,#day2):before{content:"";width:14px;height:14px;border:1px solid currentColor;border-radius:50%}
 [data-variant=radio] button[aria-pressed=true]:before{background:var(--accent);box-shadow:inset 0 0 0 3px var(--bg)}
 [data-variant=list] :is(.works,.board),[data-variant=top] :is(.grid,.split){grid-template-columns:1fr}
 [data-variant=list] .art{display:grid;grid-template-columns:30% 1fr;gap:16px}
 [data-variant=list] .art .print{min-height:80px}
 [data-variant=list] .task,[data-variant=top] .grid section:last-child{display:flex;align-items:center;flex-wrap:wrap;flex-direction:row;justify-content:flex-start;gap:12px}
 [data-variant=top] .grid section:last-child{grid-row:1}
 [data-variant=list] #orders{gap:0}[data-variant=list] #orders .box{border-radius:0;padding-block:3px;box-shadow:none}
 #ranking{margin:18px 0}.ranking{display:grid;align-items:center;grid-template-columns: minmax(86px,auto) 1fr 56px;gap:12px;padding:16px 0;border-bottom:1px solid var(--line)}.ranking strong{text-align:right;font-variant-numeric:tabular-nums}.ranking .track{margin:0}
 [data-variant=list] .ranking .track{visibility:hidden}[data-variant=list] .ranking{padding:9px 0}.sneaker{background:var(--tint);display:grid;place-items:center;border-radius:var(--r)}.sneaker svg{width:100%;max-height:360px}
 @media(max-width:740px){.board,.grid{grid-template-columns:1fr}.board .box{padding:12px}}
 @media(max-width:620px){.split,.metrics{grid-template-columns:1fr}header{margin-bottom:18px}.poster{min-height:210px}.poster h1{font-size:38px}.poster svg{height:95%;right:-18%}.product{min-height:210px}.product svg{height:220px}h1{font-size:min(29px,var(--size))}.metrics{gap:7px}.metrics .box{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:9px 12px}.number{font-size:23px}.metrics .number{margin:0}.bar small{font-size:10px}.bars{gap:2%}.tabs button{padding:6px 10px}.stack{gap:12px}.stack button.row{padding-inline:10px}header small{font-size:11px}.brand{font-size:16px}.choices button{padding-inline:10px}.box{padding:min(var(--gap),16px)}}
 `;
 const scenes={
  court:['球场预约','晴空运动中心','Courts'],rates:['门店指标排名','经营分析','Performance'],shoes:['跑鞋选购','风行运动','Footwear'],books:['图书借阅','城市书房','Library'],
  booking:['预约服务','山间瑜伽','Yoga studio'],records:['记录管理','商店工作台','Orders'],work:['作品展示','映像档案','Portfolio'],read:['内容阅读','日光书房','Journal'],brand:['品牌落地页','页间','Field Notes']
 };
 const variants={
  court:{cards:'时段卡片',radio:'时段清单'},rates:{Q04:'横向排名图',list:'数字排名表'},shoes:{cards:'选项按钮',radio:'单选列表'},books:{cards:'分栏操作',top:'单栏操作'},
  PG01:{bars:'周期柱图',Q01:'Q01 趋势折线图',Q03:'Q03 来源占比环图',Q04:'Q04 流量排名图'},
  PG02:{cards:'场次卡片',radio:'单选列表'},PG03:{cards:'图文规格',radio:'单选规格'},
  PG04:{board:'分栏看板',list:'分组清单'},booking:{cards:'时段卡片',radio:'单选列表'},
  records:{cards:'订单卡片',list:'紧凑清单'},work:{grid:'作品网格',list:'作品列表'},
  read:{side:'侧边目录',top:'顶部目录'},brand:{hero:'图文双栏',top:'单栏介绍'}
 };
 function flow(raw={}){
  return {steps:raw.steps===true,ascending:raw.ascending===true,sport:['羽毛球','篮球','网球'].includes(raw.sport)?raw.sport:'羽毛球',pair:raw.pair!==false,price:raw.price!==false,notify:raw.notify!==false,
   days:Number.isInteger(raw.days)&&raw.days>=1&&raw.days<=365?raw.days:30,
   metric:raw.metric==='转化率'?'转化率':'退款率',group:raw.group==='渠道'?'渠道':'门店'};
 }
 function route(scene,f){
  if(f.steps&&scene==='booking')return 'steps';
  if(f.steps&&scene==='court')return 'steps-'+route(scene,{...f,steps:false});
  if(scene==='court')return [['羽毛球','网球','篮球'].indexOf(f.sport),+f.pair,+f.price].join('-');
  if(scene==='rates')return [f.days,+(f.metric==='转化率'),+(f.group==='渠道')].join('-')+(f.ascending?'-1':'');
  if(scene==='shoes')return String(+f.notify);
  return '';
 }
 function unroute(scene,code){
  if(scene==='booking'&&code==='steps')return flow({steps:true});
  if(scene==='court'&&/^steps-[012]-[01]-[01]$/.test(code))return {...unroute(scene,code.slice(6)),steps:true};
  if(scene==='rates'&&/^\d{1,3}-[01]-[01]-1$/.test(code))return {...unroute(scene,code.slice(0,-2)),ascending:true};
  if(!code||!/^\d{1,3}(-[01]-[01])?$/.test(code))return flow();
  const [n,a,b]=code.split('-').map(Number);
  if(scene==='court')return flow({sport:['羽毛球','网球','篮球'][n],pair:!!a,price:!!b});
  if(scene==='rates')return flow({days:n,metric:a?'转化率':'退款率',group:b?'渠道':'门店'});
  return flow({notify:!!n});
 }
 function layoutFor(intent){
  const days=/(天|日|days?)$/i.test(intent.period||'')?Number(intent.period.match(/\d+/)?.[0]):undefined;
  return flow({steps:intent.constraints.includes('分步确认'),sport:intent.subject?.replace(/场$/,''),days,metric:/conversion|转化/i.test(intent.metric)?'转化率':'退款率',
   group:intent.subject,ascending:intent.constraints.includes('升序排列'),price:!intent.exclusions.some(x=>/价格|总价|费用|pric(?:e|ing)|cost|fees?/i.test(x)),notify:!intent.exclusions.some(x=>/订阅|通知|提醒/.test(x)),
   pair:intent.constraints.includes('连续两段')});
 }
 const sceneKey=plan=>plan?.intent?.profile||Object.keys(scenes).find(k=>scenes[k][0]===plan?.scenario)||'';
 function run(data){
  let defaults;
  function applyCopy(t){
   const heading=box.querySelector('h1');
   if(!heading)return;
   if(!defaults){
    defaults={brand:get('brand').textContent,headline:heading.textContent};
    const line=document.createElement('p');line.id='customIntro';heading.after(line);
   }
   const custom=t.copy||{};
   get('brand').textContent=custom.brand||defaults.brand;
   heading.textContent=custom.headline||defaults.headline;
   get('customIntro').textContent=custom.intro||'';
   get('customIntro').hidden=!custom.intro;
  }
  queueMicrotask(()=>applyCopy(data));
  const get=id=>document.getElementById(id),box=get('body');
  const {page,brand,tag}=data;
  let redraw=null;
  const local=document.createElement('style');document.head.append(local);
  function theme(t){
   local.textContent=t.localCss||'';
   if(t.variant!==document.body.dataset.variant){
    document.body.dataset.variant=t.variant;
    if(redraw)redraw();
   }
   const vars=t.tokens;
   for(const [k,v] of Object.entries(vars))document.body.style.setProperty('--'+k,v);
   document.body.dataset.style=t.style;
  }
  theme(data);
  const switchView=get('switchView');
  if(switchView)switchView.onchange=()=>{
   document.body.dataset.variant=switchView.value;
   if(redraw)redraw();
  };
  get('brand').textContent=brand;
  get('tag').textContent=tag+' · 演示';
  if(parent!==window&&location.href==='about:srcdoc'){
   addEventListener('message',e=>{
    if(e.source===parent&&e.data?.type==='theme'&&e.data.value?.page===page){theme(e.data.value);applyCopy(e.data.value)}
   });
   const resize=()=>parent.postMessage({type:'resize',page,height:Math.ceil(document.body.getBoundingClientRect().height)},'*');
   new ResizeObserver(resize).observe(document.body);
  }
  function button(label,id,chosen){return '<button id="'+id+'" aria-pressed="'+chosen+'">'+label+'</button>'}
  const scene=data.scene;
  const stack=(content)=>'<section class="box stack">'+content+'</section>';
  const act=(label,id)=>'<button id="'+id+'" class="primary">'+label+'</button>';
  function connectSteps(){
   if(!data.flow.steps)return;
   const split=box.querySelector('.split'),first=split.firstElementChild,review=split.lastElementChild;
   split.style.gridTemplateColumns='minmax(0,1fr)';
   split.style.maxWidth='660px';
   const step=document.createElement('p');step.id='progress';step.className='kicker';step.setAttribute('aria-live','polite');
   split.before(step);
   first.insertAdjacentHTML('beforeend','<p id="selectionNote" role="status"></p>'+act('下一步 · 核对预约','advance'));
   review.insertAdjacentHTML('beforeend','<button id="revise">返回修改</button>');
   split.insertAdjacentHTML('beforeend',stack('<h2 id="outcome"></h2><strong id="receipt"></strong><p>本次为本地演示，没有提交真实预约。</p><button id="cancelBooking">取消预约</button>'+act('重新选择','again')));
   const receipt=split.lastElementChild,book=get('book');
   let current=0;
   const sections=[first,review,receipt];
   function sync(){
    get('advance').disabled=book.disabled;
    get('selectionNote').textContent=get('result').textContent;
    const booked=book.textContent==='取消预约';
    get('revise').disabled=book.disabled;
    if(current===1&&booked)show(2);
    if(current===2){
     get('outcome').textContent=book.disabled?'正在处理…':booked?'预约成功':'已取消预约';
     get('cancelBooking').hidden=!booked||book.disabled;
     get('again').hidden=booked||book.disabled;
     get('receipt').textContent=scene==='court'?get('selection').textContent+' · '+get('sum').textContent:get('chosen').textContent;
    }
   }
   function show(index){
    current=index;
    step.textContent=(index+1)+' / 3　'+['选择时段','核对信息','预约回执'][index];
    sections.forEach((s,i)=>{s.hidden=index!==i});
    const heading=sections[index].querySelector('h2');
    heading.tabIndex=-1;if(index||document.activeElement!==document.body)heading.focus({preventScroll:true});
   }
   get('advance').onclick=()=>{if(!book.disabled)show(1)};
   get('revise').onclick=()=>{if(!book.disabled)show(0)};
   get('cancelBooking').onclick=()=>book.click();
   get('again').onclick=()=>show(0);
   const observer=new MutationObserver(sync);
   for(const node of [book,get('result')])observer.observe(node,{childList:true,attributes:true,attributeFilter:['disabled']});
   show(0);sync();
  }
  if(scene==='court'){
   const {sport,pair,price}=data.flow;
   box.innerHTML='<div class="kicker">COURT RESERVATION　/　周六</div><h1>'+sport+'场预约</h1><div class="split">'+stack('<h2>选择场地</h2><div class="choices">'+button('A 场','courtA',true)+button('B 场','courtB',false)+'</div><h2>选择时段</h2><p>'+(pair?'请选择两个连续时段，每段 1 小时。':'选择一个时段，每段 1 小时。')+'</p><div id="slots" class="choices"></div>')+stack('<h2>预约明细</h2><p id="selection"></p><strong id="sum" class="number"></strong><p id="result" role="status"></p>'+act('确认预约','book'))+'</div>';
   let selected=[],court=0,confirmed=false;
   function draw(note=''){
    const cost=court?90:70;
    const unavailable=court?2:3;
    for(const [i,k] of ['courtA','courtB'].entries()){
     get(k).setAttribute('aria-pressed',i===court);get(k).disabled=confirmed;
    }
    get('slots').innerHTML=Array.from({length:6},(_,i)=>button((i+12)+':00 – '+(i+13)+':00'+(i===unavailable?' 已占用':''),'slot'+i,selected.includes(i))).join('');
    for(const [i,el] of [...get('slots').children].entries()){
     el.disabled=confirmed||unavailable===i;
     el.onclick=()=>{
      if(selected.includes(i))selected=selected.filter(v=>v!==i);
      else if(pair&&selected.length===1){
       if(Math.abs(selected[0]-i)!==1){get('result').textContent='时段不连续，请改选相邻时段。';return}
       selected.push(i);selected.sort((a,b)=>a-b);
      }else selected=[i];
      draw();get('slot'+i).focus();
     };
    }
    get('selection').textContent=(court?'B':'A')+' 场 · '+(selected.length?(selected[0]+12)+':00 – '+(selected.at(-1)+13)+':00':'尚未选择');
    get('sum').textContent=price?'总价 ¥'+cost*selected.length:selected.length+' 小时';
    get('book').disabled=selected.length!==(pair?2:1);
    get('book').textContent=confirmed?'取消预约':'确认预约';
    get('result').textContent=note||(confirmed?'已预约 · 演示时段已锁定':price?'每小时 ¥'+cost:'请选择可用时段');
   }
   for(const [i,k] of ['courtA','courtB'].entries())get(k).onclick=()=>{if(court!==i){court=i;selected=[];draw('场地已切换，请重新选择时段。')}};
   get('book').onclick=()=>{confirmed=!confirmed;draw(confirmed?'已预约，时段已锁定。':'已取消，可重新选择。')};draw();connectSteps();return;
  }
  if(scene==='rates'){
   const {metric,group,days}=data.flow;
   const names=group==='渠道'?['小程序','电商平台','线下零售','自营网站']:['南山店','滨河店','新城店','东湖店'];
   let period=days,ascending=data.flow.ascending;
   box.innerHTML='<h1>'+group+metric+'排名</h1><div class="row"><div class="tabs" id="periods"></div><button id="sort">从高到低 ↓</button></div><div id="ranking" class="box" aria-live="polite"></div><p id="formula"></p>';
   const choices=[...new Set([days,7,30])];
   function draw(){
    get('sort').textContent=ascending?'从低到高 ↑':'从高到低 ↓';
    get('periods').innerHTML=choices.map(n=>button('近 '+n+' 天','days'+n,n===period)).join('');
    for(const n of choices)get('days'+n).onclick=()=>{period=n;draw();get('days'+n).focus()};
    const records=names.map((name,i)=>({name,rate:((period*(i+2)+i*7+i*i)%53+8)/10})).sort((a,b)=>(ascending?1:-1)*(a.rate-b.rate));
    get('ranking').innerHTML='<h2>'+group+'名称 · '+metric+'</h2>'+records.map(({name,rate},i)=>'<div class="ranking"><b>'+(i+1)+'　'+name+'</b><div class="track"><b style="width:'+100*rate/Math.max(...records.map(x=>x.rate))+'%"></b></div><strong>'+rate.toFixed(1)+'%</strong></div>').join('');
    get('formula').textContent='近 '+period+' 天 · '+(metric==='退款率'?'退款订单数 ÷ 已支付订单数':'成交人数 ÷ 访问人数')+' · 模拟数据';
   }
   get('sort').onclick=()=>{ascending=!ascending;draw()};draw();return;
  }
  if(scene==='shoes'){
   box.innerHTML='<div class="split"><div class="sneaker"><svg viewBox="0 0 360 224" role="img" aria-label="跑鞋造型示意"><ellipse cx="185" cy="190" rx="149" ry="12" fill="#1112"/><path d="M35 157Q37 89 65 75Q86 105 124 90L152 54L216 105Q248 135 305 139Q332 144 332 164Q230 190 35 157" id="upper"/><path d="M35 150Q90 139 149 160T331 156L326 175Q242 201 136 178L42 174Z" fill="#fff" stroke="#969899"/><path d="M157 73l-20 15m38-1-20 16m39-2-20 15M77 128l65 13 89-15" fill="none" stroke="#fff" stroke-width="6"/></svg></div>'+stack('<h1>轻盈训练跑鞋</h1><strong class="number">¥ 529</strong><h2>颜色</h2><div class="choices">'+button('海盐蓝','sea',true)+button('赤陶橙','clay',false)+'</div><h2>鞋码 · EU</h2><div class="choices" id="sizes"></div><p role="status" id="stock"></p>'+act('加入购物袋','bag'))+'</div>';
   const saved=new Set();let color=0,size=39;
   function draw(){
    const key=color+'-'+size,missing=size===(color?39:40);
    get('upper').setAttribute('fill',color?'#c55033':'#375777');
    get('sea').setAttribute('aria-pressed',!color);get('clay').setAttribute('aria-pressed',!!color);
    get('sizes').innerHTML=[38,39,40,41].map(n=>button(n+(n===(color?39:40)?' 缺码':''),'size'+n,size===n)).join('');
    for(const n of [38,39,40,41])get('size'+n).onclick=()=>{size=n;draw();get('size'+n).focus()};
    get('stock').textContent=(color?'赤陶橙':'海盐蓝')+' · '+size+' 码 · '+(missing?(saved.has(key)?'已订阅到货通知（模拟）':'暂时缺货'):saved.has(key)?'已加入购物袋':'有货');
    get('bag').textContent=missing?(saved.has(key)?'取消订阅':'订阅到货通知'):saved.has(key)?'移出购物袋':'加入购物袋';
    get('bag').disabled=missing&&!data.flow.notify;
    if(get('bag').disabled)get('bag').textContent='暂时缺货';
    get('bag').onclick=()=>{if(saved.has(key))saved.delete(key);else saved.add(key);draw()};
   }
   get('sea').onclick=()=>{color=0;draw()};get('clay').onclick=()=>{color=1;draw()};draw();return;
  }
  if(scene==='books'){
   box.innerHTML='<div class="kicker">LIBRARY　/　自助服务</div><h1>图书借还</h1><div class="split">'+stack('<h2>识别图书</h2><p>使用示例条码，无需相机或读者证。</p>'+act('模拟扫码','scan'))+stack('<h2 id="bookTitle">等待扫码</h2><p id="due"></p><p id="result" role="status"></p><div class="choices"><button id="renew">续借</button><button id="giveBack">归还</button></div>')+'</div>';
   let scanned=false,renewed=false,returned=false;
   function draw(){
    get('bookTitle').textContent=scanned?'《城市与河流》':'等待扫码';
    get('due').textContent=scanned&&!returned?'借阅到期日 · '+(renewed?'2027-01-22':'2027-01-08'):'';
    get('result').textContent=returned?'已归还，不能续借。':renewed?'已续借 14 天，本次续借次数已用完。':scanned?'借阅中 · 可续借一次':'请先识别书籍。';
    get('renew').disabled=!scanned||renewed||returned;
    get('giveBack').disabled=!scanned||returned;
    get('scan').textContent=returned?'重新借阅（演示）':'模拟扫码';
   }
   get('scan').onclick=()=>{scanned=true;if(returned){returned=false;renewed=false}draw()};
   get('renew').onclick=()=>{renewed=true;draw()};
   get('giveBack').onclick=()=>{returned=true;draw()};draw();return;
  }
  if(scene==='booking'){
   box.innerHTML='<div class="kicker">STUDIO 02　/　12 月</div><h1>晨间流瑜伽</h1><p>林老师 · 50 分钟 · 零基础可参加</p><div class="split">'+
    stack('<h2>选择日期</h2><div class="dates" id="dates"></div><h2>选择时段</h2><div id="slots" class="stack"></div>')+
    stack('<h2>预约详情</h2><strong id="chosen"></strong><p>二楼日光教室 · 提前 10 分钟签到</p><p role="status" id="result"></p>'+act('确认预约','book'))+'</div>';
   let date=0,slot=0,booked=false,pending=false;
   const times=['08:00','10:30','16:00'];
   const days=['一','二','三','四','五','六','日'];
   const slots=get('slots'),dates=get('dates');
   function refresh(){
    dates.innerHTML=days.map((day,i)=>button(day+'<br><b>'+(21+i)+'</b>','date'+i,i===date)).join('');
    slots.innerHTML=times.map((time,i)=>button(time+'　'+(i===2?'已满':'余 '+(4+date%3-i-(booked&&slot===i?1:0))+' 位'),'slot'+i,i===slot)).join('');
    get('chosen').textContent='12 月 '+(date+21)+' 日 · 周'+days[date]+'　'+times[slot];
    get('result').textContent=pending?'正在确认…':booked?'已预约 · 演示名额已保留':'确认前可随时更改日期与时段';
    get('book').textContent=pending?'请稍候':booked?'取消预约':'确认预约';
    get('book').disabled=pending;
    for(const el of box.querySelectorAll('#dates button,#slots button'))el.disabled=pending||booked||el.id==='slot2';
   }
   for(const el of [dates,slots])el.onclick=e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return;
    if(el===dates)date=+b.id.slice(4);else slot=+b.id.slice(4);
    refresh();get(b.id).focus();
   };
   get('book').onclick=()=>{pending=true;refresh();setTimeout(()=>{booked=!booked;pending=false;refresh();get('book').focus()},350)};
   refresh();connectSteps();return;
  }
  if(scene==='records'){
   const orders=['工作台灯','折叠边几','阅读灯','橡木托盘','白瓷杯'].map((name,i)=>({name,id:'NO. 10'+(28-i),done:i===2}));
   box.innerHTML='<h1>订单处理</h1><div class="row"><input type="search" id="recordsQuery" aria-label="按品名搜索" placeholder="搜索商品"><select id="stageFilter" aria-label="订单状态"><option>全部状态</option><option>待处理</option><option>已处理</option></select></div><div id="orders" class="stack"></div><div class="row"><p role="status" id="result"></p><button id="finish">批量处理</button></div>';
   const picked=new Set();
   function draw(msg=''){
    const rows=orders.filter(o=>o.name.includes(get('recordsQuery').value.trim())&&(!get('stageFilter').selectedIndex||get('stageFilter').selectedIndex===1+Number(o.done)));
    get('orders').innerHTML=rows.map(o=>'<div class="box row"><label><input type="checkbox" '+(o.done?'disabled':'')+' data-order="'+orders.indexOf(o)+'" '+(picked.has(o)?'checked':'')+'> '+o.name+'</label><small>'+o.id+'</small><strong>'+(o.done?'已处理':'待处理')+'</strong></div>').join('')||'<p>没有匹配的订单，试试其他条件。</p>';
    get('result').textContent=msg+'共 '+rows.length+' 条 · 已选 '+picked.size+' 条';get('finish').disabled=!picked.size;
   }
   get('orders').onchange=e=>{const o=orders[e.target.dataset.order];if(e.target.checked)picked.add(o);else picked.delete(o);draw();get('orders').querySelector('[data-order="'+orders.indexOf(o)+'"]').focus()};
   get('recordsQuery').oninput=get('stageFilter').onchange=()=>{picked.clear();draw()};
   get('finish').onclick=()=>{const n=picked.size;for(const o of picked)o.done=true;picked.clear();draw('已处理 '+n+' 条。')};
   draw();return;
  }
  if(scene==='work'){
   const works=['雨后的桥','雾与海','回声剧场','山间小屋'];
   box.innerHTML='<div class="row"><h1>浮光作品集</h1><div class="tabs">'+['全部','建筑','自然'].map((n,i)=>button(n,'type'+i,!i)).join('')+'</div></div><p>2024 — 2026　/　空间与风景习作</p><div class="split works" id="works"></div><p id="result" role="status"></p>';
   function filter(kind){
    get('works').innerHTML=works.map((n,i)=>!kind||kind===1+i%2?'<button class="box art" data-index="'+i+'"><span class="print p'+i+'"></span><span class="row">'+n+'<small>0'+(i+1)+' ↗</small></span></button>':'').join('');
    for(let i=0;i<3;i++)get('type'+i).setAttribute('aria-pressed',i===kind);
    get('result').textContent='选择作品查看创作说明';
   }
   for(let i=0;i<3;i++)get('type'+i).onclick=()=>filter(i);
   get('works').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    const i=+b.dataset.index;
    get('result').textContent=works[i]+' · '+['用桥拱框住雨后低垂的云层。','在日出前记录海雾的层次。','以剧场的曲线表现回声。','把小屋藏在清晨的树影里。'][i];
    for(const card of get('works').children)card.setAttribute('aria-pressed',card===b);
    get('result').scrollIntoView({block:'nearest'});
   };
   filter(0);return;
  }
  if(scene==='read'){
   const chapters=[['寻找光线','清晨走到窗前，观察桌面的阴影。柔和的侧光会把纸张上的细小纹理一层层显出来。','先关掉室内灯，让画面里只保留一种光源。'],['选择构图','试着沿着窗框取景，保留一点墙面和天空。让主体偏离中心，给视线留出移动的空间。','分别拍一张横幅与竖幅，比较留白。'],['编辑成组','把照片按色温和明暗摊开。保留一张安静的远景，让它和细节照片交替出现。','删掉内容重复的照片，再读一遍整个故事。']];
   box.innerHTML='<p>影像笔记　/　入门指南</p><h1>自然光摄影手记</h1><div class="grid">'+stack('<small id="chapterNo"></small><h2 id="chapterTitle"></h2><div class="print p1"></div><div id="copyText"></div><p id="tip"></p><div class="row"><button id="back">上一章</button><button id="next">下一章</button></div>')+stack('<h2>章节目录</h2>'+chapters.map(([n],i)=>button(n,'chapter'+i,false)).join(''))+'</div>';
   let pos=0;
   function read(i){
    pos=i;get('chapterNo').textContent='第 '+(i+1)+' / 3 章';get('chapterTitle').textContent=chapters[i][0];
    get('copyText').textContent=chapters[i][1];get('tip').textContent='练习 · '+chapters[i][2];
    get('back').disabled=!i;get('next').disabled=i===2;
    for(let j=0;j<3;j++)get('chapter'+j).setAttribute('aria-pressed',i===j);
   }
   for(let i=0;i<3;i++)get('chapter'+i).onclick=()=>read(i);
   get('next').onclick=()=>read(pos+1);get('back').onclick=()=>read(pos-1);read(0);return;
  }
  if(scene==='brand'){
   box.innerHTML='<div class="split">'+stack('<div class="kicker">FIELD NOTES　/　01</div><h1>为团队留一本工作手记</h1><p>把会议、灵感与待办收在同一页。项目负责人可以直接查看本周的三件要事。</p>'+act('体验工作手记','try')+'<p id="result" role="status"></p>')+'<div class="print hero"></div></div><div class="metrics">'+['随手记录','同步进度','按周回顾'].map((n,i)=>stack('<small>0'+(i+1)+'</small><h2>'+n+'</h2>')).join('')+'</div><details><summary>设计团队怎样使用？</summary><p>每周一列出目标，周五把完成的设计稿整理成一份回顾。</p></details>';
   get('try').onclick=()=>{
    if(get('note')){get('note').focus();return}
    const input=document.createElement('input');input.id='note';input.placeholder='写下第一条待办';input.setAttribute('aria-label',input.placeholder);
    get('try').after(input);input.focus();input.oninput=()=>get('result').textContent=input.value?'已记录在本次演示，刷新后清空。':'';
   };
   return;
  }
  if(page==='PG01'){
   box.innerHTML='<div class="row"><div><h1>访问概览</h1><p id="range"></p></div><div class="tabs">'+button('近 7 天','week',true)+button('近 28 天','month',false)+'</div></div><div id="stats" aria-live="polite"></div>';
   redraw=()=>chart(get('month').getAttribute('aria-pressed')==='true');
   function chart(month){
    const values=month?[4132,3527,4654,3988,5172,5700,6322]:[845,1210,937,1640,1332,2024,1760];
    const total=values.reduce((a,b)=>a+b,0),peak=Math.max(...values);
    const visitors=month?19436:6233,source=month?[42,36,22]:[52,29,19];
    get('week').setAttribute('aria-pressed',!month);
    get('month').setAttribute('aria-pressed',month);
    get('range').textContent=month?'06.01 – 06.28 · 每四天汇总':'06.22 – 06.28 · 每日汇总';
    get('stats').innerHTML='<div class="metrics">'+[['访问量',total.toLocaleString('en-US')],['独立访客',visitors.toLocaleString('en-US')],['人均访问',(total/visitors).toFixed(2)]].map(([k,v])=>'<div class="box"><p>'+k+'</p><b class="number">'+v+'</b></div>').join('')+'</div><div class="grid"><section class="box"><h2>访问趋势</h2><div class="bars">'+values.map((n,i)=>'<div class="bar '+(n===peak?'peak':'')+'"><small>'+n+'</small><i style="height:'+Math.round(n/peak*135)+'px"></i><small>'+(month?(i*4+1)+'–'+(i*4+4):22+i+'日')+'</small></div>').join('')+'</div></section><section class="box"><h2>流量来源</h2>'+source.map((n,i)=>'<div class="source"><div class="row"><span>'+['自然搜索','直接访问','外部推荐'][i]+'</span><b>'+n+'%</b></div><div class="track"><b style="width:'+n+'%"></b></div></div>').join('')+'</section></div>';
    const section=get('stats').querySelector('section');
    const mode=document.body.dataset.variant;
    const names=['自然搜索','直接访问','外部推荐'];
    if(mode==='Q01'){
     const points=values.map((v,i)=>[18+i*44,143-118*v/peak]);
     section.innerHTML='<h2>访问趋势</h2><svg role="img" aria-label="各期访问量 '+values.join('，')+'" viewBox="0 0 300 180"><polyline fill="none" stroke="var(--accent)" stroke-width="3" points="'+points.join(' ')+'"/>'+points.map(([x,y],i)=>'<circle r="4" cx="'+x+'" cy="'+y+'" fill="var(--accent)"/><text x="'+x+'" y="'+(y-12)+'" fill="currentColor" font-size="11" text-anchor="middle">'+values[i]+'</text><text x="'+x+'" y="163" fill="currentColor" font-size="11" text-anchor="middle">'+(month?i*4+1+'–'+(i*4+4):i+22+'日')+'</text>').join('')+'</svg>';
    }
    if(mode==='Q03'){
     section.innerHTML='<h2>来源占比</h2><div class="donut" role="img" aria-label="'+names.map((n,i)=>n+source[i]+'%').join('，')+'" style="background:conic-gradient(var(--accent) '+source[0]+'%,var(--muted) 0 '+(100-source[2])+'%,var(--tint) 0)"><strong>'+source[0]+'%<br>自然搜索</strong></div>';
    }
    if(mode==='Q04'){
     section.innerHTML='<h2>访问量排名</h2>'+values.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).map(([v,i])=>'<div class="rank"><small>'+(month?i*4+1+'–'+(i*4+4):22+i+'日')+'</small><span><i style="width:'+v/peak*100+'%"></i></span><b>'+v+'</b></div>').join('');
    }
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
 function config(state,scene='',copy={},variant='',options={},custom={}){
  const choices=variants[scene||state.page];
  const selected=Object.hasOwn(choices,variant)?variant:Object.keys(choices)[0];
  const safeCopy={};
  for(const [k,n] of [['brand',32],['headline',60],['intro',160]])if(typeof copy[k]==='string'&&copy[k].trim())safeCopy[k]=copy[k].trim().slice(0,n);
  const {pages,styles,colors,fonts}={pages:PageKit.groups.page,styles:PageKit.groups.style,colors:PageKit.groups.color,fonts:PageKit.groups.font};
  const {page,style,color,font}=state;
  const tokens=PageKit.tokens(state,custom);
  return {page,style,flow:flow(options),variant:selected,copy:safeCopy,...pages[page],...styles[style],bodySize:15,...PageKit.overrides(custom),tokens,localCss:PageKit.localStyle(PageKit.overrides(custom)),...(Object.hasOwn(scenes,scene)?{scene,brand:scenes[scene][1],tag:scenes[scene][2]}:{}),colors:Object.keys(PageKit.roles).map(k=>tokens[k]),fonts:fonts[font].slice(1)};
 }
 // The comparison card uses the same booking logic with a compact responsive layout.
 const courtBoard=`
 body{padding:clamp(6px,2.4vh,16px);line-height:1.35}
 header{padding-bottom:8px;margin-bottom:10px}
 .kicker{display:none}
 h1{font-size:min(var(--size),5.6vh);margin:0}
 .split{gap:min(2vh,var(--gap));margin-top:1.7vh}
 .box.stack{display:grid;grid-template-columns:auto 1fr;gap:1.4vh 6px;padding:min(2.3vh,var(--gap));align-items:center}
 .stack h2{font-size:15px}
 .stack p{font-size:12px}
 .choices{justify-content:end;gap:5px}
 .choices button{font-size:12px;padding:3px 4px;min-height:clamp(32px,8.3vh,46px);line-height:1.2;letter-spacing:-.3px}
 #courtA,#courtB{min-width:60px}
 .stack:first-child p{grid-column:1/-1}
 .stack h2:nth-of-type(2){display:none}
 #slots{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr}
 .stack:last-child{grid-template-columns:1fr auto}
 .stack:last-child h2{display:none}
 #sum{font-size:18px;white-space:nowrap}
 #book{min-height:clamp(34px,8.6vh,46px);font-size:13px;padding:4px 9px}
 @media(max-height:470px){header{display:none}.box.stack{padding:8px;gap:5px}}
 @media(max-height:355px){h1{display:none}body{padding:5px}.split{margin-top:0;gap:5px}}
 @media(min-width:560px) and (max-height:360px){.split{grid-template-columns:1.35fr 1fr}.stack:last-child{display:flex;justify-content:center}}
 `;
 function html(state,scene='',copy={},variant='',options={},custom={},comparison=false){
  const compact=comparison&&scene==='court'&&!options.steps&&variant==='cards';
  return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+(scenes[scene]?.[0]||PageKit.groups.page[state.page].name)+' · '+Object.values(state).join(' ')+'</title><style>'+css+(compact?courtBoard:'')+'</style></head><body><div class="shell"><header><div class="brand" id="brand"></div><small id="tag"></small></header><main id="body"></main></div><script>('+run.toString()+')('+JSON.stringify(config(state,scene,copy,variant,options,custom)).replaceAll('<','\\u003c')+')<\/script></body></html>';
 }
 if(typeof module==='object'&&module.exports)module.exports={html,config,scenes,sceneKey,variants,flow,layoutFor,route,unroute};
 else window.PageTemplates={html,config,scenes,sceneKey,variants,flow,layoutFor,route,unroute};
})(typeof module==='object'&&module.exports?require('./page-kit.js'):window.PageKit);
