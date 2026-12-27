(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Update copyright year cleanly
    const footerYear = document.getElementById('footerYear');
    if (footerYear) {
        footerYear.textContent = String(Math.max(2026, new Date().getFullYear()));
    }

    // Mobile Navigation & Sticky Header (always keeps CTAs accessible)
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navigation = document.querySelector('.navigation');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (menuToggle && navMenu) {
        function closeMenu() {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }

        menuToggle.addEventListener('click', function () {
            const isOpen = navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active', isOpen);
            menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        navLinks.forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', function (e) {
            if (navMenu.classList.contains('active') && navigation && !navigation.contains(e.target)) {
                closeMenu();
            }
        });
    }

    if (navigation && !navigation.classList.contains('navigation--solid')) {
        function updateStickyNav() {
            navigation.classList.toggle('scrolled', window.pageYOffset > 60);
        }
        updateStickyNav();
        window.addEventListener('scroll', updateStickyNav, { passive: true });
    }

    // Service card "Request Quote" buttons pre-select the dropdown in the form
    document.querySelectorAll('[data-select-service]').forEach(function (trigger) {
        trigger.addEventListener('click', function (e) {
            const serviceName = trigger.getAttribute('data-select-service');
            if (window.selectServiceAndScroll && serviceName) {
                e.preventDefault();
                window.selectServiceAndScroll(serviceName);
            }
        });
    });

    // Stats counter animation
    const statItems = document.querySelectorAll('.stat-item');
    const statNumbers = document.querySelectorAll('.stat-item h2[data-count]');

    function animateCount(el, target, suffix, duration) {
        if (prefersReducedMotion) {
            el.textContent = target + suffix;
            return;
        }
        const startTime = performance.now();
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(target * eased);
            el.textContent = current + suffix;
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target + suffix;
            }
        }
        requestAnimationFrame(update);
    }

    const statsSection = document.querySelector('.stats-banner-container');
    if (statsSection && 'IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                statItems.forEach(function (item) {
                    item.classList.add('visible');
                });
                statNumbers.forEach(function (num) {
                    const target = parseInt(num.getAttribute('data-count'), 10);
                    const suffix = num.getAttribute('data-suffix') || '';
                    if (!isNaN(target)) {
                        animateCount(num, target, suffix, 1600);
                    }
                });
                statsObserver.unobserve(entry.target);
            });
        }, { threshold: 0.2 });
        statsObserver.observe(statsSection);
    } else {
        statItems.forEach(function (item) {
            item.classList.add('visible');
        });
        statNumbers.forEach(function (num) {
            num.textContent = (num.getAttribute('data-count') || '0') + (num.getAttribute('data-suffix') || '');
        });
    }

    // Split-Frame Hero Showcase & Synced Client Review
    function initHeroSlideshow() {
        const heroSlides = document.querySelectorAll('.hero-showcase .hero-slide');
        const indicators = document.querySelectorAll('.hero-indicator');
        const heroShowcase = document.querySelector('.hero-showcase');
        const captionEl = document.getElementById('heroSlideCaption');
        const reviewQuoteEl = document.querySelector('.hero-review-quote');
        const reviewMetaEl = document.querySelector('.hero-review-meta');
        const reviewStarsEl = document.querySelector('.hero-review-stars');
        const reviewCountEl = document.querySelector('.hero-review-count');
        const prevBtn = document.getElementById('heroPrevBtn');
        const nextBtn = document.getElementById('heroNextBtn');

        if (heroSlides.length === 0) return;

        let currentSlide = 0;
        let slideInterval = null;

        function goToSlide(index) {
            const total = heroSlides.length;
            const nextIndex = (index + total) % total;
            if (nextIndex === currentSlide) return;

            const incoming = heroSlides[nextIndex];
            const caption = incoming.getAttribute('data-caption') || '';
            const quote = incoming.getAttribute('data-quote') || '';
            const author = incoming.getAttribute('data-author') || '';
            const stars = parseInt(incoming.getAttribute('data-stars') || '5', 10);

            heroSlides[currentSlide].classList.remove('active');
            incoming.classList.add('active');

            indicators.forEach(function (ind, i) {
                ind.classList.toggle('active', i === nextIndex);
            });

            if (reviewCountEl) {
                reviewCountEl.textContent = String(nextIndex + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
            }

            if (captionEl && caption) {
                captionEl.style.opacity = '0';
                setTimeout(function () {
                    captionEl.textContent = caption;
                    captionEl.style.opacity = '1';
                }, 160);
            }

            if (reviewQuoteEl && reviewMetaEl) {
                reviewQuoteEl.style.opacity = '0';
                setTimeout(function () {
                    reviewQuoteEl.textContent = '\u201C' + quote + '\u201D';
                    reviewMetaEl.textContent = author + ' \u00B7 Client review';
                    if (reviewStarsEl) {
                        reviewStarsEl.setAttribute('aria-label', stars + ' out of 5 stars');
                    }
                    reviewQuoteEl.style.opacity = '1';
                }, 160);
            }

            currentSlide = nextIndex;
        }

        function startSlideshow() {
            if (prefersReducedMotion) return;
            stopSlideshow();
            slideInterval = setInterval(function () {
                goToSlide(currentSlide + 1);
            }, 6500);
        }

        function stopSlideshow() {
            if (slideInterval) {
                clearInterval(slideInterval);
                slideInterval = null;
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                goToSlide(currentSlide - 1);
                startSlideshow();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                goToSlide(currentSlide + 1);
                startSlideshow();
            });
        }

        indicators.forEach(function (indicator) {
            indicator.addEventListener('click', function () {
                const idx = parseInt(indicator.getAttribute('data-index'), 10);
                if (!isNaN(idx)) {
                    goToSlide(idx);
                    startSlideshow();
                }
            });
        });

        if (heroShowcase) {
            heroShowcase.addEventListener('mouseenter', stopSlideshow);
            heroShowcase.addEventListener('mouseleave', startSlideshow);
            heroShowcase.addEventListener('touchstart', stopSlideshow, { passive: true });
            heroShowcase.addEventListener('touchend', function () {
                setTimeout(startSlideshow, 3000);
            });
        }

        startSlideshow();
    }

    // Contact / Quote Request Form Submission
    function initContactForm() {
        const form = document.getElementById('contactForm');
        const statusEl = document.getElementById('formStatus');
        const submitBtn = document.getElementById('submitBtn');
        if (!form || !statusEl || !submitBtn) return;

        function setStatus(type, message, waSummary) {
            statusEl.className = 'form-status is-visible form-status--' + type;
            statusEl.textContent = '';

            const p = document.createElement('p');
            p.style.margin = '0';
            p.style.fontWeight = '600';
            p.textContent = message;
            statusEl.appendChild(p);

            if (waSummary) {
                const actions = document.createElement('div');
                actions.className = 'form-status-actions';
                const waLink = document.createElement('a');
                waLink.href = 'https://wa.me/27838561252?text=' + encodeURIComponent(waSummary);
                waLink.target = '_blank';
                waLink.rel = 'noopener noreferrer';
                waLink.className = 'btn btn--whatsapp btn--sm';
                const icon = document.createElement('i');
                icon.className = 'fa-brands fa-whatsapp';
                icon.setAttribute('aria-hidden', 'true');
                waLink.appendChild(icon);
                waLink.appendChild(document.createTextNode(' Send via WhatsApp Too'));
                actions.appendChild(waLink);
                statusEl.appendChild(actions);
            }
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const payload = {
                name: (form.name.value || '').trim(),
                phone: (form.phone.value || '').trim(),
                email: (form.email.value || '').trim(),
                service: (form.service.value || 'General Inquiry').trim(),
                area: (form.area.value || '').trim(),
                message: (form.message.value || '').trim(),
                company_website: form.company_website ? form.company_website.value : ''
            };

            if (payload.name.length < 2) {
                setStatus('error', 'Please enter your full name.');
                form.name.focus();
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
                setStatus('error', 'Please enter a valid email address.');
                form.email.focus();
                return;
            }
            if (payload.message.length < 10) {
                setStatus('error', 'Please share a brief description of your project (at least 10 characters).');
                form.message.focus();
                return;
            }

            const originalLabel = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending Request...';

            fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
                .then(function (response) {
                    return response.json().then(function (data) {
                        return { ok: response.ok, data: data };
                    });
                })
                .then(function (result) {
                    if (!result.ok) {
                        setStatus('error', result.data.error || 'Could not send your request. Please try WhatsApp or call us.');
                        return;
                    }
                    const ref = result.data.reference ? ' (Ref: ' + result.data.reference + ')' : '';
                    const waSummary =
                        'Hi Rammutle Enterprise' + ref + ',\n' +
                        'Name: ' + payload.name + '\n' +
                        'Service: ' + payload.service + '\n' +
                        (payload.area ? 'Area: ' + payload.area + '\n' : '') +
                        (payload.phone ? 'Phone: ' + payload.phone + '\n' : '') +
                        'Details: ' + payload.message;
                    setStatus('success', (result.data.message || 'Quote request received!') + ref, waSummary);
                    form.reset();
                })
                .catch(function () {
                    setStatus('error', 'Network error sending your request. You can message us directly on WhatsApp below.',
                        'Hi Rammutle Enterprise, I need a quote for ' + payload.service + ': ' + payload.message);
                })
                .finally(function () {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalLabel;
                });
        });
    }

    // Pre-select service dropdown from ?service= query string (multipage contact routing)
    function initServiceFromQuery() {
        const serviceSelect = document.getElementById('service');
        if (!serviceSelect || typeof URLSearchParams === 'undefined') return;
        const params = new URLSearchParams(window.location.search);
        const requested = params.get('service');
        if (!requested) return;
        const matched = Array.from(serviceSelect.options).find(function (opt) {
            return opt.value.toLowerCase() === requested.toLowerCase();
        });
        if (matched) {
            serviceSelect.value = matched.value;
        }
    }

    // Category filter tabs on projects.html
    function initProjectFilters() {
        const filterBtns = document.querySelectorAll('.project-filter-btn');
        const cards = document.querySelectorAll('.projects-grid .project-card');
        const countEl = document.getElementById('projectCount');
        if (filterBtns.length === 0 || cards.length === 0) return;

        function applyFilter(category) {
            let visible = 0;
            cards.forEach(function (card) {
                const cardCat = (card.getAttribute('data-category') || '').trim();
                const show = category === 'All' || cardCat === category;
                card.style.display = show ? '' : 'none';
                if (show) visible += 1;
            });
            filterBtns.forEach(function (btn) {
                const active = btn.getAttribute('data-filter') === category;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            if (countEl) {
                countEl.textContent = visible + (visible === 1 ? ' project' : ' projects');
            }
        }

        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                applyFilter(btn.getAttribute('data-filter') || 'All');
            });
        });

        applyFilter('All');
    }

    function init() {
        initHeroSlideshow();
        initContactForm();
        initServiceFromQuery();
        initProjectFilters();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();