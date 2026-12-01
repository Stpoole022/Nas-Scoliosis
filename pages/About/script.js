(function () {
  var root = document.documentElement;
  var btn = document.getElementById('mode');
  var mq = window.matchMedia('(prefers-color-scheme: dark)');

  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : mq.matches;
  }

  function sync() {
    if (btn) btn.textContent = isDark() ? 'Light mode' : 'Dark mode';
  }

  try {
    var saved = localStorage.getItem('theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}

  if (btn) {
    btn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      sync();
    });
  }

  if (mq.addEventListener) mq.addEventListener('change', sync);
  sync();
})();