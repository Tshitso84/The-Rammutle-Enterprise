function openModal(projectId, event) {
    if (event) event.preventDefault();
    const modal = document.getElementById('shareModal');
    const link = document.getElementById('shareLink');
    modal.classList.add('active');
    link.textContent = 'https://yourwebsite.com/project/' + projectId;
}

function closeModal() {
    const modal = document.getElementById('shareModal');
    modal.classList.remove('active');
}

function copyLink() {
    const linkText = document.getElementById('shareLink').textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(linkText).then(function () {
            const btn = document.querySelector('.copy-btn');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1f7a8c" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>';
            setTimeout(function () {
                btn.innerHTML = originalHTML;
            }, 1500);
        });
    } else {
        alert('Link copied: ' + linkText);
    }
}

window.onclick = function (event) {
    const modal = document.getElementById('shareModal');
    if (event.target === modal) {
        closeModal();
    }
};

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

document.querySelectorAll('.heart-icon').forEach(function (icon) {
    icon.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const svg = this;
        const path = svg.querySelector('path');
        if (path) {
            const currentFill = path.getAttribute('fill');
            path.setAttribute('fill', currentFill === 'red' ? 'none' : 'red');
        }
    });
});
