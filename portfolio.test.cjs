const test=require('node:test');
const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const cards=[...html.matchAll(/<article [^>]*>.*?<\/article>/gs)].map(m=>m[0]);
const routes={
  "LeoFinanceOS": "close-lab",
  "PaisePair": "audit",
  "StatementCheck": "replay",
  "DueLens": "target",
  "RefundTally": "split-demo",
  "BufferDays": "purchase"
};
test('each guided case has a distinct entry point and a default example',()=>{
  assert.equal(cards.length,Object.keys(routes).length);
  for(const [name,hash] of Object.entries(routes)){
    const base='https://hemantlabs.github.io/'+name+'/'+name+'.html';
    const card=cards.find(c=>c.includes('href="'+base+'"'));
    assert.ok(card,name);
    assert.ok(card.includes('href="'+base+'#'+hash+'"'),hash);
    assert.equal(card.match(/class="caseLink"/g).length,1);
    assert.ok(card.includes('aria-label="Download '+name+' release"'));
  }
});
test('task filters still find the expected tools',()=>{
  for(const [group,count] of Object.entries({match:3,cash:2,close:2})){
    assert.equal(cards.filter(c=>c.match(/data-groups="([^"]+)"/)[1].split(' ').includes(group)).length,count);
  }
});
test('projects that live on GitHub are linked and do not change the tool filters',()=>{
  for(const name of ['BooksCI','KeepTheBooks','LedgerWarehouse'])assert.ok(html.includes('<a href="https://github.com/hemantlabs/'+name+'"><small>'),name);
  assert.ok(html.indexOf('class="paths github"')>html.indexOf('</main>'));
});
