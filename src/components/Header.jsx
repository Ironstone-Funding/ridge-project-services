import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { company } from '../data/siteData';
import logoWhite from '../assets/logo-white.svg';

const navLinks = [
  { to: '/about', label: 'About' },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/past-performance', label: 'Past Performance' },
  { to: '/contracts', label: 'Contracts' },
  { to: '/capability-statement', label: 'Capability Statement' },
  { to: '/teaming', label: 'Teaming' },
  { to: '/news', label: 'News' },
  { to: '/careers', label: 'Careers' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Utility bar */}
      <div className="bg-navy text-white/80 text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex justify-between items-center">
          <span>Woman-Owned Small Business (WOSB) | EDWOSB</span>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${company.phone}`}
              className="hover:text-white transition-colors"
            >
              {company.phone}
            </a>
            <span className="text-white/40" aria-hidden="true">|</span>
            <a
              href={`mailto:${company.email}`}
              className="hover:text-white transition-colors"
            >
              {company.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header className="bg-navy-light sticky top-0 z-50 shadow-lg">
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          aria-label="Primary navigation"
        >
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0" aria-label="Ridge Project Services home">
              <img
                src={logoWhite}
                alt="Ridge Project Services"
                className="h-10 lg:h-12 w-auto"
              />
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-3 py-2 text-sm font-medium rounded transition-colors ${
                      isActive
                        ? 'text-gold'
                        : 'text-white/90 hover:text-gold'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="ml-3 bg-gold hover:bg-gold-dark text-white font-semibold px-5 py-2 rounded text-sm transition-colors"
              >
                Contact Us
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden text-white p-2 rounded hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile nav */}
          {mobileOpen && (
            <div id="mobile-menu" className="lg:hidden pb-4 border-t border-white/10">
              <div className="pt-3 space-y-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 text-base font-medium rounded transition-colors ${
                        isActive
                          ? 'text-gold bg-white/5'
                          : 'text-white/90 hover:text-gold hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block mx-4 mt-3 bg-gold hover:bg-gold-dark text-white font-semibold px-5 py-2.5 rounded text-center transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
