# 外部意图盲测

取 Google Research [Schema-Guided Dialogue](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue) 的 [dev 首批](https://raw.githubusercontent.com/google-research-datasets/dstc8-schema-guided-dialogue/master/dev/dialogues_001.json) 和 [test 首批](https://raw.githubusercontent.com/google-research-datasets/dstc8-schema-guided-dialogue/master/test/dialogues_001.json)。各下载一份，在仓库根目录运行 `node evaluations/holdout/score.mjs 文件路径`。脚本校验固定文件哈希。仓库不复制原始对话。

每组取全部 128 条对话的用户首句。先按公开标签确定映射，订餐厅对应预约服务，找航班、叫车、找酒店和查音乐缺少对应专用流程，预期要求澄清。预测只传首句，预测结束后才比对每条标签。开发组用于修改规则，测试组事先仅统计类别，冻结规则后一次评分。没有人工评审参与。

| 输入 | 正确数 | 订位识别 | 其他输入得到澄清 |
| --- | --- | --- | --- |
| [开发组，旧版初测](v0.19.0.json) | 111/128 | 13/29 | 98/99 |
| [开发组，修改后重跑](v0.20.0.json) | 123/128 | 24/29 | 99/99 |
| [测试组，修改后首次运行](test-v0.20.0.json) | 120/128 | 26/32 | 94/96 |

测试组仍有 6 条订位和 2 条酒店搜索判断错误。只衡量英文意图分流，且有大量需要澄清的输入。不能推断完整设计质量、中文准确率或真实下单能力。工作室另外展示每个原型的 17 项自动检查结果，人工项不计入。任何一项关键流程失败都应修复。
