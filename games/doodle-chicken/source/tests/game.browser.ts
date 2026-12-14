import {test,expect,type Page} from '@playwright/test'
import {mkdirSync,writeFileSync} from 'node:fs'
import {aiTap,makeRace,step,jump,type Race} from '../src/race'

async function pixels(page:Page) {
  return page.locator('#canvas-host canvas').evaluate((el:HTMLCanvasElement)=>Array.from(el.getContext('2d')!.getImageData(0,0,512,512).data).reduce((sum,v,i)=>v&&i%4===3?sum+1:sum,0))
}
async function pixel(page:Page,x:number,y:number) {
  return page.locator('#canvas-host canvas').evaluate((el:HTMLCanvasElement,p)=>Array.from(el.getContext('2d')!.getImageData(p.x,p.y,1,1).data),{x,y})
}
async function image(page:Page) {
  return page.locator('#canvas-host canvas').evaluate(async(c:HTMLCanvasElement)=>{
    const data=c.getContext('2d')!.getImageData(0,0,512,512).data
    const hash=await crypto.subtle.digest('SHA-256',new Uint8ClampedArray(data))
    return Array.from(new Uint8Array(hash)).join(',')
  })
}
async function stroke(page:Page,points:number[][],checkPreview?:()=>Promise<void>) {
  const box=(await page.locator('#canvas-host canvas').boundingBox())!
  const [first,...rest]=points
  await page.mouse.move(box.x+first[0]*box.width,box.y+first[1]*box.height)
  await page.mouse.down()
  for(const [x,y] of rest) await page.mouse.move(box.x+x*box.width,box.y+y*box.height,{steps:6})
  if(checkPreview) await checkPreview()
  await page.mouse.up()
}
function tool(page:Page,name:string) {
  return page.getByRole('button',{name,exact:true}).click()
}
async function drawChicken(page:Page) {
  await tool(page,'Yellow')
  await tool(page,'Brush')
  await page.locator('#width').fill('55')
  for(let i=0;i<5;i++) await stroke(page,[[.24,.43+i*.037],[.30,.46+i*.03],[.46,.47+i*.038],[.61,.47+i*.026],[.68,.42+i*.026]])
  await stroke(page,[[.57,.46],[.63,.37],[.66,.31],[.71,.32],[.72,.40],[.66,.47],[.60,.47]])
  await tool(page,'Orange')
  await page.locator('#width').fill('22')
  await stroke(page,[[.72,.36],[.80,.38],[.73,.40]])
  await stroke(page,[[.41,.62],[.40,.72],[.44,.72]])
  await stroke(page,[[.54,.61],[.52,.72],[.57,.72]])
  await tool(page,'Pink')
  await stroke(page,[[.63,.29],[.64,.24],[.66,.28],[.69,.235],[.71,.285]])
  await tool(page,'Ink')
  await page.locator('#width').fill('20')
  await stroke(page,[[.70,.345]])
  await page.getByLabel('Chicken name').fill('Sunny Scribble')
  await expect(page.locator('#save-status')).toHaveText('Saved on this device')
}
test('D01–D05 blank state, drawing tools, pixels, history and cancellation',async({page})=>{
  await page.goto('/')
  await expect(page.getByRole('heading',{name:'Draw your racer!'})).toBeVisible()
  await expect(page.locator('#wallet')).toContainText('100 coins')
  await expect(page.locator('#wallet')).toContainText('5 gems')
  await expect(page.locator('#save-status')).toContainText('1 free drawing slot')
  await expect(page.locator('#race-button')).toBeDisabled()
  const samples=new Set<string>()
  for(const name of ['Pencil','Crayon','Brush','Marker']) {
    await tool(page,name)
    await expect(page.getByRole('button',{name,exact:true})).toHaveAttribute('aria-pressed','true')
    await stroke(page,[[.25,.25],[.75,.35]])
    expect(await pixels(page)).toBeGreaterThan(50)
    samples.add(await image(page))
    await tool(page,'Undo')
  }
  expect(samples.size).toBe(4)
  await tool(page,'Shapes')
  await page.locator('#shape').selectOption('Rectangle')
  const blank=await image(page)
  await stroke(page,[[.2,.2],[.8,.8]],async()=>expect(await image(page)).not.toBe(blank))
  const outline=await image(page)
  await tool(page,'Yellow')
  await tool(page,'Bucket')
  await stroke(page,[[.5,.5]])
  expect(await pixel(page,256,256)).toEqual([247,207,70,255])
  expect((await pixel(page,25,25))[3]).toBe(0)
  await tool(page,'Undo')
  expect(await image(page)).toBe(outline)
  await tool(page,'Redo')
  expect((await pixel(page,256,256))[3]).toBe(255)
  await stroke(page,[[.05,.05]])
  expect((await pixel(page,25,25))[3]).toBe(255)
  await tool(page,'Color picker')
  await stroke(page,[[.2,.5]])
  await expect(page.locator('#custom-color')).toHaveValue('#25263f')
  await page.locator('#custom-color').fill('#0b60e4')
  await expect(page.locator('#custom-color')).toHaveValue('#0b60e4')
  await tool(page,'Stamps')
  await page.locator('#stamp').selectOption('Heart')
  await stroke(page,[[.5,.5]])
  await tool(page,'Eraser')
  await page.locator('#width').fill('40')
  await stroke(page,[[.5,.5],[.55,.5]])
  expect((await pixel(page,256,256))[3]).toBe(0)
  const beforeClear=await image(page)
  await page.locator('#clear').click()
  await tool(page,'Keep drawing')
  expect(await image(page)).toBe(beforeClear)
  await page.locator('#clear').click()
  await page.getByRole('dialog').getByRole('button',{name:'Clear canvas'}).click()
  await expect.poll(()=>pixels(page)).toBe(0)
  await tool(page,'Undo')
  expect(await image(page)).toBe(beforeClear)
  await tool(page,'Pencil')
  const canvas=page.locator('#canvas-host canvas')
  const box=(await canvas.boundingBox())!
  await page.mouse.move(box.x+30,box.y+30)
  await page.mouse.down()
  await page.mouse.move(box.x+80,box.y+80)
  await canvas.evaluate(el=>{for(let id=1;id<15;id++) el.dispatchEvent(new PointerEvent('pointercancel',{pointerId:id}))})
  await page.mouse.up()
  expect(await image(page)).toBe(beforeClear)
  await stroke(page,[[.2,.1],[1.02,.2]])
  expect(await image(page)).not.toBe(beforeClear)
  await expect(page.locator('#redo')).toBeDisabled()
})
test('D02/D06 stylus geometry at DPR 1/2/3 and unusual art crops',async({browser})=>{
  for(const dpr of [1,2,3]) {
    const context=await browser.newContext({deviceScaleFactor:dpr,viewport:{width:1050,height:850}})
    const page=await context.newPage()
    await page.goto('http://localhost:4173')
    const forms=[[[.5,.18],[.5,.82]],[[.18,.5],[.82,.5]],[[.52,.52]]]
    for(const [i,name] of ['Pencil','Crayon','Brush','Marker'].entries()) {
      await tool(page,name)
      await stroke(page,forms[0])
      expect(await pixels(page)).toBeGreaterThan(0)
      await tool(page,'Undo')
    }
    for(const [i,form] of forms.entries()) {
      await tool(page,'Pencil');await stroke(page,form)
      const [x,y]=form[0].map(n=>Math.round(n*512))
      expect((await pixel(page,x,y))[3]).toBeGreaterThan(0)
      await page.locator('#race-button').click()
      const crop=await page.locator('#racer-preview canvas').evaluate((c:HTMLCanvasElement)=>({w:c.width,h:c.height,alpha:c.getContext('2d')!.getImageData(0,0,1,1).data[3]}))
      expect(crop.alpha).toBe(0)
      expect(i===0?crop.h>crop.w*10:i===1?crop.w>crop.h*10:crop.w<20&&crop.h<20).toBe(true)
      await tool(page,'Studio')
      await tool(page,'Undo')
    }
    await context.close()
  }
})
type Harness=Window & {runGameFrames:(jumps:boolean[])=>void;elapseGameTime:(ms:number)=>void}
async function fastClock(page:Page) {
  await page.addInitScript(()=>{
    let now=0,next=0,queue=new Map<number,FrameRequestCallback>()
    Object.defineProperty(performance,'now',{value:()=>now})
    window.requestAnimationFrame=callback=>{queue.set(++next,callback);return next}
    window.cancelAnimationFrame=id=>{queue.delete(id)}
    const get=crypto.getRandomValues.bind(crypto)
    crypto.getRandomValues=(<T extends ArrayBufferView|null>(array:T):T=>{
      if(array instanceof Uint32Array&&array.length===1) {array[0]=61;return array}
      return get(array)
    })
    const harness=window as unknown as Harness
    harness.elapseGameTime=ms=>{now+=ms}
    harness.runGameFrames=(jumps)=>{
      for(const tap of jumps) {
        if(tap) document.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true}))
        now+=1000/60+0.000001
        const current=queue
        queue=new Map()
        for(const callback of current.values()) callback(now)
      }
    }
  })
}
async function drive(page:Page,model:Race,frames:number,policy:(race:Race)=>boolean=()=>false) {
  const taps=[]
  for(let i=0;i<frames;i++) {
    const tap=policy(model)
    taps.push(tap)
    if(tap) jump(model)
    step(model)
  }
  await page.evaluate(taps=>(window as unknown as Harness).runGameFrames(taps),taps)
}
async function start(page:Page) {
  await page.locator('#race-button').click()
  await page.getByRole('button',{name:'Start race'}).click()
  await page.locator('#track').waitFor()
}
const screenshots='docs/screenshots'
test('D07/R01–R08/E01–E02 production loop, rescue, restart, hidden pause and persistent rewards',async({page},info)=>{
  await fastClock(page)
  const errors:string[]=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.setViewportSize({width:1250,height:900})
  await page.goto('/')
  await drawChicken(page)
  const drawing=await image(page)
  await page.reload()
  await expect(page.getByLabel('Chicken name')).toHaveValue('Sunny Scribble')
  expect(await image(page)).toBe(drawing)
  mkdirSync(screenshots,{recursive:true})
  const capture=async(name:string)=>{if(info.project.name==='chromium') await page.screenshot({path:`${screenshots}/${name}.png`,animations:'disabled'})}
  await capture('studio')
  await start(page)
  let model=makeRace(61,'Easy')
  await drive(page,model,180)
  await drive(page,model,123)
  await drive(page,model,20,()=>true)
  await capture('race')
  await page.evaluate(()=>{
    Object.defineProperty(document,'hidden',{configurable:true,value:true})
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await expect(page.getByText('Race paused')).toBeVisible()
  const progress=await page.locator('progress').getAttribute('value')
  await page.evaluate(()=>(window as unknown as Harness).runGameFrames(Array(160).fill(true)))
  await expect(page.locator('progress')).toHaveAttribute('value',progress!)
  await page.evaluate(()=>(window as unknown as Harness).elapseGameTime(30_000))
  await tool(page,'Resume race')
  await drive(page,model,2)
  const resumed=await page.locator('progress').getAttribute('value')
  expect(Number(resumed)-Number(progress)).toBeLessThan(.0015)
  await drive(page,model,358)
  await expect(page.getByRole('button',{name:/Retrieve/})).toBeEnabled()
  await capture('fall-rescue')
  await page.getByRole('button',{name:/Retrieve/}).dblclick({delay:12})
  await expect(page.getByRole('heading',{name:'Splish splash!'})).toBeHidden()
  await drive(page,model,2)
  await tool(page,'Pause')
  await tool(page,'Resume race')
  await drive(page,model,160)
  await tool(page,'Restart free')
  model=makeRace(61,'Easy')
  await expect(page.locator('#loot')).toContainText('0 coins')
  await drive(page,model,600)
  await expect(page.getByText('70 coins',{exact:false})).toBeVisible()
  await tool(page,'Leave race')
  await expect(page.locator('#wallet')).toContainText('70 coins')
  await page.getByRole('button',{name:'Start race'}).click()
  model=makeRace(61,'Easy')
  for(let batch=0;batch<16&&model.phase!=='finished';batch++) {
    await drive(page,model,200,r=>aiTap({...r.racers[0],lead:18},r.track))
  }
  await expect(page.getByRole('heading',{name:'Nice racing!'})).toBeVisible()
  await capture('results')
  const earned=await page.locator('#wallet').innerText()
  await page.reload()
  await expect(page.locator('#wallet')).toHaveText(earned,{useInnerText:true})
  await page.getByRole('button',{name:/Treasure/}).click()
  await tool(page,'Open chest')
  await expect(page.getByText('You found treasure!')).toBeVisible()
  await capture('chest-reward')
  const claimed=await page.locator('#wallet').innerText()
  expect(claimed).not.toBe(earned)
  await page.reload()
  await expect(page.locator('#wallet')).toHaveText(claimed,{useInnerText:true})
  await expect(page.getByRole('button',{name:/Treasure/})).toHaveCount(0)
  expect(await image(page)).toBe(drawing)
  const bankedCoins=Number((await page.locator('#wallet').innerText()).match(/(\d+) coins/)?.[1])
  await tool(page,'Shop')
  await tool(page,'Power-ups')
  await tool(page,'Buy Rocket Boost')
  await expect(page.locator('#wallet')).toContainText(`${bankedCoins-40} coins`)
  await expect(page.locator('.shop-item').filter({has:page.getByRole('heading',{name:'Rocket Boost',exact:true})})).toContainText('owned')
  expect(errors).toEqual([])
})
test('iPad emulation, portrait and landscape, touch drawing, tapping and HUD separation',async({browser},info)=>{
  const context=await browser.newContext({viewport:{width:820,height:1180},deviceScaleFactor:2,hasTouch:true})
  const page=await context.newPage()
  const errors:string[]=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.on('response',response=>{if(response.status()>=400&&response.url().includes('.png')) errors.push(`${response.status()} ${response.url()}`)})
  await fastClock(page)
  await page.goto('http://localhost:4173')
  const canvas=page.locator('#canvas-host canvas')
  const box=(await canvas.boundingBox())!
  const x=Math.round(box.x+100), y=Math.round(box.y+100)
  const scroll=await page.evaluate(()=>scrollY)
  if(info.project.name==='chromium') {
    const cdp=await context.newCDPSession(page)
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]})
    for(let i=1;i<=9;i++) await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+i*4,y:y+i*6}]})
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    expect(await pixels(page)).toBeGreaterThan(120)
  } else {
    await page.touchscreen.tap(x,y)
    expect(await pixels(page)).toBeGreaterThan(0)
  }
  expect(await page.evaluate(()=>scrollY)).toBe(scroll)
  await expect(page.locator('#save-status')).toHaveText('Saved on this device')
  const original=await image(page)
  await page.reload()
  await expect(page.locator('#race-button')).toBeEnabled()
  expect(await image(page)).toBe(original)
  await start(page)
  const model=makeRace(61,'Easy')
  await drive(page,model,181)
  await expect(page.locator('#position')).toBeVisible()
  const rivalReport=await page.evaluate(async()=>{
    const urls=Array.from(new Set(
      performance.getEntriesByType('resource')
        .map(entry=>entry.name)
        .filter(url=>/\.png($|\?)/.test(url))
    ))
    const hashes=new Set<string>()
    let badCorners=0
    let emptySprites=0
    let maxW=0
    let maxH=0
    for(const url of urls) {
      const img=new Image()
      img.src=url
      await img.decode()
      const w=img.naturalWidth, h=img.naturalHeight
      maxW=Math.max(maxW,w);maxH=Math.max(maxH,h)
      const c=document.createElement('canvas')
      c.width=w;c.height=h
      const ctx=c.getContext('2d')!
      ctx.drawImage(img,0,0)
      const data=ctx.getImageData(0,0,w,h).data
      const corners=[[0,0],[w-1,0],[0,h-1],[w-1,h-1]]
      if(corners.some(([cx,cy])=>data[(cy*w+cx)*4+3]!==0)) badCorners++
      let visible=0
      for(let i=3;i<data.length;i+=4) if(data[i]>=12) visible++
      if(visible===0) emptySprites++
      const digest=await crypto.subtle.digest('SHA-256',new Uint8ClampedArray(data))
      hashes.add(Array.from(new Uint8Array(digest)).join(','))
    }
    return {count:urls.length,unique:hashes.size,badCorners,emptySprites,maxW,maxH}
  })
  expect(errors).toEqual([])
  expect(rivalReport).toEqual({count:30,unique:30,badCorners:0,emptySprites:0,maxW:rivalReport.maxW,maxH:rivalReport.maxH})
  expect(rivalReport.maxW).toBeLessThanOrEqual(256)
  expect(rivalReport.maxH).toBeLessThanOrEqual(256)
  for(const [width,height] of [[820,1180],[1180,820],[390,844],[844,390]]) {
    await page.setViewportSize({width,height})
    const bounds=(await page.locator('.hud').boundingBox())!
    expect(bounds.x).toBeGreaterThanOrEqual(0)
    expect(bounds.x+bounds.width).toBeLessThanOrEqual(width)
    const button=(await page.locator('#pause').boundingBox())!
    expect(Math.min(button.height,button.width)).toBeGreaterThanOrEqual(44)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
    const track=(await page.locator('#track').boundingBox())!
    await page.touchscreen.tap(Math.floor(track.x+track.width*.65),Math.floor(track.y+track.height*.54))
    await drive(page,model,8)
    await expect(page.locator('#race-hint')).toBeHidden()
    expect(await page.evaluate(()=>scrollY)).toBe(0)
  }
  await page.locator('#pause').tap()
  await expect(page.getByText('Race paused')).toBeVisible()
  await context.close()
})
test('R04/R05 missing coins or gems disables rescue and restart remains free',async({page})=>{
  await fastClock(page)
  await page.goto('/')
  await stroke(page,[[.3,.3],[.6,.6]])
  await expect(page.locator('#save-status')).toHaveText('Saved on this device')
  for(const wallet of [{coins:29,gems:5},{coins:100,gems:0}]) {
    await page.evaluate(wallet=>new Promise<void>((resolve,reject)=>{
      const open=indexedDB.open('doodle-chicken',1)
      open.onsuccess=()=>{
        const db=open.result,tx=db.transaction('profile','readwrite'),store=tx.objectStore('profile')
        const read=store.get('current')
        read.onsuccess=()=>store.put({...read.result,wallet},'current')
        tx.oncomplete=()=>{db.close();resolve()}
        tx.onabort=()=>reject(tx.error)
      }
      open.onerror=()=>reject(open.error)
    }),wallet)
    await page.reload()
    await start(page)
    const model=makeRace(61,'Easy')
    await drive(page,model,510)
    await expect(page.getByRole('button',{name:/Retrieve/})).toBeDisabled()
    await tool(page,'Restart free')
    await expect(page.locator('#progress')).toHaveAttribute('value','0')
    await drive(page,makeRace(61,'Easy'),510)
    await tool(page,'Leave race')
    await expect(page.locator('#wallet')).toContainText(`${wallet.coins} coins`)
    await expect(page.locator('#wallet')).toContainText(`${wallet.gems} gems`)
    await tool(page,'Studio')
  }
})
test('preliminary production frame pacing with 20 simulated racers',async({page},info)=>{
  await page.setViewportSize({width:1250,height:900})
  await page.goto('/')
  await stroke(page,[[.3,.3],[.6,.6]])
  await start(page)
  await expect(page.locator('#count')).toHaveText('')
  const timing=await page.evaluate(()=>new Promise<{frames:number;fps:number;p95:number}>(resolve=>{
    const samples:number[]=[]
    let first=0, prior=0
    function sample(now:number) {
      if(!first) first=now
      if(prior) samples.push(now-prior)
      prior=now
      if(now-first<5000) {
        document.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true}))
        requestAnimationFrame(sample)
      } else {
        samples.sort((a,b)=>a-b)
        resolve({frames:samples.length,fps:+(1000*samples.length/(now-first)).toFixed(2),p95:+samples[Math.ceil(samples.length*.95)-1].toFixed(2)})
      }
    }
    requestAnimationFrame(sample)
  }))
  mkdirSync('docs/metrics',{recursive:true})
  writeFileSync(`docs/metrics/${info.project.name}.json`,JSON.stringify(timing,null,2)+'\n')
  expect(timing.frames).toBeGreaterThan(0)
  await expect(page.getByRole('heading',{name:'Splish splash!'})).toBeHidden()
})

