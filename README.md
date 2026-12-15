<img src="skills/frontend-design-spec/assets/lgl.svg" alt="LGL" width="64" height="64">

# Frontend Design Spec · v0.6.1

用一句话描述页面，得到可直接打开的交互原型、带样式示例的设计修改指引和可交给开发者的设计规格。

**[在线体验 100 款组件](https://lgl127498.github.io/frontend-design-spec/) · [试用 M04 和 M05 手机弹窗](https://lgl127498.github.io/frontend-design-spec/gallery/?compare=M04,M05&device=mobile&live=1) · [复制安装指令](https://lgl127498.github.io/frontend-design-spec/gallery/?install=1)**

浏览、对比和试用图鉴无需安装。要让 AI 生成自己的设计，请在项目中安装 Skill。它由助手读取，无需额外常驻服务。模型访问取决于宿主账号与配置。

Turn an idea into an interactive HTML preview, an editing guide and a UI specification. [Try the gallery](https://lgl127498.github.io/frontend-design-spec/) without installing anything. MIT © linguoliang.

## 任选一种方式安装

**让 AI 助手安装**　复制下方提示词，粘贴到具备联网和文件写入能力的 Codex 或 Claude Code 项目对话。

```text
请从 https://github.com/lgl127498/frontend-design-spec 将 skills/frontend-design-spec 整个目录安装到当前项目。Codex 放在 .agents/skills/，Claude Code 放在 .claude/skills/。只安装到当前助手对应的目录，遇到已有版本先比较，不覆盖。检查 SKILL.md 和 ui-library/library.html 是否可读，告诉我安装路径和调用示例。
```

**在终端运行一条命令**　在目标项目根目录选择对应命令。需要 Git、npm 和 Node.js 22.20+。以下命令使用 [Skills CLI](https://github.com/vercel-labs/skills) 复制仓库默认分支的当前版本，并跳过确认。已有同名 Skill 时请先备份，或使用下方带冲突保护的源码脚本。

Codex

```bash
npx --yes skills@1.11.0 add lgl127498/frontend-design-spec -s frontend-design-spec -a codex -p --copy -y --no-telemetry
```

Claude Code

```bash
npx --yes skills@1.11.0 add lgl127498/frontend-design-spec -s frontend-design-spec -a claude-code -p --copy -y --no-telemetry
```

**手动安装**　[下载 v0.6.1 安装包](https://github.com/lgl127498/frontend-design-spec/releases/download/v0.6.1/frontend-design-spec-v0.6.1-skill.zip) · [全部文件与校验值](https://github.com/lgl127498/frontend-design-spec/releases/tag/v0.6.1)

解压后把整个 `frontend-design-spec/` 文件夹复制到项目的 `.agents/skills/` 或 `.claude/skills/`。手动安装无需 Node.js。离线浏览时直接打开 `frontend-design-spec/ui-library/library.html`。

## 安装后试一试

新建项目会话，在 Codex 输入以下任一示例。Claude Code 把开头的 `$` 换成 `/`。

```text
$frontend-design-spec 对比 M04 和 M05 的手机效果
```

```text
$frontend-design-spec 为手机端活动报名设计一个表单，支持名额已满时加入候补。
```

若助手没有自动发现 Skill，请指定项目内实际安装的 `frontend-design-spec/SKILL.md` 文件并要求按其执行。两种项目目录均已验证安装，跨宿主生成范围见[兼容性记录](docs/compatibility.md)。

### 从源码安装

使用 Node.js 18+。将示例路径替换成已有项目目录，按宿主选择一条安装命令。

```bash
git clone --branch v0.6.1 --depth 1 https://github.com/lgl127498/frontend-design-spec.git
cd frontend-design-spec
node scripts/install-skill.mjs --client codex --project "/你的项目路径"
# 使用 Claude Code 时改用下行
# node scripts/install-skill.mjs --client claude --project "/你的项目路径"
```

脚本仅复制项目文件，遇到内容不同的旧版本会停止，保留原目录。v0.6.1 已验证两种目录的安装和重复安装。跨宿主生成验证范围请见[兼容性记录](docs/compatibility.md)。

## 看图选择样式

直接问“有哪些组件？”会得到分类与数量。问“导航菜单有哪些样式？”会展示侧边栏、顶部导航、底部导航三组实图。可以按名称、问题或编号查询 24 类、100 款样件。一般选型只参考组件库。若希望针对作品推荐，请指明目标，或接续本次对话里已经确定的页面。只给使用场景时，建议限于所述条件。

[图鉴 HTML 源文件](skills/frontend-design-spec/ui-library/library.html) · [侧栏实图](skills/frontend-design-spec/ui-library/navigation/sidebar/compare.png) · [组合样页源文件](skills/frontend-design-spec/ui-library/workspace.html)

![侧边栏对话图，S01 至 S04](skills/frontend-design-spec/ui-library/navigation/sidebar/chat-desktop-1.png)

在支持内嵌图片的对话里，可以先看带编号的分组实图，再说“放大看 S02”或“对比 S02 和 S04 的手机效果”。每张图最多 4 个画面。相同截图会合并并保留编号。其他客户端按实际能力提供图片附件、独立 HTML、图鉴入口或简短文字。

解压后在浏览器打开 ui-library/library.html。选择两款的“对比”再点“开始对比”，可直接试用并切换桌面与手机。“已选组合”用于跨组件搭配，每类选一款。用“引用指令”选择新建或修改页面。离线时可复制查询指令，站点模式可复制精确链接。

### 导出可分享的对比文件

在源码根目录使用 Node 18+，下列命令依次生成对话草稿、导出一个离线对比文件、构建静态站点。

```bash
node skills/frontend-design-spec/scripts/find-ui.mjs "侧边栏" --caps=inline,local --reply
node skills/frontend-design-spec/scripts/export-preview.mjs compare.html S02 S04
npm run site:build
```

导出器拒绝覆盖同名文件。需要手机默认视图时追加 `--mobile`。已有 PNG、图鉴和导出后的 HTML 都能离线使用。支持网页链接时，可用 `--caps=link` 获取在线样件，追加 `--live` 直接进入交互试用。使用 `--offline` 可关闭在线链接。详见[展示方式](skills/frontend-design-spec/references/display.md)和[站点路径与复测](docs/releases/v0.6.1.md)。

### [完整样式目录与编号](skills/frontend-design-spec/ui-library/CATALOG.md)

| 用途 | 款数 | 包含的分类 |
| --- | ---: | --- |
| 导航与流程 | 32 | 侧边栏、顶部导航、底部导航、页签、面包屑、分页、步骤条 |
| 操作与输入 | 27 | 按钮、输入框、选择器、开关、日期选择、文件上传、筛选栏 |
| 提示与状态 | 21 | 弹窗、提示浮层、消息提示、空状态、加载状态 |
| 信息展示 | 20 | 卡片、数据表格、图表、时间线、手风琴 |

[手机底部导航](skills/frontend-design-spec/ui-library/navigation/bottom/chat-mobile-1.png) · [表单选择器](skills/frontend-design-spec/ui-library/forms/choice/compare.png) · [图表选型](skills/frontend-design-spec/ui-library/data/chart/compare.png)

```text
$frontend-design-spec styles 手机底部导航有哪些样式？
$frontend-design-spec styles 对比 Y01 和 Y02 的手机效果，给我可操作的 HTML
$frontend-design-spec styles 输入框有哪些样式？
$frontend-design-spec styles 左边菜单太占地方，有哪些选择？
$frontend-design-spec full 项目工作台，采用 NAV-SIDEBAR-002、FORM-FILTER-002、DATA-TABLE-003。
$frontend-design-spec edit 把当前侧栏改为 S03，沿用品牌色与原有菜单。
```

完整编号跨会话引用，S2 和 S02 都指 NAV-SIDEBAR-002。索引按词匹配，助手可结合语境判断。可用 `node skills/frontend-design-spec/scripts/find-ui.mjs "侧边栏"` 查询，或直接读取[分类索引](skills/frontend-design-spec/ui-library/index.json)。图鉴与助手引用遵循[选型规则](skills/frontend-design-spec/references/ui-index.md)。[原有工作台样式](skills/frontend-design-spec/assets/style-library.html)继续提供风格与行高对比。

完整页面的 PREVIEW.html 提供设计修改指引和规格的阅读视图。指引从当前页面的问题出发，提供可试用的设计变化。独立样式库用于比较和复制提示词，试用效果由具体作品实现。编辑 Markdown 后可用 `node skills/frontend-design-spec/scripts/embed-docs.mjs <作品目录>` 同步带有快照标记的页面。详见[视觉选型](skills/frontend-design-spec/references/style-selection.md)。

## 交付方式

普通页面或流程默认在 `design-specs/<任务名>/` 生成三个文件。先用浏览器打开 **PREVIEW.html**，用 **GUIDE.md** 从不满意的地方找到设计选项和修改提示词，再用 **DESIGN.md** 核对规则、设计参数和开发验收项。原型默认使用合成数据，直接在本地打开。

| 调用示例 | 输出 |
| --- | --- |
| `$frontend-design-spec 侧边菜单栏` | 对比实际渲染截图、适用情境与修改提示词 |
| `$frontend-design-spec full 设计一页订单管理工作台` | 三份配套文件 |
| `$frontend-design-spec quick 设计一个复制成功的提示` | 小组件默认精简说明与可操作预览 |
| `$frontend-design-spec spec 设计搜索建议列表` | 仅规格，兼容“只输出规格、不写代码” |
| `$frontend-design-spec preview 设计通知中心` | 单个 HTML 预览 |
| `$frontend-design-spec edit 读取 design-specs/orders/，将桌面清单行高改为 48px` | 读取既有设计，按影响同步参数、预览、手册及验收样例 |

这些关键词由宿主助手解释。用户明确的交付要求优先。可选静态检查命令为 `node skills/frontend-design-spec/scripts/check-delivery.mjs design-specs/orders`，其中 orders 要替换为实际目录。检查范围见[交付与修订规则](skills/frontend-design-spec/references/delivery.md)。

## 核心资源与历史验证

- [功能说明](docs/v0.1-product.md)：输入、输出、模式、边界与完成标准。
- [可调用 Skill](skills/frontend-design-spec/SKILL.md)：组件、页面、已有界面三条路径。
- [设计规格模板](skills/frontend-design-spec/assets/design-spec-template.md)：可按任务裁剪。
- [三个验证案例](examples/README.md)：原始需求、规格、原型、验收结果。
- [验证报告](docs/validation-v0.1.md)：明确区分静态检查、浏览器运行与尚未验证的内容。
- [独立盲测与优化](evaluations/2026-12-11-upload/README.md)：同一新需求的三次独立上下文输出、匿名比较及定点回归，保留未经修改的结果。
- [v0.1.3 简单题冷启动](evaluations/2026-12-14-font-size/README.md)：真实 Codex CLI 调用和独立交接审阅。

## 典型调用

```text
组件：设计一个注册弹窗。平台为移动 Web，品牌色沿用项目。
页面：把下面的订单管理需求转成规格，目标是 React，但先不要写代码。
改进：读取现有设置页与 tokens，只改通知设置，保留品牌与信息架构。
```

默认交付包含目标与假设、界面结构、操作流程、适用状态、视觉与响应式规则、可执行验收项。语言跟随调用者；框架、品牌、密度等约束跟随项目。页面默认提供本地原型，生产代码需另行指定。

## 本地运行案例

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

访问 `http://127.0.0.1:4173/examples/`。三个原型只使用合成数据，登录、订单和保存操作均为模拟，不接生产服务。

```bash
node scripts/validate.mjs
node --test tests/*.test.mjs
```

## 构建与许可

v0.1 系列的目标是验证设计规格能否被实现，不承诺某种视觉风格、自动生成生产代码或任意模型下相同输出。v0.1.3 在独立交接审阅后补充异步确认、操作资格一致性、服务能力分支与未知结果恢复链规则。未运行跨模型对照实验，也未声称提高点击或收藏转化。

v0.1.4 加入 MIT 许可和发行工具，设计指导正文、模板与参考资料与已评估的 v0.1.3 保持相同。完整许可见 [LICENSE](LICENSE)，第三方范围见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

```bash
npm run validate
npm test
npm run release:build
```

构建需要 Node 18+ 和系统 `zip` / `unzip`，无 npm 依赖。输出到 `dist/`：独立 Skill ZIP、源码 ZIP、静态站点 ZIP、SHA256SUMS 与逐文件清单。脚本会在临时目录校验源码，解压后重复校验、测试和两种目录安装；固定文件顺序与 ZIP 时间戳，支持相同工具链重复构建。源码 ZIP 仅收录发布清单中的文件。

[发行说明](docs/releases/v0.6.1.md) · [发布步骤与范围](docs/release-preparation.md) · [GitHub Actions](https://github.com/lgl127498/frontend-design-spec/actions)
