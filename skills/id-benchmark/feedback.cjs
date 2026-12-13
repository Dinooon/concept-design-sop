// Translate revealed pair votes into reversible, per-axis experiments.
const {stats}=require('./stats.cjs')
const axes=['造型','细节','取用','CMF','综合']
const labels={new:'新版',old:'旧版'}
function feedback(d){
  const totals=stats(d)
  if (!d.id || new Set(d.result.map(r=>r.sample)).size!==10 ||
      d.result.some(r=>!r.style?.trim()||!r.sample||!r.order.every(x=>['old','new'].includes(x))))
    throw Error('样本编号或映射缺失')
  const log=d.result.map(r=>{
    const votes={},next=[]
    for(const k of axes){
      const a=r.review[k]
      votes[k]=a==='左'?r.order[0]:a==='右'?r.order[1]:a
      if(a==='全退') next.push(k+'双退，换构成分支后再比，禁止沿用任一方案作为该项基准')
      if(a==='看不清') next.push(k+'证据不足，先补同部位同视角图')
    }
    const f=labels[votes.造型],t=labels[votes.细节]
    if(f&&t)next.push(f===t?f+'造型与细节共同保留为对照':f+'轮廓冻结，借用'+t+'的局部处理做单变量试验，保留两份父版')
    if(votes.取用==='接近')next.push('复测抓点和离开方向，固定外形及色彩')
    if(votes.CMF==='接近')next.push('固定造型，比较分件配色、光泽和纹理，配同部位近景')
    if(votes.综合==='接近')next.push('保留整案并列，局部优势不升级为整案胜出')
    return {sample:r.sample,style:r.style,order:r.order,votes,note:r.review.note||'',next}
  })
  return {id:d.id,totals,log,missingReasons:log.filter(r=>!r.note.trim()).length}
}
module.exports={feedback}
if(require.main===module){
  const fs=require('node:fs')
  const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8').replace(/^\uFEFF/,''))
  console.log(JSON.stringify(feedback(data),null,2))
}