test('Home opens the Tiny Game Pals catalog and preserves the studio drawing',async({page})=>{
  const home='https://tinygamepals.github.io/'
  await page.route(home,route=>route.fulfill({body:'Tiny Game Pals',contentType:'text/plain'}))
  await page.goto('/')
  await stroke(page,[[.24,.24],[.65,.65]])
  const artwork=await image(page)
  await page.getByRole('link',{name:'Tiny Game Pals home'}).click()
  await expect(page).toHaveURL(home)
  await page.goBack()
  await expect(page.locator('#race-button')).toBeEnabled()
  expect(await image(page)).toBe(artwork)
  await start(page)
  const homeLink=page.getByRole('link',{name:'Tiny Game Pals home'})
  await expect(homeLink).toBeVisible()
  await expect(homeLink).toHaveAttribute('href',home)
})

test('expanded M1 migrates a v1 profile, buys and equips in the store, switches drawings and uses a paid power',async({page},info)=>{
  await page.setViewportSize({width:820,height:1180})
  await fastClock(page)
  await page.goto('/')
  await drawChicken(page)
  await page.getByLabel('Chicken name').fill('Original Doodle')
  await expect(page.locator('#save-status')).toHaveText('Saved on this device')
  const drawing=await image(page)
  await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
    const open=indexedDB.open('doodle-chicken',1)
    open.onsuccess=()=>{
      const db=open.result,tx=db.transaction('profile','readwrite'),object=tx.objectStore('profile')
      const read=object.get('current')
      read.onsuccess=()=>{
        const {wins,chests,results,rescueIds,ledger,chickens}=read.result
        object.put({version:1,wallet:{coins:650,gems:15},wins,chests,results,rescueIds,ledger,drawing:chickens.starter.drawing},'current')
      }
      tx.oncomplete=()=>{db.close();resolve()}
      tx.onerror=()=>reject(tx.error)
    }
    open.onerror=()=>reject(open.error)
  }))
  await page.reload()
  await expect(page.getByLabel('Chicken name')).toHaveValue('Original Doodle')
  expect(await image(page)).toBe(drawing)
  await tool(page,'Shop')
  await tool(page,'Accessories')
  await tool(page,'Preview Crown')
  const preview=page.getByLabel('Chicken preview')
  const getPreview=()=>preview.evaluate((element:HTMLCanvasElement)=>element.toDataURL())
  const crown=await getPreview()
  await tool(page,'Preview Sunglasses')
  expect(await getPreview()).not.toBe(crown)
  await page.getByRole('button',{name:'Buy Crown',exact:true}).dblclick()
  const crownCard=page.locator('.shop-item').filter({has:page.getByRole('heading',{name:'Crown',exact:true})})
  await crownCard.getByRole('button',{name:'Equip',exact:true}).click()
  await expect(crownCard).toContainText('Equipped')
  await expect(page.locator('#wallet')).toContainText('550 coins')
  if(info.project.name==='chromium') await page.screenshot({path:`${screenshots}/expanded-shop.png`})
  await tool(page,'Brushes')
  await tool(page,'Buy Sparkle Brush')
  await tool(page,'Equip')
  await tool(page,'Power-ups')
  await tool(page,'Buy Rocket Boost')
  const rocket=page.locator('.shop-item').filter({has:page.getByRole('heading',{name:'Rocket Boost',exact:true})})
  await expect(rocket).toContainText('1 owned')
  await tool(page,'Collection')
  await tool(page,'Unlock slot')
  await expect(page.getByText('Empty slot',{exact:true})).toBeVisible()
  await tool(page,'New chicken')
  await expect(page.locator('#race-button')).toBeDisabled()
  await stroke(page,[[.33,.63],[.63,.28]])
  await page.getByLabel('Chicken name').fill('Second Doodle')
  await expect(page.locator('#save-status')).toHaveText('Saved on this device')
  const second=await image(page)
  expect(second).not.toBe(drawing)
  await page.reload()
  await expect(page.getByLabel('Chicken name')).toHaveValue('Second Doodle')
  expect(await image(page)).toBe(second)
  await tool(page,'Collection')
  if(info.project.name==='chromium') await page.screenshot({path:`${screenshots}/expanded-collection.png`})
  await page.locator('.shop-item').filter({has:page.getByRole('heading',{name:'Original Doodle'})}).getByRole('button',{name:'Edit'}).click()
  await expect(page.getByLabel('Chicken name')).toHaveValue('Original Doodle')
  expect(await image(page)).toBe(drawing)
  await expect(page.locator('#premium-status')).toContainText('Sparkle Brush')
  await page.locator('#race-button').click()
  await page.getByLabel('Slot 1').selectOption('rocket')
  await page.getByRole('button',{name:'Start race'}).click()
  await expect(page.locator('#track')).toBeVisible()
  await drive(page,makeRace(61,'Easy'),182)
  await page.getByRole('button',{name:'1 · Rocket Boost'}).click()
  await expect.poll(async()=>{
    await page.evaluate(()=>(window as unknown as Harness).runGameFrames([false]))
    return page.locator('#boost-0').textContent()
  }).toBe('1 · Empty')
  const boosted=await page.locator('#progress').getAttribute('value')
  await page.evaluate(()=>(window as unknown as Harness).runGameFrames(Array(10).fill(false)))
  expect(Number(await page.locator('#progress').getAttribute('value'))-Number(boosted)).toBeGreaterThan(.0055)
  await page.reload()
  await tool(page,'Shop')
  await tool(page,'Power-ups')
  await expect(rocket).toContainText('0 owned')
})

