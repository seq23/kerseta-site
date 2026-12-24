(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.toggle('move-ok', !calm);
  document.documentElement.classList.add('js');
  // Only the home page has pictures to run; every other page stops here.
  if (!$('#hero')) return;

  // First screen: three stories, seven seconds each. Off screen or paused, it rests.
  const hero = $('#hero'), slides = $$('.slide'), dots = $$('.dot'), pp = $('#heroPause');
  const wide = matchMedia('(min-width:760px) and (min-aspect-ratio:1/1)');
  let at = 0, held = calm, seen = true, timer = 0;
  const show = i => {
    at = (i + slides.length) % slides.length;
    slides.forEach((s, n) => { s.classList.toggle('on', n === at); const im = s.querySelector('img'); if (!wide.matches && n === (at + 1) % slides.length && document.readyState === 'complete') im.loading = 'eager'; });
    dots.forEach((d, n) => { d.classList.toggle('on', n === at); d.setAttribute('aria-current', n === at); });
    clearTimeout(timer);
    if (!held && seen && !wide.matches) timer = setTimeout(() => show(at + 1), 7000);
  };
  const hold = v => {
    held = v;
    hero.classList.toggle('hold', v); hero.classList.toggle('move', !v);
    pp.setAttribute('aria-label', v ? 'Play the pictures' : 'Pause the pictures');
    show(at);
  };
  pp.onclick = () => hold(!held);
  dots.forEach(d => d.onclick = () => show(+d.dataset.i));
  hold(held);
  addEventListener('load', () => show(at));
  wide.addEventListener('change', () => show(0));
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; show(at); }, { threshold: .15 }).observe(hero);
  let x0 = null;
  hero.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) show(at + (dx < 0 ? 1 : -1)); }, { passive: true });

  // Opened series: a vertical reel, like the app.
  const feed = $('#feed'), reel = $('#reel'), full = $$('.full');
  const watch = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('see', e.isIntersecting)), { root: reel, threshold: .6 });
  full.forEach(f => watch.observe(f));
  const go = n => reel.scrollTo({ top: reel.clientHeight * Math.max(0, Math.min(full.length - 1, n)), behavior: calm ? 'auto' : 'smooth' });
  const cur = () => Math.round(reel.scrollTop / reel.clientHeight);
  let from = null;
  $$('[data-open]').forEach(b => b.onclick = e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    from = b; feed.showModal(); document.documentElement.style.overflow = 'hidden';
    reel.scrollTop = reel.clientHeight * +b.dataset.open; reel.focus({ preventScroll: true });
  });
  $('#feedClose').onclick = () => feed.close();
  feed.addEventListener('close', () => { document.documentElement.style.overflow = ''; from && from.focus({ preventScroll: true }); });
  $('#next').onclick = () => go(cur() + 1); $('#prev').onclick = () => go(cur() - 1);
  feed.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); go(cur() + d); } });

  // The scene: stills that move, live captions, cut to black mid-sentence.
  const stage = $('#stage'), shots = $$('.shot'), bars = $$('.bar b'), play = $('#scenePlay'), nxt = $('#sceneNext');
  let n = 0, anims = [], state = 'idle';
  const clear = () => { anims.forEach(a => a.cancel()); anims = []; };
  const face = i => { shots.forEach((s, k) => s.classList.toggle('on', k === i)); bars.forEach((b, k) => b.style.transform = k < i ? 'none' : ''); };
  const end = () => { clear(); state = 'over'; stage.classList.add('over'); bars.forEach(b => b.style.transform = 'none'); play.textContent = 'Watch it again'; nxt.textContent = 'Start again'; };
  const shot = i => {
    clear(); if (i >= shots.length) return end();
    n = i; face(i); stage.classList.remove('over'); nxt.textContent = 'Next line';
    if (calm) { state = 'step'; bars[i].style.transform = 'none'; return; }
    const s = shots[i], ms = +s.dataset.ms;
    const a = s.querySelector('img').animate([{ transform: s.dataset.from }, { transform: s.dataset.to }], { duration: ms, easing: 'linear', fill: 'both' });
    anims = [a, bars[i].animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: ms, fill: 'both' }),
      s.querySelector('figcaption').animate([{ opacity: 0 }, { opacity: 0, offset: .1 }, { opacity: 1, offset: .16 }, { opacity: 1 }], { duration: ms, fill: 'both' })];
    a.onfinish = () => shot(i + 1);
    state = 'play'; play.textContent = 'Pause';
  };
  const pause = () => { if (state === 'play') { anims.forEach(a => a.pause()); state = 'pause'; play.textContent = 'Play'; } };
  const resume = () => { anims.forEach(a => a.play()); state = 'play'; play.textContent = 'Pause'; };
  let mine = false;
  play.onclick = () => { mine = state === 'play'; state === 'play' ? pause() : state === 'pause' ? resume() : shot(0); };
  nxt.onclick = () => shot(state === 'over' ? 0 : n + 1);
  // First screen button: go to the scene and run it from shot 1. Off screen the watcher below holds it until it arrives.
  $('#watch').onclick = e => {
    e.preventDefault();
    mine = false; shot(0);
    stage.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'start' });
    (calm ? nxt : play).focus({ preventScroll: true });
  };
  if (calm) { stage.classList.add('still', 'stepping'); hero.classList.add('still'); shot(0); }
  else new IntersectionObserver(([e]) => {
    if (e.intersectionRatio > .6) { if (state === 'idle') shot(0); else if (state === 'pause' && !mine) resume(); }
    else if (e.intersectionRatio < .3) pause();
  }, { threshold: [.3, .6, .61] }).observe(stage);

  // Share: the phone's own sheet, or copy the link.
  const said = $('#said');
  $('#share').onclick = async () => {
    const d = { title: document.title, text: 'She flew in for her wedding. His family had already picked another bride.', url: location.href };
    try { if (navigator.share) return await navigator.share(d); await navigator.clipboard.writeText(d.url); said.textContent = 'Link copied. Paste it in the chat.'; }
    catch (e) { if (e.name !== 'AbortError') said.textContent = 'Copy the link from the top of your browser.'; }
  };
})();
