// DayLink shared behavior: mobile menu + article copy-link button.
(function () {
  var b = document.getElementById('menuBtn'), m = document.getElementById('mobileMenu');
  if (b && m) {
    b.addEventListener('click', function () {
      var open = m.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    m.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        m.classList.remove('open');
        b.setAttribute('aria-expanded', 'false');
        b.setAttribute('aria-label', 'Open menu');
      }
    });
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    var btn = t && t.closest ? t.closest('.copybtn') : null;
    if (!btn) return;
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
    btn.style.background = 'var(--gold-tint)';
    setTimeout(function () { btn.style.background = ''; }, 1600);
  });
})();
