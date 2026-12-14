import {writeFileSync} from 'node:fs'
import {expect,it} from 'vitest'
import {catalog,effectTuning as config,eligiblePowers,powers,progressionTier,slotPrice} from '../src/catalog'
import {money,tuning} from '../src/config'
import {hasEffect,speedFactor} from '../src/effects'
import {activeChicken,addChicken,buySlot,claim,deleteChicken,equip,finish,fresh,migrate,purchase,usePower} from '../src/profile'
import {activatePower,aiTap,collectBox,dt,jump,makeRace,rank,step} from '../src/race'

it('migrates original artwork and committed transactions without changing their content',()=>{
  const original={version:1 as const,wallet:money(221,8),wins:3,
    drawing:{name:'Keepsake',image:new Uint8Array([4,8,15,16,23,42]).buffer,format:'rgba' as const},
    chests:{one:{id:'one',tier:3,reward:money(100,4),claimed:false}},
    results:{one:{rank:1,loot:money(25,1),bonus:money(100,5),chest:'one'}},
    rescueIds:{used:true as const},ledger:[{id:'used',reason:'Rescue',delta:money(-30,-1)}]}
  const upgraded=migrate(original)
  expect(activeChicken(upgraded).drawing).toEqual(original.drawing)
  expect(upgraded).toMatchObject({wallet:original.wallet,wins:3,chests:original.chests,results:original.results,rescueIds:original.rescueIds,ledger:original.ledger})
  expect(migrate(upgraded)).toBe(upgraded)
  claim(upgraded,'one')
  claim(upgraded,'one')
  expect(upgraded.wallet).toEqual(money(321,12))
})

it('checks all catalog items, ownership, distinct outfits and idempotent slot and inventory charges',()=>{
  const p=fresh()
  expect(purchase(p,'crown','crown')).toBe('ok')
  expect(purchase(p,'crown','another')).toBe('owned')
  expect(purchase(p,'tiny-kitten','pet')).toBe('funds')
  expect(purchase(p,'power-star','star')).toBe('locked')
  expect(equip(p,'starter','crown')).toBe(true)
  expect(addChicken(p,'second')).toBe(false)
  p.wallet=money(10000,100)
  p.wins=5
  const price=slotPrice(1)
  expect(buySlot(p,1)).toBe(true)
  expect(buySlot(p,1)).toBe(false)
  expect(p.wallet).toEqual(money(10000-price.coins,100-price.gems))
  expect(addChicken(p,'second')).toBe(true)
  expect(p.activeChicken).toBe('second')
  expect(activeChicken(p).equipment).toEqual({})
  for(const item of catalog.filter(item=>item.category!=='Costumes')) {
    if(item.id==='tropical-island') {
      expect(p.inventory[item.id]).toBe(1)
      continue
    }
    const token='same/'+item.id
    if(!p.inventory[item.id]) expect(purchase(p,item.id,token)).toBe('ok')
    const wallet={...p.wallet}
    if(item.id!=='crown') expect(purchase(p,item.id,token)).toBe('duplicate')
    expect(p.wallet).toEqual(wallet)
    if(!item.power&&item.category!=='Tracks') expect(equip(p,'second',item.id)).toBe(true)
  }
  expect(p.chickens.starter.equipment.Accessories).toBe('crown')
  expect(p.chickens.second.equipment.Accessories).toBe('sunglasses')
  p.chickens.starter.drawing={name:'Original Doodle',image:new Uint8Array([1,2,3]).buffer,format:'rgba'}
  expect(buySlot(p,2)).toBe(true)
  expect(addChicken(p,'copy','starter')).toBe(true)
  expect(p.chickens.copy.drawing).toEqual(p.chickens.starter.drawing)
  expect(p.chickens.copy.drawing?.image).not.toBe(p.chickens.starter.drawing?.image)
  deleteChicken(p,'copy')
  expect(p.slots).toBe(3)
  expect(p.chickens.copy).toBeUndefined()
  expect(p.chickens.starter.drawing?.name).toBe('Original Doodle')
  expect(usePower(p,'rocket','race/0')).toBe(true)
  expect(usePower(p,'rocket','race/0')).toBe(true)
  expect(usePower(p,'rocket','race/1')).toBe(false)
})

