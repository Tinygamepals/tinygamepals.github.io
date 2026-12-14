import {costumeFeedbackText} from './cosmetics'
import {costumeById,costumeCooldown,type CostumeId} from './costumes'
import {defaultWorld,worlds,type World,type WorldId} from './worlds'
import {type Difficulty, money, random, tuning as c} from './config'
import {effectTuning as perks,eligiblePowers,progressionTier,type Power} from './catalog'
import {advancePeels,applyEffect,createEffects,hasEffect,speedFactor,takeFallProtection,type Effects,type PowerSlot} from './effects'
import {rivalNames,selectRivals} from './rivals'

export const dt=1/c.hz
export type Platform={start:number;end:number;top:number}
export type Pickup={id:number;x:number;y:number;kind:'coins'|'gems'|'box'|'egg'}
export type Track={ground:Platform[];pickups:Pickup[];finish:number;world:WorldId;finishTop:number}
export type Phase='countdown'|'running'|'fallen'|'finished'
export function makeTrack(seed:number,difficulty:Difficulty,tier=0,world:WorldId=defaultWorld):Track {
  const rng=random(seed), d=c.difficulty[difficulty]
  const definition:World=worlds[world]
  const {patterns:templates,heights,runout,widths=[1]}=definition
  const ground:Platform[]=[{start:-500,end:Math.ceil(c.safeSeconds*c.speed)+c.track.initialBuffer,top:0}]
  let previous=-1
  while(ground.at(-1)!.end<d.length+c.track.finishMinRunout) {
    const template=(previous+1+Math.floor(rng()*(templates.length-1)))%templates.length
    previous=template
    for(const proportion of templates[template]) {
      const prior=ground.at(-1)!
      const progress=Math.min(1,prior.end/c.track.earlyRamp)
      const gap=Math.min(d.maxGap,d.minGap+(d.maxGap-d.minGap)*proportion*progress*(1+tier*perks.progressionGap))
      const start=prior.end+gap
      if(prior.end>d.length-c.track.finishApproach) {
        prior.end=Math.max(d.length+c.track.finishPadding,prior.end)
        break
      }
      ground.push({start,end:start+d.minGround+(c.track.platformExtra+rng()*c.track.platformVariance)*runout*widths[ground.length%widths.length],top:heights[ground.length%heights.length]})
    }
  }
  const pickups:Pickup[]=[]
  for(let i=0;i<c.track.pickups;i++) {
    const p=ground[1+Math.floor(i*(ground.length-2)/c.track.pickups)]
    const fraction=i%3===0?.24:i%3===1?.49:.73
    pickups.push({id:i,x:p.start+(p.end-p.start)*fraction,y:p.top+(i%c.track.gemEvery===4?62:i%3===1?50:17),kind:i%c.track.gemEvery===4?'gems':'coins'})
  }
  return {ground,pickups,finish:d.length,world,finishTop:ground.find(p=>p.start<=d.length&&p.end>=d.length)!.top}
}
export type Racer={id:number;name:string;look:number;x:number;y:number;vy:number;speed:number;grounded:boolean;safe:number;lastTap:number;airBase:number;protection:number;fellUntil:number;finish:number;lead:number;mistake:number;ignored:number}
export function makeRace(seed:number,difficulty:Difficulty,wins=0,loadout:readonly (Power|null)[]=[],world:WorldId=defaultWorld,costumeId?:CostumeId) {
  const rng=random(seed^0x683beda1), [min,max]=c.difficulty[difficulty].ai
  const tier=progressionTier(wins)
  const looks=selectRivals(seed,19)
  const racers=Array.from({length:20},(_,id):Racer=>({
    id,name:id?rivalNames[looks[id-1]]:'You',look:id?looks[id-1]:-1,x:c.track.startX,y:0,vy:0,speed:id?c.speed*(min+rng()*(max-min))*(1+tier*perks.progressionAi):c.speed,
    grounded:true,safe:0,lastTap:-Infinity,airBase:0,protection:0,fellUntil:0,finish:Infinity,
    lead:id?c.rivals.minLead+rng()*c.rivals.leadVariance:0,mistake:id?c.rivals.mistakes[difficulty]:0,ignored:-1,
  }))
  const track=makeTrack(seed,difficulty,tier,world)
  const pool=eligiblePowers(wins)
  const mystery=random(seed^0x1352aa19)
  const boxRewards:Record<number,Power>={}
  for(let i=0;i<perks.mysteryBoxes;i++) {
    const index=Math.floor((i+1)*(track.ground.length-1)/(perks.mysteryBoxes+1))
    const {start,end,top}=track.ground[index]
    const id=c.track.pickups+i
    track.pickups.push({id,kind:'box',x:start+(end-start)*(.25+mystery()*.5),y:top+28})
    boxRewards[id]=pool[Math.floor(mystery()*pool.length)]
  }
  const eggRng=random(seed^0x84b02999)
  const eggPlatform=track.ground[Math.floor(track.ground.length*(.35+eggRng()*.32))]
  track.pickups.push({id:c.track.pickups+perks.mysteryBoxes,kind:'egg',x:(eggPlatform.start+eggPlatform.end)/2,y:eggPlatform.top+66})
  const eggTier=eggRng()<.22?1:0
  const rivalPowerRng=random(seed^0x2f65c8ee)
  const rivalPowers:Record<number,{ready:boolean;effect:Effects}>={}
  for(const rival of racers.slice(1)) if(rivalPowerRng()<perks.rivalShieldChance) {
    rivalPowers[rival.id]={ready:true,effect:createEffects()}
  }
  const slots:(PowerSlot|null)[]=[0,1].map(i=>loadout[i]?{power:loadout[i]!,source:'owned'}:null)
  const costume=costumeId?costumeById(costumeId).ability:undefined
  return {eggTier,eggCollected:false,seed,difficulty,track,racers,costumeId,costume,costumeReady:0,costumeActiveUntil:0,costumeActivatedAt:-Infinity,costumeTriggeredAt:-Infinity,slots,boxRewards,rivalPowers,effects:createEffects(),feedback:'',feedbackUntil:0,tick:0,time:0,phase:'countdown' as Phase,paused:false,queued:false,picked:new Set<number>(),loot:money(),falls:0,rescues:0,rng}
}
export type Race=ReturnType<typeof makeRace>
export function jump(race:Race) {
  if(race.phase==='running'&&!race.paused) race.queued=true
}
function announce(race:Race,message:string) {
  race.feedback=message
  race.feedbackUntil=race.time+2.6
}
function peelPosition(racer:Racer,track:Track) {
  const x=racer.x-26
  const ground=track.ground[racer.safe]
  return racer.grounded&&x>=ground.start&&x<=ground.end?x:undefined
}
export function activatePower(race:Race,index:number) {
  const slot=race.slots[index]
  if(!slot||race.paused||race.phase!=='running') return false
  const player=race.racers[0]
  race.slots[index]=null
  applyEffect(race.effects,slot.power,race.time,player.x,race.racers.slice(1),peelPosition(player,race.track))
  if(slot.power==='rocket'&&!player.grounded&&player.y<1) {
    player.y=1
    player.vy=0
  }
  return true
}
export function collectBox(race:Race,id:number) {
  if(race.picked.has(id)||!Object.hasOwn(race.boxRewards,id)) return false
  race.picked.add(id)
  const index=race.slots.indexOf(null)
  if(index<0) {
    race.loot.coins+=perks.mysteryOverflow
    announce(race,`Mystery box · +${perks.mysteryOverflow} coins`)
  } else {
    race.slots[index]={power:race.boxRewards[id],source:'box'}
    announce(race,'Mystery power ready!')
  }
  return true
}
export function activateCostume(race:Race) {
  const ability=race.costume
  if(!ability?.seconds||race.phase!=='running'||race.paused||race.time<race.costumeReady) return false
  const player=race.racers[0]
  if(ability.effect==='speed') {
    race.effects.costumeBoost={until:race.time+ability.seconds,factor:ability.amount??1}
  } else if(ability.effect==='banana'||ability.effect==='freeze'||ability.effect==='star') {
    applyEffect(race.effects,ability.effect,race.time,player.x,race.racers.slice(1),peelPosition(player,race.track),ability)
  } else return false
  race.costumeActiveUntil=race.time+ability.seconds
  race.costumeActivatedAt=race.time
  race.costumeReady=race.time+costumeCooldown
  if(race.costumeId) announce(race,costumeFeedbackText[race.costumeId])
  return true
}

