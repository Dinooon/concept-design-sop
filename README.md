# 工业设计概念工作流 · v2.0.0

**[下载最新完整包 · SKILL 与 610 张素材](https://github.com/Dinooon/concept-design-sop/releases/latest/download/concept-design-sop-full.zip)**　｜　[只下载本版图片库](https://github.com/Dinooon/concept-design-sop/releases/download/v2.0.0/design-visual-pack.zip)　｜　[版本说明](https://github.com/Dinooon/concept-design-sop/releases/tag/v2.0.0)

第一次使用或更新时，把完整包解压到新目录。打开 `index.html` 查看流程，打开 `visual-pack/index.html` 离线筛选、放大图片和查看设计要点。将整个文件夹交给能读文件的 Agent。无需 Eagle、账号或 API 密钥。原有项目和个人偏好留在自己的目录，切勿提交进仓库。

### 已通过 Git 下载源码

GitHub 的 Code ZIP 和 git clone 包含 SKILL 与文字索引。图像放在 Releases，避免每次拉取代码都复制图片。更新主分支后，使用 Node.js 18+ 和系统 curl 运行下列命令。Windows 需要 tar.exe，macOS 和 Linux 需要 unzip。安装器先验证校验值再解压，遇到不匹配的本地图库会保留原目录。也可以直接把本版图片库解压到项目根目录，与 skills 同级。

```sh
git pull --ff-only
node skills/id-knowledge-loader/install.cjs
node skills/id-knowledge-loader/gallery.cjs
```

离线可改用 `node skills/id-knowledge-loader/install.cjs /path/to/design-visual-pack.zip`。已包含完整图库时无需重复安装。完整包和独立图包包含相同的 610 张图片，按 ID 去重。449 条案例、54 条专项卡合并为 485 个案例，另有 125 条手动收录的设计观察。图片按已有授权随本版提供，原作权利归各权利人，其他用途请自行确认。部分手动案例没有可公开的原始网址，按卡片编号追溯。

[设计探索与评审](skills/id-design-trace/SKILL.md) · [离线制作说明](skills/id-design-trace/BUILD.md) · [局部技法](skills/id-design-trace/patterns.md)

追溯模式从第一轮登记来源和草图，终评保留所有分支与取舍。可先匿名初选再看推敲，或直接查看过程。旧十组模板仅用于已有基准复测。

供工业设计师和支持本地文件的 Agent 使用。从产品定义、参考转化、造型与操作推敲，到 CMF、匿名评审与复盘。包含 22 个 SKILL、十种风格规范、可离线读取的文本知识库和零依赖 Node.js 工具。

[上一版 v1.4.0](https://github.com/Dinooon/concept-design-sop/releases/tag/v1.4.0) · [流程入口](skills/id-dispatch/SKILL.md) · [知识库](knowledge/guide.md) · [盲评页生成说明](skills/id-benchmark/BUILD.md) · [更新记录](CHANGELOG.md)

## 让 Agent 跑第一个项目

1. 下载发行包并完整解压，或克隆此仓库。在 Agent 中打开解压后的工作区，保持 `skills/`、`knowledge/` 和 `templates/` 同级。根目录的 `index.html` 可在浏览器本地查看。
2. 把产品简报和可以使用的参考图放在自己的项目目录。可先填写[产品定义](project-definition.md)。不要把私人素材或评分提交到公共仓库。
3. 将下面的任务交给可以读文件的 Agent。更换品类、约束和授权范围即可复用。

> 请从 skills/id-dispatch/SKILL.md 开始，读取 PORTABLE.md。为室内家用洗拖基站探索十种风格。保留现款包装、回充口与坡道空间，双水箱便于日常维护，控制额外成本。缺少尺寸时以现款外廓进行概念初筛，明确待核项。先列出缺失的关键输入及建议假设，等我确认。按动作、整机、跨界、细节与材料分别取证。每案列出灵感出处、借用关系、主动改变的部位和相似风险。首轮方向由我决策。获准后给出看清机顶的整机效果图、正侧顶视图、三套整机配色及材质板。按 skills/id-design-trace/BUILD.md 制作探索与终评页，保留每轮方案、淘汰依据和来源图。没有生图工具时交付生成简报并标出缺图。

只想试一次时可先选一个方向。旧版十组盲评构建器需要两版各十张六格图和四张材质板。仓库不含绘图模型、付费服务、私人 Eagle 数据库或个人偏好。生图效果受模型、参考资料、随机性和人工筛选影响。相同流程不能保证复现相同图像。工程尺寸、工艺、专利与量产结论需要另行验证。

## 验证离线环境

安装 Node.js 18 或更高版本，在仓库根目录运行。无需 npm 安装或 Eagle。

```sh
node tests/check.cjs
node skills/id-dispatch/route.cjs create
node skills/id-knowledge-loader/loader.cjs auto --role=cross 折叠
node skills/id-knowledge-loader/loader.cjs auto --role=detail 抓握 提手
node skills/id-knowledge-loader/loader.cjs auto --role=cmf 光泽 木纹
```

`route.cjs` 输出执行顺序，各阶段由 Agent 执行。未安装 Node 时可以直接读取 Markdown 和 JSON，自动构建与统计需要 Node。可选的本地 Eagle 映射和图包设置见 [PORTABLE.md](PORTABLE.md)。知识库包含 449 条案例索引、125 条方法观察和 54 条专项灵感，部分来源重叠，按 ID 合并使用。

## 如何根据盲评继续改进

探索页使用 [记录与复核](skills/id-design-trace/BUILD.md) 的 feedback.cjs 和 carry.cjs。仅旧版十组双案使用下列命令。原始草稿只保留意见，未揭晓数据不计算胜负。推荐将评审文件置于 `local-data/` 内。

```sh
node skills/id-benchmark/feedback.cjs local-data/review.json
node skills/id-aesthetic-memory/collect.cjs local-data/review.json
```

逐项选择父版。造型与细节分属不同胜者时，先固定轮廓，只调整一处局部。两案都退回时重新发散。取用和 CMF 接近时检查是否固定了被测变量，再决定复测。没有文字说明时不猜原因。详见[分支优化](skills/id-hill-climbing/SKILL.md)和[评审记录](templates/concept-review.md)。

知识卡中的外部链接用于出处核查，使用原作前请确认授权。对外分享盲评 HTML 前请核对其中内嵌的图片、链接和项目资料。
