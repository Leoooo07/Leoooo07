// Run with node --test cash-trace.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname+'/cash-trace.html','utf8');
const script = html.split('<script>')[1].split('</script>')[0];
new Function(script);
const closeMonth = new Function(script.split('const el =')[0]+';return closeMonth')();
test('opening case and edge cases',()=>{
  assert.deepEqual(closeMonth(90000,90000,40000),{profit:80000,receivable:110000,payable:30000,operating:0,movement:-40000,closing:60000});
  assert.equal(closeMonth(0,120000,80000).closing,-100000);
  for (const v of [-1,NaN,1.5,200001]) assert.throws(()=>closeMonth(v,0,0),RangeError);
});
test('direct and indirect cash agree for all 17,425 combinations',()=>{
  for(let r=0;r<=200000;r+=5000)
    for(let p=0;p<=120000;p+=5000)
      for(let e=0;e<=80000;e+=5000){
        const m=closeMonth(r,p,e);
        assert.equal(m.operating,r-p);
        assert.equal(m.closing,100000+r-p-e);
        assert.equal(m.profit,80000);
      }
});
test('presets and slider update the bank and reserve message',()=>{
  const nodes={}, controls=[90000,90000,40000].map(value=>({value,setAttribute(){}}));
  const buttons=['90000,90000,40000','200000,120000,40000','40000,120000,80000'].map(x=>({dataset:{case:x},setAttribute(){}}));
  new Function('document',script)({getElementById:id=>nodes[id]??={},querySelectorAll:q=>q==='input'?controls:buttons});
  assert.equal(nodes.bank.textContent,'₹60,000');
  buttons[2].onclick();assert.equal(nodes.bank.textContent,'−₹60,000');
  buttons[0].onclick();controls[0].value=110000;controls[0].oninput();
  assert.match(nodes.insight.textContent,/Reserve covered/);
});
test('all slider positions survive sharing and invalid inputs are rejected',()=>{
 const {scenarioHash,readScenario}=new Function(script.split('const el =')[0]+';return {scenarioHash,readScenario}')();
 for(let r=0;r<=200000;r+=5000)for(let p=0;p<=120000;p+=5000)for(let e=0;e<=80000;e+=5000)
   assert.deepEqual(readScenario(scenarioHash([r,p,e])),[r,p,e]);
 for(const bad of ['1,0,0','205000,0,0','0,125000,0','0,0,85000','1e4,0,0','-5000,0,0','0,0,0,0','0,0,<svg>'])
   assert.equal(readScenario('#case='+bad),null);
});
test('shared cases restore balances and denied clipboard access exposes a copyable URL',async()=>{
 const nodes={},controls=[0,0,0].map(value=>({value,setAttribute(){}}));
 const buttons=[{dataset:{case:'90000,90000,40000'},setAttribute(){}}];
 const location={hash:'#case=110000,90000,40000'},window={addEventListener(k,f){this[k]=f}};
 let copied;
 const navigator={clipboard:{async writeText(link){copied=link}}};
 new Function('document','location','window','navigator',script)(
   {getElementById:id=>nodes[id]??={},querySelectorAll:q=>q==='input'?controls:buttons},location,window,navigator);
 assert.equal(nodes.bank.textContent,'₹80,000');
 await nodes.copy.onclick();
 assert.equal(copied,'https://hemantlabs.github.io/hemantlabs/cash-trace.html'+location.hash);
 navigator.clipboard=null;
 Object.assign(nodes.manual,{focus(){},select(){}});
 await nodes.copy.onclick();
 assert.equal(nodes.manual.hidden,false);
 assert.equal(nodes.manual.value,copied);
 location.hash='#case=12,0,0';window.hashchange();
 assert.equal(nodes.manual.hidden,true);
 assert.equal(nodes.bank.textContent,'₹60,000');
 assert.match(nodes.notice.textContent,/Invalid/);
});
