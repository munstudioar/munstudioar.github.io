/* MUN STUDIO® — portfolio. JavaScript propio, sin librerías.
   Todo el contenido sale de js/data.js. */
{
const D = window.MUN_DATA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

const P = D.projects.filter((p) => p.published !== false);
const bySlug = Object.fromEntries(P.map((p) => [p.slug, p]));
const CAT = Object.fromEntries(D.filters);
const nextOf = (p) => { const V = P.filter((q) => q.status !== 'en-proceso'); return V[(V.indexOf(p) + 1) % V.length]; };
const STATUS = { publicado: 'Realizado', propuesta: 'Propuesta', 'en-proceso': 'En proceso' };
const cats = (p, n = 3) => p.cats.slice(0, n).map((c) => CAT[c]).join(', ');

/* ---------- Medios con skeleton ---------- */
function media(m, { cls = '', light = false, lazy = true, zoom = null, fit = false, tag = 'div', href = '', pointer = '' } = {}) {
  if (!m) return '';
  const base = `media sk${m.pad ? ' pad' : ''}${light ? ' on-light' : ''}${cls ? ' ' + cls : ''}`;
  if (m.t === 'video') {
    return `<div class="${base} vid" style="aspect-ratio:${m.w}/${m.h}"><video src="${esc(m.src)}" poster="${esc(m.poster)}" controls playsinline preload="none" width="${m.w}" height="${m.h}" aria-label="${esc(m.alt)}"></video></div>`;
  }
  const z = zoom !== null ? ` data-z="${zoom}" role="button" tabindex="0" aria-label="Ampliar imagen: ${esc(m.alt)}"` : '';
  const h = href ? ` href="${esc(href)}"` : '';
  const pt = pointer ? ` data-pointer="${esc(pointer)}"` : '';
  const st = fit ? ` style="aspect-ratio:${m.w}/${m.h}"` : '';
  return `<${tag} class="${base}"${h}${pt}${z}${st}><img src="${esc(m.src)}" alt="${esc(m.alt)}" width="${m.w}" height="${m.h}"${lazy ? ' loading="lazy"' : ''} decoding="async"></${tag}>`;
}
function bindMedia(root = document) {
  $$('.sk:not([data-b])', root).forEach((el) => {
    el.dataset.b = 1;
    const done = () => el.classList.add('ok');
    const v = $('video', el);
    if (v) { const i = new Image(); i.onload = i.onerror = done; i.src = v.poster; return; }
    const img = $('img', el);
    if (!img) return done();
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
  });
}

/* ---------- Texto partido en líneas reales (se recalcula al cambiar el ancho) ---------- */
function prepSplit(el) {
  const parts = [];
  el.childNodes.forEach((n) => {
    if (n.nodeType === 3) n.textContent.split(/\s+/).forEach((t) => t && parts.push(esc(t)));
    else if (parts.length) parts[parts.length - 1] += n.outerHTML;
    else parts.push(n.outerHTML);
  });
  el._parts = parts;
  el.setAttribute('aria-label', el.textContent.trim());
}
function splitLines(el) {
  el.innerHTML = el._parts.map((p) => `<span class="wd" style="display:inline-block">${p}</span>`).join(' ');
  const lines = [];
  let top = null;
  $$('.wd', el).forEach((w, i) => {
    if (w.offsetTop !== top) { lines.push([]); top = w.offsetTop; }
    lines[lines.length - 1].push(el._parts[i]);
  });
  el.innerHTML = lines.map((l) => `<span class="ln" aria-hidden="true"><span>${l.join(' ')}</span></span>`).join('');
}
function splitWords(el) {
  el.innerHTML = el._parts.map((p) => `<span class="w">${p}</span>`).join(' ');
}
const splitEls = $$('[data-split]');
splitEls.forEach(prepSplit);
const doSplit = () => splitEls.forEach((el) => (el.closest('.manifest') ? splitWords(el) : splitLines(el)));

/* ---------- Revelados al entrar en pantalla ---------- */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
const observe = (root = document) => $$('[data-r], [data-split], .fi, .about-fig, .mix, .band-title', root).forEach((e) => io.observe(e));

/* ---------- Selected work: tres destacados ---------- */
function renderFeatured() {
  $('#feat').innerHTML = D.featured.map((s) => bySlug[s]).filter(Boolean).map((p) => `
    <article class="fi">
      ${media(p.cover, { tag: 'a', href: `#proyecto-${p.slug}`, light: true, cls: 'reveal', pointer: 'Ver proyecto' })}
      <div class="fi-info">
        <p class="fi-cat" data-r>${esc(cats(p))}</p>
        <h3 data-split>${esc(p.name)}</h3>
        <p class="fi-id" data-r>${esc(p.desc)}</p>
        <a class="link" href="#proyecto-${p.slug}" data-r>Ver proyecto</a>
      </div>
    </article>`).join('');
  $$('#feat [data-split]').forEach((el) => { prepSplit(el); splitEls.push(el); });
}

/* ---------- Galería completa ---------- */
function renderAll() {
  const full = P.filter((p) => !p.brief), brief = P.filter((p) => p.brief);
  $('#allGrid').innerHTML = full.map((p) => `
    <a class="ac" href="#proyecto-${p.slug}" data-cats="${p.cats.join(' ')}" data-pointer="Ver proyecto">
      ${THEMES[p.slug] ? logoHTML(p, 'ac-logo') : media(p.cover, { light: true })}
      <h3>${esc(p.name)}${p.status !== 'publicado' ? `<span class="tag">${STATUS[p.status]}</span>` : ''}</h3>
      <p>${esc(cats(p))}</p>
    </a>`).join('');
  $('#others').innerHTML = brief.length ? `<h3>En proceso</h3><p>Proyectos en los que estoy trabajando. Muy pronto vas a poder verlos.</p>` + brief.map((p) => `
    ${p.status === 'en-proceso' ? `<div class="oth off"><b>${esc(p.name)}</b><span>${esc(p.sub)}</span><em>${STATUS[p.status]}</em></div>` : `<a class="oth" href="#proyecto-${p.slug}"><b>${esc(p.name)}</b><span>${esc(p.sub)}</span><em>${STATUS[p.status]}</em></a>`}`).join('') : '';
  const n = (k) => P.filter((p) => k === 'todos' || p.cats.includes(k)).length;
  $('#allCount').textContent = `(${P.filter((q) => q.status !== 'en-proceso').length})`;
  $('#filters')?.remove(); // sin filtros: la galería se ve completa
}
let fRun = 0;
async function filterBy(k) {
  const run = ++fRun;
  $$('#filters button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === k));
  const cards = $$('.ac'), rows = $$('.oth');
  cards.forEach((c) => c.classList.add('fade'));
  await wait(reduce ? 0 : 260);
  if (run !== fRun) return;
  let shown = 0;
  [...cards, ...rows].forEach((el) => {
    const ok = k === 'todos' || el.dataset.cats.split(' ').includes(k);
    el.classList.toggle('gone', !ok);
    if (ok) shown++;
  });
  const anyRow = rows.some((r) => !r.classList.contains('gone'));
  $$('#others > h3, #others > p').forEach((e) => (e.hidden = !anyRow));
  $('#empty').hidden = cards.some((c) => !c.classList.contains('gone'));
  cards.filter((c) => !c.classList.contains('gone')).forEach((c, i) => setTimeout(() => c.classList.remove('fade'), reduce ? 0 : 40 + i * 70));
}

/* ---------- Servicios ---------- */
const SERVICES = [
  ['Branding', 'Construyo identidades visuales con personalidad y dirección.'],
  ['Identidad visual', 'Desarrollo sistemas gráficos, colores, tipografías y manuales de marca.'],
  ['Diseño gráfico', 'Creo piezas visuales para comunicar, promocionar y destacar.'],
  ['Contenido digital', 'Diseño contenido visual para redes sociales.'],
  ['Audiovisual', 'Produzco Reels, videos publicitarios y contenido audiovisual.'],
  ['Fotografía', 'Desarrollo contenido fotográfico con dirección visual.'],
];
const renderServices = () => {
  $('#srv').innerHTML = SERVICES.map(([n, d], i) => `<li data-sk style="--skd:${(i % 3) * 120}ms"><span class="srv-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(n)}</h3><p>${esc(d)}</p></li>`).join('');
};

/* ---------- Contacto ---------- */
function renderContact() {
  const c = D.config;
  const a = (href, label, ghost) => `<a class="btn${ghost ? ' ghost' : ''}" href="${esc(href)}" target="_blank" rel="noopener">${label}<i></i></a>`;
  const todo = (label) => `<span class="btn todo" aria-disabled="true" title="Completar en js/data.js">${label}: dato pendiente<i></i></span>`;
  $('#ctActions').innerHTML = [
    c.whatsapp ? a(`https://wa.me/${c.whatsapp}`, 'WhatsApp') : todo('WhatsApp'),
    a(`https://www.instagram.com/${c.instagram}/`, 'Instagram', !!c.whatsapp),
    c.email ? a(`mailto:${c.email}`, esc(c.email), true) : todo('Correo'),
  ].join('');
}

/* ---------- Puntero lima sobre proyectos + botones magnéticos ---------- */
function pointer() {
  if (!fine || reduce) return;
  const el = $('#pointer'), dot = $('span', el);
  let x = 0, y = 0, px = 0, py = 0;
  addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
  (function loop() { px += (x - px) * 0.2; py += (y - py) * 0.2; dot.style.left = px + 'px'; dot.style.top = py + 'px'; requestAnimationFrame(loop); })();
  document.addEventListener('mouseover', (e) => {
    const t = e.target.closest('[data-pointer]');
    el.classList.toggle('on', !!t);
    if (t) dot.textContent = t.dataset.pointer;
  });
  document.addEventListener('mousemove', (e) => {
    const b = e.target.closest('.btn:not(.todo), .pill-link');
    $$('.btn, .pill-link').forEach((o) => { if (o !== b) o.style.transform = ''; });
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px,${(e.clientY - r.top - r.height / 2) * 0.22}px)`;
  }, { passive: true });
}

/* ---------- Scroll: navegación, filosofía ---------- */
function scrollFx() {
  const nav = $('#nav'), navDot = $('#navDot'), links = $$('.nav-links a'), mlinks = $$('.menu nav a');
  const secs = $$('main > section'), hero = $('#inicio');
  let cur = '';
  const placeDot = () => {
    const a = links.find((l) => l.classList.contains('cur'));
    if (!a) { navDot.style.opacity = 0; return; }
    navDot.style.opacity = 1;
    navDot.style.transform = `translateX(${a.offsetLeft + a.offsetWidth / 2}px)`;
  };
  const lightWords = (el) => {
    const r = el.getBoundingClientRect(), vh = innerHeight;
    const p = clamp01((vh * 0.82 - r.top) / (r.height + vh * 0.3));
    const ws = $$('.w', el), n = Math.round(p * ws.length * 1.08);
    ws.forEach((w, i) => w.classList.toggle('lit', i < n));
    return n >= ws.length;
  };
  const tick = () => {
    const y = scrollY;
    const under = secs.find((s) => { const r = s.getBoundingClientRect(); return r.top <= 36 && r.bottom > 36; });
    nav.classList.toggle('dark', !!under?.classList.contains('tone-dark'));
    nav.classList.toggle('solid', y > 30);
    nav.classList.toggle('show-logo', y > hero.offsetHeight * 0.55);
    const mid = secs.find((s) => { const r = s.getBoundingClientRect(); return r.top <= innerHeight * 0.45 && r.bottom > innerHeight * 0.45; });
    let id = mid?.id || 'inicio';
    if (id === 'servicios') id = 'todo';
    if (id !== cur) {
      cur = id;
      [...links, ...mlinks].forEach((l) => l.classList.toggle('cur', l.hash === '#' + id));
      placeDot();
    }
  };
  addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true });
  addEventListener('resize', () => { placeDot(); tick(); });
  tick();
}

/* ---------- Menú móvil ---------- */
function menu() {
  const btn = $('#menuBtn'), m = $('#menu');
  const set = (open) => {
    btn.setAttribute('aria-expanded', open);
    if (open) { m.hidden = false; requestAnimationFrame(() => m.classList.add('open')); document.body.classList.add('lock'); }
    else { m.classList.remove('open'); if (!layerOpen()) document.body.classList.remove('lock'); setTimeout(() => { if (!m.classList.contains('open')) m.hidden = true; }, 800); }
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  m.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  return set;
}

/* ---------- Capas (galería y ficha) ---------- */
let clickPt = null;
document.addEventListener('click', (e) => { clickPt = [e.clientX, e.clientY]; }, true);
const allEl = $('#all'), caseEl = $('#case');
const layerOpen = () => !allEl.hidden || !caseEl.hidden;
function openLayer(el) {
  if (!el.hidden && el.classList.contains('open')) return;
  el.style.setProperty('--x', clickPt ? clickPt[0] + 'px' : '50%');
  el.style.setProperty('--y', clickPt ? clickPt[1] + 'px' : '50%');
  el.hidden = false;
  document.body.classList.add('lock');
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('open')));
}
function closeLayer(el) {
  if (el.hidden) return;
  el.classList.remove('open');
  setTimeout(() => { if (!el.classList.contains('open')) { el.hidden = true; if (el === caseEl) $('#caseBody').innerHTML = ''; } }, 950);
  if (!(el === caseEl ? !allEl.hidden : !caseEl.hidden)) document.body.classList.remove('lock');
}

/* ---------- Ficha de proyecto ---------- */
const caseBody = $('#caseBody'), caseScroll = $('#caseScroll');
let openSlug = null, caseFrom = 'inicio', zl = [];
const fontsIn = new Set();
function loadFonts(p) {
  (p.fonts || []).forEach(([, , g]) => {
    if (!g || fontsIn.has(g)) return;
    fontsIn.add(g);
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(g)}&display=swap`;
    document.head.appendChild(l);
  });
}

/* ---------- Mundo de cada proyecto: colores, tipografías y logo propios ---------- */
const THEMES = {
  'brillina': { bg: '#F5F0E7', card: '#E9DFC9', fg: '#4A3426', soft: '#6B5444', muted: '#8A7560', accent: '#687236', onAccent: '#F5F0E7', line: 'rgba(91,59,39,.18)',
    display: "'League Spartan',sans-serif", dw: 800, tt: 'none', ls: '-.03em', label: "'Grand Hotel',cursive", ll: 'none', lsz: '26px', body: "'Montserrat',sans-serif",
    gf: ['League Spartan:wght@700;800', 'Grand Hotel', 'Montserrat:wght@400;600'], vibe: 'horno', tile: '#E9DFC9', logo: { src: 'assets/p/logo-brillina.webp' } },
  'cyo-lomos': { bg: '#0D182A', card: '#13223A', fg: '#F5E6C8', soft: '#D9CDB4', muted: '#93A0B5', accent: '#FF2D55', onAccent: '#F5E6C8', line: 'rgba(245,230,200,.16)',
    display: "'Bebas Neue',sans-serif", dw: 400, tt: 'uppercase', ls: '.01em', label: "'Bebas Neue',sans-serif", ll: 'uppercase', lsz: '22px', body: "'Montserrat',sans-serif",
    gf: ['Bebas Neue', 'Montserrat:wght@400;600'], vibe: 'franja', tile: '#F5E6C8', logo: { src: 'assets/p/cyo-logos-logo-rojo.webp' } },
  'frankies-factory': { bg: '#0A0B07', card: '#14160E', fg: '#FCF3D9', soft: '#E2DBC2', muted: '#A7A98F', accent: '#C1D056', onAccent: '#0A0B07', line: 'rgba(193,208,86,.22)',
    display: "'Lilita One',sans-serif", dw: 400, tt: 'uppercase', ls: '.005em', label: "'Lilita One',sans-serif", ll: 'uppercase', lsz: '20px', body: "'Archivo',sans-serif",
    gf: ['Lilita One', 'Archivo:wght@400;600'], vibe: 'lab', tile: '#14160E', logo: { src: 'assets/p/frankies-logos-logo-basico.webp' } },
  'lyp-pizzeria': { bg: '#FDEBCA', card: '#F6DDB0', fg: '#5A200B', soft: '#732A10', muted: '#98431F', accent: '#E3772E', onAccent: '#FDEBCA', line: 'rgba(115,42,16,.2)',
    display: "'Alfa Slab One',serif", dw: 400, tt: 'none', ls: '-.01em', label: "'Alfa Slab One',serif", ll: 'none', lsz: '18px', body: "'Nunito',sans-serif",
    gf: ['Alfa Slab One', 'Nunito:wght@400;700'], vibe: 'horno', tile: '#FDEBCA', logo: { src: 'assets/p/lyp-logo-nuevo-logo.webp' } },
  'flow-kicks': { bg: '#18181B', card: '#222226', fg: '#F8F8F9', soft: '#DADADE', muted: '#BBBBC2', accent: '#DE4600', onAccent: '#F8F8F9', line: 'rgba(187,187,194,.18)',
    display: "'Unbounded',sans-serif", dw: 900, tt: 'uppercase', ls: '-.02em', label: "'DM Mono',monospace", ll: 'uppercase', lsz: '14px', body: "'Archivo',sans-serif",
    gf: ['Unbounded:wght@800;900', 'DM Mono:wght@500', 'Archivo:wght@400;600'], vibe: 'calle', tile: '#18181B', logo: { text: 'FLOW<br>KICKS<i>.</i>' } },
  'virtual-race': { bg: '#05070B', card: '#0B1420', fg: '#F2F7FA', soft: '#D5E2EA', muted: '#8FA3B5', accent: '#00D9FF', onAccent: '#05070B', line: 'rgba(0,217,255,.2)',
    display: "'Space Grotesk',sans-serif", dw: 700, tt: 'uppercase', ls: '-.02em', label: "'Rajdhani',sans-serif", ll: 'uppercase', lsz: '17px', body: "'Inter',sans-serif",
    gf: ['Space Grotesk:wght@700', 'Rajdhani:wght@600;700'], vibe: 'neon', tile: '#05070B', logo: { src: 'assets/p/logo-virtual-race.svg' } },
  'fade-gods': { bg: '#0F0F10', card: '#1E1E20', fg: '#EFE9DD', soft: '#D9D3C7', muted: '#8A8680', accent: '#B3321F', onAccent: '#EFE9DD', line: 'rgba(239,233,221,.14)',
    display: "'Anton',sans-serif", dw: 400, tt: 'uppercase', ls: '0', label: "'Space Mono',monospace", ll: 'uppercase', lsz: '14px', body: "'Inter',sans-serif",
    gf: ['Anton', 'Space Mono:wght@400;700'], vibe: 'concreto', tile: '#0F0F10', logo: { src: 'assets/p/fade-logo-sin-fondo.webp' } },
};
const themeFontsLoaded = new Set();
function loadThemeFonts(t) {
  (t?.gf || []).forEach((g) => {
    if (themeFontsLoaded.has(g)) return; themeFontsLoaded.add(g);
    const l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = `https://fonts.googleapis.com/css2?family=${g.replace(/ /g, '+')}&display=swap`;
    document.head.appendChild(l);
  });
}
const logoHTML = (p, cls) => { const t = THEMES[p.slug]; if (!t) return '';
  const inner = t.logo.text ? `<b class="lg-text">${t.logo.text}</b>` : `<img src="${t.logo.src}" alt="Logo de ${esc(p.name)}" loading="lazy" decoding="async">`;
  return `<span class="${cls}" style="--tile:${t.tile};--acc:${t.accent};--tfg:${t.fg};--tdisp:${t.display}">${inner}</span>`; };
function applyTheme(slug) {
  const t = THEMES[slug];
  if (!t) { caseEl.removeAttribute('data-vibe'); caseEl.removeAttribute('style'); return; }
  loadThemeFonts(t);
  const v = { bg: t.bg, card: t.card, fg: t.fg, soft: t.soft, muted: t.muted, acc: t.accent, onacc: t.onAccent, line: t.line, disp: t.display, dw: t.dw, tt: t.tt, dls: t.ls, label: t.label, ll: t.ll, lsz: t.lsz, body: t.body };
  caseEl.setAttribute('style', Object.entries(v).map(([k, x]) => `--t-${k}:${x}`).join(';'));
  caseEl.dataset.vibe = t.vibe;
}
const skeleton = '<div class="c-skel" aria-busy="true" aria-label="Cargando proyecto"><span class="bone t"></span><span class="bone s"></span><span class="bone m"></span><span class="bone h"></span><span class="bone p" style="width:58%"></span><span class="bone p" style="width:44%"></span></div>';

/* ---------- Manual de marca en forma de libro ---------- */
const famOf = (css) => (String(css || '').match(/'([^']+)'/) || [])[1] || 'Inter';
function lum(h) { const n = parseInt(String(h).replace('#', ''), 16); if (isNaN(n)) return 0; const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
function bookHTML(p) {
  const t = THEMES[p.slug];
  const pal = p.palette || [];
  let fonts = (p.fonts || []).map(([n, role, g]) => [n, role, g || n]);
  if (!fonts.length && t) {
    const d = famOf(t.display), b = famOf(t.body);
    fonts = [[d, 'Títulos', d]]; if (b !== d) fonts.push([b, 'Textos', b]);
  }
  const logo = t ? logoHTML(p, 'mb-lg') : `<b class="mb-lg-name">${esc(p.name)}</b>`;
  const strips = pal.map(([n, h]) => `<div class="mb-sw" style="background:${esc(h)};color:${lum(h) > .45 ? '#141414' : '#FFFFFF'}"><b>${esc(n)}</b><small>${esc(h)}</small></div>`).join('');
  const types = fonts.slice(0, 3).map(([n, role, g]) => `<div class="mb-ty" style="--f:'${esc(g)}'"><span class="mb-aa">Aa</span><div><b>${esc(n)}</b><small>${esc(role)}</small><p>ABCDEFGHIJKLMNÑ abcdefghijklmnñ 0123456789</p></div></div>`).join('');
  const pg = (n, title, body, cls = '') => `<div class="mb-page ${cls}">${title ? `<h3 class="mb-h">${title}</h3>` : ''}${body}<span class="mb-folio">${String(n).padStart(2, '0')}</span></div>`;
  const pages = [
    pg(1, '', `<div class="mb-intro"><p class="mb-kick">Manual de marca de</p><div class="mb-logo">${logo}</div><p class="mb-ed">${esc(p.name)}, edición ${esc(p.year)}</p></div>`, 'mb-p-intro'),
    pg(2, 'La historia', `<div class="mb-story"><h4>El desafío</h4><p>${esc(p.challenge)}</p><h4>La idea</h4><p>${esc(p.concept)}</p></div>`),
    pg(3, 'Colores', strips ? `<div class="mb-pal">${strips}</div>${p.paletteNote ? `<p class="mb-note">${esc(p.paletteNote)}</p>` : ''}` : `<p class="mb-note">Paleta en desarrollo.</p>`),
    pg(4, 'Tipografías', `<div class="mb-types">${types}</div>`),
    pg(5, 'Lo que hice', `<div class="mb-story">${p.result ? `<p>${esc(p.result)}</p>` : ''}<ul class="mb-tags">${p.services.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`),
    pg(6, '', `<div class="mb-intro mb-end"><div class="mb-logo sm">${logo}</div><p class="mb-kick">${esc(p.close || 'Una marca con identidad propia.')}</p><p class="mb-ed">Diseñado por MUN STUDIO®</p></div>`, 'mb-p-end'),
  ];
  return `<section class="c-book" aria-label="Manual de marca de ${esc(p.name)}">
    <div class="mb" data-spread="0">
      <div class="mb-stage">${pages.map((h, k) => `<div class="mb-slot" data-k="${k}">${h}</div>`).join('')}</div>
      <button type="button" class="mb-cover" aria-label="Abrir el manual de marca de ${esc(p.name)}">
        <span class="mb-front"><span class="mb-spine"></span><span class="mb-cv-logo">${logo}</span><span class="mb-cv-t">Manual de marca</span><span class="mb-cv-n">${esc(p.name)}, ${esc(p.year)}</span></span>
      </button>
    </div>
    <div class="mb-ctrl">
      <button type="button" class="mb-btn mb-open">Ver manual de ${esc(p.name)}</button>
      <div class="mb-nav" hidden>
        <button type="button" class="mb-arr" data-d="-1" aria-label="Página anterior">←</button>
        <span class="mb-count" aria-live="polite"></span>
        <button type="button" class="mb-arr" data-d="1" aria-label="Página siguiente">→</button>
        <button type="button" class="mb-btn mb-close">Cerrar</button>
      </div>
    </div>
  </section>`;
}
function bindBook(root) {
  const b = root.querySelector('.mb'); if (!b) return;
  fonts0(root);
  const sec = b.closest('.c-book'), slots = [...b.querySelectorAll('.mb-slot')], nav = sec.querySelector('.mb-nav'), openB = sec.querySelector('.mb-open'), cnt = sec.querySelector('.mb-count');
  const mob = () => matchMedia('(max-width:820px)').matches;
  let s = 0;
  const per = () => (mob() ? 1 : 2), max = () => Math.ceil(slots.length / per()) - 1;
  const paint = (dir = 0) => {
    const n = per();
    slots.forEach((el, k) => { const on = Math.floor(k / n) === s; el.classList.toggle('on', on); el.classList.toggle('left', on && n === 2 && k % 2 === 0); el.classList.toggle('right', on && n === 2 && k % 2 === 1); });
    cnt.textContent = n === 2 ? `${s * 2 + 1}–${Math.min(s * 2 + 2, slots.length)} de ${slots.length}` : `${s + 1} de ${slots.length}`;
    nav.querySelector('[data-d="-1"]').disabled = s === 0; nav.querySelector('[data-d="1"]').disabled = s === max();
    if (dir && !reduce) { b.classList.remove('turn-n', 'turn-p'); void b.offsetWidth; b.classList.add(dir > 0 ? 'turn-n' : 'turn-p'); }
  };
  const open = () => { b.classList.add('open'); openB.hidden = true; nav.hidden = false; s = 0; paint(); };
  const close = () => { b.classList.remove('open'); openB.hidden = false; nav.hidden = true; openB.focus({ preventScroll: true }); };
  b.querySelector('.mb-cover').addEventListener('click', open);
  openB.addEventListener('click', open);
  sec.querySelector('.mb-close').addEventListener('click', close);
  nav.querySelectorAll('.mb-arr').forEach((a) => a.addEventListener('click', () => { const d = +a.dataset.d; const ns = Math.max(0, Math.min(max(), s + d)); if (ns !== s) { s = ns; paint(d); } }));
  let x0 = null; b.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  b.addEventListener('touchend', (e) => { if (x0 === null || !b.classList.contains('open')) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) nav.querySelector(`[data-d="${dx < 0 ? 1 : -1}"]`).click(); });
  addEventListener('resize', () => { s = Math.min(s, max()); paint(); });
  paint();
}
function fonts0(root) { root.querySelectorAll('.mb-ty').forEach((el) => { const f = getComputedStyle(el).getPropertyValue('--f').replace(/'/g, '').trim(); if (f && document.fonts && !document.fonts.check(`16px "${f}"`)) { const id = 'gf-' + f.replace(/\s+/g, '-'); if (!document.getElementById(id)) { const l = document.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f)}&display=swap`; document.head.append(l); } } }); }
function caseHTML(p) {
  zl = [];
  const z = (m) => (m && m.t !== 'video' ? (zl.push(m), zl.length - 1) : null);
  const next = nextOf(p);
  const sw = (p.palette || []).map(([n, h]) => `<div class="sw"><i style="background:${esc(h)}"></i><b>${esc(n)}</b><small>${esc(h)}</small></div>`).join('');
  const fonts = (p.fonts || []).map(([n, role, g]) => `<div class="font"><b style="font-family:'${esc(g || 'Inter')}',Inter,sans-serif">${esc(n)}</b><span>${esc(role)}</span></div>`).join('');
  const head = `<header class="c-head"><div class="c-name">${logoHTML(p, 'c-logo')}<h1 id="caseName">${esc(p.name)}</h1></div><p class="c-sub">${esc(p.desc)}</p></header>
    <dl class="c-meta"><div><dt>Categoría</dt><dd>${esc(cats(p, 5))}</dd></div><div><dt>Servicios</dt><dd>${p.services.map(esc).join(', ')}</dd></div><div><dt>Año</dt><dd>${esc(p.year)}</dd></div><div><dt>Estado</dt><dd>${STATUS[p.status]}</dd></div></dl>${p.url ? `<p class="c-url"><a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener">Ver la web<i></i></a></p>` : ''}`;
  const end = `<div class="c-end">${p.close ? `<p class="c-close">${esc(p.close)}</p>` : ''}<p class="c-sign">MUN STUDIO®. Ideas que toman forma.</p>

    <div class="c-cta"><p>¿Tenés una idea? Démosle forma juntos.</p><a class="btn" href="#contacto">Escribime<i></i></a></div></div>`;
  const ident = bookHTML(p);
  if (p.brief) {
    return `<div class="c-in">${head}
      <section class="c-row"><h2>Contexto</h2><div><p>${esc(p.challenge)}</p></div></section>
      <section class="c-row"><h2>Concepto</h2><div><p>${esc(p.concept)}</p>
      <p class="c-brief">Presentación breve. Estoy preparando el material visual de este proyecto.</p></div></section>${ident}${end}</div>`;
  }
  // las imágenes no se muestran en la ficha: se ven todas juntas en el visor
  const seen = new Set();
  [p.hero || p.cover, ...(p.logos || []), ...(p.identity || []), ...(p.gallery || [])].forEach((m) => { if (m && m.t !== 'video' && !seen.has(m.src)) { seen.add(m.src); z(m); } });
  // las fotos se ven directamente en un mosaico; tocando una se abre el visor
  const galBtn = zl.length ? `<div class="c-mosaic">${zl.map((m, i) => media(m, { light: !!m.pad, zoom: i, fit: true, cls: 'mz', pointer: 'Ampliar' })).join('')}</div>` : '';
  const story = `<section class="c-story" aria-label="El proyecto">
      <article class="st"><span class="st-n">01</span><h2>El desafío</h2><p>${esc(p.challenge)}</p></article>
      <article class="st"><span class="st-n">02</span><h2>La idea</h2><p>${esc(p.concept)}</p></article>
      <article class="st"><span class="st-n">03</span><h2>Lo que hice</h2>${p.result ? `<p>${esc(p.result)}</p>` : ""}<ul class="st-tags">${p.services.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></article>
    </section>`;
  return `<div class="c-in">${head}
    ${galBtn ? `<section class="c-photos"><div class="c-ph-head"><h2 class="c-lab">Las piezas <small>${zl.length}</small></h2><div class="c-arrows"><button type="button" class="c-arr" data-dir="-1" aria-label="Anteriores">←</button><button type="button" class="c-arr" data-dir="1" aria-label="Siguientes">→</button></div></div>${galBtn}</section>` : ''}
    ${ident}
    ${end}</div>`;
}
async function openCase(slug) {
  const p = bySlug[slug];
  const first = caseEl.hidden;
  if (first) caseFrom = !allEl.hidden ? 'proyectos' : 'inicio';
  openSlug = slug;
  openLayer(caseEl);
  $('#caseCrumb').textContent = `${p.name}, ${STATUS[p.status].toLowerCase()}`;
  caseBody.innerHTML = skeleton;
  caseScroll.scrollTop = 0;
  loadFonts(p);
  applyTheme(slug);
  const ready = Promise.resolve();
  await Promise.all([ready, wait(reduce ? 0 : first ? 850 : 300)]);
  if (openSlug !== slug) return;
  caseBody.innerHTML = caseHTML(p);
  bindMedia(caseBody);
  bindBook(caseBody);
  $('#caseBack').focus({ preventScroll: true });
  document.title = `${p.name} | MUN STUDIO®`;
}
$('#caseBack').addEventListener('click', () => { location.hash = caseFrom; });

caseBody.addEventListener('click', (e) => { const ar = e.target.closest('.c-arr'); if (ar) { const r = caseBody.querySelector('.c-mosaic'); r.scrollBy({ left: +ar.dataset.dir * r.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' }); return; } if (e.target.closest('#openGal')) return openLB(0); const t = e.target.closest('[data-z]'); if (t) openLB(+t.dataset.z); });
caseBody.addEventListener('keydown', (e) => { const t = e.target.closest('[data-z]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openLB(+t.dataset.z); } });

/* ---------- Visor ---------- */
const lb = $('#lb'), stage = $('#lbStage');
let li = 0, moved = false, sx = 0, sy = 0;
function showLB() {
  const m = zl[li];
  stage.classList.remove('zoom');
  stage.innerHTML = `<div class="media sk"><img src="${esc(m.src)}" alt="${esc(m.alt)}" width="${m.w}" height="${m.h}"></div>`;
  bindMedia(stage);
  $('#lbCap').textContent = m.alt;
  $('#lbCount').textContent = `${li + 1} / ${zl.length}`;
  $('#lbPrev').hidden = $('#lbNext').hidden = zl.length < 2;
}
function openLB(i) { li = i; lb.hidden = false; showLB(); requestAnimationFrame(() => lb.classList.add('open')); $('#lbClose').focus({ preventScroll: true }); }
function closeLB() { lb.classList.remove('open'); setTimeout(() => { lb.hidden = true; stage.innerHTML = ''; }, 300); }
const step = (d) => { li = (li + d + zl.length) % zl.length; showLB(); };
$('#lbClose').addEventListener('click', closeLB);
$('#lbPrev').addEventListener('click', () => step(-1));
$('#lbNext').addEventListener('click', () => step(1));
stage.addEventListener('click', (e) => {
  const img = e.target.closest('img');
  if (!img) return closeLB();
  if (moved) return;
  const on = stage.classList.toggle('zoom');
  const r = img.getBoundingClientRect();
  img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  img.style.transform = on ? 'scale(2.2)' : '';
});
stage.addEventListener('mousemove', (e) => {
  if (!stage.classList.contains('zoom')) return;
  const r = stage.getBoundingClientRect();
  $('img', stage).style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
});
stage.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; moved = false; });
stage.addEventListener('pointerup', (e) => {
  const dx = e.clientX - sx, dy = e.clientY - sy;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && !stage.classList.contains('zoom')) { moved = true; step(dx < 0 ? 1 : -1); setTimeout(() => (moved = false), 60); }
});

/* ---------- Rutas por hash ---------- */
function route() {
  const h = location.hash.slice(1);
  if (h.startsWith('proyecto-') && bySlug[h.slice(9)]) { if (bySlug[h.slice(9)].status === 'en-proceso') { location.replace('#proyectos'); return; } return openCase(h.slice(9)); }
  if (openSlug) { openSlug = null; closeLayer(caseEl); document.title = 'MUN STUDIO® | Estudio Creativo'; caseBody.querySelectorAll('video').forEach((v) => v.pause()); }
  if (h === 'proyectos') { openLayer(allEl); return; }
  if (!allEl.hidden) closeLayer(allEl);
  const t = h && document.getElementById(h);
  if (t && document.body.classList.contains('was-layer')) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}
let lastWasLayer = false;
addEventListener('hashchange', () => {
  document.body.classList.toggle('was-layer', lastWasLayer);
  route();
  lastWasLayer = layerOpen() && (location.hash === '#proyectos' || location.hash.startsWith('#proyecto-'));
});

/* ---------- Teclado ---------- */
let setMenu;
addEventListener('keydown', (e) => {
  if (!lb.hidden) {
    if (e.key === 'Escape') closeLB();
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    return;
  }
  if (e.key !== 'Escape') return;
  if (openSlug) location.hash = caseFrom;
  else if (!allEl.hidden) location.hash = 'inicio';
  else if ($('#menuBtn').getAttribute('aria-expanded') === 'true') setMenu(false);
});

/* ---------- Esqueletos: cada bloque aparece primero como esqueleto y se completa al entrar en pantalla ---------- */
function skeletons() {
  const els = $$('[data-sk]');
  const build = (el) => {
    let ov = $('.skx', el);
    if (!ov) { ov = document.createElement('div'); ov.className = 'skx'; ov.setAttribute('aria-hidden', 'true'); el.append(ov); }
    const base = el.getBoundingClientRect(), bars = [];
    const add = (x, y, w, h, round) => bars.push(`<b class="${round ? 'round' : ''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></b>`);
    const kids = [...el.children].filter((k) => k !== ov && !k.classList.contains('art'));
    kids.forEach((k) => {
      const r = k.getBoundingClientRect(); if (!r.width) return;
      const x = r.left - base.left, y = r.top - base.top;
      const cs = getComputedStyle(k);
      if (k.matches('a,.pill,.btn,button') || cs.display.includes('flex') && k.children.length && [...k.children].every((c) => c.matches('a,.btn,span'))) {
        if (k.matches('a,.pill,.btn')) add(x, y, r.width, r.height, true);
        else [...k.children].forEach((c) => { const q = c.getBoundingClientRect(); add(q.left - base.left, q.top - base.top, q.width, q.height, true); });
        return;
      }
      const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4;
      const n = Math.max(1, Math.round(r.height / lh));
      for (let i = 0; i < n; i++) {
        const w = i === n - 1 && n > 1 ? r.width * (0.42 + ((i * 37) % 30) / 100) : r.width * (0.86 + ((i * 53) % 14) / 100);
        add(x, y + i * lh + lh * 0.2, Math.min(w, r.width), lh * 0.6);
      }
    });
    ov.innerHTML = bars.join('');
  };
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    const d = parseInt(getComputedStyle(e.target).getPropertyValue('--skd')) || 0;
    setTimeout(() => e.target.classList.add('sk-ok'), (reduce ? 0 : 650) + d);
  }), { rootMargin: '0px 0px -12% 0px', threshold: 0.1 });
  const run = () => els.forEach((el) => { if (!el.classList.contains('sk-ok')) build(el); });
  document.fonts.ready.then(() => { run(); els.forEach((el) => seen.observe(el)); });
  addEventListener('resize', () => run());
}

/* ---------- Píldoras de servicios: caen y se apilan, y se pueden arrastrar ---------- */
function pile() {
  const box = $('#pile'); if (!box) return;
  const ITEMS = ['Branding', 'Logos', 'Identidad visual', 'Manual de marca', 'Diseño gráfico', 'Redes sociales', 'Carruseles', 'Historias', 'Reels', 'Audiovisual', 'Fotografía', 'Dirección de arte', 'Landing pages'];
  box.innerHTML = ITEMS.map((t) => `<span class="chip" role="listitem">${esc(t)}</span>`).join('');
  const chips = $$('.chip', box);
  let rnd = 7; const R = () => ((rnd = (rnd * 9301 + 49297) % 233280) / 233280);
  let layout = [], dropped = false;
  const place = () => {
    rnd = 7;
    const W = box.clientWidth, H = box.clientHeight, small = W < 700;
    const ch = small ? 48 : Math.round(Math.min(92, Math.max(64, W / 17)));
    const maxRow = small ? W - 16 : W * 0.66;
    box.style.setProperty('--ch', ch + 'px'); box.style.setProperty('--cf', Math.round(ch * 0.46) + 'px');
    const ws = chips.map((c) => c.offsetWidth);
    const order = small ? ITEMS.map((_, i) => i) : [0, 4, 9, 2, 12, 5, 11, 1, 7, 3, 6, 10, 8];
    layout = []; let row = 0, x = 0, rowItems = [];
    const pad = small ? 8 : 24, gap = small ? 2 : -18;
    const flush = () => {
      const used = rowItems.reduce((s, it) => s + it.w, 0) + gap * (rowItems.length - 1);
      let cx = Math.max(pad, (W - used) / 2 + (R() - .5) * W * (small ? 0.04 : 0.22));
      rowItems.forEach((it) => {
        const rot = row === 0 ? (R() - .5) * 10 : (R() - .5) * (small ? 22 : 34);
        const y = H - ch - row * ch * (small ? 0.86 : 0.8) - (row ? R() * ch * 0.18 : 0);
        layout[it.i] = { x: Math.min(cx, W - it.w - 4), y, rot };
        cx += it.w + gap;
      });
      rowItems = []; x = 0; row++;
    };
    order.forEach((i) => {
      const w = ws[i];
      if (x + w > maxRow && rowItems.length) flush();
      rowItems.push({ i, w }); x += w + gap;
    });
    if (rowItems.length) flush();
    chips.forEach((c, i) => { if (!c.dataset.moved) c.style.transform = `translate(${layout[i].x}px,${layout[i].y}px) rotate(${layout[i].rot}deg)`; });
  };
  const drop = () => {
    if (dropped) return; dropped = true;
    const order = chips.map((c, i) => i).sort((a, b) => layout[b].y - layout[a].y);
    order.forEach((i, k) => {
      const c = chips[i], L = layout[i];
      c.classList.add('on');
      if (reduce) return;
      const from = `translate(${L.x + (R() - .5) * 120}px,${-box.clientHeight - 200}px) rotate(${L.rot + (R() - .5) * 120}deg)`;
      const to = `translate(${L.x}px,${L.y}px) rotate(${L.rot}deg)`;
      const up = `translate(${L.x}px,${L.y - 22}px) rotate(${L.rot * 0.7}deg)`;
      c.animate([{ transform: from, easing: 'cubic-bezier(.5,0,.9,.5)' }, { transform: to, offset: .62, easing: 'cubic-bezier(.2,.7,.3,1)' }, { transform: up, offset: .8, easing: 'cubic-bezier(.6,0,.8,.4)' }, { transform: to }], { duration: 1100, delay: k * 85, fill: 'backwards' });
    });
  };
  // arrastrar
  chips.forEach((c) => {
    c.addEventListener('pointerdown', (e) => {
      const m = c.style.transform.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)deg\)/); if (!m) return;
      let sx = e.clientX, sy = e.clientY, ox = +m[1], oy = +m[2], rot = +m[3];
      c.setPointerCapture(e.pointerId); c.classList.add('drag');
      const mv = (ev) => { ox += ev.clientX - sx; oy += ev.clientY - sy; sx = ev.clientX; sy = ev.clientY; c.style.transform = `translate(${ox}px,${oy}px) rotate(${rot + (ev.movementX || 0) * 0.6}deg)`; };
      const up = () => {
        c.classList.remove('drag'); c.dataset.moved = 1;
        const H = box.clientHeight, W = box.clientWidth;
        oy = Math.min(Math.max(oy, 0), H - c.offsetHeight); ox = Math.min(Math.max(ox, -20), W - c.offsetWidth + 20);
        c.animate([{ transform: c.style.transform }, { transform: `translate(${ox}px,${oy}px) rotate(${rot}deg)` }], { duration: 500, easing: 'cubic-bezier(.34,1.56,.64,1)' });
        c.style.transform = `translate(${ox}px,${oy}px) rotate(${rot}deg)`;
        c.removeEventListener('pointermove', mv); c.removeEventListener('pointerup', up); c.removeEventListener('pointercancel', up);
      };
      c.addEventListener('pointermove', mv); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    });
  });
  // esqueleto de píldoras antes de la caída
  const sk = document.createElement('div'); sk.className = 'skx'; sk.setAttribute('aria-hidden', 'true'); box.append(sk);
  const skel = () => { sk.innerHTML = chips.map((c, i) => `<b style="left:${layout[i].x}px;top:${layout[i].y}px;width:${c.offsetWidth}px;height:${c.offsetHeight}px;transform:rotate(${layout[i].rot}deg)"></b>`).join(''); };
  document.fonts.ready.then(() => { place(); skel(); });
  // versión 3D con física (se carga sola cuando la banda se acerca); si no hay WebGL queda la versión plana
  const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
  let p3 = null, want = false;
  const go = () => { want = true; sk.style.opacity = 0; if (p3) p3.drop(); else if (!gl || reduce) drop(); };
  if (gl && !reduce) {
    new IntersectionObserver((es, ob) => es.forEach((e) => {
      if (!e.isIntersecting) return; ob.disconnect();
      const s2 = document.createElement('script'); s2.src = 'js/pile3d.js';
      s2.onload = () => { try { p3 = window.MUNPile3D(box, ITEMS, { onReady: () => { box.classList.add('is3d'); if (want) p3.drop(); } }); } catch (err) { p3 = null; drop(); } };
      s2.onerror = () => drop();
      document.head.append(s2);
    }), { rootMargin: '600px 0px' }).observe(box);
  }
  new IntersectionObserver((es, ob) => es.forEach((e) => {
    if (!e.isIntersecting) return; ob.disconnect();
    setTimeout(go, reduce ? 0 : 450);
  }), { threshold: 0.35 }).observe(box);
  let rw2 = box.clientWidth;
  addEventListener('resize', () => { if (Math.abs(box.clientWidth - rw2) < 30) return; rw2 = box.clientWidth; chips.forEach((c) => delete c.dataset.moved); place(); skel(); });
}

/* ---------- Portada: el personaje queda delante, pero apenas roza la palabra FORMA ---------- */
function fitHero() {
  const hx = $('#inicio'), big = $('.hx-big'), me = $('#hxMe'); if (!hx || !big || !me) return;
  const set = () => {
    const ratio0 = me.naturalHeight && me.naturalWidth ? me.naturalHeight / me.naturalWidth : 823 / 795;
    if (innerWidth >= 900) {
      // en compu: lo más grande posible sin que se corte la cabeza (arranca a la altura de "Ideas que … toman")
      const row = $('.hx-row').getBoundingClientRect(), topRow = row.top - hx.getBoundingClientRect().top;
      const bs = $$('.hx-w b'), gap = bs[1].getBoundingClientRect().left - bs[0].getBoundingClientRect().right;
      // ancho máximo: que no se corte la cabeza y que el buzo no tape FOR ni MA
      const w = Math.min(innerWidth * 0.5, 860, (hx.clientHeight - topRow + 6) / ratio0, gap * 1.32);
      me.style.width = Math.max(360, w) + 'px';
      return;
    }
    const H = hx.clientHeight, r = big.getBoundingClientRect(), top = r.top - hx.getBoundingClientRect().top;
    const letterH = r.height * 0.78;               // alto real de las mayúsculas
    const target = top + r.height * 0.9 - letterH * 0.08; // la cabeza toca solo el borde inferior de las letras
    const ratio = me.naturalHeight && me.naturalWidth ? me.naturalHeight / me.naturalWidth : 823 / 795;
    let w = (H - target) / ratio;
    w = Math.max(260, Math.min(w, innerWidth * 1.3, 760));
    me.style.width = w + 'px';
  };
  set(); addEventListener('resize', set); document.fonts.ready.then(set); me.decode?.().then(set, () => {});
}

/* ---------- Carga ---------- */
async function boot() {
  const loader = $('#loader');
  await Promise.race([Promise.all([document.fonts.ready, wait(reduce ? 0 : 350)]), wait(3000)]);
  doSplit();
  loader.classList.add('ready');
  await wait(reduce ? 0 : 750);
  loader.classList.add('out');
  document.body.classList.remove('is-loading');
  $('#inicio').classList.add('in');
  $('.hx-title').classList.add('in');
  $('#heroDot').classList.add('in');
  observe();
  route();
  lastWasLayer = layerOpen();
}
let rw = innerWidth;
addEventListener('resize', () => { if (Math.abs(innerWidth - rw) < 40) return; rw = innerWidth; doSplit(); $$('[data-split]').forEach((e) => e.classList.add('in')); });

// (sección de destacados eliminada)
renderAll();
renderServices();
if (window.MUNArts) window.MUNArts($('#srv'));
fitHero();
pile();
skeletons();
renderContact();
bindMedia();
setMenu = menu();
pointer();
scrollFx();
boot();
}
