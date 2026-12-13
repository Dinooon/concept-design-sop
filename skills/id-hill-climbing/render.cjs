const fs=require('node:fs'),path=require('node:path')
const {axes,weights,run}=require('./evaluate.cjs')
const [f,out]=process.argv.slice(2)
const p=JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
function embed(file){
 if(file.startsWith('data:image/'))return file
 let ext=path.extname(file).slice(1).toLowerCase().replace(/^jpg$/,'jpeg')
 if(!['png','jpeg','webp'].includes(ext))throw Error(file)
 return 'data:image/'+ext+';base64,'+fs.readFileSync(path.resolve(path.dirname(f),file)).toString('base64')
}
p.pics=p.pics.map(embed)
p.baseline=p.baseline.map(([u,n])=>[u.startsWith('https://')?u:embed(u),n])
for(const d of p.data){
 if(d.views.length!==3||d.rows.length!==3||d.views.some(v=>!p.pics[v.pic]||!(v.width>0)))throw Error(d.style)
 d.ref=embed(d.ref); d.steps=run(d.rows)
}
const payload=JSON.stringify({...p,axes,weights}).replace(/</g,'\\u003c')
fs.writeFileSync(out,fs.readFileSync(path.join(__dirname,'review.html'),'utf8').replace('/*DATA*/',()=>payload))