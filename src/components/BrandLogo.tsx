import { Link } from 'react-router-dom';

export function BrandLogo() {
  return (
    <Link to="/" className="brand-mark" aria-label="Rammutle Enterprise Home">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="0" y="0" width="24" height="24" rx="2" fill="#0f1c2e" />
        <path
          d="M5 18V6h8c2.6 0 4.2 1.5 4.2 3.8 0 1.8-1 3.1-2.6 3.5L18 18h-3l-3-4.2H8V18H5zm3-6.6h4.5c1.1 0 1.8-.6 1.8-1.6S13.6 8.2 12.5 8.2H8v3.2z"
          fill="#ffffff"
        />
        <rect x="5" y="19.5" width="13" height="1.5" fill="#3b82f6" />
      </svg>
      <span>RAMMUTLE</span>
    </Link>
  );
}
