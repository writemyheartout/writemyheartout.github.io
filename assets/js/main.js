// Shows the About section or a single month based on the URL hash (#about, #2026-12).
(function () {
  var views = document.querySelectorAll('.view');
  if (!views.length) return; // individual post pages

  function show() {
    var id = location.hash.slice(1) || 'about';
    var target = document.getElementById(id);
    if (!target || !target.classList.contains('view')) target = document.getElementById('about');
    views.forEach(function (v) { v.hidden = v !== target; });
    document.querySelectorAll('.month-link').forEach(function (a) {
      a.classList.toggle('active', a.dataset.month === target.id);
    });
    document.body.classList.remove('nav-open');
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', show);
  show();
})();
