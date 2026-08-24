// Minimal: highlight the current page in the nav.
// Add more only when you actually need it.
(function () {
  var path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav nav a').forEach(function (a) {
    var href = a.getAttribute('href').split('#')[0].split('/').pop();
    if (href === path) a.classList.add('active');
  });
})();
