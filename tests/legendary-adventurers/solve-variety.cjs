const V=require('../../games/legendary-adventurers/variety-puzzles.js');
function solve(a,p){
 const click=text=>{const b=a.$('puzzleControls').querySelectorAll('button').find(b=>b.textContent===text);if(!b)throw Error('Missing '+text);b.click();};
 if(p.type==='date-sort'){for(const card of [...p.cards].sort((a,b)=>V.dateKey(a)-V.dateKey(b)))a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-date-id')===card.id).click();click('Check timeline');}
 else if(p.type==='one-liar')click(V.liarSolutions(p)[0].liar);
 else if(p.type==='score-path'){for(const cell of V.pathOptimum(p).route.slice(1))a.$('puzzleControls').querySelectorAll('button').find(b=>b.getAttribute('data-path-cell')===String(cell)).click();click('Check route');}
 else if(p.type==='letter-charades'){click('Hide my letter');a.$('charadeGuess').value=p.letter;a.$('charadeGuess').emit('input');a.$('puzzleControls').querySelectorAll('form')[0].emit('submit');}
 else if(p.type==='balance-pose'){click('Start 10 seconds');a.tick(10000);click('I held the pose');}
 else return false;
 return true;
}
module.exports=solve;
