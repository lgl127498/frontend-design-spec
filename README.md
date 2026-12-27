# <img src="skills/frontend-design-spec/assets/lgl.png" width="34" height="34" alt="LGL" align="absmiddle"> Frontend Design Spec

**说不清想要什么交互？先试一试，再把提示词交给你常用的 AI。** 36 款交互动效、100 款组件，打开就能用，无需登录或安装。

[试拖拽排序](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX24) · [对比三版巧克力页面](https://tomorrow-wksp.github.io/gallery/directions-bean.html?utm_source=github) · [浏览组件图鉴](https://tomorrow-wksp.github.io/gallery/index.html?utm_source=github) · [安装 Skill](#安装后直接说你要做什么) · [下载 ZIP](https://github.com/lgl127498/frontend-design-spec/releases/download/v0.30.0/frontend-design-spec-v0.30.0-skill.zip) · [English](README.en.md)

[![点击试用拖拽排序，动图展示六类真实交互](docs/media/motion.gif)](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX24)

**用 20 秒试一次。** 把「交付」拖到「调研」前面。电脑上试试松手前按 Esc 取消。点「查看提示词」，复制给 AI，再加一句自己的要求。

> 手机端只有拖住行尾手柄才排序，滑动正文仍能滚动。保存失败时恢复原顺序。

点 **Star** 收藏这个库，下次选交互时更容易找到。[打开体验首页](https://tomorrow-wksp.github.io/?utm_source=github) · [在 skills.sh 查看](https://skills.sh/lgl127498/frontend-design-spec/frontend-design-spec)

## 同一个需求，想看三种设计？

v0.30.0 增加 [directions 模式](skills/frontend-design-spec/references/brand-directions.md)。保留品牌和核心操作，分别设计构图、文字节奏和图像。每组都有三种能直接试用的设计。

[编辑明信片](https://tomorrow-wksp.github.io/gallery/directions-post.html?utm_source=github) · [挑选巧克力](https://tomorrow-wksp.github.io/gallery/directions-bean.html?utm_source=github) · [查看模拟潮汐](https://tomorrow-wksp.github.io/gallery/directions-tide.html?utm_source=github)

[![同一份巧克力品鉴需求，山水、包装、整板特写三种构图](docs/media/directions-bean.png)](https://tomorrow-wksp.github.io/gallery/directions-bean.html?utm_source=github)

```text
$frontend-design-spec directions 给社区修复工作室做三种艺术方向的首页，保留同一批内容和咨询入口。生成一个能切换并试用三版的离线预览。
```

看完可以继续说「沿用 B 的构图和字体，保留现有品牌标志，把咨询入口放到手机首屏」。只想讨论构思时，加上「只给提案，不写代码」。

## 页面看起来太像模板？

v0.30.0 支持保留原风格的微调。打开[四组可交互的整页对照](https://tomorrow-wksp.github.io/gallery/field.html)，选一个鞋码或勾选订单，再切换原版和微调方案，操作状态会保留。也可以查看[八组局部精修](https://tomorrow-wksp.github.io/gallery/polish.html)。下载后可用浏览器离线打开。

```text
$frontend-design-spec audit 检查当前页面的视觉层级和操作阻碍，只给建议。
$frontend-design-spec polish 只精修首页的动效选择区，保留文案和交互，给出手机与桌面对照。
```

从零设计时，按[原创设计方法](skills/frontend-design-spec/references/originality.md)用同一批内容比较两种不同结构，用[视觉创意与校样](skills/frontend-design-spec/references/art-direction.md)确定画面重心、标题断句、色彩比例与素材取景，再检查小屏、状态变化与图形依据。本地对照工具设置 `"proof":true`，可以切换缩略图和灰度视图。[查看新页面的设计检查](skills/frontend-design-spec/references/polish.md#从零生成)。

需要独立比较时，可用 `blind: true` 随机排列两版截图。先选偏好再揭晓，同时检查图片尺寸与首屏条数。

[查看诊断方法与离线对照工具](skills/frontend-design-spec/references/polish.md)

## 选一个动作，马上试用

| 类别 | 试试这个操作 | 更多样式 |
| --- | --- | --- |
| 按钮 | [按住蓄力，中途松开](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX12) | 果冻回弹、爱心绽放、磁吸跟随、触点水波纹、流光扫过 |
| 导航 | [点加号让菜单分开，再合拢](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX04) | 滑动指示器、变形菜单、弹性切换、底栏浮标、折叠侧栏 |
| 弹窗 | [点封面展开，再返回原位](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX18) | 底部弹出、模糊过渡、锚点气泡、侧滑抽屉、弹性确认 |
| 列表 | [把最后一项拖到第一位](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX24) | 粒子消散、交错入场、滑动删除、列表换位、折叠详情 |
| 反馈 | [发出纸飞机，等待打勾](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX08) | 弹性开关、进度完成、数字滚动、成功打勾、错误抖动 |
| 转场 | [从指尖展开夜色](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX33) | 指尖扩散、空间缩放、视差滚动、推入返回、折页翻转 |

打开任意一款，点 **0.5× 慢放** 看细节，切到 **无动效** 对比操作结果。点 **查看提示词**，补充自己的页面需求，复制给任意 AI。网页体验无需安装或登录。

例如，在 [FX12 长按蓄力](https://tomorrow-wksp.github.io/gallery/motion.html?utm_source=github#FX12) 上试试中途松手，再把这句补到提示词里。

> 用在归档操作上。按住时显示进度，提前松手就取消。还要提供键盘可用的普通确认按钮。

已安装 Skill 时可直接输入 `$frontend-design-spec 对比 FX24 和 FX27，给我的任务清单选一种`。离线可打开 `frontend-design-spec/ui-library/motion.html`，或查看[动效编号与调用方法](skills/frontend-design-spec/references/motion.md)。

## 从组件到完整页面

[组件图鉴](https://tomorrow-wksp.github.io/gallery/index.html) 收录 24 类、100 款组件。搜「弹窗」或「M04」，点实图试用，再选「引用指令」。[Design Studio](https://tomorrow-wksp.github.io/gallery/pages.html) 提供 13 种场景，可导出 HTML 原型、修改指引和设计规格。

<details>
<summary>展开预约页演示、改版案例与导出步骤</summary>

[![预约页实操](docs/media/tour-zh.gif)](https://tomorrow-wksp.github.io/gallery/pages.html?scene=court&device=mobile&compare=design)

**把设计带到你常用的 AI 助手里，无需安装。** 打开 **Design Studio**，选好一版，点「引用方案」→「通用 AI」，复制提示词。附上自己的页面需求、截图或相关代码，发送前请去掉敏感信息。

```text
请把预约页改得更紧凑。面板间距改为 12px，按钮高度至少 44px。
保留已选时段、计价规则和确认状态。请给出修改方案和验证步骤。
```

工作室可以导出 HTML 原型、修改指引和设计规格。想在项目中直接调用？[查看 Skill 安装示例](#安装后直接说你要做什么)和[兼容性记录](docs/compatibility.md)。

**修改前后对照**　分别操作两版，复制修改指令或继续编辑。[球场预约](https://tomorrow-wksp.github.io/gallery/cases.html#court) · [门店退款率](https://tomorrow-wksp.github.io/gallery/cases.html#rates) · [跑鞋缺码订阅](https://tomorrow-wksp.github.io/gallery/cases.html#shoes)

### 试用预约页

1. 打开[手机预约页](https://tomorrow-wksp.github.io/gallery/pages.html?scene=booking&ids=PG02,VS01,CL03,TY01&device=mobile)，选 **23 日 10:30**，点击「确认预约」。
2. 将「组件样式」改为「单选列表」，看看预约是否保留。展开「编辑文案」，换成自己的品牌名。
3. 在「只改一个区域」里将按钮改成胶囊形。展开「交付前检查」，点击「运行检查」，查看手机和桌面的操作结果。
4. 点击 **三文件 ZIP**。解压后打开 `PREVIEW.html`，在页面底部比较布局、阅读修改指引与设计规格。

| 你想做什么 | 从这里开始 |
| --- | --- |
| 想做多步流程 | [球场预约三页演示](https://tomorrow-wksp.github.io/gallery/pages.html?scene=court&flow=steps-0-1-1&device=mobile)，选择时段、返回修改、确认和取消 |
| 想借用参考图的配色 | 在「从参考截图提取配色」选图，核对六个颜色角色后再应用。图片留在本机 |
| 想接入代码工程 | [工程接入说明](skills/frontend-design-spec/references/studio.md#工程接入) · React、Vue 预览组件和 Tailwind 主题。球场页另含原生时段选择器 |
| 想看同一页面的不同风格 | [对比三款可操作的预约页](https://tomorrow-wksp.github.io/gallery/pages.html?scene=court&device=mobile&compare=design)，试完直接应用 |
| 想沿用自己的品牌 | 在「沿用项目 CSS 变量」粘贴配色和尺寸，查看差异与文字对比度，确认后再套用 |
| 想看更具体的业务 | [连续预约球场](https://tomorrow-wksp.github.io/gallery/pages.html?scene=court&device=mobile) · [门店退款率](https://tomorrow-wksp.github.io/gallery/pages.html?scene=rates) · [缺码订阅](https://tomorrow-wksp.github.io/gallery/pages.html?scene=shoes&device=mobile) · [图书续借](https://tomorrow-wksp.github.io/gallery/pages.html?scene=books) |
| 想复用设计参数 | 调整圆角、字号和间距，下载 CSS。局部修改可独立撤销 |
| 不知道怎么选布局 | [描述需求](https://tomorrow-wksp.github.io/gallery/pages.html)，查看结构、组件和推荐理由 |
| 想看两款弹窗的差别 | [手机上对比 M04 与 M05](https://tomorrow-wksp.github.io/gallery/?compare=M04,M05&device=mobile&live=1) |
| 想把设计交给开发 | 查看[报名原型](https://tomorrow-wksp.github.io/demo/PREVIEW.html)、[修改指引](examples/04-live-set/GUIDE.md)和[设计规格](examples/04-live-set/DESIGN.md) |
| 想换设备继续改 | 在「保存与恢复方案」下载 JSON，再到另一台设备导入 |

工作室提供 8 种视觉风格、[13 种交互场景](skills/frontend-design-spec/references/studio.md)和[24 类组件](skills/frontend-design-spec/ui-library/CATALOG.md)。网页用本地规则匹配示例，支持的布局可直接切换，其他组件可单独试用。将项目规则补充到提示词中，或用支持 Skill 的助手直接调用。

提交需求后，工作室会在 390px 与 1280px 的独立副本里检查布局、按钮和场景关键操作。[查看检查范围与限制](skills/frontend-design-spec/references/studio.md#交付前检查)。

</details>

## 安装后，直接说你要做什么

普通对话直接粘贴提示词即可。使用支持 Skill 的助手时，任选一种命令在项目根目录运行。需要 Git、Node.js 22.20+ 和 npm。已有同名 Skill 请先备份。

**通用项目安装**　CLI 会识别助手或让你选择。默认会向 [skills.sh](https://www.skills.sh/docs/faq) 发送匿名安装统计。如需关闭，使用下方带 `--no-telemetry` 的命令。

```bash
npx skills@1.12.2 add lgl127498/frontend-design-spec -p
```

**Codex · 关闭安装统计**　从默认分支复制 Skill，跳过确认。

```bash
npx --yes skills@1.11.0 add lgl127498/frontend-design-spec -s frontend-design-spec -a codex -p --copy -y --no-telemetry
```

**Claude Code · 关闭安装统计**　从默认分支复制 Skill，跳过确认。

```bash
npx --yes skills@1.11.0 add lgl127498/frontend-design-spec -s frontend-design-spec -a claude-code -p --copy -y --no-telemetry
```

[下载 v0.30.0](https://github.com/lgl127498/frontend-design-spec/releases/download/v0.30.0/frontend-design-spec-v0.30.0-skill.zip)，解压并将整个 `frontend-design-spec/` 文件夹放到项目的 `.agents/skills/`（Codex）或 `.claude/skills/`（Claude Code）。新开会话，选择一条指令试用。Claude Code 将开头的 `$` 换为 `/`。

```text
$frontend-design-spec full 为瑜伽馆设计手机预约页，先选日期和时段，满员时可以候补。
```

```text
$frontend-design-spec edit 时段太挤了，换成单选列表，保留已选日期和预约状态。
```

```text
$frontend-design-spec recommend 运营团队每天查看销售额排名，桌面优先，数字要容易比较。
```

完整页面默认交付 `PREVIEW.html`、`GUIDE.md`、`DESIGN.md`。只需要规格可用 `spec`，只要原型用 `preview`，小组件用 `quick`。单独输入组件名可查样式。

<details>
<summary>从源码安装或保护已有版本</summary>

使用 Node.js 18+。将示例路径替换成已有项目目录，按宿主选择一条安装命令。

```bash
git clone --branch v0.30.0 --depth 1 https://github.com/lgl127498/frontend-design-spec.git
cd frontend-design-spec
node scripts/install-skill.mjs --client codex --project "/你的项目路径"
# 使用 Claude Code 时改用下行
# node scripts/install-skill.mjs --client claude --project "/你的项目路径"
```

脚本仅复制项目文件，遇到内容不同的旧版本会停止，保留原目录。v0.30.0 已验证两种目录的安装和重复安装。跨宿主生成验证范围请见[兼容性记录](docs/compatibility.md)。

</details>

## 数据与使用范围

点爱心点赞，点书签收藏。在分类中打开「我的点赞」或「我的收藏」即可找回。记录保存在当前浏览器。[统计与隐私](https://tomorrow-wksp.github.io/stats.html) 提供 GitHub 每日汇总和本机统计开关。[统计说明](docs/analytics.md) 列出渠道、计数规则与数据范围。

打开「对比方案」可复制多版预设链接。点「分享图片」可在本机导出 3∶4 方案卡片或两倍整页 PNG。图片保留手动样式，默认使用内置文案和初始数据。[导出与分享范围](skills/frontend-design-spec/references/studio.md#分享效果)。

在线链接只传预设、设备与内置流程参数。导出文件含自定义文案，复制给助手的指令还会包含原始需求。演示使用模拟数据，刷新会重置交互状态。离线打开 `ui-library/pages.html` 或 `ui-library/library.html` 即可继续使用，无需常驻服务。

[组件命令与编号](docs/component-guide.md) · [设计规格模板](skills/frontend-design-spec/assets/design-spec-template.md) · [兼容性](docs/compatibility.md) · [验证案例](examples/README.md) · [历史盲测](evaluations/2026-12-11-upload/README.md)

## 开发与贡献

使用 Node.js 18+ 运行 `npm run validate` 和 `npm test`。浏览器回归 `npm run ui:verify` 需要 Python Playwright 和 Chromium。构建 `npm run release:build` 还需 zip 与 unzip。

[参与贡献](CONTRIBUTING.md) · [变更记录](CHANGELOG.md) · [发布与校验](docs/release-preparation.md) · [反馈问题](https://github.com/lgl127498/frontend-design-spec/issues) · [MIT](LICENSE) © linguoliang
