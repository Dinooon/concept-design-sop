const fs=require('fs'),path=require('path'),{image}=require('./loader.cjs'),{read,write}=require('./distill.cjs')
const [knowledge,output,lib,map]=process.argv.slice(2)
const lookup=read(map),cards=read(path.join(knowledge,'cases.json')),choices=read(path.join(knowledge,'anchors.json')),manifest={}
fs.mkdirSync(output,{recursive:true})
for(const id of choices){
 const f=image(lib,lookup[id],true)
 if(!f||!cards.some(c=>c.id===id))throw Error('missing '+id)
 const n=id+(fs.readFileSync(f).subarray(8,12).toString()==='WEBP'?'.webp':path.extname(f).toLowerCase())
 fs.copyFileSync(f,path.join(output,n));manifest[id]=n
}
write(path.join(output,'manifest.json'),manifest)
console.log(Object.keys(manifest).length)