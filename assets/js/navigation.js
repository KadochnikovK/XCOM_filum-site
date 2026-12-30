

(function () {
    'use strict';

    var body = document.body;

    var scrollLockY = 0;
    var scrollLocked = false;

    function lockPageScroll() {
        if (scrollLocked) return;
        scrollLockY = window.pageYOffset || document.documentElement.scrollTop || 0;
        body.style.position = 'fixed';
        body.style.top = -scrollLockY + 'px';
        body.style.left = '0';
        body.style.right = '0';
        body.style.width = '100%';
        body.style.overflow = 'hidden';
        scrollLocked = true;
    }

    function unlockPageScroll() {
        if (!scrollLocked) return;
        body.style.position = '';
        body.style.top = '';
        body.style.left = '';
        body.style.right = '';
        body.style.width = '';
        body.style.overflow = '';
        scrollLocked = false;
        window.scrollTo(0, scrollLockY);
    }

    var catToggle = document.querySelector('[data-catalog-toggle]');
    var catMenu = document.getElementById('catalog-menu');

    function closeCatalogMenu() {
        if (!catMenu || !catMenu.classList.contains('is-open')) return;
        catMenu.classList.remove('is-open');
        catMenu.setAttribute('aria-hidden', 'true');
        if (catToggle) {
            catToggle.classList.remove('is-open');
            catToggle.setAttribute('aria-expanded', 'false');
        }
        body.classList.remove('catalog-open');
        unlockPageScroll();
    }

    function openCatalogMenu() {
        if (!catMenu) return;
        catMenu.classList.add('is-open');
        catMenu.setAttribute('aria-hidden', 'false');
        if (catToggle) {
            catToggle.classList.add('is-open');
            catToggle.setAttribute('aria-expanded', 'true');
        }
        body.classList.add('catalog-open');
        lockPageScroll();
    }

    if (catToggle && catMenu) {
        catToggle.addEventListener('click', function (e) {
            e.preventDefault();
            if (catMenu.classList.contains('is-open')) closeCatalogMenu();
            else openCatalogMenu();
        });

        catMenu.addEventListener('click', function (e) {
            e.stopPropagation();
        });

        document.addEventListener('click', function (e) {
            if (catMenu.classList.contains('is-open') && !catMenu.contains(e.target) && !catToggle.contains(e.target)) {
                closeCatalogMenu();
            }
        });

        var tabs = catMenu.querySelectorAll('.catalog-menu__cat');
        var panes = catMenu.querySelectorAll('.catalog-menu__pane');
        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                var id = tab.getAttribute('data-cat');
                tabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
                panes.forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-cat') === id); });
            });
        });
    }

    var drawer = document.getElementById('mobile-drawer');
    var drawerOpenBtn = document.querySelector('.mobile-only .header .header__button--circle img[src*="icon-hamburger"]');
    if (drawerOpenBtn) drawerOpenBtn = drawerOpenBtn.closest('a');

    var path = location.pathname.split('/').pop() || 'index.html';
    if (drawer) {
        drawer.querySelectorAll('.drawer__link').forEach(function (a) {
            var href = (a.getAttribute('href') || '').split('/').pop();
            a.classList.toggle('is-active', href === path);
        });
    }

    var catalogMobile = document.getElementById('catalog-mobile');
    var drawerFromCatalog = false;

    function openDrawer() {
        if (!drawer) return;
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
        lockPageScroll();
    }

    function closeDrawer() {
        if (!drawer) return;
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        unlockPageScroll();
    }

    if (drawerOpenBtn && drawer) {
        drawerOpenBtn.addEventListener('click', function (e) {
            e.preventDefault();
            openDrawer();
        });
    }

    if (drawer) {
        drawer.querySelectorAll('[data-drawer-close]').forEach(function (el) {
            el.addEventListener('click', closeDrawer);
        });
    }

    var cmTitle = catalogMobile ? catalogMobile.querySelector('.catalog-mobile__title') : null;
    var cmLevel1 = catalogMobile ? catalogMobile.querySelector('.catalog-mobile__level1') : null;
    var cmLevel2 = catalogMobile ? catalogMobile.querySelector('.catalog-mobile__level2') : null;
    var cmPanes = catalogMobile ? catalogMobile.querySelectorAll('[data-cm-pane]') : [];

    function cmShowLevel1() {
        if (!catalogMobile) return;
        if (cmLevel1) cmLevel1.classList.add('is-active');
        if (cmLevel2) cmLevel2.classList.remove('is-active');
        if (cmTitle) cmTitle.textContent = 'Каталог';
        cmPanes.forEach(function (p) { p.hidden = true; });
    }

    function openCatalogMobile() {
        if (!catalogMobile) return;
        catalogMobile.classList.add('is-open');
        catalogMobile.setAttribute('aria-hidden', 'false');
        body.classList.add('catalog-open');
        lockPageScroll();
        cmShowLevel1();
    }

    function closeCatalogMobile() {
        if (!catalogMobile || !catalogMobile.classList.contains('is-open')) return;
        catalogMobile.classList.remove('is-open');
        catalogMobile.setAttribute('aria-hidden', 'true');
        body.classList.remove('catalog-open');
        unlockPageScroll();
    }

    if (catalogMobile) {
        document.querySelectorAll('[data-open-catalog-mobile]').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                closeDrawer();
                openCatalogMobile();
            });
        });
    }

    if (catalogMobile) {
        catalogMobile.querySelectorAll('[data-cm-cat]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var id = btn.getAttribute('data-cm-cat');
                cmPanes.forEach(function (p) { p.hidden = p.getAttribute('data-cm-pane') !== id; });
                if (cmLevel1) cmLevel1.classList.remove('is-active');
                if (cmLevel2) cmLevel2.classList.add('is-active');
                if (cmTitle) cmTitle.textContent = btn.getAttribute('data-cm-title') || '';
                catalogMobile.querySelector('.catalog-mobile__body').scrollTop = 0;
            });
        });

        var cmBack = catalogMobile.querySelector('.catalog-mobile__back');
        if (cmBack) {
            cmBack.addEventListener('click', function () {
                if (cmLevel2 && cmLevel2.classList.contains('is-active')) {
                    cmShowLevel1();
                } else {
                    closeCatalogMobile();
                }
            });
        }

        var cmSearch = catalogMobile.querySelector('.catalog-mobile__search-field input');

        
        
        function submitSearch() {
            if (!cmSearch) return;
            var query = cmSearch.value.trim();
            console.log('[search] запрос:', query);
            catalogMobile.dispatchEvent(new CustomEvent('search:submit', {
                bubbles: true,
                detail: { query: query }
            }));
        }

        if (cmSearch) {
            cmSearch.addEventListener('input', function () {
                var q = cmSearch.value.trim().toLowerCase();
                catalogMobile.querySelectorAll('.catalog-mobile__level1 .catalog-mobile__item').forEach(function (item) {
                    var txt = (item.textContent || '').toLowerCase();
                    item.style.display = !q || txt.indexOf(q) !== -1 ? '' : 'none';
                });
            });
            cmSearch.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    submitSearch();
                }
            });
        }

        var cmSearchBtn = catalogMobile.querySelector('.catalog-mobile__search-btn');
        if (cmSearchBtn) {
            cmSearchBtn.addEventListener('click', submitSearch);
        }

        
        document.querySelectorAll('[data-open-search-mobile]').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                closeDrawer();
                openCatalogMobile();
                var cmBody = catalogMobile.querySelector('.catalog-mobile__body');
                if (cmBody) cmBody.scrollTop = 0;
                if (cmSearch) cmSearch.focus();
            });
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        closeCatalogMenu();
        closeDrawer();
        closeCatalogMobile();
    });

    var desktopQuery = window.matchMedia('(min-width: 1200px)');
    function onDesktopChange(e) {
        if (!e.matches) {
            closeCatalogMenu();
        } else {
            closeDrawer();
            closeCatalogMobile();
        }
    }
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onDesktopChange);
    else if (desktopQuery.addListener) desktopQuery.addListener(onDesktopChange);
})();
