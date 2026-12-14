import type {WorldId} from './worlds'

const variants={
  'tropical-island':{mode:'splash',color:'#d8faff',accent:'#69b9d5'},
  'candy-land':{mode:'splash',color:'#a45d43',accent:'#e7a46c'},
  'volcano-valley':{mode:'puffs',color:'#5b4853',accent:'#a68b8a'},
  'frozen-wonderland':{mode:'ice',color:'#aeebfb',accent:'#f0ffff'},
  'outer-space':{mode:'orbit',color:'#dfd0fe',accent:'#fff4ae'},
  'rainbow-sky':{mode:'cloud',color:'#fff6ff',accent:'#d0badf'},
  'enchanted-forest':{mode:'splash',color:'#92ec8a',accent:'#f7ffb6'},
  'toy-kingdom':{mode:'box',color:'#f0a673',accent:'#ffd472'},
} as const satisfies Record<WorldId,{mode:string;color:string;accent:string}>

export function paintFall(ctx:CanvasRenderingContext2D,world:WorldId,sprite:HTMLCanvasElement,x:number,y:number,elapsed:number) {
  const {mode,color,accent}=variants[world]
  const t=Math.min(1,Math.max(0,elapsed/.7))
  const motion=matchMedia('(prefers-reduced-motion: reduce)').matches?1:t
  ctx.save()
  ctx.translate(x,y)
  const puff=(px:number,py:number,r:number,fill:string)=>{
    ctx.beginPath();ctx.arc(px,py,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()
  }
  const scale=32/Math.max(sprite.width,sprite.height)
  const sw=sprite.width*scale,sh=sprite.height*scale
  if(mode==='ice') {
    ctx.fillStyle=color
    ctx.fillRect(-22,-29,44,39)
    ctx.drawImage(sprite,-sw/2,-12-sh/2,sw,sh)
    ctx.strokeStyle=accent;ctx.lineWidth=3;ctx.strokeRect(-22,-29,44,39)
    ctx.beginPath();ctx.moveTo(-17,-20);ctx.lineTo(-8,-26);ctx.stroke()
  } else if(mode==='orbit'||mode==='cloud'||mode==='box') {
    ctx.save()
    ctx.translate(mode==='orbit'?51*motion:0,mode==='orbit'?-57*motion:motion*22)
    ctx.rotate((mode==='box'?1:4.2)*motion)
    ctx.globalAlpha=mode==='orbit'?1-motion*.7:1
    ctx.drawImage(sprite,-sw/2,-sh/2,sw,sh)
    ctx.restore()
    if(mode==='box') {
      ctx.fillStyle=color;ctx.fillRect(-24,-4,48,24)
      ctx.fillStyle=accent;ctx.fillRect(-25,-7,50,8)
      ctx.fillRect(-17,0,5,16);ctx.fillRect(12,0,5,16)
    } else for(let i=0;i<6;i++) {
      if(mode==='cloud') puff((i-2.5)*10,11-(i%2)*6,8, i%2?color:accent)
      else puff(i*7-23,-i*6,2,i%2?color:accent)
    }
  } else {
    ctx.beginPath();ctx.ellipse(0,7,mode==='puffs'?25:29,8,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
    ctx.globalAlpha=1-motion*.45
    for(let i=0;i<9;i++) {
      const dy=mode==='puffs'?7+motion*44:Math.sin(motion*Math.PI*.8)*(17+i%3*7)
      puff((i-4)*(3+motion*5),-dy-(i%3)*4,mode==='puffs'?4+i%3*2:2+i%3, i%2?color:accent)
    }
  }
  ctx.restore()
}
