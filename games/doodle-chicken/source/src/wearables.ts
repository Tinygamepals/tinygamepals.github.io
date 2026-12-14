import {costumeById,costumeSlots,type Outfit,type Transform} from './costumes'

type Frame={x:number;y:number;width:number;height:number}
const anchors={back:[.18,.48],body:[.5,.67],head:[.52,.13],face:[.66,.38]} as const
const compiled=new Map<string,Path2D>()
function path(shape:string) {
  let value=compiled.get(shape)
  if(!value) {value=new Path2D(shape);compiled.set(shape,value)}
  return value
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
    const art=costumeById(piece.id).art[slot]
    if(!art) continue
    const [shape,fill,details]=art
    positionWearable(ctx,frame,anchors[slot],piece.transform,()=>{
      ctx.strokeStyle='#43334d'
      ctx.lineWidth=1.5
      ctx.lineJoin='round'
      ctx.lineCap='round'
      ctx.fillStyle=fill
      ctx.fill(path(shape),'evenodd')
      ctx.stroke(path(shape))
      if(details) ctx.stroke(path(details))
    })
  }
}
