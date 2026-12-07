// 화면 검수: 너비별 전체 화면을 capture/에 저장하고, 가로 스크롤이 생기면 실패
const fs = require('node:fs');

const pages = ['index.html', 'event.html'];
const widths = [360, 768, 1280];

async function main() {
  const { default: puppeteer } = await import('puppeteer');
  const { default: httpServer } = await import('http-server');

  fs.mkdirSync('capture', { recursive: true });
  const server = httpServer.createServer({ root: '.', cache: -1 });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.server.address().port}`;
  let browser;
  let failed = 0;

  try {
    browser = await puppeteer.launch();
    for (const p of pages) {
      for (const w of widths) {
        const page = await browser.newPage();
        await page.setViewport({ width: w, height: 900 });
        const response = await page.goto(`${base}/${p}`, { waitUntil: 'networkidle0' });
        if (!response.ok()) throw new Error(`${p} 열기 실패 (${response.status()})`);
        await page.evaluate(() => document.fonts.ready);

        // 캡처 전에 재야 함: 전체 화면 캡처는 잠시 화면 크기를 바꿈
        const { scrollWidth, clientWidth } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        const file = `capture/${p.replace('.html', '')}-${w}.png`;
        await page.screenshot({ path: file, fullPage: true });

        const overflow = scrollWidth - clientWidth;
        if (overflow > 0) failed += 1;
        console.log(`[${p} @${w}px] ${overflow > 0 ? `실패: 가로 스크롤 ${overflow}px` : '통과'} → ${file}`);
        await page.close();
      }
    }
  } finally {
    await browser?.close();
    server.close();
  }

  console.log(`\n가로 스크롤 ${failed}건`);
  process.exitCode = failed ? 1 : 0;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
