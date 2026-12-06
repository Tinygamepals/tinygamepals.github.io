(function(root){
'use strict';
const original=typeof module!=='undefined'?require('./campaigns.js'):root.AdventureContent;
const raw=typeof module!=='undefined'?require('./bonus-pack.js'):root.BonusPack;
const registry=typeof module!=='undefined'?require('./bonus-registry.js'):root.BonusRegistry;
const expansion=typeof module!=='undefined'?require('./adventure-expansion.js'):root.AdventureExpansion;
const rooms=registry.create(raw),tierLabel=t=>t==='Expert'?'Expert 🔥':t==='Legendary'?'Legendary 🔥🔥':t;
const stories={
'rune-floor':['The Crooked Fountain','Professor Pickles lands beside a fountain whose floor has fallen apart. “My toothbrush cannot swim!” Help him rebuild the path before his floating toothbrush drifts away.','The rune fountain flows again. Pickles retrieves his toothbrush and crowns your team Keepers of the Crooked Fountain.'],
'ghost-mirror':['The Ghost Post Office','Oliver has mailed an invitation through a mirror. The symbols came out backwards, and his ghost friends cannot find the party. Help him make a matching mirror card.','The mirror card reveals a friendly passage. Oliver’s guests float through with a cake that smells faintly of moonlight.'],
'lava-crossing':['The Volcano’s Lost Picnic','Mango the monkey has left a picnic beyond a sleepy volcano. The stepping stones are safe, but some take more energy. Plan the gentlest path so the smallest explorers can come too.','Everyone crosses with energy to spare. The volcano gives one tiny, polite bubble while the team shares its picnic.'],
'robot-rescue':['Beta’s Twisty Delivery','Beta’s right-turn button has become a jam sandwich. A clinic still needs its medicine. Help Beta deliver it with a short program using only forward steps and left turns.','Beta delivers the medicine and trades the jam sandwich for a proper button. The clinic sends your team a thank-you badge.'],
'carpet-clues':['The Secret Under the Rugs','Detective Whiskers hears a tiny jingle under four overlapping rugs. A hotel guest has lost a key. Work out which rug can lift first without tugging the others.','The key returns to its owner. Whiskers declares the mystery solved and requests a nap on the least mysterious rug.'],
'sky-castle':['Coral’s Flying Camera','Coral the octopus has borrowed a flying camera to find a hidden palace. Its photograph looks straight down. Help her predict which squares of the coral city will appear.','The photograph reveals the palace footprint. Coral guides the queen home and frames your team’s map in a shell.'],
'goblin-market':['The Two-Key Treasure Stall','A cheerful goblin has misplaced the keys to two candy vaults. His trade stall can help, if your team spends its gems carefully. Work together to bring back the best haul of keys.','The candy vaults open for the village picnic. The goblin adds a sign: “Good ideas accepted here.”'],
'dragon-scale':['Pickles and the Feather Shield','Professor Pickles has collected moon gems, sun gems, and a feather that keeps tickling his nose. Balance the shield scale so he can protect the academy’s new seedlings.','The dragon shield opens like a gentle umbrella over the seedlings. Pickles sneezes a harmless shower of glitter.'],
'carnival-parade':['The Midnight Animal Parade','Mr Hops has four performers and one very tangled parade plan. Each friend has a clue about where to stand. Help the parade begin with everyone in the right place.','The midnight parade begins. Even the clock waves its hands, which briefly makes the time rather confusing.'],
'color-cauldron':['The Cauldron of Changing Runes','A potion recipe changes its runes with every spell. Pickles needs the final pattern before adding the marshmallow dust. Predict the changes in order, without mixing up the symbols.','The recipe appears and the potion becomes a trail of friendly bubbles. Every bubble carries a tiny picture of a pickle.'],
'star-chart':['The Sea-Star Messenger','A sea star has hidden a message among labeled stars. The lighthouse keeper needs the message to guide a lost boat. Follow the coordinates one by one.','The message lights a navigation rune. The lost boat reaches the harbor, and its captain names your team honorary sea-star messengers.'],
'clock-portal':['The Picnic Between the Minutes','The clockwork picnic portal is running early. Mr Hops knows exactly how far its hands must move. Set the clock so every visitor arrives together.','The portal opens at the right moment. Nobody misses the picnic, including a very punctual tortoise.'],
'frost-fold':['The Snowflake Letter','A frost sprite folds a sheet of magical paper and punches two holes. The unfolded pattern is the address on a letter to winter. Predict the whole pattern before opening the sheet.','The snowflake address sparkles across the sky. Winter replies with a soft flurry and a promise to keep every doorstep clear.'],
'ghost-swap':['The Ghost’s Disappearing Seats','A playful ghost has shuffled the guests’ seats and forgotten where everyone began. Rewind the swaps to restore the seating plan before the puppet show starts.','Every guest finds the right seat. The ghost volunteers to shuffle the cushions next time instead of the audience.'],
 'tower-network':['The Lantern Tower Signal','Five lantern towers are ready to send a welcome signal. Connected towers must use different runes, and the city has only a small rune supply. Find a clever way to reuse it.','The towers send their signal with the smallest set of runes. A lost airship sees the lights and sails safely into town.'],
'stone-bridge':['The Bridge of Matching Stones','Coral finds a river with numbered bridge stones on its bank. Build the longest matching crossing from 1 to 4 so as many stones as possible have a job.','The bridge reaches the far bank. The sea creatures cross in a grateful procession, with the smallest crab carrying the biggest flag.'],
'patrol-clock':['The Robot’s Endless Round','A rescue robot follows the same patrol again and again. Its friend wants to meet it after 23 moves. Use the repeating route to choose the meeting station without tracing every step.','The friends meet at the correct station. The robot agrees that a good pattern can save a great deal of walking.'],
 'temple-blocks':['The Coral Temple Builders','A tiny storm has removed cubes from the temple’s middle tower. The builder’s plan shows what belongs there. Rebuild the stack and help the crew count even the hidden cubes.','The temple stands whole again. The builders leave a small empty pedestal for a statue of your helpful team.'],
'creature-gates':['The Four Gate Festival','Four friendly creatures have invitations to four magical gates. Each invitation has a different rule. Find a place for everyone without making anyone share a gate.','Every creature reaches the festival. The gatekeepers hand your team a ribbon woven from four different welcome signs.'],
'dragon-trade':['The Dragon Egg Rescue Shop','A dragon keeper needs warm moonstone eggs for a nursery. Trade sparks carefully to bring home as many eggs as you can. Different good trade plans may work.','The nursery has its best possible bundle of eggs. Tiny dragon snores rise from the blankets while the keeper thanks your team.'],
'crystal-reactor':['The Three-Crystal Lighthouse','The lighthouse needs exactly three crystals to shine with the right energy. Too little leaves the harbor dark; too much makes the keeper’s hat glow. Find a balanced set.','The lighthouse shines at just the right strength. The keeper’s hat stays ordinary, which is exactly how the keeper likes it.'],
'rune-security':['The Singing Window','A magical window has forgotten some of its runes. Each row and column needs every rune once. Restore the missing panes so the window can finish its welcome song.','The window sings a warm welcome and opens onto a garden of musical flowers. Your team gets the first concert.'],
'map-forgery':['The Island of Almost-Right Maps','Mango has four maps, but only one is real. The other copies share a clue with it. Compare the marked places and discover which map can guide the island rescue team.','The real map leads the rescue team home. Mango uses the other maps to make excellent paper hats.'],
'kingdom-split':['The Lantern Garden Promise','Four families want matching gardens for the lantern festival. Each garden needs one lantern, and no square can be left out. Turn and flip the L shapes to make a fair plan.','Every family plants a matching lantern garden. At dusk, the four gardens glow together like one enormous welcome sign.']
};
// Stable identities are independent of source room order, including retired donors.
const roomAdventureIDs=Object.freeze({"rune-floor":19,"ghost-mirror":20,"lava-crossing":21,"robot-rescue":22,"carpet-clues":23,"sky-castle":24,"goblin-market":25,"dragon-scale":26,"carnival-parade":27,"color-cauldron":28,"star-chart":29,"clock-portal":30,"frost-fold":31,"ghost-swap":32,"tower-network":33,"stone-bridge":34,"patrol-clock":35,"temple-blocks":36,"creature-gates":37,"dragon-trade":38,"crystal-reactor":39,"rune-security":40,"map-forgery":41,"kingdom-split":42});
function validateRoomIDs(definitions,mapping=roomAdventureIDs){
 const seen=new Set();
 for(const room of definitions){const id=mapping[room.id];if(!Object.hasOwn(mapping,room.id)||!Number.isInteger(id)||id<19||id>42)throw Error('Missing or invalid adventure ID: '+room.id);if(seen.has(id))throw Error('Duplicate adventure ID: '+id);seen.add(id);}
 if(new Set(Object.values(mapping)).size!==Object.keys(mapping).length)throw Error('Duplicate mapped adventure IDs');
 return true;
}
validateRoomIDs(rooms);
const added=rooms.map((p,i)=>({id:roomAdventureIDs[p.id],title:stories[p.id][0],subtitle:p.title,icon:p.icon,color:['#497c78','#75609d','#a0753c','#477c9d'][i%4],rating:tierLabel(p.tier),tier:p.tier,max:3,guide:['Professor Pickles','Oliver the ghost','Mango the monkey','Detective Whiskers'][i%4],history:stories[p.id][1],ending:stories[p.id][2],reasoningID:p.id,scenes:[{id:p.id,title:stories[p.id][0],story:stories[p.id][1],after:stories[p.id][2],reward:3,puzzle:{type:'reasoning',roomID:p.id}}]})).filter(c=>rooms.find(p=>p.id===c.reasoningID).enabled);
expansion.extend(added,original);
// Stable source checkpoints and board IDs survive consolidation; donors remain
// validation-only definitions so older exports/routes can be migrated safely.
const underwater=added.find(c=>c.id===24);
Object.assign(underwater,{
 title:'The Palace That Forgot Which Way Was Up',icon:'🪸',guide:'Coral the octopus',
 subtitle:'Find the queen’s missing magic wand.',
 rating:'Adventurer',tier:'Adventurer',storyPilot:true,consolidationVersion:1,max:9,
 history:"The queen’s bed, furniture and breakfast are floating!\n\n“My magic wand is missing,” she cries. “It makes things float and leaves tiny silver stars.”\n\nCoral and Inspector Clack use a block model of the palace to find her bedroom from above.",
 ending:"Everything finally returns to normal.\n\nThe queen sits down for dinner. Tilly’s toy train rolls happily across the floor.\n\n“Where’s my soup?” asks Inspector Clack.\n\nDRIP. DRIP. DRIP.\n\nEveryone looks up.\n\nClack’s hat is still floating on the ceiling — full of soup!",
 scenes:[]
});
const chapter=(id,title,story,puzzle,after,reward=0)=>({id,title,story,puzzle,after,reward,authored:true});
underwater.scenes=[
 chapter("sky-castle","A Bed on the Ceiling","The queen’s bed, furniture and breakfast are floating!\n\n“My magic wand is missing,” she cries. “It makes things float and leaves tiny silver stars.”\n\nCoral and Inspector Clack use a block model of the palace to find her bedroom from above.",{"type": "reasoning", "roomID": "sky-castle"},"The overhead picture leads them to the queen’s bedroom.\n\nClack ducks under a floating bed. “Breakfast in bed has gone too far!”\n\nTiny silver stars sparkle beside small wheel tracks.",3),
 chapter("portrait-traces","The Trail of Silver Stars","The wand leaves silver stars. By the bed, Coral also spots tiny wheel tracks.\n\n“Follow both clues,” says Clack. “My footprints are much less tidy!”",{"type": "choice", "fixed": true, "prompt": "Which trail has both the silver stars and the small wheel tracks?", "options": ["The shell archway", "The dressing room", "The snack room"], "answers": ["The shell archway"], "clueTable": {"caption": "Trails outside the bedroom", "headers": ["Trail", "Silver stars?", "Tracks"], "rows": [["The shell archway", "Yes", "Small wheel tracks"], ["The dressing room", "Yes", "Slipper prints"], ["The snack room", "No", "Small wheel tracks"]]}, "hints": ["Compare the trails with one clue at a time.", "The same trail must match both clues."]},"The stars and wheel tracks lead to a shell-shaped archway.\n\nA secret door blocks the way. Beside it, Coral finds a star chart.",0),
 chapter("star-chart","The Secret Message","The secret door has three word-buttons: SKY, SEA and SUN.\n\n“Someone has hidden the playroom behind a puzzle!” whispers Clack.",{"type": "reasoning", "roomID": "star-chart"},"The SEA door opens.\n\nInside, Tilly the turtle hides a toy train behind her shell.\n\n“I borrowed the wand to make my train fly,” she says. “Oops. I made the whole palace float!”\n\nShe points to a high shelf. “The wand landed up there!”",3),
 chapter("temple-blocks","The Wand on the Shelf","Tilly cannot reach the high shelf.\n\nShe finds a plan for toy-block steps, but one stack is too low. Coral helps her finish the staircase.",{"type": "reasoning", "roomID": "temple-blocks"},"Tilly climbs the toy steps and reaches the wand.\n\n“Next time, I’ll ask first,” she says.\n\n“Especially before flying the breakfast,” says Clack.",3),
 chapter("palace-safety-order","Back to the Floor!","“My wand can bring things down gently, one group at a time,” says the queen.\n\n“Let’s give everything a safe place to land.”",{"type": "sequence", "fixed": true, "prompt": "Tap the cards in a safe order to bring dinner back down.", "optionLabels": {"Anchor": "Lower the table", "Lock": "Sit down for dinner", "Lower": "Lower the food", "Switch": "Lower the plates"}, "options": ["Anchor", "Lock", "Lower", "Switch"], "answer": ["Anchor", "Switch", "Lower", "Lock"], "factClues": ["The plates must land on the table.", "The food must land on the plates.", "Sit down only after the food has landed."], "hints": ["Look for something that needs a safe place to land.", "Think about what must already be in place before someone can sit down to eat."]},"Everything finally returns to normal.\n\nThe queen sits down for dinner. Tilly’s toy train rolls happily across the floor.\n\n“Where’s my soup?” asks Inspector Clack.\n\nDRIP. DRIP. DRIP.\n\nEveryone looks up.\n\nClack’s hat is still floating on the ceiling — full of soup!",0)
];
underwater.scenes[0].instruction="Photograph the palace model from above. Tap every square where a palace block would appear.";
underwater.scenes[0].widgetCopy={"modelDescription": "Clack’s block model of the palace on a three-by-three floor plan.", "planHeading": "Palace model · numbers show block heights", "photoHeading": "Your picture from above"};
underwater.scenes[1].hints=underwater.scenes[1].puzzle.hints;
underwater.scenes[2].instruction="Use the star chart and coordinates to decode the secret playroom’s door word.";
underwater.scenes[3].instruction='';
underwater.scenes[3].widgetCopy={"repairHeading": "1. Build the ★ stack", "repairInstruction": "Turn the models to look from different sides. Add or remove cubes from the ★ stack to match Tilly’s plan.", "targetLabel": "Tilly’s plan", "currentLabel": "Your toy staircase", "countInstruction": "How many cubes are in your finished staircase? Remember to count the hidden cubes too."};
underwater.scenes[3].hints=["Turn both models and compare the ★ stack from different sides.", "Count one stack at a time, including cubes hidden behind or underneath other cubes."];
underwater.scenes[4].hints=underwater.scenes[4].puzzle.hints;
const consolidations=typeof module!=='undefined'?require('./consolidations.js'):root.AdventureConsolidations;
for(const d of consolidations.validate(added)){
 const host=added.find(c=>c.id===d.host);
 host.sourceScenes=d.mappings.map(m=>({adventure:m.from.adventure,scene:m.from.scene,index:Number(m.fromKey.split(':')[1]),to:Number(m.toKey.split(':')[1])}));
 for(const id of d.retired)Object.assign(added.find(c=>c.id===id),{retired:true,mergedInto:d.host});
}
// Keep persisted IDs stable; the array is a mixed display/recommendation order.
const campaigns=[];let next=0;original.campaigns.forEach((c,i)=>{campaigns.push(c);if(added[next])campaigns.push(added[next++]);if(i%3===0&&added[next])campaigns.push(added[next++]);});while(next<added.length)campaigns.push(added[next++]);
// Canonical player-facing metadata uses stable IDs; room and scene names remain internal.
const displayMetadata={
 "1": {
  "title": "Survival Island",
  "subtitle": "Three crystals. One dragon-sized escape."
 },
 "2": {
  "title": "The Sleepy City Rescue",
  "subtitle": "Can you wake an entire city?"
 },
 "3": {
  "title": "The Midnight Castle",
  "subtitle": "Break a mysterious ghostly curse."
 },
 "4": {
  "title": "The Lost City of Atlantis",
  "subtitle": "Explore the ruins and rescue the queen."
 },
 "5": {
  "title": "The Candy Kingdom",
  "subtitle": "Something strange is happening in Candy Kingdom."
 },
 "6": {
  "title": "The Cursed Carnival",
  "subtitle": "Someone has stolen midnight!"
 },
 "7": {
  "title": "The Mystery Mansion",
  "subtitle": "A diamond, a detective, and unlimited tuna."
 },
 "8": {
  "title": "The School of Forbidden Magic",
  "subtitle": "Save a school full of magical secrets."
 },
 "9": {
  "title": "The Moonbase Mail Run",
  "subtitle": "Deliver special letters on the moon."
 },
 "10": {
  "title": "The Firefly Forest",
  "subtitle": "Follow the lights through the forest."
 },
 "11": {
  "title": "The Penguin Post Office",
  "subtitle": "Deliver snow mail and rescue a seal."
 },
 "12": {
  "title": "The Missing Pirate Map",
  "subtitle": "Hunt for Captain Buttons’ missing treasure map."
 },
 "13": {
  "title": "Dinosaur Valley Rescue",
  "subtitle": "Help a baby dinosaur find its family."
 },
 "14": {
  "title": "The Cloud Bakery",
  "subtitle": "Bake a magical picnic above the clouds."
 },
 "15": {
  "title": "The Clockwork City",
  "subtitle": "Fix the festival, one clever cog at a time."
 },
 "16": {
  "title": "The Coral Express",
  "subtitle": "Get the underwater train back on track."
 },
 "17": {
  "title": "The Library of Lost Dreams",
  "subtitle": "Find the stories that forgot their endings."
 },
 "18": {
  "title": "The Starlight Observatory",
  "subtitle": "Send a signal to a lost star."
 },
 "19": {
  "title": "The Crooked Fountain",
  "subtitle": "Rescue a wizard’s runaway toothbrush."
 },
 "20": {
  "title": "The Ghost Post Office",
  "subtitle": "Who took Oliver’s birthday invitations?"
 },
 "21": {
  "title": "The Volcano Picnic",
  "subtitle": "Find a safe path to the picnic."
 },
 "22": {
  "title": "Beta’s Twisty Delivery",
  "subtitle": "A robot with a sandwich for a button!"
 },
 "23": {
  "title": "The Secret Under the Rugs",
  "subtitle": "Find the missing key beneath the rugs."
 },
 "24": {
  "title": "The Upside-Down Palace",
  "subtitle": "Find the queen’s missing magic wand."
 },
 "25": {
  "title": "The Goblin’s Treasure Shop",
  "subtitle": "Trade gems to unlock the candy vaults."
 },
 "26": {
  "title": "Pickles’ Feather Shield",
  "subtitle": "Build a magical shield with a feather."
 },
 "27": {
  "title": "The Midnight Animal Parade",
  "subtitle": "Untangle a very mixed-up parade."
 },
 "28": {
  "title": "The Magical Cauldron",
  "subtitle": "Discover the potion’s changing secret pattern."
 },
 "30": {
  "title": "The Time-Travel Picnic",
  "subtitle": "Fix the clock before the picnic starts."
 },
 "31": {
  "title": "The Snowflake Letter",
  "subtitle": "Decode a magical letter to winter."
 },
 "32": {
  "title": "The Ghost’s Seat Shuffle",
  "subtitle": "Who belongs in each seat?"
 },
 "33": {
  "title": "The Lantern Towers",
  "subtitle": "Light the way for a lost airship."
 },
 "34": {
  "title": "The Stone Bridge",
  "subtitle": "Build a bridge from matching stones."
 },
 "35": {
  "title": "The Robot’s Endless Loop",
  "subtitle": "Catch a robot that never stops walking."
 },
 "37": {
  "title": "The Four Gate Festival",
  "subtitle": "Find the right gate for every creature."
 },
 "38": {
  "title": "The Dragon Egg Rescue",
  "subtitle": "Collect eggs for the dragon nursery."
 },
 "39": {
  "title": "The Crystal Lighthouse",
  "subtitle": "Light the harbor with three magical crystals."
 },
 "40": {
  "title": "The Singing Window",
  "subtitle": "Repair a window that sings!"
 },
 "41": {
  "title": "The Mystery of Four Maps",
  "subtitle": "Only one treasure map is real."
 },
 "42": {
  "title": "The Lantern Gardens",
  "subtitle": "Create four matching festival gardens."
 }
};
// Clone each display record so importing the catalog cannot rename original campaign definitions.
for(let i=0;i<campaigns.length;i++){const c=campaigns[i],m=displayMetadata[c.id];if(m&&!c.retired)campaigns[i]={...c,...m};}
for(let i=0;i<campaigns.length;i++)campaigns[i]=(typeof module!=='undefined'?require('./reflection-activities.js'):root.ReflectionActivities).decorate(campaigns[i]);
const sourceCampaigns=structuredClone(campaigns);
const mergerPlans=typeof module!=='undefined'?require('./merger-plans.js'):root.AdventureMergerPlans;
const mergerContent=typeof module!=='undefined'?require('./merger-content.js'):root.AdventureMergerContent;
const activePlans=mergerPlans.plans.filter(p=>mergerPlans.enabled.includes(p.id));
mergerContent.apply(campaigns,sourceCampaigns,activePlans);
const consolidationDefinitions=consolidations.configure(sourceCampaigns,activePlans,campaigns);
for(const d of consolidationDefinitions){
 const host=campaigns.find(c=>c.id===d.host);
 host.sourceScenes=d.mappings.map(m=>({adventure:m.from.adventure,scene:m.from.scene,index:d.sources.find(s=>s.adventure===m.from.adventure).scenes.findIndex(s=>s.id===m.from.scene),to:host.scenes.findIndex(s=>s.id===m.to.scene)}));
 for(const id of d.retired)Object.assign(campaigns.find(c=>c.id===id),{retired:true,mergedInto:d.host});
}
Object.defineProperty(campaigns,'sourceCampaigns',{value:sourceCampaigns});
const api={campaigns,sourceCampaigns,consolidationDefinitions,rooms,roomAdventureIDs,validateRoomIDs,originalIDs:original.campaigns.map(c=>c.id),visibleCampaigns:campaigns.filter(c=>!c.retired),canonicalID:id=>campaigns.find(c=>c.id===id)?.mergedInto||id,byRoom:id=>campaigns.find(c=>!c.retired&&c.scenes.some(s=>s.puzzle.roomID===id))};if(typeof module!=='undefined')module.exports=api;root.AdventureCatalog=api;
})(typeof window!=='undefined'?window:globalThis);
