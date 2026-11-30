const test = require('node:test');
const assert = require('node:assert/strict');
const guide = require('../health-guide');

test('arm pain offers choices, urgency bypasses matching, and unknown stays unknown', async () => {
 const local = text => guide(text, () => null, false);
 assert.deepEqual((await local('my arm is hurting')).services,['orthopedics','gp']);
 assert.equal((await local('arm and chest pain')).urgent,true);
 assert.deepEqual((await local('not sure')).services,[]);
});
test('GPT is consulted before requiring a keyword; validates catalogue and falls back', async t => {
 const original = process.env.OPENAI_API_KEY;process.env.OPENAI_API_KEY='test-only';
 t.after(()=>{if(original===undefined)delete process.env.OPENAI_API_KEY;else process.env.OPENAI_API_KEY=original});
 const reply=services=>async()=>({ok:true,json:async()=>({choices:[{message:{content:JSON.stringify({services,urgent:false})}}]})});
 assert.deepEqual((await guide('something unfamiliar',()=>null,true,reply(['gp']))),{source:'GPT',services:['gp'],urgent:false});
 assert.equal((await guide('my arm hurts',()=>null,true,reply(['invented']))).source,'local');
});
