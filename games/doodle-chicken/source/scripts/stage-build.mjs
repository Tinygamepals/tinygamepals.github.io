import {readFile, readdir, writeFile} from 'node:fs/promises'

const build = new URL('../dist/', import.meta.url)
const destination = new URL('../../', import.meta.url)
const check = process.argv.includes('--check')
const files = ['index.html', ...(await readdir(new URL('assets/', build))).map(name=>`assets/${name}`)]
for (const name of files) {
  let bytes = await readFile(new URL(name, build))
  // Keep the repository touch policy external to the immutable Vite bundles.
  if (name === 'index.html') bytes = Buffer.from(bytes.toString('utf8').replace(
    '  <link rel="stylesheet"', '  <link rel="stylesheet" href="../../game-touch.css">\n  <link rel="stylesheet"'))
  const path = new URL(name, destination)
  if (check) {
    if (!bytes.equals(await readFile(path))) throw new Error(`Deployment copy differs: ${name}. Run npm run stage.`)
  } else await writeFile(path, bytes)
}
