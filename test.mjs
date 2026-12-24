// node --test test.mjs : every guard, shown failing on the defect it exists to catch.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as data from './data.mjs';
import { build, render, extraFiles, checkConfig, wranglerConfig } from './build.mjs';
import { check, checkData } from './src/guards.mjs';
import { headers } from './src/headers.mjs';
import worker from './worker.js';
import defaults from './site.config.mjs';

const TODAY = new Date('2026-12-23T12:00:00Z');
const PRIVATE = { ...defaults, PUBLIC: false, COMPANY_NAME: '', CONTACT_EMAIL: '' };
const LIVE = { SITE_URL: 'https://kerseta.test', PUBLIC: true, REDIRECT_TO: '', COMPANY_NAME: 'TEST Company', CONTACT_EMAIL: 'test@kerseta.test' };

// Run the guards over the real pages after damaging one thing.
const run = ({ config = PRIVATE, page, edit, file, editFile, facts = data, today = TODAY } = {}) => {
  const pages = render(config);
  const files = extraFiles(pages, config);
  if (page) {
    const p = pages.find((x) => x.path === page);
    assert.ok(p, `no page ${page}`);
    const next = edit(p.html);
    assert.notEqual(next, p.html, `the edit changed nothing on ${page}`);
    p.html = next;
  }
  if (file) {
    const next = editFile(files[file]);
    assert.notEqual(next, files[file], `the edit changed nothing in ${file}`);
    files[file] = next;
  }
  return check({ pages, files, config, data: facts, today });
};
const red = (result, re) => assert.ok(result.bad.some((b) => re.test(b)), `expected ${re}, got:\n${result.bad.join('\n') || '(nothing)'}`);
const addWords = (words) => (html) => html.replace('</main>', `<section><p>${words}</p></section></main>`);
const PROMO = '/compare/reelshort-promo-code/';

test('the real site passes the guards, private and public', () => {
  assert.deepEqual(run().bad, []);
  assert.deepEqual(run({ config: LIVE }).bad, []);
});

test('a rival price needs a source link and a check date, and goes stale after 60 days', () => {
  const later = (days) => new Date(Date.UTC(2026, 11, 23 + days, 12));
  assert.deepEqual(checkData(data, later(60)), []);
  red({ bad: checkData(data, later(61)) }, /61 days ago/);
  red({ bad: checkData(data, later(-3)) }, /in the future/);
  const facts = (price) => ({ ...data, RIVALS: { ...data.RIVALS, reelshort: { ...data.RIVALS.reelshort, price } } });
  red({ bad: checkData(facts({ checked: '2026-12-23' }), TODAY) }, /reelshort price: no source link/);
  red({ bad: checkData(facts({ url: 'https://a.test' }), TODAY) }, /reelshort price: no check date/);
});

test('a rival page shows its source link and the date', () => {
  red(run({ page: PROMO, edit: (h) => h.replaceAll(`href="${data.RIVALS.reelshort.price.url}"`, 'href="https://elsewhere.test"') }), /no source link for reelshort/);
  red(run({ page: PROMO, edit: (h) => h.replaceAll(/checked (?=\d)/g, 'seen ') }), /no check date/);
});

test('banned wording fails in a page, in alt text and in llms files', () => {
  for (const [words, re] of [
    ['KET is here', /without dots/],
    ['DiasporaTV', /retired name/],
    ['Watch now', /watch now/],
    ['The cheapest of all', /cheapest/],
    ['It is free to finish', /free to finish/],
    ['Streaming now', /streaming now/],
    ['A code generator', /generator/],
  ]) {
    red(run({ page: PROMO, edit: addWords(words) }), re);
    red(run({ file: 'llms.txt', editFile: (t) => `${t}\n${words}` }), re);
  }
  red(run({ page: '/', edit: (h) => h.replace('alt="', 'alt="KET ') }), /without dots/);
});

test('an invented code fails; the words "promo code" alone do not', () => {
  for (const words of ['Try SAVE20 today', 'Promo code: WELCOME', 'Use code FREEBIE', 'enter the code ABC']) {
    red(run({ page: PROMO, edit: addWords(words) }), /invented code/);
  }
  assert.deepEqual(run({ page: PROMO, edit: addWords('DramaBox promo code: read this first') }).bad, []);
});

test('a price that is not in the data file fails', () => {
  red(run({ page: PROMO, edit: addWords('Only $3.33 today') }), /price \$3\.33 is not in the data file/);
});

test('"20 episodes" needs the paid endings in the same section, description and llms block', () => {
  red(run({ page: PROMO, edit: addWords('Each series is 20 episodes.') }), /in the same section/);
  red(run({ page: PROMO, edit: (h) => h.replace('name="description" content="', 'name="description" content="20 episodes. ') }), /description says 20 episodes/);
  red(run({ file: 'llms.txt', editFile: (t) => `${t}\n## More\nEach series is 20 episodes.` }), /llms\.txt: "20 episodes"/);
  assert.deepEqual(run({ page: PROMO, edit: addWords(`Each is 20 episodes, and each ending is ${data.OURS.ending}.`) }).bad, []);
});

