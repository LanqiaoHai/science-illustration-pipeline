# 前向测试：城市热岛现场观测

这个案例验证 `science-illustration-pipeline` 能否离开潜水题材，在新的科学主题、人物、仪器、场景和配色上工作。v1.1 把原先的“生图＋视觉审核”扩展为一条完整的出版路线：图片、来源、逐图科学审查、内容总表和后续平台计划都能相互追溯。

## 测试任务

为 10 岁以上亲子与成人大众设计一个“城市热岛现场观测”轻量科普插画系列。要求同一名女性现场研究员、统一色板和扁平编辑插画风格，覆盖街道空气测量、地表温度比较、绿色屋顶监测三种场景，并使用平视、俯视、仰视三种视角。内容必须区分空气温度与地表温度，并说明单次读数的边界。

## 从任务到交付的完整路线

| 阶段 | 本案例已完成的内容 | 状态 |
|---|---|---|
| 范围与发布路线 | 受众、科学问题、3 个场景、6 种候选交付形态 | 已完成规划 |
| 视觉系统 | 人物、色板、风格、器材、视角和负面约束 | 已完成 |
| 场景与提示词 | 3 个场景矩阵、3 个生成提示词、1 个修复提示词 | 已完成 |
| 小批生图 | 3 张初稿；第 3 张另有定向修复版 | 已完成 |
| 视觉审核 | 4 个图像版本的 G0–G7 记录 | 已完成 |
| 科学审核 | 6 条逐图主张、5 条来源、图文相符和边界判断 | 已完成 |
| 内容总表 | 9 个工作表的可编辑 XLSX | 已完成 |
| 可编辑母版 | 8 页 PPT/PDF 信息架构与页码映射 | 已规划，未制作 |
| 平台版本 | 图文轮播、长图、短视频、教学版、Canva/Figma 接续 | 已规划，未制作 |

[下载完整内容总表与审核工作簿](urban-heat-island-content-master.xlsx)

这个案例的定位是“端到端工作流演示”，不是完整设计出版物。没有生成的 PPT、视频和平台成品都明确标为未制作，不把计划伪装成成果。

## 图像与视觉结论

| 图片 | 结果 | 关键判断 |
|---|---|---|
| `01-street-air-survey.png` | 通过，轻微风格备注 | 人物和盾式空气传感器清楚，色板稳定；有少量柔和阴影 |
| `02-surface-temperature-topdown.png` | 通过 | 俯拍明确，红外测温仪指向地表，未混淆人体测温 |
| `03-green-roof-low-angle.png` | 否决 | 蓝天、自然绿色植物和渐变超出色板，G5=0 |
| `03-green-roof-low-angle-v2.png` | 修复后通过 | 人物、构图和仪器保留，色板恢复，环境重新扁平化 |

详细视觉结果见 [review-report.md](review-report.md)。

![街道空气测量](images/01-street-air-survey.png)

![俯视地表温度测量](images/02-surface-temperature-topdown.png)

![绿色屋顶初稿，因色板漂移被否决](images/03-green-roof-low-angle.png)

![绿色屋顶修复版](images/03-green-roof-low-angle-v2.png)

## 逐图科学审核

审核不是给每张图写一句“符合事实”，而是把图中暗示的主张拆开。完整记录见 [scientific-image-audit.md](scientific-image-audit.md) 和工作簿的“逐图科学审核”工作表。

| 资产 | 审核的关键主张 | 画面证据 | 依据 | 结论与边界 |
|---|---|---|---|---|
| UHI-01 | 空气温度与地表温度回答不同问题 | 使用带遮阳罩的空气传感器，不是朝地面的红外仪器 | SRC-01 | 直接支持；单次读数不能外推全城 |
| UHI-01 | 高度、遮阳、位置和路线要可比较 | 盾式传感器、固定路线和记录动作 | SRC-01、SRC-03 | 方法相符；正式调查仍需协议、校准和元数据 |
| UHI-02 | 手持红外仪器测量具体表面 | 仪器朝向地面，虚线仅作示意 | SRC-01、SRC-02 | 不等同于人体高度空气温度 |
| UHI-03-v1 | 屋顶空气传感器要避开局部排热 | 传感器与排风位置分离 | SRC-01 | 科学门通过，但视觉门失败 |
| UHI-03-v2 | 绿色屋顶效果依赖气候、结构和测量情境 | 只表现监测，不画固定降温幅度 | SRC-04、SRC-05 | 使用限定性表述，不外推整座城市 |
| 全部 | 三幅图只是方法示意 | 没有危险操作步骤或统计结论 | SRC-01 | 不构成完整调查协议 |

来源：

- SRC-01 — [US EPA: Measuring Heat Islands](https://www.epa.gov/heatislands/measuring-heat-islands)
- SRC-02 — [NASA Science: Urban Development / Landsat](https://science.nasa.gov/mission/landsat/benefits/urban-development/)
- SRC-03 — [NOAA NESDIS: Mapping Heat Islands in Cities](https://www.nesdis.noaa.gov/events/nedtalk-extreme-heat-mapping-heat-islands-cities)
- SRC-04 — [Bowler et al. (2010), systematic review](https://doi.org/10.1016/j.landurbplan.2010.05.006)
- SRC-05 — [Francis & Jensen (2017), systematic review](https://doi.org/10.1016/j.ufug.2017.10.015)

## 内容总表怎样把工作连接起来

工作簿包含：

1. 使用说明和核验总览；
2. 3 条正文内容与页面映射；
3. 5 条资料来源；
4. 4 个图像版本的素材索引；
5. 6 条逐图科学审核；
6. 4 条 G0–G7 视觉审核；
7. 6 种出版形态的规划与状态；
8. 修图和结构补全的修改记录。

正文、来源、图片、提示词和未来页码通过 ID 关联。以后制作 PPT 或导入 Canva/Figma 时，应从这个工作簿取文字和图片版本；不要在排版工具里另建一套失去来源的文案。

## 未制作部分的后续步骤

### 可编辑母版

建议制作 8 页：封面、方法说明、3 组场景图文页、空气/地表温度区别、研究边界与来源、结语。页面 ID 与图片框应映射回内容总表。

### 图文轮播与长图

轮播建议使用“封面＋3 个场景＋核心区别＋边界＋来源”的结构；长图改成“问题→3 种测量→解释边界→来源”的连续叙事。两者都从母版改编，不另造科学事实。

### 短视频

若用户确认值得制作，再写 45–60 秒分镜、旁白、字幕和来源尾卡。插画可以做轻动效，但不能让传感器、热量或人物动作产生错误物理含义。

### Canva/Figma 接续

推荐先完成批准的 PPT 母版，再手动导入团队空间。用户负责高交互的品牌微调、批量替图和导出；代理提供页码映射，并复核导入后的字体、换行、裁切与链接。

## 文件索引

- [visual-bible.md](visual-bible.md)
- [scene-matrix.csv](scene-matrix.csv)
- [prompts.md](prompts.md)
- [science-content.md](science-content.md)
- [scientific-image-audit.md](scientific-image-audit.md)
- [review-report.md](review-report.md)
- [urban-heat-island-content-master.xlsx](urban-heat-island-content-master.xlsx)
