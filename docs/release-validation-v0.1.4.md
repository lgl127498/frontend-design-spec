# v0.1.4 本地发行校验

日期：2026-12-14。执行环境：macOS、Node 24.12.0、系统 zip / unzip；无 npm 依赖。结论为本地早期发行准备完成，尚未公开发布。

| 检查 | 结果与范围 |
| --- | --- |
| Skill 结构 | skill-creator 的 quick_validate 通过；此项只验证结构，不证明输出质量 |
| 链接与脚本 | `npm run validate` 通过，覆盖当前 Skill、文档、案例、评估和 JS 语法 |
| 自动化测试 | `npm test` 10 项通过，包括筛选/分页、安装保护、历史证据指纹、发行版本与许可、干净目录入口 |
| 行为资源 | v0.1.4 设计指导正文、模板、UI 元数据与参考资料和 v0.1.3 简单题快照逐字节相同；新增 license 与版本仅位于 frontmatter |
| 历史证据 | 冻结输入、各版快照与原始输出 SHA256 检查通过；未修改历史评估 |
| 源码打包 | 在显式收录的干净临时目录完成校验和测试；不依赖原工作区软链接或旧 dist |
| 解压复验 | 两个 ZIP 逐文件字节一致；独立 Skill 的资源链接可用；源码解压后再次校验与测试通过 |
| 干净项目安装 | 从解压源码分别安装到 Codex / Claude 布局，重复安装返回 already-installed；不同内容的覆盖保护由自动测试验证 |
| 重复构建 | 同一工具链连续构建，核对两个 ZIP 的 SHA256 保持一致；不承诺不同 ZIP 实现的二进制相同 |
| 发行范围 | 独立包包含完整 MIT 许可，署名 linguoliang；源码排除旧小红书产物、第三方 builder、机器配置、依赖和旧发行包 |
| YAML | Skill UI 元数据与 GitHub workflow 均完成本地 YAML 解析；远程 CI 尚未执行 |

最新 ZIP 指纹、文件数与逐文件清单由构建脚本输出到 `dist/frontend-design-spec-v0.1.4-manifest.json`，不在源码中嵌入自身 ZIP 的校验值。

客户端与质量限制：Codex 的生成实测对应 v0.1.3，当前行为资源未变；Claude Code 2.1.346 发现通过，认证阻断生成。没有新的跨模型质量对照、点击收藏数据或本次浏览器回归。详见 [兼容性](compatibility.md)、[简单题评估](../evaluations/2026-12-14-font-size/README.md) 和 [复杂题评估](blind-evaluation-v0.1.md)。
