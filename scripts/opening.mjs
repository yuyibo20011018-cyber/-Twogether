import { readFileSync } from 'node:fs'
export function opening(source){
  const asset = file => readFileSync(new URL('../'+file,import.meta.url))
  const css = asset('src/home/opening.css').toString().replace('VERANDA',asset('assets/veranda.webp').toString('base64'))
  return source.replace('/*OPENING*/',()=>css)
}
