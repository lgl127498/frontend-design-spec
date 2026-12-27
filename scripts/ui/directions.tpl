<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{name}} · 一份需求，三种设计 | Frontend Design Spec</title>
<meta name="description" content="亲手试用「{{name}}」的三个设计方向，切换手机宽度，复制设计需求给你常用的 AI。">
<link rel="icon" href="../assets/lgl.svg">
<style>
*{box-sizing:border-box}
body{margin:0;height:100vh;height:100dvh;display:grid;grid-template-rows:auto minmax(0,1fr);background:#efeff2;color:#202127;font:14px/1.5 system-ui,sans-serif}
header,nav,.row{display:flex;align-items:center;gap:10px}
header{background:white;padding:10px 2vw;border-bottom:1px solid #dddde2}
a,button,select{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;min-height:40px;border:none;border-radius:8px;padding:0 12px;text-decoration:none;font:inherit;font-weight:600;color:inherit;background:white;white-space:nowrap}
#home{padding:0}
select{padding:0 6px;font-size:16px}
nav{gap:2px;background:#f1f1f5;border-radius:10px;padding:3px}
nav button{background:transparent;min-height:36px}
a:hover,button:hover,select:hover{background:#eaeaf3}
button[aria-pressed=true],.primary{background:#202127;color:white}
.primary:hover{background:#393846}
aside{margin-left:auto;color:#626271;font-size:13px}
#size{border:1px solid #dcdce2}
:focus-visible{outline:3px solid #5945e6;outline-offset:2px}
main{min-height:0}
iframe{display:block;height:100%;width:100%;border:none;background:white;margin:auto}
main.phone iframe{max-width:390px}
[hidden]{display:none!important}
dialog{border:none;border-radius:18px;width:min(92%,540px);padding:20px;color:inherit}
dialog::backdrop{background:#17172d70}
.row{justify-content:space-between}
h2{margin:0;font-size:18px}
textarea{display:block;width:100%;margin:10px 0 12px;padding:12px;border:1px solid #dadbe2;border-radius:10px;resize:vertical;height:min(40dvh,300px);font:inherit;font-size:16px;line-height:1.65;color:inherit}
#status{font-size:13px;color:#626271}
dialog a{padding:0;color:#5143db;min-height:30px}
@media(max-width:1100px){aside{display:none}#size{margin-left:auto}}
@media(max-width:880px){
 header{flex-wrap:wrap;padding:5px 12px 8px;gap:4px 6px}
 nav{order:1;width:100%;display:grid;grid-template-columns:repeat(3,1fr)}
 #repo{margin-left:auto}
 #size{margin-left:0}
}
@media(max-width:550px){
 header{padding-inline:8px;column-gap:2px}
 #home img{width:28px;height:28px}
 button,a{padding:0 8px;font-size:13px}
 #size{display:none}
 dialog{padding:14px}
}
</style></head><body>
<header>
<a id="home" href="../index.html" aria-label="返回首页"><img src="../assets/lgl.svg" width="32" height="32" alt=""></a>
<select id="example" aria-label="切换示例">{{options}}</select>
{{nav}}
<aside>各版独立试用，刷新后重置</aside>
<button id="size" aria-pressed="false">手机宽度</button>
<a id="repo" href="https://github.com/lgl127498/frontend-design-spec" rel="noopener noreferrer" target="_blank">GitHub ↗</a>
<button id="open" class="primary" aria-haspopup="dialog">复制需求</button>
</header>
{{main}}
<dialog aria-labelledby="title">
<div class="row"><h2 id="title">{{name}} · 设计需求</h2><button id="close" aria-label="关闭">✕</button></div>
<textarea id="text" aria-label="可编辑的设计需求"></textarea>
<div class="row"><div id="status" role="status"></div><button class="primary" id="copy">复制需求</button></div>
</dialog>
<script>
const by=id=>document.getElementById(id);
const buttons=[...document.querySelectorAll('nav button')];
const frames=document.querySelectorAll('main iframe');
const sheet=document.querySelector('dialog'),field=by('text'),statusLine=by('status');
let index=0;
buttons.forEach((button,i)=>button.onclick=()=>{
 if(i===index)return;
 index=i;
 buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);frames[j].hidden=i!==j});
 window.studioStats?.direction(i+1);
});
by('size').onclick=()=>by('size').setAttribute('aria-pressed',document.querySelector('main').classList.toggle('phone'));
by('example').onchange=e=>location.assign(e.target.value);
window.addEventListener('pageshow',()=>{by('example').value=by('example').querySelector('[selected]').value});
function reset(){statusLine.textContent='可编辑，复制给常用的 AI'}
by('open').onclick=()=>{
 field.value='请为「{{name}}」{{brief}}\n\n同一份内容做三版可操作的中文网页，分别采用'+buttons.map(b=>b.textContent).join('、')+'。重点打磨「'+buttons[index].textContent+'」。每版使用不同的构图和视觉素材，保留相同的功能。\n\n提供一个可切换三版的离线 HTML 预览，支持手机、桌面、键盘和触控。三个版本各自保留本次操作，刷新后重置。';
 reset();sheet.showModal();
};
field.oninput=reset;
by('close').onclick=()=>sheet.close();
by('copy').onclick=async()=>{
 const value=field.value;
 try{await navigator.clipboard.writeText(value)}
 catch{field.focus();field.select();statusLine.textContent='请手动复制已选文字';return}
 window.studioStats?.event('copy');
 if(field.value!==value||!sheet.open)return;
 statusLine.replaceChildren('已复制 ',by('starLink').content.cloneNode(true));
};
</script></body></html>
