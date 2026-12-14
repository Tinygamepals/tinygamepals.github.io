import {money,type Money} from './config'
export const costumeSlots=['back','feet','body','head','face'] as const
export type CostumeSlot=typeof costumeSlots[number]
export const dressingSlotOrder=['head','face','body','back','feet'] as const
export const slotLabels:Record<CostumeSlot,string>={head:'Head',face:'Face',body:'Body',back:'Back',feet:'Feet'}
export type WearableLayer=readonly [path:string,fill:string,accent?:string]
export type Art=readonly [path:string,fill:string,accent?:string,extra?:readonly WearableLayer[]]
type Ability={label:string;icon:string;effect:'coins'|'gems'|'gravity'|'treasure'|'jump'|'bounce'|'speed'|'banana'|'freeze'|'star';amount?:number;seconds?:number;radius?:number}
type Costume={name:string;style:string;price:Money;source:'shop'|'chest'|'wins';wins?:number;ability:Ability;art:Partial<Record<CostumeSlot,Art>>}
export const costumes={
  princess:{name:'Princess',style:'Cute',price:money(180),source:'shop',ability:{label:'Coin sparkle',icon:'✦',effect:'coins',radius:55},art:{head:['M-13 2 L-15 -13 L-6 -7 L0 -17 L6 -7 L15 -13 L13 2Z','#efc655','M-9 -1 H9 M0 -10 V-5'],body:['M-8 -8 Q0 -3 8 -8 L14 9 Q0 14 -14 9Z','#ef95c1','M-6 4 L-8 10 M0 3 V11 M6 4 L8 10']}},
  superhero:{name:'Superhero',style:'Cool',price:money(),source:'wins',wins:3,ability:{label:'Hero dash',icon:'⚡',effect:'speed',amount:1.20,seconds:2},art:{back:['M9 -13 Q-5 -9 -11 -9 L-18 13 L-10 7 L-5 13 L5 7 L10 12Z','#e35d68','M1 -6 L-9 8'],face:['M-16 0 Q0 -9 16 0 L12 7 L4 7 L0 4 L-4 7 L-12 7Z','#326fba','M-11 2 H-5 M5 2 H11']}},
  astronaut:{name:'Astronaut',style:'Cool',price:money(0,12),source:'shop',ability:{label:'Moon float',icon:'☾',effect:'gravity',amount:.92},art:{face:['M-14 2 A14 12 0 1 0 14 2 A14 12 0 1 0 -14 2Z','#a9dbeb','M-9 -2 Q-7 -7 -1 -7'],back:['M-11 -12 H7 Q13 -12 13 -6 V12 H-11Z','#bcc6dd','M-7 -6 H8 M-7 0 H8 M-7 6 H8']}},
  pirate:{name:'Pirate',style:'Cool',price:money(),source:'chest',ability:{label:'Treasure share',icon:'◆',effect:'treasure',amount:.10},art:{head:['M-16 2 Q-22 -3 -17 -7 L-10 -5 L-7 -16 Q0 -20 7 -16 L10 -5 L17 -7 Q23 -3 16 2Z','#58475e','M-3 -9 Q0 -13 3 -9 L2 -5 H-2Z'],face:['M-15 -3 L15 5 L14 7 L-16 -1Z M1 0 Q10 -3 12 4 Q10 11 2 9Z','#3d344b']}},
  unicorn:{name:'Unicorn',style:'Cute',price:money(0,16),source:'shop',ability:{label:'Gem glow',icon:'◇',effect:'gems',radius:55},art:{head:['M-12 3 L-16 -9 L-7 -6 L1 -22 L7 -6 L15 -11 L13 3Z','#e6b2ec','M-1 -13 L4 -11 M-3 -8 L6 -6'],back:['M10 -12 Q-8 -16 -15 -1 Q-19 9 -9 13 Q-2 16 8 8 Q-4 10 -3 4 Q-2 -1 10 -1Z','#a4dfcd','M6 -7 Q-7 -7 -9 6']}},
  ninja:{name:'Ninja',style:'Cool',price:money(),source:'wins',wins:6,ability:{label:'Sky kick',icon:'↑',effect:'jump',amount:1.08},art:{head:['M-15 1 Q-10 -11 2 -11 Q13 -10 15 -1 L21 -7 L18 3 L23 7 L12 6 L-16 6Z','#514064','M-11 1 H10'],body:['M-14 -5 H14 V5 L1 10 L-14 5Z','#705392','M-9 1 H8 L13 6']}},
  banana:{name:'Banana',style:'Funny',price:money(150),source:'shop',ability:{label:'Peel drop',icon:'↯',effect:'banana',seconds:8},art:{head:['M-13 4 Q-15 -9 -7 -16 Q-9 -4 0 -1 Q5 -5 10 -11 Q14 1 4 6Z','#ffe378','M-11 -10 L-7 -14'],body:['M-15 -7 Q-5 5 12 -7 Q16 4 7 10 Q-8 14 -15 -7Z','#f8d153','M-10 0 Q0 9 10 0']}},
  dinosaur:{name:'Dinosaur',style:'Funny',price:money(230),source:'shop',ability:{label:'Tiny roar',icon:'! ',effect:'freeze',radius:200,seconds:2},art:{head:['M-15 4 Q-16 -4 -9 -8 L-9 -16 L-3 -11 L4 -17 L7 -11 Q15 -7 17 3Z','#8ccb90','M-8 0 H-6 M8 0 H10'],back:['M13 -7 Q3 8 -13 9 L-20 3 L-12 2 L-11 -4 L-5 0 L-3 -8 L3 -3 L7 -10Z','#61af88','M-15 5 Q2 6 10 -5']}},
  donut:{name:'Donut',style:'Funny',price:money(160),source:'shop',ability:{label:'Sugar bounce',icon:'↟',effect:'bounce',amount:1.08},art:{head:['M-9 -12 A9 8 0 1 0 9 -12 A9 8 0 1 0 -9 -12Z M-3 -12 A3 3 0 1 1 3 -12 A3 3 0 1 1 -3 -12Z','#ec87ae','M-6 -16 l1 2 M5 -13 l2 1'],body:['M-18 0 A18 12 0 1 0 18 0 A18 12 0 1 0 -18 0Z M-10 0 A10 6 0 1 1 10 0 A10 6 0 1 1 -10 0Z','#da9c6b','M-13 -4 l2 2 M8 7 l3 -2 M1 -9 l2 2']}},
  clown:{name:'Clown',style:'Funny',price:money(200),source:'shop',ability:{label:'Honk!',icon:'♪',effect:'freeze',radius:150,seconds:1},art:{head:['M-14 2 L-7 -8 L8 -11 L13 1Z','#f0bd62','M-8 -1 H9 M7 -11 L11 -16'],face:['M0 -2 A6 6 0 1 0 0 10 A6 6 0 1 0 0 -2Z','#ef657b','M-3 2 Q-1 0 2 1']}},
  taco:{name:'Taco',style:'Funny',price:money(190),source:'shop',ability:{label:'Taco sprint',icon:'»',effect:'speed',amount:1.15,seconds:2},art:{body:['M-17 7 Q-18 -8 0 -10 Q18 -9 17 7Z','#f0bf58','M-13 2 L-10 -2 L-6 -1 L-2 -6 L3 -2 L8 -4 L13 1 M-9 5 H8'],head:['M-11 2 Q0 -11 11 2 L7 5 H-7Z','#a6d494','M-6 2 L-2 -1 L2 2 L6 1']}},
  ghost:{name:'Ghost',style:'Funny',price:money(),source:'chest',ability:{label:'Boo shield',icon:'✧',effect:'star',seconds:2},art:{head:['M-15 5 Q-16 -14 0 -16 Q16 -14 15 5 L9 2 L4 7 L0 5 L-6 7 L-10 3Z','#f1edff','M-5 -6 v5 M5 -6 v5'],back:['M11 -12 Q-8 -10 -16 5 L-14 11 L-8 7 L-4 11 L2 7 L9 12Z','#c8bfe1','M-7 2 L-10 6']}},
  'crazy-hair':{name:'Crazy Hair',style:'Funny',price:money(170),source:'shop',ability:{label:'Hair-raising honk',icon:'♫',effect:'freeze',radius:120,seconds:.8},art:{head:['M-17 4 L-21 -11 L-11 -8 L-10 -22 L-3 -12 L2 -25 L7 -10 L16 -20 L14 -6 L21 -7 L16 4Z','#c796e9','M-11 -2 L-7 -8 M2 -10 L3 -4 M10 -4 L14 -9'],face:['M-15 -2 H-3 L0 1 L3 -2 H15 L11 6 H4 L0 3 L-4 6 H-11Z','#ffac8b']}},
  mummy:{name:'Mummy',style:'Funny',price:money(250),source:'shop',ability:{label:'Protective wrap',icon:'✚',effect:'star',seconds:1.25},art:{head:['M-16 -3 L-8 -12 L10 -10 L16 -5 L10 5 L-13 6Z','#e8d9b4','M-11 -4 L13 -1 M-12 2 L10 -5'],body:['M-16 -6 L15 -9 L17 7 L-14 11Z','#f0e2c7','M-13 0 L14 -5 M-12 5 L14 0 M-10 9 L12 4']}},
} satisfies Record<string,Costume>

