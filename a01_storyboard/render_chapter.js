let chromium; try { chromium = require('playwright').chromium; } catch { chromium = require('playwright-core').chromium; }
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

function parseArgs() {
  const args = process.argv.slice(2);
  const out = { chapter: 1, fps: 15, scale: 1, audio: '', out: '', start: null, end: null };
  for (let i = 0; i < args.length; i++) {
    const k = args[i];
    if (k === '--chapter') out.chapter = parseInt(args[++i], 10);
    else if (k === '--fps') out.fps = parseInt(args[++i], 10);
    else if (k === '--scale') out.scale = parseFloat(args[++i]);
    else if (k === '--audio') out.audio = args[++i];
    else if (k === '--out') out.out = args[++i];
    else if (k === '--start') out.start = parseFloat(args[++i]);
    else if (k === '--end') out.end = parseFloat(args[++i]);
  }
  return out;
}

(async () => {
  const opts = parseArgs();
  const chromePath = process.env.CHROME_PATH || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : (fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined));
  const browser = await chromium.launch({
    ...(chromePath ? { executablePath: chromePath } : {}),
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage']
  });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: opts.scale
  });

  const htmlUrl = 'file://' + path.resolve(__dirname, 'a01_full.html');
  await page.goto(htmlUrl, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);

  const chInfo = await page.evaluate((id) => {
    const ch = (window.A01_CHAPTERS || []).find(c => c.id === id);
    return ch ? { start: ch.start, end: ch.end, title: ch.title } : null;
  }, opts.chapter);

  const tStart = opts.start !== null ? opts.start : chInfo.start;
  const tEnd = opts.end !== null ? opts.end : chInfo.end;
  const dur = tEnd - tStart;
  const totalFrames = Math.ceil(dur * opts.fps);
  const outPath = opts.out || path.resolve(__dirname, `out_720p/ch${opts.chapter}.mp4`);

  const ffArgs = [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'mjpeg',
    '-r', String(opts.fps),
    '-i', 'pipe:0'
  ];
  if (opts.audio) {
    ffArgs.push('-ss', String(tStart), '-t', String(dur), '-i', opts.audio, '-map', '0:v:0', '-map', '1:a:0', '-c:a', 'aac', '-b:a', '128k');
  }
  ffArgs.push('-c:v', 'libx264', '-preset', 'veryfast', '-crf', opts.scale > 1 ? '18' : '22', '-pix_fmt', 'yuv420p', '-shortest', outPath);

  const ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'ignore', 'pipe'] });
  let ffErr = '';
  ff.stderr.on('data', d => { ffErr += d.toString(); });

  console.log(`Rendering ch${opts.chapter} (${tStart.toFixed(2)}s - ${tEnd.toFixed(2)}s, ${totalFrames} frames @ ${opts.fps}fps, scale=${opts.scale}) -> ${outPath}`);
  for (let f = 0; f < totalFrames; f++) {
    const t = tStart + f / opts.fps;
    await page.evaluate((ts) => window.renderAt(ts), t);
    const buf = await page.screenshot({ type: 'jpeg', quality: opts.scale > 1 ? 94 : 88 });
    if (!ff.stdin.write(buf)) {
      await new Promise(res => ff.stdin.once('drain', res));
    }
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', code => code === 0 ? res() : rej(new Error(`ffmpeg exited ${code}: ${ffErr.slice(-400)}`))));
  await browser.close();
  console.log(`Done: ${outPath}`);
})();
