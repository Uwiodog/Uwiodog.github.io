// Home page carousel. Each project in the index has its own slides; the
// current slide's colour becomes --accent and its blurred image the glow.
(function () {
  const data = JSON.parse(document.getElementById('leak-data').textContent);
  const $ = (s) => document.querySelector(s);
  const el = (tag, attrs, kids) => {
    const n = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'style') for (const sk in attrs[k]) { if (sk.startsWith('--')) n.style.setProperty(sk, attrs[k][sk]); else n.style[sk] = attrs[k][sk]; }
      else if (k === 'text') n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach((c) => n.appendChild(c));
    return n;
  };
  const pad = (n) => String(n).padStart(2, '0');

  const glow = $('[data-glow]');
  const frame = $('[data-frame]');
  const nextImg = $('[data-next]');
  const carousel = $('[data-carousel]');
  const controls = $('[data-controls]');
  const dots = $('[data-dots]');
  const pauseBtn = $('[data-pause]');
  const swatches = $('[data-swatches]');

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let project = data.projects.find((p) => p.id === data.startOn) || data.projects[0];
  let index = 0;
  let paused = reduce;
  let frameImgs = [], glowImgs = [], dotBtns = [], swatchBtns = [];

  function build() {
    const s = project.slides;
    glow.replaceChildren(...(glowImgs = s.map((x) => el('img', { src: x.img, alt: '', style: { '--glow': x.glow == null ? 0.6 : x.glow } }))));
    frame.replaceChildren(...(frameImgs = s.map((x) => el('img', { src: x.img, alt: x.alt, style: { objectFit: x.fit || 'cover' } }))));
    dots.replaceChildren(...(dotBtns = s.map((x, i) => {
      const b = el('button', { type: 'button', class: 'dot', 'aria-label': 'Slide ' + (i + 1) + ' of ' + s.length + ': ' + x.cap }, [el('span')]);
      b.addEventListener('click', () => show(i, true));
      return b;
    })));
    swatches.replaceChildren(...(swatchBtns = s.map((x, i) => {
      const b = el('button', { type: 'button', class: 'swatch', 'aria-label': 'Show ' + x.cap }, [
        el('img', { src: x.img, alt: '', loading: 'lazy', style: { background: x.paper || '#000' } }),
        el('span', { class: 'chip', style: { background: x.accent } }),
        el('span', { class: 'swatch-label', text: x.accent + ' · ' + x.cap })
      ]);
      b.addEventListener('click', () => { show(i, true); carousel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); });
      return b;
    })));
    carousel.setAttribute('aria-label', project.name + ' slides');
    $('[data-now-name]').textContent = project.name;
    $('[data-now-blurb]').textContent = project.blurb;
    $('[data-now-credit]').textContent = project.credit;
    $('[data-now-link]').setAttribute('href', project.url);
    document.querySelectorAll('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === project.id)));
  }

  function show(i, byUser) {
    const s = project.slides;
    index = (i + s.length) % s.length;
    const cur = s[index], nxt = s[(index + 1) % s.length];
    frameImgs.forEach((im, k) => { im.classList.toggle('is-on', k === index); im.setAttribute('aria-hidden', String(k !== index)); });
    glowImgs.forEach((im, k) => im.classList.toggle('is-on', k === index));
    dotBtns.forEach((b, k) => b.setAttribute('aria-current', String(k === index)));
    swatchBtns.forEach((b, k) => b.setAttribute('aria-current', String(k === index)));
    frame.style.background = cur.paper || '#000';
    nextImg.src = nxt.img;
    nextImg.style.background = nxt.paper || '#000';
    document.body.style.setProperty('--accent', cur.accent);
    $('[data-caption]').textContent = project.num + ' / ' + project.name + ' · ' + cur.cap;
    $('[data-counter]').textContent = pad(index + 1) + ' / ' + pad(s.length);
    if (byUser) restart();
  }

  let timer = null;
  let hold = false;
  function restart() {
    clearInterval(timer);
    if (!paused && !hold) timer = setInterval(() => show(index + 1), data.interval || 3800);
  }
  function setPaused(p) {
    paused = p;
    controls.classList.toggle('is-paused', p);
    pauseBtn.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
    restart();
  }

  $('[data-prev]').addEventListener('click', () => show(index - 1, true));
  $('[data-next-btn]').addEventListener('click', () => show(index + 1, true));
  pauseBtn.addEventListener('click', () => setPaused(!paused));
  document.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => {
    project = data.projects.find((p) => p.id === b.dataset.pick);
    build(); show(0, true);
    carousel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }));
  // Stop moving while someone is reading the carousel or using it by keyboard
  const holdOn = () => { hold = true; clearInterval(timer); };
  const holdOff = () => { if (hold) { hold = false; restart(); } };
  carousel.addEventListener('mouseenter', holdOn);
  carousel.addEventListener('mouseleave', holdOff);
  carousel.addEventListener('focusin', holdOn);
  carousel.addEventListener('focusout', (e) => { if (!carousel.contains(e.relatedTarget)) holdOff(); });
  document.addEventListener('visibilitychange', () => (document.hidden ? clearInterval(timer) : restart()));

  // Warm the cache so crossfades don't flash
  data.projects.forEach((p) => p.slides.forEach((s) => { const i = new Image(); i.src = s.img; }));

  controls.hidden = false;
  build();
  show(0);
  setPaused(paused);
})();
