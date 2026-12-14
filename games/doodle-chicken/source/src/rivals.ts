import {random} from './config'

export const rivalNames = [
  'Pip','Bean','Waffles','Pebble','Mochi','Sunny','Tater','Pickle','Clover','Berry',
  'Biscuit','Nugget','Peaches','Sprout','Daisy','Poppy','Churro','Maple','Dot','Skippy',
  'Tinsel','Cricket','Doodle','Marsh','Pudding','Smudge','Bumble','Floof','Zippy','Pockets',
] as const

export function selectRivals(seed:number,count:number) {
  const rng=random(seed ^ 0x37b4d812)
  const roster=rivalNames.map((_,index)=>index)
  for(let index=0;index<count;index++) {
    const other=index+Math.floor(rng()*(roster.length-index))
    ;[roster[index],roster[other]]=[roster[other],roster[index]]
  }
  return roster.slice(0,count)
}
