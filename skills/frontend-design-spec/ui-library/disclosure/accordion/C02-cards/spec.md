# DISCLOSURE-ACCORDION-002 · 多开卡片

同时对照多个问题的答案。展开后页面可能较长。

- 行为要求　默认展示两项，各项独立开合。
- 参数　row 52px，gap 10px。优先映射现有项目的颜色、字体和间距。样件使用 --brand、--ink、--line、--radius 等 CSS 变量。
- 小屏　整行可点，标题换行，展开内容沿页面滚动。
- 接入与验收　替换标题和内容，保证每个按钮只控制自己的面板。用 Enter 或空格检查 aria-expanded 和可见性一致。

[桌面实图](preview.png) · [手机实图](mobile.png) · [独立样件](component.html)

## 修改指令

$frontend-design-spec edit 在当前页面应用所选样式，保留现有数据、权限、筛选、路由和其他区域。
DISCLOSURE-ACCORDION-002 多开卡片。默认展示两项，各项独立开合。
沿用项目设计变量。核对手机布局与键盘操作，更新设计规格、修改指引和预览。
