const assert=require('node:assert/strict'),fs=require('fs'),P=require('path')
const base=P.resolve(__dirname,'../skills')
const from=f=>require(P.join(base,f))
const {compare,axes,weights,gates}=from('id-hill-climbing/branches.cjs')
assert.equal(weights.reduce((x,y)=>x+y),100)
const row=(id,n)=>({id,parent:id==='p'?null:'p',change:id,scores:axes.map(()=>n),evidence:axes.map(k=>k+'测试'),checks:Object.fromEntries(gates.map(k=>[k,'通过']))})
let p=row('p',6),a=row('a',7),b=row('b',8),c=row('c',9);b.checks[gates[0]]='退回';c.scores[1]=null
assert.deepEqual(compare([p,a,b,c]).shortlist,['a']);assert.deepEqual(compare([p,a,row('d',7)]).shortlist,['a','d']);a.scores[0]=4;assert.deepEqual(compare([p,a,b,c]).shortlist,[])
assert.throws(()=>compare([row('f',8)]))
const {collect}=from('id-aesthetic-memory/collect.cjs'),sample={id:'x',result:[{sample:2,note:'反馈',order:['old','new']}]}
assert.equal(collect([sample,sample]).length,1);assert.equal(collect([sample])[0].mapping,null)
const {stats}=from('id-benchmark/stats.cjs'),test={schema:'dock-pair-1',revealed:true,result:Array.from({length:10},(_,i)=>({style:'s'+i,order:i%2?['old','new']:['new','old'],review:{造型:'左',细节:'右',取用:'全退',CMF:'看不清',综合:'接近'}}))}
assert.equal(stats(test).造型.newWinRate,.5);assert.equal(stats(test).综合.newWinRate,null);assert.throws(()=>stats({...test,revealed:false}))
for(let arr of Object.values(from('id-dispatch/route.cjs')))for(let dir of arr)assert(fs.existsSync(P.join(base,dir,'SKILL.md')))
const {load}=from('id-knowledge-loader/loader.cjs')
for(let t of ['隐藏分型','精密收边','光哑对比','轴线对齐','负空间'])assert(load({mode:'B',query:t}).results.some(c=>c.tags.includes(t)),t)
const refs=from('../knowledge/inspiration.json')
assert.equal(refs.length,54)
for(let c of refs){let row=load({mode:'B',ids:[c.id],strict:true}).results[0];assert.equal(row.use,c.use)}
console.log('Pass: gates, tie, rollback, isolation, reports, routes, tags, 54 references')
from('id-knowledge-loader/test.cjs')
const {feedback}=from('id-benchmark/feedback.cjs')
test.id='synthetic'
test.result.forEach((r,i)=>{r.sample=String(i+1);r.review.CMF='接近'})
assert.equal(stats(test).CMF.newWinRate,null)
assert.equal(collect([test,test]).length,10)
assert.equal(collect([{...test,revealed:false}]).length,0)
let report=feedback(test)
assert.equal(report.log[0].votes.造型,'new')
assert.equal(report.log[1].votes.造型,'old')
assert.equal(report.missingReasons,10)
assert(report.log[0].next.some(x=>x.includes('局部')))
test.result[0].review.造型='全退'
assert(feedback(test).log[0].next.some(x=>x.includes('双退')))
test.result[0].order=['new','new']
assert.throws(()=>feedback(test))
console.log('Pass: paired votes and abstentions')
require('./trace.cjs')
