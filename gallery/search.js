// Shared by the offline gallery and Node. Read only small metadata, never HTML or images.
(function(root){
 const clean=s=>s.trim().replace(/^\$frontend-design-spec\s+/i,'').replace(/^styles\s+/i,'').replace(/\s*提供交互预览$/,'').replace(/\s*手机效果$/,'');
 const normalize=s=>s.toLowerCase().replace(/[\s_-]/g,'');
 const sections={
  '导航与流程':['sidebar','topbar','bottom','tabs','breadcrumb','pager','steps'],
  '操作与输入':['button','input','choice','switch','calendar','upload','filter'],
  '提示与状态':['modal','tooltip','notice','empty','loading'],
  '信息展示':['card','table','chart','timeline','accordion']
 };
 const compact=code=>code.replace(/^([A-Z])0/,'$1');
 function resolveIds(items,text){
  const ids=clean(text).toUpperCase().match(/\b[A-Z]+-[A-Z]+-\d+\b|\b[A-Z]\d+\b/g)||[];
  const matched=[],unknown=[];
  for(const id of ids){
   const item=items.find(v=>[v.id,v.code,compact(v.code)].includes(id));
   if(!item)unknown.push(id);
   else if(!matched.includes(item))matched.push(item);
  }
  return {matched,unknown};
 }
 // Only classify the request for built-in assets. Project scope belongs to the conversation.
 function browseKind(text=''){
  const q=normalize(clean(text)).replace(/[?？。!！]+$/,'').replace(/^请问/,'').replace(/^(手机端?|移动端|小屏|桌面端?)(?:的)?/,'').replace(/(?:的)?(?:手机端?|移动端|小屏|桌面端?)(?:效果|预览)?$/,'');
  if(/^(?:(?:这个|该)?(?:组件库|图鉴|skill)(?:里|中)?)?(?:有哪些|有什么|支持哪些|包含哪些|列出全部|全部|所有)(?:ui)?组件(?:类型|分类|样式)?$/.test(q))return 'overview';
  if(/^(?:导航菜单|菜单导航|导航栏|导航|navigationmenu|navmenu)(?:有(?:哪些|什么|几种|哪几种))?(?:样式|类型|形式|款式|风格)?$/.test(q))return 'navigation';
  return '';
 }
 function search(items,text=''){
  const q=normalize(clean(text));
  if(!q)return items;
  const {matched,unknown}=resolveIds(items,text);
  if(unknown.length||matched.length)return matched;
  const exact=items.filter(x=>normalize(x.name)===q);
  if(exact.length)return exact;
  const kind=browseKind(text);
  if(kind==='overview')return items;
  if(kind==='navigation')return items.filter(x=>['sidebar','topbar','bottom'].includes(x.component));
  if(/(?:顶部|顶栏|横向|水平|底部|底栏)(?:的)?(?:导航|菜单)/.test(q)&&!/侧边栏|侧栏/.test(q)){
   const family=items.filter(x=>x.component===(/底部|底栏/.test(q)?'bottom':'topbar'));
   const specific=family.filter(x=>x.tags.some(tag=>q.includes(tag)&&tag!=='横向'));
   return specific.length?specific:family;
  }
  if(/时间选择器|时分秒|日期时间|timepicker/.test(q))return [];
  if(/加载失败|网络错误|连接失败/.test(q))return items.filter(x=>['X03','E04'].includes(x.code));
  if(/快捷日期|快捷范围/.test(q))return items.filter(x=>x.code==='Y04');
  if(/日期范围|日期区间|区间日期|日期段|起止日期|日历区间/.test(q))return items.filter(x=>x.code==='Y02');
  if(/图标按钮/.test(q))return items.filter(x=>x.code==='K03');
  if(/表格很宽|表格太宽|多显示几列/.test(q))return items.filter(x=>['S02','S04'].includes(x.code));
  if(/太占|很占|占用太多|挡住表格|多留几列|表格显示更多|占地|占宽/.test(q)&&/栏|菜单|左边|左侧|侧边|表格/.test(q))return items.filter(x=>['S02','S04'].includes(x.code));
  const plain=q.replace(/^(?:请问|看看|查看|对比|有哪些|手机端|手机|移动端|桌面端|桌面|小屏|mobile|desktop)+/,'').replace(/(?:的|在|手机端|手机|移动端|桌面端|桌面|小屏|效果|预览|样式|有哪些|有哪些款|[?？。！!])+$/,'');
  const section=Object.keys(sections).find(k=>k===plain);
  if(section)return sections[section].flatMap(key=>items.filter(x=>x.component===key));
  const direct=items.filter(x=>x.component===plain||normalize(x.family)===plain);
  if(direct.length&&q!=='手机弹窗')return direct;
  if(plain==='多选')return items.filter(x=>['R03','R04'].includes(x.code));
  if(plain==='日历')return items.filter(x=>x.component==='calendar');
  const aliasFamily=items.filter(x=>x.aliases.some(a=>normalize(a)===plain));
  if(aliasFamily.length&&q!=='手机弹窗'){
   const child=aliasFamily.filter(x=>x.tags.some(a=>normalize(a)===plain));
   return child.length?child:aliasFamily;
  }
  const keyword=items.filter(x=>x.tags.some(tag=>normalize(tag)===plain));
  if(keyword.length)return keyword;
  const family=items.filter(x=>x.aliases.some(a=>q.includes(normalize(a))));
  const exactFamily=family.filter(x=>x.aliases.some(a=>normalize(a)===q));
  if(exactFamily.length)return exactFamily;
  let hint=q;
  const aliases=new Set(family.flatMap(x=>x.aliases.map(normalize)));
  for(const alias of [...aliases].sort((a,b)=>b.length-a.length))hint=hint.replaceAll(alias,'');
  const hits=(family.length?family:items).map(x=>{
   const terms=[x.name,...x.tags,x.scene,x.behavior];
   const score=terms.reduce((s,t,i)=>{
    t=normalize(t);
    if(t===q)return s+25;
    if(q.includes(t))return s+Math.min(10,t.length+2);
    if(hint&&t.includes(hint))return s+(i===0?8:4);
    return s;
   },0);
   return {x,score};
  });
  const match=hits.filter(h=>h.score>0).sort((a,b)=>b.score-a.score);
  if(!match.length)return family;
  return match.map(h=>h.x);
 }
 function prompt(items,mode){
  const intro=mode==='edit'?'在当前页面应用所选样式，保留现有数据、权限、筛选、路由和其他区域。':'请先结合上述业务需求生成页面，采用以下组件。';
  return '$frontend-design-spec '+mode+' '+intro+'\n'+items.map(x=>x.id+' '+x.name+'。'+x.behavior+'。').join('\n')+'\n沿用项目设计变量。核对手机布局与键盘操作，更新设计规格、修改指引和预览。';
 }
 const api={search,prompt,resolveIds,browseKind,sections};
 if(typeof module==='object')module.exports=api;
 else root.UIIndex=api;
})(globalThis);
