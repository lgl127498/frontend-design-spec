// Shared deterministic matcher. Only catalog IDs cross the preview boundary.
(function(kit){
 const scenarios=[
  {name:'图书借阅',page:'PG04',preset:['VS01','CL02','TY01'],match:/图书借阅|借还书|续借|借书|还书|借阅期限|library (book|loan)|book renewal/i,
   cues:[/借阅|借还/i,/读者证|library card/i],
   layout:'识别图书 → 借阅期限 → 续借或归还 → 操作回执',why:'先确认图书和到期日，再决定是否续借。',
   parts:[['I01','定位图书'],['K01','区分续借和归还'],['X01','反馈处理结果']],
   guard:'归还后停止续借，续借后更新到期日。'},
  {name:'数据分析',page:'PG01',match:/退款率|转化率|排名|排行|趋势|refund rates?|conversion rates?|ranking|数据看板|仪表盘|数据大屏|经营分析|运营分析|数据分析|报表|雷达|dashboard|analytics|reporting/i,
   cues:[/指标|访问量|流量|销售额|营收|metrics?|revenue/i,/趋势|环比|同比|trends?/i,/分析|统计|监测|monitor/i],
   layout:'时间范围 → 核心指标 → 趋势与来源 → 详情入口',why:'先确认统计范围，再比较变化和来源。',
   parts:[['Y04','快速切换常用时间段'],['O03','把指标与变化方向放在一起'],['Q01','查看连续周期的走势']],
   guard:'切换周期后核对单位、统计口径和图表同步，区分零值与数据缺失。'},
  {name:'活动报名',page:'PG02',match:/活动报名|报名页|活动页|音乐节|音乐会|演唱会|购票|event registration|concert|festival/i,
   cues:[/报名|注册参会|register|sign up/i,/场次|场馆|活动|event|session/i,/候补|余位|满员|waitlist/i],
   layout:'活动信息 → 选择场次 → 名额状态 → 提交与回执',why:'先看时间和余位，降低选错场次的风险。',
   parts:[['R02','对照时间与余位后单选场次'],['K05','提交中阻止重复操作'],['X03','名额变化时持续提示']],
   guard:'提交前复核名额，满员时解释可用操作，避免将候补写成报名成功。'},
  {name:'商品选购',page:'PG03',match:/商品详情|产品详情|电商|购物车|购物袋|加购|购买|下单|product (page|detail)|shopping|cart|e-commerce/i,
   cues:[/商品|产品|单品|product/i,/库存|价格|price|\bstock\b/i,/规格|尺码|sku|variant/i],
   layout:'商品图片 → 卖点和价格 → 规格与库存 → 购买操作',why:'先了解商品，再根据规格确认价格与库存。',
   parts:[['R02','展示互斥规格'],['C01','收纳较长的参数说明'],['K04','给购买操作留出完整宽度']],
   guard:'切换规格后同步价格和可用性，缺货时说明原因并保留其他可选项。'},
  {name:'任务协作',page:'PG04',match:/任务看板|项目管理|任务管理|任务板|团队协作|看板管理|kanban|task board|project management/i,
   cues:[/任务|task/i,/排期|进度|负责人|进展|progress|assignee/i,/协作|团队|推进|退回|team/i],
   layout:'项目与搜索 → 状态分组 → 任务卡 → 推进或退回',why:'按状态分组，便于找出待处理事项。',
   parts:[['I01','按任务或成员检索'],['O02','同时展示负责人和进度'],['X02','为可逆的状态变更提供撤销入口']],
   guard:'筛选后保留当前条件，状态变更失败时恢复原位置和计数。'},
  {name:'记录管理',page:'PG01',preset:['VS04','CL02','TY03'],match:/记录管理|订单管理|管理后台|后台管理|订单列表|用户列表|客户管理|审批列表|工单|数据表格|admin panel|order management|records list/i,
   cues:[/后台|明细|管理系统|admin/i,/列表|表格|table/i,/批量|筛选|filter|batch/i],
   layout:'查询条件 → 匹配数量 → 明细列表 → 单条操作',why:'保留查询条件，便于处理多条记录。',
   parts:[['F02','分开编辑和应用查询条件'],['D01','逐行核对字段'],['M05','查看详情后保留列表位置']],
   guard:'区分无数据与无匹配，批量操作前说明选中范围，失败项可定位。'},
  {name:'预约服务',page:'PG02',preset:['VS01','CL02','TY01'],match:/预约|预订|预定|挂号|订座|订位|订餐位|餐厅订桌|餐馆订桌|(?:book|reserve) (?:a |the )?(?:table|restaurant|seat)|(?:restaurant|dinner|lunch).{0,24}(?:reserve|booking)|约[^，。]{0,10}(?:课|场地|球场)|\bbook (?:a |an |the )?(?:(?:tennis|basketball|badminton) )?(?:court|session|class|appointment)\b|booking|reservation|appointment/i,
   cues:[/时段|时间段|time slot/i,/改期|取消预约|reschedule/i],
   layout:'选择服务 → 日期与可用时段 → 信息确认 → 预约结果',why:'先确认可用时段，再填写必要信息。',
   parts:[['Y01','选择可预约的日期'],['R02','对比可用时段'],['K05','等待确认时防止重复提交']],
   guard:'时段被占用时保留已填内容，并允许改选其他时间。'},
  {name:'作品展示',page:'PG03',preset:['VS03','CL06','TY02'],match:/作品集|作品展示|摄影展|画廊|portfolio|photo gallery/i,
   cues:[/摄影|插画|photograph/i,/作品|展览|artwork/i],
   layout:'个人简介 → 作品分类 → 项目封面 → 案例与联系入口',why:'用大图展示代表作，文字补充背景。',
   parts:[['H01','区分作品和个人介绍'],['O01','突出项目封面'],['V01','切换作品分类']],
   guard:'给图片提供替代文本和加载失败状态，返回列表时保留浏览位置。'},
  {name:'品牌落地页',page:'PG03',preset:['VS01','CL01','TY01'],match:/落地页|品牌官网|企业官网|产品官网|公司官网|营销首页|landing page|marketing site/i,
   cues:[/官网|网站首页|homepage/i,/留资|转化|试用|注册|free trial/i],
   layout:'价值主张 → 产品亮点 → 使用案例 → 行动入口',why:'首屏说清用途，帮助访客决定是否继续了解。',
   parts:[['H01','直达产品与案例分区'],['K01','区分主要行动与了解详情'],['C01','按需展开常见问题']],
   guard:'核对核心入口在手机上可见，明确提交或跳转结果，避免虚构客户背书。'},
  {name:'内容阅读',page:'PG03',preset:['VS03','CL03','TY02'],match:/内容阅读|博客|文章|阅读页|长文|知识库|技术文档|blog|article|documentation/i,
   cues:[/目录|章节|chapter/i,/阅读|阅读器|reader/i],
   layout:'标题与摘要 → 章节目录 → 正文 → 延伸阅读',why:'让读者先建立结构，再定位具体章节。',
   parts:[['B03','显示当前文档位置'],['C04','按目录跳转'],['P02','顺序阅读相邻章节']],
   guard:'检查长标题、窄屏换行、锚点定位和键盘导航。'}
 ];
 const signals={
  style:[['VS05',/工程网格|点阵|blueprint/i],['VS06',/柔光|光晕|soft glow/i],['VS07',/票券|票根|ticket stub/i],['VS08',/色带|色块分区|color block/i],['VS04',/紧凑|高密度|密集|高频|compact|dense/i],['VS02',/海报|醒目|强烈|大胆|poster|bold/i],['VS03',/编辑排版|极简|留白|杂志|editorial|minimal/i],['VS01',/卡片|轻盈|柔和|cards?|soft/i]],
  color:[['CL04',/深色|暗色|暗黑|夜间|黑底|dark/i],['CL06',/黑白|单色|monochrome/i],['CL05',/玫瑰|粉色|红色|pink|\bred\b/i],['CL03',/陶土|棕色|暖色|温暖|warm|brown/i],['CL02',/蓝色|蓝调|冷色|蓝白|blue/i],['CL01',/紫色|鸢尾|purple/i]],
  font:[['TY01',/无衬线|sans[- ]?serif/i],['TY03',/等宽|对齐数字|数字对齐|monospace/i],['TY02',/衬线|宋体|serif/i]]
 };
 const reasons={
  CL01:'紫色强调选中项，方便扫读分区。',CL02:'蓝色区分可操作项与普通文字。',CL03:'暖色背景衬托图片与正文。',CL04:'深底配亮色，强调主操作。',CL05:'玫瑰色突出主要入口。',CL06:'中性色减少对作品原色的干扰。',
  TY01:'无衬线适合短标签和连续操作。',TY02:'衬线标题与正文拉开层次。',TY03:'等宽数字便于比较数值和编号。'
 };
 const labels={style:'风格',color:'配色',font:'字体'};
 const keyFor=id=>Object.keys(kit.groups).find(k=>Object.hasOwn(kit.groups[k],id));
 function rank(s,q){
  let score=(s.match.test(q)?4:0)+s.cues.filter(rx=>rx.test(q)).length;
  if(s.name==='预约服务'&&/flight|airline|机票|航班/i.test(q)&&!/restaurant|餐厅/i.test(q))return 0;
  if(s.name==='数据分析'&&/退款率|转化率|趋势|排行|排名|refund rate/i.test(q))score+=4;
  if(s.name==='品牌落地页'&&/官网|落地页|marketing site/i.test(q))score+=3;
  return score;
 }
 function parseIntent(q,s,device,exclusions){
  const user=q.match(/运营团队|运营同事|客服|读者|研发成员|项目经理|设计师|商家|会员|摄影师|顾客|管理员|学生|教师|消费者|店长|管理员|manager|customer|reader|member/i)?.[0];
  const court=q.match(/(tennis|basketball|badminton) court/i)?.[1]?.toLowerCase();
  const subject=({tennis:'网球场',basketball:'篮球场',badminton:'羽毛球场'})[court]||q.match(/羽毛球场|网球场|篮球场|球场|运动场地|门店|分店|渠道|跑鞋|运动鞋|球鞋|鞋码|图书|咖啡机|订单|工单|团队任务|任务|文章|作品集|产品|瑜伽课|课程|store|branch|shoe|book|court|order/i)?.[0];
  const metric=q.match(/退款率|转化率|销售额|访客|访问量|营收|refund rates?|conversion rates?/i)?.[0];
  const period=q.match(/(?:近|过去|最近)?\s*\d+\s*(?:天|日|周|个月|days?)|本月|本周|上周|按周/i)?.[0]?.trim();
  const hits=rules=>rules.filter(([,rx])=>rx.test(q)).map(([name])=>name);
  const actions=hits([['选场地',/场地|球场|court/i],['预约',/预约|预订|约.{0,10}课|booking|book a/i],['查看排名',/排名|排行|ranking/i],['筛选',/筛选|filter/i],['选尺码',/尺码|鞋码|size/i],['选颜色',/颜色|配色|color/i],['订阅到货',/到货|补货|缺码|notify/i],['扫码',/扫码|扫条码|scan/i],['借阅',/借阅|借还|checkout/i],['续借',/续借|续期|renew/i],['归还',/归还|还书|return book/i],['批量操作',/批量|batch/i],['报名',/报名|注册参会|register/i],['候补',/候补|waitlist/i],['搜索',/搜索|search/i]]);
  const constraints=hits([['分步确认',/分步|多页|核对页|确认页|multi.step/i],['升序排列',/从低到高|升序|ascending/i],['连续两段',/连续(?:的)?(?:两|2)个?时段|(?:两|2)个?连续时段|two consecutive/i],['显示总价',/总价|合计|total price/i],['缺货提醒',/缺码|缺货|到货|restock/i],['显示到期日',/期限|到期|应还日期|due date/i],['显示门店名',/门店名称|店名|store name/i]]);
  let profile='';
  if(s.name==='预约服务'&&/球场|场地|court/i.test(q))profile='court';
  if(s.name==='数据分析'&&/退款率|转化率|refund rates?|conversion rates?/i.test(q))profile='rates';
  if(s.name==='商品选购'&&/鞋|shoe|sneaker/i.test(q))profile='shoes';
  if(s.name==='图书借阅')profile='books';
  return {user:user||null,subject:subject||s.name,device,actions,metric:metric||null,period:period||null,constraints,exclusions,profile};
 }
 function summary(intent){
  return [intent.user,intent.subject,intent.device==='mobile'?'手机':'自适应',intent.metric,intent.period,...intent.actions,...intent.constraints,...intent.exclusions.map(v=>'排除'+v)].filter(Boolean).join(' · ');
 }
 function recommend(brief,items,options={}){
  const text=brief.trim();
  if(!text||text.length>600)throw Error('请用 1 到 600 个字符描述谁在什么设备上完成什么操作。');
  const pins={},excluded=new Set(),omitted=new Set(),required=new Set();
  const pieces=text.replace(/(不要|避免|不用|不想要|不需要)(深色|暗色|黑白|蓝色|红色|紫色|卡片|弹窗|表格|衬线)(?:风格|主题|模式)?(?:的|用|做|想要)/g,'$1$2，').split(/[,，。；;！!？?\n]|(?:但|改用|换成|而是|只要)/i);
  const positive=[],exclusions=[];
  for(const part of pieces){
   const chunks=part.split(/(不要|不需要|避免|不用|不想要|去掉|不使用|不含|禁止|排除|\b(?:avoid|without|no|not)\b)/i);
   chunks.forEach((section,i)=>{
    if(i%2)return;
    const negative=i>0;
    if(!negative)positive.push(section);
    for(const id of section.toUpperCase().match(/\b(?:PG|CL|TY|VS)\d+\b|\b[A-Z]+-[A-Z]+-\d+\b|\b[A-Z]\d{2}\b/g)||[]){
     const key=keyFor(id);
     if(key){
      if(negative)excluded.add(id);
      else if(pins[key]&&pins[key]!==id)throw Error('请在 '+pins[key]+' 和 '+id+' 中选择一项。');
      else pins[key]=id;
     }else{
      const item=items.find(v=>v.code===id||v.id===id);
      if(!item)throw Error('未找到编号 '+id+'，请核对后重试。');
      (negative?omitted:required).add(item.code);
     }
    }
    if(negative){
     if(section.trim())exclusions.push(section.trim());
     for(const list of Object.values(signals))for(const [id,rx] of list){
      if(id==='TY02'&&/无衬线|sans[- ]?serif/i.test(section))continue;
      if(rx.test(section))excluded.add(id);
     }
     for(const [key,group] of Object.entries(kit.groups))for(const [id,v] of Object.entries(group)){
      if(key!=='page'&&section.includes(v.name||v[0]))excluded.add(id);
     }
     for(const item of items)if([item.family,item.name,...item.aliases].some(n=>n.length>=2&&section.toLowerCase().includes(n.toLowerCase())))omitted.add(item.code);
    }
   });
  }
  const q=positive.join(' ');
  const mobile=/移动端|手机|小屏|小红书|小程序|mobile|phone/i.test(q);
  const device=options.device||(mobile?'mobile':'desktop');
  const ranked=scenarios.map(s=>({s,n:rank(s,q)})).sort((a,b)=>b.n-a.n);
  const matching=ranked.find(({s,n})=>s.page===pins.page&&n===ranked[0].n);
  if(!pins.page&&!ranked[0].n)throw Error('还无法判断主要操作。请补充具体任务，例如查趋势、选场次、预约时段或处理订单。');
  if(!matching&&(ranked[0].n===ranked[1].n||(!pins.page&&ranked[1].n>=4&&ranked[0].n-ranked[1].n<=1)))throw Error('请指出首要任务，或用模板编号区分「'+ranked[0].s.name+'」和「'+ranked[1].s.name+'」。');
  const s=(matching||ranked[0]).s;
  const intent=parseIntent(q,s,device,exclusions);
  const config=kit.resolve([pins.page||s.page,...(s.preset||[])]);
  if(excluded.has(config.page))throw Error('匹配到的模板已被排除，请选择其他模板编号。');
  if(/浅色|亮色|light (mode|theme)/i.test(q))excluded.add('CL04');
  const notes={page:(pins.page?'按指定模板预览。':'')+s.why};
  for(const [key,list] of Object.entries(signals)){
   const named=Object.keys(kit.groups[key]).find(id=>q.includes(kit.groups[key][id].name||kit.groups[key][id][0]));
   const hint=named||list.find(([,rx])=>rx.test(q))?.[0];
   const chosen=[pins[key],hint,config[key],...Object.keys(kit.groups[key])].find(id=>id&&!excluded.has(id));
   if(!chosen||excluded.has(pins[key]))throw Error(labels[key]+'选择有冲突，请确认需要保留的编号。');
   config[key]=chosen;
   notes[key]=(pins[key]?'按指定编号。':hint===chosen?'按需求偏好。':'')+(reasons[chosen]||kit.groups.style[chosen].note);
  }
  let parts=s.parts.slice(),layout=s.layout;
  if(s.name==='预约服务'&&/先(?:选择?|看|定)(?:日期|时间|时段)|(?:date|time).{0,12}first/i.test(q)){
   layout='日期与可用时段 → 确认服务 → 信息确认 → 预约结果';
  }
  if(s.name==='数据分析'){
   if(/筛选|filter/i.test(q))parts.unshift(['F02','按多个条件缩小统计范围']);
   if(/明细|表格|details/i.test(q))parts.push(device==='mobile'?['M05','点击指标查看明细']:['D01','逐行核对指标明细']);
  }
  if(s.name==='记录管理'){
   if(/批量|batch/i.test(q))layout=layout.replace('单条操作','选中与批量处理');
   if(device==='mobile')parts[1]=['V03','按状态分组显示数量，明细用单列列表'];
   else if(/批量|batch/i.test(q))parts[1]=['D03','显示选中数量与批量操作范围'];
  }
  if(s.name==='数据分析'&&/排名|排行|ranking/i.test(q)){
   parts[parts.findIndex(([id])=>id==='Q01')]=['Q04','横向比较各项排名'];
   layout=layout.replace('趋势与来源','指标排名');
  }
  if(s.name==='数据分析'&&/占比|构成|比例|proportion/i.test(q)){
   parts[parts.findIndex(([id])=>id.startsWith('Q'))]=['Q03','展示各部分占总量的比例'];
   layout=layout.replace(/趋势与来源|指标排名/,'占比构成');
  }
  if(intent.profile==='court'){
   layout='选择场地 → 选择时段 → '+(intent.exclusions.some(x=>/价格|总价|费用|pric(?:e|ing)|cost|fees?/i.test(x))?'':'核对总价 → ')+'确认预约';
   parts=[['R02','单选场地'],['R03','组合时段'],['K05','确认预约']];
  }
  if(intent.profile==='rates')layout='统计周期 → '+(intent.subject==='渠道'?'渠道':'门店')+' → '+intent.metric+'排名';
  if(intent.profile==='shoes')layout='颜色与尺码 → 库存 → 加购或到货提醒';
  if(intent.profile==='shoes'){
   parts=[['R02','选择鞋码与颜色'],['K04','按库存切换操作']];
   if(intent.exclusions.some(x=>/订阅|通知|提醒/.test(x)))layout='颜色与尺码 → 库存 → 有货时加购';
  }
  if(intent.profile==='rates')parts=[['Y04','切换统计周期'],['Q04','按指标比较排名']];
  const entries=[];
  function add(code,reason){
   if(omitted.has(code)){
    if(required.has(code))throw Error(code+' 同时被指定和排除，请确认。');
    return;
   }
   const item=items.find(v=>v.code===code);
   if(!item)throw Error('组件库缺少 '+code);
   if(entries.some(v=>v.code===code))return;
   if(!required.has(code)&&entries.some(v=>v.family===item.family))return;
   const {name,family,source,tradeoff}=item;
   entries.push({code,name,family,source,tradeoff,reason});
  }
  for(const code of required)add(code,'按指定编号选用');
  for(const pair of parts)add(...pair);
  if(/侧边栏|侧栏|sidebar/i.test(q)){
   if(device==='mobile')add('S04','按需拉出菜单，保留窄屏内容空间');
   else add('S02','收起菜单，为主区保留宽度');
  }
  if(/搜索|search/i.test(q))add('I01','在当前结果中即时查找');
  const periodNote=intent.period&&(!/(天|日|days?)$/i.test(intent.period)||Number(intent.period.match(/\d+/)?.[0])>365)?'样例先展示近 30 天，需另行核对指定周期。':'';
  const dining=s.name==='预约服务'&&/餐厅|餐馆|订位|订座|restaurant|dinner|table|lunch/i.test(q);
  if(dining){
   layout='日期与人数 → 可订时段 → 联系信息 → 订位回执';
   intent.constraints.push('用餐人数');
  }
  const guards={court:'校验时段可用性，切换场地后重新选择。',shoes:'分别核对颜色与尺码组合的库存和操作。',rates:periodNote+'核对时间范围、排序方向和指标口径。'};
  return {brief:text,intent,locked:Object.keys(signals).filter(k=>pins[k]||signals[k].some(([,rx])=>rx.test(q))||Object.values(kit.groups[k]).some(v=>q.includes(v.name||v[0]))),excluded:[...excluded],scenario:s.name,reference:!!s.preset||config.page!==s.page,layout,guard:dining?'现有预约样例仅演示日期与时段。请另行核对人数、桌位容量和到店保留时间。':guards[intent.profile]||s.guard,config,device,notes,components:entries};
 }
 function explain(plan,state=plan.config){
  return Object.entries(state).map(([key,id])=>{
   const item=kit.groups[key][id];
   return {id,name:item.name||item[0],reason:id===plan.config[key]?plan.notes[key]:'手动调整。'+(reasons[id]||item.note)};
  });
 }
 function prompt(plan,state=plan.config,mode='full',device=plan.device){
  const visual=kit.describe(state,mode).split('\n').slice(1,4);
  const components=plan.components.map(v=>v.code+' '+v.name+'（'+v.reason+'）').join('、');
  return ['$frontend-design-spec '+mode+' '+plan.brief,
   mode==='edit'?'仅修改明确指定的范围，保留现有内容、数据、权限、路由、业务规则和交互状态。':'围绕上述真实需求设计，建议结构为 '+plan.layout+'。',
   '参考 '+state.page+' 的视觉层次，不复用演示业务与数据。'+(device==='mobile'?'手机优先，窄屏单列。':'自适应布局，兼顾窄屏。'),
   components?'候选组件为 '+components+'。':'',...visual,
   '以上为候选参数，已有品牌与明确的修改边界优先。'+plan.guard+' 核对键盘、触控、空状态和异常恢复。同步预览、修改指引和设计规格。'].filter(Boolean).join('\n');
 }
 const api={recommend,explain,prompt,summary};
 if(typeof module==='object'&&module.exports)module.exports=api;
 else window.PageAdvice=api;
})(typeof module==='object'&&module.exports?require('./page-kit.js'):window.PageKit);
