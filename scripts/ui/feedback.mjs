import {icon,action,sample,output,records,tiles} from './kit.mjs';
import {studioName} from './icons.mjs';
export function notice(v){
 const n=+v.code.slice(1);
 const message=['设计稿已保存','已归档「夏日画册」','网络连接中断','新的协作邀请'][n-1];
 const opt=['','', '<p>暂时无法同步，本地更改已保留。</p>','<p>林清邀请你加入「品牌升级」项目。</p>'][n-1];
 const panel=`<section class="row" id="notice" role="${n===3?'alert':'status'}"><span class="glyph">${icon(['check','archive','info','user'][n-1])}</span><div><b>${message}</b>${opt}</div>
 ${n===1?'':action(['','撤销','重试','标记已读'][n-1],'secondary','')}
 ${n===3?'':action(icon('close')+'<span class="sr">关闭消息</span>','close','')}</section>`;
 return sample(v,`${n===3?panel:''}<header class="row spread"><div><small>${studioName}</small><h1>项目空间</h1></div>${action(['保存','归档','模拟断网','显示通知'][n-1])}</header><div class="line"></div>
 <div class="tile"><span class="glyph">${icon('folder')}</span><b>夏日画册</b><small id="status">${n===2?'已归档':n===3?'待同步':'进行中'}</small></div>${output}${n!==3?panel:''}`,`
 .box{max-width:570px}#notice{padding:10px 12px;background:#202642;color:white;border-radius:14px;box-shadow:0 10px 24px #20264620;z-index:1}
 #notice .glyph{background:#e5f6f1;color:#08785b;border-radius:50%;width:32px;height:32px;flex:none}
 #notice button{color:#c9c6ff;flex:none;padding:0 6px}#notice button:hover{color:var(--brand)}
 #close{width:36px}#secondary{margin-left:auto}
 .sr{position:absolute;clip-path:inset(50%);width:1px}
 [data-variant="1"] #notice,[data-variant="2"] #notice{position:fixed;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 24px)}
 [data-variant="1"] #notice{top:24px;border-radius:30px;padding:6px 14px}
 [data-variant="2"] #notice{bottom:calc(20px + env(safe-area-inset-bottom))}
 [data-variant="3"] #notice{background:#ffefd6;color:#803e06;box-shadow:none;flex-wrap:wrap}
 [data-variant="3"] #notice p{font-size:14px;color:#844717}
 [data-variant="3"] #notice .glyph{background:#ffe2ad;color:#894200}
 [data-variant="3"] #notice button{color:#803e06;text-decoration:underline}
 [data-variant="4"] #notice{display:grid;grid-template-columns:36px 1fr 36px;gap:4px 10px;position:fixed;top:14px;right:14px;background:white;border:1px solid var(--line);color:var(--ink);width:min(364px,calc(100% - 28px));padding:14px}
 [data-variant="4"] #notice .glyph{background:var(--tint);color:var(--brand)}
 [data-variant="4"] #notice button{color:var(--brand)}
 [data-variant="4"] #secondary{grid-row:2;grid-column:2;margin:0;justify-self:start;padding:0}
 [data-variant="4"] p{font-size:14px;margin-top:5px}
 [data-variant="4"] #close{align-self:start}
 @media(max-height:520px){[data-variant="4"]{margin-top:150px}}
 @media(max-width:365px){#notice{font-size:14px;gap:5px}#notice .glyph{display:none}[data-variant="4"] #notice{grid-template-columns:1fr 36px}[data-variant="4"] #secondary{grid-column:1}}
 `,function(){
 const $=id=>document.getElementById(id),n=+document.querySelector('main').dataset.variant;
 const title=$('notice').querySelector('b');
 let timer;
 function hide(){clearTimeout(timer);$('notice').hidden=true;$('go').focus()}
 if($('close'))$('close').onclick=hide;
 $('go').onclick=()=>{
  $('notice').hidden=false;$('result').textContent='';
  if(n===1){clearTimeout(timer);timer=setTimeout(()=>{if(!$('notice').matches(':focus-within,:hover'))$('notice').hidden=true},3500)}
  if(n===2)$('status').textContent='已归档';
  if(n===3)$('status').textContent='待同步';
  if(n===4){title.textContent='新的协作邀请';$('secondary').hidden=false}
 };
 if($('secondary'))$('secondary').onclick=()=>{
  if(n===4){title.textContent='协作邀请 · 已读';$('secondary').hidden=true;$('close').focus();return}
  $('status').textContent=n===2?'进行中':'已同步';
  $('result').textContent=n===2?'已恢复「夏日画册」':'已重新连接，本地更改已同步';hide();
 };
 });
}
export function empty(v){
 const n=+v.code.slice(1);
 const strings=[
 ['还没有作品','从一个空白画布开始，创建第一份作品。','创建作品'],
 ['没有找到相关项目','没有与“冬日海岸”匹配的项目。','清除搜索'],
 ['需要查看权限','请向工作区管理员申请访问。','申请访问'],
 ['网络连接中断','暂时无法读取项目，请检查网络后重试。','重新连接']
 ][n-1];
 return sample(v,`<div id="illustration"><i></i><span>${icon(['new','search','user','info'][n-1])}</span></div>
 <div aria-live="polite"><h1>${strings[0]}</h1><p>${strings[1]}</p></div>${action(strings[2])}`,`
 .box{max-width:480px;justify-items:center;text-align:center;padding:32px 20px}
 h1{margin-bottom:6px}#go{min-width:126px}
 #illustration{position:relative;display:grid;place-items:center;width:146px;height:110px;background:radial-gradient(ellipse at center,#e8edff 0 51%,transparent 52%)}
 #illustration span,#illustration i{width:64px;height:64px;position:absolute;background:white;border:2px solid #b8b3ff;transform:rotate(8deg);border-radius:18px;display:grid;place-items:center;color:var(--brand);box-shadow:var(--shadow)}
 #illustration i{transform:translateX(-12px) rotate(-12deg);background:#d7dbff}
 #illustration svg{width:32px;height:32px}
 #illustration:before,#illustration:after{content:"";position:absolute;left:5px;top:28px;background:#8b85ee;width:9px;height:9px;border-radius:50%}
 #illustration:after{left:auto;right:4px;top:70px;background:#ff9b6e;width:12px;height:12px}
 [data-variant="2"] #illustration span{border-radius:50%}
 [data-variant="3"] #illustration span{background:#343b70;color:white;border-color:#343b70}
 [data-variant="4"] #illustration span{background:#ffebde;color:#b54117;border-color:#ffc897}
 `,function(){
 const n=+document.querySelector('main').dataset.variant;
 const title=document.querySelector('h1'),p=document.querySelector('p'),go=document.querySelector('#go');
 const initial=[title.textContent,p.textContent,go.textContent];
 const result=[['未命名作品','草稿已在本页创建。','撤回创建'],['全部项目','夏日画册 · 品牌手册 · 导视设计','恢复搜索'],['申请已提交','等待管理员处理，暂时无法查看内容。','撤回申请'],['已重新连接','已恢复 3 个示例项目。','模拟断网']][n-1];
 let done=false;
 go.onclick=()=>{done=!done;document.querySelector('#illustration').hidden=done;[title.textContent,p.textContent,go.textContent]=done?result:initial};
 });
}
export function loading(v){
 const n=+v.code.slice(1);
 const content=['<div class="ghosts">'+('<div class="row"><i></i><b></b></div>').repeat(3)+'</div>','<div class="spinner"></div>','<progress max="100" value="36" aria-label="处理进度"></progress>',tiles(records.slice(0,3))][n-1];
 return sample(v,`<header class="row spread"><h1>${['最近项目','整理素材','导出设计稿','作品列表'][n-1]}</h1><small>本地演示</small></header><div id="region" aria-busy="true">${content}</div><div id="done" hidden>${tiles(records.slice(3,6))}</div>
 <div class="row spread">${output}${action('取消','go','btn')}</div>`,`
 .box{max-width:446px}
 .ghosts{display:grid;gap:16px;padding:10px 0}.ghosts i,.ghosts b,.ghosts b:after{border-radius:8px;background:#e7eaf6;display:block}
 .ghosts i{width:44px;height:44px}.ghosts b{width:60%;height:14px;position:relative;top:-10px}
 .ghosts b:after{content:"";width:65%;height:9px;position:absolute;top:24px}
 .ghosts .row:nth-child(2) b{width:44%}
 .spinner{width:48px;height:48px;border-radius:50%;border:5px solid var(--tint);border-top-color:var(--brand);animation:spin 1s linear infinite;margin:24px auto}
 progress{width:100%;height:10px;accent-color:var(--brand)}
 @keyframes spin{to{transform:rotate(360deg)}}
 [data-variant="4"] output:before{content:'↻';margin-right:6px;font-size:18px}
 `,function(){
 const $=id=>document.getElementById(id),n=+document.querySelector('main').dataset.variant;
 const progress=document.querySelector('progress'),out=$('result');
 let busy=false,timer;
 function stop(cancel){
  clearInterval(timer);busy=false;
  $('region').setAttribute('aria-busy','false');
  $('region').hidden=!(cancel&&n===4);
  $('done').hidden=cancel||n===2||n===3;
  out.textContent=cancel?'已取消，可重新开始':['项目已加载','素材整理完成','导出完成 · 100%','已更新至最新版本'][n-1];
  $('go').textContent=cancel?'重试':'重新演示';
 }
 function start(){
  busy=true;$('region').hidden=false;$('region').setAttribute('aria-busy','true');$('done').hidden=true;$('go').textContent='取消';
  let value=36;
  const show=()=>{if(progress)progress.value=value;out.textContent=['加载项目中…','正在整理…','正在导出 · '+value+'%','刷新中 · 当前显示旧数据'][n-1]};
  show();timer=setInterval(()=>{value+=16;if(value>=100)stop(false);else show()},1000);
 }
 $('go').onclick=()=>busy?stop(true):start();start();
 });
}
