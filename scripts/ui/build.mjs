import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {catalog,base,prompt} from '../../skills/frontend-design-spec/scripts/find-ui.mjs';
import {favicon} from './icons.mjs';
import {workspace} from './workspace.mjs';
import {sidebar} from './sidebar.mjs';
import {modal} from './modal.mjs';
import {accordion,breadcrumb} from './details.mjs';
import {filter,table,tooltip} from './data.mjs';
import {topbar,bottom,pager,steps,tabs} from './navigation.mjs';
import {button,input,choice,switches} from './controls.mjs';
import {calendar,upload} from './forms.mjs';
import {empty,loading,notice} from './feedback.mjs';
import {card,chart,timeline} from './insights.mjs';
const renders={topbar,bottom,pager,steps,tabs,button,input,choice,switch:switches,calendar,upload,empty,loading,notice,card,chart,timeline,sidebar,modal,accordion,breadcrumb,tooltip,filter,table};
const {items,groups}=await catalog();
const common=await readFile(new URL('base.css',import.meta.url),'utf8');
const write=(file,data)=>writeFile(new URL(file,base),data);
const notes={
 topbar:'使用真实路由与当前页面名称替换演示切换。更多面板为取景默认展开，产品中从关闭开始。检查键盘关闭及返回焦点。',
 bottom:'接入实际页面时保留当前入口与滚动位置。中央新建为模拟动作。检查安全区、键盘和末行遮挡。',
 tabs:'使用稳定的面板标识。测试方向键、Home、End 与 Tab 焦点，异步内容按需使用手动激活。',
 pager:'示例分页基于本地数据。接入查询时重置失效页码，检查首尾页、无数据和请求失败。',
 steps:'示例使用预设内容，检查下一步、返回和完成。实际任务应校验当前步骤并保留草稿。',
 button:'所有结果均为本地演示。绑定真实事件后检查键盘触发、等待和重复操作处理。',
 input:'表单只模拟保存。检查空值、格式、字数和错误提示，真实输入边界由业务与服务端共同确认。',
 choice:'使用真实选项值，确保键盘与触控选中同一结果。测试空列表、初始值和清空行为。',
 switch:'区分本地状态和服务端保存。测试键盘切换、受控禁用和保存失败后的回滚。',
 calendar:'样件使用固定的演示日期。接入真实时区和可选日期范围，检查跨月、跨年与闰日。',
 upload:'仅演示本地选择和校验，不提交文件。真实上传另接服务端验证、取消和失败恢复。测试不合规文件与移除。',
 notice:'为截图默认显示。接入实际操作结果，检查关闭、恢复入口和辅助技术播报。撤销功能须有业务支持。',
 empty:'示例动作只改变本地状态。区分首次进入、空结果、权限和网络失败，禁止在错误时展示敏感内容。',
 loading:'样件使用模拟计时，生产进度应来自真实任务。检查取消、重试、减少动效和迟到响应。',
 card:'示例数据仅在页面内变化。检查点击区域、窄屏换行及状态更新，接入后同步真实数据。',
 chart:'示例使用合成数据。检查年份切换、总量、排序和明细一致性，明确时间区间、单位及缺失值。',
 timeline:'事件和用户均为合成数据。按稳定事件 ID 更新，确认时间顺序、时区、折叠和当前节点。',
 sidebar:'替换工作区和入口数据，保留真实路由与当前项。示例只切换标题，右侧统计卡是固定演示数据。小屏抽屉默认打开以便取景，集成时从关闭状态开始。',
 modal:'首次载入展示弹窗，关闭后可从按钮重新打开。Esc 或取消关闭，遮罩不关闭。未提交输入仅在本次页面内保留，确认只显示模拟结果。接入时替换演示触发和提交逻辑。',
 breadcrumb:'上级跳转只演示路径和标题变化，返回示例可恢复。实际项目中将目标换为真实链接，保留最后一项的 aria-current。',
 accordion:'替换标题和内容，保证每个按钮只控制自己的面板。用 Enter 或空格检查 aria-expanded 和可见性一致。',
 tooltip:'初始显示便于截取。产品中默认隐藏，聚焦、指针悬停或点按时显示。必要信息需在正文保留。',
 table:'示例只对当前五行排序。替换记录时保持金额原始数值，保留排序状态和行身份。',
 filter:'示例使用本地记录。接入远程查询时需补充加载、请求失败和过期响应处理。'
};
for(const v of items){
 const {html,css,run}=renders[v.component](v);
 const name=v.id+' · '+v.name;
 const source=`<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${favicon}
<title>${name}</title>
<style>
${common}
${css}
</style></head>
<body data-ui="${v.id}">
${html}
<script>
(${run.toString()})();
</script></body></html>
`;
 await mkdir(new URL('.',new URL(v.source,base)),{recursive:true});
 await write(v.source,source);
 await write(v.spec,`# ${name}

${v.scene}。${v.tradeoff}。

- 行为要求　${v.behavior}。
- 参数　${Object.entries(v.parameters).map(([k,val])=>k+' '+val).join('，')}。优先映射现有项目的颜色、字体和间距。样件使用 --brand、--ink、--line、--radius 等 CSS 变量。
- 小屏　${v.mobile}
- 接入与验收　${notes[v.component]}

[桌面实图](preview.png) · [手机实图](mobile.png) · [独立样件](component.html)

## 修改指令

${prompt([v],'edit')}
`);
}
await write('workspace.html',workspace(items,common));
await write('catalog.js','// Generated from index.json and variants.json for file:// use.\nwindow.galleryData='+JSON.stringify({groups,items},null,1)+';\n');
console.log('Generated',items.length,'HTML samples and specifications');

// Generate a browsable index with direct file links for Markdown-only clients.
const {sections}= (await import('../../skills/frontend-design-spec/ui-library/search.js')).default;
const directory=['# 组件样式目录','',`共 ${groups.length} 类、${items.length} 款。打开[交互图鉴](library.html)查看或对比。可以用编号继续追问，例如 “对比 M04 和 M05 的手机效果”。`,''];
for(const [section,keys] of Object.entries(sections)){
 directory.push('## '+section,'');
 for(const key of keys){
  const group=groups.find(g=>g.key===key);
  const family=items.filter(v=>v.component===key);
  directory.push(`### ${group.name} · ${family.length} 款`,'',
   `[查看对比图](${group.comparison})　${group.mobile}`,'',
   '| 编号 | 样式 | 适用场景 | 主要取舍 | 实图与规格 |','| --- | --- | --- | --- | --- |');
  for(const v of family)directory.push(`| ${v.code} | [${v.name}](${v.source}) | ${v.scene} | ${v.tradeoff} | [桌面](${v.preview}) · [手机](${v.mobilePreview}) · [规格](${v.spec}) |`);
  directory.push('');
 }
}
await write('CATALOG.md',directory.join('\n'));
