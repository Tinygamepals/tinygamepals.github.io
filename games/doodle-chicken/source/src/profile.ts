import {decorations,eggs,grantEgg,grantPet,grantPetVictories,newPetData,rarePets,victoryPets,type PetData} from './pets'
import {costumeById,costumeChestTier,costumeIds,costumeItemId,costumeSlots,isCostume,isFootwear,neutralTransform,wearableArt,type CostumeId,type CostumeSlot,type Outfit,type Transform,type WearableId} from './costumes'
import {defaultWorld,isWorld,type WorldId} from './worlds'
import {type Money,money,random,tuning as c} from './config'
import {eligiblePowers,getItem,powers,slotCap,slotPrice,type Equipment,type Power} from './catalog'

export type Drawing={name:string;image:ArrayBuffer|Blob;format?:'rgba'}
export type Chest={id:string;tier:number;reward:Money;powers?:Power[];costume?:CostumeId;claimed:boolean}
export type Result={rank:number;loot:Money;bonus:Money;chest:string;world?:WorldId;victory?:Power;pirateBonus?:number;egg?:string;pet?:number}
type BaseProfile={
  wallet:Money; wins:number; chests:Record<string,Chest>;
  results:Record<string,Result>; rescueIds:Record<string,true>;
  ledger:{id:string;reason:string;delta:Money}[];
}
type LegacyProfile=BaseProfile & {version:1;drawing?:Drawing}
export type Chicken={id:string;drawing?:Drawing;equipment:Equipment;outfit?:Outfit}
export type Profile=BaseProfile & {
  version:2; pets:PetData; chickens:Record<string,Chicken>; activeChicken:string; slots:number; selectedWorld?:WorldId;
  inventory:Record<string,number>; purchases:Record<string,true>; powerUses:Record<string,true>;
}
export function fresh():Profile {
  return {version:2,pets:newPetData(),wallet:{...c.initial},wins:0,chests:{},results:{},rescueIds:{},ledger:[],
    chickens:{starter:{id:'starter',equipment:{}}},activeChicken:'starter',slots:1,
    inventory:{'tropical-island':1},purchases:{},powerUses:{}}
}
function validDrawing(d:Drawing|undefined) {
  return !d||(typeof d.name==='string'&&(d.image instanceof ArrayBuffer||d.image instanceof Blob))
}
export function valid(p:unknown):p is Profile|LegacyProfile {
  if(!p||typeof p!=='object') return false
  const v=p as Profile|LegacyProfile
  if(![v.wallet?.coins,v.wallet?.gems,v.wins].every(n=>Number.isSafeInteger(n)&&n>=0)
      ||!v.chests||!v.results||!v.rescueIds||!Array.isArray(v.ledger)) return false
  if(v.version===1) return validDrawing(v.drawing)
  return v.version===2 && Number.isInteger(v.slots)&&v.slots>=1&&
    !!v.chickens&&Object.hasOwn(v.chickens,v.activeChicken)&&
    Object.entries(v.chickens).every(([id,chicken])=>chicken?.id===id&&!!chicken.equipment&&validDrawing(chicken.drawing))&&
    !!v.inventory&&!!v.purchases&&!!v.powerUses
}
export function migrate(p:Profile|LegacyProfile):Profile {
  if(p.version===2) {
    if(!p.pets) {
      p.pets=newPetData()
      for(const [id,kind] of [['tiny-kitten',0],['baby-dragon',8]] as const) if(p.inventory[id]) {
        grantPet(p.pets,'legacy/'+id,kind).equipped=Object.values(p.chickens).some(chicken=>chicken.equipment.Pets===id)
      }
    }
    grantPetVictories(p.pets,p.wins)
    grantVictoryCostumes(p)
    return p
  }
  const {drawing,...base}=p
  const next={...fresh(),...base,version:2 as const}
  next.chickens.starter.drawing=drawing
  grantPetVictories(next.pets,next.wins)
  grantVictoryCostumes(next)
  return next
}
function ledger(p:Profile,id:string,reason:string,delta:Money) {
  p.wallet.coins+=delta.coins
  p.wallet.gems+=delta.gems
  p.ledger.push({id,reason,delta})
  if(p.ledger.length>160) p.ledger.shift()
}
export const canAfford=(wallet:Money,price:Money)=>wallet.coins>=price.coins&&wallet.gems>=price.gems
function spend(p:Profile,id:string,price:Money,reason:string) {
  if(!canAfford(p.wallet,price)) return false
  ledger(p,id,reason,money(-price.coins,-price.gems))
  return true
}
export function buyPetItem(p:Profile,category:'egg'|'pet'|'decoration',index:number,request:string) {
  const item=category==='egg'?eggs[index]:category==='pet'?rarePets[index]:decorations[index]
  if(!item) return 'locked'
  if(Object.hasOwn(p.purchases,request)) return 'duplicate'
  const id='decoration/'+index
  if(category==='decoration'&&p.inventory[id]) return 'owned'
  if(!spend(p,request,item.price,category==='egg'?'Mystery egg':category==='pet'?'Pet adoption':'Pet Paradise decoration')) return 'funds'
  p.purchases[request]=true
  if(category==='egg') grantEgg(p.pets,'shop/'+request,index,parseInt(request.slice(0,8),16))
  if(category==='pet') grantPet(p.pets,'shop/'+request,rarePets[index].species)
  if(category==='decoration') grant(p,id)
  return 'ok'
}
export const activeChicken=(p:Profile)=>p.chickens[p.activeChicken]
const grant=(p:Profile,id:string)=>{p.inventory[id]=(p.inventory[id]??0)+1}
export function purchase(p:Profile,id:string,request:string) {
  const item=getItem(id)
  if(!item||(item.power&&powers[item.power].wins>p.wins)||(item.costume&&costumeById(item.costume).source!=='shop')) return 'locked'
  if(Object.hasOwn(p.purchases,request)) return 'duplicate'
  if(!item.power&&p.inventory[id]) return 'owned'
  if(!spend(p,request,item.price,item.name)) return 'funds'
  p.purchases[request]=true
  grant(p,id)
  return 'ok'
}
export function selectedWorld(p:Profile):WorldId {
  return isWorld(p.selectedWorld)&&p.inventory[p.selectedWorld]>0?p.selectedWorld:defaultWorld
}
export function selectWorld(p:Profile,id:WorldId) {
  if(id!==defaultWorld&&!(p.inventory[id]>0)) return false
  p.selectedWorld=id
  return true
}
export function buySlot(p:Profile,expected:number) {
  if(p.slots!==expected||p.slots>=slotCap) return false
  if(!spend(p,'slot/'+(expected+1),slotPrice(expected),'Chicken slot')) return false
  p.slots++
  return true
}
export function equip(p:Profile,chicken:string,id:string) {
  const item=getItem(id), target=p.chickens[chicken]
  if(!target||!item||item.category==='Power-ups'||item.category==='Tracks'||item.category==='Costumes'||!p.inventory[id]) return false
  if(target.equipment[item.category]===id) delete target.equipment[item.category]
  else target.equipment[item.category]=id
  return true
}
export const ownsCostume=(p:Profile,id:CostumeId)=>p.inventory[costumeItemId(id)]>0
export const ownsWearable=(p:Profile,id:WearableId)=>isFootwear(id)||(isCostume(id)&&ownsCostume(p,id))
function grantVictoryCostumes(p:Profile) {
  for(const id of costumeIds) {
    const costume=costumeById(id)
    if(costume.source==='wins'&&p.wins>=(costume.wins??Infinity)&&!ownsCostume(p,id)) grant(p,costumeItemId(id))
  }
}
export function equippedAbility(p:Profile,chicken=activeChicken(p)):CostumeId|undefined {
  const id=chicken.outfit?.ability
  return isCostume(id)&&ownsCostume(p,id)&&Object.values(chicken.outfit?.pieces??{}).some(piece=>piece.id===id)?id:undefined
}
export function setCostumePiece(p:Profile,chickenId:string,slot:CostumeSlot,id?:WearableId) {
  const chicken=p.chickens[chickenId]
  if(!chicken||!costumeSlots.includes(slot)||(id&&(!ownsWearable(p,id)||!wearableArt(id,slot)))) return false
  const outfit=chicken.outfit??={pieces:{}}
  if(id) outfit.pieces[slot]={id,transform:neutralTransform()}
  else delete outfit.pieces[slot]
  outfit.ability=equippedAbility(p,chicken)
  return true
}
export function equipOutfit(p:Profile,chickenId:string,id:CostumeId) {
  const chicken=p.chickens[chickenId]
  if(!chicken||!ownsCostume(p,id)) return false
  const ability=chicken.outfit?.ability===id?id:undefined
  chicken.outfit={pieces:{},ability}
  for(const slot of costumeSlots) if(costumeById(id).art[slot]) setCostumePiece(p,chickenId,slot,id)
  chicken.outfit.ability=ability
  return true
}
export function chooseCostumeAbility(p:Profile,chickenId:string,id?:CostumeId) {
  const chicken=p.chickens[chickenId]
  if(!chicken?.outfit) return false
  if(id&&(!isCostume(id)||!ownsCostume(p,id)||!Object.values(chicken.outfit.pieces).some(piece=>piece.id===id))) return false
  chicken.outfit.ability=id
  return true
}
export function transformPiece(p:Profile,chickenId:string,slot:CostumeSlot,expected:WearableId,value:Transform) {
  const piece=p.chickens[chickenId]?.outfit?.pieces[slot]
  if(!piece||piece.id!==expected||!Object.values(value).every(Number.isFinite)) return false
  const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n))
  piece.transform={x:clamp(value.x,-50,50),y:clamp(value.y,-50,50),scale:clamp(value.scale,.45,1.8),rotation:clamp(value.rotation,-180,180)}
  return true
}
export function usePower(p:Profile,power:Power,request:string) {
  if(Object.hasOwn(p.powerUses,request)) return true
  const id='power-'+power
  if(!(p.inventory[id]>0)) return false
  p.inventory[id]--
  p.powerUses[request]=true
  return true
}
export function addChicken(p:Profile,id:string,copy?:string) {
  if(Object.hasOwn(p.chickens,id)||Object.keys(p.chickens).length>=p.slots) return false
  const source=copy?p.chickens[copy]:undefined
  p.chickens[id]={id,equipment:{...source?.equipment},drawing:source?.drawing&&structuredClone(source.drawing),outfit:source?.outfit&&structuredClone(source.outfit)}
  p.activeChicken=id
  return true
}
export function deleteChicken(p:Profile,id:string) {
  if(!Object.hasOwn(p.chickens,id)) return
  delete p.chickens[id]
  if(!Object.keys(p.chickens).length) p.chickens.starter={id:'starter',equipment:{}}
  if(p.activeChicken===id) p.activeChicken=Object.keys(p.chickens)[0]
}
export const affordable=(wallet:Money)=>wallet.coins>=c.rescue.coins&&wallet.gems>=c.rescue.gems
export function chargeRescue(p:Profile,id:string) {
  if(Object.hasOwn(p.rescueIds,id)) return true
  if(!affordable(p.wallet)) return false
  p.rescueIds[id]=true
  ledger(p,id,'Rescue',money(-c.rescue.coins,-c.rescue.gems))
  return true
}
export function placement(rank:number) {
  const [,coins,gems]=c.placements.find(([max])=>rank<=max)!
  return money(coins,gems)
}
export function chestTier(rank:number,roll:number) {
  const weights=c.chestWeights[rank===1?0:rank<=3?1:rank<=10?2:3]
  let cumulative=0
  return weights.findIndex(weight=>(cumulative+=weight)>roll*100)
}
export function finish(p:Profile,id:string,rank:number,loot:Money,seed:number,world:WorldId=defaultWorld,treasureRate=0,eggTier?:number) {
  if(Object.hasOwn(p.results,id)) return p.results[id]
  const bonus=placement(rank)
  const pirateBonus=Math.floor(bonus.coins*treasureRate)
  bonus.coins+=pirateBonus
  const tier=chestTier(rank,random(seed^0xc39691aa)())
  const [coins,gems]=c.chestCurrency[tier]
  if(rank===1) {p.wins++;grantVictoryCostumes(p);grantPetVictories(p.pets,p.wins)}
  const pool=eligiblePowers(p.wins)
  const prize=random(seed^0x70cf11eb)
  const pick=()=>pool[Math.floor(prize()*pool.length)]
  const victory=rank===1?pick():undefined
  if(victory) grant(p,'power-'+victory)
  const rewards=Array.from({length:Math.max(0,tier-1)},pick)
  const eligible=costumeIds.filter(id=>costumeById(id).source==='chest'&&!ownsCostume(p,id)&&
    !Object.values(p.chests).some(chest=>chest.costume===id&&!chest.claimed))
  const discovery=tier>=costumeChestTier?eligible[Math.floor(random(seed^0x171b70c3)()*eligible.length)]:undefined
  p.chests[id]={id,tier,reward:money(coins,gems),powers:rewards,costume:discovery,claimed:false}
  ledger(p,id,'Race finish',money(loot.coins+bonus.coins,loot.gems+bonus.gems))
  const pet=rank===1?victoryPets.find(award=>award.wins===p.wins)?.species:undefined
  const egg=eggTier!==undefined?grantEgg(p.pets,'race/'+id,eggTier,seed^0x786e20af).id:undefined
  return p.results[id]={rank,loot:{...loot},bonus,chest:id,victory,pirateBonus:pirateBonus||undefined,world,egg,pet}
}
export function claim(p:Profile,id:string) {
  const chest=Object.hasOwn(p.chests,id)?p.chests[id]:undefined
  if(chest&&!chest.claimed) {
    chest.claimed=true
    ledger(p,id,'Chest claim',chest.reward)
    for(const power of chest.powers??[]) grant(p,'power-'+power)
    if(chest.costume&&!ownsCostume(p,chest.costume)) grant(p,costumeItemId(chest.costume))
  }
  return chest
}
export class ProfileStore {
  private constructor(private db:IDBDatabase) {}
  static open():Promise<ProfileStore> {
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open('doodle-chicken',1)
      req.onupgradeneeded=()=>req.result.createObjectStore('profile')
      req.onsuccess=()=>resolve(new ProfileStore(req.result))
      req.onerror=()=>reject(req.error)
    })
  }
  transact<T>(action:(profile:Profile)=>T):Promise<{profile:Profile;value:T;recovered:boolean}> {
    return new Promise((resolve,reject)=>{
      const tx=this.db.transaction('profile','readwrite')
      const store=tx.objectStore('profile')
      const current=store.get('current')
      const backup=store.get('backup')
      let result:{profile:Profile;value:T;recovered:boolean}
      let failure:unknown
      backup.onsuccess=()=>{
        try {
          const currentValid=valid(current.result)
          const backupValid=valid(backup.result)
          if(!currentValid&&!backupValid&&(current.result!==undefined||backup.result!==undefined)) {
            throw new Error('Your save could not be read. Your stored data has been kept.')
          }
          const source:Profile|LegacyProfile=currentValid?current.result:backupValid?backup.result:fresh()
          const previous=structuredClone(source)
          const p=migrate(source)
          if(source.version===1) store.put(previous,'before-v2')
          const value=action(p)
          result={profile:p,value,recovered:!currentValid&&backupValid}
          store.put(p,'current')
          if(!backupValid||currentValid) store.put(previous,'backup')
        } catch(error) { failure=error;tx.abort() }
      }
      tx.oncomplete=()=>resolve(result)
      tx.onabort=()=>reject(failure??tx.error??new Error('Save interrupted'))
    })
  }
}
