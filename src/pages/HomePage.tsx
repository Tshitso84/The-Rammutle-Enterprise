import { Link } from 'react-router-dom';
import { CtaStrip } from '../components/CtaStrip';
import { ProjectCard } from '../components/ProjectCard';
import { StatsStrip } from '../components/StatsStrip';
import {
  CAPABILITIES,
  COMPANY,
  MEDIA,
  PROCESS_STEPS,
  PROJECTS,
  buildWhatsAppUrl,
  type ProjectItem
} from '../data/siteData';

interface HomePageProps {
  likedSet: Set<string>;
  onToggleLike: (id: string) => void;
  onOpenProject: (project: ProjectItem) => void;
  onShareProject: (project: ProjectItem) => void;
}

export function HomePage({
  likedSet,
  onToggleLike,
  onOpenProject,
  onShareProject
}: HomePageProps) {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <>
      <section className="monograph-hero" aria-label="Introduction">
        <div className="monograph-hero-top">
          <div>
            <span className="kicker kicker--muted">
              Vanderbijlpark &middot; Vaal Triangle &middot; Gauteng
            </span>
            <h1>
              Built for the Vaal. <span>Engineered to last.</span>
            </h1>
          </div>

          <div className="monograph-hero-aside">
            <p>
              Full-service residential and commercial construction delivered with itemized quotes,
              honest scheduling, and skilled local trades.
            </p>
            <div className="monograph-hero-actions">
              <Link to="/contact" className="btn btn--primary btn--lg">
                Request a Free Quote
              </Link>
              <a href={COMPANY.phoneHref} className="arrow-link">
                Call {COMPANY.phoneDisplay}{' '}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="monograph-hero-media">
          <img
            src={MEDIA.heroBuild}
            alt="Contemporary white stucco and charcoal steel residence completed by Rammutle Enterprise"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      <StatsStrip />

      <section className="band band--white" aria-label="Core capabilities">
        <div className="shell">
          <div className="band-head">
            <div>
              <span className="kicker">Capabilities</span>
              <h2>What We Build &amp; Restore</h2>
            </div>
            <div className="band-head-right">
              <p>
                Coordinated construction, painting, and remodeling managed under one accountable team
                from site walk-through to final sign-off.
              </p>
              <Link to="/services" className="arrow-link">
                All services <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="capability-list">
            {CAPABILITIES.map((cap) => (
              <Link key={cap.num} to={cap.to} className="capability-row">
                <span className="capability-num">{cap.num}</span>
                <h3>{cap.title}</h3>
                <p>{cap.summary}</p>
                <span className="capability-scope">{cap.scope}</span>
                <span className="capability-arrow" aria-hidden="true">
                  <i className="fa-solid fa-arrow-right" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--concrete" aria-label="Selected projects">
        <div className="shell">
          <div className="band-head">
            <div>
              <span className="kicker">Selected Work</span>
              <h2>Built Across Gauteng</h2>
            </div>
            <div className="band-head-right">
              <p>
                Residential builds, commercial interiors, and finishing work. Select any project for
                scope highlights or a similar quote.
              </p>
              <Link to="/projects" className="arrow-link">
                Full portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="projects-grid projects-grid--featured">
            {featuredProjects.map((project) => (
              <div key={project.id} className="project-item">
                <ProjectCard
                  project={project}
                  isLiked={likedSet.has(project.id)}
                  onToggleLike={onToggleLike}
                  onOpen={onOpenProject}
                  onShare={onShareProject}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--navy" aria-label="How we work">
        <div className="shell">
          <div className="band-head band-head--dark">
            <div>
              <span className="kicker kicker--light">How We Deliver</span>
              <h2>Clear From First Call to Handover</h2>
            </div>
            <div className="band-head-right">
              <p>
                No guesswork or hidden add-ons. Every project follows four straightforward stages
                managed directly by our partners.
              </p>
            </div>
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="process-step">
                <span className="process-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--white" id="about" aria-label="About Rammutle Enterprise">
        <div className="shell">
          <div className="editorial-split">
            <div className="editorial-media">
              <img
                src={MEDIA.aboutTeam}
                alt="Rammutle Enterprise project lead and architect reviewing printed floor plans inside a newly built home"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="editorial-body">
              <span className="kicker">Our Practice</span>
              <h2>Hands-On Leadership on Every Build</h2>
              <p>
                Founded in Vanderbijlpark in 2023, The Rammutle Enterprise (Pty) Ltd unites
                experienced builders, designers, and project directors to deliver durable
                residential and commercial work across the Vaal Triangle and Gauteng.
              </p>

              <div className="editorial-quote">
                <blockquote>
                  &ldquo;With a team of highly skilled personnel, they deliver timeously, striving
                  for client satisfaction, every time.&rdquo;
                </blockquote>
                <cite>David W. &middot; Residential client</cite>
                <Link to="/team" className="arrow-link">
                  Meet the partners <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaStrip
        ariaLabel="Request a quote"
        kicker="Start Your Project"
        title="Ready for an itemized quote?"
        description="Tell us what you are planning in Vanderbijlpark, Vereeniging, Sasolburg, or greater Gauteng and we will respond within one business day."
        secondaryLink={{
          label: 'Message on WhatsApp',
          href: buildWhatsAppUrl(
            'Hi Rammutle Enterprise, I would like to request a quote.'
          ),
          external: true
        }}
      />
    </>
  );
}
