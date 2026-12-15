// Runs only inside a separate allow-scripts sandbox. Never serialize the user's brief.
(function(){
 async function probe(key,f){
  const el=s=>document.querySelector(s),read=s=>el(s).textContent;
  const check=(ok,reason)=>{if(!ok)throw Error(reason)};
  const click=s=>{
   const node=el(s);
   check(node&&!node.disabled&&node.getClientRects().length,'无法操作 '+s);
   node.click();
  };
  const contains=(s,text)=>check(read(s).includes(text),'未看到「'+text+'」');
  const report={type:'studio-check',width:innerWidth,issues:[],tested:[]};
  const failed=new Set();
  const verify=(ok,name)=>{if(!ok)failed.add(name)};
  const inspect=()=>{
   verify(document.documentElement.scrollWidth<=innerWidth,'页面横向溢出');
   const buttons=[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length);
   verify(buttons.length&&buttons.every(b=>b.getBoundingClientRect().height>=44),'按钮高度不足 44px');
   verify(buttons.length&&buttons.every(b=>b.innerText.trim()||b.getAttribute('aria-label')?.trim()),'存在未命名按钮');
   verify(el('h1')?.textContent.trim(),'缺少主标题');
  };
  const paths={
   PG01(){click('#month');contains('#range','每四天');return ['切换周期']},
   PG02(){click('#day2');click('#book');contains('#result','候补第 4 位');click('#book');contains('#book','加入候补');return ['候补','撤回候补']},
   PG03(){click('#blue');click('#bag');contains('#stock','购物袋 1 件');return ['选颜色','加入购物袋']},
   PG04(){
    el('#filter').value='插画';el('#filter').dispatchEvent(new Event('input'));
    click('#task0 button');contains('#summary','已移至进行中 · 显示 1 / 4 项');return ['搜索','推进任务'];
   },
   async booking(){
    click('#date2');click('#slot1');contains('#chosen','10:30');if(f.steps){await Promise.resolve();click('#advance')}click('#book');
    await new Promise(done=>setTimeout(done,450));
    contains('#book','取消预约');check(el('#date0').disabled,'未锁定预约日期');if(f.steps){contains('#outcome','预约成功');return ['预约','锁定日期','分步确认']}return ['预约','锁定日期'];
   },
   records(){click('[data-order]');click('#finish');contains('#result','已处理 1 条');return ['批量操作']},
   work(){click('#type2');click('.art');contains('#result','海雾');return ['筛选','作品详情']},
   read(){click('#next');contains('#chapterTitle','构图');return ['切换章节']},
   brand(){click('#try');el('#note').value='sample';el('#note').dispatchEvent(new Event('input'));contains('#result','已记录');return ['记录手记']},
   async court(){
    click('#courtB');click('#slot0');
    if(f.pair){
     click('#slot4');contains('#result','不连续');check(el('#book').disabled,'单个时段可提交');
     click('#slot1');
    }
    contains('#sum',f.price?(f.pair?'¥180':'¥90'):(f.pair?'2 小时':'1 小时'));
    if(f.steps){await Promise.resolve();click('#advance');click('#revise');click('#advance')}
    click('#book');check(el('#courtA').disabled,'未锁定场地');
    if(f.steps){await Promise.resolve();contains('#outcome','预约成功');click('#cancelBooking')}else click('#book');
    check(!el('#courtA').disabled,'取消后仍锁定');
    return [...(f.steps?['分步确认']:[]),'选场地','预约','取消预约',f.pair?'连续两段':'单个时段',f.price?'显示总价':'隐藏总价'];
   },
   rates(){
    contains('#formula',f.days+' 天');const first=read('.ranking');
    const values=()=>[...document.querySelectorAll('.ranking strong')].map(n=>parseFloat(n.textContent));
    const ordered=asc=>values().every((n,i,a)=>!i||(asc?n>=a[i-1]:n<=a[i-1]));
    check(ordered(f.ascending),'初始排序不符');click('#sort');check(ordered(!f.ascending),'反向排序不符');
    check(first!==read('.ranking'),'排序未改变');
    if(f.group==='门店')check(read('.ranking').includes('店'),'没有店名');
    return ['查看排名','切换排序',f.ascending?'升序排列':'降序排列',f.group==='门店'?'显示门店名':'显示渠道',f.days+' 天'];
   },
   shoes(){
    click('#size40');
    if(f.notify){click('#bag');contains('#stock','已订阅')}
    else check(el('#bag').disabled,'缺货时仍允许提交');
    click('#clay');contains('#bag','加入购物袋');click('#sea');
    if(f.notify)contains('#bag','取消订阅');
    return ['选颜色','选尺码',...(f.notify?['订阅到货','缺货提醒']:['缺货禁用'])];
   },
   books(){
    click('#scan');contains('#due','01-08');click('#renew');contains('#due','01-22');
    click('#giveBack');contains('#result','已归还');check(el('#renew').disabled,'归还后仍可续借');
    return ['扫码','显示到期日','续借','归还'];
   }
  };
  try{inspect();report.tested=await paths[key]();inspect()}
  catch(err){report.issues.push('流程中断，'+err.message)}
  report.passed=4-failed.size+Number(report.tested.length>0);
  report.issues.push(...failed);
  parent.postMessage(report,'*');
 }
 function measure(html,key,flow,width){
  return new Promise(resolve=>{
   const frame=document.createElement('iframe');
   frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('aria-hidden','true');frame.inert=true;
   frame.style.cssText='position:fixed;top:0;left:-5000px;border:none;width:'+width+'px;height:850px;max-width:none;visibility:hidden';
   function finish(value){
    clearTimeout(timer);window.removeEventListener('message',receive);frame.remove();resolve(value);
   }
   function receive(e){
    if(e.source===frame.contentWindow&&e.data?.type==='studio-check'&&e.data.width===width)finish(e.data);
   }
   const timer=setTimeout(()=>finish({width,issues:['未收到检查结果，请重试'],tested:[]}),6000);
   window.addEventListener('message',receive);
   const args=JSON.stringify([key,flow]).replace(/</g,'\\u003c');
   // Append with a callback so replacement tokens in the function body stay literal.
   frame.srcdoc=html.replace('</body>',()=>'<script>('+probe.toString()+')(...'+args+')</script></body>');
   document.body.append(frame);
  });
 }
 window.StudioAudit=(html,key,flow)=>Promise.all([390,1280].map(w=>measure(html,key,flow,w)));
})();
