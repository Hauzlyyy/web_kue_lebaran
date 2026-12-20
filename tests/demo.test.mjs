import test from 'node:test';import assert from 'node:assert/strict';import {readFile,readdir} from 'node:fs/promises';import {load} from './load.mjs';
const d=load('src/lib/demo-shop.ts'),s=load('src/lib/demo-storage.ts');
test('ten original products; complete demo basket total is Rp785000',()=>{assert.equal(d.demoProducts.length,10);assert.ok(d.demoProducts.every(p=>p.sample&&p.stock===20&&!/Synthetic/.test(p.name)));const all=d.demoProducts.map(p=>({productId:p.id,quantity:1}));assert.equal(d.demoCheckout(all).subtotal,785000);});
test('cart quantity, removal and checkout copy do not mutate fixture or input',()=>{const original=[];const a=d.demoQuantity(original,6,2);assert.equal(d.demoSubtotal(a),140000);const receipt=d.demoCheckout(a);a[0].quantity=3;assert.equal(receipt.items[0].quantity,2);assert.deepEqual(original,[]);assert.deepEqual(d.demoQuantity(a,6,0),[]);assert.equal(d.demoCheckout([]),null);});
for(const quantity of [-1,21,1.5,NaN,Infinity,'2',null])test(`invalid quantity ${String(quantity)} is rejected`,()=>{const original=[];assert.equal(d.demoQuantity(original,1,quantity),original);});
test('unknown IDs and duplicated checkout items are rejected',()=>{assert.equal(d.demoCheckout([{productId:999,quantity:1}]),null);assert.equal(d.demoCheckout([{productId:1,quantity:1},{productId:1,quantity:1}]),null);});
const receipt=()=>({...d.demoCheckout([{productId:1,quantity:2}]),reference:'DEMO-00000000-0000-4000-8000-000000000001'});
test('valid versioned storage round-trips cart, wishlist and receipt',()=>{const value={version:1,items:[{productId:6,quantity:2}],wishlist:[1,6],history:[receipt()]};assert.deepEqual(s.decodeDemo(JSON.stringify(value)),value);});
for(const [label,patch]of [['version',{version:2}],['unknown fields',{email:'not-stored'}],['wrong item',{items:[{productId:999,quantity:1}]}],['negative qty',{items:[{productId:1,quantity:-1}]}],['duplicate wishlist',{wishlist:[1,1]}],['unknown wishlist',{wishlist:[999]}],['history total',{history:[{...receipt(),subtotal:1}]}],['private field',{history:[{...receipt(),password:'synthetic-marker'}]}],['empty receipt',{history:[{...receipt(),items:[]}]}],['duplicate receipt',{history:[receipt(),receipt()]}]])test(`corrupt storage: ${label}`,()=>assert.equal(s.validateSaved({...s.emptyDemo(),...patch}),null));
for(const raw of ['{', 'null','[]','true','0','x'.repeat(s.MAX_BYTES+1)])test(`invalid storage shape ${raw.slice(0,8)}`,()=>assert.equal(s.decodeDemo(raw),null));
test('history is bounded to eight entries',()=>{const history=Array.from({length:9},(_,i)=>({...receipt(),reference:'DEMO-00000000-0000-4000-8000-'+String(i).padStart(12,'0')}));assert.equal(s.validateSaved({...s.emptyDemo(),history}),null);assert.ok(s.validateSaved({...s.emptyDemo(),history:history.slice(0,8)}));});
test('only the dedicated key is accessed and reset requires consent',()=>{const map=new Map([['legacy.synthetic.sentinel','DO-NOT-TOUCH']]),calls=[];const storage={getItem(k){calls.push(k);return map.get(k)??null;},setItem(k,v){calls.push(k);map.set(k,v);},removeItem(k){calls.push(k);map.delete(k);}};assert.equal(s.loadDemo(storage).status,'ready');assert.equal(s.saveDemo(storage,{...s.emptyDemo(),history:[receipt()]}),true);assert.equal(s.resetDemo(storage,false),false);assert.ok(map.has(s.DEMO_KEY));assert.equal(s.resetDemo(storage,true),true);assert.equal(map.get('legacy.synthetic.sentinel'),'DO-NOT-TOUCH');assert.ok(calls.every(k=>k===s.DEMO_KEY));});
test('unavailable, quota and corrupt storage degrade without overwriting corrupt contents',()=>{const denied={getItem(){throw Error('denied');},setItem(){throw Error('quota');},removeItem(){throw Error('denied');}};assert.equal(s.loadDemo(denied).status,'unavailable');assert.equal(s.saveDemo(denied,s.emptyDemo()),false);assert.equal(s.resetDemo(denied,true),false);let writes=0;assert.equal(s.loadDemo({getItem:()=>'{',setItem(){writes++;}}).status,'corrupt');assert.equal(writes,0);});
test('public application has no backend or network adapter imports',async()=>{async function visit(path){for(const e of await readdir(path,{withFileTypes:true})){const p=path+'/'+e.name;if(e.isDirectory())await visit(p);else if(/\.(tsx?|mjs)$/.test(p)){const source=await readFile(p,'utf8');assert.doesNotMatch(source,/\bfetch\s*\(|@supabase|Midtrans|DATABASE_URL|process\.env|checkout-journal|createServerClient|useCart\(/,p);}}}await visit('src');const pkg=JSON.parse(await readFile('package.json','utf8'));assert.deepEqual(Object.keys(pkg.dependencies).sort(),['next','react','react-dom']);});
test('reset UI is explicit, receipts simulated, no credential form',async()=>{const ui=await readFile('src/components/demo-shop.tsx','utf8');assert.match(ui,/Ya, reset demo/);assert.match(ui,/SIMULASI/);assert.match(ui,/slice\(0, 8\)/);assert.doesNotMatch(ui,/type="password"|type="email"|name="address"/);});

test('BUG-02 rejects empty, whitespace, short and overlong aliases after trimming', () => {
  for (const alias of ['', '   ', '\t\n', 'a', '  a  ', '\u{1F36A}', 'a'.repeat(41)]) {
    assert.match(d.aliasError(alias), /minimal 2 dan maksimal 40 karakter/);
  }
});

test('BUG-02 accepts both length limits after trimming and counts Unicode code points', () => {
  for (const alias of ['  QA  ', 'Tamu Demo', '  ' + 'a'.repeat(40) + ' ', '\u{1F36A}'.repeat(40)]) {
    assert.equal(d.aliasError(alias), '');
  }
});
