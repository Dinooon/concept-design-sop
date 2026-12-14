# 离线设计评审

在本技能目录使用 Node.js 18+。将 [示例](example.json) 复制为项目目录下的 trace.json，放入真实图片并替换文案。只使用项目内相对路径。所有图像内嵌，可离线打开。已有目标文件不会覆盖。

```sh
node build.cjs ./project ./round1.html
node feedback.cjs ./project ./review.json
```

- id 用字母数字、短横线或下划线。组内节点按时间排列。parents 只填已出现的编号。refs 指向 sources。stage 控制展示分段，status 说明暂缓、探索或待审。show 为 true 才参与匿名初选。phase 为「探索」或「终评」。
- image 用 PNG、JPEG、WebP 文件名。草图板可用 {"file":"sheet.png","grid":[3,2,0]}，依次为列数、行数、从零开始的格号，按行排列，使用等大正方格。extra 是补充图片数组。失败稿用 missing 说明。各组 benchmarks 可放 name、image、difference、limit，限揭晓后展示。
- 终评送审节点另加 authorization、独立 image、views 正侧顶三图、detail 局部、cmf 至少三组。各组给 intent、part、finish、ref、image 整机、board 材质板、close 同部位近景。ref 也登记在节点 refs 中。匿名阶段图面不得有名称、编号映射或水印。检查图片语义、视角漂移、远近比例和装配关系需人工复核。
- 终评沿用历史稿，不删失败支。匿名首选锁定后进入复核，复核可多选前稿、全退或看不清。草稿用于备份，不进入偏好统计。导出复核结果后应与对应版本的项目目录一起保留。浏览器状态按内容摘要区分，换机或重建请保留旧页和导出文件。
- 构建器校验结构和内容关联，无法核实授权文字、图中尺寸或材料真实性。建议在评审机检查图像载入、放大、初选锁定、编号映射与反馈导出。

## 从探索保留到终评

运行 `node carry.cjs ./project ./review.json next-02`。校验映射后，在项目中生成 next-02.draft.json，保留前稿、暂缓稿、来源及初选和复核意见。复制项目文件夹作为下一轮，在副本中用草案替换 trace.json，原轮保持不变。旧稿不再匿名送审。根据用户实际授权新增节点，指向保留的父稿，给本轮候选设置 show。正式终评再设 phase 为「终评」。重建后可在揭晓区查看历次选择。该命令不推断审批结论。
