// Hero search: Location / Date / Guest dropdowns (full-screen pages on phones) and the search button.
(() => {
  const { A, motion, $, $$, tween, clearIntroTransforms, phone, lockScroll } = window.App;

  const search = $('.search');
  const state = { location: null, date: null, adults: 1, children: 0 };
  let openName = null;

  /* ---------- open / close ---------- */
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
  $$('.search-field', search).forEach((f) => f.addEventListener('click', (e) => {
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

  /* ---------- location ---------- */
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

  /* ---------- date: a real month calendar, weeks start on Monday ---------- */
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
        const sel = state.date && +state.date === +date ? 'is-selected' : '';
        return `<button type="button" class="${sel}" data-day="${d}"${date < today ? ' disabled' : ''}>${d}</button>`;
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

  /* ---------- guests ---------- */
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

  /* ---------- search button: jump to the matching trip card ---------- */
  search.addEventListener('submit', (e) => {
    e.preventDefault();
    closePanels();
    if (!state.location) { openPanel('location'); return; }
    const card = $(`.card[data-country="${state.location}"]`);
    const track = $('.trip-track');
    $('#trip').scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      track.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: 'smooth' });
      $$('.card').forEach((c) => c.classList.toggle('is-match', c === card));
      if (motion) A.animate(card, { scale: [1, 1.03, 1], duration: 900, ease: 'inOutQuad', delay: 500 });
    }, 700);
  });
})();
