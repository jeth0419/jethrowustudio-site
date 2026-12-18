/* ==========================================================
   Jethro Wu Studio — script.js
   To change a project, edit its entry in PROJECTS below.
   Images: images/work-<id>.jpg for the tile,
           images/<id>-1.jpg … <id>-4.jpg inside the pop-up.
   Light tiles: set light: true when a tile image has a bright/white
                background so it gets a frosted dark caption bar.
   Videos: add video: 'https://www.youtube.com/watch?v=...' (or Vimeo / local .mp4)
           and optional videoRatio: '9 / 16' for vertical reels.
   ========================================================== */
{
const PROJECTS = [
  {
    id: 'instagram', icon: 'grid', colors: ['#e1306c', '#f77737'],
    cat:   { en: 'Social media', de: 'Social Media' },
    title: { en: 'Instagram account management', de: 'Instagram-Accountmanagement' },
    alt:   { en: 'Instagram account management cover', de: 'Titelbild zum Instagram-Accountmanagement' },
    sum:   { en: 'Content and posting for the Instagram accounts of three student organizations: @cmsgsa_2024, @cmsmun.taiwan and @cmsmc__9th.',
             de: 'Inhalte und Posts für die Instagram-Accounts von drei Schülerorganisationen: @cmsgsa_2024, @cmsmun.taiwan und @cmsmc__9th.' },
    role:  { en: 'Account manager', de: 'Accountbetreuung' },
    todo:  { en: 'To add: results from the account insights, such as reach, views and follower growth.',
             de: 'Noch einfügen: Ergebnisse aus den Insights, z. B. Reichweite, Aufrufe und Follower-Wachstum.' }
  },
  {
    id: 'casetify', icon: 'play', colors: ['#2f6fde', '#36c5f0'], light: true,
    cat:   { en: 'Video', de: 'Video' },
    title: { en: 'Commercial collab', de: 'Werbekooperation' },
    alt:   { en: 'Casetify logo on white background', de: 'Casetify-Logo auf weißem Hintergrund' },
    sum:   { en: 'A commercial reel made for Casetify.', de: 'Ein Werbe-Reel für Casetify.' },
    // video: 'https://www.youtube.com/shorts/...', videoRatio: '9 / 16',
    todo:  { en: 'To add: embed the reel from YouTube or Vimeo here.', de: 'Noch einfügen: das Reel von YouTube oder Vimeo einbetten.' }
  },
  {
    id: 'event-photography', icon: 'camera', colors: ['#16325c', '#d9a441'],
    cat:   { en: 'Photography', de: 'Fotografie' },
    title: { en: 'Event photographer', de: 'Eventfotograf' },
    when:  '2024–2026',
    alt:   { en: 'Student delegate speaking at a podium during the Chiayi City Model United Nations conference',
             de: 'Delegierte spricht am Rednerpult während der Chiayi City Model United Nations' },
    sum:   { en: 'Photographer of the Chiayi City Model United Nations conference from 2024 to 2026.',
             de: 'Fotograf der Chiayi City Model United Nations von 2024 bis 2026.' },
    role:  { en: 'Event photographer', de: 'Eventfotograf' }
  },
  {
    id: 'music-video', icon: 'note', colors: ['#b33939', '#ff9f43'], light: true,
    cat:   { en: 'Video', de: 'Video' },
    title: { en: 'Graduation music video', de: 'Musikvideo zum Abschluss' },
    alt:   { en: 'Close-up of a hand drawing fine pencil lines on white paper',
             de: 'Nahaufnahme einer Hand, die mit einem Druckbleistift feine Linien auf weißes Papier zeichnet' },
    sum:   { en: 'My high school’s annual graduation song and music video.',
             de: 'Der jährliche Abschlusssong meiner Schule mit Musikvideo.' },
    role:  { en: 'Camera, editing and one of the singers', de: 'Kamera, Schnitt und einer der Sänger' },
    // video: 'https://www.youtube.com/watch?v=...',
    todo:  { en: 'To add: embed the video from YouTube here.', de: 'Noch einfügen: das Video von YouTube einbetten.' }
  },
  {
    id: 'travel', icon: 'pin', colors: ['#0f8b8d', '#f2c14e'],
    cat:   { en: 'Photography', de: 'Fotografie' },
    title: { en: 'Travel content', de: 'Reise-Content' },
    alt:   { en: 'Sunbeams breaking behind jagged mountain peaks above purple alpine wildflowers',
             de: 'Sonnenstrahlen hinter schroffen Berggipfeln über violetten Alpenblumen' },
    sum:   { en: 'Photos from traveling alone. Everywhere there are places people call home, and I try to capture those small pieces of life as they are.',
             de: 'Fotos von meinen Solo-Reisen. Überall gibt es Orte, die Menschen ihr Zuhause nennen, und ich versuche, diese kleinen Ausschnitte des Lebens so festzuhalten, wie sie sind.' }
  },
  {
    id: 'graphic-design', icon: 'shape', colors: ['#2d2d2d', '#d7261e'], light: true,
    cat:   { en: 'Design', de: 'Design' },
    title: { en: 'Graphic design', de: 'Grafikdesign' },
    alt:   { en: 'Graphic design poster with vertical textured strips and red-and-pink typography reading #ItsJustAPeriod',
             de: 'Grafikdesign-Plakat mit vertikalen Texturstreifen und rot-rosafarbener Typografie #ItsJustAPeriod' },
    sum:   { en: 'Design work, led by my first place in my age group at the 2017 National Art Contest in Taiwan, in solid graphic design.',
             de: 'Designarbeiten, allen voran mein erster Platz in meiner Altersgruppe beim National Art Contest Taiwan 2017 in dreidimensionaler Gestaltung.' }
  }
];

/* How many photos the gallery strip shows: images/gallery-1.jpg … */
const GALLERY_COUNT = 6;
const GALLERY_COLORS = [['#a65b78', '#f19a5b'], ['#16325c', '#5b8bd9'], ['#0f8b8d', '#9fd8cb'], ['#5d4037', '#d7a86e'], ['#2d2d2d', '#8a8a8a'], ['#b33939', '#ffcf7a']];
/* Optional custom descriptions once you add gallery-1.jpg … gallery-6.jpg */
const GALLERY_ALTS = [];

const ICONS = {
  grid:   '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/>',
  play:   '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  note:   '<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>',
  pin:    '<path d="M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
  shape:  '<path d="M12 3l8 5v8l-8 5-8-5V8z"/><path d="M12 13v8M4 8l8 5 8-5"/>',
  image:  '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4 4 3 3-2 4 3"/>'
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${ICONS[k]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const both = o => `<span data-l="en">${esc(o.en)}</span><span data-l="de">${esc(o.de)}</span>`;
const altAttrs = o => `alt="${esc(root.lang === 'de' ? o.de : o.en)}" data-alt-en="${esc(o.en)}" data-alt-de="${esc(o.de)}"`;
const frame = (src, colors, ico, altObj, extra = '') =>
  `<figure class="frame" style="margin:0;--a:${colors[0]};--b:${colors[1]}" ${extra}>` +
  `<span class="ph" aria-hidden="true">${icon(ico)}<small>${esc(src)}</small></span>` +
  `<img src="${esc(src)}" ${altAttrs(altObj)} loading="lazy"></figure>`;

/* Fade in real images once loaded; remove missing ones so placeholders show with no flash */
const prepareMedia = scope => scope.querySelectorAll('img').forEach(img => {
  const ready = () => {
    img.classList.add('is-loaded');
    const shot = img.closest('.shots .frame');
    if (shot) shot.classList.add('is-zoomable');
  };
  const gone = () => img.remove();
  if (img.complete) {
    if (img.naturalWidth) ready(); else gone();
  } else {
    img.addEventListener('load', ready, { once: true });
    img.addEventListener('error', gone, { once: true });
  }
});

/* ---------- Sticky header height + smart auto-hide on downward scroll ---------- */
const root = document.documentElement;
const topBar = document.querySelector('.top');
if (topBar) {
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      const h = topBar.offsetHeight;
      root.style.setProperty('--bar-h', `${h}px`);
      root.style.setProperty('--head-h', `${h + 12}px`);
    }).observe(topBar);
  }

  let lastY = window.scrollY;
  let holdUntil = 0;
  topBar.addEventListener('click', e => {
    if (e.target.closest('a[href^="#"]')) holdUntil = performance.now() + 850;
  });
  window.addEventListener('scroll', () => {
    const y = Math.max(0, window.scrollY);
    const dy = y - lastY;
    if (y < 80 || performance.now() < holdUntil) {
      topBar.classList.remove('is-hidden');
    } else if (dy > 7) {
      topBar.classList.add('is-hidden');
    } else if (dy < -5) {
      topBar.classList.remove('is-hidden');
    }
    lastY = y;
  }, { passive: true });
}

