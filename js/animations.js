// Hero intro, hero parallax and reveal-on-scroll animations.
(() => {
  const { A, motion, $, $$, clearIntroTransforms } = window.App;

  // split the hero title into words so they can rise one by one
  const title = $('.hero-title');
  title.innerHTML = title.textContent.trim().split(' ')
    .map((w) => `<span class="word">${w}</span>`).join(' ');

  if (!motion) return;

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
  const heroBg = $('.hero-bg');
  addEventListener('scroll', () => {
    heroBg.style.translate = `0 ${Math.min(scrollY, 982) * 0.3}px`;
  }, { passive: true });

  // count the About stats up from 0
  function countUp(el) {
    const obj = { v: 0 };
    A.animate(obj, {
      v: Number(el.dataset.count), duration: 1800, ease: 'outExpo',
      onUpdate: () => { el.textContent = Math.round(obj.v); },
    });
  }

  // fade + rise every [data-reveal] block as it enters the screen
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
})();
