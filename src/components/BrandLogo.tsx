import { Link } from 'react-router-dom';
import rammutleLogoNavy from '../assets/rammutle-logo-navy.png';

export function BrandLogo() {
  return (
    <Link to="/" className="brand-mark" aria-label="Rammutle Enterprise Home">
      <img
        src={rammutleLogoNavy}
        alt="Rammutle Enterprise"
        className="brand-logo-img"
        width={164}
        height={40}
      />
    </Link>
  );
}
