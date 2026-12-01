// Trip cards: drag the track sideways with the mouse (touch and trackpads scroll natively).
(() => {
  const { $ } = window.App;

  const track = $('.trip-track');
  let drag = null;

  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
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
    // a drag must not also "click" the Book Now link under the pointer
    if (moved) track.addEventListener('click', (e) => e.preventDefault(), { capture: true, once: true });
  });
})();
