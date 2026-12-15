# 页面工作室

[在线试用](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html) · [离线入口](../ui-library/pages.html) · [推荐方法](recommend.md)

用一句话描述希望完成的操作，或直接选择基础模板。下表中的链接只用于允许访问公共样例的环境。离线时用本地工作室输入对应名称，或导出独立 HTML，不给本地路径拼接查询参数。

| 场景 | 可以尝试 |
| --- | --- |
| [数据分析](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?ids=PG01&view=Q01) | 切换周期，再比较折线、排名和来源占比 |
| [活动报名](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?ids=PG02) | 加入候补，切换场次展示方式，再撤回 |
| [商品选购](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?ids=PG03) | 选择规格，检查价格和购物袋 |
| [任务协作](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?ids=PG04) | 搜索、推进、退回任务 |
| [预约服务](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=booking&device=mobile) | 选择日期和时段，确认后取消 |
| [记录管理](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=records) | 按状态筛选，勾选并批量处理 |
| [作品展示](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=work) | 筛选分类，查看作品说明 |
| [内容阅读](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=read) | 切换目录位置，按章节浏览 |
| [品牌落地页](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=brand) | 试用工作手记，比较图文和单栏布局 |

| 扩展场景 | 主要操作 |
| --- | --- |
| [球场预约](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=court&device=mobile) | 选场地、连续时段、核对总价 |
| [门店指标](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=rates) | 查看退款率、切换周期和排名 |
| [跑鞋选购](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=shoes&device=mobile) | 按鞋码和颜色检查库存、模拟到货订阅 |
| [图书借还](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=books) | 模拟扫码、续借与归还 |

这里的示例按受支持的需求条件组合。分享链接只记录内置选项和数字参数。价格、库存、通知、扫码、借阅与统计口径都是演示数据。

## 改动与分享

- **改页面**　用「组件样式」比较该场景支持的布局。用「编辑文案」修改品牌、标题和补充说明，切换模板前先保存方案。编号链接中的其他组件可单独参考。
- **继续编辑**　用「保存与恢复方案」下载 JSON，换设备后导入。可以撤销最近一次导入。文件包含自定义文案与设计参数，排除需求原文、推荐理由与操作进度。
- **请人试用**　「复制链接」分享内置场景、样式编号和设备。默认不分享自定义文案。JSON、引用指令、交付文件和主动勾选文案的图片可包含这些内容。引用指令还会带上需求原文。
- **交付示例**　用「三文件 ZIP」，解压后先打开 PREVIEW.html。页面底部可临时比较组件、阅读设计规格与修改指引。示例数据刷新后恢复，真实业务、后端与权限规则需另行实现和验证。

在 Skill 目录可以导出内置示例。命令行仅在明确需要生成文件时使用。

```sh
node scripts/find-ui.mjs 'recommend 手机预约瑜伽课，暖色卡片' --offline --bundle=booking.zip
node scripts/find-ui.mjs 'PG03 VS03 CL06 TY02' --offline --export=product.html
```

文件名已存在时导出停止。公开样例使用中文和合成数据。用户要求定制页面时，按[完整交付规则](delivery.md)根据用户语言与流程编写并验证，不能直接用样例替代。

## 设计参数

展开「设计参数与 CSS」调整基础标题、字号、间距与面板圆角。手动参数覆盖预设，跟随 JSON、HTML 和规格导出。用「恢复参数」清除覆盖。CSS 下载提供颜色、字号、间距与状态变量，布局和交互仍在 HTML 内。

## 局部修改

打开「只改一个区域」。页眉可以隐藏分隔线或加粗，主标题可以居中或加左侧标记，按钮可换直角或胶囊形。选「跟随风格」仅还原该项。局部修改支持最近 50 步撤销和重做，不会撤销标题文案、全局字号或试用进度。导入方案会清空局部历史。下载 CSS 时，页眉、标题和按钮的规则依赖预览中的 .shell 结构。移植时请映射到目标项目的选择器。

## 交付前检查

提交需求时自动运行。使用已有链接或修改设计后，展开「交付前检查」并点击「运行检查」。检查在两个临时副本中执行，当前操作进度会保留。390px 和 1280px 分别核对页面横向溢出、主标题、可见按钮的名称及 44px 最小高度，并执行该场景的一条关键路径。检查结果只在工作室内显示。

报告列出两端均完成的步骤。识别出的动作、条件若未匹配这些步骤，会列入人工核对，排除项也需复核。例如瑜伽预约能检查选时段和确认预约，用户额外要求的候补流程仍需实现。请对照需求原文检查遗漏，另测键盘、对比度、真实数据和失败恢复。用换过代码的原型交付时需重新验收。

## 对比方案

[对比球场预约页的三种风格](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=court&device=mobile&compare=design)。也可在任意预览上方点击「对比方案」。宽屏并排放置最多三个窄屏预览，手机点击 A、B、C 轮换。各预览可独立操作，初始数据相同。先在 A 里试一遍主任务，再比较另一版同一操作的可读性、占用空间和反馈。选择应用仅改变外观，原页面的操作进度保留。标题数值为基础字号，窄屏会限制字号。

