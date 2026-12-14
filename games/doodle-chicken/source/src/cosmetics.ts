import {drawWearables} from './wearables'
import type {CostumeId,Outfit} from './costumes'
import type {Equipment} from './catalog'

function path(ctx:CanvasRenderingContext2D,shape:string,fill:string,stroke='#413248') {
  const drawing=new Path2D(shape)
  ctx.fillStyle=fill
  ctx.strokeStyle=stroke
  ctx.lineWidth=1.4
  ctx.lineJoin='round'
  ctx.fill(drawing)
  ctx.stroke(drawing)
}

export function accessory(ctx:CanvasRenderingContext2D,id:string|undefined,x:number,top:number,scale:number) {
  if(!id) return
  ctx.save()
  ctx.translate(x,top)
  ctx.scale(scale,scale)
  if(id==='crown') path(ctx,'M-12 0 L-14 -15 L-5 -8 L0 -19 L6 -8 L14 -15 L12 0 Z','#ffd45e')
  if(id==='sunglasses') path(ctx,'M-15 3 H-2 L0 5 L2 3 H15 L13 11 H5 L1 7 H-1 L-5 11 H-13 Z','#523978')
  ctx.restore()
}

export function pet(ctx:CanvasRenderingContext2D,id:string|undefined,x:number,y:number,scale:number) {
  if(!id) return
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(scale,scale)
  if(id==='tiny-kitten') path(ctx,'M-11 -2 Q-18 -6 -12 -14 L-12 -21 L-6 -16 L3 -17 L8 -22 L11 -15 Q17 -3 8 -1 Q-2 3 -11 -2Z','#f2aa82')
  if(id==='baby-dragon') path(ctx,'M-14 -2 Q-15 -12 -7 -11 L-12 -21 L-2 -17 L2 -22 L4 -16 Q16 -19 14 -8 Q13 4 -14 -2Z','#87cda0')
  ctx.fillStyle='#413248'
  ctx.fillRect(-3,-12,2,2)
  ctx.fillRect(5,-12,2,2)
  ctx.restore()
}

export function jumpEffect(ctx:CanvasRenderingContext2D,id:string|undefined,x:number,y:number,age:number) {
  if(!id||age<0||age>.48) return
  ctx.save()
  ctx.globalAlpha=(1-age/.48)*.85
  for(let i=0;i<5;i++) {
    const left=x-(i+1)*5-age*42, top=y+(i%3-1)*9+age*15
    if(id==='sparkles') path(ctx,`M${left-4} ${top} l3 -1 1 -4 1 4 3 1 -3 1 -1 4 -1 -4 Z`,'#ffd263','#ac7d35')
    else {
      ctx.strokeStyle='#725aa5'
      ctx.lineWidth=1.4
      ctx.beginPath()
      ctx.arc(left,top,3+i*.7,0,Math.PI*2)
      ctx.stroke()
    }
  }
  ctx.restore()
}

export const costumeFeedbackText:Record<CostumeId,string>={
  princess:'Coin sparkle!',
  superhero:'Hero dash!',
  astronaut:'Moon float!',
  pirate:'Treasure share!',
  unicorn:'Gem glow!',
  ninja:'Sky kick!',
  banana:'Peel dropped!',
  dinosaur:'ROAR!',
  donut:'Sugar bounce!',
  clown:'HONK!',
  taco:'Taco sprint!',
  ghost:'Booo!',
  'crazy-hair':'BOING!',
  mummy:'Wrapped up!',
}

const muteKey='doodle-chicken-muted'
let mutedMemory=false
try {mutedMemory=typeof localStorage!=='undefined'&&localStorage.getItem(muteKey)==='1'} catch {}
export function isMuted() {return mutedMemory}
export function setMuted(muted:boolean) {
  mutedMemory=muted
  try {if(typeof localStorage!=='undefined') localStorage.setItem(muteKey,muted?'1':'0')} catch {}
}

let audio:AudioContext|undefined
export function prepareSound() {
  if(mutedMemory) return
  try {
    const Factory=window.AudioContext??(window as unknown as {webkitAudioContext:typeof AudioContext}).webkitAudioContext
    if(!Factory) return
    audio??=new Factory()
    if(audio.state==='suspended') void audio.resume().catch(()=>undefined)
  } catch { /* Audio is optional on devices without Web Audio. */ }
}

function tone(type:OscillatorType,points:readonly [offset:number,freq:number][],duration:number,volume=.1) {
  if(mutedMemory||!audio||audio.state!=='running') return
  const now=audio.currentTime
  const oscillator=audio.createOscillator(), gain=audio.createGain()
  oscillator.type=type
  oscillator.frequency.setValueAtTime(points[0][1],now)
  for(const [offset,freq] of points.slice(1)) oscillator.frequency.linearRampToValueAtTime(freq,now+offset)
  gain.gain.setValueAtTime(Math.min(.14,volume),now)
  gain.gain.exponentialRampToValueAtTime(.001,now+duration)
  oscillator.connect(gain).connect(audio.destination)
  oscillator.start(now)
  oscillator.stop(now+duration+.01)
}

