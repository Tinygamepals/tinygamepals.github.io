import {effectTuning as c,powers,type Power} from './catalog'

export type PowerSlot={power:Power;source:'owned'|'box'}
export type Effects={
  shield:boolean
  timers:Partial<Record<Power,number>>
  slowed:Record<number,number>
  frozen:Record<number,number>
  peels:{x:number;expires:number}[]
  pendingPeel?:number
}
export const createEffects=():Effects=>({shield:false,timers:{},slowed:{},frozen:{},peels:[]})
export const hasEffect=(effects:Effects,power:Power,time:number)=>(effects.timers[power]??0)>time
export function applyEffect(effects:Effects,power:Power,time:number,x:number,
  rivals:{id:number;x:number;finish:number}[],peelX?:number) {
  if(power==='shield') {effects.shield=true;return}
  const expires=time+powers[power].duration
  if(power==='banana') {
    if(peelX===undefined) effects.pendingPeel=expires
    else effects.peels.push({x:peelX,expires})
  } else effects.timers[power]=expires
  if(power==='freeze') {
    for(const rival of rivals) if(!Number.isFinite(rival.finish)&&Math.abs(x-rival.x)<=c.freezeRadius) {
      effects.frozen[rival.id]=expires
    }
  }
}
export function speedFactor(effects:Effects,id:number,time:number) {
  const boost=id===0&&hasEffect(effects,'rocket',time)?c.rocketSpeed:1
  if(id===0&&hasEffect(effects,'star',time)) return boost
  if((effects.slowed[id]??0)>time) return boost*c.bananaSpeed
  return (effects.frozen[id]??0)>time?boost*c.freezeSpeed:boost
}
export function takeFallProtection(effects:Effects,time:number) {
  if(hasEffect(effects,'star',time)) return true
  if(!effects.shield) return false
  effects.shield=false
  return true
}
export function advancePeels(effects:Effects,time:number,position:number|undefined,rivals:{id:number;x:number;y:number;previousX:number;finish:number}[]) {
  if(effects.pendingPeel!==undefined) {
    if(effects.pendingPeel<=time) delete effects.pendingPeel
    else if(position!==undefined) {
      effects.peels.push({x:position,expires:effects.pendingPeel})
      delete effects.pendingPeel
    }
  }
  effects.peels=effects.peels.filter(peel=>{
    if(peel.expires<=time) return false
    const rival=rivals.filter(entry=>!Number.isFinite(entry.finish)&&entry.y<=8&&entry.y>=-2&&
      entry.previousX<=peel.x+c.bananaContact&&entry.x>=peel.x-c.bananaContact)
      .sort((a,b)=>b.previousX-a.previousX||a.id-b.id)[0]
    if(!rival) return true
    effects.slowed[rival.id]=time+c.bananaSlowSeconds
    return false
  })
}
