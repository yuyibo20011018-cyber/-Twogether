import { readFileSync, copyFileSync } from 'node:fs'
const built = new URL('../dist/index.html', import.meta.url)
const shipped = new URL('../index.html', import.meta.url)
const mode = process.argv[2]
if (!['check', 'prepare'].includes(mode)) throw Error('Expected check or prepare')
if (mode === 'prepare') copyFileSync(built, shipped)
if (!readFileSync(built).equals(readFileSync(shipped))) {
  throw Error('index.html 与构建结果不同。请在集成发布时运行 npm run release:prepare')
}
console.log('发布成品与当前构建一致')
