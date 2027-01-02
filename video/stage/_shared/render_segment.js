#!/usr/bin/env node
/**
 * Shared Playwright + ffmpeg segment renderer for CAIIB stage bundles.
 *
 * Usage:
 *   node video/stage/_shared/render_segment.js \
 *     --bundle video/stage/S00 \
 *     --fps 30 \
 *     --scale 1 \
 *     --from 0 \
 *     --to 1625 \
 *     --out out/seg_00.mp4 \
 *     [--crf 22] [--format jpeg] [--quality 95]
 *
 * Frame time is strictly `frameIndex / fps` (zero rounding drift across segments).
 * Every segment uses identical x264 parameters and begins with an IDR keyframe so
 * `ffmpeg -f concat -safe 0 -i list.txt -c copy` joins segments seamlessly.
 *
 * Default capture format is JPEG quality 95 (measured 3.9x faster than PNG at
 * scale 1 and 4.1x faster at scale 1.5, visually indistinguishable after yuv420p).
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

function arg(name, def) {
  const idx = process.argv.indexOf('--' + name);
  return idx >= 0 && process.argv[idx + 1] !== undefined ? process.argv[idx + 1] : def;
}

(async () => {
  const bundleDir = path.resolve(arg('bundle', ''));
  if (!bundleDir || !fs.existsSync(bundleDir)) {
    console.error('ERROR: --bundle <dir> is required and must exist');
    process.exit(2);
  }

  const stageJsonPath = path.join(bundleDir, 'stage.json');
  if (!fs.existsSync(stageJsonPath)) {
    console.error(`ERROR: Missing stage.json in ${bundleDir}`);
    process.exit(2);
  }
  const stageMeta = JSON.parse(fs.readFileSync(stageJsonPath, 'utf8'));
  const entryHtml = path.join(bundleDir, stageMeta.entry || 'index.html');
  if (!fs.existsSync(entryHtml)) {
    console.error(`ERROR: Entry HTML not found: ${entryHtml}`);
    process.exit(2);
  }

  const fps = Number(arg('fps', '30'));
  const scale = Number(arg('scale', '1'));
  const fromFrame = Number(arg('from', '0'));
  const toFrame = Number(arg('to', String(Math.ceil((stageMeta.duration || 0) * fps))));
  const outPath = path.resolve(arg('out', 'seg.mp4'));
  const crf = String(arg('crf', scale > 1 ? '18' : '22'));
  const format = arg('format', 'jpeg').toLowerCase(); // 'jpeg' | 'png'
  const quality = Number(arg('quality', '95'));

  if (!Number.isFinite(fps) || fps <= 0) throw new Error(`Invalid --fps: ${fps}`);
  if (!Number.isFinite(scale) || scale <= 0) throw new Error(`Invalid --scale: ${scale}`);
  if (!Number.isInteger(fromFrame) || !Number.isInteger(toFrame) || toFrame <= fromFrame) {
    throw new Error(`Invalid frame range [${fromFrame}, ${toFrame})`);
  }
  if (format !== 'jpeg' && format !== 'png') {
    throw new Error(`Unsupported --format: ${format} (expected jpeg or png)`);
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      deviceScaleFactor: scale,
    });
    const page = await context.newPage();
    await page.goto('file://' + entryHtml, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    const hasRenderAt = await page.evaluate(() => typeof window.renderAt === 'function');
    if (!hasRenderAt) {
      throw new Error(`window.renderAt(t) is not defined in ${entryHtml}`);
    }

    const ffArgs = [
      '-y',
      '-loglevel', 'error',
      '-f', 'image2pipe',
      '-vcodec', format === 'jpeg' ? 'mjpeg' : 'png',
      '-r', String(fps),
      '-i', '-',
      '-c:v', 'libx264',
      '-pix_fmt', 'yuv420p',
      '-profile:v', 'high',
      '-level:v', '4.1',
      '-crf', crf,
      '-preset', 'medium',
      '-g', String(fps * 2),
      '-keyint_min', String(fps),
      '-sc_threshold', '0',
      '-force_key_frames', 'expr:eq(n,0)',
      '-video_track_timescale', '90000',
      '-an',
      outPath,
    ];

    const ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'inherit', 'inherit'] });
    const ffDone = new Promise((resolve, reject) => {
      ff.on('error', reject);
      ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`))));
    });

    const total = toFrame - fromFrame;
    const t0 = Date.now();
    const shotOpts = format === 'jpeg' ? { type: 'jpeg', quality } : { type: 'png' };

    // 2 Jan 2027: a board stands still most of the time, yet every frame was photographed anew. A frame whose page is
    // the same as the one before is sent again. Not with a canvas or a video on the page: their pictures are not in the page text.
    const reuse = arg('reuse', '1') !== '0';
    let buf = null, shots = 0;
    for (let f = fromFrame; f < toFrame; f++) {
      const t = f / fps;
      const same = await page.evaluate((sec) => {
        window.renderAt(sec);
        const now = document.querySelector('canvas,video') || (document.getAnimations && document.getAnimations().length) ? null : document.documentElement.outerHTML;
        const eq = now !== null && now === window.__lastPage;
        window.__lastPage = now;
        return eq;
      }, t);
      if (!(reuse && same && buf)) { buf = await page.screenshot(shotOpts); shots++; }
      if (!ff.stdin.write(buf)) {
        await new Promise((r) => ff.stdin.once('drain', r));
      }
      const done = f - fromFrame + 1;
      if (done % 300 === 0 || done === total) {
        const elapsed = (Date.now() - t0) / 1000;
        console.log(`[seg ${fromFrame}-${toFrame}] ${done}/${total} frames (${(done / Math.max(elapsed, 0.01)).toFixed(1)} fps)`);
      }
    }

    ff.stdin.end();
    await ffDone;
    console.log(`${shots} pictures taken for ${total} frames`);
    console.log(`OK: ${outPath} ([${fromFrame}, ${toFrame}) @ ${fps} fps, scale=${scale}, crf=${crf}, fmt=${format})`);
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
