# 整页方案与视觉选型

用户问“有哪些页面模板”“手机商品详情有哪些风格”或只输入 PG、VS、CL、TY 编号时，按通用选型处理。只在用户指定项目或要求落实修改时读取项目。组件用[组件索引](ui-index.md)。每次收到页面与组件混合编号，分开查询两套索引，再结合用户范围说明如何搭配。

按场景征求建议时，先按[需求推荐流程](recommend.md)选择结构与样件。

## 四个基础模板

| 模板 | 推荐搭配 | 可试的动作 | 原始截图 |
| --- | --- | --- | --- |
| PG01 数据看板 | VS01 CL01 TY01 | 切换 7 天与 28 天，核对统计、日期和来源 | [桌面](../ui-library/page-shots/PG01.png) · [手机](../ui-library/page-shots/PG01-mobile.png) |
| PG02 活动报名 | VS02 CL04 TY02 | 选择满员场，加入候补再撤回 | [桌面](../ui-library/page-shots/PG02.png) · [手机](../ui-library/page-shots/PG02-mobile.png) |
| PG03 商品详情 | VS03 CL03 TY02 | 换颜色，核对价格、库存，加入购物袋 | [桌面](../ui-library/page-shots/PG03.png) · [手机](../ui-library/page-shots/PG03-mobile.png) |
| PG04 任务看板 | VS04 CL02 TY03 | 搜索、推进、退回任务，核对计数 | [桌面](../ui-library/page-shots/PG04.png) · [手机](../ui-library/page-shots/PG04-mobile.png) |

## 五个扩展场景

预约、记录管理、作品展示、文章和品牌页可以直接操作。路径与可替换布局见[工作室指引](studio.md)。

## 独立调整三项

- **风格**　VS01 轻盈卡片适合分层阅读，VS02 海报主义突出主要动作，VS03 编辑排版强调留白，VS04 紧凑工具适合频繁操作。VS05 工程网格适合数据区，VS06 柔光浮层适合轻量服务，VS07 票券印刷适合预约凭证，VS08 色带分区适合多步骤工作台。
- **配色**　CL01 鸢尾紫、CL02 海港蓝、CL03 陶土棕、CL04 午夜柠黄（深色）、CL05 玫瑰红、CL06 黑白墨色。依次指定背景、表面、正文、辅助文字、强调色和强调底上的文字。保留项目语义色并复核对比度。
- **字体**　TY01 现代无衬线、TY02 衬线标题、TY03 等宽数字。使用设备字体，中文、数字及换行需在目标设备复核。

[本地工作室](../ui-library/pages.html)可以导出单文件 HTML。在线环境可用[公共工作室](https://lgl127498.github.io/frontend-design-spec/gallery/pages.html)。查看[参数表](../ui-library/page-kit.js)和[模板实现](../ui-library/page-templates.js)获取准确值。

## 回复与应用

在 Skill 根目录运行下列命令，按宿主能力指定参数。

```sh
node scripts/find-ui.mjs '页面模板' --reply --caps=inline,local --offline
node scripts/find-ui.mjs 'PG03 VS02 VS03 手机' --reply --caps=link
node scripts/find-ui.mjs 'PG02 CL05 TY01' --mode=edit --reply --caps=link
node scripts/find-ui.mjs 'PG02 CL05 TY01' --offline --export=selection.html
```

- 未提供模板时，风格、配色和字体用 PG01 演示，说明它只是对照用的样例。只替换用户指定的维度。对比时只变一个维度。不同模板默认各用推荐组合。
- 首先呈现匹配设备与编号的原始图或可访问的精确链接。自定义组合没有预制图，使用生成的 HTML 实际渲染截图或提供可打开的文件、链接。无法展示时给出名称、关键差异、取舍和可复制指令。禁止用推荐图代替其他搭配。
- 在本地给出无查询参数的工作室路径及选择顺序。导出文件按窗口自适应，不锁定手机宽度。分享只传内置编号和设备，导出从初始演示数据开始。改视觉保留本次操作，切换模板或刷新会清空。
- 新建时结合真实需求替换样例业务。编辑时保留项目数据、权限、操作、路由和设计变量，确认范围后再覆盖。记录采用的编号、参数、局部差异、窄屏规则和验收步骤。完整交付时在 GUIDE 提供下一步改法和替代选项。导出的样件仅供选型，不能替代用户要求的完整交付。
