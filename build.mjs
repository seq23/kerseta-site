// node build.mjs: data.mjs + templates -> dist/. Stops if a guard finds anything.
import { mkdirSync, writeFileSync, readFileSync, rmSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as data from './data.mjs';
import { layout, FULL, SOON, PLANNED, WITHOUT_PLAN, WITH_PLAN } from './src/templates.mjs';
import { homePage, seriesPages, SCENE } from './src/pages-home.mjs';
import { sitePages, contactLine } from './src/pages-site.mjs';
import { rivalPages } from './src/pages-rivals.mjs';
import { toText, mainOf } from './src/text.mjs';
import { headers } from './src/headers.mjs';
import { check } from './src/guards.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));

export function checkConfig(c) {
  const bad = [];
  if (!/^https:\/\/[^/]+$/.test(c.SITE_URL)) bad.push('SITE_URL must be https://host with no path or trailing slash');
  if (c.REDIRECT_TO && (!/^https:\/\/[^/]+$/.test(c.REDIRECT_TO) || c.REDIRECT_TO.includes('workers.dev'))) bad.push('REDIRECT_TO must be the real https domain, not a workers.dev address');
  if (c.PUBLIC) {
    if (!c.COMPANY_NAME.trim()) bad.push('PUBLIC is on but COMPANY_NAME is empty');
    if (!c.CONTACT_EMAIL.trim()) bad.push('PUBLIC is on but CONTACT_EMAIL is empty');
    if (/\bexample\b/.test(c.SITE_URL)) bad.push('PUBLIC is on but SITE_URL is still the example address');
  }
  if (bad.length) throw new Error(`Settings refused:\n- ${bad.join('\n- ')}`);
}

export function render(config) {
  const sources = [homePage(), ...seriesPages(), ...sitePages(), ...rivalPages()];
  return sources.map((page) => ({
    path: page.path, kind: page.kind, rival: rivalOf(page.path),
    title: page.title, desc: page.desc,
    html: layout(page, config).replaceAll('__CONTACT__', contactLine(config)),
  }));
}

// Which rival a compare page is about, from its address (the prices hub is about all of them).
const rivalOf = (path) => Object.keys(data.RIVALS).find((id) => new RegExp(`^/compare/(cancel-${id}|${id}-(promo-code|alternatives))/$`).test(path));

export function extraFiles(pages, config) {
  const listed = pages.filter((p) => p.path !== '/404.html');
  const titleOf = (p) => toText(/<title>([\s\S]*?)<\/title>/.exec(p.html)[1]);
  const about = `> ${FULL}, ${data.OURS.tagline}: vertical dramas with African and African American leads, in planning and made with AI. Not out yet. ${SOON}. The ${PLANNED} is a plan and may change. Planned: without a plan, ${WITHOUT_PLAN}; a plan is ${WITH_PLAN}.`;
  return {
    'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `<url><loc>${config.SITE_URL}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`,
    // Crawling is never blocked: while private, each page says noindex itself.
    'robots.txt': `# Search and AI crawlers are welcome.\nUser-agent: *\nAllow: /\n${['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'].map((bot) => `\nUser-agent: ${bot}\nAllow: /\n`).join('')}${config.PUBLIC ? `\nSitemap: ${config.SITE_URL}/sitemap.xml\n` : ''}`,
    'llms.txt': `# ${FULL}\n\n${about}\n\n## Pages\n${listed.map((p) => `- [${titleOf(p)}](${config.SITE_URL}${p.path}): ${p.desc}`).join('\n')}\n`,
    'llms-full.txt': `# ${FULL}\n\n${about}\n\n${listed.map((p) => `## ${titleOf(p)}\n${config.SITE_URL}${p.path}\n\n${toText(mainOf(p.html))}\n`).join('\n')}`,
  };
}

const shotRules = () => SCENE.map((f, i) => `.k${i + 1}{--o:${f.o};--still:${f.to}}`).join('\n');

export function wranglerConfig(config, out = './dist') {
  return `// Written by build.mjs from site.config.mjs. Do not edit by hand.\n${JSON.stringify({
    name: 'kerseta-tv',
    compatibility_date: '2026-11-01',
    workers_dev: true,
    ...(config.REDIRECT_TO ? { main: './worker.js', vars: { REDIRECT_TO: config.REDIRECT_TO, PUBLIC: String(config.PUBLIC) } } : {}),
    assets: { directory: out, not_found_handling: '404-page', ...(config.REDIRECT_TO ? { binding: 'ASSETS', run_worker_first: true } : {}) },
    observability: { enabled: false },
  }, null, 2)}\n`;
}

export function build(config, { out = join(ROOT, 'dist'), today = new Date() } = {}) {
  checkConfig(config);
  const pages = render(config);
  const files = extraFiles(pages, config);
  const { bad, warn } = check({ pages, files, config, data, today });
  if (bad.length) throw new Error(`Build refused:\n- ${bad.join('\n- ')}`);

  rmSync(out, { recursive: true, force: true });
  const put = (name, body) => { const f = join(out, name); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, body); };
  for (const p of pages) put(p.path.endsWith('.html') ? p.path : `${p.path}index.html`, p.html);
  for (const [name, body] of Object.entries(files)) put(name, body);
  for (const dir of ['art', 'fonts']) cpSync(join(ROOT, 'assets', dir), join(out, dir), { recursive: true });
  for (const f of ['icon.svg', 'page.js', 'share.jpg']) cpSync(join(ROOT, 'assets', f), join(out, f));
  put('page.css', `${readFileSync(join(ROOT, 'assets', 'page.css'), 'utf8')}\n${shotRules()}\n`);
  put('_headers', `/*\n${Object.entries(headers(config.PUBLIC)).map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n`);
  return { pages, warn, out };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { default: config } = await import('./site.config.mjs');
  try {
    const { pages, warn, out } = build(config);
    writeFileSync(join(ROOT, 'wrangler.jsonc'), wranglerConfig(config));
    for (const w of warn) console.log(`warning: ${w}`);
    console.log(`built ${pages.length} pages into ${out} (${config.PUBLIC ? 'PUBLIC' : 'private: every page noindex'})`);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
