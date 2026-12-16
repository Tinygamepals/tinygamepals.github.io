(function(root){
'use strict';
// Strategy prompts only. Never interpolate answers, solution paths or filled boards.
const strategies={
 tile_placement:['Start with the largest piece and look at the corners it could fit.','Count the uncovered squares. Can the remaining pieces cover them without changing shape?'],
 partition:['Every section needs the same outline and exactly one marked object. Try the outer edges first.','After placing a garden, check that the leftover space can still hold matching shapes. Turning or flipping is allowed.'],
 arrow_reflection:['The arrow nearest the mirror stays nearest the mirror.','Reverse the order and flip left and right. Up and down stay the same.'],
 reflection:['A side mirror keeps symbols in the same row. Compare the left and right edges.','The middle column stays in the middle. Think about where each outside column lands.'],
 weighted_path:['Compare the energy of whole routes, not just the next step. The start is free.','Try different first steps. A route with more low-cost tiles may beat one that crosses an expensive tile.'],
 restricted_navigation:['Track which way the robot faces after every turn. A turn is not a forward step.','Repeated left turns can change its heading without a right-turn button. Compare complete programs, including turns.'],
 layer_order:['Look at the overlapping edges. A covered rug cannot be the first one lifted.','Imagine one rug removed, then inspect the remaining overlaps again.'],
 top_view:['A camera directly above sees positions, not a side silhouette.','Imagine each stack pressed down into its own floor square. Empty squares stay empty.'],
 resource_exchange:['Check what each trade takes away and what it adds. Keep the supplies together.','Try making useful bundles of coins before buying keys. Check whether any remaining supplies could still be traded.'],
 balance:['Replace a gem with the things that balance it, without changing the weight.','Express each kind of gem using feathers, then combine the groups on the scale.'],
 ordering:['Place the friend with a fixed position first. Treat an immediately-following pair as a little block.','Try the block in different places, checking the neighbor restriction each time.'],
 sequential_transform:['Finish one spell on the whole row before starting the next spell.','For a simultaneous swap, use a copy of the old row so a changed rune is not changed twice.'],
 coordinate_decode:['Find the column letter first, then the row number.','Mark each coordinate as you use it so the collected letters stay in the right order.'],
 clock:['Read the hour and minute hands, reversing the mirror if needed.','For before or after questions, split the duration into hours and minutes.'],
 fold_unfold:['Imagine unfolding the paper one crease at a time.','A punch passes through several layers. Reflect its position across each fold line, without counting a position twice.'],
 reverse_swaps:['Work backward from the final row, starting with the most recent swap.','Write down the new row after each undo so you do not mix two stages together.'],
 graph_coloring:['Look for a small group of towers where every tower is connected to every other.','A rune can be reused on towers without a wire between them. Check every wire after painting.'],
 domino_chain:['Match the next stone to the current bridge tip, while remembering the required finish.','A loop may let you use more stones before you cross to the finish. Test whether the remaining stones can still connect.'],
 cycle_prediction:['Find a whole loop that returns the robot to its starting station.','Skip complete loops, then trace only the moves left over.'],
 voxel_reconstruction:['Compare the damaged stack with the builder’s plan. Lower cubes still count.','Count one stack at a time, including cubes hidden behind or beneath another cube.'],
 constraint_assignment:['Start with the creature that has the fewest allowed gates.','Once a gate is taken, cross it off for the other creatures and reconsider their choices.'],
 resource_optimization:['Compare useful bundles of trades rather than making one trade at a time.','Try several combinations inside the spark budget. Leftovers are allowed; check whether another egg could still be bought.'],
 subset_sum:['Calculate the value of each pack from its visual arrangement, if shown.','Choose a combination that reaches the target without exceeding it.'],
 latin_grid:['Find a row or column with very few empty panes.','Cross out symbols already used in both that row and that column. Keep the etched clues unchanged.'],
 set_deduction:['Test one candidate map against every other copy.','A candidate must satisfy every comparison; a single failed comparison rules it out.']
};
function hints(p){if(p.activityHints)return [...p.activityHints];if(p.review)return (typeof module!=='undefined'?require('./reasoning-puzzles.js'):root.ReasoningPuzzles).hints(p);if(p.exchange)return (typeof module!=='undefined'?require('./arithmetic-puzzles.js'):root.ArithmeticPuzzles).exchangeHints(p);if(p.twoStepMath)return (typeof module!=='undefined'?require('./arithmetic-puzzles.js'):root.ArithmeticPuzzles).hints(p);if(p.audit?.kind==='order')return ['Place any fixed first or last item, then keep the immediately-following pair together.','Try the remaining positions and check every clue, especially restrictions about neighbors.'];if(p.audit?.kind==='turns')return ['Point a finger in the starting direction. Rotate it once for each turn without moving forward.','Left and right are relative to the direction you are facing after the previous turn.'];if(p.audit?.kind==='swaps')return ['Track the same two seats through every swap.','Compare a pair of swaps with a single swap before counting the full set.'];if(p.mechanic)return [...(strategies[p.mechanic]||['Try a small example before committing to a plan.','Check each rule separately, then combine the rules.'])];
 if(p.type==='inspection')return p.hints||['Inspect each clue carefully and compare what they tell you.','Find the one option that fits every clue together.'];
 switch(p.type){
 case'gear-train':return ['Think about how many teeth move past the point where two gears meet.','Adjacent gears turn in opposite directions.'];
 case'railway-switches':return ['Trace one train at a time from its starting switch to the end of the track.','Keep both trains off the sidings first, then check whether S3 should be straight or crossed.'];
 case'subset-sum':return ['Find the value of each option first, then look for a combination that hits the exact target.','Try swapping one item out if your total is a little too high or too low.'];
 case'grid-select':return ['Trace carefully one square at a time on the grid.','Double-check the direction of each step before confirming your square.'];
 case'escape-wheel':return ['Keep your place after each turn; do not return to the start between turns.','Eight basket steps make a full circle. A counterclockwise turn moves against the clock arrow.'];
 case'escape-punch':return ['Match each dark hole’s position to the punch key. Ignore the circles that are not punched.','Decode one tag at a time, adding only its punched values. Keep a separate digit for each tag.'];
 case'escape-balance':return ['Put equal-sized groups on the pans so a heavier side tells you something useful. Boxes left off the scale matter too.','If a weighing balances, the heavier box was not on either pan. Otherwise it was on the heavier pan. Use your next weighing to separate the remaining possibilities.'];
 case'escape-digital':return p.orientation==='mirror'?['Imagine the whole display reflected across a vertical mirror.','Consider both the shape of each digit and the order of the digits. Keep any zero.']:['Imagine rotating the entire display halfway around, rather than flipping just one digit.','After turning it in your mind, read from the new left edge to the new right edge.'];
 case'escape-cipher':return ['Start with the card marked first. Match its picture to the picture key.','Carry the matching letter to the second key to find a digit. Repeat in card-number order.'];
 case'escape-shoes':return ['Look for a connection between the numbers on the shoes and the lock.','Find the wider toe end of each shoe. Its heel is at the other end. You can undo a step to change your idea.'];
 case'tile-fit':return ['Count the squares in each piece and look at the board edges.','Turning changes a piece’s direction, but flipping is not allowed. Check the spaces left for the other pieces.'];
 case'layer-lift':return ['Inspect the edges where two objects cross. An uninterrupted edge belongs to the upper object.','Imagine setting aside your chosen top object, then consider which remaining object would be uncovered. The picture stays fixed.'];
 case'tower-view':return ['Find the labelled camera side first. Imagine looking straight across at ground level.','A taller stack hides a shorter stack in the same line of sight. Check which side of the photo is on your left.'];
 case'word-detective':return ['A clue with no matching letters rules out every letter in that word.','Keep track of letters and positions separately. Check a possible word against every clue.'];
 case'date-sort':return ['Compare the years first. Only compare months when the years match.','When the year and month are the same, compare the day numbers.'];
 case'one-liar':return ['Try assuming one friend is lying and every other statement is true.','Check whether exactly one possible key-holder fits that assumption. Two false statements would break the rule.'];
 case'score-path':if(Number.isInteger(p.budget))return ['Try routes through the cheaper tiles, but remember you must spend all of the stones.','Avoid spending too much too early. Undo a move and compare another route to the finish.'];return ['Compare the points earned by different routes, not just the number of steps.','A pear adds three points, but a wall takes away six. Undo a move to compare another branch while avoiding the water.'];
 case'letter-charades':return ['Think about the straight or slanted lines in the letter.','Try changing the angle of your arms or legs. Look at the whole shape.'];
 case'balance-pose':return ['Look at one still spot and move into the pose slowly.','Try the seated version or a hand on a steady chair. Restart the timer whenever you need another try.'];
 case'number-memory':return [];
 case'birthday':return ['Count the months from January to find your month’s number.','Compare the three months from the start of the year. Matching months may stand next to one another.'];
 case'poses':return ['Read one pose card and copy its small movements. Seated movements count.','Choose a different card if you prefer, then try its exact instructions.'];
 case'reflection':return ['Think about what would help the character or show something you learned.','Choose the idea you like best.'];
 case'number':return /comes next/i.test(p.prompt)?['Compare neighboring terms. Look for a change that repeats.','Use the same change to extend the pattern, then check earlier terms.']:['Draw small groups or make a quick sketch of the situation. Decide which operation the story needs.','Work one step at a time. Check your result by reversing the operation or regrouping your sketch.'];
 case'expression':{
 if(p.make24Pool){const cards=[...p.operands].sort((a,b)=>a-b).join(',');const hints={'1,2,3,9':['Try multiplying two cards to get close to 24.','Can the two smaller cards reduce that product?'],'2,4,5,6':['Try a product slightly larger than 24.','Can the other two cards remove the extra amount?'],'2,3,7,7':['Try doubling one of the repeated cards.','Can the remaining two cards make up the difference?'],'2,3,4,8':['Think of a factor of 24 that pairs with 8.','Use brackets to combine the other three cards first.']};if(hints[cards])return hints[cards];}
 return ['Use every number card exactly once. Parentheses can change which part happens first.','Work backward from the target and try different operation choices.'];}

 case'code':return p.clues?['Start with a clue that has no matching digits. Cross out what that clue rules out.','Track a digit’s possible positions separately from whether the digit is present.','Test a tentative code against every clue. If a clue fails, revisit that assumption.']:['Copy one digit for each clue group, in the same order.','Keep every position, including any zero. Compare the code with the clue groups before checking.'];
 case'sequence':if(p.pilotDelivery)return ['Look for a guest whose place is fixed, then consider the remaining envelopes.','Treat guests that must be consecutive as a pair. Check the neighbor rule against your whole delivery plan.'];if(p.sequenceVersion==='icing-v1')return ['Work through one spell at a time, using the starting tray as your reference.','Reversing changes positions. The second spell changes colors without moving them.'];return p.counting?['Count forward one number at a time.','Look at the numbers just before and after each gap.']:['Use the instruction card as a reference and follow one position at a time.','Split a long row into small chunks. For a mirrored melody, compare the two halves.'];
 case'memory':if(p.recallMode==='missing-object')return ['Match each remaining item back to the set you studied.','Check every item from your memory list one by one to find the missing one.'];if(p.recallMode==='backward')return p.recallKind==='numbers'?['Study the sequence clearly, then start with the last number and work backward.','Keep the reverse order steady all the way back to the first number.']:['Start with the very last item you saw and work backward one step at a time.','Picture the list in reverse from fifth down to first.'];return p.recallKind==='numbers'?['Rehearse the numbers in pairs or small groups before hiding them.','For two-digit numbers, say each whole number aloud in your mind. Keep the pairs in the same order.']:['Connect the objects with a silly story, or rehearse them in little groups.','Recall the groups first, then the order inside each group. Take your time.'];
 case'logic':return ['Pretend each candidate has the key, one candidate at a time.','For each possibility, count how many statements would be true. Keep only possibilities that satisfy the rule.'];
 case'choice':return ['Look for a clue that directly matches what the question asks.','Compare every option with all the clues, not just one clue.'];
 case'grid':return ['Use each digit once. Check a nearly finished row, column, or diagonal.','Think about the center and opposite pairs. After placing a digit, recheck every line that uses it.'];
 case'jug':return ['Use filling, emptying, and pouring to create a smaller leftover amount.','Watch both the water and the empty space. A leftover measurement may be useful in a later pour.'];
 case'rotation':return ['Start at an entrance and inspect which tile edges need to meet.','Corners turn a path; straight pieces carry it across. Trace a possible connection and work one tile at a time.'];
 case'maze':return p.currents?['Arrow tiles only let you move in the direction of the current. Avoid loops that trap you.','Plan a route around blocked squares that meets each needed current arrow in order.']:['Look for a route around the walls before moving.','Use a landmark or a clear edge to break the route into smaller parts.'];
 case'physical':return ['Small seated gestures, drawings, or pretend friends count too.','Take turns and make sure everyone gets to participate.'];
 case'performance':return ['Use your hands or body; seated gestures count too.','Keep the card hidden and try another gesture so the other person can guess.'];
 case'equal-sector':return ['Every slice needs to be the same size all the way around the cake.','Compare the spaces between neighboring cuts so none are wider or narrower than the others.'];
 default:return ['Try a smaller part of the puzzle first.','Check one rule at a time, then combine what you learned.'];
 }}
// Authored copy (hint-copy.js) wins: a scene's own array, a shared ladder name, or a variant table keyed by the generated puzzle.
function authored(key,p){
 const copy=root.HintCopy;let e=copy?.scenes[key];if(e===undefined)return undefined;
 if(e&&!Array.isArray(e)&&typeof e==='object')e=e[p?.twoStepMath?p.twoStepMath.kind:[...(p?.operands||[])].sort((a,b)=>a-b).join(',')];
 return typeof e==='string'?copy.ladders[e]:e;
}
const api={hints,authored};if(typeof module!=='undefined')module.exports=api;root.HintPolicy=api;
})(typeof window!=='undefined'?window:globalThis);
