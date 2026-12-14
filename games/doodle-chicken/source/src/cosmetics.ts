import {drawWearables} from './wearables'
import type {Outfit} from './costumes'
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

let audio:AudioContext|undefined
export function prepareSound() {
  try {
    const Factory=window.AudioContext??(window as unknown as {webkitAudioContext:typeof AudioContext}).webkitAudioContext
    if(!Factory) return
    audio??=new Factory()
    if(audio.state==='suspended') void audio.resume().catch(()=>undefined)
  } catch { /* Audio is optional on devices without Web Audio. */ }
}

export function playSound(id:string|undefined) {
  if(!audio||audio.state!=='running'||!id) return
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

export function previewArtwork(canvas:HTMLCanvasElement,sprite:HTMLCanvasElement|undefined,equipment:Equipment,outfit?:Outfit) {
  const ctx=canvas.getContext('2d')!
  const w=canvas.width,h=canvas.height
  ctx.fillStyle=equipment.Backgrounds==='sunset'?'#ffcfaf':'#dcf3eb'
  ctx.fillRect(0,0,w,h)
  ctx.fillStyle=equipment.Backgrounds==='sunset'?'#b79ac7':'#a0d6c6'
  ctx.fillRect(0,h*.75,w,h*.25)
  if(sprite) {
    const scale=Math.min(90/sprite.width,69/sprite.height)
    const sw=sprite.width*scale,sh=sprite.height*scale
    const frame={x:w/2-sw/2,y:h*.78-sh,width:sw,height:sh}
    drawWearables(ctx,outfit,frame,true)
    ctx.drawImage(sprite,frame.x,frame.y,sw,sh)
    drawWearables(ctx,outfit,frame)
    if(!outfit?.pieces.head&&!outfit?.pieces.face) accessory(ctx,equipment.Accessories,w/2,h*.78-sh,Math.max(.62,Math.min(1.3,sw/28)))
    pet(ctx,equipment.Pets,w/2-sw/2-17,h*.8,.83)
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
