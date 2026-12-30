 
(function () {
    'use strict';

    var BASE_WIDTH = 1920;

    function applyZoom() {
        var width = document.documentElement.clientWidth;
        if (width > BASE_WIDTH) {
            var zoom = width / BASE_WIDTH;
            document.documentElement.style.zoom = String(zoom);
             
            document.documentElement.style.setProperty('--page-zoom', String(zoom));
        } else {
            document.documentElement.style.zoom = '';
            document.documentElement.style.removeProperty('--page-zoom');
        }
    }

    applyZoom();

    var scheduled = false;
    window.addEventListener('resize', function () {
        if (scheduled) return;
        scheduled = true;
        window.requestAnimationFrame(function () {
            scheduled = false;
            applyZoom();
        });
    });
})();
