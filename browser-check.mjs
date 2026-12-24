// node browser-check.mjs [shots-folder] : opens every built page at 320, 390 and 1280 and checks what a person sees.
// Needs `node build.mjs` first and a global Playwright; CHROME=<path> picks the browser binary.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { headers } from './src/headers.mjs';

const { chromium } = createRequire(import.meta.url)(`${execSync('npm root -g').toString().trim()}/playwright`);
const DIST = join(dirname(fileURLToPath(import.meta.url)), 'dist');
const SHOTS = process.argv[2];
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };

const server = createServer((req, res) => {
  let file = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  const ok = file.startsWith(DIST) && existsSync(file);
  if (!ok) file = join(DIST, '404.html');
  res.writeHead(ok ? 200 : 404, { ...headers(false), 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const base = `http://127.0.0.1:${server.address().port}`;

const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>https:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]).concat('/404.html').filter((p) => !process.env.ONLY || p === process.env.ONLY);
const bad = [];
const note = (where, what) => bad.push(`${where}: ${what}`);

// Runs in the page: everything a reader could lose sideways or cut off.
const measure = () => {
  const out = [];
  const W = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > W) out.push(`scrolls sideways (${document.documentElement.scrollWidth} > ${W})`);
  const swipes = (el) => { for (let p = el; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const el = n.parentElement, words = n.textContent.trim();
    if (!words || el.closest('dialog:not([open]),script,style,[aria-hidden="true"],.vh,.skip') || !el.checkVisibility({ visibilityProperty: true })) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    for (const r of range.getClientRects()) {
      if (r.width < 2 || swipes(el)) continue;
      if (r.right > W + 1 || r.left < -1) { out.push(`text off the screen: "${words.slice(0, 40)}"`); break; }
      // Cut off by a box that hides its overflow.
      let cut = false;
      for (let p = el; p && p !== document.body && !cut; p = p.parentElement) {
        const s = getComputedStyle(p);
        if (s.overflow === 'visible') continue;
        const box = p.getBoundingClientRect();
        if (box.width > 2 && (r.right > box.right + 2 || r.left < box.left - 2 || r.bottom > box.bottom + 2 || r.top < box.top - 2)) cut = true;
      }
      if (cut) { out.push(`text cut off: "${words.slice(0, 40)}"`); break; }
    }
  }
  for (const img of document.images) {
    if (!img.hasAttribute('alt')) out.push(`picture without alt: ${img.src}`);
    if (img.complete && !img.naturalWidth) out.push(`picture did not load: ${img.src}`);
  }
  // The paid-endings sentence travels with "20 episodes" at 16px or more.
  for (const sec of document.querySelectorAll('section, header, footer')) {
    if (!/\b20 episodes\b/i.test(sec.textContent)) continue;
    const said = [...sec.querySelectorAll('*')].filter((e) => !e.children.length || [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.includes('$0.99')))
      .filter((e) => e.textContent.includes('$0.99') && e.checkVisibility());
    if (!said.length) out.push('"20 episodes" with no visible ending price in its section');
    else if (!said.some((e) => parseFloat(getComputedStyle(e).fontSize) >= 16)) out.push(`ending price set below 16px (${said.map((e) => getComputedStyle(e).fontSize)})`);
  }
  return [...new Set(out)];
};

// Runs in the page, on phones: every visible word (drawn lettering too) and every coloured side bar stays
// MARGIN px inside both screen edges. Pictures may run edge to edge. Swipe rails run off the side on purpose.
const MARGIN = 16;
const margins = (MARGIN) => {
  const out = new Set();
  const W = document.documentElement.clientWidth;
  const swipes = (el) => { for (let p = el; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
  const seen = (el) => !el.closest('dialog:not([open]),script,style,.vh,.skip') && el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !swipes(el);
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const el = n.parentElement, words = n.textContent.trim();
    if (!words || !seen(el)) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    for (const r of range.getClientRects()) {
      if (r.width < 2) continue;
      const left = Math.round(r.left), right = Math.round(W - r.right);
      if (left < MARGIN || right < MARGIN) { out.add(`text within ${MARGIN}px of the screen edge: "${words.slice(0, 30)}" (left ${left}, right ${right})`); break; }
    }
  }
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    if (parseFloat(s.borderLeftWidth) < 3 || s.borderLeftStyle === 'none' || !seen(el)) continue;
    const left = Math.round(el.getBoundingClientRect().left);
    if (el.getBoundingClientRect().width > 40 && left < MARGIN) out.add(`side bar within ${MARGIN}px of the screen edge: "${el.textContent.trim().slice(0, 30)}" (left ${left})`);
  }
  return [...out];
};

// Runs in the page: no words under a button or link, and no two of those on top of each other.
const overlaps = () => {
  const scope = document.querySelector('dialog[open]') || document.body;
  const shown = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !e.closest('dialog:not([open]),.vh,.skip');
  // The part of a box a reader can actually see (scrolled or cut-away parts do not count).
  const clip = (rect, el) => {
    let { left, top, right, bottom } = rect;
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.overflowX === 'visible' && s.overflowY === 'visible') continue;
      const b = p.getBoundingClientRect();
      left = Math.max(left, b.left); top = Math.max(top, b.top); right = Math.min(right, b.right); bottom = Math.min(bottom, b.bottom);
    }
    return { left, top, right, bottom };
  };
  const hit = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
  const controls = [...scope.querySelectorAll('button, a[href], summary')].filter(shown)
    .flatMap((el) => [...el.getClientRects()].map((r) => ({ el, box: clip(r, el), name: (el.textContent.trim() || el.getAttribute('aria-label') || el.tagName).slice(0, 30) })));
  const out = new Set();
  const walk = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const el = n.parentElement, words = n.textContent.trim();
    if (!words || el.closest('script,style') || !shown(el)) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    for (const r of range.getClientRects()) {
      const seenPart = clip(r, el);
      for (const c of controls) if (!c.el.contains(el) && hit(seenPart, c.box)) out.add(`"${words.slice(0, 30)}" overlaps the control "${c.name}"`);
    }
  }
  controls.forEach((a, i) => controls.slice(i + 1).forEach((b) => {
    if (a.el !== b.el && !a.el.contains(b.el) && !b.el.contains(a.el) && hit(a.box, b.box)) out.add(`controls overlap: "${a.name}" and "${b.name}"`);
  }));
  return [...out];
};
// Every font size doubled, as a phone's largest text setting does it. The big wordmark and the show titles are drawn lettering, left as they are.
// Doubled text may re-flow anything, but no words may leave the screen.
const LOST = /^(text off the screen|text cut off|scrolls sideways)/;
const doubleText = () => {
  const els = [...document.querySelectorAll('body *')].filter((e) => !e.closest('.names .big, .mark, svg'));
  const sizes = els.map((e) => parseFloat(getComputedStyle(e).fontSize));
  els.forEach((e, i) => { e.style.fontSize = `${sizes[i] * 2}px`; });
};
// The home page changes under the reader: each opening picture, each line of the scene, the end card.
const states = async (page, where) => {
  for (let i = 0; i < 6; i++) {
    await page.evaluate((i) => {
      const sets = ['.slide', '.shot'].map((s) => [...document.querySelectorAll(s)]);
      sets.forEach((set) => set.forEach((e, j) => { e.style.transition = 'none'; e.classList.toggle('on', j === Math.min(i, set.length - 1)); }));
      document.querySelector('#stage')?.classList.toggle('over', i === 5);
    }, i);
    for (const problem of await page.evaluate(overlaps)) note(`${where} state ${i}`, problem);
  }
};

