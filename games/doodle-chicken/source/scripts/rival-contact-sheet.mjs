import {chromium} from 'playwright'
import {readdir,readFile} from 'node:fs/promises'

const directory=new URL('../src/rivals/',import.meta.url)
const files=(await readdir(directory)).filter(name=>name.endsWith('.svg')).sort()
const cards=await Promise.all(files.map(async file=>{
  const asset=await readFile(new URL(file,directory))
  const title=asset.toString().match(/<title>(.+)<\/title>/)?.[1]??file
  const [name,description]=title.split(', ')
  return `<figure><img src="data:image/svg+xml;base64,${asset.toString('base64')}" alt=""><figcaption><strong>${name}</strong><span>${description}</span></figcaption></figure>`
}))
const browser=await chromium.launch()
try {
  const page=await browser.newPage({viewport:{width:1320,height:1180},deviceScaleFactor:1})
  await page.setContent(`<!doctype html><meta charset="utf-8"><title>Doodle Chicken rival contact sheet</title>
  <style>
  *{box-sizing:border-box}body{margin:0;background:#f8f2e7;color:#282940;font:16px system-ui;padding:34px}
  h1{font-size:46px;letter-spacing:-.04em;margin:0}p{margin:8px 0 22px;color:#5b4e63}
  main{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}
  figure{margin:0;text-align:center;background:#fffdf7;border:1px solid #e4dacc;border-radius:14px;padding:10px 5px 12px}
  img{width:132px;height:116px;display:block;margin:auto}
  strong,span{display:block}span{font-size:13px;color:#5b4e63;margin-top:2px}
  </style><h1>Doodle Chicken rivals</h1><p>30 original drawings · 19 distinct rivals per race</p><main>${cards.join('')}</main>`)
  await page.locator('img').evaluateAll(images=>Promise.all(images.map(image=>image.decode())))
  await page.screenshot({path:'docs/screenshots/rival-contact-sheet.png',fullPage:true})
} finally {
  await browser.close()
}
