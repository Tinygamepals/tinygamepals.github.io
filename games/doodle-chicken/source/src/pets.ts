import {money,random} from './config'

export const species=[
  ['Tiny Kitten','🐱'],['Puppy','🐶'],['Chubby Hamster','🐹'],['Baby Chick','🐤'],
  ['Baby Penguin','🐧'],['Tiny Octopus','🐙'],['Bumblebee','🐝'],['Friendly Ghost','👻'],
  ['Baby Dragon','🐲'],['Mini Unicorn','🦄'],['Baby Dinosaur','🦕'],['Flying Potato','🥔'],
] as const
export const personalities=['Sleepy','Silly','Adventurous','Friendly','Energetic','Foodie','Creative','Mischievous'] as const
export const eggs=[
  {name:'Spotted',price:money(100),odds:[80,18,2]},
  {name:'Golden',price:money(180),odds:[45,45,10]},
  {name:'Crystal',price:money(0,10),odds:[15,45,40]},
  {name:'Rainbow',price:money(0,20),odds:[0,35,65]},
]
export const rarePets=[{species:8,price:money(0,14)},{species:9,price:money(0,16)},{species:10,price:money(0,18)}]
export const victoryPets=[{wins:3,species:11},{wins:6,species:9},{wins:9,species:10}]
export const decorations=[
  {name:'Tiny bed',icon:'🛏️',price:money(),action:'Taking a nap'},
  {name:'Playground slide',icon:'🛝',price:money(55),action:'Going down the slide'},
  {name:'Swimming pool',icon:'🏊',price:money(75),action:'Splashing around'},
  {name:'Garden treehouse',icon:'🌳',price:money(85),action:'Climbing the treehouse'},
  {name:'Stuffed toy',icon:'🧸',price:money(),action:'Playing with a toy'},
  {name:'Floating rainbow cloud',icon:'🌈',price:money(95),action:'Floating on a cloud'},
] as const
export const petColors=['Natural','Peach','Mint','Lavender','Blue']
export const petFilters=['none','sepia(.45) saturate(1.6)','hue-rotate(75deg)','hue-rotate(215deg)','hue-rotate(145deg)']
export const petAccessoryIcons=['','🎀','👑','👓']
export const petAccessories=['None','Bow','Crown','Glasses']
export const petAnimations=['Bounce','Wiggle','Spin']
export const care=['Feeding','Bubble bath','Cuddling','Playing','Bedtime','Birthday party']
export const tapsToHatch=10
export type Area='indoor'|'outdoor'
export type Spot={area:Area;x:number;y:number}
export type Pet={id:string;species:number;personality:number;name:string;color:number;accessory:number;animation:number;equipped:boolean;spot?:Spot}
export type Egg={id:string;tier:number;species:number;taps:number;hatched?:boolean}
export type Decoration=Spot & {kind:number}
export type PetData={individuals:Record<string,Pet>;eggs:Record<string,Egg>;layout:Record<string,Decoration>}
export const newPetData=():PetData=>({individuals:{},eggs:{},layout:{}})
export function petSeed(id:string) {return [...id].reduce((hash,letter)=>Math.imul(hash^letter.charCodeAt(0),16777619),2166136261)}
export function grantPet(data:PetData,id:string,kind:number) {
  return data.individuals[id]??= {id,species:kind,name:species[kind][0],personality:Math.floor(random(petSeed(id))()*personalities.length),color:0,accessory:0,animation:0,equipped:false}
}
export function grantEgg(data:PetData,id:string,tier:number,seed:number) {
  const roll=random(seed)
  let remaining=roll()*100
  const rarity=eggs[tier].odds.findIndex(chance=>(remaining-=chance)<0)
  return data.eggs[id]??={id,tier,species:rarity*4+Math.floor(roll()*4),taps:0}
}
export function tapEgg(data:PetData,id:string) {
  const egg=data.eggs[id]
  if(!egg||egg.hatched) return
  egg.taps++
  if(egg.taps<tapsToHatch) return
  egg.hatched=true
  return grantPet(data,'egg/'+id,egg.species)
}
export function grantPetVictories(data:PetData,wins:number) {
  for(const award of victoryPets) if(wins>=award.wins) grantPet(data,'victory/'+award.wins,award.species)
}
export const boundedSpot=(area:Area,x:number,y:number):Spot=>({area,x:Math.max(.07,Math.min(.93,x)),y:Math.max(.16,Math.min(.86,y))})
export function placeDecoration(data:PetData,id:string,kind:number,spot:Spot) {
  if(!decorations[kind]) return false
  data.layout[id]={...boundedSpot(spot.area,spot.x,spot.y),kind}
  return true
}
export function petPosition(pet:Pet,seconds:number,area:Area):Spot {
  const seed=petSeed(pet.id)>>>0
  const home=pet.spot??boundedSpot(area,.16+(seed%77)/110,.31+((seed>>>8)%51)/107)
  const phase=seconds*(.45+pet.personality*.06)+(seed%59)
  return boundedSpot(area,home.x+.075*Math.sin(phase),home.y+.043*Math.cos(phase*.73))
}
