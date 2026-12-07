// 자동 접근성 검사: axe-core로 페이지마다 360px, 1280px 두 너비를 검사합니다.
// 실행: npm run test:a11y   (처음 한 번: npx playwright install chromium)
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');

const pages = ['index.html', 'event.html', 'todo/index.html'];
const widths = [360, 1280];

(async () => {
  const browser = await chromium.launch();
  let total = 0;
  for (const file of pages) {
    const filePath = path.resolve(__dirname, '..', file);
    if (!fs.existsSync(filePath)) continue; // 아직 만들지 않은 페이지는 건너뜀
    for (const width of widths) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      await page.goto(pathToFileURL(filePath).href);
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      total += result.violations.length;
      const label = `${file} @${width}px`;
      if (result.violations.length === 0) {
        console.log(`✔ ${label}: 위반 0건`);
      } else {
        console.log(`✘ ${label}: 위반 ${result.violations.length}건`);
        for (const v of result.violations) {
          console.log(`  - [${v.impact}] ${v.id}: ${v.help}`);
          for (const node of v.nodes.slice(0, 3)) console.log(`      ${node.target.join(' ')}`);
        }
      }
      await context.close();
    }
  }
  await browser.close();
  process.exitCode = total ? 1 : 0;
})();
