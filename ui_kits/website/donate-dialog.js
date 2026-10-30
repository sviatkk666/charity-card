/* Вікно оплати без залежності від React: працює одразу після завантаження HTML. */
(function () {
  function dlg() { return document.getElementById('cc-donate'); }
  function open() {
    var d = dlg();
    if (!d || d.open) return;
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }
  function fallbackCopy(text) {
    var t = document.createElement('textarea');
    t.value = text;
    dlg().appendChild(t);
    t.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    t.remove();
    return ok;
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.closest) return;
    if (t.closest('[data-donate]')) { open(); return; }
    var d = dlg();
    if (!d) return;
    if (t === d || t.closest('[data-donate-close]')) { d.close(); return; }
    var c = t.closest('[data-copy]');
    if (!c) return;
    var done = function (ok) {
      c.textContent = ok ? 'Скопійовано' : 'Не вдалося';
      setTimeout(function () { c.textContent = 'Скопіювати'; }, 1800);
    };
    var text = c.getAttribute('data-copy');
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    else done(fallbackCopy(text));
  });
  if (location.hash === '#donate') open();
})();
