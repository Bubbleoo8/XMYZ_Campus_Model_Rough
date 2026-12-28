const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {chromium}=require('playwright-core'),esbuild=require('esbuild')
async function bundle(entry,minify=false){
 const o=await esbuild.build({entryPoints:[entry],bundle:true,write:false,minify,legalComments:'inline',format:'iife',logLevel:'warning',target:'es2020'})
 return o.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
}
function browserPath(){
 const candidates=[
 process.env.CHROME,
 process.env.PROGRAMFILES+'/Google/Chrome/Application/chrome.exe',
 process.env['PROGRAMFILES(X86)']+'/Microsoft/Edge/Application/msedge.exe',
 process.env.LOCALAPPDATA+'/Google/Chrome/Application/chrome.exe',
 '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
 '/usr/bin/chromium','/usr/bin/google-chrome',chromium.executablePath()
 ]
 return candidates.find(p=>p&&fs.existsSync(p))
}
async function withPage(file,fn,options={}){
 const executablePath=browserPath()
 if(!executablePath)throw new Error('Set CHROME to Chromium / Chrome / Edge executable')
 const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader','--disable-renderer-backgrounding','--disable-background-timer-throttling']})
 const errors=[]
 try {
 const page=await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:true,offline:true,...options})
 page.setDefaultTimeout(120000)
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)})
 page.on('console',e=>{
 if(/ReadPixels/.test(e.text()))return
 if(e.type()==='error')errors.push(e.text().slice(0,450))
 if(e.type()==='warning'&&/GLTFExporter: Creating normalized normal/.test(e.text()))return
 console.log(e.text().slice(0,1800))
 })
 await page.goto(pathToFileURL(path.resolve(file)).href)
 await fn(page,browser)
 if(errors.length)throw new Error(errors.join('\n').slice(0,1000))
 }finally{await browser.close()}
}
async function sandbox(entry,name,fn){
 fs.mkdirSync('work',{recursive:true})
 const file=path.resolve('work','studio-'+name+'.html')
 const script=await bundle(entry)
 const crest='data:image/png;base64,'+fs.readFileSync('assets/crest.png').toString('base64')
 const bootstrap='(async()=>{const image=document.getElementById("standardCrest");await image.decode();window.standardCrest=image;'+script+'window.__sandboxReady=true})().catch(error=>{console.error(error);throw error})'
 fs.writeFileSync(file,'<!doctype html><html lang="zh"><head><meta charset="UTF-8"><title>校园 · 出图</title></head><body style="margin:0"><canvas></canvas><img id="standardCrest" hidden src="'+crest+'"><script>'+bootstrap+'</script></body></html>')
 return withPage(file,async(page,browser)=>{await page.waitForFunction(()=>window.__sandboxReady===true);return fn(page,browser)})
}
module.exports={bundle,withPage,sandbox}
