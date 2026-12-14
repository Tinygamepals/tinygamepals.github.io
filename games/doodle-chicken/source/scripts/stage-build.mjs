import {readFile, readdir, writeFile} from 'node:fs/promises'

const build = new URL('../dist/', import.meta.url)
const destination = new URL('../../', import.meta.url)
const check = process.argv.includes('--check')
const files = ['index.html', ...(await readdir(new URL('assets/', build))).map(name=>`assets/${name}`)]
for (const name of files) {
  const bytes = await readFile(new URL(name, build))
  const path = new URL(name, destination)
  if (check) {
    if (!bytes.equals(await readFile(path))) throw new Error(`Deployment copy differs: ${name}. Run npm run stage.`)
  } else await writeFile(path, bytes)
}
