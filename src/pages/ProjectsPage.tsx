import { useState } from 'react';
import { CtaStrip } from '../components/CtaStrip';
import { ProjectCard } from '../components/ProjectCard';
import {
  PROJECT_FILTERS,
  PROJECTS,
  buildWhatsAppUrl,
  type ProjectCategory,
  type ProjectItem
} from '../data/siteData';

interface ProjectsPageProps {
  likedSet: Set<string>;
  onToggleLike: (id: string) => void;
  onOpenProject: (project: ProjectItem) => void;
  onShareProject: (project: ProjectItem) => void;
}

export function ProjectsPage({
  likedSet,
  onToggleLike,
  onOpenProject,
  onShareProject
}: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <>
      <section className="page-header" aria-label="Portfolio overview">
        <div className="page-header-inner">
          <div>
            <span className="kicker">Project Archive</span>
            <h1>
              Work built across <span>Gauteng.</span>
            </h1>
          </div>
          <p>
            Explore residential additions, commercial interiors, exterior coatings, and structural
            site work. Filter by trade or select any card for scope details.
          </p>
        </div>
      </section>

      <section className="band band--white" aria-label="Completed project gallery">
        <div className="shell">
          <div className="project-filter-bar">
            <div className="project-filter-tabs" role="group" aria-label="Filter projects by category">
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    className={`project-filter-btn${isActive ? ' is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
            <span id="projectCount" className="project-filter-count" aria-live="polite">
              {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
            </span>
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isLiked={likedSet.has(project.id)}
                onToggleLike={onToggleLike}
                onOpen={onOpenProject}
                onShare={onShareProject}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaStrip
        ariaLabel="Request a quote"
        kicker="Planning Something Similar?"
        title="Let’s price your project."
        description="Send us a short note or site photos and we will provide an itemized written quote within one business day."
        secondaryLink={{
          label: 'Message on WhatsApp',
          href: buildWhatsAppUrl(
            'Hi Rammutle Enterprise, I would like to discuss a project.'
          ),
          external: true
        }}
      />
    </>
  );
}
