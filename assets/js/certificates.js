
(function () {
    var toggle = document.getElementById('cert-filter-toggle');
    var pop = document.getElementById('cert-filter-pop');
    var search = document.getElementById('cert-search');

    var mq = window.matchMedia('(min-width: 1200px)');
    if (search) {
        var setPlaceholder = function () {
            search.placeholder = mq.matches
                ? 'Поиск по номеру декларации...'
                : 'Поиск по номеру или категории...';
        };
        setPlaceholder();
        if (mq.addEventListener) mq.addEventListener('change', setPlaceholder);
    }

    var nums = document.querySelectorAll('.certificate-table__num[data-mobile]');
    if (nums.length) {
        var setNums = function () {
            nums.forEach(function (el) {
                if (!el.dataset.desktop) el.dataset.desktop = el.textContent;
                el.textContent = mq.matches ? el.dataset.desktop : el.dataset.mobile;
            });
        };
        setNums();
        if (mq.addEventListener) mq.addEventListener('change', setNums);
    }

    if (!toggle || !pop) return;

    function close() {
        pop.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = pop.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    pop.addEventListener('click', function (e) {
        e.stopPropagation();
    });

    document.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') close();
    });

    var apply = pop.querySelector('.popover__footer .button--blue');
    var reset = pop.querySelector('.popover__footer .button--outline-grey');
    if (apply) apply.addEventListener('click', close);
    if (reset) reset.addEventListener('click', function () {
        pop.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
            cb.checked = false;
        });
    });
})();
