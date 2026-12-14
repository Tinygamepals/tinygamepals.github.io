import {createHash} from 'node:crypto'
import {readdirSync,readFileSync} from 'node:fs'
import {expect,it} from 'vitest'
import {tuning} from '../src/config'
import {jump,makeRace,step} from '../src/race'
import {fitRivalFrame,rivalFrameLimit} from '../src/rival-art'
import {rivalNames} from '../src/rivals'

function parsePng(bytes:Buffer) {
  expect(bytes.subarray(0,8).equals(Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]))).toBe(true)
  expect(bytes.subarray(12,16).toString('ascii')).toBe('IHDR')
  const width=bytes.readUInt32BE(16)
  const height=bytes.readUInt32BE(20)
  const colorType=bytes[25]
  let hasTrns=false
  let offset=8
  while(offset+8<=bytes.length) {
    const length=bytes.readUInt32BE(offset)
    const type=bytes.subarray(offset+4,offset+8).toString('ascii')
    if(type==='tRNS') hasTrns=true
    if(type==='IEND') break
    offset+=12+length
  }
  return {width,height,hasAlpha:colorType===6||colorType===4||(colorType===3&&hasTrns)}
}

it('V01 has 30 distinct, transparent, optimized PNG rival sprites matching stable rival names',()=>{
  const dir=new URL('../src/rivals/',import.meta.url)
  const entries=readdirSync(dir).sort()
  expect(entries.filter(name=>name.endsWith('.svg'))).toEqual([])
  expect(entries.filter(name=>name.endsWith('.png'))).toHaveLength(30)
  const digests=new Set<string>()
  for(const [index,name] of rivalNames.entries()) {
    const filename=`${String(index+1).padStart(2,'0')}-${name.toLowerCase()}.png`
    expect(entries).toContain(filename)
    const bytes=readFileSync(new URL(filename,dir))
    expect(bytes.length).toBeGreaterThan(4096)
    expect(bytes.length).toBeLessThan(80_000)
    const info=parsePng(bytes)
    expect(info.width).toBeGreaterThan(0)
    expect(info.height).toBeGreaterThan(0)
    expect(info.width).toBeLessThanOrEqual(256)
    expect(info.height).toBeLessThanOrEqual(256)
    expect(info.hasAlpha).toBe(true)
    digests.add(createHash('sha256').update(bytes).digest('hex'))
  }
  expect(digests.size).toBe(30)
})

it('V01 preserves aspect ratio within rivalFrameLimit for tall, wide, and square sprites',()=>{
  for(const [w,h] of [[254,480],[480,388],[256,256]] as const) {
    const fitted=fitRivalFrame(w,h)
    expect(fitted.width/fitted.height).toBeCloseTo(w/h,6)
    expect(fitted.width).toBeLessThanOrEqual(rivalFrameLimit.width+1e-9)
    expect(fitted.height).toBeLessThanOrEqual(rivalFrameLimit.height+1e-9)
    expect(Math.abs(fitted.width-rivalFrameLimit.width)<1e-6||Math.abs(fitted.height-rivalFrameLimit.height)<1e-6).toBe(true)
  }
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
