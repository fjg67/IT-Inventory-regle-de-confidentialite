/**
 * IT-Inventory — Privacy Policy Premium Website
 * Main JavaScript — Interactions & Animations
 */

(function () {
    'use strict';

    // ============================================================
    // SCROLL PROGRESS BAR
    // ============================================================
    const progressBar = document.getElementById('progressBar');

    function updateProgressBar() {
        if (!progressBar) return;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = progress + '%';
    }

    // ============================================================
    // HEADER SCROLL EFFECT
    // ============================================================
    const header = document.getElementById('header');

    function updateHeaderState() {
        if (!header) return;
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // ============================================================
    // BACK TO TOP BUTTON
    // ============================================================
    const backToTop = document.getElementById('backToTop');

    function updateBackToTop() {
        if (!backToTop) return;
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================================
    // COMBINED SCROLL HANDLER (throttled via rAF)
    // ============================================================
    let ticking = false;

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateProgressBar();
                updateHeaderState();
                updateBackToTop();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial state
    updateProgressBar();
    updateHeaderState();
    updateBackToTop();

    // ============================================================
    // MOBILE MENU
    // ============================================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');

    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mobileNav.classList.contains('active');

            if (isOpen) {
                mobileNav.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                document.body.style.overflow = '';
                mobileMenuBtn.setAttribute('aria-label', 'Ouvrir le menu');
            } else {
                mobileNav.classList.add('active');
                mobileMenuBtn.classList.add('active');
                document.body.style.overflow = 'hidden';
                mobileMenuBtn.setAttribute('aria-label', 'Fermer le menu');
            }
        });

        // Close on nav link click
        mobileNav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });

                // Update URL without jumping
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                }
            }
        });
    });

    // ============================================================
    // TABLE OF CONTENTS — SCROLL SPY
    // ============================================================
    const tocLinks = document.querySelectorAll('.toc-link');
    const sections = document.querySelectorAll('.section[id]');

    if (sections.length > 0 && tocLinks.length > 0) {
        const tocObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        tocLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === '#' + id) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            },
            {
                root: null,
                rootMargin: '-20% 0px -65% 0px',
                threshold: 0,
            }
        );

        sections.forEach(section => tocObserver.observe(section));
    }

    // ============================================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================================
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        revealObserver.unobserve(entry.target); // Only animate once
                    }
                });
            },
            {
                root: null,
                rootMargin: '0px 0px -60px 0px',
                threshold: 0.1,
            }
        );

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // ============================================================
    // SEARCH IN DOCUMENT
    // ============================================================
    const tocSearch = document.getElementById('tocSearch');

    if (tocSearch) {
        tocSearch.addEventListener('input', function () {
            const query = this.value.toLowerCase().trim();
            const allSections = document.querySelectorAll('.section');

            if (query === '') {
                // Show all sections
                allSections.forEach(section => {
                    section.style.display = '';
                });
                tocLinks.forEach(link => {
                    link.style.display = '';
                });
                // Remove highlights
                removeHighlights();
                return;
            }

            allSections.forEach(section => {
                const text = section.textContent.toLowerCase();
                const matchIndex = text.indexOf(query);

                if (matchIndex !== -1) {
                    section.style.display = '';
                } else {
                    section.style.display = 'none';
                }
            });

            // Show/hide matching TOC links
            tocLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (!href) return;
                const targetSection = document.querySelector(href);
                if (targetSection && targetSection.style.display !== 'none') {
                    link.style.display = '';
                } else {
                    link.style.display = 'none';
                }
            });
        });

        // Clear on Escape
        tocSearch.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                this.value = '';
                this.dispatchEvent(new Event('input'));
                this.blur();
            }
        });
    }

    function removeHighlights() {
        document.querySelectorAll('mark.search-highlight').forEach(mark => {
            const parent = mark.parentNode;
            parent.replaceChild(document.createTextNode(mark.textContent), mark);
            parent.normalize();
        });
    }

    // ============================================================
    // LANGUAGE TOGGLE (FR/EN i18n system)
    // ============================================================
    const langBtns = document.querySelectorAll('.lang-btn');
    const frenchOriginals = {};

    // Store original French innerHTML for all translatable elements
    function storeFrenchOriginals() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (!frenchOriginals[key]) {
                frenchOriginals[key] = el.innerHTML;
            }
        });
        // Store placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (!frenchOriginals['__ph__' + key]) {
                frenchOriginals['__ph__' + key] = el.getAttribute('placeholder');
            }
        });
    }

    storeFrenchOriginals();

    // Apply translations for a given language
    function applyLanguage(lang) {
        if (lang === 'fr') {
            // Restore French originals
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (frenchOriginals[key] !== undefined) {
                    el.innerHTML = frenchOriginals[key];
                }
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (frenchOriginals['__ph__' + key] !== undefined) {
                    el.setAttribute('placeholder', frenchOriginals['__ph__' + key]);
                }
            });
        } else if (lang === 'en' && typeof APP_TRANSLATIONS !== 'undefined' && APP_TRANSLATIONS.en) {
            const t = APP_TRANSLATIONS.en;
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (t[key] !== undefined) {
                    // For elements that contain SVG icons, preserve the SVG and only translate text
                    const svgs = el.querySelectorAll('svg');
                    if (svgs.length > 0 && el.tagName !== 'H1' && !el.classList.contains('hero-title')) {
                        // Check if this is a badge/meta with icon + text
                        const svgHTML = Array.from(svgs).map(s => s.outerHTML).join('');
                        el.innerHTML = svgHTML + ' ' + t[key];
                    } else {
                        el.innerHTML = t[key];
                    }
                }
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (t[key] !== undefined) {
                    el.setAttribute('placeholder', t[key]);
                }
            });
        }

        document.documentElement.setAttribute('lang', lang);
        // Persist choice
        try { localStorage.setItem('it-inventory-lang', lang); } catch(e) {}
    }

    langBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            langBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const lang = this.getAttribute('data-lang');
            applyLanguage(lang);
        });
    });

    // Restore saved language on page load
    try {
        const savedLang = localStorage.getItem('it-inventory-lang');
        if (savedLang && savedLang !== 'fr') {
            langBtns.forEach(b => {
                b.classList.remove('active');
                if (b.getAttribute('data-lang') === savedLang) {
                    b.classList.add('active');
                }
            });
            applyLanguage(savedLang);
        }
    } catch(e) {}

    // ============================================================
    // CONTACT FORM HANDLING
    // ============================================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            // Basic validation
            if (!data.name || !data.email || !data.subject || !data.message) {
                const msg = (document.documentElement.lang === 'en' && typeof APP_TRANSLATIONS !== 'undefined')
                    ? APP_TRANSLATIONS.en['form.error.required']
                    : 'Veuillez remplir tous les champs obligatoires.';
                showNotification(msg, 'warning');
                return;
            }

            if (!isValidEmail(data.email)) {
                const msg = (document.documentElement.lang === 'en' && typeof APP_TRANSLATIONS !== 'undefined')
                    ? APP_TRANSLATIONS.en['form.error.email']
                    : 'Veuillez saisir une adresse email valide.';
                showNotification(msg, 'warning');
                return;
            }

            // Simulate send (replace with actual backend)
            const submitBtn = this.querySelector('.form-submit');
            const originalText = submitBtn.innerHTML;
            const sendingText = (document.documentElement.lang === 'en' && typeof APP_TRANSLATIONS !== 'undefined')
                ? APP_TRANSLATIONS.en['form.sending']
                : 'Envoi en cours…';
            submitBtn.innerHTML = '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="animation:spin 1s linear infinite"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg> ' + sendingText;
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                contactForm.reset();
                const successMsg = (document.documentElement.lang === 'en' && typeof APP_TRANSLATIONS !== 'undefined')
                    ? APP_TRANSLATIONS.en['form.success']
                    : 'Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.';
                showNotification(successMsg, 'success');
            }, 1500);
        });
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // ============================================================
    // NOTIFICATION SYSTEM
    // ============================================================
    function showNotification(message, type) {
        // Remove existing notification
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.setAttribute('role', 'alert');

        const colors = {
            success: { bg: '#D1FAE5', border: '#10B981', text: '#065F46', icon: '✓' },
            warning: { bg: '#FEF3C7', border: '#F59E0B', text: '#92400E', icon: '⚠' },
            error: { bg: '#FEE2E2', border: '#EF4444', text: '#991B1B', icon: '✕' },
        };

        const c = colors[type] || colors.success;

        notification.style.cssText = `
            position: fixed;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%) translateY(20px);
            background: ${c.bg};
            border: 1px solid ${c.border};
            color: ${c.text};
            padding: 14px 24px;
            border-radius: 12px;
            font-family: 'DM Sans', sans-serif;
            font-size: 0.9rem;
            font-weight: 500;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            opacity: 0;
            transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.16,1,0.3,1);
            max-width: 90vw;
        `;

        notification.innerHTML = `<span style="font-size:1.1rem;">${c.icon}</span> ${message}`;
        document.body.appendChild(notification);

        // Animate in
        requestAnimationFrame(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(-50%) translateY(0)';
        });

        // Auto dismiss
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }

    // ============================================================
    // KEYBOARD SHORTCUT: Ctrl+P for print
    // ============================================================
    document.addEventListener('keydown', function (e) {
        if (e.ctrlKey && e.key === 'p') {
            // Let native print handle it, but ensure print styles apply
        }
    });

    // ============================================================
    // CSS SPIN ANIMATION (for form loading)
    // ============================================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

})();
