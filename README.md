# Science Illustration Pipeline · 科普插画工作流

[![Validate Skill](https://github.com/LanqiaoHai/science-illustration-pipeline/actions/workflows/validate.yml/badge.svg)](https://github.com/LanqiaoHai/science-illustration-pipeline/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.1.0-176B72.svg)](CHANGELOG.md)

这不是一个“批量生图提示词”，而是一套从参考风格到可编辑科普出版物的完整工作流。它把人物、风格、色彩、主题、科学证据、逐图审核、内容总表和平台规划放进同一条可追溯主线。

它源自《潜入蓝色现场》真实项目：两张参考图经过多轮生成与返工，最终形成 40 张已选插画、内容与审核工作簿、52 页图文卡版和 88 页阅读母稿。公开版还用“城市热岛现场观测”做了跨题材前向测试，并保留失败图、修复图、逐图科学审核和后续出版规划。

> 当前成熟度：**v1.1.0，经过原项目复盘和一次跨题材前向测试。** 它已经具备可运行的模板、机器校验、失败记录与修复样例，但仍需要更多独立题材与用户反馈。

## 先看懂这一条主线

| 阶段 | 要解决的问题 | 必须留下的产物 | 进入下一阶段的条件 |
|---|---|---|---|
| 1. 定义范围 | 给谁看、讲什么、在哪里发布、哪些权利已获授权 | 项目简报、受众、科学边界、发布路线草案 | 范围和授权可追溯 |
| 2. 建立系统 | 怎样让人物、风格、颜色和主题始终一致 | 视觉圣经、角色锚点、色板、场景矩阵 | 关键不变量写成可检查规则 |
| 3. 小批试制 | 提示词能否真的生成可信画面 | 八段式提示词、1–2 张试制图、提示词台账 | 代表性场景通过硬门槛 |
| 4. 双重审核 | 图好不好看，以及图里发生的事是否科学可信 | G0–G7 视觉审核、逐图科学审核、返工记录 | 硬性缺陷清零，主张有来源和边界 |
| 5. 建立内容总表 | 文案、图片、来源、页码和状态怎样不失控 | 一份可编辑工作簿，作为唯一事实源 | 每页、每图、每条来源都有 ID 和状态 |
| 6. 制作可编辑母版 | 怎样把批准内容变成能继续修改的作品 | PPT/PDF 或其他母版、页码映射、版式规则 | 内容与图片锁定，导入后可复核 |
| 7. 平台适配与交付 | 图文、长图、视频、教学版该如何分流 | 平台规划、裁切/改编规则、导出与复核清单 | 每项都标明已完成、待做或不适用 |

工作不是做完第 3 步就结束。生图只是中段；真正的交付从双重审核、内容总表和可编辑母版开始。

核心入口：[SKILL.md](science-illustration-pipeline/SKILL.md)

## 核心交付物

| 交付物 | 用途 | 直接打开 |
|---|---|---|
| 内容总表工作簿模板 | 管理正文、来源、资产、逐图科学/视觉审核、平台规划和修改记录 | [下载 XLSX 模板](science-illustration-pipeline/assets/templates/content-master-workbook-template.xlsx) |
| 城市热岛已填写工作簿 | 看完整案例怎样填写，而不是只看空表头 | [下载案例 XLSX](evals/urban-heat-island/urban-heat-island-content-master.xlsx) |
| 视觉与提示词系统 | 锁定人物、风格、颜色、主题和可变场景 | [视觉一致性](science-illustration-pipeline/references/visual-consistency-system.md) · [提示词系统](science-illustration-pipeline/references/prompt-system.md) |
| 双重审核方法 | 分开检查视觉缺陷与科学主张 | [视觉审核](science-illustration-pipeline/references/image-review-rubric.md) · [逐图科学审核](science-illustration-pipeline/references/scientific-image-audit.md) |
| 出版与平台路线 | 先规划图文、长图、视频、教学版，再按需生产 | [平台交付规划](science-illustration-pipeline/references/platform-delivery-plan.md) |
| 原项目与前向测试 | 对照真实返工和跨题材验证 | [潜水案例](science-illustration-pipeline/references/project-case-study.md) · [城市热岛案例](evals/urban-heat-island/README.md) |

![内容总表模板核验总览](docs/assets/content-master-template-preview.png)

模板包含 9 个工作表：使用说明、核验总览、内容总表、资料来源、素材索引、逐图科学审核、逐图视觉审核、平台规划和修改记录。CSV 轻量模板仍保留在 [`assets/templates/`](science-illustration-pipeline/assets/templates/) 中。

## 科学审核不是“看起来没问题”

每张图先列出它让读者相信的主张，再逐项核查：

1. 画面里有哪些可验证主张：工具、动作、环境、物理过程、因果暗示和安全边界；
2. 哪些只是装饰，哪些会改变科学理解或行为；
3. 画面证据和配文是否表达同一件事；
4. 用官方方法、标准、原始研究或系统综述为关键主张建立来源 ID；
5. 给出“直接支持、限定支持、冲突或无证据”的关系判断；
6. 图像修复后重跑相关科学门和视觉门，不只检查被点名的一处。

证据分级用于说明来源与主张的关系，而不是给网站声望打分：A 级优先用于方法、标准和安全要求；B 级用于同行评议综述或权威综合；C 级只能作为背景，不能独自支撑重要结论。完整字段和判定规则见 [scientific-image-audit.md](science-illustration-pipeline/references/scientific-image-audit.md)。

## 原项目：潜水员的科考与环保日常

下列两幅插画展示了工作流最关心的内容：人物和色板一致，同时让科考动作、器材、环境与叙事目的保持可核查。图片为本项目案例展示，使用时仍应自行确认发布权利。

| 鱼类样带立体摄像记录 | 珊瑚白化摄影监测 |
|---|---|
| ![鱼类样带立体摄像记录](docs/assets/original-case/37-stereo-video-fish-transect.png) | ![珊瑚白化摄影监测](docs/assets/original-case/39-coral-bleaching-photo-monitoring.png) |

- [完整项目复盘](retrospective/项目复盘与方法论.md)
- [关键决策与返工时间线](retrospective/关键决策与返工时间线.md)
- [公开脱敏对话记录](conversation-archive/完整对话记录_公开脱敏版.md)
- [64 条历史生图提示词](conversation-archive/历史生图提示词_公开脱敏版.md)
- [原项目内容总表与审核清单示例](docs/assets/original-case/潜入蓝色现场_内容总表与审核清单_示例.xlsx)

![原项目内容总表预览](docs/assets/original-case/content-master-preview.png)

![原项目样章页面总览](docs/assets/original-case/sample-pages-overview.webp)

案例保留了水下跑步、击掌、普通铅笔、第三只手、局部过度写实、视角重复、重复用图和卡片文案过短等失败。历史提示词是研究档案，不等于全部推荐用法；被否定的方案在复盘中都有说明。

## 前向测试：城市热岛现场观测

这个案例不再停在“生成三张图”。它现在包含：视觉圣经、场景矩阵、完整提示词、失败与修复图、G0–G7 视觉审核、6 条逐图科学审核、5 条来源、完整内容总表，以及 PPT、图文轮播、长图、短视频、教学版和 Canva/Figma 接续规划。

[打开完整案例](evals/urban-heat-island/README.md) · [下载已填写工作簿](evals/urban-heat-island/urban-heat-island-content-master.xlsx)

![城市热岛绿色屋顶修复版](evals/urban-heat-island/images/03-green-roof-low-angle-v2.png)

第 3 张初稿虽然人物稳定，却出现蓝天、自然绿色和渐变，触发 G5 硬性失败。修复时保留人物、仪器与构图，只重做色板、背景和扁平度；随后重新检查全部视觉门和相关科学主张。

## 平台规划：先决定路线，再决定是否生产

平台规格会变化，发布前要重新核查；Skill 不把临时尺寸写成永久规则。规划阶段先固定内容结构、裁切逻辑和来源呈现，母版批准后再生产具体版本。

| 形式 | 最适合的任务 | 工作流中的处理 |
|---|---|---|
| 可编辑 PPT/PDF | 教学、提案、阅读母稿、后续协作 | 作为母版，先建立页面 ID 与图片框映射 |
| 图文轮播 | 一页一观点、移动端快速阅读 | 从母版裁切，缩短文案但不另造科学事实 |
| 长图/文章 | 连续叙事、章节阅读、来源保留 | 重新组织层级，不只是把卡片竖着拼接 |
| 短视频 | 分镜、旁白、字幕、来源尾卡 | 只在用户确认价值后制作；动效不得制造错误物理 |
| Canva/Figma | 团队协作、品牌组件和人工微调 | 导入批准母版；复核字体、换行、裁切和链接 |

详细规划见 [platform-delivery-plan.md](science-illustration-pipeline/references/platform-delivery-plan.md)。

## 怎样高效协作、少浪费额度

先按“判断难度”和“交互/重复量”分工，而不是把所有工作都交给模型。

| 更适合由 Skill/代理完成 | 更适合由用户完成 |
|---|---|
| 视觉规则抽取、场景覆盖设计、提示词变量系统 | 在 Canva/Figma 中手动对齐、拖放和品牌微调 |
| 科学主张拆分、来源检索、证据匹配和边界判断 | 批量替换已批准图片、重复导出多种尺寸 |
| 逐图失败诊断、修复范围判断、复检门选择 | 平台上传、账户/团队设置、最终发布操作 |
| 内容总表字段设计、ID 映射、状态汇总 | 审美偏好终选、字体授权和品牌资产确认 |
| 母版信息架构、页面类型和裁切规则 | 大量低判断的逐页挪动与最后 1–2 像素微调 |

高消耗检查点设在三处：开始整批生图前、开始完整母版排版前、开始多平台批量导出前。每次先确认样张或结构，再决定是否继续。

## 使用模式

| 模式 | 做什么 | 默认不做什么 |
|---|---|---|
| Plan | 范围、视觉圣经、场景矩阵、提示词、科学与发布规划 | 不自动生图 |
| Produce | 小批生图、双重审核、内容总表和请求的交付物 | 不自动生产所有平台版本 |
| Audit | 审核图片、提示词、内容表或排版 | 不擅自修改 |
| Repair | 定向修复并复检受影响的门 | 不重做未授权部分 |
| Adapt | 将批准母版适配指定平台 | 不无故重开科学与视觉决策 |

## 快速安装与调用

把 [`science-illustration-pipeline/`](science-illustration-pipeline/) 复制到 Codex skills 目录。然后在新任务中调用：

```text
请使用 $science-illustration-pipeline，
为“城市夜行昆虫”建立一个面向 10 岁以上读者的 12 幅科普插画项目。
先使用 Plan 模式，交付视觉圣经、场景矩阵、逐图科学审核方案、
内容总表和平台路线，不要立即生图。
```

只审核已有图片时：

```text
请使用 $science-illustration-pipeline 的 Audit 模式，
检查这组图片的人物、色板、器材、科学主张和重复构图。
不要修改；先建立逐图审核表、来源 ID 和返工优先级。
```

## 验证、隐私与边界

需要 Node.js 18 或更高版本，无第三方依赖：

```bash
node science-illustration-pipeline/scripts/validate_skill.mjs science-illustration-pipeline
```

验证器检查 frontmatter、必需文件、内部链接、CSV 表头、UI 元数据、未完成占位符和常见隐私模式。GitHub Actions 会在 push 和 pull request 时自动运行。成熟度方法见 [evaluation-and-release.md](science-illustration-pipeline/references/evaluation-and-release.md)，当前审查见 [MATURITY_AUDIT.md](MATURITY_AUDIT.md)。

- 私密原始对话通过 `.gitignore` 排除；公开档案已脱敏。
- MIT 许可证覆盖仓库代码和原创文档，不自动授予第三方图片、字体、人物肖像、商标、论文图表或数据集的权利。
- AI 生成不自动等于可无限制商用；发布者仍需检查当地法律、平台 AI 标识和素材授权。
- 科普插画和案例工作簿不是潜水、医疗、工程、屋顶作业或野外调查培训。

## 参与贡献

欢迎提交新的跨题材评测和真实失败案例。请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

## License

[MIT](LICENSE) © 2026 LanqiaoHai
