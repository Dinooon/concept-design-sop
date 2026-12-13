const {score,axes,weights}=require('./evaluate.cjs')
const fs=require('node:fs'),path=require('node:path')
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''))
function compare(d){
 if(d.rows.length!==2||!d.contrast)throw Error('两条路线必须写明具体差别')
 const values=d.rows.map(r=>{
  for(const k of ['rest','lift','contact','consistent'])if(typeof r[k]!=='boolean')throw Error(k)
  if(!r.note||!['冲突','风险','待核','通过'].includes(r.gate))throw Error('请给出证据和边界')
  return score(r.v)
 })
 const gap=+Math.abs(values[0]-values[1]).toFixed(1)
 let status='接近',pick=null
 if(d.rows.some(r=>r.gate==='冲突'))status='约束冲突'
 else if(d.rows.some(r=>!r.rest||!r.lift||!r.contact||!r.consistent))status='补图复核'
 else if(d.rows.some(r=>r.gate==='风险'))status='风险待查'
 else if(!d.distinct)status='重新发散'
 else if(gap>=3){
   const i=Number(values[1]>values[0])
   if([0,1,5].some(k=>d.rows[i].v[k]<d.rows[1-i].v[k]-1))status='存在取舍'
   else{pick=i;status='视觉倾向'}
 }
 return {values,gap,status,pick}
}
function build(f,out){
 const p=read(f)
 if(!p.id||!p.groups.length)throw Error('缺少评审标识或方案')
 for(const d of p.groups){
  d.ai=compare(d)
  d.board='data:image/png;base64,'+fs.readFileSync(path.resolve(path.dirname(f),d.board)).toString('base64')
 }
 const text=fs.readFileSync(path.join(__dirname,'pair.html'),'utf8')
 fs.writeFileSync(out,text.replace('/*INPUT*/',()=>JSON.stringify({...p,axes,weights}).replace(/</g,'\\u003c')))
}
module.exports={compare,build}
if(require.main===module)build(process.argv[2],process.argv[3])