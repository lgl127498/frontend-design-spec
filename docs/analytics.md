# 查看项目和图鉴的使用情况

[统计与隐私](https://tomorrow-wksp.github.io/stats.html) 展示公开数据，也可在本机关闭统计。管理者可查看 [GitHub 仓库访问量](https://github.com/lgl127498/frontend-design-spec/graphs/traffic)。这与体验站的访问量分开计算。

## GitHub 每日记录

[定时任务](https://github.com/lgl127498/frontend-design-spec/actions/workflows/project-stats.yml) 计划于每日 UTC 16:17 运行，在 [metrics 分支](https://github.com/lgl127498/frontend-design-spec/blob/metrics/daily.json) 存储 UTC 日期、Star、Fork、Skill 安装包数量和下载总量。同一天重复采样更新该行。较上期为两次快照的差，可能为负数。没有记录的日期不补零。

下载量取自公开发布的所有 `-skill.zip` 文件的 `download_count`。校验下载和重复下载会计入。Git 克隆、命令行安装和实际启用人数无法用此值推算。网站的下载入口点击与文件下载分开计算。

## 体验站

从[统计与隐私](https://tomorrow-wksp.github.io/stats.html) 打开 GoatCounter。两个站点共用后台，跨站访客估算可能有误差。只统计启用后的活动。

- **网站访问**看 Totals，确认显示 excluding events。若使用新账号，在 Configure dashboard layout 中打开 Total site pageviews 的齿轮，勾选 Exclude events 并保存，避免把操作次数加进访问量。
- **页面和操作**看 Pages。`/home` 和 `/motion` 分别表示首页和交互动效库。访问期间，每页每款动效首次点按演示、使用操作键或重播记一次 `try/FX33` 这类事件。剪贴板写入成功记为 `copy/FX33`，手动复制无法统计。路径 `/gallery`、`/studio`、`/cases`、`/workspace` 分别对应图鉴、设计页、案例和组合样页。带 event 标记的行是操作，可用下表前缀筛选。例如 `like/M04` 表示为 M04 点赞。
- **推广来源**看 Top referrers 和 Campaigns。渠道标签只标记带有推广参数的页面访问和该页操作。

| 事件前缀 | 统计口径 |
| --- | --- |
| `view/` | 每次打开页面，每款实图或交互预览至少一半可见并停留 800 毫秒后记一次 |
| `try/` | 交互预览满足相同可见条件，每次打开页面每款最多一次，包括引导示例 |
| `like/`、`unlike/` | 点赞和取消次数 |
| `save/`、`unsave/` | 收藏和取消次数 |
| `copy/` | 浏览器确认复制成功的提示词，按组件编号或页面分组。手动复制及失败不计 |
| `install/`、`installCopy/` | 点击安装入口、成功复制安装面板内容 |
| `switch/directions-bean/2` | 切换到巧克力的第二版设计。三组设计分别用 `bean`、`post`、`tide`，序号为 1 到 3，重复点击当前项不计 |
| `github/` | 前往仓库的点击。比如 `github/motion/after-copy` 来自复制成功后的链接，`github/motion` 来自普通入口，每次点击只计一次 |
| `release/`、`skills/` | 点击发行页或 Skills 目录链接 |

可在 Pages 中对照 `/directions-bean`、`copy/directions-bean` 及 `github/directions-bean/after-copy`。这些是各自的总次数，无法串联到个人。仓库点击不代表新增 Star，目录点击和命令复制也不代表真实安装。以 GitHub 每日记录和 [Skills 目录](https://skills.sh/lgl127498/frontend-design-spec/frontend-design-spec) 的公开统计分别核对。局部精修和整页对照保留外链，不加载统计。

点赞和收藏保存在当前浏览器，清除数据或跨设备后不会同步。统计事件反映操作次数，不能用于精确计算当前点赞人数。用户可以在统计页关闭或重新开启本机统计。两站的偏好分别保存。浏览器开启 DNT 或 GPC、禁用本地存储、自动化环境及离线 Skill 都不发送事件。网络异常、拦截器或服务商去重可能引起少计。

仅接受四个渠道标签。推广时请复制[各平台对应链接](https://tomorrow-wksp.github.io/stats.html#channels)。未提供标签时只匹配四个平台的来源域名，其他外部来源统一归类为 other。不会提交原始网址、搜索词、提示词、截图或 CSS。请求会让统计服务看到 IP 和浏览器信息，详见 [访问会话估算](https://www.goatcounter.com/help/sessions)。页面中没有 API 密钥。

## 维护

在 `scripts/ui/traffic-config.json` 的 `account` 填入自有 GoatCounter 站点子域名的账号部分。留空即可关闭。运行 `npm run site:build` 并部署生成的静态文件。域名仅允许正式的两个 GitHub Pages 地址。组件独立文件、导出原型和第三方部署副本不发送统计。用 `python3 scripts/ui/verify-traffic.py` 测试，所有统计请求均由本地模拟接收。统计页自身不计入流量。
