const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 500 });

  await page.goto('file:///D:/GTT%20DATA/shivam-cartons/plant.html', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'C:\\Users\\Admin\\AppData\\Local\\Temp\\plant-hero.png' });

  await page.goto('file:///D:/GTT%20DATA/shivam-cartons/quality.html', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'C:\\Users\\Admin\\AppData\\Local\\Temp\\quality-hero.png' });

  // Quality Lab card
  const ql = await page.$('.qtc-img');
  if (ql) { await ql.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); }
  await page.screenshot({ path: 'C:\\Users\\Admin\\AppData\\Local\\Temp\\quality-lab.png' });

  await browser.close();
  console.log('done');
})();
