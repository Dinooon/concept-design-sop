const {feedback}=require('../id-benchmark/feedback.cjs')
function collect(docs){
  const seen=new Map(),out=[]
  for(const d of docs){
    if(d.schema==='design-trace-1')throw Error('请用 id-design-trace/feedback.cjs 对照原项目')
    if(!d.id||!Array.isArray(d.result))throw Error('schema')
    const pairs=d.schema==='dock-pair-1'&&d.revealed===true?feedback(d).log:null
    for(const [i,r] of d.result.entries()){
      const note=(r.review?.note||r.note||'').trim(),sample=r.sample??i
      if(!note&&!pairs)continue
      const item={project:d.product||d.id,id:d.id,sample,note,status:d.revealed===true?'待人工复核':'仅原话',
        mapping:d.revealed===true?r.order??r.solution??null:null,region:r.region||null,change:null,retest:null}
      if(pairs)Object.assign(item,{style:r.style,votes:pairs[i].votes,next:pairs[i].next})
      const key=JSON.stringify([item.project,d.id,sample,d.revealed]),value=JSON.stringify(item)
      if(seen.has(key)){
        if(seen.get(key)!==value)throw Error('同轮样本存在不同记录，请核对导出文件')
        continue
      }
      seen.set(key,value);out.push(item)
    }
  }
  return out
}
module.exports={collect}
if(require.main===module)console.log(JSON.stringify(collect(process.argv.slice(2).map(f=>JSON.parse(require('fs').readFileSync(f,'utf8').replace(/^\uFEFF/,'')))),null,2))