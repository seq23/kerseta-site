// What must never ship. check() returns every problem it finds; the build stops on any.
import { toText, allWords, mainOf, unescape } from './text.mjs';

export const MAX_AGE_DAYS = 60;
const FULL_NAME = 'Kerseta Entertainment Television';
const BANNED = [
  [/\bket\b/i, 'the name written without dots'],
  [/diaspora[\s_-]*tv/i, 'the retired name DiasporaTV'],
  [/watch[\s-]*now/i, '"watch now" (nothing can be watched yet)'],
  [/cheapest/i, '"cheapest"'],
  [/free[\s-]*to[\s-]*finish/i, '"free to finish"'],
  [/streaming now/i, '"streaming now"'],
  [/generator/i, 'code or coin generator wording'],
];
// A made-up code: letters and digits run together in capitals, or a word offered as "code XYZ".
const CODE_SHAPES = [/\b(?=[A-Z0-9]*\d)(?=[A-Z0-9]*[A-Z])[A-Z0-9]{4,}\b/, /\b[Cc]ode\s*[:“"']\s*(?:[A-Za-z]*\d[A-Za-z0-9]*|[A-Z]{4,})\b/,/\b(?:[Uu]se|[Ee]nter|[Aa]pply|[Rr]edeem) (?:the )?code [A-Z0-9]{3,}/];
const MONEY = /\$\d+(?:\.\d{2})?/g;
const ANSWERLESS = ['/privacy/', '/terms/', '/contact/', '/404.html'];

const sourcesOf = (data) => [
  ...Object.entries(data.RIVALS).flatMap(([id, r]) => [['price', r.price], ['terms', r.terms], ['payments', r.payments], ['play', r.play]].filter(([k, s]) => k === 'price' || s).map(([k, s]) => [`${id} ${k}`, s])),
  ...Object.entries(data.STORE_HELP).map(([id, s]) => [`store help ${id}`, s]),
];

export function checkData(data, today = new Date()) {
  const bad = [];
  for (const [who, s] of sourcesOf(data)) {
    if (!s?.url?.startsWith('https://')) bad.push(`${who}: no source link`);
    const t = /^\d{4}-\d{2}-\d{2}$/.test(s?.checked ?? '') ? Date.parse(`${s.checked}T00:00:00Z`) : NaN;
    if (Number.isNaN(t)) { bad.push(`${who}: no check date`); continue; }
    const age = Math.floor((today.getTime() - t) / 86_400_000);
    if (age > MAX_AGE_DAYS) bad.push(`${who}: checked ${s.checked}, ${age} days ago (limit ${MAX_AGE_DAYS}); read it again`);
    if (age < -1) bad.push(`${who}: check date ${s.checked} is in the future`);
  }
  return bad;
}

const amounts = (data) => new Set([
  ...Object.values(data.RIVALS).flatMap((r) => [...r.plans, ...r.packs].flatMap((p) => p[1].match(MONEY) ?? [])),
  data.OURS.monthly, data.OURS.yearly, data.OURS.ending,
]);

const shingles = (text) => {
  const w = text.toLowerCase().match(/[a-z0-9$.’']+/g) ?? [];
  const set = new Set();
  for (let i = 0; i + 5 <= w.length; i++) set.add(w.slice(i, i + 5).join(' '));
  return set;
};

// Share of the shorter page's five-word runs that also appear in the other.
export function overlaps(pages) {
  const sets = pages.map((p) => [p.path, shingles(toText(mainOf(p.html)))]);
  const out = [];
  for (let i = 0; i < sets.length; i++) {
    for (let j = i + 1; j < sets.length; j++) {
      const [a, A] = sets[i], [b, B] = sets[j];
      let n = 0;
      for (const s of A) if (B.has(s)) n++;
      out.push({ a, b, share: n / Math.max(1, Math.min(A.size, B.size)) });
    }
  }
  return out.sort((x, y) => y.share - x.share);
}

// The pieces of a page a reader takes in together.
const sections = (html) => html.split(/(?=<section\b|<div class="p p|<header\b|<footer\b|<dialog\b|<nav\b)/);

export function check({ pages, files, config, data, today = new Date() }) {
  const bad = checkData(data, today), warn = [];
  const ok = amounts(data);
  const paths = new Set(pages.map((p) => p.path));
  const titles = new Map(), descs = new Map();

  const texts = [...pages.map((p) => [p.path, allWords(p.html)]), ...Object.entries(files)];
  for (const [where, text] of texts) {
    for (const [re, why] of BANNED) if (re.test(text)) bad.push(`${where}: ${why} ("${re.exec(text)[0]}")`);
    for (const re of CODE_SHAPES) if (re.test(text)) bad.push(`${where}: looks like an invented code ("${re.exec(text)[0]}")`);
    for (const m of text.match(MONEY) ?? []) if (!ok.has(m)) bad.push(`${where}: price ${m} is not in the data file`);
  }
  for (const [where, text] of Object.entries(files)) {
    for (const block of text.split(/\n(?=## )/)) {
      if (/\b20 episodes\b/i.test(block) && !(block.includes(data.OURS.ending) && /ending/i.test(block))) bad.push(`${where}: "20 episodes" without the paid endings beside it`);
    }
  }

  for (const p of pages) {
    const words = allWords(p.html);
    const title = unescape(/<title>([\s\S]*?)<\/title>/.exec(p.html)?.[1] ?? '');
    const desc = unescape(/<meta name="description" content="([^"]*)"/.exec(p.html)?.[1] ?? '');
    if (!title.includes(FULL_NAME)) bad.push(`${p.path}: title lacks the full name`);
    if (!toText(p.html.replace(/<title>[\s\S]*?<\/title>/, '')).includes(FULL_NAME)) bad.push(`${p.path}: page text lacks the full name`);
    if (!desc) bad.push(`${p.path}: no description`);
    if (titles.has(title)) bad.push(`${p.path}: same title as ${titles.get(title)}`);
    if (descs.has(desc)) bad.push(`${p.path}: same description as ${descs.get(desc)}`);
    titles.set(title, p.path); descs.set(desc, p.path);
    if (/__[A-Z_]+__|\bundefined\b|\[object |\bNaN\b/.test(words)) bad.push(`${p.path}: a placeholder or broken value is showing`);

    const noindex = /<meta name="robots" content="noindex">/.test(p.html);
    const wantNo = !config.PUBLIC || p.path === '/404.html';
    if (noindex !== wantNo) bad.push(`${p.path}: ${wantNo ? 'missing noindex' : 'says noindex on the public site'}`);

    for (const s of sections(p.html)) {
      const t = toText(s);
      if (/\b20 episodes\b/i.test(t) && !(t.includes(data.OURS.ending) && /ending/i.test(t))) bad.push(`${p.path}: "20 episodes" without the paid endings in the same section`);
    }
    if (/\b20 episodes\b/i.test(desc) && !desc.includes(data.OURS.ending)) bad.push(`${p.path}: description says 20 episodes without the paid endings`);

    if (!ANSWERLESS.includes(p.path)) {
      const a = /<p class="answer">([\s\S]*?)<\/p>/.exec(p.html)?.[1];
      const n = a ? toText(a).split(/\s+/).filter(Boolean).length : 0;
      if (n < 40 || n > 60) bad.push(`${p.path}: direct answer is ${n} words (40 to 60)`);
    }

    for (const [, href] of p.html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
      if (href.startsWith('/') && !paths.has(href.split('#')[0])) bad.push(`${p.path}: link to ${href} goes nowhere`);
    }
  }

  // Every rival page shows where its figures came from, and when.
  for (const p of pages.filter((x) => x.rival)) {
    const s = data.RIVALS[p.rival].price;
    if (!p.html.includes(`href="${s.url}"`)) bad.push(`${p.path}: no source link for ${p.rival}`);
    if (!/checked \d{1,2} [A-Z][a-z]{2} \d{4}/.test(toText(p.html))) bad.push(`${p.path}: no check date`);
  }
  for (const p of pages.filter((x) => x.kind.includes('promo'))) {
    const n = data.RIVALS[p.rival].name;
    const first = /<section class="first">([\s\S]*?)<\/section>/.exec(p.html)?.[1] ?? '';
    const t = unescape(toText(first));
    if (!/<h1>[^<]+<\/h1>/.test(first)) bad.push(`${p.path}: no headline on the first screen`);
    if (!t.includes('Coming soon')) bad.push(`${p.path}: "Coming soon" is not on the first screen`);
    if (!t.includes(`We don't sell ${n} codes. ${FULL_NAME} is not affiliated with ${n}.`)) bad.push(`${p.path}: the no-codes, not-affiliated line is missing from the first screen`);
    const asked = [...p.html.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/g)].map((m) => unescape(toText(m[1])).toLowerCase());
    for (const words of ['discount code', 'free trial']) if (!asked.some((h) => h.includes(words))) bad.push(`${p.path}: no heading or question says "${words}"`);
  }
  for (const p of pages.filter((x) => x.kind.startsWith('rival'))) {
    if (!p.html.includes('When we are not the right choice')) bad.push(`${p.path}: no "when we are not the right choice"`);
    if (!p.html.includes('<table')) bad.push(`${p.path}: no table of its own`);
  }
  for (const o of overlaps(pages.filter((x) => x.kind.startsWith('rival')))) {
    const line = `${o.a} and ${o.b} share ${Math.round(o.share * 100)}% of their words`;
    if (o.share > 0.5) bad.push(line);
    else if (o.share > 0.4) warn.push(line);
  }

  // Nothing more than two clicks from home.
  const links = new Map(pages.map((p) => [p.path, [...p.html.matchAll(/<a\b[^>]*\shref="(\/[^"#]*)[^"]*"/g)].map((m) => m[1])]));
  let ring = ['/'];
  const near = new Set(ring);
  for (let click = 0; click < 2; click++) {
    ring = ring.flatMap((p) => links.get(p) ?? []).filter((p) => !near.has(p) && near.add(p));
  }
  for (const p of paths) if (p !== '/404.html' && !near.has(p)) bad.push(`${p}: more than two clicks from home`);

  // The crawler files match the switch.
  const announced = /^Sitemap:/m.test(files['robots.txt'] ?? '');
  if (announced !== config.PUBLIC) bad.push(`robots.txt: sitemap ${announced ? 'announced while private' : 'not announced on the public site'}`);
  if (/^Disallow:\s*\//m.test(files['robots.txt'] ?? '')) bad.push('robots.txt: blocks crawling');
  for (const p of pages) {
    const listed = (files['sitemap.xml'] ?? '').includes(`<loc>${config.SITE_URL}${p.path}</loc>`);
    if (listed === (p.path === '/404.html')) bad.push(`sitemap.xml: ${p.path} ${listed ? 'should not be listed' : 'is missing'}`);
  }

  return { bad: [...new Set(bad)], warn };
}
