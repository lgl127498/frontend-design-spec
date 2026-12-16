// Shared by the offline studio and the Skill's Node query tool.
(function(root){
 const pages={
  PG01:{name:'数据看板',brand:'流量研究室',tag:'Analytics',preset:['VS01','CL01','TY01'],scope:'按周期查看访问趋势和来源，切换周期时同步图表、总数与明细。',cost:'适合比较时间变化，逐条追踪需另加明细页。'},
  PG02:{name:'活动报名',brand:'夜航电台',tag:'Live session',preset:['VS02','CL04','TY02'],scope:'选择音乐会场次，余位充足时报名，满员时加入候补，可撤回。',cost:'海报有助于辨识活动，小屏先压缩图像再展示场次。'},
  PG03:{name:'商品详情',brand:'折光器物',tag:'Objects',preset:['VS03','CL03','TY02'],scope:'选择桌灯颜色，联动实物示意、库存和价格，可加入或移出购物袋。',cost:'单品视觉突出，大批量比价时应改用商品列表。'},
  PG04:{name:'任务看板',brand:'Tomorrow Wksp',tag:'Workspace',preset:['VS04','CL02','TY03'],scope:'按进度组织任务，支持搜索、推进和退回，计数跟随筛选结果。',cost:'适合团队排期，窄屏按状态纵向排列。'}
 };
 const styles={
  VS01:{name:'轻盈卡片',radius:18,gap:20,title:30,note:'柔和阴影与分区卡片，适合分层浏览。'},
  VS02:{name:'海报主义',radius:4,gap:22,title:42,note:'粗边框、大标题、硬投影，突出核心动作。'},
  VS03:{name:'编辑排版',radius:0,gap:26,title:36,note:'以留白和细线划分内容，适合品牌与长阅读。'},
  VS05:{name:'工程网格',radius:2,gap:16,title:32,note:'点阵底纹、定位线和窄标记条适合数据工具。密集数据需注意底纹干扰。'},
  VS06:{name:'柔光浮层',radius:24,gap:24,title:34,note:'渐变光晕与悬浮面板强化主次。密集操作时留白较多。'},
  VS07:{name:'票券印刷',radius:10,gap:18,title:36,note:'虚线分隔与票根细节突出确认信息，适合报名和预订。'},
  VS08:{name:'色带分区',radius:14,gap:20,title:32,note:'反白页眉和面板色带划分区域。适合分步骤的工作台。'},
  VS04:{name:'紧凑工具',radius:8,gap:12,title:25,note:'缩紧容器与标题，保留触控面积，适合高频操作。'}
 };
 // canvas, surface, primary ink, secondary ink, accent, on-accent
 const colors={
  CL01:['鸢尾紫','#f3f4fb','#ffffff','#202038','#595d73','#5545d7','#ffffff'],
  CL02:['海港蓝','#eff5fa','#ffffff','#172d44','#4c647c','#155bba','#ffffff'],
  CL03:['陶土棕','#f5efe6','#fffcf6','#33231c','#705648','#983e25','#ffffff'],
  CL04:['午夜柠黄','#191922','#252535','#faf8ff','#c7c6d9','#deff68','#202124'],
  CL05:['玫瑰红','#fff1f3','#ffffff','#3c1b2b','#725163','#ae2452','#ffffff'],
  CL06:['黑白墨色','#f2f2f0','#ffffff','#161616','#585858','#202020','#ffffff']
 };
 const sans='system-ui,"PingFang SC","Microsoft YaHei",sans-serif';
 const fonts={
  TY01:['现代无衬线',sans,sans,'1.55'],
  TY02:['衬线标题','Georgia,"Songti SC","SimSun",serif',sans,'1.7'],
  TY03:['等宽数字','ui-monospace,"SFMono-Regular",Consolas,"PingFang SC",monospace',sans,'1.45']
 };
 const groups={page:pages,style:styles,color:colors,font:fonts};
 function resolve(ids=[]){
  const result={};
  for(const id of ids){
   const key=Object.keys(groups).find(k=>Object.hasOwn(groups[k],id));
   if(!key||result[key])throw Error('编号无效或同类重复，请核对 '+id);
   result[key]=id;
  }
  const page=result.page||'PG01';
  const [style,color,font]=pages[page].preset;
  return {page,style,color,font,...result};
 }
 function describe(config,mode='full'){
  if(!['full','edit'].includes(mode))throw Error('使用 full 或 edit');
  const {page,style,color,font}=config,p=pages[page],s=styles[style],c=colors[color],f=fonts[font];
  return '$frontend-design-spec '+mode+' '+(mode==='edit'?'调整当前页面的视觉。仅借鉴 '+page+' '+p.name+' 的视觉层次，保留已有内容、业务规则、数据、权限、路由和交互状态。':'设计 '+page+' '+p.name+'。'+p.scope)+'\n'+
   style+' '+s.name+'，'+s.note+'面板圆角 '+s.radius+'px，布局间距 '+s.gap+'px，宽屏标题 '+s.title+'px。\n'+
   color+' '+c[0]+'，页面、表面、正文、辅助文字、强调、强调上文字依次使用 '+c.slice(1).join(' / ')+'。\n'+
   font+' '+f[0]+'，标题与数字 '+f[1]+'，正文 '+f[2]+'，行高 '+f[3]+'。\n'+
   '沿用项目品牌与现有设计变量，记录冲突和局部覆盖。'+
   (mode==='edit'?'保留现有布局断点。':page==='PG04'?'看板在 740px 及以下改为单列。':page==='PG01'?'图表在 740px、指标区在 620px 及以下改为单列。':'双栏在 620px 及以下改为单列。')+
   '操作高度至少 44px。核对键盘、窄屏和关键状态，交付并同步预览、修改指引和设计规格。';
 }
 const limits={radius:[0,32],gap:[8,36],title:[20,54],bodySize:[14,20]};
 const localOptions={
  masthead:['页眉分隔',{none:['隐藏分隔线','border-bottom:none'],bold:['强调色粗线','border-bottom:3px solid var(--accent)']},'.shell > header'],
  heading:['主标题',{center:['居中','text-align:center'],mark:['左侧标记','border-inline-start:5px solid currentColor;padding-inline-start:12px']},'.shell h1'],
  control:['操作按钮',{pill:['胶囊形','border-radius:999px'],square:['直角形','border-radius:0']},'.shell button:not(.box)']
 };
 function localStyle(raw){
  return Object.entries(localOptions).filter(([k])=>raw[k]!==undefined).map(([k,[,choices,selector]])=>selector+' { '+choices[raw[k]][1]+'; }').join('\n');
 }
 function localText(raw){
  return Object.entries(localOptions).filter(([k])=>raw[k]!==undefined).map(([k,[title,choices]])=>title+'采用'+choices[raw[k]][0]).join('，')||'各区域跟随全局风格';
 }
 // Keep the live page, business rules and all explicit constraints fixed.
 function alternatives(state,locked=[],excluded=[]){
  const visual=['style','font','color'];
  const result=[{...state}];
  const preferred={
   VS01:['VS04','VS02','VS03'],VS02:['VS01','VS04','VS03'],
   VS03:['VS02','VS01','VS04'],VS04:['VS01','VS03','VS02']
  };
  function add(change){
   const next={...state,...change};
   if(visual.some(k=>next[k]!==state[k]&&(locked.includes(k)||excluded.includes(next[k]))))return;
   if(!result.some(existing=>visual.every(k=>existing[k]===next[k])))result.push(next);
  }
  for(const style of new Set([...(preferred[state.style]||['VS01','VS04']),...Object.keys(styles)]))add({style});
  for(const k of ['font','color'])for(const value of Object.keys(groups[k]))add({[k]:value});
  return result.slice(0,3);
 }
 const roles={bg:'背景',surface:'面板',ink:'正文',muted:'辅助文字',accent:'强调色',on:'强调底文字'};
 function projectTokens(source){
  if(typeof source!=='string'||source.length>16000)throw Error('请粘贴一组不超过 16000 字的变量。');
  const parsed={},skipped=new Set();
  const aliases={background:'bg',text:'ink',primary:'accent','on-primary':'on',r:'radius',size:'title','body-size':'bodySize',spacing:'gap'};
  const declarations=source.replace(/\/\*[\s\S]*?\*\//g,'').matchAll(/(?:^|[;{])\s*--([\w-]+)\s*:\s*([^;{}]+)(?=[;}]|$)/g);
  for(const [,name,v] of declarations){
   const key=Object.hasOwn(aliases,name)?aliases[name]:name;
   const value=v.trim();
   if(Object.hasOwn(roles,key)&&/^#[a-f0-9]{6}$/i.test(value)){
    if(Object.hasOwn(parsed,key))throw Error('重复变量 '+name+'，请只保留一套主题。');
    parsed[key]=value.toLowerCase();
   }else if(Object.hasOwn(limits,key)&&/^\d+px$/.test(value)){
    if(Object.hasOwn(parsed,key))throw Error('重复变量 '+name+'，请只保留一套主题。');
    parsed[key]=parseInt(value,10);
   }else skipped.add(name);
  }
  if(!Object.keys(parsed).length)throw Error('没有可用的变量，请检查名称、六位色值和 px 单位。');
  return {values:overrides(parsed),skipped:[...skipped]};
 }
 function contrast(a,b){
  function light(hex){
   const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
   return r*.2126+g*.7152+b*.0722;
  }
  const x=light(a),y=light(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
 }
 function warnings(t){
  return [['ink','bg'],['ink','surface'],['muted','bg'],['muted','surface'],['accent','surface'],['accent','bg'],['on','accent']].flatMap(([fg,bg])=>{
   const ratio=contrast(t[fg],t[bg]);
   return ratio<4.5?[roles[fg]+'与'+roles[bg]+' '+ratio.toFixed(2)+'∶1']:[];
  });
 }
 function overrides(raw={}){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('参数无效');
  const out={};
  for(const k of Object.keys(roles)){
   if(raw[k]===undefined)continue;
   if(typeof raw[k]!=='string'||!/^#[0-9a-f]{6}$/i.test(raw[k]))throw Error('颜色无效 '+k);
   out[k]=raw[k];
  }
  for(const [k,[min,max]] of Object.entries(limits)){
   if(raw[k]===undefined)continue;
   if(!Number.isInteger(raw[k])||raw[k]<min||raw[k]>max)throw Error('设计参数超出范围 '+k);
   out[k]=raw[k];
  }
  for(const [k,[,choices]] of Object.entries(localOptions)){
   if(raw[k]===undefined)continue;
   if(typeof raw[k]!=='string'||!Object.hasOwn(choices,raw[k]))throw Error('局部样式无效 '+k);
   out[k]=raw[k];
  }
  return out;
 }
 function tokens(state,raw={}){
  const {style,color,font}=state;
  const {radius,gap,title,bodySize}={bodySize:15,...styles[style],...overrides(raw)};
  const [,heading,body,lh]=fonts[font];
  const values=Object.fromEntries(Object.keys(roles).map((key,i)=>[key,raw[key]??colors[color][i+1]]));
  return {...values,title:heading,body,lh,r:radius+'px',size:title+'px',gap:gap+'px','body-size':bodySize+'px',
   focus:values.accent,selected:values.accent,disabled:values.muted,'target-size':'44px',
   line:'color-mix(in srgb,var(--ink) 17%,var(--surface))',tint:'color-mix(in srgb,var(--accent) 11%,var(--surface))'};
 }
 function css(state,raw={}){
  return ':root {\n'+Object.entries(tokens(state,raw)).map(([key,v])=>'  --'+key+': '+v+';').join('\n')+'\n}\n'+localStyle(overrides(raw));
 }
 const api={alternatives,roles,projectTokens,warnings,contrast,groups,resolve,describe,localOptions,localStyle,localText,limits,overrides,tokens,css};
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.PageKit=api;
})(globalThis);
