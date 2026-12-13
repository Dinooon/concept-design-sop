const {run}=require('./evaluate.cjs')
const x=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'))
if(!x.revealed)throw Error('请使用揭晓后导出的记录')
const log=x.result.map(r=>{
 const ai=run(r.rows).at(-1).best
 const selected=r.order['ABC'.indexOf(r.choice)]??null
 if(selected!==r.selected||ai!==r.retained)throw Error('检查版本或映射 '+r.style)
 return {style:r.style,status:selected===null?r.choice:selected===ai?'同意':'分歧',ai,selected,note:r.note}
})
const votes=log.filter(x=>x.selected!==null)
console.log(JSON.stringify({id:x.id,explicit:votes.length,agree:votes.filter(x=>x.status==='同意').length,log},null,2))