test('M2 buys a world, retains selection and uses its themed rescue and restart',async({page})=>{
  await fastClock(page)
  await page.setViewportSize({width:820,height:1180})
  await page.goto('/')
  await stroke(page,[[.35,.35],[.63,.55]])
  await expect(page.locator('#save-status')).toHaveText('Saved on this device')
  await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
    const opening=indexedDB.open('doodle-chicken',1)
    opening.onsuccess=()=>{
      const db=opening.result,tx=db.transaction('profile','readwrite'),storage=tx.objectStore('profile')
      const read=storage.get('current')
      read.onsuccess=()=>storage.put({...read.result,wallet:{coins:500,gems:8}},'current')
      tx.oncomplete=()=>{db.close();resolve()}
      tx.onabort=()=>reject(tx.error)
    }
    opening.onerror=()=>reject(opening.error)
  }))
  await page.reload()
  await page.locator('#race-button').click()
  await expect(page.locator('[data-world]')).toHaveCount(8)
  await expect(page.getByRole('button',{name:'Buy Toy Kingdom'})).toBeDisabled()
  await tool(page,'Buy Candy Land')
  const card=page.locator('.shop-item').filter({has:page.getByRole('heading',{name:'Candy Land',exact:true})})
  await expect(card).toHaveAttribute('aria-current','true')
  await expect(page.locator('#wallet')).toContainText('250 coins')
  await tool(page,'Shop')
  await tool(page,'Tracks')
  await expect(card).toHaveAttribute('aria-current','true')
  await page.reload()
  await page.locator('#race-button').click()
  await expect(page.locator('[data-world=candy-land]')).toHaveAttribute('aria-current','true')
  await page.setViewportSize({width:1180,height:820})
  await page.getByRole('button',{name:'Start race'}).click()
  await expect(page.locator('.track-label')).toHaveText('Candy Land')
  await drive(page,makeRace(61,'Easy',0,[],'candy-land'),560)
  await expect(page.getByRole('heading',{name:'Chocolate splash!'})).toBeVisible()
  await tool(page,'Restart free')
  await expect(page.locator('.track-label')).toHaveText('Candy Land')
  await expect(page.locator('#progress')).toHaveAttribute('value','0')
})