// Footwear lives exclusively in the decorative feet slot; it never adds physics modifiers or race abilities.
export const footwear={
  'oversized-shoes':{name:'Oversized Shoes',art:['M-17 3 Q-19 -5 -8 -4 L-2 0 Q-2 5 -17 3 Z M2 0 L8 -4 Q19 -5 17 3 Q2 5 2 0 Z','#ea5865','M-9 -2 L-6 0 M6 0 L9 -2',[['M-17 3 Q-18 -3 -12 -3 Q-10 3 -17 3 Z M12 -3 Q18 -3 17 3 Q10 3 12 -3 Z','#f9d458']]]},
  'rainbow-socks':{name:'Rainbow Socks',art:['M-11 -11 H-4 V4 H-14 Q-15 -1 -11 -2 V-11 Z M4 -11 H11 V-2 Q15 -1 14 4 H4 Z','#8d6bd6',undefined,[['M-11 -11 H-4 V-7 H-11 Z M4 -11 H11 V-7 H4 Z','#ee6579'],['M-11 -7 H-4 V-3 H-11 Z M4 -7 H11 V-3 H4 Z','#f8d256'],['M-14 0 Q-9 -2 -4 0 V4 H-14 Z M4 0 Q9 -2 14 0 V4 H4 Z','#63c7a1']]]},
  'mismatched-boots':{name:'Mismatched Boots',art:['M-12 -13 H-4 V4 H-15 Q-15 0 -12 -1 Z','#7d5cc6','M-11 -9 H-5',[['M4 -6 H12 V-1 Q17 -1 17 4 H4 Z','#f6c84d','M5 -3 H11'],['M-15 2 H-4 V4 H-15 Z M4 2 H17 V4 H4 Z','#554166'],['M-10 -6 H-5 V-4 H-10 Z M7 0 A1.6 1.6 0 1 0 10.2 0 A1.6 1.6 0 1 0 7 0 Z','#ef6e8a']]]},
  'duck-flippers':{name:'Silly Flippers',art:['M-4 -4 L-17 1 L-15 5 L-9 4 L-6 6 L-2 3 Z M4 -4 L2 3 L6 6 L9 4 L15 5 L17 1 Z','#f58f38','M-6 -1 L-12 3 M6 -1 L12 3',[['M-7 -6 H-2 V-2 H-7 Z M2 -6 H7 V-2 H2 Z','#3da5c4']]]},
} satisfies Record<string,{name:string;art:Art}>

