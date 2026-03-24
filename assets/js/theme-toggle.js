(function () {
  var toggle = document.getElementById('theme-toggle');
  var switchEl = document.getElementById('theme-toggle-switch');
  var html = document.documentElement;

  function updateSwitch(theme) {
    if (!switchEl) return;
    switchEl.textContent = theme === 'dark' ? '☀ [──●] ☽' : '☀ [●──] ☽';
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateSwitch(theme);
    window.dispatchEvent(new CustomEvent('giscus-set-theme', { detail: theme }));
  }

  // Sync display with current theme on page load
  updateSwitch(html.getAttribute('data-theme') || 'dark');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = html.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
})();