test('M3 costumes show shop thumbnails and states, visual dressing room, footwear, mute persistence and race feedback',async({page})=>{
  await fastClock(page)
  await page.setViewportSize({width:390,height:844})
  const errors:string[]=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.goto('/')
  await stroke(page,[[.5,.27],[.51,.74]])
  await page.getByLabel('Chicken name').fill('Tall original')
  await expect(page.locator('#save-status')).toHaveText('Saved on this device')
  const original=await image(page)
  await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
    const db=indexedDB.open('doodle-chicken',1)
    db.onsuccess=()=>{
      const tx=db.result.transaction('profile','readwrite'),store=tx.objectStore('profile'),read=store.get('current')
      read.onsuccess=()=>store.put({...read.result,wallet:{coins:1200,gems:25},wins:3},'current')
      tx.oncomplete=()=>{db.result.close();resolve()}
      tx.onabort=()=>reject(tx.error)
    }
  }))
  await page.reload()
  await tool(page,'Shop')
  await tool(page,'Costumes')
  await expect(page.locator('[data-costume-preview]')).toHaveCount(14)
  await expect(page.locator('[data-costume-canvas]')).toHaveCount(14)
  const paintedThumbs=await page.locator('[data-costume-canvas]').evaluateAll(els=>els.every(el=>{
    const c=el as HTMLCanvasElement
    const data=c.getContext('2d')!.getImageData(0,0,c.width,c.height).data
    for(let i=3;i<data.length;i+=4) if(data[i]>0) return true
    return false
  }))
  expect(paintedThumbs).toBe(true)
  await expect(page.locator('[data-costume-card="superhero"]')).toHaveAttribute('data-state','owned')
  await expect(page.locator('[data-costume-card="superhero"]')).toContainText('Owned')
  await expect(page.locator('[data-costume-card="ninja"]')).toHaveAttribute('data-state','locked')
  await expect(page.locator('[data-costume-card="ninja"]')).toContainText('Locked')
  await expect(page.locator('[data-costume-card="princess"]')).toHaveAttribute('data-state','affordable')
  await expect(page.locator('[data-costume-card="princess"]')).toContainText('Affordable')
  await page.evaluate(()=>document.querySelector('[data-costume-preview="dinosaur"]')!.scrollIntoView({block:'center'}))
  const beforeShopY=await page.evaluate(()=>window.scrollY)
  expect(beforeShopY).toBeGreaterThan(20)
  await page.locator('[data-costume-preview="dinosaur"]').click()
  await expect(page.locator('#costume-preview-name')).toHaveText('Dinosaur')
  await expect(page.locator('[data-costume-card="dinosaur"] .selected-pill')).toBeVisible()
  expect(Math.abs(await page.evaluate(()=>window.scrollY)-beforeShopY)).toBeLessThanOrEqual(2)
  await tool(page,'Buy Princess')
  await tool(page,'Buy Banana')
  await tool(page,'Buy Unicorn')
  await tool(page,'Dressing Room')
  await expect(page.locator('#app select')).toHaveCount(0)
  await expect(page.locator('.dressing-stage canvas')).toBeVisible()
  const detailsCollapsedByDefault=await page.locator('[data-adjust-slot]').evaluateAll(els=>els.every(el=>!(el as HTMLDetailsElement).open))
  expect(detailsCollapsedByDefault).toBe(true)
  await page.locator('[data-outfit-id="banana"]').click()
  await expect(page.locator('[data-outfit-id="banana"]')).toHaveAttribute('aria-pressed','true')
  await expect(page.locator('[data-slot-status="head"]')).toHaveText('Banana')
  await expect(page.locator('[data-slot-status="body"]')).toHaveText('Banana')
  await page.getByText('Adjust body piece',{exact:true}).click()
  await expect(page.locator('[data-adjust-slot="body"]')).toHaveJSProperty('open',true)
  const headPrincess=page.locator('[data-piece-slot="head"][data-piece-id="princess"]')
  await page.evaluate(()=>document.querySelector('[data-piece-slot="head"][data-piece-id="princess"]')!.scrollIntoView({block:'center'}))
  const beforeDressingY=await page.evaluate(()=>window.scrollY)
  expect(beforeDressingY).toBeGreaterThan(20)
  await headPrincess.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-slot-status="head"]')).toHaveText('Princess')
  await expect(page.locator('[data-slot-status="body"]')).toHaveText('Banana')
  await expect(page.locator('[data-adjust-slot="body"]')).toHaveJSProperty('open',true)
  expect(Math.abs(await page.evaluate(()=>window.scrollY)-beforeDressingY)).toBeLessThanOrEqual(2)
  expect(await page.evaluate(()=>document.activeElement?.getAttribute('data-piece-id'))).toBe('princess')
  await page.getByText('Adjust head piece',{exact:true}).click()
  const slider=page.locator('[data-slot=head][data-transform=rotation]')
  await slider.fill('35')
  await expect(slider).toHaveValue('35')
  await page.locator('[data-piece-slot="feet"][data-piece-id="oversized-shoes"]').click()
  await expect(page.locator('[data-slot-status="feet"]')).toHaveText('Oversized Shoes')
  await expect(page.locator('#ability-choices')).not.toContainText('Oversized')
  await page.locator('[data-ability-id="banana"]').click()
  await expect(page.getByText('Race ability saved.')).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  await tool(page,'Collection')
  await tool(page,'Unlock slot')
  await tool(page,'New chicken')
  await page.getByLabel('Chicken name').fill('Second chicken')
  await stroke(page,[[.27,.5],[.72,.51]])
  await expect(page.locator('#save-status')).toHaveText('Saved on this device')
  await tool(page,'Collection')
  await tool(page,'Dressing Room')
  await expect(page.locator('[data-slot-status="head"]')).toHaveText('Empty')
  await expect(page.locator('#clear-outfit')).toBeDisabled()
  await page.reload()
  await expect(page.getByLabel('Chicken name')).toHaveValue('Second chicken')
  await tool(page,'Collection')
  await page.locator('.shop-item').filter({has:page.getByRole('heading',{name:'Tall original'})}).getByRole('button',{name:'Edit'}).click()
  expect(await image(page)).toBe(original)
  await page.setViewportSize({width:1180,height:820})
  await tool(page,'Collection')
  await tool(page,'Dressing Room')
  await expect(page.locator('[data-ability-id="banana"]')).toHaveAttribute('aria-pressed','true')
  await expect(page.locator('[data-slot-status="head"]')).toHaveText('Princess')
  await expect(page.locator('[data-slot-status="feet"]')).toHaveText('Oversized Shoes')
  await page.getByText('Adjust head piece',{exact:true}).click()
  await expect(slider).toHaveValue('35')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  await page.locator('[data-piece-slot="feet"][data-piece-id=""]').click()
  await expect(page.locator('[data-slot-status="feet"]')).toHaveText('Empty')
  await page.locator('[data-piece-slot="feet"][data-piece-id="mismatched-boots"]').click()
  await expect(page.locator('[data-slot-status="feet"]')).toHaveText('Mismatched Boots')
  await page.locator('#mute-toggle').click()
  await expect(page.locator('#mute-toggle')).toHaveAttribute('aria-pressed','true')
  await page.reload()
  await expect(page.locator('#mute-toggle')).toHaveAttribute('aria-pressed','true')
  await page.locator('#mute-toggle').click()
  await expect(page.locator('#mute-toggle')).toHaveAttribute('aria-pressed','false')
  await start(page)
  await expect(page.locator('#track')).toBeVisible()
  await expect(page.locator('.race-header #mute-toggle')).toBeVisible()
  await drive(page,makeRace(61,'Easy',3),185)
  const power=page.locator('#costume-power')
  await expect(power).toBeEnabled()
  await power.click()
  await page.evaluate(()=>(window as unknown as Harness).runGameFrames([false]))
  await expect(power).toContainText('Active')
  await expect(power).toBeDisabled()
  await expect(page.locator('#power-feedback')).toHaveText('Peel dropped!')
  await expect(page.locator('.race-powers [id^=boost-]')).toHaveCount(2)
  expect(errors).toEqual([])
})

