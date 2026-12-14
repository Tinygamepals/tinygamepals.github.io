import {petAccessoryIcons,petFilters,species,type Pet} from './pets'
import {drawWearables} from './wearables'
import type {Outfit} from './costumes'
import {paintPlatform,paintScenery} from './scenery'
import {paintFall} from './fall-effects'
import {hasEffect} from './effects'
import type {Equipment} from './catalog'
import {accessory,jumpEffect} from './cosmetics'
import {fitRivalFrame} from './rival-art'
import {platformAt,type Race} from './race'
import {tuning} from './config'
function oval(ctx:CanvasRenderingContext2D,x:number,y:number,rx:number,ry:number,color:string) {
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI);ctx.fillStyle=color;ctx.fill()
}
export class RaceView {
  private fall?:{race:Race;count:number;started:number}
  private last?:{race:Race;tick:number;previous:number[];current:number[];previousY:number[];currentY:number[]}
  constructor(readonly canvas:HTMLCanvasElement,private rivals:HTMLCanvasElement[],private equipment:Equipment={},private outfit?:Outfit,private companions:readonly Pet[]=[]) {}
  render(race:Race,sprite:HTMLCanvasElement,interpolation=1) {
    const ctx=this.canvas.getContext('2d')!, {clientWidth:w,clientHeight:h}=this.canvas
    if(!w||!h) return
    const dpr=Math.min(devicePixelRatio,2)
    if(this.canvas.width!==Math.round(w*dpr)||this.canvas.height!==Math.round(h*dpr)) {
      this.canvas.width=Math.round(w*dpr);this.canvas.height=Math.round(h*dpr)
    }
    ctx.setTransform(dpr,0,0,dpr,0,0)
    const player=race.racers[0]
    const zoom=Math.min(1.22,w*.77/(tuning.speed*tuning.lookAhead),h/350)
    const tick=Math.round(race.time*tuning.hz)
    const current=race.racers.map(r=>r.x), currentY=race.racers.map(r=>r.y)
    if(this.last?.race!==race||this.last.tick!==tick||Math.abs(this.last.current[0]-current[0])>1) {
      const before=this.last?.race===race&&this.last.tick===tick-1?this.last:undefined
      this.last={race,tick,current,currentY,previous:before?.current??current,previousY:before?.currentY??currentY}
    }
    const {previous,previousY}=this.last
    const xAt=(id:number)=>Math.abs(current[id]-previous[id])>35?current[id]:previous[id]+(current[id]-previous[id])*interpolation
    const yAt=(id:number)=>Math.abs(currentY[id]-previousY[id])>40?currentY[id]:previousY[id]+(currentY[id]-previousY[id])*interpolation
    const camera=xAt(0)-w*.22/zoom
    const screen=(world:number)=>(world-camera)*zoom
    const base=h*.71
    const world=race.track.world
    paintScenery(ctx,world,w,h,camera,race.time,this.equipment.Backgrounds==='sunset')
    ctx.save();ctx.translate(-camera*zoom,base);ctx.scale(zoom,zoom)
    for(let i=0;i<race.track.ground.length;i++) {
      const {start,end,top}=race.track.ground[i]
      if(screen(end)<-20||screen(start)>w+20) continue
      paintPlatform(ctx,world,start,end,top,i)
    }
    for(const p of race.track.pickups) {
      if(race.picked.has(p.id)||screen(p.x)<-20||screen(p.x)>w+20) continue
      if(p.kind==='box') {
        ctx.fillStyle='#9e68c7'
        ctx.fillRect(p.x-10,-p.y-10,20,19)
        ctx.strokeStyle='#53366d'
        ctx.lineWidth=1.5
        ctx.strokeRect(p.x-10,-p.y-10,20,19)
        ctx.fillStyle='#fff3b8'
        ctx.font='bold 13px system-ui'
        ctx.textAlign='center'
        ctx.fillText('?',p.x,-p.y+4)
      } else if(p.kind==='egg') {
        oval(ctx,p.x,-p.y,10,13,'#a54877')
        oval(ctx,p.x,-p.y-1,8,11,'#ffd6a3')
        oval(ctx,p.x-3,-p.y+2,2,2,'#b16dc8')
        oval(ctx,p.x+3,-p.y-4,2,2,'#b16dc8')
      } else if(p.kind==='coins') {
        oval(ctx,p.x,-p.y,8,9,'#c88632');oval(ctx,p.x,-p.y-1,7,8,'#ffd261')
        ctx.fillStyle='#a7642e';ctx.fillRect(p.x-1,-p.y-5,2,8)
      } else {
        ctx.fillStyle='#5f56ad';ctx.beginPath();ctx.moveTo(p.x,-p.y-12);ctx.lineTo(p.x+10,-p.y);ctx.lineTo(p.x,-p.y+11);ctx.lineTo(p.x-10,-p.y);ctx.closePath();ctx.fill()
        oval(ctx,p.x-2,-p.y-3,3,3,'#dfccff')
      }
    }
    for(const peel of race.effects.peels) if(screen(peel.x)>=-20&&screen(peel.x)<=w+20) {
      ctx.fillStyle='#f3c74f'
      ctx.strokeStyle='#8d642e'
      ctx.lineWidth=1.2
      ctx.beginPath()
      const top=race.track.ground[platformAt(race.track,peel.x)]?.top??0
      ctx.moveTo(peel.x-9,-3-top)
      ctx.quadraticCurveTo(peel.x-4,-5-top,peel.x,-13-top)
      ctx.quadraticCurveTo(peel.x+6,-6-top,peel.x+10,-3-top)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }
    const finish=race.track.finish
    if(screen(finish)>-100&&screen(finish)<w+100) {
      ctx.fillStyle='#44374a';ctx.fillRect(finish,-114-race.track.finishTop,6,114)
      for(let i=0;i<6;i++) for(let j=0;j<3;j++) {
        ctx.fillStyle=(i+j)%2?'#44374a':'#fff9e7';ctx.fillRect(finish+6+i*10,-114-race.track.finishTop+j*10,10,10)
      }
    }
    const visible=race.racers.slice(1).filter(r=>!r.fellUntil&&screen(xAt(r.id))>-48&&screen(xAt(r.id))<w+48)
    // Limit crowding while keeping all racers in the simulation.
    const lanes=new Map<number,number[]>()
    for(const r of visible) {
      const lane=r.id%4, occupied=lanes.get(lane)??[]
      const x=xAt(r.id)
      if(occupied.some(other=>Math.abs(other-x)<24)) continue
      occupied.push(x);lanes.set(lane,occupied)
      const footY=-yAt(r.id)-13-lane*12
      const stride=r.grounded?Math.sin(race.time*18+r.id):0
      const image=this.rivals[r.look]
      const {width:rw,height:rh}=fitRivalFrame(image.width,image.height)
      const hop=Math.max(0,stride)*2
      const frozen=(race.effects.frozen[r.id]??0)>race.time
      const slowed=(race.effects.slowed[r.id]??0)>race.time
      if(frozen) oval(ctx,x,footY-rh*.48-hop,rw*.56+4,rh*.54+3,'#b8e3ff80')
      else if(slowed) oval(ctx,x,footY-rh*.48-hop,rw*.54+4,rh*.52+3,'#ffe28480')
      if(race.rivalPowers[r.id]?.effect.shield) oval(ctx,x,footY-rh*.48-hop,rw*.54+4,rh*.52+3,'#e7f6ff88')
      // Preserve each kid-drawn rival's aspect ratio and align its lowest visible pixels (feet) to footY without stretching.
      ctx.drawImage(image,x-rw/2+stride,footY-rh-hop,rw,rh)
      if(frozen||slowed) {
        ctx.save()
        ctx.fillStyle=frozen?'#3c6089':'#8d5c28'
        ctx.font='bold 11px system-ui'
        ctx.textAlign='center'
        ctx.fillText(frozen?'*':'~',x,footY-rh-hop-3)
        ctx.restore()
      }
    }
    if(race.phase==='fallen') {
      if(this.fall?.race!==race||this.fall.count!==race.falls) this.fall={race,count:race.falls,started:race.time}
      paintFall(ctx,world,sprite,player.x,37,race.time-this.fall.started)
    } else {
      const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
      const size=Math.max(48,30/zoom)
      const scale=size/Math.max(sprite.width,sprite.height), sw=sprite.width*scale, sh=sprite.height*scale
      const x=xAt(0),y=-yAt(0)
      const cid=race.costumeId
      const costumeActive=race.costumeActiveUntil>race.time
      const actAge=race.time-race.costumeActivatedAt
      const trigAge=race.time-race.costumeTriggeredAt
      if(player.grounded) oval(ctx,x,y+2,19,5,'#21354744')
      // Give very light drawings a backdrop without altering their exported pixels.
      oval(ctx,x,y-sh/2,Math.max(sw/2+3,6),Math.max(sh/2+3,6),'#fff9e4aa')
      if(race.effects.shield||hasEffect(race.effects,'star',race.time)||hasEffect(race.effects,'magnet',race.time)) {
        const star=hasEffect(race.effects,'star',race.time)
        oval(ctx,x,y-sh*.49,Math.max(sw/2+8,14),Math.max(sh/2+7,14),star?'#fff1a9a0':'#c0e9ffb3')
      }
      if(costumeActive&&(cid==='superhero'||cid==='taco')) {
        ctx.save()
        const colors=cid==='superhero'?['#e35d68','#f8cc58','#568de2']:['#f59f47','#f8d153','#7ecb8f']
        for(let i=0;i<3;i++) {
          const offset=reduced?0:((race.time*55+i*7)%14)
          ctx.strokeStyle=colors[i]
          ctx.lineWidth=3.2
          ctx.lineCap='round'
          ctx.globalAlpha=.85-i*.15
          const sy=y-sh*(.28+i*.22)
          ctx.beginPath()
          ctx.moveTo(x-sw*.45-offset,sy)
          ctx.lineTo(x-sw*.45-26-offset,sy)
          ctx.stroke()
        }
        ctx.restore()
      }
      if(cid==='astronaut'&&!player.grounded) {
        ctx.save()
        ctx.strokeStyle='#9fdaf0'
        ctx.lineWidth=2
        ctx.globalAlpha=reduced?.7:.55+.25*Math.sin(race.time*8)
        ctx.beginPath()
        ctx.ellipse(x,y+5,sw*.42,5,0,0,Math.PI*2)
        ctx.stroke()
        ctx.restore()
      }
      if((cid==='princess'||cid==='unicorn')&&trigAge>=0&&trigAge<.55) {
        ctx.save()
        ctx.fillStyle=cid==='princess'?'#ffd263':'#d6a8f5'
        ctx.globalAlpha=1-trigAge/.55
        for(let i=0;i<4;i++) {
          const angle=i*1.57+(reduced?0:trigAge*4)
          const sx=x+Math.cos(angle)*(sw*.55+trigAge*14), sy=y-sh*.5+Math.sin(angle)*(sh*.5+trigAge*10)
          ctx.beginPath();ctx.arc(sx,sy,3.2,0,Math.PI*2);ctx.fill()
        }
        ctx.restore()
      }
      if(cid==='donut'&&trigAge>=0&&trigAge<.45) {
        ctx.save()
        ctx.strokeStyle='#ec87ae'
        ctx.lineWidth=2.4
        ctx.globalAlpha=1-trigAge/.45
        ctx.beginPath();ctx.ellipse(x,y+2,reduced?20:16+trigAge*24,reduced?7:6+trigAge*7,0,0,Math.PI*2);ctx.stroke()
        ctx.restore()
      }
      if(cid==='ninja'&&trigAge>=0&&trigAge<.4) {
        ctx.save()
        ctx.strokeStyle='#5a4577'
        ctx.lineWidth=2.5
        ctx.globalAlpha=1-trigAge/.4
        ctx.beginPath();ctx.arc(x,y-sh*.2,sw*.48,Math.PI*.15,Math.PI*.85);ctx.stroke()
        ctx.restore()
      }
      if(cid==='banana'&&actAge>=0&&actAge<.7) {
        ctx.save()
        ctx.strokeStyle='#f5cf47'
        ctx.lineWidth=2.2
        ctx.globalAlpha=1-actAge/.7
        ctx.beginPath();ctx.arc(x-sw*.55,y-6,reduced?12:6+actAge*16,0,Math.PI*2);ctx.stroke()
        ctx.restore()
      }
      jumpEffect(ctx,this.equipment['Jump effects'],x,y-sh*.35,race.time-player.lastTap)
      const parade=x-Math.max(sw*.5+21,38)
      ctx.save()
      ctx.textAlign='center'
      for(let index=0;index<Math.min(3,this.companions.length);index++) {
        const companion=this.companions[index], px=parade-index*23
        const py=y-16-Math.abs(Math.sin(race.time*5+index))*5
        ctx.font='16px system-ui'
        ctx.filter=petFilters[companion.color]
        ctx.fillText(species[companion.species][1],px,py)
        ctx.filter='none'
        ctx.font='9px system-ui'
        ctx.fillText(petAccessoryIcons[companion.accessory],px,py-10)
      }
      if(this.companions.length>3) {
        ctx.font='bold 11px system-ui'
        ctx.fillStyle='#2d304c'
        ctx.fillText('+'+(this.companions.length-3),parade-67,y-17)
      }
      ctx.restore()
      const frame={x:x-sw/2,y:y-sh,width:sw,height:sh}
      const ghosted=costumeActive&&cid==='ghost'
      if(ghosted) {
        oval(ctx,x-sw*.35,y-sh*.45,sw*.42,sh*.4,'#e4dcff75')
        ctx.save()
        ctx.globalAlpha=reduced?.58:.5+.08*Math.sin(race.time*12)
      }
      drawWearables(ctx,this.outfit,frame,true)
      ctx.drawImage(sprite,frame.x,frame.y,sw,sh)
      drawWearables(ctx,this.outfit,frame)
      if(!this.outfit?.pieces.head&&!this.outfit?.pieces.face) accessory(ctx,this.equipment.Accessories,x,y-sh,Math.max(.55,Math.min(1.05,sw/35)))
      if(ghosted) ctx.restore()
      if(costumeActive&&cid==='mummy') {
        ctx.save()
        ctx.strokeStyle='#8c7450'
        ctx.fillStyle='#f3e4c3cc'
        ctx.lineWidth=1.4
        for(const [ry,rot] of [[.34,-.22],[.58,.2],[.78,-.16]] as const) {
          ctx.save()
          ctx.translate(x,y-sh*ry)
          ctx.rotate(rot)
          ctx.beginPath();ctx.roundRect(-sw*.48,-3.5,sw*.96,7,3);ctx.fill();ctx.stroke()
          ctx.restore()
        }
        ctx.restore()
      }
      if(cid==='dinosaur'&&actAge>=0&&actAge<1.1) {
        ctx.save()
        ctx.strokeStyle='#5aa878'
        ctx.lineWidth=2.5
        ctx.globalAlpha=1-actAge/1.1
        for(let wave=0;wave<2;wave++) {
          const r=12+(reduced?wave*14:actAge*28+wave*11)
          ctx.beginPath();ctx.arc(x+sw*.45,y-sh*.55,r,-.55,.55);ctx.stroke()
        }
        ctx.fillStyle='#2b533b'
        ctx.font='bold 12px system-ui'
        ctx.fillText('ROAR!',x+sw*.55,y-sh*.78)
        ctx.restore()
      }
      if(cid==='clown'&&actAge>=0&&actAge<1) {
        ctx.save()
        ctx.strokeStyle='#ef657b'
        ctx.lineWidth=2.2
        ctx.globalAlpha=1-actAge
        const r=8+(reduced?10:actAge*22)
        ctx.beginPath();ctx.arc(x+sw*.52,y-sh*.55,r,0,Math.PI*2);ctx.stroke()
        ctx.fillStyle='#a8384d'
        ctx.font='bold 12px system-ui'
        ctx.fillText('HONK!',x+sw*.55,y-sh*.78)
        ctx.restore()
      }
      if(cid==='crazy-hair'&&actAge>=0&&actAge<1) {
        ctx.save()
        ctx.strokeStyle='#b478df'
        ctx.lineWidth=2.4
        ctx.globalAlpha=1-actAge
        for(let ray=0;ray<5;ray++) {
          const ang=-Math.PI*.85+ray*.42+(reduced?0:Math.sin(race.time*24+ray)*.12)
          const r1=sw*.48, r2=r1+12+(reduced?0:4)
          ctx.beginPath()
          ctx.moveTo(x+Math.cos(ang)*r1,y-sh*.62+Math.sin(ang)*r1)
          ctx.lineTo(x+Math.cos(ang)*r2,y-sh*.62+Math.sin(ang)*r2)
          ctx.stroke()
        }
        ctx.fillStyle='#6d3e94'
        ctx.font='bold 12px system-ui'
        ctx.fillText('BOING!',x+sw*.5,y-sh*.85)
        ctx.restore()
      }
      const labelScale=Math.max(1,.73/zoom)
      ctx.save();ctx.translate(x,y-sh-(this.equipment.Accessories==='crown'?28:14)*labelScale);ctx.scale(labelScale,labelScale)
      ctx.fillStyle='#2d304c';ctx.beginPath();ctx.roundRect(-21,-13,42,20,7);ctx.fill()
      ctx.fillStyle='#fffbed';ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.fillText('YOU',0,1);ctx.restore()
    }
    ctx.restore()
  }
}
