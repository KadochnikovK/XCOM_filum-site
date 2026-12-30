(function () {
    'use strict';

    var modal = null;
    var lastFocus = null;

    function ensureModal() {
        if (modal) return modal;
        modal = document.getElementById('form-success');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal';
            modal.id = 'form-success';
            modal.setAttribute('aria-hidden', 'true');
            modal.innerHTML =
                '<button class="modal__scrim" type="button" data-modal-close aria-label="Закрыть"></button>' +
                '<div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="form-success-title">' +
                '<button class="modal__close" type="button" data-modal-close aria-label="Закрыть">' +
                '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">' +
                '<path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />' +
                '</svg></button>' +
                '<div class="modal__icon">' +
                '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">' +
                '<circle cx="16" cy="16" r="14" fill="none" stroke="#fff" stroke-width="0" />' +
                '<path d="M9 16.5l4.5 4.5L23 11" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />' +
                '</svg></div>' +
                '<div class="modal__body">' +
                '<h2 class="modal__title" id="form-success-title">Заявка успешно отправлена!</h2>' +
                '<p class="modal__text">Спасибо! Ваша заявка получена. Менеджер свяжется с вами в течение 24 часов для уточнения деталей и подготовки предложения.</p>' +
                '</div>' +
                '<a href="#" class="button modal__action" data-modal-close>Перейти в каталог</a>' +
                '</div>';
            document.body.appendChild(modal);
        }
        return modal;
    }

    function openModal(name) {
        var el = ensureModal();
        var text = el.querySelector('.modal__text');
        if (text) {
            text.textContent = name
                ? 'Спасибо, ' + name + '! Ваша заявка получена. Менеджер свяжется с вами в течение 24 часов для уточнения деталей и подготовки предложения.'
                : 'Спасибо! Ваша заявка получена. Менеджер свяжется с вами в течение 24 часов для уточнения деталей и подготовки предложения.';
        }
        lastFocus = document.activeElement;
        el.classList.add('is-open');
        el.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        var close = el.querySelector('.modal__close');
        if (close) close.focus();
    }

    function closeModal(el) {
        var target = el || ensureModal();
        target.classList.remove('is-open');
        target.setAttribute('aria-hidden', 'true');
        var fzModal = document.getElementById('fz-modal');
        if (fzModal) {
            fzModal.classList.remove('is-open');
            fzModal.setAttribute('aria-hidden', 'true');
        }
        if (!document.querySelector('.modal.is-open')) {
            document.body.style.overflow = '';
        }
        if (lastFocus && typeof lastFocus.focus === 'function') {
            lastFocus.focus();
        }
    }

    document.addEventListener('click', function (event) {
        var close = event.target.closest('[data-modal-close]');
        if (!close) return;
        var owner = close.closest('.modal');
        if (owner) closeModal(owner);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return;
        document.querySelectorAll('.modal.is-open').forEach(function (item) {
            closeModal(item);
        });
    });

    function isVisible(el) {
        return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
    }

    function fieldLabel(field) {
        var label = field.getAttribute('aria-label') || '';
        if (!label) {
            var parentLabel = field.closest('label');
            if (parentLabel) label = (parentLabel.textContent || '').replace(/\s+/g, ' ').trim();
        }
        if (!label && field.id) {
            var linked = document.querySelector('label[for="' + field.id + '"]');
            if (linked) label = (linked.textContent || '').replace(/\s+/g, ' ').trim();
        }
        if (!label) {
            var fieldWrap = field.closest('.form__field');
            if (fieldWrap) {
                var wrapLabel = fieldWrap.querySelector('.form__label');
                if (wrapLabel) label = (wrapLabel.textContent || '').replace(/\s+/g, ' ').trim();
            }
        }
        if (!label) label = field.getAttribute('placeholder') || '';
        return label.replace(/\s*\*\s*$/, '').replace(/\s+/g, ' ').trim();
    }

    function setError(form, field, message) {
        field.classList.add('is-invalid');
        field.setAttribute('aria-invalid', 'true');
        var box = form.querySelector('.form__error');
        if (!box) {
            box = document.createElement('p');
            box.className = 'form__error';
            box.setAttribute('role', 'alert');
            form.appendChild(box);
        }
        if (!form._firstInvalid) {
            form._firstInvalid = field;
            box.textContent = message;
        }
    }

    function clearError(form, field) {
        if (field) {
            field.classList.remove('is-invalid');
            field.removeAttribute('aria-invalid');
        }
        var box = form.querySelector('.form__error');
        if (box) box.remove();
        form._firstInvalid = null;
    }

    function matchesAny(el, selectors) {
        if (!selectors || !selectors.length) return false;
        return selectors.some(function (sel) {
            try { return el.matches(sel); } catch (e) { return false; }
        });
    }

    function pageName() {
        return (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    }

    function formConfigs(page) {
        var map = {
            'contacts.html': [
                { required: ['input[placeholder*="Имя"]', 'input[type="tel"]', 'input[type="email"]'] }
            ],
            'project.html': [
                { required: ['input[placeholder*="Имя"]', 'input[type="tel"]', 'input[type="email"]'] }
            ],
            'tenders.html': [
                { required: ['#tenders-name', '#tenders-email'] }
            ],
            'distributors.html': [
                { required: ['#dist-name', '#dist-company', '#dist-phone'] }
            ],
            'partners.html': [
                { required: ['#part-name', '#part-company', '#part-phone'] }
            ],
            'fz.html': [
                { required: ['#fz-name', '#fz-email', '#fz-phone', '#fz-consent'] },
                { required: ['input[type="email"]'] },
                { required: ['#modal-task', '#modal-email'] }
            ],
            'index.html': [
                { required: ['input[type="email"]'] },
                { required: ['#home-name', '#home-email', '#home-phone'] }
            ],
            'news.html': [
                { required: ['input[type="email"]'] },
                { required: ['input[type="email"]'] }
            ],
            'office.html': [
                { required: ['#office-name', '#office-phone'] }
            ],
            'support.html': [
                { required: ['#support-name', '#support-phone', '#support-email', '#support-description', 'input[name="agree"]'] }
            ],
            'solutions.html': [
                { required: ['input[placeholder*="Имя"]', 'input[type="email"]:not(.mobile-only *)', 'input[type="tel"]'], byVisibility: ['firstText', 'email', 'tel'] }
            ],
            'videos.html': [
                { required: ['input[placeholder*="имя"]', 'input[type="email"]', 'input[type="tel"]'] }
            ],
            'blog.html': [
                { required: ['input[placeholder="Имя"]', 'input[type="email"]', 'input[type="tel"]', 'input[placeholder="Тема"]'] },
                { required: ['input[placeholder="Алексей"]', 'input[type="tel"]', 'textarea'] }
            ]
        };
        return map[page] || null;
    }

    function validateForm(form, index) {
        clearError(form);
        var page = pageName();
        var configs = formConfigs(page);
        var config = configs && configs[index] ? configs[index] : {};
        var selectors = config.required || [];
        var invalid = [];

        function shouldRequire(field) {
            if (matchesAny(field, selectors)) return true;
            if (config.byVisibility && config.byVisibility.length) {
                var type = field.getAttribute('type');
                var isEmail = type === 'email';
                var isTel = type === 'tel';
                var isFirstText = type === 'text' && field.placeholder && /Имя|Алексей/i.test(field.placeholder);
                return (isFirstText && config.byVisibility.indexOf('firstText') !== -1) ||
                    (isEmail && config.byVisibility.indexOf('email') !== -1) ||
                    (isTel && config.byVisibility.indexOf('tel') !== -1);
            }
            return false;
        }

        var fields = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));
        fields.forEach(function (field) {
            if (!isVisible(field)) return;
            if (field.type === 'file' || field.type === 'submit' || field.type === 'button' || field.type === 'hidden') return;
            var required = field.hasAttribute('required') || shouldRequire(field);
            var value = (field.value || '').trim();
            var label = fieldLabel(field);
            var message = '';

            if (field.type === 'checkbox') {
                if (required && !field.checked) {
                    message = 'Необходимо согласие на обработку персональных данных';
                }
            } else if (!value) {
                if (required) {
                    message = label ? 'Заполните поле «' + label + '»' : 'Заполните обязательное поле';
                }
            } else if (field.type === 'email') {
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
                    message = 'Укажите корректный e-mail';
                }
            } else if (field.type === 'tel') {
                var digits = value.replace(/\D/g, '');
                if (digits.length < 10 || digits.length > 15) {
                    message = 'Укажите корректный номер телефона';
                }
            } else if (field.type === 'number') {
                if (isNaN(Number(value)) || Number(value) <= 0) {
                    message = 'Укажите корректное число';
                }
            } else if (field.type === 'url') {
                if (!/^https?:\/\//i.test(value)) {
                    message = 'Укажите корректный адрес сайта';
                }
            }

            if (message) {
                setError(form, field, message);
                invalid.push(field);
            }
        });

        if (invalid.length) {
            var first = form._firstInvalid || invalid[0];
            if (first && typeof first.focus === 'function') {
                first.focus();
                if (typeof first.scrollIntoView === 'function') {
                    first.scrollIntoView({ block: 'center', behavior: 'smooth' });
                }
            }
            form._firstInvalid = null;
            return false;
        }
        return true;
    }

    function extractName(form) {
        var fields = Array.prototype.slice.call(form.querySelectorAll('input[type="text"], input:not([type])'));
        for (var i = 0; i < fields.length; i++) {
            var field = fields[i];
            if (!isVisible(field)) continue;
            var placeholder = (field.getAttribute('placeholder') || '').replace(/\s*\*\s*$/, '').trim();
            if (/^(Имя|Ваше имя|Алексей|Иван.*)$/i.test(placeholder) || /name/i.test(field.name || '') || /name/i.test(field.id || '')) {
                var val = (field.value || '').trim();
                if (val) return val;
            }
        }
        return '';
    }

    var formIndexes = new WeakMap();

    function prepareForm(form, index) {
        formIndexes.set(form, index);
        form.noValidate = true;
        form.addEventListener('input', function (event) {
            var target = event.target;
            if (target && target.classList) {
                target.classList.remove('is-invalid');
                target.removeAttribute('aria-invalid');
            }
            var box = form.querySelector('.form__error');
            if (box) box.remove();
        });
        form.addEventListener('change', function (event) {
            var target = event.target;
            if (target && target.classList) {
                target.classList.remove('is-invalid');
                target.removeAttribute('aria-invalid');
            }
        });
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!validateForm(form, index)) return;
            openModal(extractName(form));
        });
    }

    function init() {
        var forms = Array.prototype.slice.call(document.querySelectorAll('form'));
        forms.forEach(function (form, index) {
            if (form.closest('#fz-modal') && form.id === 'fz-modal-form') {
                
            }
            prepareForm(form, index);
        });
        ensureModal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
