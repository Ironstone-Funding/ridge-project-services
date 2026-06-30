import { Helmet } from 'react-helmet-async';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { careers, company, seoMeta } from '../data/siteData';

const whyRidge = [
  {
    title: 'Mission That Matters',
    description:
      'You will support the federal agencies that keep communities safe, serve veterans, and protect the environment. The work you do here has real impact.',
  },
  {
    title: 'Room to Grow',
    description:
      'We invest in certifications, training, and hands-on experience so our people build careers, not just fill seats.',
  },
  {
    title: 'Competitive Benefits',
    description:
      'Health coverage, paid time off, retirement contributions, and the stability of long-term federal contracts behind every position.',
  },
  {
    title: 'A Team You Can Count On',
    description:
      'Small enough that leadership knows your name, experienced enough to tackle complex federal programs. We look out for each other.',
  },
];

export default function Careers() {
  return (
    <>
      <Helmet>
        <title>{seoMeta.careers.title}</title>
        <meta name="description" content={seoMeta.careers.description} />
      </Helmet>

      {/* Hero */}
      <section className="bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Careers at Ridge
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              Build your career with a team that values reliability, integrity,
              and service to the federal mission. We are always looking for
              skilled professionals ready to make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Why Ridge */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Ridge"
            subtitle="What it means to be part of the team."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {whyRidge.map((item, index) => (
              <Card key={item.title} hover>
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
                      {item.title}
                    </h3>
                    <p className="text-navy/70 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Current Openings"
            subtitle="Explore the roles we are hiring for today."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {careers.map((role) => (
              <Card key={role.id} hover className="flex flex-col">
                <h3 className="text-xl font-bold text-navy mb-3">
                  {role.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="gold" size="sm">
                    {role.location}
                  </Badge>
                  <Badge variant="gold" size="sm">
                    {role.type}
                  </Badge>
                  <Badge variant="gold" size="sm">
                    {role.clearance}
                  </Badge>
                </div>
                <p className="text-navy/70 text-sm leading-relaxed mb-6 flex-1">
                  {role.summary}
                </p>
                <Button
                  href={`mailto:${company.email}?subject=Application: ${encodeURIComponent(role.title)}`}
                  variant="primary"
                  size="sm"
                >
                  Apply Now
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* General Application */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            title="Don't See Your Role?"
            subtitle="We are always interested in hearing from talented professionals."
          />
          <p className="text-navy/70 max-w-2xl mx-auto mb-8 leading-relaxed">
            If your skills align with our core areas of program management,
            facilities operations, construction oversight, or environmental
            services, we want to hear from you. Send us your resume and a brief
            note about your background, and we will reach out when the right
            opportunity opens up.
          </p>
          <Button
            href={`mailto:${company.email}?subject=General Application`}
            variant="secondary"
            size="md"
          >
            Send Your Resume
          </Button>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 md:py-24 bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Join the Team?
          </h2>
          <div
            className="w-16 h-1 bg-gold rounded mx-auto mb-6"
            aria-hidden="true"
          />
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Have questions about working at Ridge, or want to learn more about a
            specific role? Our team is happy to connect.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Contact Us
            </Button>
            <Button to="/about" variant="secondaryLight" size="lg">
              Learn About Ridge
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
