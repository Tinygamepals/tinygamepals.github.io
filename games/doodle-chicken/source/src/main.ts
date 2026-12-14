import {connectPets,petPage,type PetTab} from './pet-ui'
import {eggs,species} from './pets'
import {costumeById,costumeItemId,costumeSlots,isCostume,isWearable,neutralTransform,wearableName,type CostumeId,type CostumeSlot,type Transform} from './costumes'
import {abilityButtonsMarkup,abilityDescription,costumeStoreCards,dressingControls,isOutfitEquipped,previewOutfit,wornCostumeChoices} from './costume-ui'
import {drawCostumeThumb,drawPieceThumb} from './wearables'
import {defaultWorld,isWorld,worldIds,worlds} from './worlds'
import {paintScenery,paintPlatform} from './scenery'
import './style.css'
import {colors,Studio,tools} from './studio'
import {type Difficulty,type Money,tuning} from './config'
import {chooseCostumeAbility,equipOutfit,equippedAbility,setCostumePiece,transformPiece,selectedWorld,selectWorld,activeChicken,addChicken,buySlot,canAfford,deleteChicken,equip,purchase,usePower,affordable,chargeRescue,claim,finish,fresh,ProfileStore,type Profile,type Result} from './profile'
import {activateCostume,activatePower,dt,jump,makeRace,rank,rescue,step,type Race} from './race'
import {RaceView} from './render'
import {loadRivalArt} from './rival-art'
import {catalog,categories,powers,progressionTier,slotCap,slotPrice,type Category,type Equipment,type Power} from './catalog'
import {isMuted,playAbilitySound,playSound,prepareSound,previewArtwork,setMuted} from './cosmetics'

