import { Helmet } from 'react-helmet-async';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import Card from '../components/Card';
import { company, seoMeta } from '../data/siteData';

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>{seoMeta.contact.title}</title>
        <meta name="description" content={seoMeta.contact.description} />
      </Helmet>

      {/* Hero */}
      <section className="bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              Whether you have a contracting opportunity, want to discuss
              teaming, or need a capability briefing, we are ready to talk.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Contact Info */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: Contact Form */}
            <div className="lg:col-span-3">
              <SectionHeading
                title="Send Us a Message"
                align="left"
                subtitle="Fill out the form and our team will respond within one business day."
              />
              <ContactForm />
            </div>

            {/* Right: Contact Information */}
            <div className="lg:col-span-2">
              <SectionHeading
                title="Contact Information"
                align="left"
                subtitle="Reach us directly by phone, email, or mail."
              />
              <Card>
                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-5 h-5 text-gold"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-navy mb-1">
                        Phone
                      </h3>
                      <p className="text-navy/70 text-sm">{company.phone}</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-5 h-5 text-gold"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-navy mb-1">
                        Email
                      </h3>
                      <p className="text-navy/70 text-sm">{company.email}</p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-5 h-5 text-gold"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-navy mb-1">
                        Mailing Address
                      </h3>
                      <p className="text-navy/70 text-sm">
                        {company.address.full}
                      </p>
                    </div>
                  </div>

                  {/* Office Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-5 h-5 text-gold"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-navy mb-1">
                        Office Hours
                      </h3>
                      <p className="text-navy/70 text-sm">
                        Monday through Friday, 8:00 AM to 5:00 PM ET
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div
                    className="border-t border-gray-200 pt-6"
                    aria-hidden="true"
                  />

                  {/* Primary Point of Contact */}
                  <div>
                    <h3 className="text-sm font-semibold text-navy mb-3">
                      Primary Point of Contact
                    </h3>
                    <div className="space-y-1 text-sm text-navy/70">
                      <p className="font-medium text-navy">
                        {company.poc.name}
                      </p>
                      <p>{company.poc.title}</p>
                      <p>{company.poc.email}</p>
                      <p>{company.poc.phone}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What to Expect"
            subtitle="We value every inquiry and respond promptly."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <Card hover>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span
                    className="text-gold font-bold text-lg"
                    aria-hidden="true"
                  >
                    1
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy mb-2">
                    Quick Response
                  </h3>
                  <p className="text-navy/70 text-sm leading-relaxed">
                    Our team reviews every inquiry and responds within one
                    business day. Urgent requests are prioritized and routed to
                    the appropriate point of contact.
                  </p>
                </div>
              </div>
            </Card>
            <Card hover>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span
                    className="text-gold font-bold text-lg"
                    aria-hidden="true"
                  >
                    2
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy mb-2">
                    Capability Briefings
                  </h3>
                  <p className="text-navy/70 text-sm leading-relaxed">
                    Request a tailored capability briefing for your agency or
                    prime team. We can walk through our past performance,
                    certifications, and relevant experience for your requirement.
                  </p>
                </div>
              </div>
            </Card>
            <Card hover>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span
                    className="text-gold font-bold text-lg"
                    aria-hidden="true"
                  >
                    3
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy mb-2">
                    Teaming Discussions
                  </h3>
                  <p className="text-navy/70 text-sm leading-relaxed">
                    Interested in partnering on a federal opportunity? We welcome
                    teaming conversations with primes, small businesses, and
                    agencies looking for WOSB/EDWOSB partners.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Location"
            subtitle="Visit us at our headquarters."
          />
          <div className="w-full h-80 rounded-lg bg-gray-200 flex items-center justify-center border border-gray-300">
            <p className="text-gray-500 text-lg font-medium">Map placeholder</p>
          </div>
        </div>
      </section>
    </>
  );
}
