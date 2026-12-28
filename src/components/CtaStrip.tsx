import { Link } from 'react-router-dom';

interface SecondaryLink {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
}

interface CtaStripProps {
  ariaLabel: string;
  kicker: string;
  title: string;
  description: string;
  secondaryLink: SecondaryLink;
}

export function CtaStrip({
  ariaLabel,
  kicker,
  title,
  description,
  secondaryLink
}: CtaStripProps) {
  return (
    <section className="cta-strip" aria-label={ariaLabel}>
      <div className="cta-strip-inner">
        <div>
          <span className="kicker kicker--light">{kicker}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="cta-strip-actions">
          <Link to="/contact" className="btn btn--light btn--lg">
            Request a Free Quote
          </Link>
          {secondaryLink.to ? (
            <Link to={secondaryLink.to} className="arrow-link arrow-link--light">
              {secondaryLink.label} <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          ) : (
            <a
              href={secondaryLink.href}
              className="arrow-link arrow-link--light"
              target={secondaryLink.external ? '_blank' : undefined}
              rel={secondaryLink.external ? 'noopener noreferrer' : undefined}
            >
              {secondaryLink.label} <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