test.describe('pet touch flows',()=>{
  test.use({hasTouch:true})
test('M4 pets preserve costumes and drawings through hatching and Paradise in both orientations',async({page})=>{
  await page.setViewportSize({width:820,height:1180})
  await page.goto('/')
  await stroke(page,[[.25,.3],[.62,.54]])
  await expect(page.locator('#save-status')).toHaveText('Saved on this device')
  const drawing=await image(page)
  await tool(page,'Pets')
  await tool(page,'Egg Shop')
  await tool(page,'Buy Spotted egg')
  await expect(page.getByRole('status').filter({hasText:'Egg ready'})).toBeVisible()
  await tool(page,'Hatching Room')
  const egg=page.getByRole('button',{name:'Tap to hatch Spotted egg'})
  for(let tap=1;tap<=5;tap++) {
    await egg.tap()
    await expect(egg).toContainText(tap+' / 10')
  }
  await page.reload()
  await tool(page,'Pets')
  await tool(page,'Hatching Room')
  await expect(egg).toContainText('5 / 10')
  for(let tap=6;tap<=10;tap++) {
    await egg.tap()
    if(tap<10) await expect(egg).toContainText(tap+' / 10')
  }
  await expect(page.getByText(/Say hello to/)).toBeVisible()
  await page.getByRole('navigation',{name:'Pet areas'}).getByRole('button',{name:'Pets',exact:true}).click()
  await page.getByRole('textbox',{name:'Name'}).fill('Puddle')
  await tool(page,'Save pet')
  await tool(page,'Equip companion')
  await expect(page.getByText('1 pets · 1 racing companions')).toBeVisible()
  await tool(page,'Pet Paradise')
  await expect(page.getByRole('button',{name:'Move Puddle'})).toBeVisible()
  await tool(page,'Outdoors')
  await tool(page,'Bring Puddle here')
  await expect(page.getByRole('button',{name:'Move Puddle'})).toBeVisible()
  const stage=page.locator('.paradise-stage')
  await stage.tap({position:{x:100,y:130}})
  await stage.getByRole('button',{name:'Move Puddle'}).waitFor()
  await page.locator('summary').getByText('Decorations').click()
  await tool(page,'Place Stuffed toy')
  await stage.tap({position:{x:190,y:170}})
  await expect(page.getByRole('button',{name:'Move Stuffed toy'})).toBeVisible()
  await tool(page,'Bubble bath')
  await expect(page.getByText('Bubble bath with Puddle!')).toBeVisible()
  await page.setViewportSize({width:1180,height:820})
  await page.reload()
  await expect.poll(()=>image(page)).toBe(drawing)
  await tool(page,'Pets')
  await tool(page,'Pet Paradise')
  await tool(page,'Outdoors')
  await expect(page.getByRole('button',{name:'Move Puddle'})).toBeVisible()
  await expect(page.getByRole('button',{name:'Move Stuffed toy'})).toBeVisible()
})
})
