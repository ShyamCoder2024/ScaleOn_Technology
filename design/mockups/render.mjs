// Records each studio screen into the walkthrough videos used on the site.
//
//   npx vite --config design/mockups/vite.config.js   (studio on :5199)
//   node design/mockups/render.mjs [id ...]             (default: every product)
//
// Frames are captured by seeking the shared 12 s animation clock, so output is
// frame-exact regardless of machine speed. Needs Google Chrome and ffmpeg.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { products } from '../../src/lib/content.js';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const OUT_DIR = path.join(ROOT, 'public', 'work');
const STUDIO = process.env.STUDIO_URL ?? 'http://localhost:5199/';
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = Number(process.env.CDP_PORT ?? 9340);
const FPS = 30;
const DURATION = 12;
const SCALE = 1.6;
const POSTER_AT = { default: 6.6 };

const ids = process.argv.slice(2).length ? process.argv.slice(2) : products.map((product) => product.id);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${path.join(tmpdir(), `scaleon-render-${Date.now()}`)}`,
    '--hide-scrollbars',
    '--force-color-profile=srgb',
    '--no-first-run',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

async function devtools(route, method = 'GET') {
  for (let attempt = 0; attempt < 300; attempt++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}${route}`, { method });
      const text = await res.text();
      return text ? JSON.parse(text) : null;
    } catch {
      await sleep(100);
    }
  }
  throw new Error('Chrome did not start');
}

function connect(url) {
  const ws = new WebSocket(url);
  let seq = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (!msg.id || !pending.has(msg.id)) return;
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  return { ws, send, opened: new Promise((resolve) => (ws.onopen = resolve)) };
}

function run(cmd, args) {
  const result = spawnSync(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] });
  if (result.status !== 0) throw new Error(`${cmd} failed:\n${result.stderr.toString().slice(-1200)}`);
}

async function renderScreen(id) {
  const target = await devtools('/json/new?about:blank', 'PUT');
  const page = connect(target.webSocketDebuggerUrl);
  await page.opened;
  await page.send('Emulation.setDeviceMetricsOverride', { width: 1000, height: 750, deviceScaleFactor: SCALE, mobile: false });
  await page.send('Page.enable');
  await page.send('Page.navigate', { url: `${STUDIO}?p=${id}` });

  for (let attempt = 0; attempt < 100; attempt++) {
    const { result } = await page.send('Runtime.evaluate', { expression: 'window.__ready === true', returnByValue: true });
    if (result.value) break;
    await sleep(100);
  }

  const frames = path.join(tmpdir(), `scaleon-frames-${id}`);
  rmSync(frames, { recursive: true, force: true });
  mkdirSync(frames, { recursive: true });

  const total = FPS * DURATION;
  const posterFrame = Math.round((POSTER_AT[id] ?? POSTER_AT.default) * FPS);
  for (let frame = 0; frame < total; frame++) {
    await page.send('Runtime.evaluate', {
      expression: `window.__seek(${frame / FPS}); new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))`,
      awaitPromise: true,
    });
    const { data } = await page.send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(path.join(frames, `${String(frame).padStart(4, '0')}.png`), Buffer.from(data, 'base64'));
    if (frame % 60 === 0) process.stdout.write(`  ${id}: frame ${frame}/${total}\r`);
  }
  page.ws.close();
  await fetch(`http://127.0.0.1:${PORT}/json/close/${target.id}`);

  const input = ['-y', '-framerate', String(FPS), '-i', path.join(frames, '%04d.png')];
  const h264 = ['-c:v', 'libx264', '-preset', 'slow', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an'];
  for (const [width, crf] of [
    [1280, '23'],
    [720, '25'],
  ]) {
    run('ffmpeg', [...input, '-vf', `scale=${width}:-2:flags=lanczos`, ...h264, '-crf', crf, path.join(OUT_DIR, `${id}-${width}.mp4`)]);
    run('cwebp', [
      '-quiet',
      '-q',
      '84',
      '-resize',
      String(width),
      '0',
      path.join(frames, `${String(posterFrame).padStart(4, '0')}.png`),
      '-o',
      path.join(OUT_DIR, `${id}-${width}.webp`),
    ]);
  }
  rmSync(frames, { recursive: true, force: true });
  console.log(`  ${id}: done                      `);
}

try {
  mkdirSync(OUT_DIR, { recursive: true });
  await devtools('/json/version');
  for (const id of ids) await renderScreen(id);
} finally {
  chrome.kill();
}
