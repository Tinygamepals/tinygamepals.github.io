const V=require('../../games/legendary-adventurers/variety-puzzles.js');
function solve(a,p){
 const click=text=>{const b=a.$('puzzleControls').querySelectorAll('button').find(b=>b.textContent===text);if(!b)throw Error('Missing '+text);b.click();};
 if(p.type==='escape-balance'){const X=require('../../games/legendary-adventurers/escape-puzzles.js');let trials=[],candidates=Array.from({length:p.boxes},(_,i)=>i+1);while(candidates.length>1){const count=Math.ceil(candidates.length/3),left=candidates.slice(0,count),right=candidates.slice(count,count*2);click('Clear pans');click('Left pan');for(const n of left)a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-scale-box')===String(n)).click();click('Right pan');for(const n of right)a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-scale-box')===String(n)).click();click('Weigh boxes');trials.push({left,right,result:X.resultFor(left,right,p.heavy)});candidates=X.candidates(p,trials);}a.$('heavyBoxAnswer').value=String(candidates[0]);a.$('heavyBoxAnswer').emit('input');a.$('puzzleControls').querySelectorAll('form')[0].emit('submit');}
 else if(['escape-digital','escape-cipher','escape-punch','escape-wheel'].includes(p.type)){const X=require('../../games/legendary-adventurers/escape-puzzles.js');a.$('escapeAnswer').value=['escape-digital','escape-wheel'].includes(p.type)?p.answer:p.type==='escape-punch'?X.punchAnswer(p):X.cipherAnswer(p);a.$('escapeAnswer').emit('input');a.$('puzzleControls').querySelectorAll('form')[0].emit('submit');}
 else if(p.type==='escape-shoes'){for(const direction of require('../../games/legendary-adventurers/escape-puzzles.js').shoeAnswer(p))click(direction==='up'?'↑ Up':'↓ Down');click('Check shoe code');}
 else if(p.type==='tile-fit'){const T=require('../../games/legendary-adventurers/tiling-puzzles.js'),cells=T.solve(p,{limit:1}).solutions[0];if(!cells)throw Error('Unsolvable tiling');for(const piece of p.pieces){a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-fit-piece')===piece.id).click();for(let i=0;i<cells.length;i++)if(cells[i]===piece.id)a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-fit-cell')===String(i)).click();}click('Check fit');}
 else if(p.type==='layer-lift'){for(const id of require('../../games/legendary-adventurers/layer-puzzles.js').solve(p))click(id);click('Check order');}
 else if(p.type==='tower-view'){require('../../games/legendary-adventurers/tower-puzzles.js').photo(p).forEach((on,i)=>{if(on)a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-view-cell')===String(i)).click();});click('Check photo');}
 else if(p.type==='word-detective'){a.$('wordAnswer').value=p.answer;a.$('wordAnswer').emit('input');a.$('puzzleControls').querySelectorAll('form')[0].emit('submit');}
 else if(p.type==='date-sort'){for(const card of [...p.cards].sort((a,b)=>V.dateKey(a)-V.dateKey(b)))a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-date-id')===card.id).click();click('Check timeline');}
 else if(p.type==='one-liar')click(V.liarSolutions(p)[0].liar);
 else if(p.type==='score-path'){for(const cell of V.pathOptimum(p).route.slice(1))a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-path-cell')===String(cell)).click();click('Check route');}
 else if(p.type==='letter-charades')click('My friend guessed the letter');
 else if(p.type==='balance-pose'){click('Start 10 seconds');a.tick(10000);click('I held the pose');}
 else return false;
 return true;
}
module.exports=solve;
