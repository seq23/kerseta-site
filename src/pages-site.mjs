// Price and how it works, about, questions, privacy, terms, contact, and the 404.
import { OURS, SHOWS } from '../data.mjs';
import { esc, FULL, SOON, PLANNED, ENDINGS, WITHOUT_PLAN, WITH_PLAN, faqBlock, table } from './templates.mjs';

const seriesList = () => `<ul class="plain">${SHOWS.map((s) => `<li><a href="/series/${s.slug}/">${s.title}</a>: ${s.hook}</li>`).join('')}</ul>`;

const QUESTIONS = [
  ['Is K.E.T. out yet?', `No. ${FULL} is being built. It is coming soon to the App Store and Google Play, and there is nothing to download today.`],
  ['When does it open?', 'We have not announced a date.'],
  ['What will it cost?', `${OURS.monthly} a month or ${OURS.yearly} a year, as planned. There is no weekly plan. Prices may change before the apps open.`],
  ['Will there be coins?', 'No coins are planned.'],
  ['Are there ads?', `As planned, not with a plan. Without one, ${WITHOUT_PLAN}.`],
  [`What do I get for ${OURS.monthly} a month?`, `As planned, ${WITH_PLAN}. ${OURS.yearly} a year gets you the same. Without a plan, ${WITHOUT_PLAN}, and an ending is ${OURS.ending}, up to three across all series.`],
  ['How do the endings work?', `You pick. ${ENDINGS}`],
  ['Is it made with AI?', 'Yes. The series will be made with AI. The people in the pictures are not real and the stories are fiction.'],
  ['What can I watch first?', `Six series are in planning, with African and African American leads: ${SHOWS.map((s) => s.title).join(', ')}.`],
  ['Which phones?', 'iPhone and Android are planned.'],
  ['Do you have promo codes for other apps?', `No. ${OURS.name} does not sell or give out codes for any other app, and has no link with them.`],
];

