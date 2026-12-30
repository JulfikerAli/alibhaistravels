// Opens a country's photos full screen, one at a time, like an Instagram story.
(function () {
  var links = document.querySelectorAll('.highlights a[data-photos]');
  if (!links.length || !window.HTMLDialogElement) return;
  var box = document.createElement('dialog');
  box.className = 'viewer';
  box.innerHTML = '<figure><header><div class="bars"></div><div><strong></strong><button class="close" type="button">Close</button></div></header>' +
    '<img alt=""><button class="prev" type="button" aria-label="Previous photo"></button><button class="next" type="button" aria-label="Next photo"></button></figure>';
  document.body.appendChild(box);
  var img = box.querySelector('figure img'), bars = box.querySelector('.bars'), name = box.querySelector('strong');
  var photos = [], at = 0;
  function show(n) {
    if (n >= photos.length) { box.close(); return; }
    at = Math.max(n, 0);
    img.src = photos[at];
    img.alt = name.textContent + ', photo ' + (at + 1) + ' of ' + photos.length;
    bars.replaceChildren.apply(bars, photos.map(function (_, i) {
      var b = document.createElement('i'); if (i <= at) b.className = 'seen'; return b;
    }));
    if (photos[at + 1]) new Image().src = photos[at + 1];
  }
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      photos = a.dataset.photos.split('|').filter(Boolean);
      name.textContent = a.dataset.name;
      show(0); box.showModal();
    });
  });
  box.querySelector('.close').addEventListener('click', function () { box.close(); });
  box.querySelector('.prev').addEventListener('click', function () { show(at - 1); });
  box.querySelector('.next').addEventListener('click', function () { show(at + 1); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
})();
