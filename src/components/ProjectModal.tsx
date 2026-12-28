import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { buildWhatsAppUrl, type ProjectItem } from '../data/siteData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const navigate = useNavigate();

  useEffect(() => {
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

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="projectModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content modal-content--wide">
        <button
          type="button"
          className="close-btn"
          aria-label="Close project details"
          onClick={onClose}
        >
          &times;
        </button>
        <img
          src={project.image}
          alt={project.title}
          className="project-modal-image"
          referrerPolicy="no-referrer"
        />
        <div className="project-modal-body">
          <div className="project-modal-meta">
            <span>{project.category}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{project.location}</span>
          </div>
          <h3 id="projectModalTitle">{project.title}</h3>
          <p>{project.description}</p>
          <ul className="project-modal-highlights">
            {project.highlights.map((item) => (
              <li key={item}>
                <i className="fa-solid fa-check" aria-hidden="true" /> {item}
              </li>
            ))}
          </ul>
          <div className="project-modal-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                onClose();
                navigate(`/contact?service=${encodeURIComponent(project.category)}`);
              }}
            >
              Request a Similar Quote
            </button>
            <a
              href={buildWhatsAppUrl(
                `Hi Rammutle Enterprise, I am interested in a project similar to: ${project.title}.`
              )}
              className="btn btn--whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
