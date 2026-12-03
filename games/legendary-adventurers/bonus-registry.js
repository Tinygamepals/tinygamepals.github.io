(function(root){
'use strict';
const E=typeof module!=='undefined'?require('./bonus-engine.js'):root.BonusEngine;
const definitions={
 'rune-floor':['Rune Floor Workshop','Explorer','🧩','Choose a piece, then tap the floor squares it should cover. Fit L, I, and dot with no gaps or overlaps.',['Choose pieces and tap floor squares.','Check that each piece keeps its shape when turned.']],
 'ghost-mirror':['Oliver’s Mirror Mail','Explorer','🪞','A mirror stands at the right edge of the rune card. Rebuild the image you would see in the mirror.',['Place the picture symbols.','Work out which positions switch across the mirror.']],
 'lava-crossing':['The Sleepy Volcano Trail','Adventurer','🌋','Plan a trail from the paw to the flag, moving right or down. Each new tile uses its number of energy. Find the gentlest route.',['Steer the explorer.','Compare routes and save the most energy.']],
 'robot-rescue':['Beta’s Left-Turn Delivery','Adventurer','🤖','Guide Beta to the medicine with the fewest commands. Beta faces right at first and can only go forward or turn left.',['Tap Forward and Left.','Find the shortest program, including turns.']],
 'carpet-clues':['Whiskers’ Rug Mystery','Adventurer','🗝️','Plan a top-to-bottom rug-lifting order. A rug must be uncovered before it can lift. The key waits underneath them all.',['Choose rug names.','Read which edges cover which other rugs.']],
 'sky-castle':['Coral’s Sky Camera','Explorer','🪸','Coral photographs the towers from directly above. Tap every square that would have a tower in the photo.',['Mark the photo squares.','Ignore height and look for occupied positions.']],
 'goblin-market':['The Goblin Key Shop','Adventurer','🛒','Trade your gems into coins, then trade coins into keys. Make as many keys as the stall allows. Leftover coins are fine.',['Make trades and watch the treasure tray.','Plan the trades without losing any resources.']],
 'dragon-scale':['Pickles’ Feather Balance','Adventurer','⚖️','Two feathers balance a moon. A moon and a feather balance a sun. How many feathers on the right would balance two suns and one moon? Type your answer.',['Add and remove feathers.','Replace each gem with equal weight.']],
 'carnival-parade':['The Animal Parade','Adventurer','🎪','Choose a parade order: Cat leads; Frog follows Owl immediately; Fox cannot stand beside Cat.',['Line up the animal cards.','Keep every clue true at the same time.']],
 'color-cauldron':['The Shape-Safe Cauldron','Adventurer','🫧','Predict the final rune row: swap every red R with blue B together; turn green G into yellow Y; then swap the two end runes.',['Paint the rune row.','Track one whole spell at a time.']],
 'star-chart':['The Sea-Star Message','Explorer','⭐','Follow A1, A2, then B2. Tap a column letter and row number’s square to collect the secret message.',['Find and tap the stars.','Read column first, then row.']],
 'clock-portal':['The Clockwork Picnic Portal','Explorer','🕰️','The portal clock starts at seven. Move it forward one hour and a half, using 90 minutes in all.',['Move the clock hands.','Combine time jumps that make exactly 90 minutes.']],
 'frost-fold':['The Frost Paper Workshop','Legendary','❄️','Fold the right half onto the left, then the bottom onto the top. The little folded sheet has two punched holes. Predict every hole on the open sheet.',['Mark possible holes on the big sheet.','Undo each fold in your head, one at a time.']],
 'ghost-swap':['The Ghost’s Mixed-Up Seats','Expert','👻','The ghost swapped seats 1 & 4, then 2 & 3, then 1 & 2. The final row is Owl, Fox, Cat, Bat. Rebuild the starting row.',['Arrange the animal seats.','Run the swaps backward to find where everyone began.']],
 'tower-network':['The Three-Rune Tower Network','Legendary','🏯','Give every tower a rune. Towers linked by a wire need different runes. Use as few rune types as possible.',['Paint the towers.','Spot a triangle, then reuse runes where no wire connects.']],
 'stone-bridge':['The Matching-Stone Bridge','Legendary','🪨','Start at 1 and finish at 4. Lay the longest bridge you can. Stone ends must match; each stone can be used only once. Stones turn to fit.',['Choose the next matching stone.','Decide when to loop around and when to reach the far bank.']],
 'patrol-clock':['The Robot’s Repeating Patrol','Expert','🛰️','The patrol goes A, B, C, D, C, B, then repeats. It starts at A before any moves. Where will it be after 23 moves?',['Choose the destination station.','Use full loops instead of counting every move.']],
 'temple-blocks':['The Missing Coral Cubes','Expert','🧱','The plan shows the temple’s full stack heights. The marked stack has only one cube left. Rebuild it, then choose the total number of cubes.',['Add cubes to the broken stack.','Include cubes hidden underneath the others.']],
 'creature-gates':['The Creature Gatekeepers','Expert','🚪','Assign one gate to each creature. Owl needs Sun. Fox needs Leaf or Moon. Bat cannot use Sun, Leaf, or Star. Frog cannot use Moon.',['Send creatures to gates.','Start with the most restricted creatures.']],
 'dragon-trade':['The Dragon-Egg Exchange','Expert','🥚','Spend up to 17 sparks. Four sparks buy three moons; three sparks buy two moons. Two moons buy an egg. Bring back as many eggs as you can.',['Try trades and watch the supplies.','Compare useful trade bundles rather than doing long calculations.']],
 'crystal-reactor':['The Three-Crystal Reactor','Expert','💎','Turn on exactly three different crystals. Together they must light the reactor with 24 energy. More than one combination may work.',['Switch crystals on and off.','Look for a pair that makes the remaining energy.']],
 'rune-security':['The Rune Security Window','Expert','🪟','Fill the empty window panes. Each row and each column needs Sun, Moon, Leaf, and Star once. The etched panes cannot change.',['Place runes in empty panes.','Use both the row and column to eliminate possibilities.']],
 'map-forgery':['The Four Treasure Maps','Expert','🗺️','One map is real. Every other map shares exactly two marked places with the real one. Compare the copies and choose the real map.',['Point out matching landmarks.','Test a map against every other map.']],
 'kingdom-split':['The Lantern Garden Festival','Legendary','🏮','Make four matching L-shaped gardens. Each needs four squares and exactly one lantern. Gardens may turn or flip, but cannot overlap.',['Paint a garden’s squares.','Keep the shapes matching and give every garden one lantern.']]
};
const guides={
 'rune-floor':'The bent piece covers three cells, the straight piece two, and the dot one. Every floor square belongs to exactly one piece; a different exact cover works too.',
 'ghost-mirror':'Reflection keeps the row and reverses the column: the left square goes to the right, the middle stays in the middle.',
 'lava-crossing':'One best route is down, right, down, right. Its four entered tiles each cost one energy, for four in total.',
 'robot-rescue':'Beta goes around the top of the wall. It needs six forward moves and seven left turns. Three left turns can replace one right turn.',
 'carpet-clues':'The leaf covers the sun, the sun covers the star, and the star covers the moon. Lift the uncovered rug first each time.',
 'sky-castle':'A photo from directly above shows one occupied square for each nonempty stack, however tall it is. Empty positions stay empty.',
 'goblin-market':'Three gems become six coins; the starting coin makes seven. Two groups of three buy two keys, leaving one coin.',
 'dragon-scale':'A moon is two feathers. A sun is a moon plus one feather, so three feathers. Two suns and a moon balance eight feathers.',
 'carnival-parade':'Cat must lead. Owl and Frog stay together in that order. Fox cannot stand beside Cat, so Fox is last.',
 'color-cauldron':'After the first spell: blue, green, red, blue, red. Then green becomes yellow. Finally, swap the two end runes.',
 'star-chart':'Column A, row 1 gives S; A2 gives E; B2 gives A. The message is SEA.',
 'clock-portal':'Move forward 60 minutes to eight, then 30 more to half past eight. The small hand belongs halfway between eight and nine.',
 'frost-fold':'Each punch passed through four layers. Reflect a hole left-to-right and top-to-bottom to find its four copies on the open sheet.',
 'ghost-swap':'Undo the most recent swap first: seats 1 and 2, then 2 and 3, then 1 and 4. Running those swaps backward restores the starting row.',
 'tower-network':'A triangle needs three different runes. The two triangles can reuse runes on towers without a connecting wire. Any renaming of three runes is valid.',
 'stone-bridge':'One route loops 1–2–3–1, then crosses to 4. It uses four stones. The extra 4–2 stone would leave that route at 2 instead of the required 4.',
 'patrol-clock':'Each six moves brings the robot back to A. After 18 moves it is at A again; five more moves take it to B.',
 'temple-blocks':'The marked stack needs four cubes and currently has one, so add three. Counting all complete stacks gives fourteen, including hidden lower cubes.',
 'creature-gates':'Bat can only use Moon. Owl needs Sun. Fox then uses Leaf, leaving Star for Frog.',
 'dragon-trade':'Six eggs are possible. One plan buys twelve moons with four big trades, costing sixteen sparks. A different optimal trade plan can work too.',
 'crystal-reactor':'With 11 energy already chosen, the other pair must total 13. Both 3 with 10 and 5 with 8 work. Each crystal is used once.',
 'rune-security':'Use the three etched runes in a row to identify its missing rune, then check its column. No row or column may repeat a rune.',
 'map-forgery':'Map A shares 1 and 2 with B, 1 and 3 with C, and 2 and 3 with D. Test every other map and one comparison will fail.',
 'kingdom-split':'Each garden has the same four-square L outline, possibly turned or flipped, and one lantern. The four gardens cover all sixteen squares without overlap.'
};
function merge(existing,incoming){const byID=new Map(existing.map(p=>[p.id,p]));for(const p of incoming){if(byID.has(p.id)){if(JSON.stringify(byID.get(p.id))!==JSON.stringify(p))throw Error('Conflicting stable puzzle ID: '+p.id);}else byID.set(p.id,p);}return [...byID.values()];}
function bounded(p){const d=p.data,m=p.mechanic;if(!d||JSON.stringify(d).length>12000)return false;
 const grid=d.grid||d.board||d.heights;if(grid&&(!Array.isArray(grid)||grid.length>6||grid.length<1||grid.some(r=>!r||r.length>6||r.length<1)))return false;
 if(['tile_placement','partition'].includes(m)){const w=m==='partition'?d.width:d.board[0].length,h=m==='partition'?d.height:d.board.length,pieces=m==='partition'?Array(4).fill(d.shape):Object.values(d.pieces);if(w>4||h>4||w<1||h<1||pieces.length>4||pieces.some(c=>c.length<1||c.length>4)||pieces.reduce((n,c)=>n+c.length,0)!==w*h)return false;}
 if(m==='resource_exchange'&&(!d.rules||d.rules.length!==2||d.rules[0][1]!=='emerald'||d.rules[0][3]!=='silver'||d.rules[1][1]!=='silver'||d.rules[1][3]!=='key'||Object.values(d.inventory).some(n=>!Number.isInteger(n)||n<0||n>30)||d.rules.some(r=>!Number.isInteger(r[0])||r[0]<1||r[0]>10||!Number.isInteger(r[2])||r[2]<1||r[2]>10)))return false;
 if(m==='resource_optimization'&&(!Number.isInteger(d.sparks)||d.sparks<1||d.sparks>24||d.trades.length>3||d.trades.some(r=>r.some(n=>!Number.isInteger(n)||n<1||n>10))||d.moonsPerEgg<1))return false;
 if(m==='fold_unfold'&&(!Number.isInteger(d.size)||d.size%2||d.size<2||d.size>8||d.holes.some(c=>c.some(n=>!Number.isInteger(n)||n<0||n>=d.size/2))))return false;
 if(m==='ordering'&&d.characters.length!==4||m==='reverse_swaps'&&d.final.length!==4||m==='constraint_assignment'&&(d.creatures.length!==4||d.gates.length!==4)||m==='graph_coloring'&&(d.nodes.length>6||d.colors.length>4)||m==='domino_chain'&&d.stones.length>7||m==='latin_grid'&&d.symbols.length!==4||m==='subset_sum'&&d.values.length>12)return false;
 return true;}
function create(records,existing=[]){return merge(existing,records).map(raw=>{const p=structuredClone(raw);try{const def=definitions[p.id];if(!def)throw Error('No verified rule adapter for this ID.');if(!bounded(p))throw Error('Instance exceeds validated bounds or has an invalid schema.');[p.title,p.tier,p.icon,p.instruction,p.roles]=def;p.guidance=guides[p.id];
 if(p.id==='crystal-reactor')p.hints=['Choose one crystal, then look for a pair with the remaining energy.','Try 11. Which two other crystals make 13?'];
 const proof=E.solve(p);if(!proof.examples.length||!proof.examples.every(s=>E.validate(p,s)))throw Error('No validated solution.');
 if(['reflection','ordering','reverse_swaps','constraint_assignment','latin_grid','set_deduction','coordinate_decode','fold_unfold','cycle_prediction'].includes(p.mechanic)&&proof.examples.length!==1)throw Error('Deduction instance is ambiguous.');
 p.enabled=true;p.validation={status:'validated',solutions:proof.examples.length,optimum:proof.optimum};
 }catch(error){p.enabled=false;p.validation={status:'disabled',reason:error.message};}return p;});}
const api={create,merge,definitions};if(typeof module!=='undefined')module.exports=api;root.BonusRegistry=api;
})(typeof window!=='undefined'?window:globalThis);