export function playSound(id:string|undefined) {
  if(mutedMemory||!audio||audio.state!=='running'||!id) return
  const now=audio.currentTime
  const oscillator=audio.createOscillator(), gain=audio.createGain()
  oscillator.type=id==='quack'?'triangle':'sine'
  oscillator.frequency.setValueAtTime(id==='quack'?410:925,now)
  oscillator.frequency.exponentialRampToValueAtTime(id==='quack'?165:480,now+.14)
  gain.gain.setValueAtTime(.12,now)
  gain.gain.exponentialRampToValueAtTime(.001,now+.16)
  oscillator.connect(gain).connect(audio.destination)
  oscillator.start(now)
  oscillator.stop(now+.17)
}

export function playAbilitySound(id:CostumeId|undefined) {
  if(mutedMemory||!id||!audio||audio.state!=='running') return
  switch(id) {
    case 'dinosaur': tone('sawtooth',[[0,190],[.09,130],[.19,155],[.38,72]],.4,.13);break
    case 'clown': tone('square',[[0,310],[.09,450],[.17,330],[.26,260]],.28,.09);break
    case 'crazy-hair': tone('triangle',[[0,250],[.07,690],[.15,210],[.24,560],[.31,740]],.32,.12);break
    case 'superhero': tone('triangle',[[0,330],[.09,520],[.22,880]],.25,.11);break
    case 'taco': tone('triangle',[[0,440],[.08,587],[.17,784]],.22,.1);break
    case 'ghost': tone('sine',[[0,520],[.14,350],[.28,440],[.42,310]],.44,.11);break
    case 'mummy': tone('sine',[[0,392],[.1,523],[.22,466],[.32,587]],.34,.1);break
    case 'banana': tone('sine',[[0,620],[.24,200]],.26,.1);break
    case 'princess': tone('sine',[[0,880],[.11,1320]],.16,.07);break
    case 'unicorn': tone('sine',[[0,988],[.12,1480]],.17,.07);break
    case 'astronaut': tone('sine',[[0,460],[.16,620]],.18,.06);break
    case 'ninja': tone('triangle',[[0,540],[.13,250]],.15,.07);break
    case 'donut': tone('sine',[[0,280],[.12,530]],.15,.08);break
    case 'pirate': tone('triangle',[[0,784],[.08,1046],[.18,1318]],.24,.1);break
  }
}

export function previewArtwork(canvas:HTMLCanvasElement,sprite:HTMLCanvasElement|undefined,equipment:Equipment,outfit?:Outfit) {
  const ctx=canvas.getContext('2d')!
  const w=canvas.width,h=canvas.height
  ctx.fillStyle=equipment.Backgrounds==='sunset'?'#ffcfaf':'#dcf3eb'
  ctx.fillRect(0,0,w,h)
  ctx.fillStyle=equipment.Backgrounds==='sunset'?'#b79ac7':'#a0d6c6'
  ctx.fillRect(0,h*.75,w,h*.25)
  if(sprite) {
    // Scale proportionally to canvas size so Dressing Room's larger stage showcases details cleanly.
    const scale=Math.min((w*.62)/sprite.width,(h*.56)/sprite.height)
    const sw=sprite.width*scale,sh=sprite.height*scale
    const frame={x:w/2-sw/2,y:h*.78-sh,width:sw,height:sh}
    drawWearables(ctx,outfit,frame,true)
    ctx.drawImage(sprite,frame.x,frame.y,sw,sh)
    drawWearables(ctx,outfit,frame)
    if(!outfit?.pieces.head&&!outfit?.pieces.face) accessory(ctx,equipment.Accessories,w/2,h*.78-sh,Math.max(.62,Math.min(1.5,sw/28)))
    pet(ctx,equipment.Pets,w/2-sw/2-17,h*.8,Math.max(.83,h/150))
    jumpEffect(ctx,equipment['Jump effects'],w/2-sw/2,h*.68,.1)
  } else {
    ctx.fillStyle='#514367'
    ctx.font='bold 14px system-ui'
    ctx.textAlign='center'
    ctx.fillText('Draw a chicken to try it on',w/2,h/2)
    accessory(ctx,equipment.Accessories,w/2,h*.75,.85)
    pet(ctx,equipment.Pets,w/2,h*.85,.95)
    jumpEffect(ctx,equipment['Jump effects'],w/2,h*.75,.15)
  }
}

