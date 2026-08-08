(function () {
    'use strict';

    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navigation = document.querySelector('.navigation');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            const expanded = menuToggle.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', expanded);
        });

        menuToggle.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                menuToggle.click();
            }
        });
    }

    if (navigation) {
        let lastScroll = 0;
        let isCentered = false;
        const navWrapper = document.querySelector('.nav-wrapper');
        const logo = document.querySelector('.logo');
        
        if (logo) {
            gsap.set(logo, { yPercent: -50 });
        }
        
        window.addEventListener('scroll', function () {
            const currentScroll = window.pageYOffset;
            const heroHeight = window.innerHeight;
            const isMobile = window.innerWidth <= 768;
            
            if (currentScroll > heroHeight * 0.85) {
                navigation.classList.add('scrolled');
                if (!isCentered && logo && navWrapper && !isMobile) {
                    isCentered = true;
                    gsap.to(logo, {
                        left: '50%',
                        xPercent: -50,
                        yPercent: -50,
                        duration: 0.7,
                        ease: 'power3.out'
                    });
                    gsap.to(navWrapper, {
                        x: '120%',
                        opacity: 0,
                        duration: 0.6,
                        ease: 'power3.inOut'
                    });
                }
            } else {
                navigation.classList.remove('scrolled');
                if (isCentered && logo && navWrapper && !isMobile) {
                    isCentered = false;
                    gsap.to(logo, {
                        left: '2rem',
                        xPercent: 0,
                        yPercent: -50,
                        duration: 0.7,
                        ease: 'power3.out'
                    });
                    gsap.to(navWrapper, {
                        x: '0%',
                        opacity: 1,
                        duration: 0.6,
                        ease: 'power3.inOut'
                    });
                }
            }
            
            lastScroll = currentScroll;
        }, { passive: true });
        
        function showNavBackground() {
            navigation.classList.add('nav-hover');
        }
        
        function hideNavBackground() {
            navigation.classList.remove('nav-hover');
        }
        
        if (navWrapper && navigation) {
            navWrapper.addEventListener('mouseenter', showNavBackground);
            navWrapper.addEventListener('mouseleave', hideNavBackground);
        }
        
        if (logo && navigation) {
            logo.addEventListener('mouseenter', showNavBackground);
            logo.addEventListener('mouseleave', hideNavBackground);
        }
    }

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    });

    document.addEventListener('click', function (e) {
        if (navMenu.classList.contains('active') &&
            !navigation.contains(e.target)) {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        }
    });

   const statItems = document.querySelectorAll('.stat-item');
    const statNumbers = document.querySelectorAll('.stat-item h2');

    function animateCount(el, target, suffix, duration) {
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Cubic ease-out curve for smooth slow-down
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(target * eased);
            
            el.textContent = `${current}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = `${target}${suffix}`;
            }
        }

        requestAnimationFrame(update);
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Reveal all cards with stagger
                statItems.forEach((item) => item.classList.add('visible'));

                // Trigger smooth counter animations
                statNumbers.forEach((num) => {
                    const target = parseInt(num.getAttribute('data-count'), 10);
                    const suffix = num.getAttribute('data-suffix') || '';
                    if (!isNaN(target)) {
                        animateCount(num, target, suffix, 2200);
                    }
                });

                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const statsSection = document.querySelector('.stats-banner-container');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    function initHeroAnimations() {
        const heroSlides = document.querySelectorAll('.hero-slide');
        const heroTitleLines = document.querySelectorAll('.hero-title-line');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const indicators = document.querySelectorAll('.hero-indicator');
        const heroContainer = document.querySelector('.hero-container');
        const testimonialBadge = document.querySelector('.hero-testimonial-badge');
        const testimonialQuote = document.querySelector('.testimonial-badge-quote');
        const testimonialAuthor = document.querySelector('.testimonial-badge-author');

        if (heroSlides.length === 0 || heroTitleLines.length === 0 || !heroSubtitle) return;

        gsap.registerPlugin(ScrollTrigger);

        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        heroTl
            .fromTo(heroSlides, 
                { scale: 1.2 }, 
                { scale: 1, duration: 1.8, ease: 'power2.out' }
            )
            .fromTo(heroTitleLines, 
                { y: 120, opacity: 0, rotateX: 15 }, 
                { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15 }, 
                '-=1.2'
            )
            .fromTo(heroSubtitle, 
                { y: 40, opacity: 0 }, 
                { y: 0, opacity: 0.95, duration: 1 }, 
                '-=0.7'
            );

        const activeSlide = document.querySelector('.hero-slide.active');
        if (activeSlide) {
            gsap.to(activeSlide, {
                yPercent: 12,
                ease: 'none',
                scrollTrigger: {
                    trigger: heroContainer,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }

        gsap.to('.hero-content', {
            y: 80,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
                trigger: heroContainer,
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });

        let currentSlide = 0;
        const totalSlides = heroSlides.length;
        let slideInterval;
        let isTransitioning = false;

        function updateTestimonialBadge(slideEl, delaySeconds) {
            delaySeconds = delaySeconds || 0;
            if (!testimonialBadge || !testimonialQuote || !testimonialAuthor) return;
            const raw = slideEl.getAttribute('data-testimonial');
            if (!raw) return;
            let data;
            try {
                data = JSON.parse(raw);
            } catch (e) {
                return;
            }
            const stars = '⭐'.repeat(data.stars || 5);
            gsap.to(testimonialBadge, {
                opacity: 0,
                y: 10,
                duration: 0.6,
                ease: 'power2.in',
                delay: delaySeconds,
                onComplete: function () {
                    testimonialQuote.textContent = data.quote || '';
                    testimonialAuthor.innerHTML = `— ${data.author || ''} <span class="stars" aria-label="${data.stars || 5} out of 5 stars">${stars}</span>`;
                    gsap.to(testimonialBadge, {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out'
                    });
                }
            });
        }

        function goToSlide(index) {
            if (isTransitioning || index === currentSlide) return;
            isTransitioning = true;

            const outgoing = heroSlides[currentSlide];
            const incoming = heroSlides[index];
            const newSubtitle = incoming.getAttribute('data-subtitle') || '';

            gsap.to(outgoing, {
                opacity: 0,
                duration: 8,
                ease: 'power1.inOut',
                onComplete: function () {
                    outgoing.classList.remove('active');
                }
            });

            gsap.fromTo(incoming, 
                { opacity: 0, scale: 1.05 },
                { 
                    opacity: 1, 
                    scale: 1, 
                    duration: 8, 
                    ease: 'power1.inOut',
                    onStart: function () {
                        incoming.classList.add('active');
                    },
                    onComplete: function () {
                        isTransitioning = false;
                    }
                }
            );

            if (heroSubtitle && newSubtitle) {
                gsap.to(heroSubtitle, {
                    opacity: 0,
                    y: -10,
                    duration: 0.8,
                    ease: 'power2.in',
                    delay: 3.5,
                    onComplete: function () {
                        heroSubtitle.textContent = newSubtitle;
                        gsap.fromTo(heroSubtitle, 
                            { opacity: 0, y: 10 },
                            { opacity: 0.95, y: 0, duration: 1.2, ease: 'power2.out' }
                        );
                    }
                });
            }

            updateTestimonialBadge(incoming, 4);

            ScrollTrigger.refresh();

            indicators.forEach(function (ind, i) {
                ind.classList.toggle('active', i === index);
            });

            currentSlide = index;
        }

        function nextSlide() {
            const next = (currentSlide + 1) % totalSlides;
            goToSlide(next);
        }

        function startSlideshow() {
            slideInterval = setInterval(nextSlide, 12000);
        }

        function stopSlideshow() {
            clearInterval(slideInterval);
        }

        indicators.forEach(function (indicator) {
            indicator.addEventListener('click', function () {
                const index = parseInt(this.getAttribute('data-index'), 10);
                if (!isNaN(index)) {
                    stopSlideshow();
                    goToSlide(index);
                    startSlideshow();
                }
            });
        });

        if (heroContainer) {
            heroContainer.addEventListener('mouseenter', stopSlideshow);
            heroContainer.addEventListener('mouseleave', startSlideshow);
            heroContainer.addEventListener('touchstart', stopSlideshow, { passive: true });
            heroContainer.addEventListener('touchend', function () {
                setTimeout(startSlideshow, 3000);
            });
        }

        startSlideshow();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeroAnimations);
    } else {
        initHeroAnimations();
    }
})();