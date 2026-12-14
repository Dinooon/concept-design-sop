// Public release assets only. No credentials. Never replace a user's existing directory.
const fs=require('node:fs'),P=require('node:path'),crypto=require('node:crypto'),{execFileSync}=require('node:child_process')
const {catalog}=require('./gallery.cjs')
const version='v2.0.0',digest='af9d256d2333f740caea1bcf3cb80bab3ba755f4e20f177ee05779c04e671c8c'
const root=P.resolve(__dirname,'../..'),dest=P.join(root,'visual-pack')
const url='https://github.com/Dinooon/concept-design-sop/releases/download/'+version+'/design-visual-pack.zip'
function verify(dir){
 if(catalog(dir).length!==610||!fs.existsSync(P.join(dir,'index.html')))throw Error('素材不完整')
}
function install(archive){
 if(fs.existsSync(dest)){
   try{verify(dest)}catch{throw Error('现有 visual-pack 与本版不匹配，已保留。请在新目录使用完整包。')}
   console.log('610 张图片已就绪，无需下载。');return
 }
 const dir=fs.mkdtempSync(P.join(root,'.visual-install-')),zip=archive?P.resolve(archive):P.join(dir,'library.zip')
 try{
   if(!archive)execFileSync(process.platform==='win32'?'curl.exe':'curl',['--fail','--location','--proto','=https','--retry','2','--connect-timeout','20','--max-time','600','--output',zip,url],{stdio:'inherit'})
   if(crypto.createHash('sha256').update(fs.readFileSync(zip)).digest('hex')!==digest)throw Error('压缩包校验失败')
   if(process.platform==='win32')execFileSync('tar.exe',['-xf',zip,'-C',dir])
   else execFileSync('unzip',['-q',zip,'-d',dir])
   const staged=P.join(dir,'visual-pack')
   verify(staged)
   if(fs.existsSync(dest))throw Error('目标目录已存在')
   fs.renameSync(staged,dest)
   console.log('610 张图片已就绪。打开 visual-pack/index.html。')
 }finally{
   if(!archive&&fs.existsSync(zip))fs.unlinkSync(zip)
   if(!fs.readdirSync(dir).length)fs.rmdirSync(dir)
 }
}
try{install(process.argv[2])}catch(e){console.error(e.message+'\n可直接下载含素材的完整包，见 README.md。');process.exitCode=1}
