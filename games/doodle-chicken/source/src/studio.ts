import {tuning} from './config'
export const colors=['#25263f','#ee5669','#f9a734','#f7cf46','#48a46e','#279bba','#7460d3','#ffffff']
export const tools=['Pencil','Crayon','Brush','Marker','Eraser','Bucket','Color picker','Shapes','Stamps'] as const
type Tool=typeof tools[number]
type Point={x:number;y:number;pressure:number}
export class Studio {
  readonly canvas=document.createElement('canvas')
  brush?:string
  paint?:string
  private ctx:CanvasRenderingContext2D
  private undoStack:ImageData[]=[]
  private redoStack:ImageData[]=[]
  private active?:{id:number;start:Point;last:Point;before:ImageData}
  tool:Tool='Pencil'
  color=colors[0]
  width=16
  shape='Ellipse'
  stamp='Star'
  constructor(private changed:()=>void,private picked:(color:string)=>void) {
    this.canvas.width=this.canvas.height=tuning.drawingSize
    this.canvas.setAttribute('aria-label','Drawing canvas')
    this.ctx=this.canvas.getContext('2d',{willReadFrequently:true})!
    this.canvas.onpointerdown=e=>this.down(e)
    this.canvas.onpointermove=e=>this.move(e)
    this.canvas.onpointerup=e=>this.end(e)
    this.canvas.onpointercancel=e=>this.cancel(e.pointerId)
    this.canvas.onlostpointercapture=e=>this.cancel(e.pointerId)
  }
  private pixels() { return this.ctx.getImageData(0,0,this.canvas.width,this.canvas.height) }
  private point(event:PointerEvent):Point {
    const r=this.canvas.getBoundingClientRect()
    return {x:(event.clientX-r.left)*this.canvas.width/r.width,y:(event.clientY-r.top)*this.canvas.height/r.height,pressure:event.pressure||.5}
  }
  private down(e:PointerEvent) {
    if(this.active||e.button!==0) return
    e.preventDefault()
    const point=this.point(e),before=this.pixels()
    if(this.tool==='Color picker') {
      const p=this.ctx.getImageData(Math.floor(point.x),Math.floor(point.y),1,1).data
      if(p[3]) {
        this.color='#'+[p[0],p[1],p[2]].map(v=>v.toString(16).padStart(2,'0')).join('')
        this.picked(this.color)
      }
      return
    }
    this.canvas.setPointerCapture(e.pointerId)
    this.active={id:e.pointerId,start:point,last:point,before}
    if(this.tool==='Bucket') this.fill(point,before)
    else if(this.tool==='Stamps') this.drawStamp(point)
    else if(this.tool!=='Shapes') this.stroke(point,point)
  }
  private move(e:PointerEvent) {
    const a=this.active
    if(!a||a.id!==e.pointerId||this.tool==='Bucket'||this.tool==='Stamps') return
    const events=e.getCoalescedEvents?.()??[]
    for(const sample of events.length?events:[e]) {
      const point=this.point(sample)
      if(this.tool==='Shapes') {
        this.ctx.putImageData(a.before,0,0)
        this.drawShape(a.start,point)
      } else this.stroke(a.last,point)
      a.last=point
    }
  }
  private end(e:PointerEvent) {
    const a=this.active
    if(!a||a.id!==e.pointerId) return
    if(a.last.x!==this.point(e).x||a.last.y!==this.point(e).y) this.move(e)
    this.active=undefined
    this.commit(a.before)
  }
  private cancel(id:number) {
    if(this.active?.id!==id) return
    this.ctx.putImageData(this.active.before,0,0)
    this.active=undefined
  }
  private commit(before:ImageData) {
    if(!this.pixels().data.some((v,i)=>v!==before.data[i])) return
    this.undoStack.push(before)
    if(this.undoStack.length>tuning.history) this.undoStack.shift()
    this.redoStack=[]
    this.changed()
  }
  get canUndo(){return this.undoStack.length>0}
  get canRedo(){return this.redoStack.length>0}
  undo() {
    if(this.active) return
    const old=this.undoStack.pop()
    if(!old) return
    this.redoStack.push(this.pixels())
    this.ctx.putImageData(old,0,0)
    this.changed()
  }
  redo() {
    if(this.active) return
    const next=this.redoStack.pop()
    if(!next) return
    this.undoStack.push(this.pixels())
    this.ctx.putImageData(next,0,0)
    this.changed()
  }
  clear() {
    const before=this.pixels()
    this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)
    this.commit(before)
  }
  private stroke(a:Point,b:Point) {
    const ctx=this.ctx
    ctx.save()
    ctx.lineCap='round'
    ctx.lineJoin='round'
    let pigment=this.color
    if(this.tool==='Brush') {
      if(this.paint==='rainbow') pigment=`hsl(${(b.x*2+b.y*3)%360} 82% 54%)`
      if(this.paint==='metallic') pigment=`hsl(225 22% ${64+Math.sin(b.x*.2)*17}%)`
      if(this.paint==='glitter') pigment='#ca7e21'
    }
    ctx.strokeStyle=ctx.fillStyle=pigment
    ctx.lineWidth=this.width
    if(this.tool==='Pencil') ctx.lineWidth=this.width*.26
    if(this.tool==='Brush') ctx.lineWidth=this.width*(.8+b.pressure)
    if(this.tool==='Marker') ctx.globalAlpha=.26
    if(this.tool==='Eraser') ctx.globalCompositeOperation='destination-out'
    if(this.tool==='Crayon') {
      const length=Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))
      for(let i=0;i<length;i+=1.6) {
        const x=a.x+(b.x-a.x)*i/length, y=a.y+(b.y-a.y)*i/length
        for(let j=0;j<7;j++) {
          const angle=(x*2+y*3+j)*2.4
          const radius=this.width*(j+1)/15
          ctx.globalAlpha=.28+(j%3)*.17
          ctx.fillRect(x+Math.cos(angle)*radius,y+Math.sin(angle)*radius,1.7,2)
        }
      }
    } else {
      ctx.beginPath()
      if(a.x===b.x&&a.y===b.y) {
        ctx.arc(b.x,b.y,ctx.lineWidth/2,0,Math.PI*2)
        ctx.fill()
      } else {
        ctx.moveTo(a.x,a.y)
        ctx.lineTo(b.x,b.y)
        ctx.stroke()
      }
    }
    if(this.tool==='Brush'&&(this.brush==='sparkle-brush'||this.paint==='glitter')) {
      ctx.fillStyle=this.paint==='glitter'?'#fff1a0':'#a258e5'
      const length=Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))
      for(let offset=0;offset<length;offset+=4) {
        const x=a.x+(b.x-a.x)*offset/length
        const y=a.y+(b.y-a.y)*offset/length
        ctx.fillRect(x+Math.sin(x+y)*this.width*.42,y+Math.cos(x-y)*this.width*.42,2.4,2.4)
      }
    }
    ctx.restore()
  }
  private drawShape(a:Point,b:Point) {
    const ctx=this.ctx
    ctx.save()
    ctx.strokeStyle=this.color
    ctx.lineWidth=this.width/2
    ctx.lineCap='round'
    ctx.beginPath()
    if(this.shape==='Line') {ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}
    if(this.shape==='Rectangle') ctx.rect(a.x,a.y,b.x-a.x,b.y-a.y)
    if(this.shape==='Ellipse') ctx.ellipse((a.x+b.x)/2,(a.y+b.y)/2,Math.abs(b.x-a.x)/2,Math.abs(b.y-a.y)/2,0,0,Math.PI*2)
    ctx.stroke()
    ctx.restore()
  }
  private drawStamp(p:Point) {
    const ctx=this.ctx
    ctx.save()
    ctx.translate(p.x,p.y)
    ctx.scale(this.width/16,this.width/16)
    ctx.fillStyle=this.color
    ctx.beginPath()
    if(this.stamp==='Star') {
      for(let i=0;i<10;i++) {
        const radius=i%2?8:19, angle=i*Math.PI/5-Math.PI/2
        ctx.lineTo(Math.cos(angle)*radius,Math.sin(angle)*radius)
      }
    } else if(this.stamp==='Heart') {
      ctx.moveTo(0,16)
      ctx.bezierCurveTo(-38,-9,-10,-27,0,-10)
      ctx.bezierCurveTo(10,-27,38,-9,0,16)
    } else {
      ctx.moveTo(-11,16)
      ctx.quadraticCurveTo(-12,-14,15,-20)
      ctx.quadraticCurveTo(16,8,-11,16)
    }
    ctx.closePath()
    ctx.fill()
    if(this.stamp==='Feather') {
      ctx.strokeStyle='#fff9'
      ctx.beginPath()
      ctx.moveTo(-10,15)
      ctx.lineTo(9,-13)
      ctx.stroke()
    }
    ctx.restore()
  }
  private fill(p:Point,image:ImageData) {
    const {width:w,height:h}=image, x=Math.floor(p.x), y=Math.floor(p.y)
    if(x<0||y<0||x>=w||y>=h) return
    const data=new Uint8ClampedArray(image.data), start=y*w+x
    const target=data.slice(start*4,start*4+4)
    const color=[1,3,5].map(i=>parseInt(this.color.slice(i,i+2),16))
    if(target[3]===255&&color.every((v,i)=>v===target[i])) return
    const seen=new Uint8Array(w*h), queue=new Int32Array(w*h)
    let end=1
    queue[0]=start
    seen[start]=1
    const add=(index:number)=>{if(!seen[index]){seen[index]=1;queue[end++]=index}}
    for(let head=0;head<end;head++) {
      const i=queue[head], offset=i*4, alpha=data[offset+3]
      if(Math.abs(alpha-target[3])>32|| (target[3]>32&&color.some((_,c)=>Math.abs(data[offset+c]-target[c])>40))) continue
      data.set(color,offset)
      data[offset+3]=255
      if(i%w) add(i-1)
      if(i%w<w-1) add(i+1)
      if(i>=w) add(i-w)
      if(i<w*(h-1)) add(i+w)
    }
    this.ctx.putImageData(new ImageData(data,w,h),0,0)
  }
  reset() {
    if(this.active) this.cancel(this.active.id)
    this.undoStack=[]
    this.redoStack=[]
    this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)
  }
  async load(blob:Blob) {
    const image=await createImageBitmap(blob)
    this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)
    this.ctx.drawImage(image,0,0,this.canvas.width,this.canvas.height)
    image.close()
  }
  raster():ArrayBuffer {
    return new Uint8ClampedArray(this.pixels().data).buffer
  }
  loadRaster(buffer:ArrayBuffer) {
    this.ctx.putImageData(new ImageData(new Uint8ClampedArray(buffer),this.canvas.width,this.canvas.height),0,0)
  }
  sprite():HTMLCanvasElement|undefined {
    const {width,height,data}=this.pixels()
    let minX=width,minY=height,maxX=-1,maxY=-1
    for(let y=0;y<height;y++) for(let x=0;x<width;x++) if(data[(y*width+x)*4+3]) {
      minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y)
    }
    if(maxX<0) return
    const sprite=document.createElement('canvas')
    sprite.width=maxX-minX+5
    sprite.height=maxY-minY+5
    sprite.getContext('2d')!.drawImage(this.canvas,minX,minY,maxX-minX+1,maxY-minY+1,2,2,maxX-minX+1,maxY-minY+1)
    return sprite
  }
}
