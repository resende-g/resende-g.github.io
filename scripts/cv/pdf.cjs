const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const n of ['Gabriel_Resende_CV_PT','Gabriel_Resende_CV_EN']) {
    await p.goto('file://' + process.cwd() + '/' + n + '.html');
    await p.pdf({ path: n + '.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
  }
  await b.close();
})();
