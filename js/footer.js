// Footer subscribe form: no backend, so it only thanks the visitor and clears the field.
(() => {
  const { A, motion, $ } = window.App;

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
