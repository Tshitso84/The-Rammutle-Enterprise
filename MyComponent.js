(function () {
    'use strict';

    const LIKED_KEY = 'rammutle_saved_projects';
    const projectModal = document.getElementById('projectModal');
    const shareModal = document.getElementById('shareModal');
    const copyFeedback = document.getElementById('copyFeedback');
    const copyBtn = document.getElementById('copyShareLinkBtn');

    let activeProjectCategory = 'General Inquiry';

    function getLikedIds() {
        try {
            const raw = localStorage.getItem(LIKED_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function saveLikedIds(ids) {
        try {
            localStorage.setItem(LIKED_KEY, JSON.stringify(ids));
        } catch (e) {
            // Ignore storage errors in restricted contexts
        }
    }

    function selectServiceAndScroll(serviceName) {
        const serviceSelect = document.getElementById('service');
        const contactSection = document.getElementById('contact');
        if (serviceSelect && serviceName) {
            const matched = Array.from(serviceSelect.options).some(function (opt) {
                return opt.value === serviceName;
            });
            serviceSelect.value = matched ? serviceName : 'General Inquiry';
        }
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(function () {
                const nameInput = document.getElementById('name');
                if (nameInput) nameInput.focus({ preventScroll: true });
            }, 500);
        } else {
            const query = serviceName ? '?service=' + encodeURIComponent(serviceName) : '';
            window.location.href = 'contact.html' + query;
        }
    }

    window.selectServiceAndScroll = selectServiceAndScroll;

    function openProjectModal(card) {
        if (!projectModal || !card) return;
        const title = card.getAttribute('data-title') || '';
        const category = card.getAttribute('data-category') || 'General Inquiry';
        const location = card.getAttribute('data-location') || '';
        const image = card.getAttribute('data-image') || '';
        const description = card.getAttribute('data-description') || '';
        const highlightsRaw = card.getAttribute('data-highlights') || '';

        activeProjectCategory = category;

        const imgEl = document.getElementById('projectModalImage');
        const titleEl = document.getElementById('projectModalTitle');
        const catEl = document.getElementById('projectModalCategory');
        const locEl = document.getElementById('projectModalLocation');
        const descEl = document.getElementById('projectModalDescription');
        const listEl = document.getElementById('projectModalHighlights');
        const waEl = document.getElementById('projectModalWhatsApp');

        if (imgEl) {
            imgEl.src = image;
            imgEl.alt = title;
        }
        if (titleEl) titleEl.textContent = title;
        if (catEl) catEl.textContent = category;
        if (locEl) locEl.textContent = location;
        if (descEl) descEl.textContent = description;

        if (listEl) {
            listEl.textContent = '';
            highlightsRaw.split('|').forEach(function (item) {
                const trimmed = item.trim();
                if (!trimmed) return;
                const li = document.createElement('li');
                const icon = document.createElement('i');
                icon.className = 'fa-solid fa-check';
                icon.setAttribute('aria-hidden', 'true');
                li.appendChild(icon);
                li.appendChild(document.createTextNode(' ' + trimmed));
                listEl.appendChild(li);
            });
        }

        if (waEl) {
            const waText = 'Hi Rammutle Enterprise, I am interested in a project similar to: ' + title + '.';
            waEl.href = 'https://wa.me/27838561252?text=' + encodeURIComponent(waText);
        }

        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
        if (!projectModal) return;
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function openShareModal(title) {
        if (!shareModal) return;
        const baseUrl = window.location.origin + window.location.pathname;
        const isProjectsPage = /\/projects(\.html)?$/i.test(window.location.pathname);
        const shareUrl = isProjectsPage ? baseUrl : baseUrl + '#projects';
        const shareText = (title ? title + ' — ' : '') + 'The Rammutle Enterprise (Construction, Painting & Remodeling)';

        const linkEl = document.getElementById('shareLink');
        const waEl = document.getElementById('shareWhatsApp');
        const twEl = document.getElementById('shareTwitter');
        const fbEl = document.getElementById('shareFacebook');

        if (linkEl) linkEl.textContent = shareUrl;
        if (waEl) waEl.href = 'https://wa.me/?text=' + encodeURIComponent(shareText + ' ' + shareUrl);
        if (twEl) twEl.href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(shareText) + '&url=' + encodeURIComponent(shareUrl);
        if (fbEl) fbEl.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl);
        if (copyFeedback) copyFeedback.textContent = '';

        shareModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeShareModal() {
        if (!shareModal) return;
        shareModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function copyShareLink() {
        const linkEl = document.getElementById('shareLink');
        if (!linkEl) return;
        const text = linkEl.textContent || '';

        function showFeedback(msg) {
            if (copyFeedback) copyFeedback.textContent = msg;
            if (copyBtn) {
                const orig = copyBtn.getAttribute('aria-label') || 'Copy share link';
                copyBtn.setAttribute('aria-label', msg);
                setTimeout(function () {
                    copyBtn.setAttribute('aria-label', orig);
                }, 2000);
            }
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                showFeedback('Link copied to clipboard.');
            }).catch(function () {
                showFeedback('Select and copy the link above.');
            });
        } else {
            const temp = document.createElement('textarea');
            temp.value = text;
            temp.setAttribute('readonly', '');
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            try {
                document.execCommand('copy');
                showFeedback('Link copied to clipboard.');
            } catch (e) {
                showFeedback('Select and copy the link above.');
            }
            document.body.removeChild(temp);
        }
    }

    // Wire project cards
    document.querySelectorAll('.project-card').forEach(function (card) {
        card.addEventListener('click', function (e) {
            if (e.target.closest('.action-btn')) return;
            openProjectModal(card);
        });
        card.addEventListener('keydown', function (e) {
            if (e.target.closest('.action-btn')) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProjectModal(card);
            }
        });
    });

    // Wire saved/like buttons with localStorage persistence
    const likedIds = new Set(getLikedIds());
    document.querySelectorAll('.heart-btn').forEach(function (btn) {
        const card = btn.closest('.project-card');
        const id = card ? card.getAttribute('data-project-id') : null;
        const svgPath = btn.querySelector('path');

        function syncLikeState() {
            const isLiked = id && likedIds.has(id);
            btn.classList.toggle('is-liked', Boolean(isLiked));
            btn.setAttribute('aria-pressed', isLiked ? 'true' : 'false');
            if (svgPath) svgPath.setAttribute('fill', isLiked ? 'currentColor' : 'none');
        }

        syncLikeState();

        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (!id) return;
            if (likedIds.has(id)) {
                likedIds.delete(id);
            } else {
                likedIds.add(id);
            }
            saveLikedIds(Array.from(likedIds));
            syncLikeState();
        });
    });

    // Wire share buttons
    document.querySelectorAll('.share-btn').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            openShareModal(btn.getAttribute('data-share-title') || '');
        });
    });

    // Modal controls
    const closeProjectBtn = document.getElementById('closeProjectModal');
    const closeShareBtn = document.getElementById('closeShareModal');
    const projectQuoteBtn = document.getElementById('projectModalQuoteBtn');

    if (closeProjectBtn) closeProjectBtn.addEventListener('click', closeProjectModal);
    if (closeShareBtn) closeShareBtn.addEventListener('click', closeShareModal);
    if (copyBtn) copyBtn.addEventListener('click', copyShareLink);

    if (projectQuoteBtn) {
        projectQuoteBtn.addEventListener('click', function () {
            closeProjectModal();
            selectServiceAndScroll(activeProjectCategory);
        });
    }

    if (projectModal) {
        projectModal.addEventListener('click', function (e) {
            if (e.target === projectModal) closeProjectModal();
        });
    }

    if (shareModal) {
        shareModal.addEventListener('click', function (e) {
            if (e.target === shareModal) closeShareModal();
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeProjectModal();
            closeShareModal();
        }
    });
})();