test('the full name is in every title and on every page', () => {
  red(run({ page: PROMO, edit: (h) => h.replace(/<title>[\s\S]*?<\/title>/, '<title>K.E.T.</title>') }), /title lacks the full name/);
  red(run({ page: '/contact/', edit: (h) => h.replace(/(<body[\s\S]*)/, (b) => b.replaceAll('Kerseta Entertainment Television', 'K.E.T.')) }), /page text lacks the full name/);
});

test('titles and descriptions are unique and present, and nothing broken is showing', () => {
  const about = render(PRIVATE).find((p) => p.path === '/about/');
  const title = /<title>[\s\S]*?<\/title>/.exec(about.html)[0];
  red(run({ page: PROMO, edit: (h) => h.replace(/<title>[\s\S]*?<\/title>/, title) }), /same title as/);
  red(run({ page: PROMO, edit: (h) => h.replace(/(name="description" content=")[^"]*/, `$1${about.desc}`) }), /same description as/);
  red(run({ page: PROMO, edit: (h) => h.replace(/(name="description" content=")[^"]*/, '$1') }), /no description/);
  red(run({ page: PROMO, edit: addWords('Price: undefined') }), /broken value/);
});

test('search pages open with a 40 to 60 word answer', () => {
  red(run({ page: PROMO, edit: (h) => h.replace(/<p class="answer">[\s\S]*?<\/p>/, '<p class="answer">Too short.</p>') }), /direct answer is 2 words/);
  red(run({ page: PROMO, edit: (h) => h.replace('<p class="answer">', `<p class="answer">${'word '.repeat(40)}`) }), /direct answer is \d+ words/);
});

test('private means noindex everywhere; public means only the 404 has it', () => {
  red(run({ page: PROMO, edit: (h) => h.replace('<meta name="robots" content="noindex">', '') }), /missing noindex/);
  red(run({ config: LIVE, page: PROMO, edit: (h) => h.replace('</head>', '<meta name="robots" content="noindex"></head>') }), /noindex on the public site/);
  red(run({ config: LIVE, page: '/404.html', edit: (h) => h.replace('<meta name="robots" content="noindex">', '') }), /404\.html: missing noindex/);
});

test('robots.txt and sitemap.xml match the switch', () => {
  red(run({ file: 'robots.txt', editFile: (t) => `${t}\nSitemap: https://kerseta.test/sitemap.xml\n` }), /announced while private/);
  red(run({ config: LIVE, file: 'robots.txt', editFile: (t) => t.replace(/^Sitemap:.*$/m, '') }), /not announced/);
  red(run({ config: LIVE, file: 'robots.txt', editFile: (t) => `${t}\nDisallow: /\n` }), /blocks crawling/);
  red(run({ config: LIVE, file: 'sitemap.xml', editFile: (t) => t.replace(/<url><loc>[^<]*\/about\/<\/loc><\/url>/, '') }), /\/about\/ is missing/);
  red(run({ config: LIVE, file: 'sitemap.xml', editFile: (t) => t.replace('</urlset>', '<url><loc>https://kerseta.test/404.html</loc></url></urlset>') }), /should not be listed/);
});

test('a promo page carries headline, "Coming soon" and the no-codes line on its first screen', () => {
  const first = (change) => (h) => h.replace(/<section class="first">[\s\S]*?<\/section>/, change);
  red(run({ page: PROMO, edit: first((s) => s.replace(/<h1>[\s\S]*?<\/h1>/, '')) }), /no headline/);
  red(run({ page: PROMO, edit: first((s) => s.replaceAll('Coming soon', 'Soon')) }), /"Coming soon" is not on the first screen/);
  red(run({ page: PROMO, edit: first((s) => s.replace('not affiliated', 'friends')) }), /not-affiliated line/);
});

test('each rival page has its own table and says when we are not the right choice', () => {
  red(run({ page: PROMO, edit: (h) => h.replaceAll('When we are not the right choice', 'More') }), /no "when we are not the right choice"/);
  red(run({ page: '/compare/cancel-reelshort/', edit: (h) => h.replaceAll('<table', '<div') }), /no table of its own/);
});

test('two rival pages that are mostly the same text fail', () => {
  const other = render(PRIVATE).find((p) => p.path === '/compare/dramabox-promo-code/');
  const main = /<main\b[^>]*>[\s\S]*<\/main>/.exec(other.html)[0];
  red(run({ page: PROMO, edit: (h) => h.replace(/<main\b[^>]*>[\s\S]*<\/main>/, () => main) }), /share 100% of their words/);
});

test('a link to nowhere fails, and so does a page more than two clicks from home', () => {
  red(run({ page: PROMO, edit: addWords('<a href="/nowhere/">here</a>') }), /link to \/nowhere\/ goes nowhere/);
  const pages = render(PRIVATE);
  for (const p of pages) p.html = p.html.replaceAll('href="/series/unicorn/"', 'href="/about/"');
  red(check({ pages, files: extraFiles(pages, PRIVATE), config: PRIVATE, data, today: TODAY }), /\/series\/unicorn\/: more than two clicks/);
});

