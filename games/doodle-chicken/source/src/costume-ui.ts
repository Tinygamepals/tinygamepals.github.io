import {costumeById,costumeIds,costumeSlots,dressingSlotOrder,isCostume,slotLabels,wearableName,wearablesForSlot,type CostumeId,type CostumeSlot,type Outfit} from './costumes'
import {canAfford,equippedAbility,ownsCostume,type Profile} from './profile'

export type CostumeCardState='owned'|'affordable'|'unaffordable'|'locked'

export function costumeCardState(profile:Profile,id:CostumeId):CostumeCardState {
  if(ownsCostume(profile,id)) return 'owned'
  const c=costumeById(id)
  if(c.source!=='shop') return 'locked'
  return canAfford(profile.wallet,c.price)?'affordable':'unaffordable'
}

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

export function costumeStoreCards(profile:Profile,selected:CostumeId='princess') {
  return costumeIds.map(id=>{
    const c=costumeById(id)
    const state=costumeCardState(profile,id)
    const owned=state==='owned', affordable=state==='affordable', isSelected=id===selected
    const unlock=c.source==='chest'?'Discover in a Golden chest or better':`Unlock at ${c.wins} wins`
    const price=[c.price.coins&&`${c.price.coins} coins`,c.price.gems&&`${c.price.gems} gems`].filter(Boolean).join(' + ')
    const stateLabel=owned?'Owned':state==='locked'?'Locked':affordable?'Affordable':c.price.gems&&profile.wallet.gems<c.price.gems?'Need gems':'Need coins'
    return `<article class="shop-item costume-card" data-costume-card="${id}" data-state="${state}" ${isSelected?'aria-current="true"':''}>
      <div class="costume-card-badges"><span class="state-pill state-${state}">${stateLabel}</span><span class="selected-pill" ${isSelected?'':'hidden'}>Selected</span></div>
      <button type="button" class="costume-thumb-btn" data-costume-thumb="${id}" aria-label="View ${c.name} thumbnail">
        <canvas width="144" height="108" data-costume-canvas="${id}" aria-hidden="true"></canvas>
      </button>
      <h2>${c.name}</h2><p>${c.ability.icon} ${c.ability.label} · ${c.ability.seconds?'Button':'Automatic'}</p>
      <p>${owned?'Ready to wear':c.source==='shop'?price:unlock}</p>
      <div class="actions"><button type="button" data-costume-preview="${id}" aria-label="Preview ${c.name}" aria-pressed="${isSelected}">Preview</button>
      ${owned?'<button type="button" data-dressing>Dress</button>':c.source==='shop'?`<button type="button" data-costume-buy="${id}" aria-label="Buy ${c.name}"
        class="primary" ${affordable?'':'disabled'}>Buy</button>`:''}</div>
      ${state==='unaffordable'?'<small>Not enough coins or gems.</small>':''}</article>`
  }).join('')
}

export function isOutfitEquipped(outfit:Outfit|undefined,id:CostumeId) {
  const artSlots=costumeSlots.filter(slot=>!!costumeById(id).art[slot])
  return artSlots.length>0&&artSlots.every(slot=>outfit?.pieces[slot]?.id===id)
}

export function wornCostumeChoices(profile:Profile,outfit:Outfit|undefined):CostumeId[] {
  const unique=new Set<CostumeId>()
  for(const piece of Object.values(outfit?.pieces??{})) {
    if(piece&&isCostume(piece.id)&&ownsCostume(profile,piece.id)) unique.add(piece.id)
  }
  return [...unique]
}

export function abilityButtonsMarkup(profile:Profile,outfit:Outfit|undefined) {
  const choices=wornCostumeChoices(profile,outfit)
  const active=equippedAbility(profile,{id:'active',equipment:{},outfit})
  return `<button type="button" class="ability-pill" data-ability-id="" aria-pressed="${!active}">None</button>`+
    choices.map(id=>{
      const c=costumeById(id)
      return `<button type="button" class="ability-pill" data-ability-id="${id}" aria-pressed="${active===id}">${c.ability.icon} ${c.name} · ${c.ability.label}</button>`
    }).join('')+
    (choices.length?'':'<span class="ability-hint">Equip a costume piece below to unlock a race ability.</span>')
}

