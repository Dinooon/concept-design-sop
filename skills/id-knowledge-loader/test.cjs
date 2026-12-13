const assert=require('node:assert/strict'),fs=require('node:fs'),P=require('node:path'),os=require('node:os')
const {load,root}=require('./loader.cjs'),{distill,read,write}=require('./distill.cjs')
const tmp=fs.mkdtempSync(P.join(os.tmpdir(),'Design Trial ')),k=P.join(tmp,'knowledge')
const opt={base:tmp,lib:'',map:'',pack:P.join(tmp,'visual-pack')}
assert.equal(load({...opt,mode:'auto'}).level,'A')
assert.throws(()=>load({...opt,mode:'C',strict:true}))
const full=P.join(root,'knowledge')
fs.cpSync(full,k,{recursive:true})
const c=read(P.join(k,'cases.json')),groups=read(P.join(k,'patterns.json')),an=read(P.join(k,'anchors.json')),s=new Set(c.map(x=>x.id))
assert.equal(s.size,c.length);assert(groups.flatMap(g=>g.examples).every(id=>s.has(id)))
assert.equal(new Set(an).size,an.length);assert(an.every(id=>s.has(id)))
assert.equal(load({...opt,mode:'A'}).results.length,0)
assert.equal(load({...opt,mode:'D'}).level,'B')
assert(load({...opt,mode:'B',query:'握持'}).results.some(x=>x.feature.includes('握持')))
assert.equal(load({...opt,mode:'B',query:'nomatch0000'}).results.length,0)
const id=an[0],sample={...c.find(x=>x.id===id),id:'sample',kind:'手动已审',status:'已分类'}
sample.url=sample.source
const input=P.join(tmp,'manual.json')
write(input,[sample,sample,{...sample,url:'',name:'no-source'}])
const out=distill(input,P.join(tmp,'drafts'))
assert.equal(out.cards.length,1);assert.equal(out.pending.length,1)
const pack=process.argv[2]||P.join(root,'visual-pack')
if(fs.existsSync(pack)){
 fs.cpSync(pack,opt.pack,{recursive:true})
 assert.equal(load({...opt,mode:'auto'}).level,'C')
 for(const id of an)assert.equal(load({...opt,mode:'C',strict:true,ids:[id]}).results.length,1)
 assert.equal(load({...opt,mode:'D',ids:[id]}).level,'C')
}
console.log(JSON.stringify({cases:c.length,groups:groups.length,anchors:an.length,isolated:true,visualTest:fs.existsSync(pack)}))
const extra=read(P.join(k,'transfer.json'));assert.equal(extra.cards.length,125);assert.equal(new Set(extra.cards.map(x=>x.id)).size,125);assert.equal(extra.styles.length,10)
for(const st of extra.styles){let hit=load({...opt,mode:'B',query:st.name}).results;assert(hit.some(x=>x.transfer&&x.appearance&&x.cmfCheck&&x.style===st.name))}
assert(load({...opt,mode:'B',query:'琥珀透仓'}).results.some(x=>x.feature&&x.cmfCandidate))

const checkMix=load({...opt,mode:'B',limit:99}).results
assert.equal(checkMix.length,8)
for(let [role,query] of [['core','几何极简'],['detail','抽屉'],['cross','折叠'],['cmf','腕带']]){
 assert(checkMix.some(c=>c.role===role))
 const hits=load({...opt,mode:'B',role,query}).results
 assert(hits.length&&hits.every(c=>c.role===role))
}
assert(load({...opt,mode:'B',query:'抓握 提手'}).results.some(c=>c.role==='cross'))
assert(!load({...opt,mode:'A',role:'cmf'}).results.length)
assert.equal(new Set(checkMix.map(c=>c.family||c.id)).size,8)
console.log('Role tests passed')
