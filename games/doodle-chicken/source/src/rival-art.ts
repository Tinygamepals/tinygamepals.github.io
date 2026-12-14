import {rivalNames} from './rivals'

const urls=import.meta.glob<string>('./rivals/*.svg',{eager:true,query:'?url',import:'default'})
let loading:Promise<HTMLCanvasElement[]>|undefined
export function loadRivalArt() {
  if(!loading) {
    loading=Promise.all(rivalNames.map(async(name,index)=>{
      const number=String(index+1).padStart(2,'0')
      const image=new Image(100,88)
      image.src=urls[`./rivals/${number}-${name.toLowerCase()}.svg`]
      await image.decode()
      const sprite=document.createElement('canvas')
      sprite.width=image.naturalWidth
      sprite.height=image.naturalHeight
      sprite.getContext('2d')!.drawImage(image,0,0)
      return sprite
    })).catch(error=>{
      loading=undefined
      throw new Error('Rival drawings could not load. Try starting the race again.',{cause:error})
    })
  }
  return loading
}
