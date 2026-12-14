const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const [,, out, onlyStill] = process.argv;
(async () => {
  const browser = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, ignoreHTTPSErrors: true });
  await page.goto('file://' + path.join(__dirname, 'scene.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  if (onlyStill) {
    for (const t of onlyStill.split(',')) {
      await page.evaluate(t => window.render(t), Number(t));
      await page.screenshot({ path: `${out}-${t}.png` });
    }
    await browser.close(); return;
  }
  const fps = 30, speed = 1.4, dur = 20 / speed;
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-movflags', '+faststart', out],
    { stdio: ['pipe', 'ignore', 'inherit'] });
  for (let i = 0; i < fps * dur; i++) {
    await page.evaluate(t => window.render(t), i / fps * speed);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
})();
