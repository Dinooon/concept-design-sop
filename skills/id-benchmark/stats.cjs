function stats(d){
if(d.schema!=='dock-pair-1'||d.revealed!==true||d.result.length!==10||new Set(d.result.map(r=>r.style)).size!==10)throw Error('需十组揭晓记录')
const out={}
for(let k of ['造型','细节','取用','CMF','综合']){
 let v={old:0,new:0,接近:0,全退:0,看不清:0}
 for(let r of d.result){if(!Array.isArray(r.order)||[...r.order].sort().join()!=='new,old')throw Error('mapping')
 let a=r.review[k];if(!['左','右','接近','全退','看不清'].includes(a))throw Error('choice')
 v[a==='左'?r.order[0]:a==='右'?r.order[1]:a]++}
 out[k]={...v,decisive:v.new+v.old,newWinRate:v.new+v.old?v.new/(v.new+v.old):null}
}return out}
module.exports={stats}
if(require.main===module)console.log(JSON.stringify(stats(JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'))),null,2))