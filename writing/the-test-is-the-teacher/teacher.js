/* The Test Is the Teacher (Harmonized Edition): progressive enhancement script.
   Zero dependencies, zero external requests, zero requestAnimationFrame loops.
   The page is 100% complete without this script. With it:
   1. Folds the source list behind a button so the page ends cleanly (opens on hash/click/print);
   2. Opens inline click-to-peek citation drawers for each note numeral;
   3. Runs subtle CSS dash flow on the hero practice SVG only while visible in the viewport. */
(function () {
  'use strict';
  var D = document;

  /* ---------------------------------------------------------------- 1. source list fold */
  var section = D.getElementById('sources');
  var list = D.getElementById('src-list');
  var button = null;

  function setSources(open) {
    if (!button) return;
    list.hidden = !open;
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.textContent = open ? 'Hide the sources' : 'Show all ' + list.children.length + ' sources';
  }
  function hashIsSource() { return /^#(sources|src-\d+)$/.test(location.hash); }
  function showTarget() {
    if (!hashIsSource()) return;
    setSources(true);
    var target = D.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  if (section && list && !section.hasAttribute('data-open')) {
    button = D.createElement('button');
    button.type = 'button';
    button.className = 'tt-src-toggle';
    button.setAttribute('aria-controls', 'src-list');
    list.parentNode.insertBefore(button, list);
    setSources(hashIsSource());
    button.addEventListener('click', function () { setSources(list.hidden); });
    D.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href="#sources"]') : null;
      if (a) setSources(true);
    }, true);
    window.addEventListener('hashchange', showTarget);
    window.addEventListener('load', showTarget);
  }

  /* ---------------------------------------------------------------- 2. viewport-gated hero SVG pulse */
  var loopWrap = D.querySelector('[data-loop-svg]');
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (loopWrap && !rm && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        loopWrap.classList.toggle('in-view', entry.isIntersecting);
      });
    }, { threshold: 0.15 });
    io.observe(loopWrap);
  }

  /* ---------------------------------------------------------------- 3. inline citation drawers */
  var notes = D.querySelectorAll('a.cite[href^="#src-"]');
  if (!notes.length) return;

  var openNote = null;
  var openDrawer = null;

  function say(msg) {
    var live = D.getElementById('live');
    if (!live) return;
    live.textContent = '';
    setTimeout(function () { live.textContent = msg; }, 50);
  }

  function close(restoreFocus) {
    if (openNote) {
      openNote.setAttribute('aria-expanded', 'false');
      if (restoreFocus) openNote.focus();
    }
    if (openDrawer && openDrawer.parentNode) openDrawer.parentNode.removeChild(openDrawer);
    openNote = null;
    openDrawer = null;
  }

  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }

  function build(n, src) {
    var drawer = D.createElement('aside');
    drawer.className = 'cite-drawer tt-drawer';
    drawer.setAttribute('role', 'note');
    drawer.setAttribute('aria-label', 'Source ' + n);

    var top = D.createElement('div');
    top.className = 'cite-drawer-top';
    var body = D.createElement('div');

    var k = D.createElement('p');
    k.className = 'cite-drawer-k';
    k.textContent = 'Source ' + n + ' · ' + txt(src.querySelector('.tt-src-k'));
    var t = D.createElement('p');
    t.className = 'cite-drawer-t';
    t.textContent = txt(src.querySelector('.tt-src-t'));
    var s = D.createElement('p');
    s.className = 'cite-drawer-s';
    s.textContent = txt(src.querySelector('.tt-src-s'));
    var links = D.createElement('p');
    links.className = 'cite-drawer-links';
    Array.prototype.forEach.call(src.querySelectorAll('.tt-src-l a:not(.back)'), function (a) {
      var c = D.createElement('a');
      c.href = a.href;
      c.rel = 'noopener';
      c.target = '_blank';
      c.textContent = a.textContent;
      links.appendChild(c);
    });
    var all = D.createElement('a');
    all.href = '#sources';
    all.textContent = 'All sources';
    all.addEventListener('click', function () { close(false); });
    links.appendChild(all);

    body.appendChild(k); body.appendChild(t); body.appendChild(s); body.appendChild(links);

    var x = D.createElement('button');
    x.type = 'button';
    x.className = 'cite-close';
    x.setAttribute('aria-label', 'Close source note');
    x.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    x.addEventListener('click', function () { close(true); });

    top.appendChild(body); top.appendChild(x);
    drawer.appendChild(top);
    return drawer;
  }

  function toggle(a, e) {
    var id = a.getAttribute('href').slice(1);
    var src = D.getElementById(id);
    if (!src) return;
    e.preventDefault();
    if (openNote === a) { close(false); return; }
    close(false);
    var n = txt(a);
    var drawer = build(n, src);
    var fig = a.closest('figure');
    var li = a.closest('li');
    var host = fig || a.closest('p, .es-clause') || a.parentElement;
    if (!fig && li) li.appendChild(drawer);
    else host.insertAdjacentElement('afterend', drawer);
    a.setAttribute('aria-expanded', 'true');
    openNote = a;
    openDrawer = drawer;
    say('Opened source ' + n + ': ' + txt(src.querySelector('.tt-src-t')));
  }

  Array.prototype.forEach.call(notes, function (a) {
    a.setAttribute('role', 'button');
    a.setAttribute('aria-expanded', 'false');
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      toggle(a, e);
    });
    a.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Spacebar') toggle(a, e);
    });
  });

  D.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openDrawer) close(true);
  });
})();
