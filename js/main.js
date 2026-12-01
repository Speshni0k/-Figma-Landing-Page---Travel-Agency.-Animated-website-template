// Anime.js v4 comes from a CDN <script> (UMD build, so index.html also works when opened as a file).
// If it fails to load, the page still works, only without motion.
(() => {
const A = window.anime || null;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const motion = A && !reduceMotion;
if (motion) document.documentElement.classList.add('js-anim');

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

// Animate with Anime.js, or jump straight to the end values when motion is off.
function tween(targets, params) {
  if (motion) return A.animate(targets, params);
  const els = typeof targets === 'string' ? $$(targets) : [].concat(targets);
  const last = (v) => (Array.isArray(v) ? v[v.length - 1] : v);
  els.forEach((el) => {
    if ('opacity' in params) el.style.opacity = last(params.opacity);
    if ('x' in params) el.style.transform = `translateX(${last(params.x)}px)`;
    if ('left' in params) el.style.left = `${last(params.left)}px`;
    if ('width' in params) el.style.width = `${last(params.width)}px`;
  });
  params.onComplete?.();
  return null;
}

/* ---------------- Hero intro ---------------- */
const title = $('.hero-title');
title.innerHTML = title.textContent.trim().split(' ')
  .map((w) => `<span class="word">${w}</span>`).join(' ');

// A transform on .menu/.search would trap their full-screen (position: fixed) overlays on phones.
function clearIntroTransforms() {
  $('.menu').style.transform = '';
  $('.search').style.transform = '';
}
const phone = matchMedia('(max-width: 767px)');
function lockScroll(on) { document.documentElement.classList.toggle('no-scroll', on); }

if (motion) {
  A.createTimeline({ defaults: { ease: 'outExpo' }, onComplete: clearIntroTransforms })
    .add('.hero-bg', { scale: [1.15, 1], duration: 2200, ease: 'outCubic' }, 0)
    .add('.menu', { opacity: [0, 1], y: [-24, 0], duration: 900 }, 300)
    .add('.hero-title', { opacity: [0, 1], duration: 10 }, 400)
    .add('.hero-title .word', {
      opacity: [0, 1], y: [80, 0], rotate: [6, 0],
      duration: 1100, delay: A.stagger(110),
    }, 400)
    .add('.search', { opacity: [0, 1], y: [30, 0], duration: 900 }, 1000);

  // gentle parallax on the hero photo
  addEventListener('scroll', () => {
    const y = Math.min(scrollY, 982);
    $('.hero-bg').style.translate = `0 ${y * 0.3}px`;
  }, { passive: true });
}

/* ---------------- Reveal on scroll ---------------- */
function countUp(el) {
  const end = Number(el.dataset.count);
  if (!motion) return;
  const obj = { v: 0 };
  A.animate(obj, {
    v: end, duration: 1800, ease: 'outExpo',
    onUpdate: () => { el.textContent = Math.round(obj.v); },
  });
}

if (motion) {
  const io = new IntersectionObserver((entries) => {
    const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target);
    if (!entering.length) return;
    entering.forEach((el) => io.unobserve(el));
    A.animate(entering, {
      opacity: [0, 1], y: [50, 0],
      duration: 1000, ease: 'outExpo', delay: A.stagger(120),
    });
    entering.forEach((el) => $$('[data-count]', el).forEach(countUp));
  }, { threshold: 0.15 });
  $$('[data-reveal]').forEach((el) => io.observe(el));

  // trip cards slide in from the right as a group
  const cards = $$('.card');
  A.set(cards, { opacity: 0, x: 160 });
  const cardIo = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    cardIo.disconnect();
    A.animate(cards, { opacity: [0, 1], x: [160, 0], duration: 1200, ease: 'outExpo', delay: A.stagger(110) });
  }, { threshold: 0.25 });
  cardIo.observe($('.trip'));
}

/* ---------------- Menu pill ---------------- */
const nav = $('.nav');
const pill = $('.nav-pill');
const links = $$('.nav a');
let activeLink = null;

