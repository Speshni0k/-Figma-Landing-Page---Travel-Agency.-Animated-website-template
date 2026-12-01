// Menu: the sliding pill under the hovered / in-view link, and the phone burger menu.
(() => {
  const { A, motion, $, $$, tween, clearIntroTransforms, phone, lockScroll } = window.App;

  const nav = $('.nav');
  const pill = $('.nav-pill');
  const links = $$('.nav a');
  let activeLink = null;

  /* ---------- pill ---------- */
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

  /* ---------- phone: burger + full-screen overlay ---------- */
  const burger = $('.burger');
  const closeBtn = $('.nav-close');
  const isOpen = () => nav.classList.contains('is-open');

  function toggleMenu(open) {
    clearIntroTransforms();
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    lockScroll(open);
    if (!open) return;
    if (motion) {
      A.animate(nav, { opacity: [0, 1], duration: 300, ease: 'outQuad' });
      A.animate([closeBtn, ...links], { opacity: [0, 1], y: [24, 0], duration: 500, delay: A.stagger(60, { start: 80 }), ease: 'outExpo' });
    }
    closeBtn.focus();
  }
  burger.addEventListener('click', () => toggleMenu(true));
  closeBtn.addEventListener('click', () => { toggleMenu(false); burger.focus(); });
  links.forEach((l) => l.addEventListener('click', () => { if (isOpen()) toggleMenu(false); }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) toggleMenu(false); });
  phone.addEventListener('change', () => { if (!phone.matches && isOpen()) toggleMenu(false); });
})();