/* ---------- Language ---------- */
const langBtn = document.getElementById('lang');
const syncAttrs = (scope = document, l = root.lang) => {
  if (scope === document) {
    const t = root.dataset[l === 'de' ? 'titleDe' : 'titleEn'];
    if (t) document.title = t;
  }
  scope.querySelectorAll('[data-aria-en]').forEach(el => {
    el.setAttribute('aria-label', l === 'de' ? el.dataset.ariaDe : el.dataset.ariaEn);
  });
  scope.querySelectorAll('[data-alt-en]').forEach(el => {
    el.setAttribute('alt', l === 'de' ? el.dataset.altDe : el.dataset.altEn);
  });
};
const setLang = l => {
  root.lang = l;
  if (langBtn) langBtn.setAttribute('aria-label', l === 'en' ? 'Auf Deutsch lesen' : 'Read in English');
  syncAttrs(document, l);
  try { localStorage.setItem('jw-lang', l); } catch (e) {}
};
let saved = null;
try { saved = localStorage.getItem('jw-lang'); } catch (e) {}
setLang(saved || ((navigator.language || '').toLowerCase().startsWith('de') ? 'de' : 'en'));
if (langBtn) langBtn.addEventListener('click', () => setLang(root.lang === 'en' ? 'de' : 'en'));

