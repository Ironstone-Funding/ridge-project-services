import { Helmet } from 'react-helmet-async';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { news, seoMeta } from '../data/siteData';

function formatDate(dateStr) {
  if (!dateStr || dateStr.includes('[')) return dateStr;
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function News() {
  const featured = news.find((item) => item.featured);
  const remaining = news.filter((item) => !item.featured);

  return (
    <>
      <Helmet>
        <title>{seoMeta.news.title}</title>
        <meta name="description" content={seoMeta.news.description} />
      </Helmet>

      {/* Hero */}
      <section className="bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              News &amp; Insights
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              Contract awards, certifications, milestones, and perspective from
              the Ridge Project Services team.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featured && (
        <section className="py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Featured"
              subtitle="Our latest highlight."
            />
            <Card hover className="max-w-4xl mx-auto">
              <div className="md:flex md:items-start md:gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="gold" size="sm">
                      {featured.category}
                    </Badge>
                    <span className="text-sm text-navy/50">
                      {formatDate(featured.date)}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-navy mb-4 leading-snug">
                    {featured.title}
                  </h3>
                  <p className="text-navy/70 leading-relaxed text-lg">
                    {featured.summary}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* News Grid */}
      {remaining.length > 0 && (
        <section className="py-20 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Latest Updates"
              subtitle="Stay current on Ridge Project Services news, awards, and industry insights."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {remaining.map((item) => (
                <Card key={item.id} hover className="flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="gold" size="sm">
                      {item.category}
                    </Badge>
                    <span className="text-xs text-navy/50">
                      {formatDate(item.date)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-navy/70 text-sm leading-relaxed flex-1">
                    {item.summary}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA */}
      <section className="py-20 md:py-24 bg-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Have a Question or Opportunity to Discuss?
          </h2>
          <div
            className="w-16 h-1 bg-gold rounded mx-auto mb-6"
            aria-hidden="true"
          />
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Whether you want to learn more about our work, explore a teaming
            arrangement, or discuss an upcoming requirement, we are ready to
            connect.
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
