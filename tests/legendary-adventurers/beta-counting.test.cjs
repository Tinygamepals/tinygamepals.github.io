const test=require('node:test'),assert=require('node:assert/strict'),E=require('../../games/legendary-adventurers/bonus-engine.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js'),Main=require('../../games/legendary-adventurers/engine.js'),{fixture}=require('./bonus-dom-support.cjs'),Plans=require('./solution-actions.cjs');
const p=C.rooms.find(p=>p.id==='robot-rescue'),program=E.robotShortest(p),count=[...program].filter(c=>c==='L').length;
const robotMain=(solved=false)=>{let s=Main.complete(Main.fresh(),22,0,0);s.active=22;s.positions[22]=1;if(solved)s=Main.complete(s,22,1,3);return s;};
const answer=(s,value)=>E.reduce(p,s,{kind:'left-turn-answer',value});
test('Beta requires a shortest complete program and the entered count; no auto-filled answer',()=>{
 let s=E.session(p);for(const value of program)s=E.reduce(p,s,{kind:'command',value});const history=structuredClone(s.undo);
 assert(!E.reduce(p,s,{kind:'check'}).solved);
 for(const value of ['',String(count+1),'-1','7.5','letters']){const entered=answer(s,value);assert(!E.reduce(p,entered,{kind:'check'}).solved);assert.deepEqual(entered.undo,history);assert.equal(E.restore(p,JSON.stringify(entered)).leftTurnEntry,value);}
 s=answer(s,String(count));assert(E.reduce(p,s,{kind:'check'}).solved);assert.deepEqual(s.undo,history);
 let long=E.session(p);for(const value of 'LLLL'+program)long=E.reduce(p,long,{kind:'command',value});long=answer(long,String(count+4));assert(!E.reduce(p,long,{kind:'check'}).solved);
 let unfinished=answer(E.session(p),'0');assert(!E.reduce(p,unfinished,{kind:'check'}).solved);
 assert.deepEqual(E.reduce(p,s,{kind:'reset'}),E.session(p));assert.equal(E.reduce(p,s,{kind:'undo'}).state.commands,program.slice(0,-1));
});
test('all shortest alternatives use their own left-turn counts, not a hardcoded answer',()=>{
 const candidate={...p,data:{grid:['....','###.','#...','...#'],start:[0,3],goal:[3,0],facing:'E'}},solutions=['FFLFLLLFLFF','FLFLLLFFLFF'];
 assert.equal(E.robotShortest(candidate).length,solutions[0].length);
 for(const commands of solutions){let s=E.session(candidate);for(const value of commands)s=E.reduce(candidate,s,{kind:'command',value});s=E.reduce(candidate,s,{kind:'left-turn-answer',value:String([...commands].filter(c=>c==='L').length)});assert(E.reduce(candidate,s,{kind:'check'}).solved);}
});
test('legacy saved programs, Undo, hints and completed credit remain valid',()=>{
 let old=E.session(p);for(const value of program.slice(0,5))old=E.reduce(p,old,{kind:'command',value});old.hints=1;const bytes=JSON.stringify(old);assert.deepEqual(E.restore(p,bytes),old);
 const a=fixture({main:robotMain(),bonus:{version:1,catalogVersion:2,entries:{[p.id]:old}},hash:'#adventure-22'});assert.equal(a.$('robotLeftTurns').value,'');assert.deepEqual(a.window.ReasoningAdventures.snapshot().entries[p.id],old);
 const legacy={...E.session(p),state:{commands:program},solved:true};assert(E.restore(p,JSON.stringify(legacy)).solved);
 let main=robotMain(true);const b=fixture({main,bonus:{version:1,catalogVersion:2,entries:{[p.id]:legacy}},hash:'#adventure-22'});assert(!b.$('bonusContinue').hidden);assert(b.$('robotLeftTurns').disabled);assert.equal(Main.stars(JSON.parse(b.campaignBytes()),22),2);
 assert.equal(E.restore(p,JSON.stringify({...legacy,leftTurnEntry:{bad:true}})),null);
});
test('Beta shows only the player command tokens and a raw numeric field; checks do not reveal counts',()=>{
 const a=fixture({main:robotMain(),hash:'#adventure-22'});a.action('left');const input=a.$('robotLeftTurns');assert.equal(input.inputMode,'numeric');input.value='';input.emit('input');a.$('bonusReset').click();Plans.perform(a,p.id);a.$('robotLeftTurns').value=String(count+1);a.$('robotLeftTurns').emit('input');a.$('bonusCheck').click();assert(a.$('bonusContinue').hidden);assert.match(a.$('bonusFeedback').textContent,/Count the left turns.*again/);assert(!a.$('bonusWidget').textContent.includes('commands, including turns'));
 assert.equal(a.$('bonusWidget').querySelectorAll('.robot-command').length,program.length);a.$('robotLeftTurns').value=String(count);a.$('robotLeftTurns').emit('input');a.$('bonusCheck').click();assert(!a.$('bonusContinue').hidden);
});