function movePill(link) {
  if (!link) { tween(pill, { opacity: 0, duration: 300, ease: 'outQuad' }); return; }
  tween(pill, {
    left: link.offsetLeft, width: link.offsetWidth, opacity: 1,
    duration: 450, ease: 'outBack(1.4)',
  });
}
function setActive(link) {
  activeLink = link;
  links.forEach((l) => l.classList.toggle('is-active', l === link));
  movePill(link);
}
links.forEach((link) => {
  link.addEventListener('mouseenter', () => {
    links.forEach((l) => l.classList.toggle('is-active', l === link));
    movePill(link);
  });
});
nav.addEventListener('mouseleave', () => setActive(activeLink));

// highlight the section that is currently in view
const sectionFor = new Map(links.map((l) => [$(l.getAttribute('href')), l]));
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting && !nav.matches(':hover')) setActive(sectionFor.get(e.target));
  });
}, { rootMargin: '-45% 0px -45% 0px' });
sectionFor.forEach((_, section) => spy.observe(section));
// back on the hero no section is active
addEventListener('scroll', () => {
  if (scrollY < 500 && activeLink && !nav.matches(':hover')) setActive(null);
}, { passive: true });

/* ---------------- Phone menu (burger + full-screen overlay) ---------------- */
const burger = $('.burger');
function toggleMenu(open) {
  clearIntroTransforms();
  nav.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
  lockScroll(open);
  if (open && motion) {
    A.animate(nav, { opacity: [0, 1], duration: 300, ease: 'outQuad' });
    A.animate([$('.nav-close'), ...links], { opacity: [0, 1], y: [24, 0], duration: 500, delay: A.stagger(60, { start: 80 }), ease: 'outExpo' });
  }
  if (open) $('.nav-close').focus();
}
burger.addEventListener('click', () => toggleMenu(true));
$('.nav-close').addEventListener('click', () => { toggleMenu(false); burger.focus(); });
links.forEach((l) => l.addEventListener('click', () => { if (nav.classList.contains('is-open')) toggleMenu(false); }));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) toggleMenu(false); });
phone.addEventListener('change', () => { if (!phone.matches && nav.classList.contains('is-open')) toggleMenu(false); });

/* ---------------- Search: dropdowns ---------------- */
const search = $('.search');
const fields = $$('.search-field', search);
let openName = null;

function closePanels() {
  if (!openName) return;
  const body = $(`[data-panel-body="${openName}"]`, search);
  const field = $(`[data-panel="${openName}"]`, search);
  field.setAttribute('aria-expanded', 'false');
  openName = null;
  lockScroll(false);
  tween(body, {
    opacity: [1, 0], y: phone.matches ? [0, 30] : [0, -8], duration: 180, ease: 'inQuad',
    onComplete: () => { if (field.getAttribute('aria-expanded') === 'false') body.hidden = true; },
  });
}
function openPanel(name) {
  closePanels();
  const body = $(`[data-panel-body="${name}"]`, search);
  $(`[data-panel="${name}"]`, search).setAttribute('aria-expanded', 'true');
  body.hidden = false;
  openName = name;
  if (name === 'date') renderCalendar();
  if (phone.matches) { clearIntroTransforms(); lockScroll(true); }
  if (motion) {
    A.animate(body, phone.matches
      ? { opacity: [0, 1], y: [40, 0], scale: 1, duration: 450, ease: 'outExpo' }
      : { opacity: [0, 1], y: [-12, 0], scale: [0.96, 1], duration: 420, ease: 'outBack(1.6)' });
    A.animate($$('li, .cal-days button, .guest-row', body), {
      opacity: [0, 1], y: [6, 0], duration: 350, delay: A.stagger(18, { start: 60 }), ease: 'outQuad',
    });
  } else {
    body.style.opacity = 1;
  }
}
fields.forEach((f) => f.addEventListener('click', (e) => {
  e.stopPropagation();
  const name = f.dataset.panel;
  openName === name ? closePanels() : openPanel(name);
}));
$$('.panel', search).forEach((p) => p.addEventListener('click', (e) => e.stopPropagation()));
$$('.panel-close', search).forEach((b) => b.addEventListener('click', closePanels));
document.addEventListener('click', closePanels);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanels(); });

