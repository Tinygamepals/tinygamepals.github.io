import {worlds,type WorldId} from './worlds'

const marks:Record<string,readonly [string,string][]> = {
  island:[['M-115 0 Q-75 -75 0 -48 Q74 -75 115 0Z','']],
  frosting:[['M-102 0 Q-100 -54 -53 -47 Q-27 -99 10 -64 Q65 -93 79 -34 Q109 -34 112 0Z',''],['M-83 -19 Q-69 -45 -42 -34 Q-18 -69 9 -48 Q47 -65 66 -36 Q57 -18 30 -26 Q1 -17 -21 -24 Q-49 -11 -83 -19Z','#ffe9f6']],
  volcano:[['M-120 0 L-48 -69 L-20 -88 L10 -86 L105 0Z',''],['M-48 -69 L-20 -88 L10 -86 L40 -59 L10 -68 L-4 -49 L-16 -75Z','#ffaa68'],['M-23 -101 Q-52 -134 -2 -137 Q19 -139 27 -112 Q7 -99 -23 -101Z','#e5a5a2']],
  aurora:[['M-120 0 L-65 -59 L-39 -28 L10 -81 L95 0Z',''],['M-125 -95 Q-57 -156 14 -122 T127 -143 L127 -126 Q65 -94 6 -108 T-125 -80Z','#9ee9cb']],
  planet:[['M-62 -69 A52 52 0 1 0 42 -69 A52 52 0 1 0 -62 -69Z',''],['M-113 -54 Q-48 -94 106 -102 Q57 -65 -104 -48Z','#d2acdf'],['M77 -135 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z','#fff0a5']],
  rainbow:[['M-108 0 A108 108 0 0 1 108 0 H90 A90 90 0 0 0 -90 0Z','#f198ad'],['M-90 0 A90 90 0 0 1 90 0 H73 A73 73 0 0 0 -73 0Z','#ffdb91'],['M-73 0 A73 73 0 0 1 73 0 H56 A56 56 0 0 0 -56 0Z','#99d9c8']],
  trees:[['M-118 0 L-75 -72 L-47 -34 L-3 -105 L40 -38 L76 -79 L115 0Z',''],['M-92 -31 h5 v5 h-5z M19 -41 h5 v5 h-5z M71 -47 h5 v5 h-5z','#f5e2a5']],
  train:[['M-110 -14 H107 V0 H-110Z',''],['M-90 -23 V-72 H-50 V-42 H-15 V-23 H3 V-54 H61 V-23 H93 V-60 H120 V-13 H-100 V-23Z','#cf797b'],['M-82 -65 H-59 V-49 H-82Z M15 -46 H49 V-35 H15Z','#fff3c8']],
  palm:[['M-5 0 L4 -68 H12 L7 0Z','#916243'],['M8 -65 Q-17 -99 -36 -76 Q-13 -79 8 -65 Q28 -94 43 -69 Q25 -74 8 -65 Q7 -103 -8 -90Z','#4f9d78']],
  candy:[['M-7 0 V-43 Q-6 -66 16 -65 Q34 -64 34 -45 H23 Q20 -55 13 -52 Q5 -49 6 -41 V0Z','#fff4ed'],['M-7 -14 L6 -24 V-17 L-7 -7Z M-7 -35 L6 -45 V-38 L-7 -28Z M9 -62 L16 -65 L24 -63 L21 -54Z','#d85e88']],
  crystal:[['M-20 0 L-28 -26 L-13 -43 L0 -18 L9 -49 L24 -34 L27 0Z','#a389c8'],['M9 -49 L12 -7 L24 -34Z','#dfc0ec']],
  pine:[['M-4 0 V-31 H4 V0Z','#817f9d'],['M-26 -14 L-16 -31 H-22 L0 -64 L22 -31 H15 L27 -14Z','#f0faff']],
  balloon:[['M0 0 L-2 -31 H0 L3 0Z','#8574a6'],['M0 -29 Q-29 -53 -15 -66 Q0 -79 16 -65 Q30 -49 0 -29Z','#ef9fbd']],
  flower:[['M-2 0 L3 -43 H7 L3 0Z','#427966'],['M4 -25 Q-21 -24 -16 -46 Q-9 -54 3 -46 Q4 -64 16 -54 Q33 -43 16 -36 Q16 -24 4 -25Z','#f5a8c6']],
  blocks:[['M-24 0 V-25 H0 V0Z','#90bcca'],['M0 0 V-31 H26 V0Z','#ffd484'],['M-16 -25 V-48 H8 V-25Z','#d890a7']],
}
const surfaces:Record<string,string>={
  waves:'M-18 0 Q-9 -5 0 0 Q9 5 18 0', drops:'M0 -5 Q-12 6 0 5 Q12 6 0 -5Z',
  embers:'M-15 0 Q-7 -4 0 0 T15 0 M0 5 V9', shards:'M-12 3 L0 -4 L10 2 L1 5Z',
  stars:'M0 -6 L2 -2 L8 0 L2 2 L0 6 L-2 2 L-8 0 L-2 -2Z',
  mist:'M-18 0 Q0 -7 18 0 M-10 4 H11', ripples:'M-14 0 Q0 -6 14 0 Q0 6 -14 0Z',
  confetti:'M-12 -2 h4 v4 h-4z M0 -6 l4 6 -4 3z M10 2 h6 v3 h-6z',
}
const profiles:Record<string,string>={
  sand:'M0 0 H100 L96 63 Q58 99 4 82Z',
  cookie:'M0 0 H100 Q102 47 93 60 Q88 84 74 76 Q58 98 42 84 Q24 96 13 70 Q1 61 0 0Z',
  rock:'M0 0 H100 L96 25 L99 52 L83 65 L79 87 L18 81 L5 54Z',
  ice:'M0 0 H100 L97 27 L89 78 L74 47 L54 93 L44 53 L28 76 L18 48 L4 59Z',
  asteroid:'M0 0 H100 L92 27 L96 48 L74 87 L59 75 L35 91 L10 60Z',
  cloud:'M0 0 H100 Q103 36 90 48 Q82 82 69 61 Q54 95 41 69 Q28 85 18 58 Q1 59 0 0Z',
  mushroom:'M0 0 H100 Q95 53 65 55 L72 88 Q49 98 28 88 L35 55 Q4 49 0 0Z',
  blocks:'M0 0 H100 V73 H75 V62 H50 V73 H25 V62 H0Z',
}
const paths=new Map<string,Path2D>()
function mark(ctx:CanvasRenderingContext2D,key:string,x:number,y:number,scale:number,color:string) {
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)
  for(const [shape,fill] of marks[key]) {
    let path=paths.get(shape)
    if(!path) {path=new Path2D(shape);paths.set(shape,path)}
    ctx.fillStyle=fill||color
    ctx.fill(path)
  }
  ctx.restore()
}
export function paintScenery(ctx:CanvasRenderingContext2D,id:WorldId,w:number,h:number,camera=0,phase=0,sunset=false) {
  const {scene}=worlds[id]
  const horizon=h*.59
  ctx.fillStyle=sunset?'#ffd1b4':scene.sky
  ctx.fillRect(0,0,w,h)
  for(let i=-1;i<w/260+2;i++) mark(ctx,scene.landmark,i*260-(camera*.13%260),horizon,Math.min(1.18,h/270),sunset?'#bb9ac5':scene.hill)
  ctx.fillStyle=scene.hazard
  ctx.fillRect(0,horizon,w,h-horizon)
  ctx.fillStyle=scene.foam
  for(let row=0;row<3;row++) for(let i=-1;i<w/112+2;i++) {
    const x=i*112-row*27-(camera*.26%112)
    const y=horizon+13+row*(h-horizon)/3+Math.sin(phase*2+i)*3
    const shape=surfaces[scene.surface]
    let path=paths.get(shape)
    if(!path) {path=new Path2D(shape);paths.set(shape,path)}
    ctx.save();ctx.translate(x,y);ctx.scale(1+row*.16,1)
    ctx.strokeStyle=scene.foam
    ctx.lineWidth=1.6
    ctx.stroke(path)
    ctx.restore()
  }
}
export function paintPlatform(ctx:CanvasRenderingContext2D,id:WorldId,start:number,end:number,top:number,index:number) {
  const {scene}=worlds[id], y=-top
  ctx.fillStyle=scene.side
  const shape=profiles[scene.profile]
  let path=paths.get(shape)
  if(!path) {path=new Path2D(shape);paths.set(shape,path)}
  ctx.save();ctx.translate(start,y);ctx.scale((end-start)/100,.48);ctx.fill(path);ctx.restore()
  ctx.fillStyle=scene.edge
  ctx.fillRect(start,y-3,end-start,7)
  ctx.globalAlpha=.48
  for(let x=start+28;x<end-16;x+=36) ctx.fillRect(x,y+14+(Math.floor(x/36)&1)*9,7,3)
  ctx.globalAlpha=1
  if(index%2===0) mark(ctx,scene.motif,start+(end-start)*.57,y-4,.82,scene.hill)
}
