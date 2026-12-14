import {expect,it} from 'vitest'
import {activeChicken,claim,finish,fresh,purchase,selectWorld,selectedWorld} from '../src/profile'
import {tuning,money,type Difficulty} from '../src/config'
import {aiTap,jump,makeRace,step} from '../src/race'
import {defaultWorld,worldIds,worlds} from '../src/worlds'

it('unlocks each track exactly once and keeps drawings, boosts and the selected world',()=>{
  const profile=fresh()
  profile.wallet=money(5000,100)
  profile.inventory['power-rocket']=3
  activeChicken(profile).drawing={name:'Art',image:new ArrayBuffer(4)}
  expect(selectedWorld(profile)).toBe(defaultWorld)
  for(const world of worldIds.slice(1)) {
    expect(selectWorld(profile,world)).toBe(false)
    const price=worlds[world].price
    const {coins,gems}=profile.wallet
    expect(purchase(profile,world,'unlock-'+world)).toBe('ok')
    expect(purchase(profile,world,'retry-'+world)).toBe('owned')
    expect(profile.wallet).toEqual(money(coins-price.coins,gems-price.gems))
    expect(selectWorld(profile,world)).toBe(true)
    expect(selectedWorld(structuredClone(profile))).toBe(world)
    expect(finish(profile,world,20,money(),42,world).world).toBe(world)
  }
  expect(activeChicken(profile).drawing?.name).toBe('Art')
  expect(profile.inventory['power-rocket']).toBe(3)
  expect(purchase(fresh(),'toy-kingdom','cannot-afford')).toBe('funds')
})

it('completes every world across difficulty at opening and capped progression tiers',()=>{
  const geometries=new Set<string>()
  for(const world of worldIds) {
    for(const difficulty of Object.keys(tuning.difficulty) as Difficulty[]) {
      for(const wins of [0,15]) {
        for(const seed of [7,43,911]) {
          const race=makeRace(seed,difficulty,wins,[],world)
          if(difficulty==='Easy'&&wins===0&&seed===7) geometries.add(JSON.stringify(race.track.ground))
          expect(race.track.ground[0].end).toBeGreaterThan(tuning.safeSeconds*tuning.speed)
          expect(race.track.ground.some(p=>p.start<=race.track.finish&&p.end>=race.track.finish)).toBe(true)
          for(let tick=0;tick<6500&&race.phase!=='finished'&&race.phase!=='fallen';tick++) {
            if(aiTap({...race.racers[0],lead:18},race.track)) jump(race)
            step(race)
          }
          expect(race.phase,`${world} ${difficulty} ${wins} wins seed ${seed}`).toBe('finished')
        }
      }
    }
  }
  expect(geometries.size).toBe(8)
},20000)

it('makes Candy Land affordable within five ordinary finishes without wins or optional spending',()=>{
  const player=fresh()
  for(let attempt=0;attempt<5;attempt++) {
    const result=finish(player,'beginner-'+attempt,20,money(),attempt)
    claim(player,result.chest)
  }
  expect(player.wins).toBe(0)
  expect(purchase(player,'candy-land','first-track')).toBe('ok')
})