function setLabel(name, text) {
  const label = $(`[data-panel="${name}"] .search-label`, search);
  label.textContent = text || label.dataset.default;
  if (motion) A.animate(label, { opacity: [0, 1], y: [8, 0], duration: 350, ease: 'outExpo' });
}

// location
const state = { location: null, date: null, adults: 1, children: 0 };
$$('.panel-location li', search).forEach((li) => {
  const pick = () => {
    state.location = li.textContent;
    $$('.panel-location li', search).forEach((o) => o.classList.toggle('is-selected', o === li));
    setLabel('location', li.textContent);
    closePanels();
  };
  li.addEventListener('click', pick);
  li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
});

// date: a real month calendar, weeks start on Monday
const today = new Date(); today.setHours(0, 0, 0, 0);
let view = new Date(today.getFullYear(), today.getMonth(), 1);
const monthFmt = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
const shortFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });

function renderCalendar() {
  $('.cal-month', search).textContent = monthFmt.format(view);
  $('.cal-prev', search).disabled = view <= new Date(today.getFullYear(), today.getMonth(), 1);
  const lead = (view.getDay() + 6) % 7; // Monday = 0
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = Array(lead).fill(null).concat(Array.from({ length: days }, (_, i) => i + 1));
  while (cells.length % 7) cells.push(null);
  let html = '';
  for (let r = 0; r < cells.length; r += 7) {
    html += '<div>' + cells.slice(r, r + 7).map((d) => {
      if (!d) return '<span class="empty"></span>';
      const date = new Date(view.getFullYear(), view.getMonth(), d);
      const sel = state.date && +state.date === +date ? ' is-selected' : '';
      return `<button type="button" class="${sel.trim()}" data-day="${d}"${date < today ? ' disabled' : ''}>${d}</button>`;
    }).join('') + '</div>';
  }
  $('.cal-days', search).innerHTML = html;
}
$('.cal-days', search).addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-day]');
  if (!btn || btn.disabled) return;
  state.date = new Date(view.getFullYear(), view.getMonth(), Number(btn.dataset.day));
  renderCalendar();
  setLabel('date', shortFmt.format(state.date));
  setTimeout(closePanels, 180);
});
function shiftMonth(step) {
  view = new Date(view.getFullYear(), view.getMonth() + step, 1);
  renderCalendar();
  if (motion) A.animate($$('.cal-days button', search), { opacity: [0, 1], x: [step * 14, 0], duration: 300, delay: A.stagger(8), ease: 'outQuad' });
}
$('.cal-prev', search).addEventListener('click', () => shiftMonth(-1));
$('.cal-next', search).addEventListener('click', () => shiftMonth(1));

// guests
const limits = { adults: [1, 9], children: [0, 9] };
function renderGuests() {
  $$('.guest-row', search).forEach((row) => {
    const key = row.dataset.guest;
    $('output', row).textContent = state[key];
    $('.minus', row).disabled = state[key] <= limits[key][0];
    $('.plus', row).disabled = state[key] >= limits[key][1];
  });
  const total = state.adults + state.children;
  setLabel('guest', `${total} guest${total > 1 ? 's' : ''}`);
}
$$('.guest-row', search).forEach((row) => {
  const key = row.dataset.guest;
  const change = (d) => {
    state[key] = Math.min(limits[key][1], Math.max(limits[key][0], state[key] + d));
    renderGuests();
    if (motion) A.animate($('output', row), { scale: [1.3, 1], duration: 300, ease: 'outBack' });
  };
  $('.minus', row).addEventListener('click', () => change(-1));
  $('.plus', row).addEventListener('click', () => change(1));
});
$$('.guest-row', search).forEach((row) => {
  const key = row.dataset.guest;
  $('.minus', row).disabled = state[key] <= limits[key][0];
});

