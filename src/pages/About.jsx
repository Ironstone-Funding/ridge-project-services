import { Helmet } from 'react-helmet-async';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { company, leadership, values, seoMeta } from '../data/siteData';

function getInitials(name) {
  return name
    .replace(/\[|\]/g, '')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function About() {
  return (
    <>
      <Helmet>
        <title>{seoMeta.about.title}</title>
        <meta name="description" content={seoMeta.about.description} />
      </Helmet>

      {/* Hero */}
      <section className="bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Who We Are
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              {company.name} is a Woman-Owned Small Business built on a simple
              commitment: deliver what we promise, protect the people we work
              with, and treat every federal mission as our own.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story / Mission */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <SectionHeading
                title="Our Story"
                align="left"
                subtitle="Built to serve the agencies that serve the public."
              />
              <div className="space-y-5 text-navy/70 leading-relaxed">
                <p>
                  {company.name} was founded to solve a problem we saw
                  firsthand: federal program managers need contractors who show
                  up, communicate clearly, and finish what they start. Too many
                  firms chase contract volume at the expense of performance. We
                  chose a different path.
                </p>
                <p>
                  From our first task order, we focused on a small number of
                  disciplines where deep expertise matters most: program
                  management, facilities operations, construction oversight, and
                  environmental compliance. That focus lets us staff experienced
                  teams, respond quickly, and deliver outcomes that hold up under
                  scrutiny.
                </p>
                <p>
                  Today we serve multiple federal agencies with the same
                  principle that guided us on day one: reliable performance,
                  honest communication, and an unwavering commitment to the
                  mission.
                </p>
              </div>
            </div>
            <div>
              <SectionHeading
                title="Our Mission"
                align="left"
                subtitle="Why we do this work."
              />
              <div className="space-y-5 text-navy/70 leading-relaxed">
                <p>
                  Our mission is to provide federal agencies with dependable
                  project services so they can stay focused on the work that
                  matters most to the American public. We earn that trust by
                  investing in our people, holding ourselves accountable, and
                  delivering results that speak for themselves.
                </p>
                <p>
                  As a certified Woman-Owned Small Business, we take pride in
                  helping agencies meet their socioeconomic contracting goals
                  while getting capable, experienced performance in return. Our
                  size is a strength: decisions are made quickly, leadership is
                  accessible, and every project gets the attention it deserves.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-gold mb-1">
                {company.founded}
              </p>
              <p className="text-sm text-white/70 uppercase tracking-wide font-medium">
                Year Founded
              </p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-gold mb-1">
                {company.employees}
              </p>
              <p className="text-sm text-white/70 uppercase tracking-wide font-medium">
                Employees
              </p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-gold mb-1">
                WOSB
              </p>
              <p className="text-sm text-white/70 uppercase tracking-wide font-medium">
                Certified
              </p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-gold mb-1">
                100%
              </p>
              <p className="text-sm text-white/70 uppercase tracking-wide font-medium">
                Mission Focus
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What We Stand For"
            subtitle="The principles that guide every project, every decision, every day."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <Card key={value.title} hover>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span
                      className="text-gold font-bold text-lg"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy mb-2">
                      {value.title}
                    </h3>
                    <p className="text-navy/70 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Leadership"
            subtitle="Experienced professionals committed to mission-ready performance."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((leader) => (
              <Card key={leader.name} hover className="text-center">
                {leader.image ? (
                  <img
                    src={leader.image}
                    alt={`Portrait of ${leader.name}`}
                    className="w-28 h-28 rounded-full mx-auto mb-6 object-cover"
                  />
                ) : (
                  <div
                    className="w-28 h-28 rounded-full mx-auto mb-6 bg-navy/10 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span className="text-2xl font-bold text-navy/40">
                      {getInitials(leader.name)}
                    </span>
                  </div>
                )}
                <h3 className="text-lg font-bold text-navy mb-1">
                  {leader.name}
                </h3>
                <p className="text-sm font-medium text-gold mb-4">
                  {leader.title}
                </p>
                <p className="text-navy/70 text-sm leading-relaxed">
                  {leader.bio}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 md:py-24 bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Talk About Your Mission
          </h2>
          <div
            className="w-16 h-1 bg-gold rounded mx-auto mb-6"
            aria-hidden="true"
          />
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Whether you need a capability briefing, want to discuss a teaming
            opportunity, or are ready to get started, our team is here.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Contact Us
            </Button>
            <Button to="/capabilities" variant="secondaryLight" size="lg">
              View Our Capabilities
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
