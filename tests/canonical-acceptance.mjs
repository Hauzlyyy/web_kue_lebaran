import assert from 'node:assert/strict';
const products=[['nastar','Nastar'],['kastengel','Kastengel'],['putri-salju','Putri Salju'],['sagu-keju','Sagu Keju'],['semprit-susu','Semprit Susu'],['lidah-kucing','Lidah Kucing'],['kacang-jadul','Kacang Jadul'],['coklat-chip','Coklat Chip'],['choco-crunch','Choco Crunch'],['brownies-mini','Brownies Mini']];
export async function canonicalAcceptance({origin,send,evaluate,go,ready,pointer,shot,wait,record}) {
 const base = new URL(origin);
 assert.equal(base.protocol, 'http:');
 assert.ok(origin === 'http://localhost:3000' || (base.hostname === '127.0.0.1' && base.port));
 const total=()=>evaluate(`document.querySelector('[data-demo-subtotal]')?.textContent.replace(/[^0-9]/g,'')`);
 const badge=n=>wait(()=>evaluate(`Number(document.querySelector('.cart-badge')?.textContent??0)===${n}&&JSON.parse(localStorage.getItem('cookie-demo.cart.v1')).items.reduce((sum,i)=>sum+i.quantity,0)===${n}`));
 const reset=async()=>{await evaluate(`[...document.querySelectorAll('button')].find(b=>b.textContent==='Reset data demo').click()`);await wait(()=>evaluate(`!!document.querySelector('.reset-panel')`));await evaluate(`[...document.querySelectorAll('button')].find(b=>b.textContent==='Ya, reset demo').click()`);await badge(0);await wait(()=>evaluate(`(()=>{const v=JSON.parse(localStorage.getItem('cookie-demo.cart.v1'));return v.items.length===0&&v.history.length===0;})()`));};
 await go('/');assert.equal(await evaluate(`document.querySelector('[data-demo-version]')?.getAttribute('data-demo-version')`),'cookie-demo-v1');record('canonical origin and visible demo version verified');
 await go('/products/lidah-kucing');assert.equal(await evaluate('location.pathname'),'/demo/products/lidah-kucing');await pointer('Tambah Lidah Kucing ke keranjang demo');await badge(1);await wait(()=>evaluate(`!!document.querySelector('.demo-toast')`));await shot('lidah-added');record('local native pointer adds Lidah Kucing from detail with badge and toast');
 await go('/cart');assert.equal(await evaluate('location.pathname'),'/demo/cart');assert.equal(await evaluate(`document.querySelector('.cart-item h2')?.textContent`),'Lidah Kucing');await pointer('Tambah Lidah Kucing');await wait(async()=>await total()==='140000');assert.equal(await evaluate(`document.querySelector('output')?.textContent`),'2');await shot('lidah-quantity-two');await send('Page.reload');await ready();await wait(async()=>await total()==='140000');await shot('lidah-after-refresh');record('Lidah quantity2, subtotal Rp140000 and refresh persistence verified on final origin');
 await go('/checkout');assert.equal(await evaluate('location.pathname'),'/demo/checkout');await evaluate(`document.querySelector('input[name=demoAlias]').value='QA guest';document.querySelector('input[name=demoConsent]').checked=true;`);await pointer('Selesaikan simulasi');await wait(()=>evaluate(`location.pathname==='/demo/result'&&!!document.querySelector('[data-demo-receipt]')`));await shot('lidah-checkout-success');record('native-pointer checkout reaches explicitly simulated result on final origin');await reset();
 await go('/products');assert.equal(await evaluate('location.pathname'),'/demo/products');for(let i=0;i<products.length;i++){await pointer('Tambah '+products[i][1]+' ke keranjang demo');await badge(i+1);}await go('/cart');assert.equal(await evaluate(`document.querySelectorAll('.cart-item').length`),10);assert.equal(await total(),'785000');await shot('all-ten-card-products');record('all ten product cards accept native pointer: 10 items, Rp785000');
 assert.equal(await evaluate(`document.querySelector('button[aria-label="Kurangi Nastar"]')?.disabled`),true); // quantity1 remains a disabled lower bound
 await pointer('Tambah Nastar');await wait(()=>evaluate(`document.querySelector('output[aria-label="Jumlah Nastar"]')?.textContent==='2'`));await pointer('Kurangi Nastar');await wait(()=>evaluate(`document.querySelector('output[aria-label="Jumlah Nastar"]')?.textContent==='1'`));await pointer('Hapus Nastar');await wait(()=>evaluate(`document.querySelectorAll('.cart-item').length===9`));record('native quantity increase/decrease and removal verified');await reset();
 for(let i=0;i<products.length;i++){await go('/products/'+products[i][0]);const label='Tambah '+products[i][1]+' ke keranjang demo';if(i===0){await evaluate(`document.querySelector('button[aria-label='+JSON.stringify(${JSON.stringify(label)})+']').focus()`);await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});}else await pointer(label);await badge(i+1);}await go('/cart');assert.equal(await total(),'785000');assert.equal(await evaluate(`document.querySelectorAll('.cart-item').length`),10);await send('Page.reload');await ready();await wait(async()=>await total()==='785000');await shot('all-ten-detail-products');record('all ten detail pages add correctly; native keyboard activation and refreshed 10-item basket verified');await reset();
 for(const [width,height]of [[1365,900],[390,844]]){await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});await go('/');await wait(()=>evaluate(`document.querySelector('.atelier-photo-main img')?.naturalWidth>0`));await shot('after-'+width+'-home');await go('/products');await shot('after-'+width+'-catalog');}await send('Emulation.setDeviceMetricsOverride',{width:1365,height:900,deviceScaleFactor:1,mobile:false});await go('/');
 const links=await evaluate(`(()=>{const legacy=['/products','/cart','/checkout','/orders','/admin','/login','/register'];return [...document.querySelectorAll('a[href]')].map(a=>new URL(a.href,location.href)).filter(u=>u.origin!==location.origin||legacy.some(p=>u.pathname===p||u.pathname.startsWith(p+'/'))).map(u=>u.pathname);})()`);assert.deepEqual(links,[]);record('all final-page links remain on the demo origin; legacy bookmarks redirect safely');
}