export type CostumeId=keyof typeof costumes
export type FootwearId=keyof typeof footwear
export type WearableId=CostumeId|FootwearId
export const costumeIds=Object.keys(costumes) as CostumeId[]
export const footwearIds=Object.keys(footwear) as FootwearId[]
export const costumeItemId=(id:CostumeId)=>'costume-'+id
export const isCostume=(id:unknown):id is CostumeId=>typeof id==='string'&&Object.hasOwn(costumes,id)
export const isFootwear=(id:unknown):id is FootwearId=>typeof id==='string'&&Object.hasOwn(footwear,id)
export const isWearable=(id:unknown):id is WearableId=>isCostume(id)||isFootwear(id)
export const costumeById=(id:CostumeId):Costume=>costumes[id]
export const wearableName=(id:WearableId)=>isCostume(id)?costumes[id].name:footwear[id].name
export function wearableArt(id:WearableId,slot:CostumeSlot):Art|undefined {
  if(isCostume(id)) return costumeById(id).art[slot]
  return slot==='feet'&&isFootwear(id)?footwear[id].art:undefined
}
export function wearablesForSlot(slot:CostumeSlot,ownedCostumes:readonly CostumeId[]):WearableId[] {
  return [...ownedCostumes.filter(id=>!!costumeById(id).art[slot]),...(slot==='feet'?footwearIds:[])]
}
export type Transform={x:number;y:number;scale:number;rotation:number}
export type CostumePiece={id:WearableId;transform:Transform}
export type Outfit={pieces:Partial<Record<CostumeSlot,CostumePiece>>;ability?:CostumeId}
export const neutralTransform=():Transform=>({x:0,y:0,scale:1,rotation:0})
export const costumeCooldown=20
export const costumeChestTier=2

