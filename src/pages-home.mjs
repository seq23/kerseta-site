// Home (the approved second home page, renamed) and the six series pages.
import { OURS, SHOWS, RIVALS } from '../data.mjs';
import { esc, FULL, SOON, PLANNED, ENDINGS, art, mark, names, table, footLinks, day, WITHOUT_PLAN, WITH_PLAN, PLAN_GETS } from './templates.mjs';

const HERO = ['lagos', 'seed', 'crown'].map((id) => SHOWS.find((s) => s.id === id));

// id, ms on screen, camera start and end, focal point, speaker, line. build.mjs turns the camera values into CSS.
export const SCENE = [
  { id: 'scene-enter', ms: 4200, from: 'scale(1.06)', to: 'scale(1.16) translateY(-1%)', o: '50% 36%', who: 'Bísí', line: 'Everyone came. For us.' },
  { id: 'scene-devin', ms: 4200, from: 'scale(1.2)', to: 'scale(1.08)', o: '50% 36%', who: 'Bísí', line: 'Devin, why isn’t my family’s name on the cards?' },
  { id: 'scene-aunt', ms: 4600, from: 'scale(1.1)', to: 'scale(1.32)', o: '48% 30%', who: 'His aunt', line: 'Raise a glass. To Devin’s fiancée.' },
  { id: 'lagos', ms: 3600, from: 'scale(1.95)', to: 'scale(2.05)', o: '100% 42%', who: 'Woman in red', line: 'Thank you, Auntie.' },
  { id: 'lagos', ms: 3000, from: 'scale(1.5)', to: 'scale(1.85)', o: '14% 34%', who: 'Bísí', line: 'Devin. Who is' },
];
const SCENE_ALT = [
  'The bride in ivory lace steps into the rehearsal dinner.',
  'The bride looks at the groom, waiting for an answer.',
  'An older woman raises her glass at the table.',
  'The woman in red stands close to the groom.',
  'Close on the bride as she understands.',
];

const listed = (id, i) => {
  const [, price, period] = RIVALS[id].plans[i];
  return `${price} ${period}`.trim();
};

const READ = day(RIVALS.mansa.price.checked);

function why() {
  const rows = [
    ['Price', `${OURS.monthly} a month or ${OURS.yearly} a year, planned`, `Mansa ${listed('mansa', 0)} or ${listed('mansa', 1)}. DramaWave monthly VIP ${listed('dramawave', 2)}. AfroShorts ${listed('afroshorts', 0)} or ${listed('afroshorts', 1)}.`],
    ['Weekly plan', 'None planned', `ReelShort ${listed('reelshort', 0)}. GoodShort from ${listed('goodshort', 0)}. ShortMax from ${listed('shortmax', 0)}. NetShort from ${listed('netshort', 0)}.`],
    ['Coins', 'None planned', 'ReelShort, DramaBox, Mansa, GoodShort and NetShort all mention coins in their own listings or terms.'],
    ['What a plan gets you', PLAN_GETS, 'ReelShort: all of its mini series. DramaBox: ad-free viewing. NetShort: no ads where available. Each from its own listing.'],
  ];
  return `<section class="why" aria-labelledby="h-why">
  <h2 id="h-why">Why K.E.T. beats the others</h2>
  <ul class="wins">
    <li><b>A plan has no ads.</b> As planned, a plan is ${WITH_PLAN}. Without one, ${WITHOUT_PLAN}.</li>
    <li><b>No coins.</b></li>
    <li><b>No weekly plan.</b></li>
    <li><b>${OURS.monthly} a month, planned.</b> Lower than the monthly plans of Mansa (${listed('mansa', 0)}) and DramaWave (${listed('dramawave', 2)}), and less than one week of ReelShort (${listed('reelshort', 0)}), GoodShort or NetShort (from ${listed('goodshort', 0)}) or ShortMax (from ${listed('shortmax', 0)}), as listed in the US App Store on ${READ}.</li>
  </ul>
  <p class="answer">${FULL} plans vertical dramas with African and African American leads. It is not out yet, so these are plans. A plan has no ads. AfroShorts listed the same price as ours in the US App Store on ${READ}.</p>
  ${table(`On price and terms, as planned. Their figures were listed in the US App Store on ${READ}.`, ['What you pay for', 'K.E.T. (planned)', 'Listed by others'], rows)}
  <p class="eps">All ${OURS.episodes} episodes of a series are planned without coins. Without a plan, ${WITHOUT_PLAN}. With a plan there are no ads. ${ENDINGS}</p>
  <p class="more-link"><a href="/compare/short-drama-app-prices/">See every app’s listed price, with links</a></p>
  <p class="fineprint">The other apps are open today and have catalogues. K.E.T. has six series in planning. Names belong to their owners. ${OURS.name} has no link with them.</p>
</section>`;
}

