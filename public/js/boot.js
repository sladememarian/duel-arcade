(function () {
  'use strict';
  try {
    var t = localStorage.getItem('arcade-theme');
    var theme = t === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme === 'light' ? 'light' : 'dark';
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#eef5fc' : '#06101d');
  } catch (_) { /* storage unavailable */ }
  try {
    if (localStorage.getItem('arcade-lang') === 'fa') {
      document.documentElement.lang = 'fa';
      document.documentElement.dir = 'rtl';
    }
  } catch (_) { /* storage unavailable */ }
})();
