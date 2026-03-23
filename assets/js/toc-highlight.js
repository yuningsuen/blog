(function () {
  var tocLinks = document.querySelectorAll('.toc-nav a');
  if (!tocLinks.length) return;

  var headings = Array.from(
    document.querySelectorAll(
      '.post-content h1[id], .post-content h2[id], .post-content h3[id], .post-content h4[id]'
    )
  );
  if (!headings.length) return;

  var activeId = headings[0] ? headings[0].id : null;

  function updateActive() {
    tocLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === '#' + activeId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          activeId = entry.target.id;
        }
      });
      updateActive();
    },
    {
      rootMargin: '-8% 0px -80% 0px',
      threshold: 0,
    }
  );

  headings.forEach(function (h) {
    observer.observe(h);
  });

  updateActive();
})();