/* ---------- Hero looping video + clickable REC / PAUSE viewfinder toggle ---------- */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const heroVideo = document.getElementById('heroVideo');
const recBtn = document.getElementById('recBtn');
const recLabel = document.getElementById('recLabel');
const tc = document.getElementById('tc');
let isPaused = reduceMotion.matches;

const updateRecUi = () => {
  if (recBtn) {
    recBtn.setAttribute('aria-pressed', String(isPaused));
    const en = isPaused ? 'Play viewfinder and background video' : 'Pause viewfinder and background video';
    const de = isPaused ? 'Sucher und Hintergrundvideo abspielen' : 'Sucher und Hintergrundvideo pausieren';
    recBtn.dataset.ariaEn = en;
    recBtn.dataset.ariaDe = de;
    recBtn.setAttribute('aria-label', root.lang === 'de' ? de : en);
  }
  if (recLabel) recLabel.textContent = isPaused ? 'PAUSE' : 'REC';
  if (heroVideo && heroVideo.isConnected) {
    if (isPaused) heroVideo.pause();
    else heroVideo.play().catch(() => {});
  }
};

if (heroVideo) {
  heroVideo.muted = true;
  heroVideo.defaultMuted = true;
  heroVideo.playsInline = true;

  const tryPlay = () => {
    if (!heroVideo.isConnected || isPaused) return;
    const p = heroVideo.play();
    if (p && p.catch) {
      p.catch(() => {
        /* Fallback for iOS Low Power Mode: start on first touch/click */
        const resume = () => { if (!isPaused && heroVideo.isConnected) heroVideo.play().catch(() => {}); };
        document.addEventListener('touchstart', resume, { once: true, passive: true });
        document.addEventListener('click', resume, { once: true });
      });
    }
  };
  const vidReady = () => { heroVideo.classList.add('is-loaded'); if (!isPaused) tryPlay(); };
  const vidGone = () => heroVideo.remove();

  if (heroVideo.error) vidGone();
  else {
    if (heroVideo.readyState >= 2) vidReady();
    ['loadeddata', 'canplay', 'playing'].forEach(ev => heroVideo.addEventListener(ev, vidReady, { once: true }));
    heroVideo.addEventListener('error', vidGone, { once: true });
    if (isPaused) heroVideo.pause(); else tryPlay();
  }
}

