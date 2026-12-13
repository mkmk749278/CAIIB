#!/usr/bin/env node
// Proxy render for the preflight (tools/video/preflight.py): the whole composition at quarter size (480×270),
// every 2nd frame (15 fps), with sound, so every render check can run in minutes before the real 720p cut.
// Usage (run from video/): node ../tools/video/proxy_render.mjs COMP OUT.mp4 [scale=0.25] [nth=2]
import {createRequire} from 'node:module';
import os from 'node:os';
import path from 'node:path';

const [comp, out, scaleArg, nthArg] = process.argv.slice(2);
const req = createRequire(path.resolve('package.json'));
const {bundle} = req('@remotion/bundler');
const {selectComposition, renderMedia, openBrowser} = req('@remotion/renderer');

const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});
const browser = await openBrowser('chrome', process.env.BROWSER ? {browserExecutable: process.env.BROWSER} : {});
const composition = await selectComposition({serveUrl, id: comp, puppeteerInstance: browser});
const t0 = Date.now();
await renderMedia({
	serveUrl, composition, codec: 'h264', outputLocation: out, puppeteerInstance: browser,
	scale: Number(scaleArg ?? 0.25), everyNthFrame: Number(nthArg ?? 2),
	concurrency: Math.min(Number(process.env.RENDER_CONCURRENCY ?? 4), os.cpus().length),
	crf: 28,
	...(process.env.FRAMES ? {frameRange: process.env.FRAMES.split('-').map(Number)} : {}),
	onProgress: ({progress}) => { const p = Math.floor(progress * 20); if (p !== globalThis.__p) { globalThis.__p = p; console.log(`${comp}: ${p * 5}%`); } },
});
await browser.close({silent: true});
console.log(`${comp}: proxy ${(composition.durationInFrames / composition.fps).toFixed(0)} s of lesson in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
