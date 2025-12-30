import { motion } from 'framer-motion';
import Container from '@components/common/Container';
import SEO from '@components/seo/SEO';
import { pageSEO } from '@components/seo/seoConfig';
import { COMPANY_INFO, COLORS } from '@utils/constants';

const AboutFr = () => {
  return (
    <>
      <SEO {...pageSEO.about} title="À Propos d'ALEX LAND - Notre Histoire et Nos Valeurs" description="Découvrez ALEX LAND, notre histoire dans l'exportation agricole et notre mission de fournir le meilleur des produits égyptiens au monde." />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">À Propos d'ALEX LAND</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            Des fermes égyptiennes aux marchés mondiaux.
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
              Notre Histoire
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
                  alt="ALEX LAND - Notre Histoire"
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
                  Qui Sommes-Nous
                </h3>
                <p className="text-lg md:text-xl leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                  ALEX LAND est un exportateur égyptien spécialisé dans les fruits et légumes frais et surgelés. Nous nous concentrons sur le tri, l'emballage et le conditionnement de qualité export, ainsi que sur la gestion de la chaîne du froid pour aider les importateurs et les distributeurs à recevoir une qualité constante et des expéditions fiables.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-4 md:mb-6" style={{ color: '#D67030' }}>
                  Notre Emplacement et Patrimoine
                </h3>
                <p className="text-lg md:text-xl leading-relaxed font-body" style={{ lineHeight: '1.8', color: '#224434' }}>
                  Basés à Alexandrie, en Égypte, nous travaillons en étroite collaboration avec des agriculteurs et des producteurs égyptiens qui cultivent des produits agricoles de qualité supérieure dans des conditions de croissance idéales. Notre région bénéficie des sols riches du delta du Nil, d'un ensoleillement abondant et d'une expertise agricole transmise de génération en génération.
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
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Profil de l'Entreprise</h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Obtenez un aperçu détaillé de nos opérations, de nos produits et de nos normes de qualité en téléchargeant notre profil d'entreprise officiel.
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
                  Télécharger le profil PDF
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
                Hectares
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                de Terres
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
                Pays
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                Desservis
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
                Tonnes Export
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                Annuelles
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
                Années
              </div>
              <div className="text-sm md:text-base" style={{ color: '#224434' }}>
                d'Expérience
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
                  Fournir des produits agricoles de qualité constante avec une transparence des sources et une logistique fiable.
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
                  Devenir un fournisseur de confiance à long terme pour les importateurs et les distributeurs du monde entier.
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
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-6" style={{ color: '#D67030' }}>Valeurs</h3>
                <ul className="space-y-4">
                  {['Qualité', 'Transparence', 'Expédition Ponctuelle', 'Sécurité Alimentaire'].map((value, index) => (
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
              Où Nous Opérons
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
                  alt="ALEX LAND - Où Nous Opérons"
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
                  Alexandrie, Égypte
                </h3>
                <p className="text-lg md:text-xl leading-relaxed font-body mb-8" style={{ lineHeight: '1.8', color: '#224434' }}>
                  Notre siège social et nos principales opérations sont situés à Alexandrie, la deuxième plus grande ville d'Égypte et son principal port méditerranéen. Cet emplacement stratégique offre un excellent accès à :
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-6 md:mb-8" style={{ color: '#D67030' }}>
                  Avantages Stratégiques
                </h3>
                <ul className="space-y-5 md:space-y-6">
                  {[
                    'Régions agricoles de qualité supérieure à travers l\'Égypte',
                    'Principales routes maritimes vers l\'Europe, le Moyen-Orient et l\'Afrique',
                    'Installations portuaires modernes avec conteneurs réfrigérés',
                    'Infrastructure de stockage à froid et de transformation',
                    'Expertise en documentation d\'exportation et douanes'
                  ].map((advantage, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-4 text-xl font-bold mt-1" style={{ color: '#D67030' }}>✓</span>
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
            <h2 className="text-3xl font-display font-bold mb-8 text-white">Pourquoi Travailler Avec ALEX LAND ?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">Source Directe</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  Travaillez directement avec les producteurs et évitez les marges des intermédiaires tout en maintenant le contrôle de la qualité.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">La Qualité d'Abord</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  Installations certifiées HACCP et contrôles de qualité rigoureux à chaque étape de la transformation.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">Approvisionnement Fiable</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  Disponibilité toute l'année grâce aux produits surgelés et planification saisonnière pour les produits frais.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-white">Expertise Export</h4>
                <p className="text-sm text-white" style={{ opacity: 0.9 }}>
                  Support complet pour la documentation, flexibilité des Incoterms et expérience des exigences internationales.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default AboutFr;