if (tc) {
  let elapsedMs = 0;
  let lastNow = performance.now();
  const two = n => String(n).padStart(2, '0');
  const tick = now => {
    if (!isPaused) elapsedMs += (now - lastNow);
    lastNow = now;
    const f = Math.floor(elapsedMs / 40);  // 25 frames per second
    tc.textContent = `${two(Math.floor(f / 90000) % 24)}:${two(Math.floor(f / 1500) % 60)}:${two(Math.floor(f / 25) % 60)}:${two(f % 25)}`;
    requestAnimationFrame(tick);
  };
  updateRecUi();
  requestAnimationFrame(tick);
}

if (recBtn) {
  recBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    updateRecUi();
  });
}
reduceMotion.addEventListener('change', e => {
  isPaused = e.matches;
  updateRecUi();
});

/* ---------- Full-screen Photo Lightbox (for Gallery & loaded project shots) ---------- */
const lb = document.getElementById('lightbox');
const lbStage = document.getElementById('lbStage');
const lbCount = document.getElementById('lbCount');
let lbItems = [];
let lbIdx = 0;
let lbTrigger = null;

const renderLb = () => {
  if (!lb || !lbItems.length) return;
  const item = lbItems[lbIdx];
  lbCount.textContent = `${lbIdx + 1} / ${lbItems.length}`;
  if (item.loaded) {
    lbStage.innerHTML = `<img src="${esc(item.src)}" ${altAttrs(item.alt)}>`;
  } else {
    lbStage.innerHTML =
      `<div class="frame lb-ph" style="--a:${item.colors[0]};--b:${item.colors[1]}">` +
      `<span class="ph">${icon(item.icon)}<small>${esc(item.src)}</small></span></div>`;
  }
};
const openLb = (items, index, trigger) => {
  if (!lb || !items.length) return;
  lbItems = items;
  lbIdx = index;
  lbTrigger = trigger || document.activeElement;
  renderLb();
  if (!lb.open) lb.showModal();
};
const stepLb = dir => {
  if (!lbItems.length) return;
  lbIdx = (lbIdx + dir + lbItems.length) % lbItems.length;
  renderLb();
};
if (lb) {
  document.getElementById('lbPrev').addEventListener('click', () => stepLb(-1));
  document.getElementById('lbNext').addEventListener('click', () => stepLb(1));
  document.getElementById('lbClose').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb || e.target === lbStage) lb.close(); });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') stepLb(1);
    if (e.key === 'ArrowLeft') stepLb(-1);
  });
  lb.addEventListener('close', () => {
    lbStage.innerHTML = '';
    if (lbTrigger && lbTrigger.focus) lbTrigger.focus({ preventScroll: true });
  });
}

/* ---------- Helper: render YouTube, Vimeo, or local .mp4 inside a project pop-up ---------- */
const renderVideo = p => {
  if (!p.video) return '';
  const raw = p.video.trim();
  let ratio = p.videoRatio || '16 / 9';
  let embed = '';
  const yt = raw.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  const vm = raw.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (yt) {
    if (!p.videoRatio && raw.includes('/shorts/')) ratio = '9 / 16';
    embed = `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0" title="${esc(p.title[root.lang] || p.title.en)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  } else if (vm) {
    embed = `<iframe src="https://player.vimeo.com/video/${vm[1]}?dnt=1" title="${esc(p.title[root.lang] || p.title.en)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  } else {
    embed = `<video src="${esc(raw)}" controls playsinline preload="metadata"></video>`;
  }
  const vertical = ratio.replace(/\s/g, '') === '9/16' ? ' data-vertical' : '';
  return `<div class="vid-wrap"${vertical} style="--ratio:${esc(ratio)}">${embed}</div>`;
};

