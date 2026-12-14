# 新需求独立盲测：批量素材上传

最终结论见 [评估与优化报告](../../docs/blind-evaluation-v0.1.md)。当前 Skill 是 0.1.3，本目录保留每轮历史文件，不能将快照误当当前安装源。

## 任务与隔离

需求见 [input.md](input.md)，来源与改写边界见 [sources.md](sources.md)。这是根据公开真实问题改写的需求，不是客户委托或上游问题的复现。

初测前冻结 [原版 Skill](baseline-skill/SKILL.md) 和 [评分表](rubric.md)。独立执行者使用空白上下文，只读取隔离目录的需求与完整 Skill，不提供旧案例、评分表、预期答案或缺陷。主作者负责复核与修改，不代写执行者输出。

随后由另一位独立审阅者只读原需求及输出，先自行判断交接问题。若修改 Skill，再用另一个空白上下文执行者复测。匿名 A/B 审阅不告知原版/修订版对应顺序。

匿名比较发现第一次修订输出仍有新缺口后，再以 0.1.2 进行第三次空白上下文执行。前两轮原始材料分别为 [初测规格](baseline-output.md)、[初测过程](baseline-process.md)、[初测审阅](baseline-review.md)、[复测规格](retest-output.md)、[复测过程](retest-process.md) 与 [匿名比较](anonymous-comparison/review.md)。A 为 0.1.1 输出，B 为 0.1.0 输出；该对应关系未提供给比较者。

第三轮的 [规格](final-output.md)、[过程](final-process.md) 及 [Skill 快照](final-skill/SKILL.md) 同样保留原始字节；输入、各版本入口和规格的标识见 [manifest.json](manifest.json)。验证脚本检查这些标识及匿名文件与原文件的对应关系，防止后续修订覆盖历史材料。

第三轮 [审阅](final-review.md) 发现恢复链问题后，主作者另存 [定点修订稿](reviewed-output.md) 与 [0.1.3 快照](reviewed-skill/SKILL.md)，同一审阅者完成 [回归审阅](reviewed-review.md)。它有既知问题上下文，不计作第四次盲测；原始第三轮产物未修改。

这属于同一模型体系下的上下文隔离测试，不是跨模型、人类用户研究或统计实验。原始输出与评价保留；同题复测用于验证修正，不证明对其他场景普遍有效。

## 冻结标识

- 原始需求 SHA-256：`0407e9a6fa54200b42bcbee0d1ebf1d95a94d4ca6a7e20caa32b69d87b2ce5b2`
- 原版 SKILL.md SHA-256：`dd6b85e3f9f163b377bee3158e820cd2dd14a8cdfe339f51874baa1eecf34ef4`

SHA-256 标识对应文件的字节，不是对设计质量的评分。实际结果将在任务结束时汇入总结报告。
