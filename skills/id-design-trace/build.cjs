// Offline project packer. Node 18+
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const txt=x=>typeof x==='string'&&x.trim().length>0
const unique=a=>a.length===new Set(a).size
const id=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(x)
const hash=b=>crypto.createHash('sha256').update(b).digest('hex')
function prepare(dir){
 const root=fs.realpathSync(dir),assets=Object.create(null)
 function read(p){
   check(txt(p)&&!path.isAbsolute(p),'使用相对路径')
   let f=fs.realpathSync(path.resolve(root,p)),r=path.relative(root,f)
   check(!r.startsWith('..')&&!path.isAbsolute(r),'路径超界')
   return fs.readFileSync(f)
 }
 const d=JSON.parse(read('trace.json').toString().replace(/^\uFEFF/,''))
 function pic(x){
   if(typeof x==='string')x={file:x}
   check(x&&txt(x.file),'需要图像文件')
   let b=read(x.file),key=hash(b),sig=b.subarray(0,8).toString('hex')
   let type=sig==='89504e470d0a1a0a'?'png':sig.startsWith('ffd8ff')?'jpeg':sig.startsWith('52494646')&&b.toString('ascii',8,12)==='WEBP'?'webp':null
   check(type,'仅支持 PNG/JPEG/WebP')
   assets[key]??='data:image/'+type+';base64,'+b.toString('base64')
   let grid=x.grid||[1,1,0], [w,h,k]=grid
   check(grid.length===3&&grid.every(Number.isInteger)&&w>0&&h>0&&k>=0&&k<w*h,'图格越界')
   return {key,grid}
 }
 check(id(d.id)&&[d.product,d.brief,d.limits].every(txt)&&['探索','终评'].includes(d.phase),'项目字段')
 check(d.groups?.length&&unique(d.groups.map(g=>g.id)),'组别重复或缺失')
 check(Array.isArray(d.sources)&&unique(d.sources.map(s=>s.id)),'来源 ID')
 for(let s of d.sources){
   check(id(s.id)&&[s.name,s.observe,s.origin].every(txt),'来源信息不完整')
   if(s.url){let u=new URL(s.url);check(/^https?:$/.test(u.protocol)&&!u.username&&!u.password,'来源地址')}
   if(s.image)s.image=pic(s.image)
 }
 for(let g of d.groups){
   let seen=new Set()
   check(id(g.id)&&[g.style,g.goal,g.history].every(txt)&&g.nodes?.length,'组别字段')
   const candidates=g.nodes.filter(n=>n.show===true)
   check(candidates.length&&g.nodes.length>=2,'至少展示一个候选，并保留其他分支')
   let boards=new Set()
   for(let n of g.nodes){
     check(id(n.id)&&!seen.has(n.id)&&[n.name,n.stage,n.change,n.reason,n.risk,n.status].every(txt),'节点字段或编号 '+n.id)
     check(Array.isArray(n.parents)&&unique(n.parents)&&n.parents.every(p=>seen.has(p)),'父版缺失或成环 '+n.id)
     check(n.refs?.length&&n.refs.every(k=>d.sources.some(s=>s.id===k)),'来源未登记 '+n.id)
     check(n.image||(!n.show&&txt(n.missing)),'缺图要说明原因，禁止无图送审')
     if(n.image)n.image=pic(n.image)
     if(n.extra)n.extra=n.extra.map(pic)
     if(n.show&&d.phase==='终评'){
       check(txt(n.authorization)&&n.parents.length&&n.image.grid[0]*n.image.grid[1]===1,'终评需授权记录、父稿和独立主图')
       check(n.views?.length>=3&&n.detail&&n.cmf?.length>=3,'缺三视、细节或三套 CMF')
       n.views=n.views.map(pic);n.detail=pic(n.detail)
       for(let c of n.cmf){
         check([c.intent,c.part,c.finish].every(txt)&&n.refs.includes(c.ref),'CMF 缺用途、部位、表面或来源')
         for(let k of ['image','board','close'])c[k]=pic(c[k])
         const bk=JSON.stringify(c.board)
         check(!boards.has(bk),'材质板重复');boards.add(bk)
       }
       check(unique(n.cmf.map(c=>JSON.stringify(c.image)))&&unique(n.cmf.map(c=>c.finish)),'CMF 需独立图像和表面组合')
     }
     seen.add(n.id)
   }
   check(unique(candidates.map(n=>JSON.stringify(n.image))),'同图重复送审')
   for(let a of (g.benchmarks||[])){
     check([a.name,a.difference,a.limit].every(txt),'对标缺依据');a.image=pic(a.image)
   }
 }
 const key=hash(JSON.stringify(d)).slice(0,20)
 return {d,key,assets}
}
function build(dir){
 const payload=JSON.stringify(prepare(dir)).replace(/</g,'\\u003c')
 return fs.readFileSync(path.join(__dirname,'review.html'),'utf8').replace('__TRACE__',()=>payload)
}
module.exports={build,prepare}
if(require.main===module)fs.writeFileSync(process.argv[3]||'trace.html',build(process.argv[2]),{flag:'wx'})
