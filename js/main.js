// Nauči Dizajn – webinar landing
// 1) Odbrojavanje do početka webinara
// 2) Iskačuća forma za prijavu

(function () {
  'use strict';

  // ---------- 0. Visina trake na vrhu (da Nikola stoji tačno na dnu prvog ekrana) ----------
  var bar = document.querySelector('.problem-bar');
  var hero = document.querySelector('.hero');
  function setBar() { if (bar && hero) hero.style.setProperty('--bar-h', bar.offsetHeight + 'px'); }
  setBar();
  window.addEventListener('resize', setBar);

  // ---------- 1. Odbrojavanje ----------
  // Početak webinara: petak, 11. decembar 2026. u 19:00 po beogradskom vremenu (CET, UTC+1)
  var START = new Date('2026-12-11T19:00:00+01:00').getTime();
  var cells = {
    d: document.querySelector('[data-cd="d"]'),
    h: document.querySelector('[data-cd="h"]'),
    m: document.querySelector('[data-cd="m"]'),
    s: document.querySelector('[data-cd="s"]')
  };
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick() {
    var left = Math.max(0, Math.floor((START - Date.now()) / 1000));
    var d = Math.floor(left / 86400); left -= d * 86400;
    var h = Math.floor(left / 3600); left -= h * 3600;
    var m = Math.floor(left / 60); left -= m * 60;
    if (cells.d) cells.d.textContent = pad(d);
    if (cells.h) cells.h.textContent = pad(h);
    if (cells.m) cells.m.textContent = pad(m);
    if (cells.s) cells.s.textContent = pad(left);
  }
  tick();
  setInterval(tick, 1000);

  // ---------- 2. Iskačuća forma ----------
  var modal = document.getElementById('prijava');
  var form = document.getElementById('prijava-forma');
  var lastFocus = null;

  function openForm(e) {
    if (e) e.preventDefault();
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    var first = modal.querySelector('input');
    if (first) setTimeout(function () { first.focus(); }, 50);
  }
  function closeForm() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('.js-open-form, a[href="#prijava"]').forEach(function (el) {
    el.addEventListener('click', openForm);
  });
  document.querySelectorAll('.js-close-form').forEach(function (el) {
    el.addEventListener('click', closeForm);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeForm();
  });

  // Dok forma nema pravu adresu (action="#"), prijava se ne šalje nigde,
  // samo se prikazuje poruka. Upiši action URL iz email servisa u index.html.
  form.addEventListener('submit', function (e) {
    var action = form.getAttribute('action');
    if (!action || action === '#') {
      e.preventDefault();
      console.warn('Forma još nije povezana sa email servisom: upiši action URL u index.html.');
      var name = (form.elements.ime.value || '').trim().split(' ')[0];
      form.innerHTML =
        '<button type="button" class="modal__close js-close-form" aria-label="Zatvori">' +
        '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
        '<div class="modal__head"><span class="eyebrow">Mesto je sačuvano</span>' +
        '<h2>Vidimo se u petak' + (name ? ', ' + name.replace(/[<>&"]/g, '') : '') + '!</h2></div>' +
        '<p class="modal__success">Link za Zoom stiže ti na email. Proveri i Promocije ili Spam ako ga ne vidiš za par minuta.</p>';
      form.querySelector('.js-close-form').addEventListener('click', closeForm);
    }
  });
})();
