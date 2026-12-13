// Node 18+ . Scores are explicit visual judgments, never inferred from file order.
const axes=['造型美感','设计秩序','辨识度','细节完成度','CMF','操作可读性','风格一致','家居适配','视觉竞争力']
const weights=[20,15,15,12,12,10,6,5,5]
function score(v){
 if(!Array.isArray(v)||v.length!==9||v.some(x=>!Number.isInteger(x)||x<1||x>10))throw Error('Nine ratings 1–10 required')
 return Math.round(v.reduce((s,x,i)=>s+x*weights[i],0))/10
}
function run(rows){
 let best=null
 return rows.map(({v,parent,gate,note},i)=>{
  if(parent!==best||!note||!['待核','风险','冲突','通过'].includes(gate)) throw Error('Check parent, gate and evidence at '+i)
  const total=score(v),delta=best===null?null:+(total-score(rows[best].v)).toFixed(1)
  let action='保留父版'
  if(gate==='冲突')action='淘汰'
  else if(gate==='风险')action='暂停晋级'
  else if(best===null||delta>=2&&v.every((x,k)=>x>=rows[best].v[k]-1)){
   best=i; action=i?'暂时领先':'建立基准'
  }
  return {total,delta,action,best}
 })
}
module.exports={axes,weights,run,score}
if(require.main===module){
 const fs=require('node:fs')
 const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8').replace(/^\uFEFF/,''))
 console.log(JSON.stringify(data.map(x=>({style:x.style,steps:run(x.rows)})),null,2))
}