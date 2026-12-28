import { Link } from 'react-router-dom';
import { CtaStrip } from '../components/CtaStrip';
import { PROCESS_STEPS, SERVICES, STANDARDS } from '../data/siteData';

export function ServicesPage() {
  return (
    <>
      <section className="page-header" aria-label="Services overview">
        <div className="page-header-inner">
          <div>
            <span className="kicker">Our Services</span>
            <h1>
              Built cleanly. <span>Scoped clearly.</span>
            </h1>
          </div>
          <p>
            Four core construction disciplines delivered under one accountable team across
            Vanderbijlpark, the Vaal Triangle, and greater Gauteng—from structural brickwork to
            finishing coats.
          </p>
        </div>
      </section>

      <section className="band band--white" aria-label="Detailed service breakdown">
        <div className="shell">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className={`service-detail-block${service.reverse ? ' service-detail-block--reverse' : ''}`}
            >
              <div className="service-detail-media">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="service-detail-copy">
                <span className="kicker">{service.kicker}</span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <ul className="service-scope-rows">
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>
                      <span>{bullet}</span>
                      <i className="fa-solid fa-check" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contact?service=${encodeURIComponent(service.serviceParam)}`}
                  className="btn btn--primary"
                >
                  {service.quoteLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band band--navy" aria-label="How we deliver">
        <div className="shell">
          <div className="band-head band-head--dark">
            <div>
              <span className="kicker kicker--light">How We Work</span>
              <h2>Four Predictable Stages</h2>
            </div>
            <div className="band-head-right">
              <p>
                Every build, repaint, or commercial renovation follows the same transparent workflow
                led directly by our partners.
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

      <section className="band band--concrete" aria-label="Why choose Rammutle Enterprise">
        <div className="shell">
          <div className="band-head">
            <div>
              <span className="kicker">Standards</span>
              <h2>Why Clients Work With Us</h2>
            </div>
            <div className="band-head-right">
              <p>
                Practical accountability across every trade, budget, and timeline—without layers of
                middle management.
              </p>
            </div>
          </div>

          <div className="ledger-grid">
            {STANDARDS.map((item) => (
              <div key={item.title} className="ledger-item ledger-item--light">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip
        ariaLabel="Request a quote"
        kicker="Start Your Project"
        title="Need a written quote?"
        description="Share your scope, photos, or plans and we will get back to you within one business day across Vanderbijlpark and Gauteng."
        secondaryLink={{
          label: 'View recent work',
          to: '/projects'
        }}
      />
    </>
  );
}
