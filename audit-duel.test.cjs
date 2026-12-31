// Run with node --test audit-duel.test.cjs
const test=require('node:test');
const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(__dirname+'/audit-duel.html','utf8');
const script=html.split('<script>')[1].split('</script>')[0];
new Function(script);
const {makeBook,plantError,eligible,controls,encode,decode,daily,scoreOf,swapDigits,LIMIT}=new Function(script.split('const el=')[0]+';return {makeBook,plantError,eligible,controls,encode,decode,daily,scoreOf,swapDigits,LIMIT}')();
// An independent reviewer: reads the finished book without knowing what was planted.
function review(rows){
  const out=[];
  rows.forEach((r,i)=>{
    if(r.taxable+r.gst!==r.total)out.push([0,r.id]);
    if(r.rate!==r.ev.rate)out.push([2,r.id]);
    if(r.ev.genuine&&r.ev.received>30)out.push([4,r.id]);
    if(r.ev.paidTo!==r.ev.acct)out.push([5,r.id]);
    if((r.approved==='CFO')!==(r.total>=LIMIT))out.push(['approval',r.id]);
    for(const s of rows.slice(i+1))if(s.vendor===r.vendor){
      if(s.taxable===r.taxable)out.push([1,r.id]);
      else if(s.day===r.day&&s.total<LIMIT&&r.total<LIMIT&&s.total+r.total>=LIMIT)out.push([3,r.id]);
    }
  });
  return out;
}
function* cases(){for(let seed=0;seed<100;seed++)for(let trap=0;trap<6;trap++)for(const r of makeBook(seed))if(eligible(r,trap))yield{seed,trap,id:r.id,row:r}}
test('all 100 clean books reconcile and hold no findings',()=>{
  for(let s=0;s<100;s++){const b=makeBook(s);assert.equal(b.length,12);assert.deepEqual(review(b),[]);assert.deepEqual(controls(b),{goods:0,tax:0,bank:0});assert.equal(new Set(b.map(r=>r.no)).size,12)}
});
test('every playable case has exactly the planted error and no other',()=>{
  let n=0;
  for(const {seed,trap,id} of cases()){const g=plantError(makeBook(seed),trap,id),f=review(g.rows);assert.equal(f.length,1,JSON.stringify({seed,trap,id,f}));assert.equal(f[0][0],trap);assert.ok(g.answer.includes(f[0][1]));n++}
  assert.ok(n>5000,String(n));console.log(n+' cases checked');
});
test('every book offers every kind of error',()=>{for(let s=0;s<100;s++)for(let t=0;t<6;t++)assert.ok(makeBook(s).some(r=>eligible(r,t)),s+'/'+t)});
test('control totals point to the planted invoice',()=>{
  for(const {seed,trap,id,row} of cases()){
    const c=controls(plantError(makeBook(seed),trap,id).rows),shift=row.taxable*13/100*(row.rate===18?-1:1);
    const want=[{goods:0,tax:0,bank:swapDigits(row.total)-row.total},{goods:row.taxable,tax:0,bank:0},{goods:0,tax:shift,bank:0},{goods:0,tax:0,bank:0},{goods:row.taxable,tax:0,bank:0},{goods:0,tax:0,bank:row.total}][trap];
    assert.deepEqual(c,want);if(trap===0)assert.equal(Math.abs(c.bank%9),0);
  }
});
test('challenge links survive a round trip and reject damage',()=>{
  const seen=new Set();
  for(const {seed,trap,id} of cases())for(const target of [0,5,75,100]){const code=encode({seed,trap,id,target});assert.deepEqual(decode(code),{seed,trap,id,target});seen.add(code)}
  const sample=encode({seed:7,trap:3,id:8,target:0});
  for(const bad of ['','abc','ABCDE','<svg>',sample+'0',sample.slice(0,4)+(sample[4]==='a'?'b':'a'),'zzzzz'])assert.equal(decode(bad),null);
  assert.equal(plantError(makeBook(0),3,4),null);assert.throws(()=>makeBook(100),RangeError);
});
test('daily cases are playable for ten years and scores stay in range',()=>{
  for(let i=0;i<3660;i++){const c=daily(new Date(2026,0,1+i));assert.ok(plantError(makeBook(c.seed),c.trap,c.id));assert.deepEqual(daily(new Date(2026,0,1+i)),c)}
  for(let p=0;p<=5;p++)for(let w=0;w<=2;w++){const s=scoreOf(p,w);assert.ok(s>=5&&s<=100&&s%5===0)}
});
