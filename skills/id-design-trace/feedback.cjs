const fs=require('fs'),{prepare}=require('./build.cjs')
const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
function feedback(dir,r){
 const {d,key}=prepare(dir),blind=r.mode==='locked'
 if(!r.revealed||r.schema!=='design-trace-1'||r.key!==key||r.id!==d.id||r.phase!==d.phase||!['locked','direct'].includes(r.mode)||r.result.length!==d.groups.length)throw Error('草稿、映射或项目版本不符')
 const result=d.groups.map((g,i)=>{
   const a=r.result[i],eligible=g.nodes.filter(n=>n.show).map(n=>n.id)
   const valid=(v,set,empty=false)=>Array.isArray(v)&&new Set(v).size===v.length&&(v.length||empty)&&v.every(k=>set.includes(k)||(v.length===1&&['全退','看不清'].includes(k)))
   if(g.id!==a.sample||a.style!==g.style||!Array.isArray(a.order)||JSON.stringify([...eligible].sort())!==JSON.stringify([...a.order].sort())||!valid(a.first,eligible,!blind)||!valid(a.final,g.nodes.filter(n=>n.image).map(n=>n.id)))throw Error('选择或顺序异常 '+g.id)
   return {sample:g.id,style:g.style,blindFirst:blind?a.first:null,final:a.final,restored:a.final.filter(k=>g.nodes.some(n=>n.id===k&&!n.show)),firstNote:a.firstNote,note:a.note,changed:blind?JSON.stringify([...a.first].sort())!==JSON.stringify([...a.final].sort()):null,status:'待人工复核'}
 })
 return {id:d.id,key,phase:d.phase,mode:r.mode,result}
}
module.exports={feedback}
if(require.main===module)console.log(JSON.stringify(feedback(process.argv[2],read(process.argv[3])),null,2))
