// "Our Happy Clients": looping reviews carousel (arrows, swipe, keyboard arrows).
(() => {
  const { A, motion, $, $$, tween } = window.App;

  const persons = $$('.person');
  const n = persons.length;
  const PITCH = 397; // 326px card + 71px gap, from the Figma strip
  const nameEl = $('.rev-name');
  let active = persons.findIndex((p) => p.dataset.name === 'Alex');

  // position of card i relative to the active one, wrapped into -n/2..n/2
  function offsetOf(i) {
    let d = (i - active) % n;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  }
  function layout(animated) {
    persons.forEach((p, i) => {
      const off = offsetOf(i);
      const prev = Number(p.dataset.off ?? off);
      p.dataset.off = off;
      // an item wrapping from one end to the other jumps instantly, off screen
      const jump = !animated || Math.abs(off - prev) > 1;
      tween(p, { x: off * PITCH, duration: jump ? 0 : 700, ease: 'outExpo' });
    });
  }
  function go(step) {
    active = (active + step + n) % n;
    layout(true);
    const name = persons[active].dataset.name;
    if (!motion) { nameEl.textContent = name; return; }
    A.animate(nameEl, {
      opacity: [1, 0], y: [0, step * -12], duration: 160, ease: 'inQuad',
      onComplete: () => {
        nameEl.textContent = name;
        A.animate(nameEl, { opacity: [0, 1], y: [step * 12, 0], duration: 420, ease: 'outExpo' });
      },
    });
    A.animate($('img', persons[active]), { scale: [0.8, 1], duration: 600, ease: 'outBack(2)' });
  }

  layout(false);
  $('.rev-prev').addEventListener('click', () => go(-1));
  $('.rev-next').addEventListener('click', () => go(1));

  // swipe / drag the strip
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
})();
