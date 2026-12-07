const test=require('node:test'),assert=require('node:assert/strict'),E=require('../../games/legendary-adventurers/board-engine.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js'),Main=require('../../games/legendary-adventurers/engine.js'),Plans=require('./solution-actions.cjs');
const p=C.rooms.find(p=>p.id==='robot-rescue'),program=E.robotShortest(p),count=[...program].filter(c=>c==='L').length;
const answer=(s,value)=>E.reduce(p,s,{kind:'left-turn-answer',value});
test('all shortest alternatives use their own left-turn counts, not a hardcoded answer',()=>{
 const candidate={...p,data:{grid:['....','###.','#...','...#'],start:[0,3],goal:[3,0],facing:'E'}},solutions=['FFLFLLLFLFF','FLFLLLFFLFF'];
 assert.equal(E.robotShortest(candidate).length,solutions[0].length);
 for(const commands of solutions){let s=E.session(candidate);for(const value of commands)s=E.reduce(candidate,s,{kind:'command',value});s=E.reduce(candidate,s,{kind:'left-turn-answer',value:String([...commands].filter(c=>c==='L').length)});assert(E.reduce(candidate,s,{kind:'check'}).solved);}
});
