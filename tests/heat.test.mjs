import assert from 'node:assert/strict';
import test from 'node:test';
import {compare, sizes, solve, sample} from '../src/scripts/heat.ts';

test('Zero source gives zero temperature and the boundaries stay fixed',()=>{
 for(const n of sizes){
    const r=solve(n,1,()=>0);
    assert.ok(r.t.every(t=>t===0));
    const normal=solve(n,.4);
    assert.equal(sample(normal.t,0),0);
    assert.equal(sample(normal.t,1),0);
 }
});
test('A manufactured solution with exact face flux is approached as the grid is refined',()=>{
 // q=1 to the left of the first interface, q=0 on the remainder.
 // Integrate T′=(C-∫q)/k, enforce T(1)=0 to solve for C.
 const k=.7,a=.25,b=.75;
 const r2=(b-a)/k+(1-b)/1.2;
 const c=(a*a/2+a*r2)/(a+r2);
 const exact=x=>x<=a?c*x-x*x/2:c*a-a*a/2+(c-a)*((Math.min(x,b)-a)/k+Math.max(x-b,0)/1.2);
 let last=Infinity;
 for(const n of sizes){
   const result=solve(n,k,x=>x<a?1:0);
   const err=Math.max(...result.t.map((t,i)=>Math.abs(t-exact((i+.5)/n))));
   assert.ok(err<last*.26);
   last=err;
 }
 assert.ok(last<1e-5);
});
test('Energy leaving both ends balances total input at every slider setting',()=>{
 for(const n of sizes)for(let k=4;k<=40;k++){
  const r=solve(n,k/20);
  assert.ok(Math.abs(r.input-r.out)<1e-10);
  assert.ok(r.t.every(v=>v>0&&Number.isFinite(v)));
 }
});
test('Default profile error decreases as the grid is refined',()=>{
 let last=Infinity;
 for(const n of sizes){
  const result=compare(n,.4);
  assert.ok(result.error<last);
  last=result.error;
 }
 assert.ok(last<.5);
});
test('Invalid inputs fail before a calculation can run',()=>{
 for(const n of [0,5,1.2,-8])assert.throws(()=>solve(n,.4),RangeError);
 for(const k of [0,NaN,-2])assert.throws(()=>solve(32,k),RangeError);
});
