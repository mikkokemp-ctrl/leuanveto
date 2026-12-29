import test from 'node:test'
import assert from 'node:assert/strict'
import {make,when,plan,test as race,cycleMax,initial,best,weekValues,effort,high} from '../src/plan.ts'
const c={...initial,body:80,max:50,post:52.5,april:56,step:.5}
const sessions=Array.from({length:plan.length*3},(_,i)=>i)
test('18 viikkoa ja kaksi kilpailua',()=>{
 assert.equal(sessions.length,54)
 assert.deepEqual(sessions.filter(race).map(when),['2027-02-13','2027-04-10'])
 for(const i of sessions){
  const e=make(i,c)
  assert.ok(e.rows.length>0)
  assert.ok(e.rows.every(r=>r.target===null||r.target>=0))
  assert.equal(e.max,i<18?50:i<42?52.5:56)
 }
 assert.equal(when(53),'2027-05-08')
 assert.equal(race(53),false)
 assert.equal(cycleMax(44,{...c,april:undefined}),52.5)
})
test('Huhtikuun viimeistely ja avauspaino',()=>{
 assert.equal(when(35),'2027-03-27')
 assert.equal(high(35),95)
 assert.equal(when(38),'2027-04-03')
 assert.equal(high(38),93)
 const reps=w=>sessions.filter(i=>Math.floor(i/3)===w&&!race(i)).flatMap(i=>make(i,c).rows).reduce((n,r)=>n+r.count,0)
 assert.deepEqual([9,10,11,12,13].map(reps),[29,23,17,14,6])
 assert.deepEqual([39,40].map(high),[75,70])
 assert.equal(when(40),'2027-04-07')
 assert.ok(sessions.filter(i=>i>41).every(i=>high(i)<=84))
})
test('Kisapäivänä kolme yritystä, nollatoisto ei ole tulos',()=>{
 for(const id of [17,41]){
  const e=make(id,c)
  assert.deepEqual(e.rows.map(r=>r.pct),[93,99,null])
  e.rows.forEach((s,i)=>{s.kg=[45,52,55][i];s.reps=i===2?0:1})
  assert.equal(best(e),52)
 }
})
test('Aamupaino siirtyy eteenpäin, viikon maksimi ei',()=>{
 const weeks={13:{day:'2027-04-05',body:79,max:51}}
 assert.equal(weekValues(13,c,weeks,{}).total,130)
 assert.equal(weekValues(14,c,weeks,{}).body,79)
 assert.equal(weekValues(14,c,weeks,{}).max,56)
 assert.equal(effort(79,51,25),80)
})
