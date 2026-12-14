# Frontend Design Spec 贡献说明

先记录可复现的输入、用户期望与当前输出，再决定调整 Skill 或参考资料。优先修正真实遗漏，避免将一个案例偏好写成所有用户必须遵守的规则。

- Skill 唯一维护位置：`skills/frontend-design-spec/`，不要在 `.agents/skills` 中创建第二份副本。
- 增加参考规则时注明适用场景，保持按需读取；不要往入口堆积组件百科。
- 案例保留原始输入、规格、合成原型和验收步骤；截图与运行证据区分作者演示和独立评估。
- 修改后运行 `npm run validate`、`npm test` 和 `npm run release:build`；行为变化按 AC 重跑浏览器。历史评估的输入、版本快照与原始输出保持不变，新评估另建目录。
- 使用 [MIT 许可](LICENSE)，署名 linguoliang。引入第三方文本、素材或代码时核对许可并保留声明。当前尚未公开远程仓库。

## 扩展组件图鉴

1. 在 [index.json](skills/frontend-design-spec/ui-library/index.json) 注册新类别，或直接在对应 variants.json 添加样式。完整编号和短编号保持唯一，已使用的编号不重新分配。每款使用独立子目录。路径以清单所在目录为准。
2. 在 [样件构建脚本](scripts/ui/build.mjs) 对应的渲染函数中实现布局与交互，语义和 CSS 变量随项目适配。为新类别补充图标、接入说明和交互检查。只提交合成示例。生成的 HTML、说明和 catalog.js 不手改。
3. 运行 `npm run ui:build` 同步离线目录、样件、规范和工作台。运行 `npm run ui:capture` 生成截图和对比图，`npm run ui:verify` 核对图鉴。后两步使用开发机已有的 Python Playwright 和 Chromium，普通安装和离线浏览不需要它们。
4. 目视核对每张图和对应样件，检查裁切、字体与触控区域。更新覆盖数量和测试，运行静态校验和发行构建。不要将本地案例或真实业务数据写入通用包。

LGL 标识以 [lgl.svg](skills/frontend-design-spec/assets/lgl.svg) 为源文件。修改后按顺序运行 ui:build、ui:capture 和 ui:verify，更新独立样件、PNG 和预览图。旧工作台参考页的内嵌截图需单独核对。
