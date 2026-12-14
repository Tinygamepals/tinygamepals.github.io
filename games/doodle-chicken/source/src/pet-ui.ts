import {buyPetItem,canAfford,type Profile} from './profile'
import {boundedSpot,care,decorations,eggs,personalities,petAccessories,petAnimations,petColors,petFilters,petAccessoryIcons,petPosition,placeDecoration,rarePets,species,tapEgg,tapsToHatch,victoryPets,type Area,type Pet,type Spot} from './pets'
import type {Money} from './config'

export type PetTab='Pets'|'Egg Shop'|'Hatching Room'|'Pet Paradise'
const tabs:PetTab[]=['Pets','Egg Shop','Hatching Room','Pet Paradise']
let area:Area='indoor', selected='', page=0, message='', activeCare='', careUntil=0
const careIcons=['🍎','🫧','💗','🎾','💤','🎉']
const decorIcons=['💤','✨','💦','🍃','💟','🌈']
let placing:number|undefined, moving='', lastMove:{id:string;spot:Spot}|undefined
const pageSize=12
const escape=(value:string)=>value.replace(/[&<>"']/g,letter=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[letter]!))
const price=(value:Money)=>value.coins?`${value.coins} coins`:value.gems?`${value.gems} gems`:'Free'
const avatar=(pet:Pet)=>`<span class="pet-avatar" style="--pet-color:${petFilters[pet.color]}"><span>${species[pet.species][1]}</span><small>${petAccessoryIcons[pet.accessory]}</small></span>`
const options=(values:readonly string[],index:number)=>values.map((value,i)=>`<option value="${i}" ${i===index?'selected':''}>${value}</option>`).join('')
const actions=(title:string,id:string,enabled=true)=>`<button data-pet-action="${id}" ${enabled?'':'disabled'}>${title}</button>`

export function petPage(profile:Profile,tab:PetTab) {
  const {individuals,eggs:ownedEggs,layout}=profile.pets
  const pets=Object.values(individuals)
  if(!Object.hasOwn(individuals,selected)) selected=pets[0]?.id??''
  const pet=individuals[selected], inParadise=tab==='Pet Paradise'
  const shopButton=(label:string,id:string,cost:Money)=>actions(canAfford(profile.wallet,cost)?label:'Need '+price(cost),id,canAfford(profile.wallet,cost))
  const roster=()=>{
    if(!pet) return '<p>Your pets will appear here. Find an egg in a race or visit the Egg Shop.</p>'
    page=Math.max(0,Math.min(Math.ceil(pets.length/pageSize)-1,page))
    return `<div class="pet-roster" aria-label="Choose a pet">${pets.slice(page*pageSize,(page+1)*pageSize).map(item=>`<button aria-pressed="${selected===item.id}" data-pet-action="select:${item.id}">${avatar(item)} ${escape(item.name)}</button>`).join('')}</div>
      <div class="actions">${actions('Previous pets','previous',page>0)}<span>${page+1} / ${Math.ceil(pets.length/pageSize)}</span>${actions('Next pets','next',(page+1)*pageSize<pets.length)}</div>`
  }
  const hatching=Object.values(ownedEggs).filter(egg=>!egg.hatched)
  const owned=Object.entries(layout).filter(([,item])=>item.area===area)
  const selectedDecor=owned.find(([id])=>id===moving)?.[1]
  let content=''
  if(tab==='Pets') content=`<p>${pets.length} pets · ${pets.filter(item=>item.equipped).length} racing companions</p>
    <div class="actions">${actions('Equip all','equip-all',!!pet)}${actions('Unequip all','unequip-all',!!pet)}</div>${roster()}
    ${pet?`<form id="pet-customize"><div class="pet-feature">${avatar(pet)}<div><h2>${escape(pet.name)}</h2><p>${species[pet.species][0]} · ${personalities[pet.personality]}</p></div></div>
    <label>Name <input name="name" value="${escape(pet.name)}" maxlength="32" required></label>
    <label>Color <select name="color">${options(petColors,pet.color)}</select></label>
    <label>Accessory <select name="accessory">${options(petAccessories,pet.accessory)}</select></label>
    <label>Animation <select name="animation">${options(petAnimations,pet.animation)}</select></label>
    <button class="primary">Save pet</button></form><div class="actions">${actions(pet.equipped?'Unequip companion':'Equip companion','equip')}</div>`:''}`
  if(tab==='Egg Shop') content=`<p>Every egg can hatch a friend of its own. Tap it open in the Hatching Room.</p><div class="catalog-grid">${eggs.map((egg,i)=>`<article class="shop-item"><h2>🥚 ${egg.name} egg</h2><p>${price(egg.price)}</p>
    <details><summary>Possible pets and odds</summary>${egg.odds.map((chance,j)=>`<p>${chance}% · ${species.slice(j*4,j*4+4).map(([name])=>name).join(', ')}</p>`).join('')}</details>
    ${shopButton('Buy '+egg.name+' egg','egg:'+i,egg.price)}</article>`).join('')}</div><h2>Rare pet adoptions</h2>
    <div class="catalog-grid">${rarePets.map((item,i)=>`<article class="shop-item"><h3>${species[item.species].join(' ')}</h3><p>${price(item.price)}</p>${shopButton('Adopt '+species[item.species][0],'pet:'+i,item.price)}</article>`).join('')}</div>
    <p>Victory pets: ${victoryPets.map(item=>species[item.species][0]+' at '+item.wins+' wins').join(' · ')}</p>`
  if(tab==='Hatching Room') content=hatching.length?`<div class="catalog-grid">${hatching.map(egg=>`<article class="shop-item"><h2>${eggs[egg.tier].name} egg</h2><button class="hatch-egg" data-pet-action="hatch:${egg.id}" aria-label="Tap to hatch ${eggs[egg.tier].name} egg">${egg.taps<5?'🥚':'🐣'} <span>${egg.taps} / ${tapsToHatch}</span></button><progress value="${egg.taps}" max="${tapsToHatch}" aria-label="Hatching progress"></progress></article>`).join('')}</div>`:'<p>Find mystery eggs in races or buy them in the Egg Shop.</p>'
  if(inParadise) {
    const local=pets.filter(item=>(item.spot?.area??'indoor')===area)
    content=`<div class="actions">${(['indoor','outdoor'] as const).map(value=>`<button aria-pressed="${area===value}" data-pet-action="area:${value}">${value==='indoor'?'Indoors':'Outdoors'}</button>`).join('')}<span>${local.length} pets here</span></div>
      <div class="paradise-stage ${area}" aria-label="${area==='indoor'?'Cozy Cottage':'Outdoor playground'}" tabindex="0">
      ${owned.map(([id,item])=>`<button class="paradise-object" style="left:${item.x*100}%;top:${item.y*100}%" aria-label="Move ${decorations[item.kind].name}" data-object="${id}">${decorations[item.kind].icon}</button>`).join('')}
      ${local.slice(0,60).map(item=>`<button class="paradise-animal ${selected===item.id?'chosen':''}" data-animal="${item.id}" aria-label="Move ${escape(item.name)}">${avatar(item)}${selected===item.id?'<small class="pet-bubble"></small>':''}</button>`).join('')}
      ${local.length>60?`<span class="pet-cluster">+${local.length-60} playing nearby</span>`:''}</div>
      <p>${placing!==undefined?'Tap the room to place '+decorations[placing].name+'.':moving?'Tap the room to move '+(selectedDecor?decorations[selectedDecor.kind].name:'the decoration')+'.':'Choose a pet, then tap a spot in the room or drag it.'}</p>
      ${moving?actions('Remove decoration','remove'):''}${lastMove?actions('Undo move','undo'):''}
      ${roster()}${pet?`<div class="actions">${actions('Bring '+escape(pet.name)+' here','bring')}${care.map((name,i)=>actions(name,'care:'+i)).join('')}</div>`:''}
      <details><summary>Decorations</summary><div class="catalog-grid">${decorations.map((item,i)=>`<article class="shop-item"><h3>${item.icon} ${item.name}</h3><p>${price(item.price)}</p>${!item.price.coins||profile.inventory['decoration/'+i]?actions('Place '+item.name,'place:'+i):shopButton('Buy '+item.name,'decoration:'+i,item.price)}</article>`).join('')}</div></details>`
  }
  return `<section class="card wide-card pet-page"><h1>${tab}</h1><nav class="category-tabs" aria-label="Pet areas">${tabs.map(value=>`<button aria-pressed="${value===tab}" data-pet-action="tab:${value}">${value}</button>`).join('')}</nav><p role="status" class="pet-status">${escape(message)}</p>${content}</section>`
}

type Connect={
  root:HTMLElement;profile:Profile;tab:PetTab;redraw:(tab:PetTab)=>void;
  update:<T>(change:(profile:Profile)=>T)=>Promise<T>;
  safe:(action:()=>Promise<void>)=>void;id:()=>string;
}
export function connectPets({root,profile,tab,redraw,update,safe,id}:Connect) {
  const render=()=>redraw(tab)
  for(const button of root.querySelectorAll<HTMLButtonElement>('[data-pet-action]')) button.onclick=()=>{
    const action=button.dataset.petAction!,split=action.indexOf(':')
    const key=split<0?action:action.slice(0,split), value=split<0?'':action.slice(split+1), index=Number(value)
    if(key==='tab') {message='';redraw(value as PetTab);return}
    if(key==='select') {selected=value;placing=undefined;moving='';render();return}
    if(key==='previous'||key==='next') {page+=key==='previous'?-1:1;render();return}
    if(key==='area') {area=value as Area;placing=undefined;moving='';render();return}
    if(key==='place') {placing=index;moving='';message='';render();return}
    if(key==='care') {activeCare=care[index];careUntil=performance.now()+4000;message=activeCare+' with '+profile.pets.individuals[selected].name+'!';render();return}
    safe(async()=>{
      const request=id()
      const outcome=await update(p=>{
        const pet=p.pets.individuals[selected]
        if(key==='egg'||key==='pet'||key==='decoration') return buyPetItem(p,key,index,request)
        if(key==='hatch') return tapEgg(p.pets,value)?.name
        if(key==='equip-all'||key==='unequip-all') for(const item of Object.values(p.pets.individuals)) item.equipped=key==='equip-all'
        if(key==='equip'&&pet) pet.equipped=!pet.equipped
        if(key==='bring'&&pet) pet.spot=boundedSpot(area,.5,.6)
        if(key==='remove') delete p.pets.layout[moving]
        if(key==='undo'&&lastMove&&p.pets.layout[lastMove.id]) Object.assign(p.pets.layout[lastMove.id],lastMove.spot)
      })
      if(key==='hatch') message=outcome?'Say hello to '+outcome+'!':''
      if(key==='egg'||key==='pet'||key==='decoration') message=outcome==='ok'?key==='egg'?'Egg ready in the Hatching Room.':key==='pet'?'Your new pet is in the collection.':'Decoration ready to place.':outcome==='funds'?'Earn more coins or gems in a race.':'Already collected.'
      if(key==='remove'||key==='undo') {moving='';lastMove=undefined}
      render()
      if(key==='hatch'&&!outcome) Array.from(root.querySelectorAll<HTMLButtonElement>('.hatch-egg')).find(item=>item.dataset.petAction===action)?.focus()
    })
  }
  const form=root.querySelector<HTMLFormElement>('#pet-customize')
  if(form) form.onsubmit=event=>{
    event.preventDefault()
    const values=new FormData(form)
    safe(async()=>{
      await update(p=>{
        const pet=p.pets.individuals[selected]
        if(!pet) return
        pet.name=String(values.get('name')).trim().slice(0,32)||species[pet.species][0]
        for(const field of ['color','accessory','animation'] as const) pet[field]=Number(values.get(field))
      })
      message='Pet saved.';render()
    })
  }
  const stage=root.querySelector<HTMLElement>('.paradise-stage')
  if(!stage) return
  const fixtures=Object.values(profile.pets.layout).filter(item=>item.area===area)
  const local=Object.values(profile.pets.individuals).filter(item=>(item.spot?.area??'indoor')===area)
  const nodes=Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-animal]'))
  if(local.length>60&&local.some(pet=>pet.id===selected)&&!nodes.some(node=>node.dataset.animal===selected)) {
    const node=nodes.at(-1)!
    node.dataset.animal=selected
    const pet=profile.pets.individuals[selected]
    node.setAttribute('aria-label','Move '+pet.name)
    node.classList.add('chosen')
    node.innerHTML=avatar(pet)+'<small class="pet-bubble"></small>'
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  function position(now:number) {
    if(!stage?.isConnected) return
    for(const node of nodes) {
      const pet=profile.pets.individuals[node.dataset.animal!]
      const spot=petPosition(pet,reduced?0:now/1000,area)
      const bubble=node.querySelector('.pet-bubble')
      const nearby=fixtures.find(item=>Math.hypot(item.x-spot.x,item.y-spot.y)<.12)
      const interacting=pet.id===selected&&now<careUntil
      node.style.left=spot.x*100+'%'
      node.style.top=spot.y*100+'%'
      const graphic=node.firstElementChild as HTMLElement
      const motion=pet.animation===2?`rotate(${Math.sin(now/280)*16}deg)`:pet.animation===1?`rotate(${Math.sin(now/130)*11}deg)`:`translateY(${-Math.abs(Math.sin(now/180))*5}px)`
      const effect=interacting?careIcons[care.indexOf(activeCare)]:nearby?decorIcons[nearby.kind]:''
      node.dataset.effect=effect
      const resting=interacting&&activeCare==='Bedtime'||!interacting&&nearby?.kind===0
      graphic.style.opacity=resting?'.78':'1'
      graphic.style.transform=resting?'rotate(-20deg)':reduced?'none':motion
      if(bubble) bubble.textContent=interacting?activeCare:nearby?decorations[nearby.kind].action:''
    }
    setTimeout(()=>position(performance.now()),125)
  }
  position(performance.now())
  function move(spot:Spot,animal=selected) {
    safe(async()=>{
      const change=await update(p=>{
        if(placing!==undefined) {placeDecoration(p.pets,'placed/'+id(),placing,spot);return}
        if(moving&&p.pets.layout[moving]) {
          const item=p.pets.layout[moving],previous={id:moving,spot:{area:item.area,x:item.x,y:item.y}}
          Object.assign(item,spot)
          return previous
        }
        if(p.pets.individuals[animal]) p.pets.individuals[animal].spot=spot
      })
      if(change) lastMove=change
      placing=undefined;moving='';render()
    })
  }
  const point=(event:PointerEvent)=>{
    const rect=stage.getBoundingClientRect()
    return boundedSpot(area,(event.clientX-rect.left)/rect.width,(event.clientY-rect.top)/rect.height)
  }
  let drag:{animal:string;x:number;y:number}|undefined
  stage.onpointerdown=event=>{
    const target=(event.target as HTMLElement).closest<HTMLElement>('[data-animal]')
    if(target) drag={animal:target.dataset.animal!,x:event.clientX,y:event.clientY}
  }
  stage.onpointerup=event=>{
    const target=(event.target as HTMLElement).closest<HTMLElement>('[data-object],[data-animal]')
    if(drag&&Math.hypot(event.clientX-drag.x,event.clientY-drag.y)>10) {
      selected=drag.animal;drag=undefined;move(point(event));return
    }
    drag=undefined
    if(target?.dataset.object) {moving=target.dataset.object;placing=undefined;render();return}
    if(target?.dataset.animal) {selected=target.dataset.animal;render();return}
    move(point(event))
  }
  stage.onpointercancel=()=>{drag=undefined}
  stage.onkeydown=event=>{
    if(event.key!=='Enter'&&event.key!==' ') return
    const target=event.target as HTMLElement
    event.preventDefault()
    if(target.dataset.object) {moving=target.dataset.object;render();return}
    if(target.dataset.animal) {selected=target.dataset.animal;render();return}
    move(boundedSpot(area,.5,.6))
  }
}
