import { useState } from 'react';
import Button from './Button';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const honeypot = e.target.elements._gotcha?.value;
    if (honeypot) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
        <svg
          className="w-12 h-12 text-green-600 mx-auto mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="text-xl font-bold text-navy mb-2">Message Received</h3>
        <p className="text-navy/70">
          Thank you for contacting Ridge Project Services. We will respond
          within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            className="w-full rounded border border-gray-300 px-4 py-2.5 text-navy placeholder:text-gray-400 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-colors"
            placeholder="Your name"
          />
        </div>
        <div>
          <label
            htmlFor="contact-org"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Organization
          </label>
          <input
            type="text"
            id="contact-org"
            name="organization"
            autoComplete="organization"
            className="w-full rounded border border-gray-300 px-4 py-2.5 text-navy placeholder:text-gray-400 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-colors"
            placeholder="Agency or company"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Email <span className="text-red-600">*</span>
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            required
            autoComplete="email"
            className="w-full rounded border border-gray-300 px-4 py-2.5 text-navy placeholder:text-gray-400 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-colors"
            placeholder="you@agency.gov"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Phone
          </label>
          <input
            type="tel"
            id="contact-phone"
            name="phone"
            autoComplete="tel"
            className="w-full rounded border border-gray-300 px-4 py-2.5 text-navy placeholder:text-gray-400 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-colors"
            placeholder="(555) 000-0000"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-semibold text-navy mb-1.5"
        >
          Subject <span className="text-red-600">*</span>
        </label>
        <select
          id="contact-subject"
          name="subject"
          required
          className="w-full rounded border border-gray-300 px-4 py-2.5 text-navy focus:border-gold focus:ring-2 focus:ring-gold/20 transition-colors"
        >
          <option value="">Select a topic</option>
          <option value="contracting">Contracting Opportunity</option>
          <option value="teaming">Teaming / Partnership</option>
          <option value="capability">Capability Briefing Request</option>
          <option value="careers">Careers</option>
          <option value="general">General Inquiry</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-navy mb-1.5"
        >
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="w-full rounded border border-gray-300 px-4 py-2.5 text-navy placeholder:text-gray-400 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-colors resize-y"
          placeholder="How can we help?"
        />
      </div>

      {/* Honeypot field for spam protection */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="contact-gotcha">Do not fill this out</label>
        <input type="text" id="contact-gotcha" name="_gotcha" tabIndex={-1} />
      </div>

      <Button type="submit" variant="primary" size="lg">
        Send Message
      </Button>
    </form>
  );
}
