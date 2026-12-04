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
    var a = t && t.closest ? t.closest('[data-share]') : null;
    if (!a) return;
    var url = window.location.origin + window.location.pathname;
    var title = document.title;
    var kind = a.getAttribute('data-share');
    var label = kind === 'x' ? 'X' : kind.charAt(0).toUpperCase() + kind.slice(1);
    if (window.gtag) window.gtag('event', 'share', { method: label, content_type: 'page', item_id: window.location.pathname });
    var target = null;
    if (kind === 'facebook') target = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    else if (kind === 'x') target = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title);
    else if (kind === 'reddit') target = 'https://www.reddit.com/submit?url=' + encodeURIComponent(url) + '&title=' + encodeURIComponent(title);
    else if (kind === 'whatsapp') target = 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url);
    else if (kind === 'email') target = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url);
    if (!target) return;
    e.preventDefault();
    if (kind === 'email') { window.location.href = target; return; }
    window.open(target, '_blank', 'noopener,width=640,height=560');
  });
  document.addEventListener('click', function (e) {
    var t = e.target;
    var btn = t && t.closest ? t.closest('.copybtn') : null;
    if (!btn) return;
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
    if (btn.closest && btn.closest('.share') && window.gtag) window.gtag('event', 'share', { method: 'Copy link', content_type: 'page', item_id: window.location.pathname });
    btn.style.background = 'var(--gold-tint)';
    setTimeout(function () { btn.style.background = ''; }, 1600);
  });
})();
