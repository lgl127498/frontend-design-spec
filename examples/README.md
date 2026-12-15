# 完整交付示例

[声场计划](04-live-set/PREVIEW.html) 提供[设计规格](04-live-set/DESIGN.md)和[修改指引](04-live-set/GUIDE.md)。[直接试用](https://lgl127498.github.io/frontend-design-spec/demo/PREVIEW.html)。使用合成的活动报名需求，按当前 Skill 制作并复测。

## 三个早期本地验证案例

所有输入为本项目构造的合成任务。规格由主作者按本 Skill 手动执行流程编写，原型为按规格实现的验证夹具；没有独立模型盲测。浏览器测试覆盖确定性行为，不能据此证明所有模型都会产出相同结果。

| 案例 | 输入 | 规格 | 原型 | 验证重点 |
| --- | --- | --- | --- | --- |
| 移动端登录组件 | [需求](01-login/input.md) | [规格](01-login/spec.md) | [打开](01-login/index.html) | 校验、忙状态、失败恢复、触控与焦点 |
| 订单管理页面 | [需求](02-orders/input.md) | [规格](02-orders/spec.md) | [打开](02-orders/index.html) | 搜索、筛选、分页、选中范围、无结果 |
| 已有设置页改进 | [需求](03-settings/input.md) | [规格](03-settings/spec.md) | [打开](03-settings/index.html) | token 复用、未保存、错误重试、离开确认 |

最终证据及边界见 [验证报告](../docs/validation-v0.1.md)。模拟服务无需联网；登录不验证真实账号，订单只读取夹具，设置只在当前内存会话保存。
