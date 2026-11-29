(function () {
  'use strict';
  try {
    var t = localStorage.getItem('arcade-theme');
    if (t === 'midnight' || t === 'dark') {
      document.documentElement.setAttribute('data-theme', t);
      document.documentElement.style.colorScheme = 'dark';
      var themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.setAttribute('content', t === 'midnight' ? '#121a2f' : '#121210');
    }
  } catch (_) { /* storage unavailable */ }
  try {
    if (localStorage.getItem('arcade-lang') === 'fa') {
      document.documentElement.lang = 'fa';
      document.documentElement.dir = 'rtl';
    }
  } catch (_) { /* storage unavailable */ }
})();
