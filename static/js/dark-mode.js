(function () {
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  var root = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function current() {
    return root.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light');
  }
  function sync() {
    var icon = btn.querySelector('i');
    var dark = current() === 'dark';
    icon.className = dark ? 'fas fa-sun' : 'fas fa-moon';
    btn.setAttribute('aria-pressed', dark);
  }
  btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme-pref', next); } catch (e) {}
    sync();
  });
  mq.addEventListener('change', sync);
  sync();
})();
