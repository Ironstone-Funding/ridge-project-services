import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Badge from '../components/Badge';
import {
  company,
  certifications,
  naicsCodes,
  pscCodes,
  contractVehicles,
  seoMeta,
} from '../data/siteData';

function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-2 text-sm text-navy/50 hover:text-gold transition-colors"
      title={`Copy ${label}`}
      aria-label={`Copy ${label} to clipboard`}
    >
      {copied ? (
        <>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span>Copied</span>
        </>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

export default function Contracts() {
  const activeCerts = certifications.filter((c) => c.verified);

  return (
    <>
      <Helmet>
        <title>{seoMeta.contracts.title}</title>
        <meta name="description" content={seoMeta.contracts.description} />
      </Helmet>

      {/* Hero */}
      <section className="bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Contracts & Certifications
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              Everything contracting officers need to evaluate, verify, and
              partner with {company.name}. Certifications, codes, identifiers,
              and contract vehicles in one place.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Certifications"
            subtitle="Verified credentials that open doors to federal set-aside opportunities."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {activeCerts.map((cert) => (
              <Card key={cert.abbrev} hover className="relative">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                    <span className="text-gold font-bold text-lg tracking-tight">
                      {cert.abbrev}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h3 className="text-lg font-bold text-navy">
                        {cert.name}
                      </h3>
                      {cert.badge && (
                        <Badge variant="gold" size="sm">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-navy/70 text-sm leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Identifiers */}
      <section className="py-20 md:py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Company Identifiers"
            light
            subtitle="Key registration details for SAM.gov verification and contract references."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {/* UEI */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <p className="text-xs uppercase tracking-widest text-white/50 font-medium mb-2">
                Unique Entity ID (UEI)
              </p>
              <p className="text-2xl font-bold text-gold tracking-wide mb-3 font-mono select-all">
                {company.uei}
              </p>
              <CopyButton text={company.uei} label="UEI" />
            </div>

            {/* CAGE */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <p className="text-xs uppercase tracking-widest text-white/50 font-medium mb-2">
                CAGE Code
              </p>
              <p className="text-2xl font-bold text-gold tracking-wide mb-3 font-mono select-all">
                {company.cage}
              </p>
              <CopyButton text={company.cage} label="CAGE Code" />
            </div>

            {/* Size Status */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <p className="text-xs uppercase tracking-widest text-white/50 font-medium mb-2">
                Size Status
              </p>
              <p className="text-xl font-bold text-white mb-3">
                {company.sizeStatus}
              </p>
              <Badge variant="light" size="sm">SBA Registered</Badge>
            </div>

            {/* Set-Aside Eligibility */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <p className="text-xs uppercase tracking-widest text-white/50 font-medium mb-2">
                Set-Aside Eligibility
              </p>
              <div className="space-y-2 mt-1">
                {company.setAsideEligibility.map((item) => (
                  <Badge key={item} variant="light" size="sm">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NAICS Codes */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="NAICS Codes"
            subtitle="North American Industry Classification System codes defining our service areas."
          />
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-navy text-white">
                      <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider w-36">
                        Code
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider w-28 text-center">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {naicsCodes.map((item) => (
                      <tr
                        key={item.code}
                        className={`${
                          item.primary
                            ? 'bg-gold/5 border-l-4 border-l-gold'
                            : 'hover:bg-gray-50'
                        } transition-colors`}
                      >
                        <td className="px-6 py-4 font-mono font-bold text-navy text-base">
                          {item.code}
                        </td>
                        <td className="px-6 py-4 text-navy/70 text-sm leading-relaxed">
                          {item.description}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {item.primary && (
                            <Badge variant="gold" size="sm">Primary</Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PSC Codes */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="PSC Codes"
            subtitle="Product and Service Codes aligned to our federal contract capabilities."
          />
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-navy text-white">
                      <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider w-36">
                        Code
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {pscCodes.map((item) => (
                      <tr
                        key={item.code}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 font-mono font-bold text-navy text-base">
                          {item.code}
                        </td>
                        <td className="px-6 py-4 text-navy/70 text-sm leading-relaxed">
                          {item.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contract Vehicles */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Contract Vehicles"
            subtitle="Available vehicles for streamlined ordering and task order placement."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {contractVehicles.map((vehicle) => (
              <Card key={vehicle.name} hover>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-navy mb-1">
                      {vehicle.name}
                    </h3>
                    {vehicle.number && (
                      <p className="text-sm font-mono text-navy/50 mb-3">
                        {vehicle.number}
                      </p>
                    )}
                    <p className="text-navy/70 text-sm leading-relaxed mb-3">
                      {vehicle.description}
                    </p>
                    {vehicle.orderingGuide && (
                      <div className="bg-navy/5 rounded p-3">
                        <p className="text-xs uppercase tracking-widest text-navy/50 font-medium mb-1">
                          Ordering Information
                        </p>
                        <p className="text-navy/70 text-sm leading-relaxed">
                          {vehicle.orderingGuide}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Work With Us?
          </h2>
          <div
            className="w-16 h-1 bg-gold rounded mx-auto mb-6"
            aria-hidden="true"
          />
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Whether you need verification details for a solicitation, want to
            discuss a teaming arrangement, or are ready to place an order through
            one of our contract vehicles, we are here to help.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Contact Us
            </Button>
            <Button to="/capability-statement" variant="secondaryLight" size="lg">
              View Capability Statement
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
