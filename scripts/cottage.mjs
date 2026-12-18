import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {Script} from 'node:vm'
const src=name=>readFileSync(new URL('../src/home/'+name+'.js',import.meta.url),'utf8')
const entry=src('entry').replace('window.lionDone()','').replace(/\$\{b\('lion'.*?\)\}/,'').replace(/    lion:.*\n/,'')
const code=src('letters')+'\n'+src('room')+'\n'+entry+'\nhome18()'
if(code.includes('29 幢')||code.includes('</script>'))throw Error('Check standalone entry')
new Script(code)
mkdirSync('portable',{recursive:true})
writeFileSync('portable/Twogether-Lite.html','<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Twogether</title><body><script>'+code+'</script></body></html>')
