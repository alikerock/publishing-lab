import puppeteer from 'puppeteer';
import lighthouse from 'lighthouse';
import httpServer from 'http-server';

const pages = ['index.html', 'event.html'];
const categories = ['accessibility', 'best-practices'];
const port = 8089;

const server = httpServer.createServer({ root: '.', cache: -1 });
await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));
const browser = await puppeteer.launch();
let failed = false;
for (const p of pages) {
  const url = `http://127.0.0.1:${port}/${p}`;
  const { lhr } = await lighthouse(url, {
    port: Number(new URL(browser.wsEndpoint()).port),
    output: 'json',
    onlyCategories: categories,
    formFactor: 'mobile',
    logLevel: 'error',
  });
  console.log(`\n[${p}]`);
  for (const c of categories) {
    const score = Math.round(lhr.categories[c].score * 100);
    console.log(`  ${lhr.categories[c].title}: ${score}`);
    if (score < 100) failed = true;
    for (const ref of lhr.categories[c].auditRefs) {
      const a = lhr.audits[ref.id];
      if (a.score !== null && a.score < 1 && a.scoreDisplayMode !== 'informative') {
        console.log(`    - ${a.id}: ${a.title}`);
        for (const i of a.details?.items ?? []) console.log(`        ${i.sourceLocation?.url ?? ''} ${i.description ?? ''}`);
      }
    }
  }
}
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
