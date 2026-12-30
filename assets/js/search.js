(function () {
    var root = document.querySelector('[data-search]');
    if (!root) return;

    var input = root.querySelector('[data-search-input]');
    var popup = root.querySelector('[data-search-popup]');
    if (!input || !popup) return;

    function positionPopup() {
        var rootRect = root.getBoundingClientRect();
        var inputRect = input.getBoundingClientRect();
        popup.style.setProperty('--search-left', Math.round(inputRect.left - rootRect.left) + 'px');
    }

    function openPopup() {
        positionPopup();
        popup.classList.add('is-open');
        input.setAttribute('aria-expanded', 'true');
    }

    function closePopup() {
        popup.classList.remove('is-open');
        input.setAttribute('aria-expanded', 'false');
    }

    input.addEventListener('focus', openPopup);
    input.addEventListener('click', openPopup);
    input.addEventListener('input', openPopup);

    popup.addEventListener('mousedown', function (event) {
        event.preventDefault();
    });

    root.querySelectorAll('[data-search-fill]').forEach(function (button) {
        button.addEventListener('click', function () {
            input.value = button.textContent.trim();
            closePopup();
        });
    });

    var clearButton = root.querySelector('[data-search-clear]');
    var historyList = root.querySelector('[data-search-history]');
    if (clearButton && historyList) {
        clearButton.addEventListener('click', function () {
            historyList.hidden = true;
        });
    }

    document.addEventListener('click', function (event) {
        if (!root.contains(event.target)) {
            closePopup();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closePopup();
            input.blur();
        }
    });

    window.addEventListener('resize', positionPopup);
})();
