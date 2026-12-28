import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const isContactPage = pathname === '/contact';

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 60);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function handleOutsideClick(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [menuOpen]);

  return (
    <header ref={headerRef} className={`navigation${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <BrandLogo />

        <div className="nav-wrapper">
          <button
            type="button"
            className={`menu-toggle${menuOpen ? ' active' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="primary-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav aria-label="Main navigation">
            <ul className={`nav-menu${menuOpen ? ' active' : ''}`} id="primary-menu">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                  onClick={() => setMenuOpen(false)}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/services"
                  className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                  onClick={() => setMenuOpen(false)}
                >
                  Services
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/projects"
                  className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                  onClick={() => setMenuOpen(false)}
                >
                  Projects
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/team"
                  className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                  onClick={() => setMenuOpen(false)}
                >
                  Our Team
                </NavLink>
              </li>
              <li className="nav-cta-item">
                <Link
                  to="/contact"
                  className={`btn btn--sm ${isContactPage ? 'btn--accent' : 'btn--primary'}`}
                  aria-current={isContactPage ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  Request Quote
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
