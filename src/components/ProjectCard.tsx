import type { ProjectItem } from '../data/siteData';

interface ProjectCardProps {
  project: ProjectItem;
  isLiked: boolean;
  onToggleLike: (id: string) => void;
  onOpen: (project: ProjectItem) => void;
  onShare: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  isLiked,
  onToggleLike,
  onOpen,
  onShare
}: ProjectCardProps) {
  return (
    <article
      className="project-card"
      role="button"
      tabIndex={0}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('.action-btn')) return;
        onOpen(project);
      }}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest('.action-btn')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
    >
      <div className="project-media">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="card-actions">
          <button
            type="button"
            className={`action-btn heart-btn${isLiked ? ' is-liked' : ''}`}
            aria-label={`Save ${project.title}`}
            aria-pressed={isLiked}
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike(project.id);
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill={isLiked ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          <button
            type="button"
            className="action-btn share-btn"
            aria-label={`Share ${project.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onShare(project);
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
          </button>
        </div>
      </div>

      <div className="project-caption">
        <div>
          <span className="project-meta">{project.cardMeta}</span>
          <h3 className="project-title">{project.title}</h3>
        </div>
        <i className="fa-solid fa-arrow-right project-open-icon" aria-hidden="true" />
      </div>
    </article>
  );
}
