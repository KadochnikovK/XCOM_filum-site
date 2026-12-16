

(function () {
  'use strict';

  var modal = document.getElementById('fz-modal');
  if (modal) {
    var openers = document.querySelectorAll('.fz-modal-open');
    var closers = modal.querySelectorAll('[data-modal-close]');

    var open = function () {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    var close = function () {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    openers.forEach(function (btn) {
      btn.addEventListener('click', open);
    });

    closers.forEach(function (el) {
      el.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  var catButtons = document.querySelectorAll('[data-fz-cat]');
  var catPanels = document.querySelectorAll('[data-fz-panel]');

  catButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-fz-cat');

      catButtons.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-fz-cat') === id);
      });

      catPanels.forEach(function (panel) {
        panel.classList.toggle('is-active', panel.getAttribute('data-fz-panel') === id);
      });

      var tabs = btn.closest('.fz-tabs');
      if (tabs) {
        var left = btn.offsetLeft - (tabs.clientWidth - btn.offsetWidth) / 2;
        tabs.scrollLeft = Math.max(0, left);
      }
    });
  });
})();
