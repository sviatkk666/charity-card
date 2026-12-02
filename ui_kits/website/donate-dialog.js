/* Вікно оплати без залежності від React: працює одразу після завантаження HTML.
   Посилання: #donate — вкладка за замовчуванням; #donate-uah / #donate-usd / #donate-eur —
   вікно відкривається одразу на потрібній валюті (на ці посилання ведуть QR у вкладках USD / EUR). */
(function () {
  function dlg() { return document.getElementById('cc-donate'); }
  function open() {
    var d = dlg();
    if (!d || d.open) return;
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }
  /* Вкладки валют: UAH / USD / EUR */
  function select(cur) {
    var d = dlg();
    if (!d || !d.querySelector('[data-tab="' + cur + '"]')) return;
    d.querySelectorAll('[data-tab]').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-tab') === cur ? 'true' : 'false');
    });
    d.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== cur; });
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
    var tab = t.closest('[data-tab]');
    if (tab) {
      var cur = tab.getAttribute('data-tab');
      select(cur);
      /* Адреса відповідає відкритій вкладці: посиланням можна поділитися */
      if (history.replaceState) history.replaceState(null, '', '#donate-' + cur);
      return;
    }
    var c = t.closest('[data-copy]');
    if (!c) return;
    var done = function (ok) {
      c.textContent = d.getAttribute(ok ? 'data-copied' : 'data-copy-failed');
      setTimeout(function () { c.textContent = d.getAttribute('data-copy-label'); }, 1800);
    };
    var text = c.getAttribute('data-copy');
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    else done(fallbackCopy(text));
  });
  function fromHash() {
    var m = /^#donate(?:-(uah|usd|eur))?$/.exec(location.hash);
    if (!m) return;
    if (m[1]) select(m[1]);
    open();
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
