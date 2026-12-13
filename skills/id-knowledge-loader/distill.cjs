const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
const write=(f,v)=>fs.writeFileSync(f,JSON.stringify(v,null,2))
function distill(index,out){
 const methods=read(path.join(__dirname,'../../knowledge/methods.json')),rows=read(index),cards=[],pending=[],seen=new Set(),map={}
 for(const r of rows){
 const source=String(r.url||'').trim()
 if(!/^https?:\/\//i.test(source)||!r.style||!r.feature||!r.tech||!methods[r.form]||!r.detail||!r.test||r.kind==='待复核'){pending.push(r.name);continue}
 const id=crypto.createHash('sha256').update(source).digest('hex').slice(0,12)
 if(seen.has(id))continue
 seen.add(id)
 const {name,style,tech,feature,form,detail,test}=r
 const c={id,name,style,form,tech,detail,feature,test,source,scope:r.status==='案例'||r.status==='已分类'?'主例':r.status}
 if(/[a-z]:[\\/](?!\/)|file:\/\/|\.library[\\/]/i.test(JSON.stringify({...c,source:''})))throw Error('疑似本地路径 '+id)
 cards.push(c);map[id]=r.id
 }
 fs.mkdirSync(out,{recursive:true})
 const groups={}
 for(const x of cards){
 const k=x.form+' · '+x.detail
 if(!groups[k])groups[k]={key:k,operation:methods[x.form],check:x.test,examples:[]}
 groups[k].examples.push(x.id)
 }
 write(path.join(out,'cases.json'),cards);write(path.join(out,'patterns.json'),Object.values(groups))
 return {map,pending,cards,patterns:Object.keys(groups).length}
}
if(require.main===module){
 const [src,out,priv]=process.argv.slice(2)
 const {map,pending,cards,patterns}=distill(src,out)
 if(priv)write(priv,map)
 console.log({cases:cards.length,patterns,pending})
}
module.exports={distill,read,write}