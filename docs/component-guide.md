# 组件图鉴与命令行用法

## 看图选择样式

直接问“有哪些组件？”会得到分类与数量。问“导航菜单有哪些样式？”会展示侧边栏、顶部导航、底部导航三组实图。可以按名称、问题或编号查询 24 类、100 款样件。一般选型只参考组件库。若希望针对作品推荐，请指明目标，或接续本次对话里已经确定的页面。只给使用场景时，建议限于所述条件。

[图鉴 HTML 源文件](../skills/frontend-design-spec/ui-library/library.html) · [侧栏实图](../skills/frontend-design-spec/ui-library/navigation/sidebar/compare.png) · [组合样页源文件](../skills/frontend-design-spec/ui-library/workspace.html)

![侧边栏对话图，S01 至 S04](../skills/frontend-design-spec/ui-library/navigation/sidebar/chat-desktop-1.png)

在支持内嵌图片的对话里，可以先看带编号的分组实图，再说“放大看 S02”或“对比 S02 和 S04 的手机效果”。每张图最多 4 个画面。相同截图会合并并保留编号。其他客户端按实际能力提供图片附件、独立 HTML、图鉴入口或简短文字。

解压后在浏览器打开 ui-library/library.html。选择两款的“对比”再点“开始对比”，可直接试用并切换桌面与手机。“已选组合”用于跨组件搭配，每类选一款。用“引用指令”选择新建或修改页面。离线时可复制查询指令，站点模式可复制精确链接。

### 导出可分享的对比文件

在源码根目录使用 Node 18+，下列命令依次生成对话草稿、导出一个离线对比文件、构建静态站点。

```bash
node skills/frontend-design-spec/scripts/find-ui.mjs "侧边栏" --caps=inline,local --reply
node skills/frontend-design-spec/scripts/export-preview.mjs compare.html S02 S04
npm run site:build
```

导出器拒绝覆盖同名文件。需要手机默认视图时追加 `--mobile`。已有 PNG、图鉴和导出后的 HTML 都能离线使用。支持网页链接时，可用 `--caps=link` 获取在线样件，追加 `--live` 直接进入交互试用。使用 `--offline` 可关闭在线链接。详见[展示方式](../skills/frontend-design-spec/references/display.md)和[站点路径与复测](../docs/releases/v0.6.1.md)。

### [完整样式目录与编号](../skills/frontend-design-spec/ui-library/CATALOG.md)

| 用途 | 款数 | 包含的分类 |
| --- | ---: | --- |
| 导航与流程 | 32 | 侧边栏、顶部导航、底部导航、页签、面包屑、分页、步骤条 |
| 操作与输入 | 27 | 按钮、输入框、选择器、开关、日期选择、文件上传、筛选栏 |
| 提示与状态 | 21 | 弹窗、提示浮层、消息提示、空状态、加载状态 |
| 信息展示 | 20 | 卡片、数据表格、图表、时间线、手风琴 |

[手机底部导航](../skills/frontend-design-spec/ui-library/navigation/bottom/chat-mobile-1.png) · [表单选择器](../skills/frontend-design-spec/ui-library/forms/choice/compare.png) · [图表选型](../skills/frontend-design-spec/ui-library/data/chart/compare.png)

```text
$frontend-design-spec styles 手机底部导航有哪些样式？
$frontend-design-spec styles 对比 Y01 和 Y02 的手机效果，给我可操作的 HTML
$frontend-design-spec styles 输入框有哪些样式？
$frontend-design-spec styles 左边菜单太占地方，有哪些选择？
$frontend-design-spec full 项目工作台，采用 NAV-SIDEBAR-002、FORM-FILTER-002、DATA-TABLE-003。
$frontend-design-spec edit 把当前侧栏改为 S03，沿用品牌色与原有菜单。
```

完整编号跨会话引用，S2 和 S02 都指 NAV-SIDEBAR-002。索引按词匹配，助手可结合语境判断。可用 `node skills/frontend-design-spec/scripts/find-ui.mjs "侧边栏"` 查询，或直接读取[分类索引](../skills/frontend-design-spec/ui-library/index.json)。图鉴与助手引用遵循[选型规则](../skills/frontend-design-spec/references/ui-index.md)。[原有工作台样式](../skills/frontend-design-spec/assets/style-library.html)继续提供风格与行高对比。

完整页面的 PREVIEW.html 提供设计修改指引和规格的阅读视图。指引从当前页面的问题出发，提供可试用的设计变化。独立样式库用于比较和复制提示词，试用效果由具体作品实现。编辑 Markdown 后可用 `node skills/frontend-design-spec/scripts/embed-docs.mjs <作品目录>` 同步带有快照标记的页面。详见[视觉选型](../skills/frontend-design-spec/references/style-selection.md)。
