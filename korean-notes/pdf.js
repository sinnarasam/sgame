const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ args:['--no-sandbox','--font-render-hinting=none'] });
  const p = await b.newPage({ viewport:{width:1080,height:1350} });
  await p.goto('file://'+require('path').resolve('all.html'));
  await p.waitForSelector('body[data-ready="1"]',{timeout:30000}).catch(()=>{});
  await p.waitForTimeout(1500);
  await p.pdf({ path:'AI_에이전트_노트_한글판.pdf', width:'1080px', height:'1350px',
    printBackground:true, margin:{top:0,right:0,bottom:0,left:0}, pageRanges:'1-10' });
  await b.close();
})();
