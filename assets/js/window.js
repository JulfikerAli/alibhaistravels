// The view moves past the window as the reader scrolls.
(function () {
  var hero = document.querySelector('.hero');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var waiting = false;
  function move() {
    waiting = false;
    var y = Math.min(window.scrollY, hero.offsetHeight + 200);
    hero.style.setProperty('--y', y);
  }
  addEventListener('scroll', function () {
    if (!waiting) { waiting = true; requestAnimationFrame(move); }
  }, { passive: true });
  move();
})();
