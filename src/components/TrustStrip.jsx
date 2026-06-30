import { company, certifications } from '../data/siteData';
import Badge from './Badge';

export default function TrustStrip() {
  const activeCerts = certifications.filter((c) => c.verified && c.badge);

  return (
    <section
      aria-label="Certifications and identifiers"
      className="bg-navy-light border-t border-b border-gold/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm">
          {activeCerts.map((cert) => (
            <Badge key={cert.abbrev} variant="light" size="md">
              <svg
                className="w-4 h-4 text-gold"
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
            </Badge>
          ))}
          <span className="text-white/60 hidden sm:inline" aria-hidden="true">
            |
          </span>
          <span className="text-white/90">
            <span className="text-white/60 mr-1">UEI:</span>
            {company.uei}
          </span>
          <span className="text-white/90">
            <span className="text-white/60 mr-1">CAGE:</span>
            {company.cage}
          </span>
        </div>
      </div>
    </section>
  );
}
