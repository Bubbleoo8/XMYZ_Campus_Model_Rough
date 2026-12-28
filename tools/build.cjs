const fs=require('node:fs'),path=require('node:path')
const {bundle}=require('./browser.cjs')
const output='deliver/厦门一中·校园漫游.html'
const publicFile='deliver/厦门一中·漫游分享版.html'
const uri=file=>'data:image/'+(file.endsWith('.png')?'png':'jpeg')+';base64,'+fs.readFileSync(file).toString('base64')
const data=directory=>Object.fromEntries(fs.readdirSync(directory).filter(f=>f.endsWith('.jpg')).map(f=>[path.parse(f).name,uri(path.join(directory,f))]))
async function build(local=false,photoFree=false){
 const media=photoFree?{thumbs:{},refs:{}}:{thumbs:data('assets/thumbs'),refs:local?data('work/local-ref'):{}}
 const values={
  ICON:uri('assets/crest.png'),MAP:uri('assets/map.jpg'),MEDIA:JSON.stringify(media),
  STYLE:fs.readFileSync('src/ui.css','utf8'),SCRIPT:await bundle('src/app.js',true)
 }
 const license=fs.readFileSync('node_modules/three/LICENSE','utf8')
 let html=fs.readFileSync('src/shell.html','utf8').replace(/@@(\w+)@@/g,(_,k)=>values[k])
 html=html.replace('</body>','<!-- Three.js\n'+license+'-->\n</body>')
 fs.mkdirSync('deliver',{recursive:true})
 const filename=photoFree?'deliver/厦门一中·漫游无实景版.html':local?output:publicFile
 fs.writeFileSync(filename,html)
 console.log(filename,fs.statSync(filename).size,Object.keys(media.thumbs).length,'places',Object.keys(media.refs).length,'references')
 return filename
}
module.exports={build,output,publicFile}
if(require.main===module)build(process.argv.includes('--local'),process.argv.includes('--photo-free')).catch(e=>{console.error(e);process.exitCode=1})

