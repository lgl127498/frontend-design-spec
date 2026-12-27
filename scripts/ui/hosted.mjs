// Site-only additions. Keep the downloaded Skill and its examples independent of the site.
const repo='https://github.com/lgl127498/frontend-design-spec';
const external='target="_blank" rel="noopener noreferrer"';
const catalogURL='https://skills.sh/lgl127498/frontend-design-spec/frontend-design-spec';

function once(source,marker,value){
 const first=source.indexOf(marker);
 if(first<0||first!==source.lastIndexOf(marker))throw Error('Expected one site insertion point: '+marker);
 return source.replace(marker,()=>value);
}

export function promptPanel(html){
 const link='<a data-after-copy href="'+repo+'" '+external+'>去 GitHub 点 Star ↗</a>';
 const style='<style>dialog a[data-after-copy]{display:inline-flex;align-items:center;min-height:26px;white-space:nowrap;padding:0;margin-left:4px;font:600 13px/1.45 system-ui,sans-serif;color:#5143db;text-decoration:none}dialog a[data-after-copy]:hover{text-decoration:underline}</style>';
 return once(html,'</head>',style+'<template id="starLink">'+link+'</template></head>');
}

// Append to the existing status only on clipboard success. Replacing the status
// on a retry or an edit naturally clears the link, including with analytics off.
export function afterCopy(source,status,success,condition){
 const show=`document.getElementById("starLink")&&${status}.append(document.getElementById("starLink").content.cloneNode(true))`;
 return once(source,success,success+';'+(condition?'if('+condition+')':'')+show);
}

export function motionHeader(html){
 const style=`<style>
 .bar a.repo{color:var(--purple);font-size:14px;letter-spacing:0}
 @media(max-width:440px){
  .bar{gap:6px}
  .bar a.crumb{font-size:13px;letter-spacing:0}
  .bar a.repo,#search{font-size:13px;padding-inline:6px}
 }
 @media(max-width:380px){.bar a.crumb{display:none}.bar a:first-child{margin-right:auto}}
 </style>`;
 return once(once(html,'</head>',style+'</head>'),'<span class="crumb"> /　交互动效</span>',
  '<a class="crumb" href="../index.html">首页</a><a class="repo" href="'+repo+'" '+external+'>GitHub ↗</a>');
}

export function installPanel(source){
 const link='<a href="'+catalogURL+'" '+external+'>Skills 目录 ↗</a>';
 const command='npx skills@1.12.2 add lgl127498/frontend-design-spec -p';
 const option=`<details style="margin-top:10px;font-size:14px"><summary style="cursor:pointer">其他助手 · 通用项目安装</summary>
<p>在项目根目录运行，按提示选择助手。此命令默认向 skills.sh 发送匿名安装统计。关闭统计可在末尾加 --no-telemetry。</p>
<code id="standardCommand">${command}</code><button id="copyStandard">复制通用安装命令</button></details>`;
 return once(once(once(source,'<div class="setupLinks">','<div class="setupLinks">'+link),
  '<p id="setupStatus"',option+'<p id="setupStatus"'),
  "by('copyCommand').onclick", "by('copyStandard').onclick=()=>copy(by('standardCommand').textContent,'安装命令已复制，请在项目根目录运行。');\n by('copyCommand').onclick");
}

const briefs={
 bean:['一半可可','设计黑巧克力品鉴页。三款均为 70 克。山雾 64%（红莓、柑橘）、木影 72%（烤榛子、焦糖）、夜岩 85%（黑咖啡、雪松）。默认展示山雾，切换时同步更新名称、可可含量、两种风味和主视觉。只做品鉴，不售卖。'],
 post:['纸上问候','设计海边旅行明信片编辑页，主题为“海风来信”。祝福语默认“从海边寄一阵风给你”。单行输入，限 18 字。卡面实时更新，清空时提示“写一句问候”，重置时恢复默认。仅本地预览，不寄送。'],
 tide:['潮汐簿','设计白沙湾两日潮汐表，可切换日期，默认 8 月 7 日。依次用文字显示高潮、低潮、高潮、低潮的时间和高度。7 日为 04:25 3.2m、10:36 0.6m、16:52 3.5m、23:11 0.4m。8 日为 05:08 3.1m、11:19 0.7m、17:40 3.4m、23:56 0.5m。标明“模拟数据，不用于航行”。无需定位。']
};

// Reuse the exact sandboxed examples, labels and initial selection from the Skill.
export function directionsPage(template,key,html){
 const nav=html.match(/<nav [^>]*>[\s\S]*?<\/nav>/)?.[0];
 const main=html.match(/<main>[\s\S]*?<\/main>/)?.[0];
 const [name,brief]=briefs[key];
 if(!nav||!main||nav.match(/<button /g)?.length!==3||main.match(/<iframe /g)?.length!==3)throw Error('Invalid directions page: '+key);
 const options=Object.entries(briefs).map(([k,[label]])=>
  '<option value="directions-'+k+'.html"'+(key===k?' selected':'')+'>'+label+'</option>').join('');
 return template.replaceAll('{{name}}',name).replace('{{options}}',options).replace('{{brief}}',brief)
  .replace('{{nav}}',()=>nav).replace('{{main}}',()=>main);
}
