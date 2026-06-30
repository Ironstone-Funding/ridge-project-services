import { Helmet } from 'react-helmet-async';
import {
  company,
  coreCompetencies,
  naicsCodes,
  pscCodes,
  pastPerformance,
  certifications,
  seoMeta,
} from '../data/siteData';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Badge from '../components/Badge';
import generateCapabilityPDF from '../utils/generateCapabilityPDF';

export default function CapabilityStatement() {
  const verifiedCerts = certifications.filter((c) => c.verified);
  const primaryNaics = naicsCodes.find((n) => n.primary);

  return (
    <>
      <Helmet>
        <title>{seoMeta.capabilityStatement.title}</title>
        <meta
          name="description"
          content={seoMeta.capabilityStatement.description}
        />
      </Helmet>

      {/* Hero banner */}
      <section className="bg-navy-light text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <Badge variant="light" size="md" className="mb-6">
            <svg
              className="w-4 h-4 text-gold"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            One-Page Overview
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Capability Statement
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Everything a contracting officer needs to evaluate{' '}
            {company.name} at a glance. Download the PDF or read the full
            statement below.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={generateCapabilityPDF}
          >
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
            Download PDF
          </Button>
        </div>
      </section>

      {/* Document body */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* White document card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {/* Document header bar */}
            <div className="bg-navy px-8 py-6 md:px-12 md:py-8">
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                {company.name.toUpperCase()}
              </h2>
              <div className="w-12 h-0.5 bg-gold rounded mt-3 mb-3" />
              <p className="text-white/70 text-sm">
                {verifiedCerts.map((c) => c.abbrev).join(' | ')} | UEI:{' '}
                {company.uei} | CAGE: {company.cage}
              </p>
            </div>

            <div className="px-8 py-10 md:px-12 md:py-12 space-y-12">
              {/* Company Overview */}
              <div>
                <h3 className="text-lg font-bold text-navy uppercase tracking-wide mb-1">
                  Company Overview
                </h3>
                <div
                  className="w-12 h-0.5 bg-gold rounded mb-4"
                  aria-hidden="true"
                />
                <p className="text-navy/70 leading-relaxed">
                  {company.shortDescription}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                  <div>
                    <p className="text-xs font-bold text-navy/50 uppercase tracking-wide">
                      Founded
                    </p>
                    <p className="text-sm font-semibold text-navy mt-1">
                      {company.founded}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy/50 uppercase tracking-wide">
                      Headquarters
                    </p>
                    <p className="text-sm font-semibold text-navy mt-1">
                      {company.headquarters}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy/50 uppercase tracking-wide">
                      Size Status
                    </p>
                    <p className="text-sm font-semibold text-navy mt-1">
                      {company.sizeStatus}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy/50 uppercase tracking-wide">
                      Employees
                    </p>
                    <p className="text-sm font-semibold text-navy mt-1">
                      {company.employees}
                    </p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <hr className="border-gray-200" />

              {/* Core Competencies */}
              <div>
                <h3 className="text-lg font-bold text-navy uppercase tracking-wide mb-1">
                  Core Competencies
                </h3>
                <div
                  className="w-12 h-0.5 bg-gold rounded mb-6"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {coreCompetencies.map((comp) => (
                    <div
                      key={comp.title}
                      className="flex gap-3 items-start"
                    >
                      <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg
                          className="w-3.5 h-3.5 text-gold"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="font-bold text-navy text-sm">
                          {comp.title}
                        </p>
                        <p className="text-navy/60 text-sm leading-relaxed mt-0.5">
                          {comp.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <hr className="border-gray-200" />

              {/* NAICS Codes */}
              <div>
                <h3 className="text-lg font-bold text-navy uppercase tracking-wide mb-1">
                  NAICS Codes
                </h3>
                <div
                  className="w-12 h-0.5 bg-gold rounded mb-4"
                  aria-hidden="true"
                />
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b-2 border-navy/10">
                        <th className="text-left py-2 pr-4 font-bold text-navy/60 uppercase tracking-wide text-xs w-24">
                          Code
                        </th>
                        <th className="text-left py-2 font-bold text-navy/60 uppercase tracking-wide text-xs">
                          Description
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {naicsCodes.map((n) => (
                        <tr
                          key={n.code}
                          className="border-b border-gray-100"
                        >
                          <td className="py-2.5 pr-4 font-semibold text-navy">
                            {n.code}
                            {n.primary && (
                              <Badge
                                variant="gold"
                                size="sm"
                                className="ml-2"
                              >
                                Primary
                              </Badge>
                            )}
                          </td>
                          <td className="py-2.5 text-navy/70">
                            {n.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* PSC Codes */}
              <div>
                <h3 className="text-lg font-bold text-navy uppercase tracking-wide mb-1">
                  PSC Codes
                </h3>
                <div
                  className="w-12 h-0.5 bg-gold rounded mb-4"
                  aria-hidden="true"
                />
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b-2 border-navy/10">
                        <th className="text-left py-2 pr-4 font-bold text-navy/60 uppercase tracking-wide text-xs w-24">
                          Code
                        </th>
                        <th className="text-left py-2 font-bold text-navy/60 uppercase tracking-wide text-xs">
                          Description
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {pscCodes.map((p) => (
                        <tr
                          key={p.code}
                          className="border-b border-gray-100"
                        >
                          <td className="py-2.5 pr-4 font-semibold text-navy">
                            {p.code}
                          </td>
                          <td className="py-2.5 text-navy/70">
                            {p.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Divider */}
              <hr className="border-gray-200" />

              {/* Past Performance */}
              <div>
                <h3 className="text-lg font-bold text-navy uppercase tracking-wide mb-1">
                  Past Performance
                </h3>
                <div
                  className="w-12 h-0.5 bg-gold rounded mb-6"
                  aria-hidden="true"
                />
                <div className="space-y-6">
                  {pastPerformance.map((pp) => (
                    <div
                      key={pp.title}
                      className="border border-gray-100 rounded-lg p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <h4 className="font-bold text-navy text-sm">
                          {pp.title}
                        </h4>
                        <Badge variant="gold" size="sm">
                          {pp.role}
                        </Badge>
                      </div>
                      <p className="text-xs text-navy/50 mb-3">
                        {pp.agency} | {pp.period}
                      </p>
                      <p className="text-sm text-navy/70 leading-relaxed">
                        {pp.outcome}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <hr className="border-gray-200" />

              {/* Certifications & Identifiers */}
              <div>
                <h3 className="text-lg font-bold text-navy uppercase tracking-wide mb-1">
                  Certifications and Identifiers
                </h3>
                <div
                  className="w-12 h-0.5 bg-gold rounded mb-6"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Certifications */}
                  <div>
                    <p className="text-xs font-bold text-navy/50 uppercase tracking-wide mb-3">
                      Certifications
                    </p>
                    <div className="space-y-3">
                      {verifiedCerts.map((cert) => (
                        <div
                          key={cert.abbrev}
                          className="flex gap-3 items-start"
                        >
                          <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <svg
                              className="w-3 h-3 text-green-600"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-navy">
                              {cert.name}
                            </p>
                            <p className="text-xs text-navy/60 mt-0.5">
                              {cert.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Identifiers */}
                  <div>
                    <p className="text-xs font-bold text-navy/50 uppercase tracking-wide mb-3">
                      Business Identifiers
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                        <span className="text-sm text-navy/60">UEI</span>
                        <span className="text-sm font-semibold text-navy font-mono">
                          {company.uei}
                        </span>
                      </div>
                      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                        <span className="text-sm text-navy/60">
                          CAGE Code
                        </span>
                        <span className="text-sm font-semibold text-navy font-mono">
                          {company.cage}
                        </span>
                      </div>
                      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                        <span className="text-sm text-navy/60">
                          Size Status
                        </span>
                        <span className="text-sm font-semibold text-navy">
                          {company.sizeStatus}
                        </span>
                      </div>
                      {primaryNaics && (
                        <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                          <span className="text-sm text-navy/60">
                            Primary NAICS
                          </span>
                          <span className="text-sm font-semibold text-navy font-mono">
                            {primaryNaics.code}
                          </span>
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-navy/60 mb-1.5">
                          Set-Aside Eligibility
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {company.setAsideEligibility.map((sa) => (
                            <Badge key={sa} variant="gold" size="sm">
                              {sa}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <hr className="border-gray-200" />

              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-bold text-navy uppercase tracking-wide mb-1">
                  Contact Information
                </h3>
                <div
                  className="w-12 h-0.5 bg-gold rounded mb-6"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs font-bold text-navy/50 uppercase tracking-wide mb-2">
                      Company
                    </p>
                    <p className="text-sm font-semibold text-navy">
                      {company.legalName}
                    </p>
                    <p className="text-sm text-navy/70 mt-1">
                      {company.address.full}
                    </p>
                    <p className="text-sm text-navy/70 mt-1">
                      {company.phone}
                    </p>
                    <a
                      href={`mailto:${company.email}`}
                      className="text-sm text-gold hover:text-gold-dark transition-colors mt-1 inline-block"
                    >
                      {company.email}
                    </a>
                    <p className="text-sm text-navy/70 mt-1">
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold hover:text-gold-dark transition-colors"
                      >
                        {company.website}
                      </a>
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy/50 uppercase tracking-wide mb-2">
                      Point of Contact
                    </p>
                    <p className="text-sm font-semibold text-navy">
                      {company.poc.name}
                    </p>
                    <p className="text-sm text-navy/60">
                      {company.poc.title}
                    </p>
                    <p className="text-sm text-navy/70 mt-1">
                      {company.poc.phone}
                    </p>
                    <a
                      href={`mailto:${company.poc.email}`}
                      className="text-sm text-gold hover:text-gold-dark transition-colors mt-1 inline-block"
                    >
                      {company.poc.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Document footer */}
            <div className="bg-gray-50 border-t border-gray-200 px-8 py-4 md:px-12">
              <p className="text-xs text-navy/40 text-center">
                This capability statement reflects current company data.
                The PDF version is generated from the same source and will
                always match what is shown here.
              </p>
            </div>
          </div>

          {/* Download CTA below document */}
          <div className="mt-8 text-center">
            <Button
              variant="primary"
              size="lg"
              onClick={generateCapabilityPDF}
            >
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
              Download Capability Statement PDF
            </Button>
            <p className="text-sm text-navy/50 mt-3">
              PDF is generated from the live data shown above
            </p>
          </div>
        </div>
      </section>

      {/* Sticky bottom download bar (mobile-friendly) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-gray-200 py-3 px-4 sm:hidden">
        <Button
          variant="primary"
          size="md"
          className="w-full"
          onClick={generateCapabilityPDF}
        >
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
          Download PDF
        </Button>
      </div>
    </>
  );
}