export function homePage() {
  const header = `<header class="hero" id="hero" aria-label="Series in planning">
  <div class="slides">
${HERO.map((s, i) => `    <div class="slide s-${s.id}${i ? '' : ' on'}">${i ? art(s.id, s.alt) : `<picture><source media="(min-width:760px) and (min-aspect-ratio:1/1)" srcset="/art/lagos-wide.webp" width="1344" height="756">${art(s.id, s.alt, 'fetchpriority="high"')}</picture>`}
      <div class="say">${mark(s, 'p')}<p class="hook">${s.hook}</p></div></div>`).join('\n')}
  </div>
  ${names('h1')}
  <div class="soon"><a class="watch" id="watch" href="#scene"><i aria-hidden="true"></i>Watch the first scene</a>
    <div class="row"><p><strong>${SOON}</strong></p>
    <div class="dots jsonly"><button class="pp" id="heroPause" type="button" aria-label="Pause the pictures"><i></i></button>${HERO.map((s, i) => `<button type="button" class="dot${i ? '' : ' on'}" data-i="${i}" aria-label="Show ${esc(s.title)}"><i></i></button>`).join('')}</div>
    </div>
  </div>
</header>`;

  const main = `${why()}
<section class="shows" id="series" aria-labelledby="h-shows">
  <h2 id="h-shows">Who would you <em>never</em> forgive?</h2>
  <ul class="rail" id="rail" tabindex="0" aria-label="Series in planning, swipe for more">
${SHOWS.map((s, i) => `    <li><a class="card" data-open="${i}" href="/series/${s.slug}/">
      <span class="poster">${art(s.id, s.alt)}<span class="mood">${s.mood}</span><span class="mark m-${s.id}" role="img" aria-label="${esc(s.title)}"><span aria-hidden="true">${s.mark}</span></span></span>
      <span class="hook">${s.hook}</span><span class="more">Then what?</span></a></li>`).join('\n')}
  </ul>
  <p class="ai">Every series is in planning and will be made with AI. <strong>None of the people you see are real.</strong></p>
</section>

<section class="scene" id="scene" aria-labelledby="h-scene">
  <h2 id="h-scene" class="vh">A scene from Lagos to Houston</h2>
  <div class="stage" id="stage">
${SCENE.map((f, i) => `    <figure class="shot k${i + 1}${i ? '' : ' on'}" data-ms="${f.ms}" data-from="${f.from}" data-to="${f.to}">${art(f.id, SCENE_ALT[i])}<figcaption><small>${f.who}</small>${f.line}${i === SCENE.length - 1 ? '<span class="cut"></span>' : ''}</figcaption></figure>`).join('\n')}
    <div class="black"><p>That’s where<br>episode one<br>will leave you.</p></div>
    <div class="bar" aria-hidden="true">${SCENE.map(() => '<i><b></b></i>').join('')}</div>
    <div class="ctl jsonly"><button type="button" id="scenePlay">Play the scene</button><button type="button" id="sceneNext">Next line</button></div>
    <p class="made">A preview of the planned first scene of Lagos to Houston. Still pictures made with AI. No sound.</p>
  </div>
</section>

<section class="diff" aria-labelledby="h-diff">
  <h2 id="h-diff" class="vh">How watching is planned to work</h2>
  <div class="p p1"><h3>All ${OURS.episodes} episodes. <em>No coins.</em></h3>
    <p>When the apps open, you’ll watch all ${OURS.episodes} episodes without buying coins. From episode ${OURS.adFromEpisode}, one ad plays first, and a plan takes the ads away. ${ENDINGS}</p></div>
  <div class="p p2"><h3>You pick the ending.</h3><p>You choose which way the story goes.</p></div>
  <div class="p p3"><h3>Lagos. Houston. Mississippi. Detroit.</h3><p>African and African American leads, in stories that cross countries and generations.</p></div>
</section>`;

  const footer = (cfg) => `<footer class="foot home-foot">
  <img class="wall" src="/art/lagos-wide.webp" width="1344" height="756" alt="" loading="lazy">
  <div class="end">
    ${names('p')}
    <p class="big-soon">${SOON}</p>
    <button type="button" class="share jsonly" id="share">Send this to the group chat</button>
    <p class="said" id="said" role="status"></p>
  </div>
  <div class="fine">
    <p><strong>Made with AI.</strong> The pictures and the scene are made with AI, and the series will be too. The people are not real, and the stories are fiction. Any likeness to a real person is not intended.</p>
    <p><strong>Privacy.</strong> This site sets no cookies, runs no trackers and asks you for nothing. <a href="/privacy/">Privacy</a>.</p>
    <p>Series, features and prices are planned and may change before the apps open.</p>
  </div>
  ${footLinks(cfg)}
</footer>
<dialog id="feed" aria-label="Series in planning">
  <button type="button" class="x" id="feedClose" aria-label="Close">&times;</button>
  <div class="reel" id="reel" tabindex="0">
${SHOWS.map((s, i) => `    <article class="full">${art(s.id, s.alt)}<div class="txt"><p class="mood">${s.mood}</p>${mark(s)}<p class="hook">${s.hook}</p><p class="cliff">${s.cliff}</p><p class="coming"><a href="/series/${s.slug}/">In planning: about this series</a>${i < SHOWS.length - 1 ? '<span class="swipe" aria-hidden="true">Swipe up &uarr;</span>' : ''}</p></div></article>`).join('\n')}
  </div>
  <div class="ud"><button type="button" id="prev" aria-label="Previous series">&uarr;</button><button type="button" id="next" aria-label="Next series">&darr;</button></div>
</dialog>`;

  return {
    path: '/', kind: 'home',
    title: `${OURS.short}: ${OURS.tagline} | ${OURS.name}`,
    desc: `${FULL}: vertical dramas with African and African American leads, in planning and made with AI. ${SOON}. ${PLANNED[0].toUpperCase()}${PLANNED.slice(1)}.`,
    header, main, footer,
  };
}

