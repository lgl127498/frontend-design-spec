<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="design-version" content="0.2.0">
<title>交互动效 · 组件图鉴</title>
<style>/* motion.css */</style>
</head>
<body>
<header><div class="bar"><a href="library.html" aria-label="返回组件图鉴"><svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 100 100" role="img" aria-label="LGL">
<defs><linearGradient id="lgl-gradient" x1="0" y1="0" x2="100%" y2="100%"><stop stop-color="#3674ff"/><stop offset="0.55" stop-color="#5448f5"/><stop offset="1" stop-color="#823af3"/></linearGradient></defs>
<rect width="100" height="100" rx="25" fill="url(#lgl-gradient)"/>
<path fill="#fff" d="M81 36H66Q62 29 51 29Q32 29 32 48V68H68V59H43V38H56V47H81V81H19V48Q19 16 51 16Q75 16 81 36Z"/>
</svg> 组件图鉴</a><span class="crumb"> /　交互动效</span><button id="search" aria-haspopup="dialog">搜索动效</button></div></header>
<div id="groups" role="group" aria-label="动效分类"></div>
<main>
<aside><div class="row"><h1 id="group"></h1><small id="amount"></small></div><nav aria-label="选择动效"></nav></aside>
<section aria-label="动效试用">
<div class="step"><button id="prev" aria-label="上一款">←</button><select id="choose" aria-label="选择动效"></select><button id="next" aria-label="下一款">→</button></div>
<article>
<div class="toolbar"><div class="title"><span id="id"></span><h2 id="title"></h2></div><div class="group"><button id="plain" aria-pressed="false">无动效</button><button id="animated" aria-pressed="true">有动效</button></div></div>
<div id="stage"></div>
<div class="controls"><button id="replay">重播</button><span role="status" id="status"></span><button id="slow" aria-pressed="false">0.5× 慢放</button></div>
<footer><div><strong id="params"></strong><p id="usage"></p></div><button class="primary" id="prompt" aria-haspopup="dialog">查看提示词 ↗</button></footer>
</article>
</section></main>
<dialog id="sheet" aria-labelledby="caption"><div class="row"><h2 id="caption"></h2><button id="close" aria-label="关闭">✕</button></div>
<textarea id="text" aria-label="动效提示词"></textarea><div class="row"><small id="msg" role="status"></small><button id="copy" class="primary">复制提示词</button></div></dialog>
<dialog id="finder" aria-labelledby="findTitle">
<div class="row"><h2 id="findTitle">搜索动效</h2><button id="dismiss" aria-label="关闭搜索">✕</button></div>
<input id="keyword" type="search" aria-label="名称或编号" placeholder="输入长按、弹窗、FX12…" autocomplete="off">
<div id="hits"></div></dialog>
<script>
/* motion-index.js */
/* base.js */
/* extended.js */
/* viewer.js */
</script></body></html>
