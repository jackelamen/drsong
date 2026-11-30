(function () {
  'use strict';

  // ---------- Back-to-top button ----------
  var top = document.querySelector('.quick-top');
  if (top) {
    var onScroll = function () { top.classList.toggle('show', window.scrollY > 400); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  // ---------- Photo slider (병원 둘러보기) ----------
  document.querySelectorAll('[data-slider]').forEach(function (slider) {
    var track = slider.querySelector('.slider-track');
    var slides = track.children;
    var dots = slider.querySelector('.slider-dots');
    var index = 0;

    function go(n) {
      index = (n + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-100 * index) + '%)';
      Array.prototype.forEach.call(dots.children, function (d, k) { d.setAttribute('aria-selected', String(k === index)); });
      // load the next image ahead of time
      var next = slides[(index + 1) % slides.length].querySelector('img');
      if (next) next.loading = 'eager';
    }

    for (var i = 0; i < slides.length; i++) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', (i + 1) + '번째 사진');
      dot.addEventListener('click', go.bind(null, i));
      dots.appendChild(dot);
    }
    slider.querySelector('.prev').addEventListener('click', function () { go(index - 1); });
    slider.querySelector('.next').addEventListener('click', function () { go(index + 1); });

    // swipe on touch screens
    var startX = null;
    slider.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
    go(0);
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