/* ---------- Work tiles & Project pop-up ---------- */
const tiles = document.getElementById('tiles');
const dlg = document.getElementById('proj');
const body = document.getElementById('pBody');

if (tiles) {
  tiles.innerHTML = PROJECTS.map((p, i) =>
    `<a class="tile frame"${p.light ? ' data-light' : ''} href="#${p.id}" style="--a:${p.colors[0]};--b:${p.colors[1]}">` +
    `<span class="idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>` +
    `<span class="ph" aria-hidden="true">${icon(p.icon)}<small>images/work-${p.id}.jpg</small></span>` +
    `<img src="images/work-${p.id}.jpg" ${altAttrs(p.alt || p.title)} loading="lazy">` +
    `<span class="cap"><small>${both(p.cat)}</small><b>${both(p.title)}</b></span></a>`
  ).join('');
}

if (dlg && body) {
  let cur = -1;
  const show = i => {
    const alreadyOpen = dlg.open;
    cur = i;
    const p = PROJECTS[i];
    const shotAlt = n => (p.shotAlts && p.shotAlts[n - 1]) || {
      en: `${p.title.en} — photo ${n}`,
      de: `${p.title.de} — Foto ${n}`
    };
    const num = `${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
    body.innerHTML =
      `<div class="p-head"><small>${num} · ${both(p.cat)}${p.when ? ' · ' + esc(p.when) : ''}</small>` +
      `<h3 id="pTitle">${both(p.title)}</h3><p class="lead">${both(p.sum)}</p></div>` +
      (p.role ? `<dl class="meta"><div><dt>${both({ en: 'Role', de: 'Rolle' })}</dt><dd>${both(p.role)}</dd></div></dl>` : '') +
      renderVideo(p) +
      `<div class="shots">${[1, 2, 3, 4].map(n => frame(`images/${p.id}-${n}.jpg`, p.colors, p.icon, shotAlt(n), `data-shot="${n - 1}"`)).join('')}</div>` +
      (p.todo ? `<p class="todo">${both(p.todo)}</p>` : '');
    prepareMedia(body);
    if (alreadyOpen && !reduceMotion.matches) {
      body.classList.remove('is-swapping');
      void body.offsetWidth;
      body.classList.add('is-swapping');
    }
    dlg.scrollTop = 0;
    if (!dlg.open) dlg.showModal();
  };

  body.addEventListener('click', e => {
    const shot = e.target.closest('.shots .frame.is-zoomable');
    if (!shot) return;
    const p = PROJECTS[cur];
    const loadedShots = [...body.querySelectorAll('.shots .frame.is-zoomable')];
    const items = loadedShots.map(el => {
      const idx = Number(el.dataset.shot) + 1;
      return {
        src: `images/${p.id}-${idx}.jpg`,
        loaded: true,
        colors: p.colors,
        icon: p.icon,
        alt: (p.shotAlts && p.shotAlts[idx - 1]) || { en: `${p.title.en} — photo ${idx}`, de: `${p.title.de} — Foto ${idx}` }
      };
    });
    openLb(items, loadedShots.indexOf(shot), shot);
  });

  const fromHash = () => {
    const i = PROJECTS.findIndex(p => p.id === location.hash.slice(1));
    if (i > -1) show(i);
    else if (dlg.open) dlg.close();
  };
  const go = step => { location.hash = PROJECTS[(cur + step + PROJECTS.length) % PROJECTS.length].id; };

  window.addEventListener('hashchange', fromHash);
  document.getElementById('pPrev').addEventListener('click', () => go(-1));
  document.getElementById('pNext').addEventListener('click', () => go(1));
  document.getElementById('pClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });
  dlg.addEventListener('close', () => {
    body.innerHTML = ''; /* stops any embedded video playback when closed */
    if (PROJECTS.some(p => '#' + p.id === location.hash)) {
      try { history.replaceState(null, '', location.pathname + location.search + '#work'); } catch (e) {}
    }
    const t = tiles && tiles.children[cur];
    if (t) t.focus({ preventScroll: true });
  });
  fromHash();
}

/* ---------- Gallery (clickable full-screen lightbox + swipe strip) ---------- */
const strip = document.getElementById('strip');
if (strip) {
  const gAlt = i => GALLERY_ALTS[i] || { en: `Gallery photo ${i + 1} by Jethro Wu`, de: `Galeriefoto ${i + 1} von Jethro Wu` };
  strip.innerHTML = Array.from({ length: GALLERY_COUNT }, (_, i) => {
    const src = `images/gallery-${i + 1}.jpg`;
    const c = GALLERY_COLORS[i % GALLERY_COLORS.length];
    const a = gAlt(i);
    return `<button class="frame g-item" type="button" data-idx="${i}" style="--a:${c[0]};--b:${c[1]}" ` +
      `aria-label="${esc(root.lang === 'de' ? a.de : a.en)}" data-aria-en="${esc(a.en)}" data-aria-de="${esc(a.de)}">` +
      `<span class="ph" aria-hidden="true">${icon('image')}<small>${esc(src)}</small></span>` +
      `<img src="${esc(src)}" ${altAttrs(a)} loading="lazy"></button>`;
  }).join('');

  strip.addEventListener('click', e => {
    const btn = e.target.closest('.g-item');
    if (!btn) return;
    const cards = [...strip.querySelectorAll('.g-item')];
    const items = cards.map((el, i) => ({
      src: `images/gallery-${i + 1}.jpg`,
      loaded: Boolean(el.querySelector('img.is-loaded')),
      colors: GALLERY_COLORS[i % GALLERY_COLORS.length],
      icon: 'image',
      alt: gAlt(i)
    }));
    openLb(items, Number(btn.dataset.idx), btn);
  });

  const slide = dir => strip.scrollBy({ left: dir * strip.clientWidth * 0.8, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  document.getElementById('gPrev').addEventListener('click', () => slide(-1));
  document.getElementById('gNext').addEventListener('click', () => slide(1));
  strip.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); slide(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); slide(-1); }
  });
}

/* ---------- Active section highlight in top menu + subtle scroll reveal ---------- */
if ('IntersectionObserver' in window) {
  const navLinks = new Map(
    [...document.querySelectorAll('header nav a[href^="#"]')].map(a => [a.getAttribute('href').slice(1), a])
  );
  if (navLinks.size) {
    const secObs = new IntersectionObserver(entries => {
      entries.forEach(ent => {
        const link = navLinks.get(ent.target.id);
        if (link) link.classList.toggle('is-active', ent.isIntersecting);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    navLinks.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) secObs.observe(el);
    });
  }

  const revObs = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if (ent.isIntersecting) {
        ent.target.classList.add('is-in');
        revObs.unobserve(ent.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-in'));
}

/* ---------- Liquid Glass interactive specular sheen (hover pointers only, respects reduced motion) ---------- */
if (matchMedia('(hover: hover)').matches && !reduceMotion.matches) {
  document.addEventListener('pointermove', e => {
    const g = e.target.closest('.btn, .pill, .ico');
    if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty('--gx', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`);
    g.style.setProperty('--gy', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`);
  }, { passive: true });
}

/* ---------- Copy email ---------- */
const copyBtn = document.getElementById('copy');
if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    const label = (en, de) => { copyBtn.innerHTML = both({ en, de }); };
    navigator.clipboard.writeText('jethro0419wu@gmail.com')
      .then(() => label('Copied', 'Kopiert'))
      .catch(() => label('Select the address', 'Adresse markieren'));
    setTimeout(() => label('Copy', 'Kopieren'), 2200);
  });
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
prepareMedia(document);
}
