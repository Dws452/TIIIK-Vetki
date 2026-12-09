// Мелкие эффекты для вида: появление блоков, блик за курсором, полоска прокрутки.
// Логики приложения здесь нет.
(function () {
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // появление блоков при прокрутке
  var blocks = document.querySelectorAll('.reveal');
  if (calm || !('IntersectionObserver' in window)) {
    for (var i = 0; i < blocks.length; i++) blocks[i].classList.add('is-in');
  } else {
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          watcher.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    for (var j = 0; j < blocks.length; j++) watcher.observe(blocks[j]);
  }

  // блик внутри карточек ходит за курсором
  var cards = document.querySelectorAll('.info-card, .tik-panel, .tik-form');
  Array.prototype.forEach.call(cards, function (card) {
    card.addEventListener('pointermove', function (event) {
      var box = card.getBoundingClientRect();
      card.style.setProperty('--mx', (event.clientX - box.left) + 'px');
      card.style.setProperty('--my', (event.clientY - box.top) + 'px');
    });
  });

  // полоска прогресса прокрутки
  var bar = document.querySelector('.scrollbar-progress i');
  if (bar) {
    var paint = function () {
      var page = document.documentElement;
      var free = page.scrollHeight - page.clientHeight;
      bar.style.transform = 'scaleX(' + (free > 0 ? page.scrollTop / free : 0) + ')';
    };
    window.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);
    paint();
  }
})();
