// Produce a new draft in the same project. Never overwrite the review source.
const fs=require('node:fs'),P=require('node:path')
const {feedback}=require('./feedback.cjs')
const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
function carry(dir,review,newId){
 const data=read(P.join(dir,'trace.json')),r=feedback(dir,review)
 if(!/^[a-zA-Z0-9_-]{1,64}$/.test(newId||'')||newId===data.id)throw Error('需新的轮次编号')
 data.groups.forEach((g,i)=>{
   const row=r.result[i]
   g.previous??=[]
   g.previous.push({round:data.id,phase:data.phase,mode:r.mode,first:row.blindFirst,final:row.final,note:row.note,firstNote:row.firstNote,key:r.key})
   g.nodes.forEach(n=>n.show=false)
 })
 data.id=newId
 return data
}
module.exports={carry}
if(require.main===module){
 const [dir,review,newId]=process.argv.slice(2),d=carry(dir,read(review),newId)
 fs.writeFileSync(P.join(dir,newId+'.draft.json'),JSON.stringify(d,null,2),{flag:'wx'})
}
