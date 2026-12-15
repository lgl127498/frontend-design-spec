(function(kit,templates){
 const useCases={
  PG01:['周期选择、访问指标、趋势和来源','切换到近 28 天，确认日期、指标和图表同步，再切回 7 天。','需要看连续变化时选趋势折线图，比较高低时选流量排名图。'],
  PG02:['活动海报、场次选择、报名与撤回','选择满员场，加入候补后看到候补第 4 位，再撤回。','场次较多时试单选列表，保留余位与候补提示。'],
  PG03:['商品图片、价格、规格和购物袋','选择烟海蓝，价格变为 429 元。加入购物袋，再移除。','文字规格较长时用单选规格，颜色选择优先时试图文规格。'],
  PG04:['任务搜索、分组、推进和退回','搜索插画，推进任务，再退回并清空搜索。','跨组对比用分栏看板，逐条浏览用分组清单。'],
  booking:['日期、时段、预约确认与取消','选择 23 日 10:30，确认预约，核对取消入口和锁定状态，再取消。16:00 已满不可选。','时段多时试单选列表，需要突出余位时试时段卡片。'],
  records:['搜索、状态筛选、勾选和处理','搜索灯，选中待处理项并批量处理，检查已处理项不可再选。','频繁核对记录时用紧凑清单，需要上下文时试订单卡片。'],
  work:['作品分类、封面和创作说明','筛选自然，点开雾与海，核对海雾说明。','大图优先时用作品网格，按顺序阅读时试作品列表。'],
  read:['文章标题、章节目录、正文和翻页','打开第二章，再用上一章返回，检查第一章的上一章已禁用。','目录在窄屏太靠下时用顶部目录，宽屏并排阅读时用侧边目录。'],
  brand:['价值主张、试用入口、亮点与常见问题','点击体验工作手记，输入待办，检查本地记录提示。','突出文字可试单栏介绍，图文同等重要时用双栏。']
 };
 const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 function create({ids,scene='',variant,copy={},phone=false,flow={},custom={}}){
  const f=templates.flow(flow);
  const extraCases={
   court:[f.sport+'场预约、场地选择、时段'+(f.price?'与总价':''),'选 A 场，'+(f.pair?'选择 12 点和 14 点应提示不连续，改选 13 点。':'选 12 点。')+(f.price?'核对总价 ¥'+(f.pair?140:70)+'。':'')+'确认后取消。','时段拥挤时改用清单，保留已占用状态。'],
   rates:['近 '+f.days+' 天'+f.group+f.metric+'排名，默认'+(f.ascending?'升序':'降序'),'核对'+f.group+'名称和'+f.metric+'，反转排序并切换时间范围。指标分母需业务确认。','比较高低用横条，精确核对数值用排名表。'],
   shoes:['跑鞋颜色、鞋码与库存','选择海盐蓝 40 码，'+(f.notify?'订阅到货通知，切换颜色后再返回，确认订阅保留。':'确认缺码时无法加购。')+'通知仅在本地模拟。','鞋码需要扫读时选按钮，长说明用列表。'],
   books:['图书借还与续借','模拟扫码，核对到期日 2027-01-08。续借一次至 2027-01-22，归还后禁止续借。','手机上可改用单栏操作，先显示识别结果。']
  };
  const state=kit.resolve(ids),{page,style,color,font}=state;
  const key=scene||page,options=templates.variants[key];
  if(!(Object.hasOwn(useCases,key)||Object.hasOwn(extraCases,key))||!options)throw Error('无法识别页面类型');
  const cfg=templates.config(state,scene,copy,variant,f,custom);
  const [baseLayout,baseCheck,tip]=extraCases[key]||useCases[key];
  const steps=f.steps&&['booking','court'].includes(scene);
  const layout=baseLayout+(steps?'。三页流程，选择时段 → 核对信息 → 预约回执':'');
  const check=(steps?'点击下一步，在核对页返回修改并确认选择保留。再进入核对页提交，在回执页取消后重新选择。':'')+baseCheck;
  const name=templates.scenes[scene]?.[0]||kit.groups.page[page].name;
  const version='0.1.0';
  const look=kit.groups.style[style],palette=[kit.groups.color[color][0]+(Object.keys(kit.roles).some(k=>custom[k])?'（含项目覆盖）':'')],type=kit.groups.font[font];
  const lines=['品牌','主标题','补充说明'];
  const text=['brand','headline','intro'].map((k,i)=>lines[i]+'　'+(cfg.copy[k]||'沿用演示')).join('\n');
  const current=options[cfg.variant];
  const alternate=Object.entries(options).find(([id])=>id!==cfg.variant)[1];
  const issues=kit.warnings(cfg.tokens);
  const design=['# '+name+' · 设计规格','版本 '+version,'[打开交互预览](PREVIEW.html) · [修改指引](GUIDE.md)',
   '## 页面与行为',layout+'。当前采用'+current+'。'+(phone?'优先核对手机端。':'优先核对宽屏。')+'所有数据均为本地演示，刷新后恢复初始状态。','## 页面文案',
   text.split('\n').map(line=>'    '+line).join('\n'),'## 视觉参数',ids.join(' · '),
   style+' '+look.name+'。基础面板圆角 '+cfg.radius+'px，间距 '+cfg.gap+'px，宽屏基础标题 '+cfg.title+'px。'+look.note,
   color+' '+palette[0]+'。页面、表面、正文、辅助文字、强调色与强调底文字依次为 '+cfg.colors.join(' / ')+'。',
   font+' '+type[0]+'。标题字体 '+type[1]+'。正文字体 '+type[2]+'，行高 '+type[3]+'。',
   '共享布局规则为 740px 及以下收起看板和图表分栏，620px 及以下双栏与指标区改为单列。单列选项优先，触控按钮高度至少 44px。',
   '基础字号 '+cfg.bodySize+'px，段落小一像素。交互状态使用焦点、选中和禁用变量。','局部样式。'+kit.localText(custom)+'。','## 可复用 CSS',kit.css(state,custom).trim().split('\n').map(line=>'    '+line).join('\n'),
   '## 验收',...(issues.length?['待修正的基础文字对比度（低于 4.5∶1） '+issues.join('，')]:[]),check,'在 390px 和宽屏下检查换行、焦点、键盘操作与横向溢出。实际数据、权限、并发提交、异常恢复及接口规则需在项目中确认。'].join('\n\n');
  const guide=['# '+name+' · 修改指引','版本 '+version,'[比较样式](PREVIEW.html#options) · [设计规格](DESIGN.md)',
   '## 先看当前版本',name+'使用'+current+'、'+look.name+'、'+palette[0]+'和'+type[0]+'。'+look.note,
   '## 只改一个区域',kit.localText(custom)+'。在工作室打开「只改一个区域」。标题想突出层级可选左侧标记，想居中可选居中。按钮可换为胶囊形或直角形。选择跟随风格可单独恢复。',
   '    $frontend-design-spec edit 只把主标题改为居中，保持按钮形状、页眉、主题和交互不变。',
   '## 内容不易扫读',tip+' 打开预览底部的「比较组件」，切换样式并用同一份数据核对。选择「'+current+'」即可恢复。临时切换只在本页生效。',
   '    $frontend-design-spec edit 将当前'+name+'的「'+current+'」换成「'+alternate+'」，保留文案与交互规则。'+check,
   '## 重点不突出', '想强调入口可试 VS02 海报主义。需要高频操作可试 VS04 紧凑工具。在工作室调整风格、品牌与主标题，重新导出三个文件。已有品牌变量优先。',
   '    $frontend-design-spec edit 保留当前'+name+'的内容和布局，突出主操作，复核小屏与文字对比度。原方案为 '+ids.join(' ')+'。',
   '## 验证修改',check,'需要恢复编辑环境时，用工作室保存的方案 JSON 重新导入。'].join('\n\n');
  function reader(md){
   return md.split('\n\n').map(line=>{
    if(line.startsWith('['))return '';
    const tag=line.startsWith('#')?'h2':line.startsWith('    ')?'pre':'p';
    return '<'+tag+'>'+escapeText(line.replace(/^#+ /,'').replace(/^    /gm,''))+'</'+tag+'>';
   }).join('');
  }
  const extra='<footer id="options"><label>比较组件 <select id="switchView">'+Object.entries(options).map(([id,label])=>'<option value="'+id+'" '+(id===cfg.variant?'selected':'')+'>'+label+'</option>').join('')+'</select></label><details><summary>修改指引</summary>'+reader(guide)+'</details><details><summary>设计规格</summary>'+reader(design)+'</details></footer>';
  const preview=templates.html(state,scene,cfg.copy,cfg.variant,f,custom)
   .replace('<head>','<head><meta name="design-version" content="'+version+'"><style>footer{padding:24px 0;margin:24px auto;max-width:1080px;border-top:1px solid var(--muted)}footer p,footer pre{margin:12px 0;white-space:pre-wrap;overflow-wrap:anywhere}footer summary{font-weight:bold}footer pre{padding:12px;background:var(--surface)}footer h2{margin:18px 0}</style>')
   .replace('<main id="body"></main></div>',()=>'<main id="body"></main></div>'+extra);
  return {'PREVIEW.html':preview,'DESIGN.md':design,'GUIDE.md':guide};
 }
 // Store three UTF-8 files using uncompressed ZIP records, with no third-party runtime.
 function archive(files){
  const enc=new TextEncoder(),entries=[],index=[];
  const u16=n=>[n&255,n>>>8&255],u32=n=>[...u16(n),...u16(n>>>16)];
  let offset=0;
  for(const [path,body] of Object.entries(files)){
   const name=enc.encode(path),content=enc.encode(body);
   let crc=-1;
   for(const byte of content){
    crc^=byte;
    for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
   }
   const common=[20,0,0,8,0,0,0,0,33,0,...u32(~crc),...u32(content.length),...u32(content.length),...u16(name.length),0,0];
   const head=Uint8Array.from([80,75,3,4,...common,...name]);
   index.push(...[80,75,1,2,20,0,...common,...Array(10).fill(0),...u32(offset),...name]);
   entries.push(head,content);offset+=head.length+content.length;
  }
  const count=u16(entries.length/2);
  return new Blob([...entries,Uint8Array.from(index),Uint8Array.from([80,75,5,6,0,0,0,0,...count,...count,...u32(index.length),...u32(offset),0,0])],{type:'application/zip'});
 }
 const api={create,archive};
 if(typeof module==='object'&&module.exports)module.exports=api;
 else window.Handoff=api;
})(typeof module==='object'&&module.exports?require('./page-kit.js'):window.PageKit,typeof module==='object'&&module.exports?require('./page-templates.js'):window.PageTemplates);
