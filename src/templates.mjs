// Shared page shell and small pieces. No framework.
import { OURS } from '../data.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const FULL = `${OURS.short} ${OURS.name}`;
export const SOON = 'Coming soon to the App Store and Google Play';
export const PLANNED = `planned ${OURS.monthly} a month or ${OURS.yearly} a year`;
// The sentence that travels with every "20 episodes" claim: the endings cost extra.
export const ENDINGS = `Three endings are planned: ${OURS.ending} each, up to three across all series, or all with a plan.`;

export const WITHOUT_PLAN = `episodes 1 to ${OURS.adFromEpisode - 1} of every series are free with no ads, and from episode ${OURS.adFromEpisode} they are free with one ad before each`;
export const WITH_PLAN = 'every episode and every ending, with no ads';
export const PLAN_GETS = 'Every episode and ending, no ads (planned)';

export const day = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]} ${y}`;
};

export const art = (id, alt, extra = 'loading="lazy"') =>
  `<img src="/art/${id}.webp" width="756" height="1344" alt="${esc(alt)}" ${extra}>`;

export const mark = (s, tag = 'h3') =>
  `<${tag} class="mark m-${s.id}" aria-label="${esc(s.title)}"><span aria-hidden="true">${s.mark}</span></${tag}>`;

export const names = (tag) =>
  `<${tag} class="names"><span class="big">${OURS.short}<em>:</em></span> <span class="mid">${OURS.tagline}</span> <span class="small">${OURS.name}</span></${tag}>`;

export const table = (caption, head, rows) =>
  `<div class="tw"><table><caption>${caption}</caption><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
<tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map((c, i) => `<td data-th="${esc(head[i + 1].replace(/<[^>]+>/g, ''))}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export const faqBlock = (faq, heading = 'Questions') =>
  `<section class="faq"><h2>${heading}</h2>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>`;

const FOOT_LINKS = [
  ['/', 'Home'], ['/how-it-works/', 'Price and how it works'], ['/questions/', 'Questions'], ['/compare/', 'Compare apps and prices'],
  ['/about/', 'About'], ['/contact/', 'Contact'], ['/privacy/', 'Privacy'], ['/terms/', 'Terms'],
];

export const footLinks = (cfg) => `<nav class="links" aria-label="All pages"><ul>${FOOT_LINKS.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></nav>
<p class="who">${FULL}, ${OURS.tagline}. A service of ${esc(cfg.COMPANY_NAME || '[company name to be decided]')}.</p>`;

const topBar = () => `<header class="top"><a class="lock" href="/"><strong>${OURS.short}<em>:</em> ${OURS.tagline}</strong><span>${OURS.name}</span></a>
<nav aria-label="Main"><a href="/#series">Series</a><a href="/how-it-works/">Price</a><a href="/compare/">Compare</a><a href="/questions/">Questions</a></nav></header>`;

const stdFooter = (cfg) => `<footer class="foot"><p class="big-soon">${SOON}</p>
<p class="note">Series, features and prices are planned and may change. The series will be made with AI; the people in the pictures are not real.</p>
${footLinks(cfg)}</footer>`;

const jsonld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

export function layout(page, cfg) {
  const url = cfg.SITE_URL + page.path;
  const title = page.title.includes(OURS.name) ? page.title : `${page.title} | ${FULL}`;
  const ld = [];
  if (page.path === '/') {
    ld.push({ '@context': 'https://schema.org', '@type': 'Organization', name: OURS.name, alternateName: OURS.short, url: cfg.SITE_URL + '/', logo: cfg.SITE_URL + '/icon.svg' });
    ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: FULL, url: cfg.SITE_URL + '/' });
  }
  if (page.crumbs) {
    ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...page.crumbs].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: cfg.SITE_URL + path })) });
  }
  if (page.faq) {
    ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
  const crumbs = page.crumbs
    ? `<nav class="crumbs" aria-label="You are here"><a href="/">Home</a>${page.crumbs.map(([n, p], i) => (i === page.crumbs.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${p}">${esc(n)}</a>`)).join('')}</nav>`
    : '';
  const notFound = page.path === '/404.html';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.desc)}">
${!cfg.PUBLIC || notFound ? '<meta name="robots" content="noindex">\n' : ''}${notFound ? '' : `<link rel="canonical" href="${esc(url)}">\n`}<meta name="theme-color" content="#08070a">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(page.desc)}">
<meta property="og:type" content="website">
${notFound ? '' : `<meta property="og:url" content="${esc(url)}">\n`}<meta property="og:image" content="${esc(cfg.SITE_URL)}/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`${OURS.short}: ${OURS.tagline}. ${OURS.name}. ${SOON}.`)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/page.css">
<script src="/page.js" defer></script>
${ld.map(jsonld).join('\n')}
</head>
<body class="${page.kind}">
<a class="skip" href="#main">Skip to the page</a>
${page.header ?? topBar()}
<main id="main">
${crumbs}${page.main}
</main>
${page.footer ? page.footer(cfg) : stdFooter(cfg)}
</body>
</html>
`;
}
