import {costumeById,costumeIds,costumeSlots,type CostumeId,type Outfit} from './costumes'
import {canAfford,equippedAbility,ownsCostume,type Profile} from './profile'

export function abilityDescription(id:CostumeId) {
  const {ability:a}=costumeById(id)
  switch(a.effect) {
    case 'coins': return 'Attracts nearby coins while racing.'
    case 'gems': return 'Attracts nearby gems while racing.'
    case 'gravity': return 'Reduces gravity by 8% for longer airtime.'
    case 'treasure': return 'Adds 10% to placement coins, rounded down.'
    case 'jump': return 'Jump taps add 8% more upward speed.'
    case 'bounce': return 'Jumps from a platform start 8% higher in speed.'
    case 'speed': return `Adds ${Math.round(((a.amount??1)-1)*100)}% speed for ${a.seconds} seconds.`
    case 'banana': return 'Drops a peel that slows the first rival to touch it.'
    case 'freeze': return `Slows nearby rivals for ${a.seconds} seconds.`
    case 'star': return `Protects against falls and slows for ${a.seconds} seconds.`
  }
}
export function costumeStoreCards(profile:Profile) {
  return costumeIds.map(id=>{
    const c=costumeById(id)
    const owned=ownsCostume(profile,id), affordable=canAfford(profile.wallet,c.price)
    const unlock=c.source==='chest'?'Discover in a Golden chest or better':`Unlock at ${c.wins} wins`
    const price=[c.price.coins&&`${c.price.coins} coins`,c.price.gems&&`${c.price.gems} gems`].filter(Boolean).join(' + ')
    return `<article class="shop-item"><h2>${c.name}</h2><p>${c.ability.icon} ${c.ability.label} · ${c.ability.seconds?'Button':'Automatic'}</p>
      <p>${owned?'Owned':c.source==='shop'?price:unlock}</p>
      <div class="actions"><button data-costume-preview="${id}" aria-label="Preview ${c.name}">Preview</button>
      ${owned?'<button data-dressing>Dress</button>':c.source==='shop'?`<button data-costume-buy="${id}" aria-label="Buy ${c.name}"
        class="primary" ${affordable?'':'disabled'}>Buy</button>`:''}</div>
      ${!owned&&c.source==='shop'&&!affordable?'<small>Not enough coins or gems.</small>':''}</article>`
  }).join('')
}

export function dressingControls(profile:Profile,outfit:Outfit|undefined) {
  const owned=costumeIds.filter(id=>ownsCostume(profile,id))
  const choices=[...new Set(Object.values(outfit?.pieces??{}).map(piece=>piece.id))]
    .filter(id=>owned.includes(id))
  return `<div class="costume-actions"><label>Complete outfit <select id="full-outfit">
      <option value="">Choose owned outfit</option>${owned.map(id=>`<option value="${id}">${costumeById(id).name}</option>`).join('')}
    </select></label><button id="equip-outfit" disabled>Equip outfit</button></div>
    <label class="costume-ability-label">Race ability <select id="costume-ability">
      <option value="">None</option>${choices.map(id=>`<option value="${id}" ${id===equippedAbility(profile)?'selected':''}>
        ${costumeById(id).name} · ${costumeById(id).ability.label}</option>`).join('')}</select></label>
    <div class="catalog-grid">${costumeSlots.map(slot=>{
      const piece=outfit?.pieces[slot]
      const available=owned.filter(id=>costumeById(id).art[slot])
      const fields=piece?[
        ['x','Left / right',-50,50,1],['y','Up / down',-50,50,1],['scale','Size',.45,1.8,.05],['rotation','Rotation',-180,180,5],
      ] as const:[]
      return `<article class="shop-item"><label>${slot[0].toUpperCase()+slot.slice(1)} piece <select data-piece-slot="${slot}">
        <option value="">Empty</option>${available.map(id=>`<option value="${id}" ${piece?.id===id?'selected':''}>${costumeById(id).name}</option>`).join('')}</select></label>
        ${piece?`<details><summary>Adjust ${slot} piece</summary>${fields.map(([key,name,min,max,step])=>
          `<label>${name}<input type="range" data-transform="${key}" data-slot="${slot}" min="${min}" max="${max}" step="${step}" value="${piece.transform[key]}"></label>`).join('')}</details>`:''}
      </article>`
    }).join('')}</div>`
}

export function previewOutfit(id:CostumeId):Outfit {
  const pieces:Outfit['pieces']={}
  for(const slot of costumeSlots) if(costumeById(id).art[slot]) {
    pieces[slot]={id,transform:{x:0,y:0,scale:1,rotation:0}}
  }
  return {pieces}
}