const answers = {
  crown: `Crown & Coil is a family and power drama that ${FULL} has in planning. A woman built an empire, and each of her three children thinks her vote is theirs. It is not out yet. The apps are coming soon, at a ${PLANNED}.`,
  seed: `Seed Faith is a faith thriller that ${FULL} has in planning. A woman who only answers the phones ends up holding the keys. It is not out yet. The apps are coming soon, at a ${PLANNED}.`,
  lagos: `Lagos to Houston is a romance and betrayal drama that ${FULL} has in planning. A bride flies in for her wedding and learns his family has picked someone else. It is not out yet. The apps are coming soon, at a ${PLANNED}.`,
  unicorn: `Unicorn is a money and betrayal drama that ${FULL} has in planning. He made the magazine cover, and she found the second set of books. It is not out yet. The apps are coming soon, at a ${PLANNED}.`,
  address: `No Forwarding Address is a mystery set in 1956 that ${FULL} has in planning. Her brother’s letters stopped somewhere between Mississippi and Detroit, but she did not. It is not out yet. The apps are coming soon, at a ${PLANNED}.`,
  heir: `The Heir from Accra is an inheritance drama that ${FULL} has in planning. A Ghanaian-British woman is given a seat in an old English family. It is not out yet. The apps are coming soon, at a ${PLANNED}.`,
};

export const seriesPages = () => SHOWS.map((s) => ({
  path: `/series/${s.slug}/`, kind: 'series',
  title: `${s.title}: ${/^[aeio]/i.test(s.mood) ? 'an' : 'a'} ${s.mood.split(' / ')[0].toLowerCase()} drama, coming soon`,
  desc: `${s.hook} ${s.title} is a planned vertical series from ${OURS.name}.`,
  crumbs: [['Series', '/#series'], [s.title, `/series/${s.slug}/`]],
  main: `<article class="show">
<section class="first">
  <div class="poster">${art(s.id, s.alt, 'fetchpriority="high"')}<p class="mood">${s.mood}</p></div>
  <div class="about">
    ${mark(s, 'h1')}
    <p class="hook">${s.hook}</p>
    <p class="cliff">${s.cliff}</p>
    <p class="soonline">Coming soon · in planning</p>
    <p class="answer">${answers[s.id]}</p>
  </div>
</section>
<section class="terms">
  <h2>How watching is planned to work</h2>
  <ul>
    <li>${OURS.episodes} episodes a series, without buying coins. Without a plan, one ad plays before each from episode ${OURS.adFromEpisode}; with a plan there are no ads.</li>
    <li>You pick the ending. ${ENDINGS}</li>
    <li>${OURS.monthly} a month or ${OURS.yearly} a year. No weekly plan.</li>
    <li>${SOON}. Made with AI; the people are not real and the story is fiction.</li>
  </ul>
</section>
<section class="others">
  <h2>Other series in planning</h2>
  <ul>${SHOWS.filter((o) => o.id !== s.id).map((o) => `<li><a href="/series/${o.slug}/"><strong>${o.title}</strong><span>${o.hook}</span></a></li>`).join('')}</ul>
</section>
</article>`,
}));
