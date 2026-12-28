import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { COMPANY, buildWhatsAppUrl } from '../data/siteData';

export function Footer() {
  const year = Math.max(2026, new Date().getFullYear());

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <BrandLogo />
          <p>
            Full-service building, painting, remodeling, and renovations across Vanderbijlpark, the
            Vaal Triangle, and Gauteng.
          </p>
        </div>

        <div className="footer-column">
          <h3>Navigation</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/team">Our Team</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Services</h3>
          <ul>
            <li><Link to="/services#building">Building &amp; Extensions</Link></li>
            <li><Link to="/services#painting">Interior &amp; Exterior Painting</Link></li>
            <li><Link to="/services#remodeling">Remodeling &amp; Repairs</Link></li>
            <li><Link to="/services#commercial">Commercial Renovations</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <ul>
            <li><a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a></li>
            <li>
              <a
                href={buildWhatsAppUrl('Hi Rammutle Enterprise, I would like to request a quote.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Chat
              </a>
            </li>
            <li><Link to="/contact">Request a Quote</Link></li>
            <li><Link to="/contact">{COMPANY.hoursShort}</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {year} {COMPANY.legalName}. All rights reserved.</span>
        <span>{COMPANY.fullAddress}</span>
      </div>
    </footer>
  );
}
