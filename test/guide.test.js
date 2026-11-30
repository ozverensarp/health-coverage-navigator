const test = require('node:test');
const assert = require('node:assert/strict');
const guide = require('../health-guide');

test('local service choices in English and Portuguese', () => {
 for(const text of ['my arm is hurting','dor no braço'])assert.deepEqual(guide(text,()=>null).services,['orthopedics','gp']);
 assert.deepEqual(guide('gripe',()=>null).services,['gp']);
 assert.deepEqual(guide('my dentist suggested a crown',()=>'crown').services,['crown']);
});
test('emergency warning takes precedence and unknown symptoms stay unresolved', () => {
 assert.equal(guide('arm and chest pain',()=>null).urgent,true);
 assert.deepEqual(guide('not sure',()=>null).services,[]);
});
