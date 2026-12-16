

document.querySelectorAll('.tabs').forEach(function (tabs) {
  var buttons = tabs.querySelectorAll('.tabs__button');
  var panels = tabs.querySelectorAll('.tabs__panel');

  function activate(id) {
    buttons.forEach(function (button) {
      var isActive = button.dataset.tab === id;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    panels.forEach(function (panel) {
      panel.classList.toggle('is-active', panel.dataset.panel === id);
      panel.hidden = panel.dataset.panel !== id;
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      activate(button.dataset.tab);
    });

    button.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      var list = Array.prototype.slice.call(buttons);
      var index = list.indexOf(button);
      var next = event.key === 'ArrowRight'
        ? (index + 1) % list.length
        : (index - 1 + list.length) % list.length;
      list[next].focus();
      activate(list[next].dataset.tab);
    });
  });

  var active = tabs.querySelector('.tabs__button.is-active') || buttons[0];
  if (active) activate(active.dataset.tab);
});

document.querySelectorAll('.chips').forEach(function (chips) {
  var buttons = chips.querySelectorAll('.chips__chip');

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (item) {
        item.classList.toggle('is-active', item === button);
        item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
      });
    });
  });
});