it('generates all chest tiers, banks exact-once powers and makes newly unlocked powers eligible for victory grants',()=>{
  const tiers=new Set<number>()
  let unlocked=false
  for(let seed=0;seed<500;seed++) {
    const p=fresh()
    const result=finish(p,'one',1,money(),Math.imul(seed,0x9e3779b1))
    const chest=p.chests.one
    tiers.add(chest.tier)
    expect(chest.powers).toHaveLength(Math.max(0,chest.tier-1))
    expect(eligiblePowers(1)).toContain(result.victory)
    if(result.victory==='double') unlocked=true
    expect(finish(p,'one',1,money(1000),seed)).toBe(result)
    expect(p.wins).toBe(1)
    claim(p,'one')
    const counts={...p.inventory}
    claim(p,'one')
    expect(p.inventory).toEqual(counts)
    expect(Object.keys(p.inventory).filter(id=>id.startsWith('power-')).reduce((n,id)=>n+p.inventory[id],0)).toBe(chest.powers!.length+1)
  }
  expect([...tiers].sort()).toEqual([0,1,2,3,4])
  expect(unlocked).toBe(true)
})

function running(...loadout:(keyof typeof powers)[]) {
  const race=makeRace(72,'Easy',5,loadout)
  race.phase='running'
  return race
}
it('uses exact-once temporary mystery-box charges and undoubled overflow',()=>{
  const race=running('double','wings')
  const [a,b,c]=Object.keys(race.boxRewards).map(Number)
  expect(collectBox(race,a)).toBe(true)
  expect(collectBox(race,a)).toBe(false)
  expect(race.loot.coins).toBe(config.mysteryOverflow)
  activatePower(race,0)
  collectBox(race,b)
  expect(race.slots[0]?.source).toBe('box')
  collectBox(race,c)
  expect(race.loot.coins).toBe(config.mysteryOverflow*2)
  expect(race.feedback).toContain('+5 coins')
})
it('protects falls with Star before consuming Shield and restores safe placement',()=>{
  const race=running('shield','star')
  const player=race.racers[0]
  activatePower(race,0)
  race.effects.slowed[0]=3
  expect(speedFactor(race.effects,0,0)).toBe(config.bananaSpeed)
  activatePower(race,1)
  expect(speedFactor(race.effects,0,0)).toBe(1)
  player.grounded=false;player.y=tuning.hazard.surface-1
  step(race)
  expect(player.grounded).toBe(true)
  expect(race.effects.shield).toBe(true)
  race.time=powers.star.duration
  player.grounded=false;player.y=tuning.hazard.surface-1
  step(race)
  expect(player.grounded).toBe(true)
  expect(race.effects.shield).toBe(false)
  player.grounded=false;player.y=tuning.hazard.surface-1
  step(race)
  expect(race.phase).toBe('fallen')
})
it('applies wings gravity, pauses timers and hands Rocket off safely across a gap',()=>{
  const race=running('wings','rocket')
  const player=race.racers[0]
  activatePower(race,0)
  jump(race);step(race)
  expect(player.vy).toBeCloseTo(tuning.jump-tuning.gravity*config.wingsGravity*dt)
  race.paused=true
  const time=race.time
  step(race)
  expect(race.time).toBe(time)
  race.paused=false
  activatePower(race,1)
  const x=player.x
  step(race)
  expect(player.x-x).toBeCloseTo(tuning.speed*config.rocketSpeed*dt)
  const gap=race.track.ground[0]
  player.x=(gap.end+race.track.ground[1].start)/2;player.y=2;player.grounded=false
  race.time=race.effects.timers.rocket!-dt/2
  step(race)
  expect(player.grounded).toBe(true)
  expect(player.x).toBeGreaterThan(race.track.ground[1].start)
})
it('pulls in coins and gems without doubling gems or re-awarding pickups, and refreshes without stacking',()=>{
  const race=running('magnet','double')
  const player=race.racers[0]
  race.track.pickups=[{id:0,kind:'coins',x:player.x+100,y:18},{id:1,kind:'gems',x:player.x+99,y:18}]
  activatePower(race,0);activatePower(race,1)
  step(race);step(race)
  expect(race.loot).toEqual(money(2,1))
  race.slots[1]={source:'box',power:'double'}
  activatePower(race,1)
  expect(race.effects.timers.double).toBe(race.time+powers.double.duration)
  expect(hasEffect(race.effects,'double',race.time+powers.double.duration)).toBe(false)
})
it('freezes only nearby unfinished rivals and one peel slows just the first contact',()=>{
  const race=running('freeze','banana')
  const player=race.racers[0], near=race.racers[1], behind=race.racers[2], far=race.racers[3], won=race.racers[4]
  player.x=200;near.x=175;behind.x=130;far.x=520;won.finish=1;won.x=195
  for(const r of race.racers.slice(5)) r.x=20
  activatePower(race,0)
  expect(speedFactor(race.effects,near.id,0)).toBe(config.freezeSpeed)
  expect(speedFactor(race.effects,far.id,0)).toBe(1)
  expect(speedFactor(race.effects,won.id,0)).toBe(1)
  activatePower(race,1)
  step(race)
  expect(speedFactor(race.effects,near.id,race.time)).toBe(config.bananaSpeed)
  expect(speedFactor(race.effects,behind.id,race.time)).toBe(config.freezeSpeed)
  expect(race.effects.peels).toHaveLength(0)
})
it('scales difficulty and checks affordability from ordinary finishes without a win',()=>{
  expect([0,3,6,9,99].map(progressionTier)).toEqual([0,1,2,3,5])
  const early=makeRace(61,'Easy',0), later=makeRace(61,'Easy',15)
  expect(later.racers[1].speed/early.racers[1].speed).toBeCloseTo(1.05)
  const p=fresh()
  expect(purchase(p,'power-shield','starter')).toBe('ok')
  for(let i=0;i<3;i++) {
    const result=finish(p,'ordinary/'+i,20,money(),i)
    claim(p,result.chest)
  }
  expect(buySlot(p,1)).toBe(true)
  expect(p.wins).toBe(0)
})
it('samples basic Hard strategies without equipped power-ups',()=>{
  const result:Record<string,{finishes:number;wins:number;medianSeconds:number;medianPlace:number}>={}
  for(const strategy of ['rapid','deliberate']) {
    const outcome={finishes:0,wins:0,medianSeconds:0,medianPlace:0}
    const times:number[]=[], places:number[]=[]
    for(let seed=1;seed<=32;seed++) {
      const race=makeRace(seed,'Hard')
      for(let tick=0;tick<7000;tick++) {
        if(strategy==='rapid'||aiTap({...race.racers[0],lead:18},race.track)) jump(race)
        step(race)
        if(race.phase==='fallen') break
        if(race.phase==='finished') {
          outcome.finishes++
          const place=rank(race)
          if(place===1) outcome.wins++
          places.push(place)
          times.push(race.time+tuning.countdown)
          break
        }
      }
    }
    outcome.medianPlace=places.sort((a,b)=>a-b)[Math.floor(places.length/2)]??0
    outcome.medianSeconds=Number(times.sort((a,b)=>a-b)[Math.floor(times.length/2)]?.toFixed(2)??0)
    result[strategy]=outcome
  }
  writeFileSync('docs/expanded-m1-hard-balance.json',JSON.stringify(result,null,2)+'\n')
  expect(result.rapid.wins).toBeLessThan(16)
  expect(result.deliberate.finishes).toBe(32)
},30_000)
