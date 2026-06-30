import { Helmet } from 'react-helmet-async';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import generateCapabilityPDF from '../utils/generateCapabilityPDF';
import { coreCompetencies, seoMeta } from '../data/siteData';

const icons = {
  clipboard: (
    <svg
      className="w-10 h-10"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
      />
    </svg>
  ),
  building: (
    <svg
      className="w-10 h-10"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
      />
    </svg>
  ),
  truck: (
    <svg
      className="w-10 h-10"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2m8-4h6l2 4m-6-4v4m0 0H9m8 0a2 2 0 104 0m-4 0a2 2 0 114 0M3 18a2 2 0 104 0m-4 0a2 2 0 114 0"
      />
    </svg>
  ),
  hardhat: (
    <svg
      className="w-10 h-10"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11 17.25A4.75 4.75 0 006.25 22H4v-2.25A4.75 4.75 0 018.75 15h6.5A4.75 4.75 0 0120 19.75V22h-2.25A4.75 4.75 0 0113 17.25M12 2v6m-4-2l1.5 4M16 6l-1.5 4M8 15h8"
      />
    </svg>
  ),
  leaf: (
    <svg
      className="w-10 h-10"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
      />
    </svg>
  ),
};

export default function Capabilities() {
  return (
    <>
      <Helmet>
        <title>{seoMeta.capabilities.title}</title>
        <meta name="description" content={seoMeta.capabilities.description} />
      </Helmet>

      {/* Hero banner */}
      <section className="bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Capabilities &amp; Services
            </h1>
            <p className="text-xl text-white/80 leading-relaxed max-w-2xl">
              Ridge Project Services delivers focused, reliable support across
              the service areas federal agencies depend on most. Every
              capability listed here is backed by hands-on federal experience
              and proven past performance.
            </p>
          </div>
        </div>
      </section>

      {/* Core competencies listing */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Core Competencies"
            subtitle="The specialized services we deliver to federal agencies every day."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {coreCompetencies.map((comp) => (
              <Card key={comp.title} hover padding="p-8 md:p-10">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 text-gold">
                    {icons[comp.icon] || icons.clipboard}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-navy mb-2">
                      {comp.title}
                    </h3>
                    <p className="text-navy/60 font-medium text-sm mb-3">
                      {comp.summary}
                    </p>
                    <p className="text-navy/70 leading-relaxed">
                      {comp.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Matters callout */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-navy-light rounded-lg p-8 md:p-12 text-white">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg
                  className="w-5 h-5 text-gold"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Why This Matters
              </h2>
            </div>
            <div className="space-y-4 text-white/80 leading-relaxed">
              <p>
                Generalist firms spread resources across dozens of service
                lines. That works for some agencies, but it introduces risk
                when your program requires deep, hands-on knowledge of
                federal facilities, construction oversight, or environmental
                compliance.
              </p>
              <p>
                Ridge stays focused on a core set of competencies so every
                project benefits from experienced personnel who have
                delivered similar work for similar agencies. Fewer service
                lines means less management overhead, faster ramp-up, and
                people who understand the regulatory and operational context
                of your mission from day one.
              </p>
              <p>
                When you work with a specialist, you get a team that has
                solved your type of problem before, not a team learning on
                your contract.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            See the Full Picture
          </h2>
          <div
            className="w-16 h-1 bg-gold rounded mx-auto mb-6"
            aria-hidden="true"
          />
          <p className="text-lg text-navy/70 max-w-2xl mx-auto mb-10">
            Download our capability statement for a printable summary of
            certifications, NAICS codes, past performance, and core
            competencies. Or reach out directly to discuss how Ridge can
            support your next requirement.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="primary" size="lg" onClick={generateCapabilityPDF}>
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download Capability Statement
            </Button>
            <Button to="/contact" variant="secondary" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
