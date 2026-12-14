import {expect,it} from 'vitest'
import {tuning} from '../src/config'
import {jump,makeRace,step} from '../src/race'
import {rivalNames} from '../src/rivals'

it('V01 has one original contour and a transparent sprite per named rival',()=>{
  const assets=import.meta.glob<string>('../src/rivals/*.svg',{query:'?raw',import:'default',eager:true})
  expect(Object.keys(assets)).toHaveLength(30)
  const contours=new Set<string>()
  for(const [index,name] of rivalNames.entries()) {
    const path=`../src/rivals/${String(index+1).padStart(2,'0')}-${name.toLowerCase()}.svg`
    const source=assets[path]
    expect(source).toContain(`<title>${name},`)
    expect(source).not.toMatch(/<rect|<image|<text/)
    const body=source.match(/<path fill="#[a-f0-9]+" stroke-width="[^"]+" d="([^"]+)"/i)
    expect(body).not.toBeNull()
    contours.add(body![1])
  }
  expect(contours.size).toBe(30)
})

it('V01 selects distinct rivals with seed repeatability and art independent of difficulty',()=>{
  const selections=new Set<string>()
  for(let seed=1;seed<=100;seed++) {
    const roster=(difficulty:'Easy'|'Hard')=>makeRace(seed,difficulty).racers.slice(1).map(racer=>racer.look)
    const easy=roster('Easy')
    expect(easy).toHaveLength(19)
    expect(new Set(easy).size).toBe(19)
    expect(easy.every(look=>look>=0&&look<rivalNames.length)).toBe(true)
    expect(roster('Easy')).toEqual(easy)
    expect(roster('Hard')).toEqual(easy)
    selections.add(easy.join(','))
  }
  expect(selections.size).toBe(100)
  expect([tuning.width,tuning.height]).toEqual([30,36])
})

it('B06/R02 accepts consecutive intentional player taps without changing AI cooling',()=>{
  const race=makeRace(61,'Easy')
  for(let i=0;i<180;i++) step(race)
  const player=race.racers[0]
  for(let i=0;i<12;i++) {
    const last=player.lastTap
    jump(race)
    step(race)
    expect(player.lastTap).toBeGreaterThan(last)
  }
  expect(tuning.rivals.tapSeconds).toBe(.1)
})
