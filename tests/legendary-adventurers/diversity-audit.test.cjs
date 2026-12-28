const test=require('node:test'),assert=require('node:assert/strict'),A=require('../../scripts/audit_adventurer_diversity.cjs');
test('authored puzzles have no exact duplicate configurations across chapters',()=>{
 const result=A.audit();
 assert(result.adventures>=30);assert(result.stars>=177);
 assert.deepEqual(result.rawDuplicates,[]);
});
