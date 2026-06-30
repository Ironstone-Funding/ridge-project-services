import { Link } from 'react-router-dom';
import { company, certifications } from '../data/siteData';
import logoWhite from '../assets/logo-white.svg';

const footerNav = {
  Company: [
    { to: '/about', label: 'About Us' },
    { to: '/capabilities', label: 'Capabilities' },
    { to: '/past-performance', label: 'Past Performance' },
    { to: '/news', label: 'News & Insights' },
    { to: '/careers', label: 'Careers' },
  ],
  'For Buyers': [
    { to: '/contracts', label: 'Contracts & Certifications' },
    { to: '/capability-statement', label: 'Capability Statement' },
    { to: '/teaming', label: 'Teaming & Partnerships' },
    { to: '/contact', label: 'Contact Us' },
  ],
};

export default function Footer() {
  const activeCerts = certifications.filter((c) => c.verified);

  return (
    <footer className="bg-navy text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" aria-label="Ridge Project Services home">
              <img
                src={logoWhite}
                alt="Ridge Project Services"
                className="h-10 w-auto mb-4"
              />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              {company.shortDescription}
            </p>
            <div className="flex flex-wrap gap-2">
              {activeCerts.map((cert) => (
                <span
                  key={cert.abbrev}
                  className="inline-flex items-center gap-1 bg-gold/15 text-gold text-xs font-semibold px-2.5 py-1 rounded-full"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {cert.abbrev}
                </span>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(footerNav).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-bold tracking-wider uppercase text-gold mb-4">
                {heading}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-gold mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a
                  href={`tel:${company.phone}`}
                  className="hover:text-white transition-colors flex items-start gap-2"
                >
                  <svg
                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="hover:text-white transition-colors flex items-start gap-2"
                >
                  <svg
                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {company.address.full}
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-white/50 space-y-1">
              <p>
                <span className="text-white/40">UEI:</span> {company.uei}
              </p>
              <p>
                <span className="text-white/40">CAGE:</span> {company.cage}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/50">
          <p>
            &copy; {new Date().getFullYear()} {company.legalName}. All rights
            reserved.
          </p>
          <p>Woman-Owned Small Business (WOSB) | EDWOSB Certified</p>
        </div>
      </div>
    </footer>
  );
}