export function dressingControls(profile:Profile,outfit:Outfit|undefined) {
  const owned=costumeIds.filter(id=>ownsCostume(profile,id))
  const hasPieces=Object.keys(outfit?.pieces??{}).length>0
  return `<section class="dressing-section" aria-labelledby="outfits-heading">
      <div class="section-head"><h2 id="outfits-heading">Complete outfits</h2><button type="button" id="clear-outfit" ${hasPieces?'':'disabled'}>Clear outfit</button></div>
      ${owned.length?`<div class="outfit-grid" role="group" aria-label="Complete outfits">${owned.map(id=>{
        const equipped=isOutfitEquipped(outfit,id)
        return `<button type="button" class="outfit-tile" data-outfit-id="${id}" aria-pressed="${equipped}">
          <canvas class="outfit-thumb" width="80" height="60" data-outfit-canvas="${id}" aria-hidden="true"></canvas>
          <strong>${costumeById(id).name}</strong>
          <small class="equipped-tag">${equipped?'✓ Equipped':'Full set'}</small>
        </button>`
      }).join('')}</div>`:'<p class="muted-note">Buy or unlock full costumes in the Costume Shop, or mix funny footwear below!</p>'}
    </section>
    <section class="dressing-section" aria-labelledby="ability-heading">
      <h2 id="ability-heading">Race ability</h2>
      <div id="ability-choices" class="ability-pills" role="group" aria-label="Race ability">${abilityButtonsMarkup(profile,outfit)}</div>
    </section>
    <section class="dressing-section" aria-labelledby="slots-heading">
      <h2 id="slots-heading">Mix &amp; match pieces</h2>
      <div class="slot-grid">${dressingSlotOrder.map(slot=>{
        const piece=outfit?.pieces[slot]
        const available=wearablesForSlot(slot,owned)
        const fields=[
          ['x','Left / right',-50,50,1],['y','Up / down',-50,50,1],['scale','Size',.45,1.8,.05],['rotation','Rotation',-180,180,5],
        ] as const
        return `<section class="shop-item slot-panel" data-slot-panel="${slot}" aria-label="${slotLabels[slot]} pieces">
          <div class="slot-head"><h3>${slotLabels[slot]}</h3><span class="slot-equipped-label" data-slot-status="${slot}">${piece?wearableName(piece.id):'Empty'}</span></div>
          <div class="piece-grid" role="group" aria-label="${slotLabels[slot]} choices">
            <button type="button" class="piece-tile piece-none" data-piece-slot="${slot}" data-piece-id="" aria-label="Remove ${slotLabels[slot].toLowerCase()} piece" aria-pressed="${!piece}">
              <span class="piece-none-icon" aria-hidden="true">✕</span><span>None</span>
            </button>
            ${available.map(id=>`<button type="button" class="piece-tile" data-piece-slot="${slot}" data-piece-id="${id}" aria-label="${wearableName(id)} (${slotLabels[slot]})" aria-pressed="${piece?.id===id}">
              <canvas class="piece-thumb" width="68" height="54" data-piece-canvas="${slot}:${id}" aria-hidden="true"></canvas>
              <span>${wearableName(id)}</span>
              <em class="piece-check" aria-hidden="true">✓</em>
            </button>`).join('')}
          </div>
          <details class="adjust-panel" data-adjust-slot="${slot}" ${piece?'':'hidden'}>
            <summary>Adjust ${slot} piece</summary>
            ${fields.map(([key,label,min,max,step])=>
              `<label>${label}<input type="range" data-transform="${key}" data-slot="${slot}" min="${min}" max="${max}" step="${step}" value="${piece?piece.transform[key]:key==='scale'?1:0}"></label>`).join('')}
            <button type="button" class="subtle" data-reset-slot="${slot}">Reset fit</button>
          </details>
        </section>`
      }).join('')}</div>
    </section>`
}

export function previewOutfit(id:CostumeId):Outfit {
  const pieces:Outfit['pieces']={}
  for(const slot of costumeSlots) if(costumeById(id).art[slot]) {
    pieces[slot]={id,transform:{x:0,y:0,scale:1,rotation:0}}
  }
  return {pieces}
}

