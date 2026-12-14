# 产品设计流程 · 可迁移版

把整个文件夹解压，交给 Agent 从 skills/id-dispatch/SKILL.md 开始。安装器若只支持单项技能，请把项目目录保留在工作区，供各技能按相对路径读取。Agent 需要文件读取能力；自动检索与检查使用 Node.js 18+，无需 npm 安装。无法运行代码时可以直接读知识卡片。生成图片仍需要 Agent 自己的生图工具。

## 资源

v2.0.0 完整 ZIP 自带 610 张参考图，运行 `node skills/id-knowledge-loader/gallery.cjs` 核对，直接在浏览器打开 visual-pack/index.html。仅下载代码的用户运行 `node skills/id-knowledge-loader/install.cjs` 补齐。自动检索优先使用显式配置的本地图库，其次使用随包图像。严格 B 组只读文字。

- 默认包含通用工作流、十种风格方法和文本库。个人偏好、原始图库和历史方案不随包分发。来源 URL 仅供核查，断网可读本地文本。
- 把可选包中的 visual-pack 目录解压到本文件旁，保留 manifest.json 和图像文件；也可把 DESIGN_VISUAL_PACK 指向该目录。可选图包仅用于获授权范围内的本地参考，未确认再分发权限前不要公开上传。
- 如需 Eagle，配置 EAGLE_LIBRARY_PATH 指向当前图库根，DESIGN_EAGLE_MAP 指向本机来源 ID 映射。其他电脑不要复用不同图库的内部 ID。基于导出索引生成映射。程序只读取图片，不改图库。原图及个人偏好与通用库分开存储。
- 提供偏好必须单独明确指定文件给 Agent，默认不读取。运行个人评审导入见 skills/id-innovation/preferences.md。对照模式禁用本地偏好。

## 运行

从当前目录执行：

```
node skills/id-knowledge-loader/loader.cjs auto 提携 握持
node skills/id-knowledge-loader/test.cjs
```

输出 level 表示实际使用层级。A 仅流程，B 文本，C 文本加精选图，D 文本加完整 Eagle 检索。auto 从 D 到 A 逐级尝试，C 或 D 单次只检索匹配图片。测试指定严格模式时缺图抛错。全新项目把设计机会、来源 ID、实际加载层级与验证限制写在交接记录里。

## 从本地新案例提炼

```
node skills/id-knowledge-loader/distill.cjs my-index.json local-data/staging local-data/map.json
node skills/id-knowledge-loader/pack.cjs knowledge local-data/visual-pack "<library-root>" local-data/map.json
```

导出索引为数组，每条包含 id（本机图号）、name、url（公开项目页）、kind、status、style、form、tech、detail、feature、test。form 对应 methods.json。kind 为待复核的条目、缺证据或缺来源条目进入 pending。相同 URL 合并。tech 和 feature 需为看图复核过的描述；不要写公司机密。自动提炼把已复核的技法、动作和适用检查组成方法条目，不自行臆测图像含义。人工核对新增记录、原有锚点完整性及授权后再替换 knowledge 中的 cases.json、patterns.json，运行自测。anchors.json 记录保留的视觉基准，新增案例不会自动增大图包。


## 跨品类迁移与盲评

transfer.json 收录 125 条观察，115 张有来源字段，按原网址去重为 88 组，另有 10 张缺少来源。原出处在本机保留，family 为网址摘要，同页不重复计数，跨页也可能同款。方法库和公开来源索引采用独立口径。
按任务查询，例如 node skills/id-knowledge-loader/loader.cjs B 抓握 环柄 。命中后用 form 找 methods 的构形动作，用 detail 找使用条件。style 对应 styles 中的通用迁移建议。appearance 为从图观察的配色印象，不代表材料、色号或真实工艺。样件确认前保留假设标签。新增内容放在独立文件，重建 cases 与 patterns 时保留它。导出排除本机映射，获准公开的图片仅随独立图包及完整发行包提供。

## 按用途组合灵感

用 id-knowledge-loader 目录中的 loader.cjs，默认 mix 混合相关命中。精查示例为 `node loader.cjs B --role=cross 折叠 开合`。可把 cross 换为 core（整机）、detail（细节）、cmf（配色材质）、method（方法观察）。参数按空格分词，按命中词数排序。先查目标风格，再单独按动作查专项，避免只用风格标签。无 Node 时读 knowledge/inspiration.json 的 scope、signal 和 use。与 cases.json 相同 ID 以专项卡为准，不能重复计数。跨界、细节及 CMF 均不得当成整机风格标杆。
只有已确认图像可用才记为读图。严格 C/D 不足时记录缺项，不能跨组补图。保留人工复核入口。已审核的专项卡写入 inspiration.json，保留来源和可见要点，原图与本机映射另存。

除严格 A 组外，在生成前分别查目标风格、跨品类原理和同动作细节。每案优先选 2–3 个核心审美案例、1–2 个跨界来源、2–3 个细节来源，涉及 CMF 时同时找材质关系，总共不超过 8 个独立来源。数量是目标，缺项记录原因，禁止用弱相关案例凑数。一个来源只计一次。
核心案例限定比例和风格。跨界只迁移一个原理，细节只迁移可定位的操作关系。CMF 图提供色彩与质感线索，仍需对应材质近景。分别写出来源、看见的关系、要改的位置、不可照搬处和失败条件。遮去颜色对比轮廓、分缝、操作件，若组合仍像某一参考则重构再送审。

## 分支测试与评审
从 skills/id-dispatch 运行 node route.cjs compare 获取路由。知识检索支持横向技法标签。用 id-hill-climbing/branches.cjs 评审同父版本，用 id-benchmark/stats.cjs 汇总十组匿名新旧对照。个人评审只保存在单独的本地目录。

## 探索与评审
参考 [设计探索记录](skills/id-design-trace/SKILL.md)。交付自包含 HTML，另存私有 trace.json、所有稿件、生成输入和导出结果。
