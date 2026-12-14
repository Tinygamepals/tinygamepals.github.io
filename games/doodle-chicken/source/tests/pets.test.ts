import {describe,expect,it} from 'vitest'
import {money} from '../src/config'
import {buyPetItem,finish,fresh,migrate} from '../src/profile'
import {boundedSpot,grantEgg,grantPet,petPosition,placeDecoration,species,tapEgg,tapsToHatch} from '../src/pets'
import {makeRace,step} from '../src/race'

describe('M4 pets and Paradise',()=>{
  it('migrates old purchases, equipped companions and victory milestones once',()=>{
    const old=fresh()
    old.inventory['tiny-kitten']=1
    old.chickens.starter.equipment.Pets='tiny-kitten'
    old.wins=6
    const {pets:_,...oldSave}=old
    const loaded=migrate(oldSave as typeof old)
    expect(loaded.pets.individuals['legacy/tiny-kitten'].equipped).toBe(true)
    expect(Object.keys(migrate(loaded).pets.individuals)).toHaveLength(3)
    expect(loaded.inventory['tiny-kitten']).toBe(1)
  })
  it('charges once and preserves egg outcomes, tap progress and duplicate identities',()=>{
    const profile=fresh()
    profile.wallet=money(200,20)
    expect(buyPetItem(profile,'egg',0,'123456780')).toBe('ok')
    expect(buyPetItem(profile,'egg',0,'123456780')).toBe('duplicate')
    expect(profile.wallet).toEqual(money(100,20))
    expect(buyPetItem(profile,'pet',0,'abcdef98')).toBe('ok')
    expect(buyPetItem(profile,'pet',0,'abcdef99')).toBe('funds')
    grantEgg(profile.pets,'same',0,0x12345678)
    for(let i=0;i<tapsToHatch-1;i++) expect(tapEgg(profile.pets,'same')).toBeUndefined()
    const reloaded=structuredClone(profile)
    const one=tapEgg(reloaded.pets,'same')!
    expect(tapEgg(reloaded.pets,'same')).toBeUndefined()
    for(let i=0;i<tapsToHatch;i++) tapEgg(reloaded.pets,'shop/123456780')
    const two=reloaded.pets.individuals['egg/shop/123456780']
    expect(two.species).toBe(one.species)
    expect(two.id).not.toBe(one.id)
    expect(one.personality).toBeGreaterThanOrEqual(0)
    expect(one.personality).toBeLessThan(8)
  })
  it('banks optional race eggs exactly once and keeps their outcome across reload',()=>{
    const race=makeRace(19,'Easy')
    const prize=race.track.pickups.find(item=>item.kind==='egg')!
    expect(race.track.pickups.filter(item=>item.kind==='egg')).toHaveLength(1)
    race.phase='running'
    race.racers[0].x=prize.x
    race.racers[0].y=prize.y-18
    step(race)
    expect(race.eggCollected).toBe(true)
    expect(race.picked.has(prize.id)).toBe(true)
    const profile=fresh()
    const first=finish(profile,'race1',1,money(),race.seed,race.track.world,0,race.eggTier)
    const again=finish(profile,'race1',1,money(),race.seed,race.track.world,0,3)
    expect(first.egg).toBe(again.egg)
    expect(Object.keys(profile.pets.eggs)).toEqual(['race/race1'])
    expect(profile.wins).toBe(1)
  })
  it('supports large equipped collections, layered decoration placement and individual movement',()=>{
    const profile=fresh()
    for(let i=0;i<500;i++) grantPet(profile.pets,'pet-'+i,i%species.length).equipped=true
    const pet=profile.pets.individuals['pet-83']
    pet.spot=boundedSpot('outdoor',.7,.7)
    expect(petPosition(pet,1,'outdoor')).not.toEqual(petPosition(pet,4,'outdoor'))
    expect(placeDecoration(profile.pets,'garden',3,boundedSpot('outdoor',.6,.5))).toBe(true)
    expect(placeDecoration(profile.pets,'bed',0,boundedSpot('indoor',.2,.7))).toBe(true)
    const reloaded=migrate(structuredClone(profile))
    expect(Object.values(reloaded.pets.individuals).filter(item=>item.equipped)).toHaveLength(500)
    expect(new Set(Object.values(reloaded.pets.individuals).map(item=>item.species)).size).toBe(12)
    expect(reloaded.pets.individuals[pet.id].spot?.area).toBe('outdoor')
    expect(reloaded.pets.layout.garden.area).toBe('outdoor')
    expect(reloaded.pets.layout.bed.area).toBe('indoor')
  })
})