const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
try {
  for (const [width, height] of [[320, 640], [390, 844], [1280, 800]]) {
    for (const js of [true, false]) {
      const context = await browser.newContext({ viewport: { width, height }, javaScriptEnabled: js });
      for (const path of paths) {
        const page = await context.newPage();
        const where = `${path} @${width}${js ? '' : ' no-js'}`;
        page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !(path === '/404.html' && /404/.test(m.text()))) note(where, `console: ${m.text()}`); });
        page.on('pageerror', (e) => note(where, `error: ${e.message}`));
        page.on('request', (r) => { if (!r.url().startsWith(base) && !r.url().startsWith('data:')) note(where, `outside request: ${r.url()}`); });
        page.on('response', (r) => { if (r.status() >= 400 && path !== '/404.html') note(where, `${r.status()} ${r.url()}`); });
        await page.goto(base + path, { waitUntil: 'load' });
        // Walk down once so lazy pictures load.
        for (let y = 0; y < await page.evaluate(() => document.body.scrollHeight); y += height) { await page.mouse.wheel(0, height); await page.waitForTimeout(20); }
        await page.waitForLoadState('networkidle');
        await page.evaluate(() => { scrollTo(0, 0); return document.fonts.ready; });
        await page.waitForTimeout(100);
        for (const problem of await page.evaluate(measure)) note(where, problem);
        for (const problem of await page.evaluate(overlaps)) note(where, problem);
        if (width < 500) for (const problem of await page.evaluate(margins, MARGIN)) note(where, problem);
        if (path.endsWith('-promo-code/') && width === 390) {
          const low = await page.evaluate(() => Object.entries({
            headline: document.querySelector('.first h1'),
            'Coming soon': [...document.querySelectorAll('.first *')].find((e) => !e.children.length && e.textContent.includes('Coming soon')),
            'no-codes line': [...document.querySelectorAll('.first *')].find((e) => e.textContent.trim().startsWith('We don’t sell') || e.textContent.trim().startsWith("We don't sell")),
          }).map(([name, e]) => [name, e ? Math.round(e.getBoundingClientRect().bottom) : null]));
          for (const [name, bottom] of low) if (bottom === null || bottom > height) note(where, `${name} is not on the first screen (ends at ${bottom})`);
        }
        if (!js) {
          const moving = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
          if (moving) note(where, `${moving} animations run with no way to pause them`);
          const dead = await page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => b.checkVisibility() && !b.closest('dialog:not([open])')).map((b) => b.id || b.textContent.trim() || b.getAttribute('aria-label')));
          if (dead.length) note(where, `buttons that do nothing without JavaScript: ${dead.join(', ')}`);
        }
        if (SHOTS && js) {
          mkdirSync(SHOTS, { recursive: true });
          const name = path === '/' ? 'home' : path.replace(/^\/|\/$|\.html$/g, '').replaceAll('/', '-');
          await page.screenshot({ path: join(SHOTS, `${name}-${width}.png`), fullPage: true });
          if (path === '/') {
            await page.screenshot({ path: join(SHOTS, `${name}-${width}-first-screen.png`) });
            await page.locator('#stage').screenshot({ path: join(SHOTS, `${name}-${width}-scene.png`) });
          }
        }
        if (path === '/' && js) await states(page, where);
        await page.close();
      }
      await context.close();
    }
  }

  // The sizes the first screen and the player must survive, with ordinary and doubled text.
  for (const [width, height] of [[320, 568], [320, 640], [360, 740], [390, 844], [1280, 800]]) {
    for (const big of [false, true]) {
      const context = await browser.newContext({ viewport: { width, height } });
      const page = await context.newPage();
      const where = `/ @${width}x${height}${big ? ' 200% text' : ''}`;
      await page.goto(`${base}/`, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      if (width < 500 && !big) for (const problem of await page.evaluate(margins, MARGIN)) note(where, problem);
      if (big) await page.evaluate(doubleText);
      for (const problem of await page.evaluate(overlaps)) note(where, problem);
      if (big) for (const problem of await page.evaluate(measure)) if (LOST.test(problem)) note(where, problem);
      await states(page, where);
      if (SHOTS && (big || height === 568)) {
        await page.evaluate(() => { scrollTo(0, 0); for (const s of ['.slide', '.shot']) document.querySelectorAll(s).forEach((e, j) => e.classList.toggle('on', j === 0)); document.querySelector('#stage').classList.remove('over'); });
        await page.locator('#hero').screenshot({ path: join(SHOTS, `home-hero-${width}x${height}${big ? '-200' : ''}.png`) });
        await page.locator('#stage').screenshot({ path: join(SHOTS, `home-scene-${width}x${height}${big ? '-200' : ''}.png`) });
      }
      await context.close();
    }
  }
  // Doubled text on every other page at the narrowest width.
  for (const path of paths.filter((p) => p !== '/')) {
    const page = await browser.newPage({ viewport: { width: 320, height: 640 } });
    await page.goto(base + path, { waitUntil: 'load' });
    await page.evaluate(doubleText);
    for (const problem of await page.evaluate(overlaps)) note(`${path} @320 200% text`, problem);
    for (const problem of await page.evaluate(measure)) if (LOST.test(problem)) note(`${path} @320 200% text`, problem);
    await page.close();
  }

  // Controls, by hand: keyboard order, pause, the scene, the reel.
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${base}/`);
  const running = () => page.evaluate(() => document.querySelector('#hero').getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length);
  if (!await running()) note('/', 'the first screen is not moving before pause (the pause test would prove nothing)');
  await page.click('#heroPause');
  await page.waitForTimeout(200);
  if (await running()) note('/', 'pause does not stop the first screen');
  const seen = new Set();
  let hidden = 0;
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press('Tab');
    const at = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return { key: (e.id || e.getAttribute('href') || e.getAttribute('aria-label') || e.textContent).trim().slice(0, 40), shown: r.width > 0 && r.height > 0, ring: s.outlineStyle !== 'none' || s.boxShadow !== 'none' }; });
    if (!at) continue;
    seen.add(at.key);
    if (!at.shown || !at.ring) { hidden++; note('/', `keyboard focus is invisible on ${at.key}`); }
  }
  for (const want of ['watch', 'heroPause', 'scenePlay', '/compare/', '/privacy/']) {
    if (![...seen].some((k) => k === want || k.startsWith(want))) note('/', `keyboard never reaches ${want} (reached: ${[...seen].join(' | ')})`);
  }
  await page.goto(`${base}/`);
  await page.click('a.card[data-open="2"]');
  if (!await page.evaluate(() => document.querySelector('#feed')?.open)) note('/', 'a series card does not open the reel');
  for (const problem of await page.evaluate(measure)) note('/ reel open', problem);
  for (const problem of await page.evaluate(overlaps)) note('/ reel open', problem);
  if (SHOTS) await page.screenshot({ path: join(SHOTS, 'home-390-reel-open.png') });
  await page.keyboard.press('Escape');
  if (await page.evaluate(() => document.querySelector('#feed')?.open)) note('/', 'Escape does not close the reel');

  // Every link in every page answers.
  const links = new Set();
  for (const path of paths) for (const [, href] of readFileSync(join(DIST, path.endsWith('.html') ? path : `${path}index.html`), 'utf8').matchAll(/(?:href|src)="(\/[^"#]*)/g)) links.add(href);
  for (const href of links) { const r = await fetch(base + href); if (r.status !== 200) note(href, `linked but answers ${r.status}`); }
  console.log(`${paths.length} pages x 3 widths x with and without JavaScript; ${links.size} internal links and files`);
} finally {
  await browser.close();
  server.close();
}
const all = [...new Set(bad)];
console.log(all.length ? all.slice(0, 80).join('\n') + (all.length > 80 ? `\n... and ${all.length - 80} more` : '') : 'no problems');
process.exit(bad.length ? 1 : 0);
