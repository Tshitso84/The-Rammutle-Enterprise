import { Link } from 'react-router-dom';
import { CtaStrip } from '../components/CtaStrip';
import { COMPANY, MEDIA, PARTNERS, VALUES, buildWhatsAppUrl } from '../data/siteData';

export function TeamPage() {
  return (
    <>
      <section className="page-header" aria-label="Team introduction">
        <div className="page-header-inner">
          <div>
            <span className="kicker">Leadership</span>
            <h1>
              Built by people who <span>stand on site.</span>
            </h1>
          </div>
          <p>
            The Rammutle Enterprise is partner-led. Every homeowner and commercial client works
            directly with the decision-makers accountable for quality, budget, and delivery.
          </p>
        </div>
      </section>

      <section className="band band--white" aria-label="Company story">
        <div className="shell">
          <div className="editorial-split">
            <div className="editorial-media">
              <img
                src={MEDIA.aboutTeam}
                alt="Rammutle Enterprise leadership reviewing printed floor plans on site"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="editorial-body">
              <span className="kicker">Our Story</span>
              <h2>Local Roots, Disciplined Execution</h2>
              <p>
                Established in Vanderbijlpark in 2023, The Rammutle Enterprise (Pty) Ltd was formed
                to give property owners across the Vaal Triangle and Gauteng a straightforward
                alternative to fragmented contractors.
              </p>
              <p>
                Instead of juggling separate builders, painters, tilers, and project supervisors,
                clients deal with one aligned leadership group coordinating more than 20 vetted
                specialist trades.
              </p>
              <Link to="/services" className="arrow-link">
                Explore our services <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band band--concrete" aria-label="Operating principles">
        <div className="shell">
          <div className="band-head">
            <div>
              <span className="kicker">Principles</span>
              <h2>How We Run Every Site</h2>
            </div>
            <div className="band-head-right">
              <p>
                Three practical commitments that govern our quoting, communication, and
                workmanship.
              </p>
            </div>
          </div>

          <div className="values-grid">
            {VALUES.map((val) => (
              <div key={val.title} className="value-col">
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--white" aria-label="Executive partners">
        <div className="shell">
          <div className="band-head">
            <div>
              <span className="kicker">Partners</span>
              <h2>Leadership Team</h2>
            </div>
            <div className="band-head-right">
              <p>
                Connect directly with our partners for project scoping, architectural coordination,
                or site consultations.
              </p>
            </div>
          </div>

          <div className="team-grid">
            {PARTNERS.map((partner) => (
              <article key={partner.name} className="partner-card">
                <div className="partner-portrait">
                  <img
                    src={partner.image}
                    alt={partner.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="partner-role">{partner.role}</span>
                <h3>{partner.name}</h3>
                <p>{partner.bio}</p>
                <div className="partner-links">
                  <a href={COMPANY.phoneHref} aria-label={`Call ${partner.name}`}>
                    <i className="fa-solid fa-phone" aria-hidden="true" />
                  </a>
                  <a
                    href={buildWhatsAppUrl(partner.whatsappGreeting)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${partner.name}`}
                  >
                    <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                  </a>
                  <Link to="/contact" aria-label={`Send an inquiry to ${partner.name}`}>
                    <i className="fa-solid fa-envelope" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip
        ariaLabel="Book a consultation"
        kicker="Work With Us"
        title="Speak directly with our team."
        description="Book a site walk-through in Vanderbijlpark, Vereeniging, Sasolburg, or greater Gauteng."
        secondaryLink={{
          label: `Call ${COMPANY.phoneDisplay}`,
          href: COMPANY.phoneHref
        }}
      />
    </>
  );
}
