import { motion } from 'framer-motion';
import Container from '@components/common/Container';
import SEO from '@components/seo/SEO';
import { pageSEO } from '@components/seo/seoConfig';
import { COMPANY_INFO, COLORS } from '@utils/constants';

const AboutAr = () => {
  return (
    <div dir="rtl" className="font-arabic text-right">
      <SEO {...pageSEO.about} title="عن أليكس لاند - قصة نجاحنا وقيمنا" description="تعرف على شركة أليكس لاند، تاريخنا في التصدير الزراعي، ومهمتنا في تقديم أفضل المنتجات المصرية للعالم." />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">عن أليكس لاند</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            من المزارع المصرية إلى الأسواق العالمية.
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
              قصتنا
            </motion.h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start mb-12">
              {/* Image */}
              <motion.div
                className="order-2 lg:order-2"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="/images/about-right.png"
                  alt="أليكس لاند - قصتنا"
                  className="w-full h-auto rounded-xl shadow-lg object-cover"
                />
              </motion.div>
              
              {/* Text Content */}
              <div className="order-1 lg:order-1 space-y-8 md:space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-4 md:mb-6" style={{ color: '#D67030' }}>
                  من نحن
                </h3>
                <p className="text-lg md:text-xl leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                  أليكس لاند هي شركة مصرية مصدرة متخصصة في الفواكه والخضروات الطازجة والمجمدة. نركز على الفرز والتعبئة والتغليف بدرجة تصديرية، ومعالجة سلسلة التبريد لمساعدة المستوردين والموزعين على تلقي جودة ثابتة وشحنات موثوقة.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-4 md:mb-6" style={{ color: '#D67030' }}>
                  موقعنا وتراثنا
                </h3>
                <p className="text-lg md:text-xl leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                  يقع مقرنا في مدينة الإسكندرية، مصر، ونحن نعمل عن كثب مع المزارعين المصريين الذين يزرعون منتجات زراعية متميزة في ظروف زراعية مثالية. تستفيد منطقتنا من تربة دلتا النيل الغنية، وأشعة الشمس الوفيرة، والخبرة الزراعية المتوارثة عبر الأجيال.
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
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">ملف الشركة التعريفى</h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                احصل على نظرة مفصلة على عملياتنا ومنتجاتنا ومعايير الجودة من خلال تحميل ملف التعريف الرسمي للشركة.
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
                  تحميل الملف التعريفى PDF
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
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-2" style={{ color: '#224434' }}>
                5000+
              </div>
              <div className="text-sm md:text-base font-medium" style={{ color: '#224434' }}>
                هكتار
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                أرض زراعية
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
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-2" style={{ color: '#224434' }}>
                60+
              </div>
              <div className="text-sm md:text-base font-medium" style={{ color: '#224434' }}>
                دولة
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                نخدمها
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
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-2" style={{ color: '#224434' }}>
                +9999
              </div>
              <div className="text-sm md:text-base font-medium" style={{ color: '#224434' }}>
                طن تصدير
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                سنوي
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
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-2" style={{ color: '#224434' }}>
                14+
              </div>
              <div className="text-sm md:text-base font-medium" style={{ color: '#224434' }}>
                عاماً
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                من الخبرة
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
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-6" style={{ color: '#D67030' }}>مهمتنا</h3>
                <p className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                  تقديم منتجات زراعية ذات جودة ثابتة مع شفافية في المصادر ولوجستيات موثوقة.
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
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-6" style={{ color: '#D67030' }}>رؤيتنا</h3>
                <p className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                  أن نصبح مورداً موثوقاً طويل الأمد للمستوردين والموزعين في جميع أنحاء العالم.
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
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-6" style={{ color: '#D67030' }}>قيمنا</h3>
                <ul className="space-y-4">
                  {['الجودة', 'الشفافية', 'الشحن في الموعد', 'سلامة الغذاء'].map((value, index) => (
                    <li key={index} className="flex items-start">
                      <span className="ml-3 text-xl font-bold" style={{ color: '#D67030' }}>•</span>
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
              أين نعمل
            </motion.h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start mb-12">
              {/* Image */}
              <motion.div
                className="order-2 lg:order-2"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="/images/faq-right.png"
                  alt="أليكس لاند - أين نعمل"
                  className="w-full h-auto rounded-xl shadow-lg object-cover"
                />
              </motion.div>
              
              {/* Text Content */}
              <div className="order-1 lg:order-1 space-y-10 md:space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-6 md:mb-8" style={{ color: '#D67030' }}>
                  الإسكندرية، مصر
                </h3>
                <p className="text-lg md:text-xl leading-relaxed font-body mb-8" style={{ lineHeight: '1.8', color: '#224434' }}>
                  يقع مقرنا الرئيسي وعملياتنا الأساسية في مدينة الإسكندرية، ثاني أكبر مدن مصر ومينائها الرئيسي على البحر المتوسط. يوفر هذا الموقع الاستراتيجي وصولاً ممتازاً إلى:
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-6 md:mb-8" style={{ color: '#D67030' }}>
                  المزايا الاستراتيجية
                </h3>
                <ul className="space-y-5 md:space-y-6">
                  {[
                    'مناطق زراعية متميزة في جميع أنحاء مصر',
                    'طرق شحن رئيسية إلى أوروبا والشرق الأوسط وأفريقيا',
                    'مرافق ميناء حديثة مع إمكانيات الحاويات المبردة',
                    'بنية تحتية للتخزين المبرد والمعالجة',
                    'خبرة في وثائق التصدير والجمارك'
                  ].map((advantage, index) => (
                    <li key={index} className="flex items-start">
                      <span className="ml-4 text-xl font-bold mt-1" style={{ color: '#D67030' }}>✓</span>
                      <span className="text-lg leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                        {advantage}
                      </span>
                    </li>
                  ))}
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
            <h2 className="text-3xl font-display font-bold mb-8 text-white">لماذا تعمل مع أليكس لاند؟</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-right">
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">مصدر مباشر</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  اعمل مباشرة مع المنتجين وتجنب هوامش الوسطاء مع الحفاظ على مراقبة الجودة.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">الجودة أولاً</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  منشآت معتمدة من الهاسب (HACCP) وفحوصات جودة صارمة في كل مرحلة من مراحل المعالجة.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">توريد موثوق</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  توفر على مدار العام من خلال المنتجات المجمدة والتخطيط الموسمي للمنتجات الطازجة.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">خبرة في التصدير</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  دعم كامل للوثائق، ومرونة في الإنكوتيرمز، وخبرة في المتطلبات الدولية.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AboutAr;

