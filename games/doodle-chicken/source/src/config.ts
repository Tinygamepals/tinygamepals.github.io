export const tuning = {
  hz: 60, catchUp: 5, speed: 260, gravity: 1100, jump: 390, maxRiseSpeed: 450,
  maxHeight: 260, airSpeed: .9, width: 30, height: 36,
  lookAhead: 2, countdown: 3, safeSeconds: 3, protection: 1.5,
  track: {
    startX: 40, initialBuffer: 90, earlyRamp: 3000, finishApproach: 380, finishMinRunout: 220, finishPadding: 350,
    platformExtra: 130, platformVariance: 160, pickups: 48, gemEvery: 11,
    patterns: [[.12,.48],[.3,.58],[.18,.83],[.42,.76],[.08,.65]],
  },
  hazard: {surface:-72, rescueLead:190, platformInset:25},
  rivals:{tapSeconds:.1,minLead:9, leadVariance:30, minRecovery:2, recoveryVariance:2,
    mistakes:{Easy:.035,Medium:.016,Hard:.005}},

  difficulty: {
    Easy: {length: 10_000, minGap: 45, maxGap: 105, minGround: 120, ai: [.78,.98]},
    Medium: {length: 13_000, minGap: 70, maxGap: 150, minGround: 100, ai: [.90,1.05]},
    Hard: {length: 16_000, minGap: 90, maxGap: 190, minGround: 90, ai: [.97,1.12]},
  },
  initial: {coins:100,gems:5}, rescue: {coins:30,gems:1},
  history: 30, drawingSize: 512,
  chestNames:['Common','Silver','Golden','Diamond','Legendary Rainbow'],
  chestWeights:[[10,30,40,17,3],[25,40,25,9,1],[45,35,16,3.5,.5],[70,24,5,.9,.1]],
  chestCurrency:[[15,0],[30,1],[60,2],[100,4],[180,8]],
  placements:[[1,100,5],[3,75,3],[10,45,2],[19,25,1],[20,15,1]],
}
export type Difficulty = keyof typeof tuning.difficulty
export type Money = {coins:number;gems:number}
export const money = (coins=0,gems=0):Money => ({coins,gems})
export function random(seed:number) {
  let n=seed>>>0
  return () => {
    n=(Math.imul(n,1664525)+1013904223)>>>0
    return n/4294967296
  }
}
