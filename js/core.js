// Shared helpers for the other scripts, exposed as window.App.
// Plain <script> files (not ES modules) so index.html also works when opened straight from disk.
// Anime.js v4 comes from a CDN <script>; if it fails to load, the page still works, only without motion.
(() => {
  const A = window.anime || null;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = Boolean(A) && !reduceMotion;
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

  // A transform on .menu/.search would trap their full-screen (position: fixed) overlays on phones.
  function clearIntroTransforms() {
    $('.menu').style.transform = '';
    $('.search').style.transform = '';
  }

  const phone = matchMedia('(max-width: 767px)');
  const lockScroll = (on) => document.documentElement.classList.toggle('no-scroll', on);

  window.App = { A, motion, $, $$, tween, clearIntroTransforms, phone, lockScroll };
})();
