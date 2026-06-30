import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Badge from '../components/Badge';
import { pastPerformance, seoMeta } from '../data/siteData';

const categories = ['All', 'Facilities', 'Environmental', 'Construction', 'Management'];

export default function PastPerformance() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? pastPerformance
      : pastPerformance.filter((p) => p.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>{seoMeta.pastPerformance.title}</title>
        <meta name="description" content={seoMeta.pastPerformance.description} />
      </Helmet>

      {/* Hero */}
      <section className="bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Past Performance
            </h1>
            <div className="w-16 h-1 bg-gold rounded mb-6" aria-hidden="true" />
            <p className="text-xl text-white/80 leading-relaxed">
              Federal agencies trust Ridge because we deliver. Every contract below
              reflects our commitment to on-time execution, responsive communication,
              and measurable outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Filter + Cards */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-gray-100 text-navy/70 hover:bg-gray-200 hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Performance cards */}
          <div className="space-y-8">
            {filtered.map((entry) => (
              <article
                key={entry.title}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
              >
                <div className="p-8 md:p-10">
                  {/* Header */}
                  <div className="mb-6">
                    <Badge variant="gold" size="sm" className="mb-3">
                      {entry.category}
                    </Badge>
                    <h2 className="text-2xl font-bold text-navy mb-1">
                      {entry.title}
                    </h2>
                    <p className="text-navy/60">
                      {entry.agency}
                      {entry.customer ? ` | ${entry.customer}` : ''}
                    </p>
                  </div>

                  {/* Metadata badges */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    {entry.value && (
                      <Badge variant="outline" size="sm">
                        Value: {entry.value}
                      </Badge>
                    )}
                    {entry.period && (
                      <Badge variant="outline" size="sm">
                        Period: {entry.period}
                      </Badge>
                    )}
                    {entry.role && (
                      <Badge variant="navy" size="sm">
                        {entry.role}
                      </Badge>
                    )}
                    {entry.contractNumber && (
                      <Badge variant="outline" size="sm">
                        Contract: {entry.contractNumber}
                      </Badge>
                    )}
                  </div>

                  {/* Scope */}
                  <p className="text-navy/70 leading-relaxed mb-8">
                    {entry.scope}
                  </p>

                  {/* Three-part narrative */}
                  <div className="grid md:grid-cols-3 gap-8">
                    <div>
                      <h3 className="text-sm font-bold text-gold uppercase tracking-wide mb-2">
                        Challenge
                      </h3>
                      <p className="text-navy/70 text-sm leading-relaxed">
                        {entry.challenge}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gold uppercase tracking-wide mb-2">
                        Our Approach
                      </h3>
                      <p className="text-navy/70 text-sm leading-relaxed">
                        {entry.solution}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gold uppercase tracking-wide mb-2">
                        Outcome
                      </h3>
                      <p className="text-navy/70 text-sm leading-relaxed">
                        {entry.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-navy/50 text-lg">
                No past performance entries in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            title="Ready to See What We Can Deliver?"
            subtitle="We welcome the opportunity to discuss your requirements and share additional past performance details."
          />
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Contact Us
            </Button>
            <Button to="/capabilities" variant="secondary" size="lg">
              View Our Capabilities
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
