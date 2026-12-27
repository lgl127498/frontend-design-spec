// Fixed briefs use the studio renderer. Only the displayed choice changes between views.
(()=>{
 const cases={
  court:{
   name:'球场预约',title:'手机上选两小时，怎样少滚动？',
   brief:'周末订羽毛球场，先选场地，再选两个连续时段。用户需要同时看清时段和总价。',
   test:'试一试　选 A 场的 12 点与 13 点，核对总价 140 元。改选不连续的时段，检查能否提交。',
   ids:['PG02','VS01','CL02','TY01'],views:['cards','cards'],style:'VS04',
   notes:['轻盈卡片留白多，适合逐区阅读。','紧凑工具缩小标题和间距，给预约明细留出空间。'],
   edit:'将手机预约页从 VS01 轻盈卡片切换为 VS04 紧凑工具，面板圆角 8px、间距 12px、基础标题 25px，操作高度至少 44px。保留场地、已选时段、价格和连续性校验。'
  },
  rates:{
   name:'门店排名',title:'看出差距，还是逐行核对数字？',
   brief:'运营每周核对各店近 30 天退款率，要能切换周期、反转排序，并核对计算口径。',
   test:'试一试　切换到近 7 天，再反转排序。核对两版首行和计算公式是否一致。',
   ids:['PG01','VS04','CL02','TY03'],views:['Q04','list'],
   notes:['横条长度突出门店之间的差距。','数字排名表收紧行距，百分比右对齐，便于逐行核对。'],
   edit:'将门店退款率横向排名图改成数字排名表。每行保留名次、门店与右对齐的一位小数百分比，移除横条。保留当前 7 天或 30 天选择、排序和退款订单数除以已支付订单数的口径。'
  },
  shoes:{
   name:'缺码订阅',title:'鞋码缺货时，怎样让用户看清选项？',
   brief:'跑鞋详情页需要选颜色和鞋码。缺码时允许订阅通知，有货时能加入购物袋。',
   test:'试一试　选海盐蓝 40 码并订阅，切换到赤陶橙，再切回来核对订阅状态。',
   ids:['PG03','VS01','CL03','TY01'],views:['cards','radio'],
   notes:['选项按钮节省高度，适合快速比较几个规格。','单选列表给缺码说明留出一整行，需要更多滚动。'],
   edit:'只把跑鞋详情页的颜色和鞋码选项改成单选列表，每个选项独占一行，缺货时在对应鞋码旁标注缺码。保留颜色、鞋码、库存联动和按规格保存的订阅、购物袋状态。'
  }
 };
 const $=id=>document.getElementById(id);
 const nav=document.querySelector('nav'),tabs=document.querySelectorAll('.switcher button');
 function choose(i){
  tabs.forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
  [...$('pair').children].forEach((el,j)=>el.classList.toggle('active',i===j));
 }
 tabs.forEach((tab,i)=>tab.onclick=()=>choose(i));
 for(const [key,item] of Object.entries(cases)){
  const button=document.createElement('button');
  button.textContent=item.name;button.dataset.key=key;
  button.onclick=()=>{if(location.hash!=='#'+key)location.hash=key};
  nav.append(button);
 }
 let command='';
 function updateInstruction(){
  $('instruction').value=PromptFormat.format(command);
  $('status').textContent='';
 }
 PromptFormat.onChange(updateInstruction);
 function render(){
  const key=location.hash.slice(1),scene=Object.hasOwn(cases,key)?key:'court';
  const item=cases[scene];
  document.body.dataset.scene=scene;
  for(const button of nav.children)button.setAttribute('aria-pressed',button.dataset.key===scene);
  $('title').textContent=item.title;$('briefText').textContent=item.brief;$('test').textContent=item.test;
  $('pair').replaceChildren();$('status').textContent='';
  item.views.forEach((view,i)=>{
   const state=PageKit.resolve(item.ids);
   if(i&&item.style)state.style=item.style;
   const article=document.createElement('article'),label=document.createElement('h2');
   label.textContent=(i?'修改后 · ':'修改前 · ')+(item.style?PageKit.groups.style[state.style].name:PageTemplates.variants[scene][view]);
   const note=document.createElement('p');note.textContent=item.notes[i];
   const frame=document.createElement('iframe');
   frame.title=item.name+' · '+label.textContent;frame.setAttribute('sandbox','allow-scripts');
   frame.srcdoc=PageTemplates.html(state,scene,{},view);
   const link=document.createElement('a');
   link.href='pages.html?scene='+scene+'&ids='+Object.values(state).join(',')+'&view='+view+(scene==='rates'?'':'&device=mobile');
   link.textContent='用这版继续编辑 →';if(i)link.className='primary';
   article.append(label,note,frame,link);$('pair').append(article);
  });
  choose(0);
  command='$frontend-design-spec edit '+item.edit+' 复用项目已有样式变量，其他文案、数据和交互不变。\n验收要求　'+item.test.replace('试一试　','')+' 检查 390px 和 1280px，说明实际验证结果及未验证项。';
  updateInstruction();
 }
 const promptBox=document.querySelector('.promptBox');
 $('openCase').onclick=()=>promptBox.showModal();
 $('closeCase').onclick=()=>promptBox.close();
 $('copyCase').onclick=async()=>{
  const field=$('instruction');
  try{await navigator.clipboard.writeText(field.value);$('status').textContent='已复制修改指令';document.getElementById("starLink")&&$('status').append(document.getElementById("starLink").content.cloneNode(true));window.studioStats?.event('copy')}
  catch{field.focus();field.select();$('status').textContent='请手动复制已选内容。'}
 };
 window.addEventListener('hashchange',render);render();
})();
