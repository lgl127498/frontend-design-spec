// Treat host capabilities as explicit inputs. Never probe a host, publish, or send a query.
export function deliveryPlan({items,results,sheets,overview,phone,capabilities,publicBase,live=false}){
 const device=phone?'mobile':'desktop';
 const caps=new Set(capabilities);
 const supported=['inline','attachment','html','local','link','text'];
 for(const cap of caps)if(!supported.includes(cap))throw Error('Unknown capability '+cap);
 let site;
 if(publicBase){
  site=new URL(publicBase);
  if(site.protocol!=='https:'||site.username||site.password||site.search||site.hash)throw Error('Use an HTTPS site root without credentials, query or hash');
  if(!site.pathname.endsWith('/'))site.pathname+='/';
 }
 if(!results.length)return {mode:'text',device,images:[],routes:['text']};
 const codes=results.map(v=>v.code);
 const family=results[0].component;
 const members=items.filter(v=>v.component===family);
 const whole=members.length===results.length&&members.every((v,i)=>results[i]===v);
 const suffix=phone?'&device=mobile':'';
 const params=overview?(phone?'?device=mobile#all':'#all'):whole?(phone?'?device=mobile':'')+'#'+family:
  (codes.length===1?'?id=':'?compare=')+codes.join(',')+suffix;
 const images=[];
 const families=[...new Set(results.map(v=>v.component))];
 const complete=families.flatMap(key=>items.filter(v=>v.component===key));
 if(!overview&&complete.length===results.length&&complete.every((v,i)=>results[i]===v)){
  for(const key of families)for(const sheet of sheets[key][device])images.push({path:sheet.image,cards:sheet.cards});
 }else if(!overview){
  const seen=new Map();
  for(const v of results){
   const same=sheets[v.component][device].flatMap(s=>s.cards).find(c=>c.includes(v.code));
   if(seen.has(same))seen.get(same).push(v.code);
   else{
    const ids=[v.code];seen.set(same,ids);
    images.push({path:phone?v.mobilePreview:v.preview,cards:[ids]});
   }
  }
 }
 const options=[];
 if(images.length)options.push('inline','attachment');
 if(!overview)options.push('html');
 options.push('local');
 if(site)options.push('link');
 options.push('text');
 const routes=options.filter(r=>!caps.size||caps.has(r)||r==='text');
 const plan={mode:caps.size?routes[0]:'auto',routes,device,images,local:'library.html',lookup:overview?'有哪些组件？':whole?results[0].family:families.join(',')==='sidebar,topbar,bottom'?'导航菜单':codes.join(' ')};
 if(!overview)plan.previewArgs=[...codes,...(phone?['--mobile']:[])];
 if(site){
  const url=new URL('gallery/'+params,site);
  if(live&&!overview)url.search+=(url.search?'&':'?')+'live=1';
  plan.url=url.href;
  for(const img of images)img.url=new URL('gallery/'+img.path,site).href;
 }
 return plan;
}

// Ready-to-paste Markdown. Attachments and preview surfaces require native host actions.
export function reply(report){
 const {display,results,groups,unknown}=report;
 const rich=display.mode!=='text';
 const local=path=>encodeURI(report.base.replaceAll('\\','/')).replaceAll('(','%28').replaceAll(')','%29').replaceAll('#','%23').replaceAll('?','%3F')+path;
 const lines=[];
 if(unknown.length)lines.push('未找到 '+unknown.join('、')+'，请核对编号。');
 if(groups){
  lines.push('共 '+groups.length+' 类、'+report.total+' 款。');
  for(const label of new Set(groups.map(g=>g.section))){
   const list=groups.filter(g=>g.section===label);
   lines.push('**'+label+' · '+list.reduce((sum,g)=>sum+g.count,0)+' 款**　'+list.map(x=>x.name+' '+x.count).join('、'));
  }
 }
 else if(results.length){
  if(report.coverage)lines.push(report.coverage);
  const families=new Set(results.map(v=>v.family));
  const device=display.device==='mobile'?'手机':'桌面';
  lines.push('**'+(families.size===1?results[0].family:'组件')+' · '+results.length+' 款 · '+device+'**');
  for(const img of display.images){
   const alt=img.cards.flat().join('、')+' '+device+'实图';
   if(display.mode==='inline')lines.push('!['+alt+']('+local(img.path)+')');
   for(const ids of img.cards)if(ids.length>1)lines.push(ids.join('、')+' 在当前展示状态下画面相同。');
  }
  lines.push(results.map(v=>'- **'+v.code+' '+v.name+'**　'+v.scene+'。'+v.tradeoff+'。').join('\n'));
  if(results.length===1){
   const v=results[0];
   lines.push(v.id+' · '+Object.entries(v.parameters).map(([k,val])=>k+' '+val).join(' · '),'设计提示词　采用'+v.name+'（'+v.id+'），'+v.behavior+'。'+v.mobile);
  }
  if(families.size===1&&results.length>1)lines.push(results[0].mobile);
 }else lines.push('没有匹配的内置样件。可尝试按分类或编号查询。');
 if(display.url&&display.routes.includes('link'))lines.push('[查看图鉴]('+display.url+')');
 else if(rich&&display.routes.includes('local')&&display.local)lines.push('[查看本地图鉴]('+local(display.local)+') · 搜索「'+display.lookup+'」'+(display.device==='mobile'?'，切换到手机':'')+'，选择交互试用。');
 if(results.length||groups){
  const next=groups?'侧边栏有哪些样式？':results.length===1?'查看 '+results[0].code+(display.device==='mobile'?' 的桌面效果':' 的手机效果'):
   '对比 '+results.slice(0,2).map(v=>v.code).join(' 和 ')+(display.device==='mobile'?' 的桌面效果':' 的手机效果');
  lines.push('下一步可以输入 `$frontend-design-spec styles '+next+'`');
 }
 return lines.join('\n\n');
}
