# 前期概念设计 SOP

这是一套面向实体产品前期概念设计的工作流。它覆盖从产品定义、研究和结构边界，到概念、草图、AI 生图与 CMF、概念评审及复盘，共五层和 12 个 SOP 节点。

当前版本为 **v1.1.0**。新增可独立调用的 [实物产品概念设计 Skill](skills/product-concept-design/SKILL.md)，内含 10 种风格规范、公开获奖案例和多风格灰模与 CMF 对照流程。

## 开始使用

1. 在浏览器打开 [index.html](index.html)，查看五层流程图并展开节点。
2. 按当前项目填写 [项目定义](project-definition.md)，确定定位、竞品、家族语言、审美优先级、工程边界及选型门槛。
3. 从 [任务调度](skills/id-dispatch/SKILL.md) 选择本轮路线。已有获选草图时，可直接进入 [AI 生图与 CMF](skills/id-image-cmf/SKILL.md)。
4. 用 [交接卡](templates/handoff.md) 记录输入版本和可改范围，用 [评审模板](templates/concept-review.md) 记录对照证据与选型决定。

## 多风格概念设计

将 [product-concept-design 目录](skills/product-concept-design) 连同 `references/` 一起加入 Agent 的技能目录。指定品类和使用场景，并提供要保留的尺寸、接口或参考图。可以指定一个风格，也可以用同一份 brief 比较多个风格。

> 使用 `$product-concept-design`，为家用清洁设备设计三个风格方向。保留原有对接和维护空间，分别生成同视角灰模与 CMF 图，指出轮廓和分件差异。

在 SOP 中可从 [工业设计概念](skills/id-concept/SKILL.md) 调用风格规范，再通过 [AI 生图与 CMF](skills/id-image-cmf/SKILL.md) 完成同条件对照。风格规范可通过文档中的公开项目链接查看案例。

## Skill 维护

各节点的输入、执行、交付和验收规则在各自的 `SKILL.md` 中维护。可按需将 `skills/` 下的单个节点目录加入 Codex 的技能目录。更新规则时同步检查 HTML 中的对应说明；涉及交接字段时核对下游节点和评审模板。

参阅 [版本更新说明](CHANGELOG.md)。