function takeOff(r:Racer,time:number,multiplier=1) {
  if(r.id!==0 && time-r.lastTap+1e-8<c.rivals.tapSeconds) return
  if(r.grounded) r.airBase=r.y
  r.lastTap=time
  r.grounded=false
  r.vy=Math.min(c.maxRiseSpeed,Math.max(r.vy,c.jump*multiplier))
}
export function platformAt(track:Track,x:number) {
  // Ground is ordered and disjoint. Check the next platform as well for the collider edge.
  let low=0, high=track.ground.length
  while(low<high) {
    const mid=(low+high)>>>1
    if(track.ground[mid].end<x-c.width/2) low=mid+1
    else high=mid
  }
  return low<track.ground.length && track.ground[low].start<=x+c.width/2?low:-1
}
export function aiTap(r:Racer,track:Track) {
  const p=track.ground[r.safe], next=track.ground[r.safe+1]
  if(!next) return false
  if(r.grounded) return p.end-r.x<=r.lead
  return r.vy<0 && r.y<45+next.top && r.x+c.width/2<next.start && r.y>=next.top-3
}
function recover(r:Racer,track:Track,protectionUntil:number) {
  const p=track.ground[r.safe]
  r.x=Math.max(p.start+c.hazard.platformInset,p.end-c.hazard.rescueLead)
  r.y=p.top
  r.vy=0
  r.grounded=true
  r.airBase=p.top
  r.protection=protectionUntil
  r.lastTap=-Infinity
  r.fellUntil=0
  r.ignored=-1
}
export function rescue(race:Race) {
  if(race.phase!=='fallen') return false
  recover(race.racers[0],race.track,race.time+c.protection)
  race.rescues++
  race.phase='running'
  return true
}
function advance(r:Racer,race:Race) {
  const {track,time}=race
  const oldX=r.x,oldY=r.y
  const boosting=r.id===0&&hasEffect(race.effects,'rocket',time)
  r.x+=r.speed*speedFactor(race.effects,r.id,time)*(r.grounded||boosting?1:c.airSpeed)*dt
  const bridgeHeight=Math.max(track.ground[r.safe].top,track.ground[r.safe+1]?.top??0)+8
  if(boosting&&platformAt(track,r.x)<0&&r.y<=bridgeHeight) {
    r.grounded=false
    r.y=bridgeHeight
    r.vy=0
    return
  }
  if(r.id===0&&hasEffect(race.effects,'rocket',time-dt)&&!boosting&&platformAt(track,r.x)<0) {
    const next=track.ground[r.safe+1]
    if(next) {
      r.x=next.start+c.hazard.platformInset
      r.safe++
      r.y=next.top
      r.vy=0
      r.grounded=true
    }
  }
  if(r.grounded&&platformAt(track,r.x)!==r.safe) {
    r.grounded=false
    r.airBase=r.y
  }
  if(!r.grounded) {
    const gravity=r.id===0?Math.min(hasEffect(race.effects,'wings',time)?perks.wingsGravity:1,
      race.costume?.effect==='gravity'?race.costume.amount??1:1):1
    r.vy-=c.gravity*dt*gravity
    r.y+=r.vy*dt
    if(r.y>r.airBase+c.maxHeight) {
      r.y=r.airBase+c.maxHeight
      r.vy=Math.min(0,r.vy)
    }
    // Land where the swept feet cross the platform's authored elevation.
    if(r.vy<0&&r.y<oldY) {
      const first=Math.max(0,r.safe)
      for(let index=first;index<track.ground.length;index++) {
        const platform=track.ground[index]
        if(platform.start>r.x+c.width/2) break
        if(oldY<platform.top||r.y>platform.top) continue
        const x=oldX+(r.x-oldX)*(oldY-platform.top)/(oldY-r.y)
        if(x+c.width/2<platform.start||x-c.width/2>platform.end) continue
        r.grounded=true
        r.y=platform.top
        r.vy=0
        r.safe=index
        break
      }
    }
  }
  if(r.grounded) {
    const platform=platformAt(track,r.x)
    if(platform>=0) r.safe=platform
  }
  if(r.y<c.hazard.surface) {
    if(time<r.protection) recover(r,track,r.protection)
    else if(!r.id&&takeFallProtection(race.effects,time)) recover(r,track,time)
    else if(race.rivalPowers[r.id]&&takeFallProtection(race.rivalPowers[r.id].effect,time)) recover(r,track,time)
    else if(r.id) {
      r.fellUntil=time+c.rivals.minRecovery+race.rng()*c.rivals.recoveryVariance
      r.y=c.hazard.surface-4
    } else {
      race.falls++
      race.phase='fallen'
    }
  }
  if(oldX<track.finish&&r.x>=track.finish&&r.y>=track.finishTop-12) {
    r.finish=time-dt+dt*(track.finish-oldX)/(r.x-oldX)
  }
}
export function step(race:Race) {
  if(race.paused||race.phase==='finished') return
  if(race.phase==='countdown') {
    if(++race.tick>=c.countdown*c.hz) race.phase='running'
    return
  }
  const playerWasFallen=race.phase==='fallen'
  const previous=race.effects.peels.length?race.racers.map(racer=>racer.x):null
  race.time+=dt
  for(const r of race.racers) {
    if(Number.isFinite(r.finish)||(!r.id&&playerWasFallen)) continue
    if(r.fellUntil) {
      if(r.fellUntil<=race.time) recover(r,race.track,0)
      continue
    }
    if(!r.id) {
      const effect=race.costume?.effect
      const boost=effect==='jump'||(effect==='bounce'&&r.grounded)?race.costume?.amount??1:1
      if(race.queued) {
        takeOff(r,race.time,boost)
        if(effect==='jump'||effect==='gravity'||(effect==='bounce'&&boost>1)) race.costumeTriggeredAt=race.time
      }
    } else if(aiTap(r,race.track)&&r.ignored!==r.safe) {
      const power=race.rivalPowers[r.id]
      if(r.grounded&&r.safe>=1&&power?.ready) {
        applyEffect(power.effect,'shield',race.time,r.x,[])
        power.ready=false
      }
      if(r.grounded&&race.rng()<r.mistake) r.ignored=r.safe
      else takeOff(r,race.time)
    }
    advance(r,race)
  }
  race.queued=false
  const player=race.racers[0]
  if(race.effects.peels.length||race.effects.pendingPeel!==undefined) {
    advancePeels(race.effects,race.time,playerWasFallen?undefined:peelPosition(player,race.track),
      race.racers.slice(1).map(r=>({
        ...r,y:r.y-(race.track.ground[platformAt(race.track,r.x)]?.top??0),previousX:previous?.[r.id]??r.x,
      })))
  }
  if(race.phase==='running') {
    const magnetic=hasEffect(race.effects,'magnet',race.time)
    const costume=race.costume
    for(const p of race.track.pickups) {
      if(race.picked.has(p.id)) continue
      const x=Math.abs(p.x-player.x), y=Math.abs(p.y-player.y-18)
      if(p.kind==='box') {
        if(x<23&&y<25) collectBox(race,p.id)
      } else if(p.kind==='egg') {
        if(x<23&&y<25) {
          race.picked.add(p.id)
          race.eggCollected=true
          announce(race,'Mystery egg! Finish to bring it home.')
        }
      } else {
        const pulls=costume?.effect===p.kind
        const radius=Math.max(magnetic?perks.magnetRadius:0,pulls?costume.radius??0:0)
        if(!(x<23&&y<25)&&!(radius>0&&x<=radius&&Math.hypot(x,y)<=radius)) continue
        if(pulls) race.costumeTriggeredAt=race.time
        race.picked.add(p.id)
        race.loot[p.kind]+=p.kind==='coins'&&hasEffect(race.effects,'double',race.time)?2:1
      }
    }
  }
  if(Number.isFinite(player.finish)) race.phase='finished'
}
function byFinish(a:Racer,b:Racer) { return a.finish-b.finish||a.id-b.id }
export function rank(race:Race) {
  const p=race.racers[0]
  return 1+race.racers.slice(1).filter(r=>Number.isFinite(p.finish)
    ? byFinish(r,p)<0
    : Number.isFinite(r.finish)||r.x>p.x).length
}
