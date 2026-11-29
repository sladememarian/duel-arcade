(function () {
  'use strict';
  try {
    var t = localStorage.getItem('arcade-theme');
    var theme = (t === 'default' || t === 'dark') ? t : 'midnight';
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (theme === 'default') {
      document.documentElement.setAttribute('data-theme', 'default');
      document.documentElement.style.colorScheme = 'light';
      if (themeMeta) themeMeta.setAttribute('content', '#f2eee5');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.style.colorScheme = 'dark';
      if (themeMeta) themeMeta.setAttribute('content', theme === 'midnight' ? '#071427' : '#121210');
    }
  } catch (_) { /* storage unavailable */ }
  try {
    if (localStorage.getItem('arcade-lang') === 'fa') {
      document.documentElement.lang = 'fa';
      document.documentElement.dir = 'rtl';
    }
  } catch (_) { /* storage unavailable */ }
})();
