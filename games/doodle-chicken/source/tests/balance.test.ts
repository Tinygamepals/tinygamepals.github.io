import {writeFileSync} from 'node:fs'
import {expect,it} from 'vitest'
import {money,tuning} from '../src/config'
import {affordable,chargeRescue,fresh} from '../src/profile'
import {aiTap,jump,makeRace,rank,rescue,step} from '../src/race'
it('runs 100 reproducible Tropical Island seeds for each first-race strategy',()=>{
  const output=[]
  for(const strategy of ['none','slow','rapid','deliberate']) {
    let completed=0,falls=0,coins=0,gems=0,timedOut=0
    const placements=Array<number>(20).fill(0), durations:number[]=[]
    for(let seed=1;seed<=100;seed++) {
      const race=makeRace(seed,'Easy'), player=race.racers[0], profile=fresh()
      expect(race.track.ground[0].end-player.x).toBeGreaterThan(tuning.safeSeconds*tuning.speed)
      if(strategy==='deliberate') {
        for(let i=1;i<race.track.ground.length;i++) {
          const p=race.track.ground[i], previous=race.track.ground[i-1]
          expect(p.start-previous.end).toBeLessThanOrEqual(tuning.difficulty.Easy.maxGap)
          expect(p.end-p.start).toBeGreaterThanOrEqual(tuning.difficulty.Easy.minGround)
        }
        expect(race.track.ground.some(p=>p.start<race.track.finish&&p.end>race.track.finish)).toBe(true)
      }
      for(let i=0;i<10_800;i++) {
        const shouldJump=strategy==='rapid'||(strategy==='slow'&&i%60===0)||
          (strategy==='deliberate'&&aiTap({...player,lead:18},race.track))
        if(shouldJump) jump(race)
        step(race)
        if(race.phase==='fallen') {
          if(!affordable(profile.wallet)) break
          for(let delay=0;delay<60;delay++) step(race)
          chargeRescue(profile,'rescue-'+race.falls)
          rescue(race)
        }
        if(race.phase==='finished') break
        if(i===10_799) timedOut++
      }
      falls+=race.falls
      coins+=tuning.initial.coins-profile.wallet.coins
      gems+=tuning.initial.gems-profile.wallet.gems
      if(race.phase==='finished') {
        completed++
        placements[rank(race)-1]++
        durations.push(race.time+tuning.countdown)
      }
    }
    durations.sort((a,b)=>a-b)
    output.push({strategy,attempts:100,completed,placements,falls,rescueCost:money(coins,gems),timedOut,
      seconds:durations.length?{min:+durations[0].toFixed(2),median:+durations[Math.floor(durations.length/2)].toFixed(2),max:+durations.at(-1)!.toFixed(2)}:null})
  }
  writeFileSync('docs/balance-results.json',JSON.stringify(output,null,2)+'\n')
  expect(output.find(r=>r.strategy==='deliberate')?.completed).toBe(100)
},30_000)
