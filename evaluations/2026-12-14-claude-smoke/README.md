# Claude Code 客户端冒烟检查

日期：2026-12-14。这是安装和发现检查，不是新的独立质量盲测，也没有生成规格输出。

使用临时目录中安装的官方 `@anthropic-ai/claude-code@2.1.346`，将 v0.1.4 Skill 完整复制到新项目 `.claude/skills/frontend-design-spec/`。输入复用 [字号任务](../2026-12-14-font-size/input.md) 与 [现有样式](../2026-12-14-font-size/reader.css)。

调用为 `/frontend-design-spec`，只允许 Read / Glob / Grep / Skill，禁止写入和运行命令，使用 `--permission-mode dontAsk`、`--no-session-persistence`、项目级 settings 和空 MCP 配置。第二次启动关闭自定义 hooks；没有改全局配置或登录凭据。

第一次启用 `--restricted`，初始化列表没有本 Skill；第二次去掉此开关后，初始化列表出现 `frontend-design-spec`。两次生成都返回 `Not logged in · Please run /login`，退出码 1。`auth status` 曾给出 loggedIn=true，但它不能证明模型生成可用。

[观测摘要](observation.json) 只保留必要状态与指纹。完整初始化日志包含本机其他配置和标识，留在本次临时测试目录，未放进发行包。没有改写旧 Codex 评估或伪造生成输出。结论：名称发现通过，生成受认证阻断，仍待有效登录后复测。
