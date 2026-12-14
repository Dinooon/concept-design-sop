const axes=['整体造型','比例秩序','原创差异','细节精度','功能合理','CMF','竞品竞争力','用户适配'],weights=[20,15,15,15,10,10,10,5]
const gates=['相似风险','动作冲突','偏置理由','凸起用途','视图一致','整机配色','焦点清晰']
const profiles={legacy:{axes,weights},'form-v2':{axes:['整机美感','比例体量','语言一致','细节','原创','功能融合','CMF','视觉呈现'],weights:[20,15,15,15,10,10,10,5]}}
function compare(rows,profile='legacy'){
 if(!Object.hasOwn(profiles,profile))throw Error('profile')
 const {axes,weights}=profiles[profile]
 if(!rows.length||new Set(rows.map(x=>x.id)).size!==rows.length)throw Error('IDs')
 let list=rows.map(({id,parent,change,scores,evidence,checks},i)=>{
 if(!id||parent!==(i?rows[0].id:null)||!change?.trim()||scores.length!==8||evidence.length!==8)throw Error('branch')
 const states=gates.map(k=>checks[k])
 if(states.some(s=>!['通过','待核','退回'].includes(s))||Array.from(scores).some(s=>s!==null&&(!Number.isInteger(s)||s<1||s>10)))throw Error('range')
 let complete=!scores.includes(null)&&Array.from(evidence).every(e=>typeof e==='string'&&e.trim())
 let total=complete?scores.reduce((a,x,j)=>a+x*weights[j],0)/10:null
 let status=states.includes('退回')?'退回':!complete||states.includes('待核')?'待核':'可比'
 return {id,total,status,flags:gates.filter((k,j)=>states[j]!=='通过')}
 })
 let eligible=list.slice(1).filter((r,i)=>r.status==='可比'&&list[0].status==='可比'&&Math.round((r.total-list[0].total)*10)>=20&&rows[i+1].scores.every((s,k)=>s>=rows[0].scores[k]-1))
 let peak=Math.max(...eligible.map(r=>r.total))
 return {profile,axes,weights,list,shortlist:eligible.filter(r=>r.total===peak).map(r=>r.id)}
}
module.exports={profiles,axes,weights,gates,compare}
if(require.main===module)console.log(JSON.stringify(compare(JSON.parse(require('fs').readFileSync(process.argv[2],'utf8')),process.argv[3]),null,2))
