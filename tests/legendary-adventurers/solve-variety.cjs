const V=require('../../games/legendary-adventurers/variety-puzzles.js');
function solve(a,p){
 const click=text=>{const b=a.$('puzzleControls').querySelectorAll('button').find(b=>b.textContent===text);if(!b)throw Error('Missing '+text);b.click();};
 if(p.type==='tile-fit'){const T=require('../../games/legendary-adventurers/tiling-puzzles.js'),cells=T.solve(p,{limit:1}).solutions[0];if(!cells)throw Error('Unsolvable tiling');for(const piece of p.pieces){a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-fit-piece')===piece.id).click();for(let i=0;i<cells.length;i++)if(cells[i]===piece.id)a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-fit-cell')===String(i)).click();}click('Check fit');}
 else if(p.type==='layer-lift'){for(const id of require('../../games/legendary-adventurers/layer-puzzles.js').solve(p))click(id);click('Check layers');}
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