const root=document.querySelector<HTMLElement>('#app')!
const icons=['✎','▰','🖌','▱','▧','◒','◉','◇','☆']
const money=(value:Money)=>`<span class="currency"><span>🟡 ${value.coins} <small>${value.coins===1?'coin':'coins'}</small></span><span>💎 ${value.gems} <small>${value.gems===1?'gem':'gems'}</small></span></span>`
const homeLink='<a class="home-link" href="https://tinygamepals.github.io/" aria-label="Tiny Game Pals home">‹ Home</a>'
const emblem='<span class="brand-icon" aria-hidden="true">✿</span><span>Doodle <b>Chicken</b></span>'
let store:ProfileStore, profile:Profile=fresh(), name='Chicken'
let rivalArt:HTMLCanvasElement[]
let difficulty:Difficulty='Easy', seed=0, race:Race, raceId='', sprite:HTMLCanvasElement|undefined
let screen=''
let loadout:(Power|null)[]=[null,null], activating=false
const recentPurchases=new Map<string,number>()
let costumePreview:CostumeId='princess'
let category:Category='Backgrounds', previewId='', shopBack:()=>void
const makeId=()=>Array.from(crypto.getRandomValues(new Uint32Array(4)),value=>value.toString(16).padStart(8,'0')).join('')
let resetRaceClock=()=>{}
let raf=0, dirty=0, stored=0, saving=Promise.resolve(), timer=0, busy=false, notice=''
let StudioPage:HTMLElement
const studio=new Studio(edit,()=>syncTools())
const $=<T extends HTMLElement=HTMLElement>(selector:string)=>root.querySelector<T>(selector)!
function muteButton() {
  const muted=isMuted()
  return `<button type="button" id="mute-toggle" class="mute-btn" aria-pressed="${muted}" aria-label="${muted?'Unmute sound':'Mute sound'}" title="${muted?'Sound off':'Sound on'}">${muted?'🔇':'🔊'}</button>`
}
function header(extra='') {
  return `<header class="site-header"><div class="header-brand">${homeLink}<div class="brand">${emblem}</div></div><div class="header-actions"><span id="wallet">${money(profile.wallet)}</span>${muteButton()}${extra}</div></header>`
}
function swap(id:string,html:string) {
  screen=id
  cancelAnimationFrame(raf)
  root.className=id==='race'?'race-root':''
  root.innerHTML=html
  const mute=root.querySelector<HTMLButtonElement>('#mute-toggle')
  if(mute) mute.onclick=()=>{
    const next=!isMuted()
    setMuted(next)
    if(!next) prepareSound()
    mute.setAttribute('aria-pressed',String(next))
    mute.setAttribute('aria-label',next?'Unmute sound':'Mute sound')
    mute.title=next?'Sound off':'Sound on'
    mute.textContent=next?'🔇':'🔊'
  }
  const nav=root.querySelector<HTMLElement>('.site-header')
  if(nav) {
    const menu=document.createElement('nav')
    menu.className='game-nav'
    menu.setAttribute('aria-label','Game')
    for(const [title,destination] of [['Studio','studio'],['Collection','collection'],['Shop','shop'],['Pets','pets']]) {
      if(screen===destination||(destination==='studio'&&(screen==='setup'||screen==='results'))) continue
      const button=document.createElement('button')
      button.textContent=title
      button.onclick=()=>safe(async()=>{
        await save()
        notice=''
        if(destination==='pets') petsPage()
        if(destination==='studio') studioScreen()
        if(destination==='collection') collection()
        if(destination==='shop') {
          const back=screen==='setup'?setup:screen==='collection'?collection:studioScreen
          openShop(back,screen==='setup'?'Power-ups':undefined)
        }
      })
      menu.append(button)
    }
    nav.after(menu)
  }
  const home=root.querySelector<HTMLAnchorElement>('.home-link')
  if(home&&screen==='studio') home.onclick=event=>{
    if(dirty===stored||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return
    event.preventDefault()
    safe(async()=>{
      await save()
      location.assign(home.href)
    })
  }
  window.scrollTo(0,0)
  if(notice) report(notice)
}
function report(message:string) {
  notice=message
  const status=root.querySelector('#notice')
  if(status) status.textContent=message
}
const status='<p id="notice" class="notice" role="status"></p>'
function click(id:string,action:()=>void) { $<HTMLButtonElement>('#'+id).onclick=action }
function safe(action:()=>Promise<void>) {
  if(busy) return
  busy=true
  void action().catch(error=>report(error instanceof Error?error.message:'Could not save your changes. Please try again.')).finally(()=>{busy=false})
}
async function transaction<T>(action:(p:Profile)=>T) {
  const result=await store.transact(action)
  profile=result.profile
  if(result.recovered) report('Your last readable backup was restored.')
  const wallet=root.querySelector('#wallet')
  if(wallet) wallet.innerHTML=money(profile.wallet)
  return result.value
}
function edit() {
  dirty++
  if(screen==='studio') {
    syncTools()
    $('#save-status').textContent='Saving…'
  }
  window.clearTimeout(timer)
  timer=window.setTimeout(()=>void save().catch(()=>report('Your drawing could not be saved. Try again before leaving.')),180)
}
function save() {
  window.clearTimeout(timer)
  const revision=dirty
  const chicken=profile.activeChicken
  if(revision===stored) return saving
  const label=name.trim()||'Chicken'
  const image=studio.raster()
  const task=saving.catch(()=>undefined).then(async()=>{
    await transaction(p=>{if(p.chickens[chicken]) p.chickens[chicken].drawing={name:label,image,format:'rgba'}})
    stored=revision
    if(screen==='studio'&&stored===dirty) $('#save-status').textContent='Saved on this device'
  })
  saving=task
  return task
}
function syncTools() {
  if(screen!=='studio') return
  root.querySelectorAll<HTMLButtonElement>('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool===studio.tool)))
  root.querySelectorAll<HTMLButtonElement>('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===studio.color)))
  $<HTMLInputElement>('#custom-color').value=studio.color
  $<HTMLButtonElement>('#undo').disabled=!studio.canUndo
  $<HTMLButtonElement>('#redo').disabled=!studio.canRedo
  $<HTMLButtonElement>('#race-button').disabled=!studio.sprite()
  $('#shape-choice').hidden=studio.tool!=='Shapes'
  $('#stamp-choice').hidden=studio.tool!=='Stamps'
  $('#blank-hint').hidden=!$<HTMLButtonElement>('#race-button').disabled
}
function studioScreen() {
  if(!StudioPage) {
    StudioPage=document.createElement('section')
    StudioPage.className='studio-layout'
    StudioPage.innerHTML=`
      <section class="studio-intro"><div class="eyebrow"><span class="dash"></span> THE DRAWING STUDIO</div>
      <h1>Draw your <em>racer!</em></h1><p>Give your chicken a little personality. Whatever you draw comes along for the race.</p></section>
      <div class="workbench"><section class="paper-frame" aria-label="Drawing board">
        <div class="board-bar"><strong><span class="green-dot"></span> My canvas</strong>
        <div class="history"><button id="undo" aria-label="Undo">↶ <span>Undo</span></button><button id="redo" aria-label="Redo">↷ <span>Redo</span></button></div></div>
        <div id="canvas-host"></div>
        <div class="board-footer"><label for="chicken-name">Chicken name</label><input maxlength="28" id="chicken-name" placeholder="Chicken"><span id="save-status">1 free drawing slot</span></div>
      </section>
      <aside class="toolbox"><h2>Art supplies</h2><div class="tool-grid">${tools.map((t,i)=>`<button data-tool="${t}" aria-pressed="false"><span aria-hidden="true">${icons[i]}</span>${t}</button>`).join('')}</div>
      <div class="side-rule"></div><h3>Color</h3><div class="swatches">${colors.map((v,i)=>`<button data-color="${v}" style="--swatch:${v}" aria-label="${['Ink','Pink','Orange','Yellow','Green','Blue','Purple','White'][i]}"></button>`).join('')}<label class="custom" title="Custom color">+<input id="custom-color" type="color" aria-label="Custom color"></label></div>
      <label class="size-label" for="width">Stroke width</label><input id="width" type="range" min="3" max="55" value="16">
      <label id="shape-choice" hidden>Shape <select id="shape" aria-label="Shape"><option>Ellipse</option><option>Rectangle</option><option>Line</option></select></label>
      <label id="stamp-choice" hidden>Stamp <select id="stamp" aria-label="Stamp"><option>Star</option><option>Heart</option><option>Feather</option></select></label>
      <p id="premium-status" role="status"></p><div class="side-rule"></div><button id="clear" class="subtle">Clear canvas</button></aside></div>
      <p id="blank-hint" class="studio-hint">✦ Draw something first, then race!</p>${status}
      <dialog id="clear-dialog"><h2>Clear your drawing?</h2><p>You can undo this from the studio.</p><form method="dialog" class="actions"><button autofocus value="cancel">Keep drawing</button><button class="primary" value="clear">Clear canvas</button></form></dialog>`
  }
  const pending=Object.values(profile.chests).filter(chest=>!chest.claimed).length
  swap('studio',header(`${pending?`<button id="treasure">Treasure (${pending})</button>`:''}<button class="primary" id="race-button">Race <span aria-hidden="true">→</span></button>`))
  root.append(StudioPage)
  if(notice) report(notice)
  $('#canvas-host').append(studio.canvas)
  const equipment=activeChicken(profile).equipment
  studio.brush=equipment.Brushes
  studio.paint=equipment.Paints
  const premium=$('#premium-status')
  const supplies=catalog.filter(item=>item.id===studio.brush||item.id===studio.paint)
  premium.textContent=supplies.length?'Brush tool: '+supplies.map(item=>item.name).join(' + '):''
  const input=$<HTMLInputElement>('#chicken-name')
  input.value=name
  input.oninput=()=>{name=input.value;edit()}
  $('#save-status').textContent=stored===dirty&&activeChicken(profile).drawing?'Saved on this device':profile.slots===1?'1 free drawing slot':'Empty drawing slot'
  click('undo',()=>studio.undo())
  click('redo',()=>studio.redo())
  click('clear',()=>{
    const dialog=$<HTMLDialogElement>('#clear-dialog')
    dialog.returnValue=''
    dialog.showModal()
    dialog.onclose=()=>{if(dialog.returnValue==='clear') studio.clear()}
  })
  for(const button of root.querySelectorAll<HTMLButtonElement>('[data-tool]')) button.onclick=()=>{
    studio.tool=button.dataset.tool as typeof studio.tool
    syncTools()
  }
  for(const button of root.querySelectorAll<HTMLButtonElement>('[data-color]')) button.onclick=()=>{
    studio.color=button.dataset.color!
    syncTools()
  }
  $<HTMLInputElement>('#custom-color').oninput=e=>{studio.color=(e.target as HTMLInputElement).value;syncTools()}
  $<HTMLInputElement>('#width').oninput=e=>{studio.width=Number((e.target as HTMLInputElement).value)}
  $<HTMLSelectElement>('#shape').onchange=e=>{studio.shape=(e.target as HTMLSelectElement).value}
  $<HTMLSelectElement>('#stamp').onchange=e=>{studio.stamp=(e.target as HTMLSelectElement).value}
  click('race-button',()=>safe(async()=>{
    sprite=studio.sprite()
    if(!sprite) return
    await save()
    setup()
  }))
  if(pending) click('treasure',()=>safe(async()=>{
    await save()
    results(profile.results[Object.values(profile.chests).find(c=>!c.claimed)!.id])
  }))
  syncTools()
}
function priceText(value:Money) {
  return [value.coins&&`${value.coins} coins`,value.gems&&`${value.gems} gems`].filter(Boolean).join(' + ')||'Free'
}
function openShop(back:()=>void,initial?:Category) {
  shopBack=back
  if(initial) category=initial
  previewId=''
  shopScreen()
}
async function loadChicken() {
  studio.reset()
  name='Chicken'
  const drawing=activeChicken(profile).drawing
  if(!drawing) return
  name=drawing.name
  if(drawing.format==='rgba'&&drawing.image instanceof ArrayBuffer) studio.loadRaster(drawing.image)
  else await studio.load(drawing.image instanceof Blob?drawing.image:new Blob([drawing.image],{type:'image/png'}))
}
function collection() {
  const chickens=Object.values(profile.chickens)
  const empty=profile.slots-chickens.length
  const nextPrice=slotPrice(profile.slots)
  swap('collection',header()+`<section class="card wide-card"><h1>Chicken <em>collection</em></h1>
  <p>${chickens.length} of ${profile.slots} unlocked slots in use</p><div class="collection-grid">
  ${chickens.map((chicken,index)=>`<article class="shop-item" data-chicken="${chicken.id}"><canvas width="132" height="94"></canvas><h2></h2>
    <p>${chicken.id===profile.activeChicken?'Selected':chicken.drawing?'Occupied slot':'Empty drawing'}</p>
    <div class="actions"><button data-edit="${index}">Edit</button>${chicken.drawing&&empty? `<button data-duplicate="${index}">Duplicate</button>`:''}<button data-delete="${index}">Delete</button></div></article>`).join('')}
  ${Array.from({length:empty},(_,i)=>`<article class="shop-item"><h2>Empty slot</h2><button class="primary" data-new="${i}">New chicken</button></article>`).join('')}
  ${profile.slots<slotCap?`<article class="shop-item"><h2>Locked slot</h2><p>${priceText(nextPrice)}</p>
    <button id="unlock-slot" ${canAfford(profile.wallet,nextPrice)?'':'disabled'}>Unlock slot</button>${canAfford(profile.wallet,nextPrice)?'':'<p>Earn more in races.</p>'}</article>`:''}
  </div><button id="collection-dressing">Dressing Room</button>${status}</section>`)
  click('collection-dressing',dressingRoom)
  root.querySelectorAll<HTMLElement>('[data-chicken]').forEach((card,index)=>{
    const chicken=chickens[index]
    card.querySelector('h2')!.textContent=chicken.drawing?.name??'Chicken'
    const drawer=card.querySelector('canvas')!
    const drawing=chicken.drawing
    if(drawing?.format==='rgba'&&drawing.image instanceof ArrayBuffer) {
      const buffer=document.createElement('canvas')
      buffer.width=buffer.height=tuning.drawingSize
      buffer.getContext('2d')!.putImageData(new ImageData(new Uint8ClampedArray(drawing.image),buffer.width,buffer.height),0,0)
      previewArtwork(drawer,buffer,{})
    } else if(drawing) {
      const blob=drawing.image instanceof Blob?drawing.image:new Blob([drawing.image],{type:'image/png'})
      void createImageBitmap(blob).then(image=>{
        drawer.getContext('2d')!.drawImage(image,18,0,94,94)
        image.close()
      }).catch(()=>undefined)
    }
    card.querySelector<HTMLButtonElement>('[data-edit]')!.onclick=()=>safe(async()=>{
      await transaction(p=>{if(p.chickens[chicken.id]) p.activeChicken=chicken.id})
      await loadChicken()
      studioScreen()
    })
    const duplicate=card.querySelector<HTMLButtonElement>('[data-duplicate]')
    if(duplicate) duplicate.onclick=()=>newChicken(chicken.id)
    card.querySelector<HTMLButtonElement>('[data-delete]')!.onclick=()=>{
      if(!confirm(`Delete ${chicken.drawing?.name??'this drawing'}? The slot stays unlocked.`)) return
      safe(async()=>{
        const wasActive=chicken.id===profile.activeChicken
        await transaction(p=>deleteChicken(p,chicken.id))
        if(wasActive) await loadChicken()
        collection()
      })
    }
  })
  root.querySelectorAll<HTMLButtonElement>('[data-new]').forEach(button=>button.onclick=()=>newChicken())
  const unlock=root.querySelector<HTMLButtonElement>('#unlock-slot')
  const expected=profile.slots
  if(unlock) unlock.onclick=()=>safe(async()=>{
    await transaction(p=>buySlot(p,expected))
    collection()
  })
}
function newChicken(copy?:string) {
  safe(async()=>{
    const added=await transaction(p=>addChicken(p,makeId(),copy))
    if(!added) {collection();report('There is no empty slot.');return}
    await loadChicken()
    studioScreen()
  })
}
function worldCards() {
  const selected=selectedWorld(profile)
  return `<div class="world-grid" aria-label="Racing worlds">${worldIds.map(id=>{
    const world=worlds[id], owns=id===defaultWorld||profile.inventory[id]>0
    const current=id===selected, affordable=canAfford(profile.wallet,world.price)
    return `<article class="shop-item world-card" data-world="${id}" ${current?'aria-current="true"':''}>
      <canvas width="200" height="74" aria-hidden="true"></canvas><h2 tabindex="-1">${world.name}</h2>
      <p>${current?'Selected':owns?'Owned':priceText(world.price)}</p>
      <button data-world-action="${id}" ${current||(!owns&&!affordable)?'disabled':''}
        ${owns?'':'class="primary" aria-label="Buy '+world.name+'"'}>${current?'Selected':owns?'Select track':'Buy and select'}</button>
      ${!owns&&!affordable?'<small>Not enough coins or gems.</small>':''}
    </article>`
  }).join('')}</div>`
}
function wireWorldCards(redraw:()=>void) {
  for(const card of root.querySelectorAll<HTMLElement>('[data-world]')) {
    const id=card.dataset.world
    if(!isWorld(id)) continue
    const canvas=card.querySelector('canvas')!,ctx=canvas.getContext('2d')!
    paintScenery(ctx,id,canvas.width,canvas.height)
    paintPlatform(ctx,id,-18,83,-55,0)
    paintPlatform(ctx,id,111,214,-50,1)
    card.querySelector('button')!.onclick=()=>safe(async()=>{
      const result=await transaction(p=>{
        if(id!==defaultWorld&&!p.inventory[id]) {
          const bought=purchase(p,id,'track/'+id)
          if(bought!=='ok') return bought
        }
        selectWorld(p,id)
        return 'ok'
      })
      report(result==='ok'?`${worlds[id].name} selected.`:'Not enough coins or gems.')
      const scroll=window.scrollY
      redraw()
      window.scrollTo(0,scroll)
      root.querySelector<HTMLButtonElement>(`[data-world-action="${id}"]`)?.closest('article')?.querySelector('h2')?.focus()
    })
  }
}
function dressingRoom() {
  const id=activeChicken(profile).id
  swap('dressing',header()+`<section class="card wide-card"><h1>Dressing Room</h1>
    <div class="shop-layout"><aside class="shop-preview dressing-stage"><canvas width="300" height="200" aria-label="Outfit preview"></canvas>
    <p id="dressing-name"></p><button id="dressing-shop">Costume Shop</button></aside>
    <div>${dressingControls(profile,activeChicken(profile).outfit)}</div></div>${status}</section>`)
  $('#dressing-name').textContent=name.trim()||'Chicken'
  const art=studio.sprite()
  const preview=$<HTMLCanvasElement>('.shop-preview canvas')
  const draw=()=>previewArtwork(preview,art,activeChicken(profile).equipment,activeChicken(profile).outfit)
  draw()
  for(const canvas of root.querySelectorAll<HTMLCanvasElement>('[data-outfit-canvas]')) {
    const outfitId=canvas.dataset.outfitCanvas
    if(isCostume(outfitId)) drawCostumeThumb(canvas,previewOutfit(outfitId))
  }
  for(const canvas of root.querySelectorAll<HTMLCanvasElement>('[data-piece-canvas]')) {
    const [slot,pieceId]=(canvas.dataset.pieceCanvas??'').split(':')
    if(costumeSlots.includes(slot as CostumeSlot)&&isWearable(pieceId)) {
      drawPieceThumb(canvas,slot as CostumeSlot,pieceId)
    }
  }
  click('dressing-shop',()=>openShop(dressingRoom,'Costumes'))
  const bindAbilityButton=(btn:HTMLButtonElement)=>{
    btn.onclick=()=>{
      const value=btn.dataset.abilityId??''
      runDressing(p=>chooseCostumeAbility(p,id,isCostume(value)?value:undefined),saved=>{
        report(saved?(value?'Race ability saved.':'Race ability cleared.'):'Equip a piece of that costume first.')
      })
    }
  }
  // Keep Dressing Room DOM mounted across ordinary equipment changes so scroll position,
  // focused controls and expanded <details> adjustment panels are preserved.
  const syncDressingState=()=>{
    const outfit=activeChicken(profile).outfit
    const clearBtn=$<HTMLButtonElement>('#clear-outfit')
    clearBtn.disabled=Object.keys(outfit?.pieces??{}).length===0
    for(const tile of root.querySelectorAll<HTMLButtonElement>('[data-outfit-id]')) {
      const outfitId=tile.dataset.outfitId
      const equipped=isCostume(outfitId)&&isOutfitEquipped(outfit,outfitId)
      tile.setAttribute('aria-pressed',String(equipped))
      const tag=tile.querySelector<HTMLElement>('.equipped-tag')
      if(tag) tag.textContent=equipped?'✓ Equipped':'Full set'
    }
    const activeEl=document.activeElement as HTMLElement|null
    const focusedAbility=activeEl?.closest('#ability-choices')?(activeEl.dataset?.abilityId??''):undefined
    const abilityBox=$('#ability-choices')
    abilityBox.innerHTML=abilityButtonsMarkup(profile,outfit)
    for(const btn of abilityBox.querySelectorAll<HTMLButtonElement>('[data-ability-id]')) bindAbilityButton(btn)
    if(focusedAbility!==undefined) {
      abilityBox.querySelector<HTMLButtonElement>(`[data-ability-id="${focusedAbility}"]`)?.focus({preventScroll:true})
    }
    const defaults=neutralTransform()
    for(const slot of costumeSlots) {
      const piece=outfit?.pieces[slot]
      const slotStatus=root.querySelector<HTMLElement>(`[data-slot-status="${slot}"]`)
      if(slotStatus) slotStatus.textContent=piece?wearableName(piece.id):'Empty'
      for(const btn of root.querySelectorAll<HTMLButtonElement>(`[data-piece-slot="${slot}"]`)) {
        btn.setAttribute('aria-pressed',String((piece?.id??'')===(btn.dataset.pieceId??'')))
      }
      const panel=root.querySelector<HTMLDetailsElement>(`[data-adjust-slot="${slot}"]`)
      if(panel) {
        panel.hidden=!piece
        if(!piece) panel.open=false
      }
      for(const key of ['x','y','scale','rotation'] as const) {
        const slider=root.querySelector<HTMLInputElement>(`[data-transform="${key}"][data-slot="${slot}"]`)
        if(slider) slider.value=String(piece?piece.transform[key]:defaults[key])
      }
    }
    draw()
  }
  let dressingQueue=Promise.resolve()
  const runDressing=(action:(p:Profile)=>boolean,after?:(changed:boolean)=>void)=>{
    dressingQueue=dressingQueue.then(()=>safe(async()=>{
      if(screen!=='dressing') return
      const scroll=window.scrollY
      const changed=await transaction(action)
      if(screen!=='dressing') return
      syncDressingState()
      after?.(changed)
      if(Math.abs(window.scrollY-scroll)>1) window.scrollTo(0,scroll)
    }))
  }
  click('clear-outfit',()=>runDressing(p=>{
    const c=p.chickens[id]
    if(!c?.outfit) return false
    c.outfit=undefined
    return true
  }))
  for(const tile of root.querySelectorAll<HTMLButtonElement>('[data-outfit-id]')) tile.onclick=()=>{
    const outfitId=tile.dataset.outfitId
    if(isCostume(outfitId)) runDressing(p=>equipOutfit(p,id,outfitId))
  }
  for(const btn of root.querySelectorAll<HTMLButtonElement>('[data-ability-id]')) bindAbilityButton(btn)
  for(const btn of root.querySelectorAll<HTMLButtonElement>('[data-piece-slot]')) btn.onclick=()=>{
    const slot=btn.dataset.pieceSlot as CostumeSlot
    const pieceId=btn.dataset.pieceId??''
    runDressing(p=>setCostumePiece(p,id,slot,isWearable(pieceId)?pieceId:undefined))
  }
  for(const input of root.querySelectorAll<HTMLInputElement>('[data-transform]')) {
    const slot=input.dataset.slot as CostumeSlot
    const key=input.dataset.transform as keyof Transform
    input.oninput=()=>{
      const piece=activeChicken(profile).outfit?.pieces[slot]
      if(!piece) return
      piece.transform[key]=Number(input.value)
      draw()
    }
    input.onchange=()=>{
      const piece=activeChicken(profile).outfit?.pieces[slot]
      if(!piece) return
      const expected=piece.id
      const transform={...piece.transform}
      runDressing(p=>transformPiece(p,id,slot,expected,transform),changed=>{
        if(!changed) report('The adjustment could not be saved.')
      })
    }
  }
  for(const btn of root.querySelectorAll<HTMLButtonElement>('[data-reset-slot]')) btn.onclick=()=>{
    const slot=btn.dataset.resetSlot as CostumeSlot
    const piece=activeChicken(profile).outfit?.pieces[slot]
    if(!piece) return
    const expected=piece.id
    const reset=neutralTransform()
    runDressing(p=>transformPiece(p,id,slot,expected,reset))
  }
}

function costumeShop() {
  const chicken=activeChicken(profile)
  const design=costumeById(costumePreview)
  const art=studio.sprite()
  swap('shop',header()+`<section class="card wide-card"><h1>Costume Shop</h1>
    <div class="category-tabs" aria-label="Shop categories">${categories.map(key=>`<button data-category="${key}" aria-pressed="${key===category}">${key}</button>`).join('')}</div>
    <div class="shop-layout"><aside class="shop-preview"><canvas width="245" height="150" aria-label="Costume preview"></canvas>
    <h2 id="costume-preview-name">${design.name}</h2><p id="costume-preview-meta">${design.style} · ${design.ability.label}</p><p id="costume-preview-desc">${abilityDescription(costumePreview)}</p><button id="costume-dressing">Dressing Room</button></aside>
    <div class="catalog-grid">${costumeStoreCards(profile,costumePreview)}</div></div><button id="shop-back">Back</button>${status}</section>`)
  const previewCanvas=$<HTMLCanvasElement>('.shop-preview canvas')
  previewArtwork(previewCanvas,art,chicken.equipment,previewOutfit(costumePreview))
  for(const canvas of root.querySelectorAll<HTMLCanvasElement>('[data-costume-canvas]')) {
    const id=canvas.dataset.costumeCanvas
    if(isCostume(id)) drawCostumeThumb(canvas,previewOutfit(id))
  }
  const syncShopPreview=(id:CostumeId)=>{
    costumePreview=id
    const d=costumeById(id)
    previewArtwork(previewCanvas,art,activeChicken(profile).equipment,previewOutfit(id))
    $('#costume-preview-name').textContent=d.name
    $('#costume-preview-meta').textContent=`${d.style} · ${d.ability.label}`
    $('#costume-preview-desc').textContent=abilityDescription(id)
    for(const card of root.querySelectorAll<HTMLElement>('[data-costume-card]')) {
      const selected=card.dataset.costumeCard===id
      if(selected) card.setAttribute('aria-current','true')
      else card.removeAttribute('aria-current')
      const pill=card.querySelector<HTMLElement>('.selected-pill')
      if(pill) pill.hidden=!selected
      const btn=card.querySelector<HTMLButtonElement>('[data-costume-preview]')
      if(btn) btn.setAttribute('aria-pressed',String(selected))
    }
  }
  click('shop-back',shopBack)
  click('costume-dressing',dressingRoom)
  for(const button of root.querySelectorAll<HTMLButtonElement>('[data-dressing]')) button.onclick=dressingRoom
  for(const button of root.querySelectorAll<HTMLButtonElement>('[data-category]')) button.onclick=()=>{
    category=button.dataset.category as Category
    previewId=''
    shopScreen()
  }
  for(const button of root.querySelectorAll<HTMLButtonElement>('[data-costume-thumb]')) button.onclick=()=>{
    const id=button.dataset.costumeThumb
    if(isCostume(id)) syncShopPreview(id)
  }
  for(const button of root.querySelectorAll<HTMLButtonElement>('[data-costume-preview]')) button.onclick=()=>{
    const id=button.dataset.costumePreview
    if(isCostume(id)) syncShopPreview(id)
  }
  for(const button of root.querySelectorAll<HTMLButtonElement>('[data-costume-buy]')) button.onclick=()=>safe(async()=>{
    const id=button.dataset.costumeBuy
    if(!isCostume(id)) return
    const result=await transaction(p=>purchase(p,costumeItemId(id),'costume/'+id))
    const scroll=window.scrollY
    costumePreview=id
    report(result==='ok'?'Costume owned. Try it in the Dressing Room.':result==='funds'?'You need more coins or gems.':'This costume could not be purchased.')
    costumeShop()
    window.scrollTo(0,scroll)
    const target=result==='ok'
      ?root.querySelector<HTMLButtonElement>(`[data-costume-card="${id}"] [data-dressing]`)
      :root.querySelector<HTMLButtonElement>(`[data-costume-preview="${id}"]`)
    target?.focus({preventScroll:true})
  })
}

function petsPage(tab:PetTab='Pets') {
  swap('pets',header()+petPage(profile,tab)+status)
  connectPets({root,profile,tab,redraw:petsPage,update:transaction,safe,id:makeId})
}
function shopScreen() {
  if(category==='Pets') {petsPage('Egg Shop');return}
  if(category==='Costumes') {costumeShop();return}
  const chicken=activeChicken(profile)
  const items=catalog.filter(item=>item.category===category)
  const selected=items.find(item=>item.id===previewId)??items[0]
  swap('shop',header()+`<section class="card wide-card"><h1>Chicken <em>shop</em></h1><p>Spend the coins and gems you earn racing.</p>
    <div class="category-tabs" aria-label="Shop categories">${categories.map(key=>`<button data-category="${key}" aria-pressed="${key===category}">${key}</button>`).join('')}</div>
    ${category==='Tracks'?worldCards():`<div class="shop-layout"><aside class="shop-preview"><canvas width="245" height="130" aria-label="Chicken preview"></canvas>
      <h2>${selected.name}</h2><p>${selected.description}</p>${category==='Sounds'?'<button id="listen">Hear sound</button>':''}</aside>
      <div class="catalog-grid">${items.map(item=>{
        const count=profile.inventory[item.id]??0
        const locked=item.power&&profile.wins<powers[item.power].wins
        const equipped=item.category!=='Power-ups'&&item.category!=='Costumes'&&chicken.equipment[item.category]===item.id
        const installed=!!(count&&!item.power)
        return `<article class="shop-item"><h2>${item.name}</h2><p>${item.description}</p>
          <p>${installed?equipped?'Equipped':'Owned':priceText(item.price)}${item.power?` · ${count} owned`:''}</p>
          <div class="actions"><button data-preview="${item.id}" aria-label="Preview ${item.name}">Preview</button>
          ${installed?`<button data-equip="${item.id}">${equipped?'Unequip':'Equip'}</button>`:
            `<button class="primary" data-buy="${item.id}" aria-label="Buy ${item.name}" ${locked||!canAfford(profile.wallet,item.price)?'disabled':''}>Buy</button>`}</div>
          ${locked?`<p>Unlocks at ${powers[item.power!].wins} wins.</p>`:!installed&&!canAfford(profile.wallet,item.price)?'<p>Earn more in races.</p>':''}</article>`
      }).join('')}</div></div>`}<button id="shop-back">Back</button>${status}</section>`)
  click('shop-back',shopBack)
  root.querySelectorAll<HTMLButtonElement>('[data-category]').forEach(button=>button.onclick=()=>{
    category=button.dataset.category as Category
    previewId=''
    shopScreen()
  })
  if(category==='Tracks') {
    wireWorldCards(shopScreen)
    return
  }
  const cosmetic:Equipment={...chicken.equipment}
  if(selected.category!=='Power-ups'&&selected.category!=='Tracks'&&selected.category!=='Costumes') cosmetic[selected.category]=selected.id
  const canvas=$<HTMLCanvasElement>('.shop-preview canvas')
  previewArtwork(canvas,studio.sprite(),cosmetic)
  if(category==='Paints'||category==='Brushes') {
    const ctx=canvas.getContext('2d')!
    const band=ctx.createLinearGradient(0,0,canvas.width,0)
    const colors=selected.id==='rainbow'?['#ec6687','#f3a445','#eecd56','#67b997','#7e77d4']:
      selected.id==='metallic'?['#545f88','#dce3f1','#626b8a']:['#b377bf','#f6d991','#af70dc']
    colors.forEach((color,index)=>band.addColorStop(index/(colors.length-1),color))
    ctx.fillStyle=band
    ctx.fillRect(16,canvas.height-21,canvas.width-32,9)
  }
  if(category==='Sounds') click('listen',()=>{prepareSound();window.setTimeout(()=>playSound(selected.id),75)})
  root.querySelectorAll<HTMLButtonElement>('[data-preview]').forEach(button=>button.onclick=()=>{
    previewId=button.dataset.preview!
    shopScreen()
  })
  root.querySelectorAll<HTMLButtonElement>('[data-buy]').forEach(button=>{
    const id=button.dataset.buy!, token='buy/'+makeId()
    button.onclick=()=>safe(async()=>{
      const now=performance.now()
      if(now-(recentPurchases.get(id)??-Infinity)<450) return
      recentPurchases.set(id,now)
      const result=await transaction(p=>purchase(p,id,token))
      previewId=id
      report(result==='ok'?isWorld(id)?'Track unlocked.':'Added to your inventory.':result==='funds'?'You need more coins or gems.':'This item is unavailable.')
      shopScreen()
    })
  })
  root.querySelectorAll<HTMLButtonElement>('[data-equip]').forEach(button=>button.onclick=()=>safe(async()=>{
    const id=button.dataset.equip!
    await transaction(p=>equip(p,chicken.id,id))
    previewId=id
    report('Outfit saved.')
    shopScreen()
  }))
}
function setup() {
  const track=selectedWorld(profile)
  const ability=equippedAbility(profile)
  const owned=(Object.keys(powers) as Power[]).filter(power=>profile.inventory['power-'+power]>0)
  loadout=loadout.map(power=>power&&owned.includes(power)?power:null)
  if(loadout[0]&&loadout[0]===loadout[1]&&profile.inventory['power-'+loadout[0]]<2) loadout[1]=null
  swap('setup',header()+`<section class="card setup-card wide-card"><div class="eyebrow">THE STARTING LINE</div><h1>${worlds[track].name}</h1><div class="setup-art"><canvas id="track-preview" width="320" height="96" aria-hidden="true"></canvas><div id="racer-preview"></div></div>
  <p><strong id="racer-name"></strong> and 19 rivals</p><fieldset><legend>Difficulty</legend><div class="segmented">${(['Easy','Medium','Hard'] as const).map(d=>`<button data-difficulty="${d}" aria-pressed="${d===difficulty}">${d}</button>`).join('')}</div></fieldset>
  ${ability?`<p>Costume ability · ${costumeById(ability).ability.label}</p>`:''}
  <p>Progression tier ${progressionTier(profile.wins)} · ${profile.wins} wins</p>
  <fieldset class="loadouts"><legend>Race power-ups</legend>${[0,1].map(index=>`<label>Slot ${index+1}
    <select data-loadout="${index}"><option value="">Empty</option>${owned.map(power=>
      `<option value="${power}" ${power===loadout[index]?'selected':''}>${powers[power].name} (${profile.inventory['power-'+power]})</option>`).join('')}</select></label>`).join('')}</fieldset>
  <div class="actions"><button id="back">Studio</button><button class="primary" id="start">Start race →</button></div><h2>Choose a world</h2>${worldCards()}${status}</section>`)
  const landscape=$<HTMLCanvasElement>('#track-preview')
  paintScenery(landscape.getContext('2d')!,track,landscape.width,landscape.height)
  wireWorldCards(setup)
  $('#racer-name').textContent=name.trim()||'Chicken'
  if(sprite) $('#racer-preview').append(sprite)
  root.querySelectorAll<HTMLButtonElement>('[data-difficulty]').forEach(button=>button.onclick=()=>{
    difficulty=button.dataset.difficulty as Difficulty
    root.querySelectorAll<HTMLButtonElement>('[data-difficulty]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  })
  root.querySelectorAll<HTMLSelectElement>('[data-loadout]').forEach(select=>select.onchange=()=>{
    const index=Number(select.dataset.loadout), value=select.value as Power|''
    if(value&&loadout[1-index]===value&&profile.inventory['power-'+value]<2) {
      select.value=loadout[index]??''
      report('Only one charge is owned. Choose a different power for this slot.')
      return
    }
    loadout[index]=value||null
  })
  click('back',studioScreen)
  click('start',()=>safe(async()=>{
    prepareSound()
    rivalArt=await loadRivalArt()
    if(screen==='setup') start(false)
  }))
}
let triggerCostumePower=()=>{}
function start(restart:boolean) {
  if(!sprite) return
  if(!restart) seed=crypto.getRandomValues(new Uint32Array(1))[0]
  const selected=loadout.map(power=>power&&(profile.inventory['power-'+power]??0)>0?power:null)
  if(selected[0]&&selected[1]===selected[0]&&(profile.inventory['power-'+selected[0]]??0)<2) selected[1]=null
  const world=restart?race.track.world:selectedWorld(profile)
  race=makeRace(seed,difficulty,profile.wins,selected,world,equippedAbility(profile))
  raceId=crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16).padStart(8,'0')).join('')
  notice=''
  swap('race',`<section class="race-shell"><header class="race-header"><div class="header-brand">${homeLink}<div class="brand">${emblem}</div></div><div class="header-actions">${muteButton()}<span class="track-label">${worlds[world].name}</span></div></header>
  <section class="arena" aria-label="Race"><div class="hud"><strong id="position">1 / 20</strong><progress id="progress" value="0" max="1" aria-label="Race progress"></progress><span id="loot">${money(race.loot)}</span><button id="pause" aria-label="Pause"><span class="pause-icon" aria-hidden="true"></span></button></div>
  <div class="race-powers" aria-label="Power-up slots"><button id="boost-0" disabled>1 · Empty</button><button id="boost-1" disabled>2 · Empty</button>
  ${race.costume?.seconds?`<button id="costume-power" class="costume-power" disabled>${race.costume.label}</button>`:''}
  <output id="power-effects"></output></div><p id="power-feedback" role="status"></p><canvas id="track" aria-label="Race course" tabindex="0"></canvas><div id="count" aria-live="polite"></div><div id="race-hint">Tap or press Space to jump</div><div id="overlay" hidden></div></section>${status}</section>`)
  const canvas=$<HTMLCanvasElement>('#track')
  const equipment=activeChicken(profile).equipment
  const view=new RaceView(canvas,rivalArt,equipment,activeChicken(profile).outfit,Object.values(profile.pets.individuals).filter(pet=>pet.equipped))
  const active=race, id=raceId
  let lastSound=-Infinity,lastAbilityFeedback=-Infinity
  triggerCostumePower=()=>{
    if(activating) return
    prepareSound()
    if(activateCostume(active)) playAbilitySound(active.costumeId)
  }
  canvas.onpointerdown=event=>{if(event.isPrimary&&event.button===0){event.preventDefault();prepareSound();jump(race)}}
  click('pause',togglePause)
  click('boost-0',()=>boost(0))
  click('boost-1',()=>boost(1))
  if(race.costume?.seconds) click('costume-power',triggerCostumePower)
  let last=performance.now(),accumulator=0,display='',lastRank=0,lastLoot='',hint=true,finishing=false
  resetRaceClock=()=>{last=performance.now();accumulator=0}
  function frame(now:number) {
    if(screen!=='race'||race!==active) return
    if(active.paused||activating) accumulator=0
    else {
      accumulator+=Math.min((now-last)/1000,dt*tuning.catchUp)
      let steps=0
      while(accumulator>=dt&&steps++<tuning.catchUp) {step(active);accumulator-=dt}
    }
    last=now
    view.render(active,sprite!,active.paused?1:accumulator/dt)
    const nextRank=rank(active)
    if(nextRank!==lastRank) {$('#position').textContent=`${nextRank} / 20`;lastRank=nextRank}
    $<HTMLProgressElement>('#progress').value=active.racers[0].x/active.track.finish
    const nextLoot=`${active.loot.coins}/${active.loot.gems}`
    if(nextLoot!==lastLoot) {$('#loot').innerHTML=money(active.loot);lastLoot=nextLoot}
    const text=active.phase==='countdown'?String(Math.ceil(tuning.countdown-active.tick/tuning.hz)):''
    if(text!==display) {$('#count').textContent=text;display=text}
    if(equipment.Sounds&&active.racers[0].lastTap>lastSound+.11) {
      lastSound=active.racers[0].lastTap
      playSound(equipment.Sounds)
    }
    if(active.costumeId&&!active.costume?.seconds&&active.costumeTriggeredAt>lastAbilityFeedback+.35) {
      lastAbilityFeedback=active.costumeTriggeredAt
      playAbilitySound(active.costumeId)
    }
    if(hint&&active.racers[0].lastTap>-Infinity) {$('#race-hint').hidden=true;hint=false}
    updatePowerHud(active)
    updateOverlay()
    if(active.phase==='finished') {
      const commit=()=>safe(async()=>{
        if(finishing) return
        finishing=true
        try {
          const result=await transaction(p=>finish(p,id,rank(active),active.loot,active.seed,active.track.world,active.costume?.effect==='treasure'?active.costume.amount:0,active.eggCollected?active.eggTier:undefined))
          if(result.pirateBonus) playAbilitySound('pirate')
          results(result)
        } finally {finishing=false}
      })
      $('#overlay').hidden=false
      $('#overlay').innerHTML='<div class="modal-card"><h2>Finish line!</h2><button id="save-finish" class="primary">See rewards</button></div>'
      click('save-finish',commit)
      commit()
      return
    }
    raf=requestAnimationFrame(frame)
  }
  raf=requestAnimationFrame(frame)
}
function updatePowerHud(active:Race) {
  for(let index=0;index<2;index++) {
    const button=$<HTMLButtonElement>('#boost-'+index)
    const slot=active.slots[index]
    const label=`${index+1} · ${slot?powers[slot.power].name:'Empty'}`
    if(button.textContent!==label) button.textContent=label
    button.disabled=!slot||active.phase!=='running'||active.paused||activating
  }
  const costume=root.querySelector<HTMLButtonElement>('#costume-power')
  if(costume&&active.costume) {
    const remaining=Math.max(0,Math.ceil(active.costumeReady-active.time))
    const status=remaining?active.costumeActiveUntil>active.time?'Active':`${remaining}s`:'Ready'
    const label=`${active.costume.icon} ${active.costume.label} · ${status}`
    if(costume.textContent!==label) costume.textContent=label
    costume.disabled=remaining>0||active.phase!=='running'||active.paused||activating
  }
  const activeLabels=Object.entries(active.effects.timers).filter(([effect,expiry])=>expiry>active.time&&
    !(effect===active.costume?.effect&&expiry===active.costumeActiveUntil))
    .map(([id,expiry])=>`${powers[id as Power].name} ${Math.ceil(expiry-active.time)}s`)
  if(active.costume&&!active.costume.seconds) activeLabels.push(`${active.costume.icon} ${active.costume.label} · Auto`)
  if(active.effects.shield) activeLabels.unshift('Bubble Shield ready')
  if(active.effects.pendingPeel||active.effects.peels.length) activeLabels.push('Banana on track')
  const effect=activeLabels.join(' · '), feedback=active.time<active.feedbackUntil?active.feedback:''
  if($('#power-effects').textContent!==effect) $('#power-effects').textContent=effect
  if($('#power-feedback').textContent!==feedback) $('#power-feedback').textContent=feedback
}
function boost(index:number) {
  if(screen!=='race'||activating||race.phase!=='running'||race.paused) return
  const current=race, slot=current.slots[index]
  if(!slot) return
  if(slot.source==='box') {activatePower(current,index);return}
  safe(async()=>{
    activating=true
    try {
      const spent=await transaction(p=>usePower(p,slot.power,`${raceId}/power/${index}`))
      if(!spent) {
        current.slots[index]=null
        if(screen==='race') report('That charge is no longer in your inventory.')
        return
      }
      const paused=current.paused
      current.paused=false
      activatePower(current,index)
      current.paused=paused
    } finally {activating=false;resetRaceClock()}
  })
}
function togglePause() {
  if(screen!=='race'||race.phase==='finished') return
  race.paused=!race.paused
  resetRaceClock()
  updateOverlay()
}
function updateOverlay() {
  const container=$('#overlay')
  const mode=race.paused?'pause':race.phase==='fallen'?'rescue':''
  if(container.dataset.mode===mode) return
  container.dataset.mode=mode
  container.hidden=!mode
  if(mode==='pause') {
    container.innerHTML='<div class="modal-card" role="dialog" aria-label="Paused"><div class="eyebrow">TAKE A BREATHER</div><h2>Race paused</h2><button id="resume" class="primary">Resume race</button></div>'
    click('resume',togglePause)
    $('#resume').focus()
  }
  if(mode==='rescue') {
    const canPay=affordable(profile.wallet)
    container.innerHTML=`<div class="modal-card rescue-card" role="dialog" aria-label="Rescue"><h2>${worlds[race.track.world].fall}</h2><p>Your chicken needs a little lift.</p>
    <div class="funds"><span>In your wallet</span>${money(profile.wallet)}</div>
    <button id="rescue" class="primary" ${canPay?'':'disabled'}>Retrieve · ${tuning.rescue.coins} coins + ${tuning.rescue.gems} gem</button>
    ${canPay?'':'<p class="unaffordable">You need more coins or gems to retrieve. Restart is free.</p>'}
    <div class="actions"><button id="restart">Restart free</button><button id="abandon" class="subtle">Leave race</button></div></div>`
    click('rescue',()=>safe(async()=>{
      const current=race
      const id=`${raceId}/rescue/${current.falls}`
      const paid=await transaction(p=>chargeRescue(p,id))
      if(paid&&current===race&&screen==='race') {rescue(current);updateOverlay()}
      else {container.dataset.mode='';updateOverlay()}
    }))
    click('restart',()=>{if(!busy) start(true)})
    click('abandon',()=>{if(!busy) setup()})
    $(canPay?'#rescue':'#restart').focus()
  }
}
function rewardRow(label:string,value:Money) {return `<div class="reward-row"><span>${label}</span>${money(value)}</div>`}
function results(result:Result,opened=false) {
  const chest=profile.chests[result.chest]
  swap('results',header()+`<section class="card results-card"><div class="eyebrow">${worlds[result.world??defaultWorld].name} • FINISH LINE</div><h1>Nice <em>racing!</em></h1>
  <p class="placement">You finished <strong>${result.rank} of 20</strong></p>
  <div class="reward-list">${rewardRow('Collected on track',result.loot)}${rewardRow(result.pirateBonus?`Placement bonus (incl. +${result.pirateBonus} Pirate share)`:'Placement bonus',result.bonus)}${rewardRow('Race total',{coins:result.loot.coins+result.bonus.coins,gems:result.loot.gems+result.bonus.gems})}</div>
  ${result.pet!==undefined?`<p>New victory pet · ${species[result.pet][0]}</p>`:''}
  ${result.egg?`<p>🥚 ${eggs[profile.pets.eggs[result.egg].tier].name} egg · <button id="hatch-result">Hatching Room</button></p>`:''}
  ${result.victory?`<p>First-place gift · ${powers[result.victory].name}</p>`:''}
  <section class="treasure-card" aria-label="Treasure chest"><div class="chest-art ${chest.claimed?'open':''}" aria-hidden="true"><i></i><b></b></div><div><h2>${tuning.chestNames[chest.tier]} chest</h2>${chest.claimed?`<p>${opened?'You found treasure!':'Treasure collected'}</p>${money(chest.reward)}${chest.costume?`<p>Costume discovered · ${costumeById(chest.costume).name}</p>`:''}${chest.powers?.length?`<p>${chest.powers.map(id=>powers[id].name).join(" · ")}</p>`:''}`:'<p>Your treasure is ready.</p><button id="open-chest" class="primary">Open chest</button>'}</div></section>
  <div class="actions"><button id="to-studio">Studio</button><button id="again" class="primary">Race again →</button></div>
  <details><summary>Chest odds</summary><table><thead><tr><th scope="col">Place</th>${tuning.chestNames.map(n=>`<th scope="col">${n}</th>`).join('')}</tr></thead><tbody>${tuning.chestWeights.map((row,i)=>`<tr><th scope="row">${['1','2–3','4–10','11–20'][i]}</th>${row.map(n=>`<td>${n}%</td>`).join('')}</tr>`).join('')}</tbody></table></details>${status}</section>`)
  if(result.egg) click('hatch-result',()=>petsPage('Hatching Room'))
  if(!chest.claimed) click('open-chest',()=>safe(async()=>{
    await transaction(p=>claim(p,result.chest))
    results(result,true)
  }))
  click('to-studio',studioScreen)
  click('again',()=>{sprite=studio.sprite();if(sprite) setup();else studioScreen()})
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&screen==='race'&&race.phase!=='finished') {
    race.paused=true
    resetRaceClock()
    updateOverlay()
  }
})
document.addEventListener('keydown',event=>{
  const target=event.target instanceof Element?event.target:null
  if(screen==='race'&&event.key==='Escape') {event.preventDefault();togglePause();return}
  if(event.repeat) return
  if(screen==='race'&&event.key.toLowerCase()==='c') {triggerCostumePower();return}
  if(screen==='race'&&(event.key==='1'||event.key==='2')) {boost(Number(event.key)-1);return}
  if(target?.closest('a,input,button,select,textarea,dialog')) return
  if(screen==='race'&&[' ','ArrowUp'].includes(event.key)) {event.preventDefault();jump(race)}
  if(screen==='studio'&&(event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='z') {
    event.preventDefault()
    if(event.shiftKey) studio.redo()
    else studio.undo()
  }
})
void (async()=>{
  try {
    store=await ProfileStore.open()
    await transaction(()=>undefined)
    await loadChicken()
    studioScreen()
  } catch(error) {
    root.innerHTML='<section class="card"><h1>Doodle Chicken</h1><p role="alert"></p><button id="retry">Try again</button></section>'
    $('p').textContent=error instanceof Error?error.message:'Your drawing storage is unavailable.'
    click('retry',()=>location.reload())
  }
})()
