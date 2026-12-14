import {rivalNames} from './rivals'

export const rivalFrameLimit = {width:54,height:50} as const

// Normalize rival dimensions within the race art frame while preserving exact original aspect ratio.
export function fitRivalFrame(width:number,height:number) {
  const safeW=Math.max(1,width)
  const safeH=Math.max(1,height)
  const scale=Math.min(rivalFrameLimit.width/safeW,rivalFrameLimit.height/safeH)
  return {width:safeW*scale,height:safeH*scale}
}

const urls=import.meta.glob<string>('./rivals/*.png',{eager:true,query:'?url',import:'default'})
let loading:Promise<HTMLCanvasElement[]>|undefined
export function loadRivalArt() {
  if(!loading) {
    loading=Promise.all(rivalNames.map(async(name,index)=>{
      const number=String(index+1).padStart(2,'0')
      const src=urls[`./rivals/${number}-${name.toLowerCase()}.png`]
      if(!src) throw new Error(`Missing rival sprite ${number}-${name.toLowerCase()}.png`)
      const image=new Image()
      image.src=src
      await image.decode()
      const w=image.naturalWidth, h=image.naturalHeight
      const source=document.createElement('canvas')
      source.width=w;source.height=h
      const sctx=source.getContext('2d')!
      sctx.drawImage(image,0,0)
      const data=sctx.getImageData(0,0,w,h).data
      let minX=w, minY=h, maxX=-1, maxY=-1
      for(let y=0;y<h;y++) for(let x=0;x<w;x++) if(data[(y*w+x)*4+3]>=12) {
        if(x<minX) minX=x
        if(x>maxX) maxX=x
        if(y<minY) minY=y
        if(y>maxY) maxY=y
      }
      if(maxX<minX||maxY<minY) return source
      // Trim to visible bounds so every rival's lowest visible pixels (feet) align directly to the lane baseline.
      const sprite=document.createElement('canvas')
      sprite.width=maxX-minX+1
      sprite.height=maxY-minY+1
      sprite.getContext('2d')!.drawImage(source,minX,minY,sprite.width,sprite.height,0,0,sprite.width,sprite.height)
      return sprite
    })).catch(error=>{
      loading=undefined
      throw new Error('Rival drawings could not load. Try starting the race again.',{cause:error})
    })
  }
  return loading
}

