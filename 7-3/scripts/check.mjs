import { spawnSync } from 'node:child_process';
const steps = ['lint:html', 'lint:css', 'test:a11y', 'test:lighthouse', 'test:screen'];
const failed = [];
for (const s of steps) {
  console.log(`\n===== npm run ${s} =====`);
  const r = spawnSync('npm', ['run', s, '--silent'], { stdio: 'inherit', shell: true });
  if (r.status !== 0) failed.push(s);
}
console.log(`\n===== 결과 =====\n${failed.length ? '실패: ' + failed.join(', ') : '모두 통과'}`);
process.exit(failed.length ? 1 : 0);
