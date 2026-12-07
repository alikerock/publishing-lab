import puppeteer from 'puppeteer';
import { AxePuppeteer } from '@axe-core/puppeteer';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const pages = ['index.html', 'event.html'];
const widths = [360, 768, 1280];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const browser = await puppeteer.launch();
let total = 0;
for (const p of pages) {
  for (const w of widths) {
    const page = await browser.newPage();
    await page.setViewport({ width: w, height: 900 });
    await page.goto(pathToFileURL(path.resolve(p)).href, { waitUntil: 'networkidle0' });
    const { violations } = await new AxePuppeteer(page).withTags(tags).analyze();
    for (const v of violations) {
      total += v.nodes.length;
      console.log(`[${p} @${w}px] ${v.id} (${v.impact}): ${v.help}`);
      for (const n of v.nodes.slice(0, 5)) console.log(`    ${n.target.join(' ')}`);
    }
    await page.close();
  }
}
await browser.close();
console.log(`\n접근성 위반 ${total}건`);
process.exit(total ? 1 : 0);
