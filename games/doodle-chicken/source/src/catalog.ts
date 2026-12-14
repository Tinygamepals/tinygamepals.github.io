import {costumeById,costumeIds,costumeItemId,type CostumeId} from './costumes'
import {worldIds,worlds} from './worlds'
import {money, type Money} from './config'

export const powers = {
  shield: {name:'Bubble Shield', description:'Absorb one fall and return safely.', price:25, wins:0, duration:0},
  magnet: {name:'Coin Magnet', description:'Pull in nearby coins and gems for 6 seconds.', price:30, wins:0, duration:6},
  wings: {name:'Super Wings', description:'Float with lighter gravity for 6 seconds.', price:35, wins:0, duration:6},
  rocket: {name:'Rocket Boost', description:'Run faster across gaps for 3 seconds.', price:40, wins:0, duration:3},
  double: {name:'Double Rewards', description:'Double newly picked-up coins for 8 seconds.', price:45, wins:1, duration:8},
  banana: {name:'Banana Peel', description:'Leave a peel that slows the first rival to hit it.', price:45, wins:2, duration:8},
  freeze: {name:'Freeze Blast', description:'Slow nearby rivals for 3 seconds.', price:50, wins:3, duration:3},
  star: {name:'Rainbow Star', description:'Prevent falls and slows for 5 seconds.', price:60, wins:5, duration:5},
} as const
export type Power = keyof typeof powers
export const eligiblePowers=(wins:number)=>(Object.keys(powers) as Power[]).filter(id=>powers[id].wins<=wins)
export const categories=['Backgrounds','Brushes','Paints','Accessories','Sounds','Jump effects','Pets','Tracks','Power-ups','Costumes'] as const
export type Category=typeof categories[number]
export type EquipmentCategory=Exclude<Category,'Power-ups'|'Costumes'>
export type Equipment=Partial<Record<EquipmentCategory,string>>
export type Item={id:string;category:Category;name:string;description:string;price:Money;power?:Power;costume?:CostumeId}
export const catalog:readonly Item[]=[
  {id:'sunset',category:'Backgrounds',name:'Sunset',description:'Race under a peach sky with purple hills.',price:money(100)},
  {id:'sparkle-brush',category:'Brushes',name:'Sparkle Brush',description:'Paint a soft trail dotted with sparks.',price:money(100)},
  {id:'glitter',category:'Paints',name:'Glitter',description:'Leave gold flecks in each brush stroke.',price:money(100)},
  {id:'rainbow',category:'Paints',name:'Rainbow',description:'Draw with a shifting spectrum of colors.',price:money(150)},
  {id:'metallic',category:'Paints',name:'Metallic',description:'Shade brush strokes like polished silver.',price:money(200,2)},
  {id:'crown',category:'Accessories',name:'Crown',description:'Race in a little golden crown.',price:money(100)},
  {id:'sunglasses',category:'Accessories',name:'Sunglasses',description:'Wear purple shades on your drawing.',price:money(120)},
  {id:'squeak',category:'Sounds',name:'Squeak',description:'Play a silly squeak each time you jump.',price:money(80)},
  {id:'quack',category:'Sounds',name:'Quack',description:'Play a descending quack when you jump.',price:money(100)},
  {id:'bubbles',category:'Jump effects',name:'Bubbles',description:'Leave a trail of bubbles on each jump.',price:money(100)},
  {id:'sparkles',category:'Jump effects',name:'Sparkles',description:'Scatter little golden stars as you jump.',price:money(150)},
  {id:'tiny-kitten',category:'Pets',name:'Tiny Kitten',description:'A decorative companion that follows your racer.',price:money(0,8)},
  {id:'baby-dragon',category:'Pets',name:'Baby Dragon',description:'A decorative companion with tiny wings.',price:money(0,14)},
  ...worldIds.map(id=>({id,category:'Tracks' as const,name:worlds[id].name,description:worlds[id].description,price:worlds[id].price})),
  ...costumeIds.map(id=>{
    const costume=costumeById(id)
    return {id:costumeItemId(id),category:'Costumes' as const,name:costume.name,description:costume.ability.label,
      price:costume.price,costume:id}
  }),
  ...(Object.keys(powers) as Power[]).map(power=>({id:'power-'+power,category:'Power-ups' as const,power,
    name:powers[power].name,description:powers[power].description,price:money(powers[power].price)})),
]
export const getItem=(id:string)=>catalog.find(item=>item.id===id)
export const slotPrice=(slots:number)=>money(150+(slots-1)*100,3+(slots-1)*2)
export const slotCap=20

export const effectTuning={
  rivalShieldChance:.16, mysteryOverflow:5, mysteryBoxes:3, magnetRadius:120, wingsGravity:.55, rocketSpeed:1.5,
  freezeRadius:300, freezeSpeed:.65, bananaSpeed:.5, bananaSlowSeconds:2, bananaContact:19,
  progressionWins:3, progressionCap:5, progressionAi:.01, progressionGap:.028,
}
export const progressionTier=(wins:number)=>Math.min(effectTuning.progressionCap,Math.floor(wins/effectTuning.progressionWins))
