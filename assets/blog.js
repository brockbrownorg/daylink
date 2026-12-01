// DayLink blog index: topic and tag filters.
// Topics live in a single scrollable rail. Tags live in a collapsible
// panel and only the most used tags get a chip; a ?tag= link still
// filters for the rest, with the name humanized from the slug.
// Filter names are read from the chips themselves, so this file never
// changes when articles, topics, or tags change.
(function () {
  var topic = 'all', tag = 'all';
  var names = { topic: {}, tag: {} };
  document.querySelectorAll('.chip[data-kind]').forEach(function (ch) {
    names[ch.getAttribute('data-kind')][ch.getAttribute('data-value')] = ch.textContent.trim();
  });
  var cards = [].slice.call(document.querySelectorAll('#allCards .card'));
  var flagSection = document.getElementById('flagSection');
  var gridHeading = document.getElementById('gridHeading');
  var filterStatus = document.getElementById('filterStatus');
  var clearRow = document.getElementById('clearRow');
  var emptyMsg = document.getElementById('emptyMsg');
  var tagToggle = document.getElementById('tagToggle');
  var tagPanel = document.getElementById('tagPanel');
  var tagActive = document.getElementById('tagActive');

  function humanize(slug) {
    return slug.split('-').map(function (w) {
      return w === '3' ? '3' : w.charAt(0).toUpperCase() + w.slice(1);
    }).join(' ');
  }
  function openPanel() {
    tagPanel.hidden = false;
    tagToggle.setAttribute('aria-expanded', 'true');
  }
  function closePanel() {
    tagPanel.hidden = true;
    tagToggle.setAttribute('aria-expanded', 'false');
  }
  function setTagLabel() {
    if (tag !== 'all') {
      tagActive.textContent = ': ' + (names.tag[tag] || humanize(tag));
      tagToggle.classList.add('on');
    } else {
      tagActive.textContent = '';
      tagToggle.classList.remove('on');
    }
  }
  tagToggle.addEventListener('click', function () {
    if (tagPanel.hidden) openPanel(); else closePanel();
  });

  function apply(scroll) {
    var n = 0;
    cards.forEach(function (c) {
      var okT = topic === 'all' || c.getAttribute('data-topic') === topic;
      var okG = tag === 'all' || (' ' + c.getAttribute('data-tags') + ' ').indexOf(' ' + tag + ' ') >= 0;
      var show = okT && okG;
      c.style.display = show ? '' : 'none';
      if (show) n++;
    });
    var filtered = topic !== 'all' || tag !== 'all';
    flagSection.style.display = filtered ? 'none' : '';
    clearRow.classList.toggle('is-hidden', !filtered);
    if (filtered) {
      var parts = [];
      if (topic !== 'all') parts.push(names.topic[topic] || topic);
      if (tag !== 'all') parts.push('tagged ' + (names.tag[tag] || humanize(tag)));
      gridHeading.textContent = parts.join(', ');
      filterStatus.textContent = 'Showing ' + n + (n === 1 ? ' article' : ' articles') + '. Clear the filters to see everything again.';
    } else {
      gridHeading.textContent = 'More from the blog';
      filterStatus.textContent = 'Showing all 50 articles. Pick a topic or a tag above to narrow the list.';
    }
    emptyMsg.style.display = n ? 'none' : 'block';
    if (scroll) {
      var y = gridHeading.getBoundingClientRect().top + window.pageYOffset - 150;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  function setChip(kind, value) {
    document.querySelectorAll('.chip[data-kind="' + kind + '"]').forEach(function (x) {
      x.classList.toggle('on', x.getAttribute('data-value') === value);
    });
    if (kind === 'topic') topic = value; else { tag = value; setTagLabel(); }
  }

  document.querySelectorAll('.chip[data-kind]').forEach(function (ch) {
    ch.addEventListener('click', function () {
      var kind = ch.getAttribute('data-kind');
      var value = ch.getAttribute('data-value');
      var current = kind === 'topic' ? topic : tag;
      if (value === current && value !== 'all') value = 'all';
      setChip(kind, value);
      if (kind === 'tag') closePanel();
      apply(true);
    });
  });
  document.getElementById('clearFilters').addEventListener('click', function () {
    setChip('topic', 'all'); setChip('tag', 'all'); apply(true);
  });

  var q = new URLSearchParams(window.location.search).get('tag');
  if (q) {
    if (document.querySelector('.chip[data-kind="tag"][data-value="' + q + '"]')) {
      setChip('tag', q);
      openPanel();
    } else {
      tag = q;
      names.tag[q] = humanize(q);
      setTagLabel();
    }
  }
  apply(false);
})();
