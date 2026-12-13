const fs=require('node:fs'),crypto=require('node:crypto')
const [file,project,...files]=process.argv.slice(2)
if(!project||!files.length)throw Error('node remember.cjs database.json project revealed.json ...')
const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
const db=fs.existsSync(file)?read(file):{version:1,rounds:[],principles:[]}
for(const f of files){
 const x=read(f)
 if(!x.id||(!Array.isArray(x.result)&&x.schema!=='architecture-1'))throw Error('invalid review')
 const hash=crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex')
 const old=db.rounds.find(r=>r.project===project&&x.id===r.id)
 if(old){if(old.hash!==hash)throw Error('同轮已有不同数据，请核对 '+x.id);continue}
 let data
 if(x.schema==='architecture-1'){
 if(!x.grip&&!x.empty&&!x.note)throw Error('未选择或填写意见')
 data={id:x.id,log:[{style:'构成与维护',grip:x.grip,empty:x.empty,note:x.note}]}
 }else if(x.schema==='dock-pair-1'){
 data=require('../id-benchmark/feedback.cjs').feedback(x)
 }else if(x.schema==='form-motion-cmf-1'){
 data={id:x.id,log:x.result.map(r=>({style:r.style,form:r.form||r.name,review:r.review,cmfChoice:r.choice}))}
 }else{
 data=require('../id-hill-climbing/audit.cjs').audit(x)
 data.log.forEach((l,i)=>{
 const r=x.result[i];l.choice=r.choice;l.order=r.order
 l.options=r.rows.map((y,j)=>({name:y.name||'G'+j,observation:y.note}))
 l.preferred=l.selected===null?null:l.options[l.selected].name
 })
 }
 db.rounds.push({project,hash,schema:x.schema||'triple',...data})
}
fs.writeFileSync(file+'.tmp',JSON.stringify(db,null,2));fs.renameSync(file+'.tmp',file)
console.log(db.rounds.length,db.rounds.reduce((s,r)=>s+r.log.length,0))
