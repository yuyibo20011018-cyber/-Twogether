import { opening } from './scripts/opening.mjs'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { Script } from 'node:vm'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const read = name => readFileSync(name, 'utf8')
const version = JSON.parse(read('package.json')).version
const modules = JSON.parse(read('src/modules.json'))
const names = new Set()
const code = modules.map(path => {
  const source = read('src/' + path + '.js')
  const name = source.match(/^export function (register\w+)\(game\)/)?.[1]
  if (!name || names.has(name)) throw Error('Invalid module ' + path)
  names.add(name)
  return '// ' + path + '\n' + source.replace(/^export /, '')
})
const game = [
  ';(() => {',
  ...code,
  read('src/home/letters.js'), read('src/home/room.js'), opening(read('src/home/entry.js')),
  `if(typeof document!=="undefined" && document.body?.nodeType===1 && (!location.hash || /^#(home(?!22)|TW18_|friends)/.test(location.hash)) && !document.querySelector('meta[name="twogether-local"]')) return home18()`,
  'const game = {}',
  'const registrations = [' + Array.from(names).join(',') + ']',
  'const initializers = registrations.map(register => register(game))',
  `if(game.profileError19){window.lionDone();home18();return}`,
  'for (const initialize of initializers) initialize?.()',
  'game.boot11().catch(lionFail)',
  '})();'
].join('\n')
// Expose the texture classes already bundled with our pinned Three build.
const three=read('vendor/lion-three.js')
if(!['mn=class extends Ml','Ji=class extends eu','Ti=class extends Wn','gn=class','Sl=class','wi=class','window.LionVendor={T:{'].every(k=>three.includes(k)))throw Error('Update Three texture exports')
const parts = {
  version, game, css: read('src/ui/style.css')+read('src/ui/lettering.css'),
  startup: read('src/startup.js'), vendor: three.replace('window.LionVendor={T:{','window.LionVendor={T:{PerspectiveCamera:mn,WebGLRenderTarget:Ji,ShaderMaterial:Ti,Texture:gn,PlaneGeometry:Sl,MeshBasicMaterial:wi,'),
  model: 'window.LionModel=' + JSON.stringify(read('assets/family.lz4.b64').trim()) + ';',
  speech: 'window.LionSpeech=' + JSON.stringify(JSON.parse(read('assets/speech.json'))).replaceAll('<','\\u003c') + ';'
}
const page = read('src/shell.html').replace(/\{\{(\w+)\}\}/g, (_, key) => {
  if (!Object.hasOwn(parts,key)) throw Error(key)
  return parts[key]
})
const scripts = [...page.matchAll(/<script>([\s\S]*?)<\/script>/gi)]
if (scripts.length !== 5) throw Error('Unexpected script count')
for (const [,src] of scripts) new Script(src)
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.html', page)
console.log('Twogether', version, modules.length, 'modules',Buffer.byteLength(page),'bytes')
