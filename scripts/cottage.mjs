import { opening } from './opening.mjs'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {Script} from 'node:vm'
const src=name=>readFileSync(new URL('../src/home/'+name+'.js',import.meta.url),'utf8')
const entry=opening(src('entry')).replace(/^ *\/\/ FULL19-BEGIN\n[\s\S]*?^ *\/\/ FULL19-END\n/gm,'')
const code=src('letters')+'\n'+src('room')+'\n'+entry+'\nhome18()'
if(/29 幢|3D 小家|world-|FULL19-|lionDone|<\/script>/i.test(code))throw Error('Check standalone entry')
new Script(code)
mkdirSync('portable',{recursive:true})
writeFileSync('portable/Twogether-Lite.html','<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Twogether</title><body><script>'+code+'</script></body></html>')
