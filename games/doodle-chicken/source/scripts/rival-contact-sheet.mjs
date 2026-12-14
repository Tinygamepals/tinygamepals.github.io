import {chromium} from 'playwright'
import {mkdir,readdir,readFile} from 'node:fs/promises'
import {dirname,resolve} from 'node:path'

const directory=new URL('../src/rivals/',import.meta.url)
const outputPath=resolve(process.cwd(),process.argv[2]??'docs/screenshots/rival-contact-sheet.png')
const files=(await readdir(directory)).filter(name=>name.endsWith('.png')).sort()
const cards=await Promise.all(files.map(async file=>{
  const asset=await readFile(new URL(file,directory))
  const match=file.match(/^(\d+)-([^.]+)\.png$/)
  const number=match?.[1]??''
  const rawName=match?.[2]??file
  const name=rawName.charAt(0).toUpperCase()+rawName.slice(1)
  return `<figure><img src="data:image/png;base64,${asset.toString('base64')}" alt="${number} ${name}"><figcaption><strong>${number} · ${name}</strong></figcaption></figure>`
}))
const browser=await chromium.launch()
try {
  const page=await browser.newPage({viewport:{width:1320,height:1220},deviceScaleFactor:1})
  await page.setContent(`<!doctype html><meta charset="utf-8"><title>Doodle Chicken rival contact sheet</title>
  <style>
  *{box-sizing:border-box}body{margin:0;background:#f8f2e7;color:#282940;font:16px system-ui;padding:34px}
  h1{font-size:46px;letter-spacing:-.04em;margin:0}p{margin:8px 0 22px;color:#5b4e63}
  main{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}
  figure{margin:0;text-align:center;background:#fffdf7;border:1px solid #e4dacc;border-radius:14px;padding:12px 6px}
  img{width:136px;height:136px;object-fit:contain;display:block;margin:auto}
  strong{display:block;font-size:15px;margin-top:8px}
  </style><h1>Doodle Chicken rivals</h1><p>30 kid-drawn sprites · 19 distinct rivals per race</p><main>${cards.join('')}</main>`)
  await page.locator('img').evaluateAll(images=>Promise.all(images.map(image=>image.decode())))
  await mkdir(dirname(outputPath),{recursive:true})
  await page.screenshot({path:outputPath,fullPage:true})
} finally {
  await browser.close()
}
