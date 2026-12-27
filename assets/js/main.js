// Views on the home page, picked by the URL hash:
//   #about            intro
//   #2026-12          a month, all sections
//   #2026-12/movies   a month, one section
//   #movies           one section, all time
(function () {
  // Clicking the little arrow next to a section opens/closes its list of entries
  // (clicking the section name itself goes to the section page).
  document.querySelectorAll('.section-item .caret').forEach(function (c) {
    c.addEventListener('click', function (e) {
      e.preventDefault();
      var d = c.closest('details'); d.open = !d.open;
    });
  });
  document.querySelectorAll('.section-item > summary > .nav-link').forEach(function (a) {
    a.addEventListener('click', function () { a.closest('details').open = true; });
  });

  var views = document.querySelectorAll('.view');
  if (!views.length) return; // individual post pages

  function show() {
    var hash = decodeURIComponent(location.hash.slice(1)) || 'about';
    var parts = hash.split('/');
    var target = document.getElementById(parts[0]);
    if (!target || !target.classList.contains('view')) { target = document.getElementById('about'); parts = ['about']; }
    var filter = target.classList.contains('month') ? (parts[1] || '') : '';

    views.forEach(function (v) { v.hidden = v !== target; });

    target.querySelectorAll('.group').forEach(function (g) {
      g.hidden = filter && g.dataset.section !== filter;
    });
    target.querySelectorAll('.chip').forEach(function (c) {
      c.classList.toggle('active', c.dataset.filter === filter);
    });

    var current = filter ? target.id + '/' + filter : target.id;
    document.querySelectorAll('.nav-link').forEach(function (a) {
      a.classList.toggle('active', a.dataset.view === current);
    });
    document.querySelectorAll('.month-item').forEach(function (li) {
      li.classList.toggle('open', li.dataset.month === target.id);
    });

    document.body.classList.remove('nav-open');
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', show);
  show();
})();
