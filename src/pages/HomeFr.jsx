import { Link } from 'react-router-dom';
import Container from '@components/common/Container';
import Button from '@components/common/Button';
import LazyImage from '@components/common/LazyImage';
import SEO from '@components/seo/SEO';
import JsonLd from '@components/seo/JsonLd';
import { pageSEO, organizationSchema, websiteSchema } from '@components/seo/seoConfig';
import { getFeaturedProducts, getProductsByCategory } from '@data/products';
import { COMPANY_INFO, CONTACT_INFO } from '@utils/constants';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useIsDesktop } from '@hooks/useMediaQuery';
import { getLocalizedPath, getLocalizedProductSlug, getLocalizedProductData, getLocalizedCategoryName } from '@utils/productTranslations';

const HomeFr = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('frozen-fruits');
  const isDesktop = useIsDesktop();

  const categoriesFr = [
    { id: 'frozen-fruits', name: 'Fruits Surgelés' },
    { id: 'fresh-fruits', name: 'Fruits Frais' },
    { id: 'frozen-vegetables', name: 'Légumes Surgelés' },
    { id: 'fresh-vegetables', name: 'Légumes Frais' },
    { id: 'french-fries', name: 'Frites Pré-frites' },
    { id: 'dried-fruits', name: 'Fruits Secs' },
  ];

  const faqDataFr = [
    {
      id: 1,
      question: 'Quelle est votre quantité minimale de commande (MOQ) ?',
      answer: 'Le MOQ varie selon le produit, mais en général, nous commençons par un conteneur de 20 pieds pour les produits surgelés et des quantités flexibles pour les produits frais.'
    },
    {
      id: 2,
      question: 'Quels termes Incoterms supportez-vous ?',
      answer: 'Nous supportons la plupart des termes de commerce international, notamment FOB, CIF, CFR et EXW pour répondre à vos besoins logistiques.'
    },
    {
      id: 3,
      question: 'Quelles certifications de qualité détenez-vous ?',
      answer: 'Nous sommes certifiés HACCP, ISO et GlobalG.A.P. pour garantir les normes les plus élevées en matière de sécurité alimentaire et de qualité.'
    }
  ];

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

  const testimonialsFr = [
    {
      name: 'Ahmed Al-Mansouri',
      company: 'Distributeurs de Produits Alimentaires du Golfe',
      country: 'Arabie Saoudite',
      rating: 5,
      text: 'ALEX LAND est notre partenaire de confiance depuis plus de 3 ans. Leurs fruits surgelés conservent une qualité exceptionnelle et leur gestion de la chaîne du froid est remarquable. Hautement recommandé !',
    },
    {
      name: 'Maria Schmidt',
      company: 'Importations de Produits Frais Européens',
      country: 'Allemagne',
      rating: 5,
      text: 'La qualité des produits égyptiens d\'ALEX LAND dépasse nos attentes. Service professionnel, livraison fiable et excellente qualité de produit. Parfait pour notre chaîne de vente au détail.',
    },
    {
      name: 'Rajesh Patel',
      company: 'India Food Trading Co.',
      country: 'Inde',
      rating: 5,
      text: 'Nous apprécions l\'attention portée aux détails par ALEX LAND et leurs emballages de qualité export. Leurs produits arrivent en parfait état et leur service client est réactif et professionnel.',
    },
  ];

  return (
    <>
      <SEO {...pageSEO.home} title="ALEX LAND - Exportations Agricoles Égyptiennes de Qualité Supérieure" description="Leader égyptien de l'exportation de fruits surgelés, de produits frais et de légumes surgelés. Normes de qualité internationales et logistique fiable." />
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
                Bienvenue chez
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
              Société intégrée d'agriculture leader spécialisée dans l'exportation de fruits et légumes frais et surgelés vers les marchés mondiaux.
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
              <Link to={getLocalizedPath('/products', 'fr')}>
                <Button 
                  size="lg"
                  className="px-10 py-5 text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
                  style={{
                    backgroundColor: '#D67030',
                    color: '#FFFFFF',
                    boxShadow: '0 10px 30px rgba(214, 112, 48, 0.5), 0 0 20px rgba(214, 112, 48, 0.3)',
                  }}
                >
                  Explorer les produits
                </Button>
              </Link>
              <Link to={getLocalizedPath('/contact', 'fr')}>
                <Button 
                  size="lg" 
                  className="px-10 py-5 text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
                  style={{
                    backgroundColor: '#D67030',
                    color: '#FFFFFF',
                    boxShadow: '0 10px 30px rgba(214, 112, 48, 0.5), 0 0 20px rgba(214, 112, 48, 0.3)',
                  }}
                >
                  Demander un devis
                </Button>
              </Link>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 text-center h-full flex flex-col items-center justify-center border border-transparent hover:border-accent shadow-md transition-all duration-300">
              <div className="text-5xl mb-4" style={{ color: '#3BA6C8' }}>❄️</div>
              <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>Certifié Chaîne du Froid</h3>
              <p className="text-base" style={{ color: '#5E7267' }}>Température contrôlée de la ferme au port</p>
            </div>
            <div className="bg-white rounded-lg p-8 text-center h-full flex flex-col items-center justify-center border border-transparent hover:border-accent shadow-md transition-all duration-300">
              <div className="text-5xl mb-4" style={{ color: '#3BA6C8' }}>✅</div>
              <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>Prêt pour l'Export</h3>
              <p className="text-base" style={{ color: '#5E7267' }}>Installations et processus certifiés HACCP</p>
            </div>
            <div className="bg-white rounded-lg p-8 text-center h-full flex flex-col items-center justify-center border border-transparent hover:border-accent shadow-md transition-all duration-300">
              <div className="text-5xl mb-4" style={{ color: '#3BA6C8' }}>🚢</div>
              <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>De la Ferme au Port</h3>
              <p className="text-base" style={{ color: '#5E7267' }}>Gestion complète de la chaîne d'approvisionnement</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section 
        className="py-20 md:py-24 relative"
        style={{
          background: 'rgba(59, 166, 200, 0.05)',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '80px',
          paddingBottom: '80px'
        }}
      >
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold" style={{ color: '#224434' }}>Pourquoi nous choisir</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#224434' }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#224434' }}>Ingrédients 100% Naturels</h3>
              <p style={{ color: '#224434' }}>Nous produisons des fruits et légumes sains et sûrs.</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#224434' }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#224434' }}>Production Biologique</h3>
              <p style={{ color: '#224434' }}>Nous faisons de notre mieux pour satisfaire pleinement nos clients.</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#224434' }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#224434' }}>Qualité Supérieure</h3>
              <p style={{ color: '#224434' }}>Notre objectif est de fournir à nos clients la meilleure qualité.</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#224434' }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#224434' }}>Expédition Rapide et Sûre</h3>
              <p style={{ color: '#224434' }}>Nous développons continuellement nos services et processus.</p>
            </div>
          </div>
        </Container>
      </section>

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
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4" style={{ color: '#224434' }}>Produits Phares</h2>
            <p className="max-w-2xl mx-auto" style={{ color: '#224434' }}>Nous livrons des fruits et légumes biologiques frais de nos champs à votre porte</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categoriesFr.map((cat) => (
              <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} className={`px-6 py-2 rounded-lg font-medium border-2 transition-all ${selectedCategory === cat.id ? 'bg-neutral-sand text-primary border-primary' : 'text-neutral-sage border-transparent hover:text-primary'}`}>{cat.name}</button>
            ))}
          </div>
          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {getProductsByCategory(selectedCategory).filter(p => p.featured).slice(0, 3).map((product) => {
              const localizedProduct = getLocalizedProductData(product.id, 'fr');
              const localizedSlug = getLocalizedProductSlug(product.slug, 'fr');
              const categoryName = getLocalizedCategoryName(selectedCategory, 'fr');
              
              return (
                <Link key={product.id} to={getLocalizedPath(`/products/${localizedSlug}`, 'fr')} className="group">
                  <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all">
                    <div className="h-56 overflow-hidden">
                      <LazyImage src={product.image} alt={localizedProduct.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-neutral-sage uppercase mb-2">{categoryName}</p>
                      <h3 className="text-xl font-display font-semibold text-primary">{localizedProduct.name}</h3>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="text-center">
            <Link to={getLocalizedPath('/products', 'fr')}><Button size="lg" style={{ backgroundColor: '#D67030', color: '#FFFFFF' }}>Voir tous les produits</Button></Link>
          </div>
        </Container>
      </section>

      {/* Export Markets */}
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
            Nos marchés d'exportation
          </motion.h2>
          <motion.p 
            className="text-center mb-8 max-w-2xl mx-auto"
            style={{ color: '#224434' }}
            initial={isDesktop ? { opacity: 0, y: 20 } : false}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Nous exportons avec fierté nos produits agricoles de qualité supérieure vers des pays du monde entier, garantissant qualité et fraîcheur dans chaque expédition.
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
              { name: "Union Européenne", img: "/images/european-union-300x300.png" },
              { name: "Inde", img: "/images/india-300x300.png" },
              { name: "Irak", img: "/images/iraq-300x300.png" },
              { name: "Qatar", img: "/images/qatar-300x300.png" },
              { name: "Russie", img: "/images/russia-300x300.png" },
              { name: "Arabie Saoudite", img: "/images/saudi-300x300.png" },
              { name: "Brésil", img: "/images/Untitled design (27).png" },
              { name: "Émirats Arabes Unis", img: "/images/united-arab-emirates-300x300.png" },
              { name: "États-Unis", img: "/images/usa-300x300.png" },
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

      {/* FAQ */}
      <section 
        className="py-16 relative"
        style={{
          background: '#FFFFFF',
          marginTop: '-20px',
          paddingTop: '60px'
        }}
      >
        <Container>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12" style={{ color: '#224434' }}>Foire aux questions</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              {faqDataFr.map((faq) => (
                <div key={faq.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <button onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)} className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-neutral-sand transition-colors">
                    <span className="font-semibold" style={{ color: '#224434' }}>{faq.question}</span>
                    <span className="text-accent text-xl">{expandedFaq === faq.id ? '−' : '+'}</span>
                  </button>
                  {expandedFaq === faq.id && <div className="px-6 py-4 border-t border-neutral-border"><p style={{ color: '#224434' }}>{faq.answer}</p></div>}
                </div>
              ))}
            </div>
            <div><img src="/images/faq-right.png" alt="FAQ" className="w-full h-auto rounded-lg shadow-md" /></div>
          </div>
          <div className="text-center mt-8">
            <Link to={getLocalizedPath('/contact', 'fr')} className="text-accent font-medium hover:underline">D'autres questions ? Contactez-nous ←</Link>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 text-white" style={{ backgroundColor: '#224434' }}>
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Prêt à commencer votre partenariat d'exportation ?</h2>
            <p className="text-lg mb-8" style={{ opacity: 0.9 }}>Contactez-nous aujourd'hui pour plus d'informations sur les produits, les prix et les détails d'expédition.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`mailto:${CONTACT_INFO.email}`}><Button size="lg" style={{ backgroundColor: '#D67030', color: '#FFFFFF' }}>Envoyez-nous un email</Button></a>
              <a href={CONTACT_INFO.whatsapp.baseUrl} target="_blank" rel="noopener noreferrer"><Button size="lg" style={{ backgroundColor: '#D67030', color: '#FFFFFF' }}>WhatsApp</Button></a>
              <Link to={getLocalizedPath('/contact', 'fr')}><Button size="lg" style={{ backgroundColor: '#D67030', color: '#FFFFFF' }}>Page de contact</Button></Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default HomeFr;

