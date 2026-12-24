# Frontend Design Spec 发行流程

[源码仓库](https://github.com/lgl127498/frontend-design-spec) · [版本下载](https://github.com/lgl127498/frontend-design-spec/releases) · [兼容性矩阵](compatibility.md)

## 验证与发布

1. 核对 package.json、Skill、README、CHANGELOG 和对应的发行说明。保留 MIT 许可与 linguoliang 署名。
2. 在干净的源码树运行 `npm run validate`、`npm test`、`npm run ui:verify` 和 `npm run release:build`。浏览器检查需要 Python Playwright 和 Chromium。
3. 检查源码清单与提交内容。仅提交源码包内的文件。保留公开案例与评估，排除用户项目、个人配置、密钥和旧产物。
4. 推送 main，检查 Node.js 18、22、24 三组 GitHub Actions 验证结果。发布时为已验证的提交创建与 package.json 版本一致的 v 前缀标签并推送。
5. 标签触发验证与发布。发布任务校验版本和 ZIP 摘要后创建 GitHub Release。核对公开下载、SHA256SUMS 和逐文件清单。图鉴由 gh-pages 分支根目录发布。更新时将验证过的 site.zip 解压到干净目录，对照旧分支核对增删文件后提交 site 目录内的内容，保留 .nojekyll。核对线上入口、手机交互链接、安装面板和一张原图。

## 发布时使用的文件

运行 `npm run release:build`，在 `dist/` 取得：

- `frontend-design-spec-v0.29.0-source.zip`：完整源码，解压后将顶层文件夹内的内容作为仓库根目录。
- `frontend-design-spec-v0.29.0-skill.zip`：用户直接安装的独立 Skill。
- `frontend-design-spec-v0.29.0-site.zip` 包含交互首页、动效库、内置图鉴、页面工作室、公开报名示例及分享图，解压后可单独部署。
- `frontend-design-spec-v0.29.0-SHA256SUMS.txt`：上述三个 ZIP 的校验值。
- `frontend-design-spec-v0.29.0-manifest.json`：逐文件校验值与构建检查清单。

