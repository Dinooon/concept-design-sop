const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),P=require('node:path')
const {prepare,build}=require('../skills/id-design-trace/build.cjs')
const {feedback}=require('../skills/id-design-trace/feedback.cjs')
const {carry}=require('../skills/id-design-trace/carry.cjs')
const {compare,profiles}=require('../skills/id-hill-climbing/branches.cjs')
const dir=fs.mkdtempSync(P.join(os.tmpdir(),'design-trace-')),created=[]
const put=(f,b)=>{let p=P.join(dir,f);fs.writeFileSync(p,b);if(!created.includes(p))created.push(p)}
try{
 let d=structuredClone(require('../skills/id-design-trace/example.json')),g=d.groups[0],n=g.nodes[1]
 const go=()=>{put('trace.json',JSON.stringify(d));return prepare(dir)}
 // Distinct synthetic fixtures exercise byte identity. UI tests use real design images.
 for(let a of 'abcdefghijklmnop')put(a+'.png',Buffer.from('89504e470d0a1a0a'+a.charCodeAt(0).toString(16),'hex'))
 let {key}=go(),r={schema:'design-trace-1',id:d.id,phase:d.phase,key,mode:'locked',revealed:true,result:[{sample:g.id,style:g.style,first:['b'],final:['a'],order:['b'],note:'候选'}]}
 assert.equal(feedback(dir,r).result[0].restored[0],'a')
 assert.equal(feedback(dir,{...r,mode:'direct'}).result[0].blindFirst,null)
 assert.throws(()=>feedback(dir,{...r,revealed:false}))
 assert.throws(()=>feedback(dir,{...r,key:'x'}))
 let draft=carry(dir,r,'round2');assert.equal(draft.groups[0].previous[0].final[0],'a');assert(!draft.groups[0].nodes.some(n=>n.show))
 assert.throws(()=>feedback(dir,{...r,result:[{...r.result[0],final:['a','全退']}]}))
 n.parents=['b'];assert.throws(go,/父版/);n.parents=['a']
 n.refs=['xx'];assert.throws(go,/来源/);n.refs=['brief']
 n.image={file:'b.png',grid:[3,2,6]};assert.throws(go,/图格/);n.image='b.png'
 d.phase='终评';assert.throws(go,/授权/);n.authorization='test';assert.throws(go,/三视/)
 n.views=['c.png','d.png','e.png'];n.detail='f.png'
 n.cmf=['ghi','jkl','mno'].map(([x,y,z])=>({image:x+'.png',board:y+'.png',close:z+'.png',intent:'test',part:'part',finish:z,ref:'brief'}))
 go();assert(build(dir).includes('design-trace-1'))
 n.cmf[1].board=n.cmf[0].board;assert.throws(go,/材质板重复/)
 assert.equal(profiles['form-v2'].weights.reduce((a,b)=>a+b),100)
 assert.throws(()=>compare([],'unknown'),/profile/)
 console.log('Pass: trace, historical carry, exports, selection, references, final gate, material board isolation')
}finally{for(let f of created)fs.unlinkSync(f);fs.rmdirSync(dir)}
