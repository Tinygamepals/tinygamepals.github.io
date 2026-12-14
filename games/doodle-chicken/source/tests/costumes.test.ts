import {expect,it} from 'vitest'
import {money,tuning} from '../src/config'
import {costumeFeedbackText,isMuted,setMuted} from '../src/cosmetics'
import {costumeCardState,costumeStoreCards,dressingControls} from '../src/costume-ui'
import {costumeById,costumeCooldown,costumeIds,costumeItemId,costumeSlots,footwearIds,neutralTransform,type CostumeId} from '../src/costumes'
import {hasEffect,speedFactor} from '../src/effects'
import {addChicken,buySlot,chooseCostumeAbility,claim,equipOutfit,equippedAbility,finish,fresh,migrate,ownsCostume,purchase,setCostumePiece,transformPiece} from '../src/profile'
import {activateCostume,activatePower,dt,jump,makeRace,step} from '../src/race'

it('supports all catalog acquisitions while preserving balances and historic progress',()=>{
  const profile=fresh()
  expect(costumeIds).toHaveLength(14)
  profile.wallet=money(5000,100)
  for(const id of costumeIds) {
    const definition=costumeById(id)
    expect(Object.keys(definition.art).length).toBeGreaterThan(1)
    expect(purchase(profile,costumeItemId(id),id)).toBe(definition.source==='shop'?'ok':'locked')
  }
  expect(purchase(profile,costumeItemId('unicorn'),'repeat')).toBe('owned')
  const wallet={...profile.wallet}
  profile.wins=2
  finish(profile,'third',1,money(),17)
  expect(ownsCostume(profile,'superhero')).toBe(true)
  expect(ownsCostume(profile,'ninja')).toBe(false)
  expect(profile.wallet.coins).toBeGreaterThan(wallet.coins)
  profile.wins=6
  expect(ownsCostume(migrate(profile),'ninja')).toBe(true)
  const seed=Array.from({length:100},(_,i)=>Math.imul(i,0x9e3779b1)).find(seed=>{
    const sample=fresh()
    const result=finish(sample,'sample',1,money(),seed)
    return !!sample.chests[result.chest].costume
  })!
  const a=finish(profile,'first-discovery',1,money(),seed)
  const b=finish(profile,'next-discovery',1,money(),seed)
  expect(profile.chests[a.chest].costume).not.toBe(profile.chests[b.chest].costume)
  const id=profile.chests[a.chest].costume!
  expect(ownsCostume(profile,id)).toBe(false)
  claim(profile,a.chest);claim(profile,a.chest)
  expect(profile.inventory[costumeItemId(id)]).toBe(1)
  const cheated=purchase(fresh(),costumeItemId('unicorn'),'cost')
  expect(cheated).toBe('funds')
})
it('mixes compatible pieces and persists transformations, one ability and original drawing per chicken',()=>{
  const p=fresh()
  p.wallet=money(1000,20)
  const drawing={name:'Keepsake',image:new Uint8Array([1,2,3,4]).buffer,format:'rgba' as const}
  p.chickens.starter.drawing=drawing
  purchase(p,costumeItemId('princess'),'1')
  purchase(p,costumeItemId('banana'),'2')
  expect(equipOutfit(p,'starter','banana')).toBe(true)
  expect(setCostumePiece(p,'starter','head','princess')).toBe(true)
  expect(setCostumePiece(p,'starter','face','princess')).toBe(false)
  expect(chooseCostumeAbility(p,'starter','ghost')).toBe(false)
  chooseCostumeAbility(p,'starter','banana')
  chooseCostumeAbility(p,'starter','princess')
  expect(equippedAbility(p)).toBe('princess')
  expect(transformPiece(p,'starter','head','princess',{...neutralTransform(),x:300,rotation:34})).toBe(true)
  expect(p.chickens.starter.outfit?.pieces.head?.transform).toMatchObject({x:50,rotation:34})
  expect(p.chickens.starter.outfit?.pieces.body?.id).toBe('banana')
  expect(p.chickens.starter.drawing).toEqual(drawing)
  buySlot(p,1);addChicken(p,'second')
  expect(equippedAbility(p)).toBeUndefined()
  expect(equipOutfit(p,'second','princess')).toBe(true)
  setCostumePiece(p,'starter','head')
  expect(equippedAbility(p,p.chickens.starter)).toBeUndefined()
  expect(p.chickens.second.outfit?.pieces.head?.id).toBe('princess')
})
function ready(id:CostumeId) {
  const race=makeRace(61,'Easy',0,['rocket'],'tropical-island',id)
  race.phase='running'
  return race
}
it('applies all passive abilities within their intended limits',()=>{
  for(const [id,kind] of [['princess','coins'],['unicorn','gems']] as const) {
    const race=ready(id)
    race.track.pickups=['coins','gems'].map((kind,id)=>({id,kind:kind as 'coins'|'gems',x:90,y:18}))
    step(race)
    expect(race.loot[kind]).toBe(1)
    expect(race.loot[kind==='coins'?'gems':'coins']).toBe(0)
    expect(activateCostume(race)).toBe(false)
  }
  const astronaut=ready('astronaut')
  jump(astronaut);step(astronaut)
  expect(astronaut.racers[0].vy).toBeCloseTo(tuning.jump-tuning.gravity*.92*dt)
  for(const id of ['ninja','donut'] as const) {
    const race=ready(id)
    jump(race);step(race)
    expect(race.racers[0].vy).toBeCloseTo(tuning.jump*1.08-tuning.gravity*dt)
  }
  const p=fresh(), rate=ready('pirate').costume!.amount
  expect(finish(p,'pirate',20,money(),42,'tropical-island',rate).bonus.coins).toBe(16)
  expect(finish(p,'pirate',20,money(),42,'tropical-island',rate).bonus.coins).toBe(16)
  expect(p.wallet.coins).toBe(116)
})
it('recharges each manual ability on race time and composes with owned boosts without stacking',()=>{
  for(const id of ['superhero','taco','banana','dinosaur','clown','ghost','crazy-hair','mummy'] as const) {
    const race=ready(id)
    race.paused=true
    expect(activateCostume(race)).toBe(false)
    race.paused=false
    expect(activateCostume(race)).toBe(true)
    expect(activateCostume(race)).toBe(false)
    expect(race.slots[0]?.power).toBe('rocket')
    const {effect,amount}=costumeById(id).ability
    if(effect==='speed') {
      expect(speedFactor(race.effects,0,0)).toBe(amount)
      activatePower(race,0)
      expect(speedFactor(race.effects,0,0)).toBe(1.5)
    }
    if(effect==='banana') expect(race.effects.peels.length+(race.effects.pendingPeel?1:0)).toBe(1)
    if(effect==='freeze') expect(race.effects.frozen[1]).toBe(costumeById(id).ability.seconds)
    if(effect==='star') expect(hasEffect(race.effects,'star',0)).toBe(true)
    race.paused=true
    step(race)
    expect(race.time).toBe(0)
    race.paused=false
    race.time=costumeCooldown
    if(effect==='star') expect(hasEffect(race.effects,'star',race.time)).toBe(false)
    expect(activateCostume(race)).toBe(true)
  }
})
it('never replaces a stronger consumable protection or gravity modifier with a costume effect',()=>{
  const ghost=makeRace(61,'Easy',0,['star'],'tropical-island','ghost')
  ghost.phase='running'
  activatePower(ghost,0)
  activateCostume(ghost)
  expect(ghost.effects.timers.star).toBe(5)
  const astronaut=makeRace(61,'Easy',0,['wings'],'tropical-island','astronaut')
  astronaut.phase='running'
  activatePower(astronaut,0)
  jump(astronaut);step(astronaut)
  expect(astronaut.racers[0].vy).toBeCloseTo(tuning.jump-tuning.gravity*.55*dt)
})
it('supports decorative footwear in the feet slot with transforms and persistence but zero gameplay impact',()=>{
  expect(costumeSlots).toContain('feet')
  expect(footwearIds).toEqual(expect.arrayContaining(['oversized-shoes','rainbow-socks','mismatched-boots']))
  const p=fresh()
  p.wallet=money(500,0)
  purchase(p,costumeItemId('banana'),'shoe-mix')
  expect(setCostumePiece(p,'starter','head','oversized-shoes')).toBe(false)
  for(const shoe of footwearIds) {
    expect(setCostumePiece(p,'starter','feet',shoe)).toBe(true)
    expect(p.chickens.starter.outfit?.pieces.feet?.id).toBe(shoe)
  }
  expect(transformPiece(p,'starter','feet','duck-flippers',{x:12,y:-8,scale:1.4,rotation:-20})).toBe(true)
  expect(chooseCostumeAbility(p,'starter','oversized-shoes' as CostumeId)).toBe(false)
  expect(equippedAbility(p)).toBeUndefined()
  expect(equipOutfit(p,'starter','banana')).toBe(true)
  expect(setCostumePiece(p,'starter','feet','rainbow-socks')).toBe(true)
  expect(chooseCostumeAbility(p,'starter','banana')).toBe(true)
  expect(setCostumePiece(p,'starter','feet','mismatched-boots')).toBe(true)
  expect(equippedAbility(p)).toBe('banana')
  const restored=migrate(structuredClone(p))
  expect(restored.chickens.starter.outfit?.pieces.feet?.id).toBe('mismatched-boots')
  const bare=makeRace(61,'Easy',0,[])
  const shod=makeRace(61,'Easy',0,[],'tropical-island',equippedAbility(fresh()))
  expect(shod.costume).toBeUndefined()
  expect(speedFactor(shod.effects,0,0)).toBe(speedFactor(bare.effects,0,0))
})
it('renders shop state badges/thumbnails, visual dressing markup without selects, ability feedback and mute state',()=>{
  const p=fresh()
  p.wallet=money(200,0)
  p.wins=3
  migrate(p)
  expect(costumeCardState(p,'superhero')).toBe('owned')
  expect(costumeCardState(p,'ninja')).toBe('locked')
  expect(costumeCardState(p,'princess')).toBe('affordable')
  expect(costumeCardState(p,'dinosaur')).toBe('unaffordable')
  const shopHtml=costumeStoreCards(p,'dinosaur')
  expect((shopHtml.match(/data-costume-canvas="/g)??[])).toHaveLength(14)
  expect(shopHtml).toContain('data-costume-card="dinosaur" data-state="unaffordable" aria-current="true"')
  const roomHtml=dressingControls(p,p.chickens.starter.outfit)
  expect(roomHtml).not.toContain('<select')
  expect(roomHtml).toContain('data-slot-panel="feet"')
  expect(roomHtml).toContain('data-adjust-slot="feet" hidden')
  for(const id of costumeIds) expect(costumeFeedbackText[id].length).toBeGreaterThan(0)
  for(const id of ['dinosaur','clown','crazy-hair','superhero','ghost','mummy'] as const) {
    const race=ready(id)
    expect(activateCostume(race)).toBe(true)
    expect(race.costumeId).toBe(id)
    expect(race.costumeActivatedAt).toBe(0)
    expect(race.feedback).toBe(costumeFeedbackText[id])
  }
  const ast=ready('astronaut')
  jump(ast);step(ast)
  expect(ast.costumeTriggeredAt).toBe(ast.time)
  const pir=fresh()
  const pirResult=finish(pir,'pir-fb',1,money(),9,'tropical-island',costumeById('pirate').ability.amount)
  expect(pirResult.pirateBonus).toBeGreaterThan(0)
  const initialMute=isMuted()
  setMuted(true)
  expect(isMuted()).toBe(true)
  setMuted(false)
  expect(isMuted()).toBe(false)
  setMuted(initialMute)
})
