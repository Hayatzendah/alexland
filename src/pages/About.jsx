import { motion } from 'framer-motion';
import Container from '@components/common/Container';
import SEO from '@components/seo/SEO';
import { pageSEO } from '@components/seo/seoConfig';
import { COMPANY_INFO, COLORS } from '@utils/constants';

const About = () => {
  return (
    <>
      <SEO {...pageSEO.about} />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">About ALEX LAND</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            {COMPANY_INFO.tagline}
          </p>
        </Container>
      </section>

      {/* Company Story */}
      <section 
        className="py-20 md:py-24 relative"
        style={{
          backgroundColor: '#FFFFFF',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '80px',
          paddingBottom: '80px'
        }}
      >
        <Container>
          <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
            <motion.h2 
              className="text-4xl md:text-5xl font-display font-bold mb-12 md:mb-16"
              style={{ color: '#224434' }}
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our Story
            </motion.h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start mb-12">
              {/* Image */}
              <motion.div
                className="order-2 lg:order-1"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="/images/about-right.png"
                  alt="ALEX LAND - Our Story"
                  className="w-full h-auto rounded-xl shadow-lg object-cover"
                />
              </motion.div>
              
              {/* Text Content */}
              <div className="order-1 lg:order-2 space-y-8 md:space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-4 md:mb-6" style={{ color: '#D67030' }}>
                  Who We Are
                </h3>
                <p className="text-lg md:text-xl leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                  {COMPANY_INFO.shortBio}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-4 md:mb-6" style={{ color: '#D67030' }}>
                  Our Location & Heritage
                </h3>
                <p className="text-lg md:text-xl leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                  Based in Alexandria, Egypt, we work closely with Egyptian farmers and growers who cultivate premium
                  agricultural products in ideal growing conditions. Our region benefits from rich Nile Delta soil,
                  abundant sunshine, and agricultural expertise passed down through generations.
                </p>
              </motion.div>

              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Download Profile Section */}
      <section 
        className="py-16 relative"
        style={{
          background: COLORS.primary,
          color: 'white',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
      >
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm p-8 md:p-12 rounded-2xl border border-white/20 shadow-2xl"
            >
              <div className="text-5xl mb-6">📄</div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Company Profile</h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Get a detailed overview of our operations, products, and quality standards by downloading our official company profile.
              </p>
              <a 
                href="/images/alex land.pdf" 
                download 
                className="inline-block"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-accent hover:bg-accent-deep text-white font-bold py-4 px-10 rounded-full shadow-lg transition-colors flex items-center gap-3 text-lg"
                  style={{ backgroundColor: COLORS.accent }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download PDF Profile
                </motion.button>
              </a>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Statistics */}
      <section 
        className="py-16"
        style={{
          background: 'rgba(59, 166, 200, 0.05)'
        }}
      >
        <Container>
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2,
                }
              }
            }}
          >
            {/* Statistic 1 */}
            <motion.div 
              className="bg-neutral-sand p-6 md:p-8 rounded-lg text-center"
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.6,
                    ease: "easeOut"
                  }
                }
              }}
              whileHover={{
                scale: 1.05,
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-2" style={{ color: '#224434' }}>
                5000+
              </div>
              <div className="text-sm md:text-base font-medium" style={{ color: '#224434' }}>
                Hectares
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                Farmland
              </div>
            </motion.div>

            {/* Statistic 2 */}
            <motion.div 
              className="bg-neutral-sand p-6 md:p-8 rounded-lg text-center"
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.6,
                    delay: 0.1,
                    ease: "easeOut"
                  }
                }
              }}
              whileHover={{
                scale: 1.05,
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-2" style={{ color: '#224434' }}>
                60+
              </div>
              <div className="text-sm md:text-base font-medium" style={{ color: '#224434' }}>
                Countries
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                Served
              </div>
            </motion.div>

            {/* Statistic 3 */}
            <motion.div 
              className="bg-neutral-sand p-6 md:p-8 rounded-lg text-center"
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.6,
                    delay: 0.2,
                    ease: "easeOut"
                  }
                }
              }}
              whileHover={{
                scale: 1.05,
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-2" style={{ color: '#224434' }}>
                +9999
              </div>
              <div className="text-sm md:text-base font-medium" style={{ color: '#224434' }}>
                Tons Annual
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                Export
              </div>
            </motion.div>

            {/* Statistic 4 */}
            <motion.div 
              className="bg-neutral-sand p-6 md:p-8 rounded-lg text-center"
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.6,
                    delay: 0.3,
                    ease: "easeOut"
                  }
                }
              }}
              whileHover={{
                scale: 1.05,
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-2" style={{ color: '#224434' }}>
                14+
              </div>
              <div className="text-sm md:text-base font-medium" style={{ color: '#224434' }}>
                Years
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                Experience
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Mission, Vision, Values */}
      <section 
        className="py-20 md:py-24"
        style={{
          backgroundColor: '#FFFFFF'
        }}
      >
        <Container>
          <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
              {/* Mission */}
              <motion.div 
                className="bg-white p-10 md:p-12 rounded-xl shadow-sm"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-6" style={{ color: '#D67030' }}>Mission</h3>
                <p className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                  {COMPANY_INFO.mission}
                </p>
              </motion.div>

              {/* Vision */}
              <motion.div 
                className="bg-white p-10 md:p-12 rounded-xl shadow-sm"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-6" style={{ color: '#D67030' }}>Vision</h3>
                <p className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                  {COMPANY_INFO.vision}
                </p>
              </motion.div>

              {/* Values */}
              <motion.div 
                className="bg-white p-10 md:p-12 rounded-xl shadow-sm"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-6" style={{ color: '#D67030' }}>Values</h3>
                <ul className="space-y-4">
                  {COMPANY_INFO.values.map((value, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-3 text-xl font-bold" style={{ color: '#D67030' }}>•</span>
                      <span className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                        {value}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* Where We Operate */}
      <section 
        className="py-20 md:py-24"
        style={{
          backgroundColor: 'rgba(59, 166, 200, 0.05)'
        }}
      >
        <Container>
          <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
            <motion.h2 
              className="text-4xl md:text-5xl font-display font-bold mb-12 md:mb-16"
              style={{ color: '#224434' }}
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Where We Operate
            </motion.h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start mb-12">
              {/* Image */}
              <motion.div
                className="order-2 lg:order-1"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="/images/faq-right.png"
                  alt="ALEX LAND - Where We Operate"
                  className="w-full h-auto rounded-xl shadow-lg object-cover"
                />
              </motion.div>
              
              {/* Text Content */}
              <div className="order-1 lg:order-2 space-y-10 md:space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-6 md:mb-8" style={{ color: '#D67030' }}>
                  Alexandria, Egypt
                </h3>
                <p className="text-lg md:text-xl leading-relaxed font-body mb-8" style={{ lineHeight: '1.8', color: '#224434' }}>
                  Our headquarters and primary operations are located in Alexandria, Egypt's second-largest city and its
                  principal Mediterranean port. This strategic location provides excellent access to:
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-6 md:mb-8" style={{ color: '#D67030' }}>
                  Strategic Advantages
                </h3>
                <ul className="space-y-5 md:space-y-6">
                  <li className="flex items-start">
                    <span className="mr-4 text-xl font-bold mt-1" style={{ color: '#D67030' }}>✓</span>
                    <span className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                      Premium agricultural regions across Egypt
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-4 text-xl font-bold mt-1" style={{ color: '#D67030' }}>✓</span>
                    <span className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                      Major shipping routes to Europe, Middle East, and Africa
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-4 text-xl font-bold mt-1" style={{ color: '#D67030' }}>✓</span>
                    <span className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                      Modern port facilities with reefer container capabilities
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-4 text-xl font-bold mt-1" style={{ color: '#D67030' }}>✓</span>
                    <span className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                      Cold storage and processing infrastructure
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-4 text-xl font-bold mt-1" style={{ color: '#D67030' }}>✓</span>
                    <span className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                      Export documentation and customs expertise
                    </span>
                  </li>
                </ul>
              </motion.div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 text-white" style={{ backgroundColor: '#224434' }}>
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-8 text-white">Why Work With ALEX LAND?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">Direct Source</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  Work directly with producers and avoid intermediary markups while maintaining quality control.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">Quality First</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  HACCP-certified facilities and rigorous quality checks at every stage of processing.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">Reliable Supply</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  Year-round availability through frozen products and seasonal planning for fresh produce.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">Export Expertise</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  Complete documentation support, Incoterms flexibility, and experience with international requirements.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default About;
