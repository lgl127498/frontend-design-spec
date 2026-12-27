# 安装与调用兼容性

v0.30.0 在 macOS、Node.js 24.12.0 的空项目中实测 `npx skills@1.12.2 add lgl127498/frontend-design-spec -p`。CLI 选择了 Codex 项目目录，锁文件指向仓库的 `skills/frontend-design-spec/SKILL.md`。核对 580 个文件与发布版本一致，运行 `node .agents/skills/frontend-design-spec/scripts/find-ui.mjs FX24 --reply --caps=link` 可取回拖拽排序示例。此次验证范围为安装与查找，其他宿主的模型执行情况单独记录。

2026-12-15 在 macOS、Node.js 24.12.0 下实测 Skills CLI 1.11.0 从公开仓库分别安装到两个空项目。Codex 与 Claude Code 目录均包含完整图鉴。该测试验证文件安装，模型生成验证范围见下表。

v0.6.0 收录 24 类、100 款组件，加入分组浏览和窄屏分类选择。下表的模型生成结果属于旧版本。新版在本地验证了文件安装和示例预览，尚未单独在新会话验证六种模式。

| 宿主 | 安装布局 | 本地文件安装 | 实际发现与执行 | 当前结论 |
| --- | --- | --- | --- | --- |
| Codex CLI 0.176.0-alpha.10 | 项目 `.agents/skills/frontend-design-spec/` | 复制安装通过；原工作区也提供相对软链接入口 | 独立临时项目中显式 `$frontend-design-spec` 调用、发现、读取和生成通过 | 此版本显式调用已实测；未测试自然语言自动触发 |
| Claude Code 2.1.346 | 项目 `.claude/skills/frontend-design-spec/` | 临时项目复制、重复安装及保护已有内容通过 | v0.1.4 初始化事件列出本 Skill；生成返回 `Not logged in · Please run /login`，退出 1 | 发现通过，生成未验证；不标记整体兼容通过 |
| Cursor | 尚未提供专用安装入口 | 未测 | 未在 PATH 或 `/Applications/Cursor.app` 常见位置检测到入口 | 不作兼容承诺 |

Codex 调用在隔离临时目录中进行，使用 `--ignore-user-config --ephemeral --sandbox read-only --skip-git-repo-check`；无模型覆写，没有创建持久 Skill 服务，也没有修改全局信任。CLI 启动期间出现模型列表超时等宿主警告，但最终 turn 正常结束、退出码 0，不能将这些警告归因为 Skill 故障。调用只使用当前任务文件与 Skill 中的必要资源，所观察到的文件读取命令在当前目录内。

本次是显式名称定位后执行，不据此推断所有客户端版本、自然语言自动触发或所有模型配置均可用。执行模型需要宿主已有的有效访问；“Skill 不要常驻服务”不等于模型无需运行或无需访问服务。

Claude Code 从官方 npm registry 安装到临时目录，未全局安装；只给读取和 Skill 工具、禁用自定义 hooks 和额外 MCP，未改账号配置。`auth status` 的已登录标志与实际生成结果不一致，以实际结果为准，未继续处理凭据或登录。见 [第二客户端记录](../evaluations/2026-12-14-claude-smoke/README.md)。Codex 的运行证据对应 v0.1.3，v0.1.4 行为资源未变。

## v0.6.0 展示验证矩阵

展示方式取决于宿主提供的文件、媒体和预览工具。Skill 使用宿主明确声明的能力选择候选通道，不探测实际客户端版本或读取渲染结果。JSON 和 Markdown 输出测试不能代替真实客户端验收。

| 环境 | 证据 | 尚需验证 |
| --- | --- | --- |
| Chromium 本地文件 | 1440、1024、768、390、320px 下检查图鉴、双款独立预览、切换、复制降级。100 个样件逐项检查嵌入标识。 | 真实手机触控和其他浏览器 |
| 本地 HTTP 子路径 | 入口转发、图片直链、比较顺序、设备恢复和分享内容 | 公网站点访问 |
| 纯文字及 Markdown | Node 测试检验多个通道的选择、图片引用、无站点时退回文字 | 各终端是否渲染内嵌图 |
| Codex Desktop / CLI | 项目入口、命令和离线资源通过本地检查 | 独立新对话、图片最终显示与后续追问 |
| Claude / Claude Code | 已验证本地 Claude Code 项目目录安装 | 上传包、附件和交互预览实测 |
| ChatGPT / Gemini / Kimi / Cursor 等 | 准备了 PNG、HTML 和文字交付路径 | 各产品的安装、执行权限、附件可见性和交互支持均待实测 |

按[复测表](releases/v0.6.0.md)记录产品、版本、设备、实际触发、返回通道、图片可见性和交互结果。未在这些产品上创建公开资源。

## 本地安装

```bash
node scripts/install-skill.mjs --client codex --project /绝对/项目路径
node scripts/install-skill.mjs --client claude --project /绝对/项目路径
```

只支持已存在的项目目录，复制整份 Skill；已装相同内容返回 already-installed，已有不同内容时拒绝覆盖。该脚本是可选安装辅助，不是 Skill 的运行依赖。

Codex 使用 `$frontend-design-spec`；Claude Code 按官方文档使用 `/frontend-design-spec`。若宿主未发现，可以显式要求读取安装目录下的 SKILL.md 后执行；这属于路径调用，不冒充已验证自动发现。

## 核对来源

- [OpenAI：Build skills](https://learn.chatgpt.com/docs/build-skills)：Skill 结构、仓库 `.agents/skills` 发现、显式与隐式调用。
- [Claude Code：Extend Claude with skills](https://code.claude.com/docs/en/skills)：项目 `.claude/skills` 与名称调用。文档核对不是客户端运行测试。