// Exercise the real forms in the isolated browser profile, including values
// entered programmatically to ensure HTML length constraints cannot mask a bug.
export async function checkoutRegression({send, evaluate, go, wait, shot, record}) {
  const storageKey = 'cookie-demo.cart.v1';
  const saved = `JSON.parse(localStorage.getItem("${storageKey}"))`;
  const setAlias = value => evaluate(`(() => {
    const field = document.querySelector('form input:not([type=checkbox])');
    field.value = ${JSON.stringify(value)};
    document.querySelector('form').requestSubmit();
  })()`);
  const at = path => wait(() => evaluate(`location.pathname === '${path}'`));
  for (const page of ['login', 'register', 'checkout']) {
    await go('/demo/products');
    if (page === 'checkout') {
      await evaluate(`document.querySelector('[aria-label="Tambah Nastar ke keranjang demo"]').click()`);
      await wait(() => evaluate(`${saved}.items.some(i => i.productId === 1)`));
    }
    await go('/demo/' + page);
    if (page === 'checkout') await evaluate('document.querySelector("[name=demoConsent]").checked = true');
    const before = await evaluate(`localStorage.getItem("${storageKey}")`);
    for (const alias of ['', '   ', 'A', '  A  ', 'x'.repeat(41)]) {
      await setAlias(alias);
      await wait(() => evaluate(`!!document.querySelector('input[aria-invalid=true]') &&
        document.querySelector('#demo-alias-error[role=alert]')?.innerText.includes('maksimal 40')`));
      assert.equal(await evaluate('location.pathname'), '/demo/' + page);
      assert.equal(await evaluate(`localStorage.getItem("${storageKey}")`), before);
    }
    await shot('alias-error-' + page);
    await setAlias('  ' + 'a'.repeat(40) + '  ');
    await at(page === 'checkout' ? '/demo/result' : '/demo/products');
    record('BUG-02 ' + page + ': invalid aliases rejected and trimmed 40-character alias accepted');
  }

  const position = () => evaluate(`(() => {
    const title = document.querySelector('main h1').getBoundingClientRect();
    const content = document.querySelector('[data-demo-receipt], .history-card');
    return {y: scrollY, headingVisible: title.top >= document.querySelector('.site-header').getBoundingClientRect().bottom
      && title.bottom <= innerHeight, contentVisible: !!content && content.getBoundingClientRect().top < innerHeight,
      overflow: document.documentElement.scrollWidth > innerWidth};
  })()`);
  async function checkTop(page, width) {
    await at('/demo/' + page);
    await wait(() => evaluate(`!!document.querySelector('${page === 'result' ? '[data-demo-receipt]' : '.history-card'}')`));
    await evaluate('new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done(true))))');
    assert.deepEqual(await position(), {y: 0, headingVisible: true, contentVisible: true, overflow: false}, width + ' ' + page);
    if ([320, 768, 1365].includes(width)) await shot(page + '-top-' + width);
  }

  for (const width of [320, 375, 390, 430, 768, 1024, 1365, 1920]) {
    const height = width === 320 ? 700 : width < 600 ? 844 : width === 768 ? 1024 : 900;
    await send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: width < 600});
    await go('/demo/products');
    await evaluate(`document.querySelector('[aria-label="Tambah Nastar ke keranjang demo"]').click()`);
    await wait(() => evaluate(`${saved}.items.some(i => i.productId === 1)`));
    await go('/demo/checkout');
    await evaluate(`document.querySelector('[name=demoConsent]').checked = true;
      document.querySelector('form button').scrollIntoView({block:'center', behavior:'instant'})`);
    assert.ok(await evaluate('scrollY > 0'), 'checkout must start scrolled');
    await setAlias('  QA  ');
    await checkTop('result', width);
    const offset = await evaluate(`document.querySelector('.result-actions a[href="/demo/history"]')
      .scrollIntoView({block:'center', behavior:'instant'}); scrollY`);
    assert.ok(offset > 0, 'result must start scrolled');
    await evaluate(`document.querySelector('.result-actions a[href="/demo/history"]').click()`);
    await checkTop('history', width);
    await evaluate('history.back()');
    await at('/demo/result');
    await wait(() => evaluate(`Math.abs(scrollY - ${offset}) <= 2`));
    record('BUG-01 ' + width + 'px: result and history start at top, Back restores prior position');
  }
}
