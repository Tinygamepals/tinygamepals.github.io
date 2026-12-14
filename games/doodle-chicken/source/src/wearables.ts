import {costumeSlots,wearableArt,type Art,type CostumeSlot,type Outfit,type Transform,type WearableId,type WearableLayer} from './costumes'

type Frame={x:number;y:number;width:number;height:number}
export const wearableAnchors={back:[.18,.48],feet:[.5,.94],body:[.5,.67],head:[.52,.13],face:[.66,.38]} as const
const compiled=new Map<string,Path2D>()
function path(shape:string) {
  let value=compiled.get(shape)
  if(!value) {value=new Path2D(shape);compiled.set(shape,value)}
  return value
}

function paintLayer(ctx:CanvasRenderingContext2D,[shape,fill,details]:WearableLayer) {
  ctx.strokeStyle='#43334d'
  ctx.lineWidth=1.5
  ctx.lineJoin='round'
  ctx.lineCap='round'
  ctx.fillStyle=fill
  ctx.fill(path(shape),'evenodd')
  ctx.stroke(path(shape))
  if(details) ctx.stroke(path(details))
}

export function paintWearableArt(ctx:CanvasRenderingContext2D,art:Art) {
  paintLayer(ctx,[art[0],art[1],art[2]])
  if(art[3]) for(const layer of art[3]) paintLayer(ctx,layer)
}

export function positionWearable(ctx:CanvasRenderingContext2D,frame:Frame,anchor:readonly [number,number],transform:Transform,draw:()=>void) {
  const size=Math.max(frame.width,frame.height)/50
  ctx.save()
  ctx.translate(frame.x+frame.width*anchor[0]+size*transform.x,frame.y+frame.height*anchor[1]+size*transform.y)
  ctx.rotate(transform.rotation*Math.PI/180)
  ctx.scale(size*transform.scale,size*transform.scale)
  draw()
  ctx.restore()
}

export function drawWearables(ctx:CanvasRenderingContext2D,outfit:Outfit|undefined,frame:Frame,behind=false) {
  for(const slot of costumeSlots) {
    if((slot==='back')!==behind) continue
    const piece=outfit?.pieces[slot]
    if(!piece) continue
    const art=wearableArt(piece.id,slot)
    if(!art) continue
    positionWearable(ctx,frame,wearableAnchors[slot],piece.transform,()=>paintWearableArt(ctx,art))
  }
}

// Render complete costume thumbnails on a neutral mannequin chicken silhouette so cards show real wearable art.
export function drawCostumeThumb(canvas:HTMLCanvasElement,outfit:Outfit) {
  const ctx=canvas.getContext('2d')!
  const w=canvas.width, h=canvas.height
  ctx.clearRect(0,0,w,h)
  ctx.fillStyle='#eef8f3'
  ctx.fillRect(0,0,w,h)
  ctx.fillStyle='#cce9db'
  ctx.fillRect(0,h*.77,w,h*.23)
  const sw=w*.46, sh=h*.56
  const frame={x:w/2-sw/2,y:h*.8-sh,width:sw,height:sh}
  drawWearables(ctx,outfit,frame,true)
  ctx.save()
  ctx.strokeStyle='#b4a5bb'
  ctx.fillStyle='#fffdf7'
  ctx.lineWidth=Math.max(1.4,w/64)
  ctx.lineCap='round'
  ctx.beginPath()
  ctx.moveTo(frame.x+sw*.38,frame.y+sh*.84)
  ctx.lineTo(frame.x+sw*.36,frame.y+sh*.96)
  ctx.moveTo(frame.x+sw*.62,frame.y+sh*.84)
  ctx.lineTo(frame.x+sw*.64,frame.y+sh*.96)
  ctx.stroke()
  ctx.beginPath()
  ctx.ellipse(w/2,frame.y+sh*.52,sw*.43,sh*.36,0,0,Math.PI*2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle='#f3b664'
  ctx.beginPath()
  ctx.moveTo(frame.x+sw*.82,frame.y+sh*.42)
  ctx.lineTo(frame.x+sw*.98,frame.y+sh*.47)
  ctx.lineTo(frame.x+sw*.82,frame.y+sh*.52)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle='#6d5b77'
  ctx.beginPath()
  ctx.arc(frame.x+sw*.68,frame.y+sh*.39,Math.max(1.4,w/52),0,Math.PI*2)
  ctx.fill()
  ctx.restore()
  drawWearables(ctx,outfit,frame,false)
}

// Render an individual slot piece auto-centered by painted pixel bounds so every hat, mask, cape, or shoe fills its tile cleanly.
export function drawPieceThumb(canvas:HTMLCanvasElement,slot:CostumeSlot,id:WearableId) {
  const ctx=canvas.getContext('2d')!
  const w=canvas.width, h=canvas.height
  ctx.clearRect(0,0,w,h)
  ctx.fillStyle='#faf4e8'
  ctx.fillRect(0,0,w,h)
  const art=wearableArt(id,slot)
  if(!art) return
  const buffer=document.createElement('canvas')
  buffer.width=120;buffer.height=120
  const bctx=buffer.getContext('2d')!
  bctx.save()
  bctx.translate(60,60)
  bctx.scale(2.1,2.1)
  paintWearableArt(bctx,art)
  bctx.restore()
  const data=bctx.getImageData(0,0,buffer.width,buffer.height).data
  let minX=buffer.width, minY=buffer.height, maxX=-1, maxY=-1
  for(let y=0;y<buffer.height;y++) for(let x=0;x<buffer.width;x++) if(data[(y*buffer.width+x)*4+3]>=8) {
    if(x<minX) minX=x
    if(x>maxX) maxX=x
    if(y<minY) minY=y
    if(y>maxY) maxY=y
  }
  if(maxX<minX||maxY<minY) return
  const cw=maxX-minX+1, ch=maxY-minY+1
  const pad=8
  const scale=Math.min((w-pad*2)/cw,(h-pad*2)/ch)
  const dw=cw*scale, dh=ch*scale
  ctx.drawImage(buffer,minX,minY,cw,ch,(w-dw)/2,(h-dh)/2,dw,dh)
}

