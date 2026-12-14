// Build a stand-alone offline catalogue beside the matching image manifest.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const {read}=require('./distill.cjs')
const root=path.resolve(__dirname,'../..')
function catalog(pack){
 const get=k=>read(path.join(root,'knowledge',k+'.json'))
 const manifest=read(path.join(pack,'manifest.json')),sums=read(path.join(pack,'checksums.json'))
 const map=new Map(),transfer=get('transfer')
 for(const c of [...get('cases'),...get('inspiration'),...transfer.cards]){
   const prev=map.get(c.id),file=manifest[c.id]
   if(!/^[a-f0-9]{12}$/.test(c.id)||!file?.startsWith(c.id+'.')||!/^\w+\.(jpg|jpeg|webp|png)$/.test(file))throw Error('缺少图像映射 '+c.id)
   if(c.source&&!/^https:\/\//.test(c.source))throw Error('来源 '+c.id)
   if(prev&&prev.source!==c.source)throw Error('同一编号多来源 '+c.id)
   const hash=crypto.createHash('sha256').update(fs.readFileSync(path.join(pack,file))).digest('hex')
   if(hash!==sums[file])throw Error('校验失败 '+file)
   map.set(c.id,{...prev,...c,file,style:prev?.style||c.style,roles:[...(prev?.roles||[]),c.scope],related:prev?.tech,cmf:transfer.styles.find(s=>s.name===c.style)?.candidate})
 }
 if(map.size!==Object.keys(manifest).length||map.size!==Object.keys(sums).length)throw Error('索引与图片数量不匹配')
 return [...map.values()]
}
module.exports={catalog}
if(require.main===module){
 const pack=path.resolve(process.argv[2]||path.join(root,'visual-pack')),rows=catalog(pack)
 if(process.argv.includes('--build')){
   const html=fs.readFileSync(path.join(__dirname,'gallery.html'),'utf8')
   fs.writeFileSync(path.join(pack,'index.html'),html.replace('__CATALOG__',()=>JSON.stringify(rows).replaceAll('<','\\u003c')))
 }
 console.log('Verified '+rows.length+' images')
}
