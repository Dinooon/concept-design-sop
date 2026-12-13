const {compare}=require('./pair.cjs')
const {run}=require('./evaluate.cjs')
function audit(x){
 if(!x.revealed)throw Error('需使用揭晓后导出的记录')
 const log=x.result.map(r=>{
  const paired=x.schema==='pair-1'
  const order=r.order
  if(!Array.isArray(order)||[...order].sort().join('')!==(paired?'01':'012'))throw Error('检查乱序索引')
  const ai=paired?compare(r).pick:run(r.rows).at(-1).best
  if(![...(paired?'AB':'ABC'),'接近','都需返工'].includes(r.choice))throw Error('未知选择')
  const selected=order['ABC'.indexOf(r.choice)]??null
  if(selected!==r.selected||ai!==r.retained)throw Error('检查版本或映射 '+r.style)
  return {style:r.style,status:selected===null?r.choice:ai===null?'模型未选':selected===ai?'同意':'分歧',ai,selected,note:r.note,reason:r.reason||'',clarity:r.clarity||'',clearRoute:r.clarity==='仅 A 清楚'?order[0]:r.clarity==='仅 B 清楚'?order[1]:null}
 })
 const count=s=>log.filter(r=>r.status===s).length
 const agree=count('同意'),both=agree+count('分歧')
 return {id:x.id,explicit:log.filter(x=>x.selected!==null).length,agree,both,agreement:both?agree/both:null,tie:count('接近'),reject:count('都需返工'),log}
}
module.exports={audit}
if(require.main===module)console.log(JSON.stringify(audit(JSON.parse(require('fs').readFileSync(process.argv[2],'utf8').replace(/^\uFEFF/,''))),null,2))