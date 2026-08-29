# Science Illustration Pipeline · 科普插画工作流

[![Validate Skill](https://github.com/LanqiaoHai/science-illustration-pipeline/actions/workflows/validate.yml/badge.svg)](https://github.com/LanqiaoHai/science-illustration-pipeline/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-176B72.svg)](CHANGELOG.md)

一套把参考风格、系列生图、人物/色彩一致性、科学事实核查、逐图审核、内容总表和可编辑出版物交付连接起来的 Codex Skill。

它源自真实的《潜入蓝色现场》项目：从两张参考图、数轮五图批次和大量返工，逐步发展为 40 张已选插画、内容与审核工作簿、52 页图文卡版和 88 页阅读母稿。公开版同时加入了一个不同题材的“城市热岛现场观测”前向测试，避免只靠原案例自证。

> 当前成熟度：**经过跨题材前向测试的 1.0.0 发布候选**。它具备机器校验、失败记录和修复样例，但仍需要更多独立用户与题材反馈，不能宣称对所有模型和所有科学领域都已成熟。

## 它解决什么问题

- “风格一致”没有被拆成可执行的视觉规则；
- 同一人物在不同画面中换脸、换衣服、换装备或多出肢体；
- 色板只约束人物，却被天空、植物和器材破坏；
- 科考动作、工具和物理环境不可信；
- 生图随机，章节、视角和科学问题覆盖不完整；
- 科普文案没有逐条来源或夸大一张图能证明的结论；
- 图片重复使用、页面映射和审核状态混乱；
- 卡片文案、阅读正文和平台适配混成一个交付物。

## 五种模式

| 模式 | 做什么 | 默认不做什么 |
|---|---|---|
| Plan | 视觉圣经、章节、场景矩阵、提示词和验证计划 | 不自动生图 |
| Produce | 生图、审核、科学写作和可编辑交付 | 不自动制作所有平台版本 |
| Audit | 审核已有提示词、图片、内容表或排版 | 不擅自修改 |
| Repair | 定向修复并复检 | 不重做未授权部分 |
| Adapt | 将批准母版适配指定平台 | 不无故重开科学与视觉决策 |

## 快速安装

把 [`science-illustration-pipeline/`](science-illustration-pipeline/) 复制到 Codex skills 目录。然后在新任务中调用：

```text
请使用 $science-illustration-pipeline，
为“城市夜行昆虫”建立一个面向 10 岁以上读者的 12 幅科普插画项目。
先使用 Plan 模式，不要立即生图。
```

只审核已有图片时：

```text
请使用 $science-illustration-pipeline 的 Audit 模式，
检查这组图片的人物、色板、器材、科学准确性和重复构图。
不要修改，先给逐图证据和返工优先级。
```

## 工作流

```text
范围与授权
  → 视觉圣经与人物/风格/色彩/主题四套锁
  → 章节与场景矩阵
  → 八段式提示词与试制图
  → G0–G7 审核门
  → 科学写作与逐条来源
  → 内容总表和素材/页面映射
  → 可编辑母版
  → 按需平台适配
  → 最终核验与交付
```

核心入口：[SKILL.md](science-illustration-pipeline/SKILL.md)

## 真实案例一：潜水员的科考与环保日常

- [完整项目复盘](retrospective/项目复盘与方法论.md)
- [关键决策与返工时间线](retrospective/关键决策与返工时间线.md)
- [公开脱敏对话记录](conversation-archive/完整对话记录_公开脱敏版.md)
- [从实际工具调用恢复的 64 条生图提示词（原项目 60 条 + 前向测试 4 条）](conversation-archive/历史生图提示词_公开脱敏版.md)

该案例保留了失败过程，包括水下跑步、击掌、普通铅笔、第三只手、局部过度写实、视角重复、重复用图和卡片文案过短。历史提示词不是全部推荐模板；被否定的方案均在复盘中说明。

## 真实案例二：城市热岛前向测试

[查看完整评测、提示词、科学内容和 G0–G7 报告](evals/urban-heat-island/README.md)

![城市热岛三视角验证](evals/urban-heat-island/images/03-green-roof-low-angle-v2.png)

测试中，第 3 张初稿虽然人物稳定，却加入蓝天、自然绿色和渐变，违反色板与扁平规则，因此被 G5 硬性否决；定向修复后才通过。这说明参考图不能替代逐图审核。

## 提示词不是一句“保持一致”

Skill 把提示词拆成八块：用途、参考图角色、风格锚点、精确色板、人物锚点、科学场景、镜头构图、物理与负面约束。以原潜水案例为例，实际使用的核心色值为：

```text
#2538A8  indigo
#3AC0E6  bright cyan
#FBC53B  sunny yellow
#13162B  near-black navy
#FAAF70  peach skin
```

完整方法见 [prompt-system.md](science-illustration-pipeline/references/prompt-system.md)。

## 模板

[`assets/templates/`](science-illustration-pipeline/assets/templates/) 提供：

- 内容总表；
- 场景矩阵；
- 提示词台账；
- 逐图审核清单；
- 最终交付目录。

均为工具中立的 CSV/文本格式，可导入 Excel、Google Sheets、Notion 或脚本。

## 验证

需要 Node.js 18 或更高版本，无第三方依赖：

```bash
node science-illustration-pipeline/scripts/validate_skill.mjs science-illustration-pipeline
```

验证器检查 frontmatter、必需文件、内部链接、CSV 表头、UI 元数据、未完成占位符和公开 Skill 中的常见隐私模式。GitHub Actions 会在 push 和 pull request 时自动运行。

成熟度方法见 [evaluation-and-release.md](science-illustration-pipeline/references/evaluation-and-release.md)，当前审查见 [成熟度审核报告](MATURITY_AUDIT.md)。

## 隐私、版权与科学边界

- 私密原始对话通过 `.gitignore` 排除；公开档案只保留用户与助手可见消息，并替换邮箱、团队名、私人链接和本机路径。
- 本仓库不发布原参考图或《潜入蓝色现场》的最终插画二进制。
- MIT 许可证覆盖本仓库代码和原创文档，不自动授予第三方图片、字体、人物肖像、商标、论文图表或数据集的权利。
- AI 生成不自动等于可无限制商用；发布者仍需检查当地法律、平台 AI 标识和素材授权。
- 科普插画不是潜水、医疗、工程或野外作业培训。

## 参与贡献

欢迎提交新的跨题材评测和真实失败案例。请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

## License

[MIT](LICENSE) © 2026 LanqiaoHai