用当前输入的需求生成方案时，明确指定的风格、配色和字体会锁定，对比会避开已识别的排除项。分享链接仅能复现预设和部分流程参数，不保留需求约束、文案与手动覆盖。不要把通用链接当作项目专属对比。完整外观用 JSON 传递，导入后另行核对需求约束。

## 沿用项目样式

先找现有控件正在使用的主题。工作室支持粘贴一套 CSS 变量，点「查看差异」核对后再应用。支持 --bg、--surface、--ink、--muted、--accent、--on 六位十六进制颜色，--radius、--gap、--size、--body-size 使用整数 px。可识别 --background、--text、--primary、--on-primary、--r、--spacing 别名。复杂表达式与其他声明会略过，请从项目取得计算后的值。重复主题需要拆开。仅在工作室中试用，不会改写项目代码。

应用的值优先于基础主题，可撤销最近一次套用。下载 JSON 保存，原始 CSS 不随文件传递。检查正文、辅助文字、强调色在背景与面板上的对比度，以及强调按钮的文字对比度。低于 4.5∶1 会提示，仍要实测图片背景、透明叠层、焦点、禁用和悬停等状态。

## 验收计分

每种宽度分别检查主标题、横向溢出、按钮名称、高度和场景主流程。两端共十项，另加七组基础配色，显示实际通过项数。任一端超时则不计分。未覆盖的操作与业务条件需逐项核对，满分不能替代产品验收。

## 参考截图

打开「从参考截图提取配色」，选择 PNG、JPEG 或 WebP。图片仅在本地降采样，最长边限制为 480 像素。系统按色彩频率推测背景，尝试提取正文与强调色，并按横向颜色突变的比例建议一种风格。密度会受照片、缩放比例和文字影响，不能还原准确字体、圆角或布局。用取色器修正六个颜色角色，再选择「填入 CSS 并查看差异」。核对配色与警告后应用，也可以撤销。保存方案时只保留应用的参数。

## 分步预约

[球场](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=court&flow=steps-0-1-1&device=mobile) · [课程](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html?scene=booking&flow=steps&device=mobile)

在「预约流程」选择三页，或输入“手机分步预约羽毛球场，连续两个时段”。选择时段后进入核对页，返回修改应保留选项，提交后在回执页取消才可重选。三页由同一份 HTML 切换视图。请使用页内的返回按钮。切换流程、重新载入或导出会从初始状态开始。

## 工程接入

打开工作室的「工程接入」，下载 ZIP。按 README 选择 React JSX 或 Vue 3 单文件组件。DesignPreview 把完整原型放入受限 iframe，外层切换器由框架渲染。球场页还提供原生 CourtSlots 时段选择器，可单独复制并监听选中变化。Tailwind 3 用独立 preset，Tailwind 4 用 theme.css。包中没有依赖安装脚本或后端服务。

实际改造时先查项目框架版本、组件库、路由与主题约定。将业务数据作为 props 传入，让事件回到项目已有的状态管理。按项目习惯处理加载、错误、权限与重复提交。验证构建和主操作，并检查 Tailwind 生成的样式。正式页面需要原生实现时，不要用嵌入预览替代。标准三文件交付保持不变。

## 首次体验

直接进入在线工作室可试三版球场预约，手机用上方标签切换。各版的选择独立，应用只带走设计。先在主预览选两个时段，再对比并应用另一版，可验证原选择仍在。指定场景或编号的链接直接打开编辑器。离线启动时点「对比方案」即可比较。

工作室「引用方案」、图鉴「引用指令」和设计案例默认使用「通用 AI」。无需安装，复制后附上自己的页面要求，粘贴到支持文本输入的 AI 对话里。发送前请核对原始需求和自定义文案，移除敏感信息。

若助手支持安装 Skill，可在「安装 Skill」中查看安装示例。安装后按助手的调用方式切换到「Skill · $」或「Skill · /」。文件读写、图片识别和执行能力取决于助手及其权限。

## 分享效果

- 打开「对比方案」，点「复制对比链接」。链接保留最多三套预设的排列、场景、组件和流程选项。离线复制会指向公开工作室，接收方需联网。仅有一个选项时用主页面的分享功能。
- 点「分享图片」，选择 1080 × 1440 方案卡片或两倍尺寸的整页效果图。卡片展示首屏节选与设计参数。整页面向手机 390px 或桌面 1280px 的基础宽度。使用内置原型的初始状态，保留手动样式和配色，不保留操作进度。先核对预览再下载。
- 默认使用示例文案。启用「包含自定义文案」后自行核对品牌、标题和说明。渲染在本机完成。图片导出已在桌面 Chromium 验证，其他浏览器不支持时可导出 HTML 后自行截图。
