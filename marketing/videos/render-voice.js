const { chromium } = require('playwright');
const { spawnSync, spawn } = require('child_process');
const path = require('path');
const TTS = process.env.TTS_DIR || path.join(__dirname, '../tts');
const durs = require(path.join(TTS, 'durs.json'));
const sceneT = [0, 2.3, 5.3, 8.1, 12.2, 17.2, 20];
const mins = [1.8, 2.3, 1.7, 2.6, 3.0, 3.0];
const realLen = durs.map((d, i) => Math.max(d + 0.4, mins[i]));
const realT = [0]; realLen.forEach(l => realT.push(realT[realT.length - 1] + l));
const total = realT[realT.length - 1];
const warp = r => { for (let i = 0; i < 6; i++) if (r <= realT[i + 1]) return sceneT[i] + (r - realT[i]) / realLen[i] * (sceneT[i + 1] - sceneT[i]); return 20; };
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, ignoreHTTPSErrors: true });
  await page.goto('file://' + path.join(__dirname, 'scene.html'));
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(500);
  const fps = 30;
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', 'silent.mp4'], { stdio: ['pipe', 'ignore', 'ignore'] });
  for (let i = 0; i < Math.round(fps * total); i++) {
    await page.evaluate(t => window.render(t), warp(i / fps));
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close();
  const args = ['-y', '-loglevel', 'error', '-i', 'silent.mp4'];
  durs.forEach((_, i) => args.push('-i', path.join(TTS, `seg${i}.wav`)));
  const f = durs.map((_, i) => { const ms = Math.round((realT[i] + 0.12) * 1000); return `[${i + 1}]adelay=${ms}|${ms},aresample=44100[a${i}]`; }).join(';')
    + ';' + durs.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${durs.length}:normalize=0,apad[a]`;
  args.push('-filter_complex', f, '-map', '0:v', '-map', '[a]', '-shortest', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out);
  const r = spawnSync('ffmpeg', args, { stdio: 'inherit' });
  console.log('durée', total.toFixed(2), 'ancres', realT.map(x => x.toFixed(2)).join(' '), 'ffmpeg', r.status);
})();
