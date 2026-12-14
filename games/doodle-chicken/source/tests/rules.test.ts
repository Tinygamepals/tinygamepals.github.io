import {describe,expect,it} from 'vitest'
import {money,tuning} from '../src/config'
import {affordable,chargeRescue,chestTier,claim,finish,fresh,placement} from '../src/profile'
import {dt,jump,makeRace,rank,rescue,step} from '../src/race'
const ready=()=>{
  const race=makeRace(61,'Easy')
  for(let i=0;i<180;i++) step(race)
  return race
}
describe('Race rules',()=>{
  it('R01 starts 20 unique racers with no movement in countdown and automatic movement after',()=>{
    const race=makeRace(61,'Easy')
    expect(new Set(race.racers.map(r=>r.name)).size).toBe(20)
    for(let i=0;i<180;i++) step(race)
    expect(race.racers.every(r=>r.x===40)).toBe(true)
    step(race)
    expect(race.racers.every(r=>r.x>40)).toBe(true)
  })
  it('R02 accepts repeated airborne taps and caps height before descending',()=>{
    const race=ready()
    let accepted=0
    for(let i=0;i<145;i++) {
      const old=race.racers[0].lastTap
      jump(race);step(race)
      if(race.racers[0].lastTap>old) accepted++
      expect(race.racers[0].y).toBeLessThanOrEqual(tuning.maxHeight)
    }
    expect(accepted).toBeGreaterThan(10)
    for(let i=0;i<60;i++) step(race)
    expect(race.racers[0].grounded).toBe(true)
  })
  it('R03 detects a descending high-speed landing and a missed gap',()=>{
    const race=ready(), p=race.racers[0], next=race.track.ground[1]
    Object.assign(p,{x:next.start-35,y:8,vy:-1000,speed:7200,grounded:false})
    step(race)
    expect(p.grounded).toBe(true)
    const gap=race.track.ground[0].end+22
    Object.assign(p,{x:gap,y:-55,vy:-1300,speed:260,grounded:false,safe:0})
    step(race)
    expect(race.phase).toBe('fallen')
  })
  it('R04 advances opponents during fall and restores safe player state on rescue',()=>{
    const race=ready(), p=race.racers[0]
    Object.assign(p,{y:-80,grounded:false})
    step(race)
    const rival=race.racers[1].x
    step(race)
    expect(race.racers[1].x).toBeGreaterThan(rival)
    expect(rescue(race)).toBe(true)
    expect([p.y,p.vy,p.grounded]).toEqual([0,0,true])
    expect(p.protection-race.time).toBeCloseTo(1.5)
    expect(rescue(race)).toBe(false)
  })
  it('R05 reconstructs the same track on restart and resets unbanked state',()=>{
    const race=ready()
    race.picked.add(3);race.loot.coins++
    const again=makeRace(race.seed,race.difficulty)
    expect(again.track).toEqual(race.track)
    expect(again.loot).toEqual(money())
    expect(again.picked.size).toBe(0)
  })
  it('R06 pause freezes clock and position; one step resumes one tick',()=>{
    const race=ready()
    race.paused=true
    for(let i=0;i<200;i++) step(race)
    expect(race.time).toBe(0)
    expect(race.racers[0].x).toBe(40)
    race.paused=false
    step(race)
    expect(race.time).toBe(dt)
  })
  it('R07 updates overtakes, breaks finish ties by ID and lets a late player finish 20th',()=>{
    const race=ready(), p=race.racers[0]
    race.racers[2].x++
    expect(rank(race)).toBe(2)
    p.x=race.track.finish-1
    race.racers[1].finish=dt/2
    step(race)
    expect(rank(race)).toBe(1)
    race.racers[1].finish=p.finish
    expect(rank(race)).toBe(1)
    for(const rival of race.racers.slice(1)) rival.finish=0
    p.finish=Infinity
    p.x=race.track.finish-1
    race.phase='running'
    step(race)
    expect(race.phase).toBe('finished')
    expect(rank(race)).toBe(20)
  })
})
describe('Economy rules',()=>{
  it('R04 blocks each missing currency and charges a rescue ID once',()=>{
    expect(affordable(money(29,5))).toBe(false)
    expect(affordable(money(100,0))).toBe(false)
    expect(affordable(money(30,1))).toBe(true)
    const p=fresh()
    expect(chargeRescue(p,'a')).toBe(true)
    expect(chargeRescue(p,'a')).toBe(true)
    expect(p.wallet).toEqual(money(70,4))
  })
  it('E01 picks up once before finish, and all place bands pay the specified amounts',()=>{
    const race=ready(), pickup=race.track.pickups[0]
    Object.assign(race.racers[0],{x:pickup.x,y:pickup.y-18,grounded:false})
    for(let i=0;i<3;i++) step(race)
    expect(race.loot.coins).toBe(1)
    expect(fresh().wallet).toEqual(money(100,5))
    expect([1,2,3,4,10,11,19,20].map(placement)).toEqual([money(100,5),money(75,3),money(75,3),money(45,2),money(45,2),money(25,1),money(25,1),money(15,1)])
  })
  it('R08/E02 finish and claim are idempotent, rank bands have valid weights, all tiers reachable',()=>{
    const p=fresh(), first=finish(p,'same',20,money(4,2),80)
    expect(finish(p,'same',1,money(100,10),51)).toEqual(first)
    expect(p.wallet).toEqual(money(119,8))
    const chest=claim(p,'same')!
    claim(p,'same')
    expect(p.wallet).toEqual(money(119+chest.reward.coins,8+chest.reward.gems))
    expect(tuning.chestWeights.map(row=>row.reduce((a,b)=>a+b))).toEqual([100,100,100,100])
    expect([0,.2,.5,.9,.99].map(r=>chestTier(1,r))).toEqual([0,1,2,3,4])
  })
})
