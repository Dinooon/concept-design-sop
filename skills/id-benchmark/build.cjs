// Node 18+, no libraries. Only local files under the supplied project folder.
const fs=require('node:fs'),P=require('node:path'),crypto=require('node:crypto')
const roles=['造型','造型','跨界','细节','细节','材质']
const escapeText=s=>{
  if(typeof s!=='string'||!s.trim())throw Error('需要非空说明')
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
}
function build(dir){
  const root=fs.realpathSync(dir)
  function file(name){
    const path=fs.realpathSync(P.resolve(root,name)),rel=P.relative(root,path)
    if(rel.startsWith('..')||P.isAbsolute(rel))throw Error('文件超出项目目录')
    return fs.readFileSync(path)
  }
  function png(name,aspect){
    let b=file(name)
    if(b.subarray(0,8).toString('hex')!=='89504e470d0a1a0a'||Math.abs(b.readUInt32BE(16)/b.readUInt32BE(20)-aspect)>.055)throw Error('检查 PNG 或比例 '+name)
    return b.toString('base64')
  }
  const config=JSON.parse(file('review.json').toString().replace(/^\uFEFF/,''))
  if(!/^[a-zA-Z0-9_-]{1,64}$/.test(config.id||'')||config.groups.length!==10||new Set(config.groups.map(g=>g.style)).size!==10)throw Error('需要独立项目 ID 和十种风格')
  function ref(r){
    const u=new URL(r.src)
    if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw Error('来源地址异常')
    let img=''
    if(r.image){
      const bytes=file(r.image),sig=bytes.subarray(0,4).toString('hex')
      const type=sig==='89504e47'?'png':sig.startsWith('ffd8ff')?'jpeg':sig==='52494646'?'webp':null
      if(!type)throw Error('不支持的参考图格式')
      img='data:image/'+type+';base64,'+bytes.toString('base64')
    }
    return {name:escapeText(r.name),tech:escapeText(r.tech),src:escapeText(u.href),img}
  }
  const pics=[],mat=[],groups=config.groups.map((g,i)=>{
    const sides=[g.old,g.new]
    for(const v of ['old','new'])pics.push(png(i+'-'+v+'.png',1.5))
    return {style:escapeText(g.style),path:escapeText(g.path),zone:escapeText(g.zone),
      names:sides.map(x=>escapeText(x.name)),audit:sides.map(x=>escapeText(x.audit)),transfer:sides.map(x=>escapeText(x.transfer)),
      refs:sides.map(x=>{if(x.refs.length!==roles.length)throw Error('需六条参考');return x.refs.map(ref)}),
      boards:sides.map(x=>{if(x.cmf.length!==3)throw Error('需三套 CMF');return x.cmf.map(a=>[escapeText(a[0]),escapeText(a[1])])})}
  })
  for(const side of ['old','new'])for(let n=0;n<2;n++)mat.push(png('m'+n+'-'+side+'.png',.6))
  const raw={id:config.id,product:escapeText(config.product),groups,pics,mat}
  raw.key=config.id+'-'+crypto.createHash('sha256').update(JSON.stringify(raw)).digest('hex').slice(0,16)
  const html=fs.readFileSync(P.join(__dirname,'blind.html'),'utf8')
  return html.replace('__DATA__',()=>JSON.stringify(raw).replaceAll('<','\\u003c'))
}
module.exports={build}
if(require.main===module)fs.writeFileSync(process.argv[3]||'review.html',build(process.argv[2]),{flag:'wx'})