export const sitePages = () => [
  {
    path: '/how-it-works/', kind: 'info',
    title: `Price and how it works: ${OURS.monthly} a month, planned`,
    desc: `${FULL} is planned at ${OURS.monthly} a month or ${OURS.yearly} a year, with no coins and no weekly plan. ${ENDINGS}`,
    crumbs: [['Price and how it works', '/how-it-works/']],
    main: `<section class="lead"><p class="soonline">${SOON}</p>
<h1>What K.E.T. will cost, and how it works</h1>
<p class="answer">${FULL} is planned at ${OURS.monthly} a month or ${OURS.yearly} a year. There are no coins and no weekly plan. A plan has no ads. Without one, ads play before episodes from episode ${OURS.adFromEpisode}. ${ENDINGS} The apps are not out yet.</p></section>
<section><h2>The planned price</h2>
${table('Planned, and may change before the apps open.', ['What', 'Planned'], [
    ['Monthly plan', `${OURS.monthly} a month`],
    ['Yearly plan', `${OURS.yearly} a year`],
    ['Weekly plan', 'None'],
    ['Coins', 'None'],
    ['Without a plan', `Episodes 1 to ${OURS.adFromEpisode - 1} free with no ads; from episode ${OURS.adFromEpisode} free with one ad before each; an ending is ${OURS.ending}, up to three across all series`],
    ['With a plan', WITH_PLAN[0].toUpperCase() + WITH_PLAN.slice(1)],
  ])}
</section>
<section><h2>Watching a series</h2>
<ol class="steps">
<li>Pick one of the series. Each one is planned with ${OURS.episodes} episodes, watched on your phone, upright.</li>
<li>Watch the first six episodes free with no ads. From episode ${OURS.adFromEpisode} they are still free without a plan, with one ad before each. With a plan there are no ads.</li>
<li>Pick your ending. ${ENDINGS}</li>
</ol>
<p>So all ${OURS.episodes} episodes are planned without coins. ${ENDINGS}</p></section>
<section><h2>Next</h2><p><a href="/compare/short-drama-app-prices/">What other short drama apps list today</a></p>${seriesList()}</section>`,
  },
  {
    path: '/about/', kind: 'info',
    title: 'About Kerseta Entertainment Television: TV for the Diaspora',
    desc: `${FULL} is planning vertical dramas with African and African American leads, made with AI, for iPhone and Android. Coming soon.`,
    crumbs: [['About', '/about/']],
    main: `<section class="lead"><p class="soonline">${SOON}</p>
<h1>TV for the Diaspora</h1>
<p class="answer">${FULL} is planning short, upright drama series with African and African American leads, made with AI, for iPhone and Android. Six series are in planning, from a wedding that goes wrong to a 1956 search that runs from Mississippi to Detroit. It is not out yet.</p></section>
<section><h2>What we are making</h2>
<p>Stories you watch on your phone in one hand: a family fight over an empire, a ringing phone in an empty office, a second set of books, a will with a second version. The leads are African and African American, and the places cross countries and generations.</p>
<p>The series will be made with AI. The people on screen are not real, and the stories are fiction.</p>
<h2>The six series in planning</h2>${seriesList()}
<p><a href="/how-it-works/">What it will cost and how it works</a></p></section>`,
  },
  {
    path: '/questions/', kind: 'info',
    title: 'Questions and answers about price, coins, endings and AI',
    desc: `Plain answers about ${FULL}: not out yet, ${PLANNED}, no coins, made with AI. ${ENDINGS}`,
    crumbs: [['Questions', '/questions/']],
    faq: QUESTIONS,
    main: `<section class="lead"><p class="soonline">${SOON}</p>
<h1>Questions and answers</h1>
<p class="answer">${FULL} is not out yet. It is planned at ${OURS.monthly} a month or ${OURS.yearly} a year, without coins or a weekly plan. It will show vertical dramas with African and African American leads, made with AI. You pick each ending. ${ENDINGS}</p></section>
${faqBlock(QUESTIONS, 'What people ask')}`,
  },
  {
    path: '/privacy/', kind: 'info',
    title: 'Privacy: no cookies, no trackers, no forms',
    desc: `What this website collects: no cookies, no analytics, no forms. Cloudflare hosts it and sees your IP address to send you the pages. ${FULL}.`,
    crumbs: [['Privacy', '/privacy/']],
    main: `<section class="lead"><h1>Privacy</h1>
<p>This page is about this website, the coming-soon site for ${FULL}. The apps are not out yet, and they will have their own privacy notice before they open.</p></section>
<section><h2>What this site does not do</h2>
<ul>
<li>It sets no cookies and stores nothing on your device.</li>
<li>It runs no analytics, ads or trackers.</li>
<li>It has no forms, accounts or email sign-up.</li>
<li>Its fonts and pictures come from this site, not from other companies.</li>
</ul>
<h2>What is seen</h2>
<p>The site is hosted by Cloudflare. To send you a page and keep the site safe, Cloudflare receives your IP address, your browser details and the address of the page you asked for, and handles them under its own privacy policy at <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">cloudflare.com/privacypolicy</a>.</p>
<p>The share button on the home page opens your phone’s own share sheet or copies the link. Nothing is sent to us by pressing it.</p>
<p>If you email us, we get your address and what you write, and use them to answer you.</p>
<p>Links on our compare pages go to other companies’ sites. Their rules apply there.</p>
<h2>Who to ask</h2><p>__CONTACT__</p></section>`,
  },
  {
    path: '/terms/', kind: 'info',
    title: 'Terms for this website',
    desc: `Terms for the coming-soon website of ${FULL}: nothing is sold here, prices are planned, and names on compare pages belong to their owners.`,
    crumbs: [['Terms', '/terms/']],
    main: `<section class="lead"><h1>Terms for this website</h1>
<p>This website tells you about ${FULL}, which is not out yet. By using the site you accept these plain terms.</p></section>
<section>
<h2>Nothing is sold here</h2><p>You cannot buy, subscribe or sign up on this site. Series, features and prices are described as plans and may change before the apps open.</p>
<h2>Other companies</h2><p>Compare pages name other apps to show what they listed on a stated date. Their names belong to their owners. ${OURS.name} has no link with them, is not endorsed by them, and sells none of their codes, coins or plans. Listings change, so check the store before you pay.</p>
<h2>Made with AI</h2><p>The pictures and the scene on this site are made with AI. The people shown are not real and the stories are fiction. Any likeness to a real person is not intended.</p>
<h2>Using what you see</h2><p>Please ask before copying our pictures or pages. Linking to us is always welcome.</p>
<h2>Mistakes</h2><p>If something here is wrong, tell us and we will correct it. __CONTACT__</p>
</section>`,
  },
  {
    path: '/contact/', kind: 'info',
    title: 'Contact and corrections',
    desc: `How to reach ${FULL}, including to correct a price or fact on our compare pages.`,
    crumbs: [['Contact', '/contact/']],
    main: `<section class="lead"><p class="soonline">${SOON}</p><h1>Contact</h1>
<p>__CONTACT__</p>
<p>Seen a price or fact on a compare page that is out of date or wrong? Tell us which page and what the store shows, and we will correct it.</p>
<p><a href="/questions/">Most answers are on the questions page.</a></p></section>`,
  },
  {
    path: '/404.html', kind: 'info notfound',
    title: 'Page not found',
    desc: `That page is not on the ${FULL} website.`,
    main: `<section class="lead"><h1>That page is not here.</h1><p>The address may have a typo, or the page has moved.</p>
<p><a class="btn" href="/">Go to the home page</a></p><p><a href="/compare/">Compare short drama apps</a></p></section>`,
  },
];

export const contactLine = (cfg) => `${esc(cfg.COMPANY_NAME || '[company name to be decided]')}: ${cfg.CONTACT_EMAIL ? `<a href="mailto:${esc(cfg.CONTACT_EMAIL)}">${esc(cfg.CONTACT_EMAIL)}</a>` : '[contact email to be decided]'}`;
