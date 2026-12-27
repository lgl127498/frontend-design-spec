<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Frontend Design Spec · 交互动效库与组件图鉴</title>
<meta name="description" content="亲手试用 36 款交互动效和 100 款 UI 组件。复制设计提示词给常用的 AI，或安装开源 Skill 生成可交互的页面。">
<meta property="og:title" content="Frontend Design Spec · 让 UI 动起来">
<meta property="og:description" content="从爱心绽放到拖拽排序，试用 36 款交互动效，复制提示词给你的 AI。">
<meta property="og:image" content="https://tomorrow-wksp.github.io/images/cover.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/lgl.svg">
<script>
(()=>{
 const params=new URLSearchParams(location.search);
 const studio=['ids','scene','flow','view','options'].some(key=>params.has(key))||params.get('compare')==='design';
 const gallery=['id','family','compare','install','device','live','q','query'].some(key=>params.has(key));
 const target=studio?'pages':/^#FX\d{2}$/i.test(location.hash)?'motion':gallery||location.hash?'index':'';
 if(target){
  document.documentElement.dataset.redirect='true';
  location.replace('gallery/'+target+'.html'+location.search+location.hash);
 }
})();
</script>
<style>
/* motion.css */
html[data-redirect] body{visibility:hidden}
body{--ink:#191926;--muted:#626271;--line:#e4e4ec;--purple:#5744e4;background:#fbfbfd;color:var(--ink);display:flex;flex-direction:column;min-height:100vh;min-height:100svh}
.homeWidth{width:min(1170px,91%);margin-inline:auto}
header{background:transparent;border:0}
.topline,.wordmark,.go,.demoInfo,.meta,.demoActions,.bottom,.identityLine{display:flex;align-items:center}
.topline{height:86px;border-bottom:1px solid var(--line);gap:5px}
.topline a,.bottom a{font-size:14px}
.topline .wordmark{font-size:20px;letter-spacing:-.75px;font-weight:750;gap:10px;margin-right:auto;padding:0}
.wordmark img{width:34px;height:34px}
.install,.copyFx{background:var(--ink);color:white}
.install:hover,.copyFx:hover{background:#3b3850}
.homeMain{max-width:none;display:flex;flex-direction:column;justify-content:center;flex:1;gap:clamp(32px,6.5vh,86px);padding:clamp(32px,5vh,76px) 0;margin:auto}
.hero{display:grid;grid-template-columns:1fr 1.44fr;gap:4%;align-items:center}
.intro{min-width:0}
.identityLine{color:var(--purple);font:700 12px/1.4 ui-monospace,monospace;letter-spacing:1.7px;gap:10px}
.identityLine svg{width:38px;height:24px;stroke-width:2.8}
h1{font-weight:850;font-size:clamp(38px,5.3vw,72px);letter-spacing:-.05em;line-height:1.24;margin:19px 0 20px;white-space:nowrap}
h1 span{color:var(--purple);position:relative}
h1 svg{position:absolute;width:98%;height:14px;left:3%;bottom:-6px;stroke-width:4}
.intro p{font-size:clamp(16px,1.3vw,19px);line-height:1.7;max-width:23em;color:#555567}
.go{gap:12px;margin-top:32px}
.go a{font-size:16px;min-height:52px;padding:0 20px;border-radius:13px}
.go .primary{box-shadow:0 5px 12px #5143db22}
.go .secondary{border:1px solid #dadbe5}
.playground{padding:8px 8px 0;border:1px solid #dfdfe8;border-radius:22px;background:white;box-shadow:0 12px 32px -12px #28245725;min-width:0}
.playground #stage{padding:0;margin:0;height:clamp(264px,39vh,384px);border-radius:16px}
.playground #stage .scene{width:100%;height:100%;border-radius:inherit;box-shadow:none}
.playground #stage .scene:focus-visible{outline-offset:-5px;outline-color:white}
.playground #stage #hint{display:none}
.playground #stage[data-id=FX33] #hint{display:flex;left:auto;bottom:10%;right:5%;align-items:center;gap:6px;color:white;padding:9px 15px;border-radius:24px;background:#19153363;backdrop-filter:blur(10px);border:1px solid #ffffff66;font-size:13px}
.playground #hint svg{width:16px;height:16px}
.demoInfo{padding:14px 10px;justify-content:space-between;gap:6px}
.meta{gap:10px}
.meta b{font-size:18px}
.meta small{font:600 12px monospace;color:var(--purple)}
.meta a{padding:0;min-height:24px;font-size:13px;color:var(--muted);font-weight:500}
.meta a:hover{background:none;color:var(--purple)}
#guide,#homeRepo{font-size:13px;margin-top:3px}
#homeRepo{display:flex;width:max-content;padding:0;color:var(--purple);min-height:0;line-height:1.5}
#homeRepo[hidden]{display:none}
.demoActions{gap:6px}
.demoActions button{font-size:14px;min-height:43px}
#again{color:#57586c;padding:0 10px}
#again svg,.copyFx svg{width:17px;height:17px}
.chooseTitle{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.chooseTitle h2{font-size:18px}
.chooseTitle a{min-height:32px;padding-inline:6px;color:var(--purple);font-size:14px}
.choices{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}
.choices button{min-width:0;gap:10px;justify-content:flex-start;background:white;text-align:left;border:1px solid var(--line);border-radius:14px;min-height:88px;padding:10px clamp(6px,1.1vw,16px)}
.choices button:hover{border-color:var(--purple);background:#f6f6ff}
.choices button[aria-pressed=true]{background:#f2f1ff;border-color:#6c5bfa}
.choices button[aria-pressed=true] span{color:#4635c8}
.choices button[aria-pressed=true] small{color:var(--purple)}
.choices button svg{width:42px;height:42px;padding:10px;border-radius:13px;background:var(--wash);color:var(--tone)}
.choices button span{display:grid;gap:2px;white-space:nowrap}
.choices button small{font-size:12px;font-weight:500}
.bottom{border-top:1px solid var(--line);color:var(--muted);gap:16px;min-height:68px;font-size:13px}
.bottom>span{margin-right:auto}
.bottom a{white-space:nowrap;font-size:13px;padding:0 3px;font-weight:500}
.sr{position:absolute;overflow:hidden;clip-path:inset(50%);height:1px;width:1px}
.tiny,.compact,.bottom .studioShort{display:none}
@media(prefers-reduced-motion:no-preference){
 h1 svg path{stroke-dasharray:200;animation:draw .75s ease-out both}
 @keyframes draw{from{stroke-dashoffset:200}to{stroke-dashoffset:0}}
 .choices button{transition:border-color .18s,transform .18s}
 .choices button:active{transform:scale(.97)}
 .playground #stage[data-id=FX33] #hint svg{animation:tap 1.1s 2}
 @keyframes tap{50%{transform:translate(-2px,-2px) scale(.8)}}
}
@media(max-width:1100px){
 .go a{font-size:14px;padding:0 14px}
 .demoInfo{padding:12px 5px}
 .demoActions{gap:0}
 .topline a{padding-inline:8px}
}
@media(min-width:931px) and (max-width:1100px){
 .choices button{padding-inline:5px;gap:6px;justify-content:center;font-size:13px}
 .choices button svg{width:29px;height:29px;padding:5px}
}
@media(min-width:1101px) and (max-width:1200px){
 .choices button{padding-inline:8px;gap:7px;font-size:14px}
 .choices button svg{width:36px;height:36px;padding:8px}
}
@media(max-width:930px){
 .wide{display:none}
 .compact{display:inline-flex}
 .hero{grid-template-columns:1fr}
 .intro{display:grid;grid-template-columns:1fr auto;align-items:center;gap:9px}
 .intro p{grid-column:1/-1;max-width:none;font-size:15px;grid-row:2}
 .go,h1{margin:0}
 .homeMain{padding:14px 0;gap:16px}
 .intro br{display:none}
 .hero{gap:14px}
 .go a{min-height:44px}
 .choices{grid-template-columns:repeat(3,1fr);gap:8px}
 .choices button{min-height:60px;padding:7px 12px;font-size:14px}
 .choices button svg{width:32px;height:32px;padding:6px}
 .playground{padding:10px 10px 0;border-radius:25px}
 .topline{height:66px}
 .playground #stage{height:clamp(215px,31svh,344px)}
 .bottom{min-height:54px}
 .chooseTitle{margin-bottom:4px}
}
@media(min-width:681px) and (max-width:930px) and (max-height:760px){
 .topline{height:54px}
 .homeMain{gap:10px;padding:8px 0}
 .bottom{min-height:44px}
}
@media(max-width:680px){
 .homeWidth{width:93%}
 .topline{gap:0;height:58px}
 .topline .wordmark{font-size:16px;gap:6px}
 .wordmark img{width:27px;height:27px}
 .topline a{font-size:13px;padding-inline:7px}
 .topline .install{min-height:35px}
 .desktop{display:none}
 .homeMain{padding:18px 0;gap:22px}
 .hero{gap:20px}
 .intro{display:block}
 .intro br{display:inline}
 h1{font-size:clamp(34px,10vw,44px)}
 .intro p{font-size:15px;line-height:1.7;margin:12px 0 0}
 .go{display:none}
 .playground{padding:5px 5px 0;border-radius:20px}
 .playground #stage{height:clamp(175px,29svh,250px);border-radius:14px}
 .playground #stage[data-id=FX33] #hint{font-size:12px;padding:6px 9px}
 .demoInfo{padding:10px 4px}
 .meta{gap:6px}
 .meta b{font-size:15px}
 .meta small{display:none}
 .meta a,#guide,#homeRepo{font-size:12px}
 .demoActions button{padding-inline:9px;font-size:13px}
 #again{padding:0 8px;min-width:42px}
 .chooseTitle{margin:0 0 6px}
 .chooseTitle h2{font-size:15px}
 .chooseTitle a{font-size:14px}
 .choices button{gap:6px;padding:6px 2px;justify-content:center;font-size:13px;min-height:60px;border-radius:12px}
 .choices button svg{width:29px;height:29px;padding:6px;border-radius:9px}
 .bottom{gap:4px;justify-content:space-between;min-height:45px}
 .bottom>span{display:none}
 .bottom a{padding:0}
}
@media(max-width:370px){
 .topline .wordmark{font-size:13px;letter-spacing:-.6px;gap:3px}
 .wordmark img{width:22px;height:22px}
 .topline a{white-space:nowrap}
 .topline .install{display:none}
 .bottom .tiny{display:inline-flex}
 .bottom{gap:4px}
 .bottom a{font-size:12px}
 .intro p{max-width:100%}
 .topline a{padding-inline:5px;font-size:12px}
 .choices button{font-size:12px}
 .meta a,#guide,#homeRepo{font-size:11px}
 #stage[data-id=FX18]+.demoInfo .meta{gap:3px}
 #stage[data-id=FX18]+.demoInfo .meta b{font-size:14px}
 .copyFx svg{display:none}
}
@media(max-width:480px){
 .choices button{flex-direction:column;gap:6px;padding:8px 0;min-height:80px}
 .choices button svg{display:block;width:32px;height:32px;padding:6px;border-radius:10px}
 .choices button small{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
}
@media(max-width:460px){
 .bottom a .studioLabel{display:none}
 .bottom .studioShort{display:inline}
}
@media(max-width:380px){
 .intro p{font-size:14px}
}
@media(max-height:810px) and (max-width:680px){
 .homeMain{gap:14px;padding:12px 0}
 .hero{gap:16px}
 .choices button{min-height:68px;padding-block:4px}
 .intro p{margin-top:8px}
}
@media(max-height:700px) and (max-width:680px){
 .topline{height:46px}
 .chooseTitle{margin:0}
 .bottom{min-height:36px}
 .bottom a{min-height:34px}
}
@media(max-height:720px) and (max-width:680px){
 .homeMain{padding:6px 0;gap:8px}
 .hero{gap:10px}
 .intro p{margin-top:6px;font-size:13px}
 .choices button{min-height:58px;gap:3px;padding:3px}
 .choices button svg{width:27px;height:27px;padding:5px}
 .demoInfo{padding-block:5px}
}
@media(max-height:600px) and (max-width:680px){
 .homeMain{padding:3px 0;gap:4px}
 .hero{gap:6px}
 .intro p{line-height:1.4}
 .choices button{min-height:52px}
 .demoInfo{padding-block:3px}
}
@media(min-width:931px) and (max-height:830px){
 .topline{height:70px}
 .homeMain{padding:22px 0;gap:28px}
 .bottom{min-height:52px}
 .choices button{min-height:76px}
}
</style>
</head>
<body>
<header class="homeWidth"><div class="topline">
<a class="wordmark" href="index.html"><img src="assets/lgl.svg" width="34" height="34" alt="">Frontend Design Spec</a>
<a href="gallery/motion.html">动效库</a><a id="galleryLink" href="gallery/index.html">组件图鉴</a>
<a class="desktop" href="gallery/pages.html">Design Studio</a>
<a class="wide" href="https://github.com/lgl127498/frontend-design-spec" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
<a class="install" href="gallery/index.html?install=1">安装<span class="desktop">Skill</span></a>
</div></header>
<main class="homeMain homeWidth">
<div class="hero">
<section class="intro" data-surround>
<div class="identityLine wide"><svg viewBox="0 0 36 24" aria-hidden="true"><path d="M2 12h6l4-9 6 18 6-18 4 9h6"/></svg>UI MOTION LIBRARY</div>
<h1>让 UI <span>动起来<svg viewBox="0 0 190 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 11Q83 -2 187 7"/></svg></span>。</h1>
<p>试用 36 款交互动效，选好后复制提示词。<br>交给你常用的 AI，把动效加到自己的页面。</p>
<div class="go"><a class="primary" href="gallery/motion.html">探索动效库 →</a><a class="secondary" href="gallery/index.html">浏览 100 款组件</a></div>
</section>
<section class="playground" aria-label="交互动效演示">
<div id="stage"></div>
<div class="demoInfo" data-surround>
<div><div class="meta"><small id="code"></small><b id="name"></b><a id="paramsLink" href="gallery/motion.html" aria-label="查看参数和提示词"></a></div><p id="guide"></p><a id="homeRepo" data-after-copy href="https://github.com/lgl127498/frontend-design-spec" target="_blank" rel="noopener noreferrer" hidden>去 GitHub 点 Star ↗</a></div>
<div class="demoActions">
<button id="again" aria-label="重播动效"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/></svg><span class="desktop">重播</span></button>
<button class="copyFx" id="copyFx"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 8h12v13H9z M5 16H3V3h12v2"/></svg><span aria-live="polite">复制提示词</span></button>
</div></div><span class="sr" id="status" role="status"></span>
</section>
</div>
<section data-surround>
<div class="chooseTitle"><h2>换一款试试</h2><a href="gallery/motion.html">全部 36 款 →</a></div>
<div class="choices" role="group" aria-label="精选动效"></div>
</section>
</main>
<div class="bottom homeWidth" data-surround><span>Frontend Design Spec　/　v0.30.0　·　MIT</span>
<a class="compact" href="https://github.com/lgl127498/frontend-design-spec" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
<a class="compact" href="gallery/pages.html"><span class="studioLabel">设计工作室</span><span class="studioShort">工作室</span></a>
<a href="gallery/directions-post.html"><span class="studioLabel">一题三案</span><span class="studioShort">三案</span></a><a href="gallery/polish.html"><span class="studioLabel">设计精修</span><span class="studioShort">精修</span></a><a href="gallery/cases.html"><span class="studioLabel">设计案例</span><span class="studioShort">案例</span></a><a class="tiny" href="gallery/index.html?install=1">安装</a><a href="stats.html">统计与隐私</a>
</div>
<dialog id="manual" aria-labelledby="copyTitle"><div class="row"><h2 id="copyTitle">请手动复制提示词</h2><button id="closeManual" aria-label="关闭">✕</button></div><textarea id="manualText" aria-label="提示词"></textarea></dialog>
<script>
/* motion-index.js */
/* base.js */
/* extended.js */
const picks=['FX33','FX05','FX04','FX18','FX24','FX08'];
const names=['iris','heart','plus','expand','sort','send'];
const choiceBox=document.querySelector('.choices');
const copied=$('copyFx').querySelector('span');
let reset;
function showSample(v){
 clearTimeout(reset);
 $('homeRepo').hidden=true;$('guide').hidden=false;
 item=v;mount();
 $('code').textContent=v.id;
 $('name').textContent=v.name;
 $('guide').textContent=({FX33:'从点击位置展开新场景',FX24:'拖动或按上下键排序',FX08:'点击模拟发送',FX04:'点加号展开快捷菜单'})[v.id]||v.hint;
 $('paramsLink').setAttribute('aria-label',v.name+'，'+v.ms+' 毫秒，查看参数和提示词');
 $('paramsLink').href='gallery/motion.html#'+v.id;
 $('paramsLink').textContent=v.ms+' ms ↗';
 if(v.id==='FX33')$('hint').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3l5 17 3-7 7-3Z M13 13l6 6"/></svg>点击切换昼夜';
 copied.textContent='复制提示词';
 for(const b of choiceBox.children)b.setAttribute('aria-pressed',b.dataset.fx===v.id);
}
for(const [i,id] of picks.entries()){
 const v=examples.find(x=>x.id===id);
 const b=document.createElement('button');
 b.dataset.fx=id;
 b.style.cssText='--tone:'+v.tone+';--wash:'+v.wash;
 b.innerHTML=icon(names[i])+'<span><small>'+v.group+'</small>'+v.name+'</span>';
 b.onclick=()=>showSample(v);
 choiceBox.append(b);
}
$('again').onclick=()=>{showSample(item);trigger.click()};
$('copyFx').onclick=async()=>{
 const v=item,text=motionPrompt(v);
 try{
  await navigator.clipboard.writeText(text);
  window.studioStats?.event('copy',v.id);
  if(item!==v)return;
  $('guide').hidden=true;$('homeRepo').hidden=false;
  copied.textContent='已复制 ✓';
  clearTimeout(reset);reset=setTimeout(()=>copied.textContent='复制提示词',2000);
 }catch{
  if(item!==v)return;
  $('guide').hidden=false;$('homeRepo').hidden=true;
  copied.textContent='复制提示词';
  $('manualText').value=text;$('manual').showModal();$('manualText').select();
 }
};
$('closeManual').onclick=()=>$('manual').close();
reduce.addEventListener('change',()=>{motion=!reduce.matches;showSample(item)});
showSample(examples.find(x=>x.id===picks[0]));
</script>
</body></html>
