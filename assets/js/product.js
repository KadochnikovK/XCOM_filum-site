

document.querySelectorAll('.product-gallery').forEach(function (gallery) {
  var main = gallery.querySelector('.product-gallery__main img');
  var thumbs = gallery.querySelectorAll('.product-gallery__thumb');

  if (!main || !thumbs.length) return;

  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      if (thumb.classList.contains('is-active')) return;

      var img = thumb.querySelector('img');
      if (img) {
        main.src = img.dataset.full || img.src;
        if (img.alt) main.alt = img.alt;
      }

      thumbs.forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-current', 'false');
      });
      thumb.classList.add('is-active');
      thumb.setAttribute('aria-current', 'true');
    });
  });
});

(function () {
  var crumbs = document.querySelectorAll('.breadcrumbs [data-mobile]');
  if (!crumbs.length) return;

  var mq = window.matchMedia('(min-width: 1200px)');
  var setText = function () {
    crumbs.forEach(function (el) {
      if (!el.dataset.desktop) el.dataset.desktop = el.textContent;
      el.textContent = mq.matches ? el.dataset.desktop : el.dataset.mobile;
    });
  };
  setText();
  if (mq.addEventListener) mq.addEventListener('change', setText);
})();
