const fs=require('node:fs'),P=require('node:path'),{read,write}=require('./distill.cjs')
const root=P.resolve(__dirname,'../..')
const exists=f=>Boolean(f)&&fs.existsSync(f)
function image(lib,key,small=false){
 if(!lib||!key||!/^\w+$/.test(key))return
 const d=P.join(lib,'images',key+'.info')
 if(!exists(d))return
 let files=fs.readdirSync(d).filter(f=>/\.(jpg|jpeg|png|webp)$/i.test(f))
 const f=files.find(n=>/_thumbnail\.png$/i.test(n)===small)||files[0]
 if(f)return P.join(d,f)
}

const scopes={core:'主例',cross:'跨界设计灵感',detail:'优秀设计细节',cmf:'CMF 与材质灵感'}
const roleOf=c=>Object.keys(scopes).find(k=>scopes[k]===c.scope)||'method'
function balance(rows,limit){
 const groups={},out=[]
 for(let c of rows)(groups[c.role]??=[]).push(c)
 const add=k=>{if(groups[k]?.length&&out.length<limit)out.push(groups[k].shift())}
 for(let k of ['core','cross','detail','cmf','core','detail','method','cross'])add(k)
 const used=new Set(out.map(c=>c.id))
 return out.concat(rows.filter(c=>!used.has(c.id))).slice(0,limit)
}
function load({base=root,mode='auto',lib=process.env.EAGLE_LIBRARY_PATH,map=process.env.DESIGN_EAGLE_MAP,pack=process.env.DESIGN_VISUAL_PACK||P.join(base,'visual-pack'),ids=[],query='',role='mix',limit=8,strict=false}={}){
 if(!['auto','A','B','C','D'].includes(mode))throw Error('mode')
 if(!['mix','core','cross','detail','cmf','method'].includes(role))throw Error('role')
 limit=Math.max(1,Math.min(8,Math.trunc(limit)||8))
 const pick=arr=>ids.length||role!=='mix'?arr.slice(0,limit):balance(arr,limit)
 const knowledge=P.join(base,'knowledge'),file=P.join(knowledge,'cases.json')
 const fallback=[]
 const ret=(level,results=[])=>{if(strict&&mode!==level)throw Error('Unavailable '+mode);return {level,results,fallback}}
 if(mode==='A')return ret('A')
 if(!exists(file)||!exists(P.join(knowledge,'methods.json'))){fallback.push('知识库不可用');return ret('A')}
 const ff=P.join(knowledge,'facets.json'),facets=exists(ff)?Object.entries(read(ff)).map(([k,r])=>[k,new RegExp(r)]):[]
 const methods=read(P.join(knowledge,'methods.json')),tokens=query.toLowerCase().split(/\s+/).filter(Boolean)
 const extra=P.join(knowledge,'transfer.json'),bundle=exists(extra)?read(extra):{styles:[],cards:[]}
 const extraCards=bundle.cards.map(c=>{const st=bundle.styles.find(x=>x.name===c.style);return {...c,transfer:st.rule,cmfCandidate:st.candidate,cmfCheck:st.check}})
 const aux=P.join(knowledge,'inspiration.json'),refs=exists(aux)?read(aux):[]
 const merged=new Map([...read(file),...refs].map(c=>[c.id,c]))
 let candidates=[...extraCards,...merged.values()].filter(r=>ids.length?ids.includes(r.id):([...Object.values(scopes),'方法观察'].includes(r.scope)&&(role==='mix'||roleOf(r)===role))).map(r=>{
 const s=[r.name,r.signal,r.use,r.scope,r.tech,r.style,r.form,r.detail,r.feature,r.appearance,r.zone,r.transfer,r.cmfCandidate].join(' ').toLowerCase()
 const tags=facets.filter(([k,re])=>re.test([r.tech,r.signal,r.feature,r.form,r.appearance,r.detail].join(" "))).map(([k])=>k)
 return {...r,tags,role:roleOf(r),operation:methods[r.form],score:tokens.filter(t=>s.includes(t)||tags.some(k=>k.includes(t))).length}
 }).filter(r=>!tokens.length||r.score).sort((a,b)=>b.score-a.score)
 if(ids.length&&strict&&candidates.length!==ids.length)throw Error('missing case')
 if(!ids.length){const seen=new Set();candidates=candidates.filter(c=>{let k=c.family||c.id;if(seen.has(k))return false;seen.add(k);return true})}
 for(const m of mode==='D'||mode==='auto'?['D','C']:mode==='C'?['C']:[]){
 let found=[]
 try{
 if(m==='D'&&exists(map)&&exists(lib)){
 const lookup=read(map)
 for(const c of candidates){const path=image(lib,lookup[c.id]);if(path)found.push({...c,path});if(found.length>=limit&&(role!=='mix'||ids.length))break}
 }
 if(m==='C'&&exists(P.join(pack,'manifest.json'))){
 const manifest=read(P.join(pack,'manifest.json'))
 for(const c of candidates){const f=manifest[c.id];if(f&&/^[a-f0-9]{12}\.(png|jpe?g|webp)$/i.test(f)&&exists(P.join(pack,f)))found.push({...c,path:P.join(pack,f)});if(found.length>=limit&&(role!=='mix'||ids.length))break}
 }
 }catch(e){fallback.push(m+' 读取异常')}
 if(found.length&&(!ids.length||found.length===ids.length))return ret(m,pick(found))
 fallback.push(m+' 未找到可用匹配图')
 }
 return ret('B',pick(candidates))
}
module.exports={load,root,image}
if(require.main===module){const [mode='auto',...terms]=process.argv.slice(2);const role=terms[0]?.startsWith('--role=')?terms.shift().slice(7):'mix';console.log(JSON.stringify(load({mode,role,query:terms.join(' ')}),null,2))}