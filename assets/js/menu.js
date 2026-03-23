(function () {
  var hamburger = document.getElementById('hamburger');
  var menu = document.querySelector('.sidebar__menu');

  if (!hamburger || !menu) return;

  hamburger.addEventListener('click', function (e) {
    e.stopPropagation();
    menu.classList.toggle('open');
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.sidebar')) {
      menu.classList.remove('open');
    }
  });
})();
