const fs=require('node:fs')
const [file,...terms]=process.argv.slice(2)
if(!file||!terms.length)throw Error('node lookup.cjs index.json 关键词 [关键词]')
let seen=new Set()
for(const x of JSON.parse(fs.readFileSync(file,'utf8'))){
 if(x.kind==='待复核'||x.status==='跨域素材'||x.status==='边界参考')continue
 const text=[x.name,x.style,x.tech,x.feature,x.form,x.detail].join(' ').toLowerCase()
 if(!terms.every(t=>text.includes(t.toLowerCase())))continue
 const key=x.status==='疑似同款'?x.name:x.url||x.id
 if(seen.has(key))continue
 seen.add(key)
 console.log([x.id,x.name,x.style,x.tech,x.feature,x.url].join(' | '))
}