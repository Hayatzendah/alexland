import { Link } from 'react-router-dom';
import Container from '@components/common/Container';
import Button from '@components/common/Button';
import LazyImage from '@components/common/LazyImage';
import SEO from '@components/seo/SEO';
import JsonLd from '@components/seo/JsonLd';
import { pageSEO, organizationSchema, websiteSchema } from '@components/seo/seoConfig';
import { categories } from '@data/categories';
import { getFeaturedProducts } from '@data/products';
import { faqData } from '@data/faqData';
import { COMPANY_INFO, CONTACT_INFO } from '@utils/constants';
import { useState } from 'react';
import AnimatedSection from '@components/animations/AnimatedSection';
import AnimatedCard from '@components/animations/AnimatedCard';
import StaggerContainer, { StaggerItem } from '@components/animations/StaggerContainer';

const Home = () => {
  const featuredProducts = getFeaturedProducts();
  const [expandedFaq, setExpandedFaq] = useState(null);

  const advantages = [
    { title: 'Export-Ready Grading', description: 'Professional sorting and packing to international standards' },
    { title: 'Cold Chain Handling', description: 'Temperature-controlled storage and shipping' },
    { title: 'Flexible Packaging', description: 'Bulk, retail, and custom packaging options' },
    { title: 'Private Label Available', description: 'Custom branding for your market' },
    { title: 'Fast Documentation', description: 'Quick quotation and export documentation support' },
    { title: 'Supply Continuity', description: 'Seasonal planning and reliable year-round supply' },
  ];

  return (
    <>
      <SEO {...pageSEO.home} />
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <Container>
          <div className="max-w-3xl">
            <AnimatedSection variant="fadeIn">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                From Egyptian Farms to Global Markets
              </h1>
            </AnimatedSection>
            <AnimatedSection variant="slideUp" delay={0.2}>
              <p className="text-lg md:text-xl mb-8 text-neutral-sand">
                {COMPANY_INFO.shortBio}
              </p>
            </AnimatedSection>
            <AnimatedSection variant="slideUp" delay={0.4}>
              <div className="flex flex-wrap gap-4">
                <Link to="/products">
                  <Button size="lg">Explore Products</Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="bg-white text-primary hover:bg-neutral-sand">
                    Request Quote
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-neutral-sand">
        <Container>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <StaggerItem className="p-6">
              <div className="text-4xl mb-3">❄️</div>
              <h3 className="text-xl font-display font-semibold text-primary mb-2">Cold Chain Certified</h3>
              <p className="text-neutral-sage">Temperature-controlled from farm to port</p>
            </StaggerItem>
            <StaggerItem className="p-6">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="text-xl font-display font-semibold text-primary mb-2">Export Ready</h3>
              <p className="text-neutral-sage">HACCP-certified facilities and processes</p>
            </StaggerItem>
            <StaggerItem className="p-6">
              <div className="text-4xl mb-3">🚢</div>
              <h3 className="text-xl font-display font-semibold text-primary mb-2">Farm to Port</h3>
              <p className="text-neutral-sage">Complete supply chain management</p>
            </StaggerItem>
          </StaggerContainer>
        </Container>
      </section>

      {/* Why ALEX LAND */}
      <section className="py-16">
        <Container>
          <AnimatedSection variant="slideUp">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary text-center mb-12">
              Why Choose ALEX LAND?
            </h2>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((advantage, index) => (
              <StaggerItem key={index}>
                <div className="bg-white p-6 rounded-lg shadow-md border border-neutral-border h-full">
                  <h3 className="text-xl font-display font-semibold text-primary mb-2">{advantage.title}</h3>
                  <p className="text-neutral-sage">{advantage.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-neutral-sand">
        <Container>
          <AnimatedSection variant="slideUp">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary text-center mb-12">
              Our Product Categories
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <AnimatedCard key={category.id} delay={index * 0.1}>
                <Link to={`/products?category=${category.id}`} className="group block">
                  <div className="bg-white rounded-lg overflow-hidden shadow-md">
                    <div className="h-48 overflow-hidden">
                      <LazyImage
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full group-hover:scale-110 transition-transform duration-200"
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-3xl mb-2">{category.icon}</div>
                      <h3 className="text-xl font-display font-semibold text-primary mb-2">{category.name}</h3>
                      <p className="text-sm text-neutral-sage">{category.description}</p>
                    </div>
                  </div>
                </Link>
              </AnimatedCard>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <Container>
          <AnimatedSection variant="slideUp">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary text-center mb-12">
              Featured Products
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <AnimatedCard key={product.id} delay={index * 0.15}>
                <Link to={`/products/${product.slug}`} className="group block">
                  <div className="bg-white rounded-lg overflow-hidden shadow-md">
                    <div className="h-56 overflow-hidden">
                      <LazyImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full group-hover:scale-110 transition-transform duration-200"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-display font-semibold text-primary mb-2">{product.name}</h3>
                      <p className="text-sm text-neutral-sage mb-4">{product.shortDescription}</p>
                      <span className="text-accent font-medium text-sm">Learn More →</span>
                    </div>
                  </div>
                </Link>
              </AnimatedCard>
            ))}
          </div>
          <AnimatedSection variant="fadeIn" delay={0.5}>
            <div className="text-center mt-12">
              <Link to="/products">
                <Button size="lg">View All Products</Button>
              </Link>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-neutral-sand">
        <Container>
          <AnimatedSection variant="slideUp">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary text-center mb-12">
              Frequently Asked Questions
            </h2>
          </AnimatedSection>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqData.slice(0, 6).map((faq, index) => (
              <AnimatedSection key={faq.id} variant="slideUp" delay={index * 0.1}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-neutral-sand transition-colors"
                  >
                    <span className="font-semibold text-primary">{faq.question}</span>
                    <span className="text-accent text-xl">{expandedFaq === faq.id ? '−' : '+'}</span>
                  </button>
                  {expandedFaq === faq.id && (
                    <div className="px-6 py-4 border-t border-neutral-border">
                      <p className="text-neutral-sage">{faq.answer}</p>
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection variant="fadeIn" delay={0.8}>
            <div className="text-center mt-8">
              <Link to="/contact" className="text-accent font-medium hover:underline">
                Have more questions? Contact us →
              </Link>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-primary text-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <AnimatedSection variant="fadeIn">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Ready to Start Your Export Partnership?
              </h2>
            </AnimatedSection>
            <AnimatedSection variant="slideUp" delay={0.2}>
              <p className="text-lg mb-8 text-neutral-sand">
                Contact us today for product information, pricing, and shipping details.
              </p>
            </AnimatedSection>
            <AnimatedSection variant="slideUp" delay={0.4}>
              <div className="flex flex-wrap justify-center gap-4">
                <a href={`mailto:${CONTACT_INFO.email}`}>
                  <Button size="lg">Email Us</Button>
                </a>
                <a href={CONTACT_INFO.whatsapp.baseUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-neutral-sand">
                    WhatsApp
                  </Button>
                </a>
                <Link to="/contact">
                  <Button size="lg" variant="ghost" className="text-white hover:bg-primary-dark">
                    Contact Page
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Home;
