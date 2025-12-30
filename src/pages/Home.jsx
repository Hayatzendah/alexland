import { Link } from 'react-router-dom';
import Container from '@components/common/Container';
import Button from '@components/common/Button';
import LazyImage from '@components/common/LazyImage';
import SEO from '@components/seo/SEO';
import JsonLd from '@components/seo/JsonLd';
import { pageSEO, organizationSchema, websiteSchema } from '@components/seo/seoConfig';
import { getFeaturedProducts, getProductsByCategory } from '@data/products';
import { categories } from '@data/categories';
import { faqData } from '@data/faqData';
import { COMPANY_INFO, CONTACT_INFO } from '@utils/constants';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useIsDesktop } from '@hooks/useMediaQuery';

const Home = () => {
  const featuredProducts = getFeaturedProducts();
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('frozen-fruits');
  const isDesktop = useIsDesktop();

  // Hero Section Images Slider
  const heroImages = [
    { src: '/images/sc1/1.jpeg', duration: 4000 },
    { src: '/images/sc1/2.jpeg', duration: 4000 },
    { src: '/images/sc1/3.jpeg', duration: 4000 },
    { src: '/images/sc1/4.jpeg', duration: 2000 },
    { src: '/images/sc1/5.jpeg', duration: 2000 },
    { src: '/images/sc1/6.jpeg', duration: 2000 },
    { src: '/images/sc1/7.jpeg', duration: 2000 },
    { src: '/images/sc1/8.jpeg', duration: 2000 },
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const currentImage = heroImages[currentImageIndex];
    const timer = setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, currentImage.duration);

    return () => clearTimeout(timer);
  }, [currentImageIndex]);

  const advantages = [
    { title: 'Export-Ready Grading', description: 'Professional sorting and packing to international standards' },
    { title: 'Cold Chain Handling', description: 'Temperature-controlled storage and shipping' },
    { title: 'Flexible Packaging', description: 'Bulk, retail, and custom packaging options' },
    { title: 'Private Label Available', description: 'Custom branding for your market' },
    { title: 'Fast Documentation', description: 'Quick quotation and export documentation support' },
    { title: 'Supply Continuity', description: 'Seasonal planning and reliable year-round supply' },
  ];

  const testimonials = [
    {
      name: 'Ahmed Al-Mansouri',
      company: 'Gulf Food Distributors',
      country: 'Saudi Arabia',
      rating: 5,
      text: 'ALEX LAND has been our trusted partner for over 3 years. Their frozen fruits maintain exceptional quality, and their cold chain management is outstanding. Highly recommended!',
    },
    {
      name: 'Maria Schmidt',
      company: 'European Fresh Imports',
      country: 'Germany',
      rating: 5,
      text: 'The quality of Egyptian produce from ALEX LAND exceeds our expectations. Professional service, reliable delivery, and excellent product quality. Perfect for our retail chain.',
    },
    {
      name: 'Rajesh Patel',
      company: 'India Food Trading Co.',
      country: 'India',
      rating: 5,
      text: 'We appreciate ALEX LAND\'s attention to detail and export-grade packaging. Their products arrive in perfect condition, and their customer service is responsive and professional.',
    },
  ];

  return (
    <>
      <SEO {...pageSEO.home} />
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />

      {/* Hero Section */}
      <section 
        className="text-white relative bg-cover bg-center bg-no-repeat overflow-hidden flex items-center"
        style={{
          backgroundImage: `url(${heroImages[currentImageIndex].src})`,
          backgroundColor: '#224434',
          width: '100%',
          maxWidth: '1920px',
          height: '820px',
          margin: '0 auto',
          transition: 'background-image 0.5s ease-in-out',
        }}
      >
        {/* Overlay for image opacity */}
        <div 
          className="absolute inset-0"
          style={{ backgroundColor: '#224434', opacity: 0.7, zIndex: 1 }}
        />
        <Container className="relative z-10 w-full py-20">
          <div className="max-w-4xl mx-auto text-center px-6 md:px-8 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 md:mb-8"
            >
              <p 
                className="text-2xl md:text-3xl lg:text-4xl text-white font-bold"
                style={{ 
                  textShadow: '2px 2px 8px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 0, 0, 0.5)',
                  letterSpacing: '0.05em'
                }}
              >
                Welcome to
              </p>
            </motion.div>
            <motion.h1 
              className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-extrabold mb-8 md:mb-10 text-white"
              key={currentImageIndex}
              style={{ 
                textShadow: '3px 3px 12px rgba(0, 0, 0, 0.9), 0 0 30px rgba(0, 0, 0, 0.6)',
                letterSpacing: '0.02em',
                lineHeight: '1.1'
              }}
              initial={currentImageIndex % 2 === 0 ? { opacity: 0, y: -200, scale: 0.5 } : { opacity: 1, y: 0, scale: 1 }}
              animate={currentImageIndex % 2 === 0 ? { 
                opacity: 1, 
                y: [0, 20, -10, 5, 0],
                scale: [1, 1.1, 0.95, 1.05, 1],
              } : {
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={currentImageIndex % 2 === 0 ? { 
                duration: 0.8,
                times: [0, 0.3, 0.5, 0.7, 1],
                ease: "easeOut"
              } : {
                duration: 0.3,
              }}
            >
              ALEX LAND
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl lg:text-3xl mb-10 md:mb-12 text-white font-bold leading-relaxed" 
              style={{ 
                textShadow: '2px 2px 8px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 0, 0, 0.5)',
                maxWidth: '800px',
                marginLeft: 'auto',
                marginRight: 'auto'
              }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Leading agriculture integrated company specializing in fresh and frozen fruits and vegetables export to global markets.
            </motion.p>
            <motion.div 
              className="flex flex-wrap gap-6 md:gap-8 justify-center pt-4"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                  }
                }
              }}
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -100 },
                  visible: {
                    opacity: 1,
                    x: [0, 50, -20, 30, -10, 0],
                    scale: [1, 1.1, 0.95, 1.05, 0.98, 1],
                    transition: {
                      duration: 2,
                      times: [0, 0.3, 0.5, 0.7, 0.85, 1],
                      ease: "easeInOut"
                    }
                  }
                }}
              >
                <Link to="/products">
                  <Button 
                    size="lg"
                    className="px-10 py-5 text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
                    style={{
                      backgroundColor: '#D67030',
                      color: '#FFFFFF',
                      boxShadow: '0 10px 30px rgba(214, 112, 48, 0.5), 0 0 20px rgba(214, 112, 48, 0.3)',
                    }}
                  >
                    Explore Products
                  </Button>
                </Link>
              </motion.div>
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: 100 },
                  visible: {
                    opacity: 1,
                    x: [0, -50, 20, -30, 10, 0],
                    scale: [1, 1.1, 0.95, 1.05, 0.98, 1],
                    transition: {
                      duration: 2,
                      times: [0, 0.3, 0.5, 0.7, 0.85, 1],
                      ease: "easeInOut"
                    }
                  }
                }}
              >
                <Link to="/contact">
                  <Button 
                    size="lg" 
                    className="px-10 py-5 text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
                    style={{
                      backgroundColor: '#D67030',
                      color: '#FFFFFF',
                      boxShadow: '0 10px 30px rgba(214, 112, 48, 0.5), 0 0 20px rgba(214, 112, 48, 0.3)',
                    }}
                  >
                    Request Quote
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Trust Badges */}
      <section 
        className="py-12 relative"
        style={{
          background: '#FFFFFF',
          marginBottom: '-20px',
          paddingBottom: '60px'
        }}
      >
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            <div 
              className="bg-white rounded-lg p-8 text-center h-full flex flex-col items-center justify-center transition-all duration-300"
              style={{
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)',
                border: '2px solid transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.08)';
                e.currentTarget.style.borderColor = '#3BA6C8';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              <div 
                className="text-5xl mb-4"
                style={{ 
                  fontSize: '3rem',
                  lineHeight: '1',
                  color: '#3BA6C8'
                }}
              >
                ❄️
              </div>
              <h3 className="text-xl font-display font-semibold mb-3" style={{ fontSize: '1.25rem', color: '#224434' }}>Cold Chain Certified</h3>
              <p className="text-base" style={{ fontSize: '1rem', color: '#5E7267', lineHeight: '1.5' }}>Temperature-controlled from farm to port</p>
            </div>
            <div 
              className="bg-white rounded-lg p-8 text-center h-full flex flex-col items-center justify-center transition-all duration-300"
              style={{
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)',
                border: '2px solid transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.08)';
                e.currentTarget.style.borderColor = '#3BA6C8';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              <div 
                className="text-5xl mb-4"
                style={{ 
                  fontSize: '3rem',
                  lineHeight: '1',
                  color: '#3BA6C8'
                }}
              >
                ✅
              </div>
              <h3 className="text-xl font-display font-semibold mb-3" style={{ fontSize: '1.25rem', color: '#224434' }}>Export Ready</h3>
              <p className="text-base" style={{ fontSize: '1rem', color: '#5E7267', lineHeight: '1.5' }}>HACCP-certified facilities and processes</p>
            </div>
            <div 
              className="bg-white rounded-lg p-8 text-center h-full flex flex-col items-center justify-center transition-all duration-300"
              style={{
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)',
                border: '2px solid transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.08)';
                e.currentTarget.style.borderColor = '#3BA6C8';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              <div 
                className="text-5xl mb-4"
                style={{ 
                  fontSize: '3rem',
                  lineHeight: '1',
                  color: '#3BA6C8'
                }}
              >
                🚢
              </div>
              <h3 className="text-xl font-display font-semibold mb-3" style={{ fontSize: '1.25rem', color: '#224434' }}>Farm to Port</h3>
              <p className="text-base" style={{ fontSize: '1rem', color: '#5E7267', lineHeight: '1.5' }}>Complete supply chain management</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Why ALEX LAND */}
      <motion.section 
        className="py-20 md:py-24 relative"
        style={{
          background: 'rgba(59, 166, 200, 0.05)',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '80px',
          paddingBottom: '80px'
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <Container>
          {/* Title */}
          <motion.div 
            className="text-center mb-12 md:mb-16"
            initial={isDesktop ? { opacity: 0, y: -30 } : false}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-block mb-4">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#224434' }}>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold" style={{ color: '#224434' }}>
              Why Choose Us
            </h2>
          </motion.div>

          {/* Main Content Grid */}
          <div className="relative max-w-6xl mx-auto">
            {/* Four Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 relative z-10 justify-items-center md:justify-items-stretch">
              {/* Top Left */}
              <motion.div
                className="text-center max-w-sm w-full"
                initial={isDesktop ? { opacity: 0, x: -50, y: -50 } : false}
                whileInView={isDesktop ? { opacity: 1, x: 0, y: 0 } : false}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="bg-white rounded-full w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#224434' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold mb-2" style={{ color: '#224434' }}>100% Natural Ingredients</h3>
                <p className="text-base md:text-lg" style={{ color: '#224434' }}>We produce healthy and safe vegetables and fruits.</p>
              </motion.div>

              {/* Top Right */}
              <motion.div
                className="text-center max-w-sm w-full"
                initial={isDesktop ? { opacity: 0, x: 50, y: -50 } : false}
                whileInView={isDesktop ? { opacity: 1, x: 0, y: 0 } : false}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="bg-white rounded-full w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#224434' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold mb-2" style={{ color: '#224434' }}>Organic Production</h3>
                <p className="text-base md:text-lg" style={{ color: '#224434' }}>We do our best to get our customer fully satisfied.</p>
              </motion.div>

              {/* Bottom Left */}
              <motion.div
                className="text-center max-w-sm w-full"
                initial={isDesktop ? { opacity: 0, x: -50, y: 50 } : false}
                whileInView={isDesktop ? { opacity: 1, x: 0, y: 0 } : false}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="bg-white rounded-full w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#224434' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold mb-2" style={{ color: '#224434' }}>Premium Quality</h3>
                <p className="text-base md:text-lg" style={{ color: '#224434' }}>Our focus to provide our customers with the finest quality.</p>
              </motion.div>

              {/* Bottom Right */}
              <motion.div
                className="text-center max-w-sm w-full"
                initial={isDesktop ? { opacity: 0, x: 50, y: 50 } : false}
                whileInView={isDesktop ? { opacity: 1, x: 0, y: 0 } : false}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="bg-white rounded-full w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#224434' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold mb-2" style={{ color: '#224434' }}>Fast and Safe Shipping</h3>
                <p className="text-base md:text-lg" style={{ color: '#224434' }}>We continuously develop our services and processes.</p>
              </motion.div>
            </div>
          </div>
        </Container>
      </motion.section>

      {/* Featured Products */}
      <section 
        className="py-16 relative"
        style={{
          background: '#FFFFFF',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
      >
        <Container>
          {/* Title with Icon */}
          <div className="text-center mb-4">
            <div className="inline-block mb-4">
              <svg className="w-10 h-10 mx-auto" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#224434' }}>
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34l-1.89-.66C4.69 15.85 7.07 9 17 7V4l4 4-4 4V8zm0-4v4l4-4-4-4z" transform="scale(-1,1) translate(-24,0)"/>
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34l-1.89-.66C4.69 15.85 7.07 9 17 7V4l4 4-4 4V8zm0-4v4l4-4-4-4z"/>
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4" style={{ color: '#224434' }}>
              Featured Products
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: '#224434' }}>
              We deliver organic fruits and vegetables fresh from our fields to your doorstep
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 md:px-6 py-2 rounded-lg font-medium transition-all duration-200 text-sm md:text-base ${
                  selectedCategory === category.id
                    ? 'bg-neutral-sand text-primary border-2 border-primary'
                    : 'text-neutral-sage hover:text-primary'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Products Grid - Show only 3 products */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {(() => {
              // Get products from selected category only
              const filteredProducts = getProductsByCategory(selectedCategory)
                .filter(p => p.featured)
                .slice(0, 3);
              
              const categoryInfo = categories.find(cat => cat.id === selectedCategory);
              const categoryName = categoryInfo ? categoryInfo.name : 'Products';
              
              return filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.slug}`}
                  className="group"
                >
                  <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-200">
                    <div className="h-56 overflow-hidden">
                      <LazyImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                      />
                    </div>
                    <div className="p-6">
                      <div className="h-px bg-neutral-border mb-3"></div>
                      <p className="text-xs text-neutral-sage mb-2 uppercase tracking-wide">{categoryName}</p>
                      <h3 className="text-xl font-display font-semibold text-primary mb-2">{product.name}</h3>
                    </div>
                  </div>
                </Link>
              ));
            })()}
          </div>

          {/* View All Products Button */}
          <div className="text-center">
            <Link to="/products">
              <Button 
                size="lg"
                className="px-8 py-3 rounded-lg"
                style={{
                  backgroundColor: '#D67030',
                  color: '#FFFFFF'
                }}
              >
                View All Products
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Export Countries Section */}
      <motion.section 
        className="py-16 relative"
        style={{
          background: 'rgba(59, 166, 200, 0.05)',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <Container>
          <motion.h2 
            className="text-3xl md:text-4xl font-display font-bold text-center mb-12"
            style={{ color: '#224434' }}
            initial={isDesktop ? { opacity: 0, y: -30 } : false}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Our Export Markets
          </motion.h2>
          <motion.p 
            className="text-center mb-8 max-w-2xl mx-auto"
            style={{ color: '#224434' }}
            initial={isDesktop ? { opacity: 0, y: 20 } : false}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            We proudly export our premium agricultural products to countries around the world, ensuring quality and freshness in every shipment.
          </motion.p>
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 items-center justify-items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={isDesktop ? {
              visible: {
                transition: {
                  staggerChildren: 0.1,
                }
              }
            } : {}}
          >
            {[
              { name: "European Union", img: "/images/european-union-300x300.png" },
              { name: "India", img: "/images/india-300x300.png" },
              { name: "Iraq", img: "/images/iraq-300x300.png" },
              { name: "Qatar", img: "/images/qatar-300x300.png" },
              { name: "Russia", img: "/images/russia-300x300.png" },
              { name: "Saudi Arabia", img: "/images/saudi-300x300.png" },
              { name: "Brazil", img: "/images/Untitled design (27).png" },
              { name: "UAE", img: "/images/united-arab-emirates-300x300.png" },
              { name: "USA", img: "/images/usa-300x300.png" },
            ].map((country, index) => (
              <motion.div 
                key={index}
                className="flex flex-col items-center justify-center p-4"
                variants={isDesktop ? {
                  hidden: { opacity: 0, scale: 0.5, y: 50 },
                  visible: { 
                    opacity: 1, 
                    scale: 1, 
                    y: 0,
                    transition: {
                      duration: 0.5,
                      ease: "easeOut"
                    }
                  }
                } : {}}
                whileHover={isDesktop ? { 
                  scale: 1.15, 
                  y: -10,
                  transition: { duration: 0.3 }
                } : {}}
              >
                <motion.img
                  src={country.img}
                  alt={country.name}
                  className="w-24 h-24 md:w-32 md:h-32 object-contain filter drop-shadow-lg"
                  whileHover={isDesktop ? { 
                    filter: "drop-shadow(0 20px 25px rgba(0, 0, 0, 0.3))",
                    transition: { duration: 0.3 }
                  } : {}}
                />
                <motion.p 
                  className="mt-3 text-sm md:text-base font-semibold"
                  style={{ color: '#224434' }}
                  initial={isDesktop ? { opacity: 0 } : false}
                  whileInView={isDesktop ? { opacity: 1 } : false}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + (index * 0.1) }}
                >
                  {country.name}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </motion.section>

      {/* Customer Testimonials Section */}
      <motion.section 
        className="py-16 relative"
        style={{
          background: '#FFFFFF',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <Container>
          <motion.h2 
            className="text-3xl md:text-4xl font-display font-bold text-center mb-4"
            style={{ color: '#224434' }}
            initial={isDesktop ? { opacity: 0, y: -30 } : false}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            What Our Customers Say
          </motion.h2>
          <motion.p 
            className="text-center mb-12 max-w-2xl mx-auto"
            style={{ color: '#224434' }}
            initial={isDesktop ? { opacity: 0, y: 20 } : false}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Trusted by importers and distributors worldwide for quality, reliability, and exceptional service.
          </motion.p>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={isDesktop ? {
              visible: {
                transition: {
                  staggerChildren: 0.15,
                }
              }
            } : {}}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md border border-neutral-border"
                variants={isDesktop ? {
                  hidden: { opacity: 0, y: 50, scale: 0.9 },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    transition: {
                      duration: 0.6,
                      ease: "easeOut"
                    }
                  }
                } : {}}
                whileHover={isDesktop ? { 
                  scale: 1.05, 
                  y: -10,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                  transition: { duration: 0.3 }
                } : {}}
              >
                <motion.div 
                  className="flex items-center mb-4"
                  initial={isDesktop ? { opacity: 0, x: -20 } : false}
                  whileInView={isDesktop ? { opacity: 1, x: 0 } : false}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + (index * 0.15) }}
                >
                  <div className="flex text-accent text-xl">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.span 
                        key={i}
                        initial={isDesktop ? { opacity: 0, scale: 0 } : false}
                        whileInView={isDesktop ? { opacity: 1, scale: 1 } : false}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.3, 
                          delay: 0.4 + (index * 0.15) + (i * 0.1),
                          type: "spring",
                          stiffness: 300
                        }}
                      >
                        ★
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
                <motion.p 
                  className="mb-6 italic leading-relaxed"
                  style={{ color: '#224434' }}
                  initial={isDesktop ? { opacity: 0 } : false}
                  whileInView={isDesktop ? { opacity: 1 } : false}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + (index * 0.15) }}
                >
                  "{testimonial.text}"
                </motion.p>
                <motion.div 
                  className="border-t border-neutral-border pt-4"
                  initial={isDesktop ? { opacity: 0, y: 20 } : false}
                  whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 + (index * 0.15) }}
                >
                  <p className="font-semibold mb-1" style={{ color: '#224434' }}>{testimonial.name}</p>
                  <p className="text-sm" style={{ color: '#224434' }}>{testimonial.company}</p>
                  <p className="text-xs mt-1" style={{ color: '#224434' }}>{testimonial.country}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </motion.section>

      {/* Logos Section */}
      <motion.section 
        className="py-16 relative"
        style={{
          background: 'rgba(59, 166, 200, 0.05)',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <Container>
          <motion.h2 
            className="text-3xl md:text-4xl font-display font-bold text-center mb-12"
            style={{ color: '#224434' }}
            initial={isDesktop ? { opacity: 0, y: -30 } : false}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Certifications & Partners
          </motion.h2>
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 items-center justify-items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={isDesktop ? {
              visible: {
                transition: {
                  staggerChildren: 0.1,
                }
              }
            } : {}}
          >
            {[
              { src: "/images/2.png", alt: "Certification" },
              { src: "/images/2-removebg-preview.png", alt: "Certification" },
              { src: "/images/AHK-removebg-preview_optimized-150x150.png", alt: "AHK Certification" },
              { src: "/images/CERTIFICATE-150x106.png", alt: "Certificate" },
              { src: "/images/download1-removebg-preview_optimized-150x150.png", alt: "Certification" },
              { src: "/images/GLOBAL_GAP__GRASP_-removebg-preview-150x150.png", alt: "Global GAP GRASP" },
              { src: "/images/ISO_9001-2015-removebg-preview_optimized-150x150.png", alt: "ISO 9001:2015" },
              { src: "/images/Logo_of_Egyptian_Ministry_of_Trade_and_Industry-150x150.png", alt: "Egyptian Ministry of Trade and Industry" },
            ].map((logo, index) => (
              <motion.div 
                key={index}
                className="flex items-center justify-center p-4"
                variants={isDesktop ? {
                  hidden: { opacity: 0, scale: 0.5, rotate: -180 },
                  visible: { 
                    opacity: 1, 
                    scale: 1, 
                    rotate: 0,
                    transition: {
                      duration: 0.6,
                      ease: "easeOut"
                    }
                  }
                } : {}}
                whileHover={isDesktop ? { 
                  scale: 1.15, 
                  transition: { duration: 0.3 }
                } : {}}
              >
                <motion.img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-w-full h-auto object-contain"
                  style={{ maxHeight: '100px' }}
                />
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </motion.section>

      {/* FAQ */}
      <motion.section 
        className="py-16 relative"
        style={{
          background: '#FFFFFF',
          marginTop: '-20px',
          paddingTop: '60px'
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <Container>
          <motion.h2 
            className="text-3xl md:text-4xl font-display font-bold text-center mb-12"
            style={{ color: '#224434' }}
            initial={isDesktop ? { opacity: 0, y: -30 } : false}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* FAQ Questions */}
            <motion.div 
              className="space-y-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={isDesktop ? {
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                  }
                }
              } : {}}
            >
              {faqData.slice(0, 6).map((faq, index) => (
                <motion.div 
                  key={faq.id} 
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                  variants={isDesktop ? {
                    hidden: { opacity: 0, x: -50, scale: 0.95 },
                    visible: { 
                      opacity: 1, 
                      x: 0, 
                      scale: 1,
                      transition: {
                        duration: 0.5,
                        ease: "easeOut"
                      }
                    }
                  } : {}}
                  whileHover={isDesktop ? { 
                    scale: 1.02, 
                    x: 5,
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                    transition: { duration: 0.3 }
                  } : {}}
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-neutral-sand transition-colors"
                  >
                    <span className="font-semibold" style={{ color: '#224434' }}>{faq.question}</span>
                    <motion.span 
                      className="text-accent text-xl"
                      animate={{ rotate: expandedFaq === faq.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {expandedFaq === faq.id ? '−' : '+'}
                    </motion.span>
                  </button>
                  {expandedFaq === faq.id && (
                    <motion.div 
                      className="px-6 py-4 border-t border-neutral-border"
                      initial={isDesktop ? { opacity: 0, height: 0 } : false}
                      animate={isDesktop ? { opacity: 1, height: "auto" } : false}
                      exit={isDesktop ? { opacity: 0, height: 0 } : false}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <p style={{ color: '#224434' }}>{faq.answer}</p>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </motion.div>
            
            {/* Image */}
            <motion.div
              className="order-first lg:order-last"
              initial={isDesktop ? { opacity: 0, x: 50 } : false}
              whileInView={isDesktop ? { opacity: 1, x: 0 } : false}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <img
                src="/images/faq-right.png"
                alt="FAQ"
                className="w-full h-auto rounded-lg shadow-md object-cover"
              />
            </motion.div>
          </div>
          <motion.div 
            className="text-center mt-8"
            initial={isDesktop ? { opacity: 0, y: 20 } : false}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          >
            <Link to="/contact" className="text-accent font-medium hover:underline">
              Have more questions? Contact us →
            </Link>
          </motion.div>
        </Container>
      </motion.section>

      {/* Final CTA */}
      <section className="py-16 text-white" style={{ backgroundColor: '#224434' }}>
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-white">
              Ready to Start Your Export Partnership?
            </h2>
            <p className="text-lg mb-8 text-white" style={{ opacity: 0.9 }}>
              Contact us today for product information, pricing, and shipping details.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`mailto:${CONTACT_INFO.email}`}>
                <Button 
                  size="lg"
                  style={{
                    backgroundColor: '#D67030',
                    color: '#FFFFFF'
                  }}
                >
                  Email Us
                </Button>
              </a>
              <a href={CONTACT_INFO.whatsapp.baseUrl} target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  style={{
                    backgroundColor: '#D67030',
                    color: '#FFFFFF'
                  }}
                >
                  WhatsApp
                </Button>
              </a>
              <Link to="/contact">
                <Button 
                  size="lg"
                  style={{
                    backgroundColor: '#D67030',
                    color: '#FFFFFF'
                  }}
                >
                  Contact Page
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Home;
