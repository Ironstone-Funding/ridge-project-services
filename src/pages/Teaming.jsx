import { Helmet } from 'react-helmet-async';

import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { teamingBenefits, company, seoMeta } from '../data/siteData';

const teamingProcess = [
  {
    step: '01',
    title: 'Initial Discussion',
    description:
      'We start with a candid conversation about your opportunity, requirements, and where Ridge can add the most value to your team.',
  },
  {
    step: '02',
    title: 'Capability Matching',
    description:
      'We map our certifications, past performance, and technical expertise against the solicitation to identify the strongest fit.',
  },
  {
    step: '03',
    title: 'Proposal Support',
    description:
      'Ridge contributes compliant, compelling content for your proposal, including management plans, staffing matrices, and past performance narratives.',
  },
  {
    step: '04',
    title: 'Execution & Delivery',
    description:
      'Once awarded, we integrate seamlessly with your program team, delivering on schedule and keeping communication transparent throughout.',
  },
];

const arrangements = [
  {
    title: 'Subcontractor',
    description:
      'Ridge performs a defined scope of work under your prime contract, bringing specialized skills and WOSB credit to your team.',
  },
  {
    title: 'Mentor-Protege',
    description:
      'Structured partnerships under SBA or agency programs that build capacity for both parties while strengthening proposal competitiveness.',
  },
  {
    title: 'Joint Venture',
    description:
      'A formal entity created to pursue specific opportunities, combining the strengths and past performance of both partners.',
  },
  {
    title: 'Teaming Agreement',
    description:
      'A flexible pre-award arrangement that defines roles, responsibilities, and work share for a targeted pursuit.',
  },
];

export default function Teaming() {
  return (
    <>
      <Helmet>
        <title>{seoMeta.teaming.title}</title>
        <meta name="description" content={seoMeta.teaming.description} />
      </Helmet>

      {/* Hero */}
      <section className="bg-navy-light text-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Teaming &amp; Partnerships
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Building stronger proposal teams through collaboration,
            complementary capabilities, and a shared commitment to mission
            success.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading
              title="Partner With Ridge"
              subtitle={`${company.name} actively teams with prime contractors and fellow small businesses to deliver high-quality solutions across federal, state, and local agencies.`}
            />
            <p className="text-navy/70 text-lg mt-6">
              Whether you need a qualified WOSB subcontractor, a teaming partner
              for a large pursuit, or a collaborator on an IDIQ task order, Ridge
              brings the certifications, past performance, and professionalism
              that strengthen your proposal and your program.
            </p>
          </div>
        </div>
      </section>

      {/* What We Bring */}
      <section className="bg-gray-50 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What We Bring to Your Team"
            subtitle="Ridge contributes more than a certification. We bring real capabilities, reliable delivery, and a track record that evaluators recognize."
          />
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {teamingBenefits.map((benefit, index) => (
              <Card key={index} hover>
                <div className="flex items-start gap-4">
                  <svg className="w-7 h-7 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                  <div>
                    <h3 className="text-lg font-semibold text-navy mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-navy/70">{benefit.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="How We Work"
            subtitle="From first conversation to contract execution, Ridge follows a clear, collaborative process that keeps your team aligned."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {teamingProcess.map((item) => (
              <div key={item.step} className="text-center">
                <span className="inline-block text-3xl font-bold text-gold mb-3">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-navy mb-2">
                  {item.title}
                </h3>
                <p className="text-navy/70 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaming Arrangements */}
      <section className="bg-gray-50 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Teaming Arrangements"
            subtitle="Ridge is open to a range of partnership structures. We tailor the arrangement to fit the opportunity and your team's needs."
          />
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {arrangements.map((arrangement, index) => (
              <Card key={index} hover>
                <h3 className="text-lg font-semibold text-navy mb-2">
                  {arrangement.title}
                </h3>
                <p className="text-navy/70">{arrangement.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Build a Winning Team?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Ridge is always looking for strong partners. If you have an
            opportunity that could benefit from our certifications, capabilities,
            or past performance, let's start the conversation.
          </p>
          <Button to="/contact" variant="secondaryLight" size="lg">
            Start a Teaming Discussion
          </Button>
        </div>
      </section>
    </>
  );
}
