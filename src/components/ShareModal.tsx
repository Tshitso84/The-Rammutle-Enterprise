import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/siteData';

interface ShareModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ShareModal({ project, onClose }: ShareModalProps) {
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    setFeedback('');
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isStaticPagesHost = window.location.hostname.endsWith('github.io');
  const shareUrl = isStaticPagesHost
    ? `${window.location.origin}${window.location.pathname}#/projects`
    : `${window.location.origin}/projects`;
  const shareText = `${project.title} — The Rammutle Enterprise (Construction, Painting & Remodeling)`;

  async function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setFeedback('Link copied to clipboard.');
        return;
      }
      const temp = document.createElement('textarea');
      temp.value = shareUrl;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setFeedback('Link copied to clipboard.');
    } catch {
      setFeedback('Select and copy the link above.');
    }
  }

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shareModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button
          type="button"
          className="close-btn"
          aria-label="Close share dialog"
          onClick={onClose}
        >
          &times;
        </button>
        <h3 id="shareModalTitle">Share This Project</h3>
        <div className="social-icons">
          <a
            className="social-share-btn"
            href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on WhatsApp"
          >
            <i className="fa-brands fa-whatsapp" style={{ color: '#16a34a', fontSize: '1.2rem' }} aria-hidden="true" />
          </a>
          <a
            className="social-share-btn"
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on X"
          >
            <i className="fa-brands fa-x-twitter" style={{ color: '#0f1c2e', fontSize: '1.05rem' }} aria-hidden="true" />
          </a>
          <a
            className="social-share-btn"
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
          >
            <i className="fa-brands fa-facebook-f" style={{ color: '#1d4ed8', fontSize: '1.05rem' }} aria-hidden="true" />
          </a>
        </div>
        <div className="link-container">
          <span className="link-text">{shareUrl}</span>
          <button
            type="button"
            className="btn btn--ghost"
            title="Copy share link"
            aria-label={feedback || 'Copy share link'}
            onClick={handleCopy}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
            </svg>
          </button>
        </div>
        <p className="copy-feedback" aria-live="polite">
          {feedback}
        </p>
      </div>
    </div>
  );
}
