// Keep the shareable install instructions independent of search terms and project data.
(()=>{
 document.body.insertAdjacentHTML('beforeend',`<dialog id="setup" aria-labelledby="setupTitle">
<div class="line"><h2 id="setupTitle">安装 Frontend Design Spec</h2><button id="setupClose" aria-label="关闭安装面板">✕</button></div>
<p>在普通 AI 对话中使用时，直接复制「通用 AI」提示词即可，无需安装。下面是两种项目安装示例。</p>
<div class="switch" role="group" aria-label="选择助手">
<button id="useCodex" aria-pressed="true">Codex</button><button id="useClaude" aria-pressed="false">Claude Code</button>
</div>
<div class="line"><h3>让助手安装</h3><button id="copySetup" class="primary">复制提示词</button></div>
<p>在项目对话中粘贴，助手需要联网及文件写入权限。</p>
<div class="line"><h3>在终端安装</h3><button id="copyCommand">复制命令</button></div>
<p>在项目根目录执行。需要 Git 和 Node.js 22.20+。已有同名 Skill 时请先备份。</p>
<code id="installCommand"></code>
<details style="margin-top:10px;font-size:14px"><summary style="cursor:pointer">其他助手 · 通用项目安装</summary>
<p>在项目根目录运行，按提示选择助手。此命令默认向 skills.sh 发送匿名安装统计。关闭统计可在末尾加 --no-telemetry。</p>
<code id="standardCommand">npx skills@1.12.2 add lgl127498/frontend-design-spec -p</code><button id="copyStandard">复制通用安装命令</button></details><p id="setupStatus" role="status"></p>
<textarea id="manualSetup" aria-label="手动复制安装内容" rows="5" readonly hidden></textarea>
<div class="line"><h3>安装后新建会话</h3><button id="copyExample">复制示例</button></div>
<code id="installExample"></code>
<div class="setupLinks"><a href="https://skills.sh/lgl127498/frontend-design-spec/frontend-design-spec" target="_blank" rel="noopener noreferrer">Skills 目录 ↗</a><a href="https://github.com/lgl127498/frontend-design-spec/releases" target="_blank" rel="noopener">下载 ZIP ↗</a><a href="https://github.com/lgl127498/frontend-design-spec" target="_blank" rel="noopener">GitHub 与安装说明 ↗</a></div>
</dialog>
`);
 const by=id=>document.getElementById(id);
 const setup=by('setup');
 const repo='lgl127498/frontend-design-spec';
 const command=by('installCommand'), example=by('installExample');
 const status=by('setupStatus'),manual=by('manualSetup');
 let prompt;
 function select(claude){
  by('useCodex').setAttribute('aria-pressed',String(!claude));
  by('useClaude').setAttribute('aria-pressed',String(claude));
  command.textContent='npx --yes skills@1.11.0 add '+repo+' -s frontend-design-spec -a '+(claude?'claude-code':'codex')+' -p --copy -y --no-telemetry';
  example.textContent=(claude?'/':'$')+'frontend-design-spec 对比 M04 和 M05 的手机效果';
  const dir=(claude?'.claude':'.agents')+'/skills/frontend-design-spec';
  prompt='请将 https://github.com/'+repo+' 的 skills/frontend-design-spec 整个目录安装到当前项目的 '+dir+'/。仅安装到当前项目，若已存在则先检查差异，不覆盖。安装后检查 SKILL.md 和 ui-library/library.html 是否可读，报告安装路径，并说明如何在新会话调用。';
  manual.hidden=true;status.textContent='';
 }
 async function copy(value,message){
  manual.hidden=true;
  try{await navigator.clipboard.writeText(value);status.textContent=message;window.studioStats?.event('installCopy')}
  catch{manual.value=value;manual.hidden=false;manual.focus();manual.select();status.textContent='请手动复制已选中的内容。'}
  status.scrollIntoView({block:'nearest'});
 }
 by('useCodex').onclick=()=>select(false);
 by('useClaude').onclick=()=>select(true);
 by('copyStandard').onclick=()=>copy(by('standardCommand').textContent,'安装命令已复制，请在项目根目录运行。');
 by('copyCommand').onclick=()=>copy(command.textContent,'安装命令已复制，请在项目根目录运行。');
 by('copySetup').onclick=()=>copy(prompt,'提示词已复制，请粘贴到项目对话。');
 by('copyExample').onclick=()=>copy(example.textContent,'调用示例已复制。');
 by('installSkill').onclick=()=>{manual.hidden=true;status.textContent='';setup.showModal();setup.scrollTop=0};
 by('setupClose').onclick=()=>setup.close();
 select(false);
 for(const el of document.querySelectorAll('[data-install]'))el.onclick=()=>by('installSkill').click();
 if(new URLSearchParams(location.search).get('install')==='1')by('installSkill').click();
})();