// search: jump to the matching trip card
search.addEventListener('submit', (e) => {
  e.preventDefault();
  closePanels();
  if (!state.location) { openPanel('location'); return; }
  const card = $(`.card[data-country="${state.location}"]`);
  $('#trip').scrollIntoView({ behavior: 'smooth', block: 'center' });
  const track = $('.trip-track');
  setTimeout(() => {
    track.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: 'smooth' });
    $$('.card').forEach((c) => c.classList.toggle('is-match', c === card));
    if (motion) A.animate(card, { scale: [1, 1.03, 1], duration: 900, ease: 'inOutQuad', delay: 500 });
  }, 700);
});

/* ---------------- Trip cards: drag to scroll ---------------- */
const track = $('.trip-track');
let drag = null;
track.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse') return; // touch scrolls natively
  drag = { x: e.clientX, left: track.scrollLeft, moved: false };
  track.classList.add('is-dragging');
});
addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 4) drag.moved = true;
  track.scrollLeft = drag.left - dx;
});
addEventListener('pointerup', () => {
  if (!drag) return;
  track.classList.remove('is-dragging');
  const moved = drag.moved;
  drag = null;
  if (moved) track.addEventListener('click', (e) => e.preventDefault(), { capture: true, once: true });
});

/* ---------------- Reviews carousel ---------------- */
const persons = $$('.person');
const n = persons.length;
const PITCH = 397; // 326px card + 71px gap, from the Figma strip
let active = persons.findIndex((p) => p.dataset.name === 'Alex');
const nameEl = $('.rev-name');

function offsetOf(i) {
  let d = (i - active) % n;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
}
function layoutReviews(animated) {
  persons.forEach((p, i) => {
    const off = offsetOf(i);
    const prev = Number(p.dataset.off ?? off);
    p.dataset.off = off;
    const x = off * PITCH;
    // an item wrapping from one end to the other jumps instantly, off screen
    if (!animated || Math.abs(off - prev) > 1) {
      p.style.transform = `translateX(${x}px)`;
      if (motion) A.set(p, { x });
    } else {
      tween(p, { x, duration: 700, ease: 'outExpo' });
    }
  });
}
function go(step) {
  active = (active + step + n) % n;
  layoutReviews(true);
  const name = persons[active].dataset.name;
  if (motion) {
    A.animate(nameEl, {
      opacity: [1, 0], y: [0, step * -12], duration: 160, ease: 'inQuad',
      onComplete: () => {
        nameEl.textContent = name;
        A.animate(nameEl, { opacity: [0, 1], y: [step * 12, 0], duration: 420, ease: 'outExpo' });
      },
    });
    A.animate($('img', persons[active]), { scale: [0.8, 1], duration: 600, ease: 'outBack(2)' });
  } else {
    nameEl.textContent = name;
  }
}
layoutReviews(false);
$('.rev-prev').addEventListener('click', () => go(-1));
$('.rev-next').addEventListener('click', () => go(1));

// swipe / drag the reviews strip
const rev = $('.rev');
let swipeX = null;
rev.addEventListener('pointerdown', (e) => { swipeX = e.clientX; });
addEventListener('pointerup', (e) => {
  if (swipeX === null) return;
  const dx = e.clientX - swipeX;
  swipeX = null;
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
});
rev.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') go(1);
  if (e.key === 'ArrowLeft') go(-1);
});

/* ---------------- Subscribe ---------------- */
$('.subscribe').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const btn = $('button', form);
  btn.textContent = 'Thanks!';
  form.reset();
  if (motion) A.animate(btn, { scale: [0.9, 1], duration: 500, ease: 'outBack(2)' });
  setTimeout(() => { btn.textContent = 'Subscribe'; }, 2500);
});
})();