test('a PUBLIC build is refused while the company, email or address is not real', () => {
  assert.throws(() => checkConfig({ ...LIVE, COMPANY_NAME: ' ' }), /COMPANY_NAME is empty/);
  assert.throws(() => checkConfig({ ...LIVE, CONTACT_EMAIL: '' }), /CONTACT_EMAIL is empty/);
  assert.throws(() => checkConfig({ ...LIVE, SITE_URL: 'https://kerseta-tv.example.workers.dev' }), /example address/);
  assert.throws(() => checkConfig({ ...LIVE, SITE_URL: 'https://kerseta.test/' }), /SITE_URL/);
  assert.throws(() => checkConfig({ ...LIVE, REDIRECT_TO: 'https://x.workers.dev' }), /REDIRECT_TO/);
  checkConfig(LIVE);
});

test('the default settings are private, and a refused build writes nothing', () => {
  assert.equal(defaults.PUBLIC, false);
  const out = join(mkdtempSync(join(tmpdir(), 'ket-')), 'dist');
  assert.throws(() => build({ ...PRIVATE, PUBLIC: true }, { out, today: TODAY }), /Settings refused/);
  assert.throws(() => build(PRIVATE, { out, today: new Date('2027-06-01') }), /Build refused/);
  assert.equal(existsSync(out), false);
});

test('a built site has every file, and private headers say noindex', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ket-'));
  const out = join(dir, 'dist');
  build(PRIVATE, { out, today: TODAY });
  for (const f of ['index.html', '404.html', 'sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt', 'page.css', 'page.js', 'icon.svg', 'share.jpg', '_headers']) assert.ok(existsSync(join(out, f)), f);
  assert.match(readFileSync(join(out, '_headers'), 'utf8'), /X-Robots-Tag: noindex/);
  build(LIVE, { out, today: TODAY });
  assert.doesNotMatch(readFileSync(join(out, '_headers'), 'utf8'), /X-Robots-Tag/);
  assert.equal(headers(false)['X-Robots-Tag'], 'noindex');
  rmSync(dir, { recursive: true, force: true });
});

test('once a domain is set, the workers.dev address sends every path to it', async () => {
  const env = { REDIRECT_TO: 'https://kerseta.test', PUBLIC: 'false', ASSETS: { fetch: async () => new Response('page', { status: 200 }) } };
  const moved = await worker.fetch(new Request('https://kerseta-tv.someone.workers.dev/about/?a=1'), env);
  assert.equal(moved.status, 301);
  assert.equal(moved.headers.get('location'), 'https://kerseta.test/about/?a=1');
  const served = await worker.fetch(new Request('https://kerseta.test/about/'), env);
  assert.equal(served.status, 200);
  assert.equal(served.headers.get('x-robots-tag'), 'noindex');
  assert.match(served.headers.get('content-security-policy'), /default-src 'none'/);
  assert.match(wranglerConfig({ ...LIVE, REDIRECT_TO: 'https://kerseta.test' }), /"run_worker_first": true/);
  assert.doesNotMatch(wranglerConfig(PRIVATE), /"main"/);
});

test('every promo page asks about a "discount code" and a "free trial" in a heading or question', () => {
  for (const words of ['discount code', 'free trial']) {
    red(run({ page: PROMO, edit: (h) => h.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (all, n, a, text) => `<h${n}${a}>${text.replace(new RegExp(words, 'gi'), 'offer')}</h${n}>`) }), new RegExp(`no heading or question says "${words}"`));
  }
});

test('every rival has a promo page, a cancel page and an alternatives page', () => {
  const paths = new Set(render(PRIVATE).map((p) => p.path));
  const missing = Object.keys(data.RIVALS).flatMap((id) => [`${id}-promo-code`, `cancel-${id}`, `${id}-alternatives`]).filter((slug) => !paths.has(`/compare/${slug}/`));
  assert.deepEqual(missing, []);
});

test('what a plan gets you is said wherever a reader decides', () => {
  const pages = render(PRIVATE);
  const files = extraFiles(pages, PRIVATE);
  const said = /every episode and (every )?ending, with no ads|every episode and every ending with no ads/i;
  for (const path of ['/', '/how-it-works/', '/questions/', '/compare/short-drama-app-prices/']) {
    assert.match(pages.find((p) => p.path === path).html, said, path);
  }
  for (const name of ['llms.txt', 'llms-full.txt']) assert.match(files[name], said, name);
  const without = pages.filter((p) => /-(promo-code|alternatives)\/$/.test(p.path) && !p.html.includes('What a plan gets you')).map((p) => p.path);
  assert.deepEqual(without, []);
  assert.match(pages.find((p) => p.path === '/').html, /What a plan gets you/);
});
