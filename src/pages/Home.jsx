import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  company,
  coreCompetencies,
  pastPerformance,
  differentiators,
  seoMeta,
} from '../data/siteData';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import TrustStrip from '../components/TrustStrip';
import Card from '../components/Card';
import Badge from '../components/Badge';
import generateCapabilityPDF from '../utils/generateCapabilityPDF';

const icons = {
  clipboard: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
  building: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  truck: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2m8-4h6l2 4m-6-4v4m0 0H9m8 0a2 2 0 104 0m-4 0a2 2 0 114 0M3 18a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  ),
  hardhat: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 17.25A4.75 4.75 0 006.25 22H4v-2.25A4.75 4.75 0 018.75 15h6.5A4.75 4.75 0 0120 19.75V22h-2.25A4.75 4.75 0 0113 17.25M12 2v6m-4-2l1.5 4M16 6l-1.5 4M8 15h8" />
    </svg>
  ),
  leaf: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
};

export default function Home() {
  const featuredProject = pastPerformance[0];

  return (
    <>
      <Helmet>
        <title>{seoMeta.home.title}</title>
        <meta name="description" content={seoMeta.home.description} />
      </Helmet>

      {/* Hero */}
      <section className="bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
          <div className="max-w-3xl">
            <Badge variant="light" size="md" className="mb-6">
              <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
              </svg>
              Woman-Owned Small Business
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Federal Project Delivery{' '}
              <span className="text-gold">You Can Count On</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-10 leading-relaxed max-w-2xl">
              Ridge Project Services partners with federal agencies to manage
              complex programs, maintain critical facilities, and deliver
              measurable results on schedule and within budget.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button to="/contact" variant="primary" size="lg">
                Contact Us
              </Button>
              <Button
                variant="secondaryLight"
                size="lg"
                onClick={generateCapabilityPDF}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Capability Statement
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <TrustStrip />

      {/* Core competencies */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What We Do"
            subtitle="Focused expertise in the services federal agencies rely on most."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {coreCompetencies.slice(0, 5).map((comp) => (
              <Card key={comp.title} hover>
                <div className="text-gold mb-4">
                  {icons[comp.icon] || icons.clipboard}
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">
                  {comp.title}
                </h3>
                <p className="text-navy/70 text-sm leading-relaxed">
                  {comp.summary}
                </p>
              </Card>
            ))}
            <Card hover className="flex flex-col items-center justify-center text-center bg-gray-50">
              <p className="text-navy/70 mb-4">
                See the full scope of what we deliver.
              </p>
              <Button to="/capabilities" variant="secondary" size="sm">
                View All Capabilities
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured past performance */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Proven Results"
            subtitle="We measure success by outcomes, not activity."
          />
          {featuredProject && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-8 md:p-12">
                <Badge variant="gold" size="sm" className="mb-4">
                  Featured Project
                </Badge>
                <h3 className="text-2xl font-bold text-navy mb-2">
                  {featuredProject.title}
                </h3>
                <p className="text-navy/60 mb-6">
                  {featuredProject.agency} | {featuredProject.role}
                </p>
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                  <div>
                    <h4 className="text-sm font-bold text-gold uppercase tracking-wide mb-2">
                      Challenge
                    </h4>
                    <p className="text-navy/70 text-sm leading-relaxed">
                      {featuredProject.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gold uppercase tracking-wide mb-2">
                      Our Approach
                    </h4>
                    <p className="text-navy/70 text-sm leading-relaxed">
                      {featuredProject.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gold uppercase tracking-wide mb-2">
                      Result
                    </h4>
                    <p className="text-navy/70 text-sm leading-relaxed">
                      {featuredProject.outcome}
                    </p>
                  </div>
                </div>
                <Button to="/past-performance" variant="ghost" size="sm">
                  View All Past Performance &rarr;
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-20 md:py-24 bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Ridge"
            subtitle="What makes us a lower-risk, higher-value partner for your program."
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {differentiators.map((d) => (
              <div
                key={d.title}
                className="flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">{d.title}</h3>
                  <p className="text-white/70 leading-relaxed">
                    {d.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            Ready to Work Together?
          </h2>
          <div className="w-16 h-1 bg-gold rounded mx-auto mb-6" aria-hidden="true" />
          <p className="text-lg text-navy/70 max-w-2xl mx-auto mb-10">
            Whether you are evaluating a potential contractor, building a
            proposal team, or looking for a capability briefing, we are ready to
            talk.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Button to="/contact" variant="primary" size="lg">
              Contact Us
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={generateCapabilityPDF}
            >
              Download Capability Statement
            </Button>
          </div>
          <div className="text-sm text-navy/50 space-y-1">
            <p>
              <span className="font-semibold text-navy/70">{company.phone}</span>
              {' '}&bull;{' '}
              <a href={`mailto:${company.email}`} className="font-semibold text-navy/70 hover:text-gold transition-colors">
                {company.email}
              </a>
            </p>
            <p>{company.address.full}</p>
          </div>
        </div>
      </section>
    </>
  );
}
