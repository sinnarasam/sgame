const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const files = process.argv.slice(2);
  const b = await chromium.launch({ args:['--no-sandbox','--font-render-hinting=none'] });
  for (const f of files) {
    const p = await b.newPage({ viewport:{width:1080,height:1350}, deviceScaleFactor:1 });
    await p.goto('file://'+require('path').resolve(f));
    await p.waitForSelector('body[data-ready="1"]',{timeout:20000}).catch(()=>{});
    await p.waitForTimeout(700);
    const name = f.replace(/\.html$/,'');
    await p.screenshot({ path: name+'_shot.png', fullPage:false });
    await p.close();
  }
  await b.close();
})